// "Become a quantum engineer": the roles that exist, what each one asks for,
// and which phases of the course prepare for it. The claims about what
// employers ask for follow lesson p15-l05 and are deliberately modest.
import { store } from '../store.js';
import { phaseLessonIds, firstLessonOf } from '../course.js';
import { loadJobs } from './jobs.js';

const PHASE_NAMES = [
  'Orientation', 'Complex numbers', 'Linear algebra', 'One qubit', 'Single-qubit gates', 'Many qubits and circuits',
  'Entanglement', 'Interference and first algorithms', 'Grover\'s search', 'QFT, phase estimation and Shor',
  'Noise and decoherence', 'Error correction', 'Hardware', 'The quantum software stack', 'Quantum and cryptography',
  'Capstone', 'Electives',
];

const CORE_PHASES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const ROLES = [
  {
    id: 'software',
    title: 'Quantum software engineer',
    does: 'Builds the tools everyone else uses: circuit libraries, compilers that turn a circuit into something a machine can run, simulators, and the cloud services that queue jobs on real hardware.',
    asks: 'Strong ordinary software skills first, usually Python and often C++ or Rust, plus work people can see, such as contributions to Qiskit, Cirq or PennyLane. A PhD helps but is often not required.',
    phases: [13, 10, 15],
    lessons: [['p13-l07', 'The compilation stack'], ['p13-l08', 'Transpilation'], ['p13-l11', 'Where Rust and C++ show up']],
    reach: 'The closest fit. After the course you can write and run circuits in the main toolkits and follow what a compiler does to them. What is left is building something of your own and showing it.',
  },
  {
    id: 'hardware',
    title: 'Quantum hardware engineer',
    does: 'Builds and runs the machines: designing chips or traps, wiring up control electronics, keeping a refrigerator near absolute zero, and calibrating qubits so they behave.',
    asks: 'Normally a Master\'s or PhD in physics or electrical engineering, plus hands-on lab experience.',
    phases: [10, 11, 12],
    lessons: [['p12-l02', 'Superconducting qubits'], ['p12-l04', 'Control electronics and wiring'], ['p12-l11', 'Comparing platforms honestly']],
    reach: 'The course gives you the map: how each kind of machine works, why it is noisy and how to read a hardware announcement. It cannot give you lab experience, which is what these jobs hire for.',
  },
  {
    id: 'research',
    title: 'Algorithm or error-correction researcher',
    does: 'Works out new algorithms, better error-correcting codes and how many qubits a real problem would need. Mostly at universities, national labs and the research groups of large companies.',
    asks: 'A PhD is normally required.',
    phases: [7, 8, 9, 11, 16],
    lessons: [['p09-l11', 'Shor\'s algorithm'], ['p11-l08', 'The surface code'], ['p16-l06', 'Magic states and lattice surgery']],
    reach: 'Enough to read the introduction of a research paper and know what it is claiming, and to decide whether a degree in this is for you. It is not research training.',
  },
  {
    id: 'security',
    title: 'Post-quantum security engineer',
    does: 'Moves software off the encryption a large quantum computer could break and onto the new standards: finding where the old algorithms are used, then replacing them without breaking anything.',
    asks: 'This is a security and software job, not a physics one. Expect to need experience with cryptography libraries, protocols such as TLS, and large codebases.',
    phases: [9, 14, 15],
    lessons: [['p14-l12', 'Harvest now, decrypt later'], ['p14-l15', 'The NIST standards'], ['p14-l16', 'Migration for software teams']],
    reach: 'The work that exists today, with no quantum computer needed. The course explains what breaks, what replaces it and how a migration is planned. You bring the security engineering.',
  },
];

function progressOf(phases) {
  const done = store.get('completedLessons') || {};
  const ids = phases.flatMap((p) => phaseLessonIds(p));
  return { total: ids.length, done: ids.filter((id) => done[id]).length };
}

function meter(phases, label) {
  const { total, done } = progressOf(phases);
  const pct = total ? Math.round((done / total) * 100) : 0;
  return `
    <div class="eng-meter" data-testid="eng-meter">
      <div class="eng-meter-row"><span>${label}</span><span>${done} of ${total} lessons</span></div>
      <div class="eng-meter-track" role="img" aria-label="${done} of ${total} lessons done"><div class="eng-meter-fill" style="width:${pct}%"></div></div>
    </div>`;
}

const phaseLink = (p) => `<li><a href="#/learn/${firstLessonOf(p)}">Phase ${p}: ${PHASE_NAMES[p]}</a>${p === 16 ? ' <span class="eng-optional">optional</span>' : ''}</li>`;

export function renderEngineer(container) {
  container.innerHTML = `
    <div class="wrap page-wrap engineer-page">
      <h1>Become a quantum engineer</h1>
      <p class="lede course-intro">Four kinds of job exist around quantum computers today. Here is what each one does, what employers usually ask for, and which parts of this course prepare you for it.</p>

      <section class="eng-core" aria-labelledby="eng-core-h">
        <h2 id="eng-core-h">Everyone starts with the same core</h2>
        <p>Phases 0 to 9 are the shared foundation: the maths, qubits, gates, circuits, entanglement and the main algorithms. Every role below assumes them.</p>
        ${meter(CORE_PHASES, 'Your progress on the core')}
        <a href="#/course" class="btn btn-small">See all phases</a>
      </section>

      <div class="eng-roles">
        ${ROLES.map((r) => `
          <section class="eng-role" id="role-${r.id}" data-testid="eng-role" aria-labelledby="role-${r.id}-h">
            <h2 id="role-${r.id}-h">${r.title}</h2>
            <h3>What you do</h3>
            <p>${r.does}</p>
            <h3>What job postings usually ask for</h3>
            <p>${r.asks}</p>
            <h3>How far this course takes you</h3>
            <p>${r.reach}</p>
            <h3>Phases that matter most</h3>
            <ul class="eng-phases">${r.phases.map(phaseLink).join('')}</ul>
            <p class="eng-lessons">Start with: ${r.lessons.map(([id, t]) => `<a href="#/learn/${id}">${t}</a>`).join(', ')}</p>
            ${meter(r.phases, 'Your progress on these phases')}
            <a href="#/jobs/${r.id}" class="btn btn-small eng-jobs" data-jobs-path="${r.id}">See open roles</a>
          </section>`).join('')}
      </div>

      <section class="eng-show" aria-labelledby="eng-show-h">
        <h2 id="eng-show-h">Show what you can do</h2>
        <ul>
          <li><strong>Build something.</strong> The <a href="#/learn/p15-l01">capstone</a> has you build and explain a circuit of your own. Put it somewhere public.</li>
          <li><strong>Contribute.</strong> Qiskit, Cirq and PennyLane are open source and take outside contributions. A merged fix says more than a course badge.</li>
          <li><strong>Keep the certificate in proportion.</strong> The <a href="#/learn/p15-l06">certificate</a> shows you finished. It is not a qualification and no employer requires it.</li>
        </ul>
      </section>

      <p class="eng-note">A caution: "what job postings ask for" comes from reading postings, not from a survey. Requirements differ by company and change quickly, so read current postings for the role you want. More in <a href="#/learn/p15-l05">Where to go next</a>.</p>
    </div>
  `;
  // Fill in how many openings each path has right now; the links work without it.
  loadJobs().then((data) => {
    container.querySelectorAll('[data-jobs-path]').forEach((a) => {
      const n = data.jobs.filter((j) => j.path === a.dataset.jobsPath).length;
      a.textContent = n === 1 ? 'See 1 open role' : `See ${n} open roles`;
    });
  }).catch(() => {});
}
