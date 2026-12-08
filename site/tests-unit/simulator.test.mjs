import { test } from 'node:test';
import assert from 'node:assert';

// Simple statevector simulator for testing
class QuantumSimulator {
  constructor(nQubits) {
    this.n = nQubits;
    this.size = 1 << nQubits;
    this.state = new Array(this.size).fill(0).map(() => ({ re: 0, im: 0 }));
    this.state[0] = { re: 1, im: 0 }; // |000...0⟩
  }
  
  // Complex number operations
  static mult(a, b) {
    return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
  }
  
  static add(a, b) {
    return { re: a.re + b.re, im: a.im + b.im };
  }
  
  static abs(c) {
    return Math.sqrt(c.re * c.re + c.im * c.im);
  }
  
  // Single-qubit gates
  applyGate(qubit, matrix) {
    const newState = new Array(this.size).fill(0).map(() => ({ re: 0, im: 0 }));
    
    for (let i = 0; i < this.size; i++) {
      const bit = (i >> qubit) & 1;
      const targetIndex = bit === 0 ? (i | (1 << qubit)) : (i & ~(1 << qubit));
      
      if (bit === 0) {
        newState[i] = QuantumSimulator.add(
          newState[i],
          QuantumSimulator.add(
            QuantumSimulator.mult(matrix[0][0], this.state[i]),
            QuantumSimulator.mult(matrix[0][1], this.state[targetIndex])
          )
        );
      } else {
        newState[i] = QuantumSimulator.add(
          newState[i],
          QuantumSimulator.add(
            QuantumSimulator.mult(matrix[1][0], this.state[targetIndex]),
            QuantumSimulator.mult(matrix[1][1], this.state[i])
          )
        );
      }
    }
    
    this.state = newState;
  }
  
  x(qubit) {
    this.applyGate(qubit, [[{ re: 0, im: 0 }, { re: 1, im: 0 }], [{ re: 1, im: 0 }, { re: 0, im: 0 }]]);
  }
  
  h(qubit) {
    const s = 1 / Math.sqrt(2);
    this.applyGate(qubit, [[{ re: s, im: 0 }, { re: s, im: 0 }], [{ re: s, im: 0 }, { re: -s, im: 0 }]]);
  }
  
  // CNOT: control, target
  cnot(control, target) {
    const newState = new Array(this.size).fill(0).map(() => ({ re: 0, im: 0 }));
    
    for (let i = 0; i < this.size; i++) {
      const controlBit = (i >> control) & 1;
      if (controlBit === 0) {
        newState[i] = this.state[i];
      } else {
        const targetIndex = i ^ (1 << target);
        newState[targetIndex] = this.state[i];
      }
    }
    
    this.state = newState;
  }
  
  // Get probability of measuring |i⟩
  prob(i) {
    const amp = this.state[i];
    return amp.re * amp.re + amp.im * amp.im;
  }
}

test('simulator: single qubit X gate', () => {
  const sim = new QuantumSimulator(1);
  assert.strictEqual(sim.prob(0), 1);
  assert.strictEqual(sim.prob(1), 0);
  
  sim.x(0);
  assert(Math.abs(sim.prob(0) - 0) < 1e-10);
  assert(Math.abs(sim.prob(1) - 1) < 1e-10);
});

test('simulator: single qubit H gate', () => {
  const sim = new QuantumSimulator(1);
  sim.h(0);
  
  assert(Math.abs(sim.prob(0) - 0.5) < 1e-10);
  assert(Math.abs(sim.prob(1) - 0.5) < 1e-10);
});

test('simulator: Bell state (H then CNOT)', () => {
  const sim = new QuantumSimulator(2);
  sim.h(0);
  sim.cnot(0, 1);
  
  // Should be |00⟩ + |11⟩ (unnormalized), so P(00) = P(11) = 0.5
  assert(Math.abs(sim.prob(0) - 0.5) < 1e-10); // |00⟩
  assert(Math.abs(sim.prob(1) - 0) < 1e-10);    // |01⟩
  assert(Math.abs(sim.prob(2) - 0) < 1e-10);    // |10⟩
  assert(Math.abs(sim.prob(3) - 0.5) < 1e-10); // |11⟩
});

test('simulator: H-X-H equals Z (gate identity)', () => {
  const sim1 = new QuantumSimulator(1);
  const sim2 = new QuantumSimulator(1);
  
  // Apply HXH to sim1
  sim1.h(0);
  sim1.x(0);
  sim1.h(0);
  
  // Apply Z to sim2
  sim2.applyGate(0, [[{ re: 1, im: 0 }, { re: 0, im: 0 }], [{ re: 0, im: 0 }, { re: -1, im: 0 }]]);
  
  // States should be equivalent (both are |0⟩, since Z|0⟩ = |0⟩)
  assert(Math.abs(sim1.prob(0) - sim2.prob(0)) < 1e-10);
  assert(Math.abs(sim1.prob(1) - sim2.prob(1)) < 1e-10);
});
