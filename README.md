# Halo Indo

**Learn Indonesian. Discover Indonesia.**

Halo Indo is an independent Indonesian course for international learners, with English explanations and an offline-first web app. The static architecture was inspired by [Siap Ausbildung](https://github.com/muhammadfahrulazwar/siap-ausbildung). Halo Indo uses its own curriculum and assets.

## Releases

| Level | Production v0.7.0 | v0.8.0 candidate |
| --- | --- | --- |
| A1 | 10 units, 40 lessons | 10 units, 40 lessons |
| A2 | 10 units, 40 lessons | 10 units, 40 lessons |
| B1 | 12 units, 48 lessons | 12 units, 48 lessons |
| B2 | 12 units, 48 lessons | 12 units, 48 lessons |
| C1 | 10 units, 40 lessons | 10 units, 40 lessons |
| C2 | Planned | 10 units, 40 lessons |

C2 completes the planned A1–C2 curriculum: 64 units and 256 lessons. It develops interpretation of nuanced and figurative language, specialist reading, translation, cultural mediation, academic synthesis and extended oral defence. The course provides audio dialogues, vocabulary, grammar explanations, quizzes, independent speaking or writing tasks from A2 onward, and saved flashcards. Courses are original curriculum candidates. Formal BIPA educator and native-speaker review are pending, and Halo Indo grants no CEFR or BIPA certification.

Nina and Omar are prerecorded ArboTTS voices, synthesized through Piper during the build. The player supports automatic dialogue voices, manual voice selection, speed controls, and per-unit offline audio downloads. The PWA caches the app shell after the initial visit. Progress and cards are stored on the device, with JSON export. The app requires no backend, runtime AI, account, or API key.

## More — Learn about Indonesia (v0.9.0)

The fifth navigation tab adds a culture and everyday-life guide without changing the original course or its progress storage. It includes 20 English articles across nine topics, a rotating offline daily fact, article search and bookmarks, a 16-question quiz with explanations, a 29-phrase survival guide, and 12 colloquial expressions. Articles cite their references. The quiz and bookmarks are separate from language-learning progress.

More also includes voice and speed controls, the original red-and-cream Classic theme (default) and an optional Night theme, article reading size, unit-level A1–C2 offline audio downloads, and project information, feedback, and attribution. Content is available with the cached app shell; source and GitHub links require internet access. New phrasebook sentences use existing recordings only when available; no additional recordings were generated for this release.

## Run and verify

```sh
npm run serve
```

Open `http://localhost:8000`. A static host can serve the repository root over HTTPS. Relative asset URLs also support deployment under a subdirectory.

```sh
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 REQUIRE_B1_AUDIO=1 REQUIRE_B2_AUDIO=1 REQUIRE_C1_AUDIO=1 REQUIRE_C2_AUDIO=1 npm test
python3 tests/static_smoke.py
```

The [C2 candidate report](docs/C2_CANDIDATE_REPORT.md) documents the audio build and browser migration. See the [C2 curriculum matrix](docs/C2_CURRICULUM_MATRIX.md), [audio provenance and attribution](docs/A1_AUDIO.md), and [product roadmap](docs/PRODUCT_ROADMAP.md).

## Architecture

- `index.html` and `styles.css` serve the responsive app shell.
- `src/app.js` renders the course and handles hash navigation, lessons, quizzes, and flashcards.
- `src/curriculum.js` combines the level modules. Lesson IDs are stable.
- `src/audio.js` looks up prerecorded clips and stores downloaded audio locally.
- `src/progress.js` manages scores and saved cards using the existing local schema.
- `src/indonesia.js` contains culture articles, phrases, slang and quiz content; `src/more.js` and `src/more-state.js` render and store the optional More features.
- `sw.js` and `manifest.webmanifest` support versioned updates and offline use.
- `scripts/`, `tests/`, and `.github/workflows/` build the audio and verify the static distribution.
