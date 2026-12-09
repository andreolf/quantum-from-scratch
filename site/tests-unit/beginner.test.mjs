// Beginner pilot (Welcome Day + Grade 1): length, structure, brand and the
// "nothing untaught" rule. Every quiz answer must be stated in the recap bullet
// it points at, and every recap bullet must be taught in the lesson body.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const lessonsDir = path.join(root, 'site/public/lessons');
const pilot = [...Array(7)].map((_, i) => `p00-l0${i + 1}`).concat([...Array(11)].map((_, i) => `p01-l${String(i + 1).padStart(2, '0')}`));
const lessons = Object.fromEntries(pilot.map(id => [id, JSON.parse(fs.readFileSync(path.join(lessonsDir, `${id}.json`), 'utf8'))]));
const grades = JSON.parse(fs.readFileSync(path.join(root, 'beginner/grades.json'), 'utf8'));

const STOP = new Set('a an the and or of to in on at is are be it its it’s this that what which who how why when do does you your for with from by as not no one into than then them they their there was were will would can could just only about after before all any if so up out also more most each other our we me my i’m'.split(' '));
function norm(s) {
  return s.toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[’']/g, '’').replace(/−/g, '-').replace(/°/g, ' ');
}
function tokens(s) {
  return norm(s).split(/[^a-z0-9θπω’%.\-]+/)
    .map(t => t.replace(/^[.\-’]+|[.’%]+$/g, ''))
    .filter(t => t && !STOP.has(t) && (t.length > 1 || /\d/.test(t)));
}
const stem = t => (t.length >= 5 ? t.slice(0, 5) : t);
function coverage(needle, hay) {
  const h = new Set(tokens(hay).map(stem));
  const n = tokens(needle);
  if (!n.length) return 1;
  return n.filter(t => h.has(stem(t))).length / n.length;
}
function words(md) {
  const t = md.replace(/<figure[\s\S]*?<\/figure>/g, ' ').replace(/<div id="[^"]+-lab"><\/div>/g, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/[#*[\]()]/g, ' ');
  return t.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
}
const prose = l => [l.beginnerTitle, l.beginner, ...(l.beginnerRecap || []), ...(l.beginnerQuiz || []).flatMap(q => [q.question, ...q.options, q.explanation])].join('\n');

test('all 18 pilot lessons have Beginner text, a recap and a quiz', () => {
  for (const id of pilot) {
    const l = lessons[id];
    assert.ok(l.beginner && l.beginnerTitle && l.beginnerKicker, `${id} beginner fields`);
    assert.ok(l.beginnerRecap.length >= 3 && l.beginnerRecap.length <= 5, `${id} recap 3 to 5 bullets`);
    assert.ok(l.beginnerQuiz.length >= 3 && l.beginnerQuiz.length <= 5, `${id} quiz 3 to 5 questions`);
    l.beginnerQuiz.forEach((q, i) => {
      assert.ok(q.options.length >= 3 && q.correct >= 0 && q.correct < q.options.length, `${id} q${i + 1} options`);
      assert.ok(q.recap >= 0 && q.recap < l.beginnerRecap.length, `${id} q${i + 1} recap ref`);
      assert.ok(q.explanation, `${id} q${i + 1} explanation`);
    });
  }
});

test('each Beginner lesson is 350 to 600 words', () => {
  for (const id of pilot) {
    const n = words(lessons[id].beginner);
    assert.ok(n >= 350 && n <= 600, `${id} has ${n} words`);
  }
});

test('0% untaught questions: answers are in the recap, the recap is in the lesson', () => {
  const untaught = [];
  let total = 0;
  for (const id of pilot) {
    const l = lessons[id];
    l.beginnerRecap.forEach((b, i) => {
      const c = coverage(b, l.beginner);
      if (c < 0.7) untaught.push(`${id} recap ${i + 1} only ${Math.round(c * 100)}% in body`);
    });
    for (const q of l.beginnerQuiz) {
      total++;
      const c = coverage(q.options[q.correct], l.beginnerRecap[q.recap]);
      if (c < 0.8) untaught.push(`${id} "${q.question}" answer only ${Math.round(c * 100)}% in its recap bullet`);
    }
  }
  assert.ok(total >= 54);
  assert.deepEqual(untaught, []);
});

test('end of grade quizzes: 70% pass mark, every question taught in its lesson', () => {
  assert.deepEqual(Object.keys(grades).sort(), ['1', 'welcome']);
  for (const [gid, g] of Object.entries(grades)) {
    assert.equal(g.passMark, 0.7);
    assert.ok(g.questions.length >= 8, `grade ${gid} size`);
    for (const q of g.questions) {
      const l = lessons[q.lesson];
      assert.ok(l, `grade ${gid} lesson ${q.lesson}`);
      assert.ok(l.beginnerQuiz.some(x => x.question === q.question && x.options[x.correct] === q.options[q.correct]), `grade ${gid} "${q.question}" comes from its lesson`);
      assert.ok(coverage(q.options[q.correct], l.beginnerRecap[q.recap]) >= 0.8, `grade ${gid} "${q.question}" is in the recap`);
    }
    const prefix = gid === 'welcome' ? 'p00-' : 'p01-';
    assert.ok(g.questions.every(q => q.lesson.startsWith(prefix)), `grade ${gid} only asks its own grade`);
  }
});

test('hand-drawn brand visuals: at least one sketch per lesson, brand colours only', () => {
  let sketches = 0;
  for (const id of pilot) {
    const figs = lessons[id].beginner.match(/<figure class="qfs-figure qfs-sketch">[\s\S]*?<\/figure>/g) || [];
    assert.ok(figs.length >= 1, `${id} has a sketch`);
    sketches += figs.length;
    for (const f of figs) {
      assert.match(f, /role="img"/); assert.match(f, /aria-label="[^"]{20,}"/); assert.match(f, /Archivo/);
      const cols = new Set((f.match(/#[0-9a-fA-F]{3,6}\b/g) || []).map(c => c.toUpperCase()));
      for (const c of cols) assert.ok(['#EEFF41', '#FFFFFF', '#FFF', '#9A9A9A', '#000', '#000000'].includes(c), `${id} colour ${c}`);
    }
  }
  assert.ok(sketches >= 29);
});

test('character cards: original cast, files exist, myth-busting captions', () => {
  const allowed = ['superposition-guy', 'measurement-guy', 'retired-cat', 'phase-goblin', 'press-release-pete', 'grover-guy', 'pqc-prepper'];
  const seen = new Set();
  for (const id of pilot) {
    for (const m of lessons[id].beginner.matchAll(/<img src="beginner\/characters\/([a-z-]+)\.jpg" alt="([^"]+)"/g)) {
      assert.ok(allowed.includes(m[1]), `${id} unknown character ${m[1]}`);
      assert.ok(fs.existsSync(path.join(root, 'site/public/beginner/characters', `${m[1]}.jpg`)), `${m[1]} image`);
      seen.add(m[1]);
    }
  }
  assert.deepEqual([...seen].sort(), [...allowed].sort());
  const sp = lessons['p00-l02'].beginner;
  assert.match(sp, /I’m one arrow/);
  assert.doesNotMatch(sp, /heads AND tails/i);
});

test('voice rules: no dashes as punctuation, no XP, no coins or memes', () => {
  for (const id of pilot) {
    const t = prose(lessons[id]).replace(/<svg[\s\S]*?<\/svg>/g, '');
    assert.doesNotMatch(t, /[—–]/, `${id} em or en dash`);
    assert.doesNotMatch(t, /\S[ \t]-[ \t]/, `${id} hyphen used as a dash`);
    assert.doesNotMatch(t, /\bXP\b/, `${id} XP`);
    assert.doesNotMatch(t, /bitcoin|ethereum|metamask|crypto ?token|pepe|\bcoin logo/i, `${id} banned reference`);
  }
});
