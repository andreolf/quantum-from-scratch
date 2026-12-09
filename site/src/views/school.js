// Quantum School (Beginner pilot): end of grade quizzes and the diploma.
// The diploma is a friendly milestone, separate from the course certificate.
import { store } from '../store.js';
import { renderQuiz } from '../quiz.js';

const GRADES = {
  welcome: { name: 'Welcome Day', first: 'p00-l01', last: 'p00-l07' },
  '1': { name: 'Grade 1', first: 'p01-l01', last: 'p01-l11' }
};

let gradesCache = null;
async function loadGrades() {
  if (gradesCache) return gradesCache;
  const base = import.meta.env.BASE_URL || '/';
  const res = await fetch(`${base}beginner/grades.json`);
  if (!res.ok) throw new Error('grades not found');
  gradesCache = await res.json();
  return gradesCache;
}

function gradePassed(gid) {
  const a = (store.get('quizAttempts') || {})[`grade-${gid}`];
  return !!(a && a.passed);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export async function renderGradeQuiz(container, gid) {
  const meta = GRADES[gid];
  let data;
  try {
    data = meta && (await loadGrades())[gid];
  } catch { data = null; }
  if (!data) {
    container.innerHTML = '<div class="wrap page-wrap"><h1>Quiz not found</h1><p><a href="#/learn/p00-l01">Back to Welcome Day</a></p></div>';
    return;
  }
  const n = data.questions.length;
  container.innerHTML = `
    <div class="wrap page-wrap school-page">
      <p class="grade-kicker">Quantum School · ${meta.name}</p>
      <h1>${data.title}</h1>
      <p class="school-intro">${n} questions from across ${meta.name}. Every one comes from a lesson recap. Pass with 70% (${Math.ceil(n * data.passMark)} of ${n}) or better. You can try again as many times as you like.</p>
      <div class="grade-quiz-container"></div>
      <div class="school-links">
        <a href="#/learn/${meta.last}" class="btn btn-quiet">Back to the last lesson</a>
        <a href="#/diploma" class="btn btn-quiet">Quantum School diploma</a>
      </div>
    </div>`;
  const qc = container.querySelector('.grade-quiz-container');
  renderQuiz(qc, data.questions, `grade-${gid}`, {
    quizKey: `grade-${gid}`,
    noSkipGate: true,
    noComplete: true,
    onPass: () => {
      const passes = store.get('schoolGrades') || {};
      if (!passes[gid]) passes[gid] = { passedAt: Date.now() };
      store.set('schoolGrades', passes);
    }
  });
  // Point each wrong answer back to its lesson
  const attempt = (store.get('quizAttempts') || {})[`grade-${gid}`];
  if (attempt && attempt.submitted) addLessonLinks(qc, data.questions);
  qc.addEventListener('click', e => {
    if (e.target.closest('.quiz-submit')) setTimeout(() => addLessonLinks(qc, data.questions), 0);
  });
}

function addLessonLinks(qc, questions) {
  qc.querySelectorAll('.quiz-question').forEach(el => {
    const q = questions[Number(el.dataset.qid)];
    const fb = el.querySelector('.quiz-feedback.incorrect');
    if (q && q.lesson && fb && !fb.querySelector('a')) {
      fb.insertAdjacentHTML('beforeend', ` <a href="#/learn/${q.lesson}">Review the lesson</a>`);
    }
  });
}

export function renderDiploma(container) {
  const ok = { welcome: gradePassed('welcome'), '1': gradePassed('1') };
  const unlocked = ok.welcome && ok['1'];
  if (!unlocked) {
    const row = (gid) => `
      <li class="${ok[gid] ? 'done' : ''}">
        <span class="diploma-check" aria-hidden="true">${ok[gid] ? '✓' : '○'}</span>
        <span>${GRADES[gid].name} quiz ${ok[gid] ? 'passed' : 'not passed yet'}</span>
        ${ok[gid] ? '' : `<a href="#/grade/${gid}" class="btn btn-quiet">Take it</a>`}
      </li>`;
    container.innerHTML = `
      <div class="wrap page-wrap school-page">
        <p class="grade-kicker">Quantum School</p>
        <h1>Your Quantum School diploma</h1>
        <p class="school-intro">Pass the Welcome Day quiz and the Grade 1 quiz, at 70% or better, to unlock a printable diploma with your name on it.</p>
        <ul class="diploma-reqs">${row('welcome')}${row('1')}</ul>
        <p class="school-note">The diploma is a friendly milestone for the Beginner pilot. It is separate from the <a href="#/certificate">course certificate</a>, which needs all 195 lessons and 16 phase tests.</p>
        <a href="#/learn/p00-l01" class="btn btn-primary">Start Welcome Day</a>
      </div>`;
    return;
  }
  const grades = store.get('schoolGrades') || {};
  const when = Math.max(grades.welcome?.passedAt || 0, grades['1']?.passedAt || 0) || Date.now();
  const date = new Date(when).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const name = store.get('diplomaName') || '';
  container.innerHTML = `
    <div class="wrap page-wrap school-page">
      <form class="diploma-form" autocomplete="off">
        <label for="diploma-name">Name on the diploma</label>
        <div class="diploma-form-row">
          <input id="diploma-name" type="text" maxlength="60" value="${escapeHtml(name)}" placeholder="Your name" required>
          <button type="submit" class="btn btn-primary">Save name</button>
          <button type="button" class="btn btn-quiet diploma-print">Print</button>
        </div>
      </form>
      <section class="diploma" aria-label="Quantum School diploma">
        <p class="diploma-school">Quantum School</p>
        <h1 class="diploma-title">Diploma</h1>
        <p class="diploma-line">This is to say that</p>
        <p class="diploma-name">${name ? escapeHtml(name) : 'Your name here'}</p>
        <p class="diploma-line">finished Welcome Day and Grade 1, complex numbers, and passed both end of grade quizzes.</p>
        <p class="diploma-date">${date}</p>
        <p class="diploma-sign">Francesco Andreoli, Quantum from Scratch</p>
        <p class="diploma-note">A milestone for the Beginner pilot, not the course certificate.</p>
      </section>
      <div class="school-links">
        <a href="#/learn/p02-l01" class="btn btn-primary">On to Grade 2</a>
        <a href="#/certificate" class="btn btn-quiet">About the course certificate</a>
      </div>
    </div>`;
  container.querySelector('.diploma-form').addEventListener('submit', e => {
    e.preventDefault();
    const v = container.querySelector('#diploma-name').value.trim().slice(0, 60);
    store.set('diplomaName', v);
    container.querySelector('.diploma-name').textContent = v || 'Your name here';
  });
  container.querySelector('.diploma-print').addEventListener('click', () => window.print());
}
