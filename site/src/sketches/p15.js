// Phase 15: Capstone
import { INK, HI, NO, DIM, text, lines, qubie, wave, arrow, bubble, thought, box, tick, cross, sparkle, frame } from './kit.js';

// A sealed envelope, 70 wide and 44 tall, top-left corner at (x, y).
const envelope = (x, y, stroke = INK) => `<rect x="${x}" y="${y}" width="70" height="44" rx="3" stroke="${stroke}" /><path d="M${x} ${y} L${x + 35} ${y + 24} L${x + 70} ${y}" stroke="${stroke}" />`;

// A small sheet of paper with a doodle of a house on it, centred on (x, y).
const drawing = (x, y, stroke = INK) => `<rect x="${x - 20}" y="${y - 22}" width="40" height="44" rx="2" stroke="${stroke}" /><path d="M${x - 9} ${y + 10} V${y - 2} L${x} ${y - 11} L${x + 9} ${y - 2} V${y + 10} Z" stroke="${stroke}" />`;

// A padlock centred on (x, y).
const padlock = (x, y, stroke = INK) => `<rect x="${x - 14}" y="${y - 6}" width="28" height="24" rx="4" stroke="${stroke}" /><path d="M${x - 8} ${y - 6} V${y - 14} Q${x} ${y - 27} ${x + 8} ${y - 14} V${y - 6}" stroke="${stroke}" /><circle cx="${x}" cy="${y + 6}" r="2.6" fill="${stroke}" stroke="none" />`;

// A small boxy robot centred on (x, y).
const robot = (x, y, s = 1, stroke = INK) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${stroke}">
  <rect x="-18" y="-22" width="36" height="26" rx="4" /><path d="M0 -22 V-32" /><circle cx="0" cy="-35" r="3" />
  <circle cx="-7" cy="-10" r="2.4" fill="${stroke}" stroke="none" /><circle cx="7" cy="-10" r="2.4" fill="${stroke}" stroke="none" />
  <path d="M-6 -2 H6" /><rect x="-12" y="8" width="24" height="16" rx="3" /><path d="M-6 24 V30 M6 24 V30" />
</g>`;

export default {
  'p15-l01': {
    alt: 'Alice and Bob each hold an envelope, joined by an invisible thread. Qubie passes on a phone message: scramble number 2. Alice\'s drawing is crossed out and the same drawing appears at Bob\'s end.',
    caption: 'The drawing never travels. Only a phone call with a number does.',
    svg: () => frame(`
      ${text(60, 76, 'Alice')}${text(420, 76, 'Bob')}
      ${envelope(25, 88)}${envelope(385, 88, HI)}
      <path d="M96 92 Q240 8 384 92" stroke="${HI}" stroke-dasharray="3 8" />
      ${text(240, 30, 'invisible thread', { fill: HI })}
      ${drawing(60, 172, NO)}${cross(60, 172, 2.2)}
      ${text(64, 226, 'original: gone', { size: 14, fill: NO })}
      ${drawing(420, 172, HI)}${sparkle(458, 150, 0.8)}${sparkle(384, 200, 0.6)}
      ${text(414, 226, 'it\'s here now', { size: 14, fill: HI })}
      ${qubie(240, 182, 1, 'happy')}
      ${bubble(240, 100, ['scramble', 'number 2'], 230, 140)}
      ${arrow(112, 104, 186, 100, { dash: '5 6', head: 7 })}${arrow(294, 100, 372, 106, { dash: '5 6', head: 7 })}
      ${text(150, 126, 'phone', { size: 14, fill: DIM })}
    `)
  },
  'p15-l02': {
    alt: 'Qubie shouts through a megaphone into a dark hall with eight seats. Seven seats give faint echoes. One seat, where the friend sits, echoes back loudly.',
    caption: 'Each shout makes the right seat\'s echo louder and the others fade.',
    svg: () => {
      let seats = '';
      for (let i = 0; i < 8; i++) {
        const x = 172 + i * 39; const hit = i === 5; const st = hit ? HI : INK;
        seats += `<path d="M${x - 11} 196 V170 H${x + 11} V196 M${x - 14} 196 H${x + 14}" stroke="${st}" />`;
        seats += hit
          ? `<path d="M${x - 9} 156 Q${x} 146 ${x + 9} 156 M${x - 15} 138 Q${x} 122 ${x + 15} 138 M${x - 22} 118 Q${x} 96 ${x + 22} 118" stroke="${HI}" stroke-width="3" />`
          : `<path d="M${x - 7} 157 Q${x} 150 ${x + 7} 157" stroke="${DIM}" />`;
      }
      return frame(`
        ${qubie(52, 160, 1, 'wow')}
        <path d="M86 150 L122 132 V178 L86 160 Z" /><path d="M132 144 q6 11 0 22 M142 138 q9 17 0 34" stroke-width="2" />
        ${bubble(86, 54, ['HELLO?', '(twice)'], 60, 110)}
        ${seats}
        ${text(367, 82, 'your friend', { fill: HI })}
        ${text(240, 122, 'the rest fade', { fill: DIM })}
        ${text(308, 228, '8 seats, 2 shouts')}
      `);
    }
  },
  'p15-l03': {
    alt: 'Qubie walks round a treasure chest with a clipboard, writing down every lock. One old padlock is marked swap, another is marked keep. A lock-picking robot waits in the distance, not here yet.',
    caption: 'List every lock. Swap the weak ones before the robot turns up.',
    svg: () => frame(`
      ${qubie(62, 162, 1, 'curious')}
      ${bubble(88, 50, ['writing down', 'every lock'], 68, 112)}
      <rect x="98" y="150" width="30" height="40" rx="3" /><path d="M105 162 H121 M105 171 H121 M105 180 H115" stroke-width="1.8" />
      <rect x="160" y="124" width="150" height="76" rx="4" /><path d="M160 124 Q235 66 310 124" /><path d="M160 150 H310" />
      ${padlock(198, 172, NO)}${padlock(272, 172, HI)}
      ${text(198, 222, 'swap', { fill: NO })}${text(272, 222, 'keep', { fill: HI })}
      <path d="M342 150 H372" stroke="${DIM}" stroke-dasharray="3 7" />
      ${robot(415, 120, 1.1, DIM)}
      <path d="M437 138 L452 128 l5 -7" stroke="${DIM}" />
      ${text(410, 188, 'the robot:', { fill: DIM })}${text(410, 208, 'not here yet', { fill: DIM })}
    `)
  },
  'p15-l04': {
    alt: 'Qubie stands alone on a stage in a spotlight between two curtains and asks: er, line? A note says it is a dress rehearsal and nothing rides on it.',
    caption: 'A dress rehearsal: no audience, no marks, as many tries as you like.',
    svg: () => {
      const curtain = (x) => `<path d="M${x} 40 V190 M${x + 14} 40 Q${x + 8} 115 ${x + 14} 190 M${x + 28} 40 Q${x + 34} 115 ${x + 28} 190 M${x + 42} 40 V190" />`;
      let val = 'M38 40';
      for (let i = 0; i < 9; i++) val += ` q22.5 22 45 0`;
      return frame(`
        <path d="M38 22 H443 V40 H38 Z" /><path d="${val}" />
        ${curtain(38)}${curtain(401)}
        <path d="M30 190 H452" />
        <path d="M240 46 L196 190 M240 46 L284 190" stroke="${HI}" stroke-dasharray="4 8" />
        <ellipse cx="240" cy="190" rx="44" ry="7" stroke="${HI}" />
        ${qubie(240, 150, 1, 'unsure')}
        ${bubble(338, 96, ['er... line?'], 276, 132)}
        ${text(130, 120, 'take two', { size: 14, fill: DIM })}${text(130, 138, '(or ten)', { size: 14, fill: DIM })}
        ${text(240, 226, 'dress rehearsal: nothing rides on it')}
      `);
    }
  },
  'p15-l05': {
    alt: 'Qubie on a bike reaches a fork with three signs: build something, read up, and join a club. The road to build something is highlighted. Qubie says: small project first.',
    caption: 'You can ride now. If you only pick one road: go and build something.',
    svg: () => frame(`
      <circle cx="48" cy="198" r="15" /><circle cx="98" cy="198" r="15" /><path d="M48 198 L68 172 L98 198 M68 172 L78 198 M62 170 H74 M98 198 L92 168 H102" />
      ${qubie(68, 140, 0.7, 'happy')}
      ${bubble(108, 46, ['small project', 'first!'], 78, 104)}
      <path d="M126 192 Q230 176 316 78" stroke="${HI}" stroke-width="3" /><path d="M303 80 L316 78 L315 92" stroke="${HI}" stroke-width="3" />
      ${arrow(128, 198, 322, 146, { stroke: DIM, dash: '4 8' })}
      ${arrow(128, 206, 322, 214, { stroke: DIM, dash: '4 8' })}
      ${box(326, 40, 138, 38, 'build something', { stroke: HI })}
      ${box(332, 126, 110, 34, 'read up', { stroke: DIM, fill: INK })}
      ${box(332, 198, 110, 34, 'join a club', { stroke: DIM, fill: INK })}
      ${sparkle(310, 34, 0.7)}
    `)
  },
  'p15-l06': {
    alt: 'Qubie stands on a ledge part-way up a mountain, holding a medal. The mountain carries on upward into the clouds. Qubie says: wait, there\'s more mountain?',
    caption: 'A medal for the first rest stop. The mountain keeps going.',
    svg: () => {
      const cloud = (x, y, s = 1) => `<path d="M${x - 30 * s} ${y + 10 * s} q${-14 * s} ${-2 * s} ${-6 * s} ${-14 * s} q${4 * s} ${-12 * s} ${20 * s} ${-6 * s} q${12 * s} ${-14 * s} ${26 * s} 0 q${16 * s} ${-4 * s} ${16 * s} ${10 * s} q${8 * s} ${8 * s} ${-8 * s} ${10 * s} Z" stroke="${DIM}" />`;
      return frame(`
        <path d="M16 232 L186 152 H296 L386 54" />
        <path d="M60 232 L96 214 M300 232 L330 200 M352 232 L372 212" stroke="${DIM}" stroke-width="1.8" />
        ${cloud(404, 44, 1.1)}${cloud(446, 76, 0.6)}
        ${text(404, 46, '?', { size: 18, fill: DIM })}
        ${qubie(236, 116, 1, 'wow')}
        <path d="M282 84 L290 104 L298 84" stroke="${HI}" /><circle cx="290" cy="116" r="12" stroke="${HI}" />${tick(290, 117, 0.6)}
        ${sparkle(312, 96, 0.6)}
        ${bubble(118, 50, ['wait, there\'s', 'more mountain?'], 204, 92)}
        ${text(241, 178, 'first rest stop', { fill: HI })}
        ${arrow(372, 160, 414, 112, { stroke: DIM, head: 8 })}
        ${text(402, 184, 'keeps going', { size: 14, fill: DIM })}
      `);
    }
  }
};
