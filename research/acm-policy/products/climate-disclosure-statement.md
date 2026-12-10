# Climate disclosure statement: Policy brief on the EU AI Act for true environmental accountability (2 Jun 2025)

Source: `~/Programming/ethical/ethical/src/content/policy-products/climate-disclosure-statement.md`. Original: https://www.acm.org/binaries/content/assets/public-policy/europe-tpc/acm_climate_disclosure_final.pdf

## Instrument and process
- Not a consultation response: an ACM Europe TPC policy brief on the AI Act (Regulation (EU) 2024/1689) and its implementation (Code of Practice). Dated 2 June 2025, says it was provided "on the 16th of May".

## Alejandro's role
Contributor. Author line: "Lead authors: Philipp Hacker, Nicolas Alder, Kai Ebert, Ralf Herbrich. Contributors: Bran Knowles, Lynn Kaack, Alejandro Saucedo".

## Key recommendations (5 primary as numbered in the text, plus secondary)
1. Inference energy transparency: extend Annex IV (high-risk) and Annexes XI, XII (GPAI) to inference-phase energy "on standardized benchmarks"; disclose AI hardware data (GPU hours, PDU rack data) and data-centre PUE. Interim: read Annex XI(2)(a) and XII(1)(d) to cover inference hardware.
2. Indirect GHG emissions: include them (e.g. AI used "for fossil fuel exploration"); supply-chain accountability; SME thresholds.
3. Water: AI-related water estimates in Annexes IV and XI; SME simplifications.
4. Remove the open-source exemption for climate disclosures (Art 53(2)) above a size or risk threshold ("e.g., 10^23 FLOPs ... or more than 1 Mio. users"); "The public availability of model weights should not exempt developers from disclosing environmental metrics."
5. Standard methodology: measure at "the cumulative server level with PDUs", factor PUE, real metering over estimates; task-specific inference energy benchmarks (cites Hugging Face AI Energy Score).
6. Public registry for climate metrics under open data principles (the executive summary lists this as a primary gap).
Secondary: sustainability impact assessments in Arts 9 and 55; time-of-use constraints for training/inference at peak hours; require funding new renewable capacity; market-based "AI energy budgets" like the EU ETS.

## Sharpest insights
- "The AI Act, hence, turns a blind eye to the largest source of direct energy consumption - the everyday use of the model by millions of customers." Inference, not training, dominates at scale.
- "Sunlight is often the best disinfectant": disclosure as the first lever.
- Open-weight is not a reason to skip energy disclosure: shows the record is not blanket pro-open-source exemption (also seen in the CRA comments).

## What happened next
- The final GPAI Code of Practice (Jul 2025) Transparency chapter's Model Documentation Form includes energy consumption fields (training, and inference-related information). UNVERIFIED in this session whether inference energy is mandatory there. The Digital Omnibus (Nov 2025) did not, to my knowledge, add inference energy duties (UNVERIFIED). The AI Act Art 112 review includes energy-efficient standardisation deliverables (UNVERIFIED).

## Connection to the talk
- Directly relevant to the JUCC workshop topic "limits on data centres". Uruguay has a very high renewable share of electricity and data-centre investment debates (e.g. the reported Google data centre project near Montevideo and water concerns; UNVERIFIED, check landscape track).
- Agents multiply inference calls: an agentic commerce flow can run many model calls per purchase, which makes inference energy the relevant metric (my synthesis).
