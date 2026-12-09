# Quantum from Scratch

<p align="center">
  <a href="https://andreolf.github.io/quantum-from-scratch/">
    <img src="assets/readme/banner.png" alt="Quantum from Scratch Banner" width="1280">
  </a>
</p>

<p align="center">
  <a href="https://andreolf.github.io/quantum-from-scratch/"><img src="https://img.shields.io/badge/🚀_Live_Site-Visit-EEFF41?style=for-the-badge" alt="Live Site"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-EEFF41?style=for-the-badge" alt="MIT License"></a>
  <a href="https://andreolf.github.io/quantum-from-scratch/#/course"><img src="https://img.shields.io/badge/Lessons-195-EEFF41?style=for-the-badge" alt="195 Lessons"></a>
  <a href="https://andreolf.github.io/quantum-from-scratch/#/course"><img src="https://img.shields.io/badge/Phases-16-EEFF41?style=for-the-badge" alt="16 Phases"></a>
</p>

## What is this?

A free quantum computing course with no paywall, no signup, and no tracking. 195 lessons across 16 phases, from complex numbers to Shor's algorithm, then on to noise, error correction, real hardware, the software stack and post-quantum cryptography. Every lesson has three depth levels (like you're 5, standard, go deeper), so you can skim or dive deep. Interactive 3D labs you can break, quizzes, phase tests, and a free certificate when you finish. MIT license: fork it, teach it, translate it.

For software developers who want to understand quantum computing from first principles, with real maths and working code. Not the pop-sci version. Not the "trust me, it's magic" version. The version where you derive it by hand and implement it from scratch.

You progress at your own pace. Everything stays in your browser. No server, no signup, no tracking.

## Features

- **195 lessons** across 16 phases: from complex numbers to Shor's algorithm, then noise, error correction, hardware, software and cryptography
- **Three depth levels** per lesson: "Like I'm 5", "Standard" (friendly maths), "Go deeper" (full derivations)
- **16 interactive labs**: Bloch sphere, circuit builder, Grover, QFT clock, teleportation, surface code, dilution fridge, ion trap, and more
- **Quizzes and phase tests**: check your understanding as you go
- **Certificate**: free certificate of completion when you pass all phase tests
- **Completely free**: no paywall, no signup, no tracking, MIT license

## Screenshots

### Home
<p align="center">
  <img src="assets/readme/hero-1280.png" alt="Home Page" width="800">
</p>

### Lesson with Desktop Rail
<p align="center">
  <img src="assets/readme/lesson-rail-1440.png" alt="Lesson Page" width="800">
</p>

### Interactive 3D Lab
<p align="center">
  <img src="assets/readme/lab-3d.png" alt="3D Lab" width="800">
</p>

### Mobile View
<p align="center">
  <img src="assets/readme/mobile-390.png" alt="Mobile View" width="300">
</p>

## Curriculum

<p align="center">
  <img src="assets/readme/curriculum.png" alt="Curriculum Roadmap" width="700">
</p>

```mermaid
graph TD
    P0[Phase 0: Orientation<br/>7 lessons] --> P1[Phase 1: Complex numbers<br/>11 lessons]
    P1 --> P2[Phase 2: Linear algebra<br/>15 lessons]
    P2 --> P3[Phase 3: One qubit<br/>14 lessons]
    P3 --> P4[Phase 4: Single-qubit gates<br/>12 lessons]
    P4 --> P5[Phase 5: Many qubits and circuits<br/>12 lessons]
    P5 --> P6[Phase 6: Entanglement<br/>13 lessons]
    P6 --> P7[Phase 7: Interference and first algorithms<br/>10 lessons]
    P7 --> P8[Phase 8: Grover's search<br/>11 lessons]
    P8 --> P9[Phase 9: QFT, phase estimation and Shor<br/>15 lessons]
    P9 --> P10[Phase 10: Noise and decoherence<br/>10 lessons]
    P10 --> P11[Phase 11: Error correction<br/>12 lessons]
    P11 --> P12[Phase 12: Hardware<br/>14 lessons]
    P12 --> P13[Phase 13: The quantum software stack<br/>15 lessons]
    P13 --> P14[Phase 14: Quantum and cryptography<br/>18 lessons]
    P14 --> P15[Phase 15: Capstone<br/>6 lessons]
    
    style P0 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P1 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P2 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P3 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P4 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P5 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P6 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P7 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P8 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P9 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P10 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P11 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P12 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P13 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P14 fill:#1a1a1a,stroke:#EEFF41,color:#fff
    style P15 fill:#1a1a1a,stroke:#EEFF41,color:#fff
```

<details>
<summary><b>Phase 0: Orientation</b> (7 lessons)</summary>

What quantum computers are, how the course works, the roadmap

| Lesson | Title |
|--------|-------|
| [p00-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p00-l01) | What a quantum computer is (and isn't) |
| [p00-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p00-l02) | Bits, probabilities and why "both 0 and 1" is misleading |
| [p00-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p00-l03) | How this course works |
| [p00-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p00-l04) | The hype filter: reading a quantum headline |
| [p00-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p00-l05) | Is quantum relevant to me as a software developer? |
| [p00-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p00-l06) | Your toolkit: the in-page simulator, Quirk, optional Python |
| [p00-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p00-l07) | The roadmap: what to learn, in what order |

</details>

<details>
<summary><b>Phase 1: Complex numbers</b> (11 lessons)</summary>

Polar form, Euler's formula, phases and the unit circle

| Lesson | Title |
|--------|-------|
| [p01-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l01) | Can I skip this? Complex numbers self-check |
| [p01-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l02) | Why we need √−1 |
| [p01-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l03) | The complex plane |
| [p01-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l04) | Adding and multiplying |
| [p01-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l05) | Magnitude and conjugate |
| [p01-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l06) | Polar form |
| [p01-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l07) | Euler's formula without fear |
| [p01-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l08) | Multiplying = rotating |
| [p01-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l09) | Phases and the unit circle |
| [p01-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l10) | Roots of unity (setup for the QFT) |
| [p01-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p01-l11) | Practice set |

</details>

<details>
<summary><b>Phase 2: Linear algebra</b> (15 lessons)</summary>

Vectors, matrices, unitaries, Hermitians, tensor products, bra-ket

| Lesson | Title |
|--------|-------|
| [p02-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l01) | Can I skip this? Linear algebra self-check |
| [p02-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l02) | Vectors as arrows and lists |
| [p02-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l03) | Complex vectors |
| [p02-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l04) | Inner products and length |
| [p02-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l05) | Orthogonality and bases |
| [p02-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l06) | Matrices as machines |
| [p02-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l07) | Matrix × vector |
| [p02-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l08) | Matrix × matrix (order matters) |
| [p02-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l09) | Unitary matrices: rotations that keep length |
| [p02-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l10) | Hermitian matrices and observables |
| [p02-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l11) | Eigenvalues and eigenvectors |
| [p02-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l12) | Dirac notation (bra-ket) |
| [p02-l13](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l13) | Tensor products |
| [p02-l14](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l14) | Outer products and projectors |
| [p02-l15](https://andreolf.github.io/quantum-from-scratch/#/learn/p02-l15) | Practice set: Linear algebra |

</details>

<details>
<summary><b>Phase 3: One qubit</b> (14 lessons)</summary>

Amplitudes, superposition, measurement, the Bloch sphere

| Lesson | Title |
|--------|-------|
| [p03-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l01) | The qubit as a unit vector |
| [p03-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l02) | Amplitudes vs probabilities |
| [p03-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l03) | Common misconceptions: superposition |
| [p03-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l04) | The Born rule |
| [p03-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l05) | Measurement collapses the state |
| [p03-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l06) | Measuring in other bases |
| [p03-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l07) | Common misconceptions: measurement |
| [p03-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l08) | Global vs relative phase |
| [p03-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l09) | The Bloch sphere |
| [p03-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l10) | Poles, equator and the \|+⟩/\|−⟩ states |
| [p03-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l11) | Why you can't read amplitudes directly |
| [p03-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l12) | Sampling and shots |
| [p03-l13](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l13) | Classical randomness vs superposition |
| [p03-l14](https://andreolf.github.io/quantum-from-scratch/#/learn/p03-l14) | Practice set |

</details>

<details>
<summary><b>Phase 4: Single-qubit gates</b> (12 lessons)</summary>

X, Z, Y, Hadamard, S, T, rotations

| Lesson | Title |
|--------|-------|
| [p04-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l01) | Gates are unitaries |
| [p04-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l02) | X (the quantum NOT) |
| [p04-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l03) | Z and phase flips |
| [p04-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l04) | Y |
| [p04-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l05) | Hadamard |
| [p04-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l06) | S and T |
| [p04-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l07) | Rotation gates Rx, Ry, Rz |
| [p04-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l08) | Gates as rotations on the Bloch sphere |
| [p04-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l09) | Composing gates |
| [p04-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l10) | HZH = X and other identities |
| [p04-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l11) | Any single-qubit gate from rotations |
| [p04-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p04-l12) | Practice set |

</details>

<details>
<summary><b>Phase 5: Many qubits and circuits</b> (12 lessons)</summary>

CNOT, controlled gates, universal sets, circuit depth

| Lesson | Title |
|--------|-------|
| [p05-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l01) | Two qubits, four amplitudes |
| [p05-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l02) | Reading a circuit diagram |
| [p05-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l03) | CNOT |
| [p05-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l04) | CZ and controlled gates |
| [p05-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l05) | SWAP |
| [p05-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l06) | Toffoli and reversible classical logic |
| [p05-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l07) | Measuring part of a system |
| [p05-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l08) | Universal gate sets |
| [p05-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l09) | Circuit depth and width |
| [p05-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l10) | Why simulating n qubits needs 2ⁿ numbers |
| [p05-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l11) | Building your first circuit inline |
| [p05-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p05-l12) | Practice set |

</details>

<details>
<summary><b>Phase 6: Entanglement</b> (13 lessons)</summary>

Bell states, no-cloning, the CHSH game, teleportation, QKD

| Lesson | Title |
|--------|-------|
| [p06-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l01) | Product vs entangled states |
| [p06-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l02) | Bell states |
| [p06-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l03) | Correlations that aren't signals |
| [p06-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l04) | Common misconceptions: entanglement |
| [p06-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l05) | No-cloning |
| [p06-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l06) | The CHSH game |
| [p06-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l07) | Bell tests in the lab (2022 Nobel) |
| [p06-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l08) | ETH Zurich's 30-metre superconducting Bell test (2023) |
| [p06-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l09) | Superdense coding |
| [p06-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l10) | Teleportation, step by step |
| [p06-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l11) | Entanglement as a resource |
| [p06-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l12) | Quantum key distribution, the intuition (BB84) |
| [p06-l13](https://andreolf.github.io/quantum-from-scratch/#/learn/p06-l13) | Practice set |

</details>

<details>
<summary><b>Phase 7: Interference and first algorithms</b> (10 lessons)</summary>

Oracles, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani, Simon

| Lesson | Title |
|--------|-------|
| [p07-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l01) | Interference: amplitudes add, probabilities don't |
| [p07-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l02) | The Mach-Zehnder picture |
| [p07-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l03) | Oracles and phase kickback |
| [p07-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l04) | Deutsch's problem |
| [p07-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l05) | Deutsch-Jozsa |
| [p07-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l06) | Bernstein-Vazirani |
| [p07-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l07) | Simon's problem |
| [p07-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l08) | Query complexity in plain words |
| [p07-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l09) | What "speedup" means (and doesn't) |
| [p07-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p07-l10) | Practice set |

</details>

<details>
<summary><b>Phase 8: Grover's search</b> (11 lessons)</summary>

Unstructured search, inversion about the mean, √N speedup

| Lesson | Title |
|--------|-------|
| [p08-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l01) | Unstructured search |
| [p08-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l02) | The oracle marks the answer |
| [p08-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l03) | Inversion about the mean |
| [p08-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l04) | The geometry of Grover (a rotation) |
| [p08-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l05) | How many iterations |
| [p08-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l06) | Overshooting |
| [p08-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l07) | Common misconceptions: Grover |
| [p08-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l08) | Multiple solutions |
| [p08-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l09) | √N is optimal |
| [p08-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l10) | What Grover means for keys and hashes |
| [p08-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p08-l11) | Practice set: Grover's algorithm |

</details>

<details>
<summary><b>Phase 9: QFT, phase estimation and Shor</b> (15 lessons)</summary>

The quantum Fourier transform, factoring, discrete logs

| Lesson | Title |
|--------|-------|
| [p09-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l01) | Periodicity everywhere |
| [p09-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l02) | The discrete Fourier transform, gently |
| [p09-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l03) | The quantum Fourier transform |
| [p09-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l04) | The QFT circuit |
| [p09-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l05) | Phase estimation |
| [p09-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l06) | Modular arithmetic refresher |
| [p09-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l07) | Factoring → period finding |
| [p09-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l08) | Shor's algorithm end to end |
| [p09-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l09) | Common misconceptions: Shor |
| [p09-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l10) | Continued fractions (just enough) |
| [p09-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l11) | Factoring 15 in 2001 with 7 nuclear spins |
| [p09-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l12) | Discrete logarithms: the other problem Shor solves |
| [p09-l13](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l13) | Resource estimates: from 20 million to under a million qubits |
| [p09-l14](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l14) | What Shor does *not* break |
| [p09-l15](https://andreolf.github.io/quantum-from-scratch/#/learn/p09-l15) | Practice set: QFT and Shor |

</details>

<details>
<summary><b>Phase 10: Noise and decoherence</b> (10 lessons)</summary>

T₁ and T₂, density matrices, noise channels, gate and readout errors, error mitigation

| Lesson | Title |
|--------|-------|
| [p10-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l01) | Why qubits are fragile |
| [p10-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l02) | T₁ and T₂ |
| [p10-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l03) | Mixed states and density matrices (light) |
| [p10-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l04) | Bit-flip, phase-flip and depolarising noise |
| [p10-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l05) | Gate and readout errors |
| [p10-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l06) | Fidelity |
| [p10-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l07) | NISQ and what it can do |
| [p10-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l08) | Error mitigation vs correction |
| [p10-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l09) | Benchmarks and the 'quantum supremacy' debate |
| [p10-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p10-l10) | Practice set: Decoherence |

</details>

<details>
<summary><b>Phase 11: Error correction</b> (12 lessons)</summary>

Surface codes, syndrome measurement, decoders, Google Willow

| Lesson | Title |
|--------|-------|
| [p11-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l01) | The classical repetition code |
| [p11-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l02) | Why you can't just copy qubits |
| [p11-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l03) | The 3-qubit bit-flip code |
| [p11-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l04) | The phase-flip code |
| [p11-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l05) | Shor's 9-qubit code |
| [p11-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l06) | Syndromes and stabilisers |
| [p11-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l07) | Logical vs physical qubits |
| [p11-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l08) | The surface code |
| [p11-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l09) | Thresholds |
| [p11-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l10) | ETH Zurich's distance-3 surface code (2022) |
| [p11-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l11) | Google Willow: below threshold (2024/25) |
| [p11-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p11-l12) | Practice set: Error correction |

</details>

<details>
<summary><b>Phase 12: Hardware</b> (14 lessons)</summary>

Transmons, dilution fridges, trapped ions, photonics, neutral atoms, reading roadmaps

| Lesson | Title |
|--------|-------|
| [p12-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l01) | What every platform must do (a DiVincenzo-style checklist) |
| [p12-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l02) | Superconducting qubits: transmons |
| [p12-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l03) | Inside a dilution refrigerator (take-apart lab) |
| [p12-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l04) | Control electronics and wiring |
| [p12-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l05) | Zurich angle: ETH Quantum Device Lab |
| [p12-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l06) | Trapped ions |
| [p12-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l07) | Zurich angle: ETH Trapped Ion Quantum Information group |
| [p12-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l08) | Photonics |
| [p12-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l09) | Neutral atoms in optical tweezers |
| [p12-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l10) | Spin and other qubits (overview) |
| [p12-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l11) | Comparing platforms honestly |
| [p12-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l12) | IBM Research Zurich and the Swiss ecosystem |
| [p12-l13](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l13) | Roadmaps vs results: reading a hardware announcement |
| [p12-l14](https://andreolf.github.io/quantum-from-scratch/#/learn/p12-l14) | Practice set: Hardware |

</details>

<details>
<summary><b>Phase 13: The quantum software stack</b> (15 lessons)</summary>

Qiskit, PennyLane, Cirq, Q#, transpilation, simulators

| Lesson | Title |
|--------|-------|
| [p13-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l01) | The tool list, honestly |
| [p13-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l02) | Qiskit: writing your first circuit |
| [p13-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l03) | Qiskit primitives: Sampler and Estimator |
| [p13-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l04) | The same circuit in Cirq |
| [p13-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l05) | PennyLane and differentiable circuits |
| [p13-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l06) | Q# and the Katas |
| [p13-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l07) | The compilation stack: from circuit to pulses |
| [p13-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l08) | Transpilation: gate sets, layout, routing, optimization |
| [p13-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l09) | Intermediate representations: OpenQASM 3, QIR, MLIR dialects |
| [p13-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l10) | GPUs and simulation with CUDA-Q |
| [p13-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l11) | Where Rust and C++ show up |
| [p13-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l12) | Variational algorithms: VQE |
| [p13-l13](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l13) | QAOA (Quantum Approximate Optimization Algorithm) |
| [p13-l14](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l14) | Running on real hardware: queues, shots, costs, free tiers |
| [p13-l15](https://andreolf.github.io/quantum-from-scratch/#/learn/p13-l15) | Practice set: The quantum software stack |

</details>

<details>
<summary><b>Phase 14: Quantum and cryptography</b> (18 lessons)</summary>

What Shor breaks, what Grover doesn't, harvest now decrypt later, ML-KEM and ML-DSA

| Lesson | Title |
|--------|-------|
| [p14-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l01) | What public-key cryptography does for you every day (HTTPS/TLS, SSH, software signing) |
| [p14-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l02) | Refresher: modular arithmetic and RSA |
| [p14-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l03) | Refresher: Diffie-Hellman key exchange |
| [p14-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l04) | Elliptic curves I: the shape and point addition |
| [p14-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l05) | Elliptic curves II: scalar multiplication and the discrete log problem (ECDLP) |
| [p14-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l06) | Where ECC runs today (ECDHE in TLS, ECDSA/EdDSA signatures, SSH keys) |
| [p14-l07](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l07) | Shor for factoring, revisited: what breaks RSA |
| [p14-l08](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l08) | Shor for discrete logs: what breaks Diffie-Hellman and ECC |
| [p14-l09](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l09) | Resource estimates for RSA-2048 and ECDLP-256, and why they keep dropping |
| [p14-l10](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l10) | Grover vs symmetric keys and hashes (AES-256, SHA-256) |
| [p14-l11](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l11) | Common misconceptions: quantum and crypto |
| [p14-l12](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l12) | Harvest now, decrypt later |
| [p14-l13](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l13) | How lattices work (learning with errors, intuition), leading to ML-KEM and ML-DSA |
| [p14-l14](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l14) | How hash-based signatures work (Lamport, then SPHINCS+, then SLH-DSA) |
| [p14-l15](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l15) | The NIST standards: FIPS 203 ML-KEM, FIPS 204 ML-DSA, FIPS 205 SLH-DSA (Aug 2024), HQC selected (Mar 2025) |
| [p14-l16](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l16) | Migration and crypto-agility for software teams (inventory, hybrid key exchange such as X25519MLKEM768 in TLS, library choices, NIST IR 8547 timeline) |
| [p14-l17](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l17) | QKD vs PQC: physics vs maths, and what security agencies recommend (NCSC UK, NSA CNSA 2.0, ANSSI, BSI; quote their actual positions) |
| [p14-l18](https://andreolf.github.io/quantum-from-scratch/#/learn/p14-l18) | Practice set: Post-quantum cryptography |

</details>

<details>
<summary><b>Phase 15: Capstone</b> (6 lessons)</summary>

Teleportation and Grover builds, a quantum-readiness note, the final test, your certificate

| Lesson | Title |
|--------|-------|
| [p15-l01](https://andreolf.github.io/quantum-from-scratch/#/learn/p15-l01) | Capstone: build and explain a 3-qubit circuit |
| [p15-l02](https://andreolf.github.io/quantum-from-scratch/#/learn/p15-l02) | Grover on 3 qubits in the simulator (and optionally on real hardware) |
| [p15-l03](https://andreolf.github.io/quantum-from-scratch/#/learn/p15-l03) | A one-page quantum-readiness note for a software system |
| [p15-l04](https://andreolf.github.io/quantum-from-scratch/#/learn/p15-l04) | Optional capstone practice review |
| [p15-l05](https://andreolf.github.io/quantum-from-scratch/#/learn/p15-l05) | Where to go next |
| [p15-l06](https://andreolf.github.io/quantum-from-scratch/#/learn/p15-l06) | Certificate |

</details>

## Run Locally

```bash
# Clone the repository
git clone https://github.com/andreolf/quantum-from-scratch.git
cd quantum-from-scratch/site

# Install dependencies
npm ci

# Start development server (http://localhost:5173)
npm run dev

# Or preview the production build
npm run build
npm run preview
```

### Test Commands

```bash
# Run all tests (builds first, then runs Playwright)
npm test

# Run only end-to-end tests
npm run test:e2e

# Run mathematical verification tests
node scripts/verify-math.mjs

# Check internal links
node scripts/check-internal-links.mjs
```

## Project Structure

```
quantum-from-scratch/
├── site/                    # Vite-based frontend
│   ├── public/
│   │   ├── lessons/         # 195 lesson JSON files (p00-l01.json, etc.)
│   │   ├── phase-tests/     # 16 phase test JSON files
│   │   └── course-index.json
│   ├── src/
│   │   ├── labs/            # Interactive 3D labs (Bloch, circuit, Grover, etc.)
│   │   ├── views/           # Route views (home, lesson, course, etc.)
│   │   ├── main.js          # App entry point
│   │   ├── router.js        # Hash-based router
│   │   ├── store.js         # LocalStorage-based state
│   │   └── style.css        # Global styles (Archivo font, #EEFF41 accent)
│   ├── scripts/             # Build and verification scripts
│   └── tests/               # Playwright e2e tests
├── docs/                    # Production build (served by GitHub Pages)
├── assets/                  # README images and other assets
└── scripts/                 # Root-level build scripts
```

## Lesson Authoring

Lessons are stored as JSON files in `site/public/lessons/`. Each lesson has:

```json
{
  "title": "Lesson title",
  "like5": "Content for 'Like I'm 5' depth level (Markdown with KaTeX)",
  "standard": "Content for 'Standard' depth level",
  "deeper": "Content for 'Go deeper' depth level",
  "quiz": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C"],
      "correct": 1,
      "explanation": "Why B is correct"
    }
  ],
  "prev": "p00-l01",
  "next": "p00-l03"
}
```

**Supported features:**
- **Math**: Inline `$...$` and display `$$...$$` using KaTeX
- **Labs**: Add `<div id="bloch-sphere-lab"></div>` and the lab mounts automatically
- **Markdown**: Full Marked.js support (headings, lists, code blocks, links, etc.)

To add a new lesson:
1. Create `site/public/lessons/pNN-lMM.json`
2. Run `node scripts/build-lessons.mjs` to validate
3. Update `site/public/course-index.json` if adding a new phase

## Contributing

This is a solo project by Francesco Andreoli. If you spot an error or have a suggestion, open an issue. If you want to translate it, fork it (MIT license). If you want to add a lesson or lab, open an issue first to discuss.

**Code style:**
- Vanilla JS (no framework)
- Three.js for 3D labs
- Mobile-first CSS
- Archivo font, #EEFF41 accent, black background
- No external tracking or analytics

## License

MIT License. See [LICENSE](LICENSE) for details.

You're free to fork, teach, translate, and remix this course. If you do, I'd love to hear about it, but you don't have to tell me.

---

<p align="center">
  <a href="https://andreolf.github.io/quantum-from-scratch/">
    <img src="https://img.shields.io/badge/🚀_Start_Learning-EEFF41?style=for-the-badge" alt="Start Learning">
  </a>
</p>
