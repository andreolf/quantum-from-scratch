import './style.css';
import { store } from './store.js';
import { router } from './router.js';
import { renderHome } from './views/home.js';
import { renderLesson } from './views/lesson.js';
import { renderCourse } from './views/course.js';
import { renderRoadmap } from './views/roadmap.js';
import { renderProgress } from './views/progress.js';
import { renderVerify } from './views/verify.js';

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
  const path = location.hash.slice(1) || '/';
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
    renderCourse(pageView);
  } else if (path === '/roadmap') {
    homeView.hidden = true;
    pageView.hidden = false;
    renderRoadmap(pageView);
  } else if (path === '/progress') {
    homeView.hidden = true;
    pageView.hidden = false;
    renderProgress(pageView);
  } else if (path === '/verify') {
    homeView.hidden = true;
    pageView.hidden = false;
    renderVerify(pageView);
  } else {
    homeView.hidden = false;
    pageView.hidden = true;
    renderHome();
  }
  
  document.getElementById('app').focus();
}

window.addEventListener('hashchange', route);
window.addEventListener('load', route);
