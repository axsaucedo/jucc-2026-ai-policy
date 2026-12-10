# Track B: Alejandro's past presentations and writing

Goal: catalogue what Alejandro has presented and written that is relevant to an AI policy keynote, what worked (structure, recurring stories, visual devices), and what can be reused.

Sources (local first):
- `~/Programming/ethical/ethical/src/content/events.yaml` (talks list), `KEYNOTE.md`, `public/keynotes/*` (built decks: signals-2026, ai-enterprise-2026, etail-2026; extract slide text from the built HTML/JS where possible), and source projects named in KEYNOTE.md (`~/Programming/agentic/astra-keynote`, `~/Programming/agentic/etail-conf`, the enterprise-ai-2026 source if present locally).
- The Digital Fairness Act talk he just gave in Brussels (2 Dec 2026): `~/Programming/dfa-fashion-brussels/kb/outline-v7.md`, `outline-v6.md`, `foundation.md`, `deck/src/scenes/*.js` header comments. This was a Zalando-hat talk; extract structure, stories and the public facts about the DFA, and flag Zalando-internal positions as "internal, do not use".
- `~/Programming/keynote-starter/` (README and `.github/adrs/001-keynote-starter/`): the reusable 3D keynote library; summarise what it offers for building this deck.
- Blog: `~/Programming/ethical/ethical/src/content/blog/*` (especially "Whose memory is it" parts 1 to 4, "Agentic security and identity" parts 1 and 2, "Autonomous agentic systems", "New phase: Institute for Ethical AI Alignment & Safety"), and the newsletter folder only for his own editorials on policy if any.
- Voice: `~/Programming/ethical/ethical/.claude/rules/voice.md` and the memory note `~/.claude/projects/-Users-asaucedo-Programming-dfa-fashion-brussels/memory/dfa-talk-working-style.md` (how he writes spoken text).
- Web: search for his past public talks on AI policy, responsible AI, ethics, the AI Act, ACM (YouTube, conference sites, slides on SlideShare or Speaker Deck, podcasts). List title, event, date, URL and 2 or 3 lines on the content. Include his older talks on the 8 responsible ML principles, ML explainability, and production ML if they touch policy.

Write to `research/past-talks/`:
1. `catalogue.md`: every relevant talk and post, newest first, with the policy-relevant content.
2. `reusable.md`: recurring stories, framings, data points and visual devices he has used that fit this talk (with where they came from), and which ones are worn out.
3. `style.md`: how his keynotes are built (stop counts, timing, structure, text rules, the 3D engine and its constraints) and his spoken voice, as rules the outline should follow.
4. `REPORT.md`: index, then the top findings and open questions for Alejandro.
