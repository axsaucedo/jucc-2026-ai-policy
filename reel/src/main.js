// Navigation, text layer and per-stop text animations (counters, typing, falling letters).
import './style.css';
import { applyForm, setPlanes, setCamera, start, onFrame, now, REDUCED, frameTimes } from './engine.js';
import { STOPS } from './stops.js';
import { NOTES } from './notes.js';

const layers = document.getElementById('layers');
const numEl = document.getElementById('num');
const notesEl = document.getElementById('notes');
let idx = -1;
let pending = [];   // later particle phases of the current stop
let anims = [];     // per-frame text animations of the current stop
let cache = new Map();

function formsOf(i) {
  if (!cache.has(i)) cache.set(i, STOPS[i].forms.map((p) => ({ at: p.at || 0, dur: p.dur, f: p.build() })));
  return cache.get(i);
}

function go(n, instant = false) {
  n = Math.max(0, Math.min(STOPS.length - 1, n));
  if (n === idx && !instant) return;
  idx = n;
  const s = STOPS[n];
  const t0 = now();

  // particles: first phase now, later phases on the clock
  const fs = formsOf(n);
  if (instant) { applyForm(fs[fs.length - 1].f, true); pending = []; }
  else { applyForm(fs[0].f, false, fs[0].dur); pending = fs.slice(1).map((p) => ({ t: t0 + p.at, p })); }
  setCamera(s.pose, instant);
  setPlanes(s.planes, instant);

  // text layer
  for (const old of [...layers.children]) {
    if (instant || REDUCED) old.remove();
    else { old.classList.add('out'); setTimeout(() => old.remove(), 500); }
  }
  const L = document.createElement('div');
  L.innerHTML = s.text() + (s.foot ? `<div class="foot a" style="--d:${s.footD ?? 1.2}s">${s.foot}</div>` : '');
  if (instant || REDUCED) L.classList.add('instant', 'in');
  layers.appendChild(L);
  if (!instant && !REDUCED) { L.getBoundingClientRect(); requestAnimationFrame(() => L.classList.add('in')); }
  anims = s.after ? [].concat(s.after(L)).filter(Boolean).map((fn) => ({ fn, t0 })) : [];
  if (instant || REDUCED) for (const a of anims) { a.t0 = t0 - 1e3; a.fn(1e3); }

  numEl.textContent = `${n + 1} / ${STOPS.length}`;
  history.replaceState(null, '', '#' + (n + 1));
  notesEl.innerHTML = '<ul>' + NOTES[n].map((t) => `<li>${t}</li>`).join('') + '</ul>';
}

onFrame((clock) => {
  for (const p of pending.filter((q) => clock >= q.t)) applyForm(p.p.f, false, p.p.dur);
  pending = pending.filter((q) => clock < q.t);
  for (const a of anims) a.fn(clock - a.t0);
});

// ---------- input ----------
addEventListener('keydown', (e) => {
  const k = e.key;
  if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(k)) { e.preventDefault(); go(idx + 1); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); go(idx - 1, true); }
  else if (k === 'Home') go(0, true);
  else if (k === 'End') go(STOPS.length - 1, true);
  else if (k === 'n' || k === 'N') notesEl.classList.toggle('show');
  else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
});
addEventListener('click', (e) => { if (!notesEl.contains(e.target)) go(idx + 1); });
addEventListener('hashchange', () => { const n = (parseInt(location.hash.slice(1)) || 1) - 1; if (n !== idx) go(n, true); });

start();
const first = (parseInt(location.hash.slice(1)) || 1) - 1;
go(first, first !== 0);
if (first === 0) { /* the title plays in on open */ }
// particle settle time of stop n: latest phase start + its slowest particle (delay + seed spread + move)
const particleSettle = (n) => Math.max(...formsOf(n).map((p) => p.at + Math.max(...p.f.delay) + 0.25 + (p.dur || p.f.dur)));
window.__reel = { go, particleSettle, get i() { return idx; }, n: STOPS.length, transDur: 2.3, fps: () => frameTimes.length / frameTimes.reduce((a, b) => a + b, 0) };
