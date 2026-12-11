#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.resolve(__dirname, '../../lessons');
const outputPath = path.resolve(__dirname, '../public/course-index.json');

const TEST_OUT_IDS = ['p01-l01', 'p02-l01'];

const phases = [
  { id: 0, title: 'Orientation', desc: 'What quantum computers are, how the course works, the roadmap' },
  { id: 1, title: 'Complex numbers', desc: "Polar form, Euler's formula, phases and the unit circle" },
  { id: 2, title: 'Linear algebra', desc: 'Vectors, matrices, unitaries, Hermitians, tensor products, bra-ket' },
  { id: 3, title: 'One qubit', desc: 'Amplitudes, superposition, measurement, the Bloch sphere' },
  { id: 4, title: 'Single-qubit gates', desc: 'X, Z, Y, Hadamard, S, T, rotations' },
  { id: 5, title: 'Many qubits and circuits', desc: 'CNOT, controlled gates, universal sets, circuit depth' },
  { id: 6, title: 'Entanglement', desc: 'Bell states, no-cloning, the CHSH game, teleportation, QKD' },
  { id: 7, title: 'Interference and first algorithms', desc: 'Oracles, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani, Simon' },
  { id: 8, title: "Grover's search", desc: 'Unstructured search, inversion about the mean, √N speedup' },
  { id: 9, title: 'QFT, phase estimation and Shor', desc: 'The quantum Fourier transform, factoring, discrete logs' },
  { id: 10, title: 'Noise and decoherence', desc: 'T₁ and T₂, density matrices, noise channels, gate and readout errors, error mitigation' },
  { id: 11, title: 'Error correction', desc: 'Surface codes, syndrome measurement, decoders, Google Willow' },
  { id: 12, title: 'Hardware', desc: 'Transmons, dilution fridges, trapped ions, photonics, neutral atoms, reading roadmaps' },
  { id: 13, title: 'The quantum software stack', desc: 'Qiskit, PennyLane, Cirq, Q#, transpilation, simulators' },
  { id: 14, title: 'Quantum and cryptography', desc: "What Shor breaks, what Grover doesn't, harvest now decrypt later, ML-KEM and ML-DSA" },
  { id: 15, title: 'Capstone', desc: 'Teleportation and Grover builds, a quantum-readiness note, the final test, your certificate' },
  // Optional phase: not needed for the certificate, no phase test
  { id: 16, title: 'Applications and frontiers', desc: 'What quantum computers are for, complexity, annealing, fault tolerance beyond the surface code, networks and sensing', elective: true },
];

function getLessonTitle(lessonPath) {
  try {
    const content = fs.readFileSync(lessonPath, 'utf8');
    const titleMatch = content.match(/^# (.+)$/m);
    if (!titleMatch) {
      console.error(`No title found in ${path.basename(lessonPath)}`);
      return null;
    }
    return titleMatch[1].trim();
  } catch (e) {
    console.error(`Failed to read ${path.basename(lessonPath)}:`, e.message);
    return null;
  }
}

const courseIndex = {
  phases: phases.map(phase => {
    const phaseIdStr = String(phase.id).padStart(2, '0');
    const pattern = path.join(lessonsDir, `p${phaseIdStr}-l*.md`);
    const allFiles = globSync(pattern).sort();
    // Filter to only pNN-lMM.md format (ignore backups like p13-l03-old.md)
    const lessonFiles = allFiles.filter(f => path.basename(f).match(/^p\d{2}-l\d{2}\.md$/));
    
    if (lessonFiles.length === 0) {
      console.error(`ERROR: Phase ${phase.id} has no lessons!`);
      process.exit(1);
    }
    
    const lessons = lessonFiles.map(filePath => {
      const basename = path.basename(filePath, '.md');
      const title = getLessonTitle(filePath);
      if (!title) {
        console.error(`ERROR: Failed to get title for ${basename}`);
        process.exit(1);
      }
      return { id: basename, title };
    });
    
    // Optional test-outs (the old self-checks) are not numbered lessons
    const testOut = lessons.find(l => TEST_OUT_IDS.includes(l.id));
    const numbered = lessons.filter(l => !TEST_OUT_IDS.includes(l.id));
    return {
      id: phase.id,
      title: phase.title,
      desc: phase.desc,
      ...(phase.elective ? { elective: true } : {}),
      lessonCount: numbered.length,
      firstLesson: numbered[0].id,
      ...(testOut ? { testOut: { id: testOut.id, href: `#/test-out/${phase.id}` } } : {}),
      lessons: numbered
    };
  })
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(courseIndex, null, 2));

const core = courseIndex.phases.filter(p => !p.elective);
const electives = courseIndex.phases.filter(p => p.elective);
console.log(`✓ Generated course-index.json with ${core.reduce((sum, p) => sum + p.lessonCount, 0)} lessons in ${core.length} phases, plus ${electives.reduce((sum, p) => sum + p.lessonCount, 0)} optional lessons`);
