import { store } from '../store.js';

function findNextIncompleteLesson() {
  const completedLessons = store.get('completedLessons') || {};
  // Check all lessons from p00-l01 to p09-l15
  for (let phase = 0; phase <= 9; phase++) {
    const lessonCounts = [7, 11, 15, 14, 12, 12, 13, 10, 11, 15];
    for (let lesson = 1; lesson <= lessonCounts[phase]; lesson++) {
      const lessonId = `p${phase.toString().padStart(2, '0')}-l${lesson.toString().padStart(2, '0')}`;
      if (!completedLessons[lessonId]) {
        return lessonId;
      }
    }
  }
  return 'p00-l01'; // Fallback
}

export function renderRoadmap(container) {
  const progress = store.getProgress();
  const startLesson = findNextIncompleteLesson();
  const ctaText = progress.completed === 0 ? 'Start Phase 0' : 'Continue Learning';
  const skippedPhases = store.get('skippedPhases') || {};
  
  container.innerHTML = `
    <div class="wrap page-wrap roadmap-page">
      <h1>Roadmap</h1>
      <p class="lede">A suggested pace through the course, about 3–4 hours a week.</p>
      
      <div style="margin: 2rem 0; display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap;">
        <a href="#/learn/${startLesson}" class="btn btn-primary">${ctaText}</a>
        <a href="#/course" class="btn btn-quiet">View All Lessons</a>
      </div>
      
      <div class="roadmap-diagram">
        <div class="roadmap-step">
          <div class="roadmap-week">Week 0</div>
          <div class="roadmap-phase">
            <h3>Phase 0: Orientation</h3>
            <p>7 lessons</p>
            <p class="roadmap-desc">What quantum computers are, how this course works, the roadmap</p>
            <a href="#/learn/p00-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 0</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 1–2</div>
          <div class="roadmap-phase ${skippedPhases[1] ? 'phase-skipped' : ''}">
            <h3>Phase 1: Complex Numbers</h3>
            ${skippedPhases[1] ? '<p class="skip-badge">Skipped (self-check passed)</p>' : ''}
            <p>11 lessons</p>
            <p class="roadmap-desc">Polar form, Euler's formula, phases and the unit circle</p>
            <a href="#/learn/p01-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 1</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 3</div>
          <div class="roadmap-phase ${skippedPhases[2] ? 'phase-skipped' : ''}">
            <h3>Phase 2: Linear Algebra</h3>
            ${skippedPhases[2] ? '<p class="skip-badge">Skipped (self-check passed)</p>' : ''}
            <p>15 lessons</p>
            <p class="roadmap-desc">Vectors, matrices, unitaries, Hermitians, tensor products, bra-ket</p>
            <a href="#/learn/p02-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 2</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 4</div>
          <div class="roadmap-phase">
            <h3>Phase 3: One Qubit</h3>
            <p>14 lessons</p>
            <p class="roadmap-desc">Amplitudes, superposition, measurement, the Bloch sphere</p>
            <a href="#/learn/p03-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 3</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 5</div>
          <div class="roadmap-phase">
            <h3>Phase 4: Single-Qubit Gates</h3>
            <p>12 lessons</p>
            <p class="roadmap-desc">X, Z, Y, Hadamard, S, T, rotations</p>
            <a href="#/learn/p04-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 4</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 6</div>
          <div class="roadmap-phase">
            <h3>Phase 5: Many Qubits and Circuits</h3>
            <p>12 lessons</p>
            <p class="roadmap-desc">CNOT, controlled gates, universal sets, circuit depth</p>
            <a href="#/learn/p05-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 5</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 7</div>
          <div class="roadmap-phase">
            <h3>Phase 6: Entanglement</h3>
            <p>13 lessons</p>
            <p class="roadmap-desc">Bell states, no-cloning, the CHSH game, teleportation, QKD</p>
            <a href="#/learn/p06-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 6</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 8</div>
          <div class="roadmap-phase">
            <h3>Phase 7: Interference and First Algorithms</h3>
            <p>10 lessons</p>
            <p class="roadmap-desc">Oracles, phase kickback, Deutsch-Jozsa, Bernstein-Vazirani, Simon</p>
            <a href="#/learn/p07-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 7</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 9–10</div>
          <div class="roadmap-phase">
            <h3>Phase 8: Grover's Search</h3>
            <p>11 lessons</p>
            <p class="roadmap-desc">Unstructured search, inversion about the mean, √N speedup</p>
            <a href="#/learn/p08-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 8</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 11</div>
          <div class="roadmap-phase">
            <h3>Phase 9: QFT, Phase Estimation and Shor</h3>
            <p>15 lessons</p>
            <p class="roadmap-desc">The quantum Fourier transform, factoring, discrete logs</p>
            <a href="#/learn/p09-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 9</a>
          </div>
        </div>
        
        <div class="roadmap-milestone">
          <strong>🎓 Certificate Unlocked</strong>
          <p>Complete all 120 lessons and pass all 10 phase tests</p>
        </div>
      </div>
      
      <div class="roadmap-release2">
        <h2>Release 2 (Coming Later)</h2>
        <p>Phases 10–15 will cover:</p>
        <ul>
          <li><strong>Phase 10:</strong> Noise and decoherence (10 lessons)</li>
          <li><strong>Phase 11:</strong> Quantum error correction (12 lessons)</li>
          <li><strong>Phase 12:</strong> Hardware (14 lessons)</li>
          <li><strong>Phase 13:</strong> Quantum software (15 lessons)</li>
          <li><strong>Phase 14:</strong> Quantum and cryptography (18 lessons)</li>
          <li><strong>Phase 15:</strong> Capstone (6 lessons)</li>
        </ul>
      </div>
    </div>
  `;
}
