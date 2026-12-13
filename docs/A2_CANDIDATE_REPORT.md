# Halo Indo v0.4.0 — A2 curriculum and audio candidate

## Release scope
A2 continues the existing original A1 course in English. All 10 planned units have four independently drafted lessons: 40 lessons, 298 vocabulary entries, 160 translated dialogue lines, 80 language notes, 160 multiple-choice questions and 40 unscored speaking/writing practice prompts. No B1–C2 lesson is labeled released.

| Unit | Competencies practised | Main language |
| --- | --- | --- |
| 1 Daily life | Describe routines, chores, habits, order | frequency, purpose with supaya, sebelum/setelah |
| 2 Health and wellbeing | State symptoms, book appointments, seek clarification | sejak, formal address, mohon |
| 3 Transport | Compare journeys, transfers, directions, delays | lebih, harus/perlu, karena, di/ke |
| 4 At the market | Buy by weight, negotiate, compare quality, pay | quantities, superlatives, yang, degree |
| 5 Making plans | Propose times, conditional arrangements, reservations | kalau/jika, akan, di- passive, sudah/belum |
| 6 Friends and invitations | Invite, decline, host, write messages | kami/kita, informal requests, -kan |
| 7 Past experiences | Ask about experience, narrate and describe impressions | pernah, sudah/belum/sedang, sequence |
| 8 School and work | Clarification, deadlines, leave, feedback | polite requests, relative clauses, passive |
| 9 Everyday services | Shipping, troubleshooting, procedure, complaint | estimates, formal language, padahal |
| 10 Review | Integrate plans, shopping, stories and projects | conditional, reason, aspect, comparison |

The structure is a proposed A2 candidate, not certified CEFR/BIPA alignment. Native-speaking educator review of language, assessment difficulty and synthesized pronunciation remains required. Practice prompts are self-directed, not automatically graded. The clinic, pharmacy and bank dialogues are fictional language practice, not real medical/financial guidance.

## Audio architecture
Use the exact Nina/Omar FP32 model and configuration checksums from the approved A1 build. 458 A2 audio references yield 452 unique strings. Of these, 23 are exact matches from A1 (46 reused recordings); 429 new strings require 858 new recordings. All 904 A2 voice/text combinations are available when the generation gate passes, with 1,690 physical MP3s across A1 and A2. No A1 binary, manifest, vocabulary, dialogue, answer key or storage key is changed.

Generate 20 pilot recordings, then the full catalog. Every new recording is decoded and checked for signal, duration, clipping and SHA-256; the full browser suite must pass before GitHub Actions publishes the generated A2 manifest and assets. Recorded audio is served statically; A2 downloads include the correct unit's A2 and shared A1 files. The service worker updates its shell cache without discarding the audio cache or local progress.

Audio sources and licensing notices: [A1 Audio attribution](A1_AUDIO.md); A2 uses those same model releases with exact checksums. No new third-party dataset or model is introduced. Separate model and dataset licensing provenance and native-speaker review remain outstanding.

## Verification
Run `npm test`, `python tests/static_smoke.py`, and the browser tests after installing Playwright/Chromium. For generation:
```sh
python -m pip install -r scripts/requirements-audio.txt
python scripts/build_audio_a2.py
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 npm test
```
Measured audio output is recorded in the generated `docs/A2_AUDIO_BUILD.json`. Production deployment is a separate release action.
