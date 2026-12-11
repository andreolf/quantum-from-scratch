// Phase 9: QFT and Shor
import { INK, HI, NO, DIM, text, lines, qubie, wave, arrow, bubble, thought, box, tick, cross, sparkle, frame } from './kit.js';

// A spinning top, tip at (x, y + 30 * s). rot tilts it (degrees).
const top = (x, y, s = 1, stroke = INK, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="${stroke}"><path d="M0 -30 V-15" /><ellipse cx="0" cy="-10" rx="22" ry="6" /><path d="M-22 -10 Q-20 10 0 30 Q20 10 22 -10" /></g>`;

// A padlock: body top-left corner logic is centred on x, body from y to y + h.
const padlock = (x, y, w, h, stroke = INK, open = false) => {
  const l = x - w * 0.28; const r = x + w * 0.28; const s = h * 0.45;
  const shackle = open
    ? `<path d="M${l} ${y} V${y - s - 12} Q${x} ${y - s - 12 - w * 0.45} ${r} ${y - s - 12} V${y - 14}" stroke="${stroke}" />`
    : `<path d="M${l} ${y} V${y - s} Q${x} ${y - s - w * 0.45} ${r} ${y - s} V${y}" stroke="${stroke}" />`;
  return `${shackle}<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="6" stroke="${stroke}" /><circle cx="${x}" cy="${y + h * 0.42}" r="4" stroke="${stroke}" /><path d="M${x} ${y + h * 0.42 + 4} V${y + h * 0.75}" stroke="${stroke}" />`;
};

// A curly "twist" arrow of radius r around (x, y).
const twist = (x, y, r, stroke = INK) =>
  `<path d="M${x + r} ${y} A${r} ${r} 0 1 0 ${x} ${y + r}" stroke="${stroke}" /><path d="M${x - r * 0.5} ${y + r * 0.5} L${x} ${y + r} L${x - r * 0.5} ${y + r * 1.5}" stroke="${stroke}" />`;

export default {
  'p09-l01': {
    alt: 'A line of music where the same four notes repeat three times. A bracket under the first group is labelled one repeat, the period. Qubie sighs that it is the same tune again.',
    caption: 'Find how long the tune is before it repeats. That length is the period.',
    svg: () => {
      const ys = [82, 66, 74, 58];
      const group = (x0, col) => ys.map((y, i) => {
        const x = x0 + 16 + i * 25;
        return `<circle cx="${x}" cy="${y}" r="5.5" fill="${col}" stroke="${col}" /><path d="M${x + 5.5} ${y} V${y - 26}" stroke="${col}" />`;
      }).join('');
      return frame(`
        <path d="M25 50 H350 M25 60 H350 M25 70 H350 M25 80 H350 M25 90 H350" stroke="${DIM}" stroke-width="1.4" />
        <path d="M133 50 V90 M241 50 V90 M350 50 V90 M25 50 V90" stroke="${DIM}" />
        ${group(27, HI)}${group(135, INK)}${group(243, INK)}
        <path d="M30 112 V104 M30 108 H128 M128 112 V104" stroke="${HI}" />
        ${text(28, 134, 'one repeat: the period', { fill: HI, anchor: 'start' })}
        ${qubie(415, 125, 1.1, 'sleepy')}
        ${bubble(262, 192, ['this tune again?', 'third time now'], 386, 150)}
      `);
    }
  },
  'p09-l02': {
    alt: 'A row of drum beats where every fourth beat is loud. An arrow leads to a chart with one tall peak labelled every 4. Qubie plays a drum.',
    caption: 'Song in, notes out. A beat that repeats shows up as one tall peak.',
    svg: () => {
      let beats = '';
      for (let i = 0; i < 9; i++) { const x = 30 + i * 22; const big = i % 4 === 0; beats += `<path d="M${x} 110 V${big ? 52 : 92}" stroke-width="${big ? 4 : 2.4}" />`; }
      let stubs = '';
      for (let i = 0; i < 6; i++) { if (i !== 1) stubs += `<path d="M${305 + i * 26} 110 V104" stroke="${DIM}" />`; }
      return frame(`
        ${beats}<path d="M22 110 H214" stroke="${DIM}" />
        ${text(118, 32, 'loud beat every 4')}
        ${text(118, 134, 'boom tss tss tss', { fill: DIM, size: 14 })}
        ${arrow(228, 85, 266, 85)}
        <path d="M285 40 V110 H455" />${stubs}
        <path d="M331 110 V50" stroke="${HI}" stroke-width="5" />
        ${text(392, 70, 'one peak:', { fill: HI })}${text(392, 90, '"every 4"', { fill: HI })}
        <ellipse cx="150" cy="186" rx="30" ry="8" /><path d="M120 186 V214 Q150 226 180 214 V186" />
        ${qubie(235, 190, 0.9, 'happy')}
        <path d="M213 180 L172 172 M214 192 L160 178" /><circle cx="172" cy="172" r="2.5" fill="${INK}" /><circle cx="160" cy="178" r="2.5" fill="${INK}" />
        ${text(370, 178, 'song in,')}${text(370, 198, 'notes out')}
      `);
    }
  },
  'p09-l03': {
    alt: 'A machine with a window showing a chart of notes, two of them tall. It hands Qubie a single ticket. Qubie asks if it only gets one.',
    caption: 'You get one note per go, but the loud ones come up most often.',
    svg: () => {
      const hs = [14, 60, 10, 18, 56, 12];
      const bars = hs.map((h, i) => `<path d="M${78 + i * 24} 122 V${122 - h}" ${h > 40 ? `stroke="${HI}" stroke-width="5"` : ''} />`).join('');
      return frame(`
        <rect x="40" y="28" width="190" height="180" rx="10" />
        <rect x="56" y="44" width="158" height="88" />${bars}
        ${text(135, 160, 'all the notes')}${text(135, 182, '(no peeking)', { fill: DIM })}
        <path d="M230 150 H240 M230 172 H240" />
        <path d="M236 161 H252" stroke="${HI}" stroke-dasharray="3 5" />
        <rect x="256" y="146" width="60" height="30" rx="4" stroke="${HI}" />
        ${text(286, 166, '1 note', { fill: HI, size: 14 })}
        ${qubie(360, 170, 1, 'wow')}
        <path d="M316 162 L334 166" />
        ${bubble(375, 62, ['I only get', 'ONE?'], 362, 118)}
      `);
    }
  },
  'p09-l04': {
    alt: 'A tower of four blocks. The top block gets an H twist and three smaller twists, the next gets two, then one, and the bottom block gets only the H twist. Qubie notes there are fewer twists on each floor down.',
    caption: 'One big twist per block, then smaller ones. Fewer on each floor down.',
    svg: () => {
      const rs = [13, 9, 6]; const xs = [200, 240, 270];
      let rows = '';
      for (let i = 0; i < 4; i++) {
        const cy = 50 + i * 45;
        rows += `<rect x="40" y="${cy - 20}" width="70" height="40" rx="4" />` + box(132, cy - 14, 28, 28, 'H', { stroke: HI });
        for (let j = 0; j < 3 - i; j++) rows += twist(xs[j], cy - 4, rs[j]);
      }
      return frame(`
        ${rows}
        <path d="M22 60 Q6 118 22 176" stroke="${DIM}" stroke-dasharray="4 6" /><path d="M15 166 L22 176 L30 168" stroke="${DIM}" />
        ${text(78, 231, 'then flip it', { fill: DIM })}
        ${text(238, 231, 'half-size each time', { fill: DIM })}
        ${qubie(405, 160, 1, 'curious')}
        ${bubble(385, 62, ['fewer twists', 'each floor down'], 400, 110)}
      `);
    }
  },
  'p09-l05': {
    alt: 'Qubie pushes a spinning top that hides a secret angle. Four helper cards count 1, 2, 4 and 8 pushes, and a small dial shows the angle decoded.',
    caption: 'Push the top, let the helpers count, and the secret angle falls out.',
    svg: () => frame(`
      <path d="M20 202 H215" />
      ${qubie(58, 166, 0.9, 'curious')}
      <path d="M84 160 L118 160 M110 153 L118 160 L110 167" />
      ${top(158, 170, 1, HI, 8)}
      <path d="M124 150 Q118 162 126 174 M194 148 Q201 160 194 174" stroke="${HI}" />
      ${text(140, 112, 'secret angle?', { fill: HI })}
      ${text(355, 34, 'pushes per round')}
      ${box(252, 48, 44, 48, '1', { size: 20 })}${box(308, 48, 44, 48, '2', { size: 20 })}${box(364, 48, 44, 48, '4', { size: 20 })}${box(420, 48, 44, 48, '8', { size: 20 })}
      ${text(357, 124, 'each helper adds')}${text(357, 144, 'one more digit')}
      <circle cx="292" cy="198" r="26" stroke="${HI}" /><path d="M292 198 V172 M292 198 L312 184" stroke="${HI}" /><path d="M292 180 Q303 180 307 188" stroke="${HI}" stroke-width="1.8" />
      ${text(330, 203, 'angle decoded', { anchor: 'start', fill: HI })}
    `)
  },
  'p09-l06': {
    alt: 'A clock face with 15 hours. Arrows hop from 1 to 2 to 4 to 8 and then back to 1. Qubie notes the pattern repeats after four hops.',
    caption: 'On a 15-hour clock, doubling goes 1, 2, 4, 8 and back to 1.',
    svg: () => {
      const cx = 160; const cy = 128; const r = 82;
      const p = (k, rr) => [cx + rr * Math.sin(2 * Math.PI * k / 15), cy - rr * Math.cos(2 * Math.PI * k / 15)].map(v => +v.toFixed(1));
      let ticks = '';
      for (let k = 0; k < 15; k++) { const [a, b] = p(k, r); const [c, d] = p(k, r - 7); ticks += `<path d="M${a} ${b} L${c} ${d}" stroke="${DIM}" />`; }
      const stops = [1, 2, 4, 8];
      const labels = stops.map(k => { const [x, y] = p(k, r + 17); return text(x, y + 6, String(k), { fill: HI, size: 17 }); }).join('');
      const dots = stops.map(k => { const [x, y] = p(k, r - 16); return `<circle cx="${x}" cy="${y}" r="4" fill="${HI}" stroke="${HI}" />`; }).join('');
      const hop = (a, b, dash) => { const [x1, y1] = p(a, r - 16); const [x2, y2] = p(b, r - 16); const dx = x2 - x1; const dy = y2 - y1; const L = Math.hypot(dx, dy); return arrow(+(x1 + dx / L * 8).toFixed(1), +(y1 + dy / L * 8).toFixed(1), +(x2 - dx / L * 8).toFixed(1), +(y2 - dy / L * 8).toFixed(1), { stroke: HI, dash, head: 8 }); };
      return frame(`
        <circle cx="${cx}" cy="${cy}" r="${r}" />${ticks}
        ${text(cx, cy - r - 11, '15', { fill: DIM, size: 14 })}
        ${labels}${dots}${hop(1, 2)}${hop(2, 4)}${hop(4, 8)}${hop(8, 1, '4 6')}
        ${qubie(385, 165, 1, 'wow')}
        ${bubble(380, 62, ['1, 2, 4, 8...', 'and 1 again!'], 388, 115)}
        ${text(385, 228, 'repeats every 4', { fill: HI })}
      `);
    }
  },
  'p09-l07': {
    alt: 'Stepping stones numbered 2, 4, 8 and 1. The 4 is marked halfway. Two arrows lead from it to a 3, one less, and a 5, one more. Qubie holds a recipe card and says 15 is 3 times 5.',
    caption: 'Walk the loop, take the halfway number, step one down and one up.',
    svg: () => {
      const stone = (x, n, hi) => `<circle cx="${x}" cy="78" r="20" ${hi ? `stroke="${HI}"` : ''} />${text(x, 84, n, { size: 18, fill: hi ? HI : INK })}`;
      return frame(`
        ${stone(50, '2')}${stone(112, '4', true)}${stone(174, '8')}${stone(236, '1')}
        ${arrow(73, 78, 89, 78, { head: 6 })}${arrow(135, 78, 151, 78, { head: 6 })}${arrow(197, 78, 213, 78, { head: 6 })}
        ${text(112, 42, 'halfway', { fill: HI })}${text(236, 42, 'back at 1', { fill: DIM })}
        ${arrow(102, 101, 70, 138, { stroke: HI })}${arrow(122, 101, 154, 138, { stroke: HI })}
        ${box(40, 144, 44, 38, '3', { stroke: HI, size: 20 })}${box(140, 144, 44, 38, '5', { stroke: HI, size: 20 })}
        ${text(62, 204, 'one less')}${text(162, 204, 'one more')}
        <rect x="290" y="142" width="54" height="64" rx="3" /><path d="M299 172 H335 M299 183 H335 M299 194 H322" stroke-width="1.8" stroke="${DIM}" />
        ${text(317, 161, 'recipe', { size: 13 })}
        ${qubie(395, 165, 1, 'smug')}<path d="M344 172 L369 170" />
        ${bubble(375, 62, ['15 is 3 times 5.', 'No guessing.'], 388, 116)}
      `);
    }
  },
  'p09-l08': {
    alt: 'A sandwich. The top and bottom slices of bread are ordinary computer steps: pick a number, and do the sums. The filling is the one quantum step: find the period. Qubie says it is the filling.',
    caption: 'Shor is a sandwich: ordinary bread, with one quantum filling.',
    svg: () => frame(`
      <path d="M48 92 Q48 40 140 40 Q232 40 232 92 Z" />
      <path d="${wave(42, 108, 196, 7, 7)}" stroke="${HI}" stroke-width="3" /><path d="M50 121 H230" stroke="${HI}" stroke-width="3" />
      <rect x="48" y="132" width="184" height="30" rx="10" />
      <path d="M238 66 H250 M240 111 H250 M238 147 H250" stroke="${DIM}" />
      ${text(258, 71, '1. pick a number', { anchor: 'start' })}
      ${text(258, 116, '2. find the period', { anchor: 'start', fill: HI })}
      ${text(258, 152, '3. do the sums', { anchor: 'start' })}
      ${text(140, 192, 'ordinary bread,', { fill: DIM })}${text(140, 212, 'quantum filling', { fill: DIM })}
      ${qubie(415, 200, 0.85, 'smug')}
      ${bubble(310, 205, ['I\'m the', 'filling'], 386, 198)}
    `)
  },
  'p09-l09': {
    alt: 'A frantic stick figure waves a placard reading all locks are doomed. Qubie, calm with a clipboard, replies: some locks, not today, not all at once.',
    caption: 'Shor breaks some locks, on machines nobody has built yet. No doomsday.',
    svg: () => frame(`
      <path d="M25 208 H455" />
      <rect x="38" y="20" width="166" height="56" rx="4" stroke="${NO}" />
      ${text(121, 43, 'ALL LOCKS', { fill: NO, weight: 700 })}${text(121, 64, 'ARE DOOMED!', { fill: NO, weight: 700 })}
      <path d="M121 76 V150" stroke="${NO}" />
      <circle cx="80" cy="112" r="14" /><circle cx="76" cy="109" r="1.8" fill="${INK}" /><circle cx="85" cy="109" r="1.8" fill="${INK}" /><ellipse cx="81" cy="117" rx="3" ry="4" />
      <path d="M80 126 V172 M80 172 L64 207 M80 172 L98 207 M80 138 L121 128 M80 144 L121 146" />
      <path d="M48 100 L40 96 M48 112 H38 M50 124 L42 129" stroke="${DIM}" />
      ${qubie(335, 166, 1.1, 'smug')}
      <rect x="384" y="150" width="34" height="46" rx="3" /><path d="M394 150 V144 H408 V150" /><path d="M391 164 H411 M391 174 H411 M391 184 H404" stroke-width="1.8" />
      <path d="M366 170 L384 172" />
      ${bubble(340, 58, ['Some locks.', 'Not today.', 'Not all at once.'], 345, 112)}
    `)
  },
  'p09-l10': {
    alt: 'A blurry dial reading about 2.38. Three cards show guesses 2 over 1, 5 over 2 and 7 over 3, labelled warm, warmer and hot. Qubie watches.',
    caption: 'A blurry reading, a short list of best guesses, each one warmer.',
    svg: () => frame(`
      <path d="M32 150 A76 76 0 0 1 184 150 Z" />
      <path d="M108 82 V92 M54 96 L61 103 M162 96 L155 103 M40 132 L50 135 M176 132 L166 135" stroke="${DIM}" />
      <path d="M108 150 L136 88" stroke="${HI}" stroke-width="3" />
      <path d="M108 150 L124 84 M108 150 L147 95" stroke="${DIM}" stroke-dasharray="3 6" />
      <circle cx="108" cy="150" r="4" fill="${HI}" stroke="${HI}" />
      ${text(108, 52, 'a blurry reading')}
      ${text(108, 178, '2.38 or so', { fill: HI })}
      ${text(290, 42, 'best guesses')}
      ${box(222, 152, 52, 36, '2/1')}${box(292, 108, 52, 36, '5/2')}${box(362, 64, 52, 36, '7/3', { stroke: HI })}
      ${arrow(262, 146, 286, 128, { head: 7 })}${arrow(332, 102, 356, 84, { head: 7 })}
      ${text(248, 208, 'warm', { fill: DIM })}${text(318, 164, 'warmer', { fill: DIM })}${text(388, 120, 'hot', { fill: HI })}
      ${qubie(410, 190, 0.9, 'curious')}
    `)
  },
  'p09-l11': {
    alt: 'Qubie launches a small paper aeroplane labelled tiny test, 15, and cheers that flight is possible. Behind it is the faint dashed outline of a jumbo jet labelled the real thing, not yet.',
    caption: 'Factoring 15 was a paper plane. It flew. A jumbo jet is another job.',
    svg: () => frame(`
      <g stroke="${DIM}" stroke-dasharray="5 7">
        <ellipse cx="305" cy="72" rx="150" ry="23" />
        <path d="M425 59 L448 22 H462 L450 66" /><path d="M292 94 L264 128 H288 L338 95" />
        <path d="M185 68 H400" stroke-dasharray="2 9" />
      </g>
      ${text(368, 156, 'the real thing: not yet', { fill: DIM })}
      <path d="M22 224 H458" />
      ${qubie(72, 188, 1, 'happy')}
      <path d="M104 172 Q140 150 168 152" stroke-dasharray="3 6" />
      <path d="M176 160 L228 136 L196 170 Z M228 136 L190 158 L196 170" stroke="${HI}" />
      ${text(240, 200, 'tiny test: 15', { fill: HI })}
      ${bubble(72, 80, ['flight is', 'possible!'], 78, 138)}
    `)
  },
  'p09-l12': {
    alt: 'A playground slide. A secret number card sits at the top and a card showing 9 sits at the bottom. Sliding down is marked easy, climbing back up is marked hard. Qubie wonders how to get back up.',
    caption: 'Sliding from the secret to the 9 is easy. Climbing back is the puzzle.',
    svg: () => frame(`
      <path d="M22 218 H458" />
      <path d="M58 72 V218 M86 72 V218 M58 100 H86 M58 128 H86 M58 156 H86 M58 184 H86" />
      <path d="M50 72 H122" /><path d="M122 72 Q205 80 242 160 Q262 204 330 210" stroke-width="3.2" />
      ${box(66, 26, 44, 36, '?', { stroke: HI, size: 20 })}
      ${text(120, 50, 'secret number', { anchor: 'start', fill: HI })}
      ${arrow(208, 78, 268, 150, { stroke: HI })}${text(256, 104, 'easy', { anchor: 'start', fill: HI })}
      ${arrow(222, 204, 146, 110, { stroke: NO, dash: '4 6' })}${text(138, 176, 'hard', { fill: NO })}
      ${box(338, 180, 38, 34, '9', { size: 20 })}
      ${qubie(425, 180, 1, 'unsure')}
      ${thought(395, 60, ['how do I get', 'back up?'], 422, 128)}
    `)
  },
  'p09-l13': {
    alt: 'The dashed outline of a huge castle labelled need: under a million. Only three bricks are laid. Qubie holds one more brick and says it is nearly a whole wall. A broken brick lies on the ground.',
    caption: 'About a thousand bricks in hand. The castle needs nearly a million.',
    svg: () => frame(`
      <path d="M20 202 H460" />
      <path d="M200 202 V62 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 V102 H380 V62 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 V202" stroke="${DIM}" stroke-dasharray="5 7" />
      <path d="M305 202 V176 Q320 158 335 176 V202" stroke="${DIM}" stroke-dasharray="5 7" />
      ${text(320, 128, 'need: under', { fill: DIM })}${text(320, 148, 'a million', { fill: DIM })}
      <rect x="200" y="186" width="30" height="16" stroke="${HI}" /><rect x="230" y="186" width="30" height="16" stroke="${HI}" /><rect x="215" y="170" width="30" height="16" stroke="${HI}" />
      ${qubie(88, 164, 1, 'happy')}
      <rect x="124" y="150" width="30" height="16" stroke="${HI}" /><path d="M114 162 L124 160" />
      <path d="M158 202 V190 H172 L168 196 L174 202 M178 202 L176 194 L182 190 H190 V202" stroke="${NO}" />
      ${text(92, 227, 'have: about 1,000', { fill: HI })}
      ${bubble(88, 58, ['nearly a', 'whole wall!'], 92, 114)}
    `)
  },
  'p09-l14': {
    alt: 'Qubie holds a key that fits old locks only. Of three padlocks, the old big lock is broken open, the small lock just needs to go bigger, and the new big lock holds.',
    caption: 'Shor\'s key opens the old big locks. The others stay shut.',
    svg: () => frame(`
      ${qubie(62, 160, 1, 'smug')}
      <circle cx="104" cy="158" r="8" stroke="${HI}" /><path d="M112 158 H136 M128 158 V166 M134 158 V164" stroke="${HI}" /><path d="M88 160 L96 159" />
      ${bubble(84, 60, ['this key fits', 'old locks only'], 70, 112, { size: 13 })}
      ${padlock(200, 104, 68, 54, NO, true)}
      <path d="M176 104 L186 120 L180 132 L190 158" stroke="${NO}" stroke-width="1.8" />
      ${padlock(308, 124, 40, 34, INK)}
      ${padlock(410, 104, 68, 54, HI)}
      ${sparkle(456, 70, 0.8)}
      ${text(200, 186, 'old big locks', { size: 14, fill: NO })}${text(200, 206, 'broken', { size: 14, fill: NO })}
      ${text(308, 186, 'small locks', { size: 14 })}${text(308, 206, 'go bigger', { size: 14 })}
      ${text(412, 186, 'new big locks', { size: 14, fill: HI })}${text(412, 206, 'hold', { size: 14, fill: HI })}
    `)
  },
  'p09-l15': {
    alt: 'Qubie strains to lift a barbell with one set of weights labelled QFT and the other labelled Shor. A card says ten problems. Qubie says nothing new, just reps.',
    caption: 'The Phase 9 gym: nothing new, just reps.',
    svg: () => frame(`
      <path d="M30 202 H450" />
      <path d="M92 84 H388" stroke-width="4" />
      <rect x="118" y="48" width="20" height="72" rx="4" stroke="${HI}" /><rect x="98" y="60" width="14" height="48" rx="4" stroke="${HI}" />
      <rect x="342" y="48" width="20" height="72" rx="4" stroke="${HI}" /><rect x="368" y="60" width="14" height="48" rx="4" stroke="${HI}" />
      ${text(118, 36, 'QFT', { fill: HI })}${text(362, 36, 'Shor', { fill: HI })}
      ${qubie(240, 158, 1.2, 'unsure')}
      <path d="M212 142 L196 88 M268 142 L284 88" />
      <path d="M200 124 Q196 130 200 134 M284 118 Q288 124 284 128" stroke="${DIM}" stroke-width="1.8" />
      ${box(38, 150, 112, 36, '10 problems')}
      ${bubble(385, 160, ['nothing new,', 'just reps'], 276, 166)}
    `)
  }
};
