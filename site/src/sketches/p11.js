// Phase 11: Quantum Error Correction
import { INK, HI, NO, DIM, text, lines, qubie, wave, arrow, bubble, box, tick, frame } from './kit.js';

// A small face-down paper with a question mark on it.
const paper = (x, y, stroke = INK) =>
  `<rect x="${x}" y="${y}" width="56" height="70" rx="4" stroke="${stroke}" />${text(x + 28, y + 44, '?', { size: 24, fill: stroke })}`;

// A raft made of logs, top edge at y.
const raft = (x, y, w, logs) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="14" rx="7" />`;
  for (let i = 1; i < logs; i++) s += `<path d="M${x + (w * i) / logs} ${y + 2} v10" />`;
  return s;
};

// Speech bubble whose tail leaves from its left or right edge towards (tx, ty).
const sideBubble = (x, y, w, h, content, tx, ty, size = 14) => {
  const ex = tx < x ? x : x + w; const my = Math.min(Math.max(ty, y + 14), y + h - 14);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" /><path d="M${ex} ${my - 7} L${tx} ${ty} L${ex} ${my + 7}" />` +
    lines(x + w / 2, y + (h - (content.length - 1) * (size + 4)) / 2 + size * 0.35, content, { size, lead: size + 4 });
};

export default {
  'p11-l01': {
    alt: 'Three copies of a message arrive as 1, 0, 1. The middle one was flipped on the way. They go into a ballot box and the vote comes out as 1. Qubie announces the result.',
    caption: 'Send it three times and take a vote. One flip gets outvoted.',
    svg: () => frame(`
      ${text(130, 34, 'three copies arrive')}
      ${box(40, 48, 50, 64, '1', { size: 26 })}${box(105, 48, 50, 64, '0', { size: 26, stroke: NO })}${box(170, 48, 50, 64, '1', { size: 26 })}
      <path d="M65 120 V150 H195 V120" />${text(130, 138, 'flipped', { size: 13, fill: NO })}
      ${arrow(130, 150, 130, 172)}
      <rect x="85" y="176" width="90" height="50" rx="5" /><path d="M110 186 H150" stroke-width="4" />${text(130, 214, 'vote')}
      ${arrow(182, 201, 240, 201)}
      ${text(268, 213, '1', { size: 34, fill: HI })}${tick(306, 201, 1.1)}
      ${qubie(400, 180, 1, 'happy')}
      ${bubble(385, 72, ['Two against one.', 'It was a 1.'], 395, 130)}
    `)
  },
  'p11-l02': {
    alt: 'A spinning coin sits on a photocopier. The copy that comes out shows a coin lying flat on heads. Qubie asks where the spin went.',
    caption: 'To copy it you must look, and looking stops the spin.',
    svg: () => frame(`
      ${text(135, 34, 'spinning coin', { fill: HI })}
      <ellipse cx="135" cy="76" rx="8" ry="24" stroke="${HI}" />
      <path d="M112 62 q-10 14 0 28 M158 62 q10 14 0 28 M100 68 q-6 8 0 16 M170 68 q6 8 0 16" stroke="${HI}" />
      <rect x="60" y="110" width="150" height="13" rx="3" /><rect x="60" y="125" width="150" height="78" rx="5" />
      ${text(125, 170, 'copier')}<circle cx="188" cy="142" r="4" /><circle cx="174" cy="142" r="4" />
      <path d="M70 203 V214 M200 203 V214" />
      ${arrow(216, 160, 246, 160)}
      <rect x="252" y="112" width="68" height="84" rx="3" stroke="${NO}" />
      <circle cx="286" cy="150" r="20" stroke="${NO}" />${text(286, 157, 'H', { size: 19, fill: NO })}
      ${text(286, 218, 'just "heads"', { fill: NO })}
      ${qubie(405, 170, 1, 'unsure')}
      ${bubble(392, 62, ['Where did the', 'spin go?'], 400, 122)}
    `)
  },
  'p11-l03': {
    alt: 'Three face-down papers in a row. A check between the first and second says different, a check between the second and third says same. The first paper is marked as the flipped one. Qubie the detective holds a magnifying glass.',
    caption: 'Never ask what they say. Only ask whether neighbours match.',
    svg: () => frame(`
      ${paper(50, 78, NO)}${paper(150, 78)}${paper(250, 78)}
      <path d="M78 70 V54 H178 V70" stroke="${NO}" />${text(128, 42, 'different', { fill: NO })}
      <path d="M178 156 V172 H278 V156" stroke="${HI}" />${text(220, 196, 'same', { fill: HI })}${tick(258, 190, 0.8)}
      ${text(70, 176, 'flipped!', { fill: NO })}
      ${text(165, 230, 'two checks, no peeking', { fill: DIM })}
      ${qubie(405, 165, 1, 'curious')}
      <circle cx="348" cy="142" r="16" stroke="${HI}" /><path d="M359 154 L372 168" stroke="${HI}" stroke-width="4" />
      ${bubble(388, 56, ['So it was', 'the first one.'], 398, 116)}
    `)
  },
  'p11-l04': {
    alt: 'A car with a dent at the back, labelled bit-flip, and smoke coming from the engine, labelled phase-flip. Two insurance papers say dents only and engine only. Qubie says it will take both.',
    caption: 'Two kinds of damage, two policies. Each one covers only its own.',
    svg: () => frame(`
      <path d="M70 150 H250 V120 H210 L190 90 H120 L100 120 H70 Z" /><path d="M128 118 L138 98 H182 L192 118 Z" stroke="${DIM}" />
      <circle cx="110" cy="152" r="14" /><circle cx="210" cy="152" r="14" />
      <path d="M62 122 L48 114 M60 134 H44 M62 146 L48 152" stroke="${NO}" />
      ${text(60, 98, 'bit-flip', { fill: NO })}
      <circle cx="244" cy="104" r="7" stroke="${NO}" /><circle cx="254" cy="85" r="9" stroke="${NO}" /><circle cx="268" cy="62" r="11" stroke="${NO}" />
      ${text(232, 38, 'phase-flip', { fill: NO })}
      <rect x="300" y="30" width="70" height="88" rx="3" />${text(335, 62, 'dents', { size: 14 })}${text(335, 82, 'only', { size: 14 })}<path d="M312 98 H358" stroke="${DIM}" />
      <rect x="388" y="30" width="70" height="88" rx="3" />${text(423, 62, 'engine', { size: 14 })}${text(423, 82, 'only', { size: 14 })}<path d="M400 98 H446" stroke="${DIM}" />
      ${qubie(385, 188, 0.9, 'smug')}
      ${sideBubble(196, 190, 138, 36, ["I'll take both."], 354, 196)}
    `)
  },
  'p11-l05': {
    alt: 'Qubie stands under an umbrella in the rain, wearing a scarf against the snow. Rain is labelled bit-flips and cold is labelled phase-flips. Beside it, nine small qubits sit in three groups of three.',
    caption: "Shor's code: dressed for rain and cold at once. The price is nine qubits.",
    svg: () => frame(`
      <path d="M40 34 l-6 14 M72 24 l-6 14 M104 20 l-6 14 M50 72 l-6 14 M28 104 l-6 14 M44 140 l-6 14" stroke="${NO}" />
      ${qubie(110, 165, 1, 'happy')}
      <path d="M86 177 Q110 199 134 177" stroke-width="5" /><path d="M94 186 L84 196 M99 189 L94 201" stroke-width="5" />
      <path d="M150 176 L136 101" /><path d="M150 176 q3 10 -8 8" />
      <path d="M76 101 Q136 26 196 101" stroke="${HI}" /><path d="M76 101 q20 -14 40 0 q20 -14 40 0 q20 -14 40 0" stroke="${HI}" />
      <g stroke="${NO}" stroke-width="2"><path d="M222 52 v16 M214 60 h16 M216 54 l12 12 M228 54 l-12 12" /><path d="M250 112 v14 M243 119 h14 M245 114 l10 10 M255 114 l-10 10" /><path d="M212 160 v14 M205 167 h14 M207 162 l10 10 M217 162 l-10 10" /></g>
      ${text(73, 234, 'rain: bit-flips', { size: 14, fill: NO })}${text(213, 234, 'cold: phase-flips', { size: 14, fill: NO })}
      ${[0, 1, 2].map(i => `<rect x="310" y="${34 + i * 52}" width="132" height="40" rx="12" stroke="${DIM}" />` + [342, 376, 410].map(x => `<circle cx="${x}" cy="${54 + i * 52}" r="9" stroke="${HI}" />`).join('')).join('')}
      ${text(376, 206, 'nine qubits, one job', { fill: HI })}
    `)
  },
  'p11-l06': {
    alt: 'Doctor Qubie with a clipboard faces two small qubits on a bench. The question "What are you?" is crossed out. The question "Do you two match?" gets the answer yes.',
    caption: 'A health check asks "do you match?" and never "what are you?"',
    svg: () => frame(`
      <path d="M30 174 H170 M45 174 V200 M155 174 V200" />
      <circle cx="70" cy="152" r="20" /><circle cx="63" cy="148" r="2.4" fill="${INK}" stroke="none" /><circle cx="77" cy="148" r="2.4" fill="${INK}" stroke="none" /><path d="M64 158 q6 5 12 0" />
      <circle cx="130" cy="152" r="20" /><circle cx="123" cy="148" r="2.4" fill="${INK}" stroke="none" /><circle cx="137" cy="148" r="2.4" fill="${INK}" stroke="none" /><path d="M124 158 q6 5 12 0" />
      ${bubble(100, 92, ['Yes.'], 100, 126)}
      ${text(100, 226, 'the secret stays safe', { size: 14, fill: DIM })}
      ${qubie(300, 168, 1, 'curious')}
      <rect x="340" y="156" width="32" height="42" rx="3" /><path d="M350 152 h12 v8 h-12 Z" /><path d="M347 172 h18 M347 182 h18" stroke="${DIM}" />
      ${bubble(222, 62, ['Do you two', 'match?'], 284, 124, { stroke: HI })}
      ${bubble(390, 50, ['What are you?'], 330, 118, { stroke: NO })}
      <path d="M324 66 L456 34" stroke="${NO}" stroke-width="3" />
    `)
  },
  'p11-l07': {
    alt: 'On the left a single lightbulb flickers. On the right a panel of twelve bulbs shines steadily even though one of them is flickering. Qubie stands between them.',
    caption: 'One bulb flickers. A well-wired panel of them shines steady.',
    svg: () => frame(`
      <circle cx="90" cy="88" r="26" stroke="${NO}" stroke-dasharray="7 7" /><path d="M80 114 h20 v14 h-20 Z" /><path d="M82 96 q8 -16 16 0" stroke="${NO}" />
      <path d="M50 60 l-10 -8 M130 60 l10 -8 M46 96 h-12" stroke="${NO}" stroke-dasharray="3 5" />
      ${text(90, 160, 'one bulb: flickers', { fill: NO })}${text(90, 182, 'physical qubit', { fill: DIM })}
      <rect x="282" y="42" width="166" height="106" rx="6" />
      ${[0, 1, 2].map(j => [0, 1, 2, 3].map(i => (i === 2 && j === 1)
        ? `<circle cx="${305 + i * 40}" cy="${62 + j * 33}" r="10" stroke="${NO}" stroke-dasharray="4 5" />`
        : `<circle cx="${305 + i * 40}" cy="${62 + j * 33}" r="10" stroke="${HI}" />`).join('')).join('')}
      <path d="M300 34 l-6 -12 M340 32 v-12 M390 32 v-12 M430 34 l6 -12 M274 60 l-12 -6 M274 95 h-13 M274 130 l-12 6 M456 60 l10 -6 M456 130 l10 6" stroke="${HI}" />
      ${text(365, 178, 'whole panel: steady', { fill: HI })}${text(365, 200, 'logical qubit', { fill: DIM })}
      ${qubie(210, 120, 0.95, 'smug')}
    `)
  },
  'p11-l08': {
    alt: 'A small checkerboard of data qubits with guards between them. One data qubit has gone wrong and the two guards next to it raise an alarm. Qubie, the decoder, reads the alarms from a clipboard.',
    caption: 'Guards never read the data. They just shout when a neighbour changes.',
    svg: () => {
      const dx = [80, 140, 200]; const dy = [50, 110, 170]; const gx = [110, 170]; const gy = [80, 140];
      let s = '';
      for (const x of gx) for (const y of gy) for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
        s += `<path d="M${x + a * 13} ${y + b * 13} L${x + a * 21} ${y + b * 21}" stroke="${DIM}" stroke-width="1.8" />`;
      for (const x of dx) for (const y of dy) {
        const bad = x === 80 && y === 110;
        s += `<circle cx="${x}" cy="${y}" r="11" stroke="${bad ? NO : INK}" />`;
      }
      for (const x of gx) for (const y of gy) {
        const alarm = x === 110;
        s += `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="3" stroke="${alarm ? HI : INK}" />` + (alarm ? text(x, y + 6, '!', { size: 17, fill: HI, weight: 700 }) : '');
      }
      return frame(`
        ${s}
        <path d="M62 100 l-8 -6 M60 110 h-9 M62 120 l-8 6" stroke="${NO}" />
        ${text(32, 86, 'oops', { fill: NO })}
        ${text(272, 55, 'data', { anchor: 'start' })}${arrow(266, 50, 218, 50, { head: 7 })}
        ${text(272, 85, 'guard', { anchor: 'start' })}${arrow(266, 80, 188, 80, { head: 7 })}
        ${text(140, 222, 'two alarms point at one culprit', { size: 14, fill: HI })}
        ${qubie(395, 172, 1, 'happy')}
        <rect x="432" y="158" width="30" height="40" rx="3" /><path d="M439 172 h16 M439 182 h16" stroke="${DIM}" />
        ${bubble(392, 60, ['Two alarms.', 'I know who.'], 400, 124)}
      `);
    }
  },
  'p11-l09': {
    alt: 'Two boats either side of a line marked threshold. In the left boat a slow leak is easily bailed out by a happy Qubie with a bucket. The right boat has many leaks and a dizzy Qubie is sinking.',
    caption: 'Bail faster than it leaks and more crew helps. Otherwise it only adds holes.',
    svg: () => frame(`
      ${text(240, 30, 'threshold', { fill: HI })}<path d="M240 40 V206" stroke="${HI}" stroke-dasharray="5 8" />
      ${text(110, 30, 'below it')}${text(360, 30, 'above it')}
      <path d="M40 150 H180 L160 190 H60 Z" /><path d="${wave(20, 180, 26, 5, 1)}" /><path d="${wave(176, 180, 52, 5, 2)}" />
      ${qubie(100, 120, 0.8, 'happy')}
      <path d="M142 112 L162 108 L158 128 L148 130 Z" stroke="${HI}" /><path d="M166 106 Q190 80 204 122" stroke="${HI}" stroke-dasharray="4 6" /><path d="M206 132 v6 M198 136 v6" stroke="${HI}" />
      <path d="M84 184 l6 -8 l6 8" stroke="${NO}" />
      ${text(118, 232, 'slow leak: bailing wins', { size: 14 })}
      <path d="M290 170 H430 L410 210 H310 Z" /><path d="${wave(256, 184, 26, 5, 1)}" /><path d="${wave(428, 184, 26, 5, 1)}" />
      <path d="${wave(304, 190, 112, 4, 4)}" stroke="${NO}" />
      <path d="M322 208 q-4 -22 -12 -8 M356 208 q0 -26 -10 -10 M392 208 q6 -22 14 -8" stroke="${NO}" />
      ${qubie(360, 142, 0.8, 'dizzy')}
      ${text(360, 234, 'fast leak: no chance', { size: 14, fill: NO })}
    `)
  },
  'p11-l10': {
    alt: 'Qubie juggles an arc of balls. One ball has dropped. Eight small spectators watch from the side and one shouts "Dropped one!"',
    caption: 'Nine balls, eight spotters. Drop one, hear a shout, pick it up, carry on.',
    svg: () => {
      let balls = '';
      for (let i = 0; i < 8; i++) {
        const a = ((195 + i * (150 / 7)) * Math.PI) / 180;
        balls += `<circle cx="${(150 + 95 * Math.cos(a)).toFixed(1)}" cy="${(175 + 95 * Math.sin(a)).toFixed(1)}" r="8" stroke="${HI}" />`;
      }
      let crowd = '';
      for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
        const x = 322 + i * 36 + j * 8; const y = 150 + j * 42;
        crowd += `<circle cx="${x}" cy="${y}" r="13" /><circle cx="${x - 6}" cy="${y - 2}" r="2" fill="${INK}" stroke="none" /><circle cx="${x + 2}" cy="${y - 2}" r="2" fill="${INK}" stroke="none" />`;
      }
      return frame(`
        ${text(150, 46, 'nine balls', { fill: HI })}
        ${balls}
        ${qubie(150, 185, 1, 'wow')}
        <circle cx="262" cy="210" r="8" stroke="${NO}" /><path d="M256 182 v12 M267 180 v12" stroke="${NO}" stroke-dasharray="3 5" />
        ${crowd}
        ${bubble(380, 72, ['Dropped one!'], 334, 132, { stroke: HI })}
        ${text(380, 232, 'eight spotters')}
      `);
    }
  },
  'p11-l11': {
    alt: 'Three life rafts of growing size float on the water. The small one fixes one leak, the middle one two, the big one three. Qubie rides the biggest raft.',
    caption: 'Build a bigger raft and it fails less than half as often. The plan works.',
    svg: () => frame(`
      ${raft(36, 146, 52, 2)}<path d="M62 146 V112" /><path d="M62 112 l14 6 l-14 6" />
      ${raft(120, 146, 92, 3)}<path d="M166 146 V104" /><path d="M166 104 l16 7 l-16 7" />
      ${raft(250, 146, 150, 5)}
      ${qubie(310, 116, 0.8, 'happy')}
      <path d="${wave(20, 174, 440, 5, 11)}" stroke="${DIM}" />
      ${text(62, 202, 'fixes 1 leak', { size: 14 })}${text(166, 202, 'fixes 2', { size: 14 })}${text(325, 202, 'fixes 3', { size: 14 })}
      ${text(240, 232, 'each size up: failures more than halve', { size: 14, fill: HI })}
      ${bubble(396, 62, ['Bigger really', 'is better.'], 340, 98)}
    `)
  },
  'p11-l12': {
    alt: 'Qubie lifts a barbell in the practice gym. A board on the wall lists three ticked ideas: spread, don\'t copy; check, don\'t peek; fix what flipped.',
    caption: 'Gym time: spread it out, check without peeking, fix what flipped.',
    svg: () => frame(`
      ${qubie(130, 160, 1.1, 'happy')}
      <path d="M52 92 H208" stroke-width="4" />
      <rect x="38" y="70" width="12" height="44" rx="3" stroke="${HI}" /><rect x="54" y="77" width="9" height="30" rx="3" stroke="${HI}" />
      <rect x="197" y="77" width="9" height="30" rx="3" stroke="${HI}" /><rect x="210" y="70" width="12" height="44" rx="3" stroke="${HI}" />
      <path d="M92 130 l-8 -8 M88 142 h-10 M172 136 l8 -6" stroke="${DIM}" />
      ${text(130, 232, 'no calculator needed', { fill: DIM })}
      <rect x="262" y="30" width="198" height="170" rx="6" />
      ${text(361, 60, 'Phase 11 gym', { fill: HI })}<path d="M282 72 H440" stroke="${DIM}" />
      ${tick(284, 100, 0.8)}${text(302, 105, "spread, don't copy", { size: 14, anchor: 'start' })}
      ${tick(284, 135, 0.8)}${text(302, 140, "check, don't peek", { size: 14, anchor: 'start' })}
      ${tick(284, 170, 0.8)}${text(302, 175, 'fix what flipped', { size: 14, anchor: 'start' })}
    `)
  }
};
