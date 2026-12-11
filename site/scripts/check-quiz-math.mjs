#!/usr/bin/env node
// Checks the maths in every quiz, test-out and phase test.
// Maths is written as LaTeX between dollar signs. This fails when a formula
// does not parse, when dollar signs are unbalanced, or when maths is still
// typed as plain Unicode (⟨ψ|φ⟩, √2, x²) instead of LaTeX.
// Usage: node scripts/check-quiz-math.mjs [filter ...]   e.g. p02- phase-03
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import katex from 'katex';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../../lessons');
const phaseTestsDir = path.join(__dirname, '../../docs/phase-tests');
const filters = process.argv.slice(2);

const PLAIN_MATHS = /[⟨⟩⊗†ℂℝℤℕ∑∏∫√‖∈∞∂≡≢⌊⌋⌈⌉αβγδεθλμπρσφχψωΓΔΘΛΣΦΨΩ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵀʳᵏⁱ₀₁₂₃₄₅₆₇₈₉ₖₙₓᵢⱼ½]/u;

function checkString(text, where, errors) {
  if (typeof text !== 'string') return;
  const literal = text.replace(/\\\$/g, '');
  if ((literal.match(/\$/g) || []).length % 2) errors.push(`${where}: unbalanced $ in "${text}"`);
  const outside = literal.replace(/\$([^$\n]+?)\$/g, (m, tex) => {
    try {
      katex.renderToString(tex, { throwOnError: true });
    } catch (e) {
      errors.push(`${where}: KaTeX cannot parse "${tex}": ${e.message}`);
    }
    return ' ';
  });
  const m = outside.match(PLAIN_MATHS);
  if (m) errors.push(`${where}: plain-text maths "${m[0]}" outside $...$ in "${text}"`);
}

function checkQuestions(questions, file, errors) {
  questions.forEach((q, i) => {
    const where = `${file} Q${i + 1}`;
    checkString(q.question, `${where} question`, errors);
    (q.options || []).forEach((o, j) => checkString(o, `${where} option ${j + 1}`, errors));
    checkString(q.explanation, `${where} explanation`, errors);
  });
}

// A Beginner quiz is plain words: no formulas, at least three questions,
// each with three or more options, one correct index and an explanation.
function checkBeginnerQuiz(content, file, errors) {
  const match = content.match(/---BEGINNER-QUIZ---\s*\n([\s\S]*?)\n---END-BEGINNER-QUIZ---/);
  if (!match) {
    if (content.includes('---BEGINNER-QUIZ---')) errors.push(`${file}: Beginner quiz has no ---END-BEGINNER-QUIZ--- line`);
    return;
  }
  beginnerQuizzes++;
  let questions;
  try {
    questions = JSON.parse(match[1].trim());
  } catch (e) {
    errors.push(`${file}: Beginner quiz JSON does not parse: ${e.message}`);
    return;
  }
  if (!Array.isArray(questions) || questions.length < 3) errors.push(`${file}: Beginner quiz needs at least 3 questions`);
  (Array.isArray(questions) ? questions : []).forEach((q, i) => {
    const where = `${file} Beginner Q${i + 1}`;
    const options = Array.isArray(q.options) ? q.options : [];
    if (typeof q.question !== 'string' || !q.question.trim()) errors.push(`${where}: no question text`);
    if (options.length < 3) errors.push(`${where}: needs at least 3 options`);
    if (new Set(options).size !== options.length) errors.push(`${where}: repeated option`);
    if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= options.length) errors.push(`${where}: "correct" is not an option index`);
    if (typeof q.explanation !== 'string' || !q.explanation.trim()) errors.push(`${where}: no explanation`);
    [q.question, ...options, q.explanation].forEach(text => {
      if (typeof text !== 'string') return;
      if (text.includes('$')) errors.push(`${where}: Beginner quizzes use plain words, no $ formulas or prices: "${text}"`);
      const m = text.match(PLAIN_MATHS);
      if (m) errors.push(`${where}: maths symbol "${m[0]}" in a Beginner quiz: "${text}"`);
    });
  });
}

const errors = [];
let files = 0;
let beginnerQuizzes = 0;
const wanted = name => !filters.length || filters.some(f => name.includes(f));

for (const file of fs.readdirSync(lessonsDir).filter(f => /^p\d\d-l\d\d\.md$/.test(f)).sort()) {
  if (!wanted(file)) continue;
  const content = fs.readFileSync(path.join(lessonsDir, file), 'utf-8');
  const match = content.match(/---QUIZ---\s*\n([\s\S]*?)(?:\n---END-QUIZ---|$)/);
  if (!match) continue;
  files++;
  try {
    checkQuestions(JSON.parse(match[1].trim()), file, errors);
  } catch (e) {
    errors.push(`${file}: quiz JSON does not parse: ${e.message}`);
  }
  checkBeginnerQuiz(content, file, errors);
}

for (const file of fs.readdirSync(phaseTestsDir).filter(f => f.endsWith('.json')).sort()) {
  if (!wanted(file)) continue;
  files++;
  try {
    checkQuestions(JSON.parse(fs.readFileSync(path.join(phaseTestsDir, file), 'utf-8')).questions, file, errors);
  } catch (e) {
    errors.push(`${file}: JSON does not parse: ${e.message}`);
  }
}

errors.forEach(e => console.error(`✗ ${e}`));
console.log(`${files} quiz files checked (${beginnerQuizzes} Beginner quizzes), ${errors.length} problem(s)`);
process.exit(errors.length ? 1 : 0);
