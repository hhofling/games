/* Klossverkstan: alla bitar, färger och exempelbyggen.
   Mått: 1 knopp = 1 enhet, en platta är 0,4 hög och en kloss är 3 plattor.
   En bit är w knoppar bred (x), d djup (z) och h plattor hög. Framsidan är +z.
   Bitarnas id och färgernas ordning finns i sparade byggen: lägg till nya sist, byt aldrig namn. */
(function(){
'use strict';
const PL=.4, KANT=.8;

/* ---------- ritverktyg: samlar trianglar i tre lager ----------
   färg = bitens valda färg, fast = egna färger, glas = genomskinligt */
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len=a=>Math.hypot(a[0],a[1],a[2]), norm=a=>{const l=len(a)||1; return [a[0]/l,a[1]/l,a[2]/l];};
function newell(p){ let n=[0,0,0]; for(let i=0;i<p.length;i++){ const a=p[i],b=p[(i+1)%p.length]; n=add(n,cross(a,b)); } return n; }
const AXEL={x:(u,v,t)=>[t,v,u], y:(u,v,t)=>[u,t,v], z:(u,v,t)=>[u,v,t]};

class Rit{
  constructor(){ this.lager={farg:[],fast:[],glas:[]}; this.c=null; this.l='farg'; }
  fast(hex){ this.l='fast'; this.c=hex; return this; }
  glas(hex){ this.l='glas'; this.c=hex||'#cfeeff'; return this; }
  farg(){ this.l='farg'; this.c=null; return this; }
  tri(a,b,c,na,nb,nc,s){ this.lager[this.l].push([a,b,c,na,nb,nc,this.c,s]); }
  // En plan yta med mörkare kant, så att varje bit syns även bredvid en likadan.
  yta(p,n,k,vn){
    const m=p.length, nw=newell(p), area=len(nw)/2; if(area<1e-6)return;
    k=k||p.map(()=>true); vn=vn||p.map(()=>n);
    if(dot(nw,n)<0){ p=p.slice().reverse(); vn=vn.slice().reverse(); const o=k; k=p.map((_,i)=>o[(2*m-2-i)%m]); }
    const pn=norm(newell(p)), c=Math.min(.035,.1*Math.sqrt(area));
    const q=p.map((a,i)=>norm(cross(pn,sub(p[(i+1)%m],a))));
    const inn=p.map((a,i)=>{
      const j=(i+m-1)%m, d1=k[j]?c:0, d2=k[i]?c:0, g=dot(q[j],q[i]);
      if(g>.98) return add(a,q[i],Math.max(d1,d2));
      const w=Math.max(.05,1-g*g); return add(add(a,q[j],(d1-g*d2)/w),q[i],(d2-g*d1)/w);
    });
    let tr;
    if(m<=4){ tr=[]; for(let i=1;i<m-1;i++)tr.push([0,i,i+1]); }
    else{
      const u=norm(sub(p[1],p[0])), v=cross(pn,u);
      tr=THREE.ShapeUtils.triangulateShape(inn.map(a=>new THREE.Vector2(dot(a,u),dot(a,v))),[]);
    }
    for(const [a,b,d] of tr){
      const s=dot(cross(sub(inn[b],inn[a]),sub(inn[d],inn[a])),pn)<0;
      if(s)this.tri(inn[a],inn[d],inn[b],vn[a],vn[d],vn[b],1); else this.tri(inn[a],inn[b],inn[d],vn[a],vn[b],vn[d],1);
    }
    for(let i=0;i<m;i++)if(k[i]){ const j=(i+1)%m;
      this.tri(p[i],p[j],inn[j],vn[i],vn[j],vn[j],KANT); this.tri(p[i],inn[j],inn[i],vn[i],vn[j],vn[i],KANT); }
  }
  // Dra ut en 2D-figur längs en axel. Mjuka hörn blir runda.
  prisma(axel,poly,t0,t1){
    const M=AXEL[axel], m=poly.length; let A=0;
    for(let i=0;i<m;i++){ const a=poly[i],b=poly[(i+1)%m]; A+=a[0]*b[1]-a[1]*b[0]; }
    if(A<0)poly=poly.slice().reverse();
    const nn=poly.map((a,i)=>{ const b=poly[(i+1)%m], l=Math.hypot(b[0]-a[0],b[1]-a[1])||1; return [(b[1]-a[1])/l,-(b[0]-a[0])/l]; });
    const mjuk=i=>{ const a=nn[(i+m-1)%m],b=nn[i]; return a[0]*b[0]+a[1]*b[1]>.8; };
    for(const [t,s] of [[t0,-1],[t1,1]]) this.yta(poly.map(a=>M(a[0],a[1],t)),M(0,0,s));
    for(let i=0;i<m;i++){
      const j=(i+1)%m, a=poly[i], b=poly[j], n=M(nn[i][0],nn[i][1],0);
      const me=(e,v)=>mjuk(v)?norm(add(n,M(nn[e][0],nn[e][1],0))):n;
      const na=me((i+m-1)%m,i), nb=me(j,j);
      this.yta([M(a[0],a[1],t0),M(b[0],b[1],t0),M(b[0],b[1],t1),M(a[0],a[1],t1)],n,[true,!mjuk(j),true,!mjuk(i)],[na,nb,nb,na]);
    } return this;
  }
  box(x,y,z,w,h,d){ this.prisma('y',[[x,z],[x+w,z],[x+w,z+d],[x,z+d]],y,y+h); return this; }
  // Rotationskropp. Profilen [r,t] går från botten till toppen.
  svarv(axel,u,v,prof,seg=16){
    const M=AXEL[axel], dl=[];
    const nr=i=>{ const a=prof[i],b=prof[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1; return [(b[1]-a[1])/l,-(b[0]-a[0])/l]; };
    for(let i=0;i<prof.length-1;i++){
      const a=prof[i],b=prof[i+1],n=nr(i),L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const mj=o=>o>=0&&o<prof.length-1&&nr(o)[0]*n[0]+nr(o)[1]*n[1]>.8, me=o=>{ const q=nr(o),x=n[0]+q[0],y=n[1]+q[1],l=Math.hypot(x,y); return [x/l,y/l]; };
      const na=mj(i-1)?me(i-1):n, nb=mj(i+1)?me(i+1):n, f=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
      if(L>.2){ const e=.035/L; dl.push([a,f(e),na,na,mj(i-1)?1:KANT],[f(e),f(1-e),na,nb,1],[f(1-e),b,nb,nb,mj(i+1)||b[0]===0?1:KANT]); }
      else dl.push([a,b,na,nb,1]);
    }
    for(let s=0;s<seg;s++){
      const A=s/seg*2*Math.PI,B=(s+1)/seg*2*Math.PI,ca=Math.cos(A),sa=Math.sin(A),cb=Math.cos(B),sb=Math.sin(B);
      for(const [a,b,na,nb,sk] of dl){
        const P=(q,c,si)=>M(u+q[0]*c,v+q[0]*si,q[1]), N=(q,c,si)=>M(q[0]*c,q[0]*si,q[1]);
        const h=[[P(a,ca,sa),N(na,ca,sa)],[P(a,cb,sb),N(na,cb,sb)],[P(b,cb,sb),N(nb,cb,sb)],[P(b,ca,sa),N(nb,ca,sa)]];
        for(const [i,j,k] of [[0,1,2],[0,2,3]]){
          const g=cross(sub(h[j][0],h[i][0]),sub(h[k][0],h[i][0])); if(len(g)<1e-7)continue;
          const o=dot(g,add(add(h[i][1],h[j][1]),h[k][1]))<0?[i,k,j]:[i,j,k];
          this.tri(h[o[0]][0],h[o[1]][0],h[o[2]][0],h[o[0]][1],h[o[1]][1],h[o[2]][1],sk);
        }
      }
    }
    return this;
  }
  cyl(x,z,y,r,h,seg,r2=r){ return this.svarv('y',x,z,[[0,y],[r,y],[r2,y+h],[0,y+h]],seg); }
  // Utdragen cirkel längs x eller z, med mitten i (a,b): x-axel → (z,y), z-axel → (x,y)
  rulle(axel,a,b,r,t0,t1,seg=14){ return this.svarv(axel,a,b,[[0,t0],[r,t0],[r,t1],[0,t1]],seg); }
  boll(x,y,z,r,sy=1,seg=12){ const p=[]; for(let i=0;i<=8;i++){ const a=-Math.PI/2+i/8*Math.PI; p.push([Math.max(0,r*Math.cos(a)),y+r*sy*Math.sin(a)]); } return this.svarv('y',x,z,p,seg); }
  // Konvext skrov runt några punkter: tak, kilar och hörn.
  skrov(p){
    const klara=[];
    for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)for(let k=j+1;k<p.length;k++){
      let n=cross(sub(p[j],p[i]),sub(p[k],p[i])); if(len(n)<1e-6)continue; n=norm(n);
      const s=p.map(q=>dot(sub(q,p[i]),n)); if(s.some(v=>v>1e-5)){ if(s.some(v=>v<-1e-5))continue; n=n.map(v=>-v); }
      const e=dot(n,p[i]); if(klara.some(f=>dot(f.n,n)>.9999&&Math.abs(f.e-e)<1e-4))continue; klara.push({n,e});
      const f=p.filter(q=>Math.abs(dot(q,n)-e)<1e-4), mi=f.reduce((a,b)=>add(a,b,1/f.length),[0,0,0]);
      const u=norm(sub(f[0],mi)),v=cross(n,u);
      f.sort((a,b)=>Math.atan2(dot(sub(a,mi),v),dot(sub(a,mi),u))-Math.atan2(dot(sub(b,mi),v),dot(sub(b,mi),u)));
      this.yta(f,n);
    }
    return this;
  }
  knopp(x,z,y){ return this.svarv('y',x,z,[[.3,y],[.3,y+.19],[0,y+.19]],12); }
  knoppar(x,z,w,d,y){ for(let i=0;i<w;i++)for(let j=0;j<d;j++)this.knopp(x+i+.5,z+j+.5,y); return this; }
  geometrier(w,d){
    const ut={};
    for(const l in this.lager){
      const T=this.lager[l]; if(!T.length)continue;
      const P=new Float32Array(T.length*9),N=new Float32Array(T.length*9),C=new Float32Array(T.length*9), c=new THREE.Color();
      T.forEach((t,i)=>{ c.set(t[6]||'#ffffff').multiplyScalar(t[7]);
        for(let k=0;k<3;k++){ const o=i*9+k*3; P[o]=t[k][0]-w/2; P[o+1]=t[k][1]; P[o+2]=t[k][2]-d/2; N.set(t[3+k],o); C[o]=c.r; C[o+1]=c.g; C[o+2]=c.b; } });
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('normal',new THREE.BufferAttribute(N,3)); g.setAttribute('color',new THREE.BufferAttribute(C,3));
      g.computeBoundingSphere(); g.computeBoundingBox(); ut[l]=g;
    }
    return ut;
  }
}
const bage=(cx,cy,r,a0,a1,n)=>{ const p=[]; for(let i=0;i<=n;i++){ const a=(a0+(a1-a0)*i/n)*Math.PI/180; p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]); } return p; };

/* ---------- färger ---------- */
const FARGER=[
  ['Röd','#d3202a'],['Orange','#f47b20'],['Gul','#f9c813'],['Ljusgul','#fff08a'],['Lime','#a5cc2e'],['Grön','#259a43'],['Mörkgrön','#17512f'],['Turkos','#19a7a5'],
  ['Ljusblå','#79c4ee'],['Blå','#1c62c4'],['Mörkblå','#1b2f5c'],['Lila','#7440a8'],['Lavendel','#bfa2e0'],['Rosa','#f59cc0'],['Cerise','#dc3288'],['Mörkröd','#7b1822'],
  ['Vit','#f7f7f4'],['Ljusgrå','#a9b1b6'],['Mörkgrå','#5f686e'],['Svart','#25282c'],['Sand','#dfc797'],['Ljusbrun','#ab7744'],['Brun','#603a22'],['Hud','#f1bd93'],
  ['Klar','#d6f2ff','glas'],['Klarröd','#ff3838','glas'],['Klarorange','#ff9a26','glas'],['Klargul','#ffe83e','glas'],['Klargrön','#46d267','glas'],['Klarblå','#3d9dff','glas'],['Klarrosa','#ff7cc4','glas'],
  ['Guld','#d9a520','metall'],['Silver','#c3cad0','metall'],['Koppar','#b96a3c','metall'],
  ['Lysgul','#fff27a','lyser'],['Lysgrön','#8dff6a','lyser'],['Lysblå','#7ae4ff','lyser'],['Lysrosa','#ff8ad8','lyser']
].map(([namn,hex,typ])=>({namn,hex,typ:typ||'fast'}));

/* ---------- bitar ---------- */
const KATEGORIER=[['klossar','🧱','Klossar'],['plattor','▬','Plattor'],['slata','⬜','Släta'],['tak','📐','Tak & lutning'],['runda','🔵','Runda'],['bagar','🌉','Bågar & staket'],['hus','🚪','Dörrar & fönster'],['fordon','🛞','Hjul & fordon'],['teknik','⚙️','Teknik'],['natur','🌳','Natur'],['hem','🛋️','Hemma'],['figurer','🐶','Figurer & djur'],['skoj','👑','Slott & rymd']];
const BITAR=[], BIT={};
// luft = rutor [x,y,z,w,h,d] (y och h i plattor) som är tomma, t.ex. under en båge
function bit(kat,id,namn,kort,w,d,h,rita,luft){ const b={kat,id,namn,kort,w,d,h,rita,luft:luft||[]}; BIT[id]=b; BITAR.push(b); }
const par=s=>s.split(' ').map(a=>a.split('x').map(Number));

/* Klossar, plattor och släta */
for(const [d,w] of par('1x1 1x2 1x3 1x4 1x6 1x8 1x10 1x12 1x16 2x2 2x3 2x4 2x6 2x8 2x10 4x4 4x6 4x8 4x12'))
  bit('klossar',`k${d}x${w}`,`Kloss ${d}×${w}`,`${d}×${w}`,w,d,3,g=>g.box(0,0,0,w,3*PL,d).knoppar(0,0,w,d,3*PL));
for(const [d,w,h] of par('1x1x3 1x2x3 1x1x5 1x2x5 1x4x3 2x2x3'))
  bit('klossar',`k${d}x${w}x${h}`,`Hög kloss ${d}×${w}, ${h} klossar hög`,`${d}×${w}×${h}`,w,d,h*3,g=>g.box(0,0,0,w,h*3*PL,d).knoppar(0,0,w,d,h*3*PL));
const hornform=n=>[[0,0],[n,0],[n,n/2],[n/2,n/2],[n/2,n],[0,n]];
const hornbit=(kat,id,namn,n,h,knopp)=>bit(kat,id,namn,`${n}×${n} ∟`,n,n,h,g=>{ g.prisma('y',hornform(n),0,h*PL); if(knopp)for(let x=0;x<n;x++)for(let z=0;z<n;z++)if(x<n/2||z<n/2)g.knopp(x+.5,z+.5,h*PL); },[[n/2,0,n/2,n/2,h,n/2]]);
hornbit('klossar','kh2','Hörnkloss 2×2',2,3,true); hornbit('klossar','kh4','Hörnkloss 4×4',4,3,true);
for(const [d,w] of par('1x1 1x2 1x3 1x4 1x6 1x8 1x10 1x12 2x2 2x3 2x4 2x6 2x8 2x10 2x12 4x4 4x6 4x8 4x10 4x12 6x6 6x8 6x12 8x8 8x16 16x16'))
  bit('plattor',`p${d}x${w}`,`Platta ${d}×${w}`,`${d}×${w}`,w,d,1,g=>g.box(0,0,0,w,PL,d).knoppar(0,0,w,d,PL));
hornbit('plattor','ph2','Hörnplatta 2×2',2,1,true); hornbit('plattor','ph4','Hörnplatta 4×4',4,1,true);
for(const [n,s] of [[3,1],[4,2],[6,3]]) bit('plattor',`pk${n}`,`Kilplatta ${n}×${n}`,`${n}×${n} ◣`,n,n,1,g=>{ g.prisma('y',[[0,0],[n,0],[n,1],[1,n],[0,n]],0,PL); for(let x=0;x<n;x++)for(let z=0;z<n;z++)if(x+z<n-.5)g.knopp(x+.5,z+.5,PL); });
for(const v of [1,-1]) bit('plattor',v>0?'vingeh':'vingev',v>0?'Vinge höger 3×6':'Vinge vänster 3×6',v>0?'vinge ▶':'◀ vinge',3,6,1,g=>{ const X=x=>v>0?x:3-x; g.prisma('y',[[X(0),0],[X(1),0],[X(3),4],[X(3),6],[X(0),6]],0,PL); for(let z=0;z<6;z++)for(let x=0;x<3;x++)if(x<1||(x<2&&z>1)||z>3)g.knopp(X(x+.5),z+.5,PL); });
for(const [d,w] of par('1x1 1x2 1x3 1x4 1x6 1x8 2x2 2x3 2x4 2x6 4x4 6x6 8x8'))
  bit('slata',`s${d}x${w}`,`Slät platta ${d}×${w}`,`${d}×${w}`,w,d,1,g=>g.box(0,0,0,w,PL,d));
hornbit('slata','sh2','Slätt hörn 2×2',2,1,false);
bit('slata','galler','Gallerplatta 1×2','galler',2,1,1,g=>{ g.box(0,0,0,2,PL*.5,1); for(let i=0;i<4;i++)g.box(0,PL*.5,.05+i*.25,2,PL*.5,.14); });
bit('slata','hopp','Slät 2×2 med en knopp','1 knopp',2,2,1,g=>g.box(0,0,0,2,PL,2).knopp(1,1,PL));
bit('slata','vag','Väg rak 8×8','väg',8,8,1,g=>{ g.fast('#4a5157').box(0,0,0,8,PL,8).fast('#f4f4ee'); for(const z of [.7,3.2,5.8])g.box(3.8,PL,z,.4,.02,1.5); g.box(.35,PL,0,.2,.02,8).box(7.45,PL,0,.2,.02,8); });
bit('slata','overgang','Övergångsställe 8×8','övergång',8,8,1,g=>{ g.fast('#4a5157').box(0,0,0,8,PL,8).fast('#f4f4ee'); for(let i=0;i<6;i++)g.box(.65+i*1.2,PL,2.5,.7,.02,3); });
bit('slata','rals','Räls 4×4','räls',4,4,1,g=>{ g.fast('#6d4a30'); for(let i=0;i<4;i++)g.box(0,0,i+.2,4,.18,.6); g.fast('#a7afb5').box(.6,.18,0,.25,.22,4).box(3.15,.18,0,.25,.22,4); });

/* Tak och lutningar: hög bak, låg fram */
const L=.12;
const lut=(id,namn,kort,w,d,h,platt=1)=>bit('tak',id,namn,kort,w,d,h,g=>{ const H=h*PL; g.prisma('x',[[0,0],[0,H],[platt,H],[d,L],[d,0]],0,w); g.knoppar(0,0,w,platt,H); });
for(const w of [1,2,3,4,6,8]) lut(`t2x${w}`,`Taksten 45°, 2×${w}`,`2×${w}`,w,2,3);
for(const w of [1,2,4,6]) lut(`t3x${w}`,`Taksten 33°, 3×${w}`,`3×${w}`,w,3,3);
for(const w of [1,2,4]) lut(`tb2x${w}`,`Brant lutning 2×${w}, 3 hög`,`brant 2×${w}`,w,2,9);
for(const w of [1,2]) lut(`tm2x${w}`,`Brant lutning 2×${w}, 2 hög`,`2×${w}×2`,w,2,6);
for(const w of [1,2,3,4,8]) bit('tak',`n2x${w}`,`Taknock 2×${w}`,`nock 2×${w}`,w,2,3,g=>g.prisma('x',[[0,0],[0,L],[1,3*PL],[2,L],[2,0]],0,w));
bit('tak','ty2','Yttre takhörn 2×2','hörn ut',2,2,3,g=>{ const H=3*PL; g.skrov([[0,0,0],[2,0,0],[0,0,2],[2,0,2],[2,L,0],[0,L,2],[2,L,2],[0,H,0],[1,H,0],[0,H,1],[1,H,1]]).knopp(.5,.5,H); });
bit('tak','ti2','Inre takhörn 2×2','hörn in',2,2,3,g=>{ const H=3*PL,e=.003; g.prisma('x',[[0,0],[0,H],[1,H],[2,L],[2,0]],0,2); g.prisma('z',[[e,0],[e,H-e],[1,H-e],[2-e,L],[2-e,0]],e,2-e); g.knoppar(0,0,2,1,H).knopp(.5,1.5,H); });
for(const w of [1,2,4]) bit('tak',`ti2x${w}`,`Omvänd lutning 2×${w}`,`omvänd 2×${w}`,w,2,3,g=>{ const H=3*PL; g.prisma('x',[[0,0],[0,H],[2,H],[2,H-L*2],[1,0]],0,w); g.knoppar(0,0,w,2,H); });
for(const w of [1,2]) bit('tak',`ost${w}`,`Liten lutning 1×${w}`,`mini 1×${w}`,w,1,2,g=>g.prisma('x',[[0,0],[0,2*PL],[1,L],[1,0]],0,w));
for(const [d,w] of par('2x1 2x2 2x4 4x1 4x2 4x4')) bit('tak',`r${d}x${w}`,`Rundad lutning ${d}×${w}`,`rund ${d}×${w}`,w,d,d===4?5:3,g=>{ const H=(d===4?5:3)*PL,p=[[0,0]]; for(let i=0;i<=8;i++){ const a=Math.PI/2*(1-i/8); p.push([d*Math.cos(a),L+(H-L)*Math.sin(a)]); } p.push([d,0]); g.prisma('x',p,0,w); });
bit('tak','pyr2','Pyramid 2×2','pyramid 2',2,2,4,g=>g.skrov([[0,0,0],[2,0,0],[0,0,2],[2,0,2],[1,4*PL,1]]));
bit('tak','pyr4','Pyramid 4×4','pyramid 4',4,4,8,g=>g.skrov([[0,0,0],[4,0,0],[0,0,4],[4,0,4],[2,8*PL,2]]));
bit('tak','kil','Kilkloss 2×4','kil',2,4,3,g=>{ const H=3*PL; g.skrov([[0,0,0],[2,0,0],[0,H,0],[2,H,0],[0,0,1],[2,0,1],[0,H,1],[2,H,1],[.6,0,4],[1.4,0,4],[.6,.4,4],[1.4,.4,4]]).knoppar(0,0,2,1,H); });

/* Runda */
for(const n of [1,2,4,6]) bit('runda',`rk${n}`,`Rund kloss ${n}×${n}`,`kloss ${n}`,n,n,3,g=>{ g.cyl(n/2,n/2,0,n/2-.02,3*PL,n>2?28:18); rundknopp(g,n,3*PL); });
for(const n of [1,2,4,6,8]) bit('runda',`rp${n}`,`Rund platta ${n}×${n}`,`platta ${n}`,n,n,1,g=>{ g.cyl(n/2,n/2,0,n/2-.02,PL,n>2?28:18); rundknopp(g,n,PL); });
for(const n of [1,2,4]) bit('runda',`rs${n}`,`Rund slät ${n}×${n}`,`slät ${n}`,n,n,1,g=>g.cyl(n/2,n/2,0,n/2-.02,PL,n>2?28:18));
function rundknopp(g,n,y){ for(let x=0;x<n;x++)for(let z=0;z<n;z++)if(n===1||Math.hypot(x+.5-n/2,z+.5-n/2)+.3<n/2+.02)g.knopp(x+.5,z+.5,y); }
bit('runda','kon1','Kon 1×1','kon 1',1,1,3,g=>g.cyl(.5,.5,0,.48,3*PL,18,.3).knopp(.5,.5,3*PL-.01));
bit('runda','kon2','Kon 2×2','kon 2',2,2,6,g=>g.cyl(1,1,0,.98,6*PL,20,.45).knopp(1,1,6*PL));
bit('runda','kon4','Stor kon 4×4','kon 4',4,4,6,g=>g.cyl(2,2,0,1.98,6*PL,28,1).knoppar(1.5,1.5,1,1,6*PL));
bit('runda','spets2','Spets 2×2','spets 2',2,2,8,g=>g.svarv('y',1,1,[[0,0],[.98,0],[.98,.1],[0,8*PL]],20));
bit('runda','spets4','Spets 4×4','spets 4',4,4,12,g=>g.svarv('y',2,2,[[0,0],[1.98,0],[1.98,.1],[0,12*PL]],28));
for(const n of [2,4,6]) bit('runda',`kup${n}`,`Kupol ${n}×${n}`,`kupol ${n}`,n,n,Math.ceil(n/2/PL),g=>{ const p=[[0,0]]; for(let i=0;i<=8;i++){ const a=i/8*Math.PI/2; p.push([Math.max(0,(n/2-.02)*Math.cos(a)),(n/2-.02)*Math.sin(a)]); } g.svarv('y',n/2,n/2,p,n>2?28:18); });
for(const n of [1,2]) bit('runda',`boll${n}`,`Boll ${n}×${n}`,`boll ${n}`,n,n,n===1?3:5,g=>g.boll(n/2,n/2,n/2,n/2-.02,1,n>1?22:14));
const kvart=(n,t)=>[...bage(0,0,n,0,90,n*4),...(t?bage(0,0,t,90,0,n*3):[[0,0]])];
for(const n of [1,2,4]) bit('runda',`kv${n}`,`Kvartsrund kloss ${n}×${n}`,`kvart ${n}`,n,n,3,g=>{ g.prisma('y',kvart(n),0,3*PL); for(let x=0;x<n;x++)for(let z=0;z<n;z++)if(n===1?0:Math.hypot(x+.5,z+.5)+.3<=n)g.knopp(x+.5,z+.5,3*PL); if(n===1)g.svarv('y',.4,.4,[[.25,3*PL],[.25,3*PL+.19],[0,3*PL+.19]],12); });
bit('runda','ring2','Böjd kloss 2×2','böj 2',2,2,3,g=>{ g.prisma('y',kvart(2,1),0,3*PL); g.knopp(1.38,.52,3*PL).knopp(.52,1.38,3*PL); },[[0,0,0,1,3,1]]);
bit('runda','ring4','Böjd kloss 4×4','böj 4',4,4,3,g=>{ g.prisma('y',kvart(4,3),0,3*PL); for(const a of [9,33,57,81])g.knopp(3.5*Math.cos(a*Math.PI/180),3.5*Math.sin(a*Math.PI/180),3*PL); },[[0,0,0,2,3,2]]);
bit('runda','ror','Rör 1×1','rör',1,1,3,g=>g.svarv('y',.5,.5,[[.3,0],[.48,0],[.48,3*PL],[.3,3*PL],[.3,0]],18));
bit('runda','tunna','Tunna 2×2','tunna',2,2,5,g=>{ g.svarv('y',1,1,[[0,0],[.75,0],[.95,.6],[.95,1.4],[.75,2],[0,2]],20); g.fast('#4b5156').svarv('y',1,1,[[.9,.38],[.93,.38],[.97,.55],[.9,.55]],20).svarv('y',1,1,[[.9,1.45],[.97,1.45],[.93,1.62],[.9,1.62]],20); });

/* Bågar, pelare och staket */
const bag=(w,h,d=1)=>bit('bagar',`b${d}x${w}x${h/3}`,`Båge ${d}×${w}, ${h/3} hög`,`${d}×${w}×${h/3}`,w,d,h,g=>{ const H=h*PL,r=w/2-1,k=(H-PL)/r, p=[[0,0],[0,H],[w,H],[w,0],[w-1,0]]; for(let i=1;i<12;i++){ const a=i/12*Math.PI; p.push([w/2+r*Math.cos(a),r*k*Math.sin(a)]); } p.push([1,0]); g.prisma('z',p,0,d); g.knoppar(0,0,w,d,H); },[[1,0,0,w-2,Math.max(1,h-2),d]]);
bag(3,3); bag(4,3); bag(4,6); bag(6,3); bag(6,6); bag(8,6); bag(8,9); bag(12,9); bag(4,6,2); bag(6,6,2);
for(const h of [6,9,15]) bit('bagar',`pel${h/3}`,`Pelare, ${h/3} klossar hög`,`pelare ${h/3}`,1,1,h,g=>g.svarv('y',.5,.5,[[0,0],[.48,0],[.48,.25],[.32,.35],[.32,h*PL-.35],[.48,h*PL-.25],[.48,h*PL],[0,h*PL]],16).knopp(.5,.5,h*PL));
bit('bagar','stak','Staket 1×4','staket',4,1,4,g=>{ g.box(0,.3,.42,4,.15,.16).box(0,1,.42,4,.15,.16); for(let i=0;i<5;i++){ const x=.1+i*.85; g.prisma('z',[[x,0],[x+.4,0],[x+.4,1.3],[x+.2,1.58],[x,1.3]],.35,.65); } });
bit('bagar','racke','Räcke 1×4','räcke',4,1,3,g=>{ g.box(0,0,.35,4,.12,.3).box(0,1.05,.35,4,.15,.3); for(let i=0;i<8;i++)g.cyl(.25+i*.5,.5,.12,.07,.93,8); });
bit('bagar','jarn','Järnstaket 1×4×2','järn',4,1,7,g=>{ g.box(0,.2,.43,4,.14,.14).box(0,2,.43,4,.14,.14); for(let i=0;i<7;i++){ const x=.27+i*.577; g.cyl(x,.5,0,.07,2.4,8).svarv('y',x,.5,[[0,2.4],[.14,2.4],[0,2.79]],8); } });
bit('bagar','trappa','Trappa 4×4×2','trappa',4,4,6,g=>{ const p=[[0,0],[0,6*PL]]; for(let i=0;i<6;i++){ const z=(i+1)*4/6; p.push([z,(6-i)*PL]); if(i<5)p.push([z,(5-i)*PL]); } p.push([4,0]); g.prisma('x',p,0,4); });
bit('bagar','stege','Stege 1×2×4','stege',2,1,12,g=>{ g.box(.2,0,.4,.18,4.8,.2).box(1.62,0,.4,.18,4.8,.2); for(let i=0;i<7;i++)g.rulle('x',.5,.35+i*.68,.08,.3,1.7,8); });

/* Dörrar, fönster och paneler */
const ram=(g,w,H,t=.18,z=.3,d=.4)=>{ g.box(0,0,z,t,H,d).box(w-t,0,z,t,H,d).box(t,0,z,w-2*t,t,d).box(t,H-t,z,w-2*t,t,d); };
const topp=(g,w,H)=>g.knoppar(0,0,w,1,H);
for(const [w,h] of [[1,6],[2,6],[2,9],[3,6],[4,6],[4,9]]) bit('hus',`f${w}x${h/3}`,`Fönster, ${w} brett och ${h/3} högt`,`${w}×${h/3}`,w,1,h,g=>{ const H=h*PL; ram(g,w,H,.18,.1,.8); topp(g,w,H); if(w>1)g.box(w/2-.06,.18,.42,.12,H-.36,.16); g.box(.18,H/2-.06,.42,w-.36,.12,.16); g.glas().box(.18,.18,.46,w-.36,H-.36,.08); });
const dorr=(id,namn,kort,oppen,glas)=>bit('hus',id,namn,kort,3,oppen?3:1,12,g=>{ const H=12*PL; g.fast('#f7f7f4'); ram(g,3,H,.18,.1,.8); topp(g,3,H); g.farg();
  if(oppen){ g.box(.18,.18,.9,.14,H-.4,2.1).fast('#e7b11f').boll(.4,2.2,2.7,.12); }
  else{ if(glas){ ramd(g); g.glas().box(.6,.7,.47,1.8,H-1.4,.06).farg(); } else{ g.box(.18,.18,.42,2.64,H-.36,.16).box(.55,.6,.56,1.9,1.4,.06).box(.55,2.5,.56,1.9,1.6,.06); } g.fast('#e7b11f').boll(2.5,2.25,.7,.12); } },oppen?[[1,0,1,2,12,2]]:[]);
const ramd=g=>{ const H=12*PL; g.box(.18,.18,.42,.42,H-.36,.16).box(2.4,.18,.42,.42,H-.36,.16).box(.6,.18,.42,1.8,.52,.16).box(.6,H-.7,.42,1.8,.52,.16); };
dorr('dorr','Dörr','dörr'); dorr('dorrg','Glasdörr','glasdörr',false,true); dorr('dorro','Öppen dörr','öppen',true);
bit('hus','garage','Garageport 1×6×4','garage',6,1,12,g=>{ const H=12*PL; g.fast('#f7f7f4'); ram(g,6,H,.2,.1,.8); topp(g,6,H); g.farg(); for(let i=0;i<5;i++)g.box(.2,.2+i*.88,.4,5.6,.84,.2); });
bit('hus','port','Slottsport 1×4×4','slottsport',4,1,12,g=>{ const H=12*PL,p=[[0,0],[0,H],[4,H],[4,0],[3.5,0]]; for(let i=0;i<=10;i++){ const a=i/10*Math.PI; p.push([2+1.5*Math.cos(a),2.6+1.5*Math.sin(a)]); } p.push([.5,0]); g.prisma('z',p,0,1); g.knoppar(0,0,4,1,H); g.fast('#6d4526'); const q=[[.5,0],[3.5,0]]; for(let i=0;i<=10;i++){ const a=i/10*Math.PI; q.push([2+1.5*Math.cos(a),2.6+1.5*Math.sin(a)]); } g.prisma('z',q,.35,.65); g.fast('#3a3f44').box(.5,1,.3,3,.2,.4).box(.5,2.6,.3,3,.2,.4).box(1.95,0,.33,.1,4,.34); });
for(const [w,h] of [[2,3],[4,3],[2,9],[4,9],[6,15]]) bit('hus',`pan${w}x${h/3}`,`Tunn vägg, ${w} bred och ${h/3} hög`,`vägg ${w}×${h/3}`,w,1,h,g=>{ g.box(0,0,0,w,.15,1).box(0,.15,0,w,h*PL-.15,.2); if(h>3){ g.box(0,h*PL-.15,.2,w,.15,.8); topp(g,w,h*PL); } });
bit('hus','ruta','Stort skyltfönster 1×6×4','skyltfönster',6,1,12,g=>{ const H=12*PL; ram(g,6,H,.16,.1,.8); topp(g,6,H); g.glas().box(.16,.16,.46,5.68,H-.32,.08); });
bit('hus','lucka','Fönster med luckor och blomlåda','luckor',4,2,6,g=>{ const H=6*PL; g.fast('#f7f7f4').box(1,0,0,.15,H,1).box(2.85,0,0,.15,H,1).box(1.15,0,0,1.7,.15,1).box(1.15,H-.15,0,1.7,.15,1).box(1.94,.15,.4,.12,H-.3,.2); g.glas().box(1.15,.15,.46,1.7,H-.3,.08); g.farg().box(0,0,.8,1,H,.2).box(3,0,.8,1,H,.2).box(1,0,1,2,.4,.7); g.fast('#2f9a45'); for(let i=0;i<4;i++)g.boll(1.25+i*.5,.5,1.35,.22,1,8); g.fast('#ff6fa8'); for(let i=0;i<4;i++)g.boll(1.25+i*.5,.72,1.45,.12,1,8); });
bit('hus','skorsten','Skorsten 2×2','skorsten',2,2,8,g=>{ g.box(.1,0,.1,1.8,2.7,1.8).box(0,2.7,0,2,.3,2).fast('#25282c').box(.4,3,.4,1.2,.02,1.2); });

/* Hjul och fordon */
const dack=(g,x,y,z,r,b,falg)=>{ g.fast('#25282c').svarv('x',z,y,[[0,x],[r-.12,x],[r,x+.1],[r,x+b-.1],[r-.12,x+b],[0,x+b]],22); g.fast(falg||'#d7dde1').rulle('x',z,y,r*.55,x-.03,x+b+.03,14); g.fast('#7b858c').rulle('x',z,y,r*.16,x-.06,x+b+.06,8).farg(); };
bit('fordon','hjuls','Små hjul på axel','små',4,2,3,g=>{ dack(g,0,.6,1,.6,.8); dack(g,3.2,.6,1,.6,.8); g.box(1,.8,0,2,.4,2).box(1,.35,.6,2,.45,.8).knoppar(1,0,2,2,1.2); });
bit('fordon','hjulm','Mellanhjul på axel','mellan',4,2,5,g=>{ dack(g,0,1,1,.98,.9); dack(g,3.1,1,1,.98,.9); g.box(1,1.6,0,2,.4,2).box(1,.7,.65,2,.9,.7).knoppar(1,0,2,2,2); });
bit('fordon','hjulb','Stora hjul på axel','stora',6,4,8,g=>{ dack(g,0,1.6,2,1.6,1.6,'#f9c813'); dack(g,4.4,1.6,2,1.6,1.6,'#f9c813'); g.box(2,2.8,0,2,.4,4).box(2,1.2,1.5,2,1.6,1).knoppar(2,0,2,4,3.2); });
bit('fordon','hjul1','Ett hjul på fäste','ett hjul',2,2,5,g=>{ dack(g,0,1,1,.98,.9); g.box(1,.6,0,1,1.4,2).knoppar(1,0,1,2,2); });
bit('fordon','larv','Larvband 2×6','larvband',2,6,4,g=>{ const p=[...bage(5.25,.75,.73,-90,90,8),...bage(.75,.75,.73,90,270,8)]; g.fast('#2c3034').prisma('x',p,0,2); g.fast('#8c959b'); for(const z of [.75,2.25,3.75,5.25])g.rulle('x',z,.75,.45,-.04,2.04,12); g.farg().box(.5,1.48,1,1,.12,4).knoppar(.5,1,1,4,1.6); });
bit('fordon','flak','Skärm 2×4 med hjulhus','hjulhus',4,2,3,g=>{ const p=[[0,0],[0,1.2],[4,1.2],[4,0],[3.2,0]]; for(let i=1;i<10;i++){ const a=i/10*Math.PI; p.push([2+1.2*Math.cos(a),.95*Math.sin(a)]); } p.push([.8,0]); g.prisma('z',p,0,2); g.knoppar(0,0,4,2,1.2); });
for(const w of [2,4]) bit('fordon',`vind${w}`,`Vindruta 2×${w}`,`vindruta ${w}`,w,2,6,g=>{ const H=6*PL; g.box(0,0,0,w,.15,2); g.box(0,H-.15,0,w,.15,1).knoppar(0,0,w,1,H); g.glas().skrov([[0,.15,1.7],[w,.15,1.7],[0,.15,2],[w,.15,2],[0,H-.15,.7],[w,H-.15,.7],[0,H-.15,1],[w,H-.15,1]]); });
bit('fordon','huv','Cockpit 2×4','cockpit',2,4,4,g=>{ g.box(0,0,0,2,.2,4); g.glas('#8fdcff').skrov([[.05,.2,.1],[1.95,.2,.1],[.05,.2,3.9],[1.95,.2,3.9],[.4,1.55,.8],[1.6,1.55,.8],[.4,1.55,2.2],[1.6,1.55,2.2]]); });
bit('fordon','ratt','Ratt 1×2','ratt',2,1,3,g=>{ g.box(0,0,0,2,.4,1); g.fast('#25282c').skrov([[.9,.4,.6],[1.1,.4,.6],[.9,.4,.8],[1.1,.4,.8],[.9,1,.35],[1.1,1,.35],[.9,1,.5],[1.1,1,.5]]).rulle('z',1,.85,.33,.2,.36,16).fast('#c3cad0').rulle('z',1,.85,.12,.15,.2,10); });
bit('fordon','sate','Säte 2×2','säte',2,2,4,g=>g.box(.1,0,0,1.8,.5,2).box(.1,.5,0,1.8,1.1,.45));
bit('fordon','ljus','Strålkastare 1×1','lampa',1,1,3,g=>{ g.box(0,0,0,1,1.2,.85).knopp(.5,.5,1.2); g.fast('#fff6b8').rulle('z',.5,.6,.36,.85,1,14); });
bit('fordon','blinkers','Blåljus 1×2','blåljus',2,1,2,g=>{ g.box(0,0,0,2,.3,1); g.glas('#2f7dff').box(.1,.3,.15,.85,.48,.7).box(1.05,.3,.15,.85,.48,.7); });
bit('fordon','prop','Propeller 6 bred','propeller',6,1,4,g=>{ g.skrov([[.1,.6,.4],[.1,1.1,.55],[3,.65,.4],[3,1,.6],[.1,.6,.5],[.1,1.1,.65],[3,.65,.6],[3,1,.4]]).skrov([[5.9,1.1,.4],[5.9,.6,.55],[3,.65,.4],[3,1,.6],[5.9,1.1,.5],[5.9,.6,.65],[3,.65,.6],[3,1,.4]]); g.fast('#c3cad0').svarv('z',3,.83,[[0,0],[.4,0],[.4,.7],[0,1]],16); },[[0,0,0,2,4,1],[4,0,0,2,4,1]]);
bit('fordon','rotor','Helikopterrotor 8×8','rotor',8,8,2,g=>{ g.cyl(4,4,0,.4,.6,14); for(const a of [0,90,180,270]){ const c=Math.round(Math.cos(a*Math.PI/180)),s=Math.round(Math.sin(a*Math.PI/180)); const P=(l,b)=>[4+c*l-s*b,4+s*l+c*b]; g.prisma('y',[P(.3,-.25),P(3.95,-.3),P(3.95,.3),P(.3,.25)],.35,.5); } });
bit('fordon','jet','Jetmotor 2×3','jetmotor',2,3,5,g=>{ g.svarv('z',1,1,[[0,.4],[.6,.4],[.6,0],[.75,0],[.95,.7],[.95,2.7],[.8,3],[.6,3],[.6,2.6],[0,2.6]],20); g.box(.5,1.75,.5,1,.25,2).knoppar(.5,.5,1,2,2); g.fast('#ff9a26').rulle('z',1,1,.5,.3,.45,14); g.fast('#4b5156').svarv('z',1,1,[[0,2.6],[.35,2.6],[0,2.95]],12); });
bit('fordon','skrovfor','Båtstäv 4×4','båtstäv',4,4,3,g=>{ g.skrov([[0,1.2,0],[4,1.2,0],[.8,0,0],[3.2,0,0],[2,1.2,4],[1.6,0,2.4],[2.4,0,2.4],[0,1.2,1],[4,1.2,1]]); g.knoppar(0,0,4,1,1.2).knoppar(1,1,2,1,1.2); });
bit('fordon','segel','Segel med mast','segel',4,1,18,g=>{ g.fast('#7a4d2a').cyl(.5,.5,0,.14,7.1,10).rulle('x',.5,1.2,.09,.5,3.9,8); g.farg().prisma('z',[[.68,1.35],[3.8,1.35],[2.6,3.4],[.68,6.9]],.46,.54); });

/* Teknik */
const halbalk=w=>bit('teknik',`te${w}`,`Hålkloss 1×${w}`,`hål ${w}`,w,1,3,g=>{ g.box(0,0,.12,w,1.2,.76).box(0,0,0,w,.15,1).box(0,1.05,0,w,.15,1).knoppar(0,0,w,1,1.2); for(let i=1;i<Math.max(2,w);i++){ const x=w===1?.5:i; g.fast('#1e2226').rulle('z',x,.6,.27,.09,.91,14).farg(); g.svarv('z',x,.6,[[.27,.02],[.37,.02],[.37,.98],[.27,.98]],14); } });
[1,2,4,6,8,12].forEach(halbalk);
const kugg=(r,t)=>{ const p=[]; for(let i=0;i<t;i++)for(const [f,q] of [[-.28,r-.18],[-.14,r],[.14,r],[.28,r-.18]]){ const a=(i+f)/t*2*Math.PI; p.push([r+q*Math.cos(a),r+q*Math.sin(a)]); } return p; };
for(const [n,t,h,k] of [[2,10,5,'litet'],[3,16,8,'mellan'],[4,22,10,'stort']]) bit('teknik',`kugg${n}`,`Kugghjul ${k}, stående`,`kugg ${n}`,n,1,h,g=>{ const r=n/2; g.prisma('z',kugg(r,t),.3,.7); g.svarv('z',r,r,[[0,.1],[.4,.1],[.4,.9],[0,.9]],14).fast('#1e2226').box(r-.18,r-.06,.08,.36,.12,.84).box(r-.06,r-.18,.08,.12,.36,.84); });
for(const [n,t] of [[2,10],[4,22]]) bit('teknik',`kuggl${n}`,`Kugghjul liggande ${n}×${n}`,`liggande ${n}`,n,n,1,g=>{ g.prisma('y',kugg(n/2,t),.05,PL-.03); g.cyl(n/2,n/2,0,.42,PL,14).fast('#1e2226').box(n/2-.18,PL,n/2-.06,.36,.01,.12).box(n/2-.06,PL,n/2-.18,.12,.01,.36); });
bit('teknik','vrid2','Vridplatta 2×2','vridplatta',2,2,2,g=>g.box(0,0,0,2,.35,2).fast('#25282c').cyl(1,1,.35,.85,.1,20).farg().box(0,.45,0,2,.35,2).knoppar(0,0,2,2,.8));
bit('teknik','sida1','Kloss 1×1 med knopp på sidan','sidoknopp',1,1,3,g=>{ g.box(0,0,0,1,1.2,.85).knopp(.5,.5,1.2).svarv('z',.5,.6,[[.3,.8],[.3,1],[0,1]],12); });
for(const h of [6,12,18]) bit('teknik',`axel${h}`,`Stång, ${h/3} klossar hög`,`stång ${h/3}`,1,1,h,g=>g.cyl(.5,.5,0,.2,h*PL,12));
for(const w of [4,8]) bit('teknik',`ligg${w}`,`Liggande stång ${w}`,`liggande ${w}`,w,1,1,g=>g.rulle('x',.5,.2,.18,0,w,12));
bit('teknik','fjader','Fjäder','fjäder',1,1,6,g=>{ g.cyl(.5,.5,0,.4,.2,14).cyl(.5,.5,2.2,.4,.2,14).fast('#7b858c').cyl(.5,.5,.2,.13,2,10).farg(); for(let i=0;i<6;i++)g.svarv('y',.5,.5,[[.28,.35+i*.31],[.4,.35+i*.31],[.4,.5+i*.31],[.28,.5+i*.31],[.28,.35+i*.31]],14); });
bit('teknik','motor','Motor 2×4','motor',4,2,5,g=>{ g.box(0,0,0,4,1.2,2).fast('#5f686e').box(.2,1.2,.2,3.6,.4,1.6).fast('#c3cad0'); for(let i=0;i<4;i++)g.cyl(.65+i*.9,.55,1.6,.25,.38,10).cyl(.65+i*.9,1.45,1.6,.25,.38,10); });
bit('teknik','krok','Krok på kedja','krok',1,1,12,g=>{ g.box(.1,4.5,.1,.8,.3,.8).fast('#8c959b'); for(let i=0;i<8;i++)g.boll(.5,4.35-i*.4,.5,.15,1.3,8); g.fast('#c3cad0'); const p=[...bage(.5,.65,.5,180,420,12),...bage(.5,.65,.26,60,-180,10)]; g.prisma('z',p,.38,.62); g.box(.42,.9,.4,.16,.45,.2); });
bit('teknik','skarm','Datorskärm och panel 1×2','panel',2,1,3,g=>{ g.prisma('x',[[0,0],[0,1.2],[.35,1.2],[1,.3],[1,0]],0,2); g.fast('#1d2f45').skrov([[.15,1.07,.47],[1.85,1.07,.47],[.15,.5,.88],[1.85,.5,.88],[.15,1.03,.44],[1.85,1.03,.44],[.15,.46,.85],[1.85,.46,.85]]); g.fast('#5dff8a').boll(.5,.85,.66,.09,1,8).fast('#ff5b4d').boll(1,.85,.66,.09,1,8).fast('#ffd84a').boll(1.5,.85,.66,.09,1,8); });

/* Natur */
bit('natur','gran','Gran','gran',3,3,16,g=>{ g.fast('#6d4526').cyl(1.5,1.5,0,.3,1.2,10).farg(); for(const [r,y,h] of [[1.45,1,2.2],[1.15,2.4,2],[.8,3.8,2.5]])g.svarv('y',1.5,1.5,[[0,y],[r,y],[r,y+.12],[0,y+h]],9); });
bit('natur','trad','Lövträd','träd',4,4,16,g=>{ g.fast('#6d4526').cyl(2,2,0,.42,3.2,10,.3).farg(); g.boll(2,4.6,2,1.7,1,12).boll(1.1,3.7,1.5,1,1,10).boll(2.9,3.8,2.6,1,1,10).boll(2.4,3.6,1.1,.9,1,10); });
bit('natur','palm','Palm','palm',4,4,15,g=>{ g.fast('#a9794a'); for(let i=0;i<7;i++)g.cyl(2,2,i*.75,.3,.75,10,.24); g.farg(); for(let i=0;i<6;i++){ const a=i/6*2*Math.PI,c=Math.cos(a),s=Math.sin(a),P=(l,b,y)=>[2+c*l-s*b,y,2+s*l+c*b]; g.skrov([P(.05,0,5.2),P(1,-.35,5.75),P(1,.35,5.75),P(1,0,5.55),P(1.95,0,4.7)]); } g.fast('#6d4526').boll(2.25,5,2.2,.22,1,8).boll(1.75,5,2.1,.22,1,8); });
bit('natur','buske','Buske 2×2','buske',2,2,4,g=>g.boll(1,.82,1,.82,1,10).boll(.5,.5,.6,.48,1,8).boll(1.5,.5,1.4,.48,1,8));
bit('natur','hack','Häck 1×4','häck',4,1,4,g=>{ g.box(0,0,.05,4,1.45,.9); for(let i=0;i<7;i++)g.boll(.35+i*.55,1.35,.35+(i%2)*.3,.24,1,7); });
bit('natur','blomma','Blomma','blomma',1,1,4,g=>{ g.fast('#2f9a45').cyl(.5,.5,0,.07,1.1,7).skrov([[.5,.2,.5],[.95,.55,.4],[.95,.55,.6],[.7,.3,.5]]).farg(); for(let i=0;i<5;i++){ const a=i/5*2*Math.PI; g.boll(.5+.26*Math.cos(a),1.2,.5+.26*Math.sin(a),.2,.6,8); } g.fast('#ffd23c').boll(.5,1.28,.5,.17,.8,8); });
bit('natur','tulpaner','Blommor 2×2','rabatt',2,2,4,g=>{ g.fast('#5d3b22').box(0,0,0,2,.3,2); for(const [x,z] of [[.45,.45],[1.5,.5],[.5,1.5],[1.5,1.5],[1,1]]){ g.fast('#2f9a45').cyl(x,z,.3,.06,.7,6).farg().svarv('y',x,z,[[0,.95],[.2,1.1],[.24,1.45],[0,1.3]],8); } });
bit('natur','gras','Grästuva','gräs',1,1,3,g=>{ for(const [x,z,h,l] of [[.3,.3,.9,-.15],[.6,.35,1.15,.1],[.45,.65,1,0],[.75,.7,.75,.2]])g.skrov([[x-.1,0,z],[x+.1,0,z],[x,0,z+.12],[x+l,h,z]]); });
bit('natur','svamp','Svamp','svamp',1,1,3,g=>{ g.fast('#fff4e0').cyl(.5,.5,0,.18,.7,10).farg().svarv('y',.5,.5,[[0,.6],[.48,.6],[.4,.9],[.2,1.1],[0,1.15]],14).fast('#ffffff').boll(.7,.95,.62,.08,1,6).boll(.35,1,.6,.08,1,6).boll(.5,1.02,.25,.08,1,6); });
bit('natur','sten','Sten 2×2','sten',2,2,3,g=>g.skrov([[.1,0,.4],[.6,0,.05],[1.6,0,.1],[1.95,0,.9],[1.7,0,1.8],[.6,0,1.95],[.4,.8,.6],[1.2,1.15,.6],[1.6,.7,1.1],[.7,.95,1.4]]));
bit('natur','berg','Berg 4×4','berg',4,4,12,g=>g.skrov([[0,0,0],[4,0,0],[0,0,4],[4,0,4],[.3,1.5,.4],[3.6,1.8,.4],[1.6,4.8,1.2],[2.3,4.6,1.6],[3.4,1.2,3.5],[.7,2.6,2.6],[2.2,2.5,3.3]]));
bit('natur','eld','Eld','eld',1,1,4,g=>{ g.fast('#6d4526').rulle('x',.3,.14,.13,0,1,8).rulle('x',.7,.14,.13,0,1,8); g.fast('#ff7a1f').svarv('y',.5,.5,[[0,.2],[.38,.4],[.3,.8],[0,1.55]],8).fast('#ffd23c').svarv('y',.5,.68,[[0,.2],[.24,.35],[.16,.65],[0,1.05]],8); });
bit('natur','is','Kristall','kristall',1,1,5,g=>g.svarv('y',.5,.5,[[0,0],[.3,0],[.44,.7],[.3,1.4],[0,1.95]],6));

/* Hemma */
bit('hem','stol','Stol','stol',1,1,5,g=>{ for(const x of [.05,.8])for(const z of [.05,.8])g.box(x,0,z,.15,.6,.15); g.box(.05,.6,.05,.9,.18,.9).box(.05,.78,.05,.9,1.1,.15); });
bit('hem','bord','Bord 2×4','bord',4,2,4,g=>{ for(const x of [.15,3.6])for(const z of [.15,1.6])g.box(x,0,z,.25,1.35,.25); g.box(0,1.35,0,4,.25,2).knoppar(0,0,1,1,1.6).knoppar(3,1,1,1,1.6); });
bit('hem','soffa','Soffa 2×4','soffa',4,2,4,g=>g.box(0,.1,0,4,.6,2).box(0,.7,0,4,.85,.5).box(0,.7,.5,.4,.4,1.5).box(3.6,.7,.5,.4,.4,1.5).box(.45,.7,.55,1.5,.15,1.4).box(2.05,.7,.55,1.5,.15,1.4));
bit('hem','sang','Säng 2×4','säng',2,4,4,g=>{ g.fast('#8a5a34').box(0,0,0,2,1.5,.2).box(0,0,.2,2,.4,3.8).box(0,0,3.85,2,.8,.15).fast('#ffffff').box(.1,.4,.2,1.8,.3,3.65).box(.3,.7,.35,1.4,.2,.75).farg().box(.05,.45,1.5,1.9,.32,2.35); });
bit('hem','lampa','Golvlampa','golvlampa',1,1,8,g=>{ g.fast('#5f686e').cyl(.5,.5,0,.38,.12,14).cyl(.5,.5,.12,.06,2.2,8).fast('#fff6b8').boll(.5,2.4,.5,.22,1,10).farg().svarv('y',.5,.5,[[.44,2.1],[.48,2.1],[.28,3],[.24,3],[.44,2.1]],16); });
bit('hem','gatlykta','Gatlykta','gatlykta',1,1,14,g=>{ g.svarv('y',.5,.5,[[0,0],[.4,0],[.3,.35],[.1,.6],[.1,4.2],[.3,4.3],[0,4.3]],12).fast('#fff27a').cyl(.5,.5,4.3,.26,.8,8,.36).farg().svarv('y',.5,.5,[[0,5.1],[.46,5.1],[0,5.55]],8); });
bit('hem','tv','TV','tv',3,1,6,g=>{ g.box(.8,0,.2,1.4,.15,.6).box(1.35,.15,.4,.3,.4,.2).box(0,.5,.35,3,1.8,.3).fast('#4bb8ff').box(.12,.62,.65,2.76,1.56,.02).fast('#ffd23c').boll(2.3,1.8,.62,.2,1,10).fast('#3faf4e').skrov([[.12,.62,.66],[2.88,.62,.66],[1.2,1.2,.66],[.12,.62,.69],[2.88,.62,.69],[1.2,1.2,.69]]); });
bit('hem','bokhylla','Bokhylla','bokhylla',2,1,10,g=>{ g.box(0,0,0,.12,4,1).box(1.88,0,0,.12,4,1).box(.12,0,0,1.76,4,.1); for(let i=0;i<4;i++)g.box(.12,i*1.3,.1,1.76,.1,.9); const c=['#d3202a','#1c62c4','#f9c813','#259a43','#7440a8','#f47b20']; for(let r=0;r<3;r++)for(let i=0;i<6;i++)if((i+r*2)%7!==5)g.fast(c[(i*5+r)%6]).box(.17+i*.28,.1+r*1.3,.2,.24,.75+((i*3+r)%3)*.12,.65); });
bit('hem','spis','Spis','spis',2,2,5,g=>{ g.box(0,0,0,2,2,1.95).fast('#25282c').box(.2,.3,1.95,1.6,1,.04); for(const x of [.5,1.5])for(const z of [.5,1.4])g.cyl(x,z,2,.32,.03,14); g.fast('#c3cad0').box(.3,1.42,1.95,1.4,.1,.05); });
bit('hem','kyl','Kylskåp','kylskåp',2,2,10,g=>{ g.box(0,0,0,2,3.98,1.75).box(.02,0,1.77,1.96,2.45,.2).box(.02,2.5,1.77,1.96,1.45,.2).fast('#7b858c').box(.2,1.3,1.96,.12,.9,.04).box(.2,2.7,1.96,.12,.8,.04); });
bit('hem','badkar','Badkar 2×4','badkar',4,2,3,g=>{ g.box(0,0,0,4,.25,2).box(0,.25,0,4,.9,.2).box(0,.25,1.8,4,.9,.2).box(0,.25,.2,.2,.9,1.6).box(3.8,.25,.2,.2,.9,1.6).fast('#7fd3ff').box(.2,.25,.2,3.6,.6,1.6).fast('#ffffff'); for(const [x,z,r] of [[.8,.7,.25],[1.2,1.1,.3],[1.7,.7,.2],[.7,1.3,.2]])g.boll(x,.85,z,r,1,9); });
bit('hem','toa','Toalett','toalett',1,2,5,g=>{ g.box(.05,.7,0,.9,1.2,.55).cyl(.5,1.15,0,.3,.6,14,.42).cyl(.5,1.15,.6,.48,.2,16).fast('#7fd3ff').cyl(.5,1.15,.8,.3,.02,14); });
bit('hem','kruka','Krukväxt','krukväxt',1,1,5,g=>{ g.svarv('y',.5,.5,[[0,0],[.26,0],[.4,.65],[0,.65]],14).fast('#2f9a45'); for(let i=0;i<5;i++){ const a=i*1.256,c=Math.cos(a),s=Math.sin(a); g.skrov([[.5,.6,.5],[.5+c*.25-s*.12,1.3,.5+s*.25+c*.12],[.5+c*.25+s*.12,1.3,.5+s*.25-c*.12],[.5+c*.46,1.9,.5+s*.46],[.5+c*.18,1.2,.5+s*.18]]); } });
bit('hem','tarta','Tårta 2×2','tårta',2,2,4,g=>{ g.cyl(1,1,0,.95,.55,20).fast('#fffaf0').cyl(1,1,.55,.95,.12,20).farg().cyl(1,1,.67,.6,.4,18); for(let i=0;i<4;i++){ const a=i*1.57+.78; g.fast('#79c4ee').cyl(1+.35*Math.cos(a),1+.35*Math.sin(a),1.07,.05,.3,6).fast('#ffb52e').boll(1+.35*Math.cos(a),1.43,1+.35*Math.sin(a),.07,1.4,6); } });
bit('hem','paket','Present','present',1,1,3,g=>g.box(.04,0,.04,.92,.95,.92).fast('#ffd23c').box(.4,0,.02,.2,.97,.96).box(.02,0,.4,.96,.98,.2).boll(.35,1.05,.5,.15,.7,8).boll(.65,1.05,.5,.15,.7,8));

/* Figurer och djur, egna kantiga små filurer */
const ogon=(g,x1,x2,y,z,r=.07)=>g.fast('#1c1f22').boll(x1,y,z,r,1,8).boll(x2,y,z,r,1,8);
const person=(id,namn,o)=>bit('figurer',id,namn,o.kort,2,1,8,g=>{
  g.fast(o.byx||'#2c4a78').box(.52,0,.28,.42,1,.46).box(1.06,0,.28,.42,1,.46);
  g.farg().skrov([[.45,1,.22],[1.55,1,.22],[.45,1,.78],[1.55,1,.78],[.55,1.95,.25],[1.45,1.95,.25],[.55,1.95,.75],[1.45,1.95,.75]]);
  g.box(.16,1.15,.35,.28,.8,.32).box(1.56,1.15,.35,.28,.8,.32);
  g.fast(o.hud).box(.18,.95,.37,.24,.2,.28).box(1.58,.95,.37,.24,.2,.28).box(.62,1.95,.15,.76,.75,.7);
  ogon(g,.83,1.17,2.4,.86); g.fast('#b34a3c').box(.88,2.12,.84,.24,.06,.03);
  if(o.har){ g.fast(o.har).box(.57,2.62,.1,.86,.25,.78).box(.57,2.1,.08,.86,.55,.2); if(o.lang)g.box(.52,1.5,.06,.96,1.2,.2); }
  if(o.extra)o.extra(g);
});
person('flicka','Flicka',{kort:'flicka',hud:'#f1bd93',har:'#7a3f1c',lang:true,byx:'#7440a8'});
person('pojke','Pojke',{kort:'pojke',hud:'#c98a5b',har:'#2a1c14'});
person('mormor','Mormor',{kort:'mormor',hud:'#f6cfae',har:'#d9dde0',byx:'#6d4a6d',extra:g=>g.fast('#d9dde0').boll(1,2.98,.4,.2,.9,10)});
person('riddare','Riddare',{kort:'riddare',hud:'#f1bd93',byx:'#8c959b',extra:g=>g.fast('#a9b1b6').box(.55,2.5,.08,.9,.4,.84).box(.55,1.95,.08,.9,.55,.3).box(.96,2.2,.84,.08,.35,.08).fast('#d3202a').boll(1,3.02,.4,.15,1,8).fast('#c3cad0').box(1.64,1.1,.75,.1,1.6,.1).fast('#6d4526').box(1.55,1.02,.65,.3,.1,.28)});
person('astro','Astronaut',{kort:'astronaut',hud:'#f1bd93',byx:'#e9edf0',extra:g=>g.fast('#e9edf0').box(.55,1.2,-.0,.9,.9,.22).glas('#8fdcff').boll(1,2.42,.5,.49,1,16)});
person('pirat','Pirat',{kort:'pirat',hud:'#e0a878',har:'#25282c',extra:g=>g.fast('#25282c').prisma('z',[[.35,2.75],[1.65,2.75],[1.3,3.15],[.7,3.15]],.1,.9).box(1.08,2.32,.85,.2,.18,.04)});
bit('figurer','robot','Robot','robot',2,1,8,g=>{ g.fast('#5f686e').cyl(.7,.5,0,.18,.7,10).cyl(1.3,.5,0,.18,.7,10).farg().box(.4,.7,.12,1.2,1.1,.76).box(.55,1.95,.15,.9,.75,.7).fast('#5f686e').cyl(1,.5,1.8,.2,.15,10).cyl(1,.5,2.7,.05,.3,6).rulle('x',.5,1.4,.13,.05,1.95,8).fast('#ff5b4d').boll(1,3.05,.5,.11,1,8).fast('#7ae4ff').boll(.82,2.4,.84,.13,1,10).boll(1.18,2.4,.84,.13,1,10).fast('#ffd23c').box(.65,1.05,.88,.7,.4,.03); });
bit('figurer','spoke','Spöke','spöke',1,1,6,g=>{ g.svarv('y',.5,.5,[[0,0],[.46,0],[.38,.7],[.38,1.6],[.28,1.95],[.12,2.1],[0,2.15]],14); ogon(g,.38,.62,1.6,.86,.08); g.boll(.5,1.3,.87,.08,1.4,8); });
const djur=(id,namn,o)=>bit('figurer',id,namn,namn.toLowerCase(),1,o.d||2,o.h||5,g=>{ const D=o.d||2,b=o.ben||.45,k=o.kropp||.65,y=b+k;
  g.farg(); for(const x of [.12,.63])for(const z of [.15,D-1.05])g.box(x,0,z,.25,b,.25);
  g.box(.1,b,.1,.8,k,D-.85); const hz=D-.85,hy=y+(o.hals||-.25); if(o.hals)g.skrov([[.28,y-.4,hz-.35],[.72,y-.4,hz-.35],[.28,y-.4,hz+.05],[.72,y-.4,hz+.05],[.28,hy+.2,hz-.05],[.72,hy+.2,hz-.05],[.28,hy+.2,hz+.3],[.72,hy+.2,hz+.3]]);
  g.box(.14,hy,hz-.05,.72,.62,.6); o.extra(g,hy,hz,y,D); ogon(g,.3,.7,hy+.4,hz+.56); });
const nos=(g,c,hy,hz,l=.2)=>g.fast(c).box(.3,hy+.05,hz+.55,.4,.25,l);
const spets=(g,x,y,z,h,r=.13)=>g.skrov([[x-r,y,z-.06],[x+r,y,z-.06],[x-r,y,z+.08],[x+r,y,z+.08],[x,y+h,z]]);
djur('hund','Hund',{extra:(g,hy,hz,y)=>{ g.box(.02,hy+.1,hz+.05,.14,.5,.28).box(.84,hy+.1,hz+.05,.14,.5,.28).skrov([[.42,y-.1,.1],[.58,y-.1,.1],[.42,y,.25],[.58,y,.25],[.5,y+.5,0]]); nos(g,'#fff4e0',hy,hz,.28); g.fast('#1c1f22').box(.42,hy+.22,hz+.82,.16,.1,.03); }});
djur('katt','Katt',{ben:.4,kropp:.5,extra:(g,hy,hz,y)=>{ spets(g,.27,hy+.62,hz+.2,.28); spets(g,.73,hy+.62,hz+.2,.28); g.box(.42,y-.1,.02,.16,.8,.16); nos(g,'#ffd9e2',hy,hz,.06); }});
djur('kanin','Kanin',{ben:.2,kropp:.55,extra:(g,hy,hz,y)=>{ g.box(.22,hy+.62,hz+.1,.18,.7,.14).box(.6,hy+.62,hz+.1,.18,.7,.14); nos(g,'#ff9fb8',hy,hz,.06); g.fast('#ffffff').boll(.5,.55,.2,.2,1,8); }});
djur('gris','Gris',{h:4,ben:.25,kropp:.75,extra:(g,hy,hz)=>{ spets(g,.25,hy+.6,hz+.3,.2); spets(g,.75,hy+.6,hz+.3,.2); nos(g,'#e77f97',hy,hz,.15); }});
djur('ko','Ko',{d:3,h:6,ben:.6,kropp:.85,extra:(g,hy,hz,y)=>{ nos(g,'#ffc4cf',hy,hz,.12); g.fast('#25282c').box(.08,y-.6,.5,.84,.45,.5).box(.08,y-.35,1.3,.84,.37,.4).fast('#efe3c4'); spets(g,.2,hy+.62,hz+.2,.25,.08); spets(g,.8,hy+.62,hz+.2,.25,.08); }});
djur('hast','Häst',{d:3,h:8,ben:.95,kropp:.8,hals:.4,extra:(g,hy,hz,y)=>{ g.box(.25,hy,hz+.5,.5,.42,.34); spets(g,.3,hy+.6,hz+.1,.22,.08); spets(g,.7,hy+.6,hz+.1,.22,.08); g.fast('#3c2415').box(.42,y-.1,hz-.3,.16,hy-y+.75,.24).box(.4,y-.9,.0,.2,.85,.12); }});
bit('figurer','enhorn','Enhörning','enhörning',1,3,9,g=>{ for(const x of [.12,.63])for(const z of [.15,1.95])g.box(x,0,z,.25,.95,.25); g.box(.1,.95,.1,.8,.8,2.15).box(.28,1.6,1.9,.44,.8,.4).box(.14,2.15,2.1,.72,.62,.6).box(.25,2.15,2.65,.5,.42,.33); ogon(g,.3,.7,2.55,2.71); g.fast('#ff8ad0').box(.42,1.65,1.75,.16,1.2,.24).fast('#9a7bff').box(.4,.85,0,.2,.85,.12).fast('#ffd23c').svarv('y',.5,2.45,[[0,2.77],[.1,2.77],[0,3.5]],8); });
bit('figurer','anka','Anka','anka',1,2,4,g=>{ g.skrov([[.2,0,.4],[.8,0,.4],[.2,0,1.4],[.8,0,1.4],[.05,.4,.3],[.95,.4,.3],[.05,.4,1.5],[.95,.4,1.5],[.2,.75,.4],[.8,.75,.4],[.2,.7,1.4],[.8,.7,1.4],[.5,1,.02]]).boll(.5,1.1,1.35,.38,1,12); ogon(g,.33,.67,1.22,1.66,.06); g.fast('#f47b20').box(.32,.95,1.65,.36,.12,.3); });
bit('figurer','dino','Dinosaurie','dino',2,4,11,g=>{ g.box(.35,0,1.4,.45,1.2,.7).box(1.2,0,1.4,.45,1.2,.7).skrov([[.35,1,.9],[1.65,1,.9],[.35,2.2,1],[1.65,2.2,1],[.45,1.3,2.4],[1.55,1.3,2.4],[.5,2.9,2.1],[1.5,2.9,2.1]]).skrov([[.5,1.1,1],[1.5,1.1,1],[.5,2,1],[1.5,2,1],[1,1.7,0]]).box(.5,2.8,1.9,1,1.1,1.1).box(.55,3.1,2.95,.9,.7,.9).box(.6,2.8,2.95,.8,.2,.75).box(.4,1.8,2.3,.18,.18,.6).box(1.42,1.8,2.3,.18,.18,.6); ogon(g,.62,1.38,3.72,3,.1); g.fast('#ffffff'); for(let i=0;i<4;i++)spets(g,.65+i*.23,3,3.8,.12,.06); g.fast('#f9c813'); for(let i=0;i<4;i++)spets(g,1,2.1+i*.55+(i>2?.15:0),1+i*.33,.4,.12); });
bit('figurer','fisk','Fisk','fisk',1,2,3,g=>{ g.skrov([[.5,.15,1.5],[.5,.95,1.4],[.25,.55,1.3],[.75,.55,1.3],[.5,.55,1.95],[.5,.55,.45]]).skrov([[.44,.55,.6],[.56,.55,.6],[.5,1.05,.05],[.5,.1,.05]]); ogon(g,.33,.67,.65,1.55,.07); });

/* Slott, rymd och annat skoj */
const flagg=g=>g.fast('#7b858c').cyl(.5,.5,0,.09,4.7,8).fast('#ffd23c').boll(.5,4.72,.5,.13,.8,8).farg();
bit('skoj','flagga','Flagga','flagga',3,1,12,g=>{ flagg(g); g.prisma('z',[[.59,3],[2.9,3],[2.4,3.75],[2.9,4.5],[.59,4.5]],.46,.54); });
bit('skoj','vimpel','Vimpel','vimpel',3,1,12,g=>{ flagg(g); g.prisma('z',[[.59,3.2],[2.9,3.85],[.59,4.5]],.46,.54); });
bit('skoj','krona','Krona','krona',2,2,4,g=>{ g.svarv('y',1,1,[[.75,0],[.9,0],[.9,.55],[.75,.55],[.75,0]],20); for(let i=0;i<6;i++){ const a=i/6*2*Math.PI,x=1+.82*Math.cos(a),z=1+.82*Math.sin(a); g.svarv('y',x,z,[[0,.5],[.2,.5],[0,1.3]],6).fast(i%2?'#d3202a':'#1c62c4').boll(x,1.35,z,.13,1,8).farg(); } });
bit('skoj','kista','Skattkista','skattkista',2,1,5,g=>{ g.box(0,0,0,2,.8,1); g.fast('#ffd23c'); for(const [x,z] of [[.4,.4],[.9,.6],[1.4,.45],[1.7,.65],[.65,.7],[1.15,.35]])g.boll(x,.82,z,.2,.6,8); g.farg().box(0,.8,0,2,1,.25).fast('#5f686e').box(.3,0,.98,.15,.82,.04).box(1.55,0,.98,.15,.82,.04).fast('#ffd23c').box(.85,.5,.98,.3,.3,.05); });
bit('skoj','krenel','Tornkrans 1×4','tornkrans',4,1,6,g=>g.box(0,0,0,4,1.2,1).box(0,1.2,0,1,1.2,1).box(3,1.2,0,1,1.2,1).box(1.5,1.2,0,1,1.2,1).knopp(.5,.5,2.4).knopp(2,.5,2.4).knopp(3.5,.5,2.4));
bit('skoj','torn','Tornkloss 2×2×3 med glugg','torn',2,2,9,g=>g.box(0,0,0,2,3.6,2).knoppar(0,0,2,2,3.6).fast('#25282c').box(.8,1,2,.4,1.6,.02).box(.5,1.6,2,1,.4,.021));
bit('skoj','kanon','Kanon','kanon',2,3,4,g=>{ g.fast('#6d4526').box(.5,.3,0,1,.4,2); g.rulle('x',1,.5,.5,.2,.45,14).rulle('x',1,.5,.5,1.55,1.8,14).farg().svarv('z',1,1.05,[[0,.1],[.35,.2],[.45,.5],[.36,2.7],[.44,2.75],[.44,3],[.25,3],[.25,2.6],[0,2.6]],16); });
bit('skoj','fackla','Fackla','fackla',1,1,6,g=>{ g.fast('#6d4526').cyl(.5,.5,0,.12,1.4,8,.18).farg().cyl(.5,.5,1.4,.3,.2,12).fast('#ff7a1f').svarv('y',.5,.5,[[0,1.6],[.24,1.75],[0,2.39]],8); });
bit('skoj','sol','Solpanel 2×4','solpanel',4,2,1,g=>{ g.box(0,0,0,4,.3,2).fast('#1b3f8c'); for(let i=0;i<4;i++)for(let j=0;j<2;j++)g.box(.08+i*.98,.3,.08+j*.94,.9,.03,.88); });
bit('skoj','parabol','Parabol 4×4','parabol',4,4,8,g=>{ g.cyl(2,2,0,.6,.4,14).cyl(2,2,.4,.2,1,10).svarv('y',2,2,[[0,1.3],[.9,1.5],[1.9,2.4],[1.8,2.5],[.85,1.65],[0,1.5]],24).fast('#d3202a').cyl(2,2,1.5,.05,1.4,6).boll(2,2.95,2,.18,1,8); });
bit('skoj','antenn','Antenn','antenn',1,1,8,g=>g.svarv('y',.5,.5,[[0,0],[.35,0],[.15,.3],[.06,.5],[.06,2.9],[0,2.9]],10).fast('#ff5b4d').boll(.5,2.98,.5,.17,1,10));
bit('skoj','raketm','Raketmotor 2×2','raketmotor',2,2,5,g=>g.svarv('y',1,1,[[.6,0],[.9,0],[.5,1.2],[.75,1.3],[.75,2],[0,2]],20).knopp(1,1,2).fast('#ff7a1f').svarv('y',1,1,[[0,.1],[.6,.1],[.4,.9],[0,.9]],16));
bit('skoj','fena','Raketfena 3×1×4','fena',1,3,12,g=>g.prisma('x',[[0,0],[0,4.8],[.4,4.8],[3,1.2],[3,0],[2.4,0],[1.6,.9],[.8,.9],[.8,0]],.3,.7));
bit('skoj','ufo','Rymdkupol 4×4','rymdkupol',4,4,6,g=>{ g.svarv('y',2,2,[[0,0],[1.2,0],[1.98,.4],[1.98,.55],[0,.7]],28); g.glas('#8fdcff').svarv('y',2,2,[[1.4,.65],[1.35,1.2],[1.05,1.75],[.55,2.1],[0,2.2]],24); });
bit('skoj','skylt','Skylt','skylt',3,1,8,g=>g.fast('#6d4526').box(1.4,0,.35,.2,1.6,.2).farg().box(0,1.5,.55,3,1.6,.2).fast('#ffffff').box(.4,2.5,.75,2.2,.16,.02).box(.4,2.1,.75,1.6,.16,.02));
bit('skoj','trafik','Trafikljus','trafikljus',1,1,14,g=>g.fast('#5f686e').cyl(.5,.5,0,.35,.15,12).cyl(.5,.5,.15,.09,3,8).fast('#25282c').box(.15,3.1,.2,.7,2.3,.6).fast('#ff3838').boll(.5,5,.8,.22,1,10).fast('#ffc21a').boll(.5,4.25,.8,.22,1,10).fast('#35d45c').boll(.5,3.5,.8,.22,1,10));

/* ---------- exempelbyggen: [bit, färg, x, y, z, vridning] ---------- */
const F={}; FARGER.forEach((f,i)=>F[f.namn]=i);
function hus(){
  const b=[],p=(id,f,x,y,z,r=0)=>b.push([id,F[f],x+11,y,z+11,r]);
  for(const y of [0,3,6,9]){
    p('k1x3','Ljusgul',0,y,7);
    if(y===3||y===6){ p('k1x1','Ljusgul',6,y,7); p('k1x1','Ljusgul',9,y,7); p('k1x3','Ljusgul',0,y,0); p('k1x3','Ljusgul',7,y,0); }
    else{ p('k1x4','Ljusgul',6,y,7); p('k1x10','Ljusgul',0,y,0); }
    p('k1x6','Ljusgul',0,y,1,1); p('k1x6','Ljusgul',9,y,1,1);
  }
  p('dorr','Blå',3,0,7); p('f2x2','Vit',7,3,7); p('f4x2','Vit',3,3,0);
  for(const [y,z] of [[12,6],[15,5],[18,4]]){ p('t2x8','Röd',0,y,z); p('t2x2','Röd',8,y,z); p('t2x8','Röd',2,y,6-z,2); p('t2x2','Röd',0,y,6-z,2); }
  p('n2x8','Röd',0,21,3); p('n2x2','Röd',8,21,3);
  for(const x of [0,9]){ p('k1x4','Ljusgul',x,12,2,1); p('k1x2','Ljusgul',x,15,3,1); }
  p('s2x3','Ljusgrå',3,0,8); p('s2x3','Ljusgrå',3,0,10); p('flicka','Cerise',3,1,10); p('hund','Ljusbrun',7,0,10);
  p('trad','Grön',12,0,4); p('buske','Mörkgrön',0,0,8); for(const x of [-6,-2,6])p('stak','Vit',x,0,12); p('blomma','Röd',6,0,8); p('blomma','Lila',8,0,8);
  return b;
}
function bil(){
  const b=[],p=(id,f,x,y,z,r=0)=>b.push([id,F[f],x+14,y,z+11,r]);
  p('hjulm','Svart',0,0,1); p('hjulm','Svart',0,0,6); p('p4x8','Mörkgrå',0,5,1,1);
  p('k2x4','Röd',0,6,7); p('k1x4','Röd',0,6,1); p('k1x4','Röd',0,9,1); p('k2x2','Röd',1,9,7); p('t2x1','Röd',0,9,7); p('t2x1','Röd',3,9,7);
  p('vind4','Röd',0,6,5); p('ratt','Svart',1,6,4,2); p('sate','Sand',1,6,2); p('s1x4','Svart',0,12,1);
  p('k1x4','Röd',0,3,9); p('ljus','Vit',0,6,9); p('ljus','Vit',3,6,9); p('galler','Silver',1,6,9);
  p('s4x4','Mörkgrå',-9,0,3); p('pojke','Grön',-8,1,4); p('trafik','Svart',-5,0,9);
  return b;
}
function raket(){
  const b=[],p=(id,f,x,y,z,r=0)=>b.push([id,F[f],x+14,y,z+14,r]);
  p('raketm','Silver',1,0,1); p('rk4','Vit',0,5,0); p('rk4','Vit',0,8,0); p('rk4','Röd',0,11,0); p('rk4','Vit',0,14,0); p('rk4','Klarblå',0,17,0); p('rk4','Vit',0,20,0); p('rp4','Röd',0,23,0); p('kon4','Röd',0,24,0); p('antenn','Silver',1,30,1);
  p('fena','Blå',1,0,4,0); p('fena','Blå',2,0,-3,2); p('fena','Blå',4,0,2,3); p('fena','Blå',-3,0,1,1);
  p('astro','Vit',7,0,6); p('robot','Orange',-5,0,6); p('sten','Ljusgrå',9,0,-4); p('flagga','Lila',-7,0,-3); p('ufo','Lime',-9,0,1);
  return b;
}
function slott(){
  const b=[],p=(id,f,x,y,z,r=0)=>b.push([id,F[f],x+9,y,z+9,r]);
  for(const [x,z] of [[0,0],[12,0],[0,12],[12,12]]){ for(const y of [0,9])p('torn','Ljusgrå',x,y,z,z?0:2); p('spets2','Blå',x,18,z); }
  for(const [x,z] of [[2,0],[7,0]])for(const y of [0,3,6])p('k1x'+(x<7?'4':'4'),'Ljusgrå',x,y,z);
  for(const y of [0,3,6]){ p('k1x1','Ljusgrå',6,y,0); p('k1x1','Ljusgrå',11,y,0); p('k1x10','Ljusgrå',0,y,2,1); p('k1x10','Ljusgrå',13,y,2,1); }
  for(const y of [0,3,6,9]){ p('k1x3','Ljusgrå',2,y,13); p('k1x3','Ljusgrå',9,y,13); }
  p('port','Ljusgrå',5,0,13); p('krenel','Ljusgrå',5,12,13); p('k1x3','Mörkgrå',2,12,13); p('k1x3','Mörkgrå',9,12,13);
  p('krenel','Ljusgrå',0,9,2,1); p('krenel','Ljusgrå',0,9,7,1); p('krenel','Ljusgrå',13,9,2,1); p('krenel','Ljusgrå',13,9,7,1); p('krenel','Ljusgrå',2,9,0); p('krenel','Ljusgrå',7,9,0);
  p('riddare','Röd',2,0,15); p('riddare','Blå',10,0,15); p('enhorn','Vit',5,0,6); p('kista','Brun',9,0,4); p('krona','Guld',6,0,3); p('vimpel','Röd',7,18,13);
  return b;
}
window.Bitar={PL,Rit,FARGER,KATEGORIER,BITAR,BIT,EXEMPEL:[{namn:'Huset',ikon:'🏠',und:'gras',b:hus()},{namn:'Sportbilen',ikon:'🚗',und:'gra',b:bil()},{namn:'Raketen',ikon:'🚀',und:'mane',b:raket()},{namn:'Slottet',ikon:'🏰',und:'gras',b:slott()}]};
})();
