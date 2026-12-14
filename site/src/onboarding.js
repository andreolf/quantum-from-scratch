import { store } from './store.js';
import { logEvent } from './events.js';

// The jobs board and the career guide are not lessons: someone arriving there
// from a search or a shared link should not have to pick a reading mode first.
// The welcome appears as soon as they move on to a course page.
const noWelcomeHere = () => /^#\/(jobs|engineer|hire)(\/|$)/.test(location.hash);

export function showOnboarding() {
  const hasSeenOnboarding = store.get('hasSeenOnboarding');
  if (hasSeenOnboarding) return;
  if (noWelcomeHere() || document.querySelector('.onboarding-overlay')) return;
  
  // Store previously focused element
  const previouslyFocused = document.activeElement;
  
  const overlay = document.createElement('div');
  overlay.className = 'onboarding-overlay';
  overlay.innerHTML = `
    <div class="onboarding-card" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <h2 id="onboarding-title">Welcome to Quantum from Scratch!</h2>
      <p>Every lesson comes in two modes. Which fits you best? You can switch any time.</p>
      <div class="onboarding-options">
        <button class="onboarding-opt" data-level="beginner">
          <strong>Beginner</strong>
          <span>Everyday pictures, no equations (default)</span>
        </button>
        <button class="onboarding-opt" data-level="advanced">
          <strong>Advanced</strong>
          <span>Friendly maths, with optional Go deeper boxes</span>
        </button>
      </div>
      <button class="btn btn-quiet onboarding-skip">Skip (use Beginner)</button>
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
      store.setMode(level);
      logEvent('Mode chosen', { mode: level, where: 'welcome' });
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
  
  // Focus the Beginner option (the default) first
  requestAnimationFrame(() => {
    const standardBtn = overlay.querySelector('[data-level="beginner"]');
    if (standardBtn) standardBtn.focus();
  });
}
