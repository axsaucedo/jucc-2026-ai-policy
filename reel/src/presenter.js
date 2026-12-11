// Presenter window (press P): timer, current slide and its notes, previous and next thumbnails.
// The window is an about:blank popup written from here, so it works from file:// with no server.
import { NOTES, TITLES } from './notes.js';
import { THUMBS } from './thumbs.js';

let win = null, cur = 0, goFn = null;
let started = 0, paused = true, elapsed = 0, tick = null;
let size = parseFloat(localStorage.getItem('presenterSize') || '30');

const CSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif; background: #0d1117; color: #fff; height: 100vh; display: grid; grid-template-columns: 46% 54%; overflow: hidden; }
.left { padding: 22px; border-right: 1px solid #2a313c; display: flex; flex-direction: column; gap: 18px; overflow: auto; }
.right { display: flex; flex-direction: column; min-height: 0; }
.timer { display: flex; align-items: center; gap: 14px; }
.time { font-size: 44px; font-weight: 700; font-variant-numeric: tabular-nums; min-width: 190px; }
button { background: #1b222c; color: #fff; border: 1px solid #2a313c; border-radius: 6px; font-size: 18px; padding: 10px 18px; cursor: pointer; }
button:hover { border-color: #ff6a2b; }
.cur img { width: 100%; border: 2px solid #ff6a2b; border-radius: 4px; display: block; background: #000; aspect-ratio: 16/9; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.pair figure { cursor: pointer; }
.pair img { width: 100%; border: 1px solid #2a313c; border-radius: 4px; display: block; background: #000; aspect-ratio: 16/9; }
.pair img[src=""] { visibility: hidden; }
figcaption { text-align: center; font-size: 16px; color: #9aa4b2; margin-top: 6px; }
.head { display: flex; justify-content: space-between; align-items: center; padding: 18px 26px; border-bottom: 1px solid #2a313c; }
.head .n { font-size: 22px; font-weight: 700; }
.head .t { font-size: 18px; color: #ff6a2b; margin-top: 4px; }
.notes { padding: 24px 30px; overflow: auto; flex: 1; line-height: 1.35; }
.notes p { margin-bottom: 0.7em; }
.hint { font-size: 14px; color: #6b7480; padding: 10px 26px; border-top: 1px solid #2a313c; }
`;

const fmt = (ms) => { const s = Math.floor(ms / 1000); return [s / 3600, (s % 3600) / 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, '0')).join(':'); };
const now = () => elapsed + (paused ? 0 : performance.now() - started);

function render() {
  if (!win || win.closed) return;
  const d = win.document, $ = (id) => d.getElementById(id);
  $('n').textContent = `Slide ${cur + 1} of ${NOTES.length}`;
  $('t').textContent = TITLES[cur] || '';
  $('cur').src = THUMBS[cur] || '';
  $('prev').src = THUMBS[cur - 1] || '';
  $('next').src = THUMBS[cur + 1] || '';
  $('prevCap').textContent = cur > 0 ? 'Previous' : '';
  $('nextCap').textContent = cur < NOTES.length - 1 ? 'Next' : 'End';
  $('notes').style.fontSize = size + 'px';
  $('notes').innerHTML = (NOTES[cur] || []).map((p) => `<p>${p}</p>`).join('');
  $('notes').scrollTop = 0;
}

function renderTime() {
  if (!win || win.closed) { clearInterval(tick); tick = null; return; }
  win.document.getElementById('time').textContent = fmt(now());
  win.document.getElementById('pause').textContent = paused ? 'Start' : 'Pause';
}

export function openPresenter(go) {
  goFn = go;
  if (win && !win.closed) { win.focus(); return; }
  win = window.open('', 'jucc-presenter', 'width=1280,height=800');
  if (!win) { alert('Allow pop-ups for this file to open the presenter window.'); return; }
  const d = win.document;
  d.open();
  d.write(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Presenter view · JUCC 2026</title><style>${CSS}</style></head><body>
<div class="left">
  <div class="timer"><div class="time" id="time">00:00:00</div><button id="pause">Start</button><button id="reset">Reset</button></div>
  <div class="cur"><img id="cur" alt=""></div>
  <div class="pair">
    <figure id="goPrev"><img id="prev" alt=""><figcaption id="prevCap">Previous</figcaption></figure>
    <figure id="goNext"><img id="next" alt=""><figcaption id="nextCap">Next</figcaption></figure>
  </div>
</div>
<div class="right">
  <div class="head"><div><div class="n" id="n"></div><div class="t" id="t"></div></div><div><button id="smaller">−</button> <button id="bigger">+</button></div></div>
  <div class="notes" id="notes"></div>
  <div class="hint">Right, Space or click Next: forward · Left: back · Home / End · Share only the reel window, not this one.</div>
</div></body></html>`);
  d.close();
  const $ = (id) => d.getElementById(id);
  $('pause').onclick = () => { if (paused) { started = performance.now(); paused = false; } else { elapsed = now(); paused = true; } renderTime(); };
  $('reset').onclick = () => { elapsed = 0; started = performance.now(); renderTime(); };
  $('smaller').onclick = () => { size = Math.max(16, size - 3); localStorage.setItem('presenterSize', size); render(); };
  $('bigger').onclick = () => { size = Math.min(72, size + 3); localStorage.setItem('presenterSize', size); render(); };
  $('goPrev').onclick = () => goFn(cur - 1, true);
  $('goNext').onclick = () => goFn(cur + 1);
  win.addEventListener('keydown', (e) => {
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(k)) { e.preventDefault(); goFn(cur + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); goFn(cur - 1, true); }
    else if (k === 'Home') goFn(0, true);
    else if (k === 'End') goFn(NOTES.length - 1, true);
  });
  render(); renderTime();
  if (!tick) tick = setInterval(renderTime, 250);
}

export function updatePresenter(n) { cur = n; render(); }
