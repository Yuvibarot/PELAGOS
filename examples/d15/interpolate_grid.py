"""Small inverse-distance and bilinear-style grid exercise."""
from pathlib import Path
import csv
import math

ROOT = Path(__file__).resolve().parents[2]
path = ROOT / "content/data/D15-bathymetry-grid.csv"
points = []
with path.open(newline="", encoding="utf-8") as handle:
    for row in csv.DictReader(handle):
        points.append((float(row["x"]), float(row["y"]), float(row["elevation_m"])))

target = (2.0, 2.0)
nearest = min(points, key=lambda point: math.hypot(point[0] - target[0], point[1] - target[1]))
neighbours = [point for point in points if abs(point[0] - target[0]) + abs(point[1] - target[1]) == 1]
estimate = sum(point[2] for point in neighbours) / len(neighbours)
print("nearest elevation:", nearest[2], "m")
print("equal-weight neighbour estimate:", round(estimate, 3), "m")
print("boundary: synthetic educational grid; no CRS, vertical datum or navigation validity")
