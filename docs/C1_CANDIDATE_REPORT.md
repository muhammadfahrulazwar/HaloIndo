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
