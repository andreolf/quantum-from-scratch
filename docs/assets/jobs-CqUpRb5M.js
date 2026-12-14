import{D as e,E as t}from"./index-DdULS7bP.js";var n=[[`software`,`Software`],[`hardware`,`Hardware`],[`research`,`Research`],[`security`,`Security`],[`business`,`Everything else`]];function r(e){let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})}var i=e=>`${e.jobs.length} open roles at ${e.companies.length} quantum computing companies, taken daily from each company's own careers page. Last updated ${r(e.updated)}.`,a=`About this list`,o=[`Each role has its own page here with the listing text and a button to apply on the company's site. We are not connected to these companies, take no part in hiring and earn nothing from applications.`,`The kind of role and the level are read from the title, and the country from the place, so some will be wrong. The "quantum knowledge" rating comes from the wording of the listing and is a guess.`,`It covers companies that publish their openings in a form we can read. Large employers such as IBM, Google and Quantinuum run their own careers sites and are not included, and most post-quantum security jobs are at banks, cloud providers and security firms, not at the companies here.`,`Not sure which kind fits you? <a href="#/engineer">Become a quantum engineer</a> explains each one and the lessons that prepare for it.`],s=[[`intern`,`Internship or student`],[`junior`,`Junior`],[`mid`,`Mid-level`],[`senior`,`Senior`],[`lead`,`Lead or manager`]],c=[[`core`,`Quantum skills at the centre`,`The listing is about quantum work itself: it names several of the topics this course teaches.`],[`helpful`,`Quantum background helps`,`An engineering or research role where the listing touches on quantum topics without being built around them.`],[`none`,`No quantum background asked for`,`The listing does not ask for quantum knowledge. Knowing the basics still helps you work with the people who build the machines.`]],l=[{id:`qec`,label:`Error correction`,phases:[11],re:/error[- ]correct|surface code|\bqec\b|\bdecoders?\b|fault[- ]toleran|logical qubit/i},{id:`noise`,label:`Noise and fidelity`,phases:[10],re:/decoheren|coherence time|gate fidelit|noise model|randomi[sz]ed benchmarking|error mitigation|\bT1\b|\bT2\b/i},{id:`superconducting`,label:`Superconducting qubits`,phases:[12],re:/superconduct|transmon|josephson|dilution refrigerat|cryostat|cryogenic/i},{id:`atoms`,label:`Trapped ions and neutral atoms`,phases:[12],re:/trapped[- ]ion|ion trap|neutral[- ]atom|rydberg|optical tweezer|laser cooling|atomic physics|\bAMO\b/},{id:`photonics`,label:`Photonics`,phases:[12],re:/photonic|single[- ]photon|waveguide|integrated optics/i},{id:`spin`,label:`Spin and silicon qubits`,phases:[12],re:/spin qubit|quantum dot|silicon qubit|carbon nanotube|cat qubit/i},{id:`control`,label:`Qubit control and readout`,phases:[12,4],re:/qubit control|control electronics|pulse (sequence|shaping|level|engineering)|qubit readout|readout (chain|fidelity|electronics)|arbitrary waveform|quantum control/i},{id:`software`,label:`Quantum software stack`,phases:[13,5],re:/qiskit|\bcirq\b|pennylane|openqasm|\bqasm\b|transpil|quantum (compiler|sdk|software|programming|circuit)|circuit (compilation|optimi[sz]ation)/i},{id:`algorithms`,label:`Quantum algorithms`,phases:[7,8,9],re:/quantum algorithm|variational|\bVQE\b|\bQAOA\b|\bshor'?s?\b algorithm|grover|phase estimation|hamiltonian simulation|quantum chemistry|quantum machine learning|resource estimat/i},{id:`crypto`,label:`Post-quantum cryptography`,phases:[14],re:/post[- ]quantum|\bPQC\b|lattice[- ]based|ML-KEM|ML-DSA|\bkyber\b|dilithium|cryptograph/i},{id:`sensing`,label:`Sensing and networking`,phases:[16],re:/quantum sens|atomic clock|magnetomet|quantum network|quantum communication|\bQKD\b|transduc/i},{id:`basics`,label:`Qubits, gates and entanglement`,phases:[3,4,6],re:/\bqubits?\b|quantum gate|entangle|superposition/i}],u=(e,t)=>(e.find(e=>e[0]===t)||[])[1]||``,d=e=>`/jobs/j/${e.id}`;function f(e,t,n=5){let r=t.filter(t=>t.id!==e.id);return{same:r.filter(t=>t.company===e.company).sort((t,n)=>(t.path===e.path?0:1)-(n.path===e.path?0:1)).slice(0,n),similar:r.filter(t=>t.company!==e.company&&t.path===e.path).sort((t,n)=>(t.level===e.level?0:1)-(n.level===e.level?0:1)).slice(0,n)}}function p(e){return[u(n,e.path),u(s,e.level),e.type,e.work&&!(e.work===`Remote`&&/remote/i.test(e.location))?e.work:``,e.salary].filter(Boolean)}function m(e,t){let n=c.find(t=>t[0]===e.quantum)||c[2],r=t?`${e.company} works on ${t.charAt(0).toLowerCase()}${t.slice(1)}.`:``;return{label:n[1],text:`${r} ${n[2]}`.trim()}}var h=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`);function g(e,{testid:t=!1}={}){let i=`${h(e.location)}${e.remote&&!/remote/i.test(e.location||``)?` · Remote`:``}`;return`<li class="jobs-row"${t?` data-testid="job-row"`:``}>
<a class="jobs-title" href="#${d(e)}">${h(e.title)}</a>
<span class="jobs-meta"><strong>${h(e.company)}</strong> · ${i}${e.salary?` · ${h(e.salary)}`:``}</span>
<span class="jobs-side"><span class="jobs-tag">${h(u(n,e.path))}</span>${e.date&&r(e.date)?`<time datetime="${h(e.date)}">${r(e.date)}</time>`:``}</span>
</li>`}function _(e){let t=[];for(let n of l)if((e.topics||[]).includes(n.id))for(let e of n.phases)t.includes(e)||t.push(e);return t.slice(0,5)}function v({job:i,detail:a,builds:o,jobs:s=[],updated:c}){let d=m(i,o),v=l.filter(e=>(i.topics||[]).includes(e.id)),y=_(i),{same:b,similar:x}=f(i,s),S=`<a class="btn btn-primary job-apply" href="${h(i.url)}" target="_blank" rel="noopener" data-testid="job-apply">Apply on ${h(i.company)}'s site <span aria-hidden="true">↗</span></a>`,C=i.date&&r(i.date)?`Posted <time datetime="${h(i.date)}">${r(i.date)}</time>`:``;return`<p class="job-where"><strong>${h(i.company)}</strong> · ${h(i.location)}${i.remote&&!/remote/i.test(i.location||``)?` · Remote`:``}</p>
<ul class="job-facts" aria-label="Key facts">
${p(i).map(e=>`<li>${h(e)}</li>`).join(`
`)}
${C?`<li class="job-posted">${C}</li>`:``}
</ul>
<p class="job-actions">${S}</p>

<section class="job-why" aria-labelledby="job-why-h">
<h2 id="job-why-h">Why this is a quantum job</h2>
<p><strong>${h(d.label)}.</strong> ${h(d.text)}</p>
${v.length?`<p class="job-topics-line">The listing mentions:</p>
<ul class="job-topics">${v.map(e=>`<li>${h(e.label)}</li>`).join(``)}</ul>`:``}
${y.length?`<p class="job-topics-line">Lessons in this course that cover it:</p>
<ul class="job-phases">${y.map(n=>`<li><a href="#/learn/${e(n)}">Phase ${n}: ${h(t[n])}</a></li>`).join(``)}</ul>`:`<p class="job-topics-line">New to the field? <a href="#/learn/${e(0)}">Phase 0: ${h(t[0])}</a> explains what these machines are in plain words.</p>`}
<p class="job-guess">This rating is worked out from the wording of the listing, so treat it as a guess. <a href="#/engineer">What each kind of quantum job asks for</a>.</p>
</section>

<section class="job-listing" aria-labelledby="job-listing-h">
<h2 id="job-listing-h">The listing</h2>
${a&&a.html?`<div class="job-text" data-testid="job-text">${a.html}</div>`:`<p class="job-text-missing">The full text is on ${h(i.company)}'s page.</p>`}
<p class="job-actions">${S}</p>
<p class="job-source">Taken from ${h(i.company)}'s own careers page${c&&r(c)?`, last checked ${r(c)}`:``}. The company's page is the official version, and applications go to the company. We are not connected to ${h(i.company)} and earn nothing from applications.</p>
</section>

${b.length?`<section class="job-more" aria-labelledby="job-same-h">
<h2 id="job-same-h">More roles at ${h(i.company)}</h2>
<ul class="jobs-list">
${b.map(e=>g(e)).join(`
`)}
</ul>
</section>`:``}
${x.length?`<section class="job-more" aria-labelledby="job-similar-h">
<h2 id="job-similar-h">Similar roles at other companies</h2>
<ul class="jobs-list">
${x.map(e=>g(e)).join(`
`)}
</ul>
</section>`:``}
<p class="job-back"><a href="#/jobs/${h(i.path)}">All ${h(u(n,i.path).toLowerCase())} roles</a> · <a href="#/jobs">All quantum jobs</a></p>`}var y=Object.fromEntries(n),b=60,x=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),S=null;async function C(){if(!S){let e=await fetch(`/quantum-from-scratch/jobs.json`);if(!e.ok)throw Error(`jobs.json ${e.status}`);S=await e.json()}return S}async function w(e,t){e.innerHTML=`<div class="wrap page-wrap jobs-page job-page"><p class="lede course-intro">Loading the role…</p></div>`;let n;try{n=await C()}catch{n=null}let r=n&&n.jobs.find(e=>e.id===t);if(!r){e.innerHTML=`<div class="wrap page-wrap jobs-page job-page"><h1>This role is no longer listed</h1><p class="lede course-intro">${n?`The company has closed it or filled it.`:`The list could not be loaded. Try again in a moment.`}</p><p><a class="btn btn-primary" href="#/jobs">See all open roles</a></p></div>`;return}let i=null;try{let e=await fetch(`/quantum-from-scratch/jobs-detail/${encodeURIComponent(r.id)}.json`);e.ok&&(i=await e.json())}catch{}let a=(n.companies.find(e=>e.name===r.company)||{}).builds;e.innerHTML=`<div class="wrap page-wrap jobs-page job-page">
    <nav class="job-crumbs" aria-label="Breadcrumb"><a href="#/jobs">Quantum jobs</a> <span aria-hidden="true">›</span> <a href="#/jobs/${x(r.path)}">${x(y[r.path])}</a></nav>
    <h1 tabindex="-1">${x(r.title)}</h1>
    ${v({job:r,detail:i,builds:a,jobs:n.jobs,updated:n.updated})}
  </div>`}async function T(e,t){e.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">Loading the list…</p></div>`;let r;try{r=await C()}catch{e.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">The list could not be loaded. Try again in a moment.</p></div>`;return}let l={path:y[t]?t:`all`,company:``,country:``,level:``,quantum:``,q:``,remote:!1,shown:b},u=(e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)||0)+1);return[...t].sort((e,t)=>t[1]-e[1]||e[0].localeCompare(t[0]))})(r.jobs.flatMap(e=>e.countries||[])),d=(e,t)=>r.jobs.filter(n=>n[e]===t).length,f=e=>r.jobs.filter(t=>t.path===e).length;e.innerHTML=`
    <div class="wrap page-wrap jobs-page">
      <h1>Quantum jobs</h1>
      <p class="lede course-intro">${i(r)}</p>

      <div class="jobs-filters">
        <div class="jobs-chips" role="group" aria-label="Kind of role">
          <button type="button" class="jobs-chip" data-path="all">All <span>${r.jobs.length}</span></button>
          ${n.map(([e,t])=>`<button type="button" class="jobs-chip" data-path="${e}">${t} <span>${f(e)}</span></button>`).join(``)}
        </div>
        <div class="jobs-controls">
          <label class="jobs-field"><span>Search</span><input type="search" id="jobs-q" placeholder="Title, company or place" autocomplete="off"></label>
          <label class="jobs-field"><span>Company</span>
            <select id="jobs-company">
              <option value="">All companies</option>
              ${r.companies.map(e=>`<option value="${x(e.name)}">${x(e.name)} (${e.count})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Country</span>
            <select id="jobs-country">
              <option value="">Anywhere</option>
              ${u.map(([e,t])=>`<option value="${x(e)}">${x(e)} (${t})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Level</span>
            <select id="jobs-level">
              <option value="">Any level</option>
              ${s.filter(([e])=>d(`level`,e)).map(([e,t])=>`<option value="${e}">${t} (${d(`level`,e)})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Quantum knowledge</span>
            <select id="jobs-quantum">
              <option value="">Any</option>
              ${c.filter(([e])=>d(`quantum`,e)).map(([e,t])=>`<option value="${e}">${t} (${d(`quantum`,e)})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-check"><input type="checkbox" id="jobs-remote"><span>Remote only</span></label>
          <button type="button" class="jobs-clear" id="jobs-clear" hidden>Clear filters</button>
        </div>
      </div>

      <p class="jobs-count" id="jobs-count" role="status" aria-live="polite"></p>
      <ul class="jobs-list" id="jobs-list" data-testid="jobs-list"></ul>
      <button type="button" class="btn btn-small jobs-more" id="jobs-more" hidden>Show more</button>

      <section class="jobs-about" aria-labelledby="jobs-about-h">
        <h2 id="jobs-about-h">${a}</h2>
        <ul>
          ${o.map(e=>`<li>${e}</li>`).join(`
          `)}
        </ul>
      </section>
    </div>
  `;let p=t=>e.querySelector(t),m=p(`#jobs-list`),h=p(`#jobs-count`),_=p(`#jobs-more`),v=()=>{let e=l.q.trim().toLowerCase();return r.jobs.filter(t=>(l.path===`all`||t.path===l.path)&&(!l.company||t.company===l.company)&&(!l.country||(t.countries||[]).includes(l.country))&&(!l.level||t.level===l.level)&&(!l.quantum||t.quantum===l.quantum)&&(!l.remote||t.remote)&&(!e||`${t.title} ${t.location} ${t.company}`.toLowerCase().includes(e)))},S=()=>{let t=v();e.querySelectorAll(`.jobs-chip`).forEach(e=>{let t=e.dataset.path===l.path;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,t?`true`:`false`)}),h.textContent=t.length===1?`1 role`:`${t.length} roles`,m.innerHTML=t.length?t.slice(0,l.shown).map(e=>g(e,{testid:!0})).join(``):`<li class="jobs-empty">Nothing matches. Try fewer filters or a different search.</li>`,p(`#jobs-clear`).hidden=!(l.company||l.country||l.level||l.quantum||l.q||l.remote),_.hidden=t.length<=l.shown,_.hidden||(_.textContent=`Show more (${t.length-l.shown} left)`)};e.querySelectorAll(`.jobs-chip`).forEach(e=>e.addEventListener(`click`,()=>{l.path=e.dataset.path,l.shown=b,S(),history.replaceState(history.state,``,l.path===`all`?`#/jobs`:`#/jobs/${l.path}`)})),p(`#jobs-q`).addEventListener(`input`,e=>{l.q=e.target.value,l.shown=b,S()}),p(`#jobs-company`).addEventListener(`change`,e=>{l.company=e.target.value,l.shown=b,S()});for(let e of[`country`,`level`,`quantum`])p(`#jobs-${e}`).addEventListener(`change`,t=>{l[e]=t.target.value,l.shown=b,S()});p(`#jobs-clear`).addEventListener(`click`,()=>{Object.assign(l,{company:``,country:``,level:``,quantum:``,q:``,remote:!1,shown:b});for(let e of[`q`,`company`,`country`,`level`,`quantum`])p(`#jobs-${e}`).value=``;p(`#jobs-remote`).checked=!1,S()}),p(`#jobs-remote`).addEventListener(`change`,e=>{l.remote=e.target.checked,l.shown=b,S()}),_.addEventListener(`click`,()=>{l.shown+=b,S()}),S()}export{C as loadJobs,w as renderJob,T as renderJobs};