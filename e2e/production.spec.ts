import { expect, test } from '@playwright/test';

test('core production routes render without falling into the wildcard shell', async ({ page }) => {
  const routes = ['/', '/about', '/knowledge-map', '/sources', '/review-queue', '/quiz', '/ai-tutor', '/departments/D01', '/levels/D01-L1', '/modules/D01-L1-M01', '/chapters/D01-L1-M01-C01', '/lessons/D01-L1-M01-C01-L01', '/dashboard', '/planner', '/exams', '/offline-assistant', '/offline', '/departments', '/careers', '/notes', '/settings', '/design-system', '/curriculum', '/labs', '/library', '/formulas'];
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('h1').first(), route).toBeVisible();
    await expect(page.locator('body'), route).not.toContainText(/Page not found|This page could not load|Unable to open this lesson/i);
  }
});

test('lesson controls provide reduced-motion and labelled static alternatives', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/lessons/D06-L2-M05-C01-L01');
  await expect(page.getByRole('button', { name: 'Play animation' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Step animation forward' })).toBeVisible();
  await expect(page.locator('.animation-graphic[role="img"]').first()).toBeVisible();
  await expect(page.getByText(/labelled SVG|static fallback/i).first()).toBeVisible();
  await page.getByRole('button', { name: 'Both' }).click();
  await expect(page.getByText('English', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Hinglish', { exact: true }).first()).toBeVisible();
});

test('notes and bookmarks persist through the local notebook route', async ({ page }) => {
  await page.goto('/lessons/D01-L1-M01-C01-L01');
  await page.getByRole('button', { name: 'Bookmark lesson' }).click();
  await page.getByRole('textbox', { name: 'Note' }).fill('Production audit checkpoint');
  await page.getByRole('button', { name: 'Save note locally' }).click();
  await expect(page.getByText('Saved', { exact: true })).toBeVisible();
  await page.goto('/notes');
  await expect(page.getByRole('heading', { name: 'Notes & bookmarks.' })).toBeVisible();
  await expect(page.getByText('Production audit checkpoint')).toBeVisible();
  await expect(page.getByRole('link', { name: /Lesson bookmark/i })).toBeVisible();
});

test('offline shell exposes the versioned service worker contract', async ({ page }) => {
  const response = await page.request.get('/sw.js');
  expect(response.ok()).toBeTruthy();
  const source = await response.text();
  expect(source).toContain('pelagos-shell-v30');
  expect(source).toContain('pelagos-content-v30');
  await page.goto('/offline');
  await expect(page.getByRole('heading', { name: /Carry the field notebook/i })).toBeVisible();
  await expect(page.locator('.offline-package-card')).toHaveCount(24);
});

test('mobile navigation remains keyboard-addressable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/departments');
  const open = page.getByRole('button', { name: /open navigation/i });
  await open.focus();
  await expect(open).toBeFocused();
  await open.press('Enter');
  await expect(page.getByRole('complementary', { name: /mobile navigation/i })).toBeVisible();
  await expect(page.getByRole('complementary', { name: /mobile navigation/i }).getByRole('button', { name: /close navigation/i })).toBeVisible();
});
