// Phase 1: Complex numbers
import { INK, HI, NO, DIM, text, qubie, arrow, bubble, thought, tick, cross, frame } from './kit.js';

// A small filled dot.
const dot = (x, y, fill = INK, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none" />`;

export default {
  'p01-l01': {
    alt: 'Qubie stands at a signpost. One sign points to skip ahead, the other to step by step. Both roads are fine.',
    caption: 'Take the quiz. Skip ahead or go step by step: both roads are fine.',
    svg: () => frame(`
      <path d="M30 215 H450" />
      <path d="M270 215 V48" stroke-width="3.4" />
      <path d="M276 55 H400 L418 70 L400 85 H276 Z" stroke="${HI}" />${text(342, 75, 'skip ahead', { fill: HI })}
      <path d="M264 105 H150 L132 120 L150 135 H264 Z" />${text(203, 125, 'step by step')}
      <path d="M425 72 Q455 80 448 120" stroke="${HI}" stroke-dasharray="3 8" />
      ${text(360, 150, 'both roads')}${text(360, 172, 'are fine')}
      ${tick(420, 160, 1)}
      ${qubie(85, 179, 1, 'curious')}
      ${thought(92, 52, ['do I already', 'know this?'], 88, 135)}
    `)
  },
  'p01-l02': {
    alt: 'An arrow pointing right makes a quarter turn to point up, then another quarter turn to point left, at minus one. Qubie looks dizzy.',
    caption: 'Times i is a quarter turn. Do it twice and you face the other way.',
    svg: () => frame(`
      <path d="M40 150 H335" stroke="${DIM}" stroke-width="1.8" />
      ${text(190, 192, 'the ordinary line', { fill: DIM })}
      ${arrow(190, 150, 288, 150)}
      ${arrow(190, 150, 190, 54, { stroke: HI, width: 3 })}
      ${arrow(190, 150, 92, 150)}
      ${text(300, 172, '1')}${text(174, 50, 'i', { fill: HI, size: 18 })}${text(80, 174, 'minus 1')}
      <path d="M261 137 A72 72 0 0 0 203 79" stroke="${HI}" stroke-dasharray="4 6" /><path d="M213 74 L203 79 L211 87" stroke="${HI}" />
      <path d="M177 79 A72 72 0 0 0 119 137" stroke="${HI}" stroke-dasharray="4 6" /><path d="M114 126 L119 137 L127 129" stroke="${HI}" />
      ${text(250, 84, 'times i', { fill: HI, anchor: 'start' })}
      ${text(134, 84, 'times i again', { fill: HI, anchor: 'end' })}
      ${qubie(400, 172, 1, 'dizzy')}
      ${bubble(390, 68, ['two turns and', "I'm facing left"], 398, 124)}
    `)
  },
  'p01-l03': {
    alt: 'A treasure map with a path three steps right and two steps up to a point marked with a cross. Qubie stands by with a shovel.',
    caption: 'Every complex number is a spot on the map: so far right, so far up.',
    svg: () => {
      const ticksX = [115, 160, 205, 250].map(x => `<path d="M${x} 196 V204" stroke="${DIM}" />`).join('');
      const ticksY = [155, 110, 65].map(y => `<path d="M66 ${y} H74" stroke="${DIM}" />`).join('');
      return frame(`
        <path d="M40 200 H300 M70 226 V30" stroke="${DIM}" />${ticksX}${ticksY}
        <path d="M70 200 H205 V112" stroke="${HI}" stroke-dasharray="5 7" stroke-width="3" />
        ${cross(205, 110, 1, HI)}
        ${text(138, 224, '3 right', { fill: HI })}${text(216, 162, '2 up', { fill: HI, anchor: 'start' })}
        ${text(52, 160, 'i')}
        ${text(205, 86, '3 plus two lots of i')}
        ${qubie(392, 172, 1, 'happy')}
        <path d="M436 200 L446 128" /><path d="M439 128 H453 L450 108 Q446 100 442 108 Z" />
        ${bubble(392, 62, ['every spot', 'is a number'], 394, 124)}
      `);
    }
  },
  'p01-l04': {
    alt: 'On the left, two arrows walked one after the other reach a new spot. On the right, a short arrow is turned and doubled in length. Qubie looks unsure about the spinning.',
    caption: 'Adding is walking. Multiplying stretches and spins.',
    svg: () => frame(`
      ${text(105, 30, 'adding is walking')}
      ${arrow(40, 205, 100, 165)}${arrow(100, 165, 120, 85)}
      ${arrow(40, 205, 118, 88, { stroke: HI, dash: '5 7' })}
      ${text(64, 110, 'end up', { fill: HI })}${text(64, 130, 'here', { fill: HI })}
      ${text(362, 30, 'multiplying is spinning')}
      ${arrow(375, 205, 430, 185)}
      ${arrow(375, 205, 337, 100, { stroke: HI, width: 3 })}
      <path d="M403 195 A30 30 0 0 0 365 177" stroke="${HI}" stroke-dasharray="3 5" />
      ${text(442, 210, 'start')}
      ${text(418, 118, 'turned', { fill: HI })}${text(418, 138, 'and doubled', { fill: HI })}
      ${qubie(238, 190, 0.9, 'unsure')}
      ${thought(232, 98, ['walking I get.', 'spinning?'], 238, 152)}
    `)
  },
  'p01-l05': {
    alt: 'A point three right and four up sits above a lake, five steps from the middle. Its mirror image sits below the water. Qubie stands on the shore above its own reflection.',
    caption: 'Size is distance from the middle. The conjugate is the reflection.',
    svg: () => frame(`
      <path d="M28 128 H456" />
      <path d="M40 142 h14 M250 146 h16 M300 138 h12 M440 144 h12 M60 180 h14 M270 190 h14 M330 214 h14 M100 210 h12" stroke="${DIM}" stroke-width="1.8" />
      ${dot(120, 128)}
      <path d="M186 44 V212" stroke="${DIM}" stroke-dasharray="3 7" />
      <path d="M120 128 L186 40" stroke="${HI}" stroke-width="3" />${dot(186, 40, HI, 5)}
      <path d="M120 128 L186 216" stroke="${DIM}" stroke-dasharray="6 6" /><circle cx="186" cy="216" r="5" stroke="${DIM}" />
      ${text(146, 78, 'size: 5 steps', { fill: HI, anchor: 'end' })}
      ${text(198, 40, '3 right, 4 up', { anchor: 'start' })}
      ${text(198, 226, 'mirror: 4 down', { fill: DIM, anchor: 'start' })}
      ${qubie(392, 99, 0.8, 'happy')}
      <g transform="translate(392 157) scale(1 -1)" opacity="0.4">${qubie(0, 0, 0.8, 'happy')}</g>
      ${bubble(382, 33, ['my mirror twin'], 384, 64)}
    `)
  },
  'p01-l06': {
    alt: 'Two routes to the same treasure: three steps east then four north, or one straight line of five steps at an angle. Qubie points out both and a compass sits nearby.',
    caption: 'Steps across and up, or one angle and one distance. Same spot.',
    svg: () => frame(`
      <path d="M160 205 H280 V50" stroke-dasharray="5 7" />
      ${arrow(160, 205, 275, 52, { stroke: HI, width: 3 })}
      ${cross(280, 42, 1, HI)}
      <path d="M190 205 A30 30 0 0 0 178 181" stroke="${HI}" />
      ${text(220, 228, '3 east')}${text(290, 135, '4 north', { anchor: 'start' })}
      ${text(204, 96, '5 steps at', { fill: HI, anchor: 'end' })}${text(196, 116, '53 degrees', { fill: HI, anchor: 'end' })}
      <circle cx="415" cy="170" r="34" /><path d="M415 196 L407 170 L415 144 L423 170 Z" /><path d="M407 170 L415 144 L423 170" stroke="${HI}" />
      ${text(415, 128, 'N', { size: 14 })}
      ${qubie(62, 178, 1, 'happy')}
      ${bubble(84, 50, ['same treasure,', 'two directions'], 68, 130)}
    `)
  },
  'p01-l07': {
    alt: 'A circle of radius one step. Qubie has walked part of the way round from the starting point at one; landmarks mark i at the top and minus one on the left.',
    caption: "Euler's formula names a point on the circle by how far round it is.",
    svg: () => frame(`
      <circle cx="175" cy="130" r="85" stroke="${DIM}" />
      <path d="M175 130 H260" stroke="${DIM}" /><path d="M175 130 L217.5 56.4" stroke="${HI}" />
      <path d="M260 130 A85 85 0 0 0 217.5 56.4" stroke="${HI}" stroke-width="4" />
      <path d="M229 54 L217.5 56.4 L222 68" stroke="${HI}" stroke-width="3" />
      ${dot(260, 130)}${dot(175, 45)}${dot(90, 130)}${dot(175, 130, DIM, 3)}
      ${text(272, 136, '1', { anchor: 'start' })}${text(175, 34, 'i')}${text(80, 136, 'minus 1', { anchor: 'end' })}
      ${text(212, 118, 'angle', { fill: HI })}
      ${text(215, 152, 'one step', { fill: DIM })}
      ${qubie(398, 172, 1, 'happy')}
      <path d="M438 208 V146 q0 -13 10 -13 q10 0 10 11" stroke-width="3" />
      ${bubble(385, 62, ['a recipe for', 'pure turning'], 392, 124)}
    `)
  },
  'p01-l08': {
    alt: 'A clock face with one pointer that has turned anticlockwise from three o\'clock to twelve o\'clock. The four positions are labelled one, i, minus one and minus i. Qubie looks smug.',
    caption: 'Times i turns the pointer a quarter turn. Four turns and it is home.',
    svg: () => {
      const marks = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => {
        const r = a * Math.PI / 180; const r1 = a % 90 === 0 ? 70 : 77;
        return `<path d="M${(175 + r1 * Math.cos(r)).toFixed(1)} ${(128 - r1 * Math.sin(r)).toFixed(1)} L${(175 + 84 * Math.cos(r)).toFixed(1)} ${(128 - 84 * Math.sin(r)).toFixed(1)}" stroke-width="1.8" />`;
      }).join('');
      return frame(`
        <circle cx="175" cy="128" r="85" />${marks}
        <path d="M175 128 H240" stroke="${DIM}" stroke-dasharray="5 6" />
        ${arrow(175, 128, 175, 62, { stroke: HI, width: 3.4 })}${dot(175, 128, HI)}
        <path d="M272 102 A100 100 0 0 0 209 34" stroke="${HI}" stroke-dasharray="4 6" /><path d="M217 42 L209 34 L220 33" stroke="${HI}" />
        ${text(273, 134, '1', { anchor: 'start' })}${text(175, 34, 'i', { fill: HI })}${text(82, 134, 'minus 1', { anchor: 'end' })}${text(175, 234, 'minus i')}
        ${text(256, 50, 'times i', { fill: HI, anchor: 'start' })}
        ${qubie(395, 178, 1, 'smug')}
        ${bubble(393, 92, ['I only turn', 'anticlockwise'], 396, 130)}
      `);
    }
  },
  'p01-l09': {
    alt: 'Two merry-go-rounds seen from above. On the first, all three horses turn together and nothing changes. On the second, one horse moves on its own, which changes the gaps. Qubie stands between them, dizzy.',
    caption: 'Everyone turning together changes nothing. One moving alone does.',
    svg: () => {
      const horse = (cx, cy, a, stroke, dash) => {
        const r = a * Math.PI / 180;
        return `<circle cx="${(cx + 55 * Math.cos(r)).toFixed(1)}" cy="${(cy - 55 * Math.sin(r)).toFixed(1)}" r="8" stroke="${stroke}"${dash ? ' stroke-dasharray="3 4"' : ''} />`;
      };
      return frame(`
        <circle cx="105" cy="108" r="55" stroke="${DIM}" stroke-width="1.8" />${dot(105, 108, DIM, 3)}
        ${horse(105, 108, 90, DIM, true)}${horse(105, 108, 210, DIM, true)}${horse(105, 108, 330, DIM, true)}
        ${horse(105, 108, 125, INK)}${horse(105, 108, 245, INK)}${horse(105, 108, 5, INK)}
        <path d="M172 78 A73 73 0 0 0 130 39" stroke-dasharray="4 6" /><path d="M138 47 L130 39 L141 38" />
        ${text(105, 198, 'all turn together:')}${text(105, 220, 'nobody can tell')}
        <circle cx="375" cy="108" r="55" stroke="${DIM}" stroke-width="1.8" />${dot(375, 108, DIM, 3)}
        ${horse(375, 108, 90, DIM, true)}${horse(375, 108, 210, INK)}${horse(375, 108, 330, INK)}
        ${horse(375, 108, 30, HI)}
        <path d="M388 36 A73 73 0 0 1 436 68" stroke="${HI}" stroke-dasharray="4 6" /><path d="M434 57 L436 68 L425 65" stroke="${HI}" />
        ${text(375, 198, 'one horse moves:', { fill: HI })}${text(375, 220, 'that changes things', { fill: HI })}
        ${qubie(240, 125, 1, 'dizzy')}
      `);
    }
  },
  'p01-l10': {
    alt: 'A pizza cut into four equal slices. The four marks where the cuts meet the edge are labelled one, i, minus one and minus i. Qubie holds a pizza cutter.',
    caption: 'Cut the circle into equal slices. The marks on the edge are the roots.',
    svg: () => frame(`
      <circle cx="178" cy="128" r="84" /><circle cx="178" cy="128" r="73" stroke-width="1.6" />
      <path d="M94 128 H262 M178 44 V212" />
      <circle cx="210" cy="96" r="8" stroke="${NO}" /><circle cx="150" cy="104" r="8" stroke="${NO}" /><circle cx="204" cy="162" r="8" stroke="${NO}" /><circle cx="146" cy="160" r="8" stroke="${NO}" /><circle cx="226" cy="145" r="6" stroke="${NO}" /><circle cx="130" cy="88" r="6" stroke="${NO}" />
      ${dot(262, 128, HI, 6)}${dot(178, 44, HI, 6)}${dot(94, 128, HI, 6)}${dot(178, 212, HI, 6)}
      ${text(274, 134, '1', { fill: HI, anchor: 'start' })}${text(178, 32, 'i', { fill: HI })}${text(82, 134, 'minus 1', { fill: HI, anchor: 'end' })}${text(178, 236, 'minus i', { fill: HI })}
      ${qubie(400, 172, 1, 'happy')}
      <circle cx="348" cy="150" r="12" /><path d="M348 150 L366 176" stroke-width="3.4" />${dot(348, 150, INK, 2.5)}
      ${bubble(388, 62, ['four slices,', 'four roots'], 396, 124)}
    `)
  },
  'p01-l11': {
    alt: 'A clipboard with a ticked checklist of the phase: numbers on a map, adding is walking, multiplying spins, mirror in the lake, points on a circle. Qubie holds a pencil.',
    caption: 'No new ideas here. Just checking the map has settled.',
    svg: () => {
      const items = ['numbers on a map', 'adding is walking', 'multiplying spins', 'mirror in the lake', 'points on a circle'];
      const rows = items.map((s, i) => {
        const y = 72 + i * 32;
        return `<rect x="50" y="${y - 13}" width="16" height="16" rx="2" />${tick(59, y - 6, 0.8)}${text(80, y, s, { anchor: 'start' })}`;
      }).join('');
      return frame(`
        <rect x="32" y="32" width="238" height="196" rx="8" />
        <path d="M118 32 V22 H184 V32" /><path d="M118 40 H184" />
        ${rows}
        ${qubie(378, 178, 1.1, 'happy')}
        <path d="M412 186 L440 140" stroke="${HI}" stroke-width="5" /><path d="M440 140 L445 130 L435 135 Z" stroke="${HI}" fill="${HI}" />
        ${bubble(378, 68, ['anything shaky?', 'go back, no rush'], 380, 126)}
      `);
    }
  }
};
