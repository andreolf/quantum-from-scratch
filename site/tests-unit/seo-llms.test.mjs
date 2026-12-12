// Tests for the plain-text copies of the course written for AI assistants
// (scripts/seo/extras/llms.mjs): figure stripping, Markdown clean-up, the
// lesson and glossary files, and llms.txt.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  figureToText, cleanMarkdown, shiftHeadings, quizMarkdown, lessonMarkdown, labIds,
  normaliseTerms, termsFromSource, glossaryMarkdown, courseCounts, llmsTxt, fullText,
} from '../scripts/seo/extras/llms.mjs';

const SITE = 'https://example.test';
const opts = { site: SITE, siteName: 'Test Course', lessonIds: new Set(['p01-l02', 'p01-l03']), routes: new Set(['/glossary']), titles: new Map([['p01-l02', 'First'], ['p01-l03', 'Second']]) };

test('figureToText: inline SVG gives caption and aria-label, no markup', () => {
  const out = figureToText('<figure class="qfs-figure"><svg viewBox="0 0 1 1" role="img" aria-label="A bit is 0 or 1"><rect width="1"/><text>0</text></svg><figcaption>A bit holds 0 or 1.</figcaption></figure>', SITE);
  assert.equal(out, '**Figure:** A bit holds 0 or 1. Picture: A bit is 0 or 1.');
});

test('figureToText: diagram image gives caption, alt and an absolute link', () => {
  const out = figureToText('<figure><a href="diagrams/x.svg"><img src="diagrams/x.svg" alt="Two arrows &amp; a circle" width="8"></a><figcaption>Quarter turn</figcaption></figure>', SITE);
  assert.equal(out, '**Figure:** Quarter turn. Picture: Two arrows & a circle. ([image](https://example.test/diagrams/x.svg))');
});

test('figureToText: nothing to say gives an empty string', () => {
  assert.equal(figureToText('<figure><svg><path d="M0 0"/></svg></figure>'), '');
});

test('cleanMarkdown: strips figures, labs, videos and inline HTML', () => {
  const md = [
    'Intro <small>↗</small> text.',
    '<figure><svg aria-label="Pic"><path d="M0 0"/></svg><figcaption>Cap</figcaption></figure>',
    '<div id="grover-lab"></div>',
    '<div class="lab-embed" id="bloch-sphere-lab">\n  <p><strong>Lab L02: Bloch sphere</strong></p>\n  <p><em>Use <a href="https://q.example/">Quirk</a> <small>↗</small>.</em></p>\n</div>',
    '<div class="video-embed" style="x">\n  <iframe src="https://www.youtube-nocookie.com/embed/abc_123" title="A talk" allowfullscreen>\n  </iframe>\n</div>',
    'End.',
  ].join('\n\n');
  const out = cleanMarkdown(md, { ...opts, pageUrl: `${SITE}/learn/p01-l02/` });
  assert.doesNotMatch(out, /<\/?[a-z]/i);
  assert.match(out, /^Intro text\.$/m);
  assert.match(out, /^\*\*Figure:\*\* Cap\. Picture: Pic\.$/m);
  assert.match(out, /^\*\*Interactive lab:\*\* Grover\. It runs in the browser on the lesson page: https:\/\/example\.test\/learn\/p01-l02\/$/m);
  assert.match(out, /^\*\*Interactive lab:\*\* Lab L02: Bloch sphere\./m);
  assert.match(out, /^Video: \[A talk\]\(https:\/\/www\.youtube\.com\/watch\?v=abc_123\)$/m);
  assert.doesNotMatch(out, /\n{3,}/);
});

test('cleanMarkdown: a lab is mentioned once per lesson', () => {
  const seenLabs = new Set();
  const a = cleanMarkdown('<div id="grover-lab"></div>\n\nText', { ...opts, seenLabs });
  const b = cleanMarkdown('<div id="grover-lab"></div>\n\nMore', { ...opts, seenLabs });
  assert.match(a, /Interactive lab/);
  assert.equal(b, 'More');
});

test('cleanMarkdown: keeps maths and code blocks exactly', () => {
  const md = 'So $|\\psi\\rangle = \\alpha|0\\rangle$ and $$\\sum_{i<j} J_{ij} Z_i Z_j$$\n\n```python\n# a comment\nx = "<div id=\\"x-lab\\"></div>"  # [a](#/learn/p01-l02)\n```\n\n## After';
  const out = cleanMarkdown(md, opts);
  assert.ok(out.includes('$|\\psi\\rangle = \\alpha|0\\rangle$'));
  assert.ok(out.includes('$$\\sum_{i<j} J_{ij} Z_i Z_j$$'));
  assert.ok(out.includes('```python\n# a comment\nx = "<div id=\\"x-lab\\"></div>"  # [a](#/learn/p01-l02)\n```'));
  assert.ok(out.endsWith('### After'));
});

test('cleanMarkdown: links between lessons point at the .md copies', () => {
  const out = cleanMarkdown('[a](#/learn/p01-l03) [b](#/learn/p01-l01) [c](#/glossary) [d](#/progress) [e](#) [f](https://x.example/y) ![g](diagrams/z.svg)', opts);
  assert.equal(out, '[a](https://example.test/learn/p01-l03.md) [b](https://example.test/#/learn/p01-l01) [c](https://example.test/glossary/) [d](https://example.test/#/progress) e [f](https://x.example/y) ![g](https://example.test/diagrams/z.svg)');
});

test('shiftHeadings: pushes headings down, stops at six, skips code', () => {
  assert.equal(shiftHeadings('# a\n\n###### b\n\n```\n# c\n```\n#hashtag', 1), '## a\n\n###### b\n\n```\n# c\n```\n#hashtag');
});

test('labIds: finds the embedded labs', () => {
  assert.deepEqual(labIds('<div id="grover-lab"></div> <div class="lab-embed" id="shor-15-lab"><p>x</p></div> <div id="other"></div>'), ['grover', 'shor-15']);
});

test('quizMarkdown: options, correct answer and explanation', () => {
  const out = quizMarkdown([
    { question: 'What is $1+1$?', options: ['1', '2', '3'], correct: 1, explanation: 'Because\nit is.' },
    { question: 'No options' },
  ]);
  assert.equal(out, '1. What is $1+1$?\n   - A. 1\n   - B. 2\n   - C. 3\n\n   **Answer:** B. 2\n\n   **Why:** Because it is.\n\n2. No options');
});

const lesson = {
  id: 'p01-l02', title: 'First', phase: 1, phaseName: 'Complex numbers', num: 1, total: 10, prevId: null, nextId: 'p01-l03',
  like5: 'Plain words.\n\n<figure><svg aria-label="Pic"></svg><figcaption>Cap</figcaption></figure>',
  standard: '## Heading\n\nFull text, see [next](#/learn/p01-l03).',
  deeper: 'Deeper text.',
  beginnerQuiz: [{ question: 'Easy?', options: ['Yes', 'No'], correct: 0, explanation: 'It is.' }],
  quiz: [{ question: 'Hard?', options: ['Yes', 'No'], correct: 1, explanation: 'It is not.' }],
};

test('lessonMarkdown: title, position, canonical URL, sections and quiz', () => {
  const out = lessonMarkdown(lesson, opts);
  const headings = out.split('\n').filter((l) => /^#+ /.test(l));
  assert.deepEqual(headings, ['# First', '## In plain words', '## The full version', '### Heading', '## Go deeper', '## Quiz', '### Beginner questions', '### Advanced questions']);
  assert.match(out, /^Phase 1: Complex numbers, lesson 1 of 10\. Part of Test Course/m);
  assert.match(out, /^Canonical URL: https:\/\/example\.test\/learn\/p01-l02\/$/m);
  assert.match(out, /^Next: \[Second\]\(https:\/\/example\.test\/learn\/p01-l03\.md\)$/m);
  assert.match(out, /\*\*Answer:\*\* B\. No/);
  assert.doesNotMatch(out, /<[a-z]|undefined|null/);
  assert.ok(out.endsWith('\n') && !out.endsWith('\n\n'));
});

test('lessonMarkdown: no Advanced text means "Go deeper" becomes the full version; no quiz, no heading', () => {
  const out = lessonMarkdown({ ...lesson, standard: '', quiz: [], beginnerQuiz: undefined }, opts);
  assert.match(out, /## The full version\n\nDeeper text\./);
  assert.doesNotMatch(out, /## Go deeper|## Quiz/);
});

test('glossary: rows or objects, read from source without running the file', () => {
  const src = "import { store } from '../store.js';\nconst TERMS = [\n  ['Qubit', 'The unit, it\\'s small.', 'p01-l02'],\n  ['Gate', 'An operation.', 'p09-l99']\n];\nexport function render() { localStorage.x = 1; }\n";
  const terms = termsFromSource(src);
  assert.deepEqual(terms, [{ term: 'Qubit', definition: "The unit, it's small.", lessonId: 'p01-l02' }, { term: 'Gate', definition: 'An operation.', lessonId: 'p09-l99' }]);
  assert.deepEqual(termsFromSource('const x = 1;'), []);
  assert.deepEqual(normaliseTerms([{ term: 'A', definition: 'B' }, { term: 'no definition' }, null]).map((t) => t.term), ['A']);
  const out = glossaryMarkdown(terms, opts);
  assert.match(out, /^2 terms of quantum computing/m);
  assert.match(out, /## Qubit\n\nThe unit, it's small\.\n\nTaught in: \[First\]\(https:\/\/example\.test\/learn\/p01-l02\.md\)/);
  assert.match(out, /## Gate\n\nAn operation\.\n$/);
});

const STAGES = [
  { id: 1, title: 'Maths', phases: [1], promise: 'Know the maths.' },
  { id: 2, title: 'Extras', phases: [16], optional: true, promise: 'Optional reading.' },
];
const PHASE_NAMES = Object.assign([], { 1: 'Complex numbers', 16: 'Electives' });
const lessons = [
  lesson,
  { ...lesson, id: 'p01-l03', title: 'Second', num: 2, prevId: 'p01-l02', nextId: null, standard: 'Text <div id="grover-lab"></div>' },
  { ...lesson, id: 'p16-l01', title: 'Extra', phase: 16, phaseName: 'Electives', num: 1, total: 1, prevId: null, nextId: null, quiz: [], beginnerQuiz: [] },
];

test('courseCounts: every number comes from the data', () => {
  const c = courseCounts({ lessons, STAGES, diagrams: [{}, {}], terms: [{}, {}, {}] });
  assert.deepEqual(c, { lessons: 3, coreLessons: 2, electiveLessons: 1, corePhases: 1, coreStages: 1, bothModes: 3, withQuiz: 2, questions: 4, labs: 1, diagrams: 2, terms: 3 });
  assert.equal(courseCounts({ lessons, STAGES }).diagrams, null);
});

test('llmsTxt: follows the llms.txt layout and states only counted facts', () => {
  const counts = courseCounts({ lessons, STAGES, diagrams: [{}, {}], terms: [{}, {}, {}] });
  const pages = [
    { route: '/learn/p01-l02', kind: 'lesson', title: 'First | Test Course' },
    { route: '/glossary', kind: 'glossary', title: 'Glossary | Test Course', description: 'Terms.' },
    { route: '/glossary/qubit', kind: 'glossary-term', title: 'Qubit' },
  ];
  const out = llmsTxt({
    site: SITE, siteName: 'Test Course', repo: 'https://git.example/repo', STAGES, PHASE_NAMES, lessons, pages, counts,
    fullFiles: [{ file: 'llms-full.txt', label: 'Whole course', note: 'all lessons', bytes: 1024 * 1024 }], glossary: true,
    label: (p) => p.title.replace(' | Test Course', ''),
  });
  const lines = out.split('\n');
  assert.equal(lines[0], '# Test Course');
  assert.equal(lines[1], '');
  assert.ok(lines[2].startsWith('> '));
  assert.match(lines[2], /2 lessons in 1 phase, plus 1 optional elective lesson\./);
  assert.equal(lines.filter((l) => l.startsWith('# ')).length, 1);
  // No heading between the summary and the first H2, and only H2 after that.
  assert.deepEqual(lines.filter((l) => /^#{2,} /.test(l)), ['## Whole course', '## Phase 1: Complex numbers', '## Phase 16: Electives', '## Pages of the site', '## Source']);
  assert.match(out, /Every lesson has both\./);
  assert.match(out, /4 questions with answers and explanations\. 2 of the 3 lessons have a quiz\./);
  assert.match(out, /1 interactive lab, 2 diagrams, a glossary of 3 terms\./);
  assert.match(out, /^- \[Whole course\]\(https:\/\/example\.test\/llms-full\.txt\): all lessons \(1\.0 MB\)$/m);
  assert.match(out, /^- \[First\]\(https:\/\/example\.test\/learn\/p01-l02\.md\)$/m);
  assert.match(out, /^Optional stage, Extras\. 1 lesson\. Optional reading\.$/m);
  assert.match(out, /^- \[Glossary\]\(https:\/\/example\.test\/glossary\/\): Terms\.$/m);
  assert.doesNotMatch(out, /glossary\/qubit|undefined|null|NaN|!/);
  // Every list item under an H2 is a link.
  const firstH2 = lines.findIndex((l) => l.startsWith('## '));
  for (const l of lines.slice(firstH2)) if (l.startsWith('- ')) assert.match(l, /^- \[[^\]]+\]\(https?:\/\/[^)\s]+\)(: .+)?$/);
});

test('llmsTxt: works with no other pages, no glossary and no diagrams', () => {
  const counts = courseCounts({ lessons, STAGES });
  const out = llmsTxt({ site: SITE, siteName: 'Test Course', repo: 'https://git.example/repo', STAGES, PHASE_NAMES, lessons, pages: [], counts });
  assert.doesNotMatch(out, /## Whole course|diagram|glossary|undefined|null/i);
  assert.match(out, /## Pages of the site\n\n- \[Home\]/);
});

test('fullText: phases as headings, lessons pushed one level down', () => {
  const docs = new Map(lessons.map((l) => [l.id, lessonMarkdown(l, opts)]));
  const out = fullText(lessons, docs, { title: 'All of it', intro: 'Intro.', PHASE_NAMES });
  assert.deepEqual(out.split('\n').filter((l) => /^# /.test(l)), ['# All of it', '# Phase 1: Complex numbers', '# Phase 16: Electives']);
  assert.deepEqual(out.split('\n').filter((l) => /^## /.test(l)), ['## First', '## Second', '## Extra']);
});

test('robots.txt: nothing is blocked and the sitemap is named', () => {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const robots = fs.readFileSync(path.join(here, '..', 'public', 'robots.txt'), 'utf8');
  const rules = robots.split('\n').filter((l) => /^(allow|disallow)\s*:/i.test(l));
  assert.ok(rules.length > 0);
  for (const r of rules) assert.equal(r, 'Allow: /');
  assert.match(robots, /^User-agent: \*\nAllow: \/$/m);
  assert.match(robots, /^Sitemap: https:\/\/quantumfromscratch\.com\/sitemap\.xml$/m);
  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']) {
    assert.match(robots, new RegExp(`^User-agent: ${bot}$`, 'm'));
  }
  // Every group of user agents ends with its own Allow line.
  for (const group of robots.split(/\n\s*\n/).filter((g) => /^User-agent:/m.test(g))) assert.match(group, /\nAllow: \/$/);
});
