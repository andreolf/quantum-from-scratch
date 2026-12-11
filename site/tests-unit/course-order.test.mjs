// Theory first: every phase opens with a teaching lesson, the old self-checks
// are optional test-outs outside the numbered order, and counts agree.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHASE_LESSON_COUNTS, TOTAL_LESSONS, TEST_OUTS, phaseLessonIds, allLessonIds, lessonPosition, countsTowardCourse, ELECTIVE_PHASE_LESSON_COUNTS, isElective } from '../src/course.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const pub = path.join(here, '../public');
const index = JSON.parse(fs.readFileSync(path.join(pub, 'course-index.json'), 'utf8'));
const lesson = (id) => JSON.parse(fs.readFileSync(path.join(pub, 'lessons', `${id}.json`), 'utf8'));
const QUIZ_FIRST = /^(this is a (quick )?quiz|this quiz|this self-check|can i skip|score \d+ of \d+)/i;

test('193 numbered lessons; the two self-checks are test-outs, not lessons', () => {
  assert.equal(TOTAL_LESSONS, 193);
  assert.deepEqual(Object.keys(TEST_OUTS).sort(), ['p01-l01', 'p02-l01']);
  const files = fs.readdirSync(path.join(pub, 'lessons')).filter(f => /^p\d\d-l\d\d\.json$/.test(f)).map(f => f.slice(0, 7));
  assert.equal(files.filter(countsTowardCourse).length, 193);
  assert.deepEqual(allLessonIds().sort(), files.filter(countsTowardCourse).sort());
});

test('course index matches: counts, first lesson, test-out entries', () => {
  const core = index.phases.filter(p => !p.elective);
  assert.equal(core.length, PHASE_LESSON_COUNTS.length);
  assert.equal(core.reduce((s, p) => s + p.lessonCount, 0), 193);
  core.forEach((p, i) => {
    assert.equal(p.lessonCount, PHASE_LESSON_COUNTS[i], `phase ${i} count`);
    assert.deepEqual(p.lessons.map(l => l.id), phaseLessonIds(i), `phase ${i} order`);
    assert.equal(p.firstLesson, phaseLessonIds(i)[0]);
    assert.ok(!p.lessons.some(l => TEST_OUTS[l.id]), `phase ${i} lists no test-out`);
  });
  assert.equal(index.phases[1].testOut.href, '#/test-out/1');
  assert.equal(index.phases[2].testOut.href, '#/test-out/2');
});

test('the optional phase is marked elective, matches its files, and stays out of the course count', () => {
  const electives = index.phases.filter(p => p.elective);
  assert.deepEqual(electives.map(p => p.id), Object.keys(ELECTIVE_PHASE_LESSON_COUNTS).map(Number));
  const files = fs.readdirSync(path.join(pub, 'lessons')).filter(f => /^p\d\d-l\d\d\.json$/.test(f)).map(f => f.slice(0, 7));
  for (const p of electives) {
    assert.equal(p.lessonCount, ELECTIVE_PHASE_LESSON_COUNTS[p.id]);
    const ids = files.filter(f => f.startsWith(`p${String(p.id).padStart(2, '0')}-`)).sort();
    assert.deepEqual(p.lessons.map(l => l.id), ids);
    ids.forEach((id, i) => {
      assert.equal(isElective(id), true);
      assert.equal(countsTowardCourse(id), false);
      const l = lesson(id);
      assert.equal(l.prev ?? undefined, ids[i - 1], `${id} prev`);
      assert.equal(l.next ?? undefined, ids[i + 1], `${id} next`);
      assert.ok(Array.isArray(l.beginnerQuiz) && l.beginnerQuiz.length >= 3, `${id} has a Beginner quiz`);
    });
  }
});

test('every numbered lesson has a Beginner quiz in plain words', () => {
  for (const id of allLessonIds()) {
    const q = lesson(id).beginnerQuiz;
    assert.ok(Array.isArray(q) && q.length >= 3, `${id} has a Beginner quiz`);
    for (const item of q) {
      assert.ok(!/\$/.test(JSON.stringify(item)), `${id} Beginner quiz has no formulas`);
      assert.ok(item.correct >= 0 && item.correct < item.options.length);
    }
  }
});

test('the first item of every phase is theory, not a quiz or self-check', () => {
  for (let p = 0; p < PHASE_LESSON_COUNTS.length; p++) {
    const l = lesson(phaseLessonIds(p)[0]);
    assert.ok(!/skip|self-check|quiz|test out/i.test(l.title), `phase ${p} opens with "${l.title}"`);
    for (const sec of ['like5', 'standard']) {
      const first = (l[sec] || '').replace(/<[^>]+>/g, ' ').trim().split(/\n/)[0];
      assert.ok(!QUIZ_FIRST.test(first), `phase ${p} ${sec} opens with a quiz: ${first.slice(0, 60)}`);
    }
  }
});

test('Previous/Next run through numbered lessons only, phase to phase', () => {
  const ids = allLessonIds();
  ids.forEach((id, i) => {
    const l = lesson(id);
    assert.equal(l.prev ?? undefined, ids[i - 1], `${id} prev`);
    assert.equal(l.next ?? undefined, ids[i + 1], `${id} next`);
  });
  for (const id of Object.keys(TEST_OUTS)) {
    const l = lesson(id);
    assert.equal(l.testOut, true);
    assert.equal(l.prev ?? undefined, undefined); assert.equal(l.next ?? undefined, undefined);
  }
});

test('lesson numbers shown to learners skip the test-outs', () => {
  assert.deepEqual(lessonPosition('p01-l02'), { phase: 1, num: 1, total: 10 });
  assert.deepEqual(lessonPosition('p01-l11'), { phase: 1, num: 10, total: 10 });
  assert.deepEqual(lessonPosition('p02-l02'), { phase: 2, num: 1, total: 14 });
  assert.deepEqual(lessonPosition('p03-l01'), { phase: 3, num: 1, total: 14 });
});

test('lesson text points at the renumbered lessons', () => {
  const md = (id) => fs.readFileSync(path.join(here, '../../lessons', `${id}.md`), 'utf8');
  assert.match(md('p04-l01'), /\[Lesson 2\.8\]\(#\/learn\/p02-l09\)/);
  assert.match(md('p09-l02'), /\[Lesson 1\.9\]\(#\/learn\/p01-l10\)/);
  assert.doesNotMatch(md('p00-l07'), /Lessons? [12]\.1 /);
});
