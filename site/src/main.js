import './style.css';
import { store } from './store.js';
import { router } from './router.js';
import { renderHome } from './views/home.js';
import { renderLesson, cleanupLesson } from './views/lesson.js';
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
let isRouting = false;

window.addEventListener('scroll', () => {
  if (isRouting) return; // Ignore scroll events during routing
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
  if (pill) pill.textContent = `${pts} points`;
}

async function route() {
  const hash = location.hash;
  
  // Ignore hashes that don't start with #/ (like skip links)
  if (hash && !hash.startsWith('#/')) return;
  
  // Save scroll position for CURRENT key before doing anything
  const oldKey = getKey();
  if (oldKey) {
    scrollPositions[oldKey] = window.scrollY;
    sessionStorage.setItem('qfs-scroll', JSON.stringify(scrollPositions));
  }
  
  // Block scroll listener during routing
  isRouting = true;
  
  // Assign new key for new navigations
  const isNewNavigation = !oldKey;
  if (isNewNavigation) {
    history.replaceState({ k: crypto.randomUUID() }, '');
  }
  
  const path = hash.slice(1) || '/';
  const homeView = document.getElementById('view-home');
  const pageView = document.getElementById('view-page');
  
  // Clean up previous lesson if any
  cleanupLesson();
  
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
  
  // Let DOM settle before scrolling and focusing
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Restore scroll position or scroll to top for new navigations
  const newKey = getKey();
  const savedPosition = scrollPositions[newKey];
  window.scrollTo(0, savedPosition ?? 0);
  
  // Re-enable scroll listener after DOM and scroll settle
  setTimeout(() => { isRouting = false; }, 150);
  
  // Focus h1 and set page title - use visible view
  const visibleView = document.querySelector('#app .view:not([hidden])');
  const h1 = visibleView?.querySelector('h1');
  
  if (h1 && h1.offsetParent !== null) {
    h1.setAttribute('tabindex', '-1');
    h1.focus({ preventScroll: true });
    // Handle br tags by replacing them with spaces in innerHTML, then get text
    let title = h1.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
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
