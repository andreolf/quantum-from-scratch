// Phase 13: The quantum software stack
import { INK, HI, NO, DIM, text, lines, qubie, wave, arrow, bubble, thought, box, tick, cross, sparkle, frame } from './kit.js';

// A small boxy robot, about 36 wide and 50 tall at scale 1, centred on (x, y).
const robot = (x, y, s = 1, stroke = INK) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${stroke}">
  <rect x="-18" y="-22" width="36" height="26" rx="4" /><path d="M0 -22 V-32" /><circle cx="0" cy="-35" r="3" />
  <circle cx="-7" cy="-10" r="2.4" fill="${stroke}" stroke="none" /><circle cx="7" cy="-10" r="2.4" fill="${stroke}" stroke="none" />
  <path d="M-6 -2 H6" /><rect x="-12" y="8" width="24" height="16" rx="3" /><path d="M-6 24 V30 M6 24 V30" />
</g>`;

// A pile of marbles: rows of small circles, widest at the bottom, centred on cx.
const heap = (cx, base, rows, r = 6) => {
  let out = '';
  for (let i = 0; i < rows; i++) {
    const n = rows - i;
    for (let j = 0; j < n; j++) out += `<circle cx="${(cx - (n - 1) * (r + 0.7) + j * (2 * r + 1.4)).toFixed(1)}" cy="${(base - r - i * (2 * r - 0.8)).toFixed(1)}" r="${r}" />`;
  }
  return out;
};

// A zigzag (squabble) line between two points.
const zig = (x1, y1, x2, y2, n = 8, amp = 5) => {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
  let d = `M${x1} ${y1}`;
  for (let i = 1; i < n; i++) {
    const t = i / n, a = i % 2 ? amp : -amp;
    d += ` L${(x1 + dx * t + nx * a).toFixed(1)} ${(y1 + dy * t + ny * a).toFixed(1)}`;
  }
  return d + ` L${x2} ${y2}`;
};

// A small face (a child, a counter, someone in a queue).
const face = (x, y, r = 11, stroke = INK, mouth = 'flat') => `<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" />
  <circle cx="${x - r * 0.35}" cy="${y - r * 0.2}" r="1.6" fill="${stroke}" stroke="none" /><circle cx="${x + r * 0.35}" cy="${y - r * 0.2}" r="1.6" fill="${stroke}" stroke="none" />
  ${mouth === 'flat' ? `<path d="M${x - r * 0.3} ${y + r * 0.45} H${x + r * 0.3}" stroke="${stroke}" stroke-width="1.8" />` : ''}`;

// A gear: a circle with teeth and a hub.
const gear = (x, y, r, teeth = 8, stroke = HI) => {
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    d += `M${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)} L${(x + (r + 6) * Math.cos(a)).toFixed(1)} ${(y + (r + 6) * Math.sin(a)).toFixed(1)} `;
  }
  return `<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" /><circle cx="${x}" cy="${y}" r="${(r * 0.3).toFixed(1)}" stroke="${stroke}" /><path d="${d}" stroke="${stroke}" stroke-width="4" />`;
};

export default {
  'p13-l01': {
    alt: 'Qubie stands next to a hammer labelled Qiskit and says: just the hammer, thanks. A shelf of other tools labelled Q sharp, Cirq, CUDA-Q and Rust sits behind, marked special jobs only.',
    caption: 'Start with the hammer. Buy the drill when you build a skyscraper.',
    svg: () => frame(`
      ${qubie(80, 160, 1.15, 'happy')}
      ${bubble(120, 36, ['just the hammer, thanks'], 92, 100)}
      <g transform="rotate(14 150 200)" stroke="${HI}"><path d="M150 200 V134" stroke-width="4" /><rect x="134" y="116" width="40" height="18" rx="3" /><path d="M134 119 q-12 0 -14 13" /></g>
      ${text(200, 112, 'Qiskit', { fill: HI, anchor: 'start' })}
      <path d="M30 202 H215" />
      <g stroke="${DIM}">
        <path d="M250 165 H466" />
        <rect x="269" y="135" width="12" height="28" rx="3" /><path d="M275 135 V104" />
        <path d="M328 163 V126" stroke-width="4" /><path d="M319 106 V116 Q319 126 328 126 Q337 126 337 116 V106" stroke-width="4" />
        <rect x="362" y="118" width="34" height="18" rx="3" /><path d="M396 127 H414" /><path d="M368 136 V163 H381 V136" />
        <rect x="424" y="112" width="30" height="24" rx="3" /><path d="M439 136 V160" stroke-dasharray="3 5" />
      </g>
      ${text(275, 186, 'Q#', { size: 14, fill: DIM })}${text(328, 186, 'Cirq', { size: 14, fill: DIM })}
      ${text(384, 186, 'CUDA-Q', { size: 14, fill: DIM })}${text(441, 186, 'Rust', { size: 14, fill: DIM })}
      ${text(358, 84, 'special jobs only', { fill: DIM })}
    `)
  },
  'p13-l02': {
    alt: 'A drawing of two linked boxes is rewritten for a robot, which runs it a thousand times. The tally shows tall bars for 00 and 11 and a tiny bar for 01. The robot admits it slipped.',
    caption: 'Your drawing becomes robot moves, run a thousand times and tallied.',
    svg: () => frame(`
      <rect x="16" y="70" width="86" height="92" rx="3" />
      <rect x="28" y="84" width="22" height="22" /><rect x="66" y="126" width="22" height="22" />
      ${arrow(46, 110, 68, 124, { head: 7 })}
      ${text(59, 186, 'your picture')}
      ${arrow(112, 116, 160, 116, { stroke: HI })}
      ${text(136, 104, 'rewrite', { size: 13, fill: HI })}
      ${robot(200, 128, 1.5)}
      ${bubble(215, 36, ['oops, I slipped'], 212, 76, { stroke: NO })}
      ${arrow(240, 128, 280, 128)}
      <path d="M290 176 H408" />
      <rect x="298" y="86" width="26" height="90" /><rect x="336" y="92" width="26" height="84" />
      <rect x="374" y="166" width="24" height="10" stroke="${NO}" />
      ${text(311, 196, '00')}${text(349, 196, '11')}${text(386, 196, '01', { fill: NO })}
      ${text(350, 70, '1000 runs')}
      ${qubie(438, 148, 0.85, 'unsure')}
    `)
  },
  'p13-l03': {
    alt: 'Two boxes. The Sampler box drops out a pile of coins stamped 00 and 11 for you to count. The Estimator box drops out one ticket with a single number. Qubie wonders which one it wants.',
    caption: 'Sampler hands you the coins. Estimator hands you the average.',
    svg: () => {
      const coin = (x, y, s) => `<circle cx="${x}" cy="${y}" r="14" />${text(x, y + 5, s, { size: 13 })}`;
      return frame(`
        ${box(40, 30, 110, 50, 'Sampler')}
        ${arrow(95, 84, 95, 108, { head: 7 })}
        ${coin(58, 150, '00')}${coin(95, 132, '11')}${coin(132, 150, '11')}${coin(76, 180, '11')}${coin(114, 180, '00')}
        ${text(95, 222, 'you count')}
        ${box(330, 30, 110, 50, 'Estimator', { stroke: HI })}
        ${arrow(385, 84, 385, 108, { head: 7, stroke: HI })}
        <rect x="345" y="118" width="80" height="50" rx="4" stroke="${HI}" />${text(385, 151, '0.42', { size: 22, fill: HI })}
        ${text(385, 196, 'one number,', { fill: HI })}${text(385, 216, 'counted for you', { fill: HI })}
        ${qubie(240, 178, 1, 'curious')}
        ${thought(240, 72, ['coins, or', 'one number?'], 252, 130)}
      `);
    }
  },
  'p13-l04': {
    alt: 'Qiskit lines its blocks up by number: 0, 1, 2. Cirq places its blocks on a grid, like the chip. One writes the answer as 11, the other as 3. Qubie says: same answer.',
    caption: 'Two brands of block, same build. Even the answer is the same, relabelled.',
    svg: () => {
      let grid = '';
      for (let i = 0; i <= 3; i++) grid += `<path d="M${335 + i * 32} 64 V160 M335 ${64 + i * 32} H431" stroke="${DIM}" />`;
      const stud = (x, y, stroke) => `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" rx="3" stroke="${stroke}" /><circle cx="${x}" cy="${y}" r="5" stroke="${stroke}" />`;
      return frame(`
        ${text(92, 38, 'Qiskit: by number')}
        ${box(30, 90, 40, 40, '0')}${box(72, 90, 40, 40, '1')}${box(114, 90, 40, 40, '2')}
        <path d="M40 90 V84 H60 V90 M82 90 V84 H102 V90 M124 90 V84 H144 V90" />
        ${text(92, 176, 'answer:')}${text(92, 204, '11', { size: 24, fill: HI })}
        ${text(383, 38, 'Cirq: by grid square')}
        ${grid}${stud(351, 80, HI)}${stud(383, 80, HI)}${stud(383, 112, HI)}
        ${text(383, 190, 'answer:')}${text(383, 218, '3', { size: 24, fill: HI })}
        ${qubie(240, 180, 1, 'happy')}
        ${bubble(240, 92, ['same', 'answer!'], 248, 132)}
      `);
    }
  },
  'p13-l05': {
    alt: 'A toy car with three knobs on its roof. Above each knob a curved arrow shows which way to turn it. Qubie reads out the advice: this one, left a bit.',
    caption: 'Don\'t twist knobs at random. Ask which way to turn each one.',
    svg: () => {
      const knob = (x, left) => `<circle cx="${x}" cy="118" r="13" /><path d="M${x} 118 L${x + (left ? -6 : 7)} 109" />
        <path d="M${x - 16} 96 Q${x} 78 ${x + 16} 96" stroke="${HI}" /><path d="${left ? `M${x - 16} 85 V96 H${x - 5}` : `M${x + 16} 85 V96 H${x + 5}`}" stroke="${HI}" />`;
      return frame(`
        ${qubie(66, 158, 1.05, 'smug')}
        ${bubble(108, 36, ['this one: left a bit'], 78, 106)}
        <path d="M170 190 V152 Q170 133 190 131 H390 Q410 133 410 152 V190 Z" />
        <rect x="196" y="146" width="50" height="24" rx="4" /><rect x="334" y="146" width="50" height="24" rx="4" />
        <circle cx="215" cy="196" r="17" /><circle cx="215" cy="196" r="5" /><circle cx="365" cy="196" r="17" /><circle cx="365" cy="196" r="5" />
        ${knob(230, true)}${knob(290, false)}${knob(350, true)}
        ${text(320, 62, 'which way to turn', { fill: HI })}
        <path d="M20 214 H460" />
        ${text(290, 236, 'two test drives per knob')}
      `);
    }
  },
  'p13-l06': {
    alt: 'An open recipe book labelled Q sharp spots a mistake before cooking starts and says: stop, that\'s salt. Next to it a freestyle cooking pot is smoking. Qubie stands between them looking unsure.',
    caption: 'The strict recipe spots the salt before cooking. Freestyle tastes it after.',
    svg: () => frame(`
      ${text(120, 40, 'Q#: the strict recipe', { fill: HI })}
      <path d="M120 70 Q80 58 36 70 V160 Q80 148 120 160 Z" /><path d="M120 70 Q160 58 204 70 V160 Q160 148 120 160" />
      <path d="M50 90 H92 M50 108 H92 M50 126 H92" stroke-width="1.8" />${tick(104, 90, 0.6)}${tick(104, 108, 0.6)}${tick(104, 126, 0.6)}
      <path d="M134 90 H176 M134 126 H176" stroke-width="1.8" />${tick(188, 90, 0.6)}
      <path d="M134 108 H176" stroke="${NO}" />${cross(188, 108, 0.6)}
      ${bubble(120, 206, ['stop: that\'s salt'], 160, 152, { stroke: HI })}
      ${qubie(262, 150, 1, 'unsure')}
      ${text(385, 40, 'freestyle cooking')}
      <path d="M335 132 V180 Q335 196 351 196 H419 Q435 196 435 180 V132 Z" /><path d="M335 146 H322 M435 146 H448" />
      <path d="M360 120 q-8 -12 0 -22 q8 -10 0 -22 M385 120 q-8 -12 0 -22 q8 -10 0 -22 M410 120 q-8 -12 0 -22 q8 -10 0 -22" stroke="${NO}" />
      ${text(385, 226, 'found out too late', { fill: NO })}
    `)
  },
  'p13-l07': {
    alt: 'Qubie stands at the top of a staircase and says: build a tower. The order goes down five steps labelled program, compiler, pulses, signals and chip. At the bottom stands a slightly crooked tower.',
    caption: 'One order, five translations. A small slip at each step adds up.',
    svg: () => {
      const names = ['program', 'compiler', 'pulses', 'signals', 'chip'];
      let d = 'M28 92';
      let labels = ''; let slips = '';
      names.forEach((n, i) => {
        d += ` H${108 + i * 80}${i < 4 ? ` V${122 + i * 30}` : ''}`;
        labels += text(68 + i * 80, 113 + i * 30, n, { size: 14 });
        if (i < 4) slips += `<path d="M${114 + i * 80} ${100 + i * 30} l5 5 l-5 5 l5 5" stroke="${NO}" stroke-width="2" />`;
      });
      return frame(`
        <path d="${d} H452" />
        ${labels}${slips}
        ${qubie(62, 63, 0.8, 'happy')}
        ${bubble(190, 40, ['build a tower!'], 98, 56)}
        <g stroke="${HI}"><rect x="378" y="190" width="24" height="20" /><rect x="383" y="170" width="24" height="20" /><rect x="376" y="150" width="24" height="20" /></g>
        ${text(368, 96, 'small slips add up', { fill: NO })}
      `);
    }
  },
  'p13-l08': {
    alt: 'A floor plan of three rooms in a row. The couch is in the first room and the TV in the third, so the couch has to be carried through the middle room. Qubie sighs: no hallway, of course.',
    caption: 'No hallway? Carry it through the room between. Every detour is a risk.',
    svg: () => frame(`
      <rect x="20" y="84" width="300" height="112" />
      <path d="M120 84 V122 M120 160 V196 M220 84 V122 M220 160 V196" />
      <rect x="40" y="128" width="56" height="26" rx="6" /><path d="M40 128 V118 Q40 112 46 112 H90 Q96 112 96 118 V128" />
      ${text(68, 182, 'couch', { size: 14 })}
      <rect x="248" y="104" width="50" height="30" rx="3" /><path d="M273 134 V144 M260 144 H286" />
      ${text(273, 182, 'TV', { size: 14 })}
      ${arrow(104, 141, 240, 141, { stroke: HI, dash: '6 7' })}
      ${text(170, 112, 'detour', { size: 14, fill: HI })}
      ${text(170, 62, 'each extra move is a SWAP', { fill: HI })}
      ${text(170, 226, 'the chip, as a house', { fill: DIM })}
      ${qubie(405, 168, 1.1, 'unsure')}
      ${bubble(398, 58, ['no hallway.', 'of course.'], 404, 112)}
    `)
  },
  'p13-l09': {
    alt: 'Qubie writes its program once. It goes into a box labelled in-between language, and from there arrows fan out to three robots that each speak differently: beep, boop and bzzt.',
    caption: 'Write it once. The in-between language talks to every robot.',
    svg: () => frame(`
      ${qubie(58, 150, 1, 'smug')}
      ${bubble(84, 50, ['written once'], 64, 100)}
      ${arrow(96, 140, 146, 140)}
      <rect x="154" y="106" width="124" height="68" rx="8" stroke="${HI}" />
      ${text(216, 136, 'in-between', { fill: HI })}${text(216, 156, 'language', { fill: HI })}
      ${arrow(284, 126, 346, 62, { stroke: HI })}${arrow(286, 140, 346, 140, { stroke: HI })}${arrow(284, 154, 346, 212, { stroke: HI })}
      ${robot(378, 62, 0.9)}${robot(378, 140, 0.9)}${robot(378, 214, 0.9)}
      ${text(408, 58, 'beep', { fill: DIM, anchor: 'start' })}${text(408, 136, 'boop', { fill: DIM, anchor: 'start' })}${text(408, 210, 'bzzt', { fill: DIM, anchor: 'start' })}
      ${text(200, 206, 'translators', { size: 14, fill: DIM })}${text(200, 224, 'do the rest', { size: 14, fill: DIM })}
    `)
  },
  'p13-l10': {
    alt: 'On the left, one sleepy Qubie counts a big pile of marbles alone. On the right, a crowd of small helpers has already finished counting the same pile.',
    caption: 'One counter is a CPU. Ten thousand counters is a graphics card.',
    svg: () => {
      let crowd = '';
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) crowd += face(382 + c * 23, 126 + r * 23, 9, HI, 'none');
      return frame(`
        ${qubie(52, 168, 1, 'sleepy')}
        ${bubble(108, 46, ['...four hundred', 'and two...'], 62, 120)}
        ${heap(150, 204, 7)}
        ${text(120, 232, 'one counter')}
        <path d="M228 30 V226" stroke="${DIM}" stroke-dasharray="4 8" />
        ${heap(300, 204, 7)}
        ${crowd}
        ${text(318, 98, 'done already', { fill: HI })}${tick(385, 92, 0.8)}
        ${text(350, 232, 'ten thousand counters', { fill: HI })}
      `);
    }
  },
  'p13-l11': {
    alt: 'A neat brick house labelled Python stands above ground. Hidden in the basement, big metal gears labelled Rust and C++ do the heavy work. Qubie stands outside saying: so easy up here.',
    caption: 'You type Python upstairs. The metal in the basement does the heavy work.',
    svg: () => frame(`
      <path d="M14 150 H466" />
      <rect x="160" y="74" width="170" height="76" /><path d="M148 76 L245 26 L342 76" />
      <path d="M160 93 H330 M160 112 H330 M160 131 H330 M200 74 V93 M260 74 V93 M300 74 V93 M180 93 V112 M290 93 V112 M200 112 V131 M300 112 V131 M180 131 V150 M290 131 V150" stroke-width="1.6" stroke="${DIM}" />
      <rect x="228" y="112" width="30" height="38" />
      <rect x="160" y="150" width="170" height="82" stroke="${HI}" stroke-dasharray="6 6" />
      ${gear(204, 192, 19, 8)}${gear(252, 196, 13, 7)}${gear(294, 188, 15, 8)}
      ${text(82, 96, 'Python', { size: 17 })}${text(82, 118, 'you type this', { size: 14, fill: DIM })}
      ${text(80, 186, 'Rust and C++', { fill: HI })}${text(80, 208, 'do the heavy work', { size: 14, fill: HI })}
      ${qubie(405, 114, 1, 'happy')}
      ${bubble(388, 40, ['so easy', 'up here!'], 392, 80, { size: 13 })}
    `)
  },
  'p13-l12': {
    alt: 'Qubie stands on the side of a valley it cannot fully see, asking: is this lower? Footsteps lead down to a flag at the bottom marked lowest energy. The far side is hidden in fog.',
    caption: 'Guess a spot, measure the height, step downhill, repeat.',
    svg: () => {
      const hy = (x) => 208 - 150 * ((x - 250) / 232) ** 2;
      let d = '';
      for (let x = 18; x <= 462; x += 12) d += `${x === 18 ? 'M' : ' L'}${x} ${hy(x).toFixed(1)}`;
      let steps = '';
      for (const x of [138, 164, 190, 216]) steps += `<circle cx="${x}" cy="${(hy(x) - 9).toFixed(1)}" r="3" fill="${HI}" stroke="none" />`;
      const puff = (x, y) => `<path d="M${x - 26} ${y} q-12 -2 -6 -12 q4 -12 18 -6 q10 -12 22 0 q14 -4 14 8 q8 8 -6 10 Z" stroke="${DIM}" />`;
      return frame(`
        <path d="${d}" />
        ${steps}
        <path d="M250 206 V170" stroke="${HI}" /><path d="M250 170 L268 177 L250 184 Z" stroke="${HI}" fill="${HI}" />
        ${text(250, 232, 'lowest energy', { fill: HI })}
        ${qubie(96, 110, 0.8, 'curious')}
        ${bubble(158, 38, ['is this lower?'], 108, 70)}
        ${puff(330, 150)}${puff(385, 118)}${puff(352, 96)}
        ${text(368, 138, '?', { size: 20, fill: DIM })}
        ${text(352, 50, 'can\'t see the whole hill', { fill: DIM })}
      `);
    }
  },
  'p13-l13': {
    alt: 'Six children are split into two teams by a dashed line. Zigzag squabble lines join four pairs. Three squabbling pairs are on opposite teams, one pair is stuck together. Qubie says: good split, not perfect.',
    caption: 'Split the squabblers onto opposite teams. Good is the goal, not perfect.',
    svg: () => {
      const A = [[150, 84], [112, 148], [172, 198]]; const B = [[300, 78], [336, 146], [286, 200]];
      const kids = [...A, ...B].map(([x, y]) => face(x, y, 12)).join('');
      const z = (p, q) => {
        const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
        return zig(+(p[0] + ux * 16).toFixed(1), +(p[1] + uy * 16).toFixed(1), +(q[0] - ux * 16).toFixed(1), +(q[1] - uy * 16).toFixed(1), Math.max(4, Math.round(l / 16)), 4);
      };
      return frame(`
        <path d="M228 44 Q240 100 226 140 T230 218" stroke="${HI}" stroke-dasharray="7 7" />
        <path d="${z(A[0], B[0])}" stroke="${NO}" stroke-width="2" /><path d="${z(A[1], B[1])}" stroke="${NO}" stroke-width="2" />
        <path d="${z(A[2], B[2])}" stroke="${NO}" stroke-width="2" /><path d="${z(A[0], A[1])}" stroke="${NO}" stroke-width="2" />
        ${kids}
        ${text(140, 40, 'team A')}${text(306, 40, 'team B')}
        ${text(74, 108, 'oops', { size: 14, fill: NO })}
        ${text(230, 238, '3 of 4 squabbles separated', { fill: HI })}
        ${qubie(416, 164, 1, 'smug')}
        ${bubble(404, 66, ['good split.', 'not perfect.'], 414, 114)}
      `);
    }
  },
  'p13-l14': {
    alt: 'Qubie rides a little toy car labelled simulator, free, saying vroom, pretend. Next to it a real race car carries a tag saying paid by the second, with a queue of people waiting for a turn.',
    caption: 'Learn to steer in the free toy car. Rent the race car when it matters.',
    svg: () => frame(`
      ${qubie(100, 112, 0.9, 'happy')}
      <rect x="52" y="146" width="96" height="24" rx="8" stroke="${HI}" /><circle cx="72" cy="180" r="10" stroke="${HI}" /><circle cx="128" cy="180" r="10" stroke="${HI}" />
      ${bubble(118, 36, ['vroom (pretend)'], 108, 70)}
      <path d="M20 191 H466" />
      ${text(100, 216, 'simulator: free', { fill: HI })}
      <path d="M262 174 L284 154 H346 L362 136 H398 L410 154 H446 L458 174 Z" /><path d="M440 154 V138 M430 138 H456" />
      <circle cx="302" cy="176" r="14" /><circle cx="302" cy="176" r="4" /><circle cx="424" cy="176" r="14" /><circle cx="424" cy="176" r="4" />
      <rect x="276" y="76" width="166" height="30" rx="5" stroke="${NO}" />${text(359, 96, 'paid by the second', { fill: NO })}
      <path d="M359 106 L378 136" stroke="${NO}" stroke-dasharray="3 5" />
      ${face(290, 220, 10, DIM)}${face(318, 220, 10, DIM)}${face(346, 220, 10, DIM)}
      ${text(374, 225, 'the queue', { fill: DIM, anchor: 'start' })}
    `)
  },
  'p13-l15': {
    alt: 'Qubie stands next to a small dumbbell at the start of a path with three signposts: write, translate, run. It says: no new ideas, phew.',
    caption: 'Ten exercises, no new ideas. Time to try the tools yourself.',
    svg: () => {
      const post = (x, y, label) => `<path d="M${x} ${y + 30} V196" />${box(x - 46, y, 92, 30, label)}`;
      return frame(`
        ${qubie(62, 160, 1, 'happy')}
        ${bubble(92, 50, ['no new ideas.', 'phew.'], 70, 110)}
        <path d="M106 186 H142" stroke-width="3.5" /><rect x="98" y="174" width="8" height="24" rx="2" /><rect x="142" y="174" width="8" height="24" rx="2" />
        ${post(215, 104, 'write')}${post(315, 84, 'translate')}${post(415, 64, 'run')}
        ${arrow(168, 198, 456, 198, { stroke: HI, dash: '3 8' })}
        ${text(300, 228, 'the journey of your program', { fill: HI })}
      `);
    }
  }
};
