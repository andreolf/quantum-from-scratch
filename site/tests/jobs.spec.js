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

  test('every listing opens the company page in a new tab', async ({ page }) => {
    await seed(page);
    await page.goto('./#/jobs');
    const link = page.getByTestId('job-row').first().locator('a.jobs-title');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener');
    expect(await link.getAttribute('href')).toMatch(/^https:\/\//);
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
