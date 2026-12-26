import{A as e,C as t,E as n,O as r,S as i,_ as a,b as o,g as s,k as c,v as l,w as u,y as d}from"./index-BZUp7yjr.js";var f=(e,t,n=l,r=4)=>`<circle cx="${e}" cy="${t}" r="${r}" fill="${n}" stroke="none" />`,p={"p01-l01":{alt:`Qubie stands at a signpost. One sign points to skip ahead, the other to step by step. Both roads are fine.`,caption:`Take the quiz. Skip ahead or go step by step: both roads are fine.`,svg:()=>u(`
      <path d="M30 215 H450" />
      <path d="M270 215 V48" stroke-width="3.4" />
      <path d="M276 55 H400 L418 70 L400 85 H276 Z" stroke="${a}" />${r(342,75,`skip ahead`,{fill:a})}
      <path d="M264 105 H150 L132 120 L150 135 H264 Z" />${r(203,125,`step by step`)}
      <path d="M425 72 Q455 80 448 120" stroke="${a}" stroke-dasharray="3 8" />
      ${r(360,150,`both roads`)}${r(360,172,`are fine`)}
      ${e(420,160,1)}
      ${n(85,179,1,`curious`)}
      ${c(92,52,[`do I already`,`know this?`],88,135)}
    `)},"p01-l02":{alt:`An arrow pointing right makes a quarter turn to point up, then another quarter turn to point left, at minus one. Qubie looks dizzy.`,caption:`Times i is a quarter turn. Do it twice and you face the other way.`,svg:()=>u(`
      <path d="M40 150 H335" stroke="${s}" stroke-width="1.8" />
      ${r(190,192,`the ordinary line`,{fill:s})}
      ${o(190,150,288,150)}
      ${o(190,150,190,54,{stroke:a,width:3})}
      ${o(190,150,92,150)}
      ${r(300,172,`1`)}${r(174,50,`i`,{fill:a,size:18})}${r(80,174,`minus 1`)}
      <path d="M261 137 A72 72 0 0 0 203 79" stroke="${a}" stroke-dasharray="4 6" /><path d="M213 74 L203 79 L211 87" stroke="${a}" />
      <path d="M177 79 A72 72 0 0 0 119 137" stroke="${a}" stroke-dasharray="4 6" /><path d="M114 126 L119 137 L127 129" stroke="${a}" />
      ${r(250,84,`times i`,{fill:a,anchor:`start`})}
      ${r(134,84,`times i again`,{fill:a,anchor:`end`})}
      ${n(400,172,1,`dizzy`)}
      ${i(390,68,[`two turns and`,`I'm facing left`],398,124)}
    `)},"p01-l03":{alt:`A treasure map with a path three steps right and two steps up to a point marked with a cross. Qubie stands by with a shovel.`,caption:`Every complex number is a spot on the map: so far right, so far up.`,svg:()=>{let e=[115,160,205,250].map(e=>`<path d="M${e} 196 V204" stroke="${s}" />`).join(``),o=[155,110,65].map(e=>`<path d="M66 ${e} H74" stroke="${s}" />`).join(``);return u(`
        <path d="M40 200 H300 M70 226 V30" stroke="${s}" />${e}${o}
        <path d="M70 200 H205 V112" stroke="${a}" stroke-dasharray="5 7" stroke-width="3" />
        ${t(205,110,1,a)}
        ${r(138,224,`3 right`,{fill:a})}${r(216,162,`2 up`,{fill:a,anchor:`start`})}
        ${r(52,160,`i`)}
        ${r(205,86,`3 plus two lots of i`)}
        ${n(392,172,1,`happy`)}
        <path d="M436 200 L446 128" /><path d="M439 128 H453 L450 108 Q446 100 442 108 Z" />
        ${i(392,62,[`every spot`,`is a number`],394,124)}
      `)}},"p01-l04":{alt:`On the left, two arrows walked one after the other reach a new spot. On the right, a short arrow is turned and doubled in length. Qubie looks unsure about the spinning.`,caption:`Adding is walking. Multiplying stretches and spins.`,svg:()=>u(`
      ${r(105,30,`adding is walking`)}
      ${o(40,205,100,165)}${o(100,165,120,85)}
      ${o(40,205,118,88,{stroke:a,dash:`5 7`})}
      ${r(64,110,`end up`,{fill:a})}${r(64,130,`here`,{fill:a})}
      ${r(362,30,`multiplying is spinning`)}
      ${o(375,205,430,185)}
      ${o(375,205,337,100,{stroke:a,width:3})}
      <path d="M403 195 A30 30 0 0 0 365 177" stroke="${a}" stroke-dasharray="3 5" />
      ${r(442,210,`start`)}
      ${r(418,118,`turned`,{fill:a})}${r(418,138,`and doubled`,{fill:a})}
      ${n(238,190,.9,`unsure`)}
      ${c(232,98,[`walking I get.`,`spinning?`],238,152)}
    `)},"p01-l05":{alt:`A point three right and four up sits above a lake, five steps from the middle. Its mirror image sits below the water. Qubie stands on the shore above its own reflection.`,caption:`Size is distance from the middle. The conjugate is the reflection.`,svg:()=>u(`
      <path d="M28 128 H456" />
      <path d="M40 142 h14 M250 146 h16 M300 138 h12 M440 144 h12 M60 180 h14 M270 190 h14 M330 214 h14 M100 210 h12" stroke="${s}" stroke-width="1.8" />
      ${f(120,128)}
      <path d="M186 44 V212" stroke="${s}" stroke-dasharray="3 7" />
      <path d="M120 128 L186 40" stroke="${a}" stroke-width="3" />${f(186,40,a,5)}
      <path d="M120 128 L186 216" stroke="${s}" stroke-dasharray="6 6" /><circle cx="186" cy="216" r="5" stroke="${s}" />
      ${r(146,78,`size: 5 steps`,{fill:a,anchor:`end`})}
      ${r(198,40,`3 right, 4 up`,{anchor:`start`})}
      ${r(198,226,`mirror: 4 down`,{fill:s,anchor:`start`})}
      ${n(392,99,.8,`happy`)}
      <g transform="translate(392 157) scale(1 -1)" opacity="0.4">${n(0,0,.8,`happy`)}</g>
      ${i(382,33,[`my mirror twin`],384,64)}
    `)},"p01-l06":{alt:`Two routes to the same treasure: three steps east then four north, or one straight line of five steps at an angle. Qubie points out both and a compass sits nearby.`,caption:`Steps across and up, or one angle and one distance. Same spot.`,svg:()=>u(`
      <path d="M160 205 H280 V50" stroke-dasharray="5 7" />
      ${o(160,205,275,52,{stroke:a,width:3})}
      ${t(280,42,1,a)}
      <path d="M190 205 A30 30 0 0 0 178 181" stroke="${a}" />
      ${r(220,228,`3 east`)}${r(290,135,`4 north`,{anchor:`start`})}
      ${r(204,96,`5 steps at`,{fill:a,anchor:`end`})}${r(196,116,`53 degrees`,{fill:a,anchor:`end`})}
      <circle cx="415" cy="170" r="34" /><path d="M415 196 L407 170 L415 144 L423 170 Z" /><path d="M407 170 L415 144 L423 170" stroke="${a}" />
      ${r(415,128,`N`,{size:14})}
      ${n(62,178,1,`happy`)}
      ${i(84,50,[`same treasure,`,`two directions`],68,130)}
    `)},"p01-l07":{alt:`A circle of radius one step. Qubie has walked part of the way round from the starting point at one; landmarks mark i at the top and minus one on the left.`,caption:`Euler's formula names a point on the circle by how far round it is.`,svg:()=>u(`
      <circle cx="175" cy="130" r="85" stroke="${s}" />
      <path d="M175 130 H260" stroke="${s}" /><path d="M175 130 L217.5 56.4" stroke="${a}" />
      <path d="M260 130 A85 85 0 0 0 217.5 56.4" stroke="${a}" stroke-width="4" />
      <path d="M229 54 L217.5 56.4 L222 68" stroke="${a}" stroke-width="3" />
      ${f(260,130)}${f(175,45)}${f(90,130)}${f(175,130,s,3)}
      ${r(272,136,`1`,{anchor:`start`})}${r(175,34,`i`)}${r(80,136,`minus 1`,{anchor:`end`})}
      ${r(212,118,`angle`,{fill:a})}
      ${r(215,152,`one step`,{fill:s})}
      ${n(398,172,1,`happy`)}
      <path d="M438 208 V146 q0 -13 10 -13 q10 0 10 11" stroke-width="3" />
      ${i(385,62,[`a recipe for`,`pure turning`],392,124)}
    `)},"p01-l08":{alt:`A clock face with one pointer that has turned anticlockwise from three o'clock to twelve o'clock. The four positions are labelled one, i, minus one and minus i. Qubie looks smug.`,caption:`Times i turns the pointer a quarter turn. Four turns and it is home.`,svg:()=>{let e=[0,30,60,90,120,150,180,210,240,270,300,330].map(e=>{let t=e*Math.PI/180,n=e%90==0?70:77;return`<path d="M${(175+n*Math.cos(t)).toFixed(1)} ${(128-n*Math.sin(t)).toFixed(1)} L${(175+84*Math.cos(t)).toFixed(1)} ${(128-84*Math.sin(t)).toFixed(1)}" stroke-width="1.8" />`}).join(``);return u(`
        <circle cx="175" cy="128" r="85" />${e}
        <path d="M175 128 H240" stroke="${s}" stroke-dasharray="5 6" />
        ${o(175,128,175,62,{stroke:a,width:3.4})}${f(175,128,a)}
        <path d="M272 102 A100 100 0 0 0 209 34" stroke="${a}" stroke-dasharray="4 6" /><path d="M217 42 L209 34 L220 33" stroke="${a}" />
        ${r(273,134,`1`,{anchor:`start`})}${r(175,34,`i`,{fill:a})}${r(82,134,`minus 1`,{anchor:`end`})}${r(175,234,`minus i`)}
        ${r(256,50,`times i`,{fill:a,anchor:`start`})}
        ${n(395,178,1,`smug`)}
        ${i(393,92,[`I only turn`,`anticlockwise`],396,130)}
      `)}},"p01-l09":{alt:`Two merry-go-rounds seen from above. On the first, all three horses turn together and nothing changes. On the second, one horse moves on its own, which changes the gaps. Qubie stands between them, dizzy.`,caption:`Everyone turning together changes nothing. One moving alone does.`,svg:()=>{let e=(e,t,n,r,i)=>{let a=n*Math.PI/180;return`<circle cx="${(e+55*Math.cos(a)).toFixed(1)}" cy="${(t-55*Math.sin(a)).toFixed(1)}" r="8" stroke="${r}"${i?` stroke-dasharray="3 4"`:``} />`};return u(`
        <circle cx="105" cy="108" r="55" stroke="${s}" stroke-width="1.8" />${f(105,108,s,3)}
        ${e(105,108,90,s,!0)}${e(105,108,210,s,!0)}${e(105,108,330,s,!0)}
        ${e(105,108,125,l)}${e(105,108,245,l)}${e(105,108,5,l)}
        <path d="M172 78 A73 73 0 0 0 130 39" stroke-dasharray="4 6" /><path d="M138 47 L130 39 L141 38" />
        ${r(105,198,`all turn together:`)}${r(105,220,`nobody can tell`)}
        <circle cx="375" cy="108" r="55" stroke="${s}" stroke-width="1.8" />${f(375,108,s,3)}
        ${e(375,108,90,s,!0)}${e(375,108,210,l)}${e(375,108,330,l)}
        ${e(375,108,30,a)}
        <path d="M388 36 A73 73 0 0 1 436 68" stroke="${a}" stroke-dasharray="4 6" /><path d="M434 57 L436 68 L425 65" stroke="${a}" />
        ${r(375,198,`one horse moves:`,{fill:a})}${r(375,220,`that changes things`,{fill:a})}
        ${n(240,125,1,`dizzy`)}
      `)}},"p01-l10":{alt:`A pizza cut into four equal slices. The four marks where the cuts meet the edge are labelled one, i, minus one and minus i. Qubie holds a pizza cutter.`,caption:`Cut the circle into equal slices. The marks on the edge are the roots.`,svg:()=>u(`
      <circle cx="178" cy="128" r="84" /><circle cx="178" cy="128" r="73" stroke-width="1.6" />
      <path d="M94 128 H262 M178 44 V212" />
      <circle cx="210" cy="96" r="8" stroke="${d}" /><circle cx="150" cy="104" r="8" stroke="${d}" /><circle cx="204" cy="162" r="8" stroke="${d}" /><circle cx="146" cy="160" r="8" stroke="${d}" /><circle cx="226" cy="145" r="6" stroke="${d}" /><circle cx="130" cy="88" r="6" stroke="${d}" />
      ${f(262,128,a,6)}${f(178,44,a,6)}${f(94,128,a,6)}${f(178,212,a,6)}
      ${r(274,134,`1`,{fill:a,anchor:`start`})}${r(178,32,`i`,{fill:a})}${r(82,134,`minus 1`,{fill:a,anchor:`end`})}${r(178,236,`minus i`,{fill:a})}
      ${n(400,172,1,`happy`)}
      <circle cx="348" cy="150" r="12" /><path d="M348 150 L366 176" stroke-width="3.4" />${f(348,150,l,2.5)}
      ${i(388,62,[`four slices,`,`four roots`],396,124)}
    `)},"p01-l11":{alt:`A clipboard with a ticked checklist of the phase: numbers on a map, adding is walking, multiplying spins, mirror in the lake, points on a circle. Qubie holds a pencil.`,caption:`No new ideas here. Just checking the map has settled.`,svg:()=>{let t=[`numbers on a map`,`adding is walking`,`multiplying spins`,`mirror in the lake`,`points on a circle`].map((t,n)=>{let i=72+n*32;return`<rect x="50" y="${i-13}" width="16" height="16" rx="2" />${e(59,i-6,.8)}${r(80,i,t,{anchor:`start`})}`}).join(``);return u(`
        <rect x="32" y="32" width="238" height="196" rx="8" />
        <path d="M118 32 V22 H184 V32" /><path d="M118 40 H184" />
        ${t}
        ${n(378,178,1.1,`happy`)}
        <path d="M412 186 L440 140" stroke="${a}" stroke-width="5" /><path d="M440 140 L445 130 L435 135 Z" stroke="${a}" fill="${a}" />
        ${i(378,68,[`anything shaky?`,`go back, no rush`],380,126)}
      `)}}};export{p as default};