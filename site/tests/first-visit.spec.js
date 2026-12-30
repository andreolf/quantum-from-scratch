import { test, expect } from '@playwright/test';

// No seeding: these are true first visits.

test('lesson 1 can be read at once and says how short it is', async ({ page }) => {
  await page.goto('?analytics=off#/');
  await page.getByTestId('start-btn').click();
  await expect(page).toHaveURL(/#\/learn\/p00-l01$/);
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);

  const meta = page.getByTestId('lesson-meta');
  await expect(meta).toContainText('Phase 0, lesson 1 of 7 · about 5 minutes');
  await expect(meta).toContainText(/\d+ questions at the end/);

  // On lesson 1 the note explains the mode and does not point elsewhere.
  const note = page.getByTestId('first-visit');
  await expect(note).toContainText('You are reading in Beginner mode');
  await expect(page.getByTestId('first-visit-start')).toHaveCount(0);

  await page.getByTestId('jump-to-quiz').click();
  await expect(page.locator('.quiz input[name="q0"]').first()).toBeInViewport();
  const jumped = await page.evaluate(() => window.__qfsEvents.filter((e) => e[0] === 'Jumped to quiz').map((e) => e[1]));
  expect(jumped).toEqual([{ lesson: 'p00-l01' }]);

  await note.getByRole('button', { name: 'Got it' }).click();
  await expect(page.getByTestId('first-visit')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.lesson-body')).toBeVisible();
  await expect(page.getByTestId('first-visit')).toHaveCount(0);
});

test('someone who lands mid-course from a search is pointed to lesson 1', async ({ page }) => {
  await page.goto('?analytics=off#/learn/p04-l07');
  const note = page.getByTestId('first-visit');
  await expect(note).toContainText('New here? This lesson is part of a free course. Lesson 1 takes about 5 minutes.');
  await expect(page.getByTestId('lesson-meta')).toContainText('about 15 minutes');
  await page.getByTestId('first-visit-start').click();
  await expect(page).toHaveURL(/#\/learn\/p00-l01$/);
  const clicks = await page.evaluate(() => window.__qfsEvents.filter((e) => e[0] === 'Start at lesson 1 clicked').map((e) => e[1]));
  expect(clicks).toEqual([{ from: 'p04-l07' }]);
  // Having chosen to start, they are not told again.
  await expect(page.locator('.lesson-body')).toBeVisible();
  await expect(page.getByTestId('first-visit')).toHaveCount(0);
});

test('passing the first quiz retires the note', async ({ page }) => {
  await page.goto('?analytics=off#/learn/p00-l01');
  await page.locator('.quiz').waitFor();
  const data = await (await page.request.get('lessons/p00-l01.json')).json();
  const questions = data.beginnerQuiz?.length ? data.beginnerQuiz : data.quiz;
  for (let i = 0; i < questions.length; i++) {
    await page.locator(`input[name="q${i}"][value="${questions[i].correct}"]`).check();
  }
  await page.click('.quiz-submit');
  await expect(page.getByTestId('milestone')).toContainText('6 lessons and the phase test to go');
  await page.locator('.lesson-nav a.btn-primary').click();
  await expect(page).toHaveURL(/#\/learn\/p00-l02$/);
  await expect(page.getByTestId('lesson-meta')).toContainText('lesson 2 of 7');
  await expect(page.getByTestId('first-visit')).toHaveCount(0);
});

test('choosing a mode on the home page opens lesson 1 without the mode note', async ({ page }) => {
  await page.goto('?analytics=off#/');
  await page.locator('.depth-card[data-level="advanced"]').click();
  await expect(page).toHaveURL(/#\/learn\/p00-l01$/);
  await expect(page.locator('.depth-switcher button[data-mode="advanced"]')).toHaveClass(/active/);
  await expect(page.getByTestId('first-visit')).toHaveCount(0);
});
