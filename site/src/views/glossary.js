// Plain-word definitions of the terms the course uses, each linked to the
// lesson that teaches it. The terms themselves are in ../data/glossary.js.
import { TERMS, termSlug as slug, glossaryLede } from '../data/glossary.js';

// `only` is the slug of one term to show (the address #/glossary/<slug>); typing in the search box shows the rest again.
export function renderGlossary(container, only) {
  const letters = [...new Set(TERMS.map(([t]) => t[0].toUpperCase()))];
  container.innerHTML = `
    <div class="wrap page-wrap glossary">
      <h1>Glossary</h1>
      <p class="lede course-intro">${glossaryLede(TERMS.length)}</p>
      <label class="glossary-search-label" for="glossary-search">Find a term</label>
      <input type="search" id="glossary-search" class="glossary-search" placeholder="For example: qubit" autocomplete="off" />
      <nav class="glossary-letters" aria-label="Jump to a letter">
        ${letters.map(l => `<a href="#/glossary" data-letter="${l}">${l}</a>`).join('')}
      </nav>
      <p class="glossary-empty" role="status" hidden>No term matches. Try a shorter word.</p>
      <dl class="glossary-list">
        ${TERMS.map(([term, def, lesson]) => `
          <div class="glossary-item" id="term-${slug(term)}" data-letter="${term[0].toUpperCase()}" data-text="${(term + ' ' + def).toLowerCase().replace(/"/g, '')}">
            <dt>${term}</dt>
            <dd>${def} <a href="#/learn/${lesson}" class="glossary-link">Go to the lesson</a></dd>
          </div>`).join('')}
      </dl>
    </div>
  `;

  const items = [...container.querySelectorAll('.glossary-item')];
  const empty = container.querySelector('.glossary-empty');
  container.querySelector('#glossary-search').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    items.forEach(el => {
      const match = !q || el.dataset.text.includes(q);
      el.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown > 0;
  });
  const chosen = only && TERMS.find(([t]) => slug(t) === only);
  if (chosen) {
    container.querySelector('#glossary-search').value = chosen[0];
    items.forEach(el => { el.hidden = el.id !== `term-${only}`; });
  }
  container.querySelectorAll('.glossary-letters a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const first = items.find(el => !el.hidden && el.dataset.letter === a.dataset.letter);
      if (first) first.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
}
