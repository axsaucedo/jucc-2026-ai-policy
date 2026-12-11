// The 3D world: solid, lit props built from procedural geometry. Each prop group lives at its own
// spot; a 3D stop says which groups to show, where the key light goes and how its props animate.
import { THREE, scene, now, lightAt, prog, clamp01, FLOOR_Y } from './engine.js';

const groups = {};   // name -> { g, tick(dt) }
let active = null, prevShow = [], tEnter = 0;

export function addGroup(name, g, tick) { g.visible = false; scene.add(g); groups[name] = { g, tick }; return g; }

export function enterWorld(cfg, instant) {
  prevShow = !instant && active ? active.show : [];
  active = cfg; tEnter = now() - (instant ? 1000 : 0);
  lightAt(...(cfg.light || cfg.pose.at));
  if (cfg.enter) cfg.enter(instant);
}
let lastClock = 0;
export function updateWorld(clock) {
  const dt = clock - lastClock; lastClock = clock;
  if (!active) return;
  const t = clock - tEnter;
  for (const [k, o] of Object.entries(groups)) {
    o.g.visible = active.show.includes(k) || (t < 2.6 && prevShow.includes(k));
    if (o.g.visible && o.tick) o.tick(dt, clock);
  }
  if (active.update) active.update(t, clock);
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

// ---------- the layer stack: three glass slabs stacked like floors ----------
export const SLAB_Y = [-3.4, 0, 3.4];
export const SW = 7, SD = 3.8; // half width, half depth
export const stack = (() => {
  const g = new THREE.Group();
  const slabs = SLAB_Y.map((y) => {
    const mat = new THREE.MeshPhysicalMaterial({ color: 0x9fb4d0, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.38, clearcoat: 1, clearcoatRoughness: 0.1, emissive: new THREE.Color(C.acc), emissiveIntensity: 0 });
    const m = mesh(new THREE.BoxGeometry(SW * 2, 0.42, SD * 2), mat);
    m.position.y = y;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }));
    m.add(edges);
    g.add(m);
    return { m, mat, edges, lit: 0, target: 0 };
  });
  // corner pillars make it read as one building of floors
  const pm = matte(0x3a4656);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const p = mesh(new THREE.CylinderGeometry(0.12, 0.12, SLAB_Y[2] - FLOOR_Y, 12), pm);
    p.position.set(sx * (SW - 0.4), (SLAB_Y[2] + FLOOR_Y) / 2, sz * (SD - 0.4)); g.add(p);
  }
  // ripples for the Brussels effect: flat rectangular rings that grow out of the Datos slab
  const ripples = [];
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Shape(); s.moveTo(-SW, -SD); s.lineTo(SW, -SD); s.lineTo(SW, SD); s.lineTo(-SW, SD); s.closePath();
    const h = new THREE.Path(); const k = 0.96; h.moveTo(-SW * k, -SD * k); h.lineTo(-SW * k, SD * k); h.lineTo(SW * k, SD * k); h.lineTo(SW * k, -SD * k); h.closePath(); s.holes.push(h);
    const r = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: C.acc, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    r.rotation.x = -Math.PI / 2; r.position.y = SLAB_Y[0]; g.add(r); ripples.push(r);
  }
  const st = { slabs, ripples, rippleOn: 0, rippleT: 0 };
  addGroup('stack', g, (dt, clock) => {
    for (const s of slabs) {
      s.lit = damp(s.lit, s.target, dt, 2.5);
      s.mat.emissiveIntensity = s.lit * 0.9;
      s.mat.opacity = 0.3 + s.lit * 0.35;
      s.edges.material.color.setHex(s.lit > 0.5 ? C.acc : 0xffffff);
      s.edges.material.opacity = 0.35 + s.lit * 0.6;
    }
    st.rippleOn = damp(st.rippleOn, st.rippleTarget || 0, dt, 2);
    ripples.forEach((r, i) => {
      const f = ((clock * 0.18) + i / 3) % 1;
      r.scale.setScalar(1 + f * 0.9);
      r.material.opacity = st.rippleOn * (1 - f) * Math.min(1, f * 8) * 0.8;
    });
  });
  st.set = (lit, ripple = false, instant = false) => {
    slabs.forEach((s, i) => { s.target = i === lit ? 1 : 0; if (instant) s.lit = s.target; });
    st.rippleTarget = ripple ? 1 : 0; if (instant) st.rippleOn = st.rippleTarget;
  };
  return st;
})();
