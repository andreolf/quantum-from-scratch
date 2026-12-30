import { store } from '../store.js';
import { firstLessonOf, isTestOut, STAGES } from '../course.js';
import { mountHeroQubie, mythStripHtml, modeIcon } from '../fun.js';
import { logEvent } from '../events.js';
import { stageStatus, leftLabel, timeLabel } from '../stages.js';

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
    card.insertAdjacentHTML('afterbegin', `<span class="depth-face">${modeIcon(depth)}</span>`);
    card.addEventListener('click', () => {
      store.setMode(depth);
      store.set('hasSeenOnboarding', true); // they have just chosen, so the lesson need not explain modes
      logEvent('Mode chosen', { mode: depth, where: 'home' });
      window.location.hash = '#/learn/p00-l01';
    });
  });
  
  // The fun bits: Qubie in the hero and the three drawn myths
  mountHeroQubie(document.getElementById('hero-qubie'));
  const myths = document.getElementById('myth-strip');
  if (myths && !myths.childElementCount) myths.innerHTML = mythStripHtml();

  const cast = document.getElementById('cast-teaser');
  if (cast && !cast.childElementCount) {
    import('./cast.js').then(m => { cast.innerHTML = m.castTeaserHtml(); });
  }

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
    const core = index.phases.filter(p => !p.elective);
    const totalLessons = core.reduce((sum, p) => sum + p.lessonCount, 0);
    btn.textContent = `See all ${core.length} phases (${totalLessons} lessons)`;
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
  
  const phaseCard = (p) => {
    const lessonsCompleted = countCompletedInPhase(p.id);
    const pct = Math.round((lessonsCompleted / p.lessonCount) * 100);
    const phaseLink = `#/learn/${p.firstLesson || firstLessonOf(p.id)}`;
    // The last phase is the capstone: a full-width card that closes the grid
    const isCapstone = p.id === 15;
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
      <a href="${phaseLink}" class="phase-card${p.elective ? ' phase-card-elective' : ''}" data-phase="${p.id}">
        ${p.elective ? '<span class="elective-kicker">Optional</span>' : ''}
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
  };

  // Phases are grouped into stages; each stage opens with its number, name
  // and the one thing you can do when you finish it.
  const byId = new Map(index.phases.map(p => [p.id, p]));
  const html = STAGES.map(stage => {
    const phases = stage.phases.map(id => byId.get(id)).filter(Boolean);
    if (!phases.length) return '';
    return `
      <div class="stage-head" id="stage-${stage.id}">
        <span class="stage-kicker">${stage.optional ? 'Optional' : `Stage ${stage.id}`}</span>
        <h3 class="stage-title">${stage.title}</h3>
        <p class="stage-promise">${stage.promise}</p>
        ${stageCertLine(stage)}
      </div>
      ${phases.map(phaseCard).join('')}
    `;
  }).join('');
  
  container.innerHTML = html;
}

function stageCertLine(stage) {
  if (stage.optional) return '';
  const st = stageStatus(stage);
  if (st.complete) return `<p class="stage-cert-line earned"><a class="btn btn-primary btn-small" href="#/certificate/stage/${stage.id}">Get your stage ${stage.id} certificate</a></p>`;
  return `<p class="stage-cert-line">Certificate: ${st.started ? `${leftLabel(st)} to go, ${timeLabel(st.minutesLeft)}` : timeLabel(st.minutes)}</p>`;
}

function countCompletedInPhase(phaseId) {
  const completed = store.get('completedLessons') || {};
  const prefix = `p${String(phaseId).padStart(2, '0')}-`;
  return Object.keys(completed).filter(k => k.startsWith(prefix) && /^p\d\d-l\d\d$/.test(k) && !isTestOut(k)).length;
}

export function cleanupHome() {
  if (heroBlochCleanup) {
    heroBlochCleanup();
    heroBlochCleanup = null;
    heroBlochMounted = false;
  }
}
