// schema.org JSON-LD for the prerendered pages. prerender.mjs calls
// jsonLdFor(page, ctx) for every page descriptor and for the home page
// ({ route: '/', kind: 'home' }) and writes each returned object as a
// <script type="application/ld+json">.
//
// Rules this file keeps:
//   - Only facts the site states. No ratings, reviews, enrolment numbers, durations, prices or credentials.
//   - Deterministic: no clock, no network. Dates come from the page descriptor (git dates) or the data file.
//   - Small: names, short descriptions and links. Never the text of a lesson or of its quiz.
//   - One entity per thing, shared by @id: #website, #organization, #author, #course.
//
// What Google documents (Search Central, checked December 2026) and what follows from it:
//   - Breadcrumb: BreadcrumbList with at least two ListItems (position, name, item). Emitted on every page.
//   - Site name: WebSite with name and url, on the home page only.
//   - Organization: no required properties; home page only.
//   - Article: no required properties; headline, author, dateModified and image are recommended. Lessons use it.
//   - Course info, learning video, practice problems and FAQ rich results were all removed (2025 and 2026).
//     Course, LearningResource, DefinedTerm and friends are still emitted as plain schema.org, for other readers.
//   - Course list needs at least three courses. This site is one course, so no course carousel markup.
//   - Education Q&A accepts only eduQuestionType "Flashcard". The quizzes are multiple choice, so no Quiz markup.
//   - JobPosting requires a description and a page per job: each job page carries one (see pages/jobs.mjs); the list pages are plain lists.
import fs from 'node:fs';
import path from 'node:path';

const CONTEXT = 'https://schema.org';
const REPO = 'https://github.com/andreolf/quantum-from-scratch';
const LICENSE = `${REPO}/blob/main/LICENSE`;
// The footer credits the author by first name with a link to this profile, and nothing else.
const AUTHOR = { name: 'Francesco', url: 'https://x.com/francescoswiss' };
const MAX_JOBS = 25;
const MAX_DESCRIPTION = 300;

const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2})?)?$/.test(s);
const text = (s) => (typeof s === 'string' ? s.replace(/\s+/g, ' ').trim() : '');
const list = (v) => (Array.isArray(v) ? v : []);
const isHttp = (s) => typeof s === 'string' && /^https?:\/\/[^\s]+$/.test(s);

function shorten(s, max = MAX_DESCRIPTION) {
  const t = text(s);
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const at = cut.lastIndexOf(' ');
  return (at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,;:(\-–]+$/, '') + '…';
}

// Drop everything that is not a fact: undefined, null, '', empty arrays and empty objects, at any depth.
function prune(value) {
  if (Array.isArray(value)) {
    const out = value.map(prune).filter((v) => v !== undefined);
    return out.length ? out : undefined;
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      const p = prune(v);
      if (p !== undefined) out[k] = p;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string') return value.trim() ? value : undefined;
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
  return value;
}

function env(ctx) {
  const c = ctx || {};
  const SITE = (typeof c.SITE === 'string' && c.SITE ? c.SITE : 'https://quantumfromscratch.com').replace(/\/+$/, '');
  const SITE_NAME = c.SITE_NAME || 'Quantum from Scratch';
  const canonical = (route) => {
    const clean = String(route || '').replace(/^\/+|\/+$/g, '');
    return `${SITE}/${clean ? clean + '/' : ''}`;
  };
  // '/course#phase-3' -> 'https://quantumfromscratch.com/course/#phase-3'
  const abs = (route) => {
    const [p, frag] = String(route || '').split('#');
    return canonical(p) + (frag ? '#' + frag : '');
  };
  const lessons = list(c.lessons);
  const pages = list(c.pages);
  const core = Number.isFinite(c.TOTAL_LESSONS) ? c.TOTAL_LESSONS : lessons.filter((l) => !(c.isElectivePhase && c.isElectivePhase(l.phase))).length;
  const stages = list(c.STAGES);
  const corePhases = stages.filter((s) => !s.optional).flatMap((s) => list(s.phases)).length;
  return {
    c, SITE, SITE_NAME, canonical, abs, lessons, pages, core, stages, corePhases,
    base: typeof c.getBase === 'function' ? c.getBase() : (c.base || '/'),
    ids: { website: `${SITE}/#website`, org: `${SITE}/#organization`, author: `${SITE}/#author`, course: `${SITE}/#course` },
  };
}

const pageName = (page, e) => text(page.label) || text(page.title).replace(` | ${e.SITE_NAME}`, '') || e.SITE_NAME;

// ---- Entities shared by reference ----

const authorNode = (e) => ({ '@type': 'Person', '@id': e.ids.author, name: AUTHOR.name, url: AUTHOR.url });

const orgNode = (e) => ({
  '@type': 'Organization',
  '@id': e.ids.org,
  name: e.SITE_NAME,
  url: e.canonical('/'),
  description: 'An independent, open-source project that publishes a free quantum computing course. Not affiliated with any university or company.',
  sameAs: [REPO],
});

function courseDescription(e) {
  const count = e.core && e.corePhases ? `${e.core} lessons in ${e.corePhases} phases` : 'lessons';
  return `A free, open-source quantum computing course: ${count}, from complex numbers and linear algebra to Grover and Shor, then noise, error correction, hardware and post-quantum cryptography. Every lesson has a Beginner and an Advanced explanation and a quiz. No signup.`;
}

// The Course, in full. Used on the home page and on /course; other pages point at it by @id.
function courseNode(e, extra = {}) {
  return {
    '@type': 'Course',
    '@id': e.ids.course,
    name: e.SITE_NAME,
    description: courseDescription(e),
    url: e.canonical('/course'),
    inLanguage: 'en',
    isAccessibleForFree: true,
    license: LICENSE,
    educationalLevel: ['Beginner', 'Advanced'],
    about: { '@type': 'Thing', name: 'Quantum computing' },
    provider: { '@id': e.ids.org },
    author: { '@id': e.ids.author },
    // Online and self-paced is all the site says. No workload or schedule exists, so none is given.
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online' },
    ...extra,
  };
}

const courseRef = (e) => ({ '@type': 'Course', '@id': e.ids.course, name: e.SITE_NAME, url: e.canonical('/course') });

// ---- Breadcrumbs ----

const unesc = (s) => String(s)
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

// The trail the page shows (lib.breadcrumbs), read back from its html so the two cannot drift apart.
function visibleCrumbs(page, e) {
  const html = typeof page.html === 'string' ? page.html : '';
  const m = /<nav class="prerender-crumbs"[^>]*>([\s\S]*?)<\/nav>/.exec(html);
  if (!m) return [];
  const items = [];
  const re = /<a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>|<span aria-current="page">([\s\S]*?)<\/span>/g;
  for (let hit; (hit = re.exec(m[1]));) {
    if (hit[1] !== undefined) {
      let href = unesc(hit[1]);
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
        if (!href.startsWith(e.SITE + '/')) continue;
        href = href.slice(e.SITE.length);
      } else if (e.base !== '/' && href.startsWith(e.base)) {
        href = '/' + href.slice(e.base.length);
      }
      if (!href.startsWith('/') || href.startsWith('/#')) continue; // a link into the app is not a page
      items.push({ name: text(unesc(hit[2].replace(/<[^>]+>/g, ''))), url: e.abs(href) });
    } else {
      items.push({ name: text(unesc(hit[3].replace(/<[^>]+>/g, ''))), url: e.canonical(page.route) });
    }
  }
  return items.filter((it) => it.name);
}

// Without a visible trail: Home, then every parent route that is a real page, then the page.
function fallbackCrumbs(page, e) {
  const items = [{ name: 'Home', url: e.canonical('/') }];
  const parts = String(page.route || '').split('/').filter(Boolean);
  for (let i = 1; i < parts.length; i += 1) {
    const route = '/' + parts.slice(0, i).join('/');
    const parent = e.pages.find((p) => p && p.route === route);
    if (parent) items.push({ name: pageName(parent, e), url: e.canonical(route) });
  }
  items.push({ name: pageName(page, e), url: e.canonical(page.route) });
  return items;
}

function breadcrumbNode(page, e) {
  let items = visibleCrumbs(page, e);
  const own = e.canonical(page.route);
  if (items.length && items[items.length - 1].url !== own) items.push({ name: pageName(page, e), url: own });
  if (items.length < 2) items = fallbackCrumbs(page, e);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${own}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

// ---- Pages ----

function webPageNode(page, e, type = 'WebPage', extra = {}) {
  const url = e.canonical(page.route);
  return {
    '@type': type,
    '@id': url,
    url,
    name: pageName(page, e),
    description: shorten(page.description),
    inLanguage: 'en',
    isPartOf: { '@id': e.ids.website },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    dateModified: isDate(page.lastmod) ? page.lastmod : undefined,
    ...extra,
  };
}

function home(e) {
  return [
    {
      '@type': 'WebSite',
      '@id': e.ids.website,
      name: e.SITE_NAME,
      url: e.canonical('/'),
      description: courseDescription(e),
      inLanguage: 'en',
      publisher: { '@id': e.ids.org },
      author: { '@id': e.ids.author },
    },
    orgNode(e),
    authorNode(e),
    courseNode(e),
  ];
}

function ogImage(page, e) {
  if (!e.c.out || typeof e.c.ogSlug !== 'function') return undefined;
  const slug = e.c.ogSlug(page.route);
  try {
    return fs.existsSync(path.join(e.c.out, 'og', `${slug}.png`)) ? `${e.SITE}/og/${slug}.png` : undefined;
  } catch {
    return undefined;
  }
}

function lesson(page, e) {
  const d = page.data || {};
  const url = e.canonical(page.route);
  const title = text(d.title) || pageName(page, e);
  const index = e.lessons.findIndex((l) => l && l.id === d.id);
  const levels = [d.like5 ? 'Beginner' : null, (d.standard || d.deeper) ? 'Advanced' : null].filter(Boolean);
  const hasQuiz = list(d.quiz).length + list(d.beginnerQuiz).length > 0;
  const date = isDate(page.lastmod) ? page.lastmod : undefined;
  return [
    {
      '@type': ['LearningResource', 'Article'],
      '@id': `${url}#lesson`,
      mainEntityOfPage: url,
      url,
      name: title,
      headline: title,
      description: shorten(page.description),
      image: ogImage(page, e),
      inLanguage: 'en',
      isAccessibleForFree: true,
      license: LICENSE,
      learningResourceType: hasQuiz ? ['Lesson', 'Quiz'] : 'Lesson',
      educationalLevel: levels.length === 1 ? levels[0] : levels,
      position: index >= 0 ? index + 1 : undefined,
      articleSection: Number.isFinite(d.phase) && d.phaseName ? `Phase ${d.phase}: ${d.phaseName}` : undefined,
      isPartOf: courseRef(e),
      author: authorNode(e),
      publisher: { '@type': 'Organization', '@id': e.ids.org, name: e.SITE_NAME, url: e.canonical('/') },
      dateModified: date,
    },
    breadcrumbNode(page, e),
  ];
}

function course(page, e) {
  const d = page.data || {};
  const stages = list(d.stages).length ? list(d.stages) : e.stages;
  const lessons = list(d.lessons).length ? list(d.lessons) : e.lessons;
  const url = e.canonical(page.route);
  const phaseNames = list(e.c.PHASE_NAMES);
  const syllabus = stages.map((s) => ({
    '@type': 'Syllabus',
    name: text(s.title),
    description: [text(s.promise), list(s.phases).map((p) => (phaseNames[p] ? `Phase ${p}: ${phaseNames[p]}` : '')).filter(Boolean).join('; ')].filter(Boolean).join(' '),
  })).filter((s) => s.name);
  return [
    webPageNode(page, e, 'CollectionPage', { mainEntity: { '@id': e.ids.course } }),
    courseNode(e, { syllabusSections: syllabus, hasPart: { '@id': `${url}#lessons` } }),
    {
      '@type': 'ItemList',
      '@id': `${url}#lessons`,
      name: `Lessons of ${e.SITE_NAME}`,
      numberOfItems: lessons.length,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: lessons.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: text(l.title), url: e.canonical(l.route || `/learn/${l.id}`) })),
    },
    breadcrumbNode(page, e),
  ];
}

const termSetId = (e) => `${e.canonical('/glossary')}#terms`;

function glossary(page, e) {
  const d = page.data || {};
  const fromPages = e.pages.filter((p) => p && p.kind === 'glossary-term' && p.data && text(p.data.term))
    .map((p) => ({ name: text(p.data.term), url: e.canonical(p.route) }));
  const fromData = list(d.terms).filter((t) => t && text(t.term) && text(t.slug))
    .map((t) => ({ name: text(t.term), url: e.canonical(`${page.route}/${t.slug}`) }));
  const terms = fromPages.length ? fromPages : fromData;
  return [
    webPageNode(page, e, 'CollectionPage', { mainEntity: { '@id': termSetId(e) } }),
    {
      '@type': 'DefinedTermSet',
      '@id': termSetId(e),
      name: `${e.SITE_NAME} glossary`,
      description: shorten(page.description),
      url: e.canonical(page.route),
      inLanguage: 'en',
      isAccessibleForFree: true,
      license: LICENSE,
      hasDefinedTerm: terms.map((t) => ({ '@type': 'DefinedTerm', '@id': `${t.url}#term`, name: t.name, url: t.url })),
    },
    breadcrumbNode(page, e),
  ];
}

function glossaryTerm(page, e) {
  const d = page.data || {};
  const url = e.canonical(page.route);
  const known = new Set(e.lessons.map((l) => l && l.id));
  const lessons = list(d.lessons).filter((id) => typeof id === 'string' && known.has(id)).slice(0, 10);
  const name = text(d.term) || pageName(page, e);
  return [
    webPageNode(page, e, 'WebPage', { mainEntity: { '@id': `${url}#term` } }),
    {
      '@type': 'DefinedTerm',
      '@id': `${url}#term`,
      name,
      description: shorten(d.definition || page.description, 500),
      url,
      inDefinedTermSet: { '@type': 'DefinedTermSet', '@id': termSetId(e), name: `${e.SITE_NAME} glossary`, url: e.canonical('/glossary') },
      subjectOf: lessons.map((id) => ({ '@id': `${e.canonical(`/learn/${id}`)}#lesson` })),
    },
    breadcrumbNode(page, e),
  ];
}

// The list pages are a list of links to each job's own page; the JobPosting itself is on that page (pages/jobs.mjs).
function jobs(page, e) {
  const d = page.data || {};
  const url = e.canonical(page.route);
  const all = list(d.jobs).filter((j) => j && text(j.title) && isHttp(j.url));
  const shown = all.slice(0, MAX_JOBS);
  const node = webPageNode(page, e, 'CollectionPage', { mainEntity: all.length ? { '@id': `${url}#jobs` } : undefined });
  if (isDate(d.updated)) node.dateModified = d.updated;
  const out = [node];
  if (all.length) {
    out.push({
      '@type': 'ItemList',
      '@id': `${url}#jobs`,
      name: pageName(page, e),
      numberOfItems: all.length,
      itemListElement: shown.map((j, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: text(j.company) ? `${text(j.title)}, ${text(j.company)}` : text(j.title),
        url: /^[a-z0-9-]+$/.test(j.id || '') ? e.canonical(`/jobs/j/${j.id}`) : j.url,
      })),
    });
  }
  out.push(breadcrumbNode(page, e));
  return out;
}

function generic(page, e, type = 'WebPage', extra = {}) {
  return [webPageNode(page, e, type, extra), breadcrumbNode(page, e)];
}

const KINDS = {
  lesson,
  course,
  glossary,
  'glossary-term': glossaryTerm,
  jobs,
  'jobs-path': jobs,
  diagrams: (page, e) => generic(page, e, 'CollectionPage', { about: { '@id': e.ids.course } }),
  engineer: (page, e) => generic(page, e, 'WebPage', { about: { '@type': 'Thing', name: 'Careers in quantum computing' }, author: authorNode(e) }),
  roadmap: (page, e) => generic(page, e, 'WebPage', { about: { '@id': e.ids.course } }),
  hire: (page, e) => generic(page, e, 'ContactPage', { about: { '@type': 'Thing', name: 'Hiring in quantum computing' } }),
  cast: (page, e) => generic(page, e, 'WebPage', { about: { '@id': e.ids.course } }),
};

// jsonLdFor(page, ctx) -> array of JSON-LD objects for the page. Never throws: a page whose data is not what
// this file expects gets the minimum (WebPage and BreadcrumbList), and a page without a route gets nothing.
export function jsonLdFor(page, ctx) {
  let e;
  try {
    e = env(ctx);
  } catch {
    return [];
  }
  const finish = (nodes) => list(nodes).map(prune).filter(Boolean).map((n) => ({ '@context': CONTEXT, ...n }));
  if (!page || typeof page !== 'object') return [];
  if (page.kind === 'home' || page.route === '/') {
    try { return finish(home(e)); } catch { return []; }
  }
  if (typeof page.route !== 'string' || !page.route.startsWith('/')) return [];
  try {
    const build = Object.prototype.hasOwnProperty.call(KINDS, page.kind) ? KINDS[page.kind] : generic;
    return finish(build(page, e));
  } catch {
    try {
      return finish(generic({ route: page.route, title: page.title, label: page.label, description: page.description, lastmod: page.lastmod }, e));
    } catch {
      return [];
    }
  }
}
