export type ReviewStatus =
  | 'planned'
  | 'draft'
  | 'needs-verification'
  | 'scientifically-reviewed'
  | 'published'
  | 'retired';

export type LanguageMode = 'english' | 'hinglish' | 'bilingual';

export interface LocalizedText {
  en: string;
  hinglish: string;
}

export interface LessonSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LessonBody {
  introduction: string;
  sections: LessonSection[];
}

export interface Prerequisite {
  id: string;
  kind: 'concept' | 'lesson' | 'module' | 'skill';
  reason: LocalizedText;
}

export interface EquationVariable {
  symbol: string;
  name: LocalizedText;
  unit: string;
  meaning: LocalizedText;
}

export interface EquationRecord {
  id: string;
  latex: string;
  caption: LocalizedText;
  modelType: 'simplified' | 'standard' | 'empirical' | 'hypothesis';
  variables: EquationVariable[];
}

export interface WorkedExample {
  id: string;
  title: LocalizedText;
  knownValues: LocalizedText[];
  steps: LocalizedText[];
  result: LocalizedText;
  interpretation: LocalizedText;
  significantFigures: LocalizedText;
}

export type MediaKind = 'annotated-diagram' | 'interactive-animation' | 'static-figure' | 'chart' | 'map';

export interface MediaRecord {
  id: string;
  kind: MediaKind;
  purpose: LocalizedText;
  caption: LocalizedText;
  altText: LocalizedText;
  staticFallback: LocalizedText;
  sourceCredit: string;
  animationId?: string;
}

export interface AnimationFrame {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  value?: number;
}

export interface AnimationRecord {
  id: string;
  type: 'pressure-column' | 'buoyancy-forces' | 'sonar-echo' | 'coordinate-grid' | 'navigation-fusion' | 'navigation-reference-frames' | 'gnss-constellation' | 'dead-reckoning-track' | 'ins-drift' | 'acoustic-triangulation' | 'navigation-uncertainty' | 'sensor-fusion' | 'robotic-vehicle-families' | 'robotic-architecture' | 'robotic-sensor-payload' | 'robotic-mission-planning' | 'robotic-autonomy-loop' | 'robotic-ros2-pipeline' | 'robotic-reliability' | 'physics-process' | 'ocean-cross-section' | 'depth-profile' | 'wave-tide' | 'circulation-map' | 'ocean-process' | 'plate-tectonics' | 'trench-formation' | 'sediment-deposition' | 'geologic-cross-section' | 'seabed-terrain' | 'geophysical-survey' | 'survey-line-plan' | 'beam-coverage' | 'tidal-correction' | 'point-cloud-grid' | 'chart-production' | 'gis-layer-stack' | 'projection-distortion' | 'spatial-overlay' | 'terrain-analysis' | 'map-layout' | 'em-spectrum' | 'sensor-orbit' | 'preprocessing-pipeline' | 'radiative-transfer' | 'validation-matrix' | 'acoustic-waveform' | 'sound-speed-profile' | 'sonar-pulse-echo' | 'sonar-beam-fan' | 'acoustic-propagation' | 'submersible-history' | 'submersible-architecture' | 'submersible-pressure' | 'submersible-buoyancy' | 'submersible-mission' | 'submersible-safety' | 'submersible-observation' | 'instrument-families' | 'ctd-profile' | 'sensor-response' | 'adcp-current' | 'sampling-payload' | 'instrument-quality' | 'instrument-calibration' | 'instrument-observatory' | 'vessel-types' | 'vessel-anatomy' | 'bridge-systems' | 'radar-ais' | 'vessel-motion' | 'deck-operations' | 'research-lab' | 'expedition-organization' | 'research-lab' | 'expedition-organization' | 'safety-environment' | 'maritime-regulations' | 'vessel-case-studies' | 'subsea-infrastructure' | 'offshore-wind-survey' | 'cable-route-survey' | 'pipeline-system' | 'subsea-positioning' | 'inspection-workflow' | 'rov-intervention' | 'geotechnical-investigation' | 'environmental-monitoring' | 'risk-integrity' | 'case-study-tradeoff' | 'marine-food-web' | 'ecosystem-cross-section' | 'plankton-nekton-benthos' | 'coral-kelp-habitat' | 'animal-adaptations' | 'vent-chemosynthesis' | 'biodiversity-branching' | 'species-identification' | 'edna-sampling' | 'pollution-pathways' | 'marine-protected-area' | 'marine-technology-biology' | 'dive-water-confidence' | 'dive-pressure-physiology' | 'dive-equipment' | 'dive-hazard-matrix' | 'dive-team-communication' | 'dive-medical-fitness' | 'dive-risk-barriers' | 'dive-human-factors' | 'dive-training-path' | 'dive-expedition-prep' | 'dive-career-readiness' | 'research-question-loop' | 'research-observation-cycle' | 'research-field-evidence' | 'research-experiment-design' | 'research-sampling-metadata' | 'research-expedition-team' | 'research-bias-uncertainty' | 'research-reproducible-workflow' | 'research-communication' | 'research-proposal-synthesis' | 'research-open-ethical-science' | 'ai-scientific-boundary' | 'ai-data-label-loop' | 'ai-responsible-automation' | 'ai-supervised-learning' | 'ai-computer-vision' | 'ai-time-series' | 'ai-deep-representation' | 'ai-domain-shift' | 'ai-edge-inference' | 'ai-physics-informed' | 'ai-reproducible-research' | 'data-science-workflow' | 'data-cleaning-lineage' | 'data-format-stack' | 'data-eda-cycle' | 'data-statistics-distribution' | 'data-time-series' | 'data-spatial-grid' | 'data-multidimensional' | 'data-uncertainty' | 'data-reproducibility' | 'data-role-map' | 'aviation-history' | 'aircraft-types' | 'atmosphere-pressure' | 'four-forces' | 'airfoil-flow' | 'stability-control' | 'propulsion-performance' | 'flight-instruments' | 'navigation-weather' | 'aviation-safety' | 'aviation-research' | 'space-environments' | 'orbital-mechanics' | 'launch-vehicles' | 'spacecraft-systems' | 'space-power-communications' | 'attitude-control' | 'space-navigation' | 'space-payloads' | 'planetary-exploration' | 'space-autonomy' | 'mission-design' | 'career-map' | 'study-pathway' | 'skill-gap' | 'scholarship-funding' | 'portfolio-evidence' | 'interview-loop' | 'financial-planning' | 'research-career' | 'learning-plan' | 'astronomy-career' | 'aviation-career' | 'space-career';
  title: LocalizedText;
  mechanism: LocalizedText;
  controls: Array<'play' | 'pause' | 'restart' | 'step-forward' | 'step-back' | 'speed'>;
  frames: AnimationFrame[];
  reducedMotion: LocalizedText;
  staticFallback: LocalizedText;
  limitations: LocalizedText[];
}

export type LaboratoryKind =
  | 'vector-addition'
  | 'coordinate-transform'
  | 'trigonometry'
  | 'differentiation'
  | 'integration'
  | 'probability-distribution'
  | 'regression'
  | 'measurement-uncertainty'
  | 'hydrostatic-pressure'
  | 'buoyancy'
  | 'fluid-flow'
  | 'drag'
  | 'waves'
  | 'refraction'
  | 'rotational-motion'
  | 'circuit'
  | 'sensor-calibration'
  | 'sampling'
  | 'filtering'
  | 'pid-control'
  | 'survey-line-planning'
  | 'beam-coverage'
  | 'tidal-correction'
  | 'sounding-uncertainty'
  | 'point-cloud-cleaning'
  | 'bathymetric-gridding'
  | 'seabed-3d-visualization'
  | 'gis-map-explorer'
  | 'spectral-band-explorer'
  | 'resolution-comparison'
  | 'false-colour-composite'
  | 'time-series-analysis'
  | 'marine-observation-dashboard'
  | 'pulse-echo'
  | 'sound-refraction'
  | 'frequency-attenuation'
  | 'side-scan-shadow'
  | 'sonar-resolution'
  | 'doppler-effect'
  | 'gnss-positioning'
  | 'dead-reckoning'
  | 'ins-drift'
  | 'dvl-correction'
  | 'acoustic-triangulation'
  | 'usbl-lbl-geometry'
  | 'sensor-fusion'
  | 'rov-simulator'
  | 'auv-mission-planner'
  | 'vehicle-component-explorer'
  | 'equipment-comparison'
  | 'submersible-component-explorer'
  | 'depth-pressure-visualizer'
  | 'submersible-buoyancy'
  | 'mission-observation-simulator'
  | 'equipment-encyclopedia'
  | 'ctd-profile'
  | 'adcp-current-visualization'
  | 'instrument-sensor-calibration'
  | 'ocean-buoy-monitoring'
  | 'vessel-encyclopedia'
  | 'vessel-cross-section'
  | 'bridge-navigation'
  | 'deck-equipment'
  | 'route-survey-scenario'
  | 'infrastructure-inspection'
  | 'species-encyclopedia'
  | 'biodiversity-explorer'
  | 'marine-sampling'
  | 'dive-pressure-visualizer'
  | 'dive-buoyancy-demonstration'
  | 'diving-readiness-checklist'
  | 'paper-reading-workspace'
  | 'experiment-planning'
  | 'expedition-planner'
  | 'research-glossary'
  | 'ai-classification'
  | 'ai-object-detection'
  | 'ai-image-enhancement'
  | 'ai-anomaly-detection'
  | 'ai-model-evaluation'
  | 'ai-path-planning'
  | 'data-filtering'
  | 'data-visualization'
  | 'data-interpolation'
  | 'data-time-series'
  | 'data-bathymetry'
  | 'data-uncertainty'
  | 'airfoil'
  | 'aerodynamic-forces'
  | 'flight-instruments'
  | 'control-surfaces'
  | 'flight-principles-simulator'
  | 'orbital-mechanics'
  | 'satellite-coverage'
  | 'attitude-control'
  | 'planetary-mission';

export interface LaboratoryParameterOption {
  value: string;
  label: LocalizedText;
}

export interface LaboratoryParameter {
  id: string;
  label: LocalizedText;
  type: 'number' | 'select';
  min: number;
  max: number;
  step: number;
  defaultValue: number | string;
  unit: string;
  options?: LaboratoryParameterOption[];
}

export interface LaboratoryRecord {
  id: string;
  kind: LaboratoryKind;
  title: LocalizedText;
  purpose: LocalizedText;
  instructions: LocalizedText[];
  parameters: LaboratoryParameter[];
  staticFallback: LocalizedText;
  assumptions: LocalizedText[];
  limitations: LocalizedText[];
  sourceRequirement: string;
}

export interface DatasetColumn {
  id: string;
  label: LocalizedText;
  unit: string;
}

export interface DatasetRecord {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  provenance: LocalizedText;
  sourceUrl: string;
  sourceCredit: string;
  assetPath?: string;
  dataStatus: 'observed' | 'illustrative';
  columns: DatasetColumn[];
  rows: Array<{ id: string; values: string[] }>;
  limitations: LocalizedText[];
}

export interface CareerRelevance {
  role: string;
  classification: 'Essential' | 'Recommended' | 'Optional' | 'Specialist-only';
  reason: LocalizedText;
}

export interface AssessmentOption {
  id: string;
  label: LocalizedText;
}

export interface AssessmentItem {
  id: string;
  type: 'single-choice' | 'true-false' | 'numeric' | 'scenario';
  prompt: LocalizedText;
  options?: AssessmentOption[];
  answer: string | number;
  unit?: string;
  tolerance?: number;
  explanation: LocalizedText;
  difficulty: 'introductory' | 'intermediate' | 'advanced' | 'research';
  gradingMode: 'automatic' | 'self-assessed' | 'reviewer-assessed';
  sourceRequirement: string;
}

export interface FlashcardRecord {
  id: string;
  front: LocalizedText;
  back: LocalizedText;
  sourceRequirement: string;
}

export interface ReferenceRecord {
  id: string;
  authority: string;
  title: string;
  urlOrDoi: string;
  sourceType: 'standard' | 'official-data' | 'technical-doc' | 'peer-reviewed' | 'educational';
  publicationOrVersionDate?: string;
  accessedDate: string;
  supportsClaimIds: string[];
  scopeAndLimitations: LocalizedText;
  reviewStatus: 'candidate' | 'checked' | 'approved' | 'superseded';
}

export interface LessonReview {
  status: ReviewStatus;
  lastReviewedDate: string;
  reviewer: string;
  notes: string;
}

export interface LessonRecord {
  contentType: 'lesson';
  id: string;
  title: LocalizedText;
  departmentId: string;
  levelId: string;
  moduleId: string;
  chapterId: string;
  status: ReviewStatus;
  difficulty: 'introductory' | 'intermediate' | 'advanced' | 'research';
  estimatedMinutes: number;
  prerequisites: Prerequisite[];
  objectives: LocalizedText[];
  language: {
    en: LessonBody;
    hinglish: LessonBody;
  };
  terminology: Array<{ term: string; definition: LocalizedText }>;
  equations: EquationRecord[];
  examples: WorkedExample[];
  media: MediaRecord[];
  animations: AnimationRecord[];
  laboratories?: LaboratoryRecord[];
  datasets?: DatasetRecord[];
  applications: LocalizedText[];
  equipment: LocalizedText[];
  misconceptions: Array<{ misconception: LocalizedText; correction: LocalizedText }>;
  assumptions: LocalizedText[];
  limitations: LocalizedText[];
  careerRelevance: CareerRelevance[];
  assessments: AssessmentItem[];
  revisionSummary: { en: string[]; hinglish: string[] };
  flashcards: FlashcardRecord[];
  references: ReferenceRecord[];
  review: LessonReview;
  relatedLessonIds: string[];
}

export interface ContentValidationError {
  file: string;
  id?: string;
  message: string;
  path?: string;
}
