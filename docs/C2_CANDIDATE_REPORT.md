# Halo Indo v0.8.0 C2 candidate

C2 builds on the 216 lessons available in production v0.7.0 at commit `68585ab31e0a0ffea78a5379e1838e82ca07368e`. The final planned level adds ten units and 40 original lessons, with 200 vocabulary entries, 160 dialogue turns, 160 quiz questions and 40 independent speaking or writing tasks. The full curriculum candidate covers 64 units and 256 lessons. The [curriculum matrix](C2_CURRICULUM_MATRIX.md) sets out all 40 outcomes.

C2 focuses on precise figurative language and register, comparative literary reading, specialist scope and ambiguity, critical discourse, translation and cultural mediation, academic synthesis and extended oral defence. The illustrative readings and scenarios are original, not copied passages. Learner output tasks are self-assessed against explicit requirements. Independent review by native speakers and a qualified BIPA educator remains pending; the app is not a CEFR or BIPA certification provider.

The static app inherits the existing renderer, player, offline storage, progress schema and flashcards. Versioned runtime imports and precache URLs are advanced consistently. The Chromium migration starts with the actual v0.7.0 production files, completes lessons and downloads audio from every prior level, leaves an old tab open and checks all stored state and cache hashes as C2 unlocks. It exercises all 40 C2 routes at a small viewport and tests Nina and Omar playback, speed, offline audio and saved vocabulary.

The original pinned Nina/Omar models and Piper encoding settings are reused. Prior lesson modules, progress schema and five audio manifests must remain byte-for-byte unchanged. Exact text/voice deduplication keeps the previous assets intact. [Provenance and attribution](A1_AUDIO.md) · [Generated audio report](C2_AUDIO_BUILD.json)

## Reproduce the checks

```sh
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 REQUIRE_B1_AUDIO=1 REQUIRE_B2_AUDIO=1 REQUIRE_C1_AUDIO=1 REQUIRE_C2_AUDIO=1 npm test
python tests/static_smoke.py
git worktree add --detach ../haloindo-v070 68585ab31e0a0ffea78a5379e1838e82ca07368e
python tests/c2_browser.py ../haloindo-v070
```

Install Playwright 1.55.0 and its Chromium build for the browser test. For independent decoding and audio measurement, install `scripts/requirements-audio.txt`, FFmpeg and FFprobe, then run `python scripts/build_audio_c2.py --verify-existing`. The audio workflow appends measured results after successful checks.

## Recorded verification

The strict audio gate passed 34 Node tests. The published build contains 678 new clips and 42 exact reused clips across 360 unique texts, for 100% coverage.

The full C2 catalog uses 23125055 bytes and 3826.984 seconds of audio. Across A1–C2, 4792 physical files use 98066870 bytes.

- v0.7.0 → v0.8.0, C2 0/10 → 10/10 with old tab open and 420 A1–C1 cached clips preserved
- all 40 C2 routes at 360 px
- C2 Nina/Omar playback, 75% speed, 72 unit clips, offline reload, saved vocabulary and retained C1 playback

Audio source commit `aa319febf266e4d2ad92422a30db609d7714731e`. [GitHub Actions run](https://github.com/muhammadfahrulazwar/HaloIndo/actions/runs/49111102532)
