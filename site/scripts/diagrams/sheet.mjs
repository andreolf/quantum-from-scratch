// Contact sheet of previews for review: node scripts/diagrams/sheet.mjs pNN [pNN...]
// Writes scripts/diagrams/preview/sheet-<phases>-<n>.png, four drawings per sheet.
import { chromium } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const phases = process.argv.slice(2);
const ids = [];
for (const p of phases) for (const s of (await import(pathToFileURL(join(here, 'specs', p + '.mjs')))).default) ids.push(s);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1620, height: 1060 } });
for (let i = 0; i < ids.length; i += 4) {
  const cells = ids.slice(i, i + 4).map((s) => `<div><img src="data:image/svg+xml;base64,${readFileSync(join(here, '../../public/diagrams', s.id + '.svg')).toString('base64')}"><p>${s.lesson} · ${s.id} — ${s.caption}</p></div>`).join('');
  await pg.setContent(`<style>body{margin:0;background:#333;display:grid;grid-template-columns:800px 800px;gap:10px;padding:5px;font:13px sans-serif;color:#fff}img{width:800px;display:block}p{margin:2px 4px 6px}</style>${cells}`);
  await pg.waitForTimeout(400);
  const out = join(here, 'preview', `sheet-${phases.join('-')}-${i / 4 + 1}.png`);
  await pg.screenshot({ path: out, fullPage: true }); console.log(out);
}
await b.close();
