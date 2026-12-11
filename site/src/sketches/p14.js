// Phase 14: Post-quantum cryptography
import { INK, HI, NO, DIM, text, lines, qubie, wave, arrow, bubble, thought, box, tick, cross, sparkle, frame } from './kit.js';

// A padlock. (x, y) is the top-middle of the body; the shackle rises above it.
// opts: open (shackle swung up), label (drawn on the body instead of a keyhole), size.
const lock = (x, y, s = 1, stroke = INK, opts = {}) =>
  `<g transform="translate(${x} ${y}) scale(${s})" stroke="${stroke}"><rect x="-18" y="-6" width="36" height="30" rx="4" /><path d="${opts.open ? 'M-10 -6 V-22 Q0 -38 10 -22 V-16' : 'M-10 -6 V-18 Q0 -34 10 -18 V-6'}" />${opts.label ? '' : `<circle cx="0" cy="6" r="3" /><path d="M0 9 V16" />`}</g>` +
  (opts.label ? text(x, y + 9 * s + (opts.size || 15) * 0.35, opts.label, { size: opts.size, fill: stroke }) : '');

// A key lying flat, bow at (x, y), teeth to the right.
const key = (x, y, stroke = HI) =>
  `<circle cx="${x}" cy="${y}" r="7" stroke="${stroke}" /><path d="M${x + 7} ${y} H${x + 32} M${x + 22} ${y} V${y + 7} M${x + 29} ${y} V${y + 6}" stroke="${stroke}" />`;

// The eavesdropper: a head in a hat, peeking. Head centre at (x, y).
const snoop = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" stroke="${NO}"><circle r="15" /><path d="M-23 -9 H23 M-13 -9 V-24 H13 V-9" /><circle cx="-5" cy="-1" r="2.2" fill="${NO}" stroke="none" /><circle cx="6" cy="-1" r="2.2" fill="${NO}" stroke="none" /><path d="M-5 8 H6" /></g>`;

// A plain stick-figure friend. Feet at y + 34, head top at about y - 52.
const pal = (x, y) =>
  `<circle cx="${x}" cy="${y - 38}" r="14" /><circle cx="${x - 5}" cy="${y - 40}" r="1.8" fill="${INK}" stroke="none" /><circle cx="${x + 5}" cy="${y - 40}" r="1.8" fill="${INK}" stroke="none" /><path d="M${x - 5} ${y - 33} Q${x} ${y - 29} ${x + 5} ${y - 33}" /><path d="M${x} ${y - 24} V${y + 8} M${x} ${y + 8} L${x - 11} ${y + 34} M${x} ${y + 8} L${x + 11} ${y + 34}" />`;

// A rubber stamp, base bottom-middle at (x, y).
const stamp = (x, y, stroke = INK) =>
  `<circle cx="${x}" cy="${y - 28}" r="7" stroke="${stroke}" /><path d="M${x} ${y - 21} V${y - 10}" stroke="${stroke}" /><rect x="${x - 14}" y="${y - 10}" width="28" height="10" rx="2" stroke="${stroke}" />`;

// A paint pot, top-left at (x, y), 36 wide.
const pot = (x, y, stroke = INK) =>
  `<path d="M${x} ${y} H${x + 36} L${x + 32} ${y + 28} H${x + 4} Z" stroke="${stroke}" /><path d="M${x + 2} ${y} Q${x + 18} ${y - 20} ${x + 34} ${y}" stroke="${stroke}" /><path d="M${x + 5} ${y + 9} q7 -5 13 0 t13 0" stroke="${stroke}" />`;

// A closed door, top-left at (x, y).
const door = (x, y, w, h, stroke = INK) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" stroke="${stroke}" /><circle cx="${x + w - 11}" cy="${y + h / 2 + 6}" r="3" stroke="${stroke}" />`;

export default {
  'p14-l01': {
    alt: 'Qubie sends a box snapped shut with a padlock to a friend who holds the only key. A snoop in a hat stares at the locked box and complains that it has no key.',
    caption: 'Anyone can snap the padlock shut. Only your friend has the key.',
    svg: () => frame(`
      ${qubie(58, 135, 0.95, 'happy')}
      <path d="M100 140 H180" stroke-dasharray="4 8" />
      <rect x="195" y="105" width="90" height="62" rx="4" /><path d="M195 122 H285" />
      ${lock(240, 138, 0.85, HI)}
      ${text(240, 84, 'snapped shut', { fill: HI })}
      ${arrow(300, 140, 368, 140, { dash: '4 8' })}
      ${pal(420, 150)}
      <path d="M420 122 L394 136" />${key(358, 106, HI)}
      ${text(408, 84, 'has the only key')}
      ${snoop(232, 210, 0.95)}
      ${text(326, 216, '"no key. rude."', { fill: NO })}
    `)
  },
  'p14-l02': {
    alt: 'Two eggs labelled 61 and 53 are easily scrambled together into a pan labelled 3233. The arrow going back from the pan to the eggs is crossed out. Qubie wonders which two eggs it was.',
    caption: 'Multiplying is easy. Undoing it is like unscrambling eggs.',
    svg: () => frame(`
      <ellipse cx="50" cy="95" rx="21" ry="27" />${text(50, 101, '61')}
      <ellipse cx="108" cy="95" rx="21" ry="27" />${text(108, 101, '53')}
      ${text(88, 152, 'two secret primes')}
      ${arrow(150, 80, 262, 80, { stroke: HI })}
      ${text(206, 62, 'multiply: easy', { fill: HI })}
      ${arrow(262, 112, 150, 112, { stroke: NO, dash: '5 7' })}
      ${cross(206, 112, 0.8)}
      <circle cx="322" cy="95" r="44" /><path d="M364 82 L446 62" stroke-width="6" />
      <path d="M294 78 q8 -10 16 0 t16 0 t16 0 M296 112 q8 10 16 0 t16 0 t14 0" stroke="${HI}" />
      ${text(322, 101, '3233', { size: 17, fill: HI })}
      ${text(322, 162, 'public')}
      ${qubie(215, 196, 0.85, 'unsure')}
      ${bubble(358, 206, ['which two eggs', 'was it again?'], 252, 190)}
    `)
  },
  'p14-l03': {
    alt: 'Qubie and a friend swap pots of mixed paint in the open, and each ends up with a pot of the same secret colour. A snoop in the middle saw both mixes and is still stuck.',
    caption: 'Swap mixed paint in public, end with the same secret colour.',
    svg: () => frame(`
      ${qubie(60, 92, 0.85, 'happy')}
      ${pal(420, 92)}
      ${text(240, 28, 'Qubie\'s mix')}
      ${pot(222, 44)}
      <path d="M104 60 H212" />${arrow(268, 60, 376, 60)}
      ${pot(222, 112)}
      <path d="M376 128 H268" />${arrow(212, 128, 104, 128)}
      ${text(240, 162, 'friend\'s mix')}
      ${pot(44, 172, HI)}${text(64, 226, 'same colour', { fill: HI })}
      ${pot(400, 172, HI)}${text(416, 226, 'same colour', { fill: HI })}
      ${sparkle(98, 172, 0.7)}${sparkle(388, 172, 0.7)}
      ${snoop(240, 200, 0.9)}
      ${text(240, 238, 'saw both mixes. still stuck.', { fill: NO, size: 14 })}
    `)
  },
  'p14-l04': {
    alt: 'A smooth curve that is a mirror image above and below a dashed line. A straight line through points A and B meets the curve at a third point, which is flipped across the mirror line to give A plus B. Qubie looks on, unconvinced.',
    caption: 'Draw a line, find the third point, flip it. That counts as adding.',
    svg: () => {
      const f = (x) => Math.sqrt(x * x * x - 2 * x + 2);
      const px = (x) => (150 + 60 * x).toFixed(1);
      const xs = []; for (let x = -1.769; x <= 2.1; x += 0.08) xs.push(x); xs.push(2.1);
      const up = xs.map(x => `${px(x)} ${(125 - 28 * f(x)).toFixed(1)}`);
      const down = xs.map(x => `${px(x)} ${(125 + 28 * f(x)).toFixed(1)}`).reverse();
      const dotAt = (x, y, c) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}" stroke="none" />`;
      return frame(`
        <path d="M18 125 H296" stroke="${DIM}" stroke-dasharray="5 7" />
        <path d="M${down.join(' L')} L${up.join(' L')}" />
        <path d="M24 98.8 L274 72.3" stroke-width="1.8" />
        ${dotAt(54, 95.6, INK)}${dotAt(150, 85.4, INK)}${dotAt(249, 74.9, INK)}
        ${text(50, 82, 'A')}${text(146, 71, 'B')}
        ${arrow(249, 84, 249, 164, { stroke: HI, dash: '4 6' })}
        ${dotAt(249, 175.1, HI)}
        ${text(204, 200, 'A + B', { fill: HI })}
        ${text(304, 121, 'mirror', { fill: DIM, anchor: 'start' })}
        ${qubie(404, 170, 1, 'unsure')}
        ${bubble(384, 50, ['line, bounce, flip.', 'apparently: adding'], 404, 118)}
      `);
    }
  },
  'p14-l05': {
    alt: 'An escalator carries Qubie up a secret number of steps to a public landing. At the bottom a snoop stares at a control panel that has an up button but no down button.',
    caption: 'Riding up is quick. Finding the way back down is the hard part.',
    svg: () => {
      let steps = 'M108 208';
      for (let i = 0; i < 8; i++) steps += ` h27.5 v-12`;
      return frame(`
        <path d="M18 208 H108" /><path d="${steps}" /><path d="M328 112 H464" />
        <path d="M108 178 L328 82" />
        ${lines(138, 84, ['secret number', 'of steps'], { fill: HI })}
        ${qubie(400, 80, 0.85, 'smug')}
        ${text(396, 134, 'public landing')}
        ${snoop(250, 196, 0.9)}
        <rect x="296" y="150" width="160" height="56" rx="6" />
        ${box(308, 162, 56, 32, 'UP', { stroke: HI })}
        <rect x="378" y="162" width="66" height="32" rx="6" stroke="${NO}" stroke-dasharray="4 6" />
        ${text(411, 183, 'DOWN', { fill: NO })}
        ${text(376, 230, 'no down button', { fill: NO })}
      `);
    }
  },
  'p14-l06': {
    alt: 'A safe holds the secret stamp. On the wall hangs the public print, and next to it a signed app carrying the same mark. The two marks match. Qubie looks pleased.',
    caption: 'Keep the stamp in the safe. Show everyone the print.',
    svg: () => {
      const mark = (x, y) => `<circle cx="${x}" cy="${y}" r="15" stroke="${HI}" />${sparkle(x, y, 0.75)}`;
      return frame(`
        <rect x="24" y="52" width="108" height="112" rx="6" /><rect x="36" y="64" width="84" height="88" rx="4" />
        <circle cx="64" cy="108" r="12" /><path d="M64 96 V102 M98 96 V120" />
        <path d="M36 164 V172 M120 164 V172" />
        ${lines(78, 196, ['secret stamp', 'stays in here'])}
        ${qubie(196, 150, 1, 'smug')}
        ${stamp(240, 176, HI)}
        ${text(312, 32, 'public print')}
        <rect x="272" y="44" width="80" height="92" />${mark(312, 92)}
        <path d="M312 44 V38" />
        ${text(420, 32, 'signed app')}
        <rect x="384" y="44" width="72" height="92" /><path d="M396 60 H444 M396 74 H444 M396 88 H426" stroke-width="1.8" opacity="0.6" />
        ${mark(432, 112)}
        <path d="M318 112 Q350 168 356 176 M426 130 Q392 168 384 176" stroke="${HI}" stroke-dasharray="3 6" />
        ${tick(370, 186, 1.1)}
        ${text(370, 226, 'marks match', { fill: HI })}
      `);
    }
  },
  'p14-l07': {
    alt: 'A padlock with the code 15. Beside it a row of bars shows the pattern 1, 2, 4, 8 and then 1, 2, 4, 8 again, with a bracket marking that it repeats every four. Qubie says it does not guess, it finds the beat.',
    caption: 'Shor doesn\'t try keys. It spots the repeat, and the lock gives way.',
    svg: () => {
      const vals = [1, 2, 4, 8, 1, 2, 4, 8];
      const bars = vals.map((v, i) => {
        const x = 150 + 37 * i; const h = v * 10; const c = i < 4 ? HI : INK;
        return `<rect x="${x}" y="${152 - h}" width="22" height="${h}" stroke="${c}" />${text(x + 11, 172, String(v), { size: 14, fill: c })}`;
      }).join('');
      return frame(`
        ${text(62, 34, 'code: 15')}
        ${lock(62, 86, 1.15)}
        ${bars}
        <path d="M146 152 H446" stroke="${DIM}" />
        <path d="M148 58 V50 H286 V58" stroke="${HI}" />
        ${text(217, 38, 'repeats every 4', { fill: HI })}
        <path d="M296 58 V50 H434 V58" stroke="${DIM}" />
        ${text(365, 38, 'and again', { fill: DIM })}
        ${qubie(62, 186, 0.9, 'smug')}
        ${bubble(276, 216, ['I don\'t guess. I find the beat.'], 122, 186)}
      `);
    }
  },
  'p14-l08': {
    alt: 'A snoop feeds a scrambled card into a machine labelled quantum unscrambler, and a card showing the secret comes out. Qubie protests that it was scrambled.',
    caption: 'A second Shor recipe undoes the scramble. Hence the new locks.',
    svg: () => frame(`
      ${qubie(62, 160, 1, 'wow')}
      ${bubble(92, 54, ['hey, that was', 'scrambled!'], 70, 108)}
      ${text(196, 100, 'scrambled')}
      <rect x="164" y="110" width="64" height="44" rx="4" />
      <path d="M174 124 q6 -9 12 2 t12 -2 t12 4 M174 142 q7 6 13 -3 t12 3 t10 -4" />
      ${arrow(234, 132, 262, 132)}
      <rect x="268" y="88" width="112" height="90" rx="8" stroke="${NO}" />
      ${lines(324, 128, ['quantum', 'unscrambler'], { fill: NO, size: 14 })}
      <path d="M380 150 H396 V164" stroke="${NO}" /><circle cx="284" cy="166" r="4" stroke="${NO}" /><circle cx="298" cy="166" r="4" stroke="${NO}" />
      ${snoop(324, 64, 0.95)}
      ${arrow(386, 124, 410, 124, { stroke: HI })}
      <rect x="416" y="100" width="46" height="50" rx="4" stroke="${HI}" />${text(439, 134, '7', { size: 26, fill: HI })}
      ${text(434, 176, 'secret', { fill: HI })}
      ${text(262, 224, 'no such machine yet. plan anyway.', { fill: DIM })}
    `)
  },
  'p14-l09': {
    alt: 'A huge castle outline with the old estimate of 20 million bricks crossed out and a new one of under 1 million. Next to it Qubie stands by a tiny pile of about a thousand bricks.',
    caption: 'The castle keeps needing fewer bricks. We still have a small pile.',
    svg: () => {
      const brick = (x, y) => `<rect x="${x}" y="${y}" width="30" height="14" rx="2" /><path d="M${x + 6} ${y} v-4 h6 v4 M${x + 18} ${y} v-4 h6 v4" />`;
      return frame(`
        <path d="M16 208 H464" />
        <path d="M262 208 V58 H284 V40 H306 V58 H328 V40 H350 V58 H372 V40 H394 V58 H416 V40 H438 V58 H456 V208" stroke="${DIM}" stroke-dasharray="6 7" />
        <path d="M338 208 V176 Q359 152 380 176 V208" stroke="${DIM}" stroke-dasharray="6 7" />
        ${text(359, 88, '20 million', { fill: NO })}<path d="M312 82 H406" stroke="${NO}" />
        ${text(359, 114, 'under 1 million', { fill: HI })}
        ${text(359, 138, 'bricks needed')}
        ${qubie(62, 174, 0.95, 'happy')}
        ${bubble(128, 58, ['only a thousand', 'times short!'], 76, 124)}
        ${brick(136, 194)}${brick(170, 194)}${brick(153, 176)}
        ${text(160, 232, 'we have: about 1,000')}
      `);
    }
  },
  'p14-l10': {
    alt: 'A small padlock marked 128 is labelled weakened. An arrow points to a much bigger padlock marked 256. Qubie, holding a lock pick, admits that even with the shortcut it would still take billions of years.',
    caption: 'Grover only weakens the lock. Fit a bigger one and carry on.',
    svg: () => frame(`
      ${lock(66, 140, 1.3, INK, { label: '128', size: 15 })}
      ${text(66, 204, 'weakened', { fill: NO })}
      ${arrow(104, 152, 170, 152)}
      ${text(136, 136, 'go bigger')}
      ${lock(236, 132, 2.5, HI, { label: '256', size: 26 })}
      ${text(236, 226, 'still far too strong', { fill: HI })}
      ${qubie(400, 176, 1, 'unsure')}
      <path d="M372 190 L346 176" /><path d="M346 176 l-7 2" />
      ${bubble(382, 60, ['took the shortcut.', 'still billions', 'of years.'], 404, 124)}
    `)
  },
  'p14-l11': {
    alt: 'Three doors. The one with the old public-key locks swings open. The doors marked AES-256 and new locks stay shut. Qubie corrects the myth: some doors, not all doors.',
    caption: 'Quantum computers pick some locks. Not every lock. Not next year.',
    svg: () => frame(`
      <path d="M16 204 H464" />
      ${qubie(70, 170, 0.95, 'smug')}
      ${bubble(84, 62, ['"all doors"?', 'some doors.'], 76, 120)}
      ${text(204, 50, 'old locks', { fill: NO })}
      <rect x="170" y="64" width="68" height="140" rx="3" stroke="${NO}" stroke-dasharray="5 7" />
      <path d="M170 64 L212 80 V220 L170 204" stroke="${NO}" /><circle cx="203" cy="150" r="3" stroke="${NO}" />
      ${text(304, 50, 'AES-256')}
      ${door(270, 64, 68, 140)}${lock(304, 112, 0.7)}
      ${text(404, 50, 'new locks', { fill: HI })}
      ${door(370, 64, 68, 140, HI)}${lock(404, 112, 0.7, HI)}
      ${text(232, 236, 'opens', { fill: NO })}${text(304, 236, 'holds')}${text(404, 236, 'holds', { fill: HI })}
    `)
  },
  'p14-l12': {
    alt: 'A snoop stands by a shelf of stolen locked boxes, thinking that it can wait. Qubie looks on sadly and says one of them is its diary.',
    caption: 'Stolen today, opened whenever the lock-picker turns up.',
    svg: () => {
      const crate = (x, y) => `<rect x="${x}" y="${y}" width="44" height="32" rx="3" />${lock(x + 22, y + 14, 0.42, HI)}`;
      return frame(`
        ${qubie(66, 172, 1, 'sad')}
        ${bubble(96, 76, ['that\'s my diary'], 76, 122)}
        ${snoop(236, 132, 1.25)}
        <path d="M222 152 L204 214 H268 L250 152" stroke="${NO}" /><path d="M236 156 V214" stroke="${NO}" />
        ${thought(236, 46, ['I can wait.'], 240, 96, { stroke: NO })}
        ${text(386, 36, 'the "later" shelf', { fill: DIM })}
        <path d="M312 50 V192 M460 50 V192 M312 112 H460 M312 192 H460" />
        ${crate(326, 80)}${crate(396, 80)}
        ${crate(326, 160)}${crate(396, 160)}
        ${text(386, 220, 'stolen today,', { fill: NO })}${text(386, 238, 'opened later', { fill: NO })}
      `);
    }
  },
  'p14-l13': {
    alt: 'A grid of dots with one secret spot circled. Two clue arrows point near the secret spot but both miss slightly. Qubie reads a clue that says about twelve steps that way, ish.',
    caption: 'Every clue is slightly wrong on purpose. That is the whole lock.',
    svg: () => {
      let dots = '';
      for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
        const x = 246 + 40 * c + 8 * r; const y = 36 + 38 * r;
        if (r === 2 && c === 3) continue;
        dots += `<circle cx="${x}" cy="${y}" r="2.6" fill="${DIM}" stroke="none" />`;
      }
      return frame(`
        ${dots}
        <circle cx="382" cy="112" r="4" fill="${HI}" stroke="none" /><circle cx="382" cy="112" r="13" stroke="${HI}" stroke-dasharray="4 5" />
        ${text(430, 96, 'secret', { fill: HI, size: 14 })}
        ${arrow(130, 150, 350, 92, { stroke: NO, dash: '6 7' })}
        ${arrow(130, 162, 366, 146, { stroke: NO, dash: '6 7' })}
        ${cross(356, 84, 0.45)}${cross(374, 146, 0.45)}
        ${qubie(74, 168, 1, 'unsure')}
        <rect x="100" y="172" width="34" height="42" rx="3" /><path d="M107 184 H127 M107 194 H127 M107 204 H120" stroke-width="1.8" />
        ${bubble(112, 58, ['"about 12 steps', 'that way. ish."'], 82, 118)}
        ${text(346, 232, 'every clue: slightly off', { fill: NO })}
      `);
    }
  },
  'p14-l14': {
    alt: 'A tree whose leaves are rubber stamps. The root at the top is the public key. One stamp is crossed out because it has been used. Qubie holds a stamp and says there are plenty more.',
    caption: 'Each stamp signs once. So you keep a whole tree of them.',
    svg: () => {
      const leaves = [204, 268, 332, 396];
      return frame(`
        <circle cx="300" cy="44" r="11" stroke="${HI}" />
        ${text(320, 40, 'root = public key', { fill: HI, anchor: 'start', size: 14 })}
        <path d="M292 52 L242 88 M308 52 L358 88" />
        <circle cx="236" cy="96" r="9" /><circle cx="364" cy="96" r="9" />
        <path d="M230 103 L208 136 M242 103 L264 136 M358 103 L336 136 M370 103 L392 136" />
        ${leaves.map((x, i) => stamp(x, 184, i === 1 ? DIM : INK)).join('')}
        ${cross(268, 166, 1.3)}
        ${text(268, 208, 'used', { fill: NO, size: 14 })}
        ${text(300, 234, 'each stamp: one use only')}
        ${qubie(76, 168, 1, 'happy')}
        ${stamp(124, 190, HI)}
        ${bubble(84, 60, ['plenty more', 'where that', 'came from'], 80, 118)}
      `);
    }
  },
  'p14-l15': {
    alt: 'Qubie as a lock inspector with a clipboard. Sixty-nine locks went in. Three stand on a shelf with ticks, one spare sits beside them, and the rest are in a bin.',
    caption: 'Sixty-nine locks went in. Three standards and a spare came out.',
    svg: () => frame(`
      ${qubie(70, 170, 1, 'smug')}
      <rect x="100" y="158" width="32" height="42" rx="3" /><path d="M110 158 v-5 h12 v5" />${tick(116, 176, 0.5)}${tick(116, 190, 0.5)}
      ${bubble(84, 64, ['we shook them', 'very hard.'], 78, 120)}
      ${text(262, 28, '69 locks went in')}
      ${[204, 262, 320].map(x => tick(x, 54, 0.8) + lock(x, 112, 1, HI)).join('')}
      <path d="M172 140 H352" stroke="${HI}" />
      ${text(262, 164, '3 passed inspection', { fill: HI })}
      ${lock(416, 112, 1, DIM)}<path d="M388 140 H444" stroke="${DIM}" />
      ${text(416, 164, '1 spare', { fill: DIM })}
      <path d="M352 192 L362 236 H424 L434 192 Z" stroke="${NO}" />
      <path d="M368 192 V180 Q376 168 384 180 V192 M396 192 L400 176 Q410 166 416 180 L414 192" stroke="${NO}" />
      ${text(342, 222, 'the rest', { fill: NO, anchor: 'end' })}
    `)
  },
  'p14-l16': {
    alt: 'A to-do list with ticks: list the doors, big ones first, double locks, deadline 2035. A door wears two padlocks, one old and one new. Qubie calls it belt and braces.',
    caption: 'For now, fit an old lock and a new lock together.',
    svg: () => frame(`
      <rect x="22" y="34" width="156" height="150" rx="4" />
      ${tick(42, 62, 0.6)}${text(58, 68, 'list the doors', { anchor: 'start', size: 14 })}
      ${tick(42, 94, 0.6)}${text(58, 100, 'big ones first', { anchor: 'start', size: 14 })}
      <rect x="35" y="119" width="14" height="14" rx="2" stroke="${HI}" />${text(58, 132, 'double locks', { anchor: 'start', size: 14, fill: HI })}
      <path d="M36 148 H164" stroke-width="1.8" opacity="0.6" />
      ${text(100, 172, 'deadline: 2035', { size: 14 })}
      ${qubie(238, 174, 0.95, 'happy')}
      ${bubble(238, 72, ['belt and', 'braces.'], 240, 126)}
      <path d="M296 212 H436" />
      ${door(310, 36, 112, 176)}
      ${lock(360, 88, 0.9)}${text(432, 100, 'old', { anchor: 'start' })}
      ${lock(360, 160, 0.9, HI)}${text(432, 172, 'new', { anchor: 'start', fill: HI })}
      ${text(366, 236, 'two locks, one door', { fill: HI })}
    `)
  },
  'p14-l17': {
    alt: 'Above, a tube carrying marbles that fades out, with a price tag reading pricey and a note that it runs out at about 100 kilometres. Below, a plain padlock that works on any computer. Qubie stands by the padlock.',
    caption: 'Agencies say: skip the magic marbles, fit the new maths lock.',
    svg: () => frame(`
      ${text(176, 32, 'physics: marbles in a tube')}
      <path d="M40 52 H250 M40 84 H250" /><ellipse cx="40" cy="68" rx="7" ry="16" />
      <path d="M250 52 H330 M250 84 H330" stroke-dasharray="5 8" stroke="${DIM}" />
      <circle cx="80" cy="68" r="9" /><circle cx="130" cy="68" r="9" /><circle cx="180" cy="68" r="9" /><circle cx="232" cy="68" r="9" stroke="${DIM}" stroke-dasharray="3 5" />
      ${lines(402, 62, ['runs out at', 'about 100 km'], { fill: NO })}
      <path d="M110 84 V100" stroke="${NO}" />${box(76, 100, 68, 26, 'pricey', { stroke: NO, size: 14 })}
      ${lock(96, 182, 1.3, HI)}
      ${tick(148, 190, 1)}
      ${text(178, 180, 'maths: a new lock', { fill: HI, anchor: 'start' })}
      ${text(178, 204, 'any computer will do', { fill: HI, anchor: 'start' })}
      ${qubie(410, 178, 1, 'happy')}
    `)
  },
  'p14-l18': {
    alt: 'A building full of doors. Three doors are ticked as done and five still wear old locks. Qubie arrives with a toolbox, saying old locks out, new locks in.',
    caption: 'The whole phase in one job: find the old locks and swap them.',
    svg: () => {
      const done = [1, 4, 6]; let doors = '';
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
        const i = r * 4 + c; const x = 240 + 54 * c; const y = 58 + 78 * r; const ok = done.includes(i);
        doors += door(x, y, 34, 54, ok ? HI : NO) + (ok ? tick(x + 15, y + 22, 0.6) : '');
      }
      return frame(`
        <path d="M16 212 H464" />
        <rect x="222" y="36" width="234" height="176" />
        ${doors}
        ${qubie(84, 178, 0.95, 'happy')}
        <rect x="126" y="186" width="52" height="26" rx="3" /><path d="M140 186 V176 H164 V186 M126 196 H178" />
        ${bubble(104, 66, ['old locks out,', 'new locks in.'], 88, 128)}
        ${text(339, 234, 'three done, five to go')}
      `);
    }
  }
};
