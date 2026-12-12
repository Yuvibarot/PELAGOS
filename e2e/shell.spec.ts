import { expect, test } from '@playwright/test';

test('landing page exposes the PELAGOS identity and local search', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('banner').getByRole('link', { name: /PELAGOS home/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /From the abyss/i })).toBeVisible();
  await page.getByRole('button', { name: /search pelagos/i }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('textbox', { name: /search pelagos/i }).fill('hydrography');
  await expect(page.getByRole('link', { name: /Hydrography & Ocean Mapping/i })).toBeVisible();
});
test('settings switches to reading mode and persists on reload', async ({ page }) => {
  await page.goto('/settings');
  await page.getByRole('button', { name: /clean academic mode/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'reading');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'reading');
});
test('department directory is responsive and blueprint status is explicit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/departments');
  await expect(page.getByRole('heading', { name: /Departments with a common tide/i })).toBeVisible();
  await expect(page.getByText('Blueprint').first()).toBeVisible();
  await expect(page.getByRole('button', { name: /open navigation/i })).toBeVisible();
});

test('department detail lazy-loads the full blueprint record', async ({ page }) => {
  await page.goto('/departments/D03');
  await expect(page.getByRole('heading', { name: /Hydrography & Ocean Mapping/i })).toBeVisible();
  await expect(page.getByText('Blueprint only')).toBeVisible();
  await expect(page.getByText('D03-L1-M01', { exact: true })).toBeVisible();
});

test('reference lesson renders bilingual content, equation and animation controls', async ({ page }) => {
  await page.goto('/lessons/D01-L1-M02-C01-L01');
  await expect(page.getByRole('heading', { name: /Ocean Pressure/i })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play animation' })).toBeVisible();
  await expect(page.getByText('Learning objectives')).toBeVisible();
  await expect(page.locator('.katex').first()).toBeVisible();
});

test('dashboard starts with truthful local empty state', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByRole('heading', { name: /Your learning signal/i })).toBeVisible();
  await expect(page.getByText(/No lesson is in progress/i)).toBeVisible();
});

test('cached reference lesson remains available with the network disabled', async ({ page, context }) => {
  await page.goto('/lessons/D01-L1-M02-C01-L01');
  await expect(page.getByRole('heading', { name: /Ocean Pressure/i })).toBeVisible();
  await page.evaluate(async () => { if ('serviceWorker' in navigator) await navigator.serviceWorker.ready; });
  await page.reload();
  await expect(page.getByRole('heading', { name: /Ocean Pressure/i })).toBeVisible();
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { name: /Ocean Pressure/i })).toBeVisible();
  await context.setOffline(false);
});
