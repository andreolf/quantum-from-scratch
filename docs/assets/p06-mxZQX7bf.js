import{_ as e,b as t,c as n,d as r,f as i,g as a,l as o,m as s,o as c,p as l,s as u,u as d,v as f,x as p}from"./index-B0oXH3RX.js";var m=(e,t,r,i,a=n)=>{let o=`<rect x="${e}" y="${t}" width="${r}" height="${i}" stroke="${a}" />`;for(let n=1;n<=3;n++)o+=`<path d="M${e+8} ${t+n*i/4} H${e+r-(n===3?r/3:8)}" stroke="${a}" stroke-width="1.5" />`;return o},h=(e,t)=>`<rect x="${e}" y="${t}" width="50" height="50" rx="9" stroke="${u}" />`+[[13,13],[25,25],[37,37]].map(([n,r])=>`<circle cx="${e+n}" cy="${t+r}" r="4" fill="${u}" stroke="none" />`).join(``),g=(e,t,r,i,a=n)=>`<rect x="${e}" y="${t}" width="124" height="92" rx="5" stroke="${a}" /><path d="M${e} ${t+34} H${e+124}" stroke="${a}" stroke-width="1.5" />`+f(e+62,t+24,r,{fill:a})+f(e+62,t+70,i,{size:19,fill:a}),_=(e,t,r=n)=>`<path d="M${e-22} ${t+6} Q${e} ${t-20} ${e+22} ${t+6}" stroke="${r}" stroke-width="4" /><circle cx="${e-22}" cy="${t+9}" r="6" stroke="${r}" /><circle cx="${e+22}" cy="${t+9}" r="6" stroke="${r}" />`,v=(e,t,n=u)=>`<circle cx="${e-12}" cy="${t}" r="7" stroke="${n}" /><circle cx="${e+12}" cy="${t}" r="7" stroke="${n}" /><path d="M${e-5} ${t} H${e+5}" stroke="${n}" />`,y={"p06-l01":{alt:`Left: two marbles, each with its own sheet of notes. Right: two linked coins that share a single sheet. Qubie tries to cut the shared sheet in two with scissors and cannot.`,caption:`Product: a sheet of notes each. Entangled: one sheet, and it won't split.`,svg:()=>s(`
      ${f(97,34,`product`)}
      ${m(45,52,44,56)}${m(105,52,44,56)}
      <path d="M67 112 V130 M127 112 V130" stroke="${c}" stroke-dasharray="3 5" />
      <circle cx="67" cy="152" r="17" /><circle cx="127" cy="152" r="17" />
      ${f(97,204,`a sheet each`)}
      ${f(372,34,`entangled`,{fill:u})}
      ${m(312,52,120,56,u)}
      <path d="M372 112 V130" stroke="${c}" stroke-dasharray="3 5" />
      <circle cx="337" cy="152" r="17" stroke="${u}" /><circle cx="407" cy="152" r="17" stroke="${u}" />
      <path d="${p(354,152,36,5,2)}" stroke="${u}" />
      ${f(372,204,`one sheet for the pair`,{fill:u})}
      ${a(212,168,1,`unsure`)}
      <path d="M262 74 L304 84 M262 92 L304 76" /><circle cx="256" cy="72" r="6" /><circle cx="256" cy="94" r="6" />
      ${f(228,62,`won't cut`,{fill:o,size:14})}
    `)},"p06-l02":{alt:`Two dice on opposite sides of a planet both show three. Qubie stands on top of the planet, astonished.`,caption:`A Bell pair is two magic dice: far apart, yet always the same number.`,svg:()=>s(`
      <path d="M94 238 A160 160 0 0 1 386 238" />
      <path d="M170 196 q14 -12 26 0 q10 10 24 2 M270 180 q16 -8 28 4 q8 8 22 4 M218 222 q20 -10 40 0" stroke="${c}" stroke-width="1.8" />
      ${h(36,92)}${h(394,92)}
      <path d="M92 117 H206 M274 117 H388" stroke="${u}" stroke-dasharray="3 8" />
      ${f(61,168,`here`)}${f(419,168,`far away`)}
      ${f(240,32,`same number, every time`,{fill:u})}
      ${a(240,106,1,`wow`)}
    `)},"p06-l03":{alt:`Alice's notepad and Bob's notepad list the same run of heads and tails. A telephone sits between them. Qubie notes that each list looks random on its own.`,caption:`The match only shows up when they compare notes. No message gets sent.`,svg:()=>s(`
      ${g(26,34,`Alice`,`H T T H`)}
      ${g(330,34,`Bob`,`H T T H`,u)}
      ${_(240,62)}
      <path d="M154 80 H206 M274 80 H326" stroke="${c}" stroke-dasharray="4 6" />
      ${f(240,112,`compare by phone`,{fill:c})}
      ${a(240,172,.8,`curious`)}
      ${f(88,160,`looks random`)}${f(392,160,`looks random`)}
      ${f(240,230,`together: a perfect match`,{fill:u})}
    `)},"p06-l04":{alt:`One Qubie strains to send thought waves to another. The waves are crossed out and labelled telepathy. The second Qubie says it got nothing and asks for a phone call.`,caption:`Entangled qubits don't chat. To compare results you still need a phone.`,svg:()=>s(`
      ${a(80,160,1,`smug`)}
      <path d="M46 126 L36 116 M42 138 L28 134 M114 126 L124 116" stroke="${c}" />
      ${[150,180,210].map(e=>`<path d="M${e} 126 Q${e+22} 152 ${e} 178" stroke="${c}" />`).join(``)}
      ${l(190,152,4.2)}
      ${f(190,96,`telepathy`,{fill:o})}
      ${a(340,165,1,`sleepy`)}
      ${i(372,62,[`got nothing.`,`phone me.`],350,118)}
      ${_(425,170)}
      ${f(240,232,`nothing travels between them`,{fill:c})}
    `)},"p06-l05":{alt:`A photocopier shows an error and smokes. The copy in its tray is a blurry smudge. Qubie explains that it is not broken, it is just physics.`,caption:`No machine can copy an unknown qubit. Not a fault: a law of physics.`,svg:()=>s(`
      <rect x="40" y="122" width="190" height="86" rx="6" />
      <path d="M52 122 L64 98 H206 L218 122" />
      <rect x="166" y="136" width="52" height="24" rx="4" stroke="${o}" />${f(192,153,`error`,{size:13,fill:o})}
      <path d="M56 176 H150 M56 190 H120" stroke="${c}" stroke-width="1.8" />
      <path d="M230 186 H286 L294 174" /><rect x="238" y="146" width="46" height="36" />
      <circle cx="261" cy="164" r="11" stroke="${o}" stroke-dasharray="3 5" />
      <path d="M100 88 q-9 -10 0 -20 q9 -10 0 -20 M135 90 q-9 -12 0 -24 q9 -12 0 -24 M170 88 q-9 -10 0 -20 q9 -10 0 -20" stroke="${o}" />
      ${f(150,232,`unknown qubit in, smudge out`)}
      ${a(388,168,1,`smug`)}
      ${i(382,62,[`not broken.`,`just physics.`],390,118)}
    `)},"p06-l06":{alt:`A scoreboard between two Qubies who each hold a card. The bar for an ordinary plan reaches 75 wins in 100 games, the bar for an entangled pair reaches 85.`,caption:`Best ordinary plan: 75 wins in 100. With entanglement: about 85.`,svg:()=>s(`
      ${f(240,34,`wins in 100 games, no talking`)}
      <path d="M170 200 H315" />
      <rect x="188" y="95" width="42" height="105" /><rect x="256" y="81" width="42" height="119" stroke="${u}" />
      ${f(209,86,`75`,{size:18})}${f(277,72,`85`,{size:18,fill:u})}
      ${f(200,222,`plain plan`,{anchor:`end`})}${f(250,222,`entangled`,{anchor:`start`,fill:u})}
      ${a(62,150,1,`happy`)}
      <rect x="104" y="112" width="28" height="38" rx="4" />${f(118,138,`0`,{size:18})}
      ${a(420,150,1,`smug`)}
      <rect x="350" y="112" width="28" height="38" rx="4" />${f(364,138,`1`,{size:18})}
    `)},"p06-l07":{alt:`A sheet marked hidden instructions is crossed out. Qubie inspects it with a magnifying glass. A medal marked 2022 hangs to the right.`,caption:`Fifty years of careful checking: no hidden instructions. One Nobel Prize.`,svg:()=>s(`
      <rect x="26" y="56" width="140" height="96" rx="4" />
      ${f(96,98,`hidden`)}${f(96,120,`instructions`)}
      ${l(96,104,5.2)}
      ${f(96,186,`none found`,{fill:o})}
      ${a(256,160,1.1,`curious`)}
      <circle cx="194" cy="118" r="19" stroke="${u}" /><path d="M207 132 L224 150" stroke="${u}" stroke-width="4.5" />
      <path d="M386 26 L400 84 M430 26 L416 84 M386 26 H430" />
      <circle cx="408" cy="118" r="34" stroke="${u}" /><circle cx="408" cy="118" r="26" stroke="${u}" stroke-width="1.5" />
      ${f(408,124,`2022`,{size:17,fill:u})}
      ${f(408,186,`Nobel Prize`,{fill:u})}
    `)},"p06-l08":{alt:`Two fridges thirty metres apart, joined by a cold pipe. A Qubie sits inside each one, and a wavy line along the pipe shows they are still linked.`,caption:`Two chips, two fridges, thirty metres apart, and still entangled.`,svg:()=>s(`
      <rect x="22" y="52" width="104" height="170" rx="12" /><path d="M22 92 H126 M110 64 V82" />
      <rect x="354" y="52" width="104" height="170" rx="12" /><path d="M354 92 H458 M370 64 V82" />
      ${a(74,160,.8,`unsure`)}${a(406,160,.8,`happy`)}
      <path d="M32 140 l-5 4 M32 170 l-5 4 M116 140 l5 4 M116 170 l5 4" stroke="${c}" />
      ${e(46,72,.7,n)}${e(434,72,.7,n)}
      <path d="M126 134 H354 M126 152 H354" />
      <path d="${p(132,143,216,4,9)}" stroke="${u}" />
      ${f(240,36,`still linked`,{fill:u})}
      ${d(240,112,136,112,{stroke:c})}${d(240,112,344,112,{stroke:c})}
      ${f(240,100,`30 metres`)}
      ${f(240,184,`colder than space`,{fill:c})}
    `)},"p06-l09":{alt:`One coin flies from Alice's post box to Qubie, who already holds the other half of the pair. Qubie is surprised to receive two bits from one coin.`,caption:`Superdense coding: post one coin of a linked pair, deliver two bits.`,svg:()=>s(`
      <rect x="28" y="84" width="64" height="84" rx="8" /><path d="M42 106 H78" stroke-width="4" /><path d="M60 168 V214 M40 214 H80" />
      ${f(60,142,`Alice`)}
      <circle cx="176" cy="118" r="17" stroke="${u}" />
      <path d="M112 108 H146 M104 120 H146 M112 132 H146" stroke="${c}" />
      ${d(202,122,268,138,{stroke:u})}
      ${f(178,168,`one coin sent`)}
      ${a(326,162,1,`wow`)}
      <circle cx="412" cy="162" r="17" stroke="${u}" />
      ${f(412,202,`Bob's half`,{size:14,fill:c})}
      ${i(352,54,[`two bits`,`from one coin?`],334,112)}
      ${f(326,232,`two bits arrive`,{fill:u})}
    `)},"p06-l10":{alt:`On the left a dashed outline shows where Alice's qubit state used to be. A phone line carries two plain bits to the right, where the state appears on Qubie.`,caption:`Teleportation moves the state. The original is gone, and you still phone.`,svg:()=>s(`
      <circle cx="78" cy="132" r="28" stroke="${c}" stroke-dasharray="4 7" />
      <path d="M40 92 L30 82 M78 86 V72 M116 92 L126 82 M34 132 H22" stroke="${c}" />
      ${f(78,138,`poof`,{fill:c,size:14})}
      ${f(82,204,`Alice: gone`,{fill:o})}
      ${_(150,124)}
      <path d="${p(182,132,128,7,5)}" />
      ${d(312,132,326,132)}
      ${f(240,98,`two plain bits`)}${f(240,172,`by phone`,{fill:c})}
      ${a(392,140,1.1,`wow`)}
      ${e(340,86,.9)}${e(446,96,.8)}${e(448,170,.6)}
      ${f(392,204,`Bob: it's here`,{fill:u})}
    `)},"p06-l11":{alt:`A machine with buttons for teleport, secret key and send bits, marked one pair per go. Qubie feeds in a linked pair and says it was the last one.`,caption:`Entanglement gets spent. One pair per trick, then you need more.`,svg:()=>s(`
      <rect x="298" y="26" width="158" height="204" rx="10" />
      ${f(377,54,`one pair, one go`,{fill:u})}
      ${r(316,68,122,30,`teleport`)}
      ${r(316,106,122,30,`secret key`)}
      ${r(316,144,122,30,`send bits`)}
      <rect x="346" y="196" width="62" height="10" rx="4" stroke="${u}" />
      ${v(206,190)}
      ${d(236,192,334,200,{stroke:u,dash:`4 6`})}
      ${a(102,170,1,`unsure`)}
      ${i(112,58,[`that was my`,`last pair`],106,120)}
    `)},"p06-l12":{alt:`Qubie sends upright cards at two walls. The wall with an upright slot lets the card through correctly. The wall with a diagonal slot gives only a coin flip.`,caption:`Same slot as Alice: Bob reads the bit. Other slot: he gets a coin flip.`,svg:()=>s(`
      ${a(48,128,.85,`happy`)}
      <path d="M108 44 V96" stroke="${u}" stroke-width="5" />${d(122,70,160,70)}
      <rect x="170" y="34" width="30" height="72" rx="4" /><rect x="181" y="44" width="8" height="52" rx="3" stroke="${u}" />
      ${d(210,70,244,70)}
      <path d="M260 44 V96" stroke="${u}" stroke-width="5" />${t(286,72)}
      ${f(312,66,`same slot:`,{anchor:`start`,fill:u})}${f(312,86,`bit is right`,{anchor:`start`,fill:u})}
      <path d="M108 148 V200" stroke="${u}" stroke-width="5" />${d(122,174,160,174)}
      <rect x="170" y="138" width="30" height="72" rx="4" /><rect x="181" y="148" width="8" height="52" rx="3" stroke="${o}" transform="rotate(40 185 174)" />
      ${d(210,174,244,174)}
      ${f(266,184,`?`,{size:28,fill:o})}
      ${f(312,170,`other slot:`,{anchor:`start`,fill:o})}${f(312,190,`coin flip`,{anchor:`start`,fill:o})}
    `)},"p06-l13":{alt:`Qubie fans out four cards labelled Bell, CHSH, teleport and keys, and invites you to pick one.`,caption:`Phase 6 in four cards. Pick one and explain it in your own words.`,svg:()=>{let e=[`Bell`,`CHSH`,`teleport`,`keys`].map((e,t)=>{let r=-27+t*18,i=t===2,a=i?16:0;return`<g transform="translate(318 336) rotate(${r})"><rect x="-32" y="${-262-a}" width="64" height="86" rx="6" stroke="${i?u:n}" />${f(0,-214-a,e,{size:14,fill:i?u:n})}</g>`}).join(``);return s(`
        ${e}
        ${a(84,168,1,`smug`)}
        ${i(96,58,[`pick a card.`,`any card.`],90,118)}
        ${f(318,218,`the whole phase, in plain words`,{fill:c})}
      `)}}};export{y as default};