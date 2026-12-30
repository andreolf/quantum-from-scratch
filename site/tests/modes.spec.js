import { test, expect } from '@playwright/test';

const KEY = 'quantum-from-scratch';
const seed = (data) => ({ page }) => page.addInitScript(([k, d]) => {
  if (!sessionStorage.getItem('seeded')) {
    localStorage.setItem(k, JSON.stringify(d));
    sessionStorage.setItem('seeded', '1');
  }
}, [KEY, data]);
const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || '{}'), KEY);

const progress = {
  hasSeenOnboarding: true,
  completedLessons: { 'p00-l01': { completedAt: 1, points: 10 }, 'p00-l02': { completedAt: 2, points: 10 } },
  quizScores: { 'p00-l01': { score: 5, maxScore: 5 } },
  totalPoints: 20,
  certificates: []
};

test.describe('Saved depth migration', () => {
  for (const [old, mode, open] of [['like5', 'beginner', false], ['standard', 'advanced', false], ['deeper', 'advanced', true]]) {
    test(`${old} becomes ${mode} and keeps progress`, async ({ page }) => {
      await seed({ ...progress, depthLevel: old })({ page });
      await page.goto('#/learn/p01-l06');
      await page.waitForSelector('.lesson-body', { state: 'visible' });
      await expect(page.locator(`.depth-switcher button[data-mode="${mode}"]`)).toHaveClass(/active/);
      const data = await saved(page);
      expect(data.mode).toBe(mode);
      expect(data.depthLevel).toBeUndefined();
      expect(Object.keys(data.completedLessons)).toEqual(['p00-l01', 'p00-l02']);
      expect(data.totalPoints).toBe(20);
      expect(data.quizScores['p00-l01'].score).toBe(5);
      if (mode === 'advanced') {
        const box = page.locator('.lesson-body details.go-deeper');
        await expect(box).toHaveCount(1);
        expect(await box.evaluate(el => el.open)).toBe(open);
      } else {
        await expect(page.locator('.lesson-body details.go-deeper')).toHaveCount(0);
      }
    });
  }
});

for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test.describe(`Beginner / Advanced switch at ${vp.width}`, () => {
    test.use({ viewport: vp });

    test('switch shows two modes, swaps text, keeps quiz, and Go deeper opens', async ({ page }) => {
      await seed({ hasSeenOnboarding: true, mode: 'advanced' })({ page });
      await page.goto('#/learn/p01-l06');
      await page.waitForSelector('.lesson-body', { state: 'visible' });
      const buttons = page.locator('.depth-switcher button');
      await expect(buttons).toHaveText(['Beginner', 'Advanced']);
      await expect(page.locator('.depth-switcher button[data-mode="advanced"]')).toHaveAttribute('aria-pressed', 'true');

      // Advanced: Standard text plus a closed Go deeper box
      await expect(page.locator('.lesson-body')).toContainText('Cartesian form');
      const box = page.locator('details.go-deeper');
      await expect(box).toHaveCount(1);
      await expect(box.locator('.go-deeper-body')).toBeHidden();
      await box.locator('summary').click();
      await expect(box.locator('.go-deeper-body')).toBeVisible();
      await expect(box).toContainText('atan2');
      // The toggle event that saves this fires just after the box opens
      await expect.poll(async () => (await saved(page)).openDeeper).toBe(true);

      // Content stays off the edges and nothing scrolls sideways
      const geo = await page.evaluate(() => {
        const r = document.querySelector('.lesson-body').getBoundingClientRect();
        return { left: r.left, right: window.innerWidth - r.right, overflow: document.documentElement.scrollWidth - window.innerWidth };
      });
      expect(geo.left).toBeGreaterThanOrEqual(12);
      expect(geo.right).toBeGreaterThanOrEqual(12);
      expect(geo.overflow).toBeLessThanOrEqual(0);

      // Beginner: like5 text, no box, and its own plain-words quiz with no
      // folded gate and no formulas.
      const quizLines = async (sel) => (await page.locator(sel).innerText()).split('\n').map(s => s.trim()).filter(Boolean).sort();
      const quizBefore = await quizLines('.lesson-quiz-container .quiz');
      await page.locator('.depth-switcher button[data-mode="beginner"]').click();
      await expect(page.locator('.depth-switcher button[data-mode="beginner"]')).toHaveClass(/active/);
      await expect(page.locator('.lesson-body')).toContainText('treasure');
      await expect(page.locator('details.go-deeper')).toHaveCount(0);
      await expect(page.locator('.beginner-quiz-gate')).toHaveCount(0);
      await expect(page.locator('.lesson-quiz-container .quiz-question')).toHaveCount(4);
      await expect(page.locator('.lesson-quiz-container .katex')).toHaveCount(0);
      expect(await quizLines('.lesson-quiz-container .quiz')).not.toEqual(quizBefore);
      expect((await saved(page)).mode).toBe('beginner');

      // Reload keeps the choice
      await page.reload();
      await page.waitForSelector('.lesson-body', { state: 'visible' });
      await expect(page.locator('.depth-switcher button[data-mode="beginner"]')).toHaveClass(/active/);
    });

    test('Go deeper TOC entry opens the box (desktop rail)', async ({ page }) => {
      test.skip(vp.width < 1200, 'rail is desktop only');
      await seed({ hasSeenOnboarding: true, mode: 'advanced' })({ page });
      await page.goto('#/learn/p01-l06');
      await page.waitForSelector('.lesson-rail .lesson-toc a');
      const link = page.locator('.lesson-toc a[data-toc-id="go-deeper"]');
      await expect(link).toHaveCount(1);
      await link.click();
      await expect(page.locator('details.go-deeper .go-deeper-body')).toBeVisible();
      // Folded headings are not listed separately
      const tocTexts = await page.locator('.lesson-toc a').allInnerTexts();
      expect(tocTexts.filter(t => t === 'Try it').length).toBeLessThanOrEqual(1);
    });

    test('home shows two mode cards that set the mode', async ({ page }) => {
      await seed({ hasSeenOnboarding: true })({ page });
      await page.goto('#/');
      await expect(page.locator('.depth-card')).toHaveCount(2);
      await expect(page.locator('#loop-title')).toHaveText('Two ways to read every lesson');
      await page.locator('.depth-card[data-level="advanced"]').click();
      await expect(page).toHaveURL(/#\/learn\/p00-l01/);
      await expect(page.locator('.depth-switcher button[data-mode="advanced"]')).toHaveClass(/active/);
    });
  });
}

test('a first visit opens in Beginner with no popup, and the note can switch mode', async ({ page }) => {
  await page.goto('#/learn/p03-l01');
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
  await expect(page.locator('.depth-switcher button[data-mode="beginner"]')).toHaveClass(/active/);
  const note = page.getByTestId('first-visit');
  await expect(note).toContainText('You are reading in Beginner mode');
  await note.getByRole('button', { name: 'Switch to Advanced' }).click();
  await expect(page.locator('.depth-switcher button[data-mode="advanced"]')).toHaveClass(/active/);
  await expect(page.getByTestId('first-visit')).toHaveCount(0);
});

test('a reader with no saved mode gets Beginner', async ({ page }) => {
  await seed({ hasSeenOnboarding: true })({ page });
  await page.goto('#/learn/p01-l06');
  await page.waitForSelector('.lesson-body', { state: 'visible' });
  await expect(page.locator('.depth-switcher button[data-mode="beginner"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.lesson-body details.go-deeper')).toHaveCount(0);
});
