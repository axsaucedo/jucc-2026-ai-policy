# Digital Omnibus on AI regulation (Jan 2026)

Source: `~/Programming/ethical/ethical/src/content/policy-products/digital-omnibus-on-ai-regulation.md`. Original: https://www.acm.org/binaries/content/assets/public-policy/europe-tpc/acm-consultation-submission-2026---digital-omnibus-on-ai-regulation-proposal.pdf

## Instrument and process
- Instrument: the Commission's "Digital Omnibus on AI" proposal (COM(2025) 836, 19 Nov 2025; UNVERIFIED number), amending the AI Act to simplify it, delay high-risk obligations and adjust SME, bias-data, real-world-testing and transparency provisions.
- Submission dated January 2026. Note: the text says the call for evidence was "launched on 13 November 2024", which is a copy-over error from the 2024 GPAI response; the Omnibus was proposed in November 2025.

## Alejandro's role
Co-author, listed in the byline: Gaston Besanson (Universidad Torcuato Di Tella), Maciej Zuziak (National Research Council of Italy), Francisco Mederios (F.M. Consult), Tom Romanoff (ACM), "Alejandro Saucedo, The Institute for Ethical AI & Machine Learning". Note a LATAM co-author (Di Tella is in Buenos Aires).

## Key recommendations (eight articles)
1. Art 4a(1)(a), bias detection with sensitive data: the clause creates "an implicit hierarchy" favouring synthetic data that "ignores the lack of statistical independence". "If the source model encodes intersectional biases, the synthetic data inherits them" and may "mask the biases by smoothing statistical anomalies". Replace with a risk-proportionate standard: "Providers shall justify the categories of data processed based on the specific bias risks identified".
2. Art 4a(1)(b), privacy-utility: with differential privacy, "as epsilon values decrease ... statistical power to detect fine-grained bias degrades predictably. This is not an implementation gap; it is a mathematical property." Require documenting the trade-off with acceptable confidence intervals.
3. Art 6(4), "narrow or procedural tasks" exemption: "a large language model deployed for 'narrow' invoice processing retains latent capabilities far beyond that task." Require (1) technical guardrails limiting output space, (2) runtime monitoring for out-of-distribution inputs, (3) periodic re-validation; "narrowness is maintained rather than merely declared."
4. Art 11(1), simplified technical documentation for SMEs: simplification must apply "to administrative format and reporting frequency, not to the underlying technical records"; "Certain artifacts are irreducible for a meaningful audit."
5. Art 50(7), code of practice on marking and detection: providers should disclose (a) watermark type, (b) robustness against removal attacks, (c) test metrics (accuracy, sensitivity, specificity), (d) information needed for detection; allow confidentiality where disclosure aids attackers; a minimum standardised content across the EU; AI Office checks comparability.
6. Art 56(6), codes of practice: a unified, standardised reporting format with verifiable metrics and confidence intervals so systemic risks can be quantified and compared.
7. Arts 60, 60a, real-world testing: mandate (1) "deterministic override mechanisms (hardware kill switches)", (2) drift monitoring with abort thresholds, (3) incident reporting "measured in hours, not days".
8. Art 63(1), SME quality management: define the minimal set of requirements, since "simplified manner" is undefined.
9. Art 111(4), watermarking by Feb 2027: "Current watermarking techniques for text are not robust against basic adversarial operations"; "The timeline creates a compliance requirement that engineers cannot meet in practice". Replace with a provenance standard (machine-readable metadata, disclosed detection accuracy and false positive/negative rates); detectability targets as "aspirational benchmarks to be reviewed in 2027".

## Sharpest insights / quotable lines
- "Narrowness is maintained rather than merely declared." The single best line in the record for agents: an LLM-based system is general by default, so a narrow purpose is an operational property you have to keep proving.
- "This is not an implementation gap; it is a mathematical property." Policy cannot ask for maximum privacy and maximum bias detection at once.
- Simplify the paperwork, not the evidence: SME relief without losing auditability.
- Watermark mandates outrun the science; ask for disclosed accuracy instead.

## What happened next
- The Digital Omnibus on AI went through Council and Parliament in 2026; a political agreement and adoption were reported in 2026, including delays of high-risk obligations (to Dec 2027 for Annex III and Aug 2028 for Annex I systems, per the proposal). Final status and which ACM points were reflected: UNVERIFIED in this session; cross-check with the landscape track (`research/landscape/`).
- Follow-on ACM products in 2026 not in the local files: "Calibrating oversight of agentic frontier models" (Apr 2026), Article 50 transparency guidelines response (Jun 2026), High-risk classification guidelines response (Jun 2026). See REPORT.md gap list.

## Connection to the talk
- The most current product in the local record and the most directly about "where Europe is going": simplification vs auditability.
- The "narrow" LLM argument is the bridge to agents: agentic systems are the extreme case of latent capability beyond declared purpose.
- LATAM co-authorship (Di Tella) is a hook for the Uruguayan audience: the ACM process is open to contributors from the region.
