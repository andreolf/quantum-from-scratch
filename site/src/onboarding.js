import { store } from './store.js';

export function showOnboarding() {
  const hasSeenOnboarding = store.get('hasSeenOnboarding');
  if (hasSeenOnboarding) return;
  
  // Store previously focused element
  const previouslyFocused = document.activeElement;
  
  const overlay = document.createElement('div');
  overlay.className = 'onboarding-overlay';
  overlay.innerHTML = `
    <div class="onboarding-card" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <h2 id="onboarding-title">Welcome to Quantum from Scratch!</h2>
      <p>Every lesson has three depth levels. Which fits you best?</p>
      <div class="onboarding-options">
        <button class="onboarding-opt" data-level="like5">
          <strong>Like I'm 5</strong>
          <span>Keep it simple, no equations</span>
        </button>
        <button class="onboarding-opt" data-level="standard">
          <strong>Standard</strong>
          <span>Some maths is fine, show me (default)</span>
        </button>
        <button class="onboarding-opt" data-level="deeper">
          <strong>Go deeper</strong>
          <span>I'm a maths or physics person</span>
        </button>
      </div>
      <button class="btn btn-quiet onboarding-skip">Skip (use Standard)</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  // Set inert on main app while dialog is open
  const app = document.getElementById('app');
  const header = document.getElementById('site-head');
  if (app) app.inert = true;
  if (header) header.inert = true;
  
  function closeDialog() {
    if (app) app.inert = false;
    if (header) header.inert = false;
    overlay.remove();
    if (previouslyFocused) previouslyFocused.focus();
  }
  
  overlay.querySelectorAll('.onboarding-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const level = btn.getAttribute('data-level');
      store.setDepthLevel(level);
      store.set('hasSeenOnboarding', true);
      closeDialog();
      
      // If on a lesson page, apply depth immediately
      const hash = window.location.hash;
      const lessonMatch = hash.match(/#\/learn\/(p\d+-l\d+)/);
      if (lessonMatch) {
        // Trigger lesson re-render by dispatching hashchange
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
    });
  });
  
  overlay.querySelector('.onboarding-skip').addEventListener('click', () => {
    store.set('hasSeenOnboarding', true);
    closeDialog();
  });
  
  // Escape key to close
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      store.set('hasSeenOnboarding', true);
      closeDialog();
    }
  });
  
  // Focus trap
  const focusableElements = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];
  
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      } else if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      }
    }
  });
  
  // Focus the Standard option by default
  requestAnimationFrame(() => {
    const standardBtn = overlay.querySelector('[data-level="standard"]');
    if (standardBtn) standardBtn.focus();
  });
}
