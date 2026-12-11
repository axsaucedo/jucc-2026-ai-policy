// Small text animations used by the stops: counters and typing.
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
