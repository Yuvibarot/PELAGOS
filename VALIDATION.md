# PELAGOS — Validation Record

**Snapshot:** 2026-12-17
**Phase:** Phase 30 — Comprehensive production readiness audit

## Illustration coverage and content preservation · 2026-12-17

| Check | Result |
|---|---|
| Inventory | The lesson registry matches all 221 new visual entries and their notes. The previous 43 process diagrams make 264 lesson visuals in total. |
| Content | SHA-256 lists for all 315 files under `content/` and `curriculum/` matched the snapshot taken immediately before this pass. Compared 902 original SVG text entries across 221 records to the new wrapping notes. All matched in order. |
| Type checks, lint and unit tests | `npm run typecheck` and `npm run lint` passed. `npm test` passed 50 tests across 7 files. The scene test checks seven combinations of phase and adjustment per scene, finite SVG markup, marker bounds and response to changes. |
| Browser checks | `npm run test:e2e -- --workers=3 --retries=0 --reporter=dot` passed 57 of 57 Chromium tests. The lesson layout sweep covers all 264 lessons at 360 × 850 and 1440 × 850 in Abyss and Reading. The 221 new scenes passed 884 combinations of palette, geometry, accessible labels, pin and legend selection, adjustment endpoints, workflow stages where applicable, reset, stepping, restart, playback and pause. |
| Touch and motion | Supplementary Chromium emulation at 360 × 812 with touch and reduced motion tested the second focus pin, available step control and page width for all 221 scenes in both palettes. All 442 combinations passed. This was a local check outside the permanent suite. |
| Offline | Downloaded D01, disabled networking, opened and reloaded the seawater profile in a new tab, focused the probe, moved the slider by keyboard and reset it. The separate offline gallery also loaded all 221 records at phone and desktop widths. |
| Builds and repeatability | The root production build and a separate `VITE_BASE_PATH=/PELAGOS/` build passed. The latter emitted 391.59 kB for the lesson route script (109.04 kB gzip). `npm run check:generated` matched 281 files. |
| Review | `npm run audit:production` returned `PASS_WITH_REVIEW`, 0 errors and 11 warnings. These checks cover UI behavior and structural integrity. Physical phones, assistive technology, source review and independent model validation remain open. |

Earlier dated entries describe the builds at those checkpoints.

## 2026-12-16 · Local visual and reliability checks

| Check | Result |
|---|---|
| TypeScript, ESLint, Vitest | Typecheck and lint exited 0. All 48 tests in 6 files passed. |
| Inventory | 24 departments, 96 levels, 264 modules, 264 chapters and 264 lessons. Dependency graph has 24 nodes and 41 edges. Graph, curriculum, schema and assessment validators returned no errors. |
| Repeatability | `npm run check:generated` compared 281 files with zero mismatches. `npm audit --omit=dev` reported zero known vulnerabilities at check time. |
| Production | `npm run audit:production` returned `PASS_WITH_REVIEW` with 0 errors and 11 warnings. All 303 block expressions parsed. Equation semantics require separate review. |
| Browser regression | `npm run test:e2e -- --workers=3 --retries=0 --reporter=dot` passed 57/57 Chromium tests. The production build ran as part of the suite. |
| Reader | `e2e/lesson-layout.spec.ts` checks both themes at 360 and 1440 px for all 264 initial diagrams and document widths. No SVG fallback, out-of-frame text beyond the 3 px tolerance, math error or page exception. This samples the initial frame, without verifying every moving label. |
| Solid colour checks | Compared seven foreground tokens against three surfaces and action text against cyan in each theme using relative luminance. The minimum of 22 pairs was 6.03∶1 in Abyss and 5.64∶1 in Reading. This excludes alpha blending and artwork. |
| Site | Loaded 26 representative URLs at 320, 390, 768, 1024, 1200 and 1440 px in both themes. The follow-up sweep found no page overflow or unintended offscreen controls in the inspected set. Checked 820 px interactions in the suite. |
| Offline | A separate `VITE_BASE_PATH=/PELAGOS/` build loaded all three scene images, both icon PNGs, 24 department covers, bundled fonts and a previously unvisited downloaded D01 lesson after a fresh offline navigation and reload. Network disabled in Playwright. |
| Updates | Tested two local builds under one scope and a simulated worker revision. The new worker waited for the previous tab to close. Immediate reopen could retain the old build. After a short delay the old shell was removed and an unrelated cache, bookmark and saved note survived. Verified the new dismissible notice. |
| Evidence | HTTP checks and scientific caveats are recorded in [SOURCES.md](SOURCES.md) and [REVIEW_QUEUE.md](REVIEW_QUEUE.md). Chromium emulation cannot establish physical Mac, tablet or phone performance, assistive technology compatibility or deployment readiness. |

The following sections preserve earlier runs.

## Phase 30 results

| Check | Result | Actual result / limitation |
|---|---|---|
| Production audit | PASS_WITH_REVIEW | `npm run audit:production`; zero structural errors; warnings remain for live citations, model extraction and manual accessibility/device review |
| Curriculum coverage | Pass | 24 departments, 96 levels, 264 manifest lessons; 264 authored lessons found and covered |
| Content integrity | Pass | Ajv schema validation: 264/264 lessons; 24 practical projects; duplicate animation/media/assessment/flashcard IDs rejected |
| Assessment inventory | Pass | 550 lesson questions, 264 chapter tests, 24 department examinations, 24 capstones; assessment integration audit clean |
| Visual/laboratory inventory | Pass with review | 264 animation instances; 126 laboratories across 90 kinds; all have static/model-boundary fields, but only inline UI models exist and `pureSimulationFixtures=0` |
| References/assets | Pass with review | 856 references pass local URL/DOI syntax; local dataset assets exist; live reachability and licence compatibility are not asserted offline |
| Routes/notebook | Pass | 27 declared routes audited; `/notes` repaired; notes/bookmarks browser persistence covered |
| Bundle/PWA | Pass with warning | Department chunks are split and excluded from initial lesson preload; remaining 535 kB manifest and 414 kB lesson renderer exceed Vite’s 500 kB advisory |
| GitHub Pages build | Pass | `VITE_BASE_PATH=/PELAGOS/ npm run build`; base assets, `dist/404.html`, versioned service worker and relative manifest verified |
| Accessibility/browser | Automated partial pass | Reduced-motion, accessible animation controls, static alternative presence, keyboard focus and mobile navigation pass Playwright; manual contrast, screen-reader and real-device review remains open |
| Offline acceptance | Pass in Chromium | Existing network-disabled lesson, offline packages, service-worker shell and local backup flows pass Playwright; fresh-install offline behavior needs a deployed-origin test |
| Scientific validation | Not release-complete | Numeric structure and deterministic UI checks pass; independent subject-matter verification of formulas, examples and all simulation models remains required |

## Checks run

## Phase 29 results

| Check | Result | Notes |
|---|---|---|
| Assessment integration audit | Pass | `node scripts/validate-assessment-integration.mjs`: 24 departments, 264 lessons, 550 questions, 264 chapter tests, 24 department examinations, 24 capstones; no missing capstones, duplicate question IDs or lesson content gaps |
| Assessment catalog integration test | Pass | Registry test confirms lesson questions, flashcards and practice examples connect to derived tests and capstones |
| IndexedDB v3 migration | Pass | Vitest learner repository tests confirm v1 migration creates `examAttempts`, preserves progress and validates new attempt records |
| Local study assistant | Pass by implementation/typecheck | Bundled lesson/glossary/reference retrieval is local-only; provider adapter is disabled by default and retains offline fallback; human privacy review remains queued |
| Spaced repetition and recommendations | Pass by implementation/test path | Recall-quality buttons persist interval/ease/due-date fields; dashboard/planner recommendations use actual local evidence and explicit empty states |

| Check | Result | Notes |
|---|---|---|
| Curriculum/graph/schema validators | Pass | Phase 01 validators remain clean after runtime integration |
| Type checking | Pass | `npm run typecheck` |
| Linting | Pass | `npm run lint` |
| Unit tests | Pass | `npm test -- --run`: 4 files, 41 tests passed |
| Production build | Pass with expected lazy-chunk warning | `npm run build` succeeds; Vite reports the existing registry import and >500 kB lesson/registry chunks; D24 route is emitted as a 76.35 kB JS chunk (21.92 kB gzip) |
| Playwright shell tests | Pass | `npx playwright test e2e/shell.spec.ts`: 38 tests passed, including Phase 29 assessment/assistant surfaces, prior department regression surfaces and network-disabled/offline checks |
| Responsive behavior | Pass | Playwright mobile viewport check at 390×844; CSS breakpoints cover narrow, tablet and desktop layouts |
| Reduced motion | Implemented | CSS responds to `prefers-reduced-motion` and locally selected `data-motion="reduced"`; manual browser audit remains queued |
| Scientific claim review | Queued | D01–D23 and D24 source candidates are checked and recorded; human equation, numerical-example, methods, ethics, permit-scope, biological/taxonomic, medical, regulatory-scope, imagery, engineering, mission-status, career/admission, scholarship, financial and safety-boundary review is still required |
| Runtime content validation | Pass | Ajv 2020-12 validates 264 authored lesson JSON records after D24 generation; malformed fixture is rejected |
| D16 raw schema validation | Pass | Direct Ajv validation of all 11 generated D16 JSON packages returns zero failures |
| D16 laboratory inventory | Pass | Eight requested kinds are authored: vector addition, coordinate transform, trigonometry, differentiation, integration, probability distribution, regression and measurement uncertainty |
| D16 numerical examples | Automated checks pass; human review queued | Registry and browser checks verify deterministic default lab outputs; all worked examples and assessment answers still require subject-matter sign-off |
| D16 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and laboratory outputs are present; naturalness and terminology review remains open |
| D17 raw schema validation | Pass | Direct Ajv validation of all 11 generated D17 JSON packages returns zero failures |
| D17 experiment inventory | Pass | Seven requested kinds are authored: hydrostatic pressure, buoyancy, fluid flow, drag, waves, refraction and rotational motion |
| D17 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers are stored with units and explanations; subject-matter sign-off remains open |
| D17 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and experiment boundaries are present; naturalness review remains open |
| D18 raw schema validation | Pass | Direct Ajv validation of all 11 generated D18 JSON packages returns zero failures and no duplicate IDs across 187 lesson packages |
| D18 laboratory inventory | Pass | Five requested kinds are authored: circuit, sensor calibration, sampling, filtering and PID control |
| D18 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers are stored with units and explanations; subject-matter sign-off remains open |
| D18 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and laboratory boundaries are present; naturalness review remains open |
| D01 raw schema validation | Pass | Direct Ajv validation of all 11 D01 JSON packages returns zero failures and no duplicate IDs across 187 lesson packages |
| D01 visual inventory | Pass | Ocean cross-section, depth-pressure/temperature/salinity profile, wave/tide, circulation-map and ocean-process SVG visual types are represented with static fallbacks and accessible descriptions |
| D01 dataset provenance | Pass with human review queued | Four-row observed WOD sample is bundled at `content/data/D01-WOD-program-sample.csv` with local provenance metadata and the official NCEI sample-output URL; it is labelled as an extract, not a climatology |
| D01 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers contain units and bounded ocean applications; subject-matter sign-off remains open |
| D01 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, regional case studies and visual descriptions are present; naturalness review remains open |
| D02 raw schema validation | Pass | Direct Ajv validation of all 11 D02 JSON packages returns zero failures and no duplicate IDs across 187 lesson packages |
| D02 visual inventory | Pass | Geological cross-section, sediment deposition, trench formation, plate tectonics, synthetic seabed terrain and geophysical-survey SVG visual types are represented with static fallbacks and accessible descriptions |
| D02 terrain provenance | Pass with human review queued | Nine-cell terrain CSV is explicitly labelled illustrative, carries GEBCO context without claiming GEBCO values, and exposes source, scale, datum and vertical-perspective limitations |
| D02 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers contain units and bounded geology/geophysics applications; subject-matter sign-off remains open |
| D02 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, regional cases and visual descriptions are present; naturalness review remains open |
| D03 raw schema validation | Pass | Direct Ajv validation of all 11 D03 lesson packages plus the practical-project capstone returns zero failures and no duplicate IDs across 71 content records |
| D03 visual inventory | Pass | Survey-line plan, beam coverage, tidal correction, point-cloud/grid, synthetic seabed terrain and chart-production SVG visual types are represented with static fallbacks and accessible descriptions |
| D03 laboratory inventory | Pass | Seven requested kinds are authored: survey line planning, beam coverage, tidal correction, sounding uncertainty, point-cloud cleaning, bathymetric gridding and 3D seabed visualization |
| D03 dataset and capstone provenance | Pass with human review queued | Nine-row CSV is explicitly synthetic, carries local-coordinate/sign-convention limitations, and the capstone record is schema-validated with an educational non-navigation boundary |
| D03 numerical examples | Arithmetic spot-check pass; human review queued | Checked 1800 m, 25.4 m, 3.09 km, 11 lines, 600 m, 80%, 0.46 m, 1.0 m, 13 m, 54 m apparent relief and 0.22 m RMSE against the stated teaching formulas; subject-matter sign-off remains open |
| D03 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, laboratory instructions and project deliverables are present; naturalness review remains open |
| D04 raw schema validation | Pass | Direct Ajv validation of all 11 generated D04 JSON packages returns zero failures and no duplicate IDs; the separate GIS portfolio also passes the practical-project schema |
| D04 visual inventory | Pass | GIS layer-stack, projection-distortion, terrain-analysis, spatial-overlay and map-layout SVG visual types are represented with static fallbacks and accessible descriptions |
| D04 laboratory and data provenance | Pass with human review queued | Local GIS map explorer exposes layer selection, coordinate inspection, bounded measurement, styling and simplified operations; GeoJSON contains four observed WOD points plus clearly illustrative geometries |
| D04 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 1,000 m, 6 km², 1:50,000, 55.6 km, 40 kB, 785,398 m², 1.73 m RMSE, 90%, 75 m apparent relief, 11.6 and 80% against the stored worked examples and assessment answers |
| D04 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, GIS laboratory instructions and portfolio deliverables are present; naturalness review remains open |
| D05 raw schema validation | Pass | Direct Ajv validation of all 11 generated D05 JSON packages returns zero failures and no duplicate IDs; the separate remote-sensing portfolio also passes the practical-project schema |
| D05 visual inventory | Pass | EM-spectrum, sensor-orbit, preprocessing-pipeline, radiative-transfer and validation-matrix SVG visual types are represented with static fallbacks and accessible descriptions |
| D05 laboratory inventory | Pass | Five requested kinds are authored: spectral-band explorer, resolution comparison, false-colour composite, marine time-series analysis and direct-versus-derived marine observation dashboard |
| D05 dataset and capstone provenance | Pass with human review queued | Six-row CSV is explicitly synthetic, carries local units/quality flags and no live endpoint; the six-deliverable portfolio is schema-validated with an educational non-operational boundary |
| D05 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 0.6 µm, 9× pixel-area ratio, 0.286 normalized difference, 55.6 km coverage, 84%, 1.2 unit change, 0.497 transmission, 0.18 reflectance proxy, 1.73 RMSE, 1.54 toy retrieval output and 80% workflow pass rate against stored formulas and assessment answers |
| D05 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, laboratories, mission names, source boundaries and portfolio deliverables are present; naturalness review remains open |
| D06 raw schema validation | Pass | Direct Ajv validation of all 11 generated D06 JSON packages returns zero failures and no duplicate IDs; the separate acoustics portfolio also passes the practical-project schema |
| D06 visual inventory | Pass | Acoustic waveform, sound-speed profile, pulse-echo, beam-fan and propagation SVG visual types are represented with static fallbacks and explicit simplified-geometry descriptions |
| D06 laboratory inventory | Pass | Seven requested kinds are authored: pulse-echo, beam coverage, sound refraction, frequency attenuation, side-scan shadow, sonar resolution and Doppler |
| D06 dataset and capstone provenance | Pass with human review queued | Synthetic echo CSV is explicitly author-created, carries local units/interpretation limits and no live endpoint; the acoustic portfolio is schema-validated with an educational non-operational boundary |
| D06 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 6.02 dB re 1 µPa, 29.56° refraction, 62 dB teaching loss, 600 m pulse-echo range, 57.7 m beam width, 50 dB SNR, 1.5 m range resolution, 20,080.16 Hz Doppler shift, 0.368 simplified attenuation fraction and 3 m shadow length against stored formulas and assessment answers |
| D06 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, laboratories, instrument families, source boundaries and portfolio deliverables are present; naturalness review remains open |
| D07 raw schema validation | Pass | Direct Ajv validation of the 10 new D07 packages plus preserved M01 returns zero failures and no duplicate IDs across 187 lesson packages; the navigation portfolio also passes the practical-project schema |
| D07 visual inventory | Pass | Navigation-fusion, reference-frames, GNSS-constellation, dead-reckoning, INS-drift, acoustic-triangulation, uncertainty and sensor-fusion SVG visual types are represented with static fallbacks and explicit non-operational descriptions |
| D07 laboratory inventory | Pass | Seven requested kinds are authored: GNSS positioning, dead reckoning, INS drift, DVL correction, acoustic triangulation, USBL/LBL geometry and scalar sensor fusion |
| D07 dataset and capstone provenance | Pass with human review queued | Six-row CSV is explicitly synthetic, carries local frames/units/quality-state labels and no live endpoint; the simulated underwater-navigation portfolio is schema-validated with an educational non-operational boundary |
| D07 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 150 m frame displacement, 4.5 m dead-reckoning bias, 3 m GNSS geometry proxy, 120 m dead-reckoning track, 57.5 m two-range ordinate, 2.69 m uncertainty proxy, 102.59-unit inverse-variance fusion, 144 m DVL-corrected distance and 3.61 m acoustic range residual against stored formulas and assessment answers |
| D07 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, laboratories, vehicle examples, source boundaries and capstone deliverables are present; naturalness review remains open |
| D08 raw schema validation | Pass | Direct Ajv validation of all 11 generated D08 JSON packages returns zero failures and no duplicate IDs across 187 lesson packages; the robotics mission-analysis portfolio also passes the practical-project schema |
| D08 visual inventory | Pass | Seven procedural robotics SVG visual types cover vehicle families, architecture, payloads, mission planning, autonomy loops, ROS 2 graphs and reliability, with static fallbacks and explicit non-training boundaries |
| D08 laboratory inventory | Pass | Four requested kinds are authored: qualitative equipment comparison, vehicle component explorer, educational AUV mission planner and educational ROV movement simulator |
| D08 dataset and capstone provenance | Pass with human review queued | Five-row CSV is explicitly synthetic, carries local units/quality labels and no live endpoint; the mission-analysis portfolio is schema-validated with an educational non-operational boundary |
| D08 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 800 s travel time, 100.55 N buoyancy proxy, 500 Wh energy, 497.7 Mbit/s data-rate proxy, 1 s acoustic-path delay, 93.3 Wh route budget, 5 m error magnitude, 8 s closing-time proxy, 0.05 s message period, 0.607 reliability proxy and 8 segment count against stored formulas and assessment answers |
| D08 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, laboratories, vehicle examples, source boundaries and capstone deliverables are present; naturalness review remains open |
| D09 raw schema validation | Pass | Direct Ajv validation of 10 new D09 JSON packages plus preserved M02 returns zero failures and no duplicate IDs across 187 lesson packages; the exploration portfolio also passes the practical-project schema |
| D09 visual inventory | Pass | Seven procedural submersible SVG visual types cover history/status, architecture, pressure, buoyancy, mission evidence, safety culture and observation provenance, with static fallbacks and explicit no-design/no-emergency boundaries |
| D09 laboratory inventory | Pass | Four requested kinds are authored: 3D component explorer, depth-pressure visualizer, static buoyancy demonstration and synthetic mission-observation simulator |
| D09 dataset and capstone provenance | Pass with human review queued | Five-row vehicle-status CSV is explicitly illustrative and source-scoped, with operational/historical/development labels; the exploration portfolio is schema-validated with a non-operational boundary |
| D09 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 1,005,525 Pa at 100 m, 1050 kg/m³ average density, 10,055,250 Pa at 1000 m, 122.6 N net force, 0.20 s acoustic return, 720 Wh toy load, 10 s sampling period, 1200 s logistics proxy, 60.3315 MPa at 6000 m and 8 toy training blocks against stored formulas and assessment answers |
| D09 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, laboratories, case-study labels, source boundaries and capstone deliverables are present; naturalness review remains open |
| D10 raw schema validation | Pass | Direct Ajv validation of all 11 generated D10 JSON packages returns zero failures and no duplicate IDs across 187 lesson packages |
| D10 visual inventory | Pass | Seven procedural instrument SVG visual types cover instrument families, sensor response, CTD profiling, sampling payloads, quality workflows, calibration and observatory integration with static fallbacks and accessible descriptions |
| D10 encyclopedia and laboratory inventory | Pass | Searchable local catalog covers 23 instrument/platform/quality entries; four bounded laboratories are authored for CTD profiles, ADCP current bins, sensor calibration and buoy monitoring |
| D10 dataset provenance | Pass with human review queued | CTD and buoy CSVs are explicitly synthetic, locally bundled, source-scoped to NOAA/observing context and include units, quality labels and limitations |
| D10 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 0.5 s, 2 Hz, 2.2 units, 5.03 MPa, 20 dB, 5%, 0.632 fraction, 0.04 unit, 480 bit/s, 12 observations and 0.141 unit against stored formulas and assessment answers |
| D10 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, equipment descriptions, laboratory instructions and source boundaries are present; naturalness review remains open |
| Lesson/data unit tests | Pass | 4 files, 29 tests: preferences, search, content registry/validator including D03–D20 validation, numerical/source/project checks and fake-IndexedDB backup fixture |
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
- The full manifest chunk remains large when a department detail page is opened; the initial app and lesson/content registry are lazy-split. The authored lesson registry is now 3,828.24 kB minified (576.84 kB gzip), so further lesson batches should be split or package-loaded before a production performance gate.
- KaTeX emits local font variants into the lesson chunk; this is intentionally lazy but should be measured against the target MacBook Air during a manual profiling pass.
- IndexedDB schema migration code has a v1→v2 path, a synthetic v1 fixture, backup-before-import behavior and future-version rejection; no older public learner-data release exists to provide a historical fixture.
- Scientific review, bilingual naturalness review and human accessibility review are still required before publication of the five reference lessons, 11 D01 lessons, 11 D02 lessons, 11 D03 lessons, 11 D04 lessons, 11 D05 lessons, 11 D06 lessons, 11 D07 lessons, 11 D08 lessons, 11 D09 lessons, 11 D16 lessons, 11 D17 lessons and 11 D18 lessons.
- D16 laboratory calculations are intentionally bounded UI models and are not shared scientific-model modules yet; Phase 06 should extract pure functions and add unit/limit tests before expanding to pressure, sound-refraction and bathymetry labs.
- D17 experiments are intentionally bounded UI models and are not shared scientific-model modules yet; they require pure-function unit/limit tests before being treated as reusable scientific models.
- D18 laboratories are intentionally bounded UI models and are not shared scientific-model modules yet; they require pure-function unit/limit tests before being treated as reusable scientific models.
- D01 ocean visuals are intentionally bounded explanatory SVG models and are not forecasts, operational circulation products, certified bathymetry, navigation aids or tsunami-warning tools; they require scientific and accessibility review.
- The D01 WOD asset is a four-row observed sample extract from the official program output, not a climatology, quality-controlled research product or representative basin-average dataset.
- D02 geological visuals are intentionally bounded SVG/state models; the terrain example is synthetic and not a GEBCO extract, certified bathymetry, geohazard forecast or mineral-resource estimate. Geophysical anomalies and mining-environment statements require human review for non-uniqueness and current status.
- D03 hydrographic visuals and laboratories are intentionally bounded SVG/state models; the sounding example is synthetic, chart-like outputs are not official charts or navigation aids, and IHO Category A/B education content is explanatory rather than a qualification. Datum, correction, uncertainty and standards wording requires human review.
- D04 GIS visuals and laboratory calculations are intentionally bounded SVG/state models; the local GeoJSON mixes an observed WOD extract with illustrative geometries, and no map, buffer, overlay, cable screen, MPA polygon or bathymetric cell is suitable for navigation, permitting, regulatory or engineering decisions.
- D05 satellite visuals and laboratory calculations are intentionally bounded SVG/state models; the local CSV is synthetic, the official portals are reference workflows rather than hidden integrations, and no imagery, classification, oil-like anomaly, sea-level, bathymetry, climate or monitoring output is suitable for navigation, emergency, regulatory or engineering decisions.
- D06 acoustic visuals and laboratory calculations are intentionally bounded SVG/state models; the local echo table is synthetic, propagation diagrams distinguish simplified geometry from real ocean acoustics, and no sonar output is suitable for navigation, target classification, environmental compliance or engineering decisions.
- D07 navigation visuals and laboratory calculations are intentionally bounded SVG/state models; the local multi-sensor table is synthetic, and no GNSS, INS, DVL, acoustic, fusion, uncertainty, SLAM or capstone output is suitable for operational navigation, route approval, vehicle control or safety decisions.
- D08 robotics visuals and laboratory calculations are intentionally bounded SVG/state models; the local AUV table is synthetic, and no ROV control, AUV route, energy estimate, autonomy loop, component comparison or capstone output is suitable for professional operator training, maintenance authorization, vehicle certification or safety decisions.
- D09 submersible visuals and laboratory calculations are intentionally bounded SVG/state models; the vehicle-status table is illustrative, and no pressure proxy, buoyancy result, component view, mission timeline, case-study comparison or capstone output is suitable for pressure-hull design, life-support modification, pilot training, emergency response, certification or operational decisions.
- D10 instrument visuals and laboratory calculations are intentionally bounded SVG/state models; the equipment encyclopedia is a comparative teaching catalog, the CTD/ADCP/calibration/buoy outputs are not calibrated field products, and the bundled CSVs are synthetic rather than station observations.
- D11 maritime visuals and laboratory calculations are intentionally bounded SVG/state models; vessel cases are source-scoped, the cross-section is a lightweight conceptual tour, the bridge/deck labs are arithmetic and evidence-chain exercises, and the voyage-watch CSV is synthetic rather than a vessel log or navigation record.
- Browser tests required a locally installed Playwright Chromium binary and an elevated localhost bind in this environment.
- No visual regression snapshot suite or automated axe audit is included yet.

## Phase 11 D11 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D11 raw schema validation | Pass after generator run | All 11 D11 JSON packages pass the content schema; IDs are unique and the registry now contains 187 lessons after D19. |
| D11 visual inventory | Pass after generator run | Eleven maritime animation types cover vessel families, anatomy, bridge systems, radar/AIS, motion, deck operations, labs, organisation, safety/environment, regulations and case studies. |
| D11 laboratory inventory | Pass after generator run | Four bounded kinds are authored: vessel encyclopedia, vessel cross-section, bridge navigation arithmetic and deck equipment evidence chain. |
| D11 source inventory | Pass with human review queued | IMO SOLAS/STCW/MARPOL, OceanX, Schmidt Ocean Institute, WHOI, NIOT/MoES, NOAA Ocean Exploration and NOAA marine-weather source candidates are embedded with scope and limitations. |
| D11 numerical examples | Automated checks pass; human review queued | Stored checks cover nautical-mile/knot transit, deck area, data volume, event rate, toy payout, bounded risk, force, bit rate and station-repeat counts; subject-matter sign-off remains open. |
| D11 bilingual parity | Automated structure pass; human review queued | English/Hinglish objectives, explanations, terms, equations, examples, assessments, laboratories and boundaries are present; naturalness review remains open. |
| D11 operational boundary | Pass in authored records; human review queued | The app labels visuals and laboratories as educational and unsuitable for real navigation, watchkeeping, lifting, launch/recovery, DP or regulatory decisions. |
| D11 synthetic-data provenance | Pass | `content/data/D11-synthetic-voyage-watch.csv` is locally bundled and labelled illustrative; it is not a vessel track, forecast, watch log or safety record. |

## Phase 13 D13 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D13 raw schema validation | Pass after generator run | All 11 D13 JSON packages pass the content schema; IDs are unique and the registry contains 187 lessons. |
| D13 visual inventory | Pass after generator run | Twelve ecological animation types cover ecosystems, food webs, plankton/nekton/benthos, habitats, adaptations, vents, biodiversity, species ID, eDNA, pollution, MPAs and ocean technology. |
| D13 laboratory inventory | Pass after generator run | Three bounded kinds are authored: species encyclopedia, biodiversity explorer and marine sampling/eDNA. |
| D13 source inventory | Pass with human review queued | WoRMS, OBIS/UNESCO-IOC, NOAA, USGS and NOAA-hosted image source candidates are embedded with scope and limitations. |
| D13 numerical examples | Automated checks pass; human review queued | Stored checks cover observation density, trophic transfer proxy, sample volume, habitat cover, group-mass proxy, vent contrast, Shannon index, read fraction, dilution, MPA area fraction and classifier precision. |
| D13 bilingual parity | Automated structure pass; human review queued | English/Hinglish objectives, explanations, terms, equations, examples, assessments, laboratories and boundaries are present; naturalness review remains open. |
| D13 provenance and imagery | Pass in authored records; human review queued | Synthetic biodiversity rows are locally bundled and labelled illustrative; remote NOAA/USGS image URLs retain credits and local fallbacks. |
| D13 operational/conservation boundary | Pass in authored records; human review queued | Encyclopedia, metrics, eDNA and AI visuals are labelled educational and unsuitable for field inventory, protected-species handling, permitting or conservation decisions. |

## Phase 12 D12 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D12 raw schema validation | Pass after generator run | All 11 D12 JSON packages pass the content schema; IDs are unique and the registry contains 187 lessons. |
| D12 visual inventory | Pass after generator run | Eleven subsea animation types cover infrastructure, loads, offshore wind, cable routes, positioning, inspection, ROV intervention, geotechnical evidence, environmental monitoring, integrity and trade-offs. |
| D12 laboratory inventory | Pass after generator run | Two bounded kinds are authored: route-survey scenario and infrastructure-inspection scenario. |
| D12 source inventory | Pass with human review queued | BOEM, ICPC/UNEP-WCMC, IMCA, Fugro, Acteon and NOAA source candidates are embedded with scope and limitations. |
| D12 numerical examples | Automated checks pass; human review queued | Stored checks cover corridor area, hydrostatic pressure, unit conversion, survey block area, line count, review fraction, drag, labelled sample fraction, payload rate and weighted teaching score. |
| D12 bilingual parity | Automated structure pass; human review queued | English/Hinglish objectives, explanations, terms, equations, examples, assessments, laboratories and boundaries are present; naturalness review remains open. |
| D12 operational boundary | Pass in authored records; human review queued | Visuals and laboratories are labelled educational and unsuitable for installation, navigation, construction, ROV operation, integrity, repair, permitting or emergency decisions. |
| D12 synthetic-data provenance | Pass | `content/data/D12-synthetic-route-inspection.csv` is locally bundled and labelled illustrative; it is not an asset, contractor, client, route or field record. |

## Phase 14 D19 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D19 raw schema validation | Pass after generator run | All 11 D19 JSON packages pass the content schema; IDs are unique and the registry contains 187 lessons. |
| D19 visual inventory | Pass after generator run | Eleven safety visuals cover water confidence, pressure/physiology, equipment identification, hazard barriers, team communication, medical fitness, human factors, training pathways, expedition ethics and career readiness. |
| D19 laboratory inventory | Pass after generator run | Three bounded kinds are authored: constant-density pressure, static buoyancy and role-based diving readiness conversation. |
| D19 source inventory | Pass with human review queued | NOAA, AAUS, OSHA, OPITO, DAN, IMCA, IMO, CDC, USCG and recreational-agency source candidates are embedded with scope and limitations. |
| D19 numerical examples | Automated checks pass; human review queued | Stored checks cover teaching completeness, pressure, preparation time, illustrative risk ranking, documentation completeness, idealized gas volume, barrier verification, workload, pathway scope coverage, evidence coverage and expected impact. |
| D19 bilingual parity | Automated structure pass; human review queued | English/Hinglish objectives, explanations, terms, equations, examples, assessments, laboratories and boundaries are present; naturalness review remains open. |
| D19 safety boundary | Pass in authored records; human review queued | Packages explicitly exclude decompression schedules, unsupervised emergency procedures, medical clearance, pressure-hull guidance, certification and dive authorization. |

## Phase 16 D14 validation inventory

| D14 raw schema validation | Pass | Direct Ajv validation of all 11 generated D14 JSON packages returns zero failures; runtime registry contains 209 lessons. |
| D14 prerequisite and ID audit | Pass | D14 IDs are unique, each non-initial lesson points to the preceding lesson, and curriculum/dependency validators report no errors or cycles. |
| D14 level inventory | Pass | Four levels are represented: Foundation (M01–M03), Intermediate (M04–M06), Marine Specialization (M07–M09) and Advanced Optional (M10–M11). |
| D14 visual inventory | Pass | Eleven AI workflow types cover scientific boundary, data/labels, responsibility, supervised learning, computer vision, time series, representation, domain shift, edge inference, physics-informed learning and reproducible research. |
| D14 laboratory inventory | Pass | Six bounded kinds are authored: classification, object detection, image enhancement, anomaly detection, model evaluation and educational path planning. |
| D14 source inventory | Pass with human review queued | scikit-learn leakage/CV/metrics, PyTorch basics, OBIS policy/manual and NOAA data-management references are embedded with scope and limitations. |
| D14 dataset/license audit | Pass with human review queued | The bundled CSV is labeled illustrative/synthetic in content, UI documentation and `content/data/D14-DATASET-LICENSES.md`; no external marine imagery or sonar data is bundled. |
| D14 examples/notebook | Pass | Six Python scripts compile and the notebook parses as JSON; examples are CPU-oriented and state no deployment/autonomy claim. |
| D14 numerical/bilingual checks | Pass automated; human review queued | Eleven stored answers, English/Hinglish sections, objectives, terms, assessments and boundaries are present; scientific and naturalness sign-off remains open. |
| D14 browser surface | Pass | Targeted Playwright test passed for visuals, labs, leakage wording, metrics and no-autonomy boundary. |

Known limitation: the production build still reports the existing large authored-registry and lesson chunks; this phase preserves the current architecture and does not silently claim a bundle-size redesign. Full browser-suite rerun remains optional after the targeted D21 pass.

## Phase 17 D15 validation inventory

| D15 raw schema validation | Pass | Direct Ajv validation of all 11 generated D15 JSON packages returns zero failures; runtime registry contains 220 lessons. |
| D15 prerequisite and ID audit | Pass | D15 IDs are unique, each non-initial lesson points to the preceding D15 lesson, and curriculum/dependency validators report no errors or cycles. |
| D15 level inventory | Pass | Four levels are represented: Foundation (M01–M03), Intermediate (M04–M06), Marine Data Science (M07–M09) and Advanced Optional (M10–M11). |
| D15 visual inventory | Pass | Eleven data-workflow visuals use existing semantic SVG primitives for reproducible workflow, cleaning lineage, scientific formats, statistics, time series, spatial grids, multidimensional profiles, uncertainty and role handoffs. |
| D15 laboratory inventory | Pass | Six bounded kinds are authored: filtering, visualization, interpolation, time-series analysis, bathymetry and measurement uncertainty. |
| D15 source inventory | Pass with human review queued | NOAA WOD, GEBCO, OBIS, Copernicus Marine, Argo, CF, xarray, GeoPandas and NetCDF official/technical records are embedded with scope and limitations. |
| D15 dataset/license/checksum audit | Pass with human review queued | Two small CC BY 4.0 synthetic files and the existing four-row NOAA WOD teaching extract are locally documented with source status, limitations and SHA-256 values; no large external archive is bundled. |
| D15 examples/notebook | Pass | Six Python scripts compile and run with local inputs; the notebook parses as JSON and uses no network or paid GPU service. |
| D15 numerical/bilingual checks | Pass automated; human review queued | Eleven stored answers, formulas, units, English/Hinglish sections, objectives, terms, assessments, data statuses and boundaries are present; scientific and naturalness sign-off remains open. |
| D15 browser surface | Pass | Targeted Playwright test passed for the lesson visual, filtering, interpolation and uncertainty laboratories; full browser suite remains optional. |

## Phase 15 D20 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D20 raw schema validation | Pass after generator run | All 11 D20 JSON packages pass the content schema; IDs are unique and the post-D14 registry contains 209 lessons. |
| D20 visual inventory | Pass after generator run | Eleven research-methods animation types cover questions, observation, field evidence, study design, sampling/metadata, team handoffs, bias/uncertainty, reproducibility, communication, proposal synthesis and open/ethical science. |
| D20 laboratory inventory | Pass after generator run | Four bounded kinds are authored: scientific glossary, paper-reading workspace, experiment planning and educational expedition planning. |
| D20 source inventory | Pass with human review queued | UNESCO, NIH, NOAA NCEI, IOOS, Ocean Best Practices, ICMJE, NOAA Fisheries and OBIS candidates are embedded with scope and limitations. |
| D20 observed-data provenance | Pass with human review queued | `DATA-D20-WOD-TEACHING-EXTRACT` uses a four-row local extract from the official NOAA WOD sample output, declares observed status, units, source URL and limitations, and is not presented as a climatology, trend or forecast. |
| D20 templates and portfolio | Pass | The practical portfolio contains eight deliverables covering a question map, paper matrix, WOD analysis, study design, educational planner, four reporting templates, bilingual report/presentation and reproducibility note; the record passes the practical-project schema. |
| D20 numerical examples | Automated checks pass; human review queued | Stored checks cover contrasts, observation rate, log completeness, design cells, sampling counts, planning time, bias proxy, reproducibility fraction, communication evidence, literature synthesis and open-record fraction. |
| D20 bilingual parity | Automated structure pass; human review queued | English/Hinglish objectives, explanations, terms, equations, examples, assessments, laboratory instructions and boundaries are present; naturalness review remains open. |
| D20 operational and ethics boundary | Pass in authored records; human review queued | Lessons and tools state that educational plans do not approve studies, grant permits, determine paper correctness, create routes, set weather windows or authorize maritime operations. |

## Audit results

- D15/D20 audit: 220 total lesson records after D15 integration, no duplicate IDs, no missing lesson prerequisites, 11 D15 visual records, six D15 laboratory kinds, one observed D15 dataset plus two synthetic files, and all D15 lesson references marked `checked`.
- Focused Playwright rerun after locator correction: D20 research workspace test passed.

## Required next validation

Before release, human-review all 264 authored packages across D01 through D24, including the five original reference packages. For D24, map official source passages to role, programme, scholarship, employer and financial claims; verify numerical arithmetic, date/budget language, degree compatibility, no-guarantee boundaries and laboratory limitations, and complete the natural Hinglish, keyboard/screen-reader and reduced-motion audit alongside the still-open D01–D23 gates. Perform the target MacBook Air quota/interrupted-download audit. Only after these review gates are recorded should D25 begin.

## Phase 18 D21 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D21 raw schema validation | Pass | Direct Ajv validation of all 11 generated D21 JSON packages returns zero failures; runtime registry contains 231 lessons after the final test rerun. |
| D21 prerequisite and ID audit | Pass | D21 IDs are unique, each non-initial lesson points to the preceding D21 lesson, and curriculum/dependency validators report no errors or cycles. |
| D21 level inventory | Pass | Four levels are represented: Explorer (M01–M03), Practitioner (M04–M06), Specialist (M07–M09) and Researcher (M10–M11). |
| D21 visual inventory | Pass | Eleven original astronomy SVG surfaces cover cosmic scale, radiation/spectroscopy, Solar System, orbits, stellar populations, coordinates, HR reasoning, cosmology, astronomy data, indirect inference and astrobiology. |
| D21 laboratory inventory | Pass | Six bounded local adapters cover scale conversion, spectroscopy, Solar System/orbit comparison, celestial coordinates, HR diagrams and synthetic astronomy-data/AI audit. |
| D21 source inventory | Pass with human review queued | NASA Solar System, universe, electromagnetics, instruments, spectroscopy, HR, galaxies, archive and glossary pages, IAU Resolution B1, USNO coordinate/celestial-navigation pages and ESA Gaia archive are embedded with scope and limitations. |
| D21 dataset/license audit | Pass with human review queued | Five-row `content/data/D21-astronomy-synthetic.csv` is explicitly illustrative and CC BY 4.0 locally documented; no real archive rows are bundled. SHA-256 is recorded and still needs human license/provenance review. |
| D21 examples/notebook | Pass | Six standard-library Python scripts run offline and the notebook parses as JSON; no cloud, telescope connection or paid GPU is required. |
| D21 numerical/bilingual checks | Pass automated; human review queued | Eleven stored answers, formulas, units, English/Hinglish sections, objectives, terms, assessments and evidence-status boundaries are present; astronomy sign-off remains open. |
| D21 browser surface | Pass | Targeted Playwright test covers scale, radiation, Solar System, orbit, celestial coordinates, HR, astronomy-data and astrobiology visuals/labs. |

Known limitation for D21: all astronomy claims, constants, source passages, coordinate/orbit equations, cosmology wording, object-status labels, dataset terms, bilingual phrasing, accessibility and marine/celestial-navigation boundaries remain `needs-verification` until human review. The astronomy surfaces are not ephemerides, telescope controls, discovery validators, navigation tools or operational mission planners.

## Phase 19 D22 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D22 raw schema validation | Pass | Direct Ajv validation of all 11 generated D22 JSON packages returns zero failures; runtime registry contains 242 lesson records after generation. |
| D22 prerequisite and ID audit | Pass | D22 IDs are unique, each non-initial lesson points to the preceding D22 lesson, and curriculum/dependency validators report no errors or cycles. |
| D22 level inventory | Pass | Four levels are represented: Explorer (M01–M03), Practitioner (M04–M06), Specialist (M07–M09) and Researcher (M10–M11). |
| D22 visual inventory | Pass | Eleven original aviation SVG surfaces cover aircraft history, four forces, systems, airfoils, propulsion, navigation/weather, stability/control, instruments, safety and research. |
| D22 laboratory inventory | Pass | Five bounded local adapters cover four-forces balance, airfoil/angle of attack, flight-instrument interpretation, control-surface moments and simplified flight principles. |
| D22 source inventory | Pass with human review queued | NASA aeronautics, NASA Glenn, FAA weather/ATM/ACS, ICAO safety-management and DGCA personnel/AME records are embedded with jurisdiction and limitations. |
| D22 portfolio validation | Pass | The aviation evidence portfolio validates as a practical-project record with seven deliverables and explicit non-operational boundary. |
| D22 numerical/bilingual checks | Pass automated; human review queued | Eleven stored answers, formulas, units, English/Hinglish sections, objectives, terms, assessments and professional/safety boundaries are present; aeronautical sign-off remains open. |
| D22 browser surface | Pass | Targeted D22 route coverage and the full 34-test shell suite verify aviation visual and laboratory rendering, prior department regression surfaces, responsive layout, keyboard labels and offline behavior. |

Known limitation for D22: all aeronautical claims, constants, source passages, force/airfoil/instrument equations, weather/ATM and licensing wording, bilingual phrasing, accessibility and aviation/marine boundaries remain `needs-verification` until human review. The aviation surfaces are not certified flight training, aircraft or UAV operation, airspace clearance, maintenance authorization, flight-test approval or autonomous-vehicle safety cases.

## Phase 20 D23 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D23 raw schema validation | Pass | Direct Ajv validation of all 11 generated D23 JSON packages returns zero failures; runtime registry contains 253 lesson records after generation. |
| D23 prerequisite and ID audit | Pass | D23 IDs are unique, each non-initial lesson points to the preceding D23 lesson, and curriculum/dependency validators report no errors or cycles. |
| D23 level inventory | Pass | Four levels are represented: Explorer (M01–M03), Practitioner (M04–M06), Specialist (M07–M09) and Researcher (M10–M11). |
| D23 visual inventory | Pass | Eleven original space-science SVG surfaces cover environments, orbit, launch, spacecraft systems, power/communications, attitude, navigation, payloads, planetary exploration, autonomy and mission design. |
| D23 laboratory inventory | Pass | Four bounded local adapters cover circular-orbit trends, satellite-coverage proxy, attitude-control response and planetary mission architecture. |
| D23 source inventory | Pass with human review queued | NASA, ESA, ISRO and JAXA official source records are embedded with mission-status scope and non-operational limitations. |
| D23 portfolio validation | Pass | The space evidence portfolio validates as a practical-project record with seven deliverables and explicit launch/spacecraft/crew/autonomy boundaries. |
| D23 numerical/bilingual checks | Pass automated; human review queued | Eleven stored answers, formulas, units, English/Hinglish sections, objectives, terms, assessments and mission/safety boundaries are present; space-science sign-off remains open. |
| D23 browser surface | Pass | Targeted D23 route coverage and the full 35-test shell suite verify orbit, coverage, attitude, planetary-mission and mission-design visuals/laboratories plus responsive, keyboard and offline behavior. |

Known limitation for D23: all space-science claims, mission-status dates, constants, orbital/propulsion/telemetry equations, payload/product wording, AI/autonomy language, bilingual phrasing, accessibility and space/marine boundaries remain `needs-verification` until human review. The space surfaces are not launch plans, spacecraft command interfaces, mission-operation tools, crew training, landing guidance or autonomous-vehicle safety cases.

## Phase 21 D24 validation inventory

| Validation area | Result | Notes |
|---|---|---|
| D24 raw schema validation | Pass | Direct Ajv validation of all 11 generated D24 JSON packages returns zero failures; runtime registry contains 264 lesson records after generation. |
| D24 prerequisite and ID audit | Pass | D24 IDs are unique, each non-initial lesson points to the preceding D24 lesson, and curriculum/dependency validators report no errors or cycles. |
| D24 level inventory | Pass | Four levels are represented: Explorer (M01–M03), Practitioner (M04–M06), Specialist (M07–M09) and Researcher (M10–M11). |
| D24 career inventory | Pass | Twelve requested profiles are present: hydrographic surveyor, offshore survey engineer, subsea positioning specialist, AUV operator, ROV pilot technician, oceanographic technician, marine GIS specialist, remote sensing scientist, marine robotics engineer, submersible operations specialist, marine AI engineer and marine data scientist. |
| D24 study/funding inventory | Pass with human review queued | Twelve study-programme records cover India, Germany, Japan, Canada, Europe and the UK; MEXT, DAAD, Erasmus Mundus, GATE-based and supervisor-funded routes are source-dated and explicitly non-guaranteed. |
| D24 organization inventory | Pass with human review queued | OceanX, WHOI, MBARI, Schmidt Ocean Institute, NIOT, CSIR-NIO, INCOIS, NCPOR, ISRO, Fugro, Oceaneering and Kongsberg Discovery records carry official source candidates and scope notes. |
| D24 visual/laboratory inventory | Pass | Eleven original career-planning SVG surfaces and `LAB-D24-RUNWAY` use bounded local state, static visual fallback and declared-input limits; no salary or investment-return model is included. |
| D24 portfolio validation | Pass | The D24 evidence portfolio validates as a practical-project record with seven deliverables and explicit admissions, authorization and financial boundaries. |
| D24 numerical/bilingual checks | Pass automated; human review queued | Eleven stored answers, formulas, units, English/Hinglish sections, objectives, terms, assessments and no-guarantee boundaries are present; career/admissions/financial sign-off remains open. |
| D24 browser surface | Pass | Targeted D24 route and the full 36-test shell suite verify role profiles, skill gap, study/funding, roadmaps, optional tracks, bounded finance controls and responsive/offline regression behavior. |

Known limitation for D24: all role responsibilities, physical requirements, qualification language, programme compatibility, scholarship coverage/deadlines, employer signals, source dates, cost assumptions, translations, accessibility and financial boundaries remain `needs-verification` until human review. The explorer is not admissions advice, a recruiter, a certification provider, a salary forecast, an investment tool or professional operational authorization.

