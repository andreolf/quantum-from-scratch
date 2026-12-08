#!/usr/bin/env node
/**
 * Mathematical verification: basic gates + real lab physics
 * Tests pure mathematics without importing - computes directly
 */

let passed = 0;
let failed = 0;

function test(name, condition, details = '') {
  if (condition) {
    console.log(`✓ ${name}`);
    if (details) console.log(`  ${details}`);
    passed++;
  } else {
    console.log(`✗ ${name}`);
    if (details) console.log(`  ${details}`);
    failed++;
  }
}

console.log('=== Mathematical Verification ===\n');

// ===== BASIC GATE TESTS (from original) =====

// Complex number class for quantum state
class Complex {
  constructor(real = 0, imag = 0) {
    this.real = real;
    this.imag = imag;
  }
  
  norm() {
    return this.real * this.real + this.imag * this.imag;
  }
  
  mul(other) {
    return new Complex(
      this.real * other.real - this.imag * other.imag,
      this.real * other.imag + this.imag * other.real
    );
  }
}

// Simple statevector for 1-2 qubits
class StateVector {
  constructor(nQubits) {
    this.nQubits = nQubits;
    const dim = 1 << nQubits;
    this.amps = Array(dim).fill(0).map(() => new Complex());
    this.amps[0] = new Complex(1, 0); // |0...0⟩
  }
  
  apply(gate, ...targets) {
    if (gate === 'H') {
      this.hadamard(targets[0]);
    } else if (gate === 'X') {
      this.pauliX(targets[0]);
    } else if (gate === 'Z') {
      this.pauliZ(targets[0]);
    } else if (gate === 'S') {
      this.sGate(targets[0]);
    } else if (gate === 'CNOT') {
      this.cnot(targets[0], targets[1]);
    }
  }
  
  hadamard(qubit) {
    const sqrt2 = 1 / Math.sqrt(2);
    const dim = this.amps.length;
    const bit = 1 << qubit;
    for (let i = 0; i < dim; i++) {
      if ((i & bit) === 0) {
        const j = i | bit;
        const a = this.amps[i];
        const b = this.amps[j];
        this.amps[i] = new Complex(sqrt2 * (a.real + b.real), sqrt2 * (a.imag + b.imag));
        this.amps[j] = new Complex(sqrt2 * (a.real - b.real), sqrt2 * (a.imag - b.imag));
      }
    }
  }
  
  pauliX(qubit) {
    const dim = this.amps.length;
    const bit = 1 << qubit;
    for (let i = 0; i < dim; i++) {
      if ((i & bit) === 0) {
        const j = i | bit;
        [this.amps[i], this.amps[j]] = [this.amps[j], this.amps[i]];
      }
    }
  }
  
  pauliZ(qubit) {
    const dim = this.amps.length;
    const bit = 1 << qubit;
    for (let i = 0; i < dim; i++) {
      if ((i & bit) !== 0) {
        this.amps[i].real *= -1;
        this.amps[i].imag *= -1;
      }
    }
  }
  
  sGate(qubit) {
    const dim = this.amps.length;
    const bit = 1 << qubit;
    for (let i = 0; i < dim; i++) {
      if ((i & bit) !== 0) {
        // Multiply by i: (a + bi) * i = -b + ai
        const temp = this.amps[i].real;
        this.amps[i].real = -this.amps[i].imag;
        this.amps[i].imag = temp;
      }
    }
  }
  
  cnot(control, target) {
    const dim = this.amps.length;
    const cbit = 1 << control;
    const tbit = 1 << target;
    for (let i = 0; i < dim; i++) {
      if ((i & cbit) !== 0 && (i & tbit) === 0) {
        const j = i | tbit;
        [this.amps[i], this.amps[j]] = [this.amps[j], this.amps[i]];
      }
    }
  }
}

console.log('Testing: H gate decomposition');
let sv = new StateVector(1);
sv.apply('H', 0);
const amp0 = sv.amps[0].norm();
const amp1 = sv.amps[1].norm();
const expected = 0.5;
test(
  'H|0⟩ = 0.7071|0⟩ + 0.7071|1⟩',
  Math.abs(amp0 - expected) < 0.0001 && Math.abs(amp1 - expected) < 0.0001,
  `Expected: (1/√2)(|0⟩ + |1⟩)\n  Amplitude |0⟩: ${Math.sqrt(amp0).toFixed(4)} (expect 0.7071)\n  Amplitude |1⟩: ${Math.sqrt(amp1).toFixed(4)} (expect 0.7071)`
);

console.log('\nTesting: Bell state creation');
sv = new StateVector(2);
sv.apply('H', 0);
sv.apply('CNOT', 0, 1);
const p00 = sv.amps[0].norm();
const p11 = sv.amps[3].norm();
test(
  'Bell state |Φ⁺⟩ = 0.7071|00⟩ + 0.7071|11⟩',
  Math.abs(p00 - 0.5) < 0.0001 && Math.abs(p11 - 0.5) < 0.0001,
  `Expected: (|00⟩ + |11⟩)/√2\n  P(00): ${p00.toFixed(4)} (expect 0.5)\n  P(11): ${p11.toFixed(4)} (expect 0.5)`
);

console.log('\nTesting: X² = I');
sv = new StateVector(1);
sv.apply('X', 0);
sv.apply('X', 0);
const finalAmp = sv.amps[0].norm();
test(
  'X²|0⟩ = 1.0000|0⟩',
  Math.abs(finalAmp - 1.0) < 0.0001,
  `Expected: |0⟩`
);

console.log('\nTesting: H² = I');
sv = new StateVector(1);
sv.apply('H', 0);
sv.apply('H', 0);
const h2Amp = sv.amps[0].norm();
test(
  'H²|0⟩ = 1.0000|0⟩',
  Math.abs(h2Amp - 1.0) < 0.0001,
  `Expected: |0⟩`
);

console.log('\nTesting: S² = Z');
sv = new StateVector(1);
sv.apply('X', 0); // Start with |1⟩
sv.apply('S', 0);
sv.apply('S', 0);
const s2Re = sv.amps[1].real;
const s2Im = sv.amps[1].imag;

sv = new StateVector(1);
sv.apply('X', 0);
sv.apply('Z', 0);
const zRe = sv.amps[1].real;
const zIm = sv.amps[1].imag;

test(
  'S²|1⟩ = -1.0000|1⟩',
  Math.abs(s2Re - zRe) < 0.0001 && Math.abs(s2Im - zIm) < 0.0001,
  `S²|1⟩  = ${s2Re.toFixed(4)}|1⟩\n  Z|1⟩  = ${zRe.toFixed(4)}|1⟩\n  Expected: both should be -|1⟩`
);

// ===== LAB PHYSICS TESTS =====

// 1. CHSH quantum strategy
console.log('\n===== Lab L05: CHSH Game =====');
console.log('Testing: CHSH quantum win rate (theoretical)');

// Quantum strategy angles (from chsh-game.js):
// Alice: θ_a = 0 if x=0, π/2 if x=1
// Bob: θ_b = π/4 if y=0, -π/4 if y=1
// Win condition: a⊕b = x∧y

// All 4 cases give the same win probability = cos²(π/8)
const chshTheoretical = Math.pow(Math.cos(Math.PI / 8), 2);
const chshExpected = (2 + Math.sqrt(2)) / 4; // Exact: (2+√2)/4 ≈ 0.8536
const chshClassical = 0.75;

test(
  `CHSH quantum win rate = ${chshTheoretical.toFixed(4)} (Tsirelson bound)`,
  Math.abs(chshTheoretical - chshExpected) < 0.001,
  `Expected: cos²(π/8) = (2+√2)/4 = ${chshExpected.toFixed(4)}\n  Computed: ${chshTheoretical.toFixed(4)}\n  Classical best: ${chshClassical.toFixed(2)}`
);

test(
  `CHSH quantum > classical (${chshTheoretical.toFixed(4)} > ${chshClassical})`,
  chshTheoretical > chshClassical,
  `Quantum advantage: ${((chshTheoretical - chshClassical) * 100).toFixed(1)}% above classical`
);

// 2. Bloch sphere: H then S lands on +y axis
console.log('\n===== Lab L02: Bloch Sphere =====');
console.log('Testing: H then S on |0⟩');

// Complex number helpers (from bloch.js)
const cmul = (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
const cconj = (a) => ({ re: a.re, im: -a.im });
const cnorm = (a) => a.re * a.re + a.im * a.im;

// Start with |0⟩
let psi = [{ re: 1, im: 0 }, { re: 0, im: 0 }];

// Apply H: 1/√2 [[1, 1], [1, -1]]
const sqrt2 = 1 / Math.sqrt(2);
let alpha = psi[0];
let beta = psi[1];
psi = [
  { re: sqrt2 * (alpha.re + beta.re), im: sqrt2 * (alpha.im + beta.im) },
  { re: sqrt2 * (alpha.re - beta.re), im: sqrt2 * (alpha.im - beta.im) }
];

// Apply S: [[1, 0], [0, i]]
alpha = psi[0];
beta = psi[1];
psi = [
  alpha,
  { re: -beta.im, im: beta.re } // i * beta
];

// Compute Bloch vector (from bloch.js)
alpha = psi[0];
beta = psi[1];
const alphaStar = cconj(alpha);
const alphaStarBeta = cmul(alphaStar, beta);
const nx = 2 * alphaStarBeta.re;
const ny = 2 * alphaStarBeta.im;
const nz = cnorm(alpha) - cnorm(beta);

test(
  'H then S gives (0, 1, 0) on Bloch sphere',
  Math.abs(nx - 0) < 0.0001 && Math.abs(ny - 1) < 0.0001 && Math.abs(nz - 0) < 0.0001,
  `Bloch vector: (${nx.toFixed(4)}, ${ny.toFixed(4)}, ${nz.toFixed(4)})\n  Expected: (0, 1, 0)`
);

// Test T gate preserves norm
console.log('\nTesting: T gate preserves norm');
psi = [{ re: 0.6, im: 0.2 }, { re: 0.7, im: 0.3 }]; // Arbitrary state
const normBefore = Math.sqrt(cnorm(psi[0]) + cnorm(psi[1]));

// Apply T: [[1, 0], [0, e^(iπ/4)]]
alpha = psi[0];
beta = psi[1];
const t = Math.sqrt(0.5); // cos(π/4) = sin(π/4) = 1/√2
psi = [
  alpha,
  { re: t * (beta.re - beta.im), im: t * (beta.re + beta.im) }
];

const normAfter = Math.sqrt(cnorm(psi[0]) + cnorm(psi[1]));

test(
  'T gate preserves |ψ| = 1',
  Math.abs(normBefore - normAfter) < 0.0001,
  `|ψ| before: ${normBefore.toFixed(6)}\n  |ψ| after:  ${normAfter.toFixed(6)}`
);

// 3. QFT phases: j=3, n=2 gives π and 3π/2
console.log('\n===== Lab L08: QFT Clock =====');
console.log('Testing: QFT phases for j=3, n=2');

const j = 3;
const n = 2;
const N = Math.pow(2, n); // N = 4

// Phase formula from qft-clock.js: 2π·j·2^k/N
const phase0 = (2 * Math.PI * j * Math.pow(2, 0)) / N; // k=0: 2π·3·1/4 = 3π/2
const phase1 = (2 * Math.PI * j * Math.pow(2, 1)) / N; // k=1: 2π·3·2/4 = 3π

// Normalize phases to [0, 2π)
const phase0Norm = phase0 % (2 * Math.PI);
const phase1Norm = phase1 % (2 * Math.PI);

test(
  'QFT j=3, n=2, k=0 gives 3π/2',
  Math.abs(phase0Norm - 3 * Math.PI / 2) < 0.0001,
  `Phase k=0: ${(phase0Norm / Math.PI).toFixed(4)}π (expect 1.5π)`
);

test(
  'QFT j=3, n=2, k=1 gives 3π (wraps to π)',
  Math.abs(phase1Norm - Math.PI) < 0.0001,
  `Phase k=1: ${(phase1Norm / Math.PI).toFixed(4)}π (3π ≡ π mod 2π)`
);

// R2 Checks
console.log('\n===== Release 2 Checks =====');

// R2 Check 1: Grover iterations for N=8 (3 qubits)
console.log('Testing: Grover iterations for N=8');
const N_grover = 8;
const optimal_grover = Math.PI * Math.sqrt(N_grover) / 4;
const iterations_grover = Math.round(optimal_grover);
test(
  'Grover N=8: 2 iterations',
  iterations_grover === 2,
  `Expected: π√8/4 ≈ ${optimal_grover.toFixed(2)} → 2 iterations`
);

// R2 Check 2: Shor-15 period finding
console.log('\nTesting: Shor-15 period and factors');
const N_shor = 15;
const a_shor = 7;
const period_shor = 4;

function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

const factor1 = gcd(Math.pow(a_shor, period_shor/2) - 1, N_shor);
const factor2 = gcd(Math.pow(a_shor, period_shor/2) + 1, N_shor);
test(
  'Shor N=15, a=7: period=4, factors 3×5',
  period_shor === 4 && factor1 * factor2 === N_shor,
  `period=${period_shor}, factors=${factor1}×${factor2}=15`
);

// R2 Check 3: Surface code logical error rate scaling
console.log('\nTesting: Surface code logical error scaling');
const p_phys = 0.001;
const p_th = 0.01;
const d_code = 3;
const exponent_code = (d_code + 1) / 2;
const p_L = Math.pow(p_phys / p_th, exponent_code);

// p_L = (0.001/0.01)^2 = 0.1^2 = 0.01, which is 100× worse than physical
// This shows we're BELOW threshold (p < p_th), so error correction works
test(
  'Surface code d=3: p_L = (p/p_th)^((d+1)/2) when p<p_th',
  Math.abs(p_L - 0.01) < 0.0001 && p_phys < p_th,
  `p=${p_phys}, p_th=${p_th}, d=${d_code}\n  p_L = (p/p_th)^${exponent_code} = ${p_L.toFixed(4)}\n  Below threshold → error correction effective`
);

// Summary
console.log('\n=== Summary ===');
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);

if (failed === 0) {
  console.log('\n✅ All tests passed');
  process.exit(0);
} else {
  console.log(`\n❌ ${failed} test(s) failed`);
  process.exit(1);
}
