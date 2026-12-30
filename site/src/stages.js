// Stage progress, time estimates and the next certificate a learner can earn.
// A stage certificate needs every lesson of the stage's phases (a phase passed
// by test-out counts) and every phase test of the stage.
import { store } from './store.js';
import { STAGES, phaseLessonIds } from './course.js';

export const CORE_STAGES = STAGES.filter(s => !s.optional);
export const stageById = (id) => CORE_STAGES.find(s => s.id === Number(id)) || null;

// Minutes per lesson, from how long learners took between quiz passes in
// December 2026: the orientation lessons are short, the rest run about 15.
const TEST_MINUTES = 10;
export const lessonMinutes = (phase) => (phase === 0 ? 5 : 15);

export function timeLabel(minutes) {
  if (minutes <= 0) return '';
  if (minutes < 55) return `about ${Math.max(5, Math.round(minutes / 5) * 5)} minutes`;
  const hours = Math.round(minutes / 60);
  return hours === 1 ? 'about 1 hour' : `about ${hours} hours`;
}

export function stageStatus(stage, data = store.data) {
  const done = data.completedLessons || {};
  const tests = data.phaseTests || {};
  const skipped = data.skippedPhases || {};
  let lessonsTotal = 0, lessonsLeft = 0, testsLeft = 0, minutes = 0, minutesLeft = 0;
  let nextLesson = null, nextTest = null;
  for (const phase of stage.phases) {
    const ids = phaseLessonIds(phase);
    lessonsTotal += ids.length;
    minutes += ids.length * lessonMinutes(phase) + TEST_MINUTES;
    if (!skipped[phase]) {
      const open = ids.filter(id => !done[id]);
      lessonsLeft += open.length;
      minutesLeft += open.length * lessonMinutes(phase);
      if (open.length && !nextLesson) nextLesson = open[0];
    }
    if (!tests[`phase-test-${phase}`]?.passed) {
      testsLeft += 1;
      minutesLeft += TEST_MINUTES;
      if (nextTest === null) nextTest = phase;
    }
  }
  return {
    lessonsTotal,
    lessonsLeft,
    testsTotal: stage.phases.length,
    testsLeft,
    minutes,
    minutesLeft,
    nextLesson,
    nextTest,
    complete: lessonsLeft === 0 && testsLeft === 0,
    started: lessonsLeft < lessonsTotal || testsLeft < stage.phases.length,
  };
}

// The first stage whose certificate is still to earn, or null when all are done.
export function nextMilestone(data = store.data) {
  for (const stage of CORE_STAGES) {
    const status = stageStatus(stage, data);
    if (!status.complete) return { stage, status };
  }
  return null;
}

// "3 lessons and the phase test", "2 phase tests", "1 lesson"
export function leftLabel(status) {
  const parts = [];
  if (status.lessonsLeft) parts.push(`${status.lessonsLeft} lesson${status.lessonsLeft === 1 ? '' : 's'}`);
  if (status.testsLeft) parts.push(status.testsLeft === 1 ? 'the phase test' : `${status.testsLeft} phase tests`);
  return parts.join(' and ');
}

// One line shown under a lesson and on a phase test result.
export function milestoneHtml(data = store.data) {
  const next = nextMilestone(data);
  if (!next) return '';
  const { stage, status } = next;
  const earned = CORE_STAGES.filter(s => s.id < stage.id).length;
  const pct = Math.round(((status.minutes - status.minutesLeft) / status.minutes) * 100);
  return `
    <div class="milestone" data-testid="milestone" data-stage="${stage.id}">
      <p class="milestone-text"><strong>Stage ${stage.id} certificate (${stage.title}):</strong> ${leftLabel(status)} to go, ${timeLabel(status.minutesLeft)}.</p>
      <div class="milestone-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
      ${earned ? `<p class="milestone-earned"><a href="#/progress">${earned} of ${CORE_STAGES.length} stage certificates earned</a></p>` : ''}
    </div>`;
}
