# SMS-as-a-Medium App — Research Summary

*2026-12-11. Built from the four files in `findings/`; see them for sources and details.*

## The idea in one line
A sender sends specially formatted SMS → an app on the phone watches incoming SMS, picks out the
formatted ones, joins ("compiles") the parts, and shows structured results in the app — useful where
there is no internet.

## Verdict
**Technically doable on Android, impossible on iPhone, and not allowed on the Google Play Store.**
It is a proven pattern (DHIS2, Uganda mTrac/EduTrac, Medic CHT), not a new invention. The value is in
applying it to teachers in low-connectivity Pakistan. Best used as a **backup channel** inside an
offline-first app, not as the only channel.

## The five problems, simply
| # | Problem | How serious | Way around it |
|---|---------|-------------|---------------|
| 1 | Google Play won't let a normal app read SMS (only the default SMS app + listed exceptions) | **Blocker for Play** | Install by APK file or MDM; or ship two builds like DHIS2 (APK with SMS, Play build without) |
| 2 | iPhone apps cannot read SMS at all | Blocker for iOS | Only copy/paste or share into the app |
| 3 | Phone brands (Xiaomi, Oppo, Vivo, Tecno, Infinix) kill background apps; Android 15+ needs "Allow restricted settings" | Medium | One-time setup screen; read the inbox again every time the app opens |
| 4 | SMS is tiny (160 chars; 70 if any Urdu letter); parts can arrive late, twice, or not at all | Solved by design | Own format `#TA1.<id>.<n>/<total>.<type>.<data>.<check>`; compress Urdu then encode in plain letters; ask for missing parts by reply SMS |
| 5 | Cost & rules: ~Rs 3.80 per SMS via registered aggregator, PTA registration, sender names can be rewritten, SMS can be faked | Medium (cost grows fast) | Send short IDs not full text; only SMS phones that haven't synced; secret check code in every message (don't trust sender name) |

**Cost example:** 3-part message × 10,000 teachers × 22 school days ≈ **Rs 2.5 million/month** (rough; get real quotes).

## Keypad / "first" phones
They receive the SMS fine but can't run the app, so they see raw text. If feature-phone users matter,
write messages so a person can still read them, or look at USSD / IVR instead.

## What I think
1. **Good idea for the right job.** SMS reaches places data doesn't, and the "compiler" part (numbering,
   joining, checking parts) is a well-understood problem — the research already has a working format.
2. **Don't make SMS the whole system.** It is expensive per byte and capped in size. Make the app work
   offline and sync over internet whenever a signal appears; use SMS for small, urgent things
   (timetable change, result card, short quiz, "new content available — ID 4721").
3. **Decide distribution first.** Can you install the app on teachers' phones yourselves (APK/MDM via a
   school program)? If yes, the idea works. If it must be a public Play Store app, the automatic-SMS
   part can't ship — only a paste/share fallback.
4. **Test before building much:** send real formatted SMS on Jazz, Zong and Ufone (Telenor merged into
   Ufone July 2026) from an aggregator and check they arrive unchanged, in time, and not marked spam.
   Also test on 3–4 popular cheap phones.

## Open questions (need real-world tests)
- Do Pakistani networks pass coded 147-char SMS and port-addressed "data SMS" unchanged?
- Does managed Google Play (private enterprise app) skip the SMS permission review?
- Real aggregator prices at your volume.
- How keys are given to each phone (e.g. QR code at enrolment).

## Files
- `findings/01-platform-feasibility.md` — can an app read SMS (Android/iOS/KaiOS)
- `findings/02-message-format.md` — wire format, worked 3-part example, Kotlin parser sketch
- `findings/03-prior-art-github.md` — DHIS2, CHT, RapidPro, capcom6 gateway (best code to reuse)
- `findings/04-gateways-cost-alternatives.md` — Pakistan prices, PTA rules, USSD/WhatsApp/IVR comparison
- `SETUP.md` — GitHub setup if this moves to building

## Q: With a special number and operator permission, can we send without being blocked?
**Yes — on the sending side.** The legal route is a registered sender: register with PTA and with each
operator (Jazz, Zong, Ufone/Telenor), or go through a licensed aggregator that already has these
agreements. Options: a registered sender name (3–11 chars, ~Rs 5k–25k registration, unverified), or a
PTA 4-digit short code (8xxx/9xxx) that teachers can also reply to; free replies are negotiable with
operators (Uganda's EduTrac did this). Lesson/timetable messages to enrolled teachers should be classed
as transactional (not promotional) so DND and the 9am–9pm limit don't apply — confirm with the aggregator.
Do **not** send bulk from ordinary SIMs: that breaks operator rules and gets the SIM blocked.

**What this does not fix:** operator permission covers *sending*. It does not change Google Play's
rule about an app *reading* SMS on the phone (problem #1) — that is Google's rule, not the operators'.
Also, some operators replace your sender name with a number, so the app must still recognise messages
by the secret check code inside the text.
