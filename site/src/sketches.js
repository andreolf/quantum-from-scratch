// Hand-drawn pictures for Beginner mode. Each one shows the lesson's everyday
// analogy with Qubie, the course's own character, and a one-line caption.
// The wobble comes from an SVG displacement filter, so the shapes below can
// stay simple. Pilot: Phase 0.

const INK = '#fff';
const HI = '#EEFF41';
const NO = '#FF6B81';
const HAND = `font-family="'Chalkboard SE','Comic Sans MS','Segoe Print','Bradley Hand',cursive"`;

const text = (x, y, s, opts = {}) =>
  `<text x="${x}" y="${y}" ${HAND} stroke="none" font-size="${opts.size || 15}" fill="${opts.fill || INK}" text-anchor="${opts.anchor || 'middle'}"${opts.weight ? ` font-weight="${opts.weight}"` : ''}>${s}</text>`;

// Qubie: a round qubit with a pointer on top (its Bloch arrow), two eyes and feet.
// mood: 'happy' | 'curious' | 'unsure'
function qubie(x, y, s = 1, mood = 'happy') {
  const mouth = mood === 'happy'
    ? `<path d="M-9 8 Q0 17 9 8" />`
    : mood === 'curious'
      ? `<circle cx="1" cy="11" r="3.5" />`
      : `<path d="M-8 12 Q-3 8 2 12 T10 11" />`;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <circle r="26" stroke="${HI}" />
    <path d="M6 -25 L16 -44" stroke="${HI}" /><path d="M9 -41 L16 -44 L18 -37" stroke="${HI}" />
    <circle cx="-9" cy="-5" r="2.6" fill="${INK}" stroke="none" /><circle cx="9" cy="-5" r="2.6" fill="${INK}" stroke="none" />
    ${mouth}
    <path d="M-10 25 L-12 36 M10 25 L12 36" /><path d="M-17 36 H-8 M8 36 H17" />
  </g>`;
}

const wave = (x, y, w, amp, n, flip = false) => {
  let d = `M${x} ${y}`;
  const step = w / (n * 2);
  for (let i = 0; i < n * 2; i++) {
    const up = (i % 2 === 0) !== flip;
    d += ` q${step / 2} ${up ? -amp : amp} ${step} 0`;
  }
  return d;
};

const frame = (inner) => `<svg viewBox="0 0 480 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs><filter id="sk-rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter></defs>
  <g filter="url(#sk-rough)" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${inner}</g>
</svg>`;

const SKETCHES = {
  'p00-l01': {
    alt: 'Two sound waves that line up make a bigger wave. Two waves that are out of step cancel to a flat line. Qubie listens with headphones.',
    caption: 'Wrong answers cancel. The right answer gets loud.',
    svg: () => frame(`
      <path d="${wave(30, 50, 130, 16, 3)}" /><path d="${wave(30, 85, 130, 16, 3)}" />
      <path d="M175 67 H205 M197 60 L205 67 L197 74" />
      <path d="${wave(220, 67, 130, 34, 3)}" stroke="${HI}" stroke-width="3" />
      ${text(285, 22, 'in step: LOUD', { fill: HI })}
      <path d="${wave(30, 160, 130, 16, 3)}" /><path d="${wave(30, 195, 130, 16, 3, true)}" stroke="${NO}" />
      <path d="M175 177 H205 M197 170 L205 177 L197 184" />
      <path d="M220 177 H350" stroke="${NO}" stroke-width="3" />
      ${text(285, 222, 'out of step: quiet', { fill: NO })}
      ${qubie(420, 125, 1, 'happy')}
      <path d="M393 118 Q420 78 447 118" /><rect x="386" y="114" width="10" height="20" rx="4" fill="${INK}" /><rect x="444" y="114" width="10" height="20" rx="4" fill="${INK}" />
    `)
  },
  'p00-l02': {
    alt: 'An ordinary coin under a cup is already heads or tails. A quantum coin under a cup is undecided until you look.',
    caption: 'Not secretly heads. Not secretly tails. Undecided until you look.',
    svg: () => frame(`
      ${text(110, 28, 'ordinary coin')}
      <path d="M60 150 L75 70 H145 L160 150 Z" /><path d="M45 150 H175" />
      <circle cx="110" cy="122" r="20" />${text(110, 128, 'H', { size: 18 })}
      ${text(110, 180, 'already decided,')}${text(110, 200, 'you just can\'t see it')}
      ${text(290, 28, 'quantum coin', { fill: HI })}
      <path d="M240 150 L255 70 H325 L340 150 Z" stroke="${HI}" /><path d="M225 150 H355" stroke="${HI}" />
      <circle cx="290" cy="122" r="20" stroke="${HI}" stroke-dasharray="5 6" />${text(290, 129, '?', { size: 22, fill: HI })}
      ${text(290, 180, 'undecided until', { fill: HI })}${text(290, 200, 'you look', { fill: HI })}
      ${qubie(425, 120, 1, 'curious')}
    `)
  },
  'p00-l03': {
    alt: 'One painting in a museum with two doors leading to it, labelled Beginner tour and Advanced tour.',
    caption: 'Same paintings, two tours. Switch whenever you like.',
    svg: () => frame(`
      <rect x="170" y="20" width="140" height="90" /><rect x="182" y="32" width="116" height="66" stroke="${HI}" />
      <circle cx="240" cy="65" r="20" stroke="${HI}" /><path d="M240 65 L254 49" stroke="${HI}" />
      <path d="M60 230 V140 Q60 120 80 120 H140 Q160 120 160 140 V230" />${text(110, 165, 'Beginner')}${text(110, 185, 'tour')}
      <path d="M110 118 Q150 80 185 100" stroke-dasharray="4 7" />
      <path d="M320 230 V140 Q320 120 340 120 H400 Q420 120 420 140 V230" />${text(370, 165, 'Advanced')}${text(370, 185, 'tour')}
      <path d="M370 118 Q330 80 295 100" stroke-dasharray="4 7" />
      <path d="M30 230 H450" />
      ${qubie(240, 185, 0.85, 'happy')}
    `)
  },
  'p00-l04': {
    alt: 'A newspaper with the headline "Quantum beats supercomputer". Qubie holds a magnifying glass and asks: faster at what?',
    caption: 'Every quantum headline deserves one question: faster at what?',
    svg: () => frame(`
      <path d="M40 35 H270 V215 H40 Z" />
      ${text(155, 68, 'QUANTUM BEATS', { size: 19, weight: 700 })}${text(155, 92, 'SUPERCOMPUTER!', { size: 19, weight: 700 })}
      <path d="M60 115 H250 M60 135 H250 M60 155 H170 M60 175 H250 M60 195 H210" stroke-width="1.8" opacity="0.6" />
      <rect x="185" y="145" width="65" height="40" />
      ${qubie(390, 150, 1.1, 'curious')}
      <circle cx="322" cy="120" r="20" stroke="${HI}" /><path d="M336 134 L356 152" stroke="${HI}" stroke-width="4" />
      <path d="M335 60 H455 Q465 60 465 70 V92 Q465 102 455 102 H400 L390 114 L388 102 H335 Q325 102 325 92 V70 Q325 60 335 60 Z" stroke="${HI}" />
      ${text(395, 87, 'faster at what?', { fill: HI })}
    `)
  },
  'p00-l05': {
    alt: 'A toolbox with a hammer and a screwdriver, next to a laser cutter aimed at an old padlock.',
    caption: 'A laser cutter won\'t hammer your nails. It will cut your old locks.',
    svg: () => frame(`
      <path d="M40 130 H200 V215 H40 Z" /><path d="M95 130 V108 H145 V130" /><path d="M40 160 H200" />
      <path d="M70 100 V50" /><rect x="52" y="30" width="40" height="20" />
      <path d="M170 100 V60" /><path d="M164 60 H176 V40 H164 Z" />
      ${text(120, 238, 'everyday tools')}
      <rect x="265" y="60" width="70" height="40" stroke="${HI}" /><path d="M300 100 V118" stroke="${HI}" />
      <path d="M300 122 L372 170" stroke="${HI}" stroke-dasharray="3 6" stroke-width="3" />
      ${text(300, 45, 'the weird new tool', { fill: HI })}
      <rect x="360" y="165" width="56" height="46" rx="5" /><path d="M372 165 V148 Q388 128 404 148 V165" />
      <circle cx="388" cy="186" r="5" /><path d="M368 176 L360 168 M374 170 L370 160" stroke="${NO}" />
      ${text(388, 238, 'old locks', { fill: NO })}
      ${qubie(240, 175, 0.85, 'unsure')}
    `)
  },
  'p00-l06': {
    alt: 'Qubie holds a single pencil. A pile of other art supplies is crossed out and labelled later.',
    caption: 'You need one pencil that works. The rest can wait.',
    svg: () => frame(`
      ${qubie(120, 140, 1.4, 'happy')}
      <path d="M165 150 L225 70" stroke="${HI}" stroke-width="7" /><path d="M225 70 L232 56 L218 62 Z" fill="${HI}" stroke="${HI}" />
      ${text(215, 40, 'the simulator', { fill: HI })}${text(215, 215, 'start here', { fill: HI })}
      <g opacity="0.55">
        <path d="M320 180 L340 90 M350 180 L352 85 M385 180 L372 95 M415 180 L425 100" />
        <rect x="300" y="180" width="140" height="34" />
        <circle cx="340" cy="84" r="7" /><path d="M346 78 H358 V92 H346 Z" /><circle cx="372" cy="88" r="7" /><path d="M419 92 L431 92 L425 104 Z" />
      </g>
      <path d="M295 75 L445 220 M445 75 L295 220" stroke="${NO}" stroke-width="3" />
      ${text(370, 58, 'later', { fill: NO })}
    `)
  },
  'p00-l07': {
    alt: 'A winding road from training wheels to the big ride, with seven flags along it. Qubie rides a bike at the start.',
    caption: 'Start with training wheels. Finish with the big ride.',
    svg: () => {
      const stops = [[105, 205], [165, 178], [215, 200], [270, 160], [320, 185], [370, 130], [425, 70]];
      const flags = stops.map(([x, y], i) => `<path d="M${x} ${y} V${y - 26}" /><path d="M${x} ${y - 26} L${x + 15} ${y - 20} L${x} ${y - 14} Z" ${i === 6 ? `fill="${HI}" stroke="${HI}"` : ''} />${text(x + 5, y + 18, String(i + 1), { size: 13 })}`).join('');
      return frame(`
        <path d="M30 215 C100 215 130 170 170 180 S230 215 270 165 S330 200 370 135 S410 80 455 60" stroke="${HI}" stroke-width="3" stroke-dasharray="2 9" />
        ${flags}
        ${text(425, 34, 'certificate', { fill: HI })}
        <circle cx="42" cy="196" r="13" /><circle cx="82" cy="196" r="13" /><path d="M42 196 L58 174 L82 196 M58 174 L66 196 M54 172 H64" />
        ${qubie(60, 150, 0.6, 'happy')}
        ${text(70, 238, 'you are here')}
      `);
    }
  }
};

export const hasSketch = (lessonId) => Object.prototype.hasOwnProperty.call(SKETCHES, lessonId);

// The figure for a lesson's Beginner text, or '' when it has none.
export function sketchHtml(lessonId) {
  const s = SKETCHES[lessonId];
  if (!s) return '';
  return `<figure class="sketch" role="group" aria-label="${s.alt.replace(/"/g, '&quot;')}">${s.svg()}<figcaption>${s.caption}</figcaption></figure>`;
}

// Put the sketch after the first paragraph of the Beginner text.
export function withSketch(lessonId, html) {
  const fig = sketchHtml(lessonId);
  if (!fig) return html;
  const i = html.indexOf('</p>');
  return i === -1 ? fig + html : html.slice(0, i + 4) + fig + html.slice(i + 4);
}
