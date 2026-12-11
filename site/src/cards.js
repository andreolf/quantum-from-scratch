// The cast: one deadpan quantum archetype per card. Original characters,
// drawn as shaded ink illustrations on a white card with colour accents.
// Used by the Cast page, the home page teaser and scripts/meme-cards.mjs.

const K = '#161616';            // ink
const HI = '#EEFF41';           // brand yellow
const NO = '#FF6B81';           // coral
const SKIN = '#ffffff';
const CLOTH = ['#8d8d8d', '#b9b9b9', '#6b6b6b'];
const CLOTH_DARK = ['#6f6f6f', '#989898', '#525252'];
const HAIRC = ['#555555', '#2e2e2e', '#9c9c9c'];
const FONT = `font-family="'Chalkboard SE','Comic Sans MS',cursive"`;

const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" ${FONT} stroke="none" font-size="${o.size || 16}" font-weight="${o.weight || 400}" fill="${o.fill || K}" text-anchor="middle">${s}</text>`;
const thin = (d, c = '#8a8a8a') => `<path d="${d}" stroke="${c}" stroke-width="1.6" fill="none" />`;
const coin = (x, y, r = 18) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${HI}" /><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="none" stroke-width="2.4" /><circle cx="${x}" cy="${y}" r="${r * 0.14}" fill="${K}" />`;
const spark = (x, y, s = 1, c = K) => `<path d="M${x} ${y - 12 * s} L${x + 3.5 * s} ${y - 3.5 * s} L${x + 12 * s} ${y} L${x + 3.5 * s} ${y + 3.5 * s} L${x} ${y + 12 * s} L${x - 3.5 * s} ${y + 3.5 * s} L${x - 12 * s} ${y} L${x - 3.5 * s} ${y - 3.5 * s} Z" fill="${HI}" stroke="${c}" stroke-width="2" />`;

// ---- parts of a face ------------------------------------------------------

const HAIR = {
  swept: (c) => `<path d="M138 186 Q126 94 204 88 Q244 70 278 96 Q300 114 284 186 Q276 150 256 132 Q222 152 186 138 Q160 148 150 188 Z" fill="${c}" />${thin('M172 112 q22 -14 44 -8 M228 98 q20 -4 32 10 M160 140 q10 -14 24 -18', '#c9c9c9')}`,
  short: (c) => `<path d="M140 182 Q134 98 210 96 Q286 98 280 182 Q274 142 250 128 Q210 120 170 128 Q146 142 140 182 Z" fill="${c}" />${thin('M178 110 q30 -10 62 0', '#c9c9c9')}`,
  curly: (c) => `<path d="M140 188 q-16 -14 -4 -30 q-12 -18 6 -32 q-2 -22 22 -24 q8 -20 30 -12 q16 -14 34 -2 q22 -10 32 10 q22 2 18 26 q16 14 4 30 q10 16 -4 32 q-6 -34 -30 -46 q-36 10 -74 -2 q-26 14 -34 50 Z" fill="${c}" />${thin('M170 110 q8 -8 16 0 M212 100 q8 -8 16 0 M250 114 q8 -6 14 2', '#c9c9c9')}`,
  bob: (c) => `<path d="M132 266 Q108 94 210 90 Q312 94 288 266 L270 262 Q286 172 258 134 Q214 152 170 134 Q134 172 150 262 Z" fill="${c}" />${thin('M170 112 q40 -16 82 0 M140 200 q-4 30 2 54 M280 200 q4 30 -2 54', '#c9c9c9')}`,
  bun: (c) => `<circle cx="210" cy="82" r="24" fill="${c}" /><path d="M140 182 Q134 98 210 96 Q286 98 280 182 Q274 142 250 128 Q210 120 170 128 Q146 142 140 182 Z" fill="${c}" />${thin('M198 76 q12 -8 24 0 M178 110 q30 -10 62 0', '#c9c9c9')}`,
  bald: () => thin('M172 126 q16 -12 34 -12', '#9a9a9a'),
};

const HAT = {
  beanie: `<path d="M136 156 Q138 84 210 82 Q282 84 284 156 Z" fill="${HI}" /><path d="M130 142 H290 V166 H130 Z" fill="${HI}" /><circle cx="210" cy="74" r="13" fill="${HI}" /><path d="M156 144 V164 M183 144 V164 M210 144 V164 M237 144 V164 M264 144 V164" stroke-width="2" />`,
  cap: `<path d="M138 156 Q140 86 210 84 Q282 86 282 156 Z" fill="${HI}" /><path d="M282 150 H138 Q88 150 72 166 H282 Z" fill="${HI}" /><circle cx="210" cy="86" r="5" fill="${K}" />`,
};

const EYES = {
  serene: `<path d="M172 188 Q186 199 200 188 M220 188 Q234 199 248 188" fill="none" stroke-width="3.2" />${thin('M170 190 l-5 4 M250 190 l5 4', K)}`,
  open: `<ellipse cx="186" cy="188" rx="9" ry="7" fill="#fff" /><ellipse cx="234" cy="188" rx="9" ry="7" fill="#fff" /><circle cx="186" cy="188" r="3.6" fill="${K}" /><circle cx="234" cy="188" r="3.6" fill="${K}" />`,
  wide: `<circle cx="186" cy="186" r="13" fill="#fff" /><circle cx="234" cy="186" r="13" fill="#fff" /><circle cx="186" cy="186" r="4.4" fill="${K}" /><circle cx="234" cy="186" r="4.4" fill="${K}" />`,
  tired: `<path d="M172 186 H200 M220 186 H248" fill="none" stroke-width="3.2" /><path d="M176 186 q10 9 20 0 M224 186 q10 9 20 0" fill="#fff" stroke-width="2" />${thin('M172 200 q14 8 28 2 M220 202 q14 6 28 -2')}`,
  side: `<ellipse cx="186" cy="188" rx="11" ry="7" fill="#fff" /><ellipse cx="234" cy="188" rx="11" ry="7" fill="#fff" /><circle cx="192" cy="188" r="3.8" fill="${K}" /><circle cx="240" cy="188" r="3.8" fill="${K}" /><path d="M173 182 H199 M221 182 H247" fill="none" />`,
  glasses: `<circle cx="184" cy="188" r="21" fill="#fff" fill-opacity="0.9" /><circle cx="236" cy="188" r="21" fill="#fff" fill-opacity="0.9" /><path d="M205 188 H215 M163 184 L146 178 M257 184 L274 178" fill="none" /><circle cx="186" cy="189" r="3.8" fill="${K}" /><circle cx="238" cy="189" r="3.8" fill="${K}" />`,
  wink: `<path d="M172 190 Q186 180 200 190" fill="none" stroke-width="3.2" /><ellipse cx="234" cy="188" rx="9" ry="7" fill="#fff" /><circle cx="235" cy="188" r="3.6" fill="${K}" />`,
};

const BROWS = {
  calm: 'M168 168 Q186 158 202 166 M218 166 Q234 158 252 168',
  flat: 'M168 166 H202 M218 166 H252',
  up: 'M168 160 Q186 148 202 158 M218 158 Q234 148 252 160',
  smug: 'M168 170 Q186 164 202 170 M218 162 Q236 150 252 160',
  worry: 'M168 160 L202 170 M218 170 L252 160',
};

const MOUTH = {
  smile: `<path d="M186 244 Q210 260 236 240" fill="none" stroke-width="3.2" />${thin('M180 240 q2 6 8 6 M240 236 q0 6 -6 8', K)}`,
  smirk: `<path d="M190 248 Q216 254 238 236" fill="none" stroke-width="3.2" />${thin('M242 232 q2 6 -4 10', K)}`,
  flat: `<path d="M192 248 H230" fill="none" stroke-width="3.2" />`,
  wobble: `<path d="M188 250 q7 -8 14 0 t14 0 t14 0" fill="none" stroke-width="3.2" />`,
  grin: `<path d="M184 238 Q210 272 238 238 Z" fill="#fff" stroke-width="3" /><path d="M192 246 H230" stroke-width="1.6" />`,
  frown: `<path d="M190 252 Q210 240 232 252" fill="none" stroke-width="3.2" />`,
};

// ---- things to hold -------------------------------------------------------
// Drawn around (372, 240). The hand is drawn afterwards and covers y > 290.

const SCREEN = {
  zero: () => `<circle cx="372" cy="232" r="21" fill="${HI}" />${txt(372, 244, '0', { size: 34, weight: 700 })}`,
  fifteen: () => `${txt(372, 216, '15', { size: 24, weight: 700 })}${thin('M354 224 H390', K)}${txt(372, 246, '3 x 5', { size: 16 })}<circle cx="372" cy="268" r="7" fill="${HI}" stroke-width="2" />`,
  snow: () => `<path d="M372 206 V258 M349 219 L395 245 M395 219 L349 245 M364 210 l8 8 l8 -8 M364 254 l8 -8 l8 8" fill="none" stroke="#4a4a4a" stroke-width="3" />`,
};

const PROP = {
  phone: (look) => `<rect x="339" y="174" width="66" height="134" rx="11" fill="#2a2a2a" /><rect x="345" y="186" width="54" height="108" rx="4" fill="#fff" stroke-width="1.6" /><path d="M364 180 H380" stroke="#777" stroke-width="2.4" />${SCREEN[look.screen]()}`,
  mug: () => `${thin('M356 196 q-8 -12 0 -24 M374 196 q-8 -12 0 -24 M392 196 q-8 -12 0 -24', '#9a9a9a')}<path d="M400 226 q26 2 22 24 q-4 20 -26 16" fill="none" stroke-width="5" /><path d="M340 208 H404 L398 300 H346 Z" fill="#fff" /><path d="M342 232 H402 L400 262 H344 Z" fill="${HI}" stroke-width="2" />`,
  paper: () => `<g transform="rotate(7 372 236)"><rect x="322" y="166" width="104" height="140" fill="#fff" />${txt(374, 194, 'QUANTUM', { size: 17, weight: 700, fill: NO })}${txt(374, 212, 'BREAKS', { size: 15, weight: 700, fill: NO })}${txt(374, 229, 'EVERYTHING', { size: 13, weight: 700, fill: NO })}${thin('M334 244 H414 M334 256 H414 M334 268 H400 M334 280 H414')}</g>`,
  padlock: () => `<path d="M350 226 V200 Q350 172 372 172 Q394 172 394 200 V226" fill="none" stroke-width="8" /><rect x="334" y="222" width="76" height="72" rx="9" fill="${HI}" /><circle cx="372" cy="250" r="8" fill="${K}" /><path d="M372 254 V272" stroke-width="6" />`,
  chip: () => `<path d="M348 194 V180 M364 194 V180 M380 194 V180 M396 194 V180 M338 212 H326 M338 228 H326 M338 244 H326 M338 260 H326 M406 212 H418 M406 228 H418 M406 244 H418 M406 260 H418" stroke-width="4" /><rect x="338" y="194" width="68" height="100" rx="6" fill="#2a2a2a" /><rect x="350" y="208" width="44" height="44" rx="3" fill="${HI}" /><path d="M356 232 q6 -10 12 0 t12 0" fill="none" stroke="${NO}" stroke-width="3" />`,
  magnifier: () => `<path d="M372 244 V310" stroke-width="12" /><circle cx="372" cy="206" r="40" fill="${HI}" fill-opacity="0.85" stroke-width="6" />${thin('M350 196 q6 -16 22 -20', '#fff')}`,
  sheet: () => `<g transform="rotate(-5 372 236)"><rect x="328" y="164" width="88" height="140" fill="#fff" />${thin('M340 184 H404 M340 198 H404 M340 212 H392 M340 226 H404 M340 240 H398')}<path d="M346 190 L398 262 M398 190 L346 262" stroke="${NO}" stroke-width="7" fill="none" />${txt(372, 286, 'no copies', { size: 13, fill: NO, weight: 700 })}</g>`,
  wilted: () => `<path d="M372 262 Q368 206 396 192 Q420 184 430 206" fill="none" stroke-width="4" /><path d="M384 220 q-14 -4 -18 8 q12 6 18 -8 Z" fill="#b9b9b9" stroke-width="2" /><path d="M430 206 q-14 6 -10 22 q8 8 14 -4 q12 10 16 -4 q4 -14 -20 -14 Z" fill="${NO}" stroke-width="2.4" /><path d="M418 252 q6 4 4 10 M440 244 q6 6 2 12" stroke="${NO}" stroke-width="3" fill="none" /><path d="M342 258 H402 L396 310 H348 Z" fill="#d6d6d6" /><path d="M338 250 H406 V264 H338 Z" fill="#d6d6d6" />`,
  grid: () => {
    let d = `<g transform="rotate(5 372 236)"><rect x="326" y="166" width="92" height="140" rx="6" fill="#fff" />`;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
      const bad = (r === 1 && c === 2) || (r === 3 && c === 0);
      d += `<circle cx="${342 + c * 20}" cy="${184 + r * 20}" r="6.5" fill="${bad ? NO : '#d6d6d6'}" stroke-width="1.8" />`;
    }
    return d + '</g>';
  },
  laptop: () => `<rect x="318" y="178" width="108" height="76" rx="6" fill="#2a2a2a" /><rect x="326" y="186" width="92" height="60" fill="#fff" stroke-width="1.6" />${txt(372, 228, '30', { size: 34, weight: 700 })}<path d="M306 254 H438 L428 272 H316 Z" fill="#d6d6d6" />`,
  wave: () => `<g transform="rotate(-6 372 236)"><rect x="322" y="176" width="100" height="126" rx="6" fill="${HI}" /><path d="M332 232 q10 -44 20 0 t20 0 t20 0 t20 0" fill="none" stroke-width="5" /></g>`,
};

const BADGE = {
  coin: () => coin(428, 168, 19),
  spark: () => spark(432, 174, 1.3) + spark(322, 164, 0.7),
  ghostMug: () => `<g fill="none" stroke="${NO}" stroke-width="3" stroke-dasharray="7 7"><path d="M400 110 H450 L445 164 H405 Z" /><path d="M450 122 q18 2 14 16 q-4 12 -18 10" /></g>${txt(426, 98, 'or?', { size: 17, fill: NO, weight: 700 })}`,
  window: () => `<rect x="20" y="70" width="84" height="104" fill="#fff" /><path d="M62 70 V174 M20 122 H104" fill="none" /><path d="M104 70 L128 58 V162 L104 174" fill="#d6d6d6" /><path d="M112 96 q14 -9 26 0 t26 0 M110 128 q14 -9 26 0 t22 0" fill="none" stroke="${NO}" stroke-width="3" />`,
  noise: () => `<path d="M318 176 l-12 -12 M426 176 l12 -12 M312 232 h-16 M432 236 h16 M436 204 l12 -6" fill="none" stroke="${NO}" stroke-width="3.4" />`,
  flakes: () => [[430, 160, 1], [318, 186, 0.7], [446, 214, 0.6]].map(([x, y, s]) => `<path d="M${x} ${y - 11 * s} V${y + 11 * s} M${x - 9.5 * s} ${y - 5.5 * s} L${x + 9.5 * s} ${y + 5.5 * s} M${x + 9.5 * s} ${y - 5.5 * s} L${x - 9.5 * s} ${y + 5.5 * s}" fill="none" stroke="#7d7d7d" stroke-width="2.6" />`).join(''),
  heat: () => `<path d="M434 168 q12 -14 0 -28 q-12 -14 0 -28 M454 176 q12 -14 0 -28 q-12 -14 0 -26" fill="none" stroke="${NO}" stroke-width="3.4" />`,
};

// ---- a whole person -------------------------------------------------------

function person(look = {}, { arm = true } = {}) {
  const t = look.tone || 0;
  const cloth = CLOTH[t]; const dark = CLOTH_DARK[t]; const hairc = HAIRC[(t + (look.hair === 'bob' ? 1 : 0)) % 3];
  return `
    <path d="M124 320 Q146 240 210 236 Q274 240 296 320 Z" fill="${dark}" />
    <path d="M36 442 Q44 340 124 312 L184 294 Q210 334 236 294 L296 312 Q376 340 384 442 Z" fill="${cloth}" />
    <path d="M184 256 L178 308 Q210 344 242 308 L236 256 Z" fill="${SKIN}" />
    ${thin('M186 272 q22 16 48 0', '#8a8a8a')}
    ${look.scarf
      ? `<path d="M150 292 Q210 330 270 292 L280 322 Q210 364 140 322 Z" fill="${NO}" /><path d="M236 336 L246 410 L282 404 L266 326 Z" fill="${NO}" />${thin('M250 350 l22 -6 M254 376 l24 -6', K)}`
      : `<path d="M146 306 Q190 322 210 374 Q230 322 274 306" fill="none" /><path d="M197 352 V404 M223 352 V404" fill="none" stroke-width="2.4" /><rect x="193" y="404" width="8" height="14" rx="2" fill="#fff" stroke-width="2" /><rect x="219" y="404" width="8" height="14" rx="2" fill="#fff" stroke-width="2" />`}
    ${thin('M92 442 Q96 392 116 366 M76 400 q10 -8 22 -8', K)}
    <path d="M144 176 q-20 -4 -18 22 q4 22 22 16 Z M276 176 q20 -4 18 22 q-4 22 -22 16 Z" fill="${SKIN}" />
    <path d="M142 182 Q140 106 210 104 Q280 106 278 182 Q278 228 254 256 Q232 276 210 276 Q188 276 166 256 Q142 228 142 182 Z" fill="${SKIN}" />
    ${thin('M134 190 q4 8 2 16 M286 190 q-4 8 -2 16')}
    ${look.hat ? '' : thin('M180 136 Q210 128 240 136 M188 148 Q210 143 232 148')}
    ${HAIR[look.hair || 'swept'](hairc)}
    ${EYES[look.eyes || 'serene']}
    <path d="${BROWS[look.brows || 'calm']}" fill="none" stroke-width="5" />
    <path d="M212 194 Q199 222 205 228 Q214 235 225 228" fill="none" />
    ${thin('M166 214 q3 12 12 16 M254 214 q-3 12 -12 16')}
    ${MOUTH[look.mouth || 'smile']}
    ${thin('M200 266 q10 4 20 0')}
    ${look.hat ? HAT[look.hat] : ''}
    ${arm ? `
    ${look.badge ? BADGE[look.badge]() : ''}
    ${look.prop ? PROP[look.prop](look) : ''}
    <path d="M296 442 L316 380 Q330 344 366 344 L408 352 Q424 384 428 442 Z" fill="${cloth}" />
    <path d="M320 366 Q360 340 406 352 L404 376 Q362 362 326 388 Z" fill="${dark}" />
    ${thin('M332 442 q2 -30 14 -46', K)}
    <path d="M332 356 Q318 316 334 296 Q346 284 358 292 L398 296 Q414 302 412 322 Q412 344 398 358 Q366 346 332 356 Z" fill="${SKIN}" />
    <path d="M340 326 Q322 306 332 288 Q346 278 354 296" fill="${SKIN}" />
    <path d="M372 308 H410 M372 322 H412 M372 336 H408" fill="none" stroke-width="2.4" />` : ''}`;
}

function duo() {
  const a = { hat: 'beanie', hair: 'short', eyes: 'serene', mouth: 'smile', tone: 0 };
  const b = { hat: 'beanie', hair: 'bob', eyes: 'serene', mouth: 'smile', tone: 1 };
  const place = (look, dx) => `<g transform="translate(${dx} 122) scale(0.72)">${person(look, { arm: false })}</g>`;
  return place(a, -22) + place(b, 200) +
    `<path d="M212 300 q12 -18 24 0 t24 0 t24 0" fill="none" stroke-width="9" /><path d="M212 300 q12 -18 24 0 t24 0 t24 0" fill="none" stroke="${HI}" stroke-width="4.5" />` +
    spark(248, 250, 1) + txt(130, 96, 'same.', { size: 20, weight: 700 }) + txt(352, 96, 'same.', { size: 20, weight: 700 });
}

// ---- the cards ------------------------------------------------------------

export const CARDS = [
  { slug: 'superposition-guy', lesson: 'p03-l03', title: 'Superposition Guy',
    alt: 'A calm person in a hoodie holding a mug, with a second, dashed mug floating beside it.',
    quote: 'Tea or coffee? Both, until someone looks at the cup. Then I act like that was the plan.',
    look: { hair: 'swept', eyes: 'serene', mouth: 'smile', prop: 'mug', badge: 'ghostMug' } },
  { slug: 'measurement-guy', lesson: 'p03-l05', title: 'Measurement Guy',
    alt: 'A person in a yellow woolly hat glancing sideways at a phone that shows a zero.',
    quote: 'I looked once. Now it is just a zero. I am not going to look again.',
    look: { hat: 'beanie', hair: 'short', eyes: 'side', brows: 'flat', mouth: 'flat', tone: 1, prop: 'phone', screen: 'zero' } },
  { slug: 'decoherence-guy', lesson: 'p10-l01', title: 'Decoherence Guy',
    alt: 'A tired person holding a pot with a wilted flower, next to an open window.',
    quote: 'Had a beautiful quantum state this morning. Then somebody opened a window.',
    look: { hair: 'curly', eyes: 'tired', brows: 'worry', mouth: 'wobble', tone: 2, prop: 'wilted', badge: 'window' } },
  { slug: 'headline-guy', lesson: 'p00-l04', title: 'Headline Guy',
    alt: 'A wide-eyed person in a yellow cap holding a newspaper that shouts about quantum.',
    quote: 'QUANTUM BREAKS EVERYTHING. I did not read the paper. I will not read the paper.',
    look: { hat: 'cap', hair: 'short', eyes: 'wide', brows: 'up', mouth: 'grin', tone: 1, prop: 'paper' } },
  { slug: 'shor-guy', lesson: 'p09-l11', title: 'Shor Guy',
    alt: 'A smug person in glasses holding a phone that shows fifteen is three times five.',
    quote: 'I have factored 15. Also 21. Your bank is safe from me, for the time being.',
    look: { hair: 'bald', eyes: 'glasses', brows: 'smug', mouth: 'smirk', tone: 2, prop: 'phone', screen: 'fifteen', badge: 'coin' } },
  { slug: 'error-correction-guy', lesson: 'p11-l07', title: 'Error Correction Guy',
    alt: 'A serene person holding a card of many dots, one of them marked wrong.',
    quote: 'A thousand shaky qubits to make one good one. I call that a bargain.',
    look: { hair: 'bun', eyes: 'serene', brows: 'calm', mouth: 'smile', tone: 1, prop: 'grid', badge: 'spark' } },
  { slug: 'nisq-guy', lesson: 'p10-l07', title: 'NISQ Guy',
    alt: 'A worried person holding a small yellow chip with noise lines around it.',
    quote: 'A hundred noisy qubits, a few good microseconds, and a dream.',
    look: { hair: 'swept', eyes: 'wide', brows: 'worry', mouth: 'wobble', prop: 'chip', badge: 'noise' } },
  { slug: 'grover-guy', lesson: 'p08-l01', title: 'Grover Guy',
    alt: 'A winking person holding up a magnifying glass.',
    quote: 'A million boxes. About 800 peeks. Not one. Sorry to disappoint the internet.',
    look: { hair: 'bob', eyes: 'wink', brows: 'smug', mouth: 'smirk', tone: 2, prop: 'magnifier' } },
  { slug: 'post-quantum-guy', lesson: 'p14-l16', title: 'Post-Quantum Guy',
    alt: 'A relaxed person in a yellow woolly hat holding a shiny new padlock.',
    quote: 'Changed all my locks this year. The burglar has not been built yet. I sleep fine.',
    look: { hat: 'beanie', hair: 'short', eyes: 'serene', brows: 'calm', mouth: 'smile', prop: 'padlock', badge: 'spark' } },
  { slug: 'no-cloning-guy', lesson: 'p06-l05', title: 'No-Cloning Guy',
    alt: 'An unimpressed person holding a sheet of paper stamped with a cross.',
    quote: 'You cannot copy my homework. That is not a rule. That is physics.',
    look: { hair: 'curly', eyes: 'side', brows: 'flat', mouth: 'flat', tone: 1, prop: 'sheet' } },
  { slug: 'entangled-guys', lesson: 'p06-l04', title: 'Entangled Guys',
    alt: 'Two calm people in matching yellow hats, joined by a wavy line.',
    quote: 'We match every single time. No, we still cannot text each other with it.',
    look: { duo: true } },
  { slug: 'fridge-guy', lesson: 'p12-l03', title: 'Fridge Guy',
    alt: 'A tired person in a hat and scarf holding a phone that shows a snowflake.',
    quote: 'It is colder than outer space in there. The qubits still complain about the noise.',
    look: { hat: 'beanie', hair: 'short', eyes: 'tired', brows: 'flat', mouth: 'flat', tone: 2, scarf: true, prop: 'phone', screen: 'snow', badge: 'flakes' } },
  { slug: 'simulator-guy', lesson: 'p05-l10', title: 'Simulator Guy',
    alt: 'A content person in glasses holding a laptop that shows thirty, with heat rising from it.',
    quote: 'Thirty qubits on my laptop. Fifty would need a building. I stopped at thirty.',
    look: { hair: 'bald', eyes: 'glasses', brows: 'calm', mouth: 'smile', prop: 'laptop', badge: 'heat' } },
  { slug: 'beginner-mode-guy', lesson: 'p00-l03', title: 'Beginner Mode Guy',
    alt: 'A grinning person holding a card with one big wave on it.',
    quote: 'No equations since lesson one. I understand interference now and I refuse to apologise.',
    look: { hair: 'bob', eyes: 'serene', brows: 'calm', mouth: 'grin', tone: 1, prop: 'wave', badge: 'coin' } }
];

// The illustration alone.
export const cardSvg = (card, i) => `<svg viewBox="0 40 480 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs><filter id="cast-${card.slug}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="${11 + i}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter></defs>
  <g filter="url(#cast-${card.slug})" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${card.look.duo ? duo() : person(card.look)}</g></svg>`;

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
