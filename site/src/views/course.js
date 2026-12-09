import { store } from '../store.js';
import { TOTAL_LESSONS } from '../course.js';

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

export async function renderCourse(container) {
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Course</h1>
      <p class="lede course-intro">All 16 phases and ${TOTAL_LESSONS} lessons. Tap a phase to expand its lesson list.</p>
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
    
    const html = courseIndex.phases.map(phase => {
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
          <h2 class="course-phase-heading">
            <button class="course-phase-header" aria-expanded="false" aria-controls="phase-${phase.id}-lessons" data-phase="${phase.id}">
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
          </h2>
          <div class="course-phase-lessons" id="phase-${phase.id}-lessons" hidden>
            ${phase.testOut ? `<p class="test-out-entry"><a class="test-out-link" href="${phase.testOut.href}">Already know this? Test out</a></p>` : ''}
            <ul class="course-lesson-list">
              ${lessonListHtml}
            </ul>
            <a href="#/test/p${phaseId}" class="btn btn-small" style="margin-top: 1rem;">Take phase ${phase.id} test</a>
          </div>
        </div>
      `;
    }).join('');
    
    courseList.innerHTML = html;
    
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
