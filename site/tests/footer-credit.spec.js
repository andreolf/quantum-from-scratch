import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true }));
  });
});

for (const width of [1440, 390]) {
  test(`footer credits Francesco with a link to X at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const about = page.locator('.foot-about');
    await expect(about).toContainText('Created by Francesco.');
    await expect(about).not.toContainText('Francesco Andreoli.');
    await expect(page.locator('.foot-credit')).toContainText('Made with');

    const links = page.locator('footer a.foot-x-link');
    await expect(links).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      const link = links.nth(i);
      await expect(link).toHaveText('Francesco');
      await expect(link).toHaveAttribute('href', 'https://x.com/francescoswiss');
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }

    // The credit line stays on one line and inside the viewport
    const box = await page.locator('.foot-credit').boundingBox();
    const lineHeight = await page.locator('.foot-credit').evaluate(el => parseFloat(getComputedStyle(el).lineHeight));
    expect(box.height).toBeLessThanOrEqual(lineHeight * 1.2);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  });
}
