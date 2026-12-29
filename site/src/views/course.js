import { store } from '../store.js';
import { TOTAL_LESSONS, STAGES } from '../course.js';
import { stageStatus, leftLabel, timeLabel } from '../stages.js';

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

export async function renderCourse(container) {
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Course</h1>
      <p class="lede course-intro">All 16 phases and ${TOTAL_LESSONS} lessons, in seven stages, plus an optional set of electives. Each stage gives its own certificate, the first after about 45 minutes. Tap a phase to expand its lesson list. New words are explained in the <a href="#/glossary">glossary</a>.</p>
      <nav class="stage-path" id="stage-path" aria-label="Stages of the course"></nav>
      <div id="course-list"><p class="course-loading" aria-live="polite" aria-atomic="true">Loading course data...</p></div>
    </div>
  `;
  
  const courseList = container.querySelector('#course-list');
  
  try {
    const response = await fetch('course-index.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const courseIndex = await response.json();
    const completedLessons = store.get('completedLessons') || {};
    
    const skippedPhases = store.get('skippedPhases') || {};
    
    const phaseHtml = (phase) => {
      const completedCount = phase.lessons.filter(l => completedLessons[l.id]).length;
      const phaseId = String(phase.id).padStart(2, '0');
      const isSkipped = skippedPhases[phase.id];
      
      const lessonListHtml = phase.lessons.map(lesson => {
        const isCompleted = completedLessons[lesson.id];
        return `
          <li class="course-lesson ${isCompleted ? 'completed' : ''}">
            ${isCompleted ? '<span class="course-lesson-check" role="img" aria-label="completed">✓</span>' : ''}
            <a href="#/learn/${escapeHtml(lesson.id)}">${escapeHtml(lesson.title)}</a>
          </li>
        `;
      }).join('');
      
      return `
        <div class="course-phase">
          <h3 class="course-phase-heading">
            <button class="course-phase-header" aria-expanded="false" aria-controls="phase-${phase.id}-lessons" data-phase="${phase.id}">
              ${phase.elective ? '<span class="elective-kicker">Optional</span>' : ''}
              <span class="course-phase-title">Phase ${phase.id}: ${escapeHtml(phase.title)}</span>
              <p class="course-phase-desc">${escapeHtml(phase.desc)}</p>
              <div class="course-phase-meta">
                <span>${phase.lessonCount} lessons</span>
                ${isSkipped ? `<span class="phase-skipped">Skipped (test-out passed)</span>` : completedCount > 0 ? `<span>${completedCount} of ${phase.lessonCount} completed</span>` : ''}
              </div>
              <span class="course-phase-hint" aria-hidden="true">
                <span class="toggle-text">Show lessons</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M4 6l4 4 4-4z"/>
                </svg>
              </span>
            </button>
          </h3>
          <div class="course-phase-lessons" id="phase-${phase.id}-lessons" hidden>
            ${phase.testOut ? `<p class="test-out-entry"><a class="test-out-link" href="${phase.testOut.href}">Already know this? Test out</a></p>` : ''}
            <ul class="course-lesson-list">
              ${lessonListHtml}
            </ul>
            ${phase.elective ? '' : `<a href="#/test/p${phaseId}" class="btn btn-small" style="margin-top: 1rem;">Take phase ${phase.id} test</a>`}
          </div>
        </div>
      `;
    };

    // Group the phases into stages and show the path through them
    const byId = new Map(courseIndex.phases.map(p => [p.id, p]));
    const stages = STAGES.map(stage => {
      const phases = stage.phases.map(id => byId.get(id)).filter(Boolean);
      const total = phases.reduce((sum, p) => sum + p.lessonCount, 0);
      const done = phases.reduce((sum, p) => sum + p.lessons.filter(l => completedLessons[l.id]).length, 0);
      return { ...stage, phases, total, done };
    }).filter(s => s.phases.length);

    const label = (s) => s.optional ? 'Optional' : `Stage ${s.id}`;
    // What the stage's certificate costs, or the link to it once earned
    const stageCertLine = (s) => {
      if (s.optional) return '';
      const st = stageStatus({ id: s.id, phases: s.phases.map(p => p.id) });
      if (st.complete) return `<p class="stage-cert-line earned"><a class="btn btn-primary btn-small" href="#/certificate/stage/${s.id}">Get your stage ${s.id} certificate</a></p>`;
      return `<p class="stage-cert-line" data-testid="stage-cert-line">Certificate: ${st.started ? `${leftLabel(st)} to go, ${timeLabel(st.minutesLeft)}` : `${timeLabel(st.minutes)}`}</p>`;
    };
    container.querySelector('#stage-path').innerHTML = `<ol class="stage-path-list">${stages.map(s => `
      <li class="stage-step${s.total && s.done === s.total ? ' done' : ''}${s.optional ? ' optional' : ''}">
        <a href="#/course" data-stage="${s.id}">
          <span class="stage-step-num">${label(s)}</span>
          <span class="stage-step-title">${escapeHtml(s.title)}</span>
          <span class="stage-step-meta">${s.done} of ${s.total} lessons</span>
          <span class="stage-step-bar" aria-hidden="true"><span style="width:${s.total ? Math.round((s.done / s.total) * 100) : 0}%"></span></span>
        </a>
      </li>`).join('')}</ol>`;

    const html = stages.map(s => `
      <section class="course-stage" id="course-stage-${s.id}" aria-labelledby="course-stage-${s.id}-title">
        <div class="stage-head">
          <span class="stage-kicker">${label(s)}</span>
          <h2 class="stage-title" id="course-stage-${s.id}-title" tabindex="-1">${escapeHtml(s.title)}</h2>
          <p class="stage-promise">${escapeHtml(s.promise)}</p>
          ${stageCertLine(s)}
        </div>
        ${s.phases.map(phaseHtml).join('')}
      </section>
    `).join('');
    
    courseList.innerHTML = html;

    // The path links scroll to a stage without changing the route
    container.querySelectorAll('#stage-path a[data-stage]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const title = container.querySelector(`#course-stage-${a.dataset.stage}-title`);
        if (!title) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        title.closest('.course-stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        title.focus({ preventScroll: true });
      });
    });
    
    // Restore expanded phases from sessionStorage BEFORE scroll restoration
    const expandedPhases = JSON.parse(sessionStorage.getItem('course-expanded-phases') || '[]');
    if (expandedPhases.length > 0) {
      expandedPhases.forEach(phaseId => {
        const btn = container.querySelector(`.course-phase-header[data-phase="${phaseId}"]`);
        if (btn) {
          const targetId = btn.getAttribute('aria-controls');
          const target = container.querySelector(`#${targetId}`);
          const toggleText = btn.querySelector('.toggle-text');
          btn.setAttribute('aria-expanded', 'true');
          target.hidden = false;
          toggleText.textContent = 'Hide lessons';
        }
      });
      // Wait a tick for height to stabilize before returning
      await new Promise(resolve => requestAnimationFrame(resolve));
    }
    
    container.querySelectorAll('.course-phase-header').forEach(btn => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const targetId = btn.getAttribute('aria-controls');
        const target = container.querySelector(`#${targetId}`);
        const toggleText = btn.querySelector('.toggle-text');
        const phaseId = btn.getAttribute('data-phase');
        
        if (expanded) {
          btn.setAttribute('aria-expanded', 'false');
          target.hidden = true;
          toggleText.textContent = 'Show lessons';
          // Remove from expanded list
          const expandedPhases = JSON.parse(sessionStorage.getItem('course-expanded-phases') || '[]');
          const filtered = expandedPhases.filter(id => id !== phaseId);
          sessionStorage.setItem('course-expanded-phases', JSON.stringify(filtered));
        } else {
          btn.setAttribute('aria-expanded', 'true');
          target.hidden = false;
          toggleText.textContent = 'Hide lessons';
          // Add to expanded list
          const expandedPhases = JSON.parse(sessionStorage.getItem('course-expanded-phases') || '[]');
          if (!expandedPhases.includes(phaseId)) {
            expandedPhases.push(phaseId);
            sessionStorage.setItem('course-expanded-phases', JSON.stringify(expandedPhases));
          }
        }
      });
      
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  } catch (error) {
    console.error('Failed to load course index:', error);
    courseList.innerHTML = `
      <p class="error-message">
        Failed to load course data. Please refresh the page to try again.
      </p>
    `;
  }
}
