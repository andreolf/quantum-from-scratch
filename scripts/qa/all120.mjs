import { chromium, ctx, attach, overflow, go, B, LESSONS_DIR } from './common.mjs';
import fs from 'fs';
import path from 'path';

const ids = fs.readdirSync(LESSONS_DIR).map(f => f.replace('.json', '')).sort();
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

const widths = process.argv.slice(2).map(Number);
const W_LIST = widths.length ? widths : [360, 390, 1280];

let totalFlags = 0;

for (const W of W_LIST) {
  console.log(`\n=== Testing at ${W}px ===\n`);
  
  const c = await ctx(browser, W);
  const page = await c.newPage();
  const errs = attach(page);
  
  for (const id of ids) {
    errs.length = 0;
    await go(page, '#/learn/' + id, 600);
    
    for (const d of ['standard', 'like5', 'deeper']) {
      if (d !== 'standard') { 
        await page.click(`.depth-switcher [data-depth="${d}"]`).catch(() => {}); 
        await page.waitForTimeout(500); 
      } else { 
        await page.waitForSelector('.lesson-body', { timeout: 5000 }).catch(() => {}); 
      }
      
      const info = await page.evaluate(() => {
        const body = document.querySelector('.lesson-body');
        const h1 = document.querySelector('.lesson-head h1')?.textContent || '';
        if (!body) return { h1, missing: true };
        
        const raw = [], rawTex = [];
        const tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = tw.nextNode())) {
          if (n.parentElement.closest('.katex, pre, code, script, style')) continue;
          const t = n.textContent;
          if (t.includes('$')) raw.push(t.trim().slice(0, 120));
          const m = t.match(/\\(frac|rangle|langle|sqrt|begin|end|pi|theta|psi|phi|alpha|beta|cdot|otimes|dagger|mathbb|mathrm|text|left|right|sum|ket|bra)\b|\^\{|_\{/);
          if (m) rawTex.push(t.trim().slice(0, 120));
        }
        
        const codeKatex = [...body.querySelectorAll('pre .katex, code .katex')].length;
        const katexErr = [...body.querySelectorAll('.katex-error')].map(e => e.getAttribute('title')?.slice(0, 100) || e.textContent.slice(0, 60));
        const objObj = body.innerHTML.includes('[object Object]');
        const labErr = [...body.querySelectorAll('.lab-error')].length;
        const katexCount = body.querySelectorAll('.katex').length;
        const len = body.innerText.length;
        const placeholders = (body.innerText.match(/QFSMATH(INL|DSP)\d+|__MATH_(?:INLINE|DISPLAY)_\d+__/g) || []).length;
        const hasRawMath = body.textContent.match(/\$[^\$\n]{2,}\$/);
        
        return { placeholders, h1, raw, rawTex, codeKatex, katexErr, objObj, labErr, katexCount, len, hasRawMath: !!hasRawMath };
      });
      
      info.ov = await overflow(page);
      
      const flags = [];
      if (info.missing) flags.push(`${d}:MISSING`);
      if (info.placeholders) flags.push(`${d}:PLACEHOLDERx${info.placeholders}`);
      if (info.raw?.length) flags.push(`${d}:raw$x${info.raw.length}`);
      if (info.rawTex?.length) flags.push(`${d}:rawTeX x${info.rawTex.length}`);
      if (info.katexErr?.length) flags.push(`${d}:katexErr x${info.katexErr.length}`);
      if (info.codeKatex) flags.push(`${d}:katexInCode x${info.codeKatex}`);
      if (info.objObj) flags.push(`${d}:[object Object]`);
      if (info.labErr) flags.push(`${d}:labErr`);
      if (info.ov.sw > info.ov.W) flags.push(`${d}:OVERFLOW ${info.ov.sw}/${info.ov.W}`);
      
      const cl = info.ov.clipped.filter(x => !/katex-mathml|foot-h|svg|path/.test(x));
      if (cl.length) flags.push(`${d}:CLIPPED ${cl.length}`);
      
      // Check for math in source but zero KaTeX rendered
      const sourceFile = path.join(LESSONS_DIR, `${id}.json`);
      if (fs.existsSync(sourceFile)) {
        const lesson = JSON.parse(fs.readFileSync(sourceFile, 'utf8'));
        const depthContent = lesson[d] || '';
        const hasMathInSource = depthContent.includes('$');
        if (hasMathInSource && info.katexCount === 0 && d === 'standard') {
          flags.push(`${d}:NO_KATEX_RENDERED`);
        }
      }
      
      if (flags.length) {
        console.log(`${id} ${W}px ${d}: ${flags.join(' | ')}`);
        totalFlags++;
      }
    }
    
    await page.click('.depth-switcher [data-depth="standard"]').catch(() => {});
  }
  
  await c.close();
}

await browser.close();

console.log(`\n=== QA Summary ===`);
console.log(`Total flags: ${totalFlags}`);
process.exit(totalFlags > 0 ? 1 : 0);
