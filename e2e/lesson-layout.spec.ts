import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const ids = readdirSync('content/lessons')
  .filter((file) => file.endsWith('.json'))
  .map((file) => file.slice(0, -5));

for (const width of [360, 1440]) {
  test('lesson visuals fit both themes at ' + width + 'px', async ({ page }) => {
    test.setTimeout(360_000);
    let illustrated = 0;
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/lessons/' + ids[0]);
    for (const id of ids) {
      if (id !== ids[0]) {
        await page.evaluate((nextId) => {
          history.pushState({}, '', '/lessons/' + nextId);
          dispatchEvent(new PopStateEvent('popstate'));
        }, id);
      }
      await page.waitForFunction(
        (moduleId) =>
          document.querySelector('.lesson-header-copy .eyebrow')?.textContent?.includes(moduleId) &&
          document.querySelector('.animation-graphic'),
        id.split('-C')[0],
      );
      const { issues, hasAtlas } = await page.evaluate(async () => {
        await document.fonts.ready;
        const warnings: string[] = [];
        if (document.querySelector('.katex-error, .animation-surface'))
          warnings.push('Fallback visual or invalid math');
        if (!document.querySelector('.animation-svg')) warnings.push('Missing diagram');
        const atlas = document.querySelector<HTMLElement>('.atlas');
        if (atlas) atlas.scrollIntoView({ block: 'center', behavior: 'instant' });
        let lastInk = '';
        for (const theme of ['abyss', 'reading']) {
          const root = document.documentElement;
          root.dataset.theme = theme;
          if (root.scrollWidth - innerWidth > 1) warnings.push(theme + ' horizontal scroll');
          for (const text of document.querySelectorAll<SVGTextElement>('.animation-svg text')) {
            const box = text.getBoundingClientRect();
            const frame = text.ownerSVGElement!.getBoundingClientRect();
            if (
              box.left < frame.left - 3 ||
              box.right > frame.right + 3 ||
              box.top < frame.top - 3 ||
              box.bottom > frame.bottom + 3
            ) {
              warnings.push(theme + ' clipped caption ' + text.textContent);
            }
          }
          if (!atlas) continue;
          const warn = (name: string) => warnings.push(theme + ' ' + name);
          const ink = getComputedStyle(atlas).getPropertyValue('--ink-aqua');
          if (!ink || ink === lastInk) warn('missing theme palette');
          lastInk = ink;
          const svg = atlas.querySelector<SVGSVGElement>('.atlas-svg')!;
          if (!svg.getAttribute('aria-label') || !svg.clientHeight)
            warn('missing graphic or accessible description');
          const art = () => atlas.querySelector('.atlas-art')!;
          const pins = [...atlas.querySelectorAll<HTMLButtonElement>('.atlas-pin')];
          const keys = [...atlas.querySelectorAll<HTMLButtonElement>('.atlas-key button')];
          const slider = atlas.querySelector<HTMLInputElement>('.atlas-adjust input')!;
          const reset = atlas.querySelector<HTMLButtonElement>('.atlas-adjust button')!;
          const checkTargets = () => {
            const [a, b] = pins.map((p) => p.getBoundingClientRect());
            const frame = svg.getBoundingClientRect();
            if (
              Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 &&
              Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5
            )
              warn('overlapping pins');
            for (const box of [a, b]) {
              if (
                box.width < 43.9 ||
                box.height < 43.9 ||
                box.left < frame.left - 0.5 ||
                box.right > frame.right + 0.5 ||
                box.top < frame.top - 0.5 ||
                box.bottom > frame.bottom + 0.5
              )
                warn('pin outside drawing or too small');
            }
          };
          checkTargets();
          const stages = [...atlas.querySelectorAll<HTMLButtonElement>('.atlas-stages button')];
          for (const el of [...keys, slider, reset, ...stages]) {
            const box = el.getBoundingClientRect();
            if (
              !box.height ||
              box.left < 0 ||
              box.right > innerWidth + 1 ||
              el.scrollWidth > el.clientWidth + 2
            )
              warn('clipped control ' + el.textContent);
          }
          const start = art().cloneNode(true);
          pins[0].click();
          await Promise.resolve();
          if (!atlas.querySelector('.atlas-lens') || keys[0].getAttribute('aria-pressed') !== 'true')
            warn('pin inspection');
          keys[1].click();
          await Promise.resolve();
          if (pins[1].getAttribute('aria-pressed') !== 'true') warn('legend inspection');
          const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
          let prev: Node | null = null;
          for (const value of [slider.min, slider.max]) {
            setValue.call(slider, value);
            slider.dispatchEvent(new Event('input', { bubbles: true }));
            await Promise.resolve();
            if (art().isEqualNode(prev) || !slider.getAttribute('aria-valuetext')) warn('inactive adjustment');
            prev = art().cloneNode(true);
            checkTargets();
          }
          for (const stage of stages) {
            stage.click();
            await Promise.resolve();
            if (
              stage.getAttribute('aria-pressed') !== 'true' ||
              !slider.getAttribute('aria-valuetext')?.includes(stage.textContent!)
            )
              warn('workflow selection');
          }
          if (stages.length) {
            const timeline = document.querySelector<HTMLInputElement>('.player-timeline input')!;
            if (timeline.value !== timeline.max) warn('workflow and playback out of sync');
          }
          reset.click();
          await Promise.resolve();
          if (!art().isEqualNode(start) || atlas.querySelector('.atlas-lens')) warn('reset');
          document.querySelector<HTMLButtonElement>('[aria-label="Step animation forward"]')!.click();
          await Promise.resolve();
          if (
            !document.querySelector('.player-strip')?.textContent?.includes('Frame 2') ||
            art().isEqualNode(start)
          )
            warn('step forward');
          checkTargets();
          document.querySelector<HTMLButtonElement>('[aria-label="Restart animation"]')!.click();
          await Promise.resolve();
          if (!art().isEqualNode(start)) warn('restart');
          const play = document.querySelector<HTMLButtonElement>('[aria-label="Play animation"]')!;
          play.click();
          await Promise.resolve();
          const end = performance.now() + 1600;
          while (performance.now() < end && art().isEqualNode(start))
            await new Promise((resolve) => requestAnimationFrame(resolve));
          const pause = document.querySelector<HTMLButtonElement>('[aria-label="Pause animation"]');
          if (!pause || art().isEqualNode(start)) warn('playback');
          pause?.click();
          await Promise.resolve();
          document.querySelector<HTMLButtonElement>('[aria-label="Restart animation"]')!.click();
          await Promise.resolve();
        }
        return { issues: [...new Set(warnings)], hasAtlas: !!atlas };
      });
      if (hasAtlas) illustrated++;
      expect.soft(issues, id).toEqual([]);
    }
    expect(illustrated).toBe(221);
    expect(errors).toEqual([]);
  });
}
