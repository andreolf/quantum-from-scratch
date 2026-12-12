#!/usr/bin/env node
// Writes one static HTML page per route, so search engines and readers
// without JavaScript get real content instead of an empty app shell.
// Last step of `npm run build`, after `vite build`.
//
//   node scripts/seo/prerender.mjs [--out <dir>] [--template <file>]
//
//   --out       where pages are written (default <repo>/docs). Nothing outside it is touched.
//   --template  the built index.html to start from (default <repo>/docs/index.html)
//
// How it fits together:
//   pages/*.mjs   each `export default async function pages(ctx)` returns page descriptors:
//                 { route, kind, title, description, html, data, lastmod?, priority?, jsonLd?, label?, hub? }
//                 route: leading slash, no trailing slash. Written to <out><route>/index.html,
//                 canonical https://quantumfromscratch.com<route>/.
//                 label: short link text for the home page list (default: title without the site name).
//                 hub: list the page on the home page. Default: true for one-segment routes ('/course').
//   jsonld.mjs    optional. `export function jsonLdFor(page, ctx)` returns objects to add as JSON-LD.
//                 Also called with { route: '/', kind: 'home' } for the home page.
//   extras/*.mjs  optional. Each `export default async function run(ctx)` runs after the pages and the
//                 sitemap are written, for outputs that are not pages (text files and the like).
//   <out>/og/<slug>.png  if present, used as the page's og:image (slug: route without the leading
//                 slash, '/' replaced by '-').
//
// ctx: { SITE, out, repoRoot, siteDir, base, lessons, pages, ...everything exported by lib.mjs,
//        lastmod(paths)       date ('YYYY-MM-DD') of the last commit touching those repo-relative paths, or undefined
//        write(rel, content)  write a file under <out>; refuses any path outside it }
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as lib from './lib.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(here, '../..');
const repoRoot = path.resolve(siteDir, '..');

const START = '<!--prerender-->';
const END = '<!--/prerender-->';
const HEAD_START = '<!--seo-->';
const HEAD_END = '<!--/seo-->';
const HOME_OPEN = '<div id="view-home" class="view">';
const PAGE_VIEW = '<div id="view-page" class="view" hidden></div>';

// Remove what an earlier run added, so the home page can be its own template.
export function cleanTemplate(html) {
  const cut = (s, a, b) => {
    for (;;) {
      const i = s.indexOf(a);
      const j = i < 0 ? -1 : s.indexOf(b, i);
      if (i < 0 || j < 0) return s;
      s = s.slice(0, i).replace(/[ \t]*$/, '') + s.slice(j + b.length).replace(/^\r?\n/, '');
    }
  };
  return cut(cut(html, START, END), HEAD_START, HEAD_END);
}

// The Vite base of the build, read from the script tag ('/' on Vercel, '/quantum-from-scratch/' locally).
export function baseOf(template) {
  const m = /<script type="module"[^>]*\ssrc="([^"]*?)assets\//.exec(template);
  if (!m) throw new Error('prerender: no module script found in the template; is it a built index.html?');
  return m[1].startsWith('/') ? m[1] : '/';
}

function setTag(html, pattern, value, what) {
  let hits = 0;
  const out = html.replace(pattern, (m, before, after) => { hits += 1; return before + lib.esc(value) + after; });
  if (hits !== 1) throw new Error(`prerender: expected one ${what} in the template, found ${hits}`);
  return out;
}
const meta = (attr, key) => new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`, 'g');

function withJsonLd(html, objects) {
  if (!objects.length) return html;
  const block = `  ${HEAD_START}${objects.map(lib.jsonLdScript).join('')}${HEAD_END}\n`;
  const at = html.indexOf('</head>');
  if (at < 0) throw new Error('prerender: the template has no </head>');
  return html.slice(0, at) + block + html.slice(at);
}

// One static page: the template with its own head and its content in #prerender.
// The home view is parked in a <template> (main.js puts it back), so its text is not repeated on every page.
export function renderPage(template, page, { ogImage, jsonLd = [] } = {}) {
  const url = lib.canonical(page.route);
  // Links of the page shell (header, footer) are hash links; from a static path they must name the base.
  let html = template.replace(/href="#\//g, `href="${lib.getBase()}#/`);
  html = setTag(html, /(<title>)[\s\S]*?(<\/title>)/g, page.title, '<title>');
  html = setTag(html, meta('name', 'description'), page.description, 'meta description');
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/g, url, 'canonical link');
  html = setTag(html, meta('property', 'og:type'), page.kind === 'lesson' ? 'article' : 'website', 'og:type');
  html = setTag(html, meta('property', 'og:url'), url, 'og:url');
  html = setTag(html, meta('property', 'og:title'), page.title, 'og:title');
  html = setTag(html, meta('property', 'og:description'), page.description, 'og:description');
  html = setTag(html, meta('name', 'twitter:title'), page.title, 'twitter:title');
  html = setTag(html, meta('name', 'twitter:description'), page.description, 'twitter:description');
  html = setTag(html, meta('name', 'twitter:url'), url, 'twitter:url');
  if (ogImage) {
    html = setTag(html, meta('property', 'og:image'), ogImage, 'og:image');
    html = setTag(html, meta('name', 'twitter:image'), ogImage, 'twitter:image');
  }
  html = withJsonLd(html, jsonLd);

  const a = html.indexOf(HOME_OPEN);
  const b = html.indexOf(PAGE_VIEW);
  if (a < 0 || b < a) throw new Error('prerender: #view-home / #view-page not found in the template');
  const homeInner = html.slice(a + HOME_OPEN.length, b).replace(/<\/div>\s*$/, '');
  const indent = '    ';
  const body = `${START}<div id="prerender" data-route="${lib.esc(page.route)}">\n${page.html}\n${indent}</div>${END}\n`
    + `${indent}<div id="view-home" class="view" hidden></div>\n`
    + `${indent}<template id="view-home-tpl">${homeInner}</template>\n\n${indent}`;
  return html.slice(0, a) + body + html.slice(b);
}

// The home page keeps its look; it only gains a list of real links (removed once the app starts) and JSON-LD.
export function renderHome(template, links, { jsonLd = [] } = {}) {
  let html = withJsonLd(template, jsonLd);
  const b = html.indexOf(PAGE_VIEW);
  if (b < 0) throw new Error('prerender: #view-page not found in the template');
  const list = links.map((l) => `<li><a href="${l.href}">${lib.esc(l.label)}</a></li>`).join('');
  const block = `${START}<div id="prerender" data-route="/"><nav class="wrap prerender-home" aria-label="Pages of this site"><h2>Browse the site</h2><ul>${list}</ul></nav></div>${END}\n    `;
  return html.slice(0, b) + block + html.slice(b);
}

export function sitemapXml(entries) {
  const rows = entries.map((e) => `  <url>\n    <loc>${lib.esc(e.loc)}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''}${e.priority != null ? `\n    <priority>${Number(e.priority).toFixed(1)}</priority>` : ''}\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
}

function checkPage(p, file, seen) {
  const where = `prerender: page from ${file}`;
  if (!p || typeof p.route !== 'string' || !/^\/[^\s?#]*[^\s?#/]$/.test(p.route)) throw new Error(`${where} has a bad route: ${JSON.stringify(p && p.route)} (leading slash, no trailing slash)`);
  if (seen.has(p.route)) throw new Error(`${where}: route ${p.route} is defined twice`);
  for (const key of ['title', 'description', 'html']) {
    if (typeof p[key] !== 'string' || !p[key].trim()) throw new Error(`${where}: ${p.route} has no ${key}`);
  }
  seen.add(p.route);
}

async function modulesIn(dir) {
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort();
  const mods = [];
  for (const f of files) {
    const mod = await import(pathToFileURL(path.join(dir, f)).href);
    if (typeof mod.default !== 'function') throw new Error(`prerender: ${f} has no default export function`);
    mods.push({ file: f, run: mod.default });
  }
  return mods;
}

function args(argv) {
  const opts = { out: path.join(repoRoot, 'docs'), template: path.join(repoRoot, 'docs', 'index.html') };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out' && argv[i + 1]) opts.out = path.resolve(argv[++i]);
    else if (argv[i] === '--template' && argv[i + 1]) opts.template = path.resolve(argv[++i]);
    else throw new Error(`prerender: unknown argument ${argv[i]}`);
  }
  return opts;
}

export async function main(argv = process.argv.slice(2)) {
  const started = Date.now();
  const { out, template: templateFile } = args(argv);
  const template = cleanTemplate(fs.readFileSync(templateFile, 'utf8'));
  lib.setBase(baseOf(template));

  const write = (rel, content) => {
    const file = path.resolve(out, rel);
    if (file !== out && !file.startsWith(out + path.sep)) throw new Error(`prerender: refusing to write outside --out: ${file}`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
    return Buffer.byteLength(content);
  };

  const dates = lib.gitDates(repoRoot);
  const ctx = {
    ...lib,
    out, repoRoot, siteDir,
    base: lib.getBase(),
    lessons: await lib.loadLessons(siteDir),
    pages: [],
    // lastmod('lessons/p03-l05.md') or lastmod([...]) -> date of the last commit touching those repo-relative paths
    lastmod: (paths) => lib.latestDate(dates, paths),
    write,
  };

  const seen = new Set();
  for (const { file, run } of await modulesIn(path.join(here, 'pages'))) {
    const list = (await run(ctx)) || [];
    for (const p of list) { checkPage(p, file, seen); ctx.pages.push(p); }
  }

  const hookFile = path.join(here, 'jsonld.mjs');
  const hook = fs.existsSync(hookFile) ? (await import(pathToFileURL(hookFile).href)).jsonLdFor : null;
  const extraLd = (page) => (typeof hook === 'function' ? hook(page, ctx) || [] : []);

  let bytes = 0;
  for (const page of ctx.pages) {
    const slug = lib.ogSlug(page.route);
    const ogImage = fs.existsSync(path.join(out, 'og', `${slug}.png`)) ? `${lib.SITE}/og/${slug}.png` : null;
    const html = renderPage(template, { ...page, html: lib.localiseLinks(page.html, seen) }, { ogImage, jsonLd: [...(page.jsonLd || []), ...extraLd(page)] });
    bytes += write(path.join(page.route.slice(1), 'index.html'), html);
  }

  const isHub = (p) => (p.hub ?? p.route.split('/').length === 2);
  const label = (p) => p.label || p.title.replace(` | ${lib.SITE_NAME}`, '');
  const homeLinks = ctx.pages.filter(isHub).map((p) => ({ href: lib.link(p.route), label: label(p) }));
  write('index.html', renderHome(template, homeLinks, { jsonLd: extraLd({ route: '/', kind: 'home' }) }));

  write('sitemap.xml', sitemapXml([
    { loc: lib.canonical('/'), lastmod: ctx.lastmod('site/index.html'), priority: 1 },
    ...ctx.pages.map((p) => ({ loc: lib.canonical(p.route), lastmod: p.lastmod, priority: p.priority })),
  ]));

  for (const { run } of await modulesIn(path.join(here, 'extras'))) await run(ctx);

  console.log(`✓ Prerendered ${ctx.pages.length} pages (${(bytes / 1024 / 1024).toFixed(1)} MB) and sitemap.xml into ${path.relative(repoRoot, out) || out} in ${((Date.now() - started) / 1000).toFixed(1)}s`);
  return ctx;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => { console.error(err.message || err); process.exit(1); });
}
