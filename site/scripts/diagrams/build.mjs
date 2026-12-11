// Draws the diagrams described in specs/pNN.mjs.
//
//   node scripts/diagrams/build.mjs            every phase
//   node scripts/diagrams/build.mjs p03 p04    only these phases
//   ... --check     also render each one in a browser, save a PNG preview to
//                   scripts/diagrams/preview/ and report labels that overlap
//                   or leave the picture
//   ... --no-list   skip rewriting src/diagram-list.js
//
// For each spec it writes public/diagrams/<id>.svg and puts the figure into
// the lesson's Standard text (at the end of the section whose ## or ### heading starts with `after`, or at the
// end of the Standard text). Running it again updates in place.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { render, figureHtml, W, H } from './kit.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '../..');
const lessonsDir = join(site, '../lessons');
const outDir = join(site, 'public/diagrams');
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const only = args.filter((a) => !a.startsWith('--'));
let problems = 0;
const fail = (msg) => { problems += 1; console.error('PROBLEM ' + msg); };

function place(spec) {
  const file = join(lessonsDir, spec.lesson + '.md');
  if (!existsSync(file)) return fail(`${spec.id}: no lesson ${spec.lesson}`);
  const fig = figureHtml(spec.id, spec.alt, spec.caption);
  const L = readFileSync(file, 'utf8').split('\n');
  // Take out an earlier copy, so a changed `after` moves the figure.
  const at = L.findIndex((l) => l.includes(`data-fig="${spec.id}"`) && l.includes('qfs-diagram'));
  if (at >= 0) L.splice(at, L[at + 1]?.trim() === '' ? 2 : 1);
  let fence = false; const heads = [];
  L.forEach((l, i) => { if (l.startsWith('```')) fence = !fence; if (!fence && /^#{2,3} /.test(l)) heads.push(i); });
  const std = heads.find((i) => L[i].startsWith('## Standard'));
  // Some lessons use ## for sub-headings inside the Standard text, so it ends at "Like I'm 5".
  const like = heads.find((i) => i > std && L[i].startsWith("## Like I'm 5"));
  if (std === undefined || like === undefined) return fail(`${spec.id}: ${spec.lesson} has no Standard section`);
  let start = std, end = like;
  if (spec.after) {
    const m = heads.filter((i) => i > std && i < like && L[i].replace(/^#+ /, '').startsWith(spec.after));
    if (m.length !== 1) return fail(`${spec.id}: heading "${spec.after}" matches ${m.length} times in the Standard text of ${spec.lesson}`);
    start = m[0]; end = heads.find((i) => i > start) ?? L.length;
  }
  let j = end;
  while (j > start + 1 && L[j - 1].trim() === '') j -= 1;
  L.splice(j, end - j, '', fig, '');
  writeFileSync(file, L.join('\n'));
}

const specFiles = readdirSync(join(here, 'specs')).filter((f) => /^p\d\d\.mjs$/.test(f) && (!only.length || only.includes(f.slice(0, 3)))).sort();
const done = [];
for (const f of specFiles) {
  const specs = (await import(pathToFileURL(join(here, 'specs', f)))).default;
  for (const spec of specs) {
    for (const k of ['id', 'lesson', 'title', 'alt', 'caption', 'draw']) if (!spec[k]) fail(`${f}: a diagram is missing "${k}" (${spec.id || '?'})`);
    if (!spec.id || !spec.draw) continue;
    if (!spec.lesson.startsWith(f.slice(0, 3))) fail(`${spec.id}: lesson ${spec.lesson} is not in ${f.slice(0, 3)}`);
    if ((spec.alt || '').length < 40) fail(`${spec.id}: alt text is too short`);
    writeFileSync(join(outDir, spec.id + '.svg'), await render(spec, 'dark'));
    place(spec);
    done.push(spec);
  }
}
console.log(`${done.length} diagrams drawn from ${specFiles.join(', ') || 'no spec files'}`);

if (flags.has('--check') && done.length) {
  const { chromium } = await import('@playwright/test');
  const prev = join(here, 'preview'); mkdirSync(prev, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const spec of done) {
    await page.setContent('<style>html,body{margin:0}svg{display:block}</style>' + readFileSync(join(outDir, spec.id + '.svg'), 'utf8'));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const issues = await page.evaluate(([w, h]) => {
      const boxes = [...document.querySelectorAll('text')].map((t) => { const r = t.getBoundingClientRect(); return { s: t.textContent, l: r.left, t: r.top + r.height * 0.18, r: r.right, b: r.bottom - r.height * 0.18 }; });
      const found = [];
      boxes.forEach((a, i) => {
        if (a.l < 8 || a.r > w - 8 || a.t < 4 || a.b > h - 4) found.push(`"${a.s}" leaves the picture`);
        for (const b of boxes.slice(i + 1)) {
          const ox = Math.min(a.r, b.r) - Math.max(a.l, b.l), oy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
          if (ox > 2 && oy > 2) found.push(`"${a.s}" overlaps "${b.s}"`);
        }
      });
      return found;
    }, [W, H]);
    issues.forEach((m) => fail(`${spec.id}: ${m}`));
    await page.screenshot({ path: join(prev, spec.id + '.png') });
  }
  await browser.close();
  console.log(`previews in ${prev}`);
}

if (!flags.has('--no-list')) {
  // One entry per diagram, in lesson order, read back from the lessons themselves.
  const un = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
  const byId = new Map();
  for (const f of readdirSync(lessonsDir).filter((x) => /^p\d\d-l\d\d\.md$/.test(x)).sort()) {
    const text = readFileSync(join(lessonsDir, f), 'utf8');
    for (const m of text.matchAll(/<figure class="qfs-figure qfs-diagram" data-fig="([^"]+)">.*?alt="([^"]*)".*?<figcaption>(.*?)<\/figcaption>/g)) {
      const [, id, alt, caption] = m;
      if (!byId.has(id)) {
        const svg = readFileSync(join(outDir, id + '.svg'), 'utf8');
        const title = svg.match(/data-title="([^"]*)"/)?.[1]
          ?? [...svg.matchAll(/<text[^>]* y="52"[^>]*>([^<]*)<\/text>/g)].map((t) => t[1]).join('');
        byId.set(id, { id, title: un(title).trim(), lessons: [], caption: un(caption), alt: un(alt) });
      }
      byId.get(id).lessons.push(f.slice(0, 7));
    }
  }
  const body = [...byId.values()].map((d) => '  ' + JSON.stringify(d)).join(',\n');
  writeFileSync(join(site, 'src/diagram-list.js'), `// Generated by scripts/diagrams/build.mjs from the lesson files. Do not edit by hand.\nexport const DIAGRAMS = [\n${body},\n];\n`);
  console.log(`${byId.size} diagrams listed in src/diagram-list.js`);
}
if (problems) { console.error(`${problems} problem(s)`); process.exit(1); }
