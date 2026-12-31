/* Dockbyn 3D: själva byn. Sparning, ljud, hus, vägval, figurernas rörelser, kamera och ljus.
   x går åt höger, z mot den som tittar, y uppåt. En docka är ungefär 1,9 hög. */
'use strict';
const {FARGER,HUD,HARF,OGON,DELAR,SAKER,DJUR,VAGG,GOLV}=DB_FIG,PRAT=DB_PRAT,{INFO,LITEN}=D3,PI=Math.PI,V3=THREE.Vector3;
const $=id=>document.getElementById(id),slump=a=>a[Math.random()*a.length|0],kl=(v,a,b)=>Math.max(a,Math.min(b,v)),LUGN=matchMedia('(prefers-reduced-motion:reduce)').matches;
const blanda=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const vinkel=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a;};
const avst=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);

/* ================= Startbyn ================= */
const HUSEN={hus:{x:-13,z:-8,w:14,d:9,h:3},affar:{x:9,z:-8,w:13,d:9,h:3}}; // dörren sitter mitt på framsidan (+z)
const DORR=2.3,KANT={x0:-25,x1:25.5,z0:-16.5,z1:20};
const PLATSER3={hus:[-13,-6.5],affar:[9,-6.5],lekplats:[-13,8.6],tradgard:[12.5,9],torg:[0,3.4]};
const f_=(...a)=>Object.fromEntries(['topp','nedre','hel','jacka','skor','hatt','extra'].map((k,i)=>[k,FARGER[a[i]]]));
const dk=(namn,o,f)=>({namn,hud:0,har:'kort',harf:1,ogon:0,frak:0,skagg:0,topp:'tshirt',nedre:'byxor',hel:'',jacka:'',skor:'gympa',hatt:'',extra:[],pers:'glad',...o,f});
const START_DOCKOR=()=>({
  nova:dk('Nova',{hud:4,har:'afro',harf:0,topp:'stjarna',nedre:'tyll',pers:'nyfiken'},f_(8,9,7,5,12,2,2)),
  ella:dk('Ella',{har:'tofsar',harf:4,ogon:1,hel:'prick',skor:'ballerina',frak:1,pers:'kramig'},f_(9,6,0,9,0,0,9)),
  sam:dk('Sam',{hud:1,har:'rufs',harf:2,ogon:2,topp:'fotboll',nedre:'shorts',pers:'busig'},f_(6,12,0,7,1,0,0)),
  amir:dk('Amir',{hud:2,har:'lockar',harf:0,topp:'randig',nedre:'jeans',extra:['glas'],pers:'lugn'},f_(3,7,6,4,0,6,14)),
  lova:dk('Lova',{hud:3,har:'svans',topp:'linne',nedre:'blomkjol',skor:'ballerina',hatt:'rosett'},f_(10,5,9,9,10,2,2)),
  tuva:dk('Tuva',{har:'flator',harf:5,ogon:2,frak:1,topp:'luva',skor:'stovlar',pers:'blyg'},f_(4,11,3,2,2,3,11)),
  leo:dk('Leo',{hud:5,harf:0,topp:'hjarta',hatt:'keps',pers:'busig'},f_(2,6,1,0,0,0,1)),
  farmor:dk('Farmor Siv',{hud:1,har:'knut',harf:6,ogon:1,hel:'klanning',jacka:'kofta',skor:'ballerina',extra:['glas'],pers:'kramig'},f_(8,8,8,9,11,8,14)),
  morfar:dk('Morfar Bo',{harf:6,ogon:1,skagg:1,topp:'skjorta',nedre:'jeans',skor:'stovlar',hatt:'keps',pers:'lugn'},f_(3,7,4,4,4,4,4)),
  yasmin:dk('Yasmin',{hud:2,har:'lugg',harf:0,hatt:'sjal',topp:'hjarta',nedre:'blomkjol',extra:['vaska']},f_(12,9,9,9,8,5,1)),
  alva:dk('Alva',{har:'svans',harf:2,ogon:2,topp:'randig',nedre:'shorts',frak:1,pers:'modig'},f_(1,7,1,1,3,1,1)),
  kenji:dk('Kenji',{hud:1,har:'rufs',harf:0,hel:'hjalte',pers:'busig'},f_(3,14,14,14,0,0,0))
});
const DJURPERS={hund:'busig',katt:'trott',kanin:'nyfiken',ponny:'modig',anka:'glad',igelkott:'blyg',gris:'glad',far:'lugn',ko:'lugn',rav:'busig',skoldpadda:'trott',papegoja:'nyfiken',enhorning:'kramig',drake:'busig'};
const START_DJUR=()=>Object.fromEntries(Object.keys(DJUR).map(a=>[a,{art:a,namn:DJUR[a].n,farg:'',farg2:'',monster:'',mfarg:'#ffffff',pryl:[],pfarg:'#e8453c',lat:'',mat:'',stl:1,pers:DJURPERS[a],matt:1,matT:0,tran:{},unge:0,bana:0,foraldrar:[]}]));
const START_POS={'k:nova':[1.9,2.6],'k:ella':[-2.3,2.6],'k:sam':[-9.6,8.6],'k:amir':[12.6,-6.6],'k:lova':[7.4,-8.2],'k:tuva':[-16.5,8.8],'k:leo':[-7.4,9.2],'k:farmor':[-11.4,-8.4],'k:morfar':[9.6,8.4],'k:yasmin':[-4.6,13.6],'k:alva':[-9.2,13.6],'k:kenji':[4.2,3.2],
  'd:hund':[-4.8,3.2],'d:katt':[-16.3,-9.4],'d:kanin':[9,9.6],'d:ponny':[14.5,10.4],'d:anka':[17.6,14.6],'d:igelkott':[6.4,3.3],'d:gris':[17.6,7.6],'d:far':[13.4,7.8],'d:ko':[17.4,3.9],'d:rav':[6.4,14],'d:skoldpadda':[11.4,14.3],'d:papegoja':[2.6,-1.6],'d:enhorning':[20.5,11],'d:drake':[-20,12.6]};
const s_=(t,x,z,r=0,o)=>({t,x,z,r,...o}),Q=PI/2;
const START_SAKER=()=>[
  // huset
  s_('matta',-17.3,-9.4),s_('soffa',-17.3,-11.75),s_('lampa',-15.7,-11.9),s_('tavla',-14.6,-12.38),s_('fonster',-17.3,-12.38),s_('hylla',-19.65,-9.6,Q),s_('lada',-19.4,-11.4,Q),s_('tv',-17.3,-6.9,PI),s_('sang',-18.6,-4.4,0),s_('spegel',-19.88,-6.3,Q),s_('garderob',-16.2,-4.05,PI),
  s_('piano',-12.7,-11.9),s_('klocka',-11.1,-12.38),s_('kyl',-9.9,-11.9),s_('spis',-8.7,-11.9),s_('fonster',-8.7,-12.38),s_('bord',-9.2,-8.9),s_('stol',-9.2,-7.8,PI),s_('stol',-9.2,-10,0,{c:'#38b6c9'}),s_('bad',-6.7,-5.6,Q),s_('handfat',-8.9,-4.1,PI),s_('korg',-14.4,-10.6),s_('fonster',-17.6,-3.42,0),s_('fonster',-8.4,-3.42,0),
  // affären
  s_('skylt',9,-3.4),s_('fonster',4.7,-3.42),s_('fonster',13.3,-3.42),s_('rea',9,-12.38),s_('kassa',12.6,-5.7),s_('brod',4.2,-11.9),s_('mjolk',6,-11.9),s_('leksaker',7.8,-11.9),s_('godis',9.6,-11.9),s_('glass',12.2,-11.6),s_('frukt',3.2,-8.2,Q),s_('klad',14.9,-9,-Q),s_('spegel',15.38,-6.9,-Q),s_('vagn',4.4,-5.2,0),s_('popcorn',14.5,-2.2),s_('blomstand',5.2,-2.3),
  // torget
  s_('fontan',0,0),s_('bank',-3.2,-1,Q),s_('bank',3.2,-1,-Q),s_('post',-10.6,-2.5),s_('regnbage',-2,-15.2,0,{s:1.8}),s_('moln',-9,-15.5),s_('moln',6,-15),s_('solen',1.6,-15.5),s_('blommor',-5,-2.6),s_('blommor',-15.6,-2.6),s_('buske',-19.4,-2.4),s_('buske',2.4,-5.2),
  // lekplatsen
  s_('gunga',-19.4,6.6),s_('rutsch',-12.6,5.4),s_('sand',-6.4,6.3),s_('studs',-18.2,11.2),s_('karusell',-13.1,11.6),s_('klatter',-7.2,11.6),s_('gungbrada',-21.4,15.4),s_('bank',-15.6,8,0,{c:'#38b6c9'}),s_('boll',-10,9.4),s_('mal',-13.6,16.9,PI),s_('glassbil',-5,17,PI),s_('koja',-22.4,10.4,Q),s_('trad',-22.6,3.4),s_('trad',-3.6,9.4),s_('gran',-23.4,18),
  // trädgården
  s_('ladugard',21.4,5.4,-.35),s_('foderho',15.2,5.2),s_('vattenho',15.4,8.6),s_('hobal',21,9),s_('gronsaker',7.8,6.4),s_('bo',11.4,5.6),s_('hinder',7.4,11.6,Q),s_('tunnel',10.6,11.6),s_('ring',13.8,11.6,Q),s_('damm',19.6,14.6),s_('hangmatta',6.6,17),s_('talt',12.2,17.2,0),s_('eld',9.6,16.8),s_('filt',16,17.6),s_('trad',4.4,9.4),s_('trad',23.6,12),s_('gran',23.4,18),s_('buske',4.2,14.6),s_('blommor',11.8,8.2),s_('blommor',23,1.8),
  s_('staket',6.4,2.4+1.6,0),s_('staket',8.6,4,0),s_('staket',10.8,4,0),s_('staket',15.2,2.6,0)
];

/* ================= Spara ================= */
const NYCKEL='dockbyn3d-v1',MAXFIG=46,MAXSAK=170,VAXA=5;
const arFarg=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v),text=(v,n,r)=>typeof v==='string'&&v.trim()?v.trim().slice(0,n):r,tal=(v,r)=>Number.isFinite(+v)?+v:r;
function renDocka(q,b){
  if(!q||typeof q!=='object'||!q.f)return null;const m={...b,...q,f:{...b.f}};for(const c in b.f)if(arFarg(q.f[c]))m.f[c]=q.f[c];
  m.namn=text(q.namn,12,b.namn);m.extra=Array.isArray(m.extra)?m.extra.filter(e=>DELAR.extra[e]):[];
  if(!HUD[m.hud])m.hud=0;if(!HARF[m.harf])m.harf=0;if(!OGON[m.ogon])m.ogon=0;if(!DELAR.topp[m.topp])m.topp='tshirt';if(!DELAR.nedre[m.nedre])m.nedre='byxor';if(!DELAR.har[m.har])m.har='kort';if(!PRAT.PERS[m.pers])m.pers=b.pers||'glad';
  for(const k of ['hel','jacka','skor','hatt'])if(m[k]&&!DELAR[k][m[k]])m[k]='';return m;
}
function renDjur(q,b){
  if(!q||!DJUR[q.art])return null;const s=START_DJUR()[q.art],m={...s,...b};
  for(const k of ['farg','farg2','mfarg','pfarg'])if(arFarg(q[k]))m[k]=q[k];
  m.namn=text(q.namn,12,m.namn);m.stl=kl(tal(q.stl,1),.5,1.6);if(PRAT.PERS[q.pers])m.pers=q.pers;if(DB_FIG.MONSTER[q.monster])m.monster=q.monster;if(Array.isArray(q.pryl))m.pryl=q.pryl.filter(p=>DB_FIG.PRYL[p]);
  if(PRAT.LATEN.includes(q.lat))m.lat=q.lat;if(PRAT.MATEN.includes(q.mat))m.mat=q.mat;
  m.matt=kl(tal(q.matt,1)|0,0,3);m.matT=Math.min(Date.now(),tal(q.matT,0));m.unge=kl(tal(q.unge,0)|0,0,VAXA);m.bana=tal(q.bana,0);if(q.tran&&typeof q.tran==='object')for(const k in q.tran)if(KONSTER[k])m.tran[k]=kl(q.tran[k]|0,0,3);
  if(Array.isArray(q.foraldrar))m.foraldrar=q.foraldrar.filter(n=>typeof n==='string').map(n=>n.slice(0,12)).slice(0,2);return m;
}
const KONSTER={sitt:['🐕','Sitt','sitt'],tass:['🐾','Vacker tass','tass'],rulla:['🌀','Rulla runt','rulla'],bakben:['🙌','Stå på bakbenen','bakben'],hopp:['🦘','Hoppa högt','hopp'],dans:['💃','Dansa','dans'],sjung:['🎤','Sjunga','sjung']};
const START_HUS=()=>({hus:{v:'gul',g:'tra',ut:'#fff3d6',tak:FARGER[0]},affar:{v:'bla',g:'rutor',ut:'#ffd9e8',tak:FARGER[5]}});
function las(){
  const D={v:1,aktiv:null,dockor:START_DOCKOR(),djur:START_DJUR(),saker:START_SAKER(),pos:{},hus:START_HUS(),hjartan:{},ljud:true,foljer:[],kassa:0,natt:false,mark:'gras'};
  const hamta=(g,egna)=>{
    for(const k in g.dockor||{}){const b=D.dockor[k]||(/^n\d+$/.test(k)?dk('Kompis',{},f_(6,7,9,3,0,2,9)):null);const m=b&&renDocka(g.dockor[k],b);if(m)D.dockor[k]=m;}
    for(const k in g.djur||{}){if(!D.djur[k]&&!/^a\d+$/.test(k))continue;if(!egna&&!D.djur[k]&&Object.keys(D.djur).length+Object.keys(D.dockor).length>=36)continue;const m=renDjur(g.djur[k]);if(m)D.djur[k]=m;}
  };
  try{
    const g=JSON.parse(localStorage.getItem(NYCKEL));
    if(g&&typeof g==='object'){
      hamta(g,true);
      if(Array.isArray(g.saker))D.saker=g.saker.filter(q=>q&&SAKER[q.t]&&Number.isFinite(q.x)&&Number.isFinite(q.z)).slice(0,MAXSAK).map(q=>({t:q.t,x:kl(q.x,-30,30),z:kl(q.z,-22,24),r:tal(q.r,0),...(arFarg(q.c)?{c:q.c}:{}),...(q.s?{s:kl(tal(q.s,1),.5,2)}:{}),...(q.pa?{pa:1}:{}),...(q.m?{m:q.m|0}:{})}));
      for(const t in g.pos||{}){const p=g.pos[t];if(Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1]))D.pos[t]=[p[0],p[1]];}
      for(const h in D.hus){const q=(g.hus||{})[h]||{};if(VAGG[q.v])D.hus[h].v=q.v;if(GOLV[q.g])D.hus[h].g=q.g;if(arFarg(q.ut))D.hus[h].ut=q.ut;if(arFarg(q.tak))D.hus[h].tak=q.tak;}
      if(D.dockor[g.aktiv])D.aktiv=g.aktiv;for(const k in g.hjartan||{})if(D.dockor[k])D.hjartan[k]=kl(tal(g.hjartan[k],0)|0,0,9999);
      D.ljud=g.ljud!==false;D.kassa=tal(g.kassa,0);D.natt=!!g.natt;if(['gras','sno','sand'].includes(g.mark))D.mark=g.mark;
      if(Array.isArray(g.foljer))D.foljer=g.foljer.filter(t=>typeof t==='string'&&post(t,D)&&t!=='k:'+D.aktiv).slice(0,6);
    }else{const g2=JSON.parse(localStorage.getItem('dockbyn-v1'));if(g2&&typeof g2==='object'){hamta(g2);D.ljud=g2.ljud!==false;D.lanade=1;}} // första gången: låna dockorna från Dockbyn
  }catch(e){}
  return D;
}
function post(t,d=D){return t[0]==='k'?d.dockor[t.slice(2)]:d.djur[t.slice(2)];}
const D=las(),jag=()=>D.dockor[D.aktiv],namn=t=>post(t).namn;
let sparaT=0;function spara(){for(const o of fig)if(!o.lek)D.pos[o.t]=[+o.hem.x.toFixed(2),+o.hem.z.toFixed(2)];try{localStorage.setItem(NYCKEL,JSON.stringify(D));}catch(e){}}
const nyttId=(o,b)=>{let i=1;while(o[b+i])i++;return b+i;};

/* ================= Ljud och röst ================= */
let ac=null;
function ton(fr,t=0,l=.15,ty='sine',v=.13){
  if(!D.ljud)return;
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.value=fr;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+l);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+l);}catch(e){}
}
const plopp=()=>ton(520,0,.09),glad=()=>[523,659,784,1047].forEach((x,i)=>ton(x,i*.09,.22,'triangle')),melodi=()=>[262,262,392,392,440,440,392,349,349,330,330,294,294,262].forEach((x,i)=>ton(x,i*.36+(i>6?.3:0),.36,'triangle',.15));
const SKAMTROST=/eloquence|espeak|compact|\b(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/i,MANSROST=/Mattias|Oskar|Erik|Bengt|\bmale\b/i,arMan={sam:1,amir:1,leo:1,morfar:1,kenji:1};
function rostPoang(v){const n=v.name+' '+(v.voiceURI||'');let p=0;if(SKAMTROST.test(n))p-=100;if(/natural|neural/i.test(n))p+=60;else if(/premium/i.test(n))p+=55;else if(/enhanced|förbättrad|utökad/i.test(n))p+=45;else if(/siri/i.test(n))p+=40;else if(/online|google/i.test(n))p+=30;if(!v.localService&&navigator.onLine===false)p-=80;if(v.default)p+=1;return p;}
function valjRost(id,lokal){
  const l=speechSynthesis.getVoices().filter(v=>/^sv/i.test(v.lang)&&(!lokal||v.localService)).map(v=>[rostPoang(v),v]).sort((a,b)=>b[0]-a[0]);if(!l.length)return null;
  const topp=l.filter(x=>x[0]>=l[0][0]-5).map(x=>x[1]);if(topp.length<2||!id)return topp[0];
  const man=topp.filter(v=>MANSROST.test(v.name)),kv=topp.filter(v=>!MANSROST.test(v.name));let h=0;for(const c of id)h=h*7+c.charCodeAt(0)|0;h=Math.abs(h);const g=PRAT.DOCKOR[id]?(arMan[id]?man:kv):topp;return g.length?g[h%g.length]:topp[0];
}
function sag(t,pitch=1.1,id){
  if(!D.ljud||!('speechSynthesis' in window))return;const txt=t.replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F\u200D]/gu,'').replace(/ \.\.\. ?/g,', ').trim();if(!txt)return;
  const tala=lokal=>{const u=new SpeechSynthesisUtterance(txt),v=valjRost(id,lokal);u.lang='sv-SE';if(v)u.voice=v;u.rate=.95;u.pitch=1+(pitch-1)*(v&&rostPoang(v)>=40?.25:.45);u.onerror=e=>{if(!lokal&&v&&!v.localService&&!/interrupted|canceled|not-allowed/.test(e.error))tala(true);};tala.u=u;speechSynthesis.speak(u);};
  try{speechSynthesis.cancel();tala(false);}catch(e){}
}
const tyst=()=>{try{speechSynthesis.cancel();}catch(e){}};try{speechSynthesis.getVoices();}catch(e){}

/* ================= Scen och ljus ================= */
const canvas=$('scen'),HOG=/[?&]kval=hog/.test(location.search);
let renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});}catch(e){$('fel').hidden=false;throw e;}
renderer.outputEncoding=THREE.sRGBEncoding;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
let prK=Math.min(2,window.devicePixelRatio||1);renderer.setPixelRatio(prK);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.25,190);scene.fog=new THREE.Fog('#c9ecff',55,120);
const farg=h=>new THREE.Color(h).convertSRGBToLinear();
const LJUS={dag:{himmel:'#aee2ff',hor:'#e3f5ff',hemi:.62,sol:.78,solf:'#fff1d8',hf:'#ffffff',gf:'#b9cfa0'},natt:{himmel:'#1a2653',hor:'#3a4a86',hemi:.38,sol:.24,solf:'#b9c8ff',hf:'#8ea3e8',gf:'#3a4a5e'}};
const hemi=new THREE.HemisphereLight(0xffffff,0xb9cfa0,.62),sol=new THREE.DirectionalLight(0xffffff,.78);
sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);sol.shadow.bias=-.0005;sol.shadow.normalBias=.035;Object.assign(sol.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60});scene.add(hemi,sol,sol.target);
const lyktor=[0,1].map(()=>{const l=new THREE.PointLight('#ffc46b',0,9,1.6);scene.add(l);return l;});
const himmelM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:farg('#8fd3ff')},b:{value:farg('#e3f5ff')}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){gl_FragColor=vec4(pow(mix(b,a,clamp(p.y*2.2,0.,1.)),vec3(1./2.2)),1.);}'});
const himmel=new THREE.Mesh(new THREE.SphereGeometry(150,24,12),himmelM);himmel.renderOrder=-1;scene.add(himmel);
const stjarnor=(()=>{const p=[];for(let i=0;i<260;i++){const a=Math.random()*6.28,h=.12+Math.random()*.85,r=Math.sqrt(1-h*h);p.push(Math.cos(a)*r*140,h*140,Math.sin(a)*r*140);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const s=new THREE.Points(g,new THREE.PointsMaterial({color:'#fff6cf',size:2.4,sizeAttenuation:false,fog:false,transparent:true}));s.visible=false;scene.add(s);return s;})();
let nattU=D.natt?1:0;
function satt_ljus(u){const a=LJUS.dag,b=LJUS.natt,m=(x,y)=>farg(x).lerp(farg(y),u);
  hemi.color.copy(m(a.hf,b.hf));hemi.groundColor.copy(m(D.mark==='sno'?'#dfeaf5':a.gf,b.gf));hemi.intensity=a.hemi+(b.hemi-a.hemi)*u;sol.color.copy(m(a.solf,b.solf));sol.intensity=a.sol+(b.sol-a.sol)*u;
  himmelM.uniforms.a.value.copy(m('#7cc8fb',b.himmel));himmelM.uniforms.b.value.copy(m(a.hor,b.hor));scene.fog.color.copy(m('#d3eefc','#33427c'));stjarnor.visible=u>.4;stjarnor.material.opacity=u;}

/* ================= Marken runt byn ================= */
const markM=new THREE.MeshStandardMaterial({roughness:1});let omgivning=null;
const mark=new THREE.Mesh((()=>{const g=new THREE.CircleGeometry(110,48);g.rotateX(-PI/2);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/2,p.getZ(i)/2);return g;})(),markM);mark.receiveShadow=true;scene.add(mark);
function byggMark(){
  markM.map=D3.tapet('GOLV',D.mark);markM.needsUpdate=true;
  if(omgivning){scene.remove(omgivning);D3.slang(omgivning);}
  const g=new D3.Rit(),sno=D.mark==='sno',gron=sno?'#eef6fc':'#8ccb6a',stig=sno?'#d5e3ee':D.mark==='sand'?'#d9bd7c':'#efdcae',rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v);};
  for(let i=0;i<26;i++){const a=i/26*PI*2,r=62+rnd(i,1)*22;g.boll(Math.cos(a)*r,-3,Math.sin(a)*r*.9,[13+rnd(i,2)*9,7+rnd(i,3)*9,12+rnd(i,4)*6],i%2?gron:sno?'#dcebf6':'#7dbd5e');}
  for(let i=0;i<64;i++){const a=i/64*PI*2+rnd(i,5)*.06,x=Math.cos(a)*(31+rnd(i,6)*8),z=1+Math.sin(a)*(25+rnd(i,7)*8),h=1.6+rnd(i,8)*1.5,c=sno?'#e4f0f8':['#4fa863','#5fb554','#3f9660'][i%3];
    if(i%3){g.cyl(x,0,z,.22,h,'#8a5a33',{n:8});g.boll(x,h+.9,z,[1.3,1.35,1.3],c,{n:12}).boll(x+.7,h+.4,z+.3,.85,c,{n:10}).boll(x-.6,h+.35,z-.3,.9,c,{n:10});}
    else{g.cyl(x,0,z,.18,.7,'#7c4a28',{n:8});for(let k=0;k<3;k++)g.cyl(x,.5+k*1.0,z,1.3-k*.33,1.5,k%2&&sno?'#ffffff':sno?'#8db8a0':'#2f8a5e',{r2:.02,n:10});}}
  const G=g.bygg();G.traverse(o=>{o.castShadow=false;});
  const p=new D3.Rit(),platt=(x,z,w,d,ry=0,y=.012)=>p.box(x,y-.05,z,w,.05,d,stig,{ry,r:.02});
  p.cyl(0,-.04,.3,4.7,.054,stig,{n:40});platt(-13,-1.6,2.1,3.8);platt(9,-1.6,2.1,3.8);platt(-7,.1,13,1.8,0,.011);platt(5.5,.1,8.9,1.8,0,.011);platt(-7.4,4.4,1.8,10.6,-1.05,.01);platt(6.6,5.1,1.8,11.4,.94,.01);platt(-12.7,8.6,13,1.6,0,.009);platt(11.5,9.6,13,1.6,0,.008);
  const P=p.bygg();P.traverse(o=>{o.castShadow=false;});G.add(P);omgivning=G;scene.add(G);
}

/* ================= Husen ================= */
const byggnader={};
const inne=(x,z,k=0)=>{for(const h in HUSEN){const H=HUSEN[h];if(Math.abs(x-H.x)<H.w/2+k&&Math.abs(z-H.z)<H.d/2+k)return h;}return null;};
function byggHus(id){
  const H=HUSEN[id],q=D.hus[id];let B=byggnader[id];
  if(B){scene.remove(B.g);B.g.traverse(o=>{if(o.isMesh)o.geometry.dispose();});}
  const G=new THREE.Group();G.position.set(H.x,0,H.z);B=byggnader[id]={g:G,vaggar:{},tak:null,oppen:B?B.oppen:false};
  const utM=new THREE.MeshStandardMaterial({color:farg(q.ut),roughness:.85}),inM=new THREE.MeshStandardMaterial({map:D3.tapet('VAGG',q.v),roughness:.95}),kantM=new THREE.MeshStandardMaterial({color:farg('#ffffff'),roughness:.8});
  const tj=.22,W=H.w,Dj=H.d,h=H.h;
  const bit=(w,hh,inre)=>{const g=new THREE.BoxGeometry(inre%2?tj:w,hh,inre%2?w:tj),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/1.7,u.getY(i)*hh/1.7);return g;};
  // sida: 0 norr(-z) 1 öster(+x) 2 söder(+z, dörr) 3 väster(-x)
  const mats=s=>{const m=[kantM,kantM,kantM,kantM,kantM,kantM];const ute={0:5,1:0,2:4,3:1}[s],in_={0:4,1:1,2:5,3:0}[s];m[ute]=utM;m[in_]=inM;return m;};
  const vagg=(namn,s,delar)=>{const g=new THREE.Group();for(const [x,y,z,w,hh] of delar){const e=new THREE.Mesh(bit(w,hh,s),mats(s));e.position.set(x,y+hh/2,z);e.castShadow=e.receiveShadow=true;g.add(e);}g.userData.n=[[0,-1],[1,0],[0,1],[-1,0]][s];G.add(g);B.vaggar[namn]=g;};
  vagg('N',0,[[0,0,-Dj/2,W+tj,h]]);vagg('E',1,[[W/2,0,0,Dj-tj,h]]);vagg('W',3,[[-W/2,0,0,Dj-tj,h]]);const sb=(W+tj-DORR)/2;vagg('S',2,[[-(DORR+sb)/2,0,Dj/2,sb,h],[(DORR+sb)/2,0,Dj/2,sb,h],[0,2.35,Dj/2,DORR,h-2.35]]);
  const r=new D3.Rit();for(const [x,z,w,d] of [[0,-Dj/2,W+.1,.1],[W/2,0,.1,Dj],[-W/2,0,.1,Dj],[-(DORR+sb)/2,Dj/2,sb-.06,.1],[(DORR+sb)/2,Dj/2,sb-.06,.1]])r.box(x,0,z,w,.24,d,'#ffffff',{r:.02});
  r.box(0,.0,Dj/2+.7,1.7,.035,.8,q.tak);const st=r.bygg();G.add(st);
  const karm=new D3.Rit();for(const x of [-DORR/2,DORR/2])karm.box(x,0,Dj/2,.14,2.42,.34,q.tak);karm.box(0,2.3,Dj/2,DORR+.28,.14,.34,q.tak);B.vaggar.S.add(karm.bygg());
  const golv=new THREE.Mesh(new THREE.PlaneGeometry(W-.1,Dj-.1),new THREE.MeshStandardMaterial({map:D3.tapet('GOLV',q.g),roughness:.8}));{const u=golv.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*W/1.7,u.getY(i)*Dj/1.7);}golv.rotation.x=-PI/2;golv.position.y=.02;golv.receiveShadow=true;G.add(golv);
  const t=new D3.Rit(),th=2.3,ut=.55,v=Math.atan2(th,Dj/2),L=Math.hypot(th,Dj/2)+ut;
  for(const s of [-1,1]){t.box(0,h+th/2-.02-Math.sin(v)*ut/2,s*(Dj/4+Math.cos(v)*ut/2),W+1,.16,L,q.tak,{rx:s*v});for(let i=1;i<5;i++)t.box(0,h+th-Math.sin(v)*L*i/5+.0,s*Math.cos(v)*L*i/5,W+1.04,.17,.07,DB_FIG.mork(q.tak,.88),{rx:s*v,r:.01});}
  t.box(0,h+th-.02,0,W+1.1,.18,.3,DB_FIG.mork(q.tak,.8));for(const x of [-W/2,W/2])t.tak(x,h-.01,0,Dj+tj,th,tj,q.ut,{ry:PI/2});
  for(const x of [-W/2-.13,W/2+.13])t.cyl(x,h+.55,0,.5,.06,'#ffffff',{rz:PI/2}).cyl(x*1.004,h+.55,0,.4,.07,'#a9e0ff',{rz:PI/2});
  t.box(W*.28,h+.8,-1.6,.8,2.1,.8,'#d98a6a').box(W*.28,h+2.8,-1.6,.95,.18,.95,'#ffffff');B.tak=t.bygg();G.add(B.tak);scene.add(G);
}
const _p=new V3(),_c=new V3();
function oppnaHus(){ // taket och väggarna närmast kameran försvinner när man är inne, eller när huset skymmer dockan
  const F=kam.mal;
  for(const id in HUSEN){const H=HUSEN[id],B=byggnader[id];let opp=Math.abs(F.x-H.x)<H.w/2+.15&&Math.abs(F.z-H.z)<H.d/2+.15;
    if(!opp){const a={x:F.x-H.x,y:1,z:F.z-H.z},d={x:camera.position.x-F.x,y:camera.position.y-1,z:camera.position.z-F.z};let t0=0,t1=1;for(const [p,q,l,u] of [[a.x,d.x,-H.w/2-.3,H.w/2+.3],[a.y,d.y,0,4.6],[a.z,d.z,-H.d/2-.3,H.d/2+.3]]){if(Math.abs(q)<1e-6){if(p<l||p>u)t1=-1;continue;}let s=(l-p)/q,e=(u-p)/q;if(s>e)[s,e]=[e,s];t0=Math.max(t0,s);t1=Math.min(t1,e);}opp=t0<t1;}
    B.oppen=opp;B.tak.visible=!opp;for(const k in B.vaggar){const n=B.vaggar[k].userData.n,dx=camera.position.x-(H.x+n[0]*H.w/2),dz=camera.position.z-(H.z+n[1]*H.d/2);B.vaggar[k].visible=!opp||dx*n[0]+dz*n[1]<0;}
  }
  for(const o of saker)if(o.vagg){const [h,k,ut]=o.vagg,B=byggnader[h];o.g.visible=B.vaggar[k].visible&&(ut||B.oppen||o.q.t==='fonster');}
}

/* ================= Rutnät och vägval ================= */
const RU=.25,NX=Math.round((KANT.x1-KANT.x0)/RU),NZ=Math.round((KANT.z1-KANT.z0)/RU),stopp=new Uint8Array(NX*NZ);
const cx=x=>Math.floor((x-KANT.x0)/RU),cz=z=>Math.floor((z-KANT.z0)/RU),wx=i=>KANT.x0+(i+.5)*RU,wz=i=>KANT.z0+(i+.5)*RU;
const fri=(x,z)=>{const i=cx(x),k=cz(z);return i>=0&&k>=0&&i<NX&&k<NZ&&!stopp[k*NX+i];};
function block(x,z,w,d,r){const c=Math.cos(r),s=Math.sin(r),R=Math.hypot(w,d)/2+.3,e=.2;for(let k=Math.max(0,cz(z-R));k<=Math.min(NZ-1,cz(z+R));k++)for(let i=Math.max(0,cx(x-R));i<=Math.min(NX-1,cx(x+R));i++){const dx=wx(i)-x,dz=wz(k)-z;if(Math.abs(dx*c-dz*s)<w/2+e&&Math.abs(dx*s+dz*c)<d/2+e)stopp[k*NX+i]=1;}}
const matt=o=>{const I=INFO[o.q.t]||{},b=o.g.userData.box,k=o.q.s||1;return I.bl===0||I.hang?null:I.bl?[I.bl[0]*k,I.bl[1]*k,0,0]:[(b.max.x-b.min.x)*k*.94,(b.max.z-b.min.z)*k*.9,(b.max.x+b.min.x)/2*k,(b.max.z+b.min.z)/2*k];};
function rakna(){
  stopp.fill(0);for(const id in HUSEN){const H=HUSEN[id],sb=(H.w-DORR)/2;block(H.x,H.z-H.d/2,H.w,.2,0);block(H.x-H.w/2,H.z,.2,H.d,0);block(H.x+H.w/2,H.z,.2,H.d,0);block(H.x-(DORR+sb)/2,H.z+H.d/2,sb,.2,0);block(H.x+(DORR+sb)/2,H.z+H.d/2,sb,.2,0);}
  for(const o of saker){const m=matt(o);if(m){const c=Math.cos(o.q.r),s=Math.sin(o.q.r);block(o.q.x+m[2]*c+m[3]*s,o.q.z-m[2]*s+m[3]*c,m[0],m[1],o.q.r);}}
}
function narmastFri(x,z,rum){ // närmaste lediga ruta, helst på samma sida om väggarna
  x=kl(x,KANT.x0+.3,KANT.x1-.3);z=kl(z,KANT.z0+.3,KANT.z1-.3);if(fri(x,z)&&(rum===undefined||inne(x,z)===rum))return {x,z};
  let b=null,B=1e9;for(let r=1;r<26;r++){for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(a),Math.abs(c))!==r)continue;const X=x+a*RU,Z=z+c*RU;if(!fri(X,Z)||(rum!==undefined&&inne(X,Z)!==rum))continue;const d=a*a+c*c;if(d<B){B=d;b={x:X,z:Z};}}if(b)return b;}
  return rum!==undefined?narmastFri(x,z):{x,z};
}
const gK=new Float32Array(NX*NZ),fran=new Int32Array(NX*NZ);
function siktlinje(a,b){const d=avst(a,b),n=Math.ceil(d/.12);for(let i=1;i<=n;i++){const u=i/n;if(!fri(a.x+(b.x-a.x)*u,a.z+(b.z-a.z)*u))return false;}return true;}
function vag(a,b){
  b=narmastFri(b.x,b.z);const s0=fri(a.x,a.z)?a:narmastFri(a.x,a.z);if(siktlinje(s0,b))return [b];
  gK.fill(1e9);const S=cz(s0.z)*NX+cx(s0.x),M=cz(b.z)*NX+cx(b.x),mx=M%NX,mz=M/NX|0,H=[],hh=n=>{const dx=Math.abs(n%NX-mx),dz=Math.abs((n/NX|0)-mz);return Math.max(dx,dz)+.414*Math.min(dx,dz);};
  const in_=(n,f)=>{let i=H.length;H.push([f,n]);while(i){const p=(i-1)>>1;if(H[p][0]<=f)break;H[i]=H[p];i=p;}H[i]=[f,n];},ut=()=>{const t=H[0],e=H.pop();if(H.length){let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=e[0])break;H[i]=H[c];i=c;}H[i]=e;}return t;};
  gK[S]=0;fran[S]=-1;in_(S,hh(S));let klar=false;
  while(H.length){const [f,n]=ut();if(n===M){klar=true;break;}if(f>gK[n]+hh(n)+.01)continue;const x=n%NX,z=n/NX|0;
    for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;const X=x+dx,Z=z+dz;if(X<0||Z<0||X>=NX||Z>=NZ)continue;const m=Z*NX+X;if(stopp[m]||(dx&&dz&&(stopp[z*NX+X]||stopp[Z*NX+x])))continue;const g=gK[n]+(dx&&dz?1.414:1);if(g<gK[m]-.001){gK[m]=g;fran[m]=n;in_(m,g+hh(m));}}}
  if(!klar)return [];
  const r=[];for(let n=M;n>=0;n=fran[n])r.push({x:wx(n%NX),z:wz(n/NX|0)});r.reverse();r[r.length-1]=b;
  const u=[];let i=0;while(i<r.length-1){let j=Math.min(r.length-1,i+60);while(j>i+1&&!siktlinje(r[i],r[j]))j--;u.push(r[j]);i=j;}return u;
}

/* ================= Sakerna ================= */
let saker=[];
const VAGGAR=[];for(const id in HUSEN){const H=HUSEN[id];for(const [k,s] of [['N',0],['E',1],['S',2],['W',3]])for(const ut of [0,1]){const n=[[0,-1],[1,0],[0,1],[-1,0]][s],t=ut?.115:-.115;VAGGAR.push({h:id,k,ut,x:H.x+n[0]*(H.w/2+t),z:H.z+n[1]*(H.d/2+t),n:ut?n:[-n[0],-n[1]],langs:s%2?'z':'x',l:(s%2?H.d:H.w)/2-.3});}}
function narmasteVagg(x,z){let b=null,B=1e9;for(const w of VAGGAR){const u=kl(w.langs==='x'?x-w.x:z-w.z,-w.l,w.l),X=w.x+(w.langs==='x'?u:0),Z=w.z+(w.langs==='z'?u:0),d=Math.hypot(X-x,Z-z)+(((x-w.x)*w.n[0]+(z-w.z)*w.n[1])<-.05?.12:0);if(d<B){B=d;b={w,x:X,z:Z};}}return b;}
function placeraSak(o){
  const q=o.q,I=INFO[q.t]||{},k=q.s||1;o.vagg=null;let y=0;
  if(I.hang){const n=narmasteVagg(q.x,q.z);q.x=n.x;q.z=n.z;q.r=Math.atan2(n.w.n[0],n.w.n[1]);o.vagg=[n.w.h,n.w.k,n.w.ut];y=I.hang;}
  if(I.luft)y=I.luft;o.x=q.x;o.z=q.z;o.y=y;o.g.position.set(q.x,y,q.z);o.g.rotation.y=q.r;o.g.scale.setScalar(k);o.g.visible=true;
}
function ritaSak(o){if(o.g){scene.remove(o.g);D3.slang(o.g);}o.g=D3.sak(o.q.t,o.q.c,o.q);o.del=o.g.userData.del;o.g.userData.o=o;scene.add(o.g);placeraSak(o);}
function nySak(q){const o={q,sak:1,upp:{},t:Math.random()*9};saker.push(o);ritaSak(o);return o;}
function byggSaker(){for(const o of saker){scene.remove(o.g);D3.slang(o.g);}saker=[];for(const f of fig)if(f.akt){f.akt=null;}for(const q of D.saker)nySak(q);rakna();}
const _v=new V3();
function iVarlden(o,x,y,z){const k=o.q.s||1,c=Math.cos(o.q.r),s=Math.sin(o.q.r);return {x:o.x+(x*c+z*s)*k,y:o.y+y*k,z:o.z+(-x*s+z*c)*k};}
function framfor(o){const m=o.g.userData.box,I=INFO[o.q.t]||{},ak=SAKER[o.q.t].akt;let z=(I.bl?I.bl[1]/2:m.max.z)+.55,x=0;
  if(I.luft)z=.9;if(ak==='rutsch'){x=-1.75;z=0;}if(ak==='gunga')z=.9;if(ak==='gungbrada')z=.8;if(['matta','filt','sand','gronsaker','blommor','bo','korg','ring','hinder','tunnel','mal'].includes(o.q.t))z=m.max.z+.35;
  const p=iVarlden(o,x,0,z),rum=inne(o.x+(o.vagg?Math.sin(o.q.r)*.5:0),o.z+(o.vagg?Math.cos(o.q.r)*.5:0));return narmastFri(p.x,p.z,rum);}
function sakAnim(o,dt){
  const d=o.del,t=o.q.t,anv=Object.values(o.upp).length;o.t+=dt;
  if(t==='karusell'){o.v=(o.v||0)+((anv?(o.snabb?2.6:1.35):.0)-(o.v||0))*Math.min(1,dt*1.5);o.vr=(o.vr||0)+o.v*dt;d.snurr.rotation.y=o.vr;}
  if(t==='gunga')for(const i of [0,1])if(!o.upp[i])d['gunga'+i].rotation.x*=1-Math.min(1,dt*1.6);
  if(t==='gungbrada'&&!anv)d.brada.rotation.z+=((.16)-d.brada.rotation.z)*Math.min(1,dt*2);
  if((t==='gungstol'||t==='hangmatta')&&!anv)d.gunga.rotation.x*=1-Math.min(1,dt*1.5);
  if(d.laga){d.laga.scale.set(1+Math.sin(o.t*9)*.06,1+Math.sin(o.t*13)*.12,1+Math.cos(o.t*8)*.06);d.laga.rotation.y=Math.sin(o.t*3)*.3;}
  if(d.fiskar)d.fiskar.position.x=Math.sin(o.t*.7)*.12,d.fiskar.position.y=.95+Math.sin(o.t*1.3)*.04;
  if(d.vatten){const s=1+Math.sin(o.t*6)*.03;d.vatten.scale.set(s,1+Math.sin(o.t*5)*.02,s);d.vatten.rotation.y=o.t*.3;}
  if(d.kula)d.kula.rotation.y+=dt*(o.q.pa?1.6:.15);
  if(d.trumma&&o.tvatt>0){o.tvatt-=dt;d.trumma.rotation.z-=dt*9;}
  if(t==='moln')o.g.position.x=o.x+Math.sin(o.t*.12)*1.4;if(t==='solen'){o.g.position.y=o.y+Math.sin(o.t*.8)*.12;o.g.visible=nattU<.6;}
  if(d.boll&&o.fart){const f=o.fart;let x=o.x+f.x*dt,z=o.z+f.z*dt;if(!fri(x,o.z)){f.x*=-.8;x=o.x;}if(!fri(o.x,z)){f.z*=-.8;z=o.z;}o.x=o.q.x=x;o.z=o.q.z=z;o.g.position.set(x,Math.abs(Math.sin(o.t*7))*Math.min(.5,Math.hypot(f.x,f.z)*.1),z);d.boll.rotation.x+=f.z*dt*4;d.boll.rotation.z-=f.x*dt*4;f.x*=1-dt*.8;f.z*=1-dt*.8;
    if(Math.hypot(f.x,f.z)<.25){o.fart=null;o.g.position.y=0;spara();}else for(const m of saker)if(m.q.t==='mal'&&Math.hypot(m.x-x,m.z-z)<.8&&!(o.mal>o.t)){o.mal=o.t+3;malgjort(m);}}
}

/* ================= Figurerna ================= */
let fig=[],spelare=null;
const HALV=.49; // sittande: höften hamnar så här högt över dockans fötter
function byggFig(o){
  const d=post(o.t),g=o.kompis?D3.docka(d):D3.djur(d.unge?{...d,stl:d.stl*(1-.1*d.unge)}:d);
  if(o.g){scene.remove(o.g);D3.slang(o.g);if(o.hand)o.hand=null;}
  o.d=d;o.g=g;o.del=g.userData.del;o.h=o.kompis?1.9:g.userData.h;o.rygg=g.userData.rygg||0;o.rad=o.kompis?.3:g.userData.rad;o.pers=PRAT.PERS[d.pers]||PRAT.PERS.glad;o.bh=g.scale.x;g.rotation.order='YXZ';o.sista='';scene.add(g);if(o.akt&&o.akt.hand)halla(o,o.akt.hand);
}
function nyFig(t,x,z){const kompis=t[0]==='k';const o={t,x,z,y:0,ry:Math.random()*6,v:0,fas:Math.random()*9,vag:[],kompis,djur:!kompis,vantar:Math.random()*5,blink:Math.random()*4,hem:{x,z}};byggFig(o);fig.push(o);return o;}
function byggFigurer(){
  for(const o of fig){scene.remove(o.g);D3.slang(o.g);}fig=[];
  const alla=[...Object.keys(D.dockor).map(k=>'k:'+k),...Object.keys(D.djur).map(k=>'d:'+k)];
  for(const t of alla){let p=D.pos[t]||START_POS[t];if(!p){const a=slump(Object.values(PLATSER3));p=[a[0]+Math.random()*4-2,a[1]+Math.random()*3-1.5];}const f=narmastFri(p[0],p[1]);nyFig(t,f.x,f.z);}
}
const figAv=t=>fig.find(o=>o.t===t);
function valjSpelare(id){D.aktiv=id;D.foljer=D.foljer.filter(t=>t!=='k:'+id);if(spelare){spelare.spelare=false;spelare.hem={x:spelare.x,z:spelare.z};avsluta(spelare);}spelare=figAv('k:'+id);avsluta(spelare);spelare.spelare=true;spelare.trick=null;spelare.vag=[];for(const o of fig)o.foljer=D.foljer.includes(o.t);}
/* En liten emoji i handen */
const emoT={};function emo(e){if(!emoT[e]){const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.font='72px system-ui,"Apple Color Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,48,52);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;emoT[e]=new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false});}return emoT[e];}
function halla(o,e){if(o.hand){o.hand.parent&&o.hand.parent.remove(o.hand);o.hand=null;}if(!e||!o.kompis)return;const s=new THREE.Sprite(emo(e));s.scale.setScalar(.62);s.position.set(0,-.72,.1);o.del.armH.add(s);o.hand=s;}
/* Symboler som svävar upp */
let part=[];function fx(e,p,dx=0,h,liv=1.5,st=1){const s=new THREE.Sprite(emo(e));s.material=s.material.clone();s.scale.setScalar(.5*st);const c=Math.cos(kam.yaw),q=Math.sin(kam.yaw);s.position.set(p.x+dx*c,(p.y||0)+(h===undefined?(p.h||1.6)+.15:h),p.z-dx*q);s.renderOrder=5;scene.add(s);part.push({s,liv,max:liv,vy:.55+Math.random()*.25,regn:e==='💧'||e==='❄️'});}
function partiklar(dt){part=part.filter(p=>{p.liv-=dt;if(p.liv<=0){scene.remove(p.s);p.s.material.dispose();return false;}p.s.position.y+=(p.regn?-1.8:p.vy)*dt;p.s.material.opacity=Math.min(1,p.liv*2.2);return true;});}
const topp=o=>({x:o.x,y:o.y||0,z:o.z,h:o.h});
const regnaFx=(lista,o,n=5)=>{for(let i=0;i<n;i++)fx(lista[i%lista.length],topp(o),(i-(n-1)/2)*.28,(o.h||1.2)+Math.random()*.4,1.8);};

/* ---------- Det man gör vid en sak ---------- */
const EGNA=['ata','leka','jubla','krama','tander','lukta'];
function starta(o,typ,sak,tid,mer={}){
  if(o.rid)avRid();const I=sak&&INFO[sak.q.t]||{},eg=EGNA.includes(typ);let i=0;
  if(sak&&!eg&&I.plats&&I.plats.length){i=mer.i!==undefined?mer.i:I.plats.findIndex((_,k)=>!sak.upp[k]);if(i<0||sak.upp[i]&&sak.upp[i]!==o)return false;}
  avsluta(o,true);o.trick=null;o.vag=[];o.v=0;o.arende=null;o.akt={typ,sak,i,t:0,tid,x0:o.x,y0:o.y,z0:o.z,ry0:o.ry,eg,...mer};if(sak&&!eg)sak.upp[i]=o;halla(o,mer.hand);
  if(eg&&sak)o.akt.ry0=o.ry=Math.atan2(sak.x-o.x,sak.z-o.z)||o.ry;return true;
}
function avsluta(o,tyst){const a=o.akt;if(!a)return;o.akt=null;halla(o,null);if(a.sak){if(a.sak.upp[a.i]===o)delete a.sak.upp[a.i];if(!Object.keys(a.sak.upp).length){a.sak.snabb=0;}if(a.typ==='vagn'&&a.sak.del.vagn)a.sak.del.vagn.position.x=0;}
  if(!a.eg&&a.sak){const p=a.slut||framfor(a.sak);o.x=p.x;o.z=p.z;}o.y=0;o.hoppV=0;o.vantar=2+Math.random()*4;if(!tyst&&a.klar)a.klar();}
const kurva=new THREE.CatmullRomCurve3(D3.RUTSCH.map(p=>new V3(...p)));
function aktPose(o,dt){ // ger läget i byn: {x,y,z,ry,rx,rz,sit,a,b,av,ah,blund,glad}
  const a=o.akt,s=a.sak,I=s&&INFO[s.q.t]||{},p=I.plats?I.plats[a.i]||I.plats[0]:[0,0,.8,PI];a.t+=dt*(a.snabb||1);const T=a.t,k=s?s.q.s||1:1;let L=null,R={};const dl=s?s.del:{};
  const puls=(iv,fn)=>{if((a.p=(a.p||0)-dt)<0){a.p=iv;fn();}};
  switch(a.typ){
    case'sitt':L=[p[0],p[1]-HALV/k,p[2]];R={ry:p[3],sit:1,b:.35};if(dl.gunga){const g=Math.sin(T*2.2)*.16;dl.gunga.rotation.x=g;R.rx=g;}break;
    case'sov':L=[p[0],p[1]+.17/k,p[2]];R={ry:p[3],rx:-PI/2,blund:1,av:.1,ah:.1};puls(1.2,()=>fx('💤',{...iVarlden(s,-.7,.9,0)},0,.2));break;
    case'vila':{const g=Math.sin(T*1.6)*.18;dl.gunga.rotation.x=g;L=[p[0],p[1]+.12,p[2]+g*.6];R={ry:p[3],rx:-PI/2,rz:0,blund:1,av:.1};puls(1.5,()=>fx('💤',{...iVarlden(s,-.7,1,0)},0,.2));break;}
    case'gunga':{const am=(a.amp||1)*(o.spelare?1:.8),g=Math.min(1,T/2.5)*.62*am*Math.sin(T*2.35+a.i);dl['gunga'+a.i].rotation.x=-g;L=[p[0],2.35-2.28*Math.cos(g),2.28*Math.sin(g)];R={ry:0,rx:-g,sit:1.15+Math.sin(T*2.35+a.i)*.3,b:2.75,av:.12,ah:.12,glad:Math.abs(g)>.3};break;}
    case'rutsch':{if(T<1.5){const u=T/1.5;L=[-1.42,u*1.55,0];R={ry:PI/2,b:1.9+Math.sin(T*12)*.4,gar:T*9};}else if(T<2){const u=(T-1.5)/.5;L=[-1.42+u*.75,1.6,0];R={ry:PI/2,b:.5};}else{const u=Math.min(1,(T-2)/1.15),q=kurva.getPoint(u*u*.4+u*.6);L=[q.x-.05,q.y+.06-HALV/k,0];R={ry:PI/2,sit:1.35,av:2.5,ah:2.5,glad:1};if(!a.vi&&o.spelare){a.vi=1;[900,760,640,520].forEach((f,i)=>ton(f,i*.12,.14,'triangle'));}if(u===1){const e=iVarlden(s,2.1,0,0);a.slut=narmastFri(e.x,e.z);if(a.varv>0){a.varv--;a.t=0;a.vi=0;}else{avsluta(o);return null;}}}break;}
    case'studs':{const st=Math.min(1,.4+T/3),h=Math.abs(Math.sin(T*2.7+a.i));L=[p[0],p[1]+h*1.55*st,p[2]];R={ry:p[3]+(a.volt?0:0),av:.3+h*2.2,ah:.3+h*2.2,glad:h>.4};const n=Math.floor((T*2.7+a.i)/PI);if(n!==a.n){a.n=n;a.flip=!LUGN&&n%4===3;if(o.spelare)ton(220+Math.random()*60,0,.14,'triangle');}if(a.flip){const u=((T*2.7+a.i)%PI)/PI;R.rx=-u*2*PI;R.mitt=1;}break;}
    case'karusell':{const w=(s.vr||0)+p[3];L=[Math.sin(w)*.74,p[1],Math.cos(w)*.74];R={ry:w+PI/2,ah:1.5,av:.3+Math.abs(Math.sin(T*3))*1.6,glad:1};break;}
    case'klattra':{const u=Math.min(1,T/2.6),v=u*1.12,r=1.28*Math.cos(v)+.1,l=Math.hypot(p[0],p[2]);L=[p[0]/l*r,2.0*Math.sin(v)-.25*u,p[2]/l*r];R={ry:p[3],b:u<1?2.4+Math.sin(T*10)*.5:0,av:u<1?.2:2.5+Math.sin(T*5)*.3,ah:u<1?.2:2.5-Math.sin(T*5)*.3,gar:u<1?T*8:0,glad:u===1};if(u===1){L[1]=1.72;R.ry=p[3]+PI;}break;}
    case'bada':L=[p[0],p[1]-HALV,p[2]];R={ry:p[3],sit:1.4,av:.5+Math.sin(T*4)*.3,ah:.5+Math.cos(T*4)*.3,b:.6,glad:1};puls(.5,()=>fx(slump(['🫧','🫧','💧']),iVarlden(s,Math.random()*1.4-.7,.8,0),0,.1));break;
    case'sand':L=[p[0],p[1]-HALV+.06,p[2]];R={ry:p[3],sit:1.35,b:.7+Math.sin(T*6)*.35,glad:Math.sin(T)>0};break;
    case'dansa':L=[p[0]+Math.sin(T*2.6)*.25,p[1]+Math.abs(Math.sin(T*6))*.14,p[2]];R={ry:p[3]+Math.sin(T*1.7)*.8,rz:Math.sin(T*6)*.09,av:1.5+Math.sin(T*6)*.9,ah:1.5-Math.sin(T*6)*.9,glad:1};puls(.8,()=>{fx(slump(['🎵','🎶']),topp(o));if(o.spelare)ton(slump([392,440,523,587,659]),0,.2,'triangle',.08);});break;
    case'gom':{const u=Math.max(0,Math.sin(T*1.7));L=[p[0],-.95+u*.75,p[2]];R={ry:0,av:2.4*u,ah:2.4*u,glad:1};if(u>.95&&!a.nere){a.nere=1;if(o.spelare){toast('Tittut!');ton(700,0,.1);ton(900,.1,.12);}}if(!u)a.nere=0;break;}
    case'fiska':L=[p[0],0,p[2]];R={ry:p[3],b:1.1+Math.sin(T*3)*.1};if(T>3.2&&!a.fick){a.fick=1;const f=slump([['🐟','Du fick en fisk!'],['🐠','En randig fisk! Den får simma vidare.'],['🥾','Hoppsan, en gammal stövel!'],['🦆','En badanka!'],['🐸','Kvack, en groda!']]);fx(f[0],topp(o),0,1.9,2.4,1.8);if(o.spelare){toast(f[1]);glad();}a.slut={x:o.x,z:o.z};avsluta(o);return null;}break;
    case'hoppa':{const u=Math.min(1,T/.95);if(a.sida===undefined){const dx=o.x-s.x,dz=o.z-s.z;a.sida=dx*Math.sin(s.q.r)+dz*Math.cos(s.q.r)>0?1:-1;}L=[0,Math.sin(u*PI)*1.25,(.85-1.7*u)*a.sida];R={ry:a.sida>0?PI:0,av:2.2,ah:2.2,glad:1};if(u===1){const e=iVarlden(s,0,0,-.85*a.sida);a.slut=narmastFri(e.x,e.z);avsluta(o);return null;}break;}
    case'vagn':{const x=Math.sin(T*1.5)*1.3;dl.vagn.position.x=x;L=[p[0]+x,p[1]-HALV+.05,p[2]];R={ry:p[3],sit:1.4,av:1.9,ah:1.9,glad:1};break;}
    case'gungbrada':{const g=Math.sin(T*2.3)*.27*(a.amp||1)*Math.min(1,T);if(!s.upp[0]||s.upp[0]===o){dl.brada.rotation.z=g;}const G=dl.brada.rotation.z;L=[p[0]*Math.cos(G),.48+.09+Math.sin(G)*p[0]-HALV,0];R={ry:p[3],sit:1.3,b:.9,glad:1,rx:p[0]<0?-G:G};break;}
    case'trumma':L=[p[0],p[1],p[2]-.12];R={ry:0,sit:1.2,b:1.1+Math.sin(T*14)*.35,b2:1.1-Math.sin(T*14)*.35,av:.4,ah:.4,glad:1};L[1]=.48-HALV+.02;puls(.26,()=>{a.n=(a.n||0)+1;if(o.spelare)ton([110,220,160,220][a.n%4],0,.1,a.n%4?'triangle':'sine',.22);if(a.n%4===0)fx('🥁',iVarlden(s,Math.random()*1.2-.6,1.4,0));});break;
    case'ata':{const u=T%1.1,m=u<.35?u/.35:u<.75?1:1-(u-.75)/.35,n=Math.floor(T/1.1);R={bh:.6+1.75*m,ih:.5*m,glad:m===1&&Math.sin(T*26)>0};if(o.hand)o.hand.scale.setScalar(.62*Math.max(.35,1-(n+(u>.6?1:0))*.18));if(u>.6&&a.n!==n){a.n=n;if(o.spelare)ton(280+n*40,0,.07,'square',.05);}if(T>4.4){fx('😋',topp(o));if(o.spelare)toast(slump(['Mums!','Så gott!','Smaskens!','Tack för maten!']));avsluta(o);return null;}break;}
    case'leka':R={y:Math.abs(Math.sin(T*5))*.12,bh:1+Math.sin(T*6)*.5,av:.6,glad:1};break;
    case'tander':R={bh:2.25,ih:.45+Math.sin(T*16)*.12,glad:1};puls(.4,()=>fx('🫧',topp(o),Math.random()*.4-.2,1.4,1));if(T>4){if(o.spelare){toast('Vilka rena tänder!');glad();}fx('✨',topp(o));avsluta(o);return null;}break;
    case'lukta':R={rx:.35,b:.5,blund:1};break;
    case'jubla':R={y:Math.abs(Math.sin(T*7))*.32,av:2.7,ah:2.7,glad:1};break;
    case'krama':R={b:1.45,av:.1,ah:.1,blund:1};break;
  }
  if(a.tid&&T>a.tid){avsluta(o);return null;}
  if(!L)return {...R,x:o.x,y:R.y||0,z:o.z,ry:o.ry};
  const w=iVarlden(s,...L),u=Math.min(1,T/.35),e=u*u*(3-2*u);R.ry=(R.ry||0)+s.q.r;
  o.x=w.x;o.z=w.z;o.ry=R.ry;return {...R,x:a.x0+(w.x-a.x0)*e,y:(a.y0||0)+(w.y-(a.y0||0))*e,z:a.z0+(w.z-a.z0)*e,ry:a.ry0+vinkel(R.ry-a.ry0)*e};
}

/* ---------- Konster ---------- */
const TRICK={hopp:1.3,volt:.95,snurr:1.5,dans:6,sjung:5.6,sov:4.5,gom:2,gung:2.6,hjarta:2.4,sitt:2.4,tass:2.4,rulla:1.8,bakben:2.4,mums:2.8,vinka:2};
function trick(o,typ,drojer=0){if(o.akt&&!o.akt.eg)return;o.trick={typ,t:-drojer,tid:TRICK[typ]};o.vag=[];}
function trickPose(o,dt){
  const k=o.trick;if(!k)return null;k.t+=dt;if(k.t<0)return {};if(k.t>k.tid){o.trick=null;return null;}
  const T=k.t,u=T/k.tid,puls=(iv,fn)=>{if((k.p=(k.p||0)-dt)<0){k.p=iv;fn();}},v=Math.min(1,T*4,(k.tid-T)*4),dj=o.djur;
  switch(k.typ){
    case'hopp':return {y:Math.abs(Math.sin(u*2*PI))*.65,av:1.9,ah:1.9,glad:1};
    case'volt':return {y:Math.sin(u*PI)*1.3,rx:-2*PI*u,mitt:1,av:1.4,ah:1.4,glad:1};
    case'snurr':return {ry:u*u*(3-2*u)*4*PI,av:1.5,ah:1.5,glad:1};
    case'dans':puls(.9,()=>fx(slump(['🎵','🎶','✨']),topp(o)));return {y:Math.abs(Math.sin(T*6))*.16,rz:Math.sin(T*6)*.12,ry:Math.sin(T*1.8)*.9,av:1.6+Math.sin(T*6)*.9,ah:1.6-Math.sin(T*6)*.9,glad:1,gar:T*6};
    case'sjung':puls(.6,()=>fx(slump(['🎵','🎶','🎤']),topp(o),.3));return {rz:Math.sin(T*2.6)*.09,y:dj?Math.abs(Math.sin(T*5))*.07:0,av:.6+Math.sin(T*2.6)*.35,ah:.6-Math.sin(T*2.6)*.35,glad:Math.sin(T*9)>-.3,nick:-.15};
    case'sov':puls(1.1,()=>fx('💤',topp(o),.2,dj?undefined:.7));return dj?{sy:.72+Math.sin(T*2.5)*.03,blund:1,nick:.3}:{rx:-PI/2*Math.min(1,T*3),y:.17*Math.min(1,T*3),blund:1};
    case'gom':return dj?{sy:1-.4*Math.abs(Math.sin(T*3.1)),blund:1}:{b:2.5,av:-.15,ah:-.15,blund:Math.sin(T*4)<.3,nick:.2,ih:.3};
    case'sitt':return {rx:-.42*v,y:.02,glad:1};
    case'tass':return {rx:-.3*v,tass:v*(1.2+Math.sin(T*9)*.35),glad:1};
    case'rulla':return {rz:4*PI*u,mitt:1,glad:1};
    case'bakben':return {rx:-1.0*v,y:o.rygg*.3*v,glad:1,tass:v*.9};
    case'mums':return {nick:.55+Math.sin(T*10)*.15};
    case'gung':return {rz:Math.sin(T*2.4)*.08,blund:1};
    case'vinka':return {av:2.5+Math.sin(T*9)*.35,glad:1};
    case'hjarta':puls(.5,()=>fx(slump(['❤️','💛','🤗']),topp(o)));return {b:1.35+Math.sin(T*4)*.15,av:.25,ah:.25,glad:1};
  }return null;
}

/* ---------- Rita figurens läge ---------- */
function pose(o,dt){
  const g=o.g,d=o.del;let P=o.akt?aktPose(o,dt):null;const gar=o.v>.05&&!P;
  if(!P){const t=trickPose(o,dt)||{};P={...t,x:o.x,z:o.z,y:(t.y||0)+(o.y||0),ry:o.ry+(t.ry||0)};if(o.trick&&!t.gar&&gar)P.gar=undefined;}
  if(o.ridsav){P.y=o.ridsav.rygg*1-HALV+.1+(gar?Math.abs(Math.sin(o.fas))*.05:0);P.sit=.9;P.bred=.55;P.b=.7;}
  const stud=gar&&o.djur&&DJUR[o.d.art].hopp;if(stud)P.y+=Math.abs(Math.sin(o.fas*.8))*.22;
  g.position.set(P.x,P.y,P.z);g.rotation.set(P.rx||0,P.ry,P.rz||0);
  if(P.mitt){const m=o.h*.45;_v.set(0,m,0).applyEuler(g.rotation);g.position.x-=_v.x;g.position.y+=m-_v.y;g.position.z-=_v.z;}
  g.scale.set(o.bh,o.bh*(P.sy||1),o.bh);
  o.fas+=dt*(gar?(o.kompis?4.6:5.5)*Math.min(2.2,.5+o.v*.42):0);const S=P.gar?Math.sin(P.gar):gar?Math.sin(o.fas):0,am=P.gar?.6:Math.min(.85,.3+o.v*.14);
  if((o.blink-=dt)<-.13)o.blink=2+Math.random()*4;const blund=P.blund||o.blink<0;
  if(d.ogon.visible===blund){d.ogon.visible=!blund;d.blund.visible=!!blund;}
  const T=(o.tid=(o.tid||0)+dt);
  if(o.kompis){
    const mun=!!P.glad||o.pratar>0&&Math.sin(T*16)>0;d.munpp.visible=mun;d.mun.visible=!mun;if(o.pratar>0)o.pratar-=dt;
    const lugn=Math.sin(T*1.8)*.03;
    const m=(e,l,s,b)=>{l=l===undefined?.2+Math.abs(S)*.05+lugn:l;const fw=b===undefined?-S*s*am*.9:-b;e.rotation.set(fw,0,s*l,'ZXY');};
    m(d.armV,P.av,1,P.b);m(d.armH,P.ah===undefined?undefined:P.ah,-1,P.bh!==undefined?P.bh:P.b2!==undefined?P.b2:P.b);if(P.ih)d.armH.rotation.z+=P.ih;
    const bn=P.sit?-(P.sit===1?1.42:P.sit):0;d.benV.rotation.set(P.sit?bn:S*am,0,P.bred||0);d.benH.rotation.set(P.sit?bn:-S*am,0,-(P.bred||0));
    d.huvud.rotation.set((P.nick||0)+(gar?.04:Math.sin(T*.9)*.02),o.titta||0,Math.sin(T*1.3)*.02);
    if(d.mantel)d.mantel.rotation.x=.08+Math.min(.7,o.v*.13)+Math.sin(T*3)*.03;
  }else{
    const tr=o.d.art==='skoldpadda'||o.d.art==='igelkott'?.5:.62;
    for(let i=0;i<4;i++){const b=d['ben'+i];if(!b)break;b.rotation.x=(i===0||i===3?S:-S)*tr;}
    if(P.tass)d.ben0.rotation.x=-P.tass;
    d.huvud.rotation.set((P.nick||0)+Math.sin(T*1.1)*.03+(gar?Math.sin(o.fas*2)*.03:0),o.titta||0,0);if(d.svans)d.svans.rotation.set(0,Math.sin(T*(o.pers===PRAT.PERS.busig||P.glad?9:3))*.3,0);
    if(d.vingeV){const fl=o.d.art==='drake'||o.d.pryl.includes('vingar')?.25+Math.sin(T*(gar||P.y>.1?14:2.5))*.28:gar||P.y>.1?Math.abs(Math.sin(T*15))*.8:.06;d.vingeV.rotation.z=fl;d.vingeH.rotation.z=-fl;}
  }
  o.vy=P.y;
}

/* ---------- Gå ---------- */
function gaTill(o,x,z,klar,fart){o.trick=null;const v=vag(o,{x,z});o.vag=v;o.klar=klar||null;o.gfart=fart||0;if(!v.length&&klar){o.klar=null;if(avst(o,{x,z})<1.6)klar();}return v.length;}
function vand(o,ry,dt,k=10){o.ry+=vinkel(ry-o.ry)*Math.min(1,dt*k);}
function foljVag(o,dt,fart){
  const m=o.vag[0];if(!m){o.v=0;return;}
  const dx=m.x-o.x,dz=m.z-o.z,d=Math.hypot(dx,dz),st=Math.min(d,fart*dt);if(d>.001){o.x+=dx/d*st;o.z+=dz/d*st;vand(o,Math.atan2(dx,dz),dt);}o.v=fart;
  if(d-st<.02){o.vag.shift();if(!o.vag.length){o.v=0;const k=o.klar;o.klar=null;if(k)k();}}
}
function hittaPa(o){ // kompisar och djur hittar på egna saker
  if(o.stilla){o.vantar=3;return;}
  const hx=o.hem.x,hz=o.hem.z,P=o.pers;
  if(o.kompis&&Math.random()<.34&&!lek){const l=saker.filter(s=>avst(s,o.hem)<9&&['sitt','gunga','rutsch','studs','karusell','sand','gungbrada','klattra','dansa'].includes(SAKER[s.q.t].akt)&&INFO[s.q.t].plats.some((_,i)=>!s.upp[i])&&(!spelare.akt||spelare.akt.sak!==s||INFO[s.q.t].plats.length>1)&&inne(s.x,s.z)===inne(hx,hz));
    if(l.length){const s=slump(l),p=framfor(s);if(gaTill(o,p.x,p.z,()=>{if(avst(o,p)<1)starta(o,SAKER[s.q.t].akt,s,7+Math.random()*8,{varv:1});}))return;}}
  if(Math.random()<.3){trick(o,slump(P.trick));o.vantar=o.trick.tid+1+Math.random()*3;return;}
  const r=o.djur?4.5:4,p=narmastFri(hx+(Math.random()*2-1)*r,hz+(Math.random()*2-1)*r,inne(hx,hz));gaTill(o,p.x,p.z);o.vantar=(2+Math.random()*5)*P.rast;
}
const styr={x:0,z:0}; // spak och tangenter, i kamerans riktning
function stegFig(o,dt){
  if(o.styrd&&o.styrd(o,dt))return;
  if(o.akt)return;
  if(o.spelare){
    const m=Math.hypot(styr.x,styr.z);
    if(m>.12&&!pratar&&!bygge){o.vag=[];o.klar=null;if(o.trick&&!['hopp'].includes(o.trick.typ))o.trick=null;
      const c=Math.cos(kam.yaw),s=Math.sin(kam.yaw),X=styr.x*c+styr.z*s,Z=-styr.x*s+styr.z*c,f=(o.ridsav?5.4:4)*Math.min(1,m),nx=o.x+X/m*f*dt,nz=o.z+Z/m*f*dt,fast=!fri(o.x,o.z);
      if(fri(nx,o.z)||fast)o.x=kl(nx,KANT.x0+.3,KANT.x1-.3);if(fri(o.x,nz)||fast)o.z=kl(nz,KANT.z0+.3,KANT.z1-.3);o.v=f;vand(o,Math.atan2(X,Z),dt,12);
      if(performance.now()-kam.rord>1500&&styr.z<.5)kam.yaw+=vinkel(Math.atan2(X,Z)+PI-kam.yaw)*dt*.55;}
    else foljVag(o,dt,o.ridsav?5.4:4);
    if(o.ridsav){const r=o.ridsav;r.x=o.x;r.z=o.z;r.ry=o.ry;r.v=o.v;r.vag=[];}
    return;
  }
  if(spelare.ridsav===o)return;
  if(o.trick){o.v=0;return;}
  if(o.vag.length){foljVag(o,dt,o.gfart||(o.foljer?Math.min(5,1.6+avst(o,spelare)*.8):1.35*kl(o.pers.fart,.6,1.5)));return;}o.v=0;
  if(pratar&&pratar.o===o){vand(o,Math.atan2(spelare.x-o.x,spelare.z-o.z),dt,6);return;}
  if(o.foljer&&!lek){const a=avst(o,spelare),i=D.foljer.indexOf(o.t);if(a>1.9+i*.25&&(o.vantF=(o.vantF||0)-dt)<0){o.vantF=.5;const v=spelare.ry+PI+(i%2?-.6:.6)*(1+i*.15),p=narmastFri(spelare.x+Math.sin(v)*(1.2+i*.3),spelare.z+Math.cos(v)*(1.2+i*.3));gaTill(o,p.x,p.z);}o.hem.x=o.x;o.hem.z=o.z;if(a<3&&Math.random()<dt*.05)trick(o,slump(o.pers.trick));return;}
  if((o.vantar-=dt)<0&&!lek)hittaPa(o);
}
function rid(o){avsluta(spelare);spelare.trick=null;spelare.vag=[];o.trick=null;o.vag=[];spelare.x=o.x;spelare.z=o.z;spelare.ry=o.ry;spelare.ridsav=o;spelare.rid=o;toast('Hoppla! Nu rider du på '+namn(o.t)+'.');glad();}
function avRid(){const o=spelare.rid;if(!o)return;spelare.rid=spelare.ridsav=null;o.hem={x:o.x,z:o.z};o.vantar=4;o.v=0;const p=narmastFri(o.x+Math.cos(o.ry)*.9,o.z-Math.sin(o.ry)*.9);spelare.x=p.x;spelare.z=p.z;spelare.y=0;}

/* ================= Kameran ================= */
const kam={yaw:0,pitch:.42,dist:8.5,mal:new V3(0,1,3.4),rord:0,snitt:null};
let bygge=null,pratar=null,lek=null,prov=null,sidan='valj';
function kameraSteg(dt){
  let m,dist=kam.dist,pitch=kam.pitch,hojd=1.15;
  if(sidan==='valj'){kam.yaw+=dt*.04;m={x:0,z:2};dist=17;pitch=.4;}
  else if(bygge){m=bygge;dist=kam.bdist||13;pitch=kam.bpitch||.85;hojd=0;}
  else{m={x:spelare.g.position.x,z:spelare.g.position.z};hojd=1.1+Math.max(0,spelare.vy||0)*.6;
    if(pratar&&pratar.o){const o=pratar.o;m={x:(m.x+o.x)/2,z:(m.z+o.z)/2};dist=Math.min(dist,5.2+(innerWidth<innerHeight?2.4:0));hojd=.45;pitch=Math.min(pitch,.35);}
    if(kam.titta){m=kam.titta;}}
  const k=Math.min(1,dt*(bygge?14:7));kam.mal.x+=(m.x-kam.mal.x)*k;kam.mal.z+=(m.z-kam.mal.z)*k;kam.mal.y+=(hojd-kam.mal.y)*k;kam.d=(kam.d||dist)+(dist-(kam.d||dist))*Math.min(1,dt*5);kam.p=(kam.p||pitch)+(pitch-(kam.p||pitch))*Math.min(1,dt*6);
  // I byggläget täcker lådan skärmens nederkant: flytta upp bilden så att mitten syns.
  const lyft=bygge?Math.round($('bygg').offsetHeight/2):0;if(lyft!==kam.lyft){kam.lyft=lyft;if(lyft)camera.setViewOffset(innerWidth,innerHeight,0,lyft,innerWidth,innerHeight);else camera.clearViewOffset();}
  const c=Math.cos(kam.p);camera.position.set(kam.mal.x+Math.sin(kam.yaw)*c*kam.d,Math.max(.4,kam.mal.y+Math.sin(kam.p)*kam.d),kam.mal.z+Math.cos(kam.yaw)*c*kam.d);camera.lookAt(kam.mal);
  sol.target.position.set(kam.mal.x,0,kam.mal.z);sol.position.set(kam.mal.x-9,22,kam.mal.z+12);himmel.position.set(camera.position.x,0,camera.position.z);stjarnor.position.copy(himmel.position);
}
function storlek(){const w=innerWidth,h=innerHeight;renderer.setPixelRatio(prK);renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?54:42;camera.view=null;kam.lyft=0;camera.updateProjectionMatrix();}
addEventListener('resize',storlek);

/* Snö när marken är vinter */
let snoT=0;function vader(dt){if(D.mark!=='sno'||sidan==='klader')return;if((snoT-=dt)<0&&part.length<40){snoT=.22;const a=Math.random()*6.3,r=Math.random()*6;fx('❄️',{x:kam.mal.x+Math.cos(a)*r,y:3.5+Math.random()*1.5,z:kam.mal.z+Math.sin(a)*r},0,0,2.6,.45);}}
function lampor(){const l=nattU>.05?saker.filter(o=>o.del.laga||o.q.pa&&['lampa','gran','skriv','tv'].includes(o.q.t)).sort((a,b)=>avst(a,kam.mal)-avst(b,kam.mal)):[];lyktor.forEach((e,i)=>{const o=l[i];e.intensity=o?1.5*nattU:0;if(o)e.position.set(o.x,o.del.laga?.7:1.5,o.z);});}
