# PELAGOS — Validation Record

**Snapshot:** 2026-12-13
**Phase:** Phase 08 — D08 Marine Robotics & Autonomous Systems authoring batch

## Checks run

| Check | Result | Notes |
|---|---|---|
| Curriculum/graph/schema validators | Pass | Phase 01 validators remain clean after runtime integration |
| Type checking | Pass | `npm run typecheck` |
| Linting | Pass | `npm run lint` |
| Unit tests | Pass | 4 files, 20 tests: preferences, search, 122-lesson plus D03/D04/D05/D06/D07/D08 project validation, D04/D05/D06/D07/D08 numerical/localization/source checks, and learner-data migration/backup fixtures |
| Production build | Pass with expected lazy-chunk warning | `npm run build` succeeds; initial JS output 367.97 kB / 109.02 kB gzip, full manifest lazy chunk 535.04 kB / 22.85 kB gzip, authored registry 3,265.07 kB / 516.35 kB gzip, lesson chunk 443.80 kB / 120.48 kB gzip |
| Playwright shell tests | Pass | 23 tests: shell, hierarchy, reference lesson, D01 dataset and ocean visuals, D02 geological visuals and terrain provenance, D03 hydrographic visuals/laboratories/synthetic provenance, D04 GIS visuals/laboratory, D05 satellite visuals/laboratories/synthetic provenance, D06 acoustic visuals/laboratories/synthetic provenance, D07 navigation visuals/laboratories/synthetic provenance, D08 robotics visuals/laboratories/synthetic provenance, D16 laboratories, D17 experiments, D18 circuit/calibration/sampling/filtering/PID laboratories, dashboard, network-disabled reload, package controls and browser backup round-trip |
| Responsive behavior | Pass | Playwright mobile viewport check at 390×844; CSS breakpoints cover narrow, tablet and desktop layouts |
| Reduced motion | Implemented | CSS responds to `prefers-reduced-motion` and locally selected `data-motion="reduced"`; manual browser audit remains queued |
| Scientific claim review | Queued | D01, D02, D03, D04, D05, D06, D07, D08, D16, D17 and D18 source candidates are checked and recorded; human equation, numerical-example, robotics-systems, marine-application, safety-boundary and bilingual review is still required |
| Runtime content validation | Pass | Ajv 2020-12 validates all 122 authored lesson JSON records; malformed fixture is rejected |
| D16 raw schema validation | Pass | Direct Ajv validation of all 11 generated D16 JSON packages returns zero failures |
| D16 laboratory inventory | Pass | Eight requested kinds are authored: vector addition, coordinate transform, trigonometry, differentiation, integration, probability distribution, regression and measurement uncertainty |
| D16 numerical examples | Automated checks pass; human review queued | Registry and browser checks verify deterministic default lab outputs; all worked examples and assessment answers still require subject-matter sign-off |
| D16 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and laboratory outputs are present; naturalness and terminology review remains open |
| D17 raw schema validation | Pass | Direct Ajv validation of all 11 generated D17 JSON packages returns zero failures |
| D17 experiment inventory | Pass | Seven requested kinds are authored: hydrostatic pressure, buoyancy, fluid flow, drag, waves, refraction and rotational motion |
| D17 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers are stored with units and explanations; subject-matter sign-off remains open |
| D17 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and experiment boundaries are present; naturalness review remains open |
| D18 raw schema validation | Pass | Direct Ajv validation of all 11 generated D18 JSON packages returns zero failures and no duplicate IDs across 122 lesson packages |
| D18 laboratory inventory | Pass | Five requested kinds are authored: circuit, sensor calibration, sampling, filtering and PID control |
| D18 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers are stored with units and explanations; subject-matter sign-off remains open |
| D18 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments and laboratory boundaries are present; naturalness review remains open |
| D01 raw schema validation | Pass | Direct Ajv validation of all 11 D01 JSON packages returns zero failures and no duplicate IDs across 122 lesson packages |
| D01 visual inventory | Pass | Ocean cross-section, depth-pressure/temperature/salinity profile, wave/tide, circulation-map and ocean-process SVG visual types are represented with static fallbacks and accessible descriptions |
| D01 dataset provenance | Pass with human review queued | Four-row observed WOD sample is bundled at `content/data/D01-WOD-program-sample.csv` with local provenance metadata and the official NCEI sample-output URL; it is labelled as an extract, not a climatology |
| D01 numerical examples | Automated structure pass; human review queued | Worked examples and assessment answers contain units and bounded ocean applications; subject-matter sign-off remains open |
| D01 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, regional case studies and visual descriptions are present; naturalness review remains open |
| D02 raw schema validation | Pass | Direct Ajv validation of all 11 D02 JSON packages returns zero failures and no duplicate IDs across 122 lesson packages |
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
| D07 raw schema validation | Pass | Direct Ajv validation of the 10 new D07 packages plus preserved M01 returns zero failures and no duplicate IDs across 122 lesson packages; the navigation portfolio also passes the practical-project schema |
| D07 visual inventory | Pass | Navigation-fusion, reference-frames, GNSS-constellation, dead-reckoning, INS-drift, acoustic-triangulation, uncertainty and sensor-fusion SVG visual types are represented with static fallbacks and explicit non-operational descriptions |
| D07 laboratory inventory | Pass | Seven requested kinds are authored: GNSS positioning, dead reckoning, INS drift, DVL correction, acoustic triangulation, USBL/LBL geometry and scalar sensor fusion |
| D07 dataset and capstone provenance | Pass with human review queued | Six-row CSV is explicitly synthetic, carries local frames/units/quality-state labels and no live endpoint; the simulated underwater-navigation portfolio is schema-validated with an educational non-operational boundary |
| D07 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 150 m frame displacement, 4.5 m dead-reckoning bias, 3 m GNSS geometry proxy, 120 m dead-reckoning track, 57.5 m two-range ordinate, 2.69 m uncertainty proxy, 102.59-unit inverse-variance fusion, 144 m DVL-corrected distance and 3.61 m acoustic range residual against stored formulas and assessment answers |
| D07 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, laboratories, vehicle examples, source boundaries and capstone deliverables are present; naturalness review remains open |
| D08 raw schema validation | Pass | Direct Ajv validation of all 11 generated D08 JSON packages returns zero failures and no duplicate IDs across 122 lesson packages; the robotics mission-analysis portfolio also passes the practical-project schema |
| D08 visual inventory | Pass | Seven procedural robotics SVG visual types cover vehicle families, architecture, payloads, mission planning, autonomy loops, ROS 2 graphs and reliability, with static fallbacks and explicit non-training boundaries |
| D08 laboratory inventory | Pass | Four requested kinds are authored: qualitative equipment comparison, vehicle component explorer, educational AUV mission planner and educational ROV movement simulator |
| D08 dataset and capstone provenance | Pass with human review queued | Five-row CSV is explicitly synthetic, carries local units/quality labels and no live endpoint; the mission-analysis portfolio is schema-validated with an educational non-operational boundary |
| D08 numerical examples | Arithmetic and unit spot-check pass; human review queued | Checked 800 s travel time, 100.55 N buoyancy proxy, 500 Wh energy, 497.7 Mbit/s data-rate proxy, 1 s acoustic-path delay, 93.3 Wh route budget, 5 m error magnitude, 8 s closing-time proxy, 0.05 s message period, 0.607 reliability proxy and 8 segment count against stored formulas and assessment answers |
| D08 bilingual parity | Automated structure pass; human review queued | English/Hinglish fields, objectives, equations, examples, assessments, laboratories, vehicle examples, source boundaries and capstone deliverables are present; naturalness review remains open |
| Lesson/data unit tests | Pass | 4 files, 20 tests: preferences, search, content registry/validator including D03/D04/D05/D06/D07/D08 project validation, numerical/source checks and fake-IndexedDB backup fixture |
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
- The full manifest chunk remains large when a department detail page is opened; the initial app and lesson/content registry are lazy-split. The authored lesson registry is now 3,265.07 kB minified (516.35 kB gzip), so further lesson batches should be split or package-loaded before a production performance gate.
- KaTeX emits local font variants into the lesson chunk; this is intentionally lazy but should be measured against the target MacBook Air during a manual profiling pass.
- IndexedDB schema migration code has a v1→v2 path, a synthetic v1 fixture, backup-before-import behavior and future-version rejection; no older public learner-data release exists to provide a historical fixture.
- Scientific review, bilingual naturalness review and human accessibility review are still required before publication of the five reference lessons, 11 D01 lessons, 11 D02 lessons, 11 D03 lessons, 11 D04 lessons, 11 D05 lessons, 11 D06 lessons, 11 D07 lessons, 11 D08 lessons, 11 D16 lessons, 11 D17 lessons and 11 D18 lessons.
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
- Browser tests required a locally installed Playwright Chromium binary and an elevated localhost bind in this environment.
- No visual regression snapshot suite or automated axe audit is included yet.

## Required next validation

Before release, human-review the five reference packages plus the D01, D02, D03, D04, D05, D06, D07, D08, D16, D17 and D18 batches, map source passages to claims, review the D01 WOD transcription, D02 terrain provenance, D03 standards/datum wording and synthetic sounding provenance, D04 CRS/format/spatial-analysis wording and mixed GeoJSON provenance, D05 mission/product status and retrieval boundaries plus synthetic CSV provenance, D06 acoustic equations/reference levels, propagation and synthetic echo provenance, D07 frames/GNSS/RTK/INS/DVL/acoustic/Kalman/SLAM wording and synthetic navigation provenance, D08 vehicle taxonomy/architecture/payloads/ROS 2/autonomy/reliability wording and synthetic AUV provenance, perform the target MacBook Air quota/interrupted-download audit and complete the accessibility review. Only then should another department authoring batch begin.

