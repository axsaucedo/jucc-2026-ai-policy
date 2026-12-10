# Style: how his keynotes are built and how he speaks

Rules the JUCC outline should follow, drawn from his decks, his corrections and his voice guide. Source for each rule in brackets.

## Index

- Size and timing: stop counts per minute in past talks.
- Structure: the shapes that worked.
- Slide text rules.
- Spoken voice rules.
- The 3D engine and keynote-starter: what it gives and what it costs.
- Delivery for an online talk.

## Size and timing

| Talk | Length | Stops | Per stop |
|---|---|---|---|
| DFA, Brussels 2 Dec 2026 | 15 min | 17 (11 scenes) | about 50 s |
| Signals, 10 Sep 2026 | 45 min | 40 live views (41 stops in the package) | about 1 to 1.5 min, dividers 10 s |
| eTail, 14 Oct 2026 | keynote, length not recorded | 31 | |
| Enterprise AI 2026 | not recorded | 24 | |

Sources: `dfa-fashion-brussels/deck/README.md`; `kaos-ai-docs/signals-conf-keynote-2026/01-outline.md` header; `ethical/KEYNOTE.md`; `kaos-ai-docs/enterprise-ai-2026/outline.md`.

- Rule: plan about 1 stop per minute, then cut. Signals' first outline ran about 60 min of content for a 45 min slot, and "restraint is a feature, do not add material" [astra-keynote/BRIEF.md]. The DFA foundation says "start long, prioritise context, shorten once the structure is right" [foundation.md 2.14].
- Every per-stop time estimate should sum to the slot with a minute spare, and the outline should name which stops to cut if rehearsal runs hot [Signals outline header].

## Structure that worked

- Standard opening: welcome and thanks, who I am, then topics. No personal-story cold open [foundation.md 2.4]. The bio slide is short and the spoken version picks one line that the talk pays off later [Signals 0.2 notes].
- Foundations first: show the problem the law is right to address with clear, undisputed cases before any critique [foundation.md 2.2].
- One running story carries the argument (one purchase told twice) [DFA outline]. In Signals, the same four-part shape repeats per theme: context, a hard example, optional detail, best practice [Signals act 2].
- Each problem beat ends in one concrete fix: story beat, then what the law does, then a bold "The fix is ..." line [memory note dfa-talk-working-style.md].
- "Why now" goes before the story [foundation.md 2.6].
- Close on what the room can do, then thanks. The final sentence is his; do not write flourish lines for him [memory note].
- Each outline section has four parts: on the slide, what I say, context, outstanding [memory note; outline-v7.md].

## Slide text rules

- One slide, one click: each stop starts on one click, the picture settles in about 3 to 4 s, and text appears by itself. Nothing waits for a click to reveal a fix [dfa CLAUDE.md content rules].
- Short structured lines, "main / second" pairs, in orange and white; big titles; no dark box, shade, outline or halo behind text [dfa CLAUDE.md; memory note no-text-outline].
- Titles are plain descriptions ("Honest signals", "Who is buying?"). No slogans, no "Three X. One Y.", no "Not X. Y.", no two-sentence staccato pairs, no aphorisms [etail-conf OUTLINE.md style rules; memory note].
- Slide text is the key points of what he says, in plain words [dfa CLAUDE.md].
- Every on-screen number carries a source as a small footnote [Signals footnotes].
- Charts are built from data, never screenshots [Signals outline conventions].
- Motion eases in and out and is never too fast to read [dfa CLAUDE.md].
- No repeated pictures: each stop has its own camera move [keynote-starter round 3].

## Spoken voice rules

From `~/Programming/ethical/ethical/.claude/rules/voice.md` and the DFA memory note (his own rewrites of 29 Nov 2026):

- First person and story-led (a personal story beat first, then what the law does). One short bullet per thought.
- Conversational turns: "So I am still in the phase where...", "Let's see what that would look like.", "To put it into perspective;". Semicolons mid-sentence are his.
- Questions to the room ("raise your hand?"). For an online talk this needs a different form (see Delivery).
- Actors in every sentence ("we make sure..."), plain common words, numbers as digits, contractions, casual hedges ("pretty much", "a bunch of").
- Attribute claims ("the Commission says", "they claim").
- Banned: aphorisms and mic-drop closers, "It's not X, it's Y", rule-of-three reflexes, wordplay on the topic, "the last one matters most to me" signposting, words like pivotal, crucial, leverage, landscape, robust, journey.
- He rewrites drafts heavily. Keep his sentences verbatim once he has written them; never insert openers into his paragraphs [memory note keep-user-written-text].
- Working with him: plain language, restate open questions at the end of every reply as a lettered list, ask when a comment is ambiguous [memory note].

## The 3D engine and keynote-starter

- The DFA deck runs on the engine decompiled from Nikita's (@fluxxrider) "The Last Boring Slide": scenes with beats, 0..1 progress per beat (so back, deep links and tests work), 10 linked transitions, own post-processing, GPU text, presenter window (P), notes panel (N), overview (O), black screen (B). Built with Vite into a static folder with relative paths; runs offline [dfa deck/README.md; keynote-starter engine-lineage spike].
- Verification: `make shots` (stills of every stop and 25/50/75% transition frames, settle timings) and `make test` (built deck from a sub-folder, fails on console errors or network requests); `make public` strips private photos [dfa CLAUDE.md].
- `~/Programming/keynote-starter` is in research status. Its proposed ADRs (not decided) are: a template repo copied per talk (`make new talk=<slug>`), seeded from the PT3 All Hands deck (52 stops, 17 scenes, scenes as factories fed by `content/<section>.js` files with each stop's title, lines and notes), plus DFA's five dropped scenes and the `make public` privacy gate, the hackathon sky, Astra objects and a GLB asset pipeline. Catalogue: 178 items, 127 reusable as is, 39 need cleaning, 12 not reusable. An agent built a 5-stop deck from an outline in under 5 minutes, but only by reading scene code; every reused scene must be stripped of its old talk's text and pictures [keynote-starter README and `.github/adrs/001-keynote-starter/`].
- Open licence question: the engine core has no stated licence from its author. A private deck for his own use is in the same position as DFA; anything shared beyond that needs the author's permission or a rewrite [keynote-starter round 1 findings]. Relevant if the JUCC deck is published.
- Constraint that matters for JUCC: dominoes took 7.6 s to settle, over the 3 to 4 s rule; check settle times per stop [round 2 findings].

## Delivery for an online talk (my view, to confirm)

- He presents from his own laptop. Screen sharing a WebGL deck over a video call can drop frames; a still-image or video fallback, or sharing a published URL with the audience, is safer. The DFA build runs offline, which helps.
- The "raise your hand" device does not work online. Options: ask the room host to count hands, or ask a question and answer it himself.
- Spanish: the audience is Uruguayan. Whether he speaks in English or Spanish, and whether slide text is in Spanish, is an open question.
