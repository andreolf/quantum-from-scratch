// Course structure - will be populated by build script
export const course = {
  version: '1.0.0',
  title: 'Quantum from Scratch',
  totals: {
    phases: 16,
    lessons: 195,
    release1Phases: 10, // 0-9
    release1Lessons: 120
  },
  phases: []
};

// Populated at build time by scripts/build-lessons.mjs
export const allLessons = {};
export const full = {}; // lessons with full content

// Phase structure template:
// {
//   id: 'p00',
//   num: 0,
//   title: 'Orientation',
//   lessons: 7,
//   release: 1,
//   description: 'What quantum computing is, the roadmap, and your toolkit.',
//   items: [
//     { id: '0.1', title: 'What a quantum computer is (and isn\'t)', minutes: 10, full: true },
//     ...
//   ]
// }

// Lesson structure template:
// {
//   id: '0.1',
//   phase: 'p00',
//   title: 'What a quantum computer is (and isn\'t)',
//   minutes: 10,
//   full: true,
//   depths: {
//     standard: { html: '...', summary: '...' },
//     like5: { html: '...', summary: '...' },
//     deeper: { html: '...', summary: '...' }
//   },
//   quiz: [ /* quiz questions */ ],
//   lab: null | 'bloch' | 'circuit' | ...
// }
