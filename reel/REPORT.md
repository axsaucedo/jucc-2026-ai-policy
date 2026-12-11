# Reel report

Index: How to present / Sections and styles / What each stop shows / Timing / Verified / Weaker / Files.

## How to present

Double-click `reel/dist/index.html` (one file, works from file://, no network), then press F. Right, Space, PageDown, Enter or click: next stop. Left or PageUp: previous stop, settled. Home and End: first and last. N: notes (generated from `transcript.md`). F: full screen. `index.html#8` opens stop 8. Rebuild with `make setup` once, then `make build`. Backup: `slides/index.html`.

## Sections and styles

No particles. Five sections, one look each: Opening and Cierre are editorial motion graphics (flat SVG and kinetic type); Datos uses solid lit objects; Modelos and Agentes are full 3D scenes with lighting and shadows, procedural geometry only. The canvas wipes between flat and 3D sections; inside 3D sections the camera travels between scenes. The glass-slab stack returns at each section opener.

## What each stop shows

1. Title: kicker rule draws in, title builds letter by letter, three flat slabs slide in.
2. Sobre mí: five roles with small flat icons and rules drawing in; a flat five-node network lights node by node.
3. ACM: six counters; flat dot rows for 11 of 11, 8 of 12 and 3 of 4.
4. Capas: Datos. Wipe to 3D; the camera descends onto three glass slabs on pillars; Datos glows and rings ripple out (Brussels effect).
5. Datos: la base. A shield with a padlock, two blocks with a bar shuttling between them, a document whose pages swing open.
6. Capas: Modelos. The Modelos slab lights.
7. Timeline. The camera flies along a rail; posts rise per date, ACM posts orange; a second rail branches at nov 2022.
8. Pyramid. A stepped four-tier pyramid drops in tier by tier and turns; labels top to bottom, then the general-purpose models block.
9. Globe. Natural Earth 110m map; countries filled by category; Uruguay orange with a ring; legend columns beside it.
10. Capas: Agentes. The Agentes slab lights.
11. Plataformas. A chat bubble turns into a magnifier; a door opens onto light; 890 M€ counts up beside falling coins.
12. DFA. The spec lines are typed; a small robot pushes a cart through three gates that turn orange line by line.
13. Reflexiones finales. The whole stack from far.
14. Uruguay hoy. Wipe to flat; a flat map with Uruguay and a line drawn to Brussels; Con Europa then En IA.
15. Cuatro tendencias. Lock and key, target, an energy bar from 485 to 950 TWh, a chip inside a globe.
16. El código es ley. A flat code editor types the quote, the attribution as a comment, the principles line and Gracias · ¿Preguntas?; the cursor blinks for Q&A.

## Timing

Seconds from the click until the text layer settles, stops 1 to 16: 2.70, 3.04, 2.84, 2.43, 3.29, 2.50, 4.05, 3.74, 3.36, 2.53, 3.59, 4.04, 2.27, 3.74, 3.62, 3.73. Camera moves take 2.2 to 2.6 s; 3D objects finish within about 3.5 to 4 s.

## Verified

`make shots` with Python Playwright and installed Chrome at 1920x1080 from file://: settled stills, 25/50/75% transition frames, contact sheets (`docs/sheet.png`, `docs/sheet-transitions.png`), `docs/timing.json`. 60 fps, zero console errors, zero network requests. Keys, `#n`, notes and reduced motion tested.

## Weaker

Leaving a 3D scene, the previous scene stays visible about 2.6 s while the camera moves (the globe floats briefly on 9 to 10); the 6 to 7 camera passes close through the stack; Asian markers are mostly on the far side of the globe; the in-progress outline is subtle over a screen share; stops 7 and 12 settle at about 4 s; not tested over the real screen share.

## Files

`src/` (engine, stops, flat SVG helpers, notes), `tools/shots.py`, `docs/`. Credits in the root `CREDITS.md` (three.js, Vite, vite-plugin-singlefile, world-atlas and topojson-client, Natural Earth).
