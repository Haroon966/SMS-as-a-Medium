# 09 — Pakistan's mobile operators, one by one (for SMS + voice education delivery)

Research date: 2026-12-11. Prices, policies and subscriber figures are date-stamped and change often.
Anything marked **unverified** comes from a single low-authority source, a search snippet I could not
open, or my own inference. This file adds operator-by-operator detail to `findings/04`. **Audience: teachers in remote areas; sender in Pakistan; domestic routes only** (international APIs are out of scope) (gateways, PTA
rules, aggregator prices). It does not repeat 04's price tables. IVR (05), education evidence (06),
remote coverage/users (07) and delivery cost models (08) are covered elsewhere.

## Summary

1. **Pakistan now has three national operators plus SCOM.** Shares are Jazz ~36.3%, PTML (Ufone and
   ex-Telenor) ~36.0%, Zong ~26.6% and SCOM ~1%, out of 212.5M subscriptions (Oct 2026). About 50M
   subscriptions are **not** on 3G/4G, i.e. 2G-only or voice/SMS-only. That is the keypad-phone teacher audience.
2. **Telenor Pakistan no longer exists as a company.** It was amalgamated into PTML (Ufone) on about
   1 July 2026. Telenor SIMs, packages and brand still run for now. Billing and SIM migration are
   "at a later stage". A rebrand of both brands to **e&** is reported but unconfirmed.
3. **Onic** (Ufone's digital brand) was ordered by PTA on 2026-09-11 to stop new sales as an
   unlicensed MVNO. PTML is challenging this in court. Do not plan on Onic SIMs.
4. **Every operator sells bulk SMS. Zong publishes the most:** corporate bulk SMS over SMPP/HTTPS
   with Urdu and two-way support, and **Bulk Voice Messages** at 100k+ calls/hour with multi-level IVR,
   TTS and 24-question polls. No operator publishes prices. All are quote-only.
5. **Consumer SMS bundles are very cheap** (e.g. Telenor 10,000 SMS/month for Rs 60). But PTA has
   told operators to suspend SMS for anyone sending **200 identical SMS within 15 minutes**
   (2012/2014 directive). Forum reports describe SIMs blocked after ~100-message blasts. A personal SIM
   is fine for a small two-way pilot and wrong for broadcast.
6. **On the phone:** numbers on Android's system block list are dropped **before** any app sees them
   (AOSP source). Google Messages or Truecaller marking a message as "spam" does **not** stop the
   `SMS_RECEIVED` broadcast to other apps. Operator firewall drops never reach the phone at all.

## Market snapshot (PTA data via press, Oct 2026)

| Operator | Owner | Subs (Oct 2026) | Share | 3G/4G subs | 3G/4G as % of own base | Source |
|---|---|---|---|---|---|---|
| Jazz | VEON (PMCL) | 77.2M | 36.3% | 59.7M | 77% | [Bol News, 2026-11-20](https://bolnews.com/business/pakistans-mobile-subscriber-base-grows-047-to-2125-million-in-october) |
| PTML: Ufone + ex-Telenor | PTCL (e& group) | 76.5M | 36.0% | 53.6M | 70% | same |
| Zong | CMPak (China Mobile) | 56.5M | 26.6% | 47.4M | 84% | same |
| SCOM | SCO (Army/federal govt) | ~2.1M | ~1% | 2.0M | ~95% | [ProPakistani, Sep 2026 data](https://propakistani.pk/2026/10/31/ufone-nearly-reaches-jazz-as-pakistans-mobile-subscribers-cross-211-million/) |
| **Total** | | **212.5M** | | **162.6M** | ~77% | Bol News |

- **About 50M subscriptions (212.5M − 162.6M) are not 3G/4G subscribers.** These are mostly
  2G-only devices or SIMs with no data plan. PTML has the largest share proportionally: about 30% of
  its base, roughly 23M. That is my inference from the table above.
- Before the merger, the July 2026 split was Telenor 21.06% and Ufone 14.97%
  ([TechJuice](https://www.techjuice.pk/pakistan-cellular-market-share-july-2026/)). Telenor was the
  bigger half of PTML and historically strong in rural areas and GB/AJK.
- Network generations: Jazz switched off 3G nationwide on 2024-11-18 and now runs **2G + 4G**
  ([ProPakistani 2024-11-18](https://propakistani.pk/2024/11/18/jazz-sunsets-3g-in-support-of-its-4g-for-all-vision-marking-50-million-4g-subscribers-and-driving-digital-transformation/)).
  - I found no 2G shutdown announced by any operator. Zong and Ufone 3G sunsets were also not found (**unverified** absence).
  - 5G licences went to Jazz, Zong and Ufone in March 2026 ([Profit 2026-03-20](https://profit.pakistantoday.com.pk/2026/03/20/pta-issues-5g-licences-to-three-operators-rollout-begins-in-phases)).
  - 5G is irrelevant to remote teachers on keypad phones. **2G voice/SMS remains the delivery layer for this project.**

## Operator profiles

### 1. Jazz (PMCL, VEON)

- **Size and coverage:** #1 by a hair: 77.2M subscribers, 59.7M on 3G/4G (Oct 2026). Network is 2G + 4G since 2024.
  - In PTA's Q2 2026 AJK/GB survey Jazz came **last**. Its 4G failed in Astore (46% signal confidence against a 90% target), and its SMS success rate was 96% at one site against a 99% benchmark ([ProPakistani 2026-09-21](https://propakistani.pk/2026/09/21/top-performing-telcos-in-ajk-and-gilgit-ranked-in-pta-survey/)).
  - Nationally, Jazz led overall in PTA's Q4 2025 20-city survey, which included Quetta, Gwadar and KP towns ([PTA Q4 2025 report](https://www.pta.gov.pk/assets/media/2026-03-05-Final-Report-Q4-2025---27-02-2026.pdf), via [Business Recorder](https://www.brecorder.com/news/40429819)).
- **Business messaging:**
  - Jazz Business lists "Messaging Solutions" and a Campaign Management Tool for bulk SMS. It claims 25,000+ business customers ([Jazz Business](https://jazz.com.pk/business), [Jazz × Bykea release](https://www.jazz.com.pk/business/bykea-onboards-jazz-as-its-business-solutions-partner/)).
  - Jazz has a dedicated A2P team working with aggregators ([PMCL job post](https://apply.workable.com/pakistan-mobile-communication-limited-pmcl/jobs/view/E9F5CD41AE.md)).
  - Alphanumeric sender IDs must be pre-registered; unregistered ones are overwritten ([Clickatell](https://clickatell.com/sms-country-regulations/pakistan)).
  - No public price. No public voice-broadcast or robocall product page was found (**unverified** absence). Business helpline 03000-160-160 (via search result).
- **Precedent:** Jazz has the strongest record of SMS delivery at scale with government.
  - NDMA location-based flood alerts: 300M+ SMS (see 04).
  - Bakhabar Kissan agri SMS/voice (see 04).
  - SMS adult female literacy with I-SAPS in KP: 4,000+ women, GSMA award 2013 ([ProPakistani 2016](https://propakistani.pk/2016/12/07/jazz-saps-showcase-potential-mobile-adult-female-literacy-program/)).
  - Earlier Mobilink–UNESCO–Bunyad SMS literacy pilot ([ProPakistani 2010](https://propakistani.pk/2010/03/25/mobilink-unesco-driving-female-literacy-through-connectivity/)).
  - Jazz Smart Schools: 75 girls' schools in Islamabad ([PhoneWorld](https://www.phoneworld.com.pk/jazz-smart-school-program/)).
- **Consumer SMS bundles:** weekly 1,500 SMS + 25MB for Rs 34. The listing warns "fair-usage... limits may apply" ([ProPakistani, updated 2026-10-06](https://propakistani.pk/packages/jazz-weekly-whatsapp-bundle/)). Monthly SMS bundle prices conflict across sites (Rs 123–347): **unverified**. Jazz raised bundle prices on 2026-05-01 ([Pakistan Observer](https://pakobserver.net/jazz-internet-packages-prices-increased-from-may-1-2026-check-new-rates/)).
- **Bulk sending on a personal SIM:** a "~200 SMS/hour per SIM" cap is reported only by a low-quality site (**unverified**).

### 2. Zong (CMPak, China Mobile)

- **Size and coverage:** 56.5M subscribers, with the highest proportion on 3G/4G (84%). 2G/3G/4G/5G. In the AJK/GB Q2 2026 survey Zong was **second** on SMS (10/10 KPIs) and shared second on 4G coverage ([ProPakistani 2026-09-21](https://propakistani.pk/2026/09/21/top-performing-telcos-in-ajk-and-gilgit-ranked-in-pta-survey/)).
- **Corporate Bulk SMS (CBS)** ([zong.com.pk](https://www.zong.com.pk/business/corporate-bulk-sms), checked 2026-12-11):
  - Web portal plus **SMPP and HTTPS APIs**.
  - **One-way and two-way all-net messaging**, i.e. delivered to every Pakistani network.
  - Scheduling, templates, flash SMS.
  - English, **Urdu** and Chinese.
  - "Transactional and promotional".
  - Price by quotation only. The historic rate was Rs 0.10/SMS with a 100k minimum (2013, outdated).
- **Bulk Voice Messages (BVM)** ([zong.com.pk](https://www.zong.com.pk/business/bulk-voice-messages)):
  - **100k+ calls per hour** with retries for unanswered calls.
  - **Multi-level IVR**, polls and surveys of up to 24 questions with skip logic.
  - TTS engine, API trigger and reporting.
  - "Cross-operator", i.e. calls go to every network.
  - Price by quote. TTS languages not listed, so Urdu TTS is **unverified**.
  - This is the only published operator robocall/IVR-broadcast product I found. **It is directly relevant to audio lesson guides for teachers on keypad phones.**
- **Ersaal Hub:** a VAS SMS scheduler and broadcast tool ([zong.com.pk](https://www.zong.com.pk/vas/ersaal-hub)).
- **Sender ID:** Zong supports alphanumeric sender IDs but **not numeric-only** ones ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta)).
- **Consumer SMS bundles:**
  - Monthly: 500 SMS/day + 30MB/day for Rs 150 ([ProPakistani, updated 2026-05-16](https://propakistani.pk/packages/zong-monthly-sms-whatsapp-bundle/)).
  - Daily: "BOLO SMS" unlimited at Rs 3 + tax ([MobileMall](https://mobilemall.co/blog/zong-sms-packages/), **unverified**).
- **Fine history:** PTA fined Zong Rs 116M for illegal SIM issuance (2026) ([PhoneWorld](https://www.phoneworld.com.pk/pta-fines-zong-rs116-million-illegal-sim-issuance-cnic/)). This is a reminder that SIM/CNIC compliance is actively enforced.

### 3. PTML: Ufone (and ex-Telenor), including the merger status

- **Merger status, as of Dec 2026:**
  - PTCL completed its purchase of Telenor Pakistan on 2025-12-31.
  - The Islamabad High Court approved the amalgamation, and **Telenor Pakistan ceased to exist as a legal entity on about 1 July 2026** ([Dawn 2026-07-01](https://www.dawn.com/news/2012241), [ProPakistani 2026-07-02](https://propakistani.pk/2026/07/02/telenor-pakistan-formally-amalgamates-into-ptml-following-statutory-approvals/)).
  - The radio networks are being merged city by city. Karachi, Hyderabad and Faisalabad were shared first. **Billing, balance loading and Telenor SIM migration come "at a later stage"**. Telenor SIMs and products stay on sale until a final decision (Dawn, same).
  - A rebrand of both brands to **e&** is reported "by sources" and is unconfirmed ([PhoneWorld](https://www.phoneworld.com.pk/telenor-ufone-merger-ihc-approved-e-and-brand-2026/)).
  - **In practice in late 2026, the Telenor brand, SIMs and USSD menus still work separately from Ufone's, while sharing a merging radio network.** Re-test after each migration step.
- **Size and coverage:** 76.5M combined subscribers, 53.6M on 3G/4G (Oct 2026). Ufone said about 4M of ~74M might churn ([Dawn](https://www.dawn.com/news/2012241)).
  - Telenor historically had the biggest operator base in AJK/GB after SCOM: 2.3M+ subscribers in an older, undated report ([Dawn](https://www.dawn.com/news/1677647/ajk-gb-phone-network-bigger-than-rest-of-pakistan)).
  - Telenor won the USF Chagai/Nushki 4G contract (2021). Ufone 4G is a USF partner for Sindh and Balochistan ([PID](https://pid.gov.pk/site/press_detail/23023)).
  - USF Balochistan programme: 3,793 mauzas across 31 projects as of May 2026, operator split not published ([INP WealthPK](https://www.inp.net.pk/news-detail/inp-wealthpk/over-4m-people-connect-to-broadband-services-in-balochistans-remote-areas)).
  - Telenor came **last** nationally in the Q4 2025 PTA QoS survey ([Business Recorder](https://www.brecorder.com/news/40429819)).
- **Business messaging:**
  - Ufone sells a web-based bilingual bulk SMS / group SMS tool and Corporate CRBT ([Ufone Business](https://www.ufone.com/business/?p=23), [?p=22](https://www.ufone.com/business/?p=22)). No published API or price.
  - **Ufone and Telenor replace alphanumeric sender IDs with numeric ones** on some aggregator routes ([Clickatell](https://clickatell.com/sms-country-regulations/pakistan)).
  - GMS is reported as the exclusive A2P partner for both ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta)). Whether that survives the merger is **unverified**.
- **Education and agri precedent (Telenor):**
  - **Khushaal Zamindar**, a voice/IVR agri advisory service, reported 2.5M users of whom ~20% were women. A GB/Chitral weather/crop component reached 64k farmers ([GSMA case study](https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2017/07/Khushaal-Zamindar-A-mobile-agriculture-service-by-Telenor-Pakistan.pdf), [GSMA blog](https://www.gsma.com/mobilefordevelopment/resources/telenor-pakistans-voice-based-agricultural-service-khushaal-zamindar-goes-viral/)).
  - Successor platform: **Khushaal Watan** ([Express Tribune](https://tribune.com.pk/story/2332282/entertainment)).
  - Urdu AI voice bot **"Kissan Dost Bashir"** ([Arab News](https://www.arabnews.pk/node/2641002), [APP](https://www.app.com.pk/?p=1198898)).
  - This is the closest operator precedent to **voice-first content for low-literacy rural users**. Whether these services survive the PTML integration is **unverified**.
- **Consumer SMS bundles:**
  - Telenor monthly: 10,000 SMS + 300MB WhatsApp for Rs 60 incl. tax (`*345*363#`) ([ProPakistani, updated 2026-05-19](https://propakistani.pk/packages/telenor-monthly-sms-package/)).
  - Ufone weekly: 1,200 SMS for Rs 10 + tax (send SUB to 608) ([ProPakistani](https://propakistani.pk/packages/ufone-sms-packages/)).
  - Ufone 14-day: 10,500 SMS for Rs 39.33 + tax.
  - Other Ufone prices conflict across sites (**unverified**).
  - Whether existing packages continue after the merger: [ProPakistani 2026-07-06](https://propakistani.pk/2026/07/06/can-existing-ufone-telenor-packages-continue/).

### 4. Onic (Ufone digital brand)

- App/eSIM-first brand on the Ufone network, launched 2023. It claims nationwide 4G and some 5G in big cities ([onic.pk](https://onic.pk/blogs/what-is-onic)).
- **PTA order of 2026-09-11:** stop new sales, SIM/eSIM issuance and marketing. PTA ruled Onic is an MVNO without authorisation and gave 3 months to migrate users ([Dawn](https://www.dawn.com/news/2030159), [ProPakistani 2026-09-15](https://propakistani.pk/2026/09/15/pta-halts-purchase-of-onic-sims/)).
- PTML has gone to court ([PhoneWorld](https://www.phoneworld.com.pk/ptml-pta-onic-shutdown-order-court/)). No reversal was found as of 2026-12-11.
- **Irrelevant for remote teachers on keypad phones.** Smartphone/eSIM-oriented and legally frozen.

### 5. SCOM (Special Communications Organization: AJK and Gilgit-Baltistan)

- **Size:** ~2.1M subscribers, ~1% national (Sep 2026). Almost all of them are on 3G/4G.
  - Older, undated figures put SCOM at 1.07M of 2.38M broadband subscribers in AJK/GB, ahead of Telenor at 0.8M ([Dawn](https://www.dawn.com/news/1677647)).
- **Quality:** best operator in AJK/GB.
  - **First in every category** of PTA's Q2 2026 survey, including 4G coverage and SMS (12/12 KPIs) ([ProPakistani 2026-09-21](https://propakistani.pk/2026/09/21/top-performing-telcos-in-ajk-and-gilgit-ranked-in-pta-survey/), [Digital Pakistan](https://digitalpakistan.pk/pta-survey-shows-scom-leads-ajk-gb-network-quality/)).
  - Building 47 new 4G towers in GB/AJK, 11 live, due Dec 2026 ([Dunya](https://dunyanews.tv/en/Technology/946916-4g-expansion-underway-to-boost-digital-connectivity-in-ajk-gb-)).
  - 5G trials at 7 sites, 2026-09-19 ([Radio Pakistan](https://radio.gov.pk/19-09-2026/sco-activates-trial-5g-services-across-seven-locations-in-ajk-gb)).
- **Business messaging:** no published corporate SMS or voice product was found. An aggregator lists SCOM as reachable with "flexible" per-message pricing ([Messaggio](https://messaggio.com/messaging/carriers/pakistan/scom/)). Contact via sco.gov.pk.
- **Consumer SMS:** a 2024 student package offered 5,000 all-net SMS for Rs 300/month ([skardu.pk, 2024-04-22](https://skardu.pk/?p=6050), **unverified**, may be outdated).
- **Why it matters:** in GB and AJK, SCOM is often the only or best signal. **Any aggregator must confirm it delivers to SCOM numbers** (prefix 0355). National-operator-only routes will miss these users.

### 6. MVNOs and others

- **No licensed MVNO operates in Pakistan (as of Dec 2026).** PTA's Onic ruling treats an MVNO as requiring separate authorisation, and none is reported as licensed ([Pakistan Observer](https://pakobserver.net/?p=776569)). No regional operators exist besides SCOM.
- **Historic names:** Warid merged into Jazz in 2016. Instaphone and Paktel are long gone. **PTCL's corporate SMS** is sold via Ufone retail ([search result: PTCL corporate SMS](https://propakistani.pk/?p=49565), **unverified** detail).

## Regulatory layer that applies to all operators

These items add to 04's coverage of the DNCR and sender-ID rules.

| Item | What it says | Source / status |
|---|---|---|
| **200-in-15-minutes rule** | Operators must suspend SMS for a user sending **200 identical SMS in <15 min**. Restored by affidavit; a repeat offence means a permanent block. Blank SMS also count. | PTA directive, [ProPakistani 2012](https://propakistani.pk/2012/05/02/sms-spammers-to-face-service-suspension/amp/), [ProPakistani 2014](https://propakistani.pk/2014/02/28/spam-message-senders-to-be-punished-through-service-blockage/amp/). Current enforcement level **unverified**. |
| Bulk consumer packages | Proposed: operators to stop selling "bulk SMS packages" unless PTA-approved | [PTA consultation paper](https://www.samenacouncil.org/initiatives/open_consultations/PTA-cons_paper_spam_msgs_calls.pdf). Adoption **unverified**. |
| Promotional time window | Operator promos only 09:00–21:00 under the 2009 regulations SOP | Same consultation paper |
| Opt-in + opt-out | Since 2022, promotional SMS only to opted-in users, via registered CVAS/operators, with an unsubscribe option. PECA s.25 fine Rs 50k–1M. | [Digital Rights Monitor 2022-06-23](https://digitalrightsmonitor.pk/pta-restricts-telemarketers-with-promotional-text-messages/), [ProPakistani 2022-06-27](https://propakistani.pk/2022/06/27/pta-finally-puts-an-end-to-promotional-sms-spam/amp/) |
| Consumer short codes | **9000**: forward spam (sender's number + message), ~Rs 0.10. **3627**: DNCR ("reg"). **\*420#**: block nuisance numbers. 668: SIMs on your CNIC. 8484: device check. | [PhoneWorld, updated 2025-05-23](https://www.phoneworld.com.pk/pta-consumer-service-short-codes-every-mobile-user-in-pakistan-should-know/) |
| Content short codes | 4-digit 8xxx/9xxx, after CVAS registration, plus a separate SLA with **each** operator. No spam allowed. | [PTA SOP 2025-04-29](https://www.pta.gov.pk/assets/media/2025-04-29-sop_allocation_short_code_content_based_services.pdf) |
| SIM limits | Max 5 voice + 3 data SIMs per CNIC. The owner is liable for misuse. ~691k illegal SIMs blocked Jan–Jul 2026. | [Dawn](https://www.dawn.com/news/1963304), [ProPakistani 2026-08-04](https://propakistani.pk/2026/08/04/pta-blocks-over-18-lac-phone-sims-in-7-months/) |
| Toll-free 0800 | Calls to 0800 numbers made **free from mobiles** (Feb 2026). Useful for a toll-free IVR lesson line. | [ARY 2026-02-10](https://arynews.tv/mobile-toll-free-calls-new-pta-announcement), [PTA notice](https://www.pta.gov.pk/category/pta-enables-free-calling-to-toll-free-%280800%29-numbers-for-mobile-subscribers-899892953-2026-02-11) |
| Firewalls | All operators run SMS firewalls against grey routes and spam | [Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta) |
| USSD | No PTA process found for non-bank USSD codes. In practice it is negotiated with each operator, mostly banks and partners. | [PTA SOP](https://www.pta.gov.pk/assets/media/2025-04-29-sop_allocation_short_code_content_based_services.pdf), [ITU](https://www.itu.int/en/publications/Documents/tsb/2017-DFS-TechInnovationCompetition/files/basic-html/page194.html). **unverified** |

**Is receiving free?**
- Pakistan moved to **calling-party-pays** in 2000–01, so the receiver pays nothing for domestic incoming calls ([RCR Wireless 2000](https://rcrwireless.com/20001113/archived-articles/pakistan-moves-to-cpp-regime)).
- Receiving SMS is likewise free in normal practice. I found **no current operator page stating this explicitly**, so treat it as **unverified but universally assumed**. Collect-call products such as Zong Yaari Call exist as the opt-in exception ([Zong](https://www.zong.com.pk/vas/yaari-call)).
- **Implication:** pushing SMS and outbound IVR calls costs the teacher nothing. Teachers' replies and dial-ins cost them money unless a toll-free/0800 or zero-rated short code is used.

## Sending from a private SIM with a package (consolidated)

| | Evidence |
|---|---|
| **Pro: very cheap** | Rs 0.006–0.02 per SMS on bundles (Telenor 10k/Rs 60; Jazz 1,500/Rs 34; Ufone 1,200/Rs 10+tax). That is 100–600× cheaper than A2P at Rs 3.8 (04). |
| **Pro: no registration** | Works today, and replies come back to the same SIM. Fine for a 20–50 teacher pilot, a test harness, or two-way Q&A with known teachers. |
| **Pro: trusted sender** | A normal 03xx number that people recognise, and that keypad phones show plainly. |
| **Con: hard cap** | 200 identical SMS in 15 min leads to SMS suspension, then a permanent block on repeat (PTA directive above). Personalising each text may dodge "identical" but is clearly against the intent. |
| **Con: on-net only and FUP** | Many bundles are on-net only, or have off-net sub-limits (e.g. Telenor "on-net" variants, [mobilemall](https://mobilemall.co/blog/telenor-sms-packages/)). "Fair-usage" clauses let the operator stop the bundle ([Jazz T&Cs](https://stagging.jazz.com.pk/Jazz-T&Cs-Combine.pdf)). |
| **Con: P2P-for-A2P banned** | Operators prohibit P2P SIMs carrying A2P traffic (via [sent.dm](https://sent.dm/en/resources/tools/pakistan-sms-guide), Twilio guidelines). Firewalls look for this. |
| **Con: anecdotal blocks** | Forum users report SIMs blocked on several networks after 100+ message blasts ([search result: Ufone business forum, undated](https://www.ufone.com/business/?p=23), **unverified**). |
| **Con: liability and scale** | The CNIC owner is liable; max 5 SIMs per CNIC. Sending one 3-part lesson SMS a day to 10,000 teachers is 30,000 SMS. At a safe ~150 recipients per SIM per day, that needs roughly 70 SIMs (14+ CNICs). This is operationally fragile and looks like spam to PTA, and a blocked SIM means a cluster of teachers silently misses that day's lesson. |
| **Con: no delivery reports at scale, no sender ID** | Phones give per-message delivery reports, but there is no dashboard, no Urdu template management, and no branding. |

**Verdict:** a private SIM is acceptable for **pilots under about 150 recipients per SIM per day**,
spread out in time, plus **receiving replies** (an inbound modem SIM is legitimate). Anything
broadcast-scale must go through a registered aggregator or an operator corporate product.

## If messages are marked as spam: where the message dies

**(a) Operator network filter (never reaches the phone)**
- All operators run SMS firewalls ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta)). Grey-route, unregistered-sender or P2P-pattern traffic can be dropped silently, or have its sender ID rewritten (Ufone/Telenor numeric replacement, Jazz overwrite of unregistered IDs).
- The phone and app see **nothing**. The only signal is a missing or failed delivery report at the sender.
- **Mitigation:** registered route, DLR monitoring, a test SIM on each network including SCOM.

**(b) On-phone spam classification (Google Messages, Samsung Messages, Truecaller)**
- On Android, the platform first sends `SMS_DELIVER` to the **default SMS app only**. When that ordered broadcast completes, AOSP re-sends the same intent as **`SMS_RECEIVED` to all registered receivers** holding `RECEIVE_SMS`. See `InboundSmsHandler.SmsBroadcastReceiver.handleAction`: `if (action.equals(Intents.SMS_DELIVER_ACTION)) { intent.setAction(Intents.SMS_RECEIVED_ACTION); ... }` ([AOSP InboundSmsHandler.java](https://android.googlesource.com/platform/frameworks/opt/telephony/+/refs/heads/main/src/java/com/android/internal/telephony/InboundSmsHandler.java)).
- The docs say `SMS_RECEIVED_ACTION` "will be delivered to all registered receivers as a notification", except SMS carrying an SMS-Retriever hash ([Android Telephony.Sms.Intents](https://developer.android.com/reference/android/provider/Telephony.Sms.Intents)).
- The default app's own spam decision (moving the message to "Spam & blocked") is **app logic after delivery**. It does not cancel the system's `SMS_RECEIVED` broadcast.
  - Google says its spam protection can "hide them in the 'Spam & blocked' folder" ([Google Messages help](https://support.google.com/messages/answer/9327903?hl=en)).
  - Truecaller can only filter SMS when it is the default SMS app ([Truecaller support](https://truecallercare.freshdesk.com/support/solutions/articles/81000392318-how-to-make-truecaller-your-default-phone-sms-app)).
- **Conclusion:** our app still gets the message. The human user may never see it in their inbox, which matters when a teacher on a smartphone is meant to read the lesson text in the inbox.
- Caveat: OEM-modified telephony stacks (Xiaomi/Oppo/Vivo/Samsung) could differ. That is **unverified**; test on devices.

**(c) Number on the phone's system block list (BlockedNumberContract)**
- Docs: "Messages, and calls from blocked numbers are discarded by the platform" ([BlockedNumberContract](https://developer.android.com/reference/android/provider/BlockedNumberContract)).
- AOSP `InboundSmsHandler` calls `BlockChecker.isBlocked(...)`, which uses `BlockedNumberContract.SystemContract.shouldSystemBlockNumber`. Carrier, visual-voicemail and missed-call filters still run first. Then: "Now that all filters have been invoked, drop the message if it is blocked". `dropFilteredSms` **deletes it permanently** from the raw table, and `dispatchSmsDeliveryIntent` is never called.
- So **neither `SMS_DELIVER` nor `SMS_RECEIVED` is sent, and our app never sees it** (same AOSP file; [AOSP number-blocking doc](https://source.android.com/docs/core/connect/block-numbers)).
- Only the system, the default SMS app, the default dialer and carrier apps can read or write that list. Our app cannot un-block itself (BlockedNumberContract docs).
- Third-party block features (e.g. Truecaller's own list while it is the default app) behave like (b) if they only hide the message. They behave like (c) if they insert into the system provider (**unverified** per app).
- **Mitigation:** use one stable sender ID or short code, tell users never to block it, and provide an in-app "check you haven't blocked us" screen. The app can call `canCurrentUserBlockNumbers` but cannot read the list.

## Comparison table (as of 2026-12-11)

| | Jazz | Zong | Ufone (PTML) | Telenor (in PTML) | SCOM | Onic |
|---|---|---|---|---|---|---|
| Share Oct 2026 | 36.3% | 26.6% | 36.0% combined | (within PTML) | ~1% | tiny; frozen |
| 2G voice/SMS | Yes | Yes | Yes | Yes | Yes | n/a (Ufone net) |
| 3G | **Off since 2024-11** | Yes (no sunset found) | Yes | Yes | Yes | — |
| AJK/GB SMS quality, Q2 2026 | 4th (one fail) | 2nd | =3rd | =3rd | **1st** | — |
| Published bulk SMS | Yes (no detail) | **Yes: SMPP/HTTP, 2-way, Urdu** | Yes (web tool) | Via GMS (reported) | Not found | No |
| Published voice broadcast/IVR | Not found | **Yes: BVM 100k calls/h, IVR, polls, TTS** | CRBT only | Not found (Khushaal Zamindar IVR precedent) | Not found | No |
| Sender-ID behaviour | Unregistered alpha overwritten | Alpha OK, numeric-only not | Alpha → numeric | Alpha → numeric | Unknown | — |
| Cheapest consumer SMS found | 1,500/wk Rs 34 | 500/day/mo Rs 150 | 1,200/wk Rs 10+tax | 10,000/mo Rs 60 | 5,000/mo Rs 300 (2024) | — |
| Edu/agri SMS-voice precedent | **Strong** (literacy SMS, Bakhabar Kissan, NDMA alerts) | Bakhabar Kissan VAS listing | Limited | **Strong** (Khushaal Zamindar voice, Kissan Dost Bashir) | None found | — |
| Risk | Weaker in GB | Low | Merger churn, migrations | Brand and SIM migration pending | Coverage limited to AJK/GB | Legal |

## Implications for this project

1. **You need all of them, so use a multi-operator aggregator.** No single operator covers more than ~36%. Remote users split across Jazz (largest 2G base nationally), PTML/Telenor (rural legacy, Balochistan USF sites) and SCOM (GB/AJK). An aggregator with registered routes to **Jazz + Zong + PTML + SCOM** is mandatory. Confirm SCOM (0355) and ex-Telenor (034x) delivery in writing.
2. **Pilot sequence:**
   - **Zong first for voice.** BVM is the only published operator product with outbound IVR, polls and 100k calls/hour, and the teacher pays nothing to receive.
   - **Jazz for SMS scale**, given its government/NDMA precedent.
   - **SCOM for a GB/AJK pilot site.**
   - **Defer deep PTML integration until Telenor SIM/billing migration and any e& rebrand settle.** Sender-ID behaviour and A2P partner (GMS) may change mid-pilot.
3. **Talk to Telenor/PTML's Khushaal Zamindar team.** They have run an Urdu voice advisory service to millions of rural users. That makes them the natural partner for voice lessons, if the service survives the merger.
4. **Make dial-in free:** use an **0800 toll-free IVR** (free from mobiles since Feb 2026) or a zero-rated 8xxx/9xxx short code (CVAS + SLA per operator). Pushed SMS and calls are already free to receive.
5. **Private SIM:** testing and small two-way pilots only, kept under 150/day per SIM and spread out. Never broadcast from one.
6. **Spam risks:** classify lesson traffic as transactional or service with opt-in, include an opt-out, and avoid 21:00–09:00 for anything promotional. On Android, a spam label in the inbox does not hurt the app. A user **blocking** the number kills delivery to the app entirely, so onboarding must explain this.
7. **Test matrix before scaling:** 1 SIM each on Jazz, Zong, Ufone, Telenor and SCOM. Check delivery rate and latency, sender-ID rewriting, long-SMS (UDH) integrity, Urdu UCS-2, and IVR call completion. Re-test after each PTML migration step.

## Open items (unverified / to confirm by phone or quote)

- Bulk SMS and voice prices from each operator (all quote-only).
- Whether Zong BVM has Urdu TTS or needs recorded audio.
- The current enforcement level of the 200/15-min rule per operator.
- SCOM business SMS/voice products.
- Post-merger A2P partner and sender-ID policy for PTML.
- Onic court outcome.
- Explicit current operator statements that incoming SMS and calls are free.
