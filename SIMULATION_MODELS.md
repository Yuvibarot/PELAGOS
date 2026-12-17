# PELAGOS — Simulation Models

**Status:** Phase 30 model audit; D01–D24 visual, dataset and laboratory surfaces implemented, shared scientific-model extraction remains planned
**Version:** 0.30.0

Every simulator must ship with model name, equations or algorithm description, units, parameters, initial conditions, assumptions, limitations, sources, controls, static fallback and an explicit banner that it is educational rather than certified operational, navigation, diving or emergency software.

## Schematic lesson illustrations · 2026-12-17

All 221 entries use a normalized phase and a normalized adjustment in [0, 1]. The default adjustment is 0.5. Four-stage diagrams instead follow the player position and selecting stage i sets phase to i / 3 for i = 0 through 3. Moving a marker or varying an illustrative scale does not produce a calibrated engineering estimate.

| Source group | Scenes | Examples of visual behavior |
|---|---:|---|
| earth | 22 | Basin sections, sediment fans, synthetic profiles and terrain meshes |
| mapping | 20 | Swath spacing, overlays, coordinate grids and interpolation |
| signals | 28 | Beam footprints, waveform sampling and navigation tracks |
| platforms | 32 | Vehicle parts, relative position, field of view and instrument links |
| life | 13 | Food webs, organisms and transport of particles |
| cosmos | 26 | Spectra, orbital phase, transit and observation geometry |
| analysis | 28 | Synthetic observations, missing samples, spread and prediction windows |
| flight | 8 | Forces, airfoil flow and instrument movement |
| workflows | 44 | Selectable stages, schedules, hazard matrix and illustrative costs |

For D15-L3-M07 the interpolated field is a weighted mean of 60 deterministic sample values. A grid centre at distance d from a sample uses weight 1/d² in diagram coordinates. At zero distance use the sample directly. Density changes the grid resolution. D06 beam endpoints interpolate between the footprint edges. These constructions neglect real measurement uncertainty, georeferencing and propagation effects.

The rendering checks detect invalid coordinates, repeated states, inert controls and missing coverage. Quantitative validation against measurements, independent scientific review and the separate laboratory fixtures remain open.

## Illustrated process views · 2026-12-16

- **Home echo experiment.** Vertical distance d runs from 100 to 1,200 m in 25 m steps. Set c = 1,500 m/s and compute t = 2d/c. For 100, 600 and 1,200 m the round trips take 0.13, 0.80 and 1.60 s rounded to two decimals. Playback takes three times the physical interval. Manual positions show d/c and 2d/c. This schematic exaggerates distances and ignores variable sound speed, refraction, motion and instrument offsets.
- **Player.** Phase p runs from 0 to 1. The pulse trace uses 1 − |2p − 1| of the vertical distance. In D03 subtract positive-up water height from positive-down surface depth, giving 24.6 − 0.8 = 23.8 m. The floating block has a fixed downward arrow and an upward arrow proportional to immersed height, equal at half immersion by construction. These are prescribed positions.
- **Relative traces.** D01, D16, D17 and D18 include normalized profiles, sample markers, residuals, streamlines and uncertainty bands. They use synthetic geometry without physical calibration or probabilistic coverage. The shear x′ = x + k y, y′ = y with k = p preserves area. The quadratic tangent uses the derivative of the plotted polynomial.
- **Tests.** See `src/simulations/hydrography.test.ts` for sign and assessment checks, `e2e/expeditions.spec.ts` for echo endpoints and manual stepping, and `e2e/lesson-layout.spec.ts` for initial diagram framing. Individual scientific review remains open.

## Phase 30 audit status

The production audit found 264 animation instances and 126 laboratory instances across 90 laboratory kinds. Each rendered record carries the declarative model-boundary fields required by the schema, and Playwright verifies representative controls/static alternatives. The repository currently has `pureSimulationFixtures: 0`: most calculations remain inline in React laboratory components rather than shared pure model functions with expected-value tests. This is an explicit release limitation and remains open in `REVIEW_QUEUE.md` (RQ-228); no simulator is certified or suitable for operational use.

## Phase 19 D22 aviation laboratories

| ID | Laboratory | Model basis | Primary units | Key assumptions / limitations |
|---|---|---|---|---|
| LAB-D22-AERODYNAMIC-FORCES | Four-forces balance | `L=½ρV²SC_L`, `D=½ρV²SC_D`, `W=mg` | N, kg, m/s, m² | Fixed density and coefficients; no trim, stall, gust, compressibility or aircraft-specific geometry |
| LAB-D22-AIRFOIL | Airfoil and angle of attack | Bounded toy `C_L` versus angle/camber proxy | degree, dimensionless | Attached-flow range and turnover are schematic; no Reynolds/Mach similarity or measured polar |
| LAB-D22-FLIGHT-INSTRUMENTS | Flight-instrument interpretation | `V=√(2q/ρ)` pressure-to-speed proxy | Pa, kg/m³, m/s | Perfect sensor and incompressible flow; no cockpit, airworthiness or maintenance use |
| LAB-D22-CONTROL-SURFACES | Control-surface moment | `τ=Fd` about a declared axis | N, m, N·m | Planar moment only; no handling qualities, actuator, autopilot or manoeuvre model |
| LAB-D22-FLIGHT-PRINCIPLES | Simplified flight principles | Qualitative force/tendency model from speed, angle, throttle and pitch | N, m/s, degree, fraction | Fixed mass/area/coefficients; no terrain, weather, energy, controls, route or operational state |

## Phase 20 D23 space laboratories

| ID | Laboratory | Model basis | Primary units | Key assumptions / limitations |
|---|---|---|---|---|
| LAB-D23-ORBITAL-MECHANICS | Orbital mechanics | `v=√(μ/r)` and circular period | km, m/s, min | Spherical Earth and circular two-body model; no ephemeris, drag, perturbations, launch window or navigation use |
| LAB-D23-SATELLITE-COVERAGE | Satellite coverage | Bounded altitude/swath/inclination coverage proxy | km, degree, normalized proxy | Local schematic only; no geographic access, clouds, terrain, revisit, pointing, latency or constellation model |
| LAB-D23-ATTITUDE-CONTROL | Attitude control | Single-axis `τ=Iα` response | N·m, kg·m², rad/s², degree | Rigid-body teaching model; no estimator, wheel saturation, flexible modes, actuator command or safe mode |
| LAB-D23-PLANETARY-MISSION | Planetary mission | Architecture, delay, power and autonomy normalized proxies | s, W, fraction | Conceptual orbiter/lander/rover comparison; no landing, routing, commanding, hazard map or autonomy safety case |

## Phase 21 D24 career-planning laboratory

| ID | Laboratory | Model basis | Primary units | Key assumptions / limitations |
|---|---|---|---|---|
| LAB-D24-RUNWAY | Personal application runway | `(savings + confirmed funding − one-time cost) / essential monthly cost` | INR, months | User-declared teaching inputs only; no tuition database, exchange rate, tax, inflation, emergency, visa, investment return, salary, admission or scholarship probability model |

## Planned laboratory register

| ID | Laboratory | Model basis | Primary units | Key assumptions / limitations |
|---|---|---|---|---|
| LAB-01 | Ocean Depth and Pressure Explorer | Hydrostatic pressure `p=p0+rho*g*h` | Pa, kg/m³, m, m/s² | Constant density/gravity option; not a structural safety calculator |
| LAB-02 | Temperature and Salinity | State-variable profile with density lookup | °C, PSU, kg/m³ | Educational equation of state; range and interpolation limits visible |
| LAB-03 | Current and Circulation | 2D vector field and advection | m/s, s | Simplified field; no forecast or operational nowcast |
| LAB-04 | Waves and Tides | Sinusoidal wave/superposition and harmonic tide | m, s, rad | Idealized linear waves; shallow/deep-water limits stated |
| LAB-05 | Plate Tectonics | Relative plate motion and seafloor age | km, Myr, cm/yr | Schematic kinematics; not a geohazard forecast |
| LAB-06 | Multibeam Sonar | Beam geometry, travel time and sound speed | m, s, °, m/s | Simplified flat/parametric seafloor; no certified survey output |
| LAB-07 | Side-Scan Sonar | Swath geometry and backscatter intensity | m, dB-like relative scale | Relative illustrative returns, not calibrated imagery |
| LAB-08 | Underwater Sound Refraction | Ray tracing through layered sound speed | m/s, m, ° | Geometric acoustics and selected layers; ignores many scattering effects |
| LAB-09 | Hydrographic Survey Planner | Trackline coverage and overlap geometry | m, km, % | Planning exercise; no charting standard compliance claim |
| LAB-10 | Bathymetry and 3D Seafloor | Gridded elevation interpolation | m, m², cells | Small local grid; interpolation does not create measured truth |
| LAB-11 | GIS Mapping | Coordinate transforms and layer operations | degrees, m, CRS units | Limited projections and sample layers; datum caveats visible |
| LAB-12 | Satellite Remote Sensing | Reflectance bands and simple index | unitless reflectance, nm | Simplified atmospheric/water effects; no production product claim |
| LAB-13 | GNSS Positioning | Range equations and noise | m, s | Toy constellation/noise model; not integrity monitoring |
| LAB-14 | USBL/LBL Positioning | Acoustic range multilateration | m, s, m/s | Idealized transponder geometry and noise |
| LAB-15 | INS Drift | Strapdown-style error accumulation | m, °, s | Simplified bias/noise; not a navigation-grade estimator |
| LAB-16 | DVL | Doppler velocity from beam geometry | m/s, Hz, ° | Simplified bottom-lock/water-track modes |
| LAB-17 | Sensor Fusion/Kalman | Linear discrete Kalman filter | state units, covariance | Linear/Gaussian assumptions; filter tuning is illustrative |
| LAB-18 | ROV Pilot | Vehicle pose, thruster allocation and camera view | m, °, N, s | Low-order kinematics; not a training or control certification system |
| LAB-19 | AUV Mission Planner | Waypoint graph, energy and constraint checks | m, s, Wh | Toy vehicle budget; no real vehicle safety guarantee |
| LAB-20 | Submersible Buoyancy | Archimedes force and static balance | N, kg, m³ | Quasi-static idealization; no pressure-hull or life-support analysis |
| LAB-21 | CTD Profile | Sampled vertical temperature/conductivity profile | °C, PSU, dbar/m | Simulated sensor noise; no calibration certificate |
| LAB-22 | ADCP Current Visualization | Velocity bins and vector display | m/s, m, Hz | Synthetic or small supplied data; no current prediction |
| LAB-23 | Research Vessel Explorer | Deck/lab role and mission workflow graph | categorical, time | Workflow visualization; not maritime operations training |
| LAB-24 | Dynamic Positioning Concepts | Simplified force balance and controller response | m, N, s | Conceptual feedback only; not an operational DP system |
| LAB-25 | Marine AI Object Detection | Dataset split, inference and confusion matrix | pixels, %, count | Local sample data; no safety-critical detection claim |
| LAB-26 | Marine Data Science | Reproducible transform, plot and uncertainty workflow | dataset-specific | Small bundled datasets; provenance always shown |
| LAB-27 | Astronomy and Orbital Mechanics | Two-body orbit and Kepler relationships | km, s, m/s | Two-body idealization; perturbations omitted |

## D15 authored model notes

The D15 adapters use bounded local arithmetic: threshold selection preserves a raw synthetic table, profile visualization maps declared values to a labelled SVG, interpolation compares a few toy estimates, time series uses a short persistence baseline, bathymetry renders a 5 × 5 synthetic heatmap, and uncertainty uses root-sum-square under an explicit independence assumption. None of these surfaces carries CRS, vertical datum, calibration certificate, forecast validation or navigation authority. The scripts and notebook repeat the same assumptions offline.

## D21 authored model notes

The D21 surfaces use bounded local models: scale conversion uses rounded AU/light-minute constants; spectroscopy uses a synthetic wavelength and photon-energy proxy; Solar System and orbital laboratories use rounded AU/year two-body relations; celestial coordinates use an idealized spherical altitude equation; the HR laboratory uses a solar-unit Stefan–Boltzmann radius proxy; and the astronomy-data lab filters five synthetic rows. The original SVGs label observation, model, inference and hypothesis stages. None of these surfaces is an ephemeris, telescope calibration, celestial-navigation solution, discovery, exoplanet confirmation, life-detection result, spacecraft route or marine operational decision.
| LAB-28 | Aircraft Flight Principles | Lift/drag and simple longitudinal response | N, m/s, kg/m³ | Steady/incompressible approximation where used; no flight instruction |
| LAB-29 | Satellite Orbit and Mission | Orbit propagation and ground-track schematic | km, s, ° | Simplified two-body propagation; no mission assurance |

## Model acceptance checklist

- Equations and variable definitions are visible in the UI or linked from it.
- Units are consistent and tested with boundary cases.
- Parameter ranges prevent misleading or numerically unstable input.
- The model announces when it is simplified.
- Controls are keyboard accessible and have labels.
- Play/pause/restart/step/speed controls exist where temporal animation is used.
- Reduced motion provides a static or stepwise state.
- A static figure or tabular output is available without Canvas/WebGL.
- Test fixtures cover at least one known value and one limit case.
- Sources and review status are recorded before publication.

## Phase 05 D17 experiment records

These experiments are implemented inline in validated lesson records and rendered by the local scientific laboratory adapter. They remain educational models until pure model functions, limit fixtures and human review are added.

| ID | Experiment | Model basis | Primary units | Key boundary |
|---|---|---|---|---|
| `LAB-D17-M01-ROTATION` | Torque and rotational motion | τ=rF sinθ, α=τ/I, K=½Iω² | N, m, N·m, kg·m², rad/s | Fixed-axis rigid-body model; no friction, flexible modes or control limits |
| `LAB-D17-M02-HYDROSTATIC` | Hydrostatic pressure | p=ρgh | Pa, kg/m³, m, m/s² | Constant density/gravity; no compressibility, datum or structural loads |
| `LAB-D17-M02-BUOYANCY` | Buoyancy and force balance | F_B=ρVg versus mg | N, kg/m³, m³, kg | Quasi-static force balance; no stability, waves, free surfaces or hull analysis |
| `LAB-D17-M05-FLOW` | Continuity and Bernoulli flow | Q=Av and restricted same-height Bernoulli | m³/s, m², m/s, Pa | Steady incompressible inviscid teaching model; losses and turbulence omitted |
| `LAB-D17-M06-WAVES` | Wave and oscillation | c=λf, T=1/f, single harmonic | m, Hz, s, m/s | Linear single harmonic; no dispersion, breaking, current or boundaries |
| `LAB-D17-M07-DRAG` | Drag and Reynolds number | D=½C_DρV²A and Re=ρVL/μ | N, kg/m³, m/s, m², Pa·s | Coefficient held fixed; shape, separation and regime transfer require evidence |
| `LAB-D17-M10-REFRACTION` | Refraction at a boundary | n₁sinθ₁=n₂sinθ₂ | dimensionless, degree | Flat isotropic interface; no scattering, absorption, roughness or calibration |

## Phase 05 D18 laboratory records

These laboratories are implemented inline in validated lesson records and rendered by the local scientific laboratory adapter. They remain educational models until pure model functions, limit fixtures, scientific review and accessibility review are complete.

| ID | Laboratory | Model basis | Primary units | Key boundary |
|---|---|---|---|---|
| `LAB-D18-M01-CIRCUIT` | Ohm’s law circuit | I=V/R and P=VI | V, Ω, A, W | Ideal one-resistor DC model; no wiring, mains or load-safety claim |
| `LAB-D18-M04-SENSOR-CALIBRATION` | Two-point sensor calibration | y=mx+b | counts, output unit | Linear two-point map; no drift, hysteresis, environmental or certificate claim |
| `LAB-D18-M05-SAMPLING` | Sampling and aliasing | f_N=f_s/2 and illustrative alias frequency | Hz | Single sinusoid, uniform sampling; no jitter, noise or DAQ qualification |
| `LAB-D18-M06-PID` | Single-step PID control | u≈Kₚe+KᵢeΔt+K_de/Δt | output unit, s | One discrete update; no plant, saturation, delay or stability result |
| `LAB-D18-M08-FILTERING` | One-step low-pass filter | yₙ=yₙ₋₁+α(xₙ−yₙ₋₁) | signal unit, Hz | First-order causal smoothing; no production filter or data-recovery claim |

## Phase 05 D01 ocean visual and dataset records

These surfaces are implemented as bounded, local SVG or table visualizations. They are explanatory teaching aids, not forecasts, operational circulation products, certified bathymetry, navigation aids or tsunami-warning tools. The observed dataset record is a provenance-labelled extract and not a climatology.

| ID | Surface | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D01-M01-CROSS-SECTION` | Ocean cross-section | Layered ocean process: surface/mixed layer, thermocline and deep-ocean schematic | m, °C, PSU | Explanatory depth bands; not a measured regional profile or forecast |
| `VIS-D01-M02-PROFILE` | Depth-pressure, temperature and salinity profile | Bounded depth marker with illustrative temperature/salinity curves and hydrostatic context | m, Pa, °C, PSU | Profile is illustrative unless a dataset is explicitly attached; no certified CTD or pressure result |
| `VIS-D01-M03-WAVE-TIDE` | Waves and tides | `c=λf` plus a separate harmonic tide-forcing illustration | m, s, Hz | Idealized curves; no coastal water-level, breaking-wave or tide prediction |
| `VIS-D01-M08-CIRCULATION` | Circulation map | Coriolis/Ekman, gyre, upwelling/downwelling and overturning schematic | m/s, N/m² | Schematic mechanism map; not a nowcast, forecast or route-planning product |
| `VIS-D01-M06-WOD-SAMPLE` | Observed WOD sample | Four local rows transcribed from the official `wodASC` sample output | m, °C | Small extract with provenance; not climatology, quality-control certification or representative basin average |

## Phase 05 D02 marine-geology visual and dataset records

These surfaces are bounded, local SVG or table visualizations. They are explanatory teaching aids, not certified bathymetry, geological maps, geohazard forecasts, resource estimates, survey specifications or emergency systems. The terrain dataset is synthetic and is explicitly not a GEBCO extract.

| ID | Surface | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D02-M01-GEOLOGIC-CROSS-SECTION` | Geological cross-section | Crust, mantle, sediment and marine-margin relationship schematic | m, km, Ga/Ma | Simplified 2D slice; no complete Earth interior or local stratigraphic claim |
| `VIS-D02-M02-SEDIMENT-DEPOSITION` | Sediment deposition | Source, downslope transport, graded deposition and fan schematic | m, kg/s | Idealized flow/deposit; not a turbidity-current forecast or measured core |
| `VIS-D02-M03-TRENCH-FORMATION` | Trench formation | Convergence, subduction and trench morphology schematic | km, cm/year | Conceptual plate-boundary model; not a geohazard prediction |
| `VIS-D02-M04-PLATE-TECTONICS` | Plate tectonics and seafloor spreading | Divergence, ridge growth and magnetic-polarity-band teaching model | cm/year, km, Ma | Relative-motion schematic; not a plate-motion solution or crustal-age grid |
| `VIS-D02-M06-SEABED-TERRAIN` | Interactive synthetic seabed terrain | Perspective wireframe from a 3×3 synthetic x/y/relative-depth grid | m | No geographic coordinates, datum, survey lineage or GEBCO values; vertical perspective is illustrative |
| `VIS-D02-M07-GEOPHYSICAL-SURVEY` | Geophysical survey | Trackline acquisition, processed signal, anomaly and joint interpretation | m, s, Hz, mGal-like relative values | Method schematic; anomaly causes remain non-unique |
| `VIS-D02-M06-TERRAIN-DATASET` | Illustrative terrain grid | Local CSV with nine procedurally authored cells; GEBCO documentation used only for context | m | Synthetic teaching data, not observed bathymetry or a resource estimate |

## Phase 05 D03 hydrography visual, dataset and laboratory records

These records are implemented inline in validated lesson packages and rendered by local SVG/laboratory adapters. They are educational models and are unsuitable for real-world navigation, chart acceptance, vessel operations or professional qualification.

| ID | Surface/laboratory | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D03-M01-SURVEY-LINE-PLAN` | Survey line plan | Width, nominal spacing, overlap and a staged coverage plan | m, %, lines | Planning schematic; no traffic, hazard, weather or authority acceptance model |
| `VIS-D03-M02-BEAM-COVERAGE` | Beam coverage | `w=2d tan(θ/2)` footprint and overlap schematic | m, degree, % | Flat-bottom idealization; no beam pattern, refraction, motion or QC acceptance |
| `VIS-D03-M03-TIDAL-CORRECTION` | Tidal correction | Instantaneous surface, chart datum and explicit sign convention | m, time | Local teaching reduction; no chart correction or datum transformation service |
| `VIS-D03-M04-POINT-CLOUD-GRID` | Point-cloud and chart-production sequence | Soundings, reversible flags, grid cells, contours and release boundary | m, cells, % | Processing schematic; no automatic outlier truth or chart certification |
| `VIS-D03-M05-SEABED-TERRAIN` | Interactive 3D seabed terrain | Low-memory perspective wireframe from synthetic relative relief | m, × | Display exaggeration only; no geographic coordinates, GEBCO values or navigation use |
| `VIS-D03-M06-CHART-PRODUCTION` | Chart-production sequence | Soundings → surface → contours → attributed educational layer | m, datum, scale | Chart-like educational sequence; not an official chart or navigation aid |
| `VIS-D03-M07-SYNTHETIC-SOUNDINGS` | Illustrative sounding strip | Nine procedurally authored local x/y/depth/water-level/quality rows | m, code, state | Synthetic data with no geographic datum, tide-station relationship or survey lineage |
| `LAB-D03-M04-LINE-PLAN` | Survey line planning | `N=ceil(W/[s(1-o)])+1` | m, %, lines | Bounded planning estimate; no route optimization or achieved coverage |
| `LAB-D03-M05-BEAM-COVERAGE` | Beam footprint and coverage | `w=2d tan(θ/2)` | m, degree, % | Idealized swath; no production beam model |
| `D03-M06-LAB-TIDE` | Tidal correction and chart datum | `D_chart = D_surface − h_water` with depth positive down and height positive up. See `src/simulations/hydrography.ts` | m | Sign-convention exercise; no official reduction |
| `LAB-D03-M07-UNCERTAINTY` | Sounding uncertainty budget | Root-sum-square of four independent teaching components | m | Independence and standard-component assumptions are explicit |
| `LAB-D03-M09-POINT-CLOUD` | Point-cloud cleaning | Reversible flag count and retention percentage | points, % | Flag is review state, not automatic deletion |
| `LAB-D03-M09-GRID` | Bathymetric gridding | Cell mean plus occupancy metadata | m, cells, % | Cell size, interpolation and uncertainty remain external inputs |
| `LAB-D03-M10-3D` | 3D seabed visualization | `R_display=E R_measured` | m, × | Vertical exaggeration changes appearance, not measurement |

## Phase 05 D04 GIS visual, dataset and laboratory records

These records are implemented as local SVG, table and bounded calculation surfaces. They are educational GIS demonstrations, not authoritative geospatial services, official charts, regulatory boundary tools, route-approval tools or navigation aids. The local GeoJSON intentionally mixes four observed WOD points with author-created illustrative geometries.

| ID | Surface/laboratory | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D04-M01-LAYER-STACK` | GIS layer stack | Question → layers → coordinate inspection → decision schematic | categories, degrees | Layer hierarchy does not validate source accuracy or legal authority |
| `VIS-D04-M04-PROJECTION-DISTORTION` | Projection and distortion | Globe-to-map trade-off with geographic and projected-frame comparison | degrees, m, km | Simplified visual; no universal projection recommendation or datum service |
| `VIS-D04-M05-TERRAIN-ANALYSIS` | Raster/terrain analysis | Cells → surface → derivative → interpretation sequence | cells, m | Illustrative terrain logic; no measured DEM or survey-grade surface |
| `VIS-D04-M06-SPATIAL-OVERLAY` | Spatial overlay workflow | Prepare → buffer → overlay → explain sequence | categories, m | Derived result depends on geometry, CRS, scale, time and topology |
| `VIS-D04-M11-MAP-LAYOUT` | Reproducible map layout | Compose → document → publish → reproduce sequence | scale, CRS, date | Layout communicates evidence but does not create accuracy or authority |
| `VIS-D04-DATASET-LAYERS` | Mixed-provenance local layer pack | Four observed WOD points plus illustrative coastline, protected-area, cable and bathymetry cells in GeoJSON | degrees, m, °C, PSU | Observed points are a tiny extract; other geometries are not authority datasets |
| `LAB-D04-M06-GIS-MAP` | Local GIS map explorer | Layer selection, coordinate inspection, bounded spherical/local-metric distance, styles and simplified inspect/buffer/overlay/join outputs | degrees, m, km, m² | Limited local adapter; no full GIS engine, geodesic library, legal boundary or navigation output |

## Phase 05 D05 satellite remote-sensing visual, dataset and laboratory records

These records are implemented as local procedural SVG, bounded calculation and synthetic-table surfaces. They are educational remote-sensing demonstrations, not live satellite feeds, mission algorithms, operational monitoring, navigation aids, emergency tools or validated Earth-observation products.

| ID | Surface/laboratory | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D05-M01-EM-SPECTRUM` | Electromagnetic spectrum and spectral signature | Wavelength window, target response and signal-to-pixel sequence | nm, µm, Hz, unitless | Procedural concept visual; no calibrated detector response |
| `VIS-D05-M04-SENSOR-ORBIT` | Sensor orbit and payload | Orbit, swath, passive/active and water-observation schematic | km, revisit, wavelength | Mission context only; no live ephemeris or coverage guarantee |
| `VIS-D05-M05-PREPROCESSING` | Preprocessing pipeline | Digital number → calibration → masks → correction → classification | DN, reflectance, class | Simplified workflow; no product-specific algorithm or cloud service |
| `VIS-D05-M07-RADIATIVE-TRANSFER` | Radiative-transfer path | Source → atmosphere → target/water column → sensor | radiance, optical depth, reflectance | One-path teaching model; omits multiple scattering and mission coefficients |
| `VIS-D05-M09-VALIDATION` | Validation matrix | Reference ↔ estimate, confusion/error metrics and scope | count, %, variable unit | Schematic validation design; no claim of product accuracy |
| `DATA-D05-SYNTHETIC-OBSERVATIONS` | Synthetic marine observation CSV | Six author-created rows for SST, chlorophyll, SSH and wind practice | ISO date, product unit, % | Not copied from a satellite scene; no live endpoint |
| `LAB-D05-SPECTRAL` | Spectral band explorer | Bounded target signature and selected wavelength | nm, reflectance | Display-only signature; no calibrated spectral library |
| `LAB-D05-RESOLUTION` | Resolution comparison | `N=W/p`, square pixel footprint | m, m², count | Smaller pixels are not automatically more accurate |
| `LAB-D05-FALSECOLOUR` | False-colour composite | Channel mapping plus cloud fraction label | bands, % | Display mapping does not create measurement or remove atmosphere |
| `LAB-D05-TIMESERIES` | Marine time-series analysis | Bounded change and slope over synthetic observations | unit, unit/month | No climate attribution or validated retrieval |
| `LAB-D05-DASHBOARD` | Marine observation dashboard | Product selector, direct/derived stage and quality flag | %, product label | Local teaching dashboard; no live monitoring or product download |

## Phase 06 D06 acoustic visual, dataset and laboratory records

These records are implemented as local procedural SVG, bounded calculation and synthetic-table surfaces. They are educational acoustics demonstrations, not live sonar feeds, calibrated survey products, propagation forecasts, target classifiers, navigation aids, environmental compliance tools or instrument qualification.

| ID | Surface/laboratory | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D06-M01-ACOUSTIC-WAVEFORM` | Acoustic waveform | Sinusoidal pressure-variation schematic with frequency, wavelength and amplitude labels | Hz, m, relative pressure | Simplified one-dimensional wave; not a measured waveform or full field |
| `VIS-D06-M03-SOUND-SPEED-PROFILE` | Sound-speed profile | Piecewise temperature/salinity/depth teaching profile with refracting ray cue | m/s, °C, PSU, m | Illustrative profile; not a CTD/XBT observation or propagation forecast |
| `VIS-D06-M05-SONAR-PULSE-ECHO` | Pulse-echo | Transmit → target → receive path with two-way travel-time annotation | m, s, m/s | Flat-range geometry; ignores platform motion, refraction, multipath and bottom slope |
| `VIS-D06-M06-SONAR-BEAM-FAN` | Sonar beam fan | Simplified beamwidth, swath and target/backscatter arrangement | degrees, m, relative return | Schematic fan; not calibrated beam patterns, footprints or survey coverage |
| `VIS-D06-M04-ACOUSTIC-PROPAGATION` | Acoustic propagation | Source, layered paths, attenuation and simplified shadow/duct cues | dB, m, Hz, m/s | Teaching geometry; real propagation also depends on boundaries, scattering, noise and model choice |
| `DATA-D06-SYNTHETIC-ECHOES` | Synthetic echo table | Author-created pulse/echo rows for travel-time and interpretation practice | m, ms, m/s, relative level | Not measured sonar, bathymetry, target evidence or navigation data |
| `LAB-D06-PULSE-ECHO` | Pulse-echo laboratory | `d=ct/2` | m, m/s, s | Constant sound speed and one target; educational range estimate only |
| `LAB-D06-BEAM-COVERAGE` | Beam-coverage laboratory | Swath width `W≈2d tan(θ/2)` and overlap proxy | m, degrees, % | Flat-bottom geometry; no survey-standard coverage or uncertainty budget |
| `LAB-D06-REFRACTION` | Sound-refraction laboratory | Two-layer Snell relation `sinθ₂=(c₂/c₁)sinθ₁` | degrees, m/s | Piecewise ray model; no continuous profile, wave effects or multipath forecast |
| `LAB-D06-FREQUENCY-ATTENUATION` | Frequency-attenuation laboratory | Bounded teaching loss proportional to coefficient × frequency × distance | dB, kHz, m | Not an absorption law or frequency-specific seawater model |
| `LAB-D06-SIDESCAN-SHADOW` | Side-scan shadow laboratory | Shadow length `L≈h/tanφ` behind a simple object | m, degrees | Flat seabed and single geometric ray; no calibrated backscatter or object classification |
| `LAB-D06-SONAR-RESOLUTION` | Sonar-resolution laboratory | Range `cτ/2` and angular proxy `λ/D` | m, μs, Hz, degrees | Rule-of-thumb comparison; pulse shape, bandwidth, array processing and environment omitted |
| `LAB-D06-DOPPLER` | Doppler laboratory | Simplified monostatic frequency shift `fᵣ=fₜ(c+v)/(c−v)` | Hz, m/s, m/s | Small-speed, line-of-sight teaching model; not a navigation or current sensor |

## Phase 07 D07 navigation visual, dataset and laboratory records

These records are implemented as local procedural SVG, bounded calculation and synthetic-table surfaces. They are educational navigation-estimation demonstrations, not GNSS feeds, acoustic-navigation outputs, certified positioning solutions, vehicle-control inputs, route guidance or safety systems.

| ID | Surface/laboratory | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D07-M01-NAVIGATION-FUSION` | Navigation fusion | Starting fix → dead reckoning → conceptual aiding track | relative position, frame labels | Preserved foundation visual; conceptual track, not an estimator or route display |
| `VIS-D07-M02-REFERENCE-FRAMES` | Navigation reference frames | Body/local/geographic frame schematic and declared-axis cue | axes, angles, coordinates | Educational transform; not a chart or datum transformation engine |
| `VIS-D07-M04-GNSS-CONSTELLATION` | GNSS constellation | Satellite ranges, pseudorange geometry and PVT cue | m, time, satellite count | No live ephemeris, atmospheric model, integrity monitor or receiver performance claim |
| `VIS-D07-M05-DEAD-RECKONING` | Dead-reckoning track | Velocity × time track with bias/drift cue | m, s, m/s | Planar teaching path; no vehicle motion model or operational track |
| `VIS-D07-M05-INS-DRIFT` | INS drift | Accelerometer/gyro bias to integrated-state-error cue | m, s, bias units | Qualitative growth cue; no inertial-grade performance prediction |
| `VIS-D07-M06-ACOUSTIC-TRIANGULATION` | Acoustic triangulation | Range circles and transponder geometry | m, s, m/s | Simplified ranges; sound speed, timing, geometry and installation are not operationally solved |
| `VIS-D07-M07-NAVIGATION-UNCERTAINTY` | Navigation uncertainty | Track plus expanding error ellipse | m, covariance proxy | Illustrative uncertainty; not a certified protection level or integrity bound |
| `VIS-D07-M08-SENSOR-FUSION` | Sensor fusion | GNSS/INS/DVL observations → conceptual predict/update filter | state units, covariance proxy | Conceptual fusion flow; not a navigation-grade Kalman/EKF implementation |
| `DATA-D07-SYNTHETIC-NAVIGATION` | Synthetic multi-sensor table | Author-created truth, noisy GNSS, INS/DR, DVL and acoustic columns | m, quality state | Not a vehicle log, survey record, validation truth or operational navigation dataset |
| `LAB-D07-GNSS-POSITIONING` | GNSS positioning and geometry | `σₕ≈UERE×HDOP` and four-satellite teaching rule | m, satellite count | Geometry proxy; no live GNSS solution or integrity guarantee |
| `LAB-D07-DEAD-RECKONING` | Dead-reckoning track | `Δx=(v+b)Δt` with local east/north decomposition | m, s, m/s, degrees | Constant-speed planar integration; bias and frame errors are simplified |
| `LAB-D07-INS-DRIFT` | INS bias and drift | `δv=bₐt`, `δx≈½bₐt²`, gyro-bias attitude proxy | m, s, m/s², rad/s | First-order intuition; no mechanization, gravity model or calibration solution |
| `LAB-D07-DVL-CORRECTION` | DVL correction | Integrated speed with a scale-factor correction | m, s, m/s, % | Bounded scalar correction; no bottom-lock, beam geometry or current model |
| `LAB-D07-ACOUSTIC-TRIANGULATION` | Acoustic two-range triangulation | Two-circle intersection `x=(r₁²−r₂²+b²)/(2b)` | m | Two-dimensional ideal geometry; no sound-speed, timing or transponder calibration |
| `LAB-D07-USBL-LBL-GEOMETRY` | USBL/LBL geometry | Cross-track proxy `r tan(δθ)` plus illustrative beacon spread | m, degrees, geometry score | Geometry teaching proxy; no array calibration, datum/lever-arm or acoustic solution |
| `LAB-D07-SENSOR-FUSION` | Scalar sensor fusion | Inverse-variance weighted estimate | state unit, standard deviation | One-dimensional Gaussian teaching model; not a full EKF, integrity monitor or SLAM system |

## Phase 08 D08 marine-robotics visual, dataset and laboratory records

These surfaces use local procedural SVG and small deterministic state models. They are educational systems reasoning aids, not professional operator training, vehicle-control software, maintenance authorization, certification evidence, collision avoidance or operational mission guidance.

| ID | Surface/laboratory | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D08-M01-VEHICLE-FAMILIES` | Vehicle families | ROV/AUV/USV/glider/hybrid connection, autonomy and mission-role comparison | categories, qualitative labels | Conceptual taxonomy; real systems vary by mission, platform and qualification |
| `VIS-D08-M02-ARCHITECTURE` | Robotic architecture | Structure → buoyancy → propulsion → compute interface chain | N, m³, W, relative states | System sketch; no hydrodynamic, pressure-vessel or actuator certification |
| `VIS-D08-M04-SENSOR-PAYLOAD` | Sensor payload | Camera/sonar/CTD/manipulator payload choices linked to data and power | bit/s, W, payload labels | Payload icons and trade-offs are conceptual, not instrument specifications |
| `VIS-D08-M06-MISSION-PLANNING` | Mission planning | Waypoints, constraints, energy and observations | m, s, Wh | Relative planning sketch; no chart, clearance, battery or mission-release decision |
| `VIS-D08-M08-AUTONOMY-LOOP` | Autonomy loop | Sense → estimate → plan → act → verify → safe state | state labels | Delegation diagram; no autonomy guarantee or collision-avoidance function |
| `VIS-D08-M09-ROS2-PIPELINE` | ROS 2 pipeline | Nodes ↔ topics/services/actions ↔ mission application | Hz, s, message labels | Message graph only; no live ROS process or safety claim |
| `VIS-D08-M10-RELIABILITY` | Reliability loop | Design → test → maintain → log → learn | rate proxy, time | Lifecycle teaching model; no maintenance interval or reliability prediction |
| `DATA-D08-SYNTHETIC-AUV-MISSION` | Synthetic AUV mission table | Author-created waypoints, depth, cumulative energy, temperature and quality labels | min, m, Wh, °C | Not a vehicle log, field observation, navigation result or survey acceptance dataset |
| `LAB-D08-VEHICLE-COMPARISON` | Equipment comparison | Qualitative connection/control/link/mission-role table | categories | Not procurement, performance, certification or suitability advice |
| `LAB-D08-COMPONENT-EXPLORER` | Component explorer | Vehicle family → structure/propulsion/payload/link cards | categories | Teaching architecture; not a wiring, pressure or maintenance procedure |
| `LAB-D08-AUV-MISSION-PLANNER` | AUV mission planner | Waypoint distance, time and toy `E=P(d/v)+E_r` estimate | m, m/s, min, Wh | No currents, bathymetry, reserve policy, collision avoidance or vehicle-specific battery model |
| `LAB-D08-ROV-SIMULATOR` | ROV movement simulator | Discrete relative pose updates with heading, depth and disturbance proxy | m, m/s, degrees, fraction | Toy state only; explicitly not professional ROV operator training or piloting |

## Phase 09 D09 submersible visual, dataset and laboratory records

These surfaces use local procedural SVG, static force/pressure proxies and synthetic observation rows. They are educational human-exploration reasoning aids, not pressure-hull design tools, life-support systems, pilot training, emergency guidance, certification evidence, mission approval or navigation outputs.

| ID | Surface/laboratory | Model/data basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D09-M01-HISTORY` | Submersible history/status | Source- and date-labelled vehicle-family timeline | dates, status labels | History/status sketch; not a current fleet or qualification record |
| `VIS-D09-M03-ARCHITECTURE` | Submersible architecture | Pressure boundary → support systems → science payload | conceptual interfaces | Architecture sketch; no dimensions, materials, penetrator or maintenance design |
| `VIS-D09-M04-PRESSURE` | Depth-pressure visual | `p=ρgh` constant-density gauge-pressure proxy | Pa, MPa, kg/m³, m | Not hull integrity, allowable depth or absolute-pressure field verification |
| `VIS-D09-M05-BUOYANCY` | Buoyancy/trim visual | Displaced-water force versus weight | N, kg, m³ | Static force sketch; no trim, stability, ballast or control authority |
| `VIS-D09-M06-MISSION` | Mission evidence loop | Prepare → navigate → observe → recover | state labels, time | Not route planning, navigation, launch/recovery or operational guidance |
| `VIS-D09-M07/M09-SAFETY` | Safety-culture visual | Brief → monitor → communicate → learn | state labels | Awareness model; no checklist, emergency response or certification decision |
| `VIS-D09-M08-OBSERVATION` | Observation provenance | Question → payload → observation → provenance | metadata labels | Context sketch; no scientific observation or product quality guarantee |
| `DATA-D09-VEHICLE-STATUS` | Illustrative vehicle status table | Source-scoped Alvin, OceanX, Limiting Factor, Trieste and MATSYA-6000 metadata | m, status labels | Not a live fleet database, certification register or completed-operation claim |
| `LAB-D09-COMPONENT-EXPLORER` | 3D component explorer | CSS perspective architecture layers | conceptual components | No build, pressure-hull, life-support or maintenance instruction |
| `LAB-D09-DEPTH-PRESSURE` | Depth-pressure visualizer | `p=ρgh` proxy with density/depth controls | Pa, MPa, kg/m³, m | No safe-depth, structural or dive decision |
| `LAB-D09-STATIC-BUOYANCY` | Static buoyancy demonstration | `F_net=ρVg−mg` | N, kg, m³ | No dynamic stability, trim, ballast operation or vehicle control |
| `LAB-D09-MISSION-OBSERVATION` | Mission observation simulator | Synthetic time/depth/pressure-proxy/observation rows | s, min, m, MPa, Hz | Not an expedition record, mission plan, sampling authorization or navigation output |

## Phase 10 D10 oceanographic instrument visual, dataset and laboratory records

| ID | Surface | Model basis | Primary units | Key assumptions / limitations |
|---|---|---|---|---|
| `VIS-D10-M01-FAMILIES` | Instrument families | Question → sensor/sampler → platform → evidence | labels | Conceptual selection map; no procurement or deployment specification |
| `VIS-D10-M02-RESPONSE` | Sensor response | Input step → response curve → settled output | unit, s | First-order teaching sketch; no model-specific response characterization |
| `VIS-D10-M04-CTD` | CTD profile | Pressure/depth plus temperature and conductivity profile | m, °C, PSU | Simplified profile; salinity/density products require algorithms and metadata |
| `VIS-D10-M05-SAMPLING` | Sampling payload | Discrete sample/image/acoustic trace → context | labels | Evidence-chain sketch; no sample handling SOP |
| `VIS-D10-M06-QUALITY` | Instrument quality | Raw record → checks → flags → archive | labels | Quality workflow; no automatic acceptance decision |
| `VIS-D10-M08-CALIBRATION` | Calibration | Reference ↔ signal ↔ calibration function | units, counts | Defined range and condition required; no manufacturer constants inferred |
| `VIS-D10-M09-OBSERVATORY` | Observatory integration | Platform → clock → telemetry/recovered stream | Hz, bit/s, metadata | Platform-specific architecture sketch; no live data stream |
| `LAB-D10-EQUIPMENT-ENCYCLOPEDIA` | Equipment encyclopedia | Local searchable catalog of 23 instrument/quality entries | units, metadata | Educational comparison; no specifications or procurement advice |
| `LAB-D10-CTD-PROFILE` | CTD profile explorer | Synthetic temperature/salinity-depth functions | m, °C, PSU | Clearly synthetic; no station or water-mass claim |
| `LAB-D10-ADCP-CURRENT` | ADCP current visualization | Range/depth bins with conceptual velocity arrows | m/s, ° | Scatterer, beam and platform limits omitted from geometry |
| `LAB-D10-INSTRUMENT-CALIBRATION` | Sensor calibration line | `y=ax+b` and residual to a reference | count, unit | Toy linear calibration; not a calibration certificate |
| `LAB-D10-BUOY-MONITORING` | Buoy monitoring | Synthetic fixed-point time series | h, °C, hPa, µmol/kg | No forecast, verified product or representative average |
| `DATA-D10-SYNTHETIC-CTD-PROFILE` | Synthetic CTD CSV | Labelled depth/temperature/salinity/pressure rows | m, °C, PSU, dbar | Author-created teaching record; not observed data |
| `DATA-D10-SYNTHETIC-BUOY-TIMESERIES` | Synthetic buoy CSV | Labelled time-series and gap flag | UTC, °C, µmol/kg, hPa | Author-created teaching record; not an official station product |

## Phase 11 D11 research-vessel visual, dataset and laboratory records

| ID | Surface/laboratory | Model basis | Primary units | Key assumptions / limitations |
|---|---|---|---|---|
| `VIS-D11-M01` | Vessel families | Platform, mission and evidence relationship | labels | Not a fleet register or capability guarantee |
| `VIS-D11-M02` | Vessel anatomy | Hull → bridge → deck → labs → control → hangar | conceptual spaces | Not a general arrangement drawing or induction |
| `VIS-D11-M03` | Expedition rhythm | Mobilise → transit → station work → handoff → demobilise | nm, kn, h, state labels | Not a passage plan or duty schedule |
| `VIS-D11-M04` | Bridge and survey systems | Navigation, timing, motion and data interfaces | MB, MB/min, metadata | Not a navigation-grade system diagram |
| `VIS-D11-M05` | Radar/AIS awareness | Conceptual bearing/range and shared picture | °, nm, state labels | Not collision avoidance or watchkeeping training |
| `VIS-D11-M06` | Deck operations | Plan → brief → control → deploy/recover → log | m/s, s, m | Not load, sea-state or launch/recovery guidance |
| `VIS-D11-M07` | Readiness and responsibility | Evidence → decision → record | state labels | Not a safety case or permit decision |
| `VIS-D11-M08` | Vessel motion / DP | Disturbance → measurement → control response | N, kg, m/s² | Simplified force relation; not DP capability evidence |
| `VIS-D11-M10` | Expedition organisation | People, platform and science question | state labels | Not a crew complement or staffing rule |
| `VIS-D11-M11` | Vessel case studies | Source → capability → mission context | dates, status labels | Source-scoped, not a live fleet database |
| `LAB-D11-VESSEL-ENCYCLOPEDIA` | Vessel/role search | Local source-scoped record catalogue | labels | No universal specifications or job requirements |
| `LAB-D11-VESSEL-CROSS-SECTION` | Lightweight vessel tour | Selectable bridge, labs, deck, control room and hangar | conceptual spaces | Not a general arrangement drawing |
| `LAB-D11-BRIDGE-NAVIGATION` | Bridge arithmetic | `t=d/v` with conceptual radar/AIS plot | nm, kn, h, ° | Not navigation guidance or collision avoidance |
| `LAB-D11-DECK-EQUIPMENT` | Deck evidence chain | `L=v\\,t` toy payout and sequence states | m/s, s, m | Not lifting or operating instruction |
| `DATA-D11-SYNTHETIC-VOYAGE-WATCH` | Synthetic watch CSV | Transit, weather, science mode and handoff labels | UTC, nm, kn | Not a vessel track, forecast, watch log or safety record |

## Phase 12 D12 offshore/subsea visual, dataset and laboratory records

| ID | Model / visual | Model basis | Primary units | Key assumptions / limitations |
|---|---|---|---|---|
| `VIS-D12-M01` | Subsea infrastructure map | Asset → interface → evidence → decision | labels | Conceptual system view; not a construction drawing |
| `VIS-D12-M02` | Pipeline loads | Hydrostatic column and environment relationship | Pa, kg/m³, m | Constant-density proxy; not pressure or structural design |
| `VIS-D12-M04` | Offshore wind survey | Site → seabed → foundation/corridor evidence | m, km² | Source-scoped survey context; not a siting approval |
| `VIS-D12-M05` | Cable-route survey | Corridor lines, points and decision handoff | m, km | Simplified lines; not an installation route or permit |
| `VIS-D12-M06` | Inspection workflow | Observe → geolocate → classify → report → review | count, fraction | An observation flag is not an integrity verdict |
| `VIS-D12-M07` | Environmental monitoring | Physical conditions ↔ environmental evidence ↔ decision | m/s, N, labels | Simplified drag/trade-off context; not a permit or impact assessment |
| `VIS-D12-M08` | Integrity review | Evidence, history, uncertainty and acceptance | fraction | Sample fraction is not reliability or safety probability |
| `VIS-D12-M09` | Subsea positioning | Time, reference, sensor, asset and metadata | bit/s, labels | Data-flow concept; not positioning assurance |
| `VIS-D12-M10/M11` | Case-study trade-offs | Commercial objective ↔ environment ↔ record | arbitrary teaching score | Invented teaching ratings; not a business case |
| `LAB-D12-ROUTE-SURVEY` | Route-survey scenario | `N = ceil(W/s)+1`, `A=L×W` | m, km, km², count | Synthetic corridor; not survey specification, installation approval or navigation |
| `LAB-D12-INFRASTRUCTURE-INSPECTION` | Infrastructure-inspection scenario | `f=n_flag/n_total` | m, count, fraction | Synthetic review flags; not a defect, failure probability or repair instruction |
| `DATA-D12-SYNTHETIC-ROUTE-INSPECTION` | Synthetic route/inspection CSV | Labelled segment, asset, depth and observation rows | km, m, labels | Author-created illustrative data; not a real asset, client, contractor or track |

## Phase 13 D13 marine biology visual, dataset and laboratory records

| ID | Surface | Model | Units / outputs | Boundary |
|---|---|---|---|---|
| `VIS-D13-M01/M02/M03` | Ecosystem, food-web and plankton/nekton/benthos SVGs | Organism ↔ habitat ↔ feeding/movement relationship | labels, arrows | Simplified ecology; not a census or complete food web |
| `VIS-D13-M04/M05` | Coral/kelp habitat and animal-adaptation SVGs | Structure ↔ shelter/flow/trait ↔ ecological context | labels, relative geometry | Not a habitat-health score or universal adaptation proof |
| `VIS-D13-M06` | Vent chemosynthesis SVG | Chemical energy → microbes → symbiotic community | labels, relative flow | Not a thermal, pressure or chemistry map |
| `VIS-D13-M07/M08/M09` | Biodiversity, species-ID and eDNA SVGs | Observation → name/proxy → confidence/provenance | counts, labels, fractions | Not a taxonomic verdict, direct census or abundance estimate |
| `VIS-D13-M10/M11` | Pollution/MPA and ocean-technology SVGs | Source/pathway/exposure/management and sensor/data/review | labels, fractions | Not an impact prediction, permit, legal determination or operational decision |
| `LAB-D13-SPECIES-ENCYCLOPEDIA` | Searchable local species catalogue | Query → source-scoped taxonomy/habitat/depth/adaptation record | labels, links | Teaching catalogue; not field identification or conservation status |
| `LAB-D13-BIODIVERSITY-EXPLORER` | Habitat/effort chart | Synthetic observed richness curve and functional-group bars | count, passes, relative bars | Not abundance, richness of a real site or ecosystem-health score |
| `LAB-D13-MARINE-SAMPLING` | eDNA evidence chain | `p = r_target/r_total` | reads, fraction | Synthetic signal fraction; not abundance, biomass or live-presence probability |
| `DATA-D13-SYNTHETIC-BIODIVERSITY-OBSERVATIONS` | Synthetic biodiversity CSV | Labelled habitat, depth, group, method and count rows | m, count, labels | Author-created illustrative data; not a real survey, species inventory or management record |

## Phase 14 D19 diving-readiness visual and laboratory records

| ID | Surface | Model | Units / outputs | Boundary |
|---|---|---|---|---|
| `VIS-D19-M01` | Water-confidence pathway | Water confidence → snorkeling awareness → recreational course → scientific/occupational program | labels, stages | Not a qualification or permission to enter water |
| `VIS-D19-M02` | Pressure/physiology column | `p_g = ρgh` plus training/medical gate | Pa, kPa, m | Not a dive table, gas plan, ascent/equalization or treatment model |
| `VIS-D19-M03` | Equipment system | Component purpose → environment → inspection owner → supervised use | labels | Not compatibility, serviceability or handling guidance |
| `VIS-D19-M04/M07` | Hazard/barrier matrix | Hazard → likelihood/severity teaching proxy → barrier → review | ordinal labels | Not an acceptable-risk threshold or operational risk assessment |
| `VIS-D19-M05` | Team communication | Brief → confirm → record → debrief | labels | Not radio phrases, lost-diver procedure or emergency command |
| `VIS-D19-M06` | Medical fitness gate | Self-awareness → screening → clinical review → program decision | labels | Not diagnosis or medical clearance |
| `VIS-D19-M08` | Human-factors loop | Workload → rest → speak up → learn | labels, ratio context | Not sleep, medication or watch prescription |
| `VIS-D19-M09` | Training pathways | Recreational ↔ scientific ↔ commercial ↔ offshore lanes | labels | Not universal equivalence or certification advice |
| `VIS-D19-M10` | Expedition ethics | Scope → people/permissions → minimal impact → evidence closure | labels | Not a permit, field plan or wildlife-handling procedure |
| `VIS-D19-M11` | Career readiness | Role → hazards → training owner → evidence | labels | Not job eligibility, medical clearance or dive authorization |
| `LAB-D19-DIVE-PRESSURE` | Pressure and depth visualizer | `p_g = ρgh`, `p_abs = p_g + p_surface` | m, kg/m³, kPa | Constant-density teaching proxy; no operational use |
| `LAB-D19-DIVE-BUOYANCY` | Static buoyancy demonstration | `F_B = ρVg`, `W = mg` | N, m³, kg/m³ | Static force sign only; no trim, stability or ballast instruction |
| `LAB-D19-READINESS-CHECKLIST` | Career readiness conversation | Role selection → preparation topics → responsible owner | labels, checked topics | Not a certificate, clearance, employer decision or authorization |

## Phase 16 D14 marine-AI visual and laboratory records

| ID | Laboratory/visual | Model basis | Primary units | Key boundary |
|---|---|---|---|---|
| `VIS-D14-M01`–`VIS-D14-M11` | AI boundary, data/labels, responsibility, supervised learning, vision, time series, representation, domain shift, edge, physics and reproducibility | Four-stage procedural SVG workflow | labels, frames, conceptual | Not a trained model, field validation, safety case or autonomy control |
| `LAB-D14-AI-CLASSIFICATION` | Toy marine feature classification | Threshold over declared synthetic features | ratio, count | Not a species or environmental classifier |
| `LAB-D14-AI-OBJECT-DETECTION` | Object-detection concept | Predicted/reference rectangles and IoU | pixels, fraction | Not object identity or operational detection |
| `LAB-D14-AI-IMAGE-ENHANCEMENT` | Underwater image enhancement | Brightness/contrast/turbidity appearance proxy | proxy, factor | Cannot restore unmeasured information |
| `LAB-D14-AI-ANOMALY-DETECTION` | Sensor anomaly detection | Baseline mean/spread and thresholded flags | arbitrary units, σ proxy | A flag is not a sensor or ocean diagnosis |
| `LAB-D14-AI-MODEL-EVALUATION` | Metric and leakage audit | Confusion counts and derived metrics | fraction, count | Metrics do not authorize navigation or autonomy |
| `LAB-D14-AI-PATH-PLANNING` | Educational path planning | Breadth-first search over a small obstacle grid | grid cells, count | No bathymetry/dynamics/assurance; not safe for autonomous vehicle operation |
| `DATA-D14-MARINE-AI-SYNTHETIC` | Synthetic teaching table | Ten locally authored rows | ratio, °C, arbitrary unit | CC BY 4.0 local teaching data; not observed marine data |

## Phase 15 D20 scientific-research visual and laboratory records

| ID | Surface / laboratory | Model basis | Units / outputs | Boundary |
|---|---|---|---|---|
| `VIS-D20-M01` | Research-question loop | Observation → variable → question → expectation | labels, stages | Not a causal conclusion or study approval |
| `VIS-D20-M02` | Observation cycle | Question → operational definition → record → interpretation | labels, stages | Measurement context and quality flags remain required |
| `VIS-D20-M03` | Field-evidence chain | Observe → context → uncertainty → source | labels, stages | Not a field log, audit or data-quality verdict |
| `VIS-D20-M04` | Study-design flow | Claim → design → comparison → inference boundary | labels, stages | Not a power calculation, ethics approval or field protocol |
| `VIS-D20-M05` | Sampling and metadata | Population → frame → sample → metadata | labels, stages | Coverage and missingness limit generalisation |
| `VIS-D20-M06` | Expedition team handoff | Objective → roles → handoff → report | labels, stages | Educational team map; not maritime operations |
| `VIS-D20-M07` | Bias and uncertainty | Target → bias → spread → claim | labels, stages | A neat number is not automatically a valid estimate |
| `VIS-D20-M08` | Reproducible workflow | Source → raw record → transformation → archive | labels, stages | Local teaching workflow; no external execution |
| `VIS-D20-M09` | Research communication | Claim → evidence → figure → limitation | labels, stages | Communication preserves uncertainty and scope |
| `VIS-D20-M10` | Proposal synthesis | Search → compare methods → gap → proposal | labels, stages | Not funding, permit or review approval |
| `VIS-D20-M11` | Open and ethical science | Ethics → permission → sharing → correction | labels, stages | Open science remains subject to privacy, safety and authority |
| `LAB-D20-RESEARCH-GLOSSARY` | Scientific glossary | Ten local bilingual teaching definitions with search | terms, definitions | Not a governing policy or discipline-specific standard |
| `LAB-D20-PAPER-READING-WORKSPACE` | Paper-reading workspace | Section prompts for abstract, methods, results and discussion | prompts, check count | No upload, external AI or paper verdict |
| `LAB-D20-EXPERIMENT-PLANNING` | Experiment-planning tool | Design choice, variables and toy replicate cells | count, planning cells | Not power, ethics, permit or field protocol |
| `LAB-D20-EXPEDITION-PLANNER` | Educational expedition planner | Objective, instruments, roles, metadata and report handoffs | stations, planning days, labels | Not route, speed, weather, launch, watch or vessel authorization |
| `DATA-D20-WOD-TEACHING-EXTRACT` | NOAA WOD teaching extract | Four rows transcribed from official sample output | °, UTC date, m, °C | Observed extract; not climatology, trend or forecast |

