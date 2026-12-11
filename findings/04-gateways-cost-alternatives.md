# 04 — Sending side, cost, regulation, alternatives and use cases

Research date: 2026-12-11. Prices in vendor listings change often and often disagree with each other. Anything marked **unverified** came from one low-authority source, or is my inference. FX used throughout: about PKR 280 = USD 1 (**unverified**, approximate rate for 2025–26).

## Summary

1. **Sending has to go through a local Pakistani A2P aggregator.** That means a registered sender ID or short code, set up through PTA and each operator. International APIs cost 10–15x more for Pakistan: Twilio about $0.47 per segment, Plivo $0.26–0.47. Local resellers start around Rs 3.8–4 (about $0.014) per SMS. A phone-plus-SIM gateway is not a viable sending channel. P2P (SIM-originated) A2P traffic is prohibited by operator rules, and SIMs sending bulk traffic risk being blocked under fair-usage terms.
2. **Cost scales with segments, so payload design matters most.** A 3-part message to 10,000 teachers is 30,000 billable SMS a day. That costs about Rs 114k ($400) a day locally, or about Rs 2.5M ($9k) a month over 22 school days. Through Twilio or Plivo it would be $10–14k a day. Compression matters, and Urdu (UCS-2) shrinks a segment to 67 characters. So does an "SMS only when the device has been offline" rule.
3. **Regulation is workable but fragmented.** Senders need PTA plus per-operator registration. Some registrations need CNIC verification, so a local partner may be needed. Telenor and Ufone, merged into Ufone/PTML since July 2026, overwrite alphanumeric IDs with numeric short codes. That matters because the app must recognise the sender, so it should match on a signature in the message body, not on the sender ID. Promotional SMS is limited to 9am–9pm and must respect the PTA DNCR (3627). Transactional or service traffic is exempt from the time window. Pakistan's Personal Data Protection Bill is **still not enacted** (latest draft 2023). PECA 2016 and PTA's spam regulations apply.
4. **Two-way is possible but costs more and is harder to set up.** Teachers can reply to a long code or short code. The teacher pays a normal P2P SMS, often covered by cheap bundles: Jazz sells 1,500 SMS a week for Rs 34. Toll-free or reverse-billed short codes need operator negotiation. At least one large API vendor (D7) lists Pakistan as one-way only.
5. **Structured SMS has a real track record for low-bandwidth, high-frequency, form-like data.** Examples: Uganda's mTrac (more than 50k health workers, weekly coded SMS reports) and EduTrac (about 10k school reporters), Eneza in Kenya (SMS/USSD quizzes, 61% of surveyed users on feature phones), Jazz's Bakhabar Kissan (about 1M SMS a day to farmers), and an SMS RCT in Sindh with school committees. In Pakistan, WhatsApp utility messages (about $0.015, up to 4,096 characters, but smartphone and data required) and offline-first sync are strong rivals. The defensible niche is **SMS as the guaranteed fallback** inside an offline-first app.

## Gateway and price table

| Option | Type | Price to Pakistan (per segment) | Two-way | Notes / source |
|---|---|---|---|---|
| Local reseller (e.g. SendPK) | Local aggregator, branded / semi-branded | From **Rs 3.80** branded, Rs 4.00 semi-branded (~$0.014) | Short-code plans available; inbound pricing not published | Prepaid, REST API, homepage checked 2026-12 ([sendpk.com](https://sendpk.com/)). Volume tiers come via quote. |
| Operator corporate bulk SMS (Jazz / Zong / Ufone-Telenor) | Direct operator | Not published; via quote | Short codes on request | Historic: Zong at Rs 0.10 + tax per SMS with a 100k minimum (2013, outdated) ([ProPakistani 2013](https://propakistani.pk/2013/01/29/zong-revamps-its-corporate-bulk-sms-service/)). GMS is reported as the exclusive A2P partner for Telenor and Ufone ([Telerivet, Jan 2026](https://www.telerivet.com/blog/pakistan-sms-compliance-pta)). |
| D7 Networks | International API, local route | **$0.02 local**, $0.375 international | **No** (per its country table) | ([d7networks.com/sms/pakistan](https://d7networks.com/sms/pakistan/)). "Local" pricing probably requires a local entity and sender (**unverified**). |
| Plivo | International API | $0.2574 (Zong) to $0.4734 (Jazz/Mobilink); "Pakistan All" $0.3564 | Inbound: "contact support" | ([plivo.com/sms/pricing/pk](https://www.plivo.com/sms/pricing/pk/)) |
| Twilio | International API | **$0.4734** per segment | No local PK numbers (**unverified**) | Via Close (updated 2026-11-23) and Textbee (2026-09-04) ([close.com](https://close.com/telephony-pricing/pakistan), [textbee](https://textbee.dev/sms-pricing/twilio/pk), [twilio.com](https://www.twilio.com/en-us/sms/pricing/pk)) |
| Infobip / Vonage | International API | Not published for PK. Infobip's global range is $0.0052–0.42 | Via quote | ([infobip.com/pricing/sms](https://www.infobip.com/pricing/sms)). Infobip needs a Letter of Authorization (LOA) and a short code for PK sender registration ([Infobip LOA doc](https://www.infobip.com/docs/essentials/mena-registration/pakistan-letter-of-authorization-loa-guidelines.md)). |
| Phone-as-gateway (Android plus consumer SIM bundle) | P2P SIM | About Rs 0.02/SMS on bundle (Jazz weekly: 1,500 SMS + 25MB for Rs 34) | Yes (the same SIM receives) | Bundle price from [ProPakistani packages, updated 2026-10-06](https://propakistani.pk/packages/jazz-weekly-whatsapp-bundle/). **P2P traffic used for A2P is prohibited by Pakistani operators** (Twilio guidelines, via search). Jazz terms make the customer responsible under a fair-usage policy ([Jazz T&Cs](https://stagging.jazz.com.pk/Jazz-T&Cs-Combine.pdf)). A reported ~200 SMS/hour throttle is **unverified**. PTA proposed a 500 SMS/day per-subscription cap in 2019; adoption **unverified** ([ProPakistani 2019](https://propakistani.pk/2019/10/25/pta-suggests-new-regulations-to-put-an-end-to-spam-calls-sms/)). |
| WhatsApp Business API (for comparison) | OTT | **About $0.015** utility/service (from Oct 2026). Marketing about $0.047 (**unverified**). Local resellers advertise from Rs 1/message | Yes | ([ProPakistani 2026-09-15](https://propakistani.pk/2026/09/15/meta-charges-pakistan-11x-more-than-india-for-whatsapp-business-messages/), [ChatMaxima](https://chatmaxima.com/whatsapp-api-pricing/pakistan/), [Meta pricing](https://developers.facebook.com/docs/whatsapp/pricing)). Each number gets 1,000 free service messages a month. |

Sender ID registration fees are reported at PKR 5,000–25,000 depending on operator and traffic type (**unverified**, [sent.dm](https://sent.dm/en/resources/sms-pricing/pakistan-sms-pricing)).

## Worked cost example: 3-part message to 10,000 recipients a day

Assumptions: 3 concatenated segments per message. In GSM-7 that is 3 × 153 = 459 characters of payload. In UCS-2 (Urdu) it is only 3 × 67 = 201 characters. That gives 30,000 billable segments a day, over 22 school days a month, so 660,000 segments a month.

| Route | Per segment | Per day (30k) | Per month (660k) |
|---|---|---|---|
| Local branded reseller @ Rs 3.80 | ~$0.0136 | Rs 114,000 (~$407) | Rs 2.51M (~$8,960) |
| Hypothetical negotiated operator rate @ Rs 1.00 (**unverified**, needs a quote) | ~$0.0036 | Rs 30,000 (~$107) | Rs 660k (~$2,360) |
| D7 "local" @ $0.02 | $0.02 | $600 | $13,200 |
| Plivo "Pakistan All" @ $0.3564 | $0.3564 | $10,692 | $235,000 |
| Twilio @ $0.4734 | $0.4734 | $14,202 | $312,000 |
| WhatsApp utility @ $0.015 (1 message replaces 3 segments) | — | $150 (10k messages) | $3,300 |
| Phone gateway on bundles | ~Rs 0.02 | ~Rs 700, but needs **~140 SIMs/phones** at about 214 SMS/day/SIM | Not viable: ToS, blocking, operations |

Ways to bring the cost down:
- Use binary or base-N packing and a dictionary.
- Send deltas, not full documents.
- Send Latin-script or code-based payloads rather than Urdu text.
- Default to data sync and send SMS only to devices that haven't synced within N hours. If 20% are offline, the local cost drops to about Rs 500k a month.
- Batch a week's content into one push.

## Two-way and inbound

- Two-way SMS is supported on Pakistani networks ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta)). Some vendors don't support it, though (D7 lists Pakistan as one-way).
- **Long code (a normal MSISDN):** the teacher pays a normal SMS or uses a bundle (Jazz 1,500/week for Rs 34; Zong about 500/day monthly for Rs 120–150, sources conflict ([PhoneWorld](https://www.phoneworld.com.pk/zong-sms-packages-daily-weekly-monthly-prepaid-postpaid/), [ProPakistani](https://propakistani.pk/packages/zong-monthly-sms-whatsapp-bundle/))). Receiving on a server needs a SIM in a modem, or a vendor long code. Inbound on a SIM is legitimate. Outbound bulk from it is not.
- **Short code:** PTA allocates 4-digit short codes to third-party content providers from the 8xxx/9xxx range ([PTA SOP, 2025-04-29](https://www.pta.gov.pk/assets/media/2025-04-29-sop_allocation_short_code_content_based_services.pdf)). Whether short-code MO is free or standard-rate for the teacher is negotiated with each operator (**unverified**). Infobip notes that a registered short code can be reused for sender registration across local connections.
- Uganda's EduTrac and mTrac made reporting **free to the sender** by agreement with operators ([UNICEF EduTrac](https://www.unicef.org/uganda/what-we-do/edutrac)). The same zero-rating should be negotiated in Pakistan for upload use cases.

## Regulation (Pakistan)

- **Registration:** business SMS requires PTA registration plus separate registration with Jazz, Zong, and Ufone/Telenor. Some registrations require CNIC verification ([Telerivet, Jan 2026](https://www.telerivet.com/blog/pakistan-sms-compliance-pta)).
  - Format is 3–11 characters with at least one letter, and no generic senders ([Insider One](https://academy.insiderone.com/docs/pakistan-sms-guideline.md)).
  - Jazz requires alphanumeric IDs to be pre-registered and overwrites unregistered ones. Zong doesn't support numeric-only IDs. Ufone and Telenor replace alphanumeric IDs with numeric short codes ([Clickatell](https://clickatell.com/sms-country-regulations/pakistan), [LINK Mobility](https://docs.linkmobility.com/regulatory-guidelines/sender-id/pakistan)).
  - **Design implication:** the app cannot rely on the sender ID. It should authenticate by a message-body header plus an HMAC.
- **Market structure:** PTCL completed its acquisition of Telenor Pakistan on 2025-12-31. Telenor amalgamated into PTML (Ufone) in July 2026, which leaves 3 operators: Jazz about 38%, PTCL/Ufone about 35%, and Zong ([Profit 2026-01-01](https://profit.pakistantoday.com.pk/2026/01/01/ptcl-closes-telenor-deal-rises-to-second-largest-telecom/), [The News](https://www.thenews.pk/print/1423446-telenor-pakistan-completes-merger-into-ptml)). The A2P routing described in older vendor docs may change. PTA has also moved to treat corporate SMS as a separate market ([Business Recorder](https://www.brecorder.com/news/amp/40423992)); I could not fetch the details.
- **Spam / DND:** the governing framework is the PTA Protection from Spam, Unsolicited, Fraudulent and Obnoxious Communication Regulations (2009). The DNCR runs on short code 3627 ("reg" to 3627; *3627# on Telenor). Promotional SMS is allowed only 9am–9pm PKT; transactional messages are exempt. Complaints go to 9000 and blocking to 420 ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta), [ProPakistani](https://propakistani.pk/2019/10/25/pta-suggests-new-regulations-to-put-an-end-to-spam-calls-sms/)). Lesson or timetable pushes to enrolled teachers should be classed as service/transactional, but confirm the classification with the aggregator.
- **SIM-originated automation:** PTA warns that SIM owners are responsible for illegal use ([Dawn](https://www.dawn.com/news/1963304)). No official per-SIM daily SMS cap was found (**unverified**).
- **Data protection:** the Personal Data Protection Bill is still a draft. The latest published version is from 2023; the cabinet approved it, and it awaits the National Assembly ([Chambers 2026](https://chambers.com/practice-guides/guides/data-protection-privacy-2026/pakistan/law-and-practice), [Global Legal Post](https://www.globallegalpost.com/lawoverborders/data-protection-1072382791/pakistan-1623790143)). PECA 2016 applies. "Mandatory Data Protection Measures for Organizations Handling PII" were reportedly issued in August 2025 (**unverified**). Student results sent over SMS are plaintext at the operator level, so encrypt sensitive payloads end to end.

## Reliability in Pakistan

- **Concatenation:** supported via UDH ([D7](https://d7networks.com/sms/pakistan/)). GSM-7 gives 160 characters in a single SMS and 153 per part; UCS-2/Urdu gives 70 and 67. Parts can arrive out of order or with gaps, so the app must reassemble on its own sequence numbers, not trust UDH alone. Some older feature phones and SIM-overwriting gateways mangle UDH (general industry knowledge, **unverified** for PK).
- **Grey routes:** all four (now three) operators have deployed SMS firewalls against grey routes ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta)). Very cheap international offers likely use grey routes, which risks silent drops or rewritten sender IDs.
- **Priority:** transactional traffic gets higher routing priority ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta)).
- **Delivery rates and latency:** no published Pakistan-specific figures were found (**unverified**). Measure with delivery reports (DLRs) during a pilot. Uganda's mTrac reports nearly 80% of facilities reporting complete data on time ([UNICEF mTrac](https://www.unicef.org/uganda/what-we-do/mtrac)).
- **Handsets and coverage:** about 96% of households own a mobile phone. Smartphone adoption is about 68% (GSMA via PTA), and about 40% of users are still on feature phones per PMPMA (date unclear). Only about 29% used mobile internet (GSMA 2025) ([Dawn](https://www.dawn.com/news/1956789), [GSMA](https://www.gsma.com/newsroom/press-release/unlocking-pakistans-digital-future-gsma-highlights-opportunities-and-progress-at-digital-nation-summit-islamabad/), [Dawn Economic Survey 2025-26](https://www.dawn.com/news/2007210/economic-survey-2025-26-digital-economy-grows-as-it-sector-posts-gains)). An app-based receiver only reaches the smartphone segment. Feature-phone users would need plain-text SMS or USSD.

## Alternatives comparison

| Channel | Cost (PK) | Reach (feature phones?) | Bandwidth | Two-way | Setup effort |
|---|---|---|---|---|---|
| **Structured SMS + app (this idea)** | Rs ~1–4/segment (local A2P) | App needs an Android smartphone. Raw SMS reaches feature phones too | ~140 bytes/segment; practical 1–5 KB/message | Yes (long code / short code) | Medium: sender registration, aggregator, Android SMS permission policy |
| USSD | Per-session, operator-negotiated; no PK rates found. India's benchmark is INR 0.50/session | **Yes**, all phones | 182 characters per screen, session-based | Yes (interactive menus) | **High**: MNOs reportedly give USSD access mainly to partner banks ([ITU DFS report](https://www.itu.int/en/publications/Documents/tsb/2017-DFS-TechInnovationCompetition/files/basic-html/page194.html)) |
| IVR / voice | Per-minute, via quote (**unverified**) | **Yes**, plus low-literacy users | Very low for data, good for audio lessons | Yes (DTMF / voice) | Medium |
| WhatsApp Business API | ~$0.015 utility; Rs 1+ via resellers | No (smartphone plus data) | High (media, 4,096 characters) | Yes | Low–medium (Meta verification, templates) |
| Cell broadcast | Not commercially available; PTA's national CB warning system is in a Jan 2026 draft plan | Yes | 1–15 pages × 93 characters | No | Not available to third parties ([ProPakistani 2026-01-16](https://propakistani.pk/2026/01/16/pta-prepares-national-disaster-telecom-plan-to-strengthen-emergency-response/)) |
| Data-over-sound (e.g. over a voice call, radio, or a speaker) | Cost of a call or broadcast | Partial (needs an app to decode) | Very low (~10s–100s bps) | Hard | High, niche |
| Offline-first sync (cache, sync when 2G/3G/4G briefly appears) | Data cost only (a few Rs per MB) | Smartphone only | High | Yes | Medium; **the best default** |
| Bluetooth / Wi-Fi Direct mesh, sneakernet (one teacher syncs in town and shares at school) | Free | Smartphone only | High locally | Yes (delayed) | Medium–high; UX-fragile |

Recommended architecture: offline-first app, with data sync as the primary path and structured SMS as a fallback for small, time-critical payloads. Teachers' replies would go via a long code or short code, or queue for sync. USSD and IVR are the channels to consider for feature-phone users.

## Use cases where this pattern wins

Structured SMS wins when the payload is **small, structured, time-sensitive, and needed by people with no reliable data**:
- Teachers: the weekly timetable or lesson-plan *pointers* (lesson IDs that point to content pre-loaded in the app, not full text), quiz answer keys, exam schedules, results summaries, and district circulars with acknowledgement.
- Upload: daily attendance counts, assessment scores coded as `ATT 23 21 2`, or stock and textbook reports.
- Health: case counts, stock-outs. Agriculture: prices and weather advisories.

Reference IDs are the key trick. Ship bulky content once, by data or SD card, then send small SMS updates that tell the app which content to show.

### Real deployments using structured SMS

- **Uganda mTrac (health):** RapidSMS-based. Health workers send weekly coded SMS that mirror the HMIS 033B paper form. 52,946 health workers at 5,684 facilities (2018); nearly 80% of facilities reported complete data on time in Q2 2016 ([SDSN TReNDS case study](https://files.unsdsn.org/CaseStudy_mTRAC_Sept2018.pdf), [UNICEF](https://www.unicef.org/uganda/what-we-do/mtrac), [PMC3122339](https://pmc.ncbi.nlm.nih.gov/articles/PMC3122339)).
- **Uganda EduTrac (education):** the Ministry of Education and UNICEF run free SMS polls of head teachers and teachers on attendance and school data. About 10,000 reporters in more than 3,800 schools across 37 districts. Handover to the ministry was weaker than planned ([UNICEF](https://www.unicef.org/uganda/what-we-do/edutrac), [World Bank blog](https://blogs.worldbank.org/edutech/using-mobile-phones-collect-data-education-sector-uganda), [GitHub edtrac](https://github.com/unicefuganda/edtrac/blob/master/README.md)).
- **Eneza Education (Kenya and others):** SMS/USSD lessons and quizzes on feature phones for about $0.03/day. 61% of surveyed users were on feature phones; there are self-reported learning gains ([GSMA snapshot](https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2021/02/GSMA_Eneza-Snapshot_4pg_FA_ACCESSIBLE.pdf), [Pioneers Post](https://pioneerspost.com/news-views/20210104/the-largest-classroom-africa-how-text-messages-mean-millions-of-children-can)).
- **Pakistan, Sindh school committees (World Bank SIEF RCT):** 287 schools, 2013–16. Text-messaging platforms were the most effective approach for improving school functioning and teacher availability. It led the Education Secretary to start an SMS initiative linking teachers, students, and parents ([World Bank SIEF](https://www.worldbank.org/en/programs/sief-trust-fund/brief/community-engagement-for-school-committees-in-pakistan)).
- **Pakistan, Punjab eLearn (NBER RCT):** included interactive SMS review questions, but that component was "barely implemented", which is a lesson about operational follow-through ([NBER w25704](https://www.nber.org/papers/w25704.pdf)).
- **Pakistan, SMS GIRL (World Bank):** an RCT with 5,898 families in Punjab. Texts to keep girls learning did not reverse re-enrollment decisions ([World Bank PDF](https://thedocs.worldbank.org/en/doc/1502894fceef79f496042189cb2b1946-0090052023/original/5-Pakistan-SMS-GIRL-SIEF-Impact.pdf)). One-way nudges alone have limits.
- **Pakistan, Jazz Bakhabar Kissan (agriculture):** about 1M SMS a day to about 3M subscribed farmers (undated Jazz-linked figures) ([PhoneWorld](https://www.phoneworld.com.pk/bakhabar-kissan-the-digital-hub-for-agriculture-is-now-a-community-of-3m-subscribers/), [Zong BKK](https://www.zong.com.pk/vas/bakhabar-kissan)).
- **Pakistan, NDMA and Jazz location-based SMS flood alerts (2025):** more than 300M early-warning SMS sent. Shows operator-scale geo-targeted SMS is feasible with government partnership ([ProPakistani 2025-07-10](https://propakistani.pk/2025/07/10/new-sms-alerts-will-warn-you-if-floods-are-coming/), [Business Recorder](https://www.brecorder.com/news/amp/40383668)).

## Sources

- Twilio PK pricing: https://www.twilio.com/en-us/sms/pricing/pk ; via https://close.com/telephony-pricing/pakistan ; https://textbee.dev/sms-pricing/twilio/pk
- Plivo PK: https://www.plivo.com/sms/pricing/pk/
- D7 Networks PK: https://d7networks.com/sms/pakistan/
- Infobip: https://www.infobip.com/pricing/sms ; https://www.infobip.com/docs/essentials/mena-registration/pakistan-letter-of-authorization-loa-guidelines.md
- SendPK: https://sendpk.com/
- sent.dm PK pricing: https://sent.dm/en/resources/sms-pricing/pakistan-sms-pricing
- Telerivet PK compliance (Jan 2026): https://www.telerivet.com/blog/pakistan-sms-compliance-pta
- Clickatell PK: https://clickatell.com/sms-country-regulations/pakistan ; LINK Mobility: https://docs.linkmobility.com/regulatory-guidelines/sender-id/pakistan ; Insider One: https://academy.insiderone.com/docs/pakistan-sms-guideline.md ; Twilio guidelines: https://www.twilio.com/guidelines/pk/sms (403 on fetch; content via search)
- PTA spam proposals 2019: https://propakistani.pk/2019/10/25/pta-suggests-new-regulations-to-put-an-end-to-spam-calls-sms/
- PTA short code SOP 2025: https://www.pta.gov.pk/assets/media/2025-04-29-sop_allocation_short_code_content_based_services.pdf
- Corporate SMS market: https://www.brecorder.com/news/amp/40423992
- Jazz T&Cs: https://stagging.jazz.com.pk/Jazz-T&Cs-Combine.pdf ; bundles: https://propakistani.pk/packages/jazz-weekly-whatsapp-bundle/ ; https://www.phoneworld.com.pk/zong-sms-packages-daily-weekly-monthly-prepaid-postpaid/
- PTCL–Telenor: https://profit.pakistantoday.com.pk/2026/01/01/ptcl-closes-telenor-deal-rises-to-second-largest-telecom/ ; https://www.thenews.pk/print/1423446-telenor-pakistan-completes-merger-into-ptml
- PDP Bill: https://chambers.com/practice-guides/guides/data-protection-privacy-2026/pakistan/law-and-practice ; https://www.globallegalpost.com/lawoverborders/data-protection-1072382791/pakistan-1623790143 ; https://privacyinternational.org/news-analysis/5090/privacy-international-raises-concerns-regarding-pakistans-personal-data
- WhatsApp pricing: https://developers.facebook.com/docs/whatsapp/pricing ; https://propakistani.pk/2026/09/15/meta-charges-pakistan-11x-more-than-india-for-whatsapp-business-messages/ ; https://chatmaxima.com/whatsapp-api-pricing/pakistan/
- Handsets: https://www.dawn.com/news/1956789 ; https://www.gsma.com/newsroom/press-release/unlocking-pakistans-digital-future-gsma-highlights-opportunities-and-progress-at-digital-nation-summit-islamabad/ ; https://www.dawn.com/news/2007210/economic-survey-2025-26-digital-economy-grows-as-it-sector-posts-gains
- Cell broadcast / alerts: https://propakistani.pk/2026/01/16/pta-prepares-national-disaster-telecom-plan-to-strengthen-emergency-response/ ; https://propakistani.pk/2025/07/10/new-sms-alerts-will-warn-you-if-floods-are-coming/ ; https://www.brecorder.com/news/amp/40383668
- USSD: https://www.itu.int/en/publications/Documents/tsb/2017-DFS-TechInnovationCompetition/files/basic-html/page194.html
- mTrac: https://files.unsdsn.org/CaseStudy_mTRAC_Sept2018.pdf ; https://www.unicef.org/uganda/what-we-do/mtrac ; https://pmc.ncbi.nlm.nih.gov/articles/PMC3122339
- EduTrac: https://www.unicef.org/uganda/what-we-do/edutrac ; https://blogs.worldbank.org/edutech/using-mobile-phones-collect-data-education-sector-uganda ; https://github.com/unicefuganda/edtrac/blob/master/README.md
- Eneza: https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2021/02/GSMA_Eneza-Snapshot_4pg_FA_ACCESSIBLE.pdf ; https://pioneerspost.com/news-views/20210104/the-largest-classroom-africa-how-text-messages-mean-millions-of-children-can
- Pakistan education SMS studies: https://www.worldbank.org/en/programs/sief-trust-fund/brief/community-engagement-for-school-committees-in-pakistan ; https://www.nber.org/papers/w25704.pdf ; https://thedocs.worldbank.org/en/doc/1502894fceef79f496042189cb2b1946-0090052023/original/5-Pakistan-SMS-GIRL-SIEF-Impact.pdf
- Bakhabar Kissan: https://www.phoneworld.com.pk/bakhabar-kissan-the-digital-hub-for-agriculture-is-now-a-community-of-3m-subscribers/ ; https://www.zong.com.pk/vas/bakhabar-kissan
