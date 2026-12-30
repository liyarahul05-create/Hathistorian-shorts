import * as T from 'three';
import G from './geo.json';import TM from './timing.json';
import G2 from './geo2.json';import G3 from './geo3.json';import FL from './flags.json';import MAP from 'world-atlas/countries-110m.json';import {feature} from 'topojson-client';import {geoMercator,geoPath,geoRotation} from 'd3-geo';
import f1 from '@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2';import f2 from '@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2';
const LI={};TM.lines.forEach(l=>LI[l.i]=l);const T2=LI[22].s-.75,ONLY={33:0,34:1,35:2,38:0,40:'all',31:'all',42:'all',44:14,45:0};
const L=i=>LI[i].s,E=i=>LI[i].e,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,t)=>a+(b-a)*t,P=(t,a,d)=>cl((t-a)/d);
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,ou=x=>1-Math.pow(1-x,3),bk=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},h=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const INK='#1c1430';
// ---------- 3D
const ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NoToneMapping;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,16/9,1,500);
const amb=new T.HemisphereLight(0xffffff,0x8a7fc0,1.75);sc.add(amb);const sun=new T.DirectionalLight(0xfff1d8,2.3);sun.position.set(-38,60,22);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-60,right:60,top:45,bottom:-45,near:1,far:180});sun.shadow.bias=-.0008;sun.shadow.normalBias=.05;sc.add(sun);
function hexGeo(r,H,b){const s=new T.Shape();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3,x=Math.cos(a)*(r-b),y=Math.sin(a)*(r-b);i?s.lineTo(x,y):s.moveTo(x,y)}s.closePath();const g=new T.ExtrudeGeometry(s,{depth:H-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:1});g.rotateX(-Math.PI/2);g.translate(0,b,0);return g}
const n0=G.ru.length,ids=Object.keys(G.G),gt=[];
const rank=(a,k)=>{const o=a.map((_,i)=>i).sort((p,q)=>a[p][k]-a[q][k]),r=[];o.forEach((i,j)=>r[i]=j/a.length);return r};
const C=(s)=>new T.Color(s);
const K={rw:C('#f4f1ea'),rb:C('#2f62d8'),rr:C('#e2333f'),nav:C('#24409c'),w:C('#fbf8f0'),red:C('#dd2f45'),sf:C('#ff8e24'),gr:C('#189a4a'),sky:C('#6fc0f2'),sun:C('#ffb81f'),y:C('#ffd21f'),cb:C('#2450c0')};
function flag(c,x,z,u,v,cx,cz){const d=Math.hypot(x-cx,z-cz);
 if(c=='USA'){if(u<.42&&v<.52)return (Math.round(x/1.075)%3==0&&Math.round(z/.93)%3==0)?K.w:K.nav;return Math.floor(v*11)%2?K.w:K.red}
 if(c=='IND'){if(v>.33&&v<.67){if(d<.5||(d>1.55&&d<2.6))return K.nav}return v<.34?K.sf:v<.67?K.w:K.gr}
 if(c=='ARG'){if(d<1.7)return K.sun;return v<.34||v>.67?K.sky:K.w}
 return v<.5?K.y:v<.75?K.cb:K.red}
const cen={};for(const c of ids){const t=G.G[c].t,S=t.map(a=>[a[0],a[1]]),D=t.map(a=>[a[2],a[3]]);const m=a=>[a.reduce((s,q)=>s+q[0],0)/a.length,a.reduce((s,q)=>s+q[1],0)/a.length];const ms=m(S),md=m(D);cen[c]=md;const su=rank(S,0),sv=rank(S,1),du=rank(D,0),dv=rank(D,1);
 t.forEach((a,i)=>gt.push({c,i,sx:a[0]-ms[0],sz:a[1]-ms[1],x:a[2],z:a[3],u:du[i],v:dv[i],a:flag(c,a[0],a[1],su[i],sv[i],...ms),b:flag(c,a[2],a[3],du[i],dv[i],...md)}))}
const cut=(k)=>{const z=G.ru.map(a=>a[1]).sort((a,b)=>a-b);return z[Math.floor(z.length*k)]},z1=cut(.36),z2=cut(.68);
const ru=G.ru.map((a,i)=>({x:a[0],z:a[1],c:a[2],f:a[1]<z1?K.rw:a[1]<z2?K.rb:K.rr,r:h(i)}));
const mat=()=>new T.MeshStandardMaterial({roughness:.42,metalness:.02});
const base=new T.InstancedMesh(hexGeo(G.R,1,.07),mat(),n0),gst=new T.InstancedMesh(hexGeo(G.R*.97,.85,.09),mat(),gt.length),ink=new T.InstancedMesh(hexGeo(G.R*1.34,.5,0),new T.MeshBasicMaterial({color:INK}),n0),foam=new T.InstancedMesh(hexGeo(G.R*2.0,.05,0),new T.MeshBasicMaterial({color:'#dff6ff',transparent:true,opacity:.85}),n0),gink=new T.InstancedMesh(hexGeo(G.R*1.3,.4,0),new T.MeshBasicMaterial({color:INK}),gt.length);
for(const m of [base,gst]){m.castShadow=m.receiveShadow=true}for(const m of [base,gst,ink,foam,gink]){m.frustumCulled=false;sc.add(m)}
// water
function caustic(){const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),d=x.createImageData(N,N),pt=[];for(let i=0;i<70;i++)pt.push([h(i)*N,h(i+500)*N]);for(let j=0;j<N;j++)for(let i=0;i<N;i++){let a=1e9,b=1e9;for(const p of pt){let dx=Math.abs(p[0]-i),dy=Math.abs(p[1]-j);dx=Math.min(dx,N-dx);dy=Math.min(dy,N-dy);const q=dx*dx+dy*dy;if(q<a){b=a;a=q}else if(q<b)b=q}const e=Math.sqrt(b)-Math.sqrt(a),v=Math.pow(cl(1-e/11),2)*255,k=(j*N+i)*4;d.data[k]=d.data[k+1]=d.data[k+2]=255;d.data[k+3]=v}x.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(11,11);t.anisotropy=8;t.generateMipmaps=true;return t}
const sea=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshLambertMaterial({color:'#2a86d1'}));sea.rotation.x=-Math.PI/2;sea.position.y=-.3;sea.receiveShadow=true;sc.add(sea);
const cx1=caustic(),cx2=cx1.clone();cx2.repeat.set(7,7);const wv=[cx1,cx2].map((m,i)=>{const p=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshBasicMaterial({map:m,transparent:true,opacity:i?.1:.2,depthWrite:false}));p.rotation.x=-Math.PI/2;p.position.y=-.26+i*.02;sc.add(p);return p});
const SEA=[[0,'#2a86d1'],[L(5)-.2,'#6a4fd0'],[L(6)-.1,'#12a39a'],[L(11)-.15,'#e2694a'],[L(14)-.15,'#2f9e58'],[L(16)-.15,'#4a46b8'],[L(20)-.1,'#6a4fd0'],[L(21)-.1,'#c8456f']];
const seaC=new T.Color(),tc=new T.Color();
function seaAt(t){seaC.set(SEA[0][1]);for(const [a,c] of SEA){const p=P(t,a,.45);if(p>0)seaC.lerp(tc.set(c),io(p))}return seaC}
// guests: in, land
const GT={USA:{in:E(6)+.1,land:E(7)-.15,H:[15,13,-3]},IND:{in:L(11)-.1,land:E(11)-.95,H:[-3,12,-1]},ARG:{in:L(14)-.1,land:E(14)-1.05,H:[-33,12,-2]},COL:{in:L(17)-.35,land:E(17)+.15,H:[-19,9.5,1]}};
const LD=1.15;const BURST=L(21)+1.0;
const D=new T.Object3D(),q0=new T.Quaternion(),col=new T.Color(),white=C('#ffffff'),dark=C('#26315f'),glow=C('#ffe14d');
const CHOP=L(2)+.35,EMPTY=L(4)+2.35,HERO=ru.findIndex(a=>Math.hypot(a.x-9,a.z-2)<.8);
const land=(g)=>GT[g.c].land+(g.c=='COL'?0:.55*(g.c=='USA'?1-g.u:g.u))+h(g.i+9)*.12;
const slot=new Map();gt.forEach(g=>slot.set(g.x+'_'+g.z,g));for(const g of gt)g.e=gt.some(o=>o.c!=g.c&&Math.abs(o.x-g.x)<1.2&&Math.abs(o.z-g.z)<1.1);
function tiles(t){
 for(let i=0;i<n0;i++){const a=ru[i];const w=CHOP+(a.x+43)/78*1.5+a.r*.08,p=P(t,w,.55);let y=Math.sin(Math.PI*p)*2.6*(1-p*.2),s=lp(1.03,.95,p>0?1:0),rx=0;
  const intro=P(t,.05+(a.x+43)/78*.0,.01);let e=P(t,EMPTY+Math.hypot(a.x,a.z)/60,.45);e=io(e);col.copy(a.f);if(p>0&&p<1)col.lerp(white,.55*(1-p));
  col.lerp(dark,e*.74);y-=e*.55;
  const lab=P(t,L(4)-.1,.5)-P(t,L(4)+2.2,.4);
  const g=slot.get(a.x+'_'+a.z);if(g&&g.e&&t>land(g)+.62)col.set(INK);let dip=0;if(g){const q=t-land(g)-.62;if(q>0&&q<.4)dip=Math.sin(q/.4*Math.PI)*.35}
  if(a.c=='COL'&&t>L(16)-.1&&t<GT.COL.land+.5){const k=(.5+.5*Math.sin(t*7-Math.hypot(a.x-cen.COL[0],a.z-cen.COL[1])*.9));col.lerp(glow,.25+.55*k);y+=k*.25}
  D.position.set(a.x,y-dip,a.z);D.rotation.set(p>0&&p<1?p*Math.PI*2:0,0,0);D.scale.set(s,1,s);
  if(i==HERO&&lab>0){const k=io(cl(lab));D.position.set(lp(a.x,9,k),y+k*9,lp(a.z,2,k));D.rotation.set(.75*k,Math.sin(t*2)*.3*k,0);D.scale.setScalar(1+k*6.5);col.lerp(glow,k*.8)}
  D.updateMatrix();base.setMatrixAt(i,D.matrix);base.setColorAt(i,col);
  D.rotation.set(0,0,0);D.scale.setScalar(1);D.position.set(a.x,-.32,a.z);D.updateMatrix();ink.setMatrixAt(i,D.matrix);D.position.y=-.27+0;const f=1+.12*Math.sin(t*2.2+a.x*.5+a.z*.7);D.scale.set(f,1,f);D.updateMatrix();foam.setMatrixAt(i,D.matrix)}
 for(let i=0;i<gt.length;i++){const g=gt[i],G0=GT[g.c],inp=P(t,G0.in,.7);if(inp<=0){D.scale.setScalar(0.0001);D.position.set(0,-50,0);D.updateMatrix();gst.setMatrixAt(i,D.matrix);gink.setMatrixAt(i,D.matrix);gst.setColorAt(i,g.a);continue}
  const H=G0.H,b=bk(inp),side=g.c=='USA'?1:g.c=='IND'?.3:-1,ti=.5,hx=H[0]+(1-b)*side*70+g.sx,bob=Math.sin(t*3)*.35;
  const hy=H[1]+(1-b)*16+bob-g.sz*Math.sin(ti)*1+Math.sin(t*5+g.sx*.35)*.18,hz=H[2]+g.sz*Math.cos(ti);
  const a=land(g),p=P(t,a,.62),k=io(p);let x=lp(hx,g.x,k),y=lp(hy,.42,p*p),z=lp(hz,g.z,k),rx=lp(ti,0,k)+(p>0?p*Math.PI*2*(h(i)>.5?1:-1):0);y+=Math.sin(Math.PI*p)*3.5*h(i+77);
  const q=t-a-.62;let sy=1;if(q>0){if(q<.4){y-=Math.sin(q/.4*Math.PI)*.35;sy=1-.35*Math.sin(cl(q/.18)*Math.PI)}}
  col.copy(g.a).lerp(g.b,k);if(q>0&&q<.25)col.lerp(white,.7*(1-q/.25));
  // idle ripple when its owner talks
  const bt=t-BURST-h(i+31)*.5;let rz=0;if(bt>0){y+=26*bt*(.6+h(i))-9*bt*bt*.4;x+=(h(i+3)-.5)*26*bt;z+=(h(i+5)-.5)*22*bt;rx+=bt*7*h(i+8);rz=bt*5*(h(i+2)-.5)}
  if(g.c=='USA'&&g.b!==K.nav&&t>L(13)&&t<E(13)+.3&&g.z>11.5&&g.x>20)y+=Math.abs(Math.sin((t-L(13))*11+g.x))*.9;
  D.position.set(x,y,z);D.rotation.set(rx,0,rz);const es=g.e?lp(1,.84,k):1;D.scale.set(es,sy,es);D.updateMatrix();gst.setMatrixAt(i,D.matrix);gst.setColorAt(i,col);
  if(p<=0){D.position.set(x,y-.22*Math.cos(ti),z-.22*Math.sin(ti));D.rotation.set(ti,0,0);D.scale.setScalar(1)}else{D.scale.setScalar(.0001)}D.updateMatrix();gink.setMatrixAt(i,D.matrix)}
 for(const m of [base,gst,ink,foam,gink]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}
// ---------- camera keys: [t,[pos],[look],fov,dur]  (move ENDS dur after t)
const W0=[[0,72,40],[-1,0,-1],35];
const CK=[[0,[-6,150,60],[-6,0,-2],35,0],[.05,[-10,26,50],[-6,1,0],37,1.35],[1.6,[4,24,46],[1,1,0],35,2.2],
 [L(1)-.12,[7,11,24],[5,3,-1],35,.42],[L(2)-.12,[-46,16,36],[-26,0,0],40,.45],[L(2)+.4,[34,22,46],[6,0,-1],40,1.9],
 [E(2)-.9,[0,58,40],[-3,0,-1],35,.8],[L(3)-.12,[6,9,19],[5,3.6,-1],35,.3],[L(4)-.1,[9,17,30],[9,8,2],35,.45],[L(4)+2.25,[0,62,42],[-3,0,-1],35,.7],
 [L(5)-.15,[4,50,46],[-2,2,1],35,.5],[E(5)+.05,[-4,56,44],[-2,2,1],33,1.4],
 [L(6)-.15,[-2,46,52],[2,4,-1],36,.5],[GT.USA.in,[14,24,42],[15,9,-3],36,.6],[L(7)+.1,[15,21,33],[15,11,-2],34,.8],
 [GT.USA.land+.1,[2,58,46],[0,0,-1],36,.7],[L(9)-.12,[14,15,25],[12,3,-1],36,.35],[L(9)+.3,[9,14,27],[12,3,-1],36,.5],[L(10)-.1,[-22,14,25],[-21,3.5,-3],35,.35],
 [L(11)-.18,[-5,30,46],[-4,6,-1],36,.5],[E(11)-.2,[0,58,46],[-4,0,-1],35,.8],[L(12)-.12,[-9,14,24],[-7,3.5,0],36,.4],[L(12)+.6,[-6,13,22],[-7,3.5,0],36,2.4],[L(13)-.1,[17,13,28],[16,2.5,3],37,.35],
 [L(14)-.18,[-26,29,46],[-24,5,-2],37,.45],[E(14)-.25,[-4,58,46],[-6,0,-1],35,.8],[L(15)-.1,[-33,14,22],[-31,3.5,-5],36,.4],[L(16)-.2,[-20,34,24],[-20,0,0],34,.6],[L(16)+1.2,[-20,24,17],[-20,0,0],34,1.4],
 [L(17)-.3,[-18,18,32],[-19,8.5,1],35,.45],[L(17)+1.2,[-20,17,28],[-19,8.5,1],34,2.2],[E(17)+.0,[-14,34,34],[-17,0,0],38,.35],[E(17)+.62,[-3,60,46],[-3,0,-2],36,.5],[L(18)+.2,[8,54,50],[-3,0,-2],36,2.4],
 [L(19)-.1,[-38,16,16],[-38,6,-13],36,.4],[L(20)-.15,[0,44,50],[0,3,0],36,.5],[L(21)-.1,[0,20,56],[-2,8,0],40,.5],[BURST,[0,14,66],[-2,22,0],48,1.6]];
const vA=new T.Vector3(),vB=new T.Vector3();
function camOld(t){let p=CK[0][1].slice(),l=CK[0][2].slice(),f=CK[0][3];for(let i=1;i<CK.length;i++){const k=CK[i];if(t<k[0])break;const u=k[4]>1.1?io(P(t,k[0],k[4])):io(P(t,k[0],k[4]));for(let j=0;j<3;j++){p[j]=lp(p[j],k[1][j],u);l[j]=lp(l[j],k[2][j],u)}f=lp(f,k[3],u)}
 p[0]+=Math.sin(t*.7)*.35;p[1]+=Math.sin(t*.9+1)*.25;return{p,l,f}}
const camAt=t=>t<T2?camOld(t):camNew(t);const HITS=[[GT.USA.land+.95,.9],[GT.IND.land+.95,.6],[GT.ARG.land+.95,.6],[GT.COL.land+.62,1.7],[L(8),.3],[BURST,1.1],[CHOP+.1,.5]];
function setCam(t){const c=camAt(t);let s=0;for(const [a,g] of (t<T2?HITS:HIT2)){const q=t-a;if(q>0&&q<.5)s+=g*Math.pow(1-q/.5,2)}
 cam.position.set(c.p[0]+Math.sin(t*71)*s*.5,c.p[1]+Math.sin(t*83+1)*s*.5,c.p[2]);cam.lookAt(c.l[0]+Math.sin(t*64)*s*.3,c.l[1],c.l[2]);cam.rotateZ(Math.sin(t*57)*s*.008);cam.fov=c.f;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
// ---------- 2D
let W=1280,Hh=720,S=W/1920,X,cv,acc;
const pr=(x,y,z)=>{vA.set(x,y,z);const d=vB.copy(vA).sub(cam.position).dot(cam.getWorldDirection(new T.Vector3()));vA.project(cam);return[(vA.x+1)*960,(1-vA.y)*540,540/Math.tan(cam.fov*Math.PI/360)/Math.max(d,1)]};
const ell=(x,y,a,b,r=0)=>{X.beginPath();X.ellipse(x,y,Math.max(a,.01),Math.max(b,.01),r,0,7)};
const fs=(f,w=0,s=INK)=>{if(f){X.fillStyle=f;X.fill()}if(w){X.lineWidth=w;X.strokeStyle=s;X.stroke()}};
const at=(x,y,r,s,f)=>{X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);f();X.restore()};
const rr=(x,y,w,H,r)=>{X.beginPath();X.roundRect(x,y,w,H,r)};
const poly=(...p)=>{X.beginPath();p.forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));X.closePath()};
function txt(s,x,y,z,f,st=INK,w=10,font='Lilita',al='center'){X.font=`${z}px ${font}`;X.textAlign=al;X.textBaseline='middle';X.lineJoin='round';X.lineWidth=w;X.strokeStyle=st;X.strokeText(s,x,y);X.fillStyle=f;X.fillText(s,x,y)}
function big(s,x,y,z,sc,rot=0,a='#fff27a',b='#ff9d1c'){if(sc<=0)return;at(x,y,rot,sc,()=>{for(let k=12;k>0;k-=2)txt(s,0,k+4,z,'#a33d12',INK,22);const g=X.createLinearGradient(0,-z/2,0,z/2);g.addColorStop(.2,a);g.addColorStop(.55,'#ffc933');g.addColorStop(.85,b);txt(s,0,0,z,g,INK,14);X.save();X.globalAlpha=.55;X.beginPath();X.rect(-900,-z*.42,1800,z*.26);X.clip();txt(s,0,0,z,'#fff',INK,0);X.restore()})}
const ln=(w,t)=>{const [k,f]=w.split(':');for(const l of TM.lines)if(l.who==k&&t>=l.s-.05&&t<l.e+.05){if(f===undefined)return l;const a=ONLY[l.i];return a===undefined||a==='all'||a==+f?l:null}return null};
const lvl=(w,t)=>{const l=ln(w,t);if(l&&t>=l.s&&t<l.e)return l.env[Math.min(l.env.length-1,Math.floor((t-l.s)*30))]||0;return 0};
const talk=(w,t)=>!!ln(w,t);
const blink=(t,k)=>{const p=(t+k*1.37)%3.1;return p<.14?Math.sin(p/.14*Math.PI):0};
// face, unit about 100px wide. o:{w,look:[x,y],lid,brow,mood,iris,skin,sweat}
function face(t,o){const m=lvl(o.w,t),tk=talk(o.w,t),bl=Math.max(blink(t,o.k||0),o.lid||0),sq=1+m*.05;X.save();X.scale(1/Math.sqrt(sq),sq);
 for(const s of [-1,1]){const x=s*27;X.save();X.translate(x,0);ell(0,2.5,26,30);fs(INK);ell(0,0,24,28);fs('#fff',3.4);X.save();ell(0,0,23,27);X.clip();const gx=X.createLinearGradient(0,-28,0,28);gx.addColorStop(0,'rgba(120,110,170,.38)');gx.addColorStop(.4,'rgba(120,110,170,0)');X.fillStyle=gx;X.fillRect(-30,-30,60,60);
  const lx=(o.look?.[0]||0)*9,ly=(o.look?.[1]||0)*10;ell(lx,ly+2,13.5,15);fs(o.iris||'#3b8bd9',2.6);ell(lx,ly+2,7.5,9);fs(INK);ell(lx+4.5,ly-4,4.4,5);fs('#fff');ell(lx-4,ly+8,2.2,2.4);fs('rgba(255,255,255,.8)');
  if(bl>0){X.fillStyle=o.skin||'#e8d9cf';X.beginPath();X.rect(-30,-30,60,60*bl);X.fill();X.beginPath();X.moveTo(-26,-30+60*bl);X.lineTo(26,-30+60*bl);X.lineWidth=3.6;X.strokeStyle=INK;X.stroke()}X.restore();ell(0,0,24,28);fs(null,3.4);
  const b=(o.brow||0);X.beginPath();X.moveTo(-20,-39+(-s)*b*9*-1*(-1)+(b<0?-3:0)-(tk?m*5:0));X.quadraticCurveTo(0,-47-(tk?m*6:0),20,-39+s*b*-9+(b<0?-3:0)-(tk?m*5:0));X.lineWidth=9;X.lineCap='round';X.strokeStyle=INK;X.stroke();X.restore()}
 if(o.cheek!==0)for(const s of [-1,1]){ell(s*50,33,11,7);fs('rgba(255,96,110,.55)')}
 const op=tk?cl(m*1.25+.08):0,mo=o.mood??.6;X.save();X.translate(0,44);
 if(op>.1){const w=17+op*7,hh=5+op*21;X.beginPath();X.moveTo(-w,-2);X.quadraticCurveTo(0,-6-op*3,w,-2);X.quadraticCurveTo(w*.85,hh*1.25,0,hh*1.25);X.quadraticCurveTo(-w*.85,hh*1.25,-w,-2);X.closePath();fs('#7a1430',4);X.save();X.clip();rr(-w*.8,-7,w*1.6,5+op*6,3);fs('#fff');ell(0,hh*1.2,w*.6,hh*.5);fs('#ff6f80');X.restore();fs(null,4)}
 else{X.beginPath();X.moveTo(-17,-mo*5);X.quadraticCurveTo(0,mo*15,17,-mo*5);X.lineWidth=8.5;X.strokeStyle='rgba(255,255,255,.9)';X.stroke();X.lineWidth=5;X.strokeStyle=INK;X.stroke()}X.restore();
 if(o.sweat){const y=(t*1.3%1)*22;X.save();X.translate(60,-22+y);X.beginPath();X.moveTo(0,-14);X.quadraticCurveTo(11,3,0,9);X.quadraticCurveTo(-11,3,0,-14);fs('#8fdcff',3);X.restore()}X.restore()}
function plate(c1,c2){X.save();X.shadowColor='rgba(20,10,50,.45)';X.shadowBlur=26*S;X.shadowOffsetY=10*S;rr(-74,-62,148,138,62);fs(INK);X.restore();const g=X.createRadialGradient(-25,-35,8,0,5,100);g.addColorStop(0,'#fff');g.addColorStop(.35,c1);g.addColorStop(1,c2);rr(-70,-58,140,130,58);fs(g,5);X.save();X.globalAlpha=.5;X.beginPath();X.ellipse(-30,-45,22,6,-.35,0,7);X.fillStyle='#fff';X.fill();X.restore()}
function arm(a,b,bend,c){X.beginPath();X.moveTo(...a);X.quadraticCurveTo((a[0]+b[0])/2+bend[0],(a[1]+b[1])/2+bend[1],...b);X.lineWidth=17;X.lineCap='round';X.strokeStyle=INK;X.stroke();X.lineWidth=9;X.strokeStyle=c;X.stroke();ell(b[0],b[1],14,13);fs('#fff',4);X.beginPath();X.moveTo(b[0]-4,b[1]+4);X.lineTo(b[0]-3,b[1]+10);X.moveTo(b[0]+4,b[1]+4);X.lineTo(b[0]+4,b[1]+10);X.lineWidth=2.5;X.strokeStyle=INK;X.stroke()}
const HAT={
 R(){ // fur hat
  const fur=(x,y,a,b,c,n=14)=>{for(const pass of [0,1])for(let i=0;i<n;i++){const q=i/n*Math.PI*2,rr0=Math.min(a,b)*.42+4+3*h(i);ell(x+Math.cos(q)*(a-6),y+Math.sin(q)*(b-6),rr0+(pass?0:4.5),rr0+(pass?0:4.5));fs(pass?c:INK)}ell(x,y,a-5,b-5);fs(c);for(let i=0;i<n;i++){const q=i/n*6.28+.3,u=x+Math.cos(q)*a*.62,v=y+Math.sin(q)*b*.62;X.beginPath();X.moveTo(u,v);X.quadraticCurveTo(u+3,v+5,u+1,v+11);X.lineWidth=2.6;X.strokeStyle='rgba(60,30,12,.45)';X.stroke()}};
  fur(-73,2,19,46,'#8b5a34');fur(73,2,19,46,'#8b5a34');X.beginPath();X.moveTo(-62,-60);X.quadraticCurveTo(-58,-122,0,-122);X.quadraticCurveTo(58,-122,62,-60);X.closePath();fs('#5d3a20',5);fur(0,-68,80,25,'#b27a4a',20);poly([0,-86],[5,-73],[18,-73],[8,-64],[12,-51],[0,-59],[-12,-51],[-8,-64],[-18,-73],[-5,-73]);fs('#ffcf3f',3.5)},
 U(){X.beginPath();X.moveTo(-66,-46);X.quadraticCurveTo(-66,-116,0,-116);X.quadraticCurveTo(66,-116,66,-46);X.closePath();fs('#2b57c9',5);X.beginPath();X.moveTo(-24,-46);X.quadraticCurveTo(-28,-100,0,-116);X.quadraticCurveTo(28,-100,24,-46);X.closePath();fs('#f7f3ea',4);X.beginPath();X.moveTo(-72,-44);X.quadraticCurveTo(0,-74,72,-44);X.quadraticCurveTo(104,-30,96,-22);X.quadraticCurveTo(20,-52,-72,-44);X.closePath();fs('#e0323f',5);ell(0,-118,8,5);fs('#e0323f',4);poly([0,-94],[4,-83],[15,-83],[6,-76],[10,-65],[0,-72],[-10,-65],[-6,-76],[-15,-83],[-4,-83]);fs('#e0323f',2)},
 I(t){X.beginPath();X.moveTo(-68,-38);X.quadraticCurveTo(-74,-92,-20,-98);X.quadraticCurveTo(50,-104,68,-38);X.quadraticCurveTo(0,-64,-68,-38);fs('#241a2e',5);X.beginPath();X.moveTo(-52,-60);X.quadraticCurveTo(-20,-90,30,-84);X.lineWidth=5;X.strokeStyle='#5a4a78';X.stroke()},
 A(){X.beginPath();X.moveTo(-70,-36);X.quadraticCurveTo(-62,-104,0,-102);X.quadraticCurveTo(66,-104,70,-36);X.quadraticCurveTo(56,-60,36,-52);X.quadraticCurveTo(10,-72,-10,-54);X.quadraticCurveTo(-40,-70,-70,-36);fs('#4a2c1c',5);X.beginPath();X.moveTo(-68,-46);X.quadraticCurveTo(0,-84,68,-46);X.lineWidth=17;X.strokeStyle=INK;X.stroke();X.lineWidth=10;X.strokeStyle='#8fd0f7';X.stroke();X.lineWidth=3.4;X.strokeStyle='#fff';X.stroke()},
 C(){ell(0,-54,94,20);fs('#f1dfae',5);X.beginPath();X.moveTo(-48,-56);X.quadraticCurveTo(-46,-112,-14,-108);X.quadraticCurveTo(0,-100,14,-108);X.quadraticCurveTo(46,-112,48,-56);X.quadraticCurveTo(0,-42,-48,-56);fs('#fbedc4',5);X.beginPath();X.moveTo(-48,-62);X.quadraticCurveTo(0,-46,48,-62);X.lineWidth=12;X.strokeStyle=INK;X.stroke();X.lineWidth=7;X.strokeStyle='#3a2a22';X.stroke();X.beginPath();X.ellipse(0,-54,80,14,0,.35,2.8);X.lineWidth=3;X.strokeStyle='#4b3626';X.stroke()}};
const PL={R:['#eef0fb','#a9b4e6'],U:['#ffe2d0','#f2a68c'],I:['#f0bd8b','#c98450'],A:['#ffdcc0','#e8a279'],C:['#ffd9a0','#dd9a54']},IR={R:'#5aa0e8',U:'#2f9a6a',I:'#7a4420',A:'#8a5a2a',C:'#4a7a2a'};
function ballP(x,y,r,rot){at(x,y,rot,r/30,()=>{ell(0,0,30,30);const g=X.createRadialGradient(-9,-11,2,0,0,32);g.addColorStop(0,'#fff');g.addColorStop(1,'#c9cbe0');fs(g,4);const pn=(a,b,k)=>{X.beginPath();for(let i=0;i<5;i++){const q=i*1.2566-1.57+k;X.lineTo(a+Math.cos(q)*8,b+Math.sin(q)*8)}X.closePath();fs(INK)};pn(0,0,0);X.save();ell(0,0,29,29);X.clip();for(let i=0;i<5;i++){const q=i*1.2566+1.57-3.14159;pn(Math.cos(q)*27,Math.sin(q)*27,3.14);X.beginPath();X.moveTo(Math.cos(q)*8,Math.sin(q)*8);X.lineTo(Math.cos(q)*20,Math.sin(q)*20);X.lineWidth=2.5;X.strokeStyle=INK;X.stroke()}X.restore()})}
function cup(x,y,r,t){at(x,y,r,1,()=>{for(let k=0;k<3;k++){const p=(t*.7+k*.33)%1;X.beginPath();X.moveTo(-12+k*12,-34-p*34);X.quadraticCurveTo(-4+k*12+Math.sin(t*4+k)*8,-46-p*34,-12+k*12,-58-p*34);X.lineWidth=6;X.strokeStyle=`rgba(255,255,255,${.8*Math.sin(p*3.14)})`;X.stroke()}X.beginPath();X.arc(30,-4,14,-1.4,1.4);X.lineWidth=13;X.strokeStyle=INK;X.stroke();X.lineWidth=6;X.strokeStyle='#e8434f';X.stroke();X.beginPath();X.moveTo(-28,-24);X.lineTo(28,-24);X.lineTo(22,26);X.quadraticCurveTo(0,34,-22,26);X.closePath();fs('#e8434f',5);ell(0,-24,28,8);fs('#5a3018',4);X.fillStyle='rgba(255,255,255,.4)';X.fillRect(-19,-10,6,28)})}
function hero(w0,t,x,y,s,o={}){const w=w0[0];const m=lvl(w0,t),tk=talk(w0,t),b=Math.sin(t*3+(o.k||0))*4-(tk?m*10:0);at(x,y+b*s,(o.rot||0)+Math.sin(t*2.1+(o.k||0))*.03+(tk?Math.sin(t*9)*.03:0),s,()=>{
 const sw=Math.sin(t*8)*(tk?14:4);const L1=o.hl||[-112,20-sw],R1=o.hr||[112,10+sw];
 arm([-66,28],L1,[-18,26],PL[w][1]);arm([66,28],R1,[18,26],PL[w][1]);
 plate(...PL[w]);face(t,{w:w0,iris:IR[w],skin:PL[w][1],...o});HAT[w](t);o.prop&&o.prop(L1,R1)})}
// compass host
function compass(t,x,y,s,o={}){const m=lvl('N',t),tk=talk('N',t);at(x,y-m*9*s+Math.sin(t*3)*3*s,Math.sin(t*2)*.03+(tk?Math.sin(t*8)*.035:0)+(o.rot||0),s,()=>{
 for(const k of [-1,1]){X.beginPath();X.moveTo(k*26,70);X.lineTo(k*28,104);X.lineWidth=14;X.strokeStyle=INK;X.stroke();X.lineWidth=7;X.strokeStyle='#d18a1e';X.stroke();ell(k*34,107,20,10);fs('#7b3f1d',4.5)}
 const pt=o.point;arm([72,20],pt||[112,26+Math.sin(t*7)*(tk?16:4)],[10,24],'#e8a62c');arm([-72,20],[-108,34-Math.sin(t*7)*(tk?14:4)],[-10,24],'#e8a62c');
 X.beginPath();X.arc(0,-98,17,0,7);X.lineWidth=16;X.strokeStyle=INK;X.stroke();X.lineWidth=8;X.strokeStyle='#ffce4d';X.stroke();rr(-15,-92,30,18,5);fs('#e8a62c',4.5);
 X.save();X.shadowColor='rgba(20,10,50,.45)';X.shadowBlur=24*S;X.shadowOffsetY=10*S;ell(0,0,84,84);fs(INK);X.restore();let g=X.createLinearGradient(-60,-70,60,80);g.addColorStop(0,'#fff0b0');g.addColorStop(.3,'#ffc93f');g.addColorStop(1,'#b8690f');ell(0,0,80,80);fs(g,5);g=X.createRadialGradient(-20,-26,6,0,0,70);g.addColorStop(0,'#fffdf2');g.addColorStop(1,'#e9d9ad');ell(0,0,65,65);fs(g,4.5);
 for(let i=0;i<24;i++){const q=i*Math.PI/12;X.beginPath();X.moveTo(Math.cos(q)*62,Math.sin(q)*62);X.lineTo(Math.cos(q)*(i%6?57:51),Math.sin(q)*(i%6?57:51));X.lineWidth=i%6?2.5:5;X.strokeStyle='#8a6a3a';X.stroke()}
 X.save();X.translate(0,8);X.scale(.55,.55);X.rotate(Math.sin(t*1.7)*.5+(tk?Math.sin(t*6)*.5:0)+(o.spin||0));poly([0,-60],[10,0],[-10,0]);fs('#ee3f4e',3.5);poly([0,60],[10,0],[-10,0]);fs('#4a7be0',3.5);X.restore();
 X.save();X.scale(.82,.82);X.translate(0,-3);face(t,{w:'N',iris:'#c2571a',skin:'#e6c98a',look:o.look,brow:o.brow,mood:o.mood,lid:o.lid,cheek:0});X.restore();X.beginPath();X.arc(0,0,58,3.5,4.3);X.lineWidth=6;X.strokeStyle='rgba(255,255,255,.85)';X.stroke()})}
// paper plane host
function plane(t,x,y,s,o={}){at(x,y,o.rot||0,s,()=>{X.save();X.shadowColor='rgba(20,10,50,.4)';X.shadowBlur=24*S;X.shadowOffsetY=12*S;poly([-120,-70],[150,-10],[-80,90]);fs(INK);X.restore();poly([-120,-70],[150,-10],[-46,28]);fs('#fff',6);poly([-120,-70],[150,-10],[-80,90],[-46,28]);fs('#f3f0ff',6);poly([-46,28],[150,-10],[-80,90]);fs('#c5bdf0',6);poly([-120,-70],[150,-10],[-46,28]);fs('#fbfaff',6);for(let k=0;k<4;k++){X.beginPath();X.moveTo(-96+k*8,-52+k*18);X.lineTo(70-k*34,-14+k*8);X.lineWidth=2.5;X.strokeStyle='#bcd3f5';X.stroke()}poly([150,-10],[96,-22],[88,2]);fs('#ff5c7a',5);X.save();X.translate(2,-14);X.scale(.8,.8);face(t,{w:'P',iris:'#7a4bd6',skin:'#d8d0f5',...o});X.restore()})}
function trail(t,f,n=9){for(let k=1;k<n;k++){const a=f(t-k*.05);X.save();X.globalAlpha=.75*(1-k/n);ell(a[0],a[1],10*(1-k/n)+3,10*(1-k/n)+3);fs('#fff',3);X.restore()}}
function label(s,x,y,sc,rot=0,c='#fff7e2',z=46,f=INK){if(sc<=0)return;at(x,y,rot,sc,()=>{X.font=`${z}px Lilita`;const w=X.measureText(s).width+56;rr(-w/2,-z*.78+8,w,z*1.56,20);fs(INK);rr(-w/2,-z*.78,w,z*1.56,20);fs(c,6);X.textAlign='center';X.textBaseline='middle';X.fillStyle=f;X.fillText(s,0,3)})}
const HUDK=[[0,0,0],[GT.USA.land+.3,1,57.5],[GT.IND.land+.3,2,76.7],[GT.ARG.land+.3,3,93],[GT.COL.land+.5,4,99.7]];
function hud(t){const a=bk(P(t,L(6)-.1,.5))*(1-P(t,L(20)-.2,.3));if(a<=0)return;let n=0,p=0,pop=0;for(const [s,k,v] of HUDK){const u=P(t,s,.7);if(u>0){p=lp(p,v,ou(u));n=k;pop=k?1-P(t,s,.4):0}}
 X.save();X.translate(960,-150+225*a);const B=860;rr(-B/2,-44,B,100,34);fs(INK);rr(-B/2,-52,B,100,34);const g=X.createLinearGradient(0,-52,0,48);g.addColorStop(0,'#fffaf0');g.addColorStop(1,'#f0dfb8');fs(g,7);
 at(-365,-2,0,1+pop*.5,()=>txt(n+'',0,2,78,'#ff5a4a',INK,11));X.fillStyle=INK;X.font='34px Lilita';X.textAlign='left';X.textBaseline='middle';X.fillText(n==1?'COUNTRY':'COUNTRIES',-325,0);
 for(let i=0;i<10;i++){const x=-108+i*37,f=cl(p/10-i);const hx=(r)=>{X.beginPath();for(let k=0;k<6;k++){const q=k*Math.PI/3+Math.PI/6;X.lineTo(x+Math.cos(q)*r,-2+Math.sin(q)*r)}X.closePath()};hx(20);fs('#352a5c',4);if(f>0){X.save();hx(17);X.clip();X.fillStyle=p>90?'#ff4d5e':p>70?'#ffb224':'#35cc6d';X.fillRect(x-20,18-40*f,40,60);X.fillStyle='rgba(255,255,255,.35)';X.fillRect(x-20,-14,40,7);X.restore()}}
 at(350,-2,0,1+pop*.25,()=>txt((p>99?p.toFixed(1):Math.round(p))+'%',0,2,p>99?50:58,p>90?'#ff4d5e':INK,p>90?INK:'#fff',p>90?9:0));X.restore()}
const CC={N:'#ffd34d',R:'#9fc4ff',U:'#ff8d8d',I:'#ffb066',A:'#9adcff',C:'#ffe05a',P:'#d3b8ff'};
function caps(t){for(const l of TM.lines){if(t<l.s-.05||t>l.e+.22)continue;const ws=l.text.split(' ');const ch=[];{const sen=[];let c=[];ws.forEach(w=>{c.push(w);if(/[.?!]$/.test(w)){sen.push(c);c=[]}});if(c.length)sen.push(c);for(const q of sen){const len=q.join(' ').length,n=Math.ceil(len/34);const last=ch[ch.length-1];if(n==1&&last&&last.one&&last.join(' ').length+len<27){last.push(...q);continue}let a=[],k=1;q.forEach((w,i)=>{a.push(w);const L0=q.slice(0,i+1).join(' ').length;if(k<n&&(L0>=len*k/n-4)){ch.push(a);a=[];k++}});if(a.length){a.one=n==1;ch.push(a)}}}const wt=w=>w.replace(/\W/g,'').length+1.6+(/[.?!,]$/.test(w)?2.4:0),tot=ws.reduce((s,w)=>s+wt(w),0);let a=l.s,d=l.e-l.s;let wi=0;const M=ch.map(c=>c.map(w=>{wi++;return[w,l.w[wi-1],l.w[wi]]}));let k=M.findIndex(c=>t<c[c.length-1][2]);if(k<0)k=M.length-1;const cur=M[k];X.font='66px Baloo';X.textBaseline='middle';X.textAlign='left';const sp=24,wd=cur.map(q=>X.measureText(q[0]).width),tw=wd.reduce((a,b)=>a+b,0)+sp*(cur.length-1);let x=960-tw/2;const y=1000;cur.forEach((q,i)=>{const on=t>=q[1]-.03,ac=on&&t<q[2],p=P(t,q[1]-.03,.16),s=ac?1+.09*Math.sin(cl(p)*Math.PI)+.03:1;at(x+wd[i]/2,y-(ac?5:0),0,s,()=>{X.globalAlpha=on?1:.55;X.font='66px Baloo';X.textAlign='center';X.lineJoin='round';X.lineWidth=17;X.strokeStyle=INK;X.strokeText(q[0],0,5);X.strokeText(q[0],0,0);X.fillStyle=ac?CC[l.who]:'#fff';X.fillText(q[0],0,0);X.globalAlpha=1});x+=wd[i]+sp});break}}
function confetti(t,t0,n=130){const q=t-t0;if(q<0||q>2.6)return;for(let i=0;i<n;i++){const s=i%2?1:-1,x=960+s*(980-q*0)-s*(300+h(i)*1100)*ou(cl(q/1.1)),y=900-(500+h(i+5)*620)*Math.sin(cl(q/1.3)*1.57)+Math.max(0,q-.8)*420*(.6+h(i+9)*.6);at(x+Math.sin(t*4+i)*16,y,t*6*(h(i+2)-.5)+i,1,()=>{X.scale(Math.cos(t*9+i),1);rr(-11,-7,22,14,3);fs(['#ff4d5e','#ffd21f','#35cc6d','#3d8bff','#ff8e24','#c06bff'][i%6],2.5)})}}
const clouds=t=>{const p=P(t,0,1.15);if(p>=1)return;for(let i=0;i<14;i++){const s=i%2?1:-1,x=960+s*(100+h(i)*600+ou(p)*1700),y=h(i+20)*1080;X.save();X.globalAlpha=1-p*.3;at(x,y,0,1.5+h(i+4)+p*2,()=>{for(const [a,b,r] of [[-90,10,60],[-30,-25,80],[50,-10,70],[110,15,50]]){ell(a,b+8,r,r*.8);fs('#cfe3fb')}for(const [a,b,r] of [[-90,10,58],[-30,-25,78],[50,-10,68],[110,15,48]]){ell(a,b,r,r*.8);fs('#fff')}});X.restore()}};
const pt=(a,b,t)=>a.map((v,i)=>lp(v,b[i],t));
function over(t){if(t>=T2)return over2(t);X.setTransform(S,0,0,S,0,0);X.lineJoin=X.lineCap='round';
 let g=X.createRadialGradient(960,520,500,960,540,1180);g.addColorStop(0,'rgba(20,8,50,0)');g.addColorStop(1,'rgba(20,8,50,.5)');X.fillStyle=g;X.fillRect(0,0,1920,1080);
 // speed lines when the camera whips
 const c1=camAt(t),c0=camAt(t-1/30),v=Math.hypot(...c1.p.map((a,i)=>a-c0.p[i]));if(v>1.1){X.save();X.globalAlpha=cl((v-1.1)/3)*.5;for(let i=0;i<34;i++){const q=i/34*6.283+h(i+Math.floor(t*30))*.2,r=720+h(i*3+Math.floor(t*30))*180;poly([960+Math.cos(q)*r,540+Math.sin(q)*r*.75],[960+Math.cos(q-.012)*1400,540+Math.sin(q-.012)*1400],[960+Math.cos(q+.012)*1400,540+Math.sin(q+.012)*1400]);X.fillStyle='#fff';X.fill()}X.restore()}
 // Russia
 {let p=[5,2.2,-1];const mv=[[GT.USA.in-.15,[-27,2.2,-3]],[GT.IND.land-.1,[-32,2.2,-4]],[GT.ARG.in-.05,[-20.5,1.6,1.5]],[GT.COL.in-.1,[-38,5.5,-13]]];let hop=0;for(const [a,q] of mv){const u=io(P(t,a,.7));p=pt(p,q,u);hop+=Math.sin(u*Math.PI)*6}const s=pr(p[0],p[1]+hop+1.2,p[2]);let k=s[2]*lp(5.2,4.0,P(t,GT.ARG.land,.5))/150;const o={k:1,look:[Math.sin(t*.8)*.5,.1],mood:.6,lid:.3};
  if(t<L(1))Object.assign(o,{lid:.42,mood:.8,look:[0,-.1]});if(t>=L(1)&&t<L(2))Object.assign(o,{lid:.36,mood:1,look:[.3,-.3],hr:[96,-20]});
  if(t>=L(2)&&t<L(4)){const w=P(t,L(2)+1,.6);Object.assign(o,{lid:0,brow:-1*w,mood:-.8*w,look:[Math.sin(t*9)*.7,.3],sweat:w>.5})}if(t>=L(3)&&t<E(3)+.1)k*=1+.12*Math.sin(P(t,L(3),.3)*3.14);
  if(t>=L(4)&&t<L(6))Object.assign(o,{lid:0,look:[.6,-.6],mood:-.3,brow:-.6});if(t>=GT.USA.in&&t<L(9))Object.assign(o,{look:[1,-.4],lid:.3});if(t>=L(9)&&t<L(11))Object.assign(o,{look:[.7,.1],lid:.45,mood:.8,hr:[118,-26+Math.sin(t*6)*6]});
  if(t>=L(14)&&t<L(17))Object.assign(o,{lid:0,sweat:1,brow:-.8,mood:-.6,look:[Math.sin(t*5)*.8,0]});if(t>=L(19))Object.assign(o,{lid:.36,mood:.8,look:[.3,.2]});if(t>L(20))Object.assign(o,{lid:0,brow:-1,mood:-.7,sweat:1,look:[Math.sin(t*7),-.5]});
  if(t>BURST){o.rot=(t-BURST)*3}
  if(p[0]>-60)hero('R',t,s[0],s[1]-(t>BURST?(t-BURST)*500:0),k*bk(P(t,.8,.5)),o)}
 // guests
 const gu=(w,c,o0,off=[0,0])=>{const Q=GT[c];if(t<Q.in)return;const u=io(P(t,Q.land+.05,.75)),inp=bk(P(t,Q.in,.7)),side=c=='USA'?1:c=='IND'?.3:-1;const a=[Q.H[0]+(1-inp)*side*70,Q.H[1]+1.6+(1-inp)*16+Math.sin(t*3)*.35,Q.H[2]+1],b=[cen[c][0]+off[0],2.6,cen[c][1]+off[1]],p=pt(a,b,u);p[1]+=Math.sin(u*Math.PI)*(c=='COL'?1:7);const s=pr(...p);let k=s[2]*(c=='USA'?5.4:c=='COL'?4.2:4.6)/150;if(t>GT.COL.land+1)k*=.85;const o={k:c.length+c.charCodeAt(0),look:[Math.sin(t*.9+c.charCodeAt(0))*.6,.05],mood:.8,...o0(t)};if(t>BURST){o.rot=(t-BURST)*(side*4);o.lid=0;o.mood=-.5;o.brow=-1}hero(w,t,s[0],s[1]-(t>BURST?(t-BURST)*(420+side*90):0),k,o)};
 gu('U','USA',t=>t<GT.USA.land?{lid:.32,mood:1,look:[-.6,.4],hr:[100,-34]}:t<L(11)?{lid:0,brow:-1,mood:-.7,look:[Math.sin(t*6),Math.cos(t*4)*.3],sweat:1}:t>L(13)-.2&&t<L(14)?{lid:0,brow:1,mood:-1,look:[.3,.8],hl:[-104,-40+Math.sin(t*20)*8],hr:[104,-40-Math.sin(t*20)*8]}:{lid:.2,mood:-.3,brow:-.3},[0,2]);
 gu('I','IND',t=>({mood:1,look:t<E(12)&&t>L(12)?[.2,0]:[.6,0],hr:[116,-18+Math.sin(t*5)*5],prop:(l,r)=>at(r[0],r[1]-4,Math.sin(t*5)*.12,1,()=>{rr(-3.5,-10,7,62,3);fs('#cfd4e6',4);rr(-32,-74,64,64,14);fs('#2f6fe0',5);X.font='54px Lilita';X.textAlign='center';X.textBaseline='middle';X.fillStyle='#fff';X.fillText('P',0,-40)})}),[4.5,2]);
 const kick=L(15)+1.45;gu('A','ARG',t=>({mood:1,brow:t>L(15)?.5:0,look:t<kick?[.7,.5]:[.4,-.3],prop:(l,r)=>{if(t<kick){const j=Math.abs(Math.sin(t*5))*46;ballP(r[0]+2,r[1]-42-j,28,t*5)}}}),[0,0]);
 {const q=t-kick;if(q>0&&q<.62){const s=pr(cen.ARG[0],5,cen.ARG[1]);const u=q/.62;ballP(lp(s[0]+190,1150,u),lp(s[1]-90,480,u)-Math.sin(u*3.1)*180,lp(50,1050,u*u*u),t*16)}}
 gu('C','COL',t=>({mood:1,look:t<GT.COL.land?[0,.2]:[.3,0],lid:t>GT.COL.land+1?.25:0,hr:[114,-6],prop:(l,r)=>cup(r[0]+4,r[1]-26,Math.sin(t*4)*.12,t)}),[0,.5]);
 // compass
 {const inn=bk(P(t,1.15,.45))*(1-P(t,L(20)-.1,.3))+bk(P(t,L(21)-.25,.4));const cl2=t>=L(21)-.3;let hide=0;for(const i of [1,3,7,9,10,12,13,15,17,19]){hide=Math.max(hide,P(t,L(i)-.2,.2)*(1-P(t,E(i)-.02,.22)))}const k=inn*(1-hide);if(k>.01){if(cl2)compass(t,960,1080-430*k,2.0,{look:[0,.1],brow:.6,mood:1,spin:t*9,point:[118,-52+Math.sin(t*14)*10]});else compass(t,205,1150-360*k,1.15,{look:[.8,-.45],brow:t>L(16)&&t<L(17)?-.5:.2,mood:.9,point:[118,-28+Math.sin(t*6)*9]})}}
 // paper plane
 const pf=(a,b,hx,hy)=>q=>{const i=P(q,a,.75),o=P(q,b,.6);const x=lp(-300,hx,ou(i))+o*o*2100,y=lp(hy+360,hy,ou(i))-Math.sin(i*6.28)*170-o*o*520;return[x,y+Math.sin(q*3)*10*(i>=1?1:0),i<1?(1-i)*-1.2+Math.sin(i*6.28)*-.4:-.25*o+Math.sin(q*3)*.05]};
 for(const [a,b,x,y,o] of [[L(5)-.45,E(5)+1.0,560,600,{look:[.2,.1],brow:-.2,mood:1}],[L(20)-.4,E(20)+.05,960,560,{look:[0,0],brow:-.6,mood:1}]])if(t>a&&t<b+.7){const f=pf(a,b,x,y);trail(t,f);const q=f(t);plane(t,q[0],q[1],1.75,{...o,rot:q[2]})}
 // graphics
 const pop=(a,b)=>bk(P(t,a,.28))*(1-P(t,b,.18));
 big(Math.round(1710*ou(P(t,CHOP,1.7))).toLocaleString('en-US'),960,220,230,pop(CHOP,L(3)-.1),-.03);label('TILES',960,385,pop(CHOP+.9,L(3)-.1),.02);
 label('1 TILE = 10,000 km²',960,170,pop(L(4)+.9,L(4)+2.3),-.02,'#ffd34d',62);
 {const k=pop(L(5)+1.1,E(5)+1.35);if(k>0)at(1330,520,.03,k,()=>{rr(-370,-170,740,360,40);fs(INK);rr(-370,-182,740,360,40);fs('#fff7e2',9);txt('YOUR GUESS?',0,-105,74,'#ff5a4a',INK,11);const cd=t-E(5)+.35,n=3-Math.floor(cl(cd/.5,0,2.99));for(let i=0;i<3;i++){rr(-235+i*165,-45,140,170,22);fs('#352a5c',7);const d=Math.floor(h(i+Math.floor(t*14))*10);txt(t>L(5)+1.6?'?':d+'',-165+i*165,45,130,'#ffd34d',INK,10)}});}
 const PC=[[L(8),E(8)+.3,'58%'],[L(11)+.65,L(12)-.2,'77%'],[L(14)+.75,L(15)-.15,'93%'],[L(18)+.75,L(19)-.1,'99.7%']];for(const [a,b,s] of PC)big(s,s=='99.7%'?960:1560,s=='99.7%'?420:830,s=='99.7%'?330:210,pop(a,b),-.05);
 label('GAP: 114 TILES',960,830,pop(L(16)+.9,L(17)-.25),-.03,'#ffd34d',62);
 {const k=pop(GT.COL.land+.62,L(18)+.55);if(k>0)at(960,470,-.09,k,()=>{rr(-430,-120,860,250,36);fs(INK);rr(-430,-134,860,250,36);fs('#fffbe9',16,'#1ea957');txt('PERFECT FIT!',0,-8,140,'#1ea957','#fff',0)})}
 {const k=pop(L(21)+.5,99);if(k>0){big(Math.floor(h(Math.floor(t*22))*150+40)+'?',960,230,290,k*(1+.05*Math.sin(t*20)),Math.sin(t*9)*.03)}}
 hud(t);confetti(t,GT.COL.land+.6);confetti(t,BURST,90);clouds(t);caps(t);
 const fl=(a,d=.16)=>{const q=t-a;return q>=0&&q<d?1-q/d:0},F=Math.max(fl(GT.COL.land+.6,.22),fl(BURST)*.7,fl(CHOP)*.35);if(F){X.fillStyle=`rgba(255,255,255,${F})`;X.fillRect(0,0,1920,1080)}
 const fo=P(t,TM.dur-.35,.33);if(fo){X.fillStyle=`rgba(15,8,35,${fo})`;X.fillRect(0,0,1920,1080)}}
function draw3(t){const nw=t>=T2;for(const m of [base,gst,ink,foam,gink])m.visible=!nw;if(nw)return draw32(t);hide2();const c=seaAt(t);sea.material.color.copy(c);sc.background=c;cx1.offset.set(t*.012,t*.018);cx2.offset.set(-t*.015,t*.01);tiles(t);setCam(t);ren.render(sc,cam)}
//@@SCENES
window.film={chk(t){setCam(t);over(t)},frames:Math.round(TM.dur*30),size(w,ss=1.5){W=w;Hh=Math.round(w*9/16/2)*2;S=W/1920;ren.setPixelRatio(1);ren.setSize(Math.round(W*ss),Math.round(Hh*ss),false);cv=document.createElement('canvas');cv.width=W;cv.height=Hh;X=cv.getContext('2d');X.imageSmoothingQuality='high'},
 draw(t,o={}){const a=camAt(t),b=camAt(t+1/60);const v=Math.hypot(...a.p.map((q,i)=>q-b.p[i]))+Math.hypot(...a.l.map((q,i)=>q-b.l[i]));const N=o.N||Math.min(5,1+Math.floor(v/.45));X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;for(let i=0;i<N;i++){draw3(t+(N>1?(i/N-.0)/60:0));X.globalAlpha=1/(i+1);X.drawImage(ren.domElement,0,0,W,Hh)}X.globalAlpha=1;setCam(t);over(t);return cv},info(){return []}};
window.ready=(async()=>{for(const [n,b] of [['Lilita',f1],['Baloo',f2]]){const f=new FontFace(n,b);await f.load();document.fonts.add(f)}})();
window.EV={T2,ev2:EV2,CHOP,EMPTY,BURST,GT,kick:L(15)+1.45};
