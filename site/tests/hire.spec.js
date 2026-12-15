import { test, expect } from '@playwright/test';

// The form posts to Web3Forms. Every test answers that request itself, so
// nothing is ever sent for real.
const KEY = 'quantum-from-scratch';
const seen = (page) => page.addInitScript(([k]) => { localStorage.setItem(k, JSON.stringify({ hasSeenOnboarding: true })); window.__hireMinFillMs = 0; }, [KEY]);

async function mockSend(page, reply = { success: 'true' }, status = 200) {
  const sent = [];
  await page.route('https://api.web3forms.com/**', async (route) => {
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
  await page.check('#hire-human');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-ok')).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ about: 'Add a company', email: 'ada@example.com', company: 'Acme Quantum', link: 'https://example.com/careers', replyto: 'ada@example.com' });
  expect(sent[0].subject).toBe('[Quantum jobs] Add a company: Acme Quantum');
  await expect(page.locator('#hire-email')).toHaveValue('');
  const events = await page.evaluate(() => window.__qfsEvents || []);
  expect(events).toContainEqual(['Hire form sent', { kind: 'company' }]);
  expect(JSON.stringify(events)).not.toMatch(/ada@|Acme|ion traps/);
});

test('a bad email, a bad link or an empty message sends nothing', async ({ page }) => {
  await seen(page);
  const sent = await mockSend(page);
  await page.goto('#/hire');
  await page.check('#hire-human');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-err')).toHaveText(/email address/);
  await page.fill('#hire-email', 'ada@example.com');
  await page.fill('#hire-link', 'not a link');
  await page.check('#hire-human');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-err')).toHaveText(/https/);
  await page.fill('#hire-link', '');
  await page.check('#hire-human');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-err')).toHaveText(/line or two/);
  expect(sent).toHaveLength(0);
});

test('when sending fails the reader keeps their text and is shown no email address', async ({ page }) => {
  await seen(page);
  await mockSend(page, { success: 'false', message: 'nope' }, 500);
  await page.goto('#/hire/sponsor');
  await page.fill('#hire-email', 'ada@example.com');
  await page.fill('#hire-message', 'Please pin our senior role for a month.');
  await page.check('#hire-human');
  await page.getByTestId('hire-send').click();
  await expect(page.locator('#hire-err')).toHaveText(/did not go through/);
  await expect(page.locator('#hire-fallback')).toHaveAttribute('href', /github\.com\/andreolf\/quantum-from-scratch\/issues\/new/);
  expect(await page.locator('main').innerHTML()).not.toMatch(/mailto:|swissintech/);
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
  await page.check('#hire-human');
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

test('when the service never answers, the form gives up and keeps the text', async ({ page }) => {
  await seen(page);
  await page.addInitScript(() => { window.__hireTimeoutMs = 800; });
  await page.route('https://api.web3forms.com/**', () => { /* never answered */ });
  await page.goto('#/hire');
  await page.fill('#hire-email', 'ada@example.com');
  await page.fill('#hire-message', 'Six roles open at our ion trap company.');
  await page.check('#hire-human');
  await page.getByTestId('hire-send').click();
  await expect(page.getByTestId('hire-send')).toHaveText('Sending…');
  await expect(page.locator('#hire-fallback')).toBeVisible();
  await expect(page.getByTestId('hire-send')).toHaveText('Send privately by email');
  await expect(page.getByTestId('hire-send')).toBeEnabled();
  await expect(page.locator('#hire-message')).toHaveValue('Six roles open at our ion trap company.');
});

test('text already typed into the static form survives the app taking the page over', async ({ page }) => {
  await seen(page);
  await page.goto('#/jobs');
  await page.waitForSelector('#jobs-q');
  // Stand in for the static page's form, with text in it, then let the app draw its own.
  await page.evaluate(() => {
    const f = document.createElement('div');
    f.innerHTML = '<input id="hire-email" value="early@example.com"><textarea id="hire-message">Typed before the app was ready.</textarea>';
    document.querySelector('main').appendChild(f);
    location.hash = '#/hire/company';
  });
  await page.waitForSelector('.hire-page h1[tabindex]');
  await expect(page.locator('.hire-form #hire-email')).toHaveValue('early@example.com');
  await expect(page.locator('.hire-form #hire-message')).toHaveValue('Typed before the app was ready.');
});

test('a job or company can be opened as a public GitHub issue, without the email address', async ({ page }) => {
  await seen(page);
  const sent = await mockSend(page);
  await page.addInitScript(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
  await page.goto('#/hire/company');
  await expect(page.getByTestId('hire-issue')).toBeVisible();
  await page.getByTestId('hire-issue').click();
  await expect(page.locator('#hire-err')).toHaveText(/company name/);
  await page.fill('#hire-email', 'ada@example.com');
  await page.fill('#hire-company', 'Acme Quantum');
  await page.fill('#hire-link', 'https://example.com/careers');
  await page.fill('#hire-message', 'We build ion traps.');
  await page.getByTestId('hire-issue').click();
  await expect(page.locator('#hire-ok')).toHaveText(/GitHub opened/);
  const [url] = await page.evaluate(() => window.__opened);
  const u = new URL(url);
  expect(u.origin + u.pathname).toBe('https://github.com/andreolf/quantum-from-scratch/issues/new');
  expect(Object.fromEntries(u.searchParams)).toEqual({ template: 'add-company.yml', title: '[Jobs] Add a company: Acme Quantum', company: 'Acme Quantum', link: 'https://example.com/careers', details: 'We build ion traps.' });
  expect(url).not.toContain('ada');
  expect(sent).toHaveLength(0);
  expect(await page.evaluate(() => window.__qfsEvents)).toContainEqual(['Hire issue opened', { kind: 'company' }]);
  // Sponsoring and other messages stay private: no issue button there.
  await page.locator('.hire-seg [data-kind="sponsor"]').click();
  await expect(page.getByTestId('hire-issue')).toBeHidden();
  await expect(page.getByTestId('hire-send')).toHaveText('Send message');
});

test('the email form needs the "I am not a robot" box, and refuses a send that comes too fast', async ({ page }) => {
  await page.addInitScript(([k]) => { localStorage.setItem(k, JSON.stringify({ hasSeenOnboarding: true })); window.__hireMinFillMs = 1500; }, [KEY]);
  const sent = await mockSend(page);
  await page.goto('#/hire/other');
  await expect(page.locator('#hire-human-row')).toBeVisible();
  await page.fill('#hire-email', 'ada@example.com');
  await page.fill('#hire-message', 'A question about using the course in a team.');
  await page.locator('[data-testid="hire-send"]').click();
  await expect(page.locator('#hire-err')).toHaveText(/not a robot/);
  await page.check('#hire-human');
  await page.locator('[data-testid="hire-send"]').click();
  await expect(page.locator('#hire-err')).toHaveText(/That was quick/);
  expect(sent).toHaveLength(0);
  await page.waitForTimeout(1600);
  await page.locator('[data-testid="hire-send"]').click();
  await expect(page.locator('#hire-ok')).toBeVisible();
  expect(sent).toHaveLength(1);
  await expect(page.locator('#hire-human')).not.toBeChecked();
});

test('the static form has no box to tick until the app runs', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(new URL('hire/', test.info().project.use.baseURL).href);
  await expect(p.locator('#hire-human-row')).toBeHidden();
  await ctx.close();
});

test('the inbox address is not written anywhere in the built site', async ({ page }) => {
  const base = test.info().project.use.baseURL;
  const html = await (await page.request.get(new URL('hire/', base).href)).text();
  expect(html).not.toMatch(/swissintech|mailto:/);
  const scripts = [...html.matchAll(/assets\/[\w.-]+\.js/g)].map((m) => m[0]);
  await seen(page);
  await page.goto('#/hire');
  await expect(page.locator('#hire-human-row')).toBeVisible();
  const loaded = await page.evaluate(() => performance.getEntriesByType('resource').map((r) => r.name).filter((n) => n.endsWith('.js')));
  for (const u of new Set([...scripts.map((s) => new URL(s, base).href), ...loaded])) {
    expect(await (await page.request.get(u)).text(), u).not.toContain('@swissintech');
  }
  expect(await page.locator('main').innerHTML()).not.toMatch(/mailto:|swissintech/);
});
