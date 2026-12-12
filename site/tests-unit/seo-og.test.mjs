// Share images (Open Graph cards): the pure parts of scripts/seo/og-cards.mjs.
// Nothing is rasterised here; that needs the WebAssembly renderer and is checked by running the script.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as lib from '../scripts/seo/lib.mjs';
import {
  W, H, TITLE, SMALL, loadFonts, runsOf, widthOf, wrap, fitTitle, cardFor, cardSvg, lineSvg, encodePng,
} from '../scripts/seo/og-cards.mjs';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fonts = loadFonts();
// A fake font for the wrapping tests: every character is 10 px wide at size 20.
const fixed = (size) => (s) => s.length * size / 2;

test('a card is named after its route, the way prerender.mjs looks it up', () => {
  assert.equal(cardFor({ route: '/learn/p03-l05', kind: 'lesson', title: 'x', data: { title: 'x', phase: 3, phaseName: 'One qubit', num: 5, total: 14 } }).slug, 'learn-p03-l05');
  assert.equal(cardFor({ route: '/glossary/bell-state', kind: 'glossary-term', title: 'x', data: { term: 'Bell state' } }).slug, 'glossary-bell-state');
  assert.equal(cardFor({ route: '/course', kind: 'course', title: 'x' }).slug, 'course');
  for (const route of ['/learn/p03-l05', '/jobs/hardware', '/course']) {
    assert.equal(cardFor({ route, kind: 'other', title: 'x' }).slug, lib.ogSlug(route));
  }
});

test('a lesson card names the phase, the title and the position in the phase', () => {
  const card = cardFor({ route: '/learn/p03-l05', kind: 'lesson', title: lib.pageTitle('Measuring a qubit'), data: { title: 'Measuring a qubit', phase: 3, phaseName: 'One qubit', num: 5, total: 14 } });
  assert.deepEqual(card, { slug: 'learn-p03-l05', label: 'Phase 3 · One qubit', title: 'Measuring a qubit', meta: 'Lesson 5 of 14' });
});

test('other pages get the name of their section and their title without the site name', () => {
  const term = cardFor({ route: '/glossary/qubit', kind: 'glossary-term', title: lib.pageTitle('What is a qubit? Definition'), data: { term: 'Qubit' } });
  assert.equal(term.label, 'Glossary');
  assert.equal(term.title, 'Qubit');
  const jobs = cardFor({ route: '/jobs/hardware', kind: 'jobs-path', title: lib.pageTitle('Quantum computing jobs: hardware roles') });
  assert.equal(jobs.label, 'Jobs');
  assert.equal(jobs.title, 'Quantum computing jobs: hardware roles');
  // An unknown section still gets a readable label, and a page named like its section does not say it twice.
  assert.equal(cardFor({ route: '/study-groups', kind: 'x', title: lib.pageTitle('Find a study group') }).label, 'Study groups');
  assert.notEqual(cardFor({ route: '/glossary', kind: 'glossary', title: lib.pageTitle('Glossary') }).label, 'Glossary');
});

test('wrap keeps every line within the width and loses no words', () => {
  const text = 'Migration and crypto-agility for software teams (inventory, hybrid key exchange)';
  const { lines, width } = wrap(text, fixed(20), 300);
  assert.equal(lines.join(' '), text);
  assert.ok(lines.length > 1);
  for (const l of lines) assert.ok(l.length * 10 <= 300, l);
  assert.equal(width, Math.max(...lines.map((l) => l.length * 10)));
});

test('wrap evens out the lines instead of leaving one short word at the end', () => {
  // Greedy wrapping at 200 px gives 'aaaa bbbb cccc dddd' + 'eeee'; the even wrap uses the same two lines better.
  const { lines } = wrap('aaaa bbbb cccc dddd eeee', fixed(20), 200);
  assert.equal(lines.length, 2);
  assert.ok(lines[1].length > 4, lines.join(' / '));
  assert.deepEqual(wrap('  One  ', fixed(20), 200).lines, ['One']);
  assert.deepEqual(wrap('', fixed(20), 200).lines, []);
});

test('fitTitle uses the largest size for a short title and shrinks a long one until it fits', () => {
  const box = { maxWidth: 1000, maxHeight: 270, maxSize: 96, minSize: 34, step: 2, lineHeight: 1.12 };
  const short = fitTitle('Y', fixed, box);
  assert.equal(short.size, 96);
  assert.deepEqual(short.lines, ['Y']);

  const long = fitTitle('Migration and crypto-agility for software teams (inventory, hybrid key exchange such as X25519MLKEM768 in TLS, library choices, NIST IR 8547 timeline)', fixed, box);
  assert.ok(long.fits);
  assert.ok(long.size < 96 && long.size >= 34);
  assert.ok(long.width <= box.maxWidth);
  assert.ok(long.height <= box.maxHeight);
  assert.equal(long.height, long.lines.length * long.size * box.lineHeight);
  // The next size up must not have fitted, or the title is smaller than it needs to be.
  const bigger = wrap(long.lines.join(' '), fixed(long.size + box.step), box.maxWidth);
  assert.ok(bigger.width > box.maxWidth || bigger.lines.length * (long.size + box.step) * box.lineHeight > box.maxHeight);
});

test('fitTitle shrinks one unbreakable word, and goes below the minimum rather than cut anything off', () => {
  const box = { maxWidth: 400, maxHeight: 100, maxSize: 96, minSize: 34, step: 2, lineHeight: 1.12 };
  const word = fitTitle('X25519MLKEM768', fixed, box); // 14 characters: fits at 400 / 7 = 57 px or less
  assert.ok(word.fits);
  assert.equal(word.size, 56);
  const huge = fitTitle('Supercalifragilisticexpialidocious-and-then-some', fixed, box);
  assert.equal(huge.fits, false);
  assert.ok(huge.size < 34);
  assert.ok(huge.width <= box.maxWidth);
});

test('characters Archivo lacks are drawn with another font or as a shifted character, never as an empty box', () => {
  const root = runsOf('√N is optimal', fonts);
  assert.deepEqual(root.runs.map((r) => r.font), ['boldSymbols', 'bold']);
  assert.equal(root.runs[0].text, '√');
  assert.match(root.notes.join(), /√ drawn with KaTeX_Main/);

  const t1 = runsOf('T₁ and T₂', fonts);
  assert.deepEqual(t1.runs.map((r) => [r.text, r.shift]), [['T', 0], ['1', -1], [' and T', 0], ['2', -1]]);
  assert.ok(t1.runs.every((r) => r.font === 'bold'));

  const power = runsOf('2ⁿ', fonts);
  assert.deepEqual(power.runs.map((r) => [r.text, r.shift]), [['2', 0], ['n', 1]]);

  assert.equal(runsOf('|ψ⟩', fonts).runs.map((r) => fonts[r.font].family).join(), 'Archivo SemiBold,KaTeX_Math,KaTeX_Main');
  assert.deepEqual(runsOf("Grover's \"search\"", fonts).notes, []);
  // No font here has this one: it becomes a question mark and is reported.
  const none = runsOf('量', fonts);
  assert.equal(none.runs[0].text, '?');
  assert.match(none.notes[0], /U\+91CF/);
});

test('widths come from the fonts: wider text is wider, small characters count as small', () => {
  const w = (s, size = 100) => widthOf(runsOf(s, fonts).runs, fonts, size);
  assert.ok(w('W') > w('i'));
  assert.equal(w('abc', 50) * 2, w('abc', 100));
  assert.ok(Math.abs(w('T1') - w('T₁') - (1 - SMALL) * w('1')) < 1e-9);
  assert.equal(widthOf(runsOf('ab', fonts).runs, fonts, 100, 5), w('ab') + 10);
});

test('a line that mixes fonts is split into separately placed pieces, without kerning', () => {
  const svg = lineSvg(runsOf('a → b', fonts).runs, fonts, { x: 80, y: 300, size: 60, fill: '#fff' });
  const xs = [...svg.matchAll(/<text[^>]* x="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.equal(xs.length, 3);
  assert.equal(xs[0], 80);
  assert.ok(xs[0] < xs[1] && xs[1] < xs[2]);
  assert.equal((svg.match(/font-kerning="none"/g) || []).length, 3);
  assert.doesNotMatch(lineSvg(runsOf('a b', fonts).runs, fonts, { x: 80, y: 300, size: 60, fill: '#fff' }), /font-kerning/);
  assert.match(lineSvg(runsOf('a < b & c', fonts).runs, fonts, { x: 0, y: 0, size: 10, fill: '#fff' }), /a &lt; b &amp; c/);
});

test('every lesson title fits its card, with every character drawn', async () => {
  const lessons = await lib.loadLessons(siteDir);
  assert.ok(lessons.length > 100);
  for (const lesson of lessons) {
    const card = cardFor({ route: lesson.route, kind: 'lesson', title: lib.pageTitle(lesson.title), data: lesson });
    const { svg, notes, fit } = cardSvg(card, fonts);
    assert.ok(fit.fits, `${lesson.id}: title does not fit`);
    assert.ok(fit.width <= TITLE.maxWidth && fit.height <= TITLE.maxHeight, lesson.id);
    assert.equal(fit.lines.join(' '), lesson.title.trim().split(/\s+/).join(' '), lesson.id);
    assert.ok(!notes.some((n) => /drawn as \?|replaced by/.test(n)), `${lesson.id}: ${notes.join('; ')}`);
    assert.ok(svg.startsWith(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"`));
    assert.doesNotMatch(svg, /!/, `${lesson.id}: no exclamation marks on a card`);
  }
});

test('the same card always gives the same SVG', () => {
  const card = { slug: 'x', label: 'Phase 3 · One qubit', title: 'Poles, equator and the |+⟩/|−⟩ states', meta: 'Lesson 10 of 14' };
  assert.equal(cardSvg(card, fonts).svg, cardSvg({ ...card }, fonts).svg);
});

test('encodePng writes a palette PNG for a card, and declines a picture with other colours', () => {
  const w = 4; const h = 2;
  const px = new Uint8Array(w * h * 4);
  const set = (i, r, g, b) => px.set([r, g, b, 255], i * 4);
  set(1, 255, 255, 255); set(2, 0xee, 0xff, 0x41); set(3, 0x77, 0x80, 0x21); set(4, 168, 168, 168);
  const png = encodePng(px, w, h);
  assert.deepEqual([...png.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  assert.equal(png.readUInt32BE(16), w);
  assert.equal(png.readUInt32BE(20), h);
  assert.equal(png[25], 3); // colour type: palette
  assert.deepEqual(encodePng(px, w, h), png);
  set(5, 255, 0, 0); // red is neither a grey nor a shade of the accent colour
  assert.equal(encodePng(px, w, h), null);
});
