import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { daysMissing, stillKept, MISSING_GRACE_DAYS, classify, cleanHtml, countriesOf, levelOf, quantumOf, salaryOf, SOURCES, textOf, topicsOf, typeOf, withoutBoilerplate } from '../scripts/build-jobs.mjs';

test('titles are sorted into the right path', () => {
  const cases = {
    'Senior Compiler Engineer': 'software',
    'Scientific Software Engineer': 'software',
    'Software Engineer, Control & Error Correction': 'software',
    'Senior Cryogenic System Engineer': 'hardware',
    'RF Engineer - Quantum Processor Design': 'hardware',
    'FPGA Developer': 'hardware',
    'Quantum Algorithms Researcher (Senior/Staff)': 'research',
    'Senior Research Scientist, Quantum Error Correction': 'research',
    'Senior Cryptography Engineer': 'security',
    'Enterprise Account Executive': 'marketing',
    'Senior Product Marketing Manager': 'marketing',
    'Global Media Relations Director': 'marketing',
    'Technical Product Manager': 'product',
    'Staff Technical Program Manager': 'product',
    'People Operations Partner': 'business',
    'Commercial Counsel': 'business',
    'Project Manager - Facilities': 'business',
  };
  for (const [title, want] of Object.entries(cases)) assert.equal(classify(title), want, title);
});

test('every source is listed once', () => {
  const names = SOURCES.map((s) => s[0]);
  assert.equal(new Set(names).size, names.length);
  for (const s of SOURCES) assert.ok(['gh', 'lever', 'ashby', 'workable'].includes(s[1]), s[0]);
});

test('the committed list is well formed', () => {
  const data = JSON.parse(fs.readFileSync(new URL('../public/jobs.json', import.meta.url), 'utf8'));
  assert.match(data.updated, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(data.jobs.length > 50);
  const known = new Set(SOURCES.map((s) => s[0]));
  for (const j of data.jobs) {
    assert.ok(known.has(j.company), j.company);
    assert.match(j.url, /^https:\/\//);
    assert.ok(j.title && j.location);
    assert.ok(['software', 'hardware', 'research', 'security', 'marketing', 'product', 'business'].includes(j.path));
    assert.equal(j.description, undefined);
  }
});

test('listing text keeps only plain tags and checked links', () => {
  const dirty = '<div class="x" onclick="steal()"><h2 style="color:red">About</h2><p>Build <b>qubits</b> &amp; more<script>alert(1)</script></p>'
    + '<ul><li>One</li><li><a href="javascript:alert(1)">bad</a></li><li><a href="https://example.com/a?b=1&c=2" onclick="x()">good</a></li></ul>'
    + '<img src="x" onerror="alert(1)"><iframe src="https://evil.example"></iframe><p></p></div>';
  const html = cleanHtml(dirty);
  assert.ok(!/script|onclick|onerror|style=|class=|javascript:|<img|<iframe|<div/i.test(html), html);
  assert.ok(html.includes('<h3>About</h3>'));
  assert.ok(html.includes('<strong>qubits</strong> &amp; more'));
  assert.ok(html.includes('<li>bad</li>'));
  assert.ok(html.includes('<a href="https://example.com/a?b=1&amp;c=2" target="_blank" rel="noopener nofollow">good</a>'));
  assert.ok(!html.includes('<p></p>'));
  // Greenhouse sends the same thing entity-escaped.
  assert.equal(cleanHtml('&lt;p&gt;Hello &lt;script&gt;x&lt;/script&gt;world&lt;/p&gt;'), '<p>Hello world</p>');
  assert.equal(cleanHtml('1 < 2 and <p>3 > 2</p>'), '1 &lt; 2 and <p>3 &gt; 2</p>');
  assert.equal(textOf('<p>A &amp; B</p><ul><li>C</li></ul>'), 'A & B C');
});

test('countries are read from the place', () => {
  const cases = {
    'Boston, MA, USA': ['United States'],
    'Denver': ['United States'],
    'Denver, CO or New York, NY': ['United States'],
    'Cambridge, UK': ['United Kingdom'],
    'Delft': ['Netherlands'],
    'Aubervilliers': ['France'],
    'Geneva, Switzerland; Oxford, England, United Kingdom': ['Switzerland', 'United Kingdom'],
    'Göteborg, Västra Götaland, Sweden; Toronto, Ontario, Canada': ['Canada', 'Sweden'],
    'Germany - Hybrid': ['Germany'],
    'Multiple locations': [],
    'Oxford preferred': ['United Kingdom'],
  };
  for (const [place, want] of Object.entries(cases)) assert.deepEqual(countriesOf(place), want, place);
  assert.deepEqual(countriesOf('NYC', ['US']), ['United States']);
  assert.deepEqual(countriesOf('Remote', ['Netherlands']), ['Netherlands']);
  // "or" and "in" are not Oregon and Indiana.
  assert.deepEqual(countriesOf('Paris or remote in Europe'), ['France']);
});

test('level, hours and pay are read from the title and the feed', () => {
  assert.equal(levelOf('Quantum Engineering Intern'), 'intern');
  assert.equal(levelOf('Senior Staff Electrical Engineer'), 'senior');
  assert.equal(levelOf('Director, Product Management'), 'lead');
  assert.equal(levelOf('Associate Director, Product'), 'lead');
  assert.equal(levelOf('Junior Technician'), 'junior');
  assert.equal(levelOf('Optical Engineer'), 'mid');
  assert.equal(typeOf('FullTime'), 'Full-time');
  assert.equal(typeOf('', 'Summer Internship - Photonics'), 'Internship');
  assert.equal(typeOf(''), undefined);
  assert.equal(salaryOf({ range: { min: 150000, max: 175000, currency: 'USD', interval: 'per-year-salary' } }), '$150K to $175K a year');
  assert.equal(salaryOf({ text: 'The range is $120,000 - $160,000 plus equity.' }), '$120K to $160K a year');
  assert.equal(salaryOf({ text: 'We raised $100,000,000 last year.' }), undefined);
  assert.equal(salaryOf({}), undefined);
});

test('quantum topics ignore the paragraphs a company repeats in every listing', () => {
  const about = '<p>We build fault-tolerant superconducting quantum computers with error correction.</p>';
  const htmls = [
    `${about}<p>Keep the books and run payroll.</p>`,
    `${about}<p>Design transmon qubits and calibrate readout fidelity with randomized benchmarking.</p>`,
    `${about}<p>Maintain the office network.</p>`,
    `${about}<p>Write decoders for the surface code.</p>`,
  ];
  const own = withoutBoilerplate(htmls);
  assert.ok(!own[0].includes('fault-tolerant'));
  assert.deepEqual(topicsOf('Accountant', own[0]), []);
  assert.deepEqual(topicsOf('Hardware Engineer', own[1]), ['noise', 'superconducting', 'control', 'basics']);
  assert.deepEqual(topicsOf('Software Engineer', own[3]), ['qec']);
  assert.equal(quantumOf('business', 'Accountant', []), 'none');
  assert.equal(quantumOf('marketing', 'Quantum Sales Director', ['qubit']), 'none');
  assert.equal(quantumOf('hardware', 'Hardware Engineer', ['noise', 'superconducting', 'control', 'basics']), 'core');
  assert.equal(quantumOf('software', 'Software Engineer', ['qec']), 'helpful');
  assert.equal(quantumOf('software', 'Quantum Software Engineer', []), 'core');
  assert.equal(quantumOf('hardware', 'Mechanical Engineer', []), 'none');
});

test('jobs.json rows carry what the list and the job pages need', () => {
  const data = JSON.parse(fs.readFileSync(new URL('../public/jobs.json', import.meta.url), 'utf8'));
  const ids = new Set();
  for (const j of data.jobs) {
    assert.match(j.id, /^[a-z0-9-]+$/); assert.ok(!ids.has(j.id), `duplicate ${j.id}`); ids.add(j.id);
    assert.ok(['intern', 'junior', 'mid', 'senior', 'lead'].includes(j.level), j.id);
    assert.ok(['core', 'helpful', 'none'].includes(j.quantum), j.id);
    assert.ok(fs.existsSync(new URL(`../public/jobs-detail/${j.id}.json`, import.meta.url)), `listing file for ${j.id}`);
  }
  const files = fs.readdirSync(new URL('../public/jobs-detail/', import.meta.url)).filter((f) => f.endsWith('.json'));
  assert.equal(files.length, data.jobs.length);
  assert.ok(data.jobs.filter((j) => j.countries).length > data.jobs.length * 0.9);
});

test('a board that is not found keeps its roles for a week, then loses them', () => {
  assert.equal(MISSING_GRACE_DAYS, 7);
  assert.equal(daysMissing('2026-12-17', '2026-12-17'), 0);
  assert.equal(daysMissing('2026-12-17', '2026-12-23'), 6);
  assert.ok(stillKept('2026-12-17', '2026-12-17'));
  assert.ok(stillKept('2026-12-17', '2026-12-23'));
  assert.ok(!stillKept('2026-12-17', '2026-12-24'));
  assert.equal(daysMissing('not a date', '2026-12-24'), 0);
});
