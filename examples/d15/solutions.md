# D15 solution path

1. The table has identifiers, site, time index, depth, temperature, salinity, east/north velocity, chlorophyll and dissolved oxygen. Units come from the header and lesson manifest; the rows are synthetic.
2. Arabian Sea depths 25 m and 50 m remain. The raw frame stays unchanged; filtering is a selection rule, not deletion of source evidence.
3. The NOAA extract changes from 8.96 °C at 0 m to −1.23 °C at 50 m, a difference of −10.19 °C. The result is descriptive of four rows only.
4. Nearest-neighbour preserves a sampled value. Equal-weight interpolation smooths neighbouring values. Both depend on coverage and geometry; neither creates observations or a vertical datum.
5. For each site, predict the next row with the previous row. Preserve chronological order, report the metric and state that four steps cannot validate a forecast.
6. Include `standard_name`, `units`, a named depth coordinate, time encoding, missing-value rule, `history`, source and license fields. CF-style metadata improves interoperability but does not guarantee measurement quality.
7. Check product version, access date, source citation, license/attribution, quality flags, spatial/temporal subset, sensitive locations, transformations and checksum before reuse.
8. Correlation is association under a sample and design. Common forcing, depth structure, time trend, confounding or measurement bias could produce it; a causal claim needs a design and mechanism.
9. Hydrographers receive QC and uncertainty; AUV operators receive sensor-health and timing context; GIS specialists receive CRS and grid limits; researchers receive provenance and caveats; AI engineers receive arrays, labels, splits and leakage controls.
10. Record code version, environment, input checksums, transformation, output and the new limitation. A changed result is useful evidence about sensitivity, not a failure to hide.
