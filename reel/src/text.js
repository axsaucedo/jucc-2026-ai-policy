// Small text animations used by the stops: counters, typing and falling letters.
import { easeIO } from './engine.js';

// counter: el counts from `from` to `to` starting at d seconds
export function counter(el, to, d, { from = 0, dur = 1.4, suffix = '' } = {}) {
  return (t) => {
    const e = easeIO(Math.min(1, Math.max(0, (t - d) / dur)));
    el.textContent = Math.round(from + (to - from) * e).toLocaleString('es') + suffix;
  };
}
// typing: reveal the .k spans of el one by one starting at d
export function typing(el, d, perChar = 0.016) {
  const chars = [...el.querySelectorAll('.tc')];
  return (t) => {
    const k = Math.floor((t - d) / perChar);
    chars.forEach((c, i) => { c.style.visibility = i < k ? 'visible' : 'hidden'; });
  };
}
// falling code letters that settle into the real text
const CODE = '{}()[];=<>/01$#&|!*+';
export function falling(el, d) {
  const chars = [...el.querySelectorAll('.ch')];
  const r = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const meta = chars.map((c, i) => ({ c, real: c.textContent, d: d + r(i) * 1.1, y: -500 - r(i + 50) * 400 }));
  return (t) => {
    for (const m of meta) {
      const u = Math.min(1, Math.max(0, (t - m.d) / 1.1)), e = easeIO(u);
      m.c.style.transform = `translate3d(0, ${(m.y * (1 - e)).toFixed(1)}px, 0)`;
      m.c.style.opacity = Math.min(1, u * 4).toFixed(2);
      m.c.textContent = u >= 0.82 || m.real === ' ' ? m.real : CODE[Math.floor(r(Math.floor(t * 14) + m.d * 100) * CODE.length)];
    }
  };
}

