// Phase 8: Grover's search
import { INK, HI, NO, DIM, text, lines, qubie, arrow, bubble, box, sparkle, frame } from './kit.js';

// Point on a circle: angle in degrees, clockwise from 12 o'clock.
const at = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [+(cx + r * Math.sin(a)).toFixed(1), +(cy - r * Math.cos(a)).toFixed(1)];
};

// A quarter dial from "start" (12 o'clock) to "win" (3 o'clock) with n step marks.
const dial = (cx, cy, r, n, handDeg) => {
  let ticks = '';
  for (let i = 0; i <= n; i++) {
    const [x1, y1] = at(cx, cy, r - 6, (90 * i) / n); const [x2, y2] = at(cx, cy, r + 6, (90 * i) / n);
    ticks += `M${x1} ${y1} L${x2} ${y2} `;
  }
  const [hx, hy] = at(cx, cy, r - 16, handDeg);
  return `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx + r} ${cy}" stroke="${DIM}" /><path d="${ticks}" stroke-width="1.8" />` +
    `<path d="M${cx} ${cy - r + 14} V${cy} H${cx + r - 14}" stroke="${DIM}" stroke-dasharray="3 6" />` +
    arrow(cx, cy, hx, hy, { stroke: HI, width: 3 }) + `<circle cx="${cx}" cy="${cy}" r="4" fill="${HI}" stroke="none" />`;
};

// A jar holding a 4 x 4 grid of balls; the ones listed in `hot` are highlighted.
const jar = (x, y, hot) => {
  let balls = '';
  for (let i = 0; i < 16; i++) {
    const on = hot.includes(i);
    balls += `<circle cx="${x + 21 + (i % 4) * 26}" cy="${y + 30 + Math.floor(i / 4) * 26}" r="9" stroke="${on ? HI : DIM}"${on ? ` stroke-width="3.2"` : ''} />`;
  }
  return `<path d="M${x - 6} ${y} H${x + 4} V${y + 124} Q${x + 4} ${y + 132} ${x + 12} ${y + 132} H${x + 108} Q${x + 116} ${y + 132} ${x + 116} ${y + 124} V${y} H${x + 126}" />` + balls;
};

export default {
  'p08-l01': {
    alt: 'A toy box overflowing with jumbled toys, one of them a star. Qubie holds up a ball and asks: is it this one? Notes say one by one takes about 500 checks, Grover about 30.',
    caption: 'No labels, no order. Grover still needs checks, just far fewer.',
    svg: () => frame(`
      ${text(150, 34, 'one by one: about 500 checks', { fill: DIM })}
      ${text(150, 58, 'Grover: about 30', { fill: HI })}
      <path d="M40 142 H262 L250 222 H52 Z" /><path d="M32 142 H270" stroke-width="3.4" />
      ${text(151, 190, '1,000 toys')}
      <circle cx="76" cy="122" r="18" /><path d="M60 114 Q76 124 92 114" />
      <rect x="104" y="104" width="34" height="34" /><path d="M104 121 H138 M121 104 V138" stroke="${DIM}" />
      <path d="M150 140 L170 96 L190 140" /><path d="M158 122 H182" />
      <path d="M222 88 L229 108 L250 108 L233 121 L240 141 L222 129 L204 141 L211 121 L194 108 L215 108 Z" stroke="${HI}" />
      <path d="M246 84 L254 74 M256 98 L268 94" stroke="${HI}" stroke-width="1.8" />
      ${qubie(360, 176, 1.1, 'curious')}
      <circle cx="308" cy="142" r="13" /><path d="M297 136 Q308 144 319 136" />
      ${bubble(380, 62, ['is it this one?'], 366, 118)}
    `)
  },
  'p08-l02': {
    alt: 'Top row: five cards that look exactly alike. Bottom row: the same cards showing their hidden signs, four plus and one minus. Qubie complains that they all look the same.',
    caption: 'The oracle marks the right card with a hidden minus sign. You can\'t see it.',
    svg: () => {
      const row = (y, labels) => labels.map((l, i) => {
        const hot = l === 'minus';
        return `<rect x="${24 + i * 56}" y="${y}" width="48" height="58" rx="6"${hot ? ` stroke="${HI}"` : ''} />` +
          (l ? text(48 + i * 56, y + 34, l, { size: 13, fill: hot ? HI : INK }) : `<path d="M${40 + i * 56} ${y + 22} H${56 + i * 56} M${40 + i * 56} ${y + 36} H${56 + i * 56}" stroke="${DIM}" />`);
      }).join('');
      return frame(`
        ${text(160, 32, 'what you see')}
        ${row(42, ['', '', '', '', ''])}
        ${text(160, 138, 'the hidden signs', { fill: HI })}
        ${row(150, ['plus', 'plus', 'plus', 'minus', 'plus'])}
        ${qubie(396, 172, 1.15, 'unsure')}
        ${bubble(392, 60, ['they all look', 'the same!'], 396, 114)}
      `);
    }
  },
  'p08-l03': {
    alt: 'Left: three balls at the same height and one dropped to the ground, with a dashed line for the average. Right: after flipping around the average, the three balls sit a little lower and the dropped one, now Qubie, is far above the rest.',
    caption: 'Flip everyone around the average and the one that dropped ends up on top.',
    svg: () => frame(`
      ${text(112, 36, 'one ball dropped')}
      <circle cx="48" cy="130" r="11" /><circle cx="90" cy="130" r="11" /><circle cx="132" cy="130" r="11" />
      <circle cx="176" cy="198" r="11" stroke="${HI}" stroke-width="3.2" />
      <path d="M176 136 V176 M170 168 L176 178 L182 168" stroke="${HI}" stroke-dasharray="3 6" />
      <path d="M26 212 H204" />
      <path d="M26 150 H204 M282 150 H456" stroke="${DIM}" stroke-dasharray="6 7" />
      ${text(243, 155, 'average', { fill: DIM, size: 14 })}
      ${arrow(216, 104, 270, 104)}${text(243, 92, 'flip')}
      ${text(368, 36, 'after the flip')}
      <circle cx="302" cy="170" r="11" /><circle cx="344" cy="170" r="11" /><circle cx="386" cy="170" r="11" />
      <path d="M282 212 H456" />
      ${qubie(430, 94, 0.7, 'wow')}
      <path d="M418 128 V143 M430 132 V146 M442 128 V143" stroke="${HI}" stroke-dasharray="3 5" />
      ${text(380, 100, 'whee!', { fill: HI, size: 14 })}
    `)
  },
  'p08-l04': {
    alt: 'A clock face with a hand that started at 12, marked start, and moves in equal small steps towards 3, marked the answer. Qubie says it is the same small turn again and again.',
    caption: 'Grover is one clock hand, ticking from the start towards the answer.',
    svg: () => {
      const cx = 160, cy = 136, r = 86;
      const ghost = [0, 22, 44].map(d => { const [x, y] = at(cx, cy, 60, d); return `<path d="M${cx} ${cy} L${x} ${y}" stroke="${DIM}" stroke-dasharray="4 6" />`; }).join('');
      const [hx, hy] = at(cx, cy, 62, 66);
      const [a1x, a1y] = at(cx, cy, 72, 8); const [a2x, a2y] = at(cx, cy, 72, 54);
      return frame(`
        <circle cx="${cx}" cy="${cy}" r="${r}" />
        <path d="M${cx} ${cy - r} v10 M${cx + r} ${cy} h-10 M${cx} ${cy + r} v-10 M${cx - r} ${cy} h10" />
        ${text(cx, 36, 'start')}
        ${text(cx + r + 14, cy + 5, 'the answer', { fill: HI, anchor: 'start' })}
        ${ghost}
        ${arrow(cx, cy, hx, hy, { stroke: HI, width: 3.2 })}
        <circle cx="${cx}" cy="${cy}" r="4" fill="${HI}" stroke="none" />
        <path d="M${a1x} ${a1y} A72 72 0 0 1 ${a2x} ${a2y}" stroke="${HI}" stroke-width="1.8" stroke-dasharray="2 6" />
        ${text(118, 176, 'tick, tick,', { size: 14, fill: DIM })}${text(118, 194, 'tick...', { size: 14, fill: DIM })}
        ${qubie(396, 190, 1, 'happy')}
        ${bubble(384, 62, ['same small turn,', 'again and again'], 392, 138)}
      `);
    }
  },
  'p08-l05': {
    alt: 'Two quarter dials running from start to win. The dial for 100 items has 8 big steps. The dial for a million items has a great many tiny steps. Qubie, dizzy, decides to pack a lunch.',
    caption: 'The longer the list, the smaller each step, the more spins you need.',
    svg: () => frame(`
      ${dial(40, 172, 96, 8, 34)}
      ${text(40, 62, 'start', { size: 14 })}${text(160, 177, 'win', { size: 14, anchor: 'start' })}
      ${text(96, 204, '100 items')}${text(96, 226, '8 spins', { fill: HI })}
      ${dial(214, 172, 96, 45, 6)}
      ${text(270, 204, 'a million items')}${text(270, 226, '785 spins', { fill: HI })}
      ${qubie(404, 178, 1, 'dizzy')}
      ${bubble(398, 60, ['785 spins?', 'pack a lunch.'], 402, 126)}
    `)
  },
  'p08-l06': {
    alt: 'Qubie on a swing hanging from a tree branch, at the top of the swing, where a label says jump now. A coral arrow shows that one push too many brings the swing back down to the start.',
    caption: 'More rounds are not always better. Jump at the top, or swing back down.',
    svg: () => frame(`
      <path d="M34 236 Q42 150 36 84 M68 236 Q60 150 66 84" /><path d="M66 84 Q130 40 292 36" stroke-width="4" />
      <path d="M22 86 Q6 62 28 48 Q28 22 58 26 Q80 12 98 30 Q124 28 118 50" /><path d="M254 22 Q270 12 282 26 Q300 22 300 38" stroke="${DIM}" />
      <path d="M236 40 V180 M220 181 H252" stroke="${DIM}" stroke-dasharray="4 6" />
      ${text(236, 206, 'start', { fill: DIM })}
      <path d="M254 180 A145 145 0 0 0 330 146" stroke="${DIM}" stroke-dasharray="2 7" />
      <path d="M236 40 L336 131" stroke="${HI}" />
      ${qubie(350, 102, 0.8, 'wow')}
      <path d="M332 132 H372" stroke="${HI}" stroke-width="3.4" />
      ${text(420, 80, 'jump now!', { fill: HI })}
      <path d="M388 136 Q376 192 300 204" stroke="${NO}" /><path d="M312 194 L300 204 L313 210" stroke="${NO}" />
      ${text(380, 232, 'one push too many', { fill: NO })}
    `)
  },
  'p08-l07': {
    alt: 'A poster claiming a quantum computer tries every answer at once, stamped MYTH. Next to it Qubie explains that it turns one arrow, tick by tick.',
    caption: 'Grover doesn\'t try everything at once. It turns one arrow, a tick at a time.',
    svg: () => frame(`
      <rect x="28" y="26" width="204" height="200" rx="4" />
      <circle cx="130" cy="38" r="3" fill="${INK}" stroke="none" />
      ${lines(130, 76, ['TRIES EVERY', 'ANSWER', 'AT ONCE!'], { size: 19, weight: 700, lead: 27 })}
      <g transform="rotate(-8 130 186)"><rect x="76" y="166" width="108" height="40" rx="5" stroke="${NO}" stroke-width="3.2" />${text(130, 194, 'MYTH', { size: 22, fill: NO, weight: 700 })}</g>
      ${qubie(352, 176, 1.15, 'smug')}
      <path d="M384 116 Q400 126 404 146 M394 140 L404 146 L409 135" stroke="${HI}" stroke-width="1.8" />
      ${bubble(350, 60, ['I turn one arrow.', 'tick by tick.'], 344, 116)}
    `)
  },
  'p08-l08': {
    alt: 'Two jars of balls. In the first jar only one ball is highlighted and it takes about 8 rounds. In the second jar four balls are highlighted and it takes about 4 rounds. Qubie says any one will do.',
    caption: 'More right answers, fewer rounds. Four times as many halves the work.',
    svg: () => frame(`
      ${text(95, 40, '1 right ball')}
      ${jar(40, 56, [9])}
      ${text(95, 220, 'about 8 rounds', { fill: HI })}
      ${text(385, 40, '4 right balls')}
      ${jar(330, 56, [1, 6, 8, 15])}
      ${text(385, 220, 'about 4 rounds', { fill: HI })}
      ${qubie(240, 172, 0.95, 'happy')}
      ${bubble(240, 70, ['any one', 'will do'], 242, 122)}
    `)
  },
  'p08-l09': {
    alt: 'Qubie stands at a closed barrier and asks whether it could go a bit faster. The barrier answers no. A sign says that for a jumbled box about 30 checks is the limit, proved.',
    caption: 'For a jumbled box the square root is the limit. Proved, not just unbeaten.',
    svg: () => frame(`
      <path d="M20 222 H460" />
      ${qubie(84, 184, 1, 'unsure')}
      ${bubble(92, 66, ['a bit faster?'], 88, 132)}
      <path d="M318 222 V120" stroke-width="4" /><circle cx="318" cy="158" r="6" />
      <path d="M318 150 H150 V166 H318" stroke="${NO}" /><path d="M180 166 L196 150 M220 166 L236 150 M260 166 L276 150" stroke="${NO}" />
      ${bubble(214, 108, ['no.'], 226, 146, { stroke: NO })}
      <rect x="296" y="34" width="162" height="84" rx="6" stroke="${HI}" />
      ${lines(377, 58, ['jumbled box:', 'about 30 checks', 'is the limit'], { size: 14, fill: HI, lead: 21 })}
      <g transform="rotate(-10 400 160)">${text(400, 165, 'proved.', { fill: HI, size: 17, weight: 700 })}</g>
      <path d="M360 222 h14 M392 222 h14 M424 222 h14" stroke="${DIM}" />
      ${text(400, 204, 'no entry', { fill: DIM, size: 14 })}
    `)
  },
  'p08-l10': {
    alt: 'A big padlock labelled 256-bit key, which against Grover feels like 128 and is still shut. Qubie, holding a small lock pick, admits that half as hard is still impossible.',
    caption: 'Grover makes a key act half as long. So use the long key.',
    svg: () => frame(`
      ${qubie(84, 176, 1.1, 'sad')}
      ${bubble(108, 56, ['half as hard is', 'still impossible'], 92, 118)}
      <path d="M126 186 L262 168 Q270 166 268 158" stroke-width="3" />
      ${text(206, 200, 'Grover\'s pick', { size: 14 })}
      <path d="M330 104 V72 Q372 14 414 72 V104" stroke-width="4" />
      <rect x="296" y="104" width="152" height="118" rx="10" />
      ${text(372, 138, '256-bit key', { fill: HI, size: 17 })}
      ${text(372, 166, 'feels like 128', { size: 14 })}
      ${text(372, 196, 'still shut', { fill: HI })}
      <path d="M312 178 H432" stroke="${DIM}" stroke-dasharray="3 6" />
    `)
  },
  'p08-l11': {
    alt: 'Qubie in a chef\'s hat next to a recipe card for Grover\'s algorithm: the oracle marks it, flip around the average, repeat, and stop on time.',
    caption: 'The whole recipe: mark, flip, repeat, and stop before it burns.',
    svg: () => frame(`
      ${qubie(96, 176, 1.25, 'happy')}
      <path d="M60 150 Q58 132 70 128 H100 Q108 136 106 150 Z" /><path d="M70 128 Q48 112 66 98 Q72 78 92 90 Q112 82 112 104 Q124 116 102 128" />
      <rect x="196" y="24" width="262" height="204" rx="8" />
      ${text(327, 58, 'Grover\'s recipe', { fill: HI, size: 18, weight: 700 })}
      <path d="M214 72 H440" stroke="${DIM}" />
      ${text(214, 104, '1. the oracle marks it', { anchor: 'start' })}
      ${text(214, 136, '2. flip around the average', { anchor: 'start' })}
      ${text(214, 168, '3. repeat', { anchor: 'start' })}
      ${text(214, 204, '4. stop on time!', { anchor: 'start', fill: HI })}
      ${sparkle(400, 196, 0.9)}
    `)
  }
};
