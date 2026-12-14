# PELAGOS — Scientific Sources and Verification Strategy

**Status:** Phase 16 verification framework active; 209 lesson packages carry checked candidates but none are scientifically approved
**Version:** 0.23.0
**Date:** 2026-12-14

This document is a source registry, not a claim that every listed institution has reviewed PELAGOS. Source records must be completed with the exact page/document title, stable URL or DOI, access date, version/publication date and the claims they support before content is marked `Scientifically reviewed`.

## Source hierarchy

1. Primary official standards, observations, technical documentation and institutional education pages.
2. Peer-reviewed open-access papers and datasets with stable DOI/repository records.
3. University or professional educational material used only when scope and authorship are clear.
4. Secondary explainers only for orientation, never as sole support for safety, standards, quantitative claims, careers or admissions.

No source is accepted solely because it appears in a search result. Claims must be traceable to a specific passage, table, equation, dataset or standard section.

## Priority source families

The initial registry follows the project specification:

- NOAA — ocean observations, ocean science, hydrography and education.
- IHO — hydrographic standards and charting context.
- UNESCO-IOC — ocean science and observing context.
- GEBCO — global bathymetry and seafloor mapping datasets.
- NASA and ESA — Earth observation, astronomy and space science.
- ISRO — Indian space science and mission context.
- NIOT and INCOIS — Indian ocean technology, observing and ocean information context.
- WHOI, MBARI, Schmidt Ocean Institute and OceanX — research technology and expedition examples, subject to exact-source verification.
- Official instrument documentation — model/version-specific equipment behavior and specifications.

## Claim record

Future source records should conform to:

```ts
interface SourceRecord {
  id: string;
  authority: string;
  title: string;
  urlOrDoi: string;
  sourceType: 'standard' | 'official-data' | 'technical-doc' | 'peer-reviewed' | 'educational';
  publicationOrVersionDate?: string;
  accessedDate: string;
  supportsClaimIds: string[];
  scopeAndLimitations: string;
  reviewStatus: 'candidate' | 'checked' | 'approved' | 'superseded';
}
```

## Verification procedure

1. Record the claim in the review queue with a stable claim ID.
2. Locate a primary or peer-reviewed source and record the exact citation.
3. Check units, definitions, dates, geographic scope, model assumptions and version.
4. Compare the English and Hinglish wording for scientific parity.
5. Record reviewer, date and any uncertainty or disagreement.
6. Link the source to lessons, simulations or career records.
7. Reopen time-sensitive claims on the documented review date.

## Time-sensitive evidence

Careers, salaries, scholarships, admissions, professional requirements, equipment availability and current missions require publication/access dates, eligibility limitations and a review reminder. They must never be presented as universal or permanent facts.

## Current registry status

No individual scientific claim is marked approved. The five Phase 03 reference lessons record checked source candidates and explicit scope limitations; `needs-verification` remains the learner-facing status until a human scientific and bilingual review is recorded. The curriculum manifest still assigns source-family requirements to every department, module and lesson blueprint. Those requirements are an authoring queue, not a citation or a scientific review.

## Phase 03 checked source records

These records were opened and checked on **2026-12-12** while authoring the first lesson batch. “Checked” means the page was reachable and relevant to the stated introductory claim; it does not mean PELAGOS content has been scientifically approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-NOAA-PRESSURE-2026` | NOAA Ocean Service | [How does pressure change with ocean depth?](https://oceanservice.noaa.gov/facts/pressure.html) | Qualitative increase of hydrostatic pressure with depth | Checked; human review queued |
| `REF-NOAA-BUOYANCY-2026` | NOAA Ocean Service | [Build a boat](https://www.noaa.gov/office-education/outreach-communication/hands-on-science-activities/build-a-boat) | Displacement, buoyant force and Archimedes principle | Checked; human review queued |
| `REF-NOAA-SONAR-2026` | NOAA Ocean Service | [What is sonar?](https://oceanservice.noaa.gov/facts/sonar.html) | Sonar definition and active/passive distinction | Checked; human review queued |
| `REF-NOAA-SOUND-2026` | NOAA Ocean Service | [How far does sound travel in the ocean?](https://oceanservice.noaa.gov/facts/sound.html) | Environmental influences on underwater sound speed | Checked; human review queued |
| `REF-NOAA-COORDINATES-2026` | NOAA National Ocean Service | [What are latitude and longitude?](https://oceanservice.noaa.gov/education/tutorial_nautical_charts/nautical_charts02_information_2b.html) | Latitude, longitude, equator and prime meridian | Checked; human review queued |
| `REF-NOAA-UNDERWATER-NAV-2026` | NOAA Ocean Exploration | [Positioning for Science](https://oceanexplorer.noaa.gov/expedition-feature/19microbial-stowaways-logs-july1-2/) | Submerged positioning context and USBL | Checked; human review queued |
| `REF-WHOI-NAV-2026` | WHOI National Deep Submergence Facility | [AUV Sentry](https://ndsf.whoi.edu/sentry/) | Example of DVL, INS and acoustic navigation aid families on one research AUV | Checked; vehicle-specific scope only |

The lesson JSON records in `content/lessons/` carry these source IDs, access dates, claim IDs and limitations. A checked web page is not a reviewer identity, a peer-review decision or permission to generalize a vehicle-specific specification.

## Phase 05 D16 checked source records

These sources were opened and checked on **2026-12-12** while authoring the Engineering Mathematics batch. They support source-family selection and bounded teaching claims; they do not approve the lesson packages or their translations.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-NIST-SI-811-2026` | NIST | [Guide for the Use of the International System of Units (SI)](https://doi.org/10.6028/NIST.SP.811e2008) | SI units, prefixes and unit discipline | Checked; human review queued |
| `REF-NIST-UNCERTAINTY-1297-2026` | NIST | [Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results](https://www.nist.gov/system/files/documents/2017/05/09/tn1297s.pdf) | Standard uncertainty, propagation context and reporting boundaries | Checked; human review queued |
| `REF-NIST-STATS-2026` | NIST/SEMATECH | [Engineering Statistics Handbook](https://www.nist.gov/programs-projects/nistsematech-engineering-statistics-handbook) | Descriptive statistics, distributions and regression methods | Checked; human review queued |
| `REF-NIST-LEAST-SQUARES-2026` | NIST | [Least Squares](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm) | Least-squares objective and residual framing | Checked; human review queued |
| `REF-OPENSTAX-COLLEGE-ALGEBRA-2026` | OpenStax | [College Algebra 2e](https://openstax.org/details/books/college-algebra-2e) | Functions, logarithms, trigonometry and analytic geometry | Checked; human review queued |
| `REF-OPENSTAX-CALCULUS-2026` | OpenStax | [Calculus, Volume 1](https://openstax.org/details/books/calculus-volume-1) | Derivatives, integration, differential equations, multivariable and vector-calculus foundations | Checked; human review queued |
| `REF-NOAA-BATHYMETRY-MATH-2026` | NOAA Ocean Exploration | [Collecting and Visualizing Deep-Sea Data](https://oceanexplorer.noaa.gov/static/explainers/data.html) | Echo travel time, bathymetry and measurement-chain context | Checked; human review queued |
| `REF-NOAA-SOMP-2026` | NOAA Integrated Ocean and Coastal Mapping | [Standard Ocean Mapping Protocol: Bathymetry](https://iocm.noaa.gov/standards/SOMPFinal2024.pdf) | Mapping, uncertainty and non-certification boundaries | Checked; human review queued |

The D16 records use these source IDs with scope-and-limitations text. Exact claim-to-passage mapping and human sign-off remain open in `REVIEW_QUEUE.md`.

## Phase 05 D17 checked source records

These sources were opened and checked on **2026-12-12** while authoring Applied Physics & Fluid Mechanics. They support source-family selection and bounded teaching claims; they do not approve the lesson packages or their translations.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-OPENSTAX-UP1-2026` | OpenStax | [University Physics Volume 1](https://openstax.org/details/books/university-physics-volume-1) | Mechanics, rotation, gravitation, fluids, oscillations, waves and sound | Checked; human review queued |
| `REF-OPENSTAX-UP2-2026` | OpenStax | [University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2) | Thermodynamics, heat transfer, electricity, magnetism and electromagnetic foundations | Checked; human review queued |
| `REF-NASA-DRAG-2026` | NASA Glenn Research Center | [Drag Equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/) | Drag equation, coefficient and reference-area boundaries | Checked; human review queued |
| `REF-NASA-BERNOULLI-2026` | NASA Glenn Research Center | [Bernoulli's Equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/bernoullis-equation-1/) | Restricted Bernoulli form and assumptions | Checked; human review queued |
| `REF-NOAA-PRESSURE-2026` | NOAA Ocean Service | [How does pressure change with ocean depth?](https://oceanservice.noaa.gov/facts/pressure.html) | Hydrostatic pressure context in the ocean | Checked; human review queued |
| `REF-NOAA-BUOYANCY-2026` | NOAA Ocean Service | [Boat Building Challenge](https://oceanservice.noaa.gov/education/dyw-boat-building.html) | Displacement and buoyancy context | Checked; human review queued |
| `REF-NIST-SI-811-2026` | NIST | [Guide for the Use of the International System of Units (SI)](https://doi.org/10.6028/NIST.SP.811e2008) | Units, dimensions and physical reporting | Checked; human review queued |

The D17 records use these source IDs with scope-and-limitations text. Human review must verify the equations, numerical examples, simplified-model boundaries and Hinglish parity before any record can advance beyond `needs-verification`.

## Phase 05 D18 checked source records

These sources were opened and checked on **2026-12-12** while authoring Electronics, Control & Instrumentation. They support bounded teaching claims and source-family selection; they do not approve the lesson packages, translations, electrical safety wording or laboratory models.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-NIST-SI-811-2026` | NIST | [Guide for the Use of the International System of Units (SI)](https://doi.org/10.6028/NIST.SP.811e2008) | SI units, electrical quantities and reporting conventions | Checked; human review queued |
| `REF-OPENSTAX-UP2-2026` | OpenStax | [University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2) | Electricity, circuits, capacitors, current, resistance, diodes and magnetic foundations | Checked; human review queued |
| `REF-ARDUINO-API-2026` | Arduino | [Arduino Language Reference](https://docs.arduino.cc/language-reference/) | Analog I/O, digital I/O, Serial, SPI, Wire and embedded interface vocabulary | Checked; human review queued |
| `REF-RPI-HARDWARE-2026` | Raspberry Pi | [Raspberry Pi computer hardware documentation](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html) | GPIO, UART, SPI, I2C and 3.3 V hardware boundaries | Checked; human review queued |
| `REF-NOAA-CTD-2026` | NOAA Ocean Exploration | [CTD](https://oceanexplorer.noaa.gov/technology/ctd/) | CTD sensor-package context and ocean instrumentation examples | Checked; human review queued |
| `REF-NIST-TRACEABILITY-2026` | NIST | [Metrological Traceability: Frequently Asked Questions and NIST Policy](https://www.nist.gov/metrology/metrological-traceability) | Calibration chains, uncertainty and fitness-for-purpose boundaries | Checked; human review queued |
| `REF-UMICH-PID-2026` | University of Michigan | [Control Tutorials: PID Controller Design](https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=ControlDigital&section=ControlPID) | Feedback, PID terms, response behavior and control limitations | Checked; human review queued |
| `REF-NI-SAMPLING-2026` | National Instruments | [Acquiring an Analog Signal: Bandwidth, Nyquist Sampling Theorem, and Aliasing](https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/acquiring-an-analog-signal--bandwidth--nyquist-sampling-theorem-.html) | Sampling, aliasing, resolution and anti-alias filtering | Checked; human review queued |

The D18 records use these source IDs with scope-and-limitations text. Human review must verify circuit and control equations, numerical answers, exact source passages, marine connector/corrosion wording, electrical safety boundaries, Hinglish parity and laboratory accessibility before any record can advance beyond `needs-verification`.

## Phase 05 D01 checked source records

These sources were opened and checked on **2026-12-13** while authoring Oceanography & Ocean Science. They support bounded teaching claims and source-family selection; they do not approve the lesson packages, translations, regional case studies, dataset transcription or ocean visual models.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-NOAA-OCEAN-HISTORY-2026` | NOAA Ocean Exploration | [History of Ocean Exploration](https://origin.oceanexplorer.noaa.gov/history/exploration/) | Exploration history and interdisciplinary ocean-science themes | Checked; human review queued |
| `REF-NOAA-CHALLENGER-2026` | NOAA Ocean Exploration | [Breakthrough Years: the Challenger expedition](https://oceanexplorer.noaa.gov/history/timeline-the-breakthrough-years-1866-1922/) | 1872–1876 Challenger context, sounding and instrumentation | Checked; human review queued |
| `REF-NOAA-ONE-OCEAN-2026` | NOAA Ocean Service | [How many oceans are there?](https://oceanservice.noaa.gov/facts/howmanyoceans.html) | Connected ocean, basin names and Southern Ocean boundary caveat | Checked; human review queued |
| `REF-NOAA-OCEAN-DEPTH-2026` | NOAA Ocean Service | [How deep is the ocean?](https://oceanservice.noaa.gov/facts/oceandepth.html) | Rounded global depth and Challenger Deep context | Checked; human review queued |
| `REF-NOAA-THERMOCLINE-2026` | NOAA Ocean Service | [What is a thermocline?](https://oceanservice.noaa.gov/facts/thermocline.html) | Mixed layer, thermocline and depth-dependent temperature | Checked; human review queued |
| `REF-NOAA-WAVES-CURRENTS-2026` | NOAA Ocean Service | [Currents: Waves and the Coriolis Effect](https://oceanservice.noaa.gov/education/tutorial_currents/lessons/currents_tutorial.pdf) | Waves, Coriolis, Ekman and current concepts | Checked; human review queued |
| `REF-NOAA-TIDES-2026` | NOAA Ocean Service | [Tides and Water Levels](https://oceanservice.noaa.gov/education/tutorial_tides/lessons/ups_downs.html) | Tides, tidal currents and water-level observations | Checked; human review queued |
| `REF-NOAA-TSUNAMI-2026` | NOAA | [The science behind tsunamis](https://noaa.gov/explainers/science-behind-tsunamis) | Tsunami generation, long waves and depth dependence | Checked; human review queued |
| `REF-NOAA-CURRENTS-2026` | NOAA Ocean Service | [What is a current?](https://oceanservice.noaa.gov/facts/current.html) | Wind, tides, density-driven and thermohaline circulation | Checked; human review queued |
| `REF-NOAA-ACIDIFICATION-2026` | NOAA Ocean Service | [What is Ocean Acidification?](https://oceanservice.noaa.gov/facts/acidification.html) | CO₂ uptake, pH and carbonate chemistry | Checked; human review queued |
| `REF-WHOI-VENTS-2026` | Woods Hole Oceanographic Institution | [Hydrothermal Vents](https://www.whoi.edu/ocean-encounter/hydrothermal-vents/) | Deep-sea vents and chemosynthetic ecosystems | Checked; human review queued |
| `REF-NCEI-WOD23-2026` | NOAA NCEI | [World Ocean Database](https://www.ncei.noaa.gov/products/world-ocean-database) | WOD23 observations, quality-control and access context | Checked; human review queued |
| `REF-NCEI-WOD-SAMPLE-2026` | NOAA NCEI | [WOD sample output from wodASC](https://www.ncei.noaa.gov/data/oceans/woa/WOD/PROGRAMS/sampASC.txt) | Provenance for the bundled four-row observed profile extract | Checked; human review queued |
| `REF-ARGO-GDAC-2026` | Argo Data Management Team | [Data from GDACs](https://argo.ucsd.edu/data/data-from-gdacs/) | Official Argo NetCDF access, metadata and quality flags | Checked; human review queued |
| `REF-UNESCO-IOC-GOOS-2026` | UNESCO-IOC | [Essential Ocean Variables and GOOS](https://www.ioc.unesco.org/en/articles/essential-ocean-variables) | Coordinated observing and Essential Ocean Variables | Checked; human review queued |
| `REF-NOAA-ENSO-2026` | NOAA | [Understanding El Niño & ENSO](https://www.noaa.gov/understanding-el-nino) | Coupled Pacific ENSO and TAO observations | Checked; human review queued |
| `REF-NOAA-PMEL-INDIAN-OCEAN-2026` | NOAA Physical Sciences Laboratory | [Indian Ocean Climate and the Indian Ocean Dipole](https://www.cpc.ncep.noaa.gov/products/international/ocean_monitoring/indian/IO_monitoring_fcsts/description.html) | Indian Ocean, monsoon and basin-variability context | Checked; human review queued |
| `REF-NOAA-HYDROGRAPHY-2026` | NOAA National Ocean Service | [Hydrography and nautical charts tutorial](https://oceanservice.noaa.gov/education/tutorial_nautical_charts/nautical_charts07_hydrography.html) | Hydrographic surveys, tides, currents and navigation context | Checked; human review queued |

The D01 records use these source IDs with scope-and-limitations text. Human review must verify ocean equations, numerical answers, exact source passages, regional case-study wording, WOD sample transcription, source status, Hinglish parity, static visual alternatives and dataset accessibility before any record can advance beyond `needs-verification`.

## Phase 05 D02 checked source records

These sources were opened and checked on **2026-12-13** while authoring Marine Geology & Geophysics. They support bounded teaching claims and source-family selection; they do not approve the lesson packages, translations, terrain interpretation, hazard statements or deep-sea-mining environmental conclusions.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-USGS-DYNAMIC-EARTH-2026` | U.S. Geological Survey | [This Dynamic Earth: Developing the theory of plate tectonics](https://pubs.usgs.gov/gip/dynamic/developing.html) | Continental drift evidence, magnetic striping, seafloor spreading and plate-boundary context | Checked; human review queued |
| `REF-USGS-PLATE-SPEED-2026` | U.S. Geological Survey | [How fast do tectonic plates move?](https://www.usgs.gov/faqs/how-fast-do-tectonic-plates-move) | Plate-rate scale and geological-time conversion | Checked; human review queued |
| `REF-GEBCO-GRID-2026` | GEBCO | [Gridded Bathymetry Data](https://www.gebco.net/data-products/gridded-bathymetry-data) | Global terrain grids, source-type awareness and bathymetric interpretation boundaries | Checked; human review queued |
| `REF-NOAA-MARIANA-MAPPING-2026` | NOAA Ocean Exploration | [Seafloor Mapping](https://oceanexplorer.noaa.gov/explainers/mapping/) | Mariana Trench, Challenger Deep and direct versus satellite-derived mapping context | Checked; human review queued |
| `REF-NOAA-MID-ATLANTIC-RIDGE-2026` | NOAA Ocean Exploration | [NOAA Explorers Dive Into the Mysteries of the Mid-Atlantic Ridge](https://oceanexplorer.noaa.gov/news/noaa-dives-mid-atlantic-ridge/) | Mid-Atlantic Ridge divergence, volcanism, earthquakes and vent exploration | Checked; human review queued |
| `REF-NOAA-TURBIDITY-2026` | NOAA Ocean Service | [What is a turbidity current?](https://oceanservice.noaa.gov/facts/turbidity.html) | Density-driven sediment flows, submarine canyons and graded deposits | Checked; human review queued |
| `REF-NCEI-MARINE-GEOPHYSICS-2026` | NOAA NCEI | [Marine Geophysics](https://www.ncei.noaa.gov/products/marine-geology-geophysics/geophysics) | Gravity, magnetic and marine seismic reflection data families | Checked; human review queued |
| `REF-NCEI-TRACKLINE-2026` | NOAA NCEI | [Marine Trackline Geophysical Data](https://www.ngdc.noaa.gov/mgg/gdas/) | Bathymetry, magnetics, gravity, seismic and cruise metadata provenance | Checked; human review queued |
| `REF-NOAA-SUBBOTTOM-2026` | NOAA Ocean Exploration | [Sub-Bottom Profiler](https://oceanexplorer.noaa.gov/technology/sub-bottom-profiler/) | Shallow stratigraphy and complementary geological observations | Checked; human review queued |
| `REF-NOAA-SOMP-GEOPHYSICS-2026` | NOAA Integrated Ocean and Coastal Mapping | [Standard Ocean Mapping Protocol](https://iocm.noaa.gov/standards/standard-ocean-mapping-protocol.html) | Sub-bottom profiling and magnetometry method boundaries | Checked; human review queued |
| `REF-NOAA-VENTS-2026` | NOAA Ocean Exploration | [Hydrothermal Vents Fact Sheet](https://oceanexplorer.noaa.gov/wp-content/uploads/2022/10/hydrothermal-vents-fact-sheet.pdf) | Vent formation near spreading systems and Indian Ocean ridge context | Checked; human review queued |
| `REF-WHOI-VENTS-2026` | Woods Hole Oceanographic Institution | [Hydrothermal vents](https://www.whoi.edu/ocean-learning-hub/ocean-topics/how-the-ocean-works/seafloor-below/hydrothermal-vents/) | Magma-heated fluids, pressure, mineral precipitation and vent ecosystems | Checked; human review queued |
| `REF-WHOI-INDIAN-VENTS-2017` | Woods Hole Oceanographic Institution / IIOE2 | [Hydrothermal activity is widespread in the Indian Ocean](https://web.whoi.edu/iioe2/wp-content/uploads/sites/90/2017/09/Humphris_Indian_Ocean_talk.pdf) | Indian Ocean vent-system case-study lead | Checked; human review queued |
| `REF-USGS-TURBIDITY-2009` | U.S. Geological Survey | [Processes that initiate turbidity currents and their influence on turbidites](https://doi.org/10.2110/jsr.2009.046) | Multiple turbidity-current initiation mechanisms and inverse interpretation | Checked; human review queued |
| `REF-BOEM-MAGNETIC-2014` | Bureau of Ocean Energy Management | [What is a marine magnetic survey?](https://www.boem.gov/sites/default/files/about-boem/BOEM-Regions/Atlantic-Region/Outreach-Meetings/Non-Acoustic-Sources-Handout.pdf) | Magnetic-field variation and non-unique subsurface interpretation | Checked; human review queued |
| `REF-ISA-FAQ-2026` | International Seabed Authority | [Q&A on the ISA](https://isa.org.jm/faq-for-media/) | Mineral categories, exploration-contract status and regulatory context | Checked; human review queued |
| `REF-ISA-ENV-THRESHOLDS-2026` | International Seabed Authority | [Environment Thresholds](https://isa.org.jm/protection-of-the-marine-environment/environment-thresholds/) | Environmental indicators, monitoring, uncertainty and precaution | Checked; human review queued |

The D02 records use these source IDs with scope-and-limitations text. Human review must verify geological equations, numerical examples, source passages, Mariana/Mid-Atlantic/Indian Ocean case-study wording, terrain-grid labelling, sub-bottom and geophysical-method boundaries, deep-sea-mining status/uncertainty language, Hinglish parity, static visual alternatives and accessibility before any record can advance beyond `needs-verification`.

## Phase 05 D03 checked source records

These sources were opened and checked on **2026-12-13** while authoring Hydrography & Ocean Mapping. They support bounded teaching claims and official-source selection; they do not approve the lesson packages, translations, synthetic sounding data, chart-like visuals, laboratory outputs or professional qualification wording.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-IHO-S44-2024` | International Hydrographic Organization | [S-44 Standards for Hydrographic Surveys, Edition 6.2.0](https://iho.int/uploads/user/pubs/standards/s-44/S-44_Edition_6.2.0_adopted.pdf) | Intended use, bathymetric coverage, uncertainty, quality and responsible-authority boundary | Checked; human review queued |
| `REF-IHO-S100-521-2025` | International Hydrographic Organization | [S-100 Universal Hydrographic Data Model, Edition 5.2.1](https://iho.int/uploads/user/pubs/standards/s-100/S-100%20Ed%205.2.1_FINAL.pdf) | Digital hydrographic data framework, metadata and interoperable product context | Checked; human review queued |
| `REF-IHO-GI-REGISTRY-2026` | International Hydrographic Organization | [IHO Geospatial Information Registry](https://registry.iho.int/document/list.do) | Current S-100 product/version index, including S-102 Bathymetric Surface | Checked; human review queued |
| `REF-IHO-STANDARDS-2026` | International Hydrographic Organization | [IHO Standards and Specifications](https://iho.int/standards-and-specifications) | Current edition index for S-44 and IBSC competence standards | Checked; human review queued |
| `REF-IHO-S5A-2026` | IHO / FIG / ICA IBSC | [S-5A Category A Hydrographic Surveyors, Edition 2.0.0](https://iho.int/uploads/user/pubs/standards/s-5/S-5A_ED%202.0.0_FINAL.pdf) | Category A competence purpose and capstone context; not a PELAGOS qualification | Checked; human review queued |
| `REF-IHO-S5B-2026` | IHO / FIG / ICA IBSC | [S-5B Category B Hydrographic Surveyors, Edition 2.0.0](https://iho.int/uploads/user/pubs/standards/s-5/S-5B_ED%202.0.0_FINAL.pdf) | Category B practical-comprehension purpose; not a PELAGOS qualification | Checked; human review queued |
| `REF-IHO-IBSC-FAQ-2025` | IHO / FIG / ICA IBSC | [IBSC Frequently Asked Questions, Version 1.0.3](https://iho.int/uploads/user/pubs/standards/s-5/IBSC_2025_EN_FAQ_v1.0.3.pdf) | Distinguishes Category A/B-trained from certified hydrographers | Checked; human review queued |
| `REF-NOAA-HYDROGRAPHY-2026` | NOAA Office of Coast Survey | [Learn about hydrography](https://nauticalcharts.noaa.gov/learn/learn-about-hydrography.html) | Survey objectives, water-depth measurement and charting context | Checked; human review queued |
| `REF-NOAA-HYDRO-EQUIPMENT-2026` | NOAA Office of Coast Survey | [Hydrographic survey equipment](https://www.nauticalcharts.noaa.gov/learn/hydrographic-survey-equipment.html) | Single-beam, multibeam and side-scan roles | Checked; human review queued |
| `REF-NOAA-SOUND-SPEED-2022` | NOAA Office of Coast Survey | [Sound Speed Corrections for Multibeam Surveys](https://nauticalcharts.noaa.gov/publications/docs/standards-and-requirements/specs/HSSD_2022.pdf) | Sound-speed effects on depth and apparent sounding position | Checked; human review queued |
| `REF-NOAA-DATUMS-2026` | NOAA National Geodetic Survey / CO-OPS | [Datums and Reference Frames](https://geodesy.noaa.gov/datums/) | Horizontal datums, geodetic reference frames and ellipsoid context | Checked; human review queued |
| `REF-NOAA-VERTICAL-DATUMS-2026` | NOAA National Geodetic Survey | [Vertical Datums](https://geodesy.noaa.gov/datums/vertical/index.shtml) | Vertical reference surfaces and transformation boundaries | Checked; human review queued |
| `REF-NOAA-TIDAL-DATUMS-2026` | NOAA Tides and Currents | [Tidal Datums](https://tidesandcurrents.noaa.gov/datum_options.html) | Local tidal references, chart datum and water-level context | Checked; human review queued |
| `REF-GEBCO-GRID-2026` | GEBCO | [Gridded Bathymetry Data](https://www.gebco.net/data-products/gridded-bathymetry-data) | Open bathymetric grids, source type and compilation limitations | Checked; human review queued |
| `REF-GEBCO-SEABED2030-2026` | GEBCO / The Nippon Foundation | [Seabed 2030 Project](https://www.gebco.net/about-us/seabed2030-project) | Global mapping initiative and open-data context | Checked; human review queued |

The D03 records use these source IDs with scope-and-limitations text. Human review must verify IHO edition and scope wording, datums and sign conventions, equations, numerical examples, source passages, GEBCO/Seabed 2030 wording, Category A/B non-certification, synthetic-data provenance, Hinglish parity, static visual alternatives and accessibility before any record can advance beyond `needs-verification`.

## Phase 05 D04 checked source records

These sources were opened and checked on **2026-12-13** while authoring GIS & Geospatial Engineering. They support bounded format, CRS, QGIS, open-data and observation-context claims; they do not approve the lesson packages, translations, illustrative geometries, spatial-analysis outputs or portfolio decisions.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-QGIS-344-MANUAL-2026` | QGIS Project | [QGIS 3.44 User Guide](https://docs.qgis.org/3.44/en/docs/user_manual/) | QGIS layer, raster/vector, Processing, 3D and web-mapping tutorial context | Checked; human review queued |
| `REF-QGIS-CRS-344-2026` | QGIS Project | [Working with Projections](https://docs.qgis.org/3.44/en/docs/user_manual/working_with_projections/working_with_projections.html) | Project CRS, on-the-fly transformation, projection choice and measurement caveats | Checked; human review queued |
| `REF-QGIS-GEOREFERENCER-344-2026` | QGIS Project | [Georeferencer](https://docs.qgis.org/3.44/en/docs/user_manual/managing_data_source/georeferencer.html) | Ground-control points, transformation, residuals and output workflow | Checked; human review queued |
| `REF-IETF-RFC7946-2026` | Internet Engineering Task Force | [RFC 7946: The GeoJSON Format](https://datatracker.ietf.org/doc/rfc7946/) | GeoJSON structure and WGS 84 longitude/latitude boundary | Checked; human review queued |
| `REF-OGC-GEOPACKAGE-140-2026` | Open Geospatial Consortium | [GeoPackage Encoding Standard](https://www.ogc.org/standards/geopackage/) | SQLite-based vector/raster/tile/non-spatial container context | Checked; human review queued |
| `REF-OGC-GEOTIFF-11-2026` | Open Geospatial Consortium | [OGC GeoTIFF Standard](https://www.ogc.org/standards/geotiff/) | Raster georeferencing and GeoTIFF context | Checked; human review queued |
| `REF-ESRI-SHAPEFILE-TECHNICAL-1998` | Esri | [ESRI Shapefile Technical Description](https://support.esri.com/en-us/technical-paper/esri-shapefile-technical-description-254) | Legacy Shapefile geometry, record structure and practical limits | Checked; human review queued |
| `REF-POSTGIS-MANUAL-2026` | PostGIS Project | [PostGIS documentation](https://postgis.net/docs/postgis-en.html) | Spatial database types, indexes and functions | Checked; human review queued |
| `REF-UNIDATA-NETCDF-BEST-PRACTICES-2026` | UCAR Unidata | [NetCDF Best Practices](https://docs.unidata.ucar.edu/netcdf/NUG/best_practices.html) | NetCDF metadata, coordinate systems and gridded-science conventions | Checked; human review queued |
| `REF-NATURALEARTH-TERMS-2026` | Natural Earth | [Terms of Use](https://www.naturalearthdata.com/about/terms-of-use/) | Public-domain comparison-source and scale/generalization context | Checked; human review queued |
| `REF-NATURALEARTH-110M-COASTLINE-2026` | Natural Earth | [1:110m Physical Vectors: Coastline](https://www.naturalearthdata.com/downloads/110m-physical-vectors/) | Generalized coastline comparison and scale limitation | Checked; human review queued |
| `REF-NCEI-WOD-SAMPLE-2026` | NOAA National Centers for Environmental Information | [WOD sample output](https://www.ncei.noaa.gov/data/oceans/woa/WOD/PROGRAMS/sampASC.txt) | Provenance for the four observed points copied into the local D04 layer pack | Checked; human review queued |
| `REF-GEBCO-GRID-2026` | GEBCO | [Gridded Bathymetry Data](https://www.gebco.net/data-products/gridded-bathymetry-data) | Open bathymetry context; local teaching cells are not GEBCO values | Checked; human review queued |

The D04 records use these source IDs with scope-and-limitations text. Human review must verify CRS/projection and format claims, spatial-analysis assumptions, numerical examples, exact source passages, Natural Earth licensing/scale wording, the WOD transcription, observed-versus-illustrative provenance, Hinglish parity, static visual alternatives and accessibility before any record can advance beyond `needs-verification`.

## Phase 05 D05 checked source records

These official mission, processing and data-service pages were opened and checked on **2026-12-13** while authoring Satellite Remote Sensing. “Checked” means the page was reachable and relevant to the bounded claim; it does not mean PELAGOS content, translation, mission status or retrieval is scientifically approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-ESA-SENTINEL-MISSIONS-2026` | European Space Agency | [The Sentinel missions](https://www.esa.int/cs/missions/about-us/directorates/earth-observation-programmes/copernicus/the-sentinel-missions) | Sentinel-1/2/3 mission-family distinctions and marine observation context | Checked; human review queued |
| `REF-ESA-SENTINEL1-2026` | European Space Agency | [Sentinel-1](https://new.esa.int/missions/about-us/directorates/earth-observation-programmes/copernicus/sentinel-1-3) | All-weather, day/night C-band SAR context | Checked; human review queued |
| `REF-USGS-LANDSAT-MISSIONS-2026` | U.S. Geological Survey | [Landsat satellite missions](https://www.usgs.gov/landsat-missions/landsat-satellite-missions) | Landsat history, orbit and coastal application boundary | Checked; human review queued |
| `REF-NASA-MODIS-SPECS-2026` | NASA | [MODIS specifications](https://modis.gsfc.nasa.gov/about/specifications.php) | Spectral bands, thermal and ocean-colour instrument context | Checked; human review queued |
| `REF-NASA-MODIS-DATA-2026` | NASA | [MODIS data products](https://modis.gsfc.nasa.gov/data/) | Ocean/atmosphere/land product and derived-variable context | Checked; human review queued |
| `REF-NASA-EARTHDATA-PROCESSING-2024` | NASA Earth Science Data Systems | [EOSDIS data processing levels](https://www.earthdata.nasa.gov/s3fs-public/2024-02/ESDS-RFC-050-EOSDIS-Processing%20Levels-v1.pdf) | L0/L1/L2/L3/L4 and direct-versus-derived vocabulary | Checked; human review queued |
| `REF-NASA-MOD09-GUIDE-2025` | NASA | [MODIS surface reflectance user guide](https://www.earthdata.nasa.gov/s3fs-public/2025-04/MOD09_User_Guide_V5.pdf) | Atmospheric correction and surface-reflectance limitations | Checked; human review queued |
| `REF-NASA-SWOT-OVERVIEW-2022` | NASA/JPL and CNES | [SWOT mission overview](https://swot.jpl.nasa.gov/resources/171/swot-nasa-cnes-satellite-to-survey-the-worlds-water-mission-overview/) | Water-surface height, ocean and inland-water mission context | Checked; human review queued |
| `REF-NASA-SWOT-PAYLOAD-2017` | NASA/JPL and CNES | [SWOT payload](https://swot.jpl.nasa.gov/resources/91/swot-payload/) | KaRIn interferometer and nadir-altimeter context | Checked; human review queued |
| `REF-ISRO-EOS06-2022` | ISRO | [EOS-06 / Oceansat-3](https://www.isro.gov.in/EOS_06.html) | Indian ocean-colour, wind and payload context | Checked; human review queued |
| `REF-ISRO-OCEAN-SCIENCE-2026` | ISRO | [Ocean science missions and services](https://www.isro.gov.in/OceanScience.html) | Oceansat, SARAL and SCATSAT context | Checked; human review queued |
| `REF-ISRO-OCEANSAT3-MONTHLY-2024` | ISRO | [Oceansat-3 monthly dynamics](https://www.isro.gov.in/Monthly_Dynamics_of_the_Global_Biosphere.html) | OCM-3 and SCAT-3 example output context | Checked; human review queued |
| `REF-GEE-QUICKSTART-2026` | Google | [Earth Engine quickstart](https://developers.google.com/earth-engine/reference/Quickstart) | Optional online image-collection workflow | Checked; human review queued |
| `REF-GEE-IMAGE-OVERVIEW-2026` | Google | [Earth Engine image overview](https://developers.google.com/earth-engine/guides/image_overview) | Bands, properties and projections | Checked; human review queued |
| `REF-COPERNICUS-MARINE-DATASTORE-2026` | Copernicus Marine Service | [Copernicus Marine Data Store](https://data.marine.copernicus.eu/products) | Satellite, model and in-situ marine products | Checked; human review queued |
| `REF-COPERNICUS-MARINE-ACCESS-2026` | Copernicus Marine Service | [How to access and download data](https://help.marine.copernicus.eu/en/articles/16733110-how-to-access-and-download-copernicus-marine-data) | Catalogue, subset/file/map access and account boundary | Checked; human review queued |

The D05 records use these source IDs with scope-and-limitations text. Human review must verify current mission status, instrument/product wording, processing-level interpretation, units, equations, retrieval domains, cloud/atmosphere/water-column boundaries, synthetic CSV labels, exact source passages, Hinglish parity, static visual alternatives and accessibility before any record can advance beyond `needs-verification`.

## Phase 06 D06 checked source records

These official education, methods and research-instrument pages were opened and checked on **2026-12-13** while authoring Underwater Acoustics & Sonar. “Checked” means the page was reachable and relevant to the bounded claim; it does not mean PELAGOS content, translation, numerical examples, propagation model or environmental-impact wording is scientifically approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-NOAA-ACOUSTICS-SURVEYING-2026` | NOAA Ocean Service | [Surveying and Mapping PEIS](https://oceanservice.noaa.gov/about/environmental-compliance/surveying-mapping.html) | Pressure variation, seawater sound speed, underwater dB reference and frequency/range context | Checked; human review queued |
| `REF-NOAA-SOUND-OCEAN-2026` | NOAA Ocean Service | [Understanding Sound in the Ocean](https://cd1-www.fisheries.noaa.gov/insight/understanding-sound-ocean) | Ocean sound, environmental dependencies and marine-life context | Checked; human review queued |
| `REF-NOAA-SONAR-FACTSHEET-2025` | NOAA Ocean Exploration | [Sonar fact sheet](https://oceanexplorer.noaa.gov/wp-content/uploads/2025/04/sonar-fact-sheet.pdf) | Transmit/receive transducer, echo travel time and sound-speed range teaching context | Checked; human review queued |
| `REF-NOAA-SONAR-CHARTS-2026` | NOAA Ocean Service | [Sound-speed profiles and refraction](https://oceanservice.noaa.gov/education/tutorial_nautical_charts/nautical_charts06_tools_6b.html) | Sound-speed profiles, temperature/salinity/density effects and refraction | Checked; human review queued |
| `REF-NOAA-SOUND-TRAVEL-2026` | NOAA Ocean Service | [How far does sound travel in the ocean?](https://oceanservice.noaa.gov/facts/sound.html?platform=hootsuite) | SOFAR/deep sound channel and hydrophone context | Checked; human review queued |
| `REF-NOAA-SIDESCAN-2026` | NOAA Ocean Exploration | [Side-scan sonar](https://oceanexplorer.noaa.gov/technology/sonar-side-scan/) | Side-scan backscatter, shadows and bathymetry limitation | Checked; human review queued |
| `REF-NOAA-MULTIBEAM-2026` | NOAA Ocean Exploration | [Multibeam sonar](https://origin.oceanexplorer.noaa.gov/technology/sonar-multibeam/) | Beam fan, two-way travel time, speed, backscatter and resolution trade-offs | Checked; human review queued |
| `REF-NOAA-HYDRO-EQUIPMENT-2026` | NOAA Office of Coast Survey | [Hydrographic survey equipment](https://www.nauticalcharts.noaa.gov/learn/hydrographic-survey-equipment.html) | CTD and sound-speed-profile measurement context | Checked; human review queued |
| `REF-NOAA-XBT-2026` | NOAA Ocean Exploration | [Expendable bathythermograph](https://oceanexplorer.noaa.gov/ocean-fact/xbt/) | Temperature-depth and sound-speed-profile workflow | Checked; human review queued |
| `REF-WHOI-HYDROPHONE-AHA-2026` | Woods Hole Oceanographic Institution | [Autonomous Hydrophone Array](https://www.whoi.edu/ocean-learning-hub/ocean-topics/ocean-tech/acoustics/autonomous-hydrophone-array-aha/) | Passive hydrophones, arrays and long-range SOFAR observations | Checked; human review queued |
| `REF-DOSITS-DECIBELS-2026` | Discovery of Sound in the Sea | [Introduction to decibels](https://dosits.org/science/advanced-topics/introduction-to-decibels/) | Intensity/pressure levels and the 1 μPa underwater reference | Checked; human review queued |
| `REF-DOSITS-SONAR-EQUATION-2026` | Discovery of Sound in the Sea | [Sonar equation](https://dosits.org/science/advanced-topics/sonar-equation/) | Source level, transmission loss, target strength, noise, array gain and SNR | Checked; human review queued |
| `REF-DOSITS-DETECTION-THRESHOLD-2026` | Discovery of Sound in the Sea | [Detection threshold for sonar](https://dosits.org/science/advanced-topics/detection-threshold-for-sonar/) | Active/passive detection equations and SNR teaching boundary | Checked; human review queued |
| `REF-DOSITS-SOFAR-2026` | Discovery of Sound in the Sea | [Sound travel in the SOFAR channel](https://dosits.org/science/movement/sofar-channel/sound-travel-in-the-sofar-channel/) | Sound-speed minimum, refraction and low-frequency propagation context | Checked; human review queued |
| `REF-DOSITS-REFRACTION-2026` | Discovery of Sound in the Sea | [Refraction](https://dosits.org/science/movement/how-does-sound-move/refraction/) | Refraction from temperature, salinity and pressure changes | Checked; human review queued |

The D06 records use these source IDs with scope-and-limitations text. Human review must verify reference levels, sign conventions, sound-speed and refraction assumptions, simplified attenuation and Doppler models, sonar-mode boundaries, environmental-impact wording, exact source passages, synthetic echo labels, Hinglish parity, static visual alternatives and accessibility before any record can advance beyond `needs-verification`.

## Phase 07 D07 checked source records

These official positioning, hydrographic and research-vehicle pages were opened and checked on **2026-12-13** while authoring Navigation & Positioning Systems. “Checked” means the page was reachable and relevant to the bounded claim; it does not mean PELAGOS content, numerical examples, vehicle-specific specifications, translation or operational guidance is scientifically approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-GPS-GOV-ACCURACY-2026` | GPS.gov / U.S. Government | [GPS Accuracy](https://www.gps.gov/gps-accuracy) | Signal-in-space versus user accuracy; geometry, blockage, atmosphere, multipath and receiver-design error sources | Checked; human review queued |
| `REF-GPS-GOV-POSTER-2025` | GPS.gov / U.S. Government | [How GPS Works educational poster](https://www.gps.gov/sites/default/files/2025-08/Educational_Poster.pdf) | Introductory satellite-ranging geometry, timing and four-satellite 3D-fix context | Checked; human review queued |
| `REF-GPS-GOV-TIME-2026` | GPS.gov / U.S. Government | [GPS and Telling Time](https://www.gps.gov/gps-and-telling-time) | GPS time-transfer and atomic-clock context | Checked; human review queued |
| `REF-NOAA-HYDRO-EQUIPMENT-2026` | NOAA Office of Coast Survey | [Hydrographic survey equipment](https://www.nauticalcharts.noaa.gov/learn/hydrographic-survey-equipment.html) | Survey-platform positioning, GNSS/DGPS and motion/survey equipment context | Checked; human review queued |
| `REF-NOAA-UNDERWATER-NAV-2026` | NOAA Ocean Exploration | [Positioning for Science](https://oceanexplorer.noaa.gov/expedition-feature/19microbial-stowaways-logs-july1-2/) | Submerged positioning and acoustic-aid context | Checked; human review queued |
| `REF-WHOI-SENTRY-SPECS-2026` | WHOI National Deep Submergence Facility | [Sentry specifications](https://ndsf.whoi.edu/sentry/specifications-sentry/) | One AUV example listing USBL/LBL, DVL, INS and clock synchronization | Checked; human review queued |
| `REF-WHOI-SENTRY-NAV-2026` | WHOI National Deep Submergence Facility | [AUV Sentry](https://ndsf.whoi.edu/sentry/) | Research-AUV navigation-sensor context | Checked; human review queued |
| `REF-WHOI-ALVIN-SENSORS-2026` | WHOI National Deep Submergence Facility | [Alvin systems, sensors and sampling](https://ndsf.whoi.edu/alvin/systems/) | Human-occupied submersible sensor-family example | Checked; human review queued |
| `REF-ESA-NAVIPEDIA-RTK-2026` | European Space Agency Navipedia | [Real Time Kinematics](https://gssc.esa.int/navipedia/index.php/Real_Time_Kinematics) | Differential GNSS, carrier measurements, corrections, local-base range and ambiguity limits | Checked; human review queued |
| `REF-ESA-NAVIPEDIA-KALMAN-2026` | European Space Agency Navipedia | [Kalman Filter](https://gssc.esa.int/navipedia/index.php/Kalman_Filter) | Prediction/update, covariance and weighted measurement-fusion concepts | Checked; human review queued |
| `REF-WHOI-NAV-2026` | WHOI National Deep Submergence Facility | [AUV Sentry navigation context](https://ndsf.whoi.edu/sentry/) | Existing source candidate retained for the preserved D07 M01 lesson | Checked; human review queued |

The D07 records use these source IDs with scope-and-limitations text. Human review must verify frame and coordinate conventions, GNSS/RTK terminology, underwater GNSS limitations, INS/DVL/MRU/acoustic positioning descriptions, time synchronization, lever-arm/latency/datum assumptions, Kalman/EKF/SLAM boundaries, numerical examples, synthetic multi-sensor labels, Hinglish parity, static visual alternatives and accessibility before any record can advance beyond `needs-verification`.

## Phase 08 D08 checked source records

These official vehicle, research-institution and ROS 2 pages were opened and checked on **2026-12-13** while authoring Marine Robotics & Autonomous Systems. “Checked” means the page was reachable and relevant to the bounded claim; it does not mean PELAGOS content, translations, numerical examples, platform-specific performance, operator competence or safety claims are scientifically approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-NOAA-ROV-2026` | NOAA Ocean Exploration | [Remotely Operated Vehicles](https://oceanexplorer.noaa.gov/technology/subs-rovs/) | ROV tether, power/data, video, cameras, lights, sonar, buoyancy and launch context | Checked; human review queued |
| `REF-NOAA-AUV-2026` | NOAA Ocean Exploration | [Autonomous Underwater Vehicles](https://oceanexplorer.noaa.gov/technology/subs-auvs/) | Untethered pre-planned missions, onboard storage, sensors and recovery context | Checked; human review queued |
| `REF-NOAA-ROV-SHAKEDOWN-2026` | NOAA Ocean Exploration | [2026 ROV Shakedown](https://oceanexplorer.noaa.gov/expedition/ex2603/) | Dated systems integration, testing, cameras, hydraulics, control, communications and sensors | Checked; human review queued |
| `REF-WHOI-SPRAY-GLIDER-2026` | Woods Hole Oceanographic Institution | [Spray Glider](https://www.whoi.edu/what-we-do/explore/underwater-vehicles/auvs/spray-glider/) | Buoyancy-driven glider motion, wings, surfacing GPS and sensor payload context | Checked; human review queued |
| `REF-WHOI-SENTRY-ROBOTICS-2026` | WHOI National Deep Submergence Facility | [AUV Sentry](https://ndsf.whoi.edu/sentry/) | Programmable AUV, batteries, thrusters, sensors and acoustic/Iridium communication example | Checked; human review queued |
| `REF-WHOI-WAVEGLIDER-2026` | WHOI National Deep Submergence Facility | [Wave Glider](https://ndsf.whoi.edu/waveglider/) | Surface vehicle, wave propulsion, solar/battery energy and communication example | Checked; human review queued |
| `REF-MBARI-LRAUV-2026` | Monterey Bay Aquarium Research Institute | [Long-Range Autonomous Underwater Vehicle](https://www.mbari.org/team/lrauv/) | Long-range AUV and open simulator/backseat-computer context | Checked; human review queued |
| `REF-MBARI-MAPPING-AUV-2026` | Monterey Bay Aquarium Research Institute | [Seafloor Mapping AUV](https://www.mbari.org/technology/seafloor-mapping-auv/) | Mission planning, waypoints, mapping and USBL/DVL transition context | Checked; human review queued |
| `REF-ROS2-BROCHURE-2026` | Open Robotics | [ROS 2 brochure](https://docs.ros.org/en/jazzy/_downloads/adb1c3484c0da58a307d5e9ecc1c18e6/ros2-brochure-a4-print.pdf) | ROS 2 platform, nodes, middleware and DDS/IDL context | Checked; human review queued |
| `REF-ROS2-NAV-MSGS-2026` | Open Robotics | [ROS 2 nav_msgs documentation](https://docs.ros.org/en/ros2_packages/humble/api/nav_msgs/index.html) | Path, Odometry and OccupancyGrid interface examples | Checked; human review queued |

The D08 records use these source IDs with scope-and-limitations text. Human review must verify vehicle taxonomy, architecture and buoyancy/propulsion wording, battery/tether and payload claims, communication/telemetry/ROS 2 terminology, localization/mapping/autonomy/reliability boundaries, numerical examples, synthetic AUV labels, Hinglish parity, static visual alternatives, accessibility and the explicit non-professional-training boundary before any record can advance beyond `needs-verification`.

## Phase 09 D09 checked source records

These official research, government and operator pages were opened and checked on **2026-12-13** while authoring Submarines & Manned Submersibles. “Checked” means the page was reachable and relevant to the bounded claim; it does not mean PELAGOS content, programme status, vehicle certification, numerical examples, translation or pilot guidance is scientifically approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-NOAA-HOVS-2026` | NOAA Ocean Exploration | [Human-Occupied Vehicles](https://oceanexplorer.noaa.gov/technology/subs-hovs/) | HOV role, submersible context and vehicle-family distinctions | Checked; human review queued |
| `REF-WHOI-ALVIN-2026` | Woods Hole Oceanographic Institution | [Alvin recertified to return to service](https://www.whoi.edu/press-room/news-release/alvin-recertified/) | Dated 2026 Alvin return-to-service and 6500 m authorization context | Checked; human review queued |
| `REF-NDSF-ALVIN-FACTSHEET-2023` | National Deep Submergence Facility | [Alvin factsheet](https://ndsf.whoi.edu/wp-content/uploads/sites/67/2023/09/alvin-factsheet.pdf) | Platform-specific depth, crew, endurance, thrusters and science-system context | Checked; human review queued |
| `REF-NDSF-ALVIN-OPERATIONS-2026` | National Deep Submergence Facility | [Alvin operations and pilot-in-training](https://ndsf.whoi.edu/alvin_operations/) | Supervised pilot-in-training pathway and operational role context | Checked; human review queued |
| `REF-OCEANX-OCEANXPLORER-2026` | OceanX | [OceanXplorer](https://oceanx.org/oceanxplorer/) | Nadir/Neptune, 1000 m platform examples and integrated observation context | Checked; human review queued |
| `REF-TRITON-LIMITING-FACTOR-2026` | Triton Submarines | [Hadal manned submersible: Limiting Factor](https://tritonsubs.com/hadal-manned-submersible/) | Manufacturer-described full-depth platform example | Checked; human review queued |
| `REF-USN-TRIESTE-2026` | U.S. Naval History and Heritage Command | [Bathyscaphe Trieste](https://www.history.navy.mil/our-collections/artifacts/ship-and-shore/boats-and-small-craft/bathyscape-trieste.html) | Historical 1960 deep-dive record and displayed/decommissioned status | Checked; human review queued |
| `REF-USN-TRIESTE-DETAIL-2026` | U.S. Naval History and Heritage Command | [Bathyscaphe Trieste: exploration and technology](https://www.history.navy.mil/content/history/nhhc/our-collections/art/exhibits/exploration-and-technology/bathyscaphe-trieste.html) | Float, ballast, crew sphere and historical architecture context | Checked; human review queued |
| `REF-ISRO-MATSYA-6000-2025` | Indian Space Research Organisation | [Samudrayaan project and MATSYA-6000](https://new1.isro.gov.in/Samudrayaan_Project.html) | Indian 6000 m HOV design target, sphere and collaboration context | Checked; human review queued |
| `REF-MOES-MATSYA-STATUS-2026` | Ministry of Earth Sciences, Government of India | [Deep Ocean Mission status update](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2242364&lang=2&reg=3) | 2026 design/trials status and development classification | Checked; human review queued |
| `REF-MOES-MATSYA-BOOKLET-2026` | Ministry of Earth Sciences, Government of India | [Deep Ocean Mission booklet](https://www.moes.gov.in/static/uploads/2026/06/3ef583815579d5a48f3b11d0d5119333.pdf) | Development, wet trials and pilot-training context | Checked; human review queued |
| `REF-NDSF-ALVIN-SAFETY-2026` | National Deep Submergence Facility | [Alvin safety overview](https://ndsf.whoi.edu/alvin-safety/) | Pressure-awareness and safety-culture context without emergency procedure | Checked; human review queued |

The D09 records use these source IDs with explicit scope-and-limitations text. Human review must verify pressure and buoyancy equations, historical/operational/development status labels, current programme wording, case-study source passages, pilot-pathway and career language, synthetic status-table labels, Hinglish parity, static visual alternatives, accessibility and the prohibition on pressure-hull design, life-support modification and emergency guidance before any record can advance beyond `needs-verification`.

## Phase 10 D10 checked source records

These official observing, education, data-service and best-practice pages were opened and checked on **2026-12-13** while authoring Oceanographic Instruments & Sensors. “Checked” means the page was reachable and relevant to the bounded claim; it does not mean PELAGOS content, calibration constants, instrument performance, data quality, translation or field procedures are scientifically approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-NOAA-CTD-2026` | NOAA Ocean Exploration | [CTD](https://oceanexplorer.noaa.gov/technology/ctd/) | CTD purpose, probes, deployment platforms and water-column context | Checked; human review queued |
| `REF-NOAA-NISKIN-2026` | NOAA Ocean Exploration | [How to sample water from the deep sea](https://oceanexplorer.noaa.gov/expedition-feature/okeanos-ex2101-features-ctd/) | CTD rosette and Niskin discrete-sampling context | Checked; human review queued |
| `REF-OOI-ADCP-2026` | Ocean Observatories Initiative | [Instruments](https://oceanobservatories.org/instruments/) | ADCP, velocity, CTD, oxygen, fluorometer, pH, wave and hydrophone catalogue context | Checked; human review queued |
| `REF-OOI-INSTRUMENTS-2026` | Ocean Observatories Initiative | [Instruments](https://oceanobservatories.org/instruments/) | Instrument families and fixed/mobile observatory platforms | Checked; human review queued |
| `REF-OOI-DATA-STREAMS-2026` | Ocean Observatories Initiative | [Understanding data streams and parameters](https://oceanobservatories.org/knowledgebase/understanding-data-streams-and-parameters/) | Reference designators, telemetered and recovered data streams | Checked; human review queued |
| `REF-ARGO-PROGRAMME-2026` | Argo Program Office | [What makes a float part of Argo?](https://argo.ucsd.edu/about/what-makes-a-float-part-of-argo/) | Core profiling scope, measured variables, transparency and data-management context | Checked; human review queued |
| `REF-ARGO-TELEMETRY-2026` | Argo Program Office | [Telecommunications systems](https://argo.ucsd.edu/how-do-floats-work/telecommunications-systems/) | Float profile storage, surface location and satellite transmission context | Checked; human review queued |
| `REF-NOAA-NDBC-2026` | NOAA National Data Buoy Center | [National Data Buoy Center](https://www.ndbc.noaa.gov/) | Buoy observation portal context and real-data exercise boundary | Checked; human review queued |
| `REF-NOAA-TIDES-2026` | NOAA Tides & Currents | [Water levels and tide products](https://tidesandcurrents.noaa.gov/products.html) | Tide-gauge water-level, datum and product-status context | Checked; human review queued |
| `REF-OCEAN-BEST-PRACTICES-2026` | Ocean Best Practices System | [QARTOD temperature and salinity manual](https://repository.oceanbestpractices.org/bitstream/handle/11329/269/qartod_temperature_salinity_manual.pdf?isAllowed=y&sequence=1) | Quality assurance, calibration, fouling and maintenance evidence | Checked; human review queued |
| `REF-IOC-INSTRUMENT-GUIDE-1975` | IOC / Ocean Best Practices System | [Guide to oceanographic and marine meteorological instruments and observing practices](https://legacy.repository.oceanbestpractices.org/bitstream/handle/11329/176/m004_english%5B1%5D.pdf?isAllowed=y&sequence=1) | Measurement accuracy, systematic/random error and observing-practice concepts | Checked; human review queued |

The D10 records use these source IDs with explicit scope-and-limitations text. Human review must verify direct-versus-derived measurement wording, CTD/ADCP/Argo/buoy/tide-gauge claims, response and calibration equations, units, biofouling and maintenance language, source passages, synthetic CSV labels, Hinglish parity, static visual alternatives, accessibility and the explicit non-operational boundary before any record can advance beyond `needs-verification`.

## Phase 11 D11 checked source records

These official pages were opened and checked on **2026-12-13** while authoring Research Vessels & Maritime Operations. “Checked” means the source was reachable and relevant to the bounded claim; it does not mean PELAGOS content, vessel status, regulatory compliance, certification, operational readiness, numerical examples or translation is approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-IMO-SOLAS-2026` | IMO | [SOLAS official overview](https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2C-1974.aspx) | Convention objective, minimum standards and flag-State context | Checked; awareness only |
| `REF-IMO-STCW-2026` | IMO | [STCW official overview](https://www.imo.org/en/ourwork/humanelement/pages/stcw-convention.aspx) | Training, certification and watchkeeping awareness | Checked; no national qualification claim |
| `REF-IMO-MARPOL-2026` | IMO | [MARPOL official overview](https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-%28marpol%29.aspx) | Pollution-prevention and Annex context | Checked; no compliance determination |
| `REF-OCEANX-OCEANXPLORER-2026` | OceanX | [OceanXplorer official profile](https://oceanxplorer.oceanx.org/) | Research/media platform, labs, vehicles and mapping context | Checked; operator scope |
| `REF-SCHMIDT-FALKOR-TOO-2026` | Schmidt Ocean Institute | [R/V Falkor (too) specifications](https://schmidtocean.org/falkortoo_specifications/) | Research labs, systems and mission-platform context | Checked; specification page, not operating guidance |
| `REF-SCHMIDT-FALKOR-LAUNCH-2026` | Schmidt Ocean Institute | [Launch and recovery systems](https://schmidtocean.org/launch-recovery-systems/) | Working decks, winches, frames and hangar context | Checked; no authorization or procedure |
| `REF-WHOI-ATLANTIS-2026` | WHOI | [R/V Atlantis](https://www.whoi.edu/what-we-do/explore/ships/ships-atlantis/) | Labs, navigation, cranes, winches, Alvin support and crew context | Checked; operator scope |
| `REF-NIOT-SAGAR-NIDHI-2026` | NIOT / MoES | [Research-vessel management documentation](https://www.moes.gov.in/static/uploads/2025/10/578150f2270324858dc9abde497f780d.pdf) | Sagar Nidhi and Indian research-vessel fleet context | Checked; procurement scope |
| `REF-NIOT-SAGAR-NIDHI-EQUIPMENT-2026` | NIOT | [ORV Sagar Nidhi equipment documentation](https://www.niot.res.in/media/Tender/20231116172846NIT7816.pdf) | Scientific equipment, DP and data-system examples | Checked; procurement scope |
| `REF-NOAA-OKEANOS-2026` | NOAA Ocean Exploration | [NOAA Ship Okeanos Explorer](https://oceanexplorer.noaa.gov/okeanos/about/) | Mapping, ROV, telepresence and expedition organisation | Checked; status changes over time |
| `REF-NOAA-MARINE-WEATHER-2026` | NOAA National Weather Service | [Marine weather services](https://www.weather.gov/marine) | Forecast, warning and observed-condition context for expedition planning | Checked; regional/current products, not a forecast guarantee |
| `REF-MOES-RESEARCH-FLEET-2026` | MoES | [Indian ocean research vessels](https://www.moes.gov.in/static/uploads/2025/07/430edfde6f76a48c4ea3e30d901df9d4.pdf) | Indian fleet and mission context | Checked; report date and current status require recheck |

### D11 authored evidence records

| ID | Surface | Model/data basis | Key boundary |
|---|---|---|---|
| `VIS-D11-M01/M02/M03` | Vessel families, anatomy and expedition rhythm | Original SVG/state models built from shipboard concepts and source-scoped cases | Not a general arrangement, bridge display or watchkeeping lesson |
| `VIS-D11-M04/M05/M08` | Systems, radar/AIS awareness and motion/DP concepts | Original SVG relationship diagrams | Not navigation-grade, collision-avoidance or DP capability evidence |
| `VIS-D11-M06/M07/M10` | Deck operations, readiness and expedition organisation | Original SVG evidence-chain diagrams | Not lifting, launch/recovery, safety or regulatory procedure |
| `VIS-D11-M11` | Case-study and career comparison | OceanXplorer, Falkor (too), Atlantis, Sagar Nidhi and Okeanos source contexts | Source-scoped comparison, not a live fleet database |
| `LAB-D11-VESSEL-ENCYCLOPEDIA` | Vessel/role search | Local source-scoped catalogue | No universal specifications or job requirements |
| `LAB-D11-VESSEL-CROSS-SECTION` | Lightweight vessel tour | Selectable bridge, labs, deck, control room and hangar SVG | Not a general arrangement drawing or onboard induction |
| `LAB-D11-BRIDGE-NAVIGATION` | Bridge awareness and transit arithmetic | `t=d/v`, nautical-mile/knot units and conceptual radar/AIS plot | Not navigation guidance, collision avoidance or bridge training |
| `LAB-D11-DECK-EQUIPMENT` | Deck evidence chain | `L=v\\,t` toy payout and plan–brief–control–log states | Not a load limit, sea-state limit, permission or operating procedure |
| `DATA-D11-SYNTHETIC-VOYAGE-WATCH` | Synthetic voyage-watch CSV | Author-created rows with transit, weather, science mode and handoff labels | Not a vessel track, forecast, watch log or safety record |

## Phase 12 D12 checked source records

These official guidance, industry-association, operator-case and institutional pages were opened and checked on **2026-12-13** while authoring Offshore & Subsea Engineering. “Checked” means the page was reachable and relevant to the bounded claim; it does not mean PELAGOS content, engineering design, environmental impact, contractor competence, integrity decision, project approval, career eligibility or translation is scientifically approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-BOEM-GEOPHYSICAL-GEOTECHNICAL-2026` | BOEM | [Updated geophysical, geotechnical and geohazard guidelines](https://www.boem.gov/newsroom/notes-stakeholders/updated-guidelines-providing-geophysical-geotechnical-and-geohazard) | Site characterisation, geohazards, foundations, moorings and cable/pipeline corridor context | Checked; guidance scope, not design approval |
| `REF-BOEM-SURVEY-GUIDELINES-2026` | BOEM | [Survey guidelines for renewable energy development](https://www.boem.gov/renewable-energy/survey-guidelines-renewable-energy-development) | Physical, biological, socioeconomic, seafloor and geospatial survey context | Checked; regional/project requirements remain separate |
| `REF-BOEM-PIPELINE-ROUTE-2026` | BOEM | [Guidance portal](https://www.boem.gov/about-boem/regulations-guidance/guidance-portal) | Shallow-hazard survey and offshore pipeline route/right-of-way context | Checked; jurisdiction- and date-scoped |
| `REF-ICPC-CABLE-PROTECTION-2026` | ICPC | [Recommendations](https://iscpc.org/publications/recommendations/) | Submarine cable protection, resilience, charting and stakeholder context | Checked; does not replace law or project procedure |
| `REF-ICPC-ENVIRONMENT-2026` | ICPC / UNEP-WCMC | [Submarine cable protection and the environment](https://iscpc.org/publications/submarine-cable-protection-and-the-environment/) | Cable installation, operation, removal and environmental trade-off context | Checked; impacts are context-dependent |
| `REF-IMCA-ROV-INSPECTION-2026` | IMCA | [ROV system inspection](https://www.imca-int.com/resources/technical-library/document/aed42e5e-c55b-ee11-8def-6045bdf1ea43/) | ROV inspection planning, recording, close-out and competence context | Checked; recommended practice, not learner qualification |
| `REF-IMCA-ROV-INTERVENTION-2026` | IMCA | [ROV intervention during diving operations](https://www.imca-int.com/resources/technical-library/document/035bc45a-c55b-ee11-8def-6045bdd2c3b2/) | ROV/diving interfaces, planning, risk assessment, communications and responsibilities | Checked; awareness only |
| `REF-FUGRO-SUBSEA-INSPECTION-2026` | Fugro | [Remote subsea inspections for Petrobras in Brazil](https://www.fugro.com/expertise/case-studies/remote-subsea-inspections-eliminate-personnel-risk-for-brazil-s-largest-oil-producer) | Source-scoped remote-inspection case study and evidence workflow | Checked; one case, not a universal uncrewed claim |
| `REF-ACTEON-CVOW-SURVEY-2026` | Acteon / UTEC | [Coastal Virginia Offshore Wind survey and inspection case](https://acteon.com/insights/case-studies/surveys-and-inspections-for-coastal-virginia-offshore-wind-pilot-project) | Offshore-wind cable survey and monopile inspection case | Checked; operator case scope |
| `REF-NOAA-MARINE-DATA-2026` | NOAA Ocean Service | [Ocean observations context](https://oceanservice.noaa.gov/) | Environmental observation and data-stewardship context | Checked; not a permit or compliance finding |

### D12 authored evidence records

| ID | Surface | Model/data basis | Key boundary |
|---|---|---|---|
| `VIS-D12-M01/M02/M04/M05` | Subsea system, loads, offshore-wind and route-survey SVGs | Original simplified relationship diagrams and source-scoped survey context | Not construction drawings, installation routes, engineering approval or navigation |
| `VIS-D12-M06/M08/M09` | Inspection, integrity and positioning evidence chains | Original evidence/metadata SVGs | Not ROV control, integrity verdict, repair instruction or positioning assurance |
| `VIS-D12-M07/M10/M11` | Environmental monitoring and case-study trade-off visuals | Original decision/evidence diagrams | Not an environmental impact assessment, permit, business case or procurement decision |
| `LAB-D12-ROUTE-SURVEY` | Route-survey scenario | `N=ceil(W/s)+1` and `A=L×W` teaching relations | Synthetic corridor; not an installation plan, permit, survey specification or navigation aid |
| `LAB-D12-INFRASTRUCTURE-INSPECTION` | Infrastructure-inspection scenario | `f=n_flag/n_total` illustrative review fraction | Synthetic flags; not damage, failure probability, integrity acceptance or repair advice |
| `DATA-D12-SYNTHETIC-ROUTE-INSPECTION` | Synthetic route/inspection CSV | Author-created segment, asset, depth, observation and quality labels | Not a real asset, client, contractor, geographic track or field record |

The D12 records use these source IDs with explicit scope-and-limitations text. Human review must verify hydrostatic/drag/coverage arithmetic, source passages, asset and contractor terminology, ROV/intervention safety scope, environmental and commercial trade-off language, case-study boundaries, synthetic-data labels, career/rotation wording, Roman-script Hinglish naturalness, keyboard/screen-reader behavior, reduced-motion fallbacks and non-operational boundaries before any record can advance beyond `needs-verification`.

## Phase 13 D13 checked source records

These authoritative catalogues, datasets, institutional explainers and image source pages were checked on **2026-12-14** while authoring Marine Biology, Ecology & Conservation. “Checked” means relevant and reachable for the bounded claim; it does not mean PELAGOS taxonomy, species range, imagery rights, eDNA interpretation, AI performance or conservation statement is approved.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-WORMS-CATALOGUE-2026` / `REF-WORMS-ABOUT-2026` | World Register of Marine Species | [WoRMS catalogue](https://www.marinespecies.org/) and [about WoRMS](https://marinespecies.org/about.php) | Marine names, synonymy and identifier context | Checked; taxonomy changes and is not abundance/status evidence |
| `REF-OBIS-PORTAL-2026` / `REF-IOC-OBIS-2026` | OBIS / UNESCO-IOC | [OBIS portal](https://obis.org/) and [IOC overview](https://www.ioc.unesco.org/en/obis) | Occurrence, metadata and biodiversity-data context | Checked; occurrence coverage is uneven and not a census |
| `REF-NOAA-KELP-2026` / `REF-NOAA-CORAL-2026` | NOAA Ocean Service | [Kelp forest explainer](https://oceanservice.noaa.gov/facts/kelp.html) and [coral biology explainer](https://oceanservice.noaa.gov/facts/coral.html) | Habitat structure, kelp and coral context | Checked; not local habitat condition or trend assessment |
| `REF-NOAA-VENTS-2026` | NOAA Ocean Exploration | [Vents and seeps explainer](https://origin.oceanexplorer.noaa.gov/ocean-fact/seeps-vents/) | Chemosynthesis, vent/seep and deep-sea community context | Checked; site conditions and communities vary |
| `REF-NOAA-EDNA-2026` | NOAA Ocean Exploration | [eDNA data-to-discovery article](https://oceanexplorer.noaa.gov/news/from-data-to-discovery-unlocking-ocean-secrets-with-edna/) | eDNA detection workflow and interpretation boundary | Checked; sampling controls and reference coverage remain required |
| `REF-NOAA-HUMPBACK-2026` / `REF-NOAA-GREEN-TURTLE-2026` | NOAA Fisheries | [Humpback whale profile](https://www.fisheries.noaa.gov/species/humpback-whale) and [green turtle profile](https://www.fisheries.noaa.gov/species/green-turtle) | Sourced species traits, habitats, photo-identification and threat context | Checked; population/legal statements are scoped and dated |
| `REF-NOAA-DEAD-ZONE-2026` / `REF-NOAA-MARINE-DEBRIS-2026` | NOAA Ocean Service / Marine Debris Program | [Dead zone explainer](https://oceanservice.noaa.gov/facts/deadzone.html) and [Marine Debris](https://oceanservice.noaa.gov/hazards/marinedebris/) | Hypoxia, marine debris and microplastics context | Checked; local exposure and effects require local evidence |
| `REF-NOAA-MPA-FAQ-2026` | National Marine Protected Areas Center | [MPA FAQs](https://marineprotectedareas.noaa.gov/resources/faqs/) | MPA types, networks and management boundaries | Checked; designation alone does not guarantee effectiveness |
| `REF-NOAA-IMAGE-WHALE-2026` / `REF-NOAA-IMAGE-TURTLE-2026` | NOAA | [NOAA sanctuary image source](https://sanctuaries.noaa.gov/) and [green turtle image source](https://www.fisheries.noaa.gov/feature-story/what-can-you-do-save-green-turtles) | Optional remote image credits with local fallbacks | Checked; availability and reuse terms require human review |
| `REF-USGS-IMAGE-TUBEWORMS-2026` | U.S. Geological Survey | [Tubeworm image source](https://www.usgs.gov/media/images/tubeworms-colonize-active-hydrothermal-vent-escanaba-trough) | Named-site vent imagery | Checked; illustrative of a site, not a universal community |

### D13 authored evidence records

| ID | Surface | Model/data basis | Key boundary |
|---|---|---|---|
| `VIS-D13-M01`–`VIS-D13-M11` | Original ecosystem, food-web, habitat, vent, biodiversity, pollution, MPA and technology SVGs | Bounded relationship diagrams with accessible animation frames and static fallbacks | Not a field observation, complete ecological model, impact prediction or policy decision |
| `LAB-D13-SPECIES-ENCYCLOPEDIA` | Searchable local species catalogue | Source-scoped names, taxonomy, habitat/depth descriptors, adaptations and optional credited images | Not field identification, abundance, legal status or protected-species handling guidance |
| `LAB-D13-BIODIVERSITY-EXPLORER` | Habitat and sampling-effort explorer | Author-defined synthetic richness curve and functional-group bars | Not a biodiversity survey, abundance estimate or ecosystem-health score |
| `LAB-D13-MARINE-SAMPLING` | eDNA evidence laboratory | `p = r_target/r_total` teaching relation and explicit controls/metadata | Not abundance, biomass, live-presence probability or a sample protocol |
| `DATA-D13-SYNTHETIC-BIODIVERSITY-OBSERVATIONS` | Synthetic biodiversity CSV | Author-created habitat/depth/group/method/count rows | Not a real site, species inventory, occurrence dataset or management record |

The D13 records use these source IDs with explicit scope-and-limitations text. Human review must verify scientific names and synonymy, habitat/depth/adaptation wording, chemosynthesis and eDNA claims, biodiversity arithmetic, pollution/dead-zone/MPA scope, image credit and reuse conditions, synthetic-data labels, Roman-script Hinglish naturalness, keyboard/screen-reader behavior, reduced-motion fallbacks and conservation boundaries before any record can advance beyond `needs-verification`.

## Phase 14 D19 checked source records

These official and professional source pages were checked on **2026-12-14** while authoring Diving, Safety & Expedition Readiness. “Checked” means relevant and reachable for the bounded claim; it does not mean PELAGOS provides medical clearance, certification, legal advice, emergency procedure or dive authorization.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-D19-NOAA-PRESSURE` | NOAA Ocean Service | [How does pressure change with ocean depth?](https://oceanservice.noaa.gov/facts/pressure.html) | Hydrostatic pressure and depth intuition | Checked; not a dive table, equipment limit or operating plan |
| `REF-D19-NOAA-DIVING-STANDARDS` / `REF-D19-NOAA-FITNESS` | NOAA Office of Marine and Aviation Operations | [NOAA Diving Standards and Safety Manual](https://www.omao.noaa.gov/sites/default/files/2025-06/2025%20NDSSM%20NOAA%20Diving%20Standards%20and%20Safety%20Manual.pdf) and [Fitness to Dive](https://www.omao.noaa.gov/omao/fitness-dive) | Program controls, equipment/medical awareness and watermanship context | Checked; NOAA-specific, not universal |
| `REF-D19-AAUS` | American Academy of Underwater Sciences | [AAUS Standards for Scientific Diving](https://www.aaus.org/AAUS/Diving_Standards.aspx) | Scientific-diving program and manual distinction | Checked; organizational minimum standards, not personal authorization |
| `REF-D19-OSHA` | U.S. Occupational Safety and Health Administration | [1910 Subpart T — Commercial Diving Operations](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910SubpartT) | U.S. commercial-diving occupational scope | Checked; jurisdiction-specific |
| `REF-D19-OPITO` / `REF-D19-OPITO-MARINE` | OPITO | [Basic Offshore Safety and Emergency Response](https://opito.com/standards-and-qualifications/industry-standards-library/oil-and-gas/basic-emergency-response) and [Marine standards library](https://opito.com/standards-and-qualifications/industry-standards-library/marine) | BOSIET/HUET awareness and offshore-training context | Checked; exact variant, centre and employer requirement require direct confirmation |
| `REF-D19-DAN-FITNESS` / `REF-D19-DAN-SCREEN` | Divers Alert Network | [Fitness to dive](https://dan.org/health-medicine/travelers-medical-guide/planning-and-preparedness/fitness-to-dive/) and [screening questionnaire](https://dan.org/health-medicine/travelers-medical-guide/appendix/preparticipation-screening-questionnaire/) | Medical and exercise-awareness boundary | Checked; not diagnosis or self-clearance |
| `REF-D19-IMCA` | International Marine Contractors Association | [Health, fitness and medical issues in diving operations](https://www.imca-int.com/resources/technical-library/document/c4325a5b-c55b-ee11-8def-6045bdc208e3/) | Commercial diving contractor and fitness context | Checked; recommended practice, not universal law |
| `REF-D19-IMO-FATIGUE` | International Maritime Organization | [Fatigue](https://www.imo.org/en/ourwork/humanelement/pages/fatigue.aspx) | Maritime fatigue and duty-of-care awareness | Checked; not a personal sleep prescription |
| `REF-D19-CDC-MOTION` | Centers for Disease Control and Prevention | [Motion sickness](https://www.cdc.gov/yellow-book/hcp/travel-air-sea/motion-sickness.html) | Seasickness and travel-health awareness | Checked; medication decisions require clinical advice |
| `REF-D19-USCG-PFD` | U.S. Coast Guard | [Personal flotation devices](https://www.dco.uscg.mil/CG-ENG-4/PFD/) | PFD categories and approval context | Checked; vessel and country requirements vary |
| `REF-D19-PADI` | PADI | [Scuba certification FAQ](https://www.padi.com/us/en/support/scuba-certification-faqs) | One example of recreational training scope | Checked; not evidence of universal equivalence |

### D19 authored evidence records

| ID | Surface | Model/data basis | Key boundary |
|---|---|---|---|
| `VIS-D19-M01`–`VIS-D19-M11` | Original water-confidence, pressure, equipment, hazard, team, medical, training, human-factors, expedition and career SVGs | Bounded relationship diagrams with accessible frames and static fallbacks | Not a dive procedure, medical decision, certification or emergency system |
| `LAB-D19-DIVE-PRESSURE` | Constant-density pressure visualizer | `p_g = ρgh` plus illustrative surface reference | Not a depth limit, gas plan, decompression schedule or hull calculator |
| `LAB-D19-DIVE-BUOYANCY` | Static buoyancy demonstration | `F_B = ρVg`, `W = mg` | Not trim, stability, ballast control or operating guidance |
| `LAB-D19-READINESS-CHECKLIST` | Role-based career readiness conversation | Role → preparation topics → responsible owner | Not a qualification, medical clearance, employer eligibility or dive authorization |

The D19 records use these source IDs with explicit scope-and-limitations text. Human review must verify pressure/physiology wording, recreational/scientific/commercial scope, BOSIET/HUET currency, medical and seasickness boundaries, PPE wording, fatigue examples, role checklists, Roman-script Hinglish naturalness, keyboard/screen-reader behavior, reduced-motion fallbacks and no-procedure safety labels before any record can advance beyond `needs-verification`.

## Phase 16 D14 artificial-intelligence checked source records

| ID | Authority | Source | Claim scope | Status / limitation |
|---|---|---|---|---|
| `REF-D14-SKLEARN-LEAKAGE` | scikit-learn developers | [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls) | Leakage, train/test separation, fitting preprocessing on training data and pipelines | Checked; practical library guidance, not a marine data standard |
| `REF-D14-SKLEARN-CV` | scikit-learn developers | [Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) | Cross-validation concepts and estimator evaluation | Checked; spatial, temporal, platform and expedition grouping remain project-specific |
| `REF-D14-SKLEARN-METRICS` | scikit-learn developers | [Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html) | Classification/regression metric definitions and scorer conventions | Checked; metric choice must match error cost and target population |
| `REF-D14-PYTORCH-BASICS` | PyTorch developers | [Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) | CPU-capable tensors, datasets, models, optimization and saving workflow context | Checked; framework tutorial, not marine validation or deployment certification |
| `REF-D14-OBIS-POLICY` | Ocean Biodiversity Information System | [OBIS data policy](https://portal.obis.org/data/datapolicy/) | Record-level licenses, attribution, sensitive-data restrictions and reuse caution | Checked; license and access conditions vary by dataset |
| `REF-D14-OBIS-MANUAL` | Ocean Biodiversity Information System | [Data policy and licenses](https://manual.obis.org/policy.html) | Metadata, Darwin Core and accepted-license context | Checked; not universal permission to download or republish every record |
| `REF-D14-NOAA-DATA` | NOAA NCEI | [Ocean exploration data management](https://www.ncei.noaa.gov/products/ocean-exploration-and-research-oer-data-management) | Provenance, stewardship, metadata and archival context | Checked; product access and reuse conditions can change |
| `DATA-D14-MARINE-AI-SYNTHETIC` | PELAGOS | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and local [license register](content/data/D14-DATASET-LICENSES.md) | Ten-row synthetic teaching table for CPU exercises | Checked as synthetic/local; not an ocean observation or species/sonar record |

### D14 authored evidence records

| Record | Surface | Evidence type | Boundary |
|---|---|---|---|
| `ANIM-D14-M01`–`ANIM-D14-M11` | AI boundary, labels, responsibility, supervised learning, vision, time series, representation, shift, edge, physics and reproducibility SVGs | Original four-stage workflow diagrams with labeled frames and static fallbacks | Not a trained model, validation certificate, safety case or autonomy control loop |
| `LAB-D14-AI-CLASSIFICATION` | Toy feature-space/classification lab | Local threshold and label visualization | Not a species classifier or environmental decision |
| `LAB-D14-AI-OBJECT-DETECTION` | Toy object-detection lab | Local boxes and IoU concept | Not image interpretation, target identity or operational detection |
| `LAB-D14-AI-IMAGE-ENHANCEMENT` | Underwater image-enhancement lab | Local appearance/turbidity proxy | Cannot restore unmeasured information or validate a label |
| `LAB-D14-AI-ANOMALY-DETECTION` | Sensor anomaly lab | Local baseline and flagged point | A flag is not a sensor/ocean diagnosis |
| `LAB-D14-AI-MODEL-EVALUATION` | Metric/leakage lab | Local confusion counts and split prompts | Metrics do not authorize autonomy or safety action |
| `LAB-D14-AI-PATH-PLANNING` | Educational grid path planner | Local BFS route proposal | Not safe for autonomous vehicle operation |

The D14 records use these source IDs with explicit scope-and-limitations text. Human review must verify mathematical and metric claims, leakage/split language, dataset licenses, marine application scope, CPU example behavior, notebook prose, Roman-script Hinglish naturalness, keyboard/screen-reader behavior, reduced-motion fallbacks and the non-autonomy boundary before any record advances beyond `needs-verification`.

## Phase 15 D20 scientific-research checked source records

These source pages were checked on **2026-12-14** while authoring Scientific Research & Expedition Planning. “Checked” means relevant and reachable for the bounded claim; it does not mean PELAGOS has approved a research method, ethics decision, permit, data-release decision, authorship decision or maritime plan.

| ID | Authority | Exact source | Lesson use | Status |
|---|---|---|---|---|
| `REF-D20-UNESCO-OPEN-SCIENCE` | UNESCO | [Recommendation on Open Science](https://www.unesco.org/en/open-science/about) | Open-science access, participation, infrastructure and responsible limits | Checked; international framework, not local policy or permit |
| `REF-D20-NIH-RIGOR` | National Institutes of Health | [Scientific Rigor and Reproducibility](https://oir.nih.gov/system/files/media/file/2026-09/guidelines-conduct_research.pdf) and [NIH reproducibility policy context](https://grants.nih.gov/policy-and-compliance/policy-topics/reproducibility?nav=tw) | Design, controls, documentation, replication and research-quality language | Checked; NIH example, not ocean-specific regulation |
| `REF-D20-NOAA-OER-DATA` | NOAA NCEI | [Ocean Exploration Data Management](https://www.ncei.noaa.gov/products/ocean-exploration-and-research-oer-data-management) | Data stewardship, metadata, discovery and archival context | Checked; product availability and access services can change |
| `REF-D20-IOOS-DMP` | U.S. Integrated Ocean Observing System | [Data Management Planning and Cyberinfrastructure](https://ioos.noaa.gov/data/data-standards/data-management-planning-coordination/) | Data-management planning, metadata and reusable observation workflows | Checked; IOOS guidance is not a universal grant or institution template |
| `REF-D20-OCEAN-BEST-PRACTICES` | IOC Ocean Best Practices System | [Ocean Best Practices System](https://oceanbestpractices.org/) | Methods literature and practice-discovery context | Checked; a repository entry is not automatically the correct method |
| `REF-D20-ICMJE-RECOMMENDATIONS` | ICMJE | [Recommendations for scholarly work](https://www.icmje.org/recommendations/?lang=En) | Reporting, contribution, conflicts and correction concepts | Checked; journal example primarily for medical publishing |
| `REF-D20-NOAA-PERMITS` | NOAA Fisheries | [Permits and Forms](https://www.fisheries.noaa.gov/permits-and-forms) | Jurisdictional permit-awareness example | Checked; U.S. protected-resources portal, not a generic expedition pass |
| `REF-D20-OBIS-QC` | Ocean Biodiversity Information System | [Quality control](https://www.obis.org/data/quality/) | Marine biodiversity data quality, metadata and Darwin Core context | Checked; not a complete quality-control recipe for every dataset |
| `DATA-D20-WOD-TEACHING-EXTRACT` | NOAA NCEI | [WOD sample output](https://www.ncei.noaa.gov/data/oceans/woa/WOD/PROGRAMS/sampASC.txt) | Four-row local teaching extract for provenance, units and cautious plotting | Checked; observed extract, not climatology, trend or forecast |

### D20 authored evidence records

| ID | Surface | Model/data basis | Key boundary |
|---|---|---|---|
| `VIS-D20-M01`–`VIS-D20-M11` | Research-question, observation, evidence, design, sampling, team, uncertainty, reproducibility, communication, proposal and open-science SVGs | Original four-stage evidence-workflow diagrams with labelled frames and static fallbacks | Not a study approval, ethics decision, permit, paper verdict or operational plan |
| `LAB-D20-RESEARCH-GLOSSARY` | Searchable scientific glossary | Ten local bilingual teaching definitions | Not a governing policy, permit or discipline-specific standard |
| `LAB-D20-PAPER-READING-WORKSPACE` | Paper-reading workspace | Local section prompts for abstract, methods, results and discussion | Does not upload a manuscript, use external AI or determine correctness |
| `LAB-D20-EXPERIMENT-PLANNING` | Experiment-planning tool | Design, variables and toy replicate cells | Not a power calculation, ethics approval, sampling permit or field protocol |
| `LAB-D20-EXPEDITION-PLANNER` | Educational expedition planner | Objective, instruments, roles, handoffs and science products | Not a route, speed, weather window, port clearance, launch sequence, watch plan or vessel authorization |

The D20 records use these source IDs with explicit scope-and-limitations text. Human review must verify methods terminology, source passages, permit and ethics jurisdiction, open-data restrictions, paper-reading prompts, observed-data transcription and units, interdisciplinary role wording, report templates, Roman-script Hinglish naturalness, keyboard/screen-reader behavior, reduced-motion fallbacks and educational-vs-operational boundaries before any record can advance beyond `needs-verification`.

## Phase 01 source decisions

- The manifest requires authoritative source families appropriate to each discipline rather than copying one generic source list to every department.
- Exact URLs, document versions, access dates and claim mappings belong in content reference records when a lesson is authored.
- Current, time-sensitive career and funding information remains explicitly date-bound and is not represented in the blueprint as a factual claim.

