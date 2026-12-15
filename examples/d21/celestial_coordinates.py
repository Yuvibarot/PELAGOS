"""Compute an idealized local-altitude proxy from RA/Dec and sidereal time."""

import math

ra_hours = 5.0
dec_deg = 20.0
latitude_deg = 19.0
local_sidereal_time_hours = 5.0

rad = math.pi / 180.0
hour_angle = (local_sidereal_time_hours - ra_hours) * 15.0 * rad
latitude = latitude_deg * rad
dec = dec_deg * rad
sin_altitude = math.sin(latitude) * math.sin(dec) + math.cos(latitude) * math.cos(dec) * math.cos(hour_angle)
altitude_deg = math.degrees(math.asin(max(-1.0, min(1.0, sin_altitude))))
print(f"idealized altitude proxy: {altitude_deg:.2f}°")
print("boundary: no refraction, sight reduction, vessel motion or navigation guidance")
