import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,b as s,g as c,v as l,w as u,x as d,y as f}from"./index-DrDTQqwI.js";var p=(e,t,n,r=l)=>d(e,t,62,30,n,{stroke:r,size:14}),m=(e,t,n,r,i,o,s,c=l)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="12" stroke="${c}" /><path d="M${e} ${t+r/2-8} L${o} ${s} L${e} ${t+r/2+8}" stroke="${c}" />`+a(e+n/2,t+r/2-(i.length-1)*9+5,i,{size:14,fill:c,lead:18}),h=(e,t,n=5,r=l)=>{let i=``;for(let r=0;r<Math.min(n,4);r++)i+=`M${e+r*8} ${t-11} V${t+11} `;return n>=5&&(i+=`M${e-5} ${t+8} L${e+29} ${t-8}`),`<path d="${i}" stroke="${r}" />`},g={"p07-l01":{alt:`Qubie stands by a house. Two routes marked plus lead to a school and add up. A plus route and a minus route lead to the dentist and cancel, so the dentist is crossed out.`,caption:`Two plus routes add up. A plus and a minus route cancel.`,svg:()=>u(`
      <path d="M20 96 L56 66 L92 96" /><rect x="28" y="96" width="56" height="40" /><rect x="48" y="112" width="16" height="24" />
      ${n(56,192,.85,`happy`)}
      <path d="M98 88 C160 14 290 12 368 48" stroke="${o}" /><path d="M98 104 C180 112 290 100 368 68" stroke="${o}" />
      ${r(215,44,`plus`,{fill:o})}${r(232,86,`plus`,{fill:o})}
      <path d="M362 46 L414 20 L466 46" stroke="${o}" />${d(374,46,80,40,`school`,{stroke:o})}
      ${r(414,108,`adds up`,{fill:o})}
      <path d="M104 150 C180 132 280 140 338 170" /><path d="M104 176 C170 236 290 232 338 196" stroke="${f}" />
      ${r(232,162,`plus`)}${r(232,204,`minus`,{fill:f})}
      ${d(346,160,80,40,`dentist`,{stroke:c,fill:c})}
      ${e(448,180,1.2)}
      ${r(386,226,`cancelled. shame.`,{fill:f,size:14})}
    `)},"p07-l02":{alt:`Light enters a loop with a top path and a bottom path. The top path has a knob. The paths meet again and detector A lights up while detector B stays dark. Qubie stands in the middle of the loop.`,caption:`Both paths, every time. The knob decides which detector clicks.`,svg:()=>u(`
      ${s(18,125,82,125)}${r(50,112,`light in`,{size:14})}
      <path d="M90 125 L150 60 H290 L350 125 L290 190 H150 Z" />
      <path d="M84 115 L96 135 M344 115 L356 135" stroke-width="4" />
      <circle cx="220" cy="60" r="15" stroke="${o}" /><path d="M220 60 L229 50" stroke="${o}" stroke-width="3" />
      <path d="M196 44 Q220 24 244 44 M238 34 L244 44 L233 45" stroke="${o}" stroke-width="1.8" />
      ${r(288,42,`the knob`,{fill:o})}
      ${n(220,140,.75,`curious`)}
      ${s(356,118,400,78,{stroke:o})}
      ${d(404,46,44,38,`A`,{stroke:o,size:18})}
      ${t(392,44,.8)}${t(458,96,.7)}
      ${r(424,34,`click!`,{fill:o})}
      <path d="M356 132 L400 172" stroke="${c}" stroke-dasharray="4 7" />
      ${d(404,166,44,38,`B`,{stroke:c,size:18})}
      ${r(424,226,`silence`,{fill:c})}
      ${r(200,226,`turn the knob: they swap`)}
    `)},"p07-l03":{alt:`Three cards marked plus go into a closed box called the oracle. They come out as plus, minus, plus. Qubie, the helper qubit, stands underneath saying it just stood there.`,caption:`The oracle hides its answer in a sign. The helper qubit leaves unchanged.`,svg:()=>u(`
      ${p(28,28,`plus`)}${p(28,68,`plus`)}${p(28,108,`plus`)}
      ${s(100,83,146,83)}
      <rect x="154" y="26" width="130" height="114" rx="8" />
      ${r(219,72,`ORACLE`,{size:19,weight:700})}
      ${r(219,100,`no peeking`,{fill:c,size:14})}
      <path d="M154 46 H284" stroke="${c}" />
      ${s(292,83,334,83)}
      ${p(342,28,`plus`)}${p(342,68,`minus`,o)}${p(342,108,`plus`)}
      ${r(438,80,`sign`,{fill:o})}${r(438,98,`flipped`,{fill:o})}
      ${n(150,198,.8,`smug`)}
      ${m(214,170,178,52,[`helper qubit here.`,`I just stood there.`],186,196)}
    `)},"p07-l04":{alt:`A machine with two buttons, 0 and 1, each wired to a light bulb with a question mark. Qubie presses both buttons with a single press.`,caption:`Same or opposite? Press both buttons at once and ask only once.`,svg:()=>u(`
      ${n(82,168,1.1,`smug`)}
      ${i(104,56,[`both buttons,`,`one press`],92,112)}
      ${s(120,158,248,132,{stroke:o})}${s(120,176,248,190,{stroke:o})}
      <rect x="236" y="96" width="220" height="126" rx="10" />
      <circle cx="274" cy="130" r="16" />${r(274,136,`0`,{size:17})}
      <circle cx="274" cy="190" r="16" />${r(274,196,`1`,{size:17})}
      <path d="M292 130 H376 M292 190 H376" stroke="${c}" stroke-dasharray="4 6" />
      <circle cx="404" cy="128" r="17" stroke="${o}" /><path d="M396 146 H412 M398 152 H410" stroke="${o}" />${r(404,134,`?`,{size:17,fill:o})}
      <circle cx="404" cy="186" r="17" stroke="${o}" /><path d="M396 204 H412 M398 210 H410" stroke="${o}" />${r(404,192,`?`,{size:17,fill:o})}
      ${r(346,76,`lights: same or opposite?`)}
    `)},"p07-l05":{alt:`A grid of inputs. The top half has been checked and every one says 0. The bottom half is unchecked and could be hiding all the 1s. Qubie, holding a long list, is still not sure.`,caption:`Checking one by one: 512 zeros and still not sure. Quantum asks once.`,svg:()=>{let e=``;for(let t=0;t<2;t++)for(let n=0;n<8;n++)e+=`<rect x="${28+n*26}" y="${58+t*26}" width="26" height="26" stroke="${c}" />`+r(41+n*26,76+t*26,`0`,{size:14,fill:c});return u(`
        ${r(132,40,`1024 inputs (not all drawn)`,{size:14})}
        ${e}
        <rect x="28" y="118" width="208" height="52" stroke="${f}" stroke-dasharray="5 6" />
        ${r(132,141,`unchecked half:`,{fill:f,size:14})}${r(132,160,`all the 1s could hide here`,{fill:f,size:14})}
        ${r(132,200,`ordinary worst case: 513 checks`,{size:14})}
        ${r(132,224,`quantum: one question`,{fill:o})}
        ${n(382,168,1.1,`unsure`)}
        ${i(376,54,[`512 zeros so far.`,`still not sure.`],380,112)}
      `)}},"p07-l06":{alt:`A safe whose three windows show the secret code 1 0 1. On the left, three greyed-out question cards, one per bit. Qubie asks a single question and reads the whole code.`,caption:`One question per bit is the slow way. One question for the whole code.`,svg:()=>u(`
      ${r(66,42,`the slow way`,{fill:c,size:14})}
      ${d(28,56,76,32,`bit 1?`,{stroke:c,size:14})}${d(28,100,76,32,`bit 2?`,{stroke:c,size:14})}${d(28,144,76,32,`bit 3?`,{stroke:c,size:14})}
      ${r(66,204,`three questions`,{fill:c,size:14})}
      ${n(196,172,1,`smug`)}
      ${i(204,62,[`one question,`,`whole code`],200,122,{stroke:o})}
      ${s(232,172,296,156,{stroke:o})}
      <rect x="306" y="62" width="150" height="150" rx="10" /><rect x="318" y="74" width="126" height="126" rx="6" stroke="${c}" />
      ${d(330,90,30,36,`1`,{stroke:o,size:20})}${d(366,90,30,36,`0`,{stroke:o,size:20})}${d(402,90,30,36,`1`,{stroke:o,size:20})}
      <circle cx="381" cy="162" r="20" /><path d="M381 142 V182 M361 162 H401" /><circle cx="381" cy="162" r="4" fill="${l}" />
      ${r(381,44,`the secret code`)}
    `)},"p07-l07":{alt:`Qubie as a detective with a magnifying glass in front of a pin board. Three clue notes are joined by string to a note in the middle that says the pattern.`,caption:`Each quantum run gives one clue. Ordinary maths solves the case.`,svg:()=>u(`
      <rect x="176" y="22" width="284" height="170" rx="6" />
      <path d="M232 66 L300 104 M404 62 L340 104 M318 150 V134" stroke="${c}" stroke-dasharray="3 6" />
      ${d(194,38,72,32,`clue 1`,{size:14})}${d(372,34,72,32,`clue 2`,{size:14})}${d(282,150,72,32,`clue 3`,{size:14})}
      ${d(264,92,112,40,`the pattern`,{stroke:o})}
      <circle cx="230" cy="38" r="3" fill="${f}" stroke="none" /><circle cx="408" cy="34" r="3" fill="${f}" stroke="none" /><circle cx="318" cy="150" r="3" fill="${f}" stroke="none" /><circle cx="320" cy="92" r="3" fill="${f}" stroke="none" />
      ${r(318,222,`one run, one clue`,{fill:o})}
      ${n(84,160,1.15,`curious`)}
      <path d="M56 142 Q50 112 82 122" /><path d="M42 150 L58 141" />
      <circle cx="146" cy="130" r="17" stroke="${o}" /><path d="M136 144 L122 164" stroke="${o}" stroke-width="4" />
      ${r(84,228,`detective Qubie`,{size:14})}
    `)},"p07-l08":{alt:`A scoreboard titled questions asked. Fixed plan has many tally marks, coin flips has fewer, quantum has a single mark. Qubie says: just the one.`,caption:`To compare methods fairly, count the questions each one asks.`,svg:()=>u(`
      <rect x="160" y="24" width="298" height="196" rx="8" />
      ${r(309,54,`questions asked`,{size:17,weight:700})}
      <path d="M176 68 H442" stroke="${c}" />
      ${r(176,104,`fixed plan`,{anchor:`start`})}${h(284,99)}${h(330,99)}${h(376,99)}${h(422,99,3)}
      ${r(176,148,`coin flips`,{anchor:`start`})}${h(284,143)}${h(330,143,2)}
      ${r(176,192,`quantum`,{anchor:`start`,fill:o})}${h(284,187,1,o)}
      ${t(316,186,.8)}
      ${n(82,172,1.15,`smug`)}
      ${i(82,62,[`just the one.`],86,112,{stroke:o})}
    `)},"p07-l09":{alt:`A podium with three steps labelled polynomial, exponential and constant. Qubie stands on the tallest, exponential. To the side, an envelope labelled your email: no speedup.`,caption:`Speedups come in three sizes. Most everyday jobs get none.`,svg:()=>u(`
      <path d="M36 218 V150 H138 V112 H240 V176 H336 V218 Z" /><path d="M138 150 V218 M240 176 V218" />
      ${r(87,190,`polynomial`,{size:14})}${r(189,160,`exponential`,{size:14,fill:o})}${r(288,202,`constant`,{size:14})}
      ${r(189,190,`1`,{size:22,fill:o})}
      ${n(189,78,.85,`wow`)}
      ${t(136,52,.9)}${t(244,62,.7)}
      ${r(87,138,`big help`,{fill:c,size:14})}${r(288,164,`meh`,{fill:c,size:14})}
      <rect x="372" y="70" width="76" height="50" stroke="${c}" /><path d="M372 70 L410 100 L448 70" stroke="${c}" />
      ${r(410,148,`your email:`,{fill:f})}${r(410,170,`no speedup`,{fill:f})}
    `)},"p07-l10":{alt:`Qubie lifts a barbell with one weight labelled plus and one labelled minus, and remarks that they cancel so it weighs nothing.`,caption:`Practice time. Remember: a plus and a minus cancel.`,svg:()=>u(`
      ${n(240,168,1.25,`smug`)}
      <path d="M150 106 H330" stroke-width="4" />
      <circle cx="112" cy="106" r="38" /><circle cx="368" cy="106" r="38" stroke="${f}" />
      ${r(112,111,`plus`)}${r(368,111,`minus`,{fill:f})}
      <path d="M92 52 V36 M112 48 V30 M132 52 V36 M348 52 V36 M368 48 V30 M388 52 V36" stroke="${c}" stroke-dasharray="3 6" />
      ${m(318,166,130,52,[`they cancel.`,`light as air.`],286,184)}
      ${r(84,204,`practice set`,{fill:o})}
    `)}};export{g as default};