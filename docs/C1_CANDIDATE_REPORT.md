# Halo Indo v0.7.0 C1 candidate

C1 builds on the 176 lessons available in production v0.6.0 at commit `1def20d01d0fba8b629aa2db6d9ec052a808cfb2`. It adds ten units with 40 lessons, 200 vocabulary entries, 160 dialogue turns, 160 quiz questions, and 40 independent speaking or writing tasks. The [curriculum matrix](C1_CURRICULUM_MATRIX.md) describes progression in close reading, synthesis, argument, and flexible register.

The static app reuses the renderer, player, progress schema, flashcards and offline audio cache. The Chromium migration test starts with actual v0.6.0 files, completes lessons and downloads units from each existing level, leaves an old tab open and verifies that cached audio and progress survive the release update. It exercises every C1 lesson route on a small viewport and plays C1 audio offline.

The existing Nina/Omar ArboTTS models and Piper encoding settings are pinned by checksum. The catalog reuses exact normalized text and voice pairs where available. [Voice provenance and attribution](A1_AUDIO.md) · [Generated audio report](C1_AUDIO_BUILD.json)

This is a curriculum candidate. Independent review by native speakers and a qualified BIPA educator is pending. Speaking and writing tasks have concrete output requirements and are self-assessed.

## Reproduce the checks

```sh
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 REQUIRE_B1_AUDIO=1 REQUIRE_B2_AUDIO=1 REQUIRE_C1_AUDIO=1 npm test
python tests/static_smoke.py
git worktree add --detach ../haloindo-v060 1def20d01d0fba8b629aa2db6d9ec052a808cfb2
python tests/c1_browser.py ../haloindo-v060
```

Install Playwright 1.55.0 and its Chromium build for the browser test. For a separate audio verification, install `scripts/requirements-audio.txt`, FFmpeg and FFprobe, then run `python scripts/build_audio_c1.py --verify-existing`.

## Recorded verification

The strict audio gate passed 30 Node tests. The published build contains 662 new clips and 50 exact reused clips across 356 unique texts, for 100% coverage.

The full C1 catalog uses 19868346 bytes and 3284.505 seconds of audio. Across A1–C1, 4114 physical files use 75203681 bytes.

- v0.6.0 → v0.7.0, C1 0/10 → 10/10 with old tab open and 348 A1–B2 cached clips preserved
- all 40 C1 routes at 360 px
- C1 Nina/Omar playback, 75% speed, 72 unit clips, offline reload, saved vocabulary and retained B2 playback

Audio source commit `3ab12c3bab89599dcce0baebf7af1f11b3837898`. [GitHub Actions run](https://github.com/muhammadfahrulazwar/HaloIndo/actions/runs/49108230317)
