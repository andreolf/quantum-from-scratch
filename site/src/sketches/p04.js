// Phase 4: Single-qubit gates
import { INK, HI, NO, DIM, text, lines, qubie, wave, arrow, bubble, thought, box, tick, cross, sparkle, frame } from './kit.js';

// A globe: outline plus a dashed equator.
const globe = (cx, cy, r, stroke = INK) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${stroke}" /><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${(r * 0.27).toFixed(1)}" stroke="${DIM}" stroke-dasharray="5 6" />`;

const dot = (x, y, fill = INK, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none" />`;

// A pie with a highlighted slice of `deg` degrees, starting at twelve o'clock.
const pie = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  const ex = (cx + r * Math.sin(a)).toFixed(1); const ey = (cy - r * Math.cos(a)).toFixed(1);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" /><path d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 0 1 ${ex} ${ey} Z" stroke="${HI}" stroke-width="3.4" />`;
};

// A round knob with a pointer at `deg` degrees from twelve o'clock.
const knob = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" /><path d="M${cx} ${cy} L${(cx + (r - 5) * Math.sin(a)).toFixed(1)} ${(cy - (r - 5) * Math.cos(a)).toFixed(1)}" stroke="${HI}" stroke-width="3.4" />`;
};

// A little flag on a pole, foot at (x, y).
const flag = (x, y, stroke = INK) =>
  `<path d="M${x} ${y} V${y - 34}" stroke="${stroke}" /><path d="M${x} ${y - 34} L${x + 18} ${y - 27} L${x} ${y - 20} Z" stroke="${stroke}" />`;

export default {
  'p04-l01': {
    alt: 'An arrow inside a dashed circle is turned to a new direction and keeps its length. A longer arrow poking out of the circle is crossed out. Qubie says turning is fine, stretching is not.',
    caption: 'A gate turns the arrow. It never stretches it, and it can turn it back.',
    svg: () => frame(`
      ${text(130, 34, 'turn it, turn it back')}
      <circle cx="130" cy="132" r="80" stroke="${DIM}" stroke-dasharray="4 7" />
      ${arrow(130, 132, 207, 111, { stroke: DIM, width: 3 })}
      ${arrow(130, 132, 116, 54, { stroke: HI, width: 3.5, head: 11 })}
      <path d="M176 114 A48 48 0 0 0 127 84" /><path d="M138 80 L127 84 L134 94" /><path d="M167 108 L176 114 L180 103" />
      ${arrow(130, 132, 236, 206, { stroke: NO, width: 3 })}
      ${cross(254, 198, 0.8)}
      ${text(300, 234, 'no stretching', { fill: NO })}
      ${qubie(392, 160, 1, 'smug')}
      ${bubble(386, 52, ['Turn me? Fine.', 'Stretch me? No.'], 400, 112)}
    `)
  },
  'p04-l02': {
    alt: 'Qubie stands upright as a plain 0, passes through a box marked X, and comes out standing on its head as a plain 1, saying nobody looked.',
    caption: 'X turns 0 into 1 and 1 into 0, without ever peeking.',
    svg: () => frame(`
      ${qubie(80, 138, 1, 'happy')}
      ${text(80, 208, 'a plain 0')}
      ${arrow(128, 138, 176, 138)}
      ${box(184, 110, 56, 56, 'X', { stroke: HI, size: 24 })}
      ${arrow(248, 138, 296, 138)}
      <g transform="rotate(180 345 138)">${qubie(345, 138, 1, 'wow')}</g>
      ${text(345, 216, 'a plain 1')}
      ${bubble(392, 48, ['Flipped. And', 'nobody looked.'], 366, 96)}
    `)
  },
  'p04-l03': {
    alt: 'Qubie holds a plus sign and looks into a mirror marked Z. The reflection looks the same but holds a minus sign.',
    caption: 'Z flips a sign. The odds look the same, yet the state is different.',
    svg: () => frame(`
      ${box(46, 92, 36, 32, '+', { size: 20 })}<path d="M64 124 V160 M64 152 L110 148" />
      ${qubie(136, 142, 1, 'curious')}
      ${text(120, 212, 'same 50/50 odds,')}${text(120, 232, 'opposite sign')}
      <rect x="246" y="52" width="150" height="176" rx="70" />
      ${box(301, 16, 40, 32, 'Z', { stroke: HI, size: 20 })}
      ${qubie(306, 142, 1, 'smug')}
      ${box(350, 92, 34, 32, '−', { stroke: NO, size: 20 })}<path d="M367 124 V160 M367 152 L332 148" stroke="${NO}" />
      <path d="M418 80 L436 62 M424 104 L446 82" stroke="${DIM}" />
    `)
  },
  'p04-l04': {
    alt: 'A globe with three lines through its centre, labelled x, y and z. The x and z lines are marked as taken and the y line is highlighted. Qubie says: the one that is left.',
    caption: 'X turns around x, Z around z. Y gets the direction that\'s left.',
    svg: () => frame(`
      ${globe(160, 128, 76)}
      <path d="M160 28 V228" stroke="${DIM}" /><path d="M222 84 L92 176" stroke="${DIM}" />
      <path d="M56 128 H270" stroke="${HI}" stroke-width="3" />
      <path d="M262 106 A9 22 0 1 1 256 149" stroke="${HI}" /><path d="M266 142 L256 149 L255 137" stroke="${HI}" />
      ${text(174, 34, 'z: taken', { anchor: 'start', fill: DIM })}
      ${text(20, 204, 'x: taken', { anchor: 'start', fill: DIM })}
      ${text(290, 134, 'y', { fill: HI, size: 20 })}
      ${qubie(400, 172, 1, 'happy')}
      ${bubble(394, 62, ['The one', 'that\'s left.'], 408, 124)}
    `)
  },
  'p04-l05': {
    alt: 'A plain 0 goes through an H box and becomes a fifty-fifty mix, then through a second H box and comes out as 0 again. Below, a coin is crossed out: a coin cannot un-flip.',
    caption: 'One H makes a 50/50 mix. A second H undoes it. Try that with a coin.',
    svg: () => frame(`
      ${text(30, 78, '0', { size: 20 })}
      <path d="M46 72 H84 M130 72 H170 M282 72 H318 M364 72 H392" />
      ${box(84, 50, 46, 44, 'H', { size: 20 })}
      <ellipse cx="226" cy="72" rx="56" ry="26" stroke="${HI}" stroke-dasharray="5 6" />${text(226, 78, '50/50 mix', { fill: HI })}
      ${box(318, 50, 46, 44, 'H', { size: 20 })}
      ${text(430, 78, '0 again', { fill: HI, size: 17 })}
      ${qubie(96, 180, 0.95, 'smug')}
      <circle cx="238" cy="178" r="26" />${text(238, 185, '?', { size: 20 })}
      ${cross(238, 178, 2.6)}
      ${text(372, 174, 'a coin can\'t')}${text(372, 194, 'un-flip')}
    `)
  },
  'p04-l06': {
    alt: 'Three pies with a highlighted slice: Z is a half, S is a quarter, T is an eighth. Qubie says two T make an S and two S make a Z.',
    caption: 'Z is a half turn, S a quarter, T an eighth. Same pie, smaller slices.',
    svg: () => frame(`
      ${text(58, 52, 'Z', { size: 20 })}${text(164, 52, 'S', { size: 20 })}${text(270, 52, 'T', { size: 20 })}
      ${pie(58, 106, 38, 180)}${pie(164, 106, 38, 90)}${pie(270, 106, 38, 45)}
      ${text(58, 172, 'half turn')}${text(164, 172, 'quarter turn')}${text(272, 172, 'eighth turn')}
      ${qubie(398, 180, 1, 'happy')}
      ${bubble(392, 76, ['Two T make an S.', 'Two S make a Z.'], 406, 132)}
    `)
  },
  'p04-l07': {
    alt: 'A dial with tick marks from zero to half turn, turned up a little. Beside it a globe where the point has slid a little way from the North Pole. Qubie asks for a touch more 1.',
    caption: 'A rotation gate has a dial. Turn it a little, the qubit moves a little.',
    svg: () => {
      const ticks = [-135, -90, -45, 0, 45, 90, 135].map((d) => {
        const a = (d * Math.PI) / 180; const s = Math.sin(a); const c = Math.cos(a);
        return `M${(105 + 62 * s).toFixed(1)} ${(128 - 62 * c).toFixed(1)} L${(105 + 72 * s).toFixed(1)} ${(128 - 72 * c).toFixed(1)}`;
      }).join(' ');
      return frame(`
        <path d="${ticks}" />
        <circle cx="105" cy="128" r="52" />${arrow(105, 128, 62, 112, { stroke: HI, width: 3.5 })}
        ${text(40, 214, 'zero')}${text(176, 214, 'half turn')}
        ${arrow(194, 128, 228, 128, { stroke: DIM })}
        ${globe(296, 132, 58)}
        ${dot(296, 74, DIM)}${dot(296, 190, DIM)}
        ${text(280, 62, '0', { size: 17 })}${text(296, 220, '1', { size: 17 })}
        <path d="M304 64 A68 68 0 0 1 336 77" stroke="${HI}" /><path d="M326 68 L336 77 L323 79" stroke="${HI}" />
        ${dot(329, 84, HI, 5.5)}
        ${qubie(420, 172, 0.85, 'curious')}
        ${bubble(412, 70, ['A touch', 'more 1.'], 426, 130)}
      `);
    }
  },
  'p04-l08': {
    alt: 'A classroom globe on a stand with a spin arrow over it. Next to it an open toolbox with gates X, H and T sticking out. Qubie says every gate is a turn.',
    caption: 'Every gate is a turn of the globe. Pick a line, pick how far.',
    svg: () => frame(`
      ${globe(140, 106, 68)}
      <path d="M112 26 Q140 12 168 26" stroke="${HI}" /><path d="M158 16 L168 26 L155 29" stroke="${HI}" />
      <path d="M140 174 V216 M96 216 H184" /><path d="M82 142 Q140 214 198 142" />
      ${box(272, 128, 32, 32, 'X', { stroke: HI })}${box(314, 118, 32, 32, 'H', { stroke: HI })}${box(356, 128, 32, 32, 'T', { stroke: HI })}
      <path d="M260 166 H400 V220 H260 Z" /><path d="M306 166 V158 M354 166 V158" stroke="${DIM}" />
      ${text(330, 199, 'turns')}
      ${qubie(436, 190, 0.8, 'happy')}
      ${bubble(396, 58, ['Every gate', 'is a turn.'], 440, 150)}
    `)
  },
  'p04-l09': {
    alt: 'From one starting point, turning then walking ends at one flag, while walking then turning ends at a different flag. Qubie holds a map and looks dizzy.',
    caption: 'Same gates, different order, different place. Order matters.',
    svg: () => frame(`
      <circle cx="170" cy="196" r="6" fill="${INK}" />${text(196, 222, 'start')}
      <path d="M160 196 H52" stroke="${HI}" stroke-width="3" />${flag(46, 196, HI)}
      ${text(104, 228, 'turn, then walk', { fill: HI })}
      <path d="M170 186 V82" stroke-dasharray="6 7" />${flag(170, 76)}
      ${text(188, 132, 'walk, then turn', { anchor: 'start' })}
      ${qubie(398, 172, 1, 'dizzy')}
      <path d="M338 160 L352 154 L366 160 L366 190 L352 184 L338 190 Z" /><path d="M352 154 V184 M366 176 L374 178" />
      ${bubble(388, 58, ['Same steps.', 'Different place.'], 404, 124)}
    `)
  },
  'p04-l10': {
    alt: 'Two routes to the same flag. The long way goes through three gate boxes, H, Z and H. The shortcut goes through a single box, X. Qubie waits at the flag.',
    caption: 'H, then Z, then H does exactly what one X does. Take the shortcut.',
    svg: () => frame(`
      <circle cx="38" cy="140" r="6" fill="${INK}" />
      ${text(220, 28, 'the long way', { fill: DIM })}
      <path d="M42 130 Q60 62 116 60 M158 60 H200 M242 60 H284 M326 60 Q374 62 388 128" stroke-dasharray="6 7" />
      ${box(116, 40, 42, 40, 'H', { size: 18 })}${box(200, 40, 42, 40, 'Z', { size: 18 })}${box(284, 40, 42, 40, 'H', { size: 18 })}
      <path d="M46 148 Q110 186 198 186 M242 186 Q330 186 386 150" stroke="${HI}" stroke-width="3" />
      ${box(198, 166, 44, 40, 'X', { stroke: HI, size: 18 })}
      ${text(220, 232, 'the shortcut', { fill: HI })}
      ${flag(392, 146, HI)}
      ${qubie(436, 178, 0.8, 'smug')}
    `)
  },
  'p04-l11': {
    alt: 'A control panel with three knobs labelled z, y and z, wired to a small globe. Qubie says: just three.',
    caption: 'Three dials, turned z, then y, then z, can build any single-qubit gate.',
    svg: () => frame(`
      ${text(160, 46, 'any gate you like')}
      <rect x="34" y="66" width="252" height="130" rx="10" />
      ${knob(92, 118, 28, -50)}${knob(160, 118, 28, 30)}${knob(228, 118, 28, 110)}
      ${text(92, 180, 'z', { size: 18 })}${text(160, 180, 'y', { size: 18 })}${text(228, 180, 'z', { size: 18 })}
      ${arrow(290, 132, 318, 132, { stroke: DIM })}
      ${globe(356, 132, 32)}${arrow(356, 132, 374, 112, { stroke: HI, head: 7 })}
      ${qubie(432, 190, 0.8, 'happy')}
      ${bubble(408, 58, ['Just three.'], 436, 150)}
    `)
  },
  'p04-l12': {
    alt: 'Qubie juggles four gate boxes marked X, H, Z and T, beside a signpost that says practice set.',
    caption: 'No new gates today. Just juggling the ones you know.',
    svg: () => frame(`
      ${box(30, 136, 106, 34, 'practice set', { size: 14 })}<path d="M83 170 V224" />
      <g transform="rotate(-14 165 97)">${box(148, 80, 34, 34, 'X', { stroke: HI })}</g>
      <g transform="rotate(8 212 43)">${box(195, 26, 34, 34, 'H', { stroke: HI })}</g>
      <g transform="rotate(-8 288 43)">${box(271, 26, 34, 34, 'Z', { stroke: HI })}</g>
      <g transform="rotate(14 335 97)">${box(318, 80, 34, 34, 'T', { stroke: HI })}</g>
      <path d="M176 68 Q184 52 192 50 M236 32 H262 M308 50 Q318 54 324 68" stroke="${DIM}" stroke-dasharray="3 6" />
      ${qubie(250, 176, 1.1, 'happy')}
      <path d="M222 168 L190 132 M278 168 L312 132" />
      ${text(408, 186, 'drop one,')}${text(408, 206, 'pick it up')}
    `)
  }
};
