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

    test('Phase 0 Beginner lessons show a hand-drawn sketch with alt text; Advanced does not', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      for (let i = 1; i <= 7; i++) {
        await page.goto(`#/learn/p00-l0${i}`);
        await page.waitForSelector('.lesson-body .sketch svg');
        await expect(page.locator('.lesson-body .sketch')).toHaveCount(1);
        const label = await page.locator('.lesson-body .sketch').getAttribute('aria-label');
        expect((label || '').length).toBeGreaterThan(20);
        expect(await noSidewaysScroll(page)).toBeLessThanOrEqual(0);
      }
      await page.locator('.depth-switcher [data-mode="advanced"]').click();
      await expect(page.locator('.depth-switcher [data-mode="advanced"]')).toHaveClass(/active/);
      await expect(page.locator('.lesson-body .sketch')).toHaveCount(0);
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
