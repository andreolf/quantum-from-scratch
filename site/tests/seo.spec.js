import { test, expect } from '@playwright/test';

// Static pages written by scripts/seo/prerender.mjs: readable without
// JavaScript, and handed over to the app when JavaScript is on.
const BASE = '/quantum-from-scratch/';
const SITE = 'https://quantumfromscratch.com';
const LESSON = 'p03-l05';
const TITLE = 'Measurement collapses the state';

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('a lesson path shows the lesson text and its own head', async ({ page }) => {
    await page.goto(`${BASE}learn/${LESSON}/`);
    await expect(page).toHaveTitle(`${TITLE} | Quantum from Scratch`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/learn/${LESSON}/`);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE}/learn/${LESSON}/`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /^Before you look, the qubit is in a superposition/);

    const content = page.locator('#prerender');
    await expect(page.locator('h1:visible')).toHaveCount(1);
    await expect(content.locator('h1')).toHaveText(TITLE);
    await expect(content).toContainText('Before you look, the qubit is in a superposition of 0 and 1');
    await expect(content.getByRole('heading', { name: 'Beginner', exact: true })).toBeVisible();
    await expect(content.getByRole('heading', { name: 'Advanced', exact: true })).toBeVisible();
    await expect(content.getByRole('heading', { name: 'Quiz', exact: true })).toBeVisible();
    await expect(content.locator('.prerender-answer').first()).toContainText('Answer:');
    // Maths is rendered, not left as TeX source
    await expect(content.locator('.katex').first()).toBeVisible();
    // The home page's hero is not shown on a lesson page
    await expect(page.locator('#hero-title')).toHaveCount(0);

    // Real links to other static pages
    await expect(content.locator('.prerender-crumbs a').first()).toHaveAttribute('href', `${BASE}course/`);
    await expect(content.locator('a[rel="next"]')).toHaveAttribute('href', `${BASE}learn/p03-l06/`);
    await content.locator('a[rel="prev"]').click();
    await expect(page).toHaveURL(new RegExp(`${BASE}learn/p03-l04/$`));
    await expect(page.locator('#prerender h1')).toHaveText('The Born rule');
  });

  test('the course page links to every lesson, and the home page links to it', async ({ page }) => {
    await page.goto(`${BASE}course/`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/course/`);
    const links = page.locator(`#prerender a[href^="${BASE}learn/"]`);
    expect(await links.count()).toBeGreaterThanOrEqual(202);
    await expect(page.locator(`#prerender a[href$="/learn/p01-l01/"], #prerender a[href$="/learn/p02-l01/"]`)).toHaveCount(0);

    await page.goto(BASE);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/`);
    await expect(page.locator(`#prerender a[href="${BASE}course/"]`)).toBeVisible();
  });
});

test.describe('with JavaScript', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true }));
    });
  });

  test('a lesson path opens the interactive lesson at its hash route', async ({ page }) => {
    await page.goto(`${BASE}learn/${LESSON}/`);
    await expect(page.locator('#view-page .depth-switcher')).toBeVisible();
    await expect(page.locator('#view-page h1')).toHaveText(TITLE);
    await expect(page.locator('#prerender')).toHaveCount(0);
    await expect(page.locator('h1:visible')).toHaveCount(1);
    expect(new URL(page.url()).pathname).toBe(BASE);
    expect(new URL(page.url()).hash).toBe(`#/learn/${LESSON}`);
    await expect(page.locator('#view-page .lesson-quiz-container')).not.toBeEmpty();

    // The rest of the app still works from here: the home view was put back
    await page.locator('#logo-link').click();
    await expect(page.locator('#hero-title')).toBeVisible();
    await expect(page.locator('[data-testid="phase-grid"]')).not.toBeEmpty();
    expect(new URL(page.url()).pathname).toBe(BASE);
  });

  test('the course path opens the course view, and hash links still work', async ({ page }) => {
    await page.goto(`${BASE}course/`);
    await expect(page.locator('#view-page #course-list .course-phase').first()).toBeVisible();
    expect(new URL(page.url()).hash).toBe('#/course');
    await expect(page.locator('#prerender')).toHaveCount(0);

    await page.goto(`${BASE}#/learn/${LESSON}`);
    await expect(page.locator('#view-page h1')).toHaveText(TITLE);
    await expect(page.locator('#prerender')).toHaveCount(0);
    expect(new URL(page.url()).hash).toBe(`#/learn/${LESSON}`);
  });
});

test('the sitemap lists the home page, the course page and every lesson', async ({ request }) => {
  const res = await request.get(`${BASE}sitemap.xml`);
  expect(res.ok()).toBeTruthy();
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.length).toBeGreaterThan(200);
  expect(locs).toContain(`${SITE}/`);
  expect(locs).toContain(`${SITE}/course/`);
  expect(locs).toContain(`${SITE}/learn/${LESSON}/`);
  expect(locs).not.toContain(`${SITE}/learn/p01-l01/`);
  expect(new Set(locs).size).toBe(locs.length);
  for (const loc of locs) expect(loc).toMatch(/^https:\/\/quantumfromscratch\.com\/([a-z0-9-]+\/)*$/);
});
