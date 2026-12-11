# 01 — Platform Feasibility: Can an App Read SMS?

*Research date: 2026-12-11. Scope: whether a phone app can watch incoming SMS, pick out specially formatted messages, put multi-part payloads back together and show structured data. The likely setting is Pakistan, with low or no internet.*

## Summary

1. **Android can do this technically, but Google Play's policy makes it hard.** Reading incoming SMS, whether text or a data SMS sent to a port, needs `RECEIVE_SMS`/`READ_SMS`. Play restricts both permissions to default SMS/Phone/Assistant apps and a closed list of exceptions. An "SMS-as-data-transport for school content" app is not on that list.
2. **The routes Play allows (SMS Retriever and SMS User Consent) are built for one OTP at a time.** Each call waits for **one** message for **5 minutes**. Retriever messages must be ≤140 bytes and carry an 11-char app hash. Consent shows a prompt for every message. Neither can serve as an always-on data channel.
3. **Sideloading or MDM avoids Play review but brings new friction.** On Android 13–15+, users have to switch on "Allow restricted settings" by hand before a sideloaded app can get SMS permissions. Android developer verification has been enforced in 4 countries since 2026-09-30 and goes global in 2027. Pakistan is not in the first wave, so apps will need a verified developer identity.
4. **iOS cannot do this.** No third-party API reads the SMS inbox or gets incoming SMS in the background. Message Filter extensions see only unknown senders, cannot write to shared storage and cannot hand data to the app. Shortcuts automations need the user to set them up and are fragile.
5. **Recommendation: build an Android-first app for sideload/MDM distribution, plus a "human-readable SMS" fallback.** Each payload SMS should make sense on its own in the stock Messages app, and the app adds parsing and structure on top. A paste/share-to-app import works on both Play and iOS. A Play version should be treated as a separate, reduced-capability build.

## Verdict table

| Approach | Works on Play Store? | Needs user action? | Reliability for continuous data feed |
|---|---|---|---|
| `RECEIVE_SMS` + `SMS_RECEIVED` BroadcastReceiver (text SMS) | **No** for this use case: restricted permission, not an eligible exception | One runtime grant (+ "restricted settings" if sideloaded) | **High** on stock Android. The receiver is exempt from implicit-broadcast limits. Medium on aggressive OEMs |
| Data SMS on a port (`sendDataMessage` / `DATA_SMS_RECEIVED`) | **No**: still needs `RECEIVE_SMS` | Same as above | Medium. Does not land in the inbox. Carrier/aggregator support in PK is **unverified** and there is no human-readable fallback |
| `READ_SMS` inbox polling (ContentProvider) | **No** | Runtime grant | High (catches up on missed messages at app open) |
| Become the default SMS app (`ROLE_SMS`) | **Yes in principle**, but you must build a full SMS/MMS client | User must switch default SMS app | High, but users rarely keep a niche default SMS app. Huge scope |
| SMS Retriever API (app hash) | **Yes**, no permission needed | None per message | **Low** for a feed: 1 message per 5-min window, ≤140 bytes, has to be re-armed |
| SMS User Consent API | **Yes** | **A tap on every message** | **Low**: 1 message per 5-min window, needs a 4–10-char alphanumeric code |
| Sideload APK / MDM (with `RECEIVE_SMS`) | N/A (outside Play) | Install from unknown source + "Allow restricted settings" + battery exemption | High once set up. Setup friction is the risk. Dev verification will apply from 2027 |
| Managed Google Play private app | **Unverified** whether SMS policy review applies | MDM enrollment | Same as sideload if allowed |
| Manual share/paste SMS into app | **Yes** (also iOS) | Every message (copy/share) | Depends on the user. Always works |
| iOS Message Filter extension | App Store yes, but **cannot pass data to the app** | Enable in Settings | **Not viable** |
| iOS Shortcuts "Message" automation | No app policy issue | User builds the automation | **Low/fragile** |
| KaiOS app | Needs a **certified** app (OEM/KaiOS approval) | — | Not realistic |
| No-app fallback (read SMS as text) | N/A | Read the message | **High**: works on every phone, including feature phones |

## Android detail

### Core APIs
- `Telephony.Sms.Intents.SMS_RECEIVED_ACTION` goes to every app holding `RECEIVE_SMS`. `SMS_DELIVER_ACTION` goes only to the default SMS app. `DATA_SMS_RECEIVED_ACTION` (port-addressed binary SMS) also "requires `RECEIVE_SMS` to receive." [Telephony.Sms.Intents](https://developer.android.com/reference/android/provider/Telephony.Sms.Intents)
- Data SMS manifest pattern: `<data android:scheme="sms" android:host="localhost" android:port="NNNN"/>`. Data SMS needs `RECEIVE_SMS` granted at runtime on API 23+ ([SO mirror](https://kiwix.lema.org/stackoverflow.com_en_all_2023-11/questions/38212920/onreceive-not-getting-called-when-sms-data-is-sent), [CSDN example](https://blog.csdn.net/iteye_15131/article/details/81822790)). **A data SMS does not get around the restricted-permission problem.**
- Multi-part reassembly: the OS joins standard concatenated SMS (UDH) before the broadcast arrives (it may come as several PDUs in one intent). App-level chunking such as "1/5, 2/5…" has to be reassembled by the app. Urdu text forces UCS-2, which allows 70 chars per segment (67 when concatenated) versus 160 (153) for GSM-7. That is standard GSM behaviour, not separately verified here.

### Google Play SMS & Call Log policy
Source: [Play policy: Use of SMS or Call Log permission groups](https://support.google.com/googleplay/android-developer/answer/10208820), [Permissions Declaration Form help](https://support.google.com/googleplay/android-developer/answer/9214102).
- Apps "must be actively registered as the default SMS, Phone, or Assistant handler" before prompting, and must stop using the permission when no longer default.
- Temporary exceptions apply only when the permission enables a listed core function **and** "there's currently no alternative method." Listed exceptions include backup/restore, caller ID/spam, connected device companions, cross-device sync, device automation, enterprise (CRM/archive/device management, corporate login), SMS-based financial transactions, SMS-based money management (read-only: `READ_SMS`, `RECEIVE_SMS`, `RECEIVE_MMS`, `RECEIVE_WAP_PUSH`), SMS Cell Broadcast, emergency alerts and a few others.
- **None of these fits "receive structured educational/ops data over SMS."** Arguing for "device automation" or "enterprise" would be a stretch, and Google would likely point to the SMS Retriever API as the "alternative method." (This is a judgement call. Google decides case by case.)
- A Permissions Declaration Form is required, review can take "up to several weeks," and undeclared or deceptive use risks suspension or account termination.
- Real rejection stories: developers report reviewers deciding the app "wants to read all of the user's texts, but its feature doesn't require it," with the fix being to remove the permission ([MIT App Inventor thread](https://community.appinventor.mit.edu/t/play-store-receive-sms-permissions-issue/151593), [Kodular thread](https://community.kodular.io/t/app-rejected-due-to-the-issue-with-permission-declaration-form/43108), [B4X thread](https://www.b4x.com/android/forum/threads/app-can-send-sms-trouble-with-googleplay.139717/)). The 2019 rollout forced even Facebook Account Kit to drop `RECEIVE_SMS` ([Meta blog](https://developers.facebook.com/blog/post/2019/01/08/new-google-play-policy-affects-account-kit-permission/)).

### Play-compliant alternatives
- **SMS Retriever API**: needs no SMS permission. Play services matches messages by an **11-char hash** (from package + signing cert), and the message must be **≤140 bytes**. `startSmsRetriever()` "waits for ONE matching SMS message until timeout (5 minutes)." ([client](https://developer.android.com/identity/sms-retriever), [server format](https://developers.google.com/identity/sms-retriever/verify)). To get a feed you would have to re-arm after every message and every 5 minutes. Messages that arrive while it is not armed are missed (they stay in the inbox). It is **unverified** whether continuous re-arming from the background works reliably or would be acceptable to Play. Not suitable.
- **SMS User Consent API**: needs an alphanumeric string of 4–10 chars with at least one digit, listens for 5 minutes, and shows a system prompt so the user can share **that single message** ([docs](https://developers.google.com/identity/sms-retriever/user-consent/request)). Messages received before it starts are not forwarded ([overview](https://developers.google.com/identity/sms-retriever/user-consent/overview)). This could work for an "I'm waiting for my update now" flow where the user taps once per message, but it is not passive.
- **Default SMS app**: Play allows it, but the app has to be a real SMS/MMS client (handling `SMS_DELIVER`, `WAP_PUSH_DELIVER`, `RESPOND_VIA_MESSAGE`, compose UI, etc.). Teachers would have to swap out their messaging app. High scope, and adoption risk is likely.

### Background execution (Android 12–16)
- `SMS_RECEIVED_ACTION` and `WAP_PUSH_RECEIVED_ACTION` are **explicitly exempt** from the Android 8.0 ban on manifest-declared implicit receivers, because "SMS recipient apps rely on these broadcasts" ([broadcast exceptions](https://developer.android.com/develop/background-work/background-tasks/broadcasts/broadcast-exceptions)). The system wakes a manifest receiver even when the app is not running. `DATA_SMS_RECEIVED` is not on that list. Because data SMS is sent explicitly to the port-filtered component, it is generally delivered too, but that is **unverified**.
- Best practice: keep `onReceive` short (~10 s budget), save the raw PDU or text to a local DB, then use `goAsync()` or enqueue an expedited WorkManager job to parse and reassemble. Also do a `READ_SMS` inbox sweep at app launch to catch anything the receiver missed (this needs `READ_SMS` too).
- **OEM battery killers**: dontkillmyapp.com ranks Huawei, Xiaomi, OnePlus and Samsung worst (5/5), Oppo 4, Vivo/realme/Tecno 3. Infinix is not listed, but it is the same Transsion group as Tecno ([dontkillmyapp.com](https://dontkillmyapp.com/)). On MIUI/HyperOS, ColorOS and similar skins, a "force-stopped" or swiped-away app may stop getting broadcasts until the user opens it again. Onboarding should walk users through autostart and "no battery restriction" settings. The OEM-specific behaviour on current Android 15/16 skins is **unverified** and should be tested on real Infinix/Tecno/Xiaomi/Oppo/Vivo devices common in Pakistan.

### Sideloading / MDM / enterprise
- **Restricted settings**: Android 13 added it, and Android 15 extended it to SMS permissions and the default SMS/dialer roles for apps installed outside a session-based store installer. Users must open App info → ⋮ → "Allow restricted settings" before granting SMS ([Android Authority](https://androidauthority.com/android-15-restricted-settings-sideloading-3481098), [9to5Google](https://9to5google.com/2024/09/12/android-15-sideloaded-apps-restrictions/), [MIT AI2, Android 16](https://community.appinventor.mit.edu/t/sendmessagedirect-messagereceived-setting-sms-permissions-on-android-16/173745)). One vendor blog says `RECEIVE_SMS` is "hard-restricted" for non-Play installs ([textbee](https://textbee.dev/blog/android-15-send-sms-permission-guide)), which is **unverified** against official docs. Enhanced Confirmation Mode may add more prompts ([Android Authority](https://androidauthority.com/android-15-enhanced-confirmation-mode-3436697)).
- **Android developer verification**: enforced from **2026-09-30** in Brazil, Indonesia, Singapore and Thailand. Global rollout is reported for 2027 (Jan or 1 Mar 2027 depending on source). It applies to certified devices, and an "advanced" sideloading flow lets power users bypass it ([Google help](https://support.google.com/android-developer-console/answer/16561738), [timeline](https://support.google.com/android-developer-console/answer/16650243), [Android Developers Blog](https://android-developers.googleblog.com/2026/03/android-developer-verification-rolling-out-to-all-developers.html), [Android Authority timeline](https://www.androidauthority.com/android-sideloading-changes-timeline-3679204/), [Android Central](https://www.androidcentral.com/apps-software/google-play-store/androids-sideloading-freedom-is-about-to-get-a-lot-more-complicated-worldwide)). **Implication:** register as a verified developer now, even for APK-only distribution. Verification is identity registration, not a content policy review of SMS use.
- **MDM / managed Google Play private apps**: I found no source saying whether private apps skip the SMS permission declaration (**unverified**, ask Play support). Fully managed (device-owner) deployments can pre-grant runtime permissions through policy. That fits government-issued school tablets, not teachers' personal phones.

## iOS detail

- **Impossible:** a third-party app cannot read the SMS/iMessage inbox, cannot receive incoming SMS in the background and cannot use any equivalent of `SMS_RECEIVED`, and cannot become the default SMS app.
- **Message Filter extension (IdentityLookup)**: gets the sender and body only for messages from **unknown senders** (not in contacts). It can only classify them (allow, junk, promotion, transaction), and the user must enable it in Settings. Apple's docs and DTS say it **cannot write to containers shared with the host app**. Network deferral is limited to a configured server lookup ([Apple forum 97953](https://developer.apple.com/forums/thread/97953), [SMS & MMS filtering doc](https://developer.apple.com/documentation/identitylookup/sms-and-mms-message-filtering), [WWDC17 session 249](https://developer.apple.com/videos/play/wwdc2017/249/), [DTS answer 802197](https://developer.apple.com/forums/thread/802197)). **It cannot feed data into the app.**
- **Security-code AutoFill**: the system offers OTPs from SMS in the keyboard for `textContentType = .oneTimeCode` fields. The app never sees the message. Not usable.
- **Shortcuts personal automation (Message trigger)**: can fire on a sender or contained text. Since iOS 17 it can reportedly "Run Immediately," and it can pass the message to an app via App Intent or URL. But the user has to build it by hand, and reliability reports vary ([Apple Shortcuts guide](https://support.apple.com/guide/shortcuts/apdfbdbd7123/), [Apple Community thread](https://discussions.apple.com/thread/252615421), [dev forum 714300](https://developer.apple.com/forums/thread/714300)). Fully automatic behaviour on iOS 18/26 is **unverified**. At best this is a power-user hack, not a product path.
- **Viable on iOS:** a share-sheet or paste import ("copy message → open app → paste"), or relying on human-readable SMS. The iPhone share in Pakistan's low-connectivity teacher segment is likely small (**unverified**).

## Other

- **KaiOS / smart feature phones**: the `sms` permission (WebSMS / mozMobileMessage) is **certified-only**, which needs OEM or KaiOS approval. Apps install via KaiStore ([KaiOS permissions](https://developer.kaiostech.com/docs/getting-started/main-concepts/permissions), [kaios.dev certified apps](https://www.kaios.dev/2023/08/certified-apps-on-kaios), [Mozilla bug 1002382](https://bugzilla.mozilla.org/show_bug.cgi?id=1002382)). Not realistic for a third party. Treat KaiOS like a basic feature phone.
- **No-app fallback**: design every payload SMS so a person can still read it, for example "Class 4 Math Wk12: Lesson 3 Fractions p.45-47 [#A12 2/3]". Then a teacher on a basic phone, an iPhone or an Android without the app still gets value. The app only adds parsing, reassembly, storage and structure. This also lowers the risk of losing Play eligibility or having OEMs kill the app.
- **Carrier factors (to verify with research angle on telcos)**: whether Pakistani operators (Jazz, Zong, Telenor/Ufone) pass port-addressed data SMS and concatenated UCS-2 through bulk/A2P aggregators is **unverified**. Masked sender IDs may affect Retriever/Consent sender matching.

## Recommendation

1. **Primary: an Android app distributed outside Play** (direct APK through school networks or partner MDM) with `RECEIVE_SMS` + `READ_SMS`. Use a manifest `SMS_RECEIVED` receiver that writes raw messages to Room, reassemble with WorkManager, and run an inbox catch-up sweep on launch. Use **text SMS, not data SMS**, so the fallback stays human-readable. Onboarding needs to cover: "Allow restricted settings," the SMS permission, and the OEM autostart and battery exemption (Xiaomi, Oppo, Vivo, Infinix/Tecno screens). Register for Android developer verification before the 2027 global enforcement.
2. **Play Store build (optional, reduced)**: no SMS permissions. Offer (a) an SMS User Consent "fetch my update" button for one tap per message, and (b) share/paste import. Don't count on getting a permission exception. If you try, apply once with a clear declaration, but plan on rejection.
3. **iOS**: paste/share import plus human-readable SMS only. Don't put money into Message Filter or Shortcuts paths.
4. **Message protocol**: self-describing segments with an ID, part numbers and a checksum, each readable on its own. Keep them short to cut segment costs, and budget for UCS-2 when Urdu is used.
5. **Validate early** with a two-week field test on 5–10 real Pakistani-market devices (Infinix, Tecno, Xiaomi/Redmi, Oppo, Vivo, Samsung A-series) on Android 13–16. Measure the share of messages captured while the app is backgrounded or killed.

## Sources

- Play policy, SMS/Call Log: https://support.google.com/googleplay/android-developer/answer/10208820
- Permissions Declaration Form: https://support.google.com/googleplay/android-developer/answer/9214102
- Play permissions policy: https://support.google.com/googleplay/android-developer/answer/9047303
- Android Developers Blog, 2019 SMS/Call Log reminder: https://android-developers.googleblog.com/2019/01/reminder-smscall-log-policy-changes.html
- Meta Account Kit / RECEIVE_SMS removal: https://developers.facebook.com/blog/post/2019/01/08/new-google-play-policy-affects-account-kit-permission/
- Telephony.Sms.Intents: https://developer.android.com/reference/android/provider/Telephony.Sms.Intents
- Implicit broadcast exceptions: https://developer.android.com/develop/background-work/background-tasks/broadcasts/broadcast-exceptions
- SMS Retriever (client): https://developer.android.com/identity/sms-retriever
- SMS Retriever (overview): https://developers.google.com/identity/sms-retriever/overview
- SMS Retriever (server/message format): https://developers.google.com/identity/sms-retriever/verify
- SMS User Consent overview: https://developers.google.com/identity/sms-retriever/user-consent/overview
- SMS User Consent request: https://developers.google.com/identity/sms-retriever/user-consent/request
- Data SMS SO thread (mirror): https://kiwix.lema.org/stackoverflow.com_en_all_2023-11/questions/38212920/onreceive-not-getting-called-when-sms-data-is-sent
- Data SMS manifest example: https://blog.csdn.net/iteye_15131/article/details/81822790
- Rejection reports: https://community.appinventor.mit.edu/t/play-store-receive-sms-permissions-issue/151593 ; https://community.kodular.io/t/app-rejected-due-to-the-issue-with-permission-declaration-form/43108 ; https://www.b4x.com/android/forum/threads/app-can-send-sms-trouble-with-googleplay.139717/
- Restricted settings, Android 15: https://androidauthority.com/android-15-restricted-settings-sideloading-3481098 ; https://9to5google.com/2024/09/12/android-15-sideloaded-apps-restrictions/ ; https://androidauthority.com/android-15-enhanced-confirmation-mode-3436697
- Android 16 SMS permission (sideloaded): https://community.appinventor.mit.edu/t/sendmessagedirect-messagereceived-setting-sms-permissions-on-android-16/173745
- textbee Android 15 SMS guide: https://textbee.dev/blog/android-15-send-sms-permission-guide
- Developer verification: https://support.google.com/android-developer-console/answer/16561738 ; https://support.google.com/android-developer-console/answer/16650243 ; https://android-developers.googleblog.com/2026/03/android-developer-verification-rolling-out-to-all-developers.html ; https://www.androidauthority.com/android-sideloading-changes-timeline-3679204/ ; https://www.androidcentral.com/apps-software/google-play-store/androids-sideloading-freedom-is-about-to-get-a-lot-more-complicated-worldwide
- Don't Kill My App: https://dontkillmyapp.com/
- Apple Message Filter: https://developer.apple.com/documentation/identitylookup/sms-and-mms-message-filtering ; https://developer.apple.com/forums/thread/97953 ; https://developer.apple.com/forums/thread/802197 ; https://developer.apple.com/videos/play/wwdc2017/249/
- Apple Shortcuts automations: https://support.apple.com/guide/shortcuts/apdfbdbd7123/ ; https://discussions.apple.com/thread/252615421 ; https://developer.apple.com/forums/thread/714300
- KaiOS: https://developer.kaiostech.com/docs/getting-started/main-concepts/permissions ; https://www.kaios.dev/2023/08/certified-apps-on-kaios ; https://bugzilla.mozilla.org/show_bug.cgi?id=1002382
