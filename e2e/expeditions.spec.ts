import { expect, test } from '@playwright/test';

for (const width of [360, 820, 1440]) {
  for (const theme of ['abyss', 'reading']) {
    test(`expedition and study tools · ${width}px · ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 860 });
      await page.goto('/');
      if (theme === 'reading') await page.locator('.theme-toggle').click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const hero = page.locator('.expedition');
      for (const scene of ['Ocean life', 'Robotics', 'Space']) {
        const tab = hero.getByRole('button', { name: new RegExp(scene + '$') });
        await tab.click();
        await expect(tab).toHaveAttribute('aria-pressed', 'true');
        await expect.poll(() => hero.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
        await hero.locator('.observation').click();
        await expect(hero.locator('.observation-info a')).toBeInViewport();
        await page.keyboard.press('Escape');
        await expect(hero.locator('.observation-info')).toBeHidden();
      }
      const depth = page.getByRole('slider', { name: /Seafloor depth/ });
      await depth.press('End');
      await expect(page.locator('.ocean-cosmos-scene output')).toContainText('1.60 s');
      for (const path of ['/departments', '/dashboard', '/labs', '/lessons/D06-L2-M05-C01-L01']) {
        await page.goto(path);
        await expect(page.locator('h1').first()).toBeVisible();
        await page.evaluate(() => document.fonts.ready.then(() => true));
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(1);
      }
      const screen = page.locator('.player-screen').first();
      await screen.getByRole('button', { name: 'Zoom diagram' }).click();
      await expect(screen.locator('.diagram-zoom')).toHaveCount(1);
      expect(await screen.locator('.diagram-zoom').evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
      await screen.getByRole('button', { name: 'Fit diagram' }).click();
      await screen.getByRole('button', { name: 'Play animation' }).click();
      await expect(screen.getByRole('button', { name: 'Pause animation' })).toBeVisible();
      await screen.getByRole('button', { name: 'Pause animation' }).click();
      await screen.getByRole('button', { name: 'Restart animation' }).click();
      await screen.getByRole('button', { name: 'Step animation forward' }).click();
      await expect(screen.locator('.player-strip')).toContainText('Frame 2');
      await screen.getByRole('slider', { name: 'Animation frame' }).press('ArrowLeft');
      await expect(screen.locator('.player-strip')).toContainText('Frame 1');
    });
  }
}

test('reduced motion keeps manual scene switching and frame stepping', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.scene-motion')).toBeHidden();
  await page.getByRole('button', { name: 'Send pulse' }).click();
  await expect(page.locator('.echo-send')).toContainText('At seafloor · 0.40 s');
  await page.getByRole('button', { name: 'Show return' }).click();
  await expect(page.locator('.echo-send')).toContainText('Echo received · 0.80 s');
  await page.getByRole('button', { name: 'Next scene' }).click();
  await expect(page.locator('h1')).toContainText('robotics');
  await page.goto('/lessons/D03-L1-M02-C01-L01');
  await page.getByRole('button', { name: 'Play animation' }).click();
  await expect(page.locator('.player-strip')).toContainText('Frame 2');
  await expect(page.getByRole('button', { name: 'Pause animation' })).toHaveCount(0);
});

test('skip to the heading, send a pulse, then open the lab directory at the top', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('h1')).toBeFocused();
  const depth = page.getByRole('slider', { name: /Seafloor depth/ });
  await depth.press('Home');
  await page.getByRole('button', { name: 'Send pulse' }).click();
  await expect(page.locator('.echo-send')).toContainText('Echo received · 0.13 s');
  await page.locator('.echo-feature a').click();
  await expect(page.locator('h1')).toBeInViewport();
});
