"""Estimate a toy planet-to-star radius ratio from a transit depth."""

transit_depth = 0.01
radius_ratio = transit_depth**0.5
print(f"transit depth: {transit_depth:.3f}")
print(f"radius ratio proxy: {radius_ratio:.3f} R_planet/R_star")
print("boundary: stellar activity and false-positive checks are not modeled")
