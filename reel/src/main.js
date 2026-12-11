// Navigation, text layer and per-stop text animations (counters, typing).
import './style.css';
import { setCamera, showCanvas, start, onFrame, now, REDUCED, frameTimes } from './engine.js';
import { enterWorld, updateWorld } from './world.js';
import { setTokens, tickTokens } from './morph.js';
import { STOPS } from './stops.js';
import { NOTES } from './notes.js';
import { openPresenter, updatePresenter } from './presenter.js';

const layers = document.getElementById('layers');
const under = document.getElementById('under');
const numEl = document.getElementById('num');
const notesEl = document.getElementById('notes');
let idx = -1;
let anims = [];     // per-frame text animations of the current stop

function go(n, instant = false) {
  n = Math.max(0, Math.min(STOPS.length - 1, n));
  if (n === idx && !instant) return;
  idx = n;
  const s = STOPS[n];
  const t0 = now();

  // 3D world (or the flat look, with the canvas wiped away)
  showCanvas(!!s.three && !s.three.flatAfter, instant, s.three || {});
  setTokens(s.tokens ? s.tokens() : [], t0, instant);
  if (s.three) { setCamera(s.three.pose, instant); enterWorld(s.three, instant); }

  // text layer, plus an "under" layer that sits below the morph shapes (for the flat map)
  const layer = (box, html) => {
    for (const old of [...box.children]) {
      if (instant || REDUCED) old.remove();
      else { old.classList.add('out'); setTimeout(() => old.remove(), 500); }
    }
    const el = document.createElement('div');
    el.innerHTML = html;
    if (instant || REDUCED) el.classList.add('instant', 'in');
    box.appendChild(el);
    if (!instant && !REDUCED) { el.getBoundingClientRect(); requestAnimationFrame(() => el.classList.add('in')); }
    return el;
  };
  layer(under, s.under ? s.under() : '');
  const L = layer(layers, s.text() + (s.foot ? `<div class="foot a" style="--d:${s.footD ?? 1.2}s">${s.foot}</div>` : ''));
  anims = s.after ? [].concat(s.after(L)).filter(Boolean).map((fn) => ({ fn, t0 })) : [];
  if (instant || REDUCED) for (const a of anims) { a.t0 = t0 - 1e3; a.fn(1e3); }

  numEl.textContent = `${n + 1} / ${STOPS.length}`;
  history.replaceState(null, '', '#' + (n + 1));
  notesEl.innerHTML = '<ul>' + NOTES[n].map((t) => `<li>${t}</li>`).join('') + '</ul>';
  updatePresenter(n);
}

onFrame((clock) => {
  updateWorld(clock);
  tickTokens(clock);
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
  else if (k === 'p' || k === 'P') openPresenter(go);
  else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
});
addEventListener('click', (e) => { if (!notesEl.contains(e.target)) go(idx + 1); });
addEventListener('hashchange', () => { const n = (parseInt(location.hash.slice(1)) || 1) - 1; if (n !== idx) go(n, true); });

start();
const first = (parseInt(location.hash.slice(1)) || 1) - 1;
go(first, first !== 0);
window.__reel = { go, get i() { return idx; }, n: STOPS.length, transDur: 2.3, fps: () => frameTimes.length / frameTimes.reduce((a, b) => a + b, 0) };
