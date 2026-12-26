// The page of one job, as HTML. Shared by the app (../views/jobs.js) and the
// static pages (scripts/seo/pages/jobs.mjs), so both read the same. Links to
// other pages use the app's #/ addresses; the static build rewrites them.
// No browser APIs here.
import { JOB_PATHS, TOPICS, fmtDate, jobFacts, jobRoute, labelOf, relatedJobs, whyQuantum } from './jobs.js';
import { PHASE_NAMES, firstLessonOf } from '../course.js';
import { isSponsored } from './sponsored.js';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// One line of a job list: the title links to the job's own page on this site.
export function jobRowHtml(j, { testid = false } = {}) {
  const where = `${esc(j.location)}${j.remote && !/remote/i.test(j.location || '') ? ' · Remote' : ''}`;
  const paid = isSponsored(j);
  return `<li class="jobs-row${paid ? ' jobs-row-sponsored' : ''}"${testid ? ' data-testid="job-row"' : ''}>
<a class="jobs-title" href="#${jobRoute(j)}">${esc(j.title)}</a>
<span class="jobs-meta"><strong>${esc(j.company)}</strong> · ${where}${j.salary ? ` · ${esc(j.salary)}` : ''}</span>
<span class="jobs-side">${paid ? '<span class="jobs-tag jobs-sponsored">Sponsored</span>' : ''}<span class="jobs-tag">${esc(labelOf(JOB_PATHS, j.path))}</span>${j.date && fmtDate(j.date) ? `<time datetime="${esc(j.date)}">${fmtDate(j.date)}</time>` : ''}</span>
</li>`;
}

// The phases that teach the topics a listing names, most specific first, without repeats.
export function phasesFor(job) {
  const out = [];
  for (const t of TOPICS) if ((job.topics || []).includes(t.id)) for (const p of t.phases) if (!out.includes(p)) out.push(p);
  return out.slice(0, 5);
}

// jobPageBody({ job, detail, builds, jobs, updated }) -> everything under the <h1>.
// `detail` is the job's file in public/jobs-detail (may be missing: the facts and the apply link still show).
export function jobPageBody({ job, detail, builds, jobs = [], updated }) {
  const why = whyQuantum(job, builds);
  const topics = TOPICS.filter((t) => (job.topics || []).includes(t.id));
  const phases = phasesFor(job);
  const { same, similar } = relatedJobs(job, jobs);
  const paid = isSponsored(job);
  const apply = `<a class="btn btn-primary job-apply" href="${esc(job.url)}" target="_blank" rel="noopener" data-testid="job-apply" data-job="${esc(job.id)}" data-company="${esc(slugOf(job.company))}" data-path="${esc(job.path)}" data-level="${esc(job.level || '')}" data-quantum="${esc(job.quantum || '')}"${paid ? ' data-sponsored="yes"' : ''}>Apply on ${esc(job.company)}'s site <span aria-hidden="true">↗</span></a>`;
  const posted = job.date && fmtDate(job.date) ? `Posted <time datetime="${esc(job.date)}">${fmtDate(job.date)}</time>` : '';

  return `<p class="job-where"><strong>${esc(job.company)}</strong> · ${esc(job.location)}${job.remote && !/remote/i.test(job.location || '') ? ' · Remote' : ''}</p>
<ul class="job-facts" aria-label="Key facts">
${paid ? '<li class="job-sponsored" data-testid="job-sponsored">Sponsored</li>' : ''}
${jobFacts(job).map((f) => `<li>${esc(f)}</li>`).join('\n')}
${posted ? `<li class="job-posted">${posted}</li>` : ''}
</ul>
<p class="job-actions">${apply}</p>

<section class="job-why" aria-labelledby="job-why-h">
<h2 id="job-why-h">Why this is a quantum job</h2>
<p><strong>${esc(why.label)}.</strong> ${esc(why.text)}</p>
${topics.length ? `<p class="job-topics-line">The listing mentions:</p>
<ul class="job-topics">${topics.map((t) => `<li>${esc(t.label)}</li>`).join('')}</ul>` : ''}
${phases.length ? `<p class="job-topics-line">Lessons in this course that cover it:</p>
<ul class="job-phases">${phases.map((p) => `<li><a class="jobs-course-link" data-to="lesson" data-from="job" href="#/learn/${firstLessonOf(p)}">Phase ${p}: ${esc(PHASE_NAMES[p])}</a></li>`).join('')}</ul>` : `<p class="job-topics-line">New to the field? <a class="jobs-course-link" data-to="lesson" data-from="job" href="#/learn/${firstLessonOf(0)}">Phase 0: ${esc(PHASE_NAMES[0])}</a> explains what these machines are in plain words.</p>`}
<p class="job-guess">This rating is worked out from the wording of the listing, so treat it as a guess. <a href="#/engineer">What each kind of quantum job asks for</a>.</p>
</section>

<section class="job-listing" aria-labelledby="job-listing-h">
<h2 id="job-listing-h">The listing</h2>
${detail && detail.html
    ? `<div class="job-text" data-testid="job-text">${detail.html}</div>`
    : `<p class="job-text-missing">The full text is on ${esc(job.company)}'s page.</p>`}
<p class="job-actions">${apply}</p>
<p class="job-source">Taken from ${esc(job.company)}'s own careers page${updated && fmtDate(updated) ? `, last checked ${fmtDate(updated)}` : ''}. The company's page is the official version, and applications go to the company. We are not connected to ${esc(job.company)} and earn nothing from applications.</p>
</section>

${same.length ? `<section class="job-more" aria-labelledby="job-same-h">
<h2 id="job-same-h">More roles at ${esc(job.company)}</h2>
<ul class="jobs-list">
${same.map((j) => jobRowHtml(j)).join('\n')}
</ul>
</section>` : ''}
${similar.length ? `<section class="job-more" aria-labelledby="job-similar-h">
<h2 id="job-similar-h">Similar roles at other companies</h2>
<ul class="jobs-list">
${similar.map((j) => jobRowHtml(j)).join('\n')}
</ul>
</section>` : ''}
<p class="job-back"><a href="#/jobs/${esc(job.path)}">${esc({ business: 'Everything else', product: 'All product and project roles' }[job.path] || `All ${labelOf(JOB_PATHS, job.path).toLowerCase()} roles`)}</a> · <a href="#/jobs">All quantum jobs</a> · <a href="#/hire">Add a job</a></p>`;
}

// 'Alice & Bob' -> 'alice-bob': a short label for the anonymous "apply" event.
export function slugOf(name) {
  return String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
