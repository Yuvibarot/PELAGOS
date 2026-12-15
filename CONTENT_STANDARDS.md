# PELAGOS — Content and Assessment Standards

**Status:** Authoring contract backed by `content/schema.json`; 264 lessons are `needs-verification`, none published; Phase 30 production audit is active
**Version:** 0.30.0

## Lesson completeness contract

Every substantive lesson must have:

- stable lesson ID, department, level, module and chapter;
- title, status, difficulty, estimated duration and last-reviewed date;
- prerequisite concept IDs and cross-department prerequisite lesson IDs;
- learning objectives;
- intuitive introduction;
- complete English explanation;
- complete natural Roman-script Hinglish explanation;
- terminology and definitions;
- detailed theory, formulas and variable/unit explanations where relevant;
- worked numerical example where applicable;
- diagrams/illustrations and animation specification or a justified static alternative;
- real-world applications and scientific equipment examples;
- misconceptions, assumptions and limitations;
- career relevance with role classifications;
- knowledge checks, practice exercises and revision summary;
- flashcards;
- authoritative references and source-review record.

Advanced lessons additionally require deeper mathematics, technical limitations, realistic case studies and relevant research literature.

## Phase 29 assessment and learning-intelligence contract

Every lesson assessment, flashcard and worked example must remain reachable from the validated lesson registry. Chapter tests and department examinations are derived records, not duplicate answer keys. Department capstones must carry prerequisites, deliverables, an educational rubric, source requirements and a safety/operational boundary.

Automatic assessment may compare exact categorical answers or numeric answers within the authored tolerance. It must show the explanation and tolerance after submission, preserve the question and attempt locally, and never imply professional accreditation. Scenario, reviewer-assessed and other subjective work must show a model answer or rubric and require learner self-evaluation or qualified human review; it must not claim human-level automated evaluation.

Weak-topic analysis and daily recommendations may use only recorded quiz results, flashcard due dates, reading progress and declared prerequisites. Empty evidence must produce an explicit empty state rather than invented statistics. Spaced-repetition scheduling is a local study aid, not a guarantee of retention.

The offline study assistant may quote only bundled local content with lesson and reference identifiers. Optional external AI is disabled by default, receives data only after explicit user action, must warn against secrets/private notes/credentials, and must degrade to local search when offline or unavailable.

Marine-robotics lessons must distinguish ROV/AUV/USV/glider/hybrid examples from universal specifications, declare link, power, payload, localization and supervision assumptions, and state that browser simulators are educational models rather than professional operator training, maintenance authorization, vehicle certification or safety-critical control.

Submersible lessons must distinguish submarines, submersibles, HOVs, ROVs, AUVs and support-vessel systems; label historical, operational and in-development vehicles with a dated source; keep pressure, buoyancy, trim, life-support and certification explanations conceptual; and state that browser visuals and laboratories are not pressure-hull design, pilot qualification, emergency guidance, life-support modification or operational authorization.

Research-vessel lessons must distinguish shipboard roles, vessel capabilities and source-scoped case studies from universal specifications; define port/starboard, nautical miles and knots; explain bridge, deck, laboratory, control-room, propulsion, motion, DP, communications, weather and data handoff concepts; keep SOLAS/STCW/MARPOL at awareness level; and state that browser visuals, bridge arithmetic, deck sequences and vessel comparisons are not navigation guidance, watchkeeping qualification, lifting/launch authorization, DP capability evidence or regulatory compliance advice.

Offshore and subsea lessons must distinguish pipelines, power and telecommunications cables, umbilicals, structures, foundations, moorings, route corridors, geotechnical investigations, environmental surveys, inspection/maintenance/repair and ROV intervention; state which observations are measured, derived, synthetic or source-scoped; and explain contractor interfaces, project records, risk, environmental/commercial trade-offs and career roles without inventing salaries, certifications, eligibility or universal rotations. Route-survey and infrastructure-inspection laboratories must remain educational, synthetic or bounded models: they are not installation approvals, navigation plans, construction drawings, integrity verdicts, repair instructions, ROV operator training or environmental permits.

## Canonical content record

The implementation may serialize this as JSON, YAML or MDX frontmatter, but it must validate to the following presentation-independent shape:

```ts
type ReviewStatus =
  | 'planned' | 'draft' | 'needs-verification'
  | 'scientifically-reviewed' | 'published' | 'retired';

interface LessonRecord {
  id: string;
  title: string;
  departmentId: string;
  levelId: string;
  moduleId: string;
  chapterId: string;
  status: ReviewStatus;
  difficulty: 'introductory' | 'intermediate' | 'advanced' | 'research';
  estimatedMinutes: number;
  prerequisites: Array<{ id: string; kind: 'concept' | 'lesson'; reason: string }>;
  objectives: Array<{ id: string; en: string; hinglish: string }>;
  language: {
    en: LessonBody;
    hinglish: LessonBody;
  };
  terminology: Array<{ term: string; definitionEn: string; definitionHinglish: string }>;
  equations: Array<EquationRecord>;
  examples: Array<WorkedExample>;
  media: Array<MediaRecord>;
  applications: string[];
  equipment: string[];
  misconceptions: Array<{ misconception: string; correction: string }>;
  assumptions: string[];
  limitations: string[];
  careerRelevance: Array<CareerRelevance>;
  exercises: Array<ExerciseRecord>;
  revisionSummary: { en: string[]; hinglish: string[] };
  flashcards: Array<FlashcardRecord>;
  references: Array<ReferenceRecord>;
  review: ReviewRecord;
}
```

The Phase 03 runtime representation uses localized titles and full inline arrays for media, animations, assessments, flashcards and references. `content/schema.json` is authoritative for the exact JSON shape. `src/content/validator.ts` compiles the draft 2020-12 schema with Ajv and the registry excludes invalid records instead of rendering them silently.

Every text field shown to learners must have an English and Hinglish value unless the field is a proper name, equation, unit or source title. Hinglish is Roman-script Hindi naturally mixed with English scientific vocabulary; it is not word-for-word translation.

## Equations and numerical examples

Equations use a safe math renderer such as KaTeX after content validation. Each variable must have a name, symbol, unit and context. Examples must show known values, unit conversion, substitution, result, significant-figure choice and interpretation. If a formula is a simplified model, label it in the equation caption and limitations.

## Media and animation contract

Each visual record states its educational purpose, caption, alt text, source/credit and static fallback. Animation records state the mechanism being explained, controls (play, pause, restart, step forward/back and speed where meaningful), reduced-motion behavior and model limitations. A decorative animation without a learning purpose is rejected.

## Assessment contract

Supported formats:

- single-choice and multiple-answer;
- true/false;
- numeric with unit and tolerance;
- matching;
- diagram identification;
- scenario-based;
- descriptive with model answer and rubric;
- practical assignment;
- department examination and capstone.

Each item must include a rationale for every answer path, difficulty, prerequisite links, source/author note and grading mode. Auto-graded and self-assessed work must be visibly distinguished. Subjective work is never described as human-level automatically graded.

## Review workflow

1. Author drafts the English scientific explanation and source candidates.
2. A bilingual pass creates Hinglish with parity checks for objectives, numbers, units and equations.
3. Scientific review checks claims, scope, calculations, sources and uncertainty.
4. Accessibility review checks headings, alt text, captions, keyboard flow and reduced motion.
5. QA checks schema, links, IDs, prerequisites, rendering and offline packaging.
6. Only then may status advance to `Published`.

## Quality gates

- No orphaned lesson, concept, asset, source or prerequisite reference.
- No duplicate stable IDs.
- English/Hinglish objective and numerical parity.
- No unreviewed claim labeled as established or operational guidance.
- No empty “complete” section, fake statistic or invented citation.
- All units use SI where applicable and state conversions when other conventions appear.
- Career, salary, scholarship and admissions information carries source date and eligibility caveats.

## Schema authority

The machine-readable contract is [`content/schema.json`](content/schema.json). It covers lesson, formula, visual, simulation, assessment, flashcard-set, reference and practical-project records. This JSON Schema validates structure; it does not by itself establish scientific truth or translation quality. Those remain human review gates.

## Phase 04 learner-data boundary

Lesson content is immutable package data. Completion, progress, study sessions, quiz attempts, bookmarks, notes, flashcard review state, goals, offline package records and backups belong to the versioned local IndexedDB layer. Content components call typed repositories; content JSON never embeds private learner data. Dashboard numbers are derived from stored records and empty states are shown when no activity exists.

## Phase 13 D13 biology boundary

D13 records must distinguish taxonomy, observation, habitat, depth range, adaptation, proxy, interpretation and conservation decision. WoRMS, OBIS/UNESCO-IOC, NOAA, USGS and profile sources are cited with scope-and-limitation text. Species ranges are teaching or source-scoped records; remote imagery is optional and must retain credit plus a local fallback; eDNA signals, AI-assisted labels and biodiversity metrics are not direct censuses or legal determinations. The species encyclopedia, biodiversity explorer and marine sampling laboratories are educational and unsuitable for field inventory, species handling, environmental approval, protected-status decisions or management authorization.

## Phase 14 D19 diving-readiness boundary

D19 records must distinguish water confidence, recreational certification, scientific-diving authorization, commercial-diving qualification, offshore survival awareness, medical fitness and operational authorization. NOAA, AAUS, OSHA, OPITO, DAN, IMCA, IMO, CDC and USCG references are cited with scope-and-limitation text. Pressure and buoyancy interactives are educational models only; the readiness checklist is a role-specific preparation conversation. No package may provide decompression schedules, unsupervised emergency procedures, medical clearance, pressure-hull guidance, certification or dive authorization.

## Phase 15 D20 scientific-research boundary

D20 records must distinguish research questions, hypotheses, observations, derived values, interpretations, sampling frames, bias, uncertainty, reproducibility, metadata, data-management decisions, ethics, permits and maritime operations. UNESCO, NIH, NOAA NCEI, IOOS, Ocean Best Practices, ICMJE, NOAA Fisheries and OBIS references are cited with scope-and-limitation text. The glossary, paper-reading workspace, experiment planner, expedition planner and four templates are educational local tools: they do not approve a study, grant a permit, verify a paper, create a vessel route, set a weather window, authorize a launch, provide a watch plan or make a data-access decision. Observed extracts must preserve provenance and limitations; synthetic and illustrative examples must remain visibly labelled.

## Phase 16 D14 artificial-intelligence boundary

D14 records must name the mathematical foundation, intuition in English and Hinglish, marine application, dataset/provenance and license requirement, input/output, algorithm family, metric, failure modes, environmental and operational limits and relevant careers. Train/test, cross-validation and preprocessing guidance must prevent leakage; group, site, expedition, sensor and time splits must match the scientific generalization question. Synthetic examples must remain synthetic, optional external data must be checked record-by-record, and metrics must not be framed as safety probabilities. The six AI laboratories and CPU examples are educational; enhancement cannot restore unmeasured information, predictions are not measurements, and grid planning is not safe for autonomous vehicle operation. Advanced topics such as multimodal learning, domain adaptation, self-supervision, physics-informed learning, uncertainty estimation, foundation models and autonomous scientific exploration must expose assumptions and transfer limits rather than imply deployment readiness.

## Phase 17 D15 marine-data boundary

D15 records must name the measured or derived quantity, unit, coordinate/time support, sampling unit, data status, source, license/attribution, metadata convention, quality or missingness rule, uncertainty and reproducibility boundary in English and Hinglish. Format teaching must distinguish CSV, JSON, GeoJSON, GeoTIFF, NetCDF and HDF5 representations from the scientific meaning of a variable; CF-style metadata, xarray, GeoPandas, Rasterio, SciPy, Matplotlib and Plotly are tools with assumptions, not evidence or quality certificates. CTD, ADCP, bathymetry, satellite, biodiversity, oxygen, chlorophyll and climate workflows must retain processing level, quality flags and observation/derived/modelled distinctions. Interpolation is not observation, correlation is not causation, a forecast is not a measurement, and a smooth grid is not a chart or navigation surface. The six local laboratories, bundled files, notebooks and capstone are CPU-scale educational material; external NOAA WOD, GEBCO, OBIS, Copernicus Marine and Argo data require product-level metadata, terms, attribution and quality checks.

## Phase 18 D21 astronomy boundary

D21 records must distinguish astronomical units, light-years and parsecs; electromagnetic observations; calibrated images/spectra; catalogue values; derived products; model-dependent inferences; hypotheses and unknowns. Celestial coordinates must state frame, epoch/time context and observer dependence. Keplerian and gravitation examples must identify the two-body or other simplifications, while HR, stellar-evolution, compact-object, exoplanet and cosmology language must not collapse evidence into a single certainty label. Dark matter, dark energy, biosignatures and AI-assisted classifications require explicit distinction between observed pattern, model component, candidate interpretation, alternative explanation and open hypothesis. The local table is synthetic, archive candidates are not bundled, and the six laboratories, eleven visuals, CPU scripts, notebook and portfolio are educational only: no surface is a telescope control, ephemeris, celestial-navigation aid, discovery validator, spacecraft route, planetary-protection decision or marine operational tool.

## Phase 19 D22 aviation boundary

D22 records must distinguish aircraft history and types, atmosphere and air properties, aerodynamic forces, airfoils, angle of attack, stability, control surfaces, propulsion, instruments, avionics, navigation, weather, ATM awareness, UAVs, safety culture and professional pathways. Equations must declare units, reference frames, aircraft/flow conditions and the point where a simplified model ceases to be accurate. Pilot licensing, aeronautical engineering, avionics, maintenance and UAV/autonomy roles are related but not interchangeable; current eligibility and licensing claims require the applicable aviation authority and date. The five laboratories and eleven visuals are educational SVG/state models only: no surface is certified flight training, an aircraft or UAV operating procedure, airspace clearance, maintenance authorization, flight-test approval, airworthiness decision or autonomous-vehicle safety case.

## Phase 20 D23 space-science boundary

D23 records must distinguish space environment, orbit state, launch vehicle concept, propulsion principle, spacecraft bus, payload, power, thermal control, communications, telemetry, attitude, orbit determination, planetary mobility, space weather, AI inference and mission authority. Equations must declare reference body, frame, epoch, units and model boundary; mission status and future activity claims require an official dated source. NASA, ESA, ISRO and JAXA examples are source-scoped and do not establish universal spacecraft architectures. The four laboratories and eleven visuals are educational SVG/state models only: no surface provides launch construction, propellant formulation, pressure-system work, spacecraft command, crew emergency procedure, landing guidance, mission tasking, flight approval or an autonomous-vehicle safety case.

## Phase 21 D24 career, higher-studies and financial boundary

D24 records must distinguish role description, vacancy-specific evidence, workplace, sea exposure, programming, hardware expectations, qualifications, supervised training, physical context, entry pathway, transferable skill and limitation. An AI/Data Science degree must never be treated as automatic eligibility for a marine role, postgraduate programme, regulated activity, scholarship or employer. Every current admission, scholarship, employer and organization claim must carry an official source URL, access date, scope note and review status; programme pages and vacancies are not universal requirements. Budget examples must use declared inputs, show missing costs and avoid invented salary figures, market statistics, investment returns or exceptional-income promises. MEXT, DAAD, Erasmus Mundus, GATE and research-assistantship language must distinguish a route being available from an award being confirmed. The five-tab career explorer, eleven SVGs, skill-gap checklist and `LAB-D24-RUNWAY` are educational planning aids: they do not provide admissions, immigration, medical, legal, employment-placement or financial advice, certification, sea-service authorization, job eligibility or operational training. Astronomy, aviation and space pathways remain optional and must retain their own domain and licensing boundaries.

