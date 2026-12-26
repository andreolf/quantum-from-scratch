import{D as e,E as t,O as n,c as r}from"./index-BdJfbHb9.js";var i=[[`software`,`Software`],[`hardware`,`Hardware`],[`research`,`Research`],[`security`,`Security`],[`marketing`,`Marketing and sales`],[`product`,`Product and projects`],[`business`,`Everything else`]];function a(e){let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})}var o=e=>`${e.jobs.length} open roles at ${e.companies.length} quantum computing companies, taken daily from each company's own careers page. Last updated ${a(e.updated)}.`,s=()=>`<aside class="jobs-course" data-testid="jobs-course" aria-label="Free course">
<p><strong>New to quantum computing?</strong> This site is also a free course: ${e} short lessons that start from zero and reach the topics these roles ask for. No sign-up.</p>
<p class="jobs-course-links"><a class="btn btn-primary btn-small jobs-course-link" data-to="lesson" data-from="list" href="#/learn/${n(0)}">Start lesson 1</a> <a class="jobs-course-link" data-to="course" data-from="list" href="#/course">See the whole course</a></p>
</aside>`,c=`About this list`,l=[`Each role has its own page here with the listing text and a button to apply on the company's site. We are not connected to these companies, take no part in hiring and earn nothing from applications.`,`The kind of role and the level are read from the title, and the country from the place, so some will be wrong. The "quantum knowledge" rating comes from the wording of the listing and is a guess.`,`It covers companies that publish their openings in a form we can read. Large employers such as IBM, Google and Quantinuum run their own careers sites and are not included, and most post-quantum security jobs are at banks, cloud providers and security firms, not at the companies here.`,`Hiring? <a href="#/hire">Add a job or a company</a> for free, or <a href="#/hire">sponsor a role</a> to pin it to the top. Sponsored roles are always labelled.`,`Not sure which kind fits you? <a href="#/engineer">Become a quantum engineer</a> explains each one and the lessons that prepare for it.`],u=[[`intern`,`Internship or student`],[`junior`,`Junior`],[`mid`,`Mid-level`],[`senior`,`Senior`],[`lead`,`Lead or manager`]],d=[[`core`,`Quantum skills at the centre`,`The listing is about quantum work itself: it names several of the topics this course teaches.`],[`helpful`,`Quantum background helps`,`An engineering or research role where the listing touches on quantum topics without being built around them.`],[`none`,`No quantum background asked for`,`The listing does not ask for quantum knowledge. Knowing the basics still helps you work with the people who build the machines.`]],f=[{id:`qec`,label:`Error correction`,phases:[11],re:/error[- ]correct|surface code|\bqec\b|\bdecoders?\b|fault[- ]toleran|logical qubit/i},{id:`noise`,label:`Noise and fidelity`,phases:[10],re:/decoheren|coherence time|gate fidelit|noise model|randomi[sz]ed benchmarking|error mitigation|\bT1\b|\bT2\b/i},{id:`superconducting`,label:`Superconducting qubits`,phases:[12],re:/superconduct|transmon|josephson|dilution refrigerat|cryostat|cryogenic/i},{id:`atoms`,label:`Trapped ions and neutral atoms`,phases:[12],re:/trapped[- ]ion|ion trap|neutral[- ]atom|rydberg|optical tweezer|laser cooling|atomic physics|\bAMO\b/},{id:`photonics`,label:`Photonics`,phases:[12],re:/photonic|single[- ]photon|waveguide|integrated optics/i},{id:`spin`,label:`Spin and silicon qubits`,phases:[12],re:/spin qubit|quantum dot|silicon qubit|carbon nanotube|cat qubit/i},{id:`control`,label:`Qubit control and readout`,phases:[12,4],re:/qubit control|control electronics|pulse (sequence|shaping|level|engineering)|qubit readout|readout (chain|fidelity|electronics)|arbitrary waveform|quantum control/i},{id:`software`,label:`Quantum software stack`,phases:[13,5],re:/qiskit|\bcirq\b|pennylane|openqasm|\bqasm\b|transpil|quantum (compiler|sdk|software|programming|circuit)|circuit (compilation|optimi[sz]ation)/i},{id:`algorithms`,label:`Quantum algorithms`,phases:[7,8,9],re:/quantum algorithm|variational|\bVQE\b|\bQAOA\b|\bshor'?s?\b algorithm|grover|phase estimation|hamiltonian simulation|quantum chemistry|quantum machine learning|resource estimat/i},{id:`crypto`,label:`Post-quantum cryptography`,phases:[14],re:/post[- ]quantum|\bPQC\b|lattice[- ]based|ML-KEM|ML-DSA|\bkyber\b|dilithium|cryptograph/i},{id:`sensing`,label:`Sensing and networking`,phases:[16],re:/quantum sens|atomic clock|magnetomet|quantum network|quantum communication|\bQKD\b|transduc/i},{id:`basics`,label:`Qubits, gates and entanglement`,phases:[3,4,6],re:/\bqubits?\b|quantum gate|entangle|superposition/i}],p=(e,t)=>(e.find(e=>e[0]===t)||[])[1]||``,m=e=>`/jobs/j/${e.id}`;function h(e,t,n=5){let r=t.filter(t=>t.id!==e.id);return{same:r.filter(t=>t.company===e.company).sort((t,n)=>(t.path===e.path?0:1)-(n.path===e.path?0:1)).slice(0,n),similar:r.filter(t=>t.company!==e.company&&t.path===e.path).sort((t,n)=>(t.level===e.level?0:1)-(n.level===e.level?0:1)).slice(0,n)}}function g(e){return[p(i,e.path),p(u,e.level),e.type,e.work&&!(e.work===`Remote`&&/remote/i.test(e.location))?e.work:``,e.salary].filter(Boolean)}function _(e,t){let n=d.find(t=>t[0]===e.quantum)||d[2],r=t?`${e.company} works on ${t.charAt(0).toLowerCase()}${t.slice(1)}.`:``;return{label:n[1],text:`${r} ${n[2]}`.trim()}}var v=[],y=e=>typeof e==`string`?e:new Date(e).toISOString().slice(0,10),b=()=>typeof window<`u`&&Array.isArray(window.__qfsSponsored)?window.__qfsSponsored:v;function x(e=b(),t=new Date){let n=y(t);return new Set(e.filter(e=>e&&e.id&&/^\d{4}-\d{2}-\d{2}$/.test(e.until||``)&&e.until>=n).map(e=>e.id))}var S=(e,t=x())=>t.has(e.id);function C(e,t=x()){return t.size?[...e.filter(e=>t.has(e.id)),...e.filter(e=>!t.has(e.id))]:e}var w=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`);function T(e,{testid:t=!1}={}){let n=`${w(e.location)}${e.remote&&!/remote/i.test(e.location||``)?` · Remote`:``}`,r=S(e);return`<li class="jobs-row${r?` jobs-row-sponsored`:``}"${t?` data-testid="job-row"`:``}>
<a class="jobs-title" href="#${m(e)}">${w(e.title)}</a>
<span class="jobs-meta"><strong>${w(e.company)}</strong> · ${n}${e.salary?` · ${w(e.salary)}`:``}</span>
<span class="jobs-side">${r?`<span class="jobs-tag jobs-sponsored">Sponsored</span>`:``}<span class="jobs-tag">${w(p(i,e.path))}</span>${e.date&&a(e.date)?`<time datetime="${w(e.date)}">${a(e.date)}</time>`:``}</span>
</li>`}function E(e){let t=[];for(let n of f)if((e.topics||[]).includes(n.id))for(let e of n.phases)t.includes(e)||t.push(e);return t.slice(0,5)}function D({job:e,detail:r,builds:o,jobs:s=[],updated:c}){let l=_(e,o),u=f.filter(t=>(e.topics||[]).includes(t.id)),d=E(e),{same:m,similar:v}=h(e,s),y=S(e),b=`<a class="btn btn-primary job-apply" href="${w(e.url)}" target="_blank" rel="noopener" data-testid="job-apply" data-job="${w(e.id)}" data-company="${w(O(e.company))}" data-path="${w(e.path)}" data-level="${w(e.level||``)}" data-quantum="${w(e.quantum||``)}"${y?` data-sponsored="yes"`:``}>Apply on ${w(e.company)}'s site <span aria-hidden="true">↗</span></a>`,x=e.date&&a(e.date)?`Posted <time datetime="${w(e.date)}">${a(e.date)}</time>`:``;return`<p class="job-where"><strong>${w(e.company)}</strong> · ${w(e.location)}${e.remote&&!/remote/i.test(e.location||``)?` · Remote`:``}</p>
<ul class="job-facts" aria-label="Key facts">
${y?`<li class="job-sponsored" data-testid="job-sponsored">Sponsored</li>`:``}
${g(e).map(e=>`<li>${w(e)}</li>`).join(`
`)}
${x?`<li class="job-posted">${x}</li>`:``}
</ul>
<p class="job-actions">${b}</p>

<section class="job-why" aria-labelledby="job-why-h">
<h2 id="job-why-h">Why this is a quantum job</h2>
<p><strong>${w(l.label)}.</strong> ${w(l.text)}</p>
${u.length?`<p class="job-topics-line">The listing mentions:</p>
<ul class="job-topics">${u.map(e=>`<li>${w(e.label)}</li>`).join(``)}</ul>`:``}
${d.length?`<p class="job-topics-line">Lessons in this course that cover it:</p>
<ul class="job-phases">${d.map(e=>`<li><a class="jobs-course-link" data-to="lesson" data-from="job" href="#/learn/${n(e)}">Phase ${e}: ${w(t[e])}</a></li>`).join(``)}</ul>`:`<p class="job-topics-line">New to the field? <a class="jobs-course-link" data-to="lesson" data-from="job" href="#/learn/${n(0)}">Phase 0: ${w(t[0])}</a> explains what these machines are in plain words.</p>`}
<p class="job-guess">This rating is worked out from the wording of the listing, so treat it as a guess. <a href="#/engineer">What each kind of quantum job asks for</a>.</p>
</section>

<section class="job-listing" aria-labelledby="job-listing-h">
<h2 id="job-listing-h">The listing</h2>
${r&&r.html?`<div class="job-text" data-testid="job-text">${r.html}</div>`:`<p class="job-text-missing">The full text is on ${w(e.company)}'s page.</p>`}
<p class="job-actions">${b}</p>
<p class="job-source">Taken from ${w(e.company)}'s own careers page${c&&a(c)?`, last checked ${a(c)}`:``}. The company's page is the official version, and applications go to the company. We are not connected to ${w(e.company)} and earn nothing from applications.</p>
</section>

${m.length?`<section class="job-more" aria-labelledby="job-same-h">
<h2 id="job-same-h">More roles at ${w(e.company)}</h2>
<ul class="jobs-list">
${m.map(e=>T(e)).join(`
`)}
</ul>
</section>`:``}
${v.length?`<section class="job-more" aria-labelledby="job-similar-h">
<h2 id="job-similar-h">Similar roles at other companies</h2>
<ul class="jobs-list">
${v.map(e=>T(e)).join(`
`)}
</ul>
</section>`:``}
<p class="job-back"><a href="#/jobs/${w(e.path)}">${w({business:`Everything else`,product:`All product and project roles`}[e.path]||`All ${p(i,e.path).toLowerCase()} roles`)}</a> · <a href="#/jobs">All quantum jobs</a> · <a href="#/hire">Add a job</a></p>`}function O(e){return String(e).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}var k=Object.fromEntries(i),A=60,j=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),M=null;async function N(){if(!M){let e=await fetch(`/quantum-from-scratch/jobs.json`);if(!e.ok)throw Error(`jobs.json ${e.status}`);M=await e.json()}return M}async function P(e,t){e.innerHTML=`<div class="wrap page-wrap jobs-page job-page"><p class="lede course-intro">Loading the role…</p></div>`;let n;try{n=await N()}catch{n=null}let r=n&&n.jobs.find(e=>e.id===t);if(!r){e.innerHTML=`<div class="wrap page-wrap jobs-page job-page"><h1>This role is no longer listed</h1><p class="lede course-intro">${n?`The company has closed it or filled it.`:`The list could not be loaded. Try again in a moment.`}</p><p><a class="btn btn-primary" href="#/jobs">See all open roles</a></p></div>`;return}let i=null;try{let e=await fetch(`/quantum-from-scratch/jobs-detail/${encodeURIComponent(r.id)}.json`);e.ok&&(i=await e.json())}catch{}let a=(n.companies.find(e=>e.name===r.company)||{}).builds;e.innerHTML=`<div class="wrap page-wrap jobs-page job-page">
    <nav class="job-crumbs" aria-label="Breadcrumb"><a href="#/jobs">Quantum jobs</a> <span aria-hidden="true">›</span> <a href="#/jobs/${j(r.path)}">${j(k[r.path])}</a></nav>
    <h1 tabindex="-1">${j(r.title)}</h1>
    ${D({job:r,detail:i,builds:a,jobs:n.jobs,updated:n.updated})}
  </div>`}async function F(e,t){e.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">Loading the list…</p></div>`;let n;try{n=await N()}catch{e.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">The list could not be loaded. Try again in a moment.</p></div>`;return}let a={path:k[t]?t:`all`,company:``,country:``,level:``,quantum:``,q:``,remote:!1,shown:A},f=(e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)||0)+1);return[...t].sort((e,t)=>t[1]-e[1]||e[0].localeCompare(t[0]))})(n.jobs.flatMap(e=>e.countries||[])),p=(e,t)=>n.jobs.filter(n=>n[e]===t).length,m=e=>n.jobs.filter(t=>t.path===e).length;e.innerHTML=`
    <div class="wrap page-wrap jobs-page">
      <h1>Quantum jobs</h1>
      <p class="lede course-intro">${o(n)}</p>

      ${s()}

      <p class="jobs-hire" data-testid="jobs-hire">Hiring? <a href="#/hire">Add a job</a>, <a href="#/hire/company">add a company</a> or <a href="#/hire/sponsor">sponsor a role</a>.</p>

      <div class="jobs-filters">
        <div class="jobs-chips" role="group" aria-label="Kind of role">
          <button type="button" class="jobs-chip" data-path="all">All <span>${n.jobs.length}</span></button>
          ${i.map(([e,t])=>`<button type="button" class="jobs-chip" data-path="${e}">${t} <span>${m(e)}</span></button>`).join(``)}
        </div>
        <div class="jobs-controls">
          <label class="jobs-field"><span>Search</span><input type="search" id="jobs-q" placeholder="Title, company or place" autocomplete="off"></label>
          <label class="jobs-field"><span>Company</span>
            <select id="jobs-company">
              <option value="">All companies</option>
              ${n.companies.map(e=>`<option value="${j(e.name)}">${j(e.name)} (${e.count})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Country</span>
            <select id="jobs-country">
              <option value="">Anywhere</option>
              ${f.map(([e,t])=>`<option value="${j(e)}">${j(e)} (${t})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Level</span>
            <select id="jobs-level">
              <option value="">Any level</option>
              ${u.filter(([e])=>p(`level`,e)).map(([e,t])=>`<option value="${e}">${t} (${p(`level`,e)})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-field"><span>Quantum knowledge</span>
            <select id="jobs-quantum">
              <option value="">Any</option>
              ${d.filter(([e])=>p(`quantum`,e)).map(([e,t])=>`<option value="${e}">${t} (${p(`quantum`,e)})</option>`).join(``)}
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
        <h2 id="jobs-about-h">${c}</h2>
        <ul>
          ${l.map(e=>`<li>${e}</li>`).join(`
          `)}
        </ul>
      </section>
    </div>
  `;let h=t=>e.querySelector(t),g=h(`#jobs-list`),_=h(`#jobs-count`),v=h(`#jobs-more`),y=()=>{let e=a.q.trim().toLowerCase();return n.jobs.filter(t=>(a.path===`all`||t.path===a.path)&&(!a.company||t.company===a.company)&&(!a.country||(t.countries||[]).includes(a.country))&&(!a.level||t.level===a.level)&&(!a.quantum||t.quantum===a.quantum)&&(!a.remote||t.remote)&&(!e||`${t.title} ${t.location} ${t.company}`.toLowerCase().includes(e)))},b=()=>{let t=C(y());e.querySelectorAll(`.jobs-chip`).forEach(e=>{let t=e.dataset.path===a.path;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,t?`true`:`false`)}),_.textContent=t.length===1?`1 role`:`${t.length} roles`,g.innerHTML=t.length?t.slice(0,a.shown).map(e=>T(e,{testid:!0})).join(``):`<li class="jobs-empty">Nothing matches. Try fewer filters or a different search.</li>`,h(`#jobs-clear`).hidden=!(a.company||a.country||a.level||a.quantum||a.q||a.remote),v.hidden=t.length<=a.shown,v.hidden||(v.textContent=`Show more (${t.length-a.shown} left)`)};e.querySelectorAll(`.jobs-chip`).forEach(e=>e.addEventListener(`click`,()=>{a.path=e.dataset.path,a.shown=A,b(),r(`Jobs filtered`,{filter:`kind`,value:a.path}),history.replaceState(history.state,``,a.path===`all`?`#/jobs`:`#/jobs/${a.path}`)}));let x=!1;h(`#jobs-q`).addEventListener(`input`,e=>{a.q=e.target.value,a.shown=A,b(),!x&&a.q.trim()&&(x=!0,r(`Jobs filtered`,{filter:`search`}))});for(let e of[`company`,`country`,`level`,`quantum`])h(`#jobs-${e}`).addEventListener(`change`,t=>{a[e]=t.target.value,a.shown=A,b(),a[e]&&r(`Jobs filtered`,{filter:e,value:e===`company`?O(a[e]):a[e].toLowerCase()})});h(`#jobs-clear`).addEventListener(`click`,()=>{Object.assign(a,{company:``,country:``,level:``,quantum:``,q:``,remote:!1,shown:A});for(let e of[`q`,`company`,`country`,`level`,`quantum`])h(`#jobs-${e}`).value=``;h(`#jobs-remote`).checked=!1,b()}),h(`#jobs-remote`).addEventListener(`change`,e=>{a.remote=e.target.checked,a.shown=A,b(),a.remote&&r(`Jobs filtered`,{filter:`remote`})}),v.addEventListener(`click`,()=>{a.shown+=A,b()}),b()}typeof document<`u`&&document.addEventListener(`click`,e=>{let t=e.target.closest&&e.target.closest(`a.jobs-course-link`);if(t){r(`Jobs course link clicked`,{to:t.dataset.to,from:t.dataset.from});return}let n=e.target.closest&&e.target.closest(`a.job-apply`);if(!n)return;let i=n.dataset;r(`Job apply clicked`,{job:i.job,company:i.company,path:i.path,level:i.level,quantum:i.quantum,...i.sponsored?{sponsored:!0}:{}})});export{N as loadJobs,P as renderJob,F as renderJobs};