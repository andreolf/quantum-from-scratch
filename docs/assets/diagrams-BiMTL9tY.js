import{E as e,a as t,i as n}from"./index-iSkj1SPN.js";function r(r){let i=new Map;for(let e of t){let t=Number(e.lessons[0].slice(1,3));i.has(t)||i.set(t,[]),i.get(t).push(e)}let a=e=>` <span class="diagram-lessons">${e.lessons.map(e=>`<a href="#/learn/${e}">Lesson ${e.slice(1,3).replace(/^0/,``)}.${e.slice(5).replace(/^0/,``)}</a>`).join(` `)}</span>`;r.innerHTML=`
    <div class="wrap page-wrap diagrams-page">
      <h1>Diagrams</h1>
      <p class="lede course-intro">${t.length} hand-drawn pictures from the course, with real numbers and their sources. Tap one to open it full size, or follow the link to the lesson it comes from.</p>
      ${[...i.entries()].sort((e,t)=>e[0]-t[0]).map(([t,r])=>`
        <section class="diagram-group" aria-labelledby="diagrams-p${t}">
          <h2 id="diagrams-p${t}">Phase ${t}: ${e[t]||``}</h2>
          <div class="diagram-grid" data-testid="diagram-grid">
            ${r.map(e=>n(e,a(e))).join(``)}
          </div>
        </section>`).join(``)}
    </div>
  `}export{r as renderDiagrams};