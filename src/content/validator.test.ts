import { contentIntegrity, lessonRegistry } from './registry';
import { validateContentRecord } from './validator';
import capstone from '../../content/projects/D03-CAPSTONE-HYDROGRAPHIC-MAPPING.json';
import gisPortfolio from '../../content/projects/D04-GIS-GEOSPATIAL-PORTFOLIO.json';
import d05Portfolio from '../../content/projects/D05-MARINE-REMOTE-SENSING-PORTFOLIO.json';
import d06Portfolio from '../../content/projects/D06-UNDERWATER-ACOUSTICS-SONAR-PORTFOLIO.json';
import d07Portfolio from '../../content/projects/D07-UNDERWATER-NAVIGATION-PORTFOLIO.json';
import d08Portfolio from '../../content/projects/D08-MARINE-ROBOTICS-MISSION-ANALYSIS.json';
import d09Portfolio from '../../content/projects/D09-MANNED-SUBMERSIBLE-EXPLORATION-PORTFOLIO.json';
import d20Portfolio from '../../content/projects/D20-SCIENTIFIC-RESEARCH-EXPEDITION-PORTFOLIO.json';
import d14Portfolio from '../../content/projects/D14-MARINE-AI-PRACTICAL-SPECIALIZATION.json';
import d15Portfolio from '../../content/projects/D15-MARINE-DATA-SCIENCE-PRACTICAL-SPECIALIZATION.json';
import d21Portfolio from '../../content/projects/D21-ASTRONOMY-ASTROPHYSICS-PRACTICAL-SPECIALIZATION.json';
import d22Portfolio from '../../content/projects/D22-AVIATION-AERONAUTICAL-SCIENCE-PRACTICAL-SPECIALIZATION.json';
import d23Portfolio from '../../content/projects/D23-SPACE-SCIENCE-EXPLORATION-TECHNOLOGY-PRACTICAL-SPECIALIZATION.json';
import { careerProfiles, organisations, scholarshipRoutes, studyProgrammes } from '../data/careers';
import { getAssessmentCatalogAudit } from '../data/assessmentCatalog';

describe('PELAGOS lesson registry', () => {
  it('loads every authored lesson through the schema validator', () => {
    expect(contentIntegrity.valid).toBe(true);
    expect(contentIntegrity.recordCount).toBe(264);
    expect(lessonRegistry.size).toBe(264);
    expect(lessonRegistry.get('D01-L1-M01-C01-L01')?.animations[0].type).toBe('ocean-cross-section');
    expect(lessonRegistry.get('D01-L1-M02-C01-L01')?.datasets?.[0].dataStatus).toBe('observed');
    expect(lessonRegistry.get('D01-L1-M03-C01-L01')?.animations[0].type).toBe('wave-tide');
    expect(lessonRegistry.get('D01-L3-M08-C01-L01')?.animations[0].type).toBe('circulation-map');
    expect(lessonRegistry.get('D02-L1-M01-C01-L01')?.animations[0].type).toBe('geologic-cross-section');
    expect(lessonRegistry.get('D02-L1-M02-C01-L01')?.animations[0].type).toBe('sediment-deposition');
    expect(lessonRegistry.get('D02-L1-M03-C01-L01')?.animations[0].type).toBe('trench-formation');
    expect(lessonRegistry.get('D02-L2-M04-C01-L01')?.animations[0].type).toBe('plate-tectonics');
    expect(lessonRegistry.get('D02-L2-M06-C01-L01')?.animations[0].type).toBe('seabed-terrain');
    expect(lessonRegistry.get('D02-L2-M06-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D02-L3-M07-C01-L01')?.animations[0].type).toBe('geophysical-survey');
    expect(lessonRegistry.get('D03-L1-M01-C01-L01')?.animations[0].type).toBe('survey-line-plan');
    expect(lessonRegistry.get('D03-L1-M02-C01-L01')?.animations[0].type).toBe('tidal-correction');
    expect(lessonRegistry.get('D03-L1-M02-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D03-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('survey-line-planning');
    expect(lessonRegistry.get('D03-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('beam-coverage');
    expect(lessonRegistry.get('D03-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('tidal-correction');
    expect(lessonRegistry.get('D03-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('sounding-uncertainty');
    expect(lessonRegistry.get('D03-L3-M09-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['point-cloud-cleaning', 'bathymetric-gridding']);
    expect(lessonRegistry.get('D03-L4-M10-C01-L01')?.laboratories?.[0].kind).toBe('seabed-3d-visualization');
    expect(lessonRegistry.get('D03-L4-M11-C01-L01')?.animations[0].type).toBe('chart-production');
    expect(lessonRegistry.get('D04-L1-M01-C01-L01')?.animations[0].type).toBe('gis-layer-stack');
    expect(lessonRegistry.get('D04-L2-M04-C01-L01')?.animations[0].type).toBe('projection-distortion');
    expect(lessonRegistry.get('D04-L2-M05-C01-L01')?.animations[0].type).toBe('terrain-analysis');
    expect(lessonRegistry.get('D04-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('gis-map-explorer');
    expect(lessonRegistry.get('D04-L2-M06-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D04-L4-M11-C01-L01')?.animations[0].type).toBe('map-layout');
    expect(lessonRegistry.get('D05-L1-M01-C01-L01')?.animations[0].type).toBe('em-spectrum');
    expect(lessonRegistry.get('D05-L2-M04-C01-L01')?.animations[0].type).toBe('sensor-orbit');
    expect(lessonRegistry.get('D05-L2-M05-C01-L01')?.animations[0].type).toBe('preprocessing-pipeline');
    expect(lessonRegistry.get('D05-L3-M07-C01-L01')?.animations[0].type).toBe('radiative-transfer');
    expect(lessonRegistry.get('D05-L4-M11-C01-L01')?.animations[0].type).toBe('validation-matrix');
    expect(lessonRegistry.get('D05-L1-M02-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['spectral-band-explorer', 'resolution-comparison']);
    expect(lessonRegistry.get('D05-L1-M03-C01-L01')?.laboratories?.[0].kind).toBe('false-colour-composite');
    expect(lessonRegistry.get('D05-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('time-series-analysis');
    expect(lessonRegistry.get('D05-L3-M09-C01-L01')?.laboratories?.[0].kind).toBe('marine-observation-dashboard');
    expect(lessonRegistry.get('D05-L2-M06-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D06-L1-M01-C01-L01')?.animations[0].type).toBe('acoustic-waveform');
    expect(lessonRegistry.get('D06-L1-M03-C01-L01')?.animations[0].type).toBe('sound-speed-profile');
    expect(lessonRegistry.get('D06-L2-M05-C01-L01')?.animations[0].type).toBe('sonar-pulse-echo');
    expect(lessonRegistry.get('D06-L2-M06-C01-L01')?.animations[0].type).toBe('sonar-beam-fan');
    expect(lessonRegistry.get('D06-L3-M07-C01-L01')?.animations[0].type).toBe('acoustic-propagation');
    expect(lessonRegistry.get('D06-L1-M03-C01-L01')?.laboratories?.[0].kind).toBe('sound-refraction');
    expect(lessonRegistry.get('D06-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('frequency-attenuation');
    expect(lessonRegistry.get('D06-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('pulse-echo');
    expect(lessonRegistry.get('D06-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('beam-coverage');
    expect(lessonRegistry.get('D06-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('side-scan-shadow');
    expect(lessonRegistry.get('D06-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('sonar-resolution');
    expect(lessonRegistry.get('D06-L3-M09-C01-L01')?.laboratories?.[0].kind).toBe('doppler-effect');
    expect(lessonRegistry.get('D06-L2-M05-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D07-L1-M01-C01-L01')?.animations[0].type).toBe('navigation-fusion');
    expect(lessonRegistry.get('D07-L1-M02-C01-L01')?.animations[0].type).toBe('navigation-reference-frames');
    expect(lessonRegistry.get('D07-L2-M04-C01-L01')?.animations[0].type).toBe('gnss-constellation');
    expect(lessonRegistry.get('D07-L2-M05-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['dead-reckoning', 'ins-drift']);
    expect(lessonRegistry.get('D07-L2-M06-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['acoustic-triangulation', 'usbl-lbl-geometry']);
    expect(lessonRegistry.get('D07-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('sensor-fusion');
    expect(lessonRegistry.get('D07-L3-M09-C01-L01')?.laboratories?.[0].kind).toBe('dvl-correction');
    expect(lessonRegistry.get('D07-L4-M11-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D08-L1-M01-C01-L01')?.animations[0].type).toBe('robotic-vehicle-families');
    expect(lessonRegistry.get('D08-L1-M01-C01-L01')?.laboratories?.[0].kind).toBe('equipment-comparison');
    expect(lessonRegistry.get('D08-L1-M02-C01-L01')?.animations[0].type).toBe('robotic-architecture');
    expect(lessonRegistry.get('D08-L1-M02-C01-L01')?.laboratories?.[0].kind).toBe('vehicle-component-explorer');
    expect(lessonRegistry.get('D08-L2-M04-C01-L01')?.animations[0].type).toBe('robotic-sensor-payload');
    expect(lessonRegistry.get('D08-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('auv-mission-planner');
    expect(lessonRegistry.get('D08-L3-M08-C01-L01')?.animations[0].type).toBe('robotic-autonomy-loop');
    expect(lessonRegistry.get('D08-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('rov-simulator');
    expect(lessonRegistry.get('D08-L4-M09-C01-L01')?.animations[0].type).toBe('robotic-ros2-pipeline');
    expect(lessonRegistry.get('D08-L4-M10-C01-L01')?.animations[0].type).toBe('robotic-reliability');
    expect(lessonRegistry.get('D08-L4-M11-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D09-L1-M01-C01-L01')?.animations[0].type).toBe('submersible-history');
    expect(lessonRegistry.get('D09-L1-M03-C01-L01')?.laboratories?.[0].kind).toBe('submersible-component-explorer');
    expect(lessonRegistry.get('D09-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('depth-pressure-visualizer');
    expect(lessonRegistry.get('D09-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('submersible-buoyancy');
    expect(lessonRegistry.get('D09-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('mission-observation-simulator');
    expect(lessonRegistry.get('D09-L4-M10-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D09-L4-M10-C01-L01')?.references.some((reference) => reference.id === 'REF-MOES-MATSYA-STATUS-2026')).toBe(true);
    expect(lessonRegistry.has('D16-L4-M11-C01-L01')).toBe(true);
    expect(lessonRegistry.get('D16-L1-M03-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['vector-addition', 'coordinate-transform']);
    expect(lessonRegistry.get('D16-L2-M04-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['differentiation', 'integration']);
    expect(lessonRegistry.get('D16-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('regression');
    expect(lessonRegistry.get('D17-L1-M01-C01-L01')?.laboratories?.[0].kind).toBe('rotational-motion');
    expect(lessonRegistry.get('D17-L1-M02-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['hydrostatic-pressure', 'buoyancy']);
    expect(lessonRegistry.get('D17-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('fluid-flow');
    expect(lessonRegistry.get('D17-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('drag');
    expect(lessonRegistry.get('D17-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('waves');
    expect(lessonRegistry.get('D17-L4-M10-C01-L01')?.laboratories?.[0].kind).toBe('refraction');
    expect(lessonRegistry.get('D18-L1-M01-C01-L01')?.laboratories?.[0].kind).toBe('circuit');
    expect(lessonRegistry.get('D18-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('sensor-calibration');
    expect(lessonRegistry.get('D18-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('sampling');
    expect(lessonRegistry.get('D18-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('pid-control');
    expect(lessonRegistry.get('D18-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('filtering');
    expect(lessonRegistry.get('D10-L1-M01-C01-L01')?.laboratories?.[0].kind).toBe('equipment-encyclopedia');
    expect(lessonRegistry.get('D10-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('ctd-profile');
    expect(lessonRegistry.get('D10-L2-M04-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D10-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('adcp-current-visualization');
    expect(lessonRegistry.get('D10-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('ocean-buoy-monitoring');
    expect(lessonRegistry.get('D10-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('instrument-sensor-calibration');
    expect(lessonRegistry.get('D10-L3-M09-C01-L01')?.animations[0].type).toBe('instrument-observatory');
    expect(lessonRegistry.get('D10-L4-M11-C01-L01')?.datasets).toHaveLength(2);
    expect(lessonRegistry.get('D11-L1-M01-C01-L01')?.laboratories?.[0].kind).toBe('vessel-encyclopedia');
    expect(lessonRegistry.get('D11-L1-M02-C01-L01')?.laboratories?.[0].kind).toBe('vessel-cross-section');
    expect(lessonRegistry.get('D11-L1-M03-C01-L01')?.laboratories?.[0].kind).toBe('bridge-navigation');
    expect(lessonRegistry.get('D11-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('deck-equipment');
    expect(lessonRegistry.get('D11-L3-M08-C01-L01')?.animations[0].type).toBe('vessel-motion');
    expect(lessonRegistry.get('D11-L4-M11-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D12-L1-M01-C01-L01')?.animations[0].type).toBe('subsea-infrastructure');
    expect(lessonRegistry.get('D12-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('route-survey-scenario');
    expect(lessonRegistry.get('D12-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('infrastructure-inspection');
    expect(lessonRegistry.get('D12-L4-M11-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D13-L1-M02-C01-L01')?.animations[0].type).toBe('marine-food-web');
    expect(lessonRegistry.get('D13-L1-M03-C01-L01')?.animations[0].type).toBe('plankton-nekton-benthos');
    expect(lessonRegistry.get('D13-L2-M04-C01-L01')?.animations[0].type).toBe('coral-kelp-habitat');
    expect(lessonRegistry.get('D13-L2-M06-C01-L01')?.animations[0].type).toBe('vent-chemosynthesis');
    expect(lessonRegistry.get('D13-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('species-encyclopedia');
    expect(lessonRegistry.get('D13-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('marine-sampling');
    expect(lessonRegistry.get('D13-L3-M09-C01-L01')?.laboratories?.[0].kind).toBe('biodiversity-explorer');
    expect(lessonRegistry.get('D13-L4-M10-C01-L01')?.animations[0].type).toBe('marine-protected-area');
    expect(lessonRegistry.get('D13-L4-M11-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D14-L1-M01-C01-L01')?.animations[0].type).toBe('ai-scientific-boundary');
    expect(lessonRegistry.get('D14-L1-M02-C01-L01')?.laboratories?.[0].kind).toBe('ai-classification');
    expect(lessonRegistry.get('D14-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('ai-classification');
    expect(lessonRegistry.get('D14-L2-M05-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['ai-object-detection', 'ai-image-enhancement']);
    expect(lessonRegistry.get('D14-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('ai-anomaly-detection');
    expect(lessonRegistry.get('D14-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('ai-model-evaluation');
    expect(lessonRegistry.get('D14-L4-M11-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['ai-model-evaluation', 'ai-path-planning']);
    expect(lessonRegistry.get('D14-L1-M02-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D15-L1-M01-C01-L01')?.animations[0].type).toBe('research-reproducible-workflow');
    expect(lessonRegistry.get('D15-L1-M02-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['sampling', 'marine-observation-dashboard']);
    expect(lessonRegistry.get('D15-L1-M03-C01-L01')?.animations[0].type).toBe('research-sampling-metadata');
    expect(lessonRegistry.get('D15-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('time-series-analysis');
    expect(lessonRegistry.get('D15-L3-M07-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['bathymetric-gridding', 'seabed-3d-visualization']);
    expect(lessonRegistry.get('D15-L3-M08-C01-L01')?.animations[0].type).toBe('ctd-profile');
    expect(lessonRegistry.get('D15-L4-M10-C01-L01')?.laboratories?.[0].kind).toBe('measurement-uncertainty');
    expect(lessonRegistry.get('D15-L4-M11-C01-L01')?.careerRelevance.some((career) => career.role === 'Hydrographer' && career.classification === 'Essential')).toBe(true);
    expect(lessonRegistry.get('D15-L1-M03-C01-L01')?.datasets?.[0].dataStatus).toBe('observed');
    expect(lessonRegistry.get('D21-L1-M01-C01-L01')?.animations[0].id).toBe('ANIM-D21-SCALE');
    expect(lessonRegistry.get('D21-L1-M02-C01-L01')?.animations[0].id).toBe('ANIM-D21-LIGHT');
    expect(lessonRegistry.get('D21-L1-M03-C01-L01')?.laboratories?.[0].id).toBe('LAB-D21-SOLAR-SYSTEM');
    expect(lessonRegistry.get('D21-L2-M04-C01-L01')?.laboratories?.[0].id).toBe('LAB-D21-ORBITAL-MOTION');
    expect(lessonRegistry.get('D21-L2-M06-C01-L01')?.laboratories?.[0].id).toBe('LAB-D21-CELESTIAL-COORDINATES');
    expect(lessonRegistry.get('D21-L3-M07-C01-L01')?.laboratories?.[0].id).toBe('LAB-D21-HR-DIAGRAM');
    expect(lessonRegistry.get('D21-L3-M09-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D21-L4-M11-C01-L01')?.limitations.some((limitation) => limitation.en.includes('needs-verification'))).toBe(true);
    expect(lessonRegistry.get('D22-L1-M01-C01-L01')?.animations[0].type).toBe('aviation-history');
    expect(lessonRegistry.get('D22-L1-M02-C01-L01')?.laboratories?.[0].kind).toBe('aerodynamic-forces');
    expect(lessonRegistry.get('D22-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('airfoil');
    expect(lessonRegistry.get('D22-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('control-surfaces');
    expect(lessonRegistry.get('D22-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('flight-instruments');
    expect(lessonRegistry.get('D22-L4-M10-C01-L01')?.laboratories?.[0].kind).toBe('flight-principles-simulator');
    expect(lessonRegistry.get('D22-L4-M11-C01-L01')?.animations[0].type).toBe('aviation-research');
    expect(lessonRegistry.get('D23-L1-M01-C01-L01')?.animations[0].type).toBe('space-environments');
    expect(lessonRegistry.get('D23-L1-M02-C01-L01')?.laboratories?.[0].kind).toBe('orbital-mechanics');
    expect(lessonRegistry.get('D23-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('satellite-coverage');
    expect(lessonRegistry.get('D23-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('attitude-control');
    expect(lessonRegistry.get('D23-L3-M09-C01-L01')?.laboratories?.[0].kind).toBe('planetary-mission');
    expect(lessonRegistry.get('D23-L4-M11-C01-L01')?.animations[0].type).toBe('mission-design');
    expect(lessonRegistry.get('D19-L1-M01-C01-L01')?.animations[0].type).toBe('dive-water-confidence');
    expect(lessonRegistry.get('D19-L1-M02-C01-L01')?.animations[0].type).toBe('dive-pressure-physiology');
    expect(lessonRegistry.get('D19-L1-M02-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['dive-pressure-visualizer', 'dive-buoyancy-demonstration']);
    expect(lessonRegistry.get('D19-L1-M03-C01-L01')?.animations[0].type).toBe('dive-equipment');
    expect(lessonRegistry.get('D19-L2-M04-C01-L01')?.animations[0].type).toBe('dive-hazard-matrix');
    expect(lessonRegistry.get('D19-L2-M05-C01-L01')?.animations[0].type).toBe('dive-team-communication');
    expect(lessonRegistry.get('D19-L2-M06-C01-L01')?.animations[0].type).toBe('dive-medical-fitness');
    expect(lessonRegistry.get('D19-L3-M07-C01-L01')?.animations[0].type).toBe('dive-risk-barriers');
    expect(lessonRegistry.get('D19-L3-M08-C01-L01')?.animations[0].type).toBe('dive-human-factors');
    expect(lessonRegistry.get('D19-L3-M09-C01-L01')?.laboratories?.[0].kind).toBe('diving-readiness-checklist');
    expect(lessonRegistry.get('D19-L4-M10-C01-L01')?.animations[0].type).toBe('dive-expedition-prep');
    expect(lessonRegistry.get('D19-L4-M11-C01-L01')?.animations[0].type).toBe('dive-career-readiness');
    expect(lessonRegistry.get('D20-L1-M01-C01-L01')?.animations[0].type).toBe('research-question-loop');
    expect(lessonRegistry.get('D20-L1-M01-C01-L01')?.laboratories?.[0].kind).toBe('research-glossary');
    expect(lessonRegistry.get('D20-L2-M04-C01-L01')?.animations[0].type).toBe('research-experiment-design');
    expect(lessonRegistry.get('D20-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('experiment-planning');
    expect(lessonRegistry.get('D20-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('expedition-planner');
    expect(lessonRegistry.get('D20-L3-M08-C01-L01')?.datasets?.[0].dataStatus).toBe('observed');
    expect(lessonRegistry.get('D20-L3-M09-C01-L01')?.laboratories?.[0].kind).toBe('paper-reading-workspace');
    expect(lessonRegistry.get('D20-L4-M11-C01-L01')?.animations[0].type).toBe('research-open-ethical-science');
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D12')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D13')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D19')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D20')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D14')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D15')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D21')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
      expect(lesson.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D22')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
      expect(lesson.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson.limitations.some((limitation) => limitation.en.includes('needs-verification'))).toBe(true);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D23')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
      expect(lesson.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson.limitations.some((limitation) => limitation.en.includes('needs-verification'))).toBe(true);
    }
    for (const lesson of [...lessonRegistry.values()].filter((record) => record.departmentId === 'D24')) {
      for (const prerequisite of lesson.prerequisites.filter((item) => item.kind === 'lesson')) expect(lessonRegistry.has(prerequisite.id)).toBe(true);
      expect(lesson.language.en.sections.length).toBeGreaterThanOrEqual(5);
      expect(lesson.language.hinglish.sections.length).toBeGreaterThanOrEqual(5);
      expect(lesson.limitations.some((limitation) => limitation.en.includes('needs-verification'))).toBe(true);
      expect(lesson.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('keeps global animation, media, assessment and flashcard IDs unique', () => {
    const records = Array.from(lessonRegistry.values());
    for (const [label, ids] of [
      ['animation', records.flatMap((lesson) => lesson.animations.map((item) => item.id))],
      ['media', records.flatMap((lesson) => lesson.media.map((item) => item.id))],
      ['assessment', records.flatMap((lesson) => lesson.assessments.map((item) => item.id))],
      ['flashcard', records.flatMap((lesson) => lesson.flashcards.map((item) => item.id))],
    ] as const) {
      expect(new Set(ids).size, `${label} IDs must be unique`).toBe(ids.length);
    }
  });

  it('connects the authored lesson bank to chapter tests, department examinations and capstones', () => {
    const audit = getAssessmentCatalogAudit();
    expect(audit.complete).toBe(true);
    expect(audit.departments).toBe(24);
    expect(audit.lessonsWithQuestions).toBe(audit.lessons);
    expect(audit.lessonsWithFlashcards).toBe(audit.lessons);
    expect(audit.lessonsWithPractice).toBe(audit.lessons);
    expect(audit.departmentExams).toBe(24);
    expect(audit.departmentsMissingCapstone).toEqual([]);
  });

  it('rejects malformed content instead of allowing a silent render failure', () => {
    const malformed = { contentType: 'lesson', id: 'D01-L1-M02-C01-L01' };
    const errors = validateContentRecord(malformed, 'fixture.json');
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].file).toBe('fixture.json');
  });

  it('checks D11 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D11-L1-M01-C01-L01', 6, 'nm'],
      ['D11-L1-M02-C01-L01', 300, 'm²'],
      ['D11-L1-M03-C01-L01', 10, 'h'],
      ['D11-L2-M04-C01-L01', 120, 'MB'],
      ['D11-L2-M05-C01-L01', 2, 'events/h'],
      ['D11-L2-M06-C01-L01', 180, 'm'],
      ['D11-L3-M07-C01-L01', 1, 'arbitrary risk unit'],
      ['D11-L3-M08-C01-L01', 2000, 'N'],
      ['D11-L3-M09-C01-L01', 320, 'bit/s'],
      ['D11-L4-M10-C01-L01', 12, 'count'],
      ['D11-L4-M11-C01-L01', 120, 'nm'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D12 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D12-L1-M01-C01-L01', 0.2, 'km²'],
      ['D12-L1-M02-C01-L01', 1.01, 'MPa'],
      ['D12-L1-M03-C01-L01', 7408, 'm'],
      ['D12-L2-M04-C01-L01', 48000, 'm²'],
      ['D12-L2-M05-C01-L01', 5, 'lines'],
      ['D12-L2-M06-C01-L01', 0.125, 'fraction'],
      ['D12-L3-M07-C01-L01', 102.5, 'N'],
      ['D12-L3-M08-C01-L01', 0.05, 'fraction'],
      ['D12-L3-M09-C01-L01', 192, 'bit/s'],
      ['D12-L4-M10-C01-L01', 3.2, 'arbitrary unit'],
      ['D12-L4-M11-C01-L01', 0.3, 'km²'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D13 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D13-L1-M01-C01-L01', 4, 'individuals/m²'],
      ['D13-L1-M02-C01-L01', 100, 'kJ'],
      ['D13-L1-M03-C01-L01', 6, 'm³'],
      ['D13-L2-M04-C01-L01', 0.6, 'fraction'],
      ['D13-L2-M05-C01-L01', 2, 'kg'],
      ['D13-L2-M06-C01-L01', 348, '°C'],
      ['D13-L3-M07-C01-L01', 0.693, 'dimensionless'],
      ['D13-L3-M08-C01-L01', 0.12, 'fraction'],
      ['D13-L3-M09-C01-L01', 5, 'mg/L'],
      ['D13-L4-M10-C01-L01', 0.24, 'fraction'],
      ['D13-L4-M11-C01-L01', 0.75, 'fraction'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D19 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D19-L1-M01-C01-L01', 0.8, 'fraction'],
      ['D19-L1-M02-C01-L01', 100.6, 'kPa gauge'],
      ['D19-L1-M03-C01-L01', 135, 'min'],
      ['D19-L2-M04-C01-L01', 12, 'arbitrary risk unit'],
      ['D19-L2-M05-C01-L01', 0.8, 'fraction'],
      ['D19-L2-M06-C01-L01', 0.5, 'L'],
      ['D19-L3-M07-C01-L01', 0.833, 'fraction'],
      ['D19-L3-M08-C01-L01', 0.7, 'fraction'],
      ['D19-L3-M09-C01-L01', 0.8, 'fraction'],
      ['D19-L4-M10-C01-L01', 0.75, 'fraction'],
      ['D19-L4-M11-C01-L01', 1, 'arbitrary impact unit'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.language.en.sections.length).toBeGreaterThanOrEqual(3);
      expect(lesson?.language.hinglish.sections.length).toBeGreaterThanOrEqual(3);
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
      expect(lesson?.limitations.some((limitation) => limitation.en.includes('decompression') || limitation.en.includes('medical'))).toBe(true);
    }
  });

  it('checks D14 worked-example answers, bilingual parity, data labels and source records', () => {
    const expected = [
      ['D14-L1-M01-C01-L01', 0.74, 'fraction'],
      ['D14-L1-M02-C01-L01', 0.8, 'fraction'],
      ['D14-L1-M03-C01-L01', 0.05, 'declared output scale'],
      ['D14-L2-M04-C01-L01', 0.8, 'fraction'],
      ['D14-L2-M05-C01-L01', 0.6, 'fraction'],
      ['D14-L2-M06-C01-L01', 0.707, 'arbitrary target unit'],
      ['D14-L3-M07-C01-L01', 0.18, 'F1 score'],
      ['D14-L3-M08-C01-L01', 0.7, 'fraction'],
      ['D14-L3-M09-C01-L01', 0.6, 'fraction'],
      ['D14-L4-M10-C01-L01', 0.25, 'loss units'],
      ['D14-L4-M11-C01-L01', 0.75, 'fraction'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
      expect(lesson?.limitations.some((limitation) => limitation.en.includes('autonomous vehicle'))).toBe(true);
    }
  });

  it('checks D15 worked-example answers, bilingual parity, data labels and source records', () => {
    const expected = [
      ['D15-L1-M01-C01-L01', 12, '°C'],
      ['D15-L1-M02-C01-L01', 0.2, 'fraction'],
      ['D15-L1-M03-C01-L01', 24, 'values'],
      ['D15-L2-M04-C01-L01', 0.6, 'fraction'],
      ['D15-L2-M05-C01-L01', 2, '(m/s)/s'],
      ['D15-L2-M06-C01-L01', 0.707, 'unit'],
      ['D15-L3-M07-C01-L01', 12, 'unit'],
      ['D15-L3-M08-C01-L01', 24, 'cells'],
      ['D15-L3-M09-C01-L01', 8, 'kB'],
      ['D15-L4-M10-C01-L01', 0.05, 'unit'],
      ['D15-L4-M11-C01-L01', 0.8, 'fraction'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
      expect(lesson?.limitations.some((limitation) => limitation.en.includes('operational') || limitation.en.includes('review'))).toBe(true);
    }
  });

  it('validates the D03 educational capstone as a separate content record', () => {
    expect(validateContentRecord(capstone, 'D03-CAPSTONE-HYDROGRAPHIC-MAPPING.json')).toEqual([]);
    expect(capstone.contentType).toBe('practical-project');
    expect(capstone.prerequisites.every((prerequisite) => prerequisite.kind === 'lesson')).toBe(true);
  });

  it('validates the D04 GIS portfolio as a separate content record', () => {
    expect(validateContentRecord(gisPortfolio, 'D04-GIS-GEOSPATIAL-PORTFOLIO.json')).toEqual([]);
    expect(gisPortfolio.contentType).toBe('practical-project');
    expect(gisPortfolio.deliverables).toHaveLength(6);
  });

  it('validates the D05 remote-sensing portfolio as a separate content record', () => {
    expect(validateContentRecord(d05Portfolio, 'D05-MARINE-REMOTE-SENSING-PORTFOLIO.json')).toEqual([]);
    expect(d05Portfolio.contentType).toBe('practical-project');
    expect(d05Portfolio.deliverables).toHaveLength(6);
  });

  it('validates the D06 underwater acoustics portfolio as a separate content record', () => {
    expect(validateContentRecord(d06Portfolio, 'D06-UNDERWATER-ACOUSTICS-SONAR-PORTFOLIO.json')).toEqual([]);
    expect(d06Portfolio.contentType).toBe('practical-project');
    expect(d06Portfolio.deliverables).toHaveLength(6);
  });

  it('validates the D07 underwater navigation portfolio as a separate content record', () => {
    expect(validateContentRecord(d07Portfolio, 'D07-UNDERWATER-NAVIGATION-PORTFOLIO.json')).toEqual([]);
    expect(d07Portfolio.contentType).toBe('practical-project');
    expect(d07Portfolio.deliverables).toHaveLength(6);
  });

  it('validates the D08 marine robotics portfolio as a separate content record', () => {
    expect(validateContentRecord(d08Portfolio, 'D08-MARINE-ROBOTICS-MISSION-ANALYSIS.json')).toEqual([]);
    expect(d08Portfolio.contentType).toBe('practical-project');
    expect(d08Portfolio.deliverables).toHaveLength(6);
  });

  it('validates the D09 manned-submersible portfolio as a separate content record', () => {
    expect(validateContentRecord(d09Portfolio, 'D09-MANNED-SUBMERSIBLE-EXPLORATION-PORTFOLIO.json')).toEqual([]);
    expect(d09Portfolio.contentType).toBe('practical-project');
    expect(d09Portfolio.deliverables).toHaveLength(6);
  });

  it('validates the D20 scientific research portfolio as a separate content record', () => {
    expect(validateContentRecord(d20Portfolio, 'D20-SCIENTIFIC-RESEARCH-EXPEDITION-PORTFOLIO.json')).toEqual([]);
    expect(d20Portfolio.contentType).toBe('practical-project');
    expect(d20Portfolio.deliverables).toHaveLength(8);
  });

  it('validates the D14 marine AI portfolio as a separate content record', () => {
    expect(validateContentRecord(d14Portfolio, 'D14-MARINE-AI-PRACTICAL-SPECIALIZATION.json')).toEqual([]);
    expect(d14Portfolio.contentType).toBe('practical-project');
    expect(d14Portfolio.deliverables).toHaveLength(6);
  });

  it('validates the D15 marine data science portfolio as a separate content record', () => {
    expect(validateContentRecord(d15Portfolio, 'D15-MARINE-DATA-SCIENCE-PRACTICAL-SPECIALIZATION.json')).toEqual([]);
    expect(d15Portfolio.contentType).toBe('practical-project');
    expect(d15Portfolio.deliverables).toHaveLength(8);
  });

  it('validates the D21 astronomy portfolio as a separate content record', () => {
    expect(validateContentRecord(d21Portfolio, 'D21-ASTRONOMY-ASTROPHYSICS-PRACTICAL-SPECIALIZATION.json')).toEqual([]);
    expect(d21Portfolio.contentType).toBe('practical-project');
    expect(d21Portfolio.deliverables).toHaveLength(6);
  });

  it('validates the D22 aviation portfolio as a separate content record', () => {
    expect(validateContentRecord(d22Portfolio, 'D22-AVIATION-AERONAUTICAL-SCIENCE-PRACTICAL-SPECIALIZATION.json')).toEqual([]);
    expect(d22Portfolio.contentType).toBe('practical-project');
    expect(d22Portfolio.deliverables).toHaveLength(7);
  });

  it('validates the D23 space science portfolio as a separate content record', () => {
    expect(validateContentRecord(d23Portfolio, 'D23-SPACE-SCIENCE-EXPLORATION-TECHNOLOGY-PRACTICAL-SPECIALIZATION.json')).toEqual([]);
    expect(d23Portfolio.contentType).toBe('practical-project');
    expect(d23Portfolio.deliverables).toHaveLength(7);
  });

  it('checks D21 worked-example answers, evidence boundaries and bilingual parity', () => {
    const expected = [
      ['D21-L1-M01-C01-L01', 149597870.7, 'km'],
      ['D21-L1-M02-C01-L01', 3.97e-19, 'J'],
      ['D21-L1-M03-C01-L01', 1, 'year'],
      ['D21-L2-M04-C01-L01', 9820, 'N'],
      ['D21-L2-M05-C01-L01', 500, 'nm'],
      ['D21-L2-M06-C01-L01', 89, 'degree'],
      ['D21-L3-M07-C01-L01', 8, 'R/Rsun'],
      ['D21-L3-M08-C01-L01', 0.1, 'dimensionless'],
      ['D21-L3-M09-C01-L01', 0.9, 'fraction'],
      ['D21-L4-M10-C01-L01', 0.1, 'Rstar'],
      ['D21-L4-M11-C01-L01', 3, 'ratio'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
      expect(lesson?.limitations.some((limitation) => limitation.en.includes('needs-verification'))).toBe(true);
    }
  });

  it('checks D22 worked-example answers, aviation boundaries and source records', () => {
    const expected = [
      ['D22-L1-M01-C01-L01', 1.2, 'kg/m³'],
      ['D22-L1-M02-C01-L01', 11772, 'N'],
      ['D22-L1-M03-C01-L01', 280, 'W'],
      ['D22-L2-M04-C01-L01', 4900, 'N'],
      ['D22-L2-M05-C01-L01', 0.2, 'ratio'],
      ['D22-L2-M06-C01-L01', 140, 'kn'],
      ['D22-L3-M07-C01-L01', 600, 'N·m'],
      ['D22-L3-M08-C01-L01', 50, 'm/s'],
      ['D22-L3-M09-C01-L01', 12, 'ordinal units'],
      ['D22-L4-M10-C01-L01', 1.414, 'units'],
      ['D22-L4-M11-C01-L01', 1020833, 'dimensionless'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
      expect(lesson?.limitations.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('checks D23 worked-example answers, mission boundaries and bilingual parity', () => {
    const expected = [
      ['D23-L1-M01-C01-L01', 2722, 'W'],
      ['D23-L1-M02-C01-L01', 7672, 'm/s'],
      ['D23-L1-M03-C01-L01', 2039.7, 'm/s'],
      ['D23-L2-M04-C01-L01', 250, 'W'],
      ['D23-L2-M05-C01-L01', 20000, 'bit/s'],
      ['D23-L2-M06-C01-L01', 0.02, 'rad/s²'],
      ['D23-L3-M07-C01-L01', 3000000, 'm'],
      ['D23-L3-M08-C01-L01', 5, 'm'],
      ['D23-L3-M09-C01-L01', 800, 's'],
      ['D23-L4-M10-C01-L01', 0.9, 'fraction'],
      ['D23-L4-M11-C01-L01', 0.9411, 'fraction'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.language.en.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.language.hinglish.sections.length).toBeGreaterThanOrEqual(4);
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
      expect(lesson?.limitations.some((limitation) => limitation.en.includes('needs-verification'))).toBe(true);
    }
  });

  it('checks D04 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D04-L1-M01-C01-L01', 1000, 'm'],
      ['D04-L1-M02-C01-L01', 6, 'km²'],
      ['D04-L1-M03-C01-L01', 50000, 'scale denominator'],
      ['D04-L2-M04-C01-L01', 55.6, 'km'],
      ['D04-L2-M05-C01-L01', 40, 'kB'],
      ['D04-L2-M06-C01-L01', 785398, 'm²'],
      ['D04-L3-M07-C01-L01', 1.73, 'm RMSE'],
      ['D04-L3-M08-C01-L01', 90, '%'],
      ['D04-L3-M09-C01-L01', 75, 'm apparent relief'],
      ['D04-L4-M10-C01-L01', 11.6, 'value unit'],
      ['D04-L4-M11-C01-L01', 80, '%'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D05 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D05-L1-M01-C01-L01', 0.6, 'µm'],
      ['D05-L1-M02-C01-L01', 9, 'ratio'],
      ['D05-L1-M03-C01-L01', 0.286, 'index'],
      ['D05-L2-M04-C01-L01', 55.6, 'km'],
      ['D05-L2-M05-C01-L01', 84, '%'],
      ['D05-L2-M06-C01-L01', 1.2, 'unit change'],
      ['D05-L3-M07-C01-L01', 0.497, 'fraction'],
      ['D05-L3-M08-C01-L01', 0.18, 'reflectance'],
      ['D05-L3-M09-C01-L01', 1.73, 'RMSE unit'],
      ['D05-L4-M10-C01-L01', 1.54, 'arbitrary unit'],
      ['D05-L4-M11-C01-L01', 80, '%'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D06 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D06-L1-M01-C01-L01', 0.05, 'm'],
      ['D06-L1-M02-C01-L01', 6.02, 'dB re 1 µPa'],
      ['D06-L1-M03-C01-L01', 29.56, 'deg'],
      ['D06-L2-M04-C01-L01', 62, 'dB'],
      ['D06-L2-M05-C01-L01', 600, 'm'],
      ['D06-L2-M06-C01-L01', 57.7, 'm'],
      ['D06-L3-M07-C01-L01', 50, 'dB'],
      ['D06-L3-M08-C01-L01', 1.5, 'm'],
      ['D06-L3-M09-C01-L01', 20080.16, 'Hz'],
      ['D06-L4-M10-C01-L01', 0.368, 'fraction'],
      ['D06-L4-M11-C01-L01', 3, 'm'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D07 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D07-L1-M02-C01-L01', 150, 'm'],
      ['D07-L1-M03-C01-L01', 4.5, 'm'],
      ['D07-L2-M04-C01-L01', 3, 'm'],
      ['D07-L2-M05-C01-L01', 120, 'm'],
      ['D07-L2-M06-C01-L01', 57.5, 'm'],
      ['D07-L3-M07-C01-L01', 2.69, 'm'],
      ['D07-L3-M08-C01-L01', 102.59, 'unit'],
      ['D07-L3-M09-C01-L01', 144, 'm'],
      ['D07-L4-M10-C01-L01', 3, 'm'],
      ['D07-L4-M11-C01-L01', 3.61, 'm'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D08 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D08-L1-M01-C01-L01', 800, 's'],
      ['D08-L1-M02-C01-L01', 100.55, 'N'],
      ['D08-L1-M03-C01-L01', 500, 'Wh'],
      ['D08-L2-M04-C01-L01', 497.7, 'Mbit/s'],
      ['D08-L2-M05-C01-L01', 1, 's'],
      ['D08-L2-M06-C01-L01', 93.3, 'Wh'],
      ['D08-L3-M07-C01-L01', 5, 'm'],
      ['D08-L3-M08-C01-L01', 8, 's'],
      ['D08-L4-M09-C01-L01', 0.05, 's'],
      ['D08-L4-M10-C01-L01', 0.607, 'fraction'],
      ['D08-L4-M11-C01-L01', 8, 'segments'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D09 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D09-L1-M01-C01-L01', 1005525, 'Pa'],
      ['D09-L1-M03-C01-L01', 1050, 'kg/m³'],
      ['D09-L2-M04-C01-L01', 10055250, 'Pa'],
      ['D09-L2-M05-C01-L01', 122.6, 'N'],
      ['D09-L2-M06-C01-L01', 0.2, 's'],
      ['D09-L3-M07-C01-L01', 720, 'Wh'],
      ['D09-L3-M08-C01-L01', 10, 's'],
      ['D09-L3-M09-C01-L01', 1200, 's'],
      ['D09-L4-M10-C01-L01', 60.3315, 'MPa'],
      ['D09-L4-M11-C01-L01', 8, 'blocks'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D10 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D10-L1-M01-C01-L01', 0.5, 's'],
      ['D10-L1-M02-C01-L01', 2, 'Hz'],
      ['D10-L1-M03-C01-L01', 2.2, 'unit'],
      ['D10-L2-M04-C01-L01', 5.03, 'MPa'],
      ['D10-L2-M05-C01-L01', 20, 'dB'],
      ['D10-L2-M06-C01-L01', 5, '%'],
      ['D10-L3-M07-C01-L01', 0.632, 'fraction'],
      ['D10-L3-M08-C01-L01', 0.04, 'unit'],
      ['D10-L3-M09-C01-L01', 480, 'bit/s'],
      ['D10-L4-M10-C01-L01', 12, 'count'],
      ['D10-L4-M11-C01-L01', 0.141, 'unit'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
    }
  });

  it('checks D20 worked-example answers, bilingual parity and source records', () => {
    const expected = [
      ['D20-L1-M01-C01-L01', 0.7, '°C'],
      ['D20-L1-M02-C01-L01', 4, 'observations/h'],
      ['D20-L1-M03-C01-L01', 0.8, 'fraction'],
      ['D20-L2-M04-C01-L01', 10, 'units'],
      ['D20-L2-M05-C01-L01', 24, 'observations'],
      ['D20-L2-M06-C01-L01', 180, 'min'],
      ['D20-L3-M07-C01-L01', 0.5, 'units'],
      ['D20-L3-M08-C01-L01', 0.75, 'fraction'],
      ['D20-L3-M09-C01-L01', 0.75, 'fraction'],
      ['D20-L4-M10-C01-L01', 0.6, 'fraction'],
      ['D20-L4-M11-C01-L01', 5 / 6, 'fraction'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
      expect(lesson?.language.en.sections.length).toBeGreaterThanOrEqual(3);
      expect(lesson?.language.hinglish.sections.length).toBeGreaterThanOrEqual(3);
      expect(lesson?.references.every((reference) => reference.reviewStatus === 'checked' && Boolean(reference.urlOrDoi))).toBe(true);
      expect(lesson?.limitations.some((limitation) => limitation.en.includes('approval') || limitation.en.includes('operational'))).toBe(true);
    }
  });

  it('checks D24 career planning examples and source boundaries', () => {
    const expected = [
      ['D24-L1-M01-C01-L01', 0.75, 'fraction'],
      ['D24-L1-M02-C01-L01', 0.8, 'fraction'],
      ['D24-L1-M03-C01-L01', 14.3, 'months'],
      ['D24-L2-M04-C01-L01', 3, 'count'],
      ['D24-L2-M05-C01-L01', 14, 'hours'],
      ['D24-L2-M06-C01-L01', 3, 'sections'],
      ['D24-L3-M07-C01-L01', 300000, 'INR'],
      ['D24-L3-M08-C01-L01', 3, 'components'],
      ['D24-L3-M09-C01-L01', 0.75, 'fraction'],
      ['D24-L4-M10-C01-L01', 3, 'components'],
      ['D24-L4-M11-C01-L01', 3, 'components'],
    ] as const;
    for (const [id, answer, unit] of expected) {
      const lesson = lessonRegistry.get(id);
      expect(lesson?.assessments[0].answer).toBe(answer);
      expect(lesson?.assessments[0].unit).toBe(unit);
      expect(lesson?.examples[0].result.en).toEqual(expect.any(String));
      expect(lesson?.examples[0].result.hinglish).toEqual(expect.any(String));
    }
    expect(careerProfiles).toHaveLength(12);
    expect(studyProgrammes).toHaveLength(12);
    expect(scholarshipRoutes).toHaveLength(5);
    expect(organisations).toHaveLength(12);
    expect(careerProfiles.every((profile) => profile.evidence.length > 0 && profile.limitations.length > 0)).toBe(true);
    expect(studyProgrammes.every((programme) => Boolean(programme.sourceUrl) && Boolean(programme.asOf) && Boolean(programme.budgetFit))).toBe(true);
    expect(JSON.stringify({ careerProfiles, studyProgrammes, scholarshipRoutes, organisations })).not.toMatch(/salary|guaranteed income|guaranteed return/i);
  });
});
