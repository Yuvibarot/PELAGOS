"""Plot-free CTD profile exercise using the bundled NOAA teaching extract."""
from pathlib import Path
import csv

ROOT = Path(__file__).resolve().parents[2]
path = ROOT / "content/data/D01-WOD-program-sample.csv"

with path.open(newline="", encoding="utf-8") as handle:
    rows = list(csv.DictReader(handle))

depth = [float(row["depth_m"]) for row in rows]
temperature = [float(row["temperature_degC"]) for row in rows]
assert len(depth) == len(temperature) == 4
print("source:", path)
print("profile date:", rows[0]["profile_date_utc"])
print("depth range (m):", min(depth), "to", max(depth))
print("temperature range (degC):", min(temperature), "to", max(temperature))
print("boundary: four observed teaching rows; not a representative regional profile")
