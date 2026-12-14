import { test, expect } from '@playwright/test';

// The four top nav items must stay on one line and inside the window at every
// width, for a new learner and for one with the largest points total there is.
test.describe('Top nav at narrow widths', () => {
  for (const points of [0, 2870]) {
    test(`fits on one line with ${points} points`, async ({ page }) => {
      await page.addInitScript((totalPoints) => localStorage.setItem('quantum-from-scratch', JSON.stringify({
        hasSeenOnboarding: true, mode: 'beginner', totalPoints,
      })), points);
      await page.goto('./#/course');
      await expect(page.locator('.site-nav a.active')).toBeVisible();
      // Under about 335px a four-digit total wraps the pill onto a second row by design.
      const from = points ? 340 : 320;
      for (let width = from; width <= 900; width += 20) {
        await page.setViewportSize({ width, height: 700 });
        const m = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const links = [...document.querySelectorAll('.site-nav a')].map((a) => a.getBoundingClientRect());
          return {
            spill: document.documentElement.scrollWidth - vw,
            outside: links.some((r) => r.right > vw + 0.5 || r.left < -0.5),
            rows: new Set(links.map((r) => Math.round(r.top + r.height / 2))).size,
            tallest: Math.max(...links.map((r) => r.height)),
          };
        });
        expect(m, `at ${width}px`).toEqual({ spill: 0, outside: false, rows: 1, tallest: expect.any(Number) });
        expect(m.tallest, `no wrapped label at ${width}px`).toBeLessThan(50);
      }
    });
  }

  test('a four-digit total never pushes the page sideways on the smallest phones', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('quantum-from-scratch', JSON.stringify({
      hasSeenOnboarding: true, mode: 'beginner', totalPoints: 2870,
    })));
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('./');
    await expect(page.locator('.site-nav a').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });
});
