import { test, expect } from '@playwright/test';

// The top nav items that are shown must stay on one line and inside the window at every
// width, for a new learner and for one with the largest points total there is.
test.describe('Top nav at narrow widths', () => {
  for (const points of [0, 2870]) {
    test(`fits on one line with ${points} points`, async ({ page }) => {
      await page.addInitScript((totalPoints) => localStorage.setItem('quantum-from-scratch', JSON.stringify({
        hasSeenOnboarding: true, mode: 'beginner', totalPoints,
      })), points);
      await page.goto('./#/course');
      await expect(page.locator('.site-nav a.active')).toBeVisible();
      for (let width = 320; width <= 1300; width += 20) {
        await page.setViewportSize({ width, height: 700 });
        const m = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const links = [...document.querySelectorAll('.site-nav a')].filter((a) => a.offsetWidth).map((a) => a.getBoundingClientRect());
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

  test('Jobs is in the top bar at every width; Careers joins it when there is room', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true, mode: 'beginner' })));
    await page.goto('./');
    const jobs = page.locator('.site-nav a[data-nav="jobs"]');
    const careers = page.locator('.site-nav a[data-nav="engineer"]');
    for (const width of [320, 390, 500, 768]) {
      await page.setViewportSize({ width, height: 700 });
      await expect(jobs).toBeVisible();
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(careers).toBeVisible();
    await careers.click();
    await expect(page.getByRole('heading', { level: 1, name: 'Become a quantum engineer' })).toBeVisible();
    await expect(careers).toHaveClass(/active/);
    await jobs.click();
    await expect(page.getByTestId('job-row').first()).toBeVisible();
    await expect(jobs).toHaveClass(/active/);
  });

  test('the footer has a careers column that reaches the career page and each jobs path', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true, mode: 'beginner' })));
    await page.goto('./');
    const col = page.getByTestId('foot-careers');
    await expect(col.locator('a')).toHaveCount(7);
    await col.locator('a[href="#/jobs/software"]').click();
    await expect(page.locator('.jobs-chip[data-path="software"]')).toHaveAttribute('aria-pressed', 'true');
  });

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

test('a footer link to the page already open takes the reader back to the top', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true })));
  for (const route of ['#/diagrams', '#/course', '#/jobs']) {
    await page.goto(route);
    await page.waitForSelector('#view-page h1');
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300);
    await page.locator(`footer a[href="${route}"]`).first().click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(5);
    expect(await page.evaluate(() => location.hash)).toBe(route);
  }
});
