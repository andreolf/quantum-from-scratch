import '@fontsource-variable/archivo';
import 'katex/dist/katex.min.css';
import './style.css';
import { course, allLessons, full } from './course-data.js';
import { store } from './store.js';
import { $, fmtNum } from './util-dom.js';

const t = course.totals;
const nFull = course.totals.release1Lessons;
window.__qfs = Object.assign(window.__qfs || {}, { labs: {}, store });

// Static home content
$('stats').innerHTML = `
  <div><dt>Phases</dt><dd>16<small> (10 in R1)</small></dd></div>
  <div><dt>Lessons</dt><dd>${t.lessons}<small> (120 in R1)</small></dd></div>
  <div><dt>Fully written</dt><dd data-testid="full-count">${nFull}</dd></div>
  <div><dt>Live labs</dt><dd>9</dd></div>
`;
$('build-info').textContent = `Release 1 · v${course.version} · ${t.release1Phases} phases · ${nFull} lessons`;

// Points pill
const ptsPill = $('pts-pill');
const updPts = () => {
  const s = store.get();
  ptsPill.textContent = `${fmtNum(s.points)} pts`;
  ptsPill.setAttribute('aria-label', `${s.points} points, ${store.streak()} day streak`);
};
store.on(updPts);
updPts();

// Hero 3D - load lazily
let heroStarted = false;
async function startHero() {
  if (heroStarted) return;
  heroStarted = true;
  try {
    const { hero } = await import('./hero.js');
    hero($('hero-canvas'), $('hero-readout'), $('hero-pause'));
  } catch (e) {
    console.warn('hero failed to load', e);
    heroStarted = false;
  }
}

// Phase map
let mapStarted = false;
async function startMap() {
  if (mapStarted) return;
  mapStarted = true;
  try {
    const { phaseMap } = await import('./phasemap.js');
    phaseMap({
      grid: $('phase-grid'),
      search: $('search'),
      status: $('search-status'),
      bar: $('progress-bar'),
      label: $('progress-label'),
      reset: $('reset-progress')
    });
  } catch (e) {
    console.warn('phase map failed to load', e);
  }
}

// Router
const home = $('view-home');
const page = $('view-page');
const app = $('app');
let pageMods = null;
const loadPages = () =>
  pageMods ||
  (pageMods = import('./views/lesson.js')
    .then(m => ({ lesson: m }))
    .catch(e => {
      pageMods = null;
      throw e;
    }));

const HOME_ANCHORS = {
  '#/course': 'course',
  '#/roadmap': 'roadmap',
  '#/method': 'method'
};

function setNav(key) {
  $$('.site-nav a').forEach(a =>
    a.dataset.nav === key
      ? a.setAttribute('aria-current', 'page')
      : a.removeAttribute('aria-current')
  );
}

function showHome(anchor) {
  page.hidden = true;
  page.innerHTML = '';
  home.hidden = false;
  document.title = 'Quantum from Scratch: learn quantum computing by building it';
  setNav(
    anchor === 'course'
      ? 'course'
      : anchor === 'roadmap'
      ? 'roadmap'
      : ''
  );
  startHero();
  startMap();
  if (anchor) {
    requestAnimationFrame(() => {
      document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

let routeSeq = 0;
async function route() {
  const seq = ++routeSeq;
  let hash = location.hash || '#/';
  
  if (!hash.startsWith('#/')) {
    showHome(hash.slice(1));
    return;
  }
  
  const path = hash.slice(2).split('?')[0].replace(/\/$/, '');
  if (path === '' || HOME_ANCHORS['#/' + path]) {
    showHome(HOME_ANCHORS['#/' + path]);
    return;
  }
  
  const [seg, arg] = path.split('/');
  
  // Load page modules
  const mods = await loadPages();
  if (seq !== routeSeq) return; // route changed while loading
  
  home.hidden = true;
  page.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  let title;
  if (seg === 'learn') {
    setNav('course');
    title = await mods.lesson.renderLesson(page, arg);
  } else if (seg === 'roadmap') {
    setNav('roadmap');
    // Render roadmap page
    page.innerHTML = '<div class="lesson-view"><h1>Roadmap</h1><p>Roadmap content coming soon.</p></div>';
    title = 'Roadmap';
  } else if (seg === 'progress') {
    setNav('progress');
    // Render progress page
    const s = store.get();
    page.innerHTML = `<div class="lesson-view"><h1>Progress</h1><p>Points: ${s.points}</p><p>Streak: ${store.streak()} days</p></div>`;
    title = 'Progress';
  } else if (seg === 'verify') {
    setNav('');
    page.innerHTML = '<div class="lesson-view"><h1>Verify Certificate</h1><p>Certificate verification coming soon.</p></div>';
    title = 'Verify Certificate';
  } else {
    showHome();
    return;
  }
  
  document.title = title ? `${title} · Quantum from Scratch` : 'Quantum from Scratch';
  app.focus();
}

window.addEventListener('hashchange', route);
window.addEventListener('load', route);
route();
