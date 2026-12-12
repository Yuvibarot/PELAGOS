# PELAGOS — Curriculum Manifest

**Status:** Canonical planning manifest; content not yet authored  
**Version:** 0.1.0  
**Date:** 2026-12-12

This manifest defines the complete academic shape without inflating trivial definitions into separate lessons. Each listed module is expected to contain meaningful chapters and lessons following `CONTENT_STANDARDS.md`. Detailed lesson records will be added as validated content packages.

## ID scheme

- Departments: `D01`–`D24`.
- Levels: `Dxx-L1` through `Dxx-L4`.
- Modules: `Dxx-Ly-M01` onward.
- Chapters: `Dxx-Ly-Mnn-C01` onward.
- Lessons: `Dxx-Ly-Mnn-Cnn-L01` onward.
- Concepts and exercises append `-Knn` and `-Xnn`.
- Assessments append `-A01` or use `Dxx-Ly-EXAM`.

Cross-department prerequisite references use stable IDs and are validated as a directed acyclic graph. Module and chapter labels below are planned canonical names; lesson granularity is set during authoring based on substantive learning objectives.

## Ocean and Earth core

### D01 — Oceanography & Ocean Science

- **L1 Explorer:** M01 Ocean Planet and Basins; M02 Seawater, Properties and Layers; M03 Waves, Tides and Currents.
- **L2 Practitioner:** M04 Physical Oceanography; M05 Chemical and Biological Oceanography; M06 Observations, Sampling and Data.
- **L3 Specialist:** M07 Air–Sea Interaction and Climate; M08 Ocean Circulation Dynamics; M09 Ocean Models and Uncertainty.
- **L4 Researcher:** M10 Current Research Questions; M11 Literature Reading and Reproducible Ocean Analysis.
- **Core outcomes:** Explain ocean systems, interpret profiles and observations, connect physical/chemical/biological processes and reason about uncertainty.

### D02 — Marine Geology & Geophysics

- **L1 Explorer:** M01 Earth Structure and Seafloor; M02 Rocks, Sediments and Landforms; M03 Earthquakes and Volcanoes.
- **L2 Practitioner:** M04 Plate Tectonics; M05 Marine Sedimentology; M06 Geophysical Observation Methods.
- **L3 Specialist:** M07 Seismic Methods; M08 Gravity, Magnetics and Heat Flow; M09 Basin and Hazard Interpretation.
- **L4 Researcher:** M10 Inverse Problems and Geohazards; M11 Open Marine Geophysics Literature.
- **Core outcomes:** Interpret seafloor formation, sediment processes, geophysical signals and the limits of subsurface inference.

### D03 — Hydrography & Ocean Mapping

- **L1 Explorer:** M01 What Hydrographers Measure; M02 Soundings, Datums and Charts; M03 Survey Day Narrative.
- **L2 Practitioner:** M04 Survey Planning; M05 Singlebeam and Multibeam Echo Sounding; M06 Quality Control and Deliverables.
- **L3 Specialist:** M07 Uncertainty Budgets and Standards; M08 Patch Tests and Calibration Concepts; M09 Modern Seafloor Mapping Workflows.
- **L4 Researcher:** M10 Research Survey Design; M11 Bathymetric Data Quality and Reproducibility.
- **Core outcomes:** Describe a hydrographic survey lifecycle, interpret bathymetry and separate conceptual learning from professional certification and operational compliance.

### D04 — GIS & Geospatial Engineering

- **L1 Explorer:** M01 Maps, Coordinates and Scale; M02 Layers and Spatial Questions; M03 Reading a Nautical Map.
- **L2 Practitioner:** M04 Coordinate Reference Systems; M05 Vector, Raster and Terrain; M06 Spatial Analysis Workflows.
- **L3 Specialist:** M07 Geodesy and Transformations; M08 Uncertainty, Topology and Metadata; M09 3D Geospatial Products.
- **L4 Researcher:** M10 Spatial Statistics; M11 Reproducible Geospatial Research.
- **Core outcomes:** Build defensible geospatial workflows and understand reference systems, transformations and uncertainty.

### D05 — Satellite Remote Sensing

- **L1 Explorer:** M01 Seeing Earth from Space; M02 Light, Wavelengths and Pixels; M03 Ocean Images.
- **L2 Practitioner:** M04 Sensors and Orbits; M05 Preprocessing and Classification; M06 Ocean and Coastal Applications.
- **L3 Specialist:** M07 Radiative Transfer Concepts; M08 Atmospheric and Water-Column Effects; M09 Validation and Error Analysis.
- **L4 Researcher:** M10 Advanced Retrievals; M11 Open Earth Observation Research.
- **Core outcomes:** Explain how satellite observations become geophysical products and evaluate their validation limits.

### D06 — Underwater Acoustics & Sonar

- **L1 Explorer:** M01 Sound Underwater; M02 Echoes and Sonograms; M03 Sonar in Exploration.
- **L2 Practitioner:** M04 Wave Physics and Decibels; M05 Singlebeam, Multibeam and Side-Scan; M06 Acoustic Data Interpretation.
- **L3 Specialist:** M07 Propagation, Refraction and Scattering; M08 Beamforming and Signal Processing; M09 Detection and Classification Limits.
- **L4 Researcher:** M10 Inverse Acoustic Problems; M11 Sonar Literature and Experiment Design.
- **Core outcomes:** Connect acoustic physics to sonar observations without confusing simplified classroom models with certified systems.

### D07 — Navigation & Positioning Systems

- **L1 Explorer:** M01 How Machines Know Where They Are; M02 Frames, Coordinates and Time; M03 Positioning Stories.
- **L2 Practitioner:** M04 GNSS; M05 INS and Dead Reckoning; M06 Acoustic Positioning.
- **L3 Specialist:** M07 Error Propagation and Geodesy; M08 Kalman Filtering Concepts; M09 Integrated Navigation and Integrity.
- **L4 Researcher:** M10 Estimation Theory; M11 Navigation Research and Experiment Design.
- **Core outcomes:** Explain positioning architectures, error sources, observability and the difference between educational and operational integrity.

### D08 — Marine Robotics & Autonomous Systems

- **L1 Explorer:** M01 Robots at Sea; M02 Vehicle Types and Missions; M03 Autonomy Vocabulary.
- **L2 Practitioner:** M04 AUV and ROV Systems; M05 Mission Planning; M06 Sensors, Actuators and Telemetry.
- **L3 Specialist:** M07 Guidance, Navigation and Control; M08 Autonomy and Fault Handling; M09 Multi-Sensor Perception.
- **L4 Researcher:** M10 Marine Autonomy Research; M11 Field Experiment Reproducibility.
- **Core outcomes:** Decompose a marine robot, plan a safe educational mission and relate autonomy algorithms to sensing and uncertainty.

### D09 — Submarines & Manned Submersibles

- **L1 Explorer:** M01 Human Exploration Below the Surface; M02 Buoyancy and Pressure Intuition; M03 Vehicle Mission Profiles.
- **L2 Practitioner:** M04 Vehicle Systems; M05 Buoyancy, Trim and Stability; M06 Human Factors and Mission Constraints.
- **L3 Specialist:** M07 Pressure, Materials and Risk Concepts; M08 Life-Support Awareness; M09 Operations and Certification Boundaries.
- **L4 Researcher:** M10 Historical and Current Design Research; M11 Ethics, Risk and Human Exploration.
- **Core outcomes:** Understand the systems context and risk boundaries of manned submersibles without receiving construction or emergency procedures.

### D10 — Oceanographic Instruments & Sensors

- **L1 Explorer:** M01 Measuring the Ocean; M02 Sensors and Signals; M03 Calibration as Trust.
- **L2 Practitioner:** M04 CTD and Water Sampling; M05 Optical, Acoustic and Chemical Sensors; M06 Data Quality and Maintenance Concepts.
- **L3 Specialist:** M07 Sensor Physics and Response; M08 Calibration, Drift and Uncertainty; M09 Instrument Integration.
- **L4 Researcher:** M10 Experimental Sensor Design; M11 Instrumentation Literature and Reproducibility.
- **Core outcomes:** Select and interpret sensors while recognizing calibration, drift, sampling and deployment limitations.

### D11 — Research Vessels & Maritime Operations

- **L1 Explorer:** M01 A Research Vessel as a Floating Laboratory; M02 Deck, Bridge and Lab Roles; M03 Expedition Rhythm.
- **L2 Practitioner:** M04 Vessel Systems and Survey Operations; M05 Watchkeeping and Data Handoffs; M06 Logistics and Environmental Constraints.
- **L3 Specialist:** M07 Survey Readiness and Risk; M08 Dynamic Positioning Concepts; M09 Operational Data Management.
- **L4 Researcher:** M10 Expedition Science Operations; M11 Vessel-Based Research Planning.
- **Core outcomes:** Connect vessel operations, scientific work and data quality while keeping operational training boundaries explicit.

### D12 — Offshore & Subsea Engineering

- **L1 Explorer:** M01 Infrastructure Beneath the Sea; M02 Loads, Materials and Environment; M03 Subsea Vocabulary.
- **L2 Practitioner:** M04 Offshore Structures; M05 Umbilicals, Pipelines and Cables; M06 Inspection and Monitoring Concepts.
- **L3 Specialist:** M07 Hydrodynamic and Environmental Loads; M08 Reliability and Integrity; M09 Subsea Systems Integration.
- **L4 Researcher:** M10 Risk, Reliability and Sustainability; M11 Engineering Case-Study Reading.
- **Core outcomes:** Describe offshore/subsea systems and reason about environmental loading, integrity and risk without unsafe construction instructions.

### D13 — Marine Biology, Ecology & Conservation

- **L1 Explorer:** M01 Ocean Life and Habitats; M02 Food Webs and Adaptation; M03 Human Impacts.
- **L2 Practitioner:** M04 Population and Community Ecology; M05 Sampling and Biodiversity; M06 Conservation Tools.
- **L3 Specialist:** M07 Ecosystem Function and Change; M08 Marine Protected Areas; M09 Quantitative Ecology.
- **L4 Researcher:** M10 Conservation Evidence; M11 Reproducible Ecological Research.
- **Core outcomes:** Interpret marine ecological observations, sampling bias and conservation evidence.

## Technology and quantitative core

### D14 — Artificial Intelligence for Ocean Exploration

- **L1 Explorer:** M01 What AI Can and Cannot Do at Sea; M02 Data, Labels and Sensors; M03 Responsible Automation.
- **L2 Practitioner:** M04 Supervised Learning; M05 Computer Vision for Marine Data; M06 Time Series and Anomaly Detection.
- **L3 Specialist:** M07 Deep Learning and Representation; M08 Domain Shift and Uncertainty; M09 Edge and Onboard AI.
- **L4 Researcher:** M10 Scientific ML; M11 Reproducible Marine AI Research.
- **Core outcomes:** Build and evaluate marine AI concepts with explicit data, uncertainty, validation and deployment limits; coding is separated from operational lessons.

### D15 — Marine Data Science & Scientific Computing

- **L1 Explorer:** M01 From Measurement to Evidence; M02 Tables, Plots and Units; M03 Reproducibility Intuition.
- **L2 Practitioner:** M04 Python for Scientific Data; M05 Cleaning, Quality Control and Visualization; M06 Statistics for Ocean Data.
- **L3 Specialist:** M07 Numerical Methods; M08 Spatiotemporal Analysis; M09 Scientific Workflows and Performance.
- **L4 Researcher:** M10 Uncertainty Quantification; M11 Reproducible Research Projects.
- **Core outcomes:** Analyze real scientific datasets, document units and uncertainty, and use local Python examples without requiring cloud services.

### D16 — Engineering Mathematics

- **L1 Explorer:** M01 Quantities, Units and Proportions; M02 Graphs and Change; M03 Vectors in the Real World.
- **L2 Practitioner:** M04 Calculus; M05 Linear Algebra; M06 Differential Equations and Probability.
- **L3 Specialist:** M07 Numerical Linear Algebra; M08 Vector Calculus and PDE Intuition; M09 Estimation and Optimization.
- **L4 Researcher:** M10 Mathematical Modeling; M11 Reading Technical Derivations.
- **Core outcomes:** Use mathematics as a tool for physical models, navigation, acoustics, estimation and data science.

### D17 — Applied Physics & Fluid Mechanics

- **L1 Explorer:** M01 Forces, Energy and Motion; M02 Pressure, Density and Buoyancy; M03 Fluids in Nature.
- **L2 Practitioner:** M04 Fluid Statics; M05 Fluid Dynamics; M06 Waves and Oscillations.
- **L3 Specialist:** M07 Viscous and Turbulent Flow; M08 Stratification and Rotation; M09 Modeling and Dimensionless Numbers.
- **L4 Researcher:** M10 Computational Fluid Concepts; M11 Physical Modeling and Validation.
- **Core outcomes:** Apply physics and fluid mechanics to ocean, vehicle, sensor and wave problems with clear assumptions.

### D18 — Electronics, Control & Instrumentation

- **L1 Explorer:** M01 Signals, Circuits and Measurements; M02 Feedback Intuition; M03 Embedded Systems at Sea.
- **L2 Practitioner:** M04 Analog and Digital Electronics; M05 Microcontrollers and Interfaces; M06 Control Fundamentals.
- **L3 Specialist:** M07 State-Space Control; M08 Real-Time Sensing; M09 Fault Detection and Instrument Integration.
- **L4 Researcher:** M10 Robust and Adaptive Control; M11 Research Instrument Prototyping Boundaries.
- **Core outcomes:** Understand sensing and control architectures without turning educational content into unsafe electrical or pressure-system procedures.

### D19 — Diving, Safety & Expedition Readiness

- **L1 Explorer:** M01 Risk Awareness and Team Culture; M02 Pressure and Human Physiology Concepts; M03 Expedition Preparation.
- **L2 Practitioner:** M04 Hazard Identification; M05 Communications and Documentation; M06 Environmental and Medical Awareness.
- **L3 Specialist:** M07 Safety Management Systems; M08 Human Factors and Incident Learning; M09 Professional Training Pathways.
- **L4 Researcher:** M10 Safety Evidence and Ethics; M11 Expedition Risk Research.
- **Core outcomes:** Build safety literacy and training awareness; this track never substitutes for accredited instruction or emergency guidance.

### D20 — Scientific Research & Expedition Planning

- **L1 Explorer:** M01 Asking Scientific Questions; M02 From Question to Observation; M03 Field Notes and Evidence.
- **L2 Practitioner:** M04 Study Design; M05 Sampling and Metadata; M06 Project and Expedition Logistics.
- **L3 Specialist:** M07 Power, Bias and Uncertainty; M08 Reproducible Workflows; M09 Research Communication.
- **L4 Researcher:** M10 Proposal and Literature Synthesis; M11 Open and Ethical Science.
- **Core outcomes:** Plan a defensible educational research project from question through evidence, metadata and communication.

## Optional beyond-ocean tracks

### D21 — Astronomy & Astrophysics

- **L1 Explorer:** M01 Night Sky and Scale; M02 Light as Information; M03 Solar System.
- **L2 Practitioner:** M04 Orbital Motion; M05 Stars and Galaxies; M06 Observational Methods.
- **L3 Specialist:** M07 Stellar Physics; M08 Cosmology Concepts; M09 Data-Driven Astronomy.
- **L4 Researcher:** M10 Astrophysical Inference; M11 Literature and Observation Projects.
- **Core outcomes:** Build an independent astronomy foundation and connect observation, physics and inference.

### D22 — Aviation & Aeronautical Science

- **L1 Explorer:** M01 Aircraft and Flight; M02 Four Forces; M03 Aviation Systems.
- **L2 Practitioner:** M04 Aerodynamics; M05 Propulsion and Performance; M06 Navigation and Weather Awareness.
- **L3 Specialist:** M07 Stability and Control; M08 Flight Instrumentation; M09 Human Factors and Safety.
- **L4 Researcher:** M10 Flight Test and Modeling Concepts; M11 Aeronautical Research Reading.
- **Core outcomes:** Understand flight principles and instrumentation without providing operational or certification instruction.

### D23 — Space Science & Exploration Technology

- **L1 Explorer:** M01 Space Missions; M02 Rockets and Orbits; M03 Robotic Exploration.
- **L2 Practitioner:** M04 Orbital Mechanics; M05 Spacecraft Subsystems; M06 Mission Operations Concepts.
- **L3 Specialist:** M07 Attitude and Guidance; M08 Remote Sensing from Space; M09 Mission Design Tradeoffs.
- **L4 Researcher:** M10 Space Systems Research; M11 Planetary Data and Literature.
- **Core outcomes:** Explain space systems and mission tradeoffs using physics, data and engineering context.

## Career and financial growth

### D24 — Career, Higher Studies & Financial Growth

- **L1 Explorer:** M01 Career Map of Ocean Technology; M02 Skills, Evidence and Portfolios; M03 Money and Time Basics.
- **L2 Practitioner:** M04 Role-Based Skill Matrices; M05 Projects, Internships and Research Literacy; M06 Applications and Communication.
- **L3 Specialist:** M07 Graduate Study and Scholarships; M08 Employability and Professional Boundaries; M09 Portfolio and Interview Practice.
- **L4 Researcher:** M10 Research Career Strategy; M11 Long-Term Financial and Learning Planning.
- **Core outcomes:** Compare roles, build evidence of capability and research dated, eligibility-limited education and funding options.

## Role relevance taxonomy

Every substantive lesson receives relevance tags for: Hydrographic Surveyor, Offshore Survey Engineer, Subsea Positioning Specialist, AUV Operations Specialist, ROV Pilot Technician, Submersible Operations Specialist, Oceanographic Technician, Marine GIS Specialist, Remote Sensing Scientist, Marine Robotics Engineer, Marine AI Engineer, Marine Data Scientist and Ocean Research Scientist.

Each tag has one of `Essential`, `Recommended`, `Optional`, `Specialist-only` and a short reason. Conceptual knowledge, software operation, programming, hardware maintenance and professional certification requirements remain separate fields.

