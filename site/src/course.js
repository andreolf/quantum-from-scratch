// Course structure shared by the views. Every phase starts with theory.
// The old "Can I skip this?" self-checks (p01-l01, p02-l01) are no longer
// numbered lessons: they are optional test-outs, opened from a button at the
// top of the phase's first lesson. Their ids stay the same so old quiz
// attempts and skips still count.
export const TEST_OUTS = {
  'p01-l01': { phase: 1, slug: '1', subject: 'complex numbers', first: 'p01-l02', next: 'p02-l02', nextName: 'Phase 2 (Linear algebra)', threshold: 0.75 },
  'p02-l01': { phase: 2, slug: '2', subject: 'linear algebra', first: 'p02-l02', next: 'p03-l01', nextName: 'Phase 3 (One qubit)', threshold: 0.70 }
};
export const TEST_OUT_BY_PHASE = { 1: 'p01-l01', 2: 'p02-l01' };

// Numbered lessons per phase (self-checks excluded)
export const PHASE_LESSON_COUNTS = [7, 10, 14, 14, 12, 12, 13, 10, 11, 15, 10, 12, 14, 15, 18, 6];
export const TOTAL_LESSONS = PHASE_LESSON_COUNTS.reduce((a, b) => a + b, 0); // 193
// Certificates issued before December 2026 counted the two self-checks
// (195 lessons, up to 20 extra points). Verification still accepts them.
export const LEGACY_MAX_LESSONS = 195;
export const LEGACY_TEST_OUT_POINTS = 20;

export const isTestOut = (id) => Object.prototype.hasOwnProperty.call(TEST_OUTS, id);
export const countsTowardCourse = (id) => /^p\d\d-l\d\d$/.test(id) && !isTestOut(id);

const pad = (n) => String(n).padStart(2, '0');
export function phaseLessonIds(phase) {
  const offset = TEST_OUT_BY_PHASE[phase] ? 1 : 0;
  return Array.from({ length: PHASE_LESSON_COUNTS[phase] }, (_, i) => `p${pad(phase)}-l${pad(i + 1 + offset)}`);
}
export const firstLessonOf = (phase) => phaseLessonIds(phase)[0];
export const allLessonIds = () => PHASE_LESSON_COUNTS.flatMap((_, p) => phaseLessonIds(p));

// Position of a lesson inside its phase, as shown to learners ("Lesson 1 of 10")
export function lessonPosition(id) {
  const m = /^p(\d+)-l(\d+)$/.exec(id || '');
  if (!m) return { phase: 0, num: 1, total: PHASE_LESSON_COUNTS[0] };
  const phase = parseInt(m[1], 10);
  const idx = phaseLessonIds(phase).indexOf(id);
  return { phase, num: idx >= 0 ? idx + 1 : parseInt(m[2], 10), total: PHASE_LESSON_COUNTS[phase] || 10 };
}
