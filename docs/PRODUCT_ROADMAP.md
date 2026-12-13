# Halo Indo — Product roadmap v0.8.0 candidate

## Vision
Free, lightweight and accessible Indonesian learning for speakers of other languages, from beginner to advanced. Start with English explanations, then add other source languages. Indonesian must include everyday spoken and formal written registers, marked clearly, and culturally accurate examples.

## Release scope
| Level | Units (target) | Lessons (target) | Production v0.7.0 | v0.8.0 candidate |
| --- | ---: | ---: | ---: | ---: |
| A1 | 10 | 40 | 40 | 40 |
| A2 | 10 | 40 | 40 | 40 |
| B1 | 12 | 48 | 48 | 48 |
| B2 | 12 | 48 | 48 | 48 |
| C1 | 10 | 40 | 40 | 40 |
| C2 | 10 | 40 | 0 | 40 |
| Total | 64 | 256 | 216 | 256 |

This map is a proposed product structure, not proof of alignment or actual mastery. Compare every unit against BIPA competency indicators and CEFR can-do descriptors before release. BIPA has seven levels, so the comparison is a mapping, not a claim of official equivalence.

## Quality gates
1. Curriculum matrix: goals, grammar, lexical themes, input/output tasks, cultural context, review and assessment per unit.
2. Draft original lessons and examples. Distinguish standard Indonesian and informal/regional usage. Track references and licenses for each imported asset. No wholesale copying from government textbooks without confirmed permission.
3. Native-speaker and qualified educator review for naturalness, accuracy, progression, and level suitability.
4. Auditable answer keys; objective auto-scored practice and transparent rubrics for writing and speaking. Audio listening uses recorded or accurately generated Indonesian pronunciation; device TTS is provisional.
5. Unit tests, real-browser desktop/mobile checks, accessibility, persistence, and offline tests. No unreleased lesson counted as available.

## Engineering phases
- Phase 0 (v0.1.0): responsive standalone course shell, A1 first unit, local progress, flashcards, course roadmap, planned tests.
- Phase 1 (v0.2.0 candidate): all 40 A1 draft lessons implemented; native-speaker/educator review, curriculum mapping, listening and assessments remain. Expand task types and progress backup/restore.
- Phase 2 (v0.4.0 candidate): 40 A2 draft lessons and A2 prerecorded audio, live in v0.4.1.
- Phase 2.1 (v0.5.0 production): 48 B1 lessons across 12 units, two prerecorded voices, and a same-origin migration from v0.4.1. See the [B1 curriculum matrix](B1_CURRICULUM_MATRIX.md).
- Phase 2.2 (v0.6.0 production): 48 B2 lessons, two prerecorded voices, and migration from v0.5.0. See the [B2 curriculum matrix](B2_CURRICULUM_MATRIX.md).
- Phase 2.3 (v0.7.0 production): 40 C1 lessons, two prerecorded voices, and migration from v0.6.0. See the [C1 curriculum matrix](C1_CURRICULUM_MATRIX.md).
- Phase 3 (v0.8.0 candidate): C2 completes the planned 256-lesson curriculum, with original specialist and literary passages, translation, debate, academic writing, oral defence, two prerecorded voices, and migration from v0.7.0. See the [C2 curriculum matrix](C2_CURRICULUM_MATRIX.md). Further authentic-text licensing, independent educator review and validated assessment remain separate quality gates.
- Phase 4: multilingual explanations, accessibility audits, optional installability improvements, educator review and release.

## Reference materials (research pointers, not copied content)
- Siap Ausbildung: https://github.com/muhammadfahrulazwar/siap-ausbildung (architecture inspiration; its README identifies MIT code and CC BY-SA 4.0 course content).
- Belajar Indo: https://github.com/DominikTUM/belajar-indo (content model and comparison; code MIT per LICENSE, separate content review required).
- BIPA Daring: https://bipa.kemendikdasmen.go.id/belajar (official learning-resource catalog).

## Decisions to confirm before public release
Repository visibility, final project brand/trademark checks, content and code licenses, and professional curriculum alignment. English is the proposed initial interface language. No paid APIs in the foundational release.
