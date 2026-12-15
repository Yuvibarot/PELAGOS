"""Generate a few points for a toy two-body ellipse."""

import math

semi_major_axis_au = 1.0
period_years = semi_major_axis_au ** 1.5
print(f"Kepler proxy period: {period_years:.3f} years")
for phase_deg in (0, 45, 90, 135, 180):
    phase = math.radians(phase_deg)
    x = semi_major_axis_au * math.cos(phase)
    y = semi_major_axis_au * 0.82 * math.sin(phase)
    print(f"phase={phase_deg:3d}°  x={x: .3f} AU  y={y: .3f} AU")
print("boundary: two-body teaching ellipse; not an ephemeris or route planner")
