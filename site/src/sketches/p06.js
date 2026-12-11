// Phase 6: Entanglement
import { INK, HI, NO, DIM, text, qubie, arrow, bubble, thought, box, tick, cross, sparkle, wave, frame } from './kit.js';

// A sheet of paper with a few scribbled lines on it.
const sheet = (x, y, w, h, c = INK) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" />`;
  for (let i = 1; i <= 3; i++) s += `<path d="M${x + 8} ${y + i * h / 4} H${x + w - (i === 3 ? w / 3 : 8)}" stroke="${c}" stroke-width="1.5" />`;
  return s;
};

// A die showing three.
const die = (x, y) => `<rect x="${x}" y="${y}" width="50" height="50" rx="9" stroke="${HI}" />` +
  [[13, 13], [25, 25], [37, 37]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="4" fill="${HI}" stroke="none" />`).join('');

// A notepad with a name and a row of results.
const pad = (x, y, name, row, c = INK) => `<rect x="${x}" y="${y}" width="124" height="92" rx="5" stroke="${c}" /><path d="M${x} ${y + 34} H${x + 124}" stroke="${c}" stroke-width="1.5" />` +
  text(x + 62, y + 24, name, { fill: c }) + text(x + 62, y + 70, row, { size: 19, fill: c });

// A telephone handset.
const phone = (x, y, c = INK) => `<path d="M${x - 22} ${y + 6} Q${x} ${y - 20} ${x + 22} ${y + 6}" stroke="${c}" stroke-width="4" /><circle cx="${x - 22}" cy="${y + 9}" r="6" stroke="${c}" /><circle cx="${x + 22}" cy="${y + 9}" r="6" stroke="${c}" />`;

// A linked pair token: two small circles joined by a line.
const pair = (x, y, c = HI) => `<circle cx="${x - 12}" cy="${y}" r="7" stroke="${c}" /><circle cx="${x + 12}" cy="${y}" r="7" stroke="${c}" /><path d="M${x - 5} ${y} H${x + 5}" stroke="${c}" />`;

export default {
  'p06-l01': {
    alt: 'Left: two marbles, each with its own sheet of notes. Right: two linked coins that share a single sheet. Qubie tries to cut the shared sheet in two with scissors and cannot.',
    caption: 'Product: a sheet of notes each. Entangled: one sheet, and it won\'t split.',
    svg: () => frame(`
      ${text(97, 34, 'product')}
      ${sheet(45, 52, 44, 56)}${sheet(105, 52, 44, 56)}
      <path d="M67 112 V130 M127 112 V130" stroke="${DIM}" stroke-dasharray="3 5" />
      <circle cx="67" cy="152" r="17" /><circle cx="127" cy="152" r="17" />
      ${text(97, 204, 'a sheet each')}
      ${text(372, 34, 'entangled', { fill: HI })}
      ${sheet(312, 52, 120, 56, HI)}
      <path d="M372 112 V130" stroke="${DIM}" stroke-dasharray="3 5" />
      <circle cx="337" cy="152" r="17" stroke="${HI}" /><circle cx="407" cy="152" r="17" stroke="${HI}" />
      <path d="${wave(354, 152, 36, 5, 2)}" stroke="${HI}" />
      ${text(372, 204, 'one sheet for the pair', { fill: HI })}
      ${qubie(212, 168, 1, 'unsure')}
      <path d="M262 74 L304 84 M262 92 L304 76" /><circle cx="256" cy="72" r="6" /><circle cx="256" cy="94" r="6" />
      ${text(228, 62, 'won\'t cut', { fill: NO, size: 14 })}
    `)
  },
  'p06-l02': {
    alt: 'Two dice on opposite sides of a planet both show three. Qubie stands on top of the planet, astonished.',
    caption: 'A Bell pair is two magic dice: far apart, yet always the same number.',
    svg: () => frame(`
      <path d="M94 238 A160 160 0 0 1 386 238" />
      <path d="M170 196 q14 -12 26 0 q10 10 24 2 M270 180 q16 -8 28 4 q8 8 22 4 M218 222 q20 -10 40 0" stroke="${DIM}" stroke-width="1.8" />
      ${die(36, 92)}${die(394, 92)}
      <path d="M92 117 H206 M274 117 H388" stroke="${HI}" stroke-dasharray="3 8" />
      ${text(61, 168, 'here')}${text(419, 168, 'far away')}
      ${text(240, 32, 'same number, every time', { fill: HI })}
      ${qubie(240, 106, 1, 'wow')}
    `)
  },
  'p06-l03': {
    alt: 'Alice\'s notepad and Bob\'s notepad list the same run of heads and tails. A telephone sits between them. Qubie notes that each list looks random on its own.',
    caption: 'The match only shows up when they compare notes. No message gets sent.',
    svg: () => frame(`
      ${pad(26, 34, 'Alice', 'H T T H')}
      ${pad(330, 34, 'Bob', 'H T T H', HI)}
      ${phone(240, 62)}
      <path d="M154 80 H206 M274 80 H326" stroke="${DIM}" stroke-dasharray="4 6" />
      ${text(240, 112, 'compare by phone', { fill: DIM })}
      ${qubie(240, 172, 0.8, 'curious')}
      ${text(88, 160, 'looks random')}${text(392, 160, 'looks random')}
      ${text(240, 230, 'together: a perfect match', { fill: HI })}
    `)
  },
  'p06-l04': {
    alt: 'One Qubie strains to send thought waves to another. The waves are crossed out and labelled telepathy. The second Qubie says it got nothing and asks for a phone call.',
    caption: 'Entangled qubits don\'t chat. To compare results you still need a phone.',
    svg: () => frame(`
      ${qubie(80, 160, 1, 'smug')}
      <path d="M46 126 L36 116 M42 138 L28 134 M114 126 L124 116" stroke="${DIM}" />
      ${[150, 180, 210].map(x => `<path d="M${x} 126 Q${x + 22} 152 ${x} 178" stroke="${DIM}" />`).join('')}
      ${cross(190, 152, 4.2)}
      ${text(190, 96, 'telepathy', { fill: NO })}
      ${qubie(340, 165, 1, 'sleepy')}
      ${bubble(372, 62, ['got nothing.', 'phone me.'], 350, 118)}
      ${phone(425, 170)}
      ${text(240, 232, 'nothing travels between them', { fill: DIM })}
    `)
  },
  'p06-l05': {
    alt: 'A photocopier shows an error and smokes. The copy in its tray is a blurry smudge. Qubie explains that it is not broken, it is just physics.',
    caption: 'No machine can copy an unknown qubit. Not a fault: a law of physics.',
    svg: () => frame(`
      <rect x="40" y="122" width="190" height="86" rx="6" />
      <path d="M52 122 L64 98 H206 L218 122" />
      <rect x="166" y="136" width="52" height="24" rx="4" stroke="${NO}" />${text(192, 153, 'error', { size: 13, fill: NO })}
      <path d="M56 176 H150 M56 190 H120" stroke="${DIM}" stroke-width="1.8" />
      <path d="M230 186 H286 L294 174" /><rect x="238" y="146" width="46" height="36" />
      <circle cx="261" cy="164" r="11" stroke="${NO}" stroke-dasharray="3 5" />
      <path d="M100 88 q-9 -10 0 -20 q9 -10 0 -20 M135 90 q-9 -12 0 -24 q9 -12 0 -24 M170 88 q-9 -10 0 -20 q9 -10 0 -20" stroke="${NO}" />
      ${text(150, 232, 'unknown qubit in, smudge out')}
      ${qubie(388, 168, 1, 'smug')}
      ${bubble(382, 62, ['not broken.', 'just physics.'], 390, 118)}
    `)
  },
  'p06-l06': {
    alt: 'A scoreboard between two Qubies who each hold a card. The bar for an ordinary plan reaches 75 wins in 100 games, the bar for an entangled pair reaches 85.',
    caption: 'Best ordinary plan: 75 wins in 100. With entanglement: about 85.',
    svg: () => frame(`
      ${text(240, 34, 'wins in 100 games, no talking')}
      <path d="M170 200 H315" />
      <rect x="188" y="95" width="42" height="105" /><rect x="256" y="81" width="42" height="119" stroke="${HI}" />
      ${text(209, 86, '75', { size: 18 })}${text(277, 72, '85', { size: 18, fill: HI })}
      ${text(200, 222, 'plain plan', { anchor: 'end' })}${text(250, 222, 'entangled', { anchor: 'start', fill: HI })}
      ${qubie(62, 150, 1, 'happy')}
      <rect x="104" y="112" width="28" height="38" rx="4" />${text(118, 138, '0', { size: 18 })}
      ${qubie(420, 150, 1, 'smug')}
      <rect x="350" y="112" width="28" height="38" rx="4" />${text(364, 138, '1', { size: 18 })}
    `)
  },
  'p06-l07': {
    alt: 'A sheet marked hidden instructions is crossed out. Qubie inspects it with a magnifying glass. A medal marked 2022 hangs to the right.',
    caption: 'Fifty years of careful checking: no hidden instructions. One Nobel Prize.',
    svg: () => frame(`
      <rect x="26" y="56" width="140" height="96" rx="4" />
      ${text(96, 98, 'hidden')}${text(96, 120, 'instructions')}
      ${cross(96, 104, 5.2)}
      ${text(96, 186, 'none found', { fill: NO })}
      ${qubie(256, 160, 1.1, 'curious')}
      <circle cx="194" cy="118" r="19" stroke="${HI}" /><path d="M207 132 L224 150" stroke="${HI}" stroke-width="4.5" />
      <path d="M386 26 L400 84 M430 26 L416 84 M386 26 H430" />
      <circle cx="408" cy="118" r="34" stroke="${HI}" /><circle cx="408" cy="118" r="26" stroke="${HI}" stroke-width="1.5" />
      ${text(408, 124, '2022', { size: 17, fill: HI })}
      ${text(408, 186, 'Nobel Prize', { fill: HI })}
    `)
  },
  'p06-l08': {
    alt: 'Two fridges thirty metres apart, joined by a cold pipe. A Qubie sits inside each one, and a wavy line along the pipe shows they are still linked.',
    caption: 'Two chips, two fridges, thirty metres apart, and still entangled.',
    svg: () => frame(`
      <rect x="22" y="52" width="104" height="170" rx="12" /><path d="M22 92 H126 M110 64 V82" />
      <rect x="354" y="52" width="104" height="170" rx="12" /><path d="M354 92 H458 M370 64 V82" />
      ${qubie(74, 160, 0.8, 'unsure')}${qubie(406, 160, 0.8, 'happy')}
      <path d="M32 140 l-5 4 M32 170 l-5 4 M116 140 l5 4 M116 170 l5 4" stroke="${DIM}" />
      ${sparkle(46, 72, 0.7, INK)}${sparkle(434, 72, 0.7, INK)}
      <path d="M126 134 H354 M126 152 H354" />
      <path d="${wave(132, 143, 216, 4, 9)}" stroke="${HI}" />
      ${text(240, 36, 'still linked', { fill: HI })}
      ${arrow(240, 112, 136, 112, { stroke: DIM })}${arrow(240, 112, 344, 112, { stroke: DIM })}
      ${text(240, 100, '30 metres')}
      ${text(240, 184, 'colder than space', { fill: DIM })}
    `)
  },
  'p06-l09': {
    alt: 'One coin flies from Alice\'s post box to Qubie, who already holds the other half of the pair. Qubie is surprised to receive two bits from one coin.',
    caption: 'Superdense coding: post one coin of a linked pair, deliver two bits.',
    svg: () => frame(`
      <rect x="28" y="84" width="64" height="84" rx="8" /><path d="M42 106 H78" stroke-width="4" /><path d="M60 168 V214 M40 214 H80" />
      ${text(60, 142, 'Alice')}
      <circle cx="176" cy="118" r="17" stroke="${HI}" />
      <path d="M112 108 H146 M104 120 H146 M112 132 H146" stroke="${DIM}" />
      ${arrow(202, 122, 268, 138, { stroke: HI })}
      ${text(178, 168, 'one coin sent')}
      ${qubie(326, 162, 1, 'wow')}
      <circle cx="412" cy="162" r="17" stroke="${HI}" />
      ${text(412, 202, 'Bob\'s half', { size: 14, fill: DIM })}
      ${bubble(352, 54, ['two bits', 'from one coin?'], 334, 112)}
      ${text(326, 232, 'two bits arrive', { fill: HI })}
    `)
  },
  'p06-l10': {
    alt: 'On the left a dashed outline shows where Alice\'s qubit state used to be. A phone line carries two plain bits to the right, where the state appears on Qubie.',
    caption: 'Teleportation moves the state. The original is gone, and you still phone.',
    svg: () => frame(`
      <circle cx="78" cy="132" r="28" stroke="${DIM}" stroke-dasharray="4 7" />
      <path d="M40 92 L30 82 M78 86 V72 M116 92 L126 82 M34 132 H22" stroke="${DIM}" />
      ${text(78, 138, 'poof', { fill: DIM, size: 14 })}
      ${text(82, 204, 'Alice: gone', { fill: NO })}
      ${phone(150, 124)}
      <path d="${wave(182, 132, 128, 7, 5)}" />
      ${arrow(312, 132, 326, 132)}
      ${text(240, 98, 'two plain bits')}${text(240, 172, 'by phone', { fill: DIM })}
      ${qubie(392, 140, 1.1, 'wow')}
      ${sparkle(340, 86, 0.9)}${sparkle(446, 96, 0.8)}${sparkle(448, 170, 0.6)}
      ${text(392, 204, 'Bob: it\'s here', { fill: HI })}
    `)
  },
  'p06-l11': {
    alt: 'A machine with buttons for teleport, secret key and send bits, marked one pair per go. Qubie feeds in a linked pair and says it was the last one.',
    caption: 'Entanglement gets spent. One pair per trick, then you need more.',
    svg: () => frame(`
      <rect x="298" y="26" width="158" height="204" rx="10" />
      ${text(377, 54, 'one pair, one go', { fill: HI })}
      ${box(316, 68, 122, 30, 'teleport')}
      ${box(316, 106, 122, 30, 'secret key')}
      ${box(316, 144, 122, 30, 'send bits')}
      <rect x="346" y="196" width="62" height="10" rx="4" stroke="${HI}" />
      ${pair(206, 190)}
      ${arrow(236, 192, 334, 200, { stroke: HI, dash: '4 6' })}
      ${qubie(102, 170, 1, 'unsure')}
      ${bubble(112, 58, ['that was my', 'last pair'], 106, 120)}
    `)
  },
  'p06-l12': {
    alt: 'Qubie sends upright cards at two walls. The wall with an upright slot lets the card through correctly. The wall with a diagonal slot gives only a coin flip.',
    caption: 'Same slot as Alice: Bob reads the bit. Other slot: he gets a coin flip.',
    svg: () => frame(`
      ${qubie(48, 128, 0.85, 'happy')}
      <path d="M108 44 V96" stroke="${HI}" stroke-width="5" />${arrow(122, 70, 160, 70)}
      <rect x="170" y="34" width="30" height="72" rx="4" /><rect x="181" y="44" width="8" height="52" rx="3" stroke="${HI}" />
      ${arrow(210, 70, 244, 70)}
      <path d="M260 44 V96" stroke="${HI}" stroke-width="5" />${tick(286, 72)}
      ${text(312, 66, 'same slot:', { anchor: 'start', fill: HI })}${text(312, 86, 'bit is right', { anchor: 'start', fill: HI })}
      <path d="M108 148 V200" stroke="${HI}" stroke-width="5" />${arrow(122, 174, 160, 174)}
      <rect x="170" y="138" width="30" height="72" rx="4" /><rect x="181" y="148" width="8" height="52" rx="3" stroke="${NO}" transform="rotate(40 185 174)" />
      ${arrow(210, 174, 244, 174)}
      ${text(266, 184, '?', { size: 28, fill: NO })}
      ${text(312, 170, 'other slot:', { anchor: 'start', fill: NO })}${text(312, 190, 'coin flip', { anchor: 'start', fill: NO })}
    `)
  },
  'p06-l13': {
    alt: 'Qubie fans out four cards labelled Bell, CHSH, teleport and keys, and invites you to pick one.',
    caption: 'Phase 6 in four cards. Pick one and explain it in your own words.',
    svg: () => {
      const names = ['Bell', 'CHSH', 'teleport', 'keys'];
      const cards = names.map((n, i) => {
        const a = -27 + i * 18; const hi = i === 2; const lift = hi ? 16 : 0;
        return `<g transform="translate(318 336) rotate(${a})"><rect x="-32" y="${-262 - lift}" width="64" height="86" rx="6" stroke="${hi ? HI : INK}" />${text(0, -214 - lift, n, { size: 14, fill: hi ? HI : INK })}</g>`;
      }).join('');
      return frame(`
        ${cards}
        ${qubie(84, 168, 1, 'smug')}
        ${bubble(96, 58, ['pick a card.', 'any card.'], 90, 118)}
        ${text(318, 218, 'the whole phase, in plain words', { fill: DIM })}
      `);
    }
  }
};
