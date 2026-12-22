// Kontrollerar att äventyrsbanorna i hojhoppet.html går att klara, även när man måste vända.
// En datorförare följer en rutt i etapper och provar olika farter på varje etapp (backar om det går fel).
// Kör: node verktyg/hojhoppet-aventyr.mjs [bana-id] [--latt]
// Talen efter varje etapp är hur många av de provade körsätten som lyckades. Par ≈ tiden × 1,6.
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../hojhoppet.html',import.meta.url),'utf8');
const pure=src.split('/*PURE-START*/')[1].split('/*PURE-END*/')[0];
const {LEVELS,buildLevel,makeBike,stepBike,turnBike,surfaceY,PH}=new Function(pure+';return {LEVELS,buildLevel,makeBike,stepBike,turnBike,surfaceY,PH};')();
const HALF=process.argv.includes('--latt')?PH.EASYHALF:PH.HALF;
// etapp: [riktning, x att passera, lägsta höjd, högsta höjd, 1 = bromsa in före vändning]   ['hiss', riktning, x att stanna på, höjd att vänta på]
const RUTT={
 'a-studs':[[1,430,0,20],[1,900,100,130],[1,1350,-5,20],[1,1850,120,150],[1,2480,230,260],[1,3190,-5,20]],
 'a-vand':[[1,1200,-5,50],[1,2100,-5,20,1],[-1,1500,30,150],[-1,210,140,170]],
 'a-zick':[[1,1320,-5,20,1],[-1,800,20,140],[-1,-50,130,160,1],[1,400,150,280],[1,1320,270,300,1],[-1,800,300,420],[-1,0,410,440]],
 'a-boll':[[1,540,-5,20],[1,1560,-5,20],[1,2100,-5,20],[1,2680,-5,20],[1,3100,-5,20],[1,3950,140,170],[1,4500,-5,20]],
 'a-loop':[[1,400,-5,20],[1,1200,-5,20],[1,1700,-5,20],[1,2500,-5,20],[1,2985,-5,20,1],[-1,2650,-5,20],[-1,1800,-5,20],[-1,1470,-5,20]],
 'a-hiss':[[1,500,-5,20],['hiss',1,760,250],[1,1200,250,280],[1,2300,-5,20],[1,2715,-5,20,1],[-1,2350,-5,20],['hiss',-1,2140,405],[-1,1700,410,440],[-1,1130,410,440]],
 'a-ras':[[1,400,-5,20],[1,1400,-5,20],[1,2050,80,110],[1,3050,-5,20],[1,3620,-5,20,1],[-1,3000,50,190],[-1,2500,180,210],[-1,1800,180,210],[-1,1440,180,210]],
 'a-mastare':[[1,350,-5,20],[1,1120,-5,20],[1,1780,100,130],[1,2650,-5,20],[1,3150,-5,20],[1,3705,-5,20,1],[-1,3560,-5,20],['hiss',-1,3390,290],[-1,2800,290,320],[-1,2100,390,440],[-1,1730,390,420,1],[1,2200,430,520],[1,3340,510,540]]
};
const mid=b=>(b.p[0].x+b.p[1].x)/2;
const hojd=b=>-Math.max(b.p[0].y,b.p[1].y)-PH.WR;
const clone=o=>structuredClone(o);
function vinkel(b){const a=Math.atan2((b.p[1].y-b.p[0].y)*b.dir,(b.p[1].x-b.p[0].x)*b.dir);return a;} // 0 = plant, positivt = medurs
function etapp(S,E,o){
  const {b,T}=clone(S);let t=0,prev=null;
  const hiss=E[0]==='hiss',d=hiss?E[1]:E[0],mal=hiss?E[2]:E[1];
  if(b.dir!==d)turnBike(b);
  while(t<(hiss?22:9)){
    const x=mid(b),y=(b.p[0].y+b.p[1].y)/2,v=(b.p[0].x-b.p[0].px)/PH.DT*d,a=vinkel(b);
    const air=!b.con[0]&&!b.con[1],w=prev===null?0:(a-prev)/PH.DT;prev=a;
    const kl=x=>surfaceY(T,x,y+15),lx=air?x+v*d*o.look:x,mark=Math.atan2(kl(lx+14)-kl(lx-14),28);
    const inLoop=b.p[0].lp||b.p[1].lp,target=Math.abs(mark)>.9?0:mark,err=a-target+w*.2;
    let lean=inLoop?0:err>.1?-1:err<-.1?1:0,gas=v<o.v,brake=v>o.v+80&&!air&&o.v<560;
    if(E[4]){const tak=Math.sqrt(2*700*Math.max(0,(mal-x)*d))+60;if(v>tak){gas=false;brake=!air;}}
    if(hiss){const kvar=(mal-x)*d;gas=v<Math.min(o.v,kvar*2.2);brake=!air&&(v>kvar*2.2+15||kvar<4);if(brake)gas=false;if(kvar<4&&Math.abs(v)<30)brake=v>5;}
    const r=stepBike(b,T,{gas,brake,lean});t+=PH.DT;T.ev.length=0;
    if(r==='goal')return {b,T,t,goal:true};
    if(r)return null;
    const h=hojd(b);
    if(hiss){if(h>=E[3]&&Math.abs(mid(b)-mal)<90)return {b,T,t};continue;}
    if((mid(b)-mal)*d>0&&!air&&h>=E[2]&&h<=E[3])return {b,T,t};
  }
  return null;
}
const FART=[560,450,350,260,180],OPT=[];for(const v of FART)for(const look of [.1,.35])OPT.push({v,look});
let fel=0;
for(const L of LEVELS.filter(l=>l.adv&&(!process.argv[2]||process.argv[2].startsWith('--')||l.id===process.argv[2]))){
  const T=buildLevel(L),R=RUTT[L.id],stat=R.map(()=>[0,0]);let djup=0,n=0,bast=null;
  const slut=Date.now()+12000;
  (function kor(S,i,tid){
    if(i>djup)djup=i;
    if(bast&&tid>=bast)return;
    if(i>=R.length)return;
    const ok=[];
    for(const o of OPT){n++;const r=etapp(S,R[i],o);stat[i][1]++;if(r){stat[i][0]++;ok.push(r);}}
    ok.sort((a,b)=>a.t-b.t);
    for(const r of ok.slice(0,3)){if(r.goal){if(!bast||tid+r.t<bast)bast=tid+r.t;return;}if(Date.now()>slut&&(bast||Date.now()>slut+8000))return;kor(r,i+1,tid+r.t);}
  })({b:makeBike(T,40,HALF),T},0,0);
  if(!bast)fel++;
  console.log(L.id.padEnd(10),bast?'klaras på '+bast.toFixed(1)+' s':'KLARAS INTE, fastnar på etapp '+(djup+1),'| par',L.par,'| etapper',stat.map(s=>s[1]?Math.round(100*s[0]/s[1])+'%':'-').join(' '));
}
process.exit(fel?1:0);
