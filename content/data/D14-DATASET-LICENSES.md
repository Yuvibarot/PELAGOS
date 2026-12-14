# D14 dataset and asset license register

## Bundled teaching data

`D14-marine-ai-synthetic.csv` is PELAGOS-authored synthetic teaching data. Its values are deliberately small and illustrative; they are not ocean observations, species labels, sonar measurements, maintenance logs, satellite products or navigation records. It is offered under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with attribution to “PELAGOS synthetic teaching data”. The file must not be presented as field evidence.

The lesson packages repeat the license and provenance in their `DatasetRecord`. Any transformation must preserve that provenance and the synthetic label.

## Optional external data

No external image, sonar image, species photograph or oceanographic archive is bundled in D14. Learners may select an external record only after checking its record-level license, attribution, sensitive-location policy, provenance, quality flags and terms of access. OBIS explains that conditions can vary by dataset and that some sensitive records may be generalized or restricted; see the linked official policy and manual in `SOURCES.md`.

The CPU examples use generated arrays and scikit-learn utilities rather than redistributing a third-party marine dataset. The examples are educational code and are not a license grant for any future data source.

## No fabricated observations

The following are explicitly not bundled or claimed as observed D14 data: marine species images, coral reef imagery, sonar mosaics, oil-spill scenes, current forecasts, predictive-maintenance histories and underwater navigation tracks. A future dataset addition requires a new provenance, license, source, limitation and human review record.
