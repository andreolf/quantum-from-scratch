import { store } from '../store.js';
import { firstLessonOf, countsTowardCourse } from '../course.js';

let heroBlochMounted = false;
let heroBlochCleanup = null;
let courseIndexCache = null;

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
  
  const heroBtn = document.querySelector('.hero-actions .btn-quiet');
  if (heroBtn) {
    updateCourseButton(heroBtn);
  }
  
  // Set up depth card buttons
  const currentDepth = store.getMode();
  document.querySelectorAll('.depth-card').forEach(card => {
    const depth = card.getAttribute('data-level');
    if (depth === currentDepth) {
      card.classList.add('selected');
    } else {
      card.classList.remove('selected');
    }
    
    if (card.dataset.bound) return; // renderHome runs on every visit to #/
    card.dataset.bound = '1';
    card.addEventListener('click', () => {
      store.setMode(depth);
      window.location.hash = '#/learn/p00-l01';
    });
  });
  
  // Mount hero Bloch sphere (once)
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas && !heroBlochMounted) {
    heroBlochMounted = true;
    import('../labs/bloch.js').then(m => {
      heroBlochCleanup = m.mountBlochHero(heroCanvas);
    });
  }
  
  const phaseGrid = document.getElementById('phase-grid');
  if (phaseGrid) {
    renderPhaseList(phaseGrid);
  }
}

async function loadCourseIndex() {
  if (courseIndexCache) return courseIndexCache;
  
  try {
    const response = await fetch('course-index.json');
    if (response.ok) {
      courseIndexCache = await response.json();
      return courseIndexCache;
    }
  } catch (e) {
    console.error('Failed to load course index:', e);
  }
  return null;
}

async function updateCourseButton(btn) {
  const index = await loadCourseIndex();
  if (index) {
    const totalLessons = index.phases.reduce((sum, p) => sum + p.lessonCount, 0);
    btn.textContent = `See all ${index.phases.length} phases (${totalLessons} lessons)`;
  }
}

async function renderPhaseList(container) {
  const index = await loadCourseIndex();
  
  if (!index) {
    container.innerHTML = `
      <p class="error-message">
        Failed to load course data. Please refresh the page to try again.
      </p>
    `;
    return;
  }
  
  const html = index.phases.map(p => {
    const lessonsCompleted = countCompletedInPhase(p.id);
    const pct = Math.round((lessonsCompleted / p.lessonCount) * 100);
    const phaseLink = `#/learn/${p.firstLesson || firstLessonOf(p.id)}`;
    // The last phase is the capstone: a full-width card that closes the grid
    const isCapstone = p.id === index.phases.length - 1;
    if (isCapstone) {
      return `
      <a href="${phaseLink}" class="phase-card phase-card-capstone" data-phase="${p.id}">
        <div class="capstone-main">
          <span class="capstone-kicker">Capstone</span>
          <h3>Phase ${p.id}: ${p.title}</h3>
          <p class="phase-desc">${p.desc}</p>
        </div>
        <div class="capstone-side">
          <div class="phase-meta">
            <span>${p.lessonCount} lessons</span>
            <span>${lessonsCompleted} completed</span>
          </div>
          <div class="phase-progress"><div style="width:${pct}%"></div></div>
          <span class="phase-cta">Start phase ${p.id}</span>
        </div>
      </a>
    `;
    }
    return `
      <a href="${phaseLink}" class="phase-card" data-phase="${p.id}">
        <h3>Phase ${p.id}: ${p.title}</h3>
        <p class="phase-desc">${p.desc}</p>
        <div class="phase-meta">
          <span>${p.lessonCount} lessons</span>
          <span>${lessonsCompleted} completed</span>
        </div>
        <div class="phase-progress"><div style="width:${pct}%"></div></div>
        <span class="phase-cta">Start phase ${p.id}</span>
      </a>
    `;
  }).join('');
  
  container.innerHTML = html;
}

function countCompletedInPhase(phaseId) {
  const completed = store.get('completedLessons') || {};
  const prefix = `p${String(phaseId).padStart(2, '0')}-`;
  return Object.keys(completed).filter(k => k.startsWith(prefix) && countsTowardCourse(k)).length;
}

export function cleanupHome() {
  if (heroBlochCleanup) {
    heroBlochCleanup();
    heroBlochCleanup = null;
    heroBlochMounted = false;
  }
}
