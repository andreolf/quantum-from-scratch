import{a as e,d as t,f as n,g as r,i,l as a,m as o,n as s,o as c,p as l,r as u,s as d,t as f}from"./index-CUwU3tKL.js";var p=(e,t,n=1,r=u,i=0)=>`<g transform="translate(${e} ${t}) rotate(${i}) scale(${n})" stroke="${r}"><path d="M0 -30 V-15" /><ellipse cx="0" cy="-10" rx="22" ry="6" /><path d="M-22 -10 Q-20 10 0 30 Q20 10 22 -10" /></g>`,m=(e,t,n,r,i=u,a=!1)=>{let o=e-n*.28,s=e+n*.28,c=r*.45;return`${a?`<path d="M${o} ${t} V${t-c-12} Q${e} ${t-c-12-n*.45} ${s} ${t-c-12} V${t-14}" stroke="${i}" />`:`<path d="M${o} ${t} V${t-c} Q${e} ${t-c-n*.45} ${s} ${t-c} V${t}" stroke="${i}" />`}<rect x="${e-n/2}" y="${t}" width="${n}" height="${r}" rx="6" stroke="${i}" /><circle cx="${e}" cy="${t+r*.42}" r="4" stroke="${i}" /><path d="M${e} ${t+r*.42+4} V${t+r*.75}" stroke="${i}" />`},h=(e,t,n,r=u)=>`<path d="M${e+n} ${t} A${n} ${n} 0 1 0 ${e} ${t+n}" stroke="${r}" /><path d="M${e-n*.5} ${t+n*.5} L${e} ${t+n} L${e-n*.5} ${t+n*1.5}" stroke="${r}" />`,g={"p09-l01":{alt:`A line of music where the same four notes repeat three times. A bracket under the first group is labelled one repeat, the period. Qubie sighs that it is the same tune again.`,caption:`Find how long the tune is before it repeats. That length is the period.`,svg:()=>{let e=[82,66,74,58],n=(t,n)=>e.map((e,r)=>{let i=t+16+r*25;return`<circle cx="${i}" cy="${e}" r="5.5" fill="${n}" stroke="${n}" /><path d="M${i+5.5} ${e} V${e-26}" stroke="${n}" />`}).join(``);return a(`
        <path d="M25 50 H350 M25 60 H350 M25 70 H350 M25 80 H350 M25 90 H350" stroke="${f}" stroke-width="1.4" />
        <path d="M133 50 V90 M241 50 V90 M350 50 V90 M25 50 V90" stroke="${f}" />
        ${n(27,s)}${n(135,u)}${n(243,u)}
        <path d="M30 112 V104 M30 108 H128 M128 112 V104" stroke="${s}" />
        ${l(28,134,`one repeat: the period`,{fill:s,anchor:`start`})}
        ${t(415,125,1.1,`sleepy`)}
        ${d(262,192,[`this tune again?`,`third time now`],386,150)}
      `)}},"p09-l02":{alt:`A row of drum beats where every fourth beat is loud. An arrow leads to a chart with one tall peak labelled every 4. Qubie plays a drum.`,caption:`Song in, notes out. A beat that repeats shows up as one tall peak.`,svg:()=>{let n=``;for(let e=0;e<9;e++){let t=30+e*22,r=e%4==0;n+=`<path d="M${t} 110 V${r?52:92}" stroke-width="${r?4:2.4}" />`}let r=``;for(let e=0;e<6;e++)e!==1&&(r+=`<path d="M${305+e*26} 110 V104" stroke="${f}" />`);return a(`
        ${n}<path d="M22 110 H214" stroke="${f}" />
        ${l(118,32,`loud beat every 4`)}
        ${l(118,134,`boom tss tss tss`,{fill:f,size:14})}
        ${e(228,85,266,85)}
        <path d="M285 40 V110 H455" />${r}
        <path d="M331 110 V50" stroke="${s}" stroke-width="5" />
        ${l(392,70,`one peak:`,{fill:s})}${l(392,90,`"every 4"`,{fill:s})}
        <ellipse cx="150" cy="186" rx="30" ry="8" /><path d="M120 186 V214 Q150 226 180 214 V186" />
        ${t(235,190,.9,`happy`)}
        <path d="M213 180 L172 172 M214 192 L160 178" /><circle cx="172" cy="172" r="2.5" fill="${u}" /><circle cx="160" cy="178" r="2.5" fill="${u}" />
        ${l(370,178,`song in,`)}${l(370,198,`notes out`)}
      `)}},"p09-l03":{alt:`A machine with a window showing a chart of notes, two of them tall. It hands Qubie a single ticket. Qubie asks if it only gets one.`,caption:`You get one note per go, but the loud ones come up most often.`,svg:()=>{let e=[14,60,10,18,56,12].map((e,t)=>`<path d="M${78+t*24} 122 V${122-e}" ${e>40?`stroke="${s}" stroke-width="5"`:``} />`).join(``);return a(`
        <rect x="40" y="28" width="190" height="180" rx="10" />
        <rect x="56" y="44" width="158" height="88" />${e}
        ${l(135,160,`all the notes`)}${l(135,182,`(no peeking)`,{fill:f})}
        <path d="M230 150 H240 M230 172 H240" />
        <path d="M236 161 H252" stroke="${s}" stroke-dasharray="3 5" />
        <rect x="256" y="146" width="60" height="30" rx="4" stroke="${s}" />
        ${l(286,166,`1 note`,{fill:s,size:14})}
        ${t(360,170,1,`wow`)}
        <path d="M316 162 L334 166" />
        ${d(375,62,[`I only get`,`ONE?`],362,118)}
      `)}},"p09-l04":{alt:`A tower of four blocks. The top block gets an H twist and three smaller twists, the next gets two, then one, and the bottom block gets only the H twist. Qubie notes there are fewer twists on each floor down.`,caption:`One big twist per block, then smaller ones. Fewer on each floor down.`,svg:()=>{let e=[13,9,6],n=[200,240,270],r=``;for(let t=0;t<4;t++){let i=50+t*45;r+=`<rect x="40" y="${i-20}" width="70" height="40" rx="4" />`+c(132,i-14,28,28,`H`,{stroke:s});for(let a=0;a<3-t;a++)r+=h(n[a],i-4,e[a])}return a(`
        ${r}
        <path d="M22 60 Q6 118 22 176" stroke="${f}" stroke-dasharray="4 6" /><path d="M15 166 L22 176 L30 168" stroke="${f}" />
        ${l(78,231,`then flip it`,{fill:f})}
        ${l(238,231,`half-size each time`,{fill:f})}
        ${t(405,160,1,`curious`)}
        ${d(385,62,[`fewer twists`,`each floor down`],400,110)}
      `)}},"p09-l05":{alt:`Qubie pushes a spinning top that hides a secret angle. Four helper cards count 1, 2, 4 and 8 pushes, and a small dial shows the angle decoded.`,caption:`Push the top, let the helpers count, and the secret angle falls out.`,svg:()=>a(`
      <path d="M20 202 H215" />
      ${t(58,166,.9,`curious`)}
      <path d="M84 160 L118 160 M110 153 L118 160 L110 167" />
      ${p(158,170,1,s,8)}
      <path d="M124 150 Q118 162 126 174 M194 148 Q201 160 194 174" stroke="${s}" />
      ${l(140,112,`secret angle?`,{fill:s})}
      ${l(355,34,`pushes per round`)}
      ${c(252,48,44,48,`1`,{size:20})}${c(308,48,44,48,`2`,{size:20})}${c(364,48,44,48,`4`,{size:20})}${c(420,48,44,48,`8`,{size:20})}
      ${l(357,124,`each helper adds`)}${l(357,144,`one more digit`)}
      <circle cx="292" cy="198" r="26" stroke="${s}" /><path d="M292 198 V172 M292 198 L312 184" stroke="${s}" /><path d="M292 180 Q303 180 307 188" stroke="${s}" stroke-width="1.8" />
      ${l(330,203,`angle decoded`,{anchor:`start`,fill:s})}
    `)},"p09-l06":{alt:`A clock face with 15 hours. Arrows hop from 1 to 2 to 4 to 8 and then back to 1. Qubie notes the pattern repeats after four hops.`,caption:`On a 15-hour clock, doubling goes 1, 2, 4, 8 and back to 1.`,svg:()=>{let n=(e,t)=>[160+t*Math.sin(2*Math.PI*e/15),128-t*Math.cos(2*Math.PI*e/15)].map(e=>+e.toFixed(1)),r=``;for(let e=0;e<15;e++){let[t,i]=n(e,82),[a,o]=n(e,75);r+=`<path d="M${t} ${i} L${a} ${o}" stroke="${f}" />`}let i=[1,2,4,8],o=i.map(e=>{let[t,r]=n(e,99);return l(t,r+6,String(e),{fill:s,size:17})}).join(``),c=i.map(e=>{let[t,r]=n(e,66);return`<circle cx="${t}" cy="${r}" r="4" fill="${s}" stroke="${s}" />`}).join(``),u=(t,r,i)=>{let[a,o]=n(t,66),[c,l]=n(r,66),u=c-a,d=l-o,f=Math.hypot(u,d);return e(+(a+u/f*8).toFixed(1),+(o+d/f*8).toFixed(1),+(c-u/f*8).toFixed(1),+(l-d/f*8).toFixed(1),{stroke:s,dash:i,head:8})};return a(`
        <circle cx="160" cy="128" r="82" />${r}
        ${l(160,35,`15`,{fill:f,size:14})}
        ${o}${c}${u(1,2)}${u(2,4)}${u(4,8)}${u(8,1,`4 6`)}
        ${t(385,165,1,`wow`)}
        ${d(380,62,[`1, 2, 4, 8...`,`and 1 again!`],388,115)}
        ${l(385,228,`repeats every 4`,{fill:s})}
      `)}},"p09-l07":{alt:`Stepping stones numbered 2, 4, 8 and 1. The 4 is marked halfway. Two arrows lead from it to a 3, one less, and a 5, one more. Qubie holds a recipe card and says 15 is 3 times 5.`,caption:`Walk the loop, take the halfway number, step one down and one up.`,svg:()=>{let n=(e,t,n)=>`<circle cx="${e}" cy="78" r="20" ${n?`stroke="${s}"`:``} />${l(e,84,t,{size:18,fill:n?s:u})}`;return a(`
        ${n(50,`2`)}${n(112,`4`,!0)}${n(174,`8`)}${n(236,`1`)}
        ${e(73,78,89,78,{head:6})}${e(135,78,151,78,{head:6})}${e(197,78,213,78,{head:6})}
        ${l(112,42,`halfway`,{fill:s})}${l(236,42,`back at 1`,{fill:f})}
        ${e(102,101,70,138,{stroke:s})}${e(122,101,154,138,{stroke:s})}
        ${c(40,144,44,38,`3`,{stroke:s,size:20})}${c(140,144,44,38,`5`,{stroke:s,size:20})}
        ${l(62,204,`one less`)}${l(162,204,`one more`)}
        <rect x="290" y="142" width="54" height="64" rx="3" /><path d="M299 172 H335 M299 183 H335 M299 194 H322" stroke-width="1.8" stroke="${f}" />
        ${l(317,161,`recipe`,{size:13})}
        ${t(395,165,1,`smug`)}<path d="M344 172 L369 170" />
        ${d(375,62,[`15 is 3 times 5.`,`No guessing.`],388,116)}
      `)}},"p09-l08":{alt:`A sandwich. The top and bottom slices of bread are ordinary computer steps: pick a number, and do the sums. The filling is the one quantum step: find the period. Qubie says it is the filling.`,caption:`Shor is a sandwich: ordinary bread, with one quantum filling.`,svg:()=>a(`
      <path d="M48 92 Q48 40 140 40 Q232 40 232 92 Z" />
      <path d="${r(42,108,196,7,7)}" stroke="${s}" stroke-width="3" /><path d="M50 121 H230" stroke="${s}" stroke-width="3" />
      <rect x="48" y="132" width="184" height="30" rx="10" />
      <path d="M238 66 H250 M240 111 H250 M238 147 H250" stroke="${f}" />
      ${l(258,71,`1. pick a number`,{anchor:`start`})}
      ${l(258,116,`2. find the period`,{anchor:`start`,fill:s})}
      ${l(258,152,`3. do the sums`,{anchor:`start`})}
      ${l(140,192,`ordinary bread,`,{fill:f})}${l(140,212,`quantum filling`,{fill:f})}
      ${t(415,200,.85,`smug`)}
      ${d(310,205,[`I'm the`,`filling`],386,198)}
    `)},"p09-l09":{alt:`A frantic stick figure waves a placard reading all locks are doomed. Qubie, calm with a clipboard, replies: some locks, not today, not all at once.`,caption:`Shor breaks some locks, on machines nobody has built yet. No doomsday.`,svg:()=>a(`
      <path d="M25 208 H455" />
      <rect x="38" y="20" width="166" height="56" rx="4" stroke="${i}" />
      ${l(121,43,`ALL LOCKS`,{fill:i,weight:700})}${l(121,64,`ARE DOOMED!`,{fill:i,weight:700})}
      <path d="M121 76 V150" stroke="${i}" />
      <circle cx="80" cy="112" r="14" /><circle cx="76" cy="109" r="1.8" fill="${u}" /><circle cx="85" cy="109" r="1.8" fill="${u}" /><ellipse cx="81" cy="117" rx="3" ry="4" />
      <path d="M80 126 V172 M80 172 L64 207 M80 172 L98 207 M80 138 L121 128 M80 144 L121 146" />
      <path d="M48 100 L40 96 M48 112 H38 M50 124 L42 129" stroke="${f}" />
      ${t(335,166,1.1,`smug`)}
      <rect x="384" y="150" width="34" height="46" rx="3" /><path d="M394 150 V144 H408 V150" /><path d="M391 164 H411 M391 174 H411 M391 184 H404" stroke-width="1.8" />
      <path d="M366 170 L384 172" />
      ${d(340,58,[`Some locks.`,`Not today.`,`Not all at once.`],345,112)}
    `)},"p09-l10":{alt:`A blurry dial reading about 2.38. Three cards show guesses 2 over 1, 5 over 2 and 7 over 3, labelled warm, warmer and hot. Qubie watches.`,caption:`A blurry reading, a short list of best guesses, each one warmer.`,svg:()=>a(`
      <path d="M32 150 A76 76 0 0 1 184 150 Z" />
      <path d="M108 82 V92 M54 96 L61 103 M162 96 L155 103 M40 132 L50 135 M176 132 L166 135" stroke="${f}" />
      <path d="M108 150 L136 88" stroke="${s}" stroke-width="3" />
      <path d="M108 150 L124 84 M108 150 L147 95" stroke="${f}" stroke-dasharray="3 6" />
      <circle cx="108" cy="150" r="4" fill="${s}" stroke="${s}" />
      ${l(108,52,`a blurry reading`)}
      ${l(108,178,`2.38 or so`,{fill:s})}
      ${l(290,42,`best guesses`)}
      ${c(222,152,52,36,`2/1`)}${c(292,108,52,36,`5/2`)}${c(362,64,52,36,`7/3`,{stroke:s})}
      ${e(262,146,286,128,{head:7})}${e(332,102,356,84,{head:7})}
      ${l(248,208,`warm`,{fill:f})}${l(318,164,`warmer`,{fill:f})}${l(388,120,`hot`,{fill:s})}
      ${t(410,190,.9,`curious`)}
    `)},"p09-l11":{alt:`Qubie launches a small paper aeroplane labelled tiny test, 15, and cheers that flight is possible. Behind it is the faint dashed outline of a jumbo jet labelled the real thing, not yet.`,caption:`Factoring 15 was a paper plane. It flew. A jumbo jet is another job.`,svg:()=>a(`
      <g stroke="${f}" stroke-dasharray="5 7">
        <ellipse cx="305" cy="72" rx="150" ry="23" />
        <path d="M425 59 L448 22 H462 L450 66" /><path d="M292 94 L264 128 H288 L338 95" />
        <path d="M185 68 H400" stroke-dasharray="2 9" />
      </g>
      ${l(368,156,`the real thing: not yet`,{fill:f})}
      <path d="M22 224 H458" />
      ${t(72,188,1,`happy`)}
      <path d="M104 172 Q140 150 168 152" stroke-dasharray="3 6" />
      <path d="M176 160 L228 136 L196 170 Z M228 136 L190 158 L196 170" stroke="${s}" />
      ${l(240,200,`tiny test: 15`,{fill:s})}
      ${d(72,80,[`flight is`,`possible!`],78,138)}
    `)},"p09-l12":{alt:`A playground slide. A secret number card sits at the top and a card showing 9 sits at the bottom. Sliding down is marked easy, climbing back up is marked hard. Qubie wonders how to get back up.`,caption:`Sliding from the secret to the 9 is easy. Climbing back is the puzzle.`,svg:()=>a(`
      <path d="M22 218 H458" />
      <path d="M58 72 V218 M86 72 V218 M58 100 H86 M58 128 H86 M58 156 H86 M58 184 H86" />
      <path d="M50 72 H122" /><path d="M122 72 Q205 80 242 160 Q262 204 330 210" stroke-width="3.2" />
      ${c(66,26,44,36,`?`,{stroke:s,size:20})}
      ${l(120,50,`secret number`,{anchor:`start`,fill:s})}
      ${e(208,78,268,150,{stroke:s})}${l(256,104,`easy`,{anchor:`start`,fill:s})}
      ${e(222,204,146,110,{stroke:i,dash:`4 6`})}${l(138,176,`hard`,{fill:i})}
      ${c(338,180,38,34,`9`,{size:20})}
      ${t(425,180,1,`unsure`)}
      ${o(395,60,[`how do I get`,`back up?`],422,128)}
    `)},"p09-l13":{alt:`The dashed outline of a huge castle labelled need: under a million. Only three bricks are laid. Qubie holds one more brick and says it is nearly a whole wall. A broken brick lies on the ground.`,caption:`About a thousand bricks in hand. The castle needs nearly a million.`,svg:()=>a(`
      <path d="M20 202 H460" />
      <path d="M200 202 V62 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 V102 H380 V62 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 V202" stroke="${f}" stroke-dasharray="5 7" />
      <path d="M305 202 V176 Q320 158 335 176 V202" stroke="${f}" stroke-dasharray="5 7" />
      ${l(320,128,`need: under`,{fill:f})}${l(320,148,`a million`,{fill:f})}
      <rect x="200" y="186" width="30" height="16" stroke="${s}" /><rect x="230" y="186" width="30" height="16" stroke="${s}" /><rect x="215" y="170" width="30" height="16" stroke="${s}" />
      ${t(88,164,1,`happy`)}
      <rect x="124" y="150" width="30" height="16" stroke="${s}" /><path d="M114 162 L124 160" />
      <path d="M158 202 V190 H172 L168 196 L174 202 M178 202 L176 194 L182 190 H190 V202" stroke="${i}" />
      ${l(92,227,`have: about 1,000`,{fill:s})}
      ${d(88,58,[`nearly a`,`whole wall!`],92,114)}
    `)},"p09-l14":{alt:`Qubie holds a key that fits old locks only. Of three padlocks, the old big lock is broken open, the small lock just needs to go bigger, and the new big lock holds.`,caption:`Shor's key opens the old big locks. The others stay shut.`,svg:()=>a(`
      ${t(62,160,1,`smug`)}
      <circle cx="104" cy="158" r="8" stroke="${s}" /><path d="M112 158 H136 M128 158 V166 M134 158 V164" stroke="${s}" /><path d="M88 160 L96 159" />
      ${d(84,60,[`this key fits`,`old locks only`],70,112,{size:13})}
      ${m(200,104,68,54,i,!0)}
      <path d="M176 104 L186 120 L180 132 L190 158" stroke="${i}" stroke-width="1.8" />
      ${m(308,124,40,34,u)}
      ${m(410,104,68,54,s)}
      ${n(456,70,.8)}
      ${l(200,186,`old big locks`,{size:14,fill:i})}${l(200,206,`broken`,{size:14,fill:i})}
      ${l(308,186,`small locks`,{size:14})}${l(308,206,`go bigger`,{size:14})}
      ${l(412,186,`new big locks`,{size:14,fill:s})}${l(412,206,`hold`,{size:14,fill:s})}
    `)},"p09-l15":{alt:`Qubie strains to lift a barbell with one set of weights labelled QFT and the other labelled Shor. A card says ten problems. Qubie says nothing new, just reps.`,caption:`The Phase 9 gym: nothing new, just reps.`,svg:()=>a(`
      <path d="M30 202 H450" />
      <path d="M92 84 H388" stroke-width="4" />
      <rect x="118" y="48" width="20" height="72" rx="4" stroke="${s}" /><rect x="98" y="60" width="14" height="48" rx="4" stroke="${s}" />
      <rect x="342" y="48" width="20" height="72" rx="4" stroke="${s}" /><rect x="368" y="60" width="14" height="48" rx="4" stroke="${s}" />
      ${l(118,36,`QFT`,{fill:s})}${l(362,36,`Shor`,{fill:s})}
      ${t(240,158,1.2,`unsure`)}
      <path d="M212 142 L196 88 M268 142 L284 88" />
      <path d="M200 124 Q196 130 200 134 M284 118 Q288 124 284 128" stroke="${f}" stroke-width="1.8" />
      ${c(38,150,112,36,`10 problems`)}
      ${d(385,160,[`nothing new,`,`just reps`],276,166)}
    `)}};export{g as default};