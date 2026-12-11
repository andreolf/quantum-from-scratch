// Every hand-drawn diagram on one page, each linked to its lesson.
import { DIAGRAMS, diagramFigure } from '../diagrams.js';

const PHASE_NAMES = {
  6: 'Entanglement', 7: 'Interference and first algorithms', 8: 'Grover\'s search', 9: 'QFT, phase estimation and Shor',
  10: 'Noise and decoherence', 11: 'Error correction', 12: 'Hardware', 13: 'The quantum software stack',
  14: 'Quantum and cryptography', 15: 'Capstone',
};

export function renderDiagrams(container) {
  const byPhase = new Map();
  for (const d of DIAGRAMS) {
    const phase = Number(d.lessons[0].slice(1, 3));
    if (!byPhase.has(phase)) byPhase.set(phase, []);
    byPhase.get(phase).push(d);
  }
  const lessonLinks = (d) => ` <span class="diagram-lessons">${d.lessons.map((id) => `<a href="#/learn/${id}">Lesson ${id.slice(1, 3).replace(/^0/, '')}.${id.slice(5).replace(/^0/, '')}</a>`).join(' ')}</span>`;
  container.innerHTML = `
    <div class="wrap page-wrap diagrams-page">
      <h1>Diagrams</h1>
      <p class="lede course-intro">${DIAGRAMS.length} hand-drawn pictures from the course, with real numbers and their sources. Tap one to open it full size, or follow the link to the lesson it comes from.</p>
      ${[...byPhase.entries()].sort((a, b) => a[0] - b[0]).map(([phase, list]) => `
        <section class="diagram-group" aria-labelledby="diagrams-p${phase}">
          <h2 id="diagrams-p${phase}">Phase ${phase}: ${PHASE_NAMES[phase] || ''}</h2>
          <div class="diagram-grid" data-testid="diagram-grid">
            ${list.map((d) => diagramFigure(d, lessonLinks(d))).join('')}
          </div>
        </section>`).join('')}
    </div>
  `;
}
