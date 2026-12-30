import fs from 'fs';import {geoAzimuthalEqualArea,geoContains} from 'd3-geo';import {feature} from 'topojson-client';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const F=feature(w,w.objects.countries).features;
const get=n=>F.find(f=>f.properties.name==n);
const R=Math.sqrt(2/(3*Math.sqrt(3))),DX=Math.sqrt(3)*R,DZ=1.5*R;
function hexes(f,c,N,W,H,ex,extra){const p=geoAzimuthalEqualArea().rotate([-c[0],-c[1]]).scale(63.71).translate([0,0]);const out=[];
 for(let r=-Math.ceil(H/DZ);r<=H/DZ;r++)for(let q=-Math.ceil(W/DX);q<=W/DX;q++){const x=(q+(r&1?.5:0))*DX,z=r*DZ;let n=0,t=0;for(const [a,b] of [[0,0],[.55,0],[-.55,0],[.27,.47],[-.27,.47],[.27,-.47],[-.27,-.47]]){const g=p.invert([x+a*R*1.3,z+b*R*1.3]);if(!g||isNaN(g[0]))continue;t++;if(ex&&ex(g))continue;if(geoContains(f,g)||(extra&&geoContains(extra,g)))n++}if(n)out.push({x,z,n,r,q})}
 const K=new Set(out.filter(o=>o.n>3).map(o=>o.r+'_'+o.q));const nb=o=>{let k=0;const s=o.r&1;for(const [a,b] of [[0,1],[0,-1],[1,s?0:-1],[1,s?1:0],[-1,s?0:-1],[-1,s?1:0]])if(K.has((o.r+a)+'_'+(o.q+b)))k++;return k};
 out.forEach(o=>o.s=o.n+nb(o)*.12);out.sort((a,b)=>b.s-a.s);console.log(f.properties.name,'inside',K.size,'target',N,'cand',out.length);return out.slice(0,N)}
const crimea=g=>g[0]>32.3&&g[0]<36.62&&g[1]>44&&g[1]<46.3;
const kash={type:'Polygon',coordinates:[[[74.0,32.8],[73.6,34.3],[73.9,35.2],[72.6,36.2],[74.6,37.0],[77.8,35.5],[79.9,35.8],[80.2,35.3],[79.2,32.5],[77,32.4],[74.0,32.8]]]};
const ru=hexes(get('Russia'),[100,64],1710,60,40,crimea);
const src={USA:hexes(get('United States of America'),[-105,45],983,60,45),IND:hexes(get('India'),[82,23],329,25,25,null,kash),ARG:hexes(get('Argentina'),[-64,-36],278,20,28),COL:hexes(get('Colombia'),[-73,4],114,14,14,g=>g[0]<-79.5)};
src.USA.forEach(o=>{if(o.x<-17&&o.z<-8){o.x+=5.5;o.z+=4.5}});
// partition
const left=new Set(ru);const take=(n,f,name)=>{const a=[...left].sort((a,b)=>f(a)-f(b)).slice(0,n);a.forEach(o=>{o.c=name;left.delete(o)});return a};
const xs=ru.map(o=>o.x),zs=ru.map(o=>o.z);console.log('ext',Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs));
const con=(()=>{const m=new Map(ru.map(o=>[o.r+'_'+o.q,o]));let id=0;const nb=o=>{const s=o.r&1;return[[0,1],[0,-1],[1,s?0:-1],[1,s?1:0],[-1,s?0:-1],[-1,s?1:0]].map(([a,b])=>m.get((o.r+a)+'_'+(o.q+b))).filter(Boolean)};for(const o of ru){if(o.k)continue;id++;const st=[o];o.k=id;const g=[o];while(st.length)for(const y of nb(st.pop()))if(!y.k){y.k=id;st.push(y);g.push(y)}g.forEach(y=>y.sz=g.length)}return nb})();
// 6 blank: tiniest islands
[...ru].filter(o=>o.sz<60).sort((a,b)=>a.sz-b.sz||a.z-b.z).slice(0,6).forEach(o=>{o.c='';left.delete(o)});
take(983,o=>-(o.x+o.z*.25)-(o.sz<60&&o.x>-5?50:0),'USA');
const S=[-20,0.5];take(114,o=>Math.hypot(o.x-S[0],o.z-S[1])+(o.sz<60?99:0),'COL');
take(329,o=>-(o.x+o.z*.25)+(o.sz<60?40:0),'IND');take(278,o=>0,'ARG');
for(let it=0;it<60;it++){let ch=0;for(const o of ru){if(!o.c||o.sz<60)continue;const n=con(o),same=n.filter(y=>y.c==o.c).length;if(same<=1){const cnt={};n.forEach(y=>cnt[y.c]=(cnt[y.c]||0)+1);const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(best&&best[1]>same+1){const sw=ru.find(y=>y.c==best[0]&&y!=o&&y.sz>60&&con(y).filter(k=>k.c==o.c).length>=3);if(sw){sw.c=o.c;o.c=best[0];ch++}}}}if(!ch)break}
const col=(a)=>{const n=a.length,k=Math.round(Math.sqrt(n));const s=[...a].sort((p,q)=>p.x-q.x||p.z-q.z);const o=[];for(let i=0;i<k;i++)o.push(...s.slice(Math.round(i*n/k),Math.round((i+1)*n/k)).sort((p,q)=>p.z-q.z));return o};
const r3=v=>+v.toFixed(3);const G={};for(const c in src){const A=col(src[c]),B=col(ru.filter(o=>o.c==c));console.log(c,A.length,B.length);const bb=a=>{const x=a.map(o=>o.x),z=a.map(o=>o.z);return[Math.min(...x),Math.max(...x),Math.min(...z),Math.max(...z)].map(r3)};G[c]={sb:bb(A),tb:bb(B),t:A.map((o,i)=>[r3(o.x),r3(o.z),r3(B[i].x),r3(B[i].z)])}}
fs.writeFileSync('geo.json',JSON.stringify({R,ru:ru.map(o=>[r3(o.x),r3(o.z),o.c]),G}));
const C={USA:'#36c',IND:'#f93',ARG:'#7bf',COL:'#fd0','':'#888'};let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-52 -30 200 62" width="1600" height="496">';for(const o of ru)s+=`<circle cx="${o.x}" cy="${o.z}" r=".52" fill="${C[o.c]}"/>`;let X=50;for(const c in src){for(const o of src[c])s+=`<circle cx="${o.x*.6+X+12}" cy="${o.z*.6}" r=".3" fill="${C[c]}"/>`;X+=c=='USA'?36:18}fs.writeFileSync('geo.svg',s+'</svg>');
