/* Dockbyn 3D: alla modeller. Dockor, djur och saker byggs av enkla former och slås ihop till få nät så att det går fort att rita.
   Namn, färger och val kommer från dockbyn-figurer.js (DB_FIG), så dockorna har samma format som i Dockbyn.
   Mått: 1 = 100 bildpunkter i Dockbyn. Framsidan är alltid +z.
   D3.docka(d), D3.djur(o), D3.sak(id,farg,o) ger en THREE.Group med userData.del = rörliga delar.
   D3.INFO[id] säger var man sitter och vad som är i vägen. Ny sak: lägg den i DB_FIG.SAKER och rita den i SAK här. */
(function(){
'use strict';
const T=THREE,{mork,ljus,FARGER,HUD,HARF,OGON,SAKER,DJUR}=DB_FIG,PI=Math.PI,VIT='#ffffff',TRA='#c08a57',GUL='#ffcf3f',METALL='#a8b3bd',SVART='#2a2430';
const REGN=['#e8453c','#ff8a3d','#ffcf3f','#7ac943','#3f7fe0','#8a5bd6'];
const mat={
  n:new T.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:0,side:T.DoubleSide}),
  g:new T.MeshStandardMaterial({vertexColors:true,roughness:.15,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide}),
  l:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
};
/* ---------- Former ---------- */
const cache=new Map(),form=(k,f)=>{let g=cache.get(k);if(!g){if(cache.size>900)cache.clear();cache.set(k,g=f());}return g;};
function rundbox(w,h,d,r){
  r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);
  const g=new T.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,n=g.attributes.normal,H=[w/2,h/2,d/2],v=[0,0,0],q=[0,0,0];
  for(let i=0;i<p.count;i++){
    const a=[p.getX(i),p.getY(i),p.getZ(i)];let L=0;
    for(let k=0;k<3;k++){const s=Math.sign(a[k]),y=Math.abs(a[k])>.4;v[k]=s*(H[k]-r);q[k]=y?s:0;L+=q[k]*q[k];}
    L=Math.sqrt(L)||1;p.setXYZ(i,v[0]+q[0]/L*r,v[1]+q[1]/L*r,v[2]+q[2]/L*r);n.setXYZ(i,q[0]/L,q[1]/L,q[2]/L);
  }
  return g;
}
function platt(typ){ // stjärna, hjärta och blomma som tunna plattor i xy
  const s=new T.Shape();
  if(typ==='stjarna')for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.45:1;s[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a));}
  else if(typ==='hjarta'){s.moveTo(0,-.95);s.bezierCurveTo(-1.5,.1,-.9,1.15,0,.5);s.bezierCurveTo(.9,1.15,1.5,.1,0,-.95);}
  else for(let i=0;i<=40;i++){const a=i/40*PI*2,r=.72+.28*Math.cos(a*5);s[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a));}
  return new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false,curveSegments:8});
}
const Vv=(x,y,z)=>new T.Vector3(x,y,z),UPP=Vv(0,1,0),FRAM=Vv(0,0,1),c0=new T.Color();
class Rit{
  constructor(b){this.l={n:[],g:[],l:[]};this.del={};this.bas=b||[0,0,0];}
  ny(namn,x=0,y=0,z=0,b){const r=new Rit(b);r.p=[x,y,z];return this.del[namn]=r;}
  lagg(geo,f,x,y,z,o={}){
    const q=o.q||new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),s=o.s||[1,1,1];
    this.l[o.l||'n'].push([geo,f,new T.Matrix4().compose(Vv(x+this.bas[0],y+this.bas[1],z+this.bas[2]),q,Vv(...s))]);return this;
  }
  /* låda och cylinder: y är undersidan. Resten: mitten. */
  box(x,y,z,w,h,d,f,o={}){const r=o.r===undefined?Math.min(.05,Math.min(w,h,d)*.3):o.r;return this.lagg(form(`b${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r}`,()=>rundbox(w,h,d,r)),f,x,y+h/2,z,o);}
  cyl(x,y,z,r,h,f,o={}){const r2=o.r2===undefined?r:o.r2,k=(r?r2/r:9).toFixed(3),n=o.n||18;return this.lagg(form(`c${k},${n}`,()=>new T.CylinderGeometry(r?r2/r:1,r?1:0,1,n)),f,x,y+h/2,z,{...o,s:[r||r2,h,(r||r2)*(o.platt||1)]});}
  boll(x,y,z,r,f,o={}){const R=Array.isArray(r)?r:[r,r,r],n=o.n||(Math.max(...R)<.07?8:Math.max(...R)<.2?12:20);return this.lagg(form('k'+n,()=>new T.SphereGeometry(1,n,Math.ceil(n*.7))),f,x,y,z,{...o,s:R});}
  halv(x,y,z,r,f,o={}){const R=Array.isArray(r)?r:[r,r,r];return this.lagg(form('h',()=>new T.SphereGeometry(1,20,8,0,PI*2,0,PI/2)),f,x,y,z,{...o,s:R});}
  ring(x,y,z,R,r,f,o={}){const b=o.b||PI*2;return this.lagg(form(`t${(r/R).toFixed(3)},${b.toFixed(3)}`,()=>new T.TorusGeometry(1,r/R,8,Math.max(8,Math.round(24*b/6.3)),b)),f,x,y,z,{...o,s:[R,R*(o.sy||1),R]});}
  lem(a,b,r,f,o={}){ // rundad pinne mellan två punkter
    const A=Vv(...a),B=Vv(...b),d=B.clone().sub(A),L=d.length()||.001,m=A.clone().add(B).multiplyScalar(.5),k=(L/r).toFixed(2);
    return this.lagg(form('l'+k,()=>{const p=[];for(let i=0;i<=4;i++){const a=-PI/2+i*PI/8;p.push(new T.Vector2(Math.max(.0001,Math.cos(a)),Math.sin(a)-L/r/2));}for(let i=0;i<=4;i++){const a=i*PI/8;p.push(new T.Vector2(Math.max(.0001,Math.cos(a)),Math.sin(a)+L/r/2));}return new T.LatheGeometry(p,12);}),f,m.x,m.y,m.z,{...o,q:new T.Quaternion().setFromUnitVectors(UPP,d.normalize()),s:[r,r,r]});
  }
  svarv(pr,f,o={}){return this.lagg(form('s'+JSON.stringify([pr,o.fran,o.vid]),()=>new T.LatheGeometry(pr.map(p=>new T.Vector2(p[0],p[1])),24,o.fran||0,o.vid||PI*2)),f,o.x||0,o.y||0,o.z||0,{...o,s:[1,1,o.zs||1]});}
  ror(pts,r,f,o={}){return this.lagg(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>Vv(...p))),o.n||24,r,8),f,0,0,0,o);}
  tak(x,y,z,w,h,d,f,o={}){return this.lagg(form(`p${w},${h},${d}`,()=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}).translate(0,0,-d/2);}),f,x,y,z,o);}
  dekal(typ,p,n,r,f){const q=new T.Quaternion().setFromUnitVectors(FRAM,Vv(...n).normalize());
    if(typ==='prick')return this.lagg(form('k8',()=>new T.SphereGeometry(1,8,6)),f,...p,{q,s:[r,r,r*.22]});
    this.lagg(form('d'+typ,()=>platt(typ)),f,...p,{q,s:[r,r,.12]});
    if(typ==='blomma')this.lagg(form('k8',()=>new T.SphereGeometry(1,8,6)),f===GUL?VIT:GUL,...p,{q,s:[r*.4,r*.4,.04]});return this;}
  bygg(){
    const G=new T.Group();G.userData.del={};
    for(const k in this.l){const L=this.l[k];if(!L.length)continue;
      let nv=0,ni=0;for(const [g] of L){nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;}
      const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let v=0,i=0;const a=Vv(),nm=new T.Matrix3();
      for(const [g,f,m] of L){const p=g.attributes.position,n=g.attributes.normal;c0.set(f).convertSRGBToLinear();nm.getNormalMatrix(m);
        for(let j=0;j<p.count;j++){a.fromBufferAttribute(p,j).applyMatrix4(m).toArray(P,(v+j)*3);a.fromBufferAttribute(n,j).applyMatrix3(nm).normalize().toArray(N,(v+j)*3);c0.toArray(C,(v+j)*3);}
        if(g.index)for(let j=0;j<g.index.count;j++)I[i++]=v+g.index.array[j];else for(let j=0;j<p.count;j++)I[i++]=v+j;
        v+=p.count;}
      const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(P,3));b.setAttribute('normal',new T.BufferAttribute(N,3));b.setAttribute('color',new T.BufferAttribute(C,3));b.setIndex(new T.BufferAttribute(I,1));
      const e=new T.Mesh(b,mat[k]);e.castShadow=k==='n';e.receiveShadow=k==='n';G.add(e);}
    for(const n in this.del){const s=this.del[n].bygg();s.position.set(...this.del[n].p);G.add(s);G.userData.del[n]=s;Object.assign(G.userData.del,Object.fromEntries(Object.entries(s.userData.del)));}
    return G;
  }
}
const slang=G=>G.traverse(o=>{if(o.isMesh)o.geometry.dispose();});

/* ---------- Dockan ---------- */
const BAL=[[.235,.9],[.262,.97],[.24,1.22],[.225,1.42],[.18,1.545],[.085,1.6],[.001,1.605]],ZB=.8;
const balR=(y,P=BAL)=>{for(let i=1;i<P.length;i++)if(y<=P[i][1]){const u=(y-P[i-1][1])/(P[i][1]-P[i-1][1]);return P[i-1][0]+(P[i][0]-P[i-1][0])*u;}return P[P.length-1][0];};
const paYta=(a,y,P,zs,ut=.004)=>{const r=balR(y,P)+ut;return [[r*Math.sin(a),y,r*Math.cos(a)*zs],[Math.sin(a),.12,Math.cos(a)/zs]];};
const HR=[.49,.46,.46],hz=(x,y)=>HR[2]*Math.sqrt(Math.max(0,1-(x/HR[0])**2-(y/HR[1])**2));
const huvudN=(x,y)=>[x/HR[0]**2,y/HR[1]**2,hz(x,y)/HR[2]**2];
const TACKER={keps:1,mossa:1,sjal:1,hjalm:1,pirat:1,troll:1};
function har(h,typ,c,b,hatt,dino){
  const tack=TACKER[hatt]||dino;
  if(hatt==='sjal'||dino)return;
  const mossa=(k=1)=>h.boll(0,.045,-.065,[.525*k,.5*k,.5*k],c);
  if(typ==='afro'){tack?mossa(1.02).boll(.44,-.1,-.12,.2,c).boll(-.44,-.1,-.12,.2,c):h.boll(0,.17,-.2,[.7,.66,.6],c);if(!tack)for(let i=0;i<9;i++){const a=-1.25+i*.31;h.boll(Math.sin(a)*.5,.3+Math.cos(a)*.18,.17,.15,c);}return;}
  mossa();
  const lugg=(l)=>l.forEach(([x,y,r,z])=>h.boll(x,y,hz(x*.9,y*.9)+(z||.0),r,c));
  if(typ==='lockar'){for(let i=0;i<7;i++){const a=-1.2+i*.4;h.boll(Math.sin(a)*.44,.2+Math.cos(a)*.16,.24,.13,c);}
    for(let i=0;i<12;i++){const a=.95+i*.4;h.boll(Math.sin(a)*.48,-.12+(i%3)*.05,Math.cos(a)*.46-.08,.17,c).boll(Math.sin(a+.2)*.44,.2,Math.cos(a+.2)*.42-.06,.17,c);}
    if(!tack)for(let i=0;i<6;i++)h.boll(Math.sin(i)*.24,.44,Math.cos(i)*.22-.05,.16,c);return;}
  if(typ==='rufs'){for(let i=0;i<7;i++){const a=-1.05+i*.35;h.cyl(Math.sin(a)*.38,.2+Math.cos(a)*.1,.2,.1,.24,c,{r2:0,n:8,rx:1.5,rz:-a*.6});}
    if(!tack)for(let i=0;i<14;i++){const a=i*2.4,r=.08+i*.024;h.cyl(Math.sin(a)*r,.4-r*.35,Math.cos(a)*r-.05,.12,.3,c,{r2:0,n:8,rx:Math.cos(a)*r*2.2,rz:-Math.sin(a)*r*2.2});}return;}
  if(typ==='lugg'){for(let i=0;i<9;i++){const x=-.36+i*.09;h.lem([x,.36,hz(x,.32)-.03],[x*1.06,.16,hz(x,.16)+.015],.065,c);}
    for(const s of [-1,1])h.boll(s*.45,-.14,-.02,[.12,.32,.26],c);h.boll(0,-.12,-.3,[.44,.36,.24],c);return;}
  // sidbena eller mittbena
  if(tack);
  else if(['tofsar','flator','knut'].includes(typ))for(const s of [-1,1])h.boll(s*.24,.29,.24,[.25,.15,.17],c,{rz:-s*.55});
  else h.boll(-.17,.29,.26,[.31,.14,.17],c,{rz:.35}).boll(.27,.26,.22,[.2,.14,.16],c,{rz:-.75});
  if(typ==='kort')return;
  if(typ==='langt'){h.boll(0,-.3,-.27,[.5,.66,.24],c);for(const s of [-1,1])h.boll(s*.43,-.3,-.06,[.12,.52,.2],c);}
  if(typ==='tofsar')for(const s of [-1,1])h.boll(s*.5,.1,-.08,.08,b).boll(s*.66,-.02,-.1,[.17,.24,.17],c,{rz:s*.35});
  if(typ==='flator')for(const s of [-1,1]){for(let i=0;i<5;i++)h.boll(s*(.49+i*.008),-.13-i*.14,.03,[.1,.095,.1],c);h.boll(s*.53,-.79,.03,.06,b).boll(s*.53,-.88,.03,[.05,.08,.05],c);}
  if(typ==='svans')h.boll(0,.24,-.52,.09,b).boll(0,.06,-.66,[.17,.27,.16],c,{rx:.35}).boll(0,-.24,-.7,[.13,.28,.12],c,{rx:-.05});
  if(typ==='knut'&&!tack)h.boll(0,.6,-.06,.2,c).ring(0,.47,-.05,.13,.035,b,{rx:PI/2});
}
function hatt(h,typ,c){
  const band=(y,R,r,f,sy=1)=>h.ring(0,y,-.03,R,r,f,{rx:PI/2,sy});
  if(typ==='keps')h.halv(0,.14,-.05,[.55,.44,.54],c).box(0,.13,.52,.62,.05,.42,mork(c,.86),{r:.024,rx:.12}).boll(0,.58,-.05,.045,mork(c,.86));
  if(typ==='mossa')h.halv(0,.14,-.05,[.56,.5,.55],c).ring(0,.17,-.05,.53,.085,ljus(c,.5),{rx:PI/2}).boll(0,.7,-.05,.14,VIT);
  if(typ==='krona'){h.svarv([[.3,.36],[.34,.56]],GUL,{z:-.03});h.ring(0,.38,-.03,.31,.035,GUL,{rx:PI/2});for(let i=0;i<7;i++){const a=i/7*PI*2;h.cyl(Math.sin(a)*.325,.54,Math.cos(a)*.325-.03,.1,.22,GUL,{r2:0,n:8}).boll(Math.sin(a)*.325,.78,Math.cos(a)*.325-.03,.04,c).boll(Math.sin(a)*.335,.46,Math.cos(a)*.335-.03,.035,i%2?c:VIT);}}
  if(typ==='krans'){band(.27,.45,.035,'#2f9e6e');for(let i=0;i<9;i++){const a=i/9*PI*2;h.dekal('blomma',[Math.sin(a)*.48,.28,Math.cos(a)*.48-.03],[Math.sin(a),.4,Math.cos(a)],.11,i%2?VIT:c);}}
  if(typ==='rosett')h.boll(.32,.42,.1,.06,mork(c,.88)).cyl(.2,.34,.1,.14,.2,c,{r2:.02,rz:-PI/2,platt:.5}).cyl(.45,.34,.1,.14,.2,c,{r2:.02,rz:PI/2,platt:.5});
  if(typ==='katt')for(const s of [-1,1])h.cyl(s*.3,.34,0,.15,.32,c,{r2:0,rz:-s*.35,platt:.5}).cyl(s*.3,.34,.05,.09,.22,'#ffb3cf',{r2:0,rz:-s*.35,platt:.4});
  if(typ==='sjal')h.boll(0,.04,-.075,[.545,.52,.5],c).ring(0,-.02,.17,.43,.07,c,{sy:.98}).boll(0,-.45,.05,[.33,.15,.33],c).svarv([[.4,0],[.34,.14],[.2,.2]],mork(c,.94),{y:-.68,zs:.8});
  if(typ==='troll')h.cyl(0,.3,-.04,.66,.05,c).cyl(0,.33,-.04,.42,.5,c,{r2:.2}).cyl(.06,.8,-.06,.21,.45,c,{r2:.02,rz:-.25}).ring(0,.38,-.04,.4,.035,GUL,{rx:PI/2}).dekal('stjarna',[0,.6,.29],[0,.4,1],.11,GUL).dekal('stjarna',[.22,.5,.24],[.6,.4,1],.06,GUL);
  if(typ==='hjalm'){h.halv(0,.12,-.05,[.57,.48,.58],c);for(const x of [-.24,0,.24])h.ror([[x,.2,.52],[x*.9,.5,.28],[x*.7,.61,-.05],[x*.9,.45,-.45]],.035,VIT,{n:12});for(const s of [-1,1])h.lem([s*.5,.12,0],[s*.24,-.4,.18],.02,SVART);}
  if(typ==='pirat')h.halv(0,.18,-.05,[.5,.36,.48],c).boll(0,.38,.16,[.64,.3,.1],c).boll(0,.38,-.3,[.6,.24,.1],c).boll(0,.42,.26,[.09,.08,.04],VIT).boll(-.03,.43,.3,.018,SVART).boll(.03,.43,.3,.018,SVART).lem([-.12,.3,.26],[.12,.26,.26],.02,VIT).lem([.12,.3,.26],[-.12,.26,.26],.02,VIT);
}
const LITEN=.62;
function docka(d){
  const F=DB_FIG.DELAR,f=d.f,hud=HUD[d.hud],hc=HARF[d.harf],hel=F.hel[d.hel],top=F.topp[d.topp],ned=F.nedre[d.nedre],jac=F.jacka[d.jacka]?d.jacka:'',skor=d.skor,ex=d.extra||[];
  const helf=hel&&hel.vit?'#f3f6f9':d.hel==='pyjamas'?ljus(f.hel,.3):f.hel, ben=hel?hel.ben:ned.ben,benf=hel?helf:f.nedre,arm=hel?hel.arm:top.arm,armf=hel?helf:f.topp;
  const R=new Rit(),K=R.ny('kropp');
  K.cyl(0,1.55,0,.085,.2,mork(hud,.94));
  const topf=hel?helf:f.topp;K.svarv(BAL,topf,{zs:ZB});
  if(!hel&&ned.ben)K.svarv([[.001,.8],[.19,.83],[.262,.92],[.262,1.02]],f.nedre,{zs:ZB}).svarv([[.268,1.0],[.27,1.05]],mork(f.nedre,.85),{zs:ZB});
  if(hel&&hel.ben)K.svarv([[.001,.8],[.19,.83],[.25,.92]],helf,{zs:ZB});
  const p=(a,y,typ,r,c,ut)=>K.dekal(typ,...paYta(a,y,BAL,ZB,ut),r,c);
  const kjol=(pr,c,zs=.92)=>{K.svarv([...pr,[.001,pr[pr.length-1][1]+.02]],c,{zs});return (a,y,typ,r,q)=>K.dekal(typ,...paYta(a,y,pr.slice().reverse(),zs),r,q);};
  if(!hel){const c=f.topp,t=d.topp;
    if(t==='hjarta')p(0,1.27,'hjarta',.12,c===VIT?'#e8453c':VIT);
    if(t==='randig')for(const y of [1.06,1.2,1.34,1.47])K.svarv([[balR(y)+.004,y],[balR(y+.05)+.004,y+.05]],VIT,{zs:ZB});
    if(t==='stjarna')p(0,1.27,'stjarna',.13,c===GUL?'#e8453c':GUL);
    if(t==='linne')K.svarv([[balR(1.5)+.005,1.5],[balR(1.55)+.01,1.555],[.09,1.612]],hud,{zs:ZB});
    if(t==='skjorta'){for(const s of [-1,1])K.box(s*.08,1.5,.12,.13,.04,.12,ljus(c),{rz:-s*.6,rx:.5});for(const y of [1.12,1.25,1.38])p(0,y,'prick',.025,mork(c,.5));}
    if(t==='luva'){K.ring(0,1.56,-.07,.17,.07,mork(c,.88),{rx:1.2});K.box(0,1.0,.19,.28,.15,.05,mork(c,.88));for(const s of [-1,1])K.lem([s*.06,1.5,.15],[s*.07,1.32,.2],.012,VIT);}
    if(t==='fotboll'){const v=c===VIT?'#27457f':VIT;for(const s of [-1,1])K.lem([s*.1,1.57,.1],[0,1.46,.175],.018,VIT);for(const s of [-1,1])K.box(-.07*s,1.17,.18*s,.035,.17,.02,v).ring(.045*s,1.255,.185*s,.055,.018,v,{sy:1.45});}
    const n=d.nedre,q=f.nedre;
    if(n==='jeans'){K.box(0,1.03,.165,.26,.26,.06,q);for(const s of [-1,1])K.lem([s*.11,1.27,.18],[s*.13,1.53,.1],.03,q).lem([s*.13,1.53,.08],[s*.1,1.05,-.2],.03,q).boll(s*.11,1.25,.205,.025,GUL);}
    if(n==='kjol'){kjol([[.265,1.03],[.3,.9],[.42,.54]],q);for(let i=0;i<10;i++){const a=i/10*PI*2;K.lem([Math.sin(a)*.3,.9,Math.cos(a)*.28],[Math.sin(a)*.415,.56,Math.cos(a)*.385],.013,mork(q,.86));}}
    if(n==='tyll'){kjol([[.265,1.03],[.42,.85],[.5,.68]],q);K.svarv([[.27,.98],[.5,.8],[.56,.6]],ljus(q,.35),{zs:.94});for(let i=0;i<16;i++){const a=i/16*PI*2;K.boll(Math.sin(a)*.54,.61,Math.cos(a)*.51,.075,ljus(q,.45));if(i%2)K.boll(Math.sin(a)*.46,.8,Math.cos(a)*.43,.025,VIT);}}
    if(n==='blomkjol'){const k=kjol([[.265,1.03],[.31,.9],[.47,.48]],q);for(let i=0;i<14;i++)k(i/14*PI*2,i%2?.6:.8,'blomma',.065,VIT);}
  }else{const c=f.hel,t=d.hel;
    if(t==='klanning'){kjol([[.262,1.08],[.33,.86],[.46,.48]],c);K.svarv([[.262,1.03],[.264,1.11]],ljus(c),{zs:.84});}
    if(t==='prick'){const k=kjol([[.262,1.08],[.33,.86],[.47,.46]],c);for(let i=0;i<8;i++){k(i/8*PI*2,.88,'prick',.038,VIT);k((i+.5)/8*PI*2,.7,'prick',.042,VIT);k(i/8*PI*2,.54,'prick',.045,VIT);}for(let i=0;i<6;i++)p(i/6*PI*2,1.2+(i%2)*.2,'prick',.033,VIT);}
    if(t==='prinsess'){kjol([[.262,1.1],[.42,.8],[.58,.42],[.64,.1]],c);K.svarv([[.27,1.08],[.43,.8],[.59,.42],[.65,.1]],ljus(c,.55),{zs:.925,fran:-.42,vid:.84});for(let i=0;i<18;i++){const a=i/18*PI*2;K.boll(Math.sin(a)*.63,.12,Math.cos(a)*.58,.07,ljus(c,.6));}K.svarv([[.262,1.04],[.264,1.11]],GUL,{zs:.86});p(0,1.42,'hjarta',.06,GUL);}
    if(t==='hjalte'){p(0,1.3,'stjarna',.15,GUL);K.svarv([[.266,.98],[.266,1.06]],GUL,{zs:.82});}
    if(t==='pyjamas')for(let i=0;i<9;i++)p(i*.7-.3,1.06+(i%3)*.17,'stjarna',.05,VIT);
    if(t==='dino')K.boll(0,1.2,.07,[.17,.25,.15],ljus(c,.6));
    if(t==='rymd'){K.box(0,1.15,.15,.3,.2,.1,c);K.boll(-.08,1.28,.205,.03,'#e8453c').boll(.0,1.28,.205,.03,GUL).boll(.08,1.28,.205,.03,'#7ac943').svarv([[.268,.97],[.268,1.04]],c,{zs:.82}).ring(0,1.6,0,.16,.045,c,{rx:PI/2}).box(0,1.05,-.27,.32,.42,.16,'#dbe3ea');}
  }
  if(jac&&jac!=='mantel'){const c=f.jacka,P=BAL.map(([r,y])=>[r+.03,y]);P[0]=[.29,.86];
    if(jac==='kofta')K.svarv(P,c,{zs:ZB+.03,fran:.42,vid:PI*2-.84});
    if(jac==='regn'){P[0]=[.38,.72];K.svarv(P,c,{zs:ZB+.05});K.lem([0,1.56,.15],[0,.76,.33],.012,mork(c));for(const y of [.9,1.1,1.3])K.boll(.045,y,.235+(1.3-y)*.18,.026,VIT);}
    if(jac==='vinter'){for(const [y,r] of [[.93,.23],[1.1,.225],[1.27,.215],[1.42,.195]])K.ring(0,y,0,r,.1,c,{rx:PI/2,sy:.85});K.ring(0,1.57,0,.15,.075,VIT,{rx:PI/2});}
  }
  const mant=jac==='mantel'?f.jacka:d.hel==='hjalte'?'#e8453c':'';
  if(mant){const m=K.ny('mantel',0,1.56,-.12);m.svarv([[.2,0],[.28,-.25],[.38,-.75],[.45,-1.2]],mant,{fran:PI*.62,vid:PI*.76,zs:.75,z:.1});K.ring(0,1.565,0,.15,.03,mant,{rx:PI/2}).boll(0,1.55,.15,.04,GUL);}
  if(ex.includes('halsband'))K.ring(0,1.53,.02,.16,.014,GUL,{rx:1.15}).dekal('hjarta',[0,1.43,.19],[0,.2,1],.045,f.extra);
  if(ex.includes('halsduk')){const c=f.extra;K.ring(0,1.6,0,.15,.075,c,{rx:PI/2}).box(.1,1.2,.2,.13,.38,.045,c,{rx:-.08}).box(.1,1.25,.226,.135,.035,.02,VIT).box(.1,1.32,.22,.135,.035,.02,VIT);}
  if(ex.includes('vaska'))K.lem([.14,1.56,.05],[-.24,1.02,.12],.018,mork(f.extra)).lem([.14,1.56,-.05],[-.24,1.02,-.12],.018,mork(f.extra)).box(-.32,.84,0,.13,.24,.3,f.extra).boll(-.39,.97,0,.03,GUL);
  if(ex.includes('ryggsack')){const c=f.extra;K.box(0,1.02,-.3,.42,.5,.22,c,{r:.09}).box(0,1.06,-.42,.3,.2,.08,mork(c,.85));for(const s of [-1,1])K.ring(s*.14,1.36,-.02,.2,.03,c,{ry:PI/2,sy:1.1});}
  /* armar */
  for(const [n,s] of [['armV',1],['armH',-1]]){const a=R.ny(n,s*.235,1.49,0);
    a.lem([0,0,0],[0,-.5,0],.062,hud).boll(0,-.56,.01,[.075,.085,.07],hud);
    const j=jac&&jac!=='mantel';
    if(arm==='kort'&&!j)a.lem([0,.01,0],[0,-.16,0],.088,armf).cyl(0,-.24,0,.092,.08,armf);
    if(arm==='lang'&&!j)a.lem([0,.01,0],[0,-.4,0],.082,armf).cyl(0,-.47,0,.082,.09,armf);
    if(arm==='puff'&&!j)a.boll(.0,-.03,0,.14,ljus(armf,.3)).ring(0,-.14,0,.08,.025,GUL,{rx:PI/2});
    if(j)a.lem([0,.01,0],[0,-.38,0],jac==='vinter'?.115:.098,f.jacka).cyl(0,-.45,0,.095,.08,jac==='vinter'?VIT:f.jacka);
    if(d.hel==='rymd')a.ring(0,-.45,0,.07,.03,f.hel,{rx:PI/2});
    a.ny(n==='armV'?'handV':'handH',0,-.6,.06);
    if(n==='armH'){
      if(ex.includes('stav'))a.lem([0,-.6,-.12],[0,-.5,.5],.025,'#a9714b').dekal('stjarna',[0,-.49,.54],[0,.6,1],.15,f.extra===VIT?GUL:f.extra);
      if(ex.includes('ballong'))a.boll(0,-.58,.09,.03,'#8a97a3');
      if(ex.includes('nalle')){const c='#a9714b';a.boll(0,-.78,.12,[.13,.15,.12],c).boll(0,-.58,.14,.12,c).boll(-.09,-.49,.14,.045,c).boll(.09,-.49,.14,.045,c).boll(0,-.6,.25,.045,'#e0b990').boll(-.04,-.55,.25,.015,SVART).boll(.04,-.55,.25,.015,SVART).lem([-.08,-.72,.16],[-.18,-.76,.24],.045,c).lem([.08,-.72,.16],[.18,-.76,.24],.045,c).lem([-.06,-.88,.16],[-.09,-.92,.28],.05,c).lem([.06,-.88,.16],[.09,-.92,.28],.05,c);}
    }
  }
  if(ex.includes('ballong')){const b=R.ny('ballong',-.5,1.1,.1);b.lem([0,-.15,0],[-.1,1.35,0],.008,'#8a97a3').boll(-.1,1.7,0,[.28,.34,.28],f.extra).cyl(-.1,1.32,0,.05,.07,f.extra,{r2:.01}).boll(-.2,1.82,.17,[.05,.08,.03],VIT);}
  /* ben */
  for(const [n,s] of [['benV',1],['benH',-1]]){const b=R.ny(n,s*.118,.9,0),c=f.skor;
    b.lem([0,0,0],[0,-.8,0],.073,hud);
    if(ben==='lang')b.lem([0,.0,0],[0,-.62,0],.108,benf).cyl(0,-.74,0,.108,.12,benf);
    if(ben==='kort')b.lem([0,.0,0],[0,-.16,0],.118,benf).cyl(0,-.27,0,.13,.12,benf);
    if(!skor||skor==='sandal'){b.boll(0,-.85,.045,[.085,.055,.14],hud);if(skor)b.box(0,-.9,.04,.17,.025,.3,mork(c)).ring(0,-.85,.08,.085,.02,c,{sy:.7});}
    if(skor==='gympa')b.boll(0,-.835,.045,[.115,.075,.175],c).box(0,-.9,.045,.2,.045,.32,VIT,{r:.02}).box(0,-.79,.12,.1,.015,.09,VIT,{rx:.5});
    if(skor==='stovlar')b.cyl(0,-.84,0,.115,.32,c).boll(0,-.835,.06,[.115,.075,.17],c).cyl(0,-.55,0,.122,.05,mork(c,.85));
    if(skor==='ballerina')b.boll(0,-.855,.04,[.095,.052,.15],c).ring(0,-.76,0,.078,.014,c,{rx:PI/2}).lem([-.07,-.84,.08],[.07,-.77,.05],.013,c).lem([.07,-.84,.08],[-.07,-.77,.05],.013,c);
    if(skor==='kanin'){b.boll(0,-.835,.045,[.12,.08,.175],c);for(const x of [-.045,.045])b.boll(x,-.73,.06,[.025,.09,.02],c,{rx:-.3}).boll(x*.9,-.81,.19,.015,SVART);b.boll(0,-.835,.22,.016,'#ff7eb6');}
  }
  /* huvud */
  const h=R.ny('huvud',0,1.68,0,[0,.46,0]),dino=d.hel==='dino';
  h.boll(0,0,0,HR,hud,{n:28});
  if(d.hatt!=='sjal'&&!dino)for(const s of [-1,1])h.boll(s*.49,-.08,0,[.06,.09,.07],hud).boll(s*.52,-.08,.02,[.03,.05,.04],mork(hud,.9));
  har(h,d.har,hc,f.hatt,d.hatt,dino);
  if(dino){h.boll(0,.045,-.075,[.55,.53,.5],f.hel).ring(0,0,.16,.44,.065,f.hel);for(let i=0;i<5;i++){const a=.35-i*.5;h.cyl(0,.05+Math.cos(a)*.52-.05,Math.sin(a)*.5-.08,.09,.2,GUL,{r2:0,n:8,rx:a,platt:.6});}for(const s of [-1,1])h.boll(s*.2,.5,.12,.085,f.hel).boll(s*.2,.53,.18,.035,SVART);const t=K.ny('stjart',0,.98,-.18);t.lem([0,0,0],[0,-.3,-.3],.13,f.hel).lem([0,-.3,-.3],[0,-.42,-.6],.08,f.hel).cyl(0,-.12,-.22,.07,.15,GUL,{r2:0,rx:-.8}).cyl(0,-.27,-.42,.06,.13,GUL,{r2:0,rx:-.8});}
  hatt(h,d.hatt,f.hatt);
  for(const s of [-1,1]){
    h.dekal('prick',[s*.28,-.19,hz(.28,-.19)-.004],huvudN(s*.28,-.19),.075,d.hud>3?'#b5524a':'#ff9d9d');
    h.ror([[s*.1,.125,hz(.1,.125)+.006],[s*.18,.155,hz(.18,.155)+.006],[s*.26,.12,hz(.26,.12)+.006]],.014,mork(hc,.75),{n:6});
  }
  h.boll(0,-.12,.455,[.034,.028,.03],mork(hud,.92));
  if(d.frak)for(const [x,y] of [[-.22,-.13],[-.15,-.165],[-.1,-.12],[.1,-.12],[.15,-.165],[.22,-.13]])h.dekal('prick',[x,y,hz(x,y)],huvudN(x,y),.014,mork(hud,.72));
  if(d.skagg){for(let i=0;i<7;i++){const a=-1.15+i*.383;h.boll(Math.sin(a)*.38,-.24-Math.cos(a)*.1,Math.cos(a)*.33+.02,.13,hc);}h.boll(-.08,-.19,.44,[.09,.035,.04],hc,{rz:.25}).boll(.08,-.19,.44,[.09,.035,.04],hc,{rz:-.25});}
  if(ex.includes('glas')||ex.includes('sol')){const sol=ex.includes('sol'),c=f.extra===VIT?'#8a97a3':f.extra;for(const s of [-1,1]){sol?h.boll(s*.18,-.05,.44,[.135,.115,.035],mork(c,.55),{ry:s*.3}).boll(s*.21,.0,.465,[.03,.015,.01],VIT):h.ring(s*.18,-.05,.45,.13,.017,c,{ry:s*.3});h.lem([s*.31,-.03,.4],[s*.48,-.03,.02],.013,c);}h.lem([-.055,-.03,.475],[.055,-.03,.475],.013,c);}
  const o=h.ny('ogon',0,.41,0);
  for(const s of [-1,1]){const x=s*.18,z=hz(.18,-.05);
    o.boll(x,0,z-.012,[.078,.096,.035],VIT,{ry:s*.35}).boll(x-s*.004,-.008,z+.012,[.058,.076,.022],OGON[d.ogon||0],{ry:s*.35}).boll(x-s*.006,-.012,z+.024,[.036,.052,.016],'#1c1418',{ry:s*.35}).boll(x+.02,.028,z+.036,.016,VIT);}
  const b=h.ny('blund',0,.41,0);for(const s of [-1,1])b.ring(s*.18,.02,hz(.18,-.05)+.005,.07,.014,'#3b2a2a',{b:PI,rz:PI,ry:s*.35});
  const my=d.skagg?-.255:-.235,mz=d.skagg?.46:hz(0,my)+.004;
  h.ny('mun',0,my+.46,mz).ring(0,.03,-.004,.085,.014,'#a03a3f',{b:PI*.8,rz:PI*1.1,rx:-.35});
  h.ny('munpp',0,my+.46,mz-.02).boll(0,0,0,[.085,.075,.03],'#8a2a33',{rx:-.4}).boll(0,-.035,.012,[.05,.03,.02],'#ff8d8d',{rx:-.4}).box(0,.03,.0,.1,.025,.03,VIT);
  const G=R.bygg();G.scale.setScalar(LITEN);const D=G.userData.del;D.blund.visible=D.munpp.visible=false;return G;
}

/* ---------- Djuren ---------- */
/* by: kroppens höjd, bl: halva längden, br: tjocklek, hy/hz/hr: huvudet, br2: benens tjocklek */
const DJ={
  hund:{by:.46,bl:.38,br:.2,hy:.82,hz:.4,hr:.25,lr:.07},katt:{by:.38,bl:.32,br:.16,hy:.68,hz:.34,hr:.22,lr:.05},kanin:{by:.27,bl:.24,br:.2,hy:.55,hz:.17,hr:.19,lr:.06},
  ponny:{by:.88,bl:.56,br:.29,hy:1.5,hz:.72,hr:.21,lr:.085},enhorning:{by:.88,bl:.56,br:.29,hy:1.5,hz:.72,hr:.21,lr:.085},anka:{by:.3,bl:.26,br:.2,hy:.62,hz:.18,hr:.165,lr:.028},
  igelkott:{by:.24,bl:.28,br:.22,hy:.22,hz:.25,hr:.14,lr:.045},gris:{by:.46,bl:.38,br:.27,hy:.58,hz:.42,hr:.24,lr:.08},far:{by:.5,bl:.36,br:.27,hy:.66,hz:.46,hr:.19,lr:.055},
  ko:{by:.72,bl:.54,br:.3,hy:1.06,hz:.66,hr:.23,lr:.09},rav:{by:.42,bl:.32,br:.16,hy:.71,hz:.36,hr:.21,lr:.055},skoldpadda:{by:.2,bl:.36,br:.34,hy:.33,hz:.5,hr:.13,lr:.07},
  papegoja:{by:.42,bl:.17,br:.17,hy:.72,hz:.05,hr:.17,lr:.025},drake:{by:.5,bl:.3,br:.25,hy:1.0,hz:.3,hr:.25,lr:.09}
};
function djur(o){
  const A=DB_FIG.DJUR[o.art],Z=DJ[o.art],art=o.art,f=o.farg||A.f,f2=o.farg2||A.f2,{by,bl,br,hy,hz:hZ,hr,lr}=Z,tva=art==='anka'||art==='papegoja',hast=art==='ponny'||art==='enhorning';
  const R=new Rit(),K=R.ny('kropp'),ry=art==='skoldpadda'?.24:br*(art==='papegoja'?1.5:1);
  const mage={hund:'#f7e3c8',katt:ljus(f,.5),rav:VIT,drake:'#f7e8b0',gris:null}[art];
  if(art==='far'){K.boll(0,by,0,[br*.95,br*.95,bl],f);for(let i=0;i<34;i++){const y=1-(i+.5)/17,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4;K.boll(Math.cos(a)*r*br,by+y*br,Math.sin(a)*r*bl,.13,i%5?f:ljus(f,.4),{n:10});}}
  else if(art==='skoldpadda'){K.halv(0,by-.03,0,[br,.33,bl],f).cyl(0,by-.08,0,br*1.04,.08,mork(f,.8),{platt:bl/br}).cyl(0,by-.12,0,br*.95,.06,'#f2e2a8',{platt:bl/br});for(const [x,z,r] of [[0,0,.12],[.17,.12,.075],[-.17,.12,.075],[.17,-.13,.075],[-.17,-.13,.075],[0,.23,.07],[0,-.24,.07]])K.dekal('prick',[x,by-.03+.33*Math.sqrt(1-(x/br)**2-(z/bl)**2),z],[x*3,1,z*2.4],r,mork(f,.75));}
  else if(art==='igelkott'){K.boll(0,by,.02,[br*.92,br*.9,bl],'#f2d6b3').boll(0,by+.05,-.04,[br*1.02,br*1.02,bl],f);for(let i=0;i<70;i++){const y=1-(i+.5)/50,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4;if(y<-.4||(Math.sin(a)*r>.62&&y<.62))continue;const n=[Math.cos(a)*r,y,Math.sin(a)*r];K.lem([n[0]*br,by+.05+n[1]*br,n[2]*bl-.04],[n[0]*(br+.09),by+.05+n[1]*(br+.09),n[2]*(bl+.09)-.08],.014,i%3?mork(f,.7):ljus(f,.3));}}
  else if(tva){K.boll(0,by,0,art==='anka'?[br,br*.92,bl]:[br,br*1.45,br],f);if(art==='papegoja')K.boll(0,by-.02,.07,[br*.75,br*1.1,br*.7],GUL);}
  else{K.boll(0,by,0,[br,br,bl],f);if(mage)K.boll(0,by-br*.12,bl*.06,[br*.8,br*.92,bl*.88],mage);}
  if(art==='ko'){for(const [u,v,s] of [[.5,.35,1],[-.35,.1,1.2],[.1,-.3,.8]])for(const x of [-1,1]){const n=[x*Math.sqrt(1-u*u*.8-v*v*.8),v,u*.9];K.boll(n[0]*br*.96,by+n[1]*br*.96,n[2]*bl,[.05,.13*s,.16*s],f2,{ry:-x*u*.5});}K.boll(0,by-br*.95,-bl*.45,[.12,.09,.12],'#ffb3c7');}
  /* hals */
  const hals=(r,c)=>K.lem([0,by+br*.35,bl*.62],[0,hy-hr*.5,hZ-hr*.25],r,c);
  if(hast){hals(.15,f);for(let i=0;i<7;i++){const u=i/6;K.boll(0,by+br*.8+u*(hy-by-.05),bl*.42+u*(hZ-bl*.72),[.07,.13,.1],f2);}}
  else if(art==='ko')hals(.17,f);else if(art==='drake')hals(.15,f);else if(art==='anka')hals(.09,f);else if(['hund','katt','rav'].includes(art))hals(.11,f);else if(art==='far')hals(.12,f);else if(art==='skoldpadda')hals(.08,f2);
  if(art==='hund')K.ring(0,.63,.32,.13,.03,'#e8453c',{rx:1.1}).boll(0,.55,.45,.035,GUL);
  /* mönster */
  const m=o.monster,mf=o.mfarg||VIT,yta=(a,u)=>{const s=Math.sqrt(1-u*u),n=[Math.sin(a)*s,Math.cos(a)*s,u];return [[n[0]*br*1.01,by+n[1]*ry*1.01,n[2]*bl*1.01],[n[0]/br,n[1]/ry,n[2]/bl]];};
  if(m==='rand'||m==='regn'){const l=m==='regn'?REGN:[mf,mf,mf,mf],N=l.length;l.forEach((c,i)=>{const u=-.72+i*1.35/(N-1),s=Math.sqrt(1-u*u);K.ring(0,by,u*bl,br*s*1.0,bl*(m==='regn'?.09:.06),c,{sy:ry/br});});}
  else if(m)for(const x of [-1,1])for(const [a,u] of [[1.25,.5],[1.5,-.05],[1.15,-.55],[.55,.2],[.6,-.35]])K.dekal({prick:'prick',flack:'prick',stjarna:'stjarna',hjarta:'hjarta',blomma:'blomma'}[m]||'prick',...yta(a*x,u),(m==='flack'?.36:m==='prick'?.2:.3)*br,mf);
  /* ben */
  const benL=by-br*.35,xs=br*.62,zs=bl*.62;
  const hov=(b,c,r=1.05)=>b.cyl(0,-benL,0,lr*r,lr*.9,c);
  (tva?[[1,0],[-1,0]]:[[1,1],[-1,1],[1,-1],[-1,-1]]).forEach(([x,z],i)=>{
    const b=R.ny('ben'+i,x*(tva?br*.45:xs),benL,z*zs),c=art==='far'?f2:art==='rav'?f2:art==='igelkott'||art==='skoldpadda'?(art==='skoldpadda'?f2:'#e6c29a'):tva?'#ff8a3d':f;
    b.lem([0,.02,0],[0,-benL+lr*(art==='kanin'?.7:1),0],lr,c);
    if(hast||art==='ko'||art==='gris'||art==='far')hov(b,art==='gris'?mork(f,.75):'#4a3a34');
    else if(art==='anka')b.box(0,-benL,.05,.12,.02,.15,'#ff8a3d');else if(art==='papegoja')b.box(0,-benL,.02,.07,.02,.1,'#8a97a3');
    else b.boll(0,-benL+lr*.62,lr*.45,[lr*1.15,lr*.62,lr*1.5],art==='hund'?'#f7e3c8':art==='kanin'?f:c);
  });
  /* svans */
  const s=R.ny('svans',0,by+ry*.35,-bl*.92);
  if(art==='hund')s.lem([0,0,0],[0,.16,-.15],.05,f).lem([0,.16,-.15],[0,.32,-.17],.045,f);
  if(art==='katt')s.ror([[0,-.03,.02],[0,.02,-.18],[0,.2,-.28],[0,.42,-.2]],.04,f).boll(0,.42,-.2,.045,f2);
  if(art==='kanin')s.boll(0,-.02,-.02,.09,VIT);
  if(hast)s.boll(0,-.08,-.08,[.09,.2,.09],f2,{rx:.5}).boll(0,-.33,-.17,[.1,.26,.09],f2,{rx:.15}).boll(0,-.55,-.17,[.07,.16,.06],f2);
  if(art==='anka')s.cyl(0,-.06,-.02,.1,.18,f,{r2:.01,rx:-.7,platt:.6});
  if(art==='gris')s.ror([[0,0,.02],[.03,.04,-.05],[-.03,.08,-.07],[.03,.1,-.12],[0,.05,-.15]],.017,f2);
  if(art==='far')s.boll(0,-.06,-.08,.09,f);
  if(art==='ko')s.lem([0,0,0],[0,-.42,-.1],.022,f).boll(0,-.46,-.1,[.05,.09,.05],f2);
  if(art==='rav')s.lem([0,0,0],[0,.04,-.12],.06,f).boll(0,.12,-.28,[.13,.13,.22],f,{rx:.45}).boll(0,.24,-.44,[.09,.09,.12],VIT,{rx:.45});
  if(art==='skoldpadda')s.cyl(0,-.18,-.03,.04,.12,f2,{r2:.01,rx:-1.7});
  if(art==='papegoja')s.box(0,-.55,-.04,.09,.42,.03,f2,{rx:.45}).box(.05,-.48,-.03,.06,.34,.03,GUL,{rx:.45,rz:.15}).box(-.05,-.48,-.03,.06,.34,.03,f,{rx:.45,rz:-.15});
  if(art==='drake')s.lem([0,-.08,.05],[0,-.25,-.25],.12,f).lem([0,-.25,-.25],[0,-.22,-.55],.075,f).cyl(0,-.25,-.6,.1,.18,f2,{r2:0,rx:-1.3,platt:.4});
  /* vingar */
  if(tva)for(const x of [-1,1])R.ny(x>0?'vingeV':'vingeH',x*br*.9,by+ry*.35,0).boll(x*.02,-.13,-.04,[.045,.17,art==='anka'?.17:.12],art==='anka'?mork(f,.9):f2,{rx:.4});
  if(art==='drake'){for(const x of [-1,1]){const v=R.ny(x>0?'vingeV':'vingeH',x*.13,by+.2,-.08);v.lem([0,0,0],[x*.4,.38,-.05],.03,mork(f));for(const [a,b] of [[.66,.2],[.6,-.02],[.4,-.12]])v.lem([x*.4,.38,-.05],[x*a,b,-.08],.018,mork(f));v.boll(x*.33,.14,-.07,[.3,.2,.016],f2,{rz:x*.55}).boll(x*.5,.17,-.075,[.14,.17,.014],f2);}
    for(let i=0;i<4;i++)K.cyl(0,by+br*Math.sqrt(1-(i*.3-.4)**2)-.03,-(i*.3-.4)*bl,.055,.13,f2,{r2:0,rx:-.25,n:8});}
  /* huvud */
  const nx=hy-hr*.55,nz=hZ-hr*.35,H=R.ny('huvud',0,nx,nz,[0,hy-nx,hZ-nz]),hc=art==='far'?f2:art==='skoldpadda'?f2:art==='igelkott'?'#f2d6b3':f;
  const oy=hr*.12,ox=hr*.42,yz=(x,y,R3)=>R3[2]*Math.sqrt(Math.max(0,1-(x/R3[0])**2-(y/R3[1])**2));let HRR=[hr,hr*.94,hr*.92],nos=hr*.9,ny=-hr*.2;
  if(hast){HRR=[hr*.86,hr*1.05,hr*1.0];H.boll(0,0,0,HRR,f).boll(0,-hr*.5,hr*.75,[hr*.62,hr*.55,hr*.85],f,{rx:.45}).boll(0,-hr*.78,hr*1.3,[hr*.55,hr*.48,hr*.4],ljus(f,.4));for(const x of [-1,1])H.boll(x*hr*.25,-hr*.7,hr*1.66,.018,'#4a3a34').cyl(x*hr*.5,hr*.8,-hr*.2,.055,.17,f,{r2:.005,rz:-x*.2});H.boll(0,hr*.85,hr*.35,[.08,.1,.12],f2).boll(0,hr*.5,hr*.75,[.06,.1,.06],f2);
    if(art==='enhorning'){H.cyl(0,hr*.85,hr*.55,.05,.38,GUL,{r2:.004,rx:.45});for(let i=0;i<4;i++)H.ring(0,hr*.85+.19+(i*.08-.13)*Math.cos(.45),hr*.55+(i*.08-.13)*Math.sin(.45),.043-i*.009,.008,'#fff3c4',{rx:PI/2+.45});}nos=0;}
  else H.boll(0,0,0,HRR,hc);
  const nosf=(c,y,z,r)=>H.boll(0,y,z,[r*1.25,r,r*.8],c);
  if(art==='hund'){H.boll(0,-hr*.32,hr*.72,[hr*.55,hr*.42,hr*.45],'#f7e3c8');nosf('#2a2024',-hr*.12,hr*1.12,.035);for(const x of [-1,1])H.boll(x*hr*.92,-.03,-.02,[.065,.19,.11],f2,{rz:x*.22});H.boll(0,-hr*.72,hr*.9,[.035,.05,.02],'#ff7e8a');}
  if(art==='katt'||art==='rav'){const r=art==='rav';H.boll(0,-hr*.3,hr*.72,[hr*.5,hr*.36,hr*(r?.62:.36)],r?VIT:ljus(f,.6));nosf(r?'#2a2024':'#ff8da3',-hr*(r?.2:.12),hr*(r?1.32:1.05),r?.03:.022);
    for(const x of [-1,1]){H.cyl(x*hr*.6,hr*.55,0,hr*.38,hr*(r?1:.8),r?f2:f,{r2:.005,rz:-x*.3,platt:.5}).cyl(x*hr*.59,hr*.55,.03,hr*.22,hr*.55,'#ffb3cf',{r2:.005,rz:-x*.3,platt:.4});if(!r)for(const y of [-.02,.02])H.lem([x*.1,-hr*.3,hr*.85],[x*.27,-hr*.3+y*1.6,hr*.8],.005,VIT);if(r)H.boll(x*hr*.55,-hr*.28,hr*.45,[hr*.42,hr*.35,hr*.4],VIT);}
    if(!r)for(const x of [-.07,0,.07])H.lem([x,hr*.62,hr*.68],[x*.8,hr*.88,hr*.36],.014,f2);}
  if(art==='kanin'){H.boll(0,-hr*.32,hr*.75,[hr*.42,hr*.3,hr*.3],VIT);nosf('#ff8da3',-hr*.15,hr*1.0,.022);for(const x of [-1,1])H.boll(x*.075,hr*1.55,-.03,[.055,.24,.035],f,{rz:-x*.14}).boll(x*.075,hr*1.55,.0,[.032,.18,.02],f2,{rz:-x*.14});H.box(0,-hr*.68,hr*.92,.05,.05,.015,VIT);}
  if(art==='gris'){H.cyl(0,-hr*.42,hr*.62,.105,.15,f2,{rx:PI/2,s:1});H.l.n[H.l.n.length-1][2].setPosition(0,hy-nx-hr*.16,hZ-nz+hr*.95);for(const x of [-1,1])H.boll(x*.04,-hr*.16,hr*1.27,[.018,.028,.012],mork(f2,.6)).cyl(x*hr*.62,hr*.5,.03,.09,.16,f2,{r2:.01,rz:-x*.6,rx:.5,platt:.5});nos=0;}
  if(art==='far'){H.boll(0,hr*.75,-.02,[hr*.8,hr*.5,hr*.75],f).boll(0,-hr*.35,hr*.55,[hr*.62,hr*.55,hr*.6],ljus(f2,.12));for(const x of [-1,1])H.boll(x*hr*1.1,.02,-.02,[.11,.05,.05],f2,{rz:-x*.35});nosf('#2a2024',-hr*.28,hr*1.13,.022);}
  if(art==='ko'){H.boll(0,-hr*.5,hr*.6,[hr*.78,hr*.55,hr*.6],'#ffc9d6');for(const x of [-1,1])H.boll(x*hr*.3,-hr*.42,hr*1.17,.026,'#a0566b').boll(x*hr*1.15,hr*.2,-.03,[.13,.065,.05],x>0?f2:f,{rz:-x*.25}).lem([x*hr*.5,hr*.75,0],[x*hr*.72,hr*1.3,.02],.035,'#efe2c0');H.boll(hr*.42,hr*.15,hr*.5,[.11,.13,.09],f2).boll(0,hr*.9,.03,[.09,.07,.08],f2);K.ring(0,by+.22,bl*.98,.175,.028,'#e8453c',{rx:.75}).cyl(0,by-.02,bl+.14,.065,.1,GUL,{r2:.035});nos=0;}
  if(art==='anka'){H.boll(0,-hr*.25,hr*1.15,[.085,.03,.13],f2).boll(0,-hr*.42,hr*1.08,[.07,.022,.1],mork(f2,.88)).cyl(0,hr*.75,-.02,.04,.1,f,{r2:.005,rx:-.4});}
  if(art==='papegoja'){H.boll(0,-hr*.18,hr*1.0,[.05,.075,.085],'#4a4048').cyl(0,-hr*1.0,hr*1.12,.012,.1,'#4a4048',{r2:.045}).cyl(0,hr*.7,-.04,.045,.15,GUL,{r2:.005,rx:-.3}).cyl(0,hr*.6,-.09,.045,.14,f2,{r2:.005,rx:-.8});for(const x of [-1,1])H.boll(x*hr*.55,oy,hr*.62,[.07,.075,.03],VIT,{ry:x*.7});}
  if(art==='skoldpadda'){nos=0;H.boll(.03,-.02,hr*.95,.008,'#33502a').boll(-.03,-.02,hr*.95,.008,'#33502a');}
  if(art==='igelkott'){H.cyl(0,-.12,.12,.085,.2,'#f2d6b3',{r2:.03,rx:PI/2});H.l.n.pop();H.boll(0,-.02,hr*.9,[.07,.06,.12],'#f2d6b3');nosf('#2a2024',0,hr*1.72,.026);for(const x of [-1,1])H.boll(x*hr*.8,hr*.75,0,[.045,.05,.025],mork('#f2d6b3',.85));}
  if(art==='drake'){H.boll(0,-hr*.3,hr*.65,[hr*.62,hr*.42,hr*.55],ljus(f,.3));for(const x of [-1,1])H.boll(x*.06,-hr*.12,hr*1.12,.02,mork(f,.6)).lem([x*hr*.45,hr*.8,-.05],[x*hr*.65,hr*1.25,-.12],.035,'#f7e8b0').boll(x*hr*1.0,hr*.15,-.05,[.1,.05,.025],f2,{rz:x*.5});}
  /* ögon */
  const O=H.ny('ogon',0,hy-nx+oy,hZ-nz),er=Math.max(.026,hr*(['anka','papegoja','igelkott','skoldpadda'].includes(art)?.19:.17)),ex=hast?hr*.74:ox,ezz=hast?hr*.42:yz(ox,oy,HRR);
  for(const x of [-1,1])O.boll(x*ex,0,ezz,[er,er*1.2,er*.6],'#2a2024',{ry:x*(hast?1.1:.45),n:12}).boll(x*ex+er*.28+(hast?x*er*.35:0),er*.45,ezz+er*.55,er*.34,VIT);
  const B=H.ny('blund',0,hy-nx+oy,hZ-nz);for(const x of [-1,1])B.ring(x*ex,er*.4,ezz+er*.35,er*1.1,er*.24,'#2a2024',{b:PI,rz:PI,ry:x*(hast?1.1:.45)});
  /* pynt */
  const pr=o.pryl||[],pf=o.pfarg||'#e8453c',hY=art==='kanin'?hr*.7:hr*.86;
  if(pr.includes('krona')){H.svarv([[hr*.55,0],[hr*.62,hr*.4]],GUL,{x:0,y:hY,z:0});for(let i=0;i<6;i++){const a=i/6*PI*2;H.cyl(Math.sin(a)*hr*.6,hY+hr*.35,Math.cos(a)*hr*.6,hr*.2,hr*.45,GUL,{r2:0,n:6}).boll(Math.sin(a)*hr*.6,hY+hr*.85,Math.cos(a)*hr*.6,hr*.1,pf);}}
  if(pr.includes('kalas'))H.cyl(0,hY,0,hr*.55,hr*1.4,pf,{r2:.01}).boll(0,hY+hr*1.42,0,hr*.2,VIT).ring(0,hY+hr*.4,0,hr*.42,hr*.05,VIT,{rx:PI/2}).ring(0,hY+hr*.85,0,hr*.25,hr*.05,VIT,{rx:PI/2});
  if(pr.includes('rosett'))for(const x of [-1,1])H.cyl(hr*.4+x*hr*.32,hr*.7,hr*.3,hr*.32,hr*.5,pf,{r2:.01,rz:x*PI/2,platt:.5}).boll(hr*.4,hr*.95,hr*.3,hr*.15,mork(pf,.85));
  if(pr.includes('blomma'))H.dekal('blomma',[hr*.55,hr*.75,hr*.35],[.6,.7,.7],hr*.38,pf);
  if(pr.includes('glas')){for(const x of [-1,1])H.ring(x*ex,oy,ezz+er*.9,hr*.32,hr*.045,pf===VIT?'#8a97a3':pf,{ry:x*(hast?1:.3)});if(!hast)H.lem([-ox*.3,oy,ezz+er*1.4],[ox*.3,oy,ezz+er*1.4],hr*.04,pf);}
  const dy=(hy-hr*.7+by+ry*.5)/2,dz=(hZ-hr*.2+bl*.6)/2;
  if(pr.includes('duk'))K.ring(0,dy,dz,hr*.62,hr*.24,pf,{rx:1.1}).box(hr*.35,dy-hr*1.1,dz+hr*.55,hr*.35,hr*.95,.04,pf);
  if(pr.includes('klocka'))K.ring(0,dy,dz,hr*.66,hr*.12,pf,{rx:1.1}).boll(0,dy-hr*.6,dz+hr*.62,hr*.28,GUL).boll(0,dy-hr*.8,dz+hr*.7,hr*.08,SVART);
  if(pr.includes('vingar')&&art!=='drake')for(const x of [-1,1])R.ny(x>0?'vingeV':'vingeH',x*br*.4,by+ry*.8,0).boll(x*br*.9,br*.7,-br*.3,[br*.95,br*.4,.025],pf,{rz:x*.6}).boll(x*br*.75,br*.2,-br*.3,[br*.7,br*.28,.025],ljus(pf,.4),{rz:x*.15});
  if(pr.includes('mantel'))K.halv(0,by+.01,-bl*.1,[br*1.1,ry*1.1,bl*1.02],pf).ring(0,dy,dz,hr*.62,hr*.1,pf,{rx:1.1});
  const G=R.bygg();G.scale.setScalar(o.stl||1);G.userData.del.blund.visible=false;
  G.userData.h=(hy+hr*(hast||art==='ko'?1.3:art==='kanin'?2.6:1.1))*(o.stl||1);G.userData.rygg=(by+ry)*(o.stl||1);G.userData.rad=Math.max(br+.1,bl*.8)*(o.stl||1);return G;
}

/* ---------- Saker ----------
   Rit-funktionen får (g,c,o): ritaren, färgen och sakens läge (o.pa = tänd, o.m = motiv) */
const mat4=(g,xs,zs,h,c,r=.045)=>{for(const x of [-xs,xs])for(const z of [-zs,zs])g.cyl(x,0,z,r,h,c,{n:10});};
const blommaPa=(g,x,z,h,c)=>{g.lem([x,0,z],[x*1.05,h,z],.018,'#3f9b4a').boll(x+.06,h*.45,z,[.07,.02,.035],'#3f9b4a',{rz:.4});for(let i=0;i<5;i++){const a=i*1.257;g.boll(x*1.05+Math.cos(a)*.07,h+Math.sin(a)*.07,z+.02,[.055,.055,.025],c);}g.boll(x*1.05,h,z+.045,.04,c===GUL?'#a9714b':GUL);};
const RUTSCH=[[-.55,1.62,0],[-.2,1.5,0],[.2,1.05,0],[.65,.6,0],[1.1,.36,0],[1.5,.3,0]];
const varor=(g,y,z,n,w,fn)=>{for(let i=0;i<n;i++)fn(-w/2+(i+.5)*w/n,y,z,i);};
const SAK={
  sang(g,c){g.box(0,.12,0,2.3,.22,1.1,TRA).box(-1.17,0,0,.12,1.1,1.16,TRA).box(1.17,0,0,.12,.75,1.16,TRA).box(0,.32,0,2.2,.2,1.02,VIT,{r:.08}).box(.3,.42,0,1.65,.15,1.1,c,{r:.07}).box(-.52,.46,0,.24,.14,1.12,ljus(c,.5),{r:.06}).box(-.85,.5,0,.42,.16,.75,'#eaf3ff',{r:.07}).dekal('hjarta',[.5,.572,0],[0,1,0],.18,ljus(c,.4));},
  soffa(g,c){g.box(0,.1,0,2.2,.32,.95,mork(c,.9),{r:.1}).box(0,.3,-.34,2.1,.85,.3,c,{r:.13});for(const x of [-.62,0,.62])g.box(x,.38,.1,.6,.2,.72,ljus(c,.2),{r:.08});for(const x of [-1.03,1.03])g.box(x,.1,.03,.26,.7,.95,c,{r:.12});g.box(-.7,.58,-.08,.34,.34,.14,GUL,{r:.06,rx:-.3});},
  fatolj(g,c){g.box(0,.1,0,1.1,.32,.95,mork(c,.9),{r:.1}).box(0,.3,-.34,1.05,.88,.3,c,{r:.14}).box(0,.38,.1,.66,.2,.72,ljus(c,.2),{r:.08});for(const x of [-.47,.47])g.box(x,.1,.03,.26,.68,.95,c,{r:.12});},
  bord(g,c){mat4(g,.68,.38,.68,mork(c,.85));g.box(0,.66,0,1.7,.1,1.05,c).cyl(-.3,.76,.1,.24,.03,VIT).cyl(-.3,.79,.1,.12,.12,'#f3c9a0',{r2:.15}).boll(-.3,.95,.1,[.15,.09,.15],'#ff7eb6').boll(-.3,1.05,.1,.04,'#e8453c').cyl(.35,.76,-.1,.09,.2,'#a9e0ff',{r2:.11}).cyl(.5,.76,.25,.14,.02,VIT).boll(.46,.8,.25,.06,'#b5713c').boll(.56,.8,.27,.06,'#b5713c');},
  stol(g,c){mat4(g,.24,.22,.48,mork(c,.85),.035);g.box(0,.46,0,.62,.1,.58,c).box(0,.55,-.25,.6,.62,.09,c,{r:.04}).box(0,.75,-.2,.36,.28,.04,ljus(c,.35));},
  lampa(g,c,o){g.cyl(0,0,0,.26,.06,METALL).cyl(0,.05,0,.03,1.4,METALL).cyl(0,1.35,0,.36,.42,o.pa?ljus(c,.5):c,{r2:.2,l:o.pa?'l':'n'});if(o.pa)g.boll(0,1.4,0,.12,'#fffbe0',{l:'l'});},
  hylla(g,c){g.box(0,0,-.16,1.24,1.98,.06,mork(c,.62)).box(-.6,0,0,.07,1.98,.38,c).box(.6,0,0,.07,1.98,.38,c);for(const y of [.02,.64,1.27,1.91])g.box(0,y,0,1.24,.07,.38,c);for(let r=0;r<3;r++)for(let i=0;i<8;i++){const h=.36+((i*7+r*3)%4)*.04;g.box(-.48+i*.135,.1+r*.625,.02,.11,h,.24,FARGER[(i*3+r*5)%11],{r:.015,rz:i===7?.14:0});}},
  tv(g,c,o){g.box(0,.05,0,1.6,.34,.5,TRA).box(0,.39,0,.3,.08,.2,c).box(0,.46,0,1.56,1.0,.1,c);if(o.pa){g.box(0,.53,.05,1.4,.86,.02,'#7fd3ff',{l:'l'});g.boll(-.35,1.1,.065,[.14,.14,.01],GUL,{l:'l'}).boll(.3,.62,.065,[.38,.2,.01],'#7ac943',{l:'l'}).boll(-.3,.6,.065,[.4,.14,.01],'#5fb040',{l:'l'}).dekal('hjarta',[.25,1.0,.065],[0,0,1],.14,'#ff7eb6');}else g.box(0,.53,.05,1.4,.86,.02,'#232833').box(-.3,1.05,.062,.5,.05,.005,'#4a5262',{rz:.7});},
  kyl(g,c){g.box(0,.03,0,.92,2.02,.75,c,{r:.08}).box(0,1.36,.36,.9,.02,.04,mork(c)).box(.34,1.5,.4,.05,.36,.05,METALL).box(.34,.75,.4,.05,.45,.05,METALL).dekal('hjarta',[-.2,1.7,.38],[0,0,1],.08,'#e8453c').dekal('stjarna',[-.05,1.05,.38],[0,0,1],.08,GUL).box(-.22,.9,.38,.22,.28,.01,'#dff1ff');},
  spis(g,c){g.box(0,0,0,1.04,.94,.75,c).box(0,.15,.37,.8,.48,.04,SVART).box(0,.22,.39,.62,.32,.02,'#ffb35c',{l:'l'}).box(0,.68,.4,.7,.05,.05,VIT).box(0,.94,-.33,1.04,.35,.08,c);for(let i=0;i<4;i++)g.boll(-.33+i*.22,.83,.38,.045,SVART).cyl(i%2?.25:-.25,.94,i<2?.14:-.14,.17,.02,SVART);g.cyl(-.25,.96,.14,.18,.2,'#e8453c').cyl(-.25,1.16,.14,.19,.03,ljus('#e8453c')).boll(-.25,1.21,.14,.035,SVART).lem([.3,.98,-.12],[.62,1.02,.0],.03,SVART).cyl(.25,.96,-.14,.18,.06,SVART,{r2:.2});},
  bad(g,c){g.svarv([[.001,.12],[.6,.12],[.8,.3],[.95,.68],[1.0,.72],[.9,.72],[.78,.36],[.55,.2],[.001,.2]],c,{zs:.52}).cyl(0,.5,0,.86,.06,'#8fd8f5',{platt:.52,l:'g'});for(const [x,z] of [[-.6,.28],[.6,.28],[-.6,-.28],[.6,-.28]])g.boll(x,.08,z,.08,GUL);g.lem([.85,.6,0],[.85,1.05,0],.035,METALL).lem([.85,1.05,0],[.62,1.05,0],.035,METALL).lem([.62,1.05,0],[.62,.95,0],.035,METALL);for(let i=0;i<18;i++)g.boll(Math.sin(i*2.4)*(.2+i*.03),.58,Math.cos(i*2.4)*(.1+i*.014),.09+i%3*.03,VIT);g.boll(.35,.72,.14,[.1,.08,.08],GUL).boll(.42,.82,.14,.06,GUL).boll(.49,.81,.14,.025,'#ff8a3d');},
  toa(g,c){g.cyl(0,0,.08,.16,.36,c,{r2:.2}).svarv([[.12,.3],[.3,.46],[.3,.5],[.2,.5],[.1,.36],[.001,.36]],c,{z:.12,zs:1.15}).cyl(0,.4,.12,.18,.02,'#bfe6f5').ring(0,.52,.12,.24,.05,'#e6eef4',{rx:PI/2,sy:1.15}).box(0,.4,-.3,.64,.62,.26,c,{r:.06}).cyl(0,1.02,-.3,.06,.03,METALL);},
  garderob(g,c){g.box(0,.06,0,1.36,2.05,.68,c,{r:.06});for(const s of [-1,1])g.box(s*.32,.16,.34,.6,1.84,.03,ljus(c,.3)).boll(s*.07,1.08,.38,.045,GUL).dekal('hjarta',[s*.32,1.6,.36],[0,0,1],.12,c);g.box(0,2.08,0,1.46,.1,.76,mork(c,.85));},
  lada(g,c){g.box(0,0,0,1.24,.52,.75,c).box(0,.44,0,1.3,.1,.8,mork(c,.85)).box(0,.5,0,1.1,.06,.62,mork(c,.6)).boll(-.34,.62,.05,.18,'#e8453c').box(.05,.52,-.1,.28,.28,.28,'#3f7fe0',{ry:.5,rz:.2}).boll(.4,.62,.08,.13,'#a9714b').boll(.4,.8,.08,.11,'#a9714b').boll(.32,.89,.08,.04,'#a9714b').boll(.48,.89,.08,.04,'#a9714b').dekal('stjarna',[0,.24,.376],[0,0,1],.15,VIT);},
  piano(g,c){g.box(0,.0,-.18,1.64,1.26,.42,c).box(0,.5,.14,1.64,.16,.4,c).box(0,.655,.15,1.5,.035,.28,VIT,{r:.01});for(let i=0;i<14;i++)if(![2,6,9,13].includes(i))g.box(-.68+i*.107,.68,.08,.055,.04,.16,SVART,{r:.01});for(const x of [-.74,.74])g.box(x,0,.26,.1,.52,.1,c);g.box(0,.85,.05,.5,.36,.03,VIT,{rx:-.2});for(const [x,y] of [[-.1,.98],[.02,1.04],[.13,1.0]])g.boll(x,y,.08,.025,SVART);g.box(0,0,.72,.7,.42,.3,mork(c,.85)).box(0,.42,.72,.7,.08,.32,'#e8453c');},
  matta(g,c){g.cyl(0,0,0,1.38,.025,c,{n:36,platt:.7}).cyl(0,.004,0,1.16,.026,VIT,{n:36,platt:.7}).cyl(0,.008,0,1.02,.027,ljus(c,.35),{n:36,platt:.7}).dekal('hjarta',[0,.036,0],[0,1,0],.4,c);},
  fonster(g,c,o){g.box(0,-.65,0,1.2,1.3,.34,c,{r:.03}).box(0,-.54,.12,.98,1.08,.12,o.pa?'#2c3b73':'#a9e0ff',{l:'l',r:.01}).box(0,-.54,-.12,.98,1.08,.12,o.pa?'#ffe08a':'#a9e0ff',{l:'l',r:.01});for(const z of [.185,-.185])g.box(0,-.54,z,.05,1.08,.03,c).box(0,-.03,z,.98,.05,.03,c);if(o.pa)g.boll(.25,.3,.18,[.12,.12,.01],'#fff3a8',{l:'l'}).dekal('stjarna',[-.25,.25,.18],[0,0,1],.05,VIT);else g.boll(-.25,.25,.18,[.15,.08,.01],VIT,{l:'l'});g.box(0,-.72,.2,1.34,.08,.22,c);for(const s of [-1,1])g.box(s*.68,-.6,.2,.26,1.35,.06,'#ff9fc0',{r:.03});g.lem([-.86,.78,.22],[.86,.78,.22],.03,TRA);},
  tavla(g,c,o){g.box(0,-.38,.06,.96,.76,.07,c).box(0,-.29,.095,.78,.58,.01,'#dff1ff');const m=o.m||0;if(!m){for(const [x,y,f] of [[-.18,.02,'#e8453c'],[.1,.08,GUL],[.2,-.12,'#8a5bd6']])g.dekal('blomma',[x,y,.105],[0,0,1],.11,f);}else if(m===1)g.boll(-.05,-.05,.1,[.18,.13,.02],'#ff8a3d').cyl(.17,-.15,.1,.1,.02,'#ff8a3d',{r2:.02}).boll(-.12,0,.12,.02,SVART).boll(.1,-.2,.1,[.3,.05,.01],'#7ac943');else g.box(0,-.24,.1,.3,.24,.02,'#ffe39a').tak(0,0,.105,.4,.2,.02,'#e8453c').boll(.26,.17,.1,[.07,.07,.01],GUL);},
  klocka(g,c){const t=new Date(),m=t.getMinutes()/60,h=(t.getHours()%12+m)/12;g.cyl(0,-.06,.08,.34,.12,c,{rx:PI/2}).cyl(0,-.06,.1,.27,.12,VIT,{rx:PI/2});for(let i=0;i<12;i++)g.boll(Math.sin(i*PI/6)*.22,Math.cos(i*PI/6)*.22,.165,i%3?.012:.022,SVART);g.lem([0,0,.17],[Math.sin(h*2*PI)*.13,Math.cos(h*2*PI)*.13,.17],.018,SVART).lem([0,0,.18],[Math.sin(m*2*PI)*.19,Math.cos(m*2*PI)*.19,.18],.012,'#e8453c').boll(0,0,.18,.025,SVART);},
  spegel(g,c){g.boll(0,0,.05,[.4,.6,.05],c).boll(0,0,.08,[.32,.51,.04],'#d6f1fb').lem([-.14,.08,.12],[.06,.28,.115],.015,VIT).lem([-.1,-.1,.12],[.14,.14,.115],.015,VIT).dekal('hjarta',[0,.58,.1],[0,0,1],.1,mork(c,.9));},
  byra(g,c){g.box(0,.06,0,1.2,.94,.55,c);for(let i=0;i<3;i++)g.box(0,.12+i*.29,.27,1.04,.25,.03,ljus(c,.3)).boll(-.24,.245+i*.29,.3,.04,GUL).boll(.24,.245+i*.29,.3,.04,GUL);g.boll(.35,1.12,0,[.14,.17,.12],'#ffd9e8').cyl(-.35,1.0,0,.09,.2,'#a9e0ff',{r2:.07});blommaPa(g,-.35,0,1.35,'#ff7eb6');},
  skriv(g,c,o){mat4(g,.74,.28,.66,c);g.box(.5,.05,0,.5,.62,.6,mork(c,.9)).box(0,.64,0,1.68,.12,.75,c).box(-.1,.76,.05,.66,.03,.42,'#5a6472').box(-.1,.78,-.18,.66,.44,.03,'#3b3f4a',{rx:-.15}).box(-.1,.82,-.165,.58,.35,.02,o.pa?'#a9e0ff':'#232833',{rx:-.15,l:o.pa?'l':'n'}).cyl(.6,.76,-.05,.12,.03,'#e8453c').lem([.6,.78,-.05],[.62,1.15,-.1],.02,'#e8453c').cyl(.56,1.08,-.02,.15,.18,o.pa?'#fff3a8':'#e8453c',{r2:.06,rz:.4,l:o.pa?'l':'n'}).cyl(-.65,.76,-.1,.07,.16,GUL).lem([-.65,.9,-.1],[-.6,1.1,-.08],.012,'#3f7fe0').lem([-.66,.9,-.1],[-.7,1.08,-.12],.012,'#e8453c');},
  akva(g,c){g.box(0,0,0,1.32,.5,.6,c).box(0,.5,0,1.36,.08,.62,'#f3dc9f',{r:.01}).box(0,.58,0,1.36,.8,.62,'#8fdcff',{l:'g',r:.02});for(const x of [-.67,.67])for(const z of [-.3,.3])g.box(x,.5,z,.03,.92,.03,SVART);for(const [x,h] of [[-.5,.5],[-.38,.35],[.5,.45]])g.lem([x,.56,-.1],[x+.05,.56+h,-.1],.03,'#3f9b4a');g.tak(.25,.58,-.05,.3,.2,.2,'#d98a6a');const f=g.ny('fiskar',0,.95,0);for(const [x,y,z,k] of [[.3,.1,.05,'#ff8a3d'],[-.25,-.08,.1,GUL],[.0,.22,-.1,'#e8453c']])f.boll(x,y,z,[.1,.065,.035],k).cyl(x-.13,y-.05,z,.07,.1,k,{r2:.01,rz:-PI/2,platt:.3}).boll(x+.05,y+.02,z+.03,.014,SVART);},
  eldstad(g,c,o){g.box(-.6,0,0,.34,1.05,.6,c).box(.6,0,0,.34,1.05,.6,c).box(0,.95,0,1.54,.4,.6,c).box(0,0,-.26,1.3,1,.1,mork(c,.45)).box(0,1.33,.02,1.7,.1,.7,TRA).box(0,0,.1,1.6,.05,.9,METALL);for(let i=0;i<5;i++)g.box(-.6+i*.3,1.05+(i%2)*.14,.29,.24,.1,.04,mork(c,.85));g.lem([-.24,.1,.05],[.24,.16,-.03],.06,'#8a5a33').lem([-.22,.16,-.05],[.24,.09,.08],.06,'#7c4a28');if(o.pa)eldLaga(g,0,.12,0,1);g.cyl(-.5,1.43,.05,.07,.15,VIT).cyl(.5,1.43,.05,.07,.22,'#a9e0ff',{r2:.05});},
  tvatt(g,c){g.box(0,0,0,1,1.24,.75,c,{r:.06}).box(-.24,1.04,.37,.36,.13,.03,'#c5dcea').boll(.15,1.1,.38,.05,'#ff7eb6').boll(.33,1.1,.38,.05,'#38b6c9').ring(0,.56,.38,.33,.05,METALL);const t=g.ny('trumma',0,.56,.36);t.cyl(0,-.03,0,.3,.05,'#7fb4d6',{rx:PI/2});for(const [x,y,k] of [[.1,.1,'#e8453c'],[-.12,.02,GUL],[.04,-.13,'#8a5bd6']])t.boll(x,y,.03,[.1,.08,.03],k);},
  handfat(g,c){g.cyl(0,0,0,.12,.6,c,{r2:.09}).svarv([[.1,.55],[.36,.68],[.44,.86],[.36,.86],[.26,.72],[.001,.7]],c,{zs:.8}).lem([0,.84,-.28],[0,1.08,-.28],.03,METALL).lem([0,1.08,-.28],[0,1.06,-.08],.03,METALL).cyl(.3,.86,-.2,.05,.14,'#ffb3cf').lem([.3,.9,-.2],[.35,1.14,-.2],.012,'#3f7fe0').boll(-.3,.89,-.2,[.08,.04,.05],'#ff9ed2');},
  korg(g,c){g.svarv([[.001,.03],[.6,.03],[.72,.32],[.64,.34],[.55,.14],[.001,.14]],TRA,{zs:.75}).cyl(0,.12,0,.56,.12,c,{r2:.6,platt:.75}).ring(0,.33,0,.68,.05,mork(TRA,.85),{rx:PI/2,sy:.75}).dekal('prick',[0,.18,.5],[0,0,1],.07,VIT);},
  trummor(g,c){g.cyl(0,.1,.1,.42,.4,c,{rx:PI/2}).cyl(0,.1,.32,.38,.02,VIT,{rx:PI/2}).dekal('stjarna',[0,.31,.335],[0,0,1],.2,GUL);for(const s of [-1,1])g.cyl(s*.27,.78,0,.2,.24,c).cyl(s*.27,1.01,0,.19,.02,VIT).cyl(s*.72,.0,.05,.02,1.15,METALL).cyl(s*.72,1.15,.05,.32,.02,GUL,{rz:s*.12});g.cyl(.62,.4,-.25,.24,.2,c).cyl(.62,.6,-.25,.23,.02,VIT).cyl(.62,0,-.25,.025,.4,METALL).cyl(0,0,-.7,.03,.4,METALL).cyl(0,.4,-.7,.22,.08,SVART);},
  gungstol(g,c){const s=g.ny('gunga',0,.0,0);for(const x of [-.32,.32])s.ror([[x,.2,-.6],[x,.05,-.3],[x,.03,.1],[x,.13,.5]],.04,mork(c,.85),{n:12}).lem([x,.06,-.2],[x,.55,-.22],.035,c).lem([x,.06,.25],[x,.75,.25],.035,c).lem([x,.75,.28],[x,.78,-.28],.035,c);s.box(0,.48,0,.68,.08,.62,c);for(let i=0;i<4;i++)s.lem([-.24+i*.16,.52,-.26],[-.24+i*.16,1.35,-.42],.028,c);s.box(0,1.28,-.42,.7,.13,.07,c).box(0,.54,.02,.56,.07,.5,'#e8453c',{r:.03});},
  disco(g,c,o){g.cyl(0,.32,0,.012,.8,SVART);const b=g.ny('kula',0,0,0);b.boll(0,0,0,.32,c);for(let i=0;i<60;i++){const y=1-(i+.5)/30,r=Math.sqrt(1-y*y),a=i*2.4;b.dekal('prick',[Math.cos(a)*r*.32,y*.32,Math.sin(a)*r*.32],[Math.cos(a)*r,y,Math.sin(a)*r],.035,o.pa?REGN[i%6]:VIT);}if(o.pa)REGN.forEach((f,i)=>{const a=i*PI/3;b.cyl(Math.cos(a)*.75,-2.5,Math.sin(a)*.75,.55,2.4,f,{r2:.04,rz:Math.cos(a)*.35,rx:-Math.sin(a)*.35,l:'g'});});},
  godis(g,c){hyllan(g,c,1.5,1.6);for(let r=0;r<3;r++)varor(g,.32+r*.45,.1,5,1.25,(x,y,z,i)=>{const f=REGN[(i+r*2)%6];if(r===0)g.cyl(x,y-.18,z,.1,.24,VIT,{l:'g'}).boll(x-.03,y-.1,z,.05,f).boll(x+.04,y-.08,z,.05,REGN[(i+3)%6]).boll(x,y,z,.05,f);else if(r===1)g.lem([x,y-.17,z],[x,y,z],.012,VIT).boll(x,y+.05,z,[.1,.1,.03],f).ring(x,y+.05,z+.03,.055,.012,VIT);else g.boll(x,y-.08,z,[.08,.06,.06],f).cyl(x-.13,y-.13,z,.05,.07,f,{r2:.01,rz:-PI/2}).cyl(x+.13,y-.13,z,.05,.07,f,{r2:.01,rz:PI/2});});},
  popcorn(g,c){g.box(0,.35,0,1,.42,.7,c).box(0,.77,0,.94,.72,.64,'#eef9ff',{l:'g'}).tak(0,1.55,0,1.2,.35,.85,c).box(0,1.48,0,1.1,.08,.78,VIT);for(let i=0;i<40;i++)g.boll(Math.sin(i*2.4)*.38*Math.sqrt(i/40),.83+(1-i/40)*.24,Math.cos(i*2.4)*.25*Math.sqrt(i/40),.07,i%3?'#fff6d8':'#ffe39a',{n:8});for(const s of [-1,1])g.ring(s*.54,.32,.1,.26,.045,GUL,{ry:PI/2}).lem([s*.54,.1,.1],[s*.54,.54,.1],.02,GUL).lem([s*.54,.32,-.12],[s*.54,.32,.32],.02,GUL);for(const x of [-.46,.46])for(const z of [-.3,.3])g.cyl(x,.77,z,.025,.75,GUL);g.lem([.5,.7,-.2],[.9,.85,-.2],.03,METALL);},
  blomstand(g,c){g.box(0,0,0,1.7,.55,.7,TRA).box(0,.52,0,1.76,.08,.76,c);['#e8453c',GUL,'#ff7eb6','#8a5bd6',VIT].forEach((f,i)=>{const x=-.64+i*.32;g.cyl(x,.6,.05,.1,.26,['#a9e0ff','#ffd9e8'][i%2],{r2:.13});for(const [a,b] of [[-.07,0],[.07,.02],[0,-.06]])blommaPaa(g,x+a,.8,.05+b,.36+Math.abs(a),f);});},
  kassa(g,c){g.box(0,0,0,1.92,.78,.8,c).box(0,.76,0,2.02,.1,.9,ljus(c,.4)).box(-.45,.86,.05,.8,.03,.5,'#3b3f4a').box(.5,.86,0,.55,.26,.45,'#5a6472').box(.5,1.1,-.1,.42,.26,.06,'#a9e0ff',{rx:-.2,l:'l'}).box(.5,1.08,-.13,.48,.32,.05,'#3b3f4a',{rx:-.2});for(let i=0;i<6;i++)g.box(.36+i%3*.13,1.02+(i>2?.0:.0),.12+(i>2?.1:0),.09,.13,.07,REGN[i]);g.boll(-.55,.97,.05,.09,'#e8453c').boll(-.35,.97,.1,.08,'#7ac943').dekal('stjarna',[0,.4,.402],[0,0,1],.18,VIT);},
  frukt(g,c){g.box(0,0,0,1.86,.5,.8,TRA);for(const x of [-.9,.9])g.box(x,0,-.3,.07,1.75,.07,TRA);markis(g,1.62,2.0,.95,c);[['#e8453c',.1],[GUL,.09],['#7ac943',.1],['#8a5bd6',.08]].forEach(([f,r],i)=>{const x=-.68+i*.455;g.box(x,.48,.05,.42,.16,.66,mork(TRA,.85));for(let k=0;k<12;k++)g.boll(x-.13+k%3*.13,.66+(k>8?.08:0),-.2+Math.floor(k/3)*.15,f===GUL?[.05,.05,.11]:r*.8,f);});},
  brod(g,c){hyllan(g,c,1.35,1.75);for(let r=0;r<3;r++)varor(g,.28+r*.5,.1,4,1.1,(x,y,z,i)=>{const b='#d9964a';if(r===0)g.boll(x,y-.03,z,[.13,.1,.17],b).box(x,y+.05,z,.14,.02,.03,'#f3d9a8',{ry:.4});else if(r===1)g.ring(x,y,z+.02,.09,.045,mork(b,.9));else g.lem([x,y-.08,z-.05],[x+.03,y+.28,z-.1],.055,b);});},
  mjolk(g,c){g.box(0,0,-.3,1.4,2,.08,VIT).box(-.68,0,0,.08,2,.68,c).box(.68,0,0,.08,2,.68,c).box(0,1.78,0,1.4,.24,.7,c).box(0,0,0,1.4,.2,.7,c).box(0,.2,.32,1.3,1.58,.02,'#d6f4ff',{l:'g'});for(let r=0;r<3;r++){g.box(0,.2+r*.52,0,1.3,.04,.6,METALL);varor(g,.24+r*.52,.05,5,1.2,(x,y,z,i)=>{const f=[['#3f7fe0','#7ac943'],[GUL,'#ffe39a'],['#e8453c','#ff8a3d']][r][i%2];r===1?g.box(x,y,z,.18,.13,.22,f):g.box(x,y,z,.15,.24,.15,VIT).box(x,y+.06,z+.075,.15,.1,.01,f).tak(x,y+.24,z,.15,.08,.15,f);});}g.boll(-.2,1.9,.36,.05,VIT).boll(0,1.9,.36,.05,VIT).boll(.2,1.9,.36,.05,VIT);},
  klad(g,c){for(const s of [-1,1])g.cyl(s*.82,0,0,.035,1.5,METALL).box(s*.82,0,0,.08,.06,.6,METALL);g.lem([-.82,1.5,0],[.82,1.5,0],.03,METALL);[c,'#38b6c9',GUL,'#8a5bd6','#7ac943'].forEach((f,i)=>{const x=-.6+i*.3;g.ring(x,1.52,0,.045,.01,SVART).cyl(x,.6+(i%2)*.15,0,.26,.75-(i%2)*.15,f,{r2:.1,platt:1,s:1});for(const z of [-1,1])g.lem([x,1.3,z*.08],[x,1.05,z*.26],.055,f);});},
  leksaker(g,c){hyllan(g,c,1.5,1.7);g.boll(-.5,.42,.1,.14,'#a9714b').boll(-.5,.62,.1,.11,'#a9714b').boll(-.58,.7,.1,.04,'#a9714b').boll(-.42,.7,.1,.04,'#a9714b').box(0,.36,.1,.36,.12,.2,'#e8453c').box(0,.46,.1,.2,.1,.18,'#a9e0ff');for(const x of [-.11,.11])g.cyl(x,.28,.2,.06,.04,SVART,{rx:PI/2});g.boll(.48,.44,.1,.15,'#3f7fe0').ring(.48,.44,.1,.15,.02,VIT);for(let i=0;i<3;i++)g.box(-.5+(i===2?.09:i*.18),i===2?.95:.79,.1,.16,.16,.16,REGN[i]);g.cyl(.05,.79,.1,.12,.26,'#8a5bd6',{r2:0}).cyl(.45,.8,.1,.1,.06,GUL).cyl(.45,.88,.1,.08,.06,'#e8453c').cyl(.45,.96,.1,.06,.06,'#3f7fe0');g.box(-.4,1.25,.05,.3,.22,.2,'#ffd9e8').box(.05,1.25,.05,.26,.28,.05,'#7ac943').boll(.45,1.38,.1,.12,'#ff8a3d');},
  glass(g,c){g.box(0,0,0,1.86,.72,.8,c).box(0,.7,0,1.9,.08,.86,VIT).box(0,.78,.12,1.7,.3,.5,'#d6f4ff',{l:'g'});['#ffd9e8','#a9714b','#fff3c4','#b4e0aa','#c9b3f3'].forEach((f,i)=>g.cyl(-.64+i*.32,.72,.12,.13,.1,METALL).boll(-.64+i*.32,.84,.12,[.13,.1,.13],f));g.cyl(.62,.98,-.2,.02,.35,GUL,{r2:.14}).boll(.62,1.42,-.2,.16,'#ff9ed2').boll(.62,1.62,-.2,.12,'#fff3c4').boll(.62,1.76,-.2,.045,'#e8453c').dekal('hjarta',[0,.36,.402],[0,0,1],.16,VIT);},
  vagn(g,c){const s=g.ny('vagn');s.box(0,.32,0,.95,.05,.6,c);for(let i=0;i<4;i++)for(const z of [-.3,.3])s.lem([-.45,.42+i*.11,z],[.5,.42+i*.11,z],.013,c);for(const x of [-.45,.5])for(let i=0;i<4;i++)s.lem([x,.42+i*.11,-.3],[x,.42+i*.11,.3],.013,c);for(const x of [-.45,-.13,.19,.5])for(const z of [-.3,.3])s.lem([x,.35,z],[x,.8,z],.015,c);s.lem([-.45,.8,-.3],[-.68,.95,-.3],.022,c).lem([-.45,.8,.3],[-.68,.95,.3],.022,c).lem([-.68,.95,-.3],[-.68,.95,.3],.035,'#e8453c');for(const x of [-.38,.4])for(const z of [-.26,.26])s.lem([x,.32,z],[x,.12,z],.02,c).cyl(x,.03,z,.09,.05,SVART,{rx:PI/2});},
  skylt(g,c){g.box(0,-.3,.1,2.2,.6,.12,c).box(0,-.24,.165,2.06,.48,.01,ljus(c,.85));g.cyl(-.7,-.16,.18,.14,.22,'#e8453c',{r2:.14}).cyl(-.25,-.14,.18,.15,.2,GUL).boll(.2,0,.18,[.13,.13,.03],'#7ac943').dekal('stjarna',[.68,0,.175],[0,0,1],.17,c).ring(-.7,.08,.18,.07,.015,'#e8453c',{b:PI});},
  rea(g,c){const P=[...Array(9)].map((_,i)=>{const u=i/8*2-1;return [u*1.3,-.18+u*u*.22,.08];});g.ror(P,.012,SVART);P.slice(0,8).forEach((p,i)=>g.cyl((p[0]+P[i+1][0])/2,(p[1]+P[i+1][1])/2-.28,.08,.0,.28,[c,'#e8453c','#38b6c9','#7ac943'][i%4],{r2:.14,n:4,platt:.12}));},
  gunga(g,c){for(const x of [-1.35,1.35])g.lem([x,2.4,0],[x,0,-.75],.06,c).lem([x,2.4,0],[x,0,.75],.06,c).lem([x,.9,-.47],[x,.9,.47],.04,c);g.lem([-1.45,2.4,0],[1.45,2.4,0],.075,c);[-.65,.65].forEach((x,i)=>{const s=g.ny('gunga'+i,x,2.35,0);for(const k of [-.26,.26])s.lem([k,0,0],[k,-1.78,0],.014,'#6b7280');s.box(0,-1.86,0,.64,.07,.3,TRA);});},
  rutsch(g,c){const r='#e8453c';for(const x of [-1.25,-.6])for(const z of [-.36,.36])g.cyl(x,0,z,.05,2.25,r);for(let i=0;i<6;i++)g.lem([-1.25,.25+i*.25,-.36],[-1.25,.25+i*.25,.36],.032,r);g.box(-.92,1.5,0,.75,.09,.8,'#3f7fe0').cyl(-.92,2.2,0,.72,.45,'#3f7fe0',{r2:.01,n:4,ry:PI/4});for(const z of [-.36,.36])g.lem([-1.2,1.95,z],[-.62,1.95,z],.03,r);
    const k=new T.CatmullRomCurve3(RUTSCH.map(p=>Vv(...p))),N=22;for(let i=0;i<N;i++){const a=k.getPoint(i/N),b=k.getPoint((i+1)/N),m=a.clone().add(b).multiplyScalar(.5),L=a.distanceTo(b)+.03,v=Math.atan2(b.y-a.y,b.x-a.x);g.box(m.x,m.y-.025,0,L,.05,.62,ljus(c,.35),{rz:v,r:.01});for(const z of [-.33,.33])g.box(m.x,m.y-.04,z,L,.2,.06,c,{rz:v,r:.02});}g.lem([1.05,.35,-.25],[1.05,0,-.25],.04,r).lem([1.05,.35,.25],[1.05,0,.25],.04,r);},
  sand(g,c){for(const [x,z,w,d] of [[0,-.85,2.4,.16],[0,.85,2.4,.16],[-1.12,0,.16,1.8],[1.12,0,.16,1.8]])g.box(x,0,z,w,.24,d,c);g.box(0,.02,0,2.2,.12,1.65,'#f3dc9f').boll(-.4,.1,-.3,[.5,.16,.35],'#efd48f').cyl(.6,.12,-.35,.28,.3,'#e6c87c',{r2:.2}).cyl(.6,.42,-.35,.15,.2,'#e6c87c',{r2:.1}).lem([.6,.6,-.35],[.6,.9,-.35],.01,TRA).box(.68,.78,-.35,.16,.1,.01,'#e8453c').cyl(.1,.14,.45,.12,.22,'#3f7fe0',{r2:.15}).ring(.1,.36,.45,.13,.012,VIT,{b:PI}).lem([-.7,.18,.4],[-.4,.16,.5],.025,'#e8453c').boll(-.33,.16,.53,[.1,.03,.07],'#e8453c');},
  studs(g,c){for(let i=0;i<8;i++){const a=i/8*PI*2;g.cyl(Math.sin(a)*1.02,0,Math.cos(a)*1.02,.035,.46,METALL);}g.ring(0,.48,0,1.04,.085,c,{rx:PI/2}).cyl(0,.46,0,.98,.04,'#2f3440',{n:32});g.dekal('stjarna',[0,.505,0],[0,1,0],.4,'#4a5262');},
  karusell(g,c){g.cyl(0,0,0,.35,.12,METALL);const s=g.ny('snurr');s.cyl(0,.1,0,1.18,.14,c,{n:32}).cyl(0,.24,0,1.08,.02,ljus(c,.45),{n:32}).cyl(0,.2,0,.07,2.2,GUL);for(let i=0;i<12;i++)s.lagg(form('ks',()=>new T.ConeGeometry(1.28,.55,4,1,true,0,PI/6)),i%2?VIT:'#e8453c',0,2.62,0,{ry:i*PI/6});s.boll(0,2.93,0,.1,GUL);for(let i=0;i<6;i++){const a=i*PI/3;s.cyl(Math.sin(a)*1.0,.24,Math.cos(a)*1.0,.025,2.15,GUL);}s.ring(0,.85,0,.95,.025,GUL,{rx:PI/2});},
  klatter(g,c){const f=[c,'#3f7fe0',GUL,'#e8453c','#ff7eb6'];for(let i=0;i<8;i++){const a=i/8*PI*2,p=[];for(let k=0;k<=5;k++){const v=k/5*1.35;p.push([Math.sin(a)*1.1*Math.cos(v),2*Math.sin(v),Math.cos(a)*1.1*Math.cos(v)]);}g.ror(p,.035,c,{n:10});}for(let k=0;k<5;k++){const v=.2+k*.28;g.ring(0,2*Math.sin(v),0,1.1*Math.cos(v),.034,f[k],{rx:PI/2});}},
  bank(g,c){for(const x of [-.75,.75])g.box(x,0,.0,.08,.48,.5,'#3b3f4a').box(x,.4,-.24,.08,.62,.08,'#3b3f4a',{rx:-.15});for(let i=0;i<3;i++)g.box(0,.46,-.17+i*.18,1.86,.07,.15,c).box(0,.6+i*.16,-.24-i*.025,1.86,.12,.05,c);},
  boll(g,c){const b=g.ny('boll',0,.25,0);for(let i=0;i<6;i++)b.lagg(form('bk',()=>new T.SphereGeometry(.25,6,14,0,PI/3)),i%2?VIT:c,0,0,0,{ry:i*PI/3});},
  mal(g,c){for(const s of [-1,1])g.lem([s*1.1,0,.2],[s*1.1,1.35,.2],.05,c).lem([s*1.1,0,.2],[s*1.1,0,-.55],.03,c).lem([s*1.1,1.35,.2],[s*1.1,0,-.55],.025,c);g.lem([-1.1,1.35,.2],[1.1,1.35,.2],.05,c);for(let i=0;i<=12;i++){const x=-1.1+i*.183;g.lem([x,1.33,.18],[x,0,-.55],.007,'#dfe6ec');}for(let i=1;i<8;i++){const u=i/8;g.lem([-1.1,1.33*(1-u),.18-.73*u],[1.1,1.33*(1-u),.18-.73*u],.007,'#dfe6ec');}},
  glassbil(g,c){g.box(-.3,.3,0,1.9,1.35,1.15,VIT,{r:.1}).box(-.3,.3,0,1.94,.42,1.2,c,{r:.08}).box(1.0,.3,0,.85,.65,1.14,c,{r:.1}).box(.86,.85,0,.55,.62,1.08,c,{r:.08}).box(1.02,.98,0,.3,.38,.95,'#a9e0ff').box(.86,.98,0,.35,.36,1.1,'#a9e0ff').box(-.35,.85,.56,1.25,.55,.06,'#4a3a44').box(-.35,.8,.68,1.35,.05,.25,TRA);for(let i=0;i<8;i++)g.box(-.9+i*.157,1.36,.72,.155,.05,.4,i%2?VIT:'#ff7eb6',{rx:.35,r:.01});for(const x of [-.85,.85])for(const z of [-.55,.55])g.cyl(x,.02,z,.25,.16,SVART,{rx:PI/2}).cyl(x,.19,z*1.1,.12,.12,METALL,{rx:PI/2});for(const x of [-.35])g.cyl(x,1.62,0,.04,.5,'#e0a35c',{r2:.24}).boll(x,2.25,0,.27,'#ff9ed2').boll(x,2.55,0,.19,'#fff3c4').boll(x,2.76,0,.07,'#e8453c');for(const z of [-.4,.4])g.boll(1.42,.62,z,.08,'#fff3a8',{l:'l'});},
  ladugard(g,c){g.box(0,0,0,3.2,1.9,2.4,c,{r:.03});const s=new T.Shape();s.moveTo(-1.6,0);s.lineTo(1.6,0);s.lineTo(1.05,.8);s.lineTo(0,1.25);s.lineTo(-1.05,.8);const e=new T.ExtrudeGeometry(s,{depth:2.36,bevelEnabled:false}).translate(0,0,-1.18);g.lagg(e,c,0,1.88,0);for(const q of [-1,1])g.box(q*1.4,2.18,0,1.1,.1,2.75,'#5a4a44',{rz:-q*.97}).box(q*.55,2.93,0,1.22,.1,2.75,'#5a4a44',{rz:-q*.41});g.box(0,.02,1.2,1.5,1.5,.05,mork(c,.6)).box(-.38,.02,1.24,.7,1.46,.04,ljus(c,.12)).box(.38,.02,1.24,.7,1.46,.04,ljus(c,.12));for(const x of [-.38,.38])g.lem([x-.3,.1,1.28],[x+.3,1.4,1.28],.035,VIT).lem([x+.3,.1,1.28],[x-.3,1.4,1.28],.035,VIT);for(const x of [-.77,0,.77])g.box(x,.0,1.27,.07,1.55,.04,VIT);g.box(0,1.5,1.27,1.6,.08,.04,VIT).cyl(0,2.1,1.18,.28,.05,VIT,{rx:PI/2}).cyl(0,2.1,1.2,.22,.05,'#5a3a30',{rx:PI/2}).dekal('hjarta',[0,2.12,1.26],[0,0,1],.12,GUL);for(const x of [-1.2,1.2])g.box(x,.85,1.2,.42,.45,.04,VIT).box(x,.9,1.22,.32,.35,.03,'#a9e0ff');},
  foderho(g,c){for(const x of [-.85,.85])g.box(x,0,0,.12,.34,.5,mork(c,.8));g.box(0,.24,.25,2.1,.34,.08,c).box(0,.24,-.25,2.1,.34,.08,c).box(-1.02,.24,0,.08,.34,.55,c).box(1.02,.24,0,.08,.34,.55,c).box(0,.26,0,2.0,.18,.48,'#f2cf6b');for(let i=0;i<30;i++)g.lem([Math.sin(i*2.4)*.9,.42,Math.cos(i*1.7)*.18],[Math.sin(i*2.4)*.9+Math.cos(i)*.14,.55,Math.cos(i*1.7)*.18+Math.sin(i)*.1],.014,i%2?'#f2cf6b':'#d9b24a');g.lem([.4,.5,0],[.6,.55,.08],.05,'#ff8a3d').boll(-.4,.54,.05,.09,'#e8453c');},
  vattenho(g,c){g.svarv([[.001,.05],[.8,.05],[.95,.5],[.88,.5],[.75,.14],[.001,.14]],c,{zs:.5}).cyl(0,.38,0,.86,.05,'#7fd0f5',{platt:.5}).ring(0,.5,0,.92,.035,mork(c,.85),{rx:PI/2,sy:.5}).lem([.95,0,-.3],[.95,1,-.3],.045,'#e8453c').lem([.95,.9,-.3],[.7,.9,-.15],.04,'#e8453c').lem([.95,1.0,-.3],[1.15,1.15,-.4],.025,SVART);},
  gronsaker(g,c){g.box(0,0,0,2.6,.1,1.3,'#7c5236',{r:.04});for(let r=0;r<3;r++){g.boll(0,.08,-.42+r*.42,[1.25,.09,.14],'#6a442c');for(let i=0;i<6;i++){const x=-1.05+i*.42,z=-.42+r*.42;if(r===0)g.cyl(x,.08,z,.05,.1,c,{r2:.07}).lem([x,.18,z],[x-.07,.4,z],.02,'#3f9b4a').lem([x,.18,z],[x+.07,.4,z],.02,'#4fb35a').lem([x,.18,z],[x,.44,z],.02,'#3f9b4a');else if(r===1)g.boll(x,.2,z,.15,'#8fd06f').boll(x-.09,.19,z+.05,[.12,.12,.06],'#6cbf5a').boll(x+.09,.19,z+.03,[.12,.12,.06],'#6cbf5a');else g.boll(x,.18,z,[.13,.1,.12],i%2?'#e8453c':'#ff9d3d').lem([x,.26,z],[x+.03,.33,z],.018,'#3f7a3a');}}},
  hobal(g,c){g.box(0,0,0,1.45,.68,.85,c,{r:.06});for(const x of [-.4,.4])g.box(x,-.0,0,.05,.7,.87,'#c0453c',{r:.01});for(let i=0;i<40;i++)g.lem([Math.sin(i*2.4)*.7,.1+(i*.37%.55),.42],[Math.sin(i*2.4)*.7+.09,.14+(i*.37%.55),.45],.01,i%2?mork(c,.85):ljus(c));g.cyl(.3,.62,-.05,.32,.6,ljus(c,.12),{rz:PI/2});},
  bo(g,c){for(let i=0;i<26;i++){const a=i*2.4,r=.72;g.ring(Math.sin(a)*.03,.12+i%4*.06,0,r-i%4*.03+.12,.055,i%2?'#c9a25c':'#b58a48',{rx:PI/2+Math.sin(a)*.1,ry:0,sy:.75});}g.cyl(0,.04,0,.75,.12,'#d9b878',{platt:.75}).cyl(0,.13,0,.62,.1,c,{r2:.68,platt:.75}).dekal('hjarta',[0,.235,0],[0,1,0],.25,ljus(c,.5));},
  hinder(g,c){for(const x of [-.75,.75])g.box(x,0,0,.12,1,.12,VIT).box(x,0,0,.16,.08,.7,VIT).boll(x,1.05,0,.08,c);for(let i=0;i<6;i++)g.cyl(-.58+i*.232,.44,0,.045,.232,i%2?VIT:c,{rz:PI/2}).cyl(-.58+i*.232,.1,0,.045,.232,i%2?c:VIT,{rz:PI/2});},
  tunnel(g,c){for(let i=0;i<10;i++)g.ring(-1.1+i*.244,.52,0,.62,.13,i%2?c:ljus(c,.55),{ry:PI/2,b:PI});for(let i=0;i<10;i++)for(const z of [-.62,.62])g.box(-1.1+i*.244,0,z,.25,.55,.22,i%2?c:ljus(c,.55),{r:.05});},
  ring(g,c){g.ring(0,1.3,0,.7,.08,c);for(let i=0;i<10;i++){const a=i/10*PI*2;g.dekal('stjarna',[Math.sin(a)*.7,1.3+Math.cos(a)*.7,.08],[0,0,1],.09,GUL);}for(const x of [-.35,.35])g.lem([x*2,1.05,0],[x*2.1,0,0],.05,VIT).box(x*2.1,0,0,.2,.07,.7,VIT);},
  gungbrada(g,c){g.tak(0,0,0,.5,.48,.4,'#3f7fe0');const s=g.ny('brada',0,.48,0);s.box(0,-.02,0,2.5,.08,.34,c);for(const x of [-1,1])s.lem([x*.72,.05,-.14],[x*.72,.36,-.14],.025,METALL).lem([x*.72,.05,.14],[x*.72,.36,.14],.025,METALL).lem([x*.72,.36,-.14],[x*.72,.36,.14],.035,METALL).box(x*1.03,.06,0,.32,.04,.32,'#e8453c');},
  koja(g,c){for(const [x,z,w,d] of [[0,-.85,1.9,.1],[-.9,0,.1,1.7],[.9,0,.1,1.7]])g.box(x,.1,z,w,1.25,d,c);g.box(-.62,.1,.85,.6,1.25,.1,c).box(.62,.1,.85,.6,1.25,.1,c).box(0,1.1,.85,.7,.25,.1,c).box(0,0,0,2.0,.12,1.9,TRA).box(0,1.33,0,1.9,.05,1.75,ljus(c,.5));g.tak(0,1.35,0,2.0,.8,1.8,ljus(c,.4));for(const s of [-1,1])g.box(s*.53,1.68,0,1.38,.09,2.05,'#e8453c',{rz:-s*.68});for(const x of [-.62,.62])g.box(x,.62,.9,.34,.34,.04,VIT).box(x,.67,.92,.25,.24,.03,'#a9e0ff');g.dekal('hjarta',[0,1.7,.91],[0,0,1],.16,'#e8453c');blommaPa(g,-.98,1.0,.35,GUL);blommaPa(g,.98,1.0,.35,'#ff7eb6');},
  talt(g,c){const s=new T.BufferGeometry(),p=(...a)=>a.flat();const A=[-1.05,0,.8],B=[1.05,0,.8],C=[0,1.55,.8],D=[-1.05,0,-.8],E=[1.05,0,-.8],F=[0,1.55,-.8];s.setAttribute('position',new T.Float32BufferAttribute(p(A,C,D, C,F,D, B,E,C, E,F,C, D,F,E),3));s.computeVertexNormals();g.lagg(s,c,0,0,0);const v=new T.BufferGeometry();v.setAttribute('position',new T.Float32BufferAttribute(p([-1.05,0,.8],[-.42,0,.95],[0,1.55,.8],[1.05,0,.8],[0,1.55,.8],[.42,0,.95]),3));v.computeVertexNormals();g.lagg(v,ljus(c,.45),0,0,0);g.box(0,0,0,2.05,.04,1.55,ljus(c,.6)).lem([0,0,.82],[0,1.65,.82],.03,TRA).lem([0,0,-.82],[0,1.65,-.82],.03,TRA).box(.12,1.6,.82,.24,.13,.01,'#e8453c').box(0,.04,-.1,.6,.1,1.1,'#3f7fe0',{r:.04});},
  eld(g,c){for(let i=0;i<9;i++){const a=i/9*PI*2;g.boll(Math.sin(a)*.48,.07,Math.cos(a)*.48,[.13,.1,.12],i%2?'#9aa3ad':'#b8c0c8');}for(let i=0;i<4;i++){const a=i*PI/4+.3;g.lem([Math.sin(a)*.32,.08,Math.cos(a)*.32],[-Math.sin(a)*.32,.2,-Math.cos(a)*.32],.065,i%2?'#7c4a28':'#8a5a33');}eldLaga(g,0,.16,0,1.15,c);},
  hangmatta(g,c){for(const s of [-1,1])g.lem([s*1.35,0,0],[s*1.2,1.4,0],.08,'#7c4a28').boll(s*1.35,0,0,[.3,.1,.3],'#8fd06f');const m=g.ny('gunga',0,1.35,0),N=12;for(let i=0;i<N;i++){const a=i/N*2-1,b=(i+1)/N*2-1,y=u=>-.75+u*u*.45,x=(a+b)/2;m.box(x*.95,(y(a)+y(b))/2,0,2/N*.95+.03,.05,.62,i%2?VIT:c,{rz:Math.atan2(y(b)-y(a),(b-a)*.95),r:.015});}for(const s of [-1,1])for(const z of [-.28,0,.28])m.lem([s*.95,-.28,z],[s*1.2,0,0],.012,TRA);m.boll(-.72,-.42,0,[.16,.08,.24],GUL);},
  post(g,c){g.cyl(0,0,0,.05,.8,TRA).box(0,.75,0,.42,.32,.62,c,{r:.03}).cyl(0,.76,0,.21,.62,c,{rx:PI/2}).box(0,.92,.315,.26,.05,.02,SVART).lem([.24,.95,.05],[.24,1.28,.05],.018,'#e8453c').box(.24,1.2,.12,.02,.12,.17,'#e8453c').boll(0,0,0,[.25,.05,.25],'#8fd06f');},
  trad(g,c){g.cyl(0,0,0,.24,1.35,'#8a5a33',{r2:.15}).lem([0,1,0],[.4,1.5,.05],.07,'#8a5a33').boll(0,2.25,0,[.8,.72,.78],c).boll(-.55,1.75,.1,[.6,.5,.58],mork(c,.93)).boll(.55,1.75,.05,[.6,.5,.58],mork(c,.96)).boll(0,1.75,-.45,.55,mork(c,.9)).boll(.05,1.7,.48,.52,ljus(c,.08));for(const [x,y,z] of [[-.3,2.4,.68],[.35,2.1,.72],[-.75,1.7,.6],[.1,1.6,1.0],[.85,1.75,.5],[.5,2.7,.3],[-.7,2.1,-.5],[.6,2,-.6]])g.boll(x,y,z,.095,'#e8453c');},
  gran(g,c,o){g.cyl(0,0,0,.14,.4,'#7c4a28');for(let i=0;i<4;i++)g.cyl(0,.35+i*.52,0,.85-i*.18,.8,i%2?ljus(c,.08):c,{r2:.02});if(o.pa){for(let i=0;i<22;i++){const u=i/22,a=i*2.1,r=.72*(1-u)+.1;g.boll(Math.sin(a)*r,.62+u*1.7,Math.cos(a)*r,.055,REGN[i%6],{l:'l'});}g.dekal('stjarna',[0,2.78,0],[0,0,1],.2,'#ffe88a').boll(0,2.78,0,.08,'#fff3a8',{l:'l'});}},
  buske(g,c){for(const [x,y,z,r] of [[0,.42,0,.46],[-.42,.32,.08,.36],[.42,.32,.05,.37],[-.18,.3,.3,.32],[.22,.28,.3,.32],[0,.3,-.3,.34]])g.boll(x,y,z,r,r>.4?ljus(c,.12):c);for(const [x,y,z] of [[-.3,.5,.38],[.1,.45,.58],[.4,.55,.32],[-.5,.4,.36],[0,.78,.28]])g.boll(x,y,z,.045,'#8a5bd6');},
  blommor(g,c){[[-.36,.1,.55,c],[0,-.05,.72,VIT],[.36,.08,.5,'#8a5bd6'],[-.16,.28,.36,GUL],[.2,.3,.34,'#ff8a3d'],[-.25,-.25,.5,'#38b6c9'],[.26,-.25,.56,c]].forEach(([x,z,h,f])=>blommaPa(g,x,z,h,f));},
  vaxt(g,c){g.cyl(0,0,0,.2,.36,c,{r2:.28}).cyl(0,.32,0,.31,.08,ljus(c,.2)).cyl(0,.38,0,.26,.03,'#6a442c');for(let i=0;i<9;i++){const a=i*2.4,r=.16+i%3*.1,h=.65+i%4*.16;g.lem([0,.38,0],[Math.sin(a)*r,h,Math.cos(a)*r],.018,'#3f9b4a').boll(Math.sin(a)*r*1.3,h+.06,Math.cos(a)*r*1.3,[.09,.18,.04],i%2?'#4fb35a':'#3f9b4a',{ry:a,rx:.5});}},
  damm(g,c){g.cyl(0,0,0,1.5,.03,'#d9c48a',{n:32,platt:.72}).cyl(0,.01,0,1.36,.035,c,{n:32,platt:.72}).cyl(.1,.02,.05,1.0,.03,ljus(c,.3),{n:32,platt:.66});for(let i=0;i<11;i++){const a=i/11*PI*2;if(i!==3)g.boll(Math.cos(a)*1.42,.05,Math.sin(a)*1.02,[.17,.1,.14],i%2?'#a8b3bd':'#c0c8d0');}g.cyl(-.55,.045,-.2,.2,.015,'#5fae57').cyl(-.2,.045,-.42,.15,.015,'#6cc07a').dekal('blomma',[-.55,.075,-.2],[0,1,0],.09,'#ff9ed2');for(const x of [1.0,1.1,.9])g.lem([x,0,-.55],[x+.05,.75,-.55],.014,'#3f9b4a').lem([x+.04,.6,-.55],[x+.05,.8,-.55],.035,'#7c4a28');},
  filt(g,c){for(let i=0;i<6;i++)for(let k=0;k<4;k++)g.box(-1.0+i*.4,.0,-.6+k*.4,.4,.025,.4,(i+k)%2?VIT:c,{r:.004});g.box(.6,.02,-.3,.5,.26,.34,TRA).ring(.6,.28,-.3,.2,.022,mork(TRA),{b:PI}).cyl(-.3,.025,.1,.2,.02,VIT).boll(-.35,.09,.1,.06,'#e8453c').boll(-.24,.09,.14,.06,'#e8453c').boll(-.28,.1,.03,.06,'#e8453c').cyl(.15,.025,.35,.06,.18,'#ff8a3d',{r2:.07}).boll(-.75,.12,-.3,[.22,.12,.14],'#4fb35a').boll(-.7,.13,-.22,[.17,.1,.1],'#e8453c');},
  staket(g,c){for(let i=0;i<7;i++)g.box(-.93+i*.31,0,0,.17,.62,.06,c,{r:.02}).cyl(-.93+i*.31,.6,0,.115,.13,c,{r2:0,n:4,ry:PI/4,platt:.5});g.box(0,.16,-.05,2.15,.09,.05,c).box(0,.42,-.05,2.15,.09,.05,c);},
  fontan(g,c){g.svarv([[1.0,0],[1.05,.36],[.92,.38],[.88,.12],[.001,.12]],c).cyl(0,.25,0,.9,.03,'#7fd0f5').cyl(0,.1,0,.16,.75,ljus(c,.2),{r2:.11}).svarv([[.1,.78],[.5,.95],[.52,1.02],[.4,.98],[.001,.95]],c).cyl(0,.97,0,.42,.02,'#a9e4fb').cyl(0,.95,0,.08,.4,ljus(c,.2),{r2:.05}).boll(0,1.42,0,.11,GUL);const v=g.ny('vatten',0,0,0);for(let i=0;i<8;i++){const a=i/8*PI*2,s=Math.sin(a),k=Math.cos(a);v.ror([[s*.05,1.45,k*.05],[s*.22,1.62,k*.22],[s*.42,1.4,k*.42],[s*.5,1.0,k*.5]],.022,'#c9efff',{n:8,l:'g'}).ror([[s*.5,1.0,k*.5],[s*.62,.95,k*.62],[s*.74,.3,k*.74]],.026,'#c9efff',{n:8,l:'g'});}},
  snogubbe(g,c){g.boll(0,.42,0,.48,'#f7fbff').boll(0,1.02,0,.35,'#f7fbff').boll(0,1.48,0,.26,'#f7fbff');for(const x of [-.09,.09])g.boll(x,1.55,.24,.032,SVART);g.cyl(0,1.36,.33,.045,.24,'#ff8a3d',{r2:.003,rx:PI/2});for(let i=0;i<5;i++){const a=-.8+i*.4;g.boll(Math.sin(a)*.13,1.4-Math.cos(a)*.06,.235,.018,SVART);}for(const y of [.95,1.1])g.boll(0,y,.34,.035,SVART);g.ring(0,1.25,0,.22,.07,c,{rx:PI/2}).box(.12,.88,.32,.12,.36,.05,c).cyl(0,1.68,0,.3,.04,SVART).cyl(0,1.7,0,.19,.3,SVART).cyl(0,1.73,0,.195,.06,c);for(const s of [-1,1])g.lem([s*.3,1.1,0],[s*.75,1.3,.1],.025,'#7c4a28').lem([s*.62,1.24,.07],[s*.72,1.42,.07],.016,'#7c4a28');},
  moln(g,c){for(const [x,y,z,r] of [[0,.1,0,.6],[-.6,0,.05,.42],[.6,0,.05,.44],[-.25,-.05,.3,.4],[.3,-.05,.3,.42],[1.0,-.08,0,.28],[-1.0,-.08,0,.27]])g.boll(x,y,z,[r,r*.8,r*.85],c);},
  solen(g,c){g.boll(0,0,0,.62,c,{l:'l'});for(let i=0;i<10;i++){const a=i*PI/5;g.cyl(Math.sin(a)*.9,Math.cos(a)*.9-.17,0,.14,.34,'#ff9d3d',{r2:0,n:6,rz:-a,l:'l'});}for(const x of [-.2,.2])g.boll(x,.1,.6,[.06,.09,.04],SVART);g.ring(0,-.06,.6,.22,.03,'#a9642a',{b:PI,rz:PI,rx:.1});for(const x of [-.36,.36])g.boll(x,-.08,.5,[.09,.06,.04],'#ff9d6a');},
  regnbage(g,c){[c,'#ff8a3d','#ffcf3f','#7ac943','#3f7fe0','#8a5bd6'].forEach((f,i)=>g.ring(0,0,0,2.6-i*.2,.105,f,{b:PI}));for(const x of [-2.1,2.1])for(const [a,r] of [[0,.45],[-.4,.32],[.4,.32]])g.boll(x+a,.22,.05,[r,r*.75,r*.8],VIT);}
};
function blommaPaa(g,x,y,z,h,c){g.lem([x,y,z],[x,y+h,z],.014,'#3f9b4a');for(let i=0;i<5;i++){const a=i*1.257;g.boll(x+Math.cos(a)*.055,y+h+Math.sin(a)*.055,z+.02,[.045,.045,.022],c,{n:8});}g.boll(x,y+h,z+.04,.03,c===GUL?'#a9714b':GUL);}
function eldLaga(g,x,y,z,s){const l=g.ny('laga',x,y,z);for(const [a,b,h,r,f] of [[0,0,.62,.2,'#ff7a2e'],[-.16,.04,.4,.13,'#ff8f3d'],[.16,.02,.44,.13,'#ff8f3d'],[0,.09,.4,.13,'#ffcf3f'],[.02,.13,.24,.08,'#fff3a8']])l.boll(a*s,.1*s,b*s,r*s*.95,f,{l:'l'}).cyl(a*s,.12*s,b*s,r*s*.93,h*s,f,{r2:0,l:'l'});}
function hyllan(g,c,w,h){g.box(0,0,-.24,w,h,.07,ljus(c,.25)).box(-w/2,0,0,.08,h,.55,c).box(w/2,0,0,.08,h,.55,c);const n=3;for(let i=0;i<=n;i++)g.box(0,i*(h-.08)/n+(i?0:.02),0,w,.07,.55,i===n?c:TRA);}
function markis(g,y,w,d,c){const n=9;for(let i=0;i<n;i++){const x=-w/2+(i+.5)*w/n;g.box(x,y,.08,w/n,.05,d,i%2?VIT:c,{rx:.28,r:.01}).boll(x,y-.12,.08+d/2-.04,[w/n/2,.08,.02],i%2?VIT:c);}}

/* Var figurer sitter/står: plats [x,y,z,vridning]. y är sitsens eller golvets höjd. bl: [bredd,djup] som är i vägen, 0 = inget.
   hang: hänger på väggen på den höjden, luft: svävar på den höjden */
const INFO={
  sang:{plats:[[1.05,.6,0,PI/2]]},soffa:{plats:[[-.62,.58,.12,0],[0,.58,.12,0],[.62,.58,.12,0]]},fatolj:{plats:[[0,.58,.12,0]]},stol:{plats:[[0,.56,.03,0]]},toa:{plats:[[0,.54,.12,0]]},
  gungstol:{plats:[[0,.61,.05,0]]},bank:{plats:[[-.58,.53,.02,0],[0,.53,.02,0],[.58,.53,.02,0]]},hobal:{plats:[[-.42,.68,.12,0],[.35,.68,.25,0]]},koja:{plats:[[-.3,.12,.35,0],[.35,.12,.2,0]],bl:[1.9,1.7]},talt:{plats:[[-.25,.1,.45,0],[.25,.1,.45,0]]},
  bad:{plats:[[-.45,.3,0,PI/2],[.4,.3,0,-PI/2]]},matta:{plats:[[0,.03,0,0],[-.75,.03,.1,.3],[.75,.03,.1,-.3]],bl:0},gunga:{plats:[[-.65,0,0,0],[.65,0,0,0]],bl:0},rutsch:{plats:[[0,0,0,0]]},
  sand:{plats:[[-.1,.14,-.1,0],[-.7,.14,-.1,.4],[.55,.14,.35,-.5]],bl:0},studs:{plats:[[0,.5,0,0],[-.55,.5,.2,.4],[.55,.5,.2,-.4]],bl:[1.7,1.7]},karusell:{plats:[[0,.26,.72,0],[0,.26,.72,PI/3],[0,.26,.72,2*PI/3],[0,.26,.72,PI],[0,.26,.72,4*PI/3],[0,.26,.72,5*PI/3]],bl:[1.9,1.9]},
  klatter:{plats:[[0,0,1.05,PI],[.95,0,.45,-2],[-.95,0,.45,2]],bl:[1.7,1.7]},gungbrada:{plats:[[-1.03,.1,0,PI/2],[1.03,.1,0,-PI/2]],bl:[1.6,.3]},hangmatta:{plats:[[.75,.62,0,PI/2]],bl:[2.4,.5]},trummor:{plats:[[0,.0,-.45,0]]},vagn:{plats:[[0,.36,0,PI/2]]},
  buske:{plats:[[0,-.5,-.2,0]]},damm:{plats:[[0,0,1.25,PI]],bl:0},staket:{bl:[2.1,.15]},boll:{bl:0},filt:{bl:0},blommor:{bl:0},mal:{bl:0},hinder:{bl:0},tunnel:{bl:0},ring:{bl:0},bo:{bl:0},gronsaker:{bl:0},korg:{bl:0},
  fonster:{hang:1.65},tavla:{hang:1.75},klocka:{hang:2.2},spegel:{hang:1.35},skylt:{hang:2.45},rea:{hang:2.6},disco:{luft:2.6,bl:0},moln:{luft:5.2,bl:0},solen:{luft:6.2,bl:0},regnbage:{bl:0},
  trad:{bl:[.6,.6]},gran:{bl:[.9,.9]},ladugard:{bl:[3.2,2.4]},glassbil:{bl:[2.7,1.1]},lampa:{bl:[.35,.35]},vaxt:{bl:[.45,.45]},post:{bl:[.3,.5]},eld:{bl:[.8,.8]},snogubbe:{bl:[.8,.8]}
};
for(const id in SAKER)INFO[id]=INFO[id]||{};
function sak(id,farg,o={}){
  const g=new Rit();SAK[id](g,farg||SAKER[id].c,o);const G=g.bygg(),b=new T.Box3().setFromObject(G);
  G.userData.box=b;return G;
}
/* Golvyta och tapeter som bilder från Dockbyns mönster */
const taptext={};
function tapet(kalla,id,vid){
  const k=kalla+id;if(taptext[k])return taptext[k];
  const q=DB_FIG[kalla][id],c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');x.fillStyle=q.b;x.fillRect(0,0,160,160);
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;
  if(q.m){const i=new Image();i.onload=()=>{x.drawImage(i,0,0,160,160);t.needsUpdate=true;if(vid)vid();};i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 80 80">${q.m}</svg>`);}
  return taptext[k]=t;
}
window.D3={Rit,docka,djur,sak,SAK,INFO,RUTSCH,tapet,slang,mat,LITEN};
})();
