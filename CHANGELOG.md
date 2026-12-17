# Changelog

## Unreleased · 2026-12-17

- Replaced the remaining 221 lesson drawings with locally rendered animated SVG scenes across nine subject groups. Preserved all lesson and curriculum files and moved existing diagram text into wrapping notes.
- Added focus points, adjustable parameters, selectable workflow steps, contrast-aware palettes and touch controls. Kept the 43 earlier process views and separate labs.
- Added registry, rendering and interaction tests, including an offline profile control check. See [validation](VALIDATION.md).

## Unreleased · 2026-12-16

- Rebuilt discovery around three original scene illustrations, subject hotspots, manual swipe and keyboard controls, pause, atmospheric particles and an adjustable echo experiment. Added two local type families and a matching browser and installed-app mark.
- Added department imagery and revised the directory, catalogue, learner dashboard, notebook, assessment setup, assistant, planning, settings, careers, offline controls, reader and lab surfaces. Added timeline scrubbing, zoom, reduced-motion stepping and 43 process diagrams using shared models.
- During the preceding repository review, corrected curriculum metadata, generator drift, lesson cross-links, formula rendering, D03 datum reduction and bilingual explanations, buoyancy signs and assessment persistence. Preserved stable learner IDs. Added reproducibility checks.
- Split lesson delivery from the landing bundle, verified package files, scoped the shell cache by build and base path, and added update feedback. Added Pages configuration checks and responsive browser coverage.
- Kept the academic inventory unchanged. Scientific review, hardware testing and external hosting remain open.

## 0.29.0 — Phase 29 integrated academic assessment and learning intelligence — 2026-12-15

- Added a derived assessment catalog connecting all lesson questions, flashcards, worked examples, chapter tests, department examinations and 24 department capstones; added `scripts/validate-assessment-integration.mjs`.
- Added `/exams` with configurable chapter/department/mixed modes, duration, difficulty, department/chapter selection, randomization, timer, local attempts, numerical tolerances, explanations, model answers and subjective self-evaluation boundaries.
- Added IndexedDB v3 `examAttempts`, flashcard interval/ease metadata, migration-safe backup/import/restore handling and evidence-based weak-topic analysis, spaced repetition and daily prerequisite-aware recommendations.
- Added `/offline-assistant` local content/glossary/reference search, related lessons and cited excerpts, plus an optional disabled-by-default compatible AI tutor adapter with in-memory key handling and privacy warnings.
- Integrated assessment and learning intelligence into the dashboard, planner, top navigation and academic sidebar. No automated assessment is presented as accreditation or human-level subjective evaluation.
- Automated content, type, lint, unit, integration-audit and build checks pass; the complete 38-test Playwright shell suite passes. Scientific and human review remains open.

## 0.28.0 — Phase 21 D24 Career, Higher Studies & Financial Growth batch — 2026-12-15

- Added 11 substantive bilingual D24 lessons across Explorer, Practitioner, Specialist and Researcher levels covering marine-career responsibilities, degree compatibility, skill gaps, higher studies, scholarships, employers, applications, portfolios, interviews, financial literacy and optional astronomy/aviation/space tracks.
- Added twelve source-dated career profiles, twelve study-programme records, five funding routes, twelve organization records, a five-tab `/careers` explorer, eleven original career-planning SVG visuals and the bounded `LAB-D24-RUNWAY` declared-input calculator.
- Added the D24 career evidence portfolio, official university/employer/scholarship source registry, schema/prerequisite/numerical/bilingual/project checks and explicit no-eligibility/no-salary/no-guarantee financial boundaries.
- All D24 records remain `needs-verification`; no surface is admissions advice, certification, job placement, salary forecast, investment tool or professional operational authorization. D25 is not started automatically.

## 0.27.0 — Phase 20 D23 Space Science & Exploration Technology batch — 2026-12-15

- Added 11 substantive bilingual D23 lessons across Explorer, Practitioner, Specialist and Researcher levels covering space environments, orbital mechanics, satellite orbits and coverage, launch vehicles, propulsion fundamentals, spacecraft subsystems, power, thermal control, communications, telemetry, attitude, guidance/navigation, payloads, Earth observation, space telescopes, planetary exploration, rovers, stations, human-spaceflight concepts, space weather, AI/Data Science and mission design.
- Added eleven original space-science SVG visuals and four bounded interactive laboratories for circular-orbit trends, satellite-coverage proxies, attitude-control response and planetary mission architecture.
- Added the D23 space evidence portfolio, NASA/ESA/ISRO/JAXA source records, schema/type extensions, prerequisite/numerical/bilingual/project checks and explicit launch, spacecraft-command, crew and autonomy boundaries.
- All D23 records remain `needs-verification`; no surface is a launch plan, propulsion construction guide, spacecraft command interface, crew procedure, mission-operation tool or autonomous-vehicle safety case. D24 is not started automatically.

## 0.26.0 — Phase 19 D22 Aviation & Aeronautical Science batch — 2026-12-15

- Added 11 substantive bilingual D22 lessons across Explorer, Practitioner, Specialist and Researcher levels covering aircraft history and types, atmosphere, air properties, four forces, airfoils, angle of attack, stability, control surfaces, propulsion, instruments, avionics, GNSS/INS, navigation, weather, ATM awareness, UAVs, safety culture, aviation AI and pilot/engineering/technical career distinctions.
- Added eleven original aviation SVG visuals and five bounded interactive laboratories for four-forces balance, airfoil/angle of attack, flight instruments, control-surface moments and simplified flight principles.
- Added the D22 aviation evidence portfolio, NASA/FAA/ICAO/DGCA source records, schema/type extensions, prerequisite/numerical/bilingual/project checks and aviation-specific safety/licensing boundaries.
- All D22 records remain `needs-verification`; no surface is certified flight training, aircraft/UAV operation, airspace clearance, maintenance authorization or an autonomous-vehicle safety case. D23 is not started automatically.

## 0.25.0 — Phase 18 D21 Astronomy & Astrophysics batch — 2026-12-15

- Added 11 substantive bilingual D21 lessons across Explorer, Practitioner, Specialist and Researcher levels covering cosmic scale, electromagnetic radiation, spectroscopy, telescopes, Solar System, Keplerian motion, gravitation, celestial coordinates/navigation awareness, stars, galaxies, nebulae, stellar evolution, HR diagrams, compact objects, exoplanets, cosmology, dark matter, dark energy, astrobiology, observational data and AI applications.
- Added 11 original astronomy SVG visuals and six bounded interactive laboratories for scale, spectroscopy, Solar System/orbits, celestial coordinates, HR diagrams and astronomy-data evidence audits.
- Added the synthetic astronomy teaching table, local license register, six offline standard-library Python examples, notebook, exercises/solutions and the D21 evidence portfolio.
- Added astronomy source records for NASA, IAU, USNO and ESA with explicit boundaries; all D21 records remain `needs-verification` and no surface is an ephemeris, telescope control, discovery validator, celestial-navigation aid or marine operational decision.
- Added D21 schema/prerequisite/numerical/bilingual tests and targeted browser coverage. D22 is not started automatically.

## 0.24.0 — Phase 17 D15 Marine Data Science & Scientific Computing batch — 2026-12-15

- Added 11 substantive bilingual D15 lessons across Foundation, Intermediate, Marine Data Science and Advanced Optional levels, covering Python/NumPy/Pandas, statistics, probability, regression, visualization, time series, forecasting, spatial analysis, interpolation, gridding, multidimensional arrays, uncertainty, reproducibility and scientific data management.
- Added source-scoped guidance for CSV, JSON, GeoJSON, GeoTIFF, NetCDF, HDF5, CF metadata, xarray, GeoPandas, Rasterio, SciPy, Matplotlib and Plotly, with CTD, ADCP, bathymetry, satellite, biodiversity, oxygen, chlorophyll and climate workflow connections.
- Added six bounded local data laboratories for filtering, visualization, interpolation, time series, bathymetry and uncertainty, plus 11 data-workflow visual records using original labelled SVG primitives.
- Added six CPU-oriented Python scripts, a complete notebook, exercises, solutions, a small synthetic marine table, a synthetic bathymetry grid, a provenance-labelled NOAA WOD teaching extract and a SHA-256/license register.
- Added the D15 role-based learning map and eight-deliverable practical specialization portfolio. All D15 content remains `needs-verification`; no plot, grid, forecast or model is presented as safe for navigation or operational marine decisions.

## 0.23.0 — Phase 16 D14 Artificial Intelligence for Ocean Exploration batch — 2026-12-15

- Added 11 substantive bilingual D14 lessons across Foundation, Intermediate, Marine Specialization and Advanced Optional levels, covering AI/ML foundations, leakage-aware validation, neural networks, computer vision, time series, anomaly detection, marine applications, edge AI, digital twins, multimodal/physics-informed learning and reproducible autonomous-science boundaries.
- Added 11 original AI workflow visuals and six bounded local laboratories for classification, object-detection concepts, underwater image enhancement, anomaly detection, model evaluation and educational grid path planning.
- Added six CPU-oriented Python examples, a Jupyter notebook, a synthetic marine-AI teaching table, a CC BY 4.0/license register and a six-deliverable practical specialization portfolio. No external marine imagery or sonar dataset is bundled.
- Added D14 schema/type/registry, prerequisite, numerical, source, bilingual-parity, project and Playwright coverage. All D14 records remain `needs-verification`; no educational model is presented as safe for autonomous vehicle operation.

## 0.22.0 — Phase 15 D20 Scientific Research & Expedition Planning batch — 2026-12-14

- Added 11 substantive bilingual D20 lesson packages covering scientific questions, study design, sampling, bias, uncertainty, reproducibility, ethics, permits, expedition planning and research communication.
- Added the local scientific glossary, paper-reading workspace, experiment-planning tool and educational expedition planner.
- Added 11 research-methods visuals, a provenance-labelled NOAA WOD teaching extract, the D20 practical portfolio and expanded schema, tests and review records.
- Kept all D20 content `needs-verification`; educational planning is explicitly separate from maritime operations, approvals and permits.

## 0.21.0 — Phase 14 D19 Diving, Safety & Expedition Readiness batch — 2026-12-14

- Added 11 schema-validated bilingual D19 lesson packages covering water confidence, snorkeling, recreational/scientific/commercial diving distinctions, diving physics, pressure, physiology, equipment identification, medical fitness, BOSIET/HUET awareness, PPE, hazard assessment, expedition preparation, fatigue, seasickness, environmental hazards, safety management, ethics and career readiness.
- Added 11 original safety SVG visual records, educational constant-density pressure and static buoyancy demonstrations, and a role-based career readiness conversation for survey, robotics, scientific-diving, commercial-diving and expedition-support contexts.
- Added checked NOAA, AAUS, OSHA, OPITO, DAN, IMCA, IMO, CDC, USCG and recreational-agency source records with explicit jurisdiction and medical limitations; no decompression schedules, unsupervised emergency procedures, medical clearance, certification or dive authorization were added.
- Added D19 schema/type/registry, numerical/source, bilingual-parity, safety-boundary and Playwright coverage; all D19 packages remain `needs-verification` pending human review.

## 0.20.0 — Phase 13 D13 Marine Biology, Ecology & Conservation batch — 2026-12-14

- Added 11 schema-validated bilingual D13 lesson packages covering marine biology terminology, ecosystems, food webs, plankton/nekton/benthos, coral and kelp habitats, adaptations, deep-sea organisms, chemosynthesis, biodiversity, taxonomy, sampling, eDNA, pollution, dead zones, microplastics, MPAs, conservation and ocean technology.
- Added 12 original ecological SVG visual records, a searchable source-scoped species encyclopedia with optional NOAA/USGS imagery and local fallbacks, bounded biodiversity and marine-sampling/eDNA laboratories, and a provenance-labelled synthetic biodiversity CSV.
- Added WoRMS, OBIS/UNESCO-IOC, NOAA, USGS and NOAA-hosted image source records with explicit limitations; no D13 record is published or scientifically reviewed.
- Added D13 schema, prerequisite, numerical/source, bilingual-structure, E2E and provenance validation coverage; all D13 claims remain queued for human review.

## 0.19.0 — Phase 12 D12 Offshore & Subsea Engineering batch — 2026-12-13

- Added 11 schema-validated bilingual D12 lesson packages covering offshore energy, oil and gas infrastructure, offshore wind, pipelines, cables, umbilicals, route surveys, seabed inspection, subsea positioning, IMR, ROV intervention, geotechnical/environmental surveys, logistics, commercial workflows, project documentation, safety culture, contractor interfaces, roles, rotations, career transitions and environmental/commercial trade-offs.
- Added 11 procedural subsea SVG visuals, a bounded route-survey scenario, a bounded infrastructure-inspection scenario and a clearly synthetic route/inspection CSV.
- Added checked BOEM, ICPC/UNEP-WCMC, IMCA, Fugro, Acteon and NOAA source candidates; no manufacturer specifications, salary figures, certification requirements or employer eligibility criteria were invented.
- Added D12 schema/type/registry, numerical/source, bilingual-parity, provenance and Playwright coverage; all D12 packages remain `needs-verification` pending human engineering, environmental, language, accessibility and safety-boundary review.

## 0.18.0 — Phase 11 D11 Research Vessels & Maritime Operations batch — 2026-12-13

- Added 11 schema-validated bilingual D11 lesson packages covering vessel types and anatomy, maritime terminology, bridge systems, navigation units, radar/AIS awareness, propulsion, vessel motion, dynamic positioning concepts, laboratories, deck equipment, cranes, winches, launch/recovery concepts, communications, weather, expedition organisation, crew roles, work rotations, safety culture and environmental responsibility.
- Added awareness-level SOLAS, STCW and MARPOL coverage using checked official IMO pages, with explicit non-certification and non-operational boundaries.
- Added source-scoped research-vessel cases for OceanXplorer, Falkor (too), R/V Atlantis, ORV Sagar Nidhi, NOAA Ship Okeanos Explorer and the Indian research-vessel fleet; no manufacturer or universal specifications are inferred.
- Added 11 procedural maritime SVG visuals, a searchable vessel/role encyclopedia, a lightweight cross-section tour, a bounded bridge/transit arithmetic laboratory, a deck-operation evidence-chain laboratory and one clearly synthetic voyage-watch CSV.
- Added D11 schema/registry, numerical/source, bilingual-parity, provenance and Playwright coverage; all D11 packages remain `needs-verification` pending human scientific, regulatory-scope, language, accessibility and safety-boundary review.

## 0.17.0 — Phase 10 D10 Oceanographic Instruments & Sensors batch — 2026-12-13

- Added 11 schema-validated bilingual D10 lesson packages covering instrument families, CTD and Niskin sampling, ADCP, Argo, drifting/moored buoys, tide and wave sensors, pressure/temperature/conductivity, oxygen, pH, fluorometry, turbidity, cameras, hydrophones, telemetry, data loggers, calibration, uncertainty, biofouling and observatories.
- Added seven procedural instrument SVG visuals, a searchable 23-entry equipment encyclopedia, and four bounded laboratories for CTD profiles, ADCP current bins, sensor calibration and buoy monitoring.
- Added checked NOAA Ocean Exploration, OOI, Argo, NOAA NDBC/Tides and Ocean Best Practices source candidates plus two clearly synthetic, locally bundled CTD/buoy datasets with units, quality labels and limitations; no manufacturer specifications or live products are inferred.
- Added D10 schema/registry, numerical/source, bilingual-parity, provenance and Playwright coverage; all D10 packages remain `needs-verification` pending human scientific, language, accessibility and field-boundary review.

## 0.16.0 — Phase 09 D09 Submarines & Manned Submersibles batch — 2026-12-13

- Preserved the complete D09 buoyancy reference lesson and added 10 schema-validated bilingual packages covering underwater-exploration history, submarines versus submersibles, HOVs, pressure and pressure-hull concepts, buoyancy/ballast/trim/stability, propulsion, depth sensing, navigation, communication, cockpit instrumentation, life-support principles, scientific observation, launch/recovery, safety culture, certification awareness, case studies, pilot pathways and human-exploration ethics.
- Added seven procedural submersible SVG visuals and four bounded laboratories: 3D component explorer, depth-pressure visualizer, static buoyancy demonstration and synthetic mission-observation simulator. Each carries a visible no-design/no-emergency/non-operational boundary.
- Added checked WHOI/NDSF, NOAA, OceanX, Triton, U.S. Naval History, ISRO and MoES source candidates; case-study status distinguishes Alvin, OceanX Nadir/Neptune, Limiting Factor, Trieste and MATSYA-6000 by dated source scope.
- Added an explicitly illustrative vehicle-status CSV and a six-deliverable human-exploration evidence portfolio; all D09 packages remain `needs-verification` pending human scientific, status-date, language, accessibility and safety-boundary review.
- Added schema, registry, numerical/source, bilingual-parity and Playwright coverage for D09; 22 unit tests and 24 browser tests pass.

## 0.15.0 — Phase 08 D08 Marine Robotics & Autonomous Systems batch — 2026-12-13

- Added 11 schema-validated bilingual D08 lesson packages covering ROVs, AUVs, USVs, underwater gliders, hybrid vehicles, architecture, buoyancy, propulsion, power, batteries, tethers, payloads, communications, telemetry, mission planning, localization, mapping, autonomy, ROS 2, simulation, reliability, careers and optional programming projects.
- Added seven procedural robotics SVG visual types and four bounded laboratories: qualitative vehicle comparison, component explorer, educational AUV mission planner and educational ROV movement simulator. All are explicitly educational and unsuitable for professional operator training, vehicle control, maintenance authorization or safety decisions.
- Added checked NOAA, WHOI, MBARI and ROS 2 source candidates, a clearly synthetic AUV mission CSV and a six-deliverable mission-analysis portfolio capstone with source/provenance boundaries.
- Added schema, registry, numerical, bilingual-parity, provenance and Playwright coverage; all D08 packages remain `needs-verification` pending human scientific, language and accessibility review.

## 0.14.0 — Phase 07 D07 Navigation & Positioning Systems batch — 2026-12-13

- Preserved the existing D07 M01 foundation and added 10 schema-validated bilingual lesson packages covering reference frames/time, GNSS/GPS/DGNSS/RTK, INS/dead reckoning, acoustic positioning, uncertainty/geodesy, Kalman/EKF concepts, integrated navigation, SLAM and autonomous mission-navigation research design.
- Added eight procedural navigation SVG visual types and seven bounded laboratories for GNSS positioning, dead reckoning, INS drift, DVL correction, acoustic triangulation, USBL/LBL geometry and scalar sensor fusion.
- Added checked GPS.gov, NOAA, WHOI and ESA Navipedia source candidates, a clearly synthetic multi-sensor underwater-navigation CSV and a six-deliverable simulated-navigation portfolio capstone with explicit non-operational boundaries.
- Added schema, registry, numerical, provenance, bilingual-parity and Playwright coverage; all D07 packages remain `needs-verification` pending human scientific, language and accessibility review.

## 0.13.0 — Phase 06 D06 Underwater Acoustics & Sonar batch — 2026-12-13

- Added 11 schema-validated bilingual D06 lesson packages covering wave quantities, underwater sound speed, profiles, refraction, reflection, absorption, scattering, Doppler, impedance, SOFAR, active/passive sonar, echosounders, imaging methods, acoustic communication, beam/coverage trade-offs, resolution, sonar equations, SNR, environmental impacts and research design.
- Added five procedural acoustic SVG visual types, seven bounded laboratories, a synthetic echo CSV and an acoustic-interpretation portfolio capstone. Visual and lab labels distinguish simplified geometry from real acoustic propagation and prohibit navigation/operational use.
- Added checked NOAA, DOSITS and WHOI source candidates plus registry, schema, numerical, bilingual-parity and Playwright coverage; all D06 packages remain `needs-verification` pending human scientific, language and accessibility review.

## 0.12.0 — Phase 05 D05 Satellite Remote Sensing batch — 2026-12-13

- Added 11 schema-validated bilingual D05 lesson packages covering electromagnetic radiation, spectral signatures, optical/thermal/microwave sensing, SAR, LiDAR, altimetry, orbits, four resolution types, preprocessing, atmospheric and water-column effects, classification, change detection, validation, marine applications and open Earth-observation workflows.
- Added five procedural satellite-observation SVG visual types and five bounded laboratories: spectral-band explorer, resolution comparison, false-colour composite, marine time-series analysis and direct-versus-derived observation dashboard.
- Added official checked source candidates for ESA Sentinel, USGS Landsat, NASA MODIS/Earthdata/SWOT, ISRO EOS-06/Oceansat-3, Google Earth Engine and Copernicus Marine, with current-status and account/access review queued.
- Added a clearly synthetic offline marine-observation CSV and a six-deliverable remote-sensing evidence portfolio capstone; no live imagery or external API is required by the core app.
- Added schema, registry, unit and Playwright coverage for D05 visuals, labs, synthetic provenance and capstone validation; all D05 packages remain `needs-verification` pending human review.

## 0.11.0 — Phase 05 D04 GIS & Geospatial Engineering batch — 2026-12-13

- Added 11 schema-validated bilingual D04 lesson packages covering GIS fundamentals, spatial thinking, vector/raster data, topology, spatial databases, CRS and projections, datum transformations, georeferencing, digitization, joins, buffers, overlays, interpolation, terrain, DEMs, 3D GIS, uncertainty, web mapping and marine spatial planning.
- Added five procedural geospatial SVG visual types and a bounded local GIS map explorer with selectable layers, coordinate inspection, style changes, measurements and simplified spatial operations.
- Added a local mixed-provenance GeoJSON layer pack: four observed WOD points plus clearly labelled illustrative coastline, protected-area, cable-route and bathymetry geometries; no illustrative feature is presented as an authority dataset.
- Added a six-deliverable GIS portfolio capstone covering coastline mapping, MPA overlay, bathymetric visualization, cable-route screening and ocean monitoring with explicit non-navigation/non-regulatory boundaries.
- Added checked QGIS, IETF GeoJSON, OGC GeoPackage/GeoTIFF, Esri Shapefile, PostGIS, Unidata NetCDF, Natural Earth, NOAA NCEI and GEBCO source candidates; all D04 records remain `needs-verification` pending human review.
- Added schema, registry, unit and Playwright coverage for D04 visuals, the local GIS laboratory, mixed-data provenance and capstone validation.

## 0.10.0 — Phase 05 D03 Hydrography & Ocean Mapping batch — 2026-12-13

- Added 11 schema-validated bilingual D03 lesson packages covering hydrography fundamentals, survey objectives, nautical charts, bathymetry, geodesy, datums, tidal and sound-speed corrections, positioning, motion compensation, single-beam, multibeam, side-scan, survey planning, coverage, calibration, uncertainty, QA/QC, point clouds, gridding, contours, classification, data management, GEBCO, Seabed 2030 and professional mapping case studies.
- Added a complete beginner-to-advanced hydrographic mapping capstone project with deliverables, rubric, source requirements and an explicit non-navigation safety boundary.
- Added seven bounded hydrography laboratories: survey line planning, beam coverage, tidal correction, sounding uncertainty, point-cloud cleaning, bathymetric gridding and 3D seabed visualization.
- Added five procedural hydrographic SVG visual types, a nine-row clearly synthetic sounding dataset and official IHO S-44/S-100/S-5A/S-5B, NOAA and GEBCO source candidates; all D03 records remain `needs-verification` pending human review.
- Added schema, registry, unit and Playwright coverage for D03 visuals, laboratories, dataset provenance and capstone validation.

## 0.9.0 — Phase 05 D02 Marine Geology & Geophysics batch — 2026-12-13

- Added 11 schema-validated bilingual D02 lesson packages spanning Earth structure, geological time, plate tectonics, continental drift, seafloor spreading, oceanic crust, marine landforms, sediments, turbidity currents, seismic, gravity, magnetic and sub-bottom methods, geohazards, hydrothermal vents, deep-sea minerals and reproducible interpretation.
- Added scientifically sourced case-study content for the Mariana Trench, Mid-Atlantic Ridge, Indian Ocean ridge/vent systems and hydrothermal vents, with explicit source and uncertainty boundaries.
- Added six bounded local SVG visual types with accessible animation controls and static fallbacks: plate tectonics, trench formation, sediment deposition, geological cross-section, synthetic seabed terrain and geophysical survey.
- Added an explicitly illustrative 3×3 seabed terrain CSV and dataset panel metadata; it is not presented as GEBCO data, certified bathymetry, a hazard forecast or a resource estimate.
- Added D02 schema/type, registry, unit and Playwright coverage; all D02 packages remain `needs-verification` pending human scientific, bilingual and accessibility review.

## 0.8.0 — Phase 05 D01 Oceanography & Ocean Science batch — 2026-12-13

- Added 11 schema-validated bilingual D01 lesson packages spanning exploration history, ocean basins and depth zones, seawater properties, stratification, circulation, waves, tides, tsunamis, ocean chemistry, carbon, climate, polar and deep-sea environments, observations, models and reproducible analysis.
- Added Indian, Arabian, Pacific, Atlantic, Arctic and Southern Ocean case studies plus hydrographic-survey, underwater-navigation and scientific-expedition applications.
- Added bounded local SVG visuals for ocean cross-sections, depth/pressure/temperature/salinity profiles, waves/tides, circulation and ocean processes with animation controls, static fallbacks and accessible descriptions.
- Added a four-row observed NOAA NCEI WOD sample extract with local CSV provenance, source metadata, a dataset table and explicit non-climatology limitations.
- Added ocean animation types and dataset schema/types, rendered provenance panels, and registry/unit/Playwright coverage; all D01 packages remain `needs-verification` pending human scientific, bilingual and accessibility review.

## 0.7.0 — Phase 05 D18 Electronics, Control & Instrumentation batch — 2026-12-12

- Added 11 schema-validated bilingual D18 lessons spanning circuit fundamentals, components, ADCs, embedded systems, Arduino/Raspberry Pi interfaces, telemetry, sampling, filtering, feedback, PID, state-space control, fault detection, calibration, marine connectors, corrosion, isolation, reliability and research-prototyping boundaries.
- Connected D18 to sonar, AUVs, ROVs, navigation systems, CTD/ocean monitoring and research-vessel telemetry.
- Added five bounded interactive laboratories with local controls, SVG visuals, bilingual calculations, static fallbacks, assumptions and limitations: circuit, sensor calibration, sampling, filtering and PID control.
- Added checked D18 source candidates from NIST, OpenStax, Arduino, Raspberry Pi, NOAA Ocean Exploration, University of Michigan and National Instruments; all packages remain `needs-verification` pending human review.
- Added registry, unit and Playwright coverage for D18 records and laboratory routes.

## 0.6.0 — Phase 05 D17 Applied Physics & Fluid Mechanics batch — 2026-12-12

- Added 11 schema-validated bilingual D17 lessons spanning mechanics, Newton’s laws, momentum, energy, torque, rotation, gravitation, fluid properties, hydrostatics, buoyancy, stability, viscosity, drag, continuity, Bernoulli, laminar/turbulent flow, Reynolds number, waves, sound, thermodynamics, heat transfer, optics, refraction, electricity, magnetism and physical-model validation.
- Connected D17 to underwater vehicles, research vessels, ocean currents, scientific instruments, aircraft and spacecraft.
- Added seven bounded interactive physics experiments with local inputs, SVG visuals, bilingual calculations, static fallbacks, assumptions and limitations.
- Added D17 source candidates from NIST, OpenStax, NASA Glenn and NOAA with access dates and explicit `needs-verification` review boundaries.
- Added registry and Playwright coverage for the D17 content and experiment routes.

## 0.5.0 — Phase 05 D16 Engineering Mathematics batch — 2026-12-12

- Added 11 schema-validated bilingual D16 lessons spanning quantities and units, algebra/functions/logarithms/trigonometry, vectors and frames, calculus, linear algebra/eigenvalues, differential equations/probability, numerical methods/regression, vector calculus/Fourier analysis, uncertainty/optimization, mathematical modelling and derivation review.
- Connected every D16 module to marine examples including sonar distance, vessel courses, bathymetry, pressure/sensor measurements, uncertainty and ocean data analysis.
- Added the reusable `MathLaboratory` renderer and eight bounded interactive laboratories with local controls, SVG visuals, bilingual results, static fallbacks, assumptions and limitations.
- Added D16 source candidates from NIST, OpenStax and NOAA with access dates and explicit `needs-verification` review boundaries.
- Added registry and Playwright coverage for the D16 content batch and calculus laboratory route.

## 0.4.0 — Phase 03 content engine and Phase 04 local learning infrastructure — 2026-12-12

- Added schema-driven bilingual lesson packages and Ajv 2020-12 runtime validation with malformed-content blocking.
- Added five `needs-verification` reference lessons for ocean pressure, buoyancy, sonar, geographical coordinates and underwater navigation.
- Added English, Hinglish and bilingual rendering, KaTeX equations, worked examples, accessible animation controls, lesson TOC/progress/navigation, assessments, flashcards and source boundaries.
- Added native IndexedDB v2 stores for progress, sessions, quiz results, bookmarks, notes, flashcards, goals, offline packages, backups and metadata.
- Added personal dashboard, prerequisite-aware recommendations, local study planner, lesson notes/bookmarks and data-safety export/import/recovery UI.
- Added installable web app metadata, versioned service-worker caches, offline fallback and explicit department package controls.
- Added storage-quota guards, package-version update state, partial-cache cleanup and transaction-completion guarantees.
- Added migration/backup validation fixtures and production Playwright coverage for offline package removal plus browser JSON export/import.

## 2026-12-12 — 0.3.0 / Phase 02 visual identity and application shell

- Added a production React/TypeScript/Vite shell with a lean locked dependency set.
- Created the original PELAGOS SVG wordmark, favicon and ocean-to-cosmos visual identity.
- Added procedural landing graphics: vessel silhouette, depth layers, bathymetric contours, signal path and orbital field.
- Added responsive navigation, mobile drawer, academic sidebar, breadcrumbs, global local search and route states.
- Added abyss and academic reading themes, local settings persistence and reduced-motion behavior.
- Added manifest-backed department directory/detail views and a design-system demonstration route.
- Added reusable scientific cards, lesson navigation, equation cards, diagrams, charts, technical tables, instrument panels, timelines and assessment components.
- Added Vitest and Playwright shell coverage; all final checks pass.

## 2026-12-12 — 0.2.0-foundation / Phase 01

- Reframed the repository as a blueprint-only Phase 01 foundation.
- Added reproducible 24-department curriculum generation and validation.
- Added 264 module-level lesson blueprint records with stable hierarchy IDs, prerequisites, study estimates, objectives, career relevance and source requirements.
- Added a validated academic dependency graph with 24 nodes and 41 edges.
- Added JSON Schema definitions for bilingual lessons, formulas, visuals, simulations, assessments, flashcards, references and practical projects.
- Added IndexedDB store design and migration strategy.
- Expanded architecture with routes, component boundaries, offline strategy, assets and testing approach.
- Removed the uncommitted P1 runtime scaffold so Phase 01 does not claim executable features.

## 2026-12-12 — 0.1.0-foundation

- Created permanent implementation rules and initial project governance documents.
- Created the first Git repository checkpoint: `ab970bb docs: establish PELAGOS project foundation`.

# 0.30.0 — Phase 30 production readiness audit — 2026-12-15

- Audited all 24 departments against the manifest: 264/264 lessons covered and schema-valid; corrected the D08 manifest/content level mismatch.
- Removed duplicate animation IDs, scoped conflicting D14 laboratory IDs, and added global content-ID tests.
- Added the functional `/notes` local notebook route for notes and bookmarks.
- Added production audit tooling, actual inventory counts, route checks, static-visual checks and explicit release warnings.
- Added GitHub Pages deployment configuration, SPA fallback, base-path-aware router/PWA/service-worker behavior and version 30 caches.
- Split lesson content into department chunks and removed lesson chunks from the initial modulepreload.
- Added production browser checks for routes, reduced motion, keyboard mobile navigation, offline shell and local notebook persistence.
- Status remains `PASS_WITH_REVIEW`; no scientific or professional claim is promoted to approved status.

