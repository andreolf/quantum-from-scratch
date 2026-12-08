import { store } from '../store.js';
import { marked } from 'marked';
import katex from 'katex';
import { renderQuiz } from '../quiz.js';
import { mountPhasorLab } from '../labs/phasor.js';
import { mountBlochLab } from '../labs/bloch.js';
import { mountCircuitBuilder } from '../labs/circuit.js';
import { mountMachZehnderLab } from '../labs/mach-zehnder.js';
import { mountCHSHLab } from '../labs/chsh-game.js';
import { mountTeleportationLab } from '../labs/teleportation.js';
import { mountGroverLab } from '../labs/grover.js';
import { mountQFTClockLab } from '../labs/qft-clock.js';

// Lab registry: maps div IDs to mount functions
// Add new labs here for automatic mounting (parallel PRs merge cleanly)
const LAB_REGISTRY = {
  'phasor-playground-lab': mountPhasorLab,
  'bloch-sphere-lab': mountBlochLab,
  'circuit-builder-lab': mountCircuitBuilder,
  'mach-zehnder-lab': mountMachZehnderLab,
  'chsh-game-lab': mountCHSHLab,
  'teleportation-lab': mountTeleportationLab,
  'grover-lab': mountGroverLab,
  'qft-clock-lab': mountQFTClockLab,
  // Add future labs here as needed
};

marked.use({
  renderer: {
    code(code, lang) {
      if (lang === 'math') {
        return katex.renderToString(code, { displayMode: true, throwOnError: false });
      }
      return `<pre><code>${code}</code></pre>`;
    }
  }
});

export async function renderLesson(lessonId, container) {
  try {
    const lesson = await fetchLesson(lessonId);
    if (!lesson) {
      container.innerHTML = '<div class="wrap"><h1>Lesson not found</h1></div>';
      return;
    }
    
    const depthLevel = store.getDepthLevel();
    const content = lesson[depthLevel] || lesson.standard;
    
    const html = `
      <article class="lesson">
        <div class="lesson-head">
          <div class="wrap">
            <h1>${lesson.title}</h1>
            <div class="depth-switcher">
              <button class="${depthLevel === 'like5' ? 'active' : ''}" data-depth="like5">Like I'm 5</button>
              <button class="${depthLevel === 'standard' ? 'active' : ''}" data-depth="standard">Standard</button>
              <button class="${depthLevel === 'deeper' ? 'active' : ''}" data-depth="deeper">Go deeper</button>
            </div>
          </div>
        </div>
        <div class="lesson-body wrap">
          ${marked.parse(content)}
        </div>
        <div class="lesson-quiz-container wrap"></div>
        <div class="lesson-nav wrap">
          ${lesson.prev ? `<a href="#/learn/${lesson.prev}" class="btn btn-quiet">← Previous</a>` : '<span></span>'}
          ${lesson.next ? `<a href="#/learn/${lesson.next}" class="btn btn-primary">Next →</a>` : '<span></span>'}
        </div>
      </article>
    `;
    
    container.innerHTML = html;
    
    // Make external links open in new tab with rel="noopener"
    container.querySelectorAll('.lesson-body a').forEach(link => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('/')) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener');
      }
    });
    
    // Mount labs if present (data-driven from LAB_REGISTRY)
    Object.entries(LAB_REGISTRY).forEach(([divId, mountFn]) => {
      const labDiv = container.querySelector(`#${divId}`);
      if (labDiv) {
        try {
          mountFn(labDiv);
        } catch (err) {
          console.error(`Failed to mount lab ${divId}:`, err);
          labDiv.innerHTML = `<div class="lab-error">Lab failed to load. Please refresh the page.</div>`;
        }
      }
    });
    
    // Render quiz if present
    if (lesson.quiz && lesson.quiz.length > 0) {
      const quizContainer = container.querySelector('.lesson-quiz-container');
      renderQuiz(quizContainer, lesson.quiz, lessonId);
    }
    
    container.querySelectorAll('[data-depth]').forEach(btn => {
      btn.addEventListener('click', () => {
        const newDepth = btn.getAttribute('data-depth');
        store.setDepthLevel(newDepth);
        renderLesson(lessonId, container);
      });
    });
    
    renderMath(container);
  } catch (e) {
    console.error('Error rendering lesson:', e);
    container.innerHTML = '<div class="wrap"><h1>Error loading lesson</h1></div>';
  }
}

async function fetchLesson(lessonId) {
  try {
    const response = await fetch(`/src/generated/lessons/${lessonId}.json`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function renderMath(container) {
  container.querySelectorAll('.math').forEach(el => {
    const tex = el.textContent;
    const display = el.classList.contains('display');
    el.innerHTML = katex.renderToString(tex, { displayMode: display, throwOnError: false });
  });
}
