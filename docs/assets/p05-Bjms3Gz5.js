import{a as e,d as t,f as n,g as r,h as i,i as a,l as o,n as s,o as c,p as l,r as u,s as d,t as f}from"./index-CUwU3tKL.js";var p=(e,t)=>`<rect x="${e}" y="${t-16}" width="38" height="32" rx="5" /><path d="M${e+8} ${t+8} Q${e+19} ${t-12} ${e+30} ${t+8}" /><path d="M${e+19} ${t+9} L${e+27} ${t-7}" stroke="${s}" />`,m=(e,t,n,r=12)=>`<circle cx="${e}" cy="${t}" r="5" fill="${s}" stroke="${s}" /><path d="M${e} ${t} V${n+r}" stroke="${s}" /><circle cx="${e}" cy="${n}" r="${r}" stroke="${s}" />`,h=(e,t,n)=>`<rect x="${e-15}" y="${t-26}" width="30" height="52" rx="6" stroke="${n?s:u}" /><path d="M${e} ${t} V${n?t-15:t+15}" stroke="${n?s:u}" stroke-width="5" />`,g=(e,t,n)=>{let r=n?s:u,i=n?[0,45,90,135,180,225,315].map(n=>{let r=(n-180)*Math.PI/180;return`M${(e+27*Math.cos(r)).toFixed(1)} ${(t+27*Math.sin(r)).toFixed(1)} L${(e+37*Math.cos(r)).toFixed(1)} ${(t+37*Math.sin(r)).toFixed(1)}`}).filter((e,t)=>t!==6).join(` `):``;return`<circle cx="${e}" cy="${t}" r="19" stroke="${r}" /><rect x="${e-8}" y="${t+19}" width="16" height="12" stroke="${r}" />${i?`<path d="${i}" stroke="${s}" />`:``}`},_={"p05-l01":{alt:`Qubie juggles two coins. Beside it are four boxes labelled 00, 01, 10 and 11, each with a bar above it.`,caption:`Two qubits, four possible endings, four numbers to keep track of.`,svg:()=>{let e=[`00`,`01`,`10`,`11`].map((e,t)=>{let n=165+t*75;return`<rect x="${n+18}" y="92" width="24" height="48" stroke="${s}" />${c(n,150,60,40,e,{size:18})}`}).join(``);return o(`
        ${t(72,170,1,`happy`)}
        <circle cx="38" cy="92" r="13" /><circle cx="104" cy="68" r="13" />
        <path d="M30 122 Q26 112 30 108 M112 100 Q118 92 114 86" stroke-dasharray="3 6" />
        ${l(315,42,`four outcomes, four numbers`,{fill:s})}
        <path d="M165 60 Q165 72 180 72 H300 Q315 72 315 82 Q315 72 330 72 H435 Q450 72 450 60" stroke="${f}" stroke-width="1.8" />
        ${e}
        ${l(315,222,`you only ever see one`,{fill:f})}
      `)}},"p05-l02":{alt:`A two-wire circuit read like a comic strip: first an H box, then a dot joined to a circle on the other wire, then two meters. An arrow shows time running left to right.`,caption:`A circuit reads like a comic strip: left to right, one step at a time.`,svg:()=>o(`
      ${t(45,128,.8,`curious`)}
      ${l(92,101,`0`,{size:17})}${l(92,161,`0`,{size:17})}
      <path d="M106 95 H152 M186 95 H392 M106 155 H253 M277 155 H392" />
      ${c(152,78,34,34,`H`,{size:17})}
      ${m(265,95,155)}
      ${p(392,95)}${p(392,155)}
      ${l(169,52,`1. mix`)}${l(265,52,`2. link`)}${l(411,52,`3. read`)}
      ${e(120,204,425,204,{stroke:f})}
      ${l(272,228,`time goes this way`,{fill:f})}
    `)},"p05-l03":{alt:`Left: a master switch that is off, and a light that stays as it was. Right: the master switch is on and the light has flipped on. Qubie stands between them.`,caption:`The control is the master switch. The target only flips when it is on.`,svg:()=>o(`
      ${l(100,38,`master off`)}
      ${h(58,112,!1)}${g(142,106,!1)}
      <path d="M80 112 H116" stroke="${f}" stroke-dasharray="4 6" />
      ${l(58,164,`control`,{size:13,fill:f})}${l(142,164,`target`,{size:13,fill:f})}
      ${l(100,208,`light stays put`)}
      ${l(383,38,`master on`,{fill:s})}
      ${h(340,112,!0)}${g(424,106,!0)}
      <path d="M362 112 H380" stroke="${s}" stroke-dasharray="4 6" />
      ${l(383,208,`light flips`,{fill:s})}
      ${t(240,138,1,`smug`)}
    `)},"p05-l04":{alt:`Four cards labelled 00, 01, 10 and 11. A rubber stamp comes down on the 11 card only, leaving a minus mark. Qubie looks on.`,caption:`CZ stamps a minus sign on one case only: both qubits one.`,svg:()=>o(`
      ${[[`00`,28],[`01`,118],[`10`,208]].map(([e,t])=>`<rect x="${t}" y="80" width="70" height="88" rx="6" stroke="${f}" />${l(t+35,132,e,{size:22,fill:f})}`).join(``)}
      <rect x="300" y="80" width="70" height="88" rx="6" stroke="${s}" />${l(335,108,`11`,{size:20,fill:s})}
      <circle cx="335" cy="138" r="16" stroke="${a}" /><path d="M326 138 H344" stroke="${a}" stroke-width="3.5" />
      <circle cx="335" cy="26" r="10" /><path d="M329 34 L322 52 M341 34 L348 52" /><rect x="309" y="52" width="52" height="11" rx="3" />
      <path d="M335 66 V74 M296 44 L288 36 M374 44 L382 36 M292 58 H282 M378 58 H388" stroke="${f}" />
      ${l(133,200,`left alone`,{fill:f})}
      ${l(335,200,`minus sign`,{fill:s})}
      ${t(425,135,1,`curious`)}
    `)},"p05-l05":{alt:`Two Qubies trade hats: a top hat flies one way and a party hat flies the other. A note says each trade costs three CNOTs.`,caption:`SWAP: two qubits trade hats. Trade twice and nothing happened.`,svg:()=>o(`
      ${t(72,165,1,`happy`)}${t(408,165,1,`unsure`)}
      <path d="M162 92 H212" stroke="${s}" /><rect x="173" y="58" width="28" height="34" stroke="${s}" /><path d="M173 82 H201" stroke="${s}" />
      ${e(226,76,268,76,{stroke:s})}
      <path d="M110 96 Q130 70 150 76" stroke="${f}" stroke-dasharray="3 6" />
      <path d="M278 160 H318 L298 118 Z" /><circle cx="298" cy="112" r="5" /><path d="M287 142 L308 138 M283 152 L313 147" stroke-width="1.8" />
      ${e(264,142,222,142)}
      <path d="M370 122 Q350 132 330 138" stroke="${f}" stroke-dasharray="3 6" />
      ${l(240,36,`trade!`,{fill:s,size:18})}
      ${l(240,218,`each trade costs three CNOTs`,{fill:f})}
    `)},"p05-l06":{alt:`A round vault door with two keyholes. One has a key in it, the other is empty. Qubie admits the other key is at home.`,caption:`Toffoli is a vault with two keys. One key alone opens nothing.`,svg:()=>o(`
      <circle cx="352" cy="112" r="80" /><circle cx="352" cy="112" r="66" stroke="${f}" />
      <circle cx="372" cy="112" r="20" /><path d="M372 80 V144 M340 112 H404 M350 90 L394 134 M394 90 L350 134" stroke-width="1.8" />
      <circle cx="312" cy="84" r="5" stroke="${s}" /><path d="M312 89 V97" stroke="${s}" />
      <path d="M306 84 H262 M276 84 V92 M268 84 V90" stroke="${s}" /><circle cx="254" cy="84" r="8" stroke="${s}" />
      ${i(240,58,.8)}
      <circle cx="312" cy="138" r="5" /><path d="M312 143 V151" />
      <circle cx="312" cy="142" r="15" stroke="${a}" stroke-dasharray="4 5" />
      ${l(352,224,`two keys or no entry`)}
      ${t(105,172,1,`unsure`)}
      ${d(105,62,[`the other key?`,`...at home.`],108,122)}
    `)},"p05-l07":{alt:`Two envelopes joined by a wavy link. One has been opened and shows a card with 0. The other is still sealed, but must hold 0 too. Qubie is amazed.`,caption:`Open one of a linked pair and the other is settled too.`,svg:()=>o(`
      <rect x="82" y="50" width="46" height="62" stroke="${s}" />${l(105,90,`0`,{size:24,fill:s})}
      <rect x="50" y="112" width="110" height="68" /><path d="M50 112 L105 148 L160 112" />
      ${l(105,206,`opened`)}
      <rect x="320" y="112" width="110" height="68" /><path d="M320 112 L375 152 L430 112" />
      ${l(375,92,`must be 0 too`,{fill:s})}
      ${l(375,206,`still sealed`)}
      <path d="${r(166,136,148,7,5)}" stroke="${s}" />
      ${l(240,112,`linked`,{fill:f})}
      ${t(240,198,.8,`wow`)}
    `)},"p05-l08":{alt:`Three tools hang on a rail: gate boxes labelled H, T and CNOT, with T marked as the magic one. Qubie stands by a finished chair.`,caption:`Three gates in the toolbox are enough to build any circuit.`,svg:()=>o(`
      <path d="M28 40 H228" stroke-width="3.5" />
      <path d="M67 40 V62 M127 40 V56 M195 40 V62" />
      ${c(45,62,44,44,`H`,{size:18})}
      ${c(105,56,44,44,`T`,{size:18,stroke:s})}
      ${c(163,62,64,44,`CNOT`,{size:15})}
      ${n(96,118,.7)}${n(158,122,.6)}
      ${l(127,146,`the magic one`,{fill:s})}
      ${l(127,200,`the whole toolkit`,{fill:f})}
      ${t(300,172,1,`smug`)}
      ${d(308,62,[`three tools.`,`any furniture.`],304,122)}
      <path d="M384 170 H438 M390 170 V214 M432 170 V214 M436 170 L442 104 M426 170 L430 104 M430 104 H442 M429 126 H440 M428 148 H438" />
      ${l(412,234,`any circuit`,{fill:s})}
    `)},"p05-l09":{alt:`A circuit with three wires and four columns of gates. Brackets mark the width as three lanes and the depth as four layers. The last layer is drawn in a shaky colour and Qubie at the end is dizzy.`,caption:`Width counts the lanes. Depth counts the layers, and every layer adds noise.`,svg:()=>{let e=[130,190,250,310],n=[58,100,142],r=[[1,1,1,1],[1,0,1,0],[0,1,1,1]],i=n.map((t,n)=>e.map((e,i)=>r[n][i]?`<rect x="${e-13}" y="${t-13}" width="26" height="26" rx="4" stroke="${i===3?a:i===2?f:u}"${i===3?` stroke-dasharray="5 4"`:``} />`:``).join(``)).join(``),s=n.map((t,n)=>{let i=`M100 ${t}`;return e.forEach((e,a)=>{r[n][a]&&(i+=` H${e-13} M${e+13} ${t}`)}),`<path d="${i} H352" stroke-width="1.8" />`}).join(``);return o(`
        ${s}${i}
        <path d="M90 48 H82 V152 H90" stroke="${f}" />
        ${l(46,96,`width`)}${l(46,116,`3 lanes`,{size:13,fill:f})}
        <path d="M117 170 V178 H323 V170" stroke="${f}" />
        ${l(220,202,`depth: 4 layers`)}
        ${t(418,100,1,`dizzy`)}
        ${l(412,176,`each layer`,{fill:a})}${l(412,196,`adds noise`,{fill:a})}
      `)}},"p05-l10":{alt:`Stacks of paper for one, two, ten and fifty qubits. Each is taller than the last and the fifty-qubit stack runs off the top of the picture. Qubie, pencil in hand, asks if it must write them all down.`,caption:`Every extra qubit doubles the paperwork. Fifty is already too many.`,svg:()=>{let n=(e,t,n=u)=>{let r=`<rect x="${e-18}" y="${190-t}" width="36" height="${t}" stroke="${n}" />`;for(let i=184;i>190-t;i-=6)r+=`<path d="M${e-18} ${i} H${e+18}" stroke="${n}" stroke-width="1.2" />`;return r},r=`<path d="M402 190 V44 M438 190 V44 M402 190 H438" stroke="${s}" />`;for(let e=182;e>46;e-=8)r+=`<path d="M402 ${e} H438" stroke="${s}" stroke-width="1.2" />`;return o(`
        ${t(66,160,1,`dizzy`)}
        <path d="M96 168 L116 138" stroke-width="4" /><path d="M116 138 L119 131" stroke="${s}" stroke-width="4" />
        ${d(84,52,[`write them`,`ALL down?`],72,112)}
        ${n(175,6)}${n(235,12)}${n(300,54)}${r}
        ${e(420,40,420,18,{stroke:s})}
        ${l(175,174,`2`)}${l(235,168,`4`)}${l(300,126,`1,024`)}
        ${l(388,78,`a million billion`,{fill:s,anchor:`end`})}
        ${l(175,212,`1`)}${l(235,212,`2`)}${l(300,212,`10`)}${l(420,212,`50`,{fill:s})}
        ${l(300,234,`qubits`,{fill:f})}
      `)}},"p05-l11":{alt:`A small circuit with an H gate and a CNOT, a Run button, and a bar chart where only 00 and 11 have tall bars. Qubie says nothing here can break.`,caption:`Place gates, press Run, see what comes out. Nothing here can break.`,svg:()=>o(`
      <path d="M28 52 H46 M80 52 H180 M28 96 H108 M132 96 H180" />
      ${c(46,35,34,34,`H`,{size:17})}
      ${m(120,52,96)}
      ${e(186,74,204,74,{stroke:f})}
      <rect x="210" y="52" width="72" height="44" rx="14" stroke="${s}" />${l(246,81,`Run`,{size:19,fill:s})}
      ${e(288,74,306,74,{stroke:f})}
      <path d="M314 40 V190 H462" />
      <rect x="324" y="96" width="26" height="94" stroke="${s}" /><rect x="426" y="96" width="26" height="94" stroke="${s}" />
      <path d="M358 190 H384 M392 190 H418" stroke="${a}" stroke-width="3.5" />
      ${l(337,210,`00`,{size:14,fill:s})}${l(371,210,`01`,{size:14,fill:f})}${l(405,210,`10`,{size:14,fill:f})}${l(439,210,`11`,{size:14,fill:s})}
      ${l(388,76,`half and half`,{fill:s})}
      ${t(64,180,.9,`happy`)}
      ${l(190,172,`go on, poke it.`,{fill:s})}${l(190,194,`nothing can break`)}
    `)},"p05-l12":{alt:`Qubie lifts a barbell whose weights are gate boxes labelled H and CNOT. A clipboard beside it lists Bell state, SWAP and depth as done, with one hundred qubits still to go.`,caption:`Practice time: a few reps with everything from this phase.`,svg:()=>o(`
      ${t(150,170,1.1,`happy`)}
      <path d="M78 92 H222" stroke-width="4" />
      ${c(34,68,46,48,`H`,{size:18,stroke:s})}
      ${c(220,68,62,48,`CNOT`,{size:15,stroke:s})}
      <path d="M124 158 L112 96 M176 158 L190 96" />
      <path d="M100 150 q-5 8 0 12 q5 -4 0 -12 M204 142 q-5 8 0 12 q5 -4 0 -12" stroke="${f}" stroke-width="1.8" />
      ${l(155,40,`one more rep`,{fill:s})}
      <rect x="318" y="44" width="138" height="178" rx="8" /><rect x="362" y="34" width="50" height="18" rx="5" />
      ${i(340,88,.8)}${l(358,93,`Bell state`,{anchor:`start`})}
      ${i(340,124,.8)}${l(358,129,`SWAP`,{anchor:`start`})}
      ${i(340,160,.8)}${l(358,165,`depth`,{anchor:`start`})}
      <rect x="332" y="186" width="16" height="16" rx="3" stroke="${f}" />${l(358,200,`100 qubits`,{anchor:`start`,fill:f})}
    `)}};export{_ as default};