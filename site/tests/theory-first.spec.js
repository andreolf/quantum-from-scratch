// Theory first: phases open on a teaching lesson, quizzes come last, and the
// old self-checks are optional test-outs opened from a button.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHASE_LESSON_COUNTS, allLessonIds, phaseLessonIds } from '../src/course.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const KEY = 'quantum-from-scratch';
const lesson = (id) => JSON.parse(fs.readFileSync(path.join(here, '../public/lessons', `${id}.json`), 'utf8'));
const seed = (page, data) => page.addInitScript(([k, d]) => {
  if (!sessionStorage.getItem('seeded')) { localStorage.setItem(k, JSON.stringify(d)); sessionStorage.setItem('seeded', '1'); }
}, [KEY, data]);
const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || '{}'), KEY);

async function answerAll(page, sel, questions, nCorrect) {
  await page.evaluate(([s, qs, n]) => {
    const box = document.querySelector(s);
    qs.forEach((q, i) => {
      // Options are typeset maths, so pick by the option's index, not its text
      const want = i < n ? q.correct : (q.correct + 1) % q.options.length;
      box.querySelector(`.quiz-question[data-qid="${i}"] .quiz-option input[value="${want}"]`).click();
    });
  }, [sel, questions, nCorrect]);
}

test('every lesson puts theory first and its quiz last (Advanced and Beginner)', async ({ page }) => {
  test.setTimeout(300000);
  await seed(page, { hasSeenOnboarding: true, mode: 'advanced' });
  const bad = [];
  await page.goto('#/');
  for (const mode of ['advanced', 'beginner']) {
    await page.evaluate(([k, m]) => { const d = JSON.parse(localStorage.getItem(k)); d.mode = m; localStorage.setItem(k, JSON.stringify(d)); }, [KEY, mode]);
    for (const id of allLessonIds()) {
      await page.goto(`#/learn/${id}`);
      await page.waitForSelector('.lesson-body', { state: 'visible' });
      const r = await page.evaluate(() => {
        const body = document.querySelector('.lesson-body');
        const quiz = document.querySelector('.lesson-quiz-container');
        const firstBlock = body.firstElementChild;
        return {
          quizAfter: !!quiz && !!(body.compareDocumentPosition(quiz) & Node.DOCUMENT_POSITION_FOLLOWING),
          quizInBody: !!body.querySelector('.quiz, .quiz-question'),
          opensWithQuiz: /^(this is a (quick )?quiz|this quiz checks|this self-check)/i.test((firstBlock?.textContent || '').trim())
        };
      });
      if (!r.quizAfter || r.quizInBody || r.opensWithQuiz) bad.push(`${mode} ${id} ${JSON.stringify(r)}`);
    }
  }
  expect(bad).toEqual([]);
});

for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test.describe(`Theory first at ${vp.width}`, () => {
    test.use({ viewport: vp });

    test('first lesson of every phase is theory and starts at the top', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true });
      for (let p = 0; p < PHASE_LESSON_COUNTS.length; p++) {
        const id = phaseLessonIds(p)[0];
        await page.goto(`#/learn/${id}`);
        await page.waitForSelector('.lesson-body', { state: 'visible' });
        await expect(page.locator('.lesson-head h1')).not.toContainText(/skip|self-check/i);
        await expect(page.locator('.lesson-rail, .lesson-body').first()).toBeVisible();
        expect(await page.evaluate(() => scrollY)).toBe(0);
      }
    });

    test('Phase 2 opens on theory, with the test-out button at the top', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'advanced' });
      // Course page: Phase 2 lists Lesson 1 first and the test-out as a secondary link
      await page.goto('#/course');
      await page.click('.course-phase-header[data-phase="2"]');
      const list = page.locator('#phase-2-lessons');
      await expect(list.locator('.course-lesson a').first()).toHaveAttribute('href', '#/learn/p02-l02');
      await expect(list.locator('.course-lesson')).toHaveCount(14);
      await expect(list.locator('.test-out-link')).toHaveAttribute('href', '#/test-out/2');
      // Home phase card goes to the first theory lesson
      await page.goto('#/');
      await expect(page.locator('.phase-card[data-phase="2"]')).toHaveAttribute('href', '#/learn/p02-l02');
      // The lesson: theory, button at the top, numbered 1 of 14
      await page.goto('#/learn/p02-l02');
      await page.waitForSelector('.lesson-body', { state: 'visible' });
      await expect(page.locator('.lesson-head h1')).toHaveText(lesson('p02-l02').title);
      const btn = page.locator('.lesson-head .test-out-btn');
      await expect(btn).toBeVisible();
      await expect(btn).toHaveText('Already know linear algebra? Test out');
      if (vp.width >= 1200) await expect(page.locator('.lesson-rail')).toContainText('Lesson 1 of 14 in Phase 2');
      await btn.click();
      await expect(page).toHaveURL(/#\/test-out\/2$/);
      await expect(page.locator('.test-out-page .quiz-question')).toHaveCount(10);
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      const geo = await page.evaluate(() => ({ o: document.documentElement.scrollWidth - innerWidth, l: document.querySelector('.test-out-page h1').getBoundingClientRect().left }));
      expect(geo.o).toBeLessThanOrEqual(0);
      expect(geo.l).toBeGreaterThanOrEqual(12);
    });

    test('old self-check links open the test-out; passing still skips ahead without points', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'advanced' });
      await page.goto('#/learn/p02-l01');
      await expect(page).toHaveURL(/#\/test-out\/2$/);
      const qs = lesson('p02-l01').quiz;
      await page.waitForSelector('.test-out-quiz .quiz-question');
      await answerAll(page, '.test-out-quiz', qs, 7);
      await page.click('.test-out-quiz .quiz-submit');
      await expect(page.locator('.quiz-score')).toContainText('Passed');
      await page.click('.skip-phase-btn');
      await expect(page).toHaveURL(/#\/learn\/p03-l01$/);
      const d = await saved(page);
      expect(d.skippedPhases['2']).toBeTruthy();
      expect(d.completedLessons['p02-l01']).toBeUndefined();
      expect(d.totalPoints || 0).toBe(0);
    });

    test('Beginner mode hides test-out questions until the learner switches', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      await page.goto('#/learn/p02-l02');
      await page.waitForSelector('.lesson-body', { state: 'visible' });
      await page.click('.lesson-head .test-out-btn');
      await expect(page.locator('.test-out-gate')).toBeVisible();
      await expect(page.locator('.quiz-question')).toHaveCount(0);
      await expect(page.locator('.test-out-page')).not.toContainText('ℂ');
      await page.click('.test-out-switch');
      await expect(page.locator('.test-out-page .quiz-question')).toHaveCount(10);
      expect((await saved(page)).mode).toBe('advanced');
    });

    test('Beginner mode gets its own plain-words quiz, and passing it completes the lesson', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      await page.goto('#/learn/p02-l04');
      await page.waitForSelector('.lesson-quiz-container .quiz-question');
      await expect(page.locator('.beginner-quiz-gate')).toHaveCount(0);
      await expect(page.locator('.lesson-quiz-container .quiz-question')).toHaveCount(4);
      await expect(page.locator('.lesson-quiz-container .katex')).toHaveCount(0);
      const beginnerText = await page.locator('.lesson-quiz-container .quiz-question').first().innerText();
      const quiz = await page.evaluate(() => fetch('lessons/p02-l04.json').then(r => r.json()).then(l => l.beginnerQuiz));
      await answerAll(page, '.lesson-quiz-container', quiz, quiz.length);
      await page.click('.lesson-quiz-container .quiz-submit');
      await expect.poll(async () => Object.keys((await saved(page)).completedLessons || {})).toContain('p02-l04');
      // Advanced mode still shows the full quiz, with different questions
      await page.locator('.depth-switcher [data-mode="advanced"]').click();
      await expect(page.locator('.depth-switcher [data-mode="advanced"]')).toHaveClass(/active/);
      await page.waitForSelector('.lesson-quiz-container .quiz-question');
      expect(await page.locator('.lesson-quiz-container .quiz-question').first().innerText()).not.toBe(beginnerText);
    });

    test('Previous and Next skip the test-outs across phase boundaries', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true });
      for (const [from, sel, to] of [['p00-l07', '.lesson-nav .btn-primary', 'p01-l02'], ['p01-l02', '.lesson-nav .btn-quiet', 'p00-l07'], ['p01-l11', '.lesson-nav .btn-primary', 'p02-l02'], ['p02-l02', '.lesson-nav .btn-quiet', 'p01-l11']]) {
        await page.goto(`#/learn/${from}`);
        await page.waitForSelector('.lesson-nav');
        await page.click(sel);
        await expect(page).toHaveURL(new RegExp(`#/learn/${to}$`));
      }
    });

    test('saved progress: old self-check completions stay but do not count as lessons', async ({ page }) => {
      const completedLessons = { 'p00-l01': { completedAt: 1, points: 10 }, 'p01-l01': { completedAt: 2, points: 10 }, 'p01-l02': { completedAt: 3, points: 10 }, 'p02-l01': { completedAt: 4, points: 10 } };
      await seed(page, { hasSeenOnboarding: true, completedLessons, totalPoints: 40, skippedPhases: { 1: { skippedAt: 1, selfCheckLesson: 'p01-l01' } } });
      await page.goto('#/progress');
      await expect(page.locator('#view-page')).toContainText('2');
      await expect(page.locator('#view-page')).toContainText('193');
      const d = await saved(page);
      expect(Object.keys(d.completedLessons).length).toBe(4);
      expect(d.totalPoints).toBe(40);
      await page.goto('#/course');
      await page.click('.course-phase-header[data-phase="1"]');
      await expect(page.locator('#phase-1-lessons .course-lesson.completed')).toHaveCount(1);
      await expect(page.locator('.course-phase-header[data-phase="1"]')).toContainText('10 lessons');
    });
  });
}

test('certificate unlocks with all 193 numbered lessons and 16 phase tests', async ({ page }) => {
  const completedLessons = Object.fromEntries(allLessonIds().map((id, i) => [id, { completedAt: i, points: 10 }]));
  const phaseTests = Object.fromEntries([...Array(16)].map((_, i) => [`phase-${String(i).padStart(2, '0')}`, { passed: true, score: 10 }]));
  await seed(page, { hasSeenOnboarding: true, completedLessons, totalPoints: 1930 + 800, phaseTests });
  await page.goto('#/certificate');
  await expect(page.locator('#cert-name-form')).toBeVisible();
  await expect(page.locator('#view-page')).not.toContainText('Not Yet Available');
});
