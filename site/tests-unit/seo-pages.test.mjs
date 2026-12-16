// Static pages for everything that is not a lesson: glossary, diagrams,
// engineer, jobs, roadmap and cast (scripts/seo/pages/*.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as lib from '../scripts/seo/lib.mjs';
import glossary from '../scripts/seo/pages/glossary.mjs';
import diagrams from '../scripts/seo/pages/diagrams.mjs';
import engineer from '../scripts/seo/pages/engineer.mjs';
import jobs from '../scripts/seo/pages/jobs.mjs';
import roadmap from '../scripts/seo/pages/roadmap.mjs';
import cast from '../scripts/seo/pages/cast.mjs';
import hire from '../scripts/seo/pages/hire.mjs';
import { TERMS, termSlug } from '../src/data/glossary.js';
import { JOB_PATHS } from '../src/data/jobs.js';
import { ROADMAP_STEPS } from '../src/data/roadmap.js';
import { PHASE_NAMES, PHASE_LESSON_COUNTS } from '../src/course.js';
import { DIAGRAMS } from '../src/diagram-list.js';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jobsJson = JSON.parse(fs.readFileSync(path.join(siteDir, 'public', 'jobs.json'), 'utf8'));

lib.setBase('/');
const ctx = { ...lib, siteDir, base: '/', lessons: await lib.loadLessons(siteDir), pages: [], lastmod: () => undefined };
const groups = {
  glossary: await glossary(ctx), diagrams: await diagrams(ctx), engineer: await engineer(ctx),
  jobs: await jobs(ctx), roadmap: await roadmap(ctx), cast: await cast(ctx), hire: await hire(ctx),
};
const pages = Object.values(groups).flat();
const byRoute = new Map(pages.map((p) => [p.route, p]));
const known = new Set([...pages.map((p) => p.route), '/course', ...ctx.lessons.map((l) => l.route)]);
const plain = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');

test('every static page has a route, a kind, its own title and a short description', () => {
  assert.equal(new Set(pages.map((p) => p.route)).size, pages.length);
  assert.equal(new Set(pages.map((p) => p.title)).size, pages.length);
  assert.equal(new Set(pages.map((p) => p.description)).size, pages.length);
  for (const p of pages) {
    assert.ok(p.kind, p.route);
    assert.ok(p.title.endsWith(' | Quantum from Scratch'), p.title);
    assert.ok(p.description.length >= 50 && p.description.length < 160, `${p.route}: ${p.description.length}`);
    assert.equal((p.html.match(/<h1\b/g) || []).length, 1, p.route);
    // A job page carries the company's own wording, which is not ours to restyle.
    if (p.kind === 'job') { assert.match(p.route, /^\/jobs\/j\/[a-z0-9-]+$/, p.route); assert.doesNotMatch(p.title + p.description, /undefined|NaN/); continue; }
    assert.match(p.route, /^\/[a-z0-9-]+(\/[a-z0-9-]+)?$/, p.route);
    assert.doesNotMatch(p.title + p.description, /!|undefined|NaN/);
    const text = p.html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(text, /undefined|\bNaN\b|\[object|\*\*|!/, p.route);
  }
});

test('links on the static pages go to pages that exist', () => {
  for (const p of pages) {
    const html = lib.localiseLinks(p.html, known);
    for (const m of html.matchAll(/\bhref="([^"]*)"/g)) {
      const href = m[1];
      if (/^(https?|mailto):/.test(href) || href.startsWith('#')) continue;
      if (href.startsWith('/#/')) { assert.match(href, /^\/#\/test-out\/[12]$/, `${p.route}: ${href}`); continue; }
      const target = href.split('#')[0];
      if (/\.(svg|png)$/.test(target)) { assert.ok(fs.existsSync(path.join(siteDir, 'public', target)), `${p.route}: ${href}`); continue; }
      assert.ok(known.has(target.replace(/\/$/, '')), `${p.route}: ${href}`);
    }
  }
});

test('glossary: one page per term, with the definition and its lesson', () => {
  assert.equal(groups.glossary.length, TERMS.length + 1);
  assert.equal(new Set(TERMS.map(([t]) => termSlug(t))).size, TERMS.length);
  const index = byRoute.get('/glossary');
  assert.equal(index.kind, 'glossary');
  for (const [term, definition, lesson] of TERMS) {
    const slug = termSlug(term);
    const p = byRoute.get(`/glossary/${slug}`);
    assert.ok(p, term);
    assert.equal(p.kind, 'glossary-term');
    assert.match(p.title, /^What is .+\? Definition \| Quantum from Scratch$/);
    assert.equal(p.data.term, term);
    assert.equal(p.data.slug, slug);
    assert.equal(p.data.definition, definition);
    assert.equal(p.data.lessons[0], lesson);
    assert.ok(p.html.includes(`<h1>${lib.esc(term)}</h1>`), term);
    assert.ok(plain(p.html).includes(definition), term);
    assert.ok(p.html.includes(`href="/learn/${lesson}/"`), term);
    assert.ok(p.html.includes('href="/glossary/"'), term);
    assert.ok(index.html.includes(`href="/glossary/${slug}/"`), term);
    assert.doesNotMatch(p.html, /\$[^$\s][^$]*\$/, `${term}: maths left as source`);
  }
  assert.equal(byRoute.get('/glossary/qubit').title, 'What is a qubit? Definition | Quantum from Scratch');
});

test('diagrams: every drawing with its alt text, caption and lesson', () => {
  const [p] = groups.diagrams;
  assert.equal(p.route, '/diagrams');
  assert.equal(p.kind, 'diagrams');
  assert.equal((p.html.match(/<img\b/g) || []).length, DIAGRAMS.length);
  for (const d of DIAGRAMS) {
    assert.ok(fs.existsSync(path.join(siteDir, 'public', 'diagrams', `${d.id}.svg`)), d.id);
    assert.ok(p.html.includes(`src="diagrams/${d.id}.svg"`), d.id);
    assert.ok(p.html.includes(d.caption), d.id);
    for (const id of d.lessons) assert.ok(p.html.includes(`href="/learn/${id}/"`), `${d.id} -> ${id}`);
  }
  assert.doesNotMatch(p.html, /alt=""/);
});

test('engineer: the five roles, no progress meters', () => {
  const [p] = groups.engineer;
  assert.equal(p.route, '/engineer');
  assert.equal(p.kind, 'engineer');
  assert.equal(p.data.roles.length, 5);
  for (const r of p.data.roles) {
    for (const key of ['title', 'does', 'asks', 'reach']) assert.ok(plain(p.html).includes(r[key]), `${r.id}.${key}`);
    for (const [list] of r.jobs || [[r.id]]) assert.ok(p.html.includes(`href="#/jobs/${list}"`), `${r.id} -> ${list}`);
  }
  assert.doesNotMatch(p.html, /eng-meter|Your progress/);
  assert.ok(p.html.includes('Phase 16: Applications and frontiers'));
});

test('jobs: one page for all roles and one per kind, from jobs.json', () => {
  assert.deepEqual(groups.jobs.filter((p) => p.kind !== 'job').map((p) => p.route), ['/jobs', ...JOB_PATHS.map(([id]) => `/jobs/${id}`)]);
  const all = byRoute.get('/jobs');
  assert.equal(all.kind, 'jobs');
  assert.equal(all.data.jobs.length, jobsJson.jobs.length);
  assert.equal(all.lastmod, jobsJson.updated);
  let sum = 0;
  for (const [id] of JOB_PATHS) {
    const p = byRoute.get(`/jobs/${id}`);
    assert.equal(p.kind, 'jobs-path');
    assert.equal(p.data.path, id);
    assert.equal(p.lastmod, jobsJson.updated);
    assert.ok(p.data.jobs.every((j) => j.path === id));
    assert.equal((p.html.match(/<li class="jobs-row">/g) || []).length, p.data.jobs.length);
    assert.ok(p.data.companies.every((c) => p.html.includes(lib.esc(c.builds))));
    assert.ok(p.html.includes('About this list'));
    sum += p.data.jobs.length;
  }
  assert.equal(sum, jobsJson.jobs.length);
  assert.equal(byRoute.get('/jobs/software').title, 'Quantum computing jobs: software roles | Quantum from Scratch');
  for (const m of all.html.matchAll(/<a\b[^>]*href="https?:[^>]*>/g)) assert.match(m[0], /rel="noopener"/);
  assert.doesNotMatch(all.html, /href="(?!https?:|\/|#\/)/);
});

test('roadmap and cast: one page each', () => {
  const [r] = groups.roadmap;
  assert.equal(r.route, '/roadmap');
  assert.equal(ROADMAP_STEPS.length, PHASE_LESSON_COUNTS.length);
  ROADMAP_STEPS.forEach((s, i) => {
    assert.equal(s.phase, i);
    assert.ok(r.html.includes(`Phase ${i}: ${lib.esc(s.title)}`));
    assert.ok(r.html.includes(`<p>${PHASE_LESSON_COUNTS[i]} lessons</p>`));
  });
  const [c] = groups.cast;
  assert.equal(c.route, '/cast');
  for (const card of c.data.cards) {
    assert.ok(plain(c.html).includes(card.quote), card.slug);
    assert.ok(c.html.includes(`href="/learn/${card.lesson}/"`), card.slug);
    assert.ok(fs.existsSync(path.join(siteDir, 'public', 'cards', `${card.slug}.png`)), card.slug);
  }
});

test('Phase 16 has the name the course view uses', () => {
  assert.equal(PHASE_NAMES[16], 'Applications and frontiers');
});

test('jobs: every role has its own page with the listing, an apply link and a JobPosting', () => {
  const pages = groups.jobs.filter((p) => p.kind === 'job');
  assert.equal(pages.length, jobsJson.jobs.length);
  assert.equal(new Set(pages.map((p) => p.route)).size, pages.length);
  let postings = 0;
  for (const p of pages) {
    const job = p.data.job;
    assert.equal(p.route, `/jobs/j/${job.id}`);
    assert.ok(p.title.startsWith(`${job.title} at ${job.company}`), p.title);
    assert.ok(p.html.includes(`href="${lib.esc(job.url)}"`), `${p.route} links to the company`);
    assert.ok(p.html.includes('Why this is a quantum job'), p.route);
    assert.ok(!/<script|<style|<img|<iframe|\son[a-z]+=|style=/i.test(p.html), `${p.route} carries no markup from the feed`);
    for (const ld of p.jsonLd) {
      postings++;
      assert.equal(ld['@type'], 'JobPosting');
      assert.equal(ld.title, job.title);
      assert.equal(ld.hiringOrganization.name, job.company);
      assert.match(ld.datePosted, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(ld.description.length > 200);
      assert.ok(ld.jobLocation || ld.jobLocationType === 'TELECOMMUTE');
    }
  }
  assert.ok(postings > pages.length * 0.8, `${postings} of ${pages.length} pages have a JobPosting`);
});
