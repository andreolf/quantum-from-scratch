// Drawing kit for the hand-drawn course diagrams: rough.js strokes, Virgil
// handwriting, 800x480, black / off-white / yellow / coral. Matches the first
// 24 diagrams so new ones sit next to them without a seam.
import rough from 'roughjs';
import subsetFont from 'subset-font';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const VIRGIL = readFileSync(join(here, 'Virgil.woff2'));
export const W = 800, H = 480;
export const THEMES = {
  dark: { bg: '#000000', ink: '#F2F2F2', dim: '#9A9A9A', hi: '#EEFF41', no: '#FF7A6B' },
  light: { bg: '#FFFFFF', ink: '#1A1A1A', dim: '#6B6B6B', hi: '#B8C400', no: '#E8553B' },
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (s) => esc(s).replace(/"/g, '&quot;');
const round = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10));
// Characters Virgil cannot draw fall back to a plain font, so keep text simple.
const FAMILY = `Virgil, 'Comic Sans MS', system-ui, sans-serif`;

export async function render(spec, theme = 'dark') {
  const c = THEMES[theme];
  const gen = rough.generator({ options: { seed: spec.seed || 7, roughness: 1.2, bowing: 1.1 } });
  const out = [];
  let chars = '';
  const put = (drawable) => {
    const dash = drawable.options.strokeLineDash;
    for (const p of gen.toPaths(drawable)) {
      // Dashes apply to the outline only, not to hatching.
      const dashed = dash && p.fill === 'none' && p.stroke !== 'none' ? ` stroke-dasharray="${dash.join(' ')}"` : '';
      out.push(`<path d="${round(p.d)}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill || 'none'}"${dashed} stroke-linecap="round" stroke-linejoin="round"/>`);
    }
  };
  const base = (o) => ({ stroke: c.ink, strokeWidth: 2, ...o });
  // fill: pass { fill: d.c.hi } for sketchy hatching, add fillStyle: 'solid' for a flat fill.
  const filled = (o) => (o.fill ? { fillStyle: 'hachure', hachureGap: 7, fillWeight: 1.2, ...o } : o);
  const d = {
    c, W, H,
    rect: (x, y, w, h, o = {}) => put(gen.rectangle(x, y, w, h, filled(base(o)))),
    circle: (cx, cy, diameter, o = {}) => put(gen.circle(cx, cy, diameter, filled(base(o)))),
    ellipse: (cx, cy, w, h, o = {}) => put(gen.ellipse(cx, cy, w, h, filled(base(o)))),
    line: (x1, y1, x2, y2, o = {}) => put(gen.line(x1, y1, x2, y2, base(o))),
    // points: [[x, y], ...]. poly is straight segments, curve is a smooth line through them.
    poly: (points, o = {}) => put(gen.linearPath(points, base(o))),
    polygon: (points, o = {}) => put(gen.polygon(points, filled(base(o)))),
    curve: (points, o = {}) => put(gen.curve(points, base(o))),
    arc: (cx, cy, w, h, start, stop, o = {}) => put(gen.arc(cx, cy, w, h, start, stop, false, base(o))),
    path: (svgPath, o = {}) => put(gen.path(svgPath, filled(base(o)))),
    arrow: (x1, y1, x2, y2, o = {}) => {
      d.line(x1, y1, x2, y2, o);
      const a = Math.atan2(y2 - y1, x2 - x1), L = o.head || 12;
      for (const s of [-0.45, 0.45]) d.line(x2, y2, x2 - L * Math.cos(a + s), y2 - L * Math.sin(a + s), o);
    },
    dashed: (x1, y1, x2, y2, o = {}) => d.line(x1, y1, x2, y2, { strokeLineDash: [6, 8], strokeWidth: 1.5, stroke: c.dim, ...o }),
    // anchor: 'start' | 'middle' | 'end'. y is the text baseline.
    text: (x, y, s, { size = 18, fill = c.ink, anchor = 'middle', rotate = 0 } = {}) => {
      chars += s;
      const rot = rotate ? ` transform="rotate(${rotate} ${x} ${y})"` : '';
      out.push(`<text xml:space="preserve" x="${x}" y="${y}" text-anchor="${anchor}" font-family="${FAMILY}" font-size="${size}" fill="${fill}"${rot}>${esc(s)}</text>`);
    },
    // Several lines, 'lead' pixels apart.
    lines: (x, y, list, o = {}) => list.forEach((s, i) => d.text(x, y + i * (o.lead || (o.size || 18) * 1.25), s, o)),
  };
  d.text(40, 52, spec.title, { size: 30, anchor: 'start' });
  if (spec.subtitle) d.text(40, 82, spec.subtitle, { size: 17, fill: c.dim, anchor: 'start' });
  spec.draw(d);
  if (spec.footer) d.text(760, 464, spec.footer, { size: 13, fill: c.dim, anchor: 'end' });
  const font = (await subsetFont(VIRGIL, chars + ' ', { targetFormat: 'woff2' })).toString('base64');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" data-title="${attr(spec.title)}" aria-label="${attr(spec.alt)}">
<style>@font-face{font-family:"Virgil";src:url(data:font/woff2;base64,${font}) format("woff2");}</style>
<rect width="100%" height="100%" fill="${c.bg}"/>
${out.join('\n')}
</svg>
`;
}

export const figureHtml = (id, alt, caption) =>
  `<figure class="qfs-figure qfs-diagram" data-fig="${id}"><a href="diagrams/${id}.svg" target="_blank" rel="noopener" aria-label="Open the diagram full size"><img src="diagrams/${id}.svg" alt="${attr(alt)}" width="800" height="480" loading="lazy"></a><figcaption>${esc(caption)}</figcaption></figure>`;
