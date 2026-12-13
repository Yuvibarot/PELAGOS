# PELAGOS — Validation Record

**Snapshot:** 2026-12-13
**Phase:** Phase 05 — D02 Marine Geology & Geophysics authoring batch

## Checks run

| Check | Result | Notes |
|---|---|---|
| Curriculum/graph/schema validators | Pass | Phase 01 validators remain clean after runtime integration |
| Type checking | Pass | `npm run typecheck` |
| Linting | Pass | `npm run lint` |
| Unit tests | Pass | 4 files, 9 tests: preferences, search, 59-record content validation with D01/D02/D16/D17/D18 visual/laboratory inventory, and learner-data migration/backup fixtures |
| Production build | Pass with expected lazy-chunk warning | Initial JS output 367.97 kB / 109.01 kB gzip; full manifest is isolated in a lazy 535.04 kB catalogue chunk; authored registry is 1,587.77 kB / 294.68 kB gzip |
| Playwright shell tests | Pass | 17 tests: shell, hierarchy, reference lesson, D01 dataset and ocean visuals, D02 geological visuals and terrain provenance, D16 laboratories, D17 experiments, D18 circuit/calibration/sampling/filtering/PID laboratories, dashboard, network-disabled reload, package controls and browser backup round-trip |
| Responsive behavior | Pass | Playwright mobile viewport check at 390×844; CSS breakpoints cover narrow, tablet and desktop layouts |
| Reduced motion | Implemented | CSS responds to `prefers-reduced-motion` and locally selected `data-motion="reduced"`; manual browser audit remains queued |
| Scientific claim review | Queued | D01, D02, D16, D17 and D18 source candidates are checked and recorded; human equation, numerical-example, marine-application, safety-boundary and bilingual review is still required |
| Runtime content validation | Pass | Ajv 2020-12 validates all 59 authored lesson JSON records; malformed fixture is rejected |
| D16 raw schema validation | Pass | Direct Ajv validation of all 11 generated D16 JSON packages returns zero failures |
| D16 laboratory inventory | Pass | Eight requested kinds are authored: vector addition, coordinate transform, trigonometry, differentiation, integration, probability distribution, regression and measurement uncertainty |
| D16 numerical examples | Automated checks pass; human review queued | Registry and browser checks verify deterministic default lab outputs; all worked examples and assessment answers still require subject-matter sign-off |
| D16 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and laboratory outputs are present; naturalness and terminology review remains open |
| D17 raw schema validation | Pass | Direct Ajv validation of all 11 generated D17 JSON packages returns zero failures |
| D17 experiment inventory | Pass | Seven requested kinds are authored: hydrostatic pressure, buoyancy, fluid flow, drag, waves, refraction and rotational motion |
| D17 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers are stored with units and explanations; subject-matter sign-off remains open |
| D17 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and experiment boundaries are present; naturalness review remains open |
| D18 raw schema validation | Pass | Direct Ajv validation of all 11 generated D18 JSON packages returns zero failures and no duplicate IDs across 59 packages |
| D18 laboratory inventory | Pass | Five requested kinds are authored: circuit, sensor calibration, sampling, filtering and PID control |
| D18 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers are stored with units and explanations; subject-matter sign-off remains open |
| D18 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and laboratory boundaries are present; naturalness review remains open |
| D01 raw schema validation | Pass | Direct Ajv validation of all 11 D01 JSON packages returns zero failures and no duplicate IDs across 59 packages |
| D01 visual inventory | Pass | Ocean cross-section, depth-pressure/temperature/salinity profile, wave/tide, circulation-map and ocean-process SVG visual types are represented with static fallbacks and accessible descriptions |
| D01 dataset provenance | Pass with human review queued | Four-row observed WOD sample is bundled at `content/data/D01-WOD-program-sample.csv` with local provenance metadata and the official NCEI sample-output URL; it is labelled as an extract, not a climatology |
| D01 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers contain units and bounded ocean applications; subject-matter sign-off remains open |
| D01 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, regional case studies and visual descriptions are present; naturalness review remains open |
| D02 raw schema validation | Pass | Direct Ajv validation of all 11 D02 JSON packages returns zero failures and no duplicate IDs across 59 packages |
| D02 visual inventory | Pass | Geological cross-section, sediment deposition, trench formation, plate tectonics, synthetic seabed terrain and geophysical-survey SVG visual types are represented with static fallbacks and accessible descriptions |
| D02 terrain provenance | Pass with human review queued | Nine-cell terrain CSV is explicitly labelled illustrative, carries GEBCO context without claiming GEBCO values, and exposes source, scale, datum and vertical-perspective limitations |
| D02 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers contain units and bounded geology/geophysics applications; subject-matter sign-off remains open |
| D02 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, regional cases and visual descriptions are present; naturalness review remains open |
| Lesson/data unit tests | Pass | 4 files, 9 tests: preferences, search, content registry/validator and fake-IndexedDB backup fixture |
| Curriculum/graph/schema validators | Pass | 24 departments, 96 levels, 264 blueprint modules/chapters/lessons; graph 24 nodes/41 edges; schema 26 definitions/8 record types |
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
- The full manifest chunk remains large when a department detail page is opened; the initial app and lesson/content registry are lazy-split. The authored lesson registry is now 1,587.77 kB minified (294.68 kB gzip), so further lesson batches should be split or package-loaded before a production performance gate.
- KaTeX emits local font variants into the lesson chunk; this is intentionally lazy but should be measured against the target MacBook Air during a manual profiling pass.
- IndexedDB schema migration code has a v1→v2 path, a synthetic v1 fixture, backup-before-import behavior and future-version rejection; no older public learner-data release exists to provide a historical fixture.
- Scientific review, bilingual naturalness review and human accessibility review are still required before publication of the five reference lessons, 11 D01 lessons, 11 D02 lessons, 11 D16 lessons, 11 D17 lessons and 11 D18 lessons.
- D16 laboratory calculations are intentionally bounded UI models and are not shared scientific-model modules yet; Phase 06 should extract pure functions and add unit/limit tests before expanding to pressure, sound-refraction and bathymetry labs.
- D17 experiments are intentionally bounded UI models and are not shared scientific-model modules yet; they require pure-function unit/limit tests before being treated as reusable scientific models.
- D18 laboratories are intentionally bounded UI models and are not shared scientific-model modules yet; they require pure-function unit/limit tests before being treated as reusable scientific models.
- D01 ocean visuals are intentionally bounded explanatory SVG models and are not forecasts, operational circulation products, certified bathymetry, navigation aids or tsunami-warning tools; they require scientific and accessibility review.
- The D01 WOD asset is a four-row observed sample extract from the official program output, not a climatology, quality-controlled research product or representative basin-average dataset.
- D02 geological visuals are intentionally bounded SVG/state models; the terrain example is synthetic and not a GEBCO extract, certified bathymetry, geohazard forecast or mineral-resource estimate. Geophysical anomalies and mining-environment statements require human review for non-uniqueness and current status.
- Browser tests required a locally installed Playwright Chromium binary and an elevated localhost bind in this environment.
- No visual regression snapshot suite or automated axe audit is included yet.

## Required next validation

Before release, human-review the five reference packages plus the D01, D02, D16, D17 and D18 batches, map source passages to claims, review the D01 WOD transcription, D02 terrain provenance, regional case studies and visual descriptions, perform the target MacBook Air quota/interrupted-download audit and complete the accessibility review. Only then should another department authoring batch begin.

