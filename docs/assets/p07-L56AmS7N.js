import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./index-CUwU3tKL.js";var p=(e,t,n,r=l)=>s(e,t,62,30,n,{stroke:r,size:14}),m=(e,t,n,r,i,a,o,s=l)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="12" stroke="${s}" /><path d="M${e} ${t+r/2-8} L${a} ${o} L${e} ${t+r/2+8}" stroke="${s}" />`+f(e+n/2,t+r/2-(i.length-1)*9+5,i,{size:14,fill:s,lead:18}),h=(e,t,n=5,r=l)=>{let i=``;for(let r=0;r<Math.min(n,4);r++)i+=`M${e+r*8} ${t-11} V${t+11} `;return n>=5&&(i+=`M${e-5} ${t+8} L${e+29} ${t-8}`),`<path d="${i}" stroke="${r}" />`},g={"p07-l01":{alt:`Qubie stands by a house. Two routes marked plus lead to a school and add up. A plus route and a minus route lead to the dentist and cancel, so the dentist is crossed out.`,caption:`Two plus routes add up. A plus and a minus route cancel.`,svg:()=>a(`
      <path d="M20 96 L56 66 L92 96" /><rect x="28" y="96" width="56" height="40" /><rect x="48" y="112" width="16" height="24" />
      ${n(56,192,.85,`happy`)}
      <path d="M98 88 C160 14 290 12 368 48" stroke="${o}" /><path d="M98 104 C180 112 290 100 368 68" stroke="${o}" />
      ${c(215,44,`plus`,{fill:o})}${c(232,86,`plus`,{fill:o})}
      <path d="M362 46 L414 20 L466 46" stroke="${o}" />${s(374,46,80,40,`school`,{stroke:o})}
      ${c(414,108,`adds up`,{fill:o})}
      <path d="M104 150 C180 132 280 140 338 170" /><path d="M104 176 C170 236 290 232 338 196" stroke="${i}" />
      ${c(232,162,`plus`)}${c(232,204,`minus`,{fill:i})}
      ${s(346,160,80,40,`dentist`,{stroke:d,fill:d})}
      ${t(448,180,1.2)}
      ${c(386,226,`cancelled. shame.`,{fill:i,size:14})}
    `)},"p07-l02":{alt:`Light enters a loop with a top path and a bottom path. The top path has a knob. The paths meet again and detector A lights up while detector B stays dark. Qubie stands in the middle of the loop.`,caption:`Both paths, every time. The knob decides which detector clicks.`,svg:()=>a(`
      ${e(18,125,82,125)}${c(50,112,`light in`,{size:14})}
      <path d="M90 125 L150 60 H290 L350 125 L290 190 H150 Z" />
      <path d="M84 115 L96 135 M344 115 L356 135" stroke-width="4" />
      <circle cx="220" cy="60" r="15" stroke="${o}" /><path d="M220 60 L229 50" stroke="${o}" stroke-width="3" />
      <path d="M196 44 Q220 24 244 44 M238 34 L244 44 L233 45" stroke="${o}" stroke-width="1.8" />
      ${c(288,42,`the knob`,{fill:o})}
      ${n(220,140,.75,`curious`)}
      ${e(356,118,400,78,{stroke:o})}
      ${s(404,46,44,38,`A`,{stroke:o,size:18})}
      ${r(392,44,.8)}${r(458,96,.7)}
      ${c(424,34,`click!`,{fill:o})}
      <path d="M356 132 L400 172" stroke="${d}" stroke-dasharray="4 7" />
      ${s(404,166,44,38,`B`,{stroke:d,size:18})}
      ${c(424,226,`silence`,{fill:d})}
      ${c(200,226,`turn the knob: they swap`)}
    `)},"p07-l03":{alt:`Three cards marked plus go into a closed box called the oracle. They come out as plus, minus, plus. Qubie, the helper qubit, stands underneath saying it just stood there.`,caption:`The oracle hides its answer in a sign. The helper qubit leaves unchanged.`,svg:()=>a(`
      ${p(28,28,`plus`)}${p(28,68,`plus`)}${p(28,108,`plus`)}
      ${e(100,83,146,83)}
      <rect x="154" y="26" width="130" height="114" rx="8" />
      ${c(219,72,`ORACLE`,{size:19,weight:700})}
      ${c(219,100,`no peeking`,{fill:d,size:14})}
      <path d="M154 46 H284" stroke="${d}" />
      ${e(292,83,334,83)}
      ${p(342,28,`plus`)}${p(342,68,`minus`,o)}${p(342,108,`plus`)}
      ${c(438,80,`sign`,{fill:o})}${c(438,98,`flipped`,{fill:o})}
      ${n(150,198,.8,`smug`)}
      ${m(214,170,178,52,[`helper qubit here.`,`I just stood there.`],186,196)}
    `)},"p07-l04":{alt:`A machine with two buttons, 0 and 1, each wired to a light bulb with a question mark. Qubie presses both buttons with a single press.`,caption:`Same or opposite? Press both buttons at once and ask only once.`,svg:()=>a(`
      ${n(82,168,1.1,`smug`)}
      ${u(104,56,[`both buttons,`,`one press`],92,112)}
      ${e(120,158,248,132,{stroke:o})}${e(120,176,248,190,{stroke:o})}
      <rect x="236" y="96" width="220" height="126" rx="10" />
      <circle cx="274" cy="130" r="16" />${c(274,136,`0`,{size:17})}
      <circle cx="274" cy="190" r="16" />${c(274,196,`1`,{size:17})}
      <path d="M292 130 H376 M292 190 H376" stroke="${d}" stroke-dasharray="4 6" />
      <circle cx="404" cy="128" r="17" stroke="${o}" /><path d="M396 146 H412 M398 152 H410" stroke="${o}" />${c(404,134,`?`,{size:17,fill:o})}
      <circle cx="404" cy="186" r="17" stroke="${o}" /><path d="M396 204 H412 M398 210 H410" stroke="${o}" />${c(404,192,`?`,{size:17,fill:o})}
      ${c(346,76,`lights: same or opposite?`)}
    `)},"p07-l05":{alt:`A grid of inputs. The top half has been checked and every one says 0. The bottom half is unchecked and could be hiding all the 1s. Qubie, holding a long list, is still not sure.`,caption:`Checking one by one: 512 zeros and still not sure. Quantum asks once.`,svg:()=>{let e=``;for(let t=0;t<2;t++)for(let n=0;n<8;n++)e+=`<rect x="${28+n*26}" y="${58+t*26}" width="26" height="26" stroke="${d}" />`+c(41+n*26,76+t*26,`0`,{size:14,fill:d});return a(`
        ${c(132,40,`1024 inputs (not all drawn)`,{size:14})}
        ${e}
        <rect x="28" y="118" width="208" height="52" stroke="${i}" stroke-dasharray="5 6" />
        ${c(132,141,`unchecked half:`,{fill:i,size:14})}${c(132,160,`all the 1s could hide here`,{fill:i,size:14})}
        ${c(132,200,`ordinary worst case: 513 checks`,{size:14})}
        ${c(132,224,`quantum: one question`,{fill:o})}
        ${n(382,168,1.1,`unsure`)}
        ${u(376,54,[`512 zeros so far.`,`still not sure.`],380,112)}
      `)}},"p07-l06":{alt:`A safe whose three windows show the secret code 1 0 1. On the left, three greyed-out question cards, one per bit. Qubie asks a single question and reads the whole code.`,caption:`One question per bit is the slow way. One question for the whole code.`,svg:()=>a(`
      ${c(66,42,`the slow way`,{fill:d,size:14})}
      ${s(28,56,76,32,`bit 1?`,{stroke:d,size:14})}${s(28,100,76,32,`bit 2?`,{stroke:d,size:14})}${s(28,144,76,32,`bit 3?`,{stroke:d,size:14})}
      ${c(66,204,`three questions`,{fill:d,size:14})}
      ${n(196,172,1,`smug`)}
      ${u(204,62,[`one question,`,`whole code`],200,122,{stroke:o})}
      ${e(232,172,296,156,{stroke:o})}
      <rect x="306" y="62" width="150" height="150" rx="10" /><rect x="318" y="74" width="126" height="126" rx="6" stroke="${d}" />
      ${s(330,90,30,36,`1`,{stroke:o,size:20})}${s(366,90,30,36,`0`,{stroke:o,size:20})}${s(402,90,30,36,`1`,{stroke:o,size:20})}
      <circle cx="381" cy="162" r="20" /><path d="M381 142 V182 M361 162 H401" /><circle cx="381" cy="162" r="4" fill="${l}" />
      ${c(381,44,`the secret code`)}
    `)},"p07-l07":{alt:`Qubie as a detective with a magnifying glass in front of a pin board. Three clue notes are joined by string to a note in the middle that says the pattern.`,caption:`Each quantum run gives one clue. Ordinary maths solves the case.`,svg:()=>a(`
      <rect x="176" y="22" width="284" height="170" rx="6" />
      <path d="M232 66 L300 104 M404 62 L340 104 M318 150 V134" stroke="${d}" stroke-dasharray="3 6" />
      ${s(194,38,72,32,`clue 1`,{size:14})}${s(372,34,72,32,`clue 2`,{size:14})}${s(282,150,72,32,`clue 3`,{size:14})}
      ${s(264,92,112,40,`the pattern`,{stroke:o})}
      <circle cx="230" cy="38" r="3" fill="${i}" stroke="none" /><circle cx="408" cy="34" r="3" fill="${i}" stroke="none" /><circle cx="318" cy="150" r="3" fill="${i}" stroke="none" /><circle cx="320" cy="92" r="3" fill="${i}" stroke="none" />
      ${c(318,222,`one run, one clue`,{fill:o})}
      ${n(84,160,1.15,`curious`)}
      <path d="M56 142 Q50 112 82 122" /><path d="M42 150 L58 141" />
      <circle cx="146" cy="130" r="17" stroke="${o}" /><path d="M136 144 L122 164" stroke="${o}" stroke-width="4" />
      ${c(84,228,`detective Qubie`,{size:14})}
    `)},"p07-l08":{alt:`A scoreboard titled questions asked. Fixed plan has many tally marks, coin flips has fewer, quantum has a single mark. Qubie says: just the one.`,caption:`To compare methods fairly, count the questions each one asks.`,svg:()=>a(`
      <rect x="160" y="24" width="298" height="196" rx="8" />
      ${c(309,54,`questions asked`,{size:17,weight:700})}
      <path d="M176 68 H442" stroke="${d}" />
      ${c(176,104,`fixed plan`,{anchor:`start`})}${h(284,99)}${h(330,99)}${h(376,99)}${h(422,99,3)}
      ${c(176,148,`coin flips`,{anchor:`start`})}${h(284,143)}${h(330,143,2)}
      ${c(176,192,`quantum`,{anchor:`start`,fill:o})}${h(284,187,1,o)}
      ${r(316,186,.8)}
      ${n(82,172,1.15,`smug`)}
      ${u(82,62,[`just the one.`],86,112,{stroke:o})}
    `)},"p07-l09":{alt:`A podium with three steps labelled polynomial, exponential and constant. Qubie stands on the tallest, exponential. To the side, an envelope labelled your email: no speedup.`,caption:`Speedups come in three sizes. Most everyday jobs get none.`,svg:()=>a(`
      <path d="M36 218 V150 H138 V112 H240 V176 H336 V218 Z" /><path d="M138 150 V218 M240 176 V218" />
      ${c(87,190,`polynomial`,{size:14})}${c(189,160,`exponential`,{size:14,fill:o})}${c(288,202,`constant`,{size:14})}
      ${c(189,190,`1`,{size:22,fill:o})}
      ${n(189,78,.85,`wow`)}
      ${r(136,52,.9)}${r(244,62,.7)}
      ${c(87,138,`big help`,{fill:d,size:14})}${c(288,164,`meh`,{fill:d,size:14})}
      <rect x="372" y="70" width="76" height="50" stroke="${d}" /><path d="M372 70 L410 100 L448 70" stroke="${d}" />
      ${c(410,148,`your email:`,{fill:i})}${c(410,170,`no speedup`,{fill:i})}
    `)},"p07-l10":{alt:`Qubie lifts a barbell with one weight labelled plus and one labelled minus, and remarks that they cancel so it weighs nothing.`,caption:`Practice time. Remember: a plus and a minus cancel.`,svg:()=>a(`
      ${n(240,168,1.25,`smug`)}
      <path d="M150 106 H330" stroke-width="4" />
      <circle cx="112" cy="106" r="38" /><circle cx="368" cy="106" r="38" stroke="${i}" />
      ${c(112,111,`plus`)}${c(368,111,`minus`,{fill:i})}
      <path d="M92 52 V36 M112 48 V30 M132 52 V36 M348 52 V36 M368 48 V30 M388 52 V36" stroke="${d}" stroke-dasharray="3 6" />
      ${m(318,166,130,52,[`they cancel.`,`light as air.`],286,184)}
      ${c(84,204,`practice set`,{fill:o})}
    `)}};export{g as default};