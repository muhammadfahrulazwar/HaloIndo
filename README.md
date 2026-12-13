# Halo Indo

**Learn Indonesian. Discover Indonesia.**

Halo Indo is an independent, offline-first course concept for international learners of Bahasa Indonesia. This is an original **v0.2.1 A1 curriculum candidate**, inspired by the lightweight static architecture of [Siap Ausbildung](https://github.com/muhammadfahrulazwar/siap-ausbildung), not a fork. It contains no copied German lessons or assets.

## Current release

Formerly named KataNusa. The rebrand preserves the existing lesson IDs and local progress schema.

- Roadmap for A1–C2: 64 planned units, 256 target lessons.
- Implemented draft: A1 Units 1–10 — 40 lessons, 279 vocabulary entries (including repeats), 141 dialogue lines, 120 quiz questions.
- English-language explanations, Indonesian examples, saved vocabulary flashcards, lesson quizzes, and locally saved progress with JSON export.
- Browser text-to-speech when an Indonesian voice is installed; no recorded audio yet.
- Manifest and scoped service worker for offline access after initial successful caching.
- No backend, API key, registration or runtime dependency.

**A2–C2 are roadmap only. A1 is a complete draft of the planned 40 lesson slots, not an independently verified proficiency course.** Halo Indo is not yet a complete course, BIPA accreditation, or CEFR certification provider. Content has not undergone a professional BIPA educator review.

## Run

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Serve via HTTP on localhost or HTTPS (not `file://`) for ES modules and service workers. For GitHub Pages, publish the app root; all asset URLs are relative and the service worker has local scope. No build is needed.

## Architecture

- `index.html` / `styles.css` — semantic static application shell and responsive presentation.
- `src/app.js` — hash routing, lesson player, quiz and vocabulary interactions.
- `src/curriculum.js` — original curriculum roadmap and first unit; stable lesson IDs.
- `src/a1-more.js` — original A1 Units 2–10.
- `src/progress.js` — storage and pure assessment helpers with versioned data.
- `manifest.webmanifest` / `sw.js` — PWA assets and scoped cache.
- `tests/` — unit and static-distribution checks, plus optional real-browser smoke suite.

```sh
npm test
python3 tests/static_smoke.py
# optional real browser suite
python3 -m pip install playwright==1.55.0
python3 -m playwright install chromium
python3 tests/browser_smoke.py
```

## Roadmap and sources

See `docs/PRODUCT_ROADMAP.md`. Curriculum alignment will be based on publicly accessible BIPA competency descriptions and CEFR descriptors, with original lesson writing and native-speaker review. Existing repositories may be used for research only until their code/content licenses are separately verified. The proposal is to release this project as open source; final licensing and repository visibility await owner confirmation. No external code, images, or prose from those projects are included here.

### A1 audio (v0.3.0)

The audio candidate uses prerecorded Indonesian speech from ArboTTS Nina (female) and Omar (male), synthesized locally using their released FP32 models through Piper. Dialogue voice selection, playback speed, flashcards, and per-unit offline downloads work without a runtime API key. Audio is cached on demand, not downloaded with the entire app. Audio preferences do not change saved learning progress.

The source-only branch has a device-voice fallback until the generated manifest is populated. To generate a complete candidate, install FFmpeg and the pinned Python dependencies, then run:

```sh
python -m pip install -r scripts/requirements-audio.txt
python scripts/build_audio.py
REQUIRE_AUDIO=1 npm test
```

See [audio design and attribution](docs/A1_AUDIO.md) and the generated `docs/A1_AUDIO_BUILD.json` for measured coverage and provenance. Synthesized pronunciation still needs native-speaker review.

### A2 candidate (v0.4.0)

The second level includes all 40 A2 draft lessons, 298 vocabulary entries, 160 dialogue lines, 160 quiz questions and 40 independent practice tasks. A1 remains intact. A2 records 429 new unique texts in the same two voices and shares 23 exact texts from A1 (904 A2 voice/text combinations once the audio generation gate passes). Offline downloads and progress tracking are level-aware.

See [A2 candidate report](docs/A2_CANDIDATE_REPORT.md) and generated `docs/A2_AUDIO_BUILD.json` for verification and measured output. Educator review of curriculum and pronunciation remains a release quality gate.
