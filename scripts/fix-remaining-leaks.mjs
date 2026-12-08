#!/usr/bin/env node
/**
 * Fix remaining content leaks in specific lessons
 */
import fs from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const lessonsDir = join(__dirname, '..', 'lessons');

// p00-l06: remove src/sim/statevector.mjs and implementation details from Standard
const p00l06 = join(lessonsDir, 'p00-l06.md');
let content06 = fs.readFileSync(p00l06, 'utf-8');

content06 = content06.replace(
  'The simulator lives in `src/sim/statevector.mjs` and includes:\n- Complex number arithmetic (`Complex` class with `add()`, `multiply()`, `conjugate()`, `magnitude()`)\n- Single-qubit gates: X, Y, Z, H, S, T\n- Two-qubit gates: CNOT\n- Measurement simulation with `measure(numShots)`',
  'The simulator includes:\n- Complex number arithmetic (addition, multiplication, conjugate, magnitude)\n- Single-qubit gates: X, Y, Z, H, S, T\n- Two-qubit gates: CNOT\n- Measurement simulation with configurable shot count'
);

fs.writeFileSync(p00l06, content06);
console.log('Fixed p00-l06.md');

// p00-l07: fix Go deeper section to remove implementation details
const p00l07 = join(lessonsDir, 'p00-l07.md');
let content07 = fs.readFileSync(p00l07, 'utf-8');

const oldGoDeeperP00L07 = `The self-check mechanism (Lessons 1.1 and 2.1) is a **skip gate**: if \`score >= 0.7 * numQuestions\`, the learner gets a "Skip to Phase 3" button. Otherwise, they proceed to Lesson 1.2 or 2.2. The skip is recorded in localStorage (\`selfCheckPassed: { phase1: boolean, phase2: boolean }\`), and the roadmap page shows "Phase 1–2: Skipped" if both are true.`;

const newGoDeeperP00L07 = `The self-check mechanism (Lessons 1.1 and 2.1) is a **skip gate**: if you score 70% or better, you get a "Skip to Phase 3" button that lets you jump ahead. Otherwise, you proceed to the next lesson in that phase. The skip is recorded in your progress, and the roadmap page shows "Phase 1-2: Skipped" if both self-checks are passed.`;

content07 = content07.replace(oldGoDeeperP00L07, newGoDeeperP00L07);

const oldRoadmapP00L07 = `The roadmap page renders as a vertical flow diagram (SVG, generated from JSON data in \`src/data/roadmap.json\`). On desktop, it's a left-to-right timeline with branches. On mobile (≤768px), it stacks vertically. The "current phase" is highlighted based on the learner's progress (\`store.data.completedLessons\`). Clicking a phase navigates to its first lesson.`;

const newRoadmapP00L07 = `The roadmap page renders as a vertical flow diagram. On desktop, it's a left-to-right timeline with branches. On mobile (screens 768px and narrower), it stacks vertically. The current phase is highlighted based on your progress (which lessons you've completed). Clicking a phase navigates to its first lesson.`;

content07 = content07.replace(oldRoadmapP00L07, newRoadmapP00L07);

fs.writeFileSync(p00l07, content07);
console.log('Fixed p00-l07.md');

// p01-l01: fix Go deeper section to remove window.location.hash, localStorage
const p01l01 = join(lessonsDir, 'p01-l01.md');
let content0101 = fs.readFileSync(p01l01, 'utf-8');

content0101 = content0101.replace(
  `Passing threshold: 75% (6/8). If passed, the UI renders a "Skip to Phase 2" button (\`window.location.hash = '#/learn/p02-l01'\`), and localStorage records \`{selfCheckPassed: {phase1: true}}\`. The roadmap page shows "Phase 1: Skipped (self-check passed)".`,
  `Passing threshold: 75% (6/8). If passed, the UI renders a "Skip to Phase 2" button that navigates to the next phase. Your progress is recorded, and the roadmap page shows "Phase 1: Skipped (self-check passed)".`
);

fs.writeFileSync(p01l01, content0101);
console.log('Fixed p01-l01.md');

// p02-l01: fix Go deeper section to remove window.location.hash, localStorage
const p02l01 = join(lessonsDir, 'p02-l01.md');
let content0201 = fs.readFileSync(p02l01, 'utf-8');

content0201 = content0201.replace(
  `Passing threshold: 70% (7/10). If passed, UI renders "Skip to Phase 3" button (\`window.location.hash = '#/learn/p03-l01'\`), and localStorage records \`{selfCheckPassed: {phase2: true}}\`.`,
  `Passing threshold: 70% (7/10). If passed, UI renders "Skip to Phase 3" button that navigates directly to the next phase. Your progress is recorded, and you can jump straight to qubits.`
);

fs.writeFileSync(p02l01, content0201);
console.log('Fixed p02-l01.md');

console.log('\nAll content leaks fixed!');
