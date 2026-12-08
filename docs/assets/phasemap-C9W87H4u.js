import{i as e,n as t,t as n}from"./index-4JGegv5L.js";function r({grid:r,search:i,status:a,bar:o,label:s,reset:c}){let l=()=>{let n=t.get(),c=i.value.toLowerCase().trim(),l=0,u=0;r.innerHTML=e.phases.map(e=>{let t=e.items||[];l+=t.length;let r=t.filter(e=>n.lessons[e.id]?.done).length;return u+=r,!c||e.title.toLowerCase().includes(c)||e.description?.toLowerCase().includes(c)||t.some(e=>e.title.toLowerCase().includes(c))?`
        <div class="phase-card" data-phase="${e.id}">
          <div class="phase-header">
            <div>
              <h3 class="phase-title">Phase ${e.num}: ${e.title}</h3>
              <p class="phase-meta">${t.length} lessons · ${e.release===2?`Coming in Release 2`:`${r}/${t.length} done`}</p>
            </div>
            ${e.release===2?`<span class="phase-badge release-2">Release 2</span>`:``}
          </div>
          ${e.release===1?`
            <div class="lesson-list">
              ${t.map(e=>{let t=n.lessons[e.id]?.done;return`
                  <div class="lesson-item">
                    <a href="#/learn/${e.id}">${e.id} ${e.title}</a>
                    ${t?`<span class="lesson-done">✓</span>`:``}
                  </div>
                `}).join(``)}
            </div>
          `:`<p class="phase-meta">These lessons will be added in Release 2.</p>`}
        </div>
      `:``}).join(``);let d=l>0?u/l*100:0;o.style.width=`${d}%`,s.textContent=`${u} of ${l} lessons done`,a.textContent=c&&r.innerHTML.trim()===``?`No lessons match "${c}"`:c?`Showing results for "${c}"`:``};return i.addEventListener(`input`,n(l,300)),c.addEventListener(`click`,()=>{confirm(`Reset all progress? This cannot be undone.`)&&(t.reset(),l())}),t.on(l),l(),{refresh:l}}export{r as phaseMap};