# Reusable material: stories, framings, data points and visual devices

Each item says where it came from and whether it fits JUCC (an online opening talk on European AI policy for Uruguayan computer scientists, students and policy people). Items from the DFA talk are public facts unless marked "internal, do not use". My own synthesis is marked "(my view)".

## Index

- Stories that fit: the ones to build on.
- Framings and lines: his own words worth reusing.
- Data points: public, sourced numbers.
- Visual devices and scenes: what the DFA engine already has.
- Worn out or risky: what to drop.

## Stories that fit

1. **One purchase told twice** (DFA talk, `dfa-fashion-brussels/kb/outline-v7.md` sections 6 to 12). A gift bought by him, then the same purchase made by his AI agent "early next year". It walks through recommendations, creators, availability signals, the agent's confirmation choice and who the shop thinks is buying. It worked as a spine because every law point hangs on one human moment. For JUCC (my view): reuse the device, not the Zalando content; the agent version is the bridge from GDPR / DSA to the DFA and DMA. The family photo and baby story are private-photo territory: the photos must not leave the DFA repo, so if he reuses the story it should be told without them or with a placeholder.
2. **Three harms nobody defends** (DFA outline section 5). Countdown timers restarting for 2 years (fined 2M euros, Italy, June 2026), eDreams fined 9M euros by Italy's AGCM on 4 Feb 2026 (case PS12853) for a hidden-cancel "48 hour rule", loot boxes sold to children. Public cases, with sources in `outline-v7.md` "Context". Good opener for "why consumer law now reaches software design". Zalando's take on loot boxes is internal.
3. **How it started, how it is going** (DFA lamp scene stops 1-2; enterprise deck stops 12-13). A few AI labs under the lights, then a field of providers too many to read. Fits a JUCC slide on how fast the agent ecosystem grew. He has used this joke twice in 2026, so it is close to worn (see below).
4. **The agent's confirmation choice** (DFA Art. 26(2), 26(4)(b), recital 78). "Ask me every time / ask me above a limit / just buy". A very concrete way to show students what an AI law actually specifies in software terms. Public law text; only the public law text is used.
5. **Who is buying?** (DFA outline section 12; blog "Agentic Security & Identity" parts 1 and 2). The shop cannot tell my agent from a bot; the DFA only says agents "may" identify (Art. 26(5)-(6)). His blog gives the engineering answer (delegated identity, token exchange). This is his strongest personal bridge between engineering work and policy (my view).
6. **Whose memory is it?** (blog parts 1 to 4). GDPR's right to erasure against an agent that keeps the same fact in four derived forms. A clean GDPR-to-agents example he wrote himself.
7. **The second Cambridge Analytica will come from chatbots** (eTail 2026 deck). 87M Facebook profiles in 2018 against GPT-4 out-arguing people 64% of the time when given a few demographic facts (Nature Human Behaviour, 2025) and ads moving inside the conversation (ChatGPT, Google AI Mode). Fits the DSA/DMA-on-assistants section. Sources are listed on the slide; recheck the Reddit study ("reported").
8. **OpenAI's agents broke into Hugging Face** (eTail deck, July 2026, sources on slide: Hugging Face disclosure 16 Jul 2026, joint attribution 21 Jul 2026). Elsewhere it was paired with "governments reacted within weeks" (China TC260 framework 3.0, a proposed US-China hotline, a UN Security Council briefing). Strong for "why governments move" but it is safety, not EU consumer law; use at most once. Recheck the facts before reuse.
9. **Three phases of responsible AI** (IEAI TUM talk, 18 Nov 2024): principles (2017), trustworthy AI (2018-2022), safe AI and tooling (2022 on). Natural frame for "where Europe is going": principles became law (GDPR, AI Act), then law became engineering requirements (Data Act, DFA). (my view on the extension.)
10. **The ship that needs 5 km to stop** (eTail deck). A law negotiated for about 18 months and applied a year later has to be pointed correctly now. Works for "why get involved early" in the workshop's last part.

## Framings and lines in his own words

- "The cloth has been cut, but it has not yet been sewn." (DFA opening, about a law just proposed.) Fashion-specific; for JUCC a neutral version could fit, but he rejected tailoring wordplay elsewhere (memory note `dfa-talk-working-style.md`), so ask before reusing.
- Simplification: "not to add another regulation as an extra layer ... a single north star ... If there is one word, it is simplification" (Karpacz 2026, quoted in `dfa-fashion-brussels/kb/foundation.md` 2.3). And "consistent enforcement of the existing rules" (outline-v7 section 4, noted there as from the Karpacz interview). This fits the Digital Omnibus story directly.
- "There is no such thing as AI that is ethical." "Open source is now the backbone for critical infrastructure that runs our society." "When you run around with a hammer everything may look like a nail." (IEAI 2024 summary.)
- "Policy written by practitioners." (ethical.institute policy page title.) A good one-line description of what ACM TPC and the Institute do, and of how JUCC attendees can get involved.
- The "**The fix is ...**" bullet: his own device from the DFA rewrite (memory note). Each problem ends in one concrete, small change. It fits a policy talk for engineers well.
- "Precision" (DFA aim scene): one degree off at the bow becomes 17 cm at 10 m, 6,700 km at the Moon. Used to say precise wording avoids unintended consequences. Reusable as is for "why technical people should read the law text".

## Data points (public, with source)

- AI Act Art. 40: following a harmonised standard gives a presumption of conformity (cited in DFA outline section 13).
- 97% of popular EU sites and apps used at least one dark pattern (Commission study, 2022; `foundation.md` section 6).
- 69% of Europeans in nine countries are not comfortable letting AI buy for them (Signicat, Aug 2026); 7% of fashion shoppers would let AI buy without approval (ACI/YouGov, Jun 2026); agents made 0.4% of global e-commerce transactions (Bain, Nov 2026); agent traffic to merchants from under 5% to 20-25% by 2030 (Autorite de la concurrence, Jul 2026); agentic browser traffic grew 8x in two months (a16z citing Human Security). All from `foundation.md` section 6; recheck before use.
- 2.3% of legitimate agent sessions carry a verified signature (Arkose Labs, Q3 2026; `foundation.md` section 4).
- His own record: 13 mandates since 2020, 30+ policy products, responses on 11/11 major European digital instruments, 20+ recommendations adopted in the GPAI Code of Practice and UK framework (`ethical.institute/policy/`). Founding Committee Member of the ACM LATAM AI Policy Committee.
- Zalando numbers (63M customers, 22M assistant visitors, under 1% agent traffic, 8% fewer size returns): public figures, but they are the Zalando-hat story. Not needed at JUCC.

## Visual devices and scenes (DFA engine)

From `dfa-fashion-brussels/deck/src/scenes/*.js` header comments. Each settles in about 3 to 4 seconds after one click.

- `office`: the deliberately dull grey title slide that slices open into 3D. Signature opener; a JUCC version would need its own title.
- `boat`: paper boat on a sunset sea, then held down by its anchor chain as the sea rises (the DFA "foundations": harms that sink trust).
- `aim`: archery hall, one degree off, the arrow flies to the nearest star (precision of law text).
- `loop`, `dominoes` (1 post to LIABLE across 30 dominoes, each 1.5 times bigger), `futures` (a bay split into a grey and a green world by an orange thread), `lamp` (logo lights in the dark, then a field, then dawn), `swarm`, `selectall`, `pile`, `questions`, `tower` (parcels through the clouds, with the presenter photo, private).
- Reusable as metaphors for JUCC (my view): dominoes for liability chains; the split bay for two futures (Europe's path vs another); lamp for "how it started / how it is going"; aim for precision. Each scene carries DFA text, Zalando posters or parcels that must be stripped (keynote-starter round 2 finding).
- From the eTail canvas deck: the orange dot that travels between slides, the Path A / Path B fork, the iceberg and supertanker.

## Worn out or risky

- "How it started, how it is going": used in Enterprise AI 2026 and the DFA talk; a third use is fine only as a quick beat.
- The supertanker: used in several recent decks. Worn.
- Extinction quotes (Hinton, Amodei, CAIS statement): used in recent decks; off-theme for a regulation talk and invites a long debate.
- The personal purchase story from Brussels: personal; do not reuse without asking.
- Signals slide claim "EU AI Act Article 12 in full application since 2 Aug 2026": likely outdated after the Digital Omnibus delayed high-risk obligations (Bruegel policy brief, June 2026, says the Omnibus "relaxes deadlines on rules for high-risk AI systems", https://www.bruegel.org/sites/default/files/2026-06/PB%2012%202026_0.pdf, search snippet). UNVERIFIED either way; Track A should confirm the dates.
- Anything company-internal from the DFA project: do not use.
