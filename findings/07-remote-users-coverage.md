# 07 — Who and where: remote users and the network in Pakistan

> **Scope update (2026-12-11):** the users are **teachers** in remote Pakistan, sending is domestic (from inside Pakistan to Pakistani numbers), and the content is **text only**: lesson plans, quizzes, notices and teacher reports, with optional small pictures. Voice, IVR and calls are **out of scope**. This file was researched before those decisions. Its per-learner SMS costs apply per teacher, and its voice material is kept for reference only. See `reports/SUMMARY.md`.

Research date: 2026-12-11. Goal as clarified: deliver **educational content** to people in remote
Pakistan whom only voice calls or SMS reach, with no usable mobile internet. This file adds to
`04-gateways-cost-alternatives.md`, which already covers ~96% household phone access, ~68–72%
smartphone share, ~40% feature-phone users (PMPMA), and ~29% mobile-internet use (GSMA, older figure). Claims
marked **unverified** come from one weak source or are my inference. Figures differ between surveys
(Census 2023, HIES/PSLM 2024-25, GSMA). The survey and year are given each time.

## Summary

1. **Coverage gaps are small nationally but concentrated.** About 94% of people are covered by a
   cellular signal and about 90% by 3G/4G (PTA FY2025-26). The roughly 6% with no signal live mostly in
   Balochistan, Thar, the ex-FATA districts and the northern valleys. These places are where "voice/SMS only" is real.
2. **The bigger "no internet" group is the usage gap, not the coverage gap.** About 140M Pakistanis
   live under mobile broadband coverage but don't use mobile internet (GSMA 2026). 28% of mobile users
   are still on 2G (Economic Survey 2025-26). Only 46% of rural adults own an internet-capable handset.
3. **Security shutdowns cut data but often leave voice/SMS.** Balochistan had province-wide mobile-data
   suspensions in Aug and Nov 2025. North Waziristan has had no 3G/4G for years. Voice/SMS sometimes
   go down too during the worst shutdowns.
4. **Women are the hardest to reach.** 68% of women own a phone, compared with 93% of men (GSMA 2025 data). HIES
   2024-25 puts *individual* ownership at only 31% of women vs 69% of men. Many women use a shared
   or male relative's phone.
5. **Literacy is the binding constraint for text.** Rural literacy is about 52% (Census 2023) and rural
   female literacy about 44% (Economic Survey 2025-26). Balochistan is the lowest province, at 42–49%.
   "Reading/writing difficulty" is the No. 1 reason non-users give for not using mobile internet
   (32%). **Voice (IVR / calls) reaches people that SMS text cannot.**
6. **Language:** fewer than 1 in 10 speak Urdu as a mother tongue (9.25%). Punjabi (37%), Pashto (18%),
   Sindhi (14%), Saraiki (12%) and Balochi (3.4%) dominate. Many people read Urdu script as a second
   language, but in remote areas audio in the local language matters most.
7. **Receiving is free; balance is tight.** Pakistan uses "calling party pays", so incoming calls and
   SMS cost the user nothing. Average spend is about Rs 349/month (~$1.25). A reverse-charged or
   free-to-call (0800 / short code) design is essential.

## 1. Network coverage

### National picture (dated)

| Indicator | Figure | Date / source |
|---|---|---|
| Population with any cellular coverage | **94%** | PTA Annual Report FY2025-26, via [TechJuice](https://techjuice.pk/pakistans-telecom-sector-revenue-rises-11-to-rs1-289-trillion-in-fy2025-26) |
| Population with 3G or 4G | **~90%** | Same report, via search summary (**unverified**, full PDF not read) |
| Geographic area with telecom service | 92% | PTA Annual Report 2024-25 ([PTA PDF](https://www.pta.gov.pk/assets/media/Annual%20Report%202025-25%20Nov%2025.pdf)) |
| Mobile users still on 2G | **28%** | Economic Survey 2025-26, via [PhoneWorld, 2026-06-12](https://www.phoneworld.com.pk/pakistan-smartphone-usage-71-percent-economic-survey-2026/) |
| Smartphone share of users | 71.6% | Same |
| People under broadband coverage but not using mobile internet | **~140M** | GSMA SOMIC 2026, via [PhoneWorld](https://www.phoneworld.com.pk/pakistan-140-million-mobile-internet-usage-gap-digital-divide/) |
| Population without mobile/telecom service (older) | 15% | 2022 figure, [ProPakistani 2022-07-18](https://propakistani.pk/2022/07/18/15-percent-population-still-without-access-to-mobile-and-telecom-services/) |

Reading: "only voice/SMS reaches them" covers two groups. (a) A small group in true 2G-only
pockets or at the edge of coverage. (b) A much larger group who *have* 4G overhead but own a feature phone,
can't afford data, or can't read. Group (b) is probably 5–10x larger than (a) (my inference).

### Remote regions

| Region | What the evidence says | Source |
|---|---|---|
| **Balochistan** | USF says it is extending service to 3,000+ remote/underserved areas (31 projects), with mobile broadband reaching 4.3M people. Qilla Abdullah project: 40 unserved villages, 54,236 people, 2G voice + 3G data. 4G planned for 296 more villages. Khuzdar: Rs 2.94bn for 75,637 residents in 144 mauzas (Dec 2025). | [INP/WealthPK](https://www.inp.net.pk/article-detail/inp-wealthpk/usf-expands-telecom-access-to-40-underserved-villages-in-balochistan), [APP](https://www.app.com.pk/?p=1278658), [Profit 2025-12-03](https://profit.pakistantoday.com.pk/2025/12/03/usf-approves-rs13bn-projects-to-expand-rural-broadband-fibre-network/) |
| **Ex-FATA / merged districts** | "There is no 3G or 4G mobile internet in North Waziristan", except parts of Wana and Sarwakai. Ladha (Upper S. Waziristan) has basic mobile service only. Lower S. Waziristan (Wana, Birmal) had weak or no signal for weeks in early 2026, affecting calls and messages too. Kurram had 3G/4G suspended for long periods, still disputed June 2026. | [Global Voices 2025-08-02](https://globalvoices.org/2025/08/02/digital-blackout-how-internet-shutdowns-devastate-the-economy-and-daily-life-in-north-waziristan-pakistan/), [Dawn 2026-03-29](https://www.dawn.com/news/1986373), [The News](https://www.thenews.pk/print/1423122-restoration-of-internet-mobile-network-sought-in-kurram) |
| **Gilgit-Baltistan / AJK** | Served mainly by SCO (state operator) plus Zong, Jazz and Ufone under partnership. SCO is adding 47 towers and upgrading 53 for 4G, due Dec 2026. Soq valley went 2G to 4G in Apr 2026, Shimshal got 4G earlier. Many side valleys are still 2G or have no signal (**unverified**, no count published). | [Dunya](https://dunyanews.tv/en/Technology/946916-4g-expansion-underway-to-boost-digital-connectivity-in-ajk-gb-), [MEA Tech Watch 2026-04-06](https://meatechwatch.com/2026/04/06/pakistans-sco-upgrades-soq-valley-in-gilgit-baltistan-from-2g-to-4g-as-connectivity-push-reaches-remote-communities/), [Zong](https://www.zong.com.pk/press-release/zong-introduces-highspeed-network-connectivity-in-more-than-15-cities-of-gilgit-baltistan-making-it-the-largest-ever-network-expansion-in-gb) |
| **Thar (Tharparkar)** | USF 3-year plan (Sept 2022) listed ~265 unserved mauzas and ~501,000 unserved people in one Tharparkar lot. A Rs 870M project targets ~72–87k people. More Thar projects were approved in Sept 2025. Many sites are solar-powered because grid power is absent. | [USF roll-out plan PDF](https://www.usf.org.pk/storage/publications/1693569376-three-years-roll-out-plan-dated-sept-22pdf.pdf), [USF news](https://usf.org.pk/news/moitt-launched-2-projects-worth-pkr-1-billion-for-4g-lte-connectivity-in-tharparkar-gwadar-districts), [ProPakistani 2025-09-23](https://propakistani.pk/2025/09/23/usf-approves-new-internet-projects-for-pakistans-remote-regions/) |
| **Cholistan** | No Cholistan-specific coverage data found. Gaps are likely, given how sparse settlement is (**unverified**). | — |
| **KP mountains (Chitral, Kohistan, upper Swat)** | No district-level figures found (**unverified**). USF claims coverage for 38.4M people in unserved areas across 120+ districts, and says "coverage varied across districts". | [APP](https://www.app.com.pk/?p=1319609) |

USF defines an "unserved" area as one with no telecom service at all ([USF Annual Report 2024-25](https://usf.org.pk/storage/publications/1781695222-usf-annual-report-2024-2025pdf.pdf)).
New USF sites usually bring 4G with 2G voice. After a site goes live, the remaining problem is the
handset and its cost, not the network.

### Internet shutdowns (data off, voice/SMS sometimes on)

- **Balochistan 2025:** all 36 districts had mobile data suspended from 6 Aug. The Balochistan High Court
  ordered it restored on 21 Aug, and it was cut again from 30 Aug to 6 Sep. Quetta was cut for 24h on 31 Oct, and
  all 36 districts again from 10 to 16 Nov ([Internet Society Pulse](https://pulse.internetsociety.org/en/shutdowns/internet-suspended-in-balochistan-pakistan-august-2025/),
  [Dawn 2025-11](https://www.dawn.com/news/1954689/mobile-internet-suspended-in-balochistan-till-november-16),
  [Global Voices 2025-08-18](https://globalvoices.org/2025/08/18/the-politics-and-people-behind-balochistan-pakistans-internet-shutdowns/)).
  These were *data* suspensions. Voice and SMS appear to have kept working (no source reports them cut).
- **Waziristan July 2025:** both internet *and* mobile phone service were cut from 7 to 17 July ([Global Voices](https://globalvoices.org/2025/08/02/digital-blackout-how-internet-shutdowns-devastate-the-economy-and-daily-life-in-north-waziristan-pakistan/)).
  So SMS is more resilient than data but is not guaranteed in the worst security areas.

### 2G / 3G sunset

- **Jazz switched off 3G in Nov 2024** and became 4G-only for data ([Business Recorder](https://www.brecorder.com/news/40333145/jazz-officially-phases-out-its-3g-services)).
- PTA has said it plans to sunset 3G more widely ([TechJuice](https://www.techjuice.pk/?p=204264)). PTA's 2025
  annual report has a "Sunset of Legacy Networks" heading.
- **No dated 2G sunset plan was found.** 2G carries voice and SMS for 28% of users and the 2G feature
  phones that make up ~54% of local assembly, so a near-term 2G shutoff looks unlikely (inference).
  Recheck this each year. The 5G/spectrum auction is technology-neutral ([ProPakistani 2026-01-07](https://propakistani.pk/2026/01/07/pakistan-is-7-years-behind-in-adopting-5g-but-no-more-delays-pta/)).

## 2. Phones in rural areas

| Indicator | Rural | Urban | Source |
|---|---|---|---|
| Adults owning any mobile | 78% | 85% | GSMA SOMIC 2026 (Consumer Survey 2025), via [TechJuice](https://www.techjuice.pk/new-report-reveals-only-50-of-rural-pakistanis-use-mobile-internet/) |
| Adults owning internet-capable handset | **46%** | 62% | Same |
| Adults using mobile internet | 50% | 65% | Same |
| Daily mobile-internet use | 42% | 59% | Same |

- So **roughly 1 in 3 rural adults owns a phone that is not a smartphone**, and about 1 in 5 owns none (derived
  from the above; inference).
- **Feature phones are still selling strongly.** 54% (6.53M) of the 12.05M phones assembled in Jan–May 2025 were
  2G feature phones (PTA data via [Dawn 2026-01-16](https://www.dawn.com/news/1965796)). Buyers include older
  people (16.5M aged 60+) and people who want a durable or theft-proof second phone.
- **Household vs. individual:** 96% of households have a phone, but only **50%** of people aged 10+ personally own
  one. Balochistan is lowest at 42% (HIES 2024-25, [Dawn 2026-01-02](https://www.dawn.com/news/1964568)). The phone
  is often a household device, so content will be heard or read by whoever holds it.

### Gender gap

| Indicator (2025) | Women | Men | Source |
|---|---|---|---|
| Own a mobile phone | **68%** | 93% | GSMA Mobile Gender Gap Report 2026, via [Profit 2026-06-20](https://profit.pakistantoday.com.pk/2026/06/20/pakistans-mobile-internet-gender-gap-falls-to-8percent-but-phone-ownership-divide-remains-high) |
| Own a smartphone | **40%** | 57% | Same |
| Use mobile internet | 53% | 58% | Same |
| Individually own phone (age 10+) | **31%** | 69% | HIES 2024-25, [Dawn](https://www.dawn.com/news/1964568) |
| Female internet users who don't own an internet phone | 28% | 4% | GSMA 2026, via Profit |

- The ownership gap fell from 37% (2024) to 27% (2025), which GSMA calls the biggest improvement among surveyed countries ([Dawn](https://www.dawn.com/news/2012291)).
  GSMA (survey-based) and HIES (household roster) disagree a lot on women's ownership. Treat 31–68% as the range.
- Barriers for women who are aware of mobile internet but don't use it: reading and writing 57%, handset cost 47%, data cost 44%, difficulty using a phone 43%,
  **family disapproval 36%** (men 20%). 29% of women say shared phones limit their use (GSMA 2026, via Profit).
- No rural-specific gender split was found. Rural women are very likely below the national women's averages (inference).

### SIMs, electricity, charging

- SIMs must be biometrically registered to a CNIC (national ID). Women often use a SIM registered to a male relative.
  That claim is **unverified** (common in GSMA qualitative work, but no 2025–26 figure was found).
- **Electricity:** the 2023 Census shows only about 45–50% of rural Balochistan households with grid electricity, and 31–34% using solar
  ([PIDE](https://file.pide.org.pk/pdfpideresearch/kb-137-beyond-access-rethinking-electricity-equity-in-pakistan.pdf),
  [Gallup Pakistan](https://galluppakistandigitalanalytics.com/2025/07/11/in-remote-areas-of-pakistan-majority-of-the-homes-are-still-left-without-electricity/),
  [Business Recorder](https://www.brecorder.com/news/amp/40372100)). The World Bank's energy access survey: about half of
  Balochistan households are grid-connected, and 1 in 5 have no electricity at all ([Dawn](https://www.dawn.com/news/1948392)).
  Nationally, 7% of households light by solar only and 11% use hybrid lighting (HIES 2024-25).
- Feature phones can run for days on one charge, while smartphones need daily charging. That is another reason remote users keep feature phones
  (inference).

## 3. Literacy and language

### Literacy (age 10+)

| Group | Rate | Source |
|---|---|---|
| National | 60.6% (Census 2023); **63%** (HIES 2024-25) | [Daily Times 2025-06-10](https://dailytimes.com.pk/1312836/literacy-rate-reaches-60-65-gender-urban-rural-divides-persist/); [Dawn 2026-01-02](https://www.dawn.com/news/1964568) |
| Male / female | 68% / 52.8% (Census); 73% / 54% (HIES) | Same; [PBS HIES](https://pbs.gov.pk/hies/) |
| Urban / **rural** | 74.1% / **51.6%** | Census 2023, [Gallup Pakistan PR-4](https://gallup.com.pk/wp/wp-content/uploads/2024/09/PR-4.pdf) |
| Rural male / **rural female** | 67% / **44%** | Economic Survey 2025-26, via [Minute Mirror](https://minutemirror.com.pk/pakistan-literacy-rises-to-63pc-education-spending-falls-sharply-571162/) |
| Punjab | 66% (Census); 68% (HIES) | Census figure from secondary reporting (**unverified** vs PBS table 12); HIES via Dawn |
| Sindh | ~58% (Census) | Secondary reporting (**unverified**) |
| KP | ~51% (Census; fell 2.9 pts since 2017) | Gallup PR-4 (trend); level **unverified** |
| **Balochistan** | **42%** (Census; fell 1.6 pts since 2017); 49% (HIES) | Gallup PR-4; Dawn |
| Awaran (Balochistan), rural | 36.5% | [Wikipedia tehsil list](https://en.wikipedia.org/wiki/List_of_tehsils_of_Balochistan,_Pakistan_by_literacy_rate) (secondary) |

"Literate" in the census means being able to read and write a simple statement with understanding. It is a low bar, so
being able to *read a 3-part Urdu SMS* is lower than these rates suggest (inference). Rural women in
Balochistan, ex-FATA and Thar are likely well below 30% (inference, no direct figure found).

### Mother tongues (Census 2023)

| Language | National share | Where concentrated | Source |
|---|---|---|---|
| Punjabi | 36.98% | Punjab (~67% of province) | [PBS Pakistan census data](https://www.pbs.gov.pk/sites/default/files/population/2023/material/pakistan_census_data.pdf), [Gallup PR-1](https://gallup.com.pk/wp/wp-content/uploads/2024/08/PR-1-Mother-Tongue-Census-2023.pdf) |
| Pashto | 18.15% | KP (~81%), ex-FATA, north Balochistan (34%) | Same; [PBS KP data](https://www.pbs.gov.pk/sites/default/files/population/2023/material/kp_census_data.pdf) |
| Sindhi | 14.31% | Sindh (~60%), incl. Thar | [PBS Sindh data](https://www.pbs.gov.pk/sites/default/files/population/2023/material/sindh_census_data.pdf) |
| Saraiki | 12.00% | South Punjab (20.6% of Punjab), Cholistan belt | [PBS Punjab data](https://www.pbs.gov.pk/sites/default/files/population/2023/material/punjab_census_data.pdf) |
| **Urdu** | **9.25%** | Urban Sindh (22% of Sindh), cities | PBS |
| Balochi | 3.38% | Balochistan (39.9%) | [PBS Balochistan table 11](https://www.pbs.gov.pk/sites/default/files/population/2023/tables/table_11_balochistan_province.pdf) |
| Hindko / Brahui | ~2.3% / ~1.2% | Hazara (KP); central Balochistan (Kalat, Khuzdar) | [Wikipedia](https://en.wikipedia.org/wiki/Languages_of_Pakistan) (secondary) |
| Shina, Balti, Burushaski, Wakhi, Khowar | Not counted separately by the census | GB (Shina 1M+ est.; Burushaski ~100–130k), Chitral (Khowar) | [Dawn](https://www.dawn.com/news/1903947), [The News](https://thenews.com.pk/tns/detail/568074-languages-northern-pakistan) |
| Dhatki / Marwari (Thar) | Not found | Tharparkar | **unverified** |

- Urdu is the school medium and the lingua franca, so most *literate* people read Urdu script, and Sindhi script in
  Sindh. People who are not literate don't read any script. Pashto, Sindhi and Balochi are written in Perso-Arabic script, so an Urdu-script SMS
  is legible to literate speakers of these languages, but understanding written Urdu is a separate skill (inference).
- Spoken Urdu is understood fairly widely, even by people with little schooling, thanks to TV and school. It is less well understood among older rural women and in Pashto- and
  Balochi-speaking remote areas (**unverified**, no survey found).

### Out-of-school children

- **26.2M** out of school (Girls' Education Statistics and Trends Report 2023-24, Ministry of Education, Feb 2026). Of these, 13.41M are girls
  ([Dawn](https://www.dawn.com/news/1975945), [Tribune](https://tribune.com.pk/story/2594663/262m-children-out-of-school-134m-girls-says-education-report)).
- By province: **Punjab 9.6M, Sindh 7.82M, KP 4.92M, Balochistan 2.94M**, ICT 0.09M (same sources).
- By *rate*, Balochistan is worst: UNICEF says ~69% of its school-age children are out of school ([UNICEF](https://www.unicef.org/pakistan/education)).
  HIES 2024-25 gives 49% for Balochistan and 28% nationally ([Dawn](https://www.dawn.com/news/1964568)).
- Note: an earlier "26.2M" figure (PES 2021-22) had a different provincial split (Punjab 11.73M, Balochistan 3.13M). Don't mix the two.

## 4. Spend, balance and who pays to receive

- **ARPU:** Rs 349/month in FY2025-26, up from Rs 332 (PTA Annual Report, via [TechJuice](https://techjuice.pk/pakistans-mobile-arpu-rises-5-1-to-rs349-in-fy2025-26)).
  That is about $1.25 at ~Rs 280/$. The Economic Survey gives Rs 326 (Dec 2025) ([PhoneWorld](https://www.phoneworld.com.pk/pakistans-mobile-arpu-climbs-to-rs-326-amid-broadband-boom-and-smartphone-growth/)).
  Rural and feature-phone ARPU is likely lower (inference).
- **Receiving is free.** Pakistan has used **Calling Party Pays** since 2000. The receiver pays nothing for
  domestic incoming calls ([RCR Wireless 2000](https://rcrwireless.com/20001113/archived-articles/pakistan-moves-to-cpp-regime),
  [Wikipedia](https://en.wikipedia.org/wiki/Telecommunications_in_Pakistan)). Incoming SMS is also free on prepaid
  (**unverified** by a current tariff document, but consistent with CPP and no operator lists a receive charge).
  Receiving works with zero balance as long as the SIM is active (**unverified**).
- **Calling *out* costs the user.** That matters for IVR, where the user dials in. Since **10 Feb 2026, calls from mobiles to
  0800 toll-free numbers are free** ([PTA](https://www.pta.gov.pk/category/pta-enables-free-calling-to-toll-free-%280800%29-numbers-for-mobile-subscribers-899892953-2026-02-11),
  [Daily Pakistan](https://en.dailypakistan.com.pk/11-Feb-2026/all-mobile-calls-to-toll-free-numbers-made-free-in-pakistan)).
  A toll-free IVR number is now possible, with the project paying per minute.
- **Bundles:** cheap SMS bundles are common (Jazz 1,500 SMS/week for Rs 34; see file 04). Low-balance users can reply by SMS
  cheaply, but zero-balance users can't. Heavy taxes on recharges (withholding/advance tax) cut what users actually get for each top-up
  ([Tribune](https://tribune.com.pk/story/2541576/all-the-taxes-and-tariffs-you-pay-on-cellular-services); exact rates not checked).

## 5. Pakistani precedents for voice delivery

- **Telenor Khushaal Aangan** (2018): IVR content for rural women on health, nutrition, livestock and the household, by dialling 727251. Telenor planned
  regional-language versions because of low literacy ([GSMA](https://www.gsma.com/mobilefordevelopment/blog/improving-digital-skills-among-rural-women-an-interview-with-telenor-pakistan/)).
- **IVR lessons RCT (Nepal + Pakistan, Grade 9 rural students, maths/English by basic phone):** only **28.3%** of treated
  students in Pakistan listened to at least one lesson ([World Bank SIEF](https://www.worldbank.org/en/programs/sief-trust-fund/brief/delivering-remote-learning-in-developing-countries-using-a-low-tech-solution-nepal-and-pakistan),
  [IARIW paper](https://iariw.org/wp-content/uploads/2025/09/Glewwe-Hanoi.pdf); participation figure from search snippet, **unverified**).
  The lesson is that take-up, not reach, is the hard part.
- **Polly** (CMU, Pakistan): a viral voice service that spread among low-literate users with no training ([CMU](https://www.cs.cmu.edu/~Polly/pubs/CHI13-Extended-old.pdf)).
  A 2016 IVR survey of ~67k Pakistanis found task success varied from 0–75% depending on interface design ([Raza et al.](https://www.aghaaliraza.com/publications/2016--DEV--Real-time_Automated_Surveys_among_Low-literate_Masses_using_Voice-based_Telephone_Services.pdf)).

## 6. Implications for this project

**Realistic target users.**
- (a) Adults and adolescents in rural households where the only phone is a 2G feature phone, often shared.
- (b) Out-of-school children and adolescent girls (13.4M girls), who will reach content through a parent's or brother's phone.
- (c) Teachers and community volunteers in remote schools, who are literate and can relay content.

True "no-signal-for-data" geography (Balochistan, Waziristan, Thar, GB side valleys) is the core. The *usage-gap* population
(feature phone or no data budget, even under 4G) is far larger and needs the same design.

**Which channel reaches most of them.**

| Channel | Reaches feature phones | Reaches non-readers | User cost | Verdict |
|---|---|---|---|---|
| Plain SMS (human-readable) | Yes | No | Free to receive | Good for reminders, short facts, quiz prompts, and "call this number" nudges for the literate |
| Structured SMS + app (original idea) | **No** | No | Free | Only for smartphone holders, mainly teachers/relays (see files 01–02) |
| Outbound voice calls / IVR (we call them) | Yes | **Yes** | Free to receive | **Best single reach channel** for lessons. Project pays per minute |
| Inbound IVR on 0800 | Yes | Yes | Free since Feb 2026 | On-demand lessons and replay. Pair with SMS that says "call 0800-…" |

Recommended mix: **IVR/voice as the main lesson carrier, with plain SMS as the scheduler and nudge**.
The structured-SMS app is a teacher/relay tool, not the end-learner channel.

**Languages needed.** Audio in Urdu plus at least Pashto, Sindhi, Balochi, Saraiki and Brahui for the core remote regions. Add Shina
and Balti for GB. SMS text in Urdu script (and Sindhi script for Sindh), kept very short (one 70-character UCS-2
part if possible), or in Roman Urdu where testing shows it's better understood (**unverified** which is better; test it).

**Design constraints.**
- *Shared phones:* address the household, not one person. Let people choose a call time (evening, when the phone is home). Lesson IDs/PINs should be
  child-specific, not tied to the phone.
- *Women's access:* 27% ownership gap and 36% family disapproval. Make content family-acceptable and announce it as education
  from a trusted sender (school, NGO). Calls should come from a stable, recognisable number. Allow a female voice.
- *Literacy:* assume the listener can't read. Use voice menus with a 1–2 key choice, and keep SMS to one line plus a number to call.
- *Cost to user:* must be zero. Use outbound calls and SMS, toll-free 0800 inbound, and a free or reverse-billed short code for replies.
- *Power and network:* calls must be short (2–5 min) and resumable. Retry missed calls. Expect days-long outages in shutdown areas.
  SMS survives data shutdowns but not full blackouts.
- *Take-up:* the Pakistan IVR RCT reached under a third of students. Budget for community mobilisation through teachers and elders, not just
  the technology.

## Sources (main)
PTA/USF: https://www.pta.gov.pk/assets/media/Annual%20Report%202025-25%20Nov%2025.pdf ; https://usf.org.pk/storage/publications/1781695222-usf-annual-report-2024-2025pdf.pdf ;
https://www.usf.org.pk/storage/publications/1693569376-three-years-roll-out-plan-dated-sept-22pdf.pdf ; https://www.pta.gov.pk/category/pta-enables-free-calling-to-toll-free-%280800%29-numbers-for-mobile-subscribers-899892953-2026-02-11 ·
GSMA: https://profit.pakistantoday.com.pk/2026/06/20/pakistans-mobile-internet-gender-gap-falls-to-8percent-but-phone-ownership-divide-remains-high ;
https://www.techjuice.pk/new-report-reveals-only-50-of-rural-pakistanis-use-mobile-internet/ ; https://www.dawn.com/news/2012291 ·
PBS/HIES/Census: https://www.dawn.com/news/1964568 ; https://pbs.gov.pk/hies/ ; https://gallup.com.pk/wp/wp-content/uploads/2024/09/PR-4.pdf ;
https://www.pbs.gov.pk/sites/default/files/population/2023/material/pakistan_census_data.pdf ·
Shutdowns: https://pulse.internetsociety.org/en/shutdowns/internet-suspended-in-balochistan-pakistan-august-2025/ ;
https://globalvoices.org/2025/08/02/digital-blackout-how-internet-shutdowns-devastate-the-economy-and-daily-life-in-north-waziristan-pakistan/ ·
Education: https://www.dawn.com/news/1975945 ; https://www.unicef.org/pakistan/education
