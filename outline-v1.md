# JUCC 2026: outline proposal v1

**Talk:** opening of the workshop "Cómo regular la IA", JUCC 2026, Fri 11 Dec 2026, 09:00 Montevideo, online, in Spanish.
**Length assumed:** 30 minutes, 22 stops. To be confirmed.
**Status:** draft for discussion. Slide text is in Spanish. "Lo que digo" is a first draft only, to be rewritten in your voice. Context is in English and points to `research/`.

**The spine:** Europe has regulated one layer of the stack after another: datos, plataformas, modelos, agentes. Each layer gets one fact about where Europe is, one thing ACM asked for and what happened to it, and one lesson for engineers. Then: what this means for Uruguay, and how to get involved.

## PARTE 1: APERTURA (3 min)

### 1. Título

- **En pantalla:** Hacia dónde va Europa en la regulación de la IA / De los datos a los agentes / Alejandro Saucedo, JUCC 2026
- **Lo que digo:**
  - Gracias a la Facultad de Ingeniería y al InCo por la invitación.
  - Una jornada dedicada a Juan José Cabezas, que recibió los primeros correos que llegaron al país en 1988.
- **Context:** `research/00-event.md`.

### 2. Sobre mí

- **En pantalla:** Director de AI, Data & Platform / Zalando; Experto en IA / Naciones Unidas; Miembro del Board / ACM; Instituto para la IA Ética
- **Lo que digo:**
  - Llevo más de diez años trabajando en IA responsable y en política tecnológica, sobre todo a través de ACM.
  - Hoy hablo con el sombrero de ACM y del Instituto, no en nombre de Zalando.
- **Outstanding:** confirm that you want the Zalando hat off (see question e).

### 3. El trabajo detrás de esta charla

- **En pantalla:** 2020-2026 / 30 respuestas de política tecnológica / AI Act, Data Act, DSA, Código de GPAI, Reino Unido, ONU
- **Lo que digo:**
  - Casi todo lo que voy a contar viene de documentos que escribimos con colegas de ACM, varios de América Latina.
  - Jeanna Matthews, que dio la keynote el martes, es coautora de dos de ellos.
- **Context:** `research/acm-policy/timeline.md`; Matthews co-authored the 2022 joint statement and the 2023 GenAI principles.

## PARTE 2: EL MAPA (2 min)

### 4. Europa subió por la pila

- **En pantalla:** four stacked layers, built bottom up: Datos / GDPR 2018 · Plataformas / DSA y DMA 2022 · Modelos / AI Act 2024 · Agentes / DFA 2026
- **Lo que digo:**
  - Esta es la idea de toda la charla.
  - Cada ley nueva no reemplazó a la anterior, se apoyó encima.
  - Y en cada capa cambió qué es lo que se regula: el dato, la plataforma, el modelo, y ahora la delegación.
- **Context:** `research/landscape/eu-arc.md` section 8. This picture comes back as the section divider for each layer.

## PARTE 3: DATOS (4 min)

### 5. Uruguay ya está dentro de esta historia

- **En pantalla:** 2012 / adecuación de la UE · 2021 / primer país de las Américas en ratificar el Convenio 108+ · 2025 / primer firmante latinoamericano del Convenio de IA del Consejo de Europa
- **Lo que digo:**
  - Antes de hablar de Europa: Uruguay ya está conectado a este sistema.
- **Context:** `research/landscape/latam-uruguay.md`; facts 9 and 10 in `landscape/REPORT.md`.

### 6. Data Act: mover datos es un problema de ingeniería

- **En pantalla:** Data Act / 2022 / "La dificultad técnica de transferir entre proveedores es el principal obstáculo" / Metadatos, formatos estándar
- **Lo que digo:**
  - En 2022 fui autor principal de los comentarios de ACM al Data Act.
  - El derecho a llevarte tus datos no sirve si técnicamente no se pueden mover.
  - Hoy es la misma pregunta con los asistentes: ¿puedo llevarme mi memoria de un asistente a otro?
- **Context:** `research/acm-policy/products/data-act-comments.md`; the assistant-memory link ties to your "Whose memory is it" blog series.

## PARTE 4: PLATAFORMAS (4 min)

### 7. DSA: auditar desde afuera no alcanza

- **En pantalla:** DSA / 2022 / Acceso de investigadores a los datos / "Arquitectura y componentes, no solo datos"
- **Lo que digo:**
  - Una plataforma es una cadena de muchos modelos; mirar solo las salidas no alcanza para auditarla.
  - Pedimos acceso a la arquitectura; el acceso de investigadores quedó en la ley.
- **Context:** `research/acm-policy/products/digital-services-act-data-access-comments.md`; adoption detail UNVERIFIED.

### 8. Las leyes viejas alcanzan a los asistentes nuevos

- **En pantalla:** 31 ago 2026 / ChatGPT, primer chatbot designado bajo la DSA · 9 jun 2026 / Meta obligada a abrir WhatsApp a asistentes rivales · 23 jul 2026 / Google, multa de 890 M€ bajo la DMA
- **Lo que digo:**
  - ChatGPT entró en la DSA como "motor de búsqueda": lo clasificó una función, no el modelo.
  - Lo más rápido que hizo Europa sobre asistentes vino del derecho de la competencia, no del AI Act.
- **Context:** `research/landscape/assistants-and-agents.md`; facts 3 to 5. Primary decisions were read via secondary sources; check before the slide.

## PARTE 5: MODELOS (6 min)

### 9. AI Act: riesgo según el uso

- **En pantalla:** AI Act / vigente desde 2024 / prohibiciones 2025 / modelos de propósito general 2025 / alto riesgo: dic 2027 y ago 2028
- **Lo que digo:**
  - La lógica es por riesgo: lo que importa es para qué se usa el sistema, no la técnica.
  - Una regresión logística para dar créditos es tan importante como una red profunda.
- **Context:** fact 1 in `landscape/REPORT.md`; the "risk follows use" theme is in `acm-policy/themes.md` section 2.

### 10. Lo que pedimos en 2021

- **En pantalla:** 2021 / Definiciones técnicas precisas / Sistemas que cambian después de aprobados
- **Lo que digo:**
  - Fui coautor principal de los comentarios de ACM a la propuesta del AI Act.
  - Uno de los puntos: un sistema que sigue aprendiendo deja de ser el que se aprobó.
  - Cinco años después es el problema central con los agentes.
- **Context:** `acm-policy/products/comments-on-the-proposed-ai-act.md`, "operational divergence"; `themes.md` section 3.

### 11. Cuando el aporte técnico llega al texto

- **En pantalla:** Código de práctica de GPAI / 8 de 12 recomendaciones integradas · Marco de IA del Reino Unido / 3 de 4
- **Lo que digo:**
  - La comunidad técnica sí cambia los textos, si llega a tiempo y con detalle.
  - Y no todo llega: el pedido de medir la energía de la inferencia todavía no está.
- **Context:** `acm-policy/REPORT.md` section 3. Both figures are ACM's own statements.

### 12. El giro: simplificar

- **En pantalla:** Informe Draghi / Digital Omnibus / Alto riesgo aplazado 16 a 24 meses / Cambios al GDPR sin acuerdo
- **Lo que digo:**
  - Desde 2025 la palabra en Bruselas es simplificación.
  - Nuestra posición: se puede simplificar el formato, no la evidencia.
- **Context:** facts 1 and 2 in `landscape/REPORT.md`; `acm-policy/products/digital-omnibus-on-ai-regulation.md`, `calibrating-oversight-agentic-frontier-models.md`.

### 13. Un modelo "acotado" no se queda acotado

- **En pantalla:** "La estrechez se mantiene, no se declara" / ACM, enero 2026
- **Lo que digo:**
  - Un LLM que se usa para facturas sigue sabiendo hacer mucho más que facturas.
  - Por eso declarar un uso limitado no alcanza para regular por propósito.
- **Context:** the Omnibus response, Jan 2026. This is the bridge to agents.

## PARTE 6: AGENTES (6 min)

### 14. Un agente actúa con el poder del humano

- **En pantalla:** 2023 / Autonomía: actuar "con el poder delegado del humano para decidir"
- **Lo que digo:**
  - En 2023, en la taxonomía UE-EEUU, propusimos definir la autonomía así.
  - Tres años después, Europa escribe reglas exactamente para eso.
- **Context:** `acm-policy/products/eu-us-ttc-ai-taxonomy-comments.md`. The Spanish wording is a translation; keep the English original on the slide footnote.

### 15. La DFA se lee como una especificación

- **En pantalla:** Digital Fairness Act / 11 nov 2026 / Art. 26 / Nivel de autonomía elegido en el primer uso / Si el proveedor tiene un conflicto de interés, el agente siempre pregunta / Art. 27: modo legible por máquinas entre agentes
- **Lo que digo:**
  - Es la primera regla europea para agentes que compran en nombre de consumidores.
  - Leída como ingeniero, parece una API: una configuración, una regla que la anula y un protocolo.
- **Context:** fact 6 and point 4 in `landscape/REPORT.md`; public DFA text only.

### 16. Una compra hecha por un agente

- **En pantalla:** three choices side by side: Preguntame siempre · Preguntame arriba de un monto · Comprá directo
- **Lo que digo:**
  - Short story: you ask your agent to buy something, then walk through what the law makes it ask and when.
- **Context:** `past-talks/reusable.md` item 4. A new, neutral story, not the family one from Brussels.
- **Outstanding:** choose the story (question f).

### 17. Lo que pedimos para agentes

- **En pantalla:** Puntos de aprobación antes de acciones irreversibles / Verificación técnica continua / 9 dic 2026: la responsabilidad por productos defectuosos ya cubre software e IA
- **Lo que digo:**
  - Después de que un agente pagó, ya no hay supervisión humana posible; tiene que ser antes.
  - Desde esta semana, en Europa, el software defectuoso responde como un producto.
- **Context:** `acm-policy/products/frontier-ai-and-european-values.md`; fact 8 in `landscape/REPORT.md`.

### 18. El problema abierto: identidad del agente

- **En pantalla:** El agente "puede" identificarse / ¿Quién es el agente, para quién trabaja, qué puede hacer?
- **Lo que digo:**
  - La DFA deja la identidad del agente como opcional.
  - Es un problema de ingeniería sin resolver, y es trabajo para gente como ustedes.
- **Context:** DFA Art. 26(5)-(7); your "Agentic security and identity" posts (`past-talks/catalogue.md`).

## PARTE 7: URUGUAY (4 min)

### 19. Uruguay hoy

- **En pantalla:** Sin ley de IA / Tercer puesto en el ILIA 2026 / Convenio de IA del Consejo de Europa: firmado, sin ratificar
- **Lo que digo:**
  - En marzo el gobierno dijo que no tiene una ley de IA en agenda y citó a Europa como advertencia.
- **Context:** facts 10 to 12 in `landscape/REPORT.md` (Búsqueda, 12 Mar 2026).

### 20. ¿Qué Europa copiar?

- **En pantalla:** 2021 / derechos primero · 2026 / simplificar y aplazar / La capa de agentes: chica y comprobable
- **Lo que digo:**
  - "Seguir el modelo europeo" hoy obliga a elegir cuál.
  - La capa de agentes se apoya en el derecho del consumidor, que Uruguay ya tiene; es una regla pequeña y que se puede testear.
- **Context:** `landscape/REPORT.md` point 5 and open questions 1 and 2. This is a view, so it needs your agreement.

## PARTE 8: CÓMO PARTICIPAR (3 min)

### 21. Dónde entra la comunidad técnica

- **En pantalla:** Consultas abiertas a cualquiera / DFA: hasta el 15 ene 2027 · Comité de Política de IA de ACM para América Latina · CLEI · Consultas nacionales
- **Lo que digo:**
  - "No es una brecha de implementación, es una propiedad matemática": esa frase la escribimos para que el regulador no pidiera algo imposible.
  - Las reglas funcionan cuando la gente que entiende la técnica participa a tiempo.
- **Context:** `insights.md` section 4.
- **Outstanding:** the committee's public name and how people can join (question d).

### 22. Gracias

- **En pantalla:** Gracias / ethical.institute/policy / QR
- **Lo que digo:** Hand-over to the workshop.

## Open questions

a. Length: how many minutes do you have? I assumed 30.
b. Do you want Q&A inside your slot, or does the workshop take over directly?
c. The roles to claim on stage: which of the uncredited products did you lead? See `private/acm-record-accuracy.md` (local only).
d. ACM LATAM AI Policy Committee: public name, status, and whether Uruguayan researchers can join.
e. Hat: ACM and the Institute only, with the Zalando role just in the bio?
f. Story for stop 16: a new neutral purchase, or none?
g. Slide 20 is a view on what Uruguay should do. Are you comfortable giving one, as an outsider speaking to a local workshop?
h. Deck format: Google Slides, or a simple HTML deck in this repo?
