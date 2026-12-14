import{c as e}from"./index-BrsML_zx.js";var t=`francesco@swissintech.com`,n=`https://formsubmit.co/ajax/${t}`,r=[[`job`,`Add a job`,`You have a quantum role to fill`,`Free. If your company is already on the board, its roles appear by themselves within a day of being posted. If it is not, send the link to the opening and we will add it.`,`Link to the opening, and anything we should know about it.`],[`company`,`Add a company`,`Your company should be on the board`,`Free. We list companies that build quantum computers, the parts and software around them, or post-quantum security. Send the careers page and we will add every open role and keep it in step daily.`,`Link to your careers page, and one line on what the company builds.`],[`sponsor`,`Sponsor a role`,`You want more people to see a role`,`Paid. A sponsored role sits at the top of the list and of its category, with a clear "Sponsored" label. Tell us the role and for how long, and we will reply with a price.`,`Which role, and for how long you would like it at the top.`],[`other`,`Something else`,`Something else`,`A correction to a listing, a role that should come down, a course your team wants to use, press, or an idea that does not fit a box.`,`What do you have in mind?`]],i={title:`Add a job, add a company or sponsor a role`,lede:`The jobs board reads the public careers pages of quantum companies every day. Being listed is free. If you are hiring, here is how to get your roles in front of people learning the field.`,freeTitle:`What stays free`,free:[`Being listed. Roles are read from each company's own careers page and link back to it to apply.`,`Corrections. If a listing is wrong, out of date or should not be here, say so and it is fixed.`,`The course itself, for everyone.`],paid:`Sponsored roles are always labelled as sponsored. They never change which companies are listed, how a role is rated or what the course teaches.`},a=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`);function o({kind:e=`job`}={}){let n=i,o=(r.find(([t])=>t===e)||r[0])[4];return`<div class="hire-kinds">
${r.map(([e,,t,n])=>`<section class="hire-kind" id="hire-kind-${e}" aria-labelledby="hire-kind-${e}-h">
<h2 id="hire-kind-${e}-h">${a(t)}</h2>
<p>${a(n)}</p>
</section>`).join(`
`)}
</div>
<form class="hire-form" id="hire-form" data-testid="hire-form" novalidate onsubmit="return false">
<h2 id="hire-form-h">Write to us</h2>
<div class="hire-seg" role="group" aria-label="What is this about?">
${r.map(([t,n])=>`<button type="button" class="jobs-chip${t===e?` active`:``}" data-kind="${t}" aria-pressed="${t===e}">${a(n)}</button>`).join(`
`)}
</div>
<label class="jobs-field"><span>Your email</span><input type="email" id="hire-email" name="email" required placeholder="you@company.com" autocomplete="email"></label>
<label class="jobs-field"><span>Company</span><input type="text" id="hire-company" name="company" maxlength="120" placeholder="Acme Quantum" autocomplete="organization"></label>
<label class="jobs-field"><span>Link <em>(the opening or your careers page)</em></span><input type="url" id="hire-link" name="link" maxlength="300" placeholder="https://"></label>
<label class="jobs-field"><span>Message</span><textarea id="hire-message" name="message" rows="5" maxlength="4000" required placeholder="${a(o)}"></textarea></label>
<label class="hire-trap" aria-hidden="true">Leave this empty <input type="text" id="hire-honey" name="_honey" tabindex="-1" autocomplete="off"></label>
<button type="submit" class="btn btn-primary" id="hire-send" data-testid="hire-send">Send message</button>
<p class="hire-note" id="hire-note">Sent by email to <a href="mailto:${t}">${t}</a> through FormSubmit, a form-to-email service. You can also write to that address directly.</p>
<p class="hire-ok" id="hire-ok" role="status" hidden>Message sent. We will reply to your email.</p>
<p class="hire-err" id="hire-err" role="alert" hidden></p>
</form>
<section class="jobs-about" aria-labelledby="hire-free-h">
<h2 id="hire-free-h">${a(n.freeTitle)}</h2>
<ul>
${n.free.map(e=>`<li>${a(e)}</li>`).join(`
`)}
</ul>
<p class="hire-paid">${a(n.paid)}</p>
</section>
<p class="job-back"><a href="#/jobs">All quantum jobs</a> · <a href="#/engineer">Become a quantum engineer</a></p>`}var s=[`email`,`company`,`link`,`message`],c=typeof window<`u`&&window.__hireTimeoutMs||15e3,l=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function u(a,u){let d=r.some(([e])=>e===u)?u:`job`,f={};for(let e of s){let t=document.getElementById(`hire-${e}`);t&&`value`in t&&(f[e]=t.value)}a.innerHTML=`
    <div class="wrap page-wrap jobs-page hire-page">
      <h1 tabindex="-1">${i.title}</h1>
      <p class="lede course-intro">${i.lede}</p>
      ${o({kind:d})}
    </div>`;let p=e=>a.querySelector(e),m=p(`#hire-form`),h=p(`#hire-ok`),g=p(`#hire-err`),_=p(`#hire-send`);for(let e of s)f[e]&&(p(`#hire-${e}`).value=f[e]);let v=e=>{g.textContent=e,g.hidden=!1},y=({label:e,company:n,link:r,message:i})=>{let a=`[Quantum jobs] ${e}${n?`: ${n}`:``}`,o=[i,r&&`Link: ${r}`,n&&`Company: ${n}`].filter(Boolean).join(`

`);g.innerHTML=`That did not go through. <a id="hire-mailto" href="mailto:${t}?subject=${encodeURIComponent(a)}&body=${encodeURIComponent(o)}">Send it from your email app</a>, with your message already filled in, or write to ${t}.`,g.hidden=!1};m.querySelectorAll(`[data-kind]`).forEach(e=>e.addEventListener(`click`,()=>{d=e.dataset.kind,m.querySelectorAll(`[data-kind]`).forEach(t=>{let n=t===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-pressed`,String(n))}),p(`#hire-message`).placeholder=r.find(([e])=>e===d)[4]})),m.addEventListener(`submit`,async t=>{t.preventDefault(),h.hidden=!0,g.hidden=!0;let i=e=>p(`#hire-${e}`).value.trim(),a=i(`email`),o=i(`company`),s=i(`link`),u=i(`message`);if(!l.test(a)){v(`Add an email address we can reply to.`),p(`#hire-email`).focus();return}if(s&&!/^https?:\/\/\S+\.\S+/.test(s)){v(`The link should start with https://`),p(`#hire-link`).focus();return}if(u.length<10){v(`Add a line or two about what you need.`),p(`#hire-message`).focus();return}if(i(`honey`)){h.hidden=!1,m.reset();return}let f=r.find(([e])=>e===d)[1];_.disabled=!0,_.textContent=`Sending…`;let b=new AbortController,x=setTimeout(()=>b.abort(),c);try{let t=await fetch(n,{method:`POST`,signal:b.signal,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({about:f,email:a,company:o,link:s,message:u,_subject:`[Quantum jobs] ${f}${o?`: ${o}`:``}`,_replyto:a,_captcha:`false`,_template:`table`})}),r=await t.json();if(!t.ok||r.success!==!0&&r.success!==`true`)throw Error(`not sent`);h.hidden=!1,p(`#hire-note`).hidden=!0,m.reset(),e(`Hire form sent`,{kind:d})}catch{y({label:f,company:o,link:s,message:u}),e(`Hire form failed`,{kind:d})}finally{clearTimeout(x),_.disabled=!1,_.textContent=`Send message`}})}export{u as renderHire};