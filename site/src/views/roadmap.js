import { store } from '../store.js';
import { allLessonIds, firstLessonOf, PHASE_LESSON_COUNTS, TEST_OUT_BY_PHASE, TOTAL_LESSONS } from '../course.js';
import { ROADMAP_TITLE, ROADMAP_LEDE, ROADMAP_STEPS, ROADMAP_MILESTONE } from '../data/roadmap.js';

function findNextIncompleteLesson() {
  const completedLessons = store.get('completedLessons') || {};
  // Check every numbered lesson in the course, Phase 0 through the Phase 15 capstone
  for (const lessonId of allLessonIds()) {
    if (!completedLessons[lessonId]) return lessonId;
  }
  return 'p00-l01'; // Fallback
}

export function renderRoadmap(container) {
  const progress = store.getProgress();
  const startLesson = findNextIncompleteLesson();
  const ctaText = progress.completed === 0 ? 'Start Phase 0' : 'Continue Learning';
  const skippedPhases = store.get('skippedPhases') || {};
  
  container.innerHTML = `
    <div class="wrap page-wrap roadmap-page">
      <h1>${ROADMAP_TITLE}</h1>
      <p class="lede">${ROADMAP_LEDE}</p>
      
      <div style="margin: 2rem 0; display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
        <a href="#/learn/${startLesson}" class="btn btn-primary">${ctaText}</a>
        <a href="#/course" class="btn btn-quiet">View All Lessons</a>
      </div>
      
      <div class="roadmap-diagram">
        ${ROADMAP_STEPS.map(({ phase, weeks, title, desc }) => (TEST_OUT_BY_PHASE[phase] ? `
        <div class="roadmap-step">
          <div class="roadmap-week">${weeks}</div>
          <div class="roadmap-phase ${skippedPhases[phase] ? 'phase-skipped' : ''}">
            <h3>Phase ${phase}: ${title}</h3>
            ${skippedPhases[phase] ? '<p class="skip-badge">Skipped (test-out passed)</p>' : ''}
            <p>${PHASE_LESSON_COUNTS[phase]} lessons</p>
            <p class="roadmap-desc">${desc}</p>
            <div class="phase-actions">
              <a href="#/learn/${firstLessonOf(phase)}" class="btn btn-small">Start Phase ${phase}</a>
              <a href="#/test-out/${phase}" class="test-out-link">Already know this? Test out</a>
            </div>
          </div>
        </div>
        ` : `
        <div class="roadmap-step">
          <div class="roadmap-week">${weeks}</div>
          <div class="roadmap-phase">
            <h3>Phase ${phase}: ${title}</h3>
            <p>${PHASE_LESSON_COUNTS[phase]} lessons</p>
            <p class="roadmap-desc">${desc}</p>
            <a href="#/learn/${firstLessonOf(phase)}" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase ${phase}</a>
          </div>
        </div>
        `)).join('')}
        <div class="roadmap-milestone">
          <strong>🎓 ${ROADMAP_MILESTONE.title}</strong>
          <p>${ROADMAP_MILESTONE.text(TOTAL_LESSONS, PHASE_LESSON_COUNTS.length)}</p>
        </div>
      </div>
    </div>
  `;
}
