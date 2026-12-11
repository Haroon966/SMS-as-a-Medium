# 05 — Voice / IVR delivery of educational content in Pakistan

<!-- site: exclude -->
> **Out of scope (2026-12-11):** the project is text only (lesson plans, quizzes, notices, teacher reports), so voice/IVR is not part of the design. This file is kept for reference only and is not shown on the website.

Research date: 2026-12-11. The goal is to deliver lessons to remote users who have only voice and SMS, mostly on keypad phones, often with low literacy. Prices and policies are date-stamped. Anything marked **unverified** comes from one weak source, a search snippet I could not open, or my own inference. FX is about PKR 280 = USD 1 (**unverified**, same rate as `04`). This file does not repeat the SMS pricing and regulation in `04-gateways-cost-alternatives.md`.

## Summary

1. **Voice works for this audience.** It has been shown in Pakistan, and also as a way to teach. Polly, Baang and Hello Rozgar (LUMS/CMU) reached 10k–165k mostly low-literate users by voice alone. A Bangladesh RCT found that IVR lessons on a toll-free number raised literacy and numeracy by **0.60 SD** in 15 weeks, at **USD 27.5 per child** in total, of which USD 13.2 was variable cost. A Pakistan/Nepal IVR lesson trial (AKU-IED) ran in 2023–24, but its results are not published.
2. **There are almost no public per-minute prices in Pakistan.** Available reference points:
   - Twilio: $0.18/min to mobiles (Nov 2026).
   - Shopify robocall apps for Pakistan: about $0.02 per answered 30-second pulse.
   - A Punjab government (PITB) robocall tender from Feb 2025 budgeted **Rs 30M for 30M 30-second pulses**, which works out to about **Rs 1 per pulse, or Rs 2/min**.
   - Polly paid $0.023/min in 2013 through a locally hosted server.
   - The regulated mobile termination rate is Rs 0.30/min (since Jul 2023).
   - Real prices need quotes from Zong Bulk Voice, Jazz, Ufone or a local aggregator.
3. **There are good ways to make calls free for the learner:**
   - **Since 10 Feb 2026, PTA has made 0800 toll-free calls free from all mobile networks.** Before that, mobile callers paid.
   - The "missed call, then callback" pattern is proven in Pakistan (Polly, Baang) and in the Bangladesh RCT.
   - Operator VAS lines such as Zong's 2321 (Viamo) give some free minutes, then charge Rs 0.50/min.
4. **Regulation of voice robocalls is thinner than for SMS.** The 2009 PTA spam regulations were written around SMS and messaging. A 2019 PTA paper said voice telemarketing fell outside them (**unverified**, seen in a search snippet only). Even so, the PITB tender requires "adherence to all relevant PTA regulations related to bulk calling and robo call services" and whitelisting. Calls to enrolled, consenting learners should be treated as service calls. Confirm the allowed calling hours and DNCR handling with the carrier.
5. **Language:**
   - Recorded human voice is the safe choice for lessons.
   - TTS exists for Urdu (Azure ur-PK; Google ur-IN), Pashto (Azure ps-AF), and Sindhi and Balochi (Uplift AI, a Pakistani startup).
   - Punjabi (Shahmukhi/Pakistani), Saraiki and Pashto are thin or only planned at Uplift.
   - Existing Pakistani IVRs run in Urdu, Punjabi, Pashto, Hindko, Saraiki and Sindhi with recorded audio (Bakhabar Kissan).

## 1. Providers and prices

| Provider | Type | Outbound broadcast | Inbound IVR | Price (date) | Source |
|---|---|---|---|---|---|
| **Zong Bulk Voice Messages (BVM)** | Operator, enterprise | Yes. "Over 100K an hour", retries, scheduling | Multi-level IVR campaigns; polls up to 24 questions; TTS; API "trigger-based calls" | Quote only (checked 2026-12) | [zong.com.pk/business/bulk-voice-messages](https://www.zong.com.pk/business/bulk-voice-messages) |
| **Jazz / Ufone (PTML) enterprise voice** | Operator | Likely, via enterprise sales (**unverified**) | Short-code IVRs exist (e.g. 7272 Khushaal Zamindar on Telenor/Ufone) | Not published | see §5 |
| **PITB Punjab robocall framework** | Government tender | 30M × 30-sec pulse calls, all networks; 200k–500k calls/hour; DTMF input capture; TTS; short-code caller IDs | IVR feedback reports | **Estimated cost Rs 30,000,000 for 30,000,000 pulses, about Rs 1 per 30 s.** This is the tender estimate, not the awarded price (tender 102112025-1, bids due 27 Feb 2025) | [PITB tender PDF](https://pitb.gov.pk/system/files/BD_EGOV%2014_PPRA%20Published.pdf) |
| **Shopify "Robo Call Pakistan" apps** (local resellers, mainly for COD order confirmation) | Local reseller | Yes | Press-1/press-2 confirmation | $8/month plus **$0.021 per answered call (30-sec pulse)**; another app $10/month plus $0.02 per call (checked 2026-12) | [Robo Call Pakistan](https://apps.shopify.com/robo-call-pakistan), [Robo Calls PK](https://apps.shopify.com/order-confirmation-robo-calls) |
| **Nayatel Auto Dialer** | Local ISP/telco | Yes (voice ads) | — | Contact sales (2018 article) | [ProPakistani 2018-06-28](https://propakistani.pk/2018/06/28/advertise-your-voice-message-with-nayatel-auto-dialer/) |
| **Twilio** | International API | Yes | No local PK inbound numbers listed (**unverified**) | **$0.155/min landline, $0.18/min mobile** (Close mirror, updated 2026-11-23); SIP trunking $0.176/min mobile (Aug 2026) | [twilio.com/voice/pricing/pk](https://www.twilio.com/en-us/voice/pricing/pk), [close.com](https://close.com/telephony-pricing/pakistan), [Twilio SIP](https://www.twilio.com/en-us/sip-trunking/pricing/pk) |
| **Telerivet** | International platform | Yes (outbound routed via Twilio) | **No local PK numbers.** Inbound IVR needs your own SIP/VoIP provider; the Android-phone gateway can't do IVR | Pricing page, not PK-specific | [telerivet.com/product/voice/country/pk](https://www.telerivet.com/product/voice/country/pk) |
| **engageSPARK** | International platform | Yes | Yes (needs a virtual number) | Billed per answered minute; PK rate not public | [engageSPARK pricing help](https://engagespark.pages.dev/support/voice-ivr-and-sms-text-pricing) |
| **Viamo** | NGO-oriented IVR platform | Yes | Runs Zong's **2321 "Zikipedia"** AI IVR; GSMA grant (Nov 2024) for a voice-first AI companion on its **toll-free platform with Ufone** | Not public | [Zong Zikipedia](https://www.zong.com.pk/vas/zong-zikipedia), [GSMA Viamo Pakistan](https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/digital-grantees-portfolio/viamo-pakistan/) (403 on fetch; via search) |
| **Self-hosted (Asterisk / FreeSWITCH / Freedom Fone) + local SIP trunk or PRI** | DIY | Yes | Yes | Trunk cost via quote. Polly paid **$0.023/min** outbound in 2013 with a server hosted at a Pakistani telco | [Polly DEV 2013](https://aghaaliraza.com/publications/2013--DEV--Spread_and_Sustainability_The_Geography_and_Economics_of_Speech-Based_Services--Extended-Abstract.pdf), [Freedom Fone manual](https://archive.flossmanuals.net/freedom-fone/voice-menus) |

**Cost floor:** the PTA mobile termination rate is **Rs 0.30/min from July 2023 onward**, following cuts from Rs 0.50 (Jan 2022) and Rs 0.40 (Jul 2022) ([Dawn](https://www.dawn.com/news/1660474/pta-to-cut-mobile-termination-rates-from-jan-1)). I found no newer change (**unverified** whether it still applies in 2026). This is only the inter-operator wholesale part; the retail price for an A2P call will be higher.

**Licensing:** PTA's draft Voice Class License (consultation 2026-03-03) covers Premium Rate Services (PRS), Pay Phone and Trunk Radio services. The initial fee is PKR 300k nationwide, 100k for Punjab/KP/Sindh or 50k for Balochistan, plus 0.5% of revenue annually ([PTA consultation PDF](https://www.pta.gov.pk/assets/media/2026-03-03-Consultation-paper-for-Draft-template-of-Voice-Class-License-for-PPS-PRS-TRS.pdf)). A free education service probably doesn't need PRS. If you run your own IVR on a toll-free number or short code, check with PTA whether some other license or partner arrangement is needed (**unverified**).

## 2. Making it free for the learner

| Model | How it works | Who pays | Status in Pakistan |
|---|---|---|---|
| **0800 toll-free number** | Learner dials 0800-XXXXX and hears the IVR | Number owner | **Free from all mobiles since 10 Feb 2026** (PTA press release). Fixed-line calls were already free. Before this, mobile callers paid normal rates. The owner's per-minute cost was not found; PTCL's old 0800 NWD rate was Rs 3/min (dated, **unverified** today) ([PTA 2026-02-10](https://www.pta.gov.pk/category/pta-enables-free-calling-to-toll-free-%280800%29-numbers-for-mobile-subscribers-899892953-2026-02-11), [ARY](https://arynews.tv/mobile-toll-free-calls-new-pta-announcement), [PPF](https://pakistanpressfoundation.org/ptcl-announces-benefits-package)) |
| **Missed call, then callback** | Learner rings a number, the system rejects the call and calls back | Service (outbound minutes) | Used by Polly, Baang and Hello Rozgar ([CMU 2013](https://www.cmu.edu/news/stories/archives/2013/april/april18_polly.html), [Raza slides](https://www.cle.org.pk/clt16/Presentations/Speech-based%20Social%20Media%20for%20Low-Literate%20Masses.pdf)). The Bangladesh RCT also used "Dial this number. Your call will be hanged up and called back" ([IZA DP15920](https://docs.iza.org/dp15920.pdf)). It works even on zero-balance SIMs. |
| **UAN 111** | Single national number | **Caller pays** (normal or premium rate) | Not free. Owner pays about Rs 5,200/month (undated, **unverified**) ([PTA UAN guidelines via Scribd](https://www.scribd.com/document/360490452/UAN-Allocatin-Guidelines-PTA)). Wrong model for this project. |
| **Operator VAS short code** | Operator hosts or bills the line (e.g. Zong 2321) | Mixed | Zong 2321: free subscription, **20 free minutes per 30 days, then Rs 0.50 + tax/min**, prepaid only (checked 2026-12) ([Zong](https://www.zong.com.pk/vas/zong-zikipedia)). A zero-rated education short code needs negotiation with each operator (**unverified**). |
| **Scheduled outbound push** | System calls the learner at an agreed time | Service | Standard robocall (see §1). Best for reminders and "today's lesson" pushes. |
| **Quota hybrid** | N free calls a day, then a caller-paid number | Mixed | Polly limited free calls to **1 per user per day**. Most users waited for the next free call rather than pay, although 4,500 users made 12,000 paid calls ([Polly DEV 2013](https://aghaaliraza.com/publications/2013--DEV--Spread_and_Sustainability_The_Geography_and_Economics_of_Speech-Based_Services--Extended-Abstract.pdf)). |

Lesson from Polly: when users had to call a caller-paid line to retrieve messages after an SMS notice, **only 6.5% did so** (514 of 7,893) ([same source](https://aghaaliraza.com/publications/2013--DEV--Spread_and_Sustainability_The_Geography_and_Economics_of_Speech-Based_Services--Extended-Abstract.pdf)). Low-income users will not pay for calls, so the service has to absorb airtime.

### Regulation (voice)

- **Framework:** PTA's Protection from Spam, Unsolicited, Fraudulent and Obnoxious Communication Regulations 2009, amended 2020 and 2022 ([PTA regulations page](https://www.pta.gov.pk/en/laws-&-policies/regulations)). The DNCR is "reg" to 3627 and covers "calls and SMS" from telemarketing ([The News, 2021](https://thenews.com.pk/latest/779173-pta-says-users-can-now-block-unwanted-calls-and-sms)).
- **Voice gap:** a PTA 2019 consultation paper reportedly says the 2009 rules cover SMS, MMS, email and IM, and exclude voice telemarketing (**unverified**: search snippet of the [2019 consultation paper](https://www.samenacouncil.org/initiatives/open_consultations/PTA-cons_paper_spam_msgs_calls.pdf), not read directly). The same paper proposed blocking an originator within 24 hours of a valid complaint.
- **Calling hours:** the 9am–9pm limit is documented for promotional SMS (see `04`). I found **no published PTA calling-hours rule for voice robocalls** (**unverified**). Use daytime and early-evening windows that learners choose themselves.
- **Practical rule:** a bulk caller must be whitelisted and approved by each operator. The PITB tender makes the vendor "responsible for ensuring successful delivery of calls across all networks and compliance with all regulations, whitelisting and approvals" ([PITB](https://pitb.gov.pk/system/files/BD_EGOV%2014_PPRA%20Published.pdf)).
- **Do not robocall from consumer SIMs.** The same SIM-misuse risk as SMS applies (see `04`).
- **Consent:** keep an opt-in record (missed call, enrolment form or SMS "JOIN") and offer "press 9 to stop". This is my recommendation, not a quoted rule.

## 3. Interaction design over IVR

- **DTMF menus are the norm.** Bangladesh RCT flow: missed call → callback → "Press 1 Literacy, 2 Numeracy" → "press lesson number" → lesson → quiz. Answers were recorded in the IVR, and 15 correct answerers each week won USD 3 by mobile money ([IZA DP15920](https://docs.iza.org/dp15920.pdf)). Zong BVM and the PITB spec both list press-button input capture and polls ([Zong](https://www.zong.com.pk/business/bulk-voice-messages), [PITB](https://pitb.gov.pk/system/files/BD_EGOV%2014_PPRA%20Published.pdf)).
- **Voice-recorded answers** work for open questions and oral reading checks. Baang users recorded 35,000+ posts, which were played 2.4M times, with 322k votes and 130k shares ([LUMS 2022](https://sbasse.lums.edu.pk/baang-reliable-health-info)). Grading recordings needs humans or ASR; Urdu ASR is out of scope here.
- **Quiz pattern:** play the question, offer options "1/2/3", log the key press, give instant spoken feedback ("Shabash!"), and send the score by SMS later. Keep it to 3–5 questions after each lesson (inference from the RCT design).
- **Call length norms:**
  - Bangladesh lessons ran **16–18 min**. Children actually listened **43.6 min/week** of the 90 min offered, and about 70% finished more than two-thirds of the lessons ([IZA](https://docs.iza.org/dp15920.pdf)).
  - The Pakistan/Nepal trial used **~10-minute lessons**, 72 per subject over 9 months ([AEA registry AEARCTR-0010507](https://www.socialscienceregistry.org/trials/10507)).
  - Polly calls averaged **~3 min** ([Polly DEV 2013](https://aghaaliraza.com/publications/2013--DEV--Spread_and_Sustainability_The_Geography_and_Economics_of_Speech-Based_Services--Extended-Abstract.pdf)).
  - Botswana phone tutoring used **20-minute weekly calls with a live tutor** (+0.12 SD; SMS-only had no effect) ([NBER w31208](https://www.nber.org/system/files/working_papers/w31208/w31208.pdf), [J-PAL](https://www.povertyactionlab.org/evaluation/limiting-learning-loss-using-phone-based-programming-during-covid-19-botswana?lang=en)).
- **On-demand and listen-again:** with a toll-free line plus lesson numbers, learners choose any lesson in any order (Bangladesh design). Keep "press * to repeat, # for next".
- **Scheduled callbacks:** Zong BVM supports scheduling and retries. Polly found a short voice follow-up raised retrieval compared with SMS-only notices (same DEV 2013 source). A good hybrid is an SMS "lesson 12 ready", then a voice call at the learner's chosen time, then a missed-call replay any time (design inference).
- **Human tutor layer:** both the Botswana RCT and the AKU-IED "assisted" arm (a tutor call every 2 weeks) add a person. That is worth testing against IVR-only.

## 4. Languages: recorded audio vs TTS

| Language | Recorded-voice precedent in Pakistani IVR | TTS available (checked 2026-12) |
|---|---|---|
| Urdu | Everywhere (Zikipedia, Bakhabar Kissan, Baang) | **Azure ur-PK** (UzmaNeural, AsadNeural) ([MS 2021](https://techcommunity.microsoft.com/t5/azure-ai/eleven-more-languages-are-generally-available-for-azure-neural/ba-p/2236871)); **Google ur-IN** Chirp 3 HD (India accent) ([Google](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd)); **Uplift AI** (Pakistani) ([Dawn 2026](https://www.dawn.com/news/1969895)); Zong BVM has a TTS engine |
| Punjabi | Zikipedia live; Bakhabar Kissan | Azure **pa-IN only** (Indian/Gurmukhi) ([MS docs](https://learn.microsoft.com/azure/ai-services/speech-service/language-support)); Uplift: planned |
| Saraiki | Bakhabar Kissan IVR | Uplift: planned. None found elsewhere |
| Sindhi | Bakhabar Kissan IVR; Zikipedia planned | **Uplift AI live** (Aug 2025) ([YC launch](https://www.ycombinator.com/launches/Qy8-urdu-speaking-ai-models-really-really-desi-style)); ElevenLabs lists Sindhi (quality **unverified**) |
| Pashto | Bakhabar Kissan IVR; Zikipedia planned | **Azure ps-AF** (Afghan accent; GulNawaz, Latifa) ([MS](https://techcommunity.microsoft.com/t5/azure-ai-services-blog/azure-cognitive-services-releases-new-languages-and-voices-for/ba-p/3177458)); Uplift: planned; a 2026 paper warns multilingual TTS may output Urdu or Dari for Pashto input ([arXiv 2605.26978](https://arxiv.org/html/2605.26978)) |
| Balochi | Zikipedia planned | **Uplift AI live**; Meta MMS has a Southern Balochi checkpoint ([HF](https://huggingface.co/facebook/mms-tts-bcc-script_arabic)) |
| Hindko | Bakhabar Kissan IVR | None found |

Bakhabar Kissan's IVR menu offers Urdu, Punjabi, Pashto, Hindko, Saraiki and Sindhi ([ABL](https://www.abl.com/business-banking/agriculture-financing/bakhabar-kissan)).

**Recommendation (inference):** record lessons with local teachers or voice actors. Recordings carry dialect, warmth and the multi-character "interactive audio instruction" style that worked in Bangladesh. Use TTS only for short dynamic parts like names, scores and dates, or for quick prototypes. Have native speakers test any TTS on a real 2G call. Uplift AI is the main local option for Sindhi and Balochi, and Khan Academy uses it for Urdu voice-overs ([Dawn](https://www.dawn.com/news/1969895)).

## 5. Pakistani voice precedents

| Service | What | Scale / numbers | Cost notes | Source |
|---|---|---|---|---|
| **Polly** (CMU/LUMS, 2011–) | Voice-modifying game plus job ads; missed-call callback | 2011 pilot: 2,000 users and 10k calls in 3 weeks, then shut down for cost. 2012–13: **165,000 users, 636,000 calls**; about 2.5M calls overall by 2013 | **$0.023/min**; peak 7,000 calls/day of ~3 min; about **$300/day** for 4,000 free calls/day | [CMU 2013](https://www.cmu.edu/news/stories/archives/2013/april/april18_polly.html), [DEV 2013](https://aghaaliraza.com/publications/2013--DEV--Spread_and_Sustainability_The_Geography_and_Economics_of_Speech-Based_Services--Extended-Abstract.pdf), [Raza CHI papers](https://aghaaliraza.com/research.html) |
| **Hello Rozgar** (ITU Punjab) | Voice job portal | 35,000+ calls from 20,000+ numbers in 6 months | — | [ITU](https://itu.edu.pk/itu-latest-news/technology-phone-based-job-portal-social-network-introduced/) |
| **Baang** (LUMS, Oct 2015–) | Voice "Reddit" for low-literate users | 10k users and 44k posts in 8 months; COVID-era run: **~500k calls from 12k users in 6 months**, 96% with less than 10 years of schooling | Missed-call callback | [CACM 2019](https://aghaaliraza.com/publications/2019--CACM--The_Internet_of_the_Orals.pdf), [LUMS 2022](https://sbasse.lums.edu.pk/baang-reliable-health-info) |
| **Khushaal Zamindar** (Telenor, now Ufone; 7272) | Agri IVR with weather, tips and weekly live expert shows | 1.4M users by Dec 2016, doubled by May 2017; "6M farmers" claimed later. April 2026: AI voice bot "Kissan Dost Bashir" on 7272 | Subscription VAS | [GSMA 2017](https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2017/07/Khushaal-Zamindar-A-mobile-agriculture-service-by-Telenor-Pakistan.pdf), [Arab News 2026](https://www.arabnews.com/node/2641002/pakistan) |
| **Khushaal Aangan** (Telenor + PLDDB) | **Free** IVR for women livestock farmers, Punjab | — | Free to caller | [ProPakistani 2017-12-05](https://propakistani.pk/2017/12/05/khushaal-aangan-telenor-plddb-launch-ivr-service-female-farmers/) |
| **Bakhabar Kissan** (Jazz/ABL; 0303-0300000) | Agri IVR in 6 languages plus expert call centre | 5,000+ IVR calls/day (c. 2017) | Free for Jazz/Warid users then | [PhoneWorld](https://www.phoneworld.com.pk/bakhabar-kissan/), [ABL](https://www.abl.com/business-banking/agriculture-financing/bakhabar-kissan) |
| **Zong Zikipedia** (2321, Viamo) | AI voice Q&A, Urdu and Punjabi | — | 20 free min/month, then Rs 0.50/min | [Zong](https://www.zong.com.pk/vas/zong-zikipedia) |
| **Sehat Tahaffuz 1166** | Health helpline (polio, then COVID) | ~27M calls 2019–Dec 2025 (about 13M COVID-related); peak 50–70k/day | Free to caller | [UNICEF](https://www.unicef.org/pakistan/stories/1166-answering-pakistans-call-health) |
| **COVID ringback tone** (2020) | PTA had all operators replace the ringback tone with a COVID message | National | Operators bore the cost | [PTA](https://pta.gov.pk/category/telecom-operators-initiatives-in-the-wake-of-covid-19-pandemic-34845994-2023-06-01), [Jazz](https://jobs.jazz.com.pk/jazz-news-flash/detail/supporting-the-gop-for-a-safer-pakistan) |
| **AKU-IED IVR lessons** (Pakistan and Nepal) | ~10-min English and maths IVR lessons for grade 9 (SSC exams); arms: self-help vs plus tutor calls | 225 schools per country, 3,375 students per country; May 2023–Jun 2024 | **Results and cost not published** | [AEARCTR-0010507](https://www.socialscienceregistry.org/trials/10507) |
| **COVID school TV** (Taleem Ghar, TeleSchool) | TV, not IVR, which shows the gap | — | — | [World Bank 2021](https://www.worldbank.org/en/news/feature/2021/05/19/pakistan-turns-to-education-tv) |

**Closest education proof (Bangladesh, 2021):**
- 1,763 children in 90 villages; 60–75 IVR lessons of 16–18 min over 15 weeks, on two toll-free numbers.
- Lessons were pre-recorded dialogues between two teachers and two students, with songs and actions.
- Results: **+0.60 SD (standard group), +0.63 SD (extended group)**, with bigger gains for weaker and poorer children.
- Cost: **USD 27.5 per child** (13.2 variable, 14.3 fixed), including the recipients' costs.

Source: [Islam, Wang & Hassan, IZA DP15920 / EdTech Hub WP43](https://docs.iza.org/dp15920.pdf).

## 6. Audio quality over 2G voice

- 2G/3G calls use narrowband codecs (GSM EFR, AMR-NB): **8 kHz sampling, 300–3400 Hz band, 4.75–12.2 kbit/s**. Wideband (AMR-WB, 50–7000 Hz) needs both ends and the network to support HD voice ([GSMA IR.36](https://www.gsma.com/newsroom/wp-content/uploads/IR.36-v4.0.pdf), [AMR-NB](https://www.wikiwand.com/en/articles/AMR-NB)). Assume narrowband for rural keypad users.
- Jazz turned 3G off in 2024 and is piloting a single core for 2G voice plus VoLTE. I found **no announced 2G switch-off**, so 2G voice is still the rural baseline ([ProPakistani 2024-11-18](https://propakistani.pk/2024/11/18/jazz-sunsets-3g-in-support-of-its-4g-for-all-vision-marking-50-million-4g-subscribers-and-driving-digital-transformation/), [ProPakistani 2026-02-18](https://propakistani.pk/2026/02/18/jazz-sets-regional-benchmark-in-network-evolution-with-fully-converged-svc-core/)).
- **Implications** (engineering inference, **unverified** by Pakistan-specific tests):
  - Speech-optimised codecs distort music and overlapping sounds. Keep **background music out from under speech**; use short jingles between segments instead. (Bangladesh lessons did include songs and still worked.)
  - Use one clear voice at a time, slightly slower speech and clear pauses. Repeat key words, and give numbers and letters as words.
  - Sounds that rely on high frequencies (s/sh/f, some Urdu and Pashto fricatives) blur in this band. For phonics lessons, test with children on a real 2G call.
  - Master the audio at 8 kHz mono and normalise the loudness. Preview every lesson through an actual phone call before publishing.
  - Expect call drops. Keep segments at 3–5 min with resume points ("press 1 to continue from where you stopped").

## 7. Implications for this project

**Is voice viable as the main channel? Yes, for this audience it should be the main one.** It works on every phone, needs no literacy, and has both Pakistani reach precedents (Polly, Baang, Khushaal Zamindar) and a strong learning result (Bangladesh RCT). SMS (`04`) becomes the companion channel for "lesson ready" notices, scores and codes.

**Rough cost per learner per month (airtime only, all assumptions mine):**
- **Usage A (light):** 3 lessons a week × 6 min plus a 1-min quiz = about 90 min/month.
- **Usage B (Bangladesh-like):** about 44 min/week = about 190 min/month.

| Per-minute rate assumed | A: 90 min | B: 190 min |
|---|---|---|
| Rs 2/min (PITB tender estimate, Rs 1 per 30 s; bulk government price) | **Rs 180 (~$0.64)** | Rs 380 (~$1.36) |
| $0.023/min (Polly 2013 local hosting; 2013 price) | ~$2.07 (Rs 580) | ~$4.37 (Rs 1,220) |
| $0.04/min (Shopify robocall apps, $0.02 per 30 s) | $3.60 (Rs 1,010) | $7.60 (Rs 2,130) |
| $0.18/min (Twilio to mobile) | $16.20 | $34.20 |
| Benchmark: Bangladesh RCT variable cost (incl. prizes) | — | ~$3.80/month ($13.2 ÷ ~3.5 months) |

Assumptions: every minute is paid by the service (callback, push or 0800); Rs 280 = $1; no volume discount; platform fees, content production and staff are excluded. **Realistic planning range: Rs 200–1,200 ($0.7–4.3) per active learner per month** on a local route. Avoid international APIs; they cost 5–20× more. With 10,000 learners on usage A at Rs 2/min, that is about **Rs 1.8M ($6.4k) a month**. That is the same order as the SMS example in `04`, but voice carries a whole lesson rather than a pointer.

**Biggest risks:**
1. **Price uncertainty.** No published local A2P voice rate exists. Get written quotes from Zong BVM, Jazz and Ufone business, plus the 0800 per-minute charge from PTCL or the operators, before budgeting.
2. **Toll-free terms are new.** The free mobile-to-0800 rule dates from Feb 2026. Confirm all three mobile networks actually pass it at zero cost, and find out what the number owner pays per minute.
3. **Cost runaway from popularity.** Polly had to ration free calls (1 a day). Build per-user daily caps and budget alarms from the start.
4. **Regulatory grey zone for voice.** There is no clear PTA robocall or calling-hours rule. Rely on operator whitelisting and documented opt-in; a learner complaint can get a number blocked within 24 hours (proposed 2019 rule, **unverified**).
5. **Language and content production.** Each language multiplies recording work. TTS is weak for Punjabi, Saraiki, Pashto and Hindko.
6. **Engagement decay.** Bangladesh listening fell over time, and a one-way push alone tends to fade (see SMS GIRL in `04`). Add quizzes with small rewards, tutor or teacher calls, and caregiver involvement.
7. **Shared phones and timing.** In rural households one phone is often held by an adult male. Schedule callbacks in evenings and let caregivers choose the slot (Bangladesh noted single-phone households).

**Next steps:** get quotes (Zong BVM, Jazz, Ufone/PTCL 0800); ask AKU-IED for results of the Pakistan IVR trial; build a 10-lesson Urdu pilot on a missed-call or 0800 line, test it over real 2G calls, and measure listen-through and cost per learner.
