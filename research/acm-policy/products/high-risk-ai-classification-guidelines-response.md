# High-risk AI classification guidelines response (Jun 2026)

Source: OCR (tesseract) of the page renders in `~/Programming/ethical/ethical/public/images/policy-record/pages/16-etpc-response-targeted-ec-consultation/` (5 pages). Not in the local content folder. Original: https://www.acm.org/public-policy/europe-tpc/etpc-response-targeted-ec-consultation (Blocked for automated fetch on 2026-12-10).

## Instrument and process
- Targeted consultation on the Commission's draft Guidelines on the Classification of High-Risk AI Systems (Art 6(5) AI Act), draft "published on May 19, 2026". Submission June 2026.

## Alejandro's role
Co-author. Byline: "Authors: Gaston Besanson, Paolo Giudici, Francisco Medeiros, Ahmed Nagy, Alejandro Saucedo, and Neil Yorke-Smith. Reviewer: Gerhard Schimpf. Editor: Tom Romanoff".

## Key recommendations
1. End-to-end assessment vs modular architectures: under the draft, "a benign, narrowly scoped sub-component inherits the high-risk classification of the broader workflow simply by being part of the topology", which pushes firms to "risk-heavy monoliths rather than modular, auditable microservices". Proposed "Bounded Sub-Component Exemption": obligations apply to "the primary orchestrating system or the final-mile decision node"; sub-components that lack decision authority, are deterministic and operate within orchestrator guardrails do not inherit high-risk status, "provided overall system accountability is maintained by the provider of the orchestrating system".
2. Annex I and MLOps: define "substantial modification" so routine governed retraining, minor weight updates and "data hydration cycles" do not trigger new conformity assessment if purpose is unchanged and they stay "within the mathematical safety and performance envelope established during the initial conformity assessment" (Annex I deadline 2 Aug 2028 per the draft).
3. Annex III and Art 6(3): separate "Decision Recommendation" from "Upstream Data Structuring"; data quality, entity resolution, semantic mapping should qualify as "narrow procedural tasks" when they present factual data without qualitative assessment.
(Further pages not reviewed in detail; UNVERIFIED for remaining recommendations.)

## Sharpest insights
- Orchestrator-level accountability for multi-agent and modular systems: who is responsible is the node that decides.
- Continuous MLOps vs one-off conformity: the 2021 "operational divergence" problem, now with a concrete fix (a safety envelope).
- Tension worth noting: in Jan 2026 the record argued "narrowness is maintained rather than merely declared" (stricter on exemptions); here it argues for broader exemptions for data infrastructure and sub-components. Both rest on the same idea (risk follows decision and use, not technique), but Alejandro should be ready for the question.

## What happened next
- UNVERIFIED whether the final high-risk guidelines (expected 2026) adopted these points.

## Connection to the talk
- Orchestrator vs sub-component maps directly onto agentic commerce (orchestrating assistant, tool calls, merchant APIs).
