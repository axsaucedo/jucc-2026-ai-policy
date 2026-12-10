# Guidelines on the definition of an AI system and prohibited practices (Dec 2024)

Source: `~/Programming/ethical/ethical/src/content/policy-products/guidelines-on-the-definition-of-an-ai-system-and-prohibited-practices.md` (mostly the Commission's survey text; ACM answers are short). Original: https://www.acm.org/binaries/content/assets/public-policy/acm-consultation-submission-2024---guidelines-on-the-application-of-the-definition-of-an-ai-system.pdf

## Instrument and process
- Instrument: Commission targeted stakeholder consultation (launched 13 Nov 2024) feeding the Art 96(1) guidelines on the AI system definition (Art 3(1)) and prohibited practices (Art 5), which applied from 2 Feb 2025.
- Submission dated December 2024, survey format.

## Alejandro's role
No author line in the text. The answers cross-reference "EU AI Code of Practice - ACM Recommendation #1/#2" via a Google Drive link, i.e. the same team as the GPAI Code responses. UNVERIFIED lead authorship; ask Alejandro.

## Key recommendations
1. Definition (Q1): disambiguate "what component from internal elements of the system would result in categorisation of an AI system"; non-AI software can fall in the definition (e.g. "traditional automated refactoring systems" such as OpenRewrite, "automated security vulnerability scanning systems"); revise with tangible in-scope and out-of-scope examples.
2. Simple software (Q2): "reconsider the current exception for 'statistical methods'". "The classification of these AI Systems should be based on risk introduced from the use of models, as opposed to the technical nature of the models themselves." Example: credit scoring with logistic regression, ensembles, "or even on ensembles of ensembles of logistic regression models. It is not clear ... what is the limit of complexity for which the approach stops being 'statistical methods'".
3. Art 5(1)(a) manipulation and 5(1)(b) vulnerabilities: define "reasonably likely"; add risk probability classes (high, medium, low), referencing GPAI Code rec 2; make explicit that "the AI system, AI model and AI use-case are interconnected" and risks depend on that relationship (GPAI rec 1).
4. Examples given as fulfilling the manipulation ban: foreign disinformation using LLM-powered human-like bots; deep-fakes for commercial exploitation without permission (Tom Hanks dental plan deep-fake as an unclear case).
5. Vulnerabilities examples: discriminatory hiring tools; ML in social networks for young people sustaining "addictive, self-harming behaviours"; addictive gambling targeting minors or people with disabilities; a social network reportedly promoting eating-disorder pages to teens.
6. Art 5(1)(d) crime prediction: "support human assessment" is unclear; "this 'support' must not have the character of decisions"; require the system "to always report the statistical chance of errors in each result". Example: private facial recognition tracking in public spaces.
7. For every prohibition: give real-world in-scope and out-of-scope examples.

## Sharpest insights
- Risk follows use, not technique: logistic regression in credit scoring is as consequential as a deep net. This is the opposite of a "definition by technology" approach and runs straight to the 2026 Omnibus "narrow" argument and the high-risk guidelines response.
- Addictive design and manipulation of minors via recommender systems, framed under the AI Act: the same harms the DFA now targets in consumer law (dark patterns, addictive design). Strong bridge to the DFA (my synthesis).
- "Support" that functions as a decision is a decision.

## What happened next
- Commission published Guidelines on prohibited AI practices (4 Feb 2025) and Guidelines on the definition of an AI system (6 Feb 2025). Source: general knowledge; UNVERIFIED in this session. The definition guidelines did keep an exclusion for systems used for "mathematical optimisation" and basic data processing and treated simple prediction methods (e.g. "basic statistical" approaches) as out of scope in certain cases (UNVERIFIED wording), which suggests ACM's ask on statistical methods was not taken up. Check against the guidelines text.

## Connection to the talk
- Definitions are where technologists add most value: this product is the clearest example of an engineer's critique of a legal definition.
- Manipulation and vulnerability prohibitions overlap with the DFA's dark patterns, addictive design and personalisation concerns, and with agents that persuade on behalf of sellers.
