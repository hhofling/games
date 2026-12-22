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
// ['farja', riktning, x att köra ombord till, x att vänta på]   ['lyft', riktning, x, höjd] = åk upp på en ö   ['bro', riktning, _, x] = kör över en ö som ligger inne
const RUTT={
 'a-studs':[[1,430,0,20],[1,900,100,130],[1,1350,-5,20],[1,1850,120,150],[1,2480,230,260],[1,3190,-5,20]],
 'a-vand':[[1,1200,-5,50],[1,2100,-5,20,1],[-1,1500,30,150],[-1,210,140,170]],
 'a-zick':[[1,1320,-5,20,1],[-1,800,20,140],[-1,-50,130,160,1],[1,400,150,280],[1,1320,270,300,1],[-1,800,300,420],[-1,0,410,440]],
 'a-boll':[[1,540,-5,20],[1,1560,-5,20],[1,2100,-5,20],[1,2680,-5,20],[1,3100,-5,20],[1,3950,140,170],[1,4500,-5,20]],
 'a-loop':[[1,400,-5,20],[1,1200,-5,20],[1,1700,-5,20],[1,2500,-5,20],[1,2985,-5,20,1],[-1,2650,-5,20],[-1,1800,-5,20],[-1,1470,-5,20]],
 'a-hiss':[[1,500,-5,20],['hiss',1,760,250],[1,1200,250,280],[1,2300,-5,20],[1,2715,-5,20,1],[-1,2350,-5,20],['hiss',-1,2140,405],[-1,1700,410,440],[-1,1130,410,440]],
 'a-ras':[[1,400,-5,20],[1,1400,-5,20],[1,2050,80,110],[1,3050,-5,20],[1,3620,-5,20,1],[-1,3000,50,190],[-1,2500,180,210],[-1,1800,180,210],[-1,1440,180,210]],
 'a-mastare':[[1,350,-5,20],[1,1120,-5,20],[1,1780,100,130],[1,2650,-5,20],[1,3150,-5,20],[1,3705,-5,20,1],[-1,3560,-5,20],['hiss',-1,3390,290],[-1,2800,290,320],[-1,2100,390,440],[-1,1730,390,420,1],[1,2200,430,520],[1,3340,510,540]],
 'h-oar':[[1,450,-5,20],[1,1150,35,60],[1,1850,75,110],[1,2350,110,130],[1,2950,-5,20],[1,3260,-5,20]],
 'h-moln':[[1,500,-5,20],[1,1700,420,440],[1,2060,420,440,1],[-1,1600,420,440],[-1,640,650,670],[-1,340,650,670]],
 'h-kanon':[[1,450,-5,20],[1,1300,390,410],[1,1700,390,410],[1,2600,790,810],[1,3045,790,810,1],[-1,2500,790,810],[-1,1600,950,970],[-1,1200,950,970]],
 'h-flakt':[[1,450,-5,20],[1,1150,230,250],[1,1400,230,250],[1,2000,460,480],[1,2350,460,480,1],[-1,1870,460,480],[-1,1250,680,700],[-1,850,680,700]],
 'h-flyg':[[1,450,-5,20,1],['farja',1,.5,1330],[1,1700,-5,10],[1,1840,-5,10,1],['lyft',1,2110,320],[1,2710,325,335,1],[-1,2350,325,335,1],['bro',-1,2000,1850],[-1,1640,325,335,1],['farja',-1,.5,1000],[-1,700,325,335],[-1,500,325,335]],
 'h-jatte':[[1,480,-5,20],[1,2950,-5,20],[1,3835,-5,20,1],[-1,3500,-5,20],[-1,1600,370,390],[-1,1050,370,390]],
 'h-loop':[[1,450,-5,20],[1,1600,35,50],[1,2750,210,230],[1,3195,210,230,1],[-1,2650,210,230],[-1,2050,430,450],[-1,1450,430,450],[-1,1120,430,450]],
 'h-mastare':[[1,400,-5,20],[1,1300,290,310],[1,1630,290,310],[1,2200,520,540],[1,2470,520,540],[1,3000,590,610],[1,3230,590,610,1],['farja',1,.5,3920],[1,4250,740,760],[1,4645,740,760,1],[-1,4300,740,760],[-1,3500,1040,1060],[-1,1800,990,1010],[-1,1060,990,1010]]
};
const mid=b=>(b.p[0].x+b.p[1].x)/2;
const hojd=b=>-Math.max(b.p[0].y,b.p[1].y)-PH.WR;
const clone=o=>structuredClone(o);
function vinkel(b){const a=Math.atan2((b.p[1].y-b.p[0].y)*b.dir,(b.p[1].x-b.p[0].x)*b.dir);return a;} // 0 = plant, positivt = medurs
function etapp(S,E,o){
  const {b,T}=clone(S);let t=0,prev=null;
  if(E[0]==='farja'||E[0]==='lyft'||E[0]==='bro')return farja(b,T,E,o);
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
function farja(b,T,E,o){ // vänta in den rörliga ön, kör ombord, bromsa och åk med
  const d=E[1],lyft=E[0]==='lyft';let t=0,prev=null,klar=-1,borta=false;if(b.dir!==d)turnBike(b);
  while(t<40){
    const m=T.plats.filter(p=>p.k==='flyg'&&(E[0]==='farja')===!!p.dx&&(!p.dx||Math.abs(-(p.pts[0].y+p.off)-hojd(b))<200)).sort((p,q)=>Math.abs(p.pts[0].x-mid(b))-Math.abs(q.pts[0].x-mid(b)))[0]||T.plats.find(p=>p.k==='flyg');
    const mitt=lyft||(E[0]==='bro')?(E[0]==='bro'?E[3]-60*-d:E[2]):(m.pts[0].x+m.pts[1].x)/2,kvar=(mitt-mid(b))*d,v=(b.p[0].x-b.p[0].px)/PH.DT*d,a=vinkel(b),w=prev===null?0:(a-prev)/PH.DT;prev=a;
    const air=!b.con[0]&&!b.con[1],err=a+w*.2;
    // ön ligger inne när den är i höjd med hojen och kanten är nära; look = extra väntan
    const kant=d>0?m.pts[0].x:m.pts[1].x,inne=Math.abs(-(m.pts[0].y+m.off)-hojd(b))<6&&Math.abs(kant-mid(b))<170;
    if(klar<0&&inne&&borta)klar=t+o.look; // kör ombord när ön just har kommit
    if(!inne)borta=true;
    const vilja=klar<0||t<klar?0:Math.min(o.v,Math.max(0,kvar*2.2));
    const r=stepBike(b,T,{gas:v<vilja-5,brake:!air&&v>vilja+15,lean:err>.1?-1:err<-.1?1:0});t+=PH.DT;T.ev.length=0;
    if(r)return r==='goal'?{b,T,t,goal:true}:null;
    if(Math.abs(kvar)<70&&(lyft?hojd(b)>=E[3]:mid(b)*d>=E[3]*d))return {b,T,t};
  }
  return null;
}
const FART=[560,450,350,260,180],OPT=[];for(const v of FART)for(const look of [.1,.35])OPT.push({v,look});
const FARJA=[];for(const v of [140,220,300])for(const look of [0,.4,.8,1.4])FARJA.push({v,look});
let fel=0;
for(const L of LEVELS.filter(l=>l.adv&&(!process.argv[2]||process.argv[2].startsWith('--')||l.id===process.argv[2]))){
  const T=buildLevel(L),R=RUTT[L.id],stat=R.map(()=>[0,0]);let djup=0,n=0,bast=null;
  const slut=Date.now()+12000;
  (function kor(S,i,tid){
    if(i>djup)djup=i;
    if(bast&&tid>=bast)return;
    if(i>=R.length)return;
    const ok=[];
    for(const o of (['farja','lyft','bro'].includes(R[i][0])?FARJA:OPT)){n++;const r=etapp(S,R[i],o);stat[i][1]++;if(r){stat[i][0]++;ok.push(r);}}
    ok.sort((a,b)=>a.t-b.t);
    for(const r of ok.slice(0,3)){if(r.goal){if(!bast||tid+r.t<bast)bast=tid+r.t;return;}if(Date.now()>slut&&(bast||Date.now()>slut+8000))return;kor(r,i+1,tid+r.t);}
  })({b:makeBike(T,40,HALF),T},0,0);
  if(!bast)fel++;
  console.log(L.id.padEnd(10),bast?'klaras på '+bast.toFixed(1)+' s':'KLARAS INTE, fastnar på etapp '+(djup+1),'| par',L.par,'| etapper',stat.map(s=>s[1]?Math.round(100*s[0]/s[1])+'%':'-').join(' '));
}
process.exit(fel?1:0);
