import { test, expect } from '@playwright/test';

// Anonymous events queue on window.__qfsEvents until analytics loads (it never
// does in this build), so the queue shows exactly what would be sent.
const KEY = 'quantum-from-scratch';

test('passing a Beginner quiz and switching mode log anonymous events', async ({ page }) => {
  await page.addInitScript(([k]) => {
    if (!sessionStorage.getItem('seeded')) {
      localStorage.setItem(k, JSON.stringify({ hasSeenOnboarding: true, mode: 'beginner' }));
      sessionStorage.setItem('seeded', '1');
    }
  }, [KEY]);
  await page.goto('#/learn/p00-l02');
  await page.waitForSelector('.quiz input[type=radio]');
  const lesson = await page.evaluate(() => fetch('lessons/p00-l02.json').then(r => r.json()));
  // Answer every question correctly by matching the option text.
  for (let i = 0; i < lesson.beginnerQuiz.length; i++) {
    const q = lesson.beginnerQuiz[i];
    await page.locator('.quiz label, .quiz .quiz-option').filter({ hasText: q.options[q.correct] }).first().click();
  }
  await page.getByRole('button', { name: /submit/i }).click();
  await page.waitForSelector('.quiz-result');
  await page.locator('.depth-switcher [data-mode="advanced"]').click();
  await expect(page.locator('.depth-switcher [data-mode="advanced"]')).toHaveClass(/active/);

  const events = await page.evaluate(() => window.__qfsEvents || []);
  expect(events).toContainEqual(['Quiz passed', { lesson: 'p00-l02', mode: 'beginner' }]);
  expect(events).toContainEqual(['Mode chosen', { mode: 'advanced', where: 'lesson' }]);
  // Nothing personal: only short ids and labels.
  for (const [, props] of events) for (const v of Object.values(props)) expect(String(v)).toMatch(/^[a-z0-9-]{1,20}$/);
});

test('PostHog stays off outside the real site: no requests, no cookies', async ({ page, context }) => {
  const hits = [];
  page.on('request', (r) => { if (/posthog/i.test(new URL(r.url()).hostname)) hits.push(r.url()); });
  await page.goto('#/learn/p00-l01');
  await page.waitForSelector('article.lesson');
  await page.waitForTimeout(500);
  expect(hits).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});

test('?analytics=off stops this browser being counted, ?analytics=on undoes it', async ({ page }) => {
  await page.goto('/?analytics=off#/');
  await expect(page.locator('.analytics-notice')).toHaveText(/no longer counted/);
  expect(await page.evaluate(() => localStorage.getItem('qfs-analytics-off'))).toBe('1');
  expect(page.url()).not.toContain('analytics=');
  await page.goto('/?analytics=on#/');
  await expect(page.locator('.analytics-notice')).toHaveText(/counted again/);
  expect(await page.evaluate(() => localStorage.getItem('qfs-analytics-off'))).toBeNull();
});
