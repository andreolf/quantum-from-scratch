import{_ as e,a as t,c as n,f as r,g as i,i as a,m as o,n as s,o as c,p as l,r as u,s as d,u as f}from"./index-CKjLbWqG.js";var p=(e,t)=>`<rect x="${e}" y="${t-16}" width="38" height="32" rx="5" /><path d="M${e+8} ${t+8} Q${e+19} ${t-12} ${e+30} ${t+8}" /><path d="M${e+19} ${t+9} L${e+27} ${t-7}" stroke="${u}" />`,m=(e,t,n,r=12)=>`<circle cx="${e}" cy="${t}" r="5" fill="${u}" stroke="${u}" /><path d="M${e} ${t} V${n+r}" stroke="${u}" /><circle cx="${e}" cy="${n}" r="${r}" stroke="${u}" />`,h=(e,t,n)=>`<rect x="${e-15}" y="${t-26}" width="30" height="52" rx="6" stroke="${n?u:a}" /><path d="M${e} ${t} V${n?t-15:t+15}" stroke="${n?u:a}" stroke-width="5" />`,g=(e,t,n)=>{let r=n?u:a,i=n?[0,45,90,135,180,225,315].map(n=>{let r=(n-180)*Math.PI/180;return`M${(e+27*Math.cos(r)).toFixed(1)} ${(t+27*Math.sin(r)).toFixed(1)} L${(e+37*Math.cos(r)).toFixed(1)} ${(t+37*Math.sin(r)).toFixed(1)}`}).filter((e,t)=>t!==6).join(` `):``;return`<circle cx="${e}" cy="${t}" r="19" stroke="${r}" /><rect x="${e-8}" y="${t+19}" width="16" height="12" stroke="${r}" />${i?`<path d="${i}" stroke="${u}" />`:``}`},_={"p05-l01":{alt:`Qubie juggles two coins. Beside it are four boxes labelled 00, 01, 10 and 11, each with a bar above it.`,caption:`Two qubits, four possible endings, four numbers to keep track of.`,svg:()=>{let e=[`00`,`01`,`10`,`11`].map((e,t)=>{let n=165+t*75;return`<rect x="${n+18}" y="92" width="24" height="48" stroke="${u}" />${d(n,150,60,40,e,{size:18})}`}).join(``);return f(`
        ${r(72,170,1,`happy`)}
        <circle cx="38" cy="92" r="13" /><circle cx="104" cy="68" r="13" />
        <path d="M30 122 Q26 112 30 108 M112 100 Q118 92 114 86" stroke-dasharray="3 6" />
        ${o(315,42,`four outcomes, four numbers`,{fill:u})}
        <path d="M165 60 Q165 72 180 72 H300 Q315 72 315 82 Q315 72 330 72 H435 Q450 72 450 60" stroke="${s}" stroke-width="1.8" />
        ${e}
        ${o(315,222,`you only ever see one`,{fill:s})}
      `)}},"p05-l02":{alt:`A two-wire circuit read like a comic strip: first an H box, then a dot joined to a circle on the other wire, then two meters. An arrow shows time running left to right.`,caption:`A circuit reads like a comic strip: left to right, one step at a time.`,svg:()=>f(`
      ${r(45,128,.8,`curious`)}
      ${o(92,101,`0`,{size:17})}${o(92,161,`0`,{size:17})}
      <path d="M106 95 H152 M186 95 H392 M106 155 H253 M277 155 H392" />
      ${d(152,78,34,34,`H`,{size:17})}
      ${m(265,95,155)}
      ${p(392,95)}${p(392,155)}
      ${o(169,52,`1. mix`)}${o(265,52,`2. link`)}${o(411,52,`3. read`)}
      ${c(120,204,425,204,{stroke:s})}
      ${o(272,228,`time goes this way`,{fill:s})}
    `)},"p05-l03":{alt:`Left: a master switch that is off, and a light that stays as it was. Right: the master switch is on and the light has flipped on. Qubie stands between them.`,caption:`The control is the master switch. The target only flips when it is on.`,svg:()=>f(`
      ${o(100,38,`master off`)}
      ${h(58,112,!1)}${g(142,106,!1)}
      <path d="M80 112 H116" stroke="${s}" stroke-dasharray="4 6" />
      ${o(58,164,`control`,{size:13,fill:s})}${o(142,164,`target`,{size:13,fill:s})}
      ${o(100,208,`light stays put`)}
      ${o(383,38,`master on`,{fill:u})}
      ${h(340,112,!0)}${g(424,106,!0)}
      <path d="M362 112 H380" stroke="${u}" stroke-dasharray="4 6" />
      ${o(383,208,`light flips`,{fill:u})}
      ${r(240,138,1,`smug`)}
    `)},"p05-l04":{alt:`Four cards labelled 00, 01, 10 and 11. A rubber stamp comes down on the 11 card only, leaving a minus mark. Qubie looks on.`,caption:`CZ stamps a minus sign on one case only: both qubits one.`,svg:()=>f(`
      ${[[`00`,28],[`01`,118],[`10`,208]].map(([e,t])=>`<rect x="${t}" y="80" width="70" height="88" rx="6" stroke="${s}" />${o(t+35,132,e,{size:22,fill:s})}`).join(``)}
      <rect x="300" y="80" width="70" height="88" rx="6" stroke="${u}" />${o(335,108,`11`,{size:20,fill:u})}
      <circle cx="335" cy="138" r="16" stroke="${t}" /><path d="M326 138 H344" stroke="${t}" stroke-width="3.5" />
      <circle cx="335" cy="26" r="10" /><path d="M329 34 L322 52 M341 34 L348 52" /><rect x="309" y="52" width="52" height="11" rx="3" />
      <path d="M335 66 V74 M296 44 L288 36 M374 44 L382 36 M292 58 H282 M378 58 H388" stroke="${s}" />
      ${o(133,200,`left alone`,{fill:s})}
      ${o(335,200,`minus sign`,{fill:u})}
      ${r(425,135,1,`curious`)}
    `)},"p05-l05":{alt:`Two Qubies trade hats: a top hat flies one way and a party hat flies the other. A note says each trade costs three CNOTs.`,caption:`SWAP: two qubits trade hats. Trade twice and nothing happened.`,svg:()=>f(`
      ${r(72,165,1,`happy`)}${r(408,165,1,`unsure`)}
      <path d="M162 92 H212" stroke="${u}" /><rect x="173" y="58" width="28" height="34" stroke="${u}" /><path d="M173 82 H201" stroke="${u}" />
      ${c(226,76,268,76,{stroke:u})}
      <path d="M110 96 Q130 70 150 76" stroke="${s}" stroke-dasharray="3 6" />
      <path d="M278 160 H318 L298 118 Z" /><circle cx="298" cy="112" r="5" /><path d="M287 142 L308 138 M283 152 L313 147" stroke-width="1.8" />
      ${c(264,142,222,142)}
      <path d="M370 122 Q350 132 330 138" stroke="${s}" stroke-dasharray="3 6" />
      ${o(240,36,`trade!`,{fill:u,size:18})}
      ${o(240,218,`each trade costs three CNOTs`,{fill:s})}
    `)},"p05-l06":{alt:`A round vault door with two keyholes. One has a key in it, the other is empty. Qubie admits the other key is at home.`,caption:`Toffoli is a vault with two keys. One key alone opens nothing.`,svg:()=>f(`
      <circle cx="352" cy="112" r="80" /><circle cx="352" cy="112" r="66" stroke="${s}" />
      <circle cx="372" cy="112" r="20" /><path d="M372 80 V144 M340 112 H404 M350 90 L394 134 M394 90 L350 134" stroke-width="1.8" />
      <circle cx="312" cy="84" r="5" stroke="${u}" /><path d="M312 89 V97" stroke="${u}" />
      <path d="M306 84 H262 M276 84 V92 M268 84 V90" stroke="${u}" /><circle cx="254" cy="84" r="8" stroke="${u}" />
      ${i(240,58,.8)}
      <circle cx="312" cy="138" r="5" /><path d="M312 143 V151" />
      <circle cx="312" cy="142" r="15" stroke="${t}" stroke-dasharray="4 5" />
      ${o(352,224,`two keys or no entry`)}
      ${r(105,172,1,`unsure`)}
      ${n(105,62,[`the other key?`,`...at home.`],108,122)}
    `)},"p05-l07":{alt:`Two envelopes joined by a wavy link. One has been opened and shows a card with 0. The other is still sealed, but must hold 0 too. Qubie is amazed.`,caption:`Open one of a linked pair and the other is settled too.`,svg:()=>f(`
      <rect x="82" y="50" width="46" height="62" stroke="${u}" />${o(105,90,`0`,{size:24,fill:u})}
      <rect x="50" y="112" width="110" height="68" /><path d="M50 112 L105 148 L160 112" />
      ${o(105,206,`opened`)}
      <rect x="320" y="112" width="110" height="68" /><path d="M320 112 L375 152 L430 112" />
      ${o(375,92,`must be 0 too`,{fill:u})}
      ${o(375,206,`still sealed`)}
      <path d="${e(166,136,148,7,5)}" stroke="${u}" />
      ${o(240,112,`linked`,{fill:s})}
      ${r(240,198,.8,`wow`)}
    `)},"p05-l08":{alt:`Three tools hang on a rail: gate boxes labelled H, T and CNOT, with T marked as the magic one. Qubie stands by a finished chair.`,caption:`Three gates in the toolbox are enough to build any circuit.`,svg:()=>f(`
      <path d="M28 40 H228" stroke-width="3.5" />
      <path d="M67 40 V62 M127 40 V56 M195 40 V62" />
      ${d(45,62,44,44,`H`,{size:18})}
      ${d(105,56,44,44,`T`,{size:18,stroke:u})}
      ${d(163,62,64,44,`CNOT`,{size:15})}
      ${l(96,118,.7)}${l(158,122,.6)}
      ${o(127,146,`the magic one`,{fill:u})}
      ${o(127,200,`the whole toolkit`,{fill:s})}
      ${r(300,172,1,`smug`)}
      ${n(308,62,[`three tools.`,`any furniture.`],304,122)}
      <path d="M384 170 H438 M390 170 V214 M432 170 V214 M436 170 L442 104 M426 170 L430 104 M430 104 H442 M429 126 H440 M428 148 H438" />
      ${o(412,234,`any circuit`,{fill:u})}
    `)},"p05-l09":{alt:`A circuit with three wires and four columns of gates. Brackets mark the width as three lanes and the depth as four layers. The last layer is drawn in a shaky colour and Qubie at the end is dizzy.`,caption:`Width counts the lanes. Depth counts the layers, and every layer adds noise.`,svg:()=>{let e=[130,190,250,310],n=[58,100,142],i=[[1,1,1,1],[1,0,1,0],[0,1,1,1]],c=n.map((n,r)=>e.map((e,o)=>i[r][o]?`<rect x="${e-13}" y="${n-13}" width="26" height="26" rx="4" stroke="${o===3?t:o===2?s:a}"${o===3?` stroke-dasharray="5 4"`:``} />`:``).join(``)).join(``),l=n.map((t,n)=>{let r=`M100 ${t}`;return e.forEach((e,a)=>{i[n][a]&&(r+=` H${e-13} M${e+13} ${t}`)}),`<path d="${r} H352" stroke-width="1.8" />`}).join(``);return f(`
        ${l}${c}
        <path d="M90 48 H82 V152 H90" stroke="${s}" />
        ${o(46,96,`width`)}${o(46,116,`3 lanes`,{size:13,fill:s})}
        <path d="M117 170 V178 H323 V170" stroke="${s}" />
        ${o(220,202,`depth: 4 layers`)}
        ${r(418,100,1,`dizzy`)}
        ${o(412,176,`each layer`,{fill:t})}${o(412,196,`adds noise`,{fill:t})}
      `)}},"p05-l10":{alt:`Stacks of paper for one, two, ten and fifty qubits. Each is taller than the last and the fifty-qubit stack runs off the top of the picture. Qubie, pencil in hand, asks if it must write them all down.`,caption:`Every extra qubit doubles the paperwork. Fifty is already too many.`,svg:()=>{let e=(e,t,n=a)=>{let r=`<rect x="${e-18}" y="${190-t}" width="36" height="${t}" stroke="${n}" />`;for(let i=184;i>190-t;i-=6)r+=`<path d="M${e-18} ${i} H${e+18}" stroke="${n}" stroke-width="1.2" />`;return r},t=`<path d="M402 190 V44 M438 190 V44 M402 190 H438" stroke="${u}" />`;for(let e=182;e>46;e-=8)t+=`<path d="M402 ${e} H438" stroke="${u}" stroke-width="1.2" />`;return f(`
        ${r(66,160,1,`dizzy`)}
        <path d="M96 168 L116 138" stroke-width="4" /><path d="M116 138 L119 131" stroke="${u}" stroke-width="4" />
        ${n(84,52,[`write them`,`ALL down?`],72,112)}
        ${e(175,6)}${e(235,12)}${e(300,54)}${t}
        ${c(420,40,420,18,{stroke:u})}
        ${o(175,174,`2`)}${o(235,168,`4`)}${o(300,126,`1,024`)}
        ${o(388,78,`a million billion`,{fill:u,anchor:`end`})}
        ${o(175,212,`1`)}${o(235,212,`2`)}${o(300,212,`10`)}${o(420,212,`50`,{fill:u})}
        ${o(300,234,`qubits`,{fill:s})}
      `)}},"p05-l11":{alt:`A small circuit with an H gate and a CNOT, a Run button, and a bar chart where only 00 and 11 have tall bars. Qubie says nothing here can break.`,caption:`Place gates, press Run, see what comes out. Nothing here can break.`,svg:()=>f(`
      <path d="M28 52 H46 M80 52 H180 M28 96 H108 M132 96 H180" />
      ${d(46,35,34,34,`H`,{size:17})}
      ${m(120,52,96)}
      ${c(186,74,204,74,{stroke:s})}
      <rect x="210" y="52" width="72" height="44" rx="14" stroke="${u}" />${o(246,81,`Run`,{size:19,fill:u})}
      ${c(288,74,306,74,{stroke:s})}
      <path d="M314 40 V190 H462" />
      <rect x="324" y="96" width="26" height="94" stroke="${u}" /><rect x="426" y="96" width="26" height="94" stroke="${u}" />
      <path d="M358 190 H384 M392 190 H418" stroke="${t}" stroke-width="3.5" />
      ${o(337,210,`00`,{size:14,fill:u})}${o(371,210,`01`,{size:14,fill:s})}${o(405,210,`10`,{size:14,fill:s})}${o(439,210,`11`,{size:14,fill:u})}
      ${o(388,76,`half and half`,{fill:u})}
      ${r(64,180,.9,`happy`)}
      ${o(190,172,`go on, poke it.`,{fill:u})}${o(190,194,`nothing can break`)}
    `)},"p05-l12":{alt:`Qubie lifts a barbell whose weights are gate boxes labelled H and CNOT. A clipboard beside it lists Bell state, SWAP and depth as done, with one hundred qubits still to go.`,caption:`Practice time: a few reps with everything from this phase.`,svg:()=>f(`
      ${r(150,170,1.1,`happy`)}
      <path d="M78 92 H222" stroke-width="4" />
      ${d(34,68,46,48,`H`,{size:18,stroke:u})}
      ${d(220,68,62,48,`CNOT`,{size:15,stroke:u})}
      <path d="M124 158 L112 96 M176 158 L190 96" />
      <path d="M100 150 q-5 8 0 12 q5 -4 0 -12 M204 142 q-5 8 0 12 q5 -4 0 -12" stroke="${s}" stroke-width="1.8" />
      ${o(155,40,`one more rep`,{fill:u})}
      <rect x="318" y="44" width="138" height="178" rx="8" /><rect x="362" y="34" width="50" height="18" rx="5" />
      ${i(340,88,.8)}${o(358,93,`Bell state`,{anchor:`start`})}
      ${i(340,124,.8)}${o(358,129,`SWAP`,{anchor:`start`})}
      ${i(340,160,.8)}${o(358,165,`depth`,{anchor:`start`})}
      <rect x="332" y="186" width="16" height="16" rx="3" stroke="${s}" />${o(358,200,`100 qubits`,{anchor:`start`,fill:s})}
    `)}};export{_ as default};