// Phase 5: Many qubits and circuits
import { INK, HI, NO, DIM, text, qubie, arrow, bubble, box, tick, sparkle, wave, frame } from './kit.js';

// A measurement meter: a box with a dial and a needle.
const meter = (x, y) => `<rect x="${x}" y="${y - 16}" width="38" height="32" rx="5" /><path d="M${x + 8} ${y + 8} Q${x + 19} ${y - 12} ${x + 30} ${y + 8}" /><path d="M${x + 19} ${y + 9} L${x + 27} ${y - 7}" stroke="${HI}" />`;

// A CNOT drawn on two wires: a dot on top, a circled plus below.
const cnot = (x, y1, y2, r = 12) => `<circle cx="${x}" cy="${y1}" r="5" fill="${HI}" stroke="${HI}" /><path d="M${x} ${y1} V${y2 + r}" stroke="${HI}" /><circle cx="${x}" cy="${y2}" r="${r}" stroke="${HI}" />`;

// A wall switch, lever up (on) or down (off).
const sw = (x, y, on) => `<rect x="${x - 15}" y="${y - 26}" width="30" height="52" rx="6" stroke="${on ? HI : INK}" /><path d="M${x} ${y} V${on ? y - 15 : y + 15}" stroke="${on ? HI : INK}" stroke-width="5" />`;

// A light bulb, lit or not.
const bulb = (x, y, lit) => {
  const c = lit ? HI : INK;
  const rays = lit ? [0, 45, 90, 135, 180, 225, 315].map(a => {
    const r = (a - 180) * Math.PI / 180;
    return `M${(x + 27 * Math.cos(r)).toFixed(1)} ${(y + 27 * Math.sin(r)).toFixed(1)} L${(x + 37 * Math.cos(r)).toFixed(1)} ${(y + 37 * Math.sin(r)).toFixed(1)}`;
  }).filter((_, i) => i !== 6).join(' ') : '';
  return `<circle cx="${x}" cy="${y}" r="19" stroke="${c}" /><rect x="${x - 8}" y="${y + 19}" width="16" height="12" stroke="${c}" />${rays ? `<path d="${rays}" stroke="${HI}" />` : ''}`;
};

export default {
  'p05-l01': {
    alt: 'Qubie juggles two coins. Beside it are four boxes labelled 00, 01, 10 and 11, each with a bar above it.',
    caption: 'Two qubits, four possible endings, four numbers to keep track of.',
    svg: () => {
      const labels = ['00', '01', '10', '11'];
      const cells = labels.map((l, i) => {
        const x = 165 + i * 75;
        return `<rect x="${x + 18}" y="92" width="24" height="48" stroke="${HI}" />${box(x, 150, 60, 40, l, { size: 18 })}`;
      }).join('');
      return frame(`
        ${qubie(72, 170, 1, 'happy')}
        <circle cx="38" cy="92" r="13" /><circle cx="104" cy="68" r="13" />
        <path d="M30 122 Q26 112 30 108 M112 100 Q118 92 114 86" stroke-dasharray="3 6" />
        ${text(315, 42, 'four outcomes, four numbers', { fill: HI })}
        <path d="M165 60 Q165 72 180 72 H300 Q315 72 315 82 Q315 72 330 72 H435 Q450 72 450 60" stroke="${DIM}" stroke-width="1.8" />
        ${cells}
        ${text(315, 222, 'you only ever see one', { fill: DIM })}
      `);
    }
  },
  'p05-l02': {
    alt: 'A two-wire circuit read like a comic strip: first an H box, then a dot joined to a circle on the other wire, then two meters. An arrow shows time running left to right.',
    caption: 'A circuit reads like a comic strip: left to right, one step at a time.',
    svg: () => frame(`
      ${qubie(45, 128, 0.8, 'curious')}
      ${text(92, 101, '0', { size: 17 })}${text(92, 161, '0', { size: 17 })}
      <path d="M106 95 H152 M186 95 H392 M106 155 H253 M277 155 H392" />
      ${box(152, 78, 34, 34, 'H', { size: 17 })}
      ${cnot(265, 95, 155)}
      ${meter(392, 95)}${meter(392, 155)}
      ${text(169, 52, '1. mix')}${text(265, 52, '2. link')}${text(411, 52, '3. read')}
      ${arrow(120, 204, 425, 204, { stroke: DIM })}
      ${text(272, 228, 'time goes this way', { fill: DIM })}
    `)
  },
  'p05-l03': {
    alt: 'Left: a master switch that is off, and a light that stays as it was. Right: the master switch is on and the light has flipped on. Qubie stands between them.',
    caption: 'The control is the master switch. The target only flips when it is on.',
    svg: () => frame(`
      ${text(100, 38, 'master off')}
      ${sw(58, 112, false)}${bulb(142, 106, false)}
      <path d="M80 112 H116" stroke="${DIM}" stroke-dasharray="4 6" />
      ${text(58, 164, 'control', { size: 13, fill: DIM })}${text(142, 164, 'target', { size: 13, fill: DIM })}
      ${text(100, 208, 'light stays put')}
      ${text(383, 38, 'master on', { fill: HI })}
      ${sw(340, 112, true)}${bulb(424, 106, true)}
      <path d="M362 112 H380" stroke="${HI}" stroke-dasharray="4 6" />
      ${text(383, 208, 'light flips', { fill: HI })}
      ${qubie(240, 138, 1, 'smug')}
    `)
  },
  'p05-l04': {
    alt: 'Four cards labelled 00, 01, 10 and 11. A rubber stamp comes down on the 11 card only, leaving a minus mark. Qubie looks on.',
    caption: 'CZ stamps a minus sign on one case only: both qubits one.',
    svg: () => frame(`
      ${[['00', 28], ['01', 118], ['10', 208]].map(([l, x]) => `<rect x="${x}" y="80" width="70" height="88" rx="6" stroke="${DIM}" />${text(x + 35, 132, l, { size: 22, fill: DIM })}`).join('')}
      <rect x="300" y="80" width="70" height="88" rx="6" stroke="${HI}" />${text(335, 108, '11', { size: 20, fill: HI })}
      <circle cx="335" cy="138" r="16" stroke="${NO}" /><path d="M326 138 H344" stroke="${NO}" stroke-width="3.5" />
      <circle cx="335" cy="26" r="10" /><path d="M329 34 L322 52 M341 34 L348 52" /><rect x="309" y="52" width="52" height="11" rx="3" />
      <path d="M335 66 V74 M296 44 L288 36 M374 44 L382 36 M292 58 H282 M378 58 H388" stroke="${DIM}" />
      ${text(133, 200, 'left alone', { fill: DIM })}
      ${text(335, 200, 'minus sign', { fill: HI })}
      ${qubie(425, 135, 1, 'curious')}
    `)
  },
  'p05-l05': {
    alt: 'Two Qubies trade hats: a top hat flies one way and a party hat flies the other. A note says each trade costs three CNOTs.',
    caption: 'SWAP: two qubits trade hats. Trade twice and nothing happened.',
    svg: () => frame(`
      ${qubie(72, 165, 1, 'happy')}${qubie(408, 165, 1, 'unsure')}
      <path d="M162 92 H212" stroke="${HI}" /><rect x="173" y="58" width="28" height="34" stroke="${HI}" /><path d="M173 82 H201" stroke="${HI}" />
      ${arrow(226, 76, 268, 76, { stroke: HI })}
      <path d="M110 96 Q130 70 150 76" stroke="${DIM}" stroke-dasharray="3 6" />
      <path d="M278 160 H318 L298 118 Z" /><circle cx="298" cy="112" r="5" /><path d="M287 142 L308 138 M283 152 L313 147" stroke-width="1.8" />
      ${arrow(264, 142, 222, 142)}
      <path d="M370 122 Q350 132 330 138" stroke="${DIM}" stroke-dasharray="3 6" />
      ${text(240, 36, 'trade!', { fill: HI, size: 18 })}
      ${text(240, 218, 'each trade costs three CNOTs', { fill: DIM })}
    `)
  },
  'p05-l06': {
    alt: 'A round vault door with two keyholes. One has a key in it, the other is empty. Qubie admits the other key is at home.',
    caption: 'Toffoli is a vault with two keys. One key alone opens nothing.',
    svg: () => frame(`
      <circle cx="352" cy="112" r="80" /><circle cx="352" cy="112" r="66" stroke="${DIM}" />
      <circle cx="372" cy="112" r="20" /><path d="M372 80 V144 M340 112 H404 M350 90 L394 134 M394 90 L350 134" stroke-width="1.8" />
      <circle cx="312" cy="84" r="5" stroke="${HI}" /><path d="M312 89 V97" stroke="${HI}" />
      <path d="M306 84 H262 M276 84 V92 M268 84 V90" stroke="${HI}" /><circle cx="254" cy="84" r="8" stroke="${HI}" />
      ${tick(240, 58, 0.8)}
      <circle cx="312" cy="138" r="5" /><path d="M312 143 V151" />
      <circle cx="312" cy="142" r="15" stroke="${NO}" stroke-dasharray="4 5" />
      ${text(352, 224, 'two keys or no entry')}
      ${qubie(105, 172, 1, 'unsure')}
      ${bubble(105, 62, ['the other key?', '...at home.'], 108, 122)}
    `)
  },
  'p05-l07': {
    alt: 'Two envelopes joined by a wavy link. One has been opened and shows a card with 0. The other is still sealed, but must hold 0 too. Qubie is amazed.',
    caption: 'Open one of a linked pair and the other is settled too.',
    svg: () => frame(`
      <rect x="82" y="50" width="46" height="62" stroke="${HI}" />${text(105, 90, '0', { size: 24, fill: HI })}
      <rect x="50" y="112" width="110" height="68" /><path d="M50 112 L105 148 L160 112" />
      ${text(105, 206, 'opened')}
      <rect x="320" y="112" width="110" height="68" /><path d="M320 112 L375 152 L430 112" />
      ${text(375, 92, 'must be 0 too', { fill: HI })}
      ${text(375, 206, 'still sealed')}
      <path d="${wave(166, 136, 148, 7, 5)}" stroke="${HI}" />
      ${text(240, 112, 'linked', { fill: DIM })}
      ${qubie(240, 198, 0.8, 'wow')}
    `)
  },
  'p05-l08': {
    alt: 'Three tools hang on a rail: gate boxes labelled H, T and CNOT, with T marked as the magic one. Qubie stands by a finished chair.',
    caption: 'Three gates in the toolbox are enough to build any circuit.',
    svg: () => frame(`
      <path d="M28 40 H228" stroke-width="3.5" />
      <path d="M67 40 V62 M127 40 V56 M195 40 V62" />
      ${box(45, 62, 44, 44, 'H', { size: 18 })}
      ${box(105, 56, 44, 44, 'T', { size: 18, stroke: HI })}
      ${box(163, 62, 64, 44, 'CNOT', { size: 15 })}
      ${sparkle(96, 118, 0.7)}${sparkle(158, 122, 0.6)}
      ${text(127, 146, 'the magic one', { fill: HI })}
      ${text(127, 200, 'the whole toolkit', { fill: DIM })}
      ${qubie(300, 172, 1, 'smug')}
      ${bubble(308, 62, ['three tools.', 'any furniture.'], 304, 122)}
      <path d="M384 170 H438 M390 170 V214 M432 170 V214 M436 170 L442 104 M426 170 L430 104 M430 104 H442 M429 126 H440 M428 148 H438" />
      ${text(412, 234, 'any circuit', { fill: HI })}
    `)
  },
  'p05-l09': {
    alt: 'A circuit with three wires and four columns of gates. Brackets mark the width as three lanes and the depth as four layers. The last layer is drawn in a shaky colour and Qubie at the end is dizzy.',
    caption: 'Width counts the lanes. Depth counts the layers, and every layer adds noise.',
    svg: () => {
      const cols = [130, 190, 250, 310]; const rows = [58, 100, 142];
      const has = [[1, 1, 1, 1], [1, 0, 1, 0], [0, 1, 1, 1]];
      const gates = rows.map((y, r) => cols.map((x, c) => has[r][c] ? `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" rx="4" stroke="${c === 3 ? NO : c === 2 ? DIM : INK}"${c === 3 ? ' stroke-dasharray="5 4"' : ''} />` : '').join('')).join('');
      const wires = rows.map((y, r) => {
        let d = `M100 ${y}`; let x0 = 100;
        cols.forEach((x, c) => { if (has[r][c]) { d += ` H${x - 13} M${x + 13} ${y}`; } });
        return `<path d="${d} H352" stroke-width="1.8" />`;
      }).join('');
      return frame(`
        ${wires}${gates}
        <path d="M90 48 H82 V152 H90" stroke="${DIM}" />
        ${text(46, 96, 'width')}${text(46, 116, '3 lanes', { size: 13, fill: DIM })}
        <path d="M117 170 V178 H323 V170" stroke="${DIM}" />
        ${text(220, 202, 'depth: 4 layers')}
        ${qubie(418, 100, 1, 'dizzy')}
        ${text(412, 176, 'each layer', { fill: NO })}${text(412, 196, 'adds noise', { fill: NO })}
      `);
    }
  },
  'p05-l10': {
    alt: 'Stacks of paper for one, two, ten and fifty qubits. Each is taller than the last and the fifty-qubit stack runs off the top of the picture. Qubie, pencil in hand, asks if it must write them all down.',
    caption: 'Every extra qubit doubles the paperwork. Fifty is already too many.',
    svg: () => {
      const stack = (x, h, c = INK) => {
        let s = `<rect x="${x - 18}" y="${190 - h}" width="36" height="${h}" stroke="${c}" />`;
        for (let y = 184; y > 190 - h; y -= 6) s += `<path d="M${x - 18} ${y} H${x + 18}" stroke="${c}" stroke-width="1.2" />`;
        return s;
      };
      let tall = `<path d="M402 190 V44 M438 190 V44 M402 190 H438" stroke="${HI}" />`;
      for (let y = 182; y > 46; y -= 8) tall += `<path d="M402 ${y} H438" stroke="${HI}" stroke-width="1.2" />`;
      return frame(`
        ${qubie(66, 160, 1, 'dizzy')}
        <path d="M96 168 L116 138" stroke-width="4" /><path d="M116 138 L119 131" stroke="${HI}" stroke-width="4" />
        ${bubble(84, 52, ['write them', 'ALL down?'], 72, 112)}
        ${stack(175, 6)}${stack(235, 12)}${stack(300, 54)}${tall}
        ${arrow(420, 40, 420, 18, { stroke: HI })}
        ${text(175, 174, '2')}${text(235, 168, '4')}${text(300, 126, '1,024')}
        ${text(388, 78, 'a million billion', { fill: HI, anchor: 'end' })}
        ${text(175, 212, '1')}${text(235, 212, '2')}${text(300, 212, '10')}${text(420, 212, '50', { fill: HI })}
        ${text(300, 234, 'qubits', { fill: DIM })}
      `);
    }
  },
  'p05-l11': {
    alt: 'A small circuit with an H gate and a CNOT, a Run button, and a bar chart where only 00 and 11 have tall bars. Qubie says nothing here can break.',
    caption: 'Place gates, press Run, see what comes out. Nothing here can break.',
    svg: () => frame(`
      <path d="M28 52 H46 M80 52 H180 M28 96 H108 M132 96 H180" />
      ${box(46, 35, 34, 34, 'H', { size: 17 })}
      ${cnot(120, 52, 96)}
      ${arrow(186, 74, 204, 74, { stroke: DIM })}
      <rect x="210" y="52" width="72" height="44" rx="14" stroke="${HI}" />${text(246, 81, 'Run', { size: 19, fill: HI })}
      ${arrow(288, 74, 306, 74, { stroke: DIM })}
      <path d="M314 40 V190 H462" />
      <rect x="324" y="96" width="26" height="94" stroke="${HI}" /><rect x="426" y="96" width="26" height="94" stroke="${HI}" />
      <path d="M358 190 H384 M392 190 H418" stroke="${NO}" stroke-width="3.5" />
      ${text(337, 210, '00', { size: 14, fill: HI })}${text(371, 210, '01', { size: 14, fill: DIM })}${text(405, 210, '10', { size: 14, fill: DIM })}${text(439, 210, '11', { size: 14, fill: HI })}
      ${text(388, 76, 'half and half', { fill: HI })}
      ${qubie(64, 180, 0.9, 'happy')}
      ${text(190, 172, 'go on, poke it.', { fill: HI })}${text(190, 194, 'nothing can break')}
    `)
  },
  'p05-l12': {
    alt: 'Qubie lifts a barbell whose weights are gate boxes labelled H and CNOT. A clipboard beside it lists Bell state, SWAP and depth as done, with one hundred qubits still to go.',
    caption: 'Practice time: a few reps with everything from this phase.',
    svg: () => frame(`
      ${qubie(150, 170, 1.1, 'happy')}
      <path d="M78 92 H222" stroke-width="4" />
      ${box(34, 68, 46, 48, 'H', { size: 18, stroke: HI })}
      ${box(220, 68, 62, 48, 'CNOT', { size: 15, stroke: HI })}
      <path d="M124 158 L112 96 M176 158 L190 96" />
      <path d="M100 150 q-5 8 0 12 q5 -4 0 -12 M204 142 q-5 8 0 12 q5 -4 0 -12" stroke="${DIM}" stroke-width="1.8" />
      ${text(155, 40, 'one more rep', { fill: HI })}
      <rect x="318" y="44" width="138" height="178" rx="8" /><rect x="362" y="34" width="50" height="18" rx="5" />
      ${tick(340, 88, 0.8)}${text(358, 93, 'Bell state', { anchor: 'start' })}
      ${tick(340, 124, 0.8)}${text(358, 129, 'SWAP', { anchor: 'start' })}
      ${tick(340, 160, 0.8)}${text(358, 165, 'depth', { anchor: 'start' })}
      <rect x="332" y="186" width="16" height="16" rx="3" stroke="${DIM}" />${text(358, 200, '100 qubits', { anchor: 'start', fill: DIM })}
    `)
  }
};
