import{a as e,c as t,f as n,g as r,h as i,i as a,l as o,m as s,n as c,o as l,r as u,u as d}from"./index-CKjLbWqG.js";var f=(e,t,n=a,r=4)=>`<circle cx="${e}" cy="${t}" r="${r}" fill="${n}" stroke="none" />`,p={"p01-l01":{alt:`Qubie stands at a signpost. One sign points to skip ahead, the other to step by step. Both roads are fine.`,caption:`Take the quiz. Skip ahead or go step by step: both roads are fine.`,svg:()=>d(`
      <path d="M30 215 H450" />
      <path d="M270 215 V48" stroke-width="3.4" />
      <path d="M276 55 H400 L418 70 L400 85 H276 Z" stroke="${u}" />${s(342,75,`skip ahead`,{fill:u})}
      <path d="M264 105 H150 L132 120 L150 135 H264 Z" />${s(203,125,`step by step`)}
      <path d="M425 72 Q455 80 448 120" stroke="${u}" stroke-dasharray="3 8" />
      ${s(360,150,`both roads`)}${s(360,172,`are fine`)}
      ${r(420,160,1)}
      ${n(85,179,1,`curious`)}
      ${i(92,52,[`do I already`,`know this?`],88,135)}
    `)},"p01-l02":{alt:`An arrow pointing right makes a quarter turn to point up, then another quarter turn to point left, at minus one. Qubie looks dizzy.`,caption:`Times i is a quarter turn. Do it twice and you face the other way.`,svg:()=>d(`
      <path d="M40 150 H335" stroke="${c}" stroke-width="1.8" />
      ${s(190,192,`the ordinary line`,{fill:c})}
      ${l(190,150,288,150)}
      ${l(190,150,190,54,{stroke:u,width:3})}
      ${l(190,150,92,150)}
      ${s(300,172,`1`)}${s(174,50,`i`,{fill:u,size:18})}${s(80,174,`minus 1`)}
      <path d="M261 137 A72 72 0 0 0 203 79" stroke="${u}" stroke-dasharray="4 6" /><path d="M213 74 L203 79 L211 87" stroke="${u}" />
      <path d="M177 79 A72 72 0 0 0 119 137" stroke="${u}" stroke-dasharray="4 6" /><path d="M114 126 L119 137 L127 129" stroke="${u}" />
      ${s(250,84,`times i`,{fill:u,anchor:`start`})}
      ${s(134,84,`times i again`,{fill:u,anchor:`end`})}
      ${n(400,172,1,`dizzy`)}
      ${t(390,68,[`two turns and`,`I'm facing left`],398,124)}
    `)},"p01-l03":{alt:`A treasure map with a path three steps right and two steps up to a point marked with a cross. Qubie stands by with a shovel.`,caption:`Every complex number is a spot on the map: so far right, so far up.`,svg:()=>{let e=[115,160,205,250].map(e=>`<path d="M${e} 196 V204" stroke="${c}" />`).join(``),r=[155,110,65].map(e=>`<path d="M66 ${e} H74" stroke="${c}" />`).join(``);return d(`
        <path d="M40 200 H300 M70 226 V30" stroke="${c}" />${e}${r}
        <path d="M70 200 H205 V112" stroke="${u}" stroke-dasharray="5 7" stroke-width="3" />
        ${o(205,110,1,u)}
        ${s(138,224,`3 right`,{fill:u})}${s(216,162,`2 up`,{fill:u,anchor:`start`})}
        ${s(52,160,`i`)}
        ${s(205,86,`3 plus two lots of i`)}
        ${n(392,172,1,`happy`)}
        <path d="M436 200 L446 128" /><path d="M439 128 H453 L450 108 Q446 100 442 108 Z" />
        ${t(392,62,[`every spot`,`is a number`],394,124)}
      `)}},"p01-l04":{alt:`On the left, two arrows walked one after the other reach a new spot. On the right, a short arrow is turned and doubled in length. Qubie looks unsure about the spinning.`,caption:`Adding is walking. Multiplying stretches and spins.`,svg:()=>d(`
      ${s(105,30,`adding is walking`)}
      ${l(40,205,100,165)}${l(100,165,120,85)}
      ${l(40,205,118,88,{stroke:u,dash:`5 7`})}
      ${s(64,110,`end up`,{fill:u})}${s(64,130,`here`,{fill:u})}
      ${s(362,30,`multiplying is spinning`)}
      ${l(375,205,430,185)}
      ${l(375,205,337,100,{stroke:u,width:3})}
      <path d="M403 195 A30 30 0 0 0 365 177" stroke="${u}" stroke-dasharray="3 5" />
      ${s(442,210,`start`)}
      ${s(418,118,`turned`,{fill:u})}${s(418,138,`and doubled`,{fill:u})}
      ${n(238,190,.9,`unsure`)}
      ${i(232,98,[`walking I get.`,`spinning?`],238,152)}
    `)},"p01-l05":{alt:`A point three right and four up sits above a lake, five steps from the middle. Its mirror image sits below the water. Qubie stands on the shore above its own reflection.`,caption:`Size is distance from the middle. The conjugate is the reflection.`,svg:()=>d(`
      <path d="M28 128 H456" />
      <path d="M40 142 h14 M250 146 h16 M300 138 h12 M440 144 h12 M60 180 h14 M270 190 h14 M330 214 h14 M100 210 h12" stroke="${c}" stroke-width="1.8" />
      ${f(120,128)}
      <path d="M186 44 V212" stroke="${c}" stroke-dasharray="3 7" />
      <path d="M120 128 L186 40" stroke="${u}" stroke-width="3" />${f(186,40,u,5)}
      <path d="M120 128 L186 216" stroke="${c}" stroke-dasharray="6 6" /><circle cx="186" cy="216" r="5" stroke="${c}" />
      ${s(146,78,`size: 5 steps`,{fill:u,anchor:`end`})}
      ${s(198,40,`3 right, 4 up`,{anchor:`start`})}
      ${s(198,226,`mirror: 4 down`,{fill:c,anchor:`start`})}
      ${n(392,99,.8,`happy`)}
      <g transform="translate(392 157) scale(1 -1)" opacity="0.4">${n(0,0,.8,`happy`)}</g>
      ${t(382,33,[`my mirror twin`],384,64)}
    `)},"p01-l06":{alt:`Two routes to the same treasure: three steps east then four north, or one straight line of five steps at an angle. Qubie points out both and a compass sits nearby.`,caption:`Steps across and up, or one angle and one distance. Same spot.`,svg:()=>d(`
      <path d="M160 205 H280 V50" stroke-dasharray="5 7" />
      ${l(160,205,275,52,{stroke:u,width:3})}
      ${o(280,42,1,u)}
      <path d="M190 205 A30 30 0 0 0 178 181" stroke="${u}" />
      ${s(220,228,`3 east`)}${s(290,135,`4 north`,{anchor:`start`})}
      ${s(204,96,`5 steps at`,{fill:u,anchor:`end`})}${s(196,116,`53 degrees`,{fill:u,anchor:`end`})}
      <circle cx="415" cy="170" r="34" /><path d="M415 196 L407 170 L415 144 L423 170 Z" /><path d="M407 170 L415 144 L423 170" stroke="${u}" />
      ${s(415,128,`N`,{size:14})}
      ${n(62,178,1,`happy`)}
      ${t(84,50,[`same treasure,`,`two directions`],68,130)}
    `)},"p01-l07":{alt:`A circle of radius one step. Qubie has walked part of the way round from the starting point at one; landmarks mark i at the top and minus one on the left.`,caption:`Euler's formula names a point on the circle by how far round it is.`,svg:()=>d(`
      <circle cx="175" cy="130" r="85" stroke="${c}" />
      <path d="M175 130 H260" stroke="${c}" /><path d="M175 130 L217.5 56.4" stroke="${u}" />
      <path d="M260 130 A85 85 0 0 0 217.5 56.4" stroke="${u}" stroke-width="4" />
      <path d="M229 54 L217.5 56.4 L222 68" stroke="${u}" stroke-width="3" />
      ${f(260,130)}${f(175,45)}${f(90,130)}${f(175,130,c,3)}
      ${s(272,136,`1`,{anchor:`start`})}${s(175,34,`i`)}${s(80,136,`minus 1`,{anchor:`end`})}
      ${s(212,118,`angle`,{fill:u})}
      ${s(215,152,`one step`,{fill:c})}
      ${n(398,172,1,`happy`)}
      <path d="M438 208 V146 q0 -13 10 -13 q10 0 10 11" stroke-width="3" />
      ${t(385,62,[`a recipe for`,`pure turning`],392,124)}
    `)},"p01-l08":{alt:`A clock face with one pointer that has turned anticlockwise from three o'clock to twelve o'clock. The four positions are labelled one, i, minus one and minus i. Qubie looks smug.`,caption:`Times i turns the pointer a quarter turn. Four turns and it is home.`,svg:()=>{let e=[0,30,60,90,120,150,180,210,240,270,300,330].map(e=>{let t=e*Math.PI/180,n=e%90==0?70:77;return`<path d="M${(175+n*Math.cos(t)).toFixed(1)} ${(128-n*Math.sin(t)).toFixed(1)} L${(175+84*Math.cos(t)).toFixed(1)} ${(128-84*Math.sin(t)).toFixed(1)}" stroke-width="1.8" />`}).join(``);return d(`
        <circle cx="175" cy="128" r="85" />${e}
        <path d="M175 128 H240" stroke="${c}" stroke-dasharray="5 6" />
        ${l(175,128,175,62,{stroke:u,width:3.4})}${f(175,128,u)}
        <path d="M272 102 A100 100 0 0 0 209 34" stroke="${u}" stroke-dasharray="4 6" /><path d="M217 42 L209 34 L220 33" stroke="${u}" />
        ${s(273,134,`1`,{anchor:`start`})}${s(175,34,`i`,{fill:u})}${s(82,134,`minus 1`,{anchor:`end`})}${s(175,234,`minus i`)}
        ${s(256,50,`times i`,{fill:u,anchor:`start`})}
        ${n(395,178,1,`smug`)}
        ${t(393,92,[`I only turn`,`anticlockwise`],396,130)}
      `)}},"p01-l09":{alt:`Two merry-go-rounds seen from above. On the first, all three horses turn together and nothing changes. On the second, one horse moves on its own, which changes the gaps. Qubie stands between them, dizzy.`,caption:`Everyone turning together changes nothing. One moving alone does.`,svg:()=>{let e=(e,t,n,r,i)=>{let a=n*Math.PI/180;return`<circle cx="${(e+55*Math.cos(a)).toFixed(1)}" cy="${(t-55*Math.sin(a)).toFixed(1)}" r="8" stroke="${r}"${i?` stroke-dasharray="3 4"`:``} />`};return d(`
        <circle cx="105" cy="108" r="55" stroke="${c}" stroke-width="1.8" />${f(105,108,c,3)}
        ${e(105,108,90,c,!0)}${e(105,108,210,c,!0)}${e(105,108,330,c,!0)}
        ${e(105,108,125,a)}${e(105,108,245,a)}${e(105,108,5,a)}
        <path d="M172 78 A73 73 0 0 0 130 39" stroke-dasharray="4 6" /><path d="M138 47 L130 39 L141 38" />
        ${s(105,198,`all turn together:`)}${s(105,220,`nobody can tell`)}
        <circle cx="375" cy="108" r="55" stroke="${c}" stroke-width="1.8" />${f(375,108,c,3)}
        ${e(375,108,90,c,!0)}${e(375,108,210,a)}${e(375,108,330,a)}
        ${e(375,108,30,u)}
        <path d="M388 36 A73 73 0 0 1 436 68" stroke="${u}" stroke-dasharray="4 6" /><path d="M434 57 L436 68 L425 65" stroke="${u}" />
        ${s(375,198,`one horse moves:`,{fill:u})}${s(375,220,`that changes things`,{fill:u})}
        ${n(240,125,1,`dizzy`)}
      `)}},"p01-l10":{alt:`A pizza cut into four equal slices. The four marks where the cuts meet the edge are labelled one, i, minus one and minus i. Qubie holds a pizza cutter.`,caption:`Cut the circle into equal slices. The marks on the edge are the roots.`,svg:()=>d(`
      <circle cx="178" cy="128" r="84" /><circle cx="178" cy="128" r="73" stroke-width="1.6" />
      <path d="M94 128 H262 M178 44 V212" />
      <circle cx="210" cy="96" r="8" stroke="${e}" /><circle cx="150" cy="104" r="8" stroke="${e}" /><circle cx="204" cy="162" r="8" stroke="${e}" /><circle cx="146" cy="160" r="8" stroke="${e}" /><circle cx="226" cy="145" r="6" stroke="${e}" /><circle cx="130" cy="88" r="6" stroke="${e}" />
      ${f(262,128,u,6)}${f(178,44,u,6)}${f(94,128,u,6)}${f(178,212,u,6)}
      ${s(274,134,`1`,{fill:u,anchor:`start`})}${s(178,32,`i`,{fill:u})}${s(82,134,`minus 1`,{fill:u,anchor:`end`})}${s(178,236,`minus i`,{fill:u})}
      ${n(400,172,1,`happy`)}
      <circle cx="348" cy="150" r="12" /><path d="M348 150 L366 176" stroke-width="3.4" />${f(348,150,a,2.5)}
      ${t(388,62,[`four slices,`,`four roots`],396,124)}
    `)},"p01-l11":{alt:`A clipboard with a ticked checklist of the phase: numbers on a map, adding is walking, multiplying spins, mirror in the lake, points on a circle. Qubie holds a pencil.`,caption:`No new ideas here. Just checking the map has settled.`,svg:()=>{let e=[`numbers on a map`,`adding is walking`,`multiplying spins`,`mirror in the lake`,`points on a circle`].map((e,t)=>{let n=72+t*32;return`<rect x="50" y="${n-13}" width="16" height="16" rx="2" />${r(59,n-6,.8)}${s(80,n,e,{anchor:`start`})}`}).join(``);return d(`
        <rect x="32" y="32" width="238" height="196" rx="8" />
        <path d="M118 32 V22 H184 V32" /><path d="M118 40 H184" />
        ${e}
        ${n(378,178,1.1,`happy`)}
        <path d="M412 186 L440 140" stroke="${u}" stroke-width="5" /><path d="M440 140 L445 130 L435 135 Z" stroke="${u}" fill="${u}" />
        ${t(378,68,[`anything shaky?`,`go back, no rush`],380,126)}
      `)}}};export{p as default};