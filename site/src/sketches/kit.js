// Drawing kit for the hand-drawn Beginner pictures.
// Every sketch is plain SVG on a 480 x 250 canvas. The wobble comes from a
// displacement filter in frame(), so shapes can stay simple: straight lines,
// circles and rectangles come out looking hand-drawn.

export const INK = '#fff';      // default line and text colour
export const HI = '#EEFF41';    // highlight: the thing to look at
export const NO = '#FF6B81';    // coral: wrong, noisy, cancelled
export const DIM = '#9a9a9a';   // quiet secondary lines and labels

const HAND = `font-family="'Chalkboard SE','Comic Sans MS','Segoe Print','Bradley Hand',cursive"`;
const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;');

// Hand-written label. opts: size (default 15, never below 13), fill, anchor
// ('middle' | 'start' | 'end'), weight.
export const text = (x, y, s, opts = {}) =>
  `<text x="${x}" y="${y}" ${HAND} stroke="none" font-size="${opts.size || 15}" fill="${opts.fill || INK}" text-anchor="${opts.anchor || 'middle'}"${opts.weight ? ` font-weight="${opts.weight}"` : ''}>${esc(s)}</text>`;

// Several lines of text, centred on x, first baseline at y.
export const lines = (x, y, arr, opts = {}) =>
  arr.map((s, i) => text(x, y + i * (opts.lead || (opts.size || 15) + 5), s, opts)).join('');

// Qubie: a round qubit with a pointer on top (its Bloch arrow), two eyes and feet.
// mood: 'happy' | 'curious' | 'unsure' | 'wow' | 'smug' | 'sleepy' | 'sad' | 'dizzy'
export function qubie(x, y, s = 1, mood = 'happy') {
  const mouths = {
    happy: `<path d="M-9 8 Q0 17 9 8" />`,
    curious: `<circle cx="1" cy="11" r="3.5" />`,
    unsure: `<path d="M-8 12 Q-3 8 2 12 T10 11" />`,
    wow: `<ellipse cx="0" cy="12" rx="5" ry="6.5" />`,
    smug: `<path d="M-7 11 Q3 14 10 6" />`,
    sleepy: `<path d="M-5 12 H5" />`,
    sad: `<path d="M-8 14 Q0 6 8 14" />`,
    dizzy: `<path d="M-8 12 Q-4 8 0 12 T8 12" />`,
  };
  const dot = (cx) => `<circle cx="${cx}" cy="-5" r="2.6" fill="${INK}" stroke="none" />`;
  const eyes = {
    sleepy: `<path d="M-13 -5 H-5 M5 -5 H13" />`,
    dizzy: `<path d="M-12 -8 L-6 -2 M-6 -8 L-12 -2 M6 -8 L12 -2 M12 -8 L6 -2" />`,
    wow: `<circle cx="-9" cy="-6" r="3.6" fill="${INK}" stroke="none" /><circle cx="9" cy="-6" r="3.6" fill="${INK}" stroke="none" />`,
    smug: `<path d="M-13 -6 H-5" />${dot(9)}`,
  };
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <circle r="26" stroke="${HI}" />
    <path d="M6 -25 L16 -44" stroke="${HI}" /><path d="M9 -41 L16 -44 L18 -37" stroke="${HI}" />
    ${eyes[mood] || dot(-9) + dot(9)}
    ${mouths[mood] || mouths.happy}
    <path d="M-10 25 L-12 36 M10 25 L12 36" /><path d="M-17 36 H-8 M8 36 H17" />
  </g>`;
}

// A wavy line: n full waves across width w, starting at (x, y).
export const wave = (x, y, w, amp, n, flip = false) => {
  let d = `M${x} ${y}`;
  const step = w / (n * 2);
  for (let i = 0; i < n * 2; i++) {
    const up = (i % 2 === 0) !== flip;
    d += ` q${step / 2} ${up ? -amp : amp} ${step} 0`;
  }
  return d;
};

// Straight arrow from (x1, y1) to (x2, y2). opts: stroke, width, dash, head (size).
export function arrow(x1, y1, x2, y2, opts = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1); const h = opts.head || 9;
  const p = (ang) => `${(x2 - h * Math.cos(a + ang)).toFixed(1)} ${(y2 - h * Math.sin(a + ang)).toFixed(1)}`;
  const st = `${opts.stroke ? ` stroke="${opts.stroke}"` : ''}${opts.width ? ` stroke-width="${opts.width}"` : ''}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2}"${st}${opts.dash ? ` stroke-dasharray="${opts.dash}"` : ''} /><path d="M${p(0.5)} L${x2} ${y2} L${p(-0.5)}"${st} />`;
}

// Speech bubble centred on (cx, cy), with a tail pointing towards (tx, ty).
// content: array of short lines. opts: w, h (auto from text), stroke, fill (text), size.
export function bubble(cx, cy, content, tx, ty, opts = {}) {
  const size = opts.size || 14; const lead = size + 4;
  const longest = Math.max(...content.map(s => s.length));
  const w = opts.w || Math.max(60, longest * size * 0.56 + 24);
  const h = opts.h || content.length * lead + 16;
  const x = cx - w / 2; const y = cy - h / 2; const stroke = opts.stroke || INK;
  const below = ty > cy; const by = below ? y + h : y;
  const bx = Math.min(Math.max(tx, x + 18), x + w - 18);
  const tail = `M${bx - 8} ${by} L${tx} ${ty} L${bx + 8} ${by}`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" stroke="${stroke}" /><path d="${tail}" stroke="${stroke}" />` +
    lines(cx, y + 8 + size, content, { size, fill: opts.fill || stroke, lead });
}

// Thought bubble: like bubble(), with little circles instead of a tail.
export function thought(cx, cy, content, tx, ty, opts = {}) {
  const size = opts.size || 14; const lead = size + 4;
  const longest = Math.max(...content.map(s => s.length));
  const w = opts.w || Math.max(60, longest * size * 0.56 + 28);
  const h = opts.h || content.length * lead + 18;
  const stroke = opts.stroke || INK;
  const mx = cx + (tx - cx) * 0.55; const my = cy + (ty - cy) * 0.55;
  const ex = cx + (tx - cx) * 0.8; const ey = cy + (ty - cy) * 0.8;
  return `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}" stroke="${stroke}" /><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="5" stroke="${stroke}" /><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="3" stroke="${stroke}" />` +
    lines(cx, cy - ((content.length - 1) * lead) / 2 + size * 0.35, content, { size, fill: opts.fill || stroke, lead });
}

// A labelled box (a gate, a machine, a card). opts: stroke, size, fill (text), rx.
export function box(x, y, w, h, label, opts = {}) {
  const stroke = opts.stroke || INK;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${opts.rx ?? 6}" stroke="${stroke}" />` +
    (label ? text(x + w / 2, y + h / 2 + (opts.size || 15) * 0.35, label, { size: opts.size, fill: opts.fill || stroke }) : '');
}

// Small marks: a tick, a cross, a star, and motion lines.
export const tick = (x, y, s = 1, stroke = HI) => `<path d="M${x - 8 * s} ${y} L${x - 2 * s} ${y + 7 * s} L${x + 10 * s} ${y - 9 * s}" stroke="${stroke}" stroke-width="3" />`;
export const cross = (x, y, s = 1, stroke = NO) => `<path d="M${x - 8 * s} ${y - 8 * s} L${x + 8 * s} ${y + 8 * s} M${x + 8 * s} ${y - 8 * s} L${x - 8 * s} ${y + 8 * s}" stroke="${stroke}" stroke-width="3" />`;
export const sparkle = (x, y, s = 1, stroke = HI) => `<path d="M${x} ${y - 9 * s} V${y + 9 * s} M${x - 9 * s} ${y} H${x + 9 * s} M${x - 5 * s} ${y - 5 * s} L${x + 5 * s} ${y + 5 * s} M${x + 5 * s} ${y - 5 * s} L${x - 5 * s} ${y + 5 * s}" stroke="${stroke}" stroke-width="2" />`;

// The canvas. Everything drawn inside gets the hand-drawn wobble.
export const frame = (inner) => `<svg viewBox="0 0 480 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs><filter id="sk-rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter></defs>
  <g filter="url(#sk-rough)" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${inner}</g>
</svg>`;
