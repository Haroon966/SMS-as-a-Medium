# 03: GitHub monorepo setup (draft)

Drafted 2026-12-11. Action versions were checked against each action's latest GitHub release on that date (`gh api repos/<x>/releases/latest`):

| Action | Latest release | Pin used below |
|---|---|---|
| actions/checkout | v7.0.1 (2026-07-20) | `@v7` |
| actions/setup-java | v6.3.0 (2026-11-14) | `@v6` |
| gradle/actions (setup-gradle, dependency-submission) | v6.4.1 (2026-10-28) | `@v6` |
| actions/upload-artifact | v7.0.2 (2026-10-07) | `@v7` |
| actions/download-artifact | v8.0.2 | `@v8` |
| softprops/action-gh-release | v3.0.5 (2026-11-30) | `@v3` |

Notes from the official docs:
- The setup-java README now shows `actions/setup-java@v6` with `actions/checkout@v7`, `distribution: temurin`, `cache: gradle`, and recommends `permissions: contents: read`. https://github.com/actions/setup-java
- `gradle/actions/setup-gradle@v6` **validates the Gradle wrapper by default** (`validate-wrappers`), so the separate wrapper-validation action is no longer needed. Only default-branch jobs write the cache; other branches are read-only (`cache-read-only`). Dependency graphs are best done with the separate `gradle/actions/dependency-submission` action. https://github.com/gradle/actions/blob/main/docs/setup-gradle.md
- Don't use setup-java's `cache: gradle` together with setup-gradle, which does its own caching. Pick setup-gradle.
- Android lint: `./gradlew lint` runs only the default variant. Use `lintDebug`/`lintRelease` explicitly. Reports go to `app/build/reports/lint-results-<variant>.html|xml`. Configure with `android { lint { abortOnError; baseline = file("lint-baseline.xml"); checkDependencies } }`. Lint "isn't automatically run as part of your build", so run it in CI. https://developer.android.com/studio/write/lint
- For better security, pin third-party actions to a full commit SHA. Dependabot will keep the SHAs updated. Tags are used below for readability.

## Monorepo layout

```
sms-medium/                      # repo root (name TBD)
├── android-app/                 # Gradle root for the Android app
│   ├── settings.gradle.kts
│   ├── build.gradle.kts
│   ├── gradle/libs.versions.toml   # version catalog (Dependabot understands it)
│   ├── gradle/wrapper/…
│   ├── gradlew, gradlew.bat
│   ├── app/                     # Compose UI, DI, flavors: `sideload` (SMS perms) + `play` (no SMS perms, DHIS2 pattern)
│   ├── core-protocol/           # pure Kotlin/JVM module: framing, codec, CRC/HMAC; NO Android deps
│   ├── core-data/               # Room DB, repositories
│   ├── feature-inbox/ …         # optional feature modules
│   ├── config/detekt/detekt.yml
│   └── lint.xml / app/lint-baseline.xml
├── protocol/
│   ├── SPEC.md                  # wire format: header, part numbering, encoding, versioning
│   ├── schema/*.proto           # if protobuf/Wire is chosen
│   └── test-vectors/            # *.json: {input_record, expected_sms_parts[]}; consumed by BOTH android and sender tests
├── sender/                      # server/CLI that encodes + sends via gateway (Kotlin/JVM CLI recommended to reuse core-protocol; or Python/TS)
│   ├── README.md
│   └── src/…
├── docs/
│   ├── adr/                     # architecture decision records (0001-sms-transport.md, 0002-distribution.md…)
│   ├── research/                # this research folder can move here
│   └── pilot/                   # field-test runbooks
├── .github/
│   ├── workflows/android.yml
│   ├── workflows/android-release.yml
│   ├── workflows/protocol-vectors.yml   # optional, runs sender tests against vectors
│   ├── workflows/dependency-submission.yml
│   ├── dependabot.yml
│   ├── CODEOWNERS
│   └── pull_request_template.md
├── .editorconfig                # ktlint reads this
├── .gitignore
├── LICENSE                      # decide early: Apache-2.0 lets you reuse capcom6/dhis2 code; avoid copying AGPL code
└── README.md
```

Design choice: `core-protocol` is plain Kotlin/JVM, so the `sender/` CLI can depend on it, either via Gradle composite build (`includeBuild("../android-app")`) or by publishing to mavenLocal. That gives one codec implementation in two places. If the sender is written in another language, `protocol/test-vectors/` becomes the contract.

## Gradle-side assumptions the workflows rely on

- Plugins: AGP, Kotlin, `org.jlleitschuh.gradle.ktlint` (v15.0.1, released 2026-12-10, https://github.com/JLLeitschuh/ktlint-gradle) **or** ktlint CLI 2.0.0 (https://github.com/pinterest/ktlint), and `io.gitlab.arturbosch.detekt` 1.23.8. Detekt stable is still 1.23.8 (2025-02); 2.0.0-alpha.8 is the newest tag (https://github.com/detekt/detekt). Whether detekt 1.23.8 works with the newest Kotlin 2.x compiler is **unverified**: try 2.0 alpha or drop detekt if it breaks.
- JDK: 17 is the safe floor for current AGP. Use 21 if your AGP version supports it (exact AGP minimum is unverified; check the AGP release notes).
- Release signing reads env vars, so no keystore is ever committed:

```kotlin
// android-app/app/build.gradle.kts (excerpt)
android {
    signingConfigs {
        create("release") {
            val ks = System.getenv("ANDROID_KEYSTORE_PATH")
            if (ks != null) {
                storeFile = file(ks)
                storePassword = System.getenv("ANDROID_KEYSTORE_PASSWORD")
                keyAlias = System.getenv("ANDROID_KEY_ALIAS")
                keyPassword = System.getenv("ANDROID_KEY_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.getByName("release")
        }
    }
    flavorDimensions += "distribution"
    productFlavors {
        create("sideload") { dimension = "distribution" }   // manifest adds RECEIVE_SMS
        create("play") { dimension = "distribution"; applicationIdSuffix = ".play" } // no SMS permissions
    }
    lint {
        abortOnError = true
        checkDependencies = true
        baseline = file("lint-baseline.xml")
        sarifReport = true   // property exists in AGP Lint DSL (unverified for your AGP version)
    }
}
```

## `.github/workflows/android.yml` (PR + main CI)

```yaml
name: Android CI

on:
  pull_request:
    paths:
      - "android-app/**"
      - "protocol/**"
      - ".github/workflows/android.yml"
  push:
    branches: [main]
    paths:
      - "android-app/**"
      - "protocol/**"
      - ".github/workflows/android.yml"
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: android-${{ github.ref }}
  cancel-in-progress: true

defaults:
  run:
    working-directory: android-app

jobs:
  static-checks:
    name: ktlint + detekt + Android lint
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: "17"

      - name: Setup Gradle (caching + wrapper validation)
        uses: gradle/actions/setup-gradle@v6
        with:
          # only main writes the cache; PRs read it
          cache-read-only: ${{ github.ref != 'refs/heads/main' }}

      - name: ktlint
        run: ./gradlew ktlintCheck --stacktrace

      - name: detekt
        run: ./gradlew detekt --stacktrace

      - name: Android lint (sideload debug variant)
        run: ./gradlew :app:lintSideloadDebug --stacktrace

      - name: Upload lint/detekt reports
        if: always()
        uses: actions/upload-artifact@v7
        with:
          name: static-reports
          path: |
            android-app/**/build/reports/lint-results-*.html
            android-app/**/build/reports/lint-results-*.xml
            android-app/**/build/reports/detekt/
            android-app/**/build/reports/ktlint/
          if-no-files-found: ignore
          retention-days: 14

  unit-tests:
    name: Unit tests (incl. protocol test vectors)
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: "17"

      - uses: gradle/actions/setup-gradle@v6
        with:
          cache-read-only: ${{ github.ref != 'refs/heads/main' }}

      - name: Run JVM unit tests
        # core-protocol tests read ../protocol/test-vectors
        run: ./gradlew test --stacktrace

      - name: Upload test reports
        if: failure()
        uses: actions/upload-artifact@v7
        with:
          name: unit-test-reports
          path: android-app/**/build/reports/tests/
          retention-days: 14

  assemble-debug:
    name: Assemble debug APK
    needs: [static-checks, unit-tests]
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: "17"

      - uses: gradle/actions/setup-gradle@v6
        with:
          cache-read-only: ${{ github.ref != 'refs/heads/main' }}

      - name: Assemble sideload debug APK
        run: ./gradlew :app:assembleSideloadDebug --stacktrace

      - name: Upload debug APK
        uses: actions/upload-artifact@v7
        with:
          name: app-sideload-debug-${{ github.sha }}
          path: android-app/app/build/outputs/apk/sideload/debug/*.apk
          if-no-files-found: error
          retention-days: 14
```

## `.github/workflows/android-release.yml` (signed release on tag)

Required repository **secrets** (Settings → Secrets and variables → Actions; ideally scoped to a protected `release` environment that needs reviewer approval):
- `ANDROID_KEYSTORE_BASE64`: `base64 -w0 release.jks`
- `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`

```yaml
name: Android Release

on:
  push:
    tags:
      - "android-v*"        # e.g. android-v0.3.0
  workflow_dispatch:

permissions:
  contents: read

jobs:
  release:
    name: Build signed APK/AAB and publish GitHub Release
    runs-on: ubuntu-latest
    timeout-minutes: 45
    environment: release          # protected environment holding the signing secrets
    permissions:
      contents: write             # needed to create the GitHub Release
    defaults:
      run:
        working-directory: android-app
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: "17"

      - uses: gradle/actions/setup-gradle@v6
        with:
          cache-read-only: true

      - name: Decode keystore
        env:
          ANDROID_KEYSTORE_BASE64: ${{ secrets.ANDROID_KEYSTORE_BASE64 }}
        run: |
          echo "$ANDROID_KEYSTORE_BASE64" | base64 --decode > "$RUNNER_TEMP/release.jks"
          echo "ANDROID_KEYSTORE_PATH=$RUNNER_TEMP/release.jks" >> "$GITHUB_ENV"

      - name: Test, lint, then build signed artifacts
        env:
          ANDROID_KEYSTORE_PASSWORD: ${{ secrets.ANDROID_KEYSTORE_PASSWORD }}
          ANDROID_KEY_ALIAS: ${{ secrets.ANDROID_KEY_ALIAS }}
          ANDROID_KEY_PASSWORD: ${{ secrets.ANDROID_KEY_PASSWORD }}
        run: |
          ./gradlew test :app:lintSideloadRelease \
            :app:assembleSideloadRelease \
            :app:bundlePlayRelease \
            --stacktrace

      - name: Checksums
        run: |
          cd app/build/outputs
          sha256sum apk/sideload/release/*.apk bundle/playRelease/*.aab > SHA256SUMS.txt

      - name: Upload artifacts
        uses: actions/upload-artifact@v7
        with:
          name: release-${{ github.ref_name }}
          path: |
            android-app/app/build/outputs/apk/sideload/release/*.apk
            android-app/app/build/outputs/bundle/playRelease/*.aab
            android-app/app/build/outputs/SHA256SUMS.txt
          if-no-files-found: error

      - name: Publish GitHub Release (sideload APK for field devices)
        if: startsWith(github.ref, 'refs/tags/')
        uses: softprops/action-gh-release@v3
        with:
          files: |
            android-app/app/build/outputs/apk/sideload/release/*.apk
            android-app/app/build/outputs/SHA256SUMS.txt
          generate_release_notes: true
          draft: true

      - name: Remove keystore
        if: always()
        run: rm -f "$RUNNER_TEMP/release.jks"
```

Notes:
- The release is created as a **draft**, so a human publishes it. The APK name and output path depend on the flavor and AGP version, so check them on the first run.
- Play upload (r0adkll/upload-google-play or the Gradle Play Publisher plugin) is left out on purpose. The Play flavor has no SMS, and Play may be out of scope.
- `r0adkll/sign-android-release` (last release 2019) isn't needed: Gradle signing via env vars is simpler and current.

## `.github/workflows/dependency-submission.yml` (optional, enables Dependabot alerts for Gradle transitive deps)

```yaml
name: Dependency Submission

on:
  push:
    branches: [main]
    paths: ["android-app/**"]

permissions:
  contents: write

jobs:
  dependency-submission:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: "17"
      - uses: gradle/actions/dependency-submission@v6
        with:
          build-root-directory: android-app
```

## `.github/workflows/protocol-vectors.yml` (optional; sender ↔ app contract)

```yaml
name: Protocol vectors

on:
  pull_request:
    paths: ["protocol/**", "sender/**", "android-app/core-protocol/**"]
  push:
    branches: [main]
    paths: ["protocol/**", "sender/**", "android-app/core-protocol/**"]

permissions:
  contents: read

jobs:
  vectors:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: "17"
      - uses: gradle/actions/setup-gradle@v6
      - name: Android-side codec against vectors
        working-directory: android-app
        run: ./gradlew :core-protocol:test
      - name: Sender-side codec against vectors
        working-directory: sender
        run: ./gradlew test   # or: pip install -e . && pytest / npm ci && npm test
```

## `.gitignore`

```gitignore
# --- Gradle ---
.gradle/
**/build/
!gradle/wrapper/gradle-wrapper.jar
!**/src/**/build/
gradle-app.setting
.kotlin/

# --- Android Studio / IntelliJ ---
*.iml
.idea/*
!.idea/codeStyles/
!.idea/inspectionProfiles/
.navigation/
captures/
.externalNativeBuild/
.cxx/
*.hprof

# --- Local config & secrets (NEVER commit) ---
local.properties
keystore.properties
*.jks
*.keystore
!debug.keystore.example
google-services.json
secrets.properties
.env
.env.*

# --- Build outputs ---
*.apk
*.aab
*.ap_
*.dex
output-metadata.json
mapping.txt

# --- Kotlin / Java ---
*.class
*.log
hs_err_pid*

# --- OS / editors ---
.DS_Store
Thumbs.db
*.swp
.vscode/

# --- Sender (if Python/Node) ---
__pycache__/
*.py[cod]
.venv/
node_modules/
dist/
```

## `.github/dependabot.yml`

```yaml
version: 2
updates:
  - package-ecosystem: "gradle"
    directory: "/android-app"        # reads settings.gradle.kts, build files and gradle/libs.versions.toml
    schedule:
      interval: "weekly"
      day: "monday"
      timezone: "Asia/Karachi"
    open-pull-requests-limit: 10
    groups:
      androidx:
        patterns: ["androidx.*"]
      kotlin:
        patterns: ["org.jetbrains.kotlin*", "org.jetbrains.kotlinx*", "com.google.devtools.ksp*"]
      agp:
        patterns: ["com.android.*"]
      test:
        patterns: ["junit*", "org.junit*", "io.kotest*", "io.mockk*", "app.cash.turbine*"]
    labels: ["dependencies", "android"]

  - package-ecosystem: "gradle"
    directory: "/sender"             # drop if sender isn't Gradle; use "pip" or "npm" instead
    schedule:
      interval: "weekly"
    labels: ["dependencies", "sender"]

  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
    groups:
      actions:
        patterns: ["*"]
    labels: ["dependencies", "ci"]
```

## `.github/CODEOWNERS`

```
# Default reviewers
*                         @ORG/maintainers

# Protocol changes need sign-off from both app and sender owners
/protocol/                @ORG/protocol-owners
/android-app/core-protocol/ @ORG/protocol-owners

/android-app/             @ORG/android
/sender/                  @ORG/backend
/.github/                 @ORG/maintainers
```
(Replace `@ORG/...` with real team or user handles. These are placeholders.)

## Branch protection / ruleset for `main`

Use a repository **ruleset** (Settings → Rules → Rulesets) or classic branch protection:
- Require a pull request before merging, with 1 approval (2 for `/protocol/**` via CODEOWNERS), and **Require review from Code Owners**.
- Dismiss stale approvals on new commits.
- Required status checks: `static-checks`, `unit-tests`, `assemble-debug` (and `vectors` if used). Note that path-filtered workflows that don't run leave required checks "pending". Either add a no-op job that always runs, or use rulesets with conditional checks.
- Require branches to be up to date; require linear history (squash merge).
- Block force pushes and deletions.
- Restrict who can push `android-v*` tags (a tag ruleset) because tags trigger signed releases.
- Protect the `release` environment: required reviewers, and deployments only from tags.
- Turn on secret scanning + push protection, and Dependabot alerts/security updates.

## Other notes

- Set `org.gradle.caching=true` and `org.gradle.configuration-cache=true` in `android-app/gradle.properties` for faster CI. Confirm plugin compatibility first: configuration-cache support in the detekt/ktlint plugins is unverified.
- Add an instrumented-test job later with `reactivecircus/android-emulator-runner@v2` (v2.38.0). SMS can be injected into an emulator with `adb emu sms send <number> <text>`, which is handy for end-to-end tests of the receiver.
- License: choose Apache-2.0 or MIT if you want to reuse code from capcom6 (Apache-2.0) and dhis2 (BSD/Apache). Only study AGPL projects (textbee, CHT, Signal).
