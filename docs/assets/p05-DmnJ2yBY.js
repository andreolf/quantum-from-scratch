import{A as e,C as t,D as n,E as r,I as i,L as a,M as o,N as s,O as c,P as l,S as u,T as d,w as f}from"./index-Dv4BnLEz.js";var p=(e,n)=>`<rect x="${e}" y="${n-16}" width="38" height="32" rx="5" /><path d="M${e+8} ${n+8} Q${e+19} ${n-12} ${e+30} ${n+8}" /><path d="M${e+19} ${n+9} L${e+27} ${n-7}" stroke="${t}" />`,m=(e,n,r,i=12)=>`<circle cx="${e}" cy="${n}" r="5" fill="${t}" stroke="${t}" /><path d="M${e} ${n} V${r+i}" stroke="${t}" /><circle cx="${e}" cy="${r}" r="${i}" stroke="${t}" />`,h=(e,n,r)=>`<rect x="${e-15}" y="${n-26}" width="30" height="52" rx="6" stroke="${r?t:f}" /><path d="M${e} ${n} V${r?n-15:n+15}" stroke="${r?t:f}" stroke-width="5" />`,g=(e,n,r)=>{let i=r?t:f,a=r?[0,45,90,135,180,225,315].map(t=>{let r=(t-180)*Math.PI/180;return`M${(e+27*Math.cos(r)).toFixed(1)} ${(n+27*Math.sin(r)).toFixed(1)} L${(e+37*Math.cos(r)).toFixed(1)} ${(n+37*Math.sin(r)).toFixed(1)}`}).filter((e,t)=>t!==6).join(` `):``;return`<circle cx="${e}" cy="${n}" r="19" stroke="${i}" /><rect x="${e-8}" y="${n+19}" width="16" height="12" stroke="${i}" />${a?`<path d="${a}" stroke="${t}" />`:``}`},_={"p05-l01":{alt:`Qubie juggles two coins. Beside it are four boxes labelled 00, 01, 10 and 11, each with a bar above it.`,caption:`Two qubits, four possible endings, four numbers to keep track of.`,svg:()=>{let r=[`00`,`01`,`10`,`11`].map((e,r)=>{let i=165+r*75;return`<rect x="${i+18}" y="92" width="24" height="48" stroke="${t}" />${n(i,150,60,40,e,{size:18})}`}).join(``);return e(`
        ${o(72,170,1,`happy`)}
        <circle cx="38" cy="92" r="13" /><circle cx="104" cy="68" r="13" />
        <path d="M30 122 Q26 112 30 108 M112 100 Q118 92 114 86" stroke-dasharray="3 6" />
        ${l(315,42,`four outcomes, four numbers`,{fill:t})}
        <path d="M165 60 Q165 72 180 72 H300 Q315 72 315 82 Q315 72 330 72 H435 Q450 72 450 60" stroke="${u}" stroke-width="1.8" />
        ${r}
        ${l(315,222,`you only ever see one`,{fill:u})}
      `)}},"p05-l02":{alt:`A two-wire circuit read like a comic strip: first an H box, then a dot joined to a circle on the other wire, then two meters. An arrow shows time running left to right.`,caption:`A circuit reads like a comic strip: left to right, one step at a time.`,svg:()=>e(`
      ${o(45,128,.8,`curious`)}
      ${l(92,101,`0`,{size:17})}${l(92,161,`0`,{size:17})}
      <path d="M106 95 H152 M186 95 H392 M106 155 H253 M277 155 H392" />
      ${n(152,78,34,34,`H`,{size:17})}
      ${m(265,95,155)}
      ${p(392,95)}${p(392,155)}
      ${l(169,52,`1. mix`)}${l(265,52,`2. link`)}${l(411,52,`3. read`)}
      ${r(120,204,425,204,{stroke:u})}
      ${l(272,228,`time goes this way`,{fill:u})}
    `)},"p05-l03":{alt:`Left: a master switch that is off, and a light that stays as it was. Right: the master switch is on and the light has flipped on. Qubie stands between them.`,caption:`The control is the master switch. The target only flips when it is on.`,svg:()=>e(`
      ${l(100,38,`master off`)}
      ${h(58,112,!1)}${g(142,106,!1)}
      <path d="M80 112 H116" stroke="${u}" stroke-dasharray="4 6" />
      ${l(58,164,`control`,{size:13,fill:u})}${l(142,164,`target`,{size:13,fill:u})}
      ${l(100,208,`light stays put`)}
      ${l(383,38,`master on`,{fill:t})}
      ${h(340,112,!0)}${g(424,106,!0)}
      <path d="M362 112 H380" stroke="${t}" stroke-dasharray="4 6" />
      ${l(383,208,`light flips`,{fill:t})}
      ${o(240,138,1,`smug`)}
    `)},"p05-l04":{alt:`Four cards labelled 00, 01, 10 and 11. A rubber stamp comes down on the 11 card only, leaving a minus mark. Qubie looks on.`,caption:`CZ stamps a minus sign on one case only: both qubits one.`,svg:()=>e(`
      ${[[`00`,28],[`01`,118],[`10`,208]].map(([e,t])=>`<rect x="${t}" y="80" width="70" height="88" rx="6" stroke="${u}" />${l(t+35,132,e,{size:22,fill:u})}`).join(``)}
      <rect x="300" y="80" width="70" height="88" rx="6" stroke="${t}" />${l(335,108,`11`,{size:20,fill:t})}
      <circle cx="335" cy="138" r="16" stroke="${d}" /><path d="M326 138 H344" stroke="${d}" stroke-width="3.5" />
      <circle cx="335" cy="26" r="10" /><path d="M329 34 L322 52 M341 34 L348 52" /><rect x="309" y="52" width="52" height="11" rx="3" />
      <path d="M335 66 V74 M296 44 L288 36 M374 44 L382 36 M292 58 H282 M378 58 H388" stroke="${u}" />
      ${l(133,200,`left alone`,{fill:u})}
      ${l(335,200,`minus sign`,{fill:t})}
      ${o(425,135,1,`curious`)}
    `)},"p05-l05":{alt:`Two Qubies trade hats: a top hat flies one way and a party hat flies the other. A note says each trade costs three CNOTs.`,caption:`SWAP: two qubits trade hats. Trade twice and nothing happened.`,svg:()=>e(`
      ${o(72,165,1,`happy`)}${o(408,165,1,`unsure`)}
      <path d="M162 92 H212" stroke="${t}" /><rect x="173" y="58" width="28" height="34" stroke="${t}" /><path d="M173 82 H201" stroke="${t}" />
      ${r(226,76,268,76,{stroke:t})}
      <path d="M110 96 Q130 70 150 76" stroke="${u}" stroke-dasharray="3 6" />
      <path d="M278 160 H318 L298 118 Z" /><circle cx="298" cy="112" r="5" /><path d="M287 142 L308 138 M283 152 L313 147" stroke-width="1.8" />
      ${r(264,142,222,142)}
      <path d="M370 122 Q350 132 330 138" stroke="${u}" stroke-dasharray="3 6" />
      ${l(240,36,`trade!`,{fill:t,size:18})}
      ${l(240,218,`each trade costs three CNOTs`,{fill:u})}
    `)},"p05-l06":{alt:`A round vault door with two keyholes. One has a key in it, the other is empty. Qubie admits the other key is at home.`,caption:`Toffoli is a vault with two keys. One key alone opens nothing.`,svg:()=>e(`
      <circle cx="352" cy="112" r="80" /><circle cx="352" cy="112" r="66" stroke="${u}" />
      <circle cx="372" cy="112" r="20" /><path d="M372 80 V144 M340 112 H404 M350 90 L394 134 M394 90 L350 134" stroke-width="1.8" />
      <circle cx="312" cy="84" r="5" stroke="${t}" /><path d="M312 89 V97" stroke="${t}" />
      <path d="M306 84 H262 M276 84 V92 M268 84 V90" stroke="${t}" /><circle cx="254" cy="84" r="8" stroke="${t}" />
      ${i(240,58,.8)}
      <circle cx="312" cy="138" r="5" /><path d="M312 143 V151" />
      <circle cx="312" cy="142" r="15" stroke="${d}" stroke-dasharray="4 5" />
      ${l(352,224,`two keys or no entry`)}
      ${o(105,172,1,`unsure`)}
      ${c(105,62,[`the other key?`,`...at home.`],108,122)}
    `)},"p05-l07":{alt:`Two envelopes joined by a wavy link. One has been opened and shows a card with 0. The other is still sealed, but must hold 0 too. Qubie is amazed.`,caption:`Open one of a linked pair and the other is settled too.`,svg:()=>e(`
      <rect x="82" y="50" width="46" height="62" stroke="${t}" />${l(105,90,`0`,{size:24,fill:t})}
      <rect x="50" y="112" width="110" height="68" /><path d="M50 112 L105 148 L160 112" />
      ${l(105,206,`opened`)}
      <rect x="320" y="112" width="110" height="68" /><path d="M320 112 L375 152 L430 112" />
      ${l(375,92,`must be 0 too`,{fill:t})}
      ${l(375,206,`still sealed`)}
      <path d="${a(166,136,148,7,5)}" stroke="${t}" />
      ${l(240,112,`linked`,{fill:u})}
      ${o(240,198,.8,`wow`)}
    `)},"p05-l08":{alt:`Three tools hang on a rail: gate boxes labelled H, T and CNOT, with T marked as the magic one. Qubie stands by a finished chair.`,caption:`Three gates in the toolbox are enough to build any circuit.`,svg:()=>e(`
      <path d="M28 40 H228" stroke-width="3.5" />
      <path d="M67 40 V62 M127 40 V56 M195 40 V62" />
      ${n(45,62,44,44,`H`,{size:18})}
      ${n(105,56,44,44,`T`,{size:18,stroke:t})}
      ${n(163,62,64,44,`CNOT`,{size:15})}
      ${s(96,118,.7)}${s(158,122,.6)}
      ${l(127,146,`the magic one`,{fill:t})}
      ${l(127,200,`the whole toolkit`,{fill:u})}
      ${o(300,172,1,`smug`)}
      ${c(308,62,[`three tools.`,`any furniture.`],304,122)}
      <path d="M384 170 H438 M390 170 V214 M432 170 V214 M436 170 L442 104 M426 170 L430 104 M430 104 H442 M429 126 H440 M428 148 H438" />
      ${l(412,234,`any circuit`,{fill:t})}
    `)},"p05-l09":{alt:`A circuit with three wires and four columns of gates. Brackets mark the width as three lanes and the depth as four layers. The last layer is drawn in a shaky colour and Qubie at the end is dizzy.`,caption:`Width counts the lanes. Depth counts the layers, and every layer adds noise.`,svg:()=>{let t=[130,190,250,310],n=[58,100,142],r=[[1,1,1,1],[1,0,1,0],[0,1,1,1]],i=n.map((e,n)=>t.map((t,i)=>r[n][i]?`<rect x="${t-13}" y="${e-13}" width="26" height="26" rx="4" stroke="${i===3?d:i===2?u:f}"${i===3?` stroke-dasharray="5 4"`:``} />`:``).join(``)).join(``),a=n.map((e,n)=>{let i=`M100 ${e}`;return t.forEach((t,a)=>{r[n][a]&&(i+=` H${t-13} M${t+13} ${e}`)}),`<path d="${i} H352" stroke-width="1.8" />`}).join(``);return e(`
        ${a}${i}
        <path d="M90 48 H82 V152 H90" stroke="${u}" />
        ${l(46,96,`width`)}${l(46,116,`3 lanes`,{size:13,fill:u})}
        <path d="M117 170 V178 H323 V170" stroke="${u}" />
        ${l(220,202,`depth: 4 layers`)}
        ${o(418,100,1,`dizzy`)}
        ${l(412,176,`each layer`,{fill:d})}${l(412,196,`adds noise`,{fill:d})}
      `)}},"p05-l10":{alt:`Stacks of paper for one, two, ten and fifty qubits. Each is taller than the last and the fifty-qubit stack runs off the top of the picture. Qubie, pencil in hand, asks if it must write them all down.`,caption:`Every extra qubit doubles the paperwork. Fifty is already too many.`,svg:()=>{let n=(e,t,n=f)=>{let r=`<rect x="${e-18}" y="${190-t}" width="36" height="${t}" stroke="${n}" />`;for(let i=184;i>190-t;i-=6)r+=`<path d="M${e-18} ${i} H${e+18}" stroke="${n}" stroke-width="1.2" />`;return r},i=`<path d="M402 190 V44 M438 190 V44 M402 190 H438" stroke="${t}" />`;for(let e=182;e>46;e-=8)i+=`<path d="M402 ${e} H438" stroke="${t}" stroke-width="1.2" />`;return e(`
        ${o(66,160,1,`dizzy`)}
        <path d="M96 168 L116 138" stroke-width="4" /><path d="M116 138 L119 131" stroke="${t}" stroke-width="4" />
        ${c(84,52,[`write them`,`ALL down?`],72,112)}
        ${n(175,6)}${n(235,12)}${n(300,54)}${i}
        ${r(420,40,420,18,{stroke:t})}
        ${l(175,174,`2`)}${l(235,168,`4`)}${l(300,126,`1,024`)}
        ${l(388,78,`a million billion`,{fill:t,anchor:`end`})}
        ${l(175,212,`1`)}${l(235,212,`2`)}${l(300,212,`10`)}${l(420,212,`50`,{fill:t})}
        ${l(300,234,`qubits`,{fill:u})}
      `)}},"p05-l11":{alt:`A small circuit with an H gate and a CNOT, a Run button, and a bar chart where only 00 and 11 have tall bars. Qubie says nothing here can break.`,caption:`Place gates, press Run, see what comes out. Nothing here can break.`,svg:()=>e(`
      <path d="M28 52 H46 M80 52 H180 M28 96 H108 M132 96 H180" />
      ${n(46,35,34,34,`H`,{size:17})}
      ${m(120,52,96)}
      ${r(186,74,204,74,{stroke:u})}
      <rect x="210" y="52" width="72" height="44" rx="14" stroke="${t}" />${l(246,81,`Run`,{size:19,fill:t})}
      ${r(288,74,306,74,{stroke:u})}
      <path d="M314 40 V190 H462" />
      <rect x="324" y="96" width="26" height="94" stroke="${t}" /><rect x="426" y="96" width="26" height="94" stroke="${t}" />
      <path d="M358 190 H384 M392 190 H418" stroke="${d}" stroke-width="3.5" />
      ${l(337,210,`00`,{size:14,fill:t})}${l(371,210,`01`,{size:14,fill:u})}${l(405,210,`10`,{size:14,fill:u})}${l(439,210,`11`,{size:14,fill:t})}
      ${l(388,76,`half and half`,{fill:t})}
      ${o(64,180,.9,`happy`)}
      ${l(190,172,`go on, poke it.`,{fill:t})}${l(190,194,`nothing can break`)}
    `)},"p05-l12":{alt:`Qubie lifts a barbell whose weights are gate boxes labelled H and CNOT. A clipboard beside it lists Bell state, SWAP and depth as done, with one hundred qubits still to go.`,caption:`Practice time: a few reps with everything from this phase.`,svg:()=>e(`
      ${o(150,170,1.1,`happy`)}
      <path d="M78 92 H222" stroke-width="4" />
      ${n(34,68,46,48,`H`,{size:18,stroke:t})}
      ${n(220,68,62,48,`CNOT`,{size:15,stroke:t})}
      <path d="M124 158 L112 96 M176 158 L190 96" />
      <path d="M100 150 q-5 8 0 12 q5 -4 0 -12 M204 142 q-5 8 0 12 q5 -4 0 -12" stroke="${u}" stroke-width="1.8" />
      ${l(155,40,`one more rep`,{fill:t})}
      <rect x="318" y="44" width="138" height="178" rx="8" /><rect x="362" y="34" width="50" height="18" rx="5" />
      ${i(340,88,.8)}${l(358,93,`Bell state`,{anchor:`start`})}
      ${i(340,124,.8)}${l(358,129,`SWAP`,{anchor:`start`})}
      ${i(340,160,.8)}${l(358,165,`depth`,{anchor:`start`})}
      <rect x="332" y="186" width="16" height="16" rx="3" stroke="${u}" />${l(358,200,`100 qubits`,{anchor:`start`,fill:u})}
    `)}};export{_ as default};