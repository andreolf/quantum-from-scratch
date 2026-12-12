// Plain-text copies of the course for AI assistants and their crawlers:
//
//   /llms.txt            index in the llms.txt format (llmstxt.org): what the course is, then links
//   /learn/<id>.md       one clean Markdown file per lesson (both explanations and the quiz with answers)
//   /llms-full.txt       the whole course in one file (split per stage as /llms-stage-N.txt when too big)
//   /glossary.md         every glossary term and its definition
//
// Runs after the pages are written (see prerender.mjs). Every number in llms.txt is counted from the
// data, never typed in. The functions above `run` are pure and tested in tests-unit/seo-llms.test.mjs.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';

const REPO = 'https://github.com/andreolf/quantum-from-scratch';
// Above this size the full text is split into one file per stage.
export const FULL_TEXT_LIMIT = 3 * 1024 * 1024;

const LAB_RE = /<div[^>]*\bid="([a-z0-9-]+)-lab"[^>]*>([\s\S]*?)<\/div>/g;
const CODE_FENCE = /(```[\s\S]*?```)/;

const decode = (s) => String(s)
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
const plain = (html) => decode(String(html).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const attr = (html, name) => {
  const m = new RegExp(`\\b${name}="([^"]*)"`).exec(html);
  return m ? decode(m[1]).replace(/\s+/g, ' ').trim() : '';
};
const sentence = (s) => (/[.!?…:]$/.test(s) ? s : `${s}.`);
const absolute = (site, file) => (/^[a-z][a-z0-9+.-]*:/i.test(file) ? file : `${site}/${file.replace(/^\.?\/+/, '')}`);

// figureToText('<figure>…</figure>') -> one line of text: the caption, then the description of the
// picture (the alt of an <img>, or the aria-label of an inline <svg>) and a link to the image file if any.
export function figureToText(figure, site = '') {
  const cap = /<figcaption[^>]*>([\s\S]*?)<\/figcaption>/.exec(figure);
  const caption = cap ? plain(cap[1]) : '';
  const img = /<img\b[^>]*>/.exec(figure);
  const svg = /<svg\b[^>]*>/.exec(figure);
  const description = img ? attr(img[0], 'alt') : svg ? attr(svg[0], 'aria-label') : '';
  const src = img ? attr(img[0], 'src') : '';
  const parts = [];
  if (caption) parts.push(sentence(caption));
  if (description && description !== caption) parts.push(`Picture: ${sentence(description)}`);
  if (!parts.length) return '';
  return `**Figure:** ${parts.join(' ')}${src ? ` ([image](${absolute(site, src)}))` : ''}`;
}

// A video embed becomes a link to the video.
function videoToText(block) {
  const iframe = /<iframe\b[^>]*>/.exec(block);
  if (!iframe) return '';
  const src = attr(iframe[0], 'src');
  if (!src) return '';
  const yt = /youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/.exec(src);
  const url = yt ? `https://www.youtube.com/watch?v=${yt[1]}` : src;
  return `Video: [${attr(iframe[0], 'title') || 'watch the video'}](${url})`;
}

const labName = (id) => id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

// labIds(markdown) -> ids of the interactive labs a text embeds ('grover', 'bloch-sphere', …).
export function labIds(markdown) {
  return [...String(markdown || '').matchAll(LAB_RE)].map((m) => m[1]);
}

// shiftHeadings(md, by): '## x' -> '### x' and so on (never past ######). Code blocks are left alone.
export function shiftHeadings(markdown, by = 1) {
  if (!by) return String(markdown);
  return String(markdown).split(CODE_FENCE).map((part, i) => (i % 2 ? part
    : part.replace(/^(#{1,6})(?=\s)/gm, (m, h) => '#'.repeat(Math.min(6, h.length + by))))).join('');
}

// cleanMarkdown(md, opts) -> the lesson text as plain Markdown. Figures become one line of text, lab
// placeholders become a one-line note (once per lab), video embeds become links, the few inline HTML tags
// become Markdown, and '#/…' links become absolute URLs (lessons point at their .md copy). $maths$ and
// code blocks are kept exactly as written.
//   opts.site        origin for absolute links, no trailing slash
//   opts.lessonIds   Set of lesson ids that have a .md copy
//   opts.routes      Set of routes that exist as static pages ('/glossary')
//   opts.pageUrl     URL of the lesson page, named in the lab note
//   opts.seenLabs    Set shared between the texts of one lesson, so each lab is mentioned once
//   opts.shift       how far to push headings down (default 1: the text sits under an H2)
export function cleanMarkdown(markdown, opts = {}) {
  const { site = '', lessonIds = new Set(), routes = new Set(), pageUrl = '', seenLabs = new Set(), shift = 1 } = opts;
  const target = (route) => {
    const clean = route.replace(/\/+$/, '');
    const lesson = /^\/learn\/([a-z0-9-]+)$/.exec(clean);
    if (lesson && lessonIds.has(lesson[1])) return `${site}/learn/${lesson[1]}.md`;
    if (clean === '') return `${site}/`;
    return routes.has(clean) ? `${site}${clean}/` : `${site}/#${clean}`;
  };
  const prose = (text) => text
    .replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/g, (m) => `\n\n${figureToText(m, site)}\n\n`)
    .replace(/<div[^>]*\bclass="[^"]*\bvideo-embed\b[^"]*"[^>]*>[\s\S]*?<\/div>/g, (m) => `\n\n${videoToText(m)}\n\n`)
    .replace(LAB_RE, (m, id, inner) => {
      if (seenLabs.has(id)) return '\n\n';
      seenLabs.add(id);
      const title = /<strong>([\s\S]*?)<\/strong>/.exec(inner);
      const name = title ? plain(title[1]) : labName(id);
      return `\n\n**Interactive lab:** ${sentence(name)} It runs in the browser${pageUrl ? ` on the lesson page: ${pageUrl}` : ' on the lesson page.'}\n\n`;
    })
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/g, (m) => videoToText(m))
    .replace(/[ \t]*<small>\s*↗\s*<\/small>/g, '')
    .replace(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (m, href, label) => `[${plain(label)}](${decode(href)})`)
    .replace(/<\/?(?:strong|b)>/g, '**')
    .replace(/<\/?(?:em|i)>/g, '*')
    .replace(/<sup>([\s\S]*?)<\/sup>/g, '^($1)')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<\/?p\b[^>]*>/g, '\n\n')
    .replace(/<\/?(?:div|span|small|figure|figcaption|iframe|section|sub|sup|u)\b[^>]*>/g, '')
    // A link that goes nowhere ('[certificate.pdf](#)') keeps its text only.
    .replace(/\[([^\]]+)\]\(#\)/g, '$1')
    .replace(/\]\(#(\/[^)\s]*)\)/g, (m, route) => `](${target(route)})`)
    .replace(/(!?\[[^\]]*\])\((?![#/]|[a-z][a-z0-9+.-]*:)([^)\s]+)\)/gi, (m, label, file) => `${label}(${absolute(site, file)})`);
  const out = String(markdown || '').split(CODE_FENCE).map((part, i) => (i % 2 ? part : prose(part))).join('');
  return shiftHeadings(out, shift).replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
}

const oneLine = (s) => String(s ?? '').replace(/\s*\n\s*/g, ' ').trim();
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// quizMarkdown(questions) -> a numbered list: each question, its options (A, B, C…), the correct answer
// and the explanation.
export function quizMarkdown(questions) {
  return (questions || []).map((q, i) => {
    const options = (q.options || []).map((o, k) => `   - ${LETTERS[k]}. ${oneLine(o)}`);
    const right = q.options && q.options[q.correct] != null ? `${LETTERS[q.correct]}. ${oneLine(q.options[q.correct])}` : '';
    const lines = [`${i + 1}. ${oneLine(q.question)}`, ...options];
    if (right || q.explanation) lines.push('');
    if (right) lines.push(`   **Answer:** ${right}`);
    if (q.explanation) lines.push(`${right ? '\n' : ''}   **Why:** ${oneLine(q.explanation)}`);
    return lines.join('\n');
  }).join('\n\n');
}

// lessonMarkdown(lesson, opts) -> the Markdown copy of one lesson. opts as for cleanMarkdown, plus
// opts.titles (Map of lesson id -> title, for the previous/next line) and opts.siteName.
export function lessonMarkdown(lesson, opts = {}) {
  const { site = '', siteName = '', titles = new Map() } = opts;
  const pageUrl = `${site}/learn/${lesson.id}/`;
  const seenLabs = new Set();
  const text = (md) => cleanMarkdown(md, { ...opts, pageUrl, seenLabs, shift: 1 });
  // Same choice of texts as the lesson page (pages/lessons.mjs).
  const beginner = text(lesson.like5);
  const advanced = text(lesson.standard || lesson.deeper);
  const deeper = lesson.standard ? text(lesson.deeper) : '';
  const beginnerQuiz = Array.isArray(lesson.beginnerQuiz) ? lesson.beginnerQuiz : [];
  const quiz = Array.isArray(lesson.quiz) ? lesson.quiz : [];

  const nav = [];
  if (lesson.prevId) nav.push(`Previous: [${titles.get(lesson.prevId) || lesson.prevId}](${site}/learn/${lesson.prevId}.md)`);
  if (lesson.nextId) nav.push(`Next: [${titles.get(lesson.nextId) || lesson.nextId}](${site}/learn/${lesson.nextId}.md)`);

  const out = [
    `# ${lesson.title}`,
    `Phase ${lesson.phase}: ${lesson.phaseName}, lesson ${lesson.num} of ${lesson.total}.${siteName ? ` Part of ${siteName}, a free course on quantum computing.` : ''}`,
    `Canonical URL: ${pageUrl}`,
  ];
  if (nav.length) out.push(nav.join(' | '));
  if (beginner) out.push(`## In plain words\n\n${beginner}`);
  if (advanced) out.push(`## The full version\n\n${advanced}`);
  if (deeper) out.push(`## Go deeper\n\n${deeper}`);
  if (beginnerQuiz.length || quiz.length) {
    out.push('## Quiz');
    if (beginnerQuiz.length) out.push(`### Beginner questions\n\n${quizMarkdown(beginnerQuiz)}`);
    if (quiz.length) out.push(`${beginnerQuiz.length ? '### Advanced questions\n\n' : ''}${quizMarkdown(quiz)}`);
  }
  return `${out.join('\n\n')}\n`;
}

// normaliseTerms(list) -> [{ term, definition, lessonId }] from either [term, definition, lessonId]
// rows or { term, definition, lesson } objects. Anything without a term and a definition is dropped.
export function normaliseTerms(list) {
  if (!Array.isArray(list)) return [];
  // Array.from, so a list read in another realm (node:vm) comes back as an ordinary array.
  return Array.from(list, (t) => (Array.isArray(t)
    ? { term: t[0], definition: t[1], lessonId: t[2] }
    : { term: t && (t.term || t.name), definition: t && (t.definition || t.text), lessonId: t && (t.lessonId || t.lesson) }))
    .filter((t) => typeof t.term === 'string' && t.term && typeof t.definition === 'string' && t.definition);
}

// termsFromSource(js) -> the TERMS array literal of a source file, read without running the file
// (the glossary view imports browser-only modules). [] when there is none.
export function termsFromSource(source) {
  const start = /\bconst\s+TERMS\s*=\s*\[/.exec(String(source || ''));
  if (!start) return [];
  const from = start.index + start[0].length - 1;
  const end = source.indexOf('\n];', from);
  if (end < 0) return [];
  try {
    return normaliseTerms(vm.runInNewContext(`(${source.slice(from, end + 2)})`, Object.create(null), { timeout: 1000 }));
  } catch {
    return [];
  }
}

// glossaryMarkdown(terms, opts) -> /glossary.md. opts: site, siteName, titles, lessonIds, pageUrl.
export function glossaryMarkdown(terms, opts = {}) {
  const { site = '', siteName = '', titles = new Map(), lessonIds = new Set(), pageUrl = '' } = opts;
  const entries = terms.map((t) => {
    const taught = t.lessonId && lessonIds.has(t.lessonId)
      ? `\n\nTaught in: [${titles.get(t.lessonId) || t.lessonId}](${site}/learn/${t.lessonId}.md)` : '';
    return `## ${t.term}\n\n${oneLine(t.definition)}${taught}`;
  });
  return [
    `# Glossary${siteName ? `: ${siteName}` : ''}`,
    `${terms.length} terms of quantum computing in plain words, each with the lesson that teaches it.${pageUrl ? `\n\nCanonical URL: ${pageUrl}` : ''}`,
    ...entries,
  ].join('\n\n') + '\n';
}

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const byPhaseOf = (lessons) => {
  const map = new Map();
  for (const l of lessons) { if (!map.has(l.phase)) map.set(l.phase, []); map.get(l.phase).push(l); }
  return map;
};

// courseCounts({ lessons, STAGES, diagrams, terms }) -> every number llms.txt states, counted from the data.
export function courseCounts({ lessons, STAGES, diagrams = null, terms = [] }) {
  const optional = new Set(STAGES.filter((s) => s.optional).flatMap((s) => s.phases));
  const core = lessons.filter((l) => !optional.has(l.phase));
  const questions = (l) => (Array.isArray(l.quiz) ? l.quiz.length : 0) + (Array.isArray(l.beginnerQuiz) ? l.beginnerQuiz.length : 0);
  return {
    lessons: lessons.length,
    coreLessons: core.length,
    electiveLessons: lessons.length - core.length,
    corePhases: new Set(core.map((l) => l.phase)).size,
    coreStages: STAGES.filter((s) => !s.optional).length,
    bothModes: lessons.filter((l) => (l.like5 || '').trim() && (l.standard || l.deeper || '').trim()).length,
    withQuiz: lessons.filter((l) => questions(l) > 0).length,
    questions: lessons.reduce((n, l) => n + questions(l), 0),
    // Lessons that embed a lab, the same count the certificate lesson gives ("19 labs").
    labs: lessons.filter((l) => [l.like5, l.standard, l.deeper].flatMap(labIds).length > 0).length,
    diagrams: Array.isArray(diagrams) ? diagrams.length : null,
    terms: terms.length,
  };
}

// llmsTxt(input) -> the text of /llms.txt.
//   input: { site, siteName, repo, STAGES, PHASE_NAMES, lessons, pages, counts, fullFiles: [{ file, label, bytes }],
//            glossary: bool, label(page) -> link text, describe(lesson) -> optional note after a lesson link }
export function llmsTxt(input) {
  const { site, siteName, repo, STAGES, PHASE_NAMES, lessons, pages = [], counts: c, fullFiles = [], glossary = false } = input;
  const describe = input.describe || (() => '');
  const label = input.label || ((p) => p.label || p.title);
  const byPhase = byPhaseOf(lessons);
  const every = (n, what) => (n === c.lessons ? `Every lesson has ${what}.` : `${n} of the ${c.lessons} lessons have ${what}.`);

  const lines = [
    `# ${siteName}`,
    '',
    `> ${siteName} is a free, open-source course that teaches quantum computing from the ground up: ${plural(c.coreLessons, 'lesson')} in ${plural(c.corePhases, 'phase')}${c.electiveLessons ? `, plus ${plural(c.electiveLessons, 'optional elective lesson')}` : ''}. Each lesson is written twice, once in plain words for beginners and once in full with the maths, and ends with a quiz. No signup, no paywall, MIT licence.`,
    '',
    'Facts about the course:',
    '',
    `- What it covers: ${STAGES.filter((s) => !s.optional).flatMap((s) => s.phases.map((p) => PHASE_NAMES[p])).join('; ')}.`,
    '- Who it is for: readers starting from zero, and developers who want the full version. The course teaches the maths it needs before using it.',
    '- Two reading modes: "Beginner" explains each idea in plain words, "Advanced" gives the full version with the maths. ' + every(c.bothModes, 'both'),
    `- Quizzes: ${c.questions} questions with answers and explanations. ${every(c.withQuiz, 'a quiz')}`,
  ];
  const extras = [];
  if (c.labs) extras.push(plural(c.labs, 'interactive lab'));
  if (c.diagrams) extras.push(plural(c.diagrams, 'diagram'));
  if (c.terms) extras.push(`a glossary of ${plural(c.terms, 'term')}`);
  if (extras.length) lines.push(`- Also on the site: ${extras.join(', ')}.`);
  lines.push(
    '- Price and access: free. No signup, no account and no paywall. Progress is kept in the reader\'s own browser.',
    `- Licence: MIT. The text may be quoted, reused and translated. Source: ${repo}`,
    `- How to cite: ${siteName}, ${site}/ (MIT licence). Please link to the lesson page, whose address is given as "Canonical URL" at the top of each Markdown file.`,
    `- Format of the files below: each lesson is plain Markdown with LaTeX maths between dollar signs. It has the sections "In plain words" (Beginner), "The full version" (Advanced), "Go deeper" and "Quiz". The interactive labs only run on the site.`,
  );

  if (fullFiles.length || glossary) {
    lines.push('', '## Whole course', '');
    for (const f of fullFiles) lines.push(`- [${f.label}](${site}/${f.file}): ${f.note} (${(f.bytes / 1024 / 1024).toFixed(1)} MB)`);
    if (glossary) lines.push(`- [Glossary](${site}/glossary.md): ${plural(c.terms, 'term')} defined in plain words, each with the lesson that teaches it`);
  }

  for (const stage of STAGES) {
    for (const phase of stage.phases) {
      const list = byPhase.get(phase) || [];
      if (!list.length) continue;
      lines.push('', `## Phase ${phase}: ${PHASE_NAMES[phase]}`, '');
      lines.push(`${stage.optional ? 'Optional stage' : `Stage ${stage.id}`}, ${stage.title}. ${plural(list.length, 'lesson')}. ${stage.promise}`, '');
      for (const l of list) {
        const note = describe(l);
        lines.push(`- [${l.title}](${site}/learn/${l.id}.md)${note ? `: ${note}` : ''}`);
      }
    }
  }

  const others = pages.filter((p) => p.kind !== 'lesson' && /^\/[^/]+$/.test(p.route));
  lines.push('', '## Pages of the site', '', `- [Home](${site}/): start here to read the course in the browser`);
  for (const p of others) lines.push(`- [${label(p)}](${site}${p.route}/)${p.description ? `: ${oneLine(p.description)}` : ''}`);
  lines.push('', '## Source', '', `- [Repository on GitHub](${repo}): the lessons as Markdown files, the site and the build scripts, under the MIT licence`);
  return `${lines.join('\n')}\n`;
}

// fullText(lessons, lessonDocs, opts) -> the course as one document: a title, then every phase with its lessons.
// lessonDocs: Map of lesson id -> the Markdown copy. opts: { title, intro, PHASE_NAMES }.
export function fullText(lessons, lessonDocs, { title, intro = '', PHASE_NAMES }) {
  const parts = [`# ${title}`];
  if (intro) parts.push(intro);
  for (const [phase, list] of byPhaseOf(lessons)) {
    parts.push(`# Phase ${phase}: ${PHASE_NAMES[phase]}`);
    for (const l of list) parts.push(shiftHeadings(lessonDocs.get(l.id), 1).trim(), '---');
  }
  return `${parts.join('\n\n')}\n`;
}

// Glossary terms from the data module if there is one, else from the source of the view, else from the pages.
async function loadTerms(ctx) {
  const dataFile = path.join(ctx.siteDir, 'src', 'data', 'glossary.js');
  if (fs.existsSync(dataFile)) {
    const source = fs.readFileSync(dataFile, 'utf8');
    // Import only a module that imports nothing itself, so no browser code can come along.
    if (!/^\s*import\b/m.test(source)) {
      try {
        const mod = await import(pathToFileURL(dataFile).href);
        const terms = normaliseTerms(mod.TERMS || mod.GLOSSARY || mod.default);
        if (terms.length) return terms;
      } catch { /* fall through to reading the source */ }
    }
    const parsed = termsFromSource(source);
    if (parsed.length) return parsed;
  }
  const viewFile = path.join(ctx.siteDir, 'src', 'views', 'glossary.js');
  if (fs.existsSync(viewFile)) {
    const parsed = termsFromSource(fs.readFileSync(viewFile, 'utf8'));
    if (parsed.length) return parsed;
  }
  return normaliseTerms(ctx.pages.filter((p) => p.kind === 'glossary-term' && p.data).map((p) => p.data));
}

async function loadDiagrams(ctx) {
  const file = path.join(ctx.siteDir, 'src', 'diagram-list.js');
  if (!fs.existsSync(file) || /^\s*import\b/m.test(fs.readFileSync(file, 'utf8'))) return null;
  try {
    const mod = await import(pathToFileURL(file).href);
    return Array.isArray(mod.DIAGRAMS) ? mod.DIAGRAMS : null;
  } catch {
    return null;
  }
}

export default async function run(ctx) {
  const { SITE: site, SITE_NAME: siteName, STAGES, PHASE_NAMES, lessons } = ctx;
  const titles = new Map(lessons.map((l) => [l.id, l.title]));
  const lessonIds = new Set(lessons.map((l) => l.id));
  const routes = new Set(ctx.pages.map((p) => p.route));
  const opts = { site, siteName, titles, lessonIds, routes };

  const docs = new Map();
  let lessonBytes = 0;
  for (const lesson of lessons) {
    const doc = lessonMarkdown(lesson, opts);
    docs.set(lesson.id, doc);
    lessonBytes += ctx.write(path.join('learn', `${lesson.id}.md`), doc);
  }

  const terms = await loadTerms(ctx);
  if (terms.length) {
    ctx.write('glossary.md', glossaryMarkdown(terms, { ...opts, pageUrl: routes.has('/glossary') ? `${site}/glossary/` : `${site}/#/glossary` }));
  }

  const counts = courseCounts({ lessons, STAGES, diagrams: await loadDiagrams(ctx), terms });
  const intro = (what) => `${what} of ${siteName}, a free course on quantum computing (${site}/, MIT licence). Each lesson has a plain-words explanation, a full explanation with the maths, and a quiz with answers. Index of the separate files: ${site}/llms.txt`;
  const whole = fullText(lessons, docs, { title: `${siteName}: the full course`, intro: intro('The whole text'), PHASE_NAMES });
  const fullFiles = [];
  if (Buffer.byteLength(whole) <= FULL_TEXT_LIMIT) {
    fullFiles.push({ file: 'llms-full.txt', label: 'The whole course in one file', note: `all ${plural(lessons.length, 'lesson')} in order, with the quizzes`, bytes: ctx.write('llms-full.txt', whole) });
  } else {
    for (const stage of STAGES) {
      const part = lessons.filter((l) => stage.phases.includes(l.phase));
      if (!part.length) continue;
      const text = fullText(part, docs, { title: `${siteName}, stage ${stage.id}: ${stage.title}`, intro: intro(`Stage ${stage.id} (${stage.title})`), PHASE_NAMES });
      fullFiles.push({ file: `llms-stage-${stage.id}.txt`, label: `Stage ${stage.id}: ${stage.title}, in one file`, note: `${plural(part.length, 'lesson')} in order, with the quizzes`, bytes: ctx.write(`llms-stage-${stage.id}.txt`, text) });
    }
  }

  const bytes = ctx.write('llms.txt', llmsTxt({
    site, siteName, repo: REPO, STAGES, PHASE_NAMES, lessons, pages: ctx.pages, counts, fullFiles,
    glossary: terms.length > 0,
    label: (p) => p.label || String(p.title).replace(` | ${siteName}`, ''),
  }));

  const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
  console.log(`✓ llms.txt (${(bytes / 1024).toFixed(0)} KB), ${docs.size} lesson .md files (${mb(lessonBytes)}), ${fullFiles.map((f) => `${f.file} (${mb(f.bytes)})`).join(', ')}${terms.length ? `, glossary.md (${terms.length} terms)` : ''}`);
}
