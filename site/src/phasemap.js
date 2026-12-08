import { course } from './course-data.js';
import { store } from './store.js';
import { debounce } from './util-dom.js';

export function phaseMap({ grid, search, status, bar, label, reset }) {
  const render = () => {
    const s = store.get();
    const query = search.value.toLowerCase().trim();
    
    let totalLessons = 0;
    let doneLessons = 0;
    
    grid.innerHTML = course.phases.map(phase => {
      const items = phase.items || [];
      totalLessons += items.length;
      
      const phaseDone = items.filter(it => s.lessons[it.id]?.done).length;
      doneLessons += phaseDone;
      
      const matchesQuery = !query || 
        phase.title.toLowerCase().includes(query) ||
        phase.description?.toLowerCase().includes(query) ||
        items.some(it => it.title.toLowerCase().includes(query));
      
      if (!matchesQuery) return '';
      
      return `
        <div class="phase-card" data-phase="${phase.id}">
          <div class="phase-header">
            <div>
              <h3 class="phase-title">Phase ${phase.num}: ${phase.title}</h3>
              <p class="phase-meta">${items.length} lessons · ${phase.release === 2 ? 'Coming in Release 2' : `${phaseDone}/${items.length} done`}</p>
            </div>
            ${phase.release === 2 ? '<span class="phase-badge release-2">Release 2</span>' : ''}
          </div>
          ${phase.release === 1 ? `
            <div class="lesson-list">
              ${items.map(it => {
                const done = s.lessons[it.id]?.done;
                return `
                  <div class="lesson-item">
                    <a href="#/learn/${it.id}">${it.id} ${it.title}</a>
                    ${done ? '<span class="lesson-done">✓</span>' : ''}
                  </div>
                `;
              }).join('')}
            </div>
          ` : '<p class="phase-meta">These lessons will be added in Release 2.</p>'}
        </div>
      `;
    }).join('');
    
    // Update progress bar
    const pct = totalLessons > 0 ? (doneLessons / totalLessons) * 100 : 0;
    bar.style.width = `${pct}%`;
    label.textContent = `${doneLessons} of ${totalLessons} lessons done`;
    
    if (query && grid.innerHTML.trim() === '') {
      status.textContent = `No lessons match "${query}"`;
    } else if (query) {
      status.textContent = `Showing results for "${query}"`;
    } else {
      status.textContent = '';
    }
  };
  
  search.addEventListener('input', debounce(render, 300));
  reset.addEventListener('click', () => {
    if (confirm('Reset all progress? This cannot be undone.')) {
      store.reset();
      render();
    }
  });
  
  store.on(render);
  render();
  
  return { refresh: render };
}
