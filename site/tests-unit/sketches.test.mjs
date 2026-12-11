// Every lesson with a Beginner text has a hand-drawn sketch, and every sketch
// is well-formed: alt text, a short plain caption, and an SVG that stays plain.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const lessonsDir = join(here, '../../lessons');
const sketchDir = join(here, '../src/sketches');

const all = {};
for (const f of readdirSync(sketchDir).filter(f => /^p\d\d\.js$/.test(f))) {
  const set = (await import(pathToFileURL(join(sketchDir, f)).href)).default;
  for (const [id, s] of Object.entries(set)) {
    assert.equal(id.slice(0, 3), f.slice(0, 3), `${id} is in the wrong file ${f}`);
    all[id] = s;
  }
}

test('every lesson with a Beginner text has a sketch', () => {
  const missing = readdirSync(lessonsDir).filter(f => /^p\d\d-l\d\d\.md$/.test(f))
    .filter(f => /^## Like I'm 5/m.test(readFileSync(join(lessonsDir, f), 'utf8')))
    .map(f => f.replace('.md', '')).filter(id => !all[id]);
  assert.deepEqual(missing, []);
});

test('sketches have alt text, a short plain caption and a tidy drawing', () => {
  const problems = [];
  for (const [id, s] of Object.entries(all)) {
    const svg = s.svg();
    if (!s.alt || s.alt.length < 25) problems.push(`${id}: alt too short`);
    if (!s.caption || s.caption.length > 90) problems.push(`${id}: caption missing or over 90 characters`);
    if (/[$\\|⟩]/.test(s.caption + s.alt)) problems.push(`${id}: formula characters in caption or alt`);
    if (!svg.startsWith('<svg viewBox="0 0 480 250"')) problems.push(`${id}: not drawn with frame()`);
    if (/undefined|NaN|\[object/.test(svg)) problems.push(`${id}: broken value in SVG`);
    if (/<script|<image|<foreignObject|href=/i.test(svg)) problems.push(`${id}: only plain shapes are allowed`);
    for (const m of svg.matchAll(/font-size="([\d.]+)"/g)) if (Number(m[1]) < 13) { problems.push(`${id}: text smaller than 13`); break; }
    const colours = new Set([...svg.matchAll(/(?:stroke|fill)="(#[0-9a-fA-F]{3,8})"/g)].map(m => m[1].toLowerCase()));
    for (const c of colours) if (!['#fff', '#eeff41', '#ff6b81', '#9a9a9a', '#000', '#0a0a0a'].includes(c)) problems.push(`${id}: colour ${c} is outside the palette`);
  }
  assert.deepEqual(problems, []);
});
