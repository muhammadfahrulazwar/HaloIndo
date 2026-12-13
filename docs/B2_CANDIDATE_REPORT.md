# Halo Indo v0.6.0 B2 candidate

B2 adds 12 units and 48 original lessons to the 128 lessons in production v0.5.0. The [curriculum matrix](B2_CURRICULUM_MATRIX.md) sets out the expected progression in evaluating evidence, developing arguments, negotiating terms, and adapting language to different audiences. The catalog contains 240 vocabulary entries, 192 dialogue turns, 192 quiz questions, and 48 independent tasks.

The verified baseline is production commit `cd4fb9afae70798ce749715c34f6bb35284aaf2c`. The app remains static and uses the existing player, storage schema, flashcards, and offline audio cache. The upgraded service worker uses release v0.6.0. The Chromium migration test installs v0.5.0, saves progress and flashcards and downloads real units in A1, A2 and B1. It holds an old tab open, checks all B2 routes and confirms the cached audio bytes and saved state survive the upgrade. It also exercises both B2 voices, playback speed, a complete unit download and offline playback.

The audio catalog reuses only exact normalized text and voice matches from A1, A2 and B1. New recordings use the existing pinned Nina and Omar model checksums, Piper release, synthesis settings and MP3 format. [Audio provenance and attribution](A1_AUDIO.md). [Generated audio report](B2_AUDIO_BUILD.json).

B2 remains a curriculum candidate. Professional BIPA educator review and formal native-speaker review of text and pronunciation are pending. Speaking and writing tasks include self-check criteria and are unscored.

## Reproduce the checks

```sh
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 REQUIRE_B1_AUDIO=1 REQUIRE_B2_AUDIO=1 npm test
python tests/static_smoke.py
git worktree add --detach ../haloindo-v050 cd4fb9afae70798ce749715c34f6bb35284aaf2c
python tests/b2_browser.py ../haloindo-v050
```

For Chromium, install Playwright 1.55.0 and run `python -m playwright install chromium`. For an independent audio recheck, install `scripts/requirements-audio.txt`, FFmpeg and FFprobe and run `python scripts/build_audio_b2.py --verify-existing`.
