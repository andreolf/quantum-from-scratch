import{S as e,_ as t,d as n,g as r,n as i,t as a,u as o,w as s,x as c,y as l}from"./three.module-0pc_7Mgq.js";function u(u){u.innerHTML=`
    <div class="lab-container" style="max-width: 100%; margin: 0 auto; padding: 1rem;">
      <h3 style="margin-bottom: 1rem;">Lab L12: Take-Apart Dilution Refrigerator</h3>
      
      <div class="fridge-layout">
        <div id="fridge-canvas" style="width: 100%; height: 400px; background: #000; border-radius: 4px; position: relative; touch-action: none;"></div>
        <ol class="fridge-ladder" aria-label="Stages, warmest to coldest"></ol>
      </div>
      
      <div class="lab-controls seg-toggle" role="group" aria-label="View">
        <button type="button" id="explode-btn" class="seg-btn" aria-pressed="false">Exploded view</button>
        <button type="button" id="collapse-btn" class="seg-btn" aria-pressed="true" disabled>Collapsed</button>
      </div>
      
      <div class="lab-output" style="font-family: 'Courier New', monospace; font-size: 0.85rem;">
        <div id="stage-info" style="margin-bottom: 0.5rem;">
          <strong>Stage:</strong> <span id="stage-name">300 K Shield</span><br>
          <strong>Temp:</strong> <span id="stage-temp">~300 K (~27°C)</span>
        </div>
        <div style="color: #aaa; font-size: 0.8rem; line-height: 1.4;">
          Tap a stage to see its temperature. Exploded view shows the full cryogenic chain from room temperature to the mixing chamber (~10 mK).
        </div>
        <div style="margin-top: 0.5rem; color: #aaa; font-size: 0.75rem;">
          Source: Oxford Instruments Triton dilution refrigerator specs (approximate temperatures)
        </div>
      </div>
    </div>
  `;let d=u.querySelector(`#fridge-canvas`),f=u.querySelector(`#explode-btn`),p=u.querySelector(`#collapse-btn`),m=u.querySelector(`#stage-name`),h=u.querySelector(`#stage-temp`),g=!1,_=0,v=[{name:`300 K Shield`,temp:`~300 K (~27°C)`,color:6710886,y:0},{name:`50 K Shield`,temp:`~50 K (-223°C)`,color:8947848,y:0},{name:`4 K Shield`,temp:`~4 K (-269°C)`,color:0xaaaaaa,y:0},{name:`Still`,temp:`~0.8 K (-272.4°C)`,color:0xcccccc,y:0},{name:`Cold Plate`,temp:`~0.1 K (-273.05°C)`,color:0xdddddd,y:0},{name:`Mixing Chamber`,temp:`~0.01 K (-273.14°C)`,color:0xeeff41,y:0}],y=new s,b=d.clientWidth/d.clientHeight,x=new c(45,b,.1,1e3);x.position.set(0,5,10),x.lookAt(0,0,0);let S=new a({antialias:!0}),C=Math.min(window.devicePixelRatio||1,2);S.setPixelRatio(C),S.setSize(d.clientWidth,d.clientHeight),S.setClearColor(0),d.appendChild(S.domElement);let w=new i(0xffffff,.6);y.add(w);let T=new n(0xffffff,.4);T.position.set(5,10,5),y.add(T);let E=[];v.forEach((e,n)=>{let r=1.5-n*.2,i=new o(r,r,1.2,32),a=new l({color:e.color}),s=new t(i,a);s.userData={stageIdx:n},s.position.y=-n*1.3,e.y=s.position.y,y.add(s),E.push(s)});let D=!1,O=0,k=0,A=0,j=1.05;d.addEventListener(`mousedown`,e=>{D=!0,O=e.clientX,k=e.clientY}),d.addEventListener(`mousemove`,e=>{if(D){let t=e.clientX-O,n=e.clientY-k;A+=t*.01,j+=n*.01,j=Math.max(-Math.PI/2,Math.min(Math.PI/2,j)),O=e.clientX,k=e.clientY}}),d.addEventListener(`mouseup`,()=>D=!1),d.addEventListener(`touchstart`,e=>{e.touches.length===1&&(D=!0,O=e.touches[0].clientX,k=e.touches[0].clientY)}),d.addEventListener(`touchmove`,e=>{if(D&&e.touches.length===1){let t=e.touches[0].clientX-O,n=e.touches[0].clientY-k;A+=t*.01,j+=n*.01,j=Math.max(-Math.PI/2,Math.min(Math.PI/2,j)),O=e.touches[0].clientX,k=e.touches[0].clientY}}),d.addEventListener(`touchend`,()=>D=!1),d.addEventListener(`click`,t=>{let n=d.getBoundingClientRect(),r=(t.clientX-n.left)/n.width*2-1,i=-((t.clientY-n.top)/n.height)*2+1,a=new e;a.setFromCamera({x:r,y:i},x);let o=a.intersectObjects(E);o.length>0&&(_=o[0].object.userData.stageIdx,N())});let M=u.querySelector(`.fridge-ladder`);M.innerHTML=v.map((e,t)=>`<li><button type="button" data-stage="${t}"><span class="fl-name">${e.name}</span><span class="fl-temp">${e.temp.split(` (`)[0]}</span></button></li>`).join(``),M.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-stage]`);t&&(_=Number(t.dataset.stage),N())});function N(){let e=v[_];M.querySelectorAll(`button`).forEach((e,t)=>{e.classList.toggle(`active`,t===_),e.setAttribute(`aria-pressed`,String(t===_))}),E.forEach((e,t)=>{e.material.emissive.setHex(t===_?2500096:0)}),m.textContent=e.name,h.textContent=e.temp}f.addEventListener(`click`,()=>{g=!0,f.disabled=!0,f.setAttribute(`aria-pressed`,`true`),p.disabled=!1,p.setAttribute(`aria-pressed`,`false`)}),p.addEventListener(`click`,()=>{g=!1,f.disabled=!1,f.setAttribute(`aria-pressed`,`false`),p.disabled=!0,p.setAttribute(`aria-pressed`,`true`)});let P=null;function F(){P=requestAnimationFrame(F),E.forEach((e,t)=>{let n=g?-t*2.5:-t*1.3;e.position.y+=(n-e.position.y)*.1});let e=E[0].position.y+.6,t=E[E.length-1].position.y-.6,n=(e+t)/2,i=(e-t)/2+1.2,a=Math.tan(r.degToRad(x.fov/2)),o=a*x.aspect,s=Math.max(i/a,1.9/o)+1.5;x.position.x=s*Math.sin(j)*Math.sin(A),x.position.y=n+s*Math.cos(j),x.position.z=s*Math.sin(j)*Math.cos(A),x.lookAt(0,n,0),S.render(y,x)}let I=new ResizeObserver(()=>{let e=d.clientWidth,t=d.clientHeight;x.aspect=e/t,x.updateProjectionMatrix(),S.setSize(e,t)});return I.observe(d),N(),F(),()=>{P!==null&&(cancelAnimationFrame(P),P=null),I.disconnect(),S.dispose()}}export{u as mountDilutionFridgeLab};