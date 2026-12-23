window.HR=(function(){/* ===== Герої серії «Чому не…?» (23.12) — єдиний стиль: світло згори ліворуч, темний контур у тон, великі живі очі, лапи тримають речі ===== */
let DF={};const hx=s=>String(s).replace(/[^0-9a-z]/gi,'');
const H=f=>{const o=DF;DF={};const s=f(),d=Object.values(DF).join('');DF=o;return `<g><defs>${d}</defs>${s}</g>`};
const R2=(a,b,c)=>{const id='r'+hx(a+b+(c||''));DF[id]=`<radialGradient id="${id}" cx=".36" cy=".24" r=".9"><stop offset="0" stop-color="${a}"/><stop offset="${c?.55:1}" stop-color="${b}"/>${c?`<stop offset="1" stop-color="${c}"/>`:''}</radialGradient>`;return `url(#${id})`};
const L2=(a,b,h=0,c)=>{const id='l'+h+hx(a+b+(c||''));DF[id]=`<linearGradient id="${id}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;return `url(#${id})`};
const GL=(c,o=.8)=>{const id='g'+hx(c)+Math.round(o*100);DF[id]=`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;return `url(#${id})`};
const pa=(d,f,s,w=5)=>`<path d="${d}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:''}/>`;
const li=(d,s,w=5,o=1)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${o}"/>`;
const el=(x,y,rx,ry,f,s,w=5,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}"`:''}${r?` transform="rotate(${r} ${x} ${y})"`:''}/>`;
const mir=s=>s+`<g transform="scale(-1,1)">${s}</g>`;
const at=(x,y,s,r=0,k=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${k})">${s}</g>`;
// око: ir [світла, темна], pu — частка зіниці, lx/ly — погляд, lid 0…1 — верхня повіка, low — усмішка знизу, tilt — нахил повіки (+ злий, − сумний; ліве око, праве дзеркалити самому)
function eye(x,y,r,o={}){const {ir=['#ffc24a','#a8580c'],pu=.5,lx=0,ly=0,lid=0,low=0,sk='#8e979f',lc='#1b1430',tilt=0,ry=1.08}=o,c='c'+hx(r+'x'+ry);DF[c]=`<clipPath id="${c}"><ellipse style="visibility:visible" rx="${r}" ry="${r*ry}"/></clipPath>`;const h=r*ry;
 return `<g transform="translate(${x},${y})"><g clip-path="url(#${c})"><ellipse rx="${r}" ry="${h}" fill="#fff"/><circle cx="${lx}" cy="${ly}" r="${r*.74}" fill="${R2(ir[0],ir[1])}" stroke="${ir[1]}" stroke-width="${r*.07}"/><circle class="pu" cx="${lx}" cy="${ly}" r="${r*.74*pu}" fill="#120d20"/><ellipse cx="${lx}" cy="${ly+r*.42}" rx="${r*.36}" ry="${r*.16}" fill="#fff" opacity=".28"/><ellipse cy="${-h}" rx="${r*1.1}" ry="${r*.42}" fill="#1b1430" opacity=".2"/><circle cx="${lx+r*.26}" cy="${ly-r*.32}" r="${r*.2}" fill="#fff"/><circle cx="${lx-r*.26}" cy="${ly+r*.24}" r="${r*.09}" fill="#fff" opacity=".9"/>
 ${lid?`<g transform="rotate(${tilt})"><rect x="${-r*2}" y="${-r*3}" width="${r*4}" height="${r*3-h+2*h*lid}" fill="${sk}"/><path d="M${-r*2},${-h+2*h*lid}H${r*2}" stroke="${lc}" stroke-width="${r*.16}"/></g>`:''}${low?`<ellipse cy="${h*2.05-h*low*1.1}" rx="${r*1.7}" ry="${h}" fill="${sk}"/>`:''}</g><ellipse rx="${r}" ry="${h}" fill="none" stroke="${lc}" stroke-width="${r*.13}"/></g>`}
const shut=(x,y,r,up,c='#1b1430',w=6)=>li(`M${x-r},${y}Q${x},${y+(up?-1:1)*r*.95} ${x+r},${y}`,c,w);
const zz=(x,y,s=1,c='#cfc4ff')=>`<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"><path d="M0,0h22l-22,24h22"/><path d="M34,-34h16l-16,18h16" stroke-width="6.5"/><path d="M60,-58h11l-11,12h11" stroke-width="5"/></g>`;
const bolt=(x,y,s,f='#ffe14d',st='#b8560a')=>`<path transform="translate(${x},${y}) scale(${s})" d="M8,-40L-22,6H-3L-10,40L24,-10H4Z" fill="${f}" stroke="${st}" stroke-width="5" stroke-linejoin="round"/>`;
const paw=(x,y,r,f,s)=>el(x,y,r,r*.9,f,s,4.5)+li(`M${x-r*.35},${y+r*.15}v${r*.45}M${x+r*.2},${y+r*.2}v${r*.45}`,s,3.5);
/* ---------- шприц: скло, рідина, поршень, етикетка; dir −1 — голка ліворуч, 1 — праворуч. Рухомі: .liq, .rod (window.syrSet) ---------- */
function syr(o){return H(()=>{const {dir=-1,name='',c=['#ffb04a','#e2431f'],lab='#fff',tc='#17203a',ic='',fs=33}=o,D='#17203a',f=dir>0?' scale(-1,1)':'';
 return `<g class="syr"><g transform="${f}"><g class="rod"><rect x="150" y="-13" width="118" height="26" fill="${L2('#f3f8fb','#a9bcc9')}" stroke="${D}" stroke-width="5"/><path d="M178,-13v26M206,-13v26M234,-13v26" stroke="#8ba0b0" stroke-width="4"/><rect x="258" y="-46" width="24" height="92" rx="12" fill="${L2(c[0],c[1])}" stroke="${D}" stroke-width="6"/></g>
 <path d="M-318,-1.5L-196,-6V6L-318,3Z" fill="${L2('#ffffff','#7f95a6')}" stroke="${D}" stroke-width="3" stroke-linejoin="round"/><path d="M-200,-15H-176L-158,-26V26L-176,15H-200Z" fill="${L2(c[0],c[1])}" stroke="${D}" stroke-width="5" stroke-linejoin="round"/>
 <rect x="-160" y="-54" width="322" height="108" rx="24" fill="#eefaff" opacity=".28"/><rect x="-160" y="-54" width="322" height="108" rx="24" fill="${L2('#ffffff','#cfe9f5')}" opacity=".5"/>
 <rect class="liq" x="-151" y="-45" width="262" height="90" rx="16" fill="${L2(c[0],c[1])}"/><g opacity=".75" fill="#fff"><circle cx="-120" cy="33" r="6"/><circle cx="-98" cy="-32" r="4"/><circle cx="66" cy="35" r="5"/><circle cx="84" cy="-33" r="4"/></g>
 <g class="stp"><rect x="106" y="-46" width="34" height="92" rx="9" fill="${L2('#4b5568','#1b2335')}"/><path d="M117,-46v92M129,-46v92" stroke="#0f1626" stroke-width="4"/></g>
 <path d="M-120,54v-13M-88,54v-20M-56,54v-13M-24,54v-20M8,54v-13M40,54v-20M72,54v-13" stroke="${D}" stroke-width="4" opacity=".75"/>
 <rect x="-160" y="-54" width="322" height="108" rx="24" fill="none" stroke="${D}" stroke-width="7"/><rect x="156" y="-76" width="20" height="152" rx="10" fill="${L2('#ffffff','#9fb6c4')}" stroke="${D}" stroke-width="6"/>
 <path d="M-138,-39H128" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"/></g>
 <g transform="translate(${dir>0?6:-6},1)"><rect x="-134" y="-26" width="268" height="52" rx="12" fill="${lab}" stroke="${D}" stroke-width="4"/>${ic?`<g transform="translate(-112,0)">${ic}</g>`:''}<text x="${ic?14:0}" y="${fs*.36}" text-anchor="middle" style="font:700 ${fs}px Unbounded" fill="${tc}">${name}</text></g></g>`})}
window.syrSet=(e,k)=>{if(!e)return;const l=e.querySelector('.liq'),w=262-232*k;l.setAttribute('width',w);const m=`translate(${-232*k},0)`;e.querySelector('.stp').setAttribute('transform',m);e.querySelector('.rod').setAttribute('transform',`translate(${-88*k},0)`)};
const moon='<path d="M7,-15A16,16 0 1 0 13,11A13,13 0 0 1 7,-15Z" fill="#7a5cf0"/>',zap='<path d="M4,-19L-11,4H-1L-5,19L12,-5H2Z" fill="#ee4a1c"/>';
const plus='<path d="M-6,-17h12v11h11v12h-11v11h-12v-11h-11v-12h11Z" fill="#0c9a72"/>',NLX={name:'налоксон',c:['#8df5cf','#0fa67c'],ic:plus,tc:'#0a5a44',fs:31};
const DMD={name:'димедрол',c:['#c3b2ff','#6a48e0'],ic:moon,tc:'#3b2798',fs:31},ADR={name:'адреналін',c:['#ffc14a','#ee3d1c'],ic:zap,tc:'#b32a0c',fs:31};
const stand=(y=0)=>`<g transform="translate(0,${y})">`+pa('M-170,360H190V900H-170Z',L2('#e9f1f4','#8ba6b2'),'#2a1a50',6)+pa('M-140,392H160V520H-140Z',L2('#ffffff','#c5d6de'),'#2a1a50',5)+pa('M-36,440h92v22h-92Z','#ffcf5a','#7a4a08',5)+pa('M-196,328H216V364H-196Z',L2('#ffffff','#bccfd8'),'#2a1a50',6)+'</g>';
/* ---------- Пані КРОК: екзаменаторка на стосі буклетів ---------- */
const books=()=>[[ '#e25b4a','#a9302a',-134,184,268],['#f0b33c','#b8770f',-120,232,250],['#3aa79f','#1d6c6d',-138,280,276]].map(([a,b,x,y,w],i)=>`<rect x="${x}" y="${y}" width="${w}" height="50" rx="9" fill="${L2(a,b)}" stroke="#2a1a50" stroke-width="6"/><rect x="${x+w-34}" y="${y+8}" width="28" height="34" fill="#fff7e3"/><text x="${x+w/2-14}" y="${y+35}" text-anchor="middle" style="font:700 26px Unbounded" fill="#fff">${['КРОК 1','2019','2026'][i]}</text>`).join('');
function owl2(m,s,b){return H(()=>{const st='#2a1a50',a=m=='a',ir=['#ffe07a','#e08a0c'];
 const e=(x,sg)=>eye(x,-46,a?40:37,{ir,pu:a?.26:.5,lx:a?0:9,ly:a?0:5,lid:a?0:.4,tilt:sg*(a?0:9),sk:'#8a68c8',lc:st});
 return (b?stand():'')+books()+pa('M-96,-96L-128,-168L-44,-128Z',R2('#8a68c8','#4c3388'),st,6)+pa('M96,-96L128,-168L44,-128Z',R2('#8a68c8','#4c3388'),st,6)
 +pa('M0,-136C98,-136 146,-52 146,48C146,142 84,192 0,192C-84,192 -146,142 -146,48C-146,-52 -98,-136 0,-136Z',R2('#b394ea','#7a56bd','#432c7c'),st,7)
 +pa('M0,-8C58,-8 92,40 92,92C92,150 52,184 0,184C-52,184 -92,150 -92,92C-92,40 -58,-8 0,-8Z',R2('#fbf4ff','#cdb8ee'))+li('M-52,70q17,19 34,0q17,19 34,0q17,19 34,0M-68,108q17,19 34,0q17,19 34,0q17,19 34,0q17,19 34,0M-50,146q17,19 34,0q17,19 34,0q17,19 34,0','#a98fd6',6)
 +el(-50,-44,63,60,R2('#f1e6ff','#c3a9ec'))+el(50,-44,63,60,R2('#f1e6ff','#c3a9ec'))+e(-48,1)+e(48,-1)
 +mir(`<circle cx="-48" cy="-46" r="48" fill="none" stroke="#7a4a08" stroke-width="12"/><circle cx="-48" cy="-46" r="48" fill="none" stroke="#ffcf5a" stroke-width="7"/>`)+li('M-4,-54q4,-7 8,0','#ffcf5a',7)+li('M-78,-72q10,-14 26,-17M18,-72q10,-14 26,-17','#fff',6,.75)
 +(a?pa('M-17,-20Q0,-34 17,-20L10,4H-10Z',R2('#ffd070','#e88414'),st,5)+pa('M-11,8H11L0,30Z','#c0392b',st,5):pa('M-17,-20Q0,-34 17,-20L0,22Z',R2('#ffd070','#e88414'),st,5))
 +(a?li('M-86,-112Q-56,-130 -24,-112M86,-112Q56,-130 24,-112',st,11):li('M-92,-104Q-56,-108 -16,-84M92,-104Q56,-108 16,-84',st,12))
 +pa('M-34,34L0,46L34,34V66L0,54L-34,66Z',R2('#ff7d8a','#b81f45'),st,5)+el(0,50,9,10,'#8f1233',st,4)
 +`<g transform="translate(0,${a?-26:-4}) rotate(${a?-9:3})">${pa('M-74,-128Q0,-164 74,-128V-96Q0,-130 -74,-96Z',L2('#3c3566','#1c1838'),st,6)+pa('M0,-226L142,-172L0,-122L-142,-172Z',L2('#4d447f','#211c42'),st,6)+li('M0,-174Q70,-172 108,-158V-104','#ffcf5a',6)+pa('M97,-108h22l5,40h-32Z',L2('#ffe08a','#e39a12'),'#7a4a08',4)+el(0,-175,11,7,'#ffcf5a','#7a4a08',4)}</g>`
 +pa('M-128,-6C-168,36 -166,108 -116,146C-96,120 -92,60 -128,-6Z',R2('#9a78d6','#4c3388'),st,6)
 +pa(s?'M126,-4C178,40 186,120 150,186C120,196 84,186 74,160C100,120 104,50 126,-4Z':'M128,-6C168,36 166,108 116,146C96,120 92,60 128,-6Z',R2('#a586e0','#553a96'),st,6)+(s?at(140,106,syr({dir:1,...s}),7,.86)+[88,116,144].map((x,i)=>el(x,159+i*4,13,17,R2('#b89cee','#6a4aa8'),st,5)).join('')+pa('M-118,52C-84,48 -40,62 -30,92C-30,122 -58,130 -76,118C-100,104 -116,84 -118,52Z',R2('#a586e0','#553a96'),st,6)+li('M-42,96q-10,8 -22,5M-50,112q-8,3 -14,0',st,5):'')})}
/* ---------- Капі-лікар ---------- */
function capy2(m,s,b){return H(()=>{const B=b?900:400;const st='#4a2710',f=R2('#e0aa74','#b87a44','#8a5229'),lk=m=='s';
 const ey=(x,sg)=>m=='h'?shut(x,-72,16,1,st,8):eye(x,-74,17,{ir:['#8a5a2c','#3c1f0a'],pu:.62,lx:-4,ly:5,lid:.3,tilt:sg*8,sk:'#c98d58',lc:st});
 return pa(`M-128,${B}V400C-136,220 -128,110 -66,78H66C128,110 136,220 128,400V${B}Z`,R2('#ffffff','#dcebf1','#a9c4d0'),'#22414e',7)+pa('M-48,74L0,168L48,74Z',R2('#58c9c4','#1f8a8c'),'#22414e',5)+li(`M0,170V${B}`,'#9db8c4',5)+(b?pa('M-104,330h64v78q0,14 -14,14h-36q-14,0 -14,-14Z','#dcebf1','#9db8c4',5)+pa('M40,330h64v78q0,14 -14,14h-36q-14,0 -14,-14Z','#dcebf1','#9db8c4',5):'')+li('M-54,80Q-70,170 -30,196M54,80Q74,150 50,214','#2b3c4a',10)+el(50,226,19,19,R2('#f3f8fb','#8fa7b5'),'#22414e',5)
 +mir(el(-72,-118,21,19,R2('#c08250','#8a5229'),st,6)+el(-72,-116,10,9,'#6b3a18'))
 +pa('M0,-142C50,-142 80,-122 90,-82C98,-50 112,-26 114,14C116,62 78,96 0,96C-78,96 -116,62 -114,14C-112,-26 -98,-50 -90,-82C-80,-122 -50,-142 0,-142Z',f,st,7)
 +pa('M0,-44C48,-46 86,-28 94,14C98,58 62,84 0,84C-62,84 -98,58 -94,14C-86,-28 -48,-46 0,-44Z',R2('#efc696','#c98f58'),'#9a5f33',4)
 +pa('M-52,-30Q0,-50 52,-30Q58,4 0,8Q-58,4 -52,-30Z',R2('#6e4327','#36190b'),st,5)+el(-24,-14,9,7,'#160a04')+el(24,-14,9,7,'#160a04')+li('M-34,-34q12,-6 26,-6','#c99a74',5,.7)
 +li(m=='h'?'M0,8V32M-40,30Q-20,52 0,32Q20,52 40,30':'M0,8V40M-28,50Q0,38 28,50',st,7)+(m=='h'?pa('M-10,38h9v15h-9zM1,38h9v15h-9z','#fff',st,3):'')
 +`<g fill="#a8703e"><circle cx="-66" cy="22" r="4"/><circle cx="-56" cy="38" r="4"/><circle cx="-74" cy="38" r="4"/><circle cx="66" cy="22" r="4"/><circle cx="56" cy="38" r="4"/><circle cx="74" cy="38" r="4"/></g>`
 +ey(-62,1)+ey(62,-1)+(lk?li('M-86,-108Q-66,-112 -44,-98M86,-108Q66,-112 44,-98',st,9):li('M-82,-106q16,-10 32,-3M82,-106q-16,-10 -32,-3',st,7))
 +mir(el(-90,-12,15,10,'#ff8f6b')).replace(/<ellipse/g,'<ellipse opacity=".5"')
 +pa('M-76,-122Q-70,-176 0,-178Q70,-176 76,-122Q0,-146 -76,-122Z',R2('#ffffff','#d3e4ec'),'#22414e',6)+`<circle cy="-150" r="17" fill="#19a39c"/><path d="M0,-160v20M-10,-150h20" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`
 +el(0,-206,34,31,R2('#ffd277','#ff9b21','#d9660a'),'#8a3c06',6)+pa('M4,-236Q30,-266 54,-248Q36,-226 4,-236Z',R2('#a6e07a','#3f9a3c'),'#1f5a22',5)+li('M-16,-214q4,-10 14,-11','#fff',6,.8)
 +(s?pa('M-112,122C-160,160 -176,220 -150,276C-120,290 -84,270 -78,240C-72,206 -74,170 -70,140Z',R2('#ffffff','#c5d9e2'),'#22414e',6)+el(-118,268,34,28,R2('#d29a62','#9a5f33'),st,5)+at(-132,208,syr({dir:-1,...s}),-24,.88)+[-140,-115,-90].map((x,i)=>el(x,266-i*11,12,16,R2('#dba56c','#a86a3a'),st,4.5)).join('')+pa('M112,122C156,170 152,206 112,204C76,204 62,178 66,146Z',R2('#ffffff','#b9d0db'),'#22414e',6)+paw(66,140,29,R2('#d29a62','#9a5f33'),st)
  :pa('M-112,122C-150,170 -150,220 -124,262L-84,246C-94,214 -92,170 -78,136Z',R2('#ffffff','#c5d9e2'),'#22414e',6)+paw(-104,262,30,R2('#d29a62','#9a5f33'),st)+pa('M112,122C150,170 150,220 124,262L84,246C94,214 92,170 78,136Z',R2('#ffffff','#b9d0db'),'#22414e',6)+paw(104,262,30,R2('#d29a62','#9a5f33'),st))})}
/* ---------- Білка Адреналін ---------- */
function adr2(){return H(()=>{const st='#7a2a08',f=R2('#ffb765','#f27a26','#c14d0e');
 return el(0,0,230,230,GL('#ffd84a',.55))+pa('M40,120C150,150 212,70 178,-20C156,-78 176,-122 214,-150C128,-176 52,-116 66,-34C74,14 62,60 30,84Z',R2('#ffc477','#ee6f1c','#a83a08'),st,7)+li('M150,64C168,18 128,-28 130,-76C132,-104 146,-124 164,-134','#ffe3a8',13,.85)
 +pa('M-24,26C-90,40 -150,110 -186,96C-160,140 -96,170 -40,140Z',R2('#ff6a5a','#c11f2e'),'#6b0d1c',6)
 +pa('M-52,40C-70,90 -62,150 0,152C62,150 70,90 52,40Z',f,st,7)+el(0,100,36,44,R2('#fffaf0','#ffd9a8'))+bolt(0,98,.86)
 +pa('M-46,150q-22,22 4,28h36q10,-20 -8,-30zM46,150q22,22 -4,28h-36q-10,-20 8,-30z',R2('#e8681c','#a83a08'),st,6)
 +pa('M-50,-92L-78,-168L-14,-122Z',f,st,6)+pa('M50,-92L78,-168L14,-122Z',f,st,6)+pa('M-50,-104L-66,-146L-30,-120Z','#ffd3b0')+pa('M50,-104L66,-146L30,-120Z','#ffd3b0')
 +pa('M0,-128C58,-128 88,-92 88,-44C96,-34 98,-22 90,-12C78,34 44,50 0,50C-44,50 -78,34 -90,-12C-98,-22 -96,-34 -88,-44C-88,-92 -58,-128 0,-128Z',f,st,7)
 +pa('M0,-22C34,-26 72,-8 70,10C62,40 34,46 0,46C-34,46 -62,40 -70,10C-72,-8 -34,-26 0,-22Z',R2('#fffaf2','#ffdcb4'))
 +eye(-36,-40,27,{ir:['#6ff0c8','#0d8a72'],pu:.48,lx:3,ly:0,sk:'#f27a26',lc:st})+eye(36,-40,27,{ir:['#6ff0c8','#0d8a72'],pu:.48,lx:3,ly:0,sk:'#f27a26',lc:st})+li('M-66,-76Q-40,-92 -16,-74M66,-76Q40,-92 16,-74',st,9)
 +pa('M-10,-10Q0,-18 10,-10Q10,2 0,4Q-10,2 -10,-10Z','#4a1606')+pa('M-28,10Q0,20 28,10Q22,40 0,40Q-22,40 -28,10Z','#7a1420',st,5)+pa('M-10,14h20v13h-20z','#fff')
 +pa('M-86,-88Q0,-134 86,-88L82,-70Q0,-112 -82,-70Z',L2('#46597a','#1e2a44'),'#141c30',5)+mir(el(-32,-96,24,18,R2('#d6f6ff','#3fb2e6'),'#141c30',6)+li('M-44,-102q6,-6 14,-6','#fff',5))
 +pa('M-52,46Q0,72 52,46L48,74Q0,94 -48,74Z',R2('#ff6a5a','#c11f2e'),'#6b0d1c',6)
 +li('M-54,70Q-104,66 -118,14',st,36)+li('M-54,70Q-104,66 -118,14','#f58a38',25)+paw(-120,2,23,R2('#ffc477','#e8681c'),st)+li('M54,74Q92,96 62,118',st,34)+li('M54,74Q92,96 62,118','#ee7a26',23)+paw(56,118,20,R2('#ffc477','#e8681c'),st)})}
/* ---------- Гістамін: риба-фугу (надувається — набряк, колючки — свербіж) ---------- */
function his2(m){return H(()=>{const a=m=='a',c=a?['#ffa6bf','#f2487c','#ad1750']:['#e3e8ee','#a9b4c2','#6c7889'],st=a?'#6d0a35':'#3c4657',n=17,r=a?96:78;let sp='';for(let i=0;i<n;i++){const t=i/n*2*Math.PI+.1,q=.13,l=r+(a?42:16);sp+=pa(`M${Math.cos(t-q)*r*.96},${Math.sin(t-q)*r*.96}L${Math.cos(t)*l},${Math.sin(t)*l}L${Math.cos(t+q)*r*.96},${Math.sin(t+q)*r*.96}Z`,a?'#ffd0dc':'#d5dbe3',st,5)}
 return pa(`M${r-10},-14Q${r+66},-62 ${r+62},-8Q${r+78},44 ${r-10},18Z`,R2(c[0],c[1]),st,6)+sp+el(0,0,r,r*.95,R2(...c),st,7)+pa(`M${-r*.78},${r*.32}Q0,${r*.62} ${r*.78},${r*.32}Q${r*.6},${r*.93} 0,${r*.93}Q${-r*.6},${r*.93} ${-r*.78},${r*.32}Z`,a?'#ffe6ec':'#eef1f5')
 +pa(`M${r*.5},${r*.1}Q${r*1.02},${-r*.1} ${r*.92},${r*.36}Q${r*.74},${r*.5} ${r*.5},${r*.1}Z`,a?'#ff7fa3':'#bfc8d3',st,5)
 +(a?eye(-36,-22,27,{ir:['#ffe06a','#e07a0c'],pu:.42,lx:-3,ly:4,lid:.26,tilt:16,sk:'#f2487c',lc:st})+eye(28,-22,27,{ir:['#ffe06a','#e07a0c'],pu:.42,lx:-3,ly:4,lid:.26,tilt:-16,sk:'#f2487c',lc:st})+li('M-70,-62L-22,-44M62,-62L16,-44',st,10)+pa('M-46,24Q-4,40 38,24Q30,66 -4,66Q-38,66 -46,24Z','#5a0a2a',st,5)+pa('M-24,29.5h18v17h-18zM-3,30h18v16h-18z','#fff')
  :li('M-46,-34l24,24M-22,-34l-24,24M16,-34l24,24M40,-34l-24,24',st,9)+li('M-28,30q12,-14 24,0q12,14 24,0',st,8))+el(-34,-r*.68,20,10,'#fff',0,0,-24).replace('/>',' opacity=".55"/>')})}
/* ---------- Соня Димедрол: сідає на рецептор із подушкою і засинає ---------- */
function sonya(m){return H(()=>{const z=m=='z',st='#4a3320',f=R2('#f3d3a4','#cf9d64','#99683a');
 return pa('M-128,66C-150,40 -128,22 -100,28C-40,12 40,12 100,28C128,22 150,40 128,66C150,92 128,116 100,108C40,122 -40,122 -100,108C-128,116 -150,92 -128,66Z',R2('#e6ddff','#a48df2','#6a4fd0'),'#33207c',7)+li('M-96,50q14,8 12,22M98,50q-14,8 -12,22M-30,30q30,-8 60,0','#7a60dc',6)
 +pa('M64,40C132,60 158,6 126,-26C112,-40 92,-30 100,-12C108,8 88,20 56,8Z',R2('#e8bd88','#a87443'),st,6)
 +pa('M-66,52C-74,4 -40,-18 6,-18C54,-18 84,12 78,52C50,70 -40,70 -66,52Z',f,st,7)+el(8,42,40,22,'#fff1d8')
 +`<g transform="rotate(${z?-11:0} 0 0) translate(${z?-10:0},${z?14:0})">`+mir(el(-56,-92,32,34,R2('#e3b27a','#a87443'),st,6)+el(-56,-90,18,20,'#ffc9b4'))
 +pa('M0,-112C52,-112 80,-82 80,-44C80,-8 48,14 0,14C-48,14 -80,-8 -80,-44C-80,-82 -52,-112 0,-112Z',f,st,7)+mir(el(-32,-48,29,27,'#7d5836'))+pa('M0,-40C24,-40 42,-26 40,-12C34,8 18,10 0,10C-18,10 -34,8 -40,-12C-42,-26 -24,-40 0,-40Z',R2('#fffaf0','#f3dcb8'))
 +(z?shut(-32,-46,17,0,'#1b1430',7)+shut(32,-46,17,0,'#1b1430',7):eye(-32,-48,21,{ir:['#a98cff','#4a2cc0'],pu:.55,ly:5,lid:.48,tilt:-7,sk:'#b98a56',lc:st})+eye(32,-48,21,{ir:['#a98cff','#4a2cc0'],pu:.55,ly:5,lid:.48,tilt:7,sk:'#b98a56',lc:st}))
 +pa('M-9,-28Q0,-35 9,-28Q8,-18 0,-17Q-8,-18 -9,-28Z','#d9596a',st,3)+(z?el(0,-3,8,7,'#7a1f2c',st,4):li('M-13,-8Q-6,0 0,-9Q6,0 13,-8',st,5))+mir(el(-58,-22,11,7,'#ff8f8f')).replace(/<ellipse/g,'<ellipse opacity=".6"')
 +pa('M-70,-88C-56,-136 -4,-158 44,-150C98,-142 130,-104 128,-58C112,-76 96,-84 74,-84C20,-112 -30,-108 -70,-88Z',R2('#a894ff','#6a48e0','#3f22a8'),'#241466',7)+pa('M-80,-80C-40,-112 36,-116 82,-78C86,-66 80,-58 70,-60C30,-86 -30,-86 -68,-62C-80,-62 -84,-70 -80,-80Z',R2('#ffffff','#d5ccff'),'#241466',6)+el(128,-50,18,18,R2('#fff6c2','#ffc93f'),'#a8690a',5)+`<g fill="#ffe27a"><circle cx="8" cy="-128" r="6"/><circle cx="52" cy="-122" r="5"/><circle cx="-28" cy="-116" r="4.500"/><circle cx="92" cy="-104" r="5"/></g></g>`
 +(z?zz(96,-128,1.05):'')+paw(-46,34,18,R2('#f3d3a4','#cf9d64'),st)+paw(40,38,18,R2('#f3d3a4','#cf9d64'),st)})}
/* ---------- Рятик Налоксон: пес-рятувальник, на грудях годинник — дія коротка ---------- */
function ryatyk(m='h',b){return H(()=>{const T=m=='t',st='#4a2a14',f=R2('#fffdf8','#f0e2cf','#cdb394'),b2=R2('#d08a4e','#9a5526','#6b3512');
 return (b?stand(-116):'')+pa(T?'M84,150C130,176 176,170 190,146C166,150 130,130 96,112Z':'M96,120C160,110 172,40 146,20C132,44 110,60 84,70Z',b2,st,7)+pa('M-84,190C-100,100 -72,30 0,30C72,30 100,100 84,190Z',f,st,7)+pa('M-88,176C-98,100 -78,46 -40,36L0,84L40,36C78,46 98,100 88,176Z',R2('#ff6d4a','#e02f1f','#a31512'),'#5e0a0c',7)+li('M-88,142H-22M22,142H88','#ffe98a',15)+li('M0,86V178','#7d0e10',5)
 +mir(pa('M-66,-104C-118,-112 -140,-40 -122,18C-104,34 -80,16 -74,-20Z',b2,st,7))
 +pa('M0,-136C56,-136 86,-100 86,-50C86,14 52,50 0,50C-52,50 -86,14 -86,-50C-86,-100 -56,-136 0,-136Z',f,st,7)+pa('M16,-132C64,-126 86,-94 84,-46C80,-10 58,0 40,-10C12,-30 8,-90 16,-132Z',b2)
 +pa('M0,-30C38,-32 56,-10 50,14C42,42 22,48 0,48C-22,48 -42,42 -50,14C-56,-10 -38,-32 0,-30Z',R2('#ffffff','#f2e4d2'))
 +(T?shut(-38,-50,21,0,st,8)+shut(38,-50,21,0,st,8)+li('M-62,-78q18,-10 34,-16M62,-78q-18,-10 -34,-16',st,8):eye(-38,-54,24,{ir:['#8ad0ff','#1566b0'],pu:.55,lx:2,sk:'#f0e2cf',lc:st})+eye(38,-54,24,{ir:['#8ad0ff','#1566b0'],pu:.55,lx:2,sk:'#9a5526',lc:st})+li('M-60,-92q18,-14 36,-4M60,-92q-18,-14 -36,-4',st,8))
 +pa('M-22,-28Q0,-40 22,-28Q22,-8 0,-4Q-22,-8 -22,-28Z',R2('#5a4a4a','#1c1416'),st,4)+li('M-13,-25q6,-5 13,-5','#fff',4,.7)+li('M0,-4V10M-28,10Q-14,26 0,10Q14,26 28,10',st,6)+pa('M-13,18Q0,24 13,18Q16,52 0,52Q-16,52 -13,18Z',R2('#ff9aa6','#e0465f'),st,5)
 +`<circle cy="106" r="46" fill="${R2('#ffffff','#d9e6ee')}" stroke="#17203a" stroke-width="8"/>${T?'<circle cy="106" r="41" fill="#ff5a3c" opacity=".9"/>':'<path d="M0,106L0,60A46,46 0 0 1 40,129Z" fill="#ff5a3c" opacity=".85"/>'}<path d="${T?'M0,106V74M0,106V84':'M0,106V74M0,106L20,116'}" stroke="#17203a" stroke-width="7" stroke-linecap="round"/><circle cy="106" r="6" fill="#17203a"/>`+el(0,55,11,8,'#ffcf5a','#17203a',5)
 +paw(-52,192,28,f,st)+paw(52,192,28,f,st)})}
/* ---------- Коала Морфін: обіймає μ-рецептор і спить; зіниці-крапки ---------- */
function mu(off){return H(()=>{const Y='M0,250V74M0,80Q-96,76 -112,0M0,80Q96,76 112,0';return li(Y,off?'#3b4a55':'#2a1158',62)+li(Y,off?'#a9b9c2':'#9a6cff',45)+li('M-10,244V96M-122,6q8,44 44,66',off?'#e6eef2':'#d9c6ff',7,.8)})}
function morfi(v,m){return H(()=>{const st='#2c3550',f=R2('#cfd8ea','#93a1c0','#5d6a8c');
 const Y='M0,250V74M0,80Q-96,76 -112,0M0,80Q96,76 112,0',rec=li(Y,'#2a1158',62)+li(Y,'#9a6cff',45)+li('M-10,244V96M-122,6q8,44 44,66','#d9c6ff',7,.8);return pa('M-78,150C-92,70 -60,10 6,10C72,10 98,72 84,150C60,190 -52,190 -78,150Z',f,st,7)+(v?'':rec)
 +mir(el(-96,-72,50,48,f,st,7)+el(-96,-68,30,28,'#ffc9d6')+li('M-134,-50l-14,10M-126,-34l-10,16',st,6))
 +pa('M0,-128C64,-128 98,-88 98,-38C98,22 58,56 0,56C-58,56 -98,22 -98,-38C-98,-88 -64,-128 0,-128Z',f,st,7)
 +eye(-44,-42,m=='a'?30:24,{ir:['#c9b6ff','#6a48c8'],pu:.13,lx:2,ly:4,lid:m=='a'?0:.36,tilt:-10,sk:'#93a1c0',lc:st})+eye(44,-42,m=='a'?30:24,{ir:['#c9b6ff','#6a48c8'],pu:.13,lx:-2,ly:4,lid:m=='a'?0:.36,tilt:10,sk:'#93a1c0',lc:st})
 +pa('M0,-50C22,-50 27,-28 26,-6C25,16 14,22 0,22C-14,22 -25,16 -26,-6C-27,-28 -22,-50 0,-50Z',R2('#5b6480','#1d2338'),st,5)+li('M-12,-34q6,-7 14,-7','#fff',5,.6)+(m=='a'?el(0,38,11,10,'#3a1030',st,5):li('M-24,32Q0,46 24,32',st,7))+mir(el(-66,4,15,9,'#ff9db0')).replace(/<ellipse/g,'<ellipse opacity=".6"')
 +at(58,-122,[0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${el(0,-22,20,22,R2('#ff8a6a','#e0301f'),'#7d0e10',5)}</g>`).join('')+el(0,0,13,13,'#2a1430','#7d0e10',4)+'<g fill="#ffe27a"><circle cx="-4" cy="-3" r="3"/><circle cx="5" cy="-2" r="3"/><circle cx="0" cy="5" r="3"/></g>',12,.95)
 +pa('M-92,96C-60,84 -6,104 30,122C40,146 22,160 0,154C-40,146 -84,140 -92,96Z',f,st,6)+pa('M92,118C60,110 12,132 -26,152C-34,176 -14,188 6,182C46,172 86,160 92,118Z',f,st,6)+(m=='a'?'':zz(120,-140,.9,'#d5c6ff'))})}
/* ---------- Скунс ФОС: отруйна хмара, після неї — сльози й слина ---------- */
function fos2(){return H(()=>{const st='#0f1220',f=R2('#565c78','#2b2f45','#14172a');const cl=(x,y,r)=>el(x,y,r,r*.92,R2('#d9ff8a','#8ed63a','#4c9a1c'),'#2c6410',6);
 return cl(-150,-60,44)+cl(-176,-118,38)+cl(-112,-140,54)+cl(-60,-176,40)+el(-128,-104,64,54,R2('#d9ff8a','#a4e04a'))+`<g fill="#2c6410"><circle cx="-140" cy="-112" r="9"/><circle cx="-104" cy="-112" r="9"/><path d="M-138,-84q16,-14 32,0" stroke="#2c6410" stroke-width="7" fill="none" stroke-linecap="round"/></g>`
 +pa('M50,130C150,150 206,50 168,-40C150,-92 96,-130 48,-108C92,-92 104,-50 92,-6C84,40 60,70 40,84Z',f,st,7)+pa('M92,116C158,102 180,40 150,-28C136,-66 106,-90 78,-92C118,-62 126,-18 116,26C110,62 104,90 92,116Z',R2('#ffffff','#cfd6e6'))
 +pa('M-62,176C-78,90 -54,34 0,34C54,34 78,90 62,176Z',f,st,7)+el(0,122,34,46,'#e9edf7')+pa('M-52,176q-20,18 4,24h36q10,-16 -8,-26zM52,176q20,18 -4,24h-36q-10,-16 8,-26z',f,st,6)
 +mir(el(-62,-92,24,24,f,st,6)+el(-62,-90,12,12,'#ff9db0'))+pa('M0,-124C58,-124 90,-90 90,-42C100,-28 96,-14 84,-6C70,34 40,48 0,48C-40,48 -70,34 -84,-6C-96,-14 -100,-28 -90,-42C-90,-90 -58,-124 0,-124Z',f,st,7)+pa('M-24,-122Q0,-128 24,-122Q14,-70 0,-34Q-14,-70 -24,-122Z',R2('#ffffff','#cfd6e6'))
 +eye(-40,-38,26,{ir:['#d6ff6a','#4f9a10'],pu:.4,lx:-4,ly:3,lid:.34,tilt:15,sk:'#3b405a',lc:st})+eye(40,-38,26,{ir:['#d6ff6a','#4f9a10'],pu:.4,lx:-4,ly:3,lid:.34,tilt:-15,sk:'#3b405a',lc:st})
 +pa('M0,-14C26,-16 46,-2 44,12C36,34 18,38 0,38C-18,38 -36,34 -44,12C-46,-2 -26,-16 0,-14Z',R2('#ffffff','#d5dbe9'))+pa('M-11,-12Q0,-20 11,-12Q10,2 0,3Q-10,2 -11,-12Z','#ff8fa6',st,3)+li('M-22,18Q6,34 28,12',st,6)+pa('M12,21l7,12l6,-16z','#fff',st,3)
 +li('M-52,72Q-104,92 -112,58',st,32)+li('M-52,72Q-104,92 -112,58','#343954',21)+`<g transform="translate(-116,34) rotate(-12)"><rect x="-26" y="-20" width="52" height="66" rx="13" fill="${L2('#c9ff6a','#5fae1e')}" stroke="${st}" stroke-width="6"/><path d="M-10,-20v-20h28M-10,-40h-26" stroke="${st}" stroke-width="11" fill="none" stroke-linecap="round"/><text y="22" text-anchor="middle" style="font:700 15px Unbounded" fill="#17300a">ФОС</text></g>`+li('M52,76Q84,104 50,120',st,30)+li('M52,76Q84,104 50,120','#343954',19)})}
/* ---------- Лемур Атропін: зіниці на пів обличчя, червоні щоки, сухо в роті ---------- */
function atro2(){return H(()=>{const st='#33241c',f=R2('#e9d8c4','#b79c82','#7d644e');const T='M52,150C150,168 190,96 156,28C130,-26 138,-92 196,-128',t=li(T,st,64)+li(T,'#f6ecdc',50)+`<path d="${T}" fill="none" stroke="#4a3428" stroke-width="50" stroke-dasharray="30 32" stroke-dashoffset="-22"/>`;
 return t+pa('M-64,184C-80,96 -54,40 0,40C54,40 80,96 64,184Z',f,st,7)+el(0,126,38,50,'#fbf3e6')+pa('M-52,180q-20,18 4,24h36q10,-16 -8,-26zM52,180q20,18 -4,24h-36q-10,-16 8,-26z',f,st,6)
 +mir(pa('M-52,-108C-104,-150 -124,-96 -92,-54Z',f,st,6)+pa('M-62,-106C-92,-126 -102,-96 -86,-70Z','#f4b8a6'))
 +pa('M0,-132C62,-132 100,-96 100,-42C100,18 58,54 0,54C-58,54 -100,18 -100,-42C-100,-96 -62,-132 0,-132Z',f,st,7)+mir(el(-46,-40,50,50,'#4a3428'))+pa('M0,-128Q22,-90 8,-40Q0,-26 -8,-40Q-22,-90 0,-128Z','#fbf3e6')
 +eye(-46,-42,43,{ir:['#ffd45a','#d9820a'],pu:.9,sk:'#b79c82',lc:st})+eye(46,-42,43,{ir:['#ffd45a','#d9820a'],pu:.9,sk:'#b79c82',lc:st})
 +pa('M0,-8C28,-10 42,4 40,18C34,42 18,46 0,46C-18,46 -34,42 -40,18C-42,4 -28,-10 0,-8Z',R2('#fffaf2','#ecd9c0'))+pa('M-12,-8Q0,-17 12,-8Q11,6 0,7Q-11,6 -12,-8Z','#2a1a14')+mir(el(-76,16,20,13,'#ff4d3d')).replace(/<ellipse/g,'<ellipse opacity=".75"')
 +li('M-20,20Q0,10 20,20',st,6)+pa('M-11,18Q0,13 11,18L13,46Q0,56 -13,46Z',R2('#ffb09a','#d9705a'),st,5)+li('M-4,28l5,7l-6,7M6,30l-3,8','#a8412e',3.5)
 +li('M54,82Q104,96 108,52',st,32)+li('M54,82Q104,96 108,52','#c2a78c',21)+`<g transform="translate(112,34) rotate(10)"><circle r="42" fill="${R2('#ffffff','#bfe3dc','#5fb3a8')}" stroke="${st}" stroke-width="8"/><text y="17" text-anchor="middle" style="font:700 46px Unbounded" fill="#0f5a55">М</text></g>`+li('M-54,82Q-84,112 -50,128',st,30)+li('M-54,82Q-84,112 -50,128','#c2a78c',19)})}
/* ---------- бджола ---------- */
const bee2=()=>H(()=>el(-16,-44,24,42,'#e6f7ff','#7fb3cc',4,-26).replace('/>',' opacity=".85"/>')+el(20,-46,21,40,'#e6f7ff','#7fb3cc',4,18).replace('/>',' opacity=".85"/>')+pa('M56,-9L88,0L56,9Z','#2a1a10')+el(6,0,58,40,R2('#ffe37a','#ffbe1f','#d98a06'),'#4a2a08',6)+pa('M-6,-39Q-16,0 -6,39L12,39.500Q4,0 12,-39.500ZM26,-37Q20,0 26,37L42,31Q38,0 42,-31Z','#33200e')+eye(-32,-10,14,{ir:['#ff9a6a','#b8330c'],pu:.5,lx:-2,lid:.3,tilt:18,sk:'#ffbe1f',lc:'#33200e'})+li('M-44,-28L-20,-20','#33200e',7)+li('M-42,14q8,9 18,2','#33200e',5)+li('M-40,-34q-10,-24 -26,-24M-26,-38q0,-22 -12,-32','#33200e',5)+el(-66,-58,6,6,'#33200e')+el(-38,-70,6,6,'#33200e'));

/* ---------- Крокусь у ліжку (рухомі частини — ті самі id, що в грі: див. pat() у base.html) ---------- */
function eyeKid(id,x,y,r,o={}){const {lid='#3a4152',sh=['#76839f','#4a5570'],lc='#141826',ir=['#d59a5a','#5a3212']}=o;DF.cke=`<clipPath id="cke"><ellipse rx="${r}" ry="${r*1.1}"/></clipPath>`;return `<g transform="translate(${x},${y})"><g clip-path="url(#cke)"><ellipse rx="${r}" ry="${r*1.1}" fill="#fff"/><g id="lk${id}"><circle r="${r*.78}" fill="${R2(...ir)}" stroke="#3c1f0a" stroke-width="1.200"/><circle class="pu" r="6" fill="#120d20"/><circle cx="${r*.28}" cy="${-r*.34}" r="${r*.22}" fill="#fff"/><circle cx="${-r*.3}" cy="${r*.28}" r="${r*.1}" fill="#fff"/></g><ellipse cy="${-r*1.1}" rx="${r*1.2}" ry="${r*.5}" fill="#120d20" opacity=".22"/><g id="ld${id}" data-h="${r*2}"><rect x="${-r*2}" y="${-r*4.4}" width="${r*4}" height="${r*3.3}" fill="${lid}"/><path d="M${-r*2},${-r*1.1}H${r*2}" stroke="${lc}" stroke-width="3"/></g></g><g id="cz${id}" opacity="0"><ellipse rx="${r+.6}" ry="${r*1.1+.6}" fill="${R2(...sh)}"/><path d="M${-r+2},3Q0,${r*.86} ${r-2},3M${-r*.62},${r*.55}l-4,5M0,${r*.72}v6M${r*.62},${r*.55}l4,5" stroke="${lc}" stroke-width="3.600" fill="none" stroke-linecap="round"/></g><ellipse class="eol" rx="${r}" ry="${r*1.1}" fill="none" stroke="${lc}" stroke-width="2.600"/></g>`}
/* ліжко, сорочка, лапи: fur [світлий, середній, темний], bl — ковдра [верх, низ, тінь складки, світло складки] */
function bed(o={}){const {st='#232a3a',fur=['#b7c3d6','#8794ab','#56627c'],pw=['#5a6680','#2f3850'],bl=['#43b9b8','#17636b','#10525a','#7fdad6'],w=214,e=168,m=88}=o;
 const arm=[[-86,96],[-100,120],[88,100],[104,124],[-74,114]].map(([x,y])=>el(x,y,7,5,R2('#ff8a78','#e23b34'))).join('');
 return `<g id="ch">${pa('M-98,84Q-92,54 -42,54H42Q92,54 98,84L120,240H-120Z',R2('#eafcfd','#b9dfe6','#7fb3bf'),'#2f5e6c',3)+`<g fill="#8fc7d2" opacity=".55">${[[-70,84],[-48,112],[-62,140],[62,92],[74,126],[0,120],[-14,146],[30,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.400"/>`).join('')}</g>`+pa('M-22,54L0,84L22,54Z',R2(fur[1],fur[2]),'#2f5e6c',3)+li('M-24,54L0,86L24,54','#fff',5)}
 ${li('M-34,92Q-90,40 -140,16M34,92Q0,124 -140,30M20,112Q-20,144 -142,44','#4be38b',2.6,.8)}${[[-34,92],[34,92],[20,112]].map(([x,y])=>el(x,y,8,8,R2('#ffffff','#c3d6dd'),'#2f5e6c',2)+el(x,y,3,3,'#4be38b')).join('')}</g>
 ${mir(li('M-92,90q-26,34 -14,70',st,33)+li('M-92,90q-26,34 -14,70',fur[1],27)+li('M-97,96q-20,28 -13,54',fur[0],7,.7))}
 <g id="ras2" opacity="0">${arm}</g>
 <path d="M${-w},${e}Q0,${m} ${w},${e}V460H${-w}Z" fill="${L2(bl[0],bl[1])}"/>
 ${li('M-104,196q34,70 10,250M-30,180q30,100 -10,280M58,182q-26,90 12,270M112,206q-20,80 2,230',bl[2],8,.5)+li('M-92,200q34,70 10,250M-16,184q30,100 -10,280M72,186q-26,90 12,270',bl[3],4.5,.45)}
 <path d="M${-w},${e-6}Q0,${m-6} ${w},${e-6}V${e+26}Q0,${m+26} ${-w},${e+26}Z" fill="${L2('#ffffff','#c9dde4')}"/>${li(`M${-w+2},${e+25}Q0,${m+27} ${w-2},${e+25}`,'#0f4a52',5,.35)}
 ${mir(paw(-106,164,16,R2(...pw),st))}<rect x="96" y="166" width="21" height="17" rx="5" fill="#fff" stroke="#17203a" stroke-width="2.500"/><circle id="oxl" cx="106.500" cy="174.500" r="4.500" fill="#ff4d3d"/>
 <g transform="translate(-113,138)"><rect x="-14" y="-7" width="28" height="14" rx="4" fill="#fff" stroke="#9db8c4" stroke-width="1.500"/><path d="M0,0Q-26,-60 -34,-150" stroke="#dff3fb" stroke-width="3" fill="none"/></g>`}
const sweatD=(dy=0)=>`<g id="swt" opacity="0"${dy?` transform="translate(0,${dy})"`:''}>${[[-70,-56,1],[66,-60,.85],[-96,-14,.7],[98,-4,.95]].map(([x,y,k])=>`<g transform="translate(${x},${y}) scale(${k})">${pa('M0,-16C7,-6 11,1 11,8a11,11 0 0 1-22,0C-11,1 -7,-6 0,-16Z',L2('#e3f7ff','#5fbdf0'),'#fff',2)}</g>`).join('')}</g>`;
function patKro(kid){return H(()=>{const st='#232a3a',f=R2('#c3cedd','#8794ab','#56627c');
 const rash=[[-46,-52,8,6],[-20,-62,6,5],[22,-60,8,6],[50,-50,7,6],[-78,18,8,6],[78,16,7,6],[-58,40,6,5],[56,42,8,6],[0,-48,5,4]].map(([x,y,a,b])=>el(x,y,a,b,R2('#ff8a78','#e23b34'))).join('');
 return `<g transform="translate(200,${kid?190:172})${kid?' scale(.86)':''}">${bed(kid?{w:262,e:184,m:78,bl:['#ffd36a','#e08a1c','#b56a10','#ffe9ad']}:{})}${kid?[[-60,150,1],[10,138,.8],[74,158,1.1],[-120,182,.8]].map(([x,y,k])=>`<path transform="translate(${x},${y+34}) scale(${k})" d="M0,-10l3,7 7,.6 -5.400,4.800 1.800,7.200L0,6l-6.400,3.600 1.800,-7.200L-10,-2.400l7,-.6z" fill="#fff" opacity=".85"/>`).join('')+at(104,72,teddy(),10,.62):''}
 <g id="hd"><ellipse cy="74" rx="66" ry="14" fill="#0b2a33" opacity=".22"/>${mir(pa('M-34,-58C-46,-104 -86,-104 -86,-62C-86,-44 -76,-32 -62,-28Z',f,st,4)+pa('M-44,-60C-52,-88 -75,-86 -75,-62C-75,-50 -68,-42 -60,-39Z',R2('#ffc9c0','#c77a86')))}
 ${pa('M-24,-70Q-30,-94 -18,-104Q-12,-94 -8,-88Q-6,-108 8,-116Q8,-100 12,-90Q20,-100 32,-100Q22,-86 24,-68Z',f,st,4)}${pa('M0,-80C38,-80 66,-64 76,-32C84,-20 94,-6 104,0C96,8 92,10 98,22C88,24 84,30 84,42C74,40 66,48 60,58C44,70 22,72 0,72C-22,72 -44,70 -60,58C-66,48 -74,40 -84,42C-84,30 -88,24 -98,22C-92,10 -96,8 -104,0C-94,-6 -84,-20 -76,-32C-66,-64 -38,-80 0,-80Z',f,st,4)}
 ${pa('M0,-80Q14,-54 5,-26Q0,-18 -5,-26Q-14,-54 0,-80Z','#4a5570')}
 ${mir(pa('M-8,-30C-26,-48 -62,-46 -76,-22C-86,-8 -94,-2 -100,2C-84,18 -58,30 -36,24C-16,18 -6,-4 -8,-30Z',R2('#4d5872','#2b3246')))}${mir(pa('M-10,-36C-28,-56 -62,-54 -74,-30C-56,-42 -30,-42 -10,-30Z','#eef4fa'))}
 ${pa('M0,-14C12,-14 16,-4 26,4C46,12 46,40 30,54C18,64 -18,64 -30,54C-46,40 -46,12 -26,4C-16,-4 -12,-14 0,-14Z',R2('#ffffff','#dbe4ee','#a9b7c8'))}
 ${kid?eyeKid(0,-35,-3,21.5)+eyeKid(1,35,-3,21.5):eyeKid(0,-35,-6,18)+eyeKid(1,35,-6,18)}
 <g id="br0">${li('M-52,-32Q-36,-40 -20,-32','#1a2030',5.5)}</g><g id="br1">${li('M52,-32Q36,-40 20,-32','#1a2030',5.5)}</g>
 <ellipse id="pal" cy="-4" rx="84" ry="70" fill="#f2f5ff" opacity="0"/><ellipse id="red" cy="-4" rx="84" ry="70" fill="${GL('#ff4a30',1)}" opacity="0"/><ellipse id="cya" cy="36" rx="40" ry="28" fill="${GL('#3e5ee0',1)}" opacity="0"/>
 <g id="ras" opacity="0">${rash}</g>
 ${pa('M-13,8Q0,-2 13,8Q13,20 0,23Q-13,20 -13,8Z',R2('#4a4f60','#12151f'),'#0c0e16',2)+li('M-7,8q3,-3 8,-3','#fff',2.6,.7)+li('M0,23V29','#232a3a',3)}
 <g id="swe" opacity="0">${mir(el(-58,30,25,20,R2('#ffb3a6','#f0705f')).replace('/>',' opacity=".8"/>')+pa('M-54,12Q-35,22 -16,12Q-20,24 -35,25Q-50,24 -54,12Z','#ff8f7e','#d4513f',2))}${pa('M-25,38Q-14,29 0,34Q14,29 25,38Q20,56 0,56Q-20,56 -25,38Z',R2('#ff9f93','#e5514a'),'#8f2320',3)}${li('M-19,42Q0,47 19,42','#7d1c1a',3.2)}${li('M-12,36q5,-2 9,0','#ffe0da',2.6)}</g>
 <path id="mou" d="" stroke="#1a2030" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g id="bls" opacity="0">${mir(el(-64,24,14,9,'#ff9db0'))}</g>
 ${sweatD()}
 <g id="tea" opacity="0"></g><path id="sal" opacity="0"/></g></g>`})}

const teddy=()=>{const st='#5a3414',f=R2('#eab778','#c4854a','#8a5526');return mir(el(-30,-50,17,16,f,st,5)+el(-30,-49,8,7,'#ffdcae'))+pa('M-40,96C-54,50 -40,20 0,20C40,20 54,50 40,96Z',f,st,5)+el(0,66,22,24,'#ffe4bf')+mir(el(-44,54,15,20,f,st,5,28))+el(0,-16,48,44,f,st,5)+el(0,2,25,19,'#ffe4bf')+el(-17,-22,5.500,6.500,'#2a1508')+el(17,-22,5.500,6.500,'#2a1508')+el(0,-5,8,6,'#5a2c10')+li('M0,1v6M-9,10q9,8 18,0','#5a2c10',4)+pa('M-20,26L0,34L20,26V44L0,36L-20,44Z',R2('#ff7d6a','#c1281f'),'#6b0d1c',4)};
/* ---------- дідусь-капібара в ліжку ---------- */
function patOld(){return H(()=>{const st='#4a2710',f=R2('#e0aa74','#b87a44','#8a5229'),eo={lid:'#c08a58',sh:['#d9a876','#a8713f'],lc:st,ir:['#8a5a2c','#3c1f0a']};
 const dr=(x,y,k)=>`<g transform="translate(${x},${y}) scale(${k})">${pa('M0,-16C7,-6 11,1 11,8a11,11 0 0 1-22,0C-11,1 -7,-6 0,-16Z',L2('#e3f7ff','#5fbdf0'),'#fff',2)}</g>`;
 return `<g transform="translate(200,172)">${bed({st,fur:['#e8bd8c','#b87a44','#8a5229'],pw:['#d29a62','#9a5f33'],bl:['#7f93d8','#33457f','#273768','#b3c0f0']})}
 <g id="hd"><ellipse cy="76" rx="62" ry="14" fill="#0b2a33" opacity=".22"/>${mir(el(-57,-88,18,16,R2('#c08250','#8a5229'),st,4)+el(-57,-86,8,7,'#6b3a18'))}
 ${pa('M0,-108C39,-108 63,-93 71,-62C77,-38 88,-19 90,11C91,48 61,75 0,75C-61,75 -91,48 -90,11C-88,-19 -77,-38 -71,-62C-63,-93 -39,-108 0,-108Z',f,st,4.5)}
 ${li('M-14,-96q14,-6 28,0M-18,-86q18,-7 36,0','#8a5229',3,.55)}
 ${pa('M0,-32C37,-34 67,-20 73,12C76,45 48,66 0,66C-48,66 -76,45 -73,12C-67,-20 -37,-34 0,-32Z',R2('#efc696','#c98f58'),'#9a5f33',2.5)}
 ${pa('M-70,24C-84,48 -70,70 -52,74C-46,92 -24,94 -14,86Q0,102 14,86C24,94 46,92 52,74C70,70 84,48 70,24C52,46 26,46 0,46C-26,46 -52,46 -70,24Z',R2('#ffffff','#e3e9ef','#aebbc7'),'#7d8b98',3)}${li('M-44,62q8,10 18,12M44,62q-8,10 -18,12M0,64v14','#aebbc7',3,.9)}
 ${pa('M-41,-23Q0,-39 41,-23Q46,3 0,7Q-46,3 -41,-23Z',R2('#6e4327','#36190b'),st,3.5)}${el(-19,-10,7,5.5,'#160a04')+el(19,-10,7,5.5,'#160a04')+li('M-27,-26q10,-5 20,-5','#c99a74',4,.7)}
 ${eyeKid(0,-47,-54,16.5,eo)}${eyeKid(1,47,-54,16.5,eo)}
 <g id="br0">${li('M-70,-78Q-50,-92 -27,-80',st,15)+li('M-70,-78Q-50,-92 -27,-80','#eef2f6',10.5)}</g><g id="br1">${li('M70,-78Q50,-92 27,-80',st,15)+li('M70,-78Q50,-92 27,-80','#eef2f6',10.5)}</g>
 <ellipse id="pal" cy="-14" rx="86" ry="88" fill="#f2f5ff" opacity="0"/><ellipse id="red" cy="-14" rx="84" ry="86" fill="${GL('#ff4a30',1)}" opacity="0"/><ellipse id="cya" cy="30" rx="50" ry="34" fill="${GL('#3e5ee0',1)}" opacity="0"/>
 <g id="ras" opacity="0"/><g id="swe" opacity="0"/>
 <path id="mou" d="" stroke="#4a2710" stroke-width="4" fill="#5a1a1a" fill-opacity="0" stroke-linecap="round"/>
 ${pa('M0,12Q-16,5 -32,14Q-48,24 -60,14Q-58,37 -34,37Q-12,36 0,22Q12,36 34,37Q58,37 60,14Q48,24 32,14Q16,5 0,12Z',R2('#ffffff','#dfe6ec','#aebbc7'),'#7d8b98',3)}
 <g id="bls" opacity="0">${mir(el(-70,-12,13,8,'#ff8f6b'))}</g>
 ${sweatD(-34)}
 <g id="tea" opacity="0">${mir(pa('M-58,-42C-70,-24 -72,-6 -66,6C-60,12 -52,8 -52,0C-52,-16 -50,-28 -44,-40Z',L2('#e9f9ff','#5fbdf0'),'#fff',2))}${dr(-80,16,.7)}${dr(82,24,.8)}</g>
 <path id="sal" opacity="0" d="M10,46C14,60 4,74 10,92C14,104 28,102 28,90C28,74 34,62 28,46Z" fill="${L2('#f2fbff','#8fd6f5')}" stroke="#fff" stroke-width="2"/></g></g>`})}
const PAT={kro:()=>patKro(),kid:()=>patKro(1),old:patOld};
/* ---------- палата ---------- */
function room2(p){return H(()=>`<rect x="-300" y="-500" width="1000" height="900" fill="${L2('#2b5d74','#173a4a')}"/>
 <g opacity=".5" stroke="#3b7188" stroke-width="1.500">${[-60,20,100,180,260,340,420].map(x=>`<path d="M${x},-200V300"/>`).join('')}${[-90,-10,70,150,230].map(y=>`<path d="M-100,${y}H520"/>`).join('')}</g><rect x="-300" y="238" width="1000" height="300" fill="${L2('#123340','#0b2029')}"/><rect x="-300" y="232" width="1000" height="10" fill="#3b7188"/>
 <g transform="translate(286,-4)"><rect x="-9" y="-9" width="136" height="156" rx="12" fill="${L2('#5f8a9c','#2d5566')}"/><rect width="118" height="138" rx="6" fill="${L2('#0b1a3c','#29406f')}"/><circle cx="66" cy="38" r="42" fill="${GL('#ffe9b0',.55)}"/><circle cx="66" cy="38" r="17" fill="${R2('#fff8dc','#f3d98a')}"/><circle cx="60" cy="34" r="3" fill="#e2c677"/><circle cx="71" cy="44" r="4" fill="#e2c677"/><g fill="#fff"><circle cx="16" cy="20" r="1.600"/><circle cx="34" cy="52" r="1.400"/><circle cx="24" cy="74" r="1.200"/><circle cx="104" cy="70" r="1.500"/></g><path d="M0,138V98h18v-16h18v24h16v-34h20v30h14v-14h20v22h12v28z" fill="#101d3c"/><path d="M6,108h4M22,92h4M22,104h4M58,84h4M58,98h4M64,112h4M90,100h4M96,112h4M42,118h4" stroke="#ffd35c" stroke-width="4"/><path d="M59,0V138M0,72H118" stroke="#4a7486" stroke-width="5"/><path d="M8,8L40,8L8,60Z" fill="#fff" opacity=".07"/></g>
 <path d="M110,-420H290L420,360H-20Z" fill="${L2('#ffe2a0','#ffe2a0')}" opacity=".09"/><ellipse cx="200" cy="150" rx="230" ry="210" fill="${GL('#ffe7b8',.3)}"/>
 <g><path d="M52,-70V330M34,-58H72" stroke="#17303c" stroke-width="9" stroke-linecap="round"/><path d="M52,-70V330M34,-58H72" stroke="#a9c3cd" stroke-width="5" stroke-linecap="round"/><path d="M26,-52h28v48a9,9 0 0 1-9,9h-10a9,9 0 0 1-9,-9z" fill="${L2('#ffffff','#cfe9f5')}" stroke="#6b8b98" stroke-width="2.500"/><path d="M28,-26h24v21a7,7 0 0 1-7,7h-10a7,7 0 0 1-7,-7z" fill="${L2('#bdeaff','#6cc3ea')}"/><path d="M32,-46v24" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M40,5v8" stroke="#dff3fb" stroke-width="3"/><rect x="34" y="12" width="12" height="24" rx="5" fill="#e9f7fc" opacity=".85" stroke="#6b8b98" stroke-width="1.500"/><circle id="drp" cx="40" cy="18" r="2.800" fill="#4fb6ec"/></g>
 <rect x="42" y="58" width="316" height="480" rx="34" fill="#0b2029" opacity=".4"/><rect x="46" y="50" width="308" height="480" rx="32" fill="${L2('#a9c3cd','#5b7f8d')}" stroke="#17303c" stroke-width="4"/><rect x="62" y="66" width="276" height="470" rx="22" fill="${L2('#7fa1ae','#4c6f7d')}"/>
 <path d="M80,118Q78,72 140,76Q200,66 260,76Q322,72 320,118Q334,190 306,240Q200,262 94,240Q66,190 80,118Z" fill="${R2('#ffffff','#e9f2f6','#b3c9d3')}" stroke="#6b8b98" stroke-width="3"/>${li('M98,96Q112,120 108,146M302,96Q288,120 292,146M96,224Q120,206 128,186M304,224Q280,206 272,186','#b3c9d3',5,.9)}
 ${p}`)}

/* Крокусь-студент (23.12, тренажер): анфас, худі, зошит у лапах. m: 'h' радіє, 't' думає, 's' засмутився */
function krokus(m='h'){return H(()=>{const st='#232a3a',f=R2('#c3cedd','#8794ab','#56627c'),t=m=='t',s=m=='s',lx=t?5:0,ly=t?-6:s?4:0;
 const ey=(x,sg)=>eye(x,-6,19,{ir:['#e0a45f','#5a3212'],pu:.56,lx,ly,lid:s?.3:0,tilt:s?sg*-14:0,sk:'#3f4a63',lc:'#141826'});
 const hd=mir(pa('M-34,-58C-46,-104 -86,-104 -86,-62C-86,-44 -76,-32 -62,-28Z',f,st,4)+pa('M-44,-60C-52,-88 -75,-86 -75,-62C-75,-50 -68,-42 -60,-39Z',R2('#ffc9c0','#c77a86')))
 +pa('M-24,-70Q-30,-94 -18,-104Q-12,-94 -8,-88Q-6,-108 8,-116Q8,-100 12,-90Q20,-100 32,-100Q22,-86 24,-68Z',f,st,4)
 +pa('M0,-80C38,-80 66,-64 76,-32C84,-20 94,-6 104,0C96,8 92,10 98,22C88,24 84,30 84,42C74,40 66,48 60,58C44,70 22,72 0,72C-22,72 -44,70 -60,58C-66,48 -74,40 -84,42C-84,30 -88,24 -98,22C-92,10 -96,8 -104,0C-94,-6 -84,-20 -76,-32C-66,-64 -38,-80 0,-80Z',f,st,4)
 +pa('M0,-80Q14,-54 5,-26Q0,-18 -5,-26Q-14,-54 0,-80Z','#4a5570')
 +mir(pa('M-8,-30C-26,-48 -62,-46 -76,-22C-86,-8 -94,-2 -100,2C-84,18 -58,30 -36,24C-16,18 -6,-4 -8,-30Z',R2('#4d5872','#2b3246')))+mir(pa('M-10,-36C-28,-56 -62,-54 -74,-30C-56,-42 -30,-42 -10,-30Z','#eef4fa'))
 +pa('M0,-14C12,-14 16,-4 26,4C46,12 46,40 30,54C18,64 -18,64 -30,54C-46,40 -46,12 -26,4C-16,-4 -12,-14 0,-14Z',R2('#ffffff','#dbe4ee','#a9b7c8'))+ey(-35,1)+ey(35,-1)
 +(t?li('M-54,-32Q-36,-38 -20,-30M52,-44Q36,-54 20,-42','#1a2030',5.5):s?li('M-52,-30Q-36,-40 -20,-44M52,-30Q36,-40 20,-44','#1a2030',5.5):li('M-52,-38Q-36,-50 -20,-40M52,-38Q36,-50 20,-40','#1a2030',5.5))
 +pa('M-13,8Q0,-2 13,8Q13,20 0,23Q-13,20 -13,8Z',R2('#4a4f60','#12151f'),'#0c0e16',2)+li('M-7,8q3,-3 8,-3','#fff',2.6,.7)
 +(m=='h'?pa('M-22,29Q0,37 22,29Q18,54 0,54Q-18,54 -22,29Z','#7d1f2c',st,3.5)+pa('M-12,46Q0,38 12,46Q7,53 0,53Q-7,53 -12,46Z','#ff8f8f'):t?li('M0,23V32M-4,42Q6,36 16,41',st,4):li('M0,23V31M-16,46Q0,34 16,46',st,4))
 +mir(el(-66,24,14,9,'#ff9db0').replace('/>',' opacity=".6"/>'))
 +(s?pa('M72,-52q13,20 0,28q-13,-8 0,-28z','#7cc4f2','#2f7fb8',2.5):'');
 const hood=L2('#ffd65c','#f0a01f'),hs='#7a4a06',pw=(x,y,r)=>at(x,y,el(0,0,22,18,f,st,4.5)+li('M-7,4v9M2,5v9M11,3v8',st,3.5),r);
 return pa('M-104,300C-112,200 -96,120 -52,100H52C96,120 112,200 104,300Z',hood,hs,6)+pa('M-58,104Q0,150 58,104Q40,72 0,72Q-40,72 -58,104Z',R2('#ffe49a','#e99a1c'),hs,5)
 +li('M-22,128v34M22,128v34','#fff6df',6)+mir(pa('M-84,132C-124,160 -130,214 -96,238L-52,222C-70,204 -70,176 -56,154Z',hood,hs,6))
 +`<g transform="translate(0,222) rotate(-3)">`+pa('M-74,-44H74V52H-74Z',L2('#31c3b3','#148a7e'),'#0c4b45',6)+pa('M-62,-44H-50V52H-62Z','#0f6f66')+pa('M-34,-24H58V6H-34Z','#fff','#0c4b45',3)+`<text x="12" y="-1" text-anchor="middle" style="font:800 23px Rubik,Nunito,sans-serif" fill="#10262f">КРОК 1</text>`+li('M-30,26H50','#8ff0e2',5,.7)+`</g>`+pw(-76,226,16)+pw(76,222,-16)+at(0,2,hd,t?-5:0,1.14)})}

/* Знак EFM (23.12.2026): товсті літери-наліпки, M — удар серця. Потрібна бібліотека night/heroes.js (H, L2, R2, pa, el, li, capy2) */
const INK='#10262f';
const LT={E:['M88,0H0V150H88M0,75H74',130],F:['M88,0H0V150M0,75H72',124],M:['M0,150L20,4L56,104L92,4L112,150',152]};
// letters(колір кожної літери [світлий, темний], w — товщина, o — темний кант)
const ARC={E:[6,-12],F:[0,8],M:[-6,-12]};
function letters(cols=[['#ffe27a','#ffb51f'],['#ffffff','#d5e6ee'],['#7dfab4','#17b86b']],w=42,o=22,arc=0){return H(()=>{let x=0,a=`<path d="M70,${arc?84:96}H380" stroke="${INK}" stroke-width="96" stroke-linecap="round"/>`,b='',c='',d='';
 'EFM'.split('').forEach((k,i)=>{const [p,W]=LT[k],T=`translate(${x+W/2},${96+(arc?ARC[k][1]:0)}) rotate(${arc?ARC[k][0]:0}) translate(${21-W/2},-75)`,q=p,S=(s,sw,ex='')=>`<path d="${q}" transform="${T}" fill="none" stroke="${s}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${ex}/>`;
  a+=`<g transform="translate(0,14)">${S(INK,w+o*2)}</g>`;b+=S(INK,w+o*2);
  const id='lt'+i+hx(cols[i].join(''));DF[id]=`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="-21" x2="0" y2="171"><stop offset="0" stop-color="${cols[i][0]}"/><stop offset="1" stop-color="${cols[i][1]}"/></linearGradient>`;c+=S(`url(#${id})`,w);
  d+=k=='M'?'':`<path d="${k=='E'?'M4,-9H80':'M4,-9H80M4,66H64'}" transform="${T}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`;x+=W+22});
 const cp='cpE'+w,ET=`translate(65,${96+(arc?ARC.E[1]:0)}) rotate(${arc?ARC.E[0]:0}) translate(-44,-75)`;DF[cp]=`<clipPath id="${cp}"><rect x="41" y="40" width="80" height="80"/></clipPath>`;
 const pill=`<g transform="${ET}"><g clip-path="url(#${cp})"><path d="M20,75H74" stroke="#ff5442" stroke-width="${w}" stroke-linecap="round"/><path d="M48,66H66" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/></g><path d="M41,${75-w/2}v${w}" stroke="${INK}" stroke-width="6"/></g>`;
 return a+b+c+pill+d})}
const LW=130+22+124+22+152;   // ширина слова
// голова Капі для аватарки: ширша й більша за capy2, та сама манера (шапочка з хрестом, мандарин). m: 'w' підморгує, 'h' усміхнений, 'o' дивиться
function capyAv(m='w'){return H(()=>{const st='#4a2710',f=R2('#e6b07a','#bd7d47','#8a5229');
 const op=(x,sg)=>eye(x,-66,27,{ir:['#a06a34','#3c1f0a'],pu:.62,lx:-2,ly:3,lid:.16,tilt:sg*7,sk:'#cf935d',lc:st}),cl=x=>shut(x,-60,24,1,st,11);
 return pa('M-150,190C-150,120 -110,92 -66,84H66C110,92 150,120 150,190Z',R2('#ffffff','#cfe0e8'),'#22414e',8)+mir(el(-104,-104,28,25,R2('#c08250','#8a5229'),st,8)+el(-104,-101,13,12,'#6b3a18'))
 +pa('M0,-132C66,-132 108,-110 118,-64C126,-34 144,-18 146,20C148,76 98,112 0,112C-98,112 -148,76 -146,20C-144,-18 -126,-34 -118,-64C-108,-110 -66,-132 0,-132Z',f,st,9)
 +pa('M0,-40C62,-42 110,-22 118,20C122,68 80,98 0,98C-80,98 -122,68 -118,20C-110,-22 -62,-42 0,-40Z',R2('#f3cd9f','#cf955d'),'#9a5f33',5)
 +pa('M-62,-28Q0,-52 62,-28Q70,10 0,14Q-70,10 -62,-28Z',R2('#6e4327','#36190b'),st,6)+el(-29,-10,11,8,'#160a04')+el(29,-10,11,8,'#160a04')+li('M-42,-32q14,-7 32,-7','#c99a74',6,.8)
 +li('M0,14V38M-46,34Q-23,62 0,38Q23,62 46,34',st,9)+pa('M-13,45h12v18h-12zM1,45h12v18h-12z','#fff',st,4)
 +`<g fill="#a8703e">${[[-80,28],[-68,48],[-92,46],[80,28],[68,48],[92,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`
 +(m=='o'?op(-78,1)+op(78,-1):m=='w'?cl(-78)+op(78,-1):cl(-78)+cl(78))
 +mir(el(-116,-6,19,13,'#ff8f6b')).replace(/<ellipse/g,'<ellipse opacity=".55"')
 +pa('M-88,-112Q-82,-174 0,-176Q82,-174 88,-112Q0,-142 -88,-112Z',R2('#ffffff','#d3e4ec'),'#22414e',8)+`<circle cy="-147" r="20" fill="#19a39c"/><path d="M0,-159v24M-12,-147h24" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`
 +el(0,-205,38,35,R2('#ffd277','#ff9b21','#d9660a'),'#8a3c06',8)+pa('M4,-238Q34,-272 62,-252Q42,-226 4,-238Z',R2('#a6e07a','#3f9a3c'),'#1f5a22',6)+li('M-18,-214q5,-11 16,-12','#fff',7,.85)})}
const paw1=()=>H(()=>el(0,0,48,40,R2('#dba56c','#a86a3a'),'#4a2710',8)+li('M-16,8v19M3,10v19M21,7v17','#4a2710',6));
const paws=(dx,y,k=1)=>[-dx,dx].map(x=>H(()=>at(x,y,el(0,0,40,33,R2('#dba56c','#a86a3a'),'#4a2710',7)+li('M-13,6v16M3,8v16M18,5v14','#4a2710',5),0,k))).join('');
const bg=(a,b)=>H(()=>`<rect x="-512" y="-512" width="1024" height="1024" fill="${R2(a,b)}"/>`);
const pulse=(y,c,w=16,o=1)=>`<path d="M-520,${y}H-300l26,-60l34,120l30,-60H520" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${o}"/>`;
const rays=(c,o)=>{let s='';for(let i=0;i<12;i++){const a=i*30*Math.PI/180,b=a+.26;s+=`M0,0L${(900*Math.cos(a)).toFixed(0)},${(900*Math.sin(a)).toFixed(0)}L${(900*Math.cos(b)).toFixed(0)},${(900*Math.sin(b)).toFixed(0)}Z`}return `<path d="${s}" transform="translate(0,-60)" fill="${c}" opacity="${o}"/>`};
const word=(y,k,cols,w,o,arc=0)=>`<g transform="translate(${-LW/2*k},${y}) scale(${k})">${letters(cols,w,o,arc)}</g>`;
const body=(m,cols)=>`<ellipse cy="400" rx="300" ry="46" fill="#04181c" opacity=".28"/>`+at(0,-8,capyAv(m),0,1.8)+word(146,1.27,cols,42,22,1)+at(-206,146,paw1(),14)+at(206,146,paw1(),-14);
const AV={
 a:()=>bg('#38c4b0','#0b4a4d')+rays('#fff',.07)+body('w'),
 a2:()=>bg('#38c4b0','#0b4a4d')+rays('#fff',.07)+body('h'),
 a3:()=>bg('#38c4b0','#0b4a4d')+rays('#fff',.07)+body('o'),
 b:()=>bg('#24586c','#081a22')+rays('#7fe9ff',.05)+body('w'),
 c:()=>bg('#ffe58a','#f7a31b')+rays('#fff',.18)+body('w',[['#ffffff','#dcebf1'],['#ffffff','#dcebf1'],['#7dfab4','#17b86b']]),
 // лише знак — для вкладки браузера й інших дрібних місць
 e:()=>bg('#24586c','#081a22')+word(-150,1.72)+H(()=>at(-6,-196,el(0,0,64,58,R2('#ffd277','#ff9b21','#d9660a'),'#8a3c06',11)+pa('M8,-56Q56,-112 102,-78Q68,-38 8,-56Z',R2('#a6e07a','#3f9a3c'),'#1f5a22',9)+li('M-30,-16q8,-18 26,-20','#fff',11,.8))),
};

return {capy:capy2,owl:owl2,kro:krokus,av:capyAv,adr:adr2,ryat:ryatyk,sonya:sonya,atro:atro2,morfi:morfi,letters:letters}})();
/* Власні іконки тренажера (23.12.2026): 32×32, темний контур var(--ol), кольори бренду EFM. Емодзі в тексті сторінки замінюються на них самі (ICM). */
var ICO=(function(){var Y='#ffcf3f',O='#ff9b21',R='#ff5442',G='#2fcf86',T='#1fa79b',B='#4fb6ec',P='#8b6cf0',W='#fff';
 function p(d,f,x){return '<path d="'+d+'"'+(f?' fill="'+f+'"':'')+(x||'')+'/>'}
 function c(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(f||'none')+'"'+(e||'')+'/>'}
 function r(x,y,w,h,q,f,e){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+(f||'none')+'"'+(e||'')+'/>'}
 function two(d,col,w,k){return p(d,'none',' stroke-width="'+(w+(k||3.8))+'"')+p(d,'none',' stroke="'+col+'" stroke-width="'+w+'"')}
 var N=' stroke="none"',HL=' stroke="#fff" stroke-width="2" opacity=".75"';
 return {
 pill:'<g transform="rotate(-45 16 16)">'+r(3,9.3,26,13.4,6.7,W)+p('M16,9.300H9.700a6.700,6.700 0 0 0 0,13.400H16Z',R)+p('M9,13h4',0,HL)+'</g>',
 heart:p('M16,27.500C7,21 3.500,16.500 3.500,11.500A6.400,6.400 0 0 1 16,9a6.400,6.400 0 0 1 12.500,2.500C28.500,16.500 25,21 16,27.500Z',R)+p('M6.500,16H11l2,-4.500l3.500,8l2.200,-3.500h6.800','none',' stroke="#fff" stroke-width="2.300"'),
 scope:two('M12,26.500c8,0 12,-4 12,-9.500c0,-4 -2,-6.500 -5,-7.500',B,2.6)+p('M6,28.300h20')+p('M5.500,22.500h10')+'<g transform="rotate(24 15 10)">'+r(11.3,4,7.4,13,2,W)+r(10.3,2,9.4,4.6,1.8,P)+r(13,17,4,3.6,1,P)+'</g>',
 dna:p('M12,6.500h8M13,11h6M13,21h6M12,25.500h8','none',' stroke-width="2"')+two('M22,3c0,7 -12,7 -12,13S22,22 22,29','#ff8fa3',2.6)+two('M10,3c0,7 12,7 12,13S10,22 10,29',B,2.6),
 bolt:p('M18.500,2.500L6,18h8l-2,11.500L26,13h-8.500Z',Y)+p('M16,8l-5,6.500',0,HL),
 bone:'<g transform="rotate(-45 16 16)">'+p('M9.500,12.600a3.900,3.900 0 1 0 -5.300,3.400a3.900,3.900 0 1 0 5.300,3.400h13a3.900,3.900 0 1 0 5.300,-3.400a3.900,3.900 0 1 0 -5.300,-3.400Z','#fff6df')+'</g>',
 cell:c(16,16,12.6,'#ffa9bd')+c(14.5,15,5.6,P)+c(12.8,13.2,1.5,W,N)+c(23,21,1.7,W,N)+c(20.5,8.7,1.5,W,N)+c(9,23.300,1.5,W,N),
 virus:p('M16,2.800v5M16,24.200v5M2.800,16h5M24.200,16h5M6.700,6.700l3.500,3.500M21.800,21.800l3.500,3.500M6.700,25.300l3.500,-3.500M21.800,10.200l3.500,-3.500','none',' stroke-width="3"')+c(16,16,8.6,'#6fd64f')+c(13,14,1.8,'#2f8f2a',N)+c(19,17.500,2.1,'#2f8f2a',N)+c(14.500,20,1.4,'#2f8f2a',N),
 flask:p('M12.500,4v8L5.500,24.500A3,3 0 0 0 8,29h16a3,3 0 0 0 2.500,-4.500L19.500,12V4Z','#eefaff')+p('M9.200,20h13.600l2.600,4.700a2.200,2.200 0 0 1 -1.900,3.200H8.500a2.200,2.200 0 0 1 -1.900,-3.200Z',P,N)+p('M10.500,4h11')+c(13,24,1.3,W,N)+c(18,22.500,1,W,N),
 en:p('M6.500,4.500h19a3.500,3.500 0 0 1 3.500,3.500v11a3.500,3.500 0 0 1 -3.500,3.500H15.500l-6,5.500v-5.500h-3a3.500,3.500 0 0 1 -3.500,-3.500V8a3.500,3.500 0 0 1 3.500,-3.500Z',B)+'<text x="16" y="17.800" text-anchor="middle" stroke="none" fill="#fff" style="font:800 11.500px Rubik,sans-serif">EN</text>',
 books:r(5,20.500,22,7.500,2.2,T)+r(7,13,20,7.500,2.2,Y)+r(4.500,5.500,21,7.500,2.2,R)+p('M20.500,5.500v7.500M22,13v7.500M9.500,20.500v7.500','none',' stroke-width="1.800"'),
 cap:p('M8,14v7.500c0,3.500 16,3.500 16,0V14','#5b45b8')+p('M16,5L30,12L16,19L2,12Z',P)+p('M27.500,13.300V21')+c(27.5,23,2.3,Y),
 dice:'<g transform="rotate(-9 16 16)">'+r(5,5,22,22,6.5,W)+c(11,11,2.2,R,N)+c(21,21,2.2,R,N)+c(16,16,2.2,R,N)+c(21,11,2.2,R,N)+c(11,21,2.2,R,N)+'</g>',
 target:c(16,16,12.6,W)+c(16,16,8.3,R)+c(16,16,3.6,Y),
 star:p('M16,3l4,8.300l9.200,1.300l-6.700,6.400l1.600,9.100L16,23.800l-8.100,4.300l1.600,-9.100L2.800,12.600L12,11.300Z',Y),
 chart:r(4.500,17,6.500,11,2,B)+r(12.700,10.500,6.500,17.500,2,Y)+r(21,4,6.500,24,2,G),
 share:p('M29,4L3,14.500l8,3.500l3,9l4.500,-5.500l6.500,4.500Z',B)+p('M29,4L11,18l3,9l1,-7Z',W),
 gem:p('M9,5h14l6,8L16,28.500L3,13Z','#7fe3ff')+p('M3,13h26M9,5l3,8l4,15l4,-15l3,-8M12,13l4,-8l4,8','none',' stroke-width="1.500"'),
 moon:p('M26,20.500A12,12 0 1 1 13,4.500A9.700,9.700 0 0 0 26,20.500Z',Y)+p('M24,5v5M21.500,7.500h5','none',' stroke="#fff" stroke-width="2"'),
 cup:p('M9.500,7H4.500c0,5 1.500,7.500 5.500,8M22.500,7h5c0,5 -1.500,7.500 -5.500,8')+p('M9,4.500h14v8.500a7,7 0 0 1 -14,0Z',Y)+p('M16,20v4')+p('M11,28.300h10l-1.500,-4.300h-7Z',O)+p('M12.500,8v4',0,HL),
 cal:r(4,6.5,24,21.5,4.5,W)+p('M4,13.500V11A4.500,4.500 0 0 1 8.500,6.500h15A4.500,4.500 0 0 1 28,11v2.500Z',R)+p('M10.500,3.500v5M21.500,3.500v5')+[10.5,16,21.5].map(function(x){return c(x,18.3,1.5,'var(--ol)',N)+(x<20?c(x,23.300,1.5,'var(--ol)',N):'')}).join(''),
 loop:two('M6,14.500A10.300,10.300 0 0 1 23,8.500',G,2.8)+p('M28,5v9h-9Z',G)+two('M26,17.500A10.300,10.300 0 0 1 9,23.500',G,2.8)+p('M4,27v-9h9Z',G),
 note:r(5,3.5,19,25,4,W)+p('M9.500,10h10M9.500,15h7M9.500,20h4','none',' stroke-width="2"')+p('M17,24.500l1,-4.500l8.500,-8.500l3.500,3.500l-8.500,8.500Z',Y),
 flame:p('M16.500,2.500c1,6 9,9 9,17a9.500,9.500 0 0 1 -19,0c0,-4.500 2,-6.500 3.700,-9.500c1,2 1.800,3 2.800,3.500c.3,-4 1,-8 3.500,-11Z','#ff7a2e')+p('M16.500,16.500c.500,3 4,3.800 4,7.300a4.300,4.300 0 0 1 -8.600,0c0,-3 3.300,-4 4.600,-7.300Z',Y,N),
 puzzle:p('M4.500,10h5.700a3.700,3.700 0 1 1 7,0H23v5.700a3.700,3.700 0 1 1 0,7V28H4.500Z',O)+p('M8,14v5',0,HL),
 snow:two('M16,3.500v25M5.200,9.750l21.600,12.500M26.800,9.750L5.200,22.250M12.500,5.500L16,9l3.500,-3.500M12.500,26.500L16,23l3.500,3.500M5,14.500l4.700,-1.500l-1,-4.500M27,17.500l-4.700,1.500l1,4.500M27,14.500l-4.700,-1.500l1,-4.500M5,17.500l4.700,1.500l-1,4.500','#9fe0ff',2.2,3),
 check:c(16,16,12.6,G)+p('M10,16.500l4.300,4.500l8,-9','none',' stroke="#fff" stroke-width="3.400"'),
 bell:p('M12.300,25a3.700,3.700 0 0 0 7.400,0',O)+p('M16,3.500a8.700,8.700 0 0 1 8.700,8.700c0,6.300 2.800,8.300 2.800,11.300H4.500c0,-3 2.800,-5 2.800,-11.300A8.700,8.700 0 0 1 16,3.500Z',Y)+p('M12,9.500c-1,1.500 -1,3 -1,5',0,HL),
 swords:two('M6,5L22,21','#e8f1f5',2.8)+two('M26,5L10,21','#e8f1f5',2.8)+two('M17.500,25.500l8,-8',Y,2.4)+two('M14.500,25.500l-8,-8',Y,2.4)+two('M23.500,22.500l4,4M8.500,22.500l-4,4',R,2.6),
 pic:r(3.5,6,25,20.5,4.5,'#c9eeff')+c(11,12.500,2.6,Y)+p('M4,22.500l7,-6l5,4.300l5,-6l7,7.500v1.700a2.500,2.500 0 0 1 -2.500,2.500H6.500a2.500,2.500 0 0 1 -2.500,-2.500Z',G),
 disk:p('M7.500,4H22l6,6v14.500a3.500,3.500 0 0 1 -3.500,3.500h-17A3.500,3.500 0 0 1 4,24.500v-17A3.500,3.500 0 0 1 7.500,4Z',B)+r(9.5,17,13,11,1.5,W)+r(10.5,4,9,7,1.2,'#dfeaf0'),
 lens:two('M20.500,20.500L27.500,27.500',O,3.4)+c(13.5,13.5,9.4,'#d9f4ff')+p('M9,13a4.800,4.800 0 0 1 4.300,-4.500',0,HL),
 film:r(3.5,7,25,19,5,P)+p('M13,12v9l8,-4.500Z',W),
 gift:r(5,14,22,14.5,2.5,R)+r(3.5,9,25,6.5,2,'#ff7a6b')+r(13.5,9,5,19.5,0,Y)+p('M16,9C10,9 8,3.500 12,3.500S16,9 16,9S16,3.500 20,3.500S22,9 16,9Z',Y),
 phone:r(8.5,2.8,15,26.4,4,'#24404c')+r(11,6.5,10,16.5,1.5,'#9fe0ff',' stroke-width="1.200"')+c(16,26,1.1,W,N),
 brain:p('M15.500,6C12,2.500 6.500,5 7,9.500C3,11 3,16.500 6,18C5,23 10,26.500 13.500,24c1,2 2,2.500 2.500,2.500s1.500,-.5 2.500,-2.500C22,26.500 27,23 26,18c3,-1.500 3,-7 -1,-8.500C25.500,5 20,2.500 16.500,6Z','#ff9fb6')+p('M16,6.500V26M11,10.500c2,0 3,1 3,3M21,10.500c-2,0 -3,1 -3,3M9.500,18c2,-.5 3.500,0 4,2M22.500,18c-2,-.5 -3.500,0 -4,2','none',' stroke-width="1.700"'),
 clock:c(16,17,11.6,W)+p('M16,10.500V17l4.500,3')+p('M13,3h6','none',' stroke-width="3"'),
 warn:p('M16,4L29.500,27h-27Z',Y)+p('M16,12.500v6.500','none',' stroke-width="2.800"')+c(16,23,1.6,'var(--ol)',N),
 open:p('M16,8C13,5.500 8,5 3.500,6v19C8,24 13,24.500 16,27c3,-2.500 8,-3 12.500,-2V6C24,5 19,5.500 16,8Z',W)+p('M16,8v19M7.500,11.500c2,-.3 4,0 5.500,.7M7.500,16.500c2,-.3 4,0 5.500,.7M24.500,11.500c-2,-.3 -4,0 -5.500,.7M24.500,16.500c-2,-.3 -4,0 -5.500,.7','none',' stroke-width="1.800"'),
 plane:p('M28.500,4.500L3.500,14.500l7.500,3.300L14,26l4.200,-5l6.800,4.500Z',W,N),
 orange:c(16,18.500,10.4,O)+p('M17,8.500C18.500,4 24,2.500 27.500,5C25,9 20.500,10.500 17,8.500Z','#6fcf4f')+p('M10.500,16a6,6 0 0 1 4,-4',0,HL),
 anti:two('M16,29V17.500M16,17.500L7.500,7M16,17.500L24.500,7',P,4.2)+two('M4.500,11.500L2.800,9.500M27.500,11.500L29.200,9.500',Y,2.6),
 syr:'<g transform="rotate(45 16 16)">'+p('M16,24.500v6')+p('M13.500,22h5v3h-5Z',O)+r(11,8.5,10,13.5,2,'#eefaff')+r(12.3,13.500,7.4,7.4,1,G,N)+p('M16,8.500V3.500M12.500,2.800h7M9,8.500h14')+'</g>',
 pin:p('M16,29.500V20')+p('M10,4h12l-1.500,3v6l4,4.500v2.500h-17v-2.500l4,-4.500V7Z',R),
 down:p('M4,4.500v23.500h24')+two('M8.500,10l6,6l4,-3.500l7,8',R,2.8)+p('M27.500,24v-7.500l-7.500,7.500Z',R),
 play:p('M9,5.500l17,10.500l-17,10.500Z','currentColor',' stroke="currentColor" stroke-width="3"'),
 pause:p('M11,7v18M21,7v18','none',' stroke="currentColor" stroke-width="6"'),
 stop:r(7.500,7.500,17,17,4,'currentColor',N),
 sqo:r(4,4,24,24,7,O)+p('M16,9.500v8','none',' stroke="#fff" stroke-width="3.400"')+c(16,22.300,1.9,W,N),
 sqg:r(4,4,24,24,7,G)+p('M10.500,16.500l4,4l7.500,-8.500','none',' stroke="#fff" stroke-width="3.200"'),
 sqr:r(4,4,24,24,7,R)+p('M11.500,11.500l9,9M20.500,11.500l-9,9','none',' stroke="#fff" stroke-width="3.200"'),
 sqe:r(4,4,24,24,7,'var(--card)',' stroke="var(--line)" stroke-width="2.400"'),
 sqx:r(4,4,24,24,7,'var(--line)',N)+p('M12,12l8,8M20,12l-8,8','none',' stroke="var(--mut)" stroke-width="2.800"'),
 sqt:r(4,4,24,24,7,Y)+c(16,16,4,'var(--ol)',N),
 sqs:r(4,4,24,24,7,'#4a9be8')+p('M16,9v14M10,12.500l12,7M22,12.500l-12,7','none',' stroke="#fff" stroke-width="2.600"')}})();
var ICM={'💊':'pill','🫀':'heart','🔬':'scope','🧬':'dna','⚡':'bolt','🦴':'bone','🧫':'cell','🦠':'virus','🧪':'flask','🇬🇧':'en','📚':'books','🎓':'cap','🎲':'dice','🎯':'target','⭐':'star','📊':'chart','📤':'share','💎':'gem','🌙':'moon','🏆':'cup','📅':'cal','🔁':'loop','📝':'note','🔥':'flame','🧩':'puzzle','❄':'snow','✅':'check','🔔':'bell','⚔':'swords','🖼':'pic','💾':'disk','🔍':'lens','🎬':'film','🎁':'gift','📲':'phone','🧠':'brain','⏱':'clock','⚠':'warn','📖':'open','✈':'plane','🟩':'sqg','🟥':'sqr','⬜':'sqe','❌':'sqx','🔹':'sqt','🟧':'sqo','📌':'pin','📉':'down','▶':'play','⏸':'pause','⏹':'stop','☑':'check','🆓':'gift','💪':'star','🙂':'check','🤝':'swords'};
var EMR=new RegExp('('+Object.keys(ICM).sort(function(a,b){return b.length-a.length}).join('|')+')\\uFE0F?','g');
function em(h){return String(h).replace(/(^|>)([^<]+)/g,function(m,a,t){return a+t.replace(/(\d) %/g,'$1\u00a0%').replace(EMR,function(x,e){return icon(ICM[e],'e')})})}   // емодзі в тексті → наші іконки (атрибути не чіпаємо)
function icon(n,cl){return '<svg class="i'+(cl?' '+cl:'')+' i-'+n+'" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
function sprite(){return '<svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">'+Object.keys(ICO).map(function(k){return '<symbol id="i-'+k+'" viewBox="0 0 32 32"><g fill="none" stroke="var(--ol)" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">'+ICO[k]+'</g></symbol>'}).join('')+'</svg>'}
