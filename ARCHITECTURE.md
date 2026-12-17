# PELAGOS — Technical Architecture

**Status:** Phase 30 production audit implemented with `PASS_WITH_REVIEW`; human scientific, privacy, accessibility, migration and deployment review remains
**Version:** 0.30.0
**Date:** 2026-12-17

## Lesson illustration registry · 2026-12-17

The lesson route passes the stable module ID and authored animation to `AnimationPlayer`. The module selects one of the 221 entries in `src/components/atlas/index.ts`. The other 43 records use `ProcessDiagram`. The atlas and notes load with the reader route.

- Each scene returns an SVG fragment and two named positions in a 640 × 340 coordinate system. The renderer manages theme variables, unique gradients, zoom, touch targets and keyboard controls.
- Only the player owns playback time. Step selection seeks to the corresponding fraction of the timeline. For other models, the illustration owns its independent adjustment. Inspecting pauses playback. Offscreen playback suspends and reduced motion offers discrete frames.
- Keep the scene, original notes and coverage tests in sync when changing this inventory. No learner schema, service worker or network dependency has been added.

## Rendering and offline delivery · 2026-12-16

- `Expedition` owns manual scene selection and a small canvas particle layer. The layer suspends offscreen, in a hidden document or with reduced motion. `FieldArt` selects a cover by stable department number. Local WebP and WOFF2 assets use the Vite base URL.
- `AnimationPlayer` separates continuous position from the nearest authored frame. `ProcessDiagram` covers 43 records. Controls support zoom, scrub, restart, speed, manual steps and reduced motion. A route boundary isolates load failures.
- The directory uses summary metadata. `lessonLoader` fetches one hashed JSON file and validates its ID and schema. Exams, full library tools, formulas and the offline assistant can request the full registry. Open those tools online before relying on them offline.
- The build hashes the worker template, shell and static dependencies. Shell and lesson caches are scoped by base path. Updates wait until all older clients close. A dismissible notice explains when to reopen. Activation removes prior shells in scope and preserves lesson data and IndexedDB. Package readiness checks current content hashes. `offline-fallback.html` is distinct from the download manager at `/offline`.

## Architecture principles

- Content, scientific models, presentation and private learner data are separate boundaries.
- Static hosting is the default deployment target; no backend is required for core study.
- A route or control is not complete until it has real behavior, an accessible state and tests.
- Heavy visualizations are lazy-loaded and must have a static/table fallback.
- Scientific claims, model assumptions, sources and review status travel with the content record.

## Phase 30 production hardening

- Vite keeps the bulk lesson registry out of the initial module preload. The individual reader fetches a single record on demand.
- `BrowserRouter` uses `import.meta.env.BASE_URL`; `public/404.html`, relative manifest URLs and a scoped version-30 service worker support GitHub Pages deep links and offline fallback behavior.
- `/notes` is a real local IndexedDB surface for notes and bookmarks; sidebar links are included in the route audit.
- `scripts/audit-production-readiness.mjs` is the release-gate inventory/schema/route/asset/static-fallback audit. It reports `PASS_WITH_REVIEW`, not scientific approval.

## Planned stack and dependency policy

- React + TypeScript + Vite.
- React Router with static-host fallback/rewrite documentation.
- Token-driven CSS or Tailwind, but not two overlapping styling systems without a measured need.
- JSON Schema-validated structured content; MDX is optional and must not own scientific truth.
- Native IndexedDB adapter or a small audited wrapper; schema migrations remain application-owned.
- Local search with MiniSearch or an equivalent small dependency after bundle measurement.
- SVG/Canvas first; Three.js/React Three Fiber only for meaningful low-detail 3D.
- KaTeX for equations; D3/Plotly only where native SVG/Canvas is insufficient.
- Vitest for unit/content/model tests; Playwright for route, responsive, accessibility and offline flows.
- PWA/service-worker tooling only when package update and learner-data preservation behavior is tested.

## Phase 29 runtime boundaries

- `src/data/assessmentCatalog.ts` derives lesson questions, practice examples, chapter tests, department exams and capstone links from validated content. It is the single source for configurable exam construction, numerical-tolerance evaluation, audit counts, weak-topic analysis and prerequisite-aware recommendations.
- `src/pages/AssessmentPage.tsx` owns setup, timed question navigation, local attempt persistence, answer explanations and subjective self-evaluation. It does not issue credentials or replace human marking.
- `src/lib/studyAssistant.ts` indexes bundled lesson prose, terminology and reference IDs for local search, cited excerpts and related lessons. It has no network dependency.
- `src/lib/aiTutor.ts` is an opt-in adapter for a user-configured HTTPS or localhost OpenAI-compatible endpoint. Configuration excludes secrets; a provider key is held only in component memory, redacted inputs are bounded, and local search remains the offline fallback.
- IndexedDB version 3 adds `examAttempts`; flashcard states carry interval/ease/quality metadata. Existing records are migrated in-place, and backup validation/import/restore accept earlier backup versions while rejecting future versions.

Exact versions are selected in the first executable phase and committed in a lockfile. Phase 01 has no runtime dependency installation.

## Repository organization

```text
AGENTS.md
PROJECT_BIBLE.md
PROJECT_STATE.md
CURRICULUM.md
CURRICULUM_INVENTORY.md
CONTENT_STANDARDS.md
DESIGN_SYSTEM.md
ARCHITECTURE.md
SIMULATION_MODELS.md
SOURCES.md
REVIEW_QUEUE.md
TASKS.md
VALIDATION.md
CHANGELOG.md
README.md

curriculum/
  manifest.json                 generated, validated academic blueprint
  summary.json                  lightweight runtime catalogue/search summary
  dependency-graph.json         department dependency graph

content/
  schema.json                   JSON Schema for all content record types
  README.md                     authoring boundary and status rules
  lessons/                      validated bilingual lesson packages
  formulas/                     formula records (future)
  visuals/                      diagram/animation metadata (future)
  simulations/                  model metadata and future shared models
  assessments/                  assessment records (future)
  flashcards/                   flashcard sets (future)
  references/                   source records (future)
  projects/                     practical project records (future)

data/
  INDEXEDDB_SCHEMA.md           user-data stores and migration policy

scripts/
  generate-curriculum.mjs
  validate-curriculum.mjs
  validate-dependency-graph.mjs
  validate-content-schema.mjs

src/                            React shell, routes, components, styles and preference/search utilities
e2e/                            Playwright shell checks
tests/                          future content/model/accessibility fixtures
public/
  favicon.svg                   original PELAGOS mark
  assets/                       future bundled fonts and static fallbacks
```

Generated curriculum output is reproducible from the generator. It is checked in so reviewers and static hosts can inspect the full manifest without running a build step.

## Route structure

Paths below are the target route structure. The shell, directory, department, settings, design-system, trust/academic overview and authored lesson routes are implemented incrementally; the D24 career explorer is available at `/careers`, while future reference-directory routes remain planned. The D12 lesson route now renders route-survey and infrastructure-inspection laboratories. `:id` values are validated stable IDs, not display names.

| Family | Routes | Required state |
|---|---|---|
| Entry | `/`, `/dashboard` | Cinematic landing; activity-based dashboard with explicit empty state |
| Catalogue | `/departments`, `/departments/:departmentId`, `/levels/:levelId`, `/modules/:moduleId`, `/chapters/:chapterId`, `/lessons/:lessonId`, `/curriculum`, `/knowledge-map` | Inventory, prerequisites, status and not-found handling |
| Labs | `/labs`, `/labs/:labId` | Model, units, controls, assumptions, limitations, static fallback |
| Reference | `/atlas`, `/species`, `/equipment`, `/vessels`, `/vehicles`, `/timeline`, `/library`, `/formulas`, `/glossary` | Source, date, license and offline availability metadata |
| Practice | `/projects`, `/quiz`, `/exams`, `/exams/:examId`, `/flashcards` | Automatic vs self-assessed boundaries and attempt history |
| Planning | `/planner`, `/notes`, `/bookmarks`, `/careers`, `/higher-studies` | Local data only by default, dated evidence for time-sensitive claims |
| Access | `/offline-assistant`, `/ai-tutor`, `/settings` | Retrieval citations, external-provider consent, language and motion preferences |
| Trust | `/about`, `/sources`, `/review-queue` | Methodology, source status and unresolved claims |

Static hosting must serve the application shell for deep links. Unknown IDs render a truthful not-found state. Unpublished content renders its status and does not pretend to be complete.

## Component architecture

```text
AppShell
├── SkipLink
├── Header / LanguageModeControl / Navigation
├── RouteErrorBoundary
└── PageFrame
    ├── DepartmentDirectory / DepartmentPage
    ├── CurriculumExplorer / PrerequisiteGraph
    ├── LessonPage
    │   ├── LessonHeader / ReviewBadge / ProgressControl
    │   ├── BilingualBlock / EquationCard / WorkedExample
    │   ├── ScientificFigure / SimulationPanel / PlaybackControls
    │   ├── AssessmentItem / Flashcard / NotesAndBookmark
    │   └── SourceList / Assumptions / Limitations
    ├── LaboratoryDirectory / LaboratoryPage
    ├── Dashboard / StudyPlanner / ProgressReport
    └── ReferenceDirectory / CareerRecords / OfflinePackageManager
```

Content components receive validated records and do not fetch sources or write IndexedDB directly. Pure model functions have no React, DOM, network or persistence imports. `src/data/learnerDb.ts` owns typed IndexedDB operations; feature components call repository functions rather than reaching into stores. A component must not render an enabled-looking control without behavior.

Authored content currently lives in `content/lessons/*.json`, while practical projects live in `content/projects/*.json`; records are validated at runtime with Ajv 2020-12 and lesson records are loaded through `src/content/registry.ts`. Invalid lesson records are excluded from the registry and render a truthful integrity error route. KaTeX and the lesson registry are lazy-loaded so the shell does not pay the lesson bundle cost on initial entry. D01 oceanography records include provenance-labelled dataset tables; D02 records add an illustrative terrain-grid dataset and geological visual types. D03 records add a synthetic sounding strip, hydrographic visual types and seven bounded mapping laboratories. D04 records add a mixed-provenance GeoJSON layer pack, geospatial visual types, a local map explorer and an educational GIS portfolio project. D05 records add official mission/data-service source references, a clearly synthetic CSV, five bounded remote-sensing laboratories and five procedural satellite-observation visual types; the app does not authenticate to or fetch live Earth-observation services. D06 records add official acoustics source references, a synthetic echo table, five procedural acoustic visual types and seven bounded pulse/propagation/resolution laboratories; the app does not model real acoustic propagation or provide navigation output. D07 records add official positioning source references, a synthetic multi-sensor navigation table, seven bounded positioning/fusion laboratories and eight procedural navigation visual types; the app does not provide operational navigation or a navigation-grade estimator. D08 records add official vehicle/software source references, a synthetic AUV mission table, seven procedural robotics visual types and four bounded robotics laboratories; `src/components/RoboticsLaboratory.tsx` owns the ROV, AUV planner, component explorer and qualitative comparison adapters, none of which are professional operator training or vehicle-control systems. D09 records add dated official submersible sources, a synthetic status table, seven procedural submersible visuals and four bounded human-exploration laboratories; `src/components/SubmersibleLaboratory.tsx` owns the component explorer, pressure proxy, static buoyancy model and synthetic observation timeline, none of which are pressure-hull design, life-support modification, emergency guidance, pilot training or certification. D16 mathematics, D17 physics and D18 electronics/control laboratory records remain content data. `src/components/MathLaboratory.tsx` owns only the bounded presentation/calculation adapter and exposes the model boundary to learners.

The D10 instrument batch adds official observing-source references, seven procedural instrument visuals, a searchable local equipment encyclopedia, CTD/ADCP/calibration/buoy laboratories and two clearly synthetic sensor datasets. `src/components/OceanographyLaboratory.tsx` owns the encyclopedia and bounded instrument adapters; no manufacturer specification, live data stream or field-operational result is inferred.

The D11 maritime batch adds official IMO and vessel-source references, eleven procedural maritime visuals, a searchable local vessel/role encyclopedia, a lightweight selectable cross-section tour, bridge/transit arithmetic and deck-operation evidence laboratories, and one clearly synthetic voyage-watch dataset. `src/components/MaritimeLaboratory.tsx` owns these adapters; no bridge display, navigation-grade calculation, lifting/launch authorization, DP capability or regulatory compliance decision is inferred.

The D12 offshore/subsea batch adds BOEM, ICPC/UNEP-WCMC, IMCA, operator-case and NOAA source references, eleven procedural subsea visuals, and two declared laboratory adapters in `src/components/SubseaEngineeringLaboratory.tsx`: a synthetic route-survey scenario and an infrastructure-inspection evidence scenario. Both use bounded local state and SVG/table fallbacks; no corridor, load, inspection flag, ROV concept, contractor role or environmental trade-off is an installation approval, integrity verdict, repair instruction, permit, navigation aid or professional training claim.

The D13 marine-biology batch adds WoRMS, OBIS/UNESCO-IOC, NOAA, USGS and NOAA-hosted image references, twelve procedural ecological visuals, a local source-scoped species catalogue and three declared laboratory adapters in `src/components/MarineBiologyLaboratory.tsx`: species encyclopedia, biodiversity explorer and marine sampling/eDNA. Remote imagery is optional and always has a local SVG fallback; catalogue ranges are teaching or source-scoped records, and no species label, AI output, eDNA signal, biodiversity metric or MPA fraction is a field inventory, abundance estimate, legal determination, permit or conservation decision.

The D19 diving-readiness batch adds official NOAA, AAUS, OSHA, OPITO, DAN, IMCA, IMO, CDC and USCG source references, eleven procedural safety visuals, and three declared laboratory adapters in `src/components/DivingLaboratory.tsx`: constant-density pressure, static buoyancy and role-based readiness prompts. All D19 surfaces stop at awareness and preparation; they do not provide decompression schedules, unsupervised emergency procedures, medical clearance, pressure-hull guidance, certification or dive authorization.

The D20 scientific-research batch adds official open-science, rigor, ocean-data, metadata, scholarly-reporting, permit and biodiversity-quality source references, eleven procedural research visuals and four declared local adapters in `src/components/ResearchLaboratory.tsx`: the scientific glossary, paper-reading workspace, experiment planner and educational expedition planner. The D20 registry also carries four rows transcribed from an official NOAA WOD sample output with explicit observed-data provenance and limitations, plus a practical research portfolio and report templates. These tools support learning and evidence planning; they do not verify a paper, approve a study, grant a permit, create a maritime route or provide operational expedition planning.

The D14 marine-AI batch adds scikit-learn, PyTorch, OBIS and NOAA source candidates with explicit scope-and-limitation text, eleven procedural AI workflow visuals in `AnimationPlayer.tsx`, and six declared local adapters in `src/components/AIMarineLaboratory.tsx`: toy classification, object-detection concepts, underwater image enhancement, anomaly detection, model evaluation and grid path planning. Six optional CPU Python examples and a notebook live under `examples/d14/`; `content/data/D14-marine-ai-synthetic.csv` is explicitly synthetic and its reuse conditions are recorded in `content/data/D14-DATASET-LICENSES.md`. These models support reasoning about marine AI; they do not establish observations, grant dataset permission, replace qualified review or make an educational model safe for autonomous vehicle operation.

The D15 marine-data batch adds NOAA WOD, GEBCO, OBIS, Copernicus Marine, Argo, CF, xarray, GeoPandas and NetCDF source records with explicit scope-and-license text, eleven data-workflow visuals using existing semantic SVG primitives, and six declared local adapters in `src/components/MarineDataScienceLaboratory.tsx`: filtering, profile visualization, interpolation, time-series analysis, bathymetry and uncertainty. Six CPU Python examples, a notebook, exercises and solutions live under `examples/d15/`; the local synthetic table, synthetic grid and four-row NOAA teaching extract are documented with status, limitations and SHA-256 values. These surfaces teach observation-to-evidence workflows; they do not create observations, certify grids, forecast conditions, establish causation or authorize navigation/operations.

The D21 astronomy batch adds NASA, IAU, USNO and ESA source records with explicit scope text, eleven original astronomy SVG visuals and six declared local adapters in `src/components/AstronomyLaboratory.tsx`: scale conversion, spectroscopy, Solar System/orbit comparison, celestial coordinates, HR diagram reasoning and a synthetic astronomy-data/AI audit. Six standard-library CPU examples, a notebook, exercises and solutions live under `examples/d21/`; the local table is synthetic and its reuse conditions are documented in `content/data/D21-DATASET-LICENSES.md`. These surfaces teach astronomy evidence and model boundaries; they do not provide telescope control, ephemerides, discoveries, celestial navigation, spacecraft routing or marine operations.

The D22 aviation batch adds NASA aeronautics, FAA, ICAO and DGCA source records with explicit jurisdiction and safety scope, eleven original aviation SVG visuals and five declared local adapters in `src/components/AviationLaboratory.tsx`: four-forces, airfoil, flight-instrument, control-surface and simplified flight-principles models. These surfaces teach aircraft physics, systems, navigation awareness, safety culture and career boundaries; they do not provide certified flight training, aircraft operation, airspace clearance, UAV permission, maintenance authorization or an autonomous-vehicle safety case.

The D23 space batch adds NASA, ESA, ISRO and JAXA source records with explicit mission-status and safety scope, eleven original space-science SVG visuals and four declared local adapters in `src/components/SpaceLaboratory.tsx`: circular-orbit trends, satellite-coverage proxy, single-axis attitude response and planetary mission architecture. These surfaces teach space environments, orbital mechanics, launch and propulsion fundamentals, spacecraft subsystems, power, communications, telemetry, attitude, navigation, payloads, planetary exploration, space weather, AI and mission design; they do not provide launch construction, propulsion hardware guidance, spacecraft command, crew procedures, mission operations or an autonomous-vehicle safety case.

The D24 career batch adds source-dated role, skill, study-programme, scholarship and organization records in `src/data/careers.ts`, a lazy `/careers` route in `src/pages/CareerPage.tsx`, eleven career-planning SVG surfaces in `AnimationPlayer.tsx`, and one declared local adapter (`LAB-D24-RUNWAY`) for a user-input runway calculation. The five tabs separate role profiles, skill-gap self-audit, dated higher-study/funding records, application roadmaps and financial literacy. Official pages are evidence candidates rather than universal requirements; the UI labels records as checked/needs-review/unverified, uses no salary estimates, and never turns a degree into automatic eligibility or a budget model into financial advice.

## Offline and PWA strategy

1. Cache the small application shell and bundled essential assets with the versioned `public/sw.js` service worker.
2. Offer explicit department/content-package downloads with package version, byte estimate, last-review date and offline coverage.
3. Store explicit authored department packages in Cache Storage and the `offlinePackages` IndexedDB store; never silently download a large dataset.
4. Keep private progress, notes, bookmarks and preferences in IndexedDB; service-worker updates never clear them.
5. External maps, live data, paper links and optional AI degrade to a cited offline explanation; the built shell does not require them.
6. Provide internal recovery points and JSON export/import before public release; imports validate and create a safety copy first.
7. PWA installability is useful but not a prerequisite for reading core content after an explicit package download.

## Asset organization

- `public/assets/fonts/` — bundled, licensed fonts with fallbacks.
- `public/assets/icons/` — small SVG icons with accessible labels.
- `content/visuals/` — metadata and source/credit records; media files are package-scoped.
- `content/diagrams/` — authored SVG diagrams and static fallbacks.
- `content/simulations/` — model metadata; code lives in `src/simulations/` later.
- `content/data/` — small, licensed, provenance-labelled teaching datasets.
- `public/assets/illustrations/` — original illustrations only, with alt text in content metadata.

No remote font, CDN script, map tile or paid SDK is a requirement for core learning. Asset licenses and package sizes are release-gate evidence.

## Testing approach

- **Manifest:** duplicate IDs, required fields, source requirements, prerequisite resolution and department count.
- **Graph:** missing nodes, self-edges, cycles and topological ordering.
- **Schema:** JSON Schema structure plus fixture validation for each content type.
- **Scientific models:** pure equation tests, unit/limit fixtures and numerical examples.
- **Laboratories:** parameter bounds, deterministic result calculations, accessible labels, static SVG fallback and explicit assumption/limitation records.
- **Bilingual parity:** objective count, equation IDs, numerical values, units and required sections match across languages.
- **Repositories:** migration fixtures, export/import round trip, preservation of unknown fields and no deletion on update.
- **UI unit/component:** keyboard states, language mode, review badges, assessment grading boundaries and empty/error states.
- **Playwright:** deep links, responsive widths, reduced motion, offline package state and no-data dashboard state.
- **Manual scientific review:** source passage, assumptions, uncertainty, safety boundary, translation quality and accessibility fallback.

## Performance and safety budgets

Measure initial shell size, route transition time, memory, simulation frame rate and offline package size on the target MacBook Air M1 with 8 GB RAM. Lazy-load maps and 3D. A simulator that cannot explain its model or has no static fallback cannot be published. Safety-adjacent content is educational awareness only and never operational certification.

