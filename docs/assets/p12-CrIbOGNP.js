import{_ as e,b as t,c as n,d as r,f as i,g as a,h as o,l as s,m as c,o as l,s as u,u as d,v as f,x as p,y as m}from"./index-B0oXH3RX.js";var h=(e,t)=>`<rect x="${e}" y="${t-30}" width="34" height="22" rx="3" /><circle cx="${e+8}" cy="${t-4}" r="4" /><circle cx="${e+26}" cy="${t-4}" r="4" /><circle cx="${e+17}" cy="${t-19}" r="5" fill="${u}" stroke="none" />`,g=e=>`<rect x="${e-35}" y="150" width="70" height="12" /><rect x="${e-25}" y="162" width="50" height="30" />`,_=(e,t,n,r,i,a,s,c=14)=>{let l=a<e?e:e+n,u=Math.min(Math.max(s,t+14),t+r-14);return`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="12" /><path d="M${l} ${u-7} L${a} ${s} L${l} ${u+7}" />`+o(e+n/2,t+(r-(i.length-1)*(c+4))/2+c*.35,i,{size:c,lead:c+4})},v={"p12-l01":{alt:`A clipboard with five ticked items: qubits, reset, wait, gates, measure. Qubie in a chef's hat stands next to a steaming pot and says: miss one item, no dinner.`,caption:`Five things every quantum computer needs. Skip one and there is no dinner.`,svg:()=>c(`
      <rect x="40" y="32" width="170" height="198" rx="6" /><rect x="100" y="22" width="50" height="18" rx="4" />
      ${[`qubits`,`reset`,`wait`,`gates`,`measure`].map((e,n)=>t(72,70+n*32,.8)+f(96,76+n*32,e,{anchor:`start`,size:16})).join(``)}
      ${a(320,165,1.1,`happy`)}
      <path d="M293 147 L319 133 L314 121 L288 135 Z" /><path d="M288 135 Q274 121 288 111 Q290 95 306 101 Q320 93 322 109 Q328 115 314 121" />
      <path d="M392 178 H446 V206 Q446 214 438 214 H400 Q392 214 392 206 Z" /><path d="M392 188 h-9 M446 188 h9 M386 178 H452" />
      <path d="M406 166 q-6 -8 0 -16 q6 -8 0 -16 M432 166 q-6 -8 0 -16 q6 -8 0 -16" stroke="${u}" />
      ${i(378,52,[`Miss one item:`,`no dinner.`],350,108)}
    `)},"p12-l02":{alt:`A tiny chip labelled transmon next to a larger grain of rice. Gentle microwaves reach the chip. A thermometer reads colder than space. A chilly Qubie says it only flips when asked.`,caption:`Smaller than a grain of rice, colder than space, flipped by microwaves.`,svg:()=>c(`
      ${f(100,36,`gentle microwaves`,{fill:u})}
      <path d="${p(24,70,42,7,3)}" stroke="${u}" />${d(68,72,82,106,{stroke:u,head:7})}
      <rect x="72" y="112" width="32" height="32" rx="3" stroke="${u}" /><path d="M66 120 h6 M66 136 h6 M104 120 h6 M104 136 h6 M80 106 v6 M96 106 v6 M80 144 v6 M96 144 v6" stroke="${u}" />
      <ellipse cx="192" cy="130" rx="34" ry="12" transform="rotate(-12 192 130)" /><path d="M170 132 q20 -8 40 -8" stroke="${l}" />
      ${f(88,176,`transmon`,{fill:u})}${f(192,176,`grain of rice`)}
      <rect x="283" y="34" width="14" height="136" rx="7" /><circle cx="290" cy="182" r="13" /><circle cx="290" cy="182" r="6" fill="${n}" stroke="none" />
      <path d="M303 60 h8 M303 85 h8 M303 110 h8 M303 135 h8" stroke="${l}" />
      ${f(290,224,`colder than space`)}
      ${e(240,82,.6,l)}${e(352,132,.6,l)}${e(452,208,.6,l)}${e(40,206,.6,l)}
      ${a(412,152,1,`happy`)}
      ${i(396,50,[`Brrr. But I only`,`flip when asked.`],406,104,{size:13})}
    `)},"p12-l03":{alt:`Four boxes nested inside each other like a nesting doll, each colder than the last. A cable with speed bumps runs down to the chip in the innermost, coldest box. Qubie thinks the chip has the best room in the house.`,caption:`Cold boxes inside cold boxes. The chip lives in the coldest one.`,svg:()=>c(`
      <rect x="40" y="24" width="200" height="210" rx="6" /><rect x="62" y="60" width="156" height="166" rx="6" /><rect x="84" y="96" width="112" height="122" rx="6" />
      <rect x="106" y="132" width="68" height="78" rx="6" stroke="${u}" />
      <rect x="126" y="178" width="28" height="18" rx="2" stroke="${u}" /><circle cx="140" cy="187" r="2.5" fill="${u}" stroke="none" />
      <path d="M140 14 V178" stroke="${l}" />
      <rect x="132" y="38" width="16" height="10" rx="3" /><rect x="132" y="74" width="16" height="10" rx="3" /><rect x="132" y="110" width="16" height="10" rx="3" />
      ${f(160,48,`speed bump`,{size:13,anchor:`start`,fill:l})}
      ${f(266,46,`room temperature`,{anchor:`start`})}<path d="M260 41 H244" />
      ${f(266,82,`colder`,{anchor:`start`})}<path d="M260 77 H222" />
      ${f(266,118,`colder still`,{anchor:`start`})}<path d="M260 113 H200" />
      ${f(266,160,`coldest: chip`,{anchor:`start`,fill:u})}${d(260,155,178,155,{stroke:u,head:7})}
      ${a(422,200,.9,`smug`)}
      ${m(408,86,[`best room`,`in the house`],428,150,{size:13})}
    `)},"p12-l04":{alt:`Three boxes of electronics follow one master clock and send pulses that reach the chip at the same instant. Qubie conducts them with a baton like an orchestra.`,caption:`Every pulse must land on the beat, so everyone follows one clock.`,svg:()=>c(`
      <circle cx="62" cy="50" r="27" stroke="${u}" /><path d="M62 50 V32 M62 50 L74 56" stroke="${u}" />
      ${f(100,44,`one master`,{anchor:`start`,fill:u})}${f(100,64,`clock`,{anchor:`start`,fill:u})}
      <path d="M38 64 Q18 74 18 94 V205 M18 115 H30 M18 160 H30 M18 205 H30" stroke="${l}" stroke-dasharray="4 6" />
      ${[100,145,190].map(e=>`<rect x="30" y="${e}" width="70" height="30" rx="5" /><circle cx="48" cy="${e+15}" r="6" /><path d="M64 ${e+15} h24" stroke="${l}" /><path d="M100 ${e+15} H258 q11 -26 22 0 H335" />`).join(``)}
      <path d="M269 86 V230" stroke="${u}" stroke-dasharray="5 8" />${f(262,76,`same instant`,{fill:u})}
      <rect x="335" y="98" width="36" height="124" rx="4" stroke="${u}" />${f(353,143,`chip`,{size:13,fill:u})}
      ${a(425,160,.9,`happy`)}
      <path d="M398 150 L383 122" stroke="${u}" stroke-width="3" /><path d="M390 108 q8 2 10 10" stroke="${l}" />
      ${i(404,46,[`And... now!`],424,108)}
    `)},"p12-l05":{alt:`A workbench under a sign saying qubit workshop. Qubie sends three sheets out into the world: gentle readout, fast reset, catching errors. A note says published, not secret.`,caption:`A workshop that gives its best tricks away. That is how they spread.`,svg:()=>c(`
      <path d="M92 20 V32 M168 20 V32" />${r(56,32,148,34,`qubit workshop`)}
      <path d="M28 172 H228 M44 172 V218 M212 172 V218" />
      <rect x="56" y="154" width="32" height="18" rx="2" stroke="${u}" /><path d="M62 150 v4 M72 150 v4 M82 150 v4" stroke="${u}" />
      <path d="M110 164 L146 140 M146 140 l10 -4 M146 140 l5 -10" stroke-width="3" />
      <path d="M196 172 V128 L176 112" /><path d="M162 116 L176 100 L188 114 Z" />
      ${a(266,156,.9,`happy`)}
      <path d="M294 132 L314 78 M298 146 L326 122 M298 164 L314 172" stroke="${l}" stroke-dasharray="3 6" />
      ${r(318,34,134,34,`gentle readout`,{stroke:u,size:14,rx:3})}
      ${r(334,92,118,34,`fast reset`,{stroke:u,size:14,rx:3})}
      ${r(318,150,138,34,`catching errors`,{stroke:u,size:14,rx:3})}
      ${f(380,224,`published, not secret`,{size:14})}
    `)},"p12-l06":{alt:`Five atoms float in a neat row between two metal plates, held by an electric field. A laser points at one of them. A snail sits below, labelled slow but careful. Qubie says: still steady, take your time.`,caption:`Single atoms floating in a row: very accurate, in no hurry at all.`,svg:()=>c(`
      ${f(195,34,`electric field holds them`,{size:14})}
      <rect x="100" y="48" width="190" height="14" rx="4" /><rect x="100" y="152" width="190" height="14" rx="4" />
      <path d="M128 68 v12 M168 68 v12 M222 68 v12 M262 68 v12 M128 146 v-12 M168 146 v-12 M222 146 v-12 M262 146 v-12" stroke="${l}" stroke-dasharray="3 5" />
      <path d="M115 107 H275" stroke="${l}" stroke-dasharray="2 6" />
      ${[115,155,195,235,275].map(e=>`<circle cx="${e}" cy="107" r="10" stroke="${u}" /><path d="M${e-4} 107 h8 M${e} 103 v8" stroke="${u}" stroke-width="1.8" />`).join(``)}
      ${r(22,196,56,28,`laser`,{size:14})}
      <path d="M62 194 L108 118" stroke="${s}" stroke-dasharray="6 5" />
      <circle cx="170" cy="204" r="15" /><path d="M163 204 a7 7 0 1 1 7 7" />
      <path d="M150 220 H198 Q208 220 206 208" /><path d="M204 208 l3 -11 M208 210 l9 -8" />
      ${f(228,222,`slow, but careful`,{anchor:`start`})}
      ${a(408,140,1,`happy`)}
      ${i(392,50,[`Still steady.`,`Take your time.`],404,92)}
    `)},"p12-l07":{alt:`A little railway. Wagons each carrying one ion wait in zone A, and one wagon is shuttled along a branch line to join others in zone B. Qubie the stationmaster waves a flag.`,caption:`One row gets crowded, so ions are shunted between small zones like wagons.`,svg:()=>c(`
      <path d="M20 200 H460" /><path d="M36 200 v7 M66 200 v7 M96 200 v7 M126 200 v7 M156 200 v7 M186 200 v7 M216 200 v7 M246 200 v7 M276 200 v7 M306 200 v7 M336 200 v7 M366 200 v7 M396 200 v7 M426 200 v7 M452 200 v7" stroke="${l}" />
      <path d="M180 200 Q225 200 245 165 Q262 132 300 132 H460" />
      ${h(34,200)}${h(76,200)}${h(118,200)}
      ${h(300,132)}${h(384,132)}${h(424,132)}
      <path d="M288 112 h-12 M288 122 h-16" stroke="${u}" />
      <path d="M196 186 Q222 180 236 152" stroke="${u}" stroke-dasharray="5 6" /><path d="M226 156 L237 150 L240 163" stroke="${u}" />
      ${f(176,164,`shuttle`,{fill:u})}
      ${f(94,234,`zone A`)}${f(420,90,`zone B`)}
      ${a(112,104,.9,`happy`)}
      <path d="M88 108 L72 64" /><path d="M72 64 L50 70 L76 80" stroke="${u}" />
      ${i(262,46,[`Row full at fifty.`,`Change here.`],142,88)}
    `)},"p12-l08":{alt:`Two photons pass each other without looking. A third photon is a dashed outline labelled gone missing. Qubie tells the two they should really talk.`,caption:`Photons hardly ever go wrong. They also ignore each other and wander off.`,svg:()=>c(`
      ${f(182,34,`they ignore each other`)}
      <path d="${p(58,78,66,7,3)}" stroke="${u}" /><circle cx="140" cy="78" r="15" stroke="${u}" />
      <circle cx="143" cy="75" r="2.2" fill="${n}" stroke="none" /><circle cx="150" cy="75" r="2.2" fill="${n}" stroke="none" /><path d="M142 84 h8" />
      <circle cx="226" cy="120" r="15" stroke="${u}" /><path d="${p(242,120,66,7,3)}" stroke="${u}" />
      <circle cx="216" cy="117" r="2.2" fill="${n}" stroke="none" /><circle cx="223" cy="117" r="2.2" fill="${n}" stroke="none" /><path d="M216 126 h8" />
      ${d(166,78,190,78,{stroke:l,head:6})}${d(200,120,176,120,{stroke:l,head:6})}
      <circle cx="404" cy="84" r="15" stroke="${s}" stroke-dasharray="4 6" /><path d="M338 84 h46" stroke="${s}" stroke-dasharray="3 7" />
      ${f(396,126,`gone missing`,{fill:s})}
      ${a(140,194,.9,`unsure`)}
      ${_(208,168,140,54,[`You two should`,`really talk.`],172,196)}
    `)},"p12-l09":{alt:`A board of laser spots, about half of them holding an atom. A laser tweezer drags a spare atom into an empty spot. One atom flies off the board. Qubie asks for a tidy board.`,caption:`Atoms on a board you can rearrange. Now and then one makes a run for it.`,svg:()=>{let e=[[1,1,0,1],[1,1,1,0],[0,1,1,1]],t=``;return e.forEach((e,n)=>e.forEach((e,r)=>{let i=52+r*48,a=72+n*46;t+=`<circle cx="${i}" cy="${a}" r="14" stroke="${l}" stroke-dasharray="4 5" />`+(e?`<circle cx="${i}" cy="${a}" r="6" fill="${u}" stroke="none" />`:``)})),c(`
        ${t}
        ${f(252,30,`laser tweezer`)}
        <path d="M238 40 L250 110 M266 40 L254 110" stroke="${s}" stroke-dasharray="6 5" />
        <circle cx="252" cy="118" r="6" fill="${u}" stroke="none" />${d(240,118,216,118,{stroke:u,head:7})}
        ${f(124,226,`half the spots start empty`,{size:14})}
        <circle cx="330" cy="204" r="6" fill="${s}" stroke="none" /><path d="M316 196 l-12 -7 M316 206 h-14" stroke="${s}" />
        ${f(352,234,`one got away`,{size:14,fill:s})}
        ${a(404,150,1,`happy`)}
        ${i(392,58,[`Tidy board,`,`please.`],400,102)}
      `)}},"p12-l10":{alt:`Three museum pedestals. One holds a tiny spinning electron, one a knot in a rope, one a diamond. Each has a strength and a weakness written below. Qubie remarks that every one has a catch.`,caption:`More ways to make a qubit. Each buys one advantage and pays for it.`,svg:()=>c(`
      ${g(80)}${g(200)}${g(320)}
      <circle cx="80" cy="112" r="17" stroke="${u}" />${d(80,140,80,76,{stroke:u})}
      <path d="M160 128 C192 128 218 96 202 90 C186 86 190 128 240 122" stroke-width="4" />
      <path d="M300 104 L310 90 H330 L340 104 L320 136 Z M300 104 H340 M310 90 L320 104 L330 90 M320 104 V136" stroke="${u}" />
      ${f(76,212,`electron spin`,{size:14})}${f(76,232,`tiny, few so far`,{size:13,fill:l})}
      ${f(200,212,`knot`,{size:14})}${f(200,232,`unproven`,{size:13,fill:s})}
      ${f(322,212,`diamond flaw`,{size:14})}${f(322,232,`great sensor`,{size:13,fill:l})}
      ${a(420,150,1,`curious`)}
      ${i(402,48,[`Every one`,`has a catch.`],416,102)}
    `)},"p12-l11":{alt:`A pegboard with five tools: a hammer for transmons, tweezers for ions, a paintbrush for photons, a toy brick with an aerial for atoms and a tiny screwdriver for spins. Qubie wonders which one wins.`,caption:`Fast hammer, careful tweezers, tiny screwdriver. No tool is perfect.`,svg:()=>c(`
      <rect x="20" y="28" width="332" height="156" rx="6" stroke="${l}" />
      <path d="M55 160 V84" stroke-width="4" /><rect x="34" y="62" width="42" height="20" rx="3" stroke="${u}" />
      <path d="M112 58 L122 162 L132 58" stroke="${u}" />
      <path d="M190 56 V118" stroke-width="4" /><rect x="183" y="118" width="14" height="12" stroke="${u}" /><path d="M183 130 Q190 166 197 130" stroke="${u}" />
      <path d="M206 150 q8 8 0 16" stroke="${l}" stroke-dasharray="2 5" />
      <rect x="238" y="118" width="42" height="28" rx="2" stroke="${u}" /><rect x="245" y="110" width="10" height="8" /><rect x="263" y="110" width="10" height="8" />
      <path d="M259 110 V78" /><circle cx="259" cy="74" r="3" fill="${n}" stroke="none" /><path d="M268 66 q7 8 0 16 M250 66 q-7 8 0 16" stroke="${l}" />
      <rect x="320" y="84" width="12" height="28" rx="4" stroke="${u}" /><path d="M326 112 V150 M322 150 h8" />
      ${f(55,208,`transmons`,{size:13})}${f(122,208,`ions`,{size:13})}${f(190,208,`photons`,{size:13})}${f(259,208,`atoms`,{size:13})}${f(326,208,`spins`,{size:13})}
      ${a(418,160,1,`unsure`)}
      ${m(416,52,[`Which one`,`wins?`],426,112,{w:96})}
    `)},"p12-l12":{alt:`A university, a research lab and a factory standing close together, with arrows for people and ideas moving between them. Qubie walks between them carrying a suitcase.`,caption:`A university, a lab and companies next door, all feeding each other.`,svg:()=>c(`
      <path d="M40 122 L90 92 L140 122 Z" /><rect x="46" y="122" width="88" height="48" /><path d="M62 128 V166 M80 128 V166 M100 128 V166 M118 128 V166" />
      ${f(90,194,`university`)}
      <rect x="196" y="30" width="90" height="52" rx="3" /><rect x="208" y="42" width="16" height="14" /><rect x="233" y="42" width="16" height="14" /><rect x="258" y="42" width="16" height="14" /><path d="M234 82 V66 h14 V82" />
      ${f(241,104,`research lab`)}
      <path d="M345 170 V132 L370 146 V132 L395 146 V132 L420 146 V170 Z" /><rect x="424" y="106" width="14" height="64" /><path d="M431 98 q-6 -8 0 -14 q6 -6 0 -14" stroke="${l}" />
      ${f(390,194,`companies`)}
      ${d(128,96,190,64,{stroke:u})}<path d="M139 98 L128 96 L132 86" stroke="${u}" />
      ${f(132,62,`people`,{fill:u})}
      ${d(292,64,366,122,{stroke:u})}<path d="M303 66 L292 64 L294 75" stroke="${u}" />
      ${f(360,76,`ideas`,{fill:u})}
      <path d="M150 208 H200 M286 208 H336" stroke="${l}" stroke-dasharray="3 7" />
      ${a(236,170,.8,`happy`)}
      <rect x="262" y="182" width="24" height="17" rx="2" /><path d="M269 182 v-5 h10 v5" />
      ${f(240,236,`ten kilometres apart`,{size:14,fill:l})}
    `)},"p12-l13":{alt:`A billboard titled roadmap shows a staircase shooting upwards. Qubie, in a hard hat and holding a clipboard, asks about last year's job.`,caption:`Judge a roadmap like a builder's quote: by the last job they finished.`,svg:()=>c(`
      <rect x="30" y="28" width="222" height="144" rx="4" /><path d="M70 172 V214 M212 172 V214" />
      ${f(100,60,`ROADMAP`,{size:17,weight:700})}
      <path d="M50 156 H100 V136 H145 V112 H190 V84 H232 V50" stroke="${u}" stroke-width="3" /><path d="M224 60 L232 48 L240 60" stroke="${u}" stroke-width="3" />
      ${f(141,236,`a plan, not a promise`)}
      ${a(372,165,1.1,`curious`)}
      <path d="M340 148 H404" stroke="${u}" stroke-width="4" /><path d="M346 148 Q348 124 372 122 Q396 124 398 148" stroke="${u}" />
      <rect x="414" y="164" width="30" height="40" rx="3" /><path d="M423 160 h12 v8 h-12 Z" /><path d="M421 180 h16 M421 190 h16" stroke="${l}" />
      ${i(372,56,[`Nice. And last`,`year's job?`],368,114)}
    `)},"p12-l14":{alt:`Qubie in a sweatband looks something up in an open book labelled Beginner text. A dumbbell lies on the gym floor. Qubie says it is not cheating, it is revision.`,caption:`Stuck on a problem? Looking back at the lesson is revision, not cheating.`,svg:()=>c(`
      ${a(120,155,1.1,`curious`)}
      <path d="M93 136 Q120 124 147 136" stroke="${u}" stroke-width="4" />
      <path d="M178 150 L220 140 L262 150 V196 L220 186 L178 196 Z M220 140 V186" />
      <path d="M188 160 l22 -5 M188 172 l22 -5 M230 155 l22 5 M230 167 l22 5" stroke="${l}" />
      ${f(220,222,`Beginner text`,{fill:u})}
      <path d="M352 196 H412" stroke-width="4" /><rect x="340" y="180" width="12" height="32" rx="3" /><rect x="412" y="180" width="12" height="32" rx="3" />
      ${f(382,236,`practice gym`,{fill:l})}
      ${_(196,52,170,54,[`It's not cheating.`,`It's revision.`],160,112)}
    `)}};export{v as default};