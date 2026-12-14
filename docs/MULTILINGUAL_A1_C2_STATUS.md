# HaloIndo 1.1 multilingual release candidate

The existing English course and nine additional languages cover all 64 units, 256 lessons, six level exams, 25 culture articles, 16 culture quiz questions, and 12 slang entries. The additional languages are Arabic, Dutch, French, German, Japanese, Korean, Russian, Simplified Chinese, and Spanish.

The content audit covers 85,509 entries across the nine translated packs. The checkpoint at `21e792a` contained 74,361 valid entries. The remaining 11,148 entries were authored by internal ChatGPT agents without an external translation service. The separate UI dictionaries cover navigation, feedback, accessibility labels, and status messages.

Locale switching loads content before saving the preference. Vocabulary cards and culture search use the selected language. Arabic uses a right-to-left layout and keeps Indonesian dialogue and tested choices in left-to-right reading order. The service worker precaches all language packs. The installed app uses the language-neutral HaloIndo brand name.

The compiled packs preserve the canonical answer indices, Indonesian dialogue and listening text, identifiers, attribution, and source URLs. Audio files and the audio cache retain their existing format and version. Selecting a language uses the existing preferences field and leaves lesson progress, saved vocabulary, saved articles, and exams in their existing storage.

## Verification

```sh
node scripts/localization_cli.mjs audit --strict
node scripts/localization_cli.mjs runtime
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 REQUIRE_B1_AUDIO=1 REQUIRE_B2_AUDIO=1 REQUIRE_C1_AUDIO=1 REQUIRE_C2_AUDIO=1 npm test
python3 tests/static_smoke.py
python3 tests/localization_browser.py
```

The browser test requires Playwright and Chromium. The structural audit checks completeness and source alignment. The language review here used direct authoring and targeted internal review.

The legacy B1 grammar question about a “completed task” retains its original prompt and grading. Its keyed Indonesian sentence, “Tugas itu didahulukan,” states priority without specifying completion. The French C1 reading-5 prompt received a grammar correction with its original source and answer index preserved.

Release requires the owner’s approval after validation. Automatic Vercel previews are disabled for the PR branch.
