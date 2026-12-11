// Token targets for the flat stops: the same SVG shapes morph from stop to stop.
// 1 slabs -> 2 network nodes -> 3 dot rows -> 4 flat slabs matched to the 3D stack.
// 13 top stratum -> 14 map frame, ring, Brussels, line -> 15 glyph parts -> 16 gutter and cursor.
import { proj } from './engine.js';
import { circle, poly, rect, band } from './morph.js';
import { stack, SW, SD } from './stack.js';
import { px } from './flatmap.js';

const OR = '#ff6a2b', SL = '#2a3442', SL2 = '#3a4656', WH = '#ffffff';

// ---------- 1: three flat slabs ----------
const SLAB = [[OR, 380], [SL2, 230], [SL, 80]]   // bottom Datos (orange), middle Modelos, top Agentes, as in the 3D stack
.map(([c, y]) => ({ c, pts: poly([[1440, 560 + y], [1650, 500 + y], [1860, 560 + y], [1650, 620 + y]]) }));
const shift = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
export const T1 = () => SLAB.map((s, i) => ({ pts: s.pts, fill: s.c, d: 0.5 + 0.25 * i, dur: 1.1, from: { pts: shift(s.pts, 80, 0), fill: s.c } }));

// ---------- 2: five network nodes (token k -> node NODE_OF[k]) ----------
export const NODES = [[1450, 330], [1720, 470], [1640, 790], [1300, 830], [1180, 560]];
const nodeR = (i) => (i === 0 ? 34 : 26), nodeC = (i) => (i % 2 ? WH : OR);
const NODE_OF = [3, 1, 0, 2, 4];           // tokens 0..2 are the slabs, 3 and 4 split off slabs 2 and 0
const SPLIT_FROM = { 3: 2, 4: 0 };
export const T2 = () => NODE_OF.map((n, k) => ({
  pts: circle(...NODES[n], nodeR(n)), fill: nodeC(n), d: 0.1 + 0.15 * k, dur: 1.3,
  from: SPLIT_FROM[k] !== undefined ? { pts: SLAB[SPLIT_FROM[k]].pts, fill: SLAB[SPLIT_FROM[k]].c, fo: 1 } : undefined,
}));

// ---------- 3: dot rows; the five nodes become dots and the rows fill from them ----------
const cell = (i) => [140 + (i % 3) * 600, 330 + Math.floor(i / 3) * 330];
const ROWS = [[1, 11, 11], [3, 12, 8], [4, 4, 3]];      // [cell, dots, orange]
export const DOTS = [];                                   // { row, j, x, y, c }
ROWS.forEach(([ci, n, on], row) => { const [x, y] = cell(ci); for (let j = 0; j < n; j++) DOTS.push({ row, j, x: x + 12 + j * 32, y: y + 126, c: j < on ? OR : SL2 }); });
const dotIdx = (row, j) => DOTS.findIndex((p) => p.row === row && p.j === j);
// node tokens land on these dots; every other dot grows out of its row's nearest node
const LAND = { 2: dotIdx(0, 0), 1: dotIdx(1, 0), 0: dotIdx(2, 0), 3: dotIdx(0, 6), 4: dotIdx(1, 6) };
const PARENT = (p) => (p.row === 0 ? (p.j < 6 ? 2 : 3) : p.row === 1 ? (p.j < 6 ? 1 : 4) : 0);
export const DOT_TOKEN = (() => {
  const map = new Array(DOTS.length), used = new Set(Object.values(LAND));
  for (const [tk, di] of Object.entries(LAND)) map[di] = +tk;
  let next = 5;
  DOTS.forEach((_, di) => { if (!used.has(di)) map[di] = next++; });
  return map; // dot index -> token index
})();
const cd = (ci) => 0.3 + ci * 0.25;
export const T3 = () => {
  const out = [];
  DOTS.forEach((p, di) => {
    const tk = DOT_TOKEN[di], par = PARENT(p), [nx, ny] = NODES[NODE_OF[par]];
    out[tk] = { pts: circle(p.x, p.y, 11), fill: p.c, d: cd(ROWS[p.row][0]) + 0.1 + p.j * 0.07, dur: 1.2, from: { pts: circle(nx, ny, 6), fill: nodeC(NODE_OF[par]), fo: 1 } };
  });
  return out;
};

// ---------- 4: the rows gather into three flat slabs drawn exactly where the 3D strata sit ----------
export const P0 = { pos: [3 + 15, 2.6 + 15.9, 15], at: [3, 2.6, 0] };   // matched isometric-like pose
export const SPREAD0 = 0.45;
const strataQuad = (pose, k, spread, lit = 0) => { const y = stack.yAt(k, spread) + 0.55 * lit, z = 0.9 * lit; return [[-SW, y, z - SD], [SW, y, z - SD], [SW, y, z + SD], [-SW, y, z + SD]].map((c) => proj(pose, ...c)); };
export const T4 = () => {
  const cols = [OR, SL2, SL];   // stratum 0 Datos at the bottom is orange
  return DOTS.map((p, di) => [DOT_TOKEN[di], p]).sort((a, b) => a[0] - b[0]).map(([, p]) => {
    const k = 2 - p.row;
    return { z: k, cfast: true, pts: poly(strataQuad(P0, k, SPREAD0)), fill: cols[k], fo: 1, d: 0.05 * p.j, dur: 0.95, out: 1.1, outDur: 0.12 };
  });
};

// ---------- 14: top stratum -> map frame; Uruguay ring, Brussels, the line ----------
export const TOP = { pos: [0.01, 34, 0.5], at: [0, 2.6, 0], dur: 1.4 };
const [ux, uy] = px(-56.2, -34.9), [bx, by] = px(4.35, 50.85);
export const T14 = () => [
  { pts: rect(40, 110, 1040, 900), fill: '#111821', fo: 0, stroke: '#4a5666', so: 1, sw: 3, d: 1.45, dur: 0.9, from: { pts: poly(strataQuad(TOP, 2, 1, 0.45)), fill: '#111821', fo: 0, stroke: OR, so: 1, sw: 3 } },
  { pts: circle(ux, uy, 16), fill: OR, fo: 0, stroke: OR, so: 1, sw: 4, d: 2.2, dur: 0.6, from: { pts: circle(ux, uy, 0), stroke: OR, so: 0, sw: 4, fo: 0 } },
  { pts: band(ux, uy, bx, by, 6), fill: OR, fo: 0, d: 2.1, dur: 0.1 },                    // the arc itself is drawn on the map; this carries it to stop 15
  { pts: circle(bx, by, 10), fill: WH, d: 3.3, dur: 0.4, from: { pts: circle(bx, by, 0), fill: WH, fo: 1 } },
];

// ---------- 15: those four become parts of the trend glyphs ----------
const gpos = (i) => [140 + (i % 2) * 870, 280 + Math.floor(i / 2) * 340];
const H0 = 170 * 485 / 950;
export const T15 = () => {
  const [x0, y0] = gpos(0), [x1, y1] = gpos(1), [x2, y2] = gpos(2), [x3, y3] = gpos(3);
  return [
    { pts: rect(x0 + 24, y0 + 88, 96, 76), fill: WH, fo: 0, stroke: WH, so: 1, sw: 9, d: 0, dur: 1.1 },   // frame -> lock body, as an outline
    { pts: circle(x1 + 100, y1 + 100, 86), fill: WH, fo: 0, stroke: WH, so: 1, sw: 10, d: 0.3, dur: 1.3 },  // ring -> target
    { pts: rect(x2 + 70, y2 + 190 - H0, 60, H0), fill: WH, d: 0.5, dur: 1.3 },                             // line -> energy bar
    { pts: circle(x3 + 100, y3 + 100, 84), fill: WH, fo: 0, stroke: WH, so: 1, sw: 7, d: 0.7, dur: 1.3 },    // Brussels -> globe
  ];
};

// ---------- 16: the glyphs shrink into the editor gutter and the cursor ----------
// the glyphs fly into the editor: three become the window buttons, the target becomes the cursor
export const T16 = () => [
  { pts: circle(236, 168, 9), fill: OR, d: 0.1, dur: 1.1 },
  { pts: rect(334, 244, 7, 72), fill: OR, d: 0.2, dur: 0.9, out: 1.15 },
  { pts: circle(266, 168, 9), fill: '#8a94a3', d: 0.2, dur: 1.1 },
  { pts: circle(296, 168, 9), fill: SL2, d: 0.3, dur: 1.1 },
];
