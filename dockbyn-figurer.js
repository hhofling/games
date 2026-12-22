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
  hund:{n:'Tuffs',art:'Hund',en:'en hund',w:120,h:100,topp:1.1,s:()=>`<g class="svans">${lem('M-44 -50 Q-62 -62 -58 -80','#c98a4e',9)}</g>`+benpar([-34,-22,22,34],-34,28,'#c98a4e',10)+E(-2,-46,46,22,'#c98a4e')+E(4,-40,26,13,'#f6e3c8')+E(44,-72,27,24,'#c98a4e')+E(22,-70,9,20,'#7c4a28')+E(62,-74,8,18,'#7c4a28')+E(50,-61,14,10,'#f6e3c8')+oga(38,-77)+oga(54,-77)+E(51,-66,5,3.5,'#2a2024')+L('M51 -62 V-58 Q46 -53 42 -57 M51 -58 Q56 -53 60 -57','#5a3420',2.5)+L('M28 -52 Q44 -44 58 -50','#e8453c',6)},
  katt:{n:'Maja',art:'Katt',en:'en katt',w:110,h:95,topp:1,s:()=>`<g class="svans">${lem('M-38 -40 Q-64 -46 -56 -84','#9aa3ad',8)}</g>`+benpar([-28,-18,18,28],-28,23,'#9aa3ad',9)+E(-2,-38,38,19,'#9aa3ad')+L('M-20 -55 V-44 M-8 -57 V-45 M4 -57 V-46','#6c757f',4)+P('M20 -78 L18 -100 L36 -86Z','#9aa3ad')+P('M58 -78 L60 -100 L42 -86Z','#9aa3ad')+E(39,-68,24,21,'#9aa3ad')+oga(31,-71)+oga(47,-71)+P('M36 -63 H42 L39 -59Z','#ff8aa5',1)+L('M39 -59 Q34 -54 30 -57 M39 -59 Q44 -54 48 -57','#4d555e',2.2)+L('M24 -62 H10 M25 -58 L12 -54 M54 -62 H68 M53 -58 L66 -54','#ffffff',1.8)},
  kanin:{n:'Nosan',art:'Kanin',en:'en kanin',w:80,h:105,topp:.9,hopp:1,s:()=>E(8,-88,7,24,'#fff')+E(26,-88,7,24,'#fff')+E(8,-86,3,17,'#ffc1d3')+E(26,-86,3,17,'#ffc1d3')+C(-30,-26,9,'#fff')+E(-4,-26,28,22,'#fff')+E(-10,-5,16,6,'#fff')+E(17,-5,10,5,'#fff')+E(17,-54,21,19,'#fff')+oga(10,-57)+oga(25,-57)+E(18,-49,3.5,2.5,'#ff8aa5')+L('M18 -46 Q14 -42 11 -45 M18 -46 Q22 -42 25 -45','#8a97a3',2)},
  ponny:{n:'Karamell',art:'Ponny',en:'en ponny',w:200,h:190,topp:1.5,s:()=>`<g class="svans">${P('M-70 -96 Q-100 -90 -92 -40 Q-80 -52 -64 -78Z','#fff1cf')}</g>`+benpar([-56,-38,34,52],-60,50,'#b5713c',14)+E(-4,-82,72,34,'#b5713c')+P('M36 -92 L56 -156 L88 -140 L70 -72Z','#b5713c')+P('M56 -164 L62 -184 L72 -164Z','#b5713c')+E(82,-146,32,20,'#b5713c')+E(104,-140,14,14,'#e6b98a')+oga(80,-152,5)+`<circle cx="108" cy="-142" r="2" fill="#5a3420"/>`+L('M98 -132 Q106 -128 112 -132','#5a3420',2.5)+P('M54 -168 Q34 -150 32 -100 Q44 -104 48 -122 Q54 -128 54 -142 Q66 -150 70 -170Z','#fff1cf')+P('M-26 -114 Q-4 -122 20 -112 L18 -86 Q-4 -80 -24 -88Z','#e8453c')},
  anka:{n:'Plask',art:'Anka',en:'en anka',w:80,h:80,topp:.8,vagg:1,s:()=>benpar([-8,8],-14,9,'#ff8a3d',5)+P('M-36 -40 Q-30 -8 4 -10 Q32 -12 30 -36 Q0 -34 -18 -34 Q-28 -34 -36 -40Z','#ffe06a')+E(20,-52,18,17,'#ffe06a')+P('M34 -54 L54 -48 L34 -42Z','#ff8a3d')+oga(24,-57)+P('M-18 -30 Q0 -34 10 -26 Q-2 -14 -18 -30Z','#f2c53d')},
  igelkott:{n:'Pigge',art:'Igelkott',en:'en igelkott',w:80,h:60,topp:.6,s:()=>benpar([-18,-8,10,20],-10,5,'#e6c29a',6)+P('M-36 -12 L-44 -22 L-34 -24 L-38 -36 L-26 -34 L-26 -48 L-14 -42 L-8 -55 L0 -44 L10 -52 L14 -38 L24 -40 L24 -10Z','#7c5a3e')+P('M14 -34 Q34 -36 46 -16 Q34 -4 14 -8Z','#f2d6b3')+oga(28,-23,3.4)+C(46,-16,4,'#2a2024')+L('M34 -12 Q38 -10 41 -13','#7c5a3e',2)}
};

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
  /* Affären */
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
  /* Natur */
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
window.DB_FIG={FARGER,HUD,HARF,OGON,DELAR,SAKER,DJUR,VAGG,GOLV,docka,mork,ljus,hjarta,stjarna};
})();
