# Comments on the proposed AI Act (5 Aug 2021)

Source: `~/Programming/ethical/ethical/src/content/policy-products/comments-on-the-proposed-ai-act.md` (local full text). Original: https://www.acm.org/binaries/content/assets/public-policy/europe-tpc-comments-ai-consultation.pdf

## Instrument and process
- Instrument: European Commission proposal for the AI Act, COM(2021) 206, document 2021/0106 (COD), released 21 April 2021.
- Process: Commission "feedback" call (Have Your Say) on the adopted proposal; ACM Europe TPC submission dated 5 August 2021.

## Alejandro's role
Principal co-author. Author line: "The principal authors of this document for ACM's Europe Technology Policy Committee are: Alejandro Saucedo, Engineering Director at Seldon Technologies and Chief Scientist at Institute for Ethical AI & Machine Learning; and Chris Hankin, ... Imperial College, London." Contributors include Dame Wendy Hall, Oliver Grau, Andrew McGettrick, Enrico Nardelli, Gerhard Schimpf, Gurkan Solmaz, Julie Williamson.

## Key recommendations (close to verbatim)
1. General: support for "harmonised rules ... following a proportionate risk-based approach".
2. Arts 6 and 7 (and Annexes II, III): the high-risk definition "may not be fully future-proof in that it may not permit a would-be AI developer to assess whether a given new system would fall within the definition"; supplement with "a more precise definition of the intended risk hierarchy".
3. The proposal "incorporates technical computer science and mathematical terms without formally defining them", which "may lead to counterproductive ambiguity".
4. Art 10: "relevant, representative, free of errors and complete" datasets: these concepts "should be defined further".
5. Art 15: import concepts and methods from the discipline of Safety Assurance (ISO 26262, ISO/DIS 21448); define "robustness" and "accuracy" rather than leave them "to self-definition by system providers" (e.g. ISA/IEC 62443).
6. Art 15: regulate systems that keep learning after approval; "directly address mechanisms for detecting and remedying such 'operational divergence'"; updates must be approved as rigorously as the initial system, with expedited but rigorous processes for urgent security fixes.
7. Art 40: add "horizontal" standards across AI ("AI algorithms", "controller software", "training data") next to vertical sector standards.
8. Art 52: final text must not diminish GDPR protections; constrain "continuous data collection in public contexts"; prohibit non-consensual facial recognition, storage of facial images and retention of incidental personal data.
9. Art 53: sandboxes should let participants ensure systems under "regulatory trial" do not change in undesirable ways.
10. Art 59: address the AI skills gap and lack of diversity; draw on Informatics for All (I4All) for a universal informatics curriculum.
11. Art 69: codes of conduct should draw on the ACM Code of Ethics and the joint transparency statement and "When Computers Decide".

## Sharpest insights / quotable lines
- The developer-side test: a good definition is one where "a would-be AI developer [can] assess whether a given new system would fall within the definition". This is the seed of a thread that runs to the 2024 definition guidelines and the 2026 high-risk guidelines.
- "Operational divergence": in 2021, before LLMs, the committee already flagged that systems that change after approval (today: model updates, fine-tunes, agents with memory) break a one-off conformity model.
- Passengers in automated vehicles "should by law own that data and retain control over its use and retention" (footnote 8): a data-ownership stance that anticipates the Data Act.

## What happened next
- The AI Act was adopted as Regulation (EU) 2024/1689 (OJ 12 Jul 2024). Art 6(3) filter and Art 7 amendment powers plus Commission guidelines on high-risk classification (Art 6(5)) address the "risk hierarchy" ask in part. UNVERIFIED as a direct uptake of this submission; no source links the change to ACM.
- Art 15 in the final Act requires accuracy, robustness and cybersecurity "throughout their lifecycle" and addresses systems that "continue to learn after being placed on the market" (feedback loops, Art 15(4)). This matches recommendation 6 in substance. UNVERIFIED as causal.
- The final Act includes real-time remote biometric identification limits in Art 5 and AI literacy in Art 4. Causation UNVERIFIED.

## Connection to the talk
- Origin point of the "technical definitions" thread that the 2024 guidelines and 2026 Omnibus responses carry.
- "Operational divergence" is the earliest form of today's problem with agents that change behaviour at runtime.
- Skills and education ask (Art 59) is directly relevant to a university audience in Montevideo.
