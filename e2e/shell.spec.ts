import { expect, test } from '@playwright/test';

test('landing page exposes the PELAGOS identity and local search', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('banner').getByRole('link', { name: /PELAGOS home/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /From the abyss/i })).toBeVisible();
  await page.getByRole('button', { name: /search pelagos/i }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('textbox', { name: /search pelagos/i }).fill('hydrography');
  const department = page.getByRole('dialog').getByRole('link', { name: /Hydrography & Ocean Mapping/i });
  await expect(department).toHaveAttribute('href', '/departments/D03');
  await department.click();
  await expect(page.locator('h1')).toContainText('Hydrography');
});
test('settings switches to reading mode and persists on reload', async ({ page }) => {
  await page.goto('/settings');
  await page.getByRole('button', { name: /clean academic mode/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'reading');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'reading');
});
test('department directory is responsive and review status is explicit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/departments');
  await expect(page.getByRole('heading', { name: /Explore the departments/i })).toBeVisible();
  await expect(page.getByText('Needs review').first()).toBeVisible();
  await expect(page.getByRole('button', { name: /open navigation/i })).toBeVisible();
});

test('department detail lazy-loads the full blueprint record', async ({ page }) => {
  await page.goto('/departments/D03');
  await expect(page.getByRole('heading', { name: /Hydrography & Ocean Mapping/i })).toBeVisible();
  await expect(page.getByText('Needs review')).toBeVisible();
  await expect(page.getByText('D03-L1-M01', { exact: true })).toBeVisible();
});

test('D01 seawater lesson renders bilingual content, equation, dataset and animation controls', async ({ page }) => {
  await page.goto('/lessons/D01-L1-M02-C01-L01');
  await expect(page.locator('h1').filter({ hasText: 'Seawater, Properties and Layers' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play animation' })).toBeVisible();
  await expect(page.getByText('Learning objectives')).toBeVisible();
  await expect(page.locator('.katex').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: /Read the measurement, keep the provenance/i })).toBeVisible();
});

test('D01 ocean visuals expose cross-section, wave, profile and circulation surfaces', async ({ page }) => {
  const routesAndHeadings = [
    ['/lessons/D01-L1-M01-C01-L01', /Ocean Planet and Basins/i],
    ['/lessons/D01-L1-M03-C01-L01', /Waves, Tides and Currents/i],
    ['/lessons/D01-L3-M08-C01-L01', /Ocean Circulation Dynamics/i],
  ] as const;
  for (const [route, heading] of routesAndHeadings) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator('.animation-svg')).toBeVisible();
  }
});

test('D02 marine geology lessons expose geological visuals and terrain provenance', async ({ page }) => {
  const routesAndHeadings = [
    ['/lessons/D02-L1-M01-C01-L01', /Earth Structure and the Seafloor/i, '.geologic-cross-section-svg'],
    ['/lessons/D02-L1-M02-C01-L01', /Rocks, Sediments and Marine Landforms/i, '.sediment-deposition-svg'],
    ['/lessons/D02-L2-M04-C01-L01', /Plate Tectonics and Seafloor Spreading/i, '.plate-tectonics-svg'],
    ['/lessons/D02-L2-M06-C01-L01', /Geophysical Observation Methods and Bathymetric Interpretation/i, '.seabed-terrain-svg'],
    ['/lessons/D02-L3-M07-C01-L01', /Marine Seismic Methods and Sub-Bottom Profiling/i, '.geophysical-survey-svg'],
    ['/lessons/D02-L4-M10-C01-L01', /Inverse Problems, Geohazards and Deep-Sea Minerals/i, '.geophysical-survey-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndHeadings) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D02-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Read the measurement, keep the provenance/i })).toBeVisible();
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
});

test('D03 hydrography flagship exposes mapping visuals, laboratories and synthetic provenance', async ({ page }) => {
  const routesAndHeadings = [
    ['/lessons/D03-L1-M01-C01-L01', /What Hydrographers Measure/i, '.survey-line-plan-svg'],
    ['/lessons/D03-L1-M02-C01-L01', /Soundings, Datums and Charts/i, '.tidal-correction-svg'],
    ['/lessons/D03-L2-M04-C01-L01', /Survey Planning/i, '.survey-line-plan-svg'],
    ['/lessons/D03-L2-M05-C01-L01', /Single-Beam and Multibeam Echo Sounding/i, '.beam-coverage-svg'],
    ['/lessons/D03-L3-M09-C01-L01', /Modern Seafloor Mapping Workflows/i, '.point-cloud-grid-svg'],
    ['/lessons/D03-L4-M10-C01-L01', /Research Survey Design/i, '.seabed-terrain-svg'],
    ['/lessons/D03-L4-M11-C01-L01', /Bathymetric Data Quality and Reproducibility/i, '.chart-production-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndHeadings) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D03-L1-M02-C01-L01');
  await expect(page.getByRole('heading', { name: /Read the measurement, keep the provenance/i })).toBeVisible();
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
  await page.goto('/lessons/D03-L3-M09-C01-L01');
  await expect(page.getByRole('heading', { name: /Point-cloud cleaning/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Bathymetric gridding/i })).toBeVisible();
  await page.goto('/lessons/D03-L4-M10-C01-L01');
  await expect(page.locator('#D03-M10-LAB-3D-title')).toBeVisible();
});

test('D04 GIS department exposes CRS, layer, terrain and local map laboratory workflows', async ({ page }) => {
  const routesAndVisuals = [
    ['/lessons/D04-L1-M01-C01-L01', /Maps, Coordinates and Scale/i, '.gis-layer-stack-svg'],
    ['/lessons/D04-L2-M04-C01-L01', /Coordinate Reference Systems/i, '.projection-distortion-svg'],
    ['/lessons/D04-L2-M05-C01-L01', /Vector, Raster and Terrain/i, '.terrain-analysis-svg'],
    ['/lessons/D04-L4-M11-C01-L01', /Reproducible Geospatial Research/i, '.map-layout-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndVisuals) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D04-L1-M01-C01-L01');
  await expect(page.getByRole('heading', { name: /Read the measurement, keep the provenance/i })).toBeVisible();
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
  await page.goto('/lessons/D04-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Local GIS map explorer/i })).toBeVisible();
  await expect(page.locator('.gis-map-lab-svg')).toBeVisible();
  await expect(page.getByLabel(/Layer/i).first()).toBeVisible();
});

test('D05 satellite remote sensing exposes mission visuals, offline data provenance and laboratories', async ({ page }) => {
  const routesAndVisuals = [
    ['/lessons/D05-L1-M01-C01-L01', /Seeing Earth from Space/i, '.em-spectrum-svg'],
    ['/lessons/D05-L2-M04-C01-L01', /Sensors and Orbits/i, '.sensor-orbit-svg'],
    ['/lessons/D05-L2-M05-C01-L01', /Preprocessing, Masks and Classification/i, '.preprocessing-pipeline-svg'],
    ['/lessons/D05-L3-M07-C01-L01', /Radiative Transfer and Retrieval Concepts/i, '.radiative-transfer-svg'],
    ['/lessons/D05-L4-M11-C01-L01', /Open Earth Observation Research Workflows/i, '.validation-matrix-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndVisuals) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D05-L1-M02-C01-L01');
  await expect(page.getByRole('heading', { name: /Spectral band explorer/i })).toBeVisible();
  await expect(page.locator('.spectral-band-lab-svg')).toBeVisible();
  await expect(page.locator('.resolution-comparison-lab-svg')).toBeVisible();
  await page.goto('/lessons/D05-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Marine time-series analysis/i })).toBeVisible();
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
  await expect(page.locator('.time-series-lab-svg')).toBeVisible();
});

test('D06 underwater acoustics exposes propagation visuals, synthetic provenance and laboratories', async ({ page }) => {
  const routesAndVisuals = [
    ['/lessons/D06-L1-M01-C01-L01', /Sound Waves, Frequency and Wavelength/i, '.acoustic-waveform-svg'],
    ['/lessons/D06-L1-M03-C01-L01', /Sound Speed Profiles, Refraction and the SOFAR Channel/i, '.sound-speed-profile-svg'],
    ['/lessons/D06-L2-M05-C01-L01', /Singlebeam, Multibeam, Side-Scan and Sub-Bottom Sonar/i, '.sonar-pulse-echo-svg'],
    ['/lessons/D06-L2-M06-C01-L01', /Beam Coverage, Backscatter and Sonar Image Interpretation/i, '.sonar-beam-fan-svg'],
    ['/lessons/D06-L3-M07-C01-L01', /Sonar Equation, Signal-to-Noise Ratio and Detection/i, '.acoustic-propagation-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndVisuals) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D06-L2-M05-C01-L01');
  await expect(page.getByRole('heading', { name: /Pulse–echo ranging lab/i })).toBeVisible();
  await expect(page.getByText(/Teaching range = 600.00 m/).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: /Read the measurement, keep the provenance/i })).toBeVisible();
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
  await page.goto('/lessons/D06-L3-M08-C01-L01');
  await expect(page.getByRole('heading', { name: /Sonar resolution lab/i })).toBeVisible();
  await expect(page.locator('.sonar-resolution-lab-svg')).toBeVisible();
  await page.goto('/lessons/D06-L4-M11-C01-L01');
  await expect(page.locator('.acoustic-propagation-svg')).toBeVisible();
  await expect(page.getByText(/environmental impacts/i).first()).toBeVisible();
});

test('D07 navigation exposes frames, GNSS, drift, acoustic geometry, fusion and synthetic provenance', async ({ page }) => {
  const routesAndVisuals = [
    ['/lessons/D07-L1-M01-C01-L01', /Underwater Navigation: Frames, Sensors and Drift/i, '.navigation-fusion-svg'],
    ['/lessons/D07-L1-M02-C01-L01', /Frames, Coordinates and Time/i, '.navigation-reference-frames-svg'],
    ['/lessons/D07-L2-M04-C01-L01', /GNSS, GPS, DGNSS and RTK/i, '.gnss-constellation-svg'],
    ['/lessons/D07-L2-M05-C01-L01', /INS and Dead Reckoning/i, '.dead-reckoning-track-svg'],
    ['/lessons/D07-L2-M06-C01-L01', /Acoustic Positioning: USBL, SBL and LBL/i, '.acoustic-triangulation-svg'],
    ['/lessons/D07-L3-M07-C01-L01', /Error Propagation and Geodesy/i, '.navigation-uncertainty-svg'],
    ['/lessons/D07-L3-M08-C01-L01', /Kalman Filtering Concepts/i, '.sensor-fusion-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndVisuals) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D07-L2-M04-C01-L01');
  await expect(page.getByRole('heading', { name: /GNSS positioning and geometry/i })).toBeVisible();
  await expect(page.getByText(/Illustrative horizontal error: 3.00 m/).first()).toBeVisible();
  await page.goto('/lessons/D07-L2-M05-C01-L01');
  await expect(page.getByRole('heading', { name: /Dead-reckoning track/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /INS bias and drift/i })).toBeVisible();
  await page.goto('/lessons/D07-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Acoustic two-range triangulation/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /USBL\/LBL geometry/i })).toBeVisible();
  await page.goto('/lessons/D07-L4-M11-C01-L01');
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Read the measurement, keep the provenance/i })).toBeVisible();
});

test('D08 marine robotics exposes vehicle visuals, mission laboratories and simulation boundaries', async ({ page }) => {
  const routesAndVisuals = [
    ['/lessons/D08-L1-M01-C01-L01', /Marine Robot Families and Mission Roles/i, '.robotic-vehicle-families-svg'],
    ['/lessons/D08-L1-M02-C01-L01', /Vehicle Architecture, Buoyancy and Propulsion/i, '.robotic-architecture-svg'],
    ['/lessons/D08-L2-M04-C01-L01', /Cameras, Lighting, Manipulators and Sensor Payloads/i, '.robotic-sensor-payload-svg'],
    ['/lessons/D08-L2-M06-C01-L01', /Mission Planning, Waypoints and Energy Budgets/i, '.robotic-mission-planning-svg'],
    ['/lessons/D08-L3-M08-C01-L01', /Obstacle Avoidance, Autonomy Levels and Supervision/i, '.robotic-autonomy-loop-svg'],
    ['/lessons/D08-L4-M09-C01-L01', /ROS 2 Fundamentals and Simulation Environments/i, '.robotic-ros2-pipeline-svg'],
    ['/lessons/D08-L4-M10-C01-L01', /Marine Robotics Reliability, Maintenance and Safety/i, '.robotic-reliability-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndVisuals) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D08-L1-M01-C01-L01');
  await expect(page.getByRole('heading', { name: /Vehicle equipment comparison/i })).toBeVisible();
  await expect(page.locator('.robotics-comparison-table')).toBeVisible();
  await page.goto('/lessons/D08-L1-M02-C01-L01');
  await expect(page.getByRole('heading', { name: /Vehicle component explorer/i })).toBeVisible();
  await expect(page.locator('.component-explorer-svg')).toBeVisible();
  await page.goto('/lessons/D08-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Educational AUV mission planner/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Add waypoint/i })).toBeVisible();
  await expect(page.getByText(/waypoints/i).first()).toBeVisible();
  await expect(page.getByText(/Simulated sensor observations/i)).toBeVisible();
  await page.goto('/lessons/D08-L3-M08-C01-L01');
  await expect(page.getByRole('heading', { name: /Educational ROV movement simulator/i })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Forward', exact: true })).toBeVisible();
  await expect(page.getByText(/not professional ROV operator training/i).first()).toBeVisible();
  await page.goto('/lessons/D08-L4-M11-C01-L01');
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Read the measurement, keep the provenance/i })).toBeVisible();
});

test('D09 manned submersibles exposes case studies, pressure visuals and bounded laboratories', async ({ page }) => {
  const routesAndVisuals = [
    ['/lessons/D09-L1-M01-C01-L01', /From bathysphere to research submersible/i, '.submersible-history-svg'],
    ['/lessons/D09-L1-M03-C01-L01', /Submarines, submersibles and human-occupied vehicles/i, '.submersible-architecture-svg'],
    ['/lessons/D09-L2-M04-C01-L01', /Hydrostatic pressure and pressure-hull concepts/i, '.submersible-pressure-svg'],
    ['/lessons/D09-L2-M05-C01-L01', /Buoyancy, ballast, trim and stability/i, '.submersible-buoyancy-svg'],
    ['/lessons/D09-L2-M06-C01-L01', /Propulsion, depth sensing, navigation and communication/i, '.submersible-mission-svg'],
    ['/lessons/D09-L3-M07-C01-L01', /Cockpit instrumentation, life-support principles and human factors/i, '.submersible-safety-svg'],
    ['/lessons/D09-L3-M08-C01-L01', /Scientific observation systems and mission data/i, '.submersible-observation-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndVisuals) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D09-L1-M03-C01-L01');
  await expect(page.getByRole('heading', { name: /3D educational submersible component explorer/i })).toBeVisible();
  await expect(page.locator('.submersible-3d-scene')).toBeVisible();
  await page.goto('/lessons/D09-L2-M04-C01-L01');
  await expect(page.getByRole('heading', { name: /Depth–pressure visualizer/i })).toBeVisible();
  await expect(page.getByText(/gauge/i).first()).toBeVisible();
  await page.goto('/lessons/D09-L3-M08-C01-L01');
  await expect(page.getByRole('heading', { name: /Simplified mission observation simulator/i })).toBeVisible();
  await expect(page.getByText(/Local synthetic mission-observation rows/i)).toBeVisible();
  await page.goto('/lessons/D09-L4-M10-C01-L01');
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
  await expect(page.getByText(/MATSYA-6000/i).first()).toBeVisible();
});

test('D10 oceanographic instruments exposes the encyclopedia, sensor labs and provenance-labelled profiles', async ({ page }) => {
  const routesAndVisuals = [
    ['/lessons/D10-L1-M01-C01-L01', /Measuring the ocean: questions before instruments/i, '.instrument-families-svg'],
    ['/lessons/D10-L1-M03-C01-L01', /Calibration as trust/i, '.instrument-calibration-svg'],
    ['/lessons/D10-L2-M04-C01-L01', /CTD and water sampling/i, '.ctd-profile-svg'],
    ['/lessons/D10-L2-M05-C01-L01', /Optical, acoustic and chemical sensors/i, '.sampling-payload-svg'],
    ['/lessons/D10-L3-M07-C01-L01', /Sensor physics and response/i, '.sensor-response-svg'],
    ['/lessons/D10-L3-M09-C01-L01', /Instrument integration/i, '.instrument-observatory-svg'],
  ] as const;
  for (const [route, heading, visual] of routesAndVisuals) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator(visual)).toBeVisible();
  }
  await page.goto('/lessons/D10-L1-M01-C01-L01');
  await expect(page.getByRole('heading', { name: /Scientific equipment encyclopedia/i })).toBeVisible();
  await expect(page.getByRole('textbox', { name: /Search scientific equipment/i })).toBeVisible();
  await expect(page.getByText(/CTD rosette/i).first()).toBeVisible();
  await page.goto('/lessons/D10-L2-M04-C01-L01');
  await expect(page.getByRole('heading', { name: /Synthetic CTD profile explorer/i })).toBeVisible();
  await expect(page.locator('.dataset-card .status-pill').filter({ hasText: 'illustrative' })).toBeVisible();
  await page.goto('/lessons/D10-L2-M05-C01-L01');
  await expect(page.getByRole('heading', { name: /ADCP current-bin visualization/i })).toBeVisible();
  await expect(page.locator('.instrument-adcp-current-lab-svg')).toBeVisible();
  await page.goto('/lessons/D10-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Ocean buoy monitoring view/i })).toBeVisible();
  await expect(page.getByText(/synthetic buoy record/i).first()).toBeVisible();
});

test('D16 calculus lesson renders bilingual math laboratories', async ({ page }) => {
  await page.goto('/lessons/D16-L2-M04-C01-L01');
  await expect(page.locator('h1').filter({ hasText: 'Calculus: Rates, Accumulation and Several Variables' })).toBeVisible();
  await expect(page.getByText('Interactive laboratory').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: /Local-slope differentiation lab/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Accumulation and integration lab/i })).toBeVisible();
  await expect(page.locator('.math-laboratory').first().getByRole('spinbutton').first()).toBeVisible();
  await expect(page.getByText(/At x = 2\.00, f\(x\) = 7\.00/)).toBeVisible();
});

test('D16 vectors lesson renders vector and coordinate laboratories', async ({ page }) => {
  await page.goto('/lessons/D16-L1-M03-C01-L01');
  await expect(page.locator('h1').filter({ hasText: 'Vectors, Matrices and Coordinate Frames' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Vector addition and resultant lab/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Coordinate transformation lab/i })).toBeVisible();
});

test('D17 pressure lesson renders hydrostatic and buoyancy experiments', async ({ page }) => {
  await page.goto('/lessons/D17-L1-M02-C01-L01');
  await expect(page.locator('h1').filter({ hasText: 'Pressure, Density and Buoyancy' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Hydrostatic pressure column/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Buoyancy and force balance/i })).toBeVisible();
  await expect(page.getByText(/Gauge pressure =/).first()).toBeVisible();
});

test('D17 fluid, wave, drag, refraction and rotation experiments render', async ({ page }) => {
  const routesAndHeadings = [
    ['/lessons/D17-L2-M05-C01-L01', /Continuity and Bernoulli flow tube/i],
    ['/lessons/D17-L3-M07-C01-L01', /Drag and Reynolds-number experiment/i],
    ['/lessons/D17-L2-M06-C01-L01', /Wave and oscillation experiment/i],
    ['/lessons/D17-L4-M10-C01-L01', /Refraction at a boundary/i],
    ['/lessons/D17-L1-M01-C01-L01', /Torque and rotational-motion experiment/i],
  ] as const;
  for (const [route, heading] of routesAndHeadings) {
    await page.goto(route);
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
  }
});

test('D11 research vessels exposes source-scoped vessel cases and bounded maritime laboratories', async ({ page }) => {
  const routesAndHeadings = [
    ['/lessons/D11-L1-M01-C01-L01', /A Research Vessel as a Floating Laboratory/i],
    ['/lessons/D11-L1-M02-C01-L01', /Deck, Bridge and Lab Roles/i],
    ['/lessons/D11-L1-M03-C01-L01', /Expedition Rhythm/i],
    ['/lessons/D11-L2-M06-C01-L01', /Logistics and Environmental Constraints/i],
    ['/lessons/D11-L3-M08-C01-L01', /Dynamic Positioning Concepts/i],
    ['/lessons/D11-L4-M10-C01-L01', /Expedition Science Operations/i],
    ['/lessons/D11-L4-M11-C01-L01', /Vessel-Based Research Planning/i],
  ] as const;
  for (const [route, heading] of routesAndHeadings) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator('.maritime-animation-svg')).toBeVisible();
  }
  await page.goto('/lessons/D11-L1-M01-C01-L01');
  await expect(page.getByRole('heading', { name: /Research vessel encyclopedia/i })).toBeVisible();
  await expect(page.getByRole('textbox', { name: /Search research vessels and maritime roles/i })).toBeVisible();
  await expect(page.getByText(/OceanXplorer/i).first()).toBeVisible();
  await page.goto('/lessons/D11-L1-M02-C01-L01');
  await expect(page.getByRole('heading', { name: /Research vessel lightweight tour/i })).toBeVisible();
  await expect(page.locator('.maritime-tour-svg')).toBeVisible();
  await page.goto('/lessons/D11-L1-M03-C01-L01');
  await expect(page.getByRole('heading', { name: /Bridge awareness and transit arithmetic/i })).toBeVisible();
  await expect(page.getByText(/nautical miles at/i)).toBeVisible();
  await page.goto('/lessons/D11-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Deck operation evidence chain/i })).toBeVisible();
  await expect(page.getByText(/not an operating instruction/i)).toBeVisible();
});

test('D12 offshore and subsea engineering exposes route and inspection laboratories', async ({ page }) => {
  const routesAndHeadings = [
    ['/lessons/D12-L1-M01-C01-L01', /Infrastructure Beneath the Sea/i],
    ['/lessons/D12-L2-M04-C01-L01', /Offshore Structures/i],
    ['/lessons/D12-L2-M05-C01-L01', /Umbilicals, Pipelines and Cables/i],
    ['/lessons/D12-L2-M06-C01-L01', /Inspection and Monitoring Concepts/i],
    ['/lessons/D12-L3-M07-C01-L01', /Hydrodynamic and Environmental Loads/i],
    ['/lessons/D12-L4-M11-C01-L01', /Engineering Case-Study Reading/i],
  ] as const;
  for (const [route, heading] of routesAndHeadings) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator('.subsea-animation-svg')).toBeVisible();
  }
  await page.goto('/lessons/D12-L2-M05-C01-L01');
  await expect(page.getByRole('heading', { name: /Route-survey scenario/i })).toBeVisible();
  await expect(page.getByText(/synthetic route-survey exercise/i)).toBeVisible();
  await page.goto('/lessons/D12-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Infrastructure-inspection scenario/i })).toBeVisible();
  await expect(page.getByText(/not a failure probability, integrity verdict or repair instruction/i)).toBeVisible();
  await page.goto('/lessons/D12-L4-M11-C01-L01');
  await expect(page.getByText(/Synthetic route and inspection observations/i)).toBeVisible();
});

test('D13 marine biology exposes sourced species, biodiversity and sampling laboratories', async ({ page }) => {
  const routesAndHeadings = [
    ['/lessons/D13-L1-M01-C01-L01', /Ocean Life and Habitats/i],
    ['/lessons/D13-L1-M02-C01-L01', /Food Webs and Adaptation/i],
    ['/lessons/D13-L2-M04-C01-L01', /Population and Community Ecology/i],
    ['/lessons/D13-L2-M06-C01-L01', /Deep-Sea Organisms and Chemosynthesis/i],
    ['/lessons/D13-L4-M10-C01-L01', /Conservation Tools/i],
    ['/lessons/D13-L4-M11-C01-L01', /Reproducible Ecological Research/i],
  ] as const;
  for (const [route, heading] of routesAndHeadings) {
    await page.goto(route);
    await expect(page.locator('h1').filter({ hasText: heading })).toBeVisible();
    await expect(page.locator('.marine-biology-animation-svg')).toBeVisible();
  }
  await page.goto('/lessons/D13-L3-M07-C01-L01');
  await expect(page.getByRole('heading', { name: /Marine species encyclopedia/i })).toBeVisible();
  await expect(page.getByPlaceholder(/e\.g\. coral/i)).toBeVisible();
  await expect(page.getByText(/Humpback whale/i).first()).toBeVisible();
  await page.goto('/lessons/D13-L3-M08-C01-L01');
  await expect(page.getByRole('heading', { name: /Marine sampling and eDNA evidence/i })).toBeVisible();
  await expect(page.getByText(/not automatically abundance/i)).toBeVisible();
  await page.goto('/lessons/D13-L3-M09-C01-L01');
  await expect(page.getByRole('heading', { name: /Biodiversity explorer/i })).toBeVisible();
  await expect(page.getByText(/Synthetic curve/i)).toBeVisible();
  await page.goto('/lessons/D13-L4-M11-C01-L01');
  await expect(page.getByText(/Synthetic biodiversity observation rows/i).first()).toBeVisible();
});

test('D19 diving readiness keeps pressure, buoyancy and training boundaries visible', async ({ page }) => {
  await page.goto('/lessons/D19-L1-M01-C01-L01');
  await expect(page.locator('h1').filter({ hasText: /Water Confidence and Diving Pathways/i })).toBeVisible();
  await expect(page.locator('.diving-water-svg')).toBeVisible();
  await page.goto('/lessons/D19-L1-M02-C01-L01');
  await expect(page.getByRole('heading', { name: /Pressure and depth visualizer/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Static buoyancy demonstration/i })).toBeVisible();
  await expect(page.getByText(/does not establish a depth limit/i)).toBeVisible();
  await page.goto('/lessons/D19-L1-M03-C01-L01');
  await expect(page.locator('.diving-equipment-svg')).toBeVisible();
  await page.goto('/lessons/D19-L3-M09-C01-L01');
  await expect(page.getByRole('heading', { name: /Career readiness conversation/i })).toBeVisible();
  await expect(page.getByText(/do not grant a qualification/i)).toBeVisible();
  await page.getByRole('checkbox').first().check();
  await expect(page.getByText(/1\/4 preparation topics checked/i)).toBeVisible();
  await page.goto('/lessons/D19-L4-M11-C01-L01');
  await expect(page.locator('.diving-career-svg')).toBeVisible();
});

test('D20 research workspace keeps evidence and operational boundaries visible', async ({ page }) => {
  await page.goto('/lessons/D20-L1-M01-C01-L01');
  await expect(page.locator('h1').filter({ hasText: /Asking Scientific Questions/i })).toBeVisible();
  await expect(page.locator('.research-question-loop-svg')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Scientific glossary/i })).toBeVisible();
  await page.getByRole('textbox', { name: /Search scientific glossary/i }).fill('metadata');
  await expect(page.getByText(/1 of 10 terms shown/i)).toBeVisible();

  await page.goto('/lessons/D20-L2-M04-C01-L01');
  await expect(page.getByRole('heading', { name: /Experiment planning tool/i })).toBeVisible();
  await expect(page.getByText(/not a power calculation, ethics approval/i)).toBeVisible();
  await page.goto('/lessons/D20-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Educational expedition planner/i })).toBeVisible();
  await expect(page.getByText(/does not provide a route, speed, weather window/i)).toBeVisible();

  await page.goto('/lessons/D20-L3-M08-C01-L01');
  await expect(page.locator('#datasets')).toBeVisible();
  await expect(page.getByText(/four-row local extract/i).first()).toBeVisible();
  await page.goto('/lessons/D20-L3-M09-C01-L01');
  await expect(page.getByRole('heading', { name: /Research paper reading workspace/i })).toBeVisible();
  await expect(page.getByText(/does not upload a manuscript/i)).toBeVisible();
  await page.goto('/lessons/D20-L4-M11-C01-L01');
  await expect(page.locator('.research-open-ethical-science-svg')).toBeVisible();
});

test('D14 marine AI specialization exposes metrics, leakage and autonomy boundaries', async ({ page }) => {
  await page.goto('/lessons/D14-L1-M01-C01-L01');
  await expect(page.locator('h1').filter({ hasText: /AI as a Scientific Instrument/i })).toBeVisible();
  await expect(page.locator('.ai-scientific-boundary-svg')).toBeVisible();
  await expect(page.getByText(/not safe for autonomous vehicle operation/i).first()).toBeVisible();

  await page.goto('/lessons/D14-L2-M05-C01-L01');
  await expect(page.getByRole('heading', { name: /Object-detection concepts/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Underwater image enhancement/i })).toBeVisible();
  await expect(page.getByText(/does not restore unmeasured information/i)).toBeVisible();

  await page.goto('/lessons/D14-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Sensor anomaly detection/i })).toBeVisible();
  await expect(page.getByText(/A flag is not a diagnosis/i)).toBeVisible();

  await page.goto('/lessons/D14-L3-M08-C01-L01');
  await expect(page.getByRole('heading', { name: /Model evaluation and leakage audit/i })).toBeVisible();
  await expect(page.getByText(/split unit/i).first()).toBeVisible();

  await page.goto('/lessons/D14-L4-M11-C01-L01');
  await expect(page.getByRole('heading', { name: /Educational path planning/i })).toBeVisible();
  await expect(page.getByText(/not safe for autonomous vehicle operation/i).last()).toBeVisible();
});

test('D15 marine data science exposes local workflows and uncertainty boundaries', async ({ page }) => {
  await page.goto('/lessons/D15-L1-M01-C01-L01');
  await expect(page.locator('h1').filter({ hasText: /Python and NumPy for Ocean Data/i })).toBeVisible();
  await expect(page.locator('.research-reproducible-workflow-svg')).toBeVisible();
  await expect(page.getByText(/not a regional ocean mean/i)).toBeVisible();

  await page.goto('/lessons/D15-L1-M02-C01-L01');
  await expect(page.getByRole('heading', { name: /Filter and inspect marine rows/i })).toBeVisible();
  await expect(page.getByText(/rows selected/i)).toBeVisible();

  await page.goto('/lessons/D15-L3-M07-C01-L01');
  await expect(page.getByRole('heading', { name: /Compare interpolation choices/i })).toBeVisible();
  await expect(page.locator('.data-lab-warning').first()).toBeVisible();

  await page.goto('/lessons/D15-L4-M10-C01-L01');
  await expect(page.locator('.research-bias-uncertainty-svg')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Combine measurement uncertainties/i })).toBeVisible();
  await expect(page.getByText(/not a confidence level/i)).toBeVisible();
});

test('D21 astronomy exposes scale, radiation, orbit, HR and coordinate interactives', async ({ page }) => {
  await page.goto('/lessons/D21-L1-M01-C01-L01');
  await expect(page.locator('h1').filter({ hasText: /Cosmic Scale/i })).toBeVisible();
  await expect(page.locator('.astronomy-scale-svg')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Cosmic scale converter/i })).toBeVisible();

  await page.goto('/lessons/D21-L1-M02-C01-L01');
  await expect(page.locator('.astronomy-light-svg')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Spectroscopy and band explorer/i })).toBeVisible();

  await page.goto('/lessons/D21-L1-M03-C01-L01');
  await expect(page.locator('.astronomy-solar-svg')).toBeVisible();
  await expect(page.locator('.astro-solar-system-lab-svg')).toBeVisible();

  await page.goto('/lessons/D21-L2-M04-C01-L01');
  await expect(page.locator('.astronomy-orbit-svg')).toBeVisible();
  await expect(page.locator('.astro-orbit-lab-svg')).toBeVisible();
  await expect(page.getByText(/not operational navigation/i).first()).toBeVisible();

  await page.goto('/lessons/D21-L2-M06-C01-L01');
  await expect(page.locator('.astronomy-coordinates-svg')).toBeVisible();
  await expect(page.locator('.astro-coordinates-lab-svg')).toBeVisible();

  await page.goto('/lessons/D21-L3-M07-C01-L01');
  await expect(page.locator('.astronomy-hr-svg')).toBeVisible();
  await expect(page.locator('.astro-hr-lab-svg')).toBeVisible();

  await page.goto('/lessons/D21-L3-M09-C01-L01');
  await expect(page.locator('.astronomy-data-svg')).toBeVisible();
  await expect(page.locator('.astro-data-table')).toBeVisible();
  await expect(page.getByText(/synthetic/i).first()).toBeVisible();

  await page.goto('/lessons/D21-L4-M11-C01-L01');
  await expect(page.locator('.astronomy-astrobiology-svg')).toBeVisible();
  await expect(page.getByText(/not a permit/i).first()).toBeVisible();
});

test('D22 aviation exposes forces, airfoil, instruments, control and simulator surfaces', async ({ page }) => {
  await page.goto('/lessons/D22-L1-M02-C01-L01');
  await expect(page.locator('h1').filter({ hasText: /Four Forces/i })).toBeVisible();
  await expect(page.locator('.animation-aviation-forces')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Four-forces balance laboratory/i })).toBeVisible();

  await page.goto('/lessons/D22-L2-M04-C01-L01');
  await expect(page.locator('.animation-aviation-airfoil')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Airfoil and angle-of-attack laboratory/i })).toBeVisible();

  await page.goto('/lessons/D22-L3-M07-C01-L01');
  await expect(page.locator('.animation-aviation-stability')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Control-surface and moment laboratory/i })).toBeVisible();

  await page.goto('/lessons/D22-L3-M08-C01-L01');
  await expect(page.locator('.animation-aviation-instruments')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Flight-instrument interpretation laboratory/i })).toBeVisible();

  await page.goto('/lessons/D22-L4-M10-C01-L01');
  await expect(page.locator('.animation-aviation-research')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Simplified flight-principles simulator/i })).toBeVisible();
  await expect(page.getByText(/not certified flight training/i).first()).toBeVisible();
});

test('D23 space science exposes orbit, coverage, attitude, planetary and mission surfaces', async ({ page }) => {
  await page.goto('/lessons/D23-L1-M02-C01-L01');
  await expect(page.locator('h1').filter({ hasText: /Orbital Mechanics/i })).toBeVisible();
  await expect(page.locator('.animation-space-orbit')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Orbital mechanics laboratory/i })).toBeVisible();

  await page.goto('/lessons/D23-L2-M04-C01-L01');
  await expect(page.locator('.animation-space-systems')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Satellite coverage laboratory/i })).toBeVisible();

  await page.goto('/lessons/D23-L2-M06-C01-L01');
  await expect(page.locator('.animation-space-attitude')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Attitude-control laboratory/i })).toBeVisible();

  await page.goto('/lessons/D23-L3-M09-C01-L01');
  await expect(page.locator('.animation-space-planetary')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Planetary mission visualization laboratory/i })).toBeVisible();
  await expect(page.getByText(/No landing guidance/i).first()).toBeVisible();

  await page.goto('/lessons/D23-L4-M11-C01-L01');
  await expect(page.locator('.animation-space-mission')).toBeVisible();
  await expect(page.getByText(/not a command plan/i).first()).toBeVisible();
});

test('D24 career explorer exposes roles, skill gaps, study routes and bounded finance tools', async ({ page }) => {
  await page.goto('/careers');
  await expect(page.getByRole('heading', { name: /Make the next move with evidence/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Career profiles/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Choose the work before choosing the label/i })).toBeVisible();
  await page.getByRole('button', { name: /Skill-gap explorer/i }).click();
  await expect(page.getByRole('heading', { name: /See what the role asks you to prove/i })).toBeVisible();
  await page.getByRole('button', { name: /Higher studies & funding/i }).click();
  await expect(page.getByRole('heading', { name: /Study routes that respect the budget/i })).toBeVisible();
  await expect(page.getByText(/MEXT Japanese Government Scholarship/i)).toBeVisible();
  await page.getByRole('button', { name: /Financial growth/i }).click();
  await expect(page.getByRole('heading', { name: /Make the runway visible/i })).toBeVisible();
  await expect(page.getByText(/No guaranteed income or return/i)).toBeVisible();
});

test('D18 circuit, calibration and sampling laboratories render', async ({ page }) => {
  await page.goto('/lessons/D18-L1-M01-C01-L01');
  await expect(page.locator('h1').filter({ hasText: 'Signals, Circuits and Measurements' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Ohm’s law circuit/i })).toBeVisible();
  await expect(page.getByText(/Current I = 2\.00 A/).first()).toBeVisible();

  await page.goto('/lessons/D18-L2-M04-C01-L01');
  await expect(page.getByRole('heading', { name: /Two-point sensor calibration/i })).toBeVisible();
  await expect(page.getByText(/Calibrated output/).first()).toBeVisible();

  await page.goto('/lessons/D18-L2-M05-C01-L01');
  await expect(page.getByRole('heading', { name: /Sampling and aliasing/i })).toBeVisible();
  await expect(page.getByText(/Nyquist frequency/).first()).toBeVisible();
});

test('D18 filtering and PID laboratories expose bounded model results', async ({ page }) => {
  await page.goto('/lessons/D18-L3-M08-C01-L01');
  await expect(page.getByRole('heading', { name: /One-step low-pass filter/i })).toBeVisible();
  await expect(page.getByText(/Filtered output/).first()).toBeVisible();
  await page.goto('/lessons/D18-L2-M06-C01-L01');
  await expect(page.getByRole('heading', { name: /Single-step PID control/i })).toBeVisible();
  await expect(page.getByText(/One-step controller output/).first()).toBeVisible();
});

test('dashboard starts with truthful local empty state', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByRole('heading', { name: /Your learning signal/i })).toBeVisible();
  await expect(page.getByText(/No lesson is in progress/i)).toBeVisible();
});

test('assessment centre builds a configurable examination and explains the submitted attempt', async ({ page }) => {
  await page.goto('/exams');
  await expect(page.getByRole('heading', { name: /Test the model/i })).toBeVisible();
  await page.getByLabel('Duration').selectOption('5');
  await page.getByRole('button', { name: /Start examination/i }).click();
  await expect(page.getByText(/department examination/i).first()).toBeVisible();
  await page.locator('.exam-dot').last().click();
  await page.getByRole('button', { name: /Submit examination/i }).click();
  await expect(page.getByText(/Automatically correct|Review your reasoning/i)).toBeVisible();
  await expect(page.getByText(/professional accreditation|human evaluation/i).first()).toBeVisible();
});

test('offline study assistant retrieves local excerpts and keeps the optional tutor disabled', async ({ page }) => {
  await page.goto('/offline-assistant');
  await expect(page.getByRole('heading', { name: /Ask the archive/i })).toBeVisible();
  await expect(page.getByText(/Offline ready/i)).toBeVisible();
  await expect(page.getByRole('checkbox', { name: /Enable optional tutor/i })).not.toBeChecked();
  await page.getByRole('textbox', { name: /Search lessons, glossary terms or instruments/i }).fill('sound speed');
  await page.getByRole('button', { name: /Search local content/i }).click();
  await expect(page.getByText(/Cited excerpts/i)).toBeVisible();
  await expect(page.locator('.assistant-hit').first()).toBeVisible();
  await expect(page.locator('.assistant-citations').first()).toBeVisible();
});

test('cached reference lesson remains available with the network disabled', async ({ page, context }) => {
  await page.goto('/lessons/D01-L1-M02-C01-L01');
  await expect(page.locator('h1').filter({ hasText: 'Seawater, Properties and Layers' })).toBeVisible();
  await page.evaluate(async () => { if ('serviceWorker' in navigator) await navigator.serviceWorker.ready; });
  await page.reload();
  await expect(page.locator('h1').filter({ hasText: 'Seawater, Properties and Layers' })).toBeVisible();
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('h1').filter({ hasText: 'Seawater, Properties and Layers' })).toBeVisible();
  await context.setOffline(false);
});

test.describe('local recovery and offline package controls', () => {
  test.use({ serviceWorkers: 'block' });

  test('downloads and removes an authored department package', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => { window.history.pushState({}, '', '/offline'); window.dispatchEvent(new PopStateEvent('popstate')); });
    await expect(page.getByRole('heading', { name: /Carry the field notebook/i })).toBeVisible();
    const department = page.locator('.offline-package-card').filter({ hasText: 'D01' });
    await expect(department.getByRole('button', { name: 'Download package' })).toBeVisible();
    await department.getByRole('button', { name: 'Download package' }).click();
    await expect(department.getByText('Downloaded')).toBeVisible();

    await page.evaluate(async () => {
      await new Promise<void>((resolve, reject) => {
        const request = indexedDB.open('pelagos-learner-data', 3);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const database = request.result;
          const transaction = database.transaction('offlinePackages', 'readwrite');
          const store = transaction.objectStore('offlinePackages');
          const read = store.get('D01');
          read.onerror = () => reject(read.error);
          read.onsuccess = () => store.put({ ...read.result, packageVersion: 'phase-03.v0' });
          transaction.oncomplete = () => { database.close(); resolve(); };
          transaction.onerror = () => reject(transaction.error);
        };
      });
    });
    await page.evaluate(() => { window.history.pushState({}, '', '/settings'); window.dispatchEvent(new PopStateEvent('popstate')); });
    await expect(page.getByRole('heading', { name: /Set the conditions for learning/i })).toBeVisible();
    await page.evaluate(() => { window.history.pushState({}, '', '/offline'); window.dispatchEvent(new PopStateEvent('popstate')); });
    await expect(page.getByRole('heading', { name: /Carry the field notebook/i })).toBeVisible();
    await expect(department.getByRole('button', { name: 'Update package' })).toBeVisible();
    await department.getByRole('button', { name: 'Update package' }).click();
    await expect(department.getByText('Downloaded')).toBeVisible();
    await department.getByRole('button', { name: 'Remove' }).click();
    await expect(department.getByRole('button', { name: 'Download package' })).toBeVisible();
  });

  test('round-trips a learner backup through the browser file control', async ({ page }) => {
    const seed = {
      id: 'browser-seed',
      createdAt: new Date().toISOString(),
      schemaVersion: 2,
      stores: {
        progress: [{ lessonId: 'D01-L1-M02-C01-L01', progressPercent: 100, completed: true, lastOpenedAt: new Date().toISOString(), updatedAt: new Date().toISOString() }],
        studySessions: [],
        quizResults: [],
        bookmarks: [],
        notes: [],
        flashcards: [],
        goals: [],
        offlinePackages: [],
      },
    };
    await page.goto('/settings');
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles({ name: 'pelagos-seed.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(seed)) });
    await expect(page.getByText(/Backup imported after creating a local safety copy/i)).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export backup' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^pelagos-backup-\d{4}-\d{2}-\d{2}\.json$/);
    const exportedPath = await download.path();
    expect(exportedPath).toBeTruthy();
    await fileInput.setInputFiles(exportedPath!);
    await expect(page.getByText(/Backup imported after creating a local safety copy/i)).toBeVisible();

    await page.goto('/dashboard');
    const completedMetric = page.locator('.dashboard-metric').filter({ hasText: 'Completed lessons' });
    await expect(completedMetric.locator('strong')).toHaveText('1');
  });
});
