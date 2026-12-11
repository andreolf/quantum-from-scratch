import{C as e,_ as t,b as n,d as r,f as i,g as a,h as o,l as s,p as c,u as l,w as u,x as d,y as f}from"./index-rKcFcpXi.js";var p=(e,t,n=1,i=r,a=0)=>`<g transform="translate(${e} ${t}) rotate(${a}) scale(${n})" stroke="${i}"><path d="M0 -30 V-15" /><ellipse cx="0" cy="-10" rx="22" ry="6" /><path d="M-22 -10 Q-20 10 0 30 Q20 10 22 -10" /></g>`,m=(e,t,n)=>`<circle cx="${e}" cy="${t}" r="24" /><path d="M${e-5} ${t-31} H${e+5} M${e} ${t-31} V${t-24} M${e+18} ${t-22} L${e+23} ${t-27}" />${d(e,t+6,n,{size:17})}`,h=(e,t,n)=>`<path d="${u(e,t,n,5,2)} q10 -2 8 -10 q-3 -7 -9 -2" stroke="${i}" />`,g={"p10-l01":{alt:`A brick sits calmly, labelled ordinary bit, stays put. Next to it a spinning top wobbles in gusts of wind on a bumpy floor. Qubie holds a stopwatch and says quick, before it falls over.`,caption:`A bit is a brick. A qubit is a spinning top in a draughty room.`,svg:()=>t(`
      <path d="M20 202 H140" /><path d="${u(150,202,310,3,9)}" />
      <rect x="45" y="174" width="70" height="28" /><rect x="56" y="166" width="16" height="8" /><rect x="88" y="166" width="16" height="8" />
      ${d(80,124,`ordinary bit:`)}${d(80,144,`stays put`)}
      ${h(150,96,60)}${h(165,124,50)}${h(150,152,56)}
      ${d(196,66,`heat, stray fields`,{fill:i})}
      ${p(272,164,1.2,l,16)}
      <path d="M236 132 Q230 146 238 158 M312 138 Q318 150 312 164" stroke="${l}" stroke-width="1.8" />
      ${d(262,230,`qubit: a top in a draught`,{fill:l})}
      ${f(405,162,1,`wow`)}
      <circle cx="360" cy="170" r="11" /><path d="M360 159 V155 M360 170 L365 165" /><path d="M371 170 L380 168" />
      ${o(385,62,[`quick, before`,`it falls over!`],398,114)}
    `)},"p10-l02":{alt:`Qubie stands between two stopwatches. Under the first, labelled T1, a top has fallen over, out of puff. Under the second, labelled T2, a top still spins but question marks surround its painted dot.`,caption:`One stopwatch for running out of energy, one for losing track of the dot.`,svg:()=>t(`
      <path d="M20 202 H460" />
      ${m(88,70,`T1`)}${m(392,70,`T2`)}
      ${p(98,180,1,i,82)}
      ${d(92,228,`ran out of puff`,{fill:i})}
      ${p(392,170,1,l)}
      <circle cx="398" cy="172" r="3.5" fill="${i}" stroke="${i}" />
      <path d="M362 150 Q356 164 364 176 M422 150 Q428 164 420 176" stroke="${l}" stroke-width="1.8" />
      ${d(350,150,`?`,{fill:i,size:18})}${d(438,150,`?`,{fill:i,size:18})}
      ${d(378,228,`where is the dot?`,{fill:i})}
      ${f(240,160,1.1,`curious`)}
      ${o(240,46,[`every qubit gets`,`two stopwatches`],244,104)}
    `)},"p10-l03":{alt:`On the left Qubie watches a coin spinning in the air, labelled spinning, both in play. An arrow labelled decoherence leads to a cup on a table hiding a landed coin, labelled landed, just hidden.`,caption:`A spinning coin can do quantum tricks. A landed one is just hidden.`,svg:()=>t(`
      <ellipse cx="112" cy="74" rx="11" ry="26" stroke="${l}" stroke-width="3" />
      <ellipse cx="112" cy="74" rx="24" ry="26" stroke="${l}" stroke-dasharray="3 6" stroke-width="1.8" />
      <path d="M78 58 Q70 74 78 90 M146 58 Q154 74 146 90" stroke="${l}" stroke-width="1.8" />
      <path d="M112 112 V124 M104 128 V138" stroke="${s}" stroke-dasharray="2 5" />
      ${d(30,152,`spinning: both in play`,{fill:l,anchor:`start`})}
      ${f(112,200,.75,`wow`)}
      ${c(168,80,304,146,{stroke:i,dash:`5 6`})}
      ${d(268,88,`decoherence`,{fill:i})}
      <path d="M290 204 H462" />
      <path d="M335 204 L350 138 H402 L417 204" />
      <ellipse cx="376" cy="196" rx="17" ry="5" stroke="${s}" stroke-dasharray="3 4" />
      ${d(378,118,`landed: just hidden`)}
      ${d(376,230,`no more tricks`,{fill:s})}
    `)},"p10-l04":{alt:`Four small pictures of a qubit arrow before, in grey, and after, in coral: flipped upside down, flipped sideways, kicked in a random direction, and drifting back to 0. Qubie, dizzy, says it did not ask for any of this.`,caption:`Noise is anything that moves the arrow when nobody asked it to.`,svg:()=>{let e=[70,183,296,409],n=e=>`<circle cx="${e}" cy="68" r="32" stroke="${s}" stroke-width="1.6" />`,r={stroke:s,head:7,dash:`3 4`},a={stroke:i,head:8,width:3};return t(`
        ${e.map(n).join(``)}
        ${c(62,88,62,48,r)}${c(80,48,80,88,a)}
        ${c(163,59,203,59,r)}${c(203,78,163,78,a)}
        ${c(296,72,296,46,r)}${c(296,72,316,82,{...a,width:2.4})}${c(296,72,276,84,{...a,width:2.4})}${c(296,72,314,56,{...a,width:2.4})}
        ${c(409,74,430,84,r)}${c(409,74,409,46,a)}<path d="M428 72 Q430 56 420 50" stroke="${i}" stroke-width="1.6" stroke-dasharray="2 4" />
        ${d(70,126,`bit-flip`,{size:14})}${d(183,126,`phase-flip`,{size:14})}${d(296,126,`random kick`,{size:14})}${d(409,126,`leak to 0`,{size:14})}
        ${f(84,194,.85,`dizzy`)}
        ${o(230,190,[`I didn't ask`,`for any of this`],114,192)}
        ${d(398,184,`grey: before`,{fill:s,size:14})}${d(398,206,`coral: after`,{fill:i,size:14})}
      `)}},"p10-l05":{alt:`Qubie flicks a coin on a table. A grey dashed arc shows the planned neat flip onto a target. The real coin, in coral, flies too far and drops off the edge of the table. Qubie says oops.`,caption:`Every flick can slip a little, and so can reading the result.`,svg:()=>t(`
      <path d="M20 192 H300 V236" />
      ${f(58,156,1,`unsure`)}
      <path d="M86 164 L100 170" />
      <path d="M106 172 Q160 40 215 184" stroke="${s}" stroke-dasharray="4 6" />
      <ellipse cx="216" cy="190" rx="18" ry="5" stroke="${l}" /><path d="M216 181 V199" stroke="${l}" stroke-width="1.6" />
      ${d(156,164,`the plan`,{fill:s,size:14})}
      <path d="M106 172 Q205 -6 334 206" stroke="${i}" stroke-dasharray="4 6" />
      <circle cx="338" cy="218" r="9" stroke="${i}" />
      <path d="M352 208 L360 202 M354 220 H364 M350 230 L357 235" stroke="${i}" stroke-width="1.8" />
      ${d(388,112,`a touch too hard`,{fill:i})}
      ${d(388,134,`(about 1 in 1,000)`,{fill:s,size:14})}
      ${o(58,62,[`oops`],62,108)}
    `)},"p10-l06":{alt:`A dartboard with one dart just beside the bullseye, labelled one throw, 99 percent. Qubie reads a note saying 100 throws in a row, about 37 percent all good.`,caption:`One good throw is easy. A hundred in a row is the hard part.`,svg:()=>{let e=``;for(let t=0;t<10;t++){let n=296+t*17,r=t===6;e+=`<path d="M${n} 112 L${n+7} 96 M${n+4} 96 L${n+7} 96 L${n+9} 100" stroke="${r?i:s}" stroke-width="1.8" />`}return t(`
        <circle cx="120" cy="112" r="82" /><circle cx="120" cy="112" r="56" /><circle cx="120" cy="112" r="30" />
        <circle cx="120" cy="112" r="7" fill="${l}" stroke="${l}" />
        <path d="M133 104 L172 80" stroke="${l}" stroke-width="3" /><path d="M162 74 L172 80 L178 70 M172 80 L182 84" stroke="${l}" />
        ${d(120,226,`one throw: 99%`,{fill:l})}
        ${d(374,44,`100 throws in a row:`)}
        ${d(374,68,`about 37% all good`,{fill:i})}
        ${e}
        ${f(374,180,1,`unsure`)}
      `)}},"p10-l07":{alt:`A steaming, broken-down car labelled NISQ. A signpost points to round the block, ticked, and across the country, struck out. Qubie stands by with a spanner.`,caption:`Today's machines can drive round the block, not across the country.`,svg:()=>t(`
      <path d="M20 192 H460" />
      <path d="M52 176 V146 Q52 134 66 132 L92 128 L112 98 H184 L206 126 L238 132 Q250 134 250 146 V176 Z" />
      <path d="M120 106 H178 L194 126 H106 Z" stroke-width="1.8" /><path d="M150 106 V126" stroke-width="1.8" />
      <circle cx="96" cy="176" r="16" /><circle cx="206" cy="176" r="16" /><circle cx="96" cy="176" r="4" /><circle cx="206" cy="176" r="4" />
      ${d(150,158,`NISQ`)}
      <path d="M226 124 q-8 -9 0 -18 t0 -18 M240 126 q-8 -9 0 -18 t0 -18" stroke="${i}" />
      ${d(150,226,`breaks down every few minutes`,{fill:s,size:14})}
      <path d="M374 192 V96 M374 68 V56" />
      <rect x="296" y="28" width="160" height="28" rx="4" stroke="${s}" />${d(376,47,`across the country`,{fill:s,size:14})}
      ${a(278,42,.8)}
      <rect x="304" y="68" width="140" height="28" rx="4" stroke="${l}" />${d(374,87,`round the block`,{fill:l,size:14})}
      ${e(284,82,.8)}
      ${f(424,160,.8,`happy`)}
      <path d="M401 164 L390 150" stroke-width="3.4" /><path d="M384 152 Q382 142 392 142" />
    `)},"p10-l08":{alt:`On the left, mitigation: Qubie stands on one bathroom scale with a sticky note saying minus 2. On the right, correction: nine scales in a grid, with the one that disagrees marked in coral and overruled.`,caption:`Mitigation fixes the numbers afterwards. Correction outvotes the mistakes.`,svg:()=>{let e=``;for(let t=0;t<3;t++)for(let n=0;n<3;n++){let a=300+n*48,o=82+t*36,s=t===1&&n===2?i:r;e+=`<rect x="${a}" y="${o}" width="34" height="22" rx="5" stroke="${s}" /><path d="M${a+11} ${o+7} H${a+23}" stroke="${s}" stroke-width="1.8" />`}return t(`
        ${d(120,34,`mitigation:`)}${d(120,54,`fix numbers after`)}
        <rect x="46" y="190" width="104" height="24" rx="8" /><path d="M84 198 H112" stroke-width="1.8" />
        ${f(98,154,.9,`happy`)}
        <path d="M168 108 L226 102 L230 146 L172 152 Z" stroke="${l}" />
        ${d(199,133,`minus 2`,{fill:l,size:14})}
        <path d="M184 158 Q176 186 154 196" stroke="${l}" stroke-dasharray="3 5" />
        <path d="M252 28 V222" stroke="${s}" stroke-dasharray="4 8" />
        ${d(365,34,`correction:`)}${d(365,54,`nine scales vote`)}
        ${e}
        ${a(413,129,1.5)}
        ${d(365,216,`odd one overruled`,{fill:i})}
      `)}},"p10-l09":{alt:`A race. Qubie is ahead but nervous. Behind it an ordinary computer on legs, wearing sparkling new shoes, says it is catching up. A distant flag marks the real prize: useful work.`,caption:`Quantum got ahead on its own track. Then classical bought new shoes.`,svg:()=>t(`
      <path d="M20 192 H460" />
      <rect x="162" y="110" width="56" height="42" rx="5" /><circle cx="180" cy="126" r="2.4" fill="${r}" /><circle cx="200" cy="126" r="2.4" fill="${r}" /><path d="M182 138 Q190 144 198 138" />
      <path d="M180 152 L170 184 M200 152 L214 180" />
      <path d="M160 184 H180 Q184 190 176 190 H160 Z" stroke="${l}" /><path d="M206 180 H226 Q230 186 222 186 H206 Z" stroke="${l}" />
      ${n(150,172,.6)}${n(238,172,.6)}
      <path d="M118 120 H146 M110 136 H142 M120 152 H146" stroke="${s}" />
      ${o(112,56,[`new shoes.`,`I'm catching up`],176,106)}
      ${f(318,154,1,`unsure`)}
      <path d="M352 128 Q358 134 354 140 M358 150 Q364 156 360 162" stroke="${s}" stroke-width="1.8" />
      <path d="M444 192 V92" stroke="${s}" /><path d="M444 92 L420 100 L444 110" stroke="${s}" />
      ${d(404,50,`the real prize:`,{fill:s,size:14})}${d(404,70,`useful work`,{fill:s,size:14})}
      ${d(240,224,`track chosen to suit quantum`,{fill:s,size:14})}
    `)},"p10-l10":{alt:`Qubie, wearing a sweatband, stands beside a big clipboard checklist: fragile qubits, two stopwatches, errors pile up, mind the headlines. Three are ticked. Qubie says no calculator needed.`,caption:`The Phase 10 gym: tick off the ideas. No calculator needed.`,svg:()=>{let n=[`fragile qubits`,`two stopwatches`,`errors pile up`,`mind the headlines`].map((t,n)=>{let r=74+n*38;return`<rect x="244" y="${r-13}" width="18" height="18" rx="3" />${n<3?e(254,r-4,.9):``}${d(276,r+2,t,{anchor:`start`})}`}).join(``);return t(`
        <rect x="226" y="34" width="226" height="192" rx="8" /><path d="M312 34 V22 H366 V34" />
        ${n}
        ${f(110,168,1.1,`happy`)}
        <path d="M84 150 Q110 138 137 151" stroke="${i}" stroke-width="3.4" />
        <path d="M30 210 H200" />
        ${o(110,56,[`no calculator`,`needed`],116,110)}
      `)}}};export{g as default};