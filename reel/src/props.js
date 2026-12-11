// The 3D scenes of the Datos, Modelos and Agentes sections. Each scene sits at its own spot in the
// world; its function returns the stop's `three` config: camera pose, groups to show, light and animation.
import { THREE, proj, unproj, prog, FLOOR_Y } from './engine.js';
import { addGroup, C, matte, mesh, rbox } from './world.js';
import { stack } from './stack.js';
import { feature } from 'topojson-client';
import world from 'world-atlas/countries-110m.json';

const set = (o, s) => { o.scale.setScalar(Math.max(0.0001, s)); };

// ---------- the stack (stops 4, 6, 10, 13): a different angle per layer, slow drift ----------
export const STACK_POSE = (k) => [
  { pos: [16, 1.2, 25], at: [3, 2.2, 0] },         // Datos: low, from the right
  { pos: [6, 5.5, 25], at: [3.4, 2.4, 0] },        // Modelos: eye level, from the front
  { pos: [-3, 22, 24], at: [3.2, 4.5, 0] },        // Agentes: high, looking down
  { pos: [14, 9, 37], at: [-14.5, 2.4, 0] },       // everything, from far
][k];
export const stackAnchor = (k, active) => stack.anchor(k, active);
const rnd = (() => { let s = 99; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();
const pickN = (arr, n) => { const out = []; for (let i = 0; i < n; i++) out.push(arr[Math.floor(rnd() * arr.length)]); return out; };
const resetAgents = () => { stack.agentCtl.hold = []; stack.agentCtl.force = []; stack.agentCtl.show = 1; };
export function stackScene(k, opts = {}) {
  let pose = { ...STACK_POSE(k), dur: 2.5, drift: 0.05 };
  const active = k === 3 ? 'all' : k;
  const enter = (inst, extra = {}) => { resetAgents(); stack.set(active, { ripple: !!opts.ripple, ...extra }, inst); };
  // matched: the flat slabs hand over to the 3D stack at the same pose, then the camera moves
  if (opts.matched) {
    pose = { ...pose, from: opts.matched.from, hold: 1.25, dur: 2.4 };
    return { pose, show: ['stack'], light: [0, 2, 0], fade: true, fadeDur: 0.12, canvasAt: 1.05, enter: (inst) => enter(inst, { spread: [opts.matched.spread, 1.3] }) };
  }
  const cfg = { pose, show: ['stack'], light: [0, 2, 0], enter };
  // 5 -> 6: the stop 5 objects break back into tiles that fall into the Datos stratum
  if (opts.fromData) cfg.flights = () => dataBreak();
  // 9 -> 10: the globe recedes and shrinks into the Agentes stratum
  if (opts.globeIn) {
    // The globe is re-placed above the Agentes stratum with the camera at exactly the same offset as
    // on stop 9, so the frame does not change; then the camera pulls back while the globe shrinks and
    // sinks to the stratum's centre, becomes a glowing point, and the strata fade in around it.
    cfg.show = ['stack', 'globe'];
    const top = () => [0, stack.yAt(2) + 0.55 + 0.12, 0.9];
    const G1 = () => { const p = top(); return [p[0], p[1] + GR + 0.4, p[2]]; };
    const off = (o) => { const g = G1(); return [g[0] + o[0], g[1] + o[1], g[2] + o[2]]; };
    cfg.pose = { ...cfg.pose, dur: 2.6, from: { pos: off([5.4, 0.6, 20]), at: off([5.4, 0.6, 0]) } };
    cfg.enter = (inst) => { resetAgents(); stack.set(2, { reveal: inst ? 0 : 0.9 }, inst); };
    cfg.update = (t) => {
      const e = prog(t, 0.15, 2.2), g = G1(), p = top();
      globe.g.position.set(g[0] + (p[0] - g[0]) * e, g[1] + (p[1] - g[1]) * e, g[2] + (p[2] - g[2]) * e);
      globe.g.scale.setScalar(Math.max(0.001, 1 - 0.97 * e));
      globe.ball.castShadow = false;
      globe.glow.material.opacity = prog(t, 1.7, 0.6);
      globe.g.visible = true;
    };
  }
  return cfg;
}

// ---------- stop 5: Datos tiles rise and assemble into a shield, two blocks with a bar, a document ----------
// The camera stays at the stack, close over the Datos stratum, which stays below as the ground.
const DATA_POSE = { pos: [-9, 3.5, 26], at: [-7.5, 1.4, 0] };   // low view: objects float clear above the lowered Datos tiles, right of the text   // stratum and objects high on the right, clear of the text column   // stratum and objects in the right part of the frame
const OBJ = [[3.4, 6.4, -1.4], [4.2, 3.0, 0.8], [5.4, -0.3, 2.6]];   // spaced apart, all above the lowered Datos tiles
export const DATA_GY = [330, 545, 760];   // text rows, in a clear column on the left
const BUILD = [1.1, 1.8, 2.5];
const data = (() => {
  const g = new THREE.Group();
  const P = OBJ;
  // shield
  const s = new THREE.Shape(); s.moveTo(0, 1.25); s.lineTo(1.05, 0.85); s.lineTo(1, -0.1); s.quadraticCurveTo(0.8, -0.9, 0, -1.3); s.quadraticCurveTo(-0.8, -0.9, -1, -0.1); s.lineTo(-1.05, 0.85); s.closePath();
  const shield = new THREE.Group(); shield.position.set(...P[0]);
  const sg = new THREE.ExtrudeGeometry(s, { depth: 0.35, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 3 }); sg.center();
  shield.add(mesh(sg, matte(C.acc, { roughness: 0.55 })));
  const lock = rbox(0.5, 0.42, 0.2, 0.06, matte(C.white)); lock.position.set(0, -0.15, 0.3); shield.add(lock);
  const sh = mesh(new THREE.TorusGeometry(0.17, 0.06, 10, 24, Math.PI), matte(C.white)); sh.position.set(0, 0.06, 0.3); shield.add(sh);
  g.add(shield);
  // two blocks and a bar carrying data between them
  const blocks = new THREE.Group(); blocks.position.set(...P[1]);
  const b1 = rbox(1, 1.3, 1, 0.12, matte(C.white)); b1.position.x = -1.3;
  const b2 = rbox(1, 1.3, 1, 0.12, matte(0x5a6676)); b2.position.x = 1.3;
  const bar = rbox(0.55, 0.26, 0.3, 0.06, matte(C.acc)); bar.position.y = 0.05;
  blocks.add(b1, b2, bar); g.add(blocks);
  // a document whose top pages lift open
  const doc = new THREE.Group(); doc.position.set(...P[2]); doc.rotation.y = -0.35;
  const pages = [];
  for (let i = 0; i < 5; i++) {
    const pivot = new THREE.Group(); pivot.position.set(-0.85, 0, i * 0.07);
    const pg = rbox(1.7, 2.2, 0.03, 0.05, matte(i === 4 ? C.white : 0xd9dee6)); pg.position.x = 0.85;
    if (i === 4) for (let l = 0; l < 4; l++) { const ln = mesh(new THREE.BoxGeometry(l === 3 ? 0.7 : 1.2, 0.09, 0.02), matte(C.acc)); ln.position.set(0.85 - (l === 3 ? 0.25 : 0), 0.6 - l * 0.32, 0.04); pivot.add(ln); }
    pivot.add(pg); doc.add(pivot); pages.push(pivot);
  }
  g.add(doc);
  addGroup('data', g);
  return { shield, blocks, bar, doc, pages };
})();
const OBJ_COL = [C.acc, C.white, 0xd9dee6];
const jit = (p, r) => [p[0] + (rnd() - 0.5) * r, p[1] + (rnd() - 0.5) * r, p[2] + (rnd() - 0.5) * r * 0.5];
function dataRise() {
  const tops = stack.tileTops(), out = [];
  OBJ.forEach((o, k) => pickN(tops, 26).forEach((tp, j) => out.push({
    shape: 'box', from: tp, to: jit(o, 1.4), s0: [0.46, 0.3, 0.46], s1: 0.28, c0: 0x2c3646, c1: OBJ_COL[k],
    d: BUILD[k] - 1.0 + j * 0.012, dur: 1.0, lift: 1.2, spin: 2,
  })));
  return out;
}
function dataBreak() {
  const tops = stack.tileTops(), out = [];
  OBJ.forEach((o, k) => pickN(tops, 26).forEach((tp, j) => out.push({
    shape: 'box', from: jit(o, 1.4), to: tp, s0: 0.28, s1: [0.46, 0.3, 0.46], c0: OBJ_COL[k], c1: 0x2c3646,
    d: k * 0.12 + j * 0.01, dur: 1.2, lift: 0.6, spin: -2,
  })));
  return out;
}
export function dataScene() {
  return {
    pose: { ...DATA_POSE, dur: 2.0 }, show: ['stack', 'data'], light: [3, 0, 0],
    enter: (inst) => { resetAgents(); stack.set(0, { away: [1, 2], drop: 3.2 }, inst); },
    flights: dataRise,
    update: (t, clock) => {
      const a = prog(t, BUILD[0] - 0.15, 0.6), b = prog(t, BUILD[1] - 0.15, 0.6), c = prog(t, BUILD[2] - 0.15, 0.6);
      set(data.shield, a * 1.1); data.shield.rotation.y = -0.8 * (1 - a) + 0.25 * Math.sin(clock * 0.5) * a;
      set(data.blocks, b * 1.1); data.blocks.rotation.y = -0.6 * (1 - b) - 0.25;
      const f = (clock * 0.6) % 1, e = f < 0.5 ? f * 2 : 2 - f * 2; // back and forth
      data.bar.position.x = -0.75 + 1.5 * (e * e * (3 - 2 * e));
      set(data.doc, c * 1.1);
      data.pages.forEach((p, i) => { if (i >= 3) p.rotation.y = -(i === 4 ? 1.9 : 1.2) * prog(t, BUILD[2] + 0.4 + (i - 3) * 0.3, 1.0); });
    },
  };
}

// ---------- stop 7: the AI Act timeline as a rail ----------
const TX = -70;
const TL_POSE = { pos: [TX, 4.5, 23], at: [TX, -2.2, 0] };
const tx = (i) => TX - 12.6 + i * 2.8;
const RAIL_Y = FLOOR_Y + 0.35;
const tall = (i) => (i % 2 === 0 ? 3.2 : 1.3);
export const TL = {
  md: (i) => 1.45 + 0.15 * i,
  label: (i) => (i % 2 === 0 ? proj(TL_POSE, tx(i), RAIL_Y + tall(i) + 0.4, 0) : proj(TL_POSE, tx(i), RAIL_Y - 0.3, 1.1)),
};
let timeline = null;
const capPos = (i) => [tx(i), RAIL_Y + tall(i), 0];
export const postPos = (i) => [tx(i), RAIL_Y + tall(i) / 2, 0];
function buildTimeline(acm) {
  const g = new THREE.Group();
  const road = rbox(29, 0.5, 1.8, 0.15, matte(0x2a3442)); road.position.set(TX, FLOOR_Y + 0.1, 0); g.add(road);
  const line = mesh(new THREE.BoxGeometry(29, 0.06, 0.12), matte(0x9aa4b2)); line.position.set(TX, RAIL_Y, 0); g.add(line);
  const posts = acm.map((isAcm, i) => {
    const m = new THREE.Group(); m.position.set(tx(i), RAIL_Y, 0);
    const col = isAcm ? C.acc : C.white;
    const p = mesh(new THREE.CylinderGeometry(0.13, 0.13, tall(i), 16), matte(col)); p.position.y = tall(i) / 2;
    const cap = mesh(new THREE.SphereGeometry(0.32, 24, 16), matte(col, { emissive: isAcm ? C.acc : 0x000000, emissiveIntensity: 0.4 })); cap.position.y = tall(i);
    m.add(p, cap); g.add(m); return m;
  });
  // the branch: a second rail splitting off at nov 2022 (general-purpose models)
  const len = 12.5, ang = 0.42;
  const br = new THREE.Group(); br.position.set(tx(4), FLOOR_Y + 0.1, 0); br.rotation.y = ang;
  const bRoad = rbox(len, 0.5, 1.2, 0.15, matte(0x7a3a1c)); bRoad.position.x = len / 2;
  const bLine = mesh(new THREE.BoxGeometry(len, 0.08, 0.22), matte(C.acc, { emissive: C.acc, emissiveIntensity: 0.8 })); bLine.position.set(len / 2, 0.27, 0);
  br.add(bRoad, bLine); g.add(br);
  addGroup('timeline', g);
  return { posts, br, road, line };
}
export function timelineScene(acm) {
  timeline = timeline || buildTimeline(acm);
  return {
    pose: { ...TL_POSE, via: [TX - 20, 3, 12], dur: 2.2 }, show: ['timeline'], light: [TX, 0, 0],
    // 6 -> 7: ten Modelos nodes leave the stratum and become the post heads; the rail stretches out
    flights: () => pickN(stack.nodePos(), 10).map((from, i) => ({
      shape: 'ball', from, to: capPos(i), s0: 0.32, s1: 0.64, c0: 0xe8edf5, c1: acm[i] ? C.acc : C.white,
      d: 0.15 + 0.05 * i, dur: TL.md(i) + 0.7 - 0.15 - 0.05 * i, lift: 2,
    })),
    update: (t) => {
      const r = Math.max(0.001, prog(t, 0.7, 1.4));
      timeline.road.scale.x = r; timeline.line.scale.x = r;
      timeline.posts.forEach((p, i) => {
        const k = prog(t, TL.md(i), 0.7), [rod, cap] = p.children;
        rod.scale.y = Math.max(0.001, k); rod.position.y = tall(i) * k / 2;
        cap.position.y = tall(i) * k; cap.visible = t >= TL.md(i) + 0.68;
      });
      timeline.br.scale.set(Math.max(0.001, prog(t, TL.md(4) + 0.3, 1.2)), 1, 1);
    },
  };
}

// ---------- stop 8: stepped stone pyramid ----------
const PZ = -60, PXc = TX - 6.3;
const PYR_POSE = { pos: [TX, 3, PZ + 28], at: [TX, -0.6, PZ] };
const TIER_H = 2.1, tierY = (k) => FLOOR_Y + (3 - k) * TIER_H + TIER_H / 2;
const TIER_AT = (k) => 1.4 + (3 - k) * 0.3;
export const PYR = { label: (k) => proj(PYR_POSE, PXc, tierY(k), PZ), ld: (k) => 0.9 + 0.4 * k };
const pyramid = (() => {
  const g = new THREE.Group(); g.position.set(PXc, 0, PZ);
  const cols = [0xff6a2b, 0xb8704f, 0x5a6676, 0x3a4656];
  const tiers = cols.map((c, k) => {
    const w = 2.0 + k * 1.9;
    const m = rbox(w, TIER_H - 0.08, w, 0.12, matte(c, { roughness: 0.92 }));
    m.position.y = tierY(k); g.add(m); return m;
  });
  addGroup('pyramid', g);
  return { g, tiers };
})();
export function pyramidScene() {
  return {
    pose: { ...PYR_POSE, via: [TX + 8, 6, PZ + 30], dur: 2.4 }, show: ['pyramid'], light: [PXc, 0, PZ],
    // 7 -> 8: the ten rail posts fly over and stack into the tiers (4, 3, 2, 1 posts from the bottom up)
    flights: () => {
      const out = [], slots = [3, 3, 3, 3, 2, 2, 2, 1, 1, 0];
      slots.forEach((k, i) => {
        const n = slots.filter((x) => x === k).length, j = slots.slice(0, i).filter((x) => x === k).length, w = 2.0 + k * 1.9;
        const local = new THREE.Vector3((j - (n - 1) / 2) * (w / n), tierY(k), 0);
        out.push({ shape: 'box', from: postPos(i), to: () => pyramid.g.localToWorld(local.clone()).toArray(), s0: [0.26, tall(i), 0.26], s1: [w / n * 0.9, TIER_H * 0.9, w * 0.9],
          c0: i === 2 || i === 3 || i === 7 || i === 8 ? C.acc : C.white, c1: [0xff6a2b, 0xb8704f, 0x5a6676, 0x3a4656][k], d: TIER_AT(k) - 1.3 + j * 0.06, dur: 1.3, lift: 3 });
      });
      return out;
    },
    update: (t, clock) => {
      pyramid.g.position.set(PXc, 0, PZ); pyramid.g.scale.setScalar(1); pyramid.g.visible = true;
      pyramid.g.rotation.y = 0.6 + clock * 0.12;
      pyramid.tiers.forEach((m, k) => { const e = prog(t, TIER_AT(k) - 0.1, 0.4); m.scale.set(0.9 + 0.1 * e, 0.9 + 0.1 * e, 0.9 + 0.1 * e); m.visible = e > 0.001; });
    },
  };
}

// ---------- stop 9: globe with a real map ----------
// the globe sits right behind the pyramid, so the pyramid can shrink onto Europe as the globe grows
const GR = 5, GC = [TX - 6.3, -0.6, -60 - 14];
const GLOBE_POSE = { pos: [GC[0] + 5.4, 0, GC[2] + 20], at: [GC[0] + 5.4, 0, GC[2]] };
const CATS = { 0: ['380', '704', '398', '604'], 1: ['410', '158', '156'], 2: ['392', '826', '840', '858'], 3: ['076', '152', '170'] };
const CAT_COL = ['#ff6a2b', '#f5c542', '#8a94a3', '#ffffff'];
const countries = feature(world, world.objects.countries).features;
function drawGeo(ctx, geom, w, h) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  ctx.beginPath();
  for (const poly of polys) for (const ring of poly) {
    ring.forEach(([lon, lat], i) => { const x = (lon + 180) / 360 * w, y = (90 - lat) / 180 * h; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    ctx.closePath();
  }
}
function mapTexture(paint) {
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024;
  const ctx = cv.getContext('2d'); paint(ctx, cv.width, cv.height);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; return tex;
}
// a point on the globe in its own frame (matches SphereGeometry's texture mapping)
function sphLocal(lat, lon, r) {
  const phi = (lon + 180) * Math.PI / 180, th = (90 - lat) * Math.PI / 180;
  return new THREE.Vector3(-Math.cos(phi) * Math.sin(th) * r, Math.cos(th) * r, Math.sin(phi) * Math.sin(th) * r);
}
const brussels = () => { globe.g.updateMatrixWorld(); return globe.g.localToWorld(sphLocal(50.85, 4.35, GR * 1.03)).toArray(); };
const globe = (() => {
  const g = new THREE.Group(); g.position.set(...GC);
  const base = mapTexture((ctx, w, h) => {
    ctx.fillStyle = '#16202d'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#5a6676';
    for (const f of countries) { drawGeo(ctx, f.geometry, w, h); ctx.fill('evenodd'); }
    ctx.strokeStyle = '#2a3442'; ctx.lineWidth = 1.2;
    for (const f of countries) { drawGeo(ctx, f.geometry, w, h); ctx.stroke(); }
  });
  const ball = mesh(new THREE.SphereGeometry(GR, 96, 64), new THREE.MeshStandardMaterial({ map: base, roughness: 0.85 }));
  g.add(ball);
  const layers = [0, 1, 2, 3].map((c) => {
    const tex = mapTexture((ctx, w, h) => {
      for (const f of countries) if (CATS[c].includes(f.id)) {
        drawGeo(ctx, f.geometry, w, h);
        if (c === 3) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.stroke(); } else { ctx.fillStyle = CAT_COL[c]; ctx.fill('evenodd'); }
      }
      if (c === 2) { // ring around Uruguay
        const x = (-56 + 180) / 360 * w, y = (90 + 32.8) / 180 * h;
        ctx.strokeStyle = '#ff6a2b'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.stroke();
        for (const f of countries) if (f.id === '858') { drawGeo(ctx, f.geometry, w, h); ctx.fillStyle = '#ff6a2b'; ctx.fill(); }
      }
    });
    const m = new THREE.Mesh(new THREE.SphereGeometry(GR * (1.004 + c * 0.001), 96, 64), new THREE.MeshStandardMaterial({ map: tex, transparent: true, opacity: 0, roughness: 0.8, depthWrite: false, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.7 }));
    g.add(m); return m;
  });
  // the marker on Brussels where the pyramid lands
  const pin = mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), matte(C.acc, { emissive: C.acc, emissiveIntensity: 0.6 }));
  pin.position.copy(sphLocal(50.85, 4.35, GR * 1.03)); g.add(pin);
  addGroup('globe', g);
  // the glowing point the globe becomes on the Agentes stratum
  const glow = new THREE.Mesh(new THREE.SphereGeometry(GR * 1.08, 32, 20), new THREE.MeshBasicMaterial({ color: C.acc, transparent: true, opacity: 0, toneMapped: false }));
  g.add(glow);
  return { g, layers, pin, ball, glow };
})();
// y-rotation that turns longitude `lon` towards the camera
const faceLon = (lon) => { const phi = (lon + 180) * Math.PI / 180; return Math.atan2(Math.cos(phi), Math.sin(phi)); };
export function globeScene() {
  return {
    pose: { ...GLOBE_POSE, dur: 2.4 }, show: ['globe', 'pyramid'], light: GC,
    update: (t, clock) => {
      globe.g.position.set(...GC);
      // the pyramid shrinks onto Europe and becomes Brussels' marker
      const s = prog(t, 0.2, 1.4), b = brussels();
      pyramid.g.position.set(PXc + (b[0] - PXc) * s, b[1] * s, PZ + (b[2] - PZ) * s);
      pyramid.g.scale.setScalar(Math.max(0.001, 1 - 0.97 * s)); pyramid.g.visible = t < 1.65;
      globe.pin.visible = t > 1.55;
      const e = prog(t, 0, 1.6);
      globe.g.scale.setScalar(0.25 + 0.75 * e); globe.ball.castShadow = true; globe.glow.material.opacity = 0;
      globe.g.rotation.y = faceLon(-45) - 0.9 * (1 - e) + Math.max(0, t - 1.6) * 0.05;
      globe.g.rotation.x = -0.12;
      globe.layers.forEach((m, c) => {
        const k = prog(t, 1.6 + 0.35 * c, 0.6);
        m.material.opacity = c === 3 ? k * (0.55 + 0.45 * Math.sin(clock * 3)) : k;
      });
    },
  };
}

// ---------- stop 11: chat bubble -> magnifier, a door opening ----------
// The camera moves onto the Agentes stratum, which stays as the ground; three agents walk to three
// spots and the props rise from where they stop.
const TOPG = () => stack.yAt(2) + 0.6;                 // top surface of the active Agentes stratum
const ZOFF = 0.9;                                      // the active stratum sits forward by this much
// looking down onto the stratum, which fills the right part of the frame, clear of text and footnote
const PROPS_POSE = { pos: [-8, 31.4, 14], at: [-9, 7.4, 2] };
const SPOT = [[4.6, -3.4], [4.6, 0.3], [4.6, 3.6]];          // stratum x, z (before the forward offset)
const PROP_Y = [1.3, 1.3, 0.85];
const propPos = (k) => [SPOT[k][0], TOPG() + PROP_Y[k], SPOT[k][1] + ZOFF];
export const PROPS_GY = [0, 1, 2].map((k) => proj(PROPS_POSE, ...propPos(k))[1]);
export const PROPS_X = [0, 1, 2].map((k) => proj(PROPS_POSE, ...propPos(k))[0]);
export const PROPS_AT = [1.2, 1.9, 2.6];                     // when each agent arrives and its prop rises
const props = (() => {
  const g = new THREE.Group();
  const P = [0, 1, 2].map(propPos);
  const bubble = new THREE.Group(); bubble.position.set(...P[0]);
  bubble.add(rbox(2.4, 1.5, 0.45, 0.4, matte(C.white)));
  const tail = mesh(new THREE.ConeGeometry(0.3, 0.6, 3), matte(C.white)); tail.position.set(-0.6, -0.9, 0); tail.rotation.z = 0.5; bubble.add(tail);
  [-0.6, 0, 0.6].forEach((x) => { const s = mesh(new THREE.SphereGeometry(0.16, 16, 12), matte(C.acc)); s.position.set(x, 0, 0.3); bubble.add(s); });
  const lens = new THREE.Group(); lens.position.set(...P[0]);
  const ring = mesh(new THREE.TorusGeometry(0.65, 0.16, 16, 40), matte(C.acc, { roughness: 0.4 })); ring.position.set(-0.3, 0.3, 0);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.62, 32), new THREE.MeshPhysicalMaterial({ color: 0xbfd4ff, transparent: true, opacity: 0.25, roughness: 0.05 })); glass.position.copy(ring.position);
  const handle = mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.2, 16), matte(C.acc)); handle.position.set(0.48, -0.48, 0); handle.rotation.z = Math.PI / 4;
  lens.add(ring, glass, handle);
  const door = new THREE.Group(); door.position.set(...P[1]);
  const fm = matte(0x5a6676);
  const fl = mesh(new THREE.BoxGeometry(0.18, 2.4, 0.3), fm); fl.position.x = -0.68;
  const fr = mesh(new THREE.BoxGeometry(0.18, 2.4, 0.3), fm); fr.position.x = 0.68;
  const ft = mesh(new THREE.BoxGeometry(1.54, 0.18, 0.3), fm); ft.position.y = 1.2;
  const light = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.3), new THREE.MeshBasicMaterial({ color: C.acc })); light.position.set(0, -0.05, -0.1);
  const hinge = new THREE.Group(); hinge.position.set(-0.6, 0, 0.05);
  const leaf = rbox(1.18, 2.28, 0.1, 0.04, matte(C.white)); leaf.position.set(0.59, -0.05, 0);
  const knob = mesh(new THREE.SphereGeometry(0.07, 12, 8), matte(C.acc)); knob.position.set(1.0, -0.05, 0.1);
  hinge.add(leaf, knob);
  door.add(fl, fr, ft, light, hinge); door.rotation.set(-0.75, -0.3, 0);
  bubble.rotation.x = -0.75; lens.rotation.x = -0.75;
  // a stack of coins beside the 890 M€ figure
  const coins = new THREE.Group(); coins.position.set(...P[2]);
  const cm = matte(0xf5a742, { metalness: 0.5, roughness: 0.35 });
  const coinList = [];
  for (let i = 0; i < 7; i++) { const c = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.16, 32), cm); c.userData.y = -0.75 + i * 0.19; c.position.y = c.userData.y; coins.add(c); coinList.push(c); }
  g.add(bubble, lens, door, coins);
  addGroup('props', g);
  return { g, bubble, lens, door, hinge, coinList, P };
})();
export function propsScene() {
  return {
    pose: { ...PROPS_POSE, dur: 2.0 }, show: ['stack', 'props'], light: [3, 6, 0],
    enter: (inst) => { stack.agentCtl.show = 1; stack.agentCtl.hold = []; stack.set(2, { away: [0, 1], awayDir: -1 }, inst); },
    update: (t, clock) => {
      props.g.position.y = 0; props.g.scale.setScalar(1);
      // three agents walk in from the left edge and stop on the three spots
      stack.agentCtl.force = SPOT.map(([x, z], k) => { const w = prog(t, PROPS_AT[k] - 1.2, 1.2); return [-6.2 + (x - 0.7 + 6.2) * w, z]; });
      const A = PROPS_AT, a = prog(t, A[0], 0.6), swap = prog(t, A[0] + 0.7, 0.7), dr = prog(t, A[1], 0.6);
      const rise = (o, k, e) => { o.position.y = props.P[k][1] - PROP_Y[k] * (1 - e); };
      set(props.bubble, a * (1 - swap)); rise(props.bubble, 0, a); props.bubble.rotation.y = 0.3 * Math.sin(clock * 0.6) - swap * 1.5;
      set(props.lens, swap); props.lens.rotation.y = (1 - swap) * 1.5 + 0.25 * Math.sin(clock * 0.6);
      set(props.door, dr); rise(props.door, 1, dr);
      props.hinge.rotation.y = -1.25 * prog(t, A[1] + 0.5, 1.0);
      props.coinList.forEach((c, i) => { const e = prog(t, A[2] + i * 0.08, 0.45); c.position.y = c.userData.y * e - 0.75 * (1 - e); c.visible = e > 0.001; });
    },
  };
}

// ---------- stop 12: an agent with a cart passing three gates ----------
// The Agentes stratum becomes the road; the robot grows where the agents were, gates rise from it.
const DFA_POSE = { pos: [-10, 18.6, 29], at: [0.5, 15.1, 0.9] };
const GATE_X = [-4.2, 0, 4.2];
const dfa = (() => {
  const g = new THREE.Group();
  const gateGroups = [];
  const gates = GATE_X.map((x) => {
    const mat = matte(0x5a6676, { emissive: new THREE.Color(C.acc), emissiveIntensity: 0 });
    const gg = new THREE.Group(); gg.position.set(x, TOPG(), ZOFF); gateGroups.push(gg);
    for (const z of [-1.7, 1.7]) { const p = mesh(new THREE.BoxGeometry(0.3, 2.8, 0.3), mat); p.position.set(0, 1.4, z); gg.add(p); }
    const top = mesh(new THREE.BoxGeometry(0.3, 0.3, 3.7), mat); top.position.y = 2.8; gg.add(top);
    g.add(gg); return mat;
  });
  // the agent: a small rounded robot pushing a cart
  const bot = new THREE.Group();
  const body = mesh(new THREE.CapsuleGeometry(0.38, 0.6, 6, 16), matte(C.white)); body.position.y = 0.85;
  const head = mesh(new THREE.SphereGeometry(0.32, 24, 16), matte(C.white)); head.position.y = 1.75;
  const visor = mesh(new THREE.BoxGeometry(0.36, 0.12, 0.1), matte(C.acc, { emissive: C.acc, emissiveIntensity: 0.6 })); visor.position.set(0.24, 1.78, 0); visor.rotation.y = Math.PI / 2;
  const arm = mesh(new THREE.BoxGeometry(0.7, 0.1, 0.1), matte(C.white)); arm.position.set(0.45, 1.05, 0);
  bot.add(body, head, visor, arm);
  const cart = new THREE.Group(); cart.position.x = 1.3;
  const basket = rbox(1.1, 0.65, 0.8, 0.06, matte(C.acc)); basket.position.y = 0.85;
  const wheels = [];
  for (const [x, z] of [[-0.4, -0.35], [0.4, -0.35], [-0.4, 0.35], [0.4, 0.35]]) { const w = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 16), matte(0x1a1f27)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.18, z); cart.add(w); wheels.push(w); }
  const leg = mesh(new THREE.BoxGeometry(0.06, 0.5, 0.06), matte(0x9aa4b2)); leg.position.set(-0.55, 0.9, 0);
  cart.add(basket, leg);
  const agent = new THREE.Group(); agent.add(bot, cart); agent.position.set(0, TOPG(), ZOFF); g.add(agent);
  addGroup('dfa', g);
  return { gates, gateGroups, agent, bot, wheels };
})();
export function dfaScene(gateT) {
  // key frames: the cart reaches each gate as its spec line is written
  const K = [[0.6, -6.4], [gateT(0), GATE_X[0]], [gateT(1), GATE_X[1]], [gateT(2), GATE_X[2]], [gateT(2) + 0.8, 6.2]];
  const xAt = (t) => {
    if (t <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const u = (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]), e = i === 1 ? u * u : i === K.length - 1 ? 1 - (1 - u) * (1 - u) : u; return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * e; }
    return K[K.length - 1][1];
  };
  return {
    pose: { ...DFA_POSE, dur: 2.0 }, show: ['stack', 'dfa', 'props'], light: [0, 6, 0],
    enter: (inst) => { stack.agentCtl.hold = []; stack.agentCtl.force = []; stack.set(2, { away: [0, 1], awayDir: -1 }, inst); },
    update: (t, clock) => {
      const x = xAt(t), moving = t > K[0][0] && t < K[K.length - 1][0];
      stack.agentCtl.show = 1 - prog(t, 0, 0.8);
      // the stop 11 props sink back into the stratum
      const sink = prog(t, 0, 1.0); props.g.position.y = -2.5 * sink; props.g.scale.setScalar(Math.max(0.001, 1 - sink)); props.g.visible = sink < 1;
      dfa.agent.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.7)));
      dfa.gateGroups.forEach((gg, i) => { gg.scale.y = Math.max(0.001, prog(t, gateT(i) - 0.9, 0.7)); });
      dfa.agent.position.x = x - 1.3;
      dfa.bot.position.y = moving ? Math.abs(Math.sin(clock * 9)) * 0.08 : 0.03 * Math.sin(clock * 2);
      dfa.wheels.forEach((w) => { w.rotation.y = -x * 2.5; });
      dfa.gates.forEach((m, i) => { m.emissiveIntensity = 1.1 * prog(t, gateT(i) - 0.1, 0.5); m.color.setHex(t > gateT(i) ? 0xff6a2b : 0x5a6676); });
    },
  };
}
