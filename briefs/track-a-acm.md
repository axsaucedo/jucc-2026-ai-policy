# Track A: Alejandro's policy record, reviewed thoroughly

Goal: a complete, insight-rich review of every policy product on https://ethical.institute/policy/ (all of which Alejandro contributed to), so the talk can be built from his own record.

Sources:
- Full text of 24 products: `~/Programming/ethical/ethical/src/content/policy-products/*.md` (frontmatter has title, date, track, href to the original PDF). Read every one in full.
- The page itself: `~/Programming/ethical/ethical/src/pages/policy.mdx`, plus `src/components/PolicyRecordData.ts`, `PolicyMandates.astro`, `PolicySection.astro` (mandates, achievements, adopted recommendations, which products are listed). Also check the live page https://ethical.institute/policy/ for anything not in the local files (the page claims 30+ products and 13 mandates; reconcile with the 24 files and list the gap).
- Where a product's frontmatter href points to acm.org or elsewhere, you do not need to refetch it unless the local text looks truncated.

Write to `research/acm-policy/`:
1. `products/<slug>.md`, one per product: instrument and process (who consulted, when), Alejandro's role (principal author, contributor; quote the author line), the key recommendations (numbered, close to verbatim, with article references), the 2 to 4 sharpest insights or quotable lines, what later happened to the instrument and whether the recommendation was taken up (only with a source; the page's "20+ adopted" claim: find which ones, e.g. GPAI Code of Practice and UK framework), and how it connects to the talk angle (Europe's direction, agents, assistants, data, Uruguay/LATAM relevance).
2. `timeline.md`: chronological table 2020 to 2026: date, instrument, product, one-line core ask.
3. `themes.md`: cross-cutting threads across the whole record, each with the products that carry it and a short quote. Expected candidates (confirm, reject, add): technical definitions (what counts as AI, agent, high-risk); proportionality and burden on SMEs and open source; data access and portability (Data Act, DSA researcher data access); risk-based regulation and its limits; general-purpose AI and systemic risk; evidence, standards and testing; sustainability and energy; international interoperability (EU, UK, US, UN, LATAM). Note where his views evolved over time.
4. `mandates.md`: every mandate and role listed (EC, UN, ACM, IEEE, ISO/IEC, OWASP etc.) with dates.
5. `REPORT.md`: index, then the 10 most talk-worthy insights from the record, the 5 strongest "we said X, and it happened / it did not" stories, gaps (what the record does not cover, e.g. DMA, DFA, GDPR directly), and open questions for Alejandro.
