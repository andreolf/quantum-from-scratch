// Quantum jobs board: the kinds of role and the wording around the list.
// Shared by the app's view (../views/jobs.js) and the static pages
// (scripts/seo/pages/jobs.mjs). No browser APIs here.

// [id, label] of each kind of role; the id is the `path` of a job in jobs.json and the address #/jobs/<id>.
export const JOB_PATHS = [
  ['software', 'Software'],
  ['hardware', 'Hardware'],
  ['research', 'Research'],
  ['security', 'Security'],
  ['business', 'Everything else'],
];

// fmtDate('2026-12-12') -> '12 Dec 2026' ('' when the date cannot be read).
export function fmtDate(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

// The sentence under the heading, from the contents of jobs.json.
export const jobsLede = (data) => `${data.jobs.length} open roles at ${data.companies.length} quantum computing companies, taken from each company's own careers page. Last updated ${fmtDate(data.updated)}.`;

// The notes under the list. Each item is HTML (links use the app's #/ addresses).
export const JOBS_ABOUT_TITLE = 'About this list';
export const JOBS_ABOUT = [
  'Every link goes to the company\'s own application page. We are not connected to these companies and take no part in hiring.',
  'Roles are sorted into kinds by their title alone, so some will be in the wrong group.',
  'It covers companies that publish their openings in a form we can read. Large employers such as IBM, Google and Quantinuum run their own careers sites and are not included, and most post-quantum security jobs are at banks, cloud providers and security firms, not at the companies here.',
  'Not sure which kind fits you? <a href="#/engineer">Become a quantum engineer</a> explains each one and the lessons that prepare for it.',
];
