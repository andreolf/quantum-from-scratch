import{_ as e,c as t,d as n,f as r,h as i,l as a,m as o,p as s,s as c,u as l,v as u,x as d,y as f}from"./index-JS4C6H0v.js";var p=(e,t,n=a)=>`<rect x="${e}" y="${t}" width="70" height="44" rx="3" stroke="${n}" /><path d="M${e} ${t} L${e+35} ${t+24} L${e+70} ${t}" stroke="${n}" />`,m=(e,t,n=a)=>`<rect x="${e-20}" y="${t-22}" width="40" height="44" rx="2" stroke="${n}" /><path d="M${e-9} ${t+10} V${t-2} L${e} ${t-11} L${e+9} ${t-2} V${t+10} Z" stroke="${n}" />`,h=(e,t,n=a)=>`<rect x="${e-14}" y="${t-6}" width="28" height="24" rx="4" stroke="${n}" /><path d="M${e-8} ${t-6} V${t-14} Q${e} ${t-27} ${e+8} ${t-14} V${t-6}" stroke="${n}" /><circle cx="${e}" cy="${t+6}" r="2.6" fill="${n}" stroke="none" />`,g=(e,t,n=1,r=a)=>`<g transform="translate(${e} ${t}) scale(${n})" stroke="${r}">
  <rect x="-18" y="-22" width="36" height="26" rx="4" /><path d="M0 -22 V-32" /><circle cx="0" cy="-35" r="3" />
  <circle cx="-7" cy="-10" r="2.4" fill="${r}" stroke="none" /><circle cx="7" cy="-10" r="2.4" fill="${r}" stroke="none" />
  <path d="M-6 -2 H6" /><rect x="-12" y="8" width="24" height="16" rx="3" /><path d="M-6 24 V30 M6 24 V30" />
</g>`,_={"p15-l01":{alt:`Alice and Bob each hold an envelope, joined by an invisible thread. Qubie passes on a phone message: scramble number 2. Alice's drawing is crossed out and the same drawing appears at Bob's end.`,caption:`The drawing never travels. Only a phone call with a number does.`,svg:()=>i(`
      ${f(60,76,`Alice`)}${f(420,76,`Bob`)}
      ${p(25,88)}${p(385,88,t)}
      <path d="M96 92 Q240 8 384 92" stroke="${t}" stroke-dasharray="3 8" />
      ${f(240,30,`invisible thread`,{fill:t})}
      ${m(60,172,l)}${o(60,172,2.2)}
      ${f(64,226,`original: gone`,{size:14,fill:l})}
      ${m(420,172,t)}${u(458,150,.8)}${u(384,200,.6)}
      ${f(414,226,`it's here now`,{size:14,fill:t})}
      ${e(240,182,1,`happy`)}
      ${s(240,100,[`scramble`,`number 2`],230,140)}
      ${n(112,104,186,100,{dash:`5 6`,head:7})}${n(294,100,372,106,{dash:`5 6`,head:7})}
      ${f(150,126,`phone`,{size:14,fill:c})}
    `)},"p15-l02":{alt:`Qubie shouts through a megaphone into a dark hall with eight seats. Seven seats give faint echoes. One seat, where the friend sits, echoes back loudly.`,caption:`Each shout makes the right seat's echo louder and the others fade.`,svg:()=>{let n=``;for(let e=0;e<8;e++){let r=172+e*39,i=e===5,o=i?t:a;n+=`<path d="M${r-11} 196 V170 H${r+11} V196 M${r-14} 196 H${r+14}" stroke="${o}" />`,n+=i?`<path d="M${r-9} 156 Q${r} 146 ${r+9} 156 M${r-15} 138 Q${r} 122 ${r+15} 138 M${r-22} 118 Q${r} 96 ${r+22} 118" stroke="${t}" stroke-width="3" />`:`<path d="M${r-7} 157 Q${r} 150 ${r+7} 157" stroke="${c}" />`}return i(`
        ${e(52,160,1,`wow`)}
        <path d="M86 150 L122 132 V178 L86 160 Z" /><path d="M132 144 q6 11 0 22 M142 138 q9 17 0 34" stroke-width="2" />
        ${s(86,54,[`HELLO?`,`(twice)`],60,110)}
        ${n}
        ${f(367,82,`your friend`,{fill:t})}
        ${f(240,122,`the rest fade`,{fill:c})}
        ${f(308,228,`8 seats, 2 shouts`)}
      `)}},"p15-l03":{alt:`Qubie walks round a treasure chest with a clipboard, writing down every lock. One old padlock is marked swap, another is marked keep. A lock-picking robot waits in the distance, not here yet.`,caption:`List every lock. Swap the weak ones before the robot turns up.`,svg:()=>i(`
      ${e(62,162,1,`curious`)}
      ${s(88,50,[`writing down`,`every lock`],68,112)}
      <rect x="98" y="150" width="30" height="40" rx="3" /><path d="M105 162 H121 M105 171 H121 M105 180 H115" stroke-width="1.8" />
      <rect x="160" y="124" width="150" height="76" rx="4" /><path d="M160 124 Q235 66 310 124" /><path d="M160 150 H310" />
      ${h(198,172,l)}${h(272,172,t)}
      ${f(198,222,`swap`,{fill:l})}${f(272,222,`keep`,{fill:t})}
      <path d="M342 150 H372" stroke="${c}" stroke-dasharray="3 7" />
      ${g(415,120,1.1,c)}
      <path d="M437 138 L452 128 l5 -7" stroke="${c}" />
      ${f(410,188,`the robot:`,{fill:c})}${f(410,208,`not here yet`,{fill:c})}
    `)},"p15-l04":{alt:`Qubie stands alone on a stage in a spotlight between two curtains and asks: er, line? A note says it is a dress rehearsal and nothing rides on it.`,caption:`A dress rehearsal: no audience, no marks, as many tries as you like.`,svg:()=>{let n=e=>`<path d="M${e} 40 V190 M${e+14} 40 Q${e+8} 115 ${e+14} 190 M${e+28} 40 Q${e+34} 115 ${e+28} 190 M${e+42} 40 V190" />`,r=`M38 40`;for(let e=0;e<9;e++)r+=` q22.5 22 45 0`;return i(`
        <path d="M38 22 H443 V40 H38 Z" /><path d="${r}" />
        ${n(38)}${n(401)}
        <path d="M30 190 H452" />
        <path d="M240 46 L196 190 M240 46 L284 190" stroke="${t}" stroke-dasharray="4 8" />
        <ellipse cx="240" cy="190" rx="44" ry="7" stroke="${t}" />
        ${e(240,150,1,`unsure`)}
        ${s(338,96,[`er... line?`],276,132)}
        ${f(130,120,`take two`,{size:14,fill:c})}${f(130,138,`(or ten)`,{size:14,fill:c})}
        ${f(240,226,`dress rehearsal: nothing rides on it`)}
      `)}},"p15-l05":{alt:`Qubie on a bike reaches a fork with three signs: build something, read up, and join a club. The road to build something is highlighted. Qubie says: small project first.`,caption:`You can ride now. If you only pick one road: go and build something.`,svg:()=>i(`
      <circle cx="48" cy="198" r="15" /><circle cx="98" cy="198" r="15" /><path d="M48 198 L68 172 L98 198 M68 172 L78 198 M62 170 H74 M98 198 L92 168 H102" />
      ${e(68,140,.7,`happy`)}
      ${s(108,46,[`small project`,`first!`],78,104)}
      <path d="M126 192 Q230 176 316 78" stroke="${t}" stroke-width="3" /><path d="M303 80 L316 78 L315 92" stroke="${t}" stroke-width="3" />
      ${n(128,198,322,146,{stroke:c,dash:`4 8`})}
      ${n(128,206,322,214,{stroke:c,dash:`4 8`})}
      ${r(326,40,138,38,`build something`,{stroke:t})}
      ${r(332,126,110,34,`read up`,{stroke:c,fill:a})}
      ${r(332,198,110,34,`join a club`,{stroke:c,fill:a})}
      ${u(310,34,.7)}
    `)},"p15-l06":{alt:`Qubie stands on a ledge part-way up a mountain, holding a medal. The mountain carries on upward into the clouds. Qubie says: wait, there's more mountain?`,caption:`A medal for the first rest stop. The mountain keeps going.`,svg:()=>{let r=(e,t,n=1)=>`<path d="M${e-30*n} ${t+10*n} q${-14*n} ${-2*n} ${-6*n} ${-14*n} q${4*n} ${-12*n} ${20*n} ${-6*n} q${12*n} ${-14*n} ${26*n} 0 q${16*n} ${-4*n} ${16*n} ${10*n} q${8*n} ${8*n} ${-8*n} ${10*n} Z" stroke="${c}" />`;return i(`
        <path d="M16 232 L186 152 H296 L386 54" />
        <path d="M60 232 L96 214 M300 232 L330 200 M352 232 L372 212" stroke="${c}" stroke-width="1.8" />
        ${r(404,44,1.1)}${r(446,76,.6)}
        ${f(404,46,`?`,{size:18,fill:c})}
        ${e(236,116,1,`wow`)}
        <path d="M282 84 L290 104 L298 84" stroke="${t}" /><circle cx="290" cy="116" r="12" stroke="${t}" />${d(290,117,.6)}
        ${u(312,96,.6)}
        ${s(118,50,[`wait, there's`,`more mountain?`],204,92)}
        ${f(241,178,`first rest stop`,{fill:t})}
        ${n(372,160,414,112,{stroke:c,head:8})}
        ${f(402,184,`keeps going`,{size:14,fill:c})}
      `)}}};export{_ as default};