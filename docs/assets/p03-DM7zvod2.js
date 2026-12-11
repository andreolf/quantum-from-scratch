import{b as e,c as t,d as n,f as r,g as i,l as a,m as o,o as s,s as c,u as l,v as u}from"./index-B0oXH3RX.js";var d=(e,n,r,i=t)=>`<circle cx="${e}" cy="${n}" r="${r}" stroke="${i}" /><ellipse cx="${e}" cy="${n}" rx="${r}" ry="${(r*.27).toFixed(1)}" stroke="${s}" stroke-dasharray="5 6" />`,f=(e,n,r=t,i=4)=>`<circle cx="${e}" cy="${n}" r="${i}" fill="${r}" stroke="none" />`,p=(e,t)=>`<path d="M${e} ${t} v22 M${e+7} ${t} v22 M${e+14} ${t} v22 M${e+21} ${t} v22 M${e-4} ${t+18} L${e+25} ${t+4}" />`,m=(e,n,r,i,a=t)=>`<path d="M${e} ${n} L${e+r*.14} ${n+i} H${e+r*.86} L${e+r} ${n} Z" stroke="${a}" />`,h=(e,n,r=t,i=``)=>`<g stroke="${r}"${i?` stroke-dasharray="${i}"`:``}><circle cx="${e}" cy="${n}" r="13" /><path d="M${e-11} ${n-7} L${e-12} ${n-20} L${e-3} ${n-12} M${e+11} ${n-7} L${e+12} ${n-20} L${e+3} ${n-12}" /></g>`,g={"p03-l01":{alt:`Two signposts at right angles, marked 0 and 1, with a bright arrow of fixed length pointing between them. Qubie says: not 0, not 1, I am the arrow.`,caption:`A qubit isn't a 0 or a 1. It's an arrow between the two signposts.`,svg:()=>o(`
      <path d="M70 205 V52 M70 205 H232" />
      ${n(52,22,36,28,`1`,{size:18})}${n(234,191,36,28,`0`,{size:18})}
      <path d="M210 205 A140 140 0 0 0 70 65" stroke="${s}" stroke-dasharray="4 7" />
      ${l(70,205,177,115,{stroke:c,width:3.5,head:12})}
      ${u(196,112,`length one, always`,{anchor:`start`,fill:c})}
      ${i(405,170,1,`happy`)}
      ${r(390,58,[`Not 0. Not 1.`,`I'm the arrow.`],408,122)}
    `)},"p03-l02":{alt:`Two amplitude bars, one pointing up and one pointing down below the line, go into a box marked square it. Two equal upward bars come out as chances. Qubie watches.`,caption:`Amplitudes can be negative. Chances never are: squaring sees to that.`,svg:()=>o(`
      ${u(90,34,`amplitudes`)}
      <path d="M30 125 H150" />
      <rect x="45" y="75" width="32" height="50" />${u(61,106,`+`,{size:20})}
      <rect x="102" y="125" width="32" height="50" stroke="${a}" />${u(118,157,`−`,{size:20,fill:a})}
      ${u(90,208,`can be negative`,{fill:a})}
      ${l(158,125,186,125)}
      ${n(192,100,92,50,`square it`)}
      ${l(290,125,318,125)}
      ${u(360,34,`chances`,{fill:c})}
      <path d="M322 150 H400" stroke="${c}" />
      <rect x="332" y="100" width="26" height="50" stroke="${c}" /><rect x="366" y="100" width="26" height="50" stroke="${c}" />
      ${u(362,208,`never negative`,{fill:c})}
      ${i(437,112,.8,`curious`)}
    `)},"p03-l03":{alt:`A pot labelled red and a pot labelled blue pour into a bigger pot labelled purple. Qubie, wearing a painter's beret, says it is purple, not red in disguise.`,caption:`Purple isn't red and blue at once. It's purple. Same goes for a qubit.`,svg:()=>o(`
      ${m(28,48,56,46)}${u(56,78,`red`)}
      ${m(28,150,56,46)}${u(56,180,`blue`)}
      ${l(96,78,160,112)}${l(96,168,160,142)}
      ${m(172,88,110,86,c)}${u(227,138,`purple`,{fill:c,size:18})}
      ${u(227,200,`one colour,`)}${u(227,220,`not two`)}
      ${i(398,168,1,`smug`)}
      <path d="M372 156 Q364 134 390 134 Q406 134 406 144 Q390 146 372 156 Z" /><path d="M388 134 L386 126" />
      <path d="M371 176 L348 158" /><path d="M348 158 L338 146 L334 154 Z" stroke="${c}" />
      ${r(392,58,[`It's purple.`,`Not red in`,`disguise.`],404,118)}
    `)},"p03-l04":{alt:`A tiny square tile and a large square tile on the floor. The side of a tile is the amplitude and its area is the chance. Qubie the tiler says he charges by the area.`,caption:`The chance is the area of the tile: the amplitude times itself.`,svg:()=>o(`
      <path d="M22 190 H250" />
      <rect x="36" y="152" width="38" height="38" />${u(55,140,`tiny`)}
      <rect x="112" y="84" width="106" height="106" stroke="${c}" />
      ${u(165,132,`area:`,{fill:c})}${u(165,153,`the chance`,{fill:c})}
      <path d="M112 202 H218 M112 197 V207 M218 197 V207" />
      ${u(165,226,`side: the amplitude`)}
      ${i(375,170,1,`smug`)}
      <path d="M402 176 L424 160" /><path d="M424 160 L446 152 L436 172 Z" />
      ${r(372,62,[`I charge`,`by the area.`],384,122)}
    `)},"p03-l05":{alt:`Before: Qubie with a faint 0 and a faint 1 floating overhead, a mix. An eye looks once. After: Qubie holds a sign saying 0 and says still 0, stop asking.`,caption:`Look once and the mix is gone. Ask again, same answer.`,svg:()=>o(`
      <circle cx="38" cy="62" r="17" stroke="${s}" stroke-dasharray="4 6" />${u(38,68,`0`,{fill:s,size:17})}
      <circle cx="128" cy="62" r="17" stroke="${s}" stroke-dasharray="4 6" />${u(128,68,`1`,{fill:s,size:17})}
      ${i(80,140,1,`curious`)}
      ${u(80,212,`before: a mix`)}
      ${l(135,135,190,135)}
      <path d="M206 135 Q240 100 274 135 Q240 170 206 135 Z" stroke="${c}" /><circle cx="240" cy="135" r="10" stroke="${c}" />${f(240,135,c,4)}
      ${u(240,192,`one look`,{fill:c})}
      ${l(290,135,330,135)}
      ${i(378,150,1,`sleepy`)}
      ${n(424,120,32,36,`0`,{stroke:c,size:20})}<path d="M440 156 V186 M406 160 L440 170" />
      ${u(390,222,`after: stuck at 0`)}
      ${r(380,52,[`Still 0.`,`Stop asking.`],388,104)}
    `)},"p03-l06":{alt:`A house with four rooms. A cat is certainly on the left side, but shown faintly on both floors with a question mark. Qubie holds a clipboard with the two questions.`,caption:`A sure answer to one question means a toss-up on the other.`,svg:()=>o(`
      <path d="M40 85 H220 V215 H40 Z" /><path d="M26 85 L130 24 L234 85" /><path d="M130 85 V215 M40 150 H220" />
      ${h(85,125,c,`8 4`)}${h(85,190,c,`8 4`)}
      ${u(112,136,`?`,{fill:c,size:20})}${u(112,201,`?`,{fill:c,size:20})}
      ${u(252,42,`Which side?`,{anchor:`start`})}
      ${u(252,64,`Left. Every time.`,{anchor:`start`,fill:c})}
      ${u(252,108,`Which floor?`,{anchor:`start`})}
      ${u(252,130,`Toss-up.`,{anchor:`start`,fill:a})}
      ${i(410,185,.95,`unsure`)}
      <rect x="352" y="170" width="24" height="32" /><path d="M357 180 H371 M357 188 H371 M357 196 H366 M376 188 L386 190" />
    `)},"p03-l07":{alt:`A detector box clicks as it points at a surprised Qubie. Next to them is an empty chair: nobody is watching, and Qubie was measured anyway.`,caption:`Any bump counts as a measurement. No audience required.`,svg:()=>o(`
      ${u(78,72,`click!`,{fill:c})}
      <rect x="30" y="88" width="96" height="72" rx="6" /><path d="M52 138 A26 26 0 0 1 104 138" /><path d="M78 138 L94 118" stroke="${c}" />
      ${u(78,182,`detector`)}
      <path d="M126 124 H190" stroke="${c}" stroke-dasharray="3 7" />
      ${i(230,132,1.05,`wow`)}
      ${u(230,208,`measured anyway`,{fill:c})}
      <path d="M350 168 H410 M410 168 V98 M350 168 V215 M410 168 V215" /><path d="M410 104 H428 M410 122 H428" stroke="${s}" />
      ${u(385,82,`nobody watching`,{fill:s})}
    `)},"p03-l08":{alt:`Two globes. Spinning the whole globe moves every city together, so the map is the same. Moving a single city makes a different map. Qubie stands between them.`,caption:`Spin the whole globe: same map. Move one city: different map.`,svg:()=>o(`
      ${d(100,118,62)}
      ${f(80,96)}${f(122,92)}${f(106,146)}
      <path d="M52 44 Q100 16 148 44" /><path d="M137 32 L148 44 L133 46" />
      ${u(100,208,`spin it all:`)}${u(100,228,`same map`)}
      ${i(240,150,.9,`curious`)}
      ${d(380,118,62)}
      ${f(360,96)}${f(402,92)}
      <circle cx="400" cy="146" r="5" stroke="${s}" stroke-dasharray="2 4" />
      ${l(392,147,358,150,{stroke:c,head:7})}${f(350,151,c,5)}
      ${u(380,208,`move one city:`,{fill:c})}${u(380,228,`new map`,{fill:c})}
    `)},"p03-l09":{alt:`A globe with 0 at the North Pole, 1 at the South Pole and fifty-fifty on the equator, with an arrow pointing to one spot on it. Qubie wears a scarf and gives directions.`,caption:`Every spot on the globe is a qubit state. North is 0, south is 1.`,svg:()=>o(`
      ${d(150,128,78)}
      ${f(150,50)}${f(150,206)}
      ${u(150,36,`0`,{size:19})}${u(150,234,`1`,{size:19})}
      ${u(238,133,`50/50 here`,{anchor:`start`,fill:s})}
      ${l(150,128,196,82,{stroke:c,width:3})}${f(199,79,c,5)}
      ${i(398,170,1,`happy`)}
      <path d="M377 187 Q398 197 419 187" stroke="${a}" stroke-width="5" /><path d="M412 190 L417 208" stroke="${a}" stroke-width="5" />
      ${r(392,62,[`North is 0.`,`South is 1.`,`Pack a scarf.`],404,122)}
    `)},"p03-l10":{alt:`A bridge marked H joins two cliffs. One cliff has a signpost saying 0 and 1, the other a signpost saying plus and minus. Qubie walks across.`,caption:`H is the bridge from 0 and 1 to plus and minus. Cross twice: home again.`,svg:()=>o(`
      <path d="M14 172 H120 V236" /><path d="M466 172 H360 V236" />
      <path d="M120 172 H360" stroke="${c}" stroke-width="3" /><path d="M120 176 Q240 226 360 176" stroke="${c}" />
      <path d="M160 174 V190 M200 174 V198 M240 174 V201 M280 174 V198 M320 174 V190" stroke="${c}" />
      ${n(26,88,76,32,`0 and 1`)}<path d="M64 120 V172" />
      ${n(366,88,98,32,`plus, minus`,{size:14})}<path d="M415 120 V172" />
      ${i(205,137,.9,`happy`)}
      ${n(268,76,40,40,`H`,{stroke:c,size:20})}<path d="M288 116 V172" stroke="${c}" />
      <path d="M150 132 H170 M146 144 H164" stroke="${s}" />
      ${u(240,234,`two crossings: back home`)}
    `)},"p03-l11":{alt:`A steaming bowl with a spoon on a table, next to a closed book marked secret recipe. Qubie in a chef's hat says no peeking at the recipe.`,caption:`One taste gives one answer, never the recipe. And then the dish is gone.`,svg:()=>o(`
      <path d="M24 192 H330" />
      <path d="M62 150 Q62 190 102 190 H148 Q188 190 188 150 Z" />
      <path d="M100 132 q-8 -10 0 -20 q8 -10 0 -20 M140 132 q-8 -10 0 -20 q8 -10 0 -20" stroke="${s}" />
      <path d="M176 150 L214 108" /><ellipse cx="220" cy="101" rx="7" ry="10" transform="rotate(42 220 101)" />
      ${u(125,216,`one taste,`)}${u(125,236,`one answer`)}
      <rect x="246" y="112" width="74" height="80" stroke="${c}" /><path d="M256 112 V192" stroke="${c}" />
      ${u(289,148,`secret`,{fill:c,size:14})}${u(289,168,`recipe`,{fill:c,size:14})}
      ${i(400,172,1,`smug`)}
      <path d="M380 152 L377 136 Q366 126 379 119 Q386 106 398 116 Q409 114 406 130 L407 146" />
      ${r(392,56,[`No peeking at`,`the recipe.`],392,106)}
    `)},"p03-l12":{alt:`A board of tally marks counts 503 zeros and 497 ones out of a thousand shots. Qubie flips a coin and says: close to half, the rest is luck.`,caption:`One run tells you almost nothing. A thousand runs tell you the odds.`,svg:()=>o(`
      <rect x="26" y="36" width="270" height="150" rx="6" /><path d="M60 186 L46 228 M262 186 L276 228" />
      ${u(161,62,`1000 shots`)}
      ${u(50,106,`0`,{size:19})}${p(76,88)}${p(112,88)}${p(148,88)}${u(203,104,`. . .`)}${u(254,106,`503`,{fill:c,size:18})}
      ${u(50,158,`1`,{size:19})}${p(76,140)}${p(112,140)}${p(148,140)}${u(203,156,`. . .`)}${u(254,158,`497`,{fill:c,size:18})}
      ${i(395,170,1,`happy`)}
      <circle cx="338" cy="118" r="10" stroke="${c}" /><path d="M338 136 V148 M330 140 L326 150 M346 140 L350 150" stroke="${s}" /><path d="M368 172 L346 152" />
      ${r(386,56,[`Close to half.`,`The rest is luck.`],402,122)}
    `)},"p03-l13":{alt:`On the left, two blocks of chance always stack into a taller pile. On the right, an up arrow and a down arrow of amplitude cancel to nothing. Qubie looks amazed.`,caption:`Chances only pile up. Amplitudes can cancel. That's the whole trick.`,svg:()=>o(`
      ${n(22,150,46,36)}${u(84,174,`+`,{size:18})}${n(100,150,46,36)}${u(160,174,`=`,{size:18})}
      ${n(174,150,46,36)}${n(174,114,46,36)}
      ${u(120,216,`chances: pile up`)}
      ${i(245,66,.85,`wow`)}
      ${l(292,186,292,124,{stroke:c,width:3})}${u(316,164,`+`,{size:18})}
      ${l(340,124,340,186,{stroke:a,width:3})}${u(366,164,`=`,{size:18})}
      <rect x="384" y="134" width="46" height="46" stroke="${s}" stroke-dasharray="4 6" />
      ${u(407,120,`gone`,{fill:a})}
      ${u(352,216,`amplitudes: cancel`,{fill:c})}
    `)},"p03-l14":{alt:`Qubie in a headband lifts a barbell whose weights are marked 0 and 1. A checklist beside it has ticks for arrows, globes and shots.`,caption:`Nothing new today. Just reps.`,svg:()=>o(`
      <path d="M80 70 H220" stroke-width="4" />
      <circle cx="56" cy="70" r="22" />${u(56,77,`0`,{size:19})}
      <circle cx="244" cy="70" r="22" />${u(244,77,`1`,{size:19})}
      ${i(150,152,1.2,`unsure`)}
      <path d="M121 140 L104 72 M179 140 L196 72" />
      <path d="M121 139 Q150 124 179 139" stroke="${a}" stroke-width="4" />
      <path d="M196 150 q5 8 0 12 q-5 -4 0 -12 M204 172 q5 8 0 12 q-5 -4 0 -12" stroke="${s}" />
      ${u(150,226,`no new lessons`)}
      <rect x="306" y="52" width="150" height="158" rx="6" />
      ${e(332,88)}${u(354,94,`arrows`,{anchor:`start`})}
      ${e(332,132)}${u(354,138,`globes`,{anchor:`start`})}
      ${e(332,176)}${u(354,182,`shots`,{anchor:`start`})}
    `)}};export{g as default};