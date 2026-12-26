import { test, expect } from '@playwright/test';

// The shipped list is empty, so these tests sponsor a real role for the page they open.
async function sponsorOne(page, pick) {
  const jobs = (await (await page.request.get('jobs.json')).json()).jobs;
  const job = pick(jobs);
  await page.addInitScript((id) => {
    window.__qfsSponsored = [{ id, until: '2099-01-01' }];
    localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true }));
  }, job.id);
  return job;
}

test('with no sponsor, no role is labelled', async ({ page }) => {
  await page.goto('?analytics=off#/jobs');
  await expect(page.getByTestId('job-row').first()).toBeVisible();
  await expect(page.locator('.jobs-sponsored')).toHaveCount(0);
});

test('a sponsored role is first in the full list and in its category, with a label', async ({ page }) => {
  // Take a role from far down the list so that being first is the pin's doing.
  const job = await sponsorOne(page, (jobs) => jobs[jobs.length - 5]);
  await page.goto('?analytics=off#/jobs');
  const first = page.getByTestId('job-row').first();
  await expect(first.locator('.jobs-title')).toHaveText(job.title);
  await expect(first.locator('.jobs-sponsored')).toHaveText('Sponsored');
  await expect(page.locator('.jobs-sponsored')).toHaveCount(1);

  await page.goto(`?analytics=off#/jobs/${job.path}`);
  await expect(page.getByTestId('job-row').first().locator('.jobs-sponsored')).toHaveText('Sponsored');
});

test('a sponsored role does not appear in a category it is not in', async ({ page }) => {
  const job = await sponsorOne(page, (jobs) => jobs.find((j) => j.path === 'hardware'));
  await page.goto('?analytics=off#/jobs/software');
  await expect(page.getByTestId('job-row').first()).toBeVisible();
  await expect(page.locator('.jobs-sponsored')).toHaveCount(0);
  expect(job.path).toBe('hardware');
});

test('the role page says it is sponsored and the apply click records it', async ({ page }) => {
  const job = await sponsorOne(page, (jobs) => jobs[3]);
  await page.goto(`?analytics=off#/jobs/j/${job.id}`);
  await expect(page.getByTestId('job-sponsored')).toHaveText('Sponsored');
  await page.evaluate(() => document.querySelector('.job-apply').addEventListener('click', (e) => e.preventDefault()));
  await page.locator('.job-apply').first().click();
  const sent = await page.evaluate(() => window.__qfsEvents.filter((e) => e[0] === 'Job apply clicked').map((e) => e[1]));
  expect(sent[0].sponsored).toBe(true);
});
