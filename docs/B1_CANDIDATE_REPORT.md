# Halo Indo v0.5.0 — B1 candidate

## Curriculum

The [B1 matrix](B1_CURRICULUM_MATRIX.md) covers 12 units and 48 new lessons. The catalog counts 240 vocabulary entries, 241 dialogue lines, 192 quiz questions, and 48 independent practice tasks. A1 and A2 retain 80 lessons combined. B2, C1, and C2 remain planned.

## Baseline

- Production v0.4.1 and GitHub main were audited at `5d90cd20d7c7acfe21ec31161ec7b8ff21aa4d9d`. The production service worker SHA-256 matched the checkout.
- [Baseline GitHub Actions run](https://github.com/muhammadfahrulazwar/HaloIndo/actions/runs/49098015538) passed. The local strict A1/A2 unit run passed 20 tests.
- A1 has 832 MP3s (6,044,130 bytes); A2 has 858 MP3s (9,301,172 bytes). A SHA-256 ledger of all 1,690 clips and both manifests, sorted by path using `<sha256>  <path>` lines with LF, has SHA-256 `7a68df9a4cfa7da4f91d7f49b3727ca26b00548020f8d8fa010028fa4437ac05`.
- A1 manifest SHA-256 is `71d919ab7c2c9f0dfb32cb901fb05fde683ecf05866e67d5b92ce1e519cfe8a9`. A2 manifest SHA-256 is `1a5c890fa8b77175d4b15ddeea08dd53ca0ec7bf5b86ea2b3c46a394388a9453`.

## Audio and verification

The B1 catalog contains 479 distinct normalized texts. Thirteen have exact recordings for both voices in A1/A2. The other 466 require 932 new MP3s. [Measured build results](B1_AUDIO_BUILD.json) record actual generated and reused clips, total sizes, durations, checksums for all pilot files, and the source commit and GitHub Actions run when available.

Nina (v2.6.0) and Omar (v2.7.0) use the same ArboTTS Indonesian FP32 models, configuration hashes, Piper 1.5.0 synthesis parameters, and MP3 encoding as A1/A2. See the [license notice and provenance](A1_AUDIO.md). The catalog records only new files in the B1 manifest; the runtime player also resolves verified reuse from the A1 and A2 manifests.

```sh
python -m pip install -r scripts/requirements-audio.txt playwright==1.55.0
python -m playwright install --with-deps chromium
python scripts/build_audio_b1.py --verify-existing
REQUIRE_AUDIO=1 REQUIRE_A2_AUDIO=1 REQUIRE_B1_AUDIO=1 npm test
python tests/static_smoke.py
python tests/browser_smoke.py
python tests/audio_browser.py
python tests/a2_browser.py
```

The B1 workflow also runs the v0.3.0 upgrade test and an upgrade from the pinned v0.4.1 checkout. The B1 test exercises a 360 px viewport, visits all 48 lesson routes, leaves an old tab open during activation, and SHA-256 compares cached audio across the upgrade. It plays prerecorded vocabulary, dialogue and flashcards online and offline.

## Review status

Formal native-speaker pronunciation and curriculum review and professional BIPA educator review are pending. Speaking and writing prompts are self-directed. Multiple-choice checks record a lesson score and cannot establish independent spoken or written proficiency. Production release is subject to owner approval.
