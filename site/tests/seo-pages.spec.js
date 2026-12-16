import { test, expect } from '@playwright/test';

// Static pages for everything that is not a lesson (scripts/seo/pages/*.mjs):
// readable without JavaScript, and handed over to the app when JavaScript is on.
const BASE = '/quantum-from-scratch/';
const SITE = 'https://quantumfromscratch.com';

const head = async (page, route, title) => {
  await expect(page).toHaveTitle(title);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${route}/`);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE}${route}/`);
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description.length).toBeGreaterThan(50);
  expect(description.length).toBeLessThan(160);
  await expect(page.locator('h1:visible')).toHaveCount(1);
  await expect(page.locator('#hero-title')).toHaveCount(0);
};

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the glossary lists every term, and each term has its own page', async ({ page }) => {
    await page.goto(`${BASE}glossary/`);
    await head(page, '/glossary', /^Quantum computing glossary: \d+ terms in plain words \| Quantum from Scratch$/);
    const content = page.locator('#prerender');
    await expect(content.locator('h1')).toHaveText('Glossary');
    const terms = content.locator(`dt a[href^="${BASE}glossary/"]`);
    expect(await terms.count()).toBeGreaterThanOrEqual(43);
    await expect(content).toContainText('The quantum unit of information.');

    await content.locator(`dt a[href="${BASE}glossary/qubit/"]`).click();
    await expect(page).toHaveURL(new RegExp(`${BASE}glossary/qubit/$`));
    await head(page, '/glossary/qubit', 'What is a qubit? Definition | Quantum from Scratch');
    const term = page.locator('#prerender');
    await expect(term.locator('h1')).toHaveText('Qubit');
    await expect(term).toContainText('Its state is a pair of amplitudes, one for 0 and one for 1.');
    await expect(term.locator(`a[href="${BASE}learn/p03-l01/"]`).first()).toHaveText('The qubit as a unit vector');
    await expect(term.locator('.prerender-crumbs a')).toHaveAttribute('href', `${BASE}glossary/`);
    // Related terms and the neighbours in the alphabet are real links
    await expect(term.locator(`a[href="${BASE}glossary/amplitude/"]`)).toBeVisible();
    await expect(term.locator('a[rel="prev"]')).toHaveAttribute('href', `${BASE}glossary/quantum-key-distribution/`);
    await term.locator('a[rel="next"]').click();
    await expect(page.locator('#prerender h1')).toHaveText('Shor\'s algorithm');
  });

  test('the diagrams page shows every drawing with alt text, a caption and its lesson', async ({ page }) => {
    await page.goto(`${BASE}diagrams/`);
    await head(page, '/diagrams', /^Quantum computing diagrams: \d+ hand-drawn pictures \| Quantum from Scratch$/);
    const content = page.locator('#prerender');
    const images = content.locator('figure.qfs-diagram img');
    expect(await images.count()).toBeGreaterThanOrEqual(100);
    await expect(content.locator('figure.qfs-diagram img[alt=""], figure.qfs-diagram img:not([alt])')).toHaveCount(0);
    const first = content.locator('#diagram-i-quarter-turn');
    await expect(first.locator('h3')).toHaveText('Multiplying by i is a quarter turn');
    await expect(first.locator('img')).toHaveAttribute('src', `${BASE}diagrams/i-quarter-turn.svg`);
    await expect(first.locator('figcaption')).toContainText('Two quarter turns take 1 to -1.');
    await expect(first.locator('figcaption a')).toHaveAttribute('href', `${BASE}learn/p01-l02/`);
    await expect(content.getByRole('heading', { level: 2, name: 'Phase 1: Complex numbers' })).toBeVisible();
    const res = await page.request.get(`${BASE}diagrams/i-quarter-turn.svg`);
    expect(res.ok()).toBeTruthy();
  });

  test('the engineer page has the five roles and no progress meters', async ({ page }) => {
    await page.goto(`${BASE}engineer/`);
    await head(page, '/engineer', 'How to become a quantum engineer: roles and what they ask for | Quantum from Scratch');
    const content = page.locator('#prerender');
    await expect(content.locator('h1')).toHaveText('Become a quantum engineer');
    await expect(content.locator('.eng-role')).toHaveCount(5);
    for (const name of ['Quantum software engineer', 'Quantum hardware engineer', 'Algorithm or error-correction researcher', 'Post-quantum security engineer']) {
      await expect(content.getByRole('heading', { level: 2, name, exact: true })).toBeVisible();
    }
    await expect(content).toContainText('This is a security and software job, not a physics one.');
    await expect(content).toContainText('Phase 16: Applications and frontiers');
    await expect(content.locator('.eng-meter')).toHaveCount(0);
    await expect(content.locator('#role-software .eng-jobs')).toHaveAttribute('href', `${BASE}jobs/software/`);
    await expect(content.locator('#role-software .eng-jobs')).toHaveText(/^See \d+ open roles?$/);
    await expect(content.locator(`.eng-note a[href="${BASE}learn/p15-l05/"]`)).toBeVisible();
  });

  test('the jobs pages list the roles, the companies and the notes', async ({ page }) => {
    await page.goto(`${BASE}jobs/`);
    await head(page, '/jobs', /^Quantum computing jobs: open roles at \d+ companies \| Quantum from Scratch$/);
    const content = page.locator('#prerender');
    await expect(content.locator('h1')).toHaveText('Quantum jobs');
    const total = await content.locator('.jobs-row').count();
    expect(total).toBeGreaterThan(60);
    await expect(content.locator('.jobs-count')).toHaveText(`${total} roles`);
    const firstJob = content.locator('.jobs-row .jobs-title').first();
    await expect(firstJob).toHaveAttribute('href', /\/jobs\/j\/[a-z0-9-]+\/$/);
    await expect(content.locator('.jobs-row .jobs-meta strong').first()).not.toBeEmpty();
    await expect(content.getByRole('heading', { level: 2, name: 'Companies on this list' })).toBeVisible();
    await expect(content.getByRole('heading', { level: 2, name: 'About this list' })).toBeVisible();
    await expect(content.locator('.jobs-about')).toContainText('We are not connected to these companies, take no part in hiring and earn nothing from applications.');
    await expect(content.locator(`.jobs-about a[href="${BASE}engineer/"]`)).toBeVisible();

    await content.locator(`.jobs-chip[href="${BASE}jobs/software/"]`).click();
    await expect(page).toHaveURL(new RegExp(`${BASE}jobs/software/$`));
    await head(page, '/jobs/software', 'Quantum computing jobs: software roles | Quantum from Scratch');
    const software = await page.locator('#prerender .jobs-row').count();
    expect(software).toBeGreaterThan(0);
    expect(software).toBeLessThan(total);
    for (const tag of await page.locator('#prerender .jobs-tag').allTextContents()) expect(tag).toBe('Software');
    await expect(page.locator('#prerender .jobs-chip.active')).toHaveAttribute('href', `${BASE}jobs/software/`);
    await expect(page.locator('#prerender .prerender-crumbs a')).toHaveAttribute('href', `${BASE}jobs/`);

    for (const kind of ['hardware', 'research', 'security', 'marketing', 'product', 'business']) {
      const res = await page.request.get(`${BASE}jobs/${kind}/`);
      expect(res.ok(), kind).toBeTruthy();
      expect(await res.text()).toContain(`<link rel="canonical" href="${SITE}/jobs/${kind}/"`);
    }
  });

  test('the roadmap and the cast are readable', async ({ page }) => {
    await page.goto(`${BASE}roadmap/`);
    await head(page, '/roadmap', /^Quantum computing roadmap: a \d+-week study plan \| Quantum from Scratch$/);
    const roadmap = page.locator('#prerender');
    await expect(roadmap.locator('h1')).toHaveText('Roadmap');
    await expect(roadmap.locator('.roadmap-step')).toHaveCount(16);
    await expect(roadmap.locator('.roadmap-step').first()).toContainText('Week 0');
    await expect(roadmap.locator('.roadmap-step').first().locator('a.btn')).toHaveAttribute('href', `${BASE}learn/p00-l01/`);
    await expect(roadmap.locator('.roadmap-milestone')).toContainText('Complete all 193 lessons and pass all 16 phase tests');
    await expect(roadmap.locator('.skip-badge')).toHaveCount(0);

    await page.goto(`${BASE}cast/`);
    await head(page, '/cast', /^Quantum computing cartoons: meet the cast of \d+ \| Quantum from Scratch$/);
    const cast = page.locator('#prerender');
    await expect(cast.locator('h1')).toHaveText('Meet the cast');
    expect(await cast.locator('.cast-card').count()).toBeGreaterThanOrEqual(14);
    const card = cast.locator('#card-measurement-guy');
    await expect(card.locator('svg')).toBeVisible();
    await expect(card.locator('figcaption')).toContainText('I looked once.');
    await expect(card.locator(`a[href="${BASE}learn/p03-l05/"]`)).toContainText('Measurement collapses the state');
  });

  test('the home page links to every one of these pages', async ({ page }) => {
    await page.goto(BASE);
    for (const route of ['glossary', 'diagrams', 'engineer', 'jobs', 'roadmap', 'cast']) {
      await expect(page.locator(`#prerender a[href="${BASE}${route}/"]`)).toBeVisible();
    }
  });
});

test.describe('with JavaScript', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true }));
    });
  });

  const handedOver = async (page, route) => {
    await expect(page.locator('#prerender')).toHaveCount(0);
    await expect(page.locator('h1:visible')).toHaveCount(1);
    expect(new URL(page.url()).pathname).toBe(BASE);
    expect(new URL(page.url()).hash).toBe(`#${route}`);
  };

  test('the glossary path opens the glossary, and a term path shows that term', async ({ page }) => {
    await page.goto(`${BASE}glossary/`);
    await expect(page.locator('#view-page #glossary-search')).toBeVisible();
    expect(await page.locator('#view-page .glossary-item:visible').count()).toBeGreaterThanOrEqual(43);
    await handedOver(page, '/glossary');

    // Needs main.js to send '/glossary/<slug>' to renderGlossary(pageView, slug)
    await page.goto(`${BASE}glossary/qubit/`);
    await expect(page.locator('#view-page #glossary-search')).toHaveValue('Qubit');
    await expect(page.locator('#view-page .glossary-item:visible')).toHaveCount(1);
    await expect(page.locator('#view-page .glossary-item:visible dt')).toHaveText('Qubit');
    await handedOver(page, '/glossary/qubit');
    // Typing in the search box brings the other terms back
    await page.locator('#glossary-search').fill('gate');
    expect(await page.locator('#view-page .glossary-item:visible').count()).toBeGreaterThan(1);
  });

  test('the diagrams, engineer, roadmap and cast paths open their views', async ({ page }) => {
    await page.goto(`${BASE}diagrams/`);
    await expect(page.locator('#view-page [data-testid="diagram-grid"]').first()).toBeVisible();
    await handedOver(page, '/diagrams');

    await page.goto(`${BASE}engineer/`);
    await expect(page.locator('#view-page [data-testid="eng-role"]')).toHaveCount(5);
    await expect(page.locator('#view-page [data-testid="eng-meter"]').first()).toBeVisible();
    await handedOver(page, '/engineer');

    await page.goto(`${BASE}roadmap/`);
    await expect(page.locator('#view-page .roadmap-step')).toHaveCount(16);
    await handedOver(page, '/roadmap');

    await page.goto(`${BASE}cast/`);
    await expect(page.locator('#view-page [data-testid="cast-grid"] .cast-card').first()).toBeVisible();
    await handedOver(page, '/cast');
  });

  test('a jobs path opens the board with that kind of role chosen', async ({ page }) => {
    await page.goto(`${BASE}jobs/`);
    await expect(page.locator('#view-page [data-testid="job-row"]')).toHaveCount(60);
    await expect(page.locator('#view-page .jobs-chip.active')).toHaveAttribute('data-path', 'all');
    await handedOver(page, '/jobs');

    await page.goto(`${BASE}jobs/software/`);
    await expect(page.locator('#view-page .jobs-chip.active')).toHaveAttribute('data-path', 'software');
    for (const tag of await page.locator('#view-page .jobs-tag').allTextContents()) expect(tag).toBe('Software');
    await handedOver(page, '/jobs/software');
  });
});

test('the sitemap lists these pages, and the jobs pages carry the date of the list', async ({ request }) => {
  const xml = await (await request.get(`${BASE}sitemap.xml`)).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const route of ['glossary', 'glossary/qubit', 'glossary/shor-s-algorithm', 'diagrams', 'engineer', 'jobs', 'jobs/software', 'jobs/hardware', 'jobs/research', 'jobs/security', 'jobs/marketing', 'jobs/product', 'jobs/business', 'roadmap', 'cast']) {
    expect(locs, route).toContain(`${SITE}/${route}/`);
  }
  expect(locs.filter((l) => l.startsWith(`${SITE}/glossary/`)).length).toBeGreaterThanOrEqual(43);
  const jobs = await (await request.get(`${BASE}jobs.json`)).json();
  expect(xml).toContain(`<loc>${SITE}/jobs/</loc>\n    <lastmod>${jobs.updated}</lastmod>`);
});
