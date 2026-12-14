import { test, expect } from '@playwright/test';

// The form posts to FormSubmit. Every test answers that request itself, so
// nothing is ever sent for real.
const KEY = 'quantum-from-scratch';
const seen = (page) => page.addInitScript(([k]) => localStorage.setItem(k, JSON.stringify({ hasSeenOnboarding: true })), [KEY]);

async function mockSend(page, reply = { success: 'true' }, status = 200) {
  const sent = [];
  await page.route('https://formsubmit.co/**', async (route) => {
    sent.push(route.request().postDataJSON());
    await route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(reply) });
  });
  return sent;
}

test('the jobs board links to the page, which shows the four options and no welcome popup', async ({ page }) => {
  await page.goto('#/jobs');
  await page.getByTestId('jobs-hire').getByRole('link', { name: 'sponsor a role' }).click();
  await expect(page.locator('.hire-page h1')).toHaveText(/Add a job, add a company or sponsor a role/);
  await expect(page.locator('.hire-kind')).toHaveCount(4);
  await expect(page.locator('.hire-seg [data-kind="sponsor"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.onboarding-overlay, .onboarding')).toHaveCount(0);
});

test('a filled form is sent once, with the chosen kind, and logs only the kind', async ({ page }) => {
  await seen(page);
  const sent = await mockSend(page);
  await page.goto('#/hire');
  await page.locator('.hire-seg [data-kind="company"]').click();
  await page.fill('#hire-email', 'ada@example.com');
  await page.fill('#hire-company', 'Acme Quantum');
  await page.fill('#hire-link', 'https://example.com/careers');
  await page.fill('#hire-message', 'We build ion traps and have six roles open.');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-ok')).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ about: 'Add a company', email: 'ada@example.com', company: 'Acme Quantum', link: 'https://example.com/careers', _replyto: 'ada@example.com' });
  expect(sent[0]._subject).toBe('[Quantum jobs] Add a company: Acme Quantum');
  await expect(page.locator('#hire-email')).toHaveValue('');
  const events = await page.evaluate(() => window.__qfsEvents || []);
  expect(events).toContainEqual(['Hire form sent', { kind: 'company' }]);
  expect(JSON.stringify(events)).not.toMatch(/ada@|Acme|ion traps/);
});

test('a bad email, a bad link or an empty message sends nothing', async ({ page }) => {
  await seen(page);
  const sent = await mockSend(page);
  await page.goto('#/hire');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-err')).toHaveText(/email address/);
  await page.fill('#hire-email', 'ada@example.com');
  await page.fill('#hire-link', 'not a link');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-err')).toHaveText(/https/);
  await page.fill('#hire-link', '');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-err')).toHaveText(/line or two/);
  expect(sent).toHaveLength(0);
});

test('when sending fails the reader is told to write directly and keeps their text', async ({ page }) => {
  await seen(page);
  await mockSend(page, { success: 'false', message: 'nope' }, 500);
  await page.goto('#/hire/sponsor');
  await page.fill('#hire-email', 'ada@example.com');
  await page.fill('#hire-message', 'Please pin our senior role for a month.');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-err')).toHaveText(/did not go through/);
  await expect(page.locator('#hire-message')).toHaveValue('Please pin our senior role for a month.');
  await expect(page.locator('#hire-ok')).toBeHidden();
});

test('a bot that fills the hidden box gets a thank-you and nothing is sent', async ({ page }) => {
  await seen(page);
  const sent = await mockSend(page);
  await page.goto('#/hire');
  await page.fill('#hire-email', 'bot@example.com');
  await page.fill('#hire-message', 'Buy cheap followers today.');
  await page.locator('#hire-honey').evaluate((el) => { el.value = 'x'; });
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-ok')).toBeVisible();
  expect(sent).toHaveLength(0);
});

test('the static page has the text and the form, and the page fits a phone', async ({ page, browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(new URL('hire/', test.info().project.use.baseURL).href);
  await expect(p.locator('h1')).toHaveText(/Add a job, add a company or sponsor a role/);
  await expect(p.locator('#hire-form')).toHaveCount(1);
  await ctx.close();
  await seen(page);
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('#/hire');
  await page.waitForSelector('#hire-form');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
