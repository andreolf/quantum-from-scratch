import './style.css';
import { store } from './store.js';
import { router } from './router.js';
import { renderHome } from './views/home.js';
import { renderLesson } from './views/lesson.js';
import { renderCourse } from './views/course.js';
import { renderRoadmap } from './views/roadmap.js';
import { renderProgress } from './views/progress.js';
import { renderVerify } from './views/verify.js';
import { renderResources } from './views/resources.js';
import { renderCertificate } from './certificate.js';
import { showOnboarding } from './onboarding.js';
import { renderPhaseTestView } from './views/phase-test.js';

// Scroll restoration system
history.scrollRestoration = 'manual';
const getKey = () => history.state?.k;
if (!getKey()) history.replaceState({ k: crypto.randomUUID() }, '');

const scrollPositions = JSON.parse(sessionStorage.getItem('qfs-scroll') || '{}');

window.addEventListener('scroll', () => {
  const key = getKey();
  if (key) {
    scrollPositions[key] = window.scrollY;
    sessionStorage.setItem('qfs-scroll', JSON.stringify(scrollPositions));
  }
}, { passive: true });

function updateNav() {
  const path = location.hash.slice(1) || '/';
  document.querySelectorAll('[data-nav]').forEach(a => {
    const key = a.getAttribute('data-nav');
    a.classList.toggle('active', path.startsWith(`/${key}`));
  });
  
  const pts = store.get('totalPoints') || 0;
  const pill = document.getElementById('pts-pill');
  if (pill) pill.textContent = `${pts} pts`;
}

async function route() {
  const hash = location.hash;
  
  // Ignore hashes that don't start with #/ (like skip links)
  if (hash && !hash.startsWith('#/')) return;
  
  // Assign new key for new navigations
  if (!getKey()) {
    history.replaceState({ k: crypto.randomUUID() }, '');
  }
  
  const path = hash.slice(1) || '/';
  const homeView = document.getElementById('view-home');
  const pageView = document.getElementById('view-page');
  
  updateNav();
  
  if (path === '/' || path === '') {
    homeView.hidden = false;
    pageView.hidden = true;
    renderHome();
  } else if (path.startsWith('/learn/')) {
    homeView.hidden = true;
    pageView.hidden = false;
    const lessonId = path.split('/')[2];
    await renderLesson(lessonId, pageView);
  } else if (path === '/course') {
    homeView.hidden = true;
    pageView.hidden = false;
    await renderCourse(pageView);
  } else if (path === '/roadmap') {
    homeView.hidden = true;
    pageView.hidden = false;
    renderRoadmap(pageView);
  } else if (path === '/progress') {
    homeView.hidden = true;
    pageView.hidden = false;
    renderProgress(pageView);
  } else if (path.startsWith('/verify')) {
    homeView.hidden = true;
    pageView.hidden = false;
    await renderVerify(pageView);
  } else if (path === '/certificate') {
    homeView.hidden = true;
    pageView.hidden = false;
    await renderCertificate(pageView);
  } else if (path.startsWith('/resources/')) {
    homeView.hidden = true;
    pageView.hidden = false;
    const phaseId = parseInt(path.split('/')[2]);
    renderResources(pageView, phaseId);
  } else if (path.startsWith('/test/')) {
    homeView.hidden = true;
    pageView.hidden = false;
    const phaseNum = path.split('/')[2].replace('p', '');
    await renderPhaseTestView(pageView, parseInt(phaseNum));
  } else {
    homeView.hidden = false;
    pageView.hidden = true;
    renderHome();
  }
  
  // Restore scroll position or scroll to top
  const savedPosition = scrollPositions[getKey()];
  window.scrollTo(0, savedPosition ?? 0);
  
  // Focus h1 and set page title
  const h1 = document.querySelector('#view-page h1:not([hidden]), #view-home h1');
  if (h1) {
    h1.setAttribute('tabindex', '-1');
    h1.focus({ preventScroll: true });
    // Handle br tags and normalize whitespace
    let title = h1.textContent.replace(/\s+/g, ' ').trim();
    if (title !== 'Quantum from Scratch') {
      document.title = title + ' · Quantum from Scratch';
    } else {
      document.title = 'Quantum from Scratch';
    }
  } else {
    document.title = 'Quantum from Scratch';
  }
}

window.addEventListener('hashchange', route);
window.addEventListener('load', () => {
  route();
  showOnboarding();
});
