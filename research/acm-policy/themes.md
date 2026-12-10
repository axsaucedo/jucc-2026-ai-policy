# Cross-cutting themes in the record

All quotes are from the product files in `products/` (which cite their sources). "Evolution" notes are my synthesis.

Index
1. Technical definitions (confirmed, the strongest thread)
2. Risk follows use and the whole system, not the technique (added)
3. Systems that change after approval: from "operational divergence" to continuous assurance (added)
4. Proportionality, SMEs and open source (confirmed, with nuance)
5. Data access, metadata and portability (confirmed)
6. Risk-based regulation and its limits (confirmed)
7. General-purpose AI, frontier models and systemic risk (confirmed)
8. Evidence, standards, testing and measurability (confirmed)
9. Sustainability and energy (confirmed)
10. International interoperability and the Global South (confirmed)
11. Human oversight, manipulation and agents (added)
12. Skills and informatics education (added)

## 1. Technical definitions
Products: AI Act 2021, Digital Principles 2021, UK framework 2022, TTC taxonomy 2023, GPAI Code 2024/25, definition guidelines 2024, Omnibus 2026.
- 2021: the proposal "incorporates technical computer science and mathematical terms without formally defining them"; high-risk must let "a would-be AI developer assess whether a given new system would fall within the definition".
- 2021: replace "algorithmic systems" with "digital systems".
- 2022: define "fairness", "explainable", "transparent", "risk".
- 2023: autonomy as "a set of behavioural capabilities ... self-directed behaviour (with the human's proxy for decisions) within contextual tolerance".
- 2024: "release the model" not "deployment".
- 2026: "narrow" needs guardrails, runtime monitoring and re-validation.
Evolution: from asking for definitions (2021) to proposing operational tests for them (2026).

## 2. Risk follows use and the whole system
Products: White Paper 2020, joint statement 2022, definition guidelines 2024, GPAI 2024/25, high-risk 2026.
- 2022: bodies "responsible for entire systems as deployed in their specific contexts, not just for the individual parts".
- 2024: "classification ... should be based on risk introduced from the use of models, as opposed to the technical nature of the models themselves"; "the AI system, AI model and AI use-case are interconnected".
- 2026: obligations at "the primary orchestrating system or the final-mile decision node", with "overall system accountability" kept.
Tension to be ready for: Jan 2026 is strict on "narrow" exemptions; Jun 2026 asks for broader exemptions for data infrastructure and bounded sub-components. Both follow from "risk sits where the decision is made", but they can be read as pulling in opposite directions.

## 3. Systems that change after approval
Products: AI Act 2021, joint statement 2022, Omnibus 2026, agentic oversight 2026, high-risk 2026, prEN 18282.
- 2021: "operational divergence" in "self-modifying AI systems"; updates approved as rigorously as the original.
- 2022: maintainability; drift as inputs change.
- 2026: "the limits of static, documentation-first compliance"; "Risk-Triggered Continuous Technical Assurance"; MLOps retraining within a "safety and performance envelope".
Evolution: the same idea grows from a footnote about self-learning cars to the core of the agentic oversight proposal.

## 4. Proportionality, SMEs and open source
Products: White Paper 2020 (high-risk ventures), Digital Principles 2021, Data Act 2022, UK 2023, Omnibus 2026, climate 2025, CRA, Frontier AI 2026.
- Pro-proportionality: Data Act requirements should not "unnecessarily add to the complexity and cost"; Omnibus SME relief, but "simplification applies to administrative format and reporting frequency, not to the underlying technical records".
- Open source, not a blanket exemption: CRA (OSS exclusion could let vendors "circumvent" duties); climate brief ("The public availability of model weights should not exempt developers from disclosing environmental metrics"); Frontier AI 2026 ("rather than treating openness as uniformly safe or uniformly dangerous"); UK 2023 asks for guidance on open models.
Evolution: consistent "proportionate but auditable"; open-source stance moves from asking for guidance (2023) to a tiered, case-by-case position (2026).

## 5. Data access, metadata and portability
Products: UK NDS 2020, DSA 2021, Data Act 2022, DSA 2023, DSA 2024, UK 2023.
- Metadata: NDS 2020 standards for "metadata compatibility"; Data Act 2022 "expanded to encompass metadata".
- Portability: "the simple technical difficulty of such inter-provider transfers is the primary obstacle"; standard formats, protocols, data models.
- Researcher access: DSA 2021 "vetted researchers" must not be excluded; 2023 access to "processing architecture and algorithmic components"; 2024 "Data Readiness Levels".
Gap: no product directly on GDPR.

## 6. Risk-based regulation and its limits
Products: White Paper 2020, AI Act 2021, GenAI 2023, GPAI 2024/25, UK 2023.
- Supportive of a "proportionate risk-based approach" (2021); GenAI principles suggest "a hierarchy of risk levels".
- Limits: risk tiers need "frequency (likelihood) and ... severity" (GPAI 2025); "reasonably likely" must be defined (2024); 2020 asks for an upfront check on all systems, not just listed high-risk ones.

## 7. General-purpose AI, frontier and systemic risk
Products: GenAI 2023, UK 2023 (compute as a tool: "SOMEWHAT AGREE"), GPAI 2024/25, Omnibus 2026, agentic oversight 2026, Frontier AI 2026.
- 2024: do not treat AI-for-AI-R&D or "long horizon planning" as dangerous per se.
- 2026: capability-triggered telemetry for frontier agents, citing AISI and Mythos.
Evolution: clear shift from skepticism about vague capability-based risk (2024) to accepting capability thresholds, if benchmarked and independent (2026). A good honest story: the evidence changed.

## 8. Evidence, standards, testing and measurability
Products: almost all.
- 2021 safety assurance and horizontal standards; 2024 evaluations "measurable, reproducible and auditable"; 2025 incident register; 2026 disclosed watermark accuracy, confidence intervals, kill switches, "hours, not days" incident reporting; prEN 18282 supply-chain register.

## 9. Sustainability and energy
Products: Digital Principles 2021, UK NDS 2020, Data Act 2022, joint statement 2022, UK 2022/23, GenAI 2023, climate and data-centre 2025, Frontier AI 2026.
- 2020 "clear carbon targets for the ICT sector"; 2021 "respect" requires measured footprints; 2023 water and mining; 2025 inference energy ("turns a blind eye to the largest source of direct energy consumption"), PUE targets, 300 kW threshold.
Evolution: the one recommendation the UK did not take up (2022) became a dedicated 2025 workstream.

## 10. International interoperability and the Global South
Products: UK 2022/23, TTC 2023, G7 2023, UN panel 2025, Internet governance 2025, Frontier AI 2026.
- "AI regulation must be compatible internationally"; adopt OECD definition; align with EU risk pyramid; Global Dialogue should include "Global South representatives" and "capacity-building for developing nations".
LATAM: Omnibus, high-risk, Art 50 and agentic products are co-authored with Gaston Besanson (Universidad Torcuato Di Tella, Buenos Aires); the mandates list an ACM LATAM AI Policy Committee (2026).

## 11. Human oversight, manipulation and agents
Products: White Paper 2020, Digital Principles 2021, joint statement 2022, TTC 2023, definition guidelines 2024, agentic oversight 2026, Frontier AI 2026, prEN 18282.
- 2020 "how much of our freedom we want to transfer to ADM"; 2021 human-in-the-loop touchpoints; 2023 agent as "proxy"; 2024 addictive design and manipulation of minors; 2026 "Human oversight is not meaningful when a nominal reviewer is expected simply to endorse a fluent, single-answer output", "approval gates ... before irreversible high-risk actions by agentic systems", "least-privilege access ... tool-call logging, human approval for high-impact actions, and rollback".
This is the thread that carries the talk's agentic commerce angle; note the record does not mention commerce or consumer law directly.

## 12. Skills and informatics education
Products: AI Act 2021 (Art 59, I4All), Digital Principles 2021 ("as essential a discipline as Mathematics"), UK 2023, CRA (assessor shortage), Frontier AI 2026 (automation bias and deskilling).
