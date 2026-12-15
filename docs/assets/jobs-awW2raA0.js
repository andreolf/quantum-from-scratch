import{D as e,E as t,c as n}from"./index-Bx_wEcui.js";var r=[[`software`,`Software`],[`hardware`,`Hardware`],[`research`,`Research`],[`security`,`Security`],[`business`,`Everything else`]];function i(e){let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})}var a=e=>`${e.jobs.length} open roles at ${e.companies.length} quantum computing companies, taken daily from each company's own careers page. Last updated ${i(e.updated)}.`,o=`About this list`,s=[`Each role has its own page here with the listing text and a button to apply on the company's site. We are not connected to these companies, take no part in hiring and earn nothing from applications.`,`The kind of role and the level are read from the title, and the country from the place, so some will be wrong. The "quantum knowledge" rating comes from the wording of the listing and is a guess.`,`It covers companies that publish their openings in a form we can read. Large employers such as IBM, Google and Quantinuum run their own careers sites and are not included, and most post-quantum security jobs are at banks, cloud providers and security firms, not at the companies here.`,`Hiring? <a href="#/hire">Add a job or a company</a> for free, or <a href="#/hire">sponsor a role</a> to pin it to the top. Sponsored roles are always labelled.`,`Not sure which kind fits you? <a href="#/engineer">Become a quantum engineer</a> explains each one and the lessons that prepare for it.`],c=[[`intern`,`Internship or student`],[`junior`,`Junior`],[`mid`,`Mid-level`],[`senior`,`Senior`],[`lead`,`Lead or manager`]],l=[[`core`,`Quantum skills at the centre`,`The listing is about quantum work itself: it names several of the topics this course teaches.`],[`helpful`,`Quantum background helps`,`An engineering or research role where the listing touches on quantum topics without being built around them.`],[`none`,`No quantum background asked for`,`The listing does not ask for quantum knowledge. Knowing the basics still helps you work with the people who build the machines.`]],u=[{id:`qec`,label:`Error correction`,phases:[11],re:/error[- ]correct|surface code|\bqec\b|\bdecoders?\b|fault[- ]toleran|logical qubit/i},{id:`noise`,label:`Noise and fidelity`,phases:[10],re:/decoheren|coherence time|gate fidelit|noise model|randomi[sz]ed benchmarking|error mitigation|\bT1\b|\bT2\b/i},{id:`superconducting`,label:`Superconducting qubits`,phases:[12],re:/superconduct|transmon|josephson|dilution refrigerat|cryostat|cryogenic/i},{id:`atoms`,label:`Trapped ions and neutral atoms`,phases:[12],re:/trapped[- ]ion|ion trap|neutral[- ]atom|rydberg|optical tweezer|laser cooling|atomic physics|\bAMO\b/},{id:`photonics`,label:`Photonics`,phases:[12],re:/photonic|single[- ]photon|waveguide|integrated optics/i},{id:`spin`,label:`Spin and silicon qubits`,phases:[12],re:/spin qubit|quantum dot|silicon qubit|carbon nanotube|cat qubit/i},{id:`control`,label:`Qubit control and readout`,phases:[12,4],re:/qubit control|control electronics|pulse (sequence|shaping|level|engineering)|qubit readout|readout (chain|fidelity|electronics)|arbitrary waveform|quantum control/i},{id:`software`,label:`Quantum software stack`,phases:[13,5],re:/qiskit|\bcirq\b|pennylane|openqasm|\bqasm\b|transpil|quantum (compiler|sdk|software|programming|circuit)|circuit (compilation|optimi[sz]ation)/i},{id:`algorithms`,label:`Quantum algorithms`,phases:[7,8,9],re:/quantum algorithm|variational|\bVQE\b|\bQAOA\b|\bshor'?s?\b algorithm|grover|phase estimation|hamiltonian simulation|quantum chemistry|quantum machine learning|resource estimat/i},{id:`crypto`,label:`Post-quantum cryptography`,phases:[14],re:/post[- ]quantum|\bPQC\b|lattice[- ]based|ML-KEM|ML-DSA|\bkyber\b|dilithium|cryptograph/i},{id:`sensing`,label:`Sensing and networking`,phases:[16],re:/quantum sens|atomic clock|magnetomet|quantum network|quantum communication|\bQKD\b|transduc/i},{id:`basics`,label:`Qubits, gates and entanglement`,phases:[3,4,6],re:/\bqubits?\b|quantum gate|entangle|superposition/i}],d=(e,t)=>(e.find(e=>e[0]===t)||[])[1]||``,f=e=>`/jobs/j/${e.id}`;function p(e,t,n=5){let r=t.filter(t=>t.id!==e.id);return{same:r.filter(t=>t.company===e.company).sort((t,n)=>(t.path===e.path?0:1)-(n.path===e.path?0:1)).slice(0,n),similar:r.filter(t=>t.company!==e.company&&t.path===e.path).sort((t,n)=>(t.level===e.level?0:1)-(n.level===e.level?0:1)).slice(0,n)}}function m(e){return[d(r,e.path),d(c,e.level),e.type,e.work&&!(e.work===`Remote`&&/remote/i.test(e.location))?e.work:``,e.salary].filter(Boolean)}function h(e,t){let n=l.find(t=>t[0]===e.quantum)||l[2],r=t?`${e.company} works on ${t.charAt(0).toLowerCase()}${t.slice(1)}.`:``;return{label:n[1],text:`${r} ${n[2]}`.trim()}}var g=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`);function _(e,{testid:t=!1}={}){let n=`${g(e.location)}${e.remote&&!/remote/i.test(e.location||``)?` · Remote`:``}`;return`<li class="jobs-row"${t?` data-testid="job-row"`:``}>
<a class="jobs-title" href="#${f(e)}">${g(e.title)}</a>
<span class="jobs-meta"><strong>${g(e.company)}</strong> · ${n}${e.salary?` · ${g(e.salary)}`:``}</span>
<span class="jobs-side"><span class="jobs-tag">${g(d(r,e.path))}</span>${e.date&&i(e.date)?`<time datetime="${g(e.date)}">${i(e.date)}</time>`:``}</span>
</li>`}function v(e){let t=[];for(let n of u)if((e.topics||[]).includes(n.id))for(let e of n.phases)t.includes(e)||t.push(e);return t.slice(0,5)}function y({job:n,detail:a,builds:o,jobs:s=[],updated:c}){let l=h(n,o),f=u.filter(e=>(n.topics||[]).includes(e.id)),y=v(n),{same:x,similar:S}=p(n,s),C=`<a class="btn btn-primary job-apply" href="${g(n.url)}" target="_blank" rel="noopener" data-testid="job-apply" data-job="${g(n.id)}" data-company="${g(b(n.company))}" data-path="${g(n.path)}" data-level="${g(n.level||``)}" data-quantum="${g(n.quantum||``)}">Apply on ${g(n.company)}'s site <span aria-hidden="true">↗</span></a>`,w=n.date&&i(n.date)?`Posted <time datetime="${g(n.date)}">${i(n.date)}</time>`:``;return`<p class="job-where"><strong>${g(n.company)}</strong> · ${g(n.location)}${n.remote&&!/remote/i.test(n.location||``)?` · Remote`:``}</p>
<ul class="job-facts" aria-label="Key facts">
${m(n).map(e=>`<li>${g(e)}</li>`).join(`
`)}
${w?`<li class="job-posted">${w}</li>`:``}
</ul>
<p class="job-actions">${C}</p>

<section class="job-why" aria-labelledby="job-why-h">
<h2 id="job-why-h">Why this is a quantum job</h2>
<p><strong>${g(l.label)}.</strong> ${g(l.text)}</p>
${f.length?`<p class="job-topics-line">The listing mentions:</p>
<ul class="job-topics">${f.map(e=>`<li>${g(e.label)}</li>`).join(``)}</ul>`:``}
${y.length?`<p class="job-topics-line">Lessons in this course that cover it:</p>
<ul class="job-phases">${y.map(n=>`<li><a href="#/learn/${e(n)}">Phase ${n}: ${g(t[n])}</a></li>`).join(``)}</ul>`:`<p class="job-topics-line">New to the field? <a href="#/learn/${e(0)}">Phase 0: ${g(t[0])}</a> explains what these machines are in plain words.</p>`}
<p class="job-guess">This rating is worked out from the wording of the listing, so treat it as a guess. <a href="#/engineer">What each kind of quantum job asks for</a>.</p>
</section>

<section class="job-listing" aria-labelledby="job-listing-h">
<h2 id="job-listing-h">The listing</h2>
${a&&a.html?`<div class="job-text" data-testid="job-text">${a.html}</div>`:`<p class="job-text-missing">The full text is on ${g(n.company)}'s page.</p>`}
<p class="job-actions">${C}</p>
<p class="job-source">Taken from ${g(n.company)}'s own careers page${c&&i(c)?`, last checked ${i(c)}`:``}. The company's page is the official version, and applications go to the company. We are not connected to ${g(n.company)} and earn nothing from applications.</p>
</section>

${x.length?`<section class="job-more" aria-labelledby="job-same-h">
<h2 id="job-same-h">More roles at ${g(n.company)}</h2>
<ul class="jobs-list">
${x.map(e=>_(e)).join(`
`)}
</ul>
</section>`:``}
${S.length?`<section class="job-more" aria-labelledby="job-similar-h">
<h2 id="job-similar-h">Similar roles at other companies</h2>
<ul class="jobs-list">
${S.map(e=>_(e)).join(`
`)}
</ul>
</section>`:``}
<p class="job-back"><a href="#/jobs/${g(n.path)}">All ${g(d(r,n.path).toLowerCase())} roles</a> · <a href="#/jobs">All quantum jobs</a> · <a href="#/hire">Add a job</a></p>`}function b(e){return String(e).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}var x=Object.fromEntries(r),S=60,C=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),w=null;async function T(){if(!w){let e=await fetch(`/quantum-from-scratch/jobs.json`);if(!e.ok)throw Error(`jobs.json ${e.status}`);w=await e.json()}return w}async function E(e,t){e.innerHTML=`<div class="wrap page-wrap jobs-page job-page"><p class="lede course-intro">Loading the role…</p></div>`;let n;try{n=await T()}catch{n=null}let r=n&&n.jobs.find(e=>e.id===t);if(!r){e.innerHTML=`<div class="wrap page-wrap jobs-page job-page"><h1>This role is no longer listed</h1><p class="lede course-intro">${n?`The company has closed it or filled it.`:`The list could not be loaded. Try again in a moment.`}</p><p><a class="btn btn-primary" href="#/jobs">See all open roles</a></p></div>`;return}let i=null;try{let e=await fetch(`/quantum-from-scratch/jobs-detail/${encodeURIComponent(r.id)}.json`);e.ok&&(i=await e.json())}catch{}let a=(n.companies.find(e=>e.name===r.company)||{}).builds;e.innerHTML=`<div class="wrap page-wrap jobs-page job-page">
    <nav class="job-crumbs" aria-label="Breadcrumb"><a href="#/jobs">Quantum jobs</a> <span aria-hidden="true">›</span> <a href="#/jobs/${C(r.path)}">${C(x[r.path])}</a></nav>
    <h1 tabindex="-1">${C(r.title)}</h1>
    ${y({job:r,detail:i,builds:a,jobs:n.jobs,updated:n.updated})}
  </div>`}async function D(e,t){e.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">Loading the list…</p></div>`;let i;try{i=await T()}catch{e.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">The list could not be loaded. Try again in a moment.</p></div>`;return}let u={path:x[t]?t:`all`,company:``,country:``,level:``,quantum:``,q:``,remote:!1,shown:S},d=(e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)||0)+1);return[...t].sort((e,t)=>t[1]-e[1]||e[0].localeCompare(t[0]))})(i.jobs.flatMap(e=>e.countries||[])),f=(e,t)=>i.jobs.filter(n=>n[e]===t).length,p=e=>i.jobs.filter(t=>t.path===e).length;e.innerHTML=`
    <div class="wrap page-wrap jobs-page">
      <h1>Quantum jobs</h1>
      <p class="lede course-intro">${a(i)}</p>

      <p class="jobs-hire" data-testid="jobs-hire">Hiring? <a href="#/hire">Add a job</a>, <a href="#/hire/company">add a company</a> or <a href="#/hire/sponsor">sponsor a role</a>.</p>

      <div class="jobs-filters">
        <div class="jobs-chips" role="group" aria-label="Kind of role">
          <button type="button" class="jobs-chip" data-path="all">All <span>${i.jobs.length}</span></button>
          ${r.map(([e,t])=>`<button type="button" class="jobs-chip" data-path="${e}">${t} <span>${p(e)}</span></button>`).join(``)}
        </div>
        <div class="jobs-controls">
          <label class="jobs-field"><span>Search</span><input type="search" id="jobs-q" placeholder="Title, company or place" autocomplete="off"></label>
          <label class="jobs-field"><span>Company</span>
            <select id="jobs-company">
              <option value="">All companies</option>
              ${i.companies.map(e=>`<option value="${C(e.name)}">${C(e.name)} (${e.count})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Country</span>
            <select id="jobs-country">
              <option value="">Anywhere</option>
              ${d.map(([e,t])=>`<option value="${C(e)}">${C(e)} (${t})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Level</span>
            <select id="jobs-level">
              <option value="">Any level</option>
              ${c.filter(([e])=>f(`level`,e)).map(([e,t])=>`<option value="${e}">${t} (${f(`level`,e)})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Quantum knowledge</span>
            <select id="jobs-quantum">
              <option value="">Any</option>
              ${l.filter(([e])=>f(`quantum`,e)).map(([e,t])=>`<option value="${e}">${t} (${f(`quantum`,e)})</option>`).join(``)}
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
        <h2 id="jobs-about-h">${o}</h2>
        <ul>
          ${s.map(e=>`<li>${e}</li>`).join(`
          `)}
        </ul>
      </section>
    </div>
  `;let m=t=>e.querySelector(t),h=m(`#jobs-list`),g=m(`#jobs-count`),v=m(`#jobs-more`),y=()=>{let e=u.q.trim().toLowerCase();return i.jobs.filter(t=>(u.path===`all`||t.path===u.path)&&(!u.company||t.company===u.company)&&(!u.country||(t.countries||[]).includes(u.country))&&(!u.level||t.level===u.level)&&(!u.quantum||t.quantum===u.quantum)&&(!u.remote||t.remote)&&(!e||`${t.title} ${t.location} ${t.company}`.toLowerCase().includes(e)))},w=()=>{let t=y();e.querySelectorAll(`.jobs-chip`).forEach(e=>{let t=e.dataset.path===u.path;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,t?`true`:`false`)}),g.textContent=t.length===1?`1 role`:`${t.length} roles`,h.innerHTML=t.length?t.slice(0,u.shown).map(e=>_(e,{testid:!0})).join(``):`<li class="jobs-empty">Nothing matches. Try fewer filters or a different search.</li>`,m(`#jobs-clear`).hidden=!(u.company||u.country||u.level||u.quantum||u.q||u.remote),v.hidden=t.length<=u.shown,v.hidden||(v.textContent=`Show more (${t.length-u.shown} left)`)};e.querySelectorAll(`.jobs-chip`).forEach(e=>e.addEventListener(`click`,()=>{u.path=e.dataset.path,u.shown=S,w(),n(`Jobs filtered`,{filter:`kind`,value:u.path}),history.replaceState(history.state,``,u.path===`all`?`#/jobs`:`#/jobs/${u.path}`)}));let E=!1;m(`#jobs-q`).addEventListener(`input`,e=>{u.q=e.target.value,u.shown=S,w(),!E&&u.q.trim()&&(E=!0,n(`Jobs filtered`,{filter:`search`}))});for(let e of[`company`,`country`,`level`,`quantum`])m(`#jobs-${e}`).addEventListener(`change`,t=>{u[e]=t.target.value,u.shown=S,w(),u[e]&&n(`Jobs filtered`,{filter:e,value:e===`company`?b(u[e]):u[e].toLowerCase()})});m(`#jobs-clear`).addEventListener(`click`,()=>{Object.assign(u,{company:``,country:``,level:``,quantum:``,q:``,remote:!1,shown:S});for(let e of[`q`,`company`,`country`,`level`,`quantum`])m(`#jobs-${e}`).value=``;m(`#jobs-remote`).checked=!1,w()}),m(`#jobs-remote`).addEventListener(`change`,e=>{u.remote=e.target.checked,u.shown=S,w(),u.remote&&n(`Jobs filtered`,{filter:`remote`})}),v.addEventListener(`click`,()=>{u.shown+=S,w()}),w()}typeof document<`u`&&document.addEventListener(`click`,e=>{let t=e.target.closest&&e.target.closest(`a.job-apply`);if(!t)return;let r=t.dataset;n(`Job apply clicked`,{job:r.job,company:r.company,path:r.path,level:r.level,quantum:r.quantum})});export{T as loadJobs,E as renderJob,D as renderJobs};