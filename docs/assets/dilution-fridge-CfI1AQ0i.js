import{S as e,b as t,d as n,g as r,n as i,t as a,u as o,v as s,w as c}from"./three.module-CsR-9_xa.js";function l(l){l.innerHTML=`
    <div class="lab-container" style="max-width: 100%; margin: 0 auto; padding: 1rem;">
      <h3 style="margin-bottom: 1rem;">Lab L12: Take-Apart Dilution Refrigerator</h3>
      
      <div id="fridge-canvas" style="width: 100%; height: 400px; background: #000; border-radius: 4px; position: relative; touch-action: none; margin-bottom: 1rem;"></div>
      
      <div class="lab-controls" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem;">
        <button id="explode-btn" style="min-height: 44px; padding: 0.75rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; font-family: Archivo, sans-serif;">Explode View</button>
        <button id="collapse-btn" style="min-height: 44px; padding: 0.75rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-family: Archivo, sans-serif;">Collapse</button>
      </div>
      
      <div class="lab-output" style="font-family: 'Courier New', monospace; font-size: 0.85rem;">
        <div id="stage-info" style="margin-bottom: 0.5rem;">
          <strong>Stage:</strong> <span id="stage-name">300 K (Room Temperature)</span><br>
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
  `;let u=l.querySelector(`#fridge-canvas`),d=l.querySelector(`#explode-btn`),f=l.querySelector(`#collapse-btn`),p=l.querySelector(`#stage-name`),m=l.querySelector(`#stage-temp`),h=!1,g=0,_=[{name:`300 K Shield`,temp:`~300 K (~27°C)`,color:6710886,y:0},{name:`50 K Shield`,temp:`~50 K (-223°C)`,color:8947848,y:0},{name:`4 K Shield`,temp:`~4 K (-269°C)`,color:0xaaaaaa,y:0},{name:`Still`,temp:`~0.8 K (-272.4°C)`,color:0xcccccc,y:0},{name:`Cold Plate`,temp:`~0.1 K (-273.05°C)`,color:0xdddddd,y:0},{name:`Mixing Chamber`,temp:`~0.01 K (-273.14°C)`,color:0xeeff41,y:0}],v=new c,y=u.clientWidth/u.clientHeight,b=new t(45,y,.1,1e3);b.position.set(0,5,10),b.lookAt(0,0,0);let x=new a({antialias:!0}),S=Math.min(window.devicePixelRatio||1,2);x.setPixelRatio(S),x.setSize(u.clientWidth,u.clientHeight),x.setClearColor(0),u.appendChild(x.domElement);let C=new i(0xffffff,.6);v.add(C);let w=new n(0xffffff,.4);w.position.set(5,10,5),v.add(w);let T=[];_.forEach((e,t)=>{let n=1.5-t*.2,i=new o(n,n,1.2,32),a=new s({color:e.color}),c=new r(i,a);c.userData={stageIdx:t},c.position.y=-t*1.3,e.y=c.position.y,v.add(c),T.push(c)});let E=!1,D=0,O=0,k=0,A=.3;u.addEventListener(`mousedown`,e=>{E=!0,D=e.clientX,O=e.clientY}),u.addEventListener(`mousemove`,e=>{if(E){let t=e.clientX-D,n=e.clientY-O;k+=t*.01,A+=n*.01,A=Math.max(-Math.PI/2,Math.min(Math.PI/2,A)),D=e.clientX,O=e.clientY}}),u.addEventListener(`mouseup`,()=>E=!1),u.addEventListener(`touchstart`,e=>{e.touches.length===1&&(E=!0,D=e.touches[0].clientX,O=e.touches[0].clientY)}),u.addEventListener(`touchmove`,e=>{if(E&&e.touches.length===1){let t=e.touches[0].clientX-D,n=e.touches[0].clientY-O;k+=t*.01,A+=n*.01,A=Math.max(-Math.PI/2,Math.min(Math.PI/2,A)),D=e.touches[0].clientX,O=e.touches[0].clientY}}),u.addEventListener(`touchend`,()=>E=!1),u.addEventListener(`click`,t=>{let n=u.getBoundingClientRect(),r=(t.clientX-n.left)/n.width*2-1,i=-((t.clientY-n.top)/n.height)*2+1,a=new e;a.setFromCamera({x:r,y:i},b);let o=a.intersectObjects(T);o.length>0&&(g=o[0].object.userData.stageIdx,j())});function j(){let e=_[g];p.textContent=e.name,m.textContent=e.temp}d.addEventListener(`click`,()=>{h=!0,d.disabled=!0,d.style.background=`#333`,d.style.color=`#EEFF41`,f.disabled=!1,f.style.background=`#EEFF41`,f.style.color=`#000`}),f.addEventListener(`click`,()=>{h=!1,d.disabled=!1,d.style.background=`#EEFF41`,d.style.color=`#000`,f.disabled=!0,f.style.background=`#333`,f.style.color=`#EEFF41`});function M(){requestAnimationFrame(M),T.forEach((e,t)=>{let n=h?-t*2.5:-t*1.3;e.position.y+=(n-e.position.y)*.1}),b.position.x=10*Math.sin(A)*Math.sin(k),b.position.y=10*Math.cos(A)+2,b.position.z=10*Math.sin(A)*Math.cos(k),b.lookAt(0,0,0),x.render(v,b)}new ResizeObserver(()=>{let e=u.clientWidth,t=u.clientHeight;b.aspect=e/t,b.updateProjectionMatrix(),x.setSize(e,t)}).observe(u),j(),M()}export{l as mountDilutionFridgeLab};