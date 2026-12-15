"""Chronological persistence baseline on the synthetic table."""
from pathlib import Path
import pandas as pd
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
data = pd.read_csv(ROOT / "content/data/D15-marine-data-synthetic.csv")
series = data.loc[data["site"] == "Arabian-Sea", "temperature_c"].to_numpy(dtype=float)
observed = series[1:]
prediction = series[:-1]
rmse = float(np.sqrt(np.mean((observed - prediction) ** 2)))
print("chronological observations:", len(series))
print("persistence RMSE:", round(rmse, 4), "degC")
print("boundary: four synthetic steps; no forecast claim")
