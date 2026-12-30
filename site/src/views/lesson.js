import { store } from '../store.js';
import { marked } from 'marked';
import katex from 'katex';
import { withSketch } from '../sketches.js';
import { beginnerDiagramsHtml } from '../diagrams.js';
import { logEvent } from '../events.js';
import { renderQuiz } from '../quiz.js';
import { scrollBehavior } from '../main.js';
import { PHASE_LESSON_COUNTS, TEST_OUT_BY_PHASE, TEST_OUTS, countsTowardCourse, firstLessonOf, lessonPosition, isTestOut } from '../course.js';
import { lessonMinutes } from '../stages.js';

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
  'shor-15-lab': () => import('../labs/shor-15.js').then(m => m.initShorOn15),
  'decoherence-lab': () => import('../labs/decoherence.js').then(m => m.mountDecoherenceLab),
  'transpiler-viz-lab': () => import('../labs/transpiler-viz.js').then(m => m.mountTranspilerVizLab),
  'surface-code-lab': () => import('../labs/surface-code.js').then(m => m.mountSurfaceCodeLab),
  'dilution-fridge-lab': () => import('../labs/dilution-fridge.js').then(m => m.mountDilutionFridgeLab),
  'ion-trap-lab': () => import('../labs/ion-trap.js').then(m => m.mountIonTrapLab),
  'crypto-toy-rsa-ecc-lab': () => import('../labs/crypto-toy-rsa-ecc.js').then(m => m.mountRSAECCLab),
  'crypto-lattice-lamport-lab': () => import('../labs/crypto-lattice-lamport.js').then(m => m.mountLatticeLamportLab),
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
  
  // Replace inline math $...$. A price is written \$ and is left for
  // marked, which turns it back into a plain dollar sign.
  markdown = markdown.replace(/(?<!\\)\$([^\$\n]+?)\$/g, (match, tex) => {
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

function renderMarkdown(md) {
  return restoreMath(marked.parse(preprocessMath(md || '')));
}

// Lab placeholders live in every section of the source. Advanced mode shows
// the Standard text with the Go deeper text folded underneath, so the deeper
// copy of a lab is dropped (the lab is already on the page, above).
export function stripLabs(md) {
  return (md || '').replace(/<div[^>]*\bid="[a-z0-9-]+-lab"[^>]*>[\s\S]*?<\/div>\s*/g, '');
}

// Advanced = Standard text plus the Go deeper material in a collapsible box.
function buildAdvancedHtml(lesson, openDeeper) {
  const main = renderMarkdown(lesson.standard || lesson.deeper || '');
  const deeper = lesson.standard ? stripLabs(lesson.deeper).trim() : '';
  if (!deeper) return main;
  return `${main}
    <details class="go-deeper" id="go-deeper"${openDeeper ? ' open' : ''}>
      <summary><span class="go-deeper-label">Go deeper</span><span class="go-deeper-hint">Full derivations, proofs and original papers</span></summary>
      <div class="go-deeper-body">${renderMarkdown(deeper)}</div>
    </details>`;
}

// Optional "test out" entry, only on the first lesson of a phase that has one
function testOutHtml(lessonId) {
  const { phase } = lessonPosition(lessonId);
  const id = TEST_OUT_BY_PHASE[phase];
  if (!id || firstLessonOf(phase) !== lessonId) return '';
  const t = TEST_OUTS[id];
  return `<p class="test-out-entry"><a class="btn btn-quiet btn-small test-out-btn" href="#/test-out/${t.slug}">Already know ${t.subject}? Test out</a></p>`;
}

// Questions written in Advanced notation: bra-kets, tensor products, matrices,
// sums, roots and norms. Quiz maths is LaTeX, so simple formulas ($2^n$) do
// not count on their own.
const ADVANCED_NOTATION = /[⟨⟩⊗†ℂℝ∑∫√‖]|\\(langle|rangle|otimes|dagger|mathbb|sum|int|sqrt|\||Vert|begin)(?![a-zA-Z])|\[\[|\b(matrix|matrices|eigen\w*|unitar\w*|hermitian|tensor product|inner product|bra-?ket|Hilbert|density operator)\b/i;
export function usesAdvancedNotation(q) {
  return ADVANCED_NOTATION.test([q.question, ...(q.options || [])].join(' '));
}

// Store cleanup functions for labs, abort controller, and rail observer
let labCleanups = [];
let lessonAbortController = null;
let railCleanups = [];

function buildLessonRail(lessonId, lesson, container) {
  // Extract h2 and h3 from the lesson body
  const toc = [];
  const lessonBody = container.querySelector('.lesson-body');
  if (lessonBody) {
    const headings = lessonBody.querySelectorAll('h2, h3');
    headings.forEach((h, idx) => {
      if (h.closest('.go-deeper')) return; // folded material: one TOC entry below
      const level = h.tagName.toLowerCase();
      
      // Strip KaTeX from TOC labels: get the text content without math annotations
      let text = h.textContent;
      const clone = h.cloneNode(true);
      // Remove all KaTeX elements
      clone.querySelectorAll('.katex').forEach(el => el.remove());
      text = clone.textContent.trim() || h.textContent;
      
      const id = h.id || `heading-${idx}`;
      if (!h.id) h.id = id;
      toc.push({ level, text, id });
    });
    if (lessonBody.querySelector('details.go-deeper')) {
      toc.push({ level: 'h3', text: 'Go deeper', id: 'go-deeper' });
    }
  }
  
  // Get lesson progress
  // Position among the numbered lessons (optional test-outs are not counted)
  const { phase: phaseNum, num: lessonNum, total: totalInPhase } = lessonPosition(lessonId);
  const points = store.get('totalPoints') || 0;
  
  // Build TOC HTML (wrapped in card)
  const tocHtml = toc.length > 0 ? `
    <div class="lesson-toc-card">
      <h3>On this page</h3>
      <nav>
        <ul class="lesson-toc">
          ${toc.map(h => `
            <li>
              <a href="#${h.id}" class="toc-${h.level}" data-toc-id="${h.id}">${h.text}</a>
            </li>
          `).join('')}
        </ul>
      </nav>
    </div>
  ` : '';
  
  // Progress HTML (wrapped in card)
  const progressHtml = `
    <div class="lesson-progress">
      <h3>Progress</h3>
      <p><strong>Lesson ${lessonNum} of ${totalInPhase}</strong> in Phase ${phaseNum}</p>
      <p>Total: ${points} points</p>
    </div>
  `;
  
  // Key terms (wrapped in card)
  const keyTermsHtml = lesson.keyTerms && lesson.keyTerms.length > 0 ? `
    <div class="lesson-key-terms">
      <h3>Key terms</h3>
      <ul>
        ${lesson.keyTerms.map(term => `
          <li>${term}</li>
        `).join('')}
      </ul>
    </div>
  ` : '';
  
  // Next lesson link (wrapped in card)
  const nextLessonHtml = lesson.next ? `
    <div class="lesson-next-card">
      <a href="#/learn/${lesson.next}" class="lesson-next-link">Next lesson →</a>
    </div>
  ` : '';
  
  return tocHtml + progressHtml + keyTermsHtml + nextLessonHtml;
}

function setupLessonRail(container, lessonId) {
  const rail = container.querySelector('.lesson-rail');
  if (!rail) return;
  
  const tocLinks = rail.querySelectorAll('.lesson-toc a');
  if (tocLinks.length === 0) return;
  
  // Set sticky top based on depth switcher height
  const depthSwitcher = document.querySelector('.depth-switcher');
  if (depthSwitcher) {
    const switcherHeight = depthSwitcher.offsetHeight;
    document.documentElement.style.setProperty('--switcher-h', switcherHeight + 'px');
    rail.style.top = `calc(${switcherHeight}px + 16px)`;
  }
  
  // TOC click handler
  tocLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-toc-id');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        if (targetEl.tagName === 'DETAILS') targetEl.open = true;
        const depthSwitcher = document.querySelector('.depth-switcher');
        const offset = depthSwitcher ? depthSwitcher.offsetHeight : 60;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - offset - 8;
        const behavior = scrollBehavior();
        window.scrollTo({ top: targetTop, behavior });
      }
    }, { signal: lessonAbortController.signal });
  });
  
  // Scroll-spy with IntersectionObserver
  const headings = Array.from(tocLinks).map(link => {
    const id = link.getAttribute('data-toc-id');
    return document.getElementById(id);
  }).filter(Boolean);
  
  if (headings.length > 0) {
    const observerOptions = {
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = rail.querySelector(`[data-toc-id="${entry.target.id}"]`);
        if (entry.isIntersecting) {
          tocLinks.forEach(l => l.classList.remove('active'));
          if (link) link.classList.add('active');
        }
      });
    }, observerOptions);
    
    headings.forEach(h => observer.observe(h));
    
    railCleanups.push(() => {
      observer.disconnect();
    });
  }
}

// Where the lesson sits, how long it takes and that a short quiz ends it.
function lessonMetaHtml(lessonId, lesson, mode) {
  if (isTestOut(lessonId)) return '';
  const { phase, num, total } = lessonPosition(lessonId);
  const beginnerQuiz = Array.isArray(lesson.beginnerQuiz) && lesson.beginnerQuiz.length ? lesson.beginnerQuiz : null;
  const count = (mode === 'beginner' && beginnerQuiz ? beginnerQuiz : lesson.quiz || []).length;
  const quiz = count ? ` · <button type="button" class="lesson-meta-quiz" data-testid="jump-to-quiz">${count} question${count === 1 ? '' : 's'} at the end</button>` : '';
  return `<p class="lesson-meta" data-testid="lesson-meta">Phase ${phase}, lesson ${num} of ${total} · about ${lessonMinutes(phase)} minutes${quiz}</p>`;
}

// A first visit used to open a popup that asked for a reading mode before
// anything could be read. Now the lesson opens in Beginner and says so once,
// in the page. Someone who lands mid-course is also pointed to lesson 1.
function firstVisitHtml(lessonId, mode) {
  if (store.get('hasSeenOnboarding') || isTestOut(lessonId)) return '';
  const started = Object.keys(store.get('completedLessons') || {}).length > 0;
  const midCourse = !started && lessonId !== 'p00-l01';
  const other = mode === 'beginner' ? 'advanced' : 'beginner';
  const modeLine = mode === 'beginner'
    ? `You are reading in <strong>Beginner</strong> mode: everyday pictures, no equations.${midCourse ? '' : ' Advanced adds the maths.'}`
    : `You are reading in <strong>Advanced</strong> mode: friendly maths, with optional Go deeper boxes.${midCourse ? '' : ' Beginner uses everyday pictures instead.'}`;
  return `
    <div class="first-visit" data-testid="first-visit">
      <p>${midCourse ? 'New here? This lesson is part of a free course. Lesson 1 takes about 5 minutes. ' : ''}${modeLine}</p>
      <div class="first-visit-actions">
        ${midCourse ? '<a class="btn btn-primary btn-small" href="#/learn/p00-l01" data-testid="first-visit-start">Start at lesson 1</a>' : ''}
        <button type="button" class="btn btn-quiet btn-small" data-first-mode="${other}">Switch to ${other === 'advanced' ? 'Advanced' : 'Beginner'}</button>
        <button type="button" class="btn btn-quiet btn-small" data-first-ok>Got it</button>
      </div>
    </div>`;
}

export async function renderLesson(lessonId, container) {
  // Clean up any existing labs, listeners, and rail before re-rendering
  labCleanups.forEach(cleanup => cleanup());
  labCleanups = [];
  
  railCleanups.forEach(cleanup => cleanup());
  railCleanups = [];
  
  if (lessonAbortController) {
    lessonAbortController.abort();
  }
  lessonAbortController = new AbortController();
  // If the reader moves on while this lesson is still loading, stop: a late
  // render must not overwrite the page they went to.
  const mine = lessonAbortController;
  const stale = () => lessonAbortController !== mine;
  
  try {
    const lesson = await fetchLesson(lessonId);
    if (stale()) return;
    if (!lesson) {
      container.innerHTML = '<div class="wrap"><h1>Lesson not found</h1></div>';
      return;
    }
    
    // Show loading state
    container.setAttribute('aria-busy', 'true');
    
    const mode = store.getMode();
    const bodyHtml = mode === 'beginner'
      ? await withSketch(lessonId, renderMarkdown(lesson.beginner || lesson.like5 || lesson.standard)) + beginnerDiagramsHtml(lessonId)
      : buildAdvancedHtml(lesson, !!store.get('openDeeper'));
    if (stale()) return;
    
    // No lab extraction/injection needed here - labs are already in the JSON from build-lessons.mjs
    
    const html = `
      <article class="lesson">
        <div class="lesson-head">
          <div class="wrap">
            <h1>${lesson.title}</h1>
            ${lessonMetaHtml(lessonId, lesson, mode)}
            ${testOutHtml(lessonId)}
          </div>
        </div>
        <div class="depth-switcher">
          <div class="wrap" role="group" aria-label="Reading mode">
            <button class="${mode === 'beginner' ? 'active' : ''}" data-mode="beginner" aria-pressed="${mode === 'beginner'}">Beginner</button>
            <button class="${mode === 'advanced' ? 'active' : ''}" data-mode="advanced" aria-pressed="${mode === 'advanced'}">Advanced</button>
          </div>
        </div>
        <div class="wrap">
          ${firstVisitHtml(lessonId, mode)}
          <div class="lesson-body-wrapper">
            <div class="lesson-body">
              ${bodyHtml}
            </div>
            <div class="lesson-quiz-container"></div>
            <div class="lesson-nav">
              ${lesson.prev ? `<a href="#/learn/${lesson.prev}" class="btn btn-quiet">← Previous</a>` : '<span></span>'}
              ${lesson.next ? `<a href="#/learn/${lesson.next}" class="btn btn-primary">Next →</a>` : '<span></span>'}
            </div>
          </div>
          <aside class="lesson-rail" aria-label="Lesson sidebar"></aside>
        </div>
      </article>
    `;
    
    container.innerHTML = html;
    container.removeAttribute('aria-busy');
    
    // Populate lesson rail (desktop >=1200px only, via CSS)
    const rail = container.querySelector('.lesson-rail');
    if (rail) {
      const railContent = buildLessonRail(lessonId, lesson, container);
      rail.innerHTML = railContent;
      setupLessonRail(container, lessonId);
    }
    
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
      const labDivs = container.querySelectorAll(`#${divId}`);
      
      // Assert: exactly one instance per lab
      if (labDivs.length > 1) {
        console.error(`Lab ${divId} appears ${labDivs.length} times in the DOM (should be exactly 1)`);
      }
      
      const labDiv = labDivs[0];
      if (labDiv) {
        labDiv.classList.add('lab-island'); // keeps its dark panel in the light theme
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
      let quizContainer = container.querySelector('.lesson-quiz-container');
      // Beginner mode never opens with maths it hasn't taught: a quiz written
      // in the Advanced notation stays folded until the learner asks for it.
      const beginnerQuiz = Array.isArray(lesson.beginnerQuiz) && lesson.beginnerQuiz.length ? lesson.beginnerQuiz : null;
      if (mode === 'beginner' && beginnerQuiz) {
        // Beginner mode has its own questions, answerable from the Beginner
        // text. Passing either quiz completes the lesson.
        renderQuiz(quizContainer, beginnerQuiz, lessonId, { quizKey: `quiz-${lessonId}-beginner` });
      } else {
      if (mode === 'beginner' && !lesson.beginnerQuiz && lesson.quiz.some(usesAdvancedNotation)) {
        quizContainer.innerHTML = `
          <details class="beginner-quiz-gate">
            <summary><span class="gate-title">Quiz</span><span class="gate-hint">These questions use the maths from the Advanced version of this lesson. Read that first, then open the quiz.</span></summary>
            <div class="gated-quiz"></div>
          </details>
          <button type="button" class="btn btn-quiet gate-advanced">Read the Advanced version</button>`;
        quizContainer.querySelector('.gate-advanced').addEventListener('click', () => {
          store.setMode('advanced');
          renderLesson(lessonId, container);
          requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        }, { signal: lessonAbortController.signal });
        quizContainer = quizContainer.querySelector('.gated-quiz');
      }
      renderQuiz(quizContainer, lesson.quiz, lessonId);
      }
    }
    
    // Add phase test button for last lesson of each phase
    const phaseLastLessons = {
      'p00-l07': 0, 'p01-l11': 1, 'p02-l15': 2, 'p03-l14': 3, 'p04-l12': 4,
      'p05-l12': 5, 'p06-l13': 6, 'p07-l10': 7, 'p08-l11': 8, 'p09-l15': 9,
      'p10-l10': 10, 'p11-l12': 11, 'p12-l14': 12, 'p13-l15': 13, 'p14-l18': 14, 'p15-l06': 15
    };
    
    const phaseLessonCounts = PHASE_LESSON_COUNTS;
    
    if (phaseLastLessons[lessonId] !== undefined) {
      const phaseNum = phaseLastLessons[lessonId];
      
      // Check if all lessons in this phase are completed
      const phaseIdStr = `p${phaseNum.toString().padStart(2, '0')}`;
      const completedLessons = store.get('completedLessons') || {};
      const phaseLessonsCompleted = Object.keys(completedLessons).filter(id => 
        id.startsWith(phaseIdStr + '-') && countsTowardCourse(id)
      ).length;
      const allPhaseComplete = phaseLessonsCompleted === phaseLessonCounts[phaseNum];
      
      const navContainer = container.querySelector('.lesson-nav');
      const testButton = document.createElement('div');
      testButton.className = 'phase-complete-box';
      testButton.dataset.phaseNum = phaseNum;
      testButton.style.cssText = 'margin-top: 2rem; padding: 1rem; background: #222; border: 2px solid #EEFF41; border-radius: 8px; text-align: center; max-width: 100%; box-sizing: border-box;';
      testButton.innerHTML = `
        <h3 class="phase-complete-title" style="margin: 0 0 0.5rem 0; color: #EEFF41; font-size: 1.1rem;">${allPhaseComplete ? `Phase ${phaseNum} Complete!` : `Ready for the Phase ${phaseNum} test?`}</h3>
        <p class="phase-complete-desc" style="margin: 0 0 1rem 0; opacity: 0.9; font-size: 0.9rem;">${allPhaseComplete ? 'Test your knowledge with 10 questions.' : 'You can take the test anytime. Pass with 80% or better.'}</p>
        <a href="#/test/p${phaseNum.toString().padStart(2, '0')}" class="btn btn-primary" style="display: inline-block; max-width: 100%; word-wrap: break-word;">Take Phase ${phaseNum} Test</a>
      `;
      navContainer.parentElement.insertBefore(testButton, navContainer);
    }
    
    // Remember whether the learner keeps Go deeper boxes open
    container.querySelectorAll('details.go-deeper').forEach(box => {
      box.addEventListener('toggle', () => {
        if (store.get('openDeeper') !== box.open) store.set('openDeeper', box.open);
      }, { signal: lessonAbortController.signal });
    });

    // The lesson facts link scrolls to the quiz
    container.querySelector('.lesson-meta-quiz')?.addEventListener('click', () => {
      const quiz = container.querySelector('.lesson-quiz-container');
      const switcher = container.querySelector('.depth-switcher');
      if (!quiz) return;
      const top = quiz.getBoundingClientRect().top + window.scrollY - (switcher ? switcher.offsetHeight : 0) - 8;
      window.scrollTo({ top, behavior: scrollBehavior() });
      logEvent('Jumped to quiz', { lesson: lessonId });
    }, { signal: lessonAbortController.signal });

    // The first-visit note goes away for good once it is answered
    const firstVisit = container.querySelector('.first-visit');
    if (firstVisit) {
      const seen = () => store.set('hasSeenOnboarding', true);
      firstVisit.querySelector('[data-first-ok]').addEventListener('click', () => { seen(); firstVisit.remove(); });
      firstVisit.querySelector('[data-first-mode]').addEventListener('click', (e) => {
        const newMode = e.currentTarget.getAttribute('data-first-mode');
        seen();
        store.setMode(newMode);
        logEvent('Mode chosen', { mode: newMode, where: 'first visit' });
        renderLesson(lessonId, container);
      });
      firstVisit.querySelector('[data-testid="first-visit-start"]')?.addEventListener('click', () => {
        seen();
        logEvent('Start at lesson 1 clicked', { from: lessonId });
      });
    }

    container.querySelectorAll('.depth-switcher [data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const newMode = btn.getAttribute('data-mode');
        if (newMode === store.getMode()) return;
        store.set('hasSeenOnboarding', true);
        store.setMode(newMode);
        logEvent('Mode chosen', { mode: newMode, where: 'lesson' });
        
        // Re-render will rebuild rail TOC
        renderLesson(lessonId, container);
        
        // Scroll to lesson body after depth switch
        requestAnimationFrame(() => {
          const lessonBody = container.querySelector('.lesson-body');
          const depthSwitcher = document.querySelector('.depth-switcher');
          if (lessonBody && depthSwitcher) {
            const switcherHeight = depthSwitcher.offsetHeight;
            const targetTop = lessonBody.getBoundingClientRect().top + window.scrollY - switcherHeight - 8;
            const behavior = scrollBehavior();
            window.scrollTo({ top: targetTop, behavior });
          }
        });
      }, { signal: lessonAbortController.signal });
    });
    
    // Listen for lesson completion events (from quiz) to update phase-complete box
    const handleLessonCompleted = (e) => {
      if (e.detail.lessonId === lessonId) {
        // Check if this completed a phase and update the phase-complete box
        if (phaseLastLessons[lessonId] !== undefined) {
          const phaseNum = phaseLastLessons[lessonId];
          const phaseIdStr = `p${phaseNum.toString().padStart(2, '0')}`;
          const completedLessons = store.get('completedLessons') || {};
          const phaseLessonsCompleted = Object.keys(completedLessons).filter(id => 
            id.startsWith(phaseIdStr + '-') && countsTowardCourse(id)
          ).length;
          const phaseLessonCounts = PHASE_LESSON_COUNTS;
          const allPhaseComplete = phaseLessonsCompleted === phaseLessonCounts[phaseNum];
          
          // Find and update the existing phase test button
          const existingButton = container.querySelector('.phase-complete-box');
          if (existingButton && allPhaseComplete) {
            const titleEl = existingButton.querySelector('.phase-complete-title');
            const descEl = existingButton.querySelector('.phase-complete-desc');
            if (titleEl) {
              titleEl.textContent = `Phase ${phaseNum} Complete!`;
            }
            if (descEl) {
              descEl.textContent = 'Test your knowledge with 10 questions.';
            }
          }
        }
      }
    };
    window.addEventListener('lessonCompleted', handleLessonCompleted, { signal: lessonAbortController.signal });
    
    renderMath(container);
  } catch (e) {
    if (stale()) return;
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
  
  railCleanups.forEach(cleanup => cleanup());
  railCleanups = [];
  
  if (lessonAbortController) {
    lessonAbortController.abort();
    lessonAbortController = null;
  }
}
