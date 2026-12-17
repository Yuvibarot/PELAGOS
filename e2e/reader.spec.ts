import { expect, test } from '@playwright/test';

test('search uses only catalogue records and opens a single lesson with Enter', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (/\/lesson-D\d\d-|\/D\d\d-L.*\.json/.test(request.url())) requests.push(request.url());
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Search PELAGOS' }).click();
  const field = page.getByRole('searchbox').or(page.getByRole('textbox', { name: 'Search PELAGOS' }));
  await field.fill('D03-L1-M02-C01-L01');
  expect(requests).toEqual([]);
  await field.press('Enter');
  await expect(page.locator('.lesson-content')).toBeVisible();
  await expect(page).toHaveURL(/lessons\/D03-L1-M02-C01-L01$/);
  expect(requests).toHaveLength(1);
  await page.keyboard.press('End');
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  await expect.poll(() => page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve) => {
      const request = indexedDB.open('pelagos-learner-data');
      request.onsuccess = () => resolve(request.result);
    });
    const request = db.transaction('progress').objectStore('progress').get('D03-L1-M02-C01-L01');
    db.close();
    return new Promise<boolean>((resolve) => { request.onsuccess = () => resolve(request.result?.completed); });
  })).toBe(true);
  await page.reload();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
});

test('a department download opens an unvisited lesson in a fresh offline tab', async ({ page, context }) => {
  await page.goto('/offline');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    await caches.open('unrelated-app');
  });
  const card = page.locator('.offline-package-card').filter({ hasText: 'D01' });
  await card.getByRole('button', { name: 'Download package' }).click();
  await expect(card.getByText('Downloaded')).toBeVisible();
  await context.setOffline(true);
  const tab = await context.newPage();
  await tab.goto('/lessons/D01-L1-M02-C01-L01');
  await expect(tab.locator('h1')).toContainText('Seawater');
  await tab.reload();
  await expect(tab.locator('.katex').first()).toBeVisible();
  const illustration = tab.locator('[data-artwork="D01-L1-M02"]');
  await illustration.locator('.atlas-pin').first().click();
  await expect(illustration.locator('.atlas-lens')).toBeVisible();
  const scale = illustration.getByRole('slider', { name: 'Thermocline position' });
  await scale.press('End');
  await expect(scale).toHaveValue('100');
  await illustration.getByRole('button', { name: 'Reset view' }).click();
  await expect(scale).toHaveValue('50');
  await context.setOffline(false);
  await card.getByRole('button', { name: 'Remove' }).click();
  await expect(card.getByRole('button', { name: 'Download package' })).toBeVisible();
  expect(await page.evaluate(async () => {
    const cache = await caches.open('pelagos-content-v30:/');
    return (await caches.has('unrelated-app')) && !(await cache.keys()).some((key) => key.url.includes('D01-'));
  })).toBe(true);
});

test('a lab directory link opens the model and the equation catalogue can be filtered', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1024 });
  await page.goto('/labs');
  await page.getByLabel('Search catalogue').fill('tidal');
  await page.locator('.archive-entry').first().click();
  await expect(page).toHaveURL(/#lab-D03-M06-LAB-TIDE$/);
  await expect(page.locator('#lab-D03-M06-LAB-TIDE')).toBeInViewport();
  await page.goto('/formulas');
  await page.getByLabel('Search catalogue').fill('D03-L1-M02-C01-L01');
  await expect(page.locator('.archive .katex').first()).toBeVisible();
  await page.goto('/library');
  await page.getByLabel('Search catalogue').fill('NOAA');
  await expect(page.locator('.archive article a').first()).toBeVisible();
});

test.describe('reader validation', () => {
  test.use({ serviceWorkers: 'block' });
  test('a missing or invalid lesson is recoverable without a blank reader', async ({ page }) => {
    await page.route(/D01-L1-M02-C01-L01-.*\.json$/, (route) => route.fulfill({ json: { id: 'wrong' } }));
    await page.goto('/lessons/D01-L1-M02-C01-L01');
    await expect(page.getByRole('alert')).toContainText('Unable to open');
    await page.unrouteAll();
    await page.getByRole('button', { name: 'Retry' }).click();
    await expect(page.locator('.lesson-content')).toBeVisible();
  });
});
