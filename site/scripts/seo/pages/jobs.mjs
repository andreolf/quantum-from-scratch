// The quantum jobs board: /jobs (every open role), one page per kind of
// role at /jobs/<path>, and one page per job at /jobs/j/<id> with the
// listing text from public/jobs-detail/<id>.json. The list is site/public/jobs.json, refreshed by
// scripts/build-jobs.mjs; the wording is the app's (site/src/data/jobs.js).
import path from 'node:path';
import fs from 'node:fs';
import { JOB_LEVELS, JOB_PATHS, JOBS_ABOUT, JOBS_ABOUT_TITLE, fmtDate, jobsCourseHtml, jobsLede, labelOf } from '../../../src/data/jobs.js';
import { jobPageBody, jobRowHtml } from '../../../src/data/job-page.js';
import { pinSponsored } from '../../../src/data/sponsored.js';

const PATH_LABEL = Object.fromEntries(JOB_PATHS);
// How each kind reads in a title and a sentence.
const KIND = { business: 'everything else', marketing: 'marketing and sales roles', product: 'product and project roles' };
const kindOf = (id) => KIND[id] || `${PATH_LABEL[id].toLowerCase()} roles`;

export default async function pages(ctx) {
  const { esc, link } = ctx;
  const data = ctx.readJson(path.join(ctx.siteDir, 'public', 'jobs.json'));
  if (!data || !Array.isArray(data.jobs) || !Array.isArray(data.companies)) return [];
  const updated = /^\d{4}-\d{2}-\d{2}$/.test(data.updated || '') ? data.updated : undefined;
  const builds = new Map(data.companies.map((c) => [c.name, c.builds]));
  const countOf = (id) => data.jobs.filter((j) => j.path === id).length;
  const roles = (n) => (n === 1 ? '1 role' : `${n} roles`);

  const chips = (current) => `<nav class="jobs-chips" aria-label="Kind of role">
<a class="jobs-chip${current ? '' : ' active'}" href="${link('/jobs')}"${current ? '' : ' aria-current="page"'}>All <span>${data.jobs.length}</span></a>
${JOB_PATHS.map(([id, label]) => `<a class="jobs-chip${current === id ? ' active' : ''}" href="${link(`/jobs/${id}`)}"${current === id ? ' aria-current="page"' : ''}>${esc(label)} <span>${countOf(id)}</span></a>`).join('\n')}
</nav>`;

  const row = (j) => jobRowHtml(j);

  const companiesHtml = (jobs) => {
    const counts = new Map();
    for (const j of jobs) counts.set(j.company, (counts.get(j.company) || 0) + 1);
    const list = data.companies.filter((c) => counts.has(c.name));
    return `<section class="jobs-companies" aria-labelledby="jobs-companies-h">
<h2 id="jobs-companies-h">Companies on this list</h2>
<ul>
${list.map((c) => `<li><strong>${esc(c.name)}</strong>: ${esc(c.builds)}, ${roles(counts.get(c.name))}</li>`).join('\n')}
</ul>
</section>`;
  };

  const about = `<section class="jobs-about" aria-labelledby="jobs-about-h">
<h2 id="jobs-about-h">${esc(JOBS_ABOUT_TITLE)}</h2>
<ul>
${JOBS_ABOUT.map((li) => `<li>${li}</li>`).join('\n')}
</ul>
</section>`;

  const page = (id) => {
    const jobs = id ? data.jobs.filter((j) => j.path === id) : data.jobs;
    const companies = data.companies.filter((c) => jobs.some((j) => j.company === c.name));
    const when = updated ? fmtDate(updated) : '';
    const n = jobs.length;
    const what = id === 'business'
      ? `open role${n === 1 ? '' : 's'} outside engineering, research, marketing, sales and product`
      : id === 'product' ? `open product and project role${n === 1 ? '' : 's'}`
        : `open ${PATH_LABEL[id || 'software'].toLowerCase()} role${n === 1 ? '' : 's'}`;
    const at = `${companies.length} quantum computing ${companies.length === 1 ? 'company' : 'companies'}`;
    const lede = id
      ? `${n} ${what} at ${at}, taken from each company's own careers page.${when ? ` Last updated ${when}.` : ''}`
      : jobsLede(data);
    const body = `${jobsCourseHtml()}
<div class="jobs-filters">${chips(id)}</div>
<p class="jobs-count">${roles(jobs.length)}</p>
<ul class="jobs-list">
${pinSponsored(jobs).map(row).join('\n')}
</ul>
${companiesHtml(jobs)}
${about}`;
    return {
      route: id ? `/jobs/${id}` : '/jobs',
      kind: id ? 'jobs-path' : 'jobs',
      title: ctx.pageTitle(id ? `Quantum computing jobs: ${kindOf(id)}` : `Quantum computing jobs: open roles at ${data.companies.length} companies`),
      label: id ? undefined : 'Quantum computing jobs',
      description: id
        ? `${n} ${what} at ${at}, each with the listing and a link to apply.`
        : `${n} open roles at ${at}, by kind, country and level, each with the listing and a link to apply.`,
      html: `<div class="jobs-page">${ctx.staticPage({
        title: id ? `Quantum jobs: ${kindOf(id)}` : 'Quantum jobs',
        crumbs: id ? [{ label: 'Quantum jobs', route: '/jobs' }, { label: PATH_LABEL[id] }] : undefined,
        lede: esc(lede),
        body,
      })}</div>`,
      data: { ...(id ? { path: id } : {}), jobs, companies, updated: data.updated },
      lastmod: updated,
      priority: id ? 0.6 : 0.8,
    };
  };

  // ---- One page per job ---------------------------------------------------
  const detailOf = (id) => {
    const file = path.join(ctx.siteDir, 'public', 'jobs-detail', `${id}.json`);
    try { return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null; } catch { return null; }
  };
  const plain = (html) => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const TYPE = { 'Full-time': 'FULL_TIME', 'Part-time': 'PART_TIME', Internship: 'INTERN', Contract: 'CONTRACTOR' };

  // The same title can be open in two places; those pages name the place in their title.
  const titleCount = new Map();
  for (const j of data.jobs) { const k = `${j.title}|${j.company}`; titleCount.set(k, (titleCount.get(k) || 0) + 1); }
  const short = (t, n) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);

  const jobPage = (job) => {
    if (!/^[a-z0-9-]+$/.test(job.id || '')) return null;
    const detail = detailOf(job.id);
    const text = plain(detail && detail.html);
    const where = `${job.location}${job.remote && !/remote/i.test(job.location || '') ? ', remote' : ''}`;
    const level = labelOf(JOB_LEVELS, job.level);
    const twin = titleCount.get(`${job.title}|${job.company}`) > 1;
    const name = `${job.title} at ${job.company}${twin ? ` (${short(job.location, 40)})` : ''}`;
    const tail = ` ${PATH_LABEL[job.path]} role${level ? `, ${level.toLowerCase()}` : ''}. Listing and link to apply.`;
    const description = `${short(`${short(job.title, 60)} at ${job.company}, ${where}.`, 157 - tail.length)}${tail}`;
    // Google only accepts a JobPosting that has the description and a place (or says it is fully remote).
    const posting = text.length > 200 && job.date && ((job.countries || []).length || job.work === 'Remote') ? [{
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: job.title,
      description: detail.html,
      datePosted: job.date,
      hiringOrganization: { '@type': 'Organization', name: job.company },
      ...((job.countries || []).length ? { jobLocation: job.countries.map((c) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location.split(/[;,]/)[0].trim(), addressCountry: c } })) } : {}),
      ...(job.work === 'Remote' ? { jobLocationType: 'TELECOMMUTE', ...((job.countries || []).length ? { applicantLocationRequirements: job.countries.map((c) => ({ '@type': 'Country', name: c })) } : {}) } : {}),
      ...(TYPE[job.type] ? { employmentType: TYPE[job.type] } : {}),
      directApply: false,
      url: ctx.canonical(`/jobs/j/${job.id}`),
    }] : [];
    return {
      route: `/jobs/j/${job.id}`,
      kind: 'job',
      title: ctx.pageTitle(name),
      description,
      html: `<div class="jobs-page job-page">${ctx.staticPage({
        title: job.title,
        crumbs: [{ label: 'Quantum jobs', route: '/jobs' }, { label: PATH_LABEL[job.path], route: `/jobs/${job.path}` }, { label: job.title }],
        body: jobPageBody({ job, detail, builds: builds.get(job.company), jobs: data.jobs, updated }),
      })}</div>`,
      data: { job },
      jsonLd: posting,
      lastmod: job.date && job.date > '2000' ? job.date : updated,
      priority: 0.4,
    };
  };

  return [page(), ...JOB_PATHS.map(([id]) => page(id)), ...data.jobs.map(jobPage).filter(Boolean)];
}
