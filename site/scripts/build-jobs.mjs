// Quantum jobs board: pulls open roles from the public careers feeds of
// quantum computing companies and writes site/public/jobs.json.
//
//   node scripts/build-jobs.mjs          (run from site/)
//
// Only companies whose feed was checked by hand are listed. Each feed is the
// one the company's own careers page uses (Greenhouse, Lever, Ashby or
// Workable); no login or key is needed.
//
// Two things are written:
//   public/jobs.json               the list: one small row per job
//   public/jobs-detail/<id>.json   the listing text of one job, cleaned to a
//                                  handful of safe tags, for its own page
import { TOPICS } from '../src/data/jobs.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/jobs.json');
const DETAIL_DIR = path.resolve(path.dirname(OUT), 'jobs-detail');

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
  ['Infleqtion', 'workable', 'infleqtion', 'Neutral-atom computers and sensing'],
];

const FEED = {
  gh: (s) => `https://boards-api.greenhouse.io/v1/boards/${s}/jobs?content=true`,
  lever: (s) => `https://api.lever.co/v0/postings/${s}?mode=json`,
  ashby: (s) => `https://api.ashbyhq.com/posting-api/job-board/${s}?includeCompensation=true`,
  workable: (s) => `https://apply.workable.com/api/v1/widget/accounts/${s}?details=true`,
};

// Not real openings: open-ended applications, event sign-ups, test rows.
const NOT_A_JOB = /general application|speculative|spontaneous|open application|resume submission|internship inquir|future open position|career fair|talent (pool|community)|^test$|future opportunit/i;

// The roles outside engineering and research come in three groups: marketing
// and sales, product and project management, and everything else (people,
// finance, legal, facilities and whatever no rule matched).
export const BUSINESS_PATHS = ['marketing', 'product', 'business'];
export function businessKind(title) {
  const t = ` ${title.toLowerCase()} `;
  // Lawyers and the people team first: "commercial counsel" is not a sales job.
  if (/counsel|attorney|legal|paralegal|contracts|people|human resources|\bhr\b|talent|recruit|investor/.test(t)) return 'business';
  if (/marketing|communications?\b|\bbrand\b|social media|media relations|public relations|\bevents?\b|sales|account executive|account manager|business development|partnerships?|partner lead|alliances|channel|customer success|go-to-market|\bgtm\b|pre-?sales|proposal|field applications?/.test(t)) return 'marketing';
  if (/facilit|construction|laboratory|\blab\b|safety/.test(t)) return 'business';
  if (/product (manager|management|owner|lead|strategy)|director of product|head of product|of product\b|program manag|programme manag|project manag|projects manager|\btpm\b|chief of staff|strategy|ux designer|product design/.test(t)) return 'product';
  return 'business';
}

export function classify(title) {
  const t = ` ${title.toLowerCase()} `;
  if (/cryptograph|post-quantum|\bpqc\b/.test(t)) return 'security';
  if (/account executive|sales|business development|marketing|recruit|talent|people|\bhr\b|finance|accountant|accounting|legal|counsel|paralegal|payroll|procurement|buyer|supply chain|facilit|office manager|executive assistant|personal assistant|chief of staff|communications|program manager|project manager|product manager|partnerships|customer success|controller|compliance|government affairs|investor|brand|designer, graphic|construction|ehs|safety manager|logistics|shipping/.test(t)) return businessKind(title);
  if (/software|compiler|devops/.test(t)) return 'software';
  if (/research|scientist|scientific|theor|algorithm|error correction|\bqec\b|postdoc|phd|fellow|resource estimation|chemist|solution engineer|applications lead/.test(t)) return 'research';
  if (/firmware|fpga|embedded|\brf\b|microwave|cryo|electronic|electrical|optic|photonic|laser|fabricat|process engineer|device|chip|layout|mechanical|packaging|technician|experimental|physicist|\bamo\b|ion trap|vacuum|analog|asic|circuit design|design engineer|hardware|integration|yield|test engineer|manufactur|machinist|metrology|cleanroom|thermal|systems engineer|calibration|quantum engineer|materials|nanofab|assembly|quality engineer|control systems/.test(t)) return 'hardware';
  if (/software|compiler|devops|backend|back-end|frontend|front-end|full.?stack|\bsdk\b|cloud|data engineer|machine learning|\bml\b|\bai\b|site reliability|\bsre\b|developer|programmer|infrastructure|platform engineer|security engineer|\bit\b|automation|simulation/.test(t)) return 'software';
  if (/engineer/.test(t)) return 'hardware';
  return businessKind(title);
}

const iso = (d) => { const x = new Date(d); return Number.isNaN(x.getTime()) ? null : x.toISOString().slice(0, 10); };
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---- Listing text -------------------------------------------------------
// The feeds give the description as HTML written in each company's own
// editor. Nothing of that markup is trusted: the text is rebuilt from a short
// list of tags with no attributes (links keep a checked https address).
const KEEP = { p: 'p', ul: 'ul', ol: 'ol', li: 'li', strong: 'strong', b: 'strong', em: 'em', i: 'em', h1: 'h3', h2: 'h3', h3: 'h3', h4: 'h4', h5: 'h4', h6: 'h4', br: 'br' };
const BLOCK_BREAK = new Set(['div', 'section', 'article', 'tr', 'table', 'blockquote']);
const escText = (t) => t.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function cleanHtml(input) {
  let src = String(input ?? '');
  // Greenhouse sends its HTML entity-escaped.
  if (!/<[a-z]/i.test(src) && /&lt;[a-z]/i.test(src)) src = src.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  src = src.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|iframe|svg|form|noscript|template)\b[\s\S]*?<\/\1\s*>/gi, '');
  let out = ''; let last = 0; let inLink = false;
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g;
  for (let m; (m = tagRe.exec(src));) {
    out += escText(src.slice(last, m.index)); last = tagRe.lastIndex;
    const close = m[1] === '/'; const name = m[2].toLowerCase();
    if (name === 'a') {
      if (close) { if (inLink) { out += '</a>'; inLink = false; } continue; }
      const href = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(m[3]);
      const url = href ? (href[1] ?? href[2]).trim().replace(/&amp;/g, '&') : '';
      if (!inLink && /^https:\/\/[^\s"'<>`]+$/i.test(url)) { out += `<a href="${url.replace(/&/g, '&amp;').replace(/"/g, '%22')}" target="_blank" rel="noopener nofollow">`; inLink = true; }
      continue;
    }
    if (KEEP[name]) { out += name === 'br' ? (close ? '' : '<br>') : `<${close ? '/' : ''}${KEEP[name]}>`; continue; }
    if (BLOCK_BREAK.has(name)) out += '<br>';
  }
  out += escText(src.slice(last));
  if (inLink) out += '</a>';
  return out
    .replace(/&nbsp;| /g, ' ').replace(/[ \t\r\n]+/g, ' ')
    .replace(/<(p|h3|h4|li|strong|em)>\s*(<br>\s*)*<\/\1>/g, '')
    .replace(/<(p|h3|h4|li|strong|em)>\s*(<br>\s*)*<\/\1>/g, '')
    .replace(/(\s*<br>\s*){2,}/g, '<br>')
    .replace(/<(p|h3|h4|li|ul|ol)>\s*(?:<br>\s*)+/g, '<$1>').replace(/(?:\s*<br>)+\s*<\/(p|h3|h4|li|ul|ol)>/g, '</$1>')
    .replace(/(<\/(?:p|h3|h4|ul|ol)>)\s*(?:<br>\s*)+/g, '$1').replace(/(?:<br>\s*)+(<(?:p|h3|h4|ul|ol)>)/g, '$1')
    .replace(/^(\s*<br>)+|(<br>\s*)+$/g, '').trim();
}
export const textOf = (html) => clean(String(html ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"'));

// ---- Where -------------------------------------------------------------
const ISO = { US: 'United States', GB: 'United Kingdom', UK: 'United Kingdom', NL: 'Netherlands', FR: 'France', DE: 'Germany', CH: 'Switzerland', AU: 'Australia', SG: 'Singapore', JP: 'Japan', IE: 'Ireland', CA: 'Canada', SE: 'Sweden', FI: 'Finland', IN: 'India', KR: 'South Korea', RO: 'Romania', DK: 'Denmark', ES: 'Spain', IT: 'Italy', IL: 'Israel', AT: 'Austria', BE: 'Belgium', PL: 'Poland', TW: 'Taiwan' };
const US_STATE = 'Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming|District of Columbia';
const US_ABBR = 'AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|DC';
// Checked in order; the first match names the country of one place.
const PLACE = [
  [/\b(united kingdom|england|scotland|wales|oxford|kidlington|daresbury|harwell|london|bristol|edinburgh|glasgow)\b|\bUK\b/i, 'United Kingdom'],
  [/\b(netherlands|delft|amsterdam|eindhoven)\b|, NL\b/i, 'Netherlands'],
  [/\b(france|paris|aubervilliers|grenoble|palaiseau)\b/i, 'France'],
  [/\b(germany|munich|berlin|hamburg|stuttgart|aachen)\b/i, 'Germany'],
  [/\b(switzerland|zurich|zürich|geneva|basel|lausanne)\b/i, 'Switzerland'],
  [/\b(australia|sydney|brisbane|melbourne|canberra|perth)\b/i, 'Australia'],
  [/\bsingapore\b/i, 'Singapore'],
  [/\b(japan|tokyo|tsukuba|osaka)\b/i, 'Japan'],
  [/\b(ireland|dublin)\b/i, 'Ireland'],
  [/\b(canada|toronto|sherbrooke|vancouver|montreal|waterloo|ontario|quebec)\b/i, 'Canada'],
  [/\b(sweden|göteborg|gothenburg|stockholm)\b/i, 'Sweden'],
  [/\b(finland|helsinki|espoo)\b/i, 'Finland'],
  [/\b(india|índia|bangalore|bengaluru|hyderabad|pune)\b/i, 'India'],
  [/\b(south korea|seoul)\b/i, 'South Korea'],
  [/\b(romania|timișoara|timisoara|bucharest)\b/i, 'Romania'],
  [/\b(denmark|copenhagen)\b/i, 'Denmark'],
  [/\b(spain|madrid|barcelona)\b/i, 'Spain'],
  [/\b(italy|milan|rome)\b/i, 'Italy'],
  [/\b(israel|tel aviv)\b/i, 'Israel'],
  [new RegExp(`\\b(united states|usa|u\\.s\\.|${US_STATE}|boston|nyc|los angeles|palo alto|milpitas|pasadena|berkeley|fremont|denver|boulder|austin|huntsville|chicago|seattle|san francisco|santa barbara|santa fe|albuquerque|chattanooga)\\b`, 'i'), 'United States'],
  // Two-letter codes only in capitals, so "or" and "in" are never states.
  [new RegExp(`\\bUS\\b|[, ](${US_ABBR})\\b`), 'United States'],
];
// countriesOf('Geneva, Switzerland; Oxford, England, United Kingdom') -> ['Switzerland', 'United Kingdom']
export function countriesOf(location, hints = []) {
  const found = new Set();
  for (const h of hints) { const c = ISO[String(h || '').trim().toUpperCase()] || clean(h); if (c && c.length > 2) found.add(c); }
  for (const part of String(location || '').split(/;|\bor\b|\/|\band\b/)) {
    const hit = PLACE.find(([re]) => re.test(part));
    if (hit) found.add(hit[1]);
  }
  // "Cambridge" alone is ambiguous; the feeds here always qualify it, and "Cambridge, UK" is caught above.
  return [...found].sort();
}

// ---- Level, hours, pay ---------------------------------------------------
export function levelOf(title) {
  const t = ` ${String(title).toLowerCase()} `;
  if (/\bintern(ship)?\b|\bstudent\b|co-op|apprentice|trainee|thesis|werkstudent|stagiaire|\bstage\b/.test(t)) return 'intern';
  if (/\bhead of\b|director|\bvp\b|vice president|\bchief\b|\bmanager\b|\blead\b|team leader/.test(t)) return 'lead';
  if (/\bsenior\b|\bsr\.?\b|\bstaff\b|principal|distinguished|\bexpert\b/.test(t)) return 'senior';
  if (/\bjunior\b|\bjr\.?\b|graduate|entry.level|\bassociate\b|early career|new grad/.test(t)) return 'junior';
  return 'mid';
}
export function typeOf(raw, title = '') {
  const t = `${raw || ''} ${title}`.toLowerCase();
  if (/intern|student|apprentice|thesis/.test(t)) return 'Internship';
  if (/contract|temporary|fixed.term|freelance/.test(t)) return 'Contract';
  if (/part.?time/.test(t)) return 'Part-time';
  if (/full.?time|permanent|regular/.test(t)) return 'Full-time';
  return undefined;
}
const money = (n, cur) => { const k = Math.round(n / 1000); const sym = { USD: '$', GBP: '£', EUR: '€', AUD: 'A$', CAD: 'C$', CHF: 'CHF ', SGD: 'S$' }[cur] ?? `${cur || ''} `; return `${sym}${k}K`; };
export function salaryOf({ range, summary, text } = {}) {
  if (range && range.min > 0 && range.max >= range.min && /year|annual/i.test(range.interval || 'year')) return `${money(range.min, range.currency)} to ${money(range.max, range.currency)} a year`;
  if (summary && /\d/.test(summary)) return clean(summary).slice(0, 80);
  const m = /([$£€])\s?(\d{2,3})[,.](\d{3})(?:\.\d\d)?\s*(?:-|–|—|to)\s*\1?\s?(\d{2,3})[,.](\d{3})/.exec(text || '');
  if (m && +m[4] >= +m[2]) return `${m[1]}${m[2]}K to ${m[1]}${m[4]}K a year`;
  return undefined;
}
const workOf = (raw, remote) => { const t = String(raw || '').toLowerCase(); if (remote || /remote/.test(t)) return 'Remote'; if (/hybrid/.test(t)) return 'Hybrid'; if (/on.?site/.test(t)) return 'On-site'; return undefined; };

// ---- Why it is a quantum job -----------------------------------------------
// Which course topics the listing names, and from that how much quantum
// knowledge the role seems to need. A guess from the text; the page says so.
export function topicsOf(title, text) {
  const hay = `${title}\n${text}`;
  return TOPICS.filter((t) => t.re.test(hay)).map((t) => t.id);
}
// Paragraphs a company pastes into most of its listings ("About us", benefits,
// legal notes) say nothing about the role, so they are left out when looking
// for topics. Returns, for each listing, its text without those paragraphs.
export function withoutBoilerplate(htmls) {
  const blocksOf = (html) => String(html).split(/<\/p>|<\/li>|<br>|<\/h3>|<\/h4>/).map((b) => textOf(b)).filter(Boolean);
  const all = htmls.map(blocksOf);
  const seenIn = new Map();
  for (const blocks of all) for (const b of new Set(blocks)) seenIn.set(b, (seenIn.get(b) || 0) + 1);
  const limit = Math.max(3, Math.ceil(htmls.length * 0.3));
  return all.map((blocks) => blocks.filter((b) => seenIn.get(b) < limit).join('\n'));
}
export function quantumOf(path, title, topics) {
  if (BUSINESS_PATHS.includes(path)) return 'none';
  const inTitle = TOPICS.some((t) => t.re.test(title)) || /quantum|qubit/i.test(title);
  if (inTitle || topics.length >= 3) return 'core';
  return topics.length ? 'helpful' : 'none';
}

function rowsOf(type, id, j) {
  if (type === 'gh') return (j.jobs || []).map((x) => ({ key: x.id, title: x.title, url: x.absolute_url, location: x.location?.name, date: iso(x.first_published || x.updated_at), html: x.content, hints: [], dept: x.departments?.[0]?.name, places: (x.offices || []).map((o) => o.location).filter(Boolean).join('; ') }));
  if (type === 'lever') return (Array.isArray(j) ? j : []).map((x) => ({
    key: x.id, title: x.text, url: x.hostedUrl, location: (x.categories?.allLocations?.length > 1 ? x.categories.allLocations.join('; ') : x.categories?.location), date: iso(x.createdAt),
    remote: x.workplaceType === 'remote', work: x.workplaceType, hints: [x.country], dept: x.categories?.team || x.categories?.department, kind: x.categories?.commitment, range: x.salaryRange,
    html: [x.description, ...(x.lists || []).map((l) => `<h3>${l.text || ''}</h3><ul>${l.content || ''}</ul>`), x.additional].filter(Boolean).join('\n'),
  }));
  if (type === 'ashby') return (j.jobs || []).filter((x) => x.isListed !== false).map((x) => ({
    key: x.id, title: x.title, url: x.jobUrl, location: [x.location, ...(x.secondaryLocations || []).map((l) => l.location)].filter(Boolean).join('; '), date: iso(x.publishedAt),
    remote: !!x.isRemote, work: x.workplaceType, hints: [x.address?.postalAddress?.addressCountry], dept: x.department, kind: x.employmentType?.replace(/([a-z])([A-Z])/g, '$1 $2'),
    summary: x.shouldDisplayCompensationOnJobPostings === false ? '' : (x.compensation?.scrapeableCompensationSalarySummary || x.compensation?.compensationTierSummary), html: x.descriptionHtml,
  }));
  return (j.jobs || []).map((x) => ({
    key: x.shortcode, title: x.title, url: x.url || `https://apply.workable.com/${id}/j/${x.shortcode}/`, location: [x.city, x.state, x.country].filter(Boolean).join(', '), date: iso(x.published_on || x.created_at),
    remote: !!x.telecommuting, hints: [x.country], dept: x.department, kind: x.employment_type, html: x.description,
  }));
}

// Returns [{ row, detail }]: the list row and the listing text of each job.
async function fetchSource([company, type, id, builds]) {
  // At a cryptography company the engineering roles are the security path.
  const pathOf = (title) => { const p = classify(title); return builds === 'Post-quantum cryptography' && !BUSINESS_PATHS.includes(p) ? 'security' : p; };
  let r;
  for (let attempt = 0; attempt < 3; attempt++) {
    r = await fetch(FEED[type](id), { signal: AbortSignal.timeout(60000), headers: { accept: 'application/json', 'user-agent': 'quantum-jobs-board' } });
    if (r.status !== 429 && r.status < 500) break;
    await new Promise((ok) => setTimeout(ok, 20000 * (attempt + 1)));
  }
  // 404: the board is gone, either closed or moved to a new address. main() keeps the roles for a few
  // days and reports it, so a rename does not quietly empty the company. Anything else is a bad day and keeps yesterday's.
  if (r.status === 404) { const e = new Error('404'); e.gone = true; throw e; }
  if (!r.ok) throw new Error(`${r.status}`);
  const seen = new Set(); const ids = new Set();
  const rows = rowsOf(type, id, await r.json())
    .map((x) => ({ ...x, title: clean(x.title), location: clean(x.location), html: cleanHtml(x.html) }))
    .filter((x) => x.title && x.key && /^https:\/\//.test(x.url || '') && !NOT_A_JOB.test(x.title))
    .filter((x) => { const k = `${x.title}|${x.location}`; if (seen.has(k)) return false; seen.add(k); return true; });
  const own = withoutBoilerplate(rows.map((x) => x.html));
  return rows
    .map((x, i) => {
      const jobId = `${slug(company)}-${slug(x.key)}`;
      if (ids.has(jobId)) return null; ids.add(jobId);
      const html = x.html; const text = textOf(html);
      const jobPath = pathOf(x.title);
      const topics = topicsOf(x.title, own[i]);
      const countries = countriesOf(`${x.location}; ${x.places || ''}`, x.hints);
      const remote = !!(x.remote || /remote/i.test(x.location));
      const work = workOf(x.work, remote); const kind = typeOf(x.kind, x.title); const salary = salaryOf({ range: x.range, summary: x.summary, text });
      return {
        row: {
          id: jobId, company, title: x.title, url: x.url, location: x.location || 'Not stated',
          ...(remote ? { remote: true } : {}),
          ...(x.date ? { date: x.date } : {}),
          path: jobPath, level: levelOf(x.title), quantum: quantumOf(jobPath, x.title, topics),
          ...(countries.length ? { countries } : {}),
          ...(topics.length ? { topics } : {}),
          ...(kind ? { type: kind } : {}), ...(work ? { work } : {}), ...(salary ? { salary } : {}),
        },
        detail: { id: jobId, ...(x.dept ? { dept: clean(x.dept) } : {}), html },
      };
    })
    .filter(Boolean);
}

// A board that answers "not found" keeps its last known roles for this many
// days, counted from the first day it was missing; after that they are dropped.
export const MISSING_GRACE_DAYS = 7;
export function daysMissing(since, today) {
  const d = (Date.parse(`${today}T00:00:00Z`) - Date.parse(`${since}T00:00:00Z`)) / 86400000;
  return Number.isFinite(d) ? Math.max(0, Math.round(d)) : 0;
}
export const stillKept = (since, today) => daysMissing(since, today) < MISSING_GRACE_DAYS;

async function main() {
  const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { jobs: [] };
  const today = new Date().toISOString().slice(0, 10);
  const jobs = []; const details = []; const failed = [];
  const missing = {}; // company -> first day its board was not found
  for (const src of SOURCES) {
    try {
      const got = await fetchSource(src);
      jobs.push(...got.map((g) => g.row)); details.push(...got.map((g) => g.detail));
      console.log(`${src[0].padEnd(28)} ${got.length}`);
    } catch (e) {
      // A feed that is down today keeps yesterday's rows (and their listing files) instead of vanishing.
      // A feed that is gone keeps them too, for MISSING_GRACE_DAYS, and is reported.
      const since = e.gone ? ((prev.missing || {})[src[0]] || today) : null;
      if (e.gone) missing[src[0]] = since;
      const kept = e.gone && !stillKept(since, today) ? [] : prev.jobs.filter((j) => j.company === src[0] && j.id);
      jobs.push(...kept); if (!e.gone) failed.push(src[0]);
      console.log(`${src[0].padEnd(28)} ${e.gone
        ? `BOARD NOT FOUND (404) since ${since}, ${kept.length ? `kept ${kept.length} from last run` : 'roles dropped'}`
        : `FAILED (${e.message}), kept ${kept.length} from last run`}`);
    }
  }
  // For the workflow: which boards are gone, so it can open an issue.
  if (process.env.GITHUB_OUTPUT) {
    const list = Object.entries(missing).map(([name, since]) => `${name} (since ${since})`).join('; ');
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `missing=${list}\n`);
  }
  if (failed.length > SOURCES.length / 2) { console.error('More than half the feeds failed; leaving jobs.json untouched.'); process.exit(1); }
  jobs.sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.company.localeCompare(b.company) || a.title.localeCompare(b.title));
  const companies = SOURCES.map(([name, , , builds]) => ({ name, builds, count: jobs.filter((j) => j.company === name).length })).filter((c) => c.count);
  const same = JSON.stringify(prev.jobs) === JSON.stringify(jobs);
  const updated = same && prev.updated ? prev.updated : today;
  fs.writeFileSync(OUT, `${JSON.stringify({ updated, companies, ...(Object.keys(missing).length ? { missing } : {}), jobs })}\n`);

  // One listing file per job; files of jobs that have closed are removed.
  fs.mkdirSync(DETAIL_DIR, { recursive: true });
  let wrote = 0;
  for (const d of details) {
    const file = path.join(DETAIL_DIR, `${d.id}.json`); const body = `${JSON.stringify(d)}\n`;
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== body) { fs.writeFileSync(file, body); wrote++; }
  }
  const live = new Set(jobs.map((j) => `${j.id}.json`)); let removed = 0;
  for (const f of fs.readdirSync(DETAIL_DIR)) if (f.endsWith('.json') && !live.has(f)) { fs.unlinkSync(path.join(DETAIL_DIR, f)); removed++; }
  console.log(`\n${jobs.length} jobs from ${companies.length} companies${same ? ' (no change)' : ''} -> ${path.relative(process.cwd(), OUT)}`);
  console.log(`listing files: ${wrote} written, ${removed} removed`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
