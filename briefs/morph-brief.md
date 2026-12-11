# Brief: morphing transitions, one connected film

The presenter likes the reel but the transitions feel like things appearing and disappearing. He wants shapes to **morph from one stop into the next**, so the whole talk is one interconnected film, and **reuse components** instead of introducing new objects: for example, the layer being discussed on a divider should become the material for the next stops in that section.

Time now: 08:45 CET. Talk at 13:15 CET. **Stop adding at 10:45, finished, built and verified by 11:00 CET.** The current reel is kept as `reel/backup/reel-before-morph.html` (already committed), so it is safe to be ambitious, but a finished reel where most hand-offs morph beats an unfinished one where all of them try to.

## The mechanism (suggested; adapt if you have better)

- **Persistent, named objects.** Each stop declares the objects it keeps from the previous stop and their new state. A transition tweens the same object from state A to state B (position, scale, rotation, shape, colour, material, opacity) instead of fading one out and another in. New objects should, where possible, grow out of an existing one (split, extrude, unfold) rather than appear from nothing.
- **Flat sections**: shared SVG elements animated with FLIP-style tweens and path morphs (interpolate between point lists of the same count, resample if needed).
- **3D sections**: persistent meshes or instanced sets whose instances are re-targeted (the same instances become the next formation).
- **Flat to 3D and back**: render the 3D object at exactly the pose where its flat drawing sits (matched isometric camera), cross-fade the flat drawing into it in place, then move the camera. Reverse for 3D to flat.
- **Text** too: a title that stays the same between stops ("Europa regula por capas") stays put; a title that changes slides or morphs into the new one rather than vanishing. Body text can still fly in and out, but quickly and in sequence with the shapes.
- Transitions take about 1.5 to 2.5 s with ease in and out; each stop still settles within about 4 s of the click. Going back still jumps to the settled state.

## The hand-offs, stop by stop

1 → 2. The three flat slabs at the bottom right of the title (orange, slate, slate) break apart and become the nodes of the five-node roles network on stop 2 (the three slabs split into five diamonds that round into nodes, the edges draw between them).
2 → 3. The five network nodes travel down and multiply into the dot rows under the counters (11 of 11, 8 of 12, 3 of 4): the nodes become the first dots and the rows fill from them.
3 → 4 (flat to 3D). The dot rows gather back into three flat isometric slabs (the title's slabs, so the opening ends where it began), which are cross-faded in place into the 3D stack at a matched pose; then the camera moves to the Datos view while the strata separate and come alive.
4 → 5. The Datos stratum is the material. The camera moves close to it, the other strata fade up out of frame, and groups of Datos record tiles rise and assemble into the three objects of stop 5 (shield, two blocks with the shuttling bar, the document), placed beside the text. The stratum stays below as the ground.
5 → 6. The objects break back into tiles that fall into the Datos stratum; the camera pulls back to the stack; Modelos lights.
6 → 7. The Modelos network nodes slide out of the stratum and line up into the timeline: nodes become the posts (orange for the ACM ones), the edges straighten into the rail, and the camera flies along it.
7 → 8. The rail posts gather and stack into the four pyramid tiers (posts slide together into blocks in the tier colours); the side block for general-purpose models is the ChatGPT branch rail folding up into a block.
8 → 9. The pyramid shrinks into a small marker that lands on Brussels on the growing globe, and the category markers spread out from Europe across the globe in sequence (the risk approach spreading).
9 → 10. The globe recedes and shrinks into the Agentes stratum's position as the stack returns (the globe can become one of the stratum's glowing points); Agentes lights.
10 → 11. The camera moves onto the Agentes stratum, which stays as the ground; three agents walk to three spots and become the props (bubble to magnifier, door, coins), or the props rise from where they stop.
11 → 12. The props sink back; the Agentes stratum turns into the road; one agent becomes the robot with the cart, and the three gates rise from the stratum as the spec lines are typed.
12 → 13. The camera pulls back from the road as the stratum returns to its place in the stack: the whole stack, all layers alive, beside "Reflexiones finales".
13 → 14 (3D to flat). The camera swings to a top-down view of the stack; the top stratum's rectangle flattens and becomes the frame of the flat map of Uruguay, the Americas and Europe; Uruguay's ring appears and the line draws to Brussels.
14 → 15. The map dims and its points become the four trend glyphs: Uruguay's ring grows into the target, the Brussels point into the chip in a globe, and the line into the energy bar; the lock and key unfold from the remaining point.
15 → 16. The four glyphs shrink and fly into the code editor: they become the line-number gutter and the blinking cursor, and "El código es ley." is typed from there.

## Rules

Everything in `briefs/reel-brief.md`, `briefs/reel2-brief.md` and `briefs/stack-brief.md` still applies: content, text and sources unchanged, no box, outline, shadow, halo or dim behind text, own code only, single-file build from file://, no network, `slides/index.html` untouched, notes from `transcript.md`, 60 fps, calm for screen share.

## Verification and handover

`make shots`: frames at 25/50/75% of every transition (these are now the main thing to review: each must show the same object visibly changing, not a cross-fade of two unrelated things), settled stills, timings, zero console errors and network requests. Work in `/Users/asaucedo/Programming/jucc-2026-ai-policy/.github/worktrees/morph` (branch `morph`); commit after each working group of hand-offs so the branch always builds; do not merge or push. Final message: which hand-offs morph as specified, which are simplified, timings, weaker points, and the contact sheet paths.
