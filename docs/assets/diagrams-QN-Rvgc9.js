import{a as e,i as t}from"./index-veRyyxIm.js";var n={6:`Entanglement`,7:`Interference and first algorithms`,8:`Grover's search`,9:`QFT, phase estimation and Shor`,10:`Noise and decoherence`,11:`Error correction`,12:`Hardware`,13:`The quantum software stack`,14:`Quantum and cryptography`,15:`Capstone`};function r(r){let i=new Map;for(let e of t){let t=Number(e.lessons[0].slice(1,3));i.has(t)||i.set(t,[]),i.get(t).push(e)}let a=e=>` <span class="diagram-lessons">${e.lessons.map(e=>`<a href="#/learn/${e}">Lesson ${e.slice(1,3).replace(/^0/,``)}.${e.slice(5).replace(/^0/,``)}</a>`).join(` `)}</span>`;r.innerHTML=`
    <div class="wrap page-wrap diagrams-page">
      <h1>Diagrams</h1>
      <p class="lede course-intro">${t.length} hand-drawn pictures from the course, with real numbers and their sources. Tap one to open it full size, or follow the link to the lesson it comes from.</p>
      ${[...i.entries()].sort((e,t)=>e[0]-t[0]).map(([t,r])=>`
        <section class="diagram-group" aria-labelledby="diagrams-p${t}">
          <h2 id="diagrams-p${t}">Phase ${t}: ${n[t]||``}</h2>
          <div class="diagram-grid" data-testid="diagram-grid">
            ${r.map(t=>e(t,a(t))).join(``)}
          </div>
        </section>`).join(``)}
    </div>
  `}export{r as renderDiagrams};