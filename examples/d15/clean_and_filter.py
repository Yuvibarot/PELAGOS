"""Pandas data-quality exercise with an explicit filter and no silent deletion."""
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parents[2]
path = ROOT / "content/data/D15-marine-data-synthetic.csv"
raw = pd.read_csv(path)
working = raw.copy()
missing_before = int(working.isna().sum().sum())
selected = working.loc[working["temperature_c"] >= 25].copy()
selected["selection_rule"] = "temperature_c >= 25 degC"
print("rows before:", len(raw), "missing values:", missing_before)
print("selected rows:", len(selected))
print("selected mean temperature:", round(float(selected["temperature_c"].mean()), 3), "degC")
print("raw copy retained:", len(raw) == len(working))
