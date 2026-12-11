// Phase 16: Applications and frontiers
import { INK, HI, NO, DIM, text, lines, qubie, wave, arrow, bubble, thought, box, tick, cross, sparkle, frame } from './kit.js';

// A small stemmed glass, bowl centre at (x, y).
const glass = (x, y, stroke = INK) =>
  `<path d="M${x - 7} ${y - 9} H${x + 7} Q${x + 7} ${y + 3} ${x} ${y + 3} Q${x - 7} ${y + 3} ${x - 7} ${y - 9} M${x} ${y + 3} V${y + 11} M${x - 5} ${y + 11} H${x + 5}" stroke="${stroke}" stroke-width="2" />`;

// A cracked egg that failed inspection, centre at (x, y).
const badEgg = (x, y) =>
  `<ellipse cx="${x}" cy="${y}" rx="13" ry="17" stroke="${NO}" /><path d="M${x - 12} ${y - 3} l6 5 l5 -6 l5 6 l5 -5 l3 3" stroke="${NO}" stroke-width="2" />`;

export default {
  'p16-l01': {
    alt: 'An ordinary oven that cooks almost everything stands next to a strange machine covered in dials and pipes. The strange machine has a short menu of three dishes: molecules, code-breaking and some searching. Qubie reads the menu.',
    caption: 'Not a better oven. A strange machine for a few special dishes.',
    svg: () => frame(`
      ${text(88, 62, 'the oven')}
      <rect x="28" y="76" width="120" height="122" rx="6" /><rect x="44" y="112" width="88" height="68" rx="4" /><path d="M56 124 H120" />
      <circle cx="56" cy="94" r="5" /><circle cx="78" cy="94" r="5" /><circle cx="100" cy="94" r="5" /><circle cx="122" cy="94" r="5" />
      ${text(88, 222, 'almost everything')}
      ${text(246, 44, 'the strange machine', { fill: HI })}
      <rect x="192" y="76" width="108" height="122" rx="14" stroke="${HI}" />
      <circle cx="226" cy="116" r="18" stroke="${HI}" /><path d="M226 116 L237 104" stroke="${HI}" />
      <circle cx="274" cy="104" r="5" stroke="${HI}" /><circle cx="274" cy="124" r="5" stroke="${HI}" />
      <path d="M208 156 q8 -12 16 0 t16 0 t16 0 t16 0 M208 178 H284" stroke="${HI}" />
      <path d="M246 76 V64 Q246 54 258 58 Q270 62 266 70" stroke="${HI}" /><path d="M300 150 H314 V168" stroke="${HI}" />
      ${text(246, 222, 'three odd dishes', { fill: HI })}
      <rect x="330" y="62" width="134" height="100" rx="4" />
      ${text(397, 84, 'short menu', { size: 14 })}<path d="M344 92 H450" stroke-width="1.8" opacity="0.6" />
      ${text(342, 112, '1 molecules', { anchor: 'start', size: 13 })}
      ${text(342, 132, '2 code-breaking', { anchor: 'start', size: 13 })}
      ${text(342, 152, '3 some searching', { anchor: 'start', size: 13 })}
      ${qubie(398, 204, 0.7, 'curious')}
    `)
  },
  'p16-l02': {
    alt: 'On the left, a teetering tower of paper for calculating the long way. On the right, Qubie simply watches a lump of stand-in clay that follows the same rules.',
    caption: 'Calculating needs a mountain of paper. A stand-in just follows the rules.',
    svg: () => {
      let stack = '';
      for (let i = 0; i < 13; i++) {
        const y = 196 - i * 12; const x = 44 + ((i * 7) % 11) - 5 + i * 0.8;
        stack += `<rect x="${x.toFixed(1)}" y="${y}" width="78" height="9" rx="2" stroke-width="2" />`;
      }
      return frame(`
        ${text(88, 30, 'the long way')}
        ${stack}
        <path d="M20 208 H160" />
        ${text(90, 232, 'not enough paper', { fill: NO })}
        <path d="M150 60 q10 4 6 14 M158 96 q10 2 8 12" stroke="${NO}" stroke-width="2" />
        <path d="M226 196 H462" />
        <path d="M254 194 Q244 164 270 156 Q282 138 304 150 Q334 146 334 172 Q346 186 334 194 Z" stroke="${HI}" />
        <path d="M276 172 q6 -5 12 0 M300 166 q6 -5 12 0" stroke="${HI}" stroke-width="2" />
        ${text(292, 226, 'stand-in clay', { fill: HI })}
        ${qubie(406, 160, 1, 'curious')}
        ${bubble(316, 60, ['same rules.', 'just watch it.'], 390, 112)}
      `);
    }
  },
  'p16-l03': {
    alt: 'A backpack on a shop shelf under a sign promising magic and faster hikes. A long tag hangs from it with small print: packing time extra, view is one peek only. Qubie reads the tag through a magnifying glass.',
    caption: 'The recipes are real. So is the small print.',
    svg: () => frame(`
      ${text(92, 36, 'MAGIC BACKPACK', { weight: 700 })}
      ${text(92, 58, 'faster hikes!', { fill: HI })}
      <rect x="52" y="92" width="80" height="100" rx="22" /><path d="M70 92 Q92 62 114 92" />
      <rect x="68" y="140" width="48" height="36" rx="8" /><path d="M52 122 H132" />
      <path d="M52 110 Q36 140 50 176 M132 110 Q148 140 134 176" />
      ${sparkle(34, 96, 0.7)}${sparkle(150, 84, 0.7)}
      <path d="M24 196 H160" />
      <path d="M132 130 Q160 118 196 128" stroke-dasharray="3 6" />
      <rect x="196" y="96" width="170" height="92" rx="4" stroke="${HI}" /><circle cx="206" cy="128" r="3" stroke="${HI}" />
      ${text(218, 122, 'small print:', { anchor: 'start', size: 13, fill: HI })}
      ${text(218, 146, 'packing time extra', { anchor: 'start', size: 13 })}
      ${text(218, 170, 'view: one peek only', { anchor: 'start', size: 13 })}
      ${qubie(424, 182, 0.9, 'curious')}
      <circle cx="378" cy="204" r="16" stroke="${HI}" /><path d="M390 194 L402 186" stroke="${HI}" stroke-width="4" />
      ${bubble(398, 52, ['faster than', 'what, exactly?'], 428, 134)}
    `)
  },
  'p16-l04': {
    alt: 'A cupboard with three shelves of puzzle boxes: an already quick shelf at the bottom, a hard shelf in the middle with two boxes taken out, and the hardest shelf at the top, untouched. Qubie holds one box and says it only took a few.',
    caption: 'It doesn\'t clear every shelf. It takes a few puzzles off the hard one.',
    svg: () => {
      const pz = (x, y, c = INK, dash = false) => `<rect x="${x}" y="${y}" width="32" height="42" rx="3" stroke="${c}"${dash ? ' stroke-dasharray="4 5"' : ''} />`;
      const grid = (x, y) => `<path d="M${x + 11} ${y + 4} V${y + 38} M${x + 21} ${y + 4} V${y + 38} M${x + 4} ${y + 15} H${x + 28} M${x + 4} ${y + 27} H${x + 28}" stroke-width="1.6" />`;
      const xs = [152, 196, 240, 284];
      return frame(`
        <rect x="140" y="20" width="188" height="214" rx="4" /><path d="M140 92 H328 M140 164 H328" />
        ${xs.map(x => pz(x, 48) + grid(x, 48)).join('')}
        ${pz(152, 120)}${pz(196, 120, HI, true)}${pz(240, 120, HI, true)}${pz(284, 120)}
        ${xs.map(x => pz(x, 190)).join('')}
        ${text(340, 66, 'hardest: stuck', { anchor: 'start', fill: NO })}
        ${text(340, 138, 'a few go quick', { anchor: 'start', fill: HI })}
        ${text(340, 210, 'already quick', { anchor: 'start' })}
        ${qubie(64, 172, 1, 'smug')}
        ${pz(92, 160, HI)}
        ${bubble(72, 64, ['I only took', 'a few.'], 72, 122)}
      `);
    }
  },
  'p16-l05': {
    alt: 'A bumpy landscape with a shallow dip on the left and a much deeper hollow in the middle marked best answer. Qubie has settled in the shallow dip and says good enough.',
    caption: 'Reshape too fast and you settle in a dip that is merely fine.',
    svg: () => frame(`
      <path d="M16 96 C60 96 70 166 112 166 S150 88 192 88 S240 214 290 214 S330 108 372 108 S400 160 426 160 S452 124 464 118" />
      ${qubie(112, 137, 0.8, 'sleepy')}
      ${bubble(96, 44, ['good enough.'], 98, 92)}
      ${text(112, 216, 'shallow dip', { fill: NO })}
      ${text(287, 132, 'best answer', { fill: HI, size: 14 })}
      ${arrow(288, 142, 288, 184, { stroke: HI })}
      <circle cx="290" cy="201" r="9" stroke="${HI}" stroke-dasharray="4 5" />
      ${text(408, 216, 'went too fast', { fill: NO })}
    `)
  },
  'p16-l06': {
    alt: 'A messy side room with three cracked eggs crossed out. One clean egg passes through a hatch in the wall to Qubie, who is wearing thick gloves and cannot crack eggs in them.',
    caption: 'The one job gloves can\'t do gets done next door, then filtered.',
    svg: () => frame(`
      ${text(120, 36, 'side room: messy', { fill: NO })}
      <path d="M252 16 V108 M252 164 V208 M240 108 H264 M240 164 H264" />
      <path d="M24 196 H236" />
      ${badEgg(62, 176)}${badEgg(118, 176)}${badEgg(174, 176)}
      ${cross(62, 134, 0.7)}${cross(118, 134, 0.7)}${cross(174, 134, 0.7)}
      <path d="M40 78 l8 -10 l8 10 M92 92 l8 -10 l8 10 M150 76 l8 -10 l8 10 M196 96 l7 -9 l7 9" stroke="${NO}" stroke-width="2" />
      <ellipse cx="252" cy="140" rx="12" ry="16" stroke="${HI}" />${sparkle(276, 114, 0.7)}
      ${arrow(274, 142, 326, 156, { stroke: HI })}
      ${text(252, 232, 'one clean egg gets through', { fill: HI })}
      ${qubie(388, 160, 1, 'happy')}
      <circle cx="350" cy="168" r="13" /><path d="M342 158 q-8 -8 -2 -12 q6 -2 8 8" />
      <circle cx="426" cy="168" r="13" /><path d="M434 158 q8 -8 2 -12 q-6 -2 -8 8" />
      ${bubble(378, 56, ['can\'t crack eggs', 'in these.'], 392, 108)}
    `)
  },
  'p16-l07': {
    alt: 'On the left, three big boxes, each holding a single small glass. On the right, one crate holding twelve glasses, with long straps looping across it. Qubie stands between them, impressed.',
    caption: 'Share the padding and twelve glasses fit in a tenth of the space.',
    svg: () => {
      const big = (x, y) => `<rect x="${x}" y="${y}" width="62" height="62" rx="3" />${glass(x + 31, y + 32)}<path d="M${x + 8} ${y + 10} q6 6 0 12 M${x + 54} ${y + 40} q-6 6 0 12" stroke="${DIM}" stroke-width="2" />`;
      let many = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) many += glass(322 + 39 * c, 100 + 36 * r, HI);
      return frame(`
        ${big(22, 134)}${big(92, 134)}${big(57, 66)}
        ${text(88, 224, 'a box each')}
        ${qubie(230, 164, 0.95, 'wow')}
        ${text(380, 28, 'long straps: fiddly')}
        <rect x="300" y="76" width="160" height="122" rx="4" stroke="${HI}" />
        <path d="M322 76 Q380 22 439 76 M361 76 Q400 48 439 76" stroke-dasharray="6 5" />
        ${many}
        ${text(380, 224, 'twelve in one crate', { fill: HI })}
      `);
    }
  },
  'p16-l08': {
    alt: 'A bridge of short spans on pillars across a river. Three spans are finished and waiting while one span is still failing and being tried again. Qubie waits on the bank with a fragile parcel.',
    caption: 'Build short spans, hold the finished ones, join them, then cross.',
    svg: () => frame(`
      <path d="M14 150 H92 V226" /><path d="M466 150 H400 V226" />
      <path d="${wave(100, 224, 292, 5, 6)}" stroke="${DIM}" />
      <path d="M170 150 V214 M250 150 V214 M330 150 V214" stroke-width="4" />
      <path d="M92 150 H250 M330 150 H400" stroke="${HI}" stroke-width="4" />
      ${tick(131, 132, 0.7)}${tick(210, 132, 0.7)}${tick(365, 132, 0.7)}
      <path d="M250 150 H330" stroke="${NO}" stroke-dasharray="5 8" />
      <path d="M274 172 L304 186" stroke="${NO}" stroke-width="4" /><path d="M268 186 l-4 8 M300 200 l-3 8" stroke="${NO}" stroke-width="2" />
      ${text(290, 136, 'try again', { fill: NO })}
      ${text(318, 82, 'finished spans wait', { fill: HI })}
      <path d="M436 150 V118" /><path d="M436 118 L452 124 L436 130 Z" />
      ${qubie(42, 120, 0.75, 'curious')}
      <rect x="68" y="122" width="22" height="20" /><path d="M79 122 V142 M68 132 H90" stroke-width="1.8" />
      ${bubble(112, 44, ['fragile. no copies.', 'no peeking.'], 34, 84)}
    `)
  },
  'p16-l09': {
    alt: 'Qubie sits in the middle of a spider web. A tiny fly lands on the edge and the whole web trembles. Notes say this is bad for computing and great for sensing.',
    caption: 'What ruins a quantum computer makes a superb sensor.',
    svg: () => {
      const cx = 170; const cy = 126; const n = 8;
      const pt = (k, r) => { const a = (k * 360 / n + 22.5) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
      let web = '';
      for (let k = 0; k < n; k++) { const [x, y] = pt(k, 100); const [x0, y0] = pt(k, 24); web += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)}" stroke-width="1.8" />`; }
      for (const r of [44, 70, 96]) {
        let d = '';
        for (let k = 0; k <= n; k++) { const [x, y] = pt(k, r); const [mx, my] = pt(k - 0.5, r * 0.84); d += k === 0 ? `M${x.toFixed(1)} ${y.toFixed(1)}` : ` Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; }
        web += `<path d="${d}" stroke-width="1.8" />`;
      }
      const [fx, fy] = pt(7, 96);
      return frame(`
        ${web}
        ${qubie(cx, cy, 0.62, 'wow')}
        <circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="5" fill="${HI}" stroke="${HI}" />
        <path d="M${(fx - 3).toFixed(1)} ${(fy - 5).toFixed(1)} q-8 -10 -1 -12 q7 0 3 11 M${(fx + 4).toFixed(1)} ${(fy - 4).toFixed(1)} q8 -8 11 -2 q0 6 -10 5" stroke="${HI}" stroke-width="2" />
        <path d="M${(fx + 20).toFixed(1)} ${(fy + 4).toFixed(1)} q7 7 2 16 M${(fx + 32).toFixed(1)} ${(fy + 2).toFixed(1)} q8 10 2 22" stroke="${HI}" stroke-width="2" />
        ${text(380, 40, 'a tiny fly lands', { fill: HI })}
        ${lines(384, 104, ['faintest nudge,', 'whole web wobbles'], { size: 14 })}
        ${text(384, 178, 'bad for computing', { fill: NO, size: 14 })}
        ${text(384, 204, 'great for sensing', { fill: HI, size: 14 })}
        ${tick(384, 224, 0.7)}
      `);
    }
  }
};
