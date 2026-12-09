// Optional test-out for a phase (the old "Can I skip this?" self-checks).
// Theory comes first in every phase; this page is opened from the button at
// the top of the phase's first lesson. Passing still offers the skip ahead.
import { store } from '../store.js';
import { renderQuiz } from '../quiz.js';
import { TEST_OUTS, PHASE_LESSON_COUNTS } from '../course.js';

export async function renderTestOut(container, slug) {
  const entry = Object.entries(TEST_OUTS).find(([, t]) => t.slug === slug);
  if (!entry) {
    container.innerHTML = '<div class="wrap page-wrap"><h1>Test not found</h1><p><a href="#/course">See the course</a></p></div>';
    return;
  }
  const [id, t] = entry;
  const base = import.meta.env.BASE_URL || '/';
  let lesson = null;
  try {
    const res = await fetch(`${base}lessons/${id}.json`);
    if (res.ok) lesson = await res.json();
  } catch { /* handled below */ }
  if (!lesson || !lesson.quiz) {
    container.innerHTML = '<div class="wrap page-wrap"><h1>Test not found</h1></div>';
    return;
  }
  const n = lesson.quiz.length;
  const need = Math.ceil(n * t.threshold);
  const head = `
    <p class="grade-kicker">Optional · Phase ${t.phase}</p>
    <h1>Already know ${t.subject}? Test out</h1>
    <p class="test-out-intro">Phase ${t.phase} starts with the theory in <a href="#/learn/${t.first}">Lesson 1</a>. If you already know ${t.subject}, this ${n} question test lets you skip ahead: score ${need} of ${n} or better and you can jump to ${t.nextName}. No time limit and unlimited tries. Skipping never touches your progress, and the ${PHASE_LESSON_COUNTS[t.phase]} lessons still count toward the certificate when you do them.</p>`;

  if (store.getMode() === 'beginner') {
    // Beginner mode never shows maths it hasn't taught
    container.innerHTML = `
      <div class="wrap page-wrap test-out-page">
        ${head}
        <div class="test-out-gate">
          <p>This test uses the Advanced notation for ${t.subject}, so it is hidden in Beginner mode. Start with the lessons, or switch to Advanced if you want to try it.</p>
          <div class="test-out-actions">
            <a href="#/learn/${t.first}" class="btn btn-primary">Start Phase ${t.phase}, Lesson 1</a>
            <button type="button" class="btn btn-quiet test-out-switch">Switch to Advanced and take the test</button>
          </div>
        </div>
      </div>`;
    container.querySelector('.test-out-switch').addEventListener('click', () => {
      store.setMode('advanced');
      renderTestOut(container, slug);
    });
    return;
  }

  container.innerHTML = `
    <div class="wrap page-wrap test-out-page">
      ${head}
      <div class="lesson-quiz-container test-out-quiz"></div>
      <div class="test-out-actions">
        <a href="#/learn/${t.first}" class="btn btn-quiet">Back to Phase ${t.phase}, Lesson 1</a>
      </div>
    </div>`;
  // Same saved key as before (quiz-<id>), so earlier attempts and skips carry over.
  // A test-out is not a lesson: passing doesn't complete anything or add points.
  renderQuiz(container.querySelector('.test-out-quiz'), lesson.quiz, id, { noComplete: true });
}
