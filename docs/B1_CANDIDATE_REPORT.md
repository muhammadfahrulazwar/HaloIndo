# Halo Indo v0.5.0 — B1 candidate

## Curriculum

The [B1 matrix](B1_CURRICULUM_MATRIX.md) covers 12 units and 48 new lessons. The catalog counts 240 vocabulary entries, 241 dialogue lines, 192 quiz questions, and 48 independent practice tasks. A1 and A2 retain 80 lessons combined. B2, C1, and C2 remain planned.

## Baseline

- Production v0.4.1 and GitHub main were audited at `5d90cd20d7c7acfe21ec31161ec7b8ff21aa4d9d`. Production HTML, CSS, PWA manifest, service worker, all eight runtime modules, and four MP3 samples from A1/A2 matched the checkout byte for byte.
- [Baseline GitHub Actions run](https://github.com/muhammadfahrulazwar/HaloIndo/actions/runs/49098015538) passed. The local strict A1/A2 unit run passed 20 tests.
- A1 has 832 MP3s (6,044,130 bytes). A2 has 858 MP3s (9,301,172 bytes). A SHA-256 ledger of all 1,690 clips and both manifests, sorted by path using `<sha256>  <path>` lines with LF, has SHA-256 `7a68df9a4cfa7da4f91d7f49b3727ca26b00548020f8d8fa010028fa4437ac05`.
- A1 manifest SHA-256 is `71d919ab7c2c9f0dfb32cb901fb05fde683ecf05866e67d5b92ce1e519cfe8a9`. A2 manifest SHA-256 is `1a5c890fa8b77175d4b15ddeea08dd53ca0ec7bf5b86ea2b3c46a394388a9453`.

## Audio and verification

| Measure | Verified value |
| --- | ---: |
| Distinct normalized B1 texts | 479 |
| New B1 recordings | 932 |
| Exact recordings reused from A1 and A2 | 26 |
| B1 playable voice and text combinations | 958 |
| B1 audio coverage | 100% |
| New B1 audio size | 18,356,339 bytes |
| New B1 audio duration | 3,024.172 seconds |
| B1 size including reused recordings | 18,498,594 bytes |
| B1 duration including reused recordings | 3,046.900 seconds |
| Physical MP3 files across A1–B1 | 2,622 |
| Physical audio size across A1–B1 | 33,701,641 bytes |
| Physical audio duration across A1–B1 | 5,517.889 seconds |

Nina (v2.6.0) and Omar (v2.7.0) use the same ArboTTS Indonesian FP32 models, configuration hashes, Piper 1.5.0 synthesis parameters, and MP3 encoding as A1/A2. See the [license notice and provenance](A1_AUDIO.md). The [measured audio report](B1_AUDIO_BUILD.json) records the model hashes and all 20 pilot recordings. All new recordings passed decoding, format, bitrate, duration, size, RMS, peak, clipping, and SHA-256 checks. The runtime resolves reused recordings from the A1 and A2 manifests.

- The strict three-level gate passed 24 Node tests. A build without the B1 recordings also failed when the B1 gate was explicitly required.
- Static verification passed all 15 offline shell assets and the runtime import graph.
- Chromium passed the existing browser checks and B1 playback with both prerecorded voices, speed selection, vocabulary, flashcards, and offline reload. The tested B1 unit saved all 80 clips. All 48 B1 routes were checked for overflow at 360 px.
- The v0.4.1 migration changed B1 from 0 of 12 to 12 of 12 available units with the old tab still open. Progress, flashcards and 196 cached A1/A2 MP3s were retained. The cache comparison checks both file sizes and SHA-256.
- Verified source commit [eb97893c5149](https://github.com/muhammadfahrulazwar/HaloIndo/commit/eb97893c514933f7c9aee1725eee38a261aee691). The audio job published the checked files in commit [866bada9c8b6](https://github.com/muhammadfahrulazwar/HaloIndo/commit/866bada9c8b6ee97066b115af84824e1c59356db). [B1 audio build and Chromium verification](https://github.com/muhammadfahrulazwar/HaloIndo/actions/runs/49101504196).

Reproduce the checks with the pinned dependencies and Playwright Chromium:

```sh
python -m pip install -r scripts/requirements-audio.txt playwright==1.55.0
python -m playwright install --with-deps chromium
python scripts/build_audio_b1.py --verify-existing
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 REQUIRE_B1_AUDIO=1 npm test
python tests/static_smoke.py
python tests/browser_smoke.py
python tests/audio_browser.py
python tests/a2_browser.py
git worktree add --detach ../haloindo-v030 8dcdbe46df24d2731218948f3324a56adc453469
git worktree add --detach ../haloindo-v041 5d90cd20d7c7acfe21ec31161ec7b8ff21aa4d9d
python tests/upgrade_browser.py ../haloindo-v030
REQUIRE_B1_AUDIO=1 python tests/b1_browser.py ../haloindo-v041
```

## Review status

Formal native-speaker pronunciation and curriculum review and professional BIPA educator review are pending. Speaking and writing prompts are self-directed. Multiple-choice checks record a lesson score and cannot establish independent spoken or written proficiency. Production release is subject to owner approval.
