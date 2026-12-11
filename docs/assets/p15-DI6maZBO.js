import{a as e,c as t,d as n,f as r,h as i,i as a,l as o,n as s,o as c,p as l,r as u,s as d,t as f}from"./index-Ct3CQ39t.js";var p=(e,t,n=u)=>`<rect x="${e}" y="${t}" width="70" height="44" rx="3" stroke="${n}" /><path d="M${e} ${t} L${e+35} ${t+24} L${e+70} ${t}" stroke="${n}" />`,m=(e,t,n=u)=>`<rect x="${e-20}" y="${t-22}" width="40" height="44" rx="2" stroke="${n}" /><path d="M${e-9} ${t+10} V${t-2} L${e} ${t-11} L${e+9} ${t-2} V${t+10} Z" stroke="${n}" />`,h=(e,t,n=u)=>`<rect x="${e-14}" y="${t-6}" width="28" height="24" rx="4" stroke="${n}" /><path d="M${e-8} ${t-6} V${t-14} Q${e} ${t-27} ${e+8} ${t-14} V${t-6}" stroke="${n}" /><circle cx="${e}" cy="${t+6}" r="2.6" fill="${n}" stroke="none" />`,g=(e,t,n=1,r=u)=>`<g transform="translate(${e} ${t}) scale(${n})" stroke="${r}">
  <rect x="-18" y="-22" width="36" height="26" rx="4" /><path d="M0 -22 V-32" /><circle cx="0" cy="-35" r="3" />
  <circle cx="-7" cy="-10" r="2.4" fill="${r}" stroke="none" /><circle cx="7" cy="-10" r="2.4" fill="${r}" stroke="none" />
  <path d="M-6 -2 H6" /><rect x="-12" y="8" width="24" height="16" rx="3" /><path d="M-6 24 V30 M6 24 V30" />
</g>`,_={"p15-l01":{alt:`Alice and Bob each hold an envelope, joined by an invisible thread. Qubie passes on a phone message: scramble number 2. Alice's drawing is crossed out and the same drawing appears at Bob's end.`,caption:`The drawing never travels. Only a phone call with a number does.`,svg:()=>o(`
      ${l(60,76,`Alice`)}${l(420,76,`Bob`)}
      ${p(25,88)}${p(385,88,s)}
      <path d="M96 92 Q240 8 384 92" stroke="${s}" stroke-dasharray="3 8" />
      ${l(240,30,`invisible thread`,{fill:s})}
      ${m(60,172,a)}${t(60,172,2.2)}
      ${l(64,226,`original: gone`,{size:14,fill:a})}
      ${m(420,172,s)}${r(458,150,.8)}${r(384,200,.6)}
      ${l(414,226,`it's here now`,{size:14,fill:s})}
      ${n(240,182,1,`happy`)}
      ${d(240,100,[`scramble`,`number 2`],230,140)}
      ${e(112,104,186,100,{dash:`5 6`,head:7})}${e(294,100,372,106,{dash:`5 6`,head:7})}
      ${l(150,126,`phone`,{size:14,fill:f})}
    `)},"p15-l02":{alt:`Qubie shouts through a megaphone into a dark hall with eight seats. Seven seats give faint echoes. One seat, where the friend sits, echoes back loudly.`,caption:`Each shout makes the right seat's echo louder and the others fade.`,svg:()=>{let e=``;for(let t=0;t<8;t++){let n=172+t*39,r=t===5,i=r?s:u;e+=`<path d="M${n-11} 196 V170 H${n+11} V196 M${n-14} 196 H${n+14}" stroke="${i}" />`,e+=r?`<path d="M${n-9} 156 Q${n} 146 ${n+9} 156 M${n-15} 138 Q${n} 122 ${n+15} 138 M${n-22} 118 Q${n} 96 ${n+22} 118" stroke="${s}" stroke-width="3" />`:`<path d="M${n-7} 157 Q${n} 150 ${n+7} 157" stroke="${f}" />`}return o(`
        ${n(52,160,1,`wow`)}
        <path d="M86 150 L122 132 V178 L86 160 Z" /><path d="M132 144 q6 11 0 22 M142 138 q9 17 0 34" stroke-width="2" />
        ${d(86,54,[`HELLO?`,`(twice)`],60,110)}
        ${e}
        ${l(367,82,`your friend`,{fill:s})}
        ${l(240,122,`the rest fade`,{fill:f})}
        ${l(308,228,`8 seats, 2 shouts`)}
      `)}},"p15-l03":{alt:`Qubie walks round a treasure chest with a clipboard, writing down every lock. One old padlock is marked swap, another is marked keep. A lock-picking robot waits in the distance, not here yet.`,caption:`List every lock. Swap the weak ones before the robot turns up.`,svg:()=>o(`
      ${n(62,162,1,`curious`)}
      ${d(88,50,[`writing down`,`every lock`],68,112)}
      <rect x="98" y="150" width="30" height="40" rx="3" /><path d="M105 162 H121 M105 171 H121 M105 180 H115" stroke-width="1.8" />
      <rect x="160" y="124" width="150" height="76" rx="4" /><path d="M160 124 Q235 66 310 124" /><path d="M160 150 H310" />
      ${h(198,172,a)}${h(272,172,s)}
      ${l(198,222,`swap`,{fill:a})}${l(272,222,`keep`,{fill:s})}
      <path d="M342 150 H372" stroke="${f}" stroke-dasharray="3 7" />
      ${g(415,120,1.1,f)}
      <path d="M437 138 L452 128 l5 -7" stroke="${f}" />
      ${l(410,188,`the robot:`,{fill:f})}${l(410,208,`not here yet`,{fill:f})}
    `)},"p15-l04":{alt:`Qubie stands alone on a stage in a spotlight between two curtains and asks: er, line? A note says it is a dress rehearsal and nothing rides on it.`,caption:`A dress rehearsal: no audience, no marks, as many tries as you like.`,svg:()=>{let e=e=>`<path d="M${e} 40 V190 M${e+14} 40 Q${e+8} 115 ${e+14} 190 M${e+28} 40 Q${e+34} 115 ${e+28} 190 M${e+42} 40 V190" />`,t=`M38 40`;for(let e=0;e<9;e++)t+=` q22.5 22 45 0`;return o(`
        <path d="M38 22 H443 V40 H38 Z" /><path d="${t}" />
        ${e(38)}${e(401)}
        <path d="M30 190 H452" />
        <path d="M240 46 L196 190 M240 46 L284 190" stroke="${s}" stroke-dasharray="4 8" />
        <ellipse cx="240" cy="190" rx="44" ry="7" stroke="${s}" />
        ${n(240,150,1,`unsure`)}
        ${d(338,96,[`er... line?`],276,132)}
        ${l(130,120,`take two`,{size:14,fill:f})}${l(130,138,`(or ten)`,{size:14,fill:f})}
        ${l(240,226,`dress rehearsal: nothing rides on it`)}
      `)}},"p15-l05":{alt:`Qubie on a bike reaches a fork with three signs: build something, read up, and join a club. The road to build something is highlighted. Qubie says: small project first.`,caption:`You can ride now. If you only pick one road: go and build something.`,svg:()=>o(`
      <circle cx="48" cy="198" r="15" /><circle cx="98" cy="198" r="15" /><path d="M48 198 L68 172 L98 198 M68 172 L78 198 M62 170 H74 M98 198 L92 168 H102" />
      ${n(68,140,.7,`happy`)}
      ${d(108,46,[`small project`,`first!`],78,104)}
      <path d="M126 192 Q230 176 316 78" stroke="${s}" stroke-width="3" /><path d="M303 80 L316 78 L315 92" stroke="${s}" stroke-width="3" />
      ${e(128,198,322,146,{stroke:f,dash:`4 8`})}
      ${e(128,206,322,214,{stroke:f,dash:`4 8`})}
      ${c(326,40,138,38,`build something`,{stroke:s})}
      ${c(332,126,110,34,`read up`,{stroke:f,fill:u})}
      ${c(332,198,110,34,`join a club`,{stroke:f,fill:u})}
      ${r(310,34,.7)}
    `)},"p15-l06":{alt:`Qubie stands on a ledge part-way up a mountain, holding a medal. The mountain carries on upward into the clouds. Qubie says: wait, there's more mountain?`,caption:`A medal for the first rest stop. The mountain keeps going.`,svg:()=>{let t=(e,t,n=1)=>`<path d="M${e-30*n} ${t+10*n} q${-14*n} ${-2*n} ${-6*n} ${-14*n} q${4*n} ${-12*n} ${20*n} ${-6*n} q${12*n} ${-14*n} ${26*n} 0 q${16*n} ${-4*n} ${16*n} ${10*n} q${8*n} ${8*n} ${-8*n} ${10*n} Z" stroke="${f}" />`;return o(`
        <path d="M16 232 L186 152 H296 L386 54" />
        <path d="M60 232 L96 214 M300 232 L330 200 M352 232 L372 212" stroke="${f}" stroke-width="1.8" />
        ${t(404,44,1.1)}${t(446,76,.6)}
        ${l(404,46,`?`,{size:18,fill:f})}
        ${n(236,116,1,`wow`)}
        <path d="M282 84 L290 104 L298 84" stroke="${s}" /><circle cx="290" cy="116" r="12" stroke="${s}" />${i(290,117,.6)}
        ${r(312,96,.6)}
        ${d(118,50,[`wait, there's`,`more mountain?`],204,92)}
        ${l(241,178,`first rest stop`,{fill:s})}
        ${e(372,160,414,112,{stroke:f,head:8})}
        ${l(402,184,`keeps going`,{size:14,fill:f})}
      `)}}};export{_ as default};