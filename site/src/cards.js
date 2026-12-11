// The cast: one deadpan quantum archetype per card. Original doodle
// characters in the same hand-drawn look as the Beginner sketches.
// Used by the Cast page, the home page teaser and scripts/meme-cards.mjs.

const INK = '#fff'; const HI = '#EEFF41'; const NO = '#FF6B81'; const DIM = '#8d8d8d';

// ---- the cast -------------------------------------------------------------
// A bust: head at (240, 215), shoulders down to y = 430. Canvas 480 x 440.

const HAIR = {
  messy: `<path d="M180 205 Q170 135 214 132 Q226 114 246 128 Q272 114 288 138 Q314 150 300 205" /><path d="M183 202 L198 172 L211 197 L226 168 L240 195 L256 168 L270 197 L284 174 L298 203" />`,
  beanie: `<path d="M178 190 Q180 122 240 120 Q300 122 302 190" stroke="${HI}" /><path d="M172 190 H308 V210 H172 Z" stroke="${HI}" /><circle cx="240" cy="110" r="11" stroke="${HI}" /><path d="M196 192 V208 M218 192 V208 M240 192 V208 M262 192 V208 M284 192 V208" stroke="${HI}" />`,
  bun: `<path d="M180 222 Q158 132 240 130 Q322 132 300 222" /><circle cx="240" cy="110" r="22" /><path d="M180 222 Q168 270 186 305 M300 222 Q312 270 294 305" /><path d="M186 196 Q214 168 252 172 Q282 176 296 200" />`,
  curly: `<path d="M178 212 q-14 -12 -2 -26 q-12 -16 6 -28 q-4 -20 18 -22 q6 -20 28 -12 q14 -16 32 -2 q22 -10 30 12 q22 2 16 24 q16 14 2 28 q10 14 -6 26" />`,
  bald: `<path d="M190 168 Q240 132 290 168" stroke="${DIM}" stroke-dasharray="2 9" />`,
  cap: `<path d="M180 192 Q182 128 240 126 Q298 128 300 192" stroke="${HI}" /><path d="M176 192 H300 Q346 194 356 210 H176 Z" stroke="${HI}" />`,
  bob: `<path d="M176 262 Q150 128 240 126 Q330 128 304 262" /><path d="M184 200 Q222 162 296 196" />`,
};

const EYES = {
  serene: `<path d="M204 222 Q216 231 228 222 M252 222 Q264 231 276 222" />`,
  open: `<circle cx="216" cy="222" r="4" fill="${INK}" /><circle cx="264" cy="222" r="4" fill="${INK}" />`,
  wide: `<circle cx="216" cy="220" r="11" /><circle cx="264" cy="220" r="11" /><circle cx="216" cy="220" r="3.5" fill="${INK}" /><circle cx="264" cy="220" r="3.5" fill="${INK}" />`,
  tired: `<path d="M204 220 H228 M252 220 H276" /><path d="M206 232 Q216 238 226 232 M254 232 Q264 238 274 232" stroke="${DIM}" />`,
  side: `<circle cx="222" cy="222" r="4" fill="${INK}" /><circle cx="270" cy="222" r="4" fill="${INK}" /><path d="M204 214 H230 M252 214 H278" />`,
  glasses: `<circle cx="214" cy="222" r="17" /><circle cx="266" cy="222" r="17" /><path d="M231 222 H249 M197 220 L182 214 M283 220 L298 214" /><circle cx="214" cy="223" r="3.5" fill="${INK}" /><circle cx="266" cy="223" r="3.5" fill="${INK}" />`,
  wink: `<path d="M204 222 Q216 214 228 222" /><circle cx="264" cy="222" r="4" fill="${INK}" />`,
};

const BROWS = {
  flat: `<path d="M202 200 H230 M250 200 H278" />`,
  calm: `<path d="M202 202 Q216 195 230 201 M250 201 Q264 195 278 202" />`,
  up: `<path d="M202 194 Q216 184 230 192 M250 192 Q264 184 278 194" />`,
  smug: `<path d="M202 204 Q216 198 230 204 M250 196 Q264 186 278 194" />`,
  worry: `<path d="M202 196 L230 204 M250 204 L278 196" />`,
  none: '',
};

const MOUTH = {
  smile: `<path d="M220 266 Q240 280 262 262" />`,
  smirk: `<path d="M222 268 Q244 274 264 258" />`,
  flat: `<path d="M224 268 H258" />`,
  o: `<ellipse cx="241" cy="270" rx="8" ry="10" />`,
  frown: `<path d="M222 274 Q240 262 260 274" />`,
  wobble: `<path d="M220 270 q7 -7 14 0 t14 0 t14 0" />`,
  grin: `<path d="M216 262 Q240 290 266 262 Z" />`,
};

const TOP = {
  hoodie: `<path d="M118 432 Q122 348 212 322 Q240 344 268 322 Q358 348 362 432" /><path d="M188 330 Q240 378 292 330" /><path d="M226 358 V402 M254 358 V402" stroke="${HI}" /><circle cx="226" cy="406" r="3" fill="${HI}" stroke="${HI}" /><circle cx="254" cy="406" r="3" fill="${HI}" stroke="${HI}" />`,
  tee: `<path d="M118 432 Q122 350 208 324 Q240 352 272 324 Q358 350 362 432" />`,
  labcoat: `<path d="M118 432 Q122 350 208 324 L240 392 L272 324 Q358 350 362 432" /><path d="M208 324 L196 372 L226 372 M272 324 L284 372 L254 372" /><path d="M240 392 V432" /><path d="M300 380 H334 V408 H300 Z" stroke="${DIM}" /><path d="M308 380 V368 M318 380 V364" stroke="${HI}" />`,
  shirt: `<path d="M118 432 Q122 350 208 324 Q240 340 272 324 Q358 350 362 432" /><path d="M208 324 L224 356 L240 338 L256 356 L272 324" /><path d="M240 340 V432" /><circle cx="240" cy="372" r="2.5" fill="${INK}" /><circle cx="240" cy="404" r="2.5" fill="${INK}" />`,
  scarf: `<path d="M118 432 Q122 350 208 324 Q240 352 272 324 Q358 350 362 432" /><path d="M196 316 Q240 350 284 316 L290 338 Q240 372 190 338 Z" stroke="${HI}" /><path d="M262 350 L270 410 L296 406 L282 344" stroke="${HI}" />`,
};

function person({ hair = 'messy', eyes = 'serene', brows = 'calm', mouth = 'smile', top = 'hoodie', dx = 0, s = 1, extra = '' } = {}) {
  const t = `translate(${dx + 240 * (1 - s)} ${440 * (1 - s)}) scale(${s})`;
  return `<g transform="${t}">
    ${TOP[top]}
    <path d="M214 286 L212 322 M266 286 L268 322" />
    <path d="M180 215 Q176 290 240 296 Q304 290 300 215 Q302 150 240 148 Q178 150 180 215 Z" />
    <path d="M180 212 q-14 2 -10 22 q4 14 14 10 M300 212 q14 2 10 22 q-4 14 -14 10" />
    ${EYES[eyes]}${BROWS[brows]}
    <path d="M240 228 L233 248 L243 251" />
    ${MOUTH[mouth]}
    ${HAIR[hair]}
    ${extra}
  </g>`;
}

const label = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="'Chalkboard SE','Comic Sans MS',cursive" stroke="none" font-size="${o.size || 16}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}">${s}</text>`;
const spark = (x, y, s = 1, c = HI) => `<path d="M${x} ${y - 9 * s} V${y + 9 * s} M${x - 9 * s} ${y} H${x + 9 * s} M${x - 6 * s} ${y - 6 * s} L${x + 6 * s} ${y + 6 * s} M${x + 6 * s} ${y - 6 * s} L${x - 6 * s} ${y + 6 * s}" stroke="${c}" stroke-width="2" />`;
const mug = (x, y, c = INK) => `<path d="M${x} ${y} h44 l-4 46 h-36 z" stroke="${c}" /><path d="M${x + 44} ${y + 8} q18 2 14 16 q-4 12 -17 10" stroke="${c}" /><path d="M${x + 12} ${y - 8} q-6 -9 0 -18 M${x + 28} ${y - 8} q-6 -9 0 -18" stroke="${DIM}" />`;
const padlock = (x, y, c = INK, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}"><rect x="-22" y="0" width="44" height="36" rx="5" /><path d="M-13 0 V-12 Q-13 -28 0 -28 Q13 -28 13 -12 V0" /><circle cx="0" cy="15" r="4" /><path d="M0 19 V27" /></g>`;

// ---- the cards ------------------------------------------------------------

export const CARDS = [
  {
    slug: 'superposition-guy', lesson: 'p03-l03',
    alt: 'A calm person beside two dashed cups, one labelled tea and one coffee.', title: 'Superposition Guy',
    quote: 'Tea or coffee? Both, until someone looks at the cup. Then I act like that was the plan.',
    art: () => person({ hair: 'messy', eyes: 'serene', mouth: 'smile', dx: -30 }) +
      `<g stroke-dasharray="6 7" stroke="${HI}">${mug(352, 250, HI)}</g>${label(380, 328, 'tea?', { fill: HI })}` +
      `<g stroke-dasharray="6 7">${mug(372, 130)}</g>${label(400, 208, 'coffee?')}`,
  },
  {
    slug: 'measurement-guy', lesson: 'p03-l05',
    alt: 'A person in a woolly hat glancing sideways at a meter that reads zero.', title: 'Measurement Guy',
    quote: 'I looked once. Now it is just a zero. I am not going to look again.',
    art: () => person({ hair: 'beanie', eyes: 'side', brows: 'none', mouth: 'flat', top: 'tee', dx: -34 }) +
      `<rect x="346" y="150" width="96" height="120" rx="8" /><path d="M362 250 A32 32 0 0 1 426 250" /><path d="M394 250 L372 226" stroke="${HI}" stroke-width="3.5" />` +
      `<text x="394" y="198" font-family="'Chalkboard SE','Comic Sans MS',cursive" stroke="none" font-size="38" fill="${HI}" text-anchor="middle">0</text>${label(394, 296, 'the result', { fill: DIM })}`,
  },
  {
    slug: 'decoherence-guy', lesson: 'p10-l01',
    alt: 'A tired person in a scarf beside an open window with a draught blowing in.', title: 'Decoherence Guy',
    quote: 'Had a beautiful quantum state this morning. Then somebody opened a window.',
    art: () => person({ hair: 'curly', eyes: 'tired', brows: 'worry', mouth: 'wobble', top: 'scarf', dx: 34 }) +
      `<rect x="30" y="120" width="104" height="130" /><path d="M82 120 V250 M30 185 H134" /><path d="M134 120 L162 104 V234 L134 250" stroke="${NO}" />` +
      `<path d="M150 150 q16 -10 30 0 t30 0 M146 190 q16 -10 30 0 t30 0 M152 228 q14 -9 26 0" stroke="${NO}" />${label(84, 280, 'a draught', { fill: NO })}`,
  },
  {
    slug: 'headline-guy', lesson: 'p00-l04',
    alt: 'A wide-eyed person in a cap next to a newspaper shouting about quantum.', title: 'Headline Guy',
    quote: 'QUANTUM BREAKS EVERYTHING. I did not read the paper. I will not read the paper.',
    art: () => person({ hair: 'cap', eyes: 'wide', brows: 'up', mouth: 'grin', top: 'tee', dx: -36 }) +
      `<g transform="rotate(6 392 220)"><rect x="336" y="140" width="112" height="150" /><path d="M348 200 H436 M348 216 H436 M348 232 H420 M348 248 H436 M348 264 H404" stroke="${DIM}" />` +
      `<text x="392" y="166" font-family="'Chalkboard SE','Comic Sans MS',cursive" stroke="none" font-size="15" fill="${NO}" text-anchor="middle">QUANTUM!!</text>` +
      `<text x="392" y="186" font-family="'Chalkboard SE','Comic Sans MS',cursive" stroke="none" font-size="13" fill="${NO}" text-anchor="middle">everything broken</text></g>`,
  },
  {
    slug: 'shor-guy', lesson: 'p09-l11',
    alt: 'A smug person in glasses beside a board showing fifteen and twenty-one factored.', title: 'Shor Guy',
    quote: 'I have factored 15. Also 21. Your bank is safe from me, for the time being.',
    art: () => person({ hair: 'bald', eyes: 'glasses', brows: 'smug', mouth: 'smirk', top: 'shirt', dx: 32 }) +
      `<rect x="26" y="130" width="130" height="150" rx="6" />${label(91, 170, '15 = 3 x 5', { size: 19, fill: HI })}${label(91, 206, '21 = 3 x 7', { size: 19, fill: HI })}` +
      `<path d="M44 224 H138" stroke="${DIM}" />${label(91, 252, 'your bank: 617', { size: 14, fill: DIM })}${label(91, 270, 'digits. later.', { size: 14, fill: DIM })}`,
  },
  {
    slug: 'error-correction-guy', lesson: 'p11-l07',
    alt: 'A serene person in a lab coat beside a grid of shaky dots that feed one bright dot.', title: 'Error Correction Guy',
    quote: 'A thousand shaky qubits to make one good one. I call that a bargain.',
    art: () => {
      let dots = '';
      for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) {
        const bad = (r * 5 + c) % 7 === 3;
        dots += `<circle cx="${36 + c * 24}" cy="${132 + r * 24}" r="7" stroke="${bad ? NO : DIM}" />`;
      }
      return person({ hair: 'bun', eyes: 'serene', brows: 'calm', mouth: 'smile', top: 'labcoat', dx: 40 }) + dots +
        `<path d="M84 284 V306 M76 298 L84 308 L92 298" /><circle cx="84" cy="336" r="16" stroke="${HI}" stroke-width="3.5" />${spark(118, 318, 0.7)}${label(84, 378, 'one good one', { fill: HI, size: 15 })}`;
    },
  },
  {
    slug: 'nisq-guy', lesson: 'p10-l07',
    alt: 'A worried person next to a small chip marked do not breathe.', title: 'NISQ Guy',
    quote: 'A hundred noisy qubits, a few good microseconds, and a dream.',
    art: () => person({ hair: 'messy', eyes: 'wide', brows: 'worry', mouth: 'wobble', top: 'hoodie', dx: -34 }) +
      `<rect x="340" y="150" width="108" height="108" rx="10" /><rect x="364" y="174" width="60" height="60" rx="4" stroke="${HI}" />` +
      `<path d="M352 150 V136 M376 150 V136 M400 150 V136 M424 150 V136 M352 258 V272 M376 258 V272 M400 258 V272 M424 258 V272" />` +
      `<path d="M330 120 l10 12 M452 118 l-10 14 M326 286 l12 -10 M458 284 l-12 -10" stroke="${NO}" /><path d="M378 204 q8 -10 16 0 t16 0" stroke="${NO}" />${label(394, 304, 'do not breathe', { fill: NO, size: 15 })}`,
  },
  {
    slug: 'grover-guy', lesson: 'p08-l01',
    alt: 'A winking person beside a wall of drawers with one drawer lit up.', title: 'Grover Guy',
    quote: 'A million drawers to search. I opened about a thousand. You are welcome.',
    art: () => {
      let d = '';
      for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) {
        const hit = r === 2 && c === 1;
        d += `<rect x="${28 + c * 42}" y="${128 + r * 34}" width="36" height="28" stroke="${hit ? HI : INK}" ${hit ? 'stroke-width="3.5"' : ''}/><path d="M${40 + c * 42} ${142 + r * 34} h12" stroke="${hit ? HI : DIM}" />`;
      }
      return person({ hair: 'bob', eyes: 'wink', brows: 'smug', mouth: 'smirk', top: 'tee', dx: 40 }) + d + spark(146, 196, 0.8) +
        label(90, 320, '...999,985 more', { fill: DIM, size: 14 });
    },
  },
  {
    slug: 'post-quantum-guy', lesson: 'p14-l16',
    alt: 'A relaxed person in a woolly hat beside a shiny new padlock and a crossed-out old one.', title: 'Post-Quantum Guy',
    quote: 'Changed all my locks this year. The burglar has not been built yet. I sleep fine.',
    art: () => person({ hair: 'beanie', eyes: 'serene', brows: 'calm', mouth: 'smile', top: 'hoodie', dx: -34 }) +
      padlock(394, 168, HI, 1.5) + spark(440, 130, 0.8) + padlock(366, 282, DIM, 0.8) + `<path d="M344 262 L390 322 M390 262 L344 322" stroke="${NO}" />` +
      label(394, 244, 'new', { fill: HI }) + label(420, 306, 'old', { fill: DIM, anchor: 'start' }),
  },
  {
    slug: 'no-cloning-guy', lesson: 'p06-l05',
    alt: 'An unimpressed person beside a smoking photocopier showing an error.', title: 'No-Cloning Guy',
    quote: 'You cannot copy my homework. That is not a rule. That is physics.',
    art: () => person({ hair: 'curly', eyes: 'side', brows: 'flat', mouth: 'flat', top: 'shirt', dx: 36 }) +
      `<rect x="26" y="196" width="130" height="80" rx="6" /><path d="M26 222 H156" /><rect x="40" y="170" width="102" height="26" stroke="${DIM}" />` +
      `<path d="M58 164 q-8 -12 0 -24 M88 164 q-8 -12 0 -24 M118 164 q-8 -12 0 -24" stroke="${NO}" /><rect x="100" y="204" width="44" height="12" stroke="${NO}" />` +
      label(122, 214, 'error', { fill: NO, size: 11 }) + label(91, 304, 'the copier', { fill: DIM }),
  },
  {
    slug: 'entangled-guys', lesson: 'p06-l04',
    alt: 'Two calm people joined by a wavy line, each with a card showing the same number.', title: 'Entangled Guys',
    quote: 'We always match. We have never spoken. Please stop calling it telepathy.',
    art: () => person({ hair: 'messy', eyes: 'serene', mouth: 'smile', top: 'tee', dx: -118, s: 0.82 }) +
      person({ hair: 'bun', eyes: 'serene', mouth: 'smile', top: 'tee', dx: 118, s: 0.82 }) +
      `<path d="M190 300 q12 -12 24 0 t24 0 t24 0 t24 0" stroke="${HI}" stroke-width="3" />` +
      `<rect x="98" y="96" width="44" height="44" rx="6" stroke="${HI}" />${label(120, 126, '1', { size: 24, fill: HI })}<rect x="338" y="96" width="44" height="44" rx="6" stroke="${HI}" />${label(360, 126, '1', { size: 24, fill: HI })}`,
  },
  {
    slug: 'fridge-guy', lesson: 'p12-l03',
    alt: 'A tired person in a scarf beside a tall stack of cooling stages with a chip at the bottom.', title: 'Fridge Guy',
    quote: 'It is colder than outer space in there. The qubits still complain about the noise.',
    art: () => person({ hair: 'cap', eyes: 'tired', brows: 'flat', mouth: 'flat', top: 'scarf', dx: -36 }) +
      `<path d="M352 112 H436 M394 112 V136" /><rect x="352" y="136" width="84" height="26" /><path d="M364 162 V186 M424 162 V186" /><rect x="360" y="186" width="68" height="24" />` +
      `<path d="M372 210 V232 M416 210 V232" /><rect x="368" y="232" width="52" height="22" /><path d="M394 254 V276" /><rect x="378" y="276" width="32" height="26" stroke="${HI}" stroke-width="3" />` +
      spark(340, 286, 0.6, INK) + spark(448, 250, 0.6, INK) + spark(444, 300, 0.5, INK) + label(394, 330, 'the chip', { fill: HI }),
  },
  {
    slug: 'simulator-guy', lesson: 'p05-l10',
    alt: 'A content person in glasses beside a laptop showing thirty, its fan screaming.', title: 'Simulator Guy',
    quote: 'Thirty qubits on my laptop. Fifty would need a building. I stopped at thirty.',
    art: () => person({ hair: 'bald', eyes: 'glasses', brows: 'calm', mouth: 'smile', top: 'hoodie', dx: 36 }) +
      `<rect x="34" y="176" width="112" height="76" rx="6" /><path d="M20 264 H160 L150 252 H30 Z" />${label(90, 222, '30', { size: 30, fill: HI })}` +
      `<path d="M150 170 q10 -16 0 -30 M164 178 q14 -22 0 -42" stroke="${NO}" />${label(90, 296, 'fan: screaming', { fill: NO, size: 14 })}`,
  },
  {
    slug: 'beginner-mode-guy', lesson: 'p00-l03',
    alt: 'A grinning person beside two small waves that add up to one big wave.', title: 'Beginner Mode Guy',
    quote: 'No equations since lesson one. I understand interference now and I refuse to apologise.',
    art: () => person({ hair: 'bob', eyes: 'serene', brows: 'calm', mouth: 'grin', top: 'tee', dx: -34 }) +
      `<path d="M340 170 q14 -22 28 0 t28 0 t28 0 t28 0" /><path d="M340 204 q14 -22 28 0 t28 0 t28 0 t28 0" />` +
      `<path d="M396 222 V240 M388 232 L396 242 L404 232" /><path d="M340 290 q14 -44 28 0 t28 0 t28 0 t28 0" stroke="${HI}" stroke-width="3.5" />${label(396, 334, 'in step: loud', { fill: HI })}`,
  },
];

// The drawing alone, cropped to the character and prop.
export const cardSvg = (card, i) => `<svg viewBox="14 92 452 344" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs><filter id="cast-${card.slug}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${11 + i}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter></defs>
  <g filter="url(#cast-${card.slug})" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${card.art()}</g></svg>`;

// A whole card. opts.link adds the lesson link and the image download.
export function cardHtml(card, opts = {}) {
  const i = CARDS.indexOf(card);
  const links = opts.link ? `<p class="cast-links"><a href="#/learn/${card.lesson}">Read the lesson</a><a href="cards/${card.slug}.png" download="${card.slug}.png">Save the card</a></p>` : '';
  return `<figure class="cast-card" id="cast-${card.slug}" role="group" aria-label="${card.title}. ${card.alt}">
    <h3 class="cast-title"><i aria-hidden="true"></i>${card.title}</h3>
    ${cardSvg(card, i)}
    <figcaption>${card.quote}</figcaption>
    ${links}
  </figure>`;
}
