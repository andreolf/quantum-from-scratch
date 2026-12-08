export function renderRoadmap(container) {
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Roadmap</h1>
      <p class="lede">A suggested pace through the course, about 3–4 hours a week.</p>
      <div class="roadmap-steps">
        <div><strong>Week 0:</strong> Orientation (Phase 0)</div>
        <div><strong>Weeks 1–3:</strong> The maths you need (Phases 1–2)</div>
        <div><strong>Weeks 4–6:</strong> Qubits, gates, circuits (Phases 3–5)</div>
        <div><strong>Weeks 7–8:</strong> Entanglement and interference (Phases 6–7)</div>
        <div><strong>Weeks 9–11:</strong> The famous algorithms (Phases 8–9)</div>
      </div>
      <p>Phases 10–15 (Noise, Error Correction, Hardware, Software, Cryptography, Capstone) will be available in Release 2.</p>
    </div>
  `;
}
