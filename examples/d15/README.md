# D15 Marine Data Science examples

These examples are complete, small and CPU-oriented. Run them from the repository root with Python 3.11+ after installing the packages in `requirements.txt`:

```bash
python examples/d15/ctd_profile.py
python examples/d15/clean_and_filter.py
python examples/d15/interpolate_grid.py
python examples/d15/time_series_baseline.py
python examples/d15/uncertainty.py
python examples/d15/data_formats.py
```

The scripts do not download data, require a login or call a cloud API. They use the bundled synthetic table, synthetic bathymetry grid and four-row NOAA teaching extract. The NOAA extract is observed but too small for a regional or climate claim; synthetic rows are not observations. See [`content/data/D15-DATASET-LICENSES.md`](../../content/data/D15-DATASET-LICENSES.md).

The notebook `notebooks/d15_data_science_workflows.ipynb` follows the same sequence. `exercises.md` states the tasks and `solutions.md` gives one reproducible solution path. Optional Xarray, GeoPandas, Rasterio and Plotly cells are intentionally small and can be skipped when native geospatial dependencies are unavailable.
