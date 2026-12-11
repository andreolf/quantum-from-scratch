import { test, expect } from '@playwright/test';

const HOME = 'https://quantumfromscratch.com/';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true }));
  });
});

test('canonical, Open Graph and Twitter URLs point at quantumfromscratch.com', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', HOME);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', HOME);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', HOME + 'og-image.png');
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', HOME + 'og-image.png');
  const html = await page.content();
  expect(html).not.toContain('andreolf.github.io/quantum-from-scratch');
});

test('footer says no cookies, just anonymous counts', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.foot-bottom')).toContainText('No account, no cookies, just anonymous counts of page views and quiz results.');
  await expect(page.locator('footer')).not.toContainText('no tracking');
});

test('robots.txt and sitemap.xml name the new domain', async ({ request }) => {
  const robots = await request.get('robots.txt');
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain('Sitemap: https://quantumfromscratch.com/sitemap.xml');
  const sitemap = await request.get('sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain('<loc>https://quantumfromscratch.com/</loc>');
});

test('the GitHub Pages copy only redirects on andreolf.github.io', async ({ page }) => {
  await page.goto('/#/learn/p00-l01');
  await page.waitForTimeout(500);
  expect(page.url()).toContain('localhost');
  const script = await page.evaluate(() => [...document.querySelectorAll('head script:not([src])')].map(s => s.textContent).join('\n'));
  expect(script).toContain("location.hostname === 'andreolf.github.io'");
  expect(script).toContain("location.replace('https://quantumfromscratch.com/' + location.search + location.hash)");
});
