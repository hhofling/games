/* Dockbyn: allt som ritas. Dockor, kläder, djur och möbler är egna SVG-bilder.
   DB_FIG.docka(d)  ritar en docka i rutan 0..200 x 0..300 (fötterna vid y=300)
   DB_FIG.SAKER     saker man kan bygga med, origo mitt på golvet under saken, y uppåt är negativt
   DB_FIG.DJUR      djuren, samma origo som sakerna */
(function(){
'use strict';
const FARGER=['#e8453c','#ff8a3d','#ffcf3f','#7ac943','#2f9e6e','#38b6c9','#3f7fe0','#27457f','#8a5bd6','#ff7eb6','#d63384','#a9714b','#ffffff','#a8b3bd','#3b3f4a','#ffd9b8'];
const HUD=['#ffe0cc','#fbcfae','#eab38a','#c98a5e','#9a6240','#6b4229'];
const HARF=['#2c2327','#5b3a29','#8f5a33','#c98b3f','#f2cf6b','#d9572b','#b9bec6','#ff7eb6','#5aa9f0','#7ac96b'];
const OGON=['#4a2f22','#2f6fb5','#3b8a53','#6f7680'];
const lang=h=>h.length===4?'#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]:h;
function mork(h,f=.72){h=lang(h);const n=parseInt(h.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v*f).toString(16).padStart(2,'0')).join('');}
function ljus(h,f=.45){h=lang(h);const n=parseInt(h.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(255-v)*f).toString(16).padStart(2,'0')).join('');}
const st=(f,w=2.5)=>`fill="${f}" stroke="${f[0]==='#'?mork(f):'none'}" stroke-width="${w}" stroke-linejoin="round"`;
const R=(x,y,w,h,f,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${st(f)}/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" ${st(f)}/>`;
const E=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${st(f)}/>`;
const P=(d,f,w)=>`<path d="${d}" ${st(f,w)}/>`;
const L=(d,f,w=4)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const lem=(d,f,w)=>L(d,mork(f),w+4)+L(d,f,w);
const T=(x,y,s,t,f='#fff',v=700)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${v}" text-anchor="middle" fill="${f}" font-family="Fredoka,Trebuchet MS,sans-serif">${t}</text>`;
const hjarta=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 6 C-14 -4 -8 -14 0 -7 C8 -14 14 -4 0 6Z" fill="${f}"/>`;
const stjarna=(x,y,r,f)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1);}return `<path d="${d}Z" fill="${f}"/>`;};
const blomma=(x,y,r,f)=>{let s='';for(let i=0;i<5;i++){const a=i*1.2566;s+=`<circle cx="${(x+r*Math.cos(a)).toFixed(1)}" cy="${(y+r*Math.sin(a)).toFixed(1)}" r="${r*.72}" fill="${f}"/>`;}return s+`<circle cx="${x}" cy="${y}" r="${r*.6}" fill="#ffcf3f"/>`;};

/* ---------- Kläder ---------- */
const BAL='M78 140 Q100 131 122 140 L126 208 Q100 214 74 208Z';
const TOPP={
  tshirt:{n:'T-shirt',arm:'kort',x:()=>''},
  hjarta:{n:'Hjärttröja',arm:'lang',x:c=>hjarta(100,172,1.5,c==='#ffffff'?'#e8453c':'#fff')},
  randig:{n:'Randig tröja',arm:'lang',x:()=>[156,172,188,203].map(y=>L(`M78 ${y} Q100 ${y+5} 122 ${y}`,'#ffffffcc',6)).join('')},
  stjarna:{n:'Stjärntröja',arm:'kort',x:c=>stjarna(100,172,16,c==='#ffcf3f'?'#e8453c':'#ffcf3f')},
  linne:{n:'Linne',arm:'ingen',x:()=>L('M88 139 Q100 152 112 139','#ffffffaa',4)},
  skjorta:{n:'Skjorta',arm:'lang',x:c=>P('M84 137 L100 150 L116 137 L110 158 L100 150 L90 158Z',ljus(c),2)+[168,182,196].map(y=>`<circle cx="100" cy="${y}" r="2.6" fill="${mork(c,.5)}"/>`).join('')},
  luva:{n:'Luvtröja',arm:'lang',x:c=>P('M78 142 Q100 160 122 142 Q118 130 100 130 Q82 130 78 142Z',mork(c,.88),2)+L('M93 152 V168 M107 152 V168','#fff',3)+P('M86 188 H114 L118 204 H82Z',mork(c,.88),2)},
  fotboll:{n:'Fotbollströja',arm:'kort',x:c=>L('M88 138 L100 150 L112 138','#fff',4)+T(100,190,30,'10',c==='#ffffff'?'#27457f':'#fff')}
};
const NEDRE={
  byxor:{n:'Byxor',ben:'lang'},
  jeans:{n:'Hängselbyxor',ben:'lang',bal:c=>P('M84 166 H116 L122 210 H78Z',c)+L('M86 168 L83 142 M114 168 L117 142',c,6)+C(87,170,2.5,'#ffcf3f')+C(113,170,2.5,'#ffcf3f')},
  shorts:{n:'Shorts',ben:'kort'},
  kjol:{n:'Kjol',ben:'',kjol:c=>P('M75 194 L62 244 Q100 256 138 244 L125 194Z',c)+L('M88 206 L82 244 M100 206 V248 M112 206 L118 244',mork(c,.86),2.5)},
  tyll:{n:'Tyllkjol',ben:'',kjol:c=>P('M75 194 Q50 218 50 240 Q62 252 74 242 Q86 256 100 246 Q114 256 126 242 Q138 252 150 240 Q150 218 125 194Z',ljus(c,.35))+[[76,226],[100,222],[124,226],[90,238],[112,238]].map(p=>stjarna(p[0],p[1],4.5,'#fff')).join('')},
  blomkjol:{n:'Blomkjol',ben:'',kjol:c=>P('M75 194 L56 250 Q100 264 144 250 L125 194Z',c)+[[78,232],[100,218],[122,232],[100,246]].map(p=>blomma(p[0],p[1],5,'#fff')).join('')}
};
const HEL={
  klanning:{n:'Klänning',arm:'kort',kjol:c=>P(BAL,c)+P('M76 186 L58 248 Q100 262 142 248 L124 186 Q100 194 76 186Z',c)+L('M76 187 Q100 195 124 187',ljus(c),6)},
  prick:{n:'Prickig klänning',arm:'ingen',kjol:c=>P(BAL,c)+P('M76 184 L56 250 Q100 264 144 250 L124 184 Q100 190 76 184Z',c)+[[88,154],[110,162],[92,176],[76,214],[98,206],[122,214],[84,238],[108,236],[130,240]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#fff"/>`).join('')},
  prinsess:{n:'Prinsess\u00adklänning',arm:'puff',kjol:c=>P('M76 184 Q42 236 38 284 Q100 300 162 284 Q158 236 124 184Z',c)+P('M88 190 Q74 240 76 291 Q100 296 124 291 Q126 240 112 190Z',ljus(c,.55),2)+P(BAL,c)+hjarta(100,160,1.1,'#ffcf3f')+L('M78 187 Q100 195 122 187','#ffcf3f',5)},
  hjalte:{n:'Superhjälte',arm:'lang',ben:'lang',mantel:1,kjol:c=>P(BAL,c)+stjarna(100,166,18,'#ffcf3f')+L('M76 202 Q100 210 124 202','#ffcf3f',8)},
  pyjamas:{n:'Pyjamas',arm:'lang',ben:'lang',kjol:c=>P(BAL,ljus(c,.3))+[[90,158],[110,170],[90,186],[112,196]].map(p=>stjarna(p[0],p[1],6,'#fff')).join('')},
  dino:{n:'Dinosaurie',arm:'lang',ben:'lang',luva:1,kjol:c=>P(BAL,c)+E(100,180,17,26,ljus(c,.6))},
  rymd:{n:'Rymddräkt',arm:'lang',ben:'lang',vit:1,kjol:c=>P(BAL,'#f3f6f9')+R(84,160,32,22,c,5)+C(92,171,4,'#e8453c')+C(104,171,4,'#7ac943')+L('M76 202 Q100 210 124 202',c,6)}
};
const JACKA={
  '':{n:'Ingen'},
  kofta:{n:'Kofta',lang:1,x:c=>P('M78 140 Q86 134 91 134 L93 210 L73 208Z',c)+P('M122 140 Q114 134 109 134 L107 210 L127 208Z',c)},
  regn:{n:'Regnjacka',lang:1,x:c=>P('M77 139 Q100 130 123 139 L132 220 Q100 228 68 220Z',c)+L('M100 140 V223',mork(c),3)+[156,178,200].map(y=>C(106,y,3,'#fff')).join('')},
  vinter:{n:'Vinterjacka',lang:1,x:c=>P('M75 139 Q100 128 125 139 L131 214 Q100 224 69 214Z',c)+L('M72 164 Q100 172 128 164 M71 188 Q100 196 129 188',mork(c,.85),3)+L('M80 138 Q100 150 120 138','#fff',11)},
  mantel:{n:'Mantel',mantel:1,x:c=>L('M82 141 Q100 152 118 141',c,6)+C(100,148,4,'#ffcf3f')}
};
const SKOR={
  gympa:{n:'Gympaskor',s:(x,c)=>E(x,290,14,9,c)+L(`M${x-12} 296 H${x+12}`,'#fff',4)},
  stovlar:{n:'Stövlar',s:(x,c)=>R(x-10,262,20,30,c,5)+E(x,291,14,8,c)},
  ballerina:{n:'Ballerinaskor',s:(x,c)=>E(x,292,12,7,c)+L(`M${x-8} 284 L${x+8} 278 M${x+8} 284 L${x-8} 278`,c,3)},
  sandal:{n:'Sandaler',hud:1,s:(x,c)=>L(`M${x-11} 297 H${x+11}`,mork(c),5)+L(`M${x-9} 290 Q${x} 280 ${x+9} 290`,c,5)},
  kanin:{n:'Kanintofflor',s:(x,c)=>E(x-5,279,3.5,9,c)+E(x+5,279,3.5,9,c)+E(x,291,14,9,c)+`<circle cx="${x-4}" cy="290" r="1.6" fill="#333"/><circle cx="${x+4}" cy="290" r="1.6" fill="#333"/>`},
  '':{n:'Barfota',hud:1,s:()=>''}
};
const HATT={
  '':{n:'Ingen',s:()=>''},
  keps:{n:'Keps',s:c=>P('M54 60 Q56 24 100 24 Q144 24 146 60 Q100 50 54 60Z',c)+P('M56 58 Q100 44 144 58 Q150 72 100 66 Q50 72 56 58Z',mork(c,.86))+C(100,25,4,c)},
  mossa:{n:'Mössa',s:c=>P('M52 64 Q50 16 100 16 Q150 16 148 64Z',c)+R(48,52,104,18,ljus(c,.5),9)+C(100,14,12,'#ffffff')},
  krona:{n:'Krona',s:c=>P('M66 44 L60 8 L82 26 L100 2 L118 26 L140 8 L134 44 Q100 36 66 44Z','#ffcf3f')+C(100,28,5,c)+C(78,33,4,c)+C(122,33,4,c)},
  krans:{n:'Blomsterkrans',s:c=>L('M54 58 Q100 28 146 58','#2f9e6e',7)+[[58,55],[78,44],[100,40],[122,44],[142,55]].map((p,i)=>blomma(p[0],p[1],7,i%2?'#fff':c)).join('')},
  rosett:{n:'Rosett',s:c=>P('M124 38 L100 22 Q96 38 102 54Z',c)+P('M124 38 L150 26 Q152 42 144 56Z',c)+C(124,39,7,mork(c,.88))},
  katt:{n:'Kattöron',s:c=>P('M56 48 L54 8 L86 32Z',c)+P('M144 48 L146 8 L114 32Z',c)+P('M62 38 L60 20 L76 32Z','#ffb3cf',1)+P('M138 38 L140 20 L124 32Z','#ffb3cf',1)},
  sjal:{n:'Sjal',s:c=>`<path fill-rule="evenodd" d="M100 24 Q158 24 158 90 Q160 132 136 158 Q100 172 64 158 Q40 132 42 90 Q42 24 100 24Z M100 52 Q62 52 60 88 Q62 124 100 126 Q138 124 140 88 Q138 52 100 52Z" ${st(c)}/>`},
  troll:{n:'Trollhatt',s:c=>P('M62 46 L108 -34 L138 46Z',c)+E(100,48,60,11,c)+stjarna(98,22,9,'#ffcf3f')+stjarna(110,-4,6,'#ffcf3f')},
  hjalm:{n:'Cykelhjälm',s:c=>P('M50 62 Q48 18 100 18 Q152 18 150 62 Q100 50 50 62Z',c)+L('M76 28 Q70 40 70 52 M100 24 V50 M124 28 Q130 40 130 52','#fff',5)},
  pirat:{n:'Pirathatt',s:c=>P('M44 56 Q58 8 100 10 Q142 8 156 56 Q100 34 44 56Z',c)+C(100,30,8,'#fff')+`<circle cx="97" cy="29" r="2" fill="#333"/><circle cx="103" cy="29" r="2" fill="#333"/>`}
};
const EXTRA={
  glas:{n:'Glasögon',huvud:c=>`<g fill="#ffffff55" stroke="${c==='#ffffff'?'#8a97a3':c}" stroke-width="4"><circle cx="81" cy="90" r="14"/><circle cx="119" cy="90" r="14"/><path d="M95 88 Q100 84 105 88" fill="none"/></g>`},
  sol:{n:'Solglasögon',huvud:c=>P('M64 80 H97 V92 Q92 104 80 104 Q66 102 64 80Z',c)+P('M136 80 H103 V92 Q108 104 120 104 Q134 102 136 80Z',c)+L('M95 83 H105',mork(c),5)+L('M72 87 L80 87 M111 87 L119 87','#ffffffaa',4)},
  halsband:{n:'Halsband',bal:c=>L('M84 140 Q100 162 116 140','#ffcf3f',3)+hjarta(100,157,1,c)},
  halsduk:{n:'Halsduk',bal:c=>R(108,142,15,42,c,4)+L('M80 139 Q100 152 120 139',mork(c),16)+L('M80 139 Q100 152 120 139',c,12)+L('M110 170 H121 M110 177 H121','#fff',3)},
  vaska:{n:'Väska',bal:c=>L('M116 140 L80 200',mork(c),4)+R(60,196,34,26,c,6)+C(77,208,3.5,'#ffcf3f')},
  ryggsack:{n:'Ryggsäck',bak:c=>R(62,142,76,62,c,14),bal:c=>L('M85 140 V184 M115 140 V184',c,6)},
  stav:{n:'Trollstav',hand:c=>L('M140 204 L156 152','#a9714b',5)+stjarna(158,146,15,c==='#ffffff'?'#ffcf3f':c)},
  ballong:{n:'Ballong',hand:c=>L('M140 200 Q166 150 172 62','#8a97a3',2)+E(172,34,22,27,c)+E(165,25,5,8,'#ffffff')},
  nalle:{n:'Nalle',hand:c=>C(133,184,7,'#a9714b')+C(153,184,7,'#a9714b')+E(143,214,14,16,'#a9714b')+C(143,193,13,'#a9714b')+`<circle cx="139" cy="191" r="1.8" fill="#333"/><circle cx="147" cy="191" r="1.8" fill="#333"/>`+E(143,198,3,2,'#333333')+P('M135 204 L143 208 L151 204 V212 L143 208 L135 212Z',c,1.5)}
};
const HAR={
  kort:{n:'Kort',f:'sid'},
  lugg:{n:'Page',f:'lugg',bak:c=>P('M44 84 Q38 26 100 26 Q162 26 156 84 L156 124 Q146 134 132 128 H68 Q54 134 44 124Z',c)},
  langt:{n:'Långt',f:'sid',bak:c=>P('M46 80 Q40 26 100 26 Q160 26 154 80 L160 172 Q130 184 100 178 Q70 184 40 172Z',c)},
  tofsar:{n:'Tofsar',f:'mitt',bak:(c,b)=>P('M50 74 Q22 66 24 104 Q26 130 42 128 Q36 108 54 92Z',c)+P('M150 74 Q178 66 176 104 Q174 130 158 128 Q164 108 146 92Z',c)+C(49,79,6,b)+C(151,79,6,b)},
  flator:{n:'Flätor',f:'mitt',bak:(c,b)=>[108,124,140,156].map(y=>E(48,y,11,10,c)+E(152,y,11,10,c)).join('')+C(48,168,6,b)+C(152,168,6,b)},
  svans:{n:'Hästsvans',f:'sid',bak:(c,b)=>P('M132 34 Q184 24 178 96 Q176 128 160 142 Q160 90 128 60Z',c)+C(138,40,8,b)},
  knut:{n:'Knut',f:'mitt',bak:c=>C(100,22,20,c)},
  lockar:{n:'Lockar',f:'lock',bak:c=>[[50,66],[44,90],[48,114],[60,132],[150,66],[156,90],[152,114],[140,132],[66,44],[134,44]].map(p=>C(p[0],p[1],18,c)).join('')},
  afro:{n:'Afro',f:'lock',bak:c=>C(100,66,66,c)},
  rufs:{n:'Rufsigt',f:'rufs'}
};
const FRAM={
  sid:'M50 88 Q42 30 100 30 Q158 30 150 88 Q147 66 124 50 Q98 72 62 66 Q53 74 50 88Z',
  lugg:'M49 92 Q42 29 100 29 Q158 29 151 92 Q149 78 144 71 Q100 80 56 71 Q51 78 49 92Z',
  mitt:'M50 88 Q42 30 100 30 Q158 30 150 88 Q144 58 100 44 Q56 58 50 88Z',
  rufs:'M50 86 L42 62 L54 56 L50 36 L70 38 L78 20 L94 32 L110 16 L120 34 L142 28 L142 48 L158 56 L150 86 L138 64 L124 72 L112 58 L96 70 L82 58 L68 72Z'
};
const DELAR={topp:TOPP,nedre:NEDRE,hel:HEL,jacka:JACKA,skor:SKOR,hatt:HATT,extra:EXTRA,har:HAR};

function docka(d){
  const f=d.f,hud=HUD[d.hud],hc=HARF[d.harf],hel=HEL[d.hel],top=TOPP[d.topp],ned=NEDRE[d.nedre],jac=JACKA[d.jacka]||JACKA[''],sko=SKOR[d.skor]||SKOR[''],har=HAR[d.har]||HAR.kort;
  const x=(d.extra||[]).filter(e=>EXTRA[e]);
  const helf=hel&&hel.vit?'#f3f6f9':d.hel==='pyjamas'?ljus(f.hel,.3):f.hel;
  const ben=hel?hel.ben:ned.ben, benf=hel?helf:f.nedre;
  const arm=hel?hel.arm:top.arm, armf=hel?helf:f.topp;
  const armlem=(v)=>{ // v=1 vänster, -1 höger
    const X=a=>100+(a-100)*v;
    let s=lem(`M${X(80)} 149 L${X(60)} 198`,hud,13);
    if(arm==='kort')s+=lem(`M${X(80)} 149 L${X(73)} 166`,armf,17);
    if(arm==='lang')s+=lem(`M${X(80)} 149 L${X(63)} 190`,armf,15);
    if(arm==='puff')s+=C(X(77),152,14,ljus(armf,.3));
    if(jac.lang)s+=lem(`M${X(80)} 149 L${X(63)} 189`,f.jacka,18);
    return s;
  };
  const benlem=(X)=>{
    let s=lem(`M${X} 208 V286`,hud,14);
    if(sko.hud)s+=E(X,291,12,7,hud);
    if(ben==='lang')s+=L(`M${X} 208 V276`,mork(benf),23)+L(`M${X} 208 V276`,benf,18);
    if(ben==='kort')s+=L(`M${X} 208 V228`,mork(benf),25)+L(`M${X} 208 V228`,benf,20);
    return s+sko.s(X,f.skor);
  };
  let s='';
  const mant=jac.mantel?f.jacka:hel&&hel.mantel?'#e8453c':'';
  if(mant)s+=P('M80 140 Q46 210 44 262 Q100 280 156 262 Q154 210 120 140Z',mant);
  s+='<g class="huvudbak">'+(har.bak?har.bak(hc,f.hatt):'')+'</g>';
  for(const e of x)if(EXTRA[e].bak)s+=EXTRA[e].bak(f.extra);
  s+=`<g class="ben"><g class="benV">${benlem(88)}</g><g class="benH">${benlem(112)}</g></g>`;
  s+=R(91,122,18,22,mork(hud,.92),6)+P(BAL,hud);
  if(hel)s+=hel.kjol(f.hel);
  else{
    if(ned.ben)s+=P('M75 194 L73 214 Q100 224 127 214 L125 194Z',f.nedre);
    s+=P(BAL,f.topp)+top.x(f.topp);
    if(ned.bal)s+=ned.bal(f.nedre);
    if(ned.kjol)s+=ned.kjol(f.nedre);
  }
  if(jac.x)s+=jac.x(f.jacka);
  for(const e of x)if(EXTRA[e].bal)s+=EXTRA[e].bal(f.extra);
  s+=`<g class="armV">${armlem(1)}</g><g class="armH">${armlem(-1)}${x.map(e=>EXTRA[e].hand?EXTRA[e].hand(f.extra):'').join('')}</g>`;
  s+='<g class="huvud">'+C(52,92,9,hud)+C(148,92,9,hud)+E(100,84,49,46,hud);
  s+=`<ellipse cx="70" cy="106" rx="9" ry="6" fill="#ff6f7d" opacity=".38"/><ellipse cx="130" cy="106" rx="9" ry="6" fill="#ff6f7d" opacity=".38"/>`;
  if(d.frak)s+=[[76,100],[84,103],[92,100],[108,100],[116,103],[124,100]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.7" fill="${mork(hud,.72)}"/>`).join('');
  const o=OGON[d.ogon||0];
  s+=`<g class="oppna">`+[82,118].map(X=>`<ellipse cx="${X}" cy="90" rx="7.5" ry="9.5" fill="#fff"/><ellipse cx="${X}" cy="91" rx="6" ry="8" fill="${o}"/><ellipse cx="${X}" cy="92" rx="3.4" ry="5" fill="#1c1418"/><circle cx="${X+2.4}" cy="87" r="2.4" fill="#fff"/>`).join('')+`</g>`;
  s+=`<g class="blund" display="none">${L('M75 91 Q82 97 89 91 M111 91 Q118 97 125 91','#3b2a2a',3.5)}</g>`;
  s+=L('M75 75 Q82 71 89 75 M111 75 Q118 71 125 75',mork(hc,.8),3);
  s+=`<path class="mun" d="M89 109 Q100 121 111 109" fill="none" stroke="#a03a3f" stroke-width="3.5" stroke-linecap="round"/><path class="munpp" display="none" d="M88 108 Q100 112 112 108 Q110 124 100 124 Q90 124 88 108Z" fill="#a03a3f"/>`;
  if(d.skagg)s+=P('M54 98 Q62 104 84 104 Q100 98 116 104 Q138 104 146 98 Q144 138 100 146 Q56 138 54 98Z',hc)+'<path class="mun" d="M89 114 Q100 124 111 114" fill="none" stroke="#a03a3f" stroke-width="3.5" stroke-linecap="round"/>';
  if(har.f==='lock')s+=[[56,62],[68,48],[84,40],[100,37],[116,40],[132,48],[144,62]].map(p=>C(p[0],p[1],13,hc)).join('')+`<path d="M60 58 Q100 24 140 58 Q100 40 60 58Z" fill="${hc}"/>`;
  else s+=P(FRAM[har.f],hc);
  if(hel&&hel.luva)s+=[[62,40],[82,26],[100,21],[118,26],[138,40]].map((p,i)=>`<g transform="translate(${p[0]} ${p[1]}) rotate(${(i-2)*24})">${P('M-10 8 L0 -14 L10 8Z','#ffcf3f')}</g>`).join('')+L('M50 76 Q52 32 100 32 Q148 32 150 76',mork(f.hel),19)+L('M50 76 Q52 32 100 32 Q148 32 150 76',f.hel,14);
  for(const e of x)if(EXTRA[e].huvud)s+=EXTRA[e].huvud(f.extra);
  s+=(HATT[d.hatt]||HATT['']).s(f.hatt)+'</g>';
  return s;
}

/* ---------- Djur ---------- */
const oga=(x,y,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2a2024"/><circle cx="${x+r*.35}" cy="${y-r*.35}" r="${r*.35}" fill="#fff"/>`;
const benpar=(xs,y,h,f,w)=>xs.map((x,i)=>`<g class="${i%2?'benH':'benV'}">${lem(`M${x} ${y} V${y+h}`,f,w)}</g>`).join('');
const DJUR={
  hund:{f2:'#7c4a28',huv:[44, -72, 25],kropp:[-2, -46, 38, 16],og:[[38, -77], [54, -77]],f:'#c98a4e',n:'Tuffs',art:'Hund',en:'en hund',w:120,h:100,topp:1.1,s:()=>`<g class="svans">${lem('M-44 -50 Q-62 -62 -58 -80','#c98a4e',9)}</g>`+benpar([-34,-22,22,34],-34,28,'#c98a4e',10)+E(-2,-46,46,22,'#c98a4e')+E(4,-40,26,13,'#f6e3c8')+E(44,-72,27,24,'#c98a4e')+E(22,-70,9,20,'#7c4a28')+E(62,-74,8,18,'#7c4a28')+E(50,-61,14,10,'#f6e3c8')+oga(38,-77)+oga(54,-77)+E(51,-66,5,3.5,'#2a2024')+L('M51 -62 V-58 Q46 -53 42 -57 M51 -58 Q56 -53 60 -57','#5a3420',2.5)+L('M28 -52 Q44 -44 58 -50','#e8453c',6)},
  katt:{f2:'#6c757f',huv:[39, -68, 22],kropp:[-4, -38, 30, 13],og:[[31, -71], [47, -71]],f:'#9aa3ad',n:'Maja',art:'Katt',en:'en katt',w:110,h:95,topp:1,s:()=>`<g class="svans">${lem('M-38 -40 Q-64 -46 -56 -84','#9aa3ad',8)}</g>`+benpar([-28,-18,18,28],-28,23,'#9aa3ad',9)+E(-2,-38,38,19,'#9aa3ad')+L('M-20 -55 V-44 M-8 -57 V-45 M4 -57 V-46','#6c757f',4)+P('M20 -78 L18 -100 L36 -86Z','#9aa3ad')+P('M58 -78 L60 -100 L42 -86Z','#9aa3ad')+E(39,-68,24,21,'#9aa3ad')+oga(31,-71)+oga(47,-71)+P('M36 -63 H42 L39 -59Z','#ff8aa5',1)+L('M39 -59 Q34 -54 30 -57 M39 -59 Q44 -54 48 -57','#4d555e',2.2)+L('M24 -62 H10 M25 -58 L12 -54 M54 -62 H68 M53 -58 L66 -54','#ffffff',1.8)},
  kanin:{f2:'#ffc1d3',huv:[17, -54, 20],kropp:[-4, -26, 22, 15],og:[[10, -57], [25, -57]],f:'#fefefe',n:'Nosan',art:'Kanin',en:'en kanin',w:80,h:105,topp:.9,hopp:1,s:()=>E(8,-88,7,24,'#fefefe')+E(26,-88,7,24,'#fefefe')+E(8,-86,3,17,'#ffc1d3')+E(26,-86,3,17,'#ffc1d3')+C(-30,-26,9,'#fefefe')+E(-4,-26,28,22,'#fefefe')+E(-10,-5,16,6,'#fefefe')+E(17,-5,10,5,'#fefefe')+E(17,-54,21,19,'#fefefe')+oga(10,-57)+oga(25,-57)+E(18,-49,3.5,2.5,'#ff8aa5')+L('M18 -46 Q14 -42 11 -45 M18 -46 Q22 -42 25 -45','#8a97a3',2)},
  ponny:{f2:'#fff1cf',huv:[74, -146, 22],kropp:[-4, -82, 60, 24],og:[[80, -152]],f:'#b5713c',n:'Karamell',art:'Ponny',en:'en ponny',w:200,h:190,topp:1.5,s:()=>`<g class="svans">${P('M-70 -96 Q-100 -90 -92 -40 Q-80 -52 -64 -78Z','#fff1cf')}</g>`+benpar([-56,-38,34,52],-60,50,'#b5713c',14)+E(-4,-82,72,34,'#b5713c')+P('M36 -92 L56 -156 L88 -140 L70 -72Z','#b5713c')+P('M56 -164 L62 -184 L72 -164Z','#b5713c')+E(82,-146,32,20,'#b5713c')+E(104,-140,14,14,'#e6b98a')+oga(80,-152,5)+`<circle cx="108" cy="-142" r="2" fill="#5a3420"/>`+L('M98 -132 Q106 -128 112 -132','#5a3420',2.5)+P('M54 -168 Q34 -150 32 -100 Q44 -104 48 -122 Q54 -128 54 -142 Q66 -150 70 -170Z','#fff1cf')+P('M-26 -114 Q-4 -122 20 -112 L18 -86 Q-4 -80 -24 -88Z','#e8453c')},
  anka:{f2:'#ff8a3d',huv:[20, -52, 17],kropp:[-4, -26, 20, 9],og:[[24, -57]],f:'#ffe06a',n:'Plask',art:'Anka',en:'en anka',w:80,h:80,topp:.8,vagg:1,s:()=>benpar([-8,8],-14,9,'#ff8a3d',5)+P('M-36 -40 Q-30 -8 4 -10 Q32 -12 30 -36 Q0 -34 -18 -34 Q-28 -34 -36 -40Z','#ffe06a')+E(20,-52,18,17,'#ffe06a')+P('M34 -54 L54 -48 L34 -42Z','#ff8a3d')+oga(24,-57)+P('M-18 -30 Q0 -34 10 -26 Q-2 -14 -18 -30Z','#f2c53d')},
  igelkott:{f2:'#f2d6b3',huv:[28, -26, 13],kropp:[-10, -28, 20, 12],og:[[28, -23]],f:'#7c5a3e',n:'Pigge',art:'Igelkott',en:'en igelkott',w:80,h:60,topp:.6,s:()=>benpar([-18,-8,10,20],-10,5,'#e6c29a',6)+P('M-36 -12 L-44 -22 L-34 -24 L-38 -36 L-26 -34 L-26 -48 L-14 -42 L-8 -55 L0 -44 L10 -52 L14 -38 L24 -40 L24 -10Z','#7c5a3e')+P('M14 -34 Q34 -36 46 -16 Q34 -4 14 -8Z','#f2d6b3')+oga(28,-23,3.4)+C(46,-16,4,'#2a2024')+L('M34 -12 Q38 -10 41 -13','#5c4430',2)},
  gris:{f2:'#f58fab',huv:[44, -60, 24],kropp:[-6, -44, 36, 18],og:[[35, -68], [54, -68]],f:'#ffb3c7',n:'Knorr',art:'Gris',en:'en gris',w:120,h:90,s:()=>L('M-44 -48 q-14 -4 -10 -14 q8 -6 10 4 q-2 8 -14 4','#e88aa5',4)+benpar([-28,-16,18,30],-26,20,'#ffb3c7',11)+E(-2,-42,46,26,'#ffb3c7')+P('M30 -78 L26 -94 L44 -84Z','#ffb3c7')+P('M58 -78 L64 -94 L46 -84Z','#ffb3c7')+C(44,-60,25,'#ffb3c7')+oga(35,-68)+oga(54,-68)+E(46,-55,12,9,'#f58fab')+`<circle cx="42" cy="-55" r="2.4" fill="#a8506a"/><circle cx="50" cy="-55" r="2.4" fill="#a8506a"/>`+L('M38 -43 Q46 -38 53 -43','#a8506a',2.5)},
  far:{f2:'#5b5560',huv:[45, -58, 21],kropp:[-8, -47, 30, 20],og:[[39, -60], [52, -60]],f:'#f7f3ea',n:'Ulla',art:'Får',en:'ett får',w:120,h:95,s:()=>benpar([-26,-14,16,28],-26,20,'#5b5560',8)+[[-34,-46],[-26,-62],[-6,-68],[14,-64],[24,-46],[14,-30],[-8,-26],[-28,-32]].map(p=>C(p[0],p[1],16,'#f7f3ea')).join('')+`<ellipse cx="-4" cy="-47" rx="34" ry="22" fill="#f7f3ea"/>`+E(28,-62,12,6,'#5b5560')+E(62,-62,12,6,'#5b5560')+E(45,-56,16,20,'#5b5560')+C(38,-76,9,'#f7f3ea')+C(50,-77,9,'#f7f3ea')+oga(39,-60,4.5)+oga(52,-60,4.5)+L('M40 -45 Q45 -41 50 -45','#f7c9d4',2.5)},
  ko:{f2:'#4a4048',huv:[65, -104, 25],kropp:[0, -68, 52, 24],og:[[56, -110], [75, -110]],f:'#fdfdfd',n:'Rosa',art:'Ko',en:'en ko',w:180,h:140,s:()=>`<g class="svans">${L('M-62 -84 Q-80 -70 -76 -40','#b8b8b8',5)+C(-76,-36,6,'#4a4048')}</g>`+benpar([-46,-30,30,46],-44,36,'#fdfdfd',13)+E(-8,-28,14,9,'#ffb3c7')+E(0,-68,64,32,'#fdfdfd')+E(-24,-78,20,14,'#4a4048')+E(16,-58,16,11,'#4a4048')+P('M46 -122 L40 -138 L56 -128Z','#f2dcae')+P('M84 -122 L90 -138 L74 -128Z','#f2dcae')+E(38,-108,14,7,'#fdfdfd')+E(92,-108,14,7,'#fdfdfd')+E(65,-104,24,26,'#fdfdfd')+E(54,-114,9,11,'#4a4048')+oga(56,-110,4.5)+oga(75,-110,4.5)+E(66,-88,20,12,'#ffb3c7')+`<circle cx="60" cy="-90" r="2.4" fill="#a8506a"/><circle cx="72" cy="-90" r="2.4" fill="#a8506a"/>`+L('M58 -83 Q66 -78 74 -83','#a8506a',2.5)},
  rav:{f2:'#5a3a30',huv:[42, -70, 20],kropp:[-6, -42, 30, 13],og:[[32, -73], [51, -73]],f:'#f07f3c',n:'Räv-Rut',art:'Räv',en:'en räv',w:130,h:95,s:()=>`<g class="svans">${P('M-34 -38 Q-76 -36 -70 -78 Q-46 -76 -28 -52Z','#f07f3c')+P('M-70 -78 Q-72 -60 -62 -54 Q-54 -64 -52 -72Z','#ffffff',1.5)}</g>`+benpar([-26,-16,18,28],-28,22,'#5a3a30',8)+E(-2,-40,38,19,'#f07f3c')+E(18,-34,16,12,'#ffffff')+P('M22 -78 L20 -102 L40 -86Z','#f07f3c')+P('M60 -78 L62 -102 L42 -86Z','#f07f3c')+P('M16 -78 Q40 -94 66 -78 Q62 -58 42 -46 Q20 -58 16 -78Z','#f07f3c')+P('M18 -70 Q32 -70 42 -47 Q52 -70 64 -70 Q58 -56 42 -46 Q24 -56 18 -70Z','#ffffff',1)+oga(32,-73)+oga(51,-73)+C(42,-49,4,'#2a2024')},
  skoldpadda:{f2:'#a9d67f',huv:[50, -34, 14],kropp:[0, -36, 28, 14],og:[[53, -37]],f:'#5fae57',n:'Sakta',art:'Sköldpadda',en:'en sköldpadda',w:110,h:65,s:()=>P('M-46 -14 L-58 -8 L-44 -6Z','#a9d67f')+benpar([-28,-16,14,26],-12,6,'#a9d67f',11)+P('M-44 -12 Q-40 -58 0 -58 Q38 -58 40 -12Z','#5fae57')+L('M-14 -56 L-20 -14 M14 -56 L18 -14 M-40 -34 H37',mork('#5fae57',.8),3.5)+R(-48,-18,92,9,'#e9d48c',4)+E(50,-32,14,16,'#a9d67f')+oga(53,-37)+L('M50 -24 Q56 -21 60 -25','#4c7a35',2.5)},
  papegoja:{f2:'#3f7fe0',huv:[12, -68, 17],kropp:[8, -38, 13, 20],og:[[18, -71]],f:'#e8453c',n:'Prat-Pelle',art:'Papegoja',en:'en papegoja',w:80,h:90,vagg:1,s:()=>P('M-10 -30 L-40 -4 L-24 -2 L4 -18Z','#3f7fe0')+benpar([-4,8],-12,7,'#8a97a3',5)+E(2,-40,21,29,'#e8453c')+P('M-16 -54 Q-26 -26 -4 -14 Q8 -34 -2 -56Z','#3f7fe0')+L('M-14 -34 Q-6 -30 0 -36','#ffcf3f',5)+C(12,-68,18,'#e8453c')+C(17,-71,9,'#ffffff')+oga(18,-71,4)+P('M26 -76 Q44 -72 36 -54 Q30 -62 25 -62Z','#ffcf3f')+P('M2 -84 L-6 -96 L10 -88 L14 -98 L18 -84Z','#ffcf3f')},
  enhorning:{f2:'#ff9ed2',huv:[74, -146, 22],kropp:[-4, -82, 60, 24],og:[[80, -152]],f:'#f6efff',n:'Glitter',art:'Enhörning',en:'en enhörning',w:200,h:200,s:()=>DJUR.ponny.s().split('#b5713c').join('#f6efff').split(mork('#b5713c')).join(mork('#f6efff')).split('#fff1cf').join('#ff9ed2').split(mork('#fff1cf')).join(mork('#ff9ed2')).split('#e8453c').join('#8a5bd6').split('#e6b98a').join('#ffd3e6')+P('M74 -162 L92 -200 L88 -158Z','#ffcf3f')+stjarna(-40,-84,7,'#8fd3ff')+stjarna(-54,-68,5,'#ffcf3f')},
  drake:{f2:'#ffb35c',huv:[34, -92, 25],kropp:[-4, -46, 28, 22],og:[[28, -98], [46, -100]],f:'#6cc07a',n:'Gnista',art:'Drake',en:'en drake',w:150,h:125,s:()=>`<g class="svans">${P('M-36 -30 Q-74 -26 -74 -60 L-84 -58 L-70 -76 L-60 -58 L-66 -58 Q-60 -44 -34 -50Z','#6cc07a')}</g>`+P('M-10 -66 Q-34 -112 -62 -104 Q-54 -92 -56 -80 Q-44 -82 -40 -70 Q-30 -74 -22 -58Z','#ffb35c')+benpar([-18,18],-20,14,'#6cc07a',15)+E(0,-46,36,32,'#6cc07a')+E(8,-40,21,23,'#e9f2a8')+[[-28,-72],[-16,-82]].map(p=>P(`M${p[0]-7} ${p[1]+6} L${p[0]-6} ${p[1]-10} L${p[0]+8} ${p[1]}Z`,'#ffb35c')).join('')+P('M14 -110 L10 -126 L26 -114Z','#ffcf3f')+P('M44 -112 L52 -126 L56 -108Z','#ffcf3f')+E(34,-92,28,24,'#6cc07a')+E(50,-84,17,12,'#6cc07a')+oga(28,-98,5)+oga(46,-100,5)+`<circle cx="54" cy="-88" r="2" fill="#2d5a37"/>`+L('M38 -76 Q50 -70 62 -78','#2d5a37',3)}
};
/* Ett djur i vald färg och storlek. o: {art, namn, farg, stl} */
const MONSTER={'':'Inget',prick:'Prickar',rand:'Ränder',flack:'Fläckar',stjarna:'Stjärnor',hjarta:'Hjärtan',blomma:'Blommor',regn:'Regnbåge'};
const PRYL={
  krona:{n:'Krona',s:([x,y,r],c)=>P(`M${x-r*.7} ${y-r*.75} L${x-r*.85} ${y-r*1.7} L${x-r*.35} ${y-r*1.2} L${x} ${y-r*1.9} L${x+r*.35} ${y-r*1.2} L${x+r*.85} ${y-r*1.7} L${x+r*.7} ${y-r*.75}Z`,'#ffcf3f',2)+C(x,y-r*1.05,r*.13,c)},
  kalas:{n:'Kalashatt',s:([x,y,r],c)=>P(`M${x-r*.6} ${y-r*.75} L${x} ${y-r*2.3} L${x+r*.6} ${y-r*.75}Z`,c,2)+C(x,y-r*2.3,r*.22,'#ffffff')+`<circle cx="${x-r*.15}" cy="${y-r*1.1}" r="${r*.12}" fill="#fff"/><circle cx="${x+r*.12}" cy="${y-r*1.5}" r="${r*.12}" fill="#fff"/>`},
  rosett:{n:'Rosett',s:([x,y,r],c)=>{const a=x-r*.5,b=y-r*.95;return P(`M${a} ${b} L${a-r*.7} ${b-r*.45} V${b+r*.45}Z M${a} ${b} L${a+r*.7} ${b-r*.45} V${b+r*.45}Z`,c,2)+C(a,b,r*.2,mork(c,.88));}},
  blomma:{n:'Blomma',s:([x,y,r],c)=>blomma(x-r*.6,y-r*.85,r*.32,c)},
  glas:{n:'Glasögon',s:([x,y,r],c,Z)=>Z.og.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r*.36}" fill="#ffffff44" stroke="${c==='#ffffff'?'#8a97a3':c}" stroke-width="3"/>`).join('')+(Z.og[1]?L(`M${Z.og[0][0]+r*.3} ${Z.og[0][1]} H${Z.og[1][0]-r*.3}`,c,3):L(`M${Z.og[0][0]-r*.36} ${Z.og[0][1]} L${x-r*.7} ${y-r*.3}`,c,3))},
  duk:{n:'Halsduk',s:([x,y,r],c)=>L(`M${x-r*.95} ${y+r*.7} Q${x-r*.2} ${y+r*1.35} ${x+r*.6} ${y+r*.95}`,mork(c),r*.42)+L(`M${x-r*.95} ${y+r*.7} Q${x-r*.2} ${y+r*1.35} ${x+r*.6} ${y+r*.95}`,c,r*.3)+R(x-r*.65,y+r*.95,r*.36,r*.85,c,3)},
  klocka:{n:'Bjällra',s:([x,y,r],c)=>L(`M${x-r*.8} ${y+r*.75} Q${x-r*.1} ${y+r*1.3} ${x+r*.6} ${y+r*.9}`,c,r*.2)+C(x-r*.1,y+r*1.3,r*.28,'#ffcf3f')+C(x-r*.1,y+r*1.42,r*.05,'#6b4b10')},
  vingar:{n:'Vingar',s:(h,c,Z)=>{const [x,y,a,b]=Z.kropp;return P(`M${x} ${y-b*.6} Q${x-a*.3} ${y-b*3.2} ${x-a*1.2} ${y-b*3} Q${x-a*1.05} ${y-b*2.2} ${x-a*1.1} ${y-b*1.7} Q${x-a*.7} ${y-b*1.6} ${x-a*.62} ${y-b*1.1} Q${x-a*.3} ${y-b*.9} ${x} ${y-b*.6}Z`,ljus(c,.4),2.5);}},
  mantel:{n:'Mantel',s:([x,y,r],c,Z)=>{const [a,b,w,h]=Z.kropp;return P(`M${x-r*.7} ${y+r*.55} Q${a} ${b-h*1.7} ${a-w*1.25} ${b-h*.9} Q${a-w*1.3} ${b+h*.4} ${a-w*1.15} ${b+h*.9} Q${a-w*.2} ${b} ${x-r*.4} ${y+r*1.05}Z`,c,2.5);}}
};
function monster(Z,m,c){
  if(!MONSTER[m])return'';const [x,y,a,b]=Z.kropp,q=Math.min(a,b),pl=[[-.78,.05],[-.42,-.5],[-.38,.5],[-.05,.02],[.28,-.55],[.3,.5]].map(p=>[x+p[0]*a,y+p[1]*b]);
  if(m==='rand')return [-.7,-.38,-.06,.26].map(u=>{const h=b*Math.sqrt(1-u*u)*.95;return L(`M${x+u*a} ${y-h} Q${x+u*a+4} ${y} ${x+u*a} ${y+h*.5}`,c,q*.24);}).join('');
  if(m==='regn')return ['#e8453c','#ff8a3d','#ffcf3f','#7ac943','#3f7fe0','#8a5bd6'].map((f,i)=>{const u=-.75+i*.2,h=b*Math.sqrt(1-u*u)*.95;return L(`M${x+u*a} ${y-h} V${y+h}`,f,a*.2);}).join('');
  if(m==='flack')return pl.slice(0,4).map((p,i)=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${q*(i%2?.36:.48)}" ry="${q*.3}" fill="${c}"/>`).join('');
  return pl.map(p=>m==='prick'?`<circle cx="${p[0]}" cy="${p[1]}" r="${q*.2}" fill="${c}"/>`:m==='stjarna'?stjarna(p[0],p[1],q*.3,c):m==='hjarta'?hjarta(p[0],p[1],q*.024,c):blomma(p[0],p[1],q*.17,c)).join('');
}
/* Ett djur med egna val. o: {art, namn, farg, farg2, monster, mfarg, pryl:[], pfarg, stl} */
function djur(o){
  const A=DJUR[o.art],k=o.stl||1,byt=[[A.f,o.farg],[A.f2,o.farg2]].filter(b=>b[1]);
  const s=()=>{
    let x=A.s();byt.forEach(([f],i)=>{x=x.split(f).join('§'+i+'a').split(mork(f)).join('§'+i+'b');});byt.forEach(([,c],i)=>{x=x.split('§'+i+'a').join(c).split('§'+i+'b').join(mork(c));});
    const pf=o.pfarg||'#e8453c',pr=(o.pryl||[]).filter(p=>PRYL[p]);
    x+=monster(A,o.monster,o.mfarg||'#ffffff');
    for(const p of ['mantel','vingar','duk','klocka','glas','blomma','rosett','krona','kalas'])if(pr.includes(p))x+=PRYL[p].s(A.huv,pf,A);
    return k===1?x:`<g transform="scale(${k})">${x}</g>`;
  };
  return {...A,n:o.namn||A.n,w:A.w*k,h:A.h*k,s};
}

/* ---------- Saker att bygga med ----------
   kat: flik, w/h: storlek, c: standardfärg, vagg: hänger på väggen, golv: ligger platt,
   akt: vad dockan kan göra där (se dockbyn.html), en: "en gunga" */
const TRA='#c08a57';
const ben4=(b,h,f=TRA)=>R(-b,-h,9,h,f,3)+R(b-9,-h,9,h,f,3);
const SAKER={
  /* Hemma */
  sang:{kat:'hem',n:'Säng',en:'en säng',w:250,h:130,c:'#8a5bd6',akt:'sov',s:c=>R(-122,-118,16,118,TRA)+R(108,-82,16,82,TRA)+R(-114,-48,230,30,TRA)+R(-108,-66,218,26,'#ffffff',10)+R(-102,-86,60,30,'#eaf3ff',12)+`<g class="tacke">${P('M-36 -72 Q40 -84 112 -70 V-38 Q40 -30 -36 -38Z',c)}${L('M-36 -62 Q40 -72 112 -60',ljus(c,.5),6)}</g>`},
  soffa:{kat:'hem',n:'Soffa',en:'en soffa',w:230,h:120,c:'#38b6c9',akt:'sitt',sits:58,s:c=>R(-100,-116,200,80,c,22)+R(-96,-60,96,34,ljus(c,.2),10)+R(0,-60,96,34,ljus(c,.2),10)+R(-114,-80,28,68,c,13)+R(86,-80,28,68,c,13)+R(-90,-28,180,18,c,5)+R(-96,-10,12,10,TRA,3)+R(84,-10,12,10,TRA,3)},
  fatolj:{kat:'hem',n:'Fåtölj',en:'en fåtölj',w:130,h:120,c:'#ff8a3d',akt:'sitt',sits:58,s:c=>R(-46,-118,92,84,c,24)+R(-42,-60,84,34,ljus(c,.2),10)+R(-62,-80,26,68,c,12)+R(36,-80,26,68,c,12)+R(-40,-28,80,18,c,5)+R(-46,-10,10,10,TRA,3)+R(36,-10,10,10,TRA,3)},
  bord:{kat:'hem',n:'Bord',en:'ett bord',w:170,h:100,c:'#c08a57',akt:'at',mat:['🧁','🍪','🥞','🍝'],s:c=>ben4(74,64,c)+R(-85,-76,170,16,c,7)+E(-34,-80,24,6,'#ffffff')+E(-34,-86,14,7,'#ff7eb6')+R(24,-98,20,22,'#8fd3ff',4)},
  stol:{kat:'hem',n:'Stol',en:'en stol',w:70,h:120,c:'#e8453c',akt:'sitt',sits:56,s:c=>R(-30,-118,60,66,c,12)+R(-20,-106,40,34,ljus(c,.35),8)+ben4(30,50,c)+R(-34,-58,68,14,c,6)},
  lampa:{kat:'hem',n:'Lampa',en:'en lampa',w:80,h:190,c:'#ffcf3f',akt:'tand',s:(c,o)=>(o.pa?'<circle cx="0" cy="-150" r="86" fill="#fff3a8" opacity=".55"/>':'')+R(-4,-140,8,134,'#8a97a3',3)+E(0,-6,28,8,'#8a97a3')+P('M-24 -188 H24 L38 -138 H-38Z',o.pa?ljus(c,.4):c)},
  hylla:{kat:'hem',n:'Bokhylla',en:'en bokhylla',w:130,h:200,c:'#c08a57',akt:'bok',s:c=>R(-62,-198,124,198,c,6)+[0,1,2].map(i=>`<rect x="-52" y="${-188+i*62}" width="104" height="52" rx="3" fill="${mork(c,.62)}"/>`+[0,1,2,3,4,5].map(j=>i===1&&j>3?'':R(-50+j*16,-180+i*62+(j*7%3)*4,13,44-(j*7%3)*4,FARGER[(i*5+j*3)%11],2)).join('')+(i===1?C(34,-90,12,'#38b6c9'):'')).join('')},
  tv:{kat:'hem',n:'TV',en:'en tv',w:170,h:150,c:'#3b3f4a',akt:'tand',s:(c,o)=>R(-80,-34,160,34,TRA,5)+L('M-8 -17 H8','#8a5a33',4)+R(-10,-46,20,12,c,2)+R(-78,-146,156,102,c,9)+`<rect x="-70" y="-138" width="140" height="86" rx="4" fill="${o.pa?'#8fd3ff':'#20242c'}"/>`+(o.pa?`<path d="M-70 -80 Q-30 -104 0 -80 T70 -84 V-56 Q70 -52 66 -52 H-66 Q-70 -52 -70 -56Z" fill="#7ac943"/><circle cx="42" cy="-116" r="12" fill="#ffcf3f"/>`+C(-20,-84,15,'#ff7eb6')+oga(-25,-87,2.6)+oga(-15,-87,2.6):L('M-54 -124 L-34 -124','#ffffff33',5))},
  kyl:{kat:'hem',n:'Kylskåp',en:'ett kylskåp',w:96,h:210,c:'#ffffff',akt:'at',mat:['🥛','🧀','🍎','🍓','🥕'],s:c=>R(-46,-208,92,204,c,10)+L('M-46 -136 H46',mork(c),4)+L('M32 -190 V-158 M32 -118 V-70','#8a97a3',6)+hjarta(-18,-100,1.2,'#e8453c')+R(-28,-186,24,28,'#ffe06a',2)},
  spis:{kat:'hem',n:'Spis',en:'en spis',w:110,h:150,c:'#a8b3bd',akt:'at',mat:['🍲','🥞','🍕','🥧'],s:c=>R(-52,-96,104,96,c,7)+R(-40,-62,80,48,'#3b3f4a',6)+`<rect x="-32" y="-54" width="64" height="32" rx="3" fill="#ff9d4d"/>`+[-34,-12,12,34].map(x=>C(x,-79,6,'#ffffff')).join('')+R(-30,-122,46,26,'#e8453c',6)+L('M16 -114 H34','#3b3f4a',6)+L('M-18 -132 q6 -8 0 -16 M2 -132 q6 -8 0 -16','#ffffffcc',4)},
  bad:{kat:'hem',n:'Badkar',en:'ett badkar',w:210,h:110,c:'#ffffff',akt:'bada',s:c=>L('M84 -70 V-104 H62 V-96','#8a97a3',7)+P('M-100 -72 H100 Q98 -14 64 -10 H-64 Q-98 -14 -100 -72Z',c)+R(-106,-80,212,14,c,7)+E(-54,-5,10,6,'#ffcf3f')+E(54,-5,10,6,'#ffcf3f')+[[-66,-84,13],[-44,-90,16],[-18,-84,13],[8,-90,15],[34,-85,12]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#eaf8ff" stroke="#b9e2f5" stroke-width="2"/>`).join('')},
  toa:{kat:'hem',n:'Toalett',en:'en toalett',w:80,h:120,c:'#ffffff',akt:'sitt',sits:54,s:c=>R(-32,-116,64,52,c,8)+C(0,-98,6,'#a8b3bd')+P('M-26 -30 H26 L18 0 H-18Z',c)+E(0,-46,36,20,c)+E(0,-50,25,11,'#bfe6f5')},
  garderob:{kat:'hem',n:'Garderob',en:'en garderob',w:140,h:215,c:'#ff7eb6',akt:'klader',s:c=>R(-68,-212,136,204,c,9)+R(-60,-202,58,184,ljus(c,.3),6)+R(2,-202,58,184,ljus(c,.3),6)+C(-10,-108,4,'#ffcf3f')+C(10,-108,4,'#ffcf3f')+hjarta(-31,-150,1.6,c)+hjarta(31,-150,1.6,c)+R(-60,-8,16,8,TRA,2)+R(44,-8,16,8,TRA,2)},
  lada:{kat:'hem',n:'Leksakslåda',en:'en leksakslåda',w:130,h:95,c:'#ffcf3f',akt:'leksak',mat:['🧸','🚗','🪀','🪁','🎺'],s:c=>C(-30,-62,17,'#e8453c')+P('M8 -52 L14 -90 L34 -66Z','#3f7fe0')+C(40,-58,14,'#a9714b')+C(32,-72,5,'#a9714b')+C(48,-72,5,'#a9714b')+R(-62,-54,124,54,c,8)+stjarna(0,-27,17,'#ff8a3d')},
  piano:{kat:'hem',n:'Piano',en:'ett piano',w:170,h:130,c:'#7c4a28',akt:'piano',s:c=>R(-82,-128,164,74,c,6)+R(-84,-62,168,20,'#ffffff',3)+[...Array(11)].map((_,i)=>L(`M${-70+i*14} -60 V-44`,'#b9bec6',1.5)).join('')+[0,1,3,4,5,7,8].map(i=>`<rect x="${-66+i*14+10-6}" y="-62" width="8" height="11" fill="#2a2024"/>`).join('')+R(-82,-42,14,42,c,3)+R(68,-42,14,42,c,3)+R(-26,-112,52,36,'#ffffff',2)+L('M-16 -92 V-104 M-2 -90 V-102 M12 -94 V-106','#333',3)},
  matta:{kat:'hem',n:'Matta',en:'en matta',w:280,h:80,c:'#ff7eb6',golv:1,akt:'dansa',s:c=>E(0,-40,138,38,c)+`<ellipse cx="0" cy="-40" rx="112" ry="28" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/>`+E(0,-40,70,15,ljus(c,.4))},
  fonster:{kat:'hem',n:'Fönster',en:'ett fönster',w:130,h:140,c:'#ffffff',vagg:1,akt:'fonster',s:(c,o)=>R(-60,-136,120,130,c,6)+`<rect x="-50" y="-126" width="100" height="110" fill="${o.pa?'#2c3b73':'#a9e0ff'}"/><circle cx="28" cy="-104" r="13" fill="${o.pa?'#fff6d6':'#ffe06a'}"/><path d="M-50 -46 Q-20 -72 10 -46 T50 -50 V-16 H-50Z" fill="${o.pa?'#3f6b57':'#8ed16a'}"/>`+(o.pa?stjarna(-30,-108,5,'#fff')+stjarna(-14,-84,4,'#fff')+stjarna(20,-80,4,'#fff'):'')+L('M0 -126 V-16 M-50 -72 H50',c,7)+R(-68,-12,136,12,c,4)},
  tavla:{kat:'hem',n:'Tavla',en:'en tavla',w:100,h:80,c:'#ffcf3f',vagg:1,akt:'tavla',s:(c,o)=>R(-48,-78,96,76,c,5)+`<rect x="-38" y="-68" width="76" height="56" fill="#dff1ff"/>`+[()=>blomma(-14,-40,9,'#e8453c')+blomma(14,-46,8,'#8a5bd6')+L('M-14 -30 V-13 M14 -36 V-13','#2f9e6e',3),()=>P('M-22 -26 H22 L14 -14 H-14Z','#a9714b',2)+P('M0 -30 V-62 L20 -32Z','#e8453c',2),()=>E(-4,-40,20,12,'#ff8a3d')+P('M14 -40 L28 -52 V-28Z','#ff8a3d',2)+oga(-14,-43,3)][o.m||0]()},
  klocka:{kat:'hem',n:'Klocka',en:'en klocka',w:70,h:70,c:'#e8453c',vagg:1,akt:'klocka',s:c=>C(0,-35,33,c)+C(0,-35,25,'#ffffff')+[0,3,6,9].map(i=>`<circle cx="${21*Math.sin(i*Math.PI/6)}" cy="${-35-21*Math.cos(i*Math.PI/6)}" r="2" fill="#2a2024"/>`).join('')+(()=>{const d=new Date(),m=d.getMinutes(),t=d.getHours()%12+m/60;return `<g transform="translate(0 -35)">`+`<g transform="rotate(${t*30})">${L('M0 0 V-11','#2a2024',4.5)}</g><g transform="rotate(${m*6})">${L('M0 0 V-18','#2a2024',3)}</g></g>`;})()},
  spegel:{kat:'hem',n:'Spegel',en:'en spegel',w:80,h:120,c:'#ffcf3f',vagg:1,akt:'klader',s:c=>E(0,-60,38,58,c)+`<ellipse cx="0" cy="-60" rx="29" ry="48" fill="#d6f1fb"/>`+L('M-12 -84 L6 -98 M-14 -66 L14 -88','#ffffff',5)},
  /* Hemma, fler */
  byra:{kat:'hem',n:'Byrå',en:'en byrå',w:130,h:120,c:'#38b6c9',akt:'klader',s:c=>R(-60,-100,120,94,c,7)+[0,1,2].map(i=>R(-52,-93+i*29,104,25,ljus(c,.3),4)+C(-22,-80+i*29,3.5,'#ffcf3f')+C(22,-80+i*29,3.5,'#ffcf3f')).join('')+R(-52,-8,14,8,TRA,2)+R(38,-8,14,8,TRA,2)+E(-30,-108,10,9,'#ff7eb6')+R(12,-118,26,18,'#ffcf3f',3)},
  skriv:{kat:'hem',n:'Skrivbord',en:'ett skrivbord',w:170,h:140,c:'#c08a57',akt:'tand',s:(c,o)=>ben4(74,66,c)+R(24,-66,50,50,mork(c,.9),4)+C(49,-50,3,'#ffcf3f')+C(49,-28,3,'#ffcf3f')+R(-84,-78,168,14,c,6)+R(-6,-88,12,12,'#8a97a3',2)+R(-44,-138,88,54,'#3b3f4a',6)+`<rect x="-38" y="-132" width="76" height="42" rx="2" fill="${o.pa?'#a5e6c0':'#20242c'}"/>`+(o.pa?hjarta(-14,-108,1,'#e8453c')+stjarna(14,-111,10,'#ff8a3d'):'')+R(56,-96,14,18,'#ff7eb6',3)+L('M60 -96 V-110 M66 -96 V-106','#3f7fe0',3)},
  akva:{kat:'hem',n:'Akvarium',en:'ett akvarium',w:150,h:150,c:'#c08a57',akt:'akva',s:c=>R(-66,-50,132,50,c,5)+L('M0 -44 V-6',mork(c),3)+R(-70,-146,140,96,'#bfe9fb',7)+`<path d="M-67 -66 Q-30 -76 0 -66 T67 -66 V-53 H-67Z" fill="#f3dc9f"/>`+L('M-46 -66 q-8 -16 0 -30 M-36 -66 q8 -14 0 -26 M46 -66 q-8 -20 0 -38','#2f9e6e',5)+[[-10,-112,'#ff8a3d',1],[24,-90,'#e8453c',-1],[-30,-124,'#8a5bd6',-1]].map(([x,y,f,v])=>`<g transform="translate(${x} ${y}) scale(${v} 1)">${E(0,0,12,8,f)}${P('M-10 0 L-20 -7 V7Z',f)}<circle cx="6" cy="-2" r="1.8" fill="#222"/></g>`).join('')+`<g fill="none" stroke="#fff" stroke-width="2"><circle cx="54" cy="-118" r="4"/><circle cx="50" cy="-132" r="3"/></g>`},
  eldstad:{kat:'hem',n:'Öppen spis',en:'en öppen spis',w:170,h:170,c:'#d98a6a',akt:'tand',s:(c,o)=>R(-76,-140,152,140,c,5)+L('M-76 -104 H76 M-76 -70 H-46 M46 -70 H76 M-76 -36 H-46 M46 -36 H76 M-30 -140 V-104 M30 -140 V-104 M-60 -104 V-70 M60 -104 V-70',mork(c,.86),3)+R(-84,-154,168,18,TRA,5)+P('M-46 0 V-62 Q0 -104 46 -62 V0Z','#3b2f33')+(o.pa?P('M-26 -8 Q-34 -40 -10 -58 Q-8 -44 2 -70 Q14 -48 18 -40 Q24 -46 24 -52 Q36 -28 24 -8Z','#ff8a3d')+P('M-12 -8 Q-16 -28 0 -42 Q16 -26 12 -8Z','#ffcf3f'):'')+L('M-28 -8 L28 -14 M-28 -14 L28 -8','#8f5a33',9)+R(-60,-168,18,15,'#3f7fe0',3)+C(50,-161,8,'#ffcf3f')},
  tvatt:{kat:'hem',n:'Tvättmaskin',en:'en tvättmaskin',w:104,h:130,c:'#ffffff',akt:'tvatt',s:c=>R(-50,-126,100,126,c,8)+L('M-50 -98 H50',mork(c),3)+R(-42,-119,34,14,'#c5dcea',3)+C(18,-112,6,'#ff7eb6')+C(36,-112,6,'#7ac943')+C(0,-50,36,'#a8b3bd')+C(0,-50,27,'#8fd3ff')+`<g class="ror">${P('M-18 -46 Q-6 -66 10 -56 Q22 -46 6 -36 Q-10 -28 -18 -46Z','#e8453c')+C(8,-38,8,'#ffcf3f')}</g>`},
  handfat:{kat:'hem',n:'Handfat',en:'ett handfat',w:100,h:120,c:'#ffffff',akt:'tander',s:c=>R(-10,-60,20,60,c,4)+L('M0 -84 V-102 H18 V-94','#8a97a3',7)+P('M-46 -84 H46 Q42 -52 16 -50 H-16 Q-42 -52 -46 -84Z',c)+R(-30,-106,14,22,'#38b6c9',3)+L('M-26 -106 L-30 -120 M-20 -106 L-16 -120','#ff7eb6',4)},
  korg:{kat:'hem',n:'Djurkorg',en:'en djurkorg',w:150,h:60,c:'#8a5bd6',akt:'kalla',s:c=>E(0,-30,68,24,TRA)+E(0,-33,54,15,c)+P('M-70 -32 Q-66 0 0 0 Q66 0 70 -32 Q50 -10 0 -10 Q-50 -10 -70 -32Z',TRA)+T(0,-1,11,'')+hjarta(0,-34,1.1,'#ffffff')},
  trummor:{kat:'hem',n:'Trummor',en:'ett trumset',w:190,h:140,c:'#e8453c',akt:'trumma',s:c=>L('M-72 0 V-112 M72 0 V-120','#8a97a3',5)+E(-72,-114,30,6,'#ffcf3f')+E(72,-122,30,6,'#ffcf3f')+R(-50,-98,42,28,c,4)+E(-29,-98,21,7,'#ffffff')+R(8,-98,42,28,c,4)+E(29,-98,21,7,'#ffffff')+C(0,-40,40,c)+C(0,-40,32,'#ffffff')+stjarna(0,-40,18,'#ffcf3f')},
  gungstol:{kat:'hem',n:'Gungstol',en:'en gungstol',w:120,h:140,c:'#c08a57',akt:'sitt',sits:58,s:c=>L('M-54 -14 Q0 14 54 -14',mork(c),13)+L('M-54 -14 Q0 14 54 -14',c,8)+L('M-34 -4 V-52 M34 -4 V-52',c,8)+R(-40,-136,80,82,c,14)+L('M-20 -126 V-66 M0 -126 V-66 M20 -126 V-66',mork(c),4)+R(-46,-62,92,14,'#ff7eb6',7)+L('M-48 -60 V-88 H-36 M48 -60 V-88 H36',c,8)},
  disco:{kat:'hem',n:'Discokula',en:'en discokula',w:100,h:130,c:'#c9d6e6',vagg:1,akt:'disco',s:(c,o)=>(o.pa?['#ff7eb6','#ffcf3f','#7ac943','#38b6c9','#8a5bd6'].map((f,i)=>`<path d="M0 -40 L${-190+i*80} 250 h50Z" fill="${f}" opacity=".3" pointer-events="none"/>`).join(''):'')+L('M0 -128 V-76','#6f7680',4)+C(0,-40,36,c)+L('M-33 -52 Q0 -44 33 -52 M-35 -34 Q0 -26 35 -34 M-14 -73 Q-24 -40 -14 -7 M14 -73 Q24 -40 14 -7','#ffffff',3)+stjarna(-12,-52,8,'#fff')},
  /* Affären */
  godis:{kat:'affar',n:'Godishylla',en:'en godishylla',w:160,h:190,c:'#ff7eb6',akt:'at',mat:['🍭','🍬','🍫','🍩'],s:c=>R(-74,-164,148,164,c,8)+[0,1].map(i=>[0,1,2].map(j=>{const f=[['#e8453c','#ffcf3f','#7ac943'],['#8a5bd6','#ff8a3d','#38b6c9']][i][j],x=-46+j*46,y=-90+i*76;return R(x-19,y-54,38,58,'#eef9ff',7)+[[-8,-8],[7,-6],[0,-20],[-9,-30],[9,-30]].map(q=>C(x+q[0],y+q[1],7,f)).join('');}).join('')).join('')+R(-54,-190,108,28,'#fff3d6',6)+T(0,-169,20,'GODIS','#d63384')},
  popcorn:{kat:'affar',n:'Popcornvagn',en:'en popcornvagn',w:120,h:190,c:'#e8453c',akt:'at',mat:['🍿'],s:c=>R(-50,-168,100,96,'#eef9ff',5)+`<path d="M-47 -75 V-104 Q-20 -124 4 -108 Q26 -118 47 -100 V-75Z" fill="#fff1b8"/>`+[[-30,-96],[-8,-104],[14,-98],[32,-92],[0,-88],[-20,-84]].map(p=>C(p[0],p[1],7,'#fff8dc')).join('')+P('M-58 -166 L-40 -188 H40 L58 -166Z',c)+R(-54,-74,108,50,c,5)+[-36,-12,12].map(x=>`<rect x="${x}" y="-72" width="12" height="46" fill="#fff"/>`).join('')+C(-30,-14,14,'#3b3f4a')+C(30,-14,14,'#3b3f4a')},
  blomstand:{kat:'affar',n:'Blomsterstånd',en:'ett blomsterstånd',w:180,h:150,c:'#7ac943',akt:'leksak',mat:['🌹','🌻','🌷','🌼'],s:c=>[-54,0,54].map((x,i)=>L(`M${x-12} -60 L${x-20} -104 M${x} -60 V-116 M${x+12} -60 L${x+20} -104`,'#2f9e6e',4)+[[-20,-108],[0,-122],[20,-108]].map(q=>blomma(x+q[0],q[1],9,['#e8453c','#ffcf3f','#ff7eb6'][i])).join('')+P(`M${x-22} -74 H${x+22} L${x+16} -34 H${x-16}Z`,['#3f7fe0','#8a5bd6','#ff8a3d'][i])).join('')+R(-88,-38,176,38,c,6)+T(0,-11,22,'BLOMMOR')},
  kassa:{kat:'affar',n:'Kassa',en:'en kassa',w:200,h:140,c:'#7ac943',akt:'kassa',s:c=>R(-96,-76,192,76,c,8)+R(-102,-88,204,16,ljus(c,.4),6)+R(18,-122,62,36,'#3b3f4a',6)+R(26,-140,40,22,'#a9e0ff',4)+L('M30 -108 H68 M30 -99 H68','#ffffff',4)+C(-52,-98,11,'#e8453c')+C(-32,-96,9,'#ff8a3d')+T(-10,-28,32,'KASSA')},
  frukt:{kat:'affar',n:'Fruktdisk',en:'en fruktdisk',w:200,h:180,c:'#e8453c',akt:'at',mat:['🍎','🍌','🍐','🍇'],s:c=>R(-92,-172,8,172,TRA,2)+R(84,-172,8,172,TRA,2)+[0,1,2,3,4,5].map(i=>P(`M${-102+i*34} -178 h34 v26 q-17 16 -34 0Z`,i%2?'#ffffff':c)).join('')+[['#e8453c',-60],['#ffcf3f',0],['#7ac943',60]].map(([f,x])=>[-18,0,18].map(dx=>C(x+dx,-82,11,f)).join('')+[-9,9].map(dx=>C(x+dx,-94,11,f)).join('')).join('')+R(-96,-76,192,30,TRA,5)+R(-88,-46,176,46,mork(TRA,.88),4)},
  brod:{kat:'affar',n:'Brödhylla',en:'en brödhylla',w:140,h:190,c:'#c08a57',akt:'at',mat:['🥐','🍞','🥨','🥯'],s:c=>R(-66,-160,132,160,c,6)+[0,1,2].map(i=>`<rect x="-56" y="${-150+i*48}" width="112" height="40" rx="3" fill="${mork(c,.6)}"/>`+[-34,0,34].map(x=>E(x,-122+i*48,15,11,['#e8a95a','#d98b3a','#f0c27a'][(i+x/34+3)%3|0])+L(`M${x-6} ${-126+i*48} l4 7 M${x+3} ${-126+i*48} l4 7`,'#a9642a',2)).join('')).join('')+R(-52,-188,104,28,'#fff3d6',6)+T(0,-167,20,'BRÖD','#8f5a33')},
  mjolk:{kat:'affar',n:'Mjölkkyl',en:'en mjölkkyl',w:140,h:200,c:'#3f7fe0',akt:'at',mat:['🥛','🧀','🧈','🧃'],s:c=>R(-68,-198,136,198,c,8)+`<rect x="-58" y="-164" width="116" height="144" rx="4" fill="#dff4ff"/>`+T(0,-173,20,'MJÖLK')+[0,1,2].map(i=>[-40,-14,12,38].map((x,j)=>R(x-9,-158+i*48+4,18,32,j%2?'#ffffff':['#ff7eb6','#ffcf3f','#7ac943'][i],3)).join('')+L(`M-56 ${-119+i*48} H56`,'#8fb9d9',4)).join('')+L('M0 -164 V-20','#ffffff',4)},
  klad:{kat:'affar',n:'Klädställ',en:'ett klädställ',w:180,h:160,c:'#ff7eb6',akt:'klader',s:c=>L('M-80 0 V-146 H80 V0 M-94 0 H-66 M66 0 H94','#8a97a3',7)+[c,'#3f7fe0','#ffcf3f','#7ac943'].map((f,i)=>{const x=-54+i*36;return L(`M${x} -146 V-134`,'#8a97a3',3)+P(`M${x-7} -134 H${x+7} L${x+17} -118 L${x+11} -110 L${x+9} -114 V${i%2?-54:-74} H${x-9} V-114 L${x-11} -110 L${x-17} -118Z`,f);}).join('')},
  leksaker:{kat:'affar',n:'Leksakshylla',en:'en leksakshylla',w:160,h:190,c:'#8a5bd6',akt:'leksak',mat:['🧸','🚗','🪀','🪁','🎺'],s:c=>R(-76,-188,152,188,c,7)+[0,1,2].map(i=>`<rect x="-66" y="${-178+i*58}" width="132" height="48" rx="3" fill="${ljus(c,.72)}"/>`).join('')+C(-40,-147,16,'#e8453c')+L('M-54 -147 Q-40 -139 -26 -147','#fff',4)+P('M-8 -132 h40 v-14 h-10 l-6 -12 h-14 v12 h-10Z','#3f7fe0')+C(2,-132,5,'#333333')+C(24,-132,5,'#333333')+stjarna(52,-152,13,'#ff8a3d')+C(-42,-92,13,'#a9714b')+C(-52,-103,5,'#a9714b')+C(-32,-103,5,'#a9714b')+[0,1,2].map(i=>R(-10+i*2,-88-i*13+2,30-i*4,13,FARGER[i*2],2)).join('')+C(48,-90,14,'#7ac943')+R(-54,-52,26,38,'#ff7eb6',4)+R(-16,-44,34,30,'#ffcf3f',4)+R(30,-54,24,40,'#38b6c9',4)},
  glass:{kat:'affar',n:'Glassdisk',en:'en glassdisk',w:190,h:170,c:'#ff7eb6',akt:'at',mat:['🍦','🍨','🍧'],s:c=>R(-90,-70,180,70,c,8)+P('M-90 -70 L-78 -108 H78 L90 -70Z','#e3f6ff')+['#ff9dc4','#fff1cf','#8f5a33','#a5e6c0','#ffe06a'].map((f,i)=>E(-60+i*30,-78,14,11,f)).join('')+P('M-14 -128 H14 L0 -96Z','#e8a95a')+C(0,-140,17,'#ff9dc4')+C(0,-160,8,'#e8453c')+[-54,0,54].map(x=>hjarta(x,-32,1.6,'#fff')).join('')},
  vagn:{kat:'affar',n:'Kundvagn',en:'en kundvagn',w:120,h:110,c:'#a8b3bd',akt:'vagn',s:c=>L('M-62 -100 H-46 L-32 -34 H46','#6f7680',6)+P('M-44 -88 H56 L46 -42 H-34Z',c)+L('M-20 -86 L-14 -44 M4 -86 V-44 M28 -86 L24 -44 M-40 -66 H50','#ffffff',3)+C(-22,-12,10,'#3b3f4a')+C(36,-12,10,'#3b3f4a')+C(-14,-94,12,'#e8453c')+R(6,-112,18,24,'#ffcf3f',3)},
  skylt:{kat:'affar',n:'Affärsskylt',en:'en affärsskylt',w:220,h:70,c:'#e8453c',vagg:1,akt:'skylt',s:c=>R(-108,-66,216,60,c,16)+T(0,-24,36,'AFFÄR')+stjarna(-86,-36,10,'#ffcf3f')+stjarna(86,-36,10,'#ffcf3f')},
  rea:{kat:'affar',n:'Vimplar',en:'några vimplar',w:260,h:60,c:'#ffcf3f',vagg:1,akt:'fest',s:c=>L('M-126 -56 Q0 -30 126 -56','#6f7680',3)+[0,1,2,3,4,5,6].map(i=>{const x=-108+i*36,y=-54+22*(1-(x/126)**2)*.6;return P(`M${x-13} ${y} H${x+13} L${x} ${y+30}Z`,[c,'#e8453c','#3f7fe0','#7ac943'][i%4]);}).join('')},
  /* Lekplatsen */
  gunga:{kat:'lek',n:'Gunga',en:'en gunga',w:210,h:250,c:'#e8453c',akt:'gunga',s:c=>L('M-96 0 L-72 -240 L-48 0 M48 0 L72 -240 L96 0',mork(c),14)+L('M-96 0 L-72 -240 L-48 0 M48 0 L72 -240 L96 0',c,9)+L('M-76 -240 H76',mork(c),16)+L('M-76 -240 H76',c,11)+`<g class="ror">${L('M-26 -238 V-62 M26 -238 V-62','#6f7680',4)}${R(-34,-64,68,11,TRA,4)}</g>`},
  rutsch:{kat:'lek',n:'Rutschkana',en:'en rutschkana',w:300,h:230,c:'#ffcf3f',akt:'rutsch',s:c=>L('M-112 0 V-226 M-70 0 V-226','#e8453c',10)+[-30,-62,-94,-126].map(y=>L(`M-110 ${y} H-72`,'#e8453c',7)).join('')+R(-116,-162,60,12,'#3f7fe0',4)+P('M-124 -222 L-91 -252 L-58 -222Z','#3f7fe0')+L('M-60 -154 Q-10 -140 40 -60 Q66 -16 138 -14',mork(c),34)+L('M-60 -154 Q-10 -140 40 -60 Q66 -16 138 -14',c,28)+L('M-60 -154 Q-10 -140 40 -60 Q66 -16 138 -14',ljus(c,.5),14)+L('M30 -44 V0','#e8453c',8)},
  sand:{kat:'lek',n:'Sandlåda',en:'en sandlåda',w:240,h:90,c:'#ff8a3d',akt:'sand',s:c=>P('M-104 -66 H104 L118 -8 H-118Z','#f7dd9b')+E(-40,-48,26,10,'#eac873')+P('M44 -72 Q60 -84 76 -72 L84 -34 H36Z','#f0cf82')+L('M60 -80 V-100','#8a5a33',3)+P('M60 -100 L80 -93 L60 -86Z','#e8453c')+R(-16,-58,24,24,'#3f7fe0',4)+L('M-14 -58 Q-4 -76 6 -58','#27457f',3)+R(-122,-22,244,20,c,6)},
  studs:{kat:'lek',n:'Studsmatta',en:'en studsmatta',w:220,h:70,c:'#3f7fe0',akt:'studs',s:c=>L('M-84 -40 V-2 M84 -40 V-2 M-34 -28 V0 M34 -28 V0','#6f7680',7)+E(0,-46,108,22,c)+E(0,-48,88,15,'#3b3f4a')},
  karusell:{kat:'lek',n:'Karusell',en:'en karusell',w:240,h:190,c:'#8a5bd6',akt:'karusell',s:c=>E(0,-18,116,20,c)+E(0,-26,112,18,ljus(c,.4))+R(-6,-170,12,146,'#ffcf3f',4)+P('M-110 -134 L0 -190 L110 -134 Q0 -108 -110 -134Z','#e8453c')+P('M-50 -127 L0 -190 L50 -127 Q0 -118 -50 -127Z','#ffffff')+C(0,-190,7,'#ffcf3f')},
  klatter:{kat:'lek',n:'Klätter\u00adställning',en:'en klätterställning',w:220,h:210,c:'#2f9e6e',akt:'klattra',s:c=>[-100,-50,0,50,100].map(x=>L(`M${x} 0 Q${x*.86} -130 ${x*.3} -200`,c,8)).join('')+[-40,-86,-130,-170].map((y,i)=>L(`M${-98+i*15} ${y} Q0 ${y-16} ${98-i*15} ${y}`,['#e8453c','#ffcf3f','#3f7fe0','#ff7eb6'][i],8)).join('')+L('M-32 -200 H32',c,9)},
  bank:{kat:'lek',n:'Bänk',en:'en bänk',w:190,h:100,c:'#c08a57',akt:'sitt',sits:54,s:c=>L('M-74 0 V-96 M74 0 V-96','#3b3f4a',9)+R(-92,-98,184,17,c,5)+R(-92,-76,184,15,c,5)+R(-94,-54,188,15,c,5)},
  boll:{kat:'lek',n:'Boll',en:'en boll',w:50,h:50,c:'#e8453c',akt:'boll',s:c=>`<g class="ror">${C(0,-24,23,'#ffffff')}<path d="M0 -24 L-20 -36 A23 23 0 0 1 0 -47Z M0 -24 L20 -36 A23 23 0 0 1 20 -13Z M0 -24 L-20 -12 A23 23 0 0 0 0 -1Z" fill="${c}"/></g>`},
  mal:{kat:'lek',n:'Fotbollsmål',en:'ett fotbollsmål',w:220,h:140,c:'#ffffff',akt:'mal',s:c=>L('M-84 -120 L-70 -16 M-56 -120 L-46 -16 M-28 -120 L-22 -16 M0 -120 V-16 M28 -120 L22 -16 M56 -120 L46 -16 M84 -120 L70 -16 M-98 -98 H98 M-96 -72 H96 M-94 -46 H94 M-90 -20 H90','#ffffffaa',2.5)+L('M-102 0 V-130 H102 V0','#8a97a3',13)+L('M-102 0 V-130 H102 V0',c,9)},
  glassbil:{kat:'lek',n:'Glassbil',en:'en glassbil',w:260,h:200,c:'#38b6c9',akt:'at',mat:['🍦','🍨','🍧'],s:c=>R(-124,-150,180,126,'#fff6e8',14)+P('M56 -118 H90 Q112 -112 122 -72 V-24 H56Z',c)+P('M66 -106 H86 Q98 -100 106 -74 H66Z','#d6f1fb')+R(-128,-56,186,34,c,6)+R(-96,-122,104,50,'#5a3a4a',5)+[0,1,2,3].map(i=>P(`M${-102+i*29} -132 h29 v16 q-14 12 -29 0Z`,i%2?'#ffffff':'#ff7eb6')).join('')+P('M18 -164 H46 L32 -146Z','#e8a95a')+C(32,-176,15,'#ff9dc4')+C(-78,-20,20,'#3b3f4a')+C(-78,-20,8,'#a8b3bd')+C(84,-20,20,'#3b3f4a')+C(84,-20,8,'#a8b3bd')},
  /* Djurgården */
  ladugard:{kat:'djur',n:'Ladugård',en:'en ladugård',w:320,h:300,c:'#d9483b',akt:'ladugard',s:c=>R(-140,-180,280,180,c,3)+L('M-100 -178 V-4 M-70 -178 V-4 M70 -178 V-4 M100 -178 V-4',mork(c,.86),3)+P('M-160 -176 L-104 -256 L0 -298 L104 -256 L160 -176Z','#6b4a3a')+P('M-124 -180 L-84 -240 L0 -274 L84 -240 L124 -180Z',c)+C(0,-218,24,'#fff6e0')+hjarta(0,-214,1.5,'#e8453c')+R(-58,-126,116,126,'#ffffff',3)+R(-50,-118,48,118,mork(c,.8),2)+R(2,-118,48,118,mork(c,.8),2)+L('M-50 -118 L-2 0 M-2 -118 L-50 0 M2 -118 L50 0 M50 -118 L2 0','#ffffff',6)},
  foderho:{kat:'djur',n:'Foderho',en:'en foderho',w:220,h:80,c:'#c08a57',akt:'fodra',s:c=>L('M-84 -30 L-96 0 M84 -30 L96 0 M-84 -30 L-70 0 M84 -30 L70 0',mork(c),8)+P('M-92 -56 Q-60 -86 -30 -62 Q0 -90 34 -62 Q64 -84 92 -56Z','#f2cf6b')+P('M-50 -58 l10 -24 l12 22Z M20 -58 l12 -26 l10 24Z','#ff8a3d')+C(-8,-66,11,'#e8453c')+P('M-106 -58 H106 L92 -20 H-92Z',c)+L('M-98 -40 H98',mork(c,.86),3)},
  vattenho:{kat:'djur',n:'Vattenho',en:'en vattenho',w:200,h:90,c:'#a8b3bd',akt:'vatten',s:c=>L('M78 -50 V-84 H52 V-74',mork(c),8)+E(0,-52,92,14,c)+`<ellipse class="vatten" cx="0" cy="-52" rx="80" ry="9" fill="#8fd3ff"/>`+P('M-92 -50 Q0 -28 92 -50 L82 -8 Q0 8 -82 -8Z',c)},
  gronsaker:{kat:'djur',n:'Grönsaks\u00adland',en:'ett grönsaksland',w:260,h:80,c:'#ff8a3d',akt:'skorda',s:c=>P('M-112 -60 H112 L128 -4 H-128Z','#8a5a33')+L('M-108 -42 H108 M-116 -20 H116','#6b4426',5)+[[-84,-44],[-42,-44],[0,-44],[42,-44],[84,-44],[-92,-18],[-46,-18],[0,-18],[46,-18],[92,-18]].map(([x,y])=>L(`M${x} ${y-6} q-10 -10 -8 -20 M${x} ${y-6} V${y-30} M${x} ${y-6} q10 -10 8 -20`,'#3f9e4a',4)+E(x,y,8,7,c)).join('')},
  hobal:{kat:'djur',n:'Höbal',en:'en höbal',w:150,h:80,c:'#f2cf6b',akt:'sitt',sits:66,s:c=>R(-72,-72,144,72,c,12)+L('M-56 -52 h26 M-10 -58 h30 M34 -46 h24 M-60 -24 h30 M-6 -18 h26 M38 -20 h20 M-20 -38 h22',mork(c,.86),3)+L('M-32 -72 V0 M32 -72 V0','#c0593a',5)},
  bo:{kat:'djur',n:'Mysigt bo',en:'ett mysigt bo',w:210,h:90,c:'#ff7eb6',akt:'bo',s:(c,o)=>E(0,-30,100,28,'#c9973f')+E(0,-36,82,18,'#8a6230')+(o.kull?`<g class="filt">${P('M-70 -36 Q-50 -84 -6 -78 Q50 -86 70 -36 Q0 -14 -70 -36Z',c)}${hjarta(-28,-50,1.4,'#fff')}${hjarta(8,-58,1.6,'#fff')}${hjarta(38,-46,1.2,'#fff')}</g>`:E(0,-38,58,11,c))+P('M-104 -34 Q0 6 104 -34 Q98 0 0 0 Q-98 0 -104 -34Z','#e3b45a')+L('M-80 -14 l24 -6 M-46 -4 l22 -10 M-6 -6 l24 -6 M34 -10 l20 -8 M66 -12 l18 -12','#b98733',3)},
  hinder:{kat:'djur',n:'Hinder',en:'ett hinder',w:170,h:120,c:'#e8453c',akt:'bana',s:c=>R(-76,-112,14,112,'#ffffff',4)+R(62,-112,14,112,'#ffffff',4)+[-78,-44].map(y=>R(-64,y,128,13,'#ffffff',4)+[-50,-10,30].map(x=>`<rect x="${x}" y="${y+1}" width="20" height="11" fill="${c}"/>`).join('')).join('')+C(-69,-114,9,c)+C(69,-114,9,c)},
  tunnel:{kat:'djur',n:'Tunnel',en:'en tunnel',w:250,h:150,c:'#38b6c9',akt:'bana',s:c=>P('M-116 0 V-70 Q-116 -140 -60 -140 H70 Q116 -140 116 -70 V0Z',c)+[-40,0,40,80].map(x=>L(`M${x} -138 Q${x+36} -110 ${x+34} -2`,ljus(c,.45),9)).join('')+P('M-116 0 V-70 Q-116 -140 -66 -140 Q-16 -140 -16 -70 V0Z',ljus(c,.3))+P('M-102 0 V-68 Q-102 -124 -66 -124 Q-30 -124 -30 -68 V0Z','#27457f')},
  ring:{kat:'djur',n:'Hoppring',en:'en hoppring',w:170,h:230,c:'#ff8a3d',akt:'bana',s:c=>L('M0 -30 V-4 M-46 0 H46','#8a97a3',10)+`<ellipse cx="0" cy="-128" rx="70" ry="94" fill="none" stroke="${mork(c)}" stroke-width="18"/><ellipse cx="0" cy="-128" rx="70" ry="94" fill="none" stroke="${c}" stroke-width="12"/><ellipse cx="0" cy="-128" rx="70" ry="94" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="26 34"/>`+stjarna(0,-226,14,'#ffcf3f')},
  gungbrada:{kat:'lek',n:'Gungbräda',en:'en gungbräda',w:240,h:90,c:'#ff8a3d',akt:'gungbrada',s:c=>P('M-24 0 L0 -44 L24 0Z','#3f7fe0')+`<g class="ror">${R(-116,-52,232,12,c,6)+L('M-86 -54 V-76 M86 -54 V-76','#e8453c',6)}</g>`},
  koja:{kat:'lek',n:'Lekstuga',en:'en lekstuga',w:210,h:210,c:'#ff7eb6',akt:'sitt',sits:26,s:c=>R(-84,-130,168,130,c,4)+L('M-84 -98 H84 M-84 -66 H84 M-84 -34 H84',mork(c,.88),3)+P('M-104 -124 L0 -208 L104 -124Z','#8a5bd6')+hjarta(0,-150,2,'#ffffff')+R(-34,-98,68,98,'#5a3a4a',10)+R(48,-104,28,30,'#a9e0ff',4)+R(-76,-104,28,30,'#a9e0ff',4)+blomma(62,-68,6,'#ffcf3f')+blomma(-62,-68,6,'#ffcf3f')},
  /* Natur */
  talt:{kat:'natur',n:'Tält',en:'ett tält',w:230,h:160,c:'#ff8a3d',akt:'sitt',sits:26,s:c=>P('M-110 0 L0 -154 L110 0Z',c)+P('M-44 0 L0 -120 L44 0Z','#5a3a2a')+P('M0 -120 L-44 0 L-66 0 Z',ljus(c,.4))+P('M0 -120 L44 0 L66 0 Z',ljus(c,.4))+L('M0 -154 V-160',TRA,5)},
  eld:{kat:'natur',n:'Lägereld',en:'en lägereld',w:120,h:110,c:'#ff8a3d',akt:'at',mat:['🌭','🍡','🍞'],s:c=>P('M-28 -16 Q-42 -56 -12 -80 Q-10 -62 4 -106 Q20 -72 22 -58 Q30 -66 30 -76 Q48 -40 30 -16Z',c)+P('M-14 -16 Q-20 -42 2 -64 Q22 -40 16 -16Z','#ffcf3f')+L('M-40 -8 L40 -20 M-40 -20 L40 -8','#8f5a33',12)+[-48,-26,0,26,48].map(x=>E(x,-5,12,7,'#a8b3bd')).join('')},
  hangmatta:{kat:'natur',n:'Hängmatta',en:'en hängmatta',w:280,h:150,c:'#38b6c9',akt:'vila',s:c=>L('M-126 0 V-140 M126 0 V-140','#8f5a33',14)+L('M-126 -118 L-92 -84 M126 -118 L92 -84','#c9ae86',4)+P('M-98 -88 Q0 -22 98 -88 Q70 -34 0 -30 Q-70 -34 -98 -88Z',c)+L('M-66 -62 Q-60 -50 -52 -42 M0 -48 V-32 M66 -62 Q60 -50 52 -42','#ffffff',5)},
  post:{kat:'natur',n:'Brevlåda',en:'en brevlåda',w:80,h:130,c:'#ffcf3f',akt:'post',s:c=>R(-6,-70,12,70,TRA,3)+P('M-34 -66 V-100 Q-34 -122 0 -122 Q34 -122 34 -100 V-66Z',c)+L('M-20 -96 H20',mork(c,.6),5)+R(-14,-88,28,17,'#ffffff',2)+hjarta(0,-78,.6,'#e8453c')},
  trad:{kat:'natur',n:'Träd',en:'ett träd',w:190,h:280,c:'#2f9e6e',akt:'at',mat:['🍎'],s:c=>P('M-16 0 L-11 -130 H11 L18 0Z','#8f5a33')+C(-46,-150,42,c)+C(46,-150,42,c)+C(0,-140,42,c)+C(0,-212,52,c)+`<circle cx="0" cy="-168" r="50" fill="${c}"/>`+[[-50,-150],[30,-190],[48,-140],[-20,-222],[0,-150]].map(p=>C(p[0],p[1],8,'#e8453c')).join('')},
  gran:{kat:'natur',n:'Gran',en:'en gran',w:160,h:270,c:'#2f9e6e',akt:'tand',s:(c,o)=>(o.pa?`<circle cx="0" cy="-140" r="130" fill="#fff3a8" opacity=".5"/>`:'')+R(-10,-34,20,34,'#8f5a33',3)+P('M-76 -28 L0 -150 L76 -28Z',c)+P('M-62 -96 L0 -206 L62 -96Z',c)+P('M-46 -160 L0 -256 L46 -160Z',c)+stjarna(0,-258,o.pa?24:17,'#ffcf3f')+[[-34,-48],[10,-62],[40,-44],[-20,-114],[24,-120],[0,-180]].map((p,i)=>C(p[0],p[1],7,FARGER[[0,2,6,9][i%4]])).join('')},
  buske:{kat:'natur',n:'Buske',en:'en buske',w:140,h:80,c:'#7ac943',akt:'gom',s:c=>C(-40,-28,28,c)+C(40,-28,28,c)+C(0,-42,36,c)+`<rect x="-44" y="-34" width="88" height="32" rx="14" fill="${c}"/>`},
  blommor:{kat:'natur',n:'Blommor',en:'några blommor',w:110,h:80,c:'#ff7eb6',akt:'lukta',s:c=>L('M-34 0 V-40 M0 0 V-56 M34 0 V-42 M-34 -14 q-10 -8 -12 -2 M0 -18 q12 -10 14 -2 M34 -12 q10 -8 12 -2','#2f9e6e',5)+blomma(-34,-46,11,c)+blomma(0,-62,12,'#ffffff')+blomma(34,-48,11,'#8a5bd6')},
  vaxt:{kat:'natur',n:'Krukväxt',en:'en krukväxt',w:90,h:130,c:'#ff8a3d',akt:'lukta',s:c=>P('M0 -44 Q-44 -70 -34 -112 Q-4 -96 0 -44Z','#2f9e6e')+P('M0 -44 Q44 -70 34 -112 Q4 -96 0 -44Z','#2f9e6e')+P('M0 -44 Q-16 -90 0 -128 Q16 -90 0 -44Z','#7ac943')+P('M-28 -46 H28 L20 0 H-20Z',c)+R(-32,-54,64,13,c,4)},
  damm:{kat:'natur',n:'Damm',en:'en damm',w:300,h:90,c:'#8fd3ff',golv:1,akt:'fiska',s:c=>E(0,-44,146,42,'#d9c08a')+E(0,-44,132,34,c)+L('M-60 -54 q14 -8 28 0 M30 -36 q14 -8 28 0 M-20 -28 q12 -6 24 0','#ffffff',4)+E(76,-54,20,8,'#7ac943')+blomma(78,-60,6,'#ff7eb6')},
  filt:{kat:'natur',n:'Picknickfilt',en:'en picknickfilt',w:240,h:80,c:'#e8453c',golv:1,akt:'at',mat:['🍓','🥪','🍉','🍪'],s:c=>P('M-90 -72 H90 L118 -6 H-118Z','#ffffff')+[0,2,4].map(i=>`<path d="M${-90+i*36} -72 h36 l${(i-2)*4+6} 66 h-46Z" fill="${c}" opacity=".6"/>`).join('')+`<path d="M-104 -46 H104 L110 -26 H-110Z" fill="${c}" opacity=".45"/>`+R(-24,-62,52,30,TRA,7)+L('M-18 -62 Q2 -92 22 -62',mork(TRA),5)+C(56,-34,9,'#7ac943')},
  staket:{kat:'natur',n:'Staket',en:'ett staket',w:220,h:80,c:'#ffffff',akt:'hoppa',s:c=>R(-108,-54,216,10,c,3)+R(-108,-28,216,10,c,3)+[-96,-64,-32,0,32,64,96].map(x=>P(`M${x-10} 0 V-62 L${x} -76 L${x+10} -62 V0Z`,c)).join('')},
  fontan:{kat:'natur',n:'Fontän',en:'en fontän',w:200,h:170,c:'#a8b3bd',akt:'fontan',s:c=>`<g class="vatten">${L('M0 -150 Q-44 -168 -58 -92 M0 -150 Q44 -168 58 -92 M0 -150 Q-20 -160 -28 -92 M0 -150 Q20 -160 28 -92','#8fd3ff',6)}</g>`+R(-9,-116,18,90,c,4)+E(0,-90,64,13,c)+E(0,-93,54,8,'#8fd3ff')+P('M-96 -44 H96 L84 0 H-84Z',c)+E(0,-44,96,17,c)+E(0,-45,84,11,'#8fd3ff')},
  snogubbe:{kat:'natur',n:'Snögubbe',en:'en snögubbe',w:120,h:190,c:'#e8453c',akt:'krama',s:c=>L('M-34 -96 L-62 -122 M34 -96 L62 -122','#8f5a33',5)+C(0,-38,40,'#ffffff')+C(0,-94,30,'#ffffff')+C(0,-140,24,'#ffffff')+oga(-8,-145,3.5)+oga(8,-145,3.5)+P('M0 -140 L24 -134 L0 -131Z','#ff8a3d')+L('M-22 -118 Q0 -108 22 -118',c,10)+R(-26,-166,52,8,'#3b3f4a',3)+R(-17,-192,34,28,'#3b3f4a',3)+C(0,-96,3,'#3b3f4a')+C(0,-82,3,'#3b3f4a')},
  moln:{kat:'natur',n:'Moln',en:'ett moln',w:170,h:80,c:'#ffffff',vagg:1,akt:'regn',s:c=>`<g fill="${c}"><circle cx="-44" cy="-30" r="26"/><circle cx="-8" cy="-46" r="34"/><circle cx="36" cy="-34" r="28"/><rect x="-66" y="-34" width="130" height="32" rx="16"/></g>`},
  solen:{kat:'natur',n:'Sol',en:'en sol',w:110,h:110,c:'#ffcf3f',vagg:1,akt:'sol',s:c=>[...Array(10)].map((_,i)=>`<path transform="translate(0 -55) rotate(${i*36})" d="M-6 -37 L0 -53 L6 -37Z" fill="#ff9d3d"/>`).join('')+C(0,-55,33,c)+oga(-11,-60,4)+oga(11,-60,4)+L('M-12 -46 Q0 -36 12 -46','#a9642a',4)},
  regnbage:{kat:'natur',n:'Regnbåge',en:'en regnbåge',w:300,h:150,c:'#e8453c',vagg:1,akt:'regnbage',s:c=>[c,'#ff8a3d','#ffcf3f','#7ac943','#3f7fe0','#8a5bd6'].map((f,i)=>`<path d="M${-138+i*12} -4 A${138-i*12} ${138-i*12} 0 0 1 ${138-i*12} -4" fill="none" stroke="${f}" stroke-width="12.5"/>`).join('')}
};
/* Väggar, golv och tak. Mönstren ritas i rutor om 80. */
const VAGG={
  gul:{n:'Gul randig',b:'#ffeeb8',m:'<rect width="40" height="80" fill="#ffe39a"/>'},
  rosa:{n:'Rosa hjärtan',b:'#ffd9e8',m:hjarta(20,26,1.1,'#ffb0cf')+hjarta(60,66,1.1,'#ffb0cf')},
  bla:{n:'Blå stjärnor',b:'#cfe6ff',m:stjarna(20,20,10,'#fff')+stjarna(60,60,10,'#fff')},
  gron:{n:'Grön prickig',b:'#d5f0cf',m:'<circle cx="20" cy="20" r="8" fill="#b4e0aa"/><circle cx="60" cy="60" r="8" fill="#b4e0aa"/>'},
  lila:{n:'Lila blommor',b:'#e6dbfb',m:blomma(20,20,7,'#c9b3f3')+blomma(60,60,7,'#c9b3f3')},
  kakel:{n:'Kakel',b:'#e8f7fb',m:'<path d="M0 0H80M0 40H80M0 0V80M40 0V80" stroke="#b5dbe6" stroke-width="4"/>'},
  tegel:{n:'Tegel',b:'#d98a6a',m:'<path d="M0 0H80M0 40H80M20 0V40M60 40V80" stroke="#f3c9b5" stroke-width="5"/>'},
  tra:{n:'Trävägg',b:'#e0b583',m:'<path d="M0 0V80M40 0V80" stroke="#c4935e" stroke-width="4"/>'},
  dag:{n:'Dag ute',b:'#aee2ff',ute:'#8fd06f'},
  kvall:{n:'Kväll ute',b:'#ffc7a0',ute:'#8aa86a'},
  natt:{n:'Natt ute',b:'#2c3b73',ute:'#3f6b57',m:stjarna(20,24,4,'#fff')+stjarna(62,58,3,'#ffe9a3')},
  vinter:{n:'Vinter ute',b:'#d3e9f7',ute:'#f7fbff',m:'<circle cx="14" cy="20" r="3.5" fill="#fff"/><circle cx="54" cy="44" r="4" fill="#fff"/><circle cx="30" cy="68" r="3" fill="#fff"/>'}
};
const GOLV={
  tra:{n:'Trägolv',b:'#d9a66e',m:'<path d="M0 0H80M0 27H80M0 54H80M30 0V27M60 27V54M12 54V80" stroke="#b9844d" stroke-width="3"/>'},
  rutor:{n:'Rutigt',b:'#ffffff',m:'<rect width="40" height="40" fill="#c5dcea"/><rect x="40" y="40" width="40" height="40" fill="#c5dcea"/>'},
  rosa:{n:'Rosa matta',b:'#f7b6cf',m:'<circle cx="20" cy="20" r="3" fill="#fff8"/><circle cx="60" cy="60" r="3" fill="#fff8"/>'},
  bla:{n:'Blått golv',b:'#93bfe8',m:'<path d="M0 0H80M0 40H80M0 0V80M40 0V80" stroke="#7aa9d6" stroke-width="3"/>'},
  gras:{n:'Gräs',b:'#86cf62',m:'<path d="M14 30l4-12 4 12M54 66l4-12 4 12M60 22l3-8 3 8" stroke="#64ad44" stroke-width="3" fill="none"/>'},
  sand:{n:'Sand',b:'#f3dc9f',m:'<circle cx="16" cy="20" r="2.5" fill="#d9bb71"/><circle cx="56" cy="36" r="2.5" fill="#d9bb71"/><circle cx="30" cy="64" r="2.5" fill="#d9bb71"/>'},
  sno:{n:'Snö',b:'#f4faff',m:'<circle cx="20" cy="26" r="3" fill="#cfe4f3"/><circle cx="60" cy="60" r="3" fill="#cfe4f3"/>'},
  sten:{n:'Stenplattor',b:'#c9ced4',m:'<path d="M0 0H80M0 40H80M20 0V40M60 40V80" stroke="#a9b1ba" stroke-width="4"/>'}
};
window.DB_FIG={djur,MONSTER,PRYL,FARGER,HUD,HARF,OGON,DELAR,SAKER,DJUR,VAGG,GOLV,docka,mork,ljus,hjarta,stjarna};
})();
