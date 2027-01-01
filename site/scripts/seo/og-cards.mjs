#!/usr/bin/env node
// Writes one share image (Open Graph card, 1200x630 PNG) per prerendered page,
// so a shared lesson link shows the lesson title instead of the generic image.
// Runs in `npm run build` just before prerender.mjs, which uses
// <out>/og/<slug>.png as og:image when that file exists.
//
//   node scripts/seo/og-cards.mjs [--out <dir>] [--force]
//
//   --out    where the cards go, under <out>/og/ (default <repo>/docs)
//   --force  redraw every card, ignoring the cache
//
// How it works: each card is an SVG built here and rasterised by resvg
// compiled to WebAssembly (@resvg/resvg-wasm), so there is no browser, no
// network and no platform-specific binary. Fonts are read from files only:
// Archivo from og/*.ttf (converted once from @fontsource/archivo, see
// og/README.txt) and, for the few symbols Archivo lacks, KaTeX_Main from the
// katex package. Titles are measured with the fonts' own advance widths, so
// wrapping and shrinking are decided here, not by the rasteriser.
//
// The step never fails the build: on any error it logs a warning and exits 0,
// and pages without a card keep the default og-image.png.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as lib from './lib.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(here, '../..');
const repoRoot = path.resolve(siteDir, '..');
const require = createRequire(import.meta.url);

// Bump when the drawing changes in a way the SVG text does not show (fonts, rasteriser options).
const RENDER_VERSION = 2;

export const W = 1200;
export const H = 630;
const PAD = 80;
const YELLOW = '#EEFF41';
const WHITE = '#fff';
const GREY = '#a8a8a8';

// Title box: the widest a line may be, the tallest the lines may stack, and the sizes tried (largest first).
export const TITLE = { maxWidth: W - 2 * PAD - 20, maxHeight: 270, maxSize: 96, minSize: 34, step: 2, lineHeight: 1.12 };

// ---- Fonts: just enough of TrueType to know which characters a font has and how wide they are ----

export function parseFont(buf) {
  const tables = {};
  const n = buf.readUInt16BE(4);
  for (let i = 0; i < n; i += 1) {
    const at = 12 + i * 16;
    tables[buf.toString('latin1', at, at + 4)] = buf.readUInt32BE(at + 8);
  }
  for (const t of ['head', 'hhea', 'hmtx', 'cmap', 'name']) if (tables[t] == null) throw new Error(`font has no ${t} table`);
  const unitsPerEm = buf.readUInt16BE(tables.head + 18);
  const hMetrics = buf.readUInt16BE(tables.hhea + 34);
  const advanceOf = (gid) => buf.readUInt16BE(tables.hmtx + 4 * Math.min(gid, hMetrics - 1));

  // cmap: prefer the full-Unicode subtable (format 12), else the BMP one (format 4).
  const cmap = tables.cmap;
  const glyphs = new Map();
  const subs = [];
  for (let i = 0; i < buf.readUInt16BE(cmap + 2); i += 1) {
    const at = cmap + 4 + i * 8;
    const off = cmap + buf.readUInt32BE(at + 4);
    subs.push({ platform: buf.readUInt16BE(at), encoding: buf.readUInt16BE(at + 2), off, format: buf.readUInt16BE(off) });
  }
  const unicode = (s) => s.platform === 0 || (s.platform === 3 && (s.encoding === 1 || s.encoding === 10));
  const sub = subs.find((s) => unicode(s) && s.format === 12) || subs.find((s) => unicode(s) && s.format === 4);
  if (!sub) throw new Error('font has no Unicode cmap');
  if (sub.format === 12) {
    const groups = buf.readUInt32BE(sub.off + 12);
    for (let g = 0; g < groups; g += 1) {
      const at = sub.off + 16 + g * 12;
      const start = buf.readUInt32BE(at);
      const end = buf.readUInt32BE(at + 4);
      const gid = buf.readUInt32BE(at + 8);
      for (let c = start; c <= end; c += 1) if (gid + c - start) glyphs.set(c, gid + c - start);
    }
  } else {
    const segs = buf.readUInt16BE(sub.off + 6) / 2;
    const ends = sub.off + 14;
    const starts = ends + segs * 2 + 2;
    const deltas = starts + segs * 2;
    const ranges = deltas + segs * 2;
    for (let s = 0; s < segs; s += 1) {
      const end = buf.readUInt16BE(ends + s * 2);
      const start = buf.readUInt16BE(starts + s * 2);
      const delta = buf.readUInt16BE(deltas + s * 2);
      const range = buf.readUInt16BE(ranges + s * 2);
      for (let c = start; c <= end && c !== 0xffff; c += 1) {
        let gid;
        if (range === 0) gid = (c + delta) & 0xffff;
        else {
          gid = buf.readUInt16BE(ranges + s * 2 + range + (c - start) * 2);
          if (gid) gid = (gid + delta) & 0xffff;
        }
        if (gid) glyphs.set(c, gid);
      }
    }
  }

  // Family name (name ID 1), as the rasteriser will know the font.
  let family = '';
  const nameAt = tables.name;
  const strings = nameAt + buf.readUInt16BE(nameAt + 4);
  for (let i = 0; i < buf.readUInt16BE(nameAt + 2); i += 1) {
    const at = nameAt + 6 + i * 12;
    if (buf.readUInt16BE(at + 6) !== 1) continue;
    const platform = buf.readUInt16BE(at);
    const raw = buf.subarray(strings + buf.readUInt16BE(at + 10), strings + buf.readUInt16BE(at + 10) + buf.readUInt16BE(at + 8));
    const text = platform === 1 ? raw.toString('latin1') : Buffer.from(raw).swap16().toString('utf16le');
    if (!family || platform === 3) family = text;
  }

  return {
    family,
    unitsPerEm,
    has: (cp) => glyphs.has(cp),
    // Advance width of one character, in em.
    advance: (cp) => (glyphs.has(cp) ? advanceOf(glyphs.get(cp)) / unitsPerEm : 0),
  };
}

const katexFont = (name) => () => require.resolve(`katex/dist/fonts/${name}.ttf`);
const FONT_FILES = {
  bold: { file: path.join(here, 'og', 'archivo-latin-700.ttf'), weight: 700 },
  medium: { file: path.join(here, 'og', 'archivo-latin-500.ttf'), weight: 500 },
  // Tried in this order for a character Archivo lacks: symbols, then Greek letters, then rarer symbols.
  boldSymbols: { file: katexFont('KaTeX_Main-Bold'), weight: 700 },
  boldGreek: { file: katexFont('KaTeX_Math-BoldItalic'), weight: 700, italic: true },
  mediumSymbols: { file: katexFont('KaTeX_Main-Regular'), weight: 400 },
  mediumGreek: { file: katexFont('KaTeX_Math-Italic'), weight: 400, italic: true },
  moreSymbols: { file: katexFont('KaTeX_AMS-Regular'), weight: 400 },
};
// Font keys tried, in order, for text of a given weight ('bold' or 'medium'). The first is the text font.
export const chain = (weight) => [weight, `${weight}Symbols`, `${weight}Greek`, 'moreSymbols'];

let loaded;
// loadFonts() -> { bold, medium, boldSymbols, ... }, each { buffer, weight, italic, family, has, advance }.
export function loadFonts() {
  if (loaded) return loaded;
  loaded = {};
  for (const [key, { file, weight, italic }] of Object.entries(FONT_FILES)) {
    const buffer = fs.readFileSync(typeof file === 'function' ? file() : file);
    loaded[key] = { buffer, weight, italic: !!italic, ...parseFont(buffer) };
  }
  return loaded;
}

// ---- Text: which font draws each character ----

// Superscript and subscript characters are drawn as the plain character, smaller and shifted,
// because neither Archivo nor KaTeX_Main has them.
const SUPER = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ⁿ': 'n', 'ⁱ': 'i', '⁺': '+', '⁻': '-' };
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '-' };
// Plain stand-ins for characters no font here can draw.
const STAND_IN = { '≠': '!=', '≤': '<=', '≥': '>=', '⟨': '<', '⟩': '>', '→': '->', '←': '<-', '−': '-', '×': 'x', '≈': '~', '…': '...', '“': '"', '”': '"', '‘': "'", '’': "'", '–': '-', '—': '-' };
export const SMALL = 0.62; // size of a superscript or subscript, relative to the text
const RAISE = 0.36; // how far a superscript is raised, in em of the text
const LOWER = 0.14; // how far a subscript is lowered

// runsOf(text, fonts, weight = 'bold') -> { runs, notes }
// runs:  [{ text, font: <key of fonts>, shift: 0 | 1 | -1 }] (shift 1: superscript, -1: subscript)
// notes: what needed special handling, e.g. ['√ drawn with KaTeX_Main', 'ⁿ drawn as a raised n'].
export function runsOf(text, fonts, weight = 'bold') {
  const keys = chain(weight);
  const main = fonts[weight];
  const runs = [];
  const notes = new Set();
  const push = (ch, font, shift) => {
    const last = runs[runs.length - 1];
    if (last && last.font === font && last.shift === shift) last.text += ch;
    else runs.push({ text: ch, font, shift });
  };
  const place = (ch, shift) => {
    const cp = ch.codePointAt(0);
    const key = keys.find((k) => fonts[k].has(cp));
    if (!key) return false;
    push(ch, key, shift);
    if (key !== weight) notes.add(`${ch} drawn with ${fonts[key].family}`);
    return true;
  };
  for (const ch of String(text).normalize('NFC')) {
    if (/\s/.test(ch)) { push(' ', weight, 0); continue; }
    if (place(ch, 0)) continue;
    if (SUPER[ch] && place(SUPER[ch], 1)) { notes.add(`${ch} drawn as a raised ${SUPER[ch]}`); continue; }
    if (SUB[ch] && place(SUB[ch], -1)) { notes.add(`${ch} drawn as a lowered ${SUB[ch]}`); continue; }
    const plain = STAND_IN[ch] ?? ch.normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (plain && plain !== ch && [...plain].every((c) => main.has(c.codePointAt(0)))) {
      for (const c of plain) push(c, weight, 0);
      notes.add(`${ch} replaced by ${plain}`);
      continue;
    }
    push('?', weight, 0);
    notes.add(`${ch} (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}) is in no font, drawn as ?`);
  }
  return { runs, notes: [...notes] };
}

// widthOf(runs, fonts, size, spacing = 0) -> width in px of one line of runs (kerning not counted).
export function widthOf(runs, fonts, size, spacing = 0) {
  let w = 0;
  for (const run of runs) {
    const font = fonts[run.font];
    const scale = run.shift ? SMALL : 1;
    for (const ch of run.text) w += font.advance(ch.codePointAt(0)) * size * scale + spacing;
  }
  return w;
}

// ---- Wrapping and fitting ----

// wrapWords(words, widths, spaceWidth, maxWidth) -> lines, each an array of word indexes (greedy).
// A word wider than maxWidth gets a line of its own; the caller shrinks the text until it fits.
function greedy(widths, space, maxWidth) {
  const lines = [];
  let line = [];
  let used = 0;
  widths.forEach((w, i) => {
    const next = line.length ? used + space + w : w;
    if (line.length && next > maxWidth) { lines.push(line); line = [i]; used = w; } else { line.push(i); used = next; }
  });
  if (line.length) lines.push(line);
  return lines;
}

// wrap(text, measure, maxWidth) -> { lines: [string], width } with as few lines as fit maxWidth, and
// those lines evened out (the narrowest wrap width that still gives the same number of lines), so a
// title does not end on a lone short word. measure(text) returns a width in px.
export function wrap(text, measure, maxWidth) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  if (!words.length) return { lines: [], width: 0 };
  const widths = words.map((w) => measure(w));
  const space = measure(' ');
  const lineWidth = (line) => line.reduce((sum, i) => sum + widths[i], 0) + space * (line.length - 1);
  let lines = greedy(widths, space, maxWidth);
  const count = lines.length;
  if (count > 1) {
    let lo = Math.max(...widths);
    let hi = maxWidth;
    for (let k = 0; k < 20 && hi - lo > 1; k += 1) {
      const mid = (lo + hi) / 2;
      if (greedy(widths, space, mid).length <= count) hi = mid; else lo = mid;
    }
    const even = greedy(widths, space, hi);
    if (even.length === count) lines = even;
  }
  return { lines: lines.map((line) => line.map((i) => words[i]).join(' ')), width: Math.max(...lines.map(lineWidth)) };
}

// fitTitle(text, measureAt, box = TITLE) -> { size, lines, width, height, fits }
// The largest size at which the wrapped title is no wider than box.maxWidth and no taller than
// box.maxHeight. measureAt(size) returns a measure(text) function. fits is false only when even
// box.minSize overflows, in which case the text is scaled further down so that nothing is cut off.
export function fitTitle(text, measureAt, box = TITLE) {
  const tryAt = (size) => {
    const { lines, width } = wrap(text, measureAt(size), box.maxWidth);
    return { size, lines, width, height: lines.length * size * box.lineHeight };
  };
  for (let size = box.maxSize; size >= box.minSize; size -= box.step) {
    const t = tryAt(size);
    if (t.width <= box.maxWidth && t.height <= box.maxHeight) return { ...t, fits: true };
  }
  let size = box.minSize;
  let t = tryAt(size);
  while (size > 8 && (t.width > box.maxWidth || t.height > box.maxHeight)) { size -= 1; t = tryAt(size); }
  return { ...t, fits: false };
}

// ---- What each page's card says ----

const SECTION_LABELS = {
  course: 'Course', learn: 'Lesson', glossary: 'Glossary', diagrams: 'Diagrams', engineer: 'Careers',
  jobs: 'Jobs', hire: 'Jobs', roadmap: 'Roadmap', cast: 'Cast',
};
const TAGLINE = 'Free quantum computing course';

const plainTitle = (page) => String(page.title || '').replace(` | ${lib.SITE_NAME}`, '').trim();

// cardFor(page) -> { slug, label, title, meta }: the small yellow line, the large title and the footer note.
export function cardFor(page) {
  const slug = lib.ogSlug(page.route);
  const data = page.data || {};
  if (page.kind === 'lesson' && data.title) {
    return {
      slug,
      label: `Phase ${data.phase} · ${data.phaseName || lib.PHASE_NAMES[data.phase] || ''}`.replace(/ · $/, ''),
      title: data.title,
      meta: data.num && data.total ? `Lesson ${data.num} of ${data.total}` : TAGLINE,
    };
  }
  if (page.kind === 'glossary-term' && data.term) {
    const term = typeof data.term === 'string' ? data.term : (data.term.term || data.term.title || data.term.name || plainTitle(page));
    return { slug, label: 'Glossary', title: String(term), meta: TAGLINE };
  }
  if (page.kind === 'certificate') {
    return data.course
      ? { slug, label: 'Certificate of completion', title: 'Quantum from Scratch', meta: TAGLINE }
      : { slug, label: `Certificate · Stage ${data.stage} of ${data.stages}`, title: data.stageTitle, meta: TAGLINE };
  }
  const section = page.route.split('/')[1] || '';
  const title = plainTitle(page) || lib.SITE_NAME;
  let label = SECTION_LABELS[section] || (section ? section.charAt(0).toUpperCase() + section.slice(1).replace(/-/g, ' ') : lib.SITE_NAME);
  // A page that is simply called what its section is called gets the site's tagline instead of the word twice.
  if (label.toLowerCase() === title.toLowerCase()) label = TAGLINE;
  return { slug, label, title, meta: label === TAGLINE ? lib.SITE.replace(/^https?:\/\//, '') : TAGLINE };
}

// ---- Drawing ----

const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const r2 = (n) => Math.round(n * 100) / 100;

// One line of text as SVG. Runs in the same font share a <text> element (superscripts and subscripts
// are <tspan>s inside it); a run in another font gets its own element, placed from the measured
// widths, because the rasteriser would otherwise switch the whole line to the fallback font. Such
// mixed lines are drawn without kerning, so that the measured positions are exact.
export function lineSvg(runs, fonts, { x, y, size, fill, spacing = 0, extra = '' }) {
  const groups = [];
  for (const run of runs) {
    const last = groups[groups.length - 1];
    if (last && last.font === run.font) last.runs.push(run); else groups.push({ font: run.font, runs: [run] });
  }
  const mixed = groups.length > 1;
  let at = x;
  return groups.map((g) => {
    const font = fonts[g.font];
    let shift = 0; // the baseline shift in force, in px (positive: up)
    const inner = g.runs.map((run) => {
      const want = run.shift > 0 ? RAISE * size : run.shift < 0 ? -LOWER * size : 0;
      const attrs = [];
      if (run.shift) attrs.push(`font-size="${r2(size * SMALL)}"`);
      if (want !== shift) { attrs.push(`dy="${r2(shift - want)}"`); shift = want; }
      return attrs.length ? `<tspan ${attrs.join(' ')}>${xml(run.text)}</tspan>` : xml(run.text);
    }).join('');
    const el = `<text xml:space="preserve" x="${r2(at)}" y="${r2(y)}" font-family="${xml(font.family)}" font-weight="${font.weight}"${font.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}"${spacing ? ` letter-spacing="${r2(spacing)}"` : ''}${mixed ? ' font-kerning="none"' : ''}${extra}>${inner}</text>`;
    at += widthOf(g.runs, fonts, size, spacing);
    return el;
  }).join('');
}

const SPHERE = { cx: 940, cy: 324, r: 150, room: 600 };
function sphereSvg() {
  const { cx, cy, r } = SPHERE;
  const tip = { x: cx + r * 0.5, y: cy - r * 0.8 };
  return `<g fill="none" stroke="${YELLOW}">`
    + `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="3" stroke-opacity="0.34"/>`
    + `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.3}" stroke-width="2" stroke-opacity="0.2"/>`
    + `<ellipse cx="${cx}" cy="${cy}" rx="${r * 0.3}" ry="${r}" stroke-width="2" stroke-opacity="0.2"/>`
    + `<line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke-width="3" stroke-opacity="0.34"/>`
    + `<line x1="${cx}" y1="${cy}" x2="${tip.x}" y2="${tip.y}" stroke-width="5" stroke-linecap="round"/>`
    + `</g><circle cx="${tip.x}" cy="${tip.y}" r="9" fill="${YELLOW}"/>`;
}

// cardSvg(card, fonts) -> { svg, notes, fit }: the whole card as an SVG string.
export function cardSvg(card, fonts) {
  const notes = new Set();
  const line = (text, weight) => {
    const r = runsOf(text, fonts, weight);
    r.notes.forEach((n) => notes.add(n));
    return r.runs;
  };
  const text = (x, y, runs, size, fill, more = {}) => lineSvg(runs, fonts, { x, y, size, fill, ...more });

  // Title: wrapped and sized from the fonts' own widths.
  const measureAt = (size) => (s) => widthOf(runsOf(s, fonts, 'bold').runs, fonts, size);
  const fit = fitTitle(card.title, measureAt);
  if (!fit.fits) notes.add(`title needed a size below ${TITLE.minSize}px (${fit.size}px)`);

  // Label: one line, shrunk if a very long one would run off the card.
  const labelText = String(card.label || '').toUpperCase();
  const labelRuns = line(labelText, 'bold');
  let labelSize = 26;
  const spacing = (size) => size * 0.08;
  while (labelSize > 14 && widthOf(labelRuns, fonts, labelSize, spacing(labelSize)) > W - 2 * PAD) labelSize -= 1;

  // The rule, the label and the title form one block, centred in the space between the header and the footer.
  const top = 142;
  const bottom = 506;
  const gap = 26;
  const ruleSpace = 30;
  const blockHeight = ruleSpace + labelSize + gap + fit.height;
  const blockTop = top + (bottom - top - blockHeight) / 2 + ruleSpace;
  const labelWidth = widthOf(labelRuns, fonts, labelSize, spacing(labelSize));
  const labelBase = blockTop + labelSize * 0.8;
  const firstBase = blockTop + labelSize + gap + fit.size * (0.5 * TITLE.lineHeight + 0.35);

  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
    `<rect width="${W}" height="${H}" fill="#000"/>`,
    // The site's mark and name, as in the page header.
    `<circle cx="${PAD + 17}" cy="88" r="15" fill="none" stroke="${YELLOW}" stroke-width="4"/><circle cx="${PAD + 17}" cy="88" r="3.2" fill="${YELLOW}"/>`,
    text(PAD + 50, 98, line('Quantum', 'bold'), 30, WHITE),
    text(PAD + 50 + widthOf(line('Quantum ', 'bold'), fonts, 30), 98, line('from Scratch', 'medium'), 30, WHITE, { extra: ' fill-opacity="0.7"' }),
    // A short rule ties the block to the accent colour.
    `<rect x="${PAD}" y="${r2(blockTop - ruleSpace)}" width="56" height="5" fill="${YELLOW}"/>`,
    text(PAD, labelBase, labelRuns, labelSize, YELLOW, { spacing: spacing(labelSize) }),
    ...fit.lines.map((l, i) => text(PAD, firstBase + i * fit.size * TITLE.lineHeight, line(l, 'bold'), fit.size, WHITE)),
    `<rect x="${PAD}" y="${H - 104}" width="${W - 2 * PAD}" height="1" fill="#3a3a3a"/>`,
    text(PAD, H - 58, line(card.meta || TAGLINE, 'medium'), 26, GREY),
  ];
  const site = lib.SITE.replace(/^https?:\/\//, '');
  if ((card.meta || TAGLINE) !== site) {
    const runs = line(site, 'medium');
    parts.push(text(W - PAD - widthOf(runs, fonts, 26), H - 58, runs, 26, GREY));
  }
  // A short title leaves the right of the card empty: the Bloch sphere of the default image goes there, faintly.
  if (Math.max(fit.width, labelWidth) <= SPHERE.room) parts.splice(2, 0, sphereSvg());
  parts.push('</svg>');
  return { svg: parts.join('\n'), notes: [...notes], fit };
}

// ---- PNG: a small file, because a card only holds shades of grey and shades of the accent colour ----

const CRC = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  let c = -1;
  for (let i = 0; i < body.length; i += 1) c = CRC[(c ^ body[i]) & 0xff] ^ (c >>> 8);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeInt32BE(~c, out.length - 4);
  return out;
}

const ACCENT = [0xee, 0xff, 0x41];
// encodePng(rgba, width, height) -> Buffer of an 8-bit palette PNG, or null when the picture has colours
// that are neither a grey nor a shade of the accent colour on black (the caller then keeps the
// rasteriser's own, larger, PNG). 128 greys and 128 accent shades: no visible loss on anti-aliased text.
export function encodePng(rgba, width, height) {
  const rows = Buffer.alloc((width + 1) * height); // each row: filter byte 0, then one palette index per pixel
  let odd = 0;
  for (let y = 0, i = 0; y < height; y += 1) {
    const row = y * (width + 1) + 1;
    for (let x = 0; x < width; x += 1, i += 4) {
      const r = rgba[i]; const g = rgba[i + 1]; const b = rgba[i + 2];
      if (Math.abs(r - g) <= 2 && Math.abs(g - b) <= 2) { rows[row + x] = g >> 1; continue; }
      // Where the accent colour meets white or grey text the blend is on neither ramp; a few such pixels are fine.
      if (Math.abs(r - g * ACCENT[0] / 255) > 6 || Math.abs(b - g * ACCENT[2] / 255) > 6) odd += 1;
      rows[row + x] = 128 + (g >> 1);
    }
  }
  if (odd > width * height * 0.002) return null;
  const palette = Buffer.alloc(256 * 3);
  for (let k = 0; k < 128; k += 1) {
    const v = Math.round(k * 255 / 127);
    palette.fill(v, k * 3, k * 3 + 3);
    ACCENT.forEach((c, j) => { palette[(128 + k) * 3 + j] = Math.round(c * v / 255); });
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head[8] = 8; // bit depth
  head[9] = 3; // palette
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', head), chunk('PLTE', palette), chunk('IDAT', zlib.deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
}

// ---- Pages: the same modules prerender.mjs loads, so there is one list of routes ----

// loadPages() -> { pages, skipped }. A module that is missing, broken or returns nothing is skipped
// with a note: its pages simply keep the default image.
export async function loadPages({ out = path.join(repoRoot, 'docs') } = {}) {
  const ctx = {
    ...lib,
    out, repoRoot, siteDir,
    base: lib.getBase(),
    lessons: await lib.loadLessons(siteDir),
    pages: [],
    lastmod: () => undefined, // dates do not appear on a card, so git is not asked
    write: () => 0, // page modules must not write anything on this pass
  };
  const dir = path.join(here, 'pages');
  const skipped = [];
  const seen = new Set();
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort() : [];
  for (const f of files) {
    try {
      const mod = await import(pathToFileURL(path.join(dir, f)).href);
      if (typeof mod.default !== 'function') throw new Error('no default export function');
      for (const p of (await mod.default(ctx)) || []) {
        if (!p || typeof p.route !== 'string' || !p.route.startsWith('/') || seen.has(p.route)) continue;
        seen.add(p.route);
        ctx.pages.push(p);
      }
    } catch (err) {
      skipped.push(`${f}: ${err.message || err}`);
    }
  }
  return { pages: ctx.pages, skipped };
}

// ---- Main ----

function args(argv) {
  const opts = { out: path.join(repoRoot, 'docs'), force: false };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out' && argv[i + 1]) opts.out = path.resolve(argv[++i]);
    else if (argv[i] === '--force') opts.force = true;
    else throw new Error(`unknown argument ${argv[i]}`);
  }
  return opts;
}

export async function main(argv = process.argv.slice(2)) {
  const started = Date.now();
  const { out, force } = args(argv);
  const dir = path.join(out, 'og');
  const fonts = loadFonts();
  const { pages, skipped } = await loadPages({ out });
  for (const s of skipped) console.warn(`⚠ og-cards: skipped page module ${s}`);

  const { Resvg, initWasm } = await import('@resvg/resvg-wasm');
  const wasm = fs.readFileSync(require.resolve('@resvg/resvg-wasm/index_bg.wasm'));
  await initWasm(wasm);
  const fontBuffers = Object.values(fonts).map((f) => new Uint8Array(f.buffer));
  // Anything that can change the pixels without changing the SVG: this script's version, the rasteriser, the fonts.
  const tools = crypto.createHash('sha256').update(wasm);
  fontBuffers.forEach((b) => tools.update(b));
  const salt = `${RENDER_VERSION}|${tools.digest('hex')}`;

  fs.mkdirSync(dir, { recursive: true });
  // The manifest remembers what each card was drawn from, so an unchanged card is not drawn again,
  // and which files this script wrote, so cards of pages that no longer exist can be removed.
  const manifestFile = path.join(dir, 'manifest.json');
  const before = force ? {} : (lib.readJson(manifestFile) || {});
  const after = {};
  const handled = new Map();
  let drawn = 0;
  let bytes = 0;
  let largest = { bytes: 0, slug: '' };

  for (const page of pages) {
    // Hundreds of job pages come and go every day; they share the default image.
    if (page.kind === 'job') continue;
    const card = cardFor(page);
    if (!/^[A-Za-z0-9._-]+$/.test(card.slug)) { console.warn(`⚠ og-cards: no card for ${page.route} (unexpected characters in the route)`); continue; }
    const { svg, notes } = cardSvg(card, fonts);
    const hash = crypto.createHash('sha256').update(salt).update(svg).digest('hex').slice(0, 20);
    const file = path.join(dir, `${card.slug}.png`);
    if (before[card.slug] !== hash || !fs.existsSync(file)) {
      const resvg = new Resvg(svg, {
        font: { fontBuffers, loadSystemFonts: false, defaultFontFamily: fonts.bold.family },
        fitTo: { mode: 'original' },
      });
      const rendered = resvg.render();
      const png = encodePng(rendered.pixels, rendered.width, rendered.height) || rendered.asPng();
      rendered.free();
      resvg.free();
      fs.writeFileSync(file, png);
      drawn += 1;
    }
    after[card.slug] = hash;
    const size = fs.statSync(file).size;
    bytes += size;
    if (size > largest.bytes) largest = { bytes: size, slug: card.slug };
    for (const n of notes) handled.set(n, [...(handled.get(n) || []), card.title]);
  }

  for (const slug of Object.keys(before)) {
    if (!(slug in after) && /^[A-Za-z0-9._-]+$/.test(slug)) fs.rmSync(path.join(dir, `${slug}.png`), { force: true });
  }
  fs.writeFileSync(manifestFile, JSON.stringify(after, null, 1) + '\n');

  const count = Object.keys(after).length;
  for (const [note, titles] of handled) {
    console.log(`  og-cards: ${note} in ${titles.length} title${titles.length === 1 ? '' : 's'}: ${titles.slice(0, 4).join(' | ')}${titles.length > 4 ? ' | …' : ''}`);
  }
  console.log(`✓ Share images: ${count} cards (${drawn} drawn, ${count - drawn} unchanged), ${(bytes / 1024 / 1024).toFixed(1)} MB, average ${count ? Math.round(bytes / count / 1024) : 0} KB, largest ${Math.round(largest.bytes / 1024)} KB (${largest.slug}), into ${path.relative(repoRoot, dir) || dir} in ${((Date.now() - started) / 1000).toFixed(1)}s`);
  return { count, drawn, bytes, largest, handled };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Never break the deploy over a share image: pages without a card keep the default og-image.png.
  main().catch((err) => {
    console.warn(`⚠ og-cards: share images were not generated (${err && err.message ? err.message : err}). Pages keep the default image.`);
    process.exit(0);
  });
}
