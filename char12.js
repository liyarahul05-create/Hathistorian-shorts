/* Three original heroes built on the "simple mascot head, real clothes, real people around him" formula */
import {T,V,M,toon,nets,smax,sEl,sCap,sBox,U,RNG} from './lib.js';import {mk3,hd} from './char11.js';import {lock} from './cel.js';
export {cast9} from './char9.js';
const me=(f,lo,hi,sz,m,w)=>M(nets(f,lo,hi,sz),m,w);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
/* ---------------- faces: few marks, each one readable at thumbnail size ---------------- */
export function drawSimple(c,o){const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1024,1024);g.lineCap=g.lineJoin='round';
 const e={ink:'#17111f',open:1,px:0,py:0,brow:0,browY:0,mouth:'line',m:0,lid:0,kind:'pill',ex:100,ey:520,my:690,mw:46,lw:15,bl:100,...o};const K=e.kind,ink=e.ink;
 const wide=e.open>1.1||(e.ir&&e.ir<40)||(o.pr&&o.pr<41)?1:0;if(e.kind=='oval')e.mw=Math.min(e.mw,46);
 for(const s of[-1,1]){const x=512+s*e.ex+e.px*22,y=e.ey+e.py*22;
  if(e.blush||K=='dot'){const a=K=='dot'?Math.max(.55,e.blush??0):e.blush;g.fillStyle=`rgba(${e.blc??'255,96,96'},${.55*a})`;g.beginPath();g.ellipse(512+s*(e.ex+66),y+74,44,25,0,0,7);g.fill()}
  const op=cl(e.open,0,1.25)*(1-.55*cl(e.lid));const arc=(up)=>{g.strokeStyle=ink;g.lineWidth=e.lw*1.15;g.beginPath();up?g.arc(x,y+26,40,Math.PI*1.12,Math.PI*1.88):g.arc(x,y-14,40,Math.PI*.14,Math.PI*.86);g.stroke()};
  if(e.happy)arc(1);else if(op<.12)arc(0);
  else if(K=='pill'){ /* tall ink pills, flattened by tired or determined moods */
   const w=wide?25:27,h=(wide?66:56)*Math.min(1.1,Math.max(.40,op));g.fillStyle=ink;g.save();g.beginPath();g.roundRect(x-w,y-h,w*2,h*2,w);g.clip();g.fill();g.restore();g.fillStyle='#fff';g.beginPath();g.ellipse(x-8,y-h*.45,8,h*.24,0,0,7);g.fill();
   if(e.wet){g.fillStyle='#fff';g.beginPath();g.ellipse(x+8,y+h*.48,7,8,0,0,7);g.fill()}}
  else if(K=='oval'){const w=34,h=(wide?56:50)*Math.min(1.05,Math.max(.34,op));g.fillStyle=ink;g.beginPath();g.ellipse(x,y,w*(wide?.95:1),h,0,0,7);g.fill();if(op>.5){g.fillStyle='#fff';g.beginPath();g.ellipse(x+9+e.px*6,y-h*.36,10,h*.21,0,0,7);g.fill()}if(e.wet){g.fillStyle='#fff';g.beginPath();g.ellipse(x-10,y+h*.42,7,8,0,0,7);g.fill()}}
  else if(K=='dot'){const r=(wide?40:34);g.fillStyle='#fff';if(wide){g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.ellipse(x,y,50,56,0,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.arc(x,y,17,0,7);g.fill()}else{g.fillStyle=ink;g.beginPath();g.ellipse(x,y,r*.88,r*Math.max(.42,Math.min(1.1,op+.15)),0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-11,y-r*.36*op,10.5,0,7);g.fill();g.beginPath();g.arc(x+11,y+r*.32*op,5.5,0,7);g.fill()}}
  else{ /* half-moon eyes: white, heavy straight lid */
   const w=66,h=wide?78:64,cut=wide?-h:-h+2*h*cl(.34+(1-Math.min(1,op))*.55+Math.max(0,e.brow)*.10,0,.8);const tl=wide?0:s*(.10+e.brow*.20);g.save();g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.clip();g.save();g.translate(x,y+cut);g.rotate(tl);g.beginPath();g.rect(-200,0,400,300);g.clip();g.fillStyle='#fffdf6';g.fillRect(-200,0,400,300);g.restore();g.save();g.beginPath();g.translate(x,y+cut);g.rotate(tl);g.rect(-200,0,400,300);g.restore();g.clip();g.fillStyle=ink;g.beginPath();g.ellipse(x-s*12+e.px*20,y+(wide?0:12),wide?15:24,wide?17:27,0,0,7);g.fill();if(!wide){g.fillStyle='#fff';g.beginPath();g.arc(x-s*12-8+e.px*20,y+6,8,0,7);g.fill()}g.restore();
   g.save();g.beginPath();g.translate(x,y+cut);g.rotate(tl);g.rect(-200,-4,400,300);g.rotate(-tl);g.translate(-x,-(y+cut));g.clip();g.strokeStyle=ink;g.lineWidth=13;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.stroke();g.restore();if(!wide){const yy=cut/h,hw=w*Math.sqrt(Math.max(.05,1-yy*yy));g.strokeStyle=ink;g.lineWidth=20;g.save();g.translate(x,y+cut);g.rotate(tl);g.beginPath();g.moveTo(-hw-7,0);g.lineTo(hw+7,0);g.stroke();g.restore()}}
  /* brow */
  const bh=K=='oval'?104:K=='moon'?(wide?120:e.brow>.2?84:92):K=='pill'?100:82;g.save();g.translate(x+s*2,y-bh-e.browY*26+Math.max(0,e.brow)*16);g.rotate(s*(-e.brow*.42));g.strokeStyle=e.bc??ink;g.lineWidth=K=='pill'?22:K=='dot'?11:24;if(K=='oval')g.lineWidth=19;g.beginPath();if(K=='oval'){const c=e.brow>.3?3:20;g.moveTo(-40,c*.5);g.quadraticCurveTo(0,-c,40,c*.5)}else if(K=='dot'){g.moveTo(-30,4);g.quadraticCurveTo(0,-10,30,4)}else if(K=='pill'){g.moveTo(-30,0);g.lineTo(30,0)}else{g.moveTo(-46,4);g.quadraticCurveTo(0,-10,46,0)}g.stroke();g.restore();
  if(e.tear){const q=(e.tear%1)*150,y0=y+48;g.fillStyle='#bfe8ff';g.strokeStyle='#3f7db8';g.lineWidth=6;g.beginPath();g.moveTo(x+s*10-11,y0-6);g.lineTo(x+s*14-15,y0+30+q);g.arc(x+s*14,y0+34+q,17,Math.PI,0,true);g.lineTo(x+s*10+11,y0-6);g.closePath();g.fill();g.stroke()}
  if(e.wet&&K!='pill'&&K!='oval'){g.fillStyle='rgba(120,200,255,.9)';g.beginPath();g.ellipse(x,y+(K=='moon'?56:36),22,8,0,0,7);g.fill()}}
 const Y=e.my,w=e.mw,X=512+e.px*16;g.strokeStyle=ink;g.lineWidth=e.lw;const L=f=>{g.beginPath();f();g.stroke()};
 if(e.mouth=='line')L(()=>{g.moveTo(X-w*.7,Y);g.lineTo(X+w*.7,Y-3)});
 if(e.mouth=='frown')L(()=>{g.moveTo(X-w,Y+14);g.quadraticCurveTo(X,Y-20,X+w,Y+14)});
 if(e.mouth=='wob')L(()=>{g.moveTo(X-w,Y+6);g.bezierCurveTo(X-w*.6,Y-20,X-w*.3,Y+22,X,Y);g.bezierCurveTo(X+w*.3,Y-20,X+w*.6,Y+22,X+w,Y+2)});
 if(e.mouth=='smile')L(()=>{g.moveTo(X-w,Y-12);g.quadraticCurveTo(X,Y+34,X+w,Y-12)});
 if(e.mouth=='smirk')L(()=>{g.moveTo(X-w*.8,Y+6);g.quadraticCurveTo(X+w*.4,Y+18,X+w*1.1,Y-24)});
 if(e.mouth=='open'){const h=16+e.m*92,W=w*(.75+.55*e.m);const p=new Path2D();if(wide){p.ellipse(X,Y+h*.2,W*.78,h*.72,0,0,7)}else{p.moveTo(X-W,Y-h*.38);p.quadraticCurveTo(X,Y-h*.24,X+W,Y-h*.38);p.bezierCurveTo(X+W,Y+h*.95,X-W,Y+h*.95,X-W,Y-h*.38);p.closePath()}g.fillStyle='#5a1426';g.fill(p);g.save();g.clip(p);if(e.m>.3&&!wide){g.fillStyle='#fff';g.fillRect(X-W,Y-h*.5,W*2,h*.36)}g.fillStyle='#ff7480';g.beginPath();g.ellipse(X,Y+h*.78,W*.66,h*.42,0,0,7);g.fill();g.restore();g.stroke(p)}
 if(e.mouth=='grit'){const W=w*1.35;const p=new Path2D();p.roundRect(X-W,Y-28,W*2,56,24);g.fillStyle='#fff';g.fill(p);g.save();g.clip(p);g.lineWidth=7;g.beginPath();g.moveTo(X-W,Y);g.lineTo(X+W,Y);for(let i=-2;i<=2;i++){g.moveTo(X+i*W*.38,Y-30);g.lineTo(X+i*W*.38,Y+30)}g.stroke();g.restore();g.stroke(p)}
 if(e.sweat)for(const[x,y,r]of[[232,400,20],[800,360,24]]){const q=y+(e.sweat*60)%60;g.fillStyle='#cdeeff';g.strokeStyle='#3f7db8';g.lineWidth=7;g.beginPath();g.moveTo(x,q-r*2);g.quadraticCurveTo(x+r*1.4,q,x,q+r);g.quadraticCurveTo(x-r*1.4,q,x,q-r*2);g.fill();g.stroke()}
}
/* ---------------- heads ---------------- */
const bean=hd(U(.07,sEl(0,.085,0,.142,.140,.138),sEl(0,-.040,.004,.170,.128,.158)),-.158);
const mallow=hd(U(.04,sBox(0,0,0,.186,.156,.158,.092),sEl(0,-.055,.01,.192,.095,.160)),-.146);
const pebble=hd(U(.05,sEl(0,.0,0,.208,.158,.172),sEl(0,.035,-.01,.176,.150,.160)),-.150);
const ball=(H,k=.6)=>{const g=H.children[0].geometry,p=g.attributes.position,n=g.attributes.normal,q=V(0,0,0),v=V(0,0,0);for(let i=0;i<p.count;i++){v.set(p.getX(i),p.getY(i)*.9,p.getZ(i)).normalize();q.set(n.getX(i),n.getY(i),n.getZ(i)).lerp(v,k).normalize();n.setXYZ(i,q.x,q.y,q.z)}n.needsUpdate=true};
/* 1: headband with flying tails + a stubby three-leaf tuft of hair */
const xBean=(C,H,mt,W)=>{ball(H);const r=mt('#e5322d');H.add(me(smax(.006,p=>bean(p)-.011,p=>Math.abs(p[1]-.098+.16*p[2]*-1+.0)-.0235),[-.22,-.02,-.2],[.22,.20,.2],.0085,r,W));
 C.band=[-1,1].map(s=>{let par=new T.Group();par.position.set(s*.012,.074,-.158);H.add(par);const seg=[];for(let i=0;i<6;i++){const g=new T.Group();if(i)g.position.y=-.052;const w=.024-.0010*i;const m=M(new T.BoxGeometry(w*2,.058,.008),r,W*.6);m.position.y=-.026;g.add(m);par.add(g);seg.push(g);par=g}return{s,seg}});H.add(me(sEl(0,.074,-.158,.030,.026,.022),[-.05,.03,-.2],[.05,.12,-.11],.006,r,W*.7));
 C.tick=p=>{const t=C.t??0,w=p.wind??0,up=p.up??0;for(const b of C.band)b.seg.forEach((g,i)=>{const wv=Math.sin(t*(5+7*w)-i*.95+b.s)*(.07+.16*w)*(1+i*.12);g.rotation.set(i?wv+up*.10+.05:.45+w*1.1+up*2.0+wv,0,i?0:b.s*(.22+.10*w)+.05*Math.sin(t*3+b.s))})};
};
/* 2: knitted beanie, ribbed fold and a cowlick of fringe */
const xMal=(C,H,mt,W)=>{ball(H,.5);const b=mt('#1f8f8a'),w=mt('#fff6ea');const A=[];for(let i=0;i<14;i++){const f=t=>[Math.cos(t)*.214,-.010+Math.sin(t)*.202,-.010];A.push(sCap(f(Math.PI*i/14),f(Math.PI*(i+1)/14),.0165,.0165))}H.add(me(U(.004,...A),[-.26,-.05,-.06],[.26,.24,.04],.0072,b,W));for(const s of[-1,1]){H.add(me(sEl(s*.202,-.020,-.004,.034,.072,.066),[s>0?.13:-.27,-.12,-.10],[s>0?.27:-.13,.08,.09],.0078,w,W));H.add(me(sEl(s*.232,-.020,-.004,.022,.048,.044),[s>0?.18:-.28,-.09,-.07],[s>0?.28:-.18,.05,.06],.0068,b,W))}
 const h=mt('#5a2a3c');for(const[x,y,z,w]of[[-.075,.262,.05,.022],[.02,.292,.04,.026],[.105,.255,.03,.020]])H.add(M(lock([[x*.15,.140,.03],[x*.2,.215,.02],[x*.7,y+.012,z*.8],[x,y-.025,z]],w,.016,[0,.05,0],{root:.7,peak:.45}),h,W*.9))};
/* 3: one lightning-bolt of hair and a nose plaster */
const xPeb=(C,H,mt,W)=>{ball(H);const sh=new T.Shape();[[-.052,.120],[.052,.120],[.030,.205],[.088,.205],[-.030,.385],[.002,.262],[-.062,.262]].forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));const g=new T.ExtrudeGeometry(sh,{depth:.030,bevelEnabled:true,bevelSize:.007,bevelThickness:.007,bevelSegments:2});g.translate(0,0,-.022);const bolt=M(g,mt('#ffd21f'),W);bolt.rotation.set(-.10,.18,-.16);H.add(bolt);
};
const base={anime:1,draw:drawSimple,long:1,det:0,neck:.030,faceY:0,faceS:.44};
export const heroes=[
 mk3({...base,skin:'#9fe0b8',bulk:.88,mus:.25,olw:1.25,outfit:'cardi',collar:1,noBtn:1,sl:'#fff8ec',top:'#27407f',trim:'#fff8ec',shirt:'#fff8ec',bottom:'#8b93a8',stripe:'#27407f',shoe:'#e5322d',sole:'#fff8ec',headS:1.34,handS:1.18,shoeS:1.12,head:bean,face:{kind:'pill',ex:92,ey:538,my:672,mw:42},extra:xBean}),
 mk3({...base,cel:{ol:'#4a2734',soft:.46,shL:.70,shS:1.08,skinSh:'#e07f9c',rim:.5,hair:.0,lit:1},skin:'#ffb9c6',bulk:.90,mus:.2,olw:.80,outfit:'hoodie',top:'#fbeecf',trim:'#e6d3a4',bottom:'#5c7fb0',stripe:'#5c7fb0',shoe:'#fff6ea',sole:'#1f8f8a',headS:1.30,handS:1.14,shoeS:1.12,head:mallow,faceS:.54,face:{kind:'dot',ink:'#3a1428',ex:112,ey:540,my:612,mw:38,lw:12,blc:'240,70,110'},extra:xMal}),
 mk3({...base,cel:{ol:'#0d0a18',shL:.40,shS:1.25,skinSh:'#2f62c4',rim:.9,hair:0,lit:1},skin:'#7cc4f5',bulk:1.06,mus:1.15,det:1,olw:1.55,outfit:'tank',top:'#1d1b2a',bottom:'#c81f3a',stripe:'#ffd21f',shoe:'#1d1b2a',sole:'#ffd21f',wrap:'#fff3dc',headS:1.28,handS:1.24,shoeS:1.12,neck:.028,head:pebble,face:{kind:'moon',ink:'#0d0a18',ex:100,ey:508,my:668,mw:50,lw:17},extra:xPeb})];
