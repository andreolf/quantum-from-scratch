// Static pages for search engines: the pure helpers behind scripts/seo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeFromPath } from '../src/prerender-route.js';
import { PHASE_NAMES, PHASE_LESSON_COUNTS, ELECTIVE_PHASE_LESSON_COUNTS } from '../src/course.js';
import * as lib from '../scripts/seo/lib.mjs';
import { cleanTemplate, baseOf, renderPage, renderHome, sitemapXml } from '../scripts/seo/prerender.mjs';

test('routeFromPath maps a static path to its app route, under any base', () => {
  assert.equal(routeFromPath('/learn/p03-l05/', '/'), '/learn/p03-l05');
  assert.equal(routeFromPath('/learn/p03-l05', '/'), '/learn/p03-l05');
  assert.equal(routeFromPath('/learn/p03-l05/index.html', '/'), '/learn/p03-l05');
  assert.equal(routeFromPath('/quantum-from-scratch/course/', '/quantum-from-scratch/'), '/course');
  assert.equal(routeFromPath('/', '/'), null);
  assert.equal(routeFromPath('/index.html', '/'), null);
  assert.equal(routeFromPath('/quantum-from-scratch/', '/quantum-from-scratch/'), null);
  assert.equal(routeFromPath('/quantum-from-scratch/index.html', '/quantum-from-scratch/'), null);
  assert.equal(routeFromPath('/elsewhere/course/', '/quantum-from-scratch/'), null);
  assert.equal(routeFromPath('/course/', './'), null); // the dev server's relative base
});

test('there is a name for every phase', () => {
  const phases = PHASE_LESSON_COUNTS.length + Object.keys(ELECTIVE_PHASE_LESSON_COUNTS).length;
  assert.equal(PHASE_NAMES.length, phases);
  assert.ok(PHASE_NAMES.every((n) => typeof n === 'string' && n.length > 0));
});

test('link, appLink, asset and canonical follow the base; canonical never does', () => {
  lib.setBase('/quantum-from-scratch/');
  assert.equal(lib.link('/learn/p03-l05'), '/quantum-from-scratch/learn/p03-l05/');
  assert.equal(lib.link('/course#phase-3'), '/quantum-from-scratch/course/#phase-3');
  assert.equal(lib.link('/'), '/quantum-from-scratch/');
  assert.equal(lib.appLink('/progress'), '/quantum-from-scratch/#/progress');
  assert.equal(lib.asset('diagrams/x.svg'), '/quantum-from-scratch/diagrams/x.svg');
  assert.equal(lib.canonical('/learn/p03-l05'), 'https://quantumfromscratch.com/learn/p03-l05/');
  lib.setBase('/');
  assert.equal(lib.link('/learn/p03-l05'), '/learn/p03-l05/');
  assert.equal(lib.link('/'), '/');
  assert.equal(lib.canonical('/'), 'https://quantumfromscratch.com/');
  assert.equal(lib.ogSlug('/learn/p03-l05'), 'learn-p03-l05');
});

test('stripToText gives a clean description of the right length', () => {
  const md = '## Heading\n\n**Before** you [look](#/glossary), the qubit $|\\psi\\rangle$ costs \\$5.\n\n<figure><svg><text>hidden</text></svg><figcaption>hidden too</figcaption></figure>\n\n- one\n- two <em>three</em>\n\n$$E = mc^2$$';
  assert.equal(lib.stripToText(md, 200), 'Heading Before you look, the qubit |ψ⟩ costs $5. one two three');
  const long = lib.stripToText('word '.repeat(100), 155);
  assert.ok(long.length <= 155);
  assert.ok(long.endsWith('word…'));
  assert.equal(lib.stripToText('', 155), '');
});

test('renderMarkdown renders maths with KaTeX and leaves prices alone', () => {
  const html = lib.renderMarkdown('A state $|0\\rangle$ and a price of \\$5.\n\n$$a^2$$');
  assert.match(html, /class="katex"/);
  assert.match(html, /class="katex-display"/);
  assert.match(html, /a price of \$5\./);
  assert.doesNotMatch(html, /QFSMATH/);
  assert.doesNotMatch(lib.renderInline('plain *text*'), /<p>/);
});

test('localiseLinks turns app links and relative files into working paths', () => {
  lib.setBase('/b/');
  const out = lib.localiseLinks('<a href="#/learn/p00-l01">a</a><a href="#/progress">b</a><a href="#top">c</a><a href="https://x.org/">d</a><img src="diagrams/x.svg"><a href="/b/course/">e</a>', new Set(['/learn/p00-l01']));
  assert.equal(out, '<a href="/b/learn/p00-l01/">a</a><a href="/b/#/progress">b</a><a href="#top">c</a><a href="https://x.org/">d</a><img src="/b/diagrams/x.svg"><a href="/b/course/">e</a>');
  lib.setBase('/');
});

const TEMPLATE = `<!doctype html><html><head>
  <title>Home title</title>
  <meta name="description" content="Home description" />
  <link rel="canonical" href="https://quantumfromscratch.com/" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://quantumfromscratch.com/" />
  <meta property="og:title" content="Home" />
  <meta property="og:description" content="Home og" />
  <meta property="og:image" content="https://quantumfromscratch.com/og-image.png" />
  <meta name="twitter:title" content="Home" />
  <meta name="twitter:description" content="Home tw" />
  <meta name="twitter:image" content="https://quantumfromscratch.com/og-image.png" />
  <meta name="twitter:url" content="https://quantumfromscratch.com/" />
  <script type="module" crossorigin src="/base/assets/index-abc.js"></script>
</head><body>
  <a href="#/course">Course</a>
  <main id="app" tabindex="-1">
    <div id="view-home" class="view">
      <h1 id="hero-title">Home hero</h1>
    </div>

    <div id="view-page" class="view" hidden></div>
  </main>
</body></html>`;

test('a static page gets its own head and content, and nothing of the home page leaks', () => {
  assert.equal(baseOf(TEMPLATE), '/base/');
  lib.setBase('/base/');
  const page = { route: '/learn/p03-l05', kind: 'lesson', title: 'A "lesson" | Quantum from Scratch', description: 'About <qubits>', html: '<h1>Lesson</h1>' };
  const html = renderPage(TEMPLATE, page, { ogImage: 'https://quantumfromscratch.com/og/learn-p03-l05.png', jsonLd: [{ '@type': 'Article', name: '</script>' }] });
  assert.match(html, /<title>A &quot;lesson&quot; \| Quantum from Scratch<\/title>/);
  assert.match(html, /<meta name="description" content="About &lt;qubits&gt;" \/>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/quantumfromscratch\.com\/learn\/p03-l05\/" \/>/);
  assert.match(html, /property="og:image" content="https:\/\/quantumfromscratch\.com\/og\/learn-p03-l05\.png"/);
  assert.match(html, /property="og:type" content="article"/);
  assert.doesNotMatch(html, /Home (title|description|og|tw)|content="Home"/);
  assert.doesNotMatch(html, /"https:\/\/quantumfromscratch\.com\/"/);
  assert.match(html, /<script type="application\/ld\+json">\{"@type":"Article","name":"\\u003c\/script>"\}<\/script>/);
  assert.match(html, /<div id="prerender" data-route="\/learn\/p03-l05">\n<h1>Lesson<\/h1>/);
  assert.match(html, /<div id="view-home" class="view" hidden><\/div>\s*<template id="view-home-tpl">\s*<h1 id="hero-title">Home hero<\/h1>\s*<\/template>\s*<div id="view-page" class="view" hidden><\/div>/);
  assert.match(html, /<a href="\/base\/#\/course">Course<\/a>/);
  assert.ok(html.indexOf('id="prerender"') > html.indexOf('<main'));
  // Without an image of its own the page keeps the default one
  assert.match(renderPage(TEMPLATE, page), /property="og:image" content="https:\/\/quantumfromscratch\.com\/og-image\.png"/);
  lib.setBase('/');
});

test('the home page only gains links and JSON-LD, and running twice changes nothing', () => {
  const links = [{ href: '/base/course/', label: 'Course outline' }];
  const once = renderHome(TEMPLATE, links, { jsonLd: [{ '@type': 'WebSite' }] });
  assert.match(once, /<div id="prerender" data-route="\/"><nav[^>]*><h2>Browse the site<\/h2><ul><li><a href="\/base\/course\/">Course outline<\/a><\/li><\/ul><\/nav><\/div>/);
  assert.match(once, /<title>Home title<\/title>/);
  assert.match(once, /<h1 id="hero-title">Home hero<\/h1>/);
  assert.equal(cleanTemplate(once), TEMPLATE);
  assert.equal(renderHome(cleanTemplate(once), links, { jsonLd: [{ '@type': 'WebSite' }] }), once);
});

test('the sitemap has one entry per page, with lastmod only when known', () => {
  const xml = sitemapXml([{ loc: 'https://quantumfromscratch.com/', priority: 1 }, { loc: 'https://quantumfromscratch.com/course/', lastmod: '2026-01-02' }]);
  assert.equal((xml.match(/<url>/g) || []).length, 2);
  assert.equal((xml.match(/<lastmod>/g) || []).length, 1);
  assert.match(xml, /<loc>https:\/\/quantumfromscratch\.com\/course\/<\/loc>\n    <lastmod>2026-01-02<\/lastmod>/);
  assert.match(xml, /<priority>1\.0<\/priority>/);
});
