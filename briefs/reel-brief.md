# Brief: turn the JUCC deck into a reel

## Goal

Turn the 15-stop deck in `slides/index.html` into a reel: one continuous animated world where every visual explains the content on screen, sections flow into each other, and nothing looks like a slide. The talk is today, Fri 11 Dec 2026, 09:15 Montevideo (13:15 CET), presented online over screen share, in Spanish. It has to be robust: a smooth, finished reel of fewer effects beats an ambitious one that stutters.

Read first: `slides/index.html` (current content, sources and presenter notes; this is the content source of truth), `transcript.md` (what the presenter says on each stop, which the visuals must support), `research/00-event.md` (the event).

## Hard rules

- **Content:** keep every fact, number, date and source line from `slides/index.html`. You may turn text into visuals (a counter, a dot grid, a timeline, a globe), but do not add new facts, and do not drop sources: each stop keeps a small source footnote. Slide text stays in Spanish.
- **One stop, one click:** each stop starts on one click (or arrow or space). Its animation runs by itself and settles within about 3 to 4 seconds, and its text appears by itself. Nothing waits for a click to reveal.
- **Motion:** ease in and out (slow, faster, slow), never too fast to read. Text flies in or assembles with a short stagger.
- **Look:** dark background, white text, accent orange `#ff6a2b` (plus the tier colours already in the deck for the pyramid). Big titles. **No dark box, panel, outline, shadow, halo or dim behind text, ever.** No slogans; only the lines already in the deck.
- **Licence:** write your own engine code. You may read `~/Programming/dfa-fashion-brussels/deck/` (especially `ARCHITECTURE.md`) and `~/Programming/keynote-starter/` for ideas, but do not copy code from either: the DFA engine core has no licence and this repo is public. three.js (MIT) from npm is fine. Any third-party asset or library goes into a new `CREDITS.md` with source and licence. No external network requests at runtime.
- **Privacy:** no photos of people. Nothing from the DFA project's private folders.
- **Fallback:** do not touch `slides/index.html`; it stays as the backup deck.

## Tech

- Put the reel in `reel/`: Vite project with three.js (`three` 0.187 and `vite` 8, as in the DFA deck), plus `vite-plugin-singlefile` or equivalent so `npm run build` produces ONE self-contained `reel/dist/index.html` that works when double-clicked from Finder (file://) with no server and no network.
- Suggested architecture (adapt if you have a better one): a WebGL canvas with one persistent particle system and a camera path; each stop declares a target formation for the particles and a camera pose, and the engine tweens between them, which gives the continuous reel flow. Text and diagrams on an HTML/SVG layer above the canvas, animated with your own small tween helpers (CSS transitions are fine). 1920x1080 virtual stage, letterboxed and scaled to the window.
- Controls: Right, Space, PageDown, Enter, click = next; Left, PageUp = back; Home and End; `#n` in the URL opens stop n; N toggles presenter notes (from the deck's `data-notes`); F toggles full screen. Going back jumps to the settled state of the previous stop.
- Performance: 60 fps on a MacBook; cap the pixel ratio at 2; keep particle counts modest (tens of thousands at most). Respect `prefers-reduced-motion` with instant settles.
- Root `Makefile` with `make setup` (npm install in reel/), `make run` (dev server, prints URL), `make build` (single file), `make shots` (see verification). Add the reel to the root README.

## The stops and their visuals

The world idea: three translucent layer planes (Datos, Modelos, Agentes) stacked in space are the spine. The camera returns to them at each section opener, and data particles flow upward through them during the talk. Every other visual grows out of the same particles, so it reads as one film.

1. **Título** "De los datos a los agentes / Cómo regula Europa la IA / Alejandro Saucedo / JUCC 2026 · Montevideo". Particles drift as a field of data points, rising slowly through three faint planes seen from a low angle. The title assembles letter by letter.
2. **Sobre mí.** The five roles fly in one after another. The particles gather into a small network of five nodes, one per role, lighting in sync with each line.
3. **Lo que hicimos desde ACM.** The six numbers count up as they land (30+, 11 de 11, 13, 8 de 12, 3 de 4, 5). "8 de 12" is also 12 particle dots with 8 turning orange; "3 de 4" is 4 dots with 3 orange; "11 de 11" fills a row of 11.
4. **Capas: Datos.** The camera swings to the stack of three planes; the bottom plane (Datos · GDPR 2018) lights up and particles settle on it. For the Brussels effect, rings ripple out from the plane's edges.
5. **Capas: Modelos.** The camera rises to the middle plane (Modelos · AI Act 2024); the particles on it link into a lattice of nodes and edges, like a network.
6. **Cómo nació el AI Act.** The camera flies along a line in space. The 10 points appear in order with their labels; the 4 ACM points pulse orange; at "nov 2022 · Llega ChatGPT" a branch splits off the line (the new lane for general-purpose models). The ACM legend appears last.
7. **La pirámide de riesgo.** The particles stack into a 3D four-tier pyramid that turns slowly; the tiers light from top to bottom with their labels and examples; then the side block "Modelos de propósito general" and "Con riesgo sistémico" slides in beside it.
8. **El enfoque de riesgo se extiende.** The particles form a dotted globe (a sphere of dots is fine; no map data needed). Country markers light by category: in force by risk (orange), partly (amber), another path (grey), in progress in the EU style (pulsing outline). Uruguay gets a ring. The four category columns from the deck appear as legends with the country names. Approximate country coordinates are fine.
9. **Capas: Agentes.** Back at the stack, the top plane (Agentes · Digital Fairness Act · propuesta 2026) lights; particles on it become small agents moving on their own.
10. **Las leyes de plataformas ya alcanzan a los asistentes.** The three dated events fly in in order. Visual: a chat bubble that turns into a magnifying glass (ChatGPT classified as a search engine by its function), then a door that opens for other assistants (WhatsApp), then a "890 M€" figure.
11. **La próxima capa: agentes que compran por nosotros (DFA).** The three articles appear as a specification being typed in a monospace block, for example: `autonomía: "preguntar siempre" | "sobre un monto" | "comprar directo"`, then `si proveedor.conflicto_de_interés: preguntar = siempre`, then `art. 27: legible por máquinas`. Each line is labelled with its article in plain Spanish beside it, as in the deck. This sets up the closing "El código es ley".
12. **Para cerrar / Reflexiones finales.** The camera pulls back until all three planes are seen together and particles keep rising past the top.
13. **Uruguay hoy.** The globe returns, turns to Uruguay and zooms in; an arc of light connects Uruguay to Europe while the "Con Europa" column flies in (2012, 2021, 2025); then the "En IA" column (strategy, no law, ILIA ranking).
14. **Cuatro tendencias.** Four quadrants appear one after another, each with a small animated glyph: a lock and permission keys (agent security), a target (alignment and safety), an energy bar growing from 485 to 950 TWh (energy), a chip inside a globe (sovereignty).
15. **El código es ley / Gracias · ¿Preguntas?** The particles become falling code characters that settle into "El código es ley." with the attribution, then the line about principles in design, then "Gracias · ¿Preguntas?" and ethical.institute/policy. It stays there for the Q&A, gently moving.

## Verification (do it, do not just claim it)

- `make shots` drives the built `reel/dist/index.html` with Python Playwright and the installed Chrome (`channel="chrome"`; never Node Playwright), and saves into `reel/tmp/shots/`: a still of each stop once settled (about 4.5 s after the click), frames at 25, 50 and 75 percent of each transition, and a contact sheet. Also log the console: zero errors and zero network requests other than the file itself.
- Time each stop until it is settled (no movement in the text layer) and record the numbers.
- Look at your own contact sheets and fix what is wrong: overlapping text, text cut off, unreadable contrast, anything that looks like a slide template.

## How to work

- Work in this worktree: `/Users/asaucedo/Programming/jucc-2026-ai-policy/.github/worktrees/reel` (branch `reel`). Commit in small steps with clear messages; do not merge to main and do not push.
- Scratch files go under `reel/tmp/` (gitignored). No em-dashes in Markdown, straight quotes.
- Self-limit: about 100 minutes of wall clock. Order of work: engine and stops 1 to 5 first, committed; then 6 to 11; then 12 to 15; then polish. At about 80 minutes, stop adding and make what exists solid, built and verified. A complete reel with simpler visuals on some stops beats a half-built one.
- Finish with `reel/REPORT.md`: an index, then what each stop shows, the timing table, what you verified, what is weaker or not done, and how to present (open `reel/dist/index.html`, keys).
