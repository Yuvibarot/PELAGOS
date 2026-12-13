# PELAGOS — Project State

**Snapshot:** 2026-12-13
**Phase:** Phase 10 — D10 Oceanographic Instruments & Sensors authoring batch
**Overall status:** `D10 instrument encyclopedia, sensor visuals/laboratories and provenance-labelled synthetic datasets implemented; scientific, bilingual and accessibility review remains queued`

## Repository baseline

- The workspace began with permanent project documents and a clean Git checkpoint.
- No pre-existing application implementation or dependency manifest existed.
- Phase 01 adds a reproducible curriculum generator, generated manifest, dependency graph, content schema, IndexedDB design and architecture/test strategy.
- Phase 02 adds the React/TypeScript/Vite runtime, visual identity, responsive shell, local search, theme/motion preferences and reusable design-system demonstration.
- The full manifest is lazy-loaded; a generated lightweight summary powers the initial shell and directory/search surfaces.
- Phase 03 adds validated schema-driven bilingual lesson packages, KaTeX equations, accessible animation playback, hierarchy routes and five complete reference lessons.
- Phase 04 adds native IndexedDB repositories, migration/versioning, progress/check persistence, dashboard/planner/recommendations, explicit offline package controls, PWA metadata/service worker and backup/recovery actions.
- The D16 batch adds 11 structured bilingual lesson packages spanning school-level revision through master's preparation, with eight local mathematics laboratories and marine applications.
- The D17 batch adds 11 structured bilingual lesson packages covering mechanics, fluid statics/dynamics, waves, thermal transport, optics, electricity, magnetism and physical-model validation, with seven local physics experiments.
- The D18 batch adds 11 structured bilingual lesson packages covering circuits, components, embedded systems, interfaces, sampling, signal processing, feedback, state-space control, fault detection, marine reliability and research-prototyping boundaries, with five local electronics/control laboratories.
- The D01 batch adds 11 structured bilingual lesson packages covering exploration history, ocean basins and depth zones, seawater properties, pressure, stratification, waves, tides, tsunamis, circulation, chemistry, carbon, climate, polar oceans, deep sea, observations, models and reproducible analysis. It adds ocean-specific SVG visuals and a provenance-labelled WOD observation extract.
- The D02 batch adds 11 structured bilingual lesson packages covering Earth structure, geological time, plate tectonics, seafloor spreading, marine landforms, sediments, turbidity currents, seismic, gravity, magnetic and sub-bottom methods, geohazards, hydrothermal vents and deep-sea mineral-resource evidence. It adds content-driven geological SVG visuals and an explicitly illustrative terrain grid.
- The D03 batch adds 11 structured bilingual lesson packages covering hydrography fundamentals, survey objectives, charts, bathymetry, geodesy, datums, tidal and sound-speed corrections, positioning, vessel motion, single-beam, multibeam, side-scan, line planning, coverage, calibration, uncertainty, QA/QC, point clouds, gridding, contours, classification, data management, GEBCO, Seabed 2030, professional case studies and a beginner-to-advanced capstone. It adds five hydrographic SVG visual types, seven bounded mapping laboratories and an explicitly synthetic sounding strip.
- The D04 batch adds 11 structured bilingual lesson packages covering GIS fundamentals, spatial thinking, vector/raster data, attributes, topology, spatial databases, CRS/projections, datum transformations, georeferencing, digitization, joins, buffers, overlays, interpolation, terrain, DEMs, 3D GIS, uncertainty, web mapping and marine spatial planning. It adds five geospatial SVG visual types, a bounded local map explorer, a mixed-provenance GeoJSON layer pack and a six-deliverable GIS portfolio capstone.
- The D05 batch adds 11 structured bilingual lesson packages covering electromagnetic radiation, spectral signatures, atmospheric and water-column effects, active/passive sensors, optical/thermal/microwave/SAR/LiDAR/altimetry, orbits, four resolution types, preprocessing, correction, classification, change detection, validation, marine products, Sentinel, Landsat, MODIS, SWOT, ISRO missions and open Earth-observation workflows. It adds five procedural satellite-observation SVG visual types, five bounded laboratories, a clearly synthetic marine-observation CSV and a six-deliverable remote-sensing portfolio capstone.
- The D06 batch adds 11 structured bilingual lesson packages covering sound waves, underwater sound speed, refraction, SOFAR, reflection/absorption/scattering, Doppler, acoustic impedance, sonar modes, beam coverage, backscatter, resolution, sonar equations, SNR, acoustic communications, environmental impacts and experiment design. It adds five procedural acoustic SVG visual types, seven bounded laboratories, a clearly synthetic echo table and an acoustic-interpretation portfolio capstone.
- The D07 batch preserves the existing M01 underwater-navigation foundation and adds 10 structured bilingual lesson packages covering frames and time, GNSS/GPS/DGNSS/RTK, INS/dead reckoning, acoustic positioning, uncertainty/geodesy, Kalman/EKF concepts, integrated navigation, SLAM/mission navigation and experiment design. It adds eight procedural navigation SVG visual types, seven bounded laboratories, a clearly synthetic multi-sensor table and a simulated underwater-navigation portfolio capstone.
- The D08 batch adds 11 structured bilingual lesson packages covering ROVs, AUVs, USVs, gliders, hybrid vehicles, architecture, buoyancy, propulsion, power, batteries, tethers, payloads, communications, telemetry, mission planning, localization, mapping, autonomy, ROS 2, simulation, reliability, careers and optional programming projects. It adds seven procedural robotics SVG visual types, four bounded laboratories, a clearly synthetic AUV mission table and a mission-analysis portfolio capstone.
- The D09 batch preserves the complete D09 M02 buoyancy reference lesson and adds 10 structured bilingual lesson packages covering exploration history, submarine/submersible/HOV classes, hydrostatic pressure, pressure-hull concepts, ballast/trim/stability, propulsion/navigation/communication, cockpit and life-support principles, observation systems, launch/recovery, safety culture, certification awareness, five dated vehicle case studies, pilot pathways and human-exploration ethics. It adds seven procedural submersible visual types, four bounded laboratories, a clearly illustrative vehicle-status table and an exploration portfolio capstone.
- The D10 batch adds 11 structured bilingual lesson packages covering instrument families, CTD and water sampling, ADCP, Argo and buoy platforms, pressure/temperature/conductivity, optical/acoustic/chemical sensors, samplers, data quality, calibration, uncertainty, biofouling, integration, experimental design and reproducibility. It adds eight procedural instrument visual types, a searchable local equipment encyclopedia with 23 instrument/quality entries, CTD/ADCP/calibration/buoy laboratories and two clearly synthetic, provenance-labelled sensor datasets.

## Phase 01 and Phase 02 completed

- 24 complete department definitions with four learning levels each.
- 264 coherent module-level lesson blueprints, explicitly marked inventory rather than authored lessons.
- Stable department, level, module, chapter and lesson IDs.
- Prerequisite concepts, study estimates, learning-objective requirements, career relevance and source-family requirements for every blueprint.
- Academic dependency graph connecting mathematics, physics, electronics, oceanography, hydrography, navigation, robotics, AI and data science.
- JSON Schema contract for lessons, formulas, visuals, simulations, assessments, flashcards, references and practical projects.
- IndexedDB stores, migration plan, export/import and data-safety requirements.
- Route map, component boundaries, offline strategy, asset organization and testing approach.
- Curriculum, graph, schema and documentation validators.
- Original PELAGOS SVG wordmark and favicon.
- Cinematic procedural ocean-to-cosmos landing scene with vessel silhouette, depth layers and orbital field.
- Responsive top navigation, mobile navigation, academic sidebar, breadcrumbs and global search dialog.
- Dark abyss mode, clean academic reading mode, reduced-motion preference and local settings persistence.
- Manifest-backed department directory, department blueprint pages and academic route states.
- Reusable scientific cards, equation cards, annotated diagrams, charts, technical tables, instrument panels, timelines and assessment interfaces.
- Design-system demonstration route at `/design-system`.
- Unit tests and Playwright shell checks for search, preferences, responsive layout and persisted theme.

## Explicitly not completed

- No lesson is published or marked `scientifically-reviewed`; all 143 authored packages are `needs-verification` with checked source candidates.
- The five reference animations are educational SVG/state models, not certified simulators or operational tools.
- One hundred and forty-three lessons now have authored packages: five reference lessons, eleven each for D01–D10, and eleven each for D16–D18. The remaining 121 curriculum manifest records are still blueprints.
- D16 lessons and laboratories are `needs-verification`; checked source candidates are recorded, but no D16 claim is scientifically approved or published.
- D17 lessons and experiments are `needs-verification`; checked source candidates are recorded, but no D17 claim is scientifically approved or published.
- D18 lessons and laboratories are `needs-verification`; checked source candidates are recorded, but no D18 claim is scientifically approved or published.
- D10 lessons, equipment encyclopedia, instrument visuals, laboratories and synthetic sensor datasets are `needs-verification`; NOAA, OOI, Argo, NOAA buoy/tide and Ocean Best Practices candidates are recorded, but no D10 claim, calibration interpretation or sensor output is scientifically approved or field-operational.
- D01 lessons, ocean visuals and the WOD observation extract are `needs-verification`; source candidates and provenance are recorded, but no D01 claim is scientifically approved or published.
- D02 lessons, geological visuals and the illustrative terrain grid are `needs-verification`; source candidates are recorded, but no D02 claim, terrain interpretation or mining-environment statement is scientifically approved or published.
- D03 lessons, hydrographic visuals, seven mapping laboratories, the synthetic sounding strip and the capstone are `needs-verification`; official IHO/NOAA/GEBCO candidates are recorded, but no D03 claim, correction, chart-like output or Category A/B education statement is scientifically approved or professionally qualifying.
- D04 lessons, geospatial visuals, the GIS map laboratory, mixed-provenance GeoJSON layer pack and portfolio capstone are `needs-verification`; QGIS, OGC, IETF, Unidata, Natural Earth, NOAA NCEI and GEBCO source candidates are recorded, but no D04 claim or spatial-analysis output is scientifically approved.
- D05 lessons, satellite visuals, five remote-sensing laboratories, synthetic CSV and portfolio capstone are `needs-verification`; ESA, USGS, NASA, ISRO, Google Earth Engine and Copernicus Marine source candidates are recorded, but no D05 claim, mission-status statement, retrieval, classification or product is scientifically approved.
- D06 lessons, acoustic visuals, seven acoustic laboratories, synthetic echo CSV and portfolio capstone are `needs-verification`; NOAA, DOSITS, WHOI and instrument-method source candidates are recorded, but no D06 claim, propagation model, sonar interpretation or environmental-impact statement is scientifically approved.
- D16 laboratories are bounded educational models with static SVG fallbacks; they are not calibrated navigation, survey, sensor or safety tools.
- D17 experiments are bounded educational models with static SVG fallbacks; they are not vessel, aircraft, spacecraft, pressure-hull, propulsion or instrument-certification tools.
- D18 laboratories are bounded educational models with static SVG fallbacks; they are not electrical design, marine connector qualification, pressure-system, propulsion, vehicle-tuning or instrument-certification tools.
- D01 visuals are bounded educational SVG/state models; they are not forecasts, navigation displays, bathymetric products, emergency warning systems or instrument-calibration certificates. The bundled WOD extract is a four-row teaching subset, not a climatology.
- D02 visuals are bounded educational SVG/state models; the seabed terrain is a synthetic perspective example, not a GEBCO extract, certified bathymetry, geohazard forecast or mineral-resource estimate.
- D03 visuals and laboratories are bounded educational SVG/state models; the sounding strip is synthetic, chart-like outputs are not navigation products, and Category A/B content is explanatory rather than a qualification.
- D04 visuals and laboratory calculations are bounded educational SVG/state models; the local GeoJSON combines four observed WOD points with author-created illustrative geometries, and all maps, measurements and portfolio outputs are unsuitable for navigation, regulatory boundaries, route approval or engineering decisions.
- D06 acoustic visuals and laboratory calculations are intentionally bounded SVG/state models; the local echo table is synthetic, propagation diagrams distinguish simplified geometry from real ocean acoustics, and no sonar output is suitable for navigation, target classification, environmental compliance or engineering decisions.
- D07 navigation visuals and laboratory calculations are intentionally bounded SVG/state models; the local multi-sensor table is synthetic, frames/time/uncertainty must be declared, and no position, track, sensor-fusion estimate or capstone output is suitable for operational navigation, route approval, vehicle control or safety decisions.
- D08 robotics visuals and laboratory calculations are intentionally bounded SVG/state models; the local AUV table is synthetic, vehicle examples are platform-specific, and no ROV control, AUV route, energy estimate, autonomy loop, component comparison or capstone output is professional operator training, maintenance authorization, vehicle certification or safety evidence.
- PWA shell caching and explicit authored-lesson package storage are implemented; package-version update UX, storage-quota guards, removal cleanup and browser coverage are complete. Device-specific quota measurement and interrupted-download auditing remain release checks.
- The learner-data adapter is implemented with a v2 schema and backup/restore, but no cloud sync, account or backend exists by design.

## Decisions

| ID | Decision | Rationale | Status |
|---|---|---|---|
| D-001 | Phase 01 keeps authored lesson count at zero | Blueprint breadth must not be mistaken for educational depth | Accepted |
| D-002 | One integrated lesson blueprint per module | Makes all hierarchy IDs explicit without splitting trivial definitions | Accepted |
| D-003 | Generated manifest is checked in | Reviewers and static hosts can inspect the full blueprint without a build step | Accepted |
| D-004 | Concepts can be prerequisites before lesson packages exist | Preserves graph integrity without inventing unfinished lesson content | Accepted |
| D-005 | Phase 02 locks a lean React/Vite shell toolchain without adding heavy scientific dependencies | Keeps the shell maintainable on the target device while leaving model-specific packages for later phases | Accepted |
| D-006 | Full curriculum manifest is dynamically loaded; summary is bundled | Keeps the initial shell light while preserving the complete catalogue for academic routes | Accepted |
| D-007 | Phase 02 uses original SVG/procedural visuals only | Avoids external asset licensing and CDN dependencies during shell work | Accepted |
| D-008 | Phase 03 stores complete lesson packages as validated JSON and lazy-loads the content registry | Keeps scientific truth in structured records and protects the initial shell bundle | Accepted |
| D-009 | Phase 04 uses native IndexedDB plus Cache Storage instead of a wrapper or backend | Keeps learner data local, auditable and dependency-light | Accepted |
| D-010 | Dashboard metrics are computed only from stored activity | Prevents fabricated progress, streaks or study-time claims | Accepted |
| D-011 | Package writes check available browser storage and remove partial cache entries on failure | Prevents a failed offline write from claiming readiness or leaving orphaned payloads | Accepted |
| D-012 | Browser tests use client-side route transitions for package controls | Keeps package UI coverage independent from service-worker navigation state while testing the same production components | Accepted |
| D-013 | D16 is authored as one substantive lesson package per curriculum module before deeper chapter splitting | Preserves breadth without superficial lesson counts while establishing a reusable mathematical quality standard | Accepted |
| D-014 | Mathematics laboratories keep calculation logic local to the validated lesson contract and expose assumptions/limitations beside the visual | Makes the educational model inspectable and keeps scientific computation separate from persistence and route code | Accepted |
| D-015 | D17 uses the same lesson-level laboratory contract for bounded physics experiments | Keeps interactive mechanics and fluid reasoning data-driven, accessible and visibly limited without introducing a heavy simulation dependency | Accepted |
| D-016 | D18 uses five explicit lesson-level laboratory kinds for circuit, calibration, sampling, filtering and PID intuition | Covers the requested electronics/control mechanisms while keeping calculations inspectable, low-memory and clearly non-operational | Accepted |
| D-017 | D01 uses ocean-specific animation types and an explicit dataset record with provenance, source URL, local asset path and limitations | Makes cross-sections, profiles, waves, circulation and real observation extracts visible without confusing an educational model with an operational product | Accepted |
| D-018 | D02 uses six marine-geology visual types and an explicitly illustrative terrain-grid dataset | Makes plate motion, trench formation, sediment deposition, geological cross-sections, terrain interpretation and geophysical survey logic inspectable without introducing a heavy 3D dependency or fabricated measurements | Accepted |
| D-019 | D03 uses five hydrographic visual types, seven bounded mapping laboratories and a synthetic sounding strip | Makes survey planning, beam coverage, datum correction, uncertainty, point-cloud cleaning, gridding, chart production and 3D terrain interpretation inspectable without presenting educational outputs as navigation or professional qualification | Accepted |
| D-020 | D04 uses five geospatial visual types, one bounded local map explorer, a mixed-provenance GeoJSON layer pack and a portfolio capstone | Makes CRS, layers, styling, measurements and simplified spatial operations inspectable while keeping observed data separate from illustrative geometries and clearly outside navigation or regulatory use | Accepted |
| D-021 | D05 uses five satellite-observation visual types, five bounded remote-sensing laboratories, a synthetic CSV and a portfolio capstone | Covers spectral/resolution interpretation, false colour, time series, product stages and validation without hidden live APIs or claims of operational Earth-observation capability | Accepted |
| D-022 | D06 uses five acoustic visual types, seven bounded laboratories, a synthetic echo table and a portfolio capstone | Covers acoustic mechanisms, sonar families, propagation limits, resolution and environmental measurement boundaries without presenting simplified models as operational sonar | Accepted |
| D-023 | D07 preserves the existing M01 foundation and adds a 10-package navigation sequence, eight visual types, seven bounded laboratories, a synthetic multi-sensor table and a portfolio capstone | Covers reference frames, surface and underwater positioning, inertial/acoustic aiding, uncertainty and fusion without presenting educational estimators as operational navigation | Accepted |
| D-024 | D08 adds an 11-package robotics sequence, seven visual types, four bounded laboratories, a synthetic AUV mission table and a portfolio capstone | Covers vehicle families, architecture, payloads, mission planning, autonomy, ROS 2 and reliability while keeping the simulator outside professional operator training and vehicle-control authority | Accepted |
| D-025 | D09 preserves the existing buoyancy reference lesson and adds ten submersible packages, seven visuals, four bounded laboratories, a dated illustrative status table and a portfolio capstone | Covers human-occupied vehicle concepts and verified case studies while keeping pressure-hull, life-support, pilot, emergency and certification boundaries explicit | Accepted |
| D-026 | D10 adds 11 instrument packages, eight visuals, a searchable equipment encyclopedia, four bounded laboratories and two labelled synthetic datasets | Covers instrument principles, outputs, platform context, calibration and uncertainty without inventing manufacturer specifications or presenting teaching models as field products | Accepted |

## Recommended next phase

**Exact next action:** Human-review the 11 D10 packages, eight instrument visuals, equipment encyclopedia, four laboratories and two synthetic datasets together with the still-open D01–D09 and D16–D18 gates: verify CTD/ADCP/Argo/buoy/tide-gauge claims, calibration and uncertainty equations, platform-specific instrument wording, source passages, synthetic-data labels, Roman-script Hinglish naturalness, keyboard/screen-reader behavior, reduced-motion fallbacks and non-operational boundaries. Do not begin D11 or another phase until these review gates are recorded.

