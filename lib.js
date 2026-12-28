import * as T from 'three';import {mergeGeometries} from './node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
export {T};
export const V=(x,y,z)=>new T.Vector3(x,y,z);
export function RNG(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const FOG=new T.Color('#e9c3a6');
/* ---------- materials ---------- */
const g=new Uint8Array(64);for(let i=0;i<64;i++)g[i]=i<33?0:i<35?150:255;
const grad=new T.DataTexture(g,64,1,T.RedFormat);grad.minFilter=grad.magFilter=T.LinearFilter;grad.needsUpdate=true;
export function toon(c,o={}){const m=new T.MeshToonMaterial({color:c,gradientMap:grad,...(o.map?{map:o.map}:{}),transparent:!!o.transparent,opacity:o.opacity??1,side:o.side??T.FrontSide});
 if(o.glow){m.emissive=new T.Color(0xffffff);m.emissiveMap=o.map;m.emissiveIntensity=o.glow}
 if(o.em){m.emissive=new T.Color(c);m.emissiveIntensity=o.em}
 const rim=o.rim??.0,gl=o.gloss??0,st=o.strand??0,kn=o.knit??0,wd=(globalThis.WDT??1)&&!o.nodt?1:0;
 if(rim||gl||st||kn||wd)m.onBeforeCompile=s=>{if(wd){s.vertexShader=s.vertexShader.replace('void main() {','varying vec3 vWD;varying vec3 vWN;void main() {').replace('#include <project_vertex>',`#include <project_vertex>
{vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vWD=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);}`);s.fragmentShader=s.fragmentShader.replace('void main() {',`varying vec3 vWD;varying vec3 vWN;float dH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float dN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(dH(i),dH(i+vec3(1,0,0)),f.x),mix(dH(i+vec3(0,1,0)),dH(i+vec3(1,1,0)),f.x),f.y),mix(mix(dH(i+vec3(0,0,1)),dH(i+vec3(1,0,1)),f.x),mix(dH(i+vec3(0,1,1)),dH(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main() {`).replace('#include <color_fragment>',`#include <color_fragment>
{vec3 P=vWD;float px=length(fwidth(P));float a=dN(P*1.7)*.6+dN(P*5.3+4.)*.4;float q=floor(a*4.+.5)/4.;diffuseColor.rgb*=mix(vec3(.84,.80,.92),vec3(1.12,1.09,1.02),smoothstep(.25,.75,mix(a,q,.55)));
float g1=dN(P*vec3(31.,27.,31.)),k1=clamp(1.3-px*26.,0.,1.);diffuseColor.rgb*=1.-k1*.13*smoothstep(.60,.72,g1);diffuseColor.rgb*=1.+k1*.10*smoothstep(.70,.80,1.-g1);
float g2=dN(P*140.),k2=clamp(1.2-px*110.,0.,1.);diffuseColor.rgb*=1.+k2*(g2-.5)*.13;
float up=1.-abs(vWN.y);float dirt=smoothstep(.55+.35*a,.0,P.y)*up*step(-1.,P.y);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.52,.62),dirt*.55);
float sc=dN(vec3(P.x*9.+P.y*3.,P.y*1.2,P.z*9.));diffuseColor.rgb*=1.-.10*up*smoothstep(.62,.8,sc);}`)}if(st||kn){s.vertexShader=s.vertexShader.replace('void main() {','varying vec3 vOP;void main() {vOP=position;');s.fragmentShader=s.fragmentShader.replace('void main() {','varying vec3 vOP;void main() {').replace('#include <color_fragment>',`#include <color_fragment>
${st?`{float a=atan(vOP.x,vOP.z+.02);float w=sin(vOP.y*22.+a*3.)*.35;float q=sin(a*34.+w*5.)*.6+sin(a*71.+w*9.+vOP.y*16.)*.4;float px=fwidth(a*34.);float k=clamp(1.-px*.5,0.,1.);diffuseColor.rgb*=1.-k*${st.toFixed(2)}*smoothstep(.25,.6,q);diffuseColor.rgb+=k*${st.toFixed(2)}*.30*smoothstep(.55,.85,-q);}`:''}${kn?`{float q=sin(vOP.x*${(230*kn).toFixed(1)})*.5+.5;float px=fwidth(vOP.x*${(230*kn).toFixed(1)});diffuseColor.rgb*=1.-.16*smoothstep(.55,.9,q)*clamp(1.2-px*.6,0.,1.);}`:''}`)}
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`{vec3 vv=normalize(vViewPosition);float fr=1.-abs(dot(vv,normal));vec3 up=normalize((viewMatrix*vec4(-.35,.8,-.5,0.)).xyz);
 outgoingLight+=smoothstep(.62,.66,fr)*smoothstep(.1,.2,dot(up,normal))*vec3(1.,.82,.62)*${rim.toFixed(3)};
 vec3 L=normalize((viewMatrix*vec4(.35,.8,.62,0.)).xyz);float sp=dot(normalize(L+vv),normal);outgoingLight+=smoothstep(.972,.98,sp)*${gl.toFixed(3)};
 float hz=dot(reflect(-vv,normal),normalize((viewMatrix*vec4(0,1,0,0)).xyz));outgoingLight+=smoothstep(.30,.33,hz)*(1.-smoothstep(.46,.49,hz))*${(gl*.28).toFixed(3)};}
 #include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>rim+'_'+gl+'_'+st+'_'+kn+'_'+wd;return m}
const olCache={};export const olU={k:{value:1}};
export function olMat(w=1,col='#1a1424'){const key=w+col;return olCache[key]??=new T.ShaderMaterial({side:T.BackSide,uniforms:{w:{value:w},c:{value:new T.Color(col)},f:{value:FOG},k:olU.k},
 vertexShader:`attribute vec3 oN;uniform float w,k;varying float d;void main(){vec4 p=modelViewMatrix*vec4(position,1.);d=length(p.xyz);vec3 n=normalize(normalMatrix*oN);p.xyz+=n*min(w*.0042*d*k,w*.02);gl_Position=projectionMatrix*p;}`,
 fragmentShader:`uniform vec3 c,f;varying float d;void main(){gl_FragColor=vec4(mix(c,f,smoothstep(9.,70.,d)*.9),1.);}`})}
export function smoothN(geo){const p=geo.attributes.position,n=geo.attributes.normal,m={};const o=new Float32Array(p.count*3);
 const k=i=>Math.round(p.getX(i)*2e3)+','+Math.round(p.getY(i)*2e3)+','+Math.round(p.getZ(i)*2e3);
 for(let i=0;i<p.count;i++){const q=m[k(i)]??=[0,0,0];q[0]+=n.getX(i);q[1]+=n.getY(i);q[2]+=n.getZ(i)}
 for(let i=0;i<p.count;i++){const q=m[k(i)],l=Math.hypot(...q)||1;o[i*3]=q[0]/l;o[i*3+1]=q[1]/l;o[i*3+2]=q[2]/l}
 geo.setAttribute('oN',new T.BufferAttribute(o,3));return geo}
export function M(geo,mat,ol=1,col){if(typeof mat=='string')mat=toon(mat);if(!geo.attributes.color)geo.setAttribute('color',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));for(const q of Array.isArray(mat)?mat:[mat])if(!q.isShaderMaterial)q.vertexColors=true;const m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;
 if(ol){if(!geo.attributes.oN)smoothN(geo);const b=new T.Mesh(geo,olMat(ol,col??mat.userData?.ol));b.layers.set(1);b.matrixAutoUpdate=false;m.add(b);m.ol=b}return m}
export const box=(w,h,d)=>new T.BoxGeometry(w,h,d);
export function at(m,x,y,z,rx=0,ry=0,rz=0){m.position.set(x,y,z);m.rotation.set(rx,ry,rz);return m}
export function tex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t}
/* ---------- SDF + surface nets ---------- */
export const sEl=(x,y,z,a,b,c)=>p=>{const u=(p[0]-x)/a,v=(p[1]-y)/b,w=(p[2]-z)/c,k=Math.hypot(u,v,w);return k<1e-4?-Math.min(a,b,c):k*(k-1)/Math.hypot(u/a,v/b,w/c)};
export const sCap=(a,b,r1,r2=r1)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=d[0]**2+d[1]**2+d[2]**2;return p=>{const q=[p[0]-a[0],p[1]-a[1],p[2]-a[2]];const h=clamp((q[0]*d[0]+q[1]*d[1]+q[2]*d[2])/l);return Math.hypot(q[0]-d[0]*h,q[1]-d[1]*h,q[2]-d[2]*h)-mix(r1,r2,h)}};
export const sBox=(x,y,z,a,b,c,r)=>p=>{const u=Math.abs(p[0]-x)-a+r,v=Math.abs(p[1]-y)-b+r,w=Math.abs(p[2]-z)-c+r;return Math.hypot(Math.max(u,0),Math.max(v,0),Math.max(w,0))+Math.min(Math.max(u,v,w),0)-r};
export const U=(k,...f)=>p=>{let d=f[0](p);for(let i=1;i<f.length;i++){const e=f[i](p),h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*.25}return d};
export const smax=(k,f,g)=>p=>{const a=f(p),b=g(p),h=Math.max(k-Math.abs(a-b),0)/k;return Math.max(a,b)+h*h*k*.25};
export const Sub=(a,b)=>p=>Math.max(a(p),-b(p)),Int=(a,b)=>p=>Math.max(a(p),b(p));
export function nets(f,lo,hi,s){s*=globalThis.HQ??1;const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[nx,ny,nz]=n,D=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)D[I(i,j,k)]=f([lo[0]+i*s,lo[1]+j*s,lo[2]+k*s]);
 const id=new Int32Array(nx*ny*nz).fill(-1),P=[],N=[],X=[],AO=[];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let c=0,x=0,y=0,z=0,m=0;const v=[];for(let q=0;q<8;q++){v[q]=D[I(i+(q&1),j+(q>>1&1),k+(q>>2))];if(v[q]<0)m++}
  if(!m||m==8)continue;for(let a=0;a<8;a++)for(const b of[1,2,4])if(!(a&b)&&(v[a]<0)!=(v[a|b]<0)){const t=v[a]/(v[a]-v[a|b]);x+=(a&1)+(b==1?t:0);y+=(a>>1&1)+(b==2?t:0);z+=(a>>2)+(b==4?t:0);c++}
  id[I(i,j,k)]=P.length/3;const p=[lo[0]+(i+x/c)*s,lo[1]+(j+y/c)*s,lo[2]+(k+z/c)*s];const e=s*.4,g=[0,1,2].map(a=>{const u=p.slice(),w=p.slice();u[a]+=e;w[a]-=e;return f(u)-f(w)}),l=Math.hypot(...g)||1;
  const d=f(p);P.push(...p.map((q,a)=>q-g[a]/l*clamp(d,-s,s)));N.push(g[0]/l,g[1]/l,g[2]/l);{const q=h=>f(p.map((u,a)=>u+g[a]/l*(h-d)))/h;const h1=Math.max(s*1.6,.008),o=clamp(Math.min(q(h1)*.55+.45,q(h1*2.6)*.6+.4)*1.06-.02,.0,1);const w=ss(.45,.97,o);AO.push(mix(.60,1,w),mix(.40,1,w),mix(.50,1,w))}}
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=D[I(i,j,k)]<0;const q=(b,c,d,e,fl)=>{if(b<0||c<0||d<0||e<0)return;fl?X.push(b,c,d,b,d,e):X.push(b,d,c,b,e,d)};
  if(a!=(D[I(i+1,j,k)]<0))q(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],a);
  if(a!=(D[I(i,j+1,k)]<0))q(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],a);
  if(a!=(D[I(i,j,k+1)]<0))q(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],a)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('oN',new T.Float32BufferAttribute(N,3));G.setAttribute('color',new T.Float32BufferAttribute(AO,3));G.setIndex(X);return G}
/* ---------- limbs ---------- */
export class Limb{constructor(mat,r,w=1){this.n=44;this.m=28;const c=(this.n+1)*(this.m+1);const G=this.g=new T.BufferGeometry();this.P=new Float32Array(c*3);this.N=new Float32Array(c*3);this.K=new Float32Array(c*3).fill(1);G.setAttribute('color',new T.BufferAttribute(this.K,3));G.setAttribute('position',new T.BufferAttribute(this.P,3));const na=new T.BufferAttribute(this.N,3);G.setAttribute('normal',na);G.setAttribute('oN',na);const X=[];for(let i=0;i<this.n;i++)for(let j=0;j<this.m;j++){const a=i*(this.m+1)+j,b=a+this.m+1;X.push(a,a+1,b,b,a+1,b+1)}G.setIndex(X);this.mesh=M(G,mat,w);this.mesh.frustumCulled=false;this.mesh.ol.frustumCulled=false;this.r=r}
 set(a,b,pole,len){const d=b.clone().sub(a);let L=d.length();const mx=len*2*.998;if(L>mx){b=a.clone().addScaledVector(d,mx/L);L=mx}const h=Math.sqrt(Math.max(len*len-L*L/4,0));const u=d.clone().normalize(),q=pole.clone().addScaledVector(u,-pole.dot(u)).normalize();const e=a.clone().add(b).multiplyScalar(.5).addScaledVector(q,h);
  let pr=null,k=0;const pt=t=>{const w=.13;if(t<.5-w)return a.clone().lerp(e,t*2);if(t>.5+w)return e.clone().lerp(b,t*2-1);const s=(t-.5+w)/(2*w),A=a.clone().lerp(e,1-2*w),B=e.clone().lerp(b,2*w);return A.multiplyScalar((1-s)**2).addScaledVector(e,2*s*(1-s)).addScaledVector(B,s*s)};
  let X0=null;for(let i=0;i<=this.n;i++){const t=i/this.n,p=pt(t),tg=pt(Math.min(1,t+.02)).sub(pt(Math.max(0,t-.02))).normalize();if(!X0)X0=q.clone().negate();X0=X0.clone().addScaledVector(tg,-X0.dot(tg)).normalize();const Y=tg.clone().cross(X0),cap=(t<.1?Math.sqrt(1-(1-Math.min(1,t/.1))**2)+.02:1),TL=len*2;
   for(let j=0;j<=this.m;j++){const an=j/this.m*Math.PI*2,c=Math.cos(an),s=Math.sin(an);const r0=this.r(t,an),r=r0*cap,da=(this.r(t,an+.08)-this.r(t,an-.08))/.16/r0,dt=clamp((this.r(Math.min(1,t+.012),an)-this.r(Math.max(0,t-.012),an))/.024/TL,-1.2,1.2);let nl=0;const v=[];for(const[o,ax]of[[0,'x'],[1,'y'],[2,'z']]){const nn=X0[ax]*c+Y[ax]*s;this.P[k+o]=p[ax]+nn*r;const m=nn-(-X0[ax]*s+Y[ax]*c)*da-tg[ax]*dt;v.push(m);nl+=m*m}nl=Math.sqrt(nl);for(let o=0;o<3;o++)this.N[k+o]=v[o]/nl;const cv=((this.r(t,an+.42)+this.r(t,an-.42))*.5-r0)*.6+((this.r(Math.min(1,t+.045),an)+this.r(Math.max(0,t-.045),an))*.5-r0);const w=1-clamp(cv*150,0,.8);this.K[k]=mix(.60,1,w);this.K[k+1]=mix(.40,1,w);this.K[k+2]=mix(.50,1,w);k+=3}}
  this.g.attributes.color.needsUpdate=this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=this.g.attributes.oN.needsUpdate=true;return{end:b,dir:b.clone().sub(e).normalize(),e}}}
/* ---------- hands ---------- */
const HC={};export const HD={};
const KIND={press:[[.05,.05,.05,.05],.15,0],wrap:[[1.1,1.12,1.12,1.1],.02,1],open:[[.12,.18,.15,.2],.16,0],flat:[[.05,.05,.05,.05],.05,0],fist:[[1.45,1.5,1.5,1.45],.0,1],grip:[[.75,.8,.85,.9],.03,1],point:[[.04,1.4,1.45,1.4],.03,1],relax:[[.35,.45,.5,.55],.05,0],pinch:[[.62,.86,1.08,1.24],.03,2]};
export function handGeo(kind,mir,old=0){const key=kind+mir+old;if(HC[key])return HC[key];let K=KIND[kind];if(kind.startsWith('c:')){const q=kind.slice(2).split(':');K=[q[0].split(',').map(Number),+q[1],+q[2]]}
 const[C,sp,tm]=K;const kr=old?.92:1;const f=[sBox(0,.052,0,.042,.052,.0185,.0175),sCap([0,-.06,0],[0,.02,0],.0245,.03)];const g2=[];const ls=[.0375,.043,.040,.031],fr=[];
 C.forEach((c,i)=>{let p=[(i-1.5)*-.0225,.098-(i==3?.011:i==0?.004:0),0],a=0;const s=(i-1.5)*-sp;const b=p.slice();f.push(sEl(b[0],b[1]-.004,-.0065,.0125,.0135,.0125));g2.push(sCap([b[0]*.35,.012,-.0125],[b[0],b[1]-.012,-.0155],.0028,old?.0050:.0034));const jt=[];for(let q=0;q<3;q++){a+=c*(q?1:.75);const l=ls[i]*(q==0?1.12:q==1?.82:.64);const n=[p[0]+Math.sin(s)*l*Math.cos(a),p[1]+Math.cos(a)*l*Math.cos(s),p[2]+Math.sin(a)*l];const r1=(.0126-q*.0011)*kr,r2=(.0116-q*.0012)*kr;f.push(sCap(p,n,r1,r2));if(q)f.push(sEl(p[0],p[1],p[2],r1*1.10,r1*1.02,r1*1.10));jt.push({p,n,a,r:r2,r1});p=n}fr.push(jt)});
 const it=fr[0][2].n;const th=tm==2?[[.034,.030,.012],[.046,.066,.036],[it[0]+.001,it[1]-.021,it[2]+.0035]]:tm==1?[[.036,.035,.01],[.045,.07,.034],[.012,.09,.052]]:[[.034,.025,.006],[.064,.055,.018],[.074,.092,.022]];f.push(sCap([.018,.012,.006],th[0],.019,.0185),sEl(.024,.034,.013,.017,.027,.012),sEl(-.028,.034,.010,.013,.030,.011),sCap(th[0],th[1],.0172,.0142),sCap(th[1],th[2],.0142,.0112));
 const m0=U(.011,...f),m1=U(.007,m0,...g2),F=mir?p=>m1([-p[0],p[1],p[2]]):m1;const G=nets(F,[-.115,-.10,-.06],[.115,.26,.14],.0043);
 // nails + knuckle creases
 const na=[],ln=[];const sg=mir?-1:1;const place=(g,o,t,d)=>{const y=V(t[0]*sg,t[1],t[2]).normalize(),z=V(d[0]*sg,d[1],d[2]);z.addScaledVector(y,-z.dot(y)).normalize();const x=y.clone().cross(z);return g.applyMatrix4(new T.Matrix4().makeBasis(x,y,z).setPosition(o[0]*sg,o[1],o[2]))};
 const nail=(e,b,r,d)=>{const t=[e[0]-b[0],e[1]-b[1],e[2]-b[2]],l=Math.hypot(...t);const u=t.map(v=>v/l);const g=new T.SphereGeometry(1,14,10);g.scale(r*.74,r*.98,r*.34);na.push(place(g,e.map((v,a)=>v+u[a]*r*.12+d[a]*r*.80),u,d))};
 const cr=(p,u,d,r,off)=>{for(const o of off){const g=new T.TorusGeometry(r*1.02,.00075,4,10,1.5);g.rotateZ(Math.PI/2-.75);g.rotateX(-Math.PI/2);/* arc in x-z plane, centred on +z */const m=place(g,p.map((v,a)=>v+u[a]*o),u,d);ln.push(m)}};
 fr.forEach(J=>{J.forEach((q,k)=>{const u=[q.n[0]-q.p[0],q.n[1]-q.p[1],q.n[2]-q.p[2]],l=Math.hypot(...u),t=u.map(v=>v/l),d=[0,Math.sin(q.a),-Math.cos(q.a)];if(k)cr(q.p,t,d,q.r1*1.08,old?[-.003,0,.003]:[-.0015,.0015]);if(k==2)nail(q.n,q.p,q.r,d)})});
 {const u=[th[2][0]-th[1][0],th[2][1]-th[1][1],th[2][2]-th[1][2]];const o=tm?[.75,.1,.45]:[.35,0,-.9];const k=(o[0]*u[0]+o[1]*u[1]+o[2]*u[2])/(u[0]**2+u[1]**2+u[2]**2);nail(th[2],th[1],.0118,(q=>{const l=Math.hypot(...q);return q.map(v=>v/l)})(o.map((v,a)=>v-u[a]*k)))}
 const web=[.036,.052,.014],mid=[it[0]+.0005,it[1]-.0105,it[2]+.002];
 HD[key]={nails:mergeGeometries(na),lines:mergeGeometries(ln),mid:V(mid[0]*sg,mid[1],mid[2]),web:V(web[0]*sg,web[1],web[2])};return HC[key]=G}
const NAIL={},LINE=new T.MeshBasicMaterial({color:'#5a2a2c'});
export function mkHand(kind,mir,old,skin,W){const g=new T.Group();g.add(M(handGeo(kind,mir,old),skin,W));const d=HD[kind+mir+old];const nm=NAIL[skin.uuid]??=toon('#'+skin.color.clone().lerp(new T.Color('#ffe9e2'),.55).getHexString(),{gloss:.35});g.add(M(d.nails,nm,.35));g.add(new T.Mesh(d.lines,LINE));return g}
/* ---------- faces ---------- */
export function drawFace(c,o){const g=c.getContext('2d');g.clearRect(0,0,1024,1024);g.lineCap=g.lineJoin='round';const ink=o.ink??'#22141c';
 const e={open:1,px:0,py:0,brow:0,browY:0,mouth:'line',m:0,iris:'#6b3f22',blush:.25,...o};
 if(e.blush)for(const s of[-1,1]){const x=512+s*225,y=655;const G=g.createRadialGradient(x,y,5,x,y,75);G.addColorStop(0,`rgba(226,84,70,${e.blush})`);G.addColorStop(1,'rgba(226,84,70,0)');g.fillStyle=G;g.fillRect(x-80,y-80,160,160)}
 if(e.old)for(const s of[-1,1]){g.strokeStyle='rgba(120,55,45,.55)';g.lineWidth=6;for(let i=0;i<3;i++){g.beginPath();g.arc(512+s*150,560+i*6,95+i*18,s>0?.5:Math.PI-1.1,s>0?1.1:Math.PI-.5);g.stroke()}g.beginPath();g.moveTo(380,300);g.quadraticCurveTo(512,280,644,300);g.stroke();g.beginPath();g.moveTo(400,265);g.quadraticCurveTo(512,248,624,265);g.stroke()}
 for(const s of[-1,1]){const x=512+s*158,y=512+(e.ey??0),w=e.ew??78,h=(e.eh??92);const op=e.open*(s<0&&e.wink?.0:1);
  if(op<.1||e.happy){g.strokeStyle=ink;g.lineWidth=17;g.beginPath();e.happy?g.arc(x,y+38,70,Math.PI*1.13,Math.PI*1.87):g.arc(x,y-34,72,Math.PI*.18,Math.PI*.82);g.stroke();if(e.happy){g.lineWidth=7;for(let q=0;q<2;q++){g.beginPath();g.moveTo(x+s*78,y+14+q*18);g.lineTo(x+s*(108-q*6),y+4+q*24);g.stroke()}}}
  else{g.save();const top=y-h*op,bot=y+h*Math.min(1,.55+op*.35);g.beginPath();g.moveTo(x-w,y+4);g.bezierCurveTo(x-w*.8,top-6,x+w*.8,top-6,x+w,y+4);g.bezierCurveTo(x+w*.7,bot+8,x-w*.7,bot+8,x-w,y+4);g.closePath();g.fillStyle='#fffaf2';g.fill();g.clip();
   g.fillStyle='rgba(120,90,150,.35)';g.fillRect(x-w,top-10,2*w,h*op*.42);
   const ix=x+e.px*34,iy=y+e.py*34,ir=(e.ir??48);const G=g.createLinearGradient(0,iy-ir,0,iy+ir);G.addColorStop(0,'#1d0f14');G.addColorStop(.55,e.iris);G.addColorStop(1,e.iris2??'#d08a4a');g.fillStyle=G;g.beginPath();g.ellipse(ix,iy,ir*.86,ir,0,0,7);g.fill();g.save();g.clip();g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=3;for(let q=0;q<22;q++){const a=q/22*6.283;g.beginPath();g.moveTo(ix+Math.cos(a)*ir*.46,iy+Math.sin(a)*ir*.5);g.lineTo(ix+Math.cos(a)*ir*.78,iy+Math.sin(a)*ir*.9);g.stroke()}g.restore();g.beginPath();g.ellipse(ix,iy,ir*.86,ir,0,0,7);g.lineWidth=7;g.strokeStyle=ink;g.stroke();g.fillStyle='#120a10';g.beginPath();g.arc(ix,iy,ir*.43,0,7);g.fill();
   g.fillStyle='#fff';g.beginPath();g.ellipse(ix-15,iy-19,13,16,.3,0,7);g.fill();g.beginPath();g.arc(ix+15,iy+18,7,0,7);g.fill();
   if(e.wet){g.fillStyle='rgba(190,230,255,.75)';g.beginPath();g.ellipse(x,bot-4,w*.8,17,0,0,7);g.fill()}g.restore();
   g.strokeStyle=ink;g.lineWidth=17;g.beginPath();g.moveTo(x-w-(s<0?10:0),y+6);g.bezierCurveTo(x-w*.8,top-6,x+w*.8,top-6,x+w+(s>0?10:0),y+6);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(x-w*.6,bot-6);g.quadraticCurveTo(x,bot+8,x+w*.6,bot-6);g.stroke();
   if(e.lash){g.lineWidth=11;for(let q=0;q<3;q++){g.beginPath();g.moveTo(x+s*(w-q*16),y-12-q*22*op);g.lineTo(x+s*(w+24-q*12),y-28-q*27*op);g.stroke()}}
   g.strokeStyle='rgba(80,34,40,.62)';g.lineWidth=6;g.beginPath();g.moveTo(x-w*.82,top-14);g.bezierCurveTo(x-w*.5,top-34,x+w*.5,top-34,x+w*.86,top-12);g.stroke();
   if(e.tired){g.lineWidth=6;g.strokeStyle='rgba(95,45,70,.6)';g.beginPath();g.moveTo(x-w*.6,bot+18);g.quadraticCurveTo(x,bot+34,x+w*.55,bot+16);g.stroke()}}
  g.save();g.translate(x+s*4,y-138+e.browY*-34-(e.bh??0));g.rotate(s*e.brow*.42);g.fillStyle=e.bc??ink;g.beginPath();const bw=e.bw??1;g.moveTo(-82,12*bw);g.quadraticCurveTo(0,-34*bw,84,2);g.quadraticCurveTo(0,8+4*bw,-80,30*bw);g.closePath();g.fill();g.strokeStyle=e.bc?'rgba(60,30,30,.45)':'rgba(255,255,255,.16)';g.lineWidth=3.5;for(let q=0;q<9;q++){const u=-66+q*15;g.beginPath();g.moveTo(u,14*bw-Math.abs(u)*.04);g.lineTo(u+13,-9*bw);g.stroke()}g.restore();
  if(e.tear){const ty=y+60+((e.tear*1.0)%1)*170;g.fillStyle='rgba(200,236,255,.92)';g.strokeStyle='#5d86ad';g.lineWidth=5;g.beginPath();g.moveTo(x+s*42-14,y+60);g.lineTo(x+s*52-16,ty);g.arc(x+s*52,ty,17,Math.PI,0,true);g.lineTo(x+s*42+12,y+60);g.closePath();g.fill();g.stroke()}}
 if(e.brow>.35){g.strokeStyle='rgba(70,25,30,.8)';g.lineWidth=7;for(const s of[-1,1]){g.beginPath();g.moveTo(512+s*20,372);g.lineTo(512+s*13,420);g.stroke()}}
 g.strokeStyle='rgba(90,35,35,.7)';g.lineWidth=6;for(const s of[-1,1]){g.beginPath();g.arc(512+s*17,604,10,s>0?-.4:Math.PI-1.4,s>0?1.4:Math.PI+.4);g.stroke()}g.strokeStyle='rgba(90,35,40,.30)';g.lineWidth=5;for(const s of[-1,1])for(let q=0;q<3;q++){g.beginPath();g.moveTo(512+s*(196+q*22),628+q*3);g.lineTo(512+s*(184+q*22),656+q*3);g.stroke()}g.strokeStyle='rgba(90,35,40,.32)';g.beginPath();g.moveTo(488,(e.my??728)+(e.mouth=='open'?60+e.m*60:34));g.quadraticCurveTo(512,(e.my??728)+(e.mouth=='open'?68+e.m*60:44),536,(e.my??728)+(e.mouth=='open'?60+e.m*60:34));g.stroke();if(e.stub){g.fillStyle='rgba(60,30,24,.42)';let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let q=0;q<420;q++){const a=rn()*Math.PI,rr=250+rn()*130;const X=512+Math.cos(a)*rr*.95,Yq=600+Math.sin(a)*rr*.82;if(Math.abs(X-512)<96&&Yq<790)continue;g.fillRect(X,Yq,4,9)}}
 const my=e.my??728,mw=e.mw??70;g.strokeStyle=ink;g.lineWidth=12;g.beginPath();
 if(e.mouth=='line'){g.moveTo(512-mw,my+3);g.quadraticCurveTo(512,my-4,512+mw,my+3);g.stroke()}
 if(e.mouth=='frown'){g.moveTo(512-mw,my+16);g.quadraticCurveTo(512,my-20,512+mw,my+16);g.stroke()}
 if(e.mouth=='smile'){g.moveTo(512-mw,my-10);g.quadraticCurveTo(512,my+34,512+mw,my-10);g.stroke()}
 if(e.mouth=='open'||e.mouth=='laugh'){const h=14+e.m*(e.mh??92),w=mw*(e.mouth=='laugh'?1.35:.75+.3*e.m),t=my-(e.mouth=='laugh'?18:h*.45);g.beginPath();if(e.mouth=='laugh'){g.moveTo(512-w,t);g.quadraticCurveTo(512,t+16,512+w,t);g.bezierCurveTo(512+w*.9,t+h*1.5,512-w*.9,t+h*1.5,512-w,t)}else g.ellipse(512,my,w,h,0,0,7);g.fillStyle='#4a0f1c';g.fill();g.save();g.clip();g.fillStyle='#d8606a';g.beginPath();g.ellipse(512,my+h*1.05,w*.75,h*.55,0,0,7);g.fill();g.fillStyle='#fffdf6';g.fillRect(512-w,(e.mouth=='laugh'?t:my-h)-4,2*w,(e.mouth=='laugh'?24:h*.36));g.restore();g.stroke()}
 if(e.bruise){for(const[x,y,rx,ry,c]of[[352,600,74,34,'112,52,120'],[690,668,52,40,'170,60,70'],[655,392,46,20,'112,52,120']]){const G=g.createRadialGradient(0,0,2,0,0,1);G.addColorStop(0,`rgba(${c},${.62*e.bruise})`);G.addColorStop(1,`rgba(${c},0)`);g.save();g.translate(x,y);g.scale(rx,ry);g.fillStyle=G;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()}g.save();g.translate(676,404);g.rotate(-.35);g.fillStyle='#f4dfb8';g.strokeStyle='#22141c';g.lineWidth=6;g.beginPath();g.roundRect(-46,-15,92,30,12);g.fill();g.stroke();g.restore()}
 if(e.stache){g.fillStyle=e.stache;g.strokeStyle=ink;g.lineWidth=7;g.beginPath();g.moveTo(512,650);g.bezierCurveTo(440,640,400,690,372,722);g.bezierCurveTo(430,722,470,712,512,694);g.bezierCurveTo(554,712,594,722,652,722);g.bezierCurveTo(624,690,584,640,512,650);g.fill();g.stroke()}
 if(e.glasses){g.strokeStyle='#5a4038';g.lineWidth=11;for(const s of[-1,1]){g.beginPath();g.roundRect(512+s*158-104,412,208,190,64);g.stroke();g.beginPath();g.moveTo(512+s*262,488);g.lineTo(512+s*330,470);g.stroke()}g.beginPath();g.arc(512,512,54,Math.PI*1.2,Math.PI*1.8);g.stroke()}
 if(e.mouth=='grit'){g.beginPath();g.roundRect(512-mw*1.15,my-28,mw*2.3,54,24);g.fillStyle='#fffdf6';g.fill();g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(512-mw*1.1,my);g.lineTo(512+mw*1.1,my);for(let i=-3;i<=3;i++){g.moveTo(512+i*mw*.32,my-25);g.lineTo(512+i*mw*.32,my+24)}g.stroke()}
 if(e.sweat)for(const[x,y,r]of[[250,330,20],[742,300,24],[690,250,14]]){const Y=y+((e.sweat*60)%70);g.fillStyle='rgba(214,240,255,.95)';g.strokeStyle='#4d6f96';g.lineWidth=6;g.beginPath();g.moveTo(x,Y-r*1.9);g.quadraticCurveTo(x+r*1.3,Y,x,Y+r);g.quadraticCurveTo(x-r*1.3,Y,x,Y-r*1.9);g.fill();g.stroke()}
 if(e.dirt){g.strokeStyle='rgba(80,50,50,.4)';g.lineWidth=8;for(const[x,y]of[[300,600],[720,585],[690,615],[330,628]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+44,y-14);g.stroke()}}
}
/* ---------- characters ---------- */
const cl=[];export function clumps(list,k=.02){return U(k,...list.map(([a,b,r,r2])=>sCap(a,b,r,r2??.004)))}
export function mkChar(o){const C={o};const root=C.root=new T.Group();const S=o.scale??1;root.scale.setScalar(S);
 const mk=(c,x={})=>toon(c,{rim:.22,...x});const skin=mk(o.skin),top=mk(o.top,{knit:o.knit??0}),pants=mk(o.pants,{knit:.5}),shoe=mk(o.shoe??'#3a2c33'),W=o.ol??1.15;
 const bl=o.build??1;C.hip=new T.Group();root.add(C.hip);C.torso=new T.Group();C.hip.add(C.torso);
 let ts;const coat=o.coat;const mu=o.mus??0;const base=U(.1,sBox(0,.2,0,.165*bl,.24,.115*bl,.1),sCap([-.15*bl,.4,0],[.15*bl,.4,0],.082*bl));
 if(coat=='long')ts=U(.09,base,p=>{const y=clamp((p[1]+.42)/.5);const r=mix(.235,.15,y)*bl;return Math.max(Math.hypot(p[0]/1.08,p[2]/.85)-r-Math.sin(Math.atan2(p[2],p[0])*7)*.008*(1-y),p[1]-.12,-.42-p[1])*.8});
 else if(o.tank){const c3=U(.045,sBox(0,.05,0,.120+mu*.012,.13,.086+mu*.008,.08),sBox(0,.27,-.008,.138+mu*.046,.155,.080+mu*.020,.075),sCap([-.125-mu*.05,.405,-.012],[.125+mu*.05,.405,-.012],.050+mu*.020),sCap([-.13-mu*.05,.418+mu*.02,-.02],[0,.50,-.02],.036+mu*.022),sCap([.13+mu*.05,.418+mu*.02,-.02],[0,.50,-.02],.036+mu*.022),sEl(-.12-mu*.045,.24,-.03,.035+mu*.02,.12,.05+mu*.012),sEl(.12+mu*.045,.24,-.03,.035+mu*.02,.12,.05+mu*.012));const px=.070+mu*.014;const dt=[sEl(-px,.315,.064+mu*.020,.068+mu*.020,.050+mu*.016,.030+mu*.022),sEl(px,.315,.064+mu*.020,.068+mu*.020,.050+mu*.016,.030+mu*.022),sCap([-.016,.432,.070+mu*.012],[-.135-mu*.03,.440,.022],.0095,.0085),sCap([.016,.432,.070+mu*.012],[.135+mu*.03,.440,.022],.0095,.0085),sEl(-.075-mu*.02,.33,-.075-mu*.02,.055+mu*.012,.075,.022+mu*.01),sEl(.075+mu*.02,.33,-.075-mu*.02,.055+mu*.012,.075,.022+mu*.01)];if(mu>.4)for(let i=0;i<3;i++)for(const s of[-1,1])dt.push(sEl(s*.034,.195-i*.066,.080+mu*.010,.031,.029,.017));ts=U(.014,c3,...dt);C.cloth=U(.05,c3,sEl(-px*.9,.318,.052+mu*.018,.085+mu*.016,.058+mu*.014,.034+mu*.018),sEl(px*.9,.318,.052+mu*.018,.085+mu*.016,.058+mu*.014,.034+mu*.018),sEl(0,.12,.05+mu*.01,.07,.11,.036+mu*.01))}
 else if(coat=='bell')ts=U(.08,sBox(0,.25,0,.13,.2,.1,.095),p=>{const y=clamp((p[1]+.16)/.5);const r=mix(.26,.12,y);return Math.max(Math.hypot(p[0],p[2]/.9)-r-Math.sin(Math.atan2(p[2],p[0])*6)*.01*(1-y),p[1]-.36,-.16-p[1])*.8});
 else ts=U(.03,base,p=>Math.hypot(Math.max(Math.hypot(p[0]/1.32,p[2])-.125*bl,0),Math.max(Math.abs(p[1]+.045)-.012,0))-.022);
 C.torsoM=M(nets(ts,[-.36,-.46,-.32],[.36,.58,.32],o.tank?.0118:.0125),o.tank?skin:top,W);C.torso.add(C.torsoM);if(o.tank){const aw=.150+mu*.036;const tk=smax(.012,p=>Math.min(ts(p)-.0065,C.cloth(p)-.0085)-(p[1]<.07?.0026*Math.sin(p[1]*150+Math.sin(p[0]*22)*2.4+p[2]*20)*ss(.07,-.02,p[1]):0),p=>{const x=Math.abs(p[0]),y=p[1],fr=p[2]>-.01;const neck=(fr?.335:.395)+ (x/.088)**4*.11;const arm=aw+.05*clamp((.30-y)/.09)**1.4-.052*clamp((y-.30)/.14);return Math.max(-.085-y,(y-neck)*.7,x-arm)});C.torso.add(M(nets(tk,[-.32,-.12,-.2],[.32,.56,.2],.0092),top,W*.8));if(o.stripe)for(const s of[-1,1]){const st=smax(.006,p=>ts(p)-.0125,p=>Math.max(Math.abs(p[0]-s*.1)-.013,Math.abs(p[1]-.1)-.15));C.torso.add(M(nets(st,[-.2,-.07,-.32],[.2,.28,.32],.0125),mk(o.stripe),.3))}}
 if(coat!='long'&&coat!='bell'){const pel=M(nets(U(.05,sEl(0,-.05,0,.155*bl,.12,.115*bl)),[-.25,-.22,-.2],[.25,.12,.2],.016),pants,W);C.hip.add(pel)}
 // clothing detail
 const line=(pts,r=.0035,c='#22141c')=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),16,r,5),new T.MeshBasicMaterial({color:c}));C.torso.add(m);return m};
 const prj=(x,y)=>{let z=.45;for(let i=0;i<60;i++)z-=Math.max(ts([x,y,z]),.0004)*.8;return[x,y,z+.002]};
 const pl=(a,r,c)=>line(a.map(q=>prj(...q)),r,c);const yb=coat=='long'?-.4:coat=='bell'?-.14:-.04;
 if(!o.tank)pl([[0,.4],[.002,.3],[0,.2],[0,.1],[0,yb+.06],[0,yb]],.004);
 if(o.tank){}else if(!coat){pl([[-.1,.12],[-.075,.06],[-.06,.0]]);pl([[.1,.12],[.075,.06],[.06,.0]]);pl([[-.12,.27],[-.07,.285],[-.03,.28]],.0025);pl([[.0,.4],[.0,-.04]],.0018,'#f2d8a0')}
 else for(let i=0;i<4;i++){const y=.32-i*(coat=='bell'?.11:.13);const b=M(new T.SphereGeometry(.013,10,8),mk(o.btn??'#f3d27a'),.6);const q=prj(.03,y);b.position.set(...q);b.scale.z=.5;C.torso.add(b)}
 const col=M(nets(o.scarf?U(.03,p=>Math.hypot(Math.hypot(p[0],p[2]*1.1)-.105,p[1]-.475-.02*Math.sin(p[0]*20))-.045,sBox(.07,.32,.125,.034,.13,.014,.012)):p=>{const q=Math.hypot(p[0],p[2]*1.15);return Math.hypot(q-.1,(p[1]-.475)*.75)-.027},[-.2,.15,-.2],[.2,.56,.2],.012),mk(o.scarf??o.collar??o.top),W);if(!o.tank)C.torso.add(col);
 if(o.hood){const h=M(nets(U(.05,sEl(0,.45,-.14,.15,.1,.08),sEl(0,.38,-.15,.09,.09,.06)),[-.25,.2,-.3],[.25,.62,.05],.016),top,W);C.torso.add(h)}
 // head
 const hs=o.headS??1;C.head=new T.Group();C.head.position.set(0,.5,.01);C.torso.add(C.head);const H=C.H=new T.Group();H.scale.setScalar(hs);H.position.y=.2*hs;C.head.add(H);
 const neck=M(new T.CylinderGeometry(.052+mu*.022,.062+mu*.03,.17,18),skin,W);neck.position.y=.0;C.head.add(neck);
 const hd0=U(.05,sEl(0,.02,-.005,.185,.2,.185),sEl(0,-.09,.03,o.jaw??.125,.115,.125),sEl(-.186,-.02,-.015,.026,.05,.034),sEl(.186,-.02,-.015,.026,.05,.034),sCap([-.105,.062,.142],[.105,.062,.142],.030,.030),sEl(0,-.172,.108,.042,.028,.036));const nz=o.nose??1;const hd1=U(.022,hd0,sCap([0,.03,.172],[0,-.03,.194+.008*nz],.012*nz,.0165*nz),sEl(0,-.038,.2+.006*nz,.0185*nz,.0165*nz,.02*nz),sEl(-.0165*nz,-.043,.188,.0105*nz,.010*nz,.013),sEl(.0165*nz,-.043,.188,.0105*nz,.010*nz,.013));const hd=smax(.02,smax(.018,hd1,p=>-sEl(-.079,.004,.222,.052,.042,.038)(p)),p=>-Math.min(sEl(-.079,.004,.222,.052,.042,.038)([-p[0],p[1],p[2]]),sEl(-.207,-.018,.002,.012,.028,.018)(p),sEl(.207,-.018,.002,.012,.028,.018)(p)));
 const hg=nets(hd,[-.25,-.26,-.24],[.25,.26,.27],.0098);{const p=hg.attributes.position,n=hg.attributes.normal,c=hg.attributes.color;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const e=V(x/.035,(y+.02)/.046,z/.036).normalize();const ear=Math.abs(x)>.178?0:1,no=ss(.030,.012,Math.abs(x))*ss(.185,.197,z)*ss(-.075,-.055,y);const w=ear*(1-no*.75)*.86*ss(-.215,-.15,y);const q=V(n.getX(i),n.getY(i),n.getZ(i)).lerp(e,w).normalize();n.setXYZ(i,q.x,q.y,q.z);const k=ear*.8*ss(-.2,-.14,y);c.setXYZ(i,mix(c.getX(i),1,k),mix(c.getY(i),1,k),mix(c.getZ(i),1,k))}n.needsUpdate=true}H.add(M(hg,skin,W));C.hd=hd;
 C.fc=document.createElement('canvas');C.fc.width=C.fc.height=1024;C.ft=new T.CanvasTexture(C.fc);C.ft.colorSpace=T.SRGBColorSpace;C.ft.anisotropy=8;
 const fg=hg.clone();const P=fg.attributes.position,Nn=fg.attributes.normal,uv=new Float32Array(P.count*2),ix=[];for(let i=0;i<P.count;i++){uv[i*2]=P.getX(i)/.5+.5;uv[i*2+1]=P.getY(i)/.5+.5}
 const q=hg.index.array;for(let i=0;i<q.length;i+=3)if(Math.min(P.getZ(q[i]),P.getZ(q[i+1]),P.getZ(q[i+2]))>.02)ix.push(q[i],q[i+1],q[i+2]);for(let i=0;i<P.count;i++)P.setXYZ(i,P.getX(i)+Nn.getX(i)*.0015,P.getY(i)+Nn.getY(i)*.0015,P.getZ(i)+Nn.getZ(i)*.0015);
 fg.setAttribute('uv',new T.BufferAttribute(uv,2));fg.setIndex(ix);const fm=new T.MeshBasicMaterial({map:C.ft,transparent:true,polygonOffset:true,polygonOffsetFactor:-1});fm.color.set('#fff4ee');const fM=new T.Mesh(fg,fm);H.add(fM);
 C.face=p=>{const k=JSON.stringify(p);if(k==C.fk)return;C.fk=k;drawFace(C.fc,{...o.face,...p});C.ft.needsUpdate=true};C.face({});
 const hairM=mk(o.hairC??'#2b1a22',{rim:.3,strand:.34});C.hairM=hairM;if(o.hair){const h=o.hair;H.add(M(nets(h.f,h.lo??[-.34,-.3,-.34],h.hi??[.34,.42,.34],h.s??.0135),hairM,W))}
 C.beards=[];if(o.beards)for(const L of o.beards){const R=RNG(5),a=[];const nB=13;for(let i=0;i<nB;i++){const t=(i/(nB-1)*2-1)*1.62,ct=Math.cos(t*.95);const r=[Math.sin(t)*.158,-.075-.105*Math.max(ct,0),Math.cos(t)*.135+.0];const l=L*(.35+.65*Math.max(ct,0)**1.2)*(.7+.55*R());a.push([r,[r[0]*(.98-.6*Math.min(L*2,1))+(R()-.5)*.05,r[1]-l,r[2]+.03+l*.1+(R()-.5)*.04],.036+.012*ct,.004])}
   for(const s of[-1,1]){a.push([[s*.014,-.082,.178],[s*.085,-.1-.03*Math.min(1,L*2),.15],.02,.006]);a.push([[s*.165,.0,.03],[s*.15,-.12,.07],.022,.026])}
   const m=M(nets(clumps(a,.012),[-.3,-.36-L*1.15,-.12],[.3,.06,.36+L*.13],.0125),toon(o.beardC??o.hairC,{rim:.3}),W);m.visible=false;H.add(m);C.beards.push(m)}
 C.beard=i=>C.beards.forEach((b,j)=>b.visible=j==i);
 // limbs
 const sl=o.sleeve??.052;const ar=(t,an=0)=>{const g=(c,w)=>Math.exp(-(((t-c)/w)**2));return t<.9?mix(sl*1.25,sl,ss(0,.35,t))+Math.sin(t*74+Math.cos(an)*2.4)*.0036*(g(.5,.10)+.7*g(.84,.06)+.4*g(.1,.06))+Math.sin(an*4+t*8)*.0012:sl*(t<.97?1.12:.85)};const arB=(t,an=0)=>{const g=(c,w)=>Math.exp(-(((t-c)/w)**2)),b=mu,c=Math.cos(an),f=Math.max(0,c),bk=Math.max(0,-c),sd=Math.abs(Math.sin(an));return .0325+b*.009+g(.05,.10)*(.021+b*.025)*(.86+.14*sd)+g(.28,.105)*f**1.3*(.012+b*.034)+g(.24,.14)*bk**1.1*(.010+b*.024)+g(.61,.095)*(.0075+b*.012)*(.55+.45*sd+.35*f)+g(.5,.04)*bk*.002-g(1,.14)*(.0045+b*.007)*(1-.35*sd)};
 const lr=(t,an=0)=>{const g=(c,w)=>Math.exp(-(((t-c)/w)**2));const fd=Math.sin(t*78+Math.cos(an)*2.2)*.0034*(g(.5,.09)+.9*g(.92,.07)+.5*g(.06,.06))+Math.sin(an*5+t*9)*.0014;return mix(.086*bl,.058,ss(0,.7,t))+g(.68,.12)*.008*Math.max(0,-Math.cos(an))+(t>.95?.007:0)+fd};
 C.arm=[0,1].map(()=>new Limb(o.tank?skin:top,o.tank?arB:ar,W));C.leg=[0,1].map(()=>new Limb(pants,lr,W));[...C.arm,...C.leg].forEach(l=>root.add(l.mesh));
 C.hands=[0,1].map(()=>{const g=new T.Group();root.add(g);g.scale.setScalar(o.handS??1.18);return g});C.hk=[null,null];
 const sg=nets(o.boots?U(.03,sBox(0,.055,.04,.058,.055,.12,.045),sCap([0,.07,-.02],[0,.2,-.02],.058,.066)):U(.03,sBox(0,.045,.045,.054,.045,.135,.04),sEl(0,.07,-.02,.055,.06,.065)),[-.1,-.02,-.12],[.1,.3,.22],.011);
 const so=nets(sBox(0,.008,.045,.061,.016,.142,.014),[-.1,-.03,-.13],[.1,.05,.22],.011);
 C.feet=[0,1].map(()=>{const g=new T.Group();g.add(M(sg,shoe,W),M(so,mk(o.sole??'#efe4d6'),W*.7));if(!o.boots)for(let i=0;i<3;i++){const l=M(box(.06,.008,.012),'#f4ecdf',.4);l.position.set(0,.092-i*.007,.045+i*.026);l.rotation.x=.3;g.add(l)}root.add(g);return g});
 C.skin=skin;C.hipH=o.hipH??.8;C.legL=o.legL??.385;C.armL=o.armL??.262;C.sw=o.sw??.175;
 C.pose=p=>{p={x:0,y:0,z:0,ry:0,hy:0,hz:0,lean:0,twist:0,roll:0,head:[0,0,0],hL:[.27,.62,.06],hR:[-.27,.62,.06],fL:[.1,0,0,0],fR:[-.1,0,0,0],kL:'relax',kR:'relax',...p};
  root.position.set(p.x,p.y,p.z);root.rotation.y=p.ry;C.hip.position.set(p.hx??0,C.hipH+p.hy,p.hz);C.torso.rotation.set(p.lean,p.twist,p.roll);C.head.rotation.set(p.head[0],p.head[1],p.head[2]);C.hip.updateMatrix();C.torso.updateMatrix();
  const m=C.hip.matrix.clone().multiply(C.torso.matrix);
  [[1,'L'],[-1,'R']].forEach(([s,k],i)=>{const sh=V(s*C.sw*bl,o.tank?.405-.028*mu:.405,0).applyMatrix4(m),t=V(...p['h'+k]);const r=C.arm[i].set(sh,t,V(...(p['pole'+k]??[s*.6,-.6,-.7])),C.armL);
   const K=p['k'+k];if(C.hk[i]!=K){C.hk[i]=K;C.hands[i].clear();C.hands[i].add(mkHand(K,i==1?0:1,o.oldH?1:0,skin,W*.85))}
   const y=p['d'+k]?V(...p['d'+k]).normalize():r.dir.clone(),n=V(...(p['n'+k]??[-s,0,.25]));n.addScaledVector(y,-n.dot(y)).normalize();const x=y.clone().cross(n);C.hands[i].quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,n));C.hands[i].position.copy(r.end).addScaledVector(y,.018);
   if(o.wrapC&&!C['wr'+i]){C['wr'+i]=1}
   const f=p['f'+k],an=V(f[0],f[1]+.085,f[2]),hp=V(s*.082*bl,-.05,0).applyMatrix4(C.hip.matrix);C.leg[i].set(hp,an.clone().add(V(0,.02*Math.cos(f[3]),-.02)),V(s*.12,0,1),C.legL);
   const fg=C.feet[i];fg.rotation.set(f[3],f[4]??s*.12,0);fg.position.set(f[0],f[1],f[2]);const piv=V(0,.085,-.02),pr=piv.clone().applyEuler(fg.rotation);fg.position.add(piv).sub(pr)});return C};
 C.walk=(ph,o2={})=>{const a=o2.stride??.27,s=Math.sin(ph),c=Math.cos(ph),run=o2.run??0;const ft=(q)=>{const z=Math.sin(q)*a,l=Math.max(0,Math.cos(q));return[z,l*(.09+run*.2),z<0?-z*1.6+run*l*.6:-z*.9]};const A=ft(ph),B=ft(ph+Math.PI);
  return{hy:-.025-Math.abs(s)*.03+run*.03,lean:.05+run*.22,twist:s*-.12,fL:[.08,A[1],A[0],A[2]],fR:[-.08,B[1],B[0],B[2]],hL:[.25,.68+run*.14,-s*a*.8+.06+run*.08],hR:[-.25,.68+run*.14,s*a*.8+.06+run*.08],...(run?{kL:'fist',kR:'fist'}:{}),...o2.x}};
 C.pose({});root.traverse(q=>{});return C}
