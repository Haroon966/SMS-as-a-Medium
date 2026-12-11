# 06 — Teaching by SMS and phone call: programs and evidence

> **Scope update (2026-12-11):** the users are **teachers** in remote Pakistan, sending is domestic (from inside Pakistan to Pakistani numbers), and the content is **text only**: lesson plans, quizzes, notices and teacher reports, with optional small pictures. Voice, IVR and calls are **out of scope**. This file was researched before those decisions. Its per-learner SMS costs apply per teacher, and its voice material is kept for reference only. See `reports/SUMMARY.md`.

Research date: 2026-12-11. This file covers what has been tried for teaching over SMS, voice calls and IVR, and whether it worked. It does not repeat the gateway and price material in `04-gateways-cost-alternatives.md`.

Effect sizes are in standard deviations (SD). As a rough guide, 0.1 SD is small but real, 0.2–0.3 SD is good for an education program, and 0.5 SD or more is unusually large. "LAYS" means learning-adjusted years of schooling, a World Bank cost-effectiveness measure. Costs are in USD as reported, for the year of each study. Anything marked **unverified** comes from one low-authority source, from the organisation's own claims, or is my inference.

## Summary

1. **Live phone calls plus SMS work. SMS on its own mostly does not.** The strongest evidence is a set of six randomised trials: Botswana, then India, Kenya, Nepal, the Philippines and Uganda (published in *Nature*, Sept 2026). A weekly 15–20 minute call from a tutor, plus a weekly SMS of practice problems pitched at the child's level, raised maths by **0.32 SD on average** for about **US$11 per child**. That ranks in the top 10 of about 150 education programs for cost-effectiveness. SMS alone gave **0.08 SD** on average and was significant in only 2 of 4 countries.
2. **Pitching the content at the child's actual level ("Teaching at the Right Level", TaRL) matters.** Targeted content worked and untargeted content did not. Programs also got better as tutors' targeting improved over successive trials.
3. **Pakistan has three strong, directly relevant results.**
   - **IVR plus tutor calls in Karachi:** +0.49 SD maths and +0.18 SD English. IVR audio lessons on their own were used by only 17% of students.
   - **SMS and voice messages to parents in Punjab (SMS GIRL):** girls' re-enrolment rose by about 6 percentage points, with roughly +0.2 SD in Urdu and maths.
   - **The 2009 Mobilink–UNESCO SMS adult literacy pilot:** encouraging, but not a rigorous evaluation.
4. **Audio and voice reach low-literacy homes, and the effect can be large.** Dial-in IVR lessons for parent and child in Bangladesh: **+0.60 SD** for about US$15–28 per child. Gains were biggest where caregivers had little education.
5. **Who to target:** for young children, the **caregiver** (the parent sits with the child on the call or reads the SMS aloud). For adults, the **learner directly**, with phones as a practice tool alongside a class (Niger: +0.2 SD). In Pakistani homes the phone is usually held by the **father**, and many mothers never see the messages.
6. **Pitfalls seen in Pakistan:**
   - Messages from 4-digit short codes get ignored as promotional.
   - Using a different number for the SMS sender and the IVR line confuses people.
   - Uptake of self-service content is very low without a human touch.
   - Use of TV and app learning faded within months.

## 1. Rigorous evidence: phone-call tutoring plus SMS ("low-tech" TaRL)

| Study | Where / who | What was delivered | Result | Cost | Source |
|---|---|---|---|---|---|
| Angrist, Bergman, Matsheng (Young 1ove), 2020 | Botswana, ~4,500 households, grades 3–5, COVID closures | Arm A: weekly SMS "problems of the week". Arm B: the same SMS plus a weekly **15–20 min call**, with parent and child both on the call | SMS + call: **+0.12 SD** operations, innumeracy **down 31%**. **SMS only: no effect on learning.** Targeted (level-matched) add-on about +0.1 SD; untargeted, none | **$5/child** SMS only; **$19/child** SMS + call. 0.63–0.89 SD per $100 | [J-PAL](https://www.povertyactionlab.org/evaluation/limiting-learning-loss-using-phone-based-programming-during-covid-19-botswana?lang=en), [IZA DP 14009](https://docs.iza.org/dp14009.pdf) |
| Angrist et al., "Mobile education builds resilience during shocks in five countries", *Nature* 657, 17 Sept 2026 | India, Kenya, Nepal, Philippines, Uganda. 16,936 households, grades 1–5, 2020–22. Run by NGOs and governments | Phone-call tutorial + SMS (all five countries); SMS-only arm (four countries). **8 weeks** (Kenya 8–12) | Pooled **+0.321 SD** for call + SMS, against **+0.078 SD for SMS only**. SMS-only effects were significant only in Uganda and the Philippines, the longest closures. Uganda: +1.19 operation levels; children who could divide went from 10% to 48% | **~$11/child**; **3.6 LAYS per $100**, top 10 of ~150 programs. SMS only, "when effective": 41.1 LAYS/$100 | [Nature PDF via IPA](https://poverty-action.org/sites/default/files/2026-10/s41586-026-10990-x.pdf), [Oxford BSG news](https://www.bsg.ox.ac.uk/news/type-mobile-phone-tutoring-can-maintain-learning-during-crises-finds-large-multi-country-study) |
| Same paper: government vs NGO delivery | Nepal and Philippines | The same calls made by government teachers or by NGO staff | Government teachers **+0.40** levels, NGO **+0.30**; difference not significant | — | [Nature PDF](https://poverty-action.org/sites/default/files/2026-10/s41586-026-10990-x.pdf) |
| Crawfurd et al. (Rising Academies), *J. Dev. Econ.* 2023 | Sierra Leone, 4,399 pupils, 25 government schools | SMS reminders vs SMS + live tutoring calls, alongside radio lessons | **No effect** on maths or language scores. Engagement rose. One in three children receiving calls did not listen to the radio at all | — | [PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10198741/), [CGD blog](https://www.cgdev.org/blog/tech-plus-teachers-one-on-one-phone-tutorials-didnt-help-kids-learn-better-during-school-closures) |

**Details from the *Nature* paper that matter for design:**

- **Who benefited:** effects were broadly even across baseline level and gender. They were larger where the caregiver had primary education or less, so "even in low-literacy contexts, parents can be effective conduits".
- **Fidelity improved over time:** tutors' targeting accuracy rose across trials to 81.5% in Uganda, and effects rose with it.
- **Effect on teachers:** government teachers who made the calls became 9.3 points more likely to target their feedback to each child's level.
- **Testing by phone:** learning was measured with ASER-style tests over the phone, with a 2-minute cap per item.
- **Sierra Leone's null result:** it shows that the model is not automatic. The call has to carry a level-matched lesson, not just check in.

## 2. Rigorous evidence: IVR and audio over a basic phone

| Study | Where / who | Format | Result | Cost | Source |
|---|---|---|---|---|---|
| Wang, Vlassopoulos, Islam, Hassan, *JPE Micro* 2024 | Bangladesh, 1,763 primary children, 90 villages, 2021 | **60 audio lessons of 16–18 min over 15 weeks**. The parent dials a free number and listens with the child at any time | **+0.60 SD** literacy and numeracy. More parent time on homeschooling. Biggest gains for weaker students and less-educated caregivers | $15.3/student (~$1 per week) per the authors' slides; $27.5 in another version (discrepancy unresolved) | [Soton eprint](https://eprints.soton.ac.uk/487621/), [WB slides](https://thedocs.worldbank.org/en/doc/24e9d8b96858e6e947d34a0c81f4bc6a-0310022023/related/Hashibul-Hassan-IVR-based-Education-WB-BRAC.pdf), [EdTech Hub copy](https://docs.edtechhub.org/lib/FE3VBQQW/download/FWEPGNS3) |
| Glewwe et al. (Aga Khan Univ. IED partner), 2025 | **Karachi, Pakistan**, 5 districts, 225 schools, grades 9–10, Jan–May 2024 (plus a Nepal arm) | ~1,440 min of pre-recorded remedial maths and English on IVR over 24 weeks. T1: IVR only. T2: IVR plus a tutor call every two weeks | Uptake (listened to at least 1 lesson): **T1 17.1%, T2 39.5%**. Learning: T1 not significant. **T2: +0.49 SD maths, +0.18 SD English.** Nepal: no effect | Not reported | [IARIW paper](https://iariw.org/wp-content/uploads/2025/09/Glewwe-Hanoi.pdf), [WB brief](https://www.worldbank.org/en/programs/sief-trust-fund/brief/delivering-remote-learning-in-developing-countries-using-a-low-tech-solution-nepal-and-pakistan) |

**Problems the Karachi team reported** ([IARIW paper](https://iariw.org/wp-content/uploads/2025/09/Glewwe-Hanoi.pdf)):

- Students ignored confirmation SMS "as four-digit number messages are commonly perceived as promotional".
- The SMS sender number differed from the IVR dial-in number, which caused confusion.
- Staff had to phone students in person to explain the system.
- Some students did the paper resource packs with tutors or family and never used the IVR at all.

## 3. Rigorous evidence: SMS and calls to parents and communities

| Study | Where / who | Format | Result | Source |
|---|---|---|---|---|
| **SMS GIRL** (World Bank with Punjab School Education Dept and PITB). Working Paper 11286, "Nudging at Scale" | **Punjab, Pakistan.** 5,362 Grade-6 girls in 6 districts (Attock, Faisalabad, Lahore, Muzaffargarh, Rahim Yar Khan, Sargodha). 2020–21 | **3–4 messages a week** to the household phone, in three text types: **FACT** (returns to schooling), **ACTION** (home learning activities) and **TALKING POINTS**, plus **voice messages by a celebrity** | Re-enrolment **+6.0 pp** about 3 months after the program ended. Learning about **+0.2 SD Urdu and +0.2 SD maths** (an earlier deck shows 0.26 Urdu and 0.16 maths). Larger effects for girls at high risk of dropping out | [WB reproducibility record](https://reproducibility.worldbank.org/metadata/export/425/json), [IDEAS](https://ideas.repec.org/p/wbk/wbrwps/11286.html), [SIEF slides, Feb 2023](https://thedocs.worldbank.org/en/doc/1502894fceef79f496042189cb2b1946-0090052023/original/5-Pakistan-SMS-GIRL-SIEF-Impact.pdf) |
| Dee and Asim, School Council Mobilization | Punjab, Pakistan, 5 districts | Call centre made a **~6-minute monthly call** to each school council member for 17 months | Elementary enrolment **+5.7%** (girls' schools +12.4%). Teacher attendance about +2%. About **$50 per school** | [Stanford](https://news.stanford.edu/2016/12/15/six-minute-cellphone-call-improves-student-enrollment-teacher-attendance-pakistan-stanford-study-finds/), [NBER w22764](https://nber.org/system/files/working_papers/w22764/w22764.pdf) |
| Asim and Riaz, community engagement | Rural Sindh, village-randomised | Four ways to link communities, parents, school committees and head teachers | The **text-messaging platforms were the most effective** arm for school functioning and teacher availability | [WB SIEF brief](https://www.worldbank.org/en/programs/sief-trust-fund/brief/community-engagement-for-school-committees-in-pakistan) |
| York, Loeb, Doss, READY4K! | USA, parents of preschoolers | 8 months of **3 texts a week**: a fact, a tip, and a growth message | Child early literacy about **+0.11 SD**. Parent home-literacy activity +0.22–0.34 SD | [NBER w20659](https://www.nber.org/papers/w20659.pdf), [CEPA](https://cepa.stanford.edu/sites/default/files/One%20Step%20CEPA%20Working%20Paper%206%201%2017.pdf) |

**What the SMS GIRL qualitative work found** ([SIEF slides](https://thedocs.worldbank.org/en/doc/1502894fceef79f496042189cb2b1946-0090052023/original/5-Pakistan-SMS-GIRL-SIEF-Impact.pdf)). These points are directly relevant to who actually receives the messages:

- Phones are held by **male members, mostly fathers**. Most mothers had not heard of the messages.
- Fathers who could not read well asked their **daughters to read the messages aloud** and do the activities.
- **74%** of respondents could read a whole Urdu text. 87% of households owned a phone, 29% a smartphone, and 17% had internet on a phone.
- **Local mosques** were the main source of information about school closures.
- Messages did not reverse re-enrolment decisions, but they told families that the government cared about girls' education.

## 4. Adult literacy by mobile phone

| Program | Where | Design | Result | Source |
|---|---|---|---|---|
| Project ABC (Aker and Ksoll; Catholic Relief Services) | Niger, ~5,600 adults in 113 villages | A normal adult literacy class, plus simple phones and lessons on using them, so learners practised by SMS | Writing and maths **+0.19–0.26 SD** in the short term. Seven months later the **maths gains held but the writing gains faded**. The main mechanism was motivation and practice | [CGD WP 223](https://www.cgdev.org/sites/default/files/1424423_file_Aker_Mobile_Phone_Literacy_FINAL.pdf), [Aker and Ksoll 2018](https://www.povertyactionlab.org/sites/default/files/publications/Can-ABC-Lead-to-Sustained-123_Aker-Ksoll_May2018.pdf) |
| **Mobilink (Jazz) + UNESCO + Bunyad m-Literacy, 2009+** | **Punjab, Pakistan** (Lahore, Sialkot, Hafizabad). Pilot: 250 adolescent girls, 5 months | Daily Urdu SMS that learners had to reply to, plus 10 teachers at centres | Share graded "C" fell from **57% to 11%**, and more than 60% earned an "A" (partner-reported, no control group). About **$57 per learner** (UNESCO). Phase 2: 1,250 learners. Later claims of 4,000 to 10,000+ women are **unverified**. Won a GSMA Global Mobile Award in 2013 | [ProPakistani 2010](https://propakistani.pk/2010/03/25/mobilink-unesco-driving-female-literacy-through-connectivity/), [UNESCO brief](https://webarchive.unesco.org/web/20151215204821/http://www.unesco.org.pk/education/documents/Project%20Brief%20Paper_ICT.pdf), [Dawn 2013](https://www.dawn.com/news/amp/1012999) |
| Ustad Mobile | Afghanistan (Dari and Pashto) | An offline app for feature phones, used in women's literacy classes and by army and police recruits | Pilot with 200 female police officers; "signs of improved literacy" (no rigorous evaluation found). About $80k in US aid | [World Bank blog](https://blogs.worldbank.org/edutech/model-educational-technology-development-afghanistan), [phys.org 2012](https://phys.org/news/2012-11-afghan-women-literacy-mobile.pdf) |

Pattern: in both Niger and Punjab the phone **supplemented a human-run class**. Neither was SMS-only self-study.

## 5. Other Pakistan programs (reach, little or no outcome data)

| Program | Channel | What is known | Source |
|---|---|---|---|
| Taleem Ghar (Punjab, April 2020) and federal TeleSchool | TV, app, web | App: 72k–80k downloads in 6 months; TV on 95%+ of Punjab cable operators. About 2 in 5 people were aware of TeleSchool and 1 in 3 had ever used it. **Use had fallen by Sept 2020** (Ipsos). Only about 10% of TV-owning households in the SMS GIRL sample knew of the programs. **No IVR or SMS learning evaluation found** | [World Bank feature 2021](https://www.worldbank.org/en/news/feature/2021/05/19/pakistan-turns-to-education-tv), [WB/OKR brief](https://openknowledge.worldbank.org/bitstreams/5b7ea48c-694b-51c7-ace8-a6d7916de559/download) |
| Radio | Radio | EdTech Hub expected **limited reach** because few households own radios | [EdTech Hub/Zenodo](https://zenodo.org/records/3885606/files/HDR017%20Pakistan%20Topic%20Brief_%20Providing%20Distance%20Learning%20to%20Hard-to-reach%20Children%20in%20Urban%20Slums%20and%20Remote%20Areas%20(DOI_%2010.5281_zenodo.3885606).pdf) |
| UNICEF + Viamo (Aug 2020) | IVR survey | 8,553 IVR responses from 63 districts. This was a survey, not teaching, but it shows IVR reaches nationally | [UNICEF Pakistan brief](https://unicef.org/pakistan/reports/brief-learning-continuity-amidst-covid-19-school-closures-pakistan) |
| Operator English-learning VAS | SMS / voice | Ufone and British Council UEnglish (daily SMS quiz, Rs 0.20/SMS), Telenor and British Council Jobseekers, Warid Language Learner (2014), Zong Busuu (Rs 5/day). **Current status and subscriber numbers unverified** | [British Council UEnglish](https://www.britishcouncil.pk/uenglish-interactive-english-learning-sms-service), [Zong](https://zong.com.pk/vas/zong-busuu-service), [ProPakistani 2014](https://propakistani.pk/2014/03/07/warid-introduces-language-learner/) |
| Rawalpindi college SMS vocab quiz (2011) | SMS | About 150 students got a daily multiple-choice question and an automatic reply with the right answer in a sentence. No learning results | [World Bank blog](https://blogs.worldbank.org/en/education/sms-education-pakistan) |
| BISP Waseela-e-Taleem | Cash transfer; attendance logged on tablets | Rs 750 a quarter for 70% attendance. Enrolment 81% vs 60% (OPM). **No SMS teaching component found** | [OPM evaluation](https://www.opml.co.uk/sites/default/files/migrated_bolt_files/bisp-evaluation-wet-cash-transfer.pdf) |
| Taleemabad / Rumi | TV, app, WhatsApp | TV cartoons in the COVID period; reach of "9M+" is self-reported (**unverified**). Rumi is a WhatsApp AI teacher companion (launched Jan 2026), so it needs a smartphone and data, and is not an SMS or voice precedent | [MIT Solve](https://solve.mit.edu/solutions/42284), [EdTech Hub](https://edtechhub.org/?p=68234) |
| ITA, TCF | Learning packs, community tutoring | Named as civil-society responders in COVID. **No SMS or IVR program with published outcomes found** | [SIEF slides](https://thedocs.worldbank.org/en/doc/1502894fceef79f496042189cb2b1946-0090052023/original/5-Pakistan-SMS-GIRL-SIEF-Impact.pdf) |

## 6. Other LMIC platforms (reach is usually self-reported)

| Platform | Channel | Reach | Evidence | Source |
|---|---|---|---|---|
| Eneza Education / Shupavu291 (Kenya, with Safaricom) | SMS and USSD (*291#), quizzes, ask-a-teacher | 572k users by 2016. Later claims of 2.1M and "6M+ since 2013" are **unverified**. 99% of users on SMS (2018). Price was KSh 10/week, made free in 2020 | Company-reported "+23% after 9 months" (**unverified**). Côte d'Ivoire: 61% of surveyed users on feature phones | [Capital FM 2016](https://www.capitalfm.co.ke/business/2016/03/safaricom-eneza-launch-revolutionary-education-product), [GSMA](https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2021/02/GSMA_Eneza-Snapshot_4pg_FA_ACCESSIBLE.pdf), [Safaricom](https://www.safaricom.co.ke/media-center-landing/press-releases/safaricom-education-content-providers-partner-to-enable-free-access-to-digital-learning) |
| M-Shule (Kenya, inside Tusome) | Adaptive SMS literacy | — | Peer-reviewed (BJET 2024/25): significant ASER literacy gain of **0.181 LAYS per learner**. Engagement differed by gender and location | [Cambridge repository](https://www.repository.cam.ac.uk/handle/1810/375827), [Lancaster](https://eprints.lancs.ac.uk/id/eprint/225442) |
| ElimuLeo (PxD, Kenya) | Adaptive SMS maths | 11,352 households in 2 RCTs | About 40% of invited households opted in. Gains in maths, attendance and progression **only in households without electricity**. Reminders raised use | [IPA](https://poverty-action.org/impact-sms-based-adaptive-math-learning-tool-educational-outcomes-kenya) |
| Viamo 3-2-1 | Free IVR menu ("Education? Press 4") | ~10% of an operator's subscribers; 8M unique users in 2018 (self-reported) | RCT on health knowledge (Uganda): positive. **No education-specific evaluation found.** Viamo only distributes; partners make the content | [MIT Solve](https://solve.mit.edu/solutions/14851), [IPA Uganda](https://poverty-action.org/sites/default/files/2024-12/Final%20Version%20One-pager%20Uganda%20Viamo%20IVR%20Results%20Summary.pdf) |
| Worldreader | Feature-phone and KaiOS e-reading | About 500k monthly readers in 2013, falling to about 200k in 2014; later 1M on KaiOS (date unclear) | No learning RCT found | [Worldreader](https://www.worldreader.org/?p=41707), [KaiOS milestone](https://www.worldreader.org/?p=4951) |
| UNICEF Internet of Good Things | Zero-rated mobile web | 35–60+ countries | Needs a data-capable phone, so it **does not fit** a voice/SMS-only setting | [UNICEF IoGT](https://www.unicef.org/innovation/IoGT) |

## 7. What content formats work over SMS and voice

| Format | Evidence | Notes |
|---|---|---|
| **Weekly "problem of the week" SMS plus a 15–20 min tutor call** | Strongest (6 RCTs, 0.12–0.32+ SD) | The call is the active ingredient. The SMS sets up the practice |
| **Level-matched (TaRL) content** | Botswana add-on: targeted +0.1 SD, untargeted none. Effects in *Nature* rose as targeting improved | Needs a quick placement test (can be done by phone, ASER-style) |
| **Dial-in IVR audio lessons, 16–18 min, ~4 a week, parent and child together** | Bangladesh +0.60 SD | Works for low-literacy homes. Self-service uptake is the risk (Karachi T1: 17%) |
| **IVR plus a tutor call every two weeks** | Karachi +0.49 SD maths | Adding a human more than doubled uptake (17% to 40%) |
| **Parent nudges, 3–4 a week (fact / action / talking point), with celebrity voice** | SMS GIRL (Punjab) and READY4K, about 0.1–0.2 SD | Cheap. Reaches the phone holder (the father), who often relays to the child |
| **Daily Urdu literacy SMS with a required reply, plus a class** | Mobilink–UNESCO (no control group), Niger (RCT) | Gains from writing practice can fade. Numeracy gains lasted longer |
| **Adaptive SMS quizzes** | M-Shule, ElimuLeo: positive | Benefits concentrated in the most deprived homes. Opt-in about 40% |

**Engagement and dropout patterns:**

- Use is highest when there is no alternative: during closures, and in homes without electricity (ElimuLeo, *Nature* paper).
- Self-service content (TV apps, IVR-only lines) **decays within months** (Taleem Ghar; Karachi T1).
- Reminders and human calls keep people engaged (ElimuLeo; Karachi T2).
- All the strong programs were **short: 8–15 weeks**. There is no rigorous evidence on year-long SMS-only engagement (**unverified** gap).

## 8. Implications for this project

1. **Best-supported design: a "phone TaRL" loop.** Run a short phone placement test, send 1–2 SMS a week of level-matched problems (readable as plain Urdu or Roman Urdu on a keypad phone), and add a **weekly 15–20 min live call** or a recorded **IVR lesson with a periodic human call**. Expect about 0.3 SD for about $11–19 per child over 8 weeks, on the evidence from Botswana and the five countries.
2. **Target user: the caregiver and child pair** for primary-age numeracy and literacy. Design for the **father as phone holder** and the **child or sibling as reader**. Use voice so that low-literacy mothers can take part. For adult learners, pair SMS practice with a local class or facilitator, as in Niger and Mobilink–UNESCO. For teachers, the *Nature* paper shows government teachers can make the calls effectively, so teachers can be the **tutors** rather than the end users.
3. **SMS alone is a weak bet for learning gains.** Use it for practice problems, reminders, nudges and parent prompts, not as the main teaching channel. The "structured SMS compiled in an app" idea (files 01–02) does not reach keypad phones anyway. For this audience, **IVR and voice calls deserve as much weight as SMS**.
4. **Pitfalls to design out:**
   - Unknown 4-digit senders look like spam, so introduce the number in person, through the school or the mosque, and use **one number for both SMS and IVR**.
   - Uptake without a human is about 17%, so budget for calls.
   - Interest fades after the first months, so run short cycles of 8–15 weeks with re-placement.
   - Mothers may never see the messages.
   - Content not matched to the child's level is wasted.
   - Writing gains fade without continued practice.
   - Measure learning with a phone-based ASER-style test and a control group from day one. The Sierra Leone null result shows that success is not automatic.
5. **Open questions (unverified):**
   - Pakistan-specific cost per child for IVR minutes (see the file 04 prices for SMS).
   - Whether operators will zero-rate an education IVR line, as Viamo 3-2-1 and Safaricom–Eneza did.
   - Whether results hold outside school-closure emergencies. The *Nature* authors argue they likely do, but the evidence comes from closure periods.
