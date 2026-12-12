var e=[[`software`,`Software`],[`hardware`,`Hardware`],[`research`,`Research`],[`security`,`Security`],[`business`,`Everything else`]];function t(e){let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})}var n=e=>`${e.jobs.length} open roles at ${e.companies.length} quantum computing companies, taken from each company's own careers page. Last updated ${t(e.updated)}.`,r=`About this list`,i=[`Every link goes to the company's own application page. We are not connected to these companies and take no part in hiring.`,`Roles are sorted into kinds by their title alone, so some will be in the wrong group.`,`It covers companies that publish their openings in a form we can read. Large employers such as IBM, Google and Quantinuum run their own careers sites and are not included, and most post-quantum security jobs are at banks, cloud providers and security firms, not at the companies here.`,`Not sure which kind fits you? <a href="#/engineer">Become a quantum engineer</a> explains each one and the lessons that prepare for it.`],a=Object.fromEntries(e),o=60,s=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),c=null;async function l(){if(!c){let e=await fetch(`/quantum-from-scratch/jobs.json`);if(!e.ok)throw Error(`jobs.json ${e.status}`);c=await e.json()}return c}async function u(c,u){c.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">Loading the list…</p></div>`;let d;try{d=await l()}catch{c.innerHTML=`<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">The list could not be loaded. Try again in a moment.</p></div>`;return}let f={path:a[u]?u:`all`,company:``,q:``,remote:!1,shown:o},p=e=>d.jobs.filter(t=>t.path===e).length;c.innerHTML=`
    <div class="wrap page-wrap jobs-page">
      <h1>Quantum jobs</h1>
      <p class="lede course-intro">${n(d)}</p>

      <div class="jobs-filters">
        <div class="jobs-chips" role="group" aria-label="Kind of role">
          <button type="button" class="jobs-chip" data-path="all">All <span>${d.jobs.length}</span></button>
          ${e.map(([e,t])=>`<button type="button" class="jobs-chip" data-path="${e}">${t} <span>${p(e)}</span></button>`).join(``)}
        </div>
        <div class="jobs-controls">
          <label class="jobs-field"><span>Search</span><input type="search" id="jobs-q" placeholder="Title or place" autocomplete="off"></label>
          <label class="jobs-field"><span>Company</span>
            <select id="jobs-company">
              <option value="">All companies</option>
              ${d.companies.map(e=>`<option value="${s(e.name)}">${s(e.name)} (${e.count})</option>`).join(``)}
            </select>
          </label>
          <label class="jobs-check"><input type="checkbox" id="jobs-remote"> Remote only</label>
        </div>
      </div>

      <p class="jobs-count" id="jobs-count" role="status" aria-live="polite"></p>
      <ul class="jobs-list" id="jobs-list" data-testid="jobs-list"></ul>
      <button type="button" class="btn btn-small jobs-more" id="jobs-more" hidden>Show more</button>

      <section class="jobs-about" aria-labelledby="jobs-about-h">
        <h2 id="jobs-about-h">${r}</h2>
        <ul>
          ${i.map(e=>`<li>${e}</li>`).join(`
          `)}
        </ul>
      </section>
    </div>
  `;let m=e=>c.querySelector(e),h=m(`#jobs-list`),g=m(`#jobs-count`),_=m(`#jobs-more`),v=()=>{let e=f.q.trim().toLowerCase();return d.jobs.filter(t=>(f.path===`all`||t.path===f.path)&&(!f.company||t.company===f.company)&&(!f.remote||t.remote)&&(!e||`${t.title} ${t.location} ${t.company}`.toLowerCase().includes(e)))},y=()=>{let e=v();c.querySelectorAll(`.jobs-chip`).forEach(e=>{let t=e.dataset.path===f.path;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,t?`true`:`false`)}),g.textContent=e.length===1?`1 role`:`${e.length} roles`,h.innerHTML=e.length?e.slice(0,f.shown).map(e=>`
      <li class="jobs-row" data-testid="job-row">
        <a class="jobs-title" href="${s(e.url)}" target="_blank" rel="noopener">${s(e.title)}</a>
        <span class="jobs-meta"><strong>${s(e.company)}</strong> · ${s(e.location)}${e.remote&&!/remote/i.test(e.location)?` · Remote`:``}</span>
        <span class="jobs-side"><span class="jobs-tag">${a[e.path]}</span>${e.date?`<time datetime="${e.date}">${t(e.date)}</time>`:``}</span>
      </li>`).join(``):`<li class="jobs-empty">Nothing matches. Try a different search or kind of role.</li>`,_.hidden=e.length<=f.shown,_.hidden||(_.textContent=`Show more (${e.length-f.shown} left)`)};c.querySelectorAll(`.jobs-chip`).forEach(e=>e.addEventListener(`click`,()=>{f.path=e.dataset.path,f.shown=o,y(),history.replaceState(history.state,``,f.path===`all`?`#/jobs`:`#/jobs/${f.path}`)})),m(`#jobs-q`).addEventListener(`input`,e=>{f.q=e.target.value,f.shown=o,y()}),m(`#jobs-company`).addEventListener(`change`,e=>{f.company=e.target.value,f.shown=o,y()}),m(`#jobs-remote`).addEventListener(`change`,e=>{f.remote=e.target.checked,f.shown=o,y()}),_.addEventListener(`click`,()=>{f.shown+=o,y()}),y()}export{l as loadJobs,u as renderJobs};