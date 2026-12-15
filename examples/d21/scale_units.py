"""Convert a declared AU distance to km and light-minutes."""

AU_KM = 149_597_870.7
LIGHT_MINUTES_PER_AU = 8.316746

distance_au = 1.0
print(f"distance: {distance_au:.2f} AU")
print(f"kilometres: {distance_au * AU_KM:,.1f} km")
print(f"light-minutes: {distance_au * LIGHT_MINUTES_PER_AU:.3f}")
print("boundary: conversion only; no object-distance measurement")
