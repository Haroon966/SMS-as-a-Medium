# Lesson Plans by SMS: Research Summary

*Updated 2026-12-12. This summary draws on the files in `findings/`, which hold the sources and details. Prices and policies are as of this date.*

## The goal

Get **lesson plans, quizzes and notices to teachers in remote parts of Pakistan** where there is a phone signal
but no mobile internet. Everything is **text**, with small pictures where they fit, and it is sent **from inside
Pakistan to Pakistani numbers**. At the centre is the original idea: an Android app that watches incoming SMS,
picks out coded messages and puts the parts back together ("compiles" them) into lesson plans, quizzes and
results. Teachers with keypad phones get readable Urdu SMS. Voice and calls are out of scope.

## Verdict

**Doable with text alone.** Teachers read Urdu, so SMS works for them even on keypad phones.

- **The app suits teachers with Android phones.** Install it directly (APK file or device management); Google
  Play doesn't allow apps to read SMS, and iPhones can't do it at all (`01`). The cheapest way to run it is to load the term's lesson plans,
  quizzes and pictures once, then send only short codes and updates by SMS: about **Rs 30 per teacher a month**.
  Sending a full lesson plan as Urdu SMS costs about **Rs 380** (`08`).
- **Keypad phones get readable Urdu SMS.** Short daily lesson plan summaries, quiz questions and notices.
  Teachers reply with codes. One SMS a day costs about **Rs 76 per teacher a month**.
- **Pictures are possible on Android.** Load them with the content and send only their number. A simple
  black-and-white diagram can also travel in 2–8 SMS. Photos can't: one 50 KB photo would need about 477 SMS (`11`).
- **This channel doesn't exist yet in Pakistan.** No government channel sends lesson content to teachers by SMS;
  SMS is used only for monitoring (`10`).
- **Main risk: teachers stop reading after a few weeks.** SMS on its own gave only +0.08 SD in six trials. Reminders to
  teachers alone had no effect in Côte d'Ivoire. Lesson plans plus weekly SMS raised literacy by up to **+0.64 SD**
  in Kenya (HALI). Build replies and follow-up into the design (`06`, `10`).

## The teachers (`10`, `07`)

| Fact | Figure |
|---|---|
| Teachers, all sectors (2023-24) | 2,024,463. 53% rural, 60% women |
| Government teachers | ~0.77M: Punjab 329,754, KP 184,996, Sindh 159,352, Balochistan 48,841 |
| One-teacher schools | 52% (Balochistan) and 51% (Sindh) of schools enrolling girls. KP: 42% of government primary schools have ≤2 teachers |
| Teachers' phones | No rural survey. ~70% smartphone in peri-urban KP. In remote schools perhaps half use keypad or shared phones (unverified) |
| App take-up | KP trial: an optional app did better (+0.19 SD) than a required one (+0.10). Lower take-up in female teachers' schools |
| Network | ~94% of people have a signal. 28% of mobile users are on 2G. Balochistan cut data in 2025, but SMS mostly kept working |
| Women's phone ownership | 68% vs 93% for men. This matters for female teachers |

## Recommended design (`08`, `10`, `11`)

| Teacher's phone | Channel | What it carries |
|---|---|---|
| **Android** | **Load once, unlock by SMS.** Content is loaded at a cluster meeting by Bluetooth or memory card. The app reads coded SMS | Unlock codes, the week's plan, corrections, new quizzes, small diagrams. Replies go back |
| **Keypad** | **Readable Urdu SMS** from one registered sender or short code, plus a printed term pack | 3–5 SMS a week: lesson plan summaries, quiz questions, notices |

- **Replies are built into everything.** A weekly self-check quiz, lesson progress, class level counts and problem codes all go
  to a short code that is free for teachers. Each reply gets an automatic answer. Never send student names by SMS.
- **Follow up on silence.** If a teacher sends nothing for 2 weeks, the cluster head gets an SMS.
- **Use existing cluster meetings** to hand out booklets, load app content and sort out problems.
- **Keep the app optional.** Make clear the service supports teachers and is not there to monitor them.
- **Use one registered sender.** Introduce it through the education department, and ask teachers never to block it.

## Cost per teacher per month (20 lesson plans; `08`)

| Model | Rs / teacher / month | 10,000 teachers / month |
|---|---|---|
| Full lesson plan as plain Urdu SMS (5 segments × Rs 3.80) | ~380 | ~Rs 3.8M |
| Same plan as compressed coded SMS into the app | ~304 | ~Rs 3.0M |
| Short Urdu summary, 1 SMS a day (keypad) | ~76 | ~Rs 0.76M |
| Load once + unlock by SMS (Android) | ~30 (≈147 in year 1 with a memory card) | ~Rs 0.3M |

No operator publishes bulk SMS prices. Get quotes.

### Real prices (checked 2026-12-12, before 19.5% tax; `12`)

| Seller | Rs per SMS, all networks |
|---|---|
| Hajana One (small vendor, unverified) | 1.96 (10k–40k) → 1.73 (1M) |
| Telenor business SMS, now PTML (2024 card, unverified now) | 3.10 PAYG → 2.00 (160k) → 1.85 (1M+) |
| LifetimeSMS | 3.50 |
| SendPK | 3.80–3.90 branded, 4.70 short code |
| Jazz, Zong, Ufone, SCOM direct | quote only |

At ~33 SMS per teacher a month: pilot of 150 teachers ≈ **Rs 15–20k/month**, 1,000 teachers ≈ Rs 78–85k, 10,000 ≈ Rs 0.61–0.67M
(Rs 0.33–0.50M if negotiated to Rs 1–1.50). Replies cost teachers Rs 1.80–2.50 each unless a short code is zero-rated.
**Cheapest:** pay-as-you-go at Rs 3.10–3.50 for the pilot; written quotes at scale, with Rs 2.00 as the price to beat and Rs 1–1.50 as the target.

## Operators (`09`)

| Operator | Share (Oct 2026, 212.5M subscriptions) | Notes |
|---|---|---|
| Jazz | 36.3% | 2G + 4G (3G off since Nov 2024). Has run SMS literacy programmes and flood alerts. Weakest in AJK/GB |
| PTML (Ufone + Telenor) | 36.0% | Telenor merged in ~1 Jul 2026. Its SIMs and packages still run, and migration comes later |
| Zong | 26.6% | The most usable published business SMS product: Bulk SMS with replies and Urdu, reaching all networks |
| SCOM | ~1% | AJK and Gilgit-Baltistan. Ranked 1st in every category of PTA's Q2 2026 survey there. Numbers start 0355 |
| Onic | none | PTA halted new sales Sept 2026 as an unlicensed virtual operator |

You need a **Pakistani SMS company that reaches all four networks, SCOM included**. No operator has announced a 2G switch-off.

## Sending from your own SIM with a package (`09`)

**Fine for a test, not for the service.**
- A PTA directive (2012/2014) suspends SMS on a SIM that sends **200 identical texts in 15 minutes**, with a permanent block on repeat. Current enforcement is unverified.
- Operators forbid business traffic on personal SIMs.
- One 3-part plan a day to 10,000 teachers would need ~70 SIMs, but PTA allows only **5 SIMs per CNIC**.
- An unknown number gets ignored, blocked or reported to **9000**.

Cheapest bundles found: Telenor 10,000 SMS/month for Rs 60, Jazz 1,500/week for Rs 34, Ufone 1,200/week for Rs 10 + tax.

## If messages are marked as spam (`09`, checked in Android's source code)

- **The operator's network filter drops it:** it never reaches the phone. Nothing works.
- **The phone's messaging app files it as spam** (Google Messages, Samsung, Truecaller): **the app still works**, because
  Android gives every incoming SMS to all apps with SMS permission (`InboundSmsHandler`). A keypad teacher may never see it.
- **The sender is on the phone's block list:** Android deletes it before any app sees it.
- Phone makers' own Android versions might behave differently (unverified). Test on common brands.

## The SMS app, briefly (`01`–`03`, `11`)

- Android only. The user must allow "restricted settings" on Android 15+ and exempt the app from battery saving on Xiaomi, Oppo, Vivo, Tecno and Infinix phones.
- Message format: `#TA1.<id>.<n>/<total>.<type>.<data>.<check>`. Urdu is compressed and then written in plain letters. Missing parts
  are re-requested, and a signature stops fakes. Picture types: `I` for a 1-bit bitmap and `V` for drawing commands.
- Reuse the Apache-licensed `capcom6/android-sms-gateway`. DHIS2 is the closest earlier project.

## What I think

1. **Build the app as the main tool for Android teachers.** Lesson plans and pictures loaded once, with SMS unlocking them, is
   cheap and handles pictures well.
2. **Don't leave keypad teachers out.** Give them readable Urdu SMS and a printed term pack.
3. **Every message should invite a reply.** It is the only way to know the content is used, and it keeps teachers engaged.
4. **Get quotes, then pilot.** Ask Zong, Jazz, PTML, SCOM and two SMS companies for prices, a sender name and a free reply short
   code. Then pilot for 8 weeks with ~150 remote teachers on all networks, including a SCOM site in GB or AJK, with a comparison group.

## Open questions

- Real SMS prices from each operator and SMS company, and a free reply short code (Ehsaas 8171 is a precedent).
- Do coded SMS pass each network's filters unchanged?
- Does managed Google Play let a private app keep the SMS permission?
- How many remote teachers have Android vs keypad phones?
- How small do real lesson-plan diagrams compress? Is MMS usable at all?
- Who handles PTML's business SMS after the merger? What business products does SCOM offer?

## Files

- `findings/01-platform-feasibility.md`: can an app read SMS (Android/iOS/KaiOS)
- `findings/02-message-format.md`: wire format, worked example, parser sketch
- `findings/03-prior-art-github.md` and `03-github-setup-draft.md`: earlier projects, repo setup
- `findings/04-gateways-cost-alternatives.md`: SMS prices, PTA rules, other channels
- `findings/05-voice-ivr-pakistan.md`: voice/IVR (**out of scope**, kept for reference)
- `findings/06-edu-precedents-evidence.md`: what teaching by SMS achieved
- `findings/07-remote-users-coverage.md`: coverage, phones, women's access
- `findings/08-delivery-models-cost.md`: delivery models, cost
- `findings/09-operators-pakistan.md`: every Pakistani operator, private SIMs, spam
- `findings/10-teachers-remote-pakistan.md`: remote teachers, their phones and needs, teacher-support evidence
- `findings/11-images-over-sms.md`: whether lesson plans and quizzes can carry pictures
- `findings/12-sms-prices-pakistan.md`: real SMS prices from every seller and network, cheapest option
