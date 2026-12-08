import path from 'path';
import { fileURLToPath } from 'url';
import pkg from '../../site/node_modules/@playwright/test/index.js';
const { chromium } = pkg;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const B = 'http://127.0.0.1:8080/docs/';
export const LESSONS_DIR = path.join(__dirname, '../../docs/lessons');
export { chromium };

export async function ctx(browser, w, state) {
  const mob = w < 500;
  const c = await browser.newContext({ 
    viewport: { width: w, height: mob ? 800 : 900 }, 
    deviceScaleFactor: mob ? 2 : 1, 
    isMobile: mob, 
    hasTouch: mob 
  });
  const s = Object.assign({ 
    depthLevel: 'standard', 
    completedLessons: {}, 
    quizScores: {}, 
    totalPoints: 0, 
    streak: 0, 
    lastVisit: null, 
    certificates: [], 
    hasSeenOnboarding: true 
  }, state || {});
  
  await c.addInitScript(st => { 
    if (!sessionStorage.getItem('qa-init')) { 
      localStorage.setItem('quantum-from-scratch', JSON.stringify(st)); 
      localStorage.setItem('qfs-onboarding-seen','1'); 
      sessionStorage.setItem('qa-init', '1'); 
    } 
  }, s);
  
  return c;
}

export function attach(page) {
  const errs = [];
  page.on('console', m => { 
    if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 300)); 
  });
  page.on('pageerror', e => errs.push('pageerror: ' + e.message.slice(0, 300)));
  page.on('response', r => { 
    if (r.status() >= 400) errs.push(`HTTP ${r.status()} ${r.url()}`); 
  });
  page.on('requestfailed', r => { 
    const u = r.url(); 
    if (!/youtube|ytimg|google|doubleclick|gstatic/.test(u)) {
      errs.push(`FAILED ${u} ${r.failure()?.errorText}`); 
    }
  });
  return errs;
}

export async function overflow(page) {
  return page.evaluate(() => {
    const W = document.documentElement.clientWidth;
    const sw = document.documentElement.scrollWidth;
    const bodySW = document.body.scrollWidth;
    const desc = el => (el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '')).slice(0, 70);
    const offenders = [], clipped = [];
    
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      
      if (r.right > W + 1 && cs.position !== 'fixed' && !el.closest('.skip')) {
        let p = el.parentElement, legit = false, clipBy = null;
        while (p && p !== document.body) { 
          const pc = getComputedStyle(p); 
          if (/(auto|scroll)/.test(pc.overflowX)) { legit = true; break; } 
          if (/(hidden|clip)/.test(pc.overflowX)) { clipBy = p; break; } 
          p = p.parentElement; 
        }
        if (clipBy) clipped.push(desc(el) + ' r=' + Math.round(r.right) + ' clippedBy ' + desc(clipBy));
        else if (!legit) offenders.push(desc(el) + ' r=' + Math.round(r.right));
      }
      
      if (/(hidden|clip)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0 && !el.matches('.katex *, .skip')) {
        clipped.push(desc(el) + ` hides ${el.scrollWidth - el.clientWidth}px (sw ${el.scrollWidth}/cw ${el.clientWidth})`);
      }
    }
    
    const htmlOX = getComputedStyle(document.documentElement).overflowX;
    const bodyOX = getComputedStyle(document.body).overflowX;
    return { W, sw, bodySW, htmlOX, bodyOX, offenders: [...new Set(offenders)].slice(0, 10), clipped: [...new Set(clipped)].slice(0, 10) };
  });
}

export async function go(page, hash, wait = 1200) {
  await page.goto(B + hash, { waitUntil: 'networkidle' }).catch(e => console.log('goto err', e.message));
  await page.waitForTimeout(wait);
}
