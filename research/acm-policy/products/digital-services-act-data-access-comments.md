# DSA data-access call for evidence comments (23 May 2023)

Source: `~/Programming/ethical/ethical/src/content/policy-products/digital-services-act-data-access-comments.md`. Original: https://www.acm.org/binaries/content/assets/public-policy/acm-europe-tpc-dsa-comments.pdf

Note: this product is in the local content folder but NOT in `PolicyRecordData.ts` (the live reading-room list). See the gap list in `../REPORT.md`.

## Instrument and process
- Instrument: Commission call for evidence on the "Delegated Regulation on data access provided for in the Digital Services Act" (Art 40 DSA, Regulation (EU) 2022/2065), opened 25 April 2023.
- Submission dated 23 May 2023, answering selected questions of the questionnaire.

## Alejandro's role
No author line in the text. The 2024 follow-up lists Alejandro among its six authors and says two of its points "reiterate" this submission (footnotes 17, 18 of the 2024 text), which suggests continuity of authorship. Exact role UNVERIFIED; ask Alejandro.

## Key recommendations
1. Q1a: data, metadata and governance documentation are not enough; consider "processing architecture and algorithmic components"; "looking only at end-to-end inputs/outputs of these complex large-scale systems may not be enough"; consider "intra-system processing steps, including potentially intra-system APIs".
2. Q2a: vetting should "prioritise the security, privacy and protection of the data"; applicants certify they can meet requirements.
3. Q2b: for consistency across Digital Services Coordinators, use a standardised submission format like the UK GDS Digital Services Framework.
4. Q3a: follow Open Data best practices for access interfaces.
5. Q3b: "create and fund an open consortium" to disseminate best practices for identifying systemic risks of VLOPs/VLOSEs.
6. Q3c: a common, precise language (data dictionary / glossary) is helpful; run a call for proposals to devise it.

## Sharpest insights
- Recommender and search systems are pipelines of many models and components (cites Facebook search, Alibaba, TikTok Monolith papers). Auditing only inputs and outputs misses where harm arises.
- The Twitter open-sourced recommender example: the "hard-coded logic" capturing political leanings "would not have been possible to explicitly identify ... by looking only at the code itself". A strong argument for access to systems, not just data.

## What happened next
- The Commission adopted the Delegated Regulation on data access under Art 40 DSA on 2 July 2025, with the DSA data access portal. UNVERIFIED in this session (date from memory). Whether the "architecture and components" ask was taken up: UNVERIFIED; the 2024 follow-up repeated it, implying the draft had not fully covered it.

## Connection to the talk
- Directly transferable to AI assistants: an LLM assistant is a compound system (model, retrieval, tools, ranking). Auditing it from outputs alone repeats the 2023 problem. This is a strong bridge to "DSA applied to AI assistants".
