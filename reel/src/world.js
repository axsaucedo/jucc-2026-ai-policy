// The 3D world: solid, lit props built from procedural geometry. Each prop group lives at its own
// spot; a 3D stop says which groups to show, where the key light goes and how its props animate.
import { THREE, scene, now, lightAt, prog, clamp01, FLOOR_Y } from './engine.js';

const groups = {};   // name -> { g, tick(dt) }
let active = null, prevShow = [], tEnter = 0;

// every material is transparent from the start, so fading a scene out never recompiles a shader
export function addGroup(name, g, tick) {
  g.visible = false; scene.add(g); groups[name] = { g, tick };
  g.traverse((o) => { if (o.material) for (const m of [].concat(o.material)) m.transparent = true; });
  return g;
}

const FADE = 0.9; // seconds for the previous scene to fade away while the camera leaves
function mats(g) { const out = []; g.traverse((o) => { if (o.material) out.push(...[].concat(o.material)); }); return out; }
function fadeStart(name) {
  for (const m of mats(groups[name].g)) { if (m.userData.o0 === undefined) m.userData.o0 = m.opacity; }
}
function fadeEnd(name) {
  for (const m of mats(groups[name].g)) if (m.userData.o0 !== undefined) { m.opacity = m.userData.o0; delete m.userData.o0; }
}
let fading = [];
export function enterWorld(cfg, instant) {
  for (const n of fading) fadeEnd(n);
  prevShow = !instant && active ? active.show.filter((n) => !cfg.show.includes(n)) : [];
  fading = prevShow.slice();
  for (const n of fading) fadeStart(n);
  for (const n of cfg.show) fadeEnd(n);
  active = cfg; tEnter = now() - (instant ? 1000 : 0);
  lightAt(...(cfg.light || cfg.pose.at));
  if (cfg.enter) cfg.enter(instant);
  startFlights(!instant && cfg.flights ? cfg.flights() : [], tEnter);
}
let lastClock = 0;
export function updateWorld(clock) {
  const dt = clock - lastClock; lastClock = clock;
  if (!active) return;
  const t = clock - tEnter;
  if (t >= FADE && fading.length) { for (const n of fading) fadeEnd(n); fading = []; }
  for (const [k, o] of Object.entries(groups)) {
    const isFading = fading.includes(k);
    o.g.visible = active.show.includes(k) || isFading;
    if (!o.g.visible) continue;
    if (isFading) { const f = 1 - t / FADE; for (const m of mats(o.g)) m.opacity = m.userData.o0 * f; }
    else if (o.tick) o.tick(dt, clock);
  }
  if (active.update) active.update(t, clock);
  tickFlights(clock);
}

// ---------- flights: pieces that carry one scene's shapes into the next ----------
// A flight is { shape: 'box' | 'ball', from, to ([x,y,z] or a function of time), s0, s1 (size, number or
// [x,y,z]), c0, c1 (hex colours), d, dur, lift }. It is drawn only while it is in the air.
const FLN = 200;
const flMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, metalness: 0.1 });
const flMesh = { box: new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), flMat, FLN), ball: new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 20, 14), flMat, FLN) };
for (const m of Object.values(flMesh)) { m.castShadow = true; m.frustumCulled = false; m.setColorAt(0, new THREE.Color(0xffffff)); m.count = 0; scene.add(m); }
let flights = [], flT0 = 0;
const fd = new THREE.Object3D(), fc = new THREE.Color(), fc2 = new THREE.Color();
const v3 = (s) => (Array.isArray(s) ? s : [s, s, s]);
function startFlights(list, t0) { flights = list; flT0 = t0; for (const m of Object.values(flMesh)) m.count = 0; }
function tickFlights(clock) {
  if (!flights.length) return;
  const t = clock - flT0, n = { box: 0, ball: 0 };
  let alive = false;
  for (const f of flights) {
    const u = clamp01((t - (f.d || 0)) / (f.dur || 1.5));
    if (u < 1) alive = true;
    if (u <= 0 || u >= 1) continue;
    const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    const to = typeof f.to === 'function' ? f.to(t) : f.to, a = v3(f.s0 ?? 1), b = v3(f.s1 ?? 1);
    fd.position.set(f.from[0] + (to[0] - f.from[0]) * e, f.from[1] + (to[1] - f.from[1]) * e + (f.lift || 0) * Math.sin(Math.PI * e), f.from[2] + (to[2] - f.from[2]) * e);
    fd.scale.set(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e);
    fd.rotation.set(0, (f.spin || 0) * e, 0); fd.updateMatrix();
    const m = flMesh[f.shape || 'box'], i = n[f.shape || 'box']++;
    m.setMatrixAt(i, fd.matrix); m.setColorAt(i, fc.setHex(f.c0 ?? 0xffffff).lerp(fc2.setHex(f.c1 ?? f.c0 ?? 0xffffff), e));
  }
  for (const [k, m] of Object.entries(flMesh)) { m.count = n[k]; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  if (!alive) flights = [];
}

// ---------- shared materials ----------
export const C = { acc: 0xff6a2b, white: 0xf2f4f8, slate: 0x2a3442, stone: 0x8a94a3 };
export const matte = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.05, ...extra });
export function mesh(geo, mat, cast = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; }
// rounded box from an extruded rounded rectangle
export function rbox(w, h, d, r, mat) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: Math.min(r, d) * 0.3, bevelThickness: Math.min(r, d) * 0.3, bevelSegments: 3, curveSegments: 6 });
  g.translate(0, 0, -d / 2);
  return mesh(g, mat);
}
const damp = (a, b, dt, k = 3) => a + (b - a) * (1 - Math.exp(-k * dt));
export const Q = { prog, clamp01, damp };
