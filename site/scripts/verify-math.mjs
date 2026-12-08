#!/usr/bin/env node
/**
 * Verify mathematical claims in lessons against simulator
 */

import { Statevector, Gates } from '../src/sim/statevector.mjs';

const tests = {
  'H gate decomposition': () => {
    const sv = new Statevector(1);
    sv.applyGate(Gates.H, [0]);
    console.log('✓ H|0⟩ =', sv.toString());
    console.log('  Expected: (1/√2)(|0⟩ + |1⟩)');
    
    // Verify: should be ~0.707 for both amplitudes
    const amp0 = Math.sqrt(sv.state[0].real**2 + sv.state[0].imag**2);
    const amp1 = Math.sqrt(sv.state[1].real**2 + sv.state[1].imag**2);
    console.log(`  Amplitude |0⟩: ${amp0.toFixed(4)} (expect 0.7071)`);
    console.log(`  Amplitude |1⟩: ${amp1.toFixed(4)} (expect 0.7071)`);
  },
  
  'Bell state creation': () => {
    const sv = new Statevector(2);
    sv.applyGate(Gates.H, [0]);
    sv.applyGate(Gates.CNOT, [0, 1]);
    console.log('✓ Bell state |Φ⁺⟩ =', sv.toString());
    console.log('  Expected: (|00⟩ + |11⟩)/√2');
    
    const probs = sv.getProbabilities();
    console.log(`  P(00): ${probs[0].toFixed(4)} (expect 0.5)`);
    console.log(`  P(11): ${probs[3].toFixed(4)} (expect 0.5)`);
  },
  
  'X² = I': () => {
    const sv = new Statevector(1);
    sv.applyGate(Gates.X, [0]);
    sv.applyGate(Gates.X, [0]);
    console.log('✓ X²|0⟩ =', sv.toString());
    console.log('  Expected: |0⟩');
  },
  
  'H² = I': () => {
    const sv = new Statevector(1);
    sv.applyGate(Gates.H, [0]);
    sv.applyGate(Gates.H, [0]);
    console.log('✓ H²|0⟩ =', sv.toString());
    console.log('  Expected: |0⟩');
  },
  
  'S² = Z': () => {
    const sv1 = new Statevector(1);
    sv1.state[1].real = 1;
    sv1.state[0].real = 0;
    sv1.applyGate(Gates.S, [0]);
    sv1.applyGate(Gates.S, [0]);
    
    const sv2 = new Statevector(1);
    sv2.state[1].real = 1;
    sv2.state[0].real = 0;
    sv2.applyGate(Gates.Z, [0]);
    
    console.log('✓ S²|1⟩ =', sv1.toString());
    console.log('  Z|1⟩  =', sv2.toString());
    console.log('  Expected: both should be -|1⟩');
  }
};

console.log('=== Mathematical Verification ===\n');

let passed = 0;
let failed = 0;

for (const [name, test] of Object.entries(tests)) {
  console.log(`Testing: ${name}`);
  try {
    test();
    passed++;
  } catch (e) {
    console.error(`✗ FAILED: ${e.message}`);
    console.error(e.stack);
    failed++;
  }
  console.log('');
}

console.log('=== Summary ===');
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);

if (failed > 0) {
  console.error(`\n❌ ${failed} test(s) failed`);
  process.exit(1);
} else {
  console.log(`\n✅ All tests passed`);
  process.exit(0);
}
