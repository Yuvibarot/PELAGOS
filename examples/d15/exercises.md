# D15 exercises

1. Read `D15-marine-data-synthetic.csv` and write a schema table with each column, unit, sampling support and data status.
2. Filter Arabian Sea rows at `depth_m >= 25`. Keep the raw frame, report row count and explain why the result is not a regional climatology.
3. Use the NOAA teaching extract to calculate the temperature difference between the shallowest and deepest row. Include the source URL and checksum.
4. Compare nearest-neighbour and equal-weight interpolation on the synthetic grid. State where each method can fail.
5. Build a chronological persistence baseline for each synthetic site. Do not shuffle rows. Report RMSE and the four-step boundary.
6. Write a CF-style metadata record for temperature with units, coordinates, time basis, missing-value rule, source and history.
7. Choose one external source—NOAA WOD, GEBCO, OBIS, Copernicus Marine or Argo—and write a record-level reuse checklist without downloading it.
8. Explain why a correlation between chlorophyll and dissolved oxygen in a small table cannot alone establish a causal mechanism.
9. Produce a role-based handoff for a hydrographer, AUV operator, marine GIS specialist, researcher or AI engineer.
10. Run the same notebook after changing a declared transformation and update the checksum and limitation note.
