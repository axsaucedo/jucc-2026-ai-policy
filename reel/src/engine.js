// The reel engine: one WebGL canvas with one particle system, three layer planes and a camera,
// plus an HTML text layer on a 1920x1080 stage. Each stop gives particle formations (one or more
// phases), a camera pose and a text builder; the engine tweens between them.
import * as THREE from 'three';

export const N = 14000;
export const W = 1920, H = 1080;
const FOV = 40;
export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };

// seeded random so every formation is the same on each run
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// ---------- renderer, camera, scene ----------
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setClearColor(0x07090d, 1);
const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 400);

// a pose camera, used to place things on the stage for a stop's settled view
const poseCam = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 400);
export function setPose(cam, pose) {
  cam.position.set(...pose.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...pose.at));
  cam.updateMatrixWorld(); cam.updateProjectionMatrix();
}
// stage pixel -> world point on the plane z = z0 (for the given pose)
export function unproj(pose, sx, sy, z0 = 0) {
  setPose(poseCam, pose);
  const v = new THREE.Vector3(sx / W * 2 - 1, -(sy / H * 2 - 1), 0.5).unproject(poseCam);
  const o = poseCam.position, d = v.sub(o).normalize();
  const t = (z0 - o.z) / d.z;
  return [o.x + d.x * t, o.y + d.y * t, z0];
}
// world -> stage pixel
export function proj(pose, x, y, z) {
  setPose(poseCam, pose);
  const v = new THREE.Vector3(x, y, z).project(poseCam);
  return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H];
}

// ---------- particles ----------
const geo = new THREE.BufferGeometry();
const A = {
  aFrom: new Float32Array(N * 4), aTo: new Float32Array(N * 4),
  aCF: new Float32Array(N * 4), aCT: new Float32Array(N * 4),
  aFx: new Float32Array(N * 4), aD: new Float32Array(N * 2),
};
for (const [k, arr] of Object.entries(A)) geo.setAttribute(k, new THREE.BufferAttribute(arr, k === 'aD' ? 2 : 4));
geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
const seeds = new Float32Array(N);
{ const r = rng(7); for (let i = 0; i < N; i++) { seeds[i] = r(); A.aD[i * 2 + 1] = seeds[i]; } }

const U = {
  uTime: { value: 0 }, uEl: { value: 100 }, uDur: { value: 1.8 }, uPx: { value: 500 },
  uSpinF: { value: new THREE.Vector4() }, uSpinT: { value: new THREE.Vector4() },
  uSpin0F: { value: 0 }, uSpin0T: { value: 0 },
  uRiseF: { value: new THREE.Vector3() }, uRiseT: { value: new THREE.Vector3() },
  uRipF: { value: 0 }, uRipT: { value: 0 },
};
const vert = /* glsl */`
uniform float uTime, uEl, uDur, uPx, uSpin0F, uSpin0T, uRipF, uRipT;
uniform vec4 uSpinF, uSpinT; uniform vec3 uRiseF, uRiseT;
attribute vec4 aFrom, aTo, aCF, aCT, aFx; attribute vec2 aD;
varying vec4 vC;
float ease(float t) { return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }
// spin: (cx, cz, speed, baseAngle); rise: (range, speed, on); mode: 1+phase ripple, 3+seed wander
vec4 place(vec3 p, float mode, vec4 spin, float t0, vec3 rise, float ripY) {
  float a = 1.;
  if (rise.z > .5) {
    float f = fract(aD.y * 7.31 + (uTime * rise.y) / rise.x);
    p.y += (f - .5) * rise.x;
    a *= smoothstep(0., .12, f) * smoothstep(1., .85, f);
  }
  if (mode >= 1. && mode < 2.) {
    float f = fract(uTime * .2 + (mode - 1.));
    p.xz *= 1. + f * 1.1;
    a *= (1. - f) * smoothstep(0., .1, f);
  } else if (mode >= 3. && mode < 4.) {
    float s = (mode - 3.) * 50.;
    p.x += sin(uTime * .31 + s) * 1.3 + sin(uTime * .17 + s * 2.1) * .9;
    p.z += cos(uTime * .27 + s * 1.3) * 1.0 + sin(uTime * .11 + s) * .6;
  }
  float ang = spin.w + spin.z * (uTime - t0);
  if (spin.z != 0. || spin.w != 0.) {
    vec2 d = p.xz - spin.xy; float c = cos(ang), s = sin(ang);
    p.xz = spin.xy + vec2(c * d.x + s * d.y, -s * d.x + c * d.y);
  }
  return vec4(p, a);
}
void main() {
  float e = ease(clamp((uEl - aD.x) / uDur, 0., 1.));
  if (uEl > 50.) e = 1.;
  vec4 p0 = place(aFrom.xyz, aFx.z, uSpinF, uSpin0F, uRiseF, uRipF);
  vec4 p1 = place(aTo.xyz, aFx.w, uSpinT, uSpin0T, uRiseT, uRipT);
  vec3 p = mix(p0.xyz, p1.xyz, e);
  // a lift in the middle of the move, so paths arc instead of cutting straight
  p.y += sin(e * 3.14159) * (aD.y - .5) * 1.2;
  p += .05 * vec3(sin(uTime * .5 + aD.y * 91.), cos(uTime * .41 + aD.y * 57.), sin(uTime * .37 + aD.y * 33.));
  vec4 c = mix(aCF, aCT, e);
  c.a *= mix(p0.w, p1.w, e);
  float size = mix(aFrom.w, aTo.w, e);
  float pulse = mix(aFx.x, aFx.y, e);
  float pl = .5 + .5 * sin(uTime * 3.6 + aD.y * 2.);
  size *= 1. + pulse * .9 * pl;
  c.rgb *= 1. + pulse * .5 * pl;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(size * uPx / -mv.z, 1., 9. * uPx / 1483.);
  c.a *= smoothstep(3., 8., -mv.z);
  vC = c;
}`;
const frag = /* glsl */`
varying vec4 vC;
void main() {
  vec2 d = gl_PointCoord - .5; float r = length(d);
  float a = smoothstep(.5, .28, r);
  if (a * vC.a < .01) discard;
  gl_FragColor = vec4(vC.rgb * a * vC.a, 1.);
}`;
const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
const points = new THREE.Points(geo, mat);
points.frustumCulled = false;
points.renderOrder = 2;
scene.add(points);

// ---------- layer planes ----------
export const PLANE_Y = [-3.6, 0, 3.6];
export const PW = 7.2, PD = 3.4; // half width (x) and half depth (z)
const planes = PLANE_Y.map((y) => {
  const g = new THREE.Group();
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(PW * 2, PD * 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  fill.rotation.x = -Math.PI / 2;
  const eg = new THREE.BufferGeometry().setFromPoints([[-PW, -PD], [PW, -PD], [PW, PD], [-PW, PD], [-PW, -PD]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
  const edge = new THREE.Line(eg, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  g.add(fill, edge); g.position.y = y; scene.add(g);
  return { fill, edge, vis: 0, lit: 0, tv: 0, tl: 0 };
});
const cWhite = new THREE.Color(0xb8c2d0), cAcc = new THREE.Color(0xff6a2b);

// ---------- globe occluder: hides the dots on the far side ----------
const occ = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshBasicMaterial({ color: 0x07090d }));
occ.visible = false; occ.renderOrder = 1; scene.add(occ);

// ---------- formations ----------
export class Form {
  constructor(opts = {}) {
    this.pos = new Float32Array(N * 4); this.col = new Float32Array(N * 4);
    this.pulse = new Float32Array(N); this.mode = new Float32Array(N); this.delay = new Float32Array(N);
    this.k = 0; this.rise = opts.rise || null; this.spin = opts.spin || null; this.globe = opts.globe || null;
    this.dur = opts.dur || 1.7;
    this.r = rng(opts.seed || 11);
  }
  // put one particle; c = [r,g,b], a alpha, s size (world units)
  put(x, y, z, s, c, a, delay = 0, pulse = 0, mode = 0) {
    if (this.k >= N) return;
    const i = this.k++;
    this.pos.set([x, y, z, s], i * 4); this.col.set([c[0], c[1], c[2], a], i * 4);
    this.delay[i] = delay; this.pulse[i] = pulse; this.mode[i] = mode;
  }
  // the rest become a faint dust field around the scene
  dust(alpha = 0.22) {
    const r = rng(99); for (let i = 0; i < this.k; i++) { r(); r(); r(); }
    const c = [0.75, 0.8, 0.88];
    while (this.k < N) {
      const u = r() * 2 - 1, t = r() * Math.PI * 2, rad = 18 + r() * 30;
      const s = Math.sqrt(1 - u * u);
      this.put(Math.cos(t) * s * rad, u * rad * 0.6, Math.sin(t) * s * rad - 10, 0.09 + r() * 0.08, c, alpha * (0.4 + r() * 0.6), r() * 0.6);
    }
    return this;
  }
}

// sample a 2D drawing into n stage points; draw(ctx) works in a 200x200 box
export function sampleShape(draw, n, r = Math.random) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 200;
  const ctx = cv.getContext('2d'); ctx.strokeStyle = ctx.fillStyle = '#fff'; ctx.lineCap = ctx.lineJoin = 'round';
  draw(ctx);
  const d = ctx.getImageData(0, 0, 200, 200).data, pts = [];
  for (let y = 0; y < 200; y += 1) for (let x = 0; x < 200; x += 1) if (d[(y * 200 + x) * 4 + 3] > 120) pts.push([x / 200 - 0.5, y / 200 - 0.5]);
  const out = [];
  for (let i = 0; i < n && pts.length; i++) out.push(pts[Math.floor(r() * pts.length)]);
  return out;
}

// ---------- state ----------
let cur = null;          // current transition target Form
let tStart = 0;          // transition start (s)
const cam = { from: null, to: null, via: null, t0: 0, dur: 2.2 };
let clock = 0;

function setSpinUniform(u, u0, f, now) {
  if (f && f.spin) { const s = f.spin; u.value.set(s.cx, s.cz, s.speed || 0, s.base || 0); }
  else u.value.set(0, 0, 0, 0);
  return now;
}
function setRise(u, f) { if (f && f.rise) u.value.set(f.rise.range, f.rise.speed, 1); else u.value.set(1, 0, 0); }

// apply a new formation; instant = jump to it settled
export function applyForm(f, instant, dur) {
  const now = clock, el = now - tStart;
  const fromPos = A.aFrom, toPos = A.aTo, fromC = A.aCF, toC = A.aCT, fx = A.aFx;
  if (!instant && cur) {
    // blend where each particle is now into the new "from"
    const D = U.uDur.value;
    for (let i = 0; i < N; i++) {
      const t = el > 50 ? 1 : Math.min(1, Math.max(0, (el - A.aD[i * 2]) / D)), e = easeIO(t);
      for (let j = 0; j < 4; j++) {
        const q = i * 4 + j;
        fromPos[q] = fromPos[q] + (toPos[q] - fromPos[q]) * e;
        fromC[q] = fromC[q] + (toC[q] - fromC[q]) * e;
      }
      fx[i * 4] = fx[i * 4] + (fx[i * 4 + 1] - fx[i * 4]) * e;
      fx[i * 4 + 2] = fx[i * 4 + 3];
    }
    U.uSpinF.value.copy(U.uSpinT.value); U.uSpin0F.value = U.uSpin0T.value;
    U.uRiseF.value.copy(U.uRiseT.value);
  }
  toPos.set(f.pos); toC.set(f.col);
  for (let i = 0; i < N; i++) {
    fx[i * 4 + 1] = f.pulse[i]; fx[i * 4 + 3] = f.mode[i];
    A.aD[i * 2] = REDUCED ? 0 : f.delay[i] + seeds[i] * 0.25;
  }
  setSpinUniform(U.uSpinT, U.uSpin0T, f, now); U.uSpin0T.value = now;
  setRise(U.uRiseT, f);
  if (instant || !cur) {
    fromPos.set(f.pos); fromC.set(f.col);
    for (let i = 0; i < N; i++) { fx[i * 4] = f.pulse[i]; fx[i * 4 + 2] = f.mode[i]; }
    U.uSpinF.value.copy(U.uSpinT.value); U.uSpin0F.value = now; U.uRiseF.value.copy(U.uRiseT.value);
  }
  U.uDur.value = REDUCED ? 0.001 : (dur || f.dur);
  tStart = now; U.uEl.value = instant ? 100 : 0;
  if (instant) tStart = now - 100;
  for (const k of Object.keys(A)) geo.attributes[k].needsUpdate = true;
  cur = f;
  // globe occluder
  if (f.globe) { occ.visible = true; occ.position.set(...f.globe.c); occ.scale.setScalar(f.globe.r * 0.975); }
  else occ.visible = false;
}

export function setPlanes(cfg, instant) {
  planes.forEach((p, i) => {
    p.tv = cfg ? cfg.vis[i] : 0; p.tl = cfg && cfg.lit === i ? 1 : 0;
    if (instant || REDUCED) { p.vis = p.tv; p.lit = p.tl; }
  });
}

export function setCamera(pose, instant) {
  const curPose = { pos: camera.position.toArray(), at: (cam.at || new THREE.Vector3(...pose.at)).toArray() };
  if (instant || REDUCED || !cam.to) {
    cam.from = cam.to = { pos: pose.pos.slice(), at: pose.at.slice() }; cam.via = null; cam.t0 = -100;
  } else {
    cam.from = curPose; cam.to = { pos: pose.pos.slice(), at: pose.at.slice() }; cam.via = pose.via || null; cam.t0 = clock; cam.dur = pose.dur || 2.3;
  }
}

function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function updateCamera() {
  if (!cam.to) return;
  const t = Math.min(1, Math.max(0, (clock - cam.t0) / cam.dur)), e = easeIO(t);
  let p;
  if (cam.via) { const a = lerp3(cam.from.pos, cam.via, e), b = lerp3(cam.via, cam.to.pos, e); p = lerp3(a, b, e); }
  else p = lerp3(cam.from.pos, cam.to.pos, e);
  const at = lerp3(cam.from.at, cam.to.at, e);
  camera.position.set(...p); cam.at = new THREE.Vector3(...at); camera.lookAt(cam.at);
}

// ---------- layout ----------
const stage = document.getElementById('stage');
export function fit() {
  const k = Math.min(innerWidth / W, innerHeight / H);
  const w = W * k, h = H * k, x = (innerWidth - w) / 2, y = (innerHeight - h) / 2;
  stage.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
  canvas.style.left = x + 'px'; canvas.style.top = y + 'px';
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setSize(w, h, true);
  U.uPx.value = (h * renderer.getPixelRatio() / 2) / Math.tan(FOV / 2 * Math.PI / 180);
}
addEventListener('resize', fit);

// ---------- loop ----------
const hooks = [];
export const onFrame = (fn) => hooks.push(fn);
let last = performance.now();
export const frameTimes = [];
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now; clock += dt;
  frameTimes.push(dt); if (frameTimes.length > 240) frameTimes.shift();
  U.uTime.value = clock; U.uEl.value = clock - tStart;
  updateCamera();
  for (const p of planes) {
    const k = REDUCED ? 1 : Math.min(1, dt * 2.2);
    p.vis += (p.tv - p.vis) * k; p.lit += (p.tl - p.lit) * k;
    const col = cWhite.clone().lerp(cAcc, p.lit);
    p.fill.material.color.copy(col); p.fill.material.opacity = p.vis * (0.025 + p.lit * 0.07);
    p.edge.material.color.copy(col); p.edge.material.opacity = p.vis * (0.22 + p.lit * 0.7);
    p.fill.visible = p.edge.visible = p.vis > 0.003;
  }
  for (const h of hooks) h(clock, dt);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
export function start() { fit(); requestAnimationFrame(loop); }
export const now = () => clock;
