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
  body{margin:0;background:#000;padding:24px;display:grid;grid-template-columns:repeat(4,520px);gap:24px;width:max-content}
  .card{width:520px;box-sizing:border-box;background:#0b0b0b;border:2px solid #2a2a2a;border-radius:28px;padding:34px 30px 26px;color:#fff;font-family:Archivo,'Helvetica Neue',Helvetica,Arial,sans-serif;text-align:center}
  h2{margin:0 0 6px;font-size:34px;font-weight:800;letter-spacing:-0.01em;display:flex;align-items:center;justify-content:center;gap:12px}
  h2 i{width:26px;height:26px;border-radius:50%;border:4px solid #EEFF41;box-sizing:border-box;display:inline-block;position:relative}
  h2 i::after{content:'';position:absolute;inset:5px;border-radius:50%;background:#EEFF41}
  svg{display:block;width:100%;height:auto}
  p{margin:10px 6px 0;font-size:23px;line-height:1.38;min-height:96px}
  small{display:block;margin-top:14px;color:#777;font-size:14px;letter-spacing:0.04em}
</style>${CARDS.map((c, i) => `<div class="card" id="${c.slug}"><h2><i></i>${c.title}</h2>${cardSvg(c, i)}<p>${c.quote}</p><small>quantumfromscratch.com</small></div>`).join('')}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 2224, height: 1200 }, deviceScaleFactor: 1.5 });
await page.setContent(html);
for (const c of CARDS) await page.locator(`#${c.slug}`).screenshot({ path: join(out, `${c.slug}.png`) });
if (sheet) await page.screenshot({ path: join(out, 'all-cards.png'), fullPage: true, scale: 'css' });
await browser.close();
console.log(`${CARDS.length} cards written to ${out}`);
