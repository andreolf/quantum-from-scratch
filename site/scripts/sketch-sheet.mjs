// Export the hand-drawn Beginner sketches as pictures, for reviewing and sharing.
//
//   node scripts/sketch-sheet.mjs <outDir> [p01 p02 ...]
//
// Writes, for every sketch of the chosen phases (all phases when none given):
//   <outDir>/svg/pNN-lNN.svg      the drawing alone, on a black background
//   <outDir>/png/pNN-lNN.png      the drawing with its caption, as a card
//   <outDir>/sheets/pNN.png       one contact sheet per phase
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, '../src/sketches');
const out = resolve(process.argv[2] || 'sketch-export');
const want = process.argv.slice(3);
const phases = readdirSync(dir).filter(f => /^p\d\d\.js$/.test(f)).map(f => f.slice(0, 3))
  .filter(p => !want.length || want.includes(p)).sort();

for (const d of ['svg', 'png', 'sheets']) mkdirSync(join(out, d), { recursive: true });

const FONT = `'Chalkboard SE','Comic Sans MS','Segoe Print','Bradley Hand',cursive`;
const card = (id, s) => `<figure id="${id}"><div class="id">${id}</div>${s.svg()}<figcaption>${s.caption}</figcaption></figure>`;
const page = (body, cols) => `<!doctype html><meta charset="utf-8"><style>
  body{margin:0;background:#000;color:#fff;font-family:${FONT};padding:16px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:16px}
  figure{margin:0;border:2px solid #333;border-radius:14px;padding:14px 14px 12px;background:#0a0a0a;position:relative}
  svg{display:block;width:100%;height:auto}
  figcaption{text-align:center;color:#EEFF41;font-size:19px;margin-top:8px}
  .id{position:absolute;top:8px;left:12px;font:12px monospace;color:#777}
  body.single .id{display:none}
</style>${body}`;

const browser = await chromium.launch();
let total = 0;
for (const p of phases) {
  const set = (await import(pathToFileURL(join(dir, `${p}.js`)).href)).default;
  const ids = Object.keys(set).sort();
  for (const id of ids) {
    const svg = set[id].svg().replace('<svg ', '<svg style="background:#000" ');
    writeFileSync(join(out, 'svg', `${id}.svg`), svg);
  }
  const sheet = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 1 });
  await sheet.setContent(page(ids.map(id => card(id, set[id])).join(''), 3));
  await sheet.screenshot({ path: join(out, 'sheets', `${p}.png`), fullPage: true });
  await sheet.close();
  const one = await browser.newPage({ viewport: { width: 760, height: 500 }, deviceScaleFactor: 2 });
  await one.setContent(page(ids.map(id => card(id, set[id])).join(''), 1).replace('<body', '<body').replace('</style>', 'body{display:block}figure{margin-bottom:16px}.id{display:none}</style>'));
  for (const id of ids) await one.locator(`#${id}`).screenshot({ path: join(out, 'png', `${id}.png`) });
  await one.close();
  total += ids.length;
  console.log(`${p}: ${ids.length} sketches`);
}
// The landing-page drawings and Qubie's moods, when exporting everything.
if (!want.length) {
  const { MYTHS } = await import(pathToFileURL(join(here, '../src/fun.js')).href);
  const { qubie, frame, text } = await import(pathToFileURL(join(dir, 'kit.js')).href);
  const moods = ['happy', 'curious', 'unsure', 'wow', 'smug', 'sleepy', 'sad', 'dizzy'];
  const extra = {
    'home-myth-1': { svg: MYTHS[0].svg, caption: `${MYTHS[0].verdict}. ${MYTHS[0].truth}` },
    'home-myth-2': { svg: MYTHS[1].svg, caption: `${MYTHS[1].verdict}. ${MYTHS[1].truth}` },
    'home-myth-3': { svg: MYTHS[2].svg, caption: `${MYTHS[2].verdict}. ${MYTHS[2].truth}` },
    'qubie-moods': {
      caption: 'Qubie, the course mascot, in all eight moods.',
      svg: () => frame(moods.map((m, i) => qubie(75 + (i % 4) * 110, 75 + Math.floor(i / 4) * 115, 0.9, m) + text(75 + (i % 4) * 110, 122 + Math.floor(i / 4) * 115, m, { size: 14 })).join('')),
    },
  };
  const ids = Object.keys(extra);
  for (const id of ids) writeFileSync(join(out, 'svg', `${id}.svg`), extra[id].svg().replace('<svg ', '<svg style="background:#000" '));
  const pg = await browser.newPage({ viewport: { width: 760, height: 500 }, deviceScaleFactor: 2 });
  await pg.setContent(page(ids.map(id => card(id, extra[id])).join(''), 1).replace('</style>', 'body{display:block}figure{margin-bottom:16px}.id{display:none}</style>'));
  for (const id of ids) await pg.locator(`#${id}`).screenshot({ path: join(out, 'png', `${id}.png`) });
  await pg.close();
  total += ids.length;
  console.log(`landing page: ${ids.length} drawings`);
}
await browser.close();
console.log(`${total} sketches written to ${out}`);
