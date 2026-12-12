// Shared helpers for the static (prerendered) pages. See prerender.mjs for
// how pages are discovered and written. Everything exported here is also
// spread into the `ctx` object passed to page modules, extras and the
// JSON-LD hook, so `ctx.link(...)` and `import { link } from '../lib.mjs'`
// are the same function.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { Marked } from 'marked';
import katex from 'katex';

export {
  PHASE_NAMES, STAGES, TEST_OUTS, TOTAL_LESSONS, PHASE_LESSON_COUNTS, ELECTIVE_PHASE_LESSON_COUNTS,
  phaseLessonIds, isElectivePhase, isTestOut, stageOfPhase, lessonPosition,
} from '../../src/course.js';

// Origin used in every canonical URL, sitemap entry and og:url. No trailing slash.
export const SITE = 'https://quantumfromscratch.com';

// Name of the site, used as the suffix of page titles.
export const SITE_NAME = 'Quantum from Scratch';

// pageTitle('Glossary') -> 'Glossary | Quantum from Scratch' (plain text, not escaped).
export const pageTitle = (title) => `${title} | ${SITE_NAME}`;

// esc(text): escape text for use in HTML content or a double-quoted attribute.
export function esc(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

let BASE = '/';

// setBase('/quantum-from-scratch/'): called once by prerender.mjs with the base found in the built index.html.
export function setBase(base) {
  BASE = base && base.startsWith('/') ? (base.endsWith('/') ? base : base + '/') : '/';
}

// getBase(): the Vite base of this build, always with a leading and a trailing slash ('/' on Vercel).
export const getBase = () => BASE;

// link('/learn/p03-l05') -> href of a prerendered page under the current base ('/learn/p03-l05/').
// link('/') is the home page; a '#fragment' on the route is kept after the trailing slash.
export function link(route) {
  const [p, frag] = String(route).split('#');
  const clean = p.replace(/^\/+|\/+$/g, '');
  return BASE + (clean ? clean + '/' : '') + (frag ? '#' + frag : '');
}

// appLink('/progress') -> href of a route that only exists inside the app (base + '#/progress').
export const appLink = (route) => `${BASE}#${route.startsWith('/') ? route : '/' + route}`;

// asset('diagrams/x.svg') -> href of a file copied from site/public, under the current base.
export const asset = (file) => BASE + String(file).replace(/^\/+/, '');

// canonical('/learn/p03-l05') -> 'https://quantumfromscratch.com/learn/p03-l05/' (always the live domain, never the base).
export function canonical(route) {
  const clean = String(route).replace(/^\/+|\/+$/g, '');
  return `${SITE}/${clean ? clean + '/' : ''}`;
}

// ogSlug('/learn/p03-l05') -> 'learn-p03-l05', the file name (without .png) looked up in <out>/og/.
export const ogSlug = (route) => String(route).replace(/^\/+|\/+$/g, '').replace(/\//g, '-');

// ---- Markdown and maths, the same way site/src/views/lesson.js does it ----

const md = new Marked();
md.use({
  renderer: {
    code(token) {
      const code = token.text;
      if ((token.lang || '') === 'math') {
        try {
          return katex.renderToString(code, { displayMode: true, throwOnError: false });
        } catch {
          return `<pre><code>${code}</code></pre>`;
        }
      }
      return `<pre><code>${code}</code></pre>`;
    },
  },
});

function withMath(markdown, parse) {
  const store = new Map();
  let n = 0;
  let text = String(markdown || '').replace(/\$\$([^\$]+?)\$\$/g, (m, tex) => {
    const id = `\u0000QFSMATHDSP${n++}\u0000`;
    store.set(id, { tex, displayMode: true });
    return id;
  });
  // A price is written \$ and is left for marked, which turns it back into a plain dollar sign.
  text = text.replace(/(?<!\\)\$([^\$\n]+?)\$/g, (m, tex) => {
    const id = `\u0000QFSMATHINL${n++}\u0000`;
    store.set(id, { tex, displayMode: false });
    return id;
  });
  return parse(text).replace(/\u0000QFSMATH(?:DSP|INL)\d+\u0000/g, (m) => {
    const entry = store.get(m);
    if (!entry) return m;
    try {
      return katex.renderToString(entry.tex, { displayMode: entry.displayMode, throwOnError: false });
    } catch {
      return m;
    }
  });
}

// renderMarkdown(md) -> HTML string: Markdown plus $...$ / $$...$$ maths rendered with KaTeX, as in the lesson view.
export const renderMarkdown = (markdown) => withMath(markdown, (t) => md.parse(t));

// renderInline(md) -> the same, but for one line of text: no wrapping <p> (quiz questions, list items, table cells).
export const renderInline = (markdown) => withMath(markdown, (t) => md.parseInline(t));

// stripLabs(md): remove the placeholders of interactive labs (<div id="...-lab">), which only work inside the app.
export function stripLabs(markdown) {
  return String(markdown || '').replace(/<div[^>]*\bid="[a-z0-9-]+-lab"[^>]*>[\s\S]*?<\/div>\s*/g, '');
}

const TEX_WORDS = {
  langle: '⟨', rangle: '⟩', psi: 'ψ', phi: 'φ', alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', pi: 'π', lambda: 'λ',
  omega: 'ω', sqrt: '√', times: '×', otimes: '⊗', oplus: '⊕', cdot: '·', to: '→', rightarrow: '→', approx: '≈',
  neq: '≠', leq: '≤', geq: '≥', pm: '±', infty: '∞', dagger: '†',
};
const texToText = (tex) => tex
  .replace(/\\(?:text|mathrm|mathbf|mathbb|mathcal|operatorname)\s*\{([^}]*)\}/g, '$1')
  .replace(/\\frac\s*\{([^}]*)\}\s*\{([^}]*)\}/g, '$1/$2')
  .replace(/\\([a-zA-Z]+)/g, (m, w) => TEX_WORDS[w] ?? '')
  .replace(/\\(.)/g, '$1')
  .replace(/[{}]/g, '');

// stripToText(md, maxChars = 155) -> plain text for a meta description: no Markdown, HTML, figures or TeX
// commands, white space collapsed, cut at a word boundary with '…' when longer than maxChars.
export function stripToText(markdown, maxChars = 155) {
  let t = String(markdown || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<(figure|svg|script|style|iframe|table|details)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$[^\$]+?\$\$/g, ' ')
    .replace(/(?<!\\)\$([^\$\n]+?)\$/g, (m, tex) => texToText(tex))
    .replace(/\\\$/g, '$')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(?:#{1,6}|>|[-*+]|\d+[.)])\s+/gm, '')
    .replace(/^\s*\|?[\s:|-]{3,}\|?\s*$/gm, ' ')
    .replace(/(\*\*|__|\*|_|`|~~)/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  if (t.length <= maxChars) return t;
  const cut = t.slice(0, maxChars - 1);
  const at = cut.lastIndexOf(' ');
  return (at > maxChars * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,;:(\-–]+$/, '') + '…';
}

// localiseLinks(html, routes): make the links of app content work on a static page. '#/route' hrefs become real
// paths when `routes` (a Set of prerendered routes) has that route, otherwise links into the app; relative
// src/href (e.g. 'diagrams/x.svg') get the base in front. prerender.mjs applies this to every page's html.
export function localiseLinks(html, routes) {
  return String(html)
    .replace(/\bhref="#(\/[^"]*)"/g, (m, target) => {
      const route = target.replace(/\/+$/, '');
      if (route === '') return `href="${link('/')}"`;
      return `href="${routes && routes.has(route) ? link(route) : appLink(route)}"`;
    })
    .replace(/\b(src|href)="(?![#/]|[a-zA-Z][a-zA-Z0-9+.-]*:)([^"]+)"/g, (m, attr, file) => `${attr}="${asset(file.replace(/^\.\//, ''))}"`);
}

// breadcrumbs([{ label, route }, ..., { label }]) -> <nav class="prerender-crumbs"> with links; the last item is plain text.
export function breadcrumbs(items) {
  const parts = items.map((it, i) => (it.route && i < items.length - 1
    ? `<a href="${link(it.route)}">${esc(it.label)}</a>`
    : `<span aria-current="page">${esc(it.label)}</span>`));
  return `<nav class="prerender-crumbs" aria-label="Breadcrumb">${parts.join('<span class="prerender-sep" aria-hidden="true"> → </span>')}</nav>`;
}

// staticPage({ title, crumbs?, lede?, body }) -> the standard wrapper for a non-lesson page, styled like the app's own pages.
export function staticPage({ title, crumbs, lede, body }) {
  return `<div class="wrap page-wrap prerender-page">
${crumbs ? breadcrumbs(crumbs) : ''}
<h1>${esc(title)}</h1>
${lede ? `<p class="lede course-intro">${lede}</p>` : ''}
${body || ''}
</div>`;
}

// jsonLdScript(obj) -> a <script type="application/ld+json"> tag, safe to place in HTML.
export const jsonLdScript = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// gitDates(repoRoot) -> Map of repo-relative file path -> 'YYYY-MM-DD' of the last commit that touched it.
// Empty when git is not available. In a shallow clone the oldest commit looks as if it added every file, so its
// date is left out rather than reported as a change.
export function gitDates(repoRoot) {
  const dates = new Map();
  let log;
  try {
    log = execFileSync('git', ['log', '--format=%x01%P|%cs', '--name-only', '--no-renames'], {
      cwd: repoRoot, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch {
    return dates;
  }
  let shallow = false;
  try {
    shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() === 'true';
  } catch { /* treat as a full clone */ }
  for (const block of log.split('\u0001').slice(1)) {
    const [head, ...files] = block.split('\n');
    const [parents, date] = head.split('|');
    if (shallow && !parents.trim()) continue;
    for (const f of files) if (f && !dates.has(f)) dates.set(f, date);
  }
  return dates;
}

// latestDate(dates, paths) -> the most recent date among the given repo-relative paths, or undefined when none is known.
export function latestDate(dates, paths) {
  let best;
  for (const p of [].concat(paths)) {
    const d = dates.get(p);
    if (d && (!best || d > best)) best = d;
  }
  return best;
}

// readJson(file) -> parsed JSON, or null when the file is missing or broken.
export function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

// loadLessons(siteDir) -> every lesson the app can open, in course order (phases 0 to 15, then the electives).
// Each is the lesson JSON plus { phase, phaseName, route, num, total, prevId, nextId } where prevId/nextId skip
// anything that is not published (the two test-outs). Test-outs themselves are not in the list.
export async function loadLessons(siteDir) {
  const course = await import('../../src/course.js');
  const phases = [...course.PHASE_LESSON_COUNTS.keys(), ...Object.keys(course.ELECTIVE_PHASE_LESSON_COUNTS).map(Number)];
  const lessons = [];
  for (const phase of phases) {
    const ids = course.phaseLessonIds(phase);
    ids.forEach((id, i) => {
      const json = readJson(path.join(siteDir, 'public', 'lessons', `${id}.json`));
      if (!json) throw new Error(`Lesson ${id} is listed in course.js but site/public/lessons/${id}.json is missing`);
      lessons.push({ ...json, id, phase, phaseName: course.PHASE_NAMES[phase], route: `/learn/${id}`, num: i + 1, total: ids.length });
    });
  }
  const known = new Set(lessons.map((l) => l.id));
  for (const l of lessons) {
    l.prevId = known.has(l.prev) ? l.prev : null;
    l.nextId = known.has(l.next) ? l.next : null;
  }
  return lessons;
}

// demoteHeadings(html, by = 1): turn h2 into h3 and so on, to nest rendered Markdown under a heading of the page.
export function demoteHeadings(html, by = 1) {
  return String(html).replace(/<(\/?)h([1-6])\b/g, (m, slash, n) => `<${slash}h${Math.min(6, Number(n) + by)}`);
}
