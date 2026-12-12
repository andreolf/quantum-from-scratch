import{D as e,E as t,T as n}from"./index-DCr6UF5V.js";import{loadJobs as r}from"./jobs-DNuUNknE.js";var i=[`Orientation`,`Complex numbers`,`Linear algebra`,`One qubit`,`Single-qubit gates`,`Many qubits and circuits`,`Entanglement`,`Interference and first algorithms`,`Grover's search`,`QFT, phase estimation and Shor`,`Noise and decoherence`,`Error correction`,`Hardware`,`The quantum software stack`,`Quantum and cryptography`,`Capstone`,`Electives`],a=[0,1,2,3,4,5,6,7,8,9],o=[{id:`software`,title:`Quantum software engineer`,does:`Builds the tools everyone else uses: circuit libraries, compilers that turn a circuit into something a machine can run, simulators, and the cloud services that queue jobs on real hardware.`,asks:`Strong ordinary software skills first, usually Python and often C++ or Rust, plus work people can see, such as contributions to Qiskit, Cirq or PennyLane. A PhD helps but is often not required.`,phases:[13,10,15],lessons:[[`p13-l07`,`The compilation stack`],[`p13-l08`,`Transpilation`],[`p13-l11`,`Where Rust and C++ show up`]],reach:`The closest fit. After the course you can write and run circuits in the main toolkits and follow what a compiler does to them. What is left is building something of your own and showing it.`},{id:`hardware`,title:`Quantum hardware engineer`,does:`Builds and runs the machines: designing chips or traps, wiring up control electronics, keeping a refrigerator near absolute zero, and calibrating qubits so they behave.`,asks:`Normally a Master's or PhD in physics or electrical engineering, plus hands-on lab experience.`,phases:[10,11,12],lessons:[[`p12-l02`,`Superconducting qubits`],[`p12-l04`,`Control electronics and wiring`],[`p12-l11`,`Comparing platforms honestly`]],reach:`The course gives you the map: how each kind of machine works, why it is noisy and how to read a hardware announcement. It cannot give you lab experience, which is what these jobs hire for.`},{id:`research`,title:`Algorithm or error-correction researcher`,does:`Works out new algorithms, better error-correcting codes and how many qubits a real problem would need. Mostly at universities, national labs and the research groups of large companies.`,asks:`A PhD is normally required.`,phases:[7,8,9,11,16],lessons:[[`p09-l11`,`Shor's algorithm`],[`p11-l08`,`The surface code`],[`p16-l06`,`Magic states and lattice surgery`]],reach:`Enough to read the introduction of a research paper and know what it is claiming, and to decide whether a degree in this is for you. It is not research training.`},{id:`security`,title:`Post-quantum security engineer`,does:`Moves software off the encryption a large quantum computer could break and onto the new standards: finding where the old algorithms are used, then replacing them without breaking anything.`,asks:`This is a security and software job, not a physics one. Expect to need experience with cryptography libraries, protocols such as TLS, and large codebases.`,phases:[9,14,15],lessons:[[`p14-l12`,`Harvest now, decrypt later`],[`p14-l15`,`The NIST standards`],[`p14-l16`,`Migration for software teams`]],reach:`The work that exists today, with no quantum computer needed. The course explains what breaks, what replaces it and how a migration is planned. You bring the security engineering.`}];function s(t){let r=n.get(`completedLessons`)||{},i=t.flatMap(t=>e(t));return{total:i.length,done:i.filter(e=>r[e]).length}}function c(e,t){let{total:n,done:r}=s(e);return`
    <div class="eng-meter" data-testid="eng-meter">
      <div class="eng-meter-row"><span>${t}</span><span>${r} of ${n} lessons</span></div>
      <div class="eng-meter-track" role="img" aria-label="${r} of ${n} lessons done"><div class="eng-meter-fill" style="width:${n?Math.round(r/n*100):0}%"></div></div>
    </div>`}var l=e=>`<li><a href="#/learn/${t(e)}">Phase ${e}: ${i[e]}</a>${e===16?` <span class="eng-optional">optional</span>`:``}</li>`;function u(e){e.innerHTML=`
    <div class="wrap page-wrap engineer-page">
      <h1>Become a quantum engineer</h1>
      <p class="lede course-intro">Four kinds of job exist around quantum computers today. Here is what each one does, what employers usually ask for, and which parts of this course prepare you for it.</p>

      <section class="eng-core" aria-labelledby="eng-core-h">
        <h2 id="eng-core-h">Everyone starts with the same core</h2>
        <p>Phases 0 to 9 are the shared foundation: the maths, qubits, gates, circuits, entanglement and the main algorithms. Every role below assumes them.</p>
        ${c(a,`Your progress on the core`)}
        <a href="#/course" class="btn btn-small">See all phases</a>
      </section>

      <div class="eng-roles">
        ${o.map(e=>`
          <section class="eng-role" id="role-${e.id}" data-testid="eng-role" aria-labelledby="role-${e.id}-h">
            <h2 id="role-${e.id}-h">${e.title}</h2>
            <h3>What you do</h3>
            <p>${e.does}</p>
            <h3>What job postings usually ask for</h3>
            <p>${e.asks}</p>
            <h3>How far this course takes you</h3>
            <p>${e.reach}</p>
            <h3>Phases that matter most</h3>
            <ul class="eng-phases">${e.phases.map(l).join(``)}</ul>
            <p class="eng-lessons">Start with: ${e.lessons.map(([e,t])=>`<a href="#/learn/${e}">${t}</a>`).join(`, `)}</p>
            ${c(e.phases,`Your progress on these phases`)}
            <a href="#/jobs/${e.id}" class="btn btn-small eng-jobs" data-jobs-path="${e.id}">See open roles</a>
          </section>`).join(``)}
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
  `,r().then(t=>{e.querySelectorAll(`[data-jobs-path]`).forEach(e=>{let n=t.jobs.filter(t=>t.path===e.dataset.jobsPath).length;e.textContent=n===1?`See 1 open role`:`See ${n} open roles`})}).catch(()=>{})}export{u as renderEngineer};