# Halo Indo — A1 audio v0.3.0

## Design and completion criteria

- All 10 units, 40 lessons: 279 vocabulary + 141 dialogue references, 416 unique NFC-normalized strings.
- Two explicitly labeled synthetic voices, Nina (female) and Omar (male). Auto voice assigns speaker A to Nina and B to Omar, and vocabulary to Nina; override available. Playback at 0.75×, 1× or 1.25×.
- Stable 24-hex SHA-256 text keys, one MP3 per voice per unique string. 832 files when complete. Mono, 22.05 kHz, 48 kbps.
- Pilot: 10 representative dialogue texts (one per unit) × 2 voices, before full generation. Every asset is decoded via FFmpeg, checked for duration, non-silence and clipping, indexed with size/duration/hash. The browser must actually play recordings and downloaded audio offline. A technically valid recording does not guarantee correct pronunciation.
- Voice/rate preferences use separate local storage keys. No curriculum, lesson ID, answer key, or learning progress schema changes. No model weights or API secrets in the website.
- Assets are fetched only on playback or explicit unit download; offline cache persists between navigations. Downloads can be paused; already saved clips remain. Browser storage can be cleared/evicted by users or their device. Blob playback avoids partial HTTP-range caching.

## Voice source and attribution

**ArboTTS**, ARBO-TEAM (MIT, copyright 2026), [repository and project license](https://github.com/ARBO-TEAM/arboTTS). The authors describe their models as license/TOS-safe and publish native Indonesian VITS models. We use their labeled Nina and Omar releases, not online Edge/Azure voices or user voice cloning. The repository-level MIT notice is retained below; a separate model/dataset license or exhaustive independent training-data audit has not been established. No claim of human recordings or verified educator approval.

- Nina FP32: [v2.6.0](https://github.com/ARBO-TEAM/arboTTS/releases/tag/v2.6.0)
- Omar FP32: [v2.7.0](https://github.com/ARBO-TEAM/arboTTS/releases/tag/v2.7.0)
- Build-only inference: [Piper](https://github.com/OHF-Voice/piper1-gpl), GPL-3.0, installed as an external dependency; not bundled in the web application.
- FFmpeg encodes and validates audio; the generated report records exact model checksums, per-file hash and measurements.

The automated pipeline publishes only if full coverage and real-browser tests pass. This is a technical candidate, not completion of the educator/native-speaker review gate. Before broad distribution, confirm the provider's model and training-data provenance if a stronger licensing assurance is required.

## ArboTTS MIT notice

```
MIT License

Copyright (c) 2026 ARBO-TEAM

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```
