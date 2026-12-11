import{_ as e,b as t,c as n,d as r,h as i,l as a,m as o,p as s,s as c,u as l,v as u,x as d,y as f}from"./index-JS4C6H0v.js";var p=(e,t,n,r,i=a)=>`<path d="M${e+10} ${n} H${e} V${r} H${e+10} M${t-10} ${n} H${t} V${r} H${t-10}" stroke="${i}" />`,m=(e,t,r,i,a=n)=>`<path d="M${e} ${t} V${t+r} M${e+r*.95} ${t} L${e+r*1.3} ${t+r/2} L${e+r*.95} ${t+r}" stroke="${a}" />`+(i?f(e+r*.5,t+r*.78,i,{size:Math.round(r*.7),fill:a}):``),h=(e,t)=>`<circle cx="${e}" cy="${t}" r="9" /><path d="M${e} ${t-9} q2 -6 7 -7" />`,g=(e,t)=>`<path d="M${e} ${t-11} q-5 1 -5 7 q-6 4 -5 10 q1 6 10 6 q9 0 10 -6 q1 -6 -5 -10 q0 -6 -5 -7 Z" /><path d="M${e} ${t-11} q1 -5 5 -6" />`,_={"p02-l01":{alt:`Qubie stands between a short list of numbers labelled vector and a small table of numbers labelled matrix, wondering whether they are old friends.`,caption:`Know your lists and tables already? Take the quiz and skip ahead.`,svg:()=>i(`
      ${f(85,42,`vector`)}
      ${p(55,115,62,168)}${f(85,104,`3`,{size:22})}${f(85,150,`4`,{size:22})}
      ${f(85,200,`a list`,{fill:c})}
      ${f(395,42,`matrix`)}
      <rect x="350" y="62" width="90" height="106" /><path d="M395 62 V168 M350 115 H440" />
      ${f(372,96,`1`,{size:20})}${f(418,96,`2`,{size:20})}${f(372,149,`3`,{size:20})}${f(418,149,`4`,{size:20})}
      ${f(395,200,`a table`,{fill:c})}
      ${e(240,176,1.1,`curious`)}
      ${t(238,58,[`old friends?`,`skip ahead`],244,132)}
      ${f(240,236,`no pressure`,{fill:c})}
    `)},"p02-l02":{alt:`The same vector shown twice: as an arrow going three steps east and four steps north, and as a list of the numbers three and four. Qubie stands between them.`,caption:`An arrow for picturing, a list for calculating. Same vector.`,svg:()=>i(`
      ${f(78,40,`the arrow`)}
      <path d="M50 205 H140 V90" stroke="${c}" stroke-dasharray="4 7" />
      ${r(50,205,139,87,{stroke:n,width:3})}
      ${f(95,228,`3 east`,{fill:c})}${f(150,152,`4 north`,{fill:c,anchor:`start`})}
      ${f(395,40,`the list`)}
      <rect x="345" y="56" width="100" height="124" rx="6" transform="rotate(3 395 118)" />
      ${p(368,422,74,162,n)}${f(395,110,`3`,{size:24,fill:n})}${f(395,150,`4`,{size:24,fill:n})}
      ${e(262,172,1,`happy`)}
      ${s(262,62,[`same thing,`,`two outfits`],264,124)}
    `)},"p02-l03":{alt:`A list whose two entries are little dials with hands. Next to it, two hands pointing opposite ways add up to nothing. Qubie remarks that there are no real clocks inside.`,caption:`Each entry is a little dial. Dials pointing opposite ways cancel.`,svg:()=>i(`
      ${p(48,152,34,196)}
      <circle cx="100" cy="76" r="29" />${r(100,76,119,60,{stroke:n,width:3,head:7})}
      <circle cx="100" cy="154" r="29" />${r(100,154,82,166,{stroke:n,width:3,head:7})}
      ${f(100,226,`a list of dials`)}
      ${r(232,62,284,62,{stroke:n,width:3})}
      ${f(306,68,`and`,{size:14})}
      ${r(380,62,328,62,{stroke:n,width:3})}
      <path d="M396 57 H410 M396 67 H410" />
      <circle cx="434" cy="62" r="9" stroke="${l}" stroke-dasharray="3 4" />
      ${f(330,100,`opposite hands cancel`,{fill:l})}
      ${e(262,180,1,`wow`)}
      ${s(392,168,[`no real clocks`,`inside, sadly`],294,176)}
    `)},"p02-l04":{alt:`Three pairs of arrows: pointing the same way with a big overlap, partly the same way with some overlap, and at right angles with zero overlap. Qubie watches.`,caption:`The inner product is one number: how much two arrows agree.`,svg:()=>i(`
      ${f(215,36,`how much do they point the same way?`)}
      ${r(55,152,108,84)}${r(55,152,120,96,{stroke:n})}
      ${f(88,190,`same way:`)}${f(88,212,`big overlap`,{fill:n})}
      ${r(190,152,232,82)}${r(190,152,268,138,{stroke:n})}
      ${f(225,190,`partly:`)}${f(225,212,`some overlap`,{fill:n})}
      ${r(325,152,325,80)}${r(325,152,397,152,{stroke:l})}
      <path d="M325 138 H339 V152" stroke-width="1.8" />
      ${f(362,190,`right angle:`)}${f(362,212,`zero overlap`,{fill:l})}
      ${e(436,100,.8,`curious`)}
    `)},"p02-l05":{alt:`A trip drawn as an arrow, built from three steps east and two steps north. A fainter pair of diagonal directions would work too. Qubie explains that two directions build every trip.`,caption:`A basis is a set of directions that can build every trip.`,svg:()=>i(`
      <path d="M75 200 H225 V100" stroke="${c}" stroke-dasharray="4 7" />
      <path d="M175 196 V204 M225 196 V204 M221 150 H229" stroke="${c}" />
      ${r(75,200,125,200,{width:3})}${r(75,200,75,150,{width:3})}
      <path d="M75 188 H87 V200" stroke-width="1.8" />
      ${r(75,200,223,102,{stroke:n,width:3})}
      ${f(100,224,`east`)}${f(58,172,`north`,{anchor:`end`})}
      ${f(168,84,`3 east, 2 north`,{fill:n,anchor:`start`})}
      ${r(302,196,330,168,{stroke:c})}${r(302,196,274,168,{stroke:c})}
      ${f(302,222,`or these two`,{fill:c})}
      ${e(412,176,1,`happy`)}
      ${s(386,60,[`two directions`,`build every trip`],404,128)}
    `)},"p02-l06":{alt:`An arrow goes into a machine with a grid of numbers on its front and comes out turned a quarter turn. Qubie stands on top of the machine.`,caption:`A matrix is a machine: an arrow goes in, a new arrow comes out.`,svg:()=>i(`
      <path d="M28 205 H452" />
      <rect x="165" y="96" width="150" height="109" rx="8" />
      <rect x="212" y="108" width="56" height="56" /><path d="M240 108 V164 M212 136 H268" />
      ${f(226,127,`0`,{size:14})}${f(254,127,`1`,{size:14})}${f(226,155,`1`,{size:14})}${f(254,155,`0`,{size:14})}
      ${f(240,190,`settings`,{fill:c})}
      <circle cx="184" cy="116" r="5" /><circle cx="296" cy="116" r="5" />
      ${r(42,172,100,172,{width:3.4})}
      <path d="M118 172 H158 M150 165 L158 172 L150 179" stroke="${c}" /><path d="M322 172 H352 M344 165 L352 172 L344 179" stroke="${c}" />
      ${r(385,196,385,122,{stroke:n,width:3.4})}
      ${f(72,228,`arrow in`)}${f(385,228,`new arrow out`,{fill:n})}
      ${e(240,66,.8,`smug`)}
      ${s(392,52,[`I just follow`,`the settings`],274,62)}
    `)},"p02-l07":{alt:`A shopping list of five apples and six pears goes to two shops with different prices. The two bills, seventeen and thirty-nine, are the answer. Qubie winces at the second bill.`,caption:`Each row is one shop's price list. Each bill is one number of the answer.`,svg:()=>i(`
      ${f(68,46,`your list`)}
      <rect x="24" y="58" width="88" height="124" rx="5" />
      ${f(48,106,`5`,{size:19})}${h(84,100)}${f(48,154,`6`,{size:19})}${g(84,146)}
      ${r(118,108,154,82,{stroke:c})}${r(118,132,154,164,{stroke:c})}
      <rect x="160" y="40" width="140" height="74" rx="5" /><path d="M160 66 H300" />
      ${f(230,59,`shop one`)}${h(188,92)}${f(210,98,`1`,{size:17})}${g(248,92)}${f(272,98,`2`,{size:17})}
      <rect x="160" y="134" width="140" height="74" rx="5" /><path d="M160 160 H300" />
      ${f(230,153,`shop two`)}${h(188,186)}${f(210,192,`3`,{size:17})}${g(248,186)}${f(272,192,`4`,{size:17})}
      ${r(306,78,336,78,{stroke:c})}${r(306,172,336,172,{stroke:c})}
      ${f(368,40,`the bills`,{fill:n})}
      <path d="M344 56 H392 V96 l-8 5 l-8 -5 l-8 5 l-8 -5 l-8 5 l-8 -5 Z" stroke="${n}" />${f(368,84,`17`,{size:20,fill:n})}
      <path d="M344 150 H392 V190 l-8 5 l-8 -5 l-8 5 l-8 -5 l-8 5 l-8 -5 Z" stroke="${n}" />${f(368,178,`39`,{size:20,fill:n})}
      ${e(434,124,.8,`wow`)}
      ${s(428,212,[`ouch`],432,158)}
    `)},"p02-l08":{alt:`Two routes from a start point. Turning left and then walking ends up on the left. Walking and then turning left ends up straight ahead. Qubie notes the same steps lead to different places.`,caption:`Turn then walk, or walk then turn: same moves, different places.`,svg:()=>i(`
      <circle cx="150" cy="160" r="5" fill="${a}" />${f(150,186,`start`,{fill:c})}
      <path d="M162 148 Q162 128 142 128" /><path d="M150 122 L142 128 L150 135" />
      ${f(172,132,`1 turn`,{anchor:`start`})}
      ${r(138,160,48,160,{stroke:n,width:3,dash:`6 8`})}
      ${f(96,148,`2 walk`)}
      <path d="M40 160 V118" /><path d="M40 118 L22 125 L40 133 Z" stroke="${n}" fill="${n}" />
      <circle cx="350" cy="208" r="5" fill="${a}" />${f(364,214,`start`,{fill:c,anchor:`start`})}
      ${r(350,196,350,104,{stroke:n,width:3,dash:`6 8`})}
      ${f(364,158,`1 walk`,{anchor:`start`})}
      <path d="M364 96 Q364 76 344 76" /><path d="M352 70 L344 76 L352 83" />
      ${f(374,86,`2 turn`,{anchor:`start`})}
      <path d="M326 100 V58" /><path d="M326 58 L308 65 L326 73 Z" stroke="${n}" fill="${n}" />
      ${e(262,196,.9,`unsure`)}
      ${s(222,50,[`same steps,`,`different place`],258,150)}
    `)},"p02-l09":{alt:`Qubie swings a stick to several positions along an arc, and its length never changes. A separate stretched stick is crossed out.`,caption:`Gates turn the state. They never stretch it.`,svg:()=>i(`
      ${e(100,184,1,`happy`)}
      <path d="M126 180 L140 166" />
      <path d="M249.6 155.4 A110 110 0 0 0 149.6 56.4" stroke="${c}" stroke-dasharray="3 8" stroke-width="1.8" />
      <path d="M140 166 L248 147" stroke="${c}" stroke-dasharray="7 7" /><path d="M140 166 L159 58" stroke="${c}" stroke-dasharray="7 7" />
      <path d="M140 166 L218 88" stroke="${n}" stroke-width="5" />
      ${f(238,76,`swing it any way`,{fill:n,anchor:`start`})}${d(388,70,1)}
      <path d="M290 178 H450" stroke="${l}" stroke-width="5" />
      <path d="M306 166 L290 178 L306 190 M434 166 L450 178 L434 190" stroke="${l}" />
      ${o(370,178,1.3)}
      ${f(370,222,`no stretching`,{fill:l})}
      ${s(78,56,[`always`,`one metre`],96,134)}
    `)},"p02-l10":{alt:`A meter whose needle points at plus one, with minus one as its only other reading. Beside it, a meter showing an imaginary reading is crossed out. Qubie, holding a clipboard, has never seen one.`,caption:`Every instrument shows ordinary numbers. Hermitian matrices make sure.`,svg:()=>i(`
      ${f(120,42,`the Z meter`)}
      <rect x="30" y="54" width="180" height="116" rx="10" />
      <path d="M68 104 Q120 62 172 104" /><path d="M76 90 L82 98 M164 90 L158 98" />
      ${r(120,130,160,92,{stroke:n,width:3})}<circle cx="120" cy="130" r="4" fill="${n}" stroke="none" />
      ${f(74,156,`minus 1`)}${f(166,156,`plus 1`,{fill:n})}
      ${f(318,42,`imaginary reading`,{fill:l})}
      <rect x="258" y="54" width="120" height="116" rx="10" stroke="${c}" />
      <path d="M282 104 Q318 70 354 104" stroke="${c}" /><path d="M318 126 V88" stroke="${c}" />
      ${f(318,158,`i`,{size:22,fill:l})}
      <path d="M270 66 L366 158 M366 66 L270 158" stroke="${l}" stroke-width="3" />
      ${e(440,118,.8,`unsure`)}
      <rect x="392" y="114" width="20" height="26" rx="2" /><path d="M397 123 H407 M397 130 H407" stroke-width="1.6" />
      ${s(370,208,[`never seen one.`,`readings are real`],438,154)}
    `)},"p02-l11":{alt:`A rubber sheet with three arrows is pulled to twice its width by Qubie. The level arrow and the upright arrow keep their direction; the diagonal arrow gets tilted.`,caption:`Eigenvectors keep their direction. The stretch is the eigenvalue.`,svg:()=>i(`
      ${f(72,62,`before`)}
      <rect x="26" y="80" width="92" height="92" stroke="${c}" />
      ${r(40,158,82,158)}${r(40,158,40,112)}${r(40,158,82,116)}
      <path d="M128 126 H168 M160 119 L168 126 L160 133" stroke="${c}" />
      ${f(282,62,`pulled twice as wide`)}
      <rect x="182" y="80" width="184" height="92" stroke="${c}" />
      ${r(196,158,280,158,{stroke:n,width:3})}${r(196,158,196,112,{stroke:n,width:3})}
      ${r(196,158,280,116,{stroke:l})}
      ${f(290,112,`tilted`,{fill:l,anchor:`start`})}
      ${f(250,204,`these two kept their line`,{fill:n})}
      ${e(428,142,.9,`smug`)}
      <path d="M404 136 L368 126" /><path d="M384 108 l-8 -4 M388 100 l-6 -8" stroke="${c}" />
    `)},"p02-l12":{alt:`A column of numbers on the left becomes a name tag on the right that reads hello, my name is, followed by a ket holding the label zero. Qubie approves of the snappier name.`,caption:`A ket is a name tag for a vector. Same list, shorter to write.`,svg:()=>i(`
      ${p(40,100,66,168)}${f(70,106,`1`,{size:22})}${f(70,152,`0`,{size:22})}
      ${f(70,200,`the full list`,{fill:c})}
      ${r(114,118,160,118,{stroke:c})}
      <rect x="174" y="56" width="150" height="124" rx="12" /><path d="M174 92 H324" />
      ${f(249,82,`HELLO`,{size:19,weight:700})}${f(249,112,`my name is`,{size:13})}
      ${m(224,124,40,`0`)}
      ${f(249,204,`this is a ket`,{fill:n})}
      ${e(408,172,1,`happy`)}
      ${s(396,62,[`same list,`,`snappier name`],402,124)}
    `)},"p02-l13":{alt:`One coin has two ways to land, two coins have four, three coins have eight. Qubie realises ten coins would have over a thousand.`,caption:`Every extra coin, or qubit, doubles the list of possibilities.`,svg:()=>{let t=(e,t)=>`<circle cx="${e}" cy="${t}" r="15" /><circle cx="${e}" cy="${t}" r="9" stroke-width="1.4" stroke="${c}" />`,r=(e,r,i)=>Array.from({length:e},(e,n)=>t(48+n*40,r)).join(``)+`<path d="M168 ${r} H204 M196 ${r-7} L204 ${r} L196 ${r+7}" stroke="${c}" />`+f(218,r+6,i,{size:18,fill:n,anchor:`start`});return i(`
        ${r(1,48,`2 ways`)}${r(2,100,`4 ways`)}${r(3,152,`8 ways`)}
        ${f(150,212,`each extra one doubles it`)}
        ${e(400,176,1,`wow`)}
        ${s(386,66,[`ten coins?`,`over a thousand`],396,128)}
      `)}},"p02-l14":{alt:`A lamp shines straight down on a tilted stick, which casts a shadow along the floor. Qubie observes that the shadow of a shadow is the same shadow.`,caption:`A projector keeps the shadow along one direction. Twice changes nothing.`,svg:()=>i(`
      <path d="M28 196 H452" />
      <path d="M190 14 V22" /><path d="M168 44 L178 22 H202 L212 44 Z" />
      <path d="M172 54 L168 66 M190 54 V68 M208 54 L212 66" stroke="${n}" stroke-width="1.8" />
      <path d="M250 100 V190" stroke="${c}" stroke-dasharray="3 7" />
      <path d="M130 194 L250 96" stroke-width="4.5" />
      <path d="M130 200 H250" stroke="${n}" stroke-width="5" />
      ${f(170,124,`the stick`,{anchor:`end`})}
      ${f(190,226,`its shadow`,{fill:n})}
      ${e(396,160,1,`curious`)}
      ${s(376,62,[`shadow of a shadow?`,`same shadow`],392,112)}
    `)},"p02-l15":{alt:`An open toolbox holding the tools of the phase: an arrow, a grid of numbers, a ket, a ruler and two coins. Qubie reports that all tools are accounted for.`,caption:`No new ideas. Just checking every tool is in the box.`,svg:()=>i(`
      <rect x="165" y="140" width="245" height="84" rx="6" /><path d="M165 166 H410" />
      <path d="M255 140 V128 H320 V140" stroke="${c}" />
      ${f(288,202,`Phase 2 toolbox`)}
      ${r(192,140,192,62,{stroke:n,width:3})}
      <path d="M240 140 V112" /><rect x="224" y="78" width="34" height="34" /><path d="M241 78 V112 M224 95 H258" />
      <path d="M298 140 V112" />${m(284,76,34,``)}
      <rect x="340" y="56" width="18" height="84" /><path d="M340 70 H349 M340 84 H352 M340 98 H349 M340 112 H352 M340 126 H349" stroke-width="1.6" />
      <circle cx="388" cy="128" r="11" /><circle cx="390" cy="105" r="11" />
      ${u(436,84,1)}${u(452,120,.6)}
      ${e(80,186,1.1,`happy`)}
      ${s(84,56,[`all tools`,`accounted for`],86,132)}
    `)}};export{_ as default};