/* Dockbyn 3D: menyer, kläder, prat, bygge, lekar och styrning. Byn själv finns i dockbyn3d-varld.js. */
'use strict';
let toastT=0;function toast(t){const e=$('toast');e.textContent=t;e.classList.add('pa');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('pa'),2600);}
const knapp=(t,fn,cl='k')=>{const b=document.createElement('button');b.className=cl;b.textContent=t;b.onclick=fn;return b;};
const mjuk=s=>s.replace(/\u00ad/g,'');

/* ================= Små bilder av modellerna ================= */
let fotoR=null,fotoKo=[];const fotoS=new THREE.Scene(),fotoC=new THREE.PerspectiveCamera(24,1,.1,60);
fotoS.add(new THREE.HemisphereLight('#ffffff','#c9d2b8',.75));{const d=new THREE.DirectionalLight('#fff4e0',.7);d.position.set(3,6,5);fotoS.add(d);}
/* vy: {y,h,yaw}: mitten och höjden på det som ska synas. Utan vy får hela modellen plats. */
function foto(can,gor,vy,cache){if(cache&&foto.c[cache]){can.getContext('2d').drawImage(foto.c[cache],0,0,can.width,can.height);return;}fotoKo.push({can,gor,vy,cache});}
foto.c={};
function fotografera(n=2){
  while(n-->0&&fotoKo.length){const {can,gor,vy,cache}=fotoKo.shift();if(!can.isConnected){n++;continue;}
    if(!fotoR){fotoR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});fotoR.outputEncoding=THREE.sRGBEncoding;fotoR.setPixelRatio(1);}
    const w=can.width,h=can.height,g=gor();fotoR.setSize(w,h,false);fotoC.aspect=w/h;fotoC.updateProjectionMatrix();fotoS.add(g);
    const b=new THREE.Box3().setFromObject(g),m=b.getCenter(new V3()),R=vy&&vy.h?vy.h/2:b.getSize(new V3()).length()/2*.86,yaw=vy&&vy.yaw!==undefined?vy.yaw:.45,lut=vy&&vy.h?.08:.3;if(vy&&vy.h)m.set(0,vy.y,0);
    const d=R/Math.tan(.2094)/(vy&&vy.h?1:Math.min(1,w/h));fotoC.position.set(m.x+Math.sin(yaw)*d,m.y+d*lut,m.z+Math.cos(yaw)*d);fotoC.lookAt(m);fotoR.render(fotoS,fotoC);fotoS.remove(g);D3.slang(g);
    const x=can.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(fotoR.domElement,0,0,w,h);if(cache){const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(can,0,0);foto.c[cache]=c;}}
}
function ruta(gor,n,pa,fn,vy,cache,w=180,h=180){const b=document.createElement('button');b.className='ruta'+(pa?' pa':'');b.setAttribute('aria-pressed',!!pa);const c=document.createElement('canvas');c.width=w;c.height=h;c.setAttribute('aria-hidden','true');b.append(c,document.createTextNode(String(n).replace(/([a-zåäö]{5})(ställning|klänning)/,'$1\u00AD$2')));b.onclick=fn;foto(c,gor,vy,cache);return b;}
function emoRuta(e,n,pa,fn){const b=document.createElement('button');b.className='ruta'+(pa?' pa':'');b.setAttribute('aria-pressed',!!pa);const s=document.createElement('span');s.className='emo';s.textContent=e;b.append(s,document.createTextNode(n));b.onclick=fn;return b;}

/* ================= Startsidan ================= */
function visaValj(){
  sidan='valj';$('spel').hidden=true;$('klader').hidden=true;$('valj').hidden=false;const box=$('dockor');box.innerHTML='';
  $('valjtext').textContent=D.lanade?'Dina dockor från Dockbyn har flyttat in här! Vem vill du vara i dag?':'Vem vill du vara i dag?';
  for(const id in D.dockor){const d=D.dockor[id],b=document.createElement('button');b.className='dk';const c=document.createElement('canvas');c.width=210;c.height=280;b.append(c,document.createTextNode(d.namn));foto(c,()=>D3.docka(d),{y:.98,h:2.35,yaw:.3});b.onclick=()=>{plopp();valjSpelare(id);const p=narmastFri(...PLATSER3.torg);if(spelare.hem&&!box.dataset.spelat){spelare.x=p.x;spelare.z=p.z;spelare.ry=0;}box.dataset.spelat=1;kam.yaw=.25;spara();visaByn();const h='Hej '+d.namn+'! Välkommen till byn.';toast(h);sag(h);};box.append(b);}
  const ny=document.createElement('button');ny.className='dk';ny.innerHTML='<span style="font-size:4rem;line-height:1.9">➕</span>Ny docka';ny.onclick=()=>{const id=skapaDocka();if(id){valjSpelare(id);klFlik='har';visaKlader('k:'+id);}};box.append(ny);ljudknappar();
}
function visaByn(){sidan='byn';$('valj').hidden=$('klader').hidden=true;$('spel').hidden=false;prov=null;ritaHjartan();ritaGang();ritaDag();ritaOnskan();canvas.focus({preventScroll:true});}
function ljudknappar(){document.querySelectorAll('.ljud').forEach(b=>{b.textContent=D.ljud?'🔊':'🔇';b.setAttribute('aria-label',D.ljud?'Ljud på':'Ljud av');b.onclick=()=>{D.ljud=!D.ljud;if(!D.ljud)tyst();spara();ljudknappar();plopp();};});}
const ledigtNamn=l=>{const u=[...Object.values(D.dockor),...Object.values(D.djur)].map(d=>d.namn);return slump(l.filter(n=>!u.includes(n)).concat(l.every(n=>u.includes(n))?l:[]));};
function slumpaKlader(d){const n=k=>slump(Object.keys(DELAR[k]));d.hel=Math.random()<.4?n('hel'):'';d.topp=n('topp');d.nedre=n('nedre');d.jacka=Math.random()<.3?n('jacka'):'';d.skor=n('skor');d.hatt=Math.random()<.5?n('hatt'):'';d.extra=Object.keys(DELAR.extra).filter(()=>Math.random()<.14);for(const k in d.f)d.f[k]=slump(FARGER);}
const fullt=()=>{if(fig.length<MAXFIG)return false;toast('Nu är det fullt i byn! Ta bort en egen figur först.');return true;};
function skapaDocka(){if(fullt())return null;const id=nyttId(D.dockor,'n'),d=dk(ledigtNamn(PRAT.NAMN.k),{hud:Math.random()*6|0,har:slump(Object.keys(DELAR.har)),harf:Math.random()*8|0,ogon:Math.random()*4|0,pers:slump(Object.keys(PRAT.PERS))},f_(6,7,9,3,0,2,9));slumpaKlader(d);D.dockor[id]=d;stallUt('k:'+id);return id;}
function skapaDjur(q){if(fullt())return null;const id=nyttId(D.djur,'a'),art=q?q.art:slump(Object.keys(DJUR));D.djur[id]=renDjur(q||{art,namn:ledigtNamn(PRAT.NAMN.d),pers:slump(Object.keys(PRAT.PERS)),farg:slump(FARGER),farg2:slump(FARGER)});stallUt('d:'+id);return id;}
function stallUt(t){const b=bygge||spelare||{x:0,z:3},p=narmastFri(b.x+Math.random()*2-1,b.z+1.2);const o=nyFig(t,p.x,p.z);o.vantar=5;spara();return o;}
let sakert=null;function tvaTryck(b,fn){b.onclick=()=>{if(sakert===b){sakert=null;b.textContent=b.dataset.t;fn();return;}sakert=b;b.dataset.t=b.textContent;b.textContent='Säker?';plopp();setTimeout(()=>{if(sakert===b){sakert=null;b.textContent=b.dataset.t;}},2600);};}

/* ================= Kläder och utseende ================= */
const KFLIK=[['hel','👗 Klänning & dräkt'],['topp','👕 Tröja'],['nedre','👖 Byxor & kjol'],['jacka','🧥 Jacka'],['skor','👟 Skor'],['hatt','🎩 Hatt'],['extra','👓 Extra'],['har','💇 Hår'],['ansikte','🙂 Ansikte'],['pers','💛 Personlighet']];
const DFLIK=[['art','🐾 Sort'],['farg','🎨 Färg'],['farg2','🖌️ Färg två'],['monster','⭐ Mönster'],['pryl','👑 Pynt'],['stl','📏 Storlek'],['pers','💛 Personlighet']];
const VY={hel:{y:.66,h:1.55},topp:{y:.8,h:.85},nedre:{y:.42,h:1.0},jacka:{y:.76,h:1.0},skor:{y:.1,h:.46},hatt:{y:1.52,h:1.25},extra:{y:1.0,h:2.2},har:{y:1.28,h:1.25},ansikte:{y:1.32,h:.78}};
let klFlik='hel',djFlik='art',klT=null,klTill=null;
function visaKlader(t,till){
  stangPrat();klT=t;klTill=till||null;sidan='klader';$('valj').hidden=true;$('spel').hidden=true;$('klader').hidden=false;$('namn').value=namn(t);
  const s=new THREE.Scene();s.background=farg('#d6efff');s.add(new THREE.HemisphereLight('#ffffff','#d9c9b0',.72));const l=new THREE.DirectionalLight('#fff4e0',.72);l.position.set(2,5,4);l.castShadow=true;Object.assign(l.shadow.camera,{left:-2.5,right:2.5,top:3,bottom:-2});l.shadow.mapSize.set(1024,1024);l.shadow.normalBias=.03;s.add(l);
  const r=new D3.Rit();r.cyl(0,-.16,0,1.25,.16,'#ff9ec4',{n:40}).cyl(0,-.06,0,1.12,.065,'#ffffff',{n:40}).cyl(0,-2,0,9,1.8,'#bfe3f7',{n:40});for(let i=0;i<14;i++){const a=i/14*6.28;r.dekal('stjarna',[Math.sin(a)*1.255,-.08,Math.cos(a)*1.255],[Math.sin(a),0,Math.cos(a)],.06,'#ffcf3f');}s.add(r.bygg());
  prov={s,yaw:.3,yawM:.3,g:null,c:new THREE.PerspectiveCamera(30,1,.1,40),t:0,o:null};provFigur();$('slang').hidden=!/^[kd]:[na]\d+$/.test(t);ritaKlader();$('krutor').scrollTop=0;
}
function provFigur(){if(prov.g){prov.s.remove(prov.g);D3.slang(prov.g);}const d=post(klT);prov.g=klT[0]==='k'?D3.docka(d):D3.djur(d.unge?{...d,stl:d.stl*(1-.1*d.unge)}:d);prov.s.add(prov.g);const b=new THREE.Box3().setFromObject(prov.g);prov.h=klT[0]==='k'?2.15:Math.max(1.1,b.max.y+.2);prov.y=b.max.y/2;}
function andra(fn){fn(post(klT));plopp();provFigur();prov.hopp=.4;const o=figAv(klT);if(o)byggFig(o);spara();ritaKlader();}
function persRutor(box,d){for(const k in PRAT.PERS){const P=PRAT.PERS[k];box.append(emoRuta(P.i,P.n,d.pers===k,()=>{andra(q=>q.pers=k);toast(P.visa);}));}}
function ritaKlader(){
  const d=post(klT),dj=klT[0]==='d',FL=dj?DFLIK:KFLIK,nu=dj?djFlik:klFlik,fl=$('kflikar'),box=$('krutor'),y=box.scrollTop,x0=fl.scrollLeft;fl.innerHTML='';fotoKo=[];
  for(const [k,n] of FL){const b=knapp(n,()=>{dj?djFlik=k:klFlik=k;plopp();ritaKlader();box.scrollTop=0;});b.classList.toggle('pa',k===nu);fl.append(b);}fl.scrollLeft=x0;box.innerHTML='';
  const pal=(l,ar,fn)=>{const p=$('kfarger');p.innerHTML='';l.forEach((c,i)=>{const b=document.createElement('button');b.className='farg'+(ar(c,i)?' pa':'');b.style.background=c;b.setAttribute('aria-label','Färg '+(i+1));b.onclick=()=>andra(q=>fn(q,c,i));p.append(b);});};$('kfarger').innerHTML='';
  if(nu==='pers')persRutor(box,d);
  else if(dj){
    const T=o=>()=>D3.djur({...d,stl:1,...o});
    if(nu==='art')for(const a in DJUR)box.append(ruta(T({art:a}),DJUR[a].art,d.art===a,()=>andra(q=>q.art=a),{yaw:.6}));
    if(nu==='farg'||nu==='farg2'){box.append(emoRuta('↩️','Vanlig färg',!d[nu],()=>andra(q=>q[nu]='')));FARGER.slice(0,15).forEach(c=>box.append(ruta(T({[nu]:c}),'',d[nu]===c,()=>andra(q=>q[nu]=c),{yaw:.6},null,120,120)));}
    if(nu==='monster'){for(const m in DB_FIG.MONSTER)box.append(ruta(T({monster:m}),DB_FIG.MONSTER[m],d.monster===m,()=>andra(q=>q.monster=m),{yaw:.9}));pal(FARGER,c=>d.mfarg===c,(q,c)=>q.mfarg=c);}
    if(nu==='pryl'){for(const p in DB_FIG.PRYL){const har=d.pryl.includes(p);box.append(ruta(T({pryl:[p]}),DB_FIG.PRYL[p].n,har,()=>andra(q=>q.pryl=har?q.pryl.filter(e=>e!==p):[...q.pryl,p]),{yaw:.6}));}pal(FARGER,c=>d.pfarg===c,(q,c)=>q.pfarg=c);}
    if(nu==='stl')for(const [n,s,e] of [['Pytteliten',.55,'🐭'],['Liten',.75,'🐱'],['Lagom',1,'🐶'],['Stor',1.25,'🐴'],['Jättestor',1.55,'🐘']])box.append(emoRuta(e,n,Math.abs(d.stl-s)<.08,()=>andra(q=>q.stl=s)));
  }else if(nu==='ansikte'){
    const bas={...d,hatt:'',extra:[]};HUD.forEach((h,i)=>box.append(ruta(()=>D3.docka({...bas,hud:i}),'Hud',d.hud===i,()=>andra(q=>q.hud=i),VY.ansikte)));
    OGON.forEach((h,i)=>box.append(ruta(()=>D3.docka({...bas,ogon:i}),'Ögon',d.ogon===i,()=>andra(q=>q.ogon=i),{y:1.31,h:.36,yaw:.05})));
    box.append(ruta(()=>D3.docka({...bas,frak:!d.frak}),d.frak?'Ta bort fräknar':'Fräknar',false,()=>andra(q=>q.frak=q.frak?0:1),VY.ansikte),ruta(()=>D3.docka({...bas,skagg:!d.skagg}),d.skagg?'Ta bort skägg':'Skägg',false,()=>andra(q=>q.skagg=q.skagg?0:1),VY.ansikte));
  }else{
    const del=DELAR[nu];if(nu==='hel')box.append(ruta(()=>D3.docka({...d,hel:'',jacka:'',extra:[]}),'Tröja & byxor',!d.hel,()=>andra(q=>q.hel=''),VY.hel));
    for(const v in del){
      if(nu==='extra'){const pa=d.extra.includes(v);box.append(ruta(()=>D3.docka({...d,extra:[v],hatt:'',jacka:''}),del[v].n,pa,()=>andra(q=>q.extra=pa?q.extra.filter(e=>e!==v):[...q.extra,v]),{...VY.extra,yaw:v==='ryggsack'?2.6:.35}));continue;}
      const t={...d,[nu]:v,extra:[]};if(['topp','nedre','hel'].includes(nu))t.jacka='';if(nu==='topp'||nu==='nedre')t.hel='';if(nu==='har')t.hatt='';
      box.append(ruta(()=>D3.docka(t),mjuk(del[v].n),d[nu]===v&&!((nu==='topp'||nu==='nedre')&&d.hel),()=>andra(q=>{q[nu]=v;if(nu==='topp'||nu==='nedre')q.hel='';}),VY[nu]));
    }
    pal(nu==='har'?HARF:FARGER,(c,i)=>nu==='har'?d.harf===i:d.f[nu]===c,(q,c,i)=>{if(nu==='har')q.harf=i;else q.f[nu]=c;});
  }
  box.scrollTop=y;
}
$('namn').oninput=e=>{post(klT).namn=text(e.target.value,12,klT[0]==='k'?'Kompis':'Djur');spara();};$('namn').onkeydown=e=>{if(e.key==='Enter')e.target.blur();e.stopPropagation();};
$('slumpa').onclick=()=>andra(q=>{if(klT[0]==='k')slumpaKlader(q);else{q.farg=slump(FARGER);q.farg2=slump(FARGER);q.monster=slump(Object.keys(DB_FIG.MONSTER));q.mfarg=slump(FARGER);q.pryl=Object.keys(DB_FIG.PRYL).filter(()=>Math.random()<.2);q.pfarg=slump(FARGER);}});
tvaTryck($('slang'),()=>{const t=klT,id=t.slice(2),o=figAv(t);if(o){avsluta(o);if(spelare===o)spelare=null;if(spelare&&spelare.rid===o)avRid();scene.remove(o.g);fig=fig.filter(f=>f!==o);}delete D.pos[t];D.foljer=D.foljer.filter(f=>f!==t);if(t[0]==='k'){delete D.dockor[id];delete D.hjartan[id];}else delete D.djur[id];if(onskan&&onskan.id===id)onskan=null;if(D.aktiv===id&&t[0]==='k'){D.aktiv=null;spara();visaValj();}else{spara();visaByn();}});
$('klar').onclick=()=>{plopp();fotoKo=[];if(bygge){sidan='byn';$('klader').hidden=true;$('spel').hidden=false;prov=null;ritaBygg();}else visaByn();kollaOnskan();const f=klTill;klTill=null;if(f)f();};

/* ================= Pratrutan ================= */
function stangPrat(){if(!pratar)return;pratar=null;tranar=null;$('prat').hidden=true;tyst();}
function prata({o,vem,text:t,val,bild,rost,extra,stora}){
  const e=$('prat');pratar={o:o&&o!==spelare?o:null};e.innerHTML='';e.classList.toggle('stora',!!stora);const r=document.createElement('div');r.className='pratrad';const d=document.createElement('div'),v=document.createElement('div'),s=document.createElement('div');v.className='vem';s.className='sagt';v.textContent=(bild?bild+' ':'')+(vem||(o?namn(o.t):''));s.textContent=t;d.append(v,s);const x=knapp('✕',()=>{plopp();stangPrat();},'k x');x.setAttribute('aria-label','Stäng');r.append(d,x);e.append(r);if(extra)e.append(extra);
  const sv=document.createElement('div');sv.className='svar';for(const [n,fn] of val)sv.append(knapp(n,()=>{plopp();fn();}));e.append(sv);e.hidden=false;e.scrollTop=0;
  if(o&&o!==spelare){o.pratar=Math.min(5,t.length*.06);o.vag=[];o.trick=o.trick&&o.trick.typ==='dans'?null:o.trick;spelare.vag=[];if(!spelare.akt&&!spelare.rid)spelare.ry=Math.atan2(o.x-spelare.x,o.z-spelare.z);}
  sag(t,rost||(o?rostAv(o):1.1),o&&o.kompis?o.t.slice(2):null);
}
const fyll=t=>t.replace('{jag}',jag().namn),sista={};
function nasta(n,l){let k=sista[n];if(!k||!k.length)k=sista[n]=blanda(l);return k.pop();}
function kompisData(id){const P=PRAT.PERS[D.dockor[id].pers]||PRAT.PERS.glad,e=PRAT.DOCKOR[id];return {halsa:[...(e?e.halsa:[]),...P.halsa],gillar:[...(e?[e.gillar]:[]),P.gillar],rost:e?e.rost:1.2};}
const rostAv=o=>o.kompis?kompisData(o.t.slice(2)).rost:djurData(o.t.slice(2)).rost;
const samtal=o=>o.kompis?kompisPrat(o):djurPrat(o);
function motas(o){avsluta(o);o.trick=null;o.vag=[];const a=avst(spelare,o);if(a>2.1&&!spelare.rid){const p=narmastFri(o.x+(spelare.x-o.x)/a*1.25,o.z+(spelare.z-o.z)/a*1.25);o.stilla=1;gaTill(spelare,p.x,p.z,()=>{o.stilla=0;if(!lek)samtal(o);});if(!spelare.vag.length)o.stilla=0;setTimeout(()=>o.stilla=0,9000);}else samtal(o);}
const foljval=o=>o.foljer?['✋ Stanna här',()=>{D.foljer=D.foljer.filter(t=>t!==o.t);o.foljer=false;o.hem={x:o.x,z:o.z};spara();ritaGang();stangPrat();toast(namn(o.t)+' stannar här.');}]:['🚶 Följ med mig!',()=>{if(D.foljer.length>5){toast('Sex stycken kan följa med samtidigt.');return;}D.foljer.push(o.t);o.foljer=true;spara();ritaGang();stangPrat();trick(o,'hopp');glad();toast(namn(o.t)+' följer med dig nu!');}];
function ritaGang(){$('gang').hidden=!D.foljer.length;$('gang').textContent='🎵 Gänget '+D.foljer.length;}
const GORA=[['💃 Dansa','dans'],['🎤 Sjung','sjung'],['🦘 Hoppa','hopp'],['🤸 Slå volt','volt'],['🌀 Snurra','snurr'],['🙈 Titt ut','gom'],['🤗 Kram','hjarta'],['😴 Sov','sov']];
function goraMeny(l,t,till=[]){prata({o:l.length>1?spelare:l[0],vem:l.length>1?'Hela gänget':null,bild:l.length>1?'🎵':null,text:t,val:[...GORA.map(([n,k])=>[n,()=>{stangPrat();for(const o of l){avsluta(o);trick(o,k,l.length>1?Math.random()*.2:0);}if(k==='dans'||k==='sjung')melodi();else plopp();}]),...till]});}
function skot(o,em,txt,tr){stangPrat();regnaFx(em,o,em.length);if(tr)trick(o,tr);toast(txt);sag(txt,rostAv(o),o.kompis?o.t.slice(2):null);plopp();if(o.djur){handelse('klappa');vax(o);}}
function visaTrick(o){stangPrat();toast(namn(o.t)+': '+o.pers.visa);sag(o.pers.visa,rostAv(o));trick(o,slump(o.pers.trick));}
function kompisPrat(o,t){
  const id=o.t.slice(2),P=kompisData(id);if(!t)trick(o,'vinka');
  prata({o,text:t||fyll(slump(P.halsa)),val:[['💬 Prata',()=>pratMeny(o)],['🎲 Lek',()=>prata({o,text:'Vad ska vi leka?',val:[['🙌 High five',()=>{stangPrat();for(const f of [o,spelare]){avsluta(f);trick(f,'hopp');f.trick.tid=.7;}fx('🙌',{x:(o.x+spelare.x)/2,z:(o.z+spelare.z)/2},0,1.6,1.6,1.5);glad();toast('High five!');}],['🏃 Kull',()=>startaLek('kull',[o])],['✊ Sten, sax, påse',()=>stensax(o)],['🎲 Alla lekar',lekMeny]]})],
    ['🎬 Gör något!',()=>goraMeny([o],'Vad ska jag göra?',[['✨ Hitta på själv!',()=>visaTrick(o)]])],['🎁 Ge en present',()=>present(o)],['💭 Vad önskar du dig?',()=>onska(o)],foljval(o),['👗 Prova andra kläder!',()=>visaKlader(o.t)],['👋 Hej då!',()=>{trick(o,'vinka');stangPrat();}]]});
}
function pratMeny(o,t){
  const id=o.t.slice(2),P=kompisData(id),om=['Vi pratar om något annat',()=>pratMeny(o)];
  prata({o,text:t||'Vad ska vi prata om?',val:[['Vad gillar du?',()=>{handelse('prat');prata({o,text:slump(P.gillar),val:[['Vad kul!',()=>fraga(o)],om]});}],['Hur mår du?',()=>prata({o,text:PRAT.MAR[D.dockor[id].pers],val:[['Ge en kram',()=>skot(o,['❤️','🤗'],'Tack för kramen!','hjarta')],om]})],
    ['Berätta ett skämt',()=>skamt(o)],['Fråga mig en gåta',()=>gata(o)],['Berätta en hemlis',()=>prata({o,text:'Schhh! '+nasta('hemlis',PRAT.HEMLIS),val:[['Jag lovar att inte säga något',()=>{fx('🤫',topp(o));pratMeny(o,'Tack! Du är en bra kompis.');}],om]})],['Fråga mig något',()=>fraga(o)],['Tillbaka',()=>kompisPrat(o,'Vad ska vi göra?')]]});
}
function skamt(o){const [f,s]=nasta('skamt',PRAT.SKAMT);prata({o,text:f,val:[['Vad?',()=>{prata({o,text:s,val:[['Ha ha! Ett till!',()=>skamt(o)],['Vi pratar om något annat',()=>pratMeny(o)]]});fx('😂',topp(o));}]]});}
function fraga(o){const q=nasta('fraga',PRAT.FRAGOR);prata({o,text:'Nu vill jag fråga dig något. '+q.f,val:q.s.map(([t,sv])=>[t,()=>{prata({o,text:sv,val:[['Fråga mig något mer',()=>fraga(o)],['Vi pratar om något annat',()=>pratMeny(o)]]});fx('💛',topp(o));}])});}
function gata(o){const g=nasta('gata',PRAT.GATOR),ord=blanda(g.slice(1,4)),bort=[];const v=fel=>prata({o,text:(fel?'Nästan! Tänk en gång till. ':'')+g[0],val:ord.filter(t=>!bort.includes(t)).map(t=>[t,()=>{if(t===g[1]){glad();regnaFx(['⭐'],o,4);prata({o,text:'Rätt! '+t+'. Vad smart du är!',val:[['En gåta till',()=>gata(o)],['Vi pratar om något annat',()=>pratMeny(o)]]});}else{bort.push(t);ton(220,0,.2,'triangle');v(true);}}])});v();}
function stensax(o){const V=[['✊','Sten'],['✌️','Sax'],['✋','Påse']];prata({o,text:'Sten, sax, påse! Vad tar du?',val:V.map(([e,n],i)=>[e+' '+n,()=>{const j=Math.random()*3|0,v=(j-i+3)%3;fx(V[j][0],topp(o),0,2,2,1.5);fx(e,topp(spelare),0,2,2,1.5);if(v===1)glad();prata({o,text:'Jag tog '+V[j][1].toLowerCase()+'. '+(v===0?'Lika! En gång till?':v===1?'Du vann! Bra spelat!':'Jag vann! Vill du ha revansch?'),val:[['Igen!',()=>stensax(o)],['Tack för matchen',()=>kompisPrat(o,'Det var kul!')]]});}])});}
const fatt=new Set();function present(o){const id=o.t.slice(2);prata({o,text:'Oj, en present? Vad är det?',val:blanda(PRAT.PRESENTER).slice(0,4).map(([n,fav])=>[n,()=>{const f=fav.includes(D.dockor[id].pers);regnaFx([n.split(' ')[0],f?'❤️':'🎀'],o,4);if(f&&!fatt.has(id)){fatt.add(id);D.hjartan[id]=(D.hjartan[id]||0)+1;spara();ritaHjartan();}glad();trick(o,'hopp');kompisPrat(o,f?'Åh! Det är ju min favorit! Tack snälla du!':'Tack så mycket! Vad snällt av dig.');}])});}

/* ---------- Djuren ---------- */
function djurData(id){const d=D.djur[id],P=PRAT.DJUR[d.art];return {...P,lat:d.lat||P.lat};}
const magen=id=>{const d=D.djur[id];return kl((d.matt||0)-Math.max(0,Math.floor((Date.now()-(d.matT||0))/300000)),0,3);};
function vax(o){const d=o.d;if(!d.unge)return;d.unge--;byggFig(o);regnaFx(['✨','⭐'],o,3);if(!d.unge)toast(d.namn+' är vuxen nu!');spara();}
function djurPrat(o,t){
  const id=o.t.slice(2),d=o.d,P=djurData(id),pe=o.pers;if(!t&&!magen(id))t=P.lat+' Min mage kurrar. Har du något gott?';
  const mata=x=>prata({o,text:x||'Jag är hungrig! Vad tror du att jag äter?',val:blanda(P.mat).map(m=>[m,()=>{if(m===P.mat[0]){const f=magen(id)>2;d.matt=Math.min(3,magen(id)+1);d.matT=Date.now();fx(m.split(' ')[0],topp(o),0,undefined,1.8,1.4);glad();trick(o,'mums');if(!f)vax(o);spara();djurPrat(o,P.lat+(f?' Mums! Nu är jag proppmätt.':' Tack! Det var precis det jag ville ha.'));handelse('mata');}else{ton(220,0,.2,'triangle');mata('Nej tack, det passar inte mig. Prova något annat!');}}])});
  const val=[['❤️ Klappa',()=>{regnaFx(['❤️'],o,4);glad();trick(o,'gung');djurPrat(o,P.klapp);handelse('klappa');}],['🍖 Ge mat',()=>mata()],['💬 Prata',()=>prata({o,text:P.lat+' Vad vill du veta?',val:[['Berätta något om dig',()=>djurPrat(o,P.fakta)],['Hur mår du?',()=>djurPrat(o,P.lat+' '+PRAT.MAR[d.pers])],['Vad gillar du?',()=>djurPrat(o,pe.gillar)],...(d.foraldrar.length?[['Vilka är dina föräldrar?',()=>djurPrat(o,'Mina föräldrar heter '+d.foraldrar.join(' och ')+'.')]]:[]),['Säg något!',()=>djurPrat(o,P.lat+' '+P.lat+' '+P.lat)]]})],
    ['🧼 Sköt om',()=>prata({o,text:'Vad ska vi göra?',val:[['🪮 Borsta',()=>skot(o,['🪮','✨'],'Pälsen blev superblank!','gung')],['🛁 Bada',()=>skot(o,['🫧','💦','🫧'],'Ren och fin. Skaka, skaka!','snurr')],['🩺 Leka doktor',()=>skot(o,['🩺','🩹'],'Hjärtat slår precis som det ska.','gung')],['🛏️ Natta',()=>skot(o,['🌙'],'God natt, sov gott!','sov')]]})],['🎾 Kasta boll',()=>kastaBoll(o)],['🎓 Träna',()=>tranaMeny(o)]];
  if(!d.unge&&['ponny','enhorning','ko'].includes(d.art)||!d.unge&&d.stl>1.4)val.push(['🏇 Rid',()=>{stangPrat();rid(o);}]);
  val.push(['🎬 Gör något!',()=>goraMeny([o],'Vad ska jag göra?',[['✨ Hitta på själv!',()=>visaTrick(o)]])],foljval(o),['✏️ Ändra mig',()=>visaKlader(o.t)],['👋 Hej då!',stangPrat]);
  prata({o,text:t||(Math.random()<.5?slump(P.halsa):P.lat+' '+fyll(slump(pe.halsa))),val});
}
function kastaBoll(o){stangPrat();const v=spelare.ry+Math.random()-.5,p=narmastFri(spelare.x+Math.sin(v)*5,spelare.z+Math.cos(v)*5,inne(spelare.x,spelare.z));fx('🎾',{x:p.x,z:p.z},0,.3,2.6);ton(300,0,.12);toast('Hämta!');gaTill(o,p.x,p.z,()=>{const q=narmastFri(spelare.x+Math.sin(spelare.ry)*1.1,spelare.z+Math.cos(spelare.ry)*1.1);gaTill(o,q.x,q.z,()=>{fx('🎾',topp(o));trick(o,'hopp');glad();toast('Bra hämtat, '+namn(o.t)+'!');},4.2);},4.2);handelse('klappa');}
let tranar=null;
function tranaMeny(o){const T=o.d.tran;prata({o,text:'Vad ska vi träna på?',val:[...Object.entries(KONSTER).map(([k,[i,n,ror]])=>{const s=T[k]||0;return [i+' '+n+(s>2?' ✅':s?' '+'⭐'.repeat(s):''),()=>{if(s>2){stangPrat();trick(o,ror);toast(namn(o.t)+' kan: '+n+'!');glad();}else trana(o,k);}];}),['🏁 Hinderbanan',()=>banan(o)],['Tillbaka',()=>djurPrat(o)]]});}
function trana(o,k,t){
  const d=o.d,s=d.tran[k]||0,[i,n,ror]=KONSTER[k],bar=document.createElement('div');bar.className='tranbar';bar.innerHTML='<i></i>';
  prata({o,vem:namn(o.t)+' tränar: '+n+' '+'⭐'.repeat(s)+'☆'.repeat(3-s),text:t||'Tryck på Nu när pricken är i det gröna!',extra:bar,val:[['👉 Nu!',()=>{const q=tranar;if(!q)return;if(q.p<.29||q.p>.71){ton(220,0,.15,'triangle');trana(o,k,slump(['Nästan! Prova igen.','Hoppsan! En gång till.','Det var nära!']));return;}d.tran[k]=s+1;trick(o,ror);regnaFx(['⭐'],o,3);glad();vax(o);spara();if(s<2)trana(o,k,slump(['Så duktig! En stjärna till.','Bra jobbat, båda två!','Precis så!']));else prata({o,text:'Jag kan det! Nu kan jag '+n.toLowerCase()+'!',val:[[i+' Visa igen',()=>{stangPrat();trick(o,ror);}],['🎓 Träna något annat',()=>tranaMeny(o)],['Klart för i dag',stangPrat]]});}],['Träna något annat',()=>tranaMeny(o)]]});
  tranar={p:0,v:.5+s*.17,r:1,e:bar.firstChild};
}
function valjDjur(t,l,fn,val=[]){const box=document.createElement('div');box.className='rutor';box.style.maxHeight='230px';box.style.marginTop='8px';prata({o:spelare,vem:'Djuren',bild:'🐾',rost:1.2,text:t,extra:box,val:[...val,['Inte nu',stangPrat]]});for(const o of l)box.append(ruta(()=>D3.djur({...o.d,stl:1}),namn(o.t),false,()=>{plopp();stangPrat();fn(o);},{yaw:.6},null,130,130));}
function banan(o){ // djuret tar alla hinder i närheten från vänster till höger
  stangPrat();if(spelare.rid===o)avRid();const H=saker.filter(s=>SAKER[s.q.t].akt==='bana').sort((a,b)=>a.x-b.x);if(!H.length){toast('Här finns inga hinder. Tryck på 🔨 och bygg en bana!');return;}
  const fart=2.6*kl(o.pers.fart,.8,1.6)+.18*Object.values(o.d.tran).filter(s=>s>2).length;let i=0,t0=0;kam.titta=o;toast('På era platser, klara, färdiga, gå!');
  const klart=()=>{const t=Math.round((performance.now()-t0)/100)/10,rek=!o.d.bana||t<o.d.bana;if(rek)o.d.bana=t;spara();trick(o,'hopp');glad();regnaFx(['🎉','🏆','⭐'],o,6);const s=namn(o.t)+' klarade banan på '+String(t).replace('.',',')+' sekunder!'+(rek?' Nytt rekord!':'');toast(s);sag(s);o.hem={x:o.x,z:o.z};setTimeout(()=>{if(kam.titta===o)kam.titta=null;},1600);};
  const nasta_=()=>{if(!t0)t0=performance.now();const h=H[i++];if(!h){klart();return;}
    const lx=h.q.t==='tunnel',ut=lx?1.6:1.1,a0=iVarlden(h,lx?-ut:0,0,lx?0:-ut),b0=iVarlden(h,lx?ut:0,0,lx?0:ut),[a,b]=a0.x<=b0.x?[a0,b0]:[b0,a0];
    const hoppa=()=>{let u=0;const L=avst(a,b),hj=h.q.t==='hinder'?.95:h.q.t==='ring'?.75:0;if(hj)ton(420,0,.14,'triangle');o.vag=[];o.styrd=(q,dt)=>{u+=dt*fart*1.15/L;const k=Math.min(1,u);o.x=a.x+(b.x-a.x)*k;o.z=a.z+(b.z-a.z)*k;o.y=Math.sin(k*PI)*hj;o.v=fart;vand(o,Math.atan2(b.x-a.x,b.z-a.z),dt,14);if(k===1){o.styrd=null;o.y=0;nasta_();}return true;};};
    o.trick=null;gaTill(o,a.x,a.z,hoppa,fart);if(!o.vag.length&&!o.styrd)hoppa();};
  avsluta(o);nasta_();
}
function fodaUpp(bo){
  const V=fig.filter(o=>o.djur&&!o.d.unge);if(fullt())return;if(V.length<2){toast('Det behövs två vuxna djur.');return;}
  valjDjur('Vem ska bli förälder?',V,a=>valjDjur('Vem ska '+namn(a.t)+' få en unge med?',V.filter(o=>o!==a),b=>{
    const q=slump([a,b]).d,w=slump([a,b]).d,p=framfor(bo);[a,b].forEach((o,i)=>{avsluta(o);if(spelare.rid===o)avRid();gaTill(o,p.x+(i?.8:-.8),p.z,()=>{vand(o,Math.atan2(bo.x-o.x,bo.z-o.z),1);trick(o,'hjarta');o.vantar=12;},3);});
    toast('Schhh ... snart händer det något i boet!');bo.klack={t:7,d:{art:q.art,farg:slump([q,w]).farg||(w.art===q.art?'':DJUR[w.art].f),farg2:w.farg2,monster:w.monster,mfarg:w.mfarg,stl:q.stl,pers:slump([q.pers,w.pers,slump(Object.keys(PRAT.PERS))]),namn:ledigtNamn(PRAT.NAMN.d),unge:VAXA,matt:0,foraldrar:[a.d.namn,b.d.namn]}};}));
}
function klacka(bo){const d=bo.klack.d;bo.klack=null;const id=skapaDjur(d);if(!id)return;const o=figAv('d:'+id),p=framfor(bo);o.x=p.x;o.z=p.z;o.hem=p;trick(o,'hopp');glad();regnaFx(['🎉','❤️','🐣','⭐'],{...iVarlden(bo,0,0,0),h:.8},7);
  const t='Titta! En liten unge! Vad ska den heta?';prata({o,vem:'En ny unge',bild:'🐣',text:t,val:[['✏️ Döp ungen',()=>visaKlader(o.t)],['Den heter '+d.namn,()=>{stangPrat();toast('Välkommen, '+d.namn+'! Mata den så växer den.');}]]});}

/* ================= Göra saker ================= */
const VERB={fodra:['🥕','Mata djuren'],vatten:['💧','Fyll på vatten'],skorda:['🥕','Skörda'],ladugard:['🐄','Ropa på djuren'],bana:['🏁','Spring banan'],bo:['🐣','Få ungar'],akva:['🐠','Mata fiskarna'],tvatt:['🫧','Tvätta'],tander:['🪥','Borsta tänderna'],kalla:['🐾','Ropa på djuren'],trumma:['🥁','Trumma'],disco:['🪩','Disco'],gungbrada:['🙌','Gunga'],vila:['😌','Vila'],post:['💌','Läs posten'],sov:['🛏️','Sov'],sitt:['🪑','Sätt dig'],at:['😋','Ta något gott'],tand:['💡','Tänd eller släck'],bok:['📖','Läs'],bada:['🛁','Bada'],klader:['👗','Byt kläder'],leksak:['🧸','Lek'],piano:['🎹','Spela'],kassa:['🪙','Betala'],gunga:['🙌','Gunga'],rutsch:['🛝','Åk rutschkana'],sand:['🏖️','Gräv i sanden'],studs:['🤸','Hoppa'],karusell:['🎠','Åk karusell'],klattra:['🧗','Klättra'],boll:['⚽','Sparka'],mal:['⚽','Skjut mål'],lukta:['🌸','Lukta'],dansa:['💃','Dansa'],fonster:['🪟','Titta ut'],tavla:['🖼️','Byt tavla'],klocka:['🕐','Vad är klockan?'],skylt:['🔔','Pling!'],fest:['🎉','Kalas!'],vagn:['🛒','Åk vagn'],gom:['🙈','Göm dig'],fiska:['🎣','Fiska'],hoppa:['🤾','Hoppa över'],fontan:['🪙','Kasta ett mynt'],krama:['🤗','Krama'],regn:['🌧️','Regna!'],sol:['☀️','Hälsa på solen'],regnbage:['🌈','Trolla']};
const VERB_SAK={koja:['🏠','Kryp in'],talt:['⛺','Kryp in'],eld:['🌭','Grilla'],godis:['🍭','Ta godis'],popcorn:['🍿','Ta popcorn'],blomstand:['🌹','Ta en blomma'],glassbil:['🍦','Köp en glass'],glass:['🍦','Ta en glass'],frukt:['🍎','Ta en frukt'],brod:['🥐','Ta ett bröd'],trad:['🍎','Plocka ett äpple'],spis:['🍲','Laga mat'],filt:['🍓','Ha picknick'],kyl:['🥛','Öppna kylen']};
const MEDDELA={sitt:'Skönt att vila benen!',sov:'Sov gott!',gunga:'Hej vad det går!',rutsch:'Upp för stegen!',studs:'Boing! Boing!',karusell:'Snurr, snurr!',klattra:'Klättra till toppen!',bada:'Plask och bubblor!',sand:'Nu bygger vi ett sandslott!',lukta:'Mmm, vad gott det luktar!',dansa:'Dansdags!',gom:'Göm dig!',fiska:'Vänta ... snart nappar det!',vagn:'Tut tut! Här kommer vagnen!',vila:'Skönt att gunga i hängmattan!',gungbrada:'Upp och ner!',trumma:'Dunka dunka!',tander:'Borsta, borsta!'};
const LAGE=['sitt','sov','gunga','rutsch','studs','karusell','klattra','bada','sand','dansa','gom','fiska','hoppa','vagn','vila','gungbrada','trumma','tander'];
function anvand(s){const p=framfor(s),nu=avst(spelare,s)<reckv(s)+.4;if(nu){spelare.vag=[];gorSak(s);return;}if(spelare.akt)avsluta(spelare);gaTill(spelare,p.x,p.z,()=>{if(saker.includes(s)&&avst(spelare,p)<1.5&&!lek)gorSak(s);});}
function gangetMed(ak,s){const n=(INFO[s.q.t].plats||[]).length;fig.filter(g=>g.foljer&&g.kompis&&!g.akt).slice(0,n-1).forEach(g=>starta(g,ak,s,0));if(ak==='gungbrada'&&!s.upp[1]){const g=fig.find(q=>q.kompis&&!q.spelare&&!q.akt&&avst(q,s)<8);if(g)gaTill(g,s.x+1,s.z+1,()=>{if(s.upp[0]===spelare)starta(g,ak,s,0,{i:1});},3.4);}}
function gorSak(s){
  const S=SAKER[s.q.t],ak=S.akt,o=spelare,b=topp({...iVarlden(s,0,0,0),y:INFO[s.q.t]&&INFO[s.q.t].hang||0,h:INFO[s.q.t]&&INFO[s.q.t].hang?.4:kl(s.g.userData.box.max.y,.6,2.4)}),rFx=(l,n)=>regnaFx(l,b,n);
  if(o.rid&&(LAGE.includes(ak)||['at','leksak'].includes(ak)))avRid();if(MEDDELA[ak])toast(MEDDELA[ak]);
  const omrita=()=>{ritaSak(s);spara();};
  if(LAGE.includes(ak)){if(!starta(o,ak,s,0,ak==='fiska'?{hand:'🎣'}:ak==='tander'?{hand:'🪥'}:{})){const a=s.upp[0];if(a)avsluta(a);if(!starta(o,ak,s,0))return;}gangetMed(ak,s);if(ak==='sov')[392,330,262].forEach((x,i)=>ton(x,i*.35,.5));else plopp();}
  else if(ak==='at'||ak==='leksak'){const ta=m=>{stangPrat();starta(o,ak==='at'?'ata':'leka',s,ak==='at'?0:6,{hand:m});if(s.q.t==='trad')toast('Du plockade ett äpple!');};if(S.mat.length===1)ta(S.mat[0]);else prata({o,vem:mjuk(S.n),bild:S.mat[0],rost:1.2,text:ak==='at'?'Vad vill du ha?':'Vad vill du leka med?',val:S.mat.map(m=>[m,()=>ta(m)]),stora:1});}
  else if(ak==='tand'){s.q.pa=s.q.pa?0:1;omrita();ton(s.q.pa?880:440,0,.08);}
  else if(ak==='klader')visaKlader(o.t);
  else if(ak==='kassa')kassan(s);
  else if(ak==='bok')prata({o,vem:'Du läser en bok',text:slump(PRAT.BOK),bild:'📖',val:[['Läs en till',()=>gorSak(s)],['Ställ tillbaka boken',stangPrat]]});
  else if(ak==='piano')pianot(s);
  else if(ak==='boll'){const d=avst(o,s)||1;s.fart={x:(s.x-o.x)/d*(4+Math.random()*2.5),z:(s.z-o.z)/d*(4+Math.random()*2.5)};ton(160,0,.12,'triangle',.2);}
  else if(ak==='akva'){rFx(['🐠','🐟'],3);toast('Fiskarna får mat. Glupp, glupp!');plopp();}
  else if(ak==='tvatt'){s.tvatt=5;toast('Tvätten snurrar!');rFx(['🫧'],4);for(let i=0;i<10;i++)ton(90+i%2*20,i*.35,.3,'triangle',.07);}
  else if(ak==='kalla'||ak==='ladugard'){toast('Kom, alla djur!');[880,1175].forEach((x,i)=>ton(x,i*.18,.2));const f=framfor(s);fig.filter(g=>g.djur&&!g.foljer&&spelare.rid!==g).sort((a,b)=>avst(a,s)-avst(b,s)).slice(0,ak==='kalla'?4:10).forEach((g,i)=>{g.trick=null;const p=narmastFri(f.x+(i%4-1.5)*1.1,f.z+.6+(i/4|0)*1.1,inne(f.x,f.z));gaTill(g,p.x,p.z,()=>{g.hem={x:p.x,z:p.z};trick(g,'hopp');},3.4);g.vantar=10;});}
  else if(ak==='disco'){s.q.pa=s.q.pa?0:1;omrita();if(s.q.pa){toast('Disco! Alla dansar!');melodi();for(const g of fig)if(avst(g,s)<9&&!g.akt)trick(g,'dans',Math.random()*.2);}}
  else if(ak==='post')prata({o,vem:'Du har fått ett brev',bild:'💌',rost:1.2,text:slump(PRAT.BREV),val:[['Läs ett till',()=>gorSak(s)],['Klar',stangPrat]]});
  else if(ak==='fonster'){D.natt=!D.natt;for(const q of saker)if(q.q.t==='fonster'){q.q.pa=D.natt?1:0;ritaSak(q);}ritaDag();spara();toast(D.natt?'Nu är det kväll ute!':'Nu är det dag ute!');plopp();}
  else if(ak==='tavla'){s.q.m=((s.q.m||0)+1)%3;omrita();toast('En ny tavla!');plopp();}
  else if(ak==='klocka'){omrita();const t=klockan();toast(t);sag(t);ton(1200,0,.05);ton(900,.3,.05);}
  else if(ak==='skylt'){toast('Välkommen till affären!');sag('Välkommen till affären!');ton(1047,0,.3);ton(784,.25,.4);}
  else if(ak==='fest'){rFx(['🎉','🎊','🎈','⭐'],9);glad();starta(o,'jubla',s,2.2);}
  else if(ak==='mal')malgjort(s);
  else if(ak==='fontan'){rFx(['🪙','💦'],4);toast('Plums! Du kastade i ett mynt. Önska dig något!');ton(1300,0,.1);ton(500,.35,.2);}
  else if(ak==='krama'){rFx(['❄️','❤️'],5);toast('Brrr, en kall kram!');starta(o,'krama',s,2);plopp();}
  else if(ak==='regn'){regnaFx(['💧'],{x:s.x,z:s.z,h:4.2},9);toast('Plipp, plopp! Det regnar.');for(let i=0;i<6;i++)ton(900+Math.random()*500,i*.12,.05);}
  else if(ak==='sol'){regnaFx(['✨'],{x:s.x,z:s.z,h:5.6},5);toast('Solen skrattar!');glad();}
  else if(ak==='regnbage'){rFx(['⭐','✨','🦄'],7);[262,294,330,349,392,440,494,523].forEach((x,i)=>ton(x,i*.09,.25,'triangle'));toast('Regnbågen glittrar!');}
  else if(ak==='fodra'||ak==='vatten'||ak==='skorda'){if(ak==='skorda')starta(o,'leka',s,2,{hand:slump(['🥕','🥬','🌽'])});const l=fig.filter(g=>g.djur&&g!==spelare.rid&&avst(g,s)<14).sort((a,b)=>avst(a,s)-avst(b,s)).slice(0,8);toast(l.length?(ak==='vatten'?'Slurp, slurp!':'Maten är serverad!'):'Inga djur i närheten just nu.');plopp();
    l.forEach((g,i)=>{avsluta(g);g.trick=null;const p=iVarlden(s,(i%4-1.5)*.65,0,i<4?.95:-.95),q=narmastFri(p.x,p.z);gaTill(g,q.x,q.z,()=>{g.ry=Math.atan2(s.x-g.x,s.z-g.z);trick(g,'mums');fx(ak==='vatten'?'💧':'😋',topp(g));if(ak!=='vatten'){g.d.matt=3;g.d.matT=Date.now();vax(g);}g.vantar=6;},3);});}
  else if(ak==='bana')valjDjur('Vem ska springa hinderbanan?',fig.filter(g=>g.djur),banan);
  else if(ak==='bo')fodaUpp(s);
  else if(ak==='lukta'){starta(o,'lukta',s,1.8);fx('🌸',topp(o));}
  handelse(ak);
}
function malgjort(s){regnaFx(['⚽','🎉','⭐'],{...iVarlden(s,0,0,0),h:1.4},5);toast('MÅÅÅL!');ton(160,0,.12,'triangle',.2);glad();if(!spelare.akt&&!spelare.rid&&avst(spelare,s)<7)starta(spelare,'jubla',null,2.4);for(const g of fig)if(g.kompis&&!g.spelare&&!g.akt&&avst(g,s)<6)trick(g,'hopp');}
function klockan(d=new Date()){const T=['tolv','ett','två','tre','fyra','fem','sex','sju','åtta','nio','tio','elva'],m=Math.round(d.getMinutes()/5)*5,h=d.getHours()+(m===60?1:0),t=T[h%12],n=T[(h+1)%12];return 'Klockan är ungefär '+({0:t,60:t,5:'fem över '+t,10:'tio över '+t,15:'kvart över '+t,20:'tjugo över '+t,25:'fem i halv '+n,30:'halv '+n,35:'fem över halv '+n,40:'tjugo i '+n,45:'kvart i '+n,50:'tio i '+n,55:'fem i '+n})[m]+'.';}
function pianot(s){const box=document.createElement('div');box.className='tangenter';[['C',262],['D',294],['E',330],['F',349],['G',392],['A',440],['H',494],['C',523]].forEach(([n,x],i)=>{const b=document.createElement('button');b.textContent=n;b.style.background=FARGER[[0,1,2,3,5,6,8,9][i]];b.setAttribute('aria-label','Ton '+n);b.onpointerdown=()=>{ton(x,0,.6,'triangle',.2);fx(slump(['🎵','🎶']),{x:s.x,z:s.z},(i-3.5)*.15,1.5);};b.onclick=e=>{if(!e.detail)ton(x,0,.6,'triangle',.2);};box.append(b);});prata({o:spelare,vem:'Piano',bild:'🎹',rost:1.2,text:'Spela på tangenterna!',extra:box,val:[['Spela Blinka lilla stjärna',melodi],['Klar',stangPrat]]});}
const VAROR=['🍎','🍌','🥐','🧃','🍦','🧸','🎈','✏️','🍪','🥕'];
function kassan(k){
  const niva=D.kassa,antal=niva<2?1:niva<8?2:3,max=niva<2?6:niva<5?8:niva<8?10:12,varor=blanda(VAROR).slice(0,antal).map(v=>({v,p:1+(Math.random()*max|0)})),summa=varor.reduce((a,b)=>a+b.p,0),ex=fig.find(o=>o.kompis&&!o.spelare&&avst(o,k)<4)||null;let lagt=[];const vem=ex?{o:ex}:{o:spelare,vem:'Kassan',bild:'🛒'};if(ex)avsluta(ex);
  const rita=t=>{const box=document.createElement('div');box.innerHTML=`<div class="varor">${varor.map(v=>`<span class="vara"><i>${v.v}</i> ${v.p} kr</span>`).join('')}</div><div class="svar" id="myntrad"></div><div style="margin-top:8px;font-weight:700" id="lagt"></div>`;const visa=()=>box.querySelector('#lagt').textContent='Du har lagt '+lagt.reduce((a,b)=>a+b,0)+' kr';visa();
    for(const m of [1,2,5,10]){const b=knapp(m,()=>{if(lagt.length>30)return;lagt.push(m);ton(900+m*40,0,.12);visa();},'k mynt');b.setAttribute('aria-label',m+' kronor');box.querySelector('#myntrad').append(b);}
    prata({...vem,text:t,extra:box,val:[['Ta tillbaka mynten',()=>{lagt=[];rita('Vi börjar om. Lägg rätt mynt!');}],['Betala',()=>{const n=lagt.reduce((a,b)=>a+b,0);if(n===summa){D.kassa++;spara();glad();regnaFx(varor.map(v=>v.v),spelare,antal);prata({...vem,text:`Tack! ${antal>1?varor.map(v=>v.p).join(' plus ')+' är '+summa+' kronor. ':''}Helt rätt!`,val:[['Handla mer',()=>kassan(k)],['Klar',stangPrat]]});handelse('kassa');}else{ton(220,0,.2,'triangle');rita(n<summa?'Det fattas lite. Lägg några mynt till!':'Oj, det blev för mycket. Ta tillbaka mynten och prova igen.');}}]]});};
  rita(antal>1?'Hej! Räkna ihop vad allt kostar och betala.':`Hej! Det kostar ${summa} ${summa===1?'krona':'kronor'}. Lägg rätt mynt!`);
}
/* Fler saker att göra med varje sak (PRAT.MER) */
function gorMer(s,rad){
  const [,ror,em,txt]=rad.split(';'),E=em.split(' '),a=spelare.akt;regnaFx(E,{...iVarlden(s,0,0,0),h:kl(s.g.userData.box.max.y+(s.y||0),1,2.6)},E.length);toast(txt);sag(txt);plopp();
  if(ror==='hogre'){if(a)a.amp=1.4;return;}if(ror==='snabbare'){s.snabb=1;return;}
  if((ror==='ata'||ror==='leka')&&a&&!a.eg){halla(spelare,E[0]);setTimeout(()=>{if(spelare.akt===a)halla(spelare,null);},4000);return;}
  if(!ror)return;if(a)avsluta(spelare);if(ror==='ata'||ror==='leka'){starta(spelare,ror,s,ror==='ata'?0:4,{hand:E[0]});return;}
  const alla=ror.startsWith('alla '),tr=alla?ror.slice(5):ror;trick(spelare,tr);if(alla)fig.filter(g=>!g.spelare&&!g.akt&&avst(g,spelare)<6).forEach((g,i)=>trick(g,tr,.1+i*.1));if(tr==='dans'||tr==='sjung')melodi();
}
let nara=null,naraNyckel='';
const reckv=s=>{const m=matt(s),b=s.g.userData.box,k=s.q.s||1;return (INFO[s.q.t]&&INFO[s.q.t].hang?1.1:m?Math.max(m[0],m[1])/2+.9:Math.max(b.max.x,b.max.z)*k+.5);};
function kollaNara(){
  let n=null,t='',mer=null;const p=spelare;
  if(!bygge&&!pratar&&!lek&&sidan==='byn'){
    if(p.rid)t='⏹️ Hoppa av';else if(p.akt){if(!p.akt.eg&&!['hoppa','fiska'].includes(p.akt.typ)){t='⏹️ Sluta';mer=p.akt.sak;}}
    else{let B=1e9;const rum=inne(p.x,p.z);
      for(const o of fig){if(o===p||o.akt)continue;const d=avst(o,p);if(d<1.7&&d+(o.foljer?.8:0)<B){B=d+(o.foljer?.8:0);n=o;}}
      for(const s of saker){if(Math.abs(s.x-p.x)>4||Math.abs(s.z-p.z)>4||INFO[s.q.t]&&INFO[s.q.t].luft&&s.q.t!=='disco'&&s.q.t!=='moln'&&s.q.t!=='solen'||s.vagg&&(s.vagg[2]?rum:rum!==s.vagg[0]))continue;const m=matt(s),c=Math.cos(s.q.r),q=Math.sin(s.q.r),dx=p.x-s.x,dz=p.z-s.z,b=s.g.userData.box,k=s.q.s||1,hw=(m?m[0]/2:b.max.x*k*.8),hd=(m?m[1]/2:b.max.z*k*.8),lx=Math.max(0,Math.abs(dx*c-dz*q)-hw),lz=Math.max(0,Math.abs(dx*q+dz*c)-hd),d=Math.hypot(lx,lz)+(s.vagg?.45:.25);if(d<1.25&&d<B&&(inne(s.x,s.z)===rum||s.vagg)){B=d;n=s;}}
      if(n){if(!n.sak)t='💬 Prata med '+namn(n.t);else{const v=VERB_SAK[n.q.t]||VERB[SAKER[n.q.t].akt];t=v.join(' ');mer=n;}}}
  }
  nara=n;const ny=t+'|'+(mer?saker.indexOf(mer)+mer.q.t:'');if(ny===naraNyckel)return;naraNyckel=ny;
  const g=$('gor');g.hidden=!t;g.textContent=t;const M=$('mer');M.innerHTML='';if(mer&&PRAT.MER[mer.q.t])for(const r of PRAT.MER[mer.q.t].slice(0,2))M.append(knapp(r.split(';')[0],()=>gorMer(mer,r)));
}
$('gor').onclick=()=>{plopp();gorNu();};
function gorNu(){if(spelare.rid)avRid();else if(spelare.akt)avsluta(spelare);else if(nara){if(nara.sak)gorSak(nara);else motas(nara);}}
function hoppaNu(){if(bygge||pratar||sidan!=='byn')return;if(spelare.akt){if(!spelare.akt.eg)avsluta(spelare);return;}if(spelare.hoppV||spelare.y>0)return;spelare.hoppV=spelare.rid?5.2:4.6;ton(330,0,.08,'triangle');ton(520,.06,.1,'triangle');for(const o of fig)if(o.foljer)setTimeout(()=>{if(!o.akt&&!o.trick&&!o.hoppV)o.hoppV=4.2;},150+Math.random()*250);}
$('hopp').onclick=hoppaNu;

/* ================= Önskningar och hjärtan ================= */
let onskan=null;const GOR={gunga:['gunga','att du gungar en stund'],rutsch:['rutsch','att du åker rutschkana'],studs:['studs','att du hoppar studsmatta'],piano:['piano','att du spelar piano'],kassa:['kassa','att du handlar något i kassan'],bok:['hylla','att du läser en bok'],fodra:['foderho','att du matar djuren'],karusell:['karusell','att du åker karusell'],fiska:['damm','att du fiskar i dammen'],sov:['sang','att du provar sängen']};
function nyOnskan(id){const har=t=>D.saker.some(q=>q.t===t),val=[],b=Object.keys(SAKER).filter(t=>!har(t));if(b.length){const t=slump(b);val.push({typ:'bygg',vad:t,text:'Bygg '+SAKER[t].en,sag:'Jag önskar mig '+SAKER[t].en+'! Tryck på Bygg så hittar du allt.'});}
  const H={krona:'en krona',mossa:'en mössa',keps:'en keps',krans:'en blomsterkrans',troll:'en trollhatt',pirat:'en pirathatt',katt:'kattöron'},h=slump(Object.keys(H).filter(h=>h!==jag().hatt));val.push({typ:'hatt',vad:h,text:'Ta på dig '+H[h],sag:'Vi leker utklädning! Kan du ta på dig '+H[h]+'?'});if(jag().hel!=='dino')val.push({typ:'hel',vad:'dino',text:'Klä ut dig till dinosaurie',sag:'Kan du klä ut dig till en dinosaurie? Raaaw!'});
  const g=Object.keys(GOR).filter(k=>har(GOR[k][0]));for(let i=0;i<2&&g.length;i++){const k=slump(g);val.push({typ:'gor',vad:k,text:'Önskar '+GOR[k][1],sag:'Jag önskar '+GOR[k][1]+'!'});}return {...slump(val),id};}
function onska(o){const id=o.t.slice(2);if(!onskan||onskan.id!==id)onskan=nyOnskan(id);ritaOnskan();prata({o,text:onskan.sag,val:[['Jag fixar det!',()=>{stangPrat();if(onskan&&onskan.typ==='bygg')toast('Tryck på 🔨 Bygg');}],['Önska något annat',()=>{onskan=null;onska(o);}]]});}
function ritaOnskan(){const e=$('onskan');e.hidden=!onskan;if(onskan)e.textContent=`💭 ${D.dockor[onskan.id].namn}: ${onskan.text}`;}
$('onskan').onclick=()=>{if(onskan)sag(D.dockor[onskan.id].namn+' önskar: '+onskan.sag);};
function kollaOnskan(h){const w=onskan;if(!w)return;const d=jag();if(!d||!(w.typ==='bygg'&&D.saker.some(q=>q.t===w.vad)||w.typ==='hatt'&&d.hatt===w.vad||w.typ==='hel'&&d.hel===w.vad||w.typ==='gor'&&h===w.vad))return;onskan=null;D.hjartan[w.id]=(D.hjartan[w.id]||0)+1;spara();ritaOnskan();ritaHjartan();toast(D.dockor[w.id].namn+' blev jätteglad! Du fick ett hjärta ❤️');glad();regnaFx(['❤️','🎉','⭐','💛'],spelare,8);const o=figAv('k:'+w.id);if(o){regnaFx(['❤️'],o,3);trick(o,'hopp');}}
const handelse=h=>kollaOnskan(h);
function ritaHjartan(){$('hjartan').textContent='❤️ '+Object.values(D.hjartan).reduce((a,b)=>a+(+b||0),0);}
$('hjartan').onclick=()=>{plopp();const l=Object.keys(D.hjartan).filter(k=>D.dockor[k]).map(k=>D.dockor[k].namn+' '+D.hjartan[k]);toast(l.length?'Hjärtan: '+l.join(', '):'Fråga en kompis vad den önskar sig, så kan du få hjärtan!');};
function ritaDag(){$('dagnatt').textContent=D.natt?'☀️':'🌙';}
$('dagnatt').onclick=()=>{plopp();D.natt=!D.natt;for(const q of saker)if(q.q.t==='fonster'){q.q.pa=D.natt?1:0;ritaSak(q);}if(D.natt&&!saker.some(s=>s.q.t==='lampa'&&s.q.pa))for(const s of saker)if(['lampa','gran'].includes(s.q.t)){s.q.pa=1;ritaSak(s);}ritaDag();spara();toast(D.natt?'God natt! Lamporna tänds.':'God morgon!');};
$('nyvan').onclick=()=>{plopp();prata({o:spelare,vem:'En ny vän',bild:'➕',rost:1.2,text:'Vem ska flytta till byn?',val:[['🧒 En kompis',()=>{const id=skapaDocka();if(id){klFlik='har';visaKlader('k:'+id);}}],['🐾 Ett djur',()=>{const id=skapaDjur();if(id){djFlik='art';visaKlader('d:'+id);}}],['🔁 Byt docka',()=>{stangPrat();if(spelare.rid)avRid();spara();visaValj();}]]});};
$('gang').onclick=()=>{plopp();goraMeny([spelare,...fig.filter(o=>o.foljer)],'Vad ska alla göra?',[['✋ Stanna här allihop',()=>{for(const o of fig)if(o.foljer){o.foljer=false;o.hem={x:o.x,z:o.z};}D.foljer=[];spara();ritaGang();stangPrat();}]]);};
$('tillklader').onclick=()=>{plopp();visaKlader(spelare.t);};
document.querySelectorAll('.plats').forEach(b=>b.onclick=()=>{plopp();if(spelare.akt)avsluta(spelare);stangPrat();const [x,z]=PLATSER3[b.dataset.p],p=narmastFri(x,z);spelare.vag=[];spelare.klar=null;spelare.x=p.x;spelare.z=p.z;spelare.ry=0;spelare.y=0;kam.yaw=.2;kam.mal.set(p.x,1.1,p.z);if(spelare.rid)Object.assign(spelare.rid,{x:p.x,z:p.z});for(const o of fig)if(o.foljer){avsluta(o);const q=narmastFri(p.x+Math.random()*3-1.5,p.z+Math.random()*2);o.x=q.x;o.z=q.z;o.vag=[];}});

/* ================= Lekar ================= */
const LEKAR={gom:['🙈','Kurragömma'],kull:['🏃','Kull'],skatt:['💎','Skattjakt'],stjarnor:['⭐','Fånga stjärnor'],stopp:['🛑','Dansstopp']};
function lekMeny(){prata({o:spelare,vem:'Lekar',bild:'🎲',rost:1.2,text:'Vad ska vi leka?',val:Object.entries(LEKAR).map(([k,[i,n]])=>[i+' '+n,()=>startaLek(k)])});}
$('lekknapp').onclick=()=>{plopp();lekMeny();};
function lekText(t,knappar=[]){const e=$('lekruta');e.hidden=false;e.innerHTML='';const s=document.createElement('span');s.textContent=t;e.append(s,...knappar.map(([n,f])=>knapp(n,f)),knapp('⏹️ Sluta',()=>{plopp();slutaLek();}));}
function slutaLek(vinst){if(!lek)return;const l=lek;lek=null;if(l.stada)l.stada();clearInterval(l.klocka);$('natt').hidden=true;$('lekruta').hidden=true;document.body.classList.remove('i-lek');for(const o of fig){o.stilla=0;o.styrd=null;if(!o.spelare)o.vantar=1+Math.random()*3;}if(vinst){toast(vinst);sag(vinst);glad();regnaFx(['🎉','⭐','🏆'],spelare,8);trick(spelare,'hopp');}spara();}
function startaLek(typ,med){stangPrat();if(lek)slutaLek();if(bygge)sattBygg(false);if(spelare.rid)avRid();avsluta(spelare);spelare.vag=[];for(const o of fig)if(!o.spelare){avsluta(o);o.trick=null;o.vag=[];o.klar=null;}document.body.classList.add('i-lek');lek={typ};LEKSTART[typ](med);}
const raknaNer=(n,fn)=>{const e=$('natt');e.hidden=false;let i=n;const s=()=>{if(!lek){e.hidden=true;return;}if(i<1){clearInterval(l.klocka);e.hidden=true;fn();return;}e.textContent=i;ton(440,0,.12);sag(['noll','ett','två','tre','fyra','fem'][i]||String(i));i--;};const l=lek;s();l.klocka=setInterval(s,900);};
const naraFig=n=>fig.filter(o=>!o.spelare&&o.kompis).sort((a,b)=>avst(a,spelare)-avst(b,spelare)).slice(0,n);
const LEKSTART={
  gom(){const l=naraFig(5),L=lek;L.kvar=l;L.hem=l.map(o=>({...o.hem}));lekText('Blunda och räkna!');
    raknaNer(5,()=>{const st=blanda(saker.filter(s=>{const m=matt(s);return m&&m[0]>.8&&avst(s,spelare)>5&&avst(s,spelare)<20&&!['kassa','bad'].includes(s.q.t);}));l.forEach((o,i)=>{const s=st[i%st.length],r=Math.max(...matt(s))/2+.45,a=Math.atan2(s.x-spelare.x,s.z-spelare.z)+(i>=st.length?1:0),p=narmastFri(s.x+Math.sin(a)*r,s.z+Math.cos(a)*r);o.x=p.x;o.z=p.z;o.stilla=1;o.ry=a+PI;trick(o,'gom');});L.steg=()=>{for(const o of L.kvar.slice()){if(!o.trick)trick(o,'gom');if(avst(o,spelare)<1.8)hittad(o);}};visa();});
    const visa=()=>lekText('🙈 Hitta kompisarna! '+L.kvar.length+' kvar',[['👂 Ropa',()=>{const o=slump(L.kvar);ton(700,0,.12);ton(900,.15,.15);fx('📣',topp(o),0,2.2,2.5,1.8);const v=vinkel(Math.atan2(o.x-spelare.x,o.z-spelare.z)-(kam.yaw+PI)),d=Math.round(avst(o,spelare));toast('Hallå! Någon ropar '+(Math.abs(v)<.7?'rakt fram':Math.abs(v)>2.4?'bakom dig':v>0?'till vänster':'till höger')+(d>9?', långt bort.':', ganska nära!'));}]]);
    const hittad=o=>{L.kvar=L.kvar.filter(q=>q!==o);o.trick=null;o.stilla=0;trick(o,'hopp');fx('🎉',topp(o));ton(784,0,.12);ton(1047,.1,.15);toast('Du hittade '+namn(o.t)+'!');if(L.kvar.length)visa();else slutaLek('Du hittade alla! Vad bra du letar!');};L.tryck=o=>{if(L.kvar.includes(o)&&avst(o,spelare)<5)hittad(o);};L.stada=()=>l.forEach((o,i)=>o.hem=L.hem[i]);},
  kull(med){const L=lek;L.kvar=(med||[]).concat(naraFig(4).filter(o=>!med||o!==med[0])).slice(0,3);const visa=()=>lekText('🏃 Du är! Ta '+L.kvar.map(o=>namn(o.t)).join(', '));L.kvar.forEach(o=>{if(avst(o,spelare)<3){const p=narmastFri(spelare.x+Math.random()*8-4,spelare.z+Math.random()*8-4,null);o.x=p.x;o.z=p.z;}});visa();
    L.steg=dt=>{for(const o of L.kvar.slice()){const d=avst(o,spelare);if(d<.95){L.kvar=L.kvar.filter(q=>q!==o);o.vag=[];trick(o,'snurr');fx('😄',topp(o));ton(784,0,.12);ton(1047,.1,.15);toast('Kull! Du tog '+namn(o.t)+'.');if(L.kvar.length)visa();else slutaLek('Du tog alla! Vad snabb du är!');return;}
      o.byt=(o.byt||0)-dt;if((!o.vag.length||d<2.6)&&o.byt<0&&d<6.5){o.byt=.7+Math.random()*.5;const a=Math.atan2(o.x-spelare.x,o.z-spelare.z)+(Math.random()*1.6-.8),p=narmastFri(kl(o.x+Math.sin(a)*3.5,-23,23),kl(o.z+Math.cos(a)*3.5,-1.5,18),null);gaTill(o,p.x,p.z,null,3.05);}}};},
  skatt(){const L=lek;let p;do p=narmastFri(KANT.x0+2+Math.random()*46,-1+Math.random()*18,null);while(avst(p,spelare)<9);L.p=p;let forra='';
    L.steg=()=>{const d=avst(p,spelare),t=d>14?'🥶 Iskallt':d>9?'❄️ Kallt':d>5.5?'🌤️ Ljummet':d>2.6?'☀️ Varmt!':d>1.1?'🔥 Hett!':'';if(!t){const g=new D3.Rit();g.box(0,0,0,.8,.4,.5,'#a9714b').cyl(0,.38,0,.25,.8,'#8a5a33',{rz:PI/2}).box(0,.3,.26,.16,.2,.03,'#ffcf3f');for(let i=0;i<8;i++)g.boll(Math.sin(i*2.4)*.55,.06,Math.cos(i*2.4)*.45,.07,i%2?'#ffcf3f':'#7fd3ff');const G=g.bygg();G.position.set(p.x,0,p.z+.6);scene.add(G);setTimeout(()=>{scene.remove(G);D3.slang(G);},7000);slutaLek('Du hittade skatten! Vad fin den är!');return;}if(t!==forra){if(forra)ton(d<9?700:300,0,.1);forra=t;lekText('💎 Leta efter skatten: '+t);}};},
  stjarnor(){const L=lek,N=12;L.st=[];const r=new D3.Rit();r.dekal('stjarna',[0,0,0],[0,0,1],.34,'#ffcf3f').dekal('stjarna',[0,0,.04],[0,0,1],.2,'#fff3a8');for(let i=0;i<N;i++){const p=narmastFri(spelare.x+Math.random()*24-12,kl(spelare.z+Math.random()*16-8,-2,18),null),g=r.bygg();g.position.set(p.x,.9+(i%3)*.35,p.z);scene.add(g);L.st.push({g,x:p.x,z:p.z});}L.t=0;L.v=-1;
    L.steg=dt=>{L.t+=dt;for(const s of L.st.slice()){s.g.rotation.y+=dt*2.5;if(avst(s,spelare)<.95){scene.remove(s.g);D3.slang(s.g);L.st=L.st.filter(q=>q!==s);ton(660+(N-L.st.length)*50,0,.14,'triangle');fx('✨',topp(spelare));}}if(!L.st.length){slutaLek('Alla stjärnor på '+Math.round(L.t)+' sekunder! Bra sprunget!');return;}if(L.v!==L.st.length){L.v=L.st.length;lekText('⭐ Fånga stjärnorna! '+L.v+' kvar');}};L.stada=()=>{for(const s of L.st){scene.remove(s.g);D3.slang(s.g);}};},
  stopp(){const L=lek,l=naraFig(6);L.p=0;L.mus=true;L.t=4;L.nt=0;l.forEach((o,i)=>{const a=i/l.length*PI*2,p=narmastFri(spelare.x+Math.sin(a)*2.4,spelare.z+Math.cos(a)*2.4);gaTill(o,p.x,p.z,null,3.5);});const N=[392,440,494,523,587,523,494,440];let k=0;
    const visa=()=>lekText((L.mus?'🎵 Musik! Tryck på Dansa':'🛑 STOPP! Rör dig inte!')+'  '+L.p+' av 12',[['💃 Dansa',()=>{if(L.mus){L.p++;trick(spelare,'dans');spelare.trick.tid=1.2;ton(784,0,.1);if(L.p>=12){slutaLek('Vilka dansare! Ni klarade dansstopp!');return;}}else{L.p=Math.max(0,L.p-2);ton(200,0,.25,'triangle');toast('Hoppsan! Musiken var stoppad.');}visa();}]]);visa();
    L.steg=dt=>{if((L.t-=dt)<0){L.mus=!L.mus;L.t=L.mus?2.5+Math.random()*3:1.8+Math.random()*1.4;if(!L.mus){ton(150,0,.3,'square',.06);for(const o of [spelare,...l])o.trick=null;}visa();}if(L.mus){if((L.nt-=dt)<0){L.nt=.24;ton(N[k++%8],0,.2,'triangle',.09);}for(const o of l)if(!o.trick&&!o.vag.length){trick(o,'dans');o.trick.tid=60;}}};}
};

/* ================= Bygga ================= */
const BFLIK=[['hem','🛋️ Hemma'],['affar','🛒 Affär'],['lek','🛝 Lekplats'],['djur','🐾 Djurgård'],['natur','🌳 Natur'],['folk','🧒 Kompisar & djur'],['rum','🎨 Hus & mark']];let bflik='hem',vald=null,angra=[],visaFarg=false,rumH='hus';
const ringM=new THREE.Mesh(new THREE.RingGeometry(.93,1.05,40).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:'#ff7a3d',depthTest:false,transparent:true,opacity:.9}));ringM.renderOrder=4;ringM.visible=false;scene.add(ringM);
function sattBygg(pa){
  if(pa){stangPrat();if(spelare.rid)avRid();avsluta(spelare);spelare.vag=[];bygge={x:spelare.x,z:spelare.z};const h=inne(spelare.x,spelare.z);bflik=h==='affar'?'affar':h?'hem':spelare.x<0?'lek':'djur';if(h)rumH=h;kam.bdist=12;kam.bpitch=.85;angra=[];}else{bygge=null;const p=narmastFri(spelare.x,spelare.z);spelare.x=p.x;spelare.z=p.z;}
  valj(null);document.body.classList.toggle('bygger',!!pa);$('bygg').hidden=!pa;if(pa)ritaBygg();else{spara();kollaOnskan();}
}
$('byggknapp').onclick=()=>{plopp();sattBygg(true);};$('byggklar').onclick=()=>{plopp();sattBygg(false);};$('vyv').onclick=()=>kam.yawM=(kam.yawM===undefined?kam.yaw:kam.yawM)-PI/4;$('vyh').onclick=()=>kam.yawM=(kam.yawM===undefined?kam.yaw:kam.yawM)+PI/4;
const minns=()=>{angra.push(JSON.stringify([D.saker,D.hus,D.mark]));if(angra.length>40)angra.shift();};
function angraSteg(){const a=angra.pop();if(!a)return;[D.saker,D.hus,D.mark]=JSON.parse(a);valj(null);byggSaker();byggMark();satt_ljus(nattU);for(const h in HUSEN)byggHus(h);spara();ritaBygg();plopp();}
function valj(o){vald=o;visaFarg=false;markera();ritaVerktyg();}
function markera(){ringM.visible=!!vald;if(!vald)return;const b=vald.sak?vald.g.userData.box:null,r=b?Math.max(.45,Math.hypot(Math.max(b.max.x,-b.min.x),Math.max(b.max.z,-b.min.z))*(vald.q.s||1)*.95):.6;ringM.scale.setScalar(Math.min(r,3.4));const p=vald.sak?vald.g.position:vald;ringM.position.set(p.x,vald.sak&&vald.vagg?.05:.05,p.z);}
function andraSak(fn){minns();fn(vald.q);ritaSak(vald);rakna();markera();spara();plopp();ritaVerktyg();}
function ritaVerktyg(){
  const e=$('verktyg');e.innerHTML='';const a=knapp('↩️ Ångra',angraSteg);a.disabled=!angra.length;e.append(a);if(!vald)return;
  if(vald.sak){
    if(visaFarg){const f=document.createElement('div');f.className='farger';f.style.cssText='background:#fff;border:3px solid var(--edge);border-radius:18px;max-width:420px;justify-content:center';for(const c of FARGER){const b=document.createElement('button');b.className='farg'+((vald.q.c||SAKER[vald.q.t].c)===c?' pa':'');b.style.background=c;b.setAttribute('aria-label','Färg');b.onclick=()=>{andraSak(q=>q.c=c);};f.append(b);}e.prepend(f);}
    e.append(knapp('🎨 Färg',()=>{visaFarg=!visaFarg;plopp();ritaVerktyg();}));const I=INFO[vald.q.t]||{};if(!I.hang)e.append(knapp('🔄 Vrid',()=>andraSak(q=>q.r=vinkel(q.r+PI/4))));
    const p=knapp('➕',()=>andraSak(q=>q.s=Math.min(2,+((q.s||1)+.15).toFixed(2)))),m=knapp('➖',()=>andraSak(q=>q.s=Math.max(.55,+((q.s||1)-.15).toFixed(2))));p.setAttribute('aria-label','Större');m.setAttribute('aria-label','Mindre');
    e.append(p,m,knapp('📋 En till',()=>{const q=vald.q;laggTill(q.t,{...q,x:q.x+1.2,z:q.z+.6});}),knapp('🗑️ Ta bort',()=>{minns();const o=vald;for(const f of Object.values(o.upp))avsluta(f);D.saker=D.saker.filter(q=>q!==o.q);saker=saker.filter(s=>s!==o);scene.remove(o.g);D3.slang(o.g);rakna();valj(null);spara();plopp();}));
  }else e.append(knapp(vald.kompis?'👗 Klä om':'✏️ Ändra',()=>visaKlader(vald.t)));
}
function laggTill(t,q0){
  if(D.saker.length>=MAXSAK){toast('Nu är det fullt! Ta bort något först.');return;}minns();const q=q0||{t,x:Math.round(bygge.x*4)/4,z:Math.round(bygge.z*4)/4,r:0};
  if(!q0){const I=INFO[t]||{};if(!I.hang&&!I.luft){let r=0,a=0;while(r<6&&saker.some(s=>!INFO[s.q.t]?.luft&&!s.vagg&&Math.hypot(s.x-q.x,s.z-q.z)<1.35)){a+=1.1;r+=.12;q.x=Math.round((bygge.x+Math.cos(a)*r*1.6)*4)/4;q.z=Math.round((bygge.z+Math.sin(a)*r*1.6)*4)/4;}}}
  D.saker.push(q);const o=nySak(q);rakna();valj(o);spara();plopp();fx('✨',topp({x:o.x,z:o.z,h:1.2}));kollaOnskan();return o;
}
function ritaBygg(){
  const fl=$('bflikar'),l=$('lada'),sx=fl.scrollLeft;fl.innerHTML='';l.innerHTML='';l.scrollLeft=0;fotoKo=[];for(const [k,n] of BFLIK){const b=knapp(n,()=>{bflik=k;plopp();ritaBygg();});b.classList.toggle('pa',k===bflik);fl.append(b);}fl.scrollLeft=sx;ritaVerktyg();
  const R=t=>{const s=document.createElement('span');s.className='r';s.textContent=t;l.append(s);},prov_=(kalla,id,n,pa,fn)=>{const b=document.createElement('button');b.className='ruta'+(pa?' pa':'');const d=document.createElement('div');d.className='prov';const q=DB_FIG[kalla][id];d.style.backgroundColor=q.b;if(q.m)d.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 80 80">${q.m}</svg>`)}")`;b.append(d,document.createTextNode(n));b.onclick=fn;l.append(b);},fargR=(nu,fn)=>{for(const c of FARGER){const b=document.createElement('button');b.className='farg'+(nu===c?' pa':'');b.style.background=c;b.style.alignSelf='center';b.setAttribute('aria-label','Färg');b.onclick=()=>fn(c);l.append(b);}};
  if(bflik==='folk'){l.append(emoRuta('🧒','Ny kompis',false,()=>{const id=skapaDocka();if(id){klFlik='har';visaKlader('k:'+id);}}),emoRuta('🐾','Nytt djur',false,()=>{const id=skapaDjur();if(id){djFlik='art';visaKlader('d:'+id);}}));for(const o of fig)l.append(ruta(()=>o.kompis?D3.docka(o.d):D3.djur({...o.d,stl:1}),namn(o.t),false,()=>{plopp();avsluta(o);const p=narmastFri(bygge.x,bygge.z);if(!o.spelare||true){o.vag=[];o.x=p.x;o.z=p.z;o.hem={x:p.x,z:p.z};}valj(o);spara();},o.kompis?{y:1.3,h:1.0}:{yaw:.6},null,120,120));return;}
  if(bflik==='rum'){const h=D.hus[rumH],om=fn=>{minns();fn();byggHus(rumH);spara();plopp();const x=l.scrollLeft;ritaBygg();l.scrollLeft=x;};
    for(const [k,e,n] of [['hus','🏡','Huset'],['affar','🛒','Affären']])l.append(emoRuta(e,n,rumH===k,()=>{rumH=k;plopp();bygge.x=HUSEN[k].x;bygge.z=HUSEN[k].z;ritaBygg();}));
    R('Tapet');for(const k in VAGG)if(!VAGG[k].ute)prov_('VAGG',k,VAGG[k].n,h.v===k,()=>om(()=>h.v=k));R('Golv');for(const k of ['tra','rutor','rosa','bla','sten'])prov_('GOLV',k,GOLV[k].n,h.g===k,()=>om(()=>h.g=k));R('Tak');fargR(h.tak,c=>om(()=>h.tak=c));R('Utsida');fargR(h.ut,c=>om(()=>h.ut=c));
    R('Mark');for(const k of ['gras','sno','sand'])prov_('GOLV',k,GOLV[k].n,D.mark===k,()=>{minns();D.mark=k;byggMark();satt_ljus(nattU);spara();plopp();const x=l.scrollLeft;ritaBygg();l.scrollLeft=x;});return;}
  for(const t in SAKER)if(SAKER[t].kat===bflik)l.append(ruta(()=>D3.sak(t,null,{}),mjuk(SAKER[t].n),false,()=>laggTill(t),null,'s:'+t,140,140));
}

/* ================= Pekskärm, mus och tangenter ================= */
const stral=new THREE.Raycaster(),ndc=new THREE.Vector2(),golvP=new THREE.Plane(new V3(0,1,0),0),pek=new Map();let grepp=null,nyp=0,nypV=0;
function rikta(x,y){ndc.set(x/innerWidth*2-1,1-y/innerHeight*2);stral.setFromCamera(ndc,camera);}
const markPunkt=()=>{const p=new V3();return stral.ray.intersectPlane(golvP,p)?p:null;};
function traffa(utanGolv){ // vad finns under fingret?
  if(bygge&&vald&&vald.sak&&stral.intersectObject(vald.g,true).length)return vald; // det man valt går alltid att ta tag i
  let b=null,B=1e9;const G=saker.filter(s=>{if(!s.g.visible)return false;const h=!s.vagg&&inne(s.x,s.z);return !h||byggnader[h].oppen;});
  const h=stral.intersectObjects(G.map(s=>s.g),true)[0];if(h){let n=h.object;while(n&&!n.userData.o)n=n.parent;if(n){b=n.userData.o;B=h.distance;if(SAKER[b.q.t].golv)B+=1.2;}}
  for(const o of fig){if(o.spelare&&!bygge)continue;const hh=inne(o.x,o.z);if(hh&&!byggnader[hh].oppen)continue;_v.set(o.g.position.x,o.g.position.y+o.h*.5,o.g.position.z);const d=_v.distanceTo(stral.ray.origin);if(stral.ray.distanceToPoint(_v)<Math.max(.42,o.h*.36)&&d-.5<B){B=d;b=o;}}
  return b;
}
canvas.addEventListener('pointerdown',e=>{
  canvas.setPointerCapture(e.pointerId);pek.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.focus({preventScroll:true});
  if(pek.size===2){const [a,b]=[...pek.values()];nyp=Math.hypot(a.x-b.x,a.y-b.y);nypV=Math.atan2(b.y-a.y,b.x-a.x);if(grepp&&grepp.o&&grepp.start)slappSak();grepp=null;return;}if(pek.size>2)return;
  grepp={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t:performance.now(),kn:e.button};
  if(bygge&&sidan==='byn'&&e.button===0){rikta(e.clientX,e.clientY);const o=traffa();if(o){grepp.o=o;const p=markPunkt();if(p){grepp.dx=o.x-p.x;grepp.dz=o.z-p.z;}}}
});
canvas.addEventListener('pointermove',e=>{
  const p=pek.get(e.pointerId);if(!p)return;p.x=e.clientX;p.y=e.clientY;
  if(pek.size===2&&sidan==='byn'){const [a,b]=[...pek.values()],n=Math.hypot(a.x-b.x,a.y-b.y),v=Math.atan2(b.y-a.y,b.x-a.x);if(nyp){const k=nyp/n;if(bygge)kam.bdist=kl(kam.bdist*k,5,30);else kam.dist=kl(kam.dist*k,3.2,20);kam.yaw+=vinkel(v-nypV);kam.yawM=undefined;}nyp=n;nypV=v;kam.rord=performance.now();return;}
  const g=grepp;if(!g||g.id!==e.pointerId)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.drog&&Math.hypot(e.clientX-g.x0,e.clientY-g.y0)<9)return;g.drog=true;g.x=e.clientX;g.y=e.clientY;
  if(prov){prov.yawM+=dx*.012;return;}if(sidan!=='byn')return;
  if(g.o){dra(g,e.clientX,e.clientY);return;}
  if(bygge&&g.kn!==2){const k=(kam.d||12)*.0019*(700/innerHeight+.4),c=Math.cos(kam.yaw),s=Math.sin(kam.yaw),X=-dx*k,Z=-dy*k*1.35;bygge.x=kl(bygge.x+X*c+Z*s,KANT.x0,KANT.x1);bygge.z=kl(bygge.z-X*s+Z*c,KANT.z0,KANT.z1);return;}
  kam.yaw-=dx*.0065;kam.yawM=undefined;if(bygge)kam.bpitch=kl(kam.bpitch+dy*.005,.35,1.45);else kam.pitch=kl(kam.pitch+dy*.0045,.08,1.2);kam.rord=performance.now();
});
function dra(g,x,y){
  const o=g.o;if(!g.start){g.start=true;if(o.sak){minns();for(const f of Object.values(o.upp))avsluta(f);}else{avsluta(o);o.vag=[];o.trick=null;}valj(o);}
  rikta(x,y);const I=o.sak&&INFO[o.q.t]||{};
  if(I.hang){let b=null,B=1e9;for(const w of VAGGAR){const n=_v.set(w.n[0],0,w.n[1]),den=stral.ray.direction.dot(n);if(den>-.02||!byggnader[w.h].vaggar[w.k].visible||(!w.ut&&!byggnader[w.h].oppen))continue;const t=((w.x-stral.ray.origin.x)*w.n[0]+(w.z-stral.ray.origin.z)*w.n[1])/den;if(t<0||t>B)continue;const q=stral.ray.at(t,new V3());if(q.y<-.3||q.y>3.4||Math.abs(w.langs==='x'?q.x-w.x:q.z-w.z)>w.l+.4)continue;B=t;b=q;}
    const p=b||markPunkt();if(p){o.q.x=p.x;o.q.z=p.z;placeraSak(o);markera();}return;}
  const p=markPunkt();if(!p)return;let X=kl(p.x+(g.dx||0),KANT.x0,KANT.x1),Z=kl(p.z+(g.dz||0),KANT.z0-3,KANT.z1);
  if(o.sak){o.q.x=Math.round(X*8)/8;o.q.z=Math.round(Z*8)/8;placeraSak(o);}else{o.x=X;o.z=Z;o.hem={x:X,z:Z};}markera();
}
function slappSak(){const o=grepp.o;if(o.sak)rakna();else{const p=narmastFri(o.x,o.z);o.x=p.x;o.z=p.z;o.hem={...p};trick(o,'hopp');}spara();ritaVerktyg();}
const slapp=e=>{const fanns=pek.delete(e.pointerId);if(pek.size<2)nyp=0;const g=grepp;if(!fanns||!g||g.id!==e.pointerId)return;if(g.o&&g.start){slappSak();grepp=null;return;}grepp=null;if(g.drog||e.type==='pointercancel'||performance.now()-g.t>700||sidan!=='byn')return;
  if(bygge){valj(g.o||null);if(g.o)plopp();return;}if(pratar){stangPrat();return;}
  rikta(e.clientX,e.clientY);const o=traffa();if(o&&lek){if(!o.sak&&lek.tryck)lek.tryck(o);const p=markPunkt();if(p)gaTill(spelare,p.x,p.z);return;}
  if(o){if(o.sak&&['moln','solen','regnbage','disco'].includes(o.q.t)||o.vagg&&!o.vagg[2]&&['klocka','tavla','fonster'].includes(o.q.t)){gorSak(o);return;}if(o.sak)anvand(o);else motas(o);return;}
  const p=markPunkt();if(p&&!spelare.akt?.eg){if(spelare.akt)avsluta(spelare);if(gaTill(spelare,p.x,p.z))tryckt(p);}};
canvas.addEventListener('pointerup',slapp);canvas.addEventListener('pointercancel',slapp);canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{e.preventDefault();const k=Math.exp(kl(e.deltaY,-120,120)*.0014);if(bygge)kam.bdist=kl(kam.bdist*k,5,30);else kam.dist=kl(kam.dist*k,3.2,20);},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());
const prick=new THREE.Mesh(new THREE.RingGeometry(.22,.32,28).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));prick.position.y=.06;scene.add(prick);function tryckt(p){prick.position.set(p.x,.06,p.z);prick.material.opacity=1;}
/* Styrspaken */
{const s=$('spak'),k=s.firstElementChild;let id=null;const flytta=e=>{const r=s.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-R)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}styr.x=x;styr.z=y;k.style.transform=`translate(${x*R*.62}px,${y*R*.62}px)`;};
  s.addEventListener('pointerdown',e=>{id=e.pointerId;s.setPointerCapture(id);if(spelare.akt&&!spelare.akt.eg)avsluta(spelare);flytta(e);});s.addEventListener('pointermove',e=>{if(e.pointerId===id)flytta(e);});const u=e=>{if(e.pointerId!==id)return;id=null;styr.x=styr.z=0;k.style.transform='';};s.addEventListener('pointerup',u);s.addEventListener('pointercancel',u);}
const tang={};const TK={ArrowUp:'u',KeyW:'u',ArrowDown:'n',KeyS:'n',ArrowLeft:'v',KeyA:'v',ArrowRight:'h',KeyD:'h'};
const tangStyr=()=>{styr.x=(tang.h?1:0)-(tang.v?1:0);styr.z=(tang.n?1:0)-(tang.u?1:0);};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||sidan!=='byn'||e.metaKey||e.ctrlKey)return;const k=TK[e.code];if(k){tang[k]=1;tangStyr();if(spelare.akt&&!spelare.akt.eg&&!pratar)avsluta(spelare);e.preventDefault();return;}if(e.key==='Escape'){if(pratar)stangPrat();else if(bygge)sattBygg(false);return;}if(e.target.tagName==='BUTTON'&&(e.code==='Space'||e.code==='Enter'))return;if(e.repeat)return;if(e.code==='Space'){hoppaNu();e.preventDefault();}if((e.code==='Enter'||e.code==='KeyE')&&!pratar&&!bygge)gorNu();});
addEventListener('keyup',e=>{const k=TK[e.code];if(k){tang[k]=0;tangStyr();}});addEventListener('blur',()=>{for(const k in tang)tang[k]=0;styr.x=styr.z=0;});

/* ================= Spelloopen ================= */
let forra=0,naraT=0,langsam=0,antalB=0,sparT=0;
function stegAlla(dt){
  if(sidan!=='klader'){
    for(const o of saker)sakAnim(o,dt);
    if(!bygge)for(const o of fig){if(o.hoppV){o.y=(o.y||0)+o.hoppV*dt;o.hoppV-=13*dt;if(o.y<=0){o.y=0;o.hoppV=0;}}if(spelare||!o.spelare)if(spelare)stegFig(o,dt);}else for(const o of fig)o.v=0;
    if(spelare&&spelare.rid){spelare.rid.y=spelare.y;}
    if(lek&&lek.steg&&!pratar)lek.steg(dt);for(const o of fig)pose(o,dt);
    if(spelare&&!bygge)for(const o of saker)if(o.klack&&!pratar&&!lek&&sidan==='byn'){o.klack.t-=dt;if(Math.random()<dt*1.5)fx('❤️',{x:o.x,z:o.z},Math.random()-.5,.6);if(o.klack.t<0){klacka(o);break;}}
    if(tranar){const t=tranar;t.p+=t.r*t.v*dt;if(t.p>=1||t.p<=0){t.p=kl(t.p,0,1);t.r*=-1;}t.e.style.left=(t.p*100).toFixed(1)+'%';}
    vader(dt);
  }
  partiklar(dt);if(prick.material.opacity>0){prick.material.opacity-=dt*1.6;prick.scale.setScalar(1.4-prick.material.opacity*.4);}
  const m=D.natt?1:0;if(nattU!==m){nattU=Math.abs(m-nattU)<.02?m:nattU+Math.sign(m-nattU)*dt*.7;nattU=kl(nattU,0,1);satt_ljus(nattU);}
  if(kam.yawM!==undefined){kam.yaw+=(kam.yawM-kam.yaw)*Math.min(1,dt*8);if(Math.abs(kam.yawM-kam.yaw)<.005)kam.yawM=undefined;}
  if((naraT-=dt)<0&&spelare){naraT=.15;kollaNara();lampor();}if((sparT+=dt)>20){sparT=0;if(sidan==='byn')spara();}
}
function rita(dt){
  if(prov){const P=prov,w=innerWidth,h=innerHeight,st=w<h,W=st?w:w*.42,H=st?h*.4:h;P.yaw+=(P.yawM-P.yaw)*Math.min(1,dt*12);P.t+=dt;P.g.rotation.y=P.yaw;P.hopp=Math.max(0,(P.hopp||0)-dt);P.g.position.y=Math.sin(P.hopp/.4*PI)*.14;const d=P.g.userData.del;if(d.armV){d.armV.rotation.z=.22+Math.sin(P.t*1.8)*.03;d.armH.rotation.z=-.22-Math.sin(P.t*1.8)*.03;}
    const b=P.t%3.6>3.46;d.ogon.visible=!b;d.blund.visible=b;P.c.aspect=W/H;P.c.updateProjectionMatrix();const D_=(P.h/2+.28)/Math.tan(.2618)/Math.min(1,W/H*1.15);P.c.position.set(0,P.y+D_*.14,D_);P.c.lookAt(0,P.y,0);
    renderer.setScissorTest(true);renderer.setViewport(0,h-H,W,H);renderer.setScissor(0,h-H,W,H);renderer.render(P.s,P.c);renderer.setScissorTest(false);renderer.setViewport(0,0,w,h);return;}
  kameraSteg(dt);oppnaHus();
  for(const o of fig){const h=inne(o.x,o.z);o.g.visible=!h||byggnader[h].oppen;}
  for(const o of saker)if(!o.vagg&&o.q.t!=='solen'){const h=inne(o.x,o.z);o.g.visible=!h||byggnader[h].oppen;}
  renderer.render(scene,camera);
}
function loop(nu){
  requestAnimationFrame(loop);if(document.hidden)return;const raa=(nu-forra)/1000,dt=Math.min(.05,Math.max(.001,raa));forra=nu;stegAlla(dt);rita(dt);fotografera(2);
  if(!HOG&&raa<.5&&!fotoKo.length&&sidan==='byn'){langsam+=raa;if(++antalB===90){const s=langsam/90;antalB=0;langsam=0;if(s>.03&&prK>1){prK=Math.max(1,prK-.5);storlek();}else if(s>.036&&sol.shadow.mapSize.x>1024){sol.shadow.mapSize.set(1024,1024);if(sol.shadow.map){sol.shadow.map.dispose();sol.shadow.map=null;}}else if(s>.045&&renderer.shadowMap.enabled){sol.castShadow=false;}}}
}
storlek();byggMark();for(const h in HUSEN)byggHus(h);byggSaker();byggFigurer();satt_ljus(nattU);visaValj();
addEventListener('pagehide',spara);document.addEventListener('visibilitychange',()=>{if(document.hidden){spara();tyst();}});
window.__db3={D,saker:()=>saker,fig:()=>fig,spelare:()=>spelare,gorSak,avsluta:()=>avsluta(spelare),starta,trick,startaLek,slutaLek,lek:()=>lek,fri,vag,narmastFri,kam,camera,visaKlader,laggTill,sattBygg,valj,INFO,spola:s=>{for(let i=0;i<s*30;i++)stegAlla(1/30);}};
requestAnimationFrame(loop);
