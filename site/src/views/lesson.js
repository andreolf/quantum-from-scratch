import { store } from '../store.js';
import { scrollBehavior } from '../main.js';
import { marked } from 'marked';
import katex from 'katex';
import { renderQuiz } from '../quiz.js';

// Lab registry: maps div IDs to dynamic import paths (code-split for performance)
// Add new labs here for automatic mounting (parallel PRs merge cleanly)
const LAB_REGISTRY = {
  'phasor-playground-lab': () => import('../labs/phasor.js').then(m => m.mountPhasorLab),
  'bloch-sphere-lab': () => import('../labs/bloch.js').then(m => m.mountBlochLab),
  'circuit-builder-lab': () => import('../labs/circuit.js').then(m => m.mountCircuitBuilder),
  'mach-zehnder-lab': () => import('../labs/mach-zehnder.js').then(m => m.mountMachZehnderLab),
  'chsh-game-lab': () => import('../labs/chsh-game.js').then(m => m.mountCHSHLab),
  'teleportation-lab': () => import('../labs/teleportation.js').then(m => m.mountTeleportationLab),
  'grover-lab': () => import('../labs/grover.js').then(m => m.mountGroverLab),
  'qft-clock-lab': () => import('../labs/qft-clock.js').then(m => m.mountQFTClockLab),
  // Add future labs here as needed
};

// Process $ and $$ delimiters for KaTeX using placeholders
const mathStore = new Map();
let mathId = 0;

function preprocessMath(markdown) {
  mathStore.clear();
  mathId = 0;
  
  // Replace display math $$...$$ (must come before inline to avoid conflicts)
  markdown = markdown.replace(/\$\$([^\$]+?)\$\$/g, (match, tex) => {
    const id = `\u0000QFSMATHDSP${mathId++}\u0000`;
    mathStore.set(id, { tex, displayMode: true });
    return id;
  });
  
  // Replace inline math $...$
  markdown = markdown.replace(/\$([^\$\n]+?)\$/g, (match, tex) => {
    const id = `\u0000QFSMATHINL${mathId++}\u0000`;
    mathStore.set(id, { tex, displayMode: false });
    return id;
  });
  
  return markdown;
}

function restoreMath(html) {
  return html.replace(/\u0000QFSMATH(DSP|INL)(\d+)\u0000/g, (match) => {
    const entry = mathStore.get(match);
    if (!entry) return match;
    try {
      return katex.renderToString(entry.tex, { 
        displayMode: entry.displayMode, 
        throwOnError: false 
      });
    } catch {
      return match;
    }
  });
}

marked.use({
  renderer: {
    code(token) {
      const code = token.text;
      const lang = token.lang || '';
      if (lang === 'math') {
        try {
          return katex.renderToString(code, { displayMode: true, throwOnError: false });
        } catch {
          return `<pre><code>${code}</code></pre>`;
        }
      }
      return `<pre><code>${code}</code></pre>`;
    }
  }
});

// Store cleanup functions for labs and abort controller
let labCleanups = [];
let lessonAbortController = null;

export async function renderLesson(lessonId, container) {
  // Clean up any existing labs and listeners before re-rendering
  labCleanups.forEach(cleanup => cleanup());
  labCleanups = [];
  
  if (lessonAbortController) {
    lessonAbortController.abort();
  }
  lessonAbortController = new AbortController();
  
  try {
    const lesson = await fetchLesson(lessonId);
    if (!lesson) {
      container.innerHTML = '<div class="wrap"><h1>Lesson not found</h1></div>';
      return;
    }
    
    // Show loading state
    container.setAttribute('aria-busy', 'true');
    
    const depthLevel = store.getDepthLevel();
    const content = lesson[depthLevel] || lesson.standard;
    
    const html = `
      <article class="lesson">
        <div class="lesson-head">
          <div class="wrap">
            <h1>${lesson.title}</h1>
          </div>
        </div>
        <div class="depth-switcher">
          <div class="wrap">
            <button class="${depthLevel === 'like5' ? 'active' : ''}" data-depth="like5">Like I'm 5</button>
            <button class="${depthLevel === 'standard' ? 'active' : ''}" data-depth="standard">Standard</button>
            <button class="${depthLevel === 'deeper' ? 'active' : ''}" data-depth="deeper">Go deeper</button>
          </div>
        </div>
        <div class="lesson-body wrap">
          ${restoreMath(marked.parse(preprocessMath(content)))}
        </div>
        <div class="lesson-quiz-container wrap"></div>
        <div class="lesson-nav wrap">
          ${lesson.prev ? `<a href="#/learn/${lesson.prev}" class="btn btn-quiet">← Previous</a>` : '<span></span>'}
          ${lesson.next ? `<a href="#/learn/${lesson.next}" class="btn btn-primary">Next →</a>` : '<span></span>'}
        </div>
      </article>
    `;
    
    container.innerHTML = html;
    container.removeAttribute('aria-busy');
    
    // Make external links open in new tab with rel="noopener"
    container.querySelectorAll('.lesson-body a').forEach(link => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('/')) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener');
      }
    });
    
    // Mount labs if present (data-driven from LAB_REGISTRY, code-split)
    Object.entries(LAB_REGISTRY).forEach(async ([divId, importFn]) => {
      const labDiv = container.querySelector(`#${divId}`);
      if (labDiv) {
        try {
          // Show loading state
          labDiv.innerHTML = '<div class="lab-loading">Loading lab...</div>';
          
          // Dynamic import (code-split)
          const mountFn = await importFn();
          
          // Clear loading and mount
          labDiv.innerHTML = '';
          const cleanup = mountFn(labDiv);
          
          // Store cleanup function if provided
          if (typeof cleanup === 'function') {
            labCleanups.push(cleanup);
          }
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
    
    // Add phase test button for last lesson of each phase
    const phaseLastLessons = {
      'p00-l07': 0, 'p01-l11': 1, 'p02-l15': 2, 'p03-l14': 3, 'p04-l12': 4,
      'p05-l12': 5, 'p06-l13': 6, 'p07-l10': 7, 'p08-l11': 8, 'p09-l15': 9
    };
    
    const phaseLessonCounts = [7, 11, 15, 14, 12, 12, 13, 10, 11, 15];
    
    if (phaseLastLessons[lessonId] !== undefined) {
      const phaseNum = phaseLastLessons[lessonId];
      
      // Check if all lessons in this phase are completed
      const phaseIdStr = `p${phaseNum.toString().padStart(2, '0')}`;
      const completedLessons = store.get('completedLessons') || {};
      const phaseLessonsCompleted = Object.keys(completedLessons).filter(id => 
        id.startsWith(phaseIdStr + '-')
      ).length;
      const allPhaseComplete = phaseLessonsCompleted === phaseLessonCounts[phaseNum];
      
      const navContainer = container.querySelector('.lesson-nav');
      const testButton = document.createElement('div');
      testButton.style.cssText = 'margin-top: 2rem; padding: 1rem; background: #222; border: 2px solid #EEFF41; border-radius: 8px; text-align: center; max-width: 100%; box-sizing: border-box;';
      testButton.innerHTML = `
        <h3 style="margin: 0 0 0.5rem 0; color: #EEFF41; font-size: 1.1rem;">${allPhaseComplete ? `Phase ${phaseNum} Complete!` : `Ready for the Phase ${phaseNum} test?`}</h3>
        <p style="margin: 0 0 1rem 0; opacity: 0.9; font-size: 0.9rem;">${allPhaseComplete ? 'Test your knowledge with 10 questions.' : 'You can take the test anytime. Pass with 80% or better.'}</p>
        <a href="#/test/p${phaseNum.toString().padStart(2, '0')}" class="btn btn-primary" style="display: inline-block; max-width: 100%; word-wrap: break-word;">Take Phase ${phaseNum} Test</a>
      `;
      navContainer.parentElement.insertBefore(testButton, navContainer);
    }
    
    // Set up switcher height observer for scroll-margin
    const switcher = container.querySelector('.depth-switcher');
    if (switcher) {
      const updateSwitcherHeight = () => {
        const height = switcher.offsetHeight;
        document.documentElement.style.setProperty('--switcher-h', `${height}px`);
      };
      
      const switcherObserver = new ResizeObserver(updateSwitcherHeight);
      switcherObserver.observe(switcher);
      updateSwitcherHeight();
      
      // Store cleanup
      labCleanups.push(() => switcherObserver.disconnect());
    }
    
    container.querySelectorAll('[data-depth]').forEach(btn => {
      btn.addEventListener('click', () => {
        const newDepth = btn.getAttribute('data-depth');
        store.setDepthLevel(newDepth);
        renderLesson(lessonId, container);
        
        // Scroll to lesson body after depth switch
        requestAnimationFrame(() => {
          const lessonBody = container.querySelector('.lesson-body');
          if (lessonBody) {
            lessonBody.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
          }
        });
      }, { signal: lessonAbortController.signal });
    });
    
    renderMath(container);
  } catch (e) {
    console.error('Error rendering lesson:', e);
    container.innerHTML = '<div class="wrap"><h1>Error loading lesson</h1></div>';
  }
}

async function fetchLesson(lessonId) {
  try {
    const base = import.meta.env.BASE_URL || '/';
    const response = await fetch(`${base}lessons/${lessonId}.json`);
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

export function cleanupLesson() {
  labCleanups.forEach(cleanup => cleanup());
  labCleanups = [];
  
  if (lessonAbortController) {
    lessonAbortController.abort();
    lessonAbortController = null;
  }
}
