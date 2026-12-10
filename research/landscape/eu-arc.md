# The EU digital rulebook as one story (status 10 Dec 2026)

Track C, file 1. Every line is either sourced (URL plus read date, or local file) or marked UNVERIFIED. "Read 2026-12-10" means the page or a search result quoting it was read today. Lines marked "settled reference" are long-established facts (Official Journal dates) not re-read today; they are safe but you may want the EUR-Lex link on the slide.

Local sources used (public parts only): `~/Programming/dfa-fashion-brussels/kb/repo/wiki/topics/dfa-overview.md`, `.../wiki/topics/ai-agents-art-26-27.md`, `.../dfa/dfa-proposal-text.md`, `~/Programming/dfa-fashion-brussels/kb/web-check.md` (29 Nov 2026). Zalando positions in those files are internal, do not use; nothing from them is copied here.

## Index

- 1. GDPR: the data layer and the Brussels effect
- 2. Data Governance Act and Data Act: sharing data, not just protecting it
- 3. DSA and DMA: governing platforms
- 4. AI Act: governing models and systems
- 5. Draghi and the simplification turn
- 6. Digital Omnibus: what it changes and where it stands
- 7. Digital Fairness Act: governing agents that act for consumers
- 8. The pattern (synthesis)

## 1. GDPR (adopted 2016, applies 25 May 2018)

- Core idea: rights for people over data about them, one rulebook across the EU, fines up to 4% of global turnover, and extraterritorial reach (Art. 3) for anyone offering goods or services to people in the EU. Settled reference: Regulation (EU) 2016/679, https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Brussels effect: Anu Bradford's term for the EU exporting its rules because global firms find one standard cheaper than many (book "The Brussels Effect", 2020; "Digital Empires", 2023). See `other-talks.md` for her lectures.
- Adequacy as the export channel: third countries judged "adequate" get free data flows. Uruguay has had an EU adequacy decision since 2012 (Commission Decision 2012/484/EU), and the Commission's first review of the eleven pre-GDPR adequacy decisions was published 15 Jan 2024; the EDPB later noted none was repealed, amended or suspended. Sources: https://www.legislation.gov.uk/eudn/2012/484/adopted/data.htm and EDPB letter of 5 Dec 2024, https://www.edpb.europa.eu/system/files/2024-12/edpb_letter_20241205_european-commission-review-of-11-existing-adequacy-decisions_en.pdf (both via search, read 2026-12-10). Detail in `latam-uruguay.md`.
- Status Dec 2026: in force; under amendment through the Digital Omnibus (section 6).

## 2. Data Governance Act (2022) and Data Act (2023)

- Data Governance Act: Regulation (EU) 2022/868, applies since 24 Sep 2023. Core idea: trusted intermediaries and "data altruism" for sharing data, re-use of protected public-sector data. Settled reference: https://eur-lex.europa.eu/eli/reg/2022/868/oj
- Data Act: Regulation (EU) 2023/2854, in force 11 Jan 2024, applies since 12 Sep 2025. Core idea: users of connected products get access to the data they generate and can share it with third parties; cloud switching rights; B2G access in emergencies. Settled reference: https://eur-lex.europa.eu/eli/reg/2023/2854/oj
- Status Dec 2026: the Digital Omnibus proposes folding the DGA, the Free Flow of Non-Personal Data Regulation and the Open Data Directive into the Data Act ("consolidates single market rules on data in one legal act - the Data Act"). EP Legislative Train, procedure 2025/0360(COD), https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package (read 2026-12-10, page updated 20 Nov 2026).

## 3. DSA and DMA (2022): governing platforms

- Digital Services Act, Regulation (EU) 2022/2065: due diligence for intermediaries, extra duties (systemic risk assessment, audits, data access for researchers) for very large online platforms and search engines (VLOPs/VLOSEs, over 45 million EU monthly users); fully applicable 17 Feb 2024. Settled reference.
- Digital Markets Act, Regulation (EU) 2022/1925: ex ante do's and don'ts for "gatekeepers" (self-preferencing, interoperability, anti-steering); first gatekeepers designated 6 Sep 2023. Settled reference.
- Enforcement so far (dated):
  - DSA first fine: X, EUR 120m, 5 Dec 2025 (blue check deception, ad repository, researcher access). TikTok's ad-transparency case closed with binding commitments. https://www.theregister.com/2025/12/05/eu_fines_x_dsa and https://iapp.org/news/a/european-commission-fines-x-120m-euros-for-dsa-violations (read 2026-12-10).
  - DSA reaches AI: ChatGPT (its search function) designated a VLOSE on 31 Aug 2026, the first AI chatbot designated; OpenAI reported about 159 million average monthly EU users of ChatGPT search; four months to comply (so by about end Dec 2026). https://www.euronews.com/2026/08/31/eu-places-chatgpt-reddit-and-roblox-under-strictest-digital-safety-rules and https://www.lawsociety.ie/gazette/top-stories/2026/august/chatgpt-faces-extra-obligations-under-dsa/ (read 2026-12-10).
  - DMA first fines: Apple EUR 500m and Meta EUR 200m, 23 Apr 2025. Settled reference (Commission press release IP/25/1085), not re-read today: UNVERIFIED for exact wording.
  - DMA: Google fined EUR 890m on 23 Jul 2026 (EUR 460m search self-preferencing, EUR 430m Google Play anti-steering); Google's changes to AI Overviews and AI Mode "still under assessment". https://digital-markets-act.ec.europa.eu/commission-fines-google-eur890-million-breaches-digital-markets-act-2026-07-23_en (read 2026-12-10).
  - DMA review: first review published 28 Apr 2026 (COM(2026) 178), no revision proposed, generative AI not added as a core platform service, but AI and cloud flagged as enforcement priorities and the option to designate AI services as "virtual assistants" left open. https://digital-markets-act.ec.europa.eu/about-dma/dma-review-qa_en and https://techpolicy.press/what-the-eus-first-digital-markets-act-review-actually-changes (read 2026-12-10).

## 4. AI Act (Regulation (EU) 2024/1689): governing models and systems

- Timeline (original): in force 1 Aug 2024; prohibitions and AI literacy from 2 Feb 2025; general-purpose AI (GPAI) model obligations from 2 Aug 2025; Commission enforcement powers over GPAI from 2 Aug 2026; high-risk rules from 2 Aug 2026 (Annex III) and 2 Aug 2027 (Annex I products). Settled reference, https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- GPAI Code of Practice published 10 Jul 2025; providers "may rely on codes ... to demonstrate compliance" (Art. 53(4), 56). Signatories include Amazon, Anthropic, Google, Mistral AI, OpenAI. Local: `~/Programming/dfa-fashion-brussels/kb/repo/notes/research/regulatory-and-historical-background.md` (line 222); Commission page https://digital-strategy.ec.europa.eu/en/news/commission-starts-enforcing-ai-act-rules-and-new-transparency-requirements-2-august (via search, read 2026-12-10).
- 2 Aug 2026: AI Office enforcement of GPAI rules started; a separate Code of Practice on transparency of AI-generated content had more than 180 signatories on that day. Same Commission URL. No public AI Office enforcement action found as of today (UNVERIFIED that none exists).
- Changed by the AI Omnibus (section 6): high-risk dates moved to 2 Dec 2027 and 2 Aug 2028.

## 5. Draghi and the simplification turn

- Draghi report on EU competitiveness, 9 Sep 2024: settled reference (https://commission.europa.eu/topics/eu-competitiveness/draghi-report_en, not re-read today).
- One year on, 16 Sep 2025, Draghi called for a pause of the AI Act's high-risk rules ("a source of uncertainty") and a "radical simplification" of the GDPR, citing a figure that GDPR raised the cost of data for EU firms by about 20% versus US peers. In July 2025 CEOs of 40+ firms (ASML, Siemens, Mistral among them) had asked for a "two-year clock-stop". https://www.euronews.com/2025/09/16/draghi-calls-for-pause-to-ai-act-to-gauge-risks and https://www.euronews.com/2025/09/17/five-takeaways-for-tech-from-draghis-speech (read 2026-12-10).
- The Commission at first said a pause was "not on the table" (Yvo Volman, same Euronews coverage), then two months later proposed a delay through the Digital Omnibus. Synthesis: the "stop the clock" happened, just under a different name.

## 6. Digital Omnibus (proposed 19 Nov 2025): two tracks, two speeds

Track A, AI Omnibus (amends the AI Act). Status: adopted.
- 19 Nov 2025 proposal; Parliament position March 2026 and Council general approach 13 Mar 2026; provisional agreement 7 May 2026; Parliament plenary 16 Jun 2026 (423 for, 57 against, 174 abstentions); Council adoption 29 Jun 2026; signed 8 Jul 2026; Official Journal 24 Jul 2026. EP Legislative Train, https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai (read 2026-12-10, page updated 20 Nov 2026). One commentary gives entry into force as 27 Jul 2026 (https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/), UNVERIFIED against the OJ.
- What changed: stand-alone high-risk systems (Annex III type) now apply from 2 Dec 2027; high-risk AI embedded in products (Annex I type) from 2 Aug 2028; AI-enabled machinery moved out of the AI Act high-risk regime into the Machinery Regulation; Art. 50 marking of AI-generated content postponed to 2 Dec 2026 for systems placed on the market before 2 Aug 2026; a simplified registration duty reinstated; a new prohibition on AI practices generating non-consensual intimate content and child sexual abuse material. Same EP page.
- Note for the talk: the Art. 50(2) watermarking duty for older systems bites on 2 Dec 2026, i.e. last week.

Track B, Digital Omnibus Regulation (GDPR, ePrivacy cookies, Data Act consolidation, single incident reporting). Status: in first reading, no trilogue yet.
- Procedure 2025/0360(COD). Co-rapporteurs Marina Kaljurand (S&D, LIBE) and Aura Salla (EPP, ITRE) published a draft report 22 Jun 2026; over 1,750 amendments; Council negotiating mandate 21 Oct 2026. No committee vote, trilogue or agreement reported. EP Legislative Train, https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package (read 2026-12-10, updated 20 Nov 2026).
- What the proposal would change in GDPR (as proposed, contested): a narrower, entity-relative definition of personal data; legitimate interest as a basis for AI training; cookies and terminal-equipment rules moved into the GDPR; one EU entry point for breach and incident reporting. Commentary: https://www.kennedyslaw.com/en/thought-leadership/article/2026/the-2025-european-commission-eu-digital-omnibus-package-the-gdpr-regulation-eu-2016679 (via search, read 2026-12-10). The list is from secondary sources and my reading; UNVERIFIED against the proposal text in this session.
- Council kept the existing definition of personal data while clarifying pseudonymisation and AI aspects (Cuatrecasas, 27 Oct 2026, https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-eu-council-establishes-position). EDRi: the Council deal "considerably weakens our rights" (https://edri.org/our-work/eu-governments-call-it-simplification-but-their-data-omnibus-deal-considerably-weakens-our-rights/). Both via search, read 2026-12-10.

## 7. Digital Fairness Act (proposed 11 Nov 2026)

- What it is: COM(2026) 1100, a Regulation that replaces the 2005 Unfair Commercial Practices Directive, adds a "digital fairness" chapter (dark patterns, influencer marketing, personalisation, addictive design, subscriptions, AI agents) and lets the Commission enforce large cross-border cases itself, with fines up to 6% of worldwide turnover (Art. 35(6)). Adopted by EVP Virkkunen and Commissioner McGrath as part of a consumer package with a CRD simplification directive and a CPC Regulation revision. Local: `~/Programming/dfa-fashion-brussels/kb/repo/wiki/topics/dfa-overview.md`, `.../dfa/dfa-proposal-text.md`; Commission press release IP/26/2407 (local copy `.../sources/external-dfa/ec-2026-11-11-press-release-ip-26-2407.md`).
- AI agents (Art. 26-27, the first EU rules written for agents that buy for people): scope is an "automated system", software "capable of carrying out actions and taking decisions producing legal effects for its user, including concluding contracts, without the need for human intervention" (Art. 3(21)). On first use the consumer must choose: confirm every contract, confirm only some (for example above a maximum price or outside a time limit), or no confirmation. If the agent provider is paid for proposing a contract or has a conflict of interest, it must disclose it and ask for confirmation "independently of the choice expressed by the consumer" (Art. 26(4)(b)). Traders may not force consumers to use agents (26(9)); identification through EU wallets is optional (26(5)-(6)); financial services are excluded (26(10)). Where both sides contract "solely through automated systems", pre-contract information may be machine-readable only (Art. 27). Local: `.../wiki/topics/ai-agents-art-26-27.md` (quotes the text).
- Law-firm readings (public): William Fry calls Art. 26(4)(b) the sharpest clause, "making autonomy the privilege of the unconflicted"; Bristows notes the agent gets no right of access to merchant sites or APIs; CMS expects application "unlikely" before 2028. Local summary in `~/Programming/dfa-fashion-brussels/kb/web-check.md` (29 Nov 2026), with URLs there.
- Dark patterns: Annex I blacklist grows to 62 practices, Part III dark patterns (points 53-62), for example false scarcity or popularity claims and making refusal or cancellation "disproportionately more numerous, complex or time-consuming". Cancellation: a labelled "terminate the contract here" function plus a confirm step (Art. 23); a free trial cannot convert to paid without express agreement (Art. 20). Local: web-check.md job 2 (f), annex-I.md.
- Personalisation: Art. 12 bans profiling-based advertising only where the trader knows with "reasonable certainty" the consumer is a minor, or where special-category data is used; personalised pricing is not banned as such (Art. 13 uses a harm test). Freshfields, 11 Nov 2026, via web-check.md.
- Status 10 Dec 2026: Parliament procedure 2026/0356(COD) still "preparatory phase"; IMCO discussed it 1 Dec 2026; no rapporteur appointed as far as found (press predicted Alex Agius Saliba, S&D). Council work started under the Irish Presidency; Germany prefers amending directives. Feedback deadline 15 Jan 2027. Local web-check.md (29 Nov); search today found no rapporteur appointment (https://www.europarl.europa.eu/legislative-train/package-consumer-package/file-digital-fairness-act, via search, read 2026-12-10). Application 12 months after entry into force (Art. 40), realistically 2028 or later.

## 8. The pattern (synthesis, not a sourced claim)

The EU rulebook moved up the stack in four steps, each one keeping the earlier layer:

1. Protecting data about people (GDPR 2016/2018): the unit of regulation is the data subject.
2. Governing the platforms where people meet markets and speech (DSA/DMA 2022): the unit is the intermediary and its size.
3. Governing the models and systems (AI Act 2024, GPAI rules 2025): the unit is the technical artefact and its risk class.
4. Governing agents that act for people (DFA 2026, Art. 26): the unit is the delegation itself, who the agent works for, what it may do without asking, and who is paid.

Two cross-currents: old laws keep being stretched to new technology (ChatGPT as a "search engine" under the DSA, WhatsApp AI access under competition law), and since the Draghi report the direction has been simplification and delay of the newest layer (AI Act high-risk delayed 16 to 24 months) while the oldest layer (GDPR) is reopened. For a Uruguayan audience: Europe is no longer only exporting rules; it is also visibly editing them, which changes what "following the European model" means.
