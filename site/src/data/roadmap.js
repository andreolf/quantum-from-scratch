// The roadmap: a suggested pace through the course, one step per phase.
// Shared by the app's view (../views/roadmap.js) and the static page
// (scripts/seo/pages/roadmap.mjs). No browser APIs here.
export const ROADMAP_TITLE = 'Roadmap';
export const ROADMAP_LEDE = 'A suggested pace through the course, about 3–4 hours a week.';

export const ROADMAP_STEPS = [
  { phase: 0, weeks: 'Week 0', title: 'Orientation', desc: 'What quantum computers are, how this course works, the roadmap' },
  { phase: 1, weeks: 'Weeks 1–2', title: 'Complex Numbers', desc: 'Polar form, Euler\'s formula, phases and the unit circle' },
  { phase: 2, weeks: 'Week 3', title: 'Linear Algebra', desc: 'Vectors, matrices, unitaries, Hermitians, tensor products, bra-ket' },
  { phase: 3, weeks: 'Week 4', title: 'One Qubit', desc: 'Amplitudes, superposition, measurement, the Bloch sphere' },
  { phase: 4, weeks: 'Week 5', title: 'Single-Qubit Gates', desc: 'X, Z, Y, Hadamard, S, T, rotations' },
  { phase: 5, weeks: 'Week 6', title: 'Many Qubits and Circuits', desc: 'CNOT, controlled gates, universal sets, circuit depth' },
  { phase: 6, weeks: 'Week 7', title: 'Entanglement', desc: 'Bell states, no-cloning, the CHSH game, teleportation, QKD' },
  { phase: 7, weeks: 'Week 8', title: 'Interference and First Algorithms', desc: 'Oracles, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani, Simon' },
  { phase: 8, weeks: 'Weeks 9–10', title: 'Grover\'s Search', desc: 'Unstructured search, inversion about the mean, √N speedup' },
  { phase: 9, weeks: 'Week 11', title: 'QFT, Phase Estimation and Shor', desc: 'The quantum Fourier transform, factoring, discrete logs' },
  { phase: 10, weeks: 'Weeks 12–13', title: 'Noise and Decoherence', desc: 'T₁ and T₂, density matrices, noise channels, gate and readout errors, error mitigation' },
  { phase: 11, weeks: 'Weeks 14–15', title: 'Quantum Error Correction', desc: 'Repetition codes, stabilisers, the surface code, thresholds, decoding' },
  { phase: 12, weeks: 'Weeks 16–17', title: 'Hardware', desc: 'Transmons, dilution fridges, trapped ions, photonics, neutral atoms, reading hardware roadmaps' },
  { phase: 13, weeks: 'Weeks 18–19', title: 'Quantum Software', desc: 'Qiskit, Cirq, PennyLane, Q#, CUDA-Q, transpilation, VQE and QAOA, real hardware runs' },
  { phase: 14, weeks: 'Weeks 20–22', title: 'Quantum and Cryptography', desc: 'RSA and ECC under Shor, Grover and keys, post-quantum cryptography, migration' },
  { phase: 15, weeks: 'Weeks 23–24', title: 'Capstone', desc: 'Teleportation and Grover builds, a quantum-readiness note, your certificate' },
];

// The milestone at the end. text(193, 16) -> the sentence under it.
export const ROADMAP_MILESTONE = {
  title: 'Certificate Unlocked',
  text: (lessons, phaseTests) => `Complete all ${lessons} lessons and pass all ${phaseTests} phase tests`,
};
