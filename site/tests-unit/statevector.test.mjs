import { test } from 'node:test';
import assert from 'node:assert';
import { Complex, Statevector, Gates } from '../src/sim/statevector.mjs';

test('Complex number operations', () => {
  const a = new Complex(3, 4);
  const b = new Complex(1, -2);
  
  assert.strictEqual(a.norm(), 5);
  
  const c = a.add(b);
  assert.strictEqual(c.re, 4);
  assert.strictEqual(c.im, 2);
  
  const d = a.mul(b);
  assert.strictEqual(d.re, 11);
  assert.strictEqual(d.im, -2);
});

test('Statevector initialization', () => {
  const sv = new Statevector(2);
  assert.strictEqual(sv.dim, 4);
  assert.strictEqual(sv.amps[0].re, 1);
  assert.strictEqual(sv.amps[1].re, 0);
});

test('H gate creates superposition', () => {
  const sv = new Statevector(1);
  sv.applyGate(Gates.H, [0]);
  
  const probs = sv.getProbabilities();
  assert(Math.abs(probs[0] - 0.5) < 1e-10);
  assert(Math.abs(probs[1] - 0.5) < 1e-10);
});

test('H H returns to |0⟩', () => {
  const sv = new Statevector(1);
  sv.applyGate(Gates.H, [0]);
  sv.applyGate(Gates.H, [0]);
  
  const probs = sv.getProbabilities();
  assert(Math.abs(probs[0] - 1.0) < 1e-10);
  assert(Math.abs(probs[1] - 0.0) < 1e-10);
});

test('X gate flips |0⟩ to |1⟩', () => {
  const sv = new Statevector(1);
  sv.applyGate(Gates.X, [0]);
  
  const probs = sv.getProbabilities();
  assert(Math.abs(probs[0] - 0.0) < 1e-10);
  assert(Math.abs(probs[1] - 1.0) < 1e-10);
});

test('Bell state creation', () => {
  const sv = new Statevector(2);
  sv.applyGate(Gates.H, [0]);
  sv.applyGate(Gates.CNOT, [0, 1]);
  
  const probs = sv.getProbabilities();
  assert(Math.abs(probs[0] - 0.5) < 1e-10); // |00⟩
  assert(Math.abs(probs[1] - 0.0) < 1e-10); // |01⟩
  assert(Math.abs(probs[2] - 0.0) < 1e-10); // |10⟩
  assert(Math.abs(probs[3] - 0.5) < 1e-10); // |11⟩
});
