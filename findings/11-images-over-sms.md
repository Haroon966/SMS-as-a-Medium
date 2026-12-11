# 11 — Images: can lesson plans and quizzes carry pictures?

*Researched 2026-12-11. The project is text-only: lesson plans, quizzes, notices and teacher reports. Images are optional,
if they fit. The byte counts below were worked out for this file, and the estimates are marked as such.*

## Short answer

- **Keypad phones: no.** A keypad phone shows SMS text only. Picture messages (MMS) need mobile-data settings and are not
  a practical route on 2G keypad phones in Pakistan (**unverified**; not tested).
- **Android app: yes, in two ways.**
  1. **Best: put images in the content that is loaded once.** Pictures, diagrams and the term's lesson plans go onto the
     phone together, by Bluetooth or memory card at a cluster meeting. SMS then only says "show picture 412". This costs
     nothing extra per message. A year of content with pictures is about 120 MB, and a 32 GB card holds that many times
     over (`08`).
  2. **Possible: small black-and-white diagrams sent by coded SMS.** A simple line drawing fits in about 2–8 SMS. A photo does not.

## What fits in an SMS

| Carrier | Bytes per SMS | Source |
|---|---|---|
| Coded text SMS in our TA1 format (140 Base64url characters) | ~105 bytes of data | `02-message-format.md` |
| Binary data SMS | 140 bytes (134 when joined to others) | [3GPP TS 23.040 via Wikipedia, Concatenated SMS](https://en.wikipedia.org/wiki/Concatenated_SMS). Delivery on Pakistani networks is **unverified** (`01`) |

## Image sizes and cost (Rs 3.80 per SMS)

| Image | Approx. size | SMS needed (TA1) | Cost | Verdict |
|---|---|---|---|---|
| Picture already loaded on the phone, sent as a number | 2–3 bytes | part of one SMS | ~Rs 0 | **Use this** |
| Simple 1-bit line drawing, 128×128 (shape, number line, labelled box) | ~200 bytes compressed (worked out here with zlib) | ~2–3 | ~Rs 8–11 | Workable |
| Busier 1-bit diagram, 128×128 | ~500–800 bytes (**estimate**) | ~5–8 | ~Rs 19–30 | Occasionally |
| Diagram described as drawing commands (lines, circles, text placed at coordinates) and drawn by the app | ~100–300 bytes (**estimate**) | ~1–3 | ~Rs 4–11 | Workable, and stays sharp at any size |
| Small greyscale photo, ~96×96 (WebP/JPEG) | ~1.5–3 KB (**estimate**) | ~15–30 | ~Rs 57–114 | Rarely worth it |
| Ordinary photo, ~50 KB | 50 KB | ~477 | ~Rs 1,800 | No (`08`) |

How the 1-bit estimate was made: a 128×128 black-and-white image is 2,048 bytes raw. A test drawing made of a few boxes and
lines compressed to 196 bytes with zlib level 9. Real diagrams with text labels will be larger, which is why the busier row is an
estimate.

## Design

- Add a picture type to the format: `I` for a 1-bit bitmap and `V` for drawing commands, both inside the same signed,
  multi-part TA1 message. The app joins the parts as it does now and then draws the picture.
- Keep a **picture library** in the content loaded once (subject icons, common diagrams, maps). A lesson plan or quiz sent by
  SMS points to pictures by number, so the same picture is never sent twice.
- Send pictures as their own messages, separate from the text, so a missing picture part never holds up a lesson plan.
- On keypad phones, describe the picture in words in the SMS, or tell the teacher which textbook page has it.

## Open questions

- Is MMS still offered and usable on Jazz, Zong, PTML and SCOM keypad phones? (**unverified**)
- What size do real lesson-plan diagrams compress to? Test with 20 diagrams from actual lesson plans.
