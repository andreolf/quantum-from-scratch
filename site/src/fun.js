// The lighter side of the site: Qubie on the home page, the myth strip,
// and Qubie's reaction when a quiz is marked. Same hand-drawn kit as the
// Beginner sketches, original character, no tracking, no sound.
import { INK, HI, NO, DIM, lines, qubie, bubble, sparkle, frame } from './sketches/kit.js';

const ROUGH = `<defs><filter id="qb-rough" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter></defs>`;

// Qubie alone, as a small picture. extra: more SVG drawn in Qubie's coordinates.
export function qubieIcon(mood = 'happy', extra = '') {
  return `<svg class="qubie-icon" viewBox="-44 -54 88 98" aria-hidden="true" focusable="false">${ROUGH}<g filter="url(#qb-rough)" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${qubie(0, 0, 1, mood)}${extra}</g></svg>`;
}

const GLASSES = `<circle cx="-9" cy="-5" r="8" /><circle cx="9" cy="-5" r="8" /><path d="M-1 -5 H1 M-17 -6 L-25 -9 M17 -6 L25 -9" />`;
const FLOAT_RING = `<path d="M-34 14 Q0 30 34 14" stroke="${HI}" stroke-width="7" /><path d="M-20 19 L-17 25 M0 22 V28 M20 19 L17 25" stroke="#000" stroke-width="3" />`;

// --- Home hero: Qubie says something new each time you poke it -------------

const HERO_LINES = [
  ['happy', 'Hi, I\'m Qubie. I\'m a qubit. Poke me.'],
  ['smug', 'That arrow on the sphere? That\'s me. Drag it, I don\'t mind.'],
  ['unsure', 'I\'m in two minds about everything. It\'s the job.'],
  ['wow', 'Please don\'t stare. I collapse under observation.'],
  ['curious', 'No, I can\'t try every answer at once. Lesson 1 explains.'],
  ['sleepy', 'Some of my cousins are kept colder than outer space. I just work here.'],
  ['happy', 'Hobbies: spinning, interfering, being misquoted in headlines.'],
  ['dizzy', 'Someone applied a gate to me. Give me a moment.'],
  ['smug', 'No signup, no tracking. Nobody is measuring you either.'],
];

export function mountHeroQubie(host) {
  if (!host || host.dataset.mounted) return;
  host.dataset.mounted = '1';
  let i = 0;
  host.innerHTML = `<button type="button" class="hero-qubie-btn" aria-label="Qubie, the course mascot. Press for another line."></button><p class="hero-qubie-say" aria-live="polite"></p>`;
  const btn = host.querySelector('button');
  const say = host.querySelector('p');
  const show = () => {
    const [mood, line] = HERO_LINES[i % HERO_LINES.length];
    btn.innerHTML = qubieIcon(mood);
    say.textContent = line;
    host.classList.remove('pop');
    void host.offsetWidth;
    host.classList.add('pop');
  };
  btn.addEventListener('click', () => { i += 1; show(); });
  show();
}

// --- Home: three myths, drawn ---------------------------------------------

const megaphone = (x, y) => `<g transform="translate(${x} ${y})" stroke="${DIM}"><path d="M0 -8 V8 L34 22 V-22 Z" /><path d="M8 11 L12 28 H22 L18 15" /><path d="M44 -14 L56 -20 M46 0 H60 M44 14 L56 20" /></g>`;

const myth = (claim, mood, reply, extra = '') => frame(`
  ${megaphone(22, 52)}
  ${lines(280, 44, claim, { size: 21, fill: NO, lead: 27 })}
  <path d="M112 ${claim.length > 1 ? 86 : 60} H448" stroke="${NO}" stroke-dasharray="3 9" />
  ${qubie(92, 178, 1.15, mood)}
  ${bubble(302, 172, reply, 132, 176, { size: 18, stroke: HI, w: 290 })}
  ${extra}
`);

export const MYTHS = [
  {
    verdict: 'Myth',
    truth: 'It sets things up so wrong answers cancel and the right one is left standing.',
    alt: 'A megaphone shouts that a quantum computer tries every answer at once. Qubie replies: I wish. I make wrong answers cancel.',
    svg: () => myth(['"It tries every answer', 'at once!"'], 'unsure', ['I wish. I make the wrong', 'answers cancel instead.']),
  },
  {
    verdict: 'Myth',
    truth: 'It is a special tool for a few special jobs. Your laptop keeps its job.',
    alt: 'A megaphone shouts that it is just a much faster laptop. Qubie replies: I am terrible at spreadsheets.',
    svg: () => myth(['"It\'s just a much', 'faster laptop!"'], 'sleepy', ['Ask me to open a', 'spreadsheet. Go on.']),
  },
  {
    verdict: 'Not yet',
    truth: 'Today\'s machines are far too small and noisy. The locks are being changed anyway.',
    alt: 'A megaphone shouts that every password breaks tomorrow. Qubie replies: I can factor 21, on a good day.',
    svg: () => myth(['"Every password', 'breaks tomorrow!"'], 'smug', ['I can factor 21.', 'On a good day.']),
  },
];

export function mythStripHtml() {
  return MYTHS.map(m => `<figure class="myth-card" role="group" aria-label="${m.alt.replace(/"/g, '&quot;')}">
    ${m.svg()}
    <figcaption><span class="myth-verdict">${m.verdict}.</span> ${m.truth}</figcaption>
  </figure>`).join('');
}

// --- Home: a face on each of the two reading modes -------------------------

export function modeIcon(level) {
  return level === 'beginner' ? qubieIcon('happy', FLOAT_RING) : qubieIcon('smug', GLASSES);
}

// --- Quizzes: Qubie reacts to the result ----------------------------------

const PASS_LINES = [
  'Measured, and it came out right.',
  'Nicely done. No error correction needed.',
  'That is what constructive interference looks like.',
  'Correct, and you did not even need a fridge.',
];
const FAIL_LINES = [
  'Close. Have another go, nothing is recorded anywhere.',
  'A bit of noise crept in. Reread the bit you guessed and retry.',
  'Not this time. Even real qubits need a few shots.',
];

export function quizReactionHtml(passed, seed = 0) {
  const set = passed ? PASS_LINES : FAIL_LINES;
  const line = set[Math.abs(seed) % set.length];
  const extra = passed ? sparkle(-34, -34, 0.8) + sparkle(36, -8, 0.6) : '';
  return `<div class="quiz-reaction ${passed ? 'pass' : 'fail'}">${qubieIcon(passed ? 'wow' : 'unsure', extra)}<p>${line}</p></div>`;
}
