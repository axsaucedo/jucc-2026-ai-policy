# How existing EU law is being applied to AI assistants and agents (status 10 Dec 2026)

Track C, file 2. Sourced and dated; "read 2026-12-10" means read today (often through a search result quoting the page). UNVERIFIED marks anything not confirmed in a source today.

## Index

- 1. DSA: ChatGPT is now a very large search engine
- 2. DMA and competition law: AI assistants as a gatekeeping question
- 3. GDPR: training data, model anonymity and national enforcers
- 4. AI Act: where agents fit (and mostly do not)
- 5. Consumer law: from CPC sweeps to the DFA's agent rules
- 6. Product liability: software and AI covered from 9 Dec 2026
- 7. Takeaways for the talk (synthesis)

## 1. DSA

- 31 Aug 2026: the Commission designated ChatGPT a Very Large Online Search Engine, because it "can respond to users' prompts and queries, including by searching the web". OpenAI reported about 159 million average monthly EU users of ChatGPT search in the six months to March 2026, over three times the 45 million threshold. Reddit and Roblox were designated VLOPs the same day; 28 VLOPs/VLOSEs in total. Four months to comply (around end of December 2026): risk assessments, mitigation, independent audits, researcher data access, transparency reports. Sources: https://www.euronews.com/2026/08/31/eu-places-chatgpt-reddit-and-roblox-under-strictest-digital-safety-rules ; https://www.lawsociety.ie/gazette/top-stories/2026/august/chatgpt-faces-extra-obligations-under-dsa/ ; https://thenextweb.com/news/hatgpt-reddit-roblox-dsa-designation (read 2026-12-10).
- Scope caveat: the designation covers ChatGPT's search function and is a decision about one service, not a general rule that chatbots are search engines (Il Sole 24 Ore commentary, https://en.ilsole24ore.com/art/the-digital-services-act-chatgpts-decisive-test-AJal8N0, via search, read 2026-12-10). The legal argument had been made earlier in Verfassungsblog, 20 Feb 2026, https://verfassungsblog.de/searching-for-answers/.
- Generative AI inside platforms: the Commission's DSA election-integrity guidelines (March 2024) already asked VLOPs to label and mitigate generative AI content. Settled reference, not re-read today: UNVERIFIED for exact wording.
- Recommender systems: DSA Art. 27 and 38 (transparency of recommender parameters, at least one non-profiling option for VLOPs) apply to AI-driven feeds today. Settled reference.
- DSA as a tool against AI apps: Berlin's data protection commissioner used DSA Art. 16 on 27 Jun 2025 to report the DeepSeek app to Apple and Google as "illegal content" over unlawful transfers to China. Whether the stores removed it is unconfirmed. https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/pressemitteilungen/2025/20250627-BlnBDI-Press-Release_DeepSeek.pdf (via search, read 2026-12-10).

## 2. DMA and competition law

- DMA review, 28 Apr 2026 (COM(2026) 178): no revision; generative AI not added as a core platform service; the Commission will intensify monitoring of AI embedded in existing core services, may designate some AI services as "virtual assistants" or open a market investigation; it is checking whether AI Overviews in Google Search comply. Respondents raised self-preferencing of gatekeepers' own AI and interoperability for chatbots. https://digital-markets-act.ec.europa.eu/about-dma/dma-review-qa_en ; https://techpolicy.press/what-the-eus-first-digital-markets-act-review-actually-changes (read 2026-12-10).
- Google, 23 Jul 2026: EUR 890m DMA fines (search self-preferencing EUR 460m, Play anti-steering EUR 430m); Google's proposed changes to AI Overviews and AI Mode "still under assessment". https://digital-markets-act.ec.europa.eu/commission-fines-google-eur890-million-breaches-digital-markets-act-2026-07-23_en (read 2026-12-10). Google's Universal Cart (Oct 2026) launched US only with no EU on the roadmap, which TNW links to the DMA fine (local `~/Programming/dfa-fashion-brussels/kb/web-check.md`, URL https://thenextweb.com/news/google-universal-cart-us-only-eu).
- Meta and WhatsApp AI assistants (Art. 102, not DMA): Meta changed WhatsApp Business terms in Oct 2025; from 15 Jan 2026 only Meta AI was available on WhatsApp. Commission opened an antitrust probe Dec 2025, Statement of Objections Feb 2026, supplementary SO April 2026, rejected a paid-access fix, and on 9 Jun 2026 adopted interim measures ordering Meta to restore free access for rival general-purpose AI assistants until the case ends; only the second use of interim measures under Reg. 1/2003. Meta said it will appeal. https://www.irishtimes.com/business/2026/06/09/eu-orders-meta-to-open-whatsapp-to-rival-ai-agents/ ; https://www.lawsociety.ie/gazette/top-stories/2026/june/metas-ai-rivals-must-have-whatsapp-access/ ; https://www.hausfeld.com/what-we-think/perspectives-blogs/reaching-tipping-point (read 2026-12-10). General Court outcome of the appeal: not found, UNVERIFIED.
- Italy's AGCM also opened a parallel case on Meta AI in WhatsApp (2025): UNVERIFIED in this session.
- Apple and Google default assistants: under the DMA, Apple's interoperability specification decisions (2025) cover iOS features for third-party devices; whether this extends to choosing a default voice/AI assistant in the EU: UNVERIFIED, not checked today.

## 3. GDPR

- EDPB Opinion 28/2024 (17 Dec 2024, asked by the Irish DPC): AI models trained on personal data are not anonymous in all cases (extraction must be negligible); legitimate interest can be a legal basis for development and deployment but not "by default"; unlawful training can taint later use. https://edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf (via search, read 2026-12-10).
- Meta AI training on EU users' public posts: Irish DPC cleared it with safeguards (21-22 May 2025); Higher Regional Court Cologne rejected a consumer group's urgent injunction on 23 May 2025 (interim ruling, citing AI Act recital 105); training started 27 May 2025; Hamburg DPA stayed critical. https://www.theregister.com/2025/05/22/irish_data_protection_commission_gives/ ; https://www.taylorwessing.com/en/insights-and-events/insights/2025/05/meta-vs-verbraucherzentrale-nrw (read 2026-12-10). Freshfields notes a later Cologne decision backing Meta in Dec 2025 (https://www.freshfields.com/en/our-thinking/briefings/2025/12/higher-regional-court-of-cologne-backs-metas-ai-training-a-landmark-for-innovation-and-data-protection), detail UNVERIFIED.
- Italian Garante vs OpenAI: EUR 15m fine (Dec 2024) annulled by the Court of Rome on 18 Mar 2026, on procedure: once OpenAI had an EU establishment in Ireland, the Irish DPC was lead authority (one-stop shop). https://www.wsgr.com/en/insights/openai-prevails-in-landmark-italian-ai-and-gdpr-enforcement-case.html ; https://www.crossborderdataforum.org/generative-ai-and-gdpr-enforcement-in-europe-a-lot-of-noise-one-fine-zero-survivors/ (read 2026-12-10). Judgment number differs across sources (4153/2026 vs 4785).
- Garante vs DeepSeek: app blocked in Italy end of January 2025, about a week after launch, after questions on data stored in China. https://www.techradar.com/computing/cyber-security/deepseek-faces-ban-in-germany-as-privacy-watchdog-reports-the-app-to-google-and-apple-as-illegal-content (via search, read 2026-12-10).
- Pending: the Digital Omnibus would add legitimate interest for AI training into the GDPR text (see `eu-arc.md` section 6); not adopted.

## 4. AI Act and agents

- The AI Act does not define "agent". An assistant or agent is regulated through its parts: the GPAI model underneath (obligations since 2 Aug 2025, enforced since 2 Aug 2026), Art. 5 prohibitions (manipulation causing "significant harm"), Art. 50 transparency (tell people they are talking to AI; mark synthetic content), and high-risk rules only if used in an Annex III area (now from 2 Dec 2027). Settled reference plus AI Omnibus dates from https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai (read 2026-12-10).
- The Commission's own DFA impact assessment says: "Under the AI Act, typical consumer automation tools (e.g. virtual assistants) are likely to be qualified as low-risk AI systems, leaving them subject only to transparency obligations and voluntary codes of conduct." That gap is the stated reason for the DFA's agent rules. Local: `~/Programming/dfa-fashion-brussels/kb/repo/notes/research/regulatory-and-historical-background.md` (line 137), citing SWD(2026) 1101 p. 39.
- Academic analysis: "Regulating AI Agents" (arXiv, 2026) analyses how the AI Act handles agents, https://arxiv.org/pdf/2603.23471 (via search, not read in full).

## 5. Consumer law

- CPC network: sweeps on dark patterns (30 Jan 2023: 148 of 399 shops used at least one of three dark patterns; 42 used fake countdown timers), Amazon Prime two-click cancel commitment (1 Jul 2022). https://ec.europa.eu/commission/presscorner/detail/en/ip_23_418 (via local web-check.md). No CPC action specifically about an AI assistant found: UNVERIFIED that none exists.
- DFA (11 Nov 2026): Art. 26-27 are the first EU rules for agents that conclude contracts for consumers: first-use confirmation choice, forced confirmation when the agent provider is paid or conflicted, no obligation for traders to accept or for consumers to use agents, machine-readable information between agents. The CPC Regulation revision proposed the same day gives the Commission direct enforcement for EU-wide cases. Details in `eu-arc.md` section 7; local `.../wiki/topics/ai-agents-art-26-27.md`.
- Outside the EU for contrast: UK CMA, 9 Mar 2026: "you are responsible for what an AI agent does in the same way you are responsible for what an employee does"; CMA got Meta to drop a USD 250 liability cap for its Muse shopping agent in the UK (Nov 2026). French Autorite de la concurrence opinion 26-A-05 (17 Jul 2026): enforce existing law first, new rules only at EU level. Local: `.../wiki/topics/ai-agents-art-26-27.md` lines 43-44 (public regulator statements).

## 6. Product Liability Directive (EU) 2024/2853

- Applies to products placed on the market after 9 Dec 2026, i.e. as of yesterday. Software of all kinds is a "product", explicitly including AI systems; substantial modifications or updates after that date can bring older products in scope; transposition deadline was the same day. https://single-market-economy.ec.europa.eu/single-market/goods/free-movement-sectors/liability-defective-products_en ; https://www.europarl.europa.eu/legislative-train/theme-a-europe-fit-for-the-digital-age/file-new-product-liability-directive (via search, read 2026-12-10).
- The separate AI Liability Directive was withdrawn by the Commission in 2025 (work programme, Feb 2025). Settled reference, not re-read today: UNVERIFIED wording.

## 7. Takeaways (synthesis)

- Europe did not wait for an "agent law" to act: it stretched the DSA (ChatGPT as a search engine), competition law (WhatsApp access) and GDPR (training data) to assistants within two years of their mass adoption.
- The enforcement record is mixed: the one big GDPR fine on a generative AI firm (OpenAI, Italy) fell on a procedural point, while competition law produced the fastest result (interim measures in about six months).
- The DFA is the first place where the EU legislates for the delegation relationship itself: who the agent serves, when it must ask, and who pays it.
