# PELAGOS — Prioritized Implementation Backlog

**Status:** Phase 30 production readiness audit implemented with `PASS_WITH_REVIEW`; scientific, accessibility, deployment and migration review gates remain open before any next phase
**Priority rule:** scientific correctness, safety and data preservation precede breadth.

## Visual review checkpoint · 2026-12-17

- [x] Rework both themes, site mark, phone icons, typography, 24 field covers, three scenes, echo demonstration, reader, diagram player and study pages.
- [x] Sweep all lessons at 360 and 1440 px in both themes. Test scene and player controls at 360, 820 and 1440 px. Recheck navigation widths after wrapping the career sections.
- [x] Check the local `/PELAGOS/` build with networking disabled. Check a waiting worker, cache retirement and retained notebook records in Chromium.
- [ ] Test with iOS Safari and Android Chrome on hardware, both orientations, 200% zoom, screen readers, keyboard, touch gestures and increased text size. Check contrast against each scene while the artwork is loading.
- [ ] Have a scientific reviewer compare each frame and its static alternative to the lesson. Check the illustrated scenes, process diagrams and laboratories individually, starting with acoustics and hydrography. Add independent quantitative tests for each model.
- [ ] Verify D01/D02 translation parity and inspect repeated assessment prompts. Review each problem link in [SOURCES.md](SOURCES.md), starting with the four 404s. Update generators and records together after confirming exact source passages.
- [ ] Check upgrades from historical learner databases using consented test copies. Verify the deployed origin only after publication is authorized.

### Visual inventory and next review

- [x] Replace the remaining 221 lesson drawings with interactive, animated scenes. Keep the earlier 43 process diagrams and all authored lesson files.
- [x] Test all 221 in Abyss and Reading at 360 and 1440 px. Exercise a downloaded D01 profile offline. Verify reduced-motion interaction with touch emulation.
- [ ] Compare D06-L3-M09 and D24-L1-M01 controls with their visual descriptions using VoiceOver on iOS Safari and TalkBack on Android Chrome. Repeat across families with text size increased.
- [ ] Review the 126 separate laboratory placements for accuracy, phone legibility, keyboard controls and static alternatives.

## Phase 30 — comprehensive production readiness audit

- [x] Audit all 24 departments against the curriculum manifest; correct the D08 manifest/content mismatch.
- [x] Validate 264/264 authored lessons, duplicate stable IDs, bilingual structure, references, media fallbacks, dataset assets and model-boundary contracts.
- [x] Add a production audit script with actual counts and non-fabricated warnings.
- [x] Repair the broken `/notes` academic-sidebar route and cover local notes/bookmarks persistence in Playwright.
- [x] Add GitHub Pages base-path configuration, SPA `404.html`, relative PWA metadata, scoped service-worker caches and deployment workflow.
- [x] Split lesson assets by department and remove department lesson chunks from initial modulepreload.
- [x] Add route, reduced-motion/static-visual, keyboard/mobile, offline-shell and notebook browser checks.
- [x] Run typecheck, lint, unit tests, production build, content/curriculum/graph/assessment validators and offline acceptance coverage.
- [ ] Human-review scientific equations, numerical examples, claims, citations, translations, model validity and all 90 laboratory kinds.
- [ ] Run manual contrast/screen-reader/device review, real browser v1/v2-to-v3 migration testing, live source reachability and a deployed GitHub Pages smoke test.
- [ ] Reduce the remaining >500 kB manifest/renderer chunks and replace eager registry loading with true lesson-level lazy loading before a “release-ready” declaration.

## Phase 29 — integrated academic assessment and learning intelligence

- [x] Audit all 24 departments for lesson questions, flashcards, practice examples, chapter tests, department examinations and capstone links.
- [x] Add configurable chapter, department and mixed examination modes with duration, difficulty, department/chapter selection and question randomization.
- [x] Add answer explanations, numerical tolerances, model answers, rubric boundaries and self-evaluation without claiming accreditation or human-level marking.
- [x] Add actual-performance weak-topic analysis, spaced-repetition scheduling, daily recommendations and prerequisite-aware study plans.
- [x] Add the local offline study assistant with glossary retrieval, related lessons and cited reference excerpts.
- [x] Add an optional compatible AI tutor adapter, disabled by default, with secret-handling safeguards and graceful offline fallback.
- [x] Add IndexedDB v3 exam-attempt persistence and migration/backup preservation tests.
- [x] Integrate Phase 29 surfaces into dashboard, planner and navigation.
- [x] Run schema/content audit, typecheck, lint, unit tests and production build.
- [ ] Human-review assessment explanations, numerical tolerances, subjective rubrics, bilingual wording, privacy copy, browser migration and full Playwright suite.

## Phase 01 — academic and technical foundation

- [x] Establish permanent project rules and documentation.
- [x] Define all 24 departments, four levels and stable hierarchy IDs.
- [x] Generate and validate module/chapter/lesson blueprint inventory.
- [x] Record prerequisites, estimated study time, career relevance and source requirements.
- [x] Create and validate the interdisciplinary dependency graph.
- [x] Define the JSON Schema for lessons, equations, visuals, simulations, assessments, flashcards, references and projects.
- [x] Define IndexedDB stores, migration versions and data-safety rules.
- [x] Define route structure, component architecture, offline strategy, asset layout and testing approach.
- [x] Initialize or preserve Git history and create a foundation checkpoint.

## Phase 02 — visual identity and application shell

- [x] Select compatible React/TypeScript/Vite/Router/test versions and commit a lockfile.
- [x] Implement the responsive PELAGOS wordmark, favicon and visual tokens.
- [x] Implement the cinematic landing scene with original procedural SVG graphics.
- [x] Implement top navigation, mobile navigation, academic sidebar, breadcrumbs and route states.
- [x] Implement local global search over the lightweight curriculum summary.
- [x] Implement dark abyss mode, academic reading mode and reduced-motion settings.
- [x] Implement manifest-backed department directory and department blueprint view.
- [x] Implement reusable scientific cards, equations, diagrams, charts, tables, instrument panels, timelines and assessment interfaces.
- [x] Add the design-system demonstration page.
- [x] Add unit tests, Playwright shell tests, build, typecheck and lint configuration.

**Exit criteria:** shell routes are navigable, the visual system is responsive, preferences persist locally, initial bundle remains separated from the full manifest, and automated shell checks pass.

## Phase 03 — executable content foundation and first authored batch

- [x] Implement content/schema fixture validation in the runtime toolchain.
- [x] Author five complete reference lessons: pressure, buoyancy, sonar, coordinates and underwater navigation.
- [x] Add English, Hinglish and bilingual lesson reading modes.
- [x] Implement KaTeX equations, worked examples, terminology, visuals, animations, applications, misconceptions, careers, assessments, summaries, flashcards and references.
- [x] Implement lesson hierarchy routes, reading progress, table of contents, previous/next navigation and related topics.
- [x] Add accessible animation playback with play, pause, restart, step and speed controls plus reduced-motion text/static fallback.

## Phase 04 — personal learning dashboard and offline infrastructure

- [x] Dashboard based only on real activity and truthful empty states.
- [x] Preserve progress, sessions, notes, bookmarks, quiz checks, flashcard reviews and goals in native IndexedDB.
- [x] Add versioned schema migration path, internal recovery points, JSON export/import and restore validation.
- [x] Add prerequisite-aware recommendations and a local study planner.
- [x] Add installable metadata, versioned service-worker caches and offline fallback behavior.
- [x] Add explicit department package estimates, download status and removal controls for authored content.
- [x] Bundle KaTeX assets and original visual assets locally; no CDN or external API is required.
- [x] Test a cached reference lesson with the network disabled.
- [x] Exercise the v1→v2 IndexedDB migration path and reject malformed or future-version backups.
- [x] Exercise browser JSON backup export/import and verify restored dashboard data.
- [x] Exercise authored package download/removal controls, package-version updates and storage-quota failure handling.

## Phase 05 — ocean core authoring

- [x] Author the D01 bounded batch: one structured bilingual package for each of its 11 modules, covering ocean exploration, basins and depth zones, seawater properties, circulation, waves, tides, climate, chemistry, observations, models, regional case studies and expedition applications.
- [x] Connect D01 concepts to hydrographic surveys, underwater navigation, scientific expeditions and the Indian, Arabian, Pacific, Atlantic, Arctic and Southern Oceans.
- [x] Add bounded ocean SVG visuals: layered cross-section, depth/pressure/temperature/salinity profile, wave/tide demonstration, circulation map and ocean-process visual surfaces.
- [x] Add a provenance-labelled four-row observed WOD sample extract and dataset rendering with source and limitation metadata.
- [x] Validate D01 record structure, stable IDs, prerequisite references, equations, numerical examples, case-study content, source candidates, visual types, dataset provenance and bilingual parity.
- [ ] Human-review D01 equations, units, worked answers, source passages, regional case studies, WOD transcription, bilingual naturalness, accessibility and visual boundaries before publication.

- [x] Author the D02 bounded batch: one structured bilingual package for each of its 11 modules, covering Earth structure, geological time, plate tectonics, seafloor spreading, marine landforms, sediments, geohazards, geophysical methods, hydrothermal vents, minerals and research interpretation.
- [x] Connect D02 concepts to bathymetry, hydrographic interpretation, marine seismic, gravity, magnetics, sub-bottom profiling, geological hazards and scientific expeditions.
- [x] Add six bounded marine-geology SVG visual types: plate tectonics, trench formation, sediment deposition, geological cross-section, synthetic seabed terrain and geophysical survey.
- [x] Add an explicitly illustrative 3×3 seabed terrain grid with source, datum, scale and non-GEBCO limitations.
- [x] Validate D02 record structure, stable IDs, prerequisite references, equations, numerical examples, case studies, source candidates, visual types, terrain provenance and bilingual parity.
- [ ] Human-review D02 equations, units, worked answers, source passages, Mariana/Mid-Atlantic/Indian Ocean cases, terrain labelling, deep-sea-mining uncertainty, bilingual naturalness, accessibility and visual boundaries before publication.
- [x] Author the D03 flagship batch: one substantive bilingual package for each of its 11 modules, covering hydrography, charts, datums, survey systems, QA/QC, uncertainty, mapping workflows, open bathymetry and professional case studies.
- [x] Add D03 interactive laboratories for line planning, beam coverage, tidal correction, sounding uncertainty, point-cloud cleaning, bathymetric gridding and 3D seabed visualization.
- [x] Add D03 official IHO/NOAA/GEBCO source candidates, a synthetic sounding dataset, a beginner-to-advanced mapping capstone and explicit Category A/B non-certification boundaries.
- [x] Validate D03 record structure, stable IDs, prerequisite references, equations, numerical examples, source candidates, laboratory parameters, synthetic-data labels and capstone schema.
- [ ] Human-review D03 equations, datums/sign conventions, IHO S-44/S-100/S-5A/S-5B scope, source passages, GEBCO/Seabed 2030 wording, bilingual naturalness, accessibility and non-navigation boundaries before publication.

- [x] Author the D04 bounded batch: one substantive bilingual package for each of its 11 modules, covering GIS, CRS, formats, spatial analysis, terrain, 3D products, uncertainty, web mapping and marine spatial planning.
- [x] Add five D04 geospatial SVG visuals and one bounded local GIS map explorer for layer selection, coordinate inspection, styling and simplified spatial operations.
- [x] Add a mixed-provenance local GeoJSON layer pack with four observed WOD points and clearly illustrative coastline, protected-area, cable and bathymetry geometries.
- [x] Add a six-deliverable GIS portfolio capstone covering coastline mapping, MPA overlay, bathymetry, cable-route screening and ocean monitoring.
- [x] Validate D04 record structure, stable IDs, prerequisite references, equations, numerical examples, format/source claims, laboratory parameters, provenance labels and capstone schema.
- [ ] Human-review D04 CRS/projection/format claims, spatial-analysis assumptions, numerical examples, source passages, observed-versus-illustrative provenance, bilingual naturalness, accessibility and educational/non-navigation boundaries before publication.

- [x] Author the D05 bounded batch: one substantive bilingual package for each of its 11 modules, covering electromagnetic radiation, spectral signatures, sensors, orbits, resolutions, preprocessing, atmospheric and water-column effects, classification, change detection, validation, marine applications and open Earth-observation workflows.
- [x] Add five D05 procedural SVG visuals and five bounded laboratories for spectral bands, resolution, false colour, time series and direct-versus-derived marine observation dashboards.
- [x] Add verified official source candidates for ESA Sentinel, USGS Landsat, NASA MODIS/Earthdata/SWOT, ISRO EOS-06/Oceansat-3, Google Earth Engine and Copernicus Marine; add a clearly synthetic offline CSV and six-deliverable remote-sensing portfolio capstone.
- [x] Validate D05 record structure, stable IDs, prerequisite references, equations, numerical examples, source candidates, laboratory parameters, synthetic-data labels and capstone schema.
- [ ] Human-review D05 mission/product wording and current status, retrieval assumptions, cloud/mask/optical-depth boundaries, numerical examples, source passages, direct-versus-derived labels, bilingual naturalness, accessibility and non-operational boundaries before publication.

- [x] Author the D06 flagship batch: one substantive bilingual package for each of its 11 modules, covering sound waves, underwater propagation, sonar families, beam geometry, sonar equations, acoustic communications, environmental impacts and experiment design.
- [x] Add five D06 procedural acoustic SVG visuals and seven bounded laboratories for pulse-echo, refraction, attenuation, side-scan shadows, beam coverage, sonar resolution and Doppler.
- [x] Add NOAA, DOSITS and WHOI source candidates, a clearly synthetic echo table and an acoustic-interpretation portfolio capstone; distinguish simplified geometry from real propagation.
- [x] Validate D06 record structure, stable IDs, prerequisite references, equations, numerical examples, source candidates, laboratory parameters, synthetic-data labels and capstone schema.
- [ ] Human-review D06 acoustic equations/reference levels, sound-speed and refraction assumptions, instrument-mode wording, numerical examples, source passages, environmental-impact boundaries, bilingual naturalness, accessibility and non-operational boundaries before publication.

- [x] Preserve the existing D07 M01 underwater-navigation foundation and author D07 M02–M11 as substantive bilingual packages covering frames, GNSS/RTK, INS/dead reckoning, acoustic positioning, uncertainty, Kalman/EKF concepts, integrated navigation, SLAM and mission navigation.
- [x] Add eight D07 procedural navigation SVG visuals, including the preserved navigation-fusion visual, with explicit educational/static boundaries.
- [x] Add seven D07 laboratories for GNSS positioning, dead reckoning, INS drift, DVL correction, acoustic triangulation, USBL/LBL geometry and scalar sensor fusion.
- [x] Add official positioning source candidates, a clearly synthetic multi-sensor underwater-navigation CSV and a simulated-navigation portfolio capstone with an operational-use boundary.
- [x] Validate D07 record structure, stable IDs, prerequisite references, equations, numerical examples, source candidates, laboratory parameters, synthetic-data labels and capstone schema.
- [ ] Human-review D07 frames/geodesy, GNSS/DGNSS/RTK wording, underwater limitations, INS/DVL/MRU/acoustic geometry, time synchronization, uncertainty, Kalman/EKF/SLAM boundaries, numerical answers, source passages, bilingual naturalness, accessibility and non-operational boundaries before publication.

- [x] Author the D08 batch: one substantive bilingual package for each of its 11 modules, covering ROVs, AUVs, USVs, gliders, hybrid vehicles, architecture, buoyancy, propulsion, power, tethers, payloads, communications, mission planning, localization, mapping, autonomy, ROS 2, simulation and reliability.
- [x] Add seven D08 procedural robotics SVG visuals for vehicle families, architecture, payloads, mission planning, autonomy loops, ROS 2 graphs and reliability.
- [x] Add four bounded D08 laboratories: qualitative equipment comparison, vehicle component explorer, educational AUV mission planner and educational ROV movement simulator.
- [x] Add official NOAA, WHOI, MBARI and ROS 2 source candidates, a clearly synthetic AUV mission CSV and a six-deliverable mission-analysis portfolio capstone.
- [x] Validate D08 record structure, stable IDs, prerequisites, equations, numerical answers, source candidates, laboratory parameters, synthetic-data labels and non-training boundaries.
- [ ] Human-review D08 vehicle taxonomy, architecture/buoyancy/propulsion, batteries/tethers, payload/link/ROS 2 wording, localization/autonomy/reliability claims, numerical answers, source passages, bilingual naturalness, accessibility and non-operational boundaries before publication.

- [x] Author the D09 bounded batch: preserve the existing buoyancy reference package and add ten substantive bilingual packages covering exploration history, vehicle classes, pressure-hull concepts, buoyancy/trim/stability, navigation/communication, cockpit and life-support principles, observation systems, launch/recovery and safety culture, verified case studies, and pilot pathways/ethics.
- [x] Add seven D09 procedural submersible SVG visuals for history/status, architecture, pressure, buoyancy, mission evidence, safety culture and observation provenance.
- [x] Add four bounded D09 laboratories: 3D component explorer, depth-pressure visualizer, static buoyancy demonstration and synthetic mission-observation simulator.
- [x] Add official WHOI/NDSF, OceanX, Triton, U.S. Naval History, ISRO and MoES source candidates, a clearly illustrative status CSV and a six-deliverable human-exploration portfolio capstone.
- [x] Validate D09 record structure, stable IDs, prerequisite references, equations, numerical answers, source candidates, laboratory parameters, status labels, synthetic-data provenance and non-operational boundaries.
- [ ] Human-review D09 pressure and buoyancy reasoning, vehicle status dates, Alvin/OceanX/Limiting Factor/Trieste/MATSYA-6000 wording, source passages, numerical answers, pilot-pathway claims, bilingual naturalness, accessibility and the explicit no-design/no-emergency boundary before publication.

- [x] Author the D10 batch: one substantive bilingual package for each of its 11 modules, covering CTD, ADCP, Argo, drifting and moored buoys, tide and wave sensors, chemical/optical/acoustic sensors, samplers, cameras, hydrophones, loggers, telemetry, calibration, uncertainty, biofouling and observatories.
- [x] Add seven procedural D10 instrument SVG visuals for families, sensor response, CTD profiles, sampling payloads, quality workflows, calibration, and observatory integration.
- [x] Add a searchable local equipment encyclopedia plus four bounded D10 laboratories: CTD profile, ADCP current visualization, sensor calibration and ocean buoy monitoring.
- [x] Add checked NOAA, OOI, Argo, NOAA NDBC/Tides and Ocean Best Practices source candidates, two clearly synthetic sensor CSVs and practical interpretation exercises.
- [x] Validate D10 record structure, stable IDs, prerequisites, equations, numerical answers, source candidates, bilingual parity, synthetic-data labels and non-operational boundaries.
- [ ] Human-review D10 instrument principles, CTD/ADCP/Argo/buoy claims, calibration and uncertainty equations, source passages, biofouling wording, numerical answers, bilingual naturalness, accessibility and field-operation boundaries before publication.

- [x] Author the D11 batch: one substantive bilingual package for each of its 11 modules, covering vessel types/anatomy, terminology, bridge systems, radar/AIS, propulsion, motion, dynamic positioning, laboratories, deck equipment, communications, weather, expedition organisation, crew roles, rotations, safety, environmental responsibility, regulations and case studies.
- [x] Add 11 procedural D11 maritime SVG visuals, a searchable vessel/role encyclopedia, a lightweight cross-section tour, bridge/transit arithmetic and deck-operation evidence laboratories.
- [x] Add checked IMO SOLAS/STCW/MARPOL, OceanX, Schmidt Ocean Institute, WHOI, NIOT/MoES and NOAA source candidates plus one clearly synthetic voyage-watch CSV.
- [x] Validate D11 record structure, stable IDs, prerequisite references, equations, numerical answers, source candidates, bilingual parity, synthetic-data labels and operational-safety boundaries.
- [ ] Human-review D11 vessel capabilities and statuses, radar/AIS and DP wording, deck/lifting boundaries, SOLAS/STCW/MARPOL scope, numerical answers, source passages, bilingual naturalness, accessibility and non-operational boundaries before publication.

- [x] Author the D12 batch: one substantive bilingual package for each of its 11 modules, covering offshore energy, oil and gas infrastructure, offshore wind, pipelines, cables, umbilicals, route surveys, inspection, positioning, ROV intervention, geotechnical/environmental work, logistics, commercial workflows, documentation, safety, roles, rotations, career transitions and trade-offs.
- [x] Add 11 D12 procedural subsea SVG visuals, a route-survey scenario, an infrastructure-inspection scenario and one clearly synthetic route/inspection dataset.
- [x] Add checked BOEM, ICPC/UNEP-WCMC, IMCA, Fugro, Acteon and NOAA source candidates without inventing manufacturer specifications, salaries, certification requirements or employer eligibility criteria.
- [x] Validate D12 record structure, stable IDs, prerequisite references, equations, numerical answers, source candidates, laboratory parameters, synthetic-data labels and non-operational boundaries.
- [ ] Human-review D12 engineering equations, loads, survey and inspection wording, contractor and safety boundaries, environmental/commercial trade-offs, case-study passages, source scope, career/rotation wording, numerical answers, bilingual naturalness, accessibility and non-operational boundaries before publication.

- [x] Author the D13 batch: one substantive bilingual package for each of its 11 modules, covering terminology, ecosystems, food webs, habitats, adaptations, deep-sea chemosynthesis, biodiversity, taxonomy, sampling, eDNA, pollution, dead zones, microplastics, MPAs, conservation and ocean technology.
- [x] Add 12 original ecological SVG visuals, a searchable source-scoped species encyclopedia with optional credited imagery and local fallbacks, biodiversity and marine-sampling/eDNA laboratories, and one clearly synthetic biodiversity-observation dataset.
- [x] Add checked WoRMS, OBIS/UNESCO-IOC, NOAA, USGS and NOAA-hosted image source candidates without inventing population status, abundance, image rights, AI certainty, conservation outcomes or field permissions.
- [x] Validate D13 record structure, stable IDs, prerequisite references, equations, numerical answers, source candidates, bilingual structure, image fallbacks, synthetic-data labels and non-operational boundaries.
- [ ] Human-review D13 taxonomy, habitat/depth and adaptation wording, ecosystem/chemosynthesis claims, eDNA interpretation, biodiversity arithmetic, pollution/dead-zone/MPA scope, imagery rights/availability, bilingual naturalness, accessibility and conservation boundaries before publication.

- [x] Author the D19 batch: one substantive bilingual package for each of its 11 modules, covering water confidence, snorkeling, recreational/scientific/commercial diving distinctions, diving physics, pressure, physiology, equipment identification, medical fitness, BOSIET/HUET awareness, PPE, hazard assessment, expedition readiness, fatigue, seasickness, environmental hazards, safety culture and career-specific readiness.
- [x] Add 11 original D19 safety SVG visuals, educational pressure and buoyancy demonstrations, and a role-based career-readiness conversation surface.
- [x] Add checked NOAA, AAUS, OSHA, OPITO, DAN, IMCA, IMO, CDC, USCG and recreational-agency source candidates with explicit scope limitations; do not invent universal certification, medical or employer requirements.
- [x] Validate D19 record structure, stable IDs, prerequisite references, equations, numerical examples, source candidates, bilingual structure, supervised-training boundaries and no-procedure safety limits.
- [ ] Human-review D19 pressure/physiology wording, recreational/scientific/commercial scope, BOSIET/HUET currency, medical and seasickness boundaries, PPE wording, fatigue examples, bilingual naturalness, accessibility and no-procedure limits before publication.

- [x] Author the D16 bounded batch: one substantive bilingual package for each of its 11 modules, from quantities and units through research derivations.
- [x] Connect D16 concepts to sonar, vessel navigation, bathymetry, pressure, sensor measurement, uncertainty and ocean data analysis.
- [x] Add eight interactive laboratories: vector addition, coordinate transformation, trigonometry, differentiation, integration, probability distributions, regression and measurement uncertainty.
- [x] Validate D16 record structure, stable IDs, prerequisite references, equation records, numerical examples, source candidates and laboratory parameters.
- [ ] Human-review D16 equations, units, worked answers, source passages, bilingual naturalness, accessibility and model boundaries before publication.
- [x] Author the D17 bounded batch: one substantive bilingual package for each of its 11 modules, from mechanics and hydrostatics through computational modeling and validation.
- [x] Connect D17 concepts to underwater vehicles, research vessels, ocean currents, scientific instruments, aircraft and spacecraft.
- [x] Add seven interactive experiments: hydrostatic pressure, buoyancy, fluid flow, drag, waves, refraction and rotational motion.
- [x] Validate D17 record structure, stable IDs, prerequisite references, equation records, numerical examples, source candidates and experiment parameters.
- [ ] Human-review D17 equations, units, worked answers, source passages, bilingual naturalness, accessibility and model boundaries before publication.
- [x] Author the D18 bounded batch: one substantive bilingual package for each of its 11 modules, from circuits and embedded systems through robust control and research instrumentation boundaries.
- [x] Connect D18 concepts to sonar, AUVs, ROVs, navigation systems, CTD/ocean monitoring and research-vessel telemetry.
- [x] Add five bounded interactive demonstrations: circuit, sensor calibration, sampling, filtering and PID control.
- [x] Validate D18 record structure, stable IDs, prerequisite references, equation records, numerical answers, source candidates, safety boundaries and laboratory parameters.
- [ ] Human-review D18 equations, units, worked answers, source passages, bilingual naturalness, electrical/environmental safety wording, accessibility and model boundaries before publication.
- [x] Author the D20 batch: one substantive bilingual package for each of its 11 modules, covering scientific questions, hypotheses, literature and paper reading, study design, sampling, bias, uncertainty, reproducibility, data management, ethics, permits, environmental responsibility, interdisciplinary teams, expedition objectives, instrument selection, logs, metadata, technical reporting and research communication.
- [x] Add 11 original D20 research-methods SVG visuals, a searchable scientific glossary, paper-reading workspace, experiment-planning tool and educational expedition planner.
- [x] Add a provenance-labelled NOAA WOD teaching extract, templates for proposals, observation logs, technical reports and expedition summaries, and the D20 scientific-research portfolio.
- [x] Add checked UNESCO, NIH, NOAA NCEI, IOOS, Ocean Best Practices, ICMJE, NOAA Fisheries and OBIS source candidates with explicit scope limitations.
- [x] Validate D20 record structure, stable IDs, prerequisite references, equations, numerical answers, source candidates, bilingual structure, observed-data provenance and educational-vs-operational boundaries.
- [ ] Human-review D20 methods, source passages, ethics/permit scope, WOD extract, data-sharing language, interdisciplinary roles, bilingual naturalness, accessibility and non-operational boundaries before publication.
- [x] Author the D14 four-level AI specialization: Foundation, Intermediate, Marine Specialization and Advanced Optional, with mathematical foundations, intuitive English/Hinglish, marine applications, datasets, algorithms, metrics, failure modes, environmental limits and career relevance.
- [x] Add 11 bilingual D14 lesson packages covering classification/regression/clustering, feature engineering, leakage-aware validation, neural networks, computer vision, time series, anomaly detection, explainability, marine AI applications, edge/digital-twin systems, multimodal/physics-informed ML and reproducible autonomous-science boundaries.
- [x] Add 11 original AI workflow SVG visuals and six bounded local interactive laboratories: classification, object detection, underwater image enhancement, anomaly detection, model evaluation and educational path planning.
- [x] Add six CPU-oriented executable Python examples, a Jupyter notebook, a synthetic marine-AI CSV with a separate license register, and the D14 practical specialization portfolio.
- [x] Validate D14 schema records, stable IDs, prerequisite references, numerical answers, source candidates, bilingual structure, dataset provenance/license boundary and explicit non-autonomy wording.
- [ ] Human-review D14 scientific claims, metric equations, leakage/split guidance, source passages, dataset license scope, marine application wording, bilingual naturalness, accessibility and autonomous-vehicle boundary before publication.
- [x] Author the D15 four-level Marine Data Science & Scientific Computing specialization with Python/NumPy/Pandas, statistics, regression, time series, spatial analysis, multidimensional arrays, uncertainty, reproducibility and scientific data management.
- [x] Add 11 bilingual D15 lesson packages covering CTD, ADCP, bathymetry, satellite, biodiversity, oxygen, chlorophyll and climate workflows, plus CSV/JSON/GeoJSON/GeoTIFF/NetCDF/HDF5 metadata boundaries and role-based learning relevance.
- [x] Add six bounded data laboratories for filtering, visualisation, interpolation, time series, bathymetry and uncertainty, with local SVG/table fallbacks and educational-only boundaries.
- [x] Add six CPU-oriented Python examples, a complete notebook, exercises, solutions, synthetic marine/bathymetry files, NOAA WOD teaching-extract provenance and a checksum/license register.
- [x] Add the D15 practical specialization portfolio and validate schema records, prerequisites, numerical answers, bilingual parity, data-status labels, project structure and official source records.
- [ ] Human-review D15 formulas, units, numerical examples, metadata/format claims, source passages, dataset terms/checksums, correlation-versus-causation language, bilingual naturalness, accessibility and reproducibility boundaries.
- [x] Author the D21 four-level Astronomy & Astrophysics specialization: cosmic scale, AU/light-years/parsecs, electromagnetic radiation, spectroscopy, telescopes, the Solar System, Keplerian motion, gravitation, celestial coordinates/navigation awareness, stars, galaxies, nebulae, stellar evolution, the HR diagram, neutron stars, black holes, exoplanets, cosmology, dark matter, dark energy, astrobiology, observational data and AI applications.
- [x] Add 11 bilingual D21 lesson packages with established-observation, model-dependent-inference, hypothesis and unknown labels, plus marine-exploration connections and no-operational-navigation boundaries.
- [x] Add six bounded D21 interactive laboratories for cosmic scale, spectroscopy, Solar System/orbits, celestial coordinates, HR diagrams and astronomy data/AI audit, with eleven original astronomy SVG visuals.
- [x] Add a synthetic astronomy CSV and license register, six offline standard-library Python examples, a notebook, exercises/solutions and a six-deliverable evidence portfolio.
- [x] Validate D21 schema records, stable IDs, prerequisite references, numerical answers, bilingual parity, synthetic-data labels, source records and evidence boundaries.
- [ ] Human-review D21 units, spectra, coordinate/orbit equations, HR and cosmology language, black-hole/neutron-star/exoplanet evidence, astrobiology boundaries, source passages, synthetic-data terms, bilingual naturalness, accessibility and celestial-navigation limits.
- [x] Author the D22 four-level Aviation & Aeronautical Science specialization: aircraft history/types, atmosphere, four forces, airfoils, angle of attack, stability, control surfaces, propulsion, instruments, avionics, navigation, GNSS/INS, weather, ATM awareness, aircraft systems, UAVs, safety culture, pilot/engineering/technical careers and aviation AI.
- [x] Add 11 bilingual D22 lesson packages with unit-aware equations, model-limit explanations, marine connections, professional pathway distinctions and no-operational-flight boundaries.
- [x] Add five bounded D22 laboratories for four forces, airfoils, flight instruments, control surfaces and simplified flight principles, with eleven original aviation SVG visuals.
- [x] Add the D22 aviation evidence portfolio and validate schema records, stable IDs, prerequisites, numerical answers, bilingual parity, source jurisdiction and safety boundaries.
- [ ] Human-review D22 aeronautical claims, equations, air-property assumptions, instrument and navigation wording, weather/ATM scope, licensing and career boundaries, source passages, bilingual naturalness, accessibility and simulator non-operational wording.
- [x] Author the D23 four-level Space Science & Exploration Technology specialization: space environments, orbital mechanics, satellite orbits and coverage, launch vehicles, propulsion fundamentals, spacecraft subsystems, power, thermal control, communications, telemetry, attitude, guidance/navigation, payloads, Earth observation, space telescopes, planetary exploration, rovers, stations, human-spaceflight concepts, space weather, AI/Data Science and mission design.
- [x] Add 11 bilingual D23 lesson packages with unit-aware equations, mission examples, model-limit explanations, marine connections and no-launch/spacecraft-command boundaries.
- [x] Add four bounded D23 laboratories for orbital mechanics, satellite coverage, attitude control and planetary mission architecture, with eleven original space-science SVG visuals.
- [x] Add the D23 space evidence portfolio and validate schema records, stable IDs, prerequisites, numerical answers, bilingual parity, official mission-source scope and safety boundaries.
- [ ] Human-review D23 space-science claims, mission-status passages, equations, orbital/propulsion assumptions, subsystem and telemetry wording, AI/autonomy boundaries, source passages, bilingual naturalness, accessibility and non-operational wording.
- [x] Author the D24 career, higher-studies and financial-growth system: twelve role profiles, skill-gap explorer, dated study directory, scholarship routes, organizations, application roadmaps, CV/portfolio/interview guidance, financial literacy and optional astronomy/aviation/space tracks.
- [x] Add 11 bilingual D24 lesson packages with role responsibilities, degree-compatibility limits, source-dated admissions/funding examples, no-salary policy and no-guarantee financial boundaries.
- [x] Add the D24 five-tab career explorer, eleven original career-planning SVG visuals and bounded declared-input runway laboratory.
- [x] Add the D24 evidence portfolio and validate stable IDs, prerequisites, numerical answers, bilingual parity, source dates, budget categories and financial/professional boundaries.
- [ ] Human-review D24 responsibilities, qualifications, sea-work and physical-requirement wording; programme compatibility and admission requirements; scholarship coverage and deadlines; employer/organization claims; source dates; bilingual naturalness; accessibility; and financial/authorization boundaries.
- [ ] Add reference directories, formula library, equipment, vessel and vehicle records.
- [ ] Add research library and discovery timeline with dated sources.

## Phase 06 — laboratories and data/AI

- [ ] Extract and unit-test shared pure scientific model functions, then add pressure, sound-refraction and bathymetry labs.
- [ ] Add D25 only after the D24, D23, D22, D21 and earlier review gates are recorded.
- [x] Add local offline study assistant with lesson citations; retain provider adapter as optional and disabled by default.

## Phase 07 — optional tracks, careers and release hardening

- [x] Add D23 optional track and D24 career/higher-study records; keep all dated claims pending human source review.
- [x] Add capstones and examination centre.
- [ ] Complete the remaining accessibility, offline-deployment, performance, licensing and migration review gates recorded by Phase 30.

