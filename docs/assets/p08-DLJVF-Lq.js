import{A as e,C as t,E as n,M as r,N as i,O as a,P as o,S as s,T as c,j as l,w as u}from"./index-Dv4BnLEz.js";var d=(e,t,n,r)=>{let i=r*Math.PI/180;return[+(e+n*Math.sin(i)).toFixed(1),+(t-n*Math.cos(i)).toFixed(1)]},f=(e,r,i,a,o)=>{let c=``;for(let t=0;t<=a;t++){let[n,o]=d(e,r,i-6,90*t/a),[s,l]=d(e,r,i+6,90*t/a);c+=`M${n} ${o} L${s} ${l} `}let[l,u]=d(e,r,i-16,o);return`<path d="M${e} ${r-i} A${i} ${i} 0 0 1 ${e+i} ${r}" stroke="${s}" /><path d="${c}" stroke-width="1.8" /><path d="M${e} ${r-i+14} V${r} H${e+i-14}" stroke="${s}" stroke-dasharray="3 6" />`+n(e,r,l,u,{stroke:t,width:3})+`<circle cx="${e}" cy="${r}" r="4" fill="${t}" stroke="none" />`},p=(e,n,r)=>{let i=``;for(let a=0;a<16;a++){let o=r.includes(a);i+=`<circle cx="${e+21+a%4*26}" cy="${n+30+Math.floor(a/4)*26}" r="9" stroke="${o?t:s}"${o?` stroke-width="3.2"`:``} />`}return`<path d="M${e-6} ${n} H${e+4} V${n+124} Q${e+4} ${n+132} ${e+12} ${n+132} H${e+108} Q${e+116} ${n+132} ${e+116} ${n+124} V${n} H${e+126}" />`+i},m={"p08-l01":{alt:`A toy box overflowing with jumbled toys, one of them a star. Qubie holds up a ball and asks: is it this one? Notes say one by one takes about 500 checks, Grover about 30.`,caption:`No labels, no order. Grover still needs checks, just far fewer.`,svg:()=>e(`
      ${o(150,34,`one by one: about 500 checks`,{fill:s})}
      ${o(150,58,`Grover: about 30`,{fill:t})}
      <path d="M40 142 H262 L250 222 H52 Z" /><path d="M32 142 H270" stroke-width="3.4" />
      ${o(151,190,`1,000 toys`)}
      <circle cx="76" cy="122" r="18" /><path d="M60 114 Q76 124 92 114" />
      <rect x="104" y="104" width="34" height="34" /><path d="M104 121 H138 M121 104 V138" stroke="${s}" />
      <path d="M150 140 L170 96 L190 140" /><path d="M158 122 H182" />
      <path d="M222 88 L229 108 L250 108 L233 121 L240 141 L222 129 L204 141 L211 121 L194 108 L215 108 Z" stroke="${t}" />
      <path d="M246 84 L254 74 M256 98 L268 94" stroke="${t}" stroke-width="1.8" />
      ${r(360,176,1.1,`curious`)}
      <circle cx="308" cy="142" r="13" /><path d="M297 136 Q308 144 319 136" />
      ${a(380,62,[`is it this one?`],366,118)}
    `)},"p08-l02":{alt:`Top row: five cards that look exactly alike. Bottom row: the same cards showing their hidden signs, four plus and one minus. Qubie complains that they all look the same.`,caption:`The oracle marks the right card with a hidden minus sign. You can't see it.`,svg:()=>{let n=(e,n)=>n.map((n,r)=>{let i=n===`minus`;return`<rect x="${24+r*56}" y="${e}" width="48" height="58" rx="6"${i?` stroke="${t}"`:``} />`+(n?o(48+r*56,e+34,n,{size:13,fill:i?t:u}):`<path d="M${40+r*56} ${e+22} H${56+r*56} M${40+r*56} ${e+36} H${56+r*56}" stroke="${s}" />`)}).join(``);return e(`
        ${o(160,32,`what you see`)}
        ${n(42,[``,``,``,``,``])}
        ${o(160,138,`the hidden signs`,{fill:t})}
        ${n(150,[`plus`,`plus`,`plus`,`minus`,`plus`])}
        ${r(396,172,1.15,`unsure`)}
        ${a(392,60,[`they all look`,`the same!`],396,114)}
      `)}},"p08-l03":{alt:`Left: three balls at the same height and one dropped to the ground, with a dashed line for the average. Right: after flipping around the average, the three balls sit a little lower and the dropped one, now Qubie, is far above the rest.`,caption:`Flip everyone around the average and the one that dropped ends up on top.`,svg:()=>e(`
      ${o(112,36,`one ball dropped`)}
      <circle cx="48" cy="130" r="11" /><circle cx="90" cy="130" r="11" /><circle cx="132" cy="130" r="11" />
      <circle cx="176" cy="198" r="11" stroke="${t}" stroke-width="3.2" />
      <path d="M176 136 V176 M170 168 L176 178 L182 168" stroke="${t}" stroke-dasharray="3 6" />
      <path d="M26 212 H204" />
      <path d="M26 150 H204 M282 150 H456" stroke="${s}" stroke-dasharray="6 7" />
      ${o(243,155,`average`,{fill:s,size:14})}
      ${n(216,104,270,104)}${o(243,92,`flip`)}
      ${o(368,36,`after the flip`)}
      <circle cx="302" cy="170" r="11" /><circle cx="344" cy="170" r="11" /><circle cx="386" cy="170" r="11" />
      <path d="M282 212 H456" />
      ${r(430,94,.7,`wow`)}
      <path d="M418 128 V143 M430 132 V146 M442 128 V143" stroke="${t}" stroke-dasharray="3 5" />
      ${o(380,100,`whee!`,{fill:t,size:14})}
    `)},"p08-l04":{alt:`A clock face with a hand that started at 12, marked start, and moves in equal small steps towards 3, marked the answer. Qubie says it is the same small turn again and again.`,caption:`Grover is one clock hand, ticking from the start towards the answer.`,svg:()=>{let i=[0,22,44].map(e=>{let[t,n]=d(160,136,60,e);return`<path d="M160 136 L${t} ${n}" stroke="${s}" stroke-dasharray="4 6" />`}).join(``),[c,l]=d(160,136,62,66),[u,f]=d(160,136,72,8),[p,m]=d(160,136,72,54);return e(`
        <circle cx="160" cy="136" r="86" />
        <path d="M160 50 v10 M246 136 h-10 M160 222 v-10 M74 136 h10" />
        ${o(160,36,`start`)}
        ${o(260,141,`the answer`,{fill:t,anchor:`start`})}
        ${i}
        ${n(160,136,c,l,{stroke:t,width:3.2})}
        <circle cx="160" cy="136" r="4" fill="${t}" stroke="none" />
        <path d="M${u} ${f} A72 72 0 0 1 ${p} ${m}" stroke="${t}" stroke-width="1.8" stroke-dasharray="2 6" />
        ${o(118,176,`tick, tick,`,{size:14,fill:s})}${o(118,194,`tick...`,{size:14,fill:s})}
        ${r(396,190,1,`happy`)}
        ${a(384,62,[`same small turn,`,`again and again`],392,138)}
      `)}},"p08-l05":{alt:`Two quarter dials running from start to win. The dial for 100 items has 8 big steps. The dial for a million items has a great many tiny steps. Qubie, dizzy, decides to pack a lunch.`,caption:`The longer the list, the smaller each step, the more spins you need.`,svg:()=>e(`
      ${f(40,172,96,8,34)}
      ${o(40,62,`start`,{size:14})}${o(160,177,`win`,{size:14,anchor:`start`})}
      ${o(96,204,`100 items`)}${o(96,226,`8 spins`,{fill:t})}
      ${f(214,172,96,45,6)}
      ${o(270,204,`a million items`)}${o(270,226,`785 spins`,{fill:t})}
      ${r(404,178,1,`dizzy`)}
      ${a(398,60,[`785 spins?`,`pack a lunch.`],402,126)}
    `)},"p08-l06":{alt:`Qubie on a swing hanging from a tree branch, at the top of the swing, where a label says jump now. A coral arrow shows that one push too many brings the swing back down to the start.`,caption:`More rounds are not always better. Jump at the top, or swing back down.`,svg:()=>e(`
      <path d="M34 236 Q42 150 36 84 M68 236 Q60 150 66 84" /><path d="M66 84 Q130 40 292 36" stroke-width="4" />
      <path d="M22 86 Q6 62 28 48 Q28 22 58 26 Q80 12 98 30 Q124 28 118 50" /><path d="M254 22 Q270 12 282 26 Q300 22 300 38" stroke="${s}" />
      <path d="M236 40 V180 M220 181 H252" stroke="${s}" stroke-dasharray="4 6" />
      ${o(236,206,`start`,{fill:s})}
      <path d="M254 180 A145 145 0 0 0 330 146" stroke="${s}" stroke-dasharray="2 7" />
      <path d="M236 40 L336 131" stroke="${t}" />
      ${r(350,102,.8,`wow`)}
      <path d="M332 132 H372" stroke="${t}" stroke-width="3.4" />
      ${o(420,80,`jump now!`,{fill:t})}
      <path d="M388 136 Q376 192 300 204" stroke="${c}" /><path d="M312 194 L300 204 L313 210" stroke="${c}" />
      ${o(380,232,`one push too many`,{fill:c})}
    `)},"p08-l07":{alt:`A poster claiming a quantum computer tries every answer at once, stamped MYTH. Next to it Qubie explains that it turns one arrow, tick by tick.`,caption:`Grover doesn't try everything at once. It turns one arrow, a tick at a time.`,svg:()=>e(`
      <rect x="28" y="26" width="204" height="200" rx="4" />
      <circle cx="130" cy="38" r="3" fill="${u}" stroke="none" />
      ${l(130,76,[`TRIES EVERY`,`ANSWER`,`AT ONCE!`],{size:19,weight:700,lead:27})}
      <g transform="rotate(-8 130 186)"><rect x="76" y="166" width="108" height="40" rx="5" stroke="${c}" stroke-width="3.2" />${o(130,194,`MYTH`,{size:22,fill:c,weight:700})}</g>
      ${r(352,176,1.15,`smug`)}
      <path d="M384 116 Q400 126 404 146 M394 140 L404 146 L409 135" stroke="${t}" stroke-width="1.8" />
      ${a(350,60,[`I turn one arrow.`,`tick by tick.`],344,116)}
    `)},"p08-l08":{alt:`Two jars of balls. In the first jar only one ball is highlighted and it takes about 8 rounds. In the second jar four balls are highlighted and it takes about 4 rounds. Qubie says any one will do.`,caption:`More right answers, fewer rounds. Four times as many halves the work.`,svg:()=>e(`
      ${o(95,40,`1 right ball`)}
      ${p(40,56,[9])}
      ${o(95,220,`about 8 rounds`,{fill:t})}
      ${o(385,40,`4 right balls`)}
      ${p(330,56,[1,6,8,15])}
      ${o(385,220,`about 4 rounds`,{fill:t})}
      ${r(240,172,.95,`happy`)}
      ${a(240,70,[`any one`,`will do`],242,122)}
    `)},"p08-l09":{alt:`Qubie stands at a closed barrier and asks whether it could go a bit faster. The barrier answers no. A sign says that for a jumbled box about 30 checks is the limit, proved.`,caption:`For a jumbled box the square root is the limit. Proved, not just unbeaten.`,svg:()=>e(`
      <path d="M20 222 H460" />
      ${r(84,184,1,`unsure`)}
      ${a(92,66,[`a bit faster?`],88,132)}
      <path d="M318 222 V120" stroke-width="4" /><circle cx="318" cy="158" r="6" />
      <path d="M318 150 H150 V166 H318" stroke="${c}" /><path d="M180 166 L196 150 M220 166 L236 150 M260 166 L276 150" stroke="${c}" />
      ${a(214,108,[`no.`],226,146,{stroke:c})}
      <rect x="296" y="34" width="162" height="84" rx="6" stroke="${t}" />
      ${l(377,58,[`jumbled box:`,`about 30 checks`,`is the limit`],{size:14,fill:t,lead:21})}
      <g transform="rotate(-10 400 160)">${o(400,165,`proved.`,{fill:t,size:17,weight:700})}</g>
      <path d="M360 222 h14 M392 222 h14 M424 222 h14" stroke="${s}" />
      ${o(400,204,`no entry`,{fill:s,size:14})}
    `)},"p08-l10":{alt:`A big padlock labelled 256-bit key, which against Grover feels like 128 and is still shut. Qubie, holding a small lock pick, admits that half as hard is still impossible.`,caption:`Grover makes a key act half as long. So use the long key.`,svg:()=>e(`
      ${r(84,176,1.1,`sad`)}
      ${a(108,56,[`half as hard is`,`still impossible`],92,118)}
      <path d="M126 186 L262 168 Q270 166 268 158" stroke-width="3" />
      ${o(206,200,`Grover's pick`,{size:14})}
      <path d="M330 104 V72 Q372 14 414 72 V104" stroke-width="4" />
      <rect x="296" y="104" width="152" height="118" rx="10" />
      ${o(372,138,`256-bit key`,{fill:t,size:17})}
      ${o(372,166,`feels like 128`,{size:14})}
      ${o(372,196,`still shut`,{fill:t})}
      <path d="M312 178 H432" stroke="${s}" stroke-dasharray="3 6" />
    `)},"p08-l11":{alt:`Qubie in a chef's hat next to a recipe card for Grover's algorithm: the oracle marks it, flip around the average, repeat, and stop on time.`,caption:`The whole recipe: mark, flip, repeat, and stop before it burns.`,svg:()=>e(`
      ${r(96,176,1.25,`happy`)}
      <path d="M60 150 Q58 132 70 128 H100 Q108 136 106 150 Z" /><path d="M70 128 Q48 112 66 98 Q72 78 92 90 Q112 82 112 104 Q124 116 102 128" />
      <rect x="196" y="24" width="262" height="204" rx="8" />
      ${o(327,58,`Grover's recipe`,{fill:t,size:18,weight:700})}
      <path d="M214 72 H440" stroke="${s}" />
      ${o(214,104,`1. the oracle marks it`,{anchor:`start`})}
      ${o(214,136,`2. flip around the average`,{anchor:`start`})}
      ${o(214,168,`3. repeat`,{anchor:`start`})}
      ${o(214,204,`4. stop on time!`,{anchor:`start`,fill:t})}
      ${i(400,196,.9)}
    `)}};export{m as default};