# GitHub Setup

Two parts: the setup **of this research repo** (done), and the **recommended setup for the app repo**
if the idea moves to building (drafted, not created).

## 1. This research repo (already in place)
- `git init` on `main` (nothing committed yet)
- `.gitignore`, `README.md`, `CLAUDE.md`
- `.github/workflows/docs-check.yml` — Markdown lint + weekly broken-link check on all `.md` files
- `.github/workflows/pages.yml` — publishes `site/` to GitHub Pages on every push to `main`
- `.github/ISSUE_TEMPLATE/research-question.md` — track open questions (e.g. the carrier tests)

To publish it (your call — this makes it visible on GitHub):
```bash
git add -A && git commit -m "Research: SMS-as-a-medium app"
gh repo create sms-medium-research --public --source . --push
# then: repo Settings → Pages → Source: "GitHub Actions" (the workflow also tries to enable it)
```
Note: GitHub Pages on a free account needs a **public** repo (private repos need a paid plan),
and the site will be visible to anyone with the link.

## 2. Future app repo (draft — full YAML in `findings/03-github-setup-draft.md`)
```
sms-medium/
├── android-app/      Kotlin + Jetpack Compose, Room, WorkManager
│   ├── app/          flavors: `sideload` (SMS permission) and `play` (no SMS permission)
│   ├── core-protocol/  pure Kotlin: framing, compression, CRC/HMAC (shared with sender)
│   └── core-data/    Room database (parts table, messages)
├── protocol/         SPEC.md + test-vectors/ (same vectors tested by app and sender)
├── sender/           CLI/server that encodes and sends via an SMS aggregator
└── docs/             ADRs, pilot runbooks; this research moves to docs/research/
```
Workflows drafted: `android.yml` (build, unit tests, lint, ktlint/detekt, debug APK artifact),
`android-release.yml` (signed APK on tag, keystore from secrets), `protocol-vectors.yml`,
`dependency-submission.yml`; plus `dependabot.yml`, `CODEOWNERS`, and branch-protection settings.

License note: Apache-2.0 lets you reuse `capcom6/android-sms-gateway` and `dhis2/sms-compression`;
don't copy AGPL code (textbee, CHT, Signal).
