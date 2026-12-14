"""Toy sensor anomaly detection with a baseline window and explicit review queue."""

import numpy as np
from sklearn.ensemble import IsolationForest


rng = np.random.default_rng(14)
baseline = 10.0 + rng.normal(0, 0.12, size=30)
future = np.array([10.1, 10.0, 10.3, 14.8, 10.2, 10.1])

# Fit only on the declared baseline period, not on the points we want to inspect.
detector = IsolationForest(contamination=0.08, random_state=14)
detector.fit(baseline.reshape(-1, 1))
flags = detector.predict(future.reshape(-1, 1)) == -1
print("future values:", future.tolist())
print("flagged indices:", np.flatnonzero(flags).tolist())
print("Boundary: a flag may be a sensor fault, a real event, drift or a missing covariate.")
