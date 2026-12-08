#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.resolve(__dirname, '../../lessons');
const outputPath = path.resolve(__dirname, '../public/course-index.json');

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
];

function getLessonTitle(phaseId, lessonNum) {
  const phaseIdStr = String(phaseId).padStart(2, '0');
  const lessonNumStr = String(lessonNum).padStart(2, '0');
  const lessonId = `p${phaseIdStr}-l${lessonNumStr}`;
  const mdPath = path.join(lessonsDir, `${lessonId}.md`);
  
  try {
    const content = fs.readFileSync(mdPath, 'utf8');
    const titleMatch = content.match(/^# (.+)$/m);
    if (!titleMatch) {
      console.error(`No title found in ${lessonId}.md`);
      return null;
    }
    return { id: lessonId, title: titleMatch[1].trim() };
  } catch (e) {
    if (e.code !== 'ENOENT') {
      console.error(`Failed to read ${lessonId}.md:`, e.message);
    }
    return null;
  }
}

const courseIndex = {
  phases: phases.map(phase => {
    const lessons = [];
    let lessonNum = 1;
    
    while (true) {
      const lesson = getLessonTitle(phase.id, lessonNum);
      if (!lesson) break;
      lessons.push(lesson);
      lessonNum++;
    }
    
    return {
      id: phase.id,
      title: phase.title,
      desc: phase.desc,
      lessonCount: lessons.length,
      lessons
    };
  })
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(courseIndex, null, 2));

console.log(`✓ Generated course-index.json with ${courseIndex.phases.reduce((sum, p) => sum + p.lessonCount, 0)} lessons`);
