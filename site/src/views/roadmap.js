import { store } from '../store.js';
import { allLessonIds, PHASE_LESSON_COUNTS, TOTAL_LESSONS } from '../course.js';

function findNextIncompleteLesson() {
  const completedLessons = store.get('completedLessons') || {};
  // Check every numbered lesson in the course, Phase 0 through the Phase 15 capstone
  for (const lessonId of allLessonIds()) {
    if (!completedLessons[lessonId]) return lessonId;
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
      
      <div style="margin: 2rem 0; display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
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
            ${skippedPhases[1] ? '<p class="skip-badge">Skipped (test-out passed)</p>' : ''}
            <p>${PHASE_LESSON_COUNTS[1]} lessons</p>
            <p class="roadmap-desc">Polar form, Euler's formula, phases and the unit circle</p>
            <div class="phase-actions">
              <a href="#/learn/p01-l02" class="btn btn-small">Start Phase 1</a>
              <a href="#/test-out/1" class="test-out-link">Already know this? Test out</a>
            </div>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Week 3</div>
          <div class="roadmap-phase ${skippedPhases[2] ? 'phase-skipped' : ''}">
            <h3>Phase 2: Linear Algebra</h3>
            ${skippedPhases[2] ? '<p class="skip-badge">Skipped (test-out passed)</p>' : ''}
            <p>${PHASE_LESSON_COUNTS[2]} lessons</p>
            <p class="roadmap-desc">Vectors, matrices, unitaries, Hermitians, tensor products, bra-ket</p>
            <div class="phase-actions">
              <a href="#/learn/p02-l02" class="btn btn-small">Start Phase 2</a>
              <a href="#/test-out/2" class="test-out-link">Already know this? Test out</a>
            </div>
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
          <div class="roadmap-week">Weeks 9–10</div>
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
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 12–13</div>
          <div class="roadmap-phase">
            <h3>Phase 10: Noise and Decoherence</h3>
            <p>10 lessons</p>
            <p class="roadmap-desc">T₁ and T₂, density matrices, noise channels, gate and readout errors, error mitigation</p>
            <a href="#/learn/p10-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 10</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 14–15</div>
          <div class="roadmap-phase">
            <h3>Phase 11: Quantum Error Correction</h3>
            <p>12 lessons</p>
            <p class="roadmap-desc">Repetition codes, stabilisers, the surface code, thresholds, decoding</p>
            <a href="#/learn/p11-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 11</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 16–17</div>
          <div class="roadmap-phase">
            <h3>Phase 12: Hardware</h3>
            <p>14 lessons</p>
            <p class="roadmap-desc">Transmons, dilution fridges, trapped ions, photonics, neutral atoms, reading hardware roadmaps</p>
            <a href="#/learn/p12-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 12</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 18–19</div>
          <div class="roadmap-phase">
            <h3>Phase 13: Quantum Software</h3>
            <p>15 lessons</p>
            <p class="roadmap-desc">Qiskit, Cirq, PennyLane, Q#, CUDA-Q, transpilation, VQE and QAOA, real hardware runs</p>
            <a href="#/learn/p13-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 13</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 20–22</div>
          <div class="roadmap-phase">
            <h3>Phase 14: Quantum and Cryptography</h3>
            <p>18 lessons</p>
            <p class="roadmap-desc">RSA and ECC under Shor, Grover and keys, post-quantum cryptography, migration</p>
            <a href="#/learn/p14-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 14</a>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 23–24</div>
          <div class="roadmap-phase">
            <h3>Phase 15: Capstone</h3>
            <p>6 lessons</p>
            <p class="roadmap-desc">Teleportation and Grover builds, a quantum-readiness note, your certificate</p>
            <a href="#/learn/p15-l01" class="btn btn-small" style="margin-top: 0.5rem;">Start Phase 15</a>
          </div>
        </div>
        
        <div class="roadmap-milestone">
          <strong>🎓 Certificate Unlocked</strong>
          <p>Complete all ${TOTAL_LESSONS} lessons and pass all 16 phase tests</p>
        </div>
      </div>
    </div>
  `;
}
