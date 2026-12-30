import fs from 'fs';import {geoAzimuthalEqualArea,geoContains,geoCentroid} from 'd3-geo';import {feature} from 'topojson-client';import WC from 'world-countries';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const F=feature(w,w.objects.countries).features;const G=JSON.parse(fs.readFileSync('geo.json'));
const R=G.R,DX=Math.sqrt(3)*R,DZ=1.5*R,r3=v=>+v.toFixed(3);
function hexes(test,c,N,W,H){const p=geoAzimuthalEqualArea().rotate([-c[0],-c[1]]).scale(63.71).translate([0,0]);const out=[];
 for(let r=-Math.ceil(H/DZ);r<=H/DZ;r++)for(let q=-Math.ceil(W/DX);q<=W/DX;q++){const x=(q+(r&1?.5:0))*DX,z=r*DZ;let n=0;for(const [a,b] of [[0,0],[.55,0],[-.55,0],[.27,.47],[-.27,.47],[.27,-.47],[-.27,-.47]]){const g=p.invert([x+a*R*1.3,z+b*R*1.3]);if(g&&!isNaN(g[0])&&test(g))n++}if(n)out.push({x,z,n,r,q})}
 const K=new Set(out.filter(o=>o.n>3).map(o=>o.r+'_'+o.q));const nb=o=>{let k=0;const s=o.r&1;for(const [a,b] of [[0,1],[0,-1],[1,s?0:-1],[1,s?1:0],[-1,s?0:-1],[-1,s?1:0]])if(K.has((o.r+a)+'_'+(o.q+b)))k++;return k};
 out.forEach(o=>o.s=o.n+nb(o)*.12);out.sort((a,b)=>b.s-a.s);return out.slice(0,N)}
// recursive split of cells into weighted groups, keeps groups compact
function split(cells,ws,axis0){if(ws.length==1)return[cells];let tot=ws.reduce((a,b)=>a+b,0),h=0,k=0;while(k<ws.length-1&&h+ws[k]/2<tot/2){h+=ws[k];k++}if(k==0){k=1;h=ws[0]}const X=cells.map(c=>c.x),Z=cells.map(c=>c.z);const ax=axis0||(Math.max(...X)-Math.min(...X))>=(Math.max(...Z)-Math.min(...Z))*1.05?'x':'z';const s=[...cells].sort((a,b)=>a[ax]-b[ax]||a.x-b.x);return[...split(s.slice(0,h),ws.slice(0,k)),...split(s.slice(h),ws.slice(k))]}
const strips=a=>{const n=a.length,k=Math.max(1,Math.round(Math.sqrt(n)));const s=[...a].sort((p,q)=>p.x-q.x||p.z-q.z),o=[];for(let i=0;i<k;i++)o.push(...s.slice(Math.round(i*n/k),Math.round((i+1)*n/k)).sort((p,q)=>p.z-q.z));return o};
const pair=(src,dst)=>{const A=strips(src),B=strips(dst);return A.map((o,i)=>[r3(o.x),r3(o.z),r3(B[i].x),r3(B[i].z)])};
const RU=G.ru.map((a,i)=>({x:a[0],z:a[1],i}));
// isolated cells first to drop
const near=RU.map(a=>RU.filter(b=>Math.hypot(a.x-b.x,a.z-b.z)<4).length);const order=RU.map((_,i)=>i).sort((a,b)=>near[a]-near[b]);
const drop=n=>{const d=new Set(order.slice(0,n));return RU.filter((_,i)=>!d.has(i))};
const SRC={};for(const c in G.G)SRC[c]=G.G[c].t.map(a=>({x:a[0],z:a[1]}));
const out={clones:{}};
for(const [c,n] of [['IND',5],['ARG',6],['COL',14]]){const m=SRC[c].length;const g=split(drop(1710-n*m),Array(n).fill(m));out.clones[c]=g.map(d=>pair(SRC[c],d))}
// 145 smallest
let L=WC.filter(c=>c.unMember||['VAT','PSE'].includes(c.cca3)).filter(c=>c.cca3!='RUS').map(c=>({n:c.name.common,a:c.area,k:c.cca2.toLowerCase(),id:c.ccn3,ll:c.latlng})).sort((a,b)=>a.a-b.a).slice(0,145);
let s=0;const T=[];let used=0;L.forEach(c=>{s+=c.a;const to=Math.round(s/10000);c.t=to-used;used=to;c.pct=r3(s/17098246*100)});console.log('tiles',used);
const big=L.filter(c=>c.t>0);const cells=split(drop(1710-used),big.map(c=>c.t));big.forEach((c,i)=>c.cells=cells[i].map(o=>[r3(o.x),r3(o.z)]));
const named=['Italy','Poland','Norway','Japan','Iraq','Sweden','Cameroon','Spain'];for(const c of big)if(named.includes(c.n)){const f=F.find(f=>+f.id==+c.id);let cc=geoCentroid(f);if(c.n=='Norway')cc=[14,65];if(c.n=='Spain')cc=[-3.5,40];const test=g=>geoContains(f,g)&&!(c.n=='Norway'&&g[1]>72);const h=hexes(test,cc,c.t,c.n=='Norway'?16:14,16);c.src=pair(h,c.cells.map(a=>({x:a[0],z:a[1]})));console.log(c.n,c.t,h.length)}
out.small=L.map(c=>({n:c.n,k:c.k,t:c.t,pct:c.pct,cells:c.cells,src:c.src}));
// Africa
const AF=WC.filter(c=>c.region=='Africa').map(c=>+c.ccn3);const af=F.filter(f=>AF.includes(+f.id)||['Somaliland','W. Sahara'].includes(f.properties.name));console.log('africa feats',af.length);
const bb=af.map(f=>{let a=[1e9,1e9,-1e9,-1e9];const go=c=>typeof c[0]=='number'?(a=[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[2],c[0]),Math.max(a[3],c[1])]):c.forEach(go);go(f.geometry.coordinates);return a});
const A=hexes(g=>af.some((f,i)=>g[0]>=bb[i][0]&&g[0]<=bb[i][2]&&g[1]>=bb[i][1]&&g[1]<=bb[i][3]&&geoContains(f,g)),[18,2],3037,42,42);console.log('africa',A.length);
const an=A.map(a=>A.filter(b=>Math.hypot(a.x-b.x,a.z-b.z)<4).length),ao=A.map((_,i)=>i).sort((x,y)=>an[x]-an[y]),ad=new Set(ao.slice(0,15));const Am=A.filter((_,i)=>!ad.has(i));
const zs=[...Am].sort((p,q)=>p.z-q.z);const top=zs.slice(0,Am.length-1710),bot=zs.slice(Am.length-1710);const ts=[...top].sort((p,q)=>p.x-q.x);const US=ts.slice(0,983),IN=ts.slice(983);console.log(top.length,US.length,IN.length);
out.africa=A.map(o=>[r3(o.x),r3(o.z)]);out.af={RUS:pair(RU,bot),USA:pair(SRC.USA,US),IND:pair(SRC.IND,IN)};
// places on the Russia board
const pr=geoAzimuthalEqualArea().rotate([-100,-64]).scale(63.71).translate([0,0]);const P=(a,b)=>pr([a,b]).map(r3);
out.rail=[[37.6,55.75],[44,56.3],[49.7,58.6],[56.2,58],[60.6,56.8],[65.5,57.1],[73.4,55],[82.9,55],[92.9,56],[98,54.9],[104.3,52.3],[107.6,51.8],[113.5,52],[119,53.7],[127.5,50.9],[135,48.5],[131.9,43.1]].map(a=>P(...a));
const lk=[[104,51.6],[105.5,52],[107,53],[108.5,54],[109.5,55.5]].map(a=>P(...a));out.lake=RU.filter(o=>{let m=9;for(let i=0;i<lk.length-1;i++){const [x1,y1]=lk[i],[x2,y2]=lk[i+1],t=Math.max(0,Math.min(1,((o.x-x1)*(x2-x1)+(o.z-y1)*(y2-y1))/((x2-x1)**2+(y2-y1)**2)));m=Math.min(m,Math.hypot(o.x-x1-t*(x2-x1),o.z-y1-t*(y2-y1)))}return m<.62}).map(o=>o.i);
out.oym=P(142.8,63.46);out.lon=RU.map(o=>{const g=pr.invert([o.x,o.z]);let l=g[0];if(l<0)l+=360;return Math.max(0,Math.min(10,Math.floor((l-27)/(191-27)*11)))});console.log('lake',out.lake.length,out.rail[0],out.rail[16],out.oym);
fs.writeFileSync('geo2.json',JSON.stringify(out));console.log(fs.statSync('geo2.json').size);
