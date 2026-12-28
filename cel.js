import * as T from 'three';
/* anime cel shading: flat base colour + one hand-picked shadow colour, optional soft edge, halftone, hair light ring */
const hsl=(c,h,s,l)=>{const q=new T.Color(c),a={};q.getHSL(a);q.setHSL((a.h+h+1)%1,Math.min(1,a.s*s),a.l*l);return q};
const v3=c=>`vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`;
export function cel(c,x={},st={}){const kind=x.k??(x.strand?'hair':'');const base=new T.Color(c);const a={};base.getHSL(a);
 const sh=x.sh?new T.Color(x.sh):kind=='skin'?new T.Color(st.skinSh??'#d98a78'):st.mul?new T.Color(st.mul).multiply(base):a.l>.86?new T.Color('#c9bfd6').multiply(base):hsl(c,a.h>.12&&a.h<.62?.035:-.03,st.shS??1.12,st.shL??.56);
 const m=new T.MeshLambertMaterial({color:c,side:x.side??T.FrontSide});m.userData.ol=st.ol;m.userData.k=kind||(x.gloss?'metal':'cloth');m.userData.sss=sh.getHexString();
 const soft=st.soft??0,ht=st.half??0,rim=st.rim??.35,hi=kind=='hair'?(st.hair??.6):0,gl=x.gloss?.8:0;const hc=new T.Color(x.hi??st.hi??'#ffffff');
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('void main() {','varying vec3 vOP;void main() {vOP=position;');
  s.fragmentShader=s.fragmentShader.replace('void main() {','varying vec3 vOP;void main() {').replace('#include <opaque_fragment>',`{vec3 dl=reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(.02));float lu=max(dl.r,max(dl.g,dl.b));
  float aa=clamp(fwidth(lu)*.75,.004,.12);float k=${soft?`smoothstep(.10,${(.10+soft).toFixed(3)},lu)`:`smoothstep(${(st.cut??.27).toFixed(2)}-aa,${(st.cut??.27).toFixed(2)}+aa,lu)`};
  vec3 B=diffuseColor.rgb,S=B*${v3(new T.Color(sh.r/Math.max(base.r,.01),sh.g/Math.max(base.g,.01),sh.b/Math.max(base.b,.01)))};
  vec3 V=normalize(vViewPosition);float fr=1.-clamp(dot(V,normal),0.,1.);
  ${ht?`{vec2 g=mat2(.7071,.7071,-.7071,.7071)*gl_FragCoord.xy/${ht.toFixed(1)};vec2 c=fract(g)-.5;float r=.62*(1.-smoothstep(.02,.62,lu));float d=1.-smoothstep(r-.08,r+.08,length(c));k=1.-d;k=mix(k,0.,1.-smoothstep(.0,.05,lu));}`:''}
  vec3 O=mix(S,B,k);
  ${soft?`O=mix(O,O*vec3(.90,.88,1.02),smoothstep(1.2,.4,vOP.y)*.35);O+=B*vec3(1.,.72,.55)*.10*smoothstep(.0,.35,k)*(1.-smoothstep(.55,1.,k));`:`O=mix(O,S*vec3(.80,.78,.92),smoothstep(.02,.0,lu)*smoothstep(.55,.95,fr)*.55);`}
  vec3 up=normalize((viewMatrix*vec4(.75,.55,-.45,0.)).xyz);O+=smoothstep(.60,.66,fr)*smoothstep(.25,.35,dot(up,normal))*${rim.toFixed(2)}*mix(B,vec3(1.),.55);
  ${hi?`{vec3 q=vOP-vec3(0.,.045,-.015);float e=q.y/length(q),an=atan(q.x,q.z);float z=.055*abs(fract(an*4.2)*2.-1.)+.03*abs(fract(an*9.7+.3)*2.-1.);float b=smoothstep(.50+z,.515+z,e)*(1.-smoothstep(.66-z*.9,.675-z*.9,e));O=mix(O,${v3(hc)},b*${hi.toFixed(2)}*mix(.35,1.,k));}`:''}
  ${st.strands&&kind=='hair'?`{float an=atan(vOP.x,vOP.z+.02);float w=sin(vOP.y*17.+an*2.)*.5;float q=sin(an*19.+w*3.)+.55*sin(an*43.+w*5.+vOP.y*9.);float px=fwidth(q);float ln=1.-smoothstep(.0,.07+px,abs(q-1.05));O=mix(O,S*vec3(.42,.38,.5),ln*.85);}`:''}${gl?`{vec3 L=normalize((viewMatrix*vec4(-.35,.8,.62,0.)).xyz);O+=smoothstep(.93,.95,dot(normalize(L+V),normal))*.8;}`:''}
  ${st.lit?'vec3 T0=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02));float tm=max(T0.r,max(T0.g,T0.b));O*=mix(vec3(1.),T0/max(tm,.01),.75)*mix(.80,1.,smoothstep(.35,1.1,tm));':''}outgoingLight=O;}
#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>['cel',kind,sh.getHexString(),base.getHexString(),soft,ht,rim,hi,gl,hc.getHexString(),st.lit,st.strands,st.cut].join('_');return m}
/* one lock of hair: a tapered, ridged ribbon along a bezier */
export function lock(P,w,th,cen=[0,.045,-.015],o={}){const V=a=>new T.Vector3(...a);const c=new T.CubicBezierCurve3(...P.map(V)),N=16,K=8,C=V(cen);const pos=[],nor=[],ix=[];
 for(let i=0;i<=N;i++){const t=i/N,p=c.getPoint(t),tg=c.getTangent(t).normalize();let out=p.clone().sub(C);out.addScaledVector(tg,-out.dot(tg));if(out.lengthSq()<1e-6)out.set(0,0,1);out.normalize();const sd=new T.Vector3().crossVectors(tg,out);const a=o.peak??.32;const pf=t<a?(o.root??.5)+(1-(o.root??.5))*Math.sin(t/a*Math.PI/2):Math.max(.0,1-((t-a)/(1-a))**(o.pw??1.55));
  for(let k=0;k<K;k++){const q=k/K*Math.PI*2,x=Math.cos(q),y=Math.sin(q);const ry=y>0?y**.8:y*.55;const v=p.clone().addScaledVector(sd,x*w*pf).addScaledVector(out,ry*th*pf);pos.push(v.x,v.y,v.z);const n=sd.clone().multiplyScalar(x*.9).addScaledVector(out,y*.9+.25);const s=p.clone().sub(C).normalize();n.normalize().lerp(s,o.nb??.45).normalize();nor.push(n.x,n.y,n.z)}}
 for(let i=0;i<N;i++)for(let k=0;k<K;k++){const a=i*K+k,b=i*K+(k+1)%K,d=a+K,e=b+K;ix.push(a,b,d,b,e,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
 /* winding check */
 {const A=new T.Vector3(pos[ix[60]*3],pos[ix[60]*3+1],pos[ix[60]*3+2]),B=new T.Vector3(pos[ix[61]*3],pos[ix[61]*3+1],pos[ix[61]*3+2]),D=new T.Vector3(pos[ix[62]*3],pos[ix[62]*3+1],pos[ix[62]*3+2]);const n=B.clone().sub(A).cross(D.clone().sub(A));const m=c.getPoint(Math.floor(60/6/K)/N+.03);if(n.dot(A.clone().sub(m))<0)for(let i=0;i<ix.length;i+=3){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}}
 /* outline pushes along true geometric normals */
 const oN=new Float32Array(pos.length);for(let i=0;i<=N;i++){const p=c.getPoint(i/N);for(let k=0;k<K;k++){const j=(i*K+k)*3;let x=pos[j]-p.x,y=pos[j+1]-p.y,z=pos[j+2]-p.z,l=Math.hypot(x,y,z);if(l<1e-5){const tg=c.getTangent(1);x=tg.x;y=tg.y;z=tg.z;l=1}oN[j]=x/l;oN[j+1]=y/l;oN[j+2]=z/l}}g.setAttribute('oN',new T.BufferAttribute(oN,3));g.setIndex(ix);return g}
/* ---- anime face, drawn on the head texture ---- */
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const bz=(p,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i])};
export function drawAnime(c,o){const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(c.width/1024,c.height/1024);g.lineCap=g.lineJoin='round';
 const e={ink:'#1d1220',open:1,px:0,py:0,brow:0,browY:0,mouth:'line',m:0,ex:168,ey:505,ew:84,eh:80,tilt:16,iw:.60,ih:.94,i0:'#2a1408',i1:'#c8641e',i2:'#ffd27a',my:752,mw:46,lash:17,bw:1,bc:'#2a1a22',lid:0,lipc:'#c05a58',line:7,...o};
 const st=e.style;if(st=='adult'){e.mw=Math.min(e.mw,56);if(o.pr&&o.pr<41)e.small=.72}
 for(const s of[-1,1]){g.save();g.translate(512+s*e.ex,e.ey);
  /* blush under the eye */
  if(e.blush){const q=g.createRadialGradient(s*14,e.eh+34,4,s*14,e.eh+34,74);q.addColorStop(0,`rgba(255,104,96,${.42*e.blush})`);q.addColorStop(1,'rgba(255,104,96,0)');g.fillStyle=q;g.fillRect(-120,0,240,220);g.strokeStyle=`rgba(214,72,70,${.55*e.blush})`;g.lineWidth=5;for(let i=-1;i<2;i++){g.beginPath();g.moveTo(s*14+i*20+6,e.eh+24);g.lineTo(s*14+i*20-6,e.eh+44);g.stroke()}}
  g.scale(s,1);
  const w=e.ew,ang=Math.max(0,e.brow),sad=Math.max(0,-e.brow);let op=cl(e.open,0,1.25)*(1-.62*cl(e.lid));const h=e.eh*op;
  if(e.happy||op<.1){g.strokeStyle=e.ink;g.lineWidth=e.lash*.95;g.beginPath();if(e.happy){g.moveTo(-w*.92,30);g.quadraticCurveTo(0,-62,w*1.02,22)}else{g.moveTo(-w*.95,18);g.quadraticCurveTo(0,58,w*1.05,4)}g.stroke()}
  else{const T=e.tilt+ang*10-sad*16;const U=[[-w,14+ang*16],[-w*.72,-h*(1.02-.42*ang)+ang*8],[w*.30,-h*(1.34-.10*ang)+sad*6],[w*1.02,-T]];const Lw=[[w*1.02,-T],[w*.84,h*(st=='sharp'?.74:.98)],[-w*.30,h*(st=='sharp'?.98:1.12)],[-w,14+ang*16]];
   const shape=()=>{g.beginPath();g.moveTo(...U[0]);g.bezierCurveTo(...U[1],...U[2],...U[3]);g.bezierCurveTo(...Lw[1],...Lw[2],...Lw[3]);g.closePath()};
   g.save();shape();g.fillStyle=st=='ink'?'#fffaf0':'#fdfcff';g.fill();g.clip();
   const X=e.px*24*s-w*.03,Y=e.py*18+2+(st=='sharp'?-4:2),R=w*e.iw*(e.small??1),Q=e.eh*e.ih*(e.small??1)*(st=='soft'?1.02:.92);
   const q=g.createLinearGradient(0,Y-Q,0,Y+Q);q.addColorStop(0,e.i0);q.addColorStop(.42,e.i1);q.addColorStop(1,e.i2);g.fillStyle=q;g.beginPath();g.ellipse(X,Y,R,Q,0,0,7);g.fill();
   if(st!='ink'){g.save();g.beginPath();g.ellipse(X,Y,R,Q,0,0,7);g.clip();g.strokeStyle='rgba(255,255,255,.20)';g.lineWidth=4;for(let i=0;i<13;i++){const a=.15+i/12*2.85;g.beginPath();g.moveTo(X+Math.cos(a)*R*.55,Y+Math.sin(a)*Q*.55);g.lineTo(X+Math.cos(a)*R*.92,Y+Math.sin(a)*Q*.92);g.stroke()}g.fillStyle='rgba(255,255,255,.26)';g.beginPath();g.ellipse(X,Y+Q*.86,R*.86,Q*.42,0,0,7);g.fill();g.restore()}
   g.strokeStyle=e.i0;g.lineWidth=st=='ink'?13:9;g.beginPath();g.ellipse(X,Y,R-3,Q-3,0,0,7);g.stroke();
   g.fillStyle=e.ink;g.beginPath();g.ellipse(X,Y-Q*.02,R*(st=='sharp'?.36:st=='ink'?.40:.46),Q*(st=='sharp'?.48:st=='ink'?.40:.46),0,0,7);g.fill();
   /* lid shadow */
   g.fillStyle=st=='ink'?'rgba(40,20,30,.30)':'rgba(70,60,130,.34)';g.beginPath();g.moveTo(-w*1.1,-h*1.6);g.lineTo(w*1.2,-h*1.6);g.lineTo(w*1.2,-T+18);g.bezierCurveTo(w*.3,-h*.86+18,-w*.7,-h*.70+18,-w*1.1,30);g.fill();
   /* highlights always sit on the same side */
   g.fillStyle='#fff';const H=(a,b,r1,r2)=>{g.beginPath();g.ellipse(X+a*s,Y+b,r1,r2,-.25*s,0,7);g.fill()};if(!e.dead){H(-R*.40,-Q*.44,R*.33,Q*.27);if(st=='soft'){H(R*.42,Q*.40,R*.20,Q*.15);H(-R*.44,Q*.50,R*.10,Q*.08)}else H(R*.42,Q*.42,R*.15,Q*.11)}
   if(e.wet){g.fillStyle='rgba(170,222,255,.80)';g.beginPath();g.ellipse(0,h*.90,w*.95,h*.34,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(-w*.3,h*.74,9,6,0,0,7);g.fill()}
   g.restore();
   /* upper lash: thick, tapered, with a wing */
   g.fillStyle=e.ink;g.beginPath();const n=26,A=[];for(let i=0;i<=n;i++)A.push(bz(U,i/n));g.moveTo(...A[0]);for(const p of A)g.lineTo(p[0],p[1]+3);const E=A[n];g.lineTo(E[0]+w*.10,E[1]+10);g.lineTo(E[0]+w*(st=='soft'?.20:.30),E[1]-(st=='soft'?14:16));for(let i=n;i>=0;i--){const u=i/n;const k=e.lash*(.30+.95*Math.sin(Math.PI*(.12+.62*u)));g.lineTo(A[i][0]+u*u*8,A[i][1]-k)}g.closePath();g.fill();
   if(st=='soft'){g.beginPath();g.moveTo(E[0]-6,E[1]+4);g.lineTo(E[0]+w*.24,E[1]+12);g.lineTo(E[0]-10,E[1]+20);g.fill()}
   /* crease and lower lash */
   g.strokeStyle=e.ink;g.globalAlpha=.75;g.lineWidth=e.line*.8;g.beginPath();for(let i=6;i<=22;i++){const p=A[i];i==6?g.moveTo(p[0],p[1]-e.lash-15):g.lineTo(p[0]+4,p[1]-e.lash-15+(i>18?(i-18)*2:0))}g.stroke();g.globalAlpha=1;
   g.lineWidth=e.line;g.beginPath();for(let i=1;i<=(st=='ink'?22:13);i++){const p=bz(Lw,i/26);i==1?g.moveTo(...p):g.lineTo(...p)}g.stroke();
   if(st=='sharp'||st=='ink'){g.lineWidth=e.line*.7;g.globalAlpha=.5;g.beginPath();g.moveTo(-w*.55,h+24);g.quadraticCurveTo(-w*.1,h+34,w*.3,h+24);g.stroke();g.globalAlpha=1}}
  /* brow */
  g.save();g.translate(4,-e.eh-48-e.browY*30+Math.max(0,e.brow)*20);g.rotate(e.brow*-.34+(st=='soft'?-.02:-.10)+0);g.rotate(0);g.fillStyle=e.bc;const b=e.bw;g.beginPath();g.moveTo(-w*.98,16+e.brow*8);g.quadraticCurveTo(-w*.1,-18*b,w*1.10,-6);g.quadraticCurveTo(-w*.05,4*b,-w*.90,34*b+e.brow*8);g.closePath();g.fill();g.restore();
  if(e.tear){const q=(e.tear%1)*170,x0=w*.18;g.fillStyle='#c6ecff';g.strokeStyle='#5a94c8';g.lineWidth=5;g.beginPath();g.moveTo(x0-13,h-2);g.lineTo(x0-16,h+40+q);g.arc(x0+4,h+44+q,20,Math.PI,0,true);g.lineTo(x0+20,h-6);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.ellipse(x0-2,h+38+q,5,10,0,0,7);g.fill()}
  g.restore()}
 /* nose: one small mark, as in hand-drawn anime */
 if(st=='adult'){const nx=e.nd??1;g.strokeStyle=e.noseC??e.ink;g.globalAlpha=.9;g.lineWidth=e.line*1.05;g.beginPath();g.moveTo(496,676);g.quadraticCurveTo(512,686,528,676);g.stroke();g.globalAlpha=1;for(const s of[-1,1]){g.globalAlpha=.5*(e.bag??1);g.lineWidth=e.line*.6;g.beginPath();g.moveTo(512+s*(e.ex-52),e.ey+e.eh+20);g.quadraticCurveTo(512+s*e.ex,e.ey+e.eh+36,512+s*(e.ex+44),e.ey+e.eh+16);g.stroke()}if(e.wr){g.globalAlpha=.6;for(let i=0;i<3;i++){g.beginPath();g.moveTo(430+i*10,300-i*26);g.quadraticCurveTo(512,290-i*26,596-i*8,302-i*26);g.stroke()}for(const s of[-1,1])for(let i=-1;i<2;i++){g.beginPath();g.moveTo(512+s*(e.ex+88),e.ey+i*6);g.lineTo(512+s*(e.ex+122),e.ey+i*18);g.stroke()}}g.globalAlpha=1;if(e.lips&&e.mouth!='open'&&e.mouth!='grit'){g.fillStyle=e.lips;g.beginPath();g.moveTo(512-e.mw*.9,e.my);g.quadraticCurveTo(512-14,e.my-19,512,e.my-11);g.quadraticCurveTo(512+14,e.my-19,512+e.mw*.9,e.my);g.quadraticCurveTo(512,e.my+34,512-e.mw*.9,e.my);g.fill()}else if(e.mouth!='open'&&e.mouth!='grit'){g.globalAlpha=.55;g.lineWidth=e.line*.8;g.beginPath();g.moveTo(488,e.my+34);g.quadraticCurveTo(512,e.my+42,538,e.my+33);g.stroke();g.globalAlpha=1}}
 g.strokeStyle=e.noseC??'rgba(150,62,56,.85)';g.fillStyle='rgba(205,104,88,.45)';g.lineWidth=e.line;if(st=='adult'){}else if(st=='soft'){g.beginPath();g.ellipse(514,650,8,5,0,0,7);g.fillStyle='rgba(180,80,76,.75)';g.fill()}else{g.beginPath();g.moveTo(518,604);g.lineTo(500,656);g.lineTo(524,662);g.stroke();g.beginPath();g.moveTo(520,612);g.lineTo(556,664);g.lineTo(522,664);g.closePath();g.fill()}
 if(e.plaster){g.save();g.translate(512+e.ex+52,662);g.rotate(-.42);g.fillStyle='#fff3e2';g.strokeStyle=e.ink;g.lineWidth=6;g.beginPath();g.roundRect(-54,-19,108,38,17);g.fill();g.stroke();g.fillStyle='rgba(226,160,120,.55)';g.fillRect(-19,-16,38,32);g.restore()}
 if(e.scar){g.strokeStyle='#b2453c';g.lineWidth=8;g.beginPath();g.moveTo(512-e.ex+36,e.ey-e.eh-84);g.lineTo(512-e.ex+16,e.ey-e.eh-20);g.stroke();g.beginPath();g.moveTo(512-e.ex-2,e.ey+e.eh+24);g.lineTo(512-e.ex-16,e.ey+e.eh+66);g.stroke()}
 if(e.freck){g.fillStyle='rgba(176,92,66,.55)';for(const[x,y]of[[388,640],[414,656],[440,638],[584,638],[610,656],[636,640]]){g.beginPath();g.arc(x,y,5,0,7);g.fill()}}
 /* mouth */
 const Y=e.my,w=e.mw;g.strokeStyle=e.ink;g.lineWidth=e.line*1.25;const ml=(f)=>{g.beginPath();f();g.stroke()};
 if(e.mouth=='line')ml(()=>{g.moveTo(512-w*.8,Y);g.quadraticCurveTo(512,Y+4,512+w*.8,Y-2)});
 if(e.mouth=='frown')ml(()=>{g.moveTo(512-w,Y+14);g.quadraticCurveTo(512,Y-18,512+w,Y+14)});
 if(e.mouth=='wob')ml(()=>{g.moveTo(512-w,Y+4);g.bezierCurveTo(512-w*.6,Y-18,512-w*.3,Y+20,512,Y);g.bezierCurveTo(512+w*.3,Y-18,512+w*.6,Y+20,512+w,Y+2)});
 if(e.mouth=='smile')ml(()=>{g.moveTo(512-w*1.05,Y-12);g.quadraticCurveTo(512,Y+30,512+w*1.05,Y-12)});
 if(e.mouth=='smirk')ml(()=>{g.moveTo(512-w*.7,Y+6);g.quadraticCurveTo(512+w*.4,Y+16,512+w*1.15,Y-24)});
 if(e.mouth=='open'){const m=e.m,h=14+m*100,W=w*(.95+.55*m);const p=new Path2D();p.moveTo(512-W,Y-16);p.quadraticCurveTo(512,Y-4,512+W,Y-16);p.bezierCurveTo(512+W*.95,Y+h*.75,512+W*.35,Y+h,512,Y+h);p.bezierCurveTo(512-W*.35,Y+h,512-W*.95,Y+h*.75,512-W,Y-16);p.closePath();g.fillStyle='#7a1f2c';g.fill(p);g.save();g.clip(p);if(m>.2){g.fillStyle='#fff';g.beginPath();g.moveTo(512-W,Y-24);g.lineTo(512+W,Y-24);g.lineTo(512+W*.86,Y+h*.20);g.quadraticCurveTo(512,Y+h*.34,512-W*.86,Y+h*.20);g.fill()}g.fillStyle='#f2777c';g.beginPath();g.ellipse(512,Y+h*1.02,W*.66,h*.42,0,0,7);g.fill();g.restore();g.stroke(p)}
 if(e.mouth=='grit'){const W=w*1.5;const p=new Path2D();p.moveTo(512-W,Y-24);p.quadraticCurveTo(512,Y-12,512+W,Y-24);p.quadraticCurveTo(512+W*.98,Y+34,512+W*.6,Y+36);p.quadraticCurveTo(512,Y+26,512-W*.6,Y+36);p.quadraticCurveTo(512-W*.98,Y+34,512-W,Y-24);p.closePath();g.fillStyle='#fff';g.fill(p);g.save();g.clip(p);g.lineWidth=e.line*.7;g.beginPath();g.moveTo(512-W,Y+4);g.quadraticCurveTo(512,Y+10,512+W,Y+4);for(let i=-3;i<=3;i++){g.moveTo(512+i*W*.27,Y-30);g.lineTo(512+i*W*.25,Y+40)}g.stroke();g.restore();g.stroke(p)}
 if(e.sweat)for(const[x,y,r]of[[250,330,20],[786,300,24]]){g.fillStyle='#d4f0ff';g.strokeStyle='#5a94c8';g.lineWidth=6;g.beginPath();g.moveTo(x,y-r*2);g.quadraticCurveTo(x+r*1.4,y,x,y+r);g.quadraticCurveTo(x-r*1.4,y,x,y-r*2);g.fill();g.stroke()}
}
