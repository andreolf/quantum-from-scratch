// Regression checks for the content fixes from the depth audit (Dec 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const lesson = (id) => JSON.parse(fs.readFileSync(path.join(root, 'docs/lessons', `${id}.json`), 'utf8'));
const phase = (n) => JSON.parse(fs.readFileSync(path.join(root, 'docs/phase-tests', `phase-${n}.json`), 'utf8'));
const keyed = (q) => q.options[q.correct];
const allText = (l) => [l.like5, l.standard, l.deeper].join('\n');

test('p04-l02 Q1 has exactly one correct option', () => {
  const q = lesson('p04-l02').quiz[1];
  assert.equal(keyed(q), '$\\alpha|1\\rangle + \\beta|0\\rangle$ (amplitudes swap)');
  assert.ok(!q.options.some((o, i) => i !== q.correct && /\\beta\|0\\rangle \+ \\alpha\|1\\rangle/.test(o)));
});

test('p10-l01 Q2: T2 can exceed T1 (T2 <= 2 T1)', () => assert.equal(keyed(lesson('p10-l01').quiz[2]), 'True'));
test('p10-l10 Q4 keys 90%', () => assert.equal(keyed(lesson('p10-l10').quiz[4]), '90%'));
test('p14-l06 Q0 keys P-256 as the RFC 8446 MUST', () => assert.match(keyed(lesson('p14-l06').quiz[0]), /P-256/));
test('p09-l12 quiz and text agree on ECDLP-256 logical qubits', () => {
  const l = lesson('p09-l12');
  assert.match(keyed(l.quiz[2]), /1,200 to 2,330/);
  assert.ok(!/2,000-3,000/.test(l.standard));
});
test('p06-l08 uses the published ETH Bell value', () => {
  const l = lesson('p06-l08');
  assert.match(keyed(l.quiz[2]), /2\.0747/);
  assert.ok(!/2\.59/.test(allText(l)));
});
test('p06-l11 teleportation record is the Micius uplink', () => {
  const l = lesson('p06-l11');
  assert.match(keyed(l.quiz[1]), /1,400 km/);
  assert.ok(!/143 km \(via satellite/.test(allText(l)));
});
test('p11-l05 Shor code: phase-flip outer, bit-flip inner', () => {
  const l = lesson('p11-l05');
  assert.match(keyed(l.quiz[2]), /phase-flip code \(outer\) with the bit-flip code \(inner\)/);
  assert.ok(!/4 for the outer code/.test(l.standard));
});

test('phase tests 3, 4 and 8 only test their own phase', () => {
  assert.equal(phase('03').title, 'Phase 3 Test: One Qubit');
  assert.equal(phase('04').title, 'Phase 4 Test: Single-Qubit Gates');
  const p4 = JSON.stringify(phase('04').questions);
  for (const offPhase of ['⊗', 'CNOT', 'Bell', 'clone', 'SWAP', '4-qubit', '3-qubit']) assert.ok(!p4.includes(offPhase), offPhase);
  const p3 = JSON.stringify(phase('03').questions);
  for (const gate of ['Pauli X gate', 'Hadamard gate', 'Z gate do', 'S gate']) assert.ok(!p3.includes(gate), gate);
  assert.ok(!JSON.stringify(phase('08').questions).includes('Deutsch'));
});
test('phase 0 calls Phase 15 the final phase', () => assert.match(phase('00').questions[8].question, /Phase 15/));
test('phase 6 Tsirelson bound is 2√2', () => assert.match(keyed(phase('06').questions[3]), /2\\sqrt\{2\}/));
test('phase 11 RSA estimate drops "distance ~1000"', () => assert.ok(!JSON.stringify(phase('11')).includes('distance ~1000')));

test('like5 no longer teaches the audited myths', () => {
  const bad = {
    'p08-l07': /twice as fast/, 'p09-l09': /We need millions of qubits/, 'p11-l10': /running indefinitely/,
    'p11-l11': /by 10×/, 'p12-l06': /0\.00002 microseconds/, 'p14-l01': /send your password in a locked box/,
    'p14-l02': /in minutes/, 'p14-l18': /Phase 14 test\*\*/, 'p15-l03': /quantum-proof/, 'p13-l13': /tries many cuts at once/,
    'p15-l02': /query all seats at once/, 'p05-l03': /instantly affects/, 'p03-l13': /genuinely both/,
    'p03-l05': /instantaneous \(non-local\)/, 'p03-l09': /50\/50 mixtures/, 'p03-l10': /50\/50 mixtures/,
    'p00-l03': /20 weeks/, 'p05-l04': /zero, one, or zero/, 'p06-l07': /perfect detectors/, 'p06-l08': /here in Zurich|perfect quantum correlations/,
    'p08-l10': /100-digit combination/, 'p05-l11': /bar chart of the amplitudes \(the quantum state itself\)/,
  };
  for (const [id, rx] of Object.entries(bad)) assert.ok(!rx.test(lesson(id).like5), id);
  assert.ok(/785 spins/.test(lesson('p08-l05').like5));
  // Beginner text is formula-free now: the count is stated in words
  assert.ok(/roughly 800 rounds/.test(lesson('p08-l04').like5));
});
