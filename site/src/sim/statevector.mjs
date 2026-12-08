/**
 * Statevector simulator for quantum circuits (up to 5 qubits)
 */

export class Complex {
  constructor(real, imag = 0) {
    this.re = real;
    this.im = imag;
  }
  
  static zero() { return new Complex(0, 0); }
  static one() { return new Complex(1, 0); }
  static i() { return new Complex(0, 1); }
  
  add(other) {
    return new Complex(this.re + other.re, this.im + other.im);
  }
  
  sub(other) {
    return new Complex(this.re - other.re, this.im - other.im);
  }
  
  mul(other) {
    return new Complex(
      this.re * other.re - this.im * other.im,
      this.re * other.im + this.im * other.re
    );
  }
  
  conj() {
    return new Complex(this.re, -this.im);
  }
  
  norm2() {
    return this.re * this.re + this.im * this.im;
  }
  
  norm() {
    return Math.sqrt(this.norm2());
  }
  
  scale(scalar) {
    return new Complex(this.re * scalar, this.im * scalar);
  }
  
  toString() {
    if (Math.abs(this.im) < 1e-10) return this.re.toFixed(4);
    if (Math.abs(this.re) < 1e-10) return `${this.im.toFixed(4)}i`;
    const sign = this.im >= 0 ? '+' : '';
    return `${this.re.toFixed(4)}${sign}${this.im.toFixed(4)}i`;
  }
}

export class Statevector {
  constructor(numQubits) {
    this.numQubits = numQubits;
    this.dim = 1 << numQubits; // 2^n
    this.amps = new Array(this.dim);
    // Initialize to |00...0⟩
    for (let i = 0; i < this.dim; i++) {
      this.amps[i] = i === 0 ? Complex.one() : Complex.zero();
    }
  }
  
  clone() {
    const sv = new Statevector(this.numQubits);
    sv.amps = this.amps.map(a => new Complex(a.re, a.im));
    return sv;
  }
  
  applyGate(gate, targetQubits) {
    if (targetQubits.length === 1) {
      return this.applySingleQubitGate(gate, targetQubits[0]);
    } else if (targetQubits.length === 2 && gate.length === 4) {
      return this.applyTwoQubitGate(gate, targetQubits[0], targetQubits[1]);
    }
    throw new Error('Unsupported gate size');
  }
  
  applySingleQubitGate(gate, target) {
    const newAmps = new Array(this.dim);
    
    for (let i = 0; i < this.dim; i++) {
      const targetBit = (i >> target) & 1;
      const i0 = i & ~(1 << target); // Clear target bit
      const i1 = i | (1 << target);  // Set target bit
      
      if (targetBit === 0) {
        newAmps[i] = gate[0][0].mul(this.amps[i0]).add(gate[0][1].mul(this.amps[i1]));
      } else {
        newAmps[i] = gate[1][0].mul(this.amps[i0]).add(gate[1][1].mul(this.amps[i1]));
      }
    }
    
    this.amps = newAmps;
  }
  
  applyTwoQubitGate(gate, q0, q1) {
    const newAmps = new Array(this.dim).fill(null).map(() => Complex.zero());
    
    for (let i = 0; i < this.dim; i++) {
      const bit0 = (i >> q0) & 1;
      const bit1 = (i >> q1) & 1;
      const inputBits = (bit0 << 1) | bit1;
      
      // Apply gate: sum over all possible output configurations
      for (let outputBits = 0; outputBits < 4; outputBits++) {
        const outBit0 = (outputBits >> 1) & 1;
        const outBit1 = outputBits & 1;
        
        // Construct output index
        let j = i;
        if (bit0 !== outBit0) j ^= (1 << q0);
        if (bit1 !== outBit1) j ^= (1 << q1);
        
        // Add contribution from gate[outputBits][inputBits] * amps[i]
        const contrib = gate[outputBits][inputBits].mul(this.amps[i]);
        newAmps[j] = newAmps[j].add(contrib);
      }
    }
    
    this.amps = newAmps;
  }
  
  getProbabilities() {
    return this.amps.map(a => a.norm2());
  }
  
  measure(numShots = 1000) {
    const probs = this.getProbabilities();
    const counts = new Array(this.dim).fill(0);
    
    for (let shot = 0; shot < numShots; shot++) {
      const r = Math.random();
      let cumProb = 0;
      for (let i = 0; i < this.dim; i++) {
        cumProb += probs[i];
        if (r < cumProb) {
          counts[i]++;
          break;
        }
      }
    }
    
    return counts;
  }
  
  toString() {
    return this.amps
      .map((amp, i) => {
        if (amp.norm() < 1e-10) return null;
        const basis = i.toString(2).padStart(this.numQubits, '0');
        return `${amp.toString()}|${basis}⟩`;
      })
      .filter(x => x)
      .join(' + ');
  }
}

// Gate matrices
export const Gates = {
  I: [
    [Complex.one(), Complex.zero()],
    [Complex.zero(), Complex.one()]
  ],
  
  X: [
    [Complex.zero(), Complex.one()],
    [Complex.one(), Complex.zero()]
  ],
  
  Y: [
    [Complex.zero(), new Complex(0, -1)],
    [new Complex(0, 1), Complex.zero()]
  ],
  
  Z: [
    [Complex.one(), Complex.zero()],
    [Complex.zero(), new Complex(-1, 0)]
  ],
  
  H: [
    [new Complex(1/Math.sqrt(2), 0), new Complex(1/Math.sqrt(2), 0)],
    [new Complex(1/Math.sqrt(2), 0), new Complex(-1/Math.sqrt(2), 0)]
  ],
  
  S: [
    [Complex.one(), Complex.zero()],
    [Complex.zero(), Complex.i()]
  ],
  
  T: [
    [Complex.one(), Complex.zero()],
    [Complex.zero(), new Complex(Math.cos(Math.PI/4), Math.sin(Math.PI/4))]
  ],
  
  CNOT: [
    [Complex.one(), Complex.zero(), Complex.zero(), Complex.zero()],
    [Complex.zero(), Complex.one(), Complex.zero(), Complex.zero()],
    [Complex.zero(), Complex.zero(), Complex.zero(), Complex.one()],
    [Complex.zero(), Complex.zero(), Complex.one(), Complex.zero()]
  ]
};
