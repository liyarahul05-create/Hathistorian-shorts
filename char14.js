/* Hero versions: simple drawn face, human or white skin */
import {T,V,M,toon,nets,smax,sEl,sCap,sBox,U} from './lib.js';import {mk3,hd} from './char11.js';import {lock} from './cel.js';import {drawSimple} from './char12.js';
const me=(f,lo,hi,sz,m,w)=>M(nets(f,lo,hi,sz),m,w);
const st=o=>({ol:'#17142c',mul:'#8a7a9c',rim:.45,hair:0,strands:1,lit:1,cut:.22,...o});
const egg=hd(U(.07,sEl(0,.045,0,.166,.166,.160),sEl(0,-.045,.006,.158,.118,.150)),-.156);
const HC=[0,.045,0],R=[.166,.166,.160];const sp=(a,e,r=1)=>[HC[0]+Math.sin(a)*Math.cos(e)*R[0]*r,HC[1]+Math.sin(e)*R[1]*r,HC[2]+Math.cos(a)*Math.cos(e)*R[2]*r];
const prep=(C,H,mt,W,o={})=>{const g=H.children[0].geometry,p=g.attributes.position,n=g.attributes.normal,q=V(0,0,0),v=V(0,0,0);for(let i=0;i<p.count;i++){v.set(p.getX(i),(p.getY(i)-.01)*.9,p.getZ(i)).normalize();q.set(n.getX(i),n.getY(i),n.getZ(i)).lerp(v,.75).normalize();n.setXYZ(i,q.x,q.y,q.z)}
 if(!o.noEar)for(const s of[-1,1]){H.add(me(U(.012,sEl(s*.170,-.018,-.006,.020,.036,.026),sEl(s*.164,-.044,.0,.014,.018,.016)),[s>0?.12:-.22,-.09,-.06],[s>0?.22:-.12,.05,.04],.0058,mt(C.o.skin,{k:'skin'}),W*.8))}
 const r=mt(o.band??'#e5322d'),b=o.by??.092;H.add(me(smax(.006,p=>egg(p)-.013,p=>Math.abs(p[1]-b+.16*p[2]*-1)-.0225),[-.22,-.02,-.22],[.22,.20,.22],.0078,r,W*.75));
 const kz=-.168,ky=b-.026;C.band=[-1,1].map(s=>{let par=new T.Group();par.position.set(s*.012,ky,kz);H.add(par);const seg=[];for(let i=0;i<6;i++){const g=new T.Group();if(i)g.position.y=-.050;const w=.023-.0010*i;const m=M(new T.BoxGeometry(w*2,.056,.010),r,0);m.position.y=-.025;g.add(m);const d=new T.Mesh(new T.BoxGeometry(w*2+.010,i==5?.064:.056,.005),new T.MeshBasicMaterial({color:'#17142c'}));d.position.y=i==5?-.028:-.025;g.add(d);par.add(g);seg.push(g);par=g}return{s,seg}});H.add(me(sEl(0,ky,kz-.004,.030,.026,.022),[-.05,ky-.04,kz-.05],[.05,ky+.04,kz+.04],.006,r,W*.5));
 C.tick=p=>{const t=C.t??0,w=p.wind??0,up=p.up??0;for(const b of C.band)b.seg.forEach((g,i)=>{const wv=Math.sin(t*(5+7*w)-i*.95+b.s)*(.07+.16*w)*(1+i*.12);g.rotation.set(i?wv+up*.10+.05:.45+w*1.1+up*2.0+wv,0,i?0:b.s*(.22+.10*w)+.05*Math.sin(t*3+b.s))})}};
const locks=(H,mt,W,col,L)=>{const m=mt(col,{k:'hair'});for(const[P,w,t,o]of L)H.add(M(lock(P,w,t??w*.5,HC,o),m,W*.52))};
const capH=(H,mt,W,col,cut,k=.010)=>H.add(me(smax(.005,p=>egg(p)-k,cut),[-.20,-.16,-.21],[.20,.26,.21],.0080,mt(col,{k:'hair'}),W*.6));
/* A: messy black hair falling over the band */
const xA=(C,H,mt,W)=>{prep(C,H,mt,W);const c='#2a2030';capH(H,mt,W,c,p=>p[2]>.0?.118-p[1]+.0*p[0]:-.045-p[1]+.0);const L=[];
 for(const[a,b,e,w]of[[-1.05,-1.20,.02,.040],[-.70,-.92,.16,.046],[-.34,-.52,.24,.048],[.02,-.10,.12,.050],[.40,.36,.26,.048],[.76,.80,.14,.044],[1.08,1.16,.00,.038]])L.push([[sp(a*.3+.15,1.3,1.03),sp(a*.7,1.0,1.26),sp((a+b)/2,.66,1.28),sp(b,e,1.13)],w,.024,{root:.55,pw:1.7}]);
 for(const s of[-1,1])for(const[a,e,r,w]of[[1.45,-.30,1.13,.034],[1.80,-.40,1.20,.044],[2.20,-.50,1.24,.050],[2.65,-.56,1.24,.054]])L.push([[sp(s*a,.95,1.02),sp(s*a,.60,1.22),sp(s*a,.10,1.20),sp(s*(a+.06),e,r)],w,.026,{root:.6,pw:1.8}]);
 L.push([[sp(3.14,1.0,1.02),sp(3.14,.6,1.22),sp(3.14,.1,1.20),sp(3.14,-.55,1.24)],.056,.026,{root:.6}]);
 for(const[a,e,r,w]of[[-.6,1.0,1.50,.046],[.5,1.15,1.56,.050],[1.6,.95,1.50,.050],[-1.8,.95,1.46,.050],[3.1,1.0,1.52,.054],[-.1,1.35,1.60,.046]])L.push([[sp(a,e-.05,.95),sp(a,e+.05,1.18),sp(a+.10,e+.02,1.34),sp(a+.30,e-.20,r)],w,.030,{root:.8,peak:.25,pw:1.4}]);locks(H,mt,W,c,L)};
/* B: short tight curls */
const xB=(C,H,mt,W)=>{prep(C,H,mt,W,{band:'#ffc42e'});const c='#2b1d1c';capH(H,mt,W,'#3a2723',p=>p[2]>.0?.085-p[1]:-.075-p[1],.0035);const L=[];for(let i=0;i<58;i++){const y=1-.80*(i+.5)/58,a=i*2.39996,r=Math.sqrt(Math.max(0,1-y*y)),j=.5+.5*Math.sin(i*12.9);L.push(sEl(r*Math.sin(a)*(.166+.012*j),.052+y*(.172+.022*j),r*Math.cos(a)*(.160+.012*j),.030+.008*j,.028+.008*j,.030+.008*j))}L.push(sEl(0,.060,0,.170,.170,.164));H.add(me(smax(.008,U(.007,...L),p=>.122-p[1]),[-.24,.08,-.24],[.24,.32,.24],.0072,mt(c,{k:'hair'}),W*.7))};
/* C: white, bare head */
const xC=(C,H,mt,W)=>prep(C,H,mt,W,{noEar:1,by:.098});
/* D: white, tall swept-back spikes */
const xD=(C,H,mt,W)=>{prep(C,H,mt,W,{noEar:1,band:'#2f6fe0'});const c='#17142c';capH(H,mt,W,c,p=>.122-p[1]);const L=[];for(const[a,e,r,w,d]of[[-.95,.62,1.66,.046,-.35],[-.45,.78,1.86,.054,-.25],[.10,.86,2.02,.060,.0],[.62,.78,1.88,.056,.25],[1.10,.60,1.66,.048,.35],[-1.7,.72,1.72,.056,-.3],[1.8,.72,1.72,.056,.3],[-2.5,.72,1.66,.056,-.2],[2.6,.72,1.66,.056,.2],[3.14,.95,1.86,.060,0],[-1.1,1.15,1.90,.056,-.4],[1.1,1.15,1.92,.056,.4]])L.push([[sp(a,e-.12,.95),sp(a,e+.02,1.22),sp(a+d*.4,e+.16,1.46),sp(a+d,e+.26,r)],w,.040,{root:.9,peak:.16,pw:1.25}]);locks(H,mt,W,c,L)};
const base={anime:1,draw:drawSimple,long:1,neck:.044,faceY:0,faceS:.42,bulk:.92,mus:.35,olw:1.85,hOl:.62,outfit:'tank',headS:1.36,handS:1.12,shoeS:1.08,head:egg};
const F={kind:'oval',ink:'#17142c',ex:92,ey:528,my:672,mw:42,lw:15};
export const makers={
 A:(b=.92,m=.35)=>mk3({...base,bulk:b,mus:m,det:m>.8?1:0,cel:st({skinSh:'#c98474'}),skin:'#ffcfa8',top:'#2f4a8f',bottom:'#4a4f66',stripe:'#e5322d',shoe:'#e5322d',sole:'#fff8ec',face:{...F,bc:'#2a2030'},extra:xA}),
 B:(b=.92,m=.35)=>mk3({...base,bulk:b,mus:m,det:m>.8?1:0,cel:st({skinSh:'#7c4640'}),skin:'#b9764a',top:'#d8402f',bottom:'#3a4158',stripe:'#ffc42e',shoe:'#fff8ec',sole:'#d8402f',face:{...F},extra:xB}),
 C:(b=.92,m=.35)=>mk3({...base,bulk:b,mus:m,det:m>.8?1:0,cel:st({skinSh:'#b9b4d0'}),skin:'#fdfcff',top:'#2f4a8f',bottom:'#4a4f66',stripe:'#e5322d',shoe:'#e5322d',sole:'#fff8ec',face:{...F},extra:xC}),
 D:(b=.92,m=.35)=>mk3({...base,bulk:b,mus:m,det:m>.8?1:0,cel:st({skinSh:'#b9b4d0'}),skin:'#fdfcff',top:'#e0483a',bottom:'#2f3350',stripe:'#2f6fe0',shoe:'#2f6fe0',sole:'#fff8ec',face:{...F},extra:xD})};
