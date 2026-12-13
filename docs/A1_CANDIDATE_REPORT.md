# Halo Indo v0.2.0 — A1 curriculum candidate
13 Desember 2026

## Scope
- Whole planned A1 structure: 10 units x 4 actual lessons (40 lessons), 279 vocabulary entries including duplicates across lessons, 141 dialogue lines and 120 quiz questions.
- 36 newly authored lessons, including everyday scenarios and four review lessons. Content written from scratch, not imported from any textbook.
- All ten units are accessible, collapsible, with correct lesson breadcrumbs, per-unit progress, and cross-unit next lesson routing.
- A2–C2 remain roadmap only (54 planned units).
- A1 quiz uses three selected-response questions per lesson; it tests recognition, not independent spoken ability. TTS remains device-dependent. No new recorded audio, SRS, writing evaluator, formal competency mapping, or educator validation.
- Storage schema retains v1, preserving first-unit progress from the prior release.
- Cache version advanced to v0.2.0 and precache includes new content module.

## Verification
- 10/10 local Node tests pass, including every unit, IDs, lesson content shape, each answer key and correct score, storage, and malformed data.
- Local static distribution checks pass: 9 assets return HTTP 200, relative service-worker scope, HTML references.
- JavaScript syntax checks pass.
- Browser smoke suite expanded and added to GitHub Actions as a second job. Local Chromium binary remains unavailable; remote verification is pending at time of initial commit.
- No content accreditation or C2 claim. Review all materials before presenting A1 as a validated BIPA/CEFR course.

## Release strategy
First foundation preserved on main. Expanded A1 is a candidate on a feature branch for CI and review.
