// Every hand-drawn diagram a lesson points to must exist, carry alt text and a
// caption, and sit in the main (Advanced) text, not in the Beginner section.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIAGRAMS } from '../src/diagrams.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const lessons = readdirSync(join(root, 'lessons')).filter((f) => /^p\d\d-l\d\d\.md$/.test(f));
const FIG = /<figure class="qfs-figure qfs-diagram"[^>]*>.*?<\/figure>/g;

test('lesson diagrams exist, have alt text and a caption', () => {
  const used = new Set();
  for (const file of lessons) {
    const md = readFileSync(join(root, 'lessons', file), 'utf8');
    const beginner = md.indexOf("## Like I'm 5");
    for (const m of md.matchAll(FIG)) {
      const src = /<img src="(diagrams\/[a-z0-9-]+\.svg)"/.exec(m[0]);
      assert.ok(src, `${file}: diagram without a diagrams/*.svg source`);
      assert.ok(existsSync(join(root, 'site/public', src[1])), `${file}: missing ${src[1]}`);
      assert.ok((/alt="([^"]*)"/.exec(m[0]) || [])[1]?.length >= 40, `${file}: alt text too short`);
      assert.ok(/<figcaption>[^<]{20,}<\/figcaption>/.test(m[0]), `${file}: caption missing`);
      assert.ok(beginner === -1 || m.index < beginner, `${file}: diagram is outside the main text`);
      used.add(src[1].slice('diagrams/'.length));
    }
  }
  const files = readdirSync(join(root, 'site/public/diagrams')).filter((f) => f.endsWith('.svg'));
  assert.deepEqual(files.filter((f) => !used.has(f)), [], 'diagram files no lesson uses');
  for (const f of files) {
    const svg = readFileSync(join(root, 'site/public/diagrams', f), 'utf8');
    assert.ok(!/<script|\son[a-z]+=|<foreignObject/i.test(svg), `${f}: must be a plain drawing`);
  }
});

test('the diagram list matches the lessons', () => {
  const inLessons = new Map();
  for (const file of lessons) {
    const md = readFileSync(join(root, 'lessons', file), 'utf8');
    for (const m of md.matchAll(/data-fig="([a-z0-9-]+)"><a href="diagrams\//g)) {
      if (!inLessons.has(m[1])) inLessons.set(m[1], []);
      inLessons.get(m[1]).push(file.replace('.md', ''));
    }
  }
  assert.equal(DIAGRAMS.length, inLessons.size);
  for (const d of DIAGRAMS) {
    assert.deepEqual([...d.lessons].sort(), (inLessons.get(d.id) || []).sort(), d.id);
    assert.ok(d.title && d.caption.length >= 20 && d.alt.length >= 40, d.id);
  }
});
