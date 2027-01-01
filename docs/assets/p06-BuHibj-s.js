import{A as e,C as t,D as n,E as r,I as i,L as a,M as o,N as s,O as c,P as l,S as u,T as d,k as f,w as p}from"./index-Dv4BnLEz.js";var m=(e,t,n,r,i=p)=>{let a=`<rect x="${e}" y="${t}" width="${n}" height="${r}" stroke="${i}" />`;for(let o=1;o<=3;o++)a+=`<path d="M${e+8} ${t+o*r/4} H${e+n-(o===3?n/3:8)}" stroke="${i}" stroke-width="1.5" />`;return a},h=(e,n)=>`<rect x="${e}" y="${n}" width="50" height="50" rx="9" stroke="${t}" />`+[[13,13],[25,25],[37,37]].map(([r,i])=>`<circle cx="${e+r}" cy="${n+i}" r="4" fill="${t}" stroke="none" />`).join(``),g=(e,t,n,r,i=p)=>`<rect x="${e}" y="${t}" width="124" height="92" rx="5" stroke="${i}" /><path d="M${e} ${t+34} H${e+124}" stroke="${i}" stroke-width="1.5" />`+l(e+62,t+24,n,{fill:i})+l(e+62,t+70,r,{size:19,fill:i}),_=(e,t,n=p)=>`<path d="M${e-22} ${t+6} Q${e} ${t-20} ${e+22} ${t+6}" stroke="${n}" stroke-width="4" /><circle cx="${e-22}" cy="${t+9}" r="6" stroke="${n}" /><circle cx="${e+22}" cy="${t+9}" r="6" stroke="${n}" />`,v=(e,n,r=t)=>`<circle cx="${e-12}" cy="${n}" r="7" stroke="${r}" /><circle cx="${e+12}" cy="${n}" r="7" stroke="${r}" /><path d="M${e-5} ${n} H${e+5}" stroke="${r}" />`,y={"p06-l01":{alt:`Left: two marbles, each with its own sheet of notes. Right: two linked coins that share a single sheet. Qubie tries to cut the shared sheet in two with scissors and cannot.`,caption:`Product: a sheet of notes each. Entangled: one sheet, and it won't split.`,svg:()=>e(`
      ${l(97,34,`product`)}
      ${m(45,52,44,56)}${m(105,52,44,56)}
      <path d="M67 112 V130 M127 112 V130" stroke="${u}" stroke-dasharray="3 5" />
      <circle cx="67" cy="152" r="17" /><circle cx="127" cy="152" r="17" />
      ${l(97,204,`a sheet each`)}
      ${l(372,34,`entangled`,{fill:t})}
      ${m(312,52,120,56,t)}
      <path d="M372 112 V130" stroke="${u}" stroke-dasharray="3 5" />
      <circle cx="337" cy="152" r="17" stroke="${t}" /><circle cx="407" cy="152" r="17" stroke="${t}" />
      <path d="${a(354,152,36,5,2)}" stroke="${t}" />
      ${l(372,204,`one sheet for the pair`,{fill:t})}
      ${o(212,168,1,`unsure`)}
      <path d="M262 74 L304 84 M262 92 L304 76" /><circle cx="256" cy="72" r="6" /><circle cx="256" cy="94" r="6" />
      ${l(228,62,`won't cut`,{fill:d,size:14})}
    `)},"p06-l02":{alt:`Two dice on opposite sides of a planet both show three. Qubie stands on top of the planet, astonished.`,caption:`A Bell pair is two magic dice: far apart, yet always the same number.`,svg:()=>e(`
      <path d="M94 238 A160 160 0 0 1 386 238" />
      <path d="M170 196 q14 -12 26 0 q10 10 24 2 M270 180 q16 -8 28 4 q8 8 22 4 M218 222 q20 -10 40 0" stroke="${u}" stroke-width="1.8" />
      ${h(36,92)}${h(394,92)}
      <path d="M92 117 H206 M274 117 H388" stroke="${t}" stroke-dasharray="3 8" />
      ${l(61,168,`here`)}${l(419,168,`far away`)}
      ${l(240,32,`same number, every time`,{fill:t})}
      ${o(240,106,1,`wow`)}
    `)},"p06-l03":{alt:`Alice's notepad and Bob's notepad list the same run of heads and tails. A telephone sits between them. Qubie notes that each list looks random on its own.`,caption:`The match only shows up when they compare notes. No message gets sent.`,svg:()=>e(`
      ${g(26,34,`Alice`,`H T T H`)}
      ${g(330,34,`Bob`,`H T T H`,t)}
      ${_(240,62)}
      <path d="M154 80 H206 M274 80 H326" stroke="${u}" stroke-dasharray="4 6" />
      ${l(240,112,`compare by phone`,{fill:u})}
      ${o(240,172,.8,`curious`)}
      ${l(88,160,`looks random`)}${l(392,160,`looks random`)}
      ${l(240,230,`together: a perfect match`,{fill:t})}
    `)},"p06-l04":{alt:`One Qubie strains to send thought waves to another. The waves are crossed out and labelled telepathy. The second Qubie says it got nothing and asks for a phone call.`,caption:`Entangled qubits don't chat. To compare results you still need a phone.`,svg:()=>e(`
      ${o(80,160,1,`smug`)}
      <path d="M46 126 L36 116 M42 138 L28 134 M114 126 L124 116" stroke="${u}" />
      ${[150,180,210].map(e=>`<path d="M${e} 126 Q${e+22} 152 ${e} 178" stroke="${u}" />`).join(``)}
      ${f(190,152,4.2)}
      ${l(190,96,`telepathy`,{fill:d})}
      ${o(340,165,1,`sleepy`)}
      ${c(372,62,[`got nothing.`,`phone me.`],350,118)}
      ${_(425,170)}
      ${l(240,232,`nothing travels between them`,{fill:u})}
    `)},"p06-l05":{alt:`A photocopier shows an error and smokes. The copy in its tray is a blurry smudge. Qubie explains that it is not broken, it is just physics.`,caption:`No machine can copy an unknown qubit. Not a fault: a law of physics.`,svg:()=>e(`
      <rect x="40" y="122" width="190" height="86" rx="6" />
      <path d="M52 122 L64 98 H206 L218 122" />
      <rect x="166" y="136" width="52" height="24" rx="4" stroke="${d}" />${l(192,153,`error`,{size:13,fill:d})}
      <path d="M56 176 H150 M56 190 H120" stroke="${u}" stroke-width="1.8" />
      <path d="M230 186 H286 L294 174" /><rect x="238" y="146" width="46" height="36" />
      <circle cx="261" cy="164" r="11" stroke="${d}" stroke-dasharray="3 5" />
      <path d="M100 88 q-9 -10 0 -20 q9 -10 0 -20 M135 90 q-9 -12 0 -24 q9 -12 0 -24 M170 88 q-9 -10 0 -20 q9 -10 0 -20" stroke="${d}" />
      ${l(150,232,`unknown qubit in, smudge out`)}
      ${o(388,168,1,`smug`)}
      ${c(382,62,[`not broken.`,`just physics.`],390,118)}
    `)},"p06-l06":{alt:`A scoreboard between two Qubies who each hold a card. The bar for an ordinary plan reaches 75 wins in 100 games, the bar for an entangled pair reaches 85.`,caption:`Best ordinary plan: 75 wins in 100. With entanglement: about 85.`,svg:()=>e(`
      ${l(240,34,`wins in 100 games, no talking`)}
      <path d="M170 200 H315" />
      <rect x="188" y="95" width="42" height="105" /><rect x="256" y="81" width="42" height="119" stroke="${t}" />
      ${l(209,86,`75`,{size:18})}${l(277,72,`85`,{size:18,fill:t})}
      ${l(200,222,`plain plan`,{anchor:`end`})}${l(250,222,`entangled`,{anchor:`start`,fill:t})}
      ${o(62,150,1,`happy`)}
      <rect x="104" y="112" width="28" height="38" rx="4" />${l(118,138,`0`,{size:18})}
      ${o(420,150,1,`smug`)}
      <rect x="350" y="112" width="28" height="38" rx="4" />${l(364,138,`1`,{size:18})}
    `)},"p06-l07":{alt:`A sheet marked hidden instructions is crossed out. Qubie inspects it with a magnifying glass. A medal marked 2022 hangs to the right.`,caption:`Fifty years of careful checking: no hidden instructions. One Nobel Prize.`,svg:()=>e(`
      <rect x="26" y="56" width="140" height="96" rx="4" />
      ${l(96,98,`hidden`)}${l(96,120,`instructions`)}
      ${f(96,104,5.2)}
      ${l(96,186,`none found`,{fill:d})}
      ${o(256,160,1.1,`curious`)}
      <circle cx="194" cy="118" r="19" stroke="${t}" /><path d="M207 132 L224 150" stroke="${t}" stroke-width="4.5" />
      <path d="M386 26 L400 84 M430 26 L416 84 M386 26 H430" />
      <circle cx="408" cy="118" r="34" stroke="${t}" /><circle cx="408" cy="118" r="26" stroke="${t}" stroke-width="1.5" />
      ${l(408,124,`2022`,{size:17,fill:t})}
      ${l(408,186,`Nobel Prize`,{fill:t})}
    `)},"p06-l08":{alt:`Two fridges thirty metres apart, joined by a cold pipe. A Qubie sits inside each one, and a wavy line along the pipe shows they are still linked.`,caption:`Two chips, two fridges, thirty metres apart, and still entangled.`,svg:()=>e(`
      <rect x="22" y="52" width="104" height="170" rx="12" /><path d="M22 92 H126 M110 64 V82" />
      <rect x="354" y="52" width="104" height="170" rx="12" /><path d="M354 92 H458 M370 64 V82" />
      ${o(74,160,.8,`unsure`)}${o(406,160,.8,`happy`)}
      <path d="M32 140 l-5 4 M32 170 l-5 4 M116 140 l5 4 M116 170 l5 4" stroke="${u}" />
      ${s(46,72,.7,p)}${s(434,72,.7,p)}
      <path d="M126 134 H354 M126 152 H354" />
      <path d="${a(132,143,216,4,9)}" stroke="${t}" />
      ${l(240,36,`still linked`,{fill:t})}
      ${r(240,112,136,112,{stroke:u})}${r(240,112,344,112,{stroke:u})}
      ${l(240,100,`30 metres`)}
      ${l(240,184,`colder than space`,{fill:u})}
    `)},"p06-l09":{alt:`One coin flies from Alice's post box to Qubie, who already holds the other half of the pair. Qubie is surprised to receive two bits from one coin.`,caption:`Superdense coding: post one coin of a linked pair, deliver two bits.`,svg:()=>e(`
      <rect x="28" y="84" width="64" height="84" rx="8" /><path d="M42 106 H78" stroke-width="4" /><path d="M60 168 V214 M40 214 H80" />
      ${l(60,142,`Alice`)}
      <circle cx="176" cy="118" r="17" stroke="${t}" />
      <path d="M112 108 H146 M104 120 H146 M112 132 H146" stroke="${u}" />
      ${r(202,122,268,138,{stroke:t})}
      ${l(178,168,`one coin sent`)}
      ${o(326,162,1,`wow`)}
      <circle cx="412" cy="162" r="17" stroke="${t}" />
      ${l(412,202,`Bob's half`,{size:14,fill:u})}
      ${c(352,54,[`two bits`,`from one coin?`],334,112)}
      ${l(326,232,`two bits arrive`,{fill:t})}
    `)},"p06-l10":{alt:`On the left a dashed outline shows where Alice's qubit state used to be. A phone line carries two plain bits to the right, where the state appears on Qubie.`,caption:`Teleportation moves the state. The original is gone, and you still phone.`,svg:()=>e(`
      <circle cx="78" cy="132" r="28" stroke="${u}" stroke-dasharray="4 7" />
      <path d="M40 92 L30 82 M78 86 V72 M116 92 L126 82 M34 132 H22" stroke="${u}" />
      ${l(78,138,`poof`,{fill:u,size:14})}
      ${l(82,204,`Alice: gone`,{fill:d})}
      ${_(150,124)}
      <path d="${a(182,132,128,7,5)}" />
      ${r(312,132,326,132)}
      ${l(240,98,`two plain bits`)}${l(240,172,`by phone`,{fill:u})}
      ${o(392,140,1.1,`wow`)}
      ${s(340,86,.9)}${s(446,96,.8)}${s(448,170,.6)}
      ${l(392,204,`Bob: it's here`,{fill:t})}
    `)},"p06-l11":{alt:`A machine with buttons for teleport, secret key and send bits, marked one pair per go. Qubie feeds in a linked pair and says it was the last one.`,caption:`Entanglement gets spent. One pair per trick, then you need more.`,svg:()=>e(`
      <rect x="298" y="26" width="158" height="204" rx="10" />
      ${l(377,54,`one pair, one go`,{fill:t})}
      ${n(316,68,122,30,`teleport`)}
      ${n(316,106,122,30,`secret key`)}
      ${n(316,144,122,30,`send bits`)}
      <rect x="346" y="196" width="62" height="10" rx="4" stroke="${t}" />
      ${v(206,190)}
      ${r(236,192,334,200,{stroke:t,dash:`4 6`})}
      ${o(102,170,1,`unsure`)}
      ${c(112,58,[`that was my`,`last pair`],106,120)}
    `)},"p06-l12":{alt:`Qubie sends upright cards at two walls. The wall with an upright slot lets the card through correctly. The wall with a diagonal slot gives only a coin flip.`,caption:`Same slot as Alice: Bob reads the bit. Other slot: he gets a coin flip.`,svg:()=>e(`
      ${o(48,128,.85,`happy`)}
      <path d="M108 44 V96" stroke="${t}" stroke-width="5" />${r(122,70,160,70)}
      <rect x="170" y="34" width="30" height="72" rx="4" /><rect x="181" y="44" width="8" height="52" rx="3" stroke="${t}" />
      ${r(210,70,244,70)}
      <path d="M260 44 V96" stroke="${t}" stroke-width="5" />${i(286,72)}
      ${l(312,66,`same slot:`,{anchor:`start`,fill:t})}${l(312,86,`bit is right`,{anchor:`start`,fill:t})}
      <path d="M108 148 V200" stroke="${t}" stroke-width="5" />${r(122,174,160,174)}
      <rect x="170" y="138" width="30" height="72" rx="4" /><rect x="181" y="148" width="8" height="52" rx="3" stroke="${d}" transform="rotate(40 185 174)" />
      ${r(210,174,244,174)}
      ${l(266,184,`?`,{size:28,fill:d})}
      ${l(312,170,`other slot:`,{anchor:`start`,fill:d})}${l(312,190,`coin flip`,{anchor:`start`,fill:d})}
    `)},"p06-l13":{alt:`Qubie fans out four cards labelled Bell, CHSH, teleport and keys, and invites you to pick one.`,caption:`Phase 6 in four cards. Pick one and explain it in your own words.`,svg:()=>{let n=[`Bell`,`CHSH`,`teleport`,`keys`].map((e,n)=>{let r=-27+n*18,i=n===2,a=i?16:0;return`<g transform="translate(318 336) rotate(${r})"><rect x="-32" y="${-262-a}" width="64" height="86" rx="6" stroke="${i?t:p}" />${l(0,-214-a,e,{size:14,fill:i?t:p})}</g>`}).join(``);return e(`
        ${n}
        ${o(84,168,1,`smug`)}
        ${c(96,58,[`pick a card.`,`any card.`],90,118)}
        ${l(318,218,`the whole phase, in plain words`,{fill:u})}
      `)}}};export{y as default};