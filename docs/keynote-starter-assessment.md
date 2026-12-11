# This talk against the keynote-starter approach

Written 11 Dec 2026, after the talk. Compares how this deck was built with the playbook in `axsaucedo/keynote-starter` (`AGENTS.md`, at commit 2c7309e), says what would have gone differently, and proposes what to contribute back. Update, same day: the presenter agreed, and all six items are merged into the library (axsaucedo/keynote-starter PRs 2 to 7), with the scenes rewritten against its scene contract.

## What would have been different

**The setup would have been agreed before any 3D.** The playbook's step 2 is to propose a creative direction, a stop-by-stop plan and the pieces to reuse, then wait for agreement. This deck skipped that: the first reel used one particle system for everything, chosen for speed, and was rejected as generic. The "one style per section" direction and the floating strata came out of two rejected rounds rather than one agreed plan. Following the playbook would most likely have saved those two rounds, about two hours on the morning of the talk.

**Several things would have come ready-made instead of rebuilt.**

| Needed here | Built from scratch here | Already in the library |
|---|---|---|
| Flat slide tilting into a 3D world (the 3→4 hand-off, three fix rounds) | Matched-pose hand-off, then paint-order fixes | `portal-in` transition, made for exactly this |
| Presenter window with notes | `reel/src/presenter.js` | `runtime/ui/presenter.js` (notes window, overview grid, help) |
| Settle timing, shots, offline play-through | `reel/tools/shots.py` and timing in each round | `make settle` (fails above 4 s), `make shots`, `make test` from a sub-folder |
| Publishing to a site repo through a PR | Copied by hand into the website | `make publish` with `publish.env`, plus `make public` with a privacy gate |
| Clicker for the talk laptop | none | `make present`, `make remote` (phone clicker) |
| Arc from Uruguay to Europe on the Earth | Natural Earth globe and a flat map | `selectall` (Earth at night, threads from one place to many) |

**The quality gate would have caught the repeat failures.** The playbook says to look at every still and the first second of every camera move yourself before calling anything done. Here the orchestrator passed on worker reports, and the 3→4 drawing order and the stop 5 collisions came back to the presenter twice. Checking each fix in the frames was done only from the third round on.

**Two things would have been worse.**

- **Licence and publishing.** The library runtime is derived from "The Last Boring Slide", which has no licence, so a talk built on it has to stay in a private repo (ADR-003), and publishing its build stretches that. This deck has its own engine with MIT dependencies only, which is why its source repo is public and the deck could go on ethical.institute without that question.
- **Text and edits.** The library draws text on the GPU from `talk/content/*.js`. This deck keeps text in an HTML layer and takes its notes from one `transcript.md`, generated into the reel, the backup deck, the presenter window and the Google Doc. The presenter edited the transcript and the Google Doc many times on the day, and each edit reached every surface in a couple of minutes. That loop is worth keeping, and worth teaching the library.

## What to contribute back

In order of value for effort. Each item is a separate pull request on the library, after the presenter agrees.

1. **Lessons for `AGENTS.md`** (small, high value):
   - Keep one transcript as the source for notes, the presenter window and the shared doc, and regenerate them on every edit.
   - When flat shapes become 3D layers, paint and render order must match the stack (lowest layer first); check overlaps frame by frame.
   - Particle looks read as generic and compress badly over a video share; prefer solid shapes for online talks.
   - Presenting online: share only the deck window and keep notes in a separate window.
   - Talk day: back up the current build before every change round, and check each fix in the frames before reporting it.
2. **The talk's `past-talks/` entry** (draft in `docs/past-talks-2026-12-jucc-montevideo.md`), and a style note in `docs/styles/` for the "one style per section" look (editorial flat, lit solids, full 3D, then editorial again).
3. **Presenter window improvements** for `runtime/ui/presenter.js`: previous and next thumbnails taken at build time (`reel/tools/thumbs.py`), a timer with pause and reset, and adjustable note size.
4. **A transcript-to-notes tool** like `reel/tools/notes.py`, adapted to write the library's `talk/content/*.js` notes.
5. **Scenes, ported to the library's scene contract** (factory with parameters, `preview()`, `/* @catalogue */` header, settle measured):
   - `strata`: three floating layers with their own life (tiles, a network, moving agents), light beams between them and an active-layer highlight. The most reusable piece of this deck.
   - `globe`: a lit globe with the Natural Earth map, markers by category, a ring and an arc. Needs the map data as an asset with a sidecar and a credit (public domain and ISC).
   - `editor`: a code editor window that types a quote with syntax colours and keeps a blinking cursor, for a closing stop.
   - `pyramid` (stepped tiers built one by one), `rail` (a timeline with posts and a branching rail) and `gates` (a small robot with a cart passing gates). Lower priority: more specific to this talk.
6. **A flat morph transition**: the SVG shape tokens in `reel/src/morph.js` that let flat shapes turn into one another between stops. It is a different mechanism from the library's transitions, so it needs a design note before a port.

Porting is real work: this deck's engine is not the library runtime, so each scene has to be rewritten against the library's scene contract rather than copied. Items 1 to 4 need no port.

## Logging the talk

- ethical.institute: the deck at https://ethical.institute/keynotes/jucc-2026/, the event and talk in `src/content/events.yaml`, and a `KEYNOTE.md` section (EthicalML/ethical PR 192, merged).
- keynote-starter: `past-talks/2026-12-jucc-montevideo.md`, listing every piece contributed back (merged).
- This repo: the README points to the published deck.
