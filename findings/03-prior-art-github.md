# 03: Prior art, open-source building blocks, GitHub landscape

Researched 2026-12-11. GitHub numbers come from `gh repo view` / `gh api` on that date. Anything marked **unverified** comes from memory or a secondary source and was not confirmed against a primary source.

## Summary (5 bullets)

1. **SMS-as-data is a well-tested pattern in global health and development.** DHIS2 (Android Capture plus the `sms-compression` lib), Medic CHT (cht-gateway, SMS forms), RapidPro/TextIt and FrontlineSMS have all shipped it, so this idea is not novel. What is new is a **teacher-facing, receive-only "compiler" app** for Pakistan. DHIS2 is the closest analogue: it compresses structured records into SMS and matches confirmation SMS replies.
2. **DHIS2's distribution pattern is the one to copy.** DHIS2 Capture ships two build flavors. The `dhis2` flavor declares `SEND_SMS`, `RECEIVE_SMS` and `READ_SMS` and is distributed as an APK. The `dhis2PlayServices` flavor's manifest has no SMS permissions, i.e. the Play build drops SMS. Google Play allows `RECEIVE_SMS` only for default SMS handlers or a narrow list of exceptions, and "receive structured data from our server" is not on that list. Every serious SMS-gateway app we checked ships its SMS build outside Play: capcom6 and textbee use APKs, cht-gateway uses GitHub releases.
3. **Best code to reuse:** `capcom6/android-sms-gateway` (6,125 stars, Apache-2.0, pushed 2026-12-11, receives text **and binary data SMS**) for the receiver, foreground service and WorkManager patterns. `dhis2/sms-compression` (Apache-2.0, Java) as a reference design for bit-packed compression. AGPL projects (textbee, cht-gateway, cht-android, Signal) are fine to study but risky to copy code from into a closed app.
4. **Recommended stack:** Kotlin + Jetpack Compose + Room + WorkManager. A manifest `BroadcastReceiver` for `SMS_RECEIVED`, with `Telephony.Sms.Intents.getMessagesFromIntent` doing carrier-level concatenation. On top of that, our own app-level framing (msg-id / part / total / CRC) as protection against out-of-order or missing parts. Payload: protobuf-lite (Wire) or kotlinx-serialization CBOR, then compression, then a GSM-7-safe text encoding (Base64/Base85-ish) or 8-bit **data SMS** on a port.
5. **Server side:** don't build a gateway first. Use a Pakistani bulk-SMS aggregator API or an Android-phone gateway (capcom6 / textbee self-hosted) for pilots. RapidPro/Courier is overkill unless two-way flows are needed later.

## Prior-art table

| Project | What it does | SMS direction | Distribution / permission route | Repo | Stars | Last push | License | Reuse value |
|---|---|---|---|---|---|---|---|---|
| DHIS2 Android Capture | Health data capture; SMS fallback sync of compressed records, confirmation SMS parsing | Send + receive confirmations | Play flavor **without** SMS perms; `dhis2` flavor (APK) with SEND/RECEIVE/READ_SMS | [dhis2/dhis2-android-capture-app](https://github.com/dhis2/dhis2-android-capture-app) | 67 | 2026-12-10 | BSD-3-Clause | Flavor split pattern, SMS UX (status, retries) |
| DHIS2 Android SDK (SMS module) | `convert*()` / `send()` / `checkConfirmationSms()` API | Both | Library; host app must request READ_PHONE_STATE, SEND_SMS, READ_SMS, RECEIVE_SMS | [dhis2/dhis2-android-sdk](https://github.com/dhis2/dhis2-android-sdk) | 40 | release 1.15.1 (2026-11-27) | BSD-3-Clause | API design for "how many SMS will this take", confirmation matching |
| dhis2/sms-compression | Java lib that compresses DHIS2 submissions into SMS; shared client/server; versioned (v1, v2) | n/a (codec) | JitPack | [dhis2/sms-compression](https://github.com/dhis2/sms-compression) | 0 | 2026-02-10 | Apache-2.0 | **Reference codec design**: versioned, bit-packed, shared client/server |
| Medic CHT gateway | Turns an Android phone into an SMS gateway for CHT server (HTTP JSON polling API, idempotent by message id, CDMA multipart mode) | Both (gateway) | GitHub Releases APK (no Play) | [medic/cht-gateway](https://github.com/medic/cht-gateway) | 85 | 2024-02-28 (stale) | AGPL-3.0 | Gateway API spec (idempotence, delivery status), CDMA multipart caveat |
| Medic CHT core / cht-android | Offline-first community health toolkit; SMS forms ("textforms") parsed server-side | Server-side SMS parsing | cht-android on Play (unverified for SMS perms) | [medic/cht-core](https://github.com/medic/cht-core), [medic/cht-android](https://github.com/medic/cht-android) | 568 / 30 | 2026-12-10 / 2026-12-02 | AGPL-3.0 | Compact text form syntax ideas (e.g. `J1 name age`), unverified details |
| RapidPro / TextIt + Courier | Visual flow builder for SMS/IVR/WhatsApp; Courier is the Go message gateway | Both (server) | Server; uses aggregators/channels | [rapidpro/rapidpro](https://github.com/rapidpro/rapidpro), [nyaruka/courier](https://github.com/nyaruka/courier) | 912 / 122 | 2026-04-21 / 2026-12-10 | NOASSERTION (AGPL per project, unverified) | Server-side if we later need two-way flows; channel adapters |
| FrontlineSMS | Classic desktop/web SMS hub for NGOs | Both | Desktop; product moved to hosted/commercial (unverified) | [frontlinesms/frontlinesms2](https://github.com/frontlinesms/frontlinesms2) | 252 | 2017-10-31 (dead) | none detected | Historical only |
| Ushahidi SMSSync | Android SMS gateway: forwards incoming SMS to URL, sends queued replies | Both | Was on Play, F-Droid, GitHub Releases | [ushahidi/SMSSync](https://github.com/ushahidi/SMSSync) | 1,230 | 2021-11-24 (stale) | LGPL-3.0 | Old but readable receiver/forwarder code; pre-modern Android |
| capcom6 SMS Gateway for Android | Phone as SMS API (local or cloud server); webhooks `sms:received`, `sms:data-received`, MMS; multipart send | Both, incl. **binary data SMS** | GitHub Releases APK/AAB (sideload); min Android 5.0 | [capcom6/android-sms-gateway](https://github.com/capcom6/android-sms-gateway) | 6,125 | 2026-12-11 (v1.79.6, 2026-12-08) | Apache-2.0 | **Top reuse candidate**: modern Kotlin receivers, data-SMS handling, also usable as our pilot sender |
| textbee | Phone as SMS API + NestJS API + Next.js dashboard; HMAC-signed webhooks | Both | APK from textbee.dev, "not through the Play Store"; Android 7+ | [textbee/textbee](https://github.com/textbee/textbee) | 3,444 | 2026-12-11 (v2.11.0) | AGPL-3.0 | Self-hostable sender for pilots; study only (AGPL) |
| ODK Collect | Offline form filling; syncs over HTTP | No SMS (no `RECEIVE_SMS` in code search) | Play | [getodk/collect](https://github.com/getodk/collect) | 809 | 2026-12-11 | NOASSERTION (Apache-2.0, unverified) | Form-definition / offline UX ideas only |
| Signal Android | Messenger; **dropped SMS support in 2023** (unverified date) | Was default SMS app | Play (default-handler route) | [signalapp/Signal-Android](https://github.com/signalapp/Signal-Android) | 29,775 | 2026-12-10 | AGPL-3.0 | Shows the "become default SMS app" route works but is heavy |
| Bridgefy | BLE mesh messaging SDK, **not SMS** | n/a | Commercial SDK | [bridgefy/sdk-android](https://github.com/bridgefy/sdk-android) | 31 | 2026-04-15 | Other (proprietary) | Offline alternative transport, not prior art for SMS |
| "Internet over SMS" hobby projects | SMS-to-web bridges | Both | Hackathon code | e.g. [LennoxLow/TetherTextBot](https://github.com/LennoxLow/TetherTextBot) (29), [ccrowley96/HackPrinceton](https://github.com/ccrowley96/HackPrinceton) (3) | small | 2025 / 2024 | various | Proof that chunking works; no production quality |

## Per-project notes

### DHIS2 (closest analogue)
- The Android SDK compresses SMS payloads with `sms-compression`, a library "shared with the backend". The server's SMS version should be checked with `getSmsVersion()`. v1 supports aggregate and tracker/event data (with known tracker bugs). v2 adds empty lists, POINT geometry and combined enrollment+event. Source: https://developers.dhis2.org/docs/mobile/android-sdk/sms
- The SDK exposes `convert*()`, which returns **how many SMS are needed**, `send()` with progress states, and `checkConfirmationSms(date)`, which listens for the server's reply SMS and filters by sender number. Our app needs the receive side of this.
- Distribution: `app/src/dhis2/AndroidManifest.xml` declares SEND/RECEIVE/READ_SMS. `app/src/dhis2PlayServices/AndroidManifest.xml` declares none. https://github.com/dhis2/dhis2-android-capture-app/tree/develop/app/src (we read the manifests through the GitHub API; the branch name in this URL is unverified.)
- DHIS2 warns that its own Android SMS *gateway* app is for testing only: it has flaws with multipart and concurrent SMS and can be killed by the OS. https://docs.dhis2.org/en/manage/concepts/using-gateways-for-sms-reporting.html. **Lesson:** budget real effort for multipart reassembly and background reliability.
- Lessons to copy: a versioned codec shared between sender and receiver; a "this needs N SMS" estimate; confirmation by submission ID.

### Medic CHT
- The cht-gateway API is JSON over HTTP, deduplicated by `id`, and allows repeated delivery reports. It has a "CDMA compatibility mode" because some networks truncate or drop multipart SMS. https://github.com/medic/cht-gateway
- Distributed through GitHub Releases APKs. AGPL-3.0.
- Lesson: **make the protocol idempotent** (same message id → same result) and expect parts to be dropped or duplicated.

### RapidPro / TextIt / Courier
- A mature server-side flow engine with many channel adapters (aggregators, Android relayer). It doesn't fit as the core here because our payloads are machine-readable, not conversational. Consider Courier only if a two-way teacher SMS menu is needed later. https://github.com/rapidpro/rapidpro, https://github.com/nyaruka/courier

### Ushahidi SMSSync / FrontlineSMS
- Historically important, now stale (2021 and 2017). SMSSync was on Play and F-Droid before Google's 2019 SMS permission policy (the timing is unverified). FrontlineSMS v2 is dead on GitHub.

### capcom6/android-sms-gateway (strongest reuse)
- Apache-2.0, Kotlin, very active (v1.79.6 released 2026-12-08). Permissions: SEND_SMS, plus optional READ_PHONE_STATE, READ_SMS, RECEIVE_SMS and RECEIVE_MMS/WAP_PUSH. Handles **data SMS** (`sms:data-received`) and multipart sending. Distributed as sideloaded APK/AAB. https://github.com/capcom6/android-sms-gateway
- Two uses: (a) a code reference for receivers and foreground services on Android 14/15; (b) a **pilot sender**: a spare Android phone with a Pakistani SIM, driven by our server's REST calls.

### textbee
- AGPL-3.0; Android app + NestJS API + Next.js dashboard; APK only ("not through the Play Store"); Android 7+. Good self-hosted sender for pilots. Don't copy code into a non-AGPL app. https://github.com/textbee/textbee

### Google Play constraints (context for every project above)
- SMS and Call Log permissions are allowed only for the default SMS/Phone/Assistant handler, or for listed exceptions after a Permissions Declaration Form. Exceptions include SMS-based money management, financial transactions, device automation, connected-device companion, backup/restore and enterprise management. None covers "receive app data from our server". https://support.google.com/googleplay/android-developer/answer/10208820
- Permission-free alternatives:
  - **SMS Retriever API**: a message of at most 140 bytes containing an 11-character app hash, intended for OTPs, so it is a poor fit for a data stream. https://developers.google.com/identity/sms-retriever/verify
  - **SMS User Consent API**: needs a user tap per message (unverified).
- Implication: plan for **sideload/MDM distribution** of the SMS build, with an optional Play build that uses internet sync only (the DHIS2 pattern). Agent 01 covers feasibility in more depth.

## Building blocks

### Android (Kotlin)
| Need | Choice | Notes / source |
|---|---|---|
| Receive SMS | Manifest `BroadcastReceiver` for `android.provider.Telephony.SMS_RECEIVED`; `Telephony.Sms.Intents.getMessagesFromIntent(intent)` | The platform joins carrier-concatenated parts that arrive in one broadcast. Still add app-level framing (unverified whether all OEMs deliver every part in one broadcast). |
| Binary payloads | Data SMS: `SmsManager.sendDataMessage(dest, null, port, bytes, …)`; receive `android.intent.action.DATA_SMS_RECEIVED` with `android:port` | 140 bytes/SMS of raw 8-bit data. **Carrier/aggregator support in Pakistan unverified**: many bulk-SMS APIs only send text. capcom6 has working data-SMS code. |
| Text-safe encoding | Base64url (≈105 payload bytes in 160 GSM-7 chars) or a custom GSM-7 alphabet Base85-style | Avoid any non-GSM-7 char, which forces UCS-2 and 70 chars/SMS. |
| Serialization | **Wire** (Square protobuf, Kotlin codegen; [square/wire](https://github.com/square/wire), 4,437 stars, Apache-2.0) or protobuf-javalite ([protocolbuffers/protobuf](https://github.com/protocolbuffers/protobuf) v37.0, 2026-12-09); or **kotlinx-serialization CBOR/ProtoBuf** ([Kotlin/kotlinx.serialization](https://github.com/Kotlin/kotlinx.serialization) v1.13.0, Apache-2.0) | Protobuf gives schema evolution plus cross-language server codegen. kotlinx is lighter if the server is also Kotlin. |
| Compression | `java.util.zip.Deflater` with a **preset dictionary** (zero deps); or zstd with a trained dictionary ([luben/zstd-jni](https://github.com/luben/zstd-jni), BSD-2, native libs); or pure-Java [airlift/aircompressor](https://github.com/airlift/aircompressor) (3.17, Apache-2.0) | For 100–500 byte payloads, a shared dictionary matters more than the algorithm. Generic compressors often *grow* tiny inputs. Field-level bit packing (the DHIS2 approach) usually wins. |
| Storage | Room (`androidx.room`) with tables `sms_part(msg_id, part_no, total, payload, received_at)` and `message(msg_id, type, json, status)` | Unique index on (sender, msg_id, part_no) for idempotence. |
| Background work | WorkManager to reassemble, decode and notify. Keep the receiver tiny (`goAsync()` + enqueue). | Receivers have about 10s. Doze is fine for SMS broadcasts because they are exempt from background-start limits for manifest receivers (unverified for all API levels). |
| UI | Jetpack Compose + Material 3; Urdu RTL support | |
| Integrity / authenticity | CRC32 per message; HMAC-SHA256 truncated to 4–8 bytes with a per-school key (`javax.crypto`) | Anyone can send an SMS that looks like ours. Allowlisting the sender ID alone is weak. |
| Tests | JUnit5/Kotest; golden test vectors from `protocol/test-vectors/` shared with the sender | |

### Server / sender side
- **Pilot:** capcom6 SMS Gateway (Apache-2.0, REST, cloud or local mode) or textbee self-hosted, on a spare Android phone with a Jazz/Zong/Telenor/Ufone SIM. Watch per-SIM daily SMS caps and PTA rules (unverified; agent covering Pakistan regulation).
- **Scale:** a Pakistani bulk-SMS aggregator with a branded sender ID. Twilio/Vonage reach Pakistan but are pricier (unverified).
- **Client libs:** capcom6 has client SDKs, e.g. a Go client [ajay1212122/sms-gateway-go-client](https://github.com/ajay1212122/sms-gateway-go-client) (164 stars). Ownership and affiliation with capcom6 are unverified, so check before depending on it.
- **Sender codec:** implement in Kotlin/JVM so `protocol/` code is shared with Android, or in Python/TS against shared test vectors.

## Sources
- https://github.com/dhis2/dhis2-android-capture-app (manifests under app/src/dhis2 and app/src/dhis2PlayServices)
- https://github.com/dhis2/dhis2-android-sdk
- https://github.com/dhis2/sms-compression
- https://developers.dhis2.org/docs/mobile/android-sdk/sms
- https://docs.dhis2.org/en/manage/concepts/using-gateways-for-sms-reporting.html
- https://community.dhis2.org/t/android-capture-and-sms/46991
- https://github.com/medic/cht-gateway, https://github.com/medic/cht-core, https://github.com/medic/cht-android
- https://github.com/rapidpro/rapidpro, https://github.com/nyaruka/courier
- https://github.com/frontlinesms/frontlinesms2
- https://github.com/ushahidi/SMSSync
- https://github.com/capcom6/android-sms-gateway (README; releases v1.79.6)
- https://github.com/textbee/textbee (README; releases v2.11.0)
- https://github.com/getodk/collect
- https://github.com/signalapp/Signal-Android
- https://github.com/bridgefy/sdk-android
- https://support.google.com/googleplay/android-developer/answer/10208820 (Play SMS/Call Log policy)
- https://developers.google.com/identity/sms-retriever/verify
- https://github.com/square/wire, https://github.com/Kotlin/kotlinx.serialization, https://github.com/airlift/aircompressor, https://github.com/luben/zstd-jni
