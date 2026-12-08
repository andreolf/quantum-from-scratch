import { store } from '../store.js';

let heroBlochMounted = false;

export function renderHome() {
  const stats = document.getElementById('stats');
  if (stats) {
    const { completed, total } = store.getProgress();
    const pts = store.get('totalPoints') || 0;
    stats.innerHTML = `
      <div><dt>Lessons completed</dt><dd>${completed} of ${total}</dd></div>
      <div><dt>Points earned</dt><dd>${pts}</dd></div>
      <div><dt>Current streak</dt><dd>${store.get('streak') || 0} days</dd></div>
    `;
  }
  
  // Mount hero Bloch sphere (once)
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas && !heroBlochMounted) {
    heroBlochMounted = true;
    import('../labs/bloch.js').then(m => {
      m.mountBlochHero(heroCanvas);
    });
  }
  
  const phaseGrid = document.getElementById('phase-grid');
  if (phaseGrid) {
    renderPhaseList(phaseGrid);
  }
}

function renderPhaseList(container) {
  const phases = [
    { id: 0, title: 'Orientation', lessons: 7, desc: 'What quantum computers are, how the course works, the roadmap' },
    { id: 1, title: 'Complex numbers', lessons: 11, desc: "Polar form, Euler's formula, phases and the unit circle" },
    { id: 2, title: 'Linear algebra', lessons: 15, desc: 'Vectors, matrices, unitaries, Hermitians, tensor products, bra-ket' },
    { id: 3, title: 'One qubit', lessons: 14, desc: 'Amplitudes, superposition, measurement, the Bloch sphere' },
    { id: 4, title: 'Single-qubit gates', lessons: 12, desc: 'X, Z, Y, Hadamard, S, T, rotations' },
    { id: 5, title: 'Many qubits and circuits', lessons: 12, desc: 'CNOT, controlled gates, universal sets, circuit depth' },
    { id: 6, title: 'Entanglement', lessons: 13, desc: 'Bell states, no-cloning, the CHSH game, teleportation, QKD' },
    { id: 7, title: 'Interference and first algorithms', lessons: 10, desc: 'Oracles, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani, Simon' },
    { id: 8, title: "Grover's search", lessons: 11, desc: 'Unstructured search, inversion about the mean, √N speedup' },
    { id: 9, title: 'QFT, phase estimation and Shor', lessons: 15, desc: 'The quantum Fourier transform, factoring, discrete logs' },
  ];
  
  const html = phases.map(p => {
    const lessonsCompleted = countCompletedInPhase(p.id);
    const pct = Math.round((lessonsCompleted / p.lessons) * 100);
    return `
      <div class="phase-card" data-phase="${p.id}">
        <h3>Phase ${p.id}: ${p.title}</h3>
        <p class="phase-desc">${p.desc}</p>
        <div class="phase-meta">
          <span>${p.lessons} lessons</span>
          <span>${lessonsCompleted} completed</span>
        </div>
        <div class="phase-progress"><div style="width:${pct}%"></div></div>
        <a href="#/learn/p${String(p.id).padStart(2, '0')}-l01" class="btn btn-small">Start phase ${p.id}</a>
      </div>
    `;
  }).join('');
  
  container.innerHTML = html;
}

function countCompletedInPhase(phaseId) {
  const completed = store.get('completedLessons') || {};
  const prefix = `p${String(phaseId).padStart(2, '0')}-`;
  return Object.keys(completed).filter(k => k.startsWith(prefix)).length;
}
