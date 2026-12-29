import { store } from '../store.js';
import { stageCertListHtml } from '../certificate.js';
import { CORE_STAGES, stageStatus, timeLabel } from '../stages.js';

export function renderProgress(container) {
  const { completed, total, percent } = store.getProgress();
  const pts = store.get('totalPoints') || 0;
  const streak = store.get('streak') || 0;
  
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Your Progress</h1>
      <div class="progress-stats">
        <div class="stat-card">
          <div class="stat-value">${completed} / ${total}</div>
          <div class="stat-label">Lessons completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${pts}</div>
          <div class="stat-label">Points earned</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${streak}</div>
          <div class="stat-label">Day streak</div>
        </div>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar"><div style="width:${percent}%"></div></div>
        <span>${percent}% complete</span>
      </div>
      <h2 class="stage-certs-title">Stage certificates</h2>
      <p class="stage-certs-intro">Each of the seven stages gives its own certificate, so you do not have to wait for the end. The whole course takes ${timeLabel(CORE_STAGES.reduce((sum, s) => sum + stageStatus(s, {}).minutes, 0))}.</p>
      ${stageCertListHtml()}
      <p class="stage-certs-all"><a href="#/certificate">Course certificate</a> (all seven stages)</p>
      <button id="reset-progress" class="btn btn-quiet">Reset all progress</button>
    </div>
  `;
  
  document.getElementById('reset-progress')?.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      store.reset();
      renderProgress(container);
    }
  });
}
