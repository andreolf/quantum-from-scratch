import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { classify, SOURCES } from '../scripts/build-jobs.mjs';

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
    'Enterprise Account Executive': 'business',
    'Technical Product Manager': 'business',
    'People Operations Partner': 'business',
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
    assert.ok(['software', 'hardware', 'research', 'security', 'business'].includes(j.path));
    assert.equal(j.description, undefined);
  }
});
