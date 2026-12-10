# First General-Purpose AI Code of Practice response (27 Nov 2024)

Source: `~/Programming/ethical/ethical/src/content/policy-products/first-general-purpose-ai-code-of-practice-response.md`. Original: https://www.acm.org/binaries/content/assets/public-policy/acm-europetpc-consultation-2024---general-purpose-ai-code-of-practice.pdf

## Instrument and process
- Instrument: First Draft of the General-Purpose AI Code of Practice (AI Act Art 56), published 14 Nov 2024, drafted by independent chairs across four working groups with a multi-stakeholder plenary of about 1,000 participants (UNVERIFIED number). Call for feedback launched 13 Nov 2024 per the text.
- Submission dated 27 Nov 2024.

## Alejandro's role
No author line in the local text. Alejandro's mandates include "Member, Code of Practice for General-Purpose Models with Systemic Risk" (`policy.mdx`). Several recommendations cite the Institute for Ethical ML's MLSecOps framework, which strongly suggests his hand. Ask Alejandro to confirm lead authorship.

## Key recommendations (12)
1. Stay "within the limits of its title": Measures 6+ depend on deployment and use cases; either cover only "development and release stages" by providers, or expand to deployment and "re-calibrate the participation in the working groups" to include deployers.
2. Systemic-risk processes should be "a superset" of those for high and de-minimis risk; give MUST/SHOULD/COULD guidance per tier; consider probability and impact (a risk quadrant).
3. Cover other modalities (time series, tabular), not only large language and image models.
4. GPAI scope extends beyond generation (II.b) to classification or regression interfaces.
5. Measure 2: standardise model metadata; templates to "minimise overhead" for agile versioning; "model-fair-use templates ... similar to how standardised licenses exist for open source code (e.g. Apache, MIT)"; allow requests to correct inaccurate information.
6. Measure 6: remove "Automated use of models for AI Research and Development" as a systemic risk; qualify "Long horizon planning, forecasting and strategising" (demand forecasting is low-risk); consider human-in-the-loop when judging dangerous capabilities.
7. Measure 10: evaluations must involve technical and non-technical domain experts; be "measurable, reproducible and auditable" (footnote suggests financial operational-risk models and SAFE metrics).
8. Sub-measure 10.3: instead of a single "gold standard" for scientific rigour, a set of regularly reviewed parameters (verifiability, open data, competing interests, etc.).
9. Sub-measure 10.8: align with UK and US AI Safety Institutes to share evaluations and tools.
10. Sub-measure 12.2: reference MLSecOps (Institute for Ethical ML), MITRE ATT&CK, OWASP ML Top 10, NCSC ML principles; set up CEN/CENELEC/ETSI cybersecurity standards.
11. Measure 14: rename "deployment" to "release the model" to match the AI Act's meaning of deployer.
12. Sub-measure 18.2: serious-incident consequences aligned to the type of capital impacted (human, natural, social, manufactured, financial); proportionate corrective measures.

## Sharpest insights
- Provider vs deployer is the central fault line of AI regulation, and the Code blurred it. This is the same question agentic commerce raises: who is responsible when an agent built on a model acts.
- "Release" vs "deployment": words in a Code must match words in the Act.
- Pushback on treating AI-for-AI-R&D and "long-horizon planning" as dangerous per se: a practitioner view that capabilities need context and human-in-the-loop to judge risk.

## What happened next
- Second Draft published 19 Dec 2024. ACM's own second response (15 Jan 2025) states "eight (8) out of twelve (12) initial recommendations ... are integrated in the main text of the Second Draft" (recs 3, 4, 5, 7, 8, 9, 10, 12 integrated; 1, 2, 6, 11 not). See `second-general-purpose-ai-code-of-practice-response.md`.
- Final Code published 10 July 2025 (Transparency, Copyright, Safety and Security chapters). Source: `PolicyRecordData.ts` (Transparency and Safety and Security chapter entries dated JUL 2025, linked to ec.europa.eu). Whether specific recommendations survived to the final text: UNVERIFIED (not checked against the final Code in this session).

## Connection to the talk
- Strongest "we said X and it happened" story in the record (8 of 12 integrated), with the caveat that the source is ACM's own claim.
- The provider/deployer split maps to agents: the Code governs models, while agents are systems built by deployers.
