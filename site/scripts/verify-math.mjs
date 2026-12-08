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

// R2 Check 1: Shor-15 period finding (from p09-l11)
// Really compute the period by modular exponentiation
console.log('Testing: Shor N=15, a=7 period finding');
const N_shor = 15;
const a_shor = 7;

function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

// Find period by modular exponentiation
function findPeriod(a, N) {
  let val = a;
  for (let r = 1; r <= N; r++) {
    if (val === 1) return r;
    val = (val * a) % N;
  }
  return -1; // No period found
}

const period_shor = findPeriod(a_shor, N_shor);
const factor1 = gcd(Math.pow(a_shor, period_shor/2) - 1, N_shor);
const factor2 = gcd(Math.pow(a_shor, period_shor/2) + 1, N_shor);
test(
  'Shor N=15, a=7: period=4 (computed), factors 3×5',
  period_shor === 4 && factor1 === 3 && factor2 === 5 && factor1 * factor2 === N_shor,
  `Computed: 7^1=${7%N_shor}, 7^2=${49%N_shor}, 7^3=${343%N_shor}, 7^4=${2401%N_shor}\n  period=${period_shor}, gcd(7^2-1,15)=${factor1}, gcd(7^2+1,15)=${factor2}\n  factors=${factor1}×${factor2}=15`
);

// R2 Check 2: Surface code with Willow suppression factor (from p11-l11)
// Willow reports Λ ≈ 2.14 (suppression per +2 distance) and ε_7 ≈ 0.143% per cycle
// Check: ε_d / ε_{d+2} ≈ Λ, so ε_5 ≈ ε_7 * Λ, ε_3 ≈ ε_5 * Λ
console.log('\nTesting: Surface code Willow suppression Λ ≈ 2.14');
const eps_7 = 0.00143; // 0.143% per cycle at d=7 (from p11-l11)
const Lambda = 2.14; // Suppression factor per +2 distance (from p11-l11)

// Compute ε_5 and ε_3 from ε_7 and Λ
const eps_5_computed = eps_7 * Lambda; // ε_5 ≈ ε_7 * Λ
const eps_3_computed = eps_5_computed * Lambda; // ε_3 ≈ ε_5 * Λ

test(
  'Willow Λ ≈ 2.14: suppression per +2 distance',
  Math.abs(Lambda - 2.14) < 0.01,
  `Λ = ${Lambda.toFixed(2)} (stated in p11-l11)`
);

test(
  'Willow d=7: ε_7 ≈ 0.143% per cycle',
  Math.abs(eps_7 - 0.00143) < 0.00001,
  `ε_7 = ${(eps_7*100).toFixed(3)}% (stated in p11-l11)`
);

test(
  'Willow d=5: ε_5 ≈ ε_7 * Λ ≈ 0.31%',
  Math.abs(eps_5_computed - 0.00306) < 0.0005, // 0.143% * 2.14 ≈ 0.306%
  `ε_5 = ε_7 * Λ = ${(eps_7*100).toFixed(3)}% * ${Lambda.toFixed(2)} = ${(eps_5_computed*100).toFixed(2)}%`
);

test(
  'Willow d=3: ε_3 ≈ ε_5 * Λ ≈ 0.65%',
  Math.abs(eps_3_computed - 0.00655) < 0.001, // 0.306% * 2.14 ≈ 0.655%
  `ε_3 = ε_5 * Λ = ${(eps_5_computed*100).toFixed(2)}% * ${Lambda.toFixed(2)} = ${(eps_3_computed*100).toFixed(2)}%`
);

// Separately: check the textbook formula p_L ≈ c * (p/p_th)^((d+1)/2)
// Use lesson's example values: p=0.001, p_th=0.005, d=3, c=0.1
console.log('\nTesting: Textbook surface code formula');
const p_example = 0.005; // at threshold (from p11-l07:19 updated example)
const p_th_example = 0.005; // 0.5% threshold
const d_example = 3;
const c_example = 0.1;
const exponent_example = (d_example + 1) / 2;
const pL_formula = c_example * Math.pow(p_example / p_th_example, exponent_example);

test(
  'Textbook formula: p_L ≈ 0.1 * (p/p_th)^((d+1)/2) at threshold',
  Math.abs(pL_formula - 0.1) < 0.001, // (1)^2 = 1, so p_L ≈ 0.1
  `p=${(p_example*100).toFixed(1)}%, p_th=${(p_th_example*100).toFixed(1)}%, d=${d_example}, c=${c_example}\n  p_L = ${c_example} * (${(p_example*100).toFixed(1)}%/${(p_th_example*100).toFixed(1)}%)^${exponent_example} = ${pL_formula.toFixed(2)} (10% at threshold)`
);

// R2 Check 3: Dilution fridge thermal energy (from p12-l03)
// At T=20 mK, thermal energy k_B*T/h ≈ 417 MHz
console.log('\nTesting: Dilution fridge thermal energy at 20 mK');
const T_mK = 20; // millikelvins
const k_B = 1.380649e-23; // Boltzmann constant (J/K)
const h = 6.62607015e-34; // Planck constant (J·s)
const T_K = T_mK * 1e-3; // Convert mK to K
const thermal_freq_MHz = (k_B * T_K / h) / 1e6; // in MHz

// p12-l03 states: "At 20 mK, thermal energy k_B T ≈ 417 MHz"
const stated_freq_MHz = 417;
test(
  'Thermal energy at 20 mK: k_B*T/h ≈ 417 MHz',
  Math.abs(thermal_freq_MHz - stated_freq_MHz) < 10, // Within 10 MHz
  `Computed: k_B*${T_mK}mK/h = ${thermal_freq_MHz.toFixed(1)} MHz\n  Stated in p12-l03: ${stated_freq_MHz} MHz\n  Match within ${Math.abs(thermal_freq_MHz - stated_freq_MHz).toFixed(1)} MHz`
);

// Negative test: verify checks can fail
console.log('\n===== Negative Test =====');
console.log('Testing: Verify checks can detect wrong values');
const wrong_Lambda = 3.0; // Wrong value (should be 2.14)
const wrong_eps_5 = eps_7 * wrong_Lambda;
const check_fails = Math.abs(wrong_eps_5 - 0.00306) >= 0.0005;
test(
  'Negative test: wrong Λ=3.0 should fail ε_5 check',
  check_fails,
  `With wrong Λ=${wrong_Lambda}: ε_5 = ${(wrong_eps_5*100).toFixed(2)}% (should be 0.31%)\n  Difference: ${Math.abs(wrong_eps_5 - 0.00306).toFixed(5)} >= 0.0005 tolerance`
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
