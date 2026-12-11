# Brief: a sophisticated layers stack, and the title flip

The presenter has seen the particle-free reel and likes it, with two changes. Time now: 08:25 CET. The talk is at 13:15 CET; finish, build and verify by **10:00 CET** (stop adding at 09:40).

## 1. Title flip (small, do first)

Stop 1: the big title becomes **"Cómo Europa regula a la IA"** and the subtitle becomes **"De los datos a los agentes"**. Update the document `<title>` to "Cómo Europa regula a la IA: de los datos a los agentes · JUCC 2026". The transcript and `slides/index.html` are already updated on main (merged into this worktree); regenerate `reel/src/notes.js` from `transcript.md` (16 lists, one per `## n.` section, paragraphs as items, `**[pausa]**` removed) so the spoken opening reads "cómo Europa regula a la inteligencia artificial". Re-fit the title layout for the longer title.

## 2. The layers stack, redesigned

The stack is the most reused visual (stops 4, 6, 10 and 13) and the spine of the talk. The current version, three slabs on corner pillars, reads as a table or a shelf. Replace it with something much more impressive and sophisticated. Direction (use your judgement on the details, but keep the idea):

- **No pillars, no furniture.** Three strata **floating** in space with generous gaps, like a sculptural architecture model or a technical cutaway: thin, glowing edges, glass or frosted surfaces, a dark reflective floor far below, soft fog for depth.
- **Each stratum has its own internal life that says what it is:**
  - **Datos**: a dense, ordered field of small blocks or tiles, like a data grid or city of records, some lit, gently pulsing; when it is the active layer, light ripples across it and outwards (the Brussels effect).
  - **Modelos**: a 3D network inside or on the slab: instanced nodes and connecting lines, signals travelling along edges.
  - **Agentes**: small agents (simple capsule or arrow shapes) moving with purpose across the top stratum, leaving short light trails, some moving between points.
- **The layers are connected**: thin vertical beams or streams of light rise from Datos through Modelos to Agentes, showing that each layer is built on the one below.
- **Active layer**: when a section opens, its stratum brightens, glows orange at the edges, and slides slightly forward or rises a little apart from the others; the inactive strata dim to translucent. Labels (name + law · year) sit beside each stratum with a thin leader line drawing in, active label in orange, others muted.
- **Camera**: each opener shows the stack from a different, deliberate angle centred on the active layer (for example low angle for Datos, eye level for Modelos, a high angle looking down onto Agentes), with a slow orbit drift while settled. Stop 13 (Reflexiones finales) pulls far back and shows the whole stack glowing, all three layers alive.
- **Quality**: this has to look like a designed keynote object, not a primitive. Use lighting, emissive edges, depth, fog and motion well. Keep it calm and solid for screen share: no huge counts of tiny flickering things; prefer instanced geometry with modest counts. Keep 60 fps.
- Settle within about 3 to 4 seconds of the click; ongoing gentle motion is fine afterwards. The transition into and out of the stack scene must stay clean (no other scene floating in view during the move; fix the known issue where the globe stays visible moving from stop 9 to 10 if you can).

## Rules

All the rules in `briefs/reel-brief.md` and `briefs/reel2-brief.md` still apply: content and sources unchanged, no box, outline, shadow, halo or dim behind text, own code only, single-file build from file://, no network at runtime, `slides/index.html` untouched (it is already updated on main).

## Verification and handover

`make shots` and review: the four stack stops settled, 25/50/75% frames into and out of each, the title stop. Zero console errors and network requests. Commit on branch `stack` in this worktree (`/Users/asaucedo/Programming/jucc-2026-ai-policy/.github/worktrees/stack`); do not merge or push. Final message: what changed, timings of stops 1, 4, 6, 10 and 13, what is weaker, and the contact sheet path.
