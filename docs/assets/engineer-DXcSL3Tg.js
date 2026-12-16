import{E as e,O as t,T as n,k as r}from"./index-Drtdjf8J.js";import{loadJobs as i}from"./jobs-ixsDwkaU.js";var a=[0,1,2,3,4,5,6,7,8,9],o=[{id:`software`,title:`Quantum software engineer`,does:`Builds the tools everyone else uses: circuit libraries, compilers that turn a circuit into something a machine can run, simulators, and the cloud services that queue jobs on real hardware.`,asks:`Strong ordinary software skills first, usually Python and often C++ or Rust, plus work people can see, such as contributions to Qiskit, Cirq or PennyLane. A PhD helps but is often not required.`,phases:[13,10,15],lessons:[[`p13-l07`,`The compilation stack`],[`p13-l08`,`Transpilation`],[`p13-l11`,`Where Rust and C++ show up`]],reach:`The closest fit. After the course you can write and run circuits in the main toolkits and follow what a compiler does to them. What is left is building something of your own and showing it.`},{id:`hardware`,title:`Quantum hardware engineer`,does:`Builds and runs the machines: designing chips or traps, wiring up control electronics, keeping a refrigerator near absolute zero, and calibrating qubits so they behave.`,asks:`Normally a Master's or PhD in physics or electrical engineering, plus hands-on lab experience.`,phases:[10,11,12],lessons:[[`p12-l02`,`Superconducting qubits`],[`p12-l04`,`Control electronics and wiring`],[`p12-l11`,`Comparing platforms honestly`]],reach:`The course gives you the map: how each kind of machine works, why it is noisy and how to read a hardware announcement. It cannot give you lab experience, which is what these jobs hire for.`},{id:`research`,title:`Algorithm or error-correction researcher`,does:`Works out new algorithms, better error-correcting codes and how many qubits a real problem would need. Mostly at universities, national labs and the research groups of large companies.`,asks:`A PhD is normally required.`,phases:[7,8,9,11,16],lessons:[[`p09-l11`,`Shor's algorithm`],[`p11-l08`,`The surface code`],[`p16-l06`,`Magic states and lattice surgery`]],reach:`Enough to read the introduction of a research paper and know what it is claiming, and to decide whether a degree in this is for you. It is not research training.`},{id:`security`,title:`Post-quantum security engineer`,does:`Moves software off the encryption a large quantum computer could break and onto the new standards: finding where the old algorithms are used, then replacing them without breaking anything.`,asks:`This is a security and software job, not a physics one. Expect to need experience with cryptography libraries, protocols such as TLS, and large codebases.`,phases:[9,14,15],lessons:[[`p14-l12`,`Harvest now, decrypt later`],[`p14-l15`,`The NIST standards`],[`p14-l16`,`Migration for software teams`]],reach:`The work that exists today, with no quantum computer needed. The course explains what breaks, what replaces it and how a migration is planned. You bring the security engineering.`},{id:`business`,title:`Marketing, sales and product roles`,does:`Explains the machines, sells them and decides what gets built next: marketing and communications, sales and partnerships, product and project management. A large share of the openings at quantum companies are of this kind.`,asks:`Experience in the job itself comes first: marketing, enterprise sales or product management, often in deep tech or hardware. A physics degree is rarely asked for, but you are expected to describe the technology accurately to customers who know it well. Technical sales and product roles often want a science or engineering background.`,phases:[0,10,12],lessons:[[`p00-l01`,`What a quantum computer is (and isn't)`],[`p00-l04`,`The hype filter: reading a quantum headline`],[`p12-l11`,`Comparing platforms honestly`]],reach:`Further than on any other path here. Beginner mode is written for this: it gives you the vocabulary, what today's machines can and cannot do, and how to tell a real result from a headline. That is enough to write, sell and plan without overclaiming. You bring the craft of the job.`,jobs:[[`marketing`,`marketing and sales`],[`product`,`product and project`]]}],s=e=>e.jobs||[[e.id,``]],c=(e,t)=>e===null?`See open ${t?`${t} `:``}roles`:`See ${e} open ${t?`${t} `:``}role${e===1?``:`s`}`,l={title:`Become a quantum engineer`,lede:`Five kinds of job exist around quantum computers today. Here is what each one does, what employers usually ask for, and which parts of this course prepare you for it.`,coreTitle:`Everyone starts with the same core`,core:`Phases 0 to 9 are the shared foundation: the maths, qubits, gates, circuits, entanglement and the main algorithms. Every engineering and research role below assumes them; for marketing, sales and product roles the first phase and Beginner mode go a long way.`,does:`What you do`,asks:`What job postings usually ask for`,reach:`How far this course takes you`,phases:`Phases that matter most`,showTitle:`Show what you can do`,show:[`<strong>Build something.</strong> The <a href="#/learn/p15-l01">capstone</a> has you build and explain a circuit of your own. Put it somewhere public.`,`<strong>Contribute.</strong> Qiskit, Cirq and PennyLane are open source and take outside contributions. A merged fix says more than a course badge.`,`<strong>Keep the certificate in proportion.</strong> The <a href="#/learn/p15-l06">certificate</a> shows you finished. It is not a qualification and no employer requires it.`],note:`A caution: "what job postings ask for" comes from reading postings, not from a survey. Requirements differ by company and change quickly, so read current postings for the role you want. More in <a href="#/learn/p15-l05">Where to go next</a>.`};function u(e){let t=n.get(`completedLessons`)||{},i=e.flatMap(e=>r(e));return{total:i.length,done:i.filter(e=>t[e]).length}}function d(e,t){let{total:n,done:r}=u(e);return`
    <div class="eng-meter" data-testid="eng-meter">
      <div class="eng-meter-row"><span>${t}</span><span>${r} of ${n} lessons</span></div>
      <div class="eng-meter-track" role="img" aria-label="${r} of ${n} lessons done"><div class="eng-meter-fill" style="width:${n?Math.round(r/n*100):0}%"></div></div>
    </div>`}var f=n=>`<li><a href="#/learn/${t(n)}">Phase ${n}: ${e[n]}</a>${n===16?` <span class="eng-optional">optional</span>`:``}</li>`;function p(e){e.innerHTML=`
    <div class="wrap page-wrap engineer-page">
      <h1>${l.title}</h1>
      <p class="lede course-intro">${l.lede}</p>

      <section class="eng-core" aria-labelledby="eng-core-h">
        <h2 id="eng-core-h">${l.coreTitle}</h2>
        <p>${l.core}</p>
        ${d(a,`Your progress on the core`)}
        <a href="#/course" class="btn btn-small">See all phases</a>
      </section>

      <div class="eng-roles">
        ${o.map(e=>`
          <section class="eng-role" id="role-${e.id}" data-testid="eng-role" aria-labelledby="role-${e.id}-h">
            <h2 id="role-${e.id}-h">${e.title}</h2>
            <h3>${l.does}</h3>
            <p>${e.does}</p>
            <h3>${l.asks}</h3>
            <p>${e.asks}</p>
            <h3>${l.reach}</h3>
            <p>${e.reach}</p>
            <h3>${l.phases}</h3>
            <ul class="eng-phases">${e.phases.map(f).join(``)}</ul>
            <p class="eng-lessons">Start with: ${e.lessons.map(([e,t])=>`<a href="#/learn/${e}">${t}</a>`).join(`, `)}</p>
            ${d(e.phases,`Your progress on these phases`)}
            <p class="eng-jobs-row">${s(e).map(([e,t])=>`<a href="#/jobs/${e}" class="btn btn-small eng-jobs" data-jobs-path="${e}" data-jobs-word="${t}">${c(null,t)}</a>`).join(` `)}</p>
          </section>`).join(``)}
      </div>

      <section class="eng-show" aria-labelledby="eng-show-h">
        <h2 id="eng-show-h">${l.showTitle}</h2>
        <ul>
          ${l.show.map(e=>`<li>${e}</li>`).join(`
          `)}
        </ul>
      </section>

      <p class="eng-note">${l.note}</p>
    </div>
  `,i().then(t=>{e.querySelectorAll(`[data-jobs-path]`).forEach(e=>{e.textContent=c(t.jobs.filter(t=>t.path===e.dataset.jobsPath).length,e.dataset.jobsWord)})}).catch(()=>{})}export{p as renderEngineer};