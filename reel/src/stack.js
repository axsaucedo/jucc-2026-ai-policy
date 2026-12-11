// The layers stack, the spine of the talk (stops 4, 6, 10, 13): three strata floating over a dark
// reflective floor, each with its own life. Datos: a city of record tiles with light rippling across.
// Modelos: a network of nodes with signals travelling along the edges. Agentes: small agents moving
// with purpose, leaving short trails. Beams of light rise from Datos through Modelos to Agentes.
import { THREE, FLOOR_Y, now, floor } from './engine.js';
import { addGroup, C } from './world.js';
import { Reflector } from 'three/addons/objects/Reflector.js';

export const STRATA_Y = [-1.6, 2.6, 6.8];
export const SW = 7, SD = 3.8;          // half width (x), half depth (z)
const LIFT = 0.55, FWD = 0.9;           // how far the active stratum rises and comes forward
const damp = (a, b, dt, k = 3) => a + (b - a) * (1 - Math.exp(-k * dt));
const ORANGE = new THREE.Color(C.acc), COOL = new THREE.Color(0xb9c8dc);
const rnd = (() => { let s = 12345; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();

// soft glow strip texture: bright centre line fading out on both sides
const glowTex = (() => {
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 64;
  const ctx = cv.getContext('2d'), gr = ctx.createLinearGradient(0, 0, 0, 64);
  gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 4, 64);
  return new THREE.CanvasTexture(cv);
})();
const additive = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });

function stratumFrame(g) {
  const glass = new THREE.Mesh(new THREE.BoxGeometry(SW * 2, 0.1, SD * 2), new THREE.MeshPhysicalMaterial({ color: 0x8fa6c4, transparent: true, opacity: 0.08, roughness: 0.35, metalness: 0, clearcoat: 1, depthWrite: false, emissive: 0x000000, toneMapped: false }));
  g.add(glass);
  const edgeMat = new THREE.MeshBasicMaterial({ color: COOL.clone(), transparent: true, opacity: 0.6, toneMapped: false });
  const glowMat = additive(COOL.clone(), 0.25); glowMat.map = glowTex;
  const sides = [[0, -SD, SW * 2, 0], [0, SD, SW * 2, 0], [-SW, 0, SD * 2, 1], [SW, 0, SD * 2, 1]];
  for (const [x, z, len, rot] of sides) {
    const e = new THREE.Mesh(new THREE.BoxGeometry(len + 0.06, 0.05, 0.05), edgeMat); e.position.set(x, 0.05, z); if (rot) e.rotation.y = Math.PI / 2; g.add(e);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(len + 0.9, 1.0), glowMat); gl.rotation.x = -Math.PI / 2; if (rot) gl.rotation.z = Math.PI / 2;
    gl.position.set(x, 0.04, z); g.add(gl);
  }
  return { glass, edgeMat, glowMat };
}

const dummy = new THREE.Object3D(), col = new THREE.Color();

// ---------- Datos: a city of record tiles ----------
function datos(g) {
  const NX = 22, NZ = 11, S = 0.6, tiles = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    const x = (i - (NX - 1) / 2) * S, z = (j - (NZ - 1) / 2) * S;
    tiles.push({ x, z, h: 0.12 + rnd() * rnd() * 0.9, lit: rnd() < 0.28, ph: rnd() * 6.28, d: Math.hypot(x, z * 1.6) });
  }
  const base = new THREE.InstancedMesh(new THREE.BoxGeometry(0.46, 1, 0.46), new THREE.MeshStandardMaterial({ color: 0x2c3646, roughness: 0.55, metalness: 0.2, transparent: true }), tiles.length);
  base.castShadow = true;
  const lit = tiles.filter((t) => t.lit);
  const caps = new THREE.InstancedMesh(new THREE.BoxGeometry(0.46, 0.04, 0.46), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false }), lit.length);
  g.add(base, caps);
  return {
    tiles,
    mats: [base.material, caps.material],
    tick(clock, act, ripple) {
      const r = (clock * 3.2) % 14; // ripple radius sweeping out from the centre
      tiles.forEach((t, i) => {
        const wave = ripple * Math.exp(-((t.d - r) ** 2) / 0.8);
        const h = t.h * (1 + 0.6 * wave) + 0.05;
        dummy.position.set(t.x, 0.05 + h / 2, t.z); dummy.scale.set(1, h, 1); dummy.updateMatrix(); base.setMatrixAt(i, dummy.matrix);
        t.top = 0.07 + h; t.wave = wave;
      });
      lit.forEach((t, i) => {
        dummy.position.set(t.x, t.top, t.z); dummy.scale.set(1, 1, 1); dummy.updateMatrix(); caps.setMatrixAt(i, dummy.matrix);
        const pulse = 0.35 + 0.25 * Math.sin(clock * 1.3 + t.ph);
        col.copy(COOL).lerp(ORANGE, Math.min(1, act * 0.7 + t.wave)).multiplyScalar((pulse + t.wave * 1.5) * (0.35 + 0.65 * act));
        caps.setColorAt(i, col);
      });
      base.instanceMatrix.needsUpdate = caps.instanceMatrix.needsUpdate = true;
      if (caps.instanceColor) caps.instanceColor.needsUpdate = true;
    },
  };
}

// ---------- Modelos: a network of nodes with travelling signals ----------
function modelos(g) {
  const nodes = [];
  for (let i = 0; i < 34; i++) nodes.push(new THREE.Vector3((rnd() * 2 - 1) * (SW - 0.8), 0.35 + rnd() * 1.3, (rnd() * 2 - 1) * (SD - 0.6)));
  const edges = [];
  nodes.forEach((a, i) => {
    const near = nodes.map((b, j) => [a.distanceTo(b), j]).filter(([, j]) => j !== i).sort((p, q) => p[0] - q[0]).slice(0, 2);
    for (const [, j] of near) if (!edges.some(([p, q]) => (p === i && q === j) || (p === j && q === i))) edges.push([i, j]);
  });
  const nodeMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.1, emissive: 0x222222, transparent: true }), nodes.length);
  nodes.forEach((p, i) => { dummy.position.copy(p); dummy.scale.setScalar(i % 5 === 0 ? 1.5 : 1); dummy.updateMatrix(); nodeMesh.setMatrixAt(i, dummy.matrix); nodeMesh.setColorAt(i, i % 4 === 0 ? ORANGE : new THREE.Color(0xe8edf5)); });
  nodeMesh.castShadow = true;
  const edgeMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 6), new THREE.MeshBasicMaterial({ color: 0x9fb4d0, transparent: true, opacity: 0.55, toneMapped: false }), edges.length);
  const up = new THREE.Vector3(0, 1, 0);
  edges.forEach(([a, b], i) => {
    const pa = nodes[a], pb = nodes[b], dir = pb.clone().sub(pa);
    dummy.position.copy(pa).add(pb).multiplyScalar(0.5); dummy.quaternion.setFromUnitVectors(up, dir.clone().normalize()); dummy.scale.set(1, dir.length(), 1); dummy.updateMatrix(); edgeMesh.setMatrixAt(i, dummy.matrix);
  });
  dummy.quaternion.identity();
  const NS = 16, sig = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 12, 8), additive(0xffffff, 1), NS);
  const sigs = [...Array(NS)].map((_, i) => ({ ph: rnd(), sp: 0.35 + rnd() * 0.3, k: i * 7 }));
  g.add(edgeMesh, nodeMesh, sig);
  return {
    nodes,
    mats: [nodeMesh.material, edgeMesh.material, sig.material],
    tick(clock, act) {
      sigs.forEach((s, i) => {
        const u = clock * s.sp + s.ph, n = Math.floor(u), f = u - n, [a, b] = edges[(s.k + n * 5) % edges.length];
        dummy.position.lerpVectors(nodes[a], nodes[b], f); dummy.scale.setScalar(0.6 + 0.6 * act); dummy.updateMatrix(); sig.setMatrixAt(i, dummy.matrix);
        sig.setColorAt(i, col.copy(i % 2 ? ORANGE : COOL).multiplyScalar(0.3 + 0.9 * act));
      });
      sig.instanceMatrix.needsUpdate = true; if (sig.instanceColor) sig.instanceColor.needsUpdate = true;
    },
  };
}

// ---------- Agentes: agents moving with purpose, short light trails ----------
function agentes(g) {
  const NA = 12, TR = 10;
  const pick = () => new THREE.Vector3((rnd() * 2 - 1) * (SW - 0.8), 0.32, (rnd() * 2 - 1) * (SD - 0.6));
  const agents = [...Array(NA)].map((_, i) => ({ p: pick(), to: pick(), sp: 1.1 + rnd() * 0.8, trail: [], acc: 0, orange: i % 3 !== 0 }));
  agents.forEach((a) => { for (let k = 0; k < TR; k++) a.trail.push(a.p.clone()); });
  const geo = new THREE.ConeGeometry(0.17, 0.55, 14); geo.rotateZ(-Math.PI / 2); // points along +x
  const body = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, emissive: 0x331100, transparent: true }), NA);
  body.castShadow = true;
  agents.forEach((a, i) => body.setColorAt(i, a.orange ? ORANGE : new THREE.Color(0xeef2f8)));
  const trail = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 8, 6), additive(0xffffff, 1), NA * TR);
  g.add(body, trail);
  let last = 0;
  const ctl = { hold: [], force: [], show: 1 };
  return {
    agents, ctl,
    mats: [body.material, trail.material],
    tick(clock, act) {
      const dt = Math.min(0.05, Math.max(0, clock - last)); last = clock;
      agents.forEach((a, i) => {
        const f = ctl.force && ctl.force[i];
        if (f) { const nx = new THREE.Vector3(f[0], 0.32, f[1]); if (nx.distanceTo(a.p) > 0.001) a.to = nx.clone().add(nx.clone().sub(a.p).normalize().multiplyScalar(0.3)); a.p.copy(nx); }
        const d = a.to.clone().sub(a.p), L = d.length();
        const h = f ? null : ctl.hold[i];
        if (h) a.to = new THREE.Vector3(h[0], 0.32, h[1]);
        if (f) { /* placed by the scene */ } else if (L < 0.2) { if (!h) a.to = pick(); } else a.p.addScaledVector(d.normalize(), Math.min(L, (h ? 5.5 : a.sp) * dt));
        a.acc += dt; if (a.acc > 0.07) { a.acc = 0; a.trail.pop(); a.trail.unshift(a.p.clone()); }
        dummy.position.copy(a.p); dummy.rotation.set(0, Math.atan2(-d.z, d.x), 0); dummy.scale.setScalar(ctl.show); dummy.updateMatrix(); body.setMatrixAt(i, dummy.matrix);
        a.trail.forEach((q, k) => {
          dummy.position.copy(q); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar((1 - k / TR) * ctl.show); dummy.updateMatrix(); trail.setMatrixAt(i * TR + k, dummy.matrix);
          trail.setColorAt(i * TR + k, col.copy(a.orange ? ORANGE : COOL).multiplyScalar((1 - k / TR) * (0.25 + 0.75 * act)));
        });
      });
      body.instanceMatrix.needsUpdate = trail.instanceMatrix.needsUpdate = true; if (trail.instanceColor) trail.instanceColor.needsUpdate = true;
    },
  };
}

export const stack = (() => {
  const g = new THREE.Group();
  // dark reflective floor under the stack, fading into the shared floor
  const mirror = new Reflector(new THREE.CircleGeometry(26, 64), { textureWidth: 1024, textureHeight: 1024, color: 0x4a4f58 });
  mirror.rotation.x = -Math.PI / 2; mirror.position.y = FLOOR_Y + 0.01; g.add(mirror);
  const fade = (() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const ctx = cv.getContext('2d'), gr = ctx.createRadialGradient(64, 64, 10, 64, 64, 64);
    gr.addColorStop(0, 'rgb(150,150,150)'); gr.addColorStop(0.55, 'rgb(200,200,200)'); gr.addColorStop(1, 'rgb(255,255,255)'); // alphaMap reads the grey level
    ctx.fillStyle = gr; ctx.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(cv);
  })();
  const veil = new THREE.Mesh(new THREE.CircleGeometry(26.2, 64), new THREE.MeshStandardMaterial({ color: 0x0c0f15, roughness: 1, transparent: true, alphaMap: fade, depthWrite: false }));
  veil.receiveShadow = true;
  veil.rotation.x = -Math.PI / 2; veil.position.y = FLOOR_Y + 0.03; g.add(veil);
  mirror.renderOrder = -2; veil.renderOrder = -1; // mirror first, then the veil over it

  const builders = [datos, modelos, agentes];
  const strata = STRATA_Y.map((y, k) => {
    const sg = new THREE.Group(); sg.position.y = y; g.add(sg);
    const frame = stratumFrame(sg), life = builders[k](sg);
    frame.glass.renderOrder = k;   // Datos first, Agentes last: the upper stratum always covers the lower one
    return { sg, y, frame, life, a: 0, target: 0, on: 0.5, onTarget: 0.5 };
  });

  // beams of light rising from Datos through Modelos to Agentes
  const beams = [];
  for (let i = 0; i < 7; i++) {
    const x = (rnd() * 2 - 1) * (SW - 1.2), z = (rnd() * 2 - 1) * (SD - 0.8), h = STRATA_Y[2] - STRATA_Y[0];
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, h, 6), additive(i % 2 ? C.acc : 0xb9c8dc, 0.55));
    const halo = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, h, 12, 1, true), additive(i % 2 ? C.acc : 0xb9c8dc, 0.07));
    const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), additive(0xffffff, 0.9));
    for (const m of [core, halo]) { m.position.set(x, (STRATA_Y[0] + STRATA_Y[2]) / 2, z); g.add(m); }
    g.add(pulse); beams.push({ core, halo, pulse, x, z, ph: rnd(), sp: 0.18 + rnd() * 0.1 });
  }

  // Brussels effect: flat glowing rings that grow out of the Datos stratum
  const rings = [];
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Shape(); s.moveTo(-SW, -SD); s.lineTo(SW, -SD); s.lineTo(SW, SD); s.lineTo(-SW, SD); s.closePath();
    const hole = new THREE.Path(); const k = 0.985; hole.moveTo(-SW * k, -SD * k); hole.lineTo(-SW * k, SD * k); hole.lineTo(SW * k, SD * k); hole.lineTo(SW * k, -SD * k); hole.closePath(); s.holes.push(hole);
    const r = new THREE.Mesh(new THREE.ShapeGeometry(s), additive(C.acc, 0)); r.material.side = THREE.DoubleSide;
    r.rotation.x = -Math.PI / 2; g.add(r); rings.push(r);
  }

  const MID = STRATA_Y[1];
  const st = { strata, ripple: 0, rippleTarget: 0, beam: 0.6, spread: 1, spread0: 1, spreadAt: 0, flat: 0, flatAt: 0 };
  const FLAT = ['#ff6a2b', '#3a4656', '#2a3442'].map((h) => new THREE.Color(h)), GLASS = new THREE.Color(0x8fa6c4), BLACK = new THREE.Color(0);
  strata.forEach((s) => { s.away = 0; s.awayT = 0; s.ghost = 0; s.ghostT = 0; s.ghostAt = 0; });
  st.drop = 0; st.dropT = 0;
  let lastClock = 0;
  addGroup('stack', g, (dt0, clock) => {
    const dt = Math.min(0.1, Math.max(0, clock - lastClock)); lastClock = clock;
    st.ripple = damp(st.ripple, st.rippleTarget, dt, 1.5);
    st.spread = damp(st.spread, clock < st.spreadAt ? st.spread0 : 1, dt, 1.8);
    // flat: the strata look exactly like the flat slabs of the opening (matte, one colour, nothing inside),
    // then turn to glass while their life grows in
    st.flat = clock < st.flatAt ? 1 : damp(st.flat, 0, dt, 2.4);
    const fl = st.flat, live = 1 - fl;
    floor.material.opacity = live; mirror.visible = fl < 0.5; veil.material.opacity = live;
    strata.forEach((s, k) => {
      s.a = damp(s.a, s.target, dt, 2.2); s.on = damp(s.on, s.onTarget, dt, 2.2); s.away = damp(s.away, s.awayT, dt, 1.6); s.ghost = damp(s.ghost, clock < s.ghostAt ? 1 : s.ghostT, dt, 2.5);
      const vis = 1 - s.ghost, act = Math.max(s.a, s.on * 0.75) * (1 - s.away) * vis, a = s.a * live;
      if (k === 0) st.drop = damp(st.drop, st.dropT, dt, 2);
      s.sg.position.set(0, MID + (s.y - MID) * st.spread + LIFT * a + 10 * s.away * (st.awayDir || 1) - (k === 0 ? st.drop : 0), FWD * a);
      s.frame.glass.visible = s.away < 0.98;
      s.frame.edgeMat.color.copy(COOL).lerp(ORANGE, a); s.frame.edgeMat.opacity = (0.25 + 0.75 * act) * live * vis;
      s.frame.glowMat.color.copy(COOL).lerp(ORANGE, a); s.frame.glowMat.opacity = (0.06 + 0.5 * act) * live * vis;
      const gm = s.frame.glass.material;
      gm.opacity = ((0.05 + 0.1 * act) * live + fl) * vis; gm.depthWrite = fl > 0.3; gm.color.copy(GLASS).lerp(BLACK, fl); gm.emissive.copy(FLAT[k]).multiplyScalar(fl); gm.clearcoat = live;
      for (const m of s.life.mats) m.opacity = (0.3 + 0.7 * act) * live * vis;
      s.life.tick(clock, act, k === 0 ? st.ripple : 0);
    });
    beams.forEach((b) => {
      const f = (clock * b.sp + b.ph) % 1;
      const bw = st.beam * (1 - Math.max(strata[1].away, strata[2].away, strata[0].ghost)) * live;
      b.pulse.position.set(b.x, MID + (STRATA_Y[0] - MID + f * (STRATA_Y[2] - STRATA_Y[0])) * st.spread, b.z);
      b.pulse.material.opacity = Math.sin(f * Math.PI) * bw;
      b.core.material.opacity = 0.35 * bw; b.halo.material.opacity = 0.06 * bw;
      for (const m of [b.core, b.halo]) { m.scale.y = st.spread; m.position.y = MID + ((STRATA_Y[0] + STRATA_Y[2]) / 2 - MID) * st.spread; }
    });
    rings.forEach((r, i) => {
      const f = (clock * 0.16 + i / 3) % 1;
      r.position.set(0, strata[0].sg.position.y + 0.05, FWD * strata[0].a);
      r.scale.setScalar(1 + f * 1.1);
      r.material.opacity = st.ripple * (1 - f) * Math.min(1, f * 6) * 0.7 * live;
    });
  });

  // active: 0, 1, 2 for one stratum, 'all' for all three alive
  st.set = (active, opts = {}, instant = false) => {
    strata.forEach((s, k) => {
      s.target = active === k ? 1 : active === 'all' ? 0.45 : 0;
      s.onTarget = active === 'all' ? 1 : active === k ? 1 : 0.35;
      if (instant) { s.a = s.target; s.on = s.onTarget; }
    });
    st.rippleTarget = opts.ripple ? 1 : 0; if (instant) st.ripple = st.rippleTarget;
    // opts.away: strata lifted up and out of frame; opts.spread: [compressed gap, when it opens (s)]
    strata.forEach((s, k) => { s.awayT = (opts.away || []).includes(k) ? 1 : 0; if (instant) s.away = s.awayT; });
    if (opts.away) st.awayDir = opts.awayDir || 1;
    // opts.ghost: strata that fade away in place
    strata.forEach((s, k) => { s.ghostT = (opts.ghost || []).includes(k) ? 1 : 0; s.ghostAt = opts.reveal ? now() + opts.reveal : 0; if (opts.reveal) s.ghost = 1; if (instant) s.ghost = s.ghostT; });
    st.dropT = opts.drop || 0; if (instant) st.drop = st.dropT;
    if (opts.spread && !instant) { st.spread = st.spread0 = opts.spread[0]; st.spreadAt = now() + opts.spread[1]; st.flat = 1; st.flatAt = now() + opts.spread[1]; }
    else { st.spread0 = 1; st.spreadAt = 0; st.flatAt = 0; if (instant) { st.spread = 1; st.flat = 0; } }
  };
  // stratum centre height with a given gap (for the matched flat drawing)
  st.yAt = (k, spread = 1) => MID + (STRATA_Y[k] - MID) * spread;
  // world positions of pieces, for hand-offs to the next scene
  st.tileTops = () => strata[0].life.tiles.map((t) => [t.x, strata[0].sg.position.y + (t.top || 0.3), t.z + strata[0].sg.position.z]);
  st.nodePos = () => strata[1].life.nodes.map((p) => [p.x, p.y + strata[1].sg.position.y, p.z + strata[1].sg.position.z]);
  st.agentCtl = strata[2].life.ctl;
  st.agentPos = (i) => { const a = strata[2].life.agents[i], sg = strata[2].sg.position; return [a.p.x, a.p.y + sg.y, a.p.z + sg.z]; };
  // where a stratum's label anchor sits for a given active stratum (right edge, middle)
  st.anchor = (k, active) => [SW + 0.3, STRATA_Y[k] + (active === k ? LIFT : 0), active === k ? FWD : 0];
  return st;
})();
