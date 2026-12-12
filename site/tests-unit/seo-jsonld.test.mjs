// Structured data (schema.org JSON-LD) of the static pages: scripts/seo/jsonld.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as lib from '../scripts/seo/lib.mjs';
import { jsonLdFor } from '../scripts/seo/jsonld.mjs';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://quantumfromscratch.com';

// Things the site has no data for. None may ever appear, on any type, at any depth.
const FORBIDDEN = [
  'aggregateRating', 'review', 'reviewCount', 'ratingValue', 'ratingCount', 'bestRating', 'worstRating', 'reviewRating',
  'totalHistoricalEnrollment', 'numberOfStudents', 'timeRequired', 'duration', 'timeToComplete', 'courseWorkload',
  'courseSchedule', 'repeatCount', 'repeatFrequency', 'startDate', 'endDate', 'educationalCredentialAwarded',
  'occupationalCredentialAwarded', 'numberOfCredits', 'instructor', 'award', 'offers', 'price', 'priceCurrency',
  'baseSalary', 'employmentType', 'hiringOrganization', 'jobLocation', 'validThrough', 'datePosted',
  'datePublished', 'dateCreated', 'foundingDate', 'founder', 'email', 'telephone', 'address', 'logo', 'potentialAction',
  'acceptedAnswer', 'suggestedAnswer', 'eduQuestionType', 'interactionStatistic', 'wordCount', 'articleBody', 'text',
];
const FORBIDDEN_TYPES = ['JobPosting', 'FAQPage', 'Quiz', 'Question', 'Answer', 'Review', 'AggregateRating', 'Offer', 'EducationalOccupationalCredential'];
// Links that leave the site on purpose: the source, the licence, the author's profile, and job adverts.
const EXTERNAL_OK = (key, value, owner) => (
  (key === 'sameAs' && value === 'https://github.com/andreolf/quantum-from-scratch')
  || (key === 'license' && value === 'https://github.com/andreolf/quantum-from-scratch/blob/main/LICENSE')
  || (key === 'url' && owner['@type'] === 'Person' && value === 'https://x.com/francescoswiss')
);
const URL_KEYS = new Set(['@id', 'url', 'item', 'mainEntityOfPage', 'image', 'sameAs', 'license']);

function walk(node, visit, owner = null, key = null) {
  if (Array.isArray(node)) { node.forEach((n) => walk(n, visit, owner, key)); return; }
  if (node && typeof node === 'object') {
    visit.object(node);
    for (const [k, v] of Object.entries(node)) walk(v, visit, node, k);
    return;
  }
  visit.leaf(node, key, owner);
}

// The checks every page's JSON-LD must pass. `externalLists` allows off-site urls inside ItemLists (job adverts).
function check(objects, label, { externalLists = false } = {}) {
  assert.ok(Array.isArray(objects) && objects.length > 0, `${label}: no JSON-LD`);
  const json = JSON.stringify(objects);
  assert.deepEqual(JSON.parse(json), objects, `${label}: does not survive JSON`);
  assert.doesNotMatch(json, /undefined|NaN|\[object Object\]|""|\[\]|\{\}|:null/, `${label}: has an empty or broken value`);
  const script = objects.map(lib.jsonLdScript).join('');
  assert.doesNotMatch(script.replace(/<\/?script[^>]*>/g, ''), /</, `${label}: raw < inside a script tag`);
  for (const obj of objects) {
    assert.equal(obj['@context'], 'https://schema.org', `${label}: @context`);
    assert.ok(obj['@type'], `${label}: @type`);
    walk(obj, {
      object(o) {
        for (const k of Object.keys(o)) assert.ok(!FORBIDDEN.includes(k), `${label}: invented field ${k}`);
        for (const t of [].concat(o['@type'] || [])) assert.ok(!FORBIDDEN_TYPES.includes(t), `${label}: type ${t} must not be emitted`);
      },
      leaf(value, key, owner) {
        assert.ok(['string', 'number', 'boolean'].includes(typeof value), `${label}: ${key} is ${value}`);
        if (typeof value === 'string') assert.ok(value.trim().length > 0, `${label}: ${key} is empty`);
        if (!URL_KEYS.has(key)) return;
        if (value.startsWith(SITE + '/')) return;
        const inJobList = externalLists && key === 'url' && owner['@type'] === 'ListItem';
        assert.ok(inJobList ? /^https?:\/\/\S+$/.test(value) : EXTERNAL_OK(key, value, owner), `${label}: ${key} is not an absolute URL of this site: ${value}`);
      },
    });
  }
  return objects;
}

const types = (objects) => objects.flatMap((o) => [].concat(o['@type']));
const byType = (objects, type) => objects.find((o) => [].concat(o['@type']).includes(type));

function checkCrumbs(objects, label, expected) {
  const crumbs = byType(objects, 'BreadcrumbList');
  assert.ok(crumbs, `${label}: no BreadcrumbList`);
  const items = crumbs.itemListElement;
  assert.ok(items.length >= 2, `${label}: Google needs at least two breadcrumbs`);
  items.forEach((it, i) => {
    assert.equal(it['@type'], 'ListItem');
    assert.equal(it.position, i + 1);
    assert.ok(it.name && it.item, `${label}: breadcrumb ${i + 1} needs name and item`);
  });
  if (expected) assert.deepEqual(items.map((it) => [it.name, it.item]), expected, `${label}: breadcrumb trail`);
}

async function context() {
  lib.setBase('/');
  const ctx = { ...lib, out: path.join(siteDir, 'no-such-dir'), siteDir, base: '/', lessons: await lib.loadLessons(siteDir), pages: [], lastmod: () => '2026-12-01' };
  for (const f of ['lessons.mjs', 'course.mjs']) {
    const mod = await import(pathToFileURL(path.join(siteDir, 'scripts/seo/pages', f)).href);
    ctx.pages.push(...await mod.default(ctx));
  }
  return ctx;
}

// Pages other agents are adding, written to the agreed contract.
function extraPages(ctx) {
  const page = (route, kind, title, data, crumbs) => ({
    route, kind, title: ctx.pageTitle(title), description: `${title}: a page of the course.`, data,
    html: ctx.staticPage({ title, crumbs, body: '<p>Body</p>' }),
  });
  const jobs = [
    { company: 'Acme Quantum', title: 'Quantum Engineer', url: 'https://jobs.example.com/1', location: 'Zurich', date: '2026-12-01', path: 'hardware' },
    { company: 'Acme Quantum', title: 'Compiler Engineer', url: 'https://jobs.example.com/2', location: 'Remote', remote: true, path: 'software' },
    ...Array.from({ length: 40 }, (_, i) => ({ company: 'Qubit Co', title: `Role ${i}`, url: `https://jobs.example.com/x${i}`, location: 'Boston', path: 'software' })),
  ];
  const companies = [{ name: 'Acme Quantum', builds: 'Trapped-ion computers', count: 2 }];
  return [
    page('/glossary', 'glossary', 'Glossary', {}, [{ label: 'Home', route: '/' }, { label: 'Glossary' }]),
    page('/glossary/qubit', 'glossary-term', 'Qubit', { term: 'Qubit', slug: 'qubit', definition: 'The basic unit of quantum information: a two-level system with state α|0⟩ + β|1⟩.', lessons: ['p03-l01', 'p03-l05', 'nope'] }, [{ label: 'Glossary', route: '/glossary' }, { label: 'Qubit' }]),
    page('/glossary/t-gate', 'glossary-term', 'T gate', { term: 'T gate', slug: 't-gate', definition: 'A π/8 phase gate.' }),
    page('/diagrams', 'diagrams', 'Diagrams', {}),
    page('/engineer', 'engineer', 'Become a quantum engineer', { roles: [{ id: 'hardware', title: 'Hardware' }] }),
    page('/jobs', 'jobs', 'Quantum jobs', { jobs, companies, updated: '2026-12-12' }, [{ label: 'Home', route: '/' }, { label: 'Quantum jobs' }]),
    page('/jobs/hardware', 'jobs-path', 'Quantum hardware jobs', { path: 'hardware', jobs: jobs.slice(0, 1), companies, updated: '2026-12-12' }, [{ label: 'Quantum jobs', route: '/jobs' }, { label: 'Hardware' }]),
    page('/roadmap', 'roadmap', 'Roadmap', {}),
    page('/cast', 'cast', 'Meet the cast', {}),
    page('/something-new', 'never-seen-before', 'Something new', { anything: [1, 2, 3] }),
  ];
}

test('home page: WebSite, Organization, Person and one Course, by @id', async () => {
  const ctx = await context();
  const ld = check(jsonLdFor({ route: '/', kind: 'home' }, ctx), 'home');
  assert.deepEqual(types(ld), ['WebSite', 'Organization', 'Person', 'Course']);
  const site = byType(ld, 'WebSite');
  assert.equal(site.name, 'Quantum from Scratch');
  assert.equal(site.url, `${SITE}/`);
  assert.equal(site.publisher['@id'], byType(ld, 'Organization')['@id']);
  const course = byType(ld, 'Course');
  assert.equal(course['@id'], `${SITE}/#course`);
  assert.equal(course.isAccessibleForFree, true);
  assert.equal(course.inLanguage, 'en');
  assert.equal(course.provider['@id'], `${SITE}/#organization`);
  assert.deepEqual(course.hasCourseInstance, { '@type': 'CourseInstance', courseMode: 'Online' });
  assert.match(course.description, new RegExp(`${ctx.TOTAL_LESSONS} lessons in 16 phases`));
  assert.deepEqual(byType(ld, 'Person'), { '@context': 'https://schema.org', '@type': 'Person', '@id': `${SITE}/#author`, name: 'Francesco', url: 'https://x.com/francescoswiss' });
});

test('every lesson: a small LearningResource that points at the one Course, and its visible breadcrumb', async () => {
  const ctx = await context();
  const lessons = ctx.pages.filter((p) => p.kind === 'lesson');
  assert.equal(lessons.length, ctx.lessons.length);
  const positions = new Set();
  for (const page of lessons) {
    const ld = check(jsonLdFor(page, ctx), page.route);
    assert.deepEqual(types(ld), ['LearningResource', 'Article', 'BreadcrumbList']);
    const res = ld[0];
    assert.equal(res.url, `${SITE}${page.route}/`);
    assert.equal(res.name, page.data.title);
    assert.equal(res.isPartOf['@id'], `${SITE}/#course`);
    assert.equal(res.inLanguage, 'en');
    assert.equal(res.isAccessibleForFree, true);
    assert.equal(res.dateModified, '2026-12-01');
    assert.ok(Number.isInteger(res.position) && res.position >= 1);
    positions.add(res.position);
    assert.ok(res.description.length <= 300);
    const size = JSON.stringify(ld).length;
    assert.ok(size < 2500, `${page.route}: JSON-LD is ${size} bytes`);
    checkCrumbs(ld, page.route, [
      ['Course', `${SITE}/course/`],
      [`Phase ${page.data.phase}: ${page.data.phaseName}`, `${SITE}/course/#phase-${page.data.phase}`],
      [page.data.title, `${SITE}${page.route}/`],
    ]);
  }
  assert.equal(positions.size, lessons.length, 'positions are unique');
});

test('a lesson without a known date has no date at all', async () => {
  const ctx = await context();
  const page = { ...ctx.pages.find((p) => p.kind === 'lesson'), lastmod: undefined };
  const ld = check(jsonLdFor(page, ctx), 'undated lesson');
  assert.ok(!('dateModified' in ld[0]));
  assert.doesNotMatch(JSON.stringify(ld), /"date/);
});

test('breadcrumbs follow the base of the build but always name the live site', async () => {
  const ctx = await context();
  lib.setBase('/quantum-from-scratch/');
  try {
    const titles = await import(pathToFileURL(path.join(siteDir, 'scripts/seo/pages/lessons.mjs')).href);
    const page = (await titles.default(ctx)).find((p) => p.route === '/learn/p03-l05');
    const ld = check(jsonLdFor(page, ctx), 'based lesson');
    assert.equal(byType(ld, 'BreadcrumbList').itemListElement[1].item, `${SITE}/course/#phase-3`);
  } finally {
    lib.setBase('/');
  }
});

test('course page: the same Course with its stages, and every lesson in an ItemList', async () => {
  const ctx = await context();
  const page = ctx.pages.find((p) => p.kind === 'course');
  const ld = check(jsonLdFor(page, ctx), '/course');
  assert.deepEqual(types(ld), ['CollectionPage', 'Course', 'ItemList', 'BreadcrumbList']);
  const course = byType(ld, 'Course');
  assert.equal(course['@id'], `${SITE}/#course`);
  assert.equal(course.syllabusSections.length, ctx.STAGES.length);
  const items = byType(ld, 'ItemList');
  assert.equal(course.hasPart['@id'], items['@id']);
  assert.equal(items.numberOfItems, ctx.lessons.length);
  assert.deepEqual(items.itemListElement.map((it) => it.url), ctx.lessons.map((l) => `${SITE}/learn/${l.id}/`));
  assert.deepEqual(items.itemListElement.map((it) => it.position), ctx.lessons.map((_, i) => i + 1));
  checkCrumbs(ld, '/course', [['Home', `${SITE}/`], ['Course outline: all phases and lessons', `${SITE}/course/`]]);
});

test('pages still being written: glossary, jobs, guides and kinds nobody has heard of', async () => {
  const ctx = await context();
  const extra = extraPages(ctx);
  ctx.pages.push(...extra);
  const ld = Object.fromEntries(extra.map((p) => [p.route, check(jsonLdFor(p, ctx), p.route, { externalLists: p.kind.startsWith('jobs') })]));
  for (const p of extra) checkCrumbs(ld[p.route], p.route);

  const set = byType(ld['/glossary'], 'DefinedTermSet');
  assert.deepEqual(set.hasDefinedTerm.map((t) => [t.name, t.url]), [['Qubit', `${SITE}/glossary/qubit/`], ['T gate', `${SITE}/glossary/t-gate/`]]);
  const term = byType(ld['/glossary/qubit'], 'DefinedTerm');
  assert.equal(term.name, 'Qubit');
  assert.match(term.description, /two-level system/);
  assert.equal(term.inDefinedTermSet['@id'], set['@id']);
  assert.deepEqual(term.subjectOf, [{ '@id': `${SITE}/learn/p03-l01/#lesson` }, { '@id': `${SITE}/learn/p03-l05/#lesson` }]);
  assert.equal(term['@id'], set.hasDefinedTerm[0]['@id']);
  checkCrumbs(ld['/glossary/qubit'], 'term', [['Glossary', `${SITE}/glossary/`], ['Qubit', `${SITE}/glossary/qubit/`]]);
  // No visible trail on this one: Home, the parent page, the page.
  checkCrumbs(ld['/glossary/t-gate'], 'term', [['Home', `${SITE}/`], ['Glossary', `${SITE}/glossary/`], ['T gate', `${SITE}/glossary/t-gate/`]]);

  const jobs = byType(ld['/jobs'], 'ItemList');
  assert.equal(jobs.numberOfItems, 42);
  assert.equal(jobs.itemListElement.length, 25);
  assert.deepEqual(jobs.itemListElement[0], { '@type': 'ListItem', position: 1, name: 'Quantum Engineer, Acme Quantum', url: 'https://jobs.example.com/1' });
  assert.equal(byType(ld['/jobs'], 'CollectionPage').dateModified, '2026-12-12');
  assert.doesNotMatch(JSON.stringify(ld['/jobs']), /JobPosting|Zurich|Remote/);
  checkCrumbs(ld['/jobs/hardware'], 'jobs path', [['Quantum jobs', `${SITE}/jobs/`], ['Hardware', `${SITE}/jobs/hardware/`]]);

  assert.deepEqual(types(ld['/something-new']), ['WebPage', 'BreadcrumbList']);
  assert.deepEqual(types(ld['/diagrams']), ['CollectionPage', 'BreadcrumbList']);
});

test('broken input never throws and never invents', async () => {
  const ctx = await context();
  assert.deepEqual(jsonLdFor(null, ctx), []);
  assert.deepEqual(jsonLdFor({}, ctx), []);
  assert.deepEqual(jsonLdFor({ route: 'no-slash', kind: 'lesson' }, ctx), []);
  const bad = [
    { route: '/learn/x', kind: 'lesson' },
    { route: '/learn/y', kind: 'lesson', title: 'Y', description: 'Y.', data: null, html: null },
    { route: '/course', kind: 'course', title: 'C', description: 'C.', data: { stages: 'no', lessons: 7 } },
    { route: '/glossary/z', kind: 'glossary-term', title: 'Z', description: 'Z.', data: { lessons: 'p03-l01' } },
    { route: '/jobs', kind: 'jobs', title: 'J', description: 'J.', data: { jobs: [null, { title: 'No link' }, { url: 'javascript:alert(1)', title: 'Bad' }], updated: 'yesterday' } },
    { route: '/jobs/x', kind: 'jobs-path', title: 'J', description: '', data: {} },
    { route: '/toString', kind: 'toString', title: 'T', description: 'T.' },
  ];
  for (const page of bad) {
    const ld = check(jsonLdFor(page, ctx), `${page.kind} ${page.route}`);
    checkCrumbs(ld, page.route);
    assert.doesNotMatch(JSON.stringify(ld), /yesterday|javascript:|No link/);
  }
  // Even with no context at all.
  for (const c of [undefined, null, {}]) {
    check(jsonLdFor({ route: '/', kind: 'home' }, c), 'home without ctx');
    checkCrumbs(check(jsonLdFor({ route: '/learn/p03-l05', kind: 'lesson', title: 'M', description: 'M.' }, c), 'lesson without ctx'), 'lesson without ctx');
  }
});

test('output is deterministic', async () => {
  const ctx = await context();
  const all = () => JSON.stringify([{ route: '/', kind: 'home' }, ...ctx.pages].map((p) => jsonLdFor(p, ctx)));
  assert.equal(all(), all());
  assert.doesNotMatch(fs.readFileSync(path.join(siteDir, 'scripts/seo/jsonld.mjs'), 'utf8'), /Date\.now|new Date|fetch\(|https?\.request|Math\.random/);
});
