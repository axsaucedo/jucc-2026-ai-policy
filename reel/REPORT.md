# Reel report

Index: How to present / What each stop shows / Timing / Verified / Weaker / Files.

## How to present

Double-click `reel/dist/index.html` (one file, no server, no network), then press F. Right, Space, PageDown, Enter or click: next stop. Left or PageUp: previous stop, settled. Home and End: first and last. N: notes (generated from `transcript.md`). F: full screen. `index.html#8` opens stop 8. Rebuild with `make setup` once, then `make build`. Backup: `slides/index.html`.

## What each stop shows

1. Rising data field through three faint planes, title letter by letter.
2. Roles fly in; a five-node network forms node by node.
3. Six counters; dot rows for 11 de 11, 8 de 12 and 3 de 4.
4. The stack, Datos plane lit, particles settle, rings ripple from its edges.
5. Modelos plane, a lattice of nodes and edges.
6. Camera flies along the timeline; 10 points in order, ACM points pulse, a lane branches at nov 2022, legend last.
7. Turning four-tier pyramid lit top to bottom; the GPAI and systemic-risk block slides in.
8. Turning dotted globe, markers by category, ring on Uruguay, four legend columns.
9. Agentes plane lit, agents wander.
10. Three dated events; bubble to magnifier, door opens, 890 M€ counts.
11. DFA articles typed as a spec with their article lines; agents plane below.
12. Pull-back to all three planes, particles rising past the top.
13. Globe turned to the Americas, arc from Uruguay to Europe, Con Europa then En IA.
14. Four quadrants: lock and key, target, 485 to 950 TWh bar, chip in a globe.
15. Falling code letters settle into "El código es ley.", attribution, principles line, Gracias · ¿Preguntas?, ethical.institute/policy; gentle drift for Q&A.

## Timing

Text settled (s), stops 1 to 15: 2.80, 3.06, 2.76, 1.86, 1.89, 3.59, 3.76, 3.42, 1.87, 3.65, 4.02, 2.27, 3.81, 3.69, 3.79. Particles settled (s): 3.15, 3.95, 4.35, 3.15, 2.96, 3.95, 3.80, 4.25, 3.11, 4.15, 3.11, 3.15, 4.05, 4.03, 3.15.

## Verified

`make shots` in Chrome at 1920x1080 from file://: 60 fps, zero console errors, zero network requests. Stills and 25/50/75% transition frames reviewed. Keys, `#n`, notes, back and End jumps, and reduced motion tested.

## Weaker

Stop 10's door glyph reads loosely as a door; the Uruguay to Europe arc is a long sweep; the globe has no map and country positions are approximate; stop 1's title is busy over the field; a small particle jump when clicking during a transition; not yet tested on the presenting laptop or over the actual screen share.

## Files

`src/engine.js` (renderer, shader, formations, camera), `src/stops.js` (15 stops), `src/main.js` (navigation), `src/text.js` (counters, typing, falling letters), `src/notes.js` (generated from the transcript), `tools/shots.py`, `docs/` (contact sheets, timing.json).
