import { store } from './store.js';

export function showOnboarding() {
  const hasSeenOnboarding = store.get('hasSeenOnboarding');
  if (hasSeenOnboarding) return;
  
  const overlay = document.createElement('div');
  overlay.className = 'onboarding-overlay';
  overlay.innerHTML = `
    <div class="onboarding-card">
      <h2>Welcome to Quantum from Scratch!</h2>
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
  
  overlay.querySelectorAll('.onboarding-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const level = btn.getAttribute('data-level');
      store.setDepthLevel(level);
      store.set('hasSeenOnboarding', true);
      overlay.remove();
    });
  });
  
  overlay.querySelector('.onboarding-skip').addEventListener('click', () => {
    store.set('hasSeenOnboarding', true);
    overlay.remove();
  });
}
