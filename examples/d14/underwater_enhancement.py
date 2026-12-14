"""Small-array contrast/turbidity transform with an information-loss warning."""

import numpy as np


raw = np.array([[0.15, 0.22, 0.30], [0.18, 0.25, 0.32], [0.20, 0.27, 0.35]], dtype=float)
turbidity = 0.35
contrast = 1.4
enhanced = np.clip((raw - 0.5) * contrast + 0.5, 0, 1)
enhanced *= 1 - turbidity * 0.15
print("raw min/max:", round(float(raw.min()), 3), round(float(raw.max()), 3))
print("enhanced min/max:", round(float(enhanced.min()), 3), round(float(enhanced.max()), 3))
print("Boundary: an appearance transform cannot reconstruct photons that were not measured.")
