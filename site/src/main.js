import './style.css';
import { store } from './store.js';
import { router } from './router.js';
import { renderHome, cleanupHome } from './views/home.js';
import { renderLesson, cleanupLesson } from './views/lesson.js';
import { renderCourse } from './views/course.js';
import { renderRoadmap } from './views/roadmap.js';
import { renderGlossary } from './views/glossary.js';
import { renderProgress } from './views/progress.js';
import { renderVerify } from './views/verify.js';
import { renderResources } from './views/resources.js';
import { renderCertificate, renderStageCertificate } from './certificate.js';
import { showOnboarding } from './onboarding.js';
import { renderPhaseTestView } from './views/phase-test.js';
import { render404 } from './views/404.js';
import { renderTestOut } from './views/test-out.js';
import { TEST_OUTS } from './course.js';
import { POSTHOG_KEY, POSTHOG_SITES } from './posthog-config.js';
import { analyticsOff } from './optout.js';
import { routeFromPath } from './prerender-route.js';
import { initTheme } from './theme.js';
import { logEvent } from './events.js';

// Opened at a static page such as /learn/p03-l05/ (see scripts/seo/prerender.mjs):
// show that route. The address becomes the usual hash address without a reload,
// so everything below, and every relative URL, works as it does on the home page.
const staticRoute = routeFromPath(location.pathname, import.meta.env.BASE_URL);
if (staticRoute) {
  const hash = location.hash.startsWith('#/') ? location.hash : '#' + staticRoute;
  history.replaceState(history.state, '', import.meta.env.BASE_URL + location.search + hash);
}
// Static pages keep the home view's markup in a <template>, so its text is not
// repeated on every page. Put it back where the home view expects it.
const parkedHome = document.getElementById('view-home-tpl');
if (parkedHome) {
  document.getElementById('view-home').append(parkedHome.content);
  parkedHome.remove();
}

// Utility: Get scroll behavior based on user preference
export function scrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

// Scroll restoration system
history.scrollRestoration = 'manual';

// Persistent scroll position map
const getScrollPositions = () => JSON.parse(sessionStorage.getItem('qfs-scroll') || '{}');
const saveScrollPositions = (pos) => sessionStorage.setItem('qfs-scroll', JSON.stringify(pos));

let pos = getScrollPositions();
let currentKey = null;
let isRouting = false;
let rafId = null;

// Throttled scroll saver with rAF
function saveCurrentScroll() {
  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    if (!isRouting && currentKey) {
      pos[currentKey] = window.scrollY;
      saveScrollPositions(pos);
    }
    rafId = null;
  });
}

window.addEventListener('scroll', saveCurrentScroll, { passive: true });
window.addEventListener('pagehide', () => {
  if (currentKey && !isRouting) {
    pos[currentKey] = window.scrollY;
    saveScrollPositions(pos);
  }
});
window.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && currentKey && !isRouting) {
    pos[currentKey] = window.scrollY;
    saveScrollPositions(pos);
  }
});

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
  let hash = location.hash;
  
  // Redirect #/lesson/ to #/learn/ (replace history so Back doesn't bounce)
  if (hash.startsWith('#/lesson/')) {
    const lessonId = hash.replace('#/lesson/', '');
    const newHash = `#/learn/${lessonId}`;
    history.replaceState(history.state, '', newHash);
    hash = newHash;
  }
  
  // The old self-check lessons are optional test-outs now
  const selfCheck = /^#\/learn\/(p0[12]-l01)$/.exec(hash);
  if (selfCheck && TEST_OUTS[selfCheck[1]]) {
    const newHash = `#/test-out/${TEST_OUTS[selfCheck[1]].slug}`;
    history.replaceState(history.state, '', newHash);
    hash = newHash;
  }
  
  // Ignore hashes that don't start with #/ (like skip links)
  if (hash && !hash.startsWith('#/')) {
    isRouting = false;
    return;
  }
  
  const path = hash.slice(1) || '/';
  const homeView = document.getElementById('view-home');
  const pageView = document.getElementById('view-page');
  
  // Hide both views immediately to prevent flash and clamp scroll events
  homeView.hidden = true;
  pageView.hidden = true;
  
  // Clean up previous lesson if any
  cleanupLesson();
  
  // Clean up home hero if leaving home
  if (path !== '/' && path !== '') {
    cleanupHome();
  }
  
  updateNav();
  
  // Determine target scroll position: new navigation = 0, back/forward = saved position
  let key = history.state?.key;
  let target = 0;
  
  if (!key) {
    // NEW navigation: create key and set target to 0
    key = crypto.randomUUID();
    history.replaceState({ ...history.state, key }, '');
    target = 0;
  } else {
    // Back, forward, or reload: restore saved position
    target = pos[key] ?? 0;
  }
  
  // Render the new view
  if (path === '/' || path === '') {
    homeView.hidden = false;
    renderHome();
  } else if (path.startsWith('/learn/')) {
    pageView.style.minHeight = '100vh';
    pageView.hidden = false;
    const lessonId = path.split('/')[2];
    await renderLesson(lessonId, pageView);
    pageView.style.minHeight = '';
  } else if (path === '/course') {
    homeView.hidden = true;
    pageView.hidden = false;
    await renderCourse(pageView);
  } else if (path === '/glossary' || path.startsWith('/glossary/')) {
    homeView.hidden = true;
    pageView.hidden = false;
    renderGlossary(pageView, path.split('/')[2]);
  } else if (path === '/cast') {
    homeView.hidden = true;
    pageView.hidden = false;
    const { renderCast } = await import('./views/cast.js');
    renderCast(pageView);
  } else if (path === '/diagrams') {
    homeView.hidden = true;
    pageView.hidden = false;
    const { renderDiagrams } = await import('./views/diagrams.js');
    renderDiagrams(pageView);
  } else if (path === '/engineer') {
    homeView.hidden = true;
    pageView.hidden = false;
    const { renderEngineer } = await import('./views/engineer.js');
    renderEngineer(pageView);
  } else if (path === '/hire' || path.startsWith('/hire/')) {
    homeView.hidden = true;
    pageView.hidden = false;
    const { renderHire } = await import('./views/hire.js');
    renderHire(pageView, path.split('/')[2]);
  } else if (path === '/jobs' || path.startsWith('/jobs/')) {
    homeView.hidden = true;
    pageView.hidden = false;
    const { renderJobs, renderJob } = await import('./views/jobs.js');
    const seg = path.split('/');
    if (seg[2] === 'j' && seg[3]) await renderJob(pageView, decodeURIComponent(seg[3]));
    else await renderJobs(pageView, seg[2]);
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
  } else if (path.startsWith('/test-out/')) {
    homeView.hidden = true;
    pageView.hidden = false;
    await renderTestOut(pageView, path.split('/')[2]);
  } else if (path.startsWith('/certificate/stage/')) {
    homeView.hidden = true;
    pageView.hidden = false;
    await renderStageCertificate(pageView, path.split('/')[3]);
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
    // 404: unknown route
    pageView.hidden = false;
    render404(pageView);
  }
  
  // The static copy of the page (for search engines and for the moment before
  // the app starts) has done its job once the real view is on screen.
  document.getElementById('prerender')?.remove();

  // Wait for content to settle
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  
  // Apply target scroll position
  window.scrollTo({ top: target, behavior: 'instant' });
  
  // Update currentKey and re-enable scroll listener
  currentKey = key;
  
  // Focus h1 and set page title - use visible view
  // Skip focus on initial page load to allow "Skip to content" to be first
  const isInitialLoad = !document.body.hasAttribute('data-routed');
  
  const visibleView = document.querySelector('#app .view:not([hidden])');
  const h1 = visibleView?.querySelector('h1');
  
  if (h1 && h1.offsetParent !== null) {
    // Only move focus on navigation, not initial load
    if (!isInitialLoad) {
      h1.setAttribute('tabindex', '-1');
      h1.focus({ preventScroll: true });
    }
    // Mark that we've routed at least once
    document.body.setAttribute('data-routed', 'true');
    let title = h1.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (title !== 'Quantum from Scratch') {
      document.title = title + ' · Quantum from Scratch';
    } else {
      document.title = 'Quantum from Scratch';
    }
  } else {
    document.title = 'Quantum from Scratch';
  }
  
  // Re-enable scroll listener on next frame
  requestAnimationFrame(() => {
    isRouting = false;
  });
}

// Deduplicate router calls (hashchange and popstate can both fire)
let routeDebounceTimer = null;
function scheduleRoute() {
  if (routeDebounceTimer) clearTimeout(routeDebounceTimer);
  isRouting = true;
  routeDebounceTimer = setTimeout(() => {
    routeDebounceTimer = null;
    route();
  }, 0);
}

window.addEventListener('hashchange', scheduleRoute);

// Cookieless Vercel Web Analytics, only in Vercel builds (see vite.config.js).
// Routes live in the hash, so each hash change is sent as its own page view.
// Either can be switched off for one browser with ?analytics=off (see optout.js).
const counted = !analyticsOff();
if (counted && __VERCEL_ANALYTICS__) {
  import('./analytics.js').then((m) => m.initAnalytics()).catch(() => {});
}

// Cookieless PostHog, only on the real site and only once a project key is set.
if (counted && POSTHOG_KEY && POSTHOG_SITES.includes(location.hostname)) {
  import('./posthog.js').then((m) => m.initPostHog()).catch(() => {});
}
window.addEventListener('popstate', scheduleRoute);

window.addEventListener('load', () => {
  // Initialize key on first load if missing
  if (!history.state?.key) {
    history.replaceState({ key: crypto.randomUUID() }, '');
  }
  
  // Handle skip link - no hash change, just focus and scroll
  const skipLink = document.getElementById('skip-link');
  if (skipLink) {
    const handleSkip = (e) => {
      e.preventDefault();
      const app = document.getElementById('app');
      if (app) {
        app.scrollIntoView({ behavior: scrollBehavior() });
        app.focus();
      }
    };
    skipLink.addEventListener('click', handleSkip);
  }
  
  // Handle logo click on home page - scroll to top
  // Header and footer logos: on the home page, scroll back to the top instead of doing nothing
  document.querySelectorAll('#logo-link, .foot-brand').forEach((logoLink) => {
    logoLink.addEventListener('click', (e) => {
      if (location.hash === '' || location.hash === '#' || location.hash === '#/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      }
    });
  });
  
  // A link to the page already on screen changes nothing, so the reader stays
  // wherever they were (often at the footer). Take them to the top instead.
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    if (!a.hash.startsWith('#/') || a.href !== location.href) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
    const h1 = [...document.querySelectorAll('main h1')].find((h) => h.offsetParent);
    if (h1) { if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  });

  initTheme((theme) => logEvent('Theme chosen', { theme }));
  route();
  showOnboarding();
  // Skipped on the jobs and career pages (see onboarding.js), so ask again on
  // each move until it has been shown.
  window.addEventListener('hashchange', showOnboarding);
});
