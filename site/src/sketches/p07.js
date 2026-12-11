// Phase 7: Interference and first algorithms
import { INK, HI, NO, DIM, text, lines, qubie, arrow, bubble, box, cross, sparkle, frame } from './kit.js';

// A small card with a word on it.
const card = (x, y, label, stroke = INK) => box(x, y, 62, 30, label, { stroke, size: 14 });

// Speech bubble whose tail comes out of its left side, towards (tx, ty).
const sideBubble = (x, y, w, h, content, tx, ty, stroke = INK) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" stroke="${stroke}" /><path d="M${x} ${y + h / 2 - 8} L${tx} ${ty} L${x} ${y + h / 2 + 8}" stroke="${stroke}" />` +
  lines(x + w / 2, y + h / 2 - (content.length - 1) * 9 + 5, content, { size: 14, fill: stroke, lead: 18 });

// Five tally marks (four strokes and a slash) starting at x.
const tally = (x, y, n = 5, stroke = INK) => {
  let d = '';
  for (let i = 0; i < Math.min(n, 4); i++) d += `M${x + i * 8} ${y - 11} V${y + 11} `;
  if (n >= 5) d += `M${x - 5} ${y + 8} L${x + 29} ${y - 8}`;
  return `<path d="${d}" stroke="${stroke}" />`;
};

export default {
  'p07-l01': {
    alt: 'Qubie stands by a house. Two routes marked plus lead to a school and add up. A plus route and a minus route lead to the dentist and cancel, so the dentist is crossed out.',
    caption: 'Two plus routes add up. A plus and a minus route cancel.',
    svg: () => frame(`
      <path d="M20 96 L56 66 L92 96" /><rect x="28" y="96" width="56" height="40" /><rect x="48" y="112" width="16" height="24" />
      ${qubie(56, 192, 0.85, 'happy')}
      <path d="M98 88 C160 14 290 12 368 48" stroke="${HI}" /><path d="M98 104 C180 112 290 100 368 68" stroke="${HI}" />
      ${text(215, 44, 'plus', { fill: HI })}${text(232, 86, 'plus', { fill: HI })}
      <path d="M362 46 L414 20 L466 46" stroke="${HI}" />${box(374, 46, 80, 40, 'school', { stroke: HI })}
      ${text(414, 108, 'adds up', { fill: HI })}
      <path d="M104 150 C180 132 280 140 338 170" /><path d="M104 176 C170 236 290 232 338 196" stroke="${NO}" />
      ${text(232, 162, 'plus')}${text(232, 204, 'minus', { fill: NO })}
      ${box(346, 160, 80, 40, 'dentist', { stroke: DIM, fill: DIM })}
      ${cross(448, 180, 1.2)}
      ${text(386, 226, 'cancelled. shame.', { fill: NO, size: 14 })}
    `)
  },
  'p07-l02': {
    alt: 'Light enters a loop with a top path and a bottom path. The top path has a knob. The paths meet again and detector A lights up while detector B stays dark. Qubie stands in the middle of the loop.',
    caption: 'Both paths, every time. The knob decides which detector clicks.',
    svg: () => frame(`
      ${arrow(18, 125, 82, 125)}${text(50, 112, 'light in', { size: 14 })}
      <path d="M90 125 L150 60 H290 L350 125 L290 190 H150 Z" />
      <path d="M84 115 L96 135 M344 115 L356 135" stroke-width="4" />
      <circle cx="220" cy="60" r="15" stroke="${HI}" /><path d="M220 60 L229 50" stroke="${HI}" stroke-width="3" />
      <path d="M196 44 Q220 24 244 44 M238 34 L244 44 L233 45" stroke="${HI}" stroke-width="1.8" />
      ${text(288, 42, 'the knob', { fill: HI })}
      ${qubie(220, 140, 0.75, 'curious')}
      ${arrow(356, 118, 400, 78, { stroke: HI })}
      ${box(404, 46, 44, 38, 'A', { stroke: HI, size: 18 })}
      ${sparkle(392, 44, 0.8)}${sparkle(458, 96, 0.7)}
      ${text(424, 34, 'click!', { fill: HI })}
      <path d="M356 132 L400 172" stroke="${DIM}" stroke-dasharray="4 7" />
      ${box(404, 166, 44, 38, 'B', { stroke: DIM, size: 18 })}
      ${text(424, 226, 'silence', { fill: DIM })}
      ${text(200, 226, 'turn the knob: they swap')}
    `)
  },
  'p07-l03': {
    alt: 'Three cards marked plus go into a closed box called the oracle. They come out as plus, minus, plus. Qubie, the helper qubit, stands underneath saying it just stood there.',
    caption: 'The oracle hides its answer in a sign. The helper qubit leaves unchanged.',
    svg: () => frame(`
      ${card(28, 28, 'plus')}${card(28, 68, 'plus')}${card(28, 108, 'plus')}
      ${arrow(100, 83, 146, 83)}
      <rect x="154" y="26" width="130" height="114" rx="8" />
      ${text(219, 72, 'ORACLE', { size: 19, weight: 700 })}
      ${text(219, 100, 'no peeking', { fill: DIM, size: 14 })}
      <path d="M154 46 H284" stroke="${DIM}" />
      ${arrow(292, 83, 334, 83)}
      ${card(342, 28, 'plus')}${card(342, 68, 'minus', HI)}${card(342, 108, 'plus')}
      ${text(438, 80, 'sign', { fill: HI })}${text(438, 98, 'flipped', { fill: HI })}
      ${qubie(150, 198, 0.8, 'smug')}
      ${sideBubble(214, 170, 178, 52, ['helper qubit here.', 'I just stood there.'], 186, 196)}
    `)
  },
  'p07-l04': {
    alt: 'A machine with two buttons, 0 and 1, each wired to a light bulb with a question mark. Qubie presses both buttons with a single press.',
    caption: 'Same or opposite? Press both buttons at once and ask only once.',
    svg: () => frame(`
      ${qubie(82, 168, 1.1, 'smug')}
      ${bubble(104, 56, ['both buttons,', 'one press'], 92, 112)}
      ${arrow(120, 158, 248, 132, { stroke: HI })}${arrow(120, 176, 248, 190, { stroke: HI })}
      <rect x="236" y="96" width="220" height="126" rx="10" />
      <circle cx="274" cy="130" r="16" />${text(274, 136, '0', { size: 17 })}
      <circle cx="274" cy="190" r="16" />${text(274, 196, '1', { size: 17 })}
      <path d="M292 130 H376 M292 190 H376" stroke="${DIM}" stroke-dasharray="4 6" />
      <circle cx="404" cy="128" r="17" stroke="${HI}" /><path d="M396 146 H412 M398 152 H410" stroke="${HI}" />${text(404, 134, '?', { size: 17, fill: HI })}
      <circle cx="404" cy="186" r="17" stroke="${HI}" /><path d="M396 204 H412 M398 210 H410" stroke="${HI}" />${text(404, 192, '?', { size: 17, fill: HI })}
      ${text(346, 76, 'lights: same or opposite?')}
    `)
  },
  'p07-l05': {
    alt: 'A grid of inputs. The top half has been checked and every one says 0. The bottom half is unchecked and could be hiding all the 1s. Qubie, holding a long list, is still not sure.',
    caption: 'Checking one by one: 512 zeros and still not sure. Quantum asks once.',
    svg: () => {
      let cells = '';
      for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) {
        cells += `<rect x="${28 + c * 26}" y="${58 + r * 26}" width="26" height="26" stroke="${DIM}" />` + text(41 + c * 26, 76 + r * 26, '0', { size: 14, fill: DIM });
      }
      return frame(`
        ${text(132, 40, '1024 inputs (not all drawn)', { size: 14 })}
        ${cells}
        <rect x="28" y="118" width="208" height="52" stroke="${NO}" stroke-dasharray="5 6" />
        ${text(132, 141, 'unchecked half:', { fill: NO, size: 14 })}${text(132, 160, 'all the 1s could hide here', { fill: NO, size: 14 })}
        ${text(132, 200, 'ordinary worst case: 513 checks', { size: 14 })}
        ${text(132, 224, 'quantum: one question', { fill: HI })}
        ${qubie(382, 168, 1.1, 'unsure')}
        ${bubble(376, 54, ['512 zeros so far.', 'still not sure.'], 380, 112)}
      `);
    }
  },
  'p07-l06': {
    alt: 'A safe whose three windows show the secret code 1 0 1. On the left, three greyed-out question cards, one per bit. Qubie asks a single question and reads the whole code.',
    caption: 'One question per bit is the slow way. One question for the whole code.',
    svg: () => frame(`
      ${text(66, 42, 'the slow way', { fill: DIM, size: 14 })}
      ${box(28, 56, 76, 32, 'bit 1?', { stroke: DIM, size: 14 })}${box(28, 100, 76, 32, 'bit 2?', { stroke: DIM, size: 14 })}${box(28, 144, 76, 32, 'bit 3?', { stroke: DIM, size: 14 })}
      ${text(66, 204, 'three questions', { fill: DIM, size: 14 })}
      ${qubie(196, 172, 1, 'smug')}
      ${bubble(204, 62, ['one question,', 'whole code'], 200, 122, { stroke: HI })}
      ${arrow(232, 172, 296, 156, { stroke: HI })}
      <rect x="306" y="62" width="150" height="150" rx="10" /><rect x="318" y="74" width="126" height="126" rx="6" stroke="${DIM}" />
      ${box(330, 90, 30, 36, '1', { stroke: HI, size: 20 })}${box(366, 90, 30, 36, '0', { stroke: HI, size: 20 })}${box(402, 90, 30, 36, '1', { stroke: HI, size: 20 })}
      <circle cx="381" cy="162" r="20" /><path d="M381 142 V182 M361 162 H401" /><circle cx="381" cy="162" r="4" fill="${INK}" />
      ${text(381, 44, 'the secret code')}
    `)
  },
  'p07-l07': {
    alt: 'Qubie as a detective with a magnifying glass in front of a pin board. Three clue notes are joined by string to a note in the middle that says the pattern.',
    caption: 'Each quantum run gives one clue. Ordinary maths solves the case.',
    svg: () => frame(`
      <rect x="176" y="22" width="284" height="170" rx="6" />
      <path d="M232 66 L300 104 M404 62 L340 104 M318 150 V134" stroke="${DIM}" stroke-dasharray="3 6" />
      ${box(194, 38, 72, 32, 'clue 1', { size: 14 })}${box(372, 34, 72, 32, 'clue 2', { size: 14 })}${box(282, 150, 72, 32, 'clue 3', { size: 14 })}
      ${box(264, 92, 112, 40, 'the pattern', { stroke: HI })}
      <circle cx="230" cy="38" r="3" fill="${NO}" stroke="none" /><circle cx="408" cy="34" r="3" fill="${NO}" stroke="none" /><circle cx="318" cy="150" r="3" fill="${NO}" stroke="none" /><circle cx="320" cy="92" r="3" fill="${NO}" stroke="none" />
      ${text(318, 222, 'one run, one clue', { fill: HI })}
      ${qubie(84, 160, 1.15, 'curious')}
      <path d="M56 142 Q50 112 82 122" /><path d="M42 150 L58 141" />
      <circle cx="146" cy="130" r="17" stroke="${HI}" /><path d="M136 144 L122 164" stroke="${HI}" stroke-width="4" />
      ${text(84, 228, 'detective Qubie', { size: 14 })}
    `)
  },
  'p07-l08': {
    alt: 'A scoreboard titled questions asked. Fixed plan has many tally marks, coin flips has fewer, quantum has a single mark. Qubie says: just the one.',
    caption: 'To compare methods fairly, count the questions each one asks.',
    svg: () => frame(`
      <rect x="160" y="24" width="298" height="196" rx="8" />
      ${text(309, 54, 'questions asked', { size: 17, weight: 700 })}
      <path d="M176 68 H442" stroke="${DIM}" />
      ${text(176, 104, 'fixed plan', { anchor: 'start' })}${tally(284, 99)}${tally(330, 99)}${tally(376, 99)}${tally(422, 99, 3)}
      ${text(176, 148, 'coin flips', { anchor: 'start' })}${tally(284, 143)}${tally(330, 143, 2)}
      ${text(176, 192, 'quantum', { anchor: 'start', fill: HI })}${tally(284, 187, 1, HI)}
      ${sparkle(316, 186, 0.8)}
      ${qubie(82, 172, 1.15, 'smug')}
      ${bubble(82, 62, ['just the one.'], 86, 112, { stroke: HI })}
    `)
  },
  'p07-l09': {
    alt: 'A podium with three steps labelled polynomial, exponential and constant. Qubie stands on the tallest, exponential. To the side, an envelope labelled your email: no speedup.',
    caption: 'Speedups come in three sizes. Most everyday jobs get none.',
    svg: () => frame(`
      <path d="M36 218 V150 H138 V112 H240 V176 H336 V218 Z" /><path d="M138 150 V218 M240 176 V218" />
      ${text(87, 190, 'polynomial', { size: 14 })}${text(189, 160, 'exponential', { size: 14, fill: HI })}${text(288, 202, 'constant', { size: 14 })}
      ${text(189, 190, '1', { size: 22, fill: HI })}
      ${qubie(189, 78, 0.85, 'wow')}
      ${sparkle(136, 52, 0.9)}${sparkle(244, 62, 0.7)}
      ${text(87, 138, 'big help', { fill: DIM, size: 14 })}${text(288, 164, 'meh', { fill: DIM, size: 14 })}
      <rect x="372" y="70" width="76" height="50" stroke="${DIM}" /><path d="M372 70 L410 100 L448 70" stroke="${DIM}" />
      ${text(410, 148, 'your email:', { fill: NO })}${text(410, 170, 'no speedup', { fill: NO })}
    `)
  },
  'p07-l10': {
    alt: 'Qubie lifts a barbell with one weight labelled plus and one labelled minus, and remarks that they cancel so it weighs nothing.',
    caption: 'Practice time. Remember: a plus and a minus cancel.',
    svg: () => frame(`
      ${qubie(240, 168, 1.25, 'smug')}
      <path d="M150 106 H330" stroke-width="4" />
      <circle cx="112" cy="106" r="38" /><circle cx="368" cy="106" r="38" stroke="${NO}" />
      ${text(112, 111, 'plus')}${text(368, 111, 'minus', { fill: NO })}
      <path d="M92 52 V36 M112 48 V30 M132 52 V36 M348 52 V36 M368 48 V30 M388 52 V36" stroke="${DIM}" stroke-dasharray="3 6" />
      ${sideBubble(318, 166, 130, 52, ['they cancel.', 'light as air.'], 286, 184)}
      ${text(84, 204, 'practice set', { fill: HI })}
    `)
  }
};
