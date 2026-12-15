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

test('the jobs board logs filter use and apply clicks, never the search text', async ({ page }) => {
  await page.addInitScript(([k]) => localStorage.setItem(k, JSON.stringify({ hasSeenOnboarding: true })), [KEY]);
  await page.goto('#/jobs');
  await page.waitForSelector('#jobs-quantum');
  await page.locator('.jobs-chip[data-path="software"]').click();
  await page.selectOption('#jobs-quantum', 'core');
  await page.fill('#jobs-q', 'engineer');
  await page.locator('a[href*="/jobs/j/"]').first().click();
  const apply = page.locator('[data-testid="job-apply"]').first();
  await apply.waitFor();
  // Log the click without opening the company's site.
  await apply.evaluate((a) => { a.addEventListener('click', (e) => e.preventDefault()); a.click(); });

  const events = await page.evaluate(() => window.__qfsEvents || []);
  expect(events).toContainEqual(['Jobs filtered', { filter: 'kind', value: 'software' }]);
  expect(events).toContainEqual(['Jobs filtered', { filter: 'quantum', value: 'core' }]);
  expect(events.filter(([n, p]) => n === 'Jobs filtered' && p.filter === 'search')).toEqual([['Jobs filtered', { filter: 'search' }]]);
  const applied = events.filter(([n]) => n === 'Job apply clicked');
  expect(applied).toHaveLength(1);
  expect(Object.keys(applied[0][1]).sort()).toEqual(['company', 'job', 'level', 'path', 'quantum']);
  expect(applied[0][1].path).toBe('software');
  expect(JSON.stringify(events)).not.toContain('engineer');
  for (const [, props] of events) for (const v of Object.values(props)) expect(String(v)).toMatch(/^[a-z0-9-]{0,80}$/);
});

test('the jobs board points to the course and a click on it is counted', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true })));
  await page.goto('?analytics=off#/jobs');
  const box = page.getByTestId('jobs-course');
  await expect(box).toBeVisible();
  await box.getByRole('link', { name: 'Start lesson 1' }).click();
  await expect(page).toHaveURL(/#\/learn\/p00-l01$/);
  const ev = await page.evaluate(() => (window.__qfsEvents || []).filter((e) => e[0] === 'Jobs course link clicked'));
  expect(ev).toEqual([['Jobs course link clicked', { to: 'lesson', from: 'list' }]]);
});

test('the static jobs page has the course box too', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(new URL('jobs/', test.info().project.use.baseURL).href);
  await expect(p.getByTestId('jobs-course').getByRole('link', { name: 'Start lesson 1' })).toBeVisible();
  await ctx.close();
});
