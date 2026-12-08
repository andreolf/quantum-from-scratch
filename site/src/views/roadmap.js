export function renderRoadmap(container) {
  container.innerHTML = `
    <div class="wrap page-wrap roadmap-page">
      <h1>Roadmap</h1>
      <p class="lede">A suggested pace through the course, about 3–4 hours a week.</p>
      
      <div class="roadmap-diagram">
        <div class="roadmap-step">
          <div class="roadmap-week">Week 0</div>
          <div class="roadmap-phase">
            <h3>Phase 0: Orientation</h3>
            <p>7 lessons</p>
            <p class="roadmap-desc">What quantum computers are, how this course works, the roadmap</p>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 1–3</div>
          <div class="roadmap-phase">
            <h3>Phases 1–2: The Maths You Need</h3>
            <p>26 lessons (11 + 15)</p>
            <p class="roadmap-desc">Complex numbers, linear algebra — with self-check tests to skip if you know it</p>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 4–6</div>
          <div class="roadmap-phase">
            <h3>Phases 3–5: Qubits, Gates, Circuits</h3>
            <p>38 lessons (14 + 12 + 12)</p>
            <p class="roadmap-desc">Superposition, measurement, the Bloch sphere, single and multi-qubit gates</p>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 7–8</div>
          <div class="roadmap-phase">
            <h3>Phases 6–7: Entanglement and Interference</h3>
            <p>23 lessons (13 + 10)</p>
            <p class="roadmap-desc">Bell states, no-cloning, teleportation, oracles, Deutsch-Jozsa</p>
          </div>
        </div>
        
        <div class="roadmap-step">
          <div class="roadmap-week">Weeks 9–11</div>
          <div class="roadmap-phase">
            <h3>Phases 8–9: The Famous Algorithms</h3>
            <p>26 lessons (11 + 15)</p>
            <p class="roadmap-desc">Grover's search, the quantum Fourier transform, Shor's algorithm</p>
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
