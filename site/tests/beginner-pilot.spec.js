// Beginner pilot: Welcome Day + Grade 1 lessons, lesson quizzes, end of grade
// quizzes and the Quantum School diploma, at desktop and mobile widths.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const KEY = 'quantum-from-scratch';
const pilot = [...Array(7)].map((_, i) => `p00-l0${i + 1}`).concat([...Array(11)].map((_, i) => `p01-l${String(i + 1).padStart(2, '0')}`));
const lesson = (id) => JSON.parse(fs.readFileSync(path.join(here, '../public/lessons', `${id}.json`), 'utf8'));
const grades = JSON.parse(fs.readFileSync(path.join(here, '../../beginner/grades.json'), 'utf8'));

const seed = (page, data) => page.addInitScript(([k, d]) => {
  if (!sessionStorage.getItem('seeded')) {
    localStorage.setItem(k, JSON.stringify(d));
    sessionStorage.setItem('seeded', '1');
  }
}, [KEY, data]);
const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || '{}'), KEY);

// Pick answers by text (options are shuffled on screen): the first n correct, the rest wrong
async function answerAll(page, root, questions, nCorrect) {
  await page.evaluate(([sel, qs, n]) => {
    const box = document.querySelector(sel);
    qs.forEach((q, i) => {
      const want = i < n ? q.options[q.correct] : q.options[(q.correct + 1) % q.options.length];
      const label = [...box.querySelectorAll(`.quiz-question[data-qid="${i}"] .quiz-option`)].find(l => l.textContent.trim() === want);
      label.querySelector('input').click();
    });
  }, [root, questions, nCorrect]);
}

for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test.describe(`Beginner pilot at ${vp.width}`, () => {
    test.use({ viewport: vp });

    test('every pilot lesson renders its Beginner text, sketches, recap and own quiz', async ({ page }) => {
      test.setTimeout(120000);
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      const failed = [];
      page.on('response', r => { if (r.status() >= 400) failed.push(r.url()); });
      for (const id of pilot) {
        const l = lesson(id);
        await page.goto(`#/learn/${id}`);
        await page.waitForSelector('.lesson-body .recap-box', { state: 'visible' });
        await expect(page.locator('.lesson-head h1')).toHaveText(l.beginnerTitle);
        await expect(page.locator('.lesson-head .grade-kicker')).toHaveText(l.beginnerKicker);
        expect(await page.locator('.lesson-body figure.qfs-sketch svg[role="img"]').count()).toBeGreaterThanOrEqual(1);
        await expect(page.locator('.recap-box li')).toHaveCount(l.beginnerRecap.length);
        await expect(page.locator('.lesson-quiz-container .quiz-question')).toHaveCount(l.beginnerQuiz.length);
        await expect(page.locator('.lesson-quiz-container .quiz-question p').first()).toHaveText(l.beginnerQuiz[0].question);
        const m = await page.evaluate(() => {
          const body = document.querySelector('.lesson-body').getBoundingClientRect();
          const imgs = [...document.querySelectorAll('.lesson-body img')];
          return { overflow: document.documentElement.scrollWidth - innerWidth, left: body.left, right: innerWidth - body.right,
            broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).length, y: scrollY };
        });
        expect(m.overflow, `${id} overflow`).toBeLessThanOrEqual(0);
        expect(m.left, `${id} left gutter`).toBeGreaterThanOrEqual(12);
        expect(m.right, `${id} right gutter`).toBeGreaterThanOrEqual(12);
        expect(m.y, `${id} opens at top`).toBe(0);
        await page.locator('.lesson-body img').evaluateAll(imgs => Promise.all(imgs.map(i => i.decode().catch(() => null))));
        expect(await page.locator('.lesson-body img').evaluateAll(imgs => imgs.filter(i => i.naturalWidth === 0).length), `${id} images`).toBe(0);
      }
      expect(failed).toEqual([]);
    });

    test('all seven character cards appear with their images', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      const seen = new Set();
      for (const id of pilot) {
        await page.goto(`#/learn/${id}`);
        await page.waitForSelector('.lesson-body .recap-box');
        for (const c of await page.locator('.meme-card').evaluateAll(els => els.map(e => e.dataset.character))) seen.add(c);
      }
      expect([...seen].sort()).toEqual(['grover-guy', 'measurement-guy', 'phase-goblin', 'pqc-prepper', 'press-release-pete', 'retired-cat', 'superposition-guy']);
    });

    test('lesson quiz: Beginner quiz completes the lesson under its own key', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      const l = lesson('p00-l04');
      await page.goto('#/learn/p00-l04');
      await page.waitForSelector('.lesson-quiz-container .quiz-question');
      await answerAll(page, '.lesson-quiz-container', l.beginnerQuiz, 1);
      await page.click('.lesson-quiz-container .quiz-submit');
      await expect(page.locator('.quiz-score')).toContainText('Try again');
      await page.click('.quiz-retry');
      await answerAll(page, '.lesson-quiz-container', l.beginnerQuiz, l.beginnerQuiz.length);
      await page.click('.lesson-quiz-container .quiz-submit');
      await expect(page.locator('.quiz-score')).toContainText('Passed');
      await expect(page.locator('.quiz-score')).toContainText('+10 points');
      const d = await saved(page);
      expect(d.completedLessons['p00-l04']).toBeTruthy();
      expect(d.quizAttempts['bquiz-p00-l04'].passed).toBe(true);
      expect(d.quizAttempts['quiz-p00-l04']).toBeUndefined();
      expect(d.totalPoints).toBe(10);
    });

    test('self-check skip gate stays out of the Beginner Grade 1 opener', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      const l = lesson('p01-l01');
      await page.goto('#/learn/p01-l01');
      await page.waitForSelector('.lesson-quiz-container .quiz-question');
      await answerAll(page, '.lesson-quiz-container', l.beginnerQuiz, l.beginnerQuiz.length);
      await page.click('.lesson-quiz-container .quiz-submit');
      await expect(page.locator('.quiz-score')).toContainText('Passed');
      await expect(page.locator('.skip-gate')).toHaveCount(0);
    });

    test('mode switch on a pilot lesson swaps title, text, recap and quiz', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      const l = lesson('p01-l07');
      await page.goto('#/learn/p01-l07');
      await page.waitForSelector('.recap-box');
      await page.click('.depth-switcher [data-mode="advanced"]');
      await expect(page.locator('.lesson-head h1')).toHaveText(l.title);
      await expect(page.locator('.recap-box')).toHaveCount(0);
      await expect(page.locator('.grade-kicker')).toHaveCount(0);
      await expect(page.locator('.lesson-quiz-container .quiz-question')).toHaveCount(l.quiz.length);
      await page.click('.depth-switcher [data-mode="beginner"]');
      await expect(page.locator('.lesson-head h1')).toHaveText(l.beginnerTitle);
      await expect(page.locator('.recap-box')).toBeVisible();
      expect((await saved(page)).mode).toBe('beginner');
    });

    test('grade quizzes at 70% unlock the printable diploma', async ({ page }) => {
      await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
      await page.goto('#/diploma');
      await expect(page.locator('.diploma-reqs li')).toHaveCount(2);
      await expect(page.locator('.diploma')).toHaveCount(0);

      // End of grade box on the last Welcome Day lesson links to the quiz
      await page.goto('#/learn/p00-l07');
      await page.waitForSelector('.grade-quiz-box');
      await expect(page.locator('.phase-complete-box')).toHaveCount(0);
      await page.click('.grade-quiz-box a[href="#/grade/welcome"]');
      await page.waitForSelector('.grade-quiz-container .quiz-question');
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      const w = grades.welcome.questions;
      await expect(page.locator('.grade-quiz-container .quiz-question')).toHaveCount(w.length);
      // 5 of 8 is below 70%: fail, with links back to the lessons
      await answerAll(page, '.grade-quiz-container', w, 5);
      await page.click('.grade-quiz-container .quiz-submit');
      await expect(page.locator('.quiz-score')).toContainText('Try again');
      await expect(page.locator('.quiz-feedback.incorrect a[href^="#/learn/p00-"]').first()).toBeVisible();
      await page.click('.quiz-retry');
      // 6 of 8 is 75%: pass
      await answerAll(page, '.grade-quiz-container', w, 6);
      await page.click('.grade-quiz-container .quiz-submit');
      await expect(page.locator('.quiz-score')).toContainText('Passed');

      await page.goto('#/diploma');
      await expect(page.locator('.diploma-reqs li.done')).toHaveCount(1);
      await page.click('.diploma-reqs a[href="#/grade/1"]');
      await page.waitForSelector('.grade-quiz-container .quiz-question');
      const g1 = grades['1'].questions;
      await answerAll(page, '.grade-quiz-container', g1, 7);
      await page.click('.grade-quiz-container .quiz-submit');
      await expect(page.locator('.quiz-score')).toContainText('Passed');

      await page.goto('#/diploma');
      await expect(page.locator('.diploma')).toBeVisible();
      await page.fill('#diploma-name', 'Ada Lovelace');
      await page.click('.diploma-form button[type="submit"]');
      await expect(page.locator('.diploma-name')).toHaveText('Ada Lovelace');
      await expect(page.locator('.diploma-print')).toBeVisible();
      const d = await saved(page);
      expect(d.diplomaName).toBe('Ada Lovelace');
      expect(d.schoolGrades.welcome && d.schoolGrades['1']).toBeTruthy();
      // Grade quizzes never complete lessons or award points
      expect(Object.keys(d.completedLessons || {})).toEqual([]);
      expect(d.totalPoints || 0).toBe(0);
      const m = await page.evaluate(() => ({ o: document.documentElement.scrollWidth - innerWidth, l: document.querySelector('.diploma').getBoundingClientRect().left }));
      expect(m.o).toBeLessThanOrEqual(0);
      expect(m.l).toBeGreaterThanOrEqual(12);
      await page.reload();
      await expect(page.locator('.diploma-name')).toHaveText('Ada Lovelace');
      await page.click('a[href="#/certificate"]');
      await expect(page).toHaveURL(/#\/certificate$/);
    });

    if (vp.width === 1440) {
      test('lesson rail sits next to the reading column and names the grade', async ({ page }) => {
        await seed(page, { hasSeenOnboarding: true, mode: 'beginner' });
        await page.goto('#/learn/p01-l05');
        await page.waitForSelector('.lesson-rail .lesson-toc');
        const r = await page.evaluate(() => {
          const b = document.querySelector('.lesson-body').getBoundingClientRect();
          const a = document.querySelector('.lesson-rail').getBoundingClientRect();
          return { gap: a.left - b.right, top: Math.abs(a.top - b.top) };
        });
        expect(r.gap).toBeGreaterThan(0);
        expect(r.gap).toBeLessThan(120);
        await expect(page.locator('.lesson-rail')).toContainText('in Grade 1');
        await page.click('.lesson-rail [data-toc-id="recap"]');
        await expect(page.locator('#recap')).toBeInViewport();
      });
    }
  });
}
