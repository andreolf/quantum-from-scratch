export function render404(container) {
  container.innerHTML = `
    <div class="wrap" style="max-width: 600px; margin: 4rem auto; text-align: center;">
      <h1 style="font-size: 3rem; color: var(--highlight); margin-bottom: 1rem;">404</h1>
      <h2 style="font-size: 1.5rem; margin-bottom: 2rem;">Page Not Found</h2>
      <p style="margin-bottom: 2rem; opacity: 0.8;">
        The page you're looking for doesn't exist. It might have been moved or deleted.
      </p>
      <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
        <a href="#/" class="btn btn-primary">Go Home</a>
        <a href="#/learn/p00-l01" class="btn btn-quiet">Start Learning</a>
      </div>
    </div>
  `;
}
