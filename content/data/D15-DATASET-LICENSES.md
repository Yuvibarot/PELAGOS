# D15 bundled datasets and provenance

These files are deliberately small so the exercises run offline on an 8 GB laptop. They are teaching inputs, not operational marine products.

## Bundled records

| File | Status | Provenance and reuse boundary | License / attribution |
| --- | --- | --- | --- |
| `D01-WOD-program-sample.csv` | Observed extract | Four rows retained from the NOAA NCEI World Ocean Database sample material. It is not a climatology, full profile or regional estimate. | Attribute NOAA NCEI World Ocean Database. Check the current product terms and source format before redistribution or combination. |
| `D15-marine-data-synthetic.csv` | Synthetic | PELAGOS-authored values for filtering, profiles, time series and uncertainty exercises. No row is an ocean observation. | CC BY 4.0 for this author-created teaching file; attribution to PELAGOS. |
| `D15-bathymetry-grid.csv` | Synthetic | PELAGOS-authored 5 × 5 elevation grid for interpolation and visualisation. No CRS, vertical datum, survey density or navigation validity is asserted. | CC BY 4.0 for this author-created teaching file; attribution to PELAGOS. |

## External sources used by the lessons

NOAA WOD, GEBCO, OBIS, Copernicus Marine and Argo are referenced but not mirrored here. Before downloading, transforming or republishing a subset, inspect the product version, access date, source metadata, quality flags, license/attribution conditions and any sensitive-location policy. The lesson references link to the official landing pages.

## Checksums

SHA-256 values are recorded after the files are written and must be regenerated if a byte changes:

```text
91108ea346cc27925e659e4c972959015354b67eb4cd14c4f62ec81bad125728  content/data/D01-WOD-program-sample.csv
79640f0f9614d5633204c98e83e414d4251ccbd82fc7a935f64adfcced29deb7  content/data/D15-marine-data-synthetic.csv
1bd232751258f97d2777812fa1168676a44b78a90df4127ba282f3557a51df80  content/data/D15-bathymetry-grid.csv
```

The checksum is an integrity check, not proof that a dataset is scientifically valid.
