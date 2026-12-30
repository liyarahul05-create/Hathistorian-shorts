import fs from 'fs';import {geoAzimuthalEqualArea,geoContains,geoCentroid} from 'd3-geo';import {feature} from 'topojson-client';
const src=fs.readFileSync('geo2.mjs','utf8');const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const F=feature(w,w.objects.countries).features;const G=JSON.parse(fs.readFileSync('geo.json'));
const R=G.R,DX=Math.sqrt(3)*R,DZ=1.5*R,r3=v=>+v.toFixed(3);
const grab=n=>{const i=src.indexOf(n);return i};
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b));
const code=cut('function hexes','// recursive')+cut('function split','const strips')+cut('const strips','const RU=')+'\nreturn {hexes,split,pair}';
const {hexes,split,pair}=new Function('DX','DZ','R','r3','geoAzimuthalEqualArea',code)(DX,DZ,R,r3,geoAzimuthalEqualArea);
const RU=G.ru.map((a,i)=>({x:a[0],z:a[1],i}));const near=RU.map(a=>RU.filter(b=>Math.hypot(a.x-b.x,a.z-b.z)<4).length),order=RU.map((_,i)=>i).sort((a,b)=>near[a]-near[b]);const drop=n=>{const d=new Set(order.slice(0,n));return RU.filter((_,i)=>!d.has(i))};
const f=n=>F.find(f=>f.properties.name==n);
const mk=(n,N,c,W=26,H=30,flt)=>{const q=f(n);if(!q)throw n;return hexes(g=>(!flt||flt(g))&&geoContains(q,g),c,N,W,H)};
const SA=[['Brazil','br',852,[-53,-12]],['Argentina','ar',278,[-64,-36]],['Bolivia','bo',110,[-64.5,-17]],['Peru','pe',129,[-75,-9.5]],['Colombia','co',114,[-73,4],g=>g[0]>-79.5],['Venezuela','ve',92,[-66,7]],['Paraguay','py',41,[-58.5,-23.3]],['Ecuador','ec',28,[-78.5,-1.5],g=>g[0]>-82],['Guyana','gy',21,[-59,5]],['Uruguay','uy',18,[-56,-33]],['Suriname','sr',16,[-56,4]]];
const tot=SA.reduce((s,a)=>s+a[2],0);console.log('SA',tot);const cl=split(drop(1710-tot),[SA[1],SA[3],SA[4],SA[2],SA[5],SA[6],SA[7],SA[8],SA[9],SA[10],SA[0]].map(a=>a[2]));const ord=['ar','pe','co','bo','ve','py','ec','gy','uy','sr','br'];
const out={sa:{}};for(const a of SA){const s=mk(a[0],a[2],a[3],26,30,a[4]);console.log(a[0],s.length,a[2]);out.sa[a[1]]=pair(s,cl[ord.indexOf(a[1])])}
{const s=mk('Chile',76,[-71,-37],8,28,g=>g[0]>-76);out.cl=s.map(o=>[r3(o.x),r3(o.z),r3(o.x),r3(o.z)]);console.log('chile',s.length)}
const big=(n,N,c,fl)=>mk(n,N,c,44,36,fl);const cn=big('China',960,[103,36]),au=big('Australia',769,[134,-26]),br=big('Brazil',852,[-53,-12]),ca=big('Canada',998,[-96,62]);console.log(cn.length,au.length,br.length,ca.length);
const W=[...RU].sort((a,b)=>(a.x+a.z*.2)-(b.x+b.z*.2));out.cn=pair(cn,W.slice(0,960));const w2=split(drop(1710-1621),[769,852],'x');out.au=pair(au,w2[0]);out.br=pair(br,w2[1]);out.ca=ca.map(o=>[r3(o.x),r3(o.z),r3(o.x),r3(o.z)]);out.br0=br.map(o=>[r3(o.x),r3(o.z),r3(o.x),r3(o.z)]);
// Sakha: outline sketch, then grown or shrunk to its real 308 tiles
const poly=[[106,72.5],[114,73.7],[127,73],[140,72.5],[152,71],[161,69.6],[162,66.5],[157,65.8],[151,64.5],[146,61.5],[140,60.8],[134,58.8],[130.5,56.5],[124,55.8],[118,57.8],[116.5,59.5],[112,61],[108.5,61.5],[106,64],[107,67],[106,72.5]];
const pr=geoAzimuthalEqualArea().rotate([-100,-64]).scale(63.71).translate([0,0]);const P=[];for(let i=0;i<poly.length-1;i++)for(let k=0;k<8;k++)P.push(pr([poly[i][0]+(poly[i+1][0]-poly[i][0])*k/8,poly[i][1]+(poly[i+1][1]-poly[i][1])*k/8]));
const ins=(x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!=(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};const sd=o=>{const d=Math.min(...P.map(p=>Math.hypot(p[0]-o.x,p[1]-o.z)));return ins(o.x,o.z)?-d:d};console.log('sakha raw',RU.filter(o=>sd(o)<0).length);out.sakha=[...RU].sort((a,b)=>sd(a)-sd(b)).slice(0,308).map(o=>o.i);
fs.writeFileSync('geo3.json',JSON.stringify(out));console.log(fs.statSync('geo3.json').size);
