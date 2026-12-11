import{_ as e,c as t,d as n,f as r,h as i,l as a,m as o,p as s,s as c,u as l,y as u}from"./index-JS4C6H0v.js";var d=(e,t,n,r=a)=>`<circle cx="${e}" cy="${t}" r="${n}" stroke="${r}" /><ellipse cx="${e}" cy="${t}" rx="${n}" ry="${(n*.27).toFixed(1)}" stroke="${c}" stroke-dasharray="5 6" />`,f=(e,t,n=a,r=4)=>`<circle cx="${e}" cy="${t}" r="${r}" fill="${n}" stroke="none" />`,p=(e,n,r,i)=>{let a=i*Math.PI/180,o=(e+r*Math.sin(a)).toFixed(1),s=(n-r*Math.cos(a)).toFixed(1);return`<circle cx="${e}" cy="${n}" r="${r}" /><path d="M${e} ${n} L${e} ${n-r} A${r} ${r} 0 0 1 ${o} ${s} Z" stroke="${t}" stroke-width="3.4" />`},m=(e,n,r,i)=>{let a=i*Math.PI/180;return`<circle cx="${e}" cy="${n}" r="${r}" /><path d="M${e} ${n} L${(e+(r-5)*Math.sin(a)).toFixed(1)} ${(n-(r-5)*Math.cos(a)).toFixed(1)}" stroke="${t}" stroke-width="3.4" />`},h=(e,t,n=a)=>`<path d="M${e} ${t} V${t-34}" stroke="${n}" /><path d="M${e} ${t-34} L${e+18} ${t-27} L${e} ${t-20} Z" stroke="${n}" />`,g={"p04-l01":{alt:`An arrow inside a dashed circle is turned to a new direction and keeps its length. A longer arrow poking out of the circle is crossed out. Qubie says turning is fine, stretching is not.`,caption:`A gate turns the arrow. It never stretches it, and it can turn it back.`,svg:()=>i(`
      ${u(130,34,`turn it, turn it back`)}
      <circle cx="130" cy="132" r="80" stroke="${c}" stroke-dasharray="4 7" />
      ${n(130,132,207,111,{stroke:c,width:3})}
      ${n(130,132,116,54,{stroke:t,width:3.5,head:11})}
      <path d="M176 114 A48 48 0 0 0 127 84" /><path d="M138 80 L127 84 L134 94" /><path d="M167 108 L176 114 L180 103" />
      ${n(130,132,236,206,{stroke:l,width:3})}
      ${o(254,198,.8)}
      ${u(300,234,`no stretching`,{fill:l})}
      ${e(392,160,1,`smug`)}
      ${s(386,52,[`Turn me? Fine.`,`Stretch me? No.`],400,112)}
    `)},"p04-l02":{alt:`Qubie stands upright as a plain 0, passes through a box marked X, and comes out standing on its head as a plain 1, saying nobody looked.`,caption:`X turns 0 into 1 and 1 into 0, without ever peeking.`,svg:()=>i(`
      ${e(80,138,1,`happy`)}
      ${u(80,208,`a plain 0`)}
      ${n(128,138,176,138)}
      ${r(184,110,56,56,`X`,{stroke:t,size:24})}
      ${n(248,138,296,138)}
      <g transform="rotate(180 345 138)">${e(345,138,1,`wow`)}</g>
      ${u(345,216,`a plain 1`)}
      ${s(392,48,[`Flipped. And`,`nobody looked.`],366,96)}
    `)},"p04-l03":{alt:`Qubie holds a plus sign and looks into a mirror marked Z. The reflection looks the same but holds a minus sign.`,caption:`Z flips a sign. The odds look the same, yet the state is different.`,svg:()=>i(`
      ${r(46,92,36,32,`+`,{size:20})}<path d="M64 124 V160 M64 152 L110 148" />
      ${e(136,142,1,`curious`)}
      ${u(120,212,`same 50/50 odds,`)}${u(120,232,`opposite sign`)}
      <rect x="246" y="52" width="150" height="176" rx="70" />
      ${r(301,16,40,32,`Z`,{stroke:t,size:20})}
      ${e(306,142,1,`smug`)}
      ${r(350,92,34,32,`−`,{stroke:l,size:20})}<path d="M367 124 V160 M367 152 L332 148" stroke="${l}" />
      <path d="M418 80 L436 62 M424 104 L446 82" stroke="${c}" />
    `)},"p04-l04":{alt:`A globe with three lines through its centre, labelled x, y and z. The x and z lines are marked as taken and the y line is highlighted. Qubie says: the one that is left.`,caption:`X turns around x, Z around z. Y gets the direction that's left.`,svg:()=>i(`
      ${d(160,128,76)}
      <path d="M160 28 V228" stroke="${c}" /><path d="M222 84 L92 176" stroke="${c}" />
      <path d="M56 128 H270" stroke="${t}" stroke-width="3" />
      <path d="M262 106 A9 22 0 1 1 256 149" stroke="${t}" /><path d="M266 142 L256 149 L255 137" stroke="${t}" />
      ${u(174,34,`z: taken`,{anchor:`start`,fill:c})}
      ${u(20,204,`x: taken`,{anchor:`start`,fill:c})}
      ${u(290,134,`y`,{fill:t,size:20})}
      ${e(400,172,1,`happy`)}
      ${s(394,62,[`The one`,`that's left.`],408,124)}
    `)},"p04-l05":{alt:`A plain 0 goes through an H box and becomes a fifty-fifty mix, then through a second H box and comes out as 0 again. Below, a coin is crossed out: a coin cannot un-flip.`,caption:`One H makes a 50/50 mix. A second H undoes it. Try that with a coin.`,svg:()=>i(`
      ${u(30,78,`0`,{size:20})}
      <path d="M46 72 H84 M130 72 H170 M282 72 H318 M364 72 H392" />
      ${r(84,50,46,44,`H`,{size:20})}
      <ellipse cx="226" cy="72" rx="56" ry="26" stroke="${t}" stroke-dasharray="5 6" />${u(226,78,`50/50 mix`,{fill:t})}
      ${r(318,50,46,44,`H`,{size:20})}
      ${u(430,78,`0 again`,{fill:t,size:17})}
      ${e(96,180,.95,`smug`)}
      <circle cx="238" cy="178" r="26" />${u(238,185,`?`,{size:20})}
      ${o(238,178,2.6)}
      ${u(372,174,`a coin can't`)}${u(372,194,`un-flip`)}
    `)},"p04-l06":{alt:`Three pies with a highlighted slice: Z is a half, S is a quarter, T is an eighth. Qubie says two T make an S and two S make a Z.`,caption:`Z is a half turn, S a quarter, T an eighth. Same pie, smaller slices.`,svg:()=>i(`
      ${u(58,52,`Z`,{size:20})}${u(164,52,`S`,{size:20})}${u(270,52,`T`,{size:20})}
      ${p(58,106,38,180)}${p(164,106,38,90)}${p(270,106,38,45)}
      ${u(58,172,`half turn`)}${u(164,172,`quarter turn`)}${u(272,172,`eighth turn`)}
      ${e(398,180,1,`happy`)}
      ${s(392,76,[`Two T make an S.`,`Two S make a Z.`],406,132)}
    `)},"p04-l07":{alt:`A dial with tick marks from zero to half turn, turned up a little. Beside it a globe where the point has slid a little way from the North Pole. Qubie asks for a touch more 1.`,caption:`A rotation gate has a dial. Turn it a little, the qubit moves a little.`,svg:()=>{let r=[-135,-90,-45,0,45,90,135].map(e=>{let t=e*Math.PI/180,n=Math.sin(t),r=Math.cos(t);return`M${(105+62*n).toFixed(1)} ${(128-62*r).toFixed(1)} L${(105+72*n).toFixed(1)} ${(128-72*r).toFixed(1)}`}).join(` `);return i(`
        <path d="${r}" />
        <circle cx="105" cy="128" r="52" />${n(105,128,62,112,{stroke:t,width:3.5})}
        ${u(40,214,`zero`)}${u(176,214,`half turn`)}
        ${n(194,128,228,128,{stroke:c})}
        ${d(296,132,58)}
        ${f(296,74,c)}${f(296,190,c)}
        ${u(280,62,`0`,{size:17})}${u(296,220,`1`,{size:17})}
        <path d="M304 64 A68 68 0 0 1 336 77" stroke="${t}" /><path d="M326 68 L336 77 L323 79" stroke="${t}" />
        ${f(329,84,t,5.5)}
        ${e(420,172,.85,`curious`)}
        ${s(412,70,[`A touch`,`more 1.`],426,130)}
      `)}},"p04-l08":{alt:`A classroom globe on a stand with a spin arrow over it. Next to it an open toolbox with gates X, H and T sticking out. Qubie says every gate is a turn.`,caption:`Every gate is a turn of the globe. Pick a line, pick how far.`,svg:()=>i(`
      ${d(140,106,68)}
      <path d="M112 26 Q140 12 168 26" stroke="${t}" /><path d="M158 16 L168 26 L155 29" stroke="${t}" />
      <path d="M140 174 V216 M96 216 H184" /><path d="M82 142 Q140 214 198 142" />
      ${r(272,128,32,32,`X`,{stroke:t})}${r(314,118,32,32,`H`,{stroke:t})}${r(356,128,32,32,`T`,{stroke:t})}
      <path d="M260 166 H400 V220 H260 Z" /><path d="M306 166 V158 M354 166 V158" stroke="${c}" />
      ${u(330,199,`turns`)}
      ${e(436,190,.8,`happy`)}
      ${s(396,58,[`Every gate`,`is a turn.`],440,150)}
    `)},"p04-l09":{alt:`From one starting point, turning then walking ends at one flag, while walking then turning ends at a different flag. Qubie holds a map and looks dizzy.`,caption:`Same gates, different order, different place. Order matters.`,svg:()=>i(`
      <circle cx="170" cy="196" r="6" fill="${a}" />${u(196,222,`start`)}
      <path d="M160 196 H52" stroke="${t}" stroke-width="3" />${h(46,196,t)}
      ${u(104,228,`turn, then walk`,{fill:t})}
      <path d="M170 186 V82" stroke-dasharray="6 7" />${h(170,76)}
      ${u(188,132,`walk, then turn`,{anchor:`start`})}
      ${e(398,172,1,`dizzy`)}
      <path d="M338 160 L352 154 L366 160 L366 190 L352 184 L338 190 Z" /><path d="M352 154 V184 M366 176 L374 178" />
      ${s(388,58,[`Same steps.`,`Different place.`],404,124)}
    `)},"p04-l10":{alt:`Two routes to the same flag. The long way goes through three gate boxes, H, Z and H. The shortcut goes through a single box, X. Qubie waits at the flag.`,caption:`H, then Z, then H does exactly what one X does. Take the shortcut.`,svg:()=>i(`
      <circle cx="38" cy="140" r="6" fill="${a}" />
      ${u(220,28,`the long way`,{fill:c})}
      <path d="M42 130 Q60 62 116 60 M158 60 H200 M242 60 H284 M326 60 Q374 62 388 128" stroke-dasharray="6 7" />
      ${r(116,40,42,40,`H`,{size:18})}${r(200,40,42,40,`Z`,{size:18})}${r(284,40,42,40,`H`,{size:18})}
      <path d="M46 148 Q110 186 198 186 M242 186 Q330 186 386 150" stroke="${t}" stroke-width="3" />
      ${r(198,166,44,40,`X`,{stroke:t,size:18})}
      ${u(220,232,`the shortcut`,{fill:t})}
      ${h(392,146,t)}
      ${e(436,178,.8,`smug`)}
    `)},"p04-l11":{alt:`A control panel with three knobs labelled z, y and z, wired to a small globe. Qubie says: just three.`,caption:`Three dials, turned z, then y, then z, can build any single-qubit gate.`,svg:()=>i(`
      ${u(160,46,`any gate you like`)}
      <rect x="34" y="66" width="252" height="130" rx="10" />
      ${m(92,118,28,-50)}${m(160,118,28,30)}${m(228,118,28,110)}
      ${u(92,180,`z`,{size:18})}${u(160,180,`y`,{size:18})}${u(228,180,`z`,{size:18})}
      ${n(290,132,318,132,{stroke:c})}
      ${d(356,132,32)}${n(356,132,374,112,{stroke:t,head:7})}
      ${e(432,190,.8,`happy`)}
      ${s(408,58,[`Just three.`],436,150)}
    `)},"p04-l12":{alt:`Qubie juggles four gate boxes marked X, H, Z and T, beside a signpost that says practice set.`,caption:`No new gates today. Just juggling the ones you know.`,svg:()=>i(`
      ${r(30,136,106,34,`practice set`,{size:14})}<path d="M83 170 V224" />
      <g transform="rotate(-14 165 97)">${r(148,80,34,34,`X`,{stroke:t})}</g>
      <g transform="rotate(8 212 43)">${r(195,26,34,34,`H`,{stroke:t})}</g>
      <g transform="rotate(-8 288 43)">${r(271,26,34,34,`Z`,{stroke:t})}</g>
      <g transform="rotate(14 335 97)">${r(318,80,34,34,`T`,{stroke:t})}</g>
      <path d="M176 68 Q184 52 192 50 M236 32 H262 M308 50 Q318 54 324 68" stroke="${c}" stroke-dasharray="3 6" />
      ${e(250,176,1.1,`happy`)}
      <path d="M222 168 L190 132 M278 168 L312 132" />
      ${u(408,186,`drop one,`)}${u(408,206,`pick it up`)}
    `)}};export{g as default};