# Decision log

Scope decisions made during the research, newest first. They explain why some findings files carry a scope note.

| Date | Decision | Effect |
|---|---|---|
| 2026-12-12 | Prices: use real published prices. Pilot on pay-as-you-go (Rs 3.10–3.50 per SMS). At scale, get written quotes; Rs 2.00 is the price to beat and Rs 1–1.50 the target | `findings/12`, site section "Real SMS prices" |
| 2026-12-12 | The demo shows a lesson plan arriving in a phone's Messages app and opening in the Lesson Plans app, with quiz and "taught" replies | `site/index.html` #demo, `site/app.js` |
| 2026-12-11 | **Text only**: lesson plans, quizzes, notices and teacher reports, with small pictures where they fit. Voice/IVR/calls are out of scope | `findings/05` marked out of scope and kept off the site. Added `findings/11` (images) |
| 2026-12-11 | **Target users are teachers** in remote Pakistan, not students or the public | Added `findings/10`. Findings 05–08 carry a scope note |
| 2026-12-11 | **Domestic sending only**: the sender is in Pakistan and sends to Pakistani numbers. International providers are for comparison only | Sending section on the site shows local options only |
| 2026-12-11 | The goal is reaching places where only calls and SMS reach, so SMS is the **main** channel, not a backup | Recommendation changed from "SMS as backup to internet sync" |
| 2026-12-11 | Project is research only: feasibility, design, opinion. Don't build the app yet | — |

## Open items that need the user

- Quotes from PTML, Jazz, Zong, SCOM and 2–3 SMS companies (price, sender name, free reply short code, delivery to SCOM/ported/DND).
- How the app is installed (APK, device management, or through the education department).
- The Android vs keypad split among the target teachers.
- Who follows up when a teacher stops replying.
- Pilot site, including one on SCOM in Gilgit-Baltistan or AJK.
