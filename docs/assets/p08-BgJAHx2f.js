import{_ as e,b as t,d as n,f as r,h as i,l as a,p as o,u as s,v as c,x as l,y as u}from"./index-veRyyxIm.js";var d=(e,t,n,r)=>{let i=r*Math.PI/180;return[+(e+n*Math.sin(i)).toFixed(1),+(t-n*Math.cos(i)).toFixed(1)]},f=(e,t,n,r,i)=>{let c=``;for(let i=0;i<=r;i++){let[a,o]=d(e,t,n-6,90*i/r),[s,l]=d(e,t,n+6,90*i/r);c+=`M${a} ${o} L${s} ${l} `}let[l,u]=d(e,t,n-16,i);return`<path d="M${e} ${t-n} A${n} ${n} 0 0 1 ${e+n} ${t}" stroke="${a}" /><path d="${c}" stroke-width="1.8" /><path d="M${e} ${t-n+14} V${t} H${e+n-14}" stroke="${a}" stroke-dasharray="3 6" />`+o(e,t,l,u,{stroke:s,width:3})+`<circle cx="${e}" cy="${t}" r="4" fill="${s}" stroke="none" />`},p=(e,t,n)=>{let r=``;for(let i=0;i<16;i++){let o=n.includes(i);r+=`<circle cx="${e+21+i%4*26}" cy="${t+30+Math.floor(i/4)*26}" r="9" stroke="${o?s:a}"${o?` stroke-width="3.2"`:``} />`}return`<path d="M${e-6} ${t} H${e+4} V${t+124} Q${e+4} ${t+132} ${e+12} ${t+132} H${e+108} Q${e+116} ${t+132} ${e+116} ${t+124} V${t} H${e+126}" />`+r},m={"p08-l01":{alt:`A toy box overflowing with jumbled toys, one of them a star. Qubie holds up a ball and asks: is it this one? Notes say one by one takes about 500 checks, Grover about 30.`,caption:`No labels, no order. Grover still needs checks, just far fewer.`,svg:()=>e(`
      ${l(150,34,`one by one: about 500 checks`,{fill:a})}
      ${l(150,58,`Grover: about 30`,{fill:s})}
      <path d="M40 142 H262 L250 222 H52 Z" /><path d="M32 142 H270" stroke-width="3.4" />
      ${l(151,190,`1,000 toys`)}
      <circle cx="76" cy="122" r="18" /><path d="M60 114 Q76 124 92 114" />
      <rect x="104" y="104" width="34" height="34" /><path d="M104 121 H138 M121 104 V138" stroke="${a}" />
      <path d="M150 140 L170 96 L190 140" /><path d="M158 122 H182" />
      <path d="M222 88 L229 108 L250 108 L233 121 L240 141 L222 129 L204 141 L211 121 L194 108 L215 108 Z" stroke="${s}" />
      <path d="M246 84 L254 74 M256 98 L268 94" stroke="${s}" stroke-width="1.8" />
      ${u(360,176,1.1,`curious`)}
      <circle cx="308" cy="142" r="13" /><path d="M297 136 Q308 144 319 136" />
      ${i(380,62,[`is it this one?`],366,118)}
    `)},"p08-l02":{alt:`Top row: five cards that look exactly alike. Bottom row: the same cards showing their hidden signs, four plus and one minus. Qubie complains that they all look the same.`,caption:`The oracle marks the right card with a hidden minus sign. You can't see it.`,svg:()=>{let t=(e,t)=>t.map((t,r)=>{let i=t===`minus`;return`<rect x="${24+r*56}" y="${e}" width="48" height="58" rx="6"${i?` stroke="${s}"`:``} />`+(t?l(48+r*56,e+34,t,{size:13,fill:i?s:n}):`<path d="M${40+r*56} ${e+22} H${56+r*56} M${40+r*56} ${e+36} H${56+r*56}" stroke="${a}" />`)}).join(``);return e(`
        ${l(160,32,`what you see`)}
        ${t(42,[``,``,``,``,``])}
        ${l(160,138,`the hidden signs`,{fill:s})}
        ${t(150,[`plus`,`plus`,`plus`,`minus`,`plus`])}
        ${u(396,172,1.15,`unsure`)}
        ${i(392,60,[`they all look`,`the same!`],396,114)}
      `)}},"p08-l03":{alt:`Left: three balls at the same height and one dropped to the ground, with a dashed line for the average. Right: after flipping around the average, the three balls sit a little lower and the dropped one, now Qubie, is far above the rest.`,caption:`Flip everyone around the average and the one that dropped ends up on top.`,svg:()=>e(`
      ${l(112,36,`one ball dropped`)}
      <circle cx="48" cy="130" r="11" /><circle cx="90" cy="130" r="11" /><circle cx="132" cy="130" r="11" />
      <circle cx="176" cy="198" r="11" stroke="${s}" stroke-width="3.2" />
      <path d="M176 136 V176 M170 168 L176 178 L182 168" stroke="${s}" stroke-dasharray="3 6" />
      <path d="M26 212 H204" />
      <path d="M26 150 H204 M282 150 H456" stroke="${a}" stroke-dasharray="6 7" />
      ${l(243,155,`average`,{fill:a,size:14})}
      ${o(216,104,270,104)}${l(243,92,`flip`)}
      ${l(368,36,`after the flip`)}
      <circle cx="302" cy="170" r="11" /><circle cx="344" cy="170" r="11" /><circle cx="386" cy="170" r="11" />
      <path d="M282 212 H456" />
      ${u(430,94,.7,`wow`)}
      <path d="M418 128 V143 M430 132 V146 M442 128 V143" stroke="${s}" stroke-dasharray="3 5" />
      ${l(380,100,`whee!`,{fill:s,size:14})}
    `)},"p08-l04":{alt:`A clock face with a hand that started at 12, marked start, and moves in equal small steps towards 3, marked the answer. Qubie says it is the same small turn again and again.`,caption:`Grover is one clock hand, ticking from the start towards the answer.`,svg:()=>{let t=[0,22,44].map(e=>{let[t,n]=d(160,136,60,e);return`<path d="M160 136 L${t} ${n}" stroke="${a}" stroke-dasharray="4 6" />`}).join(``),[n,r]=d(160,136,62,66),[c,f]=d(160,136,72,8),[p,m]=d(160,136,72,54);return e(`
        <circle cx="160" cy="136" r="86" />
        <path d="M160 50 v10 M246 136 h-10 M160 222 v-10 M74 136 h10" />
        ${l(160,36,`start`)}
        ${l(260,141,`the answer`,{fill:s,anchor:`start`})}
        ${t}
        ${o(160,136,n,r,{stroke:s,width:3.2})}
        <circle cx="160" cy="136" r="4" fill="${s}" stroke="none" />
        <path d="M${c} ${f} A72 72 0 0 1 ${p} ${m}" stroke="${s}" stroke-width="1.8" stroke-dasharray="2 6" />
        ${l(118,176,`tick, tick,`,{size:14,fill:a})}${l(118,194,`tick...`,{size:14,fill:a})}
        ${u(396,190,1,`happy`)}
        ${i(384,62,[`same small turn,`,`again and again`],392,138)}
      `)}},"p08-l05":{alt:`Two quarter dials running from start to win. The dial for 100 items has 8 big steps. The dial for a million items has a great many tiny steps. Qubie, dizzy, decides to pack a lunch.`,caption:`The longer the list, the smaller each step, the more spins you need.`,svg:()=>e(`
      ${f(40,172,96,8,34)}
      ${l(40,62,`start`,{size:14})}${l(160,177,`win`,{size:14,anchor:`start`})}
      ${l(96,204,`100 items`)}${l(96,226,`8 spins`,{fill:s})}
      ${f(214,172,96,45,6)}
      ${l(270,204,`a million items`)}${l(270,226,`785 spins`,{fill:s})}
      ${u(404,178,1,`dizzy`)}
      ${i(398,60,[`785 spins?`,`pack a lunch.`],402,126)}
    `)},"p08-l06":{alt:`Qubie on a swing hanging from a tree branch, at the top of the swing, where a label says jump now. A coral arrow shows that one push too many brings the swing back down to the start.`,caption:`More rounds are not always better. Jump at the top, or swing back down.`,svg:()=>e(`
      <path d="M34 236 Q42 150 36 84 M68 236 Q60 150 66 84" /><path d="M66 84 Q130 40 292 36" stroke-width="4" />
      <path d="M22 86 Q6 62 28 48 Q28 22 58 26 Q80 12 98 30 Q124 28 118 50" /><path d="M254 22 Q270 12 282 26 Q300 22 300 38" stroke="${a}" />
      <path d="M236 40 V180 M220 181 H252" stroke="${a}" stroke-dasharray="4 6" />
      ${l(236,206,`start`,{fill:a})}
      <path d="M254 180 A145 145 0 0 0 330 146" stroke="${a}" stroke-dasharray="2 7" />
      <path d="M236 40 L336 131" stroke="${s}" />
      ${u(350,102,.8,`wow`)}
      <path d="M332 132 H372" stroke="${s}" stroke-width="3.4" />
      ${l(420,80,`jump now!`,{fill:s})}
      <path d="M388 136 Q376 192 300 204" stroke="${r}" /><path d="M312 194 L300 204 L313 210" stroke="${r}" />
      ${l(380,232,`one push too many`,{fill:r})}
    `)},"p08-l07":{alt:`A poster claiming a quantum computer tries every answer at once, stamped MYTH. Next to it Qubie explains that it turns one arrow, tick by tick.`,caption:`Grover doesn't try everything at once. It turns one arrow, a tick at a time.`,svg:()=>e(`
      <rect x="28" y="26" width="204" height="200" rx="4" />
      <circle cx="130" cy="38" r="3" fill="${n}" stroke="none" />
      ${c(130,76,[`TRIES EVERY`,`ANSWER`,`AT ONCE!`],{size:19,weight:700,lead:27})}
      <g transform="rotate(-8 130 186)"><rect x="76" y="166" width="108" height="40" rx="5" stroke="${r}" stroke-width="3.2" />${l(130,194,`MYTH`,{size:22,fill:r,weight:700})}</g>
      ${u(352,176,1.15,`smug`)}
      <path d="M384 116 Q400 126 404 146 M394 140 L404 146 L409 135" stroke="${s}" stroke-width="1.8" />
      ${i(350,60,[`I turn one arrow.`,`tick by tick.`],344,116)}
    `)},"p08-l08":{alt:`Two jars of balls. In the first jar only one ball is highlighted and it takes about 8 rounds. In the second jar four balls are highlighted and it takes about 4 rounds. Qubie says any one will do.`,caption:`More right answers, fewer rounds. Four times as many halves the work.`,svg:()=>e(`
      ${l(95,40,`1 right ball`)}
      ${p(40,56,[9])}
      ${l(95,220,`about 8 rounds`,{fill:s})}
      ${l(385,40,`4 right balls`)}
      ${p(330,56,[1,6,8,15])}
      ${l(385,220,`about 4 rounds`,{fill:s})}
      ${u(240,172,.95,`happy`)}
      ${i(240,70,[`any one`,`will do`],242,122)}
    `)},"p08-l09":{alt:`Qubie stands at a closed barrier and asks whether it could go a bit faster. The barrier answers no. A sign says that for a jumbled box about 30 checks is the limit, proved.`,caption:`For a jumbled box the square root is the limit. Proved, not just unbeaten.`,svg:()=>e(`
      <path d="M20 222 H460" />
      ${u(84,184,1,`unsure`)}
      ${i(92,66,[`a bit faster?`],88,132)}
      <path d="M318 222 V120" stroke-width="4" /><circle cx="318" cy="158" r="6" />
      <path d="M318 150 H150 V166 H318" stroke="${r}" /><path d="M180 166 L196 150 M220 166 L236 150 M260 166 L276 150" stroke="${r}" />
      ${i(214,108,[`no.`],226,146,{stroke:r})}
      <rect x="296" y="34" width="162" height="84" rx="6" stroke="${s}" />
      ${c(377,58,[`jumbled box:`,`about 30 checks`,`is the limit`],{size:14,fill:s,lead:21})}
      <g transform="rotate(-10 400 160)">${l(400,165,`proved.`,{fill:s,size:17,weight:700})}</g>
      <path d="M360 222 h14 M392 222 h14 M424 222 h14" stroke="${a}" />
      ${l(400,204,`no entry`,{fill:a,size:14})}
    `)},"p08-l10":{alt:`A big padlock labelled 256-bit key, which against Grover feels like 128 and is still shut. Qubie, holding a small lock pick, admits that half as hard is still impossible.`,caption:`Grover makes a key act half as long. So use the long key.`,svg:()=>e(`
      ${u(84,176,1.1,`sad`)}
      ${i(108,56,[`half as hard is`,`still impossible`],92,118)}
      <path d="M126 186 L262 168 Q270 166 268 158" stroke-width="3" />
      ${l(206,200,`Grover's pick`,{size:14})}
      <path d="M330 104 V72 Q372 14 414 72 V104" stroke-width="4" />
      <rect x="296" y="104" width="152" height="118" rx="10" />
      ${l(372,138,`256-bit key`,{fill:s,size:17})}
      ${l(372,166,`feels like 128`,{size:14})}
      ${l(372,196,`still shut`,{fill:s})}
      <path d="M312 178 H432" stroke="${a}" stroke-dasharray="3 6" />
    `)},"p08-l11":{alt:`Qubie in a chef's hat next to a recipe card for Grover's algorithm: the oracle marks it, flip around the average, repeat, and stop on time.`,caption:`The whole recipe: mark, flip, repeat, and stop before it burns.`,svg:()=>e(`
      ${u(96,176,1.25,`happy`)}
      <path d="M60 150 Q58 132 70 128 H100 Q108 136 106 150 Z" /><path d="M70 128 Q48 112 66 98 Q72 78 92 90 Q112 82 112 104 Q124 116 102 128" />
      <rect x="196" y="24" width="262" height="204" rx="8" />
      ${l(327,58,`Grover's recipe`,{fill:s,size:18,weight:700})}
      <path d="M214 72 H440" stroke="${a}" />
      ${l(214,104,`1. the oracle marks it`,{anchor:`start`})}
      ${l(214,136,`2. flip around the average`,{anchor:`start`})}
      ${l(214,168,`3. repeat`,{anchor:`start`})}
      ${l(214,204,`4. stop on time!`,{anchor:`start`,fill:s})}
      ${t(400,196,.9)}
    `)}};export{m as default};