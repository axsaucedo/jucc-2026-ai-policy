# Track A report: Alejandro's policy record

Index
- 1. What was reviewed: 30 product files written, sources and method.
- 2. Ten most talk-worthy insights.
- 3. Five "we said X, and it happened / it did not" stories.
- 4. Adoption figures to use on stage.
- 5. Reconciling the page (30+ products, 13 mandates) with the 24 local files.
- 6. Record notes (private).
- 7. Gaps: what the record does not cover.
- 8. Blocked, needs a manual read.
- 9. Open questions for Alejandro.
- Other files: `products/` (one file per product), `timeline.md`, `themes.md`, `mandates.md`.

## 1. What was reviewed
- All 24 local texts in `~/Programming/ethical/ethical/src/content/policy-products/` read in full (the long White Paper and definition-guidelines files are mostly the Commission's questionnaire and two ACM attachments; ACM's own answers were extracted and read).
- Six 2026 products that are on the live page but not in the local folder were read from OCR of the page renders in `~/Programming/ethical/ethical/public/images/policy-record/pages/` (OCR text in `tmp/ocr/`). Quotes from those may contain small OCR errors.
- Page data: `src/pages/policy.mdx`, `src/components/PolicyRecordData.ts`, `PolicyMandates.astro`; live page https://ethical.institute/policy/ fetched with curl on 2026-12-10 (matches the local data: 35 records = 30 products + 5 contributions; 13 mandates, 6 active).
- "What happened next" sections rely partly on my general knowledge and are marked UNVERIFIED where not sourced; the landscape track should confirm law status.

## 2. Ten most talk-worthy insights
1. "Narrowness is maintained rather than merely declared" (Digital Omnibus, Jan 2026, co-author). An LLM deployed for invoices "retains latent capabilities far beyond that task". The best single line for why agents are hard to regulate by declared purpose. `products/digital-omnibus-on-ai-regulation.md`
2. "A human cannot intervene effectively after an irreversible action has already occurred" and so: "approval gates, safe-state mechanisms or circuit breakers before irreversible high-risk actions by agentic systems" (Frontier AI and European values, Aug 2026, co-author). This is agentic commerce in one sentence: buying, paying, signing. `products/frontier-ai-and-european-values.md`
3. Simplification "leads to greater agility, not reduced visibility" (Calibrating oversight of agentic frontier models, Apr 2026, co-author): the Omnibus can cut paperwork, but agents need continuous, risk-triggered technical assurance, not "static, documentation-first compliance". `products/calibrating-oversight-agentic-frontier-models.md`
4. The agent definition, already in 2023: autonomy as "self-directed behaviour (with the human's proxy for decisions) within contextual tolerance" (EU-US TTC taxonomy). A usable legal definition of an agent acting for a consumer. `products/eu-us-ttc-ai-taxonomy-comments.md`
5. Risk follows use and the whole system, not the technique: logistic-regression credit scoring is as consequential as deep learning (2024 guidelines); bodies are "responsible for entire systems as deployed" (2022); obligations sit at "the primary orchestrating system or the final-mile decision node" (2026). Agents are orchestrators. `themes.md` 2
6. The same problem since 2021: AI that changes after approval. "Operational divergence" in 2021 (AI Act comments, principal author) becomes continuous assurance and MLOps "safety and performance envelopes" in 2026. A five-year arc that shows how the record anticipated agents. `themes.md` 3
7. AI disclosure is easy for a chatbot and murky in a shop: "when a user loads an e-commerce site that interacts with components and features using AI in the background (e.g., for search, recommendations)" (UK AI White Paper response, Jun 2023). The bridge to the DFA and Art 50. `products/uk-ai-paper-comments.md`
8. Data portability is an engineering problem: "the simple technical difficulty of such inter-provider transfers is the primary obstacle", so standard formats and metadata matter more than contract clauses (Data Act, May 2022, principal author). The same applies to moving your data, memory and preferences between AI assistants (my synthesis). `products/data-act-comments.md`
9. Auditing an AI service from its outputs is not enough: platforms are pipelines of many models, so researchers need "processing architecture and algorithmic components" (DSA data access, 2023 and 2024). Directly transferable to DSA scrutiny of AI assistants. `products/digital-services-act-data-access-comments.md`
10. Policy has to respect maths and the state of the art: "This is not an implementation gap; it is a mathematical property" (privacy vs bias detection); text watermarks "are not robust against basic adversarial operations", so ask for disclosed accuracy, not impossible mandates (Omnibus 2026, Art 50 2026). A strong message to a computer-science audience: your expertise is what makes rules work.

Local hooks for Montevideo: Jeanna Matthews (JUCC keynote, Tue 8 Dec) co-led the 2022 joint statement and co-authored the 2023 Generative AI principles with Alejandro; Ricardo Baeza-Yates co-led the 2022 statement; Gaston Besanson (Universidad Torcuato Di Tella, Buenos Aires) co-authored all the 2026 AI Act products; the data-centre brief has a Spanish edition; the UN panel response asks for Global South inclusion.

## 3. Five "we said X, and it happened / it did not" stories
1. GPAI Code of Practice (it happened, mostly). First draft response, 27 Nov 2024: 12 recommendations. ACM's second response, 15 Jan 2025: "eight (8) out of twelve (12) initial recommendations ... are integrated in the main text of the Second Draft" (modalities beyond text and image, model metadata templates, expert-led evaluation, rigour parameters, alignment with UK and US AI Safety Institutes, standards bodies, capital-type incident consequences). Not taken: provider vs deployer scope, risk-tier superset, AI-for-R&D as systemic risk, "release" vs "deployment". Final Code published July 2025. Caveat: the 8/12 figure is ACM's own claim; whether each survived into the final Code is UNVERIFIED. `products/second-general-purpose-ai-code-of-practice-response.md`
2. UK AI framework (it happened, 3 of 4). Sept 2022, principal author: four asks. June 2023: "the latter three of these four suggestions were accepted and are reflected in the present White Paper" (international compatibility, defined principles, transparent process). Caveat: ACM's own claim. `products/uk-ai-regulatory-framework-comments.md`
3. Environment in AI rules (it did not, then it became a workstream). The one UK ask not taken up (2022), repeated with water and mining (2023), became two full ACM policy briefs in 2025 (AI Act inference energy and data centres). The AI Act still has no inference-energy duty as far as the local sources show (UNVERIFIED for the final Code). `products/climate-disclosure-statement.md`
4. DSA researcher access (it happened, broadly). 2021: do not exclude qualified "vetted researchers"; 2023 and 2024: procedures, open data, architecture access. Art 40 kept vetted-researcher access and the delegated act and data access portal were adopted in 2025 (date UNVERIFIED). Which specific ACM points made it in: UNVERIFIED.
5. Statistical methods and the AI definition (it did not). Dec 2024: do not exclude "statistical methods" because risk follows use. The Commission's Feb 2025 definition guidelines kept carve-outs for simple prediction and basic statistical methods (UNVERIFIED wording). A good honest example that not every ask lands, and of why definitions matter.
Alternative fifth story: "operational divergence" (2021) and the final AI Act Art 15(4) on systems that "continue to learn" after market placement; similar substance, causal link UNVERIFIED.

## 4. Adoption figures
On stage, use the documented figures: 8 of 12 recommendations integrated in the second GPAI Code draft, and 3 of 4 asks reflected in the UK White Paper (both ACM's own statements).

## 5. Page vs local files
- Live page and `PolicyRecordData.ts` list 30 authored products (plus 5 contributions = 35 records). The page claims "30+" products and "11/11" instruments.
- 24 local text files. 22 of them are in the 30-record list. 2 local files are NOT in the live list: `digital-services-act-data-access-comments.md` (May 2023) and `targeted-consultation-on-internet-governance.md` (Jan 2025).
- 8 records with no local text: Regulation 2024/1689 proceedings consultation (Apr 2026), Article 50 guidelines response (Jun 2026), Calibrating oversight of agentic frontier models (Apr 2026), Frontier AI and European values (Aug 2026), Reflections on prEN 18282 (Jul 2026 per the document), High-risk classification guidelines response (Jun 2026), Data-centre statement Spanish edition, UN CSTD WGDG synthesis note (Mar 2026, co-facilitator). The first six were read from OCR of page renders and have product files; the Spanish edition is a translation; the WGDG note (14 pages, an UNCTAD document) was not reviewed.
- So the full authored universe is 32 items (30 listed + 2 unlisted), and all 13 mandates match between local and live.

## 6. Record notes
Kept in private notes, not in this repo.

## 7. Gaps: what the record does not cover
- GDPR: no direct product. GDPR appears only as a floor (AI Act 2021 Art 52 "must not diminish" GDPR) and in UK adequacy answers (2020).
- DMA: nothing. No product on gatekeepers, interoperability obligations or AI assistants as core platform services.
- DFA and consumer law: nothing on the Digital Fairness Act, dark patterns, personalised pricing or agentic commerce as such. The closest material: manipulation and addictive design under AI Act Art 5 (2024), e-commerce AI disclosure (2023), cognitive sovereignty and hypernudging (2026), agent approval gates (2026). The talk's DFA angle must come from outside this record (public sources only; Zalando-internal DFA material is not for this talk).
- DSA applied to AI assistants: the DSA work is about researcher access to platforms, not about designating chatbots or AI search.
- Liability: the AI Liability Directive (withdrawn 2025) and the revised Product Liability Directive are not covered (the 2020 answers left liability questions at "No opinion").
- Copyright and training data: only the GenAI "Ownership" principle and the opt-out principle; no product on the GPAI Copyright chapter.
- Uruguay or LATAM national strategy: no product. The only LATAM elements are co-authors and the 2026 ACM LATAM committee mandate.
- US federal policy: only via the joint US/Europe statements.

## 8. Blocked, needs a manual read
acm.org returns a Cloudflare 403 to automated fetches (tested with curl on 2026-12-10). The z-browser fallback was not attempted on the orchestrator's instruction to list blocked pages instead.
- https://www.acm.org/public-policy/europe-tpc/calibrating-oversight-agentic-frontier-models-04272026 (read via OCR instead)
- https://www.acm.org/public-policy/europe-tpc/etpc-response-targeted-ec-consultation (OCR, first 3 of 5 pages reviewed)
- https://www.acm.org/public-policy/europe-tpc/response-consultation-article-50-ai-act-06022026 (OCR, skimmed)
- https://www.acm.org/public-policy/europe-tpc/consultation-on-regulation-on-eu-ai-act-eu-2024-1689-04082026 (OCR, skimmed)
- https://www.acm.org/public-policy/europe-tpc/reflections-draft-pren-18282 (OCR, skimmed)
- https://www.acm.org/binaries/content/assets/public-policy/europe-tpc/frontier-ai-and-european-values_eurtpc_826.docx.pdf (OCR, read)
- https://www.acm.org/public-policy/europe-tpc/acm-data-center-final-spanish (not read)
- https://unctad.org/system/files/information-document/cstd-wgdg-synthesis-note-track-1_en.pdf (not attempted; the WGDG co-facilitation is a good LATAM/UN hook and deserves a read)
Also not verified online: the final GPAI Code text, the Feb 2025 AI definition guidelines, DSA delegated act adoption date, Digital Omnibus final status, UN Scientific Panel resolution details.

## 9. Open questions for Alejandro
1. Role and adoption questions: see private notes.
2. ACM LATAM AI Policy Committee: when founded, who is on it, is it active, and can Uruguayan researchers join? This is the most useful "how to get involved" fact for this audience.
3. Are you comfortable presenting the Jan 2026 (strict on "narrow") and Jun 2026 (exemptions for sub-components and data infrastructure) positions together? Someone may see a tension.
4. Do you want to cite the Claude Mythos / AISI figures from the April 2026 paper on stage? The paper itself flags vendor claims may involve "marketing efforts".
5. Any follow-up after the climate briefs (did the final Code or the AI Office ask for inference energy)?
6. Is there any ACM or Institute product on DMA, DFA or consumer protection in the pipeline, so the talk can say "this is where we are going next"?
