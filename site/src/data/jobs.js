// Quantum jobs board: the kinds of role and the wording around the list.
// Shared by the app's view (../views/jobs.js) and the static pages
// (scripts/seo/pages/jobs.mjs). No browser APIs here.

// [id, label] of each kind of role; the id is the `path` of a job in jobs.json and the address #/jobs/<id>.
import { TOTAL_LESSONS, firstLessonOf } from '../course.js';

export const JOB_PATHS = [
  ['software', 'Software'],
  ['hardware', 'Hardware'],
  ['research', 'Research'],
  ['security', 'Security'],
  ['marketing', 'Marketing and sales'],
  ['product', 'Product and projects'],
  ['business', 'Everything else'],
];

// fmtDate('2026-12-12') -> '12 Dec 2026' ('' when the date cannot be read).
export function fmtDate(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

// The sentence under the heading, from the contents of jobs.json.
export const jobsLede = (data) => `${data.jobs.length} open roles at ${data.companies.length} quantum computing companies, taken daily from each company's own careers page. Last updated ${fmtDate(data.updated)}.`;

// The notes under the list. Each item is HTML (links use the app's #/ addresses).
// The way from the board into the course, for readers who arrive on the jobs
// list and have never seen the lessons. Same text in the app and on the static page.
export const jobsCourseHtml = () => `<aside class="jobs-course" data-testid="jobs-course" aria-label="Free course">
<p><strong>New to quantum computing?</strong> This site is also a free course: ${TOTAL_LESSONS} short lessons that start from zero and reach the topics these roles ask for. No sign-up.</p>
<p class="jobs-course-links"><a class="btn btn-primary btn-small jobs-course-link" data-to="lesson" data-from="list" href="#/learn/${firstLessonOf(0)}">Start lesson 1</a> <a class="jobs-course-link" data-to="course" data-from="list" href="#/course">See the whole course</a></p>
</aside>`;

export const JOBS_ABOUT_TITLE = 'About this list';
export const JOBS_ABOUT = [
  'Each role has its own page here with the listing text and a button to apply on the company\'s site. We are not connected to these companies, take no part in hiring and earn nothing from applications.',
  'The kind of role and the level are read from the title, and the country from the place, so some will be wrong. The "quantum knowledge" rating comes from the wording of the listing and is a guess.',
  'It covers companies that publish their openings in a form we can read. Large employers such as IBM, Google and Quantinuum run their own careers sites and are not included, and most post-quantum security jobs are at banks, cloud providers and security firms, not at the companies here.',
  'Hiring? <a href="#/hire">Add a job or a company</a> for free, or <a href="#/hire">sponsor a role</a> to pin it to the top. Sponsored roles are always labelled.',
  'Not sure which kind fits you? <a href="#/engineer">Become a quantum engineer</a> explains each one and the lessons that prepare for it.',
];

// ---- Filters and the page of one job --------------------------------------

// [id, label] of each level, read from the job title by scripts/build-jobs.mjs.
export const JOB_LEVELS = [
  ['intern', 'Internship or student'],
  ['junior', 'Junior'],
  ['mid', 'Mid-level'],
  ['senior', 'Senior'],
  ['lead', 'Lead or manager'],
];

// How much quantum knowledge the role seems to need: [id, label, one sentence].
export const JOB_QUANTUM = [
  ['core', 'Quantum skills at the centre', 'The listing is about quantum work itself: it names several of the topics this course teaches.'],
  ['helpful', 'Quantum background helps', 'An engineering or research role where the listing touches on quantum topics without being built around them.'],
  ['none', 'No quantum background asked for', 'The listing does not ask for quantum knowledge. Knowing the basics still helps you work with the people who build the machines.'],
];

// Topics a listing can name, and the course phases that teach them.
// `re` runs over the title and the listing text when the list is refreshed.
export const TOPICS = [
  { id: 'qec', label: 'Error correction', phases: [11], re: /error[- ]correct|surface code|\bqec\b|\bdecoders?\b|fault[- ]toleran|logical qubit/i },
  { id: 'noise', label: 'Noise and fidelity', phases: [10], re: /decoheren|coherence time|gate fidelit|noise model|randomi[sz]ed benchmarking|error mitigation|\bT1\b|\bT2\b/i },
  { id: 'superconducting', label: 'Superconducting qubits', phases: [12], re: /superconduct|transmon|josephson|dilution refrigerat|cryostat|cryogenic/i },
  { id: 'atoms', label: 'Trapped ions and neutral atoms', phases: [12], re: /trapped[- ]ion|ion trap|neutral[- ]atom|rydberg|optical tweezer|laser cooling|atomic physics|\bAMO\b/ },
  { id: 'photonics', label: 'Photonics', phases: [12], re: /photonic|single[- ]photon|waveguide|integrated optics/i },
  { id: 'spin', label: 'Spin and silicon qubits', phases: [12], re: /spin qubit|quantum dot|silicon qubit|carbon nanotube|cat qubit/i },
  { id: 'control', label: 'Qubit control and readout', phases: [12, 4], re: /qubit control|control electronics|pulse (sequence|shaping|level|engineering)|qubit readout|readout (chain|fidelity|electronics)|arbitrary waveform|quantum control/i },
  { id: 'software', label: 'Quantum software stack', phases: [13, 5], re: /qiskit|\bcirq\b|pennylane|openqasm|\bqasm\b|transpil|quantum (compiler|sdk|software|programming|circuit)|circuit (compilation|optimi[sz]ation)/i },
  { id: 'algorithms', label: 'Quantum algorithms', phases: [7, 8, 9], re: /quantum algorithm|variational|\bVQE\b|\bQAOA\b|\bshor'?s?\b algorithm|grover|phase estimation|hamiltonian simulation|quantum chemistry|quantum machine learning|resource estimat/i },
  { id: 'crypto', label: 'Post-quantum cryptography', phases: [14], re: /post[- ]quantum|\bPQC\b|lattice[- ]based|ML-KEM|ML-DSA|\bkyber\b|dilithium|cryptograph/i },
  { id: 'sensing', label: 'Sensing and networking', phases: [16], re: /quantum sens|atomic clock|magnetomet|quantum network|quantum communication|\bQKD\b|transduc/i },
  { id: 'basics', label: 'Qubits, gates and entanglement', phases: [3, 4, 6], re: /\bqubits?\b|quantum gate|entangle|superposition/i },
];

// 'intern' -> 'Internship or student'
export const labelOf = (pairs, id) => (pairs.find((p) => p[0] === id) || [])[1] || '';
// The address of one job's page inside the app (without the leading #).
export const jobRoute = (job) => `/jobs/j/${job.id}`;
// Up to `n` other open roles: first at the same company, then of the same kind elsewhere.
export function relatedJobs(job, jobs, n = 5) {
  const others = jobs.filter((j) => j.id !== job.id);
  return {
    same: others.filter((j) => j.company === job.company).sort((a, b) => (a.path === job.path ? 0 : 1) - (b.path === job.path ? 0 : 1)).slice(0, n),
    similar: others.filter((j) => j.company !== job.company && j.path === job.path).sort((a, b) => (a.level === job.level ? 0 : 1) - (b.level === job.level ? 0 : 1)).slice(0, n),
  };
}
// The short facts shown under a job's title, in order.
export function jobFacts(job) {
  return [
    labelOf(JOB_PATHS, job.path),
    labelOf(JOB_LEVELS, job.level),
    job.type, job.work && !(job.work === 'Remote' && /remote/i.test(job.location)) ? job.work : '',
    job.salary,
  ].filter(Boolean);
}
// Plain sentences on why the role counts as a quantum job. `builds` is what the company makes.
export function whyQuantum(job, builds) {
  const q = JOB_QUANTUM.find((x) => x[0] === job.quantum) || JOB_QUANTUM[2];
  const b = builds ? `${job.company} works on ${builds.charAt(0).toLowerCase()}${builds.slice(1)}.` : '';
  return { label: q[1], text: `${b} ${q[2]}`.trim() };
}
