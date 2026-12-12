// Quantum jobs board: pulls open roles from the public careers feeds of
// quantum computing companies and writes site/public/jobs.json.
//
//   node scripts/build-jobs.mjs          (run from site/)
//
// Only companies whose feed was checked by hand are listed. Each feed is the
// one the company's own careers page uses (Greenhouse, Lever, Ashby or
// Workable); no login or key is needed. We keep the title, place, link and
// date, never the description: the listing lives on the company's site.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/jobs.json');

// [company, feed type, feed id, what they build]
export const SOURCES = [
  ['IonQ', 'gh', 'ionq', 'Trapped-ion computers'],
  ['PsiQuantum', 'gh', 'psiquantum', 'Photonic computers'],
  ['QuEra', 'gh', 'queracomputinginc', 'Neutral-atom computers'],
  ['Riverlane', 'gh', 'riverlane', 'Error correction'],
  ['PQShield', 'gh', 'pqshield', 'Post-quantum cryptography'],
  ['Silicon Quantum Computing', 'gh', 'sqc', 'Silicon qubits'],
  ['Terra Quantum', 'gh', 'terraquantum', 'Quantum software and hardware'],
  ['Maybell Quantum', 'gh', 'maybellquantum', 'Dilution refrigerators'],
  ['QphoX', 'gh', 'qphox', 'Quantum networking hardware'],
  ['Alice & Bob', 'lever', 'alice-bob', 'Cat-qubit computers'],
  ['Atom Computing', 'lever', 'atomcomputing', 'Neutral-atom computers'],
  ['C12', 'lever', 'c12qe', 'Carbon-nanotube qubits'],
  ['IQM', 'lever', 'iqm', 'Superconducting computers'],
  ['Q-CTRL', 'lever', 'q-ctrl', 'Control software and sensing'],
  ['Rigetti', 'lever', 'rigetti', 'Superconducting computers'],
  ['Zurich Instruments', 'lever', 'zurichinstruments', 'Control electronics'],
  ['Equal1', 'ashby', 'equal1', 'Silicon qubits'],
  ['Oratomic', 'ashby', 'oratomic', 'Neutral-atom computers'],
  ['QuantWare', 'ashby', 'quantware', 'Superconducting processors'],
  ['Infleqtion', 'workable', 'coldquanta', 'Neutral-atom computers and sensing'],
];

const FEED = {
  gh: (s) => `https://boards-api.greenhouse.io/v1/boards/${s}/jobs`,
  lever: (s) => `https://api.lever.co/v0/postings/${s}?mode=json`,
  ashby: (s) => `https://api.ashbyhq.com/posting-api/job-board/${s}`,
  workable: (s) => `https://apply.workable.com/api/v1/widget/accounts/${s}?details=false`,
};

// Not real openings: open-ended applications, event sign-ups, test rows.
const NOT_A_JOB = /general application|speculative|open application|career fair|talent (pool|community)|^test$|future opportunit/i;

// Sort a title into one of the paths on the "Become a quantum engineer" page.
// Titles are all we have, so this is a best guess; the page says so.
export function classify(title) {
  const t = ` ${title.toLowerCase()} `;
  if (/cryptograph|post-quantum|\bpqc\b/.test(t)) return 'security';
  if (/account executive|sales|business development|marketing|recruit|talent|people|\bhr\b|finance|accountant|accounting|legal|counsel|paralegal|payroll|procurement|buyer|supply chain|facilit|office manager|executive assistant|personal assistant|chief of staff|communications|program manager|project manager|product manager|partnerships|customer success|controller|compliance|government affairs|investor|brand|designer, graphic|construction|ehs|safety manager|logistics|shipping/.test(t)) return 'business';
  if (/software|compiler|devops/.test(t)) return 'software';
  if (/research|scientist|scientific|theor|algorithm|error correction|\bqec\b|postdoc|phd|fellow|resource estimation|chemist|solution engineer|applications lead/.test(t)) return 'research';
  if (/firmware|fpga|embedded|\brf\b|microwave|cryo|electronic|electrical|optic|photonic|laser|fabricat|process engineer|device|chip|layout|mechanical|packaging|technician|experimental|physicist|\bamo\b|ion trap|vacuum|analog|asic|circuit design|design engineer|hardware|integration|yield|test engineer|manufactur|machinist|metrology|cleanroom|thermal|systems engineer|calibration|quantum engineer|materials|nanofab|assembly|quality engineer|control systems/.test(t)) return 'hardware';
  if (/software|compiler|devops|backend|back-end|frontend|front-end|full.?stack|\bsdk\b|cloud|data engineer|machine learning|\bml\b|\bai\b|site reliability|\bsre\b|developer|programmer|infrastructure|platform engineer|security engineer|\bit\b|automation|simulation/.test(t)) return 'software';
  if (/engineer/.test(t)) return 'hardware';
  return 'business';
}

const iso = (d) => { const x = new Date(d); return Number.isNaN(x.getTime()) ? null : x.toISOString().slice(0, 10); };
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

function rowsOf(type, id, j) {
  if (type === 'gh') return (j.jobs || []).map((x) => ({ title: x.title, url: x.absolute_url, location: x.location?.name, date: iso(x.first_published || x.updated_at) }));
  if (type === 'lever') return (Array.isArray(j) ? j : []).map((x) => ({ title: x.text, url: x.hostedUrl, location: x.categories?.location, date: iso(x.createdAt), remote: x.workplaceType === 'remote' }));
  if (type === 'ashby') return (j.jobs || []).filter((x) => x.isListed !== false).map((x) => ({ title: x.title, url: x.jobUrl, location: x.location, date: iso(x.publishedAt), remote: !!x.isRemote }));
  return (j.jobs || []).map((x) => ({ title: x.title, url: x.url || `https://apply.workable.com/${id}/j/${x.shortcode}/`, location: [x.city, x.state, x.country].filter(Boolean).join(', '), date: iso(x.published_on || x.created_at), remote: !!x.telecommuting }));
}

async function fetchSource([company, type, id, builds]) {
  // At a cryptography company the engineering roles are the security path.
  const pathOf = (title) => { const p = classify(title); return builds === 'Post-quantum cryptography' && p !== 'business' ? 'security' : p; };
  let r;
  for (let attempt = 0; attempt < 3; attempt++) {
    r = await fetch(FEED[type](id), { signal: AbortSignal.timeout(30000), headers: { accept: 'application/json', 'user-agent': 'quantum-jobs-board' } });
    if (r.status !== 429 && r.status < 500) break;
    await new Promise((ok) => setTimeout(ok, 20000 * (attempt + 1)));
  }
  if (!r.ok) throw new Error(`${r.status}`);
  const seen = new Set();
  return rowsOf(type, id, await r.json())
    .map((x) => ({ ...x, title: clean(x.title), location: clean(x.location) }))
    .filter((x) => x.title && /^https:\/\//.test(x.url || '') && !NOT_A_JOB.test(x.title))
    .filter((x) => { const k = `${x.title}|${x.location}`; if (seen.has(k)) return false; seen.add(k); return true; })
    .map((x) => ({
      company, title: x.title, url: x.url, location: x.location || 'Not stated',
      ...(x.remote || /remote/i.test(x.location) ? { remote: true } : {}),
      ...(x.date ? { date: x.date } : {}),
      path: pathOf(x.title),
    }));
}

async function main() {
  const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { jobs: [] };
  const jobs = []; const failed = [];
  for (const src of SOURCES) {
    try {
      const rows = await fetchSource(src);
      jobs.push(...rows);
      console.log(`${src[0].padEnd(28)} ${rows.length}`);
    } catch (e) {
      // A feed that is down today keeps yesterday's rows instead of vanishing.
      const kept = prev.jobs.filter((j) => j.company === src[0]);
      jobs.push(...kept); failed.push(src[0]);
      console.log(`${src[0].padEnd(28)} FAILED (${e.message}), kept ${kept.length} from last run`);
    }
  }
  if (failed.length > SOURCES.length / 2) { console.error('More than half the feeds failed; leaving jobs.json untouched.'); process.exit(1); }
  jobs.sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.company.localeCompare(b.company) || a.title.localeCompare(b.title));
  const companies = SOURCES.map(([name, , , builds]) => ({ name, builds, count: jobs.filter((j) => j.company === name).length })).filter((c) => c.count);
  const same = JSON.stringify(prev.jobs) === JSON.stringify(jobs);
  const updated = same && prev.updated ? prev.updated : new Date().toISOString().slice(0, 10);
  fs.writeFileSync(OUT, `${JSON.stringify({ updated, companies, jobs })}\n`);
  console.log(`\n${jobs.length} jobs from ${companies.length} companies${same ? ' (no change)' : ''} -> ${path.relative(process.cwd(), OUT)}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
