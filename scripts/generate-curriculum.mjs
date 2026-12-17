import { mkdir, writeFile, readdir, readFile } from 'node:fs/promises';

const levels = [
  { id: 'L1', name: 'Explorer', difficulty: 'introductory', lessonMinutes: 25, hours: 18 },
  { id: 'L2', name: 'Practitioner', difficulty: 'intermediate', lessonMinutes: 45, hours: 36 },
  { id: 'L3', name: 'Specialist', difficulty: 'advanced', lessonMinutes: 60, hours: 48 },
  { id: 'L4', name: 'Researcher', difficulty: 'research', lessonMinutes: 75, hours: 32 },
];

const commonCareers = {
  ocean: [
    ['Oceanographic Technician', 'Essential', 'Builds measurement and field-literacy foundations.'],
    ['Ocean Research Scientist', 'Recommended', 'Supports interpretation of observations and evidence.'],
    ['Marine Data Scientist', 'Recommended', 'Connects scientific records to reproducible analysis.'],
  ],
  mapping: [
    ['Hydrographic Surveyor', 'Essential', 'Builds the conceptual survey and mapping foundation.'],
    ['Offshore Survey Engineer', 'Recommended', 'Connects measurements to offshore decision contexts.'],
    ['Marine GIS Specialist', 'Essential', 'Supports spatial data interpretation and communication.'],
  ],
  navigation: [
    ['Subsea Positioning Specialist', 'Essential', 'Builds reference frames, sensors and uncertainty intuition.'],
    ['AUV Operations Specialist', 'Recommended', 'Supports mission-state and navigation reasoning.'],
    ['Marine Robotics Engineer', 'Recommended', 'Connects position estimates to vehicle systems.'],
  ],
  robotics: [
    ['AUV Operations Specialist', 'Essential', 'Supports mission planning and vehicle-state interpretation.'],
    ['ROV Pilot Technician', 'Recommended', 'Connects vehicle systems to supervised operations awareness.'],
    ['Marine Robotics Engineer', 'Essential', 'Builds systems, sensing and autonomy foundations.'],
  ],
  ai: [
    ['Marine AI Engineer', 'Essential', 'Connects machine-learning methods to marine sensing limits.'],
    ['Marine Data Scientist', 'Essential', 'Supports data preparation, evaluation and reproducibility.'],
    ['Remote Sensing Scientist', 'Recommended', 'Connects models to geophysical observations.'],
  ],
  data: [
    ['Marine Data Scientist', 'Essential', 'Builds reproducible scientific data and computing practice.'],
    ['Marine AI Engineer', 'Recommended', 'Supports trustworthy data preparation and evaluation.'],
    ['Ocean Research Scientist', 'Recommended', 'Connects computation to scientific evidence.'],
  ],
  research: [
    ['Ocean Research Scientist', 'Essential', 'Builds question, evidence and uncertainty discipline.'],
    ['Marine Data Scientist', 'Recommended', 'Supports reproducible scientific workflows.'],
    ['Hydrographic Surveyor', 'Optional', 'Connects field practice to research-quality records.'],
  ],
  optional: [
    ['Ocean Research Scientist', 'Optional', 'Extends quantitative and scientific reasoning beyond the ocean core.'],
    ['Marine Data Scientist', 'Optional', 'Provides transferable modeling and evidence skills.'],
  ],
  career: [
    ['Ocean Research Scientist', 'Recommended', 'Clarifies evidence, research and further-study pathways.'],
    ['Marine Data Scientist', 'Recommended', 'Connects portfolio evidence to data-focused roles.'],
  ],
};

const sourceFamilies = {
  ocean: ['NOAA Ocean Service or NOAA Ocean Exploration', 'UNESCO-IOC', 'peer-reviewed open-access oceanography literature'],
  geology: ['NOAA/NCEI', 'GEBCO', 'peer-reviewed marine geophysics literature'],
  hydrography: ['IHO standards and guidance', 'NOAA hydrographic resources', 'GEBCO where bathymetry is used'],
  gis: ['OGC standards', 'official geodesy or national mapping authority material', 'peer-reviewed geospatial methods'],
  remote: ['NASA Earthdata', 'ESA Earth observation resources', 'dataset/provider documentation'],
  acoustics: ['NOAA ocean acoustics education', 'official sonar/instrument documentation', 'peer-reviewed acoustics literature'],
  navigation: ['IHO or relevant standards', 'official GNSS/INS/acoustic positioning documentation', 'peer-reviewed estimation literature'],
  robotics: ['official vehicle/instrument documentation', 'WHOI/MBARI or equivalent research sources', 'peer-reviewed marine robotics literature'],
  submersible: ['official research-submersible sources', 'classification/safety guidance where educationally relevant', 'peer-reviewed engineering literature'],
  instruments: ['official instrument documentation', 'NOAA/UNESCO-IOC observing guidance', 'calibration and metrology references'],
  vessel: ['official research-vessel or maritime-operation sources', 'IMO/IHO context where applicable', 'documented case studies'],
  offshore: ['official engineering guidance', 'classification or standards documents where applicable', 'peer-reviewed subsea engineering literature'],
  biology: ['NOAA fisheries or ocean-life sources', 'UNESCO-IOC or conservation authorities', 'peer-reviewed ecology literature'],
  ai: ['official dataset documentation', 'peer-reviewed machine-learning methods', 'reproducibility and responsible-AI guidance'],
  data: ['official scientific dataset documentation', 'NIST/ISO statistical or measurement guidance where applicable', 'peer-reviewed methods'],
  math: ['NIST/BIPM SI guidance', 'open university mathematics texts', 'peer-reviewed numerical-methods references'],
  physics: ['NIST/BIPM SI guidance', 'open university physics/fluid-mechanics references', 'peer-reviewed physical-oceanography literature'],
  electronics: ['official component/instrument documentation', 'IEC/IEEE guidance where applicable', 'open engineering references'],
  safety: ['official training/safety authorities', 'institutional expedition safety systems', 'incident-learning literature'],
  research: ['official open-science guidance', 'research-methods literature', 'dataset and ethics documentation'],
  astronomy: ['NASA', 'ESA', 'peer-reviewed astronomy sources'],
  aviation: ['NASA aeronautics', 'official aviation authorities', 'peer-reviewed aeronautical science'],
  space: ['NASA', 'ESA', 'ISRO', 'peer-reviewed space-science sources'],
  career: ['dated official university and scholarship pages', 'official employer/professional-body pages', 'eligibility and cost documents'],
};

const departments = [
  ['D01', 'Oceanography & Ocean Science', 'ocean-core', 'ocean', 'ocean', ['Ocean Planet and Basins', 'Seawater, Properties and Layers', 'Waves, Tides and Currents', 'Physical Oceanography', 'Chemical and Biological Oceanography', 'Observations, Sampling and Data', 'Air–Sea Interaction and Climate', 'Ocean Circulation Dynamics', 'Ocean Models and Uncertainty', 'Current Research Questions', 'Literature Reading and Reproducible Ocean Analysis']],
  ['D02', 'Marine Geology & Geophysics', 'ocean-core', 'geology', 'research', ['Earth Structure and Seafloor', 'Rocks, Sediments and Landforms', 'Earthquakes and Volcanoes', 'Plate Tectonics', 'Marine Sedimentology', 'Geophysical Observation Methods', 'Seismic Methods', 'Gravity, Magnetics and Heat Flow', 'Basin and Hazard Interpretation', 'Inverse Problems and Geohazards', 'Open Marine Geophysics Literature']],
  ['D03', 'Hydrography & Ocean Mapping', 'ocean-core', 'hydrography', 'mapping', ['What Hydrographers Measure', 'Soundings, Datums and Charts', 'Survey Day Narrative', 'Survey Planning', 'Singlebeam and Multibeam Echo Sounding', 'Quality Control and Deliverables', 'Uncertainty Budgets and Standards', 'Patch Tests and Calibration Concepts', 'Modern Seafloor Mapping Workflows', 'Research Survey Design', 'Bathymetric Data Quality and Reproducibility']],
  ['D04', 'GIS & Geospatial Engineering', 'ocean-core', 'gis', 'mapping', ['Maps, Coordinates and Scale', 'Layers and Spatial Questions', 'Reading a Nautical Map', 'Coordinate Reference Systems', 'Vector, Raster and Terrain', 'Spatial Analysis Workflows', 'Geodesy and Transformations', 'Uncertainty, Topology and Metadata', '3D Geospatial Products', 'Spatial Statistics', 'Reproducible Geospatial Research']],
  ['D05', 'Satellite Remote Sensing', 'ocean-core', 'remote', 'mapping', ['Seeing Earth from Space', 'Light, Wavelengths and Pixels', 'Ocean Images', 'Sensors and Orbits', 'Preprocessing and Classification', 'Ocean and Coastal Applications', 'Radiative Transfer Concepts', 'Atmospheric and Water-Column Effects', 'Validation and Error Analysis', 'Advanced Retrievals', 'Open Earth Observation Research']],
  ['D06', 'Underwater Acoustics & Sonar', 'ocean-core', 'acoustics', 'navigation', ['Sound Underwater', 'Echoes and Sonograms', 'Sonar in Exploration', 'Wave Physics and Decibels', 'Singlebeam, Multibeam and Side-Scan', 'Acoustic Data Interpretation', 'Propagation, Refraction and Scattering', 'Beamforming and Signal Processing', 'Detection and Classification Limits', 'Inverse Acoustic Problems', 'Sonar Literature and Experiment Design']],
  ['D07', 'Navigation & Positioning Systems', 'ocean-core', 'navigation', 'navigation', ['How Machines Know Where They Are', 'Frames, Coordinates and Time', 'Positioning Stories', 'GNSS', 'INS and Dead Reckoning', 'Acoustic Positioning', 'Error Propagation and Geodesy', 'Kalman Filtering Concepts', 'Integrated Navigation and Integrity', 'Estimation Theory', 'Navigation Research and Experiment Design']],
  ['D08', 'Marine Robotics & Autonomous Systems', 'ocean-core', 'robotics', 'robotics', ['Robots at Sea', 'Vehicle Types and Missions', 'Autonomy Vocabulary', 'AUV and ROV Systems', 'Mission Planning', 'Sensors, Actuators and Telemetry', 'Guidance, Navigation and Control', 'Autonomy and Fault Handling', 'Multi-Sensor Perception', 'Marine Autonomy Research', 'Field Experiment Reproducibility']],
  ['D09', 'Submarines & Manned Submersibles', 'ocean-core', 'submersible', 'robotics', ['Human Exploration Below the Surface', 'Buoyancy and Pressure Intuition', 'Vehicle Mission Profiles', 'Vehicle Systems', 'Buoyancy, Trim and Stability', 'Human Factors and Mission Constraints', 'Pressure, Materials and Risk Concepts', 'Life-Support Awareness', 'Operations and Certification Boundaries', 'Historical and Current Design Research', 'Ethics, Risk and Human Exploration']],
  ['D10', 'Oceanographic Instruments & Sensors', 'ocean-core', 'instruments', 'ocean', ['Measuring the Ocean', 'Sensors and Signals', 'Calibration as Trust', 'CTD and Water Sampling', 'Optical, Acoustic and Chemical Sensors', 'Data Quality and Maintenance Concepts', 'Sensor Physics and Response', 'Calibration, Drift and Uncertainty', 'Instrument Integration', 'Experimental Sensor Design', 'Instrumentation Literature and Reproducibility']],
  ['D11', 'Research Vessels & Maritime Operations', 'ocean-core', 'vessel', 'ocean', ['A Research Vessel as a Floating Laboratory', 'Deck, Bridge and Lab Roles', 'Expedition Rhythm', 'Vessel Systems and Survey Operations', 'Watchkeeping and Data Handoffs', 'Logistics and Environmental Constraints', 'Survey Readiness and Risk', 'Dynamic Positioning Concepts', 'Operational Data Management', 'Expedition Science Operations', 'Vessel-Based Research Planning']],
  ['D12', 'Offshore & Subsea Engineering', 'ocean-core', 'offshore', 'mapping', ['Infrastructure Beneath the Sea', 'Loads, Materials and Environment', 'Subsea Vocabulary', 'Offshore Structures', 'Umbilicals, Pipelines and Cables', 'Inspection and Monitoring Concepts', 'Hydrodynamic and Environmental Loads', 'Reliability and Integrity', 'Subsea Systems Integration', 'Risk, Reliability and Sustainability', 'Engineering Case-Study Reading']],
  ['D13', 'Marine Biology, Ecology & Conservation', 'ocean-core', 'biology', 'ocean', ['Ocean Life and Habitats', 'Food Webs and Adaptation', 'Human Impacts', 'Population and Community Ecology', 'Sampling and Biodiversity', 'Conservation Tools', 'Ecosystem Function and Change', 'Marine Protected Areas', 'Quantitative Ecology', 'Conservation Evidence', 'Reproducible Ecological Research']],
  ['D14', 'Artificial Intelligence for Ocean Exploration', 'technology-core', 'ai', 'ai', ['What AI Can and Cannot Do at Sea', 'Data, Labels and Sensors', 'Responsible Automation', 'Supervised Learning', 'Computer Vision for Marine Data', 'Time Series and Anomaly Detection', 'Deep Learning and Representation', 'Domain Shift and Uncertainty', 'Edge and Onboard AI', 'Scientific ML', 'Reproducible Marine AI Research']],
  ['D15', 'Marine Data Science & Scientific Computing', 'technology-core', 'data', 'data', ['From Measurement to Evidence', 'Tables, Plots and Units', 'Reproducibility Intuition', 'Python for Scientific Data', 'Cleaning, Quality Control and Visualization', 'Statistics for Ocean Data', 'Numerical Methods', 'Spatiotemporal Analysis', 'Scientific Workflows and Performance', 'Uncertainty Quantification', 'Reproducible Research Projects']],
  ['D16', 'Engineering Mathematics', 'technology-core', 'math', 'research', ['Quantities, Units and Proportions', 'Graphs and Change', 'Vectors in the Real World', 'Calculus', 'Linear Algebra', 'Differential Equations and Probability', 'Numerical Linear Algebra', 'Vector Calculus and PDE Intuition', 'Estimation and Optimization', 'Mathematical Modeling', 'Reading Technical Derivations']],
  ['D17', 'Applied Physics & Fluid Mechanics', 'technology-core', 'physics', 'ocean', ['Forces, Energy and Motion', 'Pressure, Density and Buoyancy', 'Fluids in Nature', 'Fluid Statics', 'Fluid Dynamics', 'Waves and Oscillations', 'Viscous and Turbulent Flow', 'Stratification and Rotation', 'Modeling and Dimensionless Numbers', 'Computational Fluid Concepts', 'Physical Modeling and Validation']],
  ['D18', 'Electronics, Control & Instrumentation', 'technology-core', 'electronics', 'robotics', ['Signals, Circuits and Measurements', 'Feedback Intuition', 'Embedded Systems at Sea', 'Analog and Digital Electronics', 'Microcontrollers and Interfaces', 'Control Fundamentals', 'State-Space Control', 'Real-Time Sensing', 'Fault Detection and Instrument Integration', 'Robust and Adaptive Control', 'Research Instrument Prototyping Boundaries']],
  ['D19', 'Diving, Safety & Expedition Readiness', 'technology-core', 'safety', 'research', ['Risk Awareness and Team Culture', 'Pressure and Human Physiology Concepts', 'Expedition Preparation', 'Hazard Identification', 'Communications and Documentation', 'Environmental and Medical Awareness', 'Safety Management Systems', 'Human Factors and Incident Learning', 'Professional Training Pathways', 'Safety Evidence and Ethics', 'Expedition Risk Research']],
  ['D20', 'Scientific Research & Expedition Planning', 'technology-core', 'research', 'research', ['Asking Scientific Questions', 'From Question to Observation', 'Field Notes and Evidence', 'Study Design', 'Sampling and Metadata', 'Project and Expedition Logistics', 'Power, Bias and Uncertainty', 'Reproducible Workflows', 'Research Communication', 'Proposal and Literature Synthesis', 'Open and Ethical Science']],
  ['D21', 'Astronomy & Astrophysics', 'optional-beyond-ocean', 'astronomy', 'optional', ['Night Sky and Scale', 'Light as Information', 'Solar System', 'Orbital Motion', 'Stars and Galaxies', 'Observational Methods', 'Stellar Physics', 'Cosmology Concepts', 'Data-Driven Astronomy', 'Astrophysical Inference', 'Literature and Observation Projects']],
  ['D22', 'Aviation & Aeronautical Science', 'optional-beyond-ocean', 'aviation', 'optional', ['Aircraft and Flight', 'Four Forces', 'Aviation Systems', 'Aerodynamics', 'Propulsion and Performance', 'Navigation and Weather Awareness', 'Stability and Control', 'Flight Instrumentation', 'Human Factors and Safety', 'Flight Test and Modeling Concepts', 'Aeronautical Research Reading']],
  ['D23', 'Space Science & Exploration Technology', 'optional-beyond-ocean', 'space', 'optional', ['Space Missions', 'Rockets and Orbits', 'Robotic Exploration', 'Orbital Mechanics', 'Spacecraft Subsystems', 'Mission Operations Concepts', 'Attitude and Guidance', 'Remote Sensing from Space', 'Mission Design Tradeoffs', 'Space Systems Research', 'Planetary Data and Literature']],
  ['D24', 'Career, Higher Studies & Financial Growth', 'career', 'career', 'career', ['Career Map of Ocean Technology', 'Skills, Evidence and Portfolios', 'Money and Time Basics', 'Role-Based Skill Matrices', 'Projects, Internships and Research Literacy', 'Applications and Communication', 'Graduate Study and Scholarships', 'Employability and Professional Boundaries', 'Portfolio and Interview Practice', 'Research Career Strategy', 'Long-Term Financial and Learning Planning']],
];

const levelNames = ['L1', 'L2', 'L3', 'L4'];
const levelPrerequisites = {
  L1: [],
  L2: ['FOUNDATION-QUANTITIES-UNITS'],
  L3: ['FOUNDATION-QUANTITIES-UNITS', 'FOUNDATION-OBSERVATION-LITERACY'],
  L4: ['FOUNDATION-QUANTITIES-UNITS', 'FOUNDATION-OBSERVATION-LITERACY', 'FOUNDATION-RESEARCH-ETHICS'],
};

function careerRecords(key) {
  return commonCareers[key].map(([role, classification, reason]) => ({ role, classification, reason }));
}

const authoredLessonIds = (await readdir('content/lessons')).filter((file) => file.endsWith('.json'));

const authored = new Map(await Promise.all(authoredLessonIds.map(async (file) => {
  const data = await readFile('content/lessons/' + file);
  const { id, title, difficulty, estimatedMinutes, status, prerequisites, laboratories = [] } = JSON.parse(data);
  return [id, {
    id, title, difficulty, estimatedMinutes, status, bytes: data.length,
    requires: prerequisites.filter((p) => p.kind === 'lesson').map((p) => p.id),
    labs: laboratories.map(({ id, kind, title }) => ({ id, kind, title })),
  }];
})));

function createManifest() {
  return {
    schemaVersion: '1.0.0',
    generatedAt: '2026-12-12',
    status: 'blueprint',
    policy: {
      authoredLessonCount: authoredLessonIds.length,
      inventoryLessonPolicy: 'One integrated lesson blueprint per module at foundation stage. Expansion requires substantive objectives and must not split trivial definitions into pages.',
      contentStatusMeaning: 'Blueprint records are inventory, not published educational content.',
    },
    concepts: [
      { id: 'FOUNDATION-QUANTITIES-UNITS', title: 'Quantities, units and proportional reasoning' },
      { id: 'FOUNDATION-OBSERVATION-LITERACY', title: 'Observation, measurement and uncertainty literacy' },
      { id: 'FOUNDATION-RESEARCH-ETHICS', title: 'Research integrity, safety and evidence boundaries' },
    ],
    departments: departments.map(([id, name, focus, sourceKey, careerKey, moduleNames]) => {
      let moduleNumber = 1;
      let previousLessonId = null;
      return {
        id,
        name,
        focus,
        status: 'blueprint',
        sourceRequirements: sourceFamilies[sourceKey].map((source) => ({ requirement: source, status: 'required-before-publication' })),
        careerRelevance: careerRecords(careerKey),
        levels: levelNames.map((levelId) => {
          const level = levels.find((entry) => entry.id === levelId);
          // D08 begins its research level at ROS 2 (M09). Preserve existing lesson IDs.
          const researchStart = id === 'D08' ? 8 : 9;
          const start = levelId === 'L1' ? 0 : levelId === 'L2' ? 3 : levelId === 'L3' ? 6 : researchStart;
          const end = levelId === 'L4' ? moduleNames.length : levelId === 'L3' ? researchStart : start + 3;
          const modules = moduleNames.slice(start, end).map((moduleName) => {
            const moduleId = `${id}-${levelId}-M${String(moduleNumber++).padStart(2, '0')}`;
            const chapterId = `${moduleId}-C01`;
            const lessonId = `${chapterId}-L01`;
            const prerequisites = [...levelPrerequisites[levelId], ...(previousLessonId ? [previousLessonId] : [])];
            previousLessonId = lessonId;
            return {
              id: moduleId,
              name: moduleName,
              difficulty: level.difficulty,
              estimatedStudyHours: level.hours,
              prerequisites,
              careerRelevance: careerRecords(careerKey),
              sourceRequirements: sourceFamilies[sourceKey],
              chapters: [{
                id: chapterId,
                title: `${moduleName}: integrated concepts and evidence`,
                lessons: [{
                  id: lessonId,
                  title: `${moduleName}: foundations and evidence`,
                  status: 'blueprint',
                  difficulty: level.difficulty,
                  estimatedMinutes: level.lessonMinutes,
                  prerequisites,
                  learningObjectives: [
                    `Explain the central purpose and vocabulary of ${moduleName}.`,
                    `Interpret one observation, instrument output, system diagram or data representation related to ${moduleName}.`,
                    `State the assumptions, limitations and authoritative evidence required before applying ${moduleName}.`,
                  ],
                  careerRelevance: careerRecords(careerKey),
                  sourceRequirements: sourceFamilies[sourceKey],
                }],
              }],
            };
          });
          return { id: `${id}-${levelId}`, name: level.name, difficulty: level.difficulty, modules };
        }),
      };
    }),
  };
}

await mkdir('curriculum', { recursive: true });
const manifest = createManifest();
const summary = {
  schemaVersion: manifest.schemaVersion,
  generatedAt: manifest.generatedAt,
  policy: manifest.policy,
  counts: {
    departments: manifest.departments.length,
    levels: manifest.departments.reduce((total, department) => total + department.levels.length, 0),
    modules: manifest.departments.reduce((total, department) => total + department.levels.reduce((levelTotal, level) => levelTotal + level.modules.length, 0), 0),
  },
  departments: manifest.departments.map((department) => ({
    id: department.id,
    name: department.name,
    focus: department.focus,
    levels: department.levels.map((level) => ({
      id: level.id,
      name: level.name,
      difficulty: level.difficulty,
      modules: level.modules.map((module) => ({
        id: module.id,
        name: module.name,
        lesson: authored.get(module.chapters[0].lessons[0].id),
        chapterId: module.chapters[0].id,
        lessonId: module.chapters[0].lessons[0].id,
      })),
    })),
  })),
};
await writeFile('curriculum/manifest.json', `${JSON.stringify(manifest, null, 2)}\n`);
await writeFile('curriculum/summary.json', `${JSON.stringify(summary, null, 2)}\n`);
