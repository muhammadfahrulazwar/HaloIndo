<div align="center">

<img src="icon-192.png" alt="HaloIndo logo" width="108">

# HaloIndo

**Learn Indonesian. Discover Indonesia.**

A free, independent, offline-first Indonesian language course.<br>
320 lessons across 80 units · BIPA 1–7 · v1.2.1

[![Open HaloIndo](https://img.shields.io/badge/Open-HaloIndo-B42D36?style=for-the-badge)](https://haloindo.vercel.app/)
[![Try a lesson](https://img.shields.io/badge/Try_a_lesson-Website-146055?style=for-the-badge)](https://muhammadfahrulazwar.github.io/HaloIndo/#steps)

[![Code license: Apache 2.0](https://img.shields.io/badge/Code-Apache%202.0-2f7958)](LICENSE)
[![Original content: CC BY 4.0](https://img.shields.io/badge/Content-CC%20BY%204.0-99651b)](NOTICE.md)
[![Curriculum](https://img.shields.io/badge/Course-BIPA%201%E2%80%937-B42D36)](#learning-path)
[![PWA](https://img.shields.io/badge/Web-Offline--first-526970)](#getting-started)

<img src="assets/journal/ride.webp" alt="HaloIndo travel journal artwork with a scooter" width="720">

[Learning path](#learning-path) · [Features](#features) · [Languages](#languages) · [Developers](#getting-started) · [Credits](#credits) · [Licensing](#licensing)

</div>

---

## About HaloIndo

HaloIndo is an independent learning project for people who want to understand both **Bahasa Indonesia** and the country behind it. It combines structured lessons, synthetic pronunciation audio, practice activities and cultural reading in a lightweight web application with an illustrated travel-journal aesthetic.

The app runs without a backend, account, runtime AI or API key. Learning progress is stored locally, and the progressive web app can be used offline after the initial visit and required content downloads.

> **Tentang HaloIndo:** Proyek independen untuk membantu penutur asing mempelajari bahasa dan budaya Indonesia, dari tingkat pemula hingga mahir, secara gratis dan fleksibel.

## Inside HaloIndo

<p align="center">
  <a href="https://haloindo.vercel.app/"><img src="docs/screens/home.png" width="31%" alt="Home with the daily goal and first lesson"></a>
  <a href="https://haloindo.vercel.app/#lesson/bipa1-01-01"><img src="docs/screens/dialogue.png" width="31%" alt="Listen to a greeting and follow the translation"></a>
  <a href="https://haloindo.vercel.app/#progress"><img src="docs/screens/journey.png" width="31%" alt="Color-coded progress map for BIPA 1 through 7"></a>
</p>

[Start with greetings](https://haloindo.vercel.app/#lesson/bipa1-01-01) · [Try a level exam](https://haloindo.vercel.app/#exam) · [View your progress](https://haloindo.vercel.app/#progress)

Choose a daily goal of **1, 2, 3 or 5 lessons**. Score at least 70% on a lesson quiz to pass. Each distinct lesson passed counts once per local day, including reviews. Pass a lesson on consecutive days to build a streak.

Your first pass earns **10 XP** per lesson. Previously completed lessons count toward XP, too. Open **Progress** to see milestone badges and print a personal completion certificate after passing every lesson in a level. This is a self-study record, not an official BIPA credential.

## Features

| Feature | What you can do |
| --- | --- |
| Structured course | Work through vocabulary, grammar, dialogues and quizzes from BIPA 1 to BIPA 7. |
| Listening and pronunciation | Listen to prerecorded synthetic Indonesian voices Nina and Omar; choose a voice and playback speed. |
| Practice and review | Revisit saved flashcards, take quick quizzes and practice with the daily word. |
| Assessments | Explore level-based exams and guided speaking/writing self-review. |
| Discover Indonesia | Read cultural articles, discover regional traditions and explore everyday language. |
| Progress | Track lesson results, save vocabulary and export local progress. |
| Offline learning | Install the PWA where supported and download unit audio for offline use. |
| Personalization | Choose an explanation language and Classic or Night theme. |

<div align="center">
  <img src="assets/journal/scene2.webp" alt="Illustration from the HaloIndo course journal" width="33%"><img src="assets/journal/scene3.webp" alt="Another HaloIndo journal illustration" width="33%"><img src="assets/journal/scene1.webp" alt="Indonesian fruit market illustration" width="33%">
</div>

<p align="center"><sub>Original in-app journal artwork, presented here as an illustration gallery rather than screenshots.</sub></p>

## Learning path

| Level | Focus | Units | Lessons |
| :--- | :--- | ---: | ---: |
| [BIPA 1](https://haloindo.vercel.app/#course/BIPA1) · Basic 1 (Pemula) | Greetings, numbers, daily necessities | 11 | 44 |
| [BIPA 2](https://haloindo.vercel.app/#course/BIPA2) · Basic 2 (Dasar) | Everyday communication and familiar situations | 11 | 44 |
| [BIPA 3](https://haloindo.vercel.app/#course/BIPA3) · Intermediate 1 (Pra-Madya) | Experiences, opinions and independent communication | 13 | 52 |
| [BIPA 4](https://haloindo.vercel.app/#course/BIPA4) · Intermediate 2 (Madya) | Complex topics and professional communication | 13 | 52 |
| [BIPA 5](https://haloindo.vercel.app/#course/BIPA5) · Advanced 1 (Pra-Mahir) | Academic, professional and nuanced expression | 11 | 44 |
| [BIPA 6](https://haloindo.vercel.app/#course/BIPA6) · Advanced 2 (Mahir) | Interpretation, translation and extended argumentation | 11 | 44 |
| [BIPA 7](https://haloindo.vercel.app/#course/BIPA7) · Mastery (Paripurna) | Diplomacy, proposals, reports, journalism, literature & scholarship | 10 | 40 |
| **Total** | | **80** | **320** |

HaloIndo structures its seven-level course around the Indonesian **BIPA 1–7** framework (**SKL BIPA, Permendikbud No. 27 Tahun 2017** and *Sahabatku Indonesia*), including per-level SKL competency profiles, tiered grammar progression, and per-unit **Wawasan Keindonesiaan** cultural notes across all 80 units. Formal educator/native-speaker review and assessment validation remain outstanding. HaloIndo does not issue official CEFR or BIPA certificates.

## Languages

The language being learned is **Indonesian**. Choose explanations and interface text from the following supported locales:

| | | |
| --- | --- | --- |
| English | 中文 (Simplified Chinese) | Español |
| Deutsch | 日本語 | 한국어 |
| Français | Nederlands | العربية |
| Русский | | |

Indonesian dialogue and vocabulary remain the target-language practice material.

## Getting started

### Use the app

Open [HaloIndo](https://haloindo.vercel.app/) in your browser. On compatible browsers, use the install/add-to-home-screen option to install the PWA. Visit online first and download your chosen unit audio before studying offline.

### Run locally

Requirements: Git, Node.js (for tests), Python 3 (for the static server and smoke test).

```bash
git clone https://github.com/muhammadfahrulazwar/HaloIndo.git
cd HaloIndo
npm run serve
```

Open **http://localhost:8000**. The project uses native JavaScript modules, HTML and CSS; no framework build is required for the static app.

### Test

```bash
npm test
node scripts/localization_cli.mjs audit --strict
python3 tests/static_smoke.py
```

To enforce prerecorded audio coverage across all seven BIPA levels:

```bash
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 REQUIRE_B1_AUDIO=1 REQUIRE_B2_AUDIO=1 REQUIRE_C1_AUDIO=1 REQUIRE_C2_AUDIO=1 REQUIRE_BIPA7_AUDIO=1 npm test
```

## Architecture

| Area | Location |
| --- | --- |
| Responsive application shell | `index.html`, `styles.css`, `journal.css` |
| Application and navigation | `src/app.js` |
| Curriculum and localized content | `src/curriculum.js`, `src/content.js`, `localization/runtime/` |
| Languages and interface | `src/locales.js`, `src/ui.js` |
| Audio and local progress | `src/audio.js`, `src/progress.js` |
| Culture and assessments | `src/indonesia.js`, `src/exam-bank.js` |
| Offline and installability | `sw.js`, `manifest.webmanifest` |
| Build and verification | `scripts/`, `tests/`, `.github/workflows/` |

See the [product roadmap](docs/PRODUCT_ROADMAP.md), [C2 curriculum matrix](docs/C2_CURRICULUM_MATRIX.md), [C2 candidate report](docs/C2_CANDIDATE_REPORT.md) and [audio provenance](docs/A1_AUDIO.md) for design and historical release details.

## Contributing

Found a typo, translation problem or bug? Suggestions are welcome.

- [Report an issue](https://github.com/muhammadfahrulazwar/HaloIndo/issues)
- [Read the contribution guidelines](CONTRIBUTING.md)
- [View pull requests](https://github.com/muhammadfahrulazwar/HaloIndo/pulls)

## Contributors

<table>
  <tr>
    <td align="center" width="180">
      <a href="https://github.com/muhammadfahrulazwar">
        <img src="https://avatars.githubusercontent.com/u/300023143?v=4" alt="Muhammad Fahrul Azwar" width="80"><br>
        <b>Muhammad Fahrul Azwar</b>
      </a><br>
      <sub>Creator &amp; Maintainer</sub>
    </td>
  </tr>
</table>

## Credits

| Resource | Attribution |
| --- | --- |
| Indonesian synthetic voices | [ARBO-TEAM / ArboTTS](https://github.com/ARBO-TEAM/arboTTS) — Nina and Omar |
| Audio inference | [Piper](https://github.com/OHF-Voice/piper1-gpl) |
| Audio processing | [FFmpeg](https://ffmpeg.org/) |
| Icons | [Lucide](https://lucide.dev/) / Feather |
| Typography | DM Sans |
| Cultural photography | Wikimedia Commons authors, listed in [photo credits](src/culture-photos.js) |
| Architecture inspiration | [Siap Ausbildung](https://github.com/muhammadfahrulazwar/siap-ausbildung) |
| Curriculum research | BIPA Daring and Belajar Indo; see the [roadmap](docs/PRODUCT_ROADMAP.md) |

External projects are acknowledged for their resources, not represented as HaloIndo maintainers or official partners. Audio model and recording rights require separate verification; see [NOTICE.md](NOTICE.md).

## Licensing

| Material | License / terms |
| --- | --- |
| Original source code and software documentation | [Apache License 2.0](LICENSE) |
| Original educational content owned by the maintainer | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Original logo, branding and owner-held artwork | All rights reserved |
| Third-party resources and audio | Separate terms; see [NOTICE.md](NOTICE.md) |

The Apache License 2.0 does not automatically grant rights to the HaloIndo logo, brand identity, original protected artwork or third-party resources. All upstream notices and applicable attribution requirements remain in effect.

---

<div align="center">

**Selamat belajar!**<br>
Made for curious learners around the world.

Copyright © 2026 Muhammad Fahrul Azwar

[Open HaloIndo](https://haloindo.vercel.app/) · [GitHub](https://github.com/muhammadfahrulazwar/HaloIndo)

</div>
