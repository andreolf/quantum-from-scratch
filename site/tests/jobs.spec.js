import { test, expect } from '@playwright/test';

const seed = (page) => page.addInitScript(() => localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true, mode: 'beginner' })));

test.describe('Quantum jobs board', () => {
  test('lists roles and filters by kind, company and search', async ({ page }) => {
    await seed(page);
    await page.goto('./#/jobs');
    await expect(page.getByRole('heading', { level: 1, name: 'Quantum jobs' })).toBeVisible();
    const rows = page.getByTestId('job-row');
    await expect(rows).toHaveCount(60);
    const total = Number((await page.locator('#jobs-count').textContent()).match(/\d+/)[0]);
    expect(total).toBeGreaterThan(60);

    await page.locator('.jobs-chip[data-path="software"]').click();
    await expect(page).toHaveURL(/#\/jobs\/software$/);
    const software = Number((await page.locator('#jobs-count').textContent()).match(/\d+/)[0]);
    expect(software).toBeGreaterThan(0);
    expect(software).toBeLessThan(total);
    for (const tag of await page.locator('.jobs-tag').allTextContents()) expect(tag).toBe('Software');

    await page.locator('.jobs-chip[data-path="all"]').click();
    await page.locator('#jobs-q').fill('zzzz-no-such-role');
    await expect(page.locator('.jobs-empty')).toBeVisible();
    await page.locator('#jobs-q').fill('');
    await page.locator('#jobs-company').selectOption({ index: 1 });
    const company = await page.locator('#jobs-company').inputValue();
    await expect(rows.first().locator('.jobs-meta strong')).toHaveText(company);
  });

  test('a listing opens its own page here, which sends applications to the company', async ({ page }) => {
    await seed(page);
    await page.goto('./#/jobs');
    const link = page.getByTestId('job-row').first().locator('a.jobs-title');
    const title = (await link.textContent()).trim();
    expect(await link.getAttribute('href')).toMatch(/^#\/jobs\/j\/[a-z0-9-]+$/);
    await link.click();
    await expect(page.locator('.job-page h1')).toHaveText(title);
    const apply = page.getByTestId('job-apply').first();
    await expect(apply).toHaveAttribute('href', /^https:\/\//);
    await expect(apply).toHaveAttribute('target', '_blank');
    await expect(apply).toHaveAttribute('rel', 'noopener');
    await expect(page.getByRole('heading', { level: 2, name: 'Why this is a quantum job' })).toBeVisible();
    expect((await page.getByTestId('job-text').textContent()).length).toBeGreaterThan(200);
    // Nothing from the company's markup survives except plain text tags and checked links.
    expect(await page.getByTestId('job-text').locator('script, style, img, iframe, [style], [class], [onclick]').count()).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });

  test('country, level and quantum-knowledge filters narrow the list and can be cleared', async ({ page }) => {
    await seed(page);
    await page.goto('./#/jobs');
    await expect(page.getByTestId('job-row').first()).toBeVisible();
    const count = async () => Number((await page.locator('#jobs-count').textContent()).replace(/\D/g, ''));
    const all = await count();
    await expect(page.locator('#jobs-clear')).toBeHidden();
    await page.selectOption('#jobs-country', 'United Kingdom');
    const uk = await count();
    expect(uk).toBeGreaterThan(0); expect(uk).toBeLessThan(all);
    await expect(page.getByTestId('job-row').first().locator('.jobs-meta')).toContainText(/UK|United Kingdom|England/);
    await page.selectOption('#jobs-level', 'senior');
    const senior = await count();
    expect(senior).toBeLessThanOrEqual(uk);
    await page.selectOption('#jobs-quantum', 'core');
    expect(await count()).toBeLessThanOrEqual(senior);
    await page.locator('#jobs-clear').click();
    expect(await count()).toBe(all);
    await expect(page.locator('#jobs-country')).toHaveValue('');
  });

  test('the static page of a job has the listing and job structured data without scripts', async ({ request }) => {
    const data = await (await request.get('./jobs.json')).json();
    const job = data.jobs.find((j) => j.countries && j.date);
    const res = await request.get(`./jobs/j/${job.id}/`);
    expect(res.ok()).toBeTruthy();
    const html = await res.text();
    expect(html).toContain('"@type":"JobPosting"');
    expect(html).toContain('Why this is a quantum job');
    expect(html).toContain('data-testid="job-text"');
    expect(html).toMatch(new RegExp(`<link rel="canonical" href="https://quantumfromscratch.com/jobs/j/${job.id}/"`));
  });

  test('a role that has closed gets a plain message and a way back', async ({ page }) => {
    await seed(page);
    await page.goto('./#/jobs/j/no-such-role-123');
    await expect(page.getByRole('heading', { level: 1, name: 'This role is no longer listed' })).toBeVisible();
    await page.getByRole('link', { name: 'See all open roles' }).click();
    await expect(page.getByTestId('job-row').first()).toBeVisible();
  });

  test('the dropdown arrows have room and the filter row lines up', async ({ page }) => {
    await seed(page);
    await page.goto('./#/jobs');
    await expect(page.getByTestId('job-row').first()).toBeVisible();
    const m = await page.evaluate(() => {
      const sel = getComputedStyle(document.querySelector('#jobs-company'));
      const box = document.querySelector('#jobs-remote').getBoundingClientRect();
      const label = document.querySelector('.jobs-check span').getBoundingClientRect();
      return { padRight: parseFloat(sel.paddingRight), appearance: sel.appearance, centreGap: Math.abs((box.top + box.height / 2) - (label.top + label.height / 2)) };
    });
    expect(m.appearance).toBe('none');
    expect(m.padRight).toBeGreaterThanOrEqual(36);
    expect(m.centreGap).toBeLessThan(2);
  });

  test('the career page links each path to its open roles', async ({ page }) => {
    await seed(page);
    await page.goto('./#/engineer');
    const btn = page.locator('#role-hardware .eng-jobs');
    await expect(btn).toHaveText(/See \d+ open roles?/);
    await btn.click();
    await expect(page).toHaveURL(/#\/jobs\/hardware$/);
    await expect(page.locator('.jobs-chip[data-path="hardware"]')).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('Welcome popup', () => {
  test('a first-time visitor can use the jobs board and career page without it', async ({ page }) => {
    await page.goto('./#/jobs');
    await expect(page.getByTestId('job-row').first()).toBeVisible();
    await expect(page.locator('.onboarding-overlay')).toHaveCount(0);
    await page.locator('.jobs-chip[data-path="software"]').click();
    await expect(page).toHaveURL(/#\/jobs\/software$/);
    await expect(page.locator('.onboarding-overlay')).toHaveCount(0);

    await page.goto('./#/engineer');
    await expect(page.getByTestId('eng-role').first()).toBeVisible();
    await expect(page.locator('.onboarding-overlay')).toHaveCount(0);
  });

  test('it appears once they move on to the course, and only once', async ({ page }) => {
    await page.goto('./#/engineer');
    await expect(page.getByTestId('eng-role').first()).toBeVisible();
    await page.locator('.eng-core a[href="#/course"]').click();
    await expect(page.locator('.onboarding-overlay')).toHaveCount(1);
    await expect(page.locator('.onboarding-overlay')).toBeVisible();
  });

  test('it still appears straight away on the home page and on a lesson', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('.onboarding-overlay')).toBeVisible();
    const lesson = await page.context().newPage();
    await lesson.goto('./#/learn/p00-l01');
    await expect(lesson.locator('.onboarding-overlay')).toBeVisible();
  });
});
