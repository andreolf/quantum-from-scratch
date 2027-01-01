import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const phase0 = ['p00-l01', 'p00-l02', 'p00-l03', 'p00-l04', 'p00-l05', 'p00-l06', 'p00-l07'];
const SITE = 'https://quantumfromscratch.com/';

// A browser that has finished stage 1 and made its certificate for "Ada Example".
async function withCertificate(page) {
  await page.addInitScript((ids) => {
    if (localStorage.getItem('quantum-from-scratch')) return;
    localStorage.setItem('quantum-from-scratch', JSON.stringify({
      hasSeenOnboarding: true,
      completedLessons: Object.fromEntries(ids.map((id) => [id, { completedAt: 1, points: 10 }])),
      phaseTests: { 'phase-test-0': { answers: {}, score: 10, submitted: true, passed: true } },
    }));
  }, phase0);
  await page.goto('?analytics=off#/certificate/stage/1');
  await page.locator('#learner-name').fill('Ada Example');
  await page.getByRole('button', { name: 'Make certificate' }).click();
  await expect(page.getByTestId('stage-certificate')).toBeVisible();
  return (await page.locator('.cert-code strong').textContent()).trim();
}

test('a stage certificate offers LinkedIn, X, a link and an image', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const code = await withCertificate(page);
  const share = page.getByTestId('cert-share');
  await expect(share.getByRole('heading', { name: 'Share it' })).toBeVisible();

  const linkedin = new URL(await share.locator('[data-share="linkedin"]').getAttribute('href'));
  expect(linkedin.origin + linkedin.pathname).toBe('https://www.linkedin.com/sharing/share-offsite/');
  const shared = new URL(linkedin.searchParams.get('url'));
  expect(shared.origin + shared.pathname).toBe(SITE + 'certified/stage-1/');
  expect(shared.searchParams.get('name')).toBe('Ada Example');
  expect(shared.searchParams.get('code')).toBe(code);
  expect(shared.searchParams.get('utm_source')).toBe('linkedin');
  expect(shared.searchParams.get('utm_medium')).toBe('certificate');

  const profile = new URL(await share.locator('[data-share="linkedin-profile"]').getAttribute('href'));
  expect(profile.pathname).toBe('/profile/add');
  expect(profile.searchParams.get('name')).toBe('Quantum from Scratch: Orientation (stage 1 of 7)');
  expect(profile.searchParams.get('organizationName')).toBe('Quantum from Scratch');
  expect(profile.searchParams.get('certId')).toBe(code);
  expect(profile.searchParams.get('certUrl')).toContain('certified/stage-1/');

  const x = new URL(await share.locator('[data-share="x"]').getAttribute('href'));
  expect(x.searchParams.get('text')).toBe('I earned the Orientation certificate (stage 1 of 7) in Quantum from Scratch, a free quantum computing course.');
  expect(x.searchParams.get('url')).toContain('utm_source=x');
  for (const via of ['linkedin', 'linkedin-profile', 'x']) {
    await expect(share.locator(`[data-share="${via}"]`)).toHaveAttribute('target', '_blank');
    await expect(share.locator(`[data-share="${via}"]`)).toHaveAttribute('rel', 'noopener');
  }

  await share.getByRole('button', { name: 'Copy link' }).click();
  await expect(share.locator('.cert-share-status')).toHaveText('Link copied.');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain(SITE + 'certified/stage-1/?name=Ada+Example&code=' + code);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    share.getByRole('button', { name: 'Download image' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('quantum-from-scratch-stage-1-certificate.png');
  const png = fs.readFileSync(await download.path());
  expect(png.subarray(1, 4).toString()).toBe('PNG');
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
  expect(png.length).toBeGreaterThan(15000);

  const events = await page.evaluate(() => window.__qfsEvents.filter((e) => e[0] === 'Stage certificate shared').map((e) => e[1]));
  expect(events).toEqual([{ stage: '1', via: 'copy' }, { stage: '1', via: 'image' }]);
});

test('the shared link opens a page with the certificate and a way to start', async ({ page }) => {
  const code = await withCertificate(page);
  const fresh = await page.context().browser().newContext();
  const visitor = await fresh.newPage();
  const at = (path) => `${test.info().project.use.baseURL.replace(/\/$/, '')}/${path}`;
  await visitor.goto(at(`certified/stage-1/?name=Ada+Example&code=${code}&utm_source=linkedin&utm_medium=certificate&analytics=off`));
  const card = visitor.getByTestId('certified-card');
  await expect(card.locator('.cert-learner')).toHaveText('Ada Example');
  await expect(card.locator('.cert-title')).toHaveText('Orientation');
  await expect(card.locator('.cert-code strong')).toHaveText(code);
  await expect(visitor.locator('[role="dialog"]')).toHaveCount(0);
  const cta = visitor.getByTestId('certified-cta');
  await expect(cta).toContainText('Want one too?');
  await expect(cta).toContainText('the first takes about 45 minutes');
  const viewed = await visitor.evaluate(() => window.__qfsEvents.filter((e) => e[0] === 'Shared certificate viewed').map((e) => e[1]));
  expect(viewed).toEqual([{ certificate: 'stage 1', valid: true }]);
  await visitor.getByTestId('certified-start').click();
  await expect(visitor).toHaveURL(/#\/learn\/p00-l01$/);
  await expect(visitor.locator('.lesson-body')).toBeVisible();

  // An edited name is refused, and the bare page just describes the certificate.
  await visitor.goto(at(`certified/stage-1/?name=Bob+Example&code=${code}&analytics=off`));
  await expect(visitor.getByTestId('certified-bad')).toBeVisible();
  await expect(visitor.getByTestId('certified-card')).toHaveCount(0);
  await visitor.goto(at('certified/stage-3/?analytics=off'));
  await expect(visitor.getByRole('heading', { name: 'Stage 3 certificate: Qubits and circuits' })).toBeVisible();
  await expect(visitor.getByTestId('certified-bad')).toHaveCount(0);
  await fresh.close();
});

test('each certificate page has its own title, description and preview image', async ({ request }) => {
  for (const [slug, title] of [['stage-1', 'Orientation certificate (stage 1 of 7)'], ['stage-7', 'Capstone certificate (stage 7 of 7)'], ['course', 'Course certificate']]) {
    const html = await (await request.get(`${test.info().project.use.baseURL.replace(/\/$/, '')}/certified/${slug}/`)).text();
    expect(html).toContain(`<title>${title} | Quantum from Scratch</title>`);
    expect(html).toContain(`<meta property="og:image" content="https://quantumfromscratch.com/og/certified-${slug}.png"`);
    expect(html).toContain(`<link rel="canonical" href="https://quantumfromscratch.com/certified/${slug}/"`);
    const image = await request.get(`${test.info().project.use.baseURL.replace(/\/$/, '')}/og/certified-${slug}.png`);
    expect(image.status()).toBe(200);
  }
});
