import{A as e,C as t,D as n,E as r,F as i,I as a,M as o,O as s,P as c,S as l,T as u,k as d,w as f}from"./index-Dv4BnLEz.js";var p=(e,t,n=1,r=f)=>`<g transform="translate(${e} ${t}) scale(${n})" stroke="${r}">
  <rect x="-18" y="-22" width="36" height="26" rx="4" /><path d="M0 -22 V-32" /><circle cx="0" cy="-35" r="3" />
  <circle cx="-7" cy="-10" r="2.4" fill="${r}" stroke="none" /><circle cx="7" cy="-10" r="2.4" fill="${r}" stroke="none" />
  <path d="M-6 -2 H6" /><rect x="-12" y="8" width="24" height="16" rx="3" /><path d="M-6 24 V30 M6 24 V30" />
</g>`,m=(e,t,n,r=6)=>{let i=``;for(let a=0;a<n;a++){let o=n-a;for(let n=0;n<o;n++)i+=`<circle cx="${(e-(o-1)*(r+.7)+n*(2*r+1.4)).toFixed(1)}" cy="${(t-r-a*(2*r-.8)).toFixed(1)}" r="${r}" />`}return i},h=(e,t,n,r,i=8,a=5)=>{let o=n-e,s=r-t,c=Math.hypot(o,s),l=-s/c,u=o/c,d=`M${e} ${t}`;for(let n=1;n<i;n++){let r=n/i,c=n%2?a:-a;d+=` L${(e+o*r+l*c).toFixed(1)} ${(t+s*r+u*c).toFixed(1)}`}return d+` L${n} ${r}`},g=(e,t,n=11,r=f,i=`flat`)=>`<circle cx="${e}" cy="${t}" r="${n}" stroke="${r}" />
  <circle cx="${e-n*.35}" cy="${t-n*.2}" r="1.6" fill="${r}" stroke="none" /><circle cx="${e+n*.35}" cy="${t-n*.2}" r="1.6" fill="${r}" stroke="none" />
  ${i===`flat`?`<path d="M${e-n*.3} ${t+n*.45} H${e+n*.3}" stroke="${r}" stroke-width="1.8" />`:``}`,_=(e,n,r,i=8,a=t)=>{let o=``;for(let t=0;t<i;t++){let a=t/i*Math.PI*2;o+=`M${(e+r*Math.cos(a)).toFixed(1)} ${(n+r*Math.sin(a)).toFixed(1)} L${(e+(r+6)*Math.cos(a)).toFixed(1)} ${(n+(r+6)*Math.sin(a)).toFixed(1)} `}return`<circle cx="${e}" cy="${n}" r="${r}" stroke="${a}" /><circle cx="${e}" cy="${n}" r="${(r*.3).toFixed(1)}" stroke="${a}" /><path d="${o}" stroke="${a}" stroke-width="4" />`},v={"p13-l01":{alt:`Qubie stands next to a hammer labelled Qiskit and says: just the hammer, thanks. A shelf of other tools labelled Q sharp, Cirq, CUDA-Q and Rust sits behind, marked special jobs only.`,caption:`Start with the hammer. Buy the drill when you build a skyscraper.`,svg:()=>e(`
      ${o(80,160,1.15,`happy`)}
      ${s(120,36,[`just the hammer, thanks`],92,100)}
      <g transform="rotate(14 150 200)" stroke="${t}"><path d="M150 200 V134" stroke-width="4" /><rect x="134" y="116" width="40" height="18" rx="3" /><path d="M134 119 q-12 0 -14 13" /></g>
      ${c(200,112,`Qiskit`,{fill:t,anchor:`start`})}
      <path d="M30 202 H215" />
      <g stroke="${l}">
        <path d="M250 165 H466" />
        <rect x="269" y="135" width="12" height="28" rx="3" /><path d="M275 135 V104" />
        <path d="M328 163 V126" stroke-width="4" /><path d="M319 106 V116 Q319 126 328 126 Q337 126 337 116 V106" stroke-width="4" />
        <rect x="362" y="118" width="34" height="18" rx="3" /><path d="M396 127 H414" /><path d="M368 136 V163 H381 V136" />
        <rect x="424" y="112" width="30" height="24" rx="3" /><path d="M439 136 V160" stroke-dasharray="3 5" />
      </g>
      ${c(275,186,`Q#`,{size:14,fill:l})}${c(328,186,`Cirq`,{size:14,fill:l})}
      ${c(384,186,`CUDA-Q`,{size:14,fill:l})}${c(441,186,`Rust`,{size:14,fill:l})}
      ${c(358,84,`special jobs only`,{fill:l})}
    `)},"p13-l02":{alt:`A drawing of two linked boxes is rewritten for a robot, which runs it a thousand times. The tally shows tall bars for 00 and 11 and a tiny bar for 01. The robot admits it slipped.`,caption:`Your drawing becomes robot moves, run a thousand times and tallied.`,svg:()=>e(`
      <rect x="16" y="70" width="86" height="92" rx="3" />
      <rect x="28" y="84" width="22" height="22" /><rect x="66" y="126" width="22" height="22" />
      ${r(46,110,68,124,{head:7})}
      ${c(59,186,`your picture`)}
      ${r(112,116,160,116,{stroke:t})}
      ${c(136,104,`rewrite`,{size:13,fill:t})}
      ${p(200,128,1.5)}
      ${s(215,36,[`oops, I slipped`],212,76,{stroke:u})}
      ${r(240,128,280,128)}
      <path d="M290 176 H408" />
      <rect x="298" y="86" width="26" height="90" /><rect x="336" y="92" width="26" height="84" />
      <rect x="374" y="166" width="24" height="10" stroke="${u}" />
      ${c(311,196,`00`)}${c(349,196,`11`)}${c(386,196,`01`,{fill:u})}
      ${c(350,70,`1000 runs`)}
      ${o(438,148,.85,`unsure`)}
    `)},"p13-l03":{alt:`Two boxes. The Sampler box drops out a pile of coins stamped 00 and 11 for you to count. The Estimator box drops out one ticket with a single number. Qubie wonders which one it wants.`,caption:`Sampler hands you the coins. Estimator hands you the average.`,svg:()=>{let a=(e,t,n)=>`<circle cx="${e}" cy="${t}" r="14" />${c(e,t+5,n,{size:13})}`;return e(`
        ${n(40,30,110,50,`Sampler`)}
        ${r(95,84,95,108,{head:7})}
        ${a(58,150,`00`)}${a(95,132,`11`)}${a(132,150,`11`)}${a(76,180,`11`)}${a(114,180,`00`)}
        ${c(95,222,`you count`)}
        ${n(330,30,110,50,`Estimator`,{stroke:t})}
        ${r(385,84,385,108,{head:7,stroke:t})}
        <rect x="345" y="118" width="80" height="50" rx="4" stroke="${t}" />${c(385,151,`0.42`,{size:22,fill:t})}
        ${c(385,196,`one number,`,{fill:t})}${c(385,216,`counted for you`,{fill:t})}
        ${o(240,178,1,`curious`)}
        ${i(240,72,[`coins, or`,`one number?`],252,130)}
      `)}},"p13-l04":{alt:`Qiskit lines its blocks up by number: 0, 1, 2. Cirq places its blocks on a grid, like the chip. One writes the answer as 11, the other as 3. Qubie says: same answer.`,caption:`Two brands of block, same build. Even the answer is the same, relabelled.`,svg:()=>{let r=``;for(let e=0;e<=3;e++)r+=`<path d="M${335+e*32} 64 V160 M335 ${64+e*32} H431" stroke="${l}" />`;let i=(e,t,n)=>`<rect x="${e-12}" y="${t-12}" width="24" height="24" rx="3" stroke="${n}" /><circle cx="${e}" cy="${t}" r="5" stroke="${n}" />`;return e(`
        ${c(92,38,`Qiskit: by number`)}
        ${n(30,90,40,40,`0`)}${n(72,90,40,40,`1`)}${n(114,90,40,40,`2`)}
        <path d="M40 90 V84 H60 V90 M82 90 V84 H102 V90 M124 90 V84 H144 V90" />
        ${c(92,176,`answer:`)}${c(92,204,`11`,{size:24,fill:t})}
        ${c(383,38,`Cirq: by grid square`)}
        ${r}${i(351,80,t)}${i(383,80,t)}${i(383,112,t)}
        ${c(383,190,`answer:`)}${c(383,218,`3`,{size:24,fill:t})}
        ${o(240,180,1,`happy`)}
        ${s(240,92,[`same`,`answer!`],248,132)}
      `)}},"p13-l05":{alt:`A toy car with three knobs on its roof. Above each knob a curved arrow shows which way to turn it. Qubie reads out the advice: this one, left a bit.`,caption:`Don't twist knobs at random. Ask which way to turn each one.`,svg:()=>{let n=(e,n)=>`<circle cx="${e}" cy="118" r="13" /><path d="M${e} 118 L${e+(n?-6:7)} 109" />
        <path d="M${e-16} 96 Q${e} 78 ${e+16} 96" stroke="${t}" /><path d="${n?`M${e-16} 85 V96 H${e-5}`:`M${e+16} 85 V96 H${e+5}`}" stroke="${t}" />`;return e(`
        ${o(66,158,1.05,`smug`)}
        ${s(108,36,[`this one: left a bit`],78,106)}
        <path d="M170 190 V152 Q170 133 190 131 H390 Q410 133 410 152 V190 Z" />
        <rect x="196" y="146" width="50" height="24" rx="4" /><rect x="334" y="146" width="50" height="24" rx="4" />
        <circle cx="215" cy="196" r="17" /><circle cx="215" cy="196" r="5" /><circle cx="365" cy="196" r="17" /><circle cx="365" cy="196" r="5" />
        ${n(230,!0)}${n(290,!1)}${n(350,!0)}
        ${c(320,62,`which way to turn`,{fill:t})}
        <path d="M20 214 H460" />
        ${c(290,236,`two test drives per knob`)}
      `)}},"p13-l06":{alt:`An open recipe book labelled Q sharp spots a mistake before cooking starts and says: stop, that's salt. Next to it a freestyle cooking pot is smoking. Qubie stands between them looking unsure.`,caption:`The strict recipe spots the salt before cooking. Freestyle tastes it after.`,svg:()=>e(`
      ${c(120,40,`Q#: the strict recipe`,{fill:t})}
      <path d="M120 70 Q80 58 36 70 V160 Q80 148 120 160 Z" /><path d="M120 70 Q160 58 204 70 V160 Q160 148 120 160" />
      <path d="M50 90 H92 M50 108 H92 M50 126 H92" stroke-width="1.8" />${a(104,90,.6)}${a(104,108,.6)}${a(104,126,.6)}
      <path d="M134 90 H176 M134 126 H176" stroke-width="1.8" />${a(188,90,.6)}
      <path d="M134 108 H176" stroke="${u}" />${d(188,108,.6)}
      ${s(120,206,[`stop: that's salt`],160,152,{stroke:t})}
      ${o(262,150,1,`unsure`)}
      ${c(385,40,`freestyle cooking`)}
      <path d="M335 132 V180 Q335 196 351 196 H419 Q435 196 435 180 V132 Z" /><path d="M335 146 H322 M435 146 H448" />
      <path d="M360 120 q-8 -12 0 -22 q8 -10 0 -22 M385 120 q-8 -12 0 -22 q8 -10 0 -22 M410 120 q-8 -12 0 -22 q8 -10 0 -22" stroke="${u}" />
      ${c(385,226,`found out too late`,{fill:u})}
    `)},"p13-l07":{alt:`Qubie stands at the top of a staircase and says: build a tower. The order goes down five steps labelled program, compiler, pulses, signals and chip. At the bottom stands a slightly crooked tower.`,caption:`One order, five translations. A small slip at each step adds up.`,svg:()=>{let n=[`program`,`compiler`,`pulses`,`signals`,`chip`],r=`M28 92`,i=``,a=``;return n.forEach((e,t)=>{r+=` H${108+t*80}${t<4?` V${122+t*30}`:``}`,i+=c(68+t*80,113+t*30,e,{size:14}),t<4&&(a+=`<path d="M${114+t*80} ${100+t*30} l5 5 l-5 5 l5 5" stroke="${u}" stroke-width="2" />`)}),e(`
        <path d="${r} H452" />
        ${i}${a}
        ${o(62,63,.8,`happy`)}
        ${s(190,40,[`build a tower!`],98,56)}
        <g stroke="${t}"><rect x="378" y="190" width="24" height="20" /><rect x="383" y="170" width="24" height="20" /><rect x="376" y="150" width="24" height="20" /></g>
        ${c(368,96,`small slips add up`,{fill:u})}
      `)}},"p13-l08":{alt:`A floor plan of three rooms in a row. The couch is in the first room and the TV in the third, so the couch has to be carried through the middle room. Qubie sighs: no hallway, of course.`,caption:`No hallway? Carry it through the room between. Every detour is a risk.`,svg:()=>e(`
      <rect x="20" y="84" width="300" height="112" />
      <path d="M120 84 V122 M120 160 V196 M220 84 V122 M220 160 V196" />
      <rect x="40" y="128" width="56" height="26" rx="6" /><path d="M40 128 V118 Q40 112 46 112 H90 Q96 112 96 118 V128" />
      ${c(68,182,`couch`,{size:14})}
      <rect x="248" y="104" width="50" height="30" rx="3" /><path d="M273 134 V144 M260 144 H286" />
      ${c(273,182,`TV`,{size:14})}
      ${r(104,141,240,141,{stroke:t,dash:`6 7`})}
      ${c(170,112,`detour`,{size:14,fill:t})}
      ${c(170,62,`each extra move is a SWAP`,{fill:t})}
      ${c(170,226,`the chip, as a house`,{fill:l})}
      ${o(405,168,1.1,`unsure`)}
      ${s(398,58,[`no hallway.`,`of course.`],404,112)}
    `)},"p13-l09":{alt:`Qubie writes its program once. It goes into a box labelled in-between language, and from there arrows fan out to three robots that each speak differently: beep, boop and bzzt.`,caption:`Write it once. The in-between language talks to every robot.`,svg:()=>e(`
      ${o(58,150,1,`smug`)}
      ${s(84,50,[`written once`],64,100)}
      ${r(96,140,146,140)}
      <rect x="154" y="106" width="124" height="68" rx="8" stroke="${t}" />
      ${c(216,136,`in-between`,{fill:t})}${c(216,156,`language`,{fill:t})}
      ${r(284,126,346,62,{stroke:t})}${r(286,140,346,140,{stroke:t})}${r(284,154,346,212,{stroke:t})}
      ${p(378,62,.9)}${p(378,140,.9)}${p(378,214,.9)}
      ${c(408,58,`beep`,{fill:l,anchor:`start`})}${c(408,136,`boop`,{fill:l,anchor:`start`})}${c(408,210,`bzzt`,{fill:l,anchor:`start`})}
      ${c(200,206,`translators`,{size:14,fill:l})}${c(200,224,`do the rest`,{size:14,fill:l})}
    `)},"p13-l10":{alt:`On the left, one sleepy Qubie counts a big pile of marbles alone. On the right, a crowd of small helpers has already finished counting the same pile.`,caption:`One counter is a CPU. Ten thousand counters is a graphics card.`,svg:()=>{let n=``;for(let e=0;e<4;e++)for(let r=0;r<4;r++)n+=g(382+r*23,126+e*23,9,t,`none`);return e(`
        ${o(52,168,1,`sleepy`)}
        ${s(108,46,[`...four hundred`,`and two...`],62,120)}
        ${m(150,204,7)}
        ${c(120,232,`one counter`)}
        <path d="M228 30 V226" stroke="${l}" stroke-dasharray="4 8" />
        ${m(300,204,7)}
        ${n}
        ${c(318,98,`done already`,{fill:t})}${a(385,92,.8)}
        ${c(350,232,`ten thousand counters`,{fill:t})}
      `)}},"p13-l11":{alt:`A neat brick house labelled Python stands above ground. Hidden in the basement, big metal gears labelled Rust and C++ do the heavy work. Qubie stands outside saying: so easy up here.`,caption:`You type Python upstairs. The metal in the basement does the heavy work.`,svg:()=>e(`
      <path d="M14 150 H466" />
      <rect x="160" y="74" width="170" height="76" /><path d="M148 76 L245 26 L342 76" />
      <path d="M160 93 H330 M160 112 H330 M160 131 H330 M200 74 V93 M260 74 V93 M300 74 V93 M180 93 V112 M290 93 V112 M200 112 V131 M300 112 V131 M180 131 V150 M290 131 V150" stroke-width="1.6" stroke="${l}" />
      <rect x="228" y="112" width="30" height="38" />
      <rect x="160" y="150" width="170" height="82" stroke="${t}" stroke-dasharray="6 6" />
      ${_(204,192,19,8)}${_(252,196,13,7)}${_(294,188,15,8)}
      ${c(82,96,`Python`,{size:17})}${c(82,118,`you type this`,{size:14,fill:l})}
      ${c(80,186,`Rust and C++`,{fill:t})}${c(80,208,`do the heavy work`,{size:14,fill:t})}
      ${o(405,114,1,`happy`)}
      ${s(388,40,[`so easy`,`up here!`],392,80,{size:13})}
    `)},"p13-l12":{alt:`Qubie stands on the side of a valley it cannot fully see, asking: is this lower? Footsteps lead down to a flag at the bottom marked lowest energy. The far side is hidden in fog.`,caption:`Guess a spot, measure the height, step downhill, repeat.`,svg:()=>{let n=e=>208-150*((e-250)/232)**2,r=``;for(let e=18;e<=462;e+=12)r+=`${e===18?`M`:` L`}${e} ${n(e).toFixed(1)}`;let i=``;for(let e of[138,164,190,216])i+=`<circle cx="${e}" cy="${(n(e)-9).toFixed(1)}" r="3" fill="${t}" stroke="none" />`;let a=(e,t)=>`<path d="M${e-26} ${t} q-12 -2 -6 -12 q4 -12 18 -6 q10 -12 22 0 q14 -4 14 8 q8 8 -6 10 Z" stroke="${l}" />`;return e(`
        <path d="${r}" />
        ${i}
        <path d="M250 206 V170" stroke="${t}" /><path d="M250 170 L268 177 L250 184 Z" stroke="${t}" fill="${t}" />
        ${c(250,232,`lowest energy`,{fill:t})}
        ${o(96,110,.8,`curious`)}
        ${s(158,38,[`is this lower?`],108,70)}
        ${a(330,150)}${a(385,118)}${a(352,96)}
        ${c(368,138,`?`,{size:20,fill:l})}
        ${c(352,50,`can't see the whole hill`,{fill:l})}
      `)}},"p13-l13":{alt:`Six children are split into two teams by a dashed line. Zigzag squabble lines join four pairs. Three squabbling pairs are on opposite teams, one pair is stuck together. Qubie says: good split, not perfect.`,caption:`Split the squabblers onto opposite teams. Good is the goal, not perfect.`,svg:()=>{let n=[[150,84],[112,148],[172,198]],r=[[300,78],[336,146],[286,200]],i=[...n,...r].map(([e,t])=>g(e,t,12)).join(``),a=(e,t)=>{let n=t[0]-e[0],r=t[1]-e[1],i=Math.hypot(n,r),a=n/i,o=r/i;return h(+(e[0]+a*16).toFixed(1),+(e[1]+o*16).toFixed(1),+(t[0]-a*16).toFixed(1),+(t[1]-o*16).toFixed(1),Math.max(4,Math.round(i/16)),4)};return e(`
        <path d="M228 44 Q240 100 226 140 T230 218" stroke="${t}" stroke-dasharray="7 7" />
        <path d="${a(n[0],r[0])}" stroke="${u}" stroke-width="2" /><path d="${a(n[1],r[1])}" stroke="${u}" stroke-width="2" />
        <path d="${a(n[2],r[2])}" stroke="${u}" stroke-width="2" /><path d="${a(n[0],n[1])}" stroke="${u}" stroke-width="2" />
        ${i}
        ${c(140,40,`team A`)}${c(306,40,`team B`)}
        ${c(74,108,`oops`,{size:14,fill:u})}
        ${c(230,238,`3 of 4 squabbles separated`,{fill:t})}
        ${o(416,164,1,`smug`)}
        ${s(404,66,[`good split.`,`not perfect.`],414,114)}
      `)}},"p13-l14":{alt:`Qubie rides a little toy car labelled simulator, free, saying vroom, pretend. Next to it a real race car carries a tag saying paid by the second, with a queue of people waiting for a turn.`,caption:`Learn to steer in the free toy car. Rent the race car when it matters.`,svg:()=>e(`
      ${o(100,112,.9,`happy`)}
      <rect x="52" y="146" width="96" height="24" rx="8" stroke="${t}" /><circle cx="72" cy="180" r="10" stroke="${t}" /><circle cx="128" cy="180" r="10" stroke="${t}" />
      ${s(118,36,[`vroom (pretend)`],108,70)}
      <path d="M20 191 H466" />
      ${c(100,216,`simulator: free`,{fill:t})}
      <path d="M262 174 L284 154 H346 L362 136 H398 L410 154 H446 L458 174 Z" /><path d="M440 154 V138 M430 138 H456" />
      <circle cx="302" cy="176" r="14" /><circle cx="302" cy="176" r="4" /><circle cx="424" cy="176" r="14" /><circle cx="424" cy="176" r="4" />
      <rect x="276" y="76" width="166" height="30" rx="5" stroke="${u}" />${c(359,96,`paid by the second`,{fill:u})}
      <path d="M359 106 L378 136" stroke="${u}" stroke-dasharray="3 5" />
      ${g(290,220,10,l)}${g(318,220,10,l)}${g(346,220,10,l)}
      ${c(374,225,`the queue`,{fill:l,anchor:`start`})}
    `)},"p13-l15":{alt:`Qubie stands next to a small dumbbell at the start of a path with three signposts: write, translate, run. It says: no new ideas, phew.`,caption:`Ten exercises, no new ideas. Time to try the tools yourself.`,svg:()=>{let i=(e,t,r)=>`<path d="M${e} ${t+30} V196" />${n(e-46,t,92,30,r)}`;return e(`
        ${o(62,160,1,`happy`)}
        ${s(92,50,[`no new ideas.`,`phew.`],70,110)}
        <path d="M106 186 H142" stroke-width="3.5" /><rect x="98" y="174" width="8" height="24" rx="2" /><rect x="142" y="174" width="8" height="24" rx="2" />
        ${i(215,104,`write`)}${i(315,84,`translate`)}${i(415,64,`run`)}
        ${r(168,198,456,198,{stroke:t,dash:`3 8`})}
        ${c(300,228,`the journey of your program`,{fill:t})}
      `)}}};export{v as default};