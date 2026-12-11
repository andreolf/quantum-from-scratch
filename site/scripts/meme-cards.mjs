// Export the character cards as PNG images, for sharing.
//
//   node scripts/meme-cards.mjs [outDir]      default: public/cards
//
// Writes <outDir>/<slug>.png for each card. With --sheet also all-cards.png.
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { CARDS, cardSvg } from '../src/cards.js';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const sheet = process.argv.includes('--sheet');
const out = resolve(args[0] || join(here, '../public/cards'));
mkdirSync(out, { recursive: true });

const html = `<!doctype html><meta charset="utf-8"><style>
  body{margin:0;background:#e9e9e9;padding:24px;display:grid;grid-template-columns:repeat(4,520px);gap:24px;width:max-content}
  .card{width:520px;box-sizing:border-box;background:#fff;border-radius:28px;padding:40px 30px 26px;color:#111;font-family:Archivo,'Helvetica Neue',Helvetica,Arial,sans-serif;text-align:center}
  h2{margin:0 0 4px;font-size:38px;font-weight:800;letter-spacing:-0.015em;display:flex;align-items:center;justify-content:center;gap:14px}
  h2 i{width:38px;height:38px;border-radius:50%;background:#EEFF41;border:3px solid #111;box-sizing:border-box;display:inline-block;position:relative}
  h2 i::before{content:'';position:absolute;inset:6px;border-radius:50%;border:3px solid #111}
  h2 i::after{content:'';position:absolute;inset:13px;border-radius:50%;background:#111}
  svg{display:block;width:100%;height:auto}
  p{margin:14px 10px 0;font-size:25px;line-height:1.36;min-height:104px}
  small{display:block;margin-top:12px;color:#8a8a8a;font-size:14px;letter-spacing:0.04em}
</style>${CARDS.map((c, i) => `<div class="card" id="${c.slug}"><h2><i></i>${c.title}</h2>${cardSvg(c, i)}<p>${c.quote}</p><small>quantumfromscratch.com</small></div>`).join('')}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 2224, height: 1200 }, deviceScaleFactor: 1.5 });
await page.setContent(html);
for (const c of CARDS) await page.locator(`#${c.slug}`).screenshot({ path: join(out, `${c.slug}.png`) });
if (sheet) await page.screenshot({ path: join(out, 'all-cards.png'), fullPage: true, scale: 'css' });
await browser.close();
console.log(`${CARDS.length} cards written to ${out}`);
