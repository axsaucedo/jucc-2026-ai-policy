// Flat morph layer: a fixed pool of SVG shapes ("tokens") that persist across stops. A stop gives each
// token a target (shape, colour, opacity); the token tweens from wherever it is, so shapes morph from
// one stop into the next instead of appearing and disappearing. Every shape is sampled as P points by
// casting rays from its centre, so any two shapes can be interpolated point by point.
import { easeIO, clamp01, REDUCED } from './engine.js';

const P = 96, POOL = 32;
const svg = document.getElementById('morph');
const NS = 'http://www.w3.org/2000/svg';

// ---------- shapes ----------
function rayPoly(poly) {
  const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const out = [];
  for (let i = 0; i < P; i++) {
    const a = -Math.PI / 2 + (i / P) * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a);
    let best = 0;
    for (let k = 0; k < poly.length; k++) {
      const [x1, y1] = poly[k], [x2, y2] = poly[(k + 1) % poly.length];
      const ex = x2 - x1, ey = y2 - y1, den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-9) continue;
      const t = ((x1 - cx) * ey - (y1 - cy) * ex) / den, u = ((x1 - cx) * dy - (y1 - cy) * dx) / den;
      if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6 && (best === 0 || t < best)) best = t;
    }
    out.push([cx + dx * best, cy + dy * best]);
  }
  return out;
}
export const circle = (cx, cy, r) => [...Array(P)].map((_, i) => { const a = -Math.PI / 2 + (i / P) * Math.PI * 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
export const diamond = (cx, cy, w, h) => rayPoly([[cx, cy - h / 2], [cx + w / 2, cy], [cx, cy + h / 2], [cx - w / 2, cy]]);
export const rect = (x, y, w, h) => rayPoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
export const poly = (pts) => rayPoly(pts);
// a thin band between two points (for lines): sampled along its length, since rays from the centre
// would never reach the far ends of something this thin
export function band(x1, y1, x2, y2, w) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2, h = P / 2;
  const out = [];
  for (let i = 0; i < h; i++) { const t = i / (h - 1); out.push([x1 + dx * t + nx, y1 + dy * t + ny]); }
  for (let i = 0; i < h; i++) { const t = 1 - i / (h - 1); out.push([x1 + dx * t - nx, y1 + dy * t - ny]); }
  return out;
}
export const centre = (pts) => [pts.reduce((s, p) => s + p[0], 0) / P, pts.reduce((s, p) => s + p[1], 0) / P];
export const shrink = (pts, k = 0) => { const [cx, cy] = centre(pts); return pts.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]); };

// ---------- tokens ----------
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const toHex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const blank = () => ({ pts: circle(960, 540, 0), fill: '#ffffff', fo: 0, stroke: '#ffffff', so: 0, sw: 0 });
const tokens = [...Array(POOL)].map(() => {
  const el = document.createElementNS(NS, 'path'); svg.appendChild(el);
  const s = blank();
  return { el, cur: s, from: s, to: s, t0: 0, d: 0, dur: 1, done: true };
});
const mix = (a, b, e, ce = e) => ({
  pts: a.pts.map(([x, y], i) => [x + (b.pts[i][0] - x) * e, y + (b.pts[i][1] - y) * e]),
  fill: toHex(hex(a.fill).map((v, i) => v + (hex(b.fill)[i] - v) * ce)), fo: a.fo + (b.fo - a.fo) * e,
  stroke: toHex(hex(a.stroke).map((v, i) => v + (hex(b.stroke)[i] - v) * e)), so: a.so + (b.so - a.so) * e, sw: a.sw + (b.sw - a.sw) * e,
});
function paint(tk, s) {
  tk.cur = s;
  tk.el.setAttribute('d', 'M' + s.pts.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L') + 'Z');
  tk.el.setAttribute('fill', s.fill); tk.el.setAttribute('fill-opacity', s.fo.toFixed(3));
  tk.el.setAttribute('stroke', s.stroke); tk.el.setAttribute('stroke-opacity', s.so.toFixed(3)); tk.el.setAttribute('stroke-width', s.sw.toFixed(2));
}
tokens.forEach((t) => paint(t, t.cur));

// target spec: { pts, fill, fo=1, stroke, so=0, sw=0, d=0, dur=1.4, from: spec used if the token is hidden now }
const full = (s, base) => ({ pts: s.pts, fill: s.fill || base.fill, fo: s.fo ?? 1, stroke: s.stroke || s.fill || base.stroke, so: s.so ?? 0, sw: s.sw ?? 0 });
let clock0 = 0;
export function setTokens(list, now, instant) {
  clock0 = now;
  // paint order: tokens with a lower `z` are drawn first (under the others); default is pool order
  tokens.map((tk, i) => [tk, (list[i] && list[i].z) || 0, i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).forEach(([tk]) => svg.appendChild(tk.el));
  tokens.forEach((tk, i) => {
    const spec = list[i];
    const hidden = tk.cur.fo < 0.01 && tk.cur.so < 0.01;
    let to;
    if (spec) to = full(spec, tk.cur);
    else to = { ...tk.cur, fo: 0, so: 0 }; // fade away in place
    let from = tk.cur;
    if (spec && spec.from && (hidden || instant)) from = full({ fo: 0, ...spec.from }, tk.cur);
    else if (spec && hidden) from = { ...to, fo: 0, so: 0 };
    tk.from = from; tk.to = to; tk.d = spec ? spec.d || 0 : 0; tk.dur = spec ? spec.dur || 1.4 : 0.6; tk.t0 = now; tk.done = false;
    tk.cfast = spec && spec.cfast; tk.out = spec && spec.out; tk.outDur = (spec && spec.outDur) || 0.4; tk.wait = hidden && !instant;
    if (instant || REDUCED) { paint(tk, tk.out ? { ...to, fo: 0, so: 0 } : to); tk.done = true; }
    else paint(tk, tk.wait ? { ...from, fo: 0, so: 0 } : from);
  });
}
export function tickTokens(now) {
  for (const tk of tokens) {
    if (tk.done) continue;
    if (tk.wait && now < tk.t0 + tk.d) continue;
    const u = clamp01((now - tk.t0 - tk.d) / tk.dur);
    let st = mix(tk.from, tk.to, easeIO(u), tk.cfast ? easeIO(clamp01(u * 3)) : easeIO(u));   // cfast: colour settles early
    // `out`: the token hands over to something else and fades away at that time
    const k = tk.out ? clamp01((now - tk.t0 - tk.out) / tk.outDur) : 0;
    if (k > 0) st = { ...st, fo: st.fo * (1 - k), so: st.so * (1 - k) };
    paint(tk, st);
    if (u >= 1 && (!tk.out || k >= 1)) tk.done = true;
  }
}
