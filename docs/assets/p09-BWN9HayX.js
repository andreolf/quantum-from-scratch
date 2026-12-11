import{S as e,_ as t,b as n,c as r,d as i,f as a,h as o,l as s,p as c,s as l,u,v as d,y as f}from"./index-JS4C6H0v.js";var p=(e,t,n=1,r=s,i=0)=>`<g transform="translate(${e} ${t}) rotate(${i}) scale(${n})" stroke="${r}"><path d="M0 -30 V-15" /><ellipse cx="0" cy="-10" rx="22" ry="6" /><path d="M-22 -10 Q-20 10 0 30 Q20 10 22 -10" /></g>`,m=(e,t,n,r,i=s,a=!1)=>{let o=e-n*.28,c=e+n*.28,l=r*.45;return`${a?`<path d="M${o} ${t} V${t-l-12} Q${e} ${t-l-12-n*.45} ${c} ${t-l-12} V${t-14}" stroke="${i}" />`:`<path d="M${o} ${t} V${t-l} Q${e} ${t-l-n*.45} ${c} ${t-l} V${t}" stroke="${i}" />`}<rect x="${e-n/2}" y="${t}" width="${n}" height="${r}" rx="6" stroke="${i}" /><circle cx="${e}" cy="${t+r*.42}" r="4" stroke="${i}" /><path d="M${e} ${t+r*.42+4} V${t+r*.75}" stroke="${i}" />`},h=(e,t,n,r=s)=>`<path d="M${e+n} ${t} A${n} ${n} 0 1 0 ${e} ${t+n}" stroke="${r}" /><path d="M${e-n*.5} ${t+n*.5} L${e} ${t+n} L${e-n*.5} ${t+n*1.5}" stroke="${r}" />`,g={"p09-l01":{alt:`A line of music where the same four notes repeat three times. A bracket under the first group is labelled one repeat, the period. Qubie sighs that it is the same tune again.`,caption:`Find how long the tune is before it repeats. That length is the period.`,svg:()=>{let e=[82,66,74,58],n=(t,n)=>e.map((e,r)=>{let i=t+16+r*25;return`<circle cx="${i}" cy="${e}" r="5.5" fill="${n}" stroke="${n}" /><path d="M${i+5.5} ${e} V${e-26}" stroke="${n}" />`}).join(``);return o(`
        <path d="M25 50 H350 M25 60 H350 M25 70 H350 M25 80 H350 M25 90 H350" stroke="${l}" stroke-width="1.4" />
        <path d="M133 50 V90 M241 50 V90 M350 50 V90 M25 50 V90" stroke="${l}" />
        ${n(27,r)}${n(135,s)}${n(243,s)}
        <path d="M30 112 V104 M30 108 H128 M128 112 V104" stroke="${r}" />
        ${f(28,134,`one repeat: the period`,{fill:r,anchor:`start`})}
        ${t(415,125,1.1,`sleepy`)}
        ${c(262,192,[`this tune again?`,`third time now`],386,150)}
      `)}},"p09-l02":{alt:`A row of drum beats where every fourth beat is loud. An arrow leads to a chart with one tall peak labelled every 4. Qubie plays a drum.`,caption:`Song in, notes out. A beat that repeats shows up as one tall peak.`,svg:()=>{let e=``;for(let t=0;t<9;t++){let n=30+t*22,r=t%4==0;e+=`<path d="M${n} 110 V${r?52:92}" stroke-width="${r?4:2.4}" />`}let n=``;for(let e=0;e<6;e++)e!==1&&(n+=`<path d="M${305+e*26} 110 V104" stroke="${l}" />`);return o(`
        ${e}<path d="M22 110 H214" stroke="${l}" />
        ${f(118,32,`loud beat every 4`)}
        ${f(118,134,`boom tss tss tss`,{fill:l,size:14})}
        ${i(228,85,266,85)}
        <path d="M285 40 V110 H455" />${n}
        <path d="M331 110 V50" stroke="${r}" stroke-width="5" />
        ${f(392,70,`one peak:`,{fill:r})}${f(392,90,`"every 4"`,{fill:r})}
        <ellipse cx="150" cy="186" rx="30" ry="8" /><path d="M120 186 V214 Q150 226 180 214 V186" />
        ${t(235,190,.9,`happy`)}
        <path d="M213 180 L172 172 M214 192 L160 178" /><circle cx="172" cy="172" r="2.5" fill="${s}" /><circle cx="160" cy="178" r="2.5" fill="${s}" />
        ${f(370,178,`song in,`)}${f(370,198,`notes out`)}
      `)}},"p09-l03":{alt:`A machine with a window showing a chart of notes, two of them tall. It hands Qubie a single ticket. Qubie asks if it only gets one.`,caption:`You get one note per go, but the loud ones come up most often.`,svg:()=>{let e=[14,60,10,18,56,12].map((e,t)=>`<path d="M${78+t*24} 122 V${122-e}" ${e>40?`stroke="${r}" stroke-width="5"`:``} />`).join(``);return o(`
        <rect x="40" y="28" width="190" height="180" rx="10" />
        <rect x="56" y="44" width="158" height="88" />${e}
        ${f(135,160,`all the notes`)}${f(135,182,`(no peeking)`,{fill:l})}
        <path d="M230 150 H240 M230 172 H240" />
        <path d="M236 161 H252" stroke="${r}" stroke-dasharray="3 5" />
        <rect x="256" y="146" width="60" height="30" rx="4" stroke="${r}" />
        ${f(286,166,`1 note`,{fill:r,size:14})}
        ${t(360,170,1,`wow`)}
        <path d="M316 162 L334 166" />
        ${c(375,62,[`I only get`,`ONE?`],362,118)}
      `)}},"p09-l04":{alt:`A tower of four blocks. The top block gets an H twist and three smaller twists, the next gets two, then one, and the bottom block gets only the H twist. Qubie notes there are fewer twists on each floor down.`,caption:`One big twist per block, then smaller ones. Fewer on each floor down.`,svg:()=>{let e=[13,9,6],n=[200,240,270],i=``;for(let t=0;t<4;t++){let o=50+t*45;i+=`<rect x="40" y="${o-20}" width="70" height="40" rx="4" />`+a(132,o-14,28,28,`H`,{stroke:r});for(let r=0;r<3-t;r++)i+=h(n[r],o-4,e[r])}return o(`
        ${i}
        <path d="M22 60 Q6 118 22 176" stroke="${l}" stroke-dasharray="4 6" /><path d="M15 166 L22 176 L30 168" stroke="${l}" />
        ${f(78,231,`then flip it`,{fill:l})}
        ${f(238,231,`half-size each time`,{fill:l})}
        ${t(405,160,1,`curious`)}
        ${c(385,62,[`fewer twists`,`each floor down`],400,110)}
      `)}},"p09-l05":{alt:`Qubie pushes a spinning top that hides a secret angle. Four helper cards count 1, 2, 4 and 8 pushes, and a small dial shows the angle decoded.`,caption:`Push the top, let the helpers count, and the secret angle falls out.`,svg:()=>o(`
      <path d="M20 202 H215" />
      ${t(58,166,.9,`curious`)}
      <path d="M84 160 L118 160 M110 153 L118 160 L110 167" />
      ${p(158,170,1,r,8)}
      <path d="M124 150 Q118 162 126 174 M194 148 Q201 160 194 174" stroke="${r}" />
      ${f(140,112,`secret angle?`,{fill:r})}
      ${f(355,34,`pushes per round`)}
      ${a(252,48,44,48,`1`,{size:20})}${a(308,48,44,48,`2`,{size:20})}${a(364,48,44,48,`4`,{size:20})}${a(420,48,44,48,`8`,{size:20})}
      ${f(357,124,`each helper adds`)}${f(357,144,`one more digit`)}
      <circle cx="292" cy="198" r="26" stroke="${r}" /><path d="M292 198 V172 M292 198 L312 184" stroke="${r}" /><path d="M292 180 Q303 180 307 188" stroke="${r}" stroke-width="1.8" />
      ${f(330,203,`angle decoded`,{anchor:`start`,fill:r})}
    `)},"p09-l06":{alt:`A clock face with 15 hours. Arrows hop from 1 to 2 to 4 to 8 and then back to 1. Qubie notes the pattern repeats after four hops.`,caption:`On a 15-hour clock, doubling goes 1, 2, 4, 8 and back to 1.`,svg:()=>{let e=(e,t)=>[160+t*Math.sin(2*Math.PI*e/15),128-t*Math.cos(2*Math.PI*e/15)].map(e=>+e.toFixed(1)),n=``;for(let t=0;t<15;t++){let[r,i]=e(t,82),[a,o]=e(t,75);n+=`<path d="M${r} ${i} L${a} ${o}" stroke="${l}" />`}let a=[1,2,4,8],s=a.map(t=>{let[n,i]=e(t,99);return f(n,i+6,String(t),{fill:r,size:17})}).join(``),u=a.map(t=>{let[n,i]=e(t,66);return`<circle cx="${n}" cy="${i}" r="4" fill="${r}" stroke="${r}" />`}).join(``),d=(t,n,a)=>{let[o,s]=e(t,66),[c,l]=e(n,66),u=c-o,d=l-s,f=Math.hypot(u,d);return i(+(o+u/f*8).toFixed(1),+(s+d/f*8).toFixed(1),+(c-u/f*8).toFixed(1),+(l-d/f*8).toFixed(1),{stroke:r,dash:a,head:8})};return o(`
        <circle cx="160" cy="128" r="82" />${n}
        ${f(160,35,`15`,{fill:l,size:14})}
        ${s}${u}${d(1,2)}${d(2,4)}${d(4,8)}${d(8,1,`4 6`)}
        ${t(385,165,1,`wow`)}
        ${c(380,62,[`1, 2, 4, 8...`,`and 1 again!`],388,115)}
        ${f(385,228,`repeats every 4`,{fill:r})}
      `)}},"p09-l07":{alt:`Stepping stones numbered 2, 4, 8 and 1. The 4 is marked halfway. Two arrows lead from it to a 3, one less, and a 5, one more. Qubie holds a recipe card and says 15 is 3 times 5.`,caption:`Walk the loop, take the halfway number, step one down and one up.`,svg:()=>{let e=(e,t,n)=>`<circle cx="${e}" cy="78" r="20" ${n?`stroke="${r}"`:``} />${f(e,84,t,{size:18,fill:n?r:s})}`;return o(`
        ${e(50,`2`)}${e(112,`4`,!0)}${e(174,`8`)}${e(236,`1`)}
        ${i(73,78,89,78,{head:6})}${i(135,78,151,78,{head:6})}${i(197,78,213,78,{head:6})}
        ${f(112,42,`halfway`,{fill:r})}${f(236,42,`back at 1`,{fill:l})}
        ${i(102,101,70,138,{stroke:r})}${i(122,101,154,138,{stroke:r})}
        ${a(40,144,44,38,`3`,{stroke:r,size:20})}${a(140,144,44,38,`5`,{stroke:r,size:20})}
        ${f(62,204,`one less`)}${f(162,204,`one more`)}
        <rect x="290" y="142" width="54" height="64" rx="3" /><path d="M299 172 H335 M299 183 H335 M299 194 H322" stroke-width="1.8" stroke="${l}" />
        ${f(317,161,`recipe`,{size:13})}
        ${t(395,165,1,`smug`)}<path d="M344 172 L369 170" />
        ${c(375,62,[`15 is 3 times 5.`,`No guessing.`],388,116)}
      `)}},"p09-l08":{alt:`A sandwich. The top and bottom slices of bread are ordinary computer steps: pick a number, and do the sums. The filling is the one quantum step: find the period. Qubie says it is the filling.`,caption:`Shor is a sandwich: ordinary bread, with one quantum filling.`,svg:()=>o(`
      <path d="M48 92 Q48 40 140 40 Q232 40 232 92 Z" />
      <path d="${e(42,108,196,7,7)}" stroke="${r}" stroke-width="3" /><path d="M50 121 H230" stroke="${r}" stroke-width="3" />
      <rect x="48" y="132" width="184" height="30" rx="10" />
      <path d="M238 66 H250 M240 111 H250 M238 147 H250" stroke="${l}" />
      ${f(258,71,`1. pick a number`,{anchor:`start`})}
      ${f(258,116,`2. find the period`,{anchor:`start`,fill:r})}
      ${f(258,152,`3. do the sums`,{anchor:`start`})}
      ${f(140,192,`ordinary bread,`,{fill:l})}${f(140,212,`quantum filling`,{fill:l})}
      ${t(415,200,.85,`smug`)}
      ${c(310,205,[`I'm the`,`filling`],386,198)}
    `)},"p09-l09":{alt:`A frantic stick figure waves a placard reading all locks are doomed. Qubie, calm with a clipboard, replies: some locks, not today, not all at once.`,caption:`Shor breaks some locks, on machines nobody has built yet. No doomsday.`,svg:()=>o(`
      <path d="M25 208 H455" />
      <rect x="38" y="20" width="166" height="56" rx="4" stroke="${u}" />
      ${f(121,43,`ALL LOCKS`,{fill:u,weight:700})}${f(121,64,`ARE DOOMED!`,{fill:u,weight:700})}
      <path d="M121 76 V150" stroke="${u}" />
      <circle cx="80" cy="112" r="14" /><circle cx="76" cy="109" r="1.8" fill="${s}" /><circle cx="85" cy="109" r="1.8" fill="${s}" /><ellipse cx="81" cy="117" rx="3" ry="4" />
      <path d="M80 126 V172 M80 172 L64 207 M80 172 L98 207 M80 138 L121 128 M80 144 L121 146" />
      <path d="M48 100 L40 96 M48 112 H38 M50 124 L42 129" stroke="${l}" />
      ${t(335,166,1.1,`smug`)}
      <rect x="384" y="150" width="34" height="46" rx="3" /><path d="M394 150 V144 H408 V150" /><path d="M391 164 H411 M391 174 H411 M391 184 H404" stroke-width="1.8" />
      <path d="M366 170 L384 172" />
      ${c(340,58,[`Some locks.`,`Not today.`,`Not all at once.`],345,112)}
    `)},"p09-l10":{alt:`A blurry dial reading about 2.38. Three cards show guesses 2 over 1, 5 over 2 and 7 over 3, labelled warm, warmer and hot. Qubie watches.`,caption:`A blurry reading, a short list of best guesses, each one warmer.`,svg:()=>o(`
      <path d="M32 150 A76 76 0 0 1 184 150 Z" />
      <path d="M108 82 V92 M54 96 L61 103 M162 96 L155 103 M40 132 L50 135 M176 132 L166 135" stroke="${l}" />
      <path d="M108 150 L136 88" stroke="${r}" stroke-width="3" />
      <path d="M108 150 L124 84 M108 150 L147 95" stroke="${l}" stroke-dasharray="3 6" />
      <circle cx="108" cy="150" r="4" fill="${r}" stroke="${r}" />
      ${f(108,52,`a blurry reading`)}
      ${f(108,178,`2.38 or so`,{fill:r})}
      ${f(290,42,`best guesses`)}
      ${a(222,152,52,36,`2/1`)}${a(292,108,52,36,`5/2`)}${a(362,64,52,36,`7/3`,{stroke:r})}
      ${i(262,146,286,128,{head:7})}${i(332,102,356,84,{head:7})}
      ${f(248,208,`warm`,{fill:l})}${f(318,164,`warmer`,{fill:l})}${f(388,120,`hot`,{fill:r})}
      ${t(410,190,.9,`curious`)}
    `)},"p09-l11":{alt:`Qubie launches a small paper aeroplane labelled tiny test, 15, and cheers that flight is possible. Behind it is the faint dashed outline of a jumbo jet labelled the real thing, not yet.`,caption:`Factoring 15 was a paper plane. It flew. A jumbo jet is another job.`,svg:()=>o(`
      <g stroke="${l}" stroke-dasharray="5 7">
        <ellipse cx="305" cy="72" rx="150" ry="23" />
        <path d="M425 59 L448 22 H462 L450 66" /><path d="M292 94 L264 128 H288 L338 95" />
        <path d="M185 68 H400" stroke-dasharray="2 9" />
      </g>
      ${f(368,156,`the real thing: not yet`,{fill:l})}
      <path d="M22 224 H458" />
      ${t(72,188,1,`happy`)}
      <path d="M104 172 Q140 150 168 152" stroke-dasharray="3 6" />
      <path d="M176 160 L228 136 L196 170 Z M228 136 L190 158 L196 170" stroke="${r}" />
      ${f(240,200,`tiny test: 15`,{fill:r})}
      ${c(72,80,[`flight is`,`possible!`],78,138)}
    `)},"p09-l12":{alt:`A playground slide. A secret number card sits at the top and a card showing 9 sits at the bottom. Sliding down is marked easy, climbing back up is marked hard. Qubie wonders how to get back up.`,caption:`Sliding from the secret to the 9 is easy. Climbing back is the puzzle.`,svg:()=>o(`
      <path d="M22 218 H458" />
      <path d="M58 72 V218 M86 72 V218 M58 100 H86 M58 128 H86 M58 156 H86 M58 184 H86" />
      <path d="M50 72 H122" /><path d="M122 72 Q205 80 242 160 Q262 204 330 210" stroke-width="3.2" />
      ${a(66,26,44,36,`?`,{stroke:r,size:20})}
      ${f(120,50,`secret number`,{anchor:`start`,fill:r})}
      ${i(208,78,268,150,{stroke:r})}${f(256,104,`easy`,{anchor:`start`,fill:r})}
      ${i(222,204,146,110,{stroke:u,dash:`4 6`})}${f(138,176,`hard`,{fill:u})}
      ${a(338,180,38,34,`9`,{size:20})}
      ${t(425,180,1,`unsure`)}
      ${n(395,60,[`how do I get`,`back up?`],422,128)}
    `)},"p09-l13":{alt:`The dashed outline of a huge castle labelled need: under a million. Only three bricks are laid. Qubie holds one more brick and says it is nearly a whole wall. A broken brick lies on the ground.`,caption:`About a thousand bricks in hand. The castle needs nearly a million.`,svg:()=>o(`
      <path d="M20 202 H460" />
      <path d="M200 202 V62 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 V102 H380 V62 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 V202" stroke="${l}" stroke-dasharray="5 7" />
      <path d="M305 202 V176 Q320 158 335 176 V202" stroke="${l}" stroke-dasharray="5 7" />
      ${f(320,128,`need: under`,{fill:l})}${f(320,148,`a million`,{fill:l})}
      <rect x="200" y="186" width="30" height="16" stroke="${r}" /><rect x="230" y="186" width="30" height="16" stroke="${r}" /><rect x="215" y="170" width="30" height="16" stroke="${r}" />
      ${t(88,164,1,`happy`)}
      <rect x="124" y="150" width="30" height="16" stroke="${r}" /><path d="M114 162 L124 160" />
      <path d="M158 202 V190 H172 L168 196 L174 202 M178 202 L176 194 L182 190 H190 V202" stroke="${u}" />
      ${f(92,227,`have: about 1,000`,{fill:r})}
      ${c(88,58,[`nearly a`,`whole wall!`],92,114)}
    `)},"p09-l14":{alt:`Qubie holds a key that fits old locks only. Of three padlocks, the old big lock is broken open, the small lock just needs to go bigger, and the new big lock holds.`,caption:`Shor's key opens the old big locks. The others stay shut.`,svg:()=>o(`
      ${t(62,160,1,`smug`)}
      <circle cx="104" cy="158" r="8" stroke="${r}" /><path d="M112 158 H136 M128 158 V166 M134 158 V164" stroke="${r}" /><path d="M88 160 L96 159" />
      ${c(84,60,[`this key fits`,`old locks only`],70,112,{size:13})}
      ${m(200,104,68,54,u,!0)}
      <path d="M176 104 L186 120 L180 132 L190 158" stroke="${u}" stroke-width="1.8" />
      ${m(308,124,40,34,s)}
      ${m(410,104,68,54,r)}
      ${d(456,70,.8)}
      ${f(200,186,`old big locks`,{size:14,fill:u})}${f(200,206,`broken`,{size:14,fill:u})}
      ${f(308,186,`small locks`,{size:14})}${f(308,206,`go bigger`,{size:14})}
      ${f(412,186,`new big locks`,{size:14,fill:r})}${f(412,206,`hold`,{size:14,fill:r})}
    `)},"p09-l15":{alt:`Qubie strains to lift a barbell with one set of weights labelled QFT and the other labelled Shor. A card says ten problems. Qubie says nothing new, just reps.`,caption:`The Phase 9 gym: nothing new, just reps.`,svg:()=>o(`
      <path d="M30 202 H450" />
      <path d="M92 84 H388" stroke-width="4" />
      <rect x="118" y="48" width="20" height="72" rx="4" stroke="${r}" /><rect x="98" y="60" width="14" height="48" rx="4" stroke="${r}" />
      <rect x="342" y="48" width="20" height="72" rx="4" stroke="${r}" /><rect x="368" y="60" width="14" height="48" rx="4" stroke="${r}" />
      ${f(118,36,`QFT`,{fill:r})}${f(362,36,`Shor`,{fill:r})}
      ${t(240,158,1.2,`unsure`)}
      <path d="M212 142 L196 88 M268 142 L284 88" />
      <path d="M200 124 Q196 130 200 134 M284 118 Q288 124 284 128" stroke="${l}" stroke-width="1.8" />
      ${a(38,150,112,36,`10 problems`)}
      ${c(385,160,[`nothing new,`,`just reps`],276,166)}
    `)}};export{g as default};