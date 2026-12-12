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
