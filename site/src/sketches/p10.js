// Phase 10: Decoherence and noise
import { INK, HI, NO, DIM, text, lines, qubie, wave, arrow, bubble, thought, box, tick, cross, sparkle, frame } from './kit.js';

// A spinning top, tip at (x, y + 30 * s). rot tilts it (degrees).
const top = (x, y, s = 1, stroke = INK, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="${stroke}"><path d="M0 -30 V-15" /><ellipse cx="0" cy="-10" rx="22" ry="6" /><path d="M-22 -10 Q-20 10 0 30 Q20 10 22 -10" /></g>`;

// A stopwatch of radius 24 centred on (x, y) with a label inside.
const stopwatch = (x, y, label) =>
  `<circle cx="${x}" cy="${y}" r="24" /><path d="M${x - 5} ${y - 31} H${x + 5} M${x} ${y - 31} V${y - 24} M${x + 18} ${y - 22} L${x + 23} ${y - 27}" />${text(x, y + 6, label, { size: 17 })}`;

// A gust of wind: a wavy line ending in a curl, blowing right from (x, y).
const gust = (x, y, w) => `<path d="${wave(x, y, w, 5, 2)} q10 -2 8 -10 q-3 -7 -9 -2" stroke="${NO}" />`;

export default {
  'p10-l01': {
    alt: 'A brick sits calmly, labelled ordinary bit, stays put. Next to it a spinning top wobbles in gusts of wind on a bumpy floor. Qubie holds a stopwatch and says quick, before it falls over.',
    caption: 'A bit is a brick. A qubit is a spinning top in a draughty room.',
    svg: () => frame(`
      <path d="M20 202 H140" /><path d="${wave(150, 202, 310, 3, 9)}" />
      <rect x="45" y="174" width="70" height="28" /><rect x="56" y="166" width="16" height="8" /><rect x="88" y="166" width="16" height="8" />
      ${text(80, 124, 'ordinary bit:')}${text(80, 144, 'stays put')}
      ${gust(150, 96, 60)}${gust(165, 124, 50)}${gust(150, 152, 56)}
      ${text(196, 66, 'heat, stray fields', { fill: NO })}
      ${top(272, 164, 1.2, HI, 16)}
      <path d="M236 132 Q230 146 238 158 M312 138 Q318 150 312 164" stroke="${HI}" stroke-width="1.8" />
      ${text(262, 230, 'qubit: a top in a draught', { fill: HI })}
      ${qubie(405, 162, 1, 'wow')}
      <circle cx="360" cy="170" r="11" /><path d="M360 159 V155 M360 170 L365 165" /><path d="M371 170 L380 168" />
      ${bubble(385, 62, ['quick, before', 'it falls over!'], 398, 114)}
    `)
  },
  'p10-l02': {
    alt: 'Qubie stands between two stopwatches. Under the first, labelled T1, a top has fallen over, out of puff. Under the second, labelled T2, a top still spins but question marks surround its painted dot.',
    caption: 'One stopwatch for running out of energy, one for losing track of the dot.',
    svg: () => frame(`
      <path d="M20 202 H460" />
      ${stopwatch(88, 70, 'T1')}${stopwatch(392, 70, 'T2')}
      ${top(98, 180, 1, NO, 82)}
      ${text(92, 228, 'ran out of puff', { fill: NO })}
      ${top(392, 170, 1, HI)}
      <circle cx="398" cy="172" r="3.5" fill="${NO}" stroke="${NO}" />
      <path d="M362 150 Q356 164 364 176 M422 150 Q428 164 420 176" stroke="${HI}" stroke-width="1.8" />
      ${text(350, 150, '?', { fill: NO, size: 18 })}${text(438, 150, '?', { fill: NO, size: 18 })}
      ${text(378, 228, 'where is the dot?', { fill: NO })}
      ${qubie(240, 160, 1.1, 'curious')}
      ${bubble(240, 46, ['every qubit gets', 'two stopwatches'], 244, 104)}
    `)
  },
  'p10-l03': {
    alt: 'On the left Qubie watches a coin spinning in the air, labelled spinning, both in play. An arrow labelled decoherence leads to a cup on a table hiding a landed coin, labelled landed, just hidden.',
    caption: 'A spinning coin can do quantum tricks. A landed one is just hidden.',
    svg: () => frame(`
      <ellipse cx="112" cy="74" rx="11" ry="26" stroke="${HI}" stroke-width="3" />
      <ellipse cx="112" cy="74" rx="24" ry="26" stroke="${HI}" stroke-dasharray="3 6" stroke-width="1.8" />
      <path d="M78 58 Q70 74 78 90 M146 58 Q154 74 146 90" stroke="${HI}" stroke-width="1.8" />
      <path d="M112 112 V124 M104 128 V138" stroke="${DIM}" stroke-dasharray="2 5" />
      ${text(30, 152, 'spinning: both in play', { fill: HI, anchor: 'start' })}
      ${qubie(112, 200, 0.75, 'wow')}
      ${arrow(168, 80, 304, 146, { stroke: NO, dash: '5 6' })}
      ${text(268, 88, 'decoherence', { fill: NO })}
      <path d="M290 204 H462" />
      <path d="M335 204 L350 138 H402 L417 204" />
      <ellipse cx="376" cy="196" rx="17" ry="5" stroke="${DIM}" stroke-dasharray="3 4" />
      ${text(378, 118, 'landed: just hidden')}
      ${text(376, 230, 'no more tricks', { fill: DIM })}
    `)
  },
  'p10-l04': {
    alt: 'Four small pictures of a qubit arrow before, in grey, and after, in coral: flipped upside down, flipped sideways, kicked in a random direction, and drifting back to 0. Qubie, dizzy, says it did not ask for any of this.',
    caption: 'Noise is anything that moves the arrow when nobody asked it to.',
    svg: () => {
      const cy = 68; const xs = [70, 183, 296, 409];
      const ring = (x) => `<circle cx="${x}" cy="${cy}" r="32" stroke="${DIM}" stroke-width="1.6" />`;
      const g = { stroke: DIM, head: 7, dash: '3 4' }; const n = { stroke: NO, head: 8, width: 3 };
      return frame(`
        ${xs.map(ring).join('')}
        ${arrow(62, cy + 20, 62, cy - 20, g)}${arrow(80, cy - 20, 80, cy + 20, n)}
        ${arrow(163, cy - 9, 203, cy - 9, g)}${arrow(203, cy + 10, 163, cy + 10, n)}
        ${arrow(296, cy + 4, 296, cy - 22, g)}${arrow(296, cy + 4, 316, cy + 14, { ...n, width: 2.4 })}${arrow(296, cy + 4, 276, cy + 16, { ...n, width: 2.4 })}${arrow(296, cy + 4, 314, cy - 12, { ...n, width: 2.4 })}
        ${arrow(409, cy + 6, 430, cy + 16, g)}${arrow(409, cy + 6, 409, cy - 22, n)}<path d="M428 ${cy + 4} Q430 ${cy - 12} 420 ${cy - 18}" stroke="${NO}" stroke-width="1.6" stroke-dasharray="2 4" />
        ${text(70, 126, 'bit-flip', { size: 14 })}${text(183, 126, 'phase-flip', { size: 14 })}${text(296, 126, 'random kick', { size: 14 })}${text(409, 126, 'leak to 0', { size: 14 })}
        ${qubie(84, 194, 0.85, 'dizzy')}
        ${bubble(230, 190, ['I didn\'t ask', 'for any of this'], 114, 192)}
        ${text(398, 184, 'grey: before', { fill: DIM, size: 14 })}${text(398, 206, 'coral: after', { fill: NO, size: 14 })}
      `);
    }
  },
  'p10-l05': {
    alt: 'Qubie flicks a coin on a table. A grey dashed arc shows the planned neat flip onto a target. The real coin, in coral, flies too far and drops off the edge of the table. Qubie says oops.',
    caption: 'Every flick can slip a little, and so can reading the result.',
    svg: () => frame(`
      <path d="M20 192 H300 V236" />
      ${qubie(58, 156, 1, 'unsure')}
      <path d="M86 164 L100 170" />
      <path d="M106 172 Q160 40 215 184" stroke="${DIM}" stroke-dasharray="4 6" />
      <ellipse cx="216" cy="190" rx="18" ry="5" stroke="${HI}" /><path d="M216 181 V199" stroke="${HI}" stroke-width="1.6" />
      ${text(156, 164, 'the plan', { fill: DIM, size: 14 })}
      <path d="M106 172 Q205 -6 334 206" stroke="${NO}" stroke-dasharray="4 6" />
      <circle cx="338" cy="218" r="9" stroke="${NO}" />
      <path d="M352 208 L360 202 M354 220 H364 M350 230 L357 235" stroke="${NO}" stroke-width="1.8" />
      ${text(388, 112, 'a touch too hard', { fill: NO })}
      ${text(388, 134, '(about 1 in 1,000)', { fill: DIM, size: 14 })}
      ${bubble(58, 62, ['oops'], 62, 108)}
    `)
  },
  'p10-l06': {
    alt: 'A dartboard with one dart just beside the bullseye, labelled one throw, 99 percent. Qubie reads a note saying 100 throws in a row, about 37 percent all good.',
    caption: 'One good throw is easy. A hundred in a row is the hard part.',
    svg: () => {
      let darts = '';
      for (let i = 0; i < 10; i++) { const x = 296 + i * 17; const bad = i === 6; darts += `<path d="M${x} 112 L${x + 7} 96 M${x + 4} 96 L${x + 7} 96 L${x + 9} 100" stroke="${bad ? NO : DIM}" stroke-width="1.8" />`; }
      return frame(`
        <circle cx="120" cy="112" r="82" /><circle cx="120" cy="112" r="56" /><circle cx="120" cy="112" r="30" />
        <circle cx="120" cy="112" r="7" fill="${HI}" stroke="${HI}" />
        <path d="M133 104 L172 80" stroke="${HI}" stroke-width="3" /><path d="M162 74 L172 80 L178 70 M172 80 L182 84" stroke="${HI}" />
        ${text(120, 226, 'one throw: 99%', { fill: HI })}
        ${text(374, 44, '100 throws in a row:')}
        ${text(374, 68, 'about 37% all good', { fill: NO })}
        ${darts}
        ${qubie(374, 180, 1, 'unsure')}
      `);
    }
  },
  'p10-l07': {
    alt: 'A steaming, broken-down car labelled NISQ. A signpost points to round the block, ticked, and across the country, struck out. Qubie stands by with a spanner.',
    caption: 'Today\'s machines can drive round the block, not across the country.',
    svg: () => frame(`
      <path d="M20 192 H460" />
      <path d="M52 176 V146 Q52 134 66 132 L92 128 L112 98 H184 L206 126 L238 132 Q250 134 250 146 V176 Z" />
      <path d="M120 106 H178 L194 126 H106 Z" stroke-width="1.8" /><path d="M150 106 V126" stroke-width="1.8" />
      <circle cx="96" cy="176" r="16" /><circle cx="206" cy="176" r="16" /><circle cx="96" cy="176" r="4" /><circle cx="206" cy="176" r="4" />
      ${text(150, 158, 'NISQ')}
      <path d="M226 124 q-8 -9 0 -18 t0 -18 M240 126 q-8 -9 0 -18 t0 -18" stroke="${NO}" />
      ${text(150, 226, 'breaks down every few minutes', { fill: DIM, size: 14 })}
      <path d="M374 192 V96 M374 68 V56" />
      <rect x="296" y="28" width="160" height="28" rx="4" stroke="${DIM}" />${text(376, 47, 'across the country', { fill: DIM, size: 14 })}
      ${cross(278, 42, 0.8)}
      <rect x="304" y="68" width="140" height="28" rx="4" stroke="${HI}" />${text(374, 87, 'round the block', { fill: HI, size: 14 })}
      ${tick(284, 82, 0.8)}
      ${qubie(424, 160, 0.8, 'happy')}
      <path d="M401 164 L390 150" stroke-width="3.4" /><path d="M384 152 Q382 142 392 142" />
    `)
  },
  'p10-l08': {
    alt: 'On the left, mitigation: Qubie stands on one bathroom scale with a sticky note saying minus 2. On the right, correction: nine scales in a grid, with the one that disagrees marked in coral and overruled.',
    caption: 'Mitigation fixes the numbers afterwards. Correction outvotes the mistakes.',
    svg: () => {
      let grid = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        const x = 300 + c * 48; const y = 82 + r * 36; const bad = r === 1 && c === 2; const col = bad ? NO : INK;
        grid += `<rect x="${x}" y="${y}" width="34" height="22" rx="5" stroke="${col}" /><path d="M${x + 11} ${y + 7} H${x + 23}" stroke="${col}" stroke-width="1.8" />`;
      }
      return frame(`
        ${text(120, 34, 'mitigation:')}${text(120, 54, 'fix numbers after')}
        <rect x="46" y="190" width="104" height="24" rx="8" /><path d="M84 198 H112" stroke-width="1.8" />
        ${qubie(98, 154, 0.9, 'happy')}
        <path d="M168 108 L226 102 L230 146 L172 152 Z" stroke="${HI}" />
        ${text(199, 133, 'minus 2', { fill: HI, size: 14 })}
        <path d="M184 158 Q176 186 154 196" stroke="${HI}" stroke-dasharray="3 5" />
        <path d="M252 28 V222" stroke="${DIM}" stroke-dasharray="4 8" />
        ${text(365, 34, 'correction:')}${text(365, 54, 'nine scales vote')}
        ${grid}
        ${cross(413, 129, 1.5)}
        ${text(365, 216, 'odd one overruled', { fill: NO })}
      `);
    }
  },
  'p10-l09': {
    alt: 'A race. Qubie is ahead but nervous. Behind it an ordinary computer on legs, wearing sparkling new shoes, says it is catching up. A distant flag marks the real prize: useful work.',
    caption: 'Quantum got ahead on its own track. Then classical bought new shoes.',
    svg: () => frame(`
      <path d="M20 192 H460" />
      <rect x="162" y="110" width="56" height="42" rx="5" /><circle cx="180" cy="126" r="2.4" fill="${INK}" /><circle cx="200" cy="126" r="2.4" fill="${INK}" /><path d="M182 138 Q190 144 198 138" />
      <path d="M180 152 L170 184 M200 152 L214 180" />
      <path d="M160 184 H180 Q184 190 176 190 H160 Z" stroke="${HI}" /><path d="M206 180 H226 Q230 186 222 186 H206 Z" stroke="${HI}" />
      ${sparkle(150, 172, 0.6)}${sparkle(238, 172, 0.6)}
      <path d="M118 120 H146 M110 136 H142 M120 152 H146" stroke="${DIM}" />
      ${bubble(112, 56, ['new shoes.', 'I\'m catching up'], 176, 106)}
      ${qubie(318, 154, 1, 'unsure')}
      <path d="M352 128 Q358 134 354 140 M358 150 Q364 156 360 162" stroke="${DIM}" stroke-width="1.8" />
      <path d="M444 192 V92" stroke="${DIM}" /><path d="M444 92 L420 100 L444 110" stroke="${DIM}" />
      ${text(404, 50, 'the real prize:', { fill: DIM, size: 14 })}${text(404, 70, 'useful work', { fill: DIM, size: 14 })}
      ${text(240, 224, 'track chosen to suit quantum', { fill: DIM, size: 14 })}
    `)
  },
  'p10-l10': {
    alt: 'Qubie, wearing a sweatband, stands beside a big clipboard checklist: fragile qubits, two stopwatches, errors pile up, mind the headlines. Three are ticked. Qubie says no calculator needed.',
    caption: 'The Phase 10 gym: tick off the ideas. No calculator needed.',
    svg: () => {
      const items = ['fragile qubits', 'two stopwatches', 'errors pile up', 'mind the headlines'];
      const rows = items.map((s, i) => { const y = 74 + i * 38; return `<rect x="244" y="${y - 13}" width="18" height="18" rx="3" />${i < 3 ? tick(254, y - 4, 0.9) : ''}${text(276, y + 2, s, { anchor: 'start' })}`; }).join('');
      return frame(`
        <rect x="226" y="34" width="226" height="192" rx="8" /><path d="M312 34 V22 H366 V34" />
        ${rows}
        ${qubie(110, 168, 1.1, 'happy')}
        <path d="M84 150 Q110 138 137 151" stroke="${NO}" stroke-width="3.4" />
        <path d="M30 210 H200" />
        ${bubble(110, 56, ['no calculator', 'needed'], 116, 110)}
      `);
    }
  }
};
