# HaloIndo — Multilingual A1–C2 candidate

**Status: INCOMPLETE / DO NOT RELEASE.** This is an authoring foundation and a partial translation draft, not a ten-language production release.

Base: Signature Edition v1.0.0, commit `6fda4bfa8a05c3a7eab049da876d57c09887e2ec`.

## Scope

Target languages: English (existing) plus Japanese (ja), Korean (ko), Simplified Chinese (zh-Hans), German (de), French (fr), Spanish (es), Dutch (nl), Arabic (ar), and Russian (ru).

The source catalog covers 64 units, 256 course lessons (A1–C2), six level exams, 25 culture articles, 16 culture quiz items, 12 slang entries, and additional UI-facing content metadata. It has 9,501 addressable strings and explicitly protects 4,791 source string fields, including Indonesian dialogue, vocabulary keys, audio text, identifiers, source URLs and attribution. Answer indices are numeric and are not translation fields.

| Content group | Fields per locale |
|---|---:|
| Level names, goals, units | 76 |
| Lessons | 8,199 |
| Exams, skill names and rubrics | 786 |
| Culture categories, articles, quiz, news and slang | 397 |
| Source labels, photo captions | 43 |
| Total | 9,501 |

## Actual work delivered

- Stable field-addressed source catalog and explicit protection rules. Newly introduced string fields fail the source classification guard until handled.
- Authoring CLI for inventory export, empty templates, missing-entry batches, conflict-safe merge, audit and strict compile.
- Nine draft packs containing all 76 roadmap fields and progressive lesson-level translations through the checkpoint below. Authored directly by ChatGPT, including internal ChatGPT agents; no external translation service was used. Existing valid entries are preserved during resumption.
- Added Dutch, Arabic and Russian to the planned locale registry. Arabic has RTL direction metadata only; no Arabic layout is enabled.
- UI source candidate exporter for four rendering/audio modules, the HTML shell and PWA manifest. It returns 1,033 candidates for review, including technical identifiers and raw template fragments. These are **not** verified translated UI keys.

| Locale | A1 | A2 | B1 | B2 | C1 | C2 | Valid entries | Missing | Errors |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ja | 40/40 | 40/40 | 48/48 | 48/48 | 40/40 | 16/40 | 7507 | 1994 | 0 |
| ko | 40/40 | 40/40 | 48/48 | 0/48 | 0/40 | 0/40 | 4179 | 5322 | 0 |
| zh-Hans | 40/40 | 40/40 | 48/48 | 48/48 | 40/40 | 40/40 | 8275 | 1226 | 0 |
| de | 40/40 | 40/40 | 48/48 | 48/48 | 32/40 | 0/40 | 6739 | 2762 | 0 |
| fr | 40/40 | 40/40 | 48/48 | 8/48 | 0/40 | 0/40 | 4435 | 5066 | 0 |
| es | 40/40 | 40/40 | 48/48 | 48/48 | 40/40 | 32/40 | 8019 | 1482 | 0 |
| nl | 40/40 | 40/40 | 48/48 | 48/48 | 32/40 | 0/40 | 6739 | 2762 | 0 |
| ar | 40/40 | 40/40 | 48/48 | 32/48 | 0/40 | 0/40 | 5203 | 4298 | 0 |
| ru | 40/40 | 40/40 | 48/48 | 48/48 | 40/40 | 40/40 | 8662 | 839 | 0 |

**Total: 59,758 / 85,509 entries (69.89% structural coverage), 25,751 missing, 0 audit errors.** Coverage is not a linguistic quality score. Only English remains selectable. No automatic English copies are counted as translations. The nine drafts are not bundled with the production app.

## Continue authoring

Run from the repository root with Node 24:

```sh
node scripts/localization_cli.mjs export /tmp/halo-content.json
node --expose-internals scripts/localization_ui_candidates.mjs /tmp/halo-ui-candidates.json
node scripts/localization_cli.mjs batches ja /tmp/halo-ja-batches
node scripts/localization_cli.mjs merge ja /path/to/translated-batch.json
node scripts/localization_cli.mjs audit
node scripts/localization_cli.mjs audit --strict
node scripts/localization_cli.mjs compile ja /tmp/halo-ja-compiled.json
```

The UI inventory tool uses Node 24's internal bundled Acorn parser as a development-only convenience; this is not a PWA dependency or guaranteed API across Node versions.

Each translated batch uses `{version:1, locale, entries:{key:{source,text,action,reason?}}}`. Source text must match exactly. For a legitimate identical target-language spelling, use `unchanged` with a reason. For an Indonesian option being tested, use `keep` with a reason. Translate only the surrounding explanation in mixed fields, retaining Indonesian examples and grammar tokens. Never change option order, scores, original Indonesian, audio identifiers or source citations. Review every choice and mixed field with context; structurally valid output alone does not guarantee correctness.

A strict audit intentionally exits nonzero until **every** locale is complete. Compile refuses incomplete content packs and never changes canonical data. Further work must wire complete packs into the rendering, flashcards, search, exams and service worker, localize UI messages with interpolation, test RTL/mixed-direction Indonesian content, review translated text with qualified speakers, and verify offline caches and saved progress. Bump the release version when actually integrating/activating packs. Do not mark any locale available before that release gate.

## Verification

- Existing baseline: 50/50 Node unit tests passed.
- Candidate: 56/56 Node unit tests passed with all six audio requirements enabled.
- Static/PWA smoke: 56 offline assets returned HTTP 200; HTML assets resolve.
- Strict content audit: exit 1 as expected; missing entries are explicitly counted.
- Browser automation unavailable locally: the installed Chromium launcher points to a missing browser binary. The updated browser test expects nine planned languages; it still requires a working Chromium runner.
- No audio, canonical course data, scores or progress storage schema changes.
- No production merge or deployment.

## Remaining work

Continue only missing entries using the catalog and coverage command; the user requested direct ChatGPT authoring without external translation services. The remaining lesson and nonlesson drafts, UI integration and multilingual linguistic review are pending. Do not merge or deploy incomplete packs.
