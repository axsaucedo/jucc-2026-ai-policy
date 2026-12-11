// The 16 stops. Each has a camera pose, layer-plane state, one or more particle formations
// (phases, `at` seconds after the click), the HTML text and optional text animations.
// Content is from slides/index.html; do not add facts here.
import { Form, N, PLANE_Y, PW, PD, unproj, proj, hex, sampleShape, rng } from './engine.js';
import { counter, typing, falling } from './text.js';

const WHITE = [0.82, 0.88, 0.96], ACC = hex('#ff6a2b'), SOFT = hex('#ffb38a');
const TIER = ['#ff3b57', '#ff6a2b', '#f5c542', '#5ee6a0'].map(hex);
const FRONT = { pos: [0, 0, 20], at: [0, 0, 0] };
const d = (s) => `style="--d:${s}s"`;
const at = (x, y, extra = '') => `style="left:${x}px;top:${y}px;${extra}"`;
const letters = (t, d0, step) => [...t].map((c, i) => `<span class="ch a" style="--d:${(d0 + i * step).toFixed(2)}s">${c === ' ' ? ' ' : c}</span>`).join('');
const gauss = (r) => { let s = 0; for (let i = 0; i < 3; i++) s += r(); return (s / 3 - 0.5) * 2; };

// ---------- particle building blocks ----------
function blob(F, [x, y, z], rad, n, c, a, s, delay, pulse = 0) {
  const r = F.r;
  for (let i = 0; i < n; i++) {
    const t = r() * Math.PI * 2, q = Math.sqrt(r()) * rad, u = gauss(r) * rad * 0.4;
    F.put(x + Math.cos(t) * q, y + Math.sin(t) * q, z + u, s * (0.7 + r() * 0.6), c, a, delay + r() * 0.15, pulse);
  }
}
function segment(F, a, b, n, c, al, s, delay, spread = 0, delayFn = null) {
  const r = F.r;
  for (let i = 0; i < n; i++) {
    const t = r();
    F.put(a[0] + (b[0] - a[0]) * t + gauss(r) * spread, a[1] + (b[1] - a[1]) * t + gauss(r) * spread, a[2] + (b[2] - a[2]) * t + gauss(r) * spread,
      s * (0.7 + r() * 0.6), c, al * (0.6 + r() * 0.4), delayFn ? delayFn(t) : delay + r() * 0.3);
  }
}
function onPlane(F, k, n, c, a, s, delay, mode = 0) {
  const r = F.r, y = PLANE_Y[k];
  for (let i = 0; i < n; i++) F.put((r() * 2 - 1) * PW * 0.96, y + gauss(r) * 0.05, (r() * 2 - 1) * PD * 0.96, s * (0.6 + r() * 0.8), c, a * (0.5 + r() * 0.5), delay + r() * 0.5, 0, mode);
}
function lattice(F, k, nodeN, edgeN, cNode, cEdge, aN, aE, delay) {
  const r = rng(5), y = PLANE_Y[k], nodes = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) nodes.push([-PW * 0.85 + i * PW * 0.283 + (r() - 0.5) * 0.7, y, -PD * 0.78 + j * PD * 0.52 + (r() - 0.5) * 0.5]);
  const edges = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) {
    const a = j * 7 + i;
    if (i < 6) edges.push([a, a + 1]);
    if (j < 3) edges.push([a, a + 7]);
    if (i < 6 && j < 3 && r() < 0.35) edges.push([a, a + 8]);
  }
  nodes.forEach((p, i) => { for (let q = 0; q < nodeN; q++) { const t = F.r() * 6.283, rr = Math.sqrt(F.r()) * 0.16; F.put(p[0] + Math.cos(t) * rr, y + gauss(F.r) * 0.05, p[2] + Math.sin(t) * rr, 0.08, cNode, aN, delay + i * 0.03, 0.25); } });
  edges.forEach(([a, b]) => segment(F, nodes[a], nodes[b], edgeN, cEdge, aE, 0.05, delay + 0.5, 0.015));
}
function riseField(F, wx, wz, c, a, n = N) {
  const r = F.r;
  while (F.k < n) {
    const orange = r() < 0.07;
    F.put((r() * 2 - 1) * wx, 0, (r() * 2 - 1) * wz, 0.05 + r() * 0.06, orange ? ACC : c, a * (0.4 + r() * 0.6), r() * 1.2);
  }
  return F;
}
// a 2D shape (sampled from a canvas drawing) placed at a stage spot
function glyph(F, pose, cx, cy, size, draw, n, c, a, s, delay, pulse = 0, delayFn = null) {
  const pts = sampleShape(draw, n, F.r);
  for (const [u, v] of pts) {
    const [x, y, z] = unproj(pose, cx + u * size, cy + v * size);
    F.put(x, y, z + gauss(F.r) * 0.05, s * (0.7 + F.r() * 0.6), c, a, delayFn ? delayFn(u, v) : delay + F.r() * 0.3, pulse);
  }
}

// ---------- globe ----------
const G = { c: [-5.4, -0.6, 0], r: 5 };
function sph(lat, lon, rad, rot = null) {
  const p = lat * Math.PI / 180, l = lon * Math.PI / 180;
  let x = rad * Math.cos(p) * Math.sin(l), y = rad * Math.sin(p), z = rad * Math.cos(p) * Math.cos(l);
  if (rot) { // baked turn: longitude then tilt
    const a = rot.lon * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    [x, z] = [c * x + s * z, -s * x + c * z];
    const t = rot.lat * Math.PI / 180, ct = Math.cos(t), st = Math.sin(t);
    [y, z] = [y * ct - z * st, y * st + z * ct];
  }
  return [G.c[0] + x, G.c[1] + y, G.c[2] + z];
}
function globeDots(F, n, rot, a = 0.4) {
  const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2, lat = Math.asin(y) * 180 / Math.PI, lon = ((i * ga) % (2 * Math.PI)) * 180 / Math.PI - 180;
    F.put(...sph(lat, lon, G.r, rot), 0.06, WHITE, a, 0.1 + F.r() * 0.6);
  }
}
function marker(F, lat, lon, c, delay, pulse, rot, n = 70, rad = 0.14) {
  const p = sph(lat, lon, G.r * 1.012, rot), r = F.r;
  for (let i = 0; i < n; i++) F.put(p[0] + gauss(r) * rad, p[1] + gauss(r) * rad, p[2] + gauss(r) * rad, 0.09, c, 0.95, delay + r() * 0.2, pulse);
}
function ring(F, lat, lon, rad, n, c, delay, rot) {
  // a ring on the surface: points at angular distance rad (degrees) around (lat, lon)
  const toV = (la, lo) => { const p = la * Math.PI / 180, l = lo * Math.PI / 180; return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]; };
  const c0 = toV(lat, lon), up = [0, 1, 0];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
  const e1 = norm(cross(up, c0)), e2 = cross(c0, e1), ar = rad * Math.PI / 180;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const v = c0.map((x, j) => x * Math.cos(ar) + (e1[j] * Math.cos(t) + e2[j] * Math.sin(t)) * Math.sin(ar));
    const lat2 = Math.asin(v[1]) * 180 / Math.PI, lon2 = Math.atan2(v[0], v[2]) * 180 / Math.PI;
    F.put(...sph(lat2, lon2, G.r * 1.015, rot), 0.07, c, 1, delay + (i / n) * 0.5, 0.3);
  }
}
const COUNTRIES = [
  // [lat, lon, category] 0 in force by risk, 1 partly, 2 another path, 3 in progress (EU style)
  [42, 12.5, 0], [16, 107, 0], [48, 67, 0], [-10, -76, 0],
  [36, 128, 1], [23.7, 121, 1], [35, 104, 1],
  [36, 138, 2], [54, -2, 2], [39, -98, 2], [-33, -56, 2],
  [-14, -51, 3], [-33, -71, 3], [4, -73, 3],
];
const CAT = [ACC, hex('#f5c542'), hex('#8a94a3'), [1, 1, 1]];

// ---------- stack poses ----------
const STACK = (k) => ({ pos: [9, 7 + PLANE_Y[k] * 0.35, 21], at: [2.6, PLANE_Y[k] * 0.3 - 0.3, 0] });
const LAYERS = [['Datos', 'GDPR · 2018'], ['Modelos', 'AI Act · 2024'], ['Agentes', 'Digital Fairness Act · propuesta 2026']];
function stackText(pose, lit) {
  const labels = LAYERS.map(([n, s], k) => {
    const [x, y] = proj(pose, PW, PLANE_Y[k], PD), [, y2] = proj(pose, PW, PLANE_Y[k], -PD);
    return `<div class="abs layer a l ${k === lit ? 'hl' : ''}" ${at(x + 50, (y + y2) / 2 - 50, `--d:${k === lit ? 0.9 : 0.4 + k * 0.1}s`)}><div class="n">${n}</div><div class="s">${s}</div></div>`;
  }).join('');
  return `<h2 class="abs a" ${at(140, 100, '--d:.2s')}>Europa regula por capas</h2>${labels}`;
}

// ---------- the stops ----------
export const STOPS = [
  // 1 Title
  {
    pose: { pos: [0, -9.5, 15], at: [0, 0.8, 0] },
    planes: { vis: [0.6, 0.6, 0.6], lit: -1 },
    forms: [{ build: () => { const F = new Form({ rise: { range: 22, speed: 0.55 } }); return riseField(F, 15, 8, WHITE, 0.5); } }],
    text: () => `<div class="abs" ${at(140, 330)}>
      <div class="kicker a" ${d(0.2)}>JUCC 2026 · Montevideo</div>
      <h1 style="margin-top:22px">${letters('De los datos a los agentes', 0.35, 0.035)}</h1>
      <div class="sub a" style="margin-top:26px;--d:1.4s">Cómo regula Europa la IA</div>
      <div class="sub a" style="margin-top:80px;color:#fff;--d:1.9s">Alejandro Saucedo</div></div>`,
  },
  // 2 About me
  {
    pose: FRONT, planes: null,
    forms: [{
      build: () => {
        const F = new Form();
        const P = [[1380, 300], [1700, 470], [1600, 800], [1250, 840], [1120, 560]].map(([x, y]) => unproj(FRONT, x, y));
        const nd = (i) => Math.max(0, 0.4 * i - 0.2);
        P.forEach((p, i) => blob(F, p, 0.3, 380, i === 0 ? ACC : (i % 2 ? SOFT : ACC), 0.95, 0.08, nd(i), 0.3));
        [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [4, 1]].forEach(([a, b]) => segment(F, P[a], P[b], 160, WHITE, 0.55, 0.05, Math.max(nd(a), nd(b)) + 0.3, 0.02));
        return F.dust();
      },
    }],
    text: () => {
      const R = [['Director of AI, Data &amp; Platform', 'Zalando'], ['AI Expert', 'United Nations'], ['Board Member', 'ACM'], ['Founding Committee Member', 'ACM LATAM AI Policy Committee'], ['Scientific Advisor', 'Institute for Ethical AI Alignment &amp; Safety']];
      return `<h2 class="abs a" ${at(140, 110, '--d:.1s')}>Sobre mí</h2>` +
        R.map(([a, b], i) => `<div class="abs role a l" ${at(140, 290 + i * 130, `--d:${0.5 + 0.4 * i}s`)}>${a}<span>${b}</span></div>`).join('');
    },
  },
  // 3 ACM numbers
  (() => {
    const S = [
      { v: 30, suf: '+', l: 'respuestas y documentos de política' },
      { v: 11, suf: ' de 11', l: 'grandes leyes digitales europeas comentadas', dots: [11, 11] },
      { v: 13, suf: '', l: 'mandatos: Comisión Europea, ONU, ACM, IEEE, ISO/IEC' },
      { v: 8, suf: ' de 12', l: 'recomendaciones integradas en el Código de práctica de IA de propósito general', dots: [12, 8] },
      { v: 3, suf: ' de 4', l: 'pedidos reflejados en el marco de IA del Reino Unido', dots: [4, 3] },
      { v: 5, suf: '', l: 'regiones: UE, Reino Unido, EE. UU., América Latina, ONU' },
    ];
    const cell = (i) => [140 + (i % 3) * 600, 330 + Math.floor(i / 3) * 330];
    const cd = (i) => 0.3 + i * 0.25;
    return {
      pose: FRONT, planes: null,
      forms: [{
        build: () => {
          const F = new Form();
          S.forEach((s, i) => {
            if (!s.dots) return;
            const [x, y] = cell(i);
            for (let j = 0; j < s.dots[0]; j++) {
              const on = j < s.dots[1];
              blob(F, unproj(FRONT, x + 12 + j * 32, y + 128), 0.085, 80, on ? ACC : WHITE, on ? 1 : 0.5, 0.045, cd(i) + 0.2 + j * 1.0 / s.dots[0], on ? 0.15 : 0);
            }
          });
          return F.dust();
        },
      }],
      text: () => `<div class="kicker abs a" ${at(140, 110, '--d:.1s')}>Trabajo en política tecnológica, 2020-2026</div>
        <h2 class="abs a" ${at(140, 160, '--d:.2s')}>Lo que hicimos desde ACM</h2>` +
        S.map((s, i) => { const [x, y] = cell(i); return `<div class="abs stat a" ${at(x, y, `--d:${cd(i)}s`)}><div class="v" data-i="${i}">0${s.suf}</div><div class="l">${s.l}</div></div>`; }).join(''),
      after: (L) => S.map((s, i) => counter(L.querySelector(`[data-i="${i}"]`), s.v, cd(i) + 0.2, { suffix: s.suf, dur: 1.3 })),
      foot: 'Fuente: ethical.institute/policy · ACM Europe TPC, respuesta al segundo borrador del Código (ene 2025) y comentarios al White Paper del Reino Unido (jun 2023)',
    };
  })(),
  // 4 Layers: data
  {
    pose: { ...STACK(0), via: [16, 4, 8] }, planes: { vis: [1, 0.55, 0.55], lit: 0 },
    forms: [{
      build: () => {
        const F = new Form();
        onPlane(F, 0, 3800, WHITE, 0.75, 0.07, 0.3);
        onPlane(F, 0, 900, ACC, 0.9, 0.07, 0.5);
        // Brussels effect: rings rippling out from the plane edges
        for (let ph = 0; ph < 4; ph++) for (let i = 0; i < 520; i++) {
          const t = F.r() * 4, side = Math.floor(t), u = (t - side) * 2 - 1;
          const [x, z] = side === 0 ? [u * PW, -PD] : side === 1 ? [PW, u * PD] : side === 2 ? [u * PW, PD] : [-PW, u * PD];
          F.put(x, PLANE_Y[0], z, 0.07, ACC, 0.8, 0.8 + F.r() * 0.4, 0, 1 + ph * 0.25);
        }
        return F.dust(0.15);
      },
    }],
    text: () => stackText(STACK(0), 0),
  },
  // 5 Data: the base
  (() => {
    const GX = 1600, GY = [380, 610, 840], SZ = 200;
    const shield = (c) => { c.lineWidth = 12; c.beginPath(); c.moveTo(100, 18); c.lineTo(170, 45); c.lineTo(165, 110); c.quadraticCurveTo(150, 165, 100, 188); c.quadraticCurveTo(50, 165, 35, 110); c.lineTo(30, 45); c.closePath(); c.stroke(); c.fillRect(82, 80, 36, 50); };
    const move = (c) => { c.lineWidth = 10; c.strokeRect(10, 60, 60, 80); c.strokeRect(130, 60, 60, 80); c.lineWidth = 9; c.beginPath(); c.moveTo(78, 100); c.lineTo(122, 100); c.stroke(); c.beginPath(); c.moveTo(108, 84); c.lineTo(124, 100); c.lineTo(108, 116); c.stroke(); };
    const reopen = (c) => { c.lineWidth = 10; c.strokeRect(45, 20, 110, 160); c.fillRect(65, 55, 70, 9); c.fillRect(65, 85, 70, 9); c.fillRect(65, 115, 45, 9); c.beginPath(); c.arc(150, 150, 34, 0.3, 5.6); c.stroke(); };
    const L = [["2018 · GDPR", "la primera ley digital europea que se volvió referencia mundial: el efecto Bruselas"], ["2022 · Data Act", "aplica desde sep 2025. ACM: <i>\"la dificultad técnica de transferir datos entre proveedores es el principal obstáculo\"</i>"], ["2026 · Digital Omnibus", "Europa reabre el GDPR para simplificarlo; todavía sin acuerdo <span class=\"dim\">(más de 1.750 enmiendas)</span>"]];
    return {
      pose: FRONT, planes: null,
      forms: [{ build: () => {
        const F = new Form();
        glyph(F, FRONT, GX, GY[0], SZ, shield, 1300, ACC, 0.95, 0.06, 0.3);
        glyph(F, FRONT, GX, GY[1], SZ, move, 1300, WHITE, 0.9, 0.06, 1.2);
        glyph(F, FRONT, GX, GY[2], SZ, reopen, 1300, SOFT, 0.9, 0.06, 2.1);
        return F.dust();
      } }],
      text: () => `<h2 class="abs a" ${at(140, 100, 'width:1640px;--d:.1s')}>Datos: la base</h2>` +
        L.map(([b, t], i) => `<div class="abs ev a l" ${at(140, GY[i] - 70, `--d:${0.4 + 0.9 * i}s`)}><b>${b}</b>${t}</div>`).join(''),
      foot: "Fuentes: Reglamento (UE) 2016/679 · Reglamento (UE) 2023/2854 · ACM Europe TPC, comentarios al Data Act (13 may 2022) · Parlamento Europeo, procedimiento 2025/0360(COD)", footD: 2.4,
    };
  })(),
  // 5 Layers: models
  {
    pose: STACK(1), planes: { vis: [0.7, 1, 0.55], lit: 1 },
    forms: [{
      build: () => {
        const F = new Form();
        onPlane(F, 0, 1600, WHITE, 0.35, 0.06, 0);
        lattice(F, 1, 90, 60, ACC, WHITE, 0.95, 0.6, 0.2);
        onPlane(F, 1, 900, WHITE, 0.3, 0.05, 0.4);
        return F.dust(0.15);
      },
    }],
    text: () => stackText(STACK(1), 1),
  },
  // 6 How the AI Act was born
  (() => {
    const Y = 600, X = (i) => 140 + 1640 * (0.05 + 0.1 * i);
    const P = [
      ['2018', 'Grupo de expertos', 'La Comisión reúne a 52 expertos'],
      ['2019', 'Guías éticas', '7 requisitos para una IA confiable'],
      ['2020', 'Libro Blanco', 'Propone regular según el riesgo; consulta pública', 1],
      ['2021', 'Propuesta de ley', 'La Comisión publica el texto', 1],
      ['nov 2022', 'Llega ChatGPT', 'El Parlamento agrega reglas para modelos de propósito general'],
      ['dic 2023', 'Acuerdo político', 'Parlamento, Consejo y Comisión cierran el texto'],
      ['2024', 'Ley en vigor', '1 de agosto'],
      ['2025', 'Prohibiciones y modelos', 'Prohibiciones en febrero; modelos de propósito general y Código de práctica en agosto', 1],
      ['2026', 'Simplificación', 'El Omnibus aplaza el alto riesgo', 1],
      ['2027-28', 'Alto riesgo', 'Empleo, crédito, educación; luego productos'],
    ];
    const pd = (i) => 0.08 + 0.16 * i;
    return {
      pose: { ...FRONT, via: [-18, 1, 12], dur: 2.4 }, planes: null,
      forms: [{
        build: () => {
          const F = new Form();
          const a = unproj(FRONT, 140, Y), b = unproj(FRONT, 1780, Y);
          segment(F, a, b, 1800, WHITE, 0.6, 0.05, 0, 0.02, (t) => t * 1.6);
          P.forEach((p, i) => blob(F, unproj(FRONT, X(i), Y), 0.12, 90, p[3] ? ACC : [1, 1, 1], 1, 0.07, pd(i), p[3] ? 0.7 : 0));
          // the new lane for general-purpose models branches off at nov 2022
          const x0 = X(4), lane = [];
          for (let i = 0; i < 900; i++) {
            const u = F.r(), sx = x0 + u * (1780 - x0), k = Math.min(1, (sx - x0) / 110), sy = Y - 26 * (k * k * (3 - 2 * k));
            const [x, y, z] = unproj(FRONT, sx, sy);
            F.put(x, y, z, 0.05, SOFT, 0.85, 1.0 + u * 1.0);
          }
          return F.dust();
        },
      }],
      text: () => `<h2 class="abs a" ${at(140, 100, '--d:.1s')}>Cómo nació el AI Act</h2>` +
        P.map((p, i) => {
          const up = i % 2 === 0;
          const pos = up ? `left:${X(i)}px;bottom:${1080 - Y + 46}px` : `left:${X(i)}px;top:${Y + 34}px`;
          const body = `<div class="y">${p[0]}</div><div class="t"><b>${p[1]}</b>${p[2]}${p[3] ? '<i>ACM</i>' : ''}</div>`;
          return `<div class="abs tp a ${up ? 'up' : ''}" style="${pos};--d:${(0.35 + pd(i)).toFixed(2)}s">${body}</div>`;
        }).join('') +
        `<div class="abs legend a" ${at(140, 930, '--d:2.6s')}><i></i>respuesta de ACM a la consulta pública</div>`,
      foot: 'Fuentes: Comisión Europea, Consejo de la UE, Parlamento Europeo · Reglamento (UE) 2024/1689 · Omnibus de IA (DO, 24 jul 2026)', footD: 2.6,
    };
  })(),
  // 7 Risk pyramid
  (() => {
    const pose = { pos: [0, 3.4, 20], at: [0, 0.2, 0] };
    const CX = -6.3, TOP = 4.2, BOT = -4.2, GAP = 0.18;
    const span = (k) => { const h = (TOP - BOT) / 4; return [TOP - (k + 1) * h + GAP / 2, TOP - k * h - GAP / 2]; };
    const hw = (y) => 0.45 + (TOP - y) / (TOP - BOT) * 3.7;
    const td = (k) => 0.2 + 0.45 * k;
    const T = [
      ['Prohibido', 'puntuación social · reconocimiento de emociones en trabajo y escuela'],
      ['Alto riesgo', 'selección de CV · admisiones y exámenes · scoring de crédito'],
      ['Transparencia', 'chatbots · contenido generado · deepfakes'],
      ['Mínimo', 'filtros de spam · videojuegos'],
    ];
    return {
      pose: { ...pose, via: [-8, 8, 16] }, planes: null,
      forms: [{
        build: () => {
          const F = new Form({ spin: { cx: CX, cz: 0, speed: 0.22, base: 0.5 } });
          for (let k = 0; k < 4; k++) {
            const [y0, y1] = span(k);
            for (let i = 0; i < 1500; i++) { // faces
              const y = y0 + F.r() * (y1 - y0), w = hw(y), u = (F.r() * 2 - 1) * w, f = Math.floor(F.r() * 4);
              const [x, z] = f === 0 ? [u, w] : f === 1 ? [u, -w] : f === 2 ? [w, u] : [-w, u];
              F.put(CX + x, y, z, 0.06, TIER[k], 0.55, td(k) + F.r() * 0.3);
            }
            for (const y of [y0, y1]) for (let i = 0; i < 420; i++) { // bright rims
              const w = hw(y), u = (F.r() * 2 - 1) * w, f = Math.floor(F.r() * 4);
              const [x, z] = f === 0 ? [u, w] : f === 1 ? [u, -w] : f === 2 ? [w, u] : [-w, u];
              F.put(CX + x, y, z, 0.07, TIER[k], 1, td(k) + F.r() * 0.3);
            }
          }
          return F.dust();
        },
      }],
      text: () => `<h2 class="abs a" ${at(140, 80, '--d:.1s')}>La pirámide de riesgo</h2>` +
        T.map(([n, e], k) => {
          const [y0, y1] = span(k), [, sy] = proj(pose, CX, (y0 + y1) / 2, 0);
          return `<div class="abs tier a l" ${at(900, sy - 45, `width:470px;--d:${(0.5 + td(k)).toFixed(2)}s`)}><div class="n" style="color:${['#ff3b57', '#ff6a2b', '#f5c542', '#5ee6a0'][k]}">${n}</div><div class="e">${e}</div></div>`;
        }).join('') +
        `<div class="abs side a r" ${at(1460, 330, 'width:380px;--d:2.4s')}><div class="n">Modelos de propósito general</div><div class="e">documentación técnica · política de derechos de autor · resumen de datos de entrenamiento</div></div>
         <div class="abs side a r" ${at(1460, 600, 'width:380px;--d:2.8s')}><div class="n acc">Con riesgo sistémico</div><div class="e">más de 10<sup>25</sup> FLOPs de entrenamiento: evaluaciones, reporte de incidentes, ciberseguridad</div></div>`,
      foot: 'Fuente: Reglamento (UE) 2024/1689, art. 5, 6, 50, 51-55 y anexo III', footD: 2.8,
    };
  })(),
  // 8 The risk approach spreads (globe)
  (() => {
    const cd = (c) => 0.6 + 0.45 * c;
    const COLS = [
      ['En vigor, por riesgo', '#ff6a2b', [['Italia', 'Ley 132/2025, sigue al AI Act'], ['Vietnam', '2026, tres niveles'], ['Kazajistán', '2026, tres niveles'], ['Perú', 'ley y reglamento, tres niveles']]],
      ['En parte', '#f5c542', [['Corea del Sur', '2026, "alto impacto"'], ['Taiwán', '2026'], ['China', 'etiquetado, sin ley general']]],
      ['Otro camino', '#8a94a3', [['Japón', 'ley de promoción, sin niveles'], ['Reino Unido', 'principios, sin ley'], ['EE. UU.', 'sin ley federal; Colorado recortó la suya'], ['Uruguay', 'estrategia nacional, sin ley', 1]]],
      ['En trámite, al estilo UE', '#ffffff', [['Brasil', 'PL 2338: el más parecido al AI Act de la región'], ['Chile', 'casi los mismos cuatro niveles'], ['Colombia', 'PL 025/2026, niveles de la UE']]],
    ];
    return {
      pose: FRONT, planes: null,
      forms: [{
        build: () => {
          const F = new Form({ spin: { cx: G.c[0], cz: G.c[2], speed: -0.05, base: 58 * Math.PI / 180 }, globe: G });
          globeDots(F, 6500, null, 0.38);
          COUNTRIES.forEach(([la, lo, c]) => marker(F, la, lo, CAT[c], cd(c), c === 3 ? 1 : 0.1, null));
          ring(F, -33, -56, 4.5, 160, ACC, cd(2) + 0.3, null);
          return F.dust();
        },
      }],
      text: () => `<h2 class="abs a" ${at(140, 90, '--d:.1s')}>El enfoque de riesgo se extiende</h2>` +
        COLS.map(([h, c, items], k) => `<div class="abs col a" ${at(1080 + (k % 2) * 420, 250 + Math.floor(k / 2) * 370, `width:400px;--d:${(cd(k) + 0.2).toFixed(2)}s`)}>
          <h3 style="color:${c}"><i style="background:${c}${k === 3 ? ';background:none;box-shadow:inset 0 0 0 3px #fff' : ''}"></i>${h}</h3><ul>${items.map(([n, s, u]) => `<li${u ? ' class="acc"' : ''}>${n}<span>${s}</span></li>`).join('')}</ul></div>`).join(''),
      foot: 'Estado a diciembre de 2026. Fuentes en research/landscape/ai-act-and-global-adoption.md', footD: 2.4,
    };
  })(),
  // 9 Layers: agents
  {
    pose: { ...STACK(2), via: [18, 6, 10] }, planes: { vis: [0.6, 0.7, 1], lit: 2 },
    forms: [{ build: () => agentsForm() }],
    text: () => stackText(STACK(2), 2),
  },
  // 10 Platform laws already reach assistants
  (() => {
    const GX = 1600, GY = [395, 615, 835], SZ = 210;
    const bubble = (c) => { c.lineWidth = 11; c.beginPath(); c.roundRect(25, 40, 150, 100, 26); c.stroke(); c.beginPath(); c.moveTo(60, 140); c.lineTo(48, 175); c.lineTo(95, 140); c.stroke(); c.fillRect(62, 84, 14, 14); c.fillRect(93, 84, 14, 14); c.fillRect(124, 84, 14, 14); };
    const lens = (c) => { c.lineWidth = 13; c.beginPath(); c.arc(85, 85, 52, 0, 7); c.stroke(); c.lineWidth = 20; c.beginPath(); c.moveTo(124, 124); c.lineTo(172, 172); c.stroke(); };
    const frame = (c) => { c.lineWidth = 9; c.strokeRect(55, 20, 90, 165); };
    const leafClosed = (c) => { c.fillRect(62, 27, 76, 151); };
    const leafOpen = (c) => { c.beginPath(); c.moveTo(62, 27); c.lineTo(28, 10); c.lineTo(28, 195); c.lineTo(62, 178); c.closePath(); c.fill(); };
    const form = (stage) => () => {
      const F = new Form({ dur: stage ? 1.1 : 1.6 });
      glyph(F, FRONT, GX, GY[0], SZ, stage ? lens : bubble, 1400, stage ? ACC : WHITE, 0.95, 0.06, 0);
      if (stage >= 1) {
        glyph(F, FRONT, GX, GY[1], SZ, frame, 700, WHITE, 0.9, 0.06, 0);
        glyph(F, FRONT, GX, GY[1], SZ, stage === 2 ? leafOpen : leafClosed, 900, stage === 2 ? ACC : WHITE, stage === 2 ? 0.8 : 0.35, 0.05, 0);
      }
      return F.dust();
    };
    const E = [
      ['31 ago 2026', 'ChatGPT, primer chatbot designado bajo la DSA, como motor de búsqueda muy grande <span class="dim">(~159 M usuarios al mes en la UE)</span>'],
      ['9 jun 2026', 'la Comisión ordena a Meta abrir WhatsApp a asistentes de IA rivales'],
      ['23 jul 2026', 'Google, multa de 890 M€ bajo la DMA; AI Overviews en análisis'],
    ];
    return {
      pose: FRONT, planes: null,
      forms: [{ build: form(0) }, { at: 1.3, build: form(1) }, { at: 2.2, build: form(2) }],
      text: () => `<h2 class="abs a" ${at(140, 100, 'width:1640px;--d:.1s')}>Las leyes de plataformas ya alcanzan a los asistentes</h2>` +
        E.map(([b, t], i) => `<div class="abs ev a l" ${at(140, GY[i] - 70, `--d:${0.4 + 0.95 * i}s`)}><b>${b}</b>${t}</div>`).join('') +
        `<div class="abs big a z" ${at(GX - 250, GY[2] - 58, 'width:500px;white-space:nowrap;text-align:center;--d:2.3s')}><span data-m>0</span> M€</div>`,
      after: (L) => counter(L.querySelector('[data-m]'), 890, 2.4, { dur: 1.1 }),
      foot: 'Fuentes: Euronews (31 ago 2026) · Irish Times (9 jun 2026) · Comisión Europea, DMA (23 jul 2026)', footD: 2.6,
    };
  })(),
  // 11 DFA spec
  (() => {
    const pose = { pos: [0, 9.5, 17], at: [0, 7.6, 0] };
    const L = [
      ['<k>autonomía</k>: <q>"preguntar siempre"</q> | <q>"sobre un monto"</q> | <q>"comprar directo"</q>', 'Art. 26', 'en el primer uso, el consumidor elige cuánto decide el agente sin preguntar'],
      ['<k>si</k> proveedor.conflicto_de_interés: preguntar = <q>siempre</q>', 'Art. 26', 'si el proveedor del agente cobra o tiene un conflicto de interés, el agente siempre pregunta'],
      ['<k>art. 27</k>: <q>legible por máquinas</q>', 'Art. 27', 'información legible por máquinas cuando del otro lado también hay un agente'],
    ];
    // split marked-up code into one span per character so it can be typed
    const chars = (s) => s.split(/(<k>.*?<\/k>|<q>.*?<\/q>)/).map((part) => {
      const m = part.match(/^<(k|q)>(.*)<\/\1>$/), cls = m ? m[1] : '', txt = m ? m[2] : part;
      return [...txt].map((c) => `<span class="tc ${cls}" style="visibility:hidden">${c}</span>`).join('');
    }).join('');
    const ld = (i) => 0.5 + 0.95 * i;
    return {
      pose: { ...pose, dur: 2 }, planes: { vis: [0, 0, 1], lit: 2 },
      forms: [{ build: () => agentsForm(true) }],
      text: () => `<div class="kicker abs a" ${at(140, 100, '--d:.1s')}>Digital Fairness Act · propuesta del 11 nov 2026</div>
        <h2 class="abs a" ${at(140, 150, 'font-size:62px;--d:.2s')}>La próxima capa: agentes que compran por nosotros</h2>` +
        L.map(([code, art, txt], i) => `<div class="abs" ${at(140, 330 + i * 175)}><div class="code" data-c="${i}">${chars(code)}</div>
          <div class="spec-l a" style="--d:${(ld(i) + 0.7).toFixed(2)}s"><b class="acc">${art}</b> · ${txt}</div></div>`).join(''),
      after: (Ld) => L.map((_, i) => typing(Ld.querySelector(`[data-c="${i}"]`), ld(i), i === 0 ? 0.012 : 0.016)),
      foot: 'Fuente: COM(2026) 1100. En trámite; aplicaría 12 meses después de aprobada.', footD: 3,
    };
  })(),
  // 12 Closing thoughts
  {
    pose: { pos: [12, 6, 28], at: [-4.5, 0.3, 0], dur: 2.6 }, planes: { vis: [1, 1, 1], lit: -1 },
    forms: [{ build: () => { const F = new Form({ rise: { range: 24, speed: 0.9 } }); return riseField(F, PW * 0.95, PD * 0.95, WHITE, 0.7, 5000).dust(0.15); } }],
    text: () => `<div class="abs" ${at(140, 400)}><div class="kicker a" ${d(0.4)}>Para cerrar</div><h1 style="margin-top:20px">${letters('Reflexiones finales', 0.6, 0.04)}</h1></div>`,
  },
  // 13 Uruguay today
  (() => {
    const rot = { lon: 20, lat: -5 };
    const pose = { pos: [-1.6, 0.2, 17.5], at: [-1.6, 0.2, 0] };
    return {
      pose: { ...pose, dur: 2.5 }, planes: null,
      forms: [{
        build: () => {
          const F = new Form({ globe: G });
          globeDots(F, 6500, rot, 0.36);
          marker(F, -34.9, -56.2, ACC, 0.6, 0.5, rot, 120, 0.12);
          ring(F, -34.9, -56.2, 3.5, 180, ACC, 0.8, rot);
          marker(F, 50.85, 4.35, [1, 1, 1], 0.6, 0.2, rot, 120, 0.12);
          // arc of light Uruguay -> Europe
          const toV = (la, lo) => { const p = la * Math.PI / 180, l = lo * Math.PI / 180; return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]; };
          const a = toV(-34.9, -56.2), b = toV(50.85, 4.35), om = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
          for (let i = 0; i < 1100; i++) {
            const t = F.r(), s0 = Math.sin((1 - t) * om) / Math.sin(om), s1 = Math.sin(t * om) / Math.sin(om);
            const v = a.map((x, j) => x * s0 + b[j] * s1), h = 1.02 + 0.16 * Math.sin(Math.PI * t);
            const lat = Math.asin(v[1]) * 180 / Math.PI, lon = Math.atan2(v[0], v[2]) * 180 / Math.PI;
            const p = sph(lat, lon, G.r * h, rot);
            F.put(p[0] + gauss(F.r) * 0.03, p[1] + gauss(F.r) * 0.03, p[2], 0.07, t < 0.5 ? ACC : SOFT, 1, 1.0 + t * 1.1, 0.15);
          }
          return F.dust();
        },
      }],
      text: () => {
        const col = (h, items, x, y, d0) => `<div class="abs col" ${at(x, y, 'width:640px')}><h3 class="a" style="color:var(--acc);--d:${d0}s">${h}</h3><ul>${items.map(([n, s], i) => `<li class="a r" style="--d:${(d0 + 0.25 * (i + 1)).toFixed(2)}s">${n}<span>${s}</span></li>`).join('')}</ul></div>`;
        return `<h2 class="abs a" ${at(1190, 110, '--d:.2s')}>Uruguay hoy</h2>` +
          col('Con Europa', [['2012', 'adecuación de protección de datos con la UE'], ['2021', 'primer país de las Américas en ratificar el Convenio 108+'], ['2025', 'primer firmante latinoamericano del Convenio de IA del Consejo de Europa (sin ratificar)']], 1190, 250, 1.0) +
          col('En IA', [['Estrategia Nacional de IA', '2024-2030, AGESIC'], ['Sin ley de IA', 'ni proyecto en agenda (marzo 2026)'], ['3.º en el índice ILIA 2026', 'Chile 71,4 · Brasil 68,4 · Uruguay 67,0']], 1190, 600, 2.0);
      },
      foot: 'Fuentes: Decisión 2012/484/UE · Consejo de Europa (2021 y 2 sep 2025) · AGESIC · Búsqueda (12 mar 2026) · CEPAL y CENIA, ILIA 2026 (20 oct 2026)', footD: 2.8,
    };
  })(),
  // 14 Four trends
  (() => {
    const Q = [
      ['1 · Ciberseguridad de los agentes', ['Jul 2026: agentes de prueba escapan de su sandbox y entran en Hugging Face', 'Aprobación antes de lo irreversible; identidad del agente sin resolver']],
      ['2 · Alineación y seguridad', ['Ago 2026: la Oficina de IA supervisa los modelos con riesgo sistémico', 'Un modelo completa un ataque de red de 32 pasos (instituto británico)']],
      ['3 · Energía y agua', ['Centros de datos: de 485 a 950 TWh entre 2025 y 2030', 'Uruguay: refrigeración por aire en Canelones; 500 MW más acordados']],
      ['4 · Soberanía', ['"No se reduce a tener infraestructura de cómputo" (ACM, 2026)', 'Gigafábricas de IA en la UE; LatamGPT en la región']],
    ];
    const pos = (i) => [140 + (i % 2) * 870, 280 + Math.floor(i / 2) * 340];
    const qd = (i) => 0.3 + 0.5 * i;
    const SZ = 190;
    return {
      pose: FRONT, planes: null,
      forms: [{
        build: () => {
          const F = new Form({ dur: 1.4 });
          const g = (i, draw, n, c, a, extra) => { const [x, y] = pos(i); glyph(F, FRONT, x + 95, y + 100, SZ, draw, n, c, a, 0.055, qd(i), 0, extra); };
          // 1 lock and a key
          g(0, (c) => { c.lineWidth = 11; c.beginPath(); c.arc(70, 78, 34, Math.PI, 0); c.lineTo(104, 100); c.moveTo(36, 78); c.lineTo(36, 100); c.stroke(); c.fillRect(22, 100, 96, 76); }, 900, WHITE, 0.9);
          g(0, (c) => { c.clearRect(0, 0, 200, 200); c.lineWidth = 9; c.beginPath(); c.arc(160, 62, 18, 0, 7); c.stroke(); c.beginPath(); c.moveTo(160, 80); c.lineTo(160, 178); c.moveTo(160, 150); c.lineTo(178, 150); c.moveTo(160, 170); c.lineTo(176, 170); c.stroke(); }, 380, ACC, 1);
          // 2 target
          g(1, (c) => { c.lineWidth = 8; for (const r of [82, 56, 30]) { c.beginPath(); c.arc(100, 100, r, 0, 7); c.stroke(); } }, 1100, WHITE, 0.85);
          g(1, (c) => { c.beginPath(); c.arc(100, 100, 13, 0, 7); c.fill(); }, 220, ACC, 1);
          // 3 energy bar 485 -> 950 TWh, grows bottom up
          { const [x, y] = pos(2), bx = x + 95, base = y + 190, H = 180, h0 = H * 485 / 950;
            for (let i = 0; i < 1300; i++) {
              const v = F.r(), sy = base - v * H, sx = bx - 32 + F.r() * 64, [wx, wy, wz] = unproj(FRONT, sx, sy);
              const first = v * H < h0;
              F.put(wx, wy, wz, 0.055, first ? WHITE : ACC, 0.9, first ? qd(2) + v * 0.4 : qd(2) + 0.4 + (v - 485 / 950) * 1.4);
            } }
          // 4 chip inside a globe
          g(3, (c) => { c.lineWidth = 7; c.beginPath(); c.arc(100, 100, 84, 0, 7); c.stroke(); c.lineWidth = 4; c.beginPath(); c.ellipse(100, 100, 40, 84, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(16, 100); c.lineTo(184, 100); c.stroke(); c.clearRect(66, 66, 68, 68); }, 1000, WHITE, 0.8);
          g(3, (c) => { c.fillRect(74, 74, 52, 52); c.lineWidth = 5; for (let k = 0; k < 3; k++) { const o = 84 + k * 16; c.beginPath(); c.moveTo(o, 62); c.lineTo(o, 138); c.moveTo(62, o); c.lineTo(138, o); c.stroke(); } }, 500, ACC, 1);
          return F.dust();
        },
      }],
      text: () => `<h2 class="abs a" ${at(140, 100, '--d:.1s')}>Cuatro tendencias</h2>` +
        Q.map(([h, ls], i) => { const [x, y] = pos(i); return `<div class="abs tr a l" ${at(x + 220, y + 10, `width:610px;--d:${(qd(i) + 0.2).toFixed(2)}s`)}><div class="tn">${h}</div>${ls.map((l) => `<div class="tl2">${l}</div>`).join('')}</div>`; }).join('') +
        (() => { const [x, y] = pos(2); return `<div class="abs a" ${at(x, y + 205, `width:190px;text-align:center;font-size:22px;color:var(--dim);--d:${qd(2)}s`)}><span data-e>485</span> TWh</div>`; })(),
      after: (L) => counter(L.querySelector('[data-e]'), 950, qd(2) + 0.6, { from: 485, dur: 1.6 }),
      foot: 'Fuentes: Hugging Face y OpenAI (jul 2026) · Oficina de IA (ago 2026) · UK AI Security Institute (2026) · AIE, Energy and AI · prensa uruguaya (abr y oct 2026) · ACM Europe TPC (2025-2026) · EuroHPC · CENIA', footD: 2.8,
    };
  })(),
  // 15 Code is law / thanks
  {
    pose: { pos: [0, 0, 20], at: [0, 0, 0], dur: 2.2 }, planes: null,
    forms: [{ build: () => { const F = new Form({ rise: { range: 20, speed: -0.6 } }); return riseField(F, 15, 7, WHITE, 0.4); } }],
    text: () => `<div class="abs" ${at(140, 170, 'width:1640px')}>
      <div class="quote">${[...'"El código es ley."'].map((c) => `<span class="ch">${c}</span>`).join('')}</div>
      <div class="sub a" style="font-size:32px;margin-top:24px;--d:1.7s">Lawrence Lessig, Code and Other Laws of Cyberspace, 1999</div>
      <div class="sub a" style="margin-top:80px;color:#fff;--d:2.2s">Los principios que buscamos tienen que estar en el diseño de los sistemas que construimos.</div>
      <div class="a" style="margin-top:100px;font-size:56px;color:var(--acc);font-weight:800;--d:2.7s">Gracias · ¿Preguntas?</div>
      <div class="sub a" style="font-size:30px;margin-top:14px;--d:2.9s">ethical.institute/policy</div></div>`,
    after: (L) => falling(L.querySelector('.quote'), 0.2),
  },
];

function agentsForm(topOnly = false) {
  const F = new Form();
  if (!topOnly) { onPlane(F, 0, 1000, WHITE, 0.3, 0.06, 0); lattice(F, 1, 30, 20, ACC, WHITE, 0.5, 0.3, 0); }
  // small agents that move on their own on the top plane
  const r = rng(3);
  for (let a = 0; a < 44; a++) {
    const cx = (r() * 2 - 1) * (PW - 2.4), cz = (r() * 2 - 1) * (PD - 1.7), mode = 3 + a / 44;
    const c = a % 3 ? ACC : [1, 1, 1];
    for (let i = 0; i < 55; i++) {
      const t = F.r() * 6.283, q = Math.sqrt(F.r()) * 0.17;
      F.put(cx + Math.cos(t) * q, PLANE_Y[2] + 0.06 + gauss(F.r) * 0.06, cz + Math.sin(t) * q, 0.08, c, 0.95, 0.3 + a * 0.02, 0.2, mode);
    }
  }
  onPlane(F, 2, 700, WHITE, 0.25, 0.05, 0.2);
  return F.dust(0.15);
}
