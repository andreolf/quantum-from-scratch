import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CORE_STAGES, stageStatus, nextMilestone, leftLabel, timeLabel, milestoneHtml } from '../src/stages.js';
import { phaseLessonIds } from '../src/course.js';

const done = (phases) => Object.fromEntries(phases.flatMap(phaseLessonIds).map(id => [id, { points: 10 }]));
const passed = (phases) => Object.fromEntries(phases.map(p => [`phase-test-${p}`, { passed: true }]));

test('there are seven stage certificates and the electives are not one', () => {
  assert.equal(CORE_STAGES.length, 7);
  assert.ok(CORE_STAGES.every(s => !s.optional));
});

test('a new learner is about 45 minutes from the first certificate', () => {
  const { stage, status } = nextMilestone({});
  assert.equal(stage.id, 1);
  assert.equal(status.lessonsLeft, 7);
  assert.equal(status.testsLeft, 1);
  assert.equal(status.started, false);
  assert.equal(timeLabel(status.minutesLeft), 'about 45 minutes');
  assert.equal(leftLabel(status), '7 lessons and the phase test');
});

test('a stage needs its lessons and its phase tests', () => {
  const lessonsOnly = stageStatus(CORE_STAGES[0], { completedLessons: done([0]) });
  assert.equal(lessonsOnly.complete, false);
  assert.equal(leftLabel(lessonsOnly), 'the phase test');
  assert.equal(lessonsOnly.nextTest, 0);

  const testOnly = stageStatus(CORE_STAGES[0], { phaseTests: passed([0]) });
  assert.equal(testOnly.complete, false);
  assert.equal(testOnly.nextLesson, 'p00-l01');

  const both = stageStatus(CORE_STAGES[0], { completedLessons: done([0]), phaseTests: passed([0]) });
  assert.equal(both.complete, true);
});

test('a phase passed by test-out counts for its lessons but still needs its phase test', () => {
  const maths = CORE_STAGES[1];
  const skipped = { skippedPhases: { 1: {}, 2: {} } };
  assert.equal(stageStatus(maths, skipped).lessonsLeft, 0);
  assert.equal(stageStatus(maths, skipped).complete, false);
  assert.equal(stageStatus(maths, { ...skipped, phaseTests: passed([1, 2]) }).complete, true);
});

test('the next certificate moves on once a stage is earned, and ends after the last', () => {
  const one = { completedLessons: done([0]), phaseTests: passed([0]) };
  assert.equal(nextMilestone(one).stage.id, 2);
  assert.match(milestoneHtml(one), /Stage 2 certificate \(The maths toolkit\)/);
  assert.match(milestoneHtml(one), /1 of 7 stage certificates earned/);
  const all = { completedLessons: done([...Array(16).keys()]), phaseTests: passed([...Array(16).keys()]) };
  assert.equal(nextMilestone(all), null);
  assert.equal(milestoneHtml(all), '');
});

test('time labels are rounded and never say zero', () => {
  assert.equal(timeLabel(0), '');
  assert.equal(timeLabel(3), 'about 5 minutes');
  assert.equal(timeLabel(50), 'about 50 minutes');
  assert.equal(timeLabel(60), 'about 1 hour');
  assert.equal(timeLabel(380), 'about 6 hours');
});
