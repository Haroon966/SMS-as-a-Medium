# 02 — Message format, encoding and "compiler" design

Angle: wire format, encoding density, reliability, security, and the parser/reassembler ("compiler").
Research date: 2026-12-11. Size figures marked "computed" come from a local Python script (zlib/deflate level 9, raw stream) run on example payloads. They are not taken from a cited source.

## Summary

1. **Make every app-level part its own single SMS (160 GSM-7 chars or fewer). Don't rely on carrier concatenation (UDH).** Number the parts and reassemble them in the app. This avoids carrier/handset reassembly bugs, and it lets the app resend one lost part. Out-of-order parts, duplicates and lost parts are all handled by `msgid + seq/total` plus a stored part table.
2. **Never put Urdu script on the wire as text.** A single non-GSM character forces the whole SMS into UCS-2: 70 chars per SMS, or 67 per concatenated part. Instead, encode the payload as UTF-8, compress it with raw deflate, and send it as Base64url, which is GSM-7-safe ASCII. Computed results: a 138-char Urdu note takes 3 UCS-2 segments raw but 2 SMS this way, and a 235-char mixed Urdu/English result card takes 4 UCS-2 segments raw but 3 SMS.
3. **Avoid GSM-7 extension characters in the format.** `| ^ { } [ ] ~ \ €` each cost 2 septets, and some gateways mangle them. That rules out the `|` delimiter in the brief and standard Base85/Base91 alphabets. Use `.` `/` `#` `-` `_` instead.
4. **Authenticate every message.** Sender IDs and numbers can be spoofed. Put a truncated HMAC-SHA256 tag (8 bytes) over the reassembled body, plus `issuedAt` and a counter for replay protection. Per-part CRC-16 (3 chars) only finds which part was mangled. Use per-device keys or an Ed25519 signature (64 bytes) for broadcast, because a key shared by all receivers lets any one of them forge messages.
5. **Prior art supports positional, schema-driven formats, versioned compression, and a server confirmation SMS** (ODK compact tags, CHT positional JSON forms / Textforms, DHIS2 `sms-compression`). There is one big warning: ODK removed SMS submission because of Google Play SMS-permission restrictions. Receiving SMS in the background requires default-SMS-handler status or a Play exception, which affects distribution and possibly the format (see §5.4).

## 1. SMS limits

| Item | Value | Notes / source |
|---|---|---|
| Single SMS, GSM-7 | 160 chars (140 octets × 8/7) | [Wikipedia: Concatenated SMS](https://en.wikipedia.org/wiki/Concatenated_SMS), [Twilio PK guidelines](https://www.twilio.com/guidelines/pk/sms) |
| Single SMS, UCS-2 (needed for any Urdu script) | 70 chars | [sent.dm Pakistan guide](https://www.sent.dm/resources/pakistan-sms-guide) |
| Single SMS, 8-bit binary | 140 bytes | [SmsManager docs](https://developer.android.com/reference/android/telephony/SmsManager), [sms-gate data SMS](https://docs.sms-gate.app/features/data-sms/) |
| Concatenated part, 8-bit ref UDH (IEI 0x00, 6 octets) | 153 GSM-7 / 67 UCS-2 / 134 bytes | [Wikipedia](https://en.wikipedia.org/wiki/Concatenated_SMS), [didlogic](https://didlogic.com/learn/sms-character-limits-and-concatenation/) |
| Concatenated part, 16-bit ref UDH (IEI 0x08, 7 octets) | 152 GSM-7 / 66 UCS-2 | [didlogic](https://didlogic.com/learn/sms-character-limits-and-concatenation/) |
| Max parts per concatenated message | 255 (1-octet "total" field) | [Wikipedia: UDH](https://en.wikipedia.org/wiki/User_Data_Header). In practice operators advise 6 parts or fewer ([Telekom/Vonage](https://docs.developer.telekom.com/en/messaging/sms/guides/concatenation-and-encoding)) |
| GSM-7 extension chars (cost 2 septets each) | `^ { } \ [ ~ ] \| €` and form feed | 3GPP TS 23.038 ([spec index](https://www.3gpp.org/ftp/specs/)). Also widely documented by vendors |
| Binary SMS with port addressing | Android `sendDataMessage(dest, sc, port, bytes, …)`; received via `DATA_SMS_RECEIVED` + port filter | [SmsManager](https://developer.android.com/reference/android/telephony/SmsManager). The receive broadcast is not officially documented, and Android O preview breakage was reported ([SO archive](https://kiwix.lema.org/stackoverflow.com_en_all_2023-11/questions/3757229/how-to-send-and-receive-data-sms-messages)). iOS cannot receive these ([Cisco](https://developer.cisco.com/docs/mobility-services/send-data-sms-to-subscriber)) |
| SMS Retriever API message | 140 bytes or fewer, must contain an 11-char app hash | [Google SMS Retriever](https://developers.google.com/identity/sms-retriever/verify) |
| Urdu national language shift table | Defined in 3GPP TS 23.038 (Rel-8+) and would allow 7-bit Urdu | Handset/SMSC support in Pakistan is **unverified**. Do not rely on it |

Delivery caveats:
- Parts of a concatenated SMS can arrive out of order or go missing, and some implementations have reassembly bugs ([Wikipedia talk](https://www.wikipedia.org/wiki/Talk:Concatenated_SMS)).
- SMS has no end-to-end delivery guarantee. Delivery reports, where available, only confirm handset receipt.
- PTA-directed operator spam filtering exists and has blocked spoofed brand sender IDs ([ProPakistani 2010](https://propakistani.pk/2010/05/04/filteration-of-spam-sms-is-being-implemented-by-celcos/amp/)). Whether filters flag high-entropy Base64 bodies is **unverified** and needs field tests on Jazz, Zong, Telenor/Ufone.
- Commercial sender IDs must be registered with PTA and the carriers ([Telerivet](https://www.telerivet.com/blog/pakistan-sms-compliance-pta), [Clickatell](https://clickatell.com/sms-country-regulations/pakistan)).

## 2. Reliability design

| Problem | Mechanism |
|---|---|
| Out-of-order parts | `seq/total` in every part. Store parts keyed by `(sender, msgid, seq)` and assemble only when all `1..total` are present. |
| Duplicates (carrier retries, sender resends) | Unique constraint on `(sender, msgid, seq)`, so inserts are idempotent. Completed `msgid`s go in a "done" table, and late duplicates are dropped. |
| Lost parts | Per-message timer. After T1 (for example 10 min after the last part arrives), send a NACK reply SMS listing the missing seqs. Give up after T2 (for example 48 h) and mark the message `EXPIRED`. |
| Mangled part (gateway char substitution, truncation) | Per-part CRC-16 over the header and chunk. A bad CRC is treated as missing, which triggers a NACK for that seq. |
| End-to-end integrity and authenticity | HMAC tag over the whole reassembled body. It also catches a wrong part spliced in from a reused msgid. |
| Msgid reuse / collisions | Msgid is scoped per sender. The sender takes it from a monotonic counter (4 base62 chars ≈ 14.7 M values) and does not reuse it within T2. |
| Sender confirmation | Optional ACK reply `#TA1.K7Q2.A` after successful compile. DHIS2 uses the same pattern: a server confirmation SMS matched by submission ID ([DHIS2 SDK SMS](https://developers.dhis2.org/docs/mobile/android-sdk/sms)). Make it opt-in per message type (`flags`), because every ACK costs an SMS from the user's balance. |
| Ordering between messages | Body carries `issuedAt` and a counter, so the app can show the newest record and ignore stale updates. |

NACK/ACK format: `#TA1.<msgid>.N.<seq>,<seq>...` and `#TA1.<msgid>.A`. Sender policy: resend only the listed parts, at most 2 rounds, then alert an operator.

## 3. Encoding options

### 3.1 Alphabets (characters that survive as GSM-7)

| Encoding | Bytes per char | Payload bytes in 140 chars (one SMS minus a 20-char header) | Risk |
|---|---|---|---|
| Raw binary SMS (port-addressed) | 1.0 (140 B/SMS) | 140 B (no text header needed; 134 with UDH) | Carrier/OS support varies, Android only, no inbox fallback |
| Base64url (`A–Z a–z 0–9 - _`) | 0.75 | 105 B | Lowest. All chars are GSM-7 basic and ASCII. **Recommended default** |
| "Base85-GSM" (custom: 62 alnum + `!"#$%&'()*+,-./:;<=>?@_`) | 0.80 | 112 B | `@` is GSM 0x00, and some SMSC/C-string stacks truncate at NUL (**unverified**). Quotes may be "smartened" by gateways (**unverified**). Gain is only about 6.7% |
| Standard Base85 (Z85/Ascii85) / Base91 | 0.80 / ~0.81 | lower in practice | Alphabets include `{ } [ ] ^ ~ \|`, which cost 2 septets each. **Avoid** |
| Raw 7-bit packing using all 128 GSM code points | 0.875 | 122 B | ESC (0x1B), CR/LF, `@`/NUL and non-ASCII chars get mangled by gateways. Not feasible through text APIs |

### 3.2 Schemas and compression

- **Positional fields** (CHT/ODK style). A schema version plus a type code fixes the field order, and only values go on the wire. `#TA1.K7Q2.R.A.GBPS-1123.261211.31.4.AK.Two students sick` is 56 chars, against 137 for the equivalent JSON (computed).
- **CBOR / protobuf.** Good for typed numeric data (varints, no keys). Protobuf needs shared `.proto` files, the same model Meshtastic uses ([Meshtastic protobufs](https://github.com/meshtastic/protobufs), details **unverified**). On short records it wins mainly against JSON. Against positional text with a fixed schema the difference is small.
- **Deflate (raw, no zlib header).** Weak on very short strings. Computed: 137-byte JSON became 119 bytes, and 249-byte Urdu UTF-8 became 156 bytes (Urdu UTF-8 is redundant, since every letter has a 0xD8–0xDB lead byte).
- **Preset dictionary.** Deflate `setDictionary` or zstd with a trained dictionary built from past messages. This is the biggest lever for short repetitive messages, because school names, subjects and stock Urdu phrases go into the dictionary. Both ends must ship the same dictionary version, so put its ID in the header. Expected gain over plain deflate is 1.5–3× for under-200-byte messages (**unverified**, needs a benchmark on a real corpus).
- **smaz / shoco.** Tuned for English text. Not useful for Urdu unless retrained (shoco supports custom models).
- **SMS-specific compression prior art.** Serval `smac` ([fork](https://github.com/kevjc/smac)) and a UCT lossy dictionary method ([UCT](https://open.uct.ac.za/items/ed85cca0-3cfe-4189-b92e-13c23d508dbb)).
- **Urdu options:**
  - (a) UCS-2 raw: simplest, but 70/67 chars per SMS.
  - (b) UTF-8 → deflate → Base64url: recommended.
  - (c) Custom 1-byte Urdu code page (about 40 letters plus diacritics, digits and punctuation fit in 7 bits), then deflate, then Base64url. Halves the size before compression. Worth it only if Urdu dominates.
  - (d) Roman Urdu transliteration: 1 GSM char per letter and widely used informally in Pakistani SMS, but lossy, ambiguous, and harder to read for some users. Fine for labels, not for official text.
  - (e) GSM Urdu national shift table: **unverified** support.

### 3.3 Character-cost comparison (computed)

| Payload | Raw on wire | Deflate + Base64url | Notes |
|---|---|---|---|
| Attendance JSON, 137 ASCII chars | 137 chars = 1 SMS (no room for a header) | 159 chars | Positional text is 56 chars, 1 SMS with room to spare. **Best: positional, no compression** |
| Urdu note, 138 chars (249 B UTF-8) | UCS-2: 138 > 134, so **3 concatenated segments** | 208 chars, **2 SMS** with v0 header (140 payload chars each) | Custom code page: about 138 B → 184 chars, also 2 SMS. Dictionary would likely reach 1–2 (**unverified**) |
| Result card, mixed Urdu/English, 235 chars (331 B UTF-8) | UCS-2: **4 segments** (3×67 = 201 < 235) | 285 B blob incl. 6 B header + 8 B HMAC → 380 chars, **3 SMS** | Worked example in §5 |
| Same card via binary data SMS | n/a | 285 B → 3 binary SMS (140 B each, minus a small binary header) | Only if data-SMS delivery is confirmed on PK carriers |

Rule of thumb: ASCII-only short records use positional text with no compression. Anything containing Urdu or more than about 150 chars goes UTF-8 → deflate (later with a dictionary) → Base64url.

## 4. Security

- **Spoofing is real.** Number and alphanumeric sender IDs can be faked. Pakistani press has covered fake-sender tools and PTA complaint volumes (over 150k spam/fraud complaints in 2023) ([ProPakistani 2012](https://propakistani.pk/2012/09/26/what-is-fake-sms-sender-and-how-to-trace-it/), [Tribune 2026](https://tribune.com.pk/story/2567734/SMS-Blasters:-scam-texts-on-steroids,-Pakistan-may-be-next)). SMS blasters (fake base stations) make spoofing easier still. **Never trust the sender field.** Use it only as a routing hint and as a key for the part table.
- **Authentication.** Compute `tag = HMAC-SHA256(K, "TA1" ‖ msgid ‖ body)[0:8]`, appended to the body before encoding.
  - 64-bit forgery resistance per attempt is plenty for SMS, where an attacker pays for every try.
  - A 4-byte tag is acceptable for low-value messages if the app rate-limits failures.
- **Key model.**
  - Server → device: provision a per-device key `K_dev` at enrolment, by QR code or during one online session.
  - Broadcast to many devices: a shared HMAC key lets any device forge messages to the others. Use Ed25519 instead (64-byte signature, about 86 Base64 chars, roughly 0.6 SMS of overhead per message). Alternatively, send per-device-tagged copies.
  - Device ↔ device: pairwise keys exchanged by QR code.
- **Replay protection.** The authenticated body header carries `keyId`, `issuedAt` (uint32 seconds) and `counter` (uint16). Reject a message if any of these holds:
  - its `counter` is at or below the last accepted counter for that key, allowing a small window for reordering;
  - it is older than N days;
  - its msgid is already in the done table.
- **Optional encryption** (grades, health data). Two options:
  - AES-CTR followed by HMAC (encrypt-then-MAC). The nonce is derived from `(keyId, counter, msgid)`, so it costs zero wire bytes.
  - ChaCha20-Poly1305 with an implicit nonce.
  - The overhead is just the tag. Never reuse a nonce, which is why the counter must be persisted on the sender.
- **Per-part CRC is not security.** It only detects transport damage and finds which part needs a NACK.
- **Where to store keys:** Android Keystore. Wipe keys on unenrol.

## 5. Proposed wire format v0 ("TA1")

### 5.1 Layout (each part = one standalone SMS of 160 chars or fewer, GSM-7 basic ASCII only)

```
#TA1.<msgid>.<seq>/<total>.<type>.<chunk>.<crc>
```

| Field | Width | Content |
|---|---|---|
| `#TA1` | 4 | Magic plus protocol version. Lets the app filter cheaply (`startsWith("#TA1.")`) |
| `msgid` | 4 | Base62, per-sender monotonic |
| `seq/total` | 3–5 | Decimal, 1-based, total 99 or fewer (practical cap 10) |
| `type` | 1 | `R` record, `N` NACK, `A` ACK, `K` key/admin, `P` plain positional (uncompressed ASCII) |
| `chunk` | ≤ 140 | Base64url slice of the encoded blob (no padding). No `.` in the alphabet, so the field is unambiguous |
| `crc` | 3 | CRC-16/CCITT-FALSE over everything before the final `.`, as 3 Base64url chars |

Overhead is 20 chars per part for single-digit seq/total. A compact fixed-width variant without delimiters, using Base85-GSM, costs about 13 chars, but the gain is small. Defer it to v1 after carrier tests.

The blob, before Base64url, is:

```
body = schemaVer(1) keyId(1) issuedAt(u32 BE) counter(u16 BE) || payload
payload = rawDeflate( fields joined by 0x1F )      // flag-less in v0; type 'P' = no compression
blob = body || HMAC-SHA256(K, "TA1" || msgid || body)[0..8]
```

### 5.2 Worked example (computed with real deflate, HMAC and CRC; test key `0011…eeff`)

The record is a result card: school `GBPS-1123`, `Class 5-B`, student `عائشہ خان`, subject marks, position, a 100+ char Urdu teacher remark, and the next PTM date. The content is 235 chars. As UTF-8 that is 331 B, which deflates to 269 B. Adding the 6 B header and 8 B tag gives a 285 B blob, or 380 Base64url chars. Sent as UCS-2 text, the same content would need 4 segments.

```
#TA1.K7Q2.1/3.R.AQFrHAtAEJJNj8FKw0AQhh9l5wWCm8S26eZWEfFQCVYfINRgAzEFE8FrxAYPOZU-g7GChk1DQQ8-x2z2ZZytFy_L_LPf___MJTubBDPLth2XnSRhlsHAmjD8whpfsdM.BMj
#TA1.K7Q2.2/3.R.F4CfWqmTTMF-IkeefprdJnC3EcOBf3988CM_zZ_M4SueRGNn-eZaEd3GYizFnwTKL83iZgnvkHv9PVKVeA6kdqJUudPWn33SB77TBD1XS0G91pTeAUleE7nVl4Kr_Nk.F3x
#TA1.K7Q2.3/3.R.RLu8YMnXo6gIB7lOoFJRkpcU1GUrV6xsbEA-6ooW-wpSiJ3YExRrrO2FpzIYm-6X9Q0gfWh0etoC-pdGuUNO16wy6ixxyCq6kAhztDy3YshwMfC85_AbHY4AD4EUcX.JuU
```

Each line is 146–147 chars, so each is a single GSM-7 SMS with no UDH. If part 2 arrives first, it is stored. If part 2 is lost, the app replies `#TA1.K7Q2.N.2` after T1 and the sender resends only that line. Once all parts are in, the app:
1. concatenates the chunks by seq and decodes them (285 B);
2. splits off the last 8 B as the tag (`b1d8e000f8114717`) and verifies the HMAC;
3. checks the replay rules;
4. inflates the payload, splits on 0x1F, and maps the fields via schema `R`, v1;
5. renders the result card.

### 5.3 Parser / reassembler ("compiler") design

State per message: `RECEIVING → COMPLETE → VERIFIED → COMPILED`. A message can also end in `REJECTED` (bad tag, replay or schema) or `EXPIRED` (T2 elapsed).
Storage (Room/SQLite):
- `parts(sender, msgid, seq, total, type, chunk, receivedAt, PK(sender,msgid,seq))`
- `messages(sender, msgid, state, total, firstSeen, lastSeen, nackCount, resultJson)`
- `replay(keyId, lastCounter)`

Idempotency comes from the primary keys plus the "done" state check. Timers use WorkManager: a NACK check at T1 and expiry at T2. Every step is resumable after process death, because all state lives in the DB.

```kotlin
// ---- Receive (BroadcastReceiver for SMS_RECEIVED, or the default-SMS-app path) ----
class SmsIn : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        // A carrier-concatenated SMS arrives as several PDUs in one intent: join per sender.
        Telephony.Sms.Intents.getMessagesFromIntent(intent)
            .groupBy { it.originatingAddress ?: "" }
            .forEach { (sender, pdus) ->
                val text = pdus.joinToString("") { it.messageBody ?: "" }
                if (text.startsWith("#TA1.")) {
                    val work = OneTimeWorkRequestBuilder<IngestWorker>()
                        .setInputData(workDataOf("s" to sender, "t" to text)).build()
                    WorkManager.getInstance(ctx).enqueue(work)   // keep onReceive fast
                }
            }
    }
}

// ---- Lexer / part parser ----
data class Part(val msgId: String, val seq: Int, val total: Int, val type: Char, val chunk: String)
private val RE = Regex("""^#TA1\.([0-9A-Za-z]{4})\.(\d{1,2})/(\d{1,2})\.([A-Z])\.([A-Za-z0-9_-]*)\.([A-Za-z0-9_-]{3})$""")

fun parsePart(text: String): Part? {
    val m = RE.matchEntire(text.trim()) ?: return null
    val (id, s, t, ty, chunk, crc) = m.destructured
    val signed = text.trim().substringBeforeLast('.')
    if (b64c3(crc16Ccitt(signed.toByteArray(Charsets.US_ASCII))) != crc) return null   // treat as missing -> NACK later
    val seq = s.toInt(); val total = t.toInt()
    if (seq !in 1..total || total > MAX_PARTS) return null
    return Part(id, seq, total, ty[0], chunk)
}

// ---- Reassembler (idempotent) ----
suspend fun ingest(db: Db, sender: String, text: String) {
    // NACK/ACK use a different short shape; handled elsewhere
    val p = parsePart(text) ?: return
    if (db.messages.isTerminal(sender, p.msgId)) return              // duplicate of finished msg
    db.withTransaction {
        db.parts.insertIgnore(sender, p)                              // PK dedups repeats
        db.messages.upsertReceiving(sender, p.msgId, p.total, now())
    }
    scheduleNackCheck(sender, p.msgId, delay = T1)                    // unique work, REPLACE: timer restarts on each part
    if (db.parts.count(sender, p.msgId) == p.total) compile(db, sender, p.msgId)
}

// ---- Compiler: assemble -> verify -> decode -> map to schema ----
suspend fun compile(db: Db, sender: String, msgId: String) {
    val parts = db.parts.ordered(sender, msgId)
    if (parts.map { it.total }.distinct().size != 1) return reject(db, sender, msgId, "total mismatch")
    val blob = Base64.decode(parts.joinToString("") { it.chunk }, Base64.URL_SAFE or Base64.NO_PADDING)
    if (blob.size < 6 + 8) return reject(db, sender, msgId, "short")
    val body = blob.copyOfRange(0, blob.size - 8); val tag = blob.copyOfRange(blob.size - 8, blob.size)
    val hdr = Header.read(body)                                       // schemaVer, keyId, issuedAt, counter
    val key = keystore.key(hdr.keyId) ?: return reject(db, sender, msgId, "unknown key")
    val expect = hmacSha256(key, "TA1".toByteArray() + msgId.toByteArray() + body).copyOf(8)
    if (!MessageDigest.isEqual(expect, tag)) return reject(db, sender, msgId, "bad tag")
    if (!db.replay.acceptAndAdvance(hdr.keyId, hdr.counter, hdr.issuedAt)) return reject(db, sender, msgId, "replay")
    val payload = body.copyOfRange(Header.SIZE, body.size)
    val fields = when (parts[0].type) {
        'R' -> inflateRaw(payload, maxOut = 16_384).toString(Charsets.UTF_8).split('\u001F')  // cap = zip-bomb guard
        'P' -> payload.toString(Charsets.UTF_8).split('\u001F')
        else -> return reject(db, sender, msgId, "type")
    }
    val record = Schemas.get(hdr.schemaVer, parts[0].type)?.bind(fields)
        ?: return reject(db, sender, msgId, "schema")
    db.messages.complete(sender, msgId, record.toJson())              // state = COMPILED
    db.parts.delete(sender, msgId)                                    // keep done-marker only
    if (record.wantsAck) sendSms(sender, "#TA1.$msgId.A")
    notifyUi(record)
}

// ---- Timers ----
class NackWorker : CoroutineWorker(...) {           // runs at T1 after the last part
    override suspend fun doWork(): Result {
        val m = db.messages.get(sender, msgId) ?: return Result.success()
        if (m.state != RECEIVING) return Result.success()
        if (now() - m.firstSeen > T2) { db.messages.expire(sender, msgId); return Result.success() }
        if (m.nackCount < MAX_NACKS) {
            val missing = (1..m.total) - db.parts.seqs(sender, msgId).toSet()
            sendSms(sender, "#TA1.$msgId.N.${missing.joinToString(",")}")
            db.messages.incNack(sender, msgId); scheduleNackCheck(sender, msgId, T1 * 2)
        }
        return Result.success()
    }
}
```

Hardening notes:
- Cap concurrent `RECEIVING` messages per sender, and parts per message, to stop flooding.
- Cap inflate output to guard against zip bombs.
- Use constant-time tag comparison.
- Do not send NACKs or ACKs to numbers that have never produced a verified message. Otherwise spoofed parts turn the app into a paid-SMS reflector.
- Log rejects for diagnostics, and show users only `COMPILED` records.

### 5.4 Platform constraints that affect the format

- **Google Play policy.** RECEIVE_SMS/READ_SMS are allowed only for the default SMS/Phone/Assistant handler or with an approved exception declared in Play Console ([Play SMS/Call Log policy](https://support.google.com/googleplay/android-developer/answer/10208820?hl=en), [Android default handlers](https://developer.android.com/guide/topics/permissions/default-handlers)). ODK Collect's SMS submission was disabled for this reason ([ODK docs](https://docs.getodk.org/collect-sms-submissions)).
- **Options:**
  - (a) Become the default SMS app.
  - (b) Distribute outside Play (sideload/MDM, for example for government school deployments).
  - (c) SMS User Consent API: the user approves each message.
  - (d) SMS Retriever: requires an 11-char app hash in a message of 140 bytes or fewer, and listens for only about 5 minutes ([Google](https://developers.google.com/identity/sms-retriever/verify)). That makes it a poor fit for streaming, though a v0 part could be trimmed to carry the hash.
  - (e) A data SMS to a port. Whether it falls under the same policy is **unverified**.
- **Design hedge.** Reserve the option for a part to fit within 140 bytes plus a hash line (type `R`, chunk ≤ 100 chars). Then the same format works under the User Consent and Retriever paths.

## 6. Prior art

| System | What it does | Takeaway |
|---|---|---|
| ODK XForms "compact record" SMS | `prefix tag value tag value…` with a configurable delimiter and backslash escaping. Only fields with a `compact_tag` are sent. Multipart if over 160 chars, no media. **Disabled due to Play restrictions** ([ODK docs](https://docs.getodk.org/collect-sms-submissions), [forum](https://forum.getodk.org/t/submit-forms-to-aggregate-using-compact-tag-syntax/14669)) | Tagged or positional fields, a form prefix, and escaping rules. Platform risk is real |
| ODK forum "SMS Compression" | eHealth Africa built its own compression library for DHIS2 SMS and proposed it for ODK ([forum](https://forum.getodk.org/t/sms-compression/15191)) | The community converged on binary compression plus text-safe encoding |
| DHIS2 `sms-compression` | One library shared by the Android SDK and the server. Versioned format (v1 aggregate; v2 adds geometry, empty lists, combined enrolment+event). Submission ID with an optional server confirmation SMS. The same compressed string can be rendered as a QR code ([DHIS2 SDK](https://developers.dhis2.org/docs/mobile/android-sdk/sms), [gateway docs](https://docs.dhis2.org/en/manage/concepts/using-gateways-for-sms-reporting.html)) | Version the format, share one codec library between server and app, match ACKs by ID, and offer QR as a second transport. Exact wire encoding is **unverified** (not stated in docs) |
| CHT (Medic) SMS forms | Positional JSON forms: `N 12345 F 20 Jane Cho` with `position` per field. App forms compact to ODK compact or a custom `xml2sms` format ([tutorial](https://docs.communityhealthtoolkit.org/building/tutorials/sms-forms/), [forms ref](https://docs.communityhealthtoolkit.org/building/reference/app-settings/forms/), [app-form-sms](https://docs.communityhealthtoolkit.org/building/forms/configuring/app-form-sms/), [issue #4812](https://github.com/medic/cht-core/issues/4812)) | A form code plus positional fields is the field-proven, human-typable baseline (our type `P`) |
| Medic Textforms / Muvuku | Textforms: field+value pairs separated by `#`, e.g. `RPT AGE32 # NAME Dave # STATUS 3`. Muvuku was a SIM-toolkit app that produced its own structured SMS ([launchpad thread](https://lists.launchpad.net/dhis2-devs/msg28314.html), [medic-users](https://groups.google.com/g/medic-users/c/lFNKaGhH5jU)). The exact Muvuku wire syntax is **unverified** | SIM apps generated machine-format SMS long before smartphones |
| `medic/gammu-json` | Gateway layer that leaves message matching and concatenation to a higher layer ([GitHub](https://github.com/medic/gammu-json)) | Keep reassembly in the application, as proposed |
| RapidPro / TextIt | Keyword-triggered conversational flows over SMS, integrated with CHT ([CHT RapidPro](https://docs.communityhealthtoolkit.org/building/integrations/rapidpro/)) | Good for server-side SMS orchestration, but not a compact data protocol (**unverified** for binary use) |
| RapidSMS-XForms | Keyword plus `+tag value` submissions ([docs](https://rapidsms-xforms.readthedocs.io/en/latest/submissions.html)) | Same family as ODK compact |
| OpenSRP | No public SMS wire format found | **unverified** |
| Meshtastic | Protobuf-framed packets over LoRa with small MTU (about 200+ B) ([protobufs](https://github.com/meshtastic/protobufs)) | Compact schema-first binary for tiny MTUs. Payload limits **unverified** |
| Briar | Uses Bluetooth/Wi-Fi/Tor, not SMS (**unverified**) | Cited only as a design reference for authenticated compact framing |

## 7. Open questions / next tests

1. On Jazz, Zong, Telenor and Ufone: do 147-char Base64url SMS arrive intact, unflagged and in time? Does port-addressed data SMS work P2P and from an aggregator?
2. Build a real message corpus, train a deflate/zstd dictionary, and measure SMS per message.
3. Choose a distribution path given the Play SMS policy (§5.4). This decides the receive API, and possibly a 100-char chunk limit.
4. Key provisioning UX (QR at enrolment) and the broadcast signature choice (Ed25519 vs per-device copies).

## Sources

- https://en.wikipedia.org/wiki/Concatenated_SMS
- https://en.wikipedia.org/wiki/User_Data_Header
- https://www.wikipedia.org/wiki/Talk:Concatenated_SMS
- https://didlogic.com/learn/sms-character-limits-and-concatenation/
- https://docs.developer.telekom.com/en/messaging/sms/guides/concatenation-and-encoding
- https://developer.android.com/reference/android/telephony/SmsManager
- https://docs.sms-gate.app/features/data-sms/
- https://kiwix.lema.org/stackoverflow.com_en_all_2023-11/questions/3757229/how-to-send-and-receive-data-sms-messages
- https://developer.cisco.com/docs/mobility-services/send-data-sms-to-subscriber
- https://developers.google.com/identity/sms-retriever/verify
- https://support.google.com/googleplay/android-developer/answer/10208820?hl=en
- https://developer.android.com/guide/topics/permissions/default-handlers
- https://docs.getodk.org/collect-sms-submissions
- https://forum.getodk.org/t/submit-forms-to-aggregate-using-compact-tag-syntax/14669
- https://forum.getodk.org/t/sms-compression/15191
- https://developers.dhis2.org/docs/mobile/android-sdk/sms
- https://docs.dhis2.org/en/manage/concepts/using-gateways-for-sms-reporting.html
- https://docs.communityhealthtoolkit.org/building/tutorials/sms-forms/
- https://docs.communityhealthtoolkit.org/building/reference/app-settings/forms/
- https://docs.communityhealthtoolkit.org/building/forms/configuring/app-form-sms/
- https://docs.communityhealthtoolkit.org/building/integrations/rapidpro/
- https://github.com/medic/cht-core/issues/4812
- https://github.com/medic/gammu-json
- https://lists.launchpad.net/dhis2-devs/msg28314.html
- https://groups.google.com/g/medic-users/c/lFNKaGhH5jU
- https://rapidsms-xforms.readthedocs.io/en/latest/submissions.html
- https://github.com/kevjc/smac
- https://open.uct.ac.za/items/ed85cca0-3cfe-4189-b92e-13c23d508dbb
- https://github.com/meshtastic/protobufs
- https://www.twilio.com/guidelines/pk/sms
- https://www.sent.dm/resources/pakistan-sms-guide
- https://www.telerivet.com/blog/pakistan-sms-compliance-pta
- https://clickatell.com/sms-country-regulations/pakistan
- https://propakistani.pk/2010/05/04/filteration-of-spam-sms-is-being-implemented-by-celcos/amp/
- https://propakistani.pk/2012/09/26/what-is-fake-sms-sender-and-how-to-trace-it/
- https://tribune.com.pk/story/2567734/SMS-Blasters:-scam-texts-on-steroids,-Pakistan-may-be-next
