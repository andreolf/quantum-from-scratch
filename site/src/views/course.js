import { store } from '../store.js';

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

export async function renderCourse(container) {
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Course</h1>
      <p class="lede">All 10 phases and 120 lessons. Tap a phase to expand its lesson list.</p>
      <div id="course-list">Loading...</div>
    </div>
  `;
  
  const courseList = container.querySelector('#course-list');
  
  // Load all lesson titles
  const lessonData = await loadAllLessonTitles();
  
  const completedLessons = store.get('completedLessons') || {};
  
  const html = phases.map(phase => {
    const phaseId = String(phase.id).padStart(2, '0');
    const lessons = lessonData.filter(l => l.id.startsWith(`p${phaseId}-`));
    const completedCount = lessons.filter(l => completedLessons[l.id]).length;
    
    const lessonListHtml = lessons.map(lesson => {
      const isCompleted = completedLessons[lesson.id];
      return `
        <li class="course-lesson ${isCompleted ? 'completed' : ''}">
          <a href="#/learn/${lesson.id}">${lesson.title}</a>
        </li>
      `;
    }).join('');
    
    return `
      <div class="course-phase">
        <div class="course-phase-header" data-phase="${phase.id}">
          <h2>Phase ${phase.id}: ${phase.title}</h2>
          <p class="course-phase-desc">${phase.desc}</p>
          <div class="course-phase-meta">
            <span>${phase.lessons} lessons</span>
            ${completedCount > 0 ? `<span>${completedCount} of ${phase.lessons} completed</span>` : ''}
          </div>
          <button class="course-phase-toggle" aria-expanded="false" aria-controls="phase-${phase.id}-lessons">
            <span class="toggle-text">Show lessons</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M4 6l4 4 4-4z"/>
            </svg>
          </button>
        </div>
        <div class="course-phase-lessons" id="phase-${phase.id}-lessons" hidden>
          <ul class="course-lesson-list">
            ${lessonListHtml}
          </ul>
          <a href="#/test/p${phaseId}" class="btn btn-small" style="margin-top: 1rem;">Take phase ${phase.id} test</a>
        </div>
      </div>
    `;
  }).join('');
  
  courseList.innerHTML = html;
  
  // Add toggle listeners
  container.querySelectorAll('.course-phase-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const targetId = btn.getAttribute('aria-controls');
      const target = container.querySelector(`#${targetId}`);
      const toggleText = btn.querySelector('.toggle-text');
      
      if (expanded) {
        btn.setAttribute('aria-expanded', 'false');
        target.hidden = true;
        toggleText.textContent = 'Show lessons';
      } else {
        btn.setAttribute('aria-expanded', 'true');
        target.hidden = false;
        toggleText.textContent = 'Hide lessons';
      }
    });
  });
}

async function loadAllLessonTitles() {
  const lessons = [];
  
  for (const phase of phases) {
    const phaseId = String(phase.id).padStart(2, '0');
    for (let i = 1; i <= phase.lessons; i++) {
      const lessonNum = String(i).padStart(2, '0');
      const lessonId = `p${phaseId}-l${lessonNum}`;
      
      try {
        const response = await fetch(`lessons/${lessonId}.json`);
        if (response.ok) {
          const data = await response.json();
          lessons.push({ id: lessonId, title: data.title });
        } else {
          lessons.push({ id: lessonId, title: `Lesson ${lessonId}` });
        }
      } catch (e) {
        lessons.push({ id: lessonId, title: `Lesson ${lessonId}` });
      }
    }
  }
  
  return lessons;
}
