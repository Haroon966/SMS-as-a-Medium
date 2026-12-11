# SMS-as-a-Medium App — Research

**Goal:** get lesson plans, quizzes and notices to **teachers in remote parts of Pakistan** where there is a phone
signal but no mobile internet. Everything is text, with small pictures where possible, and is sent from inside
Pakistan to Pakistani numbers. At the centre is an Android app that watches incoming SMS, picks out coded messages
and puts the parts back together ("compiles" them) into lesson plans, quizzes and results. Keypad phones get readable Urdu SMS.

**Short answer:** Android teachers get the term's content, pictures included, loaded once and unlocked by SMS (about Rs 30
per teacher a month). Keypad teachers get readable Urdu SMS and a printed pack. Every message asks for a reply.
See `reports/SUMMARY.md`.

## Layout (the "research quad")

| Folder      | Purpose                                                  |
|-------------|----------------------------------------------------------|
| `sources/`  | Raw material: saved pages, specs, policy docs, links     |
| `notes/`    | Working notes, experiments, prototypes                   |
| `findings/` | One file per research angle                              |
| `reports/`  | Synthesised conclusions, opinion and recommendation      |

## Research angles
1. `findings/01-platform-feasibility.md`: can an Android or iOS app read SMS? Google Play policy
2. `findings/02-message-format.md`: SMS limits, encoding, reliability, wire format and parser ("compiler")
3. `findings/03-prior-art-github.md` and `03-github-setup-draft.md`: existing projects, repo and CI setup
4. `findings/04-gateways-cost-alternatives.md`: sending side, Pakistan SMS cost and rules, other channels
5. `findings/05-voice-ivr-pakistan.md`: voice/IVR (out of scope, kept for reference)
6. `findings/06-edu-precedents-evidence.md`: teaching by SMS and calls, trials and effect sizes
7. `findings/07-remote-users-coverage.md`: coverage, phones, literacy, languages, women's access
8. `findings/08-delivery-models-cost.md`: delivery models, cost per learner, pilot design
9. `findings/09-operators-pakistan.md`: every Pakistani operator, private SIMs, spam
10. `findings/10-teachers-remote-pakistan.md`: remote teachers, their phones and needs, teacher-support evidence
11. `findings/11-images-over-sms.md`: whether lesson plans and quizzes can carry pictures
12. `findings/12-sms-prices-pakistan.md`: real SMS prices, cheapest option

Outputs: `reports/SUMMARY.md` (verdict + recommendation), `SETUP.md` (GitHub/dev setup), and
`site/`: an explainer website with a live demo and every research file rendered in full (`site/research/`, built by
`scripts/build_research_pages.py`). It is deployed to GitHub Pages by `.github/workflows/pages.yml`.

Preview locally: `python3 -m http.server -d site 8000` → http://localhost:8000
# SMS-as-a-Medium
