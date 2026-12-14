"""Pure-NumPy bounding-box concept; this is not a trained detector."""

import numpy as np


image = np.zeros((12, 16), dtype=np.uint8)
image[4:8, 6:11] = 1  # a toy bright target in a toy grayscale image
rows, columns = np.where(image > 0)
box = (int(columns.min()), int(rows.min()), int(columns.max() + 1), int(rows.max() + 1))
print("toy image shape:", image.shape)
print("thresholded box (x0, y0, x1, y1):", box)
print("Boundary: thresholding illustrates localization only; it is not object identity, segmentation quality or marine imagery.")
