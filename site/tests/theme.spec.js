import { test, expect } from '@playwright/test';

// Light and dark. Dark is the default; the switch in the top bar flips it and
// the choice is kept in this browser.
const KEY = 'quantum-from-scratch';
const seen = (page) => page.addInitScript(([k]) => localStorage.setItem(k, JSON.stringify({ hasSeenOnboarding: true })), [KEY]);
const bg = (page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test('the site is dark by default and the switch turns it light and back', async ({ page }) => {
  await seen(page);
  await page.goto('?analytics=off#/course');
  const sw = page.locator('#theme-toggle');
  await expect(sw).toBeVisible();
  expect(await bg(page)).toBe('rgb(0, 0, 0)');
  await expect(sw).toHaveAttribute('aria-label', 'Switch to light mode');
  await sw.click();
  expect(await bg(page)).toBe('rgb(255, 255, 255)');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(sw).toHaveAttribute('aria-label', 'Switch to dark mode');
  await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'light');
  const events = await page.evaluate(() => (window.__qfsEvents || []).filter((e) => e[0] === 'Theme chosen'));
  expect(events).toEqual([['Theme chosen', { theme: 'light' }]]);
  await sw.click();
  expect(await bg(page)).toBe('rgb(0, 0, 0)');
});

test('the choice is kept on the next visit and on static pages', async ({ page }) => {
  await seen(page);
  await page.goto('?analytics=off#/jobs');
  await page.locator('#theme-toggle').click();
  await page.reload();
  expect(await bg(page)).toBe('rgb(255, 255, 255)');
  await page.goto(new URL('glossary/', test.info().project.use.baseURL).href + '?analytics=off');
  expect(await bg(page)).toBe('rgb(255, 255, 255)');
});

test('in light mode text is dark, yellow buttons keep black text, and drawings keep a dark panel', async ({ page }) => {
  await seen(page);
  await page.addInitScript(() => localStorage.setItem('qfs-theme', 'light'));
  await page.goto('?analytics=off#/learn/p00-l01');
  await page.waitForSelector('.lesson-body .sketch');
  const css = (sel, prop) => page.locator(sel).first().evaluate((el, p) => getComputedStyle(el)[p], prop);
  expect(await css('.lesson-body p', 'color')).toBe('rgb(22, 22, 22)');
  expect(await css('.lesson-body .sketch', 'backgroundColor')).toBe('rgb(26, 26, 26)');
  await page.goto('?analytics=off#/jobs');
  await page.waitForSelector('#jobs-list a');
  expect(await css('.jobs-chip.active', 'backgroundColor')).toBe('rgb(238, 255, 65)');
  expect(await css('.jobs-chip.active', 'color')).toBe('rgb(0, 0, 0)');
  expect(await css('#jobs-list a', 'color')).toBe('rgb(22, 22, 22)');
});

test('the switch fits the top bar on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await seen(page);
  await page.goto('?analytics=off#/jobs');
  await expect(page.locator('#theme-toggle')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
