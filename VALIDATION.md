# PELAGOS — Validation Record

**Snapshot:** 2026-12-12
**Phase:** Phase 05 — D18 Electronics, Control & Instrumentation authoring batch

## Checks run

| Check | Result | Notes |
|---|---|---|
| Curriculum/graph/schema validators | Pass | Phase 01 validators remain clean after runtime integration |
| Type checking | Pass | `npm run typecheck` |
| Linting | Pass | `npm run lint` |
| Unit tests | Pass | 4 files, 9 tests: preferences, search, 38-record content validation with D16/D17/D18 laboratory inventory, and learner-data migration/backup fixtures |
| Production build | Pass with expected lazy-chunk warning | Initial JS output 367.95 kB / 109.03 kB gzip; full manifest is isolated in a lazy 535.04 kB catalogue chunk; authored registry is 1,057.45 kB / 216.58 kB gzip |
| Playwright shell tests | Pass | 15 tests: shell, hierarchy, reference lesson, D16 laboratories, D17 experiments, D18 circuit/calibration/sampling/filtering/PID laboratories, dashboard, network-disabled reload, package controls and browser backup round-trip |
| Responsive behavior | Pass | Playwright mobile viewport check at 390×844; CSS breakpoints cover narrow, tablet and desktop layouts |
| Reduced motion | Implemented | CSS responds to `prefers-reduced-motion` and locally selected `data-motion="reduced"`; manual browser audit remains queued |
| Scientific claim review | Queued | D16, D17 and D18 source candidates are checked and recorded; human equation, numerical-example, marine-application, safety-boundary and bilingual review is still required |
| Runtime content validation | Pass | Ajv 2020-12 validates all 38 authored lesson JSON records; malformed fixture is rejected |
| D16 raw schema validation | Pass | Direct Ajv validation of all 11 generated D16 JSON packages returns zero failures |
| D16 laboratory inventory | Pass | Eight requested kinds are authored: vector addition, coordinate transform, trigonometry, differentiation, integration, probability distribution, regression and measurement uncertainty |
| D16 numerical examples | Automated checks pass; human review queued | Registry and browser checks verify deterministic default lab outputs; all worked examples and assessment answers still require subject-matter sign-off |
| D16 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and laboratory outputs are present; naturalness and terminology review remains open |
| D17 raw schema validation | Pass | Direct Ajv validation of all 11 generated D17 JSON packages returns zero failures |
| D17 experiment inventory | Pass | Seven requested kinds are authored: hydrostatic pressure, buoyancy, fluid flow, drag, waves, refraction and rotational motion |
| D17 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers are stored with units and explanations; subject-matter sign-off remains open |
| D17 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and experiment boundaries are present; naturalness review remains open |
| D18 raw schema validation | Pass | Direct Ajv validation of all 11 generated D18 JSON packages returns zero failures and no duplicate IDs across 38 packages |
| D18 laboratory inventory | Pass | Five requested kinds are authored: circuit, sensor calibration, sampling, filtering and PID control |
| D18 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers are stored with units and explanations; subject-matter sign-off remains open |
| D18 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and laboratory boundaries are present; naturalness review remains open |
| Lesson/data unit tests | Pass | 4 files, 9 tests: preferences, search, content registry/validator and fake-IndexedDB backup fixture |
| Curriculum/graph/schema validators | Pass | 24 departments, 96 levels, 264 blueprint modules/chapters/lessons; graph 24 nodes/41 edges; schema 24 definitions/8 record types |
| Production lesson rendering | Pass | Playwright verifies bilingual lesson, KaTeX output and animation controls |
| Truthful dashboard state | Pass | Playwright verifies empty dashboard state without invented activity |
| Network-disabled behavior | Pass | Production preview: cached reference lesson reloads with `context.setOffline(true)` |
| Offline package UI | Pass | Playwright exercises an authored package download and removal with service workers blocked; package-version updates, quota checks and partial-cache cleanup are covered in the implementation |
| Backup/recovery UI | Pass | Playwright exercises browser JSON export/import and verifies restored completion on the dashboard; unit tests cover validation and v1→v2 migration |

## Performance decisions

- The initial shell imports only `curriculum/summary.json`.
- The full 21,000-line manifest is loaded dynamically for department detail routes.
- No external fonts, CDN scripts, map tiles or heavy 3D dependencies are included.
- The landing environment is procedural SVG/CSS, not a continuously running Canvas/WebGL simulation.

## Known limitations

- The current PWA uses a hand-authored service worker and explicit package records; device-specific quota measurement, interrupted-download testing and old-package garbage collection remain release-hardening checks.
- The full manifest chunk remains large when a department detail page is opened; the initial app and lesson/content registry are lazy-split. After D18, the authored lesson registry chunk is expected to grow beyond the D17 784.74 kB minified (172.18 kB gzip) measurement, so further lesson batches should be split or package-loaded before a production performance gate.
- KaTeX emits local font variants into the lesson chunk; this is intentionally lazy but should be measured against the target MacBook Air during a manual profiling pass.
- IndexedDB schema migration code has a v1→v2 path, a synthetic v1 fixture, backup-before-import behavior and future-version rejection; no older public learner-data release exists to provide a historical fixture.
- Scientific review, bilingual naturalness review and human accessibility review are still required before publication of the five reference lessons, 11 D16 lessons, 11 D17 lessons and 11 D18 lessons.
- D16 laboratory calculations are intentionally bounded UI models and are not shared scientific-model modules yet; Phase 06 should extract pure functions and add unit/limit tests before expanding to pressure, sound-refraction and bathymetry labs.
- D17 experiments are intentionally bounded UI models and are not shared scientific-model modules yet; they require pure-function unit/limit tests before being treated as reusable scientific models.
- D18 laboratories are intentionally bounded UI models and are not shared scientific-model modules yet; they require pure-function unit/limit tests before being treated as reusable scientific models.
- Browser tests required a locally installed Playwright Chromium binary and an elevated localhost bind in this environment.
- No visual regression snapshot suite or automated axe audit is included yet.

## Required next validation

Before release, human-review the five reference packages plus the D16, D17 and D18 batches, map source passages to claims, perform the target MacBook Air quota/interrupted-download audit and complete the accessibility review. Only then should another department authoring batch begin.

