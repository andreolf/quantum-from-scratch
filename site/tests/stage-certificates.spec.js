import { test, expect } from '@playwright/test';

const phase0 = ['p00-l01', 'p00-l02', 'p00-l03', 'p00-l04', 'p00-l05', 'p00-l06', 'p00-l07'];
const lessons = (ids) => Object.fromEntries(ids.map((id) => [id, { completedAt: 1, points: 10 }]));

async function seed(page, state) {
  await page.addInitScript((state) => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true, ...state }));
  }, state);
}
const passedTest = async (page, phase) => {
  const file = `phase-tests/phase-${String(phase).padStart(2, '0')}.json`;
  const n = (await (await page.request.get(file)).json()).questions.length;
  return { answers: Array(n).fill(0), score: n, submitted: true, passed: true };
};

test('the home page and the course page say how long the first certificate takes', async ({ page }) => {
  await seed(page, {});
  await page.goto('?analytics=off#/');
  await expect(page.getByTestId('hero-note')).toContainText('about 45 minutes');
  await expect(page.locator('#stage-1 .stage-cert-line')).toHaveText('Certificate: about 45 minutes');
  await page.goto('?analytics=off#/course');
  await expect(page.locator('#course-stage-1 .stage-cert-line')).toHaveText('Certificate: about 45 minutes');
  await expect(page.locator('#course-stage-8 .stage-cert-line')).toHaveCount(0);
});

test('passing a lesson quiz shows what is left for the next certificate', async ({ page }) => {
  await seed(page, { completedLessons: lessons(phase0.slice(0, 3)) });
  await page.goto('?analytics=off#/learn/p00-l04');
  const quiz = page.locator('.quiz');
  await quiz.waitFor();
  // Beginner mode (the default) may use the lesson's own beginner quiz.
  const data = await (await page.request.get('lessons/p00-l04.json')).json();
  const questions = Array.isArray(data.beginnerQuiz) && data.beginnerQuiz.length ? data.beginnerQuiz : data.quiz;
  for (let i = 0; i < questions.length; i++) {
    await quiz.locator(`input[name="q${i}"][value="${questions[i].correct}"]`).check();
  }
  await page.click('.quiz-submit');
  const line = page.getByTestId('milestone');
  await expect(line).toBeVisible();
  await expect(line).toContainText('Stage 1 certificate (Orientation): 3 lessons and the phase test to go, about 25 minutes.');
});

test('a stage certificate is locked until the lessons and the test are done', async ({ page }) => {
  await seed(page, { completedLessons: lessons(phase0) });
  await page.goto('?analytics=off#/certificate/stage/1');
  const locked = page.getByTestId('stage-cert-locked');
  await expect(locked).toContainText('You still need the phase test, about 10 minutes.');
  await expect(locked.getByRole('link', { name: 'Take the phase 0 test' })).toHaveAttribute('href', '#/test/p00');
  await page.goto('?analytics=off#/certificate/stage/9');
  await expect(page.getByRole('heading', { name: 'No such certificate' })).toBeVisible();
});

test('finishing stage 1 offers its certificate, which can be made, shared and checked', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await seed(page, { completedLessons: lessons(phase0), phaseTests: { 'phase-test-0': await passedTest(page, 0) } });

  await page.goto('?analytics=off#/test/p00');
  const earned = page.getByTestId('stage-earned');
  await expect(earned).toContainText('Stage 1 complete: Orientation.');
  await earned.getByRole('link', { name: 'Get your stage 1 certificate' }).click();

  await page.locator('#learner-name').fill('Ada Example');
  await page.getByRole('button', { name: 'Make certificate' }).click();
  const cert = page.getByTestId('stage-certificate');
  await expect(cert.locator('.cert-learner')).toHaveText('Ada Example');
  await expect(cert.locator('.cert-title')).toHaveText('Orientation');
  await expect(cert.locator('.cert-subtitle')).toHaveText('Quantum from Scratch, stage 1 of 7 (Phase 0)');
  await expect(cert.locator('.cert-body')).toContainText('7 lessons');
  await expect(cert.locator('.cert-body')).toContainText('1 phase test (passed with ≥80%)');
  const code = await cert.locator('.cert-code strong').textContent();
  expect(code).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  await expect(page.getByTestId('stage-next')).toHaveText('Start stage 2: The maths toolkit');

  const events = await page.evaluate(() => window.__qfsEvents.filter((e) => e[0] === 'Stage certificate made').map((e) => e[1]));
  expect(events).toEqual([{ stage: '1' }]);

  await page.getByRole('button', { name: 'Copy share link' }).click();
  await expect(page.locator('#copy-feedback')).toHaveText('Share link copied.');
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toContain('stage=1');

  // The link checks out; an edited name does not.
  const hash = link.slice(link.indexOf('#'));
  await page.goto('?analytics=off' + hash);
  await expect(page.getByTestId('verify-stage')).toContainText('Stage 1 certificate: Orientation');
  await expect(page.getByTestId('verify-stage')).toContainText('Ada Example');
  await page.goto('?analytics=off' + hash.replace('Ada', 'Bob'));
  await expect(page.getByRole('heading', { name: /Checksum Mismatch/ })).toBeVisible();

  // The name is remembered, and the progress page lists the earned certificate.
  await page.goto('?analytics=off#/progress');
  const list = page.getByTestId('stage-certs');
  await expect(list.locator('li')).toHaveCount(7);
  await expect(list.locator('li[data-stage="1"] a')).toHaveText('Get certificate');
  await expect(list.locator('li[data-stage="2"]')).toContainText('24 lessons and 2 phase tests to go, about 6 hours');
});

test('a passed phase test that does not finish a stage shows what is left', async ({ page }) => {
  await seed(page, { phaseTests: { 'phase-test-0': await passedTest(page, 0) } });
  await page.goto('?analytics=off#/test/p00');
  await expect(page.getByTestId('stage-earned')).toHaveCount(0);
  await expect(page.locator('.test-result').getByTestId('milestone')).toContainText('Stage 1 certificate (Orientation): 7 lessons to go');
});
