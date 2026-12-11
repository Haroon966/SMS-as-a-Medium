# SMS-as-a-Medium App — Research

**Idea:** a mobile app that uses SMS as a data transport. A sender (server or phone) sends
specially formatted text messages; the app watches incoming SMS, detects the formatted ones,
reassembles ("compiles") multi-part messages into structured data, and shows the results in-app.
Target context: Pakistan, low or no internet connectivity.

## Layout (the "research quad")

| Folder      | Purpose                                                  |
|-------------|----------------------------------------------------------|
| `sources/`  | Raw material: saved pages, specs, policy docs, links     |
| `notes/`    | Working notes, experiments, prototypes                   |
| `findings/` | One file per research angle                              |
| `reports/`  | Synthesised conclusions, opinion and recommendation      |

## Research angles
1. `findings/01-platform-feasibility.md` — can an Android/iOS app read SMS? Play Store policy
2. `findings/02-message-format.md` — SMS limits, encoding, reliability, wire format & parser ("compiler")
3. `findings/03-prior-art-github.md` + `03-github-setup-draft.md` — existing projects, repo/CI setup
4. `findings/04-gateways-cost-alternatives.md` — sending side, Pakistan cost/regulation, USSD/WhatsApp etc.

Outputs: `reports/SUMMARY.md` (verdict + recommendation), `SETUP.md` (GitHub/dev setup), and
`site/` — an explainer website with a live demo, deployed to GitHub Pages by `.github/workflows/pages.yml`.

Preview locally: `python3 -m http.server -d site 8000` → http://localhost:8000
# SMS-as-a-Medium
