// The reel engine: a three.js canvas (lit solid scenes, eased camera) under an HTML/SVG text layer
// on a 1920x1080 stage. Flat stops hide the canvas behind a wipe; 3D stops show it.
import * as THREE from 'three';

export const W = 1920, H = 1080;
const FOV = 40;
export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const clamp01 = (t) => Math.min(1, Math.max(0, t));
// eased 0..1 progress of an animation that starts at d and lasts dur (seconds)
export const prog = (t, d, dur) => easeIO(clamp01((t - d) / dur));
export { THREE };

// ---------- renderer, scene, camera ----------
const canvas = document.getElementById('gl');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setClearColor(0x07090d, 1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
export const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x07090d, 45, 120);
export const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 400);

// lights: soft sky/ground fill plus one key light with shadows that follows the active scene
scene.add(new THREE.HemisphereLight(0xc8d4ff, 0x10131a, 0.8));
export const key = new THREE.DirectionalLight(0xffffff, 2.4);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 90 });
key.shadow.bias = -0.0005;
scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0xffa070, 0.7); rim.position.set(-30, 12, -30); scene.add(rim);
export function lightAt(x, y, z) { key.position.set(x + 12, y + 26, z + 18); key.target.position.set(x, y, z); }

// floor shared by all scenes
export const FLOOR_Y = -6;
export const floor = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({ color: 0x0c0f15, roughness: 1, transparent: true }));
floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR_Y; floor.receiveShadow = true; scene.add(floor);

// pose helpers: place HTML labels at projected 3D points for a stop's settled camera
const poseCam = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 400);
export function setPose(cam, pose) {
  cam.position.set(...pose.pos); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...pose.at));
  cam.updateMatrixWorld(); cam.updateProjectionMatrix();
}
export function proj(pose, x, y, z) {
  setPose(poseCam, pose);
  const v = new THREE.Vector3(x, y, z).project(poseCam);
  return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H];
}
// stage pixel -> world point on the plane z = z0
export function unproj(pose, sx, sy, z0 = 0) {
  setPose(poseCam, pose);
  const v = new THREE.Vector3(sx / W * 2 - 1, -(sy / H * 2 - 1), 0.5).unproject(poseCam);
  const o = poseCam.position, d = v.sub(o).normalize(), t = (z0 - o.z) / d.z;
  return [o.x + d.x * t, o.y + d.y * t, z0];
}

// ---------- camera tween ----------
const cam = { from: null, to: null, via: null, t0: -100, dur: 2.3, at: new THREE.Vector3() };
let clock = 0;
export const now = () => clock;
export function setCamera(pose, instant) {
  const to = { pos: pose.pos.slice(), at: pose.at.slice(), drift: pose.drift || 0 };
  if (instant || REDUCED || (!cam.to && !pose.from) || pose.cut) { cam.from = cam.to = to; cam.via = null; cam.t0 = -100; return; }
  cam.from = pose.from ? { pos: pose.from.pos.slice(), at: pose.from.at.slice() } : { pos: camera.position.toArray(), at: cam.at.toArray() };
  cam.to = to; cam.via = pose.via || null; cam.t0 = clock + (pose.hold || 0); cam.dur = pose.dur || 2.3;
}
const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
function updateCamera() {
  if (!cam.to) return;
  const e = easeIO(clamp01((clock - cam.t0) / cam.dur));
  const p = cam.via ? lerp3(lerp3(cam.from.pos, cam.via, e), lerp3(cam.via, cam.to.pos, e), e) : lerp3(cam.from.pos, cam.to.pos, e);
  cam.at = new THREE.Vector3(...lerp3(cam.from.at, cam.to.at, e));
  // slow orbit drift around the target once the camera has arrived
  if (cam.to.drift) {
    const ang = cam.to.drift * Math.sin(0.18 * Math.max(0, clock - cam.t0 - cam.dur));
    const dx = p[0] - cam.at.x, dz = p[2] - cam.at.z, c = Math.cos(ang), s = Math.sin(ang);
    p[0] = cam.at.x + c * dx + s * dz; p[2] = cam.at.z - s * dx + c * dz;
  }
  camera.position.set(...p); camera.lookAt(cam.at);
}

// ---------- canvas wipe between flat and 3D sections ----------
const wipe = { v: 0, from: 0, to: 0, t0: -100, dur: 1.1 };
// opts.fade: cross-fade instead of a wipe; opts.canvasAt / opts.flatAfter: when it starts (s)
export function showCanvas(on, instant, opts = {}) {
  const target = on ? 1 : 0;
  wipe.fade = !!opts.fade || !!opts.flatAfter;
  if (instant || REDUCED) { wipe.v = wipe.from = wipe.to = target; wipe.t0 = -100; return; }
  if (opts.flatAfter) { wipe.v = wipe.from = 1; wipe.to = 0; wipe.t0 = clock + opts.flatAfter; wipe.dur = 0.6; return; }
  wipe.dur = wipe.fade ? (opts.fadeDur || 0.6) : 1.1;
  if (target === wipe.to && !opts.canvasAt) return;
  wipe.from = wipe.v; wipe.to = target; wipe.t0 = clock + (opts.canvasAt || 0);
}
function updateWipe() {
  const e = easeIO(clamp01((clock - wipe.t0) / wipe.dur));
  wipe.v = wipe.from + (wipe.to - wipe.from) * e;
  // wipe in from the right edge, wipe out towards the left edge
  const p = ((1 - wipe.v) * 100).toFixed(2);
  if (wipe.fade) { canvas.style.clipPath = 'none'; canvas.style.opacity = wipe.v.toFixed(3); }
  else { canvas.style.opacity = 1; canvas.style.clipPath = wipe.to >= wipe.from ? `inset(0 0 0 ${p}%)` : `inset(0 ${p}% 0 0)`; }
  canvas.style.visibility = wipe.v < 0.001 ? 'hidden' : 'visible';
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
}
addEventListener('resize', fit);

// ---------- loop ----------
const hooks = [];
export const onFrame = (fn) => hooks.push(fn);
let last = performance.now();
export const frameTimes = [];
function loop(nowMs) {
  const dt = Math.min(0.1, (nowMs - last) / 1000); last = nowMs; clock += dt;
  frameTimes.push(dt); if (frameTimes.length > 240) frameTimes.shift();
  for (const h of hooks) h(clock, dt);
  updateCamera(); updateWipe();
  if (wipe.v > 0.001) renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
export function start() { fit(); requestAnimationFrame(loop); }
