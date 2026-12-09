import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true }));
  });
});

for (const width of [1440, 390]) {
  test(`footer has one credit, linking Francesco to X, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const about = page.locator('.foot-about');
    await expect(about).toContainText('MIT licence: fork it, teach it, translate it.');
    await expect(about).not.toContainText('Created by');
    await expect(about.locator('a.foot-x-link')).toHaveCount(0);
    await expect(page.locator('.foot-credit')).toContainText('Made with');

    // One credit only: the bottom bar
    const links = page.locator('footer a.foot-x-link');
    await expect(links).toHaveCount(1);
    const link = page.locator('.foot-credit a.foot-x-link');
    await expect(link).toHaveText('Francesco');
    await expect(link).toHaveAttribute('href', 'https://x.com/francescoswiss');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);

    // The credit line stays on one line and inside the viewport
    const box = await page.locator('.foot-credit').boundingBox();
    const lineHeight = await page.locator('.foot-credit').evaluate(el => parseFloat(getComputedStyle(el).lineHeight));
    expect(box.height).toBeLessThanOrEqual(lineHeight * 1.2);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  });
}
