# Brag Plan: Lesson Plans by SMS

## What is this?
Research showing that lesson plans can reach teachers in remote Pakistan with no mobile internet: coded SMS that an Android app puts back together ("compiles") into a full lesson plan.

## The angle
"No internet. Still a signal." Show the one trick of the project: an SMS split into coded parts that arrive out of order, and the app joining them into a readable Urdu lesson plan. Then give the cost and the next step.

## Hook (0–5.8s)
Phone signal bars fill up while the mobile data badge stays crossed out. Line: "No internet. Still a signal."

## Key moments
- Three coded SMS parts (`#TA1.L07.2/3…`, `1/3`, `3/3`) land in an inbox, out of order.
- The parts slot into order 1 → 2 → 3 and fold into an Urdu lesson-plan card.
- Cost: about Rs 30 per teacher a month (load once and unlock by SMS) against about Rs 380 for a full plan sent as plain Urdu SMS.

## Outro
"Lesson Plans by SMS". Next: 8-week pilot with about 150 remote teachers.

## User flow worth showing
Coded SMS arrive → app reassembles parts → lesson plan appears (the `#TA1.<id>.<n>/<total>.<type>.<data>.<check>` format from `findings/02-message-format.md`).

## Tone
- Preset: polished
- Creative direction: quiet research film for the internal team
- Interpretation: 5 scenes with long holds and soft fades. The calm Urdu narration carries the story.

## Format: landscape, 1920x1080, 30fps
## Duration: 25s (the voiceover sets the scene lengths)

## Visual identity (from `site/style.css`)
- Background: #fbfaf7 (paper)
- Text: #1c2130 (ink), #4b5264 (ink-2)
- Accent: #0d6e57 (green), tint #e5f1ec. Second accent #95580a (mid) used only for the expensive bar
- Rule: #e3dfd5
- Display font: Source Serif 4. Body: IBM Plex Sans. Code: IBM Plex Mono. Urdu: Noto Naskh Arabic
- Strongest visual: the TA1 coded-SMS format, rendered as phone bubbles

## Voiceover script (Urdu, local TTS: facebook/mms-tts-urd-script_arabic, speaking rate 1.1)
Kokoro (brag's default voice) has no Urdu, so it was replaced by Meta's MMS Urdu model, which runs locally.
1. (0.3s) دور کے اسکولوں میں انٹرنیٹ نہیں، مگر فون کا سگنل موجود ہے
2. (6.0s) اس لیے سبق ایس ایم ایس میں آتا ہے، کئی ٹکڑوں میں
3. (11.2s) ایپ یہ ٹکڑے جوڑ کر پورا سبق بنا دیتی ہے
4. (15.4s) لاگت، صرف تیس روپے فی استاد، ہر مہینے
5. (19.9s) اگلا قدم، ایک سو پچاس اساتذہ کے ساتھ تجربہ

Urdu captions on screen mirror each line.

## Share copy (draft)
No internet, still a signal: we tested whether lesson plans can reach remote teachers in Pakistan as coded SMS that an app stitches back together. It costs about Rs 30 a teacher a month.

## Audio direction
- Role: warm, quiet bed under narration
- Music: happy-beats-business-moves-vol-12 (steady, clean; polished), ducked to about 0.12 under the voice, rising to 0.3 for the outro and fading out
- Music cue guidance: preset `assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json`, 110 BPM. Strong cues at 8.74s (SMS parts), 13.11s (compile), 22.93s (outro lockup)
- Audio-reactive: none. Narration carries the piece, so stillness wins
- SFX: sparse. `drop_*` as each SMS part lands, one `bong_001` on the outro lockup
- Restraint rule: no SFX on top of a spoken word if avoidable. Never louder than the voice

## Storyboard
### Scene 1: Signal: 0–5.8s
Signal bars fill one by one. A "Mobile data" pill is struck through. Headline: "No internet. Still a signal." Urdu caption for VO1.
Sequential: bars fill one by one. Transition: soft fade.

### Scene 2: Parts arrive: 5.8–11.0s
A phone inbox. Three coded SMS bubbles arrive out of order (2/3, 1/3, 3/3) from sender "TALEEM" (illustrative). Label: "One lesson plan → 3 coded SMS". Urdu caption for VO2.
Sequential: bubbles land one by one with soft drop SFX. Transition: soft.

### Scene 3: Compile: 11.0–15.2s
Parts sort into 1/3 · 2/3 · 3/3, then collapse into a lesson-plan card in Urdu (illustrative lesson content). Check mark "Verified". Urdu caption for VO3.

### Scene 4: Cost: 15.2–19.7s
Two bars: "Full plan as plain Urdu SMS: Rs 380" (mid colour) and "Load once + unlock by SMS: Rs 30" (green). Label "per teacher, per month". Urdu caption for VO4.

### Scene 5: Outro: 19.7–25s
"Lesson Plans by SMS" in serif. Sub-line: "Next: 8-week pilot · ~150 remote teachers". Urdu caption for VO5. Bong on lockup.

**Music mood:** calm, steady. **Audio summary:** a quiet bed under the voice that lifts for the final title and fades out.

Note: all numbers come from `reports/SUMMARY.md`. The sender name and lesson text are illustrative stand-ins. No personal data.
