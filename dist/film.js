(()=>{var Ch=0,Fl=1,Uh=2;var mr=1,Ja=2,_s=3,mi=0,$e=1,Gn=2,Di=0,xs=1,Bl=2,Gl=3,zl=4,Ih=5;var Ni=100,Ph=101,Dh=102,Nh=103,Lh=104,Oh=200,Fh=201,Bh=202,Gh=203,kl=204,Vl=205,zh=206,kh=207,Vh=208,Hh=209,Wh=210,Xh=211,qh=212,Yh=213,Zh=214,fa=0,pa=1,ma=2,as=3,ga=4,_a=5,xa=6,Sa=7,$a=0,Jh=1,$h=2,fn=0,Hl=1,Wl=2,Xl=3,ql=4,Yl=5,Zl=6,Jl=7;var $l=300,ei=301,gi=302,gr=303,_r=304,os=1e3,Pn=1001,va=1002,Te=1003,Ka=1004;var Kl=1005;var Ye=1006,Kh=1007;var Li=1008;var tn=1009,Ql=1010,jl=1011,Ss=1012,Qa=1013,An=1014,cn=1015,Mn=1016,ja=1017,to=1018,Oi=1020,tc=35902,ec=35899,nc=1021,ic=1022,bn=1023,Nn=1026,zn=1027,eo=1028,no=1029,_i=1030,io=1031;var so=1033,xr=33776,Sr=33777,vr=33778,yr=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,Ar=37490,mo=37491,go=37808,_o=37809,xo=37810,So=37811,vo=37812,yo=37813,Ao=37814,Mo=37815,bo=37816,To=37817,wo=37818,Eo=37819,Ro=37820,Co=37821,Uo=36492,Io=36494,Po=36495,Do=36283,No=36284,Mr=36285,Lo=36286;var Os=2300,ya=2301,ua=2302,wl=2303,El=2400,Rl=2401,Cl=2402;var Qh=3200;var br=0,jh=1,ni="",rn="srgb",Fs="srgb-linear",Bs="linear",de="srgb";var da=7680;var tu=519,eu=512,nu=513,iu=514,sc=515,su=516,ru=517,rc=518,ac=519,au=35044;var oc="300 es",un=2e3,ls=2001;function S1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var v1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(v1.Float16Array=Float16Array);function y1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ou(){let i=Gs("canvas");return i.style.display="block",i}var Jc={},cs=null;function lc(...i){let t="THREE."+i.shift();cs?cs("log",t,...i):console.log(t,...i)}function lu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=lu(i);let t="THREE."+i.shift();if(cs)cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=lu(i);let t="THREE."+i.shift();if(cs)cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in Jc||(Jc[t]=!0,kt(...i))}function cu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hu={[fa]:fa,[ma]:xa,[ga]:ga,[as]:_a,[pa]:pa,[xa]:ma,[Sa]:Sa,[_a]:as},Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,Aa=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function A1(i,t){return(i%t+t)%t}function tl(i,t,e){return(1-e)*i+e*t}function Oo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function M1(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function b1(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==u||h!==p){let g=l*d+c*u+h*p+f*y;g<0&&(d=-d,u=-u,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let A=Math.acos(g),E=Math.sin(A);m=Math.sin(m*A)/E,o=Math.sin(o*A)/E,l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,f=f*m+y*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,f=f*m+y*o;let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new L,$c=new dn,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],y=s[0],g=s[3],m=s[6],A=s[1],E=s[4],M=s[7],R=s[2],T=s[5],_=s[8];return r[0]=a*y+o*A+l*R,r[3]=a*g+o*E+l*T,r[6]=a*m+o*M+l*_,r[1]=c*y+h*A+f*R,r[4]=c*g+h*E+f*T,r[7]=c*m+h*M+f*_,r[2]=d*y+u*A+p*R,r[5]=d*g+u*E+p*T,r[8]=d*m+u*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=e*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nl=new Wt,Kc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T1(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Bs,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var re=T1();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=Gs("canvas")),Xi.width=t.width,Xi.height=t.height;let s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w1=0,hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var E1=0,sl=new L,Ze=class i extends Ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Ye,a=Li,o=bn,l=tn,c=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=vs(),this.name="",this.source=new hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=$l;Ze.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(u+1)/2,R=(m+1)/2,T=(h+d)/4,_=(f+y)/4,b=(p+g)/4;return E>M&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=b/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(g-p)/A,this.y=(f-y)/A,this.z=(d-h)/A,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zs=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,p,y,g)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),a=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,y=c*f;e[0]=d+y*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,y=c*f;e[0]=d-y*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,y=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R1,t,C1)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),Fr.crossVectors(nn,ri),s[0]=ri.x,s[4]=Fr.x,s[8]=nn.x,s[1]=ri.y,s[5]=Fr.y,s[9]=nn.y,s[2]=ri.z,s[6]=Fr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],y=n[6],g=n[10],m=n[14],A=n[3],E=n[7],M=n[11],R=n[15],T=s[0],_=s[4],b=s[8],O=s[12],U=s[1],N=s[5],W=s[9],D=s[13],k=s[2],V=s[6],$=s[10],z=s[14],j=s[3],X=s[7],tt=s[11],ut=s[15];return r[0]=a*T+o*U+l*k+c*j,r[4]=a*_+o*N+l*V+c*X,r[8]=a*b+o*W+l*$+c*tt,r[12]=a*O+o*D+l*z+c*ut,r[1]=h*T+f*U+d*k+u*j,r[5]=h*_+f*N+d*V+u*X,r[9]=h*b+f*W+d*$+u*tt,r[13]=h*O+f*D+d*z+u*ut,r[2]=p*T+y*U+g*k+m*j,r[6]=p*_+y*N+g*V+m*X,r[10]=p*b+y*W+g*$+m*tt,r[14]=p*O+y*D+g*z+m*ut,r[3]=A*T+E*U+M*k+R*j,r[7]=A*_+E*N+M*V+R*X,r[11]=A*b+E*W+M*$+R*tt,r[15]=A*O+E*D+M*z+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],y=t[7],g=t[11],m=t[15],A=l*u-c*d,E=o*u-c*f,M=o*d-l*f,R=a*u-c*h,T=a*d-l*h,_=a*f-o*h;return e*(y*A-g*E+m*M)-n*(p*A-g*R+m*T)+s*(p*E-y*R+m*_)-r*(p*M-y*T+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],y=t[13],g=t[14],m=t[15],A=e*o-n*a,E=e*l-s*a,M=e*c-r*a,R=n*l-s*o,T=n*c-r*o,_=s*c-r*l,b=h*y-f*p,O=h*g-d*p,U=h*m-u*p,N=f*g-d*y,W=f*m-u*y,D=d*m-u*g,k=A*D-E*W+M*N+R*U-T*O+_*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return t[0]=(o*D-l*W+c*N)*V,t[1]=(s*W-n*D-r*N)*V,t[2]=(y*_-g*T+m*R)*V,t[3]=(d*T-f*_-u*R)*V,t[4]=(l*U-a*D-c*O)*V,t[5]=(e*D-s*U+r*O)*V,t[6]=(g*M-p*_-m*E)*V,t[7]=(h*_-d*M+u*E)*V,t[8]=(a*W-o*U+c*b)*V,t[9]=(n*U-e*W-r*b)*V,t[10]=(p*T-y*M+m*A)*V,t[11]=(f*M-h*T-u*A)*V,t[12]=(o*O-a*N-l*b)*V,t[13]=(e*N-n*O+s*b)*V,t[14]=(y*E-p*R-g*A)*V,t[15]=(h*R-f*E+d*A)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,p=r*f,y=a*h,g=a*f,m=o*f,A=l*c,E=l*h,M=l*f,R=n.x,T=n.y,_=n.z;return s[0]=(1-(y+m))*R,s[1]=(u+M)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(d+m))*T,s[6]=(g+A)*T,s[7]=0,s[8]=(p+E)*_,s[9]=(g-A)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),l=qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,f=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,e.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=un,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===un)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ls)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=un,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===un)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===ls)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qi=new L,gn=new fe,R1=new L(0,0,0),C1=new L(1,1,1),ri=new L,Fr=new L,nn=new L,jc=new fe,th=new dn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},U1=0,eh=new L,Yi=new dn,Wn=new fe,Br=new L,Es=new L,I1=new L,P1=new dn,nh=new L(1,0,0),ih=new L(0,1,0),sh=new L(0,0,1),rh={type:"added"},D1={type:"removed"},Zi={type:"childadded",child:null},rl={type:"childremoved",child:null},al=!0,ol=!0,Ve=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new On,n=new dn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Wt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=al,this.matrixWorldAutoUpdate=ol,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Es,Br,this.up):Wn.lookAt(Br,Es,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D1),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,I1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,P1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol=t}};Ve.DEFAULT_UP=new L(0,1,0);var Ui=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},N1={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=A1(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ll(a,r,t+1/3),this.g=ll(a,r,t),this.b=ll(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return re.workingToColorSpace(ke.copy(this),t),Math.round(ee(ke.r*255,0,255))*65536+Math.round(ee(ke.g*255,0,255))*256+Math.round(ee(ke.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(ke.copy(this),e);let n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=rn){re.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,s=ke.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(Ti),_n.s===0&&(_n.h=Ti.h),Ti.s===0&&(Ti.h=_n.h);let n=tl(_n.h,Ti.h,e),s=tl(_n.s,Ti.s,e),r=tl(_n.l,Ti.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Yt;Yt.NAMES=uu;var Vs=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new L,Xn=new L,cl=new L,qn=new L,Ji=new L,$i=new L,ah=new L,hl=new L,ul=new L,dl=new L,fl=new xe,pl=new xe,ml=new xe,Hs=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Xn.subVectors(n,e),cl.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Xn),l=xn.dot(cl),c=Xn.dot(Xn),h=Xn.dot(cl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,n),ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Xn.subVectors(t,e),xn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),xn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ji.subVectors(s,n),$i.subVectors(r,n),hl.subVectors(t,n);let l=Ji.dot(hl),c=$i.dot(hl);if(l<=0&&c<=0)return e.copy(n);ul.subVectors(t,s);let h=Ji.dot(ul),f=$i.dot(ul);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ji,a);dl.subVectors(t,r);let u=Ji.dot(dl),p=$i.dot(dl);if(p>=0&&u<=p)return e.copy(r);let y=u*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector($i,o);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return ah.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(ah,o);let m=1/(g+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(Ji,a).addScaledVector($i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rs),zr.subVectors(this.max,Rs),Ki.subVectors(t.a,Rs),Qi.subVectors(t.b,Rs),ji.subVectors(t.c,Rs),!gl(L1,Ki,Qi,ji,zr)))return!1;ai.subVectors(Qi,Ki),oi.subVectors(ji,Qi),wi.subVectors(Ki,ji);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-wi.z,wi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,wi.z,0,-wi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-wi.y,wi.x,0];return gl(e,Ki,Qi,ji,zr)?(kr.crossVectors(ai,oi),e=[kr.x,kr.y,kr.z],gl(e,Ki,Qi,ji,zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new L,new L,new L,new L,new L,new L,new L,new L],Sn=new L,Gr=new Fn,Ki=new L,Qi=new L,ji=new L,ai=new L,oi=new L,wi=new L,Rs=new L,zr=new L,kr=new L,Ei=new L,L1=[1,0,0,0,1,0,0,0,1];function gl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ue=new L,Vr=new gt,O1=0,yn=class extends Ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):M1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):b1(t,this.array)}};var Ws=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var je=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},F1=new Fn,Cs=new L,_l=new L,ci=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):F1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);let e=Cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(_l)),this.expandByPoint(Cs.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},B1=0,hn=new fe,xl=new Ve,ts=new L,sn=new Fn,Us=new Fn,Un=new L,Hr=new L,Wr=new L,$n=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(S1(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,sn.min),Wr.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Hr),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Hr.addVectors(sn.min,Us.min),Wr.addVectors(sn.max,Us.max),sn.expandByPoint(Hr),sn.expandByPoint(Wr)):(sn.expandByPoint(Us.min),sn.expandByPoint(Us.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),Un.add(ts)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new L,l[O]=new L;let h=new L,f=new L,d=new L,u=new gt,p=new gt,y=new gt,g=new L,m=new L;function A(O,U,N){c[O]=c[U]=c[N]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,U),d.fromBufferAttribute(n,N),u.fromBufferAttribute(r,O),p.fromBufferAttribute(r,U),y.fromBufferAttribute(r,N),f.sub(h),d.sub(h),p.sub(u),y.sub(u);let W=1/(p.x*y.y-y.x*p.y);isFinite(W)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(W),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(W),o[O].add(g),o[U].add(g),o[N].add(g),l[O].add(m),l[U].add(m),l[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,U=E.length;O<U;++O){let N=E[O],W=N.start,D=N.count;for(let k=W,V=Math.min(t.count,W+D);k<V;k+=3)A(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new L,R=new L,T=new L,_=new L;function b(O){T.fromBufferAttribute(s,O),_.copy(T);let U=o[O];M.copy(U),M.sub(T.multiplyScalar(T.dot(U))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),R.crossVectors(_,U);let W=R.dot(l[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,W)}for(let O=0,U=n.count;O<U;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new yn(d,h,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new L,G1=new L,z1=new Wt,vn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(G1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||z1.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},k1=0,Kn=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=xs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Vl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zn=new L,vl=new L,Xr=new L,qr=new L,wa=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vl.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=qr.dot(this.direction),l=-qr.dot(Xr),c=qr.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*l-o,d=a*o-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let y=1/h;f*=y,d*=y,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vl).addScaledVector(Xr,d),u}intersectSphere(t,e){if(t.radius<0)return null;Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=n.x-a.x,A=n.y-a.y,E=n.z-a.z,M=Math.abs(l),R=Math.abs(c),T=Math.abs(h),_,b,O,U,N,W,D,k,V,$,z,j;if(M>=R&&M>=T?(O=l,W=f,V=p,j=m,l>=0?(_=c,b=h,U=d,N=u,D=y,k=g,$=A,z=E):(_=h,b=c,U=u,N=d,D=g,k=y,$=E,z=A)):R>=T?(O=c,W=d,V=y,j=A,c>=0?(_=h,b=l,U=u,N=f,D=g,k=p,$=E,z=m):(_=l,b=h,U=f,N=u,D=p,k=g,$=m,z=E)):(O=h,W=u,V=g,j=E,h>=0?(_=l,b=c,U=f,N=d,D=p,k=y,$=m,z=A):(_=c,b=l,U=d,N=f,D=y,k=p,$=A,z=m)),O===0)return null;let X=_/O,tt=b/O,ut=1/O,bt=U-X*W,Xt=N-tt*W,Y=D-X*V,xt=k-tt*V,wt=$-X*j,Lt=z-tt*j,St=wt*xt-Lt*Y,Ot=bt*Lt-Xt*wt,Se=Y*Xt-xt*bt;if(s){if(St<0||Ot<0||Se<0)return null}else if((St<0||Ot<0||Se<0)&&(St>0||Ot>0||Se>0))return null;let Ft=St+Ot+Se;if(Ft===0)return null;let Kt=ut*(St*W+Ot*V+Se*j);return(Ft>0?Kt<0:Kt>0)?null:this.at(Kt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},oh=new fe,Ri=new wa,Yr=new ci,lh=new L,Zr=new L,Jr=new L,$r=new L,ch=new L,hh=new L,uh=new L,Kr=new gt,Qr=new gt,jr=new gt,yl=new xe,ta=new xe,dh=new L,ea=new L,Je=class extends Ve{constructor(t=new $n,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(yl.fromBufferAttribute(a[c],e),o?ta.addScaledVector(yl,f):ta.addScaledVector(yl.sub(n),f))}n.add(ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Yr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Yr,lh)===null||Ri.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],A=Math.max(g.start,u.start),E=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let M=A,R=E;M<R;M+=3){let T=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=na(this,m,t,n,c,h,f,T,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let A=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=na(this,a,t,n,c,h,f,A,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],A=Math.max(g.start,u.start),E=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=A,R=E;M<R;M+=3){let T=M,_=M+1,b=M+2;s=na(this,m,t,n,c,h,f,T,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let A=g,E=g+1,M=g+2;s=na(this,a,t,n,c,h,f,A,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function V1(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zr),i.getVertexAttribute("position",l,Jr),i.getVertexAttribute("position",c,$r);let h=V1(i,t,e,n,Zr,Jr,$r,dh);if(h){let f=new L;Hs.getBarycoord(dh,Zr,Jr,$r,f),s&&(i.getVertexAttribute("uv",o,Kr),i.getVertexAttribute("uv",l,Qr),i.getVertexAttribute("uv",c,jr),h.uv=new gt().addScaledVector(Kr,f.x).addScaledVector(Qr,f.y).addScaledVector(jr,f.z)),r&&(i.getVertexAttribute("uv1",o,Kr),i.getVertexAttribute("uv1",l,Qr),i.getVertexAttribute("uv1",c,jr),h.uv1=new gt().addScaledVector(Kr,f.x).addScaledVector(Qr,f.y).addScaledVector(jr,f.z)),a&&(i.getVertexAttribute("normal",o,ch),i.getVertexAttribute("normal",l,hh),i.getVertexAttribute("normal",c,uh),h.normal=new L().addScaledVector(ch,f.x).addScaledVector(hh,f.y).addScaledVector(uh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Hs.getNormal(Zr,Jr,$r,d.normal),h.face=d,h.barycoord=f}return h}var qs=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Te,h=Te,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},es=new fe,fh=new fe,ia=[],ph=new Fn,H1=new fe,Is=new Je,Ps=new ci,jn=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),ph.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Ps.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),fh.multiplyMatrices(n,es),Is.matrixWorld=fh,Is.raycast(t,ia);for(let a=0,o=ia.length;a<o;a++){let l=ia[a];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,eo,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ci=new ci,W1=new gt(.5,.5),sa=new L,hi=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],y=r[9],g=r[10],m=r[11],A=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,u-h,m-p,R-A).normalize(),s[1].setComponents(c+a,u+h,m+p,R+A).normalize(),s[2].setComponents(c+o,u+f,m+y,R+E).normalize(),s[3].setComponents(c-o,u-f,m-y,R-E).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,u-d,m-g,R-M).normalize();else if(s[4].setComponents(c-l,u-d,m-g,R-M).normalize(),e===un)s[5].setComponents(c+l,u+d,m+g,R+M).normalize();else if(e===ls)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=W1.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mh=new fe,Ea=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(mh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zs=class extends Ze{constructor(t=[],e=ei,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Js=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends Ze{constructor(t,e,n=An,s,r,a,o=Te,l=Te,c,h=Nn,f=1){if(h!==Nn&&h!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$s=class extends ti{constructor(t,e=An,n=ei,s,r,a=Te,o=Te,l,c=Nn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ks=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ds=class i extends $n{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(f,2));function p(y,g,m,A,E,M,R,T,_,b,O){let U=M/_,N=R/b,W=M/2,D=R/2,k=T/2,V=_+1,$=b+1,z=0,j=0,X=new L;for(let tt=0;tt<$;tt++){let ut=tt*N-D;for(let bt=0;bt<V;bt++){let Xt=bt*U-W;X[y]=Xt*A,X[g]=ut*E,X[m]=k,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[m]=T>0?1:-1,h.push(X.x,X.y,X.z),f.push(bt/_),f.push(1-tt/b),z+=1}}for(let tt=0;tt<b;tt++)for(let ut=0;ut<_;ut++){let bt=d+ut+V*tt,Xt=d+ut+V*(tt+1),Y=d+(ut+1)+V*(tt+1),xt=d+(ut+1)+V*tt;l.push(bt,Xt,xt),l.push(Xt,Y,xt),j+=6}o.addGroup(u,j,O),u+=j,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new fe;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fs=class extends on{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ra=class extends fs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var gh=new L,_h=new L,Al=new hc,Ml=new hc,bl=new hc,Ca=class extends on{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_h.subVectors(s[0],s[1]).add(s[0]),c=_h);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Al.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,y,g),Ml.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,y,g),bl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ml.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),bl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Al.calc(l),Ml.calc(l),bl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function X1(i,t){let e=1-i;return e*e*t}function q1(i,t){return 2*(1-i)*i*t}function Y1(i,t){return i*i*t}function Ns(i,t,e,n){return X1(i,t)+q1(i,e)+Y1(i,n)}function Z1(i,t){let e=1-i;return e*e*e*t}function J1(i,t){let e=1-i;return 3*e*e*i*t}function $1(i,t){return 3*(1-i)*i*i*t}function K1(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return Z1(i,t)+J1(i,e)+$1(i,n)+K1(i,s)}var Qs=class extends on{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ls(t,s.x,r.x,a.x,o.x),Ls(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends on{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ls(t,s.x,r.x,a.x,o.x),Ls(t,s.y,r.y,a.y,o.y),Ls(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},js=class extends on{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends on{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tr=class extends on{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends on{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y),Ns(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(xh(o,l.x,c.x,h.x,f.x),xh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Ra,CatmullRomCurve3:Ca,CubicBezierCurve:Qs,CubicBezierCurve3:Ua,EllipseCurve:fs,LineCurve:js,LineCurve3:Ia,QuadraticBezierCurve:tr,QuadraticBezierCurve3:Pa,SplineCurve:er}),Da=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ul[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},nr=class extends Da{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new js(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new tr(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qs(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new fs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ps=class extends nr{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new nr().fromJSON(s))}return this}};function Q1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=du(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=id(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ir(r,a,e,o,l,c,0),a}function du(i,t,e,n,s){let r;if(s===pd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Sh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Sh(a/n|0,i[a],i[a+1],r);return r&&ms(r,r.next)&&(rr(r),r=r.next),r}function Pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ms(e,e.next)||be(e.prev,e,e.next)===0)){if(rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ir(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ld(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?td(i,n,s,r):j1(i)){t.push(l.i,i.i,c.i),rr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ed(Pi(i),t),ir(i,t,e,n,s,r,2)):a===2&&nd(i,t,e,n,s,r):ir(Pi(i),t,e,n,s,r,1);break}}}function j1(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Ds(s,o,r,l,a,c,p.x,p.y)&&be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function td(i,t,e,n){let s=i.prev,r=i,a=i.next;if(be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,f,d),y=Math.max(o,l,c),g=Math.max(h,f,d),m=Il(u,p,t,e,n),A=Il(y,g,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=m&&M&&M.z<=A;){if(E.x>=u&&E.x<=y&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Ds(o,h,l,f,c,d,E.x,E.y)&&be(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=u&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ds(o,h,l,f,c,d,M.x,M.y)&&be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=u&&E.x<=y&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Ds(o,h,l,f,c,d,E.x,E.y)&&be(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=A;){if(M.x>=u&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ds(o,h,l,f,c,d,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ed(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ms(n,s)&&pu(n,e,e.next,s)&&sr(n,s)&&sr(s,n)&&(t.push(n.i,e.i,s.i),rr(e),rr(e.next),e=i=s),e=e.next}while(e!==i);return Pi(e)}function nd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ud(a,o)){let l=mu(a,o);a=Pi(a,a.next),l=Pi(l,l.next),ir(a,t,e,n,s,r,0),ir(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function id(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hd(c))}s.sort(sd);for(let r=0;r<s.length;r++)e=rd(s[r],e);return e}function sd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rd(i,t){let e=ad(i,t);if(!e)return t;let n=mu(e,i);return Pi(n,n.next),Pi(e,e.next)}function ad(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ms(i,e))return e;do{if(ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);sr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&od(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function od(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function ld(i,t,e,n){let s=i;do s.z===0&&(s.z=Il(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cd(s)}function cd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Il(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ds(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&fu(i,t,e,n,s,r,a,o)}function ud(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dd(i,t)&&(sr(i,t)&&sr(t,i)&&fd(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||ms(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ms(i,t){return i.x===t.x&&i.y===t.y}function pu(i,t,e,n){let s=aa(be(i,t,e)),r=aa(be(i,t,n)),a=aa(be(e,n,i)),o=aa(be(e,n,t));return!!(s!==r&&a!==o||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||a===0&&ra(e,i,n)||o===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function dd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sr(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function fd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mu(i,t){let e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sh(i,t,e,n){let s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dl=class{static triangulate(t,e,n=2){return Q1(t,e,n)}},Ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vh(t),yh(n,t);let a=t.length;e.forEach(vh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yh(n,e[l]);let o=Dl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ar=class i extends $n{constructor(t=new ps([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:md,E,M=!1,R,T,_,b;if(m){E=m.getSpacedPoints(h),M=!0,d=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,Q),T=new L,_=new L,b=new L}d||(g=0,u=0,p=0,y=0);let O=o.extractPoints(c),U=O.shape,N=O.holes;!Ii.isClockWise(U)&&(U=U.reverse());for(let Q=0,ct=N.length;Q<ct;Q++){let at=N[Q];Ii.isClockWise(at)&&(N[Q]=at.reverse())}function D(Q){let at=10000000000000001e-36,Tt=Q[0];for(let mt=1;mt<=Q.length;mt++){let qt=mt%Q.length,Dt=Q[qt],Qt=Dt.x-Tt.x,ie=Dt.y-Tt.y,he=Qt*Qt+ie*ie,P=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Re=at*P*P;if(he<=Re){Q.splice(qt,1),mt--;continue}Tt=Dt}}D(U),N.forEach(D);let k=N.length,V=U;for(let Q=0;Q<k;Q++){let ct=N[Q];U=U.concat(ct)}function $(Q,ct,at){return ct||Gt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ct,at)}let z=U.length;function j(Q,ct,at){let Tt,mt,qt,Dt=Q.x-ct.x,Qt=Q.y-ct.y,ie=at.x-Q.x,he=at.y-Q.y,P=Dt*Dt+Qt*Qt,Re=Dt*he-Qt*ie;if(Math.abs(Re)>Number.EPSILON){let jt=Math.sqrt(P),me=Math.sqrt(ie*ie+he*he),ot=ct.x-Qt/jt,we=ct.y+Dt/jt,Bt=at.x-he/me,Ht=at.y+ie/me,w=((Bt-ot)*he-(Ht-we)*ie)/(Dt*he-Qt*ie);Tt=ot+Dt*w-Q.x,mt=we+Qt*w-Q.y;let x=Tt*Tt+mt*mt;if(x<=2)return new gt(Tt,mt);qt=Math.sqrt(x/2)}else{let jt=!1;Dt>Number.EPSILON?ie>Number.EPSILON&&(jt=!0):Dt<-Number.EPSILON?ie<-Number.EPSILON&&(jt=!0):Math.sign(Qt)===Math.sign(he)&&(jt=!0),jt?(Tt=-Qt,mt=Dt,qt=Math.sqrt(P)):(Tt=Dt,mt=Qt,qt=Math.sqrt(P/2))}return new gt(Tt/qt,mt/qt)}let X=[];for(let Q=0,ct=V.length,at=ct-1,Tt=Q+1;Q<ct;Q++,at++,Tt++)at===ct&&(at=0),Tt===ct&&(Tt=0),X[Q]=j(V[Q],V[at],V[Tt]);let tt=[],ut,bt=X.concat();for(let Q=0,ct=k;Q<ct;Q++){let at=N[Q];ut=[];for(let Tt=0,mt=at.length,qt=mt-1,Dt=Tt+1;Tt<mt;Tt++,qt++,Dt++)qt===mt&&(qt=0),Dt===mt&&(Dt=0),ut[Tt]=j(at[Tt],at[qt],at[Dt]);tt.push(ut),bt=bt.concat(ut)}let Xt;if(g===0)Xt=Ii.triangulateShape(V,N);else{let Q=[],ct=[];for(let at=0;at<g;at++){let Tt=at/g,mt=u*Math.cos(Tt*Math.PI/2),qt=p*Math.sin(Tt*Math.PI/2)+y;for(let Dt=0,Qt=V.length;Dt<Qt;Dt++){let ie=$(V[Dt],X[Dt],qt);Ot(ie.x,ie.y,-mt),Tt===0&&Q.push(ie)}for(let Dt=0,Qt=k;Dt<Qt;Dt++){let ie=N[Dt];ut=tt[Dt];let he=[];for(let P=0,Re=ie.length;P<Re;P++){let jt=$(ie[P],ut[P],qt);Ot(jt.x,jt.y,-mt),Tt===0&&he.push(jt)}Tt===0&&ct.push(he)}}Xt=Ii.triangulateShape(Q,ct)}let Y=Xt.length,xt=p+y;for(let Q=0;Q<z;Q++){let ct=d?$(U[Q],bt[Q],xt):U[Q];M?(_.copy(R.normals[0]).multiplyScalar(ct.x),T.copy(R.binormals[0]).multiplyScalar(ct.y),b.copy(E[0]).add(_).add(T),Ot(b.x,b.y,b.z)):Ot(ct.x,ct.y,0)}for(let Q=1;Q<=h;Q++)for(let ct=0;ct<z;ct++){let at=d?$(U[ct],bt[ct],xt):U[ct];M?(_.copy(R.normals[Q]).multiplyScalar(at.x),T.copy(R.binormals[Q]).multiplyScalar(at.y),b.copy(E[Q]).add(_).add(T),Ot(b.x,b.y,b.z)):Ot(at.x,at.y,f/h*Q)}for(let Q=g-1;Q>=0;Q--){let ct=Q/g,at=u*Math.cos(ct*Math.PI/2),Tt=p*Math.sin(ct*Math.PI/2)+y;for(let mt=0,qt=V.length;mt<qt;mt++){let Dt=$(V[mt],X[mt],Tt);Ot(Dt.x,Dt.y,f+at)}for(let mt=0,qt=N.length;mt<qt;mt++){let Dt=N[mt];ut=tt[mt];for(let Qt=0,ie=Dt.length;Qt<ie;Qt++){let he=$(Dt[Qt],ut[Qt],Tt);M?Ot(he.x,he.y+E[h-1].y,E[h-1].x+at):Ot(he.x,he.y,f+at)}}}wt(),Lt();function wt(){let Q=s.length/3;if(d){let ct=0,at=z*ct;for(let Tt=0;Tt<Y;Tt++){let mt=Xt[Tt];Se(mt[2]+at,mt[1]+at,mt[0]+at)}ct=h+g*2,at=z*ct;for(let Tt=0;Tt<Y;Tt++){let mt=Xt[Tt];Se(mt[0]+at,mt[1]+at,mt[2]+at)}}else{for(let ct=0;ct<Y;ct++){let at=Xt[ct];Se(at[2],at[1],at[0])}for(let ct=0;ct<Y;ct++){let at=Xt[ct];Se(at[0]+z*h,at[1]+z*h,at[2]+z*h)}}n.addGroup(Q,s.length/3-Q,0)}function Lt(){let Q=s.length/3,ct=0;St(V,ct),ct+=V.length;for(let at=0,Tt=N.length;at<Tt;at++){let mt=N[at];St(mt,ct),ct+=mt.length}n.addGroup(Q,s.length/3-Q,1)}function St(Q,ct){let at=Q.length;for(;--at>=0;){let Tt=at,mt=at-1;mt<0&&(mt=Q.length-1);for(let qt=0,Dt=h+g*2;qt<Dt;qt++){let Qt=z*qt,ie=z*(qt+1),he=ct+Tt+Qt,P=ct+mt+Qt,Re=ct+mt+ie,jt=ct+Tt+ie;Ft(he,P,Re,jt)}}}function Ot(Q,ct,at){l.push(Q),l.push(ct),l.push(at)}function Se(Q,ct,at){Kt(Q),Kt(ct),Kt(at);let Tt=s.length/3,mt=A.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);ae(mt[0]),ae(mt[1]),ae(mt[2])}function Ft(Q,ct,at,Tt){Kt(Q),Kt(ct),Kt(Tt),Kt(ct),Kt(at),Kt(Tt);let mt=s.length/3,qt=A.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);ae(qt[0]),ae(qt[1]),ae(qt[3]),ae(qt[1]),ae(qt[2]),ae(qt[3])}function Kt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ae(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ul[s.type]().fromJSON(s)),new i(n,t.options)}},md={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-f),new gt(d,1-p),new gt(y,1-m)]:[new gt(o,1-l),new gt(h,1-f),new gt(u,1-p),new gt(g,1-m)]}};function gd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ui=class i extends $n{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let A=m*d-a;for(let E=0;E<c;E++){let M=E*f-r;p.push(M,-A,0),y.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<o;A++){let E=A+c*m,M=A+c*(m+1),R=A+1+c*(m+1),T=A+1+c*m;u.push(E,M,T),u.push(M,R,T)}this.setIndex(u),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Fi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ah(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ah(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Fi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ah(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _d(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var gu={clone:Fi,merge:He},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fi(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},or=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var lr=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=$a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,o=2*e-n;break;case Cl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rl:a=t,l=2*n-e;break;case Cl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,A=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,E=(-1-u)*g+(1.5+u)*y+.5*p,M=u*g-u*y;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+A*a[c+R]+E*a[l+R]+M*a[f+R];return r}},Ba=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Ga=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=u*d+p*2,A=f[m],E=f[m+1],M=t*d+p*2,R=h[M],T=h[M+1],_=yd(n,e,A,R,s);r[p]=_u(_,y,E,T,g)}return r}};function _u(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function vd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function yd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=_u(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=vd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ns(e,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ns(t.times,Array),values:ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oa(t.settings)&&(n.settings={inTangents:ns(t.settings.inTangents,Array),outTangents:ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Os:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oa(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oa(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&y1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[d+p]||y!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=ya;var fi=class extends ln{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Os;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="color";var Va=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="number";var Ha=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},cr=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends ln{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Os;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ur=class extends hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tl=new fe,Th=new L,wh=new L,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},la=new L,ca=new dn,In=new L,dr=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(la,ca,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},li=new L,Eh=new gt,Rh=new gt,qe=class extends dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Rh),e.subVectors(Rh,Eh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fr=class extends dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nl=class extends Ya{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Nl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var is=-90,ss=1,gs=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new qe(is,ss,t,e);r.layers=this.layers,this.add(r);let a=new qe(is,ss,t,e);a.layers=this.layers,this.add(a);let o=new qe(is,ss,t,e);o.layers=this.layers,this.add(o);let l=new qe(is,ss,t,e);l.layers=this.layers,this.add(l);let c=new qe(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Za=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dc="\\[\\]\\.:\\/",Ad=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",Md="[^"+dc.replace("\\.","")+"]",bd=/((?:WC+[\/:])*)/.source.replace("WC",fc),Td=/(WCOD+)?/.source.replace("WCOD",Md),wd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Ed=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Rd=new RegExp("^"+bd+Td+wd+Ed+"$"),Cd=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],Ll=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(t){let e=Rd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(e.objectIndex)||ha.includes(s)||ha.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Ll;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q3=new Float32Array(1);var Ol=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function pc(i,t,e,n){let s=Ud(n);switch(e){case nc:return i*t;case eo:return i*t/s.components*s.byteLength;case no:return i*t/s.components*s.byteLength;case _i:return i*t*2/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case ic:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case so:return i*t*4/s.components*s.byteLength;case xr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(t,8)/4;case ro:case oo:return Math.max(i,8)*Math.max(t,8)/2;case co:case ho:case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case Ar:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Io:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Do:case No:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mr:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ud(i){switch(i){case tn:case Ql:return{byteLength:1,components:1};case Ss:case jl:case Mn:return{byteLength:2,components:1};case ja:case to:return{byteLength:2,components:4};case An:case Qa:case cn:return{byteLength:4,components:1};case tc:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pd(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let y=d[u],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Tf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,If=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ep=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$p=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,t0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,e0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,s0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,u0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,d0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:Dd,alphahash_pars_fragment:Nd,alphamap_fragment:Ld,alphamap_pars_fragment:Od,alphatest_fragment:Fd,alphatest_pars_fragment:Bd,aomap_fragment:Gd,aomap_pars_fragment:zd,batching_pars_vertex:kd,batching_vertex:Vd,begin_vertex:Hd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Kd,color_fragment:Qd,color_pars_fragment:jd,color_pars_vertex:tf,color_vertex:ef,common:nf,defaultnormal_vertex:sf,displacementmap_pars_vertex:rf,displacementmap_vertex:af,emissivemap_fragment:of,emissivemap_pars_fragment:lf,colorspace_fragment:cf,colorspace_pars_fragment:hf,envmap_fragment:uf,envmap_common_pars_fragment:df,envmap_pars_fragment:ff,envmap_pars_vertex:pf,envmap_physical_pars_fragment:Tf,envmap_vertex:mf,fog_vertex:gf,fog_pars_vertex:_f,fog_fragment:xf,fog_pars_fragment:Sf,gradientmap_pars_fragment:vf,lightmap_pars_fragment:yf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Mf,lights_pars_begin:bf,lights_toon_fragment:wf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Rf,lights_phong_pars_fragment:Cf,lights_physical_fragment:Uf,lights_physical_pars_fragment:If,lights_fragment_begin:Pf,lights_fragment_maps:Df,lights_fragment_end:Nf,lightprobes_pars_fragment:Lf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Ff,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:Gf,map_fragment:zf,map_pars_fragment:kf,map_particle_fragment:Vf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:Zf,morphtarget_pars_vertex:Jf,morphtarget_vertex:$f,normal_fragment_begin:Kf,normal_fragment_maps:Qf,normal_pars_fragment:jf,normal_pars_vertex:tp,normal_vertex:ep,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:op,packing:lp,premultiplied_alpha_fragment:cp,project_vertex:hp,dithering_fragment:up,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:_p,shadowmask_pars_fragment:xp,skinbase_vertex:Sp,skinning_pars_vertex:vp,skinning_vertex:yp,skinnormal_vertex:Ap,specularmap_fragment:Mp,specularmap_pars_fragment:bp,tonemapping_fragment:Tp,tonemapping_pars_fragment:wp,transmission_fragment:Ep,transmission_pars_fragment:Rp,uv_pars_fragment:Cp,uv_pars_vertex:Up,uv_vertex:Ip,worldpos_vertex:Pp,background_vert:Dp,background_frag:Np,backgroundCube_vert:Lp,backgroundCube_frag:Op,cube_vert:Fp,cube_frag:Bp,depth_vert:Gp,depth_frag:zp,distance_vert:kp,distance_frag:Vp,equirect_vert:Hp,equirect_frag:Wp,linedashed_vert:Xp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:Zp,meshlambert_vert:Jp,meshlambert_frag:$p,meshmatcap_vert:Kp,meshmatcap_frag:Qp,meshnormal_vert:jp,meshnormal_frag:t0,meshphong_vert:e0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:a0,points_vert:o0,points_frag:l0,shadow_vert:c0,shadow_frag:h0,sprite_vert:u0,sprite_frag:d0},Er=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ds(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Di});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=Ye),new gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Go=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Je(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ei||t.mapping===gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zo(i,t,e){return new Er(i,{minFilter:Li,generateMipmaps:t,type:Mn,colorSpace:Fs,depthBuffer:e})}function As(i,t,e){return new Bn({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:$e,blending:Di,depthTest:!1,depthWrite:!1})}function Su(i){return As(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vu(i){return As(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var f0=256,yu=256,p0=512,_c=class{constructor(t){this._cubeMapGenerator=new Go(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oo(6/r),16),f0),o=Math.min(2*a,yu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zo(a,!1,!1),n.texture.minFilter=Ye);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=m0());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ei||t.mapping===gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oo(s),yu),p0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function m0(){return As("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Vn={basic:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:He([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:He([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Yt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:He([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:He([At.points,At.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:He([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:He([At.common,At.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:He([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:He([At.sprite,At.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:He([At.common,At.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:He([At.lights,At.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Vn.physical={uniforms:He([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Fo={r:0,b:0,g:0},g0=new fe,ku=new Wt;ku.set(-1,0,0,0,1,0,0,0,1);function _0(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function y(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let _=T.mapping;(_===ei||_===gi||_===gr||_===_r)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=t.get(T)}return T}function g(R){let T=R.background,_=u.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},u.set(R,_));let b=R.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==b){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;p===null&&(p=new _c(i)),_.renderTarget=p.fromTexture(T,b,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(R){let T=!1,_=y(R);_===null?E(a,o):_&&_.isColor&&(E(_,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(R,T){let _=y(T);_&&_.isCubeTexture?(c===void 0&&(c=new Je(new ds(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Fi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,O,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ku),c.material.toneMapped=re.getTransfer(_.colorSpace)!==de,(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Je(new ui(2,2),new Bn({name:"BackgroundMaterial",uniforms:Fi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=re.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,T){R.getRGB(Fo,uc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:m,addToRenderList:A,dispose:M}}function x0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,W,D,k,V){let $=!1,z=f(N,k,D,W);r!==z&&(r=z,c(r.object)),$=u(N,k,D,V),$&&p(N,k,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(N,W,D,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,W,D,k){let V=k.wireframe===!0,$=n[W.id];$===void 0&&($={},n[W.id]=$);let z=N.isInstancedMesh===!0?N.id:0,j=$[z];j===void 0&&(j={},$[z]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let tt=X[V];return tt===void 0&&(tt=d(l()),X[V]=tt),tt}function d(N){let W=[],D=[],k=[];for(let V=0;V<e;V++)W[V]=0,D[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:D,attributeDivisors:k,object:N,attributes:{},index:null}}function u(N,W,D,k){let V=r.attributes,$=W.attributes,z=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let ut=V[X],bt=$[X];if(bt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(bt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(bt=N.instanceColor)),ut===void 0||ut.attribute!==bt||bt&&ut.data!==bt.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function p(N,W,D,k){let V={},$=W.attributes,z=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let ut=$[X];ut===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor));let bt={};bt.attribute=ut,ut&&ut.data&&(bt.data=ut.data),V[X]=bt,z++}r.attributes=V,r.attributesNum=z,r.index=k}function y(){let N=r.newAttributes;for(let W=0,D=N.length;W<D;W++)N[W]=0}function g(N){m(N,0)}function m(N,W){let D=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;D[N]=1,k[N]===0&&(i.enableVertexAttribArray(N),k[N]=1),V[N]!==W&&(i.vertexAttribDivisor(N,W),V[N]=W)}function A(){let N=r.newAttributes,W=r.enabledAttributes;for(let D=0,k=W.length;D<k;D++)W[D]!==N[D]&&(i.disableVertexAttribArray(D),W[D]=0)}function E(N,W,D,k,V,$,z){z===!0?i.vertexAttribIPointer(N,W,D,V,$):i.vertexAttribPointer(N,W,D,k,V,$)}function M(N,W,D,k){y();let V=k.attributes,$=D.getAttributes(),z=W.defaultAttributeValues;for(let j in $){let X=$[j];if(X.location>=0){let tt=V[j];if(tt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let ut=tt.normalized,bt=tt.itemSize,Xt=t.get(tt);if(Xt===void 0)continue;let Y=Xt.buffer,xt=Xt.type,wt=Xt.bytesPerElement,Lt=xt===i.INT||xt===i.UNSIGNED_INT||tt.gpuType===Qa;if(tt.isInterleavedBufferAttribute){let St=tt.data,Ot=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Se=tt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)m(X.location+Ft,St.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)g(X.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ft=0;Ft<X.locationSize;Ft++)E(X.location+Ft,bt/X.locationSize,xt,ut,Ot*wt,(Se+bt/X.locationSize*Ft)*wt,Lt)}else{if(tt.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)m(X.location+St,tt.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let St=0;St<X.locationSize;St++)g(X.location+St);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let St=0;St<X.locationSize;St++)E(X.location+St,bt/X.locationSize,xt,ut,bt*wt,bt/X.locationSize*St*wt,Lt)}}else if(z!==void 0){let ut=z[j];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(X.location,ut);break;case 3:i.vertexAttrib3fv(X.location,ut);break;case 4:i.vertexAttrib4fv(X.location,ut);break;default:i.vertexAttrib1fv(X.location,ut)}}}}A()}function R(){O();for(let N in n){let W=n[N];for(let D in W){let k=W[D];for(let V in k){let $=k[V];for(let z in $)h($[z].object),delete $[z];delete k[V]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let W=n[N.id];for(let D in W){let k=W[D];for(let V in k){let $=k[V];for(let z in $)h($[z].object),delete $[z];delete k[V]}}delete n[N.id]}function _(N){for(let W in n){let D=n[W];for(let k in D){let V=D[k];if(V[N.id]===void 0)continue;let $=V[N.id];for(let z in $)h($[z].object),delete $[z];delete V[N.id]}}}function b(N){for(let W in n){let D=n[W],k=N.isInstancedMesh===!0?N.id:0,V=D[k];if(V!==void 0){for(let $ in V){let z=V[$];for(let j in z)h(z[j].object),delete z[j];delete V[$]}delete D[k],Object.keys(D).length===0&&delete n[W]}}}function O(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:A}}function S0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==tn&&_!==cn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:T}}function y0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let A=r?0:n,E=A*4,M=m.clippingState||null;l.value=M,M=h(p,d,E,u);for(let R=0;R!==E;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=u+y*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,M=u;E!==y;++E,M+=4)a.copy(f[E]).applyMatrix4(A,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Au=256,A0=3,M0=20,Vu=256,Hu=16,b0=3,T0=new L,w0=new Yt,ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=T0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(w0));let g=new gs(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Au,Oo(t))}_fromTexture(t,e){t.mapping===ei||t.mapping===gi?this._setSize(t.image.length===0?Au:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zo(t,!1,!1),n=Math.log2(t)-A0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=R0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-b0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function E0(){return As("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function R0(){return As("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C0(){return As("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function U0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===gr||u===_r)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Er(p.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===gr||u===_r,y=u===ei||u===gi;if(p||y){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ko(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let A=d.image;return p&&A&&A.height>0||y&&A&&l(A)?(n===null&&(n=new ko(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,u){return u===gr?d.mapping=ei:u===_r&&(d.mapping=gi),d}function l(d){let u=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function I0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function P0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function f(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let A=y!==null?y.count:g.count-1,E=g.count>=65535?Xs:Ws,M=new E(Math.ceil(A/3)*6,1),R=M.array;if(y!==null){let _=y.array;m=y.version;for(let b=0,O=0;b<A;b+=3){let U=_[b+0],N=_[b+1],W=_[b+2];R[O++]=U,R[O++]=N,R[O++]=N,R[O++]=W,R[O++]=W,R[O++]=U}}else{m=g.version;for(let _=0,b=0;_<A;_+=3){let O=_+0,U=_+1,N=_+2;R[b++]=O,R[b++]=U,R[b++]=U,R[b++]=N,R[b++]=N,R[b++]=O}}M.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function D0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let y=0;for(let g=0;g<u;g++)y+=d[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L0(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let O=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;u===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let M=o.attributes.position.count*E,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*R*4*f),_=new zs(T,M,R,f);_.type=cn,_.needsUpdate=!0;let b=E*4;for(let U=0;U<f;U++){let N=g[U],W=m[U],D=A[U],k=M*R*4*U;for(let V=0;V<N.count;V++){let $=V*b;u===!0&&(s.fromBufferAttribute(N,V),T[k+$+0]=s.x,T[k+$+1]=s.y,T[k+$+2]=s.z,T[k+$+3]=0),p===!0&&(s.fromBufferAttribute(W,V),T[k+$+4]=s.x,T[k+$+5]=s.y,T[k+$+6]=s.z,T[k+$+7]=0),y===!0&&(s.fromBufferAttribute(D,V),T[k+$+8]=s.x,T[k+$+9]=s.y,T[k+$+10]=s.z,T[k+$+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new gt(M,R)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function O0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var F0={[Hl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[Xl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function B0(i,t,e,n,s,r){let a=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $n;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let f=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Je(h,f),u=new fr(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,A=null,E=[],M=!1,R=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let b=0;b<E.length;b++){let O=E[b];O.setSize&&O.setSize(T,_)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let _=a.width,b=a.height;E.length>0&&o===null&&(o=new an(_,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new an(_,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&E.some(U=>U.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new ti(_,b),r===!0&&(c.format=zn,c.type=Oi)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let U=0;U<E.length;U++){let N=E[U];N.setSize&&N.setSize(_,b),O&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,_){if(g||T.toneMapping===fn&&E.length===0)return!1;if(A=_,_!==null){let b=_.width,O=_.height;(a.width!==b||a.height!==O)&&this.setSize(b,O)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=fn,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,g=!0;let _=performance.now(),b=(_-R)/1e3;R=_;let O=a,U=o;for(let N=0;N<E.length;N++){let W=E[N];W.enabled!==!1&&(W.render(T,U,O,b),W.needsSwap!==!1&&(O=U,U=U===o?l:o))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,f.defines={},re.getTransfer(p)===de&&(f.defines.SRGB_TRANSFER="");let N=F0[y];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(A),T.render(d,u),A=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Wu=new Ze,Xu=new ti(1,1),qu=new $s(1),Yu=new zs,Zu=new Ta,Ju=new Zs,Mu=[],bu=[],Tu=new Float32Array(16),wu=new Float32Array(9),Eu=new Float32Array(4);function Ms(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ho(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),Ne(e,n)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;wu.set(n),i.uniformMatrix3fv(this.addr,!1,wu),Ne(e,n)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Ne(e,n)}}function q0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Wo(i){return i.version===0&&(i.compareFunction=ac,i.needsUpdate=!0),i}function t2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wo(Xu):r=Wu,e.setTexture2D(t||r,s)}function e2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function n2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wo(qu):r=Ju,e.setTextureCube(t||r,s)}function i2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function s2(i){switch(i){case 5126:return G0;case 35664:return z0;case 35665:return k0;case 35666:return V0;case 35674:return H0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return $0;case 36294:return K0;case 36295:return Q0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}function r2(i,t){i.uniform1fv(this.addr,t)}function a2(i,t){let e=Ms(t,this.size,2);i.uniform2fv(this.addr,e)}function o2(i,t){let e=Ms(t,this.size,3);i.uniform3fv(this.addr,e)}function l2(i,t){let e=Ms(t,this.size,4);i.uniform4fv(this.addr,e)}function c2(i,t){let e=Ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h2(i,t){let e=Ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u2(i,t){let e=Ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d2(i,t){i.uniform1iv(this.addr,t)}function f2(i,t){i.uniform2iv(this.addr,t)}function p2(i,t){i.uniform3iv(this.addr,t)}function m2(i,t){i.uniform4iv(this.addr,t)}function g2(i,t){i.uniform1uiv(this.addr,t)}function _2(i,t){i.uniform2uiv(this.addr,t)}function x2(i,t){i.uniform3uiv(this.addr,t)}function S2(i,t){i.uniform4uiv(this.addr,t)}function v2(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wo(Xu):a=Wu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function y2(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function A2(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wo(qu):a=Ju;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function M2(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function b2(i){switch(i){case 5126:return r2;case 35664:return a2;case 35665:return o2;case 35666:return l2;case 35674:return c2;case 35675:return h2;case 35676:return u2;case 5124:case 35670:return d2;case 35667:case 35671:return f2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return _2;case 36295:return x2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return M2}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s2(e.type)}},Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b2(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function T2(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ru(e,c===void 0?new xc(o,i,t):new Sc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new vc(o),Ru(e,f)),e=f}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);T2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w2=37297,E2=0;function R2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Uu=new Wt;function C2(i){re._getMatrix(Uu,re.workingColorSpace,i);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Bs:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+R2(i.getShaderSource(t),o)}else return r}function U2(i,t){let e=C2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I2={[Hl]:"Linear",[Wl]:"Reinhard",[Xl]:"Cineon",[ql]:"ACESFilmic",[Zl]:"AgX",[Jl]:"Neutral",[Yl]:"Custom"};function P2(i,t){let e=I2[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new L;function D2(){re.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function L2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function O2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wr(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F2=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(F2,B2)}function B2(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yc(e)}var G2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(G2,z2)}function z2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var k2={[mr]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function V2(i){return k2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H2={[gi]:"ENVMAP_MODE_REFRACTION"};function W2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X2={[$a]:"ENVMAP_BLENDING_MULTIPLY",[Jh]:"ENVMAP_BLENDING_MIX",[$h]:"ENVMAP_BLENDING_ADD"};function q2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X2[i.combine]||"ENVMAP_BLENDING_NONE"}function Y2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=V2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W2(e),f=q2(e),d=N2(e),u=L2(r),p=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(wr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(wr).join(`
`),g.length>0&&(g+=`
`)):(y=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),g=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fn?"#define TONE_MAPPING":"",e.toneMapping!==fn?$t.tonemapping_pars_fragment:"",e.toneMapping!==fn?P2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,U2("linearToOutputTexel",e.outputColorSpace),D2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),a=yc(a),a=Pu(a,e),a=Du(a,e),o=yc(o),o=Pu(o,e),o=Du(o,e),a=Nu(a),o=Nu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=m+y+a,E=m+g+o,M=Cu(s,s.VERTEX_SHADER,A),R=Cu(s,s.FRAGMENT_SHADER,E);s.attachShader(p,M),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(U){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(R)||"",k=N.trim(),V=W.trim(),$=D.trim(),z=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,R);else{let X=Iu(s,M,"vertex"),tt=Iu(s,R,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+X+`
`+tt)}else k!==""?kt("WebGLProgram: Program Info Log:",k):(V===""||$==="")&&(j=!1);j&&(U.diagnostics={runnable:z,programLog:k,vertexShader:{log:V,prefix:y},fragmentShader:{log:$,prefix:g}})}s.deleteShader(M),s.deleteShader(R),_=new ys(s,p),b=O2(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,w2)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var Z2=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mc(t),e.set(t,n)),n}},Mc=class{constructor(t){this.id=Z2++,this.code=t,this.usedTimes=0}};function J2(i){return i===_i||i===Ar||i===Mr}function $2(i,t,e,n,s,r){let a=new ks,o=new Ac,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,O,U,N,W){let D=U.fog,k=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||V,$),j=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&kt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let tt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ut=tt!==void 0?tt.length:0,bt=0;k.morphAttributes.position!==void 0&&(bt=1),k.morphAttributes.normal!==void 0&&(bt=2),k.morphAttributes.color!==void 0&&(bt=3);let Xt,Y,xt,wt;if(j){let yt=Vn[j];Xt=yt.vertexShader,Y=yt.fragmentShader}else{Xt=_.vertexShader,Y=_.fragmentShader;let yt=o.getVertexShaderStage(_),Jt=o.getFragmentShaderStage(_);o.update(_,yt,Jt),xt=yt.id,wt=Jt.id}let Lt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,Se=N.isBatchedMesh===!0,Ft=!!_.map,Kt=!!_.matcap,ae=!!z,Q=ae&&z.isPMREMTexture===!0,ct=!!_.aoMap,at=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,mt=!!_.normalMap,qt=!!_.displacementMap,Dt=!!_.emissiveMap,Qt=!!_.metalnessMap,ie=!!_.roughnessMap,he=_.anisotropy>0,P=_.clearcoat>0,Re=_.diffuseRoughness>0,jt=_.dispersion>0,me=_.retroreflectivity>0,ot=_.iridescence>0,we=_.sheen>0,Bt=_.transmission>0,Ht=he&&!!_.anisotropyMap,w=P&&!!_.clearcoatMap,x=P&&!!_.clearcoatNormalMap,F=P&&!!_.clearcoatRoughnessMap,et=Re&&!!_.diffuseRoughnessMap,K=ot&&!!_.iridescenceMap,lt=ot&&!!_.iridescenceThicknessMap,dt=we&&!!_.sheenColorMap,Z=we&&!!_.sheenRoughnessMap,J=!!_.specularMap,ht=!!_.specularColorMap,Et=!!_.specularIntensityMap,C=Bt&&!!_.transmissionMap,q=Bt&&!!_.thicknessMap,nt=!!_.gradientMap,rt=!!_.alphaMap,_t=_.alphaTest>0,vt=!!_.alphaHash,zt=!!_.extensions,it=fn;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Zt=Q?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Pt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Xt,fragmentShader:Y,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Se,batchingColor:Se&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:Kt,envMap:ae,envMapMode:ae&&z.mapping,envMapPMREM:Q,envMapMaxLod:Q?Zt.length-1:null,envMapSize:Q?Zt[0].width:null,aoMap:ct,lightMap:at,bumpMap:Tt,normalMap:mt,displacementMap:qt,emissiveMap:Dt,normalMapObjectSpace:mt&&_.normalMapType===jh,normalMapTangentSpace:mt&&_.normalMapType===br,packedNormalMap:mt&&_.normalMapType===br&&J2(_.normalMap.format),metalnessMap:Qt,roughnessMap:ie,anisotropy:he,anisotropyMap:Ht,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:Re,diffuseRoughnessMap:et,dispersion:jt,retroreflection:me,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:we,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ht,specularIntensityMap:Et,transmission:Bt,transmissionMap:C,thicknessMap:q,gradientMap:nt,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:_t,alphaHash:vt,combine:_.combine,mapUv:Ft&&u(_.map.channel),aoMapUv:ct&&u(_.aoMap.channel),lightMapUv:at&&u(_.lightMap.channel),bumpMapUv:Tt&&u(_.bumpMap.channel),normalMapUv:mt&&u(_.normalMap.channel),displacementMapUv:qt&&u(_.displacementMap.channel),emissiveMapUv:Dt&&u(_.emissiveMap.channel),metalnessMapUv:Qt&&u(_.metalnessMap.channel),roughnessMapUv:ie&&u(_.roughnessMap.channel),anisotropyMapUv:Ht&&u(_.anisotropyMap.channel),clearcoatMapUv:w&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(_.sheenRoughnessMap.channel),specularMapUv:J&&u(_.specularMap.channel),specularColorMapUv:ht&&u(_.specularColorMap.channel),specularIntensityMapUv:Et&&u(_.specularIntensityMap.channel),transmissionMapUv:C&&u(_.transmissionMap.channel),thicknessMapUv:q&&u(_.thicknessMap.channel),alphaMapUv:rt&&u(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(mt||he),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Ft||rt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&re.getTransfer(_.map.colorSpace)===de,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&re.getTransfer(_.emissiveMap.colorSpace)===de,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gn,flipSided:_.side===$e,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&_.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)b.push(O),b.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function A(_){let b=d[_.type],O;if(b){let U=Vn[b];O=gu.clone(U.uniforms)}else O=_.uniforms;return O}function E(_,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new Y2(i,b,_,s),c.push(O),h.set(b,O)),O}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:A,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:T}}function K2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Q2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,y,g,m){let A=i[t];return A===void 0?(A={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},i[t]=A):(A.id=d.id,A.object=d,A.geometry=u,A.material=p,A.materialVariant=a(d),A.groupOrder=y,A.renderOrder=d.renderOrder,A.z=g,A.group=m),t++,A}function l(d,u,p,y,g,m,A){A.reversedDepth===!0&&(g=-g);let E=o(d,u,p,y,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(d,u,p,y,g,m){let A=o(d,u,p,y,g,m);p.transmission>0?n.unshift(A):p.transparent===!0?s.unshift(A):e.unshift(A)}function h(d,u){e.length>1&&e.sort(d||Q2),n.length>1&&n.sort(u||Ou),s.length>1&&s.sort(u||Ou)}function f(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function j2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function e3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n3=0;function i3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s3(i){let t=new t3,e=e3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new fe,a=new fe;function o(c){let h=0,f=0,d=0,u=0,p=0,y=0,g=0,m=0,A=0,E=0,M=0,R=0,T=0,_=0,b=0,O=0;c.sort(i3);for(let N=0,W=c.length;N<W;N++){let D=c[N],k=D.color,V=D.intensity,$=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_i?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*V,f+=k.g*V,d+=k.b*V;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=z;let ut=X.getViewportCount();for(let bt=0;bt<ut;bt++)n.sunShadowMatrix[y+bt]=X.getMatrix(bt),n.sunShadowCascade[y+bt]=X._cascadeData[bt];y+=ut,p++}n.sun[u]=j,u++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=D.shadow.matrix,R++}n.directional[g]=j,g++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(k).multiplyScalar(V),j.distance=$,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[A]=j;let X=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&O++),n.spotLightMatrix[A]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[A]=tt,n.spotShadowMap[A]=z,_++}A++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(k).multiplyScalar(V),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=j,E++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=D.shadow.matrix,T++}n.point[m]=j,m++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(V),j.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[M]=j,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.sunLength!==u||U.directionalLength!==g||U.pointLength!==m||U.spotLength!==A||U.rectAreaLength!==E||U.hemiLength!==M||U.numSunShadows!==p||U.numDirectionalShadows!==R||U.numPointShadows!==T||U.numSpotShadows!==_||U.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=g,n.spot.length=A,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,U.sunLength=u,U.directionalLength=g,U.pointLength=m,U.spotLength=A,U.rectAreaLength=E,U.hemiLength=M,U.numSunShadows=p,U.numDirectionalShadows=R,U.numPointShadows=T,U.numSpotShadows=_,U.numSpotMaps=b,n.version=n3++)}function l(c,h){let f=0,d=0,u=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let A=0,E=c.length;A<E;A++){let M=c[A];if(M.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let R=n.point[u];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Bu(i){let t=new s3(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r3(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bu(i),t.set(s,[o])):r>=a.length?(o=new Bu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l3=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],c3=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Gu=new fe,Tr=new L,gc=new L;function h3(i,t,e){let n=new hi,s=new gt,r=new gt,a=new xe,o=new La,l=new Oa,c={},h=e.maxTextureSize,f={[mi]:$e,[$e]:mi,[Gn]:Gn},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:a3,fragmentShader:o3}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new $n;p.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Je(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let m=this.type;this.render=function(T,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Ja&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let O=i.getRenderTarget(),U=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Di),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=T.length;k<V;k++){let $=T[k],z=$.shadow;if(z===void 0){kt("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===_s){if($.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new an(s.x,s.y,{format:_i,type:Mn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new ti(s.x,s.y,cn),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=Nn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te}else $.isPointLight?(z.map=new Er(s.x),z.map.depthTexture=new $s(s.x,An)):(z.map=new an(s.x,s.y),z.map.depthTexture=new ti(s.x,s.y,An)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=Nn,this.type===mr?(z.map.depthTexture.compareFunction=X?rc:sc,z.map.depthTexture.minFilter=Ye,z.map.depthTexture.magFilter=Ye):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,b);let ut=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let bt=0;bt<tt;bt++){let Xt=z.getCamera(bt);if($.isPointLight){let Y=z.camera,xt=z.matrix,wt=$.distance||Y.far;wt!==Y.far&&(Y.far=wt,Y.updateProjectionMatrix()),Tr.setFromMatrixPosition($.matrixWorld),Y.position.copy(Tr),gc.copy(Y.position),gc.add(l3[bt]),Y.up.copy(c3[bt]),Y.lookAt(gc),Y.updateMatrixWorld(),xt.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Gu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Gu,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(bt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),W.viewport(a)}n=z.getFrustum(bt),M(_,b,Xt,$,ut,this.type)}z.isPointLightShadow!==!0&&this.type===_s&&A(z,b),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(O,U,N)};function A(T,_){let b=t.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new an(s.x,s.y,{format:_i,type:Mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,y,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,b,u,y,null)}function E(T,_,b,O){let U=null,N=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)U=N;else if(U=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let W=U.uuid,D=_.uuid,k=c[W];k===void 0&&(k={},c[W]=k);let V=k[D];V===void 0&&(V=U.clone(),k[D]=V,_.addEventListener("dispose",R)),U=V}if(U.visible=_.visible,U.wireframe=_.wireframe,O===_s?U.side=_.shadowSide!==null?_.shadowSide:_.side:U.side=_.shadowSide!==null?_.shadowSide:f[_.side],U.alphaMap=_.alphaMap,U.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,U.map=_.map,U.clipShadows=_.clipShadows,U.clippingPlanes=_.clippingPlanes,U.clipIntersection=_.clipIntersection,U.displacementMap=_.displacementMap,U.displacementScale=_.displacementScale,U.displacementBias=_.displacementBias,U.wireframeLinewidth=_.wireframeLinewidth,U.linewidth=_.linewidth,b.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let W=i.properties.get(U);W.light=b}return U}function M(T,_,b,O,U,N){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===_s)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let k=t.update(T),V=T.material;if(Array.isArray(V)){let $=k.groups;for(let z=0,j=$.length;z<j;z++){let X=$[z],tt=V[X.materialIndex];if(tt&&tt.visible){let ut=E(T,tt,O,N);T.onBeforeShadow(i,T,_,b,k,ut,X),i.renderBufferDirect(b,null,k,ut,T,X),T.onAfterShadow(i,T,_,b,k,ut,X)}}}else if(V.visible){let $=E(T,V,O,N);T.onBeforeShadow(i,T,_,b,k,$,null),i.renderBufferDirect(b,null,k,$,T,null),T.onAfterShadow(i,T,_,b,k,$,null)}}let D=T.children;for(let k=0,V=D.length;k<V;k++)M(D[k],_,b,O,U,N)}function R(T){T.target.removeEventListener("dispose",R);for(let b in c){let O=c[b],U=T.target.uuid;U in O&&(O[U].dispose(),delete O[U])}}}function u3(i,t){function e(){let C=!1,q=new xe,nt=null,rt=new xe(0,0,0,0);return{setMask:function(_t){nt!==_t&&!C&&(i.colorMask(_t,_t,_t,_t),nt=_t)},setLocked:function(_t){C=_t},setClear:function(_t,vt,zt,it,Zt){Zt===!0&&(_t*=it,vt*=it,zt*=it),q.set(_t,vt,zt,it),rt.equals(q)===!1&&(i.clearColor(_t,vt,zt,it),rt.copy(q))},reset:function(){C=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,nt=null,rt=null,_t=null;return{setReversed:function(vt){if(q!==vt){let zt=t.get("EXT_clip_control");vt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),q=vt;let it=_t;_t=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(vt){vt?St(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!C&&(i.depthMask(vt),nt=vt)},setFunc:function(vt){if(q&&(vt=hu[vt]),rt!==vt){switch(vt){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=vt}},setLocked:function(vt){C=vt},setClear:function(vt){_t!==vt&&(_t=vt,q&&(vt=1-vt),i.clearDepth(vt))},reset:function(){C=!1,nt=null,rt=null,_t=null,q=!1}}}function s(){let C=!1,q=null,nt=null,rt=null,_t=null,vt=null,zt=null,it=null,Zt=null;return{setTest:function(Pt){C||(Pt?St(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Pt){q!==Pt&&!C&&(i.stencilMask(Pt),q=Pt)},setFunc:function(Pt,yt,Jt){(nt!==Pt||rt!==yt||_t!==Jt)&&(i.stencilFunc(Pt,yt,Jt),nt=Pt,rt=yt,_t=Jt)},setOp:function(Pt,yt,Jt){(vt!==Pt||zt!==yt||it!==Jt)&&(i.stencilOp(Pt,yt,Jt),vt=Pt,zt=yt,it=Jt)},setLocked:function(Pt){C=Pt},setClear:function(Pt){Zt!==Pt&&(i.clearStencil(Pt),Zt=Pt)},reset:function(){C=!1,q=null,nt=null,rt=null,_t=null,vt=null,zt=null,it=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],y=null,g=!1,m=null,A=null,E=null,M=null,R=null,T=null,_=null,b=new Yt(0,0,0),O=0,U=!1,N=null,W=null,D=null,k=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=j>=2);let tt=null,ut={},bt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),Y=new xe().fromArray(bt),xt=new xe().fromArray(Xt);function wt(C,q,nt,rt){let _t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(C,vt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<nt;zt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(q+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return vt}let Lt={};Lt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(as),mt(!1),qt(Fl),St(i.CULL_FACE),at(Di);function St(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ot(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Se(C,q){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[C]===q?!1:(i.bindFramebuffer(C,q),d[C]=q,!0)}function Ft(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function Kt(C,q){let nt=p,rt=!1;if(C){nt=u.get(q),nt===void 0&&(nt=[],u.set(q,nt));let _t=C.textures;if(nt.length!==_t.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,zt=_t.length;vt<zt;vt++)nt[vt]=i.COLOR_ATTACHMENT0+vt;nt.length=_t.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function ae(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let Q={[Ni]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};Q[Nh]=i.MIN,Q[Lh]=i.MAX;let ct={[Oh]:i.ZERO,[Fh]:i.ONE,[Bh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Vh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[Hh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function at(C,q,nt,rt,_t,vt,zt,it,Zt,Pt){if(C===Di){g===!0&&(Ot(i.BLEND),g=!1);return}if(g===!1&&(St(i.BLEND),g=!0),C!==Ih){if(C!==m||Pt!==U){if((A!==Ni||R!==Ni)&&(i.blendEquation(i.FUNC_ADD),A=Ni,R=Ni),Pt)switch(C){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",C);break}else switch(C){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",C);break}E=null,M=null,T=null,_=null,b.set(0,0,0),O=0,m=C,U=Pt}return}_t=_t||q,vt=vt||nt,zt=zt||rt,(q!==A||_t!==R)&&(i.blendEquationSeparate(Q[q],Q[_t]),A=q,R=_t),(nt!==E||rt!==M||vt!==T||zt!==_)&&(i.blendFuncSeparate(ct[nt],ct[rt],ct[vt],ct[zt]),E=nt,M=rt,T=vt,_=zt),(it.equals(b)===!1||Zt!==O)&&(i.blendColor(it.r,it.g,it.b,Zt),b.copy(it),O=Zt),m=C,U=!1}function Tt(C,q){C.side===Gn?Ot(i.CULL_FACE):St(i.CULL_FACE);let nt=C.side===$e;q&&(nt=!nt),mt(nt),C.blending===xs&&C.transparent===!1?at(Di):at(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let rt=C.stencilWrite;o.setTest(rt),rt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Qt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function qt(C){C!==Ch?(St(i.CULL_FACE),C!==W&&(C===Fl?i.cullFace(i.BACK):C===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),W=C}function Dt(C){C!==D&&(z&&i.lineWidth(C),D=C)}function Qt(C,q,nt){C?(St(i.POLYGON_OFFSET_FILL),(k!==q||V!==nt)&&(k=q,V=nt,a.getReversed()&&(q=-q,nt=-nt),i.polygonOffset(q,nt))):Ot(i.POLYGON_OFFSET_FILL)}function ie(C){C?St(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function he(C){C===void 0&&(C=i.TEXTURE0+$-1),tt!==C&&(i.activeTexture(C),tt=C)}function P(C,q,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+$-1:nt=tt);let rt=ut[nt];rt===void 0&&(rt={type:void 0,texture:void 0},ut[nt]=rt),(rt.type!==C||rt.texture!==q)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(C,q||Lt[C]),rt.type=C,rt.texture=q)}function Re(){let C=ut[tt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function ot(){try{i.texSubImage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function we(){try{i.texSubImage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function F(){try{i.texImage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function et(){try{i.texImage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function K(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function lt(C,q){f[C]!==q&&(i.pixelStorei(C,q),f[C]=q)}function dt(C){Y.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function Z(C){xt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),xt.copy(C))}function J(C,q){let nt=c.get(q);nt===void 0&&(nt=new WeakMap,c.set(q,nt));let rt=nt.get(C);rt===void 0&&(rt=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,rt,rt),nt.set(C,rt))}function ht(C,q,nt){let _t=c.get(q).get(C);l[_t]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,nt),l[_t]=nt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,ut={},d={},l={},u=new WeakMap,p=[],y=null,g=!1,m=null,A=null,E=null,M=null,R=null,T=null,_=null,b=new Yt(0,0,0),O=0,U=!1,N=null,W=null,D=null,k=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Ot,bindFramebuffer:Se,getBoundFramebuffer:Ft,drawBuffers:Kt,useProgram:ae,setBlending:at,setMaterial:Tt,setFlipSided:mt,setCullFace:qt,setLineWidth:Dt,setPolygonOffset:Qt,setScissorTest:ie,activeTexture:he,bindTexture:P,unbindTexture:Re,compressedTexImage2D:jt,compressedTexImage3D:me,texImage2D:F,texImage3D:et,pixelStorei:lt,getParameter:K,updateUBOMapping:J,uniformBlockBinding:ht,texStorage2D:w,texStorage3D:x,texSubImage2D:ot,texSubImage3D:we,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ht,scissor:dt,viewport:Z,reset:Et}}function d3(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,y=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,x){return g?new OffscreenCanvas(w,x):Gs("canvas")}function A(w,x,F){let et=1,K=Ht(w);if((K.width>F||K.height>F)&&(et=F/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let lt=Math.floor(et*K.width),dt=Math.floor(et*K.height);d===void 0&&(d=m(lt,dt));let Z=x?m(lt,dt):d;return Z.width=lt,Z.height=dt,Z.getContext("2d").drawImage(w,0,0,lt,dt),kt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+lt+"x"+dt+")."),Z}else return"data"in w&&kt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function E(w){return w.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){i.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,F,et,K,lt=!1){if(w!==null){if(i[w]!==void 0)return i[w];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(F===i.FLOAT&&(Z=i.R32F),F===i.HALF_FLOAT&&(Z=i.R16F),F===i.UNSIGNED_BYTE&&(Z=i.R8),F===i.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),F===i.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.R8UI),F===i.UNSIGNED_SHORT&&(Z=i.R16UI),F===i.UNSIGNED_INT&&(Z=i.R32UI),F===i.BYTE&&(Z=i.R8I),F===i.SHORT&&(Z=i.R16I),F===i.INT&&(Z=i.R32I)),x===i.RG&&(F===i.FLOAT&&(Z=i.RG32F),F===i.HALF_FLOAT&&(Z=i.RG16F),F===i.UNSIGNED_BYTE&&(Z=i.RG8),F===i.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),F===i.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RG8UI),F===i.UNSIGNED_SHORT&&(Z=i.RG16UI),F===i.UNSIGNED_INT&&(Z=i.RG32UI),F===i.BYTE&&(Z=i.RG8I),F===i.SHORT&&(Z=i.RG16I),F===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),F===i.UNSIGNED_INT&&(Z=i.RGB32UI),F===i.BYTE&&(Z=i.RGB8I),F===i.SHORT&&(Z=i.RGB16I),F===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),F===i.UNSIGNED_INT&&(Z=i.RGBA32UI),F===i.BYTE&&(Z=i.RGBA8I),F===i.SHORT&&(Z=i.RGBA16I),F===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),F===i.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let J=lt?Bs:re.getTransfer(K);F===i.FLOAT&&(Z=i.RGBA32F),F===i.HALF_FLOAT&&(Z=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Z=J===de?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),F===i.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(w,x){let F;return w?x===null||x===An||x===Oi?F=i.DEPTH24_STENCIL8:x===cn?F=i.DEPTH32F_STENCIL8:x===Ss&&(F=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===An||x===Oi?F=i.DEPTH_COMPONENT24:x===cn?F=i.DEPTH_COMPONENT32F:x===Ss&&(F=i.DEPTH_COMPONENT16),F}function b(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Te&&w.minFilter!==Ye?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function O(w){let x=new WeakRef(w);n.get(w).__ref=x,p.add(x),y.register(w,x,x)}function U(w){let x=n.get(w).__ref;x!==void 0&&(p.delete(x),y.unregister(x))}function N(w){D(w.target)}function W(w){k(w.target)}function D(w){w.removeEventListener("dispose",N),U(w),$(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&f.delete(w)}function k(w){w.removeEventListener("dispose",W),U(w),j(w)}function V(){for(let w of p){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?k(x):D(x))}p.clear(),f.clear()}function $(w){let x=n.get(w);if(x.__webglInit===void 0)return;let F=w.source,et=u.get(F);if(et){let K=et[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(w),Object.keys(et).length===0&&u.delete(F)}n.remove(w)}function z(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let F=w.source,et=u.get(F);delete et[x.__cacheKey],a.memory.textures--}function j(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&D(F),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let lt=0;lt<x.__webglFramebuffer[K].length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[K][lt]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let et=w.textures;for(let K=0,lt=et.length;K<lt;K++){let dt=n.get(et[K]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(et[K])}n.remove(w)}let X=0;function tt(){X=0}function ut(){return X}function bt(w){X=w}function Xt(){let w=X;return w>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function Y(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function xt(w,x){let F=n.get(w);if(w.isVideoTexture&&we(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let et=w.image;if(et===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(F,w,x);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function wt(w,x){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){at(F,w,x);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function Lt(w,x){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){at(F,w,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function St(w,x){let F=n.get(w);if(w.version>0&&F.__version!==w.version){Tt(F,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Ot={[os]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},Se={[Te]:i.NEAREST,[Ka]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Kh]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Ft={[eu]:i.NEVER,[ac]:i.ALWAYS,[nu]:i.LESS,[sc]:i.LEQUAL,[iu]:i.EQUAL,[rc]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function Kt(w,x){let F=x.magFilter,et=x.minFilter;if(x.type===cn&&x.format!==Nn&&x.format!==zn&&t.has("OES_texture_float_linear")===!1&&((F!==Te||et!==Te&&et!==Ka)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Te,et=et!==Te&&et!==Ye&&x.mipmaps.length>0?Ka:Te),i.texParameteri(w,i.TEXTURE_WRAP_S,Ot[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ot[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ot[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Se[F]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Se[et]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Te||x.minFilter!==Kl&&x.minFilter!==Li||x.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ae(w,x){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",N),O(x));let et=x.source,K=u.get(et);K===void 0&&(K={},u.set(et,K));let lt=Y(x);if(lt!==w.__cacheKey){K[lt]===void 0&&(K[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[lt].usedTimes++;let dt=K[w.__cacheKey];dt!==void 0&&(K[w.__cacheKey].usedTimes--,dt.usedTimes===0&&z(x)),w.__cacheKey=lt,w.__webglTexture=K[lt].texture}return F}function Q(w,x,F){return Math.floor(Math.floor(w/F)/x)}function ct(w,x,F,et){let lt=w.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,et,x.data);else{lt.sort((Et,C)=>Et.start-C.start);let dt=0;for(let Et=1;Et<lt.length;Et++){let C=lt[dt],q=lt[Et],nt=C.start+C.count,rt=Q(q.start,x.width,4),_t=Q(C.start,x.width,4);q.start<=nt+1&&rt===_t&&Q(q.start+q.count-1,x.width,4)===rt?C.count=Math.max(C.count,q.start+q.count-C.start):(++dt,lt[dt]=q)}lt.length=dt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Et=0,C=lt.length;Et<C;Et++){let q=lt[Et],nt=Math.floor(q.start/4),rt=Math.ceil(q.count/4),_t=nt%x.width,vt=Math.floor(nt/x.width),zt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,_t,vt,zt,it,F,et,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function at(w,x,F){let et=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(et=i.TEXTURE_3D);let K=ae(w,x),lt=x.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+F);let dt=n.get(lt);if(lt.version!==dt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=re.getPrimaries(re.workingColorSpace),Zt=x.colorSpace===ni?null:re.getPrimaries(x.colorSpace),Pt=x.colorSpace===ni||it===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=A(x.image,!1,s.maxTextureSize);J=Bt(x,J);let ht=r.convert(x.format,x.colorSpace),Et=r.convert(x.type),C=T(x.internalFormat,ht,Et,x.normalized,x.colorSpace,x.isVideoTexture);Kt(et,x);let q,nt=x.mipmaps,rt=x.isVideoTexture!==!0,_t=dt.__version===void 0||K===!0,vt=lt.dataReady,zt=b(x,J);if(x.isDepthTexture)C=_(x.format===zn,x.type),_t&&(rt?e.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ht,Et,null));else if(x.isDataTexture)if(nt.length>0){rt&&_t&&e.texStorage2D(i.TEXTURE_2D,zt,C,nt[0].width,nt[0].height);for(let it=0,Zt=nt.length;it<Zt;it++)q=nt[it],rt?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,Et,q.data):e.texImage2D(i.TEXTURE_2D,it,C,q.width,q.height,0,ht,Et,q.data);x.generateMipmaps=!1}else rt?(_t&&e.texStorage2D(i.TEXTURE_2D,zt,C,J.width,J.height),vt&&ct(x,J,ht,Et)):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ht,Et,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,C,nt[0].width,nt[0].height,J.depth);for(let it=0,Zt=nt.length;it<Zt;it++)if(q=nt[it],x.format!==bn)if(ht!==null)if(rt){if(vt)if(x.layerUpdates.size>0){let Pt=pc(q.width,q.height,x.format,x.type);for(let yt of x.layerUpdates){let Jt=q.data.subarray(yt*Pt/q.data.BYTES_PER_ELEMENT,(yt+1)*Pt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,yt,q.width,q.height,1,ht,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,ht,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,C,q.width,q.height,J.depth,0,q.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,ht,Et,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,C,q.width,q.height,J.depth,0,ht,Et,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&_t&&e.texStorage2D(i.TEXTURE_2D,zt,C,nt[0].width,nt[0].height);for(let it=0,Zt=nt.length;it<Zt;it++)q=nt[it],x.format!==bn?ht!==null?rt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,C,q.width,q.height,0,q.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,Et,q.data):e.texImage2D(i.TEXTURE_2D,it,C,q.width,q.height,0,ht,Et,q.data)}else if(x.isDataArrayTexture)if(rt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,C,J.width,J.height,J.depth),vt)if(x.layerUpdates.size>0){let it=pc(J.width,J.height,x.format,x.type);for(let Zt of x.layerUpdates){let Pt=J.data.subarray(Zt*it/J.data.BYTES_PER_ELEMENT,(Zt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,J.width,J.height,1,ht,Et,Pt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,Et,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,ht,Et,J.data);else if(x.isData3DTexture)rt?(_t&&e.texStorage3D(i.TEXTURE_3D,zt,C,J.width,J.height,J.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,Et,J.data)):e.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,ht,Et,J.data);else if(x.isFramebufferTexture){if(_t)if(rt)e.texStorage2D(i.TEXTURE_2D,zt,C,J.width,J.height);else{let it=J.width,Zt=J.height;for(let Pt=0;Pt<zt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,C,it,Zt,0,ht,Et,null),it>>=1,Zt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),f.add(x),it.onpaint=Jt=>{let Ce=Jt.changedElements;for(let pn of f)Ce.includes(pn.image)&&(pn.needsUpdate=!0)},it.requestPaint();return}let Zt;try{Zt=it.getElementImageDefaultSize(J)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;it.requestPaint();return}let Pt=Math.ceil(Zt.width),yt=Math.ceil(Zt.height);if(Pt===0||yt===0)return;(_t||w.__width!==Pt||w.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Pt,w.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Pt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&_t){let it=Ht(nt[0]);e.texStorage2D(i.TEXTURE_2D,zt,C,it.width,it.height)}for(let it=0,Zt=nt.length;it<Zt;it++)q=nt[it],rt?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ht,Et,q):e.texImage2D(i.TEXTURE_2D,it,C,ht,Et,q);x.generateMipmaps=!1}else if(rt){if(_t){let it=Ht(J);e.texStorage2D(i.TEXTURE_2D,zt,C,it.width,it.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Et,J)}else e.texImage2D(i.TEXTURE_2D,0,C,ht,Et,J);E(x)&&x.mipmapsAutoUpdate===!0&&M(et),dt.__version=lt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Tt(w,x,F){if(x.image.length!==6)return;let et=ae(w,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let lt=n.get(K);if(K.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+F);let dt=re.getPrimaries(re.workingColorSpace),Z=x.colorSpace===ni?null:re.getPrimaries(x.colorSpace),J=x.colorSpace===ni||dt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=x.isCompressedTexture||x.image[0].isCompressedTexture,Et=x.image[0]&&x.image[0].isDataTexture,C=[];for(let yt=0;yt<6;yt++)!ht&&!Et?C[yt]=A(x.image[yt],!0,s.maxCubemapSize):C[yt]=Et?x.image[yt].image:x.image[yt],C[yt]=Bt(x,C[yt]);let q=C[0],nt=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),_t=T(x.internalFormat,nt,rt,x.normalized,x.colorSpace),vt=x.isVideoTexture!==!0,zt=lt.__version===void 0||et===!0,it=K.dataReady,Zt=b(x,q);Kt(i.TEXTURE_CUBE_MAP,x);let Pt;if(x.isDepthTexture){if(_t=_(x.format===zn,x.type),zt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,q.width,q.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,q.width,q.height,0,nt,rt,null)}else if(ht){vt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,_t,q.width,q.height);for(let yt=0;yt<6;yt++){Pt=C[yt].mipmaps;for(let Jt=0;Jt<Pt.length;Jt++){let Ce=Pt[Jt];x.format!==bn?nt!==null?vt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,0,0,Ce.width,Ce.height,nt,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,_t,Ce.width,Ce.height,0,Ce.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,0,0,Ce.width,Ce.height,nt,rt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,_t,Ce.width,Ce.height,0,nt,rt,Ce.data)}}}else{if(Pt=x.mipmaps,vt&&zt){Pt.length>0&&Zt++;let yt=Ht(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,_t,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Et){vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,C[yt].width,C[yt].height,nt,rt,C[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,C[yt].width,C[yt].height,0,nt,rt,C[yt].data);for(let Jt=0;Jt<Pt.length;Jt++){let pn=Pt[Jt].image[yt].image;vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,0,0,pn.width,pn.height,nt,rt,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,_t,pn.width,pn.height,0,nt,rt,pn.data)}}else{vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,nt,rt,C[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,nt,rt,C[yt]);for(let Jt=0;Jt<Pt.length;Jt++){let Ce=Pt[Jt];vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,0,0,nt,rt,Ce.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,_t,nt,rt,Ce.image[yt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=K.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function mt(w,x,F,et,K,lt){let dt=r.convert(F.format,F.colorSpace),Z=r.convert(F.type),J=T(F.internalFormat,dt,Z,F.normalized,F.colorSpace),ht=n.get(x),Et=n.get(F);if(Et.__renderTarget=x,!ht.__hasExternalTextures){let C=Math.max(1,x.width>>lt),q=Math.max(1,x.height>>lt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,lt,J,C,q,x.depth,0,dt,Z,null):e.texImage2D(K,lt,J,C,q,0,dt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),ot(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,K,Et.__webglTexture,0,me(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,K,Et.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(w,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let et=x.depthTexture,K=et&&et.isDepthTexture?et.type:null,lt=_(x.stencilBuffer,K),dt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(x),lt,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(x),lt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,lt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,w)}else{let et=x.textures;for(let K=0;K<et.length;K++){let lt=et[K],dt=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),J=T(lt.internalFormat,dt,Z,lt.normalized,lt.colorSpace);ot(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(x),J,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(w,x,F){let et=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let lt=et?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||lt.width!==x.width||lt.height!==x.height)&&(lt.width=x.width,lt.height=x.height,x.depthTexture.needsUpdate=!0),et?St(x.depthTexture,0):xt(x.depthTexture,0);let dt=K.__webglTexture,Z=me(x),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ht=x.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Nn)ot(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,dt,0);else if(x.depthTexture.format===zn)ot(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(w){let x=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let et=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),et){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=et}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let et=0;et<6;et++)Dt(x.__webglFramebuffer[et],w,et);else w.texture.mipmaps.length>0?Dt(x.__webglFramebuffer[0],w,0):Dt(x.__webglFramebuffer,w,0);else if(F){x.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[et]),x.__webglDepthbuffer[et]===void 0)x.__webglDepthbuffer[et]=i.createRenderbuffer(),qt(x.__webglDepthbuffer[et],w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,lt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),qt(x.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(w,x,F){let et=n.get(w);x!==void 0&&mt(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Qt(w)}function he(w){let x=w.texture,F=n.get(w),et=n.get(x);w.addEventListener("dispose",W),O(w);let K=w.textures,lt=w.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=x.version,a.memory.textures++),lt){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let J=0;J<x.mipmaps.length;J++)F.__webglFramebuffer[Z][J]=i.createFramebuffer()}else F.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)F.__webglFramebuffer[Z]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Z=0,J=K.length;Z<J;Z++){let ht=n.get(K[Z]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ot(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];F.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let ht=r.convert(J.format,J.colorSpace),Et=r.convert(J.type),C=T(J.internalFormat,ht,Et,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),q=me(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)mt(F.__webglFramebuffer[Z][J],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else mt(F.__webglFramebuffer[Z],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=K.length;Z<J;Z++){let ht=K[Z],Et=n.get(ht),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,Et.__webglTexture),Kt(C,ht),mt(F.__webglFramebuffer,w,ht,i.COLOR_ATTACHMENT0+Z,C,0),E(ht)&&M(C)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Kt(Z,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)mt(F.__webglFramebuffer[J],w,x,i.COLOR_ATTACHMENT0,Z,J);else mt(F.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,Z,0);E(x)?M(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Qt(w)}function P(w){let x=w.textures;for(let F=0,et=x.length;F<et;F++){let K=x[F];if(E(K)&&K.mipmapsAutoUpdate===!0){let lt=R(w),dt=n.get(K).__webglTexture;e.bindTexture(lt,dt),M(lt),e.unbindTexture()}}}let Re=[];function jt(w){if(w.samples>0){if(ot(w)===!1){let x=w.textures,F=w.width,et=w.height,K=i.COLOR_BUFFER_BIT,lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(w),Z=x.length>1;if(Z)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Et=n.get(x[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,F,et,0,0,F,et,K,i.NEAREST),l===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+ht),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Re.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Et=n.get(x[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function me(w){return Math.min(s.maxSamples,w.samples)}function ot(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function we(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Bt(w,x){let F=w.colorSpace,et=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Fs&&F!==ni&&(re.getTransfer(F)===de?(et!==bn||K!==tn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",F)),x}function Ht(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=tt,this.getTextureUnits=ut,this.setTextureUnits=bt,this.setTexture2D=xt,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=St,this.rebindTextures=ie,this.setupRenderTarget=he,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ot,this.dispose=V}function f3(i,t){function e(n,s=ni){let r,a=re.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===jl)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===bn)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===eo)return i.RED;if(n===no)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===xr||n===Sr||n===vr||n===yr)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===Ar||n===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===ho)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fo)return r.COMPRESSED_R11_EAC;if(n===po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===go||n===_o||n===xo||n===So||n===vo||n===yo||n===Ao||n===Mo||n===bo||n===To||n===wo||n===Eo||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_o)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Io||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Do||n===No||n===Mr||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bn({vertexShader:p3,fragmentShader:m3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends Ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,y=typeof XRWebGLBinding<"u",g=new bc,m={},A=e.getContextAttributes(),E=null,M=null,R=[],T=[],_=new gt,b=null,O=null,U=new qe;U.viewport=new xe;let N=new qe;N.viewport=new xe;let W=[U,N],D=new Za,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xt=R[Y];return xt===void 0&&(xt=new us,R[Y]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Y){let xt=R[Y];return xt===void 0&&(xt=new us,R[Y]=xt),xt.getGripSpace()},this.getHand=function(Y){let xt=R[Y];return xt===void 0&&(xt=new us,R[Y]=xt),xt.getHandSpace()};function $(Y){let xt=T.indexOf(Y.inputSource);if(xt===-1)return;let wt=R[xt];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,c||a),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<R.length;Y++){let xt=T[Y];xt!==null&&(T[Y]=null,R[Y].disconnect(xt))}k=null,V=null,g.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(E),u=null,d=null,f=null,s=null,M=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),O!==null){let Y=O.camera;Y.fov=O.fov,Y.zoom=O.zoom,Y.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),A.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,St=null;A.depth&&(St=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=A.stencil?zn:Nn,Lt=A.stencil?Oi:An);let Ot={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new an(d.textureWidth,d.textureHeight,{format:bn,type:tn,depthTexture:new ti(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new an(u.framebufferWidth,u.framebufferHeight,{format:bn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Y){for(let xt=0;xt<Y.removed.length;xt++){let wt=Y.removed[xt],Lt=T.indexOf(wt);Lt>=0&&(T[Lt]=null,R[Lt].disconnect(wt))}for(let xt=0;xt<Y.added.length;xt++){let wt=Y.added[xt],Lt=T.indexOf(wt);if(Lt===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=T.length){T.push(wt),Lt=Ot;break}else if(T[Ot]===null){T[Ot]=wt,Lt=Ot;break}if(Lt===-1)break}let St=R[Lt];St&&St.connect(wt)}}function X(Y,xt){xt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let xt=Y.near,wt=Y.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),D.near=N.near=U.near=xt,D.far=N.far=U.far=wt,(k!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,V=D.far),D.layers.mask=Y.layers.mask|6,U.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Lt=Y.parent,St=D.cameras;X(D,Lt);for(let Ot=0;Ot<St.length;Ot++)X(St[Ot],Lt);D.projectionMatrix.copy(U.projectionMatrix),D.projectionMatrixInverse.copy(U.projectionMatrixInverse),O===null&&Y.isPerspectiveCamera&&(O={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,D,Lt)};function tt(Y,xt,wt){wt===null?Y.matrix.copy(xt.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xt.projectionMatrix),Y.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Aa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return m[Y]};let ut=null;function bt(Y,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Lt=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,Lt=!0);for(let Ft=0;Ft<wt.length;Ft++){let Kt=wt[Ft],ae=null;if(u!==null)ae=u.getViewport(Kt);else{let ct=f.getViewSubImage(d,Kt);ae=ct.viewport,Ft===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let Q=W[Ft];Q===void 0&&(Q=new qe,Q.layers.enable(Ft),Q.viewport=new xe,W[Ft]=Q),Q.matrix.fromArray(Kt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Kt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ae.x,ae.y,ae.width,ae.height),Ft===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Lt===!0&&D.cameras.push(Q)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ft=f.getDepthInformation(wt[0]);Ft&&Ft.isValid&&Ft.texture&&g.init(Ft,s.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Ft=0;Ft<wt.length;Ft++){let Kt=wt[Ft].camera;if(Kt){let ae=m[Kt];ae||(ae=new Ks,m[Kt]=ae);let Q=f.getCameraImage(Kt);ae.sourceTexture=Q}}}}for(let wt=0;wt<R.length;wt++){let Lt=T[wt],St=R[wt];Lt!==null&&St!==void 0&&St.update(Lt,xt,c||a)}ut&&ut(Y,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let Xt=new zu;Xt.setAnimationLoop(bt),this.setAnimationLoop=function(Y){ut=Y},this.dispose=function(){}}},g3=new fe,$u=new Wt;$u.set(-1,0,0,0,1,0,0,0,1);function _3(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,uc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,A,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,A,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let A=t.get(m),E=A.envMap,M=A.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(g3.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($u),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,A,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,A){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let A=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x3(i,t,e,n){let s={},r={};function a(A,E){let M=E.program;n.uniformBlockBinding(A,M,s[A.id])}function o(A,E){let M=s[A.id];M===void 0&&(p(A),M=l(A),s[A.id]=M,A.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(A,R);let T=t.render.frame;r[A.id]!==T&&(c(A),r[A.id]=T)}function l(A){let E=i.createBuffer(),M=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(A){let E=s[A.id],M=A.uniforms,R=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=M.length;T<_;T++){let b=M[T];if(Array.isArray(b))for(let O=0,U=b.length;O<U;O++)h(b[O],T,O,R);else h(b,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,E,M,R){if(d(A,E,M,R)===!0){let T=A.__offset,_=A.value;if(Array.isArray(_)){let b=0;for(let O=0;O<_.length;O++){let U=_[O],N=y(U,!0);f(U,A.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,A.__data)}}function f(A,E,M){typeof A=="number"||typeof A=="boolean"?E[M]=A:A.isMatrix3?(E[M]=A.elements[0],E[M+1]=A.elements[1],E[M+2]=A.elements[2],E[M+3]=0,E[M+4]=A.elements[3],E[M+5]=A.elements[4],E[M+6]=A.elements[5],E[M+7]=0,E[M+8]=A.elements[6],E[M+9]=A.elements[7],E[M+10]=A.elements[8],E[M+11]=0):ArrayBuffer.isView(A)?E.set(A.subarray(0,E.length-M),M):A.toArray(E,M)}function d(A,E,M,R){let T=A.value,_=E+"_"+M;if(Array.isArray(T)){R[_]===void 0&&(R[_]=[]);let b=R[_],O=!1;for(let U=0;U<T.length;U++)u(T[U],b,U)===!0&&(O=!0);return O}return u(T,R,_)}function u(A,E,M){if(E[M]===void 0)return typeof A=="number"||typeof A=="boolean"?E[M]=A:ArrayBuffer.isView(A)?E[M]=A.slice():E[M]=A.clone(),!0;{let R=E[M];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return E[M]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(R.equals(A)===!1)return R.copy(A),!0}}return!1}function p(A){let E=A.uniforms,M=0,R=16;for(let _=0,b=E.length;_<b;_++){let O=Array.isArray(E[_])?E[_]:[E[_]];for(let U=0,N=O.length;U<N;U++){let W=O[U],D=Array.isArray(W.value)?W.value:[W.value],k=Array.isArray(E[_])||Array.isArray(W.value),V=M;for(let z=0,j=D.length;z<j;z++){let X=D[z],tt=y(X,k),ut=M%R,bt=ut%tt.boundary,Xt=ut+bt;M+=bt,Xt!==0&&R-Xt<tt.storage&&(M+=R-Xt),z===0&&(V=M),M+=tt.storage}let $=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new $((M-V)/Float32Array.BYTES_PER_ELEMENT),W.__offset=V}}let T=M%R;return T>0&&(M+=R-T),A.__size=M,A.__cache={},this}function y(A,E){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=16,M.storage=48):A.isMatrix4?(M.boundary=16,M.storage=64):A.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(M.boundary=16,M.storage=A.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",A),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(A){let E=A.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:m}}var S3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function v3(){return kn===null&&(kn=new qs(S3,16,16,_i,Mn),kn.name="DFG_LUT",kn.minFilter=Ye,kn.magFilter=Ye,kn.wrapS=Pn,kn.wrapT=Pn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var Vo=class{constructor(t={}){let{canvas:e=ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=tn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=u,g=new Set([so,io,no]),m=new Set([tn,An,Ss,Oi,ja,to]),A=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,_=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,N=!1,W=null,D=null,k=null,V=null;this._outputColorSpace=rn;let $=0,z=0,j=null,X=-1,tt=null,ut=new xe,bt=new xe,Xt=null,Y=new Yt(0),xt=0,wt=e.width,Lt=e.height,St=1,Ot=null,Se=null,Ft=new xe(0,0,wt,Lt),Kt=new xe(0,0,wt,Lt),ae=!1,Q=new hi,ct=new Ea,at=!1,Tt=!1,mt=new fe,qt=new L,Dt=new xe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function he(){return j===null?St:1}let P=n;function Re(v,I){return e.getContext(v,I)}let jt,me,ot,we,Bt,Ht,w,x,F,et,K,lt,dt,Z,J,ht,Et,C,q,nt,rt,_t,vt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),P===null){let I="webgl2";if(P=Re(I,v),P===null)throw Re(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(v){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Gt("WebGLRenderer: "+v.message),v}function zt(){jt=new I0(P),jt.init(),rt=new f3(P,jt),me=new v0(P,jt,t,rt),ot=new u3(P,jt),me.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),D=P.createFramebuffer(),k=P.createFramebuffer(),V=P.createFramebuffer(),we=new N0(P),Bt=new K2,Ht=new d3(P,jt,ot,Bt,me,rt,we),w=new U0(U),x=new Pd(P),_t=new x0(P,x),F=new P0(P,x,we,_t),et=new O0(P,F,x,_t,we),C=new L0(P,me,Ht),J=new y0(Bt),K=new $2(U,w,jt,me,_t,J),lt=new _3(U,Bt),dt=new j2,Z=new r3(jt),Et=new _0(U,w,ot,et,p,l),ht=new h3(U,et,me),vt=new x3(P,we,me,ot),q=new S0(P,jt,we),nt=new D0(P,jt,we),we.programs=K.programs,U.capabilities=me,U.extensions=jt,U.properties=Bt,U.renderLists=dt,U.shadowMap=ht,U.state=ot,U.info=we}y!==tn&&(O=new B0(y,e.width,e.height,o,s,r));let it=new Tc(U,P);this.xr=it,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=jt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=jt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(v){v===void 0||v===St||(St=v,this.setSize(wt,Lt,!1))},this.getSize=function(v){return v.set(wt,Lt)},this.setSize=function(v,I,H=!0){if(it.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=v,Lt=I,e.width=Math.floor(v*St),e.height=Math.floor(I*St),H===!0&&(e.style.width=v+"px",e.style.height=I+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(wt*St,Lt*St).floor()},this.setDrawingBufferSize=function(v,I,H){wt=v,Lt=I,St=H,e.width=Math.floor(v*H),e.height=Math.floor(I*H),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===tn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ut)},this.getViewport=function(v){return v.copy(Ft)},this.setViewport=function(v,I,H,B){v.isVector4?Ft.set(v.x,v.y,v.z,v.w):Ft.set(v,I,H,B),ot.viewport(ut.copy(Ft).multiplyScalar(he()).round())},this.getScissor=function(v){return v.copy(Kt)},this.setScissor=function(v,I,H,B){v.isVector4?Kt.set(v.x,v.y,v.z,v.w):Kt.set(v,I,H,B),ot.scissor(bt.copy(Kt).multiplyScalar(he()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(v){ot.setScissorTest(ae=v)},this.setOpaqueSort=function(v){Ot=v},this.setTransparentSort=function(v){Se=v},this.getClearColor=function(v){return v.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,H=!0){let B=0;if(v){let G=!1;if(j!==null){let ft=j.texture.format;G=g.has(ft)}if(G){let ft=j.texture.type,Rt=m.has(ft),pt=Et.getClearColor(),Mt=Et.getClearAlpha(),Nt=pt.r,Vt=pt.g,se=pt.b;Rt?(A[0]=Nt,A[1]=Vt,A[2]=se,A[3]=Mt,P.clearBufferuiv(P.COLOR,0,A)):(E[0]=Nt,E[1]=Vt,E[2]=se,E[3]=Mt,P.clearBufferiv(P.COLOR,0,E))}else B|=P.COLOR_BUFFER_BIT}I&&(B|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),W=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),O!==null&&O.dispose(),Et.dispose(),dt.dispose(),Z.dispose(),Ht.dispose(),Bt.dispose(),w.dispose(),et.dispose(),F.dispose(),_t.dispose(),vt.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",Gc),it.removeEventListener("sessionend",zc),Ai.stop()};function Zt(v){v.preventDefault(),lc("WebGLRenderer: Context Lost."),N=!0}function Pt(){lc("WebGLRenderer: Context Restored."),N=!1;let v=we.autoReset,I=ht.enabled,H=ht.autoUpdate,B=ht.needsUpdate,G=ht.type;zt(),we.autoReset=v,ht.enabled=I,ht.autoUpdate=H,ht.needsUpdate=B,ht.type=G}function yt(v){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Jt(v){let I=v.target;I.removeEventListener("dispose",Jt),Ce(I)}function Ce(v){pn(v),Bt.remove(v)}function pn(v){let I=Bt.get(v).programs;I!==void 0&&(I.forEach(function(H){K.releaseProgram(H)}),(v.isShaderMaterial||v.isNodeMaterial)&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,H,B,G,ft){I===null&&(I=Qt);let Rt=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=g1(v,I,H,B,G);ot.setMaterial(B,Rt);let Mt=H.index,Nt=1;if(B.wireframe===!0){if(Mt=F.getWireframeAttribute(H),Mt===void 0)return;Nt=2}let Vt=H.drawRange,se=H.attributes.position,It=Vt.start*Nt,te=(Vt.start+Vt.count)*Nt;ft!==null&&(It=Math.max(It,ft.start*Nt),te=Math.min(te,(ft.start+ft.count)*Nt)),Mt!==null?(It=Math.max(It,0),te=Math.min(te,Mt.count)):se!=null&&(It=Math.max(It,0),te=Math.min(te,se.count));let Ee=te-It;if(Ee<0||Ee===1/0)return;_t.setup(G,B,pt,H,Mt);let _e,ge=q;if(Mt!==null&&(_e=x.get(Mt),ge=nt,ge.setIndex(_e)),G.isMesh)B.wireframe===!0?(ot.setLineWidth(B.wireframeLinewidth*he()),ge.setMode(P.LINES)):ge.setMode(P.TRIANGLES);else if(G.isLine){let Be=B.linewidth;Be===void 0&&(Be=1),ot.setLineWidth(Be*he()),G.isLineSegments?ge.setMode(P.LINES):G.isLineLoop?ge.setMode(P.LINE_LOOP):ge.setMode(P.LINE_STRIP)}else G.isPoints?ge.setMode(P.POINTS):G.isSprite&&ge.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))ge.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Be=G._multiDrawStarts,Ct=G._multiDrawCounts,Xe=G._multiDrawCount,ue=Mt?x.get(Mt).bytesPerElement:1,Mi=Bt.get(B).currentProgram.getUniforms();for(let Ge=0;Ge<Xe;Ge++)Mi.setValue(P,"_gl_DrawID",Ge),ge.render(Be[Ge]/ue,Ct[Ge])}else if(G.isInstancedMesh)ge.renderInstances(It,Ee,G.count);else if(H.isInstancedBufferGeometry){let Be=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ct=Math.min(H.instanceCount,Be);ge.renderInstances(It,Ee,Ct)}else ge.render(It,Ee)};function Bc(v,I,H,B){W!==null&&v.isNodeMaterial&&W.setObject(B,v),at===!0&&J.setState(v,H,!1),v.transparent===!0&&v.side===Gn&&v.forceSinglePass===!1?(v.side=$e,v.needsUpdate=!0,ws(v,I,B),v.side=mi,v.needsUpdate=!0,ws(v,I,B),v.side=Gn):ws(v,I,B)}this.compile=function(v,I,H=null){H===null&&(H=v),W!==null&&W.renderStart(v,I,H),T=Z.get(H),T.init(I),b.push(T),H.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),v!==H&&v.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),W!==null&&W.updateLights(T.state.lightsArray),Tt=this.localClippingEnabled,at=J.init(this.clippingPlanes,Tt),at===!0&&J.setGlobalState(this.clippingPlanes,I),W!==null&&ht.render(T.state.shadowsArray,H,I);let B=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){let pt=ft[Rt];Bc(pt,H,I,G),B.add(pt)}else Bc(ft,H,I,G),B.add(ft)}),T=b.pop(),W!==null&&W.renderEnd(),B},this.compileAsync=function(v,I,H=null){let B=this.compile(v,I,H);return new Promise(G=>{function ft(){if(B.forEach(function(Rt){let Mt=Bt.get(Rt).currentProgram;(Mt===void 0||Mt.isReady())&&B.delete(Rt)}),B.size===0){G(v);return}setTimeout(ft,10)}jt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ko=null;function p1(v){Ko&&Ko(v)}function Gc(){Ai.stop()}function zc(){Ai.start()}let Ai=new zu;Ai.setAnimationLoop(p1),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(v){Ko=v,it.setAnimationLoop(v),v===null?Ai.stop():Ai.start()},it.addEventListener("sessionstart",Gc),it.addEventListener("sessionend",zc),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;W!==null&&W.renderStart(v,I);let H=it.enabled===!0&&it.isPresenting===!0,B=O!==null&&(j===null||H)&&O.begin(U,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),v.isScene===!0&&v.onBeforeRender(U,v,I,j),T=Z.get(v,b.length),T.init(I),T.state.textureUnits=Ht.getTextureUnits(),b.push(T),mt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ct.setFromArrayCamera(I):Q.setFromProjectionMatrix(mt,un,I.reversedDepth),Tt=this.localClippingEnabled,at=J.init(this.clippingPlanes,Tt),R=dt.get(v,_.length),R.init(),_.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Rt=U.xr.getDepthSensingMesh();Rt!==null&&Qo(Rt,I,-1/0,U.sortObjects)}Qo(v,I,0,U.sortObjects),R.finish(),W!==null&&W.updateLights(T.state.lightsArray),U.sortObjects===!0&&R.sort(Ot,Se),ie=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ie&&Et.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),at===!0&&J.beginShadows();let G=T.state.shadowsArray;if(ht.render(G,v,I),at===!0&&J.endShadows(),(B&&O.hasRenderPass())===!1){let Rt=R.opaque,pt=R.transmissive;if(T.setupLights(),I.isArrayCamera){let Mt=I.cameras;if(pt.length>0)for(let Nt=0,Vt=Mt.length;Nt<Vt;Nt++){let se=Mt[Nt];Vc(Rt,pt,v,se)}ie&&Et.render(v);for(let Nt=0,Vt=Mt.length;Nt<Vt;Nt++){let se=Mt[Nt];kc(R,v,se,se.viewport)}}else pt.length>0&&Vc(Rt,pt,v,I),ie&&Et.render(v),kc(R,v,I)}j!==null&&z===0&&(Ht.updateMultisampleRenderTarget(j),Ht.updateRenderTargetMipmap(j)),B&&O.end(U),v.isScene===!0&&v.onAfterRender(U,v,I),_t.resetDefaultState(),X=-1,tt=null,b.pop(),b.length>0?(T=b[b.length-1],Ht.setTextureUnits(T.state.textureUnits),at===!0&&J.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,W!==null&&W.renderEnd()};function Qo(v,I,H,B){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Rt=I.isArrayCamera?ct:Q;if(!v.frustumCulled||v.intersectsFrustum(Rt)){B&&Dt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(mt);let pt=et.update(v),Mt=v.material;Mt.visible&&R.push(v,pt,Mt,H,Dt.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Rt=I.isArrayCamera?ct:Q;if(!v.frustumCulled||v.intersectsFrustum(Rt)){let pt=et.update(v),Mt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Dt.copy(v.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Dt.copy(pt.boundingSphere.center)),Dt.applyMatrix4(v.matrixWorld).applyMatrix4(mt)),Array.isArray(Mt)){let Nt=pt.groups;for(let Vt=0,se=Nt.length;Vt<se;Vt++){let It=Nt[Vt],te=Mt[It.materialIndex];te&&te.visible&&R.push(v,pt,te,H,Dt.z,It,I)}}else Mt.visible&&R.push(v,pt,Mt,H,Dt.z,null,I)}}}let ft=v.children;for(let Rt=0,pt=ft.length;Rt<pt;Rt++)Qo(ft[Rt],I,H,B)}function kc(v,I,H,B){let{opaque:G,transmissive:ft,transparent:Rt}=v;T.setupLightsView(H),at===!0&&J.setGlobalState(U.clippingPlanes,H),B&&ot.viewport(ut.copy(B)),G.length>0&&Lr(G,I,H),ft.length>0&&Lr(ft,I,H),Rt.length>0&&Lr(Rt,I,H),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Vc(v,I,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let It=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new an(1,1,{generateMipmaps:!0,type:It?Mn:tn,minFilter:Li,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let ft=T.state.transmissionRenderTarget[B.id],Rt=B.viewport||ut;ft.setSize(Rt.z*U.transmissionResolutionScale,Rt.w*U.transmissionResolutionScale);let pt=U.getRenderTarget(),Mt=U.getActiveCubeFace(),Nt=U.getActiveMipmapLevel();U.setRenderTarget(ft),U.getClearColor(Y),xt=U.getClearAlpha(),xt<1&&U.setClearColor(16777215,.5),U.clear(),ie&&Et.render(H);let Vt=U.toneMapping;U.toneMapping=fn;let se=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),at===!0&&J.setGlobalState(U.clippingPlanes,B),Lr(v,H,B),Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft),jt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let te=0,Ee=I.length;te<Ee;te++){let _e=I[te],{object:ge,geometry:Be,material:Ct,group:Xe}=_e;if(Ct.side===Gn&&ge.layers.test(B.layers)){let ue=Ct.side;Ct.side=$e,Ct.needsUpdate=!0,Hc(ge,H,B,Be,Ct,Xe),Ct.side=ue,Ct.needsUpdate=!0,It=!0}}It===!0&&(Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft))}U.setRenderTarget(pt,Mt,Nt),U.setClearColor(Y,xt),se!==void 0&&(B.viewport=se),U.toneMapping=Vt}function Lr(v,I,H){let B=I.isScene===!0?I.overrideMaterial:null;for(let G=0,ft=v.length;G<ft;G++){let Rt=v[G],{object:pt,geometry:Mt,group:Nt}=Rt,Vt=Rt.material;Vt.allowOverride===!0&&B!==null&&(Vt=B),pt.layers.test(H.layers)&&Hc(pt,I,H,Mt,Vt,Nt)}}function Hc(v,I,H,B,G,ft){W!==null&&G.isNodeMaterial&&W.setObject(v,G),v.onBeforeRender(U,I,H,B,G,ft),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(U,I,H,B,v,ft),G.transparent===!0&&G.side===Gn&&G.forceSinglePass===!1?(G.side=$e,G.needsUpdate=!0,U.renderBufferDirect(H,I,B,G,v,ft),G.side=mi,G.needsUpdate=!0,U.renderBufferDirect(H,I,B,G,v,ft),G.side=Gn):U.renderBufferDirect(H,I,B,G,v,ft),v.onAfterRender(U,I,H,B,G,ft)}function Wc(v){let I=0;for(let H of v)H.texture!==null&&I++;return I}function ws(v,I,H){I.isScene!==!0&&(I=Qt);let B=Bt.get(v),G=T.state.lights,ft=T.state.shadowsArray,Rt=G.state.version,pt=K.getParameters(v,G.state,ft,I,H,T.state.lightProbeGridArray),Mt=K.getProgramCacheKey(pt),Nt=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Vt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=w.get(v.envMap||B.environment,Vt),B.envMapRotation=B.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Nt===void 0&&(v.addEventListener("dispose",Jt),Nt=new Map,B.programs=Nt,B.programVariants=new Map);let se=Nt.get(Mt);if(se!==void 0){if(B.currentProgram===se&&B.lightsStateVersion===Rt)return qc(v,pt),se}else pt.uniforms=K.getUniforms(v),W!==null&&v.isNodeMaterial&&W.build(v,H,pt),v.onBeforeCompile(pt,U),se=K.acquireProgram(pt,Mt),Nt.set(Mt,se),B.uniforms=pt.uniforms;let It=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(It.clippingPlanes=J.uniform),qc(v,pt),B.needsLights=x1(v),B.lightsStateVersion=Rt,B.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Wc(T.state.lightProbeGridArray),B.currentProgram=se,B.uniformsList=null,se}function m1(v,I,H,B,G){let ft=Bt.get(v),Rt=ft.currentProgram.id+","+B+","+G,pt=ft.programVariants.get(Rt);return pt===void 0?(pt=ws(v,I,H),ft.programVariants.set(Rt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=G),pt}function Xc(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ys.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function qc(v,I){let H=Bt.get(v);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function g1(v,I,H,B,G){I.isScene!==!0&&(I=Qt),Ht.resetTextureUnits();let ft=I.fog,Rt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,pt=j===null?U.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:re.workingColorSpace,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Nt=w.get(B.envMap||Rt,Mt),Vt=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,se=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),It=!!H.morphAttributes.position,te=!!H.morphAttributes.normal,Ee=!!H.morphAttributes.color,_e=fn;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(_e=U.toneMapping);let ge=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Be=ge!==void 0?ge.length:0,Ct=Bt.get(B),Xe=T.state.lights;if(at===!0&&(Tt===!0||v!==tt)){let ve=v===tt&&B.id===X;J.setState(B,v,ve)}let ue=!1,Mi=!1;B.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Xe.state.version||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==Nt||B.fog===!0&&Ct.fog!==ft||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==J.numPlanes||Ct.numIntersection!==J.numIntersection)||Ct.vertexAlphas!==Vt||Ct.vertexTangents!==se||Ct.morphTargets!==It||Ct.morphNormals!==te||Ct.morphColors!==Ee||Ct.morphTargetsCount!==Be||Ct.numLightProbeGrids!==Wc(T.state.lightProbeGridArray)?ue=!0:(Ct.outputColorSpace!==pt||Ct.toneMapping!==_e)&&(Mi=!0):(ue=!0,Ct.__version=B.version);let Ge=Ct.currentProgram;(ue===!0||Mi===!0)&&(Ge=Mi===!0?m1(B,I,G,pt,_e):ws(B,I,G),W&&B.isNodeMaterial&&W.onUpdateProgram(B,Ge,Ct));let Or=!1,si=!1,bi=!1,le=Ge.getUniforms(),Oe=Ct.uniforms;if(ot.useProgram(Ge.program)&&(Or=!0,si=!0,bi=!0),B.id!==X&&(X=B.id,si=!0),Or||tt!==v){ot.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),le.setValue(P,"projectionMatrix",v.projectionMatrix),le.setValue(P,"viewMatrix",v.matrixWorldInverse);let Pe=le.map.cameraPosition;Pe!==void 0&&Pe.setValue(P,qt.setFromMatrixPosition(v.matrixWorld)),me.logarithmicDepthBuffer&&le.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&le.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),tt!==v&&(tt=v,si=!0,bi=!0)}if(Ct.needsLights&&(Xe.state.sunShadowMap.length>0&&le.setValue(P,"sunShadowMap",Xe.state.sunShadowMap,Ht),Xe.state.directionalShadowMap.length>0&&le.setValue(P,"directionalShadowMap",Xe.state.directionalShadowMap,Ht),Xe.state.spotShadowMap.length>0&&le.setValue(P,"spotShadowMap",Xe.state.spotShadowMap,Ht),Xe.state.pointShadowMap.length>0&&le.setValue(P,"pointShadowMap",Xe.state.pointShadowMap,Ht)),G.isSkinnedMesh){le.setOptional(P,G,"bindMatrix"),le.setOptional(P,G,"bindMatrixInverse");let ve=G.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),le.setValue(P,"boneTexture",ve.boneTexture,Ht))}G.isBatchedMesh&&(le.setOptional(P,G,"batchingTexture"),le.setValue(P,"batchingTexture",G._matricesTexture,Ht),le.setOptional(P,G,"batchingIdTexture"),le.setValue(P,"batchingIdTexture",G._indirectTexture,Ht),le.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&le.setValue(P,"batchingColorTexture",G._colorsTexture,Ht));let mn=H.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&C.update(G,H,Ge),(si||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,le.setValue(P,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Oe.envMapIntensity.value=I.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=v3()),si){if(le.setValue(P,"toneMappingExposure",U.toneMappingExposure),Ct.needsLights&&_1(Oe,bi),ft&&B.fog===!0&&lt.refreshFogUniforms(Oe,ft),lt.refreshMaterialUniforms(Oe,B,St,Lt,T.state.transmissionRenderTarget[v.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ve=M,Pe=0;for(let Cn of T.state.lightProbeGridArray)Cn.texture!==null&&(ve.textures[Pe]=Cn.texture,ve.min[Pe]=Cn.boundingBox.min,ve.max[Pe]=Cn.boundingBox.max,ve.resolution[Pe]=Cn.resolution,ve.intensity[Pe]=Cn.intensity,Pe++);for(let Cn in ve)ve[Cn].length=Pe;Oe.probesSH.value=ve.textures,Oe.probesMin.value=ve.min,Oe.probesMax.value=ve.max,Oe.probesResolution.value=ve.resolution,Oe.probesIntensity.value=ve.intensity}ys.upload(P,Xc(Ct),Oe,Ht)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ys.upload(P,Xc(Ct),Oe,Ht),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&le.setValue(P,"center",G.center),le.setValue(P,"modelViewMatrix",G.modelViewMatrix),le.setValue(P,"normalMatrix",G.normalMatrix),le.setValue(P,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let ve=B.uniformsGroups;for(let Pe=0,Cn=ve.length;Pe<Cn;Pe++){let Zc=ve[Pe];vt.update(Zc,Ge),vt.bind(Zc,Ge)}}return Ge}function _1(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function x1(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,I,H){let B=Bt.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Bt.get(v.texture).__webglTexture=I,Bt.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let H=Bt.get(v);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,H=0){j=v,$=I,z=H;let B=null,G=!1,ft=!1;if(v){let pt=Bt.get(v);if(pt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(P.FRAMEBUFFER,pt.__webglFramebuffer),ut.copy(v.viewport),bt.copy(v.scissor),Xt=v.scissorTest,ot.viewport(ut),ot.scissor(bt),ot.setScissorTest(Xt),X=-1;return}else if(pt.__webglFramebuffer===void 0)Ht.setupRenderTarget(v);else if(pt.__hasExternalTextures)Ht.rebindTextures(v,Bt.get(v.texture).__webglTexture,Bt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Vt=v.depthTexture;if(pt.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(v.width!==Vt.image.width||v.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(v)}}let Mt=v.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let Nt=Bt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?B=Nt[I][H]:B=Nt[I],G=!0):v.samples>0&&Ht.useMultisampledRTT(v)===!1?B=Bt.get(v).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[H]:B=Nt,ut.copy(v.viewport),bt.copy(v.scissor),Xt=v.scissorTest}else ut.copy(Ft).multiplyScalar(St).round(),bt.copy(Kt).multiplyScalar(St).round(),Xt=ae;if(H!==0&&(B=D),ot.bindFramebuffer(P.FRAMEBUFFER,B)&&ot.drawBuffers(v,B),ot.viewport(ut),ot.scissor(bt),ot.setScissorTest(Xt),G){let pt=Bt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,H)}else if(ft){let pt=I;for(let Mt=0;Mt<v.textures.length;Mt++){let Nt=Bt.get(v.textures[Mt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Mt,Nt.__webglTexture,H,pt)}}else if(v!==null&&H!==0){let pt=Bt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,H)}X=-1};function Yc(v){let I=Bt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=me.textureFormatReadable(v.format),I.__typeReadable=me.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,H,B,G,ft,Rt,pt=0){if(!(v&&v.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Nt=ot.getBoundFramebuffer(P.READ_FRAMEBUFFER);ot.bindFramebuffer(P.READ_FRAMEBUFFER,Mt);try{let Vt=v.textures[pt],se=Vt.format,It=Vt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+pt);let te=Yc(Vt);if(te.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-B&&H>=0&&H<=v.height-G&&P.readPixels(I,H,B,G,rt.convert(se),rt.convert(It),ft)}finally{ot.bindFramebuffer(P.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(v,I,H,B,G,ft,Rt,pt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(I>=0&&I<=v.width-B&&H>=0&&H<=v.height-G){let Nt=ot.getBoundFramebuffer(P.READ_FRAMEBUFFER);ot.bindFramebuffer(P.READ_FRAMEBUFFER,Mt);let Vt=v.textures[pt],se=Vt.format,It=Vt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+pt);let te=Yc(Vt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),P.readPixels(I,H,B,G,rt.convert(se),rt.convert(It),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(P.READ_FRAMEBUFFER,Nt);let _e=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cu(P,_e,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ee),P.deleteSync(_e),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,H=0){let B=Math.pow(2,-H),G=Math.floor(v.image.width*B),ft=Math.floor(v.image.height*B),Rt=I!==null?I.x:0,pt=I!==null?I.y:0;Ht.setTexture2D(v,0),ot.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,Rt,pt,G,ft),ot.unbindTexture()},this.copyTextureToTexture=function(v,I,H=null,B=null,G=0,ft=0){let Rt,pt,Mt,Nt,Vt,se,It,te,Ee,_e=v.isCompressedTexture?v.mipmaps[ft]:v.image;if(H!==null)Rt=H.max.x-H.min.x,pt=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,Nt=H.min.x,Vt=H.min.y,se=H.isBox3?H.min.z:0;else{let le=Math.pow(2,-G);Rt=Math.floor(v.width*le),pt=Math.floor(v.height*le),v.isDataArrayTexture?Mt=_e.depth:v.isData3DTexture?Mt=Math.floor(_e.depth*le):Mt=1,Nt=0,Vt=0,se=0}B!==null?(It=B.x,te=B.y,Ee=B.z):(It=0,te=0,Ee=0);let ge=rt.convert(I.format),Be=rt.convert(I.type),Ct;I.isData3DTexture?(Ht.setTexture3D(I,0),Ct=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ht.setTexture2DArray(I,0),Ct=P.TEXTURE_2D_ARRAY):(Ht.setTexture2D(I,0),Ct=P.TEXTURE_2D),ot.activeTexture(P.TEXTURE0),ot.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),ot.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ot.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Xe=ot.getParameter(P.UNPACK_ROW_LENGTH),ue=ot.getParameter(P.UNPACK_IMAGE_HEIGHT),Mi=ot.getParameter(P.UNPACK_SKIP_PIXELS),Ge=ot.getParameter(P.UNPACK_SKIP_ROWS),Or=ot.getParameter(P.UNPACK_SKIP_IMAGES);ot.pixelStorei(P.UNPACK_ROW_LENGTH,_e.width),ot.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e.height),ot.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),ot.pixelStorei(P.UNPACK_SKIP_ROWS,Vt),ot.pixelStorei(P.UNPACK_SKIP_IMAGES,se);let si=v.isDataArrayTexture||v.isData3DTexture,bi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let le=Bt.get(v),Oe=Bt.get(I),mn=Bt.get(le.__renderTarget),ve=Bt.get(Oe.__renderTarget);ot.bindFramebuffer(P.READ_FRAMEBUFFER,mn.__webglFramebuffer),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Pe=0;Pe<Mt;Pe++)si&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.get(v).__webglTexture,G,se+Pe),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.get(I).__webglTexture,ft,Ee+Pe)),P.blitFramebuffer(Nt,Vt,Nt+Rt,Vt+pt,It,te,It+Rt,te+pt,P.DEPTH_BUFFER_BIT,P.NEAREST);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Bt.has(v)){let le=Bt.get(v),Oe=Bt.get(I);ot.bindFramebuffer(P.READ_FRAMEBUFFER,k),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,V);for(let mn=0;mn<Mt;mn++)si?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,le.__webglTexture,G,se+mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,le.__webglTexture,G),bi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.__webglTexture,ft,Ee+mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Oe.__webglTexture,ft),G!==0?P.blitFramebuffer(Nt,Vt,Nt+Rt,Vt+pt,It,te,It+Rt,te+pt,P.COLOR_BUFFER_BIT,P.NEAREST):bi?P.copyTexSubImage3D(Ct,ft,It,te,Ee+mn,Nt,Vt,Rt,pt):P.copyTexSubImage2D(Ct,ft,It,te,Nt,Vt,Rt,pt);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else bi?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Ct,ft,It,te,Ee,Rt,pt,Mt,ge,Be,_e.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Ct,ft,It,te,Ee,_e.width,_e.height,Mt,ge,_e.data):P.texSubImage3D(Ct,ft,It,te,Ee,Rt,pt,Mt,ge,Be,_e):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ft,It,te,Rt,pt,ge,Be,_e.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ft,It,te,_e.width,_e.height,ge,_e.data):P.texSubImage2D(P.TEXTURE_2D,ft,It,te,Rt,pt,ge,Be,_e);ot.pixelStorei(P.UNPACK_ROW_LENGTH,Xe),ot.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue),ot.pixelStorei(P.UNPACK_SKIP_PIXELS,Mi),ot.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),ot.pixelStorei(P.UNPACK_SKIP_IMAGES,Or),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Ct),ot.unbindTexture()},this.initRenderTarget=function(v){Bt.get(v).__webglFramebuffer===void 0&&Ht.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ht.setTextureCube(v,0):v.isData3DTexture?Ht.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ht.setTexture2DArray(v,0):Ht.setTexture2D(v,0),ot.unbindTexture()},this.resetState=function(){$=0,z=0,j=null,ot.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Tn={R:.6204032394013997,ru:[[25.252,-23.265,"USA"],[24.715,-22.335,"USA"],[25.79,-22.335,"USA"],[23.103,-21.404,"USA"],[24.178,-21.404,"USA"],[25.252,-21.404,"USA"],[26.327,-21.404,"USA"],[22.566,-20.473,"USA"],[23.641,-20.473,"USA"],[24.715,-20.473,"USA"],[25.79,-20.473,"USA"],[26.864,-20.473,"USA"],[23.103,-19.543,"USA"],[24.178,-19.543,"USA"],[25.252,-19.543,"USA"],[26.327,-19.543,"USA"],[27.402,-19.543,"USA"],[28.476,-19.543,"USA"],[22.566,-18.612,"USA"],[23.641,-18.612,"USA"],[24.715,-18.612,"USA"],[25.79,-18.612,"USA"],[26.864,-18.612,"USA"],[27.939,-18.612,"USA"],[-22.029,-17.681,"IND"],[22.029,-17.681,"USA"],[23.103,-17.681,"USA"],[24.178,-17.681,"USA"],[25.252,-17.681,"USA"],[26.327,-17.681,"USA"],[27.402,-17.681,"USA"],[28.476,-17.681,"USA"],[21.491,-16.751,"USA"],[22.566,-16.751,"USA"],[23.641,-16.751,"USA"],[24.715,-16.751,"USA"],[25.79,-16.751,"USA"],[26.864,-16.751,"USA"],[27.939,-16.751,"USA"],[29.013,-16.751,"USA"],[-26.327,-15.82,"ARG"],[18.805,-15.82,"USA"],[19.88,-15.82,"USA"],[20.954,-15.82,"USA"],[22.029,-15.82,"USA"],[23.103,-15.82,"USA"],[24.178,-15.82,"USA"],[25.252,-15.82,"USA"],[26.327,-15.82,"USA"],[27.402,-15.82,"USA"],[28.476,-15.82,"USA"],[29.551,-15.82,"USA"],[-30.088,-14.89,"ARG"],[-26.864,-14.89,"ARG"],[18.268,-14.89,"USA"],[19.342,-14.89,"USA"],[20.417,-14.89,"USA"],[21.491,-14.89,"USA"],[22.566,-14.89,"USA"],[23.641,-14.89,"USA"],[24.715,-14.89,"USA"],[25.79,-14.89,"USA"],[26.864,-14.89,"USA"],[27.939,-14.89,"USA"],[29.013,-14.89,"USA"],[-32.774,-13.959,"ARG"],[-31.7,-13.959,"ARG"],[-30.625,-13.959,"ARG"],[-29.551,-13.959,"ARG"],[-28.476,-13.959,"ARG"],[-27.402,-13.959,"ARG"],[-26.327,-13.959,"ARG"],[15.581,-13.959,"USA"],[16.656,-13.959,"USA"],[17.73,-13.959,"USA"],[18.805,-13.959,"USA"],[19.88,-13.959,"USA"],[20.954,-13.959,"USA"],[22.029,-13.959,"USA"],[23.103,-13.959,"USA"],[24.178,-13.959,"USA"],[25.252,-13.959,"USA"],[26.327,-13.959,"USA"],[28.476,-13.959,"USA"],[-33.312,-13.028,"ARG"],[-32.237,-13.028,"ARG"],[-31.163,-13.028,"ARG"],[-30.088,-13.028,"ARG"],[-29.013,-13.028,"ARG"],[-27.939,-13.028,"ARG"],[-26.864,-13.028,"ARG"],[-25.79,-13.028,"ARG"],[1.075,-13.028,"USA"],[2.149,-13.028,"USA"],[13.969,-13.028,"USA"],[15.044,-13.028,"USA"],[16.119,-13.028,"USA"],[17.193,-13.028,"USA"],[18.268,-13.028,"USA"],[19.342,-13.028,"USA"],[20.417,-13.028,"USA"],[21.491,-13.028,"USA"],[22.566,-13.028,"USA"],[23.641,-13.028,"USA"],[24.715,-13.028,"USA"],[25.79,-13.028,"USA"],[-33.849,-12.098,"ARG"],[-32.774,-12.098,"ARG"],[-31.7,-12.098,"ARG"],[-30.625,-12.098,"ARG"],[-29.551,-12.098,"ARG"],[-28.476,-12.098,"ARG"],[-27.402,-12.098,"ARG"],[-26.327,-12.098,"ARG"],[-25.252,-12.098,"ARG"],[-24.178,-12.098,"ARG"],[-23.103,-12.098,"IND"],[-22.029,-12.098,"IND"],[-1.612,-12.098,"USA"],[-.537,-12.098,"USA"],[.537,-12.098,"USA"],[1.612,-12.098,"USA"],[14.507,-12.098,"USA"],[15.581,-12.098,"USA"],[16.656,-12.098,"USA"],[17.73,-12.098,"USA"],[18.805,-12.098,"USA"],[19.88,-12.098,"USA"],[20.954,-12.098,"USA"],[22.029,-12.098,"USA"],[23.103,-12.098,"USA"],[24.178,-12.098,"USA"],[25.252,-12.098,"USA"],[26.327,-12.098,"USA"],[-34.386,-11.167,"ARG"],[-33.312,-11.167,"ARG"],[-32.237,-11.167,"ARG"],[-31.163,-11.167,"ARG"],[-30.088,-11.167,"ARG"],[-29.013,-11.167,"ARG"],[-27.939,-11.167,"ARG"],[-26.864,-11.167,"ARG"],[-25.79,-11.167,"ARG"],[-24.715,-11.167,"ARG"],[-23.641,-11.167,"IND"],[-22.566,-11.167,"IND"],[-21.491,-11.167,"IND"],[-20.417,-11.167,"IND"],[-19.342,-11.167,"IND"],[-18.268,-11.167,"IND"],[-3.224,-11.167,"IND"],[-2.149,-11.167,"USA"],[-1.075,-11.167,"USA"],[0,-11.167,"USA"],[1.075,-11.167,"USA"],[13.969,-11.167,"USA"],[15.044,-11.167,"USA"],[16.119,-11.167,"USA"],[17.193,-11.167,"USA"],[18.268,-11.167,"USA"],[19.342,-11.167,"USA"],[20.417,-11.167,"USA"],[21.491,-11.167,"USA"],[22.566,-11.167,"USA"],[23.641,-11.167,"USA"],[24.715,-11.167,"USA"],[-34.924,-10.237,"ARG"],[-33.849,-10.237,"ARG"],[-32.774,-10.237,"ARG"],[-31.7,-10.237,"ARG"],[-30.625,-10.237,"ARG"],[-29.551,-10.237,"ARG"],[-28.476,-10.237,"ARG"],[-27.402,-10.237,"ARG"],[-26.327,-10.237,"ARG"],[-25.252,-10.237,"ARG"],[-24.178,-10.237,"ARG"],[-23.103,-10.237,"IND"],[-22.029,-10.237,"IND"],[-20.954,-10.237,"IND"],[-19.88,-10.237,"IND"],[-18.805,-10.237,"IND"],[-17.73,-10.237,"IND"],[-4.836,-10.237,"IND"],[-3.761,-10.237,"IND"],[-2.686,-10.237,"USA"],[-1.612,-10.237,"USA"],[-.537,-10.237,"USA"],[.537,-10.237,"USA"],[4.836,-10.237,"USA"],[8.059,-10.237,"USA"],[12.358,-10.237,"USA"],[13.432,-10.237,"USA"],[14.507,-10.237,"USA"],[15.581,-10.237,"USA"],[16.656,-10.237,"USA"],[17.73,-10.237,"USA"],[18.805,-10.237,"USA"],[19.88,-10.237,"USA"],[20.954,-10.237,"USA"],[22.029,-10.237,"USA"],[23.103,-10.237,"USA"],[24.178,-10.237,"USA"],[-35.461,-9.306,"ARG"],[-34.386,-9.306,"ARG"],[-33.312,-9.306,"ARG"],[-32.237,-9.306,"ARG"],[-31.163,-9.306,"ARG"],[-30.088,-9.306,"ARG"],[-29.013,-9.306,"ARG"],[-27.939,-9.306,"ARG"],[-26.864,-9.306,"ARG"],[-25.79,-9.306,"ARG"],[-24.715,-9.306,"ARG"],[-23.641,-9.306,"IND"],[-22.566,-9.306,"IND"],[-21.491,-9.306,"IND"],[-20.417,-9.306,"IND"],[-19.342,-9.306,"IND"],[-18.268,-9.306,"IND"],[-17.193,-9.306,"IND"],[-16.119,-9.306,"IND"],[-15.044,-9.306,"IND"],[-13.969,-9.306,"IND"],[-5.373,-9.306,"IND"],[-4.298,-9.306,"IND"],[-3.224,-9.306,"IND"],[-2.149,-9.306,"USA"],[-1.075,-9.306,"USA"],[0,-9.306,"USA"],[1.075,-9.306,"USA"],[2.149,-9.306,"USA"],[3.224,-9.306,"USA"],[4.298,-9.306,"USA"],[5.373,-9.306,"USA"],[6.447,-9.306,"USA"],[7.522,-9.306,"USA"],[8.597,-9.306,"USA"],[9.671,-9.306,"USA"],[10.746,-9.306,"USA"],[11.82,-9.306,"USA"],[12.895,-9.306,"USA"],[13.969,-9.306,"USA"],[15.044,-9.306,"USA"],[16.119,-9.306,"USA"],[17.193,-9.306,"USA"],[18.268,-9.306,"USA"],[19.342,-9.306,"USA"],[20.417,-9.306,"USA"],[21.491,-9.306,"USA"],[22.566,-9.306,"USA"],[23.641,-9.306,"USA"],[24.715,-9.306,"USA"],[-35.998,-8.375,"ARG"],[-34.924,-8.375,"ARG"],[-33.849,-8.375,"ARG"],[-32.774,-8.375,"ARG"],[-31.7,-8.375,"ARG"],[-30.625,-8.375,"ARG"],[-29.551,-8.375,"ARG"],[-28.476,-8.375,"ARG"],[-27.402,-8.375,"ARG"],[-26.327,-8.375,"ARG"],[-25.252,-8.375,"ARG"],[-24.178,-8.375,"IND"],[-23.103,-8.375,"IND"],[-22.029,-8.375,"IND"],[-20.954,-8.375,"IND"],[-19.88,-8.375,"IND"],[-18.805,-8.375,"IND"],[-17.73,-8.375,"IND"],[-16.656,-8.375,"IND"],[-15.581,-8.375,"IND"],[-14.507,-8.375,"IND"],[-8.059,-8.375,"IND"],[-6.985,-8.375,"IND"],[-4.836,-8.375,"IND"],[-3.761,-8.375,"IND"],[-2.686,-8.375,"USA"],[-1.612,-8.375,"USA"],[-.537,-8.375,"USA"],[.537,-8.375,"USA"],[1.612,-8.375,"USA"],[2.686,-8.375,"USA"],[3.761,-8.375,"USA"],[4.836,-8.375,"USA"],[5.91,-8.375,"USA"],[6.985,-8.375,"USA"],[8.059,-8.375,"USA"],[9.134,-8.375,"USA"],[10.208,-8.375,"USA"],[11.283,-8.375,"USA"],[12.358,-8.375,"USA"],[13.432,-8.375,"USA"],[14.507,-8.375,"USA"],[15.581,-8.375,"USA"],[16.656,-8.375,"USA"],[17.73,-8.375,"USA"],[18.805,-8.375,"USA"],[19.88,-8.375,"USA"],[20.954,-8.375,"USA"],[22.029,-8.375,"USA"],[23.103,-8.375,"USA"],[24.178,-8.375,"USA"],[25.252,-8.375,"USA"],[30.625,-8.375,"USA"],[-36.535,-7.445,"ARG"],[-35.461,-7.445,"ARG"],[-34.386,-7.445,"ARG"],[-33.312,-7.445,"ARG"],[-32.237,-7.445,"ARG"],[-31.163,-7.445,"ARG"],[-30.088,-7.445,"ARG"],[-29.013,-7.445,"ARG"],[-27.939,-7.445,"ARG"],[-26.864,-7.445,"ARG"],[-25.79,-7.445,"ARG"],[-24.715,-7.445,"IND"],[-23.641,-7.445,"IND"],[-22.566,-7.445,"IND"],[-21.491,-7.445,"IND"],[-20.417,-7.445,"IND"],[-19.342,-7.445,"IND"],[-18.268,-7.445,"IND"],[-17.193,-7.445,"IND"],[-16.119,-7.445,"IND"],[-15.044,-7.445,"IND"],[-13.969,-7.445,"IND"],[-8.597,-7.445,"IND"],[-7.522,-7.445,"IND"],[-6.447,-7.445,"IND"],[-5.373,-7.445,"IND"],[-4.298,-7.445,"IND"],[-3.224,-7.445,"USA"],[-2.149,-7.445,"USA"],[-1.075,-7.445,"USA"],[0,-7.445,"USA"],[1.075,-7.445,"USA"],[2.149,-7.445,"USA"],[3.224,-7.445,"USA"],[4.298,-7.445,"USA"],[5.373,-7.445,"USA"],[6.447,-7.445,"USA"],[7.522,-7.445,"USA"],[8.597,-7.445,"USA"],[9.671,-7.445,"USA"],[10.746,-7.445,"USA"],[11.82,-7.445,"USA"],[12.895,-7.445,"USA"],[13.969,-7.445,"USA"],[15.044,-7.445,"USA"],[16.119,-7.445,"USA"],[17.193,-7.445,"USA"],[18.268,-7.445,"USA"],[19.342,-7.445,"USA"],[20.417,-7.445,"USA"],[21.491,-7.445,"USA"],[22.566,-7.445,"USA"],[23.641,-7.445,"USA"],[24.715,-7.445,"USA"],[25.79,-7.445,"USA"],[31.163,-7.445,"USA"],[-37.073,-6.514,"ARG"],[-35.998,-6.514,"ARG"],[-34.924,-6.514,"ARG"],[-33.849,-6.514,"ARG"],[-32.774,-6.514,"ARG"],[-31.7,-6.514,"ARG"],[-30.625,-6.514,"ARG"],[-29.551,-6.514,"ARG"],[-28.476,-6.514,"ARG"],[-27.402,-6.514,"ARG"],[-26.327,-6.514,"ARG"],[-25.252,-6.514,"ARG"],[-24.178,-6.514,"IND"],[-23.103,-6.514,"IND"],[-22.029,-6.514,"IND"],[-20.954,-6.514,"IND"],[-19.88,-6.514,"IND"],[-18.805,-6.514,"IND"],[-17.73,-6.514,"IND"],[-16.656,-6.514,"IND"],[-15.581,-6.514,"IND"],[-14.507,-6.514,"IND"],[-13.432,-6.514,"IND"],[-8.059,-6.514,"IND"],[-6.985,-6.514,"IND"],[-5.91,-6.514,"IND"],[-4.836,-6.514,"IND"],[-3.761,-6.514,"IND"],[-2.686,-6.514,"USA"],[-1.612,-6.514,"USA"],[-.537,-6.514,"USA"],[.537,-6.514,"USA"],[1.612,-6.514,"USA"],[2.686,-6.514,"USA"],[3.761,-6.514,"USA"],[4.836,-6.514,"USA"],[5.91,-6.514,"USA"],[6.985,-6.514,"USA"],[8.059,-6.514,"USA"],[9.134,-6.514,"USA"],[10.208,-6.514,"USA"],[11.283,-6.514,"USA"],[12.358,-6.514,"USA"],[13.432,-6.514,"USA"],[14.507,-6.514,"USA"],[15.581,-6.514,"USA"],[16.656,-6.514,"USA"],[17.73,-6.514,"USA"],[18.805,-6.514,"USA"],[19.88,-6.514,"USA"],[20.954,-6.514,"USA"],[22.029,-6.514,"USA"],[23.103,-6.514,"USA"],[24.178,-6.514,"USA"],[31.7,-6.514,"USA"],[-36.535,-5.584,"ARG"],[-35.461,-5.584,"ARG"],[-34.386,-5.584,"ARG"],[-33.312,-5.584,"ARG"],[-32.237,-5.584,"ARG"],[-31.163,-5.584,"ARG"],[-30.088,-5.584,"ARG"],[-29.013,-5.584,"ARG"],[-27.939,-5.584,"ARG"],[-26.864,-5.584,"ARG"],[-25.79,-5.584,"ARG"],[-24.715,-5.584,"IND"],[-23.641,-5.584,"IND"],[-22.566,-5.584,"IND"],[-21.491,-5.584,"IND"],[-20.417,-5.584,"IND"],[-19.342,-5.584,"COL"],[-18.268,-5.584,"IND"],[-17.193,-5.584,"IND"],[-16.119,-5.584,"IND"],[-15.044,-5.584,"IND"],[-13.969,-5.584,"IND"],[-9.671,-5.584,"IND"],[-7.522,-5.584,"IND"],[-6.447,-5.584,"IND"],[-5.373,-5.584,"IND"],[-4.298,-5.584,"IND"],[-3.224,-5.584,"USA"],[-2.149,-5.584,"USA"],[-1.075,-5.584,"USA"],[0,-5.584,"USA"],[1.075,-5.584,"USA"],[2.149,-5.584,"USA"],[3.224,-5.584,"USA"],[4.298,-5.584,"USA"],[5.373,-5.584,"USA"],[6.447,-5.584,"USA"],[7.522,-5.584,"USA"],[8.597,-5.584,"USA"],[9.671,-5.584,"USA"],[10.746,-5.584,"USA"],[11.82,-5.584,"USA"],[12.895,-5.584,"USA"],[13.969,-5.584,"USA"],[15.044,-5.584,"USA"],[16.119,-5.584,"USA"],[17.193,-5.584,"USA"],[18.268,-5.584,"USA"],[19.342,-5.584,"USA"],[20.417,-5.584,"USA"],[21.491,-5.584,"USA"],[22.566,-5.584,"USA"],[23.641,-5.584,"USA"],[32.237,-5.584,"USA"],[-35.998,-4.653,"ARG"],[-34.924,-4.653,"ARG"],[-33.849,-4.653,"ARG"],[-32.774,-4.653,"ARG"],[-31.7,-4.653,"ARG"],[-30.625,-4.653,"ARG"],[-29.551,-4.653,"ARG"],[-28.476,-4.653,"ARG"],[-27.402,-4.653,"ARG"],[-26.327,-4.653,"ARG"],[-25.252,-4.653,"IND"],[-24.178,-4.653,"IND"],[-23.103,-4.653,"COL"],[-22.029,-4.653,"COL"],[-20.954,-4.653,"COL"],[-19.88,-4.653,"COL"],[-18.805,-4.653,"COL"],[-17.73,-4.653,"COL"],[-16.656,-4.653,"COL"],[-15.581,-4.653,"IND"],[-14.507,-4.653,"IND"],[-13.432,-4.653,"IND"],[-10.208,-4.653,"IND"],[-9.134,-4.653,"IND"],[-8.059,-4.653,"IND"],[-6.985,-4.653,"IND"],[-5.91,-4.653,"IND"],[-4.836,-4.653,"IND"],[-3.761,-4.653,"USA"],[-2.686,-4.653,"USA"],[-1.612,-4.653,"USA"],[-.537,-4.653,"USA"],[.537,-4.653,"USA"],[1.612,-4.653,"USA"],[2.686,-4.653,"USA"],[3.761,-4.653,"USA"],[4.836,-4.653,"USA"],[5.91,-4.653,"USA"],[6.985,-4.653,"USA"],[8.059,-4.653,"USA"],[9.134,-4.653,"USA"],[10.208,-4.653,"USA"],[11.283,-4.653,"USA"],[12.358,-4.653,"USA"],[13.432,-4.653,"USA"],[14.507,-4.653,"USA"],[15.581,-4.653,"USA"],[16.656,-4.653,"USA"],[17.73,-4.653,"USA"],[18.805,-4.653,"USA"],[19.88,-4.653,"USA"],[20.954,-4.653,"USA"],[22.029,-4.653,"USA"],[32.774,-4.653,"USA"],[-36.535,-3.722,"ARG"],[-35.461,-3.722,"ARG"],[-34.386,-3.722,"ARG"],[-33.312,-3.722,"ARG"],[-32.237,-3.722,"ARG"],[-31.163,-3.722,"ARG"],[-30.088,-3.722,"ARG"],[-29.013,-3.722,"ARG"],[-27.939,-3.722,"ARG"],[-26.864,-3.722,"ARG"],[-25.79,-3.722,"IND"],[-24.715,-3.722,"IND"],[-23.641,-3.722,"COL"],[-22.566,-3.722,"COL"],[-21.491,-3.722,"COL"],[-20.417,-3.722,"COL"],[-19.342,-3.722,"COL"],[-18.268,-3.722,"COL"],[-17.193,-3.722,"COL"],[-16.119,-3.722,"COL"],[-15.044,-3.722,"IND"],[-13.969,-3.722,"IND"],[-12.895,-3.722,"IND"],[-11.82,-3.722,"IND"],[-10.746,-3.722,"IND"],[-9.671,-3.722,"IND"],[-8.597,-3.722,"IND"],[-7.522,-3.722,"IND"],[-6.447,-3.722,"IND"],[-5.373,-3.722,"IND"],[-4.298,-3.722,"USA"],[-3.224,-3.722,"USA"],[-2.149,-3.722,"USA"],[-1.075,-3.722,"USA"],[0,-3.722,"USA"],[1.075,-3.722,"USA"],[2.149,-3.722,"USA"],[3.224,-3.722,"USA"],[4.298,-3.722,"USA"],[5.373,-3.722,"USA"],[6.447,-3.722,"USA"],[7.522,-3.722,"USA"],[8.597,-3.722,"USA"],[9.671,-3.722,"USA"],[10.746,-3.722,"USA"],[11.82,-3.722,"USA"],[12.895,-3.722,"USA"],[13.969,-3.722,"USA"],[15.044,-3.722,"USA"],[16.119,-3.722,"USA"],[17.193,-3.722,"USA"],[18.268,-3.722,"USA"],[19.342,-3.722,"USA"],[20.417,-3.722,"USA"],[21.491,-3.722,"USA"],[-35.998,-2.792,"ARG"],[-34.924,-2.792,"ARG"],[-33.849,-2.792,"ARG"],[-32.774,-2.792,"ARG"],[-31.7,-2.792,"ARG"],[-30.625,-2.792,"ARG"],[-29.551,-2.792,"ARG"],[-28.476,-2.792,"ARG"],[-27.402,-2.792,"ARG"],[-26.327,-2.792,"ARG"],[-25.252,-2.792,"COL"],[-24.178,-2.792,"COL"],[-23.103,-2.792,"COL"],[-22.029,-2.792,"COL"],[-20.954,-2.792,"COL"],[-19.88,-2.792,"COL"],[-18.805,-2.792,"COL"],[-17.73,-2.792,"COL"],[-16.656,-2.792,"COL"],[-15.581,-2.792,"COL"],[-14.507,-2.792,"IND"],[-13.432,-2.792,"IND"],[-12.358,-2.792,"IND"],[-11.283,-2.792,"IND"],[-10.208,-2.792,"IND"],[-9.134,-2.792,"IND"],[-8.059,-2.792,"IND"],[-6.985,-2.792,"IND"],[-5.91,-2.792,"IND"],[-4.836,-2.792,"IND"],[-3.761,-2.792,"USA"],[-2.686,-2.792,"USA"],[-1.612,-2.792,"USA"],[-.537,-2.792,"USA"],[.537,-2.792,"USA"],[1.612,-2.792,"USA"],[2.686,-2.792,"USA"],[3.761,-2.792,"USA"],[4.836,-2.792,"USA"],[5.91,-2.792,"USA"],[6.985,-2.792,"USA"],[8.059,-2.792,"USA"],[9.134,-2.792,"USA"],[10.208,-2.792,"USA"],[11.283,-2.792,"USA"],[12.358,-2.792,"USA"],[13.432,-2.792,"USA"],[14.507,-2.792,"USA"],[15.581,-2.792,"USA"],[16.656,-2.792,"USA"],[17.73,-2.792,"USA"],[18.805,-2.792,"USA"],[19.88,-2.792,"USA"],[20.954,-2.792,"USA"],[-36.535,-1.861,"ARG"],[-35.461,-1.861,"ARG"],[-34.386,-1.861,"ARG"],[-33.312,-1.861,"ARG"],[-32.237,-1.861,"ARG"],[-31.163,-1.861,"ARG"],[-30.088,-1.861,"ARG"],[-29.013,-1.861,"ARG"],[-27.939,-1.861,"ARG"],[-26.864,-1.861,"ARG"],[-25.79,-1.861,"COL"],[-24.715,-1.861,"COL"],[-23.641,-1.861,"COL"],[-22.566,-1.861,"COL"],[-21.491,-1.861,"COL"],[-20.417,-1.861,"COL"],[-19.342,-1.861,"COL"],[-18.268,-1.861,"COL"],[-17.193,-1.861,"COL"],[-16.119,-1.861,"COL"],[-15.044,-1.861,"COL"],[-13.969,-1.861,"IND"],[-12.895,-1.861,"IND"],[-11.82,-1.861,"IND"],[-10.746,-1.861,"IND"],[-9.671,-1.861,"IND"],[-8.597,-1.861,"IND"],[-7.522,-1.861,"IND"],[-6.447,-1.861,"IND"],[-5.373,-1.861,"IND"],[-4.298,-1.861,"USA"],[-3.224,-1.861,"USA"],[-2.149,-1.861,"USA"],[-1.075,-1.861,"USA"],[0,-1.861,"USA"],[1.075,-1.861,"USA"],[2.149,-1.861,"USA"],[3.224,-1.861,"USA"],[4.298,-1.861,"USA"],[5.373,-1.861,"USA"],[6.447,-1.861,"USA"],[7.522,-1.861,"USA"],[8.597,-1.861,"USA"],[9.671,-1.861,"USA"],[10.746,-1.861,"USA"],[11.82,-1.861,"USA"],[12.895,-1.861,"USA"],[13.969,-1.861,"USA"],[15.044,-1.861,"USA"],[16.119,-1.861,"USA"],[17.193,-1.861,"USA"],[18.268,-1.861,"USA"],[19.342,-1.861,"USA"],[20.417,-1.861,"USA"],[-39.222,-.931,"ARG"],[-38.147,-.931,"ARG"],[-37.073,-.931,"ARG"],[-35.998,-.931,"ARG"],[-34.924,-.931,"ARG"],[-33.849,-.931,"ARG"],[-32.774,-.931,"ARG"],[-31.7,-.931,"ARG"],[-30.625,-.931,"ARG"],[-29.551,-.931,"ARG"],[-28.476,-.931,"ARG"],[-27.402,-.931,"ARG"],[-26.327,-.931,"COL"],[-25.252,-.931,"COL"],[-24.178,-.931,"COL"],[-23.103,-.931,"COL"],[-22.029,-.931,"COL"],[-20.954,-.931,"COL"],[-19.88,-.931,"COL"],[-18.805,-.931,"COL"],[-17.73,-.931,"COL"],[-16.656,-.931,"COL"],[-15.581,-.931,"COL"],[-14.507,-.931,"COL"],[-13.432,-.931,"IND"],[-12.358,-.931,"IND"],[-11.283,-.931,"IND"],[-10.208,-.931,"IND"],[-9.134,-.931,"IND"],[-8.059,-.931,"IND"],[-6.985,-.931,"IND"],[-5.91,-.931,"IND"],[-4.836,-.931,"USA"],[-3.761,-.931,"USA"],[-2.686,-.931,"USA"],[-1.612,-.931,"USA"],[-.537,-.931,"USA"],[.537,-.931,"USA"],[1.612,-.931,"USA"],[2.686,-.931,"USA"],[3.761,-.931,"USA"],[4.836,-.931,"USA"],[5.91,-.931,"USA"],[6.985,-.931,"USA"],[8.059,-.931,"USA"],[9.134,-.931,"USA"],[10.208,-.931,"USA"],[11.283,-.931,"USA"],[12.358,-.931,"USA"],[13.432,-.931,"USA"],[14.507,-.931,"USA"],[15.581,-.931,"USA"],[16.656,-.931,"USA"],[17.73,-.931,"USA"],[18.805,-.931,"USA"],[19.88,-.931,"USA"],[20.954,-.931,"USA"],[-40.834,0,"ARG"],[-39.759,0,"ARG"],[-38.685,0,"ARG"],[-37.61,0,"ARG"],[-36.535,0,"ARG"],[-35.461,0,"ARG"],[-32.237,0,"ARG"],[-31.163,0,"ARG"],[-30.088,0,"ARG"],[-29.013,0,"ARG"],[-27.939,0,"ARG"],[-26.864,0,"ARG"],[-25.79,0,"COL"],[-24.715,0,"COL"],[-23.641,0,"COL"],[-22.566,0,"COL"],[-21.491,0,"COL"],[-20.417,0,"COL"],[-19.342,0,"COL"],[-18.268,0,"COL"],[-17.193,0,"COL"],[-16.119,0,"COL"],[-15.044,0,"COL"],[-13.969,0,"COL"],[-12.895,0,"IND"],[-11.82,0,"IND"],[-10.746,0,"IND"],[-9.671,0,"IND"],[-8.597,0,"IND"],[-7.522,0,"IND"],[-6.447,0,"IND"],[-5.373,0,"IND"],[-4.298,0,"USA"],[-3.224,0,"USA"],[-2.149,0,"USA"],[-1.075,0,"USA"],[0,0,"USA"],[1.075,0,"USA"],[2.149,0,"USA"],[3.224,0,"USA"],[4.298,0,"USA"],[5.373,0,"USA"],[6.447,0,"USA"],[7.522,0,"USA"],[8.597,0,"USA"],[9.671,0,"USA"],[10.746,0,"USA"],[11.82,0,"USA"],[12.895,0,"USA"],[13.969,0,"USA"],[15.044,0,"USA"],[16.119,0,"USA"],[17.193,0,"USA"],[18.268,0,"USA"],[19.342,0,"USA"],[20.417,0,"USA"],[-41.371,.931,"ARG"],[-40.296,.931,"ARG"],[-39.222,.931,"ARG"],[-38.147,.931,"ARG"],[-37.073,.931,"ARG"],[-35.998,.931,"ARG"],[-29.551,.931,"ARG"],[-28.476,.931,"ARG"],[-27.402,.931,"ARG"],[-26.327,.931,"COL"],[-25.252,.931,"COL"],[-24.178,.931,"COL"],[-23.103,.931,"COL"],[-22.029,.931,"COL"],[-20.954,.931,"COL"],[-19.88,.931,"COL"],[-18.805,.931,"COL"],[-17.73,.931,"COL"],[-16.656,.931,"COL"],[-15.581,.931,"COL"],[-14.507,.931,"COL"],[-13.432,.931,"IND"],[-12.358,.931,"IND"],[-11.283,.931,"IND"],[-10.208,.931,"IND"],[-9.134,.931,"IND"],[-8.059,.931,"IND"],[-6.985,.931,"IND"],[-5.91,.931,"IND"],[-4.836,.931,"USA"],[-3.761,.931,"USA"],[-2.686,.931,"USA"],[-1.612,.931,"USA"],[-.537,.931,"USA"],[.537,.931,"USA"],[1.612,.931,"USA"],[2.686,.931,"USA"],[3.761,.931,"USA"],[4.836,.931,"USA"],[5.91,.931,"USA"],[6.985,.931,"USA"],[8.059,.931,"USA"],[9.134,.931,"USA"],[10.208,.931,"USA"],[11.283,.931,"USA"],[12.358,.931,"USA"],[13.432,.931,"USA"],[14.507,.931,"USA"],[15.581,.931,"USA"],[16.656,.931,"USA"],[17.73,.931,"USA"],[18.805,.931,"USA"],[19.88,.931,"USA"],[20.954,.931,"USA"],[-40.834,1.861,"ARG"],[-39.759,1.861,"ARG"],[-38.685,1.861,"ARG"],[-37.61,1.861,"ARG"],[-36.535,1.861,"ARG"],[-29.013,1.861,"ARG"],[-27.939,1.861,"ARG"],[-26.864,1.861,"IND"],[-25.79,1.861,"COL"],[-24.715,1.861,"COL"],[-23.641,1.861,"COL"],[-22.566,1.861,"COL"],[-21.491,1.861,"COL"],[-20.417,1.861,"COL"],[-19.342,1.861,"COL"],[-18.268,1.861,"COL"],[-17.193,1.861,"COL"],[-16.119,1.861,"COL"],[-15.044,1.861,"COL"],[-13.969,1.861,"COL"],[-12.895,1.861,"IND"],[-11.82,1.861,"IND"],[-10.746,1.861,"IND"],[-9.671,1.861,"IND"],[-8.597,1.861,"IND"],[-7.522,1.861,"IND"],[-6.447,1.861,"IND"],[-5.373,1.861,"USA"],[-4.298,1.861,"USA"],[-3.224,1.861,"USA"],[-2.149,1.861,"USA"],[-1.075,1.861,"USA"],[0,1.861,"USA"],[1.075,1.861,"USA"],[2.149,1.861,"USA"],[3.224,1.861,"USA"],[4.298,1.861,"USA"],[5.373,1.861,"USA"],[6.447,1.861,"USA"],[7.522,1.861,"USA"],[8.597,1.861,"USA"],[9.671,1.861,"USA"],[10.746,1.861,"USA"],[11.82,1.861,"USA"],[12.895,1.861,"USA"],[13.969,1.861,"USA"],[15.044,1.861,"USA"],[16.119,1.861,"USA"],[17.193,1.861,"USA"],[18.268,1.861,"USA"],[19.342,1.861,"USA"],[20.417,1.861,"USA"],[-40.296,2.792,"ARG"],[-39.222,2.792,"ARG"],[-38.147,2.792,"ARG"],[-37.073,2.792,"ARG"],[-28.476,2.792,"ARG"],[-27.402,2.792,"IND"],[-26.327,2.792,"IND"],[-25.252,2.792,"COL"],[-24.178,2.792,"COL"],[-23.103,2.792,"COL"],[-22.029,2.792,"COL"],[-20.954,2.792,"COL"],[-19.88,2.792,"COL"],[-18.805,2.792,"COL"],[-17.73,2.792,"COL"],[-16.656,2.792,"COL"],[-15.581,2.792,"COL"],[-14.507,2.792,"COL"],[-13.432,2.792,"IND"],[-12.358,2.792,"IND"],[-11.283,2.792,"IND"],[-10.208,2.792,"IND"],[-9.134,2.792,"IND"],[-8.059,2.792,"IND"],[-6.985,2.792,"IND"],[-5.91,2.792,"USA"],[-4.836,2.792,"USA"],[-3.761,2.792,"USA"],[-2.686,2.792,"USA"],[-1.612,2.792,"USA"],[-.537,2.792,"USA"],[.537,2.792,"USA"],[1.612,2.792,"USA"],[2.686,2.792,"USA"],[3.761,2.792,"USA"],[4.836,2.792,"USA"],[5.91,2.792,"USA"],[6.985,2.792,"USA"],[8.059,2.792,"USA"],[9.134,2.792,"USA"],[10.208,2.792,"USA"],[11.283,2.792,"USA"],[12.358,2.792,"USA"],[13.432,2.792,"USA"],[14.507,2.792,"USA"],[15.581,2.792,"USA"],[16.656,2.792,"USA"],[17.73,2.792,"USA"],[18.805,2.792,"USA"],[19.88,2.792,"USA"],[-39.759,3.722,"ARG"],[-38.685,3.722,"ARG"],[-37.61,3.722,"ARG"],[-36.535,3.722,"ARG"],[-26.864,3.722,"IND"],[-25.79,3.722,"IND"],[-20.417,3.722,"COL"],[-19.342,3.722,"COL"],[-18.268,3.722,"COL"],[-17.193,3.722,"COL"],[-16.119,3.722,"COL"],[-15.044,3.722,"COL"],[-13.969,3.722,"IND"],[-12.895,3.722,"IND"],[-11.82,3.722,"IND"],[-10.746,3.722,"IND"],[-9.671,3.722,"IND"],[-8.597,3.722,"IND"],[-7.522,3.722,"IND"],[-6.447,3.722,"IND"],[-5.373,3.722,"USA"],[-4.298,3.722,"USA"],[-3.224,3.722,"USA"],[-2.149,3.722,"USA"],[-1.075,3.722,"USA"],[0,3.722,"USA"],[1.075,3.722,"USA"],[2.149,3.722,"USA"],[3.224,3.722,"USA"],[4.298,3.722,"USA"],[5.373,3.722,"USA"],[6.447,3.722,"USA"],[7.522,3.722,"USA"],[8.597,3.722,"USA"],[9.671,3.722,"USA"],[10.746,3.722,"USA"],[11.82,3.722,"USA"],[12.895,3.722,"USA"],[13.969,3.722,"USA"],[15.044,3.722,"USA"],[16.119,3.722,"USA"],[17.193,3.722,"USA"],[18.268,3.722,"USA"],[19.342,3.722,"USA"],[20.417,3.722,"USA"],[-39.222,4.653,"ARG"],[-26.327,4.653,"IND"],[-16.656,4.653,"COL"],[-15.581,4.653,"COL"],[-14.507,4.653,"IND"],[-13.432,4.653,"IND"],[-12.358,4.653,"IND"],[-11.283,4.653,"IND"],[-10.208,4.653,"IND"],[-9.134,4.653,"IND"],[-8.059,4.653,"IND"],[-6.985,4.653,"IND"],[-5.91,4.653,"USA"],[-4.836,4.653,"USA"],[-3.761,4.653,"USA"],[-2.686,4.653,"USA"],[-1.612,4.653,"USA"],[-.537,4.653,"USA"],[.537,4.653,"USA"],[1.612,4.653,"USA"],[2.686,4.653,"USA"],[3.761,4.653,"USA"],[4.836,4.653,"USA"],[5.91,4.653,"USA"],[6.985,4.653,"USA"],[8.059,4.653,"USA"],[9.134,4.653,"USA"],[10.208,4.653,"USA"],[11.283,4.653,"USA"],[12.358,4.653,"USA"],[13.432,4.653,"USA"],[14.507,4.653,"USA"],[15.581,4.653,"USA"],[16.656,4.653,"USA"],[17.73,4.653,"USA"],[18.805,4.653,"USA"],[19.88,4.653,"USA"],[20.954,4.653,"USA"],[-16.119,5.584,"IND"],[-15.044,5.584,"IND"],[-13.969,5.584,"IND"],[-12.895,5.584,"IND"],[-11.82,5.584,"IND"],[-10.746,5.584,"IND"],[-9.671,5.584,"IND"],[-8.597,5.584,"IND"],[-7.522,5.584,"IND"],[-6.447,5.584,"USA"],[-5.373,5.584,"USA"],[-4.298,5.584,"USA"],[-3.224,5.584,"USA"],[-2.149,5.584,"USA"],[-1.075,5.584,"USA"],[0,5.584,"USA"],[1.075,5.584,"USA"],[2.149,5.584,"USA"],[3.224,5.584,"USA"],[4.298,5.584,"USA"],[5.373,5.584,"USA"],[6.447,5.584,"USA"],[7.522,5.584,"USA"],[8.597,5.584,"USA"],[9.671,5.584,"USA"],[10.746,5.584,"USA"],[11.82,5.584,"USA"],[12.895,5.584,"USA"],[13.969,5.584,"USA"],[15.044,5.584,"USA"],[16.119,5.584,"USA"],[17.193,5.584,"USA"],[18.268,5.584,"USA"],[19.342,5.584,"USA"],[20.417,5.584,"USA"],[21.491,5.584,"USA"],[22.566,5.584,"USA"],[23.641,5.584,"USA"],[24.715,5.584,"USA"],[-16.656,6.514,"IND"],[-15.581,6.514,"IND"],[-14.507,6.514,"IND"],[-13.432,6.514,"IND"],[-12.358,6.514,"IND"],[-11.283,6.514,"IND"],[-10.208,6.514,"IND"],[-9.134,6.514,"IND"],[-8.059,6.514,"IND"],[-6.985,6.514,"IND"],[-5.91,6.514,"USA"],[-4.836,6.514,"USA"],[-3.761,6.514,"USA"],[-2.686,6.514,"USA"],[-1.612,6.514,"USA"],[-.537,6.514,"USA"],[.537,6.514,"USA"],[1.612,6.514,"USA"],[2.686,6.514,"USA"],[3.761,6.514,"USA"],[4.836,6.514,"USA"],[5.91,6.514,"USA"],[6.985,6.514,"USA"],[8.059,6.514,"USA"],[9.134,6.514,"USA"],[10.208,6.514,"USA"],[11.283,6.514,"USA"],[12.358,6.514,"USA"],[13.432,6.514,"USA"],[14.507,6.514,"USA"],[15.581,6.514,"USA"],[16.656,6.514,"USA"],[17.73,6.514,"USA"],[18.805,6.514,"USA"],[19.88,6.514,"USA"],[20.954,6.514,"USA"],[22.029,6.514,"USA"],[23.103,6.514,"USA"],[24.178,6.514,"USA"],[25.252,6.514,"USA"],[-13.969,7.445,"IND"],[-12.895,7.445,"IND"],[-11.82,7.445,"IND"],[-10.746,7.445,"IND"],[-9.671,7.445,"IND"],[-8.597,7.445,"IND"],[-7.522,7.445,"IND"],[-6.447,7.445,"USA"],[-5.373,7.445,"USA"],[-4.298,7.445,"USA"],[-3.224,7.445,"USA"],[-2.149,7.445,"USA"],[-1.075,7.445,"USA"],[0,7.445,"USA"],[1.075,7.445,"USA"],[2.149,7.445,"USA"],[3.224,7.445,"USA"],[4.298,7.445,"USA"],[5.373,7.445,"USA"],[6.447,7.445,"USA"],[7.522,7.445,"USA"],[8.597,7.445,"USA"],[9.671,7.445,"USA"],[10.746,7.445,"USA"],[11.82,7.445,"USA"],[12.895,7.445,"USA"],[13.969,7.445,"USA"],[15.044,7.445,"USA"],[16.119,7.445,"USA"],[17.193,7.445,"USA"],[18.268,7.445,"USA"],[19.342,7.445,"USA"],[20.417,7.445,"USA"],[21.491,7.445,"USA"],[22.566,7.445,"USA"],[23.641,7.445,"USA"],[24.715,7.445,"USA"],[25.79,7.445,"USA"],[-13.432,8.375,"IND"],[-12.358,8.375,"IND"],[-11.283,8.375,"IND"],[-10.208,8.375,"IND"],[-9.134,8.375,"IND"],[-8.059,8.375,"IND"],[-6.985,8.375,"USA"],[-5.91,8.375,"USA"],[-4.836,8.375,"USA"],[-3.761,8.375,"USA"],[-2.686,8.375,"USA"],[-1.612,8.375,"USA"],[-.537,8.375,"USA"],[.537,8.375,"USA"],[1.612,8.375,"USA"],[2.686,8.375,"USA"],[3.761,8.375,"USA"],[4.836,8.375,"USA"],[5.91,8.375,"USA"],[6.985,8.375,"USA"],[8.059,8.375,"USA"],[9.134,8.375,"USA"],[10.208,8.375,"USA"],[11.283,8.375,"USA"],[12.358,8.375,"USA"],[13.432,8.375,"USA"],[18.805,8.375,"USA"],[19.88,8.375,"USA"],[20.954,8.375,"USA"],[22.029,8.375,"USA"],[23.103,8.375,"USA"],[24.178,8.375,"USA"],[25.252,8.375,"USA"],[26.327,8.375,"USA"],[-12.895,9.306,"IND"],[-11.82,9.306,"IND"],[-10.746,9.306,"IND"],[-9.671,9.306,"IND"],[-8.597,9.306,"IND"],[-7.522,9.306,"USA"],[-6.447,9.306,"USA"],[-5.373,9.306,"USA"],[-4.298,9.306,"USA"],[-3.224,9.306,"USA"],[-2.149,9.306,"USA"],[-1.075,9.306,"USA"],[0,9.306,"USA"],[1.075,9.306,"USA"],[2.149,9.306,"USA"],[3.224,9.306,"USA"],[4.298,9.306,"USA"],[5.373,9.306,"USA"],[6.447,9.306,"USA"],[7.522,9.306,"USA"],[8.597,9.306,"USA"],[9.671,9.306,"USA"],[10.746,9.306,"USA"],[11.82,9.306,"USA"],[12.895,9.306,"USA"],[19.342,9.306,"USA"],[20.417,9.306,"USA"],[21.491,9.306,"USA"],[22.566,9.306,"USA"],[23.641,9.306,"USA"],[24.715,9.306,"USA"],[25.79,9.306,"USA"],[-12.358,10.237,"IND"],[-11.283,10.237,"IND"],[-10.208,10.237,"IND"],[-9.134,10.237,"IND"],[-8.059,10.237,"IND"],[-6.985,10.237,"USA"],[-5.91,10.237,"USA"],[-4.836,10.237,"USA"],[-3.761,10.237,"USA"],[-2.686,10.237,"USA"],[-1.612,10.237,"USA"],[-.537,10.237,"USA"],[.537,10.237,"USA"],[1.612,10.237,"USA"],[2.686,10.237,"USA"],[3.761,10.237,"USA"],[4.836,10.237,"USA"],[5.91,10.237,"USA"],[6.985,10.237,"USA"],[8.059,10.237,"USA"],[9.134,10.237,"USA"],[10.208,10.237,"USA"],[11.283,10.237,"USA"],[12.358,10.237,"USA"],[19.88,10.237,"USA"],[20.954,10.237,"USA"],[22.029,10.237,"USA"],[23.103,10.237,"USA"],[26.327,10.237,"USA"],[-12.895,11.167,"IND"],[-11.82,11.167,"IND"],[-10.746,11.167,"IND"],[-9.671,11.167,"IND"],[-8.597,11.167,"IND"],[-7.522,11.167,"USA"],[-6.447,11.167,"USA"],[-5.373,11.167,"USA"],[-4.298,11.167,"USA"],[-3.224,11.167,"USA"],[-2.149,11.167,"USA"],[-1.075,11.167,"USA"],[0,11.167,"USA"],[1.075,11.167,"USA"],[2.149,11.167,"USA"],[3.224,11.167,"USA"],[4.298,11.167,"USA"],[5.373,11.167,"USA"],[6.447,11.167,"USA"],[7.522,11.167,"USA"],[8.597,11.167,"USA"],[9.671,11.167,"USA"],[10.746,11.167,"USA"],[11.82,11.167,"USA"],[12.895,11.167,"USA"],[26.864,11.167,"USA"],[-11.283,12.098,"IND"],[-10.208,12.098,"IND"],[-9.134,12.098,"IND"],[-8.059,12.098,"USA"],[-6.985,12.098,"USA"],[-5.91,12.098,"USA"],[-4.836,12.098,"USA"],[-3.761,12.098,"USA"],[-2.686,12.098,"USA"],[-1.612,12.098,"USA"],[-.537,12.098,"USA"],[.537,12.098,"USA"],[1.612,12.098,"USA"],[2.686,12.098,"USA"],[3.761,12.098,"USA"],[4.836,12.098,"USA"],[5.91,12.098,"USA"],[6.985,12.098,"USA"],[8.059,12.098,"USA"],[9.134,12.098,"USA"],[10.208,12.098,"USA"],[11.283,12.098,"USA"],[12.358,12.098,"USA"],[26.327,12.098,"USA"],[-9.671,13.028,"IND"],[-8.597,13.028,"IND"],[-7.522,13.028,"USA"],[-6.447,13.028,"USA"],[-5.373,13.028,"USA"],[-4.298,13.028,"USA"],[-3.224,13.028,"USA"],[-2.149,13.028,"USA"],[2.149,13.028,"USA"],[3.224,13.028,"USA"],[4.298,13.028,"USA"],[5.373,13.028,"USA"],[6.447,13.028,"USA"],[7.522,13.028,"USA"],[8.597,13.028,"USA"],[9.671,13.028,"USA"],[10.746,13.028,"USA"],[11.82,13.028,"USA"],[-9.134,13.959,"IND"],[-8.059,13.959,"USA"],[-2.686,13.959,"USA"],[2.686,13.959,"USA"],[3.761,13.959,"USA"],[4.836,13.959,"USA"],[5.91,13.959,"USA"],[6.985,13.959,"USA"],[8.059,13.959,"USA"],[26.327,13.959,"USA"],[25.79,14.89,"USA"],[25.252,15.82,"USA"],[27.402,-25.126,"USA"],[25.79,-24.196,"USA"],[26.864,-24.196,"USA"],[23.641,-22.335,"USA"],[-22.566,-18.612,"ARG"],[29.013,-18.612,"USA"],[-25.79,-16.751,"ARG"],[-22.566,-16.751,"IND"],[-22.029,-15.82,"IND"],[-29.013,-14.89,"ARG"],[-27.939,-14.89,"ARG"],[17.193,-14.89,"USA"],[-33.849,-13.959,"ARG"],[1.612,-13.959,"USA"],[14.507,-13.959,"USA"],[-34.386,-13.028,"ARG"],[-24.715,-13.028,"ARG"],[0,-13.028,"USA"],[-20.954,-12.098,"IND"],[-2.686,-12.098,"IND"],[13.432,-12.098,"USA"],[12.895,-11.167,"USA"],[25.79,-11.167,"USA"],[-16.656,-10.237,"IND"],[3.761,-10.237,"USA"],[5.91,-10.237,"USA"],[6.985,-10.237,"USA"],[9.134,-10.237,"USA"],[11.283,-10.237,"USA"],[25.252,-10.237,"USA"],[-7.522,-9.306,"IND"],[-13.432,-8.375,"IND"],[31.7,-8.375,"USA"],[-12.895,-7.445,"IND"],[-11.82,-7.445,"IND"],[32.237,-7.445,"USA"],[-12.358,-6.514,"IND"],[25.252,-6.514,"USA"],[32.774,-6.514,"USA"],[-37.073,-4.653,"ARG"],[-12.358,-4.653,"IND"],[-11.283,-4.653,"IND"],[23.103,-4.653,"USA"],[33.312,-3.722,"USA"],[-37.61,-1.861,"ARG"],[21.491,-1.861,"USA"],[-40.296,-.931,"ARG"],[-41.908,0,"ARG"],[-34.386,0,"ARG"],[-33.312,0,"ARG"],[21.491,0,"USA"],[-35.998,2.792,"ARG"],[20.954,2.792,"USA"],[-27.939,3.722,"ARG"],[-24.715,3.722,"COL"],[-21.491,3.722,"COL"],[-17.73,4.653,"COL"],[22.029,4.653,"USA"],[25.252,4.653,"USA"],[-39.759,5.584,"ARG"],[-17.193,5.584,"COL"],[25.79,5.584,"USA"],[-15.044,7.445,"IND"],[14.507,8.375,"USA"],[17.73,8.375,"USA"],[26.864,9.306,"USA"],[-13.432,10.237,"IND"],[24.178,10.237,"USA"],[25.252,10.237,"USA"],[22.566,11.167,"USA"],[25.79,11.167,"USA"],[-12.358,12.098,"IND"],[-10.746,13.028,"IND"],[-1.075,13.028,"USA"],[1.075,13.028,"USA"],[25.79,13.028,"USA"],[26.864,13.028,"USA"],[-6.985,13.959,"USA"],[-3.761,13.959,"USA"],[9.134,13.959,"USA"],[6.447,14.89,"USA"],[7.522,14.89,"USA"],[26.327,-25.126,"USA"],[24.178,-23.265,"USA"],[29.013,-20.473,"USA"],[21.491,-18.612,"USA"],[-24.178,-17.681,"ARG"],[20.954,-17.681,"USA"],[29.551,-17.681,"USA"],[-24.715,-16.751,"ARG"],[-21.491,-16.751,"IND"],[-27.402,-15.82,"ARG"],[17.73,-15.82,"USA"],[-32.237,-14.89,"ARG"],[29.551,-13.959,"USA"],[-22.566,-13.028,"IND"],[29.013,-13.028,"USA"],[2.686,-12.098,"USA"],[-35.461,-11.167,"ARG"],[8.597,-11.167,"USA"],[-35.998,-10.237,"ARG"],[-10.208,-10.237,"IND"],[-10.746,-9.306,"IND"],[30.088,-9.306,"USA"],[31.163,-9.306,"USA"],[-11.283,-8.375,"IND"],[-9.134,-8.375,"IND"],[30.088,-7.445,"USA"],[30.625,-6.514,"USA"],[-37.61,-5.584,"ARG"],[31.163,-5.584,"USA"],[33.312,-5.584,"USA"],[31.7,-4.653,"USA"],[22.566,-3.722,"USA"],[22.029,-2.792,"USA"],[-41.371,-.931,"ARG"],[-34.924,.931,"ARG"],[21.491,1.861,"USA"],[-41.371,2.792,"ARG"],[-40.834,3.722,"ARG"],[-22.566,3.722,"COL"],[-40.296,4.653,"ARG"],[-27.402,4.653,"IND"],[-25.252,4.653,"IND"],[-38.685,5.584,"ARG"],[-39.222,6.514,"ARG"],[26.327,6.514,"USA"],[-16.119,7.445,"IND"],[26.864,7.445,"USA"],[15.581,8.375,"USA"],[16.656,8.375,"USA"],[-13.969,9.306,"IND"],[18.268,9.306,"USA"],[18.805,10.237,"USA"],[27.402,10.237,"USA"],[21.491,11.167,"USA"],[27.402,12.098,"USA"],[0,13.028,"USA"],[12.895,13.028,"USA"],[-10.208,13.959,"IND"],[-5.91,13.959,"USA"],[-4.836,13.959,"USA"],[-8.597,14.89,"USA"],[26.864,14.89,"USA"],[26.327,15.82,"USA"],[-23.103,-15.82,"IND"],[-22.566,-14.89,"IND"],[15.044,-14.89,"USA"],[13.432,-13.959,"USA"],[3.224,-13.028,"USA"],[-9.671,-11.167,"IND"],[26.327,-6.514,"USA"],[26.864,3.722,"USA"],[27.402,8.375,"USA"],[-3.224,14.89,"USA"],[-2.149,14.89,"USA"],[8.597,14.89,"USA"],[26.864,-26.057,"USA"],[29.551,-10.237,"USA"],[24.715,3.722,"USA"],[1.612,-10.237,"USA"],[-9.134,-6.514,"IND"],[-8.597,-5.584,"IND"],[26.327,-23.265,"USA"],[-23.103,-17.681,"ARG"],[20.417,-16.751,"USA"],[-31.163,-14.89,"ARG"],[2.149,-11.167,"USA"],[2.686,-10.237,"USA"],[-36.535,-9.306,"ARG"],[-37.073,-8.375,"ARG"],[-10.746,-5.584,"IND"],[-37.073,-2.792,"ARG"],[-30.625,.931,"ARG"],[-38.147,4.653,"ARG"],[24.178,4.653,"USA"],[27.402,-21.404,"USA"],[29.551,-19.543,"USA"],[-21.491,-18.612,"IND"],[16.119,-14.89,"USA"],[.537,-13.959,"USA"],[-23.641,-13.028,"ARG"],[-1.075,-13.028,"USA"],[-19.88,-12.098,"IND"],[-18.805,-12.098,"IND"],[27.402,-12.098,"USA"],[-17.193,-11.167,"IND"],[-15.581,-10.237,"IND"],[10.208,-10.237,"USA"],[-8.597,-9.306,"IND"],[25.79,-9.306,"USA"],[-37.61,-7.445,"ARG"],[33.849,-4.653,"USA"],[-31.7,.931,"ARG"],[-30.088,1.861,"ARG"],[-19.88,4.653,"COL"],[-18.805,4.653,"COL"],[23.103,4.653,"USA"],[27.402,4.653,"USA"],[-14.507,8.375,"IND"],[-25.252,-17.681,"ARG"],[-26.864,-16.751,"ARG"],[-33.312,-14.89,"ARG"],[2.686,-13.959,"USA"],[11.82,-11.167,"USA"],[-39.759,-1.861,"ARG"],[22.029,-.931,"USA"],[-32.774,.931,"ARG"],[-35.461,3.722,"ARG"],[-29.013,3.722,"ARG"],[-26.864,5.584,"IND"],[-17.73,6.514,"IND"],[-22.029,-19.543,"ARG"],[-13.969,-14.89,"ARG"],[-37.61,-9.306,"ARG"],[33.312,-7.445,"USA"],[29.013,5.584,"USA"],[-39.759,7.445,"ARG"],[10.208,-15.82,""],[-14.507,-13.959,"ARG"],[-19.88,-13.959,"IND"],[27.402,-13.959,"USA"],[26.864,-13.028,"USA"],[-10.208,-6.514,"IND"],[-25.79,-14.89,"ARG"],[-4.298,-11.167,"IND"],[-6.447,-9.306,"IND"],[-12.895,-5.584,"IND"],[13.432,10.237,"USA"],[22.029,-21.404,"USA"],[30.088,-16.751,"USA"],[-25.252,-15.82,"ARG"],[30.088,-14.89,"USA"],[-25.252,-13.959,"ARG"],[-34.924,-12.098,"ARG"],[7.522,-11.167,"USA"],[-14.507,-10.237,"IND"],[-11.283,-10.237,"IND"],[-5.91,-10.237,"IND"],[-11.82,-9.306,"IND"],[24.715,-5.584,"USA"],[-38.685,-1.861,"ARG"],[-41.908,1.861,"ARG"],[-35.461,1.861,"ARG"],[-29.551,2.792,"ARG"],[-23.641,3.722,"COL"],[-37.073,4.653,"ARG"],[20.417,11.167,"USA"],[23.641,11.167,"USA"],[13.432,12.098,"USA"],[-1.612,13.959,"USA"],[1.612,13.959,"USA"],[10.208,13.959,"USA"],[11.283,13.959,"USA"],[3.224,14.89,"USA"],[5.373,14.89,"USA"],[24.715,14.89,"USA"],[24.715,-24.196,"USA"],[22.566,-22.335,"USA"],[-23.641,-18.612,"ARG"],[18.268,-16.751,"USA"],[-30.625,-15.82,"ARG"],[-29.551,-15.82,"ARG"],[30.625,-15.82,"USA"],[-2.149,-13.028,"IND"],[12.895,-13.028,"USA"],[-17.73,-12.098,"IND"],[-3.761,-12.098,"IND"],[-5.373,-11.167,"IND"],[5.373,-11.167,"USA"],[-13.432,-10.237,"IND"],[24.178,-4.653,"USA"],[34.386,-3.722,"USA"],[-25.79,5.584,"IND"],[27.939,5.584,"USA"],[-13.969,11.167,"IND"],[19.342,11.167,"USA"],[-13.432,12.098,"IND"],[25.252,12.098,"USA"],[12.358,13.959,"USA"],[27.402,13.959,"USA"],[-9.671,14.89,"IND"],[-7.522,14.89,"USA"],[2.149,14.89,"USA"],[24.715,16.751,"USA"],[25.79,16.751,"USA"],[-.537,-17.681,"USA"],[-12.358,-15.82,"ARG"],[-21.491,-14.89,"IND"],[-34.924,-13.959,"ARG"],[8.059,-12.098,"USA"],[29.551,-12.098,"USA"],[29.013,-11.167,"USA"],[-1.075,-18.612,"IND"],[10.746,-16.751,""],[-11.283,-15.82,"ARG"],[-9.134,-15.82,""],[26.327,2.792,"USA"],[-38.147,-17.681,""],[-5.91,-8.375,"IND"],[27.939,-20.473,"USA"],[22.029,-19.543,"USA"],[27.939,-13.028,"USA"],[-10.746,-7.445,"IND"],[-9.671,-7.445,"IND"],[-11.283,-6.514,"IND"],[26.864,-22.335,"USA"],[19.342,-16.751,"USA"],[-12.895,-9.306,"IND"],[26.327,-8.375,"USA"],[21.491,3.722,"USA"],[26.327,4.653,"USA"],[13.969,9.306,"USA"],[25.252,13.959,"USA"],[4.298,14.89,"USA"],[27.939,-24.196,"USA"],[21.491,-20.473,"USA"],[-20.954,-17.681,"IND"],[1.075,-14.89,"USA"],[-21.491,-13.028,"IND"],[-10.746,-11.167,"IND"],[4.298,-11.167,"USA"],[26.864,-11.167,"USA"],[29.551,-8.375,"USA"],[26.864,-7.445,"USA"],[-38.147,-6.514,"ARG"],[-37.61,-3.722,"ARG"],[32.237,-3.722,"USA"],[-42.446,.931,"ARG"],[22.029,.931,"USA"],[-35.998,4.653,"ARG"],[-20.954,4.653,"COL"],[28.476,4.653,"USA"],[-40.296,6.514,"ARG"],[-17.193,7.445,"IND"],[13.969,11.167,"USA"],[27.939,11.167,"USA"],[-11.82,13.028,"IND"],[24.178,15.82,"USA"],[28.476,-25.126,"USA"],[30.088,-20.473,"USA"],[0,-16.751,"USA"],[.537,-15.82,"USA"],[-12.895,-14.89,"ARG"],[-8.059,-10.237,"IND"],[32.237,-9.306,"USA"],[33.849,-2.792,"USA"],[-42.446,-.931,"ARG"],[23.103,12.098,"USA"],[6.985,15.82,"USA"],[-8.059,-15.82,"ARG"],[-9.134,-12.098,"IND"],[29.013,7.445,""],[30.625,8.375,""],[-12.358,-8.375,"IND"],[-11.82,-5.584,"IND"],[-23.641,-16.751,"ARG"],[28.476,-12.098,"USA"],[3.224,-11.167,"USA"],[-10.208,-8.375,"IND"],[25.79,3.722,"USA"],[27.402,-23.265,"USA"],[-28.476,-15.82,"ARG"],[-20.417,-13.028,"IND"],[12.358,-12.098,"USA"],[-9.134,-10.237,"IND"],[-6.985,-10.237,"IND"],[-9.671,-9.306,"IND"],[32.774,-8.375,"USA"],[-33.849,.931,"ARG"],[-18.268,5.584,"COL"],[23.103,-23.265,"USA"],[-24.715,-18.612,"ARG"],[30.088,-18.612,"USA"],[-26.327,-17.681,"ARG"],[-20.954,-15.82,"IND"],[-13.432,-15.82,"ARG"],[-34.386,-14.89,"ARG"]],G:{USA:{sb:[-50.505,27.402,-34.432,20.473],tb:[-8.597,34.386,-26.057,16.751],t:[[-19.752,-28.071,-4.836,-.931],[-21.364,-27.141,-4.836,.931],[-21.902,-26.21,-5.373,1.861],[-20.827,-26.21,-5.91,2.792],[-19.752,-26.21,-5.373,3.722],[-23.513,-25.279,-5.91,4.653],[-22.439,-25.279,-6.447,5.584],[-21.364,-25.279,-5.373,5.584],[-20.29,-25.279,-5.91,6.514],[-22.976,-24.349,-6.447,7.445],[-21.902,-24.349,-5.373,7.445],[-20.827,-24.349,-6.985,8.375],[-19.752,-24.349,-5.91,8.375],[-22.439,-23.418,-7.522,9.306],[-21.364,-23.418,-6.447,9.306],[-20.29,-23.418,-5.373,9.306],[-22.976,-22.488,-6.985,10.237],[-21.902,-22.488,-5.91,10.237],[-20.827,-22.488,-7.522,11.167],[-22.439,-21.557,-6.447,11.167],[-21.364,-21.557,-5.373,11.167],[-20.29,-21.557,-8.059,12.098],[-21.902,-20.626,-6.985,12.098],[-20.827,-20.626,-5.91,12.098],[-25.663,-19.696,-7.522,13.028],[-24.588,-19.696,-6.447,13.028],[-23.513,-19.696,-5.373,13.028],[-22.439,-19.696,-8.059,13.959],[-21.364,-19.696,-6.985,13.959],[-20.29,-19.696,-5.91,13.959],[-21.364,-17.835,-8.597,14.89],[-50.505,13.028,-7.522,14.89],[-16.656,-34.432,-3.224,-7.445],[-16.656,-32.571,-3.224,-5.584],[-18.678,-29.932,-3.761,-4.653],[-19.215,-29.002,-4.298,-3.722],[-18.141,-29.002,-3.224,-3.722],[-18.678,-28.071,-3.761,-2.792],[-17.603,-28.071,-4.298,-1.861],[-18.141,-27.141,-3.761,-.931],[-17.066,-27.141,-4.298,0],[-18.678,-26.21,-3.761,.931],[-17.603,-26.21,-4.298,1.861],[-19.215,-25.279,-4.836,2.792],[-18.141,-25.279,-3.761,2.792],[-17.066,-25.279,-4.298,3.722],[-18.678,-24.349,-4.836,4.653],[-17.603,-24.349,-3.761,4.653],[-19.215,-23.418,-4.298,5.584],[-18.141,-23.418,-4.836,6.514],[-17.066,-23.418,-3.761,6.514],[-19.752,-22.488,-4.298,7.445],[-18.678,-22.488,-4.836,8.375],[-17.603,-22.488,-3.761,8.375],[-19.215,-21.557,-4.298,9.306],[-18.141,-21.557,-4.836,10.237],[-17.066,-21.557,-3.761,10.237],[-19.752,-20.626,-4.298,11.167],[-18.678,-20.626,-4.836,12.098],[-17.603,-20.626,-3.761,12.098],[-19.215,-19.696,-4.298,13.028],[-18.141,-19.696,-4.836,13.959],[-17.066,-19.696,-3.761,13.959],[-16.119,-33.502,-2.149,-11.167],[-15.581,-32.571,-2.686,-10.237],[-16.119,-31.641,-2.149,-9.306],[-15.991,-30.863,-2.686,-8.375],[-16.656,-30.71,-2.149,-7.445],[-15.581,-30.71,-2.686,-6.514],[-16.529,-29.932,-2.149,-5.584],[-16.119,-29.779,-2.686,-4.653],[-15.991,-29.002,-2.149,-3.722],[-16.656,-28.849,-2.686,-2.792],[-15.581,-28.849,-3.224,-1.861],[-16.529,-28.071,-2.149,-1.861],[-16.119,-27.918,-2.686,-.931],[-15.991,-27.141,-3.224,0],[-16.656,-26.988,-2.149,0],[-16.529,-26.21,-2.686,.931],[-15.991,-25.279,-3.224,1.861],[-16.529,-24.349,-2.149,1.861],[-15.991,-23.418,-2.686,2.792],[-16.529,-22.488,-3.224,3.722],[-15.991,-21.557,-2.686,4.653],[-16.529,-20.626,-3.224,5.584],[-15.991,-19.696,-2.686,6.514],[-16.529,-18.765,-3.224,7.445],[-16.656,-17.681,-2.686,8.375],[-16.119,-16.751,-3.224,9.306],[-16.656,-15.82,-2.686,10.237],[-16.119,-14.89,-3.224,11.167],[-15.581,.931,-2.686,12.098],[-15.581,2.792,-3.224,13.028],[-16.119,3.722,-2.686,13.959],[-15.581,4.653,-3.224,14.89],[-15.044,-31.641,-1.075,-13.028],[-14.917,-30.863,-1.612,-12.098],[-14.507,-30.71,-1.075,-11.167],[-15.454,-29.932,-1.612,-10.237],[-14.38,-29.932,-1.075,-9.306],[-15.044,-29.779,-1.612,-8.375],[-14.917,-29.002,-1.075,-7.445],[-15.454,-28.071,-1.612,-6.514],[-14.917,-27.141,-1.075,-5.584],[-15.454,-26.21,-1.612,-4.653],[-14.917,-25.279,-1.075,-3.722],[-15.454,-24.349,-1.612,-2.792],[-14.917,-23.418,-1.075,-1.861],[-15.454,-22.488,-1.612,-.931],[-14.917,-21.557,-1.075,0],[-15.454,-20.626,-1.612,.931],[-14.917,-19.696,-1.075,1.861],[-15.454,-18.765,-1.612,2.792],[-14.917,-17.835,-2.149,3.722],[-14.507,-4.653,-1.075,3.722],[-14.507,-2.792,-1.612,4.653],[-14.507,-.931,-2.149,5.584],[-15.044,0,-1.612,6.514],[-14.507,.931,-2.149,7.445],[-15.044,1.861,-1.612,8.375],[-14.507,2.792,-2.149,9.306],[-15.044,3.722,-1.612,10.237],[-14.507,4.653,-2.149,11.167],[-15.044,5.584,-1.612,12.098],[-14.507,6.514,-2.149,13.028],[-15.044,7.445,-1.612,13.959],[-14.507,8.375,-2.149,14.89],[-13.969,-31.641,-.537,-17.681],[-13.842,-30.863,0,-16.751],[-13.969,-29.779,0,-13.028],[-13.842,-29.002,-.537,-12.098],[-14.38,-28.071,0,-11.167],[-13.842,-27.141,-.537,-10.237],[-14.38,-26.21,0,-9.306],[-13.842,-25.279,-.537,-8.375],[-14.38,-24.349,0,-7.445],[-13.842,-23.418,-.537,-6.514],[-14.38,-22.488,0,-5.584],[-13.842,-21.557,-.537,-4.653],[-14.38,-20.626,0,-3.722],[-13.842,-19.696,-.537,-2.792],[-14.38,-18.765,0,-1.861],[-13.842,-17.835,-.537,-.931],[-13.432,-4.653,0,0],[-13.969,-3.722,-.537,.931],[-13.432,-2.792,0,1.861],[-13.969,-1.861,-.537,2.792],[-13.432,-.931,0,3.722],[-13.969,0,-.537,4.653],[-13.432,.931,-1.075,5.584],[-13.969,1.861,0,5.584],[-13.432,2.792,-.537,6.514],[-13.969,3.722,-1.075,7.445],[-13.432,4.653,-.537,8.375],[-13.969,5.584,-1.075,9.306],[-13.432,6.514,-.537,10.237],[-13.969,7.445,-1.075,11.167],[-13.432,8.375,-.537,12.098],[-13.969,9.306,-1.075,13.028],[-12.768,-30.863,.537,-15.82],[-13.305,-29.932,1.075,-14.89],[-12.768,-29.002,.537,-13.959],[-13.305,-28.071,1.075,-13.028],[-12.768,-27.141,.537,-12.098],[-13.305,-26.21,1.075,-11.167],[-12.768,-25.279,.537,-10.237],[-13.305,-24.349,1.075,-9.306],[-12.768,-23.418,.537,-8.375],[-13.305,-22.488,1.075,-7.445],[-12.768,-21.557,.537,-6.514],[-13.305,-20.626,1.075,-5.584],[-12.768,-19.696,.537,-4.653],[-13.305,-18.765,1.075,-3.722],[-12.768,-17.835,.537,-2.792],[-13.305,-16.904,1.075,-1.861],[-12.768,-15.973,.537,-.931],[-12.768,-14.112,1.075,0],[-12.895,-5.584,.537,.931],[-12.358,-4.653,1.075,1.861],[-12.895,-3.722,.537,2.792],[-12.358,-2.792,1.075,3.722],[-12.895,-1.861,.537,4.653],[-12.895,0,.537,6.514],[-12.895,1.861,0,7.445],[-12.895,3.722,.537,8.375],[-12.895,5.584,0,9.306],[-12.895,7.445,.537,10.237],[-12.895,9.306,0,11.167],[-13.432,10.237,.537,12.098],[-12.895,11.167,0,13.028],[-11.693,-30.863,1.612,-13.959],[-12.23,-29.932,2.149,-13.028],[-11.693,-29.002,1.612,-12.098],[-12.23,-28.071,2.149,-11.167],[-11.693,-27.141,1.612,-10.237],[-12.23,-26.21,2.149,-9.306],[-11.693,-25.279,1.612,-8.375],[-12.23,-24.349,2.149,-7.445],[-11.693,-23.418,1.612,-6.514],[-12.23,-22.488,2.149,-5.584],[-11.693,-21.557,1.612,-4.653],[-12.23,-20.626,2.149,-3.722],[-12.23,-15.043,1.612,-2.792],[-11.693,-14.112,2.149,-1.861],[-12.23,-13.181,1.612,-.931],[-11.82,-5.584,2.149,0],[-11.82,-3.722,1.612,.931],[-11.82,-1.861,2.149,1.861],[-12.358,-.931,1.612,2.792],[-11.82,0,2.149,3.722],[-12.358,.931,1.612,4.653],[-11.82,1.861,1.075,5.584],[-12.358,2.792,2.149,5.584],[-11.82,3.722,1.612,6.514],[-12.358,4.653,1.075,7.445],[-11.82,5.584,1.612,8.375],[-12.358,6.514,1.075,9.306],[-11.82,7.445,1.612,10.237],[-12.358,8.375,1.075,11.167],[-11.82,9.306,1.612,12.098],[-12.358,10.237,1.075,13.028],[-11.82,11.167,1.612,13.959],[-11.693,-12.251,2.686,-13.959],[-11.693,-10.39,3.224,-13.028],[-10.746,-5.584,2.686,-12.098],[-11.283,-4.653,3.224,-11.167],[-10.208,-4.653,2.686,-10.237],[-10.746,-3.722,3.224,-9.306],[-11.283,-2.792,2.686,-8.375],[-10.208,-2.792,3.224,-7.445],[-10.746,-1.861,2.686,-6.514],[-11.283,-.931,3.224,-5.584],[-10.208,-.931,2.686,-4.653],[-10.746,0,3.224,-3.722],[-11.283,.931,2.686,-2.792],[-10.208,.931,3.224,-1.861],[-10.746,1.861,2.686,-.931],[-11.283,2.792,3.224,0],[-10.208,2.792,2.686,.931],[-10.746,3.722,3.224,1.861],[-11.283,4.653,2.686,2.792],[-10.208,4.653,3.224,3.722],[-10.746,5.584,2.686,4.653],[-11.283,6.514,3.224,5.584],[-10.208,6.514,2.686,6.514],[-10.746,7.445,2.149,7.445],[-11.283,8.375,2.686,8.375],[-10.208,8.375,2.149,9.306],[-10.746,9.306,2.686,10.237],[-11.283,10.237,2.149,11.167],[-10.208,10.237,2.686,12.098],[-10.746,11.167,2.149,13.028],[-11.283,12.098,2.686,13.959],[-10.746,13.028,2.149,14.89],[-9.134,-4.653,4.298,-11.167],[-9.671,-3.722,3.761,-10.237],[-8.597,-3.722,4.298,-9.306],[-9.134,-2.792,3.761,-8.375],[-9.671,-1.861,4.298,-7.445],[-8.597,-1.861,3.761,-6.514],[-9.134,-.931,4.298,-5.584],[-9.671,0,3.761,-4.653],[-8.597,0,4.298,-3.722],[-9.134,.931,3.761,-2.792],[-9.671,1.861,4.298,-1.861],[-8.597,1.861,3.761,-.931],[-9.134,2.792,4.298,0],[-9.671,3.722,3.761,.931],[-8.597,3.722,4.298,1.861],[-9.134,4.653,3.761,2.792],[-9.671,5.584,4.298,3.722],[-8.597,5.584,3.761,4.653],[-9.134,6.514,4.298,5.584],[-9.671,7.445,3.761,6.514],[-8.597,7.445,3.224,7.445],[-9.134,8.375,4.298,7.445],[-9.671,9.306,3.761,8.375],[-8.597,9.306,3.224,9.306],[-9.134,10.237,4.298,9.306],[-9.671,11.167,3.761,10.237],[-8.597,11.167,3.224,11.167],[-10.208,12.098,3.761,12.098],[-9.134,12.098,3.224,13.028],[-9.671,13.028,3.761,13.959],[-8.597,13.028,3.224,14.89],[-8.059,-4.653,5.373,-11.167],[-6.985,-4.653,4.836,-10.237],[-7.522,-3.722,5.373,-9.306],[-8.059,-2.792,4.836,-8.375],[-6.985,-2.792,5.373,-7.445],[-7.522,-1.861,4.836,-6.514],[-8.059,-.931,5.373,-5.584],[-6.985,-.931,4.836,-4.653],[-7.522,0,5.373,-3.722],[-8.059,.931,4.836,-2.792],[-6.985,.931,5.373,-1.861],[-7.522,1.861,4.836,-.931],[-8.059,2.792,5.373,0],[-6.985,2.792,4.836,.931],[-7.522,3.722,5.373,1.861],[-8.059,4.653,4.836,2.792],[-6.985,4.653,5.373,3.722],[-7.522,5.584,4.836,4.653],[-8.059,6.514,5.373,5.584],[-6.985,6.514,4.836,6.514],[-7.522,7.445,5.373,7.445],[-8.059,8.375,4.836,8.375],[-6.985,8.375,5.373,9.306],[-7.522,9.306,4.836,10.237],[-8.059,10.237,4.298,11.167],[-6.985,10.237,5.373,11.167],[-7.522,11.167,4.836,12.098],[-8.059,12.098,4.298,13.028],[-6.985,12.098,5.373,13.028],[-7.522,13.028,4.836,13.959],[-8.059,13.959,4.298,14.89],[-6.985,13.959,5.373,14.89],[-5.91,-4.653,5.91,-10.237],[-6.447,-3.722,6.985,-10.237],[-5.373,-3.722,6.447,-9.306],[-5.91,-2.792,5.91,-8.375],[-6.447,-1.861,6.985,-8.375],[-5.373,-1.861,6.447,-7.445],[-5.91,-.931,5.91,-6.514],[-6.447,0,6.985,-6.514],[-5.373,0,6.447,-5.584],[-5.91,.931,5.91,-4.653],[-6.447,1.861,6.985,-4.653],[-5.373,1.861,6.447,-3.722],[-5.91,2.792,5.91,-2.792],[-6.447,3.722,6.447,-1.861],[-5.373,3.722,5.91,-.931],[-5.91,4.653,6.447,0],[-6.447,5.584,5.91,.931],[-5.373,5.584,6.447,1.861],[-5.91,6.514,5.91,2.792],[-6.447,7.445,6.447,3.722],[-5.373,7.445,5.91,4.653],[-5.91,8.375,6.447,5.584],[-6.447,9.306,5.91,6.514],[-5.373,9.306,6.447,7.445],[-5.91,10.237,5.91,8.375],[-6.447,11.167,6.447,9.306],[-5.373,11.167,5.91,10.237],[-5.91,12.098,6.447,11.167],[-6.447,13.028,5.91,12.098],[-5.373,13.028,6.447,13.028],[-5.91,13.959,5.91,13.959],[-6.447,14.89,6.447,14.89],[-4.836,-4.653,8.059,-12.098],[-4.298,-3.722,7.522,-11.167],[-4.836,-2.792,8.059,-10.237],[-3.761,-2.792,7.522,-9.306],[-4.298,-1.861,8.059,-8.375],[-4.836,-.931,7.522,-7.445],[-3.761,-.931,8.059,-6.514],[-4.298,0,7.522,-5.584],[-4.836,.931,8.059,-4.653],[-3.761,.931,7.522,-3.722],[-4.298,1.861,6.985,-2.792],[-4.836,2.792,8.059,-2.792],[-3.761,2.792,7.522,-1.861],[-4.298,3.722,6.985,-.931],[-4.836,4.653,7.522,0],[-3.761,4.653,6.985,.931],[-4.298,5.584,7.522,1.861],[-4.836,6.514,6.985,2.792],[-3.761,6.514,7.522,3.722],[-4.298,7.445,6.985,4.653],[-4.836,8.375,7.522,5.584],[-3.761,8.375,6.985,6.514],[-4.298,9.306,7.522,7.445],[-4.836,10.237,6.985,8.375],[-3.761,10.237,7.522,9.306],[-4.298,11.167,6.985,10.237],[-4.836,12.098,7.522,11.167],[-3.761,12.098,6.985,12.098],[-4.298,13.028,7.522,13.028],[-4.836,13.959,6.985,13.959],[-5.373,14.89,7.522,14.89],[-4.298,14.89,6.985,15.82],[-3.224,-3.722,8.597,-11.167],[-2.149,-3.722,9.134,-10.237],[-2.686,-2.792,8.597,-9.306],[-3.224,-1.861,9.134,-8.375],[-2.149,-1.861,8.597,-7.445],[-2.686,-.931,9.134,-6.514],[-3.224,0,8.597,-5.584],[-2.149,0,9.134,-4.653],[-2.686,.931,8.597,-3.722],[-3.224,1.861,9.134,-2.792],[-2.149,1.861,8.597,-1.861],[-2.686,2.792,8.059,-.931],[-3.224,3.722,9.134,-.931],[-2.149,3.722,8.597,0],[-2.686,4.653,8.059,.931],[-3.224,5.584,9.134,.931],[-2.149,5.584,8.597,1.861],[-2.686,6.514,8.059,2.792],[-3.224,7.445,8.597,3.722],[-2.149,7.445,8.059,4.653],[-2.686,8.375,8.597,5.584],[-3.224,9.306,8.059,6.514],[-2.149,9.306,8.597,7.445],[-2.686,10.237,8.059,8.375],[-3.224,11.167,8.597,9.306],[-2.149,11.167,8.059,10.237],[-2.686,12.098,8.597,11.167],[-3.224,13.028,8.059,12.098],[-3.761,13.959,8.597,13.028],[-2.686,13.959,8.059,13.959],[-3.224,14.89,8.597,14.89],[-1.075,-3.722,10.208,-10.237],[-1.612,-2.792,9.671,-9.306],[-.537,-2.792,10.208,-8.375],[-1.075,-1.861,9.671,-7.445],[-1.612,-.931,10.208,-6.514],[-.537,-.931,9.671,-5.584],[-1.075,0,10.208,-4.653],[-1.612,.931,9.671,-3.722],[-.537,.931,10.208,-2.792],[-1.075,1.861,9.671,-1.861],[-1.612,2.792,10.208,-.931],[-.537,2.792,9.671,0],[-1.075,3.722,10.208,.931],[-1.612,4.653,9.671,1.861],[-.537,4.653,9.134,2.792],[-1.075,5.584,10.208,2.792],[-1.612,6.514,9.671,3.722],[-.537,6.514,9.134,4.653],[-1.075,7.445,10.208,4.653],[-1.612,8.375,9.671,5.584],[-.537,8.375,9.134,6.514],[-1.075,9.306,10.208,6.514],[-1.612,10.237,9.671,7.445],[-.537,10.237,9.134,8.375],[-1.075,11.167,10.208,8.375],[-1.612,12.098,9.671,9.306],[-.537,12.098,9.134,10.237],[-2.149,13.028,10.208,10.237],[-1.075,13.028,9.671,11.167],[-1.612,13.959,9.134,12.098],[-2.149,14.89,9.671,13.028],[-1.075,14.89,9.134,13.959],[0,-3.722,11.82,-11.167],[1.075,-3.722,11.283,-10.237],[.537,-2.792,10.746,-9.306],[0,-1.861,11.82,-9.306],[1.075,-1.861,11.283,-8.375],[.537,-.931,10.746,-7.445],[0,0,11.82,-7.445],[1.075,0,11.283,-6.514],[.537,.931,10.746,-5.584],[0,1.861,11.283,-4.653],[1.075,1.861,10.746,-3.722],[.537,2.792,11.283,-2.792],[0,3.722,10.746,-1.861],[1.075,3.722,11.283,-.931],[.537,4.653,10.746,0],[0,5.584,11.283,.931],[1.075,5.584,10.746,1.861],[.537,6.514,11.283,2.792],[0,7.445,10.746,3.722],[1.075,7.445,11.283,4.653],[.537,8.375,10.746,5.584],[0,9.306,11.283,6.514],[1.075,9.306,10.746,7.445],[.537,10.237,11.283,8.375],[0,11.167,10.746,9.306],[.537,12.098,11.283,10.237],[0,13.028,10.746,11.167],[-.537,13.959,10.208,12.098],[.537,13.959,11.283,12.098],[0,14.89,10.746,13.028],[-.537,15.82,10.208,13.959],[.537,15.82,11.283,13.959],[2.149,-3.722,12.895,-13.028],[1.612,-2.792,12.358,-12.098],[2.686,-2.792,12.895,-11.167],[2.149,-1.861,12.358,-10.237],[1.612,-.931,12.895,-9.306],[2.686,-.931,12.358,-8.375],[2.149,0,12.895,-7.445],[1.612,.931,12.358,-6.514],[2.686,.931,11.82,-5.584],[2.149,1.861,12.895,-5.584],[1.612,2.792,12.358,-4.653],[2.686,2.792,11.82,-3.722],[2.149,3.722,12.358,-2.792],[1.612,4.653,11.82,-1.861],[2.149,5.584,12.358,-.931],[1.612,6.514,11.82,0],[2.149,7.445,12.358,.931],[1.612,8.375,11.82,1.861],[2.149,9.306,12.358,2.792],[1.612,10.237,11.82,3.722],[1.075,11.167,12.358,4.653],[2.149,11.167,11.82,5.584],[1.612,12.098,12.358,6.514],[1.075,13.028,11.82,7.445],[2.149,13.028,12.358,8.375],[1.612,13.959,11.82,9.306],[1.075,14.89,12.358,10.237],[2.149,14.89,11.82,11.167],[1.612,15.82,12.358,12.098],[1.075,16.751,11.82,13.028],[2.149,16.751,12.358,13.959],[3.224,-3.722,13.432,-13.959],[4.298,-3.722,13.969,-13.028],[3.761,-2.792,13.432,-12.098],[3.224,-1.861,13.969,-11.167],[4.298,-1.861,13.432,-10.237],[3.761,-.931,13.969,-9.306],[3.224,0,13.432,-8.375],[3.761,.931,13.969,-7.445],[3.224,1.861,13.432,-6.514],[3.761,2.792,13.969,-5.584],[3.224,3.722,13.432,-4.653],[2.686,4.653,12.895,-3.722],[3.761,4.653,13.969,-3.722],[3.224,5.584,13.432,-2.792],[2.686,6.514,12.895,-1.861],[3.761,6.514,13.969,-1.861],[3.224,7.445,13.432,-.931],[2.686,8.375,12.895,0],[3.761,8.375,13.432,.931],[3.224,9.306,12.895,1.861],[2.686,10.237,13.432,2.792],[3.761,10.237,12.895,3.722],[3.224,11.167,13.432,4.653],[2.686,12.098,12.895,5.584],[3.761,12.098,13.432,6.514],[3.224,13.028,12.895,7.445],[2.686,13.959,13.432,8.375],[3.761,13.959,12.895,9.306],[3.224,14.89,13.432,10.237],[2.686,15.82,12.895,11.167],[3.761,15.82,13.432,12.098],[3.224,16.751,12.895,13.028],[4.836,-4.653,15.044,-14.89],[5.373,-3.722,14.507,-13.959],[4.836,-2.792,15.044,-13.028],[5.373,-1.861,14.507,-12.098],[4.836,-.931,15.044,-11.167],[4.298,0,14.507,-10.237],[5.373,0,15.044,-9.306],[4.836,.931,14.507,-8.375],[4.298,1.861,15.044,-7.445],[5.373,1.861,14.507,-6.514],[4.836,2.792,15.044,-5.584],[4.298,3.722,14.507,-4.653],[5.373,3.722,15.044,-3.722],[4.836,4.653,14.507,-2.792],[4.298,5.584,15.044,-1.861],[5.373,5.584,14.507,-.931],[4.836,6.514,13.969,0],[4.298,7.445,15.044,0],[5.373,7.445,14.507,.931],[4.836,8.375,13.969,1.861],[4.298,9.306,15.044,1.861],[5.373,9.306,14.507,2.792],[4.836,10.237,13.969,3.722],[4.298,11.167,15.044,3.722],[5.373,11.167,14.507,4.653],[4.836,12.098,13.969,5.584],[4.298,13.028,15.044,5.584],[4.836,13.959,14.507,6.514],[4.298,14.89,13.969,7.445],[4.836,15.82,14.507,8.375],[4.298,16.751,13.969,9.306],[4.836,17.681,13.969,11.167],[5.91,-4.653,16.119,-14.89],[6.447,-3.722,15.581,-13.959],[5.91,-2.792,16.656,-13.959],[6.447,-1.861,16.119,-13.028],[5.91,-.931,15.581,-12.098],[6.447,0,16.656,-12.098],[5.91,.931,16.119,-11.167],[6.447,1.861,15.581,-10.237],[5.91,2.792,16.656,-10.237],[6.447,3.722,16.119,-9.306],[5.91,4.653,15.581,-8.375],[6.447,5.584,16.656,-8.375],[5.91,6.514,16.119,-7.445],[6.447,7.445,15.581,-6.514],[5.91,8.375,16.119,-5.584],[6.447,9.306,15.581,-4.653],[5.91,10.237,16.119,-3.722],[6.447,11.167,15.581,-2.792],[5.91,12.098,16.119,-1.861],[5.373,13.028,15.581,-.931],[6.447,13.028,16.119,0],[5.91,13.959,15.581,.931],[5.373,14.89,16.119,1.861],[6.447,14.89,15.581,2.792],[5.91,15.82,16.119,3.722],[5.373,16.751,15.581,4.653],[6.447,16.751,16.119,5.584],[5.91,17.681,15.581,6.514],[5.373,18.612,15.044,7.445],[6.447,18.612,16.119,7.445],[5.91,19.543,15.581,8.375],[6.985,-4.653,17.73,-15.82],[8.059,-4.653,17.193,-14.89],[7.522,-3.722,17.73,-13.959],[6.985,-2.792,17.193,-13.028],[8.059,-2.792,17.73,-12.098],[7.522,-1.861,17.193,-11.167],[6.985,-.931,17.73,-10.237],[8.059,-.931,17.193,-9.306],[7.522,0,17.73,-8.375],[6.985,.931,17.193,-7.445],[7.522,1.861,16.656,-6.514],[6.985,2.792,17.73,-6.514],[7.522,3.722,17.193,-5.584],[6.985,4.653,16.656,-4.653],[7.522,5.584,17.73,-4.653],[6.985,6.514,17.193,-3.722],[7.522,7.445,16.656,-2.792],[6.985,8.375,17.73,-2.792],[7.522,9.306,17.193,-1.861],[6.985,10.237,16.656,-.931],[7.522,11.167,17.73,-.931],[6.985,12.098,17.193,0],[7.522,13.028,16.656,.931],[6.985,13.959,17.73,.931],[7.522,14.89,17.193,1.861],[6.985,15.82,16.656,2.792],[7.522,16.751,17.193,3.722],[6.985,17.681,16.656,4.653],[7.522,18.612,17.193,5.584],[6.985,19.543,16.656,6.514],[6.447,20.473,17.193,7.445],[7.522,20.473,16.656,8.375],[9.134,-4.653,18.268,-16.751],[8.597,-3.722,18.805,-15.82],[9.134,-2.792,18.268,-14.89],[8.597,-1.861,18.805,-13.959],[9.134,-.931,18.268,-13.028],[8.597,0,18.805,-12.098],[8.059,.931,18.268,-11.167],[9.134,.931,18.805,-10.237],[8.597,1.861,18.268,-9.306],[8.059,2.792,18.805,-8.375],[9.134,2.792,18.268,-7.445],[8.597,3.722,18.805,-6.514],[8.059,4.653,18.268,-5.584],[9.134,4.653,18.805,-4.653],[8.597,5.584,18.268,-3.722],[8.059,6.514,18.805,-2.792],[9.134,6.514,18.268,-1.861],[8.597,7.445,18.805,-.931],[8.059,8.375,18.268,0],[9.134,8.375,18.805,.931],[8.597,9.306,18.268,1.861],[8.059,10.237,17.73,2.792],[9.134,10.237,18.805,2.792],[8.597,11.167,18.268,3.722],[8.059,12.098,17.73,4.653],[9.134,12.098,18.805,4.653],[8.597,13.028,18.268,5.584],[8.059,13.959,17.73,6.514],[8.597,14.89,18.805,6.514],[8.059,15.82,18.268,7.445],[8.597,16.751,17.73,8.375],[8.059,17.681,18.268,9.306],[9.671,-3.722,19.342,-16.751],[10.746,-3.722,19.88,-15.82],[10.208,-2.792,19.342,-14.89],[9.671,-1.861,19.88,-13.959],[10.746,-1.861,19.342,-13.028],[10.208,-.931,19.88,-12.098],[9.671,0,19.342,-11.167],[10.746,0,19.88,-10.237],[10.208,.931,19.342,-9.306],[9.671,1.861,19.88,-8.375],[10.746,1.861,19.342,-7.445],[10.208,2.792,19.88,-6.514],[9.671,3.722,19.342,-5.584],[10.746,3.722,19.88,-4.653],[10.208,4.653,19.342,-3.722],[9.671,5.584,19.88,-2.792],[10.746,5.584,19.342,-1.861],[10.208,6.514,19.88,-.931],[9.671,7.445,19.342,0],[10.208,8.375,19.88,.931],[9.671,9.306,19.342,1.861],[10.208,10.237,19.88,2.792],[9.671,11.167,19.342,3.722],[10.208,12.098,19.88,4.653],[9.671,13.028,19.342,5.584],[9.134,13.959,19.88,6.514],[10.208,13.959,19.342,7.445],[9.671,14.89,18.805,8.375],[9.134,15.82,19.88,8.375],[10.208,15.82,19.342,9.306],[9.671,16.751,18.805,10.237],[9.134,17.681,19.342,11.167],[11.283,-4.653,20.954,-17.681],[12.358,-4.653,20.417,-16.751],[11.82,-3.722,20.954,-15.82],[11.283,-2.792,20.417,-14.89],[12.358,-2.792,20.954,-13.959],[11.82,-1.861,20.417,-13.028],[11.283,-.931,20.954,-12.098],[12.358,-.931,20.417,-11.167],[11.82,0,20.954,-10.237],[11.283,.931,20.417,-9.306],[11.82,1.861,20.954,-8.375],[11.283,2.792,20.417,-7.445],[11.82,3.722,20.954,-6.514],[11.283,4.653,20.417,-5.584],[11.82,5.584,20.954,-4.653],[11.283,6.514,20.417,-3.722],[10.746,7.445,20.954,-2.792],[11.82,7.445,20.417,-1.861],[11.283,8.375,20.954,-.931],[10.746,9.306,20.417,0],[11.82,9.306,20.954,.931],[11.283,10.237,20.417,1.861],[10.746,11.167,20.954,2.792],[11.82,11.167,20.417,3.722],[11.283,12.098,20.954,4.653],[10.746,13.028,20.417,5.584],[11.82,13.028,20.954,6.514],[11.283,13.959,20.417,7.445],[10.746,14.89,20.417,9.306],[11.82,14.89,19.88,10.237],[11.283,15.82,20.417,11.167],[13.432,-4.653,22.029,-21.404],[12.895,-3.722,21.491,-20.473],[13.432,-2.792,22.029,-19.543],[12.895,-1.861,21.491,-18.612],[13.432,-.931,22.029,-17.681],[12.895,0,21.491,-16.751],[12.358,.931,22.029,-15.82],[13.432,.931,21.491,-14.89],[12.895,1.861,22.029,-13.959],[12.358,2.792,21.491,-13.028],[13.432,2.792,22.029,-12.098],[12.895,3.722,21.491,-11.167],[12.358,4.653,22.029,-10.237],[13.432,4.653,21.491,-9.306],[12.895,5.584,22.029,-8.375],[12.358,6.514,21.491,-7.445],[13.432,6.514,22.029,-6.514],[12.895,7.445,21.491,-5.584],[12.358,8.375,22.029,-4.653],[13.432,8.375,21.491,-3.722],[12.895,9.306,22.029,-2.792],[12.358,10.237,21.491,-1.861],[13.432,10.237,22.029,-.931],[12.895,11.167,21.491,0],[12.358,12.098,21.491,1.861],[13.432,12.098,21.491,3.722],[12.895,13.028,21.491,5.584],[12.358,13.959,21.491,7.445],[13.432,13.959,20.954,8.375],[12.895,14.89,21.491,9.306],[12.358,15.82,20.954,10.237],[13.432,15.82,21.491,11.167],[13.969,-3.722,23.103,-23.265],[15.044,-3.722,22.566,-22.335],[14.507,-2.792,23.103,-21.404],[13.969,-1.861,22.566,-20.473],[15.044,-1.861,23.103,-19.543],[14.507,-.931,22.566,-18.612],[13.969,0,23.103,-17.681],[15.044,0,22.566,-16.751],[14.507,.931,23.103,-15.82],[13.969,1.861,22.566,-14.89],[15.044,1.861,23.103,-13.959],[14.507,2.792,22.566,-13.028],[13.969,3.722,23.103,-12.098],[15.044,3.722,22.566,-11.167],[14.507,4.653,23.103,-10.237],[13.969,5.584,22.566,-9.306],[15.044,5.584,23.103,-8.375],[14.507,6.514,22.566,-7.445],[13.969,7.445,23.103,-6.514],[15.044,7.445,22.566,-5.584],[14.507,8.375,23.103,-4.653],[13.969,9.306,22.566,-3.722],[15.044,9.306,22.029,.931],[14.507,10.237,22.029,4.653],[13.969,11.167,23.103,4.653],[15.044,11.167,22.566,5.584],[14.507,12.098,22.029,6.514],[13.969,13.028,22.566,7.445],[15.044,13.028,22.029,8.375],[14.507,13.959,22.566,9.306],[13.969,14.89,22.029,10.237],[14.507,15.82,22.566,11.167],[16.119,-3.722,24.178,-23.265],[15.581,-2.792,23.641,-22.335],[16.656,-2.792,24.178,-21.404],[16.119,-1.861,23.641,-20.473],[15.581,-.931,24.178,-19.543],[16.656,-.931,23.641,-18.612],[16.119,0,24.178,-17.681],[15.581,.931,23.641,-16.751],[16.656,.931,24.178,-15.82],[16.119,1.861,23.641,-14.89],[15.581,2.792,24.178,-13.959],[16.656,2.792,23.641,-13.028],[16.119,3.722,24.178,-12.098],[15.581,4.653,23.641,-11.167],[16.656,4.653,24.178,-10.237],[16.119,5.584,23.641,-9.306],[15.581,6.514,24.178,-8.375],[16.656,6.514,23.641,-7.445],[16.119,7.445,24.178,-6.514],[15.581,8.375,23.641,-5.584],[16.656,8.375,24.178,-4.653],[16.119,9.306,24.178,4.653],[15.581,10.237,23.641,5.584],[16.656,10.237,23.103,6.514],[16.119,11.167,24.178,6.514],[15.581,12.098,23.641,7.445],[16.656,12.098,23.103,8.375],[16.119,13.028,23.641,9.306],[15.581,13.959,23.103,10.237],[16.656,13.959,23.641,11.167],[15.044,14.89,23.103,12.098],[17.193,-1.861,24.715,-24.196],[17.73,-.931,25.252,-23.265],[17.193,0,24.715,-22.335],[18.268,0,25.252,-21.404],[17.73,.931,24.715,-20.473],[18.805,.931,25.252,-19.543],[17.193,1.861,24.715,-18.612],[18.268,1.861,25.252,-17.681],[17.73,2.792,24.715,-16.751],[18.805,2.792,25.252,-15.82],[17.193,3.722,24.715,-14.89],[18.268,3.722,25.252,-13.959],[17.73,4.653,24.715,-13.028],[18.805,4.653,25.252,-12.098],[17.193,5.584,24.715,-11.167],[18.268,5.584,25.252,-10.237],[17.73,6.514,24.715,-9.306],[18.805,6.514,25.252,-8.375],[17.193,7.445,24.715,-7.445],[18.268,7.445,25.252,-6.514],[17.73,8.375,24.715,-5.584],[18.805,8.375,24.715,3.722],[17.193,9.306,25.252,4.653],[18.268,9.306,24.715,5.584],[17.73,10.237,25.252,6.514],[18.805,10.237,24.715,7.445],[17.193,11.167,24.178,8.375],[18.268,11.167,24.715,9.306],[17.73,12.098,24.178,10.237],[17.193,13.028,24.715,14.89],[18.268,13.028,24.178,15.82],[17.73,13.959,24.715,16.751],[20.954,-.931,26.327,-25.126],[19.342,0,25.79,-24.196],[20.417,0,26.327,-23.265],[19.88,.931,25.79,-22.335],[20.954,.931,26.327,-21.404],[19.342,1.861,25.79,-20.473],[20.417,1.861,26.327,-19.543],[19.88,2.792,25.79,-18.612],[20.954,2.792,26.327,-17.681],[19.342,3.722,25.79,-16.751],[20.417,3.722,26.327,-15.82],[19.88,4.653,25.79,-14.89],[20.954,4.653,26.327,-13.959],[19.342,5.584,25.79,-13.028],[20.417,5.584,26.327,-12.098],[19.88,6.514,25.79,-11.167],[20.954,6.514,25.79,-9.306],[19.342,7.445,26.327,-8.375],[20.417,7.445,25.79,-7.445],[19.88,8.375,25.79,3.722],[20.954,8.375,25.79,5.584],[19.342,9.306,25.79,7.445],[20.417,9.306,25.252,8.375],[19.88,10.237,25.79,9.306],[19.342,11.167,25.252,10.237],[20.417,11.167,25.79,11.167],[18.805,12.098,25.252,12.098],[19.88,12.098,25.79,13.028],[19.342,13.028,25.252,13.959],[20.417,13.028,25.79,14.89],[18.805,13.959,25.252,15.82],[19.88,13.959,25.79,16.751],[22.566,-3.722,26.864,-26.057],[22.029,-2.792,27.402,-25.126],[21.491,-1.861,26.864,-24.196],[22.566,-1.861,27.402,-23.265],[22.029,-.931,26.864,-22.335],[21.491,0,27.402,-21.404],[22.566,0,26.864,-20.473],[22.029,.931,27.402,-19.543],[21.491,1.861,26.864,-18.612],[22.566,1.861,27.402,-17.681],[22.029,2.792,26.864,-16.751],[21.491,3.722,27.402,-15.82],[22.566,3.722,26.864,-14.89],[22.029,4.653,27.402,-13.959],[21.491,5.584,26.864,-13.028],[22.566,5.584,26.864,-11.167],[22.029,6.514,26.864,-7.445],[21.491,7.445,26.327,-6.514],[22.566,7.445,26.327,2.792],[22.029,8.375,26.864,3.722],[21.491,9.306,26.327,4.653],[22.566,9.306,26.327,6.514],[20.954,10.237,26.864,7.445],[22.029,10.237,26.327,8.375],[21.491,11.167,26.864,9.306],[20.954,12.098,26.327,10.237],[22.029,12.098,26.864,11.167],[21.491,13.028,26.327,12.098],[20.954,13.959,26.864,13.028],[22.029,13.959,26.327,13.959],[21.491,14.89,26.864,14.89],[22.029,15.82,26.327,15.82],[24.178,-4.653,28.476,-25.126],[23.641,-3.722,27.939,-24.196],[23.103,-2.792,27.939,-20.473],[24.178,-2.792,29.013,-20.473],[23.641,-1.861,28.476,-19.543],[23.103,-.931,29.551,-19.543],[24.178,-.931,27.939,-18.612],[23.641,0,29.013,-18.612],[23.103,.931,28.476,-17.681],[24.178,.931,29.551,-17.681],[23.641,1.861,27.939,-16.751],[23.103,2.792,29.013,-16.751],[24.178,2.792,28.476,-15.82],[23.641,3.722,29.551,-15.82],[23.103,4.653,27.939,-14.89],[24.178,4.653,29.013,-14.89],[23.641,5.584,28.476,-13.959],[23.103,6.514,27.939,-13.028],[24.178,6.514,29.013,-13.028],[23.641,7.445,27.402,-12.098],[23.103,8.375,28.476,-12.098],[23.641,9.306,29.013,-11.167],[23.103,10.237,27.402,4.653],[22.566,11.167,28.476,4.653],[22.566,13.028,27.939,5.584],[22.566,14.89,29.013,5.584],[23.641,14.89,27.402,8.375],[23.103,15.82,27.402,10.237],[22.566,16.751,27.939,11.167],[23.641,16.751,27.402,12.098],[23.103,17.681,27.402,13.959],[26.327,-8.375,30.088,-20.473],[25.79,-7.445,30.088,-18.612],[26.864,-7.445,30.088,-16.751],[26.327,-6.514,30.625,-15.82],[27.402,-6.514,30.088,-14.89],[25.79,-5.584,29.551,-13.959],[26.864,-5.584,29.551,-12.098],[25.252,-4.653,29.551,-10.237],[26.327,-4.653,30.088,-9.306],[24.715,-3.722,31.163,-9.306],[25.79,-3.722,32.237,-9.306],[26.864,-3.722,29.551,-8.375],[25.252,-2.792,30.625,-8.375],[26.327,-2.792,31.7,-8.375],[24.715,-1.861,32.774,-8.375],[25.79,-1.861,30.088,-7.445],[26.864,-1.861,31.163,-7.445],[25.252,-.931,32.237,-7.445],[26.327,-.931,33.312,-7.445],[24.715,0,30.625,-6.514],[25.79,0,31.7,-6.514],[25.252,.931,32.774,-6.514],[24.715,1.861,31.163,-5.584],[25.252,2.792,32.237,-5.584],[24.715,3.722,33.312,-5.584],[24.715,5.584,31.7,-4.653],[25.252,6.514,32.774,-4.653],[24.715,7.445,33.849,-4.653],[24.178,8.375,32.237,-3.722],[24.178,15.82,33.312,-3.722],[24.715,16.751,34.386,-3.722],[24.178,17.681,33.849,-2.792]]},IND:{sb:[-13.432,14.507,-14.89,15.82],tb:[-27.402,-1.075,-18.612,14.89],t:[[-11.82,-5.584,-24.178,-8.375],[-10.746,-5.584,-24.715,-7.445],[-11.283,-4.653,-24.178,-6.514],[-10.208,-4.653,-24.715,-5.584],[-10.746,-3.722,-25.252,-4.653],[-10.208,-2.792,-24.178,-4.653],[-12.895,-1.861,-25.79,-3.722],[-11.82,-1.861,-24.715,-3.722],[-10.746,-1.861,-26.864,1.861],[-13.432,-.931,-27.402,2.792],[-12.358,-.931,-26.327,2.792],[-11.283,-.931,-26.864,3.722],[-12.895,0,-25.79,3.722],[-11.82,0,-27.402,4.653],[-10.746,0,-26.327,4.653],[-12.358,.931,-25.252,4.653],[-11.283,.931,-26.864,5.584],[-11.82,1.861,-25.79,5.584],[-9.134,-6.514,-22.029,-17.681],[-9.671,-5.584,-22.566,-16.751],[-8.597,-5.584,-23.103,-15.82],[-9.134,-4.653,-22.029,-15.82],[-9.671,-3.722,-22.566,-14.89],[-8.597,-3.722,-22.566,-13.028],[-9.134,-2.792,-23.103,-12.098],[-9.671,-1.861,-22.029,-12.098],[-8.597,-1.861,-23.641,-11.167],[-10.208,-.931,-22.566,-11.167],[-9.134,-.931,-23.103,-10.237],[-9.671,0,-23.641,-9.306],[-8.597,0,-22.566,-9.306],[-10.208,.931,-23.103,-8.375],[-9.134,.931,-23.641,-7.445],[-9.671,1.861,-22.566,-7.445],[-9.134,2.792,-23.103,-6.514],[-9.134,4.653,-23.641,-5.584],[-9.134,6.514,-22.566,-5.584],[-7.522,-14.89,-21.491,-18.612],[-7.522,-13.028,-20.954,-17.681],[-7.522,-7.445,-21.491,-16.751],[-8.059,-6.514,-20.954,-15.82],[-7.522,-5.584,-21.491,-14.89],[-8.059,-4.653,-21.491,-13.028],[-7.522,-3.722,-20.417,-13.028],[-8.059,-2.792,-20.954,-12.098],[-8.059,-.931,-21.491,-11.167],[-8.059,.931,-22.029,-10.237],[-8.597,1.861,-20.954,-10.237],[-8.059,2.792,-21.491,-9.306],[-8.597,3.722,-22.029,-8.375],[-8.059,4.653,-20.954,-8.375],[-8.597,5.584,-21.491,-7.445],[-8.059,6.514,-22.029,-6.514],[-8.597,7.445,-20.954,-6.514],[-8.059,8.375,-21.491,-5.584],[-6.985,-13.959,-19.88,-13.959],[-6.985,-12.098,-19.88,-12.098],[-6.985,-8.375,-18.805,-12.098],[-6.985,-6.514,-20.417,-11.167],[-6.985,-4.653,-19.342,-11.167],[-6.985,-2.792,-18.268,-11.167],[-7.522,-1.861,-19.88,-10.237],[-6.985,-.931,-18.805,-10.237],[-7.522,0,-20.417,-9.306],[-6.985,.931,-19.342,-9.306],[-7.522,1.861,-18.268,-9.306],[-6.985,2.792,-19.88,-8.375],[-7.522,3.722,-18.805,-8.375],[-6.985,4.653,-20.417,-7.445],[-7.522,5.584,-19.342,-7.445],[-7.522,7.445,-19.88,-6.514],[-7.522,9.306,-18.805,-6.514],[-7.522,11.167,-20.417,-5.584],[-6.447,-14.89,-17.73,-12.098],[-6.447,-13.028,-17.193,-11.167],[-6.447,-11.167,-17.73,-10.237],[-6.447,-9.306,-16.656,-10.237],[-6.447,-7.445,-17.193,-9.306],[-6.447,-5.584,-16.119,-9.306],[-6.447,-3.722,-17.73,-8.375],[-6.447,-1.861,-16.656,-8.375],[-6.447,0,-18.268,-7.445],[-6.447,1.861,-17.193,-7.445],[-6.447,3.722,-16.119,-7.445],[-6.447,5.584,-17.73,-6.514],[-6.985,6.514,-16.656,-6.514],[-6.447,7.445,-18.268,-5.584],[-6.985,8.375,-17.193,-5.584],[-6.447,9.306,-17.73,6.514],[-6.985,10.237,-16.656,6.514],[-6.985,12.098,-17.193,7.445],[-5.373,-14.89,-15.581,-10.237],[-5.91,-13.959,-14.507,-10.237],[-5.91,-12.098,-15.044,-9.306],[-5.91,-10.237,-15.581,-8.375],[-5.91,-8.375,-14.507,-8.375],[-5.91,-6.514,-15.044,-7.445],[-5.91,-4.653,-15.581,-6.514],[-5.91,-2.792,-14.507,-6.514],[-5.91,-.931,-16.119,-5.584],[-5.91,.931,-15.044,-5.584],[-5.91,2.792,-15.581,-4.653],[-5.91,4.653,-14.507,-4.653],[-5.91,6.514,-15.044,-3.722],[-5.91,8.375,-14.507,-2.792],[-5.91,10.237,-16.119,5.584],[-6.447,11.167,-15.044,5.584],[-5.91,12.098,-15.581,6.514],[-6.447,13.028,-16.119,7.445],[-5.91,13.959,-15.044,7.445],[-4.836,-13.959,-13.432,-10.237],[-5.373,-13.028,-13.969,-9.306],[-4.836,-12.098,-13.432,-8.375],[-5.373,-11.167,-13.969,-7.445],[-5.373,-9.306,-13.432,-6.514],[-5.373,-7.445,-13.969,-5.584],[-5.373,-5.584,-13.432,-4.653],[-5.373,-3.722,-13.969,-3.722],[-5.373,-1.861,-13.432,-2.792],[-5.373,0,-13.969,-1.861],[-5.373,1.861,-13.969,3.722],[-5.373,3.722,-14.507,4.653],[-5.373,5.584,-13.969,5.584],[-5.373,7.445,-14.507,6.514],[-5.373,9.306,-13.969,7.445],[-5.373,11.167,-14.507,8.375],[-5.373,13.028,-13.969,9.306],[-5.373,14.89,-13.969,11.167],[-4.298,-13.028,-12.895,-9.306],[-4.298,-11.167,-12.895,-7.445],[-4.836,-10.237,-12.895,-5.584],[-4.298,-9.306,-12.895,-3.722],[-4.836,-8.375,-12.895,-1.861],[-4.836,-6.514,-13.432,-.931],[-4.836,-4.653,-12.895,0],[-4.836,-2.792,-13.432,.931],[-4.836,-.931,-12.895,1.861],[-4.836,.931,-13.432,2.792],[-4.836,2.792,-12.895,3.722],[-4.836,4.653,-13.432,4.653],[-4.836,6.514,-12.895,5.584],[-4.836,8.375,-13.432,6.514],[-4.836,10.237,-12.895,7.445],[-4.836,12.098,-13.432,8.375],[-4.836,13.959,-13.432,10.237],[-4.836,15.82,-13.432,12.098],[-3.761,-13.959,-11.82,-9.306],[-3.761,-12.098,-12.358,-8.375],[-3.761,-10.237,-11.82,-7.445],[-3.761,-8.375,-12.358,-6.514],[-4.298,-7.445,-11.82,-5.584],[-3.761,-6.514,-12.358,-4.653],[-4.298,-5.584,-11.82,-3.722],[-3.761,-4.653,-12.358,-2.792],[-4.298,-3.722,-11.82,-1.861],[-4.298,-1.861,-12.358,-.931],[-4.298,0,-12.358,.931],[-4.298,1.861,-12.358,2.792],[-4.298,3.722,-12.358,4.653],[-4.298,5.584,-12.358,6.514],[-4.298,7.445,-12.358,8.375],[-4.298,9.306,-12.895,9.306],[-4.298,11.167,-12.358,10.237],[-4.298,13.028,-12.895,11.167],[-4.298,14.89,-12.358,12.098],[-3.224,-13.028,-11.283,-10.237],[-3.224,-11.167,-11.283,-8.375],[-3.224,-9.306,-11.283,-6.514],[-3.224,-7.445,-11.283,-4.653],[-3.224,-5.584,-11.283,-2.792],[-3.224,-3.722,-11.283,-.931],[-3.761,-2.792,-11.82,0],[-3.224,-1.861,-11.283,.931],[-3.761,-.931,-11.82,1.861],[-3.224,0,-11.283,2.792],[-3.761,.931,-11.82,3.722],[-3.761,2.792,-11.283,4.653],[-3.761,4.653,-11.82,5.584],[-3.761,6.514,-11.283,6.514],[-3.761,8.375,-11.82,7.445],[-3.761,10.237,-11.82,9.306],[-3.761,12.098,-11.82,11.167],[-3.761,13.959,-11.82,13.028],[-2.686,-13.959,-10.746,-11.167],[-2.686,-12.098,-10.208,-10.237],[-2.686,-8.375,-10.746,-9.306],[-2.686,-6.514,-10.746,-7.445],[-2.686,-4.653,-10.746,-5.584],[-2.686,-2.792,-10.746,-3.722],[-2.686,-.931,-10.746,-1.861],[-2.686,.931,-10.746,0],[-3.224,1.861,-10.746,1.861],[-2.686,2.792,-10.746,3.722],[-3.224,3.722,-10.746,5.584],[-2.686,4.653,-10.746,7.445],[-3.224,5.584,-11.283,8.375],[-2.686,6.514,-10.746,9.306],[-3.224,7.445,-11.283,10.237],[-3.224,9.306,-10.746,11.167],[-3.224,11.167,-11.283,12.098],[-3.224,13.028,-10.746,13.028],[-2.149,-13.028,-9.671,-11.167],[-1.612,-8.375,-9.671,-9.306],[-2.149,-7.445,-10.208,-8.375],[-1.612,-6.514,-9.671,-7.445],[-2.149,-5.584,-10.208,-6.514],[-2.149,-3.722,-9.671,-5.584],[-2.149,-1.861,-10.208,-4.653],[-2.149,0,-9.671,-3.722],[-2.149,1.861,-10.208,-2.792],[-2.149,3.722,-10.208,-.931],[-2.149,5.584,-10.208,.931],[-2.149,7.445,-10.208,2.792],[-2.686,8.375,-10.208,4.653],[-2.149,9.306,-10.208,6.514],[-2.686,10.237,-10.208,8.375],[-2.149,11.167,-10.208,10.237],[-2.686,12.098,-10.208,12.098],[-2.686,13.959,-10.208,13.959],[-1.075,-5.584,-9.134,-12.098],[-1.612,-4.653,-9.134,-10.237],[-.537,-4.653,-9.134,-8.375],[-1.075,-3.722,-9.134,-6.514],[-1.612,-2.792,-9.134,-4.653],[-.537,-2.792,-9.134,-2.792],[-1.075,-1.861,-9.671,-1.861],[-1.612,-.931,-9.134,-.931],[-.537,-.931,-9.671,0],[-1.075,0,-9.134,.931],[-1.612,.931,-9.671,1.861],[-.537,.931,-9.134,2.792],[-1.075,1.861,-9.671,3.722],[-1.612,2.792,-9.671,5.584],[-1.075,3.722,-9.671,7.445],[-1.612,4.653,-9.671,9.306],[-1.075,5.584,-9.671,11.167],[-1.612,6.514,-9.671,13.028],[-1.075,7.445,-9.671,14.89],[0,-5.584,-8.597,-9.306],[.537,-4.653,-8.597,-7.445],[0,-3.722,-8.597,-5.584],[1.075,-3.722,-8.597,-3.722],[.537,-2.792,-8.597,-1.861],[0,-1.861,-8.597,0],[.537,-.931,-8.597,1.861],[0,0,-8.597,3.722],[.537,.931,-9.134,4.653],[0,1.861,-8.597,5.584],[-.537,2.792,-9.134,6.514],[.537,2.792,-8.597,7.445],[0,3.722,-9.134,8.375],[-.537,4.653,-8.597,9.306],[.537,4.653,-9.134,10.237],[0,5.584,-8.597,11.167],[-.537,6.514,-9.134,12.098],[.537,6.514,-9.134,13.959],[1.612,-4.653,-8.059,-10.237],[2.686,-4.653,-7.522,-9.306],[2.149,-3.722,-8.059,-8.375],[1.612,-2.792,-7.522,-7.445],[2.686,-2.792,-8.059,-6.514],[1.075,-1.861,-7.522,-5.584],[2.149,-1.861,-8.059,-4.653],[1.612,-.931,-7.522,-3.722],[1.075,0,-8.059,-2.792],[2.149,0,-7.522,-1.861],[1.612,.931,-8.059,-.931],[1.075,1.861,-8.059,.931],[2.149,1.861,-8.059,2.792],[1.612,2.792,-8.059,4.653],[1.075,3.722,-8.059,6.514],[2.149,3.722,-8.059,8.375],[1.612,4.653,-8.059,10.237],[1.075,5.584,-8.597,13.028],[3.224,-3.722,-6.985,-10.237],[4.298,-3.722,-6.447,-9.306],[3.761,-2.792,-6.985,-8.375],[4.836,-2.792,-6.447,-7.445],[3.224,-1.861,-6.985,-6.514],[4.298,-1.861,-6.447,-5.584],[2.686,-.931,-6.985,-4.653],[3.761,-.931,-6.985,-2.792],[4.836,-.931,-6.985,-.931],[3.224,0,-7.522,0],[4.298,0,-6.985,.931],[2.686,.931,-7.522,1.861],[3.761,.931,-6.985,2.792],[3.224,1.861,-7.522,3.722],[4.298,1.861,-6.985,4.653],[2.686,2.792,-7.522,5.584],[3.761,2.792,-6.985,6.514],[3.224,3.722,-7.522,7.445],[10.208,-4.653,-5.373,-11.167],[5.373,-3.722,-5.91,-10.237],[6.447,-3.722,-5.373,-9.306],[7.522,-3.722,-5.91,-8.375],[8.597,-3.722,-5.373,-7.445],[9.671,-3.722,-5.91,-6.514],[5.91,-2.792,-5.373,-5.584],[8.059,-2.792,-5.91,-4.653],[9.134,-2.792,-6.447,-3.722],[10.208,-2.792,-5.373,-3.722],[5.373,-1.861,-5.91,-2.792],[5.91,-.931,-6.447,-1.861],[10.208,-.931,-5.373,-1.861],[5.373,0,-5.91,-.931],[6.447,0,-6.447,0],[4.836,.931,-5.373,0],[5.91,.931,-5.91,.931],[6.985,.931,-6.447,1.861],[4.836,2.792,-6.447,3.722],[11.283,-6.514,-1.075,-18.612],[12.358,-6.514,-2.149,-13.028],[13.432,-6.514,-3.761,-12.098],[14.507,-6.514,-2.686,-12.098],[10.746,-5.584,-4.298,-11.167],[11.82,-5.584,-3.224,-11.167],[12.895,-5.584,-4.836,-10.237],[13.969,-5.584,-3.761,-10.237],[11.283,-4.653,-4.298,-9.306],[12.358,-4.653,-3.224,-9.306],[10.746,-3.722,-4.836,-8.375],[11.82,-3.722,-3.761,-8.375],[12.895,-3.722,-4.298,-7.445],[11.283,-2.792,-4.836,-6.514],[12.358,-2.792,-3.761,-6.514],[10.746,-1.861,-4.298,-5.584],[11.82,-1.861,-4.836,-4.653],[11.283,-.931,-4.836,-2.792]]},ARG:{sb:[-6.447,10.208,-14.89,20.473],tb:[-42.446,-8.059,-19.543,7.445],t:[[-5.373,-7.445,-39.759,-1.861],[-5.91,-6.514,-42.446,-.931],[-5.373,-5.584,-41.371,-.931],[-5.91,-4.653,-40.296,-.931],[-5.373,-3.722,-41.908,0],[-5.91,.931,-40.834,0],[-5.91,2.792,-42.446,.931],[-5.91,4.653,-41.371,.931],[-6.447,5.584,-40.296,.931],[-5.91,6.514,-41.908,1.861],[-6.447,7.445,-40.834,1.861],[-5.91,8.375,-41.371,2.792],[-5.91,10.237,-40.296,2.792],[-5.91,13.959,-40.834,3.722],[-6.447,14.89,-40.296,4.653],[-5.91,15.82,-40.296,6.514],[-4.836,-8.375,-38.147,-6.514],[-4.836,-6.514,-38.685,-1.861],[-4.836,-4.653,-39.222,-.931],[-4.836,-2.792,-38.147,-.931],[-5.373,-1.861,-39.759,0],[-4.836,-.931,-38.685,0],[-5.373,0,-39.222,.931],[-4.836,.931,-39.759,1.861],[-5.373,1.861,-38.685,1.861],[-5.373,3.722,-39.222,2.792],[-5.373,5.584,-39.759,3.722],[-5.373,7.445,-38.685,3.722],[-5.373,9.306,-39.222,4.653],[-5.373,11.167,-39.759,5.584],[-5.373,13.028,-38.685,5.584],[-5.373,14.89,-39.222,6.514],[-5.373,16.751,-39.759,7.445],[-4.298,-11.167,-37.61,-9.306],[-4.298,-9.306,-37.073,-8.375],[-4.298,-7.445,-37.61,-7.445],[-4.298,-5.584,-37.073,-6.514],[-4.298,-3.722,-37.61,-5.584],[-4.298,-1.861,-37.073,-4.653],[-4.298,0,-37.61,-3.722],[-4.836,2.792,-37.073,-2.792],[-4.836,4.653,-37.61,-1.861],[-4.836,6.514,-37.073,-.931],[-4.836,8.375,-37.61,0],[-4.836,10.237,-38.147,.931],[-4.836,12.098,-37.61,1.861],[-4.836,13.959,-38.147,2.792],[-4.836,15.82,-37.61,3.722],[-4.836,17.681,-38.147,4.653],[-3.761,-12.098,-35.998,-10.237],[-3.761,-10.237,-36.535,-9.306],[-3.761,-8.375,-35.998,-8.375],[-3.761,-6.514,-36.535,-7.445],[-3.761,-4.653,-35.998,-6.514],[-3.761,-2.792,-36.535,-5.584],[-3.761,-.931,-35.998,-4.653],[-4.298,1.861,-36.535,-3.722],[-4.298,3.722,-35.998,-2.792],[-4.298,5.584,-36.535,-1.861],[-4.298,7.445,-36.535,0],[-4.298,9.306,-37.073,.931],[-4.298,11.167,-36.535,1.861],[-4.298,13.028,-37.073,2.792],[-4.298,14.89,-36.535,3.722],[-4.298,16.751,-37.073,4.653],[-3.224,-13.028,-34.924,-13.959],[-3.224,-11.167,-34.924,-12.098],[-3.224,-9.306,-35.461,-11.167],[-3.224,-7.445,-34.924,-10.237],[-3.224,-5.584,-35.461,-9.306],[-3.224,-3.722,-34.924,-8.375],[-3.224,-1.861,-35.461,-7.445],[-3.761,.931,-35.461,-5.584],[-3.761,2.792,-35.461,-3.722],[-3.761,4.653,-35.461,-1.861],[-3.761,6.514,-35.998,-.931],[-3.761,8.375,-35.461,0],[-3.761,10.237,-35.998,.931],[-3.761,12.098,-35.461,1.861],[-3.761,13.959,-35.998,2.792],[-3.761,15.82,-35.461,3.722],[-3.761,17.681,-35.998,4.653],[-2.686,-13.959,-34.386,-14.89],[-2.686,-12.098,-33.849,-13.959],[-2.686,-10.237,-34.386,-13.028],[-2.686,-8.375,-33.849,-12.098],[-2.686,-6.514,-34.386,-11.167],[-2.686,-4.653,-34.386,-9.306],[-2.686,-2.792,-34.386,-7.445],[-3.224,0,-34.924,-6.514],[-3.224,1.861,-34.386,-5.584],[-3.224,3.722,-34.924,-4.653],[-3.224,5.584,-34.386,-3.722],[-3.224,7.445,-34.924,-2.792],[-3.224,9.306,-34.386,-1.861],[-3.224,11.167,-34.924,-.931],[-3.224,13.028,-34.386,0],[-3.224,14.89,-34.924,.931],[-2.149,-14.89,-33.312,-14.89],[-2.149,-13.028,-33.312,-13.028],[-2.149,-11.167,-33.312,-11.167],[-2.149,-9.306,-33.849,-10.237],[-2.149,-7.445,-33.312,-9.306],[-2.149,-5.584,-33.849,-8.375],[-2.149,-3.722,-33.312,-7.445],[-2.686,-.931,-33.849,-6.514],[-2.686,.931,-33.312,-5.584],[-2.686,2.792,-33.849,-4.653],[-2.686,4.653,-33.312,-3.722],[-2.686,6.514,-33.849,-2.792],[-2.686,8.375,-33.312,-1.861],[-2.686,10.237,-33.849,-.931],[-2.686,12.098,-33.312,0],[-2.686,13.959,-33.849,.931],[-1.612,-13.959,-32.237,-14.89],[-1.612,-12.098,-32.774,-13.959],[-1.612,-10.237,-32.237,-13.028],[-1.612,-8.375,-32.774,-12.098],[-1.612,-6.514,-32.237,-11.167],[-1.612,-4.653,-32.774,-10.237],[-1.612,-2.792,-32.237,-9.306],[-2.149,-1.861,-32.774,-8.375],[-1.612,-.931,-32.237,-7.445],[-2.149,0,-32.774,-6.514],[-2.149,1.861,-32.237,-5.584],[-2.149,3.722,-32.774,-4.653],[-2.149,5.584,-32.237,-3.722],[-2.149,7.445,-32.774,-2.792],[-2.149,9.306,-32.237,-1.861],[-2.149,13.028,-32.774,-.931],[-2.149,20.473,-32.774,.931],[-1.075,-14.89,-31.163,-14.89],[-1.075,-13.028,-31.7,-13.959],[-1.075,-11.167,-31.163,-13.028],[-1.075,-9.306,-31.7,-12.098],[-1.075,-7.445,-31.163,-11.167],[-1.075,-5.584,-31.7,-10.237],[-1.075,-3.722,-31.163,-9.306],[-1.075,-1.861,-31.7,-8.375],[-1.075,0,-31.163,-7.445],[-1.612,.931,-31.7,-6.514],[-1.075,1.861,-31.163,-5.584],[-1.612,2.792,-31.7,-4.653],[-1.075,3.722,-31.7,-2.792],[-1.612,4.653,-31.7,-.931],[-1.612,6.514,-32.237,0],[-1.612,8.375,-31.7,.931],[0,-14.89,-30.625,-15.82],[-.537,-13.959,-30.088,-14.89],[0,-13.028,-30.625,-13.959],[-.537,-12.098,-30.088,-13.028],[0,-11.167,-30.625,-12.098],[-.537,-10.237,-30.088,-11.167],[0,-9.306,-30.625,-10.237],[-.537,-8.375,-30.088,-9.306],[-.537,-6.514,-30.625,-8.375],[-.537,-4.653,-30.625,-6.514],[-.537,-2.792,-30.625,-4.653],[-.537,-.931,-31.163,-3.722],[-.537,.931,-30.625,-2.792],[-.537,2.792,-31.163,-1.861],[-.537,4.653,-30.625,-.931],[-1.075,5.584,-31.163,0],[-1.075,7.445,-30.625,.931],[.537,-13.959,-29.551,-15.82],[.537,-12.098,-29.551,-13.959],[.537,-10.237,-29.551,-12.098],[.537,-8.375,-29.551,-10.237],[0,-7.445,-29.551,-8.375],[.537,-6.514,-30.088,-7.445],[0,-5.584,-29.551,-6.514],[.537,-4.653,-30.088,-5.584],[0,-3.722,-29.551,-4.653],[.537,-2.792,-30.088,-3.722],[0,-1.861,-29.551,-2.792],[.537,-.931,-30.088,-1.861],[0,0,-29.551,-.931],[0,1.861,-30.088,0],[0,3.722,-29.551,.931],[0,5.584,-30.088,1.861],[1.075,-14.89,-28.476,-15.82],[1.612,-13.959,-29.013,-14.89],[1.075,-13.028,-28.476,-13.959],[1.075,-11.167,-29.013,-13.028],[1.075,-9.306,-28.476,-12.098],[1.075,-7.445,-29.013,-11.167],[1.075,-5.584,-28.476,-10.237],[1.075,-3.722,-29.013,-9.306],[1.075,-1.861,-29.013,-7.445],[1.075,0,-29.013,-5.584],[.537,.931,-29.013,-3.722],[1.075,1.861,-29.013,-1.861],[.537,2.792,-29.013,0],[1.075,3.722,-29.013,1.861],[.537,4.653,-29.551,2.792],[1.075,5.584,-29.013,3.722],[2.149,-13.028,-27.939,-14.89],[1.612,-12.098,-27.939,-13.028],[2.149,-11.167,-27.939,-11.167],[1.612,-10.237,-27.939,-9.306],[2.149,-9.306,-28.476,-8.375],[1.612,-8.375,-27.939,-7.445],[2.149,-7.445,-28.476,-6.514],[1.612,-6.514,-27.939,-5.584],[2.149,-5.584,-28.476,-4.653],[1.612,-4.653,-27.939,-3.722],[2.149,-3.722,-28.476,-2.792],[1.612,-2.792,-27.939,-1.861],[2.149,-1.861,-28.476,-.931],[1.612,-.931,-27.939,0],[2.149,0,-28.476,.931],[1.612,.931,-27.939,1.861],[1.612,2.792,-28.476,2.792],[2.686,-13.959,-26.864,-16.751],[3.224,-13.028,-27.402,-15.82],[2.686,-12.098,-26.864,-14.89],[3.224,-11.167,-27.402,-13.959],[2.686,-10.237,-26.864,-13.028],[3.224,-9.306,-27.402,-12.098],[2.686,-8.375,-26.864,-11.167],[3.224,-7.445,-27.402,-10.237],[2.686,-6.514,-26.864,-9.306],[3.224,-5.584,-27.402,-8.375],[2.686,-4.653,-27.402,-6.514],[2.686,-2.792,-27.402,-4.653],[2.686,-.931,-27.402,-2.792],[2.686,.931,-27.402,-.931],[2.149,1.861,-27.402,.931],[2.686,2.792,-27.939,3.722],[4.298,-13.028,-26.327,-17.681],[3.761,-12.098,-25.79,-16.751],[4.298,-11.167,-26.327,-15.82],[3.761,-10.237,-25.79,-14.89],[4.298,-9.306,-26.327,-13.959],[3.761,-8.375,-26.327,-12.098],[3.761,-6.514,-26.327,-10.237],[3.761,-4.653,-26.327,-8.375],[3.224,-3.722,-26.864,-7.445],[3.761,-2.792,-26.327,-6.514],[3.224,-1.861,-26.864,-5.584],[3.761,-.931,-26.327,-4.653],[3.224,0,-26.864,-3.722],[3.761,.931,-26.327,-2.792],[3.224,1.861,-26.864,-1.861],[3.761,2.792,-26.864,0],[4.836,-12.098,-24.715,-18.612],[5.373,-11.167,-25.252,-17.681],[4.836,-10.237,-24.715,-16.751],[5.373,-9.306,-25.252,-15.82],[4.836,-8.375,-25.252,-13.959],[4.298,-7.445,-25.79,-13.028],[4.836,-6.514,-24.715,-13.028],[4.298,-5.584,-25.252,-12.098],[4.836,-4.653,-25.79,-11.167],[4.298,-3.722,-24.715,-11.167],[4.836,-2.792,-25.252,-10.237],[4.298,-1.861,-25.79,-9.306],[4.836,-.931,-24.715,-9.306],[4.298,0,-25.252,-8.375],[4.836,.931,-25.79,-7.445],[4.298,1.861,-25.252,-6.514],[4.836,2.792,-25.79,-5.584],[10.208,-10.237,-22.029,-19.543],[6.447,-9.306,-23.641,-18.612],[7.522,-9.306,-22.566,-18.612],[8.597,-9.306,-24.178,-17.681],[9.671,-9.306,-23.103,-17.681],[5.91,-8.375,-23.641,-16.751],[6.985,-8.375,-13.432,-15.82],[8.059,-8.375,-12.358,-15.82],[5.373,-7.445,-11.283,-15.82],[6.447,-7.445,-8.059,-15.82],[5.91,-6.514,-13.969,-14.89],[5.373,-5.584,-12.895,-14.89],[5.373,-3.722,-14.507,-13.959],[5.373,0,-23.641,-13.028],[5.91,.931,-24.178,-12.098],[5.373,1.861,-24.178,-10.237]]},COL:{sb:[-5.91,5.91,-8.375,7.445],tb:[-26.327,-13.969,-5.584,5.584],t:[[-4.298,-3.722,-25.252,-2.792],[-4.836,-2.792,-25.79,-1.861],[-4.298,-1.861,-24.715,-1.861],[-4.836,-.931,-26.327,-.931],[-4.298,0,-25.252,-.931],[-4.836,.931,-25.79,0],[-5.373,1.861,-26.327,.931],[-4.298,1.861,-25.252,.931],[-5.91,2.792,-25.79,1.861],[-4.836,2.792,-25.252,2.792],[-3.224,-5.584,-23.641,-3.722],[-3.761,-4.653,-24.178,-2.792],[-3.224,-3.722,-23.641,-1.861],[-3.761,-2.792,-24.178,-.931],[-3.224,-1.861,-24.715,0],[-3.761,-.931,-23.641,0],[-3.224,0,-24.178,.931],[-3.761,.931,-24.715,1.861],[-3.224,1.861,-23.641,1.861],[-3.761,2.792,-24.178,2.792],[-4.298,3.722,-24.715,3.722],[-2.149,-7.445,-23.103,-4.653],[-2.686,-6.514,-22.566,-3.722],[-2.149,-5.584,-23.103,-2.792],[-2.686,-4.653,-22.566,-1.861],[-2.149,-3.722,-23.103,-.931],[-2.686,-2.792,-22.566,0],[-2.686,-.931,-23.103,.931],[-2.686,.931,-22.566,1.861],[-2.686,2.792,-23.103,2.792],[-3.224,3.722,-23.641,3.722],[-1.612,-6.514,-22.029,-4.653],[-1.612,-4.653,-21.491,-3.722],[-1.612,-2.792,-22.029,-2.792],[-2.149,-1.861,-21.491,-1.861],[-1.612,-.931,-22.029,-.931],[-2.149,0,-21.491,0],[-1.612,.931,-22.029,.931],[-2.149,1.861,-21.491,1.861],[-1.612,2.792,-22.029,2.792],[-2.149,3.722,-22.566,3.722],[-1.075,-7.445,-20.954,-4.653],[-.537,-6.514,-20.417,-3.722],[-1.075,-5.584,-20.954,-2.792],[-.537,-4.653,-20.417,-1.861],[-1.075,-3.722,-20.954,-.931],[-1.075,-1.861,-20.417,0],[-1.075,0,-20.954,.931],[-1.075,1.861,-20.417,1.861],[-1.075,3.722,-20.954,2.792],[-1.612,4.653,-21.491,3.722],[-1.075,5.584,-20.954,4.653],[0,-7.445,-19.342,-5.584],[0,-5.584,-19.88,-4.653],[0,-3.722,-19.342,-3.722],[-.537,-2.792,-19.88,-2.792],[0,-1.861,-19.342,-1.861],[-.537,-.931,-19.88,-.931],[0,0,-19.88,.931],[-.537,.931,-19.88,2.792],[-.537,2.792,-20.417,3.722],[-.537,4.653,-19.88,4.653],[.537,-8.375,-18.805,-4.653],[.537,-4.653,-18.268,-3.722],[.537,-2.792,-18.805,-2.792],[.537,-.931,-18.268,-1.861],[.537,.931,-18.805,-.931],[0,1.861,-19.342,0],[.537,2.792,-18.805,.931],[0,3.722,-19.342,1.861],[.537,4.653,-18.805,2.792],[0,5.584,-19.342,3.722],[.537,6.514,-18.805,4.653],[1.612,-2.792,-17.73,-4.653],[1.075,-1.861,-17.73,-2.792],[1.612,-.931,-17.73,-.931],[1.075,0,-18.268,0],[1.612,.931,-17.73,.931],[1.075,1.861,-18.268,1.861],[1.612,2.792,-17.73,2.792],[1.075,3.722,-18.268,3.722],[1.612,4.653,-17.73,4.653],[1.075,5.584,-18.268,5.584],[2.686,-2.792,-16.656,-4.653],[2.149,-1.861,-17.193,-3.722],[2.686,-.931,-16.656,-2.792],[2.149,0,-17.193,-1.861],[2.686,.931,-16.656,-.931],[2.149,1.861,-17.193,0],[2.686,2.792,-16.656,.931],[2.149,3.722,-17.193,1.861],[2.149,5.584,-17.193,3.722],[1.612,6.514,-17.193,5.584],[3.224,-1.861,-16.119,-3.722],[3.761,-.931,-15.581,-2.792],[3.224,0,-16.119,-1.861],[3.761,.931,-15.581,-.931],[3.224,1.861,-16.119,0],[3.761,2.792,-15.581,.931],[3.224,3.722,-16.119,1.861],[2.686,4.653,-16.656,2.792],[3.224,5.584,-15.581,2.792],[2.686,6.514,-16.119,3.722],[3.224,7.445,-16.656,4.653],[4.298,-1.861,-15.044,-1.861],[5.373,-1.861,-14.507,-.931],[4.836,-.931,-15.044,0],[4.298,0,-13.969,0],[5.373,0,-14.507,.931],[4.836,.931,-15.044,1.861],[5.91,.931,-13.969,1.861],[4.298,1.861,-14.507,2.792],[5.373,1.861,-15.044,3.722],[3.761,6.514,-15.581,4.653]]}}};var xi={dur:71.52275252525253,lines:[{i:0,who:"N",text:"Russia. The biggest country on Earth.",s:1.3,e:3.5,w:[1.3,2.1,2.3,2.633,3.033,3.167,3.5],env:[0,.3333333333333333,1,1,.7777777777777778,.4444444444444444,.3333333333333333,.2222222222222222,.3333333333333333,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,.3333333333333333,.4444444444444444,.1111111111111111,0,0,0,.5555555555555556,1,.6666666666666666,.2222222222222222,.6666666666666666,.7777777777777778,.2222222222222222,.2222222222222222,0,.1111111111111111,.2222222222222222,.2222222222222222,.8888888888888888,.4444444444444444,.1111111111111111,.1111111111111111,.2222222222222222,.4444444444444444,.5555555555555556,.4444444444444444,.4444444444444444,.5555555555555556,.5555555555555556,.7777777777777778,.7777777777777778,.5555555555555556,.3333333333333333,.2222222222222222,.2222222222222222,.2222222222222222,0,0,0,0,0,0]},{i:1,who:"R",text:"Finally. A proper introduction.",s:4.1,e:6.507,w:[4.1,5.137,5.359,5.804,6.507],env:[.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,.2222222222222222,1,.7777777777777778,.2222222222222222,.7777777777777778,.5555555555555556,.3333333333333333,.3333333333333333,.2222222222222222,.2222222222222222,.1111111111111111,.1111111111111111,.2222222222222222,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.3333333333333333,0,0,0,0,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,1,1,.6666666666666666,.1111111111111111,0,.2222222222222222,.4444444444444444,.5555555555555556,.3333333333333333,.2222222222222222,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,.4444444444444444,.5555555555555556,.2222222222222222,.6666666666666666,.3333333333333333,.1111111111111111,0,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,.1111111111111111,0,0,0,0]},{i:2,who:"N",text:"So let's chop him into one thousand, seven hundred and ten pieces.",s:6.807,e:9.83,w:[6.807,6.941,7.174,7.374,7.474,7.741,7.941,8.507,8.674,8.974,9.174,9.341,9.83],env:[.4444444444444444,.7777777777777778,1,.8888888888888888,.8888888888888888,.7777777777777778,.3333333333333333,0,.2222222222222222,.4444444444444444,0,.2222222222222222,.4444444444444444,.6666666666666666,.8888888888888888,.2222222222222222,0,.6666666666666666,.7777777777777778,.6666666666666666,.6666666666666666,.6666666666666666,.4444444444444444,.3333333333333333,.4444444444444444,.4444444444444444,.2222222222222222,.2222222222222222,1,.8888888888888888,.6666666666666666,.7777777777777778,.5555555555555556,0,.1111111111111111,.7777777777777778,.6666666666666666,.6666666666666666,.6666666666666666,.4444444444444444,.2222222222222222,.2222222222222222,.4444444444444444,.6666666666666666,.4444444444444444,.2222222222222222,.2222222222222222,.2222222222222222,.2222222222222222,.3333333333333333,.7777777777777778,.7777777777777778,.2222222222222222,.6666666666666666,.5555555555555556,.4444444444444444,.3333333333333333,.5555555555555556,.6666666666666666,.4444444444444444,.5555555555555556,.5555555555555556,.3333333333333333,.4444444444444444,.7777777777777778,.6666666666666666,.2222222222222222,0,.2222222222222222,.1111111111111111,.2222222222222222,.3333333333333333,.5555555555555556,.5555555555555556,.4444444444444444,.3333333333333333,.2222222222222222,.1111111111111111,.2222222222222222,.7777777777777778,.6666666666666666,.4444444444444444,.2222222222222222,.2222222222222222,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,.1111111111111111,.1111111111111111]},{i:3,who:"R",text:"Chop me into WHAT?",s:10.18,e:11.353,w:[10.18,10.427,10.649,10.946,11.353],env:[.3333333333333333,.5555555555555556,.7777777777777778,.8888888888888888,.1111111111111111,0,.1111111111111111,.2222222222222222,.7777777777777778,.2222222222222222,.1111111111111111,.4444444444444444,.6666666666666666,.4444444444444444,.1111111111111111,.1111111111111111,.2222222222222222,.6666666666666666,.5555555555555556,.2222222222222222,.2222222222222222,.2222222222222222,.2222222222222222,.1111111111111111,.2222222222222222,.8888888888888888,1,1,.8888888888888888,.4444444444444444,0,0,.1111111111111111,.2222222222222222,.1111111111111111,0]},{i:4,who:"N",text:"One tile is ten thousand square kilometers. Fill every tile, and he's full.",s:11.653,e:15.876,w:[11.653,11.786,12.186,12.42,12.653,13.053,13.32,14.253,14.586,14.953,15.286,15.386,15.586,15.876],env:[1,1,.7777777777777778,.7777777777777778,.4444444444444444,.2222222222222222,.2222222222222222,.5555555555555556,.6666666666666666,.3333333333333333,.3333333333333333,.3333333333333333,.2222222222222222,.3333333333333333,.1111111111111111,0,.1111111111111111,.6666666666666666,.4444444444444444,.2222222222222222,0,.1111111111111111,.1111111111111111,.2222222222222222,.5555555555555556,.5555555555555556,.5555555555555556,.4444444444444444,.1111111111111111,0,0,.2222222222222222,.6666666666666666,.5555555555555556,.6666666666666666,.8888888888888888,.5555555555555556,.2222222222222222,.2222222222222222,.2222222222222222,.2222222222222222,.2222222222222222,.2222222222222222,.3333333333333333,0,.2222222222222222,.7777777777777778,.6666666666666666,.5555555555555556,.3333333333333333,.1111111111111111,.1111111111111111,.3333333333333333,.3333333333333333,.6666666666666666,.6666666666666666,.5555555555555556,.6666666666666666,.4444444444444444,0,.2222222222222222,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,.1111111111111111,.1111111111111111,.3333333333333333,1,1,.6666666666666666,.2222222222222222,0,0,.8888888888888888,1,.7777777777777778,.2222222222222222,.7777777777777778,.6666666666666666,.5555555555555556,0,.2222222222222222,.2222222222222222,.8888888888888888,.6666666666666666,.6666666666666666,.6666666666666666,.5555555555555556,.4444444444444444,.2222222222222222,0,0,0,0,0,.5555555555555556,.6666666666666666,.4444444444444444,.6666666666666666,.6666666666666666,.3333333333333333,.2222222222222222,.1111111111111111,0,0,.7777777777777778,.6666666666666666,.4444444444444444,.2222222222222222,.1111111111111111,.1111111111111111,0,0]},{i:5,who:"P",text:"Okay, your turn! How many countries will fit? Lock in your number!",s:16.226,e:20.262,w:[16.226,16.735,17.098,17.68,17.826,18.226,18.516,18.771,19.353,19.571,19.716,19.862,20.262],env:[1,.7777777777777778,.7777777777777778,.1111111111111111,.2222222222222222,.4444444444444444,.8888888888888888,.6666666666666666,.3333333333333333,.2222222222222222,.1111111111111111,0,0,0,.1111111111111111,.2222222222222222,.2222222222222222,.5555555555555556,.6666666666666666,.8888888888888888,1,.7777777777777778,0,.2222222222222222,.3333333333333333,.6666666666666666,.6666666666666666,.4444444444444444,.3333333333333333,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,.1111111111111111,.3333333333333333,.3333333333333333,.6666666666666666,.7777777777777778,.2222222222222222,.2222222222222222,.6666666666666666,.1111111111111111,.2222222222222222,.1111111111111111,0,.1111111111111111,.2222222222222222,.2222222222222222,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,.1111111111111111,.2222222222222222,.4444444444444444,.2222222222222222,.1111111111111111,.1111111111111111,.4444444444444444,.5555555555555556,.2222222222222222,0,0,0,0,.8888888888888888,.7777777777777778,.7777777777777778,.5555555555555556,.1111111111111111,0,0,.1111111111111111,0,0,0,0,0,0,0,0,0,0,.1111111111111111,.3333333333333333,.6666666666666666,1,1,.6666666666666666,0,0,.6666666666666666,1,.7777777777777778,.4444444444444444,.6666666666666666,1,.8888888888888888,.5555555555555556,.4444444444444444,.8888888888888888,.8888888888888888,.6666666666666666,.2222222222222222,.2222222222222222,.3333333333333333,.5555555555555556,.3333333333333333,.2222222222222222,0,0,0]},{i:6,who:"N",text:"First guest. The United States.",s:21.762,e:23.695,w:[21.762,22.029,22.762,22.829,23.229,23.695],env:[0,0,.4444444444444444,1,1,.8888888888888888,.3333333333333333,.1111111111111111,0,.1111111111111111,.3333333333333333,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,0,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,.2222222222222222,.4444444444444444,.5555555555555556,1,1,1,.8888888888888888,.6666666666666666,.3333333333333333,.1111111111111111,.2222222222222222,.4444444444444444,.1111111111111111,.1111111111111111,.2222222222222222,.2222222222222222,0,.7777777777777778,.4444444444444444,.2222222222222222,.1111111111111111,0,0,0,.1111111111111111,.1111111111111111,.1111111111111111,0]},{i:7,who:"U",text:"Better clear some space, big guy.",s:25.195,e:27.075,w:[25.195,25.515,25.835,25.995,26.475,26.715,27.075],env:[.1111111111111111,.2222222222222222,.2222222222222222,.7777777777777778,.7777777777777778,.6666666666666666,.3333333333333333,.6666666666666666,.7777777777777778,.3333333333333333,0,.2222222222222222,.7777777777777778,1,1,.6666666666666666,.7777777777777778,.5555555555555556,.3333333333333333,.3333333333333333,.6666666666666666,.6666666666666666,.6666666666666666,.4444444444444444,.3333333333333333,.3333333333333333,.2222222222222222,0,.1111111111111111,1,.8888888888888888,.6666666666666666,.7777777777777778,.5555555555555556,.5555555555555556,.4444444444444444,.3333333333333333,.1111111111111111,.3333333333333333,.2222222222222222,.5555555555555556,.7777777777777778,.5555555555555556,.2222222222222222,.2222222222222222,.2222222222222222,.4444444444444444,.6666666666666666,.4444444444444444,.4444444444444444,.5555555555555556,.5555555555555556,.4444444444444444,.3333333333333333,.3333333333333333,.2222222222222222,.2222222222222222,.1111111111111111]},{i:8,who:"N",text:"Fifty-eight percent.",s:27.375,e:28.331,w:[27.375,27.842,28.331],env:[0,.1111111111111111,1,.8888888888888888,.1111111111111111,.1111111111111111,.1111111111111111,.4444444444444444,.6666666666666666,1,.7777777777777778,.5555555555555556,.2222222222222222,0,0,.1111111111111111,.4444444444444444,.3333333333333333,.3333333333333333,.3333333333333333,.3333333333333333,.5555555555555556,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0]},{i:9,who:"U",text:"Wait. That's ALL of me?",s:28.781,e:30.741,w:[28.781,29.581,30.061,30.301,30.461,30.741],env:[.3333333333333333,.5555555555555556,.5555555555555556,.5555555555555556,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,.2222222222222222,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,.1111111111111111,.5555555555555556,.6666666666666666,.4444444444444444,.5555555555555556,.1111111111111111,.3333333333333333,.4444444444444444,.3333333333333333,0,0,0,0,0,.5555555555555556,1,.7777777777777778,.4444444444444444,.3333333333333333,.7777777777777778,.7777777777777778,.5555555555555556,1,.6666666666666666,.3333333333333333,.3333333333333333,1,1,.7777777777777778,.5555555555555556,.7777777777777778,.6666666666666666,.5555555555555556,.3333333333333333,0,0,0]},{i:10,who:"R",text:"There's a couch in the back.",s:31.091,e:32.19,w:[31.091,31.239,31.338,31.635,31.746,31.857,32.19],env:[.6666666666666666,.6666666666666666,.2222222222222222,.1111111111111111,.6666666666666666,.2222222222222222,0,.2222222222222222,.1111111111111111,.1111111111111111,.4444444444444444,.8888888888888888,.4444444444444444,.2222222222222222,0,.1111111111111111,.1111111111111111,.2222222222222222,.2222222222222222,.2222222222222222,.3333333333333333,.2222222222222222,.1111111111111111,.2222222222222222,.4444444444444444,.2222222222222222,.1111111111111111,.1111111111111111,0,0,.1111111111111111,0,0,0]},{i:11,who:"N",text:"India. Seventy-seven percent.",s:32.79,e:34.865,w:[32.79,33.457,34.057,34.865],env:[.7777777777777778,.7777777777777778,.5555555555555556,.3333333333333333,.2222222222222222,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,.2222222222222222,.3333333333333333,.4444444444444444,1,1,.3333333333333333,.7777777777777778,.4444444444444444,.2222222222222222,.4444444444444444,.4444444444444444,.3333333333333333,.3333333333333333,.3333333333333333,.6666666666666666,.8888888888888888,.2222222222222222,.5555555555555556,.7777777777777778,.2222222222222222,.1111111111111111,.2222222222222222,.2222222222222222,.2222222222222222,.3333333333333333,.2222222222222222,.2222222222222222,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},{i:12,who:"I",text:"Only me today. The other one and a half billion are parking.",s:35.665,e:39.265,w:[35.665,36.029,36.356,36.902,37.047,37.411,37.52,37.629,37.702,37.992,38.502,38.647,39.265],env:[.5555555555555556,.7777777777777778,1,.5555555555555556,.3333333333333333,.4444444444444444,.4444444444444444,.4444444444444444,.6666666666666666,.7777777777777778,.5555555555555556,.6666666666666666,.6666666666666666,.6666666666666666,.3333333333333333,.4444444444444444,.3333333333333333,.1111111111111111,.5555555555555556,.8888888888888888,.4444444444444444,.7777777777777778,.5555555555555556,.5555555555555556,.4444444444444444,.4444444444444444,.4444444444444444,.2222222222222222,.1111111111111111,0,0,0,0,0,0,0,0,.2222222222222222,.2222222222222222,.4444444444444444,.3333333333333333,.4444444444444444,.6666666666666666,.6666666666666666,.2222222222222222,.3333333333333333,.6666666666666666,.6666666666666666,.5555555555555556,.7777777777777778,.6666666666666666,.4444444444444444,.4444444444444444,.6666666666666666,.7777777777777778,.6666666666666666,.6666666666666666,.7777777777777778,.5555555555555556,.6666666666666666,.8888888888888888,.7777777777777778,.7777777777777778,.8888888888888888,.6666666666666666,.6666666666666666,.3333333333333333,.1111111111111111,.2222222222222222,.2222222222222222,.1111111111111111,.1111111111111111,1,.7777777777777778,.5555555555555556,.6666666666666666,.6666666666666666,.7777777777777778,.7777777777777778,.5555555555555556,.4444444444444444,.3333333333333333,.4444444444444444,.4444444444444444,.3333333333333333,.4444444444444444,.5555555555555556,.5555555555555556,.4444444444444444,.2222222222222222,0,.4444444444444444,.5555555555555556,.3333333333333333,.5555555555555556,.5555555555555556,.1111111111111111,.1111111111111111,.5555555555555556,.2222222222222222,.1111111111111111,0,0,0,0,0,0,0,0]},{i:13,who:"U",text:"Somebody is sitting on my Florida!",s:39.615,e:41.895,w:[39.615,40.175,40.415,40.735,40.935,41.335,41.895],env:[.2222222222222222,.2222222222222222,.7777777777777778,1,.5555555555555556,.4444444444444444,.7777777777777778,.5555555555555556,.7777777777777778,.8888888888888888,.6666666666666666,.3333333333333333,.5555555555555556,.4444444444444444,.3333333333333333,.4444444444444444,.2222222222222222,.4444444444444444,.5555555555555556,.3333333333333333,.2222222222222222,.2222222222222222,.3333333333333333,.2222222222222222,.2222222222222222,.2222222222222222,.8888888888888888,1,.3333333333333333,.5555555555555556,.4444444444444444,.4444444444444444,.5555555555555556,.7777777777777778,.8888888888888888,.4444444444444444,.4444444444444444,.5555555555555556,.6666666666666666,.6666666666666666,.4444444444444444,.1111111111111111,.1111111111111111,0,.1111111111111111,.3333333333333333,.6666666666666666,.8888888888888888,1,.8888888888888888,.7777777777777778,.8888888888888888,1,.5555555555555556,.4444444444444444,.3333333333333333,.5555555555555556,.3333333333333333,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0]},{i:14,who:"N",text:"Argentina. Ninety-three percent.",s:42.495,e:44.912,w:[42.495,43.562,44.095,44.912],env:[.2222222222222222,1,1,1,.5555555555555556,.2222222222222222,.4444444444444444,.5555555555555556,.4444444444444444,.1111111111111111,.2222222222222222,.2222222222222222,.6666666666666666,.6666666666666666,.8888888888888888,.5555555555555556,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,.1111111111111111,.3333333333333333,.7777777777777778,.8888888888888888,.6666666666666666,.5555555555555556,.1111111111111111,.1111111111111111,.4444444444444444,.2222222222222222,0,0,.1111111111111111,.4444444444444444,1,.7777777777777778,.5555555555555556,.2222222222222222,0,.2222222222222222,.1111111111111111,.2222222222222222,.2222222222222222,.2222222222222222,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},{i:15,who:"A",text:"Perfect. I'll take the corner kick.",s:45.712,e:47.822,w:[45.712,46.592,46.832,46.952,47.072,47.392,47.822],env:[0,.1111111111111111,1,.8888888888888888,.7777777777777778,.3333333333333333,.1111111111111111,0,0,.1111111111111111,0,0,0,.2222222222222222,.2222222222222222,0,0,0,0,0,0,0,0,0,0,0,0,.5555555555555556,1,1,.7777777777777778,.1111111111111111,.3333333333333333,.4444444444444444,.7777777777777778,.3333333333333333,.1111111111111111,.1111111111111111,.4444444444444444,.1111111111111111,0,.1111111111111111,.2222222222222222,.4444444444444444,.4444444444444444,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},{i:16,who:"N",text:"One gap left. One hundred and fourteen tiles.",s:48.522,e:51.463,w:[48.522,48.722,48.988,49.655,49.788,50.055,50.288,50.588,51.463],env:[.3333333333333333,.8888888888888888,1,.8888888888888888,.7777777777777778,.8888888888888888,.4444444444444444,.2222222222222222,.8888888888888888,.5555555555555556,.2222222222222222,.1111111111111111,0,.3333333333333333,.6666666666666666,.8888888888888888,.6666666666666666,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,.1111111111111111,.3333333333333333,1,.8888888888888888,.6666666666666666,.5555555555555556,.3333333333333333,.5555555555555556,.7777777777777778,.5555555555555556,.3333333333333333,.6666666666666666,.2222222222222222,.3333333333333333,.5555555555555556,.3333333333333333,.1111111111111111,0,0,.6666666666666666,.5555555555555556,.4444444444444444,.2222222222222222,.2222222222222222,.1111111111111111,.6666666666666666,.5555555555555556,.5555555555555556,.6666666666666666,.3333333333333333,.2222222222222222,.1111111111111111,.3333333333333333,.6666666666666666,.5555555555555556,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,.1111111111111111,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0]},{i:17,who:"C",text:"I am one hundred and fourteen tiles. And I brought coffee!",s:51.813,e:55.915,w:[51.813,51.962,52.258,52.48,52.776,53.11,53.517,54.258,54.628,54.776,55.073,55.915],env:[.4444444444444444,.5555555555555556,.7777777777777778,.4444444444444444,.4444444444444444,.4444444444444444,.3333333333333333,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,.1111111111111111,.3333333333333333,1,1,.7777777777777778,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,.4444444444444444,.6666666666666666,.1111111111111111,.1111111111111111,.1111111111111111,.4444444444444444,.5555555555555556,.2222222222222222,.3333333333333333,.5555555555555556,.3333333333333333,.1111111111111111,0,0,0,0,0,.7777777777777778,1,.7777777777777778,.1111111111111111,0,0,0,.1111111111111111,.2222222222222222,.2222222222222222,.1111111111111111,.1111111111111111,0,0,.1111111111111111,.5555555555555556,.8888888888888888,.5555555555555556,.4444444444444444,.4444444444444444,.3333333333333333,.2222222222222222,.3333333333333333,.2222222222222222,.1111111111111111,0,0,0,0,0,0,0,0,0,0,.3333333333333333,.6666666666666666,.5555555555555556,.5555555555555556,.4444444444444444,.4444444444444444,.3333333333333333,.1111111111111111,0,0,.1111111111111111,.1111111111111111,.7777777777777778,1,.8888888888888888,.5555555555555556,0,0,.3333333333333333,1,1,.6666666666666666,0,0,0,.1111111111111111,.4444444444444444,1,1,.8888888888888888,0,0,0,.1111111111111111,.2222222222222222,.2222222222222222,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},{i:18,who:"N",text:"Four countries. Ninety-nine point seven percent.",s:57.615,e:60.632,w:[57.615,57.882,58.749,59.282,59.549,59.815,60.632],env:[.1111111111111111,.1111111111111111,.5555555555555556,.6666666666666666,.7777777777777778,1,.8888888888888888,.4444444444444444,0,.5555555555555556,.5555555555555556,.8888888888888888,.6666666666666666,.4444444444444444,.1111111111111111,.2222222222222222,.2222222222222222,.6666666666666666,.6666666666666666,.5555555555555556,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,0,0,0,0,0,0,.3333333333333333,.8888888888888888,.8888888888888888,.7777777777777778,.8888888888888888,.6666666666666666,.7777777777777778,.8888888888888888,.2222222222222222,.3333333333333333,.6666666666666666,.7777777777777778,.8888888888888888,.7777777777777778,.5555555555555556,.5555555555555556,.6666666666666666,.6666666666666666,.2222222222222222,.1111111111111111,.2222222222222222,.7777777777777778,.6666666666666666,.1111111111111111,0,.3333333333333333,.3333333333333333,.2222222222222222,.2222222222222222,.7777777777777778,.6666666666666666,.2222222222222222,.5555555555555556,.7777777777777778,.2222222222222222,.4444444444444444,.4444444444444444,.2222222222222222,.2222222222222222,.2222222222222222,.5555555555555556,.6666666666666666,.5555555555555556,.2222222222222222,.1111111111111111,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},{i:19,who:"R",text:"Only four? I barely felt it.",s:61.232,e:63.306,w:[61.232,61.676,62.269,62.491,62.788,63.01,63.306],env:[.1111111111111111,.1111111111111111,.5555555555555556,.5555555555555556,.5555555555555556,.4444444444444444,.5555555555555556,.5555555555555556,.6666666666666666,.4444444444444444,0,0,0,0,0,.6666666666666666,.7777777777777778,.6666666666666666,.7777777777777778,.7777777777777778,.4444444444444444,.3333333333333333,.1111111111111111,0,0,0,0,0,0,0,0,0,.2222222222222222,.3333333333333333,.2222222222222222,.3333333333333333,.1111111111111111,.4444444444444444,.8888888888888888,.6666666666666666,.7777777777777778,.5555555555555556,.4444444444444444,.8888888888888888,.3333333333333333,0,0,0,.8888888888888888,.6666666666666666,.5555555555555556,.3333333333333333,0,0,.4444444444444444,.2222222222222222,.1111111111111111,0,0,0,0,0,0,0]},{i:20,who:"P",text:"But what if we start with the SMALLEST countries?",s:64.006,e:67.206,w:[64.006,64.297,64.515,64.77,64.952,65.242,65.388,65.752,66.661,67.206],env:[.6666666666666666,.6666666666666666,.7777777777777778,.4444444444444444,0,.2222222222222222,.3333333333333333,.3333333333333333,.4444444444444444,.4444444444444444,.5555555555555556,.7777777777777778,.6666666666666666,.6666666666666666,.7777777777777778,1,.5555555555555556,0,0,0,0,1,1,.4444444444444444,.2222222222222222,.2222222222222222,.2222222222222222,.3333333333333333,.2222222222222222,0,.6666666666666666,.7777777777777778,.7777777777777778,.7777777777777778,.2222222222222222,0,.2222222222222222,.7777777777777778,.2222222222222222,0,0,0,.6666666666666666,.4444444444444444,.3333333333333333,.3333333333333333,.3333333333333333,.3333333333333333,.2222222222222222,.2222222222222222,.2222222222222222,.4444444444444444,.7777777777777778,.6666666666666666,.6666666666666666,.6666666666666666,.5555555555555556,.4444444444444444,.4444444444444444,.3333333333333333,.4444444444444444,.5555555555555556,.6666666666666666,.5555555555555556,.3333333333333333,0,.2222222222222222,.2222222222222222,.2222222222222222,.3333333333333333,.1111111111111111,.1111111111111111,.1111111111111111,.7777777777777778,.6666666666666666,.3333333333333333,.2222222222222222,.1111111111111111,.3333333333333333,.2222222222222222,.5555555555555556,.3333333333333333,.2222222222222222,.2222222222222222,.2222222222222222,.2222222222222222,.3333333333333333,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,.1111111111111111,0,0,0,0,0]},{i:21,who:"N",text:"Then that number goes completely crazy.",s:67.556,e:69.623,w:[67.556,67.656,67.856,68.123,68.389,68.989,69.623],env:[.8888888888888888,1,.6666666666666666,.6666666666666666,1,.7777777777777778,.4444444444444444,.1111111111111111,0,.3333333333333333,.8888888888888888,.7777777777777778,.4444444444444444,.2222222222222222,.4444444444444444,.7777777777777778,.5555555555555556,.1111111111111111,.3333333333333333,.6666666666666666,.7777777777777778,.8888888888888888,.4444444444444444,.3333333333333333,.1111111111111111,.2222222222222222,.7777777777777778,.6666666666666666,.1111111111111111,0,.1111111111111111,0,0,0,.6666666666666666,.6666666666666666,.5555555555555556,.1111111111111111,0,0,.4444444444444444,.4444444444444444,.1111111111111111,.1111111111111111,.3333333333333333,.4444444444444444,.7777777777777778,.4444444444444444,.5555555555555556,.6666666666666666,.5555555555555556,.2222222222222222,.3333333333333333,.3333333333333333,.2222222222222222,.1111111111111111,.1111111111111111,0,0,0,0,0,0]}]};var Ku=Uint8Array.fromBase64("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");var Qu=Uint8Array.fromBase64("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");var st=i=>xi.lines[i].s,Ie=i=>xi.lines[i].e,Rn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Le=(i,t,e)=>i+(t-i)*e,oe=(i,t,e)=>Rn((i-t)/e),Si=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Ts=i=>1-Math.pow(1-i,3),Bi=i=>1+(1.9+1)*Math.pow(i-1,3)+1.9*Math.pow(i-1,2),Me=i=>{let t=Math.sin(i*127.1+3.7)*43758.5453;return t-Math.floor(t)},ne="#1c1430",Vi=new Vo({antialias:!0,preserveDrawingBuffer:!0});Vi.shadowMap.enabled=!0;Vi.shadowMap.type=Ja;Vi.toneMapping=fn;var Hi=new Vs,wn=new qe(35,16/9,1,500),w3=new ur(16777215,9076672,1.75);Hi.add(w3);var Wi=new pr(16773592,2.3);Wi.position.set(-38,60,22);Wi.castShadow=!0;Wi.shadow.mapSize.set(2048,2048);Object.assign(Wi.shadow.camera,{left:-60,right:60,top:45,bottom:-45,near:1,far:180});Wi.shadow.bias=-8e-4;Wi.shadow.normalBias=.05;Hi.add(Wi);function Dr(i,t,e){let n=new ps;for(let r=0;r<6;r++){let a=Math.PI/6+r*Math.PI/3,o=Math.cos(a)*(i-e),l=Math.sin(a)*(i-e);r?n.lineTo(o,l):n.moveTo(o,l)}n.closePath();let s=new ar(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:1});return s.rotateX(-Math.PI/2),s.translate(0,e,0),s}var $o=Tn.ru.length,E3=Object.keys(Tn.G),yi=[],Xo=(i,t)=>{let e=i.map((s,r)=>r).sort((s,r)=>i[s][t]-i[r][t]),n=[];return e.forEach((s,r)=>n[s]=r/i.length),n},Ke=i=>new Yt(i),Fe={rw:Ke("#f4f1ea"),rb:Ke("#2f62d8"),rr:Ke("#e2333f"),nav:Ke("#24409c"),w:Ke("#fbf8f0"),red:Ke("#dd2f45"),sf:Ke("#ff8e24"),gr:Ke("#189a4a"),sky:Ke("#6fc0f2"),sun:Ke("#ffb81f"),y:Ke("#ffd21f"),cb:Ke("#2450c0")};function ju(i,t,e,n,s,r,a){let o=Math.hypot(t-r,e-a);return i=="USA"?n<.42&&s<.52?Math.round(t/1.075)%3==0&&Math.round(e/.93)%3==0?Fe.w:Fe.nav:Math.floor(s*11)%2?Fe.w:Fe.red:i=="IND"?s>.33&&s<.67&&(o<.5||o>1.55&&o<2.6)?Fe.nav:s<.34?Fe.sf:s<.67?Fe.w:Fe.gr:i=="ARG"?o<1.7?Fe.sun:s<.34||s>.67?Fe.sky:Fe.w:s<.5?Fe.y:s<.75?Fe.cb:Fe.red}var zi={};for(let i of E3){let t=Tn.G[i].t,e=t.map(f=>[f[0],f[1]]),n=t.map(f=>[f[2],f[3]]),s=f=>[f.reduce((d,u)=>d+u[0],0)/f.length,f.reduce((d,u)=>d+u[1],0)/f.length],r=s(e),a=s(n);zi[i]=a;let o=Xo(e,0),l=Xo(e,1),c=Xo(n,0),h=Xo(n,1);t.forEach((f,d)=>yi.push({c:i,i:d,sx:f[0]-r[0],sz:f[1]-r[1],x:f[2],z:f[3],u:c[d],v:h[d],a:ju(i,f[0],f[1],o[d],l[d],...r),b:ju(i,f[2],f[3],c[d],h[d],...a)}))}var l1=i=>{let t=Tn.ru.map(e=>e[1]).sort((e,n)=>e-n);return t[Math.floor(t.length*i)]},R3=l1(.36),C3=l1(.68),c1=Tn.ru.map((i,t)=>({x:i[0],z:i[1],c:i[2],f:i[1]<R3?Fe.rw:i[1]<C3?Fe.rb:Fe.rr,r:Me(t)})),h1=()=>new or({roughness:.42,metalness:.02}),Ir=new jn(Dr(Tn.R,1,.07),h1(),$o),Gi=new jn(Dr(Tn.R*.97,.85,.09),h1(),yi.length),Ic=new jn(Dr(Tn.R*1.34,.5,0),new Qn({color:ne}),$o),Pc=new jn(Dr(Tn.R*2,.05,0),new Qn({color:"#dff6ff",transparent:!0,opacity:.85}),$o),Zo=new jn(Dr(Tn.R*1.3,.4,0),new Qn({color:ne}),yi.length);for(let i of[Ir,Gi])i.castShadow=i.receiveShadow=!0;for(let i of[Ir,Gi,Ic,Pc,Zo])i.frustumCulled=!1,Hi.add(i);function U3(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=e.createImageData(512,512),s=[];for(let a=0;a<70;a++)s.push([Me(a)*512,Me(a+500)*512]);for(let a=0;a<512;a++)for(let o=0;o<512;o++){let l=1e9,c=1e9;for(let u of s){let p=Math.abs(u[0]-o),y=Math.abs(u[1]-a);p=Math.min(p,512-p),y=Math.min(y,512-y);let g=p*p+y*y;g<l?(c=l,l=g):g<c&&(c=g)}let h=Math.sqrt(c)-Math.sqrt(l),f=Math.pow(Rn(1-h/11),2)*255,d=(a*512+o)*4;n.data[d]=n.data[d+1]=n.data[d+2]=255,n.data[d+3]=f}e.putImageData(n,0,0);let r=new Js(t);return r.wrapS=r.wrapT=os,r.repeat.set(11,11),r.anisotropy=8,r.generateMipmaps=!0,r}var Nr=new Je(new ui(500,500),new lr({color:"#2a86d1"}));Nr.rotation.x=-Math.PI/2;Nr.position.y=-.3;Nr.receiveShadow=!0;Hi.add(Nr);var Dc=U3(),Nc=Dc.clone();Nc.repeat.set(7,7);var T4=[Dc,Nc].map((i,t)=>{let e=new Je(new ui(500,500),new Qn({map:i,transparent:!0,opacity:t?.1:.2,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=-.26+t*.02,Hi.add(e),e}),t1=[[0,"#2a86d1"],[st(5)-.2,"#6a4fd0"],[st(6)-.1,"#12a39a"],[st(11)-.15,"#e2694a"],[st(14)-.15,"#2f9e58"],[st(16)-.15,"#4a46b8"],[st(20)-.1,"#6a4fd0"],[st(21)-.1,"#c8456f"]],wc=new Yt,I3=new Yt;function P3(i){wc.set(t1[0][1]);for(let[t,e]of t1){let n=oe(i,t,.45);n>0&&wc.lerp(I3.set(e),Si(n))}return wc}var pe={USA:{in:Ie(6)+.1,land:Ie(7)-.15,H:[15,13,-3]},IND:{in:st(11)-.1,land:Ie(11)-.95,H:[-3,12,-1]},ARG:{in:st(14)-.1,land:Ie(14)-1.05,H:[-33,12,-2]},COL:{in:st(17)-.35,land:Ie(17)+.15,H:[-19,9.5,1]}};var en=st(21)+1,ce=new Ve,w4=new dn,Hn=new Yt,e1=Ke("#ffffff"),D3=Ke("#26315f"),n1=Ke("#ffe14d"),ki=st(2)+.35,u1=st(4)+2.35,N3=c1.findIndex(i=>Math.hypot(i.x-9,i.z-2)<.8),Ec=i=>pe[i.c].land+(i.c=="COL"?0:.55*(i.c=="USA"?1-i.u:i.u))+Me(i.i+9)*.12,d1=new Map;yi.forEach(i=>d1.set(i.x+"_"+i.z,i));for(let i of yi)i.e=yi.some(t=>t.c!=i.c&&Math.abs(t.x-i.x)<1.2&&Math.abs(t.z-i.z)<1.1);function L3(i){for(let t=0;t<$o;t++){let e=c1[t],n=ki+(e.x+43)/78*1.5+e.r*.08,s=oe(i,n,.55),r=Math.sin(Math.PI*s)*2.6*(1-s*.2),a=Le(1.03,.95,s>0?1:0),o=0,l=oe(i,.05+(e.x+43)/78*0,.01),c=oe(i,u1+Math.hypot(e.x,e.z)/60,.45);c=Si(c),Hn.copy(e.f),s>0&&s<1&&Hn.lerp(e1,.55*(1-s)),Hn.lerp(D3,c*.74),r-=c*.55;let h=oe(i,st(4)-.1,.5)-oe(i,st(4)+2.2,.4),f=d1.get(e.x+"_"+e.z);f&&f.e&&i>Ec(f)+.62&&Hn.set(ne);let d=0;if(f){let p=i-Ec(f)-.62;p>0&&p<.4&&(d=Math.sin(p/.4*Math.PI)*.35)}if(e.c=="COL"&&i>st(16)-.1&&i<pe.COL.land+.5){let p=.5+.5*Math.sin(i*7-Math.hypot(e.x-zi.COL[0],e.z-zi.COL[1])*.9);Hn.lerp(n1,.25+.55*p),r+=p*.25}if(ce.position.set(e.x,r-d,e.z),ce.rotation.set(s>0&&s<1?s*Math.PI*2:0,0,0),ce.scale.set(a,1,a),t==N3&&h>0){let p=Si(Rn(h));ce.position.set(Le(e.x,9,p),r+p*9,Le(e.z,2,p)),ce.rotation.set(.75*p,Math.sin(i*2)*.3*p,0),ce.scale.setScalar(1+p*6.5),Hn.lerp(n1,p*.8)}ce.updateMatrix(),Ir.setMatrixAt(t,ce.matrix),Ir.setColorAt(t,Hn),ce.rotation.set(0,0,0),ce.scale.setScalar(1),ce.position.set(e.x,-.32,e.z),ce.updateMatrix(),Ic.setMatrixAt(t,ce.matrix),ce.position.y=-.27+0;let u=1+.12*Math.sin(i*2.2+e.x*.5+e.z*.7);ce.scale.set(u,1,u),ce.updateMatrix(),Pc.setMatrixAt(t,ce.matrix)}for(let t=0;t<yi.length;t++){let e=yi[t],n=pe[e.c],s=oe(i,n.in,.7);if(s<=0){ce.scale.setScalar(1e-4),ce.position.set(0,-50,0),ce.updateMatrix(),Gi.setMatrixAt(t,ce.matrix),Zo.setMatrixAt(t,ce.matrix),Gi.setColorAt(t,e.a);continue}let r=n.H,a=Bi(s),o=e.c=="USA"?1:e.c=="IND"?.3:-1,l=.5,c=r[0]+(1-a)*o*70+e.sx,h=Math.sin(i*3)*.35,f=r[1]+(1-a)*16+h-e.sz*Math.sin(l)*1+Math.sin(i*5+e.sx*.35)*.18,d=r[2]+e.sz*Math.cos(l),u=Ec(e),p=oe(i,u,.62),y=Si(p),g=Le(c,e.x,y),m=Le(f,.42,p*p),A=Le(d,e.z,y),E=Le(l,0,y)+(p>0?p*Math.PI*2*(Me(t)>.5?1:-1):0);m+=Math.sin(Math.PI*p)*3.5*Me(t+77);let M=i-u-.62,R=1;M>0&&M<.4&&(m-=Math.sin(M/.4*Math.PI)*.35,R=1-.35*Math.sin(Rn(M/.18)*Math.PI)),Hn.copy(e.a).lerp(e.b,y),M>0&&M<.25&&Hn.lerp(e1,.7*(1-M/.25));let T=i-en-Me(t+31)*.5,_=0;T>0&&(m+=26*T*(.6+Me(t))-9*T*T*.4,g+=(Me(t+3)-.5)*26*T,A+=(Me(t+5)-.5)*22*T,E+=T*7*Me(t+8),_=T*5*(Me(t+2)-.5)),e.c=="USA"&&e.b!==Fe.nav&&i>st(13)&&i<Ie(13)+.3&&e.z>11.5&&e.x>20&&(m+=Math.abs(Math.sin((i-st(13))*11+e.x))*.9),ce.position.set(g,m,A),ce.rotation.set(E,0,_);let b=e.e?Le(1,.84,y):1;ce.scale.set(b,R,b),ce.updateMatrix(),Gi.setMatrixAt(t,ce.matrix),Gi.setColorAt(t,Hn),p<=0?(ce.position.set(g,m-.22*Math.cos(l),A-.22*Math.sin(l)),ce.rotation.set(l,0,0),ce.scale.setScalar(1)):ce.scale.setScalar(1e-4),ce.updateMatrix(),Zo.setMatrixAt(t,ce.matrix)}for(let t of[Ir,Gi,Ic,Pc,Zo])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}var Rr=[[0,[-6,150,60],[-6,0,-2],35,0],[.05,[-10,26,50],[-6,1,0],37,1.35],[1.6,[4,24,46],[1,1,0],35,2.2],[st(1)-.12,[7,11,24],[5,3,-1],35,.42],[st(2)-.12,[-46,16,36],[-26,0,0],40,.45],[st(2)+.4,[34,22,46],[6,0,-1],40,1.9],[Ie(2)-.9,[0,58,40],[-3,0,-1],35,.8],[st(3)-.12,[6,9,19],[5,3.6,-1],35,.3],[st(4)-.1,[9,17,30],[9,8,2],35,.45],[st(4)+2.25,[0,62,42],[-3,0,-1],35,.7],[st(5)-.15,[4,50,46],[-2,2,1],35,.5],[Ie(5)+.05,[-4,56,44],[-2,2,1],33,1.4],[st(6)-.15,[-2,46,52],[2,4,-1],36,.5],[pe.USA.in,[14,24,42],[15,9,-3],36,.6],[st(7)+.1,[15,21,33],[15,11,-2],34,.8],[pe.USA.land+.1,[2,58,46],[0,0,-1],36,.7],[st(9)-.12,[14,15,25],[12,3,-1],36,.35],[st(9)+.3,[9,14,27],[12,3,-1],36,.5],[st(10)-.1,[-22,14,25],[-21,3.5,-3],35,.35],[st(11)-.18,[-5,30,46],[-4,6,-1],36,.5],[Ie(11)-.2,[0,58,46],[-4,0,-1],35,.8],[st(12)-.12,[-9,14,24],[-7,3.5,0],36,.4],[st(12)+.6,[-6,13,22],[-7,3.5,0],36,2.4],[st(13)-.1,[17,13,28],[16,2.5,3],37,.35],[st(14)-.18,[-26,29,46],[-24,5,-2],37,.45],[Ie(14)-.25,[-4,58,46],[-6,0,-1],35,.8],[st(15)-.1,[-33,14,22],[-31,3.5,-5],36,.4],[st(16)-.2,[-20,34,24],[-20,0,0],34,.6],[st(16)+1.2,[-20,24,17],[-20,0,0],34,1.4],[st(17)-.3,[-18,18,32],[-19,8.5,1],35,.45],[st(17)+1.2,[-20,17,28],[-19,8.5,1],34,2.2],[Ie(17)+0,[-14,34,34],[-17,0,0],38,.35],[Ie(17)+.62,[-3,60,46],[-3,0,-2],36,.5],[st(18)+.2,[8,54,50],[-3,0,-2],36,2.4],[st(19)-.1,[-38,16,16],[-38,6,-13],36,.4],[st(20)-.15,[0,44,50],[0,3,0],36,.5],[st(21)-.1,[0,20,56],[-2,8,0],40,.5],[en,[0,14,66],[-2,22,0],48,1.6]],Cr=new L,O3=new L;function Pr(i){let t=Rr[0][1].slice(),e=Rr[0][2].slice(),n=Rr[0][3];for(let s=1;s<Rr.length;s++){let r=Rr[s];if(i<r[0])break;let a=(r[4]>1.1,Si(oe(i,r[0],r[4])));for(let o=0;o<3;o++)t[o]=Le(t[o],r[1][o],a),e[o]=Le(e[o],r[2][o],a);n=Le(n,r[3],a)}return t[0]+=Math.sin(i*.7)*.35,t[1]+=Math.sin(i*.9+1)*.25,{p:t,l:e,f:n}}var F3=[[pe.USA.land+.95,.9],[pe.IND.land+.95,.6],[pe.ARG.land+.95,.6],[pe.COL.land+.62,1.7],[st(8),.3],[en,1.1],[ki+.1,.5]];function f1(i){let t=Pr(i),e=0;for(let[n,s]of F3){let r=i-n;r>0&&r<.5&&(e+=s*Math.pow(1-r/.5,2))}wn.position.set(t.p[0]+Math.sin(i*71)*e*.5,t.p[1]+Math.sin(i*83+1)*e*.5,t.p[2]),wn.lookAt(t.l[0]+Math.sin(i*64)*e*.3,t.l[1],t.l[2]),wn.rotateZ(Math.sin(i*57)*e*.008),wn.fov=t.f,wn.updateProjectionMatrix(),wn.updateMatrixWorld()}var bs=1280,qo=720,ii=bs/1920,S,Ur;var Rc=(i,t,e)=>{Cr.set(i,t,e);let n=O3.copy(Cr).sub(wn.position).dot(wn.getWorldDirection(new L));return Cr.project(wn),[(Cr.x+1)*960,(1-Cr.y)*540,540/Math.tan(wn.fov*Math.PI/360)/Math.max(n,1)]},Ae=(i,t,e,n,s=0)=>{S.beginPath(),S.ellipse(i,t,Math.max(e,.01),Math.max(n,.01),s,0,7)},Ut=(i,t=0,e=ne)=>{i&&(S.fillStyle=i,S.fill()),t&&(S.lineWidth=t,S.strokeStyle=e,S.stroke())},Qe=(i,t,e,n,s)=>{S.save(),S.translate(i,t),S.rotate(e),S.scale(n,n),s(),S.restore()},We=(i,t,e,n,s)=>{S.beginPath(),S.roundRect(i,t,e,n,s)},En=(...i)=>{S.beginPath(),i.forEach((t,e)=>e?S.lineTo(...t):S.moveTo(...t)),S.closePath()};function vi(i,t,e,n,s,r=ne,a=10,o="Lilita",l="center"){S.font=`${n}px ${o}`,S.textAlign=l,S.textBaseline="middle",S.lineJoin="round",S.lineWidth=a,S.strokeStyle=r,S.strokeText(i,t,e),S.fillStyle=s,S.fillText(i,t,e)}function Cc(i,t,e,n,s,r=0,a="#fff27a",o="#ff9d1c"){s<=0||Qe(t,e,r,s,()=>{for(let c=12;c>0;c-=2)vi(i,0,c+4,n,"#a33d12",ne,22);let l=S.createLinearGradient(0,-n/2,0,n/2);l.addColorStop(.2,a),l.addColorStop(.55,"#ffc933"),l.addColorStop(.85,o),vi(i,0,0,n,l,ne,14),S.save(),S.globalAlpha=.55,S.beginPath(),S.rect(-900,-n*.42,1800,n*.26),S.clip(),vi(i,0,0,n,"#fff",ne,0),S.restore()})}var Lc=(i,t)=>{for(let e of xi.lines)if(e.who==i&&t>=e.s&&t<e.e)return e.env[Math.min(e.env.length-1,Math.floor((t-e.s)*30))]||0;return 0},Oc=(i,t)=>xi.lines.some(e=>e.who==i&&t>=e.s-.05&&t<e.e+.05),B3=(i,t)=>{let e=(i+t*1.37)%3.1;return e<.14?Math.sin(e/.14*Math.PI):0};function Fc(i,t){let e=Lc(t.w,i),n=Oc(t.w,i),s=Math.max(B3(i,t.k||0),t.lid||0),r=1+e*.05;S.save(),S.scale(1/Math.sqrt(r),r);for(let l of[-1,1]){let c=l*27;S.save(),S.translate(c,0),Ae(0,2.5,26,30),Ut(ne),Ae(0,0,24,28),Ut("#fff",3.4),S.save(),Ae(0,0,23,27),S.clip();let h=S.createLinearGradient(0,-28,0,28);h.addColorStop(0,"rgba(120,110,170,.38)"),h.addColorStop(.4,"rgba(120,110,170,0)"),S.fillStyle=h,S.fillRect(-30,-30,60,60);let f=(t.look?.[0]||0)*9,d=(t.look?.[1]||0)*10;Ae(f,d+2,13.5,15),Ut(t.iris||"#3b8bd9",2.6),Ae(f,d+2,7.5,9),Ut(ne),Ae(f+4.5,d-4,4.4,5),Ut("#fff"),Ae(f-4,d+8,2.2,2.4),Ut("rgba(255,255,255,.8)"),s>0&&(S.fillStyle=t.skin||"#e8d9cf",S.beginPath(),S.rect(-30,-30,60,60*s),S.fill(),S.beginPath(),S.moveTo(-26,-30+60*s),S.lineTo(26,-30+60*s),S.lineWidth=3.6,S.strokeStyle=ne,S.stroke()),S.restore(),Ae(0,0,24,28),Ut(null,3.4);let u=t.brow||0;S.beginPath(),S.moveTo(-20,-39+-l*u*9*-1*-1+(u<0?-3:0)-(n?e*5:0)),S.quadraticCurveTo(0,-47-(n?e*6:0),20,-39+l*u*-9+(u<0?-3:0)-(n?e*5:0)),S.lineWidth=9,S.lineCap="round",S.strokeStyle=ne,S.stroke(),S.restore()}if(t.cheek!==0)for(let l of[-1,1])Ae(l*50,33,11,7),Ut("rgba(255,96,110,.55)");let a=n?Rn(e*1.25+.08):0,o=t.mood??.6;if(S.save(),S.translate(0,44),a>.1){let l=17+a*7,c=5+a*21;S.beginPath(),S.moveTo(-l,-2),S.quadraticCurveTo(0,-6-a*3,l,-2),S.quadraticCurveTo(l*.85,c*1.25,0,c*1.25),S.quadraticCurveTo(-l*.85,c*1.25,-l,-2),S.closePath(),Ut("#7a1430",4),S.save(),S.clip(),We(-l*.8,-7,l*1.6,5+a*6,3),Ut("#fff"),Ae(0,c*1.2,l*.6,c*.5),Ut("#ff6f80"),S.restore(),Ut(null,4)}else S.beginPath(),S.moveTo(-17,-o*5),S.quadraticCurveTo(0,o*15,17,-o*5),S.lineWidth=8.5,S.strokeStyle="rgba(255,255,255,.9)",S.stroke(),S.lineWidth=5,S.strokeStyle=ne,S.stroke();if(S.restore(),t.sweat){let l=i*1.3%1*22;S.save(),S.translate(60,-22+l),S.beginPath(),S.moveTo(0,-14),S.quadraticCurveTo(11,3,0,9),S.quadraticCurveTo(-11,3,0,-14),Ut("#8fdcff",3),S.restore()}S.restore()}function G3(i,t){S.save(),S.shadowColor="rgba(20,10,50,.45)",S.shadowBlur=26*ii,S.shadowOffsetY=10*ii,We(-74,-62,148,138,62),Ut(ne),S.restore();let e=S.createRadialGradient(-25,-35,8,0,5,100);e.addColorStop(0,"#fff"),e.addColorStop(.35,i),e.addColorStop(1,t),We(-70,-58,140,130,58),Ut(e,5),S.save(),S.globalAlpha=.5,S.beginPath(),S.ellipse(-30,-45,22,6,-.35,0,7),S.fillStyle="#fff",S.fill(),S.restore()}function Jo(i,t,e,n){S.beginPath(),S.moveTo(...i),S.quadraticCurveTo((i[0]+t[0])/2+e[0],(i[1]+t[1])/2+e[1],...t),S.lineWidth=17,S.lineCap="round",S.strokeStyle=ne,S.stroke(),S.lineWidth=9,S.strokeStyle=n,S.stroke(),Ae(t[0],t[1],14,13),Ut("#fff",4),S.beginPath(),S.moveTo(t[0]-4,t[1]+4),S.lineTo(t[0]-3,t[1]+10),S.moveTo(t[0]+4,t[1]+4),S.lineTo(t[0]+4,t[1]+10),S.lineWidth=2.5,S.strokeStyle=ne,S.stroke()}var z3={R(){let i=(t,e,n,s,r,a=14)=>{for(let o of[0,1])for(let l=0;l<a;l++){let c=l/a*Math.PI*2,h=Math.min(n,s)*.42+4+3*Me(l);Ae(t+Math.cos(c)*(n-6),e+Math.sin(c)*(s-6),h+(o?0:4.5),h+(o?0:4.5)),Ut(o?r:ne)}Ae(t,e,n-5,s-5),Ut(r);for(let o=0;o<a;o++){let l=o/a*6.28+.3,c=t+Math.cos(l)*n*.62,h=e+Math.sin(l)*s*.62;S.beginPath(),S.moveTo(c,h),S.quadraticCurveTo(c+3,h+5,c+1,h+11),S.lineWidth=2.6,S.strokeStyle="rgba(60,30,12,.45)",S.stroke()}};i(-73,2,19,46,"#8b5a34"),i(73,2,19,46,"#8b5a34"),S.beginPath(),S.moveTo(-62,-60),S.quadraticCurveTo(-58,-122,0,-122),S.quadraticCurveTo(58,-122,62,-60),S.closePath(),Ut("#5d3a20",5),i(0,-68,80,25,"#b27a4a",20),En([0,-86],[5,-73],[18,-73],[8,-64],[12,-51],[0,-59],[-12,-51],[-8,-64],[-18,-73],[-5,-73]),Ut("#ffcf3f",3.5)},U(){S.beginPath(),S.moveTo(-66,-46),S.quadraticCurveTo(-66,-116,0,-116),S.quadraticCurveTo(66,-116,66,-46),S.closePath(),Ut("#2b57c9",5),S.beginPath(),S.moveTo(-24,-46),S.quadraticCurveTo(-28,-100,0,-116),S.quadraticCurveTo(28,-100,24,-46),S.closePath(),Ut("#f7f3ea",4),S.beginPath(),S.moveTo(-72,-44),S.quadraticCurveTo(0,-74,72,-44),S.quadraticCurveTo(104,-30,96,-22),S.quadraticCurveTo(20,-52,-72,-44),S.closePath(),Ut("#e0323f",5),Ae(0,-118,8,5),Ut("#e0323f",4),En([0,-94],[4,-83],[15,-83],[6,-76],[10,-65],[0,-72],[-10,-65],[-6,-76],[-15,-83],[-4,-83]),Ut("#e0323f",2)},I(i){S.beginPath(),S.moveTo(-68,-38),S.quadraticCurveTo(-74,-92,-20,-98),S.quadraticCurveTo(50,-104,68,-38),S.quadraticCurveTo(0,-64,-68,-38),Ut("#241a2e",5),S.beginPath(),S.moveTo(-52,-60),S.quadraticCurveTo(-20,-90,30,-84),S.lineWidth=5,S.strokeStyle="#5a4a78",S.stroke()},A(){S.beginPath(),S.moveTo(-70,-36),S.quadraticCurveTo(-62,-104,0,-102),S.quadraticCurveTo(66,-104,70,-36),S.quadraticCurveTo(56,-60,36,-52),S.quadraticCurveTo(10,-72,-10,-54),S.quadraticCurveTo(-40,-70,-70,-36),Ut("#4a2c1c",5),S.beginPath(),S.moveTo(-68,-46),S.quadraticCurveTo(0,-84,68,-46),S.lineWidth=17,S.strokeStyle=ne,S.stroke(),S.lineWidth=10,S.strokeStyle="#8fd0f7",S.stroke(),S.lineWidth=3.4,S.strokeStyle="#fff",S.stroke()},C(){Ae(0,-54,94,20),Ut("#f1dfae",5),S.beginPath(),S.moveTo(-48,-56),S.quadraticCurveTo(-46,-112,-14,-108),S.quadraticCurveTo(0,-100,14,-108),S.quadraticCurveTo(46,-112,48,-56),S.quadraticCurveTo(0,-42,-48,-56),Ut("#fbedc4",5),S.beginPath(),S.moveTo(-48,-62),S.quadraticCurveTo(0,-46,48,-62),S.lineWidth=12,S.strokeStyle=ne,S.stroke(),S.lineWidth=7,S.strokeStyle="#3a2a22",S.stroke(),S.beginPath(),S.ellipse(0,-54,80,14,0,.35,2.8),S.lineWidth=3,S.strokeStyle="#4b3626",S.stroke()}},Yo={R:["#eef0fb","#a9b4e6"],U:["#ffe2d0","#f2a68c"],I:["#f0bd8b","#c98450"],A:["#ffdcc0","#e8a279"],C:["#ffd9a0","#dd9a54"]},k3={R:"#5aa0e8",U:"#2f9a6a",I:"#7a4420",A:"#8a5a2a",C:"#4a7a2a"};function i1(i,t,e,n){Qe(i,t,n,e/30,()=>{Ae(0,0,30,30);let s=S.createRadialGradient(-9,-11,2,0,0,32);s.addColorStop(0,"#fff"),s.addColorStop(1,"#c9cbe0"),Ut(s,4);let r=(a,o,l)=>{S.beginPath();for(let c=0;c<5;c++){let h=c*1.2566-1.57+l;S.lineTo(a+Math.cos(h)*8,o+Math.sin(h)*8)}S.closePath(),Ut(ne)};r(0,0,0),S.save(),Ae(0,0,29,29),S.clip();for(let a=0;a<5;a++){let o=a*1.2566+1.57-3.14159;r(Math.cos(o)*27,Math.sin(o)*27,3.14),S.beginPath(),S.moveTo(Math.cos(o)*8,Math.sin(o)*8),S.lineTo(Math.cos(o)*20,Math.sin(o)*20),S.lineWidth=2.5,S.strokeStyle=ne,S.stroke()}S.restore()})}function V3(i,t,e,n){Qe(i,t,e,1,()=>{for(let s=0;s<3;s++){let r=(n*.7+s*.33)%1;S.beginPath(),S.moveTo(-12+s*12,-34-r*34),S.quadraticCurveTo(-4+s*12+Math.sin(n*4+s)*8,-46-r*34,-12+s*12,-58-r*34),S.lineWidth=6,S.strokeStyle=`rgba(255,255,255,${.8*Math.sin(r*3.14)})`,S.stroke()}S.beginPath(),S.arc(30,-4,14,-1.4,1.4),S.lineWidth=13,S.strokeStyle=ne,S.stroke(),S.lineWidth=6,S.strokeStyle="#e8434f",S.stroke(),S.beginPath(),S.moveTo(-28,-24),S.lineTo(28,-24),S.lineTo(22,26),S.quadraticCurveTo(0,34,-22,26),S.closePath(),Ut("#e8434f",5),Ae(0,-24,28,8),Ut("#5a3018",4),S.fillStyle="rgba(255,255,255,.4)",S.fillRect(-19,-10,6,28)})}function s1(i,t,e,n,s,r={}){let a=Lc(i,t),o=Oc(i,t),l=Math.sin(t*3+(r.k||0))*4-(o?a*10:0);Qe(e,n+l*s,(r.rot||0)+Math.sin(t*2.1+(r.k||0))*.03+(o?Math.sin(t*9)*.03:0),s,()=>{let c=Math.sin(t*8)*(o?14:4),h=r.hl||[-112,20-c],f=r.hr||[112,10+c];Jo([-66,28],h,[-18,26],Yo[i][1]),Jo([66,28],f,[18,26],Yo[i][1]),G3(...Yo[i]),Fc(t,{w:i,iris:k3[i],skin:Yo[i][1],...r}),z3[i](t),r.prop&&r.prop(h,f)})}function r1(i,t,e,n,s={}){let r=Lc("N",i),a=Oc("N",i);Qe(t,e-r*9*n+Math.sin(i*3)*3*n,Math.sin(i*2)*.03+(a?Math.sin(i*8)*.035:0)+(s.rot||0),n,()=>{for(let c of[-1,1])S.beginPath(),S.moveTo(c*26,70),S.lineTo(c*28,104),S.lineWidth=14,S.strokeStyle=ne,S.stroke(),S.lineWidth=7,S.strokeStyle="#d18a1e",S.stroke(),Ae(c*34,107,20,10),Ut("#7b3f1d",4.5);let o=s.point;Jo([72,20],o||[112,26+Math.sin(i*7)*(a?16:4)],[10,24],"#e8a62c"),Jo([-72,20],[-108,34-Math.sin(i*7)*(a?14:4)],[-10,24],"#e8a62c"),S.beginPath(),S.arc(0,-98,17,0,7),S.lineWidth=16,S.strokeStyle=ne,S.stroke(),S.lineWidth=8,S.strokeStyle="#ffce4d",S.stroke(),We(-15,-92,30,18,5),Ut("#e8a62c",4.5),S.save(),S.shadowColor="rgba(20,10,50,.45)",S.shadowBlur=24*ii,S.shadowOffsetY=10*ii,Ae(0,0,84,84),Ut(ne),S.restore();let l=S.createLinearGradient(-60,-70,60,80);l.addColorStop(0,"#fff0b0"),l.addColorStop(.3,"#ffc93f"),l.addColorStop(1,"#b8690f"),Ae(0,0,80,80),Ut(l,5),l=S.createRadialGradient(-20,-26,6,0,0,70),l.addColorStop(0,"#fffdf2"),l.addColorStop(1,"#e9d9ad"),Ae(0,0,65,65),Ut(l,4.5);for(let c=0;c<24;c++){let h=c*Math.PI/12;S.beginPath(),S.moveTo(Math.cos(h)*62,Math.sin(h)*62),S.lineTo(Math.cos(h)*(c%6?57:51),Math.sin(h)*(c%6?57:51)),S.lineWidth=c%6?2.5:5,S.strokeStyle="#8a6a3a",S.stroke()}S.save(),S.translate(0,8),S.scale(.55,.55),S.rotate(Math.sin(i*1.7)*.5+(a?Math.sin(i*6)*.5:0)+(s.spin||0)),En([0,-60],[10,0],[-10,0]),Ut("#ee3f4e",3.5),En([0,60],[10,0],[-10,0]),Ut("#4a7be0",3.5),S.restore(),S.save(),S.scale(.82,.82),S.translate(0,-3),Fc(i,{w:"N",iris:"#c2571a",skin:"#e6c98a",look:s.look,brow:s.brow,mood:s.mood,lid:s.lid,cheek:0}),S.restore(),S.beginPath(),S.arc(0,0,58,3.5,4.3),S.lineWidth=6,S.strokeStyle="rgba(255,255,255,.85)",S.stroke()})}function H3(i,t,e,n,s={}){Qe(t,e,s.rot||0,n,()=>{S.save(),S.shadowColor="rgba(20,10,50,.4)",S.shadowBlur=24*ii,S.shadowOffsetY=12*ii,En([-120,-70],[150,-10],[-80,90]),Ut(ne),S.restore(),En([-120,-70],[150,-10],[-46,28]),Ut("#fff",6),En([-120,-70],[150,-10],[-80,90],[-46,28]),Ut("#f3f0ff",6),En([-46,28],[150,-10],[-80,90]),Ut("#c5bdf0",6),En([-120,-70],[150,-10],[-46,28]),Ut("#fbfaff",6);for(let r=0;r<4;r++)S.beginPath(),S.moveTo(-96+r*8,-52+r*18),S.lineTo(70-r*34,-14+r*8),S.lineWidth=2.5,S.strokeStyle="#bcd3f5",S.stroke();En([150,-10],[96,-22],[88,2]),Ut("#ff5c7a",5),S.save(),S.translate(2,-14),S.scale(.8,.8),Fc(i,{w:"P",iris:"#7a4bd6",skin:"#d8d0f5",...s}),S.restore()})}function W3(i,t,e=9){for(let n=1;n<e;n++){let s=t(i-n*.05);S.save(),S.globalAlpha=.75*(1-n/e),Ae(s[0],s[1],10*(1-n/e)+3,10*(1-n/e)+3),Ut("#fff",3),S.restore()}}function Uc(i,t,e,n,s=0,r="#fff7e2",a=46,o=ne){n<=0||Qe(t,e,s,n,()=>{S.font=`${a}px Lilita`;let l=S.measureText(i).width+56;We(-l/2,-a*.78+8,l,a*1.56,20),Ut(ne),We(-l/2,-a*.78,l,a*1.56,20),Ut(r,6),S.textAlign="center",S.textBaseline="middle",S.fillStyle=o,S.fillText(i,0,3)})}var X3=[[0,0,0],[pe.USA.land+.3,1,57.5],[pe.IND.land+.3,2,76.7],[pe.ARG.land+.3,3,93],[pe.COL.land+.5,4,99.7]];function q3(i){let t=Bi(oe(i,st(6)-.1,.5))*(1-oe(i,st(20)-.2,.3));if(t<=0)return;let e=0,n=0,s=0;for(let[o,l,c]of X3){let h=oe(i,o,.7);h>0&&(n=Le(n,c,Ts(h)),e=l,s=l?1-oe(i,o,.4):0)}S.save(),S.translate(960,-150+225*t);let r=860;We(-r/2,-44,r,100,34),Ut(ne),We(-r/2,-52,r,100,34);let a=S.createLinearGradient(0,-52,0,48);a.addColorStop(0,"#fffaf0"),a.addColorStop(1,"#f0dfb8"),Ut(a,7),Qe(-365,-2,0,1+s*.5,()=>vi(e+"",0,2,78,"#ff5a4a",ne,11)),S.fillStyle=ne,S.font="34px Lilita",S.textAlign="left",S.textBaseline="middle",S.fillText(e==1?"COUNTRY":"COUNTRIES",-325,0);for(let o=0;o<10;o++){let l=-108+o*37,c=Rn(n/10-o),h=f=>{S.beginPath();for(let d=0;d<6;d++){let u=d*Math.PI/3+Math.PI/6;S.lineTo(l+Math.cos(u)*f,-2+Math.sin(u)*f)}S.closePath()};h(20),Ut("#352a5c",4),c>0&&(S.save(),h(17),S.clip(),S.fillStyle=n>90?"#ff4d5e":n>70?"#ffb224":"#35cc6d",S.fillRect(l-20,18-40*c,40,60),S.fillStyle="rgba(255,255,255,.35)",S.fillRect(l-20,-14,40,7),S.restore())}Qe(350,-2,0,1+s*.25,()=>vi((n>99?n.toFixed(1):Math.round(n))+"%",0,2,n>99?50:58,n>90?"#ff4d5e":ne,n>90?ne:"#fff",n>90?9:0)),S.restore()}var Y3={N:"#ffd34d",R:"#9fc4ff",U:"#ff8d8d",I:"#ffb066",A:"#9adcff",C:"#ffe05a",P:"#d3b8ff"};function Z3(i){for(let t of xi.lines){if(i<t.s-.05||i>t.e+.22)continue;let e=t.text.split(" "),n=[];{let m=[],A=[];e.forEach(E=>{A.push(E),/[.?!]$/.test(E)&&(m.push(A),A=[])}),A.length&&m.push(A);for(let E of m){let M=E.join(" ").length,R=Math.ceil(M/34),T=n[n.length-1];if(R==1&&T&&T.one&&T.join(" ").length+M<27){T.push(...E);continue}let _=[],b=1;E.forEach((O,U)=>{_.push(O);let N=E.slice(0,U+1).join(" ").length;b<R&&N>=M*b/R-4&&(n.push(_),_=[],b++)}),_.length&&(_.one=R==1,n.push(_))}}let s=m=>m.replace(/\W/g,"").length+1.6+(/[.?!,]$/.test(m)?2.4:0),r=e.reduce((m,A)=>m+s(A),0),a=t.s,o=t.e-t.s,l=0,c=n.map(m=>m.map(A=>(l++,[A,t.w[l-1],t.w[l]]))),h=c.findIndex(m=>i<m[m.length-1][2]);h<0&&(h=c.length-1);let f=c[h];S.font="66px Baloo",S.textBaseline="middle",S.textAlign="left";let d=24,u=f.map(m=>S.measureText(m[0]).width),y=960-(u.reduce((m,A)=>m+A,0)+d*(f.length-1))/2,g=1e3;f.forEach((m,A)=>{let E=i>=m[1]-.03,M=E&&i<m[2],R=oe(i,m[1]-.03,.16),T=M?1+.09*Math.sin(Rn(R)*Math.PI)+.03:1;Qe(y+u[A]/2,g-(M?5:0),0,T,()=>{S.globalAlpha=E?1:.55,S.font="66px Baloo",S.textAlign="center",S.lineJoin="round",S.lineWidth=17,S.strokeStyle=ne,S.strokeText(m[0],0,5),S.strokeText(m[0],0,0),S.fillStyle=M?Y3[t.who]:"#fff",S.fillText(m[0],0,0),S.globalAlpha=1}),y+=u[A]+d});break}}function a1(i,t,e=130){let n=i-t;if(!(n<0||n>2.6))for(let s=0;s<e;s++){let r=s%2?1:-1,a=960+r*(980-n*0)-r*(300+Me(s)*1100)*Ts(Rn(n/1.1)),o=900-(500+Me(s+5)*620)*Math.sin(Rn(n/1.3)*1.57)+Math.max(0,n-.8)*420*(.6+Me(s+9)*.6);Qe(a+Math.sin(i*4+s)*16,o,i*6*(Me(s+2)-.5)+s,1,()=>{S.scale(Math.cos(i*9+s),1),We(-11,-7,22,14,3),Ut(["#ff4d5e","#ffd21f","#35cc6d","#3d8bff","#ff8e24","#c06bff"][s%6],2.5)})}}var J3=i=>{let t=oe(i,0,1.15);if(!(t>=1))for(let e=0;e<14;e++){let n=e%2?1:-1,s=960+n*(100+Me(e)*600+Ts(t)*1700),r=Me(e+20)*1080;S.save(),S.globalAlpha=1-t*.3,Qe(s,r,0,1.5+Me(e+4)+t*2,()=>{for(let[a,o,l]of[[-90,10,60],[-30,-25,80],[50,-10,70],[110,15,50]])Ae(a,o+8,l,l*.8),Ut("#cfe3fb");for(let[a,o,l]of[[-90,10,58],[-30,-25,78],[50,-10,68],[110,15,48]])Ae(a,o,l,l*.8),Ut("#fff")}),S.restore()}},o1=(i,t,e)=>i.map((n,s)=>Le(n,t[s],e));function $3(i){S.setTransform(ii,0,0,ii,0,0),S.lineJoin=S.lineCap="round";let t=S.createRadialGradient(960,520,500,960,540,1180);t.addColorStop(0,"rgba(20,8,50,0)"),t.addColorStop(1,"rgba(20,8,50,.5)"),S.fillStyle=t,S.fillRect(0,0,1920,1080);let e=Pr(i),n=Pr(i-1/30),s=Math.hypot(...e.p.map((u,p)=>u-n.p[p]));if(s>1.1){S.save(),S.globalAlpha=Rn((s-1.1)/3)*.5;for(let u=0;u<34;u++){let p=u/34*6.283+Me(u+Math.floor(i*30))*.2,y=720+Me(u*3+Math.floor(i*30))*180;En([960+Math.cos(p)*y,540+Math.sin(p)*y*.75],[960+Math.cos(p-.012)*1400,540+Math.sin(p-.012)*1400],[960+Math.cos(p+.012)*1400,540+Math.sin(p+.012)*1400]),S.fillStyle="#fff",S.fill()}S.restore()}{let u=[5,2.2,-1],p=[[pe.USA.in-.15,[-27,2.2,-3]],[pe.IND.land-.1,[-32,2.2,-4]],[pe.ARG.in-.05,[-20.5,1.6,1.5]],[pe.COL.in-.1,[-38,5.5,-13]]],y=0;for(let[E,M]of p){let R=Si(oe(i,E,.7));u=o1(u,M,R),y+=Math.sin(R*Math.PI)*6}let g=Rc(u[0],u[1]+y+1.2,u[2]),m=g[2]*Le(5.2,4,oe(i,pe.ARG.land,.5))/150,A={k:1,look:[Math.sin(i*.8)*.5,.1],mood:.6,lid:.3};if(i<st(1)&&Object.assign(A,{lid:.42,mood:.8,look:[0,-.1]}),i>=st(1)&&i<st(2)&&Object.assign(A,{lid:.36,mood:1,look:[.3,-.3],hr:[96,-20]}),i>=st(2)&&i<st(4)){let E=oe(i,st(2)+1,.6);Object.assign(A,{lid:0,brow:-1*E,mood:-.8*E,look:[Math.sin(i*9)*.7,.3],sweat:E>.5})}i>=st(3)&&i<Ie(3)+.1&&(m*=1+.12*Math.sin(oe(i,st(3),.3)*3.14)),i>=st(4)&&i<st(6)&&Object.assign(A,{lid:0,look:[.6,-.6],mood:-.3,brow:-.6}),i>=pe.USA.in&&i<st(9)&&Object.assign(A,{look:[1,-.4],lid:.3}),i>=st(9)&&i<st(11)&&Object.assign(A,{look:[.7,.1],lid:.45,mood:.8,hr:[118,-26+Math.sin(i*6)*6]}),i>=st(14)&&i<st(17)&&Object.assign(A,{lid:0,sweat:1,brow:-.8,mood:-.6,look:[Math.sin(i*5)*.8,0]}),i>=st(19)&&Object.assign(A,{lid:.36,mood:.8,look:[.3,.2]}),i>st(20)&&Object.assign(A,{lid:0,brow:-1,mood:-.7,sweat:1,look:[Math.sin(i*7),-.5]}),i>en&&(A.rot=(i-en)*3),u[0]>-60&&s1("R",i,g[0],g[1]-(i>en?(i-en)*500:0),m*Bi(oe(i,.8,.5)),A)}let r=(u,p,y,g=[0,0])=>{let m=pe[p];if(i<m.in)return;let A=Si(oe(i,m.land+.05,.75)),E=Bi(oe(i,m.in,.7)),M=p=="USA"?1:p=="IND"?.3:-1,R=[m.H[0]+(1-E)*M*70,m.H[1]+1.6+(1-E)*16+Math.sin(i*3)*.35,m.H[2]+1],T=[zi[p][0]+g[0],2.6,zi[p][1]+g[1]],_=o1(R,T,A);_[1]+=Math.sin(A*Math.PI)*(p=="COL"?1:7);let b=Rc(..._),O=b[2]*(p=="USA"?5.4:p=="COL"?4.2:4.6)/150;i>pe.COL.land+1&&(O*=.85);let U={k:p.length+p.charCodeAt(0),look:[Math.sin(i*.9+p.charCodeAt(0))*.6,.05],mood:.8,...y(i)};i>en&&(U.rot=(i-en)*(M*4),U.lid=0,U.mood=-.5,U.brow=-1),s1(u,i,b[0],b[1]-(i>en?(i-en)*(420+M*90):0),O,U)};r("U","USA",u=>u<pe.USA.land?{lid:.32,mood:1,look:[-.6,.4],hr:[100,-34]}:u<st(11)?{lid:0,brow:-1,mood:-.7,look:[Math.sin(u*6),Math.cos(u*4)*.3],sweat:1}:u>st(13)-.2&&u<st(14)?{lid:0,brow:1,mood:-1,look:[.3,.8],hl:[-104,-40+Math.sin(u*20)*8],hr:[104,-40-Math.sin(u*20)*8]}:{lid:.2,mood:-.3,brow:-.3},[0,2]),r("I","IND",u=>({mood:1,look:u<Ie(12)&&u>st(12)?[.2,0]:[.6,0],hr:[116,-18+Math.sin(u*5)*5],prop:(p,y)=>Qe(y[0],y[1]-4,Math.sin(u*5)*.12,1,()=>{We(-3.5,-10,7,62,3),Ut("#cfd4e6",4),We(-32,-74,64,64,14),Ut("#2f6fe0",5),S.font="54px Lilita",S.textAlign="center",S.textBaseline="middle",S.fillStyle="#fff",S.fillText("P",0,-40)})}),[4.5,2]);let a=st(15)+1.45;r("A","ARG",u=>({mood:1,brow:u>st(15)?.5:0,look:u<a?[.7,.5]:[.4,-.3],prop:(p,y)=>{if(u<a){let g=Math.abs(Math.sin(u*5))*46;i1(y[0]+2,y[1]-42-g,28,u*5)}}}),[0,0]);{let u=i-a;if(u>0&&u<.62){let p=Rc(zi.ARG[0],5,zi.ARG[1]),y=u/.62;i1(Le(p[0]+190,1150,y),Le(p[1]-90,480,y)-Math.sin(y*3.1)*180,Le(50,1050,y*y*y),i*16)}}r("C","COL",u=>({mood:1,look:u<pe.COL.land?[0,.2]:[.3,0],lid:u>pe.COL.land+1?.25:0,hr:[114,-6],prop:(p,y)=>V3(y[0]+4,y[1]-26,Math.sin(u*4)*.12,u)}),[0,.5]);{let u=Bi(oe(i,1.15,.45))*(1-oe(i,st(20)-.1,.3))+Bi(oe(i,st(21)-.25,.4)),p=i>=st(21)-.3,y=0;for(let m of[1,3,7,9,10,12,13,15,17,19])y=Math.max(y,oe(i,st(m)-.2,.2)*(1-oe(i,Ie(m)-.02,.22)));let g=u*(1-y);g>.01&&(p?r1(i,960,1080-430*g,2,{look:[0,.1],brow:.6,mood:1,spin:i*9,point:[118,-52+Math.sin(i*14)*10]}):r1(i,205,1150-360*g,1.15,{look:[.8,-.45],brow:i>st(16)&&i<st(17)?-.5:.2,mood:.9,point:[118,-28+Math.sin(i*6)*9]}))}let o=(u,p,y,g)=>m=>{let A=oe(m,u,.75),E=oe(m,p,.6),M=Le(-300,y,Ts(A))+E*E*2100,R=Le(g+360,g,Ts(A))-Math.sin(A*6.28)*170-E*E*520;return[M,R+Math.sin(m*3)*10*(A>=1?1:0),A<1?(1-A)*-1.2+Math.sin(A*6.28)*-.4:-.25*E+Math.sin(m*3)*.05]};for(let[u,p,y,g,m]of[[st(5)-.45,Ie(5)+1,560,600,{look:[.2,.1],brow:-.2,mood:1}],[st(20)-.4,Ie(20)+.05,960,560,{look:[0,0],brow:-.6,mood:1}]])if(i>u&&i<p+.7){let A=o(u,p,y,g);W3(i,A);let E=A(i);H3(i,E[0],E[1],1.75,{...m,rot:E[2]})}let l=(u,p)=>Bi(oe(i,u,.28))*(1-oe(i,p,.18));Cc(Math.round(1710*Ts(oe(i,ki,1.7))).toLocaleString("en-US"),960,220,230,l(ki,st(3)-.1),-.03),Uc("TILES",960,385,l(ki+.9,st(3)-.1),.02),Uc("1 TILE = 10,000 km\xB2",960,170,l(st(4)+.9,st(4)+2.3),-.02,"#ffd34d",62);{let u=l(st(5)+1.1,Ie(5)+1.35);u>0&&Qe(1330,520,.03,u,()=>{We(-370,-170,740,360,40),Ut(ne),We(-370,-182,740,360,40),Ut("#fff7e2",9),vi("YOUR GUESS?",0,-105,74,"#ff5a4a",ne,11);let p=i-Ie(5)+.35,y=3-Math.floor(Rn(p/.5,0,2.99));for(let g=0;g<3;g++){We(-235+g*165,-45,140,170,22),Ut("#352a5c",7);let m=Math.floor(Me(g+Math.floor(i*14))*10);vi(i>st(5)+1.6?"?":m+"",-165+g*165,45,130,"#ffd34d",ne,10)}})}let c=[[st(8),Ie(8)+.3,"58%"],[st(11)+.65,st(12)-.2,"77%"],[st(14)+.75,st(15)-.15,"93%"],[st(18)+.75,st(19)-.1,"99.7%"]];for(let[u,p,y]of c)Cc(y,y=="99.7%"?960:1560,y=="99.7%"?420:830,y=="99.7%"?330:210,l(u,p),-.05);Uc("GAP: 114 TILES",960,830,l(st(16)+.9,st(17)-.25),-.03,"#ffd34d",62);{let u=l(pe.COL.land+.62,st(18)+.55);u>0&&Qe(960,470,-.09,u,()=>{We(-430,-120,860,250,36),Ut(ne),We(-430,-134,860,250,36),Ut("#fffbe9",16,"#1ea957"),vi("PERFECT FIT!",0,-8,140,"#1ea957","#fff",0)})}{let u=l(st(21)+.5,99);u>0&&Cc(Math.floor(Me(Math.floor(i*22))*150+40)+"?",960,230,290,u*(1+.05*Math.sin(i*20)),Math.sin(i*9)*.03)}q3(i),a1(i,pe.COL.land+.6),a1(i,en,90),J3(i),Z3(i);let h=(u,p=.16)=>{let y=i-u;return y>=0&&y<p?1-y/p:0},f=Math.max(h(pe.COL.land+.6,.22),h(en)*.7,h(ki)*.35);f&&(S.fillStyle=`rgba(255,255,255,${f})`,S.fillRect(0,0,1920,1080));let d=oe(i,xi.dur-.35,.33);d&&(S.fillStyle=`rgba(15,8,35,${d})`,S.fillRect(0,0,1920,1080))}function K3(i){let t=P3(i);Nr.material.color.copy(t),Hi.background=t,Dc.offset.set(i*.012,i*.018),Nc.offset.set(-i*.015,i*.01),L3(i),f1(i),Vi.render(Hi,wn)}window.film={frames:Math.round(xi.dur*30),size(i,t=1.5){bs=i,qo=Math.round(i*9/16/2)*2,ii=bs/1920,Vi.setPixelRatio(1),Vi.setSize(Math.round(bs*t),Math.round(qo*t),!1),Ur=document.createElement("canvas"),Ur.width=bs,Ur.height=qo,S=Ur.getContext("2d"),S.imageSmoothingQuality="high"},draw(i,t={}){let e=Pr(i),n=Pr(i+1/60),s=Math.hypot(...e.p.map((a,o)=>a-n.p[o]))+Math.hypot(...e.l.map((a,o)=>a-n.l[o])),r=t.N||Math.min(5,1+Math.floor(s/.45));S.setTransform(1,0,0,1,0,0),S.globalAlpha=1;for(let a=0;a<r;a++)K3(i+(r>1?(a/r-0)/60:0)),S.globalAlpha=1/(a+1),S.drawImage(Vi.domElement,0,0,bs,qo);return S.globalAlpha=1,f1(i),$3(i),Ur},info(){return[]}};window.ready=(async()=>{for(let[i,t]of[["Lilita",Ku],["Baloo",Qu]]){let e=new FontFace(i,t);await e.load(),document.fonts.add(e)}})();window.EV={CHOP:ki,EMPTY:u1,BURST:en,GT:pe,kick:st(15)+1.45};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
