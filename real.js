import * as T from 'three';
/* realistic surface shading for ink-outlined characters: woven cloth, denim, pored skin, hair strands */
const K={cloth:0,denim:1,skin:2,hair:3,leather:4,knit:5};
export function real(c,o={}){const k=o.k??(o.strand?'hair':o.gloss?'leather':'cloth'),id=K[k];
 const m=new T.MeshStandardMaterial({color:c,side:o.side??T.FrontSide,metalness:o.gloss?.35:0,roughness:[.92,.88,.56,.50,.42,.95][id]});
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('void main() {','varying vec3 vOP;void main() {vOP=position;');
 s.fragmentShader=s.fragmentShader.replace('void main() {',`varying vec3 vOP;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 RT=mat3(.80,.36,-.48,-.60,.48,-.64,0.,.80,.60);
float fb(vec3 p){p=RT*p;return n3(p)*.55+n3(p*2.1+3.)*.29+n3(p*4.3+7.)*.16;}
float fine(float fr){return clamp(1.4-length(fwidth(vOP))*fr*.42,0.,1.);}
float ht(vec3 p){
${id==0?'float w=sin(p.x*900.+p.z*700.)*sin(p.y*900.);return .0075*fb(p*vec3(15.,11.,15.))+.0042*(1.-abs(2.*n3(RT*p*17.+4.)-1.))+.00028*w*fine(900.);':
id==1?'float w=sin((p.x+p.z*.7+p.y*.8)*1000.);return .0060*fb(p*vec3(20.,13.,20.))+.0036*(1.-abs(2.*n3(RT*p*20.+9.)-1.))+.00026*w*fine(1000.);':
id==2?'return .0011*fb(p*38.)+.00030*n3(p*420.)*fine(420.);':
id==3?'float a=atan(p.x,p.z+.03);float w=n3(p*18.)*2.4;return .0032*n3(vec3(a*46.+w*3.,p.y*14.,w*2.))+.0014*n3(vec3(a*130.+w*7.,p.y*22.,3.));':
id==5?'float a=atan(p.x,p.z);return .0016*abs(sin(p.y*330.+sin(a*70.)*1.1))*fine(330.)+.0060*fb(p*13.);':
'return .0022*fb(p*60.);'}}
void main() {`)
 .replace('#include <color_fragment>',`#include <color_fragment>
{float q=fb(vOP*vec3(26.,20.,26.));${id==1?'diffuseColor.rgb*=.72+.56*q;float th=smoothstep(.09,.0,abs(vOP.y-.56))*smoothstep(.0,.09,vOP.z);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.5+.03,th*.55);diffuseColor.rgb*=1.-.16*sin((vOP.x+vOP.z*.7+vOP.y*.8)*1000.)*fine(1000.);':
id==2?'diffuseColor.rgb*=mix(vec3(.94,.84,.80),vec3(1.05,1.04,1.03),q);diffuseColor.rgb*=.965+.07*n3(vOP*300.);':
id==3?'float a=atan(vOP.x,vOP.z+.03);float w=n3(vOP*18.)*2.4;diffuseColor.rgb*=.52+.95*n3(vec3(a*60.+w*4.,vOP.y*15.,w*2.));':
'diffuseColor.rgb*=.86+.26*q;diffuseColor.rgb*=.95+.10*n3(vOP*520.);'}}`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 P=-vViewPosition,dx=dFdx(P),dy=dFdy(P);float H=ht(vOP);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);vec3 gr=sign(dt)*(dFdx(H)*r1+dFdy(H)*r2);normal=normalize(abs(dt)*normal-gr*${(o.b??1).toFixed(2)});}`)
 .replace('#include <opaque_fragment>',`{vec3 vv=normalize(vViewPosition);float fr=1.-clamp(dot(vv,normal),0.,1.);
${id==2?'vec3 L=normalize((viewMatrix*vec4(-.5,.72,.62,0.)).xyz);float nl=dot(normal,L);outgoingLight+=diffuseColor.rgb*vec3(1.,.34,.22)*.20*smoothstep(-.45,.05,nl)*smoothstep(.55,.05,nl);outgoingLight+=vec3(1.,.86,.74)*pow(fr,3.)*.10;':
id==3?'outgoingLight+=(diffuseColor.rgb+.05)*pow(fr,2.5)*.5;':
'outgoingLight+=(diffuseColor.rgb*.8+.06)*pow(fr,2.6)*.42;'}}
#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>'real'+id+'_'+(o.b??1);return m}
