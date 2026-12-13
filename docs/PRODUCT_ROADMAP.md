# Halo Indo — Product roadmap v0.4.0

## Vision
Free, lightweight and accessible Indonesian learning for speakers of other languages, from beginner to advanced. Start with English explanations, then add other source languages. Indonesian must include everyday spoken and formal written registers, marked clearly, and culturally accurate examples.

## Release scope
| Level | Units (target) | Lessons (target) | Present |
| --- | ---: | ---: | ---: |
| A1 | 10 | 40 | 40 |
| A2 | 10 | 40 | 40 |
| B1 | 12 | 48 | 0 |
| B2 | 12 | 48 | 0 |
| C1 | 10 | 40 | 0 |
| C2 | 10 | 40 | 0 |
| Total | 64 | 256 | 80 |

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
- Phase 2 (v0.4.0 candidate): 40 A2 draft lessons and A2 prerecorded audio; B1 is next after review and release criteria.
- Phase 3: B2, C1, C2; advanced writing, structured speaking, authentic texts under verified licenses, and cumulative assessments.
- Phase 4: multilingual explanations, accessibility audits, optional installability improvements, educator review and release.

## Reference materials (research pointers, not copied content)
- Siap Ausbildung: https://github.com/muhammadfahrulazwar/siap-ausbildung (architecture inspiration; its README identifies MIT code and CC BY-SA 4.0 course content).
- Belajar Indo: https://github.com/DominikTUM/belajar-indo (content model and comparison; code MIT per LICENSE, separate content review required).
- BIPA Daring: https://bipa.kemendikdasmen.go.id/belajar (official learning-resource catalog).

## Decisions to confirm before public release
Repository visibility, final project brand/trademark checks, content and code licenses, and professional curriculum alignment. English is the proposed initial interface language. No paid APIs in the foundational release.
