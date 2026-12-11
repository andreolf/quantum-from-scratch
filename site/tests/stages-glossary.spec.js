import { test, expect } from '@playwright/test';

const KEY = 'quantum-from-scratch';
const seed = (page, data) => page.addInitScript(([k, d]) => {
  if (!sessionStorage.getItem('seeded')) {
    localStorage.setItem(k, JSON.stringify(d));
    sessionStorage.setItem('seeded', '1');
  }
}, [KEY, data]);
const noSidewaysScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

for (const vp of [{ width: 1440, height: 900 }, { width: 360, height: 740 }]) {
  test.describe(`Stages, glossary and sketches at ${vp.width}`, () => {
    test.use({ viewport: vp });

    test('course page groups phases into stages with an optional electives stage', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true });
      await page.goto('#/course');
      await page.waitForSelector('.stage-path .stage-step');
      await expect(page.locator('.stage-path .stage-step')).toHaveCount(8);
      await expect(page.locator('.stage-path .stage-step.optional')).toHaveCount(1);
      await expect(page.locator('.course-stage')).toHaveCount(8);
      await expect(page.locator('.course-stage .stage-title').first()).toHaveText('Orientation');
      // The optional phase is listed but has no phase test and is not in the totals
      await expect(page.locator('#view-page')).toContainText('193');
      expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(0);
    });

    test('home groups the phase cards by stage and marks the optional phase', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true });
      await page.goto('#/');
      await page.waitForSelector('.stage-head');
      await expect(page.locator('.stage-head')).toHaveCount(8);
      await expect(page.locator('.phase-card-elective')).toHaveCount(1);
      await expect(page.locator('.phase-card-elective')).toContainText('Optional');
      expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(0);
    });

    test('glossary lists terms, filters them, and links to lessons that exist', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true });
      await page.goto('#/glossary');
      await page.waitForSelector('.glossary-item');
      const total = await page.locator('.glossary-item').count();
      expect(total).toBeGreaterThanOrEqual(40);
      await page.locator('#glossary-search').fill('entangle');
      const shown = await page.locator('.glossary-item:visible').count();
      expect(shown).toBeGreaterThan(0);
      expect(shown).toBeLessThan(total);
      const hrefs = await page.locator('.glossary-item a[href^="#/learn/"]').evaluateAll(as => [...new Set(as.map(a => a.getAttribute('href')))]);
      expect(hrefs.length).toBeGreaterThan(20);
      const missing = await page.evaluate(async (list) => {
        const out = [];
        for (const h of list) {
          const r = await fetch(`lessons/${h.replace('#/learn/', '')}.json`);
          if (!r.ok) out.push(h);
        }
        return out;
      }, hrefs);
      expect(missing).toEqual([]);
      expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(0);
    });

    test('Beginner lessons in every phase show a hand-drawn sketch with alt text; Advanced does not', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      const sample = ['p00-l01', 'p00-l07', 'p01-l02', 'p02-l05', 'p03-l09', 'p04-l03', 'p05-l06', 'p06-l08', 'p07-l04',
        'p08-l05', 'p09-l10', 'p10-l03', 'p11-l07', 'p12-l11', 'p13-l08', 'p14-l14', 'p15-l06', 'p16-l09'];
      for (const id of sample) {
        await page.goto(`#/learn/${id}`);
        await page.waitForSelector(`.lesson-body .sketch svg`);
        await expect(page.locator('.lesson-body .sketch')).toHaveCount(1);
        const label = await page.locator('.lesson-body .sketch').getAttribute('aria-label');
        expect((label || '').length).toBeGreaterThan(20);
        expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(0);
      }
      await page.locator('.depth-switcher [data-mode="advanced"]').click();
      await expect(page.locator('.depth-switcher [data-mode="advanced"]')).toHaveClass(/active/);
      await expect(page.locator('.lesson-body .sketch')).toHaveCount(0);
    });

    test('the home page has Qubie, the myth strip and mode faces', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true });
      await page.goto('#/');
      const say = page.locator('.hero-qubie-say');
      await expect(say).not.toBeEmpty();
      const first = await say.textContent();
      await page.locator('.hero-qubie-btn').click();
      await expect(say).not.toHaveText(first);
      await expect(page.locator('#myth-strip .myth-card svg')).toHaveCount(3);
      await expect(page.locator('.depth-card .depth-face svg')).toHaveCount(2);
      expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(0);
    });

    test('the cast page shows every character card with a working lesson link and image', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true });
      await page.goto('#/');
      await expect(page.locator('#cast-teaser .cast-card svg')).toHaveCount(4);
      expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(0);
      await page.goto('#/cast');
      await page.waitForSelector('.cast-grid .cast-card');
      const n = await page.locator('.cast-grid .cast-card').count();
      expect(n).toBeGreaterThanOrEqual(14);
      const bad = await page.evaluate(async () => {
        const out = [];
        for (const a of document.querySelectorAll('.cast-links a')) {
          const h = a.getAttribute('href');
          const url = h.startsWith('#/learn/') ? `lessons/${h.split('/').pop()}.json` : h;
          const r = await fetch(url);
          if (!r.ok) out.push(h);
        }
        return out;
      });
      expect(bad).toEqual([]);
      expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(0);
    });

    test('an optional lesson opens, has both quizzes, and does not count toward the course', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      await page.goto('#/learn/p16-l01');
      await page.waitForSelector('.lesson-quiz-container .quiz-question');
      await expect(page.locator('.lesson-quiz-container .quiz-question')).toHaveCount(4);
      await page.goto('#/');
      await expect(page.locator('#view-home')).toContainText('0 of 193');
    });
  });
}
