// The 16 stops in the transcript's order. Five sections, one look each:
// Opening (1-3) and Cierre (13 cut, 14-16) are flat editorial SVG; Datos (4-5), Modelos (6-9) and
// Agentes (10-12) are lit solid 3D scenes (see world.js and props.js).
// Content is from slides/index.html; do not add facts here.
import { proj } from './engine.js';
import { counter, typing } from './text.js';
import { stackScene, STACK_POSE, stackAnchor, dataScene, DATA_GY, timelineScene, TL, pyramidScene, PYR, globeScene, propsScene, PROPS_GY, PROPS_X, PROPS_AT, dfaScene } from './props.js';
import { mapSVG } from './flatmap.js';
import { T1, T2, T3, T4, T14, T15, T16, P0, SPREAD0, TOP, NODES } from './flows.js';
import { stack } from './stack.js';

const d = (s) => `style="--d:${s}s"`;
const at = (x, y, extra = '') => `style="left:${x}px;top:${y}px;${extra}"`;
const letters = (t, d0, step) => [...t].map((c, i) => `<span class="ch a" style="--d:${(d0 + i * step).toFixed(2)}s">${c === ' ' ? ' ' : c}</span>`).join('');
const svg = (x, y, w, h, body, extra = '') => `<svg class="abs" ${at(x, y, `width:${w}px;height:${h}px;overflow:visible;${extra}`)} viewBox="0 0 ${w} ${h}">${body}</svg>`;
// a stroke that draws itself in (pathLength 1)
const draw = (dAttr, delay, extra = '') => `<path class="draw" pathLength="1" d="${dAttr}" style="--d:${delay}s" ${extra}/>`;

// stack labels beside each stratum with a leader line drawing in, projected from the settled camera
const LAYERS = [['Datos', 'GDPR · 2018'], ['Modelos', 'AI Act · 2024'], ['Agentes', 'Digital Fairness Act · propuesta 2026']];
function stackText(k, late = 0) {
  const pose = STACK_POSE(k);
  const pts = LAYERS.map((_, i) => proj(pose, ...stackAnchor(i, k)));
  const lx = Math.max(...pts.map(([x]) => x)) + 110;
  return `<h2 class="abs a" ${at(140, 100, `--d:${0.4 + late}s`)}>Europa regula por capas</h2>` + LAYERS.map(([n, s], i) => {
    const [x, y] = pts[i], hl = i === k, dl = late + (hl ? 2.2 : 1.9 + i * 0.1);
    return svg(0, 0, 1920, 1080, draw(`M${x.toFixed(0)} ${y.toFixed(0)} L${(lx - 20).toFixed(0)} ${y.toFixed(0)}`, dl - 0.3, `stroke="${hl ? '#ff6a2b' : '#4a5666'}" stroke-width="${hl ? 3 : 2}"`)) +
      `<div class="abs layer a l ${hl ? 'hl' : ''}" ${at(lx, y - 40, `--d:${dl}s`)}><div class="n">${n}</div><div class="s">${s}</div></div>`;
  }).join('');
}

export const STOPS = [
  // ---------------- Opening: editorial ----------------
  // 1 Title: big type building in, three flat slabs sliding in on the right
  {
    text: () => `<div class="abs" ${at(140, 330)}>
      <div class="kicker a" ${d(0.2)}>JUCC 2026 · Montevideo</div>
      ${svg(0, 44, 520, 8, draw('M0 4 H520', 0.3, 'stroke="#ff6a2b" stroke-width="6"'))}
      <h1 style="margin-top:46px;font-size:116px">${letters('Cómo Europa regula a la IA', 0.45, 0.035)}</h1>
      <div class="sub a" style="margin-top:26px;--d:1.4s">De los datos a los agentes</div>
      <div class="sub a" style="margin-top:80px;color:#fff;--d:1.9s">Alejandro Saucedo</div></div>`,
    tokens: T1,
  },
  // 2 About me: roles with thin rules and small flat icons, a flat five-node network
  (() => {
    const R = [['Director of AI, Data &amp; Platform', 'Zalando'], ['AI Expert', 'United Nations'], ['Board Member', 'ACM'], ['Founding Committee Member', 'ACM LATAM AI Policy Committee'], ['Scientific Advisor', 'Institute for Ethical AI Alignment &amp; Safety']];
    const ICON = [
      '<rect x="6" y="16" width="44" height="30" rx="4"/><path d="M19 16v-6h18v6"/>',
      '<circle cx="28" cy="28" r="22"/><ellipse cx="28" cy="28" rx="10" ry="22"/><path d="M6 28h44"/>',
      '<rect x="6" y="6" width="18" height="18"/><rect x="32" y="6" width="18" height="18"/><rect x="6" y="32" width="18" height="18"/><rect x="32" y="32" width="18" height="18"/>',
      '<circle cx="28" cy="10" r="6"/><circle cx="10" cy="44" r="6"/><circle cx="46" cy="44" r="6"/><path d="M25 15L13 39M31 15l12 24M16 44h24"/>',
      '<path d="M28 4l20 8v14c0 13-9 22-20 26C17 48 8 39 8 26V12z"/><path d="M19 28l7 7 12-13"/>',
    ];
    const ld = (i) => 0.5 + 0.4 * i;
    const N = NODES;
    const E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [4, 1]];
    return {
      text: () => `<h2 class="abs a" ${at(140, 110, '--d:.1s')}>Sobre mí</h2>` +
        R.map(([a, b], i) => `<div class="abs a l" ${at(140, 290 + i * 130, `--d:${ld(i)}s`)}><svg width="56" height="56" viewBox="0 0 56 56" class="icon">${ICON[i]}</svg></div>
          <div class="abs role a l" ${at(230, 286 + i * 130, `--d:${ld(i)}s`)}>${a}<span>${b}</span></div>` +
          svg(230, 398 + i * 130, 780, 4, draw('M0 2 H780', ld(i) + 0.2, 'stroke="#2f3a48" stroke-width="2"'))).join('') +
        '',
      // the edges sit in the layer under the morph shapes, so the nodes are painted on top of them
      under: () => svg(0, 0, 1920, 1080, E.map(([a, b], i) => draw(`M${N[a][0]} ${N[a][1]} L${N[b][0]} ${N[b][1]}`, 1.5 + i * 0.12, 'stroke="#3a4656" stroke-width="4"')).join('')),
      tokens: T2,
    };
  })(),
  // 3 ACM numbers: counters with flat dot rows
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
      text: () => `<div class="kicker abs a" ${at(140, 110, '--d:.1s')}>Trabajo en política tecnológica, 2020-2026</div>
        <h2 class="abs a" ${at(140, 160, '--d:.2s')}>Lo que hicimos desde ACM</h2>` +
        S.map((s, i) => {
          const [x, y] = cell(i);
          const dots = '';
          return svg(x, y - 24, 500, 4, draw('M0 2 H500', cd(i), 'stroke="#2f3a48" stroke-width="2"')) +
            `<div class="abs stat a" ${at(x, y, `--d:${cd(i)}s`)}><div class="v" data-i="${i}">0${s.suf}</div><div class="l">${s.l}</div></div>` + dots;
        }).join(''),
      tokens: T3,
      after: (L) => S.map((s, i) => counter(L.querySelector(`[data-i="${i}"]`), s.v, cd(i) + 0.2, { suffix: s.suf, dur: 1.3 })),
      foot: 'Fuente: ethical.institute/policy · ACM Europe TPC, respuesta al segundo borrador del Código (ene 2025) y comentarios al White Paper del Reino Unido (jun 2023)',
    };
  })(),

  // ---------------- Datos: solid objects ----------------
  // 4 Layers: data
  { three: stackScene(0, { ripple: true, matched: { from: P0, spread: SPREAD0 } }), tokens: T4, text: () => stackText(0, 0.9) },
  // 5 Data: the base
  (() => {
    const L = [["2018 · GDPR", "la primera ley digital europea que se volvió referencia mundial: el efecto Bruselas"], ["2022 · Data Act", "aplica desde sep 2025. ACM: <i>\"la dificultad técnica de transferir datos entre proveedores es el principal obstáculo\"</i>"], ["2026 · Digital Omnibus", "Europa reabre el GDPR para simplificarlo; todavía sin acuerdo <span class=\"dim\">(más de 1.750 enmiendas)</span>"]];
    return {
      three: dataScene(),
      text: () => `<h2 class="abs a" ${at(140, 100, 'width:1640px;--d:.1s')}>Datos: la base</h2>` +
        L.map(([b, t], i) => `<div class="abs ev a l" ${at(140, DATA_GY[i] - 70, `width:800px;--d:${0.8 + 0.75 * i}s`)}><b>${b}</b>${t}</div>`).join(''),
      foot: "Fuentes: Reglamento (UE) 2016/679 · Reglamento (UE) 2023/2854 · ACM Europe TPC, comentarios al Data Act (13 may 2022) · Parlamento Europeo, procedimiento 2025/0360(COD)", footD: 2.4,
    };
  })(),

  // ---------------- Modelos: full 3D scenes ----------------
  // 6 Layers: models
  { three: stackScene(1, { fromData: true }), text: () => stackText(1) },
  // 7 How the AI Act was born: a rail the camera travels along
  (() => {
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
    return {
      three: timelineScene(P.map((p) => !!p[3])),
      text: () => `<h2 class="abs a" ${at(140, 90, '--d:.1s')}>Cómo nació el AI Act</h2>` +
        P.map((p, i) => {
          const up = i % 2 === 0, [x, y] = TL.label(i);
          const pos = up ? `left:${x}px;bottom:${1080 - y + 16}px` : `left:${x}px;top:${y + 16}px`;
          const body = `<div class="y">${p[0]}</div><div class="t"><b>${p[1]}</b>${p[2]}${p[3] ? '<i>ACM</i>' : ''}</div>`;
          return `<div class="abs tp a" style="${pos};--d:${(TL.md(i) + 0.3).toFixed(2)}s">${body}</div>`;
        }).join('') +
        `<div class="abs legend a" ${at(140, 960, '--d:2.8s')}><i></i>respuesta de ACM a la consulta pública</div>`,
      foot: 'Fuentes: Comisión Europea, Consejo de la UE, Parlamento Europeo · Reglamento (UE) 2024/1689 · Omnibus de IA (DO, 24 jul 2026)', footD: 2.8,
    };
  })(),
  // 8 Risk pyramid: stepped stone pyramid
  (() => {
    const T = [
      ['Prohibido', 'puntuación social · reconocimiento de emociones en trabajo y escuela'],
      ['Alto riesgo', 'selección de CV · admisiones y exámenes · scoring de crédito'],
      ['Transparencia', 'chatbots · contenido generado · deepfakes'],
      ['Mínimo', 'filtros de spam · videojuegos'],
    ];
    const COL = ['#ff6a2b', '#e0936f', '#b4bcc8', '#8a94a3'];
    return {
      three: pyramidScene(),
      text: () => `<h2 class="abs a" ${at(140, 80, '--d:.1s')}>La pirámide de riesgo</h2>` +
        T.map(([n, e], k) => {
          let sy = PYR.label(0)[1]; for (let j = 1; j <= k; j++) sy = Math.max(PYR.label(j)[1], sy + 150);
          return `<div class="abs tier a l" ${at(980, sy - 45, `width:440px;--d:${PYR.ld(k).toFixed(2)}s`)}><div class="n" style="color:${COL[k]}">${n}</div><div class="e">${e}</div></div>`;
        }).join('') +
        `<div class="abs side a r" ${at(1460, 330, 'width:380px;--d:2.4s')}><div class="n">Modelos de propósito general</div><div class="e">documentación técnica · política de derechos de autor · resumen de datos de entrenamiento</div></div>
         <div class="abs side a r" ${at(1460, 600, 'width:380px;--d:2.8s')}><div class="n acc">Con riesgo sistémico</div><div class="e">más de 10<sup>25</sup> FLOPs de entrenamiento: evaluaciones, reporte de incidentes, ciberseguridad</div></div>`,
      foot: 'Fuente: Reglamento (UE) 2024/1689, art. 5, 6, 50, 51-55 y anexo III', footD: 2.8,
    };
  })(),
  // 9 The risk approach spreads: globe with a real map
  (() => {
    const cd = (c) => 1.5 + 0.35 * c;
    const COLS = [
      ['En vigor, por riesgo', '#ff6a2b', [['Italia', 'Ley 132/2025, sigue al AI Act'], ['Vietnam', '2026, tres niveles'], ['Kazajistán', '2026, tres niveles'], ['Perú', 'ley y reglamento, tres niveles']]],
      ['En parte', '#f5c542', [['Corea del Sur', '2026, "alto impacto"'], ['Taiwán', '2026'], ['China', 'etiquetado, sin ley general']]],
      ['Otro camino', '#8a94a3', [['Japón', 'ley de promoción, sin niveles'], ['Reino Unido', 'principios, sin ley'], ['EE. UU.', 'sin ley federal; Colorado recortó la suya'], ['Uruguay', 'estrategia nacional, sin ley', 1]]],
      ['En trámite, al estilo UE', '#ffffff', [['Brasil', 'PL 2338: el más parecido al AI Act de la región'], ['Chile', 'casi los mismos cuatro niveles'], ['Colombia', 'PL 025/2026, niveles de la UE']]],
    ];
    return {
      three: globeScene(),
      text: () => `<h2 class="abs a" ${at(140, 90, '--d:.1s')}>El enfoque de riesgo se extiende</h2>` +
        COLS.map(([h, c, items], k) => `<div class="abs col a" ${at(1080 + (k % 2) * 420, 250 + Math.floor(k / 2) * 370, `width:400px;--d:${(cd(k) + 0.2).toFixed(2)}s`)}>
          <h3 style="color:${c}"><i style="background:${c}${k === 3 ? ';background:none;box-shadow:inset 0 0 0 3px #fff' : ''}"></i>${h}</h3><ul>${items.map(([n, s, u]) => `<li${u ? ' class="acc"' : ''}>${n}<span>${s}</span></li>`).join('')}</ul></div>`).join(''),
      foot: 'Estado a diciembre de 2026. Fuentes en research/landscape/ai-act-and-global-adoption.md · Mapa: Natural Earth', footD: 2.4,
    };
  })(),

  // ---------------- Agentes: full 3D ----------------
  // 10 Layers: agents
  { three: stackScene(2, { globeIn: true }), text: () => stackText(2) },
  // 11 Platform laws already reach assistants: solid props
  (() => {
    const E = [
      ['31 ago 2026', 'ChatGPT, primer chatbot designado bajo la DSA, como motor de búsqueda muy grande <span class="dim">(~159 M usuarios al mes en la UE)</span>'],
      ['9 jun 2026', 'la Comisión ordena a Meta abrir WhatsApp a asistentes de IA rivales'],
      ['23 jul 2026', 'Google, multa de 890 M€ bajo la DMA; AI Overviews en análisis'],
    ];
    return {
      three: propsScene(),
      text: () => `<h2 class="abs a" ${at(140, 100, 'width:1640px;--d:.1s')}>Las leyes de plataformas ya alcanzan a los asistentes</h2>` +
        E.map(([b, t], i) => `<div class="abs ev a l" ${at(140, PROPS_GY[i] - 40, `width:880px;font-size:29px;--d:${PROPS_AT[i] - 0.3}s`)}><b>${b}</b>${t}</div>`).join('') +
        `<div class="abs big a z" ${at(140, PROPS_GY[2] + 70, 'width:420px;white-space:nowrap;--d:2.7s')}><span data-m>0</span> M€</div>`,
      after: (L) => counter(L.querySelector('[data-m]'), 890, 2.8, { dur: 1.0 }),
      foot: 'Fuentes: Euronews (31 ago 2026) · Irish Times (9 jun 2026) · Comisión Europea, DMA (23 jul 2026)', footD: 2.6,
    };
  })(),
  // 12 DFA: typed spec, an agent with a cart passing three gates
  (() => {
    const L = [
      ['<k>autonomía</k>: <q>"preguntar siempre"</q> | <q>"sobre un monto"</q> | <q>"comprar directo"</q>', 'Art. 26', 'en el primer uso, el consumidor elige cuánto decide el agente sin preguntar'],
      ['<k>si</k> proveedor.conflicto_de_interés: preguntar = <q>siempre</q>', 'Art. 26', 'si el proveedor del agente cobra o tiene un conflicto de interés, el agente siempre pregunta'],
      ['<k>art. 27</k>: <q>legible por máquinas</q>', 'Art. 27', 'información legible por máquinas cuando del otro lado también hay un agente'],
    ];
    const chars = (s) => s.split(/(<k>.*?<\/k>|<q>.*?<\/q>)/).map((part) => {
      const m = part.match(/^<(k|q)>(.*)<\/\1>$/), cls = m ? m[1] : '', txt = m ? m[2] : part;
      return [...txt].map((c) => `<span class="tc ${cls}" style="visibility:hidden">${c}</span>`).join('');
    }).join('');
    const ld = (i) => 0.5 + 0.95 * i;
    return {
      three: dfaScene((i) => ld(i) + 0.7),
      text: () => `<div class="kicker abs a" ${at(140, 100, '--d:.1s')}>Digital Fairness Act · propuesta del 11 nov 2026</div>
        <h2 class="abs a" ${at(140, 150, 'font-size:62px;--d:.2s')}>La próxima capa: agentes que compran por nosotros</h2>` +
        L.map(([code, art, txt], i) => `<div class="abs" ${at(140, 280 + i * 130)}><div class="code" data-c="${i}">${chars(code)}</div>
          <div class="spec-l a" style="--d:${(ld(i) + 0.7).toFixed(2)}s"><b class="acc">${art}</b> · ${txt}</div></div>`).join(''),
      after: (Ld) => L.map((_, i) => typing(Ld.querySelector(`[data-c="${i}"]`), ld(i), i === 0 ? 0.012 : 0.016)),
      foot: 'Fuente: COM(2026) 1100. En trámite; aplicaría 12 meses después de aprobada.', footD: 3,
    };
  })(),

  // ---------------- Cierre: the stack from far, then editorial ----------------
  // 13 Closing thoughts
  {
    three: stackScene(3),
    text: () => `<div class="abs" ${at(140, 400)}><div class="kicker a" ${d(0.4)}>Para cerrar</div><h1 style="margin-top:20px">${letters('Reflexiones finales', 0.6, 0.04)}</h1></div>`,
  },
  // 14 Uruguay today: flat map, a line to Europe, two columns
  (() => {
    const col = (h, items, x, y, d0) => `<div class="abs col" ${at(x, y, 'width:640px')}><h3 class="a" style="color:var(--acc);--d:${d0}s">${h}</h3><ul>${items.map(([n, s], i) => `<li class="a r" style="--d:${(d0 + 0.25 * (i + 1)).toFixed(2)}s">${n}<span>${s}</span></li>`).join('')}</ul></div>`;
    return {
      three: { pose: TOP, show: ['stack'], light: [0, 2, 0], flatAfter: 1.5, enter: (inst) => stack.set('all', { ghost: [0, 1] }, inst) },
      tokens: T14,
      under: () => mapSVG(),
      text: () => `<h2 class="abs a" ${at(1190, 110, '--d:1.2s')}>Uruguay hoy</h2>` +
        col('Con Europa', [['2012', 'adecuación de protección de datos con la UE'], ['2021', 'primer país de las Américas en ratificar el Convenio 108+'], ['2025', 'primer firmante latinoamericano del Convenio de IA del Consejo de Europa (sin ratificar)']], 1190, 250, 1.9) +
        col('En IA', [['Estrategia Nacional de IA', '2024-2030, AGESIC'], ['Sin ley de IA', 'ni proyecto en agenda (marzo 2026)'], ['3.º en el índice ILIA 2026', 'Chile 71,4 · Brasil 68,4 · Uruguay 67,0']], 1190, 600, 2.5),
      foot: 'Fuentes: Decisión 2012/484/UE · Consejo de Europa (2021 y 2 sep 2025) · AGESIC · Búsqueda (12 mar 2026) · CEPAL y CENIA, ILIA 2026 (20 oct 2026) · Mapa: Natural Earth', footD: 2.8,
    };
  })(),
  // 15 Four trends: flat animated glyphs
  (() => {
    const Q = [
      ['1 · Ciberseguridad de los agentes', ['Jul 2026: agentes de prueba escapan de su sandbox y entran en Hugging Face', 'Aprobación antes de lo irreversible; identidad del agente sin resolver']],
      ['2 · Alineación y seguridad', ['Ago 2026: la Oficina de IA supervisa los modelos con riesgo sistémico', 'Un modelo completa un ataque de red de 32 pasos (instituto británico)']],
      ['3 · Energía y agua', ['Centros de datos: de 485 a 950 TWh entre 2025 y 2030', 'Uruguay: refrigeración por aire en Canelones; 500 MW más acordados']],
      ['4 · Soberanía', ['"No se reduce a tener infraestructura de cómputo" (ACM, 2026)', 'Gigafábricas de IA en la UE; LatamGPT en la región']],
    ];
    const pos = (i) => [140 + (i % 2) * 870, 280 + Math.floor(i / 2) * 340];
    const qd = (i) => 0.9 + 0.35 * i;
    const S = 'fill="none" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"';
    const G = [
      (d0) => `<g ${S} stroke="#fff">${draw('M40 90 V62 a32 32 0 0 1 64 0 V90', d0)}</g><circle class="pop" style="--d:${d0 + 0.6}s" cx="72" cy="122" r="10" fill="#fff"/>
        <g ${S} stroke="#ff6a2b">${draw('M160 40 a16 16 0 1 0 0.1 0 M160 72 V170 M160 140 h18 M160 160 h14', d0 + 0.5)}</g>`,
      (d0) => [60, 34].map((r, k) => `<circle class="pop" style="--d:${d0 + k * 0.2}s" cx="100" cy="100" r="${r}" fill="none" stroke="${k === 0 ? '#ff6a2b' : '#fff'}" stroke-width="10"/>`).join('') + `<circle class="pop" style="--d:${d0 + 0.7}s" cx="100" cy="100" r="13" fill="#ff6a2b"/>`,
      (d0) => `
        <rect x="70" y="20" width="60" height="${170 - 170 * 485 / 950}" fill="#ff6a2b" class="growy" style="--d:${d0 + 0.6}s;--dur:1.4s"/>
        <path d="M50 ${190 - 170 * 485 / 950} H150" stroke="#9aa4b2" stroke-width="3" stroke-dasharray="6 6" class="a" style="--d:${d0 + 0.3}s"/>`,
      (d0) => `<g ${S} stroke="#fff" stroke-width="7">${draw('M100 14 C58 40 58 160 100 186 M100 14 C142 40 142 160 100 186', d0 + 0.3)}${draw('M14 100 H62 M138 100 H186', d0 + 0.5)}</g>
        <rect class="pop" style="--d:${d0 + 0.7}s" x="70" y="70" width="60" height="60" rx="6" fill="#ff6a2b"/>
        <g stroke="#ff6a2b" stroke-width="6" class="a" style="--d:${d0 + 0.9}s">${[82, 100, 118].map((o) => `<path d="M${o} 56 V70 M${o} 130 V144 M56 ${o} H70 M130 ${o} H144"/>`).join('')}</g>`,
    ];
    return {
      tokens: T15,
      text: () => `<h2 class="abs a" ${at(140, 100, '--d:.1s')}>Cuatro tendencias</h2>` +
        Q.map(([h, ls], i) => { const [x, y] = pos(i); return svg(x, y, 200, 200, G[i](qd(i))) + `<div class="abs tr a l" ${at(x + 230, y + 10, `width:600px;--d:${(qd(i) + 0.2).toFixed(2)}s`)}><div class="tn">${h}</div>${ls.map((l) => `<div class="tl2">${l}</div>`).join('')}</div>`; }).join('') +
        (() => { const [x, y] = pos(2); return `<div class="abs a" ${at(x, y + 205, `width:200px;text-align:center;font-size:24px;color:var(--dim);--d:${qd(2)}s`)}><span data-e>485</span> TWh</div>`; })(),
      after: (L) => counter(L.querySelector('[data-e]'), 950, qd(2) + 0.6, { from: 485, dur: 1.4 }),
      foot: 'Fuentes: Hugging Face y OpenAI (jul 2026) · Oficina de IA (ago 2026) · UK AI Security Institute (2026) · AIE, Energy and AI · prensa uruguaya (abr y oct 2026) · ACM Europe TPC (2025-2026) · EuroHPC · CENIA', footD: 2.8,
    };
  })(),
  // 16 Code is law: a real code editor window; the four trend glyphs become its buttons and cursor
  (() => {
    const q = '"El código es ley."';
    const typed = [...q].map((c) => `<span class="tc" style="visibility:hidden">${c}</span>`).join('');
    // line number, delay, html
    const LINES = [
      [1, 1.0, `<span class="code quote-code" data-c="q">${typed}<span class="c a" style="--d:2.1s"></span></span>`],
      [2, 2.0, `<span class="cm">// Lawrence Lessig, Code and Other Laws of Cyberspace, 1999</span>`],
      [3, 2.2, ''],
      [4, 2.3, `<span class="kw">const</span> <span class="id">principios</span> <span class="pu">= [</span>`],
      [5, 2.4, `  <span class="st">"Los principios que buscamos tienen que estar en el diseño de los sistemas que construimos."</span>`],
      [6, 2.5, `<span class="pu">];</span>`],
      [7, 2.6, ''],
      [8, 2.7, `<span class="st big-st">"Gracias · ¿Preguntas?"</span>`],
      [9, 2.9, `<span class="cm">// ethical.institute/policy</span>`],
    ];
    return {
      under: () => `<svg class="abs" style="left:0;top:0;width:1920px;height:1080px" viewBox="0 0 1920 1080">
        <rect class="a" style="--d:.2s" x="200" y="140" width="1520" height="800" rx="18" fill="#0f141c"/>
        <rect class="a" style="--d:.3s" x="200" y="140" width="1520" height="56" rx="18" fill="#161d28"/>
        <rect class="a" style="--d:.3s" x="200" y="178" width="1520" height="18" fill="#161d28"/>
        <rect class="draw" pathLength="1" x="200" y="140" width="1520" height="800" rx="18" stroke="#2a3442" stroke-width="2" style="--d:0s;--dur:1.0s"/>
        <text class="a" style="--d:.5s" x="960" y="176" text-anchor="middle" font-family="ui-monospace, SF Mono, Menlo, monospace" font-size="22" fill="#9aa4b2">principios.js</text></svg>`,
      text: () => `<div class="abs editor" ${at(330, 230, 'width:1340px')}>` +
        LINES.map(([n, dl, html]) => `<div class="eline a" style="--d:${n === 1 ? 1.0 : dl}s"><span class="ln">${n}</span>${html || '&nbsp;'}</div>`).join('') + '</div>',
      tokens: T16,
      after: (L) => typing(L.querySelector('[data-c="q"]'), 1.15, 0.05),
    };
  })(),
];
