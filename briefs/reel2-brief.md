# Brief: rebuild the reel without particles, one visual style per section

The presenter has seen the particle reel (`reel/`) and rejects the particle look: it reads as generic, and thousands of small moving dots compress badly over a video screen share. Replace every particle visual. Keep everything else that works: the stage, camera easing, the text layer and its fly-in animations, navigation, notes, the single-file build, the shots tool, and all content and sources (now 16 stops: a new stop 5 "Datos: la base" was added to `reel/src/stops.js`, `slides/index.html` and `transcript.md`).

The talk is today at 13:15 CET. Time now: about 07:50 CET. The presenter needs to rehearse, so the reel must be finished, built and verified by **10:30 CET at the latest**. `slides/index.html` stays untouched as the backup.

## One style per section

The talk has five sections. Each gets one style, and the transitions between sections should feel like a cut in a film from one look to the next (a camera move, a wipe, or one object handing off to the next). Within a section the style stays consistent.

| Section | Stops | Style | What it shows |
|---|---|---|---|
| Opening | 1 Title, 2 Sobre mí, 3 ACM | **Editorial motion graphics**: flat, bold vector shapes and kinetic type, like a well-made news explainer. SVG or canvas 2D. | Title in big type building in; roles as a clean list with thin rules drawing in and small flat icons; ACM numbers counting up with flat dot rows (11 of 11, 8 of 12, 3 of 4) and flat shapes. |
| Datos | 4 Capas: datos, 5 Datos: la base | **Solid objects** in three.js: lit, matte or glass-like solid geometry, slow camera. | The three layers as solid glass slabs stacked like floors (this stack is the spine of the talk and returns at stops 6 and 10); the Datos slab lights. Stop 5: three solid objects that build in beside the text: a shield (GDPR), two blocks with a bar moving data between them (Data Act portability), a document whose pages lift open (GDPR reopened by the Omnibus). |
| Modelos | 6 Capas: modelos, 7 Timeline, 8 Pirámide, 9 Países | **Full 3D scenes**: modelled objects with real lighting and shadows, procedural geometry only. | Stack returns, Modelos slab lights. Timeline as a physical rail or road the camera travels along, with markers rising at each date, ACM markers in orange, and a second rail branching off at "nov 2022 · Llega ChatGPT". Pyramid as a stepped stone pyramid of four solid tiers in the tier colours, built tier by tier, with the side block for general-purpose models. Globe with a **real world map** (land shapes from Natural Earth 110m or world-atlas, both public domain or ISC; bake the data into the bundle, credit it), countries coloured by category, Uruguay with a ring. |
| Agentes | 10 Capas: agentes, 11 Plataformas, 12 DFA | **Full 3D**, continuing the Modelos look. | Stack returns, Agentes slab lights. Stop 11: the three events with solid 3D props (a chat bubble that turns into a magnifier, a door opening, the 890 M€ figure). Stop 12: a small stylised agent (simple robot or cursor figure, procedural) pushing a shopping cart along a path that passes three gates, one per DFA line, each gate lighting as its typed spec line appears (keep the typed spec text). |
| Cierre | 13 Reflexiones finales, 14 Uruguay hoy, 15 Cuatro tendencias, 16 El código es ley | **Editorial motion graphics** again, bookending the talk. | 13: the stack seen once more from far, then a clean cut to flat. 14: a flat map of South America and Europe with Uruguay highlighted and a drawn line to Europe; the two columns fly in. 15: four flat animated glyphs (lock and key, target, an energy bar growing 485 to 950 TWh, a chip in a globe). 16: a flat code editor where "El código es ley." is typed, then attribution, the principles line, "Gracias · ¿Preguntas?" and ethical.institute/policy; it stays for Q&A with a blinking cursor. |

## Rules (unchanged from the first brief)

- Read `briefs/reel-brief.md` for the hard rules: content and sources unchanged, one click per stop, settled in about 3 to 4 s, ease in and out, no box, panel, outline, shadow, halo or dim behind text, no slogans, own code only (do not copy from the DFA deck or keynote-starter), credits in `CREDITS.md`, no network at runtime, single-file build that works from file://, `slides/index.html` untouched.
- Presenter notes stay generated from `transcript.md` (`reel/src/notes.js`); if you change stop order, do not; there are 16 stops in the transcript's order.
- Screen share: prefer solid, larger shapes and calm motion over many small moving things. Keep 60 fps on a MacBook; cap pixel ratio at 2.
- Remove the particle system code once nothing uses it.

## Verification

`make shots`: stills of each settled stop, frames at 25/50/75% of each transition (especially the five section cuts), timing per stop, zero console errors, zero network requests. Review your own contact sheets and fix overlaps, cut-off text and anything that looks like a slide template.

## How to work

- Worktree: `/Users/asaucedo/Programming/jucc-2026-ai-policy/.github/worktrees/reel2` (branch `reel2`). Commit in small steps; do not merge or push.
- Order: Opening and Cierre (editorial, fastest) first, then Datos solids and the stack, then Modelos, then Agentes. Commit a built, working reel after each section so a partial result is always usable.
- At 10:00 CET stop adding: build, verify, and finish. A finished reel with a simpler visual in one stop beats an unfinished one.
- Finish by writing the report text in your final message (the harness may block writing .md files): what each stop shows, timing, verification, what is weaker.
