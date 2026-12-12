var e=[[`software`,`Software`],[`hardware`,`Hardware`],[`research`,`Research`],[`security`,`Security`],[`business`,`Everything else`]],t=Object.fromEntries(e),n=60,r=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),i=null;async function a(){if(!i){let e=await fetch(`/quantum-from-scratch/jobs.json`);if(!e.ok)throw Error(`jobs.json ${e.status}`);i=await e.json()}return i}function o(e){let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})}async function s(i,s){i.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">Loading the list…</p></div>`;let c;try{c=await a()}catch{i.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">The list could not be loaded. Try again in a moment.</p></div>`;return}let l={path:t[s]?s:`all`,company:``,q:``,remote:!1,shown:n},u=e=>c.jobs.filter(t=>t.path===e).length;i.innerHTML=`
    <div class="wrap page-wrap jobs-page">
      <h1>Quantum jobs</h1>
      <p class="lede course-intro">${c.jobs.length} open roles at ${c.companies.length} quantum computing companies, taken from each company's own careers page. Last updated ${o(c.updated)}.</p>

      <div class="jobs-filters">
        <div class="jobs-chips" role="group" aria-label="Kind of role">
          <button type="button" class="jobs-chip" data-path="all">All <span>${c.jobs.length}</span></button>
          ${e.map(([e,t])=>`<button type="button" class="jobs-chip" data-path="${e}">${t} <span>${u(e)}</span></button>`).join(``)}
        </div>
        <div class="jobs-controls">
          <label class="jobs-field"><span>Search</span><input type="search" id="jobs-q" placeholder="Title or place" autocomplete="off"></label>
          <label class="jobs-field"><span>Company</span>
            <select id="jobs-company">
              <option value="">All companies</option>
              ${c.companies.map(e=>`<option value="${r(e.name)}">${r(e.name)} (${e.count})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-check"><input type="checkbox" id="jobs-remote"> Remote only</label>
        </div>
      </div>

      <p class="jobs-count" id="jobs-count" role="status" aria-live="polite"></p>
      <ul class="jobs-list" id="jobs-list" data-testid="jobs-list"></ul>
      <button type="button" class="btn btn-small jobs-more" id="jobs-more" hidden>Show more</button>

      <section class="jobs-about" aria-labelledby="jobs-about-h">
        <h2 id="jobs-about-h">About this list</h2>
        <ul>
          <li>Every link goes to the company's own application page. We are not connected to these companies and take no part in hiring.</li>
          <li>Roles are sorted into kinds by their title alone, so some will be in the wrong group.</li>
          <li>It covers companies that publish their openings in a form we can read. Large employers such as IBM, Google and Quantinuum run their own careers sites and are not included, and most post-quantum security jobs are at banks, cloud providers and security firms, not at the companies here.</li>
          <li>Not sure which kind fits you? <a href="#/engineer">Become a quantum engineer</a> explains each one and the lessons that prepare for it.</li>
        </ul>
      </section>
    </div>
  `;let d=e=>i.querySelector(e),f=d(`#jobs-list`),p=d(`#jobs-count`),m=d(`#jobs-more`),h=()=>{let e=l.q.trim().toLowerCase();return c.jobs.filter(t=>(l.path===`all`||t.path===l.path)&&(!l.company||t.company===l.company)&&(!l.remote||t.remote)&&(!e||`${t.title} ${t.location} ${t.company}`.toLowerCase().includes(e)))},g=()=>{let e=h();i.querySelectorAll(`.jobs-chip`).forEach(e=>{let t=e.dataset.path===l.path;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,t?`true`:`false`)}),p.textContent=e.length===1?`1 role`:`${e.length} roles`,f.innerHTML=e.length?e.slice(0,l.shown).map(e=>`
      <li class="jobs-row" data-testid="job-row">
        <a class="jobs-title" href="${r(e.url)}" target="_blank" rel="noopener">${r(e.title)}</a>
        <span class="jobs-meta"><strong>${r(e.company)}</strong> · ${r(e.location)}${e.remote&&!/remote/i.test(e.location)?` · Remote`:``}</span>
        <span class="jobs-side"><span class="jobs-tag">${t[e.path]}</span>${e.date?`<time datetime="${e.date}">${o(e.date)}</time>`:``}</span>
      </li>`).join(``):`<li class="jobs-empty">Nothing matches. Try a different search or kind of role.</li>`,m.hidden=e.length<=l.shown,m.hidden||(m.textContent=`Show more (${e.length-l.shown} left)`)};i.querySelectorAll(`.jobs-chip`).forEach(e=>e.addEventListener(`click`,()=>{l.path=e.dataset.path,l.shown=n,g(),history.replaceState(history.state,``,l.path===`all`?`#/jobs`:`#/jobs/${l.path}`)})),d(`#jobs-q`).addEventListener(`input`,e=>{l.q=e.target.value,l.shown=n,g()}),d(`#jobs-company`).addEventListener(`change`,e=>{l.company=e.target.value,l.shown=n,g()}),d(`#jobs-remote`).addEventListener(`change`,e=>{l.remote=e.target.checked,l.shown=n,g()}),m.addEventListener(`click`,()=>{l.shown+=n,g()}),g()}export{a as loadJobs,s as renderJobs};