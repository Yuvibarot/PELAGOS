"""Root-sum-square uncertainty exercise."""
import math

sensor = 0.03
model = 0.04
combined = math.sqrt(sensor**2 + model**2)
assert round(combined, 2) == 0.05
print("sensor uncertainty:", sensor)
print("model uncertainty:", model)
print("combined uncertainty:", combined)
print("assumptions: independent contributions, common units, same uncertainty definition")
