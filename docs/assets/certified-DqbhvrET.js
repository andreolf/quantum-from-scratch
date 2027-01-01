import{V as e,_ as t,a as n,g as r,h as i,i as a,v as o,x as s,z as c}from"./index-Dv4BnLEz.js";var l=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`);function u(){let e=location.hash.includes(`?`)?new URLSearchParams(location.hash.slice(location.hash.indexOf(`?`)+1)):new URLSearchParams,t=new URLSearchParams(location.search);return n=>e.get(n)??t.get(n)}async function d(d,f){let p=String(f||``).split(`?`)[0],m=/^stage-\d$/.test(p)?r(p.slice(6)):null;if(!m&&p!==`course`){d.innerHTML=`
      <div class="wrap page-wrap">
        <h1>No such certificate</h1>
        <p>The course has seven stages, each with its own certificate, and one for the whole course.</p>
        <a href="#/course" class="btn btn-primary">See the course</a>
      </div>`;return}let h=u(),g=(h(`name`)||``).trim(),_=h(`code`)||``,v=!1;if(g&&_&&g.length<=100){if(m)v=await n(g,m.id)===_;else{let t=h(`completed`)||``,n=h(`points`)||``;v=/^\d+$/.test(t)&&/^\d+$/.test(n)&&Number(t)>=e&&Number(t)<=195&&await a(g,t,n)===_}}let y=m?t(m,{}):null,b=m?m.title:`Quantum from Scratch`,x=m?`Quantum from Scratch, stage ${m.id} of ${i.length}`:`Complete course (phases 0 to ${c.length-1})`,S=m?`<li>${y.lessonsTotal} lessons</li><li>${y.testsTotal} phase test${y.testsTotal===1?``:`s`} (passed with ≥80%)</li>`:`<li>${e} lessons across ${c.length} phases</li><li>${c.length} phase tests (passed with ≥80%)</li>`,C=t(i[0],{}),w=!!(g||_);d.innerHTML=`
    ${v?`
      <div class="certificate certificate-shared" data-testid="certified-card">
        <div class="cert-border"><div class="cert-content">
          <h1>${m?`Stage Certificate`:`Certificate of Completion`}</h1>
          <div class="cert-learner">${l(g)}</div>
          <div class="cert-title">${l(b)}</div>
          <div class="cert-subtitle">${l(x)}</div>
          <div class="cert-body"><p>This certifies that ${l(g)} has completed:</p><ul>${S}</ul></div>
          <div class="cert-code">Verification code: <strong>${l(_)}</strong></div>
          <div class="cert-footer"><p>Francesco Andreoli</p><p class="cert-link">quantumfromscratch.com</p></div>
        </div></div>
        <div class="cert-storage-info"><p><small>The code matches the name in this link, so the link was not edited. It is a free certificate of completion, not an accredited qualification, and it does not prove who did the work.</small></p></div>
      </div>`:`
      <div class="wrap page-wrap certified-plain">
        <h1>${m?`Stage ${m.id} certificate: ${l(m.title)}`:`Quantum from Scratch course certificate`}</h1>
        ${w?`<p class="verify-error" data-testid="certified-bad">This link does not check out: the code does not match the name. It may have been edited.</p>`:``}
        <p>${m?l(m.promise):`For finishing every lesson and every phase test of the course.`}</p>
        <ul>${S}</ul>
      </div>`}
    <div class="wrap certified-cta" data-testid="certified-cta">
      <h2>${v?`Want one too?`:`Earn it yourself`}</h2>
      <p>Quantum from Scratch is a free quantum computing course with no signup. There are seven stages, each with its own certificate, and the first takes ${o(C.minutes)}.</p>
      <p><a href="#/learn/p00-l01" class="btn btn-primary" data-testid="certified-start">Start lesson 1</a> <a href="#/course" class="btn btn-quiet">See the course</a></p>
    </div>`,s(`Shared certificate viewed`,{certificate:m?`stage ${m.id}`:`course`,valid:v}),d.querySelector(`[data-testid="certified-start"]`).addEventListener(`click`,()=>{s(`Shared certificate start clicked`,{certificate:m?`stage ${m.id}`:`course`})})}export{d as renderCertified};