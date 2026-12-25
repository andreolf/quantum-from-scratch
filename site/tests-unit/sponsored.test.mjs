import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SPONSORED, sponsoredIds, pinSponsored, isSponsored } from '../src/data/sponsored.js';
import { jobRowHtml } from '../src/data/job-page.js';

const jobs = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];

test('a sponsored role counts up to and including its last day, not after', () => {
  const list = [{ id: 'c', until: '2027-01-31' }];
  assert.ok(sponsoredIds(list, '2027-01-31').has('c'));
  assert.ok(!sponsoredIds(list, '2027-02-01').has('c'));
});

test('sponsored roles come first and everything else keeps its order', () => {
  const ids = sponsoredIds([{ id: 'd', until: '2099-01-01' }, { id: 'b', until: '2099-01-01' }], '2026-12-25');
  assert.deepEqual(pinSponsored(jobs, ids).map((j) => j.id), ['b', 'd', 'a', 'c']);
  assert.equal(pinSponsored(jobs, new Set()), jobs);
});

test('a line without a valid end date is ignored', () => {
  assert.equal(sponsoredIds([{ id: 'a' }, { id: 'b', until: 'soon' }, null], '2026-12-25').size, 0);
});

test('only a sponsored row carries the label', () => {
  const j = { id: 'x-1', title: 'Engineer', company: 'Acme', path: 'software', location: 'Remote' };
  assert.ok(!jobRowHtml(j).includes('Sponsored'));
  assert.ok(!isSponsored(j));
});

test('every line in the shipped list is well formed', () => {
  for (const s of SPONSORED) {
    assert.match(s.id, /^[a-z0-9-]+$/);
    assert.match(s.until, /^\d{4}-\d{2}-\d{2}$/);
  }
});
