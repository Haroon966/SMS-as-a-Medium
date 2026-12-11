# 08 — Delivery models and economics (educational content, voice/SMS-only areas)

> **Scope update (2026-12-11):** the users are **teachers** in remote Pakistan, sending is domestic (from inside Pakistan to Pakistani numbers), and the content is **text only**: lesson plans, quizzes, notices and teacher reports, with optional small pictures. Voice, IVR and calls are **out of scope**. This file was researched before those decisions. Its per-learner SMS costs apply per teacher, and its voice material is kept for reference only. See `reports/SUMMARY.md`.

Research date: 2026-12-11. All prices are as of that date unless a source date is given. FX is about PKR 280 = USD 1 (**unverified**, same as findings/04). Anything marked **unverified** is my estimate, comes from a vendor listing I could not confirm, or comes from a search snippet only. This file builds on `02-message-format.md` (sizes, compression) and `04-gateways-cost-alternatives.md` (SMS prices, registration). `05` covers IVR in depth; here IVR is only cost-compared.

## Summary

1. **Sending lesson text by SMS costs more per learner than people expect.** A 300-character Urdu micro-lesson takes 5 UCS-2 segments. At Rs 3.80 a segment, 20 lessons a month cost **about Rs 380 (~$1.36) per learner per month**, or **Rs 3.8M a month for 10,000 learners**.
2. **Compressing the same lesson into the app saves only about 20% on short lessons** (4 SMS instead of 5). The format (model d) is worth building for structure (offline quizzes, scoring, progress), not to save money on lesson text.
3. **Pre-load + unlock is 10–12x cheaper on recurring cost.** You ship the content once (SD card, Bluetooth share or teacher's phone), and SMS carries only keys and quiz answers: about **Rs 30 a learner a month**, plus a one-off Rs 1,000–1,400 if you buy each learner an SD card. A 32 GB card holds about 64,000 lessons that include audio and images. One 50 KB image would cost about 477 SMS (Rs 1,800) to send.
4. **Voice (IVR) is the only channel that serves keypad phones and low-literacy learners.** Its cost depends almost entirely on the per-minute rate you negotiate: 60 min a month costs Rs 120 at Rs 2/min (**unverified** negotiated rate), Rs 670 at robo-call app rates, or Rs 3,000 at Twilio rates. Since **10 Feb 2026, calls from mobiles to 0800 toll-free numbers are free for the caller** ([PTA](https://www.pta.gov.pk/category/pta-enables-free-calling-to-toll-free-%280800%29-numbers-for-mobile-subscribers-899892953-2026-02-11)). That removes the learner-pays barrier for a dial-in audio lesson line.
5. **Uptake is the bigger risk, not cost.** In a Pakistan/Nepal IVR lesson RCT, only 17.1% of self-directed students listened to even one lesson; 39.5% did when a tutor phoned them as well ([IARIW 2025 paper](https://iariw.org/wp-content/uploads/2025/09/Glewwe-Hanoi.pdf)). Budget for a human (teacher or tutor) in the loop.

## 1. Delivery models

### a. Plain human-readable SMS micro-lessons (keypad phones)
- **How it works:** a scheduled Urdu (or Roman-Urdu) text, sent through a registered aggregator under a sender ID or short code (see 04).
- **Reach:** every phone, including keypad phones. About 40% of users are still on feature phones (PMPMA via [Dawn](https://www.dawn.com/news/1956789); the date is unclear).
- **Size:** Urdu forces UCS-2, which means 70 chars in a single SMS and 67 per part when concatenated ([02](02-message-format.md); [sent.dm](https://www.sent.dm/resources/pakistan-sms-guide)). A 300-char lesson (about 50–60 words) needs 5 segments. Roman Urdu fits 153 chars per part (2 segments), but it is lossy and harder for some readers to follow (02).
- **Cost:** 5 segments × Rs 3.80 ([SendPK](https://sendpk.com/), checked 2026-12) = **Rs 19 per lesson**.
- **Risks:**
  - Old keypad phones may split or garble concatenated Urdu (**unverified** for PK).
  - The channel is one-way.
  - Evidence that one-way nudges change outcomes is mixed. The SMS GIRL RCT (5,898 Punjab families) found texts did not reverse dropout ([World Bank](https://thedocs.worldbank.org/en/doc/1502894fceef79f496042189cb2b1946-0090052023/original/5-Pakistan-SMS-GIRL-SIEF-Impact.pdf)).
  - The best precedent is the UNESCO–Mobilink SMS literacy pilot. It sent 250 girls daily Urdu texts with Bunyad teachers alongside, and reported that the share graded "C" fell from 57% to 11% ([ProPakistani 2010](https://propakistani.pk/2010/03/25/mobilink-unesco-driving-female-literacy-through-connectivity/)). This is a sponsor-reported figure with no independent evaluation.

### b. Two-way SMS quiz (reply A/B/C to a short code)
- **How it works:** one question SMS (Urdu, 70 chars or fewer, so 1 segment). The learner replies `A`, `B` or `C` (or `1`/`2`/`3`) to a short code, and the server sends 1 feedback SMS.
- **Reach:** all phones. A reply of 1 ASCII char is trivial on a keypad.
- **Who pays for replies:** by default the learner pays standard P2P SMS rates, or uses a bundle (Jazz: 1,500 SMS a week for Rs 34, [ProPakistani](https://propakistani.pk/packages/jazz-weekly-whatsapp-bundle/)). Learners in remote areas often have zero balance, and then replies stop.
- **Free or reverse-billed replies:**
  - PTA allocates 4-digit 8xxx/9xxx short codes for content services ([PTA SOP 2025-04-29](https://www.pta.gov.pk/assets/media/2025-04-29-sop_allocation_short_code_content_based_services.pdf)).
  - Zero-rating is negotiated with operators; no standard price is published (**unverified**).
  - **There is a verified precedent:** in April 2020, PTA made all SMS to short code 8171 (Ehsaas registration) free on all networks, "in view of problems faced by mobile subscribers with no balance" ([PTA](https://pta.gov.pk/category/sms-to-ehsas-programme-code-8171-made-free-1559565547-2023-06-01); [PTA COVID release, 2021-03-24](https://pta.gov.pk/category/pta-continues-to-support-efforts-to-contain-covid-19-892665623-2023-06-01)).
  - Also in 2021, Ehsaas said it would bear the cost of the 8171 SMS service itself ([Radio Pakistan](https://radio.gov.pk/14-04-2021/sms-service-8171-launched-to-check-eligibility-under-ehsaas-kafaalat-programme)). So "the sponsor pays for MO" is a model that operators accept.
- **Cost (on top of a):** 2 outbound segments a lesson = Rs 7.60, plus 1 reply. That reply costs the learner about Rs 0.02 on a bundle, or the sponsor pays a negotiated rate (**unverified**).
- **Risks:**
  - Some vendors are one-way only for PK (D7, see 04).
  - Getting a short code takes PTA approval plus per-operator setup (04).
  - Punjab's eLearn SMS review-question component was "barely implemented" ([NBER w25704](https://www.nber.org/papers/w25704.pdf)), so operations matter.

### c. Pre-load + unlock (Android)
- **How it works:** a content bundle reaches the phone once. SMS then carries only short items: an unlock key, "lesson 47 is now open", the week's quiz answer key, or a tiny text correction. There are four ways to get the bundle onto the phone:
  1. An SD card handed out at school.
  2. Bluetooth or Wi-Fi Direct share from a teacher's phone (Android "Nearby Share"-style apps work offline).
  3. A one-time download when the learner is in town.
  4. Phones pre-loaded by a school or NGO.
- **Reach:** Android owners only, and only those who can be physically reached once (school, teacher, market day). Smartphone adoption is about 68% nationally, but far lower in the target areas (**unverified** for remote districts) ([GSMA](https://www.gsma.com/newsroom/press-release/unlocking-pakistans-digital-future-gsma-highlights-opportunities-and-progress-at-digital-nation-summit-islamabad/)).
- **Size math:**

| Content per lesson | Size | Lessons on a 32 GB card | SMS needed to send the same lesson (Base64url, 140 payload chars/SMS) | SMS cost @ Rs 3.80 |
|---|---|---|---|---|
| 300-char Urdu text, deflated | ~0.37 KB | tens of millions | 4 | Rs 15 |
| 1,000-char Urdu text, deflated | ~1.2 KB | tens of millions | 12 (raw UCS-2: 15 segments) | Rs 46 |
| Small diagram (WebP/JPEG) | 10 KB | ~3.2M | 96 | Rs 365 |
| Typical illustrated page | 50 KB | ~640k | 477 | Rs 1,813 |
| 3-min Urdu audio (Opus ~16 kbps) | ~360 KB | ~89k | ~3,430 | Rs 13,030 |
| Text + image + audio together | ~0.5 MB | **~64,000** | ~4,000 | ~Rs 15,000 |

  The method: deflate ratio of about 0.63 measured on Urdu in 02, plus a 14 B header and tag, × 4/3 for Base64url. Audio and image sizes are typical codec figures (**unverified**, not benchmarked). One year of content (240 lessons at 0.5 MB each) is about 120 MB. That fits on almost any phone without an SD card.
- **Hardware cost:** a 32 GB microSD costs Rs 1,000–1,400 (Kingston, [w11stop](https://w11stop.com/memory-cards/32-gb-kingston-memory-card), updated 2026-08-30). Prices vary by listing; branded cards run up to about Rs 4,000.
- **Recurring cost:** about 8 GSM-7 SMS a month (weekly unlock plus weekly answer key) × Rs 3.80 = **Rs 30**.
- **Risks:**
  - Distribution logistics: someone must visit every learner once, then again for each content refresh.
  - Card loss or theft, and malware on shared SD cards.
  - Keys get shared between learners. That is acceptable for free education content, so use the key mainly for pacing, not DRM.
  - The SMS-reading permission still needs an APK or managed install, not Google Play (01, SUMMARY).

### d. Formatted multi-part SMS into the app (original idea)
- **How it works:** the `#TA1` format from 02, which deflates UTF-8, Base64url-encodes it, splits it into 160-char parts and adds an HMAC. The app reassembles the parts and shows a formatted lesson plus an interactive quiz.
- **What fits:**
  - Text lessons: yes. A 300-char lesson is 4 SMS; 1,000 chars is 12.
  - Quizzes with answers and explanations: yes. These are where d beats a, because the app scores offline and sends one compact result SMS back.
  - Simple formatting (headings, bold, lists): yes, at a few bytes each.
  - Tiny vector or ASCII diagrams: marginal.
  - Photos and audio: **no**. A 10 KB image is 96 SMS (see the table above).
- **Cost:** 20 lessons × 4 SMS × Rs 3.80 = **Rs 304 a month**, about 20% below a. A preset Urdu dictionary might reach 2–3 SMS per lesson (**unverified**, see 02).
- **Risks:** reaches Android only, with the same install and permission hurdles as c. Delivery of 4–12 parts per lesson multiplies the chance of a missing part; NACK resends cost more. Carrier pass-through of coded SMS is still untested in Pakistan (SUMMARY open questions).

### e. IVR / missed-call callback audio (brief; see 05)
- **How it works:**
  - (i) **Push:** the system calls the learner and plays a 2–4 min Urdu, Pashto or Sindhi lesson, with a DTMF quiz at the end.
  - (ii) **Missed-call callback:** the learner rings a number, it hangs up and calls back, so the learner pays nothing.
  - (iii) **Dial-in to an 0800 number:** free for mobile callers since 10 Feb 2026 ([PTA](https://www.pta.gov.pk/category/pta-enables-free-calling-to-toll-free-%280800%29-numbers-for-mobile-subscribers-899892953-2026-02-11)). The organisation pays the inbound charges, which are **unverified** and need a quote.
- **Reach:** every phone, plus learners who cannot read. That reach is its main advantage.
- **Cost per minute (2026-12):**
  - Twilio: $0.18/min to PK mobiles ([Twilio](https://www.twilio.com/en-us/voice/pricing/pk)), about Rs 50.
  - Pakistani robo-call apps: $0.018–0.020 per answered call on a 30 s pulse ([Shopify listing](https://apps.shopify.com/robo-call-pakistan)), about Rs 11/min. That listing is English-only.
  - Zong Bulk Voice Message offers IVR and TTS, price on request ([Zong](https://www.zong.com.pk/business/bulk-voice-messages)).
  - For comparison, consumer rates are Rs 1.4–1.5/min on Telenor postpaid ([ProPakistani](https://propakistani.pk/packages/telenor-postpaid-any-network-voice-bundle-100/)), and Zong's Viamo-powered IVR line 2321 charges Rs 0.50/min + tax after 20 free min a month ([Zong](https://www.zong.com.pk/vas/zong-zikipedia)).
  - So a negotiated A2P voice rate of about Rs 2/min looks plausible, but it is **unverified**.
- **Risks:** low uptake (17–40% in the RCT cited above). Calls at bad times get dropped. Robocalls are perceived as spam. Content must be recorded in several languages.

### f. Others, in one line each
| Channel | Note |
|---|---|
| FM / community radio + SMS quiz | Cheap per learner at scale, but radio ownership is low in Pakistan, so interactive radio reach is limited ([EdTech Hub brief](https://zenodo.org/records/3885606)). In 2020 TeleSchool (TV) combined broadcast with SMS: 239M SMS promoted it ([PTA](https://pta.gov.pk/category/pta-continues-to-support-efforts-to-contain-covid-19-892665623-2023-06-01)) and it ran an SMS notification service ([World Bank](https://blogs.worldbank.org/en/education/how-can-countries-implement-low-tech-remote-learning-using-experiences-edu-radio-and-edu)). Usage dropped by Sept 2020 (same source). |
| Cell broadcast | Not available to third parties; PTA's national CB is in a 2026 draft plan (04). |
| USSD menus | Works on every phone, but operators give access mainly to banks, and there is no PK price (04). Good for quizzes if an operator partner agrees. |
| Data-over-voice / sound | Tens to hundreds of bps, needs an app; niche (04). |
| Operator VAS info line | Zong 2321 (Viamo) shows operators already run Urdu/Punjabi IVR info services ([Zong](https://www.zong.com.pk/vas/zong-zikipedia)). An education channel could ride on one. |

## 2. Cost model per learner per month

**Assumptions:**
- 20 lessons a month, each a 300-char Urdu micro-lesson.
- SMS at Rs 3.80/segment (SendPK, 2026-12), with an alternative at a Rs 1.00 negotiated rate (**unverified**).
- IVR at 3 min a lesson, so 60 min a month.
- Registration fees, staff, content production and the cost of failed or retried messages are **excluded**.

| Model | Units a month (math) | Rs/learner/mo @ Rs 3.80 SMS | @ Rs 1.00 SMS | 1,000 learners | 10,000 | 100,000 |
|---|---|---|---|---|---|---|
| a. Plain SMS lessons | 20 × 5 seg = 100 seg | **380** | 100 | Rs 0.38M | Rs 3.8M | Rs 38M |
| a + b. Lessons + quiz (Q + feedback) | 20 × (5+2) = 140 seg (+20 replies) | **532** | 140 | 0.53M | 5.32M | 53.2M |
| d. Formatted SMS into app | 20 × 4 SMS = 80 | **304** | 80 | 0.30M | 3.04M | 30.4M |
| c. Pre-load, Bluetooth/teacher share | 8 SMS (keys, answer keys) | **30** | 8 | 0.03M | 0.30M | 3.04M |
| c. Pre-load, SD card per learner (yr 1) | 8 SMS + Rs 1,400/12 card | **147** | 125 | 0.15M | 1.47M | 14.7M |
| e. IVR @ Rs 2/min (**unverified**) | 60 min × 2 | **120** | — | 0.12M | 1.2M | 12M |
| e. IVR @ ~Rs 11.2/min (robo-call app) | 60 × 11.2 | **672** | — | 0.67M | 6.72M | 67.2M |
| e. IVR @ Twilio $0.18 = Rs 50.4/min | 60 × 50.4 | **3,024** | — | 3.02M | 30.2M | 302M |

The scale columns use the Rs 3.80 SMS rate. In USD: model a is about $1.36 per learner a month, c (share) about $0.11, and IVR at a negotiated rate about $0.43.

For a reference point from another country, Eneza (Kenya) charged learners about $0.10 a week through airtime ([Engineering for Change](https://www.engineeringforchange.org/solutions/product/eneza-education/)).

Per-unit costs stay flat with scale. Volume discounts and operator deals are the only thing that changes the slope (**unverified** how large they are).

## 3. Ways to cut cost

| Lever | Status | Evidence |
|---|---|---|
| **Free 0800 dial-in for audio lessons** | **Verified** (caller side). The organisation's inbound charge is unverified | [PTA, 2026-02-10](https://www.pta.gov.pk/category/pta-enables-free-calling-to-toll-free-%280800%29-numbers-for-mobile-subscribers-899892953-2026-02-11) |
| Zero-rated reply short code (learner pays nothing) | **Precedent verified** (8171, 2020; Ehsaas bore the cost in 2021). Availability for an NGO is unverified | [PTA](https://pta.gov.pk/category/sms-to-ehsas-programme-code-8171-made-free-1559565547-2023-06-01), [Radio Pakistan](https://radio.gov.pk/14-04-2021/sms-service-8171-launched-to-check-eligibility-under-ehsaas-kafaalat-programme) |
| Operator CSR (free SMS or minutes) | **Precedent verified**: Mobilink/Jazz carried the UNESCO SMS literacy programme, later under Mobilink Foundation's "mTaleem" (2013) | [ProPakistani 2013](https://propakistani.pk/2013/05/23/mobilink-and-unesco-to-take-forward-award-winning-sms-based-literacy-program/) |
| Government-sponsored mass SMS | **Verified** for emergencies and education awareness (TeleSchool: 239M SMS in 2020–21) | [PTA 2021](https://pta.gov.pk/category/pta-continues-to-support-efforts-to-contain-covid-19-892665623-2023-06-01) |
| VAS revenue share (learner pays a small daily fee, operator splits it) | **Exists in PK** (Bakhabar Kissan premium at Rs 5/day on Zong, from a search snippet; [Zong](https://www.zong.com.pk/vas/bakhabar-kissan)). Eneza used a revenue-share deal with Orange CI ([GSMA](https://www.gsma.com/mobilefordevelopment/programme/ecosystem-accelerator/eneza-education-making-education-reality-working-hand-hand-mobile-operators/)). It is a poor fit for the poorest learners, and the split % is unverified | |
| Universal Service Fund | **Speculative.** USF funds connectivity (FY 2026-27 budget Rs 32.9bn, [APP](https://app.com.pk/national/usf-policy-committee-approves-rs-32-90bln-budget-for-fy-2026-27)), and I found no USF funding of SMS or content services. The realistic angle: USF 4G rollouts may bring data to some target areas, which reduces the need for SMS | [Dawn](https://www.dawn.com/news/1959073) |
| Donor / RCT funding | **Verified** pattern: World Bank SIEF funded the Sindh SMS RCT and the Pakistan/Nepal IVR RCT | [SIEF](https://www.worldbank.org/en/programs/sief-trust-fund/brief/delivering-remote-learning-in-developing-countries-using-a-low-tech-solution-nepal-and-pakistan) |
| Design levers (no partner needed) | Verified by the math above: pre-load + keys, a weekly digest instead of daily, Roman Urdu for keypad text (5 to 2 segments), SMS only to devices that have not synced | 02, 04 |

## 4. Implications for this project

**Recommended hybrid design**, anchored on a teacher or community "hub" per village:

| Learner's phone | Primary content channel | Interaction channel | Recurring cost (est.) |
|---|---|---|---|
| Keypad phone | **Audio lessons**: 0800 dial-in (free to the learner) plus a scheduled callback for people who do not dial in | 1 weekly SMS quiz (1 segment) with replies to a short code; seek zero-rating | Rs ~120–670 IVR + Rs ~30 SMS |
| Android, no data | **Pre-loaded bundle** (shared by Bluetooth from the hub teacher's phone each term; SD card only where sharing fails) | Formatted `#TA1` SMS for unlock keys, answer keys and corrections; the app sends results back as 1 compact SMS | Rs ~30 |
| Android, occasional data | Same, plus sync when a signal appears | Data first, SMS fallback | < Rs 30 |
| Hub teacher | Full bundle plus the APK, refreshed on visits to town | Weekly class report by SMS; phones struggling learners (the RCT shows this lifts uptake) | Teacher stipend dominates |

- Do **not** use model a (full lesson text by SMS) as the main channel. It costs the most per unit of learning, and audio serves keypad users better.
- Use plain SMS only for short prompts, reminders and quizzes.
- Use model d (multi-part formatted SMS) for small corrections, new quiz sets and urgent lessons, not for routine content.

**Minimum pilot (8 weeks, 2 villages or schools, about 150 learners: about 100 keypad and 50 Android, 3 lessons a week = 24 lessons):**

| Item | Math | Cost |
|---|---|---|
| IVR audio (worst case, robo-call rate) | 100 × 24 × 3 min × Rs 11.2 | Rs ~80,600 |
| SMS quiz for keypad users | 100 × 24 × 2 seg × Rs 3.80 | Rs ~18,200 |
| Android: SD cards (if needed) plus key SMS | 50 × (Rs 1,400 + 16 × 3.80) | Rs ~73,000 |
| Sender ID or short code registration | Rs 5k–25k (**unverified**, 04) | Rs ~25,000 |
| **Total excluding staff and content** | | **~Rs 200k (~$700)** |

What to measure in the pilot:
1. SMS and formatted-SMS delivery rate per operator (Jazz, Zong, Ufone).
2. Share of learners who listen to at least 1, and at least 50%, of the audio lessons.
3. Quiz reply rate with learner-paid replies vs zero-rated replies (ask an operator for a zero-rated trial).
4. How many Android learners actually receive the bundle by Bluetooth.
5. Cost per *active* learner, not per enrolled learner.
6. A simple pre/post quiz score.

Get real per-minute and 0800-inbound quotes from Zong, Jazz and Ufone before the pilot. That single number decides whether IVR costs Rs 120 or Rs 670 a learner a month.

## Sources
- PTA 0800 free calling (2026-02-10): https://www.pta.gov.pk/category/pta-enables-free-calling-to-toll-free-%280800%29-numbers-for-mobile-subscribers-899892953-2026-02-11
- PTA 8171 free SMS: https://pta.gov.pk/category/sms-to-ehsas-programme-code-8171-made-free-1559565547-2023-06-01 ; PTA COVID / TeleSchool release (2021-03-24): https://pta.gov.pk/category/pta-continues-to-support-efforts-to-contain-covid-19-892665623-2023-06-01 ; Radio Pakistan 8171: https://radio.gov.pk/14-04-2021/sms-service-8171-launched-to-check-eligibility-under-ehsaas-kafaalat-programme
- PTA short code SOP: https://www.pta.gov.pk/assets/media/2025-04-29-sop_allocation_short_code_content_based_services.pdf
- SMS price: https://sendpk.com/ ; bundles: https://propakistani.pk/packages/jazz-weekly-whatsapp-bundle/ ; UCS-2 limits: https://www.sent.dm/resources/pakistan-sms-guide
- Voice: https://www.twilio.com/en-us/voice/pricing/pk ; https://apps.shopify.com/robo-call-pakistan ; https://www.zong.com.pk/business/bulk-voice-messages ; https://www.zong.com.pk/vas/zong-zikipedia ; https://propakistani.pk/packages/telenor-postpaid-any-network-voice-bundle-100/
- IVR RCT: https://iariw.org/wp-content/uploads/2025/09/Glewwe-Hanoi.pdf ; https://www.socialscienceregistry.org/trials/10507 ; https://www.worldbank.org/en/programs/sief-trust-fund/brief/delivering-remote-learning-in-developing-countries-using-a-low-tech-solution-nepal-and-pakistan
- SMS literacy: https://propakistani.pk/2010/03/25/mobilink-unesco-driving-female-literacy-through-connectivity/ ; https://propakistani.pk/2013/05/23/mobilink-and-unesco-to-take-forward-award-winning-sms-based-literacy-program/
- SMS GIRL: https://thedocs.worldbank.org/en/doc/1502894fceef79f496042189cb2b1946-0090052023/original/5-Pakistan-SMS-GIRL-SIEF-Impact.pdf ; eLearn: https://www.nber.org/papers/w25704.pdf
- Radio/TV: https://zenodo.org/records/3885606 ; https://blogs.worldbank.org/en/education/how-can-countries-implement-low-tech-remote-learning-using-experiences-edu-radio-and-edu
- VAS / revenue share: https://www.zong.com.pk/vas/bakhabar-kissan ; https://www.gsma.com/mobilefordevelopment/programme/ecosystem-accelerator/eneza-education-making-education-reality-working-hand-hand-mobile-operators/ ; https://www.engineeringforchange.org/solutions/product/eneza-education/
- USF: https://app.com.pk/national/usf-policy-committee-approves-rs-32-90bln-budget-for-fy-2026-27 ; https://www.dawn.com/news/1959073
- Storage: https://w11stop.com/memory-cards/32-gb-kingston-memory-card
- Handsets: https://www.dawn.com/news/1956789 ; https://www.gsma.com/newsroom/press-release/unlocking-pakistans-digital-future-gsma-highlights-opportunities-and-progress-at-digital-nation-summit-islamabad/
