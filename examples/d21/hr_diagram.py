"""Place one toy star on an HR-style coordinate system and estimate radius."""

temperature_k = 5772.0
luminosity_solar = 4.0
solar_temperature_k = 5772.0
radius_solar = luminosity_solar**0.5 / (temperature_k / solar_temperature_k) ** 2
print(f"temperature: {temperature_k:.0f} K")
print(f"luminosity: {luminosity_solar:.2f} L_sun")
print(f"radius proxy: {radius_solar:.2f} R_sun")
print("boundary: not a unique mass, age or stellar-evolution fit")
