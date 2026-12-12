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

// Optional phases after the capstone. Their lessons give points but are not
// needed for the certificate and have no phase test.
export const ELECTIVE_PHASE_LESSON_COUNTS = { 16: 9 };
export const isElectivePhase = (phase) => Object.prototype.hasOwnProperty.call(ELECTIVE_PHASE_LESSON_COUNTS, phase);
export const isElective = (id) => {
  const m = /^p(\d\d)-l\d\d$/.exec(id || '');
  return !!m && isElectivePhase(parseInt(m[1], 10));
};
const lessonCountOf = (phase) => PHASE_LESSON_COUNTS[phase] ?? ELECTIVE_PHASE_LESSON_COUNTS[phase] ?? 0;

// Phase names, indexed by phase number. The one list shared by the views and
// by the build scripts that write the static pages.
export const PHASE_NAMES = [
  'Orientation', 'Complex numbers', 'Linear algebra', 'One qubit', 'Single-qubit gates', 'Many qubits and circuits',
  'Entanglement', 'Interference and first algorithms', 'Grover\'s search', 'QFT, phase estimation and Shor',
  'Noise and decoherence', 'Error correction', 'Hardware', 'The quantum software stack', 'Quantum and cryptography',
  'Capstone', 'Applications and frontiers',
];

// The 16 phases grouped into stages, so the path through the course is
// visible at a glance. Each stage has one plain promise.
export const STAGES = [
  { id: 1, title: 'Orientation', phases: [0], promise: 'Know what a quantum computer is, what it is not, and how to read a headline about one.' },
  { id: 2, title: 'The maths toolkit', phases: [1, 2], promise: 'Be comfortable with complex numbers, vectors and matrices. Skip it if you already are.' },
  { id: 3, title: 'Qubits and circuits', phases: [3, 4, 5], promise: 'Describe a qubit, apply gates to it and read a circuit diagram.' },
  { id: 4, title: 'Quantum effects and algorithms', phases: [6, 7, 8, 9], promise: 'Explain entanglement and interference, then follow Grover and Shor step by step.' },
  { id: 5, title: 'Real machines', phases: [10, 11, 12], promise: 'Understand why hardware is noisy, how error correction fights back and what today\'s machines can do.' },
  { id: 6, title: 'Software and security', phases: [13, 14], promise: 'Write and run circuits with real tools, and know what quantum means for cryptography.' },
  { id: 7, title: 'Capstone', phases: [15], promise: 'Build and explain a circuit of your own, then collect your certificate.' },
  { id: 8, title: 'Electives', phases: [16], optional: true, promise: 'Optional: what quantum computers are for, and where the field is heading. Not needed for the certificate.' }
];
export const stageOfPhase = (phase) => STAGES.find(s => s.phases.includes(phase)) || null;

export const isTestOut = (id) => Object.prototype.hasOwnProperty.call(TEST_OUTS, id);
export const countsTowardCourse = (id) => /^p\d\d-l\d\d$/.test(id) && !isTestOut(id) && !isElective(id);

const pad = (n) => String(n).padStart(2, '0');
export function phaseLessonIds(phase) {
  const offset = TEST_OUT_BY_PHASE[phase] ? 1 : 0;
  return Array.from({ length: lessonCountOf(phase) }, (_, i) => `p${pad(phase)}-l${pad(i + 1 + offset)}`);
}
export const firstLessonOf = (phase) => phaseLessonIds(phase)[0];
export const allLessonIds = () => PHASE_LESSON_COUNTS.flatMap((_, p) => phaseLessonIds(p));

// Position of a lesson inside its phase, as shown to learners ("Lesson 1 of 10")
export function lessonPosition(id) {
  const m = /^p(\d+)-l(\d+)$/.exec(id || '');
  if (!m) return { phase: 0, num: 1, total: PHASE_LESSON_COUNTS[0] };
  const phase = parseInt(m[1], 10);
  const idx = phaseLessonIds(phase).indexOf(id);
  return { phase, num: idx >= 0 ? idx + 1 : parseInt(m[2], 10), total: lessonCountOf(phase) || 10 };
}
