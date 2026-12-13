# PELAGOS Content Packages

Content is separated from React components and scientific model code. `../content/schema.json` is the presentation-independent contract for lessons, formulas, diagrams, simulations, assessments, flashcards, references, datasets and practical projects. One hundred and eleven lesson packages currently live in `lessons/`: five reference lessons, eleven D01 oceanography lessons, eleven D02 marine geology lessons, eleven D03 hydrography lessons, eleven D04 GIS lessons, eleven D05 satellite remote-sensing lessons, eleven D06 underwater-acoustics lessons, eleven D07 navigation and positioning lessons, eleven D16 mathematics lessons, eleven D17 physics lessons and eleven D18 electronics/control lessons. They are learner-facing but remain `needs-verification` until human review.

## Authoring rules

- Inventory records in `curriculum/manifest.json` are blueprints, not lessons.
- A lesson must have complete English and natural Roman-script Hinglish, objective parity, source links, assumptions, limitations, career relevance and at least one meaningful visual record.
- A simplified model must identify its variables, units, assumptions and limitations.
- D16 mathematics laboratories are declared in the lesson record, rendered by `MathLaboratory`, and must include parameters, a static fallback, assumptions, limitations and a source requirement.
- D17 physics experiments use the same declared laboratory contract and must identify the simplified model, units, static fallback, assumptions, limitations and source requirement.
- D18 electronics/control laboratories use the same declared contract for circuit, sensor calibration, sampling, filtering and PID models; they must remain low-risk educational demonstrations with explicit non-operational boundaries.
- D01 oceanography datasets must expose provenance, source URL, data status, columns, units, limitations and a local asset path when bundled; observed extracts must not be presented as climatologies or forecasts.
- D02 marine-geology terrain examples must label synthetic versus observed values, preserve source and datum limitations, and never present a perspective SVG as certified bathymetry, a hazard forecast or a mineral-resource estimate.
- D03 hydrography records must state coordinate and vertical references, correction/sign conventions, data provenance, quality state and intended-use boundaries; synthetic soundings and chart-like visuals are educational and unsuitable for real-world navigation.
- D04 GIS records must state geometry/attribute representation, CRS and transformation assumptions, scale, source status, dataset limitations and the educational/non-navigation boundary; mixed observed and illustrative geometries must remain visibly separated by provenance.
- D05 satellite remote-sensing records must name platform/instrument, signal or product level, band/resolution context, cloud and quality masking, atmospheric/water-column limitations, direct-versus-derived status and validation scope. Local data must be labelled synthetic or observed; official portals are workflow references, not hidden live dependencies.
- D06 underwater-acoustics records must name the acoustic quantity, reference level, propagation assumption, frequency/range trade-off, instrument mode and environmental limitation. Procedural visuals and laboratories must distinguish simplified geometry from real propagation; synthetic echoes must not be presented as measured sonar or navigation data.
- D07 navigation records must declare reference frames, coordinate/time conventions, sensor assumptions, error sources, uncertainty and whether a measurement is surface, inertial, Doppler or acoustic. Procedural visuals and laboratories are educational estimators only: they must not recommend routes, sensor suites, mission actions or operational navigation decisions; synthetic tracks and measurements must remain visibly synthetic.
- `scientifically-reviewed` requires an identified human reviewer and approved source records; a checked URL is not the same as scientific review.
- Subjective assessments are self-assessed or reviewer-assessed. They must not be presented as automatically judged with human-level accuracy.
- Invalid lesson JSON is excluded from the runtime registry and shown as a content-integrity error; it is never silently treated as an empty lesson.
