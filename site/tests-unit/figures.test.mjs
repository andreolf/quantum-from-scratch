// Advanced mode visuals: every Advanced (Standard) lesson in the pilot has a
// visual, and every inline figure is an accessible, brand-styled SVG.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const dir = path.join(root, 'docs/lessons');
const lessons = fs.readdirSync(dir).filter(f => /^p\d\d-l\d\d\.json$/.test(f))
  .map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const VISUAL = /<svg|<img|<figure|<iframe|id="[a-z0-9-]+-lab"/;
const pilot = [...Array(7)].map((_, i) => `p00-l0${i + 1}`).concat([...Array(11)].map((_, i) => `p01-l${String(i + 1).padStart(2, '0')}`));

test('all 18 pilot lessons have a visual in Advanced', () => {
  for (const id of pilot) {
    const l = lessons.find(x => x.id === id);
    assert.ok(l && VISUAL.test(l.standard), id);
  }
});

test('Advanced visual coverage does not regress', () => {
  const covered = lessons.filter(l => VISUAL.test(l.standard || '')).length;
  assert.ok(covered >= 116, `covered ${covered}`);
});

test('inline figures are accessible SVGs on black, Archivo, brand colours only', () => {
  const allowed = new Set(['#000', '#000000', '#FFFFFF', '#EEFF41', '#9a9a9a', '#FF6B81', 'none']);
  for (const l of lessons) {
    for (const m of (l.standard || '').matchAll(/<figure class="qfs-figure"[\s\S]*?<\/figure>/g)) {
      const fig = m[0];
      assert.match(fig, /<svg [^>]*role="img"[^>]*aria-label="[^"]{20,}"/, l.id);
      assert.match(fig, /font-family="Archivo/, l.id);
      assert.match(fig, /<rect width="\d+" height="\d+" fill="#000"\/>/, l.id);
      assert.match(fig, /<figcaption>[^<]{10,}<\/figcaption>/, l.id);
      for (const c of fig.matchAll(/(?:fill|stroke)="([^"]+)"/g)) assert.ok(allowed.has(c[1]), `${l.id} colour ${c[1]}`);
      assert.ok(!/[—]/.test(fig), `${l.id} em dash`);
    }
  }
});
