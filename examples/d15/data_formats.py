"""Create in-memory examples of common scientific data structures without I/O."""
import json
import numpy as np

geojson = {"type": "Feature", "geometry": {"type": "Point", "coordinates": [72.0, 18.0]}, "properties": {"depth_m": 10, "units": "m"}}
metadata = {"Conventions": "CF-1.12", "title": "Synthetic CTD teaching profile", "history": "created locally; no external API"}
cube = np.zeros((2, 3, 4), dtype="float32")
print("CSV/JSON/GeoJSON are exchange representations; NetCDF/HDF5/GeoTIFF need their own metadata and I/O conventions.")
print("GeoJSON geometry:", json.dumps(geojson))
print("metadata:", metadata)
print("array shape (time, depth, variable):", cube.shape, "dtype:", cube.dtype)
