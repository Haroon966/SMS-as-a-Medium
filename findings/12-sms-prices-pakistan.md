# 12 — Cheapest legitimate way to send SMS to teachers in Pakistan (real prices)

Research date: 2026-12-12. All prices are in PKR and **exclude tax** unless stated otherwise. Prices are date-stamped by the date I checked the page, or by the page's own date where it has one.
Scope: domestic only. Text SMS goes from a Pakistani sender to teachers on Jazz, Zong, PTML (Ufone + ex-Telenor) and SCOM.
This file extends `findings/04` (gateway table, worked example) and `findings/09` (operators, the 200-in-15-min rule, consumer bundles). It does not repeat them.
**Research was cut short on instruction.** Anything I did not reach is marked "not checked". Anything that rests on one weak source is marked "unverified".

## Summary

1. **The cheapest published all-network A2P rates are about Rs 1.7–2.0 per SMS at volume.** Retail branded resellers charge Rs 3.5–4.8. The two lowest credible published tables are:
   - **Hajana One** "promotional" SMS at Rs 1.96 (10k) down to Rs 1.73 (1M+). Its "transactional" SMS is Rs 2.88 down to Rs 2.53 (**unverified**: a small vendor, and the totals on its page contain errors).
   - **Telenor's own Corporate Call & SMS (CCSMS)**, all-network "Premium Plus": Rs 3.10 pay-as-you-go, Rs 2.70 (10k), Rs 2.40 (25k), Rs 2.20 (100k), Rs 2.00 (160k–500k), Rs 1.95 (1M) and Rs 1.85 (1M+) per month. **This is an archived June 2024 snapshot.** The live page returned 403, and Telenor has since merged into PTML.
2. **Most retail resellers cluster at Rs 3.5–4.1 per SMS** (SendPK, LifetimeSMS), plus a sender-ID ("mask") fee of about Rs 2,500–5,000 one-time and Rs 5,000 a year. Offers below Rs 1 per SMS exist (Rs 0.06–0.32), but they are on stale pages (2016–2019) that still list Warid. Treat them as grey-route or defunct.
3. **Jazz, Zong and Ufone publish no bulk-SMS prices.** They quote on request. Historic operator rates were much lower: Zong Rs 0.10 (2013), PTCL Rs 0.42–0.70 (2014). Old rates are no guide to today's, but they show there is negotiating room.
4. **Tax adds at least 19.5%.** Sales tax on telecom services is 19.5%. A 15% advance income tax is also deducted on mobile recharges. Whether that 15% applies to corporate SMS credit is **unverified**; PTCL applied both in 2014.
5. **Consumer SIM bundles cost Rs 0.004–0.02 per SMS** (Ufone 20,000/month for Rs 80+tax; Telenor 10,000/month for Rs 60). Using them to broadcast is P2P-for-A2P, which operators prohibit, and the PTA 200-identical-in-15-min rule applies (see 09). That makes them suitable only for a tiny pilot, accepting the risk.
6. **Replying costs teachers Rs 1.80–2.50 + tax per SMS at standard rates.** That is about Rs 2.15–2.50 including tax. On a bundle it is near zero. Free replies need an operator zero-rating deal; none has been published.
7. **Recommendation:**
   - **Pilot:** a pay-as-you-go A2P account, at Rs 3.1–3.5 per SMS, roughly Rs 15–17k a month. Do not use SIM bundles for the broadcast itself.
   - **Scale:** get written quotes from PTML (ex-Telenor CCSMS), Jazz Business and Zong CBS, plus 2–3 CVAS aggregators. Use Rs 2.0 at 160k+/month as the ceiling to beat, and target Rs 1.5 or lower. That gives roughly Rs 0.5–0.67M a month for 10,000 teachers, before tax.

## 1. Pakistani bulk SMS companies, sorted cheapest first

Rates are the per-SMS price at the stated volume, excluding tax. "Checked" is the date I read the page.

| # | Company | Product | Cheapest rate (volume) | Entry rate | Setup / sender ID | Validity | Urdu counting | Network differences | API | Checked / source |
|---|---|---|---|---|---|---|---|---|---|---|
| — | pakistansms.com | "Non branded" | Rs 0.06 (100k for Rs 6,000) | Rs 0.06 | — | 5–45 days | not stated | "All networks" | not stated | 2026-12-12. **Page about 7 years old; implausible, so treat as grey route** ([pakistansms.com/pricing](https://pakistansms.com/pricing/)) |
| — | SMSDAAK | "Branded" | Rs 0.28 (100k) | Rs 0.32 (25k) | "Free masking" | 6–24 months | not stated | Lists **Warid** (defunct since 2016) | yes | 2026-12-12. **Copyright 2016; stale, so treat as grey route or defunct** ([smsdaak.com](https://www.smsdaak.com/branded-sms-marketing-for-pakistan.html)) |
| 1 | Nino Systems | Masked, OTP allowed | Rs 1.30 (100k, listed as $462) | — | **Rs 125,500 one-time setup.** Masking Rs 75,500, or +Rs 95,500 without NTN | 1 year | not stated | "All network" | yes | 2026-12-12 ([ninosystems.org.pk](https://ninosystems.org.pk/sms-packages/)). Setup fee kills it below about 200k SMS. **Unverified** small vendor |
| 2 | MarketSMS.pk | Non-branded | Rs 1.50 (100k for Rs 150,000), min 10k | Rs 2.30 | not stated | 60 days | not stated | — | — | Search-result snippet only; page has an expired TLS certificate and redirects (**unverified**) ([marketsms.pk](http://www.marketsms.pk/non-branded-sms-pricing.php)) |
| 3 | **Hajana One** | Promotional | **Rs 1.73 (1M)**; 1.84 (100k); 1.90 (50k) | **Rs 1.96 (10k–40k)** | Sender mask Rs 2,500 one-time | **1 month** | not stated | not stated | yes | 2026-12-12 ([hajanaone.com](https://www.hajanaone.com/branded-bulk-sms-service.php)). The page says its totals are "reproduced from your supplied pricing sheet" and flags a wrong 500k total. **Unverified** |
| 3b | Hajana One | Transactional | Rs 2.53 (1M); 2.65 (50k–500k) | Rs 2.88 (10k–40k) | same | 1 month | — | — | yes | same |
| 4 | LifetimeSMS | Short code / OTP, high volume | Rs 3.50 (200k for Rs 700,000) | Rs 4.80 | — | 1 year | not stated | all networks | yes | 2026-12-12 ([lifetimesms.com/short-code-pricing](https://lifetimesms.com/short-code-pricing)) |
| 5 | LifetimeSMS | Branded, high volume / PAYG | **Rs 3.50 PAYG (Rs 2,000 a month)**; Rs 3.50 at Rs 1.2M a year | Rs 3.90 (Rs 7,000 for 1,800) | Rs 5,000 per extra mask; 1–7 masks free on big plans | 1 month (PAYG) to 1 year | not stated | "All network" | yes | 2026-12-12 ([lifetimesms.com/branded-sms](https://lifetimesms.com/branded-sms)). The non-branded page loaded without prices (not checked) |
| 6 | SendPK (also bulksms.com.pk) | Branded (own sender ID) | Rs 3.80 (Rs 100k for 26,315) | Rs 3.90 | **Mask approval Rs 5,000 + Rs 5,000 a year** (due 30 June); needs NTN | 1 year | not stated | **Not delivered to ported (MNP) or DND numbers by default** | yes | 2026-12-12 ([sendpk.com/price.php](https://sendpk.com/price.php)) |
| 6b | SendPK | Semi-branded (shared sender) | Rs 4.00 | Rs 4.10 | none; CNIC + face ID | 1–5 months | — | same MNP/DND limits; **not allowed for transactional** | yes | same |
| 6c | SendPK | Short code 8584 (OTP) | Rs 4.70 | Rs 4.80 | NTN + OTP form | 1 year | — | Reaches ported and DND numbers; "~99%" delivery | yes | same |
| 7 | Robo SMS | Marketing plans | Rs 5.00 (4,000 for Rs 20,000/month) | Rs 6.00 | Mask Rs 5,000 + Rs 5,000/yr. Short code: Rs 25,000 setup + Rs 8,000/month | monthly | not stated | all networks | yes | 2026-12-12 ([robosms.pk](https://robosms.pk/)) |
| — | Eocean | SMS API | quote only | — | — | — | — | — | yes | Pricing page shows $0 calculator ([eocean.net/pricing](https://eocean.net/pricing/)) |
| — | Outreach | — | quote only | — | "No hidden cost" | — | — | — | — | ([outreach.pk](https://outreach.pk/)) |
| — | SMS4Connect | Masked | quote only | — | "No set up charges or fees" | — | — | — | — | ([sms4connect.com](https://sms4connect.com/)) |
| — | BrandedSMS Pakistan | — | quote only (form tiers 5k–100k) | — | — | — | — | — | — | ([brandedsmspakistan.com](https://www.brandedsmspakistan.com/pricing)) |
| — | ITS / Intellexal | Corporate, short code, location-based | quote only | — | — | — | — | — | — | ([its.com.pk](https://its.com.pk/)) |
| — | WorldCall (CVAS licensee) | Branded, short code | quote only; "prices exclusive of all taxes" | — | — | — | — | — | yes | ([worldcall.net.pk/SMS](https://www.worldcall.net.pk/SMS)) |
| — | Veevo Tech | — | **not checked** (JavaScript-only site) | | | | | | | |
| — | MySMS.pk | — | **not checked** (domain did not resolve 2026-12-12) | | | | | | | |
| — | Telecard | — | **not checked** | | | | | | | |

Notes on the table:
- **Urdu:** no vendor page I read states its Urdu rule. The industry standard is 70 characters for a single Urdu SMS and 67 per part, each part billed as one SMS (see 04). Assume Urdu is charged per part. Confirm in each quote that the same per-SMS price applies to Unicode.
- **Network:** no reseller lists different prices per network. The one exception is Telenor's own "Telenor only" tier (below). SendPK's MNP/DND exclusions mean some teachers silently get nothing on its cheaper routes. Ask every vendor about MNP, DND and **SCOM (0355)** delivery.
- **Promotional vs transactional:** Hajana's promotional route is about Rs 0.9 cheaper than its transactional route. Promotional traffic is limited to 09:00–21:00, skips DND-registered numbers, and needs opt-in (see 04/09). Lesson plans to enrolled teachers are arguably service traffic, but they can fit in the promotional window if sent during the day. Get the classification agreed in writing.

## 2. Operators' own corporate / bulk SMS

| Operator | Product | Published rate | Source / date |
|---|---|---|---|
| **Telenor (now PTML)** | Corporate Call & SMS (CCSMS), "Premium Plus – All Network". Monthly validity, rates excl. tax, Rs 3,000 minimum credit | PAYG **Rs 3.10**; 10k Rs 27,000 (2.70); 25k Rs 60,000 (2.40); 50k Rs 115,000 (2.30); 100k Rs 220,000 (2.20); 160k Rs 320,000 (**2.00**); 500k Rs 1,000,000 (2.00); 1M Rs 1,950,000 (1.95); 1M+ **Rs 1.85** | Wayback snapshot 2024-06-23 of [telenor.com.pk CCSMS](https://www.telenor.com.pk/business/a2p-solution/ccsms) ([archive](http://web.archive.org/web/20240623103102/https://www.telenor.com.pk/business/a2p-solution/ccsms)). The live page returned 403 on 2026-12-12, so **current availability under PTML is unverified**. The page's FAQ also says "pricing is determined on case to case basis". English + Urdu. API available. Handset delivery reports only for Telenor numbers via the portal. Ported numbers "in most cases" |
| Telenor (PTML) | CCSMS "Premium – Telenor only" (on-net) | 10k 2.35; 25k 2.25; 50k 2.15; 100k 1.95; 250k 1.90 | same snapshot. On-net only, so useless for an all-network audience |
| Jazz | Jazz Business Campaign Management Tool (CMT): bulk SMS + voice, web/API, send and receive | **No price published** | Archived page 2025-06-16 ([Jazz CMT](http://web.archive.org/web/20250616115234/https://jazz.com.pk/business/solutions/messaging-solutions/bulk-messages-and-notifications)). The live site returned 403 |
| Zong | Corporate Bulk SMS (CBS): web, SMPP/HTTPS, two-way, Urdu | **No price.** "Request for Quotation" form. Historic: Rs 0.10/SMS with a 100k minimum (2013) | [zong.com.pk](https://www.zong.com.pk/business/corporate-bulk-sms) checked 2026-12-12; [ProPakistani 2013](https://propakistani.pk/2013/01/29/zong-revamps-its-corporate-bulk-sms-service/) |
| Ufone (PTML) | Business SMS (bilingual, prepaid one-way) and Group SMS | **No price.** Request a quotation | [ufone.com/business/?p=23](https://www.ufone.com/business/?p=23) checked 2026-12-12 |
| PTCL | Corporate SMS (2014, historic) | Rs 0.70 (1k) to **Rs 0.42 (12k)**, any network. Setup Rs 1,000. 30 days. Tax added: 19.5% FED/sales + 15% income tax | [ProPakistani 2014-03-14](https://propakistani.pk/?p=49565). **Outdated**, shown only as a negotiation reference |
| SCOM | Business SMS | **Not found / not checked** | Contact sco.gov.pk (see 09) |

**Context: PTA may regulate corporate SMS prices.** A PTA consultation paper (2026-06-04) proposes treating corporate SMS as a relevant market. Its preliminary view is that each operator has significant market power over delivery to its own subscribers. Comments closed 2026-06-19, and no decision has been found. The paper publishes no prices. Buying routes are either direct from an operator or through a licensed CVAS aggregator ([pakera.pk, 2026-10-17](https://pakera.pk/corporate-bulk-sms-pta-market-review-cvas-aggregator-pakistan/); [PTA paper PDF](https://www.pta.gov.pk/assets/media/2026-06-04-2026-06-04-~-Consultation-Paper-Corporate-SMS-Relevant-Market-SMP-Determination-Final.pdf), which I could not open because of a TLS error). If PTA follows through, operator wholesale rates could come down. That gives you a reason to sign short contracts.

**Tax:** 19.5% sales tax on mobile services, a 15% advance income tax on recharges, and a 2.5% regulatory duty. That is a 37% total burden on consumers according to Frontier Economics, May 2026 ([Profit 2026-05-26](https://profit.pakistantoday.com.pk/2026/05/26/pakistans-37-tax-on-mobile-services-among-worlds-highest-uk-consultancy-warns)). The 2026-27 budget left the rates in place: operators were still asking for cuts after it ([ProPakistani 2026-06-15](https://propakistani.pk/2026/06/15/telcos-welcome-new-budget-but-ask-govt-to-cut-mobile-taxes/)). For corporate SMS, assume **+19.5%**. The 15% advance tax may also apply (**unverified**), although it is normally adjustable against income tax for tax-filers and may not apply to a tax-exempt NGO.

## 3. Consumer SIM bundles: effective Rs per SMS

These are retail prices from ProPakistani package pages. Those pages show "last updated 2026-06-06" under a "December 2026" title, and their figures conflict internally. Treat them as approximate.

| Network | Bundle | Price | SMS | Validity | Rs/SMS | Scope | Source |
|---|---|---|---|---|---|---|---|
| Ufone | Monthly SMS (code 607) | Rs 80 + tax (≈Rs 95.6) | 20,000 | 30 days | **≈0.005** | all networks (per page body) | [ProPakistani Ufone](https://propakistani.pk/packages/ufone-packages/ufone-sms-packages/) |
| Ufone | Weekly SMS (608) | Rs 10 + tax (≈Rs 11.95) | 1,200 | 7 days | ≈0.010 | all networks | same |
| Ufone | Daily on-net (611) | Rs 2 + tax | 500 | 1 day | ≈0.005 | **on-net only** (Ufone, Telenor, PTCL) | same |
| Telenor | Monthly SMS Bundle | Rs 60 | 10,000 | 30 days | **0.006** | scope not stated | [ProPakistani Telenor](https://propakistani.pk/packages/telenor-packages/telenor-sms-packages/) |
| Telenor | Weekly SMS Bundle | Rs 17 | 2,000 | 7 days | 0.0085 | not stated | same |
| Jazz | Weekly SMS + WhatsApp | Rs 34 incl. tax | 1,500 | 7 days | 0.023 | all networks (per 04) | [ProPakistani Jazz](https://propakistani.pk/packages/mobilink-jazz-packages/mobilink-sms-packages/). Jazz monthly SMS prices conflict (Rs 60–180), **unverified** |
| Zong | Weekly SMS + WhatsApp | Rs 60 | 1,300 | 7 days | 0.046 | not stated | [ProPakistani Zong](https://propakistani.pk/packages/zong-packages/zong-sms-packages/) |
| Zong | Monthly 500/day (see 04/09) | Rs 150 | ~15,000 | 30 days | 0.010 | — | see 09 |
| SCOM | Monthly 20,000 SMS + 300MB WhatsApp | Rs 50 | 20,000 | 30 days | 0.0025 | not stated | [skardu.pk 2024-04-22](https://skardu.pk/?p=6050), **unverified / stale** |

**Limits that make these unusable for broadcast at scale:**
- The PTA 200-identical-SMS-in-15-minutes rule leads to SMS suspension, then a permanent block on repeat (see 09).
- "Fair-usage" clauses apply.
- Many bundles are on-net only, or don't say.
- Operators prohibit P2P-for-A2P traffic (see 04/09).
- The 150-teacher pilot needs about **225 SMS/day** (see section 5). On one SIM, that is above the "≤150 recipients/SIM/day" guideline in 09. On 2 SIMs (2 CNICs), paced at under 100 per 15 minutes, it fits under the PTA rule. It is still against operator terms.

## 4. Reply side: what teachers pay

| Route | Teacher pays (per SMS) | Source |
|---|---|---|
| Long number (normal 03xx), no bundle | **Jazz Rs 2.50**; **Zong Rs 1.80 + tax**; **Telenor Rs 1.80 + tax**; **Ufone Rs 2.03 + tax**. With 19.5% tax: about Rs 2.15–2.50 | [TechJuice, citing PTA tariff data updated 2026-09-30](https://www.techjuice.pk/pta-data-exposes-pakistans-punishing-prepaid-rates-jazz-charges-rs5-per-mb-telenor-rs4/). On-net vs off-net not distinguished. Also, 15% withholding tax is taken off every recharge |
| Long number, on a bundle | about Rs 0.005–0.05 (section 3). On-net-only bundles do not cover a reply to another network's number | section 3 |
| Short code (8xxx/9xxx) | Set by each operator's SLA with the CVAS holder: zero-rated, standard or premium. **No published rate found.** A Wikipedia claim of Rs 5–25 is unsourced | [Wikipedia: Short code](https://en.wikipedia.org/wiki/Short_code) (unverified); PTA SOP in 09 |
| Vendor short codes (SendPK 8584, LifetimeSMS) | Sold as one-way OTP. Inbound/MO pricing **not checked** | [sendpk.com/price.php](https://sendpk.com/price.php) |

At 1 reply per school day (22 a month), a teacher without a bundle pays about **Rs 47–55 a month**. That is a real barrier for a teacher in a remote area.

**Options for free or cheap replies:**
1. **Negotiate a zero-rated (toll-free MO) short code** with each operator. Uganda's EduTrac did this (see 04). Ask for it in every operator quote. No Pakistani price was found.
2. **Receive on your own long-number SIM** in a modem (inbound is legitimate, per 09), and **reimburse teachers**: a monthly airtime top-up, or paying for a cheap SMS bundle (Ufone Rs 95.6 or Telenor Rs 60 a month). How to do bulk airtime top-up is not checked.
3. **Missed-call acknowledgement:** the teacher gives a missed call to a number, which is free because unanswered calls are not charged. This only carries a yes/no "received" signal. SendPK sells "missed call verification, free until the call is answered" ([sendpk.com](https://sendpk.com/)). Its suitability as an acknowledgement channel is **unverified**.
4. A toll-free 0800 IVR for voice replies is free from mobiles since Feb 2026 (see 09). This is voice, not SMS.

## 5. Monthly cost table

**Load assumptions:**
- 22 school days a month.
- Teachers split 50% Android and 50% keypad. **This split is my assumption; replace it with real numbers.**
- Android teachers get 2 coded SMS a day, each one segment (≤160 GSM-7 characters), so 44 segments a month.
- Keypad teachers get 1 Urdu SMS a day of ≤70 characters, one segment, so 22 a month. If an Urdu message runs to 2 parts, the keypad cost doubles.
- Average: **33 billable SMS per teacher per month**.

| Teachers | SMS/day | SMS/month |
|---|---|---|
| 150 (pilot) | 75×2 + 75×1 = 225 | 225 × 22 = **4,950** |
| 1,000 | 1,500 | **33,000** |
| 10,000 | 15,000 | **330,000** |

All costs below exclude tax. Add 19.5% for sales tax.

### Pilot: 150 teachers, 4,950 SMS/month

| Route | Math | Rs/month | Incl. 19.5% |
|---|---|---|---|
| Own SIM bundles (2 Ufone SIMs, monthly 20k bundle each) | 2 × Rs 95.6 (tax incl.) | **≈Rs 191** | (incl.) |
| Telenor/PTML CCSMS PAYG @ 3.10 (2024 rate) | 4,950 × 3.10 | **Rs 15,345** | Rs 18,337 |
| LifetimeSMS PAYG @ 3.50 | 4,950 × 3.50 | Rs 17,325 | Rs 20,703 |
| SendPK branded @ 3.82 (Rs 50k package lasts about 2.6 months) | 4,950 × 3.82 (+ Rs 5,000 mask, once) | Rs 18,909 | Rs 22,596 |
| Hajana promotional, 10k minimum package (half unused) | 1 × Rs 19,550 (1-month validity) | Rs 19,550 (effective 3.95/SMS) | Rs 23,362 |

Own SIMs are about 80x cheaper, but they break operator terms. They also risk suspension of the SIMs that teachers reply to. Use them at most for a 2–4 week technical trial with about 20–50 teachers.

### 1,000 teachers: 33,000 SMS/month

| Route | Math | Rs/month | Incl. 19.5% |
|---|---|---|---|
| Hajana promotional, 40k package (**unverified**) | 1 × Rs 78,200 (1.96 × 40k; 7k unused) | **Rs 78,200** (effective 2.37) | Rs 93,449 |
| Telenor/PTML CCSMS (2024 rates) | 25k package Rs 60,000 + 8,000 PAYG × 3.10 = Rs 24,800 | **Rs 84,800** (effective 2.57) | Rs 101,336 |
| Hajana transactional, 40k package | Rs 115,000 | Rs 115,000 | Rs 137,425 |
| LifetimeSMS @ 3.50 | 33,000 × 3.50 | Rs 115,500 | Rs 138,023 |
| SendPK branded @ 3.80 | 33,000 × 3.80 | Rs 125,400 | Rs 149,853 |
| Operator direct, negotiated (target Rs 1.50, **hypothetical**) | 33,000 × 1.50 | Rs 49,500 | Rs 59,153 |

### 10,000 teachers: 330,000 SMS/month

| Route | Math | Rs/month | Incl. 19.5% |
|---|---|---|---|
| Nino Systems @ 1.30 (**unverified**; + Rs 125,500 setup, once) | 330,000 × 1.30 | Rs 429,000 | Rs 512,655 |
| Hajana promotional (**unverified**) | 3 × 100k @ 1.84 (Rs 552,000) + 30k @ 1.96 (Rs 58,650) | **Rs 610,650** (effective 1.85) | Rs 729,727 |
| Telenor/PTML CCSMS (2024 rates) | 2 × 160k @ 2.00 (Rs 640,000) + 10k package Rs 27,000 | **Rs 667,000** (effective 2.02) | Rs 797,065 |
| Hajana transactional | 3 × 100k @ 2.65 (Rs 793,500) + 30k @ 2.88 (Rs 86,250) | Rs 879,750 | Rs 1,051,301 |
| LifetimeSMS high volume @ 3.50 | 330,000 × 3.50 | Rs 1,155,000 | Rs 1,380,225 |
| SendPK branded @ 3.80 | 330,000 × 3.80 | Rs 1,254,000 | Rs 1,498,530 |
| Operator direct, negotiated (target Rs 1.50, **hypothetical**) | 330,000 × 1.50 | Rs 495,000 | Rs 591,525 |
| Operator direct, negotiated (Rs 1.00, **hypothetical**) | 330,000 × 1.00 | Rs 330,000 | Rs 394,350 |

**The biggest lever is design, not the vendor.** If Urdu keypad messages run to 2 parts, the 10,000-teacher bill rises by 50% (the average goes from 33 to 44 SMS per teacher). If you send Android coded SMS only to devices that have not synced recently (see 04), it can fall by half or more.

## 6. Cheapest option: recommendation

**Pilot (150 teachers):**
- Open a **pay-as-you-go A2P account** with no monthly minimum. Candidates:
  - PTML/Telenor CCSMS at about Rs 3.10 if still sold. Its minimum is Rs 3,000 credit.
  - LifetimeSMS at Rs 3.50.
  - Hajana once its rates are verified. Its 10k minimum makes it **not** cheaper at pilot volume.
- Budget **about Rs 15–20k a month (Rs 18–23k with tax)**.
- Skip the branded mask at first. A mask costs Rs 2,500–5,000, takes time, and Ufone/Telenor rewrite alphanumeric IDs anyway (04). The app should authenticate by message body, not sender ID.
- For replies, use one long-number SIM in a modem and reimburse teachers with a monthly SMS bundle, about Rs 60–96 per teacher (Rs 9–14k for 150).
- Own-SIM broadcast is the absolute cheapest, at about Rs 200 a month. It is **not legitimate** for A2P, so limit it to a short technical test.

**Scale (1,000 to 10,000 teachers):** a direct operator or CVAS contract. Published all-network floors are about **Rs 2.0 at 160k+/month** (Telenor CCSMS 2024) and **Rs 1.73–1.96** (Hajana promotional, unverified). Expected spend for 10,000 teachers is **Rs 0.6–0.67M a month before tax** at published rates. A negotiated Rs 1.0–1.5 would bring it to Rs 0.33–0.5M.

**How to negotiate lower:**
1. **Quote round.** Send the same written RFQ to PTML (CCSMS/Ufone Business), Jazz Business (CMT), Zong CBS, and 3+ CVAS aggregators: Hajana One, LifetimeSMS, Eocean, ITS, Outreach, WorldCall. Include the monthly volume, Urdu share, required **SCOM, MNP and DND delivery**, two-way needs, and an annual commitment. Use Telenor's published Rs 2.00 at 160k as the anchor to beat.
2. **Commit volume.** Monthly-validity packages waste unused credit. Ask for annual validity, or a monthly commitment with rollover.
3. **Non-masking or shared sender.** Non-branded and promotional routes are listed at 30–50% less: Hajana promotional 1.96 vs transactional 2.88; MarketSMS non-branded 1.50 vs about Rs 3.8 branded. Since the app ignores the sender ID, accept a numeric or shared sender if delivery reports hold up.
4. **Ask for a transactional/service classification** so messages are not held to 9am–9pm and DND. Be aware it is priced higher at Hajana. Weigh that against sending lesson SMS in daytime on the cheaper promotional route.
5. **Education/NGO rate.** No published NGO or education discount was found (**not checked in depth**). Ask operators' CSR/foundation arms (Jazz has education precedents; see 09), and ask for zero-rated replies in the same deal.
6. **Keep contracts short (6–12 months)** while PTA's corporate-SMS market review is pending. A regulated wholesale rate could reduce prices.
7. **Pilot-test delivery before committing.** The cheapest routes (SendPK-style semi-branded, sub-Rs 1 offers) skip ported and DND numbers or look like grey routes. A route that silently drops 10% of teachers is not cheaper.

## Gaps (not checked or unverified)

- Live (2026) Telenor/PTML CCSMS prices.
- Jazz, Zong, Ufone and SCOM quotes.
- Veevo Tech, Telecard, MySMS.pk, Eocean SMS rates.
- LifetimeSMS non-branded prices.
- Each vendor's Urdu/Unicode billing rule.
- Inbound/short-code MO prices.
- Whether the 15% advance tax applies to corporate SMS.
- NGO discounts.
- Final status of PTA's corporate-SMS market decision.
