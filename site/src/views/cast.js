// The cast: every character card, each linked to the lesson behind the joke.
import { CARDS, cardHtml } from '../cards.js';
import { logEvent } from '../events.js';
import { CAST_TITLE, castLede } from '../data/cast.js';

export function renderCast(container) {
  container.innerHTML = `
    <div class="wrap page-wrap cast-page">
      <h1>${CAST_TITLE}</h1>
      <p class="lede course-intro">${castLede(CARDS.length)}</p>
      <div class="cast-grid" data-testid="cast-grid">
        ${CARDS.map(c => cardHtml(c, { link: true })).join('')}
      </div>
    </div>
  `;
  container.querySelector('.cast-grid').addEventListener('click', (e) => {
    const a = e.target.closest('a[download]');
    if (a) logEvent('Card saved', { card: a.getAttribute('download').replace('.png', '') });
  });
}

// Four cards for the home page, a different four on each visit.
export function castTeaserHtml() {
  const start = Math.floor(Math.random() * CARDS.length);
  return [0, 1, 2, 3].map(k => CARDS[(start + k * 3) % CARDS.length])
    .map(c => `<a class="cast-teaser-link" href="#/cast" aria-label="${c.title}: ${c.quote.replace(/"/g, '&quot;')}">${cardHtml(c)}</a>`).join('');
}
