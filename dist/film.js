(()=>{var ed=0,Rh=1,nd=2;var Uf=1,id=2,di=3,Fi=0,cn=1,Ve=2,ti=0,zs=1,Ph=2,Ih=3,Lh=4,sd=5,is=100,rd=101,ad=102,od=103,ld=104,cd=200,hd=201,fd=202,ud=203,cl=204,hl=205,dd=206,pd=207,md=208,gd=209,_d=210,vd=211,xd=212,yd=213,bd=214,fl=0,ul=1,dl=2,Ws=3,pl=4,ml=5,gl=6,_l=7,Nf=0,Md=1,Sd=2,Ni=0,wd=1,Td=2,Ad=3,Ed=4,Cd=5,Rd=6,Pd=7;var Ff=300,Xs=301,qs=302,vl=303,xl=304,Ka=306,Ar=1e3,as=1001,yl=1002,ke=1003,Id=1004;var jr=1005;var Qn=1006,Po=1007;var mi=1008;var Hn=1009,Of=1010,Bf=1011,Er=1012,Pc=1013,vi=1014,Vn=1015,us=1016,Ic=1017,Lc=1018,Ys=1020,kf=35902,zf=1021,Vf=1022,En=1023,Hf=1024,Gf=1025,Vs=1026,Zs=1027,Ja=1028,Dc=1029,Wf=1030,Uc=1031;var Nc=1033,wa=33776,Ta=33777,Aa=33778,Ea=33779,bl=35840,Ml=35841,Sl=35842,wl=35843,Tl=36196,Al=37492,El=37496,Cl=37808,Rl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Ul=37814,Nl=37815,Fl=37816,Ol=37817,Bl=37818,kl=37819,zl=37820,Vl=37821,Ca=36492,Hl=36494,Gl=36495,Xf=36283,Wl=36284,Xl=36285,ql=36286;var Ra=2300,Yl=2301,Io=2302,Dh=2400,Uh=2401,Nh=2402;var Ld=3200,Dd=3201;var Ud=0,Nd=1,$n="",Ln="srgb",Vi="srgb-linear",$a="linear",Te="srgb";var ws=7680;var Fh=519,Fd=512,Od=513,Bd=514,qf=515,kd=516,zd=517,Vd=518,Hd=519,Oh=35044,Yf=35048;var Ks="300 es",gi=2e3,Pa=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lo=Math.PI/180,Zl=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ln(n,t,e){return Math.max(t,Math.min(e,n))}function Gd(n,t){return(n%t+t)%t}function Do(n,t,e){return(1-e)*n+e*t}function mr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],x=s[1],b=s[4],v=s[7],T=s[2],S=s[5],C=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*m+o*b+l*S,r[6]=a*p+o*v+l*C,r[1]=c*_+h*x+f*T,r[4]=c*m+h*b+f*S,r[7]=c*p+h*v+f*C,r[2]=u*_+d*x+g*T,r[5]=u*m+d*b+g*S,r[8]=u*p+d*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Uo.makeScale(t,e)),this}rotate(t){return this.premultiply(Uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uo=new ie;function Zf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wd(){let n=Ia("canvas");return n.style.display="block",n}var Bh={};function yr(n){n in Bh||(Bh[n]=!0,console.warn(n))}function Xd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function qd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ce={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(n.r=_i(n.r),n.g=_i(n.g),n.b=_i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(n.r=Hs(n.r),n.g=Hs(n.g),n.b=Hs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$n?$a:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var kh=[.64,.33,.3,.6,.15,.06],zh=[.2126,.7152,.0722],Vh=[.3127,.329],Hh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[Vi]:{primaries:kh,whitePoint:Vh,transfer:$a,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:zh,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:kh,whitePoint:Vh,transfer:Te,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:zh,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}});var Ts,Kl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Ia("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zd=0,La=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(No(s[a].image)):r.push(No(s[a]))}else r=No(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function No(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,yn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=as,s=as,r=Qn,a=mi,o=En,l=Hn,c=n.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=nr(),this.name="",this.source=new La(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Ff;yn.DEFAULT_ANISOTROPY=1;var Ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,T=(p+1)/2,S=(h+u)/4,C=(f+_)/4,R=(g+m)/4;return b>v&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=C/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=R/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Oi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new La(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Jl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Da=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==u||c!==d||h!==g){let m=1-o,p=l*u+c*d+h*g+f*_,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,p*x);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}let v=o*x;if(l=l*m+u*v,c=c*m+d*v,h=h*m+g*v,f=f*m+_*v,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new B,Wh=new Bi,os=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),ea.subVectors(this.max,gr),As.subVectors(t.a,gr),Es.subVectors(t.b,gr),Cs.subVectors(t.c,gr),Ri.subVectors(Es,As),Pi.subVectors(Cs,Es),Ji.subVectors(As,Cs);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Ji.z,Ji.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Ji.z,0,-Ji.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Ji.y,Ji.x,0];return!Oo(e,As,Es,Cs,ea)||(e=[1,0,0,0,1,0,0,0,1],!Oo(e,As,Es,Cs,ea))?!1:(na.crossVectors(Ri,Pi),e=[na.x,na.y,na.z],Oo(e,As,Es,Cs,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},li=[new B,new B,new B,new B,new B,new B,new B,new B],Bn=new B,ta=new os,As=new B,Es=new B,Cs=new B,Ri=new B,Pi=new B,Ji=new B,gr=new B,ea=new B,na=new B,$i=new B;function Oo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=i.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jd=new os,_r=new B,Bo=new B,Cr=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Bo)),this.expandByPoint(_r.copy(t.center).sub(Bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new B,ko=new B,ia=new B,Ii=new B,zo=new B,sa=new B,Vo=new B,Ql=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ko.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(ko);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=Ii.dot(this.direction),l=-Ii.dot(ia),c=Ii.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ko).addScaledVector(ia,u),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,r){zo.subVectors(e,t),sa.subVectors(i,t),Vo.crossVectors(zo,sa);let a=this.direction.dot(Vo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ii.subVectors(this.origin,t);let l=o*this.direction.dot(sa.crossVectors(Ii,sa));if(l<0)return null;let c=o*this.direction.dot(zo.cross(Ii));if(c<0||l+c>a)return null;let h=-o*Ii.dot(Vo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class n{constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Qd)}lookAt(t,e,i){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Li.crossVectors(i,Tn),Li.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Li.crossVectors(i,Tn)),Li.normalize(),ra.crossVectors(Tn,Li),s[0]=Li.x,s[4]=ra.x,s[8]=Tn.x,s[1]=Li.y,s[5]=ra.y,s[9]=Tn.y,s[2]=Li.z,s[6]=ra.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],x=i[3],b=i[7],v=i[11],T=i[15],S=s[0],C=s[4],R=s[8],w=s[12],M=s[1],P=s[5],z=s[9],D=s[13],V=s[2],it=s[6],K=s[10],st=s[14],q=s[3],gt=s[7],bt=s[11],Mt=s[15];return r[0]=a*S+o*M+l*V+c*q,r[4]=a*C+o*P+l*it+c*gt,r[8]=a*R+o*z+l*K+c*bt,r[12]=a*w+o*D+l*st+c*Mt,r[1]=h*S+f*M+u*V+d*q,r[5]=h*C+f*P+u*it+d*gt,r[9]=h*R+f*z+u*K+d*bt,r[13]=h*w+f*D+u*st+d*Mt,r[2]=g*S+_*M+m*V+p*q,r[6]=g*C+_*P+m*it+p*gt,r[10]=g*R+_*z+m*K+p*bt,r[14]=g*w+_*D+m*st+p*Mt,r[3]=x*S+b*M+v*V+T*q,r[7]=x*C+b*P+v*it+T*gt,r[11]=x*R+b*z+v*K+T*bt,r[15]=x*w+b*D+v*st+T*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*d-i*l*d)+_*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+m*(+e*c*f-e*o*d-r*a*f+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=f*m*c-_*u*c+_*l*d-o*m*d-f*l*p+o*u*p,b=g*u*c-h*m*c-g*l*d+a*m*d+h*l*p-a*u*p,v=h*_*c-g*f*c+g*o*d-a*_*d-h*o*p+a*f*p,T=g*f*l-h*_*l-g*o*u+a*_*u+h*o*m-a*f*m,S=e*x+i*b+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=x*C,t[1]=(_*u*r-f*m*r-_*s*d+i*m*d+f*s*p-i*u*p)*C,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*C,t[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*d-i*l*d)*C,t[4]=b*C,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*C,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*C,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*C,t[8]=v*C,t[9]=(g*f*r-h*_*r-g*i*d+e*_*d+h*i*p-e*f*p)*C,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*p+e*o*p)*C,t[11]=(h*o*r-a*f*r-h*i*c+e*f*c+a*i*d-e*o*d)*C,t[12]=T*C,t[13]=(h*_*s-g*f*s+g*i*u-e*_*u-h*i*m+e*f*m)*C,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*C,t[15]=(a*f*s-h*o*s+h*i*l-e*f*l-a*i*u+e*o*u)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,_=a*h,m=a*f,p=o*f,x=l*c,b=l*h,v=l*f,T=i.x,S=i.y,C=i.z;return s[0]=(1-(_+p))*T,s[1]=(d+v)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(u+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+b)*C,s[9]=(m-x)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),a=Rs.set(s[4],s[5],s[6]).length(),o=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let c=1/r,h=1/a,f=1/o;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=gi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,g;if(o===gi)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Pa)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=gi){let l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(a-r),u=(e+t)*c,d=(i+s)*h,g,_;if(o===gi)g=(a+r)*f,_=-2*f;else if(o===Pa)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rs=new B,kn=new Ce,$d=new B(0,0,0),Qd=new B(1,1,1),Li=new B,ra=new B,Tn=new B,Xh=new Ce,qh=new Bi,xi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ln(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jd=0,Yh=new B,Ps=new Bi,hi=new Ce,aa=new B,vr=new B,t0=new B,e0=new Bi,Zh=new B(1,0,0),Kh=new B(0,1,0),Jh=new B(0,0,1),$h={type:"added"},n0={type:"removed"},Is={type:"childadded",child:null},Ho={type:"childremoved",child:null},Gn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new xi,i=new Bi,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ie}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?aa.copy(t):aa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(vr,aa,this.up):hi.lookAt(aa,vr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(hi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new B(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new B,fi=new B,Go=new B,ui=new B,Ls=new B,Ds=new B,Qh=new B,Wo=new B,Xo=new B,qo=new B,Yo=new Ue,Zo=new Ue,Ko=new Ue,ss=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zn.subVectors(s,e),fi.subVectors(i,e),Go.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(fi),l=zn.dot(Go),c=fi.dot(fi),h=fi.dot(Go),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Yo.setScalar(0),Zo.setScalar(0),Ko.setScalar(0),Yo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,i),Ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yo,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector(Ko,r.z),a}static isFrontFacing(t,e,i,s){return zn.subVectors(i,e),fi.subVectors(t,e),zn.cross(fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),zn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,i),Ds.subVectors(r,i),Wo.subVectors(t,i);let l=Ls.dot(Wo),c=Ds.dot(Wo);if(l<=0&&c<=0)return e.copy(i);Xo.subVectors(t,s);let h=Ls.dot(Xo),f=Ds.dot(Xo);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Ls,a);qo.subVectors(t,r);let d=Ls.dot(qo),g=Ds.dot(qo);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ds,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Qh.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Qh,o);let p=1/(m+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Jo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var me=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Gd(t,1),e=ln(e,0,1),i=ln(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Jo(a,r,t+1/3),this.g=Jo(a,r,t),this.b=Jo(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let i=Kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return ce.fromWorkingColorSpace(on.copy(this),t),Math.round(ln(on.r*255,0,255))*65536+Math.round(ln(on.g*255,0,255))*256+Math.round(ln(on.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ln){ce.fromWorkingColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(oa);let i=Do(Di.h,oa.h,e),s=Do(Di.s,oa.s,e),r=Do(Di.l,oa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new me;me.NAMES=Kf;var i0=0,Js=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=nr(),this.name="",this.blending=zs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cl&&(i.blendSrc=this.blendSrc),this.blendDst!==hl&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends Js{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new B,la=new Ot,gn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=mr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oh&&(t.usage=this.usage),t}};var Na=class extends gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var De=class extends gn{constructor(t,e,i){super(new Float32Array(t),e,i)}},s0=0,In=new Ce,$o=new Gn,Us=new B,An=new os,xr=new os,Ye=new B,un=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zf(t)?Fa:Na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(An.min,xr.min),An.expandByPoint(Ye),Ye.addVectors(An.max,xr.max),An.expandByPoint(Ye)):(An.expandByPoint(xr.min),An.expandByPoint(xr.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ye.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(t,c),Ye.add(Us)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new B,l[R]=new B;let c=new B,h=new B,f=new B,u=new Ot,d=new Ot,g=new Ot,_=new B,m=new B;function p(R,w,M){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[R].add(_),o[w].add(_),o[M].add(_),l[R].add(m),l[w].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,w=x.length;R<w;++R){let M=x[R],P=M.start,z=M.count;for(let D=P,V=P+z;D<V;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new B,v=new B,T=new B,S=new B;function C(R){T.fromBufferAttribute(s,R),S.copy(T);let w=o[R];b.copy(w),b.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(S,w);let P=v.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,P)}for(let R=0,w=x.length;R<w;++R){let M=x[R],P=M.start,z=M.count;for(let D=P,V=P+z;D<V;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new gn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new Ce,Qi=new Ql,ca=new Cr,tf=new B,ha=new B,fa=new B,ua=new B,Qo=new B,da=new B,ef=new B,pa=new B,Ae=class extends Gn{constructor(t=new un,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Qo.fromBufferAttribute(f,t),a?da.addScaledVector(Qo,h):da.addScaledVector(Qo.sub(e),h))}e.add(da)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(ca.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(ca,tf)===null||Qi.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(jh),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=b;v<T;v+=3){let S=o.getX(v),C=o.getX(v+1),R=o.getX(v+2);s=ma(this,p,t,i,c,h,f,S,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=ma(this,a,t,i,c,h,f,x,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=b;v<T;v+=3){let S=v,C=v+1,R=v+2;s=ma(this,p,t,i,c,h,f,S,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=m,b=m+1,v=m+2;s=ma(this,a,t,i,c,h,f,x,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function r0(n,t,e,i,s,r,a,o){let l;if(t.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;pa.copy(o),pa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pa);return c<e.near||c>e.far?null:{distance:c,point:pa.clone(),object:n}}function ma(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ha),n.getVertexPosition(l,fa),n.getVertexPosition(c,ua);let h=r0(n,t,e,i,ha,fa,ua,ef);if(h){let f=new B;ss.getBarycoord(ef,ha,fa,ua,f),s&&(h.uv=ss.getInterpolatedAttribute(s,o,l,c,f,new Ot)),r&&(h.uv1=ss.getInterpolatedAttribute(r,o,l,c,f,new Ot)),a&&(h.normal=ss.getInterpolatedAttribute(a,o,l,c,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};ss.getNormal(ha,fa,ua,u.normal),h.face=u,h.barycoord=f}return h}var Ie=class n extends un{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function g(_,m,p,x,b,v,T,S,C,R,w){let M=v/C,P=T/R,z=v/2,D=T/2,V=S/2,it=C+1,K=R+1,st=0,q=0,gt=new B;for(let bt=0;bt<K;bt++){let Mt=bt*P-D;for(let vt=0;vt<it;vt++){let Dt=vt*M-z;gt[_]=Dt*x,gt[m]=Mt*b,gt[p]=V,c.push(gt.x,gt.y,gt.z),gt[_]=0,gt[m]=0,gt[p]=S>0?1:-1,h.push(gt.x,gt.y,gt.z),f.push(vt/C),f.push(1-bt/R),st+=1}}for(let bt=0;bt<R;bt++)for(let Mt=0;Mt<C;Mt++){let vt=u+Mt+it*bt,Dt=u+Mt+it*(bt+1),J=u+(Mt+1)+it*(bt+1),ht=u+(Mt+1)+it*bt;l.push(vt,Dt,ht),l.push(Dt,J,ht),q+=6}o.addGroup(d,q,w),d+=q,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function a0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var o0={clone:$s,merge:pn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Js{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ki=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new B,nf=new Ot,sf=new Ot,mn=class extends ki{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Fs=1,jl=class extends Gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ns,Fs,t,e);s.layers=this.layers,this.add(s);let r=new mn(Ns,Fs,t,e);r.layers=this.layers,this.add(r);let a=new mn(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let o=new mn(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let l=new mn(Ns,Fs,t,e);l.layers=this.layers,this.add(l);let c=new mn(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oa=class extends yn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Xs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tc=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ti});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=Qn),new jl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},jo=new B,h0=new B,f0=new ie,pi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=jo.subVectors(i,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(jo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||f0.getNormalMatrix(t),s=this.coplanarPoint(jo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new Cr,ga=new B,Ba=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],x=s[13],b=s[14],v=s[15];if(i[0].setComponents(l-r,u-c,m-d,v-p).normalize(),i[1].setComponents(l+r,u+c,m+d,v+p).normalize(),i[2].setComponents(l+a,u+h,m+g,v+x).normalize(),i[3].setComponents(l-a,u-h,m-g,v-x).normalize(),i[4].setComponents(l-o,u-f,m-_,v-b).normalize(),e===gi)i[5].setComponents(l+o,u+f,m+_,v+b).normalize();else if(e===Pa)i[5].setComponents(o,f,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $f(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function u0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var nn=class n extends un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*u-a;for(let b=0;b<c;b++){let v=b*f-r;g.push(v,-x,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let b=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),S=x+1+c*p;d.push(b,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,F0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,rp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,fp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,up=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,$p=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ym=`#define DISTANCE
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
}`,bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Gm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:_0,alphatest_pars_fragment:v0,aomap_fragment:x0,aomap_pars_fragment:y0,batching_pars_vertex:b0,batching_vertex:M0,begin_vertex:S0,beginnormal_vertex:w0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:E0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:F0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:k0,displacementmap_vertex:z0,emissivemap_fragment:V0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rp,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:$0,fog_fragment:Q0,fog_pars_fragment:j0,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:fp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:vp,map_fragment:xp,map_pars_fragment:yp,map_particle_fragment:bp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Ep,morphtarget_pars_vertex:Cp,morphtarget_vertex:Rp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:kp,opaque_fragment:zp,packing:Vp,premultiplied_alpha_fragment:Hp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Jp,shadowmask_pars_fragment:$p,skinbase_vertex:Qp,skinning_pars_vertex:jp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:fm,background_vert:um,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:_m,depth_vert:vm,depth_frag:xm,distanceRGBA_vert:ym,distanceRGBA_frag:bm,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Am,meshbasic_frag:Em,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Vm,shadow_vert:Hm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:Xm},Ct={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Jn={basic:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:pn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:pn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new me(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:pn([Ct.points,Ct.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:pn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:pn([Ct.common,Ct.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:pn([Ct.sprite,Ct.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:pn([Ct.common,Ct.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:pn([Ct.lights,Ct.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Jn.physical={uniforms:pn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var _a={r:0,b:0,g:0},ts=new xi,qm=new Ce;function Ym(n,t,e,i,s,r,a){let o=new me(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?e:t).get(b)),b}function _(x){let b=!1,v=g(x);v===null?p(o,l):v&&v.isColor&&(p(v,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===Ka)?(h===void 0&&(h=new Ae(new Ie(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:$s(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(b.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(ts)),h.material.toneMapped=ce.getTransfer(v.colorSpace)!==Te,(f!==v||u!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ae(new nn(2,2),new en({name:"BackgroundMaterial",uniforms:$s(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,b){x.getRGB(_a,Jf(n)),i.buffers.color.setClear(_a.r,_a.g,_a.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m}}function Zm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,P,z,D,V){let it=!1,K=f(D,z,P);r!==K&&(r=K,c(r.object)),it=d(M,D,z,V),it&&g(M,D,z,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,v(M,P,z,D),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,P,z){let D=z.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let it=V[P.id];it===void 0&&(it={},V[P.id]=it);let K=it[D];return K===void 0&&(K=u(l()),it[D]=K),K}function u(M){let P=[],z=[],D=[];for(let V=0;V<e;V++)P[V]=0,z[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,P,z,D){let V=r.attributes,it=P.attributes,K=0,st=z.getAttributes();for(let q in st)if(st[q].location>=0){let bt=V[q],Mt=it[q];if(Mt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),bt===void 0||bt.attribute!==Mt||Mt&&bt.data!==Mt.data)return!0;K++}return r.attributesNum!==K||r.index!==D}function g(M,P,z,D){let V={},it=P.attributes,K=0,st=z.getAttributes();for(let q in st)if(st[q].location>=0){let bt=it[q];bt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(bt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(bt=M.instanceColor));let Mt={};Mt.attribute=bt,bt&&bt.data&&(Mt.data=bt.data),V[q]=Mt,K++}r.attributes=V,r.attributesNum=K,r.index=D}function _(){let M=r.newAttributes;for(let P=0,z=M.length;P<z;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let z=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;z[M]=1,D[M]===0&&(n.enableVertexAttribArray(M),D[M]=1),V[M]!==P&&(n.vertexAttribDivisor(M,P),V[M]=P)}function x(){let M=r.newAttributes,P=r.enabledAttributes;for(let z=0,D=P.length;z<D;z++)P[z]!==M[z]&&(n.disableVertexAttribArray(z),P[z]=0)}function b(M,P,z,D,V,it,K){K===!0?n.vertexAttribIPointer(M,P,z,V,it):n.vertexAttribPointer(M,P,z,D,V,it)}function v(M,P,z,D){_();let V=D.attributes,it=z.getAttributes(),K=P.defaultAttributeValues;for(let st in it){let q=it[st];if(q.location>=0){let gt=V[st];if(gt===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),gt!==void 0){let bt=gt.normalized,Mt=gt.itemSize,vt=t.get(gt);if(vt===void 0)continue;let Dt=vt.buffer,J=vt.type,ht=vt.bytesPerElement,Pt=J===n.INT||J===n.UNSIGNED_INT||gt.gpuType===Pc;if(gt.isInterleavedBufferAttribute){let ft=gt.data,N=ft.stride,F=gt.offset;if(ft.isInstancedInterleavedBuffer){for(let ct=0;ct<q.locationSize;ct++)p(q.location+ct,ft.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ct=0;ct<q.locationSize;ct++)m(q.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let ct=0;ct<q.locationSize;ct++)b(q.location+ct,Mt/q.locationSize,J,bt,N*ht,(F+Mt/q.locationSize*ct)*ht,Pt)}else{if(gt.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)p(q.location+ft,gt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ft=0;ft<q.locationSize;ft++)m(q.location+ft);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let ft=0;ft<q.locationSize;ft++)b(q.location+ft,Mt/q.locationSize,J,bt,Mt*ht,Mt/q.locationSize*ft*ht,Pt)}}else if(K!==void 0){let bt=K[st];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(q.location,bt);break;case 3:n.vertexAttrib3fv(q.location,bt);break;case 4:n.vertexAttrib4fv(q.location,bt);break;default:n.vertexAttrib1fv(q.location,bt)}}}}x()}function T(){R();for(let M in i){let P=i[M];for(let z in P){let D=P[z];for(let V in D)h(D[V].object),delete D[V];delete P[z]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let z in P){let D=P[z];for(let V in D)h(D[V].object),delete D[V];delete P[z]}delete i[M.id]}function C(M){for(let P in i){let z=i[P];if(z[M.id]===void 0)continue;let D=z[M.id];for(let V in D)h(D[V].object),delete D[V];delete z[M.id]}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Km(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==En&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let R=C===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Hn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Vn&&!R)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function $m(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pi,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,b=x*4,v=p.clippingState||null;l.value=v,v=h(g,u,b,d);for(let T=0;T!==b;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=d;b!==_;++b,v+=4)a.copy(f[b]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Qm(n){let t=new WeakMap;function e(a,o){return o===vl?a.mapping=Xs:o===xl&&(a.mapping=qs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===vl||o===xl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new tc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Rr=class extends ki{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,rf=[.125,.215,.35,.446,.526,.582],rs=20,tl=new Rr,af=new me,el=null,nl=0,il=0,sl=!1,ns=(1+Math.sqrt(5))/2,Os=1/ns,of=[new B(-ns,Os,0),new B(ns,Os,0),new B(-Os,0,ns),new B(Os,0,ns),new B(0,ns,-Os),new B(0,ns,Os),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],ka=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:us,format:En,colorSpace:Vi,depthBuffer:!1},s=lf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=t1(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,i,s){let o=new mn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(af),h.toneMapping=Ni,h.autoClear=!1;let d=new fn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Ae(new Ie,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(af),_=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;va(s,x*b,p>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Xs||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;va(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,tl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=of[(s-r-1)%of.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ae(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let p=[],x=0;for(let C=0;C<rs;++C){let R=C/_,w=Math.exp(-R*R/2);p.push(w),C===0?x+=w:C<m&&(x+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-i;let v=this._sizeLods[s],T=3*v*(s>b-Bs?s-b+Bs:0),S=4*(this._cubeSize-v);va(e,T,S,3*v,2*v),l.setRenderTarget(e),l.render(f,tl)}};function jm(n){let t=[],e=[],i=[],s=n,r=n-Bs+1+rf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Bs?l=rf[a-n+Bs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*d),b=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let S=0;S<d;S++){let C=S%3*2/3-1,R=S>2?0:-1,w=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];x.set(w,_*g*S),b.set(u,m*g*S);let M=[S,S,S,S,S,S];v.set(M,p*g*S)}let T=new un;T.setAttribute("position",new gn(x,_)),T.setAttribute("uv",new gn(b,m)),T.setAttribute("faceIndex",new gn(v,p)),t.push(T),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function lf(n,t,e){let i=new hn(n,t,e);return i.texture.mapping=Ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function va(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function t1(n,t,e){let i=new Float32Array(rs),s=new B(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function cf(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function hf(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function e1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===vl||l===xl,h=l===Xs||l===qs;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ka(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ka(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function n1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i1(n,t,e,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,g=f.attributes.position,_=0;if(d!==null){let x=d.array;_=d.version;for(let b=0,v=x.length;b<v;b+=3){let T=x[b+0],S=x[b+1],C=x[b+2];u.push(T,S,S,C,C,T)}}else if(g!==void 0){let x=g.array;_=g.version;for(let b=0,v=x.length/3-1;b<v;b+=3){let T=b+0,S=b+1,C=b+2;u.push(T,S,S,C,C,T)}}else return;let m=new(Zf(u)?Fa:Na)(u,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function s1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*a,g),e.update(d,i,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function f(u,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*_[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function r1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a1(n,t,e){let i=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let w=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*f),C=new Da(S,v,T,f);C.type=Vn,C.needsUpdate=!0;let R=b*4;for(let M=0;M<f;M++){let P=m[M],z=p[M],D=x[M],V=v*T*4*M;for(let it=0;it<P.count;it++){let K=it*R;d===!0&&(s.fromBufferAttribute(P,it),S[V+K+0]=s.x,S[V+K+1]=s.y,S[V+K+2]=s.z,S[V+K+3]=0),g===!0&&(s.fromBufferAttribute(z,it),S[V+K+4]=s.x,S[V+K+5]=s.y,S[V+K+6]=s.z,S[V+K+7]=0),_===!0&&(s.fromBufferAttribute(D,it),S[V+K+8]=s.x,S[V+K+9]=s.y,S[V+K+10]=s.z,S[V+K+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new Ot(v,T)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function o1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Qs=class extends yn{constructor(t,e,i,s,r,a,o,l,c,h=Vs){if(h!==Vs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Vs&&(i=vi),i===void 0&&h===Zs&&(i=Ys),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ke,this.minFilter=l!==void 0?l:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qf=new yn,ff=new Qs(1,1),jf=new Da,tu=new $l,eu=new Oa,uf=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qa(n,t){let e=df[t];e===void 0&&(e=new Int32Array(t),df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function f1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function u1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),Xe(e,i)}}function d1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),Xe(e,i)}}function p1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),Xe(e,i)}}function m1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function x1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ff.compareFunction=qf,r=ff):r=Qf,e.setTexture2D(t||r,s)}function w1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tu,s)}function T1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||eu,s)}function A1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jf,s)}function E1(n){switch(n){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return f1;case 35674:return u1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return x1;case 36294:return y1;case 36295:return b1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(n,t){n.uniform1fv(this.addr,t)}function R1(n,t){let e=ir(t,this.size,2);n.uniform2fv(this.addr,e)}function P1(n,t){let e=ir(t,this.size,3);n.uniform3fv(this.addr,e)}function I1(n,t){let e=ir(t,this.size,4);n.uniform4fv(this.addr,e)}function L1(n,t){let e=ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function D1(n,t){let e=ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function U1(n,t){let e=ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function N1(n,t){n.uniform1iv(this.addr,t)}function F1(n,t){n.uniform2iv(this.addr,t)}function O1(n,t){n.uniform3iv(this.addr,t)}function B1(n,t){n.uniform4iv(this.addr,t)}function k1(n,t){n.uniform1uiv(this.addr,t)}function z1(n,t){n.uniform2uiv(this.addr,t)}function V1(n,t){n.uniform3uiv(this.addr,t)}function H1(n,t){n.uniform4uiv(this.addr,t)}function G1(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Qf,r[a])}function W1(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tu,r[a])}function X1(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||eu,r[a])}function q1(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jf,r[a])}function Y1(n){switch(n){case 5126:return C1;case 35664:return R1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return D1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return k1;case 36294:return z1;case 36295:return V1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}var ec=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E1(e.type)}},nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y1(e.type)}},ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},rl=/(\w+)(\])?(\[|\.)?/g;function _f(n,t){n.seq.push(t),n.map[t.id]=t}function Z1(n,t,e){let i=n.name,s=i.length;for(rl.lastIndex=0;;){let r=rl.exec(i),a=rl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_f(e,c===void 0?new ec(o,n,t):new nc(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new ic(o),_f(e,f)),e=f}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Z1(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function vf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K1=37297,J1=0;function $1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var xf=new ie;function Q1(n){ce._getMatrix(xf,ce.workingColorSpace,n);let t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case $a:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function yf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$1(n.getShaderSource(t),a)}else return s}function j1(n,t){let e=Q1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(n,t){let e;switch(t){case wd:e="Linear";break;case Td:e="Reinhard";break;case Ad:e="Cineon";break;case Ed:e="ACESFilmic";break;case Rd:e="AgX";break;case Pd:e="Neutral";break;case Cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xa=new B;function eg(){ce.getLuminanceCoefficients(xa);let n=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function ig(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function br(n){return n!==""}function bf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(n){return n.replace(rg,og)}var ag=new Map;function og(n,t){let e=se[t];if(e===void 0){let i=ag.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(n){return n.replace(lg,cg)}function cg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===id?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function fg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case qs:t="ENVMAP_TYPE_CUBE";break;case Ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ug(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qs:t="ENVMAP_MODE_REFRACTION";break}return t}function dg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nf:t="ENVMAP_BLENDING_MULTIPLY";break;case Md:t="ENVMAP_BLENDING_MIX";break;case Sd:t="ENVMAP_BLENDING_ADD";break}return t}function pg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function mg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hg(e),c=fg(e),h=ug(e),f=dg(e),u=pg(e),d=ng(e),g=ig(r),_=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?se.tonemapping_pars_fragment:"",e.toneMapping!==Ni?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,j1("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),a=sc(a),a=bf(a,e),a=Mf(a,e),o=sc(o),o=bf(o,e),o=Mf(o,e),a=Sf(a),o=Sf(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ks?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ks?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+m+a,v=x+p+o,T=vf(s,s.VERTEX_SHADER,b),S=vf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(P){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(T).trim(),V=s.getShaderInfoLog(S).trim(),it=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(it=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,S);else{let st=yf(s,T,"vertex"),q=yf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+st+`
`+q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||V==="")&&(K=!1);K&&(P.diagnostics={runnable:it,programLog:z,vertexShader:{log:D,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(T),s.deleteShader(S),R=new Gs(s,_),w=sg(s,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,K1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=S,this}var gg=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ac(t),e.set(t,i)),i}},ac=class{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}};function _g(n,t,e,i,s,r,a){let o=new Ua,l=new rc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,z,D){let V=z.fog,it=D.geometry,K=w.isMeshStandardMaterial?z.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||K),q=st&&st.mapping===Ka?st.image.height:null,gt=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let bt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Mt=bt!==void 0?bt.length:0,vt=0;it.morphAttributes.position!==void 0&&(vt=1),it.morphAttributes.normal!==void 0&&(vt=2),it.morphAttributes.color!==void 0&&(vt=3);let Dt,J,ht,Pt;if(gt){let ge=Jn[gt];Dt=ge.vertexShader,J=ge.fragmentShader}else Dt=w.vertexShader,J=w.fragmentShader,l.update(w),ht=l.getVertexShaderID(w),Pt=l.getFragmentShaderID(w);let ft=n.getRenderTarget(),N=n.state.buffers.depth.getReversed(),F=D.isInstancedMesh===!0,ct=D.isBatchedMesh===!0,pt=!!w.map,At=!!w.matcap,St=!!st,I=!!w.aoMap,oe=!!w.lightMap,Qt=!!w.bumpMap,te=!!w.normalMap,Gt=!!w.displacementMap,de=!!w.emissiveMap,nt=!!w.metalnessMap,E=!!w.roughnessMap,y=w.anisotropy>0,L=w.clearcoat>0,G=w.dispersion>0,j=w.iridescence>0,et=w.sheen>0,Et=w.transmission>0,dt=y&&!!w.anisotropyMap,Tt=L&&!!w.clearcoatMap,qt=L&&!!w.clearcoatNormalMap,mt=L&&!!w.clearcoatRoughnessMap,wt=j&&!!w.iridescenceMap,Zt=j&&!!w.iridescenceThicknessMap,Kt=et&&!!w.sheenColorMap,Rt=et&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Ft=!!w.specularColorMap,pe=!!w.specularIntensityMap,U=Et&&!!w.transmissionMap,xt=Et&&!!w.thicknessMap,Q=!!w.gradientMap,lt=!!w.alphaMap,ut=w.alphaTest>0,_t=!!w.alphaHash,Jt=!!w.extensions,we=Ni;w.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(we=n.toneMapping);let Be={shaderID:gt,shaderType:w.type,shaderName:w.name,vertexShader:Dt,fragmentShader:J,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:Pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ct,batchingColor:ct&&D._colorsTexture!==null,instancing:F,instancingColor:F&&D.instanceColor!==null,instancingMorph:F&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ft===null?n.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Vi,alphaToCoverage:!!w.alphaToCoverage,map:pt,matcap:At,envMap:St,envMapMode:St&&st.mapping,envMapCubeUVHeight:q,aoMap:I,lightMap:oe,bumpMap:Qt,normalMap:te,displacementMap:u&&Gt,emissiveMap:de,normalMapObjectSpace:te&&w.normalMapType===Nd,normalMapTangentSpace:te&&w.normalMapType===Ud,metalnessMap:nt,roughnessMap:E,anisotropy:y,anisotropyMap:dt,clearcoat:L,clearcoatMap:Tt,clearcoatNormalMap:qt,clearcoatRoughnessMap:mt,dispersion:G,iridescence:j,iridescenceMap:wt,iridescenceThicknessMap:Zt,sheen:et,sheenColorMap:Kt,sheenRoughnessMap:Rt,specularMap:Yt,specularColorMap:Ft,specularIntensityMap:pe,transmission:Et,transmissionMap:U,thicknessMap:xt,gradientMap:Q,opaque:w.transparent===!1&&w.blending===zs&&w.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:_t,combine:w.combine,mapUv:pt&&_(w.map.channel),aoMapUv:I&&_(w.aoMap.channel),lightMapUv:oe&&_(w.lightMap.channel),bumpMapUv:Qt&&_(w.bumpMap.channel),normalMapUv:te&&_(w.normalMap.channel),displacementMapUv:Gt&&_(w.displacementMap.channel),emissiveMapUv:de&&_(w.emissiveMap.channel),metalnessMapUv:nt&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:dt&&_(w.anisotropyMap.channel),clearcoatMapUv:Tt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(w.sheenRoughnessMap.channel),specularMapUv:Yt&&_(w.specularMap.channel),specularColorMapUv:Ft&&_(w.specularColorMap.channel),specularIntensityMapUv:pe&&_(w.specularIntensityMap.channel),transmissionMapUv:U&&_(w.transmissionMap.channel),thicknessMapUv:xt&&_(w.thicknessMap.channel),alphaMapUv:lt&&_(w.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(te||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!it.attributes.uv&&(pt||lt),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:N,skinning:D.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:pt&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===Te,decodeVideoTextureEmissive:de&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===Te,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ve,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Jt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&w.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(x(M,w),b(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let M=g[w.type],P;if(M){let z=Jn[M];P=o0.clone(z.uniforms)}else P=w.uniforms;return P}function T(w,M){let P;for(let z=0,D=h.length;z<D;z++){let V=h[z];if(V.cacheKey===M){P=V,++P.usedTimes;break}}return P===void 0&&(P=new mg(n,M,w,r),h.push(P)),P}function S(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:R}}function vg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Tf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Af(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,u,d,g,_,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function o(f,u,d,g,_,m){let p=a(f,u,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,_,m){let p=a(f,u,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||xg),i.length>1&&i.sort(u||Tf),s.length>1&&s.sort(u||Tf)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function yg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Af,n.set(i,[a])):s>=r.length?(a=new Af,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function bg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new me};break;case"SpotLight":e={position:new B,direction:new B,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Mg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Sg=0;function wg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Tg(n){let t=new bg,e=Mg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Ce,a=new Ce;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,x=0,b=0,v=0,T=0,S=0,C=0;c.sort(wg);for(let w=0,M=c.length;w<M;w++){let P=c[w],z=P.color,D=P.intensity,V=P.distance,it=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*D,f+=z.g*D,u+=z.b*D;else if(P.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(P.sh.coefficients[K],D);C++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let st=P.shadow,q=e.get(P);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=it,i.directionalShadowMatrix[d]=P.shadow.matrix,x++}i.directional[d]=K,d++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(z).multiplyScalar(D),K.distance=V,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[_]=K;let st=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,st.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[_]=st.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=it,v++}_++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(z).multiplyScalar(D),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=K,m++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let st=P.shadow,q=e.get(P);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,q.shadowCameraNear=st.camera.near,q.shadowCameraFar=st.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=it,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=K,g++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(D),K.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[p]=K,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=C,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=C,i.version=Sg++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let b=c[p];if(b.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(b.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Ef(n){let t=new Tg(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ag(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ef(n),t.set(s,[o])):r>=a.length?(o=new Ef(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var oc=class extends Js{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lc=class extends Js{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rg(n,t,e){let i=new Ba,s=new Ot,r=new Ot,a=new Ue,o=new oc({depthPacking:Dd}),l=new lc,c={},h=e.maxTextureSize,f={[Fi]:cn,[cn]:Fi,[Ve]:Ve},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Eg,fragmentShader:Cg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uf;let p=this.type;this.render=function(S,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),z=n.state;z.setBlending(ti),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=p!==di&&this.type===di,V=p===di&&this.type!==di;for(let it=0,K=S.length;it<K;it++){let st=S[it],q=st.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let gt=q.getFrameExtents();if(s.multiply(gt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,q.mapSize.y=r.y)),q.map===null||D===!0||V===!0){let Mt=this.type!==di?{minFilter:ke,magFilter:ke}:{};q.map!==null&&q.map.dispose(),q.map=new hn(s.x,s.y,Mt),q.map.texture.name=st.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let bt=q.getViewportCount();for(let Mt=0;Mt<bt;Mt++){let vt=q.getViewport(Mt);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),z.viewport(a),q.updateMatrices(st,Mt),i=q.getFrustum(),v(C,R,q.camera,st,this.type)}q.isPointLightShadow!==!0&&this.type===di&&x(q,R),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,P)};function x(S,C){let R=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(C,null,R,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(C,null,R,d,_,null)}function b(S,C,R,w){let M=null,P=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let z=M.uuid,D=C.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let it=V[D];it===void 0&&(it=M.clone(),V[D]=it,C.addEventListener("dispose",T)),M=it}if(M.visible=C.visible,M.wireframe=C.wireframe,w===di?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=R}return M}function v(S,C,R,w,M){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===di)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let D=t.update(S),V=S.material;if(Array.isArray(V)){let it=D.groups;for(let K=0,st=it.length;K<st;K++){let q=it[K],gt=V[q.materialIndex];if(gt&&gt.visible){let bt=b(S,gt,w,M);S.onBeforeShadow(n,S,C,R,D,bt,q),n.renderBufferDirect(R,null,D,bt,S,q),S.onAfterShadow(n,S,C,R,D,bt,q)}}}else if(V.visible){let it=b(S,V,w,M);S.onBeforeShadow(n,S,C,R,D,it,null),n.renderBufferDirect(R,null,D,it,S,null),S.onAfterShadow(n,S,C,R,D,it,null)}}let z=S.children;for(let D=0,V=z.length;D<V;D++)v(z[D],C,R,w,M)}function T(S){S.target.removeEventListener("dispose",T);for(let R in c){let w=c[R],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Pg={[fl]:ul,[dl]:gl,[pl]:_l,[Ws]:ml,[ul]:fl,[gl]:dl,[_l]:pl,[ml]:Ws};function Ig(n,t){function e(){let U=!1,xt=new Ue,Q=null,lt=new Ue(0,0,0,0);return{setMask:function(ut){Q!==ut&&!U&&(n.colorMask(ut,ut,ut,ut),Q=ut)},setLocked:function(ut){U=ut},setClear:function(ut,_t,Jt,we,Be){Be===!0&&(ut*=we,_t*=we,Jt*=we),xt.set(ut,_t,Jt,we),lt.equals(xt)===!1&&(n.clearColor(ut,_t,Jt,we),lt.copy(xt))},reset:function(){U=!1,Q=null,lt.set(-1,0,0,0)}}}function i(){let U=!1,xt=!1,Q=null,lt=null,ut=null;return{setReversed:function(_t){if(xt!==_t){let Jt=t.get("EXT_clip_control");xt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let we=ut;ut=null,this.setClear(we)}xt=_t},getReversed:function(){return xt},setTest:function(_t){_t?ft(n.DEPTH_TEST):N(n.DEPTH_TEST)},setMask:function(_t){Q!==_t&&!U&&(n.depthMask(_t),Q=_t)},setFunc:function(_t){if(xt&&(_t=Pg[_t]),lt!==_t){switch(_t){case fl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case pl:n.depthFunc(n.EQUAL);break;case ml:n.depthFunc(n.GEQUAL);break;case gl:n.depthFunc(n.GREATER);break;case _l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=_t}},setLocked:function(_t){U=_t},setClear:function(_t){ut!==_t&&(xt&&(_t=1-_t),n.clearDepth(_t),ut=_t)},reset:function(){U=!1,Q=null,lt=null,ut=null,xt=!1}}}function s(){let U=!1,xt=null,Q=null,lt=null,ut=null,_t=null,Jt=null,we=null,Be=null;return{setTest:function(ge){U||(ge?ft(n.STENCIL_TEST):N(n.STENCIL_TEST))},setMask:function(ge){xt!==ge&&!U&&(n.stencilMask(ge),xt=ge)},setFunc:function(ge,_n,ai){(Q!==ge||lt!==_n||ut!==ai)&&(n.stencilFunc(ge,_n,ai),Q=ge,lt=_n,ut=ai)},setOp:function(ge,_n,ai){(_t!==ge||Jt!==_n||we!==ai)&&(n.stencilOp(ge,_n,ai),_t=ge,Jt=_n,we=ai)},setLocked:function(ge){U=ge},setClear:function(ge){Be!==ge&&(n.clearStencil(ge),Be=ge)},reset:function(){U=!1,xt=null,Q=null,lt=null,ut=null,_t=null,Jt=null,we=null,Be=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,b=null,v=null,T=null,S=null,C=new me(0,0,0),R=0,w=!1,M=null,P=null,z=null,D=null,V=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,st=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(q)[1]),K=st>=1):q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),K=st>=2);let gt=null,bt={},Mt=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),Dt=new Ue().fromArray(Mt),J=new Ue().fromArray(vt);function ht(U,xt,Q,lt){let ut=new Uint8Array(4),_t=n.createTexture();n.bindTexture(U,_t),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<Q;Jt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(xt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return _t}let Pt={};Pt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(n.DEPTH_TEST),a.setFunc(Ws),Qt(!1),te(Rh),ft(n.CULL_FACE),I(ti);function ft(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function N(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function F(U,xt){return f[U]!==xt?(n.bindFramebuffer(U,xt),f[U]=xt,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function ct(U,xt){let Q=d,lt=!1;if(U){Q=u.get(xt),Q===void 0&&(Q=[],u.set(xt,Q));let ut=U.textures;if(Q.length!==ut.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Jt=ut.length;_t<Jt;_t++)Q[_t]=n.COLOR_ATTACHMENT0+_t;Q.length=ut.length,lt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,lt=!0);lt&&n.drawBuffers(Q)}function pt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let At={[is]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[ad]:n.FUNC_REVERSE_SUBTRACT};At[od]=n.MIN,At[ld]=n.MAX;let St={[cd]:n.ZERO,[hd]:n.ONE,[fd]:n.SRC_COLOR,[cl]:n.SRC_ALPHA,[_d]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[dd]:n.DST_ALPHA,[ud]:n.ONE_MINUS_SRC_COLOR,[hl]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[pd]:n.ONE_MINUS_DST_ALPHA,[vd]:n.CONSTANT_COLOR,[xd]:n.ONE_MINUS_CONSTANT_COLOR,[yd]:n.CONSTANT_ALPHA,[bd]:n.ONE_MINUS_CONSTANT_ALPHA};function I(U,xt,Q,lt,ut,_t,Jt,we,Be,ge){if(U===ti){_===!0&&(N(n.BLEND),_=!1);return}if(_===!1&&(ft(n.BLEND),_=!0),U!==sd){if(U!==m||ge!==w){if((p!==is||v!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,v=is),ge)switch(U){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,b=null,T=null,S=null,C.set(0,0,0),R=0,m=U,w=ge}return}ut=ut||xt,_t=_t||Q,Jt=Jt||lt,(xt!==p||ut!==v)&&(n.blendEquationSeparate(At[xt],At[ut]),p=xt,v=ut),(Q!==x||lt!==b||_t!==T||Jt!==S)&&(n.blendFuncSeparate(St[Q],St[lt],St[_t],St[Jt]),x=Q,b=lt,T=_t,S=Jt),(we.equals(C)===!1||Be!==R)&&(n.blendColor(we.r,we.g,we.b,Be),C.copy(we),R=Be),m=U,w=!1}function oe(U,xt){U.side===Ve?N(n.CULL_FACE):ft(n.CULL_FACE);let Q=U.side===cn;xt&&(Q=!Q),Qt(Q),U.blending===zs&&U.transparent===!1?I(ti):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let lt=U.stencilWrite;o.setTest(lt),lt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),de(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):N(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function te(U){U!==ed?(ft(n.CULL_FACE),U!==P&&(U===Rh?n.cullFace(n.BACK):U===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):N(n.CULL_FACE),P=U}function Gt(U){U!==z&&(K&&n.lineWidth(U),z=U)}function de(U,xt,Q){U?(ft(n.POLYGON_OFFSET_FILL),(D!==xt||V!==Q)&&(n.polygonOffset(xt,Q),D=xt,V=Q)):N(n.POLYGON_OFFSET_FILL)}function nt(U){U?ft(n.SCISSOR_TEST):N(n.SCISSOR_TEST)}function E(U){U===void 0&&(U=n.TEXTURE0+it-1),gt!==U&&(n.activeTexture(U),gt=U)}function y(U,xt,Q){Q===void 0&&(gt===null?Q=n.TEXTURE0+it-1:Q=gt);let lt=bt[Q];lt===void 0&&(lt={type:void 0,texture:void 0},bt[Q]=lt),(lt.type!==U||lt.texture!==xt)&&(gt!==Q&&(n.activeTexture(Q),gt=Q),n.bindTexture(U,xt||Pt[U]),lt.type=U,lt.texture=xt)}function L(){let U=bt[gt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Zt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(U){Dt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Dt.copy(U))}function Rt(U){J.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Yt(U,xt){let Q=c.get(xt);Q===void 0&&(Q=new WeakMap,c.set(xt,Q));let lt=Q.get(U);lt===void 0&&(lt=n.getUniformBlockIndex(xt,U.name),Q.set(U,lt))}function Ft(U,xt){let lt=c.get(xt).get(U);l.get(xt)!==lt&&(n.uniformBlockBinding(xt,lt,U.__bindingPointIndex),l.set(xt,lt))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},gt=null,bt={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,b=null,v=null,T=null,S=null,C=new me(0,0,0),R=0,w=!1,M=null,P=null,z=null,D=null,V=null,Dt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:N,bindFramebuffer:F,drawBuffers:ct,useProgram:pt,setBlending:I,setMaterial:oe,setFlipSided:Qt,setCullFace:te,setLineWidth:Gt,setPolygonOffset:de,setScissorTest:nt,activeTexture:E,bindTexture:y,unbindTexture:L,compressedTexImage2D:G,compressedTexImage3D:j,texImage2D:wt,texImage3D:Zt,updateUBOMapping:Yt,uniformBlockBinding:Ft,texStorage2D:qt,texStorage3D:mt,texSubImage2D:et,texSubImage3D:Et,compressedTexSubImage2D:dt,compressedTexSubImage3D:Tt,scissor:Kt,viewport:Rt,reset:pe}}function Cf(n,t,e,i){let s=Lg(i);switch(e){case zf:return n*t;case Hf:return n*t;case Gf:return n*t*2;case Ja:return n*t/s.components*s.byteLength;case Dc:return n*t/s.components*s.byteLength;case Wf:return n*t*2/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case Vf:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case Nc:return n*t*4/s.components*s.byteLength;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ml:case wl:return Math.max(n,16)*Math.max(t,8)/4;case bl:case Sl:return Math.max(n,8)*Math.max(t,8)/2;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Hl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xf:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(n){switch(n){case Hn:case Of:return{byteLength:1,components:1};case Er:case Bf:case us:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case vi:case Pc:case Vn:return{byteLength:4,components:1};case kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Dg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return d?new OffscreenCanvas(E,y):Ia("canvas")}function _(E,y,L){let G=1,j=nt(E);if((j.width>L||j.height>L)&&(G=L/Math.max(j.width,j.height)),G<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let et=Math.floor(G*j.width),Et=Math.floor(G*j.height);f===void 0&&(f=g(et,Et));let dt=y?g(et,Et):f;return dt.width=et,dt.height=Et,dt.getContext("2d").drawImage(E,0,0,et,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+et+"x"+Et+")."),dt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,y,L,G,j=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let et=y;if(y===n.RED&&(L===n.FLOAT&&(et=n.R32F),L===n.HALF_FLOAT&&(et=n.R16F),L===n.UNSIGNED_BYTE&&(et=n.R8)),y===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(et=n.R8UI),L===n.UNSIGNED_SHORT&&(et=n.R16UI),L===n.UNSIGNED_INT&&(et=n.R32UI),L===n.BYTE&&(et=n.R8I),L===n.SHORT&&(et=n.R16I),L===n.INT&&(et=n.R32I)),y===n.RG&&(L===n.FLOAT&&(et=n.RG32F),L===n.HALF_FLOAT&&(et=n.RG16F),L===n.UNSIGNED_BYTE&&(et=n.RG8)),y===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(et=n.RG8UI),L===n.UNSIGNED_SHORT&&(et=n.RG16UI),L===n.UNSIGNED_INT&&(et=n.RG32UI),L===n.BYTE&&(et=n.RG8I),L===n.SHORT&&(et=n.RG16I),L===n.INT&&(et=n.RG32I)),y===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(et=n.RGB8UI),L===n.UNSIGNED_SHORT&&(et=n.RGB16UI),L===n.UNSIGNED_INT&&(et=n.RGB32UI),L===n.BYTE&&(et=n.RGB8I),L===n.SHORT&&(et=n.RGB16I),L===n.INT&&(et=n.RGB32I)),y===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),L===n.UNSIGNED_INT&&(et=n.RGBA32UI),L===n.BYTE&&(et=n.RGBA8I),L===n.SHORT&&(et=n.RGBA16I),L===n.INT&&(et=n.RGBA32I)),y===n.RGB&&L===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),y===n.RGBA){let Et=j?$a:ce.getTransfer(G);L===n.FLOAT&&(et=n.RGBA32F),L===n.HALF_FLOAT&&(et=n.RGBA16F),L===n.UNSIGNED_BYTE&&(et=Et===Te?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(E,y){let L;return E?y===null||y===vi||y===Ys?L=n.DEPTH24_STENCIL8:y===Vn?L=n.DEPTH32F_STENCIL8:y===Er&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===vi||y===Ys?L=n.DEPTH_COMPONENT24:y===Vn?L=n.DEPTH_COMPONENT32F:y===Er&&(L=n.DEPTH_COMPONENT16),L}function T(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ke&&E.minFilter!==Qn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function S(E){let y=E.target;y.removeEventListener("dispose",S),R(y),y.isVideoTexture&&h.delete(y)}function C(E){let y=E.target;y.removeEventListener("dispose",C),M(y)}function R(E){let y=i.get(E);if(y.__webglInit===void 0)return;let L=E.source,G=u.get(L);if(G){let j=G[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(E),Object.keys(G).length===0&&u.delete(L)}i.remove(E)}function w(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let L=E.source,G=u.get(L);delete G[y.__cacheKey],a.memory.textures--}function M(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let j=0;j<y.__webglFramebuffer[G].length;j++)n.deleteFramebuffer(y.__webglFramebuffer[G][j]);else n.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)n.deleteFramebuffer(y.__webglFramebuffer[G]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let L=E.textures;for(let G=0,j=L.length;G<j;G++){let et=i.get(L[G]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),a.memory.textures--),i.remove(L[G])}i.remove(E)}let P=0;function z(){P=0}function D(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function V(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function it(E,y){let L=i.get(E);if(E.isVideoTexture&&Gt(E),E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){let G=E.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(L,E,y);return}}e.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+y)}function K(E,y){let L=i.get(E);if(E.version>0&&L.__version!==E.version){J(L,E,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+y)}function st(E,y){let L=i.get(E);if(E.version>0&&L.__version!==E.version){J(L,E,y);return}e.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+y)}function q(E,y){let L=i.get(E);if(E.version>0&&L.__version!==E.version){ht(L,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+y)}let gt={[Ar]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[yl]:n.MIRRORED_REPEAT},bt={[ke]:n.NEAREST,[Id]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Po]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},Mt={[Fd]:n.NEVER,[Hd]:n.ALWAYS,[Od]:n.LESS,[qf]:n.LEQUAL,[Bd]:n.EQUAL,[Vd]:n.GEQUAL,[kd]:n.GREATER,[zd]:n.NOTEQUAL};function vt(E,y){if(y.type===Vn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Qn||y.magFilter===Po||y.magFilter===jr||y.magFilter===mi||y.minFilter===Qn||y.minFilter===Po||y.minFilter===jr||y.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,gt[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,gt[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,gt[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,bt[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,bt[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ke||y.minFilter!==jr&&y.minFilter!==mi||y.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Dt(E,y){let L=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",S));let G=y.source,j=u.get(G);j===void 0&&(j={},u.set(G,j));let et=V(y);if(et!==E.__cacheKey){j[et]===void 0&&(j[et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,L=!0),j[et].usedTimes++;let Et=j[E.__cacheKey];Et!==void 0&&(j[E.__cacheKey].usedTimes--,Et.usedTimes===0&&w(y)),E.__cacheKey=et,E.__webglTexture=j[et].texture}return L}function J(E,y,L){let G=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(G=n.TEXTURE_3D);let j=Dt(E,y),et=y.source;e.bindTexture(G,E.__webglTexture,n.TEXTURE0+L);let Et=i.get(et);if(et.version!==Et.__version||j===!0){e.activeTexture(n.TEXTURE0+L);let dt=ce.getPrimaries(ce.workingColorSpace),Tt=y.colorSpace===$n?null:ce.getPrimaries(y.colorSpace),qt=y.colorSpace===$n||dt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let mt=_(y.image,!1,s.maxTextureSize);mt=de(y,mt);let wt=r.convert(y.format,y.colorSpace),Zt=r.convert(y.type),Kt=b(y.internalFormat,wt,Zt,y.colorSpace,y.isVideoTexture);vt(G,y);let Rt,Yt=y.mipmaps,Ft=y.isVideoTexture!==!0,pe=Et.__version===void 0||j===!0,U=et.dataReady,xt=T(y,mt);if(y.isDepthTexture)Kt=v(y.format===Zs,y.type),pe&&(Ft?e.texStorage2D(n.TEXTURE_2D,1,Kt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Kt,mt.width,mt.height,0,wt,Zt,null));else if(y.isDataTexture)if(Yt.length>0){Ft&&pe&&e.texStorage2D(n.TEXTURE_2D,xt,Kt,Yt[0].width,Yt[0].height);for(let Q=0,lt=Yt.length;Q<lt;Q++)Rt=Yt[Q],Ft?U&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,wt,Zt,Rt.data):e.texImage2D(n.TEXTURE_2D,Q,Kt,Rt.width,Rt.height,0,wt,Zt,Rt.data);y.generateMipmaps=!1}else Ft?(pe&&e.texStorage2D(n.TEXTURE_2D,xt,Kt,mt.width,mt.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,wt,Zt,mt.data)):e.texImage2D(n.TEXTURE_2D,0,Kt,mt.width,mt.height,0,wt,Zt,mt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ft&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Kt,Yt[0].width,Yt[0].height,mt.depth);for(let Q=0,lt=Yt.length;Q<lt;Q++)if(Rt=Yt[Q],y.format!==En)if(wt!==null)if(Ft){if(U)if(y.layerUpdates.size>0){let ut=Cf(Rt.width,Rt.height,y.format,y.type);for(let _t of y.layerUpdates){let Jt=Rt.data.subarray(_t*ut/Rt.data.BYTES_PER_ELEMENT,(_t+1)*ut/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,_t,Rt.width,Rt.height,1,wt,Jt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Rt.width,Rt.height,mt.depth,wt,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Kt,Rt.width,Rt.height,mt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Rt.width,Rt.height,mt.depth,wt,Zt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,Kt,Rt.width,Rt.height,mt.depth,0,wt,Zt,Rt.data)}else{Ft&&pe&&e.texStorage2D(n.TEXTURE_2D,xt,Kt,Yt[0].width,Yt[0].height);for(let Q=0,lt=Yt.length;Q<lt;Q++)Rt=Yt[Q],y.format!==En?wt!==null?Ft?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,wt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,Kt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?U&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,wt,Zt,Rt.data):e.texImage2D(n.TEXTURE_2D,Q,Kt,Rt.width,Rt.height,0,wt,Zt,Rt.data)}else if(y.isDataArrayTexture)if(Ft){if(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Kt,mt.width,mt.height,mt.depth),U)if(y.layerUpdates.size>0){let Q=Cf(mt.width,mt.height,y.format,y.type);for(let lt of y.layerUpdates){let ut=mt.data.subarray(lt*Q/mt.data.BYTES_PER_ELEMENT,(lt+1)*Q/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,wt,Zt,ut)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,wt,Zt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Kt,mt.width,mt.height,mt.depth,0,wt,Zt,mt.data);else if(y.isData3DTexture)Ft?(pe&&e.texStorage3D(n.TEXTURE_3D,xt,Kt,mt.width,mt.height,mt.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,wt,Zt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Kt,mt.width,mt.height,mt.depth,0,wt,Zt,mt.data);else if(y.isFramebufferTexture){if(pe)if(Ft)e.texStorage2D(n.TEXTURE_2D,xt,Kt,mt.width,mt.height);else{let Q=mt.width,lt=mt.height;for(let ut=0;ut<xt;ut++)e.texImage2D(n.TEXTURE_2D,ut,Kt,Q,lt,0,wt,Zt,null),Q>>=1,lt>>=1}}else if(Yt.length>0){if(Ft&&pe){let Q=nt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,xt,Kt,Q.width,Q.height)}for(let Q=0,lt=Yt.length;Q<lt;Q++)Rt=Yt[Q],Ft?U&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,wt,Zt,Rt):e.texImage2D(n.TEXTURE_2D,Q,Kt,wt,Zt,Rt);y.generateMipmaps=!1}else if(Ft){if(pe){let Q=nt(mt);e.texStorage2D(n.TEXTURE_2D,xt,Kt,Q.width,Q.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Zt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Kt,wt,Zt,mt);m(y)&&p(G),Et.__version=et.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ht(E,y,L){if(y.image.length!==6)return;let G=Dt(E,y),j=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+L);let et=i.get(j);if(j.version!==et.__version||G===!0){e.activeTexture(n.TEXTURE0+L);let Et=ce.getPrimaries(ce.workingColorSpace),dt=y.colorSpace===$n?null:ce.getPrimaries(y.colorSpace),Tt=y.colorSpace===$n||Et===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let qt=y.isCompressedTexture||y.image[0].isCompressedTexture,mt=y.image[0]&&y.image[0].isDataTexture,wt=[];for(let lt=0;lt<6;lt++)!qt&&!mt?wt[lt]=_(y.image[lt],!0,s.maxCubemapSize):wt[lt]=mt?y.image[lt].image:y.image[lt],wt[lt]=de(y,wt[lt]);let Zt=wt[0],Kt=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),Yt=b(y.internalFormat,Kt,Rt,y.colorSpace),Ft=y.isVideoTexture!==!0,pe=et.__version===void 0||G===!0,U=j.dataReady,xt=T(y,Zt);vt(n.TEXTURE_CUBE_MAP,y);let Q;if(qt){Ft&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Yt,Zt.width,Zt.height);for(let lt=0;lt<6;lt++){Q=wt[lt].mipmaps;for(let ut=0;ut<Q.length;ut++){let _t=Q[ut];y.format!==En?Kt!==null?Ft?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut,0,0,_t.width,_t.height,Kt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut,Yt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut,0,0,_t.width,_t.height,Kt,Rt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut,Yt,_t.width,_t.height,0,Kt,Rt,_t.data)}}}else{if(Q=y.mipmaps,Ft&&pe){Q.length>0&&xt++;let lt=nt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Yt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){Ft?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,wt[lt].width,wt[lt].height,Kt,Rt,wt[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Yt,wt[lt].width,wt[lt].height,0,Kt,Rt,wt[lt].data);for(let ut=0;ut<Q.length;ut++){let Jt=Q[ut].image[lt].image;Ft?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut+1,0,0,Jt.width,Jt.height,Kt,Rt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut+1,Yt,Jt.width,Jt.height,0,Kt,Rt,Jt.data)}}else{Ft?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Kt,Rt,wt[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Yt,Kt,Rt,wt[lt]);for(let ut=0;ut<Q.length;ut++){let _t=Q[ut];Ft?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut+1,0,0,Kt,Rt,_t.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut+1,Yt,Kt,Rt,_t.image[lt])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),et.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Pt(E,y,L,G,j,et){let Et=r.convert(L.format,L.colorSpace),dt=r.convert(L.type),Tt=b(L.internalFormat,Et,dt,L.colorSpace),qt=i.get(y),mt=i.get(L);if(mt.__renderTarget=y,!qt.__hasExternalTextures){let wt=Math.max(1,y.width>>et),Zt=Math.max(1,y.height>>et);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,et,Tt,wt,Zt,y.depth,0,Et,dt,null):e.texImage2D(j,et,Tt,wt,Zt,0,Et,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),te(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,j,mt.__webglTexture,0,Qt(y)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,j,mt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(E,y,L){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let G=y.depthTexture,j=G&&G.isDepthTexture?G.type:null,et=v(y.stencilBuffer,j),Et=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=Qt(y);te(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,et,y.width,y.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,et,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,et,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,E)}else{let G=y.textures;for(let j=0;j<G.length;j++){let et=G[j],Et=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),Tt=b(et.internalFormat,Et,dt,et.colorSpace),qt=Qt(y);L&&te(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Tt,y.width,y.height):te(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,Tt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function N(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(y.depthTexture);G.__renderTarget=y,(!G.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),it(y.depthTexture,0);let j=G.__webglTexture,et=Qt(y);if(y.depthTexture.format===Vs)te(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(y.depthTexture.format===Zs)te(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function F(E){let y=i.get(E),L=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let G=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),G){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,G.removeEventListener("dispose",j)};G.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=G}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");N(y.__webglFramebuffer,E)}else if(L){y.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[G]),y.__webglDepthbuffer[G]===void 0)y.__webglDepthbuffer[G]=n.createRenderbuffer(),ft(y.__webglDepthbuffer[G],E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ft(y.__webglDepthbuffer,E,!1);else{let G=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(E,y,L){let G=i.get(E);y!==void 0&&Pt(G.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&F(E)}function pt(E){let y=E.texture,L=i.get(E),G=i.get(y);E.addEventListener("dispose",C);let j=E.textures,et=E.isWebGLCubeRenderTarget===!0,Et=j.length>1;if(Et||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=y.version,a.memory.textures++),et){L.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0){L.__webglFramebuffer[dt]=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)L.__webglFramebuffer[dt][Tt]=n.createFramebuffer()}else L.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){L.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)L.__webglFramebuffer[dt]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(Et)for(let dt=0,Tt=j.length;dt<Tt;dt++){let qt=i.get(j[dt]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&te(E)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let dt=0;dt<j.length;dt++){let Tt=j[dt];L.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[dt]);let qt=r.convert(Tt.format,Tt.colorSpace),mt=r.convert(Tt.type),wt=b(Tt.internalFormat,qt,mt,Tt.colorSpace,E.isXRRenderTarget===!0),Zt=Qt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,wt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,L.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(L.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),vt(n.TEXTURE_CUBE_MAP,y);for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)Pt(L.__webglFramebuffer[dt][Tt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt);else Pt(L.__webglFramebuffer[dt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let dt=0,Tt=j.length;dt<Tt;dt++){let qt=j[dt],mt=i.get(qt);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),vt(n.TEXTURE_2D,qt),Pt(L.__webglFramebuffer,E,qt,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),m(qt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,G.__webglTexture),vt(dt,y),y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)Pt(L.__webglFramebuffer[Tt],E,y,n.COLOR_ATTACHMENT0,dt,Tt);else Pt(L.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,dt,0);m(y)&&p(dt),e.unbindTexture()}E.depthBuffer&&F(E)}function At(E){let y=E.textures;for(let L=0,G=y.length;L<G;L++){let j=y[L];if(m(j)){let et=x(E),Et=i.get(j).__webglTexture;e.bindTexture(et,Et),p(et),e.unbindTexture()}}}let St=[],I=[];function oe(E){if(E.samples>0){if(te(E)===!1){let y=E.textures,L=E.width,G=E.height,j=n.COLOR_BUFFER_BIT,et=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(E),dt=y.length>1;if(dt)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let qt=i.get(y[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qt,0)}n.blitFramebuffer(0,0,L,G,0,0,L,G,j,n.NEAREST),l===!0&&(St.length=0,I.length=0,St.push(n.COLOR_ATTACHMENT0+Tt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(St.push(et),I.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let qt=i.get(y[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Qt(E){return Math.min(s.maxSamples,E.samples)}function te(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Gt(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function de(E,y){let L=E.colorSpace,G=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||L!==Vi&&L!==$n&&(ce.getTransfer(L)===Te?(G!==En||j!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),y}function nt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=z,this.setTexture2D=it,this.setTexture2DArray=K,this.setTexture3D=st,this.setTextureCube=q,this.rebindTextures=ct,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=te}function Ug(n,t){function e(i,s=$n){let r,a=ce.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Of)return n.BYTE;if(i===Bf)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===us)return n.HALF_FLOAT;if(i===zf)return n.ALPHA;if(i===Vf)return n.RGB;if(i===En)return n.RGBA;if(i===Hf)return n.LUMINANCE;if(i===Gf)return n.LUMINANCE_ALPHA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===Ja)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===Wf)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===wa||i===Ta||i===Aa||i===Ea)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===Ml||i===Sl||i===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===Al||i===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tl||i===Al)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===El)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cl||i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ca||i===Hl||i===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ca)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xf||i===Wl||i===Xl||i===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var cc=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},jn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new en({vertexShader:Fg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,_=new hc,m=e.getContextAttributes(),p=null,x=null,b=[],v=[],T=new Ot,S=null,C=new mn;C.viewport=new Ue;let R=new mn;R.viewport=new Ue;let w=[C,R],M=new cc,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ht=b[J];return ht===void 0&&(ht=new Mr,b[J]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(J){let ht=b[J];return ht===void 0&&(ht=new Mr,b[J]=ht),ht.getGripSpace()},this.getHand=function(J){let ht=b[J];return ht===void 0&&(ht=new Mr,b[J]=ht),ht.getHandSpace()};function D(J){let ht=v.indexOf(J.inputSource);if(ht===-1)return;let Pt=b[ht];Pt!==void 0&&(Pt.update(J.inputSource,J.frame,c||a),Pt.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",it);for(let J=0;J<b.length;J++){let ht=v[J];ht!==null&&(v[J]=null,b[J].disconnect(ht))}P=null,z=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,x=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new hn(d.framebufferWidth,d.framebufferHeight,{format:En,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,Pt=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?Zs:Vs,Pt=m.stencil?Ys:vi);let N={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(N),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new hn(u.textureWidth,u.textureHeight,{format:En,type:Hn,depthTexture:new Qs(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function it(J){for(let ht=0;ht<J.removed.length;ht++){let Pt=J.removed[ht],ft=v.indexOf(Pt);ft>=0&&(v[ft]=null,b[ft].disconnect(Pt))}for(let ht=0;ht<J.added.length;ht++){let Pt=J.added[ht],ft=v.indexOf(Pt);if(ft===-1){for(let F=0;F<b.length;F++)if(F>=v.length){v.push(Pt),ft=F;break}else if(v[F]===null){v[F]=Pt,ft=F;break}if(ft===-1)break}let N=b[ft];N&&N.connect(Pt)}}let K=new B,st=new B;function q(J,ht,Pt){K.setFromMatrixPosition(ht.matrixWorld),st.setFromMatrixPosition(Pt.matrixWorld);let ft=K.distanceTo(st),N=ht.projectionMatrix.elements,F=Pt.projectionMatrix.elements,ct=N[14]/(N[10]-1),pt=N[14]/(N[10]+1),At=(N[9]+1)/N[5],St=(N[9]-1)/N[5],I=(N[8]-1)/N[0],oe=(F[8]+1)/F[0],Qt=ct*I,te=ct*oe,Gt=ft/(-I+oe),de=Gt*-I;if(ht.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(de),J.translateZ(Gt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),N[10]===-1)J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let nt=ct+Gt,E=pt+Gt,y=Qt-de,L=te+(ft-de),G=At*pt/E*nt,j=St*pt/E*nt;J.projectionMatrix.makePerspective(y,L,G,j,nt,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function gt(J,ht){ht===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ht.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ht=J.near,Pt=J.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(Pt=_.depthFar)),M.near=R.near=C.near=ht,M.far=R.far=C.far=Pt,(P!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,z=M.far),C.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,M.layers.mask=C.layers.mask|R.layers.mask;let ft=J.parent,N=M.cameras;gt(M,ft);for(let F=0;F<N.length;F++)gt(N[F],ft);N.length===2?q(M,C,R):M.projectionMatrix.copy(C.projectionMatrix),bt(J,M,ft)};function bt(J,ht,Pt){Pt===null?J.matrix.copy(ht.matrixWorld):(J.matrix.copy(Pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ht.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Zl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Mt=null;function vt(J,ht){if(h=ht.getViewerPose(c||a),g=ht,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ft=!1;Pt.length!==M.cameras.length&&(M.cameras.length=0,ft=!0);for(let F=0;F<Pt.length;F++){let ct=Pt[F],pt=null;if(d!==null)pt=d.getViewport(ct);else{let St=f.getViewSubImage(u,ct);pt=St.viewport,F===0&&(t.setRenderTargetTextures(x,St.colorTexture,u.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(x))}let At=w[F];At===void 0&&(At=new mn,At.layers.enable(F),At.viewport=new Ue,w[F]=At),At.matrix.fromArray(ct.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(ct.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(pt.x,pt.y,pt.width,pt.height),F===0&&(M.matrix.copy(At.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ft===!0&&M.cameras.push(At)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")){let F=f.getDepthInformation(Pt[0]);F&&F.isValid&&F.texture&&_.init(t,F,s.renderState)}}for(let Pt=0;Pt<b.length;Pt++){let ft=v[Pt],N=b[Pt];ft!==null&&N!==void 0&&N.update(ft,ht,c||a)}Mt&&Mt(J,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Dt=new $f;Dt.setAnimationLoop(vt),this.setAnimationLoop=function(J){Mt=J},this.dispose=function(){}}},es=new xi,Bg=new Ce;function kg(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Jf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),b=x.envMap,v=x.envMapRotation;b&&(m.envMap.value=b,es.copy(v),es.x*=-1,es.y*=-1,es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(es)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zg(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){let v=b.program;i.uniformBlockBinding(x,v)}function c(x,b){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(x,T);let S=t.render.frame;r[x.id]!==S&&(u(x),r[x.id]=S)}function h(x){let b=f();x.__bindingPointIndex=b;let v=n.createBuffer(),T=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let b=s[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,C=v.length;S<C;S++){let R=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,M=R.length;w<M;w++){let P=R[w];if(d(P,S,w,T)===!0){let z=P.__offset,D=Array.isArray(P.value)?P.value:[P.value],V=0;for(let it=0;it<D.length;it++){let K=D[it],st=_(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,z+V,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,V),V+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,b,v,T){let S=x.value,C=b+"_"+v;if(T[C]===void 0)return typeof S=="number"||typeof S=="boolean"?T[C]=S:T[C]=S.clone(),!0;{let R=T[C];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[C]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(x){let b=x.uniforms,v=0,T=16;for(let C=0,R=b.length;C<R;C++){let w=Array.isArray(b[C])?b[C]:[b[C]];for(let M=0,P=w.length;M<P;M++){let z=w[M],D=Array.isArray(z.value)?z.value:[z.value];for(let V=0,it=D.length;V<it;V++){let K=D[V],st=_(K),q=v%T,gt=q%st.boundary,bt=q+gt;v+=gt,bt!==0&&T-bt<st.storage&&(v+=T-bt),z.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=st.storage}}}let S=v%T;return S>0&&(v+=T-S),x.__size=v,x.__cache={},this}function _(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){let b=x.target;b.removeEventListener("dispose",m);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var js=class{constructor(t={}){let{canvas:e=Wd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=Ni,this.toneMappingExposure=1;let v=this,T=!1,S=0,C=0,R=null,w=-1,M=null,P=new Ue,z=new Ue,D=null,V=new me(0),it=0,K=e.width,st=e.height,q=1,gt=null,bt=null,Mt=new Ue(0,0,K,st),vt=new Ue(0,0,K,st),Dt=!1,J=new Ba,ht=!1,Pt=!1,ft=new Ce,N=new Ce,F=new B,ct=new Ue,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function St(){return R===null?q:1}let I=i;function oe(A,O){return e.getContext(A,O)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",_t,!1),I===null){let O="webgl2";if(I=oe(O,A),I===null)throw oe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qt,te,Gt,de,nt,E,y,L,G,j,et,Et,dt,Tt,qt,mt,wt,Zt,Kt,Rt,Yt,Ft,pe,U;function xt(){Qt=new n1(I),Qt.init(),Ft=new Ug(I,Qt),te=new Jm(I,Qt,t,Ft),Gt=new Ig(I,Qt),te.reverseDepthBuffer&&u&&Gt.buffers.depth.setReversed(!0),de=new r1(I),nt=new vg,E=new Dg(I,Qt,Gt,nt,te,Ft,de),y=new Qm(v),L=new e1(v),G=new u0(I),pe=new Zm(I,G),j=new i1(I,G,de,pe),et=new o1(I,j,G,de),Kt=new a1(I,te,E),mt=new $m(nt),Et=new _g(v,y,L,Qt,te,pe,mt),dt=new kg(v,nt),Tt=new yg,qt=new Ag(Qt),Zt=new Ym(v,y,L,Gt,et,d,l),wt=new Rg(v,et,te),U=new zg(I,de,te,Gt),Rt=new Km(I,Qt,de),Yt=new s1(I,Qt,de),de.programs=Et.programs,v.capabilities=te,v.extensions=Qt,v.properties=nt,v.renderLists=Tt,v.shadowMap=wt,v.state=Gt,v.info=de}xt();let Q=new fc(v,I);this.xr=Q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(K,st,!1))},this.getSize=function(A){return A.set(K,st)},this.setSize=function(A,O,Y=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,st=O,e.width=Math.floor(A*q),e.height=Math.floor(O*q),Y===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(K*q,st*q).floor()},this.setDrawingBufferSize=function(A,O,Y){K=A,st=O,q=Y,e.width=Math.floor(A*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Mt)},this.setViewport=function(A,O,Y,Z){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,O,Y,Z),Gt.viewport(P.copy(Mt).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(vt)},this.setScissor=function(A,O,Y,Z){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,O,Y,Z),Gt.scissor(z.copy(vt).multiplyScalar(q).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){Gt.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){gt=A},this.setTransparentSort=function(A){bt=A},this.getClearColor=function(A){return A.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(A=!0,O=!0,Y=!0){let Z=0;if(A){let k=!1;if(R!==null){let yt=R.texture.format;k=yt===Nc||yt===Uc||yt===Dc}if(k){let yt=R.texture.type,It=yt===Hn||yt===vi||yt===Er||yt===Ys||yt===Ic||yt===Lc,Bt=Zt.getClearColor(),kt=Zt.getClearAlpha(),jt=Bt.r,ne=Bt.g,zt=Bt.b;It?(g[0]=jt,g[1]=ne,g[2]=zt,g[3]=kt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=jt,_[1]=ne,_[2]=zt,_[3]=kt,I.clearBufferiv(I.COLOR,0,_))}else Z|=I.COLOR_BUFFER_BIT}O&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Tt.dispose(),qt.dispose(),nt.dispose(),y.dispose(),L.dispose(),et.dispose(),pe.dispose(),U.dispose(),Et.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",bh),Q.removeEventListener("sessionend",Mh),Ki.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=de.autoReset,O=wt.enabled,Y=wt.autoUpdate,Z=wt.needsUpdate,k=wt.type;xt(),de.autoReset=A,wt.enabled=O,wt.autoUpdate=Y,wt.needsUpdate=Z,wt.type=k}function _t(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Jt(A){let O=A.target;O.removeEventListener("dispose",Jt),we(O)}function we(A){Be(A),nt.remove(A)}function Be(A){let O=nt.get(A).programs;O!==void 0&&(O.forEach(function(Y){Et.releaseProgram(Y)}),A.isShaderMaterial&&Et.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,Z,k,yt){O===null&&(O=pt);let It=k.isMesh&&k.matrixWorld.determinant()<0,Bt=Qu(A,O,Y,Z,k);Gt.setMaterial(Z,It);let kt=Y.index,jt=1;if(Z.wireframe===!0){if(kt=j.getWireframeAttribute(Y),kt===void 0)return;jt=2}let ne=Y.drawRange,zt=Y.attributes.position,_e=ne.start*jt,Ee=(ne.start+ne.count)*jt;yt!==null&&(_e=Math.max(_e,yt.start*jt),Ee=Math.min(Ee,(yt.start+yt.count)*jt)),kt!==null?(_e=Math.max(_e,0),Ee=Math.min(Ee,kt.count)):zt!=null&&(_e=Math.max(_e,0),Ee=Math.min(Ee,zt.count));let Re=Ee-_e;if(Re<0||Re===1/0)return;pe.setup(k,Z,Bt,Y,kt);let vn,be=Rt;if(kt!==null&&(vn=G.get(kt),be=Yt,be.setIndex(vn)),k.isMesh)Z.wireframe===!0?(Gt.setLineWidth(Z.wireframeLinewidth*St()),be.setMode(I.LINES)):be.setMode(I.TRIANGLES);else if(k.isLine){let Wt=Z.linewidth;Wt===void 0&&(Wt=1),Gt.setLineWidth(Wt*St()),k.isLineSegments?be.setMode(I.LINES):k.isLineLoop?be.setMode(I.LINE_LOOP):be.setMode(I.LINE_STRIP)}else k.isPoints?be.setMode(I.POINTS):k.isSprite&&be.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)be.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))be.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Wt=k._multiDrawStarts,oi=k._multiDrawCounts,Me=k._multiDrawCount,On=kt?G.get(kt).bytesPerElement:1,Ss=nt.get(Z).currentProgram.getUniforms();for(let wn=0;wn<Me;wn++)Ss.setValue(I,"_gl_DrawID",wn),be.render(Wt[wn]/On,oi[wn])}else if(k.isInstancedMesh)be.renderInstances(_e,Re,k.count);else if(Y.isInstancedBufferGeometry){let Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,oi=Math.min(Y.instanceCount,Wt);be.renderInstances(_e,Re,oi)}else be.render(_e,Re)};function ge(A,O,Y){A.transparent===!0&&A.side===Ve&&A.forceSinglePass===!1?(A.side=cn,A.needsUpdate=!0,Qr(A,O,Y),A.side=Fi,A.needsUpdate=!0,Qr(A,O,Y),A.side=Ve):Qr(A,O,Y)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),p=qt.get(Y),p.init(O),b.push(p),Y.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),A!==Y&&A.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Z=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let yt=k.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let Bt=yt[It];ge(Bt,Y,k),Z.add(Bt)}else ge(yt,Y,k),Z.add(yt)}),b.pop(),p=null,Z},this.compileAsync=function(A,O,Y=null){let Z=this.compile(A,O,Y);return new Promise(k=>{function yt(){if(Z.forEach(function(It){nt.get(It).currentProgram.isReady()&&Z.delete(It)}),Z.size===0){k(A);return}setTimeout(yt,10)}Qt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let _n=null;function ai(A){_n&&_n(A)}function bh(){Ki.stop()}function Mh(){Ki.start()}let Ki=new $f;Ki.setAnimationLoop(ai),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(A){_n=A,Q.setAnimationLoop(A),A===null?Ki.stop():Ki.start()},Q.addEventListener("sessionstart",bh),Q.addEventListener("sessionend",Mh),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(O),O=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,R),p=qt.get(A,b.length),p.init(O),b.push(p),N.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),J.setFromProjectionMatrix(N),Pt=this.localClippingEnabled,ht=mt.init(this.clippingPlanes,Pt),m=Tt.get(A,x.length),m.init(),x.push(m),Q.enabled===!0&&Q.isPresenting===!0){let yt=v.xr.getDepthSensingMesh();yt!==null&&Ro(yt,O,-1/0,v.sortObjects)}Ro(A,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(gt,bt),At=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,At&&Zt.addToRenderList(m,A),this.info.render.frame++,ht===!0&&mt.beginShadows();let Y=p.state.shadowsArray;wt.render(Y,A,O),ht===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,k=m.transmissive;if(p.setupLights(),O.isArrayCamera){let yt=O.cameras;if(k.length>0)for(let It=0,Bt=yt.length;It<Bt;It++){let kt=yt[It];wh(Z,k,A,kt)}At&&Zt.render(A);for(let It=0,Bt=yt.length;It<Bt;It++){let kt=yt[It];Sh(m,A,kt,kt.viewport)}}else k.length>0&&wh(Z,k,A,O),At&&Zt.render(A),Sh(m,A,O);R!==null&&(E.updateMultisampleRenderTarget(R),E.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,O),pe.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],ht===!0&&mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ro(A,O,Y,Z){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){Z&&ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(N);let It=et.update(A),Bt=A.material;Bt.visible&&m.push(A,It,Bt,Y,ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){let It=et.update(A),Bt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ct.copy(A.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ct.copy(It.boundingSphere.center)),ct.applyMatrix4(A.matrixWorld).applyMatrix4(N)),Array.isArray(Bt)){let kt=It.groups;for(let jt=0,ne=kt.length;jt<ne;jt++){let zt=kt[jt],_e=Bt[zt.materialIndex];_e&&_e.visible&&m.push(A,It,_e,Y,ct.z,zt)}}else Bt.visible&&m.push(A,It,Bt,Y,ct.z,null)}}let yt=A.children;for(let It=0,Bt=yt.length;It<Bt;It++)Ro(yt[It],O,Y,Z)}function Sh(A,O,Y,Z){let k=A.opaque,yt=A.transmissive,It=A.transparent;p.setupLightsView(Y),ht===!0&&mt.setGlobalState(v.clippingPlanes,Y),Z&&Gt.viewport(P.copy(Z)),k.length>0&&$r(k,O,Y),yt.length>0&&$r(yt,O,Y),It.length>0&&$r(It,O,Y),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function wh(A,O,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new hn(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?us:Hn,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let yt=p.state.transmissionRenderTarget[Z.id],It=Z.viewport||P;yt.setSize(It.z,It.w);let Bt=v.getRenderTarget();v.setRenderTarget(yt),v.getClearColor(V),it=v.getClearAlpha(),it<1&&v.setClearColor(16777215,.5),v.clear(),At&&Zt.render(Y);let kt=v.toneMapping;v.toneMapping=Ni;let jt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ht===!0&&mt.setGlobalState(v.clippingPlanes,Z),$r(A,Y,Z),E.updateMultisampleRenderTarget(yt),E.updateRenderTargetMipmap(yt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let zt=0,_e=O.length;zt<_e;zt++){let Ee=O[zt],Re=Ee.object,vn=Ee.geometry,be=Ee.material,Wt=Ee.group;if(be.side===Ve&&Re.layers.test(Z.layers)){let oi=be.side;be.side=cn,be.needsUpdate=!0,Th(Re,Y,Z,vn,be,Wt),be.side=oi,be.needsUpdate=!0,ne=!0}}ne===!0&&(E.updateMultisampleRenderTarget(yt),E.updateRenderTargetMipmap(yt))}v.setRenderTarget(Bt),v.setClearColor(V,it),jt!==void 0&&(Z.viewport=jt),v.toneMapping=kt}function $r(A,O,Y){let Z=O.isScene===!0?O.overrideMaterial:null;for(let k=0,yt=A.length;k<yt;k++){let It=A[k],Bt=It.object,kt=It.geometry,jt=Z===null?It.material:Z,ne=It.group;Bt.layers.test(Y.layers)&&Th(Bt,O,Y,kt,jt,ne)}}function Th(A,O,Y,Z,k,yt){A.onBeforeRender(v,O,Y,Z,k,yt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(v,O,Y,Z,A,yt),k.transparent===!0&&k.side===Ve&&k.forceSinglePass===!1?(k.side=cn,k.needsUpdate=!0,v.renderBufferDirect(Y,O,Z,k,A,yt),k.side=Fi,k.needsUpdate=!0,v.renderBufferDirect(Y,O,Z,k,A,yt),k.side=Ve):v.renderBufferDirect(Y,O,Z,k,A,yt),A.onAfterRender(v,O,Y,Z,k,yt)}function Qr(A,O,Y){O.isScene!==!0&&(O=pt);let Z=nt.get(A),k=p.state.lights,yt=p.state.shadowsArray,It=k.state.version,Bt=Et.getParameters(A,k.state,yt,O,Y),kt=Et.getProgramCacheKey(Bt),jt=Z.programs;Z.environment=A.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(A.isMeshStandardMaterial?L:y).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",Jt),jt=new Map,Z.programs=jt);let ne=jt.get(kt);if(ne!==void 0){if(Z.currentProgram===ne&&Z.lightsStateVersion===It)return Eh(A,Bt),ne}else Bt.uniforms=Et.getUniforms(A),A.onBeforeCompile(Bt,v),ne=Et.acquireProgram(Bt,kt),jt.set(kt,ne),Z.uniforms=Bt.uniforms;let zt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=mt.uniform),Eh(A,Bt),Z.needsLights=td(A),Z.lightsStateVersion=It,Z.needsLights&&(zt.ambientLightColor.value=k.state.ambient,zt.lightProbe.value=k.state.probe,zt.directionalLights.value=k.state.directional,zt.directionalLightShadows.value=k.state.directionalShadow,zt.spotLights.value=k.state.spot,zt.spotLightShadows.value=k.state.spotShadow,zt.rectAreaLights.value=k.state.rectArea,zt.ltc_1.value=k.state.rectAreaLTC1,zt.ltc_2.value=k.state.rectAreaLTC2,zt.pointLights.value=k.state.point,zt.pointLightShadows.value=k.state.pointShadow,zt.hemisphereLights.value=k.state.hemi,zt.directionalShadowMap.value=k.state.directionalShadowMap,zt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,zt.spotShadowMap.value=k.state.spotShadowMap,zt.spotLightMatrix.value=k.state.spotLightMatrix,zt.spotLightMap.value=k.state.spotLightMap,zt.pointShadowMap.value=k.state.pointShadowMap,zt.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=ne,Z.uniformsList=null,ne}function Ah(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Gs.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Eh(A,O){let Y=nt.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Qu(A,O,Y,Z,k){O.isScene!==!0&&(O=pt),E.resetTextureUnits();let yt=O.fog,It=Z.isMeshStandardMaterial?O.environment:null,Bt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vi,kt=(Z.isMeshStandardMaterial?L:y).get(Z.envMap||It),jt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ne=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!Y.morphAttributes.position,_e=!!Y.morphAttributes.normal,Ee=!!Y.morphAttributes.color,Re=Ni;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Re=v.toneMapping);let vn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,be=vn!==void 0?vn.length:0,Wt=nt.get(Z),oi=p.state.lights;if(ht===!0&&(Pt===!0||A!==M)){let Pn=A===M&&Z.id===w;mt.setState(Z,A,Pn)}let Me=!1;Z.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==oi.state.version||Wt.outputColorSpace!==Bt||k.isBatchedMesh&&Wt.batching===!1||!k.isBatchedMesh&&Wt.batching===!0||k.isBatchedMesh&&Wt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Wt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Wt.instancing===!1||!k.isInstancedMesh&&Wt.instancing===!0||k.isSkinnedMesh&&Wt.skinning===!1||!k.isSkinnedMesh&&Wt.skinning===!0||k.isInstancedMesh&&Wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Wt.instancingMorph===!1&&k.morphTexture!==null||Wt.envMap!==kt||Z.fog===!0&&Wt.fog!==yt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==mt.numPlanes||Wt.numIntersection!==mt.numIntersection)||Wt.vertexAlphas!==jt||Wt.vertexTangents!==ne||Wt.morphTargets!==zt||Wt.morphNormals!==_e||Wt.morphColors!==Ee||Wt.toneMapping!==Re||Wt.morphTargetsCount!==be)&&(Me=!0):(Me=!0,Wt.__version=Z.version);let On=Wt.currentProgram;Me===!0&&(On=Qr(Z,O,k));let Ss=!1,wn=!1,dr=!1,Pe=On.getUniforms(),Kn=Wt.uniforms;if(Gt.useProgram(On.program)&&(Ss=!0,wn=!0,dr=!0),Z.id!==w&&(w=Z.id,wn=!0),Ss||M!==A){Gt.buffers.depth.getReversed()?(ft.copy(A.projectionMatrix),qd(ft),Yd(ft),Pe.setValue(I,"projectionMatrix",ft)):Pe.setValue(I,"projectionMatrix",A.projectionMatrix),Pe.setValue(I,"viewMatrix",A.matrixWorldInverse);let Ei=Pe.map.cameraPosition;Ei!==void 0&&Ei.setValue(I,F.setFromMatrixPosition(A.matrixWorld)),te.logarithmicDepthBuffer&&Pe.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Pe.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,wn=!0,dr=!0)}if(k.isSkinnedMesh){Pe.setOptional(I,k,"bindMatrix"),Pe.setOptional(I,k,"bindMatrixInverse");let Pn=k.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Pe.setValue(I,"boneTexture",Pn.boneTexture,E))}k.isBatchedMesh&&(Pe.setOptional(I,k,"batchingTexture"),Pe.setValue(I,"batchingTexture",k._matricesTexture,E),Pe.setOptional(I,k,"batchingIdTexture"),Pe.setValue(I,"batchingIdTexture",k._indirectTexture,E),Pe.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Pe.setValue(I,"batchingColorTexture",k._colorsTexture,E));let pr=Y.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&Kt.update(k,Y,On),(wn||Wt.receiveShadow!==k.receiveShadow)&&(Wt.receiveShadow=k.receiveShadow,Pe.setValue(I,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Kn.envMap.value=kt,Kn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&(Kn.envMapIntensity.value=O.environmentIntensity),wn&&(Pe.setValue(I,"toneMappingExposure",v.toneMappingExposure),Wt.needsLights&&ju(Kn,dr),yt&&Z.fog===!0&&dt.refreshFogUniforms(Kn,yt),dt.refreshMaterialUniforms(Kn,Z,q,st,p.state.transmissionRenderTarget[A.id]),Gs.upload(I,Ah(Wt),Kn,E)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Gs.upload(I,Ah(Wt),Kn,E),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Pe.setValue(I,"center",k.center),Pe.setValue(I,"modelViewMatrix",k.modelViewMatrix),Pe.setValue(I,"normalMatrix",k.normalMatrix),Pe.setValue(I,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Pn=Z.uniformsGroups;for(let Ei=0,Ci=Pn.length;Ei<Ci;Ei++){let Ch=Pn[Ei];U.update(Ch,On),U.bind(Ch,On)}}return On}function ju(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function td(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,O,Y){nt.get(A.texture).__webglTexture=O,nt.get(A.depthTexture).__webglTexture=Y;let Z=nt.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let Y=nt.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){R=A,S=O,C=Y;let Z=!0,k=null,yt=!1,It=!1;if(A){let kt=nt.get(A);if(kt.__useDefaultFramebuffer!==void 0)Gt.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(kt.__webglFramebuffer===void 0)E.setupRenderTarget(A);else if(kt.__hasExternalTextures)E.rebindTextures(A,nt.get(A.texture).__webglTexture,nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let zt=A.depthTexture;if(kt.__boundDepthTexture!==zt){if(zt!==null&&nt.has(zt)&&(A.width!==zt.image.width||A.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(A)}}let jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);let ne=nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[O])?k=ne[O][Y]:k=ne[O],yt=!0):A.samples>0&&E.useMultisampledRTT(A)===!1?k=nt.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?k=ne[Y]:k=ne,P.copy(A.viewport),z.copy(A.scissor),D=A.scissorTest}else P.copy(Mt).multiplyScalar(q).floor(),z.copy(vt).multiplyScalar(q).floor(),D=Dt;if(Gt.bindFramebuffer(I.FRAMEBUFFER,k)&&Z&&Gt.drawBuffers(A,k),Gt.viewport(P),Gt.scissor(z),Gt.setScissorTest(D),yt){let kt=nt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,kt.__webglTexture,Y)}else if(It){let kt=nt.get(A.texture),jt=O||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.__webglTexture,Y||0,jt)}w=-1},this.readRenderTargetPixels=function(A,O,Y,Z,k,yt,It){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){Gt.bindFramebuffer(I.FRAMEBUFFER,Bt);try{let kt=A.texture,jt=kt.format,ne=kt.type;if(!te.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Z&&Y>=0&&Y<=A.height-k&&I.readPixels(O,Y,Z,k,Ft.convert(jt),Ft.convert(ne),yt)}finally{let kt=R!==null?nt.get(R).__webglFramebuffer:null;Gt.bindFramebuffer(I.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,Z,k,yt,It){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){let kt=A.texture,jt=kt.format,ne=kt.type;if(!te.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-Z&&Y>=0&&Y<=A.height-k){Gt.bindFramebuffer(I.FRAMEBUFFER,Bt);let zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.bufferData(I.PIXEL_PACK_BUFFER,yt.byteLength,I.STREAM_READ),I.readPixels(O,Y,Z,k,Ft.convert(jt),Ft.convert(ne),0);let _e=R!==null?nt.get(R).__webglFramebuffer:null;Gt.bindFramebuffer(I.FRAMEBUFFER,_e);let Ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Xd(I,Ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,yt),I.deleteBuffer(zt),I.deleteSync(Ee),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,Y=0){A.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);let Z=Math.pow(2,-Y),k=Math.floor(A.image.width*Z),yt=Math.floor(A.image.height*Z),It=O!==null?O.x:0,Bt=O!==null?O.y:0;E.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,It,Bt,k,yt),Gt.unbindTexture()},this.copyTextureToTexture=function(A,O,Y=null,Z=null,k=0){A.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],O=arguments[2],k=arguments[3]||0,Y=null);let yt,It,Bt,kt,jt,ne,zt,_e,Ee,Re=A.isCompressedTexture?A.mipmaps[k]:A.image;Y!==null?(yt=Y.max.x-Y.min.x,It=Y.max.y-Y.min.y,Bt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,jt=Y.min.y,ne=Y.isBox3?Y.min.z:0):(yt=Re.width,It=Re.height,Bt=Re.depth||1,kt=0,jt=0,ne=0),Z!==null?(zt=Z.x,_e=Z.y,Ee=Z.z):(zt=0,_e=0,Ee=0);let vn=Ft.convert(O.format),be=Ft.convert(O.type),Wt;O.isData3DTexture?(E.setTexture3D(O,0),Wt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Wt=I.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let oi=I.getParameter(I.UNPACK_ROW_LENGTH),Me=I.getParameter(I.UNPACK_IMAGE_HEIGHT),On=I.getParameter(I.UNPACK_SKIP_PIXELS),Ss=I.getParameter(I.UNPACK_SKIP_ROWS),wn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Re.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Re.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ne);let dr=A.isDataArrayTexture||A.isData3DTexture,Pe=O.isDataArrayTexture||O.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Kn=nt.get(A),pr=nt.get(O),Pn=nt.get(Kn.__renderTarget),Ei=nt.get(pr.__renderTarget);Gt.bindFramebuffer(I.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ci=0;Ci<Bt;Ci++)dr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nt.get(A).__webglTexture,k,ne+Ci),A.isDepthTexture?(Pe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nt.get(O).__webglTexture,k,Ee+Ci),I.blitFramebuffer(kt,jt,yt,It,zt,_e,yt,It,I.DEPTH_BUFFER_BIT,I.NEAREST)):Pe?I.copyTexSubImage3D(Wt,k,zt,_e,Ee+Ci,kt,jt,yt,It):I.copyTexSubImage2D(Wt,k,zt,_e,Ee+Ci,kt,jt,yt,It);Gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pe?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Wt,k,zt,_e,Ee,yt,It,Bt,vn,be,Re.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Wt,k,zt,_e,Ee,yt,It,Bt,vn,Re.data):I.texSubImage3D(Wt,k,zt,_e,Ee,yt,It,Bt,vn,be,Re):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,zt,_e,yt,It,vn,be,Re.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,zt,_e,Re.width,Re.height,vn,Re.data):I.texSubImage2D(I.TEXTURE_2D,k,zt,_e,yt,It,vn,be,Re);I.pixelStorei(I.UNPACK_ROW_LENGTH,oi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me),I.pixelStorei(I.UNPACK_SKIP_PIXELS,On),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ss),I.pixelStorei(I.UNPACK_SKIP_IMAGES,wn),k===0&&O.generateMipmaps&&I.generateMipmap(Wt),Gt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,Y=null,Z=null,k=0){return A.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],O=arguments[3],k=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,Y,Z,k)},this.initRenderTarget=function(A){nt.get(A).__webglFramebuffer===void 0&&E.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?E.setTextureCube(A,0):A.isData3DTexture?E.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?E.setTexture2DArray(A,0):E.setTexture2D(A,0),Gt.unbindTexture()},this.resetState=function(){S=0,C=0,R=null,Gt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var za=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new me(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zi=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Va=class extends yn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ke,h=ke,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends yn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new B,s=[],r=[],a=[],o=new B,l=new Ce;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ln(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ln(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends Dn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uc=class extends Pr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ya=new B,al=new Oc,ol=new Oc,ll=new Oc,dc=class extends Dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),c=ya);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),al.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,m),ol.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,m),ll.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ol.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ll.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(al.calc(l),ol.calc(l),ll.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Vg(n,t){let e=1-n;return e*e*t}function Hg(n,t){return 2*(1-n)*n*t}function Gg(n,t){return n*n*t}function Sr(n,t,e,i){return Vg(n,t)+Hg(n,e)+Gg(n,i)}function Wg(n,t){let e=1-n;return e*e*e*t}function Xg(n,t){let e=1-n;return 3*e*e*n*t}function qg(n,t){return 3*(1-n)*n*n*t}function Yg(n,t){return n*n*n*t}function wr(n,t,e,i,s){return Wg(n,t)+Xg(n,e)+qg(n,i)+Yg(n,s)}var Ga=class extends Dn{constructor(t=new Ot,e=new Ot,i=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pc=class extends Dn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y),wr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Dn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends Dn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Dn{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends Dn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y),Sr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Rf(o,l.x,c.x,h.x,f.x),Rf(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Pf=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:dc,CubicBezierCurve:Ga,CubicBezierCurve3:pc,EllipseCurve:Pr,LineCurve:Wa,LineCurve3:mc,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:gc,SplineCurve:qa}),_c=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Pf[s.type]().fromJSON(s))}return this}},Ya=class extends _c{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wa(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xa(this.currentPoint.clone(),new Ot(t,e),new Ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ga(this.currentPoint.clone(),new Ot(t,e),new Ot(i,s),new Ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new qa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Pr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ls=class n extends un{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,_=[],m=i/2,p=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function x(){let v=new B,T=new B,S=0,C=(e-t)/i;for(let R=0;R<=r;R++){let w=[],M=R/r,P=M*(e-t)+t;for(let z=0;z<=s;z++){let D=z/s,V=D*l+o,it=Math.sin(V),K=Math.cos(V);T.x=P*it,T.y=-M*i+m,T.z=P*K,f.push(T.x,T.y,T.z),v.set(it,C,K).normalize(),u.push(v.x,v.y,v.z),d.push(D,1-M),w.push(g++)}_.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let M=_[w][R],P=_[w+1][R],z=_[w+1][R+1],D=_[w][R+1];(t>0||w!==0)&&(h.push(M,P,D),S+=3),(e>0||w!==r-1)&&(h.push(P,z,D),S+=3)}c.addGroup(p,S,0),p+=S}function b(v){let T=g,S=new Ot,C=new B,R=0,w=v===!0?t:e,M=v===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let z=0;z<=s;z++){let V=z/s*l+o,it=Math.cos(V),K=Math.sin(V);C.x=w*K,C.y=m*M,C.z=w*it,f.push(C.x,C.y,C.z),u.push(0,M,0),S.x=it*.5+.5,S.y=K*.5*M+.5,d.push(S.x,S.y),g++}for(let z=0;z<s;z++){let D=T+z,V=P+z;v===!0?h.push(V,V+1,D):h.push(V+1,V,D),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var tr=class extends Ya{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ya().fromJSON(s))}return this}},Zg={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=nu(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,d;if(i&&(r=jg(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)f=n[g],u=n[g+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Ir(r,a,e,o,l,d,0),a}};function nu(n,t,e,i,s){let r,a;if(s===h2(n,t,e,i)>0)for(r=t;r<e;r+=i)a=If(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=If(r,n[r],n[r+1],a);return a&&ja(a,a.next)&&(Dr(a),a=a.next),a}function cs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ja(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ir(n,t,e,i,s,r,a){if(!n)return;!a&&r&&s2(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Jg(n,i,s,r):Kg(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Dr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=$g(cs(n),t,e),Ir(n,t,e,i,s,r,2)):a===2&&Qg(n,t,e,i,s,r):Ir(cs(n),t,e,i,s,r,1);break}}}function Kg(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&ks(s,o,r,l,a,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,_=o>l?o>c?o:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=vc(d,g,t,e,i),x=vc(_,m,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=p&&v&&v.z<=x;){if(b.x>=d&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ks(o,h,l,f,c,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ks(o,h,l,f,c,u,v.x,v.y)&&Ne(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ks(o,h,l,f,c,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ks(o,h,l,f,c,u,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $g(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ja(s,r)&&iu(s,i,i.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Dr(i),Dr(i.next),i=n=r),i=i.next}while(i!==n);return cs(i)}function Qg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&o2(a,o)){let l=su(a,o);a=cs(a,a.next),l=cs(l,l.next),Ir(a,t,e,i,s,r,0),Ir(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function jg(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=nu(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(a2(c));for(s.sort(t2),r=0;r<s.length;r++)e=e2(s[r],e);return e}function t2(n,t){return n.x-t.x}function e2(n,t){let e=n2(n,t);if(!e)return t;let i=su(e,n);return cs(i,i.next),cs(e,e.next)}function n2(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ks(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Lr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&i2(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function i2(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function s2(n,t,e,i){let s=n;do s.z===0&&(s.z=vc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,r2(s)}function r2(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function vc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function a2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ks(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function o2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!l2(n,t)&&(Lr(n,t)&&Lr(t,n)&&c2(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||ja(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ja(n,t){return n.x===t.x&&n.y===t.y}function iu(n,t,e,i){let s=Ma(Ne(n,t,e)),r=Ma(Ne(n,t,i)),a=Ma(Ne(e,i,n)),o=Ma(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&ba(n,e,t)||r===0&&ba(n,i,t)||a===0&&ba(e,n,i)||o===0&&ba(e,t,i))}function ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ma(n){return n>0?1:n<0?-1:0}function l2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&iu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lr(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function c2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function su(n,t){let e=new xc(n.i,n.x,n.y),i=new xc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function If(n,t,e,i){let s=new xc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h2(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Tr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Lf(t),Df(i,t);let a=t.length;e.forEach(Lf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Df(i,e[l]);let o=Zg.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Df(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ur=class n extends un{constructor(t=new tr([new Ot(0,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;Tr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];Tr.isClockWise(x)===!0&&(g[m]=x.reverse())}let _=Tr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,p=_.length;m<p;m++){let x=_[m],b=x[0]+f,v=x[1]+f,T=x[2]+f;i.push(b,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return f2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function f2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Nr=class n extends un{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,u=new B,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let x=[],b=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let S=T/e;f.x=-t*Math.cos(s+S*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+S*r)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(S+v,1-b),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let b=h[p][x+1],v=h[p][x],T=h[p+1][x],S=h[p+1][x+1];(p!==0||a>0)&&d.push(b,v,S),(p!==i-1||l<Math.PI)&&d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Sa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function u2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var er=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends er{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,o=2*e-i;break;case Nh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=t,l=2*i-e;break;case Nh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,x=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,b=(-1-d)*m+(1.5+d)*_+.5*g,v=d*m-d*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+x*a[c+T]+b*a[l+T]+v*a[f+T];return r}},bc=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Mc=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case Yl:e=this.InterpolantFactoryMethodLinear;break;case Io:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Yl;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&u2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Io,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Yl;var hs=class extends Wn{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ra;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Wn{};Sc.prototype.ValueTypeName="color";var wc=class extends Wn{};wc.prototype.ValueTypeName="number";var Tc=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Za=class extends Wn{InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Wn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ra;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Wn{};Ac.prototype.ValueTypeName="vector";var Ec=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},d2=new Ec,Cc=class{constructor(t){this.manager=t!==void 0?t:d2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bc="\\[\\]\\.:\\/",p2=new RegExp("["+Bc+"]","g"),kc="[^"+Bc+"]",m2="[^"+Bc.replace("\\.","")+"]",g2=/((?:WC+[\/:])*)/.source.replace("WC",kc),_2=/(WCOD+)?/.source.replace("WCOD",m2),v2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),x2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),y2=new RegExp("^"+g2+_2+v2+x2+"$"),b2=["material","materials","bones","map"],Rc=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p2,"")}static parseTrackName(t){let e=y2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);b2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Rc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ps=n=>()=>(n=n*1664525+1013904223>>>0,n/4294967296),ei=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},M2=`
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}
float ln(float d,float w){float a=max(fwidth(d),1e-5);return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a+.25);}
uniform vec3 hz;uniform float hzD;vec3 haze(vec3 c,float d){return mix(c,hz,(1.-exp(-max(0.,d-14.)/hzD))*.85);}
`,bn={hz:{value:new me("#a9cbe6")},hzD:{value:420},refl:{value:null},res:{value:new Ot(1,1)},wet:{value:0},dark:{value:0},sh:{value:new Ue(0,0,0,0)},dl:{value:new B(0,0,0)},crowd:{value:.9},t:{value:0},ring:{value:0},rain:{value:0}},S2="varying vec3 w;varying vec2 v;varying float dz;void main(){v=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;dz=-m.z;gl_Position=projectionMatrix*m;}",au=(n,t={})=>new en({uniforms:bn,vertexShader:S2,fragmentShader:"varying vec3 w;varying vec2 v;varying float dz;"+M2+n,side:Ve,...t}),w2=`uniform sampler2D refl;uniform vec2 res;uniform float wet,ring,t;uniform vec4 sh;uniform vec3 dl;
void main(){vec2 p=w.xz;float zz=max(abs(p.y)-42.,0.),r=length(vec2(p.x,zz)),k=r-36.;
 // grass: broad painted strokes in three greens
 float n=fb(p*vec2(.16,.5)),m=fb(p*vec2(.9,2.6)+9.),st=step(.5,fract(p.y/12.));
 vec3 g=mix(vec3(.37,.63,.19),vec3(.47,.71,.25),smoothstep(.42,.58,n));g=mix(g,vec3(.31,.55,.17),smoothstep(.56,.62,m)*.55);g=mix(g,vec3(.60,.79,.36),smoothstep(.66,.72,fb(p*vec2(.6,1.9)+31.))*.4);g*=1.-.05*st;
 float near=smoothstep(16.,3.,dz);g*=1.+near*.22*(ns(p*vec2(34.,9.))-.5);
 float L=max(max(ln(mod(p.y+5.,20.)-10.,.07)*step(abs(p.x),27.),ln(abs(p.x)-27.,.07)*step(abs(p.y),50.)),ln(length(p)-9.,.07));g=mix(g,vec3(.90,.93,.80),L*.8);
 vec3 c=g;
 // track
 float on=step(0.,k)*step(k,9.8+dl.z);float tn=fb(p*vec2(.35,.35)),sp=step(.93,h1(floor(p*14.)))*smoothstep(26.,4.,dz);
 vec3 tr=mix(vec3(.60,.19,.17),vec3(.70,.235,.20),smoothstep(.44,.56,tn));tr=mix(tr,vec3(.47,.13,.14),sp*.55);
 float ll=ln(mod(k,1.225)-.0,.045)+ln(mod(k,1.225)-1.225,.045);tr=mix(tr,vec3(.95,.90,.83),min(1.,ll)*.92);
 if(abs(p.y)<43.){float dg=p.y*.9+k*3.1;tr=mix(tr,vec3(.95,.90,.83),ln(mod(dg,31.)-15.,.10)*.85);tr=mix(tr,vec3(.95,.90,.83),ln(mod(p.y+20.,40.)-20.,.06)*.85);}
 c=mix(c,tr,on);
 c=mix(c,vec3(.93,.90,.83),ln(k+.18,.16));
 // outside
 float out1=step(9.8+dl.z,k);vec3 gv=mix(vec3(.55,.52,.53),vec3(.63,.59,.58),smoothstep(.4,.6,fb(p*1.2)));gv=mix(gv,vec3(.42,.39,.43),step(.8,h1(floor(p*5.)))*smoothstep(30.,5.,dz)*.6);
 float far=step(16.,k)*step(52.,abs(p.y));c=mix(c,mix(gv,g,far),out1);
 // shadow shape across the field: hard edge, cool
 float s=0.;if(sh.w>0.){vec2 q=p-sh.xy;float a=q.x*cos(sh.z)+q.y*sin(sh.z)+3.*(fb(p*.18)-.5);s=smoothstep(-.05,.05,a)*sh.w;}
 c=mix(c,c*vec3(.50,.62,.72),s);
 // puddles with a real mirrored picture
 if(wet>0.){float f=fb(p*vec2(.30,.16)+5.)+.10*ns(p*1.3);float th=mix(.80,.545,wet);float e=f-th-(dl.y>0.?.5*smoothstep(dl.y+.7,dl.y-.2,abs(p.x-dl.x)+.8*(ns(p*.35)-.5)):0.);float inP=step(0.,e)*step(-.1,k)*step(k,15.);float wd=max(fwidth(f),1e-4);
  vec2 uv=gl_FragCoord.xy/res;uv.x+=.0016*sin(w.z*9.+t*5.);uv.y+=.0012*sin(w.x*13.+t*6.);vec3 R=texture2D(refl,uv).rgb;R=mix(R*.80+vec3(.02,.03,.06),vec3(.72,.76,.85),.10);
  c=mix(c,R,inP);float ed=1.-smoothstep(wd*.6,wd*2.2,abs(e));c=mix(c,mix(vec3(.84,.86,.94),vec3(.30,.12,.17),step(e,0.)),ed*step(-.1,k)*step(k,15.)*.75);
  c=mix(c,c*vec3(.80,.76,.84),(1.-inP)*on*smoothstep(-.07,0.,e)*.7);c=mix(c,c*vec3(.82,.84,.88),out1*(1.-inP)*wet);}
 if(ring>0.){float q=abs(length(p-vec2(0.,4.))-ring);c=mix(c,vec3(.97,1.,.93),smoothstep(1.3,.2,q)*.85);}
 gl_FragColor=vec4(haze(c,dz),1.);}`,T2=`uniform float crowd,rain;
void main(){vec2 q=v;float row=floor(q.y/.85),fy=fract(q.y/.85);vec2 cell=vec2(floor(q.x/.62+row*.5),row);float fx=fract(q.x/.62+row*.5);
 float ais=step(mod(q.x+7.,14.),1.1);float px=fwidth(q.x)/.62;
 float band=step(.5,fract((row+floor(3.*ns(vec2(q.x*.05,row*.2))))/11.));vec3 seat=mix(vec3(.24,.36,.66),vec3(.80,.80,.83),band*step(12.,row)*.85+step(26.,row)*.0);seat=mix(seat,seat*.62,step(fy,.30));seat=mix(seat,seat*.55,(1.-step(.10,fx))*.8);
 vec3 c=mix(seat,mix(vec3(.72,.70,.74),vec3(.50,.48,.56),step(.5,fract(q.y/.42))),ais);
 float a=h1(cell+3.),b=h1(cell+17.),d=h1(cell+41.);float dens=crowd*mix(1.,step(row,7.),rain);
 if(a<dens&&ais<.5){vec3 cl=b<.17?vec3(.85,.83,.84):b<.32?vec3(.80,.22,.22):b<.47?vec3(.14,.52,.50):b<.6?vec3(.88,.71,.22):b<.76?vec3(.18,.29,.62):b<.88?vec3(.27,.52,.26):vec3(.22,.20,.34);
  vec3 sk=d<.4?vec3(.93,.74,.62):d<.7?vec3(.62,.40,.28):d<.85?vec3(.36,.21,.18):vec3(.20,.15,.20);float ox=(b-.5)*.2;
  float bd=step(abs(fx-.5-ox),.36)*step(fy,.62);float hd=step(length(vec2((fx-.5-ox)*.62,(fy-.76)*.85)),.155);
  vec3 pc=mix(c*.75,cl,bd);pc=mix(pc,cl*.68,bd*step(.14,fx-.5-ox));pc=mix(pc,sk,hd);pc=mix(pc,vec3(.16,.11,.18),hd*step(.80,fy));
  c=mix(pc,mix(cl,sk,.25)*.92,smoothstep(.45,1.2,px));}
 gl_FragColor=vec4(haze(c,dz),1.);}`,ve=(n,t={})=>new fn({color:n,side:Ve,...t}),ni=n=>{let t=new Ha(n);return t.colorSpace=$n,t.anisotropy=8,t.generateMipmaps=!0,t.minFilter=mi,t};function ou(n,t,e,i,s,r,a,o=.72){let l=ps(r),c=26,h=[];for(let f=0;f<c;f++){let u=(f/(c-1)-.5)*2,d=Math.sqrt(1-u*u*.86);h.push([t+u*i*.5+(l()-.5)*i*.06,e-s*d*(.25+.55*l()),s*(.16+.17*l())*(.55+.6*d)])}for(let[f,u,d,g]of[[1,0,0,1.06],[0,-.1,-.14,.96],[2,-.24,-.32,.52]]){n.save(),n.beginPath(),n.rect(t-i,e-s*3,i*2,s*3+s*.02),n.clip(),n.fillStyle=a[f],n.beginPath();for(let[_,m,p]of h)f==2&&m>e-s*.45||(n.moveTo(_+p*g+u*p,m+d*p),n.arc(_+u*p,m+d*p,p*g,0,7));f==1&&(n.moveTo(t,e-s*.3),n.ellipse(t,e-s*.18,i*.5,s*.2,0,0,7)),n.fill(),n.restore()}}function A2(n){let t=ei(4096,1024),e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,1024),s={day:["#14559f","#1f6db8","#3f93d2","#b5dbee"],rain:["#8f9cb0","#a0acbb","#b8c0c8","#d2d3d0"],dusk:["#8b97aa","#a2abb8","#b9bcc0","#fbe6ad"],gold:["#9d93a6","#bba9ab","#e3bd8c","#fff6c4"]}[n];(n=="dusk"||n=="gold"?[0,.5,.8,.9]:[0,.45,.76,1]).forEach((o,l)=>i.addColorStop(o,s[l])),e.fillStyle=i,e.fillRect(0,0,4096,1024);let r=ps(n.length*77+5);if(n=="day")for(let[o,l,c,h,f]of[[420,975,330,95,3],[1180,985,300,60,5],[1750,965,400,120,9],[2550,980,280,62,4],[3050,972,360,110,12],[3700,985,260,55,8]])ou(e,o,l,c,h,f,["#f7f8fb","#a9bede","#ffffff"]),ou(e,o+4096,l,c,h,f,["#f7f8fb","#a9bede","#ffffff"]);else{let o={rain:["#8c98aa","#a9b2be","#c3c9cd"],dusk:["#7f8ba1","#b3b7bd","#d8cdb4"],gold:["#8f859f","#b3a5ab","#dcc3a2"]}[n];for(let l=0;l<150;l++){let c=120+Math.pow(r(),.8)*(n=="rain"?780:690),h=(120+r()*460)*(.5+c/1200),f=h*(.05+.07*r()),u=r()*4096;e.fillStyle=o[c>640&&r()<.5?2:r()<.55?0:1],e.globalAlpha=.55+.3*r();for(let d of[0,-4096,4096]){e.beginPath();for(let g=0;g<=40;g++){let _=g/40*6.283,m=1+.25*Math.sin(_*3+l)+.16*Math.sin(_*7+l*2);e[g?"lineTo":"moveTo"](u+d+Math.cos(_)*h*m,c+Math.sin(_)*f*m)}e.fill()}}if(e.globalAlpha=1,n=="gold"||n=="dusk"){let l=e.createLinearGradient(0,n=="gold"?800:826,0,n=="gold"?858:880);l.addColorStop(0,"rgba(255,214,120,0)"),l.addColorStop(.5,n=="gold"?"rgba(252,212,122,.92)":"rgba(255,226,160,.75)"),l.addColorStop(1,n=="gold"?"rgba(255,243,190,1)":"rgba(255,240,196,1)"),e.fillStyle=l,e.fillRect(0,800,4096,224)}}let a=ni(t);return a.wrapS=Ar,a}var lu="#8f3a38",ds="#d9c5b4";var zc="#2a1c33";function cu(n,t,e,i){let s=l=>l*i;n.save(),n.scale(i,-i),n.translate(-t,-24),n.fillStyle=lu,n.fillRect(-36,0,72,14.6);let r=ps(4);for(let l=0;l<14.6;l+=.16)if(n.fillStyle="rgba(60,14,28,.20)",n.fillRect(t,l,e-t,.025),i>70)for(let c=Math.floor(t)+(l/.16|0)%2*.2;c<e;c+=.4){n.fillStyle="rgba(60,14,28,.22)",n.fillRect(c,l,.025,.16);let h=r();h<.12&&(n.fillStyle=h<.06?"rgba(255,170,140,.13)":"rgba(40,6,24,.16)",n.fillRect(c,l,.4,.16))}let a=(l,c,h,f,u,d=.05)=>{n.fillStyle=u,n.fillRect(l,c,h,f),n.strokeStyle=zc,n.lineWidth=d,n.strokeRect(l,c,h,f)};a(-36.2,0,72.4,.9,ds),a(-36.2,13.9,72.4,.35,ds),a(-36.5,14.25,73,.45,"#efdfcd"),a(-36.2,9.55,72.4,.22,ds,.03);let o=(l,c,h,f)=>{a(l-h/2-.28,c-.3,h+.56,f+.75,ds),a(l-h/2-.42,c+f+.32,h+.84,.24,"#efdfcd"),a(l-h/2-.42,c-.42,h+.84,.22,"#efdfcd");let u=n.createLinearGradient(0,c+f,0,c);u.addColorStop(0,"#39496f"),u.addColorStop(1,"#6f8fb4"),a(l-h/2,c,h,f,u),n.save(),n.beginPath(),n.rect(l-h/2,c,h,f),n.clip(),n.fillStyle="rgba(205,228,240,.34)",n.beginPath(),n.moveTo(l-h*.1,c),n.lineTo(l+h*.22,c),n.lineTo(l+h*.75,c+f),n.lineTo(l+h*.36,c+f),n.fill(),n.restore(),n.strokeStyle="#e8dccf",n.lineWidth=.07,n.beginPath();for(let d of[-1/6,1/6])n.moveTo(l+h*d,c),n.lineTo(l+h*d,c+f);for(let d=1;d<4;d++)n.moveTo(l-h/2,c+f*d/4),n.lineTo(l+h/2,c+f*d/4);n.stroke(),n.strokeStyle=zc,n.lineWidth=.045,n.strokeRect(l-h/2,c,h,f)};for(let l of[-1,1]){for(let c=0;c<5;c++){let h=l*(13.2+c*4.6);o(h,1.6,1.7,2.7),o(h,6,1.7,2.6),o(h,10.3,1.5,2.1)}for(let c of[4.2,7.8])o(l*c,1.6,1.6,2.8),o(l*c,10.9,1.25,1.7);a(l*10.4-.5,0,1,14,ds),a(l*35.6-.5,0,1,14,ds),a(l*10.4-.75,0,1.5,.9,"#efdfcd")}a(-1.9,.9,3.8,4.1,ds),a(-1.5,.9,3,3.4,"#1f5148");for(let l of[-1,1]){let c=l<0?-1.42:.04;a(c,.95,1.38,2.5,"#27685a",.04);for(let h=0;h<3;h++)a(c+.2,1.25+h*.72,.98,.6,"#9fc3cf",.03)}a(-1.5,3.55,3,.72,"#5a7fa3",.04),n.lineWidth=.04,n.beginPath();for(let l=-1;l<=1;l+=.5)n.moveTo(l,3.55),n.lineTo(l,4.27);n.stroke(),n.fillStyle=lu,n.beginPath(),n.moveTo(-10.6,14.6),n.lineTo(0,20.4),n.lineTo(10.6,14.6),n.fill(),n.strokeStyle="#efdfcd",n.lineWidth=.75,n.beginPath(),n.moveTo(-11.3,14.6),n.lineTo(0,20.7),n.lineTo(11.3,14.6),n.closePath(),n.stroke(),n.strokeStyle=zc,n.lineWidth=.06,n.beginPath(),n.moveTo(-12,14.4),n.lineTo(0,21.15),n.lineTo(12,14.4),n.stroke(),n.fillStyle="#efe3d4",n.beginPath(),n.arc(0,17,1.1,0,7),n.fill(),n.lineWidth=.08,n.stroke(),n.fillStyle="#93a9c0",n.beginPath(),n.arc(0,17,.75,0,7),n.fill(),n.stroke();for(let l=0;l<5;l++)a(-5-l*.35,.9-(l+1)*.18,10+l*.7,.18,l%2?"#cdbdb2":"#dfd0c4",.03);n.restore()}var ms={run:n=>{n.lineWidth=.13,n.beginPath(),n.arc(.12,-.4,.1,0,7),n.fill(),n.beginPath(),n.moveTo(.05,-.26),n.lineTo(-.05,.05),n.lineTo(.18,.2),n.lineTo(.12,.45),n.moveTo(-.05,.05),n.lineTo(-.18,.25),n.lineTo(-.4,.28),n.moveTo(.05,-.24),n.lineTo(-.2,-.18),n.lineTo(-.28,0),n.moveTo(.05,-.22),n.lineTo(.2,-.05),n.lineTo(.36,-.12),n.stroke()},thr:n=>{n.lineWidth=.13,n.beginPath(),n.arc(0,-.38,.1,0,7),n.fill(),n.beginPath(),n.moveTo(0,-.24),n.lineTo(0,.1),n.lineTo(-.18,.45),n.moveTo(0,.1),n.lineTo(.25,.42),n.moveTo(0,-.2),n.lineTo(-.28,-.3),n.moveTo(0,-.2),n.lineTo(.26,-.05),n.stroke(),n.lineWidth=.05,n.beginPath(),n.moveTo(-.5,-.2),n.lineTo(.4,-.52),n.stroke()},hang:n=>{n.lineWidth=.13,n.beginPath(),n.arc(0,-.16,.1,0,7),n.fill(),n.beginPath(),n.moveTo(-.12,-.45),n.lineTo(-.1,0),n.lineTo(.1,0),n.lineTo(.12,-.45),n.moveTo(0,0),n.lineTo(-.06,.45),n.moveTo(0,0),n.lineTo(.1,.45),n.stroke(),n.lineWidth=.07,n.beginPath(),n.moveTo(-.4,-.47),n.lineTo(.4,-.47),n.stroke()},lift:n=>{n.lineWidth=.13,n.beginPath(),n.arc(0,-.2,.1,0,7),n.fill(),n.beginPath(),n.moveTo(-.25,-.42),n.lineTo(-.18,-.08),n.lineTo(.18,-.08),n.lineTo(.25,-.42),n.moveTo(0,-.05),n.lineTo(0,.15),n.lineTo(-.2,.45),n.moveTo(0,.15),n.lineTo(.2,.45),n.stroke(),n.lineWidth=.07,n.beginPath(),n.moveTo(-.5,-.42),n.lineTo(.5,-.42),n.stroke(),n.fillRect(-.52,-.54,.1,.24),n.fillRect(.42,-.54,.1,.24)},cup:n=>{n.beginPath(),n.moveTo(-.25,-.4),n.lineTo(.25,-.4),n.quadraticCurveTo(.25,.05,.05,.1),n.lineTo(.05,.28),n.lineTo(.2,.38),n.lineTo(-.2,.38),n.lineTo(-.05,.28),n.lineTo(-.05,.1),n.quadraticCurveTo(-.25,.05,-.25,-.4),n.fill(),n.lineWidth=.06,n.beginPath(),n.arc(-.27,-.2,.13,1.5,4.8),n.moveTo(.27,-.07),n.arc(.27,-.2,.13,1.6,-1.6,!0),n.stroke()}};function E2(n,t,e,i,s){let o=t*.018;n.fillStyle="#c79a2b",n.fillRect(0,0,t,e),n.fillStyle="#e6c352",n.fillRect(0,0,t,o*.6),n.strokeStyle="#33220f",n.lineWidth=t*.004,n.strokeRect(1,1,t-2,e-2),n.fillStyle="#3a2a12",n.fillRect(o,o,t-2*o,e-2*o);let l=o*1.7,c=o*1.7,h=(t-2*l)/17,f=(e-2*c)/6;for(let u=0;u<6;u++)for(let d=0;d<17;d++){let g=l+d*h,_=c+u*f,m=(d*7+u*13)%5;n.fillStyle=["#d9ab35","#e0b541","#d2a22e","#dcb03b","#e6bf50"][m],n.fillRect(g+h*.03,_+f*.04,h*.94,f*.92),n.fillStyle="rgba(90,55,10,.28)",n.fillRect(g+h*.03,_+f*.5,h*.94,f*.46);let p=(i[u]||[])[d],x=s?s(u,d):1;p&&p!=" "&&x>.25?(n.save(),n.translate(g+h/2,_+f/2),x<1&&n.scale(1,Math.max(.12,(x-.25)/.75)),n.fillStyle=n.strokeStyle="#2c1b0c",n.lineCap=n.lineJoin="round",ms[p]?(n.scale(f*.82,f*.82),ms[p](n)):(n.font=`800 ${f*(p.length>1?.46:.92)}px "Montserrat","Arial Black",sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(p,0,f*.03)),n.restore()):x<1&&(n.fillStyle="#fff0bd",n.fillRect(g+h*.05,_+f*(.1+.5*x),h*.9,f*.18)),n.fillStyle="rgba(50,30,10,.55)",n.fillRect(g,_+f*.49,h,f*.025)}n.save(),n.beginPath(),n.rect(l,c,t-2*l,e-2*c),n.clip(),n.fillStyle="rgba(255,250,215,.33)";for(let u of[.16,.44,.86])n.beginPath(),n.moveTo(t*u,c),n.lineTo(t*(u+.045),c),n.lineTo(t*(u-.06),e),n.lineTo(t*(u-.105),e),n.fill();n.restore()}var Fr=(...n)=>{let t=Array(17).fill("");for(let[e,i]of n)(ms[i]?[i]:[...i]).forEach((s,r)=>t[e+r]=s);return t},ii=[Fr([3,"run"],[5,"SPRINTER"],[14,"cup"]),Fr([3,"thr"],[5,"THROWER"],[14,"cup"]),Fr([3,"hang"],[5,"TALL ONE"],[14,"cup"]),Fr([3,"lift"],[5,"STRONGMAN"],[14,"cup"]),(()=>{let n=Fr([2,"412"],[8,"412"],[13,"YOU"]);return n[6]="OF",n})()];function C2(n,t){let e=ei(512,560),i=e.getContext("2d"),s=ps(n);i.fillStyle="#5b3f3f",i.beginPath(),i.moveTo(236,540),i.lineTo(246,330),i.lineTo(180,240),i.lineTo(258,300),i.lineTo(330,230),i.lineTo(276,340),i.lineTo(284,540),i.fill();let r=[];for(let a=0;a<34;a++){let o=s()*6.28,l=Math.sqrt(s());r.push([256+Math.cos(o)*l*165,190+Math.sin(o)*l*105,48+s()*34])}for(let[a,o,l]of[["#1f2f33",0,1.1],[t[0],0,1],[t[1],-14,.8],[t[2],-30,.45]]){i.fillStyle=a,i.beginPath();for(let[c,h,f]of r)a==t[2]&&h>200||(i.moveTo(c+o+f*l,h+o),i.arc(c+o,h+o,f*l,0,7));i.fill()}return ni(e)}function hu(){let n=new js({antialias:!1,preserveDrawingBuffer:!0,alpha:!1});n.outputColorSpace=Vi,ce.enabled=!1,n.autoClear=!0;let t=new zi,e=new jn,i=new mn(40,16/9,.05,900);t.add(e),t.fog=new za("#a9cbe6",30,520);let s,r=[],a=[],o=(N,F,ct=0,pt=0,At=0,St=0)=>{let I=new Ae(N,F);return I.position.set(ct,pt,At),I.rotation.y=St,e.add(I),I},l=new nn(700,700,1,1);l.rotateX(-Math.PI/2);let c=new Ae(l,au(w2));t.add(c);let h={},f=new Ae(new Nr(600,48,24,0,Math.PI*2,0,Math.PI*.52),new fn({side:cn,fog:!1,depthWrite:!1}));f.renderOrder=-10,e.add(f);let u=(N,F,ct)=>{let pt=new un;pt.setAttribute("position",new De(N.flat(),3)),pt.setAttribute("uv",new De(F.flat(),2)),pt.setIndex([0,1,2,0,2,3]);let At=new Ae(pt,ct);return e.add(At),At},d=au(T2);for(let N of[-1,1]){let F=N*(N<0?60:55),ct=F+N*34,pt=78;u([[F,2.6,-pt],[F,2.6,pt],[ct,22,pt],[ct,22,-pt]],[[0,0],[2*pt,0],[2*pt,39],[0,39]],d),o(new Ie(.5,1.2,pt*2),ve("#c9c7cb"),F,2,0),o(new Ie(.4,1.5,pt*2),ve("#a9a7b4"),F-N*.05,.75,0),o(new Ie(.1,.32,pt*2),ve("#2b4a93"),F-N*.32,2.2,0),o(new Ie(.6,2,pt*2),ve("#d5d2d2"),ct,22.6,0);for(let St=-10;St<=10;St++){o(new Ie(.07,4,.07),ve("#5b6178"),ct,25.4,St*7.6);let I=o(new nn(2.2,1.1),ve(["#2f55a5","#d7a336","#2f6b45","#c6c4cc"][(St+20)%4]),ct,26.8,St*7.6+1.1,Math.PI/2)}for(let St=0;St<40;St++)o(new Ie(.06,1.1,.06),ve("#565a78"),F-N*.3,3.1,-pt+St*4);o(new Ie(.07,.07,pt*2),ve("#565a78"),F-N*.3,3.6,0);for(let St of[-1,1]){let I=new un;I.setAttribute("position",new De([F,0,St*pt,ct,0,St*pt,ct,22,St*pt,F,0,St*pt,ct,22,St*pt,F,2.6,St*pt],3)),e.add(new Ae(I,ve("#8f6a66")))}let At=F-N*3.6;for(let St=0;St<13;St++){let I=ei(128,512),oe=I.getContext("2d"),Qt=["#2d4f9e","#2d4f9e","#d0a13a","#2f6b45","#d8d2ce"][(St*3+(N>0?1:0))%5];oe.fillStyle=Qt,oe.fillRect(0,0,128,512),oe.fillStyle="rgba(20,15,45,.22)",oe.fillRect(86,0,42,512),oe.save(),oe.translate(64,74),oe.scale(80,80),oe.fillStyle=oe.strokeStyle=Qt=="#d8d2ce"?"#2d4f9e":"#fff",oe.lineCap="round",ms[["run","thr","hang","lift"][St%4]](oe),oe.restore(),oe.fillStyle=Qt=="#d8d2ce"?"#2d4f9e":"rgba(255,255,255,.8)",oe.fillRect(0,128,128,8),o(new nn(1.7,6.8),new fn({map:ni(I),side:Ve}),At,4.6,-66+St*11,-N*Math.PI/2),o(new Ie(.12,8.6,.12),ve("#3d3a58"),At,4.3,-66+St*11-.95)}}let g=ei(1024,300),_=g.getContext("2d");_.fillStyle="#454357",_.fillRect(0,0,1024,300);for(let N=0;N<13;N++)_.fillStyle="#2f2d42",_.fillRect(N*80,0,14,300),_.fillStyle="#5b596e",_.fillRect(N*80+14,0,5,300);_.fillStyle="#5f5d73",_.fillRect(0,0,1024,18),_.fillStyle="#25233a",_.fillRect(0,270,1024,30);let m=new fn({map:ni(g)}),p=new jn;e.add(p);for(let N=0;N<9;N++){let F=new Ae(new Ie(2.8,3,13),[m,m,ve("#38364b"),m,ve("#38364b"),ve("#38364b")]);F.position.set(-55.6,2.5,-60+N*14.2),p.add(F);for(let ct of[-4.8,-3.2,3.2,4.8]){let pt=new Ae(new ls(.55,.55,.3,14),ve("#252338"));pt.rotation.z=Math.PI/2,pt.position.set(-54.2,.55,F.position.z+ct),p.add(pt)}}let x=ei(4096,1366);cu(x.getContext("2d"),-36.5,36.5,4096/73),o(new nn(73,24.3),new fn({map:ni(x),transparent:!0,alphaTest:.5}),0,24-12.17,-104);let b=ei(3072,2560);cu(b.getContext("2d"),-14.4,14.4,3072/28.8);let v=o(new nn(28.8,24),new fn({map:ni(b),transparent:!0,alphaTest:.5}),0,12,-103.6);{let N=ve("#717a92");s=u([[-37,14.5,-104],[37,14.5,-104],[33,18.6,-112],[-33,18.6,-112]],[[0,0],[1,0],[1,1],[0,1]],N),o(new Ie(72,14.4,16),ve("#7a3033"),0,7.2,-112.2);for(let F of[-31,-15,15,31])o(new Ie(1.8,4,1.8),ve("#7f3937"),F,19.4,-110);for(let F of[-27,-20,20,27])o(new Ie(2.2,2.2,3),ve("#d6cfca"),F,16.6,-105.4);o(new ls(2,2.2,3.4,8),ve("#e4dbd0"),0,22.6,-110),o(new Nr(2,16,8,0,7,0,1.6),ve("#5f9d8b"),0,24.2,-110),o(new ls(.06,.06,6),ve("#4a4a66"),0,28,-110)}let T=ei(1710,630),S=ni(T),C=o(new nn(14.6,5.5),new fn({map:S}),0,7.75,-103.1),R=o(new Ie(15.1,.25,.8),ve("#cfc3bd"),0,10.65,-103.2);{let N=ei(2048,256),F=N.getContext("2d"),ct=ps(9);F.fillStyle="#cdbd9d",F.fillRect(0,0,2048,256);for(let pt=0;pt<32;pt++)for(let At=0;At<4;At++)F.fillStyle=["#d6c7a8","#c9b797","#d1c1a1","#c2b192"][ct()*4|0],F.fillRect(pt*64+1,At*64+1,62,62);o(new nn(190,8.5),new fn({map:ni(N),side:Ve}),0,4.25,104),o(new Ie(190,.5,1.2),ve("#e2d6bd"),0,8.7,104)}{let N=ei(512,300),F=N.getContext("2d");F.fillStyle="#20407f",F.fillRect(0,0,512,300),F.fillStyle="#252a45",F.fillRect(18,18,476,264),F.fillStyle="rgba(255,255,255,.05)";for(let ct=0;ct<30;ct++)F.fillRect(18,18+ct*9,476,2);F.fillStyle="rgba(190,205,255,.10)",F.beginPath(),F.moveTo(80,18),F.lineTo(190,18),F.lineTo(90,282),F.lineTo(-20,282),F.fill(),a.push(o(new nn(24,13),new fn({map:ni(N),side:Ve}),24,16.4,105.2,Math.PI));for(let ct of[15,33])a.push(o(new Ie(.7,12,.7),ve("#33405f"),ct,6,105.6));a.push(o(new Ie(2,12,1),ve("#2b2f49"),39,14,105.4))}for(let[N,F]of[[-20,90],[22,88],[-30,-70],[30,-72],[8,60]])r.push(o(new Ie(.28,20,.28),ve("#4b5270"),N,10,F),o(new Ie(3.6,1.5,.4),ve("#dcd8d2"),N,20,F));let w=[["#3d7a3c","#5f9f45","#8cc05c"],["#3a6f43","#56914a","#82b45c"],["#467f3b","#6aa848","#a0cc66"]].map((N,F)=>new fn({map:C2(11+F*7,N),alphaTest:.5,side:Ve})),M=[],P=(N,F,ct,pt,At=0)=>{let St=new Ae(new nn(ct*.92,ct),w[pt%3]);St.position.set(N,At+ct/2-.2,F),e.add(St),M.push(St)};{let N=ps(21);for(let F=0;F<15;F++)P(-42-F*3.6-N()*2,-98-N()*16,10+N()*4,F),F<9&&P(43+F*5+N()*2,-98-N()*14,9+N()*4,F);for(let F=0;F<60;F++)P(-150+N()*300,112+N()*110,6+N()*6,F);for(let F=0;F<46;F++){let ct=-150+N()*300,pt=116+N()*130,At=6+N()*7,St=4+N()*4,I=ve(["#e7dccb","#d9cdbf","#c9a18f"][F%3]),oe=ve(["#b9553f","#a84a3c","#c46a4c"][F%3]);o(new Ie(At,St,At*.8),I,ct,St/2,pt);let Qt=o(new ls(.01,At*.75,3.2,4),oe,ct,St+1.6,pt,Math.PI/4)}}for(let[N,F,ct]of[[1,"#7fa8a6",2],[1,"#9dbfc6",5],[-1,"#8fb3ae",8]]){let pt=new tr;pt.moveTo(-420,-5);for(let St=0;St<=60;St++){let I=-420+St*14;pt.lineTo(I,14+(ct==5?16:4)+9*Math.sin(St*.37+ct)+5*Math.sin(St*.93+ct*2))}pt.lineTo(420,-5);let At=new Ae(new Ur(pt),ve(F,{fog:!1}));At.position.z=N*(ct==5?420:360),e.add(At)}{let N=new tr;N.moveTo(20,0);for(let ct of[[50,40],[64,62],[72,78],[82,60],[92,48],[108,26],[140,0]])N.lineTo(ct[0],ct[1]);let F=new Ae(new Ur(N),ve("#a6cbb9",{fog:!1}));F.position.set(-30,0,-330),e.add(F)}let z=ei(2048,512),D=z.getContext("2d"),V=new jn;e.add(V);let it=null,K="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",st=0,q=0,gt,bt,Mt=new en({uniforms:{a:{value:null},d:{value:null},px:{value:new Ot},gd:{value:0},tint:{value:new B(1,1,1)},ink:{value:.6}},vertexShader:K,fragmentShader:`varying vec2 v;uniform sampler2D a,d;uniform vec2 px;uniform vec3 tint;uniform float ink,gd;float z(vec2 o){float q=texture2D(d,v+o*px).x*2.-1.;return (2.*.05*900.)/(900.05-q*(899.95));}
 void main(){vec3 c=texture2D(a,v).rgb*tint;float gr=max(0.,c.g-max(c.r,c.b));c+=vec3(.55,-.42,.30)*gr*gd;float m=z(vec2(0));float e=0.;for(int i=0;i<4;i++){vec2 o=i==0?vec2(1.2,0):i==1?vec2(0,1.2):i==2?vec2(.85,.85):vec2(.85,-.85);float p=z(o),q=z(-o);e=max(e,abs(1./p+1./q-2./m)*m);}float k=smoothstep(.02,.07,e)*ink*smoothstep(330.,60.,m);c=mix(c,vec3(.13,.09,.2),k);gl_FragColor=vec4(c,1.);}`,depthTest:!1}),vt=new zi,Dt=new ki;vt.add(new Ae(new nn(2,2),Mt));let J={day:{hz:"#a9cbe6",d:420,tint:[1,1,1],wet:0,rain:0},rain:{hz:"#c0c5c8",d:240,f:520,tint:[.95,.94,.965],wet:.62,rain:1},dusk:{hz:"#d3cfc6",d:200,f:270,tint:[.93,.92,.94],wet:0,rain:1},gold:{hz:"#e2d2b8",d:300,f:480,tint:[.96,.93,.92],wet:.85,rain:1}},ht=e.children.filter(N=>N.position.z<-95&&N.position.z>-200).concat([s]).map(N=>[N,N.position.z]),Pt="";return{canvas:n.domElement,boardCanvas:T,cam:i,U:bn,um:V,atlas:z,board(N,F,ct){ct!==Pt&&(Pt=ct,E2(T.getContext("2d"),1710,630,N,F),S.needsUpdate=!0)},size(N,F){st=N,q=F,n.setSize(N,F,!1);let ct={type:Hn};gt=new hn(N,F,{...ct,samples:4}),gt.depthTexture=new Qs(N,F),gt.depthTexture.type=vi,bt=new hn(N,F,ct),bn.refl.value=bt.texture,bn.res.value.set(N,F),Mt.uniforms.px.value.set(1/N,1/F)},crowdSprites(N){for(let pt=0;pt<16;pt++)D.save(),D.translate(pt%16*128,0),N(D,pt),D.restore();it=ni(z);let F=new fn({map:it,alphaTest:.5,side:Ve}),ct=ps(5);for(let pt of[-1,1])for(let At=0;At<4;At++){let St=[],I=[],oe=[],Qt=pt*(pt<0?60:55);for(let Gt=0;Gt<150;Gt++){let de=-76+Gt*1.02+ct()*.5,nt=ct()*16|0;if(Math.abs((de+7+78)%14-.5)<1)continue;let E=Qt+pt*(.7+At*1.5),y=2.55+At*.86,L=St.length/3,G=2.9,j=.72;St.push(E,y,de-j,E,y,de+j,E,y+G,de+j,E,y+G,de-j),I.push(nt/16,0,(nt+1)/16,0,(nt+1)/16,1,nt/16,1),oe.push(L,L+1,L+2,L,L+2,L+3)}let te=new un;te.setAttribute("position",new De(St,3)),te.setAttribute("uv",new De(I,2)),te.setIndex(oe),V.add(new Ae(te,F))}},set(N){let F=J[N.w];for(let[ct,pt]of ht)ct.position.z=pt+(N.sz||0);f.material.map=h[N.w]||(h[N.w]=A2(N.w)),f.material.needsUpdate=!0,f.rotation.y=N.sky||0,bn.hz.value.set(F.hz),bn.hzD.value=F.d,t.fog.color.set(F.hz),t.fog.near=20,t.fog.far=F.f||F.d*3,Mt.uniforms.tint.value.set(...F.tint),Mt.uniforms.gd.value={day:.18,rain:.35,dusk:.62,gold:.55}[N.w]??0,Mt.uniforms.ink.value=N.ink??.6,bn.wet.value=N.wet??F.wet,bn.rain.value=F.rain,bn.crowd.value=N.crowd??(F.rain?0:.93),V.visible=!!F.rain&&N.um!==0,bn.sh.value.set(...N.sh||[0,0,0,0]),bn.ring.value=N.ring||0,bn.dl.value.set(...N.dl||[0,0,0]);for(let ct of r)ct.visible=N.poles!==0;for(let ct of a)ct.visible=N.scr!==0;bn.t.value=N.t||0,p.visible=N.train!==0},look(N,F,ct,pt=0){i.fov=ct,i.near=.05,i.updateProjectionMatrix(),i.position.set(...N),i.up.set(0,1,0),i.lookAt(...F),i.rotateZ(pt),i.updateMatrixWorld(),f.position.set(N[0],0,N[2]);let At=Math.atan2(i.position.x-F[0],i.position.z-F[2]);for(let St of M)St.rotation.y=At},proj(N,F,ct){let pt=new B(N,F,ct).applyMatrix4(i.matrixWorldInverse),At=540/Math.tan(i.fov*Math.PI/360)/-pt.z;return{x:960+pt.x*At,y:540-pt.y*At,k:At,z:-pt.z}},render(){return bn.wet.value>0&&(c.visible=!1,e.scale.y=-1,n.setRenderTarget(bt),n.render(t,i),e.scale.y=1,c.visible=!0),n.setRenderTarget(gt),n.render(t,i),Mt.uniforms.a.value=gt.texture,Mt.uniforms.d.value=gt.depthTexture,n.setRenderTarget(null),n.render(vt,Dt),n.domElement}}}var He="#17102a",W=(n,t,e)=>n+(t-n)*e,Xt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ut=(n,t,e)=>(e=Xt((e-n)/(t-n)),e*e*(3-2*e)),dn=n=>1-Math.pow(1-Xt(n),3),Mn=n=>Math.pow(Xt(n),3),sr=n=>(n=Xt(n)-1,1+2.7*n*n*n+1.7*n*n),X=(n,t=0)=>{let e=Math.sin(n*127.1+t*311.7+3.3)*43758.5453;return e-Math.floor(e)};function at(n,t=!0,e=.36,i=new Path2D){let s=n.length,r=o=>t?n[(o+s)%s]:n[Xt(o,0,s-1)],a=o=>{let l=r(o-1),c=r(o),h=r(o+1);return c[2]?[0,0]:[(h[0]-l[0])*e,(h[1]-l[1])*e]};i.moveTo(n[0][0],n[0][1]);for(let o=0;o<(t?s:s-1);o++){let l=r(o),c=r(o+1),h=a(o),f=a(o+1),u=Math.hypot(c[0]-l[0],c[1]-l[1]),d=m=>{let p=Math.hypot(m[0],m[1]);return p>u*.45?u*.45/p:1},g=d(h),_=d(f);i.bezierCurveTo(l[0]+h[0]*g,l[1]+h[1]*g,c[0]-f[0]*_,c[1]-f[1]*_,c[0],c[1])}return t&&i.closePath(),i}function xe(n,t=1){let e=[],i=n.length,s=l=>n[Xt(l,0,i-1)];for(let l=0;l<i-1;l++)for(let c=0;c<10;c++){let h=c/10,f=s(l-1),u=s(l),d=s(l+1),g=s(l+2),_=m=>{let p=(d[m]-f[m])*.42,x=(g[m]-u[m])*.42,b=h*h,v=b*h;return(2*v-3*b+1)*u[m]+(v-2*b+h)*p+(-2*v+3*b)*d[m]+(v-b)*x};e.push([_(0),_(1),_(2)])}e.push(n[i-1]);let r=[],a=[];for(let l=0;l<e.length;l++){let c=e[Math.max(0,l-1)],h=e[Math.min(e.length-1,l+1)],f=h[0]-c[0],u=h[1]-c[1],d=Math.hypot(f,u)||1;f/=d,u/=d,r.push([e[l][0]-u*e[l][2],e[l][1]+f*e[l][2]]),a.push([e[l][0]+u*e[l][2],e[l][1]-f*e[l][2]])}let o=new Path2D;if(r.forEach((l,c)=>o[c?"lineTo":"moveTo"](l[0],l[1])),t){let l=e[e.length-1],c=Math.atan2(r[r.length-1][1]-l[1],r[r.length-1][0]-l[0]);o.arc(l[0],l[1],l[2],c,c-Math.PI,!0)}if(a.reverse().forEach(l=>o.lineTo(l[0],l[1])),t){let l=e[0],c=Math.atan2(a[a.length-1][1]-l[1],a[a.length-1][0]-l[0]);o.arc(l[0],l[1],l[2],c,c-Math.PI,!0)}return o.closePath(),o}var Nt=(n,t,e,i=e,s=0)=>{let r=new Path2D;return r.ellipse(n,t,e,i,s,0,7),r.closePath(),r},$t=n=>{let t=new Path2D;return n.forEach((e,i)=>t[i?"lineTo":"moveTo"](e[0],e[1])),t.closePath(),t},$=(n,t=.36)=>at(n,!1,t),R2=(()=>{let n=new Path2D;return n.rect(-9e3,-9e3,18e3,18e3),n})(),fu=(n,t,e,i=1,s=0,r=0)=>{let a=new Path2D(R2);return a.addPath(n,new DOMMatrix([i,0,0,i,t+s*(1-i),e+r*(1-i)])),a},P2=n=>{let t=n.getTransform();return Math.hypot(t.a,t.b)*1920/n.canvas.width||1},uu=(n,t,e)=>{let i=P2(n),s=t*i;return s<=e?t:(e+(s-e)*.18)/i};function H(n,t,e=3,i=He){n.strokeStyle=i,n.lineWidth=e,n.lineCap=n.lineJoin="round",n.stroke(t)}function Ht(n,t,e){n.fillStyle=e,n.fill(t)}var qe={x:-.75,y:-.66,rim:"#fdeec4",dim:null};function le(n,t){let e=t.L||qe;if(n.save(),t.a!=null&&(n.globalAlpha*=t.a),Ht(n,t.p,t.f),t.s||t.rw||t.d){if(n.save(),n.clip(t.p),t.under&&t.under(n),t.s){let i=(t.sw??20)*(qe.k||1);n.fillStyle=t.s,n.fill(fu(t.p,e.x*i,e.y*i),"evenodd")}t.rw&&(n.fillStyle=t.r||e.rim,n.fill(fu(t.p,-e.x*t.rw,-e.y*t.rw),"evenodd")),t.d&&t.d(n),n.restore()}t.lw!==0&&H(n,t.p,uu(n,t.lw??3.2,6),t.ic),t.t&&t.t(n),n.restore()}function ot(n,t,e=7,i=He){t=t.flat(9).filter(Boolean),n.save(),n.lineJoin=n.lineCap="round",n.strokeStyle=i;for(let s of t)s.no||(n.lineWidth=uu(n,(s.ow??e)*2,19),n.stroke(s.p));n.restore();for(let s of t)le(n,s)}var tt=(n,t,e,i,s,r)=>{n.save(),n.translate(t,e),n.rotate(s||0),Array.isArray(i)?n.scale(i[0],i[1]):n.scale(i,i),r(n),n.restore()},Hi=(n,t,e,i,s)=>{let r=t[0]-n[0],a=t[1]-n[1],o=Math.hypot(r,a),l=Xt(o,Math.abs(e-i)+.01,(e+i)*.9995),c=Math.acos(Xt((e*e+l*l-i*i)/(2*e*l),-1,1)),h=Math.atan2(a,r)+c*s;return[n[0]+Math.cos(h)*e,n[1]+Math.sin(h)*e]},du=(n,t,e)=>{let i=t[0]-n[0],s=t[1]-n[1],r=Math.hypot(i,s);return r<=e?t:[n[0]+i/r*e,n[1]+s/r*e]};function Gi(n,t,e,i,s=1,r="#fff"){n.save(),n.globalAlpha*=s,n.translate(t,e),n.rotate(.35),n.fillStyle=r;for(let[a,o,l]of[[1,.07,0],[.8,.06,1.57],[.45,.05,.8],[.45,.05,2.3]])n.save(),n.rotate(l),n.beginPath(),n.moveTo(-i*a,0),n.quadraticCurveTo(0,-i*o,i*a,0),n.quadraticCurveTo(0,i*o,-i*a,0),n.fill(),n.restore();n.beginPath(),n.arc(0,0,i*.13,0,7),n.fill(),n.restore()}function pu(n,t,e,i,s,r=1){n.save(),n.globalAlpha*=r,n.globalCompositeOperation="screen";let a=n.createRadialGradient(t,e,0,t,e,i);a.addColorStop(0,s),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(t-i,e-i,2*i,2*i),n.restore()}function yi(n,t,e=7,i=1,s=1,r=0){let a=Math.max(2,Math.ceil(t.length*s)),o=t.slice(0,a).map((c,h)=>[c[0]+(X(h,i)-.5)*2.4,c[1]+(X(h,i+9)-.5)*2.4,c[2]]),l=at(o,!!r&&s>=1);n.save(),n.globalAlpha*=.35,H(n,l,e*1.5,"#fff"),n.globalAlpha/=.35,n.globalAlpha*=.96,H(n,l,e*.78,"#fdfcff"),n.restore()}var I2=Math.PI;var rr=(n,t,e)=>n+(t-n)*e,L2=(n=0,t=0,e=0)=>[n,t,e],Yc=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],Hc=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Zc=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],D2=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Or=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ro=n=>Math.hypot(...n),ar=n=>{let t=ro(n)||1;return[n[0]/t,n[1]/t,n[2]/t]},vu=(n,t,e)=>[rr(n[0],t[0],e),rr(n[1],t[1],e),rr(n[2],t[2],e)],xu={V:L2,add:Yc,sub:Hc,mul:Zc,dot:D2,cross:Or,len:ro,nor:ar,mix:vu},Un=(n,t)=>{let e=Math.cos(t),i=Math.sin(t);return[n[0]*e+n[2]*i,n[1],-n[0]*i+n[2]*e]},vs=(n,t)=>{let e=Math.cos(t),i=Math.sin(t);return[n[0],n[1]*e-n[2]*i,n[1]*i+n[2]*e]},oo=(n,t)=>{let e=Math.cos(t),i=Math.sin(t);return[n[0]*e-n[1]*i,n[0]*i+n[1]*e,n[2]]},to=6e4,U2=3e5,bi,ye,Ze,kr,ao,qi,Je,_s,yu,so=new Uint8Array(768*4),Br,Ke,Xn,zr,Vr,gs,Gc,Wc,bu,eo,no,Xc,Wi=0,Xi=0,Vc,N2=`in float pid;in vec3 loc;uniform mat4 LV;out vec3 vN,vL,vW;flat out int vP;uniform float per,tilt;
vec3 warp(vec3 p){float k=1.+p.z*per;return vec3(p.x*k,(p.y-330.)*k+330.-p.z*tilt,p.z);}`,F2=`precision highp float;precision highp int;in vec3 vN,vL,vW;flat in int vP;uniform sampler2D pal,sm;uniform int mode;uniform vec3 L,RL,rim;uniform float rimw,thr;uniform mat4 LM;out vec4 o;
vec4 P(int i){return texelFetch(pal,ivec2(i,vP),0);}
void main(){vec4 m=P(6),e=P(7);int k=int(m.x*255.+.5);vec3 q=vL;int z=0;float ln=0.;vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
 // zones: 0 main, 1 second colour, 2 third colour. q.x across, q.y along, q.z front
 float ax=abs(q.x);bool fr=q.z>0.;
 if(k==1){float r=q.y-(fr?.70:.84);if(r>0.&&ax<.34*pow(cl0(r/.30),.42)+.02)z=1;if(q.y>.66&&ax>.99-1.15*(q.y-.72))z=1;if(q.y>1.0)z=1;}
 else if(k==2){if(fr&&ax<(q.y-.66)*1.05)z=1;if(q.y>1.0)z=1;}
 else if(k==3){float yk=.76-.07*(1.-smoothstep(0.,.8,ax));if(q.y>yk)z=1;if(q.y<.015)z=1;if(fr&&q.y>.86&&ax<(q.y-.86)*1.3)z=2;if(fr&&abs(q.x)<.008)ln=1.;}
 else if(k==4){if(q.y>.945)z=1;}
 else if(k==5){if(q.y>.85+q.x*.17)z=1;}
 else if(k==6){if(fr&&ax<.20+.55*smoothstep(.60,1.,q.y))z=1;if(q.y>1.01)z=1;}
 else if(k==7){if(fr&&q.y>.50&&ax<(q.y-.50)*.95)z=1;if(fr&&q.y>.30&&ax<.055+.05*smoothstep(.9,.3,q.y)&&q.y<.97)z=2;if(fr&&q.y<=.30&&abs(q.x)<.008)ln=1.;}
 else if(k==8){if(q.y>.90)z=1;}
 else if(k==9){if(q.y<.20)z=1;}
 else if(k==10){if(q.y>.985)z=1;}
 else if(k==11){if(q.y>.66-.14*(1.-ax)&&q.y<1.1)z=1;}
 else if(k==12){if(q.y<.24)z=1;if(q.y>.945)z=2;}
 else if(k==13){if(fr&&ax<(q.y-.72)*1.25)z=1;}
 else if(k==15){float w=.82+.012*sin(q.x*6.+1.);if(q.y>w)z=1;}
 else if(k==14){if(ax<.075)z=1;}
 float nl=dot(n,L);float lit=step(thr,nl);
 if(mode==0){vec4 s=LM*vec4(vW,1.);vec3 c=s.xyz*.5+.5;float d=texture(sm,c.xy).x;if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.&&c.z-d>.0065)lit=0.;
  vec3 a=P(z*2).rgb,b=P(z*2+1).rgb;vec3 col=mix(b,a,lit);if(ln>0.)col=b*.75;
  float r=dot(n,RL);if(m.y>0.&&r>1.-rimw&&n.z<.62&&vW.y>8.)col=mix(col,rim,m.y);
  o=vec4(col,1.);}
 else {float g=P(z*2).a*255.;bool gg=g<250.;o=vec4(gg?(g+96.)/128.:(float(vP)+1.)/128.,gg?0.:float(z)/4.,clamp(vW.z/800.+.5,0.,1.),1.);}}`.replace("void main()",`float cl0(float x){return clamp(x,0.,1.);}
void main()`),O2=`precision highp float;uniform sampler2D a,d;uniform vec2 px;uniform float ow,iw,chalk,seed;uniform vec3 ink;in vec2 v0;out vec4 o;
float nz(vec2 p){return sin(p.x*41.+seed*7.)*sin(p.y*37.+seed*3.)+.6*sin(p.x*97.+p.y*83.+seed*11.);}
void main(){vec2 v=v0;if(chalk>.5)v+=vec2(nz(v0*px.yx/px.x*3.),nz(v0.yx*3.+4.))*iw*.55*px;vec4 c=texture(a,v),q=texture(d,v);float al=q.a;float e=0.;if(chalk>.5){for(int i=0;i<12;i++){float t=float(i)*.5236;vec2 w=vec2(cos(t),sin(t));vec4 r=texture(d,v+w*iw*px);if((r.a<.5)!=(al<.5))e=1.;else if(al>.5){float dz=abs(r.b-q.b)*800.;if(abs(r.r-q.r)>.003||abs(r.g-q.g)>.1||dz>16.)e=1.;}}o=vec4(e);return;}if(al<.5){for(int i=0;i<20;i++){float t=float(i)*.31416;vec2 w=vec2(cos(t),sin(t));e=max(e,step(.5,texture(d,v+w*ow*px).a));e=max(e,step(.5,texture(d,v+w*ow*.55*px).a));}o=vec4(ink,1.)*e;return;}
 for(int i=0;i<8;i++){float t=float(i)*.7854;vec2 w=vec2(cos(t),sin(t));vec4 r=texture(d,v+w*iw*px);if(r.a<.5)continue;float dz=(r.b-q.b)*800.;bool same=abs(r.r-q.r)<.003;float g=floor(q.r*128.+.5),h=floor(r.r*128.+.5);
  if(!same){if(dz>-2.)e=1.;}else if(abs(r.g-q.g)>.1)e=max(e,.85);else if(dz>(q.r>.752?9.:16.))e=1.;}
 o=vec4(mix(c.rgb,ink,e),1.);}`;function B2(){let n=document.createElement("canvas");Ke=new js({canvas:n,alpha:!0,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0}),Ke.setPixelRatio(1),Ke.autoClear=!0,Ke.setClearColor(0,0),bi=new un,ye=new Float32Array(to*3),Ze=new Float32Array(to*3),kr=new Float32Array(to*3),ao=new Float32Array(to),qi=new Uint32Array(U2);for(let[t,e,i]of[["position",ye,3],["normal",Ze,3],["loc",kr,3],["pid",ao,1]]){let s=new gn(e,i);s.setUsage(Yf),bi.setAttribute(t,s)}bi.setIndex(new gn(qi,1)),Br=new Va(so,8,96,En),Br.minFilter=Br.magFilter=ke,gs=new en({glslVersion:Ks,side:Ve,uniforms:{pal:{value:Br},sm:{value:null},mode:{value:0},L:{value:new B},RL:{value:new B},rim:{value:new B},rimw:{value:.4},thr:{value:.1},LM:{value:new Ce},LV:{value:new Ce},per:{value:0},tilt:{value:0}},vertexShader:N2+"void main(){vN=normal;vL=loc;vW=position;vP=int(pid+.5);gl_Position=projectionMatrix*viewMatrix*vec4(warp(position),1.);}",fragmentShader:F2}),gs.sh=new en({side:Ve,glslVersion:Ks,uniforms:{LM:gs.uniforms.LM},vertexShader:"uniform mat4 LM;void main(){gl_Position=LM*vec4(position,1.);}",fragmentShader:"precision highp float;out vec4 o;void main(){o=vec4(gl_FragCoord.z);}"}),Vr=new Ae(bi,gs),Vr.frustumCulled=!1,zr=new zi,zr.add(Vr),Xn=new Rr(-1,1,1,-1,.1,4e3),Xn.position.set(0,0,2e3),Xc=new hn(900,900,{type:Vn,format:Ja,minFilter:ke,magFilter:ke}),Gc=new en({glslVersion:Ks,uniforms:{a:{value:null},d:{value:null},px:{value:new Ot},ow:{value:4},iw:{value:1.5},ink:{value:new B(23/255,16/255,42/255)},chalk:{value:0},seed:{value:0}},vertexShader:"out vec2 v0;void main(){v0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:O2,transparent:!1,blending:ti,depthTest:!1}),Wc=new zi,Vc=new Ae(new nn(2,2),Gc),Vc.frustumCulled=!1,Wc.add(Vc),bu=new ki}var qc=n=>{if(n[0]!="#")return[200,200,200];let t=parseInt(n.slice(1),16);return[t>>16,t>>8&255,t&255]};function lo(){Ke||B2(),Je=_s=yu=0}function Se(n,t=0,e=1){let i=yu++;for(let s=0;s<3;s++){let r=n[s]||n[0],a=qc(r.f),o=qc(r.s);so.set([...a,r.g||255],(i*8+s*2)*4),so.set([...o,255],(i*8+s*2+1)*4)}return so.set([t,e*255,0,255],(i*8+6)*4),i}var mu=(n,t,e)=>(ye[Je*3]=n[0],ye[Je*3+1]=n[1],ye[Je*3+2]=n[2],Ze[Je*3]=Ze[Je*3+1]=Ze[Je*3+2]=0,kr[Je*3]=t[0],kr[Je*3+1]=t[1],kr[Je*3+2]=t[2],ao[Je]=e,Je++),io=(n,t,e)=>{qi[_s++]=n,qi[_s++]=t,qi[_s++]=e};function sn(n,t,e=22,i,s=[1,1]){let r=Je,a=t.length;for(let l=0;l<a;l++){let c=t[l];for(let h=0;h<=e;h++){let f=h/e*2*I2,u=Math.cos(f),d=Math.sin(f),g=c.e||1,_=Math.sign(u)*Math.pow(Math.abs(u),g),m=Math.sign(d)*Math.pow(Math.abs(d),g),p=i?i(f,l/(a-1),c):1,x=_*c.rx*p,b=m*(d>0?c.rf:c.rb??c.rf)*p;mu([c.o[0]+c.x[0]*x+c.z[0]*b,c.o[1]+c.x[1]*x+c.z[1]*b,c.o[2]+c.x[2]*x+c.z[2]*b],[c.lx?x/c.lx:_,c.y??l/(a-1),m],n)}}let o=e+1;for(let l=0;l<a-1;l++)for(let c=0;c<e;c++){let h=r+l*o+c,f=h+1,u=h+o,d=u+1;io(h,u,f),io(f,u,d)}for(let l of[0,1])if(s[l]){let c=l?a-1:0,h=t[c],f=mu(h.o,[0,h.y??l,0],n);for(let u=0;u<e;u++){let d=r+c*o+u;l?io(d,f,d+1):io(d,d+1,f)}}}function Fe(n,t,e,{seg:i=16,z0:s=[0,0,1],flat:r=1,mod:a,sub:o=5,round:l=[1,1],e:c=1,loc0:h=0,loc1:f=1}={}){let u=[],d=t.length,g=(T,S,C,R,w)=>{let M=P=>.5*(2*S[P]+(-T[P]+C[P])*w+(2*T[P]-5*S[P]+4*C[P]-R[P])*w*w+(-T[P]+3*S[P]-3*C[P]+R[P])*w*w*w);return[M(0),M(1),M(2)]};for(let T=0;T<d-1;T++)for(let S=0;S<o;S++)u.push(d==2?vu(t[0],t[1],S/o):g(t[Math.max(0,T-1)],t[T],t[T+1],t[Math.min(d-1,T+2)],S/o));u.push(t[d-1]);let _=u.length,m=[],p=[0];for(let T=1;T<_;T++)p.push(p[T-1]+ro(Hc(u[T],u[T-1])));let x=p[_-1]||1;for(let T=0;T<_;T++){let S=ar(Hc(u[Math.min(_-1,T+1)],u[Math.max(0,T-1)])),C=ar(Or(S,s));ro(Or(S,s))<.08&&(C=ar(Or(S,[0,1,.01])));let R=Or(C,S),w=p[T]/x,M=typeof e=="function"?e(w):rr(e[0],e[1],w);m.push({o:u[T],x:C,z:R,rx:M,rf:M*r,y:rr(h,f,w),e:c,d:S})}let b=(T,S)=>{let C=[];for(let R of[.35,.7,.93]){let w=Math.sqrt(1-R*R);C.push({...T,o:Yc(T.o,Zc(T.d,S*R*T.rx*.9)),rx:T.rx*w,rf:T.rf*w})}return C},v=m;l[0]&&(v=b(m[0],-1).reverse().concat(v)),l[1]&&(v=v.concat(b(m[_-1],1))),sn(n,v,i,a&&((T,S,C)=>a(T,C.y)))}function Yi(n,t,e,i,s,{seg:r=14,yaw:a=0,rx0:o=0,rz0:l=0,ly:c}={}){let h=[];for(let f=0;f<=9;f++){let u=rr(-1.45,1.45,f/9),d=[1,0,0],g=[0,0,1],_=[0,1,0],m=p=>Un(vs(oo(p,l),o),a);d=m(d),g=m(g),_=m(_),h.push({o:Yc(t,Zc(_,Math.sin(u)*i)),x:d,z:g,rx:Math.cos(u)*e,rf:Math.cos(u)*s,y:c??f/9})}sn(n,h,r)}function Kc(n,t=0){let e=Math.cos(n),i=Math.sin(n),s=Math.cos(t),r=Math.sin(t);for(let a=0;a<Je;a++){let o=a*3,l=ye[o],c=ye[o+2];if(ye[o]=l*e+c*i,ye[o+2]=-l*i+c*e,t){let h=ye[o+1],f=ye[o+2];ye[o+1]=h*s-f*r,ye[o+2]=h*r+f*s}}}function k2(){for(let t=0;t<_s;t+=3){let e=qi[t]*3,i=qi[t+1]*3,s=qi[t+2]*3,r=ye[i]-ye[e],a=ye[i+1]-ye[e+1],o=ye[i+2]-ye[e+2],l=ye[s]-ye[e],c=ye[s+1]-ye[e+1],h=ye[s+2]-ye[e+2],f=a*h-o*c,u=o*l-r*h,d=r*c-a*l;for(let g of[e,i,s])Ze[g]+=f,Ze[g+1]+=u,Ze[g+2]+=d}let n=new Map;for(let t=0;t<Je;t++){let e=(ye[t*3]*20|0)+"_"+(ye[t*3+1]*20|0)+"_"+(ye[t*3+2]*20|0)+"_"+ao[t],i=n.get(e);if(i===void 0)n.set(e,t);else{let s=t*3,r=i*3;for(let a=0;a<3;a++){let o=Ze[s+a]+Ze[r+a];Ze[s+a]=Ze[r+a]=o}}}for(let t=0;t<Je;t++){let e=t*3,i=Math.hypot(Ze[e],Ze[e+1],Ze[e+2])||1;Ze[e]/=i,Ze[e+1]/=i,Ze[e+2]/=i}}var gu=new Ce,_u=new Ce;function co(n,t={}){k2();let e=n.getTransform(),i=Math.hypot(e.a,e.b);e.a<0&&(t={...t,flip:1});let s=n.canvas.width,r=n.canvas.height,a=1e9,o=-1e9,l=1e9,c=-1e9,h=t.per??35e-5,f=t.tilt??.16;for(let D=0;D<Je;D++){let V=ye[D*3+2],it=1+V*h,K=ye[D*3]*it,st=(ye[D*3+1]-330)*it+330-V*f;K<a&&(a=K),K>o&&(o=K),st<l&&(l=st),st>c&&(c=st)}let u=14/Math.max(.2,i)+12;a-=u,o+=u,l-=u,c+=u;let d=e.inverse(),g=[[-20,-20],[s+20,-20],[s+20,r+20],[-20,r+20]].map(D=>d.transformPoint(new DOMPoint(D[0],D[1]))),_=g.map(D=>D.x),m=g.map(D=>-D.y);if(a=Math.max(a,Math.min(..._)),o=Math.min(o,Math.max(..._)),l=Math.max(l,Math.min(...m)),c=Math.min(c,Math.max(...m)),o-a<1||c-l<1)return;let p=Math.min(i<.5?2:1.6,1900/((o-a)*i),1900/((c-l)*i)),x=Math.max(4,Math.ceil((o-a)*i*p)),b=Math.max(4,Math.ceil((c-l)*i*p));if(x>Wi||b>Xi){Wi=Math.max(Wi,x),Xi=Math.max(Xi,b),Ke.setSize(Wi,Xi,!1);for(let D of[eo,no])D&&D.dispose();eo=new hn(Wi,Xi,{minFilter:ke,magFilter:ke}),no=new hn(Wi,Xi,{minFilter:ke,magFilter:ke,type:us})}for(let D of["position","normal","loc","pid"]){let V=bi.attributes[D];V.clearUpdateRanges(),V.addUpdateRange(0,Je*V.itemSize),V.needsUpdate=!0}bi.index.clearUpdateRanges(),bi.index.addUpdateRange(0,_s),bi.index.needsUpdate=!0,bi.setDrawRange(0,_s),Br.needsUpdate=!0;let v=gs.uniforms,T=t.flip?-1:1,S=ar([qe.x*T*.95,.62,qe.m>1.5?.42:.62]);v.L.value.set(...S),v.RL.value.set(...ar([qe.x*T*1.1,.38,-.42]));let C=qc(qe.rim||"#fdeec4");v.rim.value.set(C[0]/255,C[1]/255,C[2]/255),v.rimw.value=t.rimw??.36,v.thr.value=t.thr??(qe.m>1.5?.2:.06),v.per.value=h,v.tilt.value=f,gu.lookAt(new B(...S),new B(0,0,0),new B(0,1,0));let R=gu.clone().transpose();_u.makeOrthographic(-520,520,520,-520,-1100,1100);let w=new Ce().makeTranslation(0,-400,0);v.LM.value.copy(_u).multiply(R).multiply(w),v.sm.value=null,Vr.material=gs.sh,Ke.setRenderTarget(Xc),Ke.setClearColor(16777215,1),Ke.clear(),Ke.render(zr,Xn),Ke.setClearColor(0,0),Vr.material=gs,v.sm.value=Xc.texture,Xn.left=a,Xn.right=a+Wi/(i*p),Xn.bottom=c-Xi/(i*p),Xn.top=c,Xn.updateProjectionMatrix(),Xn.updateMatrixWorld(),v.mode.value=0,Ke.setRenderTarget(eo),Ke.render(zr,Xn),v.mode.value=1,Ke.setRenderTarget(no),Ke.render(zr,Xn),Ke.setRenderTarget(null);let M=Gc.uniforms;M.a.value=eo.texture,M.d.value=no.texture,M.px.value.set(1/Wi,1/Xi);let P=i*1920/s,z=(D,V)=>{let it=D*P;return(it<=V?it:V+(it-V)*.18)*s/1920*p};M.ow.value=Math.max(1.1,z(t.ow??3.7,8.5)),M.iw.value=Math.max(.8,z((t.lw??2.1)*.55,2.4)),M.chalk.value=t.chalkl?1:0,M.seed.value=t.seed||0,t.chalkl&&(M.iw.value=t.chalkl*i*p*.5),Ke.render(Wc,bu),n.save(),n.imageSmoothingQuality="high",n.drawImage(Ke.domElement,0,0,x,b,a,-c,x/(i*p),b/(i*p)),n.restore()}var Jc=(n,t=35e-5,e=.16)=>{let i=1+n[2]*t;return[n[0]*i,-((n[1]-330)*i+330-n[2]*e)]};var{add:ee,sub:Sn,mul:fe,cross:jc,nor:Ge,len:wu,mix:Zi,dot:Tu}=xu,fo=Math.PI,Hr=[1,0,0],Gr=[0,0,1],rn=(n,t)=>({f:n,s:t}),$c=rn("#f2eff2","#a9a1c0"),he=(n,t,e)=>Math.exp(-((n-t)*(n-t))/(e*e));function Mu(n,t,e,i,s){let r=Sn(t,n),a=wu(r)||1,o=Xt(a,Math.abs(e-i)+2,(e+i)*.998);r=fe(r,1/a);let l=ee(n,fe(r,o)),c=(e*e+o*o-i*i)/(2*o),h=Math.sqrt(Math.max(0,e*e-c*c)),f=Sn(s,fe(r,Tu(s,r)));return f=Ge(f),{e:ee(ee(n,fe(r,c)),fe(f,h)),w:l}}function Au(n,t,e,i,s,r,a,o=0){e=Ge(e);let l=Ge(Sn(i,fe(e,Tu(i,e)))),c=fe(jc(e,l),s),h=(g,_,m)=>ee(ee(ee(t,fe(e,g*r)),fe(l,_*r)),fe(c,m*r)),f=a=="fist"||a=="grip",u=f?1.35:a=="flat"?.05:.3;sn(n,[[-4,8,7],[4,10.5,8],[14,14,8.5],[25,15.5,8],[32,15,7]].map(([g,_,m],p)=>({o:h(g,0,0),x:l,z:c,rx:_*r,rf:m*r,y:p/4,e:.8})),12);for(let g=0;g<4;g++){let _=10.5-g*7.2,m=[15,17,16,12.5][g],p=[4.6,4.7,4.5,3.9][g],x=u*(.75+.13*g),b=[29+(g==1?1:0),_,0],v=[h(...b)];for(let T=0;T<3;T++){let S=m*[1,.72,.56][T];b=[b[0]+Math.cos(x)*S,b[1]+(f?0:(1.5-g)*.8),b[2]+Math.sin(x)*S],v.push(h(...b)),x+=f?1.45:u*.9}Fe(n,v,T=>p*r*(1-.22*T),{seg:8,sub:2,z0:c})}Fe(n,(f?[[6,10,3],[17,18,12],[27,12,19],[31,2,20]]:[[5,9,2],[14,19,5],[25,24,8],[34,24,9]]).map(g=>h(...g)),g=>(6-1.7*g)*r,{seg:8,sub:3,z0:c})}var ho=[[-51,9,15,2,12],[-48,17,24,6,8],[-40,24,30,14,4],[-26,29,33,24,1],[-10,32.5,34.5,33,0],[4,34,34,38,0],[18,34,34.5,40,0],[32,32,32,39,0],[40,28.6,28.6,35,0],[47,23.4,23.4,28.5,-1],[52,16.6,16.6,20,-2],[55,9.6,9.6,12,-2],[56.4,3,3,4,-3]],uo=n=>{let t=0;for(;t<ho.length-2&&ho[t+1][0]<n;)t++;let e=ho[t],i=ho[t+1],s=Xt((n-e[0])/(i[0]-e[0]));return[1,2,3,4].map(r=>W(e[r],i[r],s))};function Eu(n,t,e){let i=n.skin,s=(n.fs||1)*(n.hk||1),r=(n.fw||38)/38,a=(n.fh||59)/59,o=n.hair||rn("#2b1d2b","#170f1d"),l=n.hst||"short",c=n.jaw3||1,h=(v,T,S)=>ee(t,e([v*r*s,T*a*s,S*s])),f=e(Hr),u=e(Gr),d=(v,T=1,S=1)=>{let[C,R,w,M]=uo(Xt(v,-51,55)),P=v<-20?W(c,1,Xt((v+51)/31)):1;return{o:h(0,v,M),x:f,z:u,rx:C*r*s*T*P,rf:R*s*T*S,rb:w*s*T,y:(v+51)/106}},g=Se([{...i,g:0}],0,n.rim3??1);sn(g,[-51,-49.5,-46,-41,-34,-26,-16,-6,4,14,24,34,40,47,52,55,56.4].map(v=>d(v)),30,(v,T,S)=>{let C=S.y*106-51,R=Math.cos(v),w=Math.sin(v);if(w<=0)return 1;let M=he(Math.abs(R),.42,.2)*he(C,2,8)*-.05,P=he(C,14,6)*.025*w,z=he(Math.abs(R),.62,.2)*he(C,-12,9)*.035,D=he(R,0,.3)*he(C,-27,8)*.03;return 1+M+P+z+D}),Fe(g,[h(0,8,31),h(0,-3,35.5),h(0,-11,39.5),h(0,-15,35)],v=>(2.6+2.8*he(v,.72,.3))*s*(n.nose||1),{seg:10,sub:3});for(let v of[-1,1])Yi(g,h(v*4.2,-12.5,36.5),3*s,2.6*s,4*s,{seg:8});for(let v of[-1,1])Yi(Se([{...i,g:0}],0,1),h(v*35.5,-3,-3),4.2*s,10.5*s,7.5*s,{seg:10,yaw:0});let m=(v,T,S,{y0:C=-51,y1:R=56.4,top:w=0,rim:M=1,jag:P=0,n:z=40,e:D=1}={})=>{let V=Se([v],0,M),it=[];for(let st=0;st<=z;st++){let q=st/z;it.push(W(C,R,Math.sin(q*fo/2)*.55+q*.45))}let K=it.map(st=>{let q=d(st),gt=Xt((st-18)/37);if(q.o=h(0,st+w*gt,uo(Xt(st,-51,55))[3]),q.e=D,w&&st>30){let bt=d(30),Mt=D<1?Xt(1-(st-46)/9*.35):1-.55*Math.pow(Xt((st-30)/25),2);q.rx=Math.max(q.rx,bt.rx*Mt),q.rf=Math.max(q.rf,bt.rf*Mt),q.rb=Math.max(q.rb,bt.rb*Mt)}return q.Y=st,q});return sn(V,K,56,(st,q,gt)=>{let bt=T(st)+(P?P*Math.sin(st*13+Math.cos(st*7)*2):0);return gt.Y>bt?S(st,gt.Y):.9}),V},p=v=>Xt(Math.sin(v)*1.5+.1),x=v=>Math.abs(Math.cos(v)),b=(v,T,S,C=.86)=>R=>{let w=Math.sin(R),M=Math.abs(Math.cos(R));return w<0?W(T,S,Xt(-w*1.4)):M>C?T:W(v,v-5,M*M)};if(l!="none")if(l=="bald")m(o,b(38,16,-14),()=>1.012,{rim:.6});else if(l=="buzz")m(o,b(27,2,-30),()=>1.045);else if(l=="short")m(o,b(25,-2,-34),(v,T)=>1.1+.03*Math.sin(v*5+T*.1),{top:7,jag:2});else if(l=="spike"){m(o,b(27,-4,-32),(T,S)=>1.09+.05*Math.sin(T*9),{top:12,jag:3});let v=Se([o],0,1);for(let T=0;T<9;T++){let S=(T-4)*7.6,C=31-S*S*.018,R=X(T,5);Fe(v,[h(S*.95,27,C),h(S*1.12-1,46+R*4,C+3),h(S*1.22+3,59+R*7-S*S*.007,C-16),h(S*1.3+6,65+R*9-S*S*.012,C-42),h(S*1.36+9,64+R*12-S*S*.016,C-68)],w=>(9.5+1.5*he(w,.35,.3)-8.7*w)*s,{seg:10,sub:4})}for(let T of[-1,1])for(let S=0;S<4;S++)Fe(v,[h(T*32,8+S*8,22-S*9),h(T*38,20+S*7,17-S*10),h(T*35,34+S*6,8-S*10)],C=>(7.5-3*C)*s,{seg:8,sub:3})}else if(l=="slick")m(o,b(27,4,-34,.994),(v,T)=>T>30?1.1+.012*Math.sin(v*17):1.075,{top:5,e:.55,n:48});else if(l=="curly"){m(o,b(27,0,-30),()=>1.12,{top:8});let v=Se([o],0,.7);for(let T=0;T<40;T++){let S=W(-26,62,T*.618%1),C=T*2.4,R=uo(Xt(S,-51,50));if(Math.sin(C)>.2&&S<30)continue;let w=S>40?.8:1.13;Yi(v,h(Math.cos(C)*R[0]*w,S,Math.sin(C)*(Math.sin(C)>0?R[1]:R[2])*w),13*s,13*s,13*s,{seg:8})}}else if(l=="bob")m(o,b(25,-50,-51),(v,T)=>1.16+.16*Xt((20-T)/60)+.012*Math.sin(v*14),{top:9,y0:-54,n:30});else if(l=="long"){m(o,b(28,-51,-51),(T,S)=>1.13+.05*Xt((20-S)/60)+.012*Math.sin(T*14),{top:7,y0:-54});let v=Se([o],0,.8);Fe(v,[h(0,0,-30),h(0,-50,-34),h(0,-95,-34),h(0,-128,-30)],T=>(34-16*T)*s,{seg:14,flat:.42,mod:T=>1+.05*Math.sin(T*9)})}else if(l=="pony"){m(o,b(29,2,-26),(T,S)=>1.06+.012*Math.sin(T*16),{top:4});let v=Se([o],0,.8);Fe(v,[h(0,14,-40),h(-6,-20,-56),h(-10,-62,-50),h(-6,-104,-44)],T=>(10-6*T)*s,{seg:10}),Fe(v,[h(9,36,33),h(17,18,39),h(15,-8,41),h(12,-24,38)],T=>(2.6-1.6*T)*s,{seg:6})}else if(l=="cap"||l=="helmet"){m(n.capc&&typeof n.capc=="string"?rn(n.capc,"#5d5a70"):o,b(20,9,2),(T,S)=>1.13,{top:6,rim:1});let v=Se([n.capb||o],0,1);if(sn(v,[0,1,2,3,4].map(T=>({o:h(0,22-T*1.6,28+T*7),x:f,z:e([0,1,0]),rx:(31-T*T*1.35)*s*r,rf:2.4*s,y:T/4})),16),l=="cap"){let T=Se([n.hair2||rn("#4a3230","#2c1b22")],0,.5);sn(T,[-26,-18,-8,2,12].map(S=>d(S)),30,(S,C,R)=>Math.sin(S)<.12?1.04:.9)}}else l=="beanie"&&m(o,b(19,8,-6),(v,T)=>T<W(24,12,x(v))?1.17:1.12,{top:12});return n.beard&&m(o,v=>{let T=Math.sin(v),S=Math.abs(Math.cos(v));return-60},(v,T)=>{let S=Math.sin(v),C=Math.abs(Math.cos(v));if(S<-.34)return .9;let R=C>.992?24:C>.9?W(-27,-17,(C-.9)/.092):C>.42?-27:W(-21,-27,C/.42);return T<R?1.05+.06*he(T,-42,14)+.012*Math.sin(v*19+T*.4):.9},{y0:-56,y1:26,n:44}),{P:h,k:s}}function Cu(n,t,e,i,s,r){let a=t.mouth||"flat",o=t.skin,l=t.beardC||t.hair||{s:"#170f1d"},c=0,h=(m,p)=>{let[x,b]=uo(p),v=Xt(1-m/x*(m/x),.02,1);return[m,p,b*Math.sqrt(v)+.6]},f=(m,p,x=0)=>{let b=h(m,p);return s(e(b[0],b[1],b[2]+x))},u=m=>m.map(p=>[...f(p[0],p[1],p[3]||0),p[2]]),d=t.flw||2.1,g=t.eye||(t.beard?.78:1),_=(t.bk3,1);n.save();for(let m of[-1,1]){let p=m*14.5;if(i(h(p,3))<.12)continue;let x=g*.95,b=8.2*x,v=5.2*x-Math.max(0,t.angry||0)*.3;if(t.closed)H(n,$(u([[p-8,1],[p,-2],[p+8,1]])),d*1.15);else{let C=[[p-b,1.2],[p-b*.4,v],[p+b*.4,v],[p+b,1.4]],R=[[p+b*.4,-3.2*x],[p-b*.4,-3.2*x]],w=at(u([...C,...R]));Ht(n,w,"#fbf8f4"),n.save(),n.clip(w);let M=(t.look3||0)*3.4,P=f(p+M,1),z=4.2*x,D=Math.abs(f(p+M+z,1)[0]-f(p+M-z,1)[0])/2;Ht(n,Nt(P[0],P[1],D,z*1.05),t.iris||"#4a2e2a"),Ht(n,Nt(P[0],P[1],D*.5,z*.55),He),Ht(n,Nt(P[0]-D*.35,P[1]-z*.45,D*.26,z*.26),"#fff"),n.restore(),H(n,$(u(C)),d*1.15),H(n,$(u([[p-b*.6,-3.4*x],[p+b*.5,-3.4*x]])),d*.5,o.l||o.s),H(n,$(u([[p-b*.7,8.6*x],[p+b*.7,8.8*x]])),d*.5,o.l||o.s)}let T=13+(t.brow||0)*.8,S=(t.angry||0)*.8;H(n,$(u([[p-m*9.5,T-S],[p+m*1,T+2.6],[p+m*10,T-1+S*.2]])),t.bw||3.1,l.s)}if(i(h(0,-12))>.05){let m=qe.x<0?1:-1;H(n,$(u([[m*4,2,0,2],[m*5.2,-10,0,5],[m*2,-15.5,0,4],[-m*4,-14.6,0,3]])),d*.7,o.l||o.s)}if(i(h(0,-27))>-.05){let p=t.mw||(a=="teeth"?t.beard?21:17:a=="smile"?11:8);if(a=="flat"||a=="small")H(n,$(u([[-p,-27.5],[0,-27.5+.8],[p,-27.5]])),d*.9),H(n,$(u([[-p*.4,-27.5-5],[p*.4,-27.5-5]])),d*.5,o.l||o.s);else if(a=="smile")H(n,$(u([[-p,-27.5+2.4],[0,-27.5-2],[p,-27.5+2.6]])),d),H(n,$(u([[-4,-27.5-6],[4,-27.5-6]])),d*.5,o.l||o.s);else if(a=="o"){let x=at(u([[-5,-27.5],[0,-23.1],[5,-27.5],[0,-33.1]]));Ht(n,x,"#6d2438"),H(n,x,d*.8)}else if(a=="talk"){let x=at(u([[-9,-26.5],[0,-24.5],[9,-26.5],[5,-31.5],[-5,-31.5]]));Ht(n,x,"#6d2438"),n.save(),n.clip(x),H(n,$(u([[-9,-27.5+2],[9,-27.5+2]])),3,"#fbf6ee"),n.restore(),H(n,x,d*.8)}else if(a=="teeth"){let x=at(u([[-p,-24.5,1],[0,-27],[p,-24.5,1],[p*.65,-33.1],[0,-35.1],[-p*.65,-33.1]]));Ht(n,x,"#fdf8ee"),H(n,x,d),H(n,$(u([[-p*.85,-27.5-1.6],[0,-27.5-3],[p*.85,-27.5-1.6]])),d*.4);for(let b=-3;b<4;b++)H(n,$(u([[b*p*.24,-27.5+2],[b*p*.22,-27.5-6]]),0),d*.35)}if(t.mous){let b=at(u([[-11,-23.5,1],[-4,-18.5],[4,-18.5],[11,-23.5,1],[0,-22]]));Ht(n,b,typeof t.mous=="string"?t.mous:"#a7a0ab"),H(n,b,d*.6)}t.beard&&H(n,$(u([[-p-7,-27.5+1],[-8,-27.5+9],[0,-27.5+7.5],[8,-27.5+9],[p+7,-27.5+1]])),5.4*(t.bmw||1),t.hair.f)}for(let m of t.lines||[])H(n,$(u(m)),d*.5,o.l||o.s);n.restore()}function mo(n,t={}){lo();let e={...t.skin,g:1},i=t.b||1,s=i>1.2,r=t.ph,a=r!=null,o=t.sh||590,l=t.hip||345,c=(t.sw||78)*i,h=(t.wa||54)*i,f=(t.hp||56)*i,u=t.ar||20*i,d=t.lr||29*i,g=t.sleeve===0,_=t.top||rn("#2f55a0","#1f3873"),m={...t.pant||rn("#2c3767","#1b2147"),g:2},p=t.cut||"crew",x=t.sd??c*7+h*3+(e.f.charCodeAt(2)||0)+_.f.charCodeAt(3)*5,b=(t.back?fo:0)+(t.yaw??(a?.1*(X(x,2)<.5?-1:1):(X(x,2)-.5)*.5)),v=a?0:(X(x,3)-.5)*2,T=nt=>Un(nt,-b),S=(l-30)*.505,C=(l-30)*.5,R=[];for(let nt of[-1,1]){let E,y;if(a){let dt=r+(nt>0?0:fo),Tt=t.stride||1;E=.4*Tt*Math.sin(dt)+.05,y=.1+.92*Tt*Math.max(0,Math.cos(dt+.25))**1.4}else{let dt=v*nt>0;E=dt?.02:.13,y=dt?.03:.24}let L=[nt*f*.5,0,0],G=a?-nt*.035:nt*(.035+(v*nt<0?.05:0)),j=dt=>[Math.sin(G),-Math.cos(dt),Math.sin(dt)],et=ee(L,fe(Ge(j(E)),S)),Et=ee(et,fe(Ge(j(E-y)),C));R.push({s:nt,th:E,kn:y,HJ:L,K:et,A:Et})}t.feet3&&R.forEach((nt,E)=>{let y=[nt.HJ[0],t.hipY,0],L=t.feet3[E],G=Mu(y,L,S,C,[nt.s*.12,.1,1]);nt.K=[G.e[0],G.e[1]-t.hipY,G.e[2]],nt.A=[G.w[0],G.w[1]-t.hipY,G.w[2]],nt.fp=L[3]||0});let w=Math.min(R[0].A[1],R[1].A[1]),M=t.hipY!=null?t.hipY:a?Math.min(l,30-w):l-6,P=M-l,z=t.lean3??(a?.04:0),D=a?Math.sin(r)*.14:0,V=nt=>{let E=[nt[0],nt[1]-l,nt[2]],y=Xt(E[1]/(o-l),-.2,1.3);return E=Un(E,-D*y),E=vs(E,z*Xt(t.flatb?y*2.4+.25:y)),E=oo(E,v*.02*y),[E[0]+v*7*(1-Xt(y)),E[1]+M,E[2]]},it=(nt,E)=>vs(Un(nt,-D),z*Xt(t.flatb?(E-l)/(o-l)*2.4+.25:(E-l)/(o-l))),K=nt=>Un(nt,-D),st=(nt=0,E)=>Se(E||[m,t.stripe||$c],nt,1),q=t.flare>8;{let nt=st();sn(nt,[[l-52,.8,.62],[l-30,.98,.7],[l-6,1,.66],[l+14,.8,.48],[l+40,.6,.4]].map(([E,y,L])=>({o:V([0,E,0]),x:K(Hr),z:K(Gr),rx:f*y,rf:f*L,rb:f*L*1.12})),24)}for(let nt of R){let E=ee([nt.HJ[0]+v*7,M,0],[0,0,0]),y=Sn(E,nt.HJ),L=ee(nt.K,y),G=ee(nt.A,y),j=nt.s,et=[ee(E,[0,-6,0]),Zi(E,L,.5),L,ee(Zi(L,G,.36),[j*1.5,0,-d*.12]),G],Et=Yt=>Ft=>d*(Yt?1*(1-Ft)**.8+.4*Ft+.26*he(Ft,.7,.13)-.02+.05*he(Ft,.5,.06):1.05-.5*Ft+.07*he(Ft,.68,.14))*(Yt||!t.cuffw?1:1+.25*(t.cuffw-.5)*Xt(Ft*2-1));if(t.shorts){let Yt=Se([e],0,1);Fe(Yt,et,Et(1),{seg:18,mod:(xt,Q)=>1+.05*he(Q,.5,.05)*Math.max(0,Math.sin(xt))});let Ft=st(10),pe=t.shorts=="long"?1.12:.62,U=pe<1?Zi(E,L,pe):ee(L,fe(Sn(G,L),.16));if(Fe(Ft,pe<1?[ee(E,[0,4,0]),Zi(E,L,pe*.5),U]:[ee(E,[0,4,0]),Zi(E,L,.55),L,U],xt=>d*(1.2+.1*xt),{seg:20,round:[1,0],mod:(xt,Q)=>1+.025*Q*Math.sin(xt*6+j)}),t.sock!==0){let xt=Se([$c]);Fe(xt,[Zi(L,G,.8),G],[d*.5,d*.5],{seg:14,round:[0,0]})}}else Fe(st(t.side?14:0),et,Et(0),{seg:20,round:[1,0],mod:(Yt,Ft)=>1+.035*he(Ft,.5,.1)*Math.sin(Ft*70+Yt*2)+.045*Xt((Ft-.78)*5)*Math.sin(Ft*85+Yt*2+j)});let dt=t.shoe||rn("#2d2a3d","#1c1930"),Tt=a?0:j*(.3+.12*X(x,j+5)),qt=t.feet3?-nt.fp:a?Xt((nt.th-nt.kn)*.9,-1.1,.35):0,mt=(s?1.18:1)*(t.fk3||1),wt=Yt=>ee(G,Un(vs([Yt[0]*mt,Yt[1]*mt,Yt[2]*mt],-qt),Tt)),Zt=Se([dt],0,1),Kt=Se([t.sole||rn("#efeaf2","#9f97b8")],0,0),Rt=(Yt,Ft,pe,U)=>({o:wt([0,U,Yt]),x:Sn(wt([1,0,0]),G),z:Sn(wt([0,1,0]),G),rx:Ft*mt/mt,rf:pe,rb:Math.max(2,U+20)});sn(Zt,[Rt(-17,7,10,-12),Rt(-14,13,17,-10),Rt(-4,15,21,-10),Rt(8,15.5,15,-12),Rt(24,17,9,-14),Rt(38,16,5,-16),Rt(47,11,3,-17),Rt(51,5,1,-18)],16),sn(Kt,[[-20,8],[-16,15],[4,17],[24,18.5],[40,17.5],[50,12],[54,5]].map(([Yt,Ft])=>({o:wt([0,-24,Yt]),x:Sn(wt([1,0,0]),G),z:Sn(wt([0,1,0]),G),rx:Ft,rf:3.6,rb:3.6,e:.7})),14),t.lace&&Fe(Se([$c]),[wt([-9,6,8]),wt([0,8,10]),wt([9,6,8])],[2.4,2.4],{seg:6})}let gt=t.flare||0,bt=l-(t.hem??26)*(q?1:.9),Mt=t.dep||(s?.7:.62),vt=t.belly||0,Dt=t.k3??(p=="tank"?1:p=="oneshoulder"?5:p=="v"?13:0),J=t.c3||(Dt==1||Dt==5||Dt==13?[_,e]:[_,_,_]),ht=[[bt,h*1.02+gt,Mt*1.02],[W(bt,l+40,.5),h*.99+gt*.55,Mt],[l+40,h*(s?1:.95)+gt*.2,Mt*.98],[l+82,h*(s?1.05:.93),Mt*.98],[W(l+82,o-70,.55),W(h,c,.55)*.96,Mt*1],[o-72,c*.9,Mt*1.04],[o-42,c*.94,Mt*1],[o-20,c*.88,Mt*.88],[o-6,c*.74,Mt*.7],[o+5,c*.52,Mt*.62],[o+13,c*.36,Mt*.6]],Pt=s?.35:g?.6:1;{let nt=Se(J,Dt,1),E=[];for(let y=0;y<ht.length-1;y++)for(let L=0;L<4;L++){let G=L/4,j=ht[Math.max(0,y-1)],et=ht[y],Et=ht[y+1],dt=ht[Math.min(ht.length-1,y+2)];E.push(et.map((Tt,qt)=>.5*(2*Tt+(Et[qt]-j[qt])*G+(2*j[qt]-5*Tt+4*Et[qt]-dt[qt])*G*G+(3*Tt-j[qt]-3*Et[qt]+dt[qt])*G*G*G)))}E.push(ht[ht.length-1]),sn(nt,E.map(([y,L,G])=>({o:V([0,y,0]),x:K(Hr),z:it(Gr,y),rx:L,rf:L*G*(y>o-30?.95:1)+vt*he(y,l+50,70),rb:L*G*.92,y:(y-bt)/(o+4-bt),Y:y})),36,(y,L,G)=>{let j=Math.cos(y),et=Math.sin(y),Et=G.Y,dt=1;return et>0&&(dt+=(s?.1:g?.05:.028)*he(Math.abs(j),.42,.32)*he(Et,o-74,26),dt-=(s?.05:.02)*he(j,0,.1)*he(Et,o-74,34)),dt+=Pt*(.03*he(Et,l+62,34)*Math.sin(j*5+Et*.13+x)+.02*he(Et,bt+14,26)*Math.sin(y*7+x)+.016*he(Et,o-120,40)*Math.sin(j*7-Et*.1)),gt&&(dt+=.05*Xt((l+60-Et)/90)*Math.sin(y*8+x)),dt})}if(t.belt){let nt=Se([rn("#5a3230","#33181f")]);sn(nt,[-17,-15,15,17].map((L,G)=>({o:V([0,l+L+4,0]),x:K(Hr),z:K(Gr),rx:h*1.045+(G%3?3:0),rf:h*Mt*1.05+(G%3?3:0)+vt,y:G/3})),30);let E=Se([rn("#dcd8de","#8e8aa0")]),y=(L,G)=>V([L,l+4+G,h*Mt*1.05+vt+6]);Fe(E,[y(-11,-9),y(11,-9),y(11,9),y(-11,9),y(-11,-9)],[2.4,2.4],{seg:6,sub:4})}let ft=(t.neck||21*i)*.92,N=t.hy||76,F=N+o,ct=t.hz??(a?5:3);{let nt=Se([e],0,.7);if(Fe(nt,[V([0,o-14,-4]),V([0,o+8,-2]),V([0,F-34*(t.fs||1),ct-4])],E=>ft*(1.28-.32*Xt(E*1.6)),{seg:18,round:[0,0]}),(s||g)&&Fe(Se([e],0,1),[V([-c*.72,o-10,-6]),V([-c*.34,o+7,-8]),V([0,o+14,-10]),V([c*.34,o+7,-8]),V([c*.72,o-10,-6])],E=>ft*(.5+.25*he(E,.5,.3))*(p=="tank"&&!s?.7:1),{seg:12}),t.col3||Dt==3||Dt==7||Dt==0){let E=t.col3||(Dt==3?J[1]:(Dt==7,_)),y=Se([E]),L=Dt==3?17:Dt==7?12:7;sn(y,[0,.5,1].map(G=>({o:V([0,o+1+L*G,1]),x:K(Hr),z:it(Ge([0,.35,1]),o),rx:ft*(1.34-.06*G),rf:ft*(1.42-.05*G),rb:ft*1.25,y:G})),24,G=>Dt==0?1:Math.sin(G)>.86?.55:1,[0,0])}}let pt=t.la||118,At=t.lb||112;[-1,1].forEach((nt,E)=>{let y=t.arms?.[E],L=V([nt*(c-u*.62),o-30,-2]),G,j,et=[0,.35,1],Et=y?.[4]||t.hk3||"open",dt=null;if(t.h3)G=t.h3[E],j=t.hp3||[nt*.7,.1,-.6],dt=t.hd3||[0,-.25,1];else if(y){let ut=y[0],_t=-y[1],Jt=Math.abs(ut)<h*.95&&_t<o-30&&_t>bt,we=y[7]??(Jt?h*Mt+22+vt*.9:_t>o?16:s?34:22);G=T([ut,_t+we*.16,we]);let Be=Hi([nt*(c-u*.5),-(o-26)],[ut,-_t],pt,At,y[2]??-nt),ge=[W(nt*c,ut,.5),W(-(o-26),-_t,.5)];j=T([Be[0]-ge[0],-(Be[1]-ge[1]),0]);let _n=wu(j);j=_n<8?[nt*.5,-.3,-1]:ee(fe(j,1/_n),[0,-.05,Jt?-.1:-.35]),y[6]===0&&(G[2]=-G[2])}else{let ut=a?r+(nt>0?fo:0):0,_t=a?.42*(t.stride||1)*Math.sin(ut):.03+.05*X(x,nt+9),Jt=a?.35+.25*Math.max(0,Math.sin(ut)):.2+.12*X(x,nt+3),we=nt*((s?.2:.075)+(t.out||0)),Be=ee(L,fe(Ge([Math.sin(we),-Math.cos(_t),Math.sin(_t)]),pt));G=ee(Be,fe(Ge([Math.sin(we*.2),-Math.cos(_t+Jt),Math.sin(_t+Jt)]),At)),j=[nt*.25,0,-1]}let{e:Tt,w:qt}=Mu(L,G,pt,At,j),mt=g?e:_,wt=Ge(Sn(qt,Tt)),Zt=[L,ee(Zi(L,Tt,.42),[0,0,s?3:1]),Tt,Zi(Tt,qt,.34),qt],Kt=g?t.chalk?15:0:t.a3??(Dt==3?12:0),Rt=g?t.chalk?[e,rn("#efe3e2","#a898b4")]:[e]:Dt==3?[_,J[1],J[1]]:[_,t.cuff3||_],Yt=Se(Rt,Kt,1),Ft=t.mus??(s?1:g?.45:0);Fe(Yt,Zt,g?ut=>u*(1.02-.42*ut+Ft*(.26*he(ut,.24,.13)-.1*he(ut,.47,.06)+.24*he(ut,.63,.12))-.1*he(ut,1,.12)):ut=>u*(1.16-.4*ut+.1*he(ut,.5,.1)),{seg:18,sub:7,round:[1,0],z0:K(Gr),mod:(ut,_t)=>g?1+Ft*.06*he(_t,.28,.14)*Math.sin(ut*2+.6):1+.055*he(_t,.5,.12)*Math.sin(_t*46+ut*2+nt)*.8+.028*Xt((_t-.75)*4)*Math.sin(_t*95+ut)+.03*he(_t,.12,.1)*Math.sin(ut*5)});let U=g?1.12+Ft*.24:1.2;if(Yi(Yt,ee(L,[nt*u*(-.05+.06*Ft),-u*(.05+.2*Ft),0]),u*U,u*(U+.18+.12*Ft),u*(U+.02),{rz0:nt*.2,ly:0}),t.pauld&&t.pauld==nt&&Yi(Se([e],0,1),ee(L,[nt*2,-10,0]),u*1.7,u*2.1,u*1.6,{rz0:nt*.2}),!g&&Dt!=3){let ut=Se([t.cuff3||_]);Fe(ut,[Sn(qt,fe(wt,10)),ee(qt,fe(wt,3))],[u*.7,u*.68],{seg:14,round:[0,0]})}if(t.wrist){let ut=Se([rn(t.wrist,"#a8761c")]);Fe(ut,[Sn(qt,fe(wt,20)),ee(qt,fe(wt,1))],[u*.74,u*.66],{seg:14,round:[1e-4,0]})}let xt=dt?Ge(dt):y?.[8]?T(y[8]):wt;if(!y&&!a&&!dt&&(xt=Ge(ee(wt,[0,-.35,0]))),y&&!y[8]&&y[3]!=null){let ut=y[3];xt=Ge(ee(fe(wt,.55),T([-Math.sin(ut),-Math.cos(ut),0])))}y?.[9]?et=T(y[9]):y&&-y[1]>o&&(et=T([-nt,0,.3]));let Q=t.chalk?rn("#f1e8ea","#a99cb8"):t.glove||e,lt=ee(qt,fe(xt,4));Au(Se([Q],0,1),lt,xt,et,nt,.92*(t.hs||1),Et)});let St=(t.hyaw??(t.v||0)*.55)-(t.back?0:b*.65),I=t.hpit||0,oe=t.ht||0,Qt=nt=>Un(vs(oo(nt,-oe),I),St),te=V([0,F,ct]),Gt=t.fs===0?null:Eu({...t,fs:(t.fs||1)*1.03},te,Qt);t.extra&&t.extra({inv:T,part3:Se,tube:Fe,ball:Yi,loft:sn,F:rn}),Kc(b),t.xr&&Kc(0,t.xr),n.save();let de=nt=>Jc(Un(nt,b));if(co(n,{chalkl:t.chalkl,seed:t.seed,ow:t.ow??3.7,lw:t.lw??2.1,rimw:t.rimw}),Gt&&!t.back&&!t.chalkl){let nt=E=>{let y=Ge([E[0],E[1]*.3,E[2]*1.1]);return Un(Qt(y),b)[2]};nt([0,0,30])>-.35&&Cu(n,t,Gt.P,nt,de)}return t.fr&&t.fr(n),n.restore(),{pr:de,HC:te}}var th=400,Vt=4,z2=(n,t,e=0)=>[(n-960)/Vt,th-(t-540)/Vt,e/Vt],go=(n,t,e={})=>{lo(),t({pg:z2,part3:Se,tube:Fe,ball:Yi,loft:sn,hand:Au,F:rn}),n.save(),n.translate(960,540),n.scale(Vt,Vt),n.translate(0,th),co(n,{ow:1.75,lw:1.5,per:0,tilt:0,...e}),n.restore()};function qn(n,t,e,i,s,r=0){let a=[];for(let l=0;l<t.length-1;l++)for(let c=0;c<8;c++){let h=c/8,f=t[Math.max(0,l-1)],u=t[l],d=t[l+1],g=t[Math.min(t.length-1,l+2)];a.push([0,1,2].map(_=>.5*(2*u[_]+(d[_]-f[_])*h+(2*f[_]-5*u[_]+4*d[_]-g[_])*h*h+(3*u[_]-f[_]-3*d[_]+g[_])*h*h*h)))}a.push(t[t.length-1]);let o=a.length;sn(n,a.map((l,c)=>{let h=Ge(Sn(a[Math.min(o-1,c+1)],a[Math.max(0,c-1)])),f=Ge(jc(h,i));return{o:ee(l,fe(f,r)),x:f,z:i,rx:e/2,rf:s/2,rb:s/2,y:c/(o-1),e:.12}}),24)}var po={f:"#55565f",s:"#33343f"},Su={f:"#44454f",s:"#2a2b37"},Qc={f:"#a9cbe4",s:"#6c97c6"},V2={f:"#9da583",s:"#7f8a72"},Ru={f:"#8d8f9b",s:"#55576a"};function eh(n,t={}){let e=t.g||0,i=t.dy||0,s=t.K,r=t.band3||{f:"#cfc0d3",s:"#a194c4"};go(n,({pg:a,part3:o,tube:l,ball:c,hand:h})=>{let f=o([{...s,g:3}]),u=o([{...r,g:3}]),d=[a(-260,400,0),a(60,396,0),a(260,404,0),a(330,400,0)];l(f,[...d,a(440,392,0)],v=>(98-34*v+9*he(v,.35,.2)-6*he(v,.86,.12))/Vt,{seg:22,round:[0,0],z0:[0,0,1]}),l(u,[a(286,402,0),a(345,399,0),a(404,392,0)],v=>(74-6*he(v,.6,.35))/Vt,{seg:22,round:[0,0]}),e<.5?h(f,a(446,390,4),[1,.02,.12],[0,.42,1],1,1.62,"fist"):h(f,a(446,388,4),[1,.14,.12],[0,-.55,1],1,1.55,"flat");let g=Ge([-.52,-.24,.82]),_=t.sw||0,m=(v,T)=>{let S=Math.hypot(v-570,T-400),C=Math.atan2(T-400,v-570)+_;return a(570+Math.cos(C)*S,400+Math.sin(C)*S+i,-40)},p=[[602,392],[530,450],[500,530],[532,620],[612,690]],x=[[598,716],[548,790],[574,880],[660,945],[760,935],[824,884]];for(let v of[p,x]){let T=v.map(C=>m(...C));qn(o([po]),T,70/Vt,g,190/Vt);let S=v.length;qn(o([Qc]),T.slice(0,S),6/Vt,g,168/Vt,-36/Vt),qn(o([V2]),v==p?T.slice(0,3):T.slice(0,2),7/Vt,g,150/Vt,-37/Vt)}for(let v of[-52,0,52]){let T=m(630,704);l(o([Su]),[ee(T,fe(g,(v-22)/Vt)),ee(T,fe(g,(v+22)/Vt))],[27/Vt,27/Vt],{seg:14,round:[0,0]})}let b=m(838,880);if(qn(o([po]),[m(786,912),m(880,872)],84/Vt,g,160/Vt),qn(o([Ru]),[ee(m(850,930),fe(g,46/Vt)),ee(m(930,1040),fe(g,46/Vt))],34/Vt,g,50/Vt),e<.5){let v=a(566,392,30);c(o([Su]),a(560,398,64),34/Vt,26/Vt,16/Vt,{seg:5,rz0:.3})}})}function nh(n,t,e,i,s){let r=t==0?0:t==1?1:1-Xt(e*1.15)**.8,a=i*8|0,o=W(262,84,r),l=t==1?e*30:t==2?34+8*Math.sin(i*9)*e:0,c=(x,b=5)=>(X(a,x)-.5)*b,h={...s,hst:"none",beard:0,mous:0,chalk:0,wrist:0,back:0,yaw:0,ph:void 0,hipY:W(338,176,r),lean3:W(.03,.62,r),hpit:-.45*r,feet3:[[-72,30,W(0,24,r)],[72,30,W(0,24,r)]],sd:1,fs:1.22,chalkl:7.5,seed:a%7,st:0},f=W(66,150,r);t==0?h.arms=[[60,-468,1,null,"fist",1,1,100],[-60,-440,-1,null,"fist",1,1,118]]:(h.h3=[[-160,o,f],[160,o,f]],h.hp3=void 0,h.extra=({part3:x,tube:b})=>{let v=x([rn("#fff","#fff")]),T=C=>o-8-l*(Math.abs(C)/330)**2*1,S=[];for(let C=-5;C<=5;C++)S.push([C*78,T(C*78),f+14]);b(v,S,[7,7],{seg:8});for(let C of[-1,1])for(let R=0;R<4;R++){let w=C*(222+R*31),M=-C*l*.007,P=[w,T(w),f+14],z=[Math.cos(M)*11,Math.sin(M)*11,0];b(x([rn("#fff","#fff")]),[Sn(P,z),ee(P,z)],[R>2?66:78,R>2?66:78],{seg:20,round:[0,0]})}});let u=mo(n,h),d=u.pr(u.HC);n.save(),n.translate(d[0],d[1]);let g=(x,b=6)=>H(n,$(x.map((v,T)=>[v[0]+c(T+x.length,2.4),v[1]+c(T+9,2.4),v[2]])),b,"#fff"),_=t==1||t==2&&e<.62,m=10*r;for(let x of[-1,1])_?g([[x*25,-14+m,1],[x*8,-5+m,1],[x*25,4+m,1]],5):t==2?(g([[x*24,-4],[x*16,-15],[x*7,-4],[x*16,6],[x*24,-4]],4.5),Ht(n,Nt(x*16+3,-3,3),"#fff")):(g([[x*24,-3],[x*16,-7],[x*8,-2]],5),Ht(n,Nt(x*16,-1,3.4),"#fff")),g([[x*28,-22+m+(_?-2:0)],[x*7,(_?-14:-17)+m]],5.5);if(g([[-3,2+m],[-8,14+m],[4,17+m]],4),_){g([[-19,28+m,1],[19,28+m,1],[19,41+m,1],[-19,41+m,1],[-19,28+m,1]],4);for(let x of[-9,0,9])g([[x,28+m],[x,41+m]],3);g([[-30,30+m],[-12,20+m],[0,25+m],[12,20+m],[30,30+m]],6)}else g([[-38,18],[-30,30],[-14,22],[0,26],[14,22],[30,30],[38,18]],6),g([[-9,37],[9,37]],4);n.restore();function p(){}return u}function ih(n,t={}){let e=t.K,i=t.k||0,s;go(n,({pg:a,part3:o,tube:l,ball:c,hand:h})=>{let f=o([{...e,g:3}]),u=o([{f:"#d9cbd8",s:"#a99cc6",g:3}]);l(f,[a(60,-260,-60),a(380,-60,-30),a(700,80,0),a(960,240,0)],C=>(158-58*C)/Vt,{seg:24,round:[0,0]}),l(u,[a(640,50,0),a(880,190,0)],[104/Vt,97/Vt],{seg:24,round:[0,0]}),h(f,a(1010,300,0),[.62,-.76,.1],[-.55,-.35,.9],1,2.05,"open");let d=Ge([.8,-.6,.12]),g=Ge([.6,.8,0]),_=Ge(jc(d,g)),m=_[2]<0?fe(_,-1):_,p=a(1085,330,0),x=205/Vt,b=(C,R,w=x)=>ee(R,ee(fe(g,Math.cos(C)*w),fe(m,Math.sin(C)*w)));s={ax:d,e1:g,z:m,C0:p,r:x,at:b};let v=(C,R,w)=>{let M=[];for(let P=0;P<=6;P++)M.push(b(W(C,R,P/6),w));return M};qn(o([po]),v(-.45,2.75,p),40/Vt,d,300/Vt);let T=a(1090+i*20,560+i*30,-10);qn(o([po]),v(3.4,5.6,ee(T,fe(g,40/Vt))),44/Vt,d,250/Vt),qn(o([Qc]),v(3.45,5.5,ee(T,fe(g,40/Vt))),6/Vt,d,220/Vt,-26/Vt),qn(o([Qc]),v(3.45,5.5,ee(T,fe(g,40/Vt))),6/Vt,d,220/Vt,26/Vt);let S=b(2.85,p,x*1.06);qn(o([Ru]),[ee(S,fe(g,20/Vt)),ee(S,fe(g,-120/Vt))],46/Vt,d,90/Vt)});let r="1000 LB";n.save(),n.font="800 104px Montserrat",n.textAlign="center",n.textBaseline="middle";for(let[a,o]of[[7,"#23232f"],[0,"#b9b8ba"]])n.fillStyle=o,[...r].forEach((l,c)=>{let h=2.42-c*.285,f=s.at(h,s.C0,s.r+22/Vt),u=s.at(h-.05,s.C0,s.r+22/Vt),d=p=>960+p[0]*Vt,g=p=>540-(p[1]-th)*Vt,_=(d(u)-d(f))/(.05*s.r*Vt),m=(g(u)-g(f))/(.05*s.r*Vt);n.save(),n.translate(d(f)+a,g(f)+a),n.transform(_,m,s.ax[0]*.98,-s.ax[1]*.98,0,0),n.fillText(l,0,0),n.restore()});n.restore()}function sh(n,t={}){let e=t.K;go(n,({pg:i,part3:s,tube:r,hand:a})=>{let o=s([{...e,g:3}]),l=s([{f:"#d9cbd8",s:"#a99cc6",g:3}]),c=t.w||0;r(o,[i(-320,520,0),i(-60,470,0),i(200,380,0),i(400,322,0)],h=>(150-62*h)/Vt,{seg:24,round:[0,1]}),r(l,[i(180,388,0),i(330,340,0)],[116/Vt,106/Vt],{seg:24,round:[0,0]}),a(o,i(400,325,0),[.86-c*.3,-.5+c,.1],[-.35,-.5,.8],1,2.15,"open")})}function rh(n,t){lo();let e=Eu(t,[0,330,0],s=>Un(vs(s,t.hpit||0),t.hyaw||0));t.nk&&Fe(Se([t.skin]),[[0,235,-6],[0,300,-4]],[t.nk,t.nk*.92],{seg:18}),co(n,{ow:t.ow||3.2,lw:2.1,tilt:0,per:4e-4});let i=s=>Un(Ge([s[0],s[1]*.3,s[2]*1.1]),t.hyaw||0)[2];Cu(n,t,e.P,i,s=>Jc(s,4e-4,0))}var Oe={f:"#f4f1f8",s:"#b5add9"},oh={f:"#cfc9e6",s:"#aba1cd"},ah={f:"#e0a537",s:"#ad721f"},Wr={f:"#2f63b8",s:"#1f3f86"};function _o(n,t={}){let e=t.v||0,i=t.col||Oe,s=t.lw||1,r=t.face||"calm",a=t.blush;if(tt(n,e*10,-96,1,t.hair||0,x=>{let b=$([[0,10],[-4,-14],[10,-34],[27,-26],[24,-10],[12,-13]],.42);H(x,b,13.5*s,He)}),t.band!==0){let x=e>=0?-1:1,b=t.wind||0;for(let v of[0,1]){let T=$([[x*92,-30],[x*(122+v*6),-34+v*16+b*6],[x*(150+v*4),-20+v*24-b*9],[x*(182-v*14),-26+v*34+b*8]]);H(n,T,21,He),H(n,T,13,v?Wr.s:Wr.f)}}let o=Nt(0,0,100);if(ot(n,[{p:o,f:i.f,s:i.s,sw:t.sw??34,rw:t.rim??9,lw:0,d:x=>{if(t.band!==0){let b=at([[-110,-44,1],[e*30,-62-Math.abs(e)*2],[110,-44,1],[110,-20,1],[e*30,-37],[-110,-20,1]]);le(x,{p:b,f:Wr.f,s:Wr.s,sw:0,lw:3.4*s}),x.save(),x.clip(b),x.fillStyle=Wr.s,x.beginPath(),x.rect(qe.x<0?46:-110,-70,64,70),x.fill(),x.restore()}}}],10.5*s),t.back)return;let l=e*42,c=t.ey??2,h=1-Math.abs(e)*.12,f=(x,b)=>b,u=31*h,d=l-u,g=l+u*(1-Math.abs(e)*.1),_=(x,b)=>{let v=e&&b*e>0?.78:1;if(r=="calm"||r=="angry")n.save(),n.beginPath(),n.moveTo(x-b*24*v,c-3),n.lineTo(x+b*24*v,c-15),n.lineTo(x+b*30,c+60),n.lineTo(x-b*30,c+60),n.closePath(),n.clip(),Ht(n,Nt(x,c+1,10.5*v,16),He),n.restore(),H(n,$([[x-b*17*v,c-4],[x+b*0,c-10],[x+b*20*v,c-15]]),5*s),Ht(n,Nt(x+2-b*3,c-3,3.8,3.2),"#fff"),H(n,$([[x-b*18*v,c-16-(r=="angry"?-3:0)],[x+b*21*v,c-34]],0),6*s);else if(r=="tired"||r=="grit"||r=="pant"){let T=r=="grit"?2:0;n.save(),n.beginPath(),n.rect(x-40,c-6,80,60),n.clip(),Ht(n,Nt(x,c-2,14*v,20),He),n.restore(),H(n,$([[x-21*v,c-7],[x+21*v,c-7]],0),6.5*s),H(n,$([[x-b*20*v,c-24+T*4],[x,c-32],[x+b*22*v,c-31-T*3]]),6.5*s)}else r=="sad"?(Ht(n,Nt(x,c+2,10.5*v,17),He),Ht(n,Nt(x+3,c-5,4,4.6),"#fff"),H(n,$([[x-20*v,c-15],[x+20*v,c-15]]),4*s),H(n,$([[x-b*18*v,c-38],[x,c-34],[x+b*20*v,c-24]]),6*s)):r=="shock"&&(le(n,{p:Nt(x,c,17*v,21),f:"#fff",lw:4}),Ht(n,Nt(x,c,6,8),He))};if(_(d,-1),e<.98&&_(g,1),a||r=="tired"||r=="grit"||r=="pant"||r=="sad"){n.fillStyle="#f3a9c2";for(let[x,b]of[[d-8,1],[g+8,e>.5?.55:1]])n.beginPath(),n.ellipse(x,c+27,17*b,8.5,0,0,7),n.fill()}let m=l*1.12,p=42;if(r=="grit"){let x=new Path2D;x.roundRect(m-14,p-10,28,18,7),le(n,{p:x,f:"#fff",lw:6}),H(n,$([[m-13,p-1],[m+13,p-1]],0),4);for(let b of[-5,5])H(n,$([[m+b,p-9],[m+b,p+7]],0),3.6)}else r=="pant"?le(n,{p:Nt(m,p+1,9,11),f:"#8f2f46",lw:6}):r=="shock"?le(n,{p:Nt(m,p+4,8,12),f:"#7a2540",lw:5}):r=="sad"?H(n,$([[m-14,p+1],[m-4,p-3],[m+6,p+3],[m+14,p]]),5*s):H(n,$([[m-13,p],[m+13,p]],0),5.5*s);if(t.sweat)for(let[x,b,v]of t.sweat){let T=at([[x,b-15*v,1],[x+8*v,b+3*v],[x,b+11*v],[x-8*v,b+3*v]]);le(n,{p:T,f:"#dff3fd",s:"#8ec7e6",sw:4,lw:3})}t.vein&&(n.save(),n.translate(38,-66),H(n,(()=>{let x=new Path2D;for(let b=0;b<4;b++){let v=b*Math.PI/2;x.moveTo(Math.cos(v)*4-Math.sin(v)*13,Math.sin(v)*4+Math.cos(v)*13),x.quadraticCurveTo(Math.cos(v)*4,Math.sin(v)*4,Math.cos(v)*4+Math.sin(v)*13,Math.sin(v)*4-Math.cos(v)*13)}return x})(),6,"#e2445c"),n.restore())}var si=(n,t,e,i,s,r=1,a="open",o=2.6,l=6)=>{let c=f=>f.map(u=>{let d=u[0]*r*i,g=u[1]*i;return[n+d*Math.cos(e)-g*Math.sin(e),t+d*Math.sin(e)+g*Math.cos(e),u[2]*i]}),h=f=>({p:xe(c(f)),f:s.f,s:s.s,sw:l,lw:o});if(a=="fist"){let f=c([[-15,2,0],[-18,20,0],[-13,36,0],[2,41,0],[16,36,0],[20,20,0],[15,2,0]]).map(u=>[u[0],u[1]]);return[{p:at(f),f:s.f,s:s.s,sw:l*1.2,lw:o,t:u=>{for(let d=0;d<3;d++){let g=c([[-8+d*8,22+(d==1?2:0),0],[-9+d*8.5,38,0]]);H(u,$(g),o*.9)}H(u,$(c([[-15,22,0],[0,19,0],[16,23,0]])),o*.9)}},h([[16,6,5],[18,18,5.5],[7,24,5]])]}return[h([[11,30,5.4],[12,46,4.8],[10,57,3.6]]),h([[4,32,5.6],[4,50,5],[2,62,3.8]]),h([[-3,31,5.4],[-5,48,4.8],[-6,59,3.6]]),{p:at(c([[-13,0,0],[-15,18,0],[-11,34,0],[1,38,0],[14,34,0],[16,18,0],[12,0,0]]).map(f=>[f[0],f[1]])),f:s.f,s:s.s,sw:l,lw:o},h([[13,10,5.4],[20,23,5],[20,36,3.8]])]},Lt=(n,t)=>({f:n,s:t}),or=(n,t,e,i,s,r)=>tt(n,t,e,s,i,a=>{let o=new Path2D;o.roundRect(-26,-17,52,34,6),ot(a,[{p:o,f:"#4a4b57",s:"#2d2d3b",sw:10,rw:3,r:"#8b8c97",lw:3}],5),a.fillStyle="#b9bac2",a.font="800 13px Montserrat",a.textAlign="center",a.textBaseline="middle",r!==0&&a.fillText("1000 LB",2,1,42)});function Nn(n,t={}){let e=t.back,i=t.col||Oe,s=t.tank||ah,r=t.breath||0,a=t.arms||"down",o=t.step||0,l=t.lean||0;tt(n,0,0,1,l,c=>{let h=150+r*3,f=330,u=[],d=(S,C)=>{let R=1-C*.13,w=S*(26+C*2),M=f-4,P=M+112*R,z=P+100*R;return[{p:xe([[S*27,M,33],[w,P,25],[S*(30+C*6),z,21]]),f:t.pant?.f||"#2b3769",s:t.pant?.s||"#1b2148",sw:16,rw:6,t:D=>H(D,$([[w-12,P+4],[w+8,P-4]]),2.6)},{p:at([[S*30-20+C*4,z+34],[S*30-23,z+14],[S*30,z+6],[S*30+23,z+14],[S*30+20+C*4,z+34],[S*30+2,z+42+C*10]]),f:"#e9e4ee",s:"#9d96bd",sw:9,lw:3}]},g=(S,C)=>{let R=1-C*.13;or(c,S*(30+C*5),f+212*R,0,.9)},_={},m=S=>{let C=[S*82,h+22],R,w,M,P="open";if(a=="down"){let z=(t.swing||0)*S;R=[S*(108+z*0),h+112],w=[S*(106-z*3),h+196-Math.abs(z)*10],M=0}else a=="up"?(w=t.hands?[t.hands[S<0?0:1][0],t.hands[S<0?0:1][1]]:[S*118,-150],R=Hi(C,w,118,112,S*-1),M=Math.PI,P="fist"):(w=t.hands[S<0?0:1],R=Hi(C,w,100,96,S*(t.bend||-1)),M=t.ha||0,P=t.kind||"open");return _[S]={w,ang:M,k:P},[{p:xe([[C[0]-S*6,C[1]-4,27],[W(C[0],R[0],.42)+S*3,W(C[1],R[1],.42),25],[R[0],R[1],19.5],[W(R[0],w[0],.35)+S*2,W(R[1],w[1],.35),20.5],[w[0],w[1],13]]),f:i.f,s:i.s,sw:13,rw:6,lw:3.2,t:z=>{H(z,$([[R[0]-S*4,R[1]-46],[R[0]+S*5,R[1]-20]]),2.4,"#8c83b8"),H(z,$([[W(R[0],w[0],.2),W(R[1],w[1],.2)],[W(R[0],w[0],.62)+S*3,W(R[1],w[1],.62)]]),2.2,"#8c83b8")}},si(w[0],w[1],M,1,i,-S,P)]},p={p:at([[-34,78,1],[-29,110],[-46,132],[-88,150],[-84,206,1],[84,206,1],[88,150],[46,132],[29,110],[34,78,1]]),f:i.f,s:i.s,sw:12,lw:3.2,d:S=>{S.fillStyle=i.s,S.beginPath(),S.ellipse(6,84,46,30,0,0,7),S.fill()},t:S=>{if(!e)for(let C of[-1,1])H(S,$([[C*14,124],[C*9,142],[C*3,154]]),2.6,"#8c83b8"),H(S,$([[C*18,160],[C*48,151]]),2.6,"#8c83b8")}},x=e?14:42,b={p:at([[-66,h-2,1],[-44,h-4,1],[-36,h+x*.7],[0,h+x],[36,h+x*.7],[44,h-4,1],[66,h-2,1],[68,h+40],[82,h+74,1],[72,f-62],[70,f+14,1],[-70,f+14,1],[-72,f-62],[-82,h+74,1],[-68,h+40]]),f:s.f,s:s.s,sw:26,rw:10,lw:3.6,t:S=>{if(H(S,$([[-58,h+96],[-40,h+104],[-24,h+100]]),2.6,"#8f5a16"),H(S,$([[60,h+110],[42,h+126]]),2.6,"#8f5a16"),!e&&!t.nopatch){S.save(),S.translate(34,h+112);let C=new Path2D;C.rect(-20,-15,40,30),Ht(S,C,"#ecc065"),S.setLineDash([7,5]),H(S,C,2.6,"#9a6a1c"),S.restore()}}},v=t.sash===0?[]:[{p:at([[-73,f-28,1],[0,f-18],[73,f-30,1],[73,f-8,1],[0,f+4],[-73,f-6,1]]),f:"#a14a72",s:"#6d2f55",sw:9,lw:3}];t.legs!==0&&u.push(d(-1,Xt(o)),d(1,Xt(-o)));let T=a!="down";if(ot(c,[u,p,a=="down"?[m(-1),m(1)]:[],b,v,a!="down"?[m(-1),m(1)]:[]],8.5),t.legs!==0&&t.sash!==0&&ot(c,[{p:at([[34,f-20],[58,f-12],[60,f+80],[70+4*Math.sin(t.t*3||0),f+176,1],[34,f+182,1],[40,f+80]]),f:"#a14a72",s:"#6d2f55",sw:12,lw:3,t:S=>H(S,$([[48,f+6],[50,f+168]]),2.4,"#4d1f3e")},{p:Nt(48,f-14,17,15),f:"#b2547d",s:"#7a3660",sw:7,lw:3}],5),t.legs!==0&&(g(-1,Xt(o)),g(1,Xt(-o))),t.cuffs!==0)for(let S of[-1,1]){let C=_[S];or(c,C.w[0]-Math.sin(C.ang)*-6,C.w[1]+(C.ang?8:-8),C.ang?Math.PI:0,.86)}}),tt(n,t.hx||0,t.hy||0,1,(t.head||0)+l,c=>_o(c,{...t,back:e}))}function Xr(n,t={}){let e=t.col||Oe,i=t.ph||0,s=t.lean??.2,r=Math.sin(i),a=Math.cos(i),o=[-46,322+4*Math.abs(a)],l=[2,160],c=_=>{let m=Math.sin(_),p=Math.max(0,Math.cos(_)),x=[o[0]+m*78-6,o[1]+214-p*34],b=Hi(o,x,112,108,-1),v=x,T=p*.5-(m<-.4?.35:0);return{parts:[{p:xe([[o[0],o[1],34],[b[0],b[1],25],[v[0],v[1]-8,20]]),f:"#2b3769",s:"#1b2148",sw:14,lw:3.2},{p:(()=>{let S=(C,R)=>[v[0]+C*Math.cos(T)-R*Math.sin(T),v[1]+C*Math.sin(T)+R*Math.cos(T)];return at([[...S(-20,14)],[...S(-10,-8)],[...S(20,0)],[...S(50,14)],[...S(52,27)],[...S(-20,28)]])})(),f:"#ece8f1",s:"#9d96bd",sw:9,lw:3}],an:v}},h=_=>{let m=[l[0]+Math.sin(_)*44+22,l[1]+178-Math.abs(Math.sin(_))*8],p=Hi(l,m,96,94,1);return{h:m,e:p,parts:[{p:xe([[l[0],l[1]+4,28],[W(l[0],p[0],.5),W(l[1],p[1],.5),25],[p[0],p[1],19],[W(p[0],m[0],.4),W(p[1],m[1],.4),20],[m[0],m[1],13]]),f:e.f,s:e.s,sw:12,rw:5,lw:3.2},si(m[0],m[1],-.1,.95,e,1,"fist")]}},f=h(i),u=h(i+3.14),d=c(i+3.14),g=c(i);ot(n,[u.parts],8),or(n,u.h[0],u.h[1]-6,0,.8,0),ot(n,[g.parts,d.parts],8),or(n,g.an[0],g.an[1]-10,0,.8,0),or(n,d.an[0],d.an[1]-10,0,.8,0),ot(n,[{p:at([[22,70,1],[30,112],[44,150],[30,190],[-40,186],[-34,140],[-6,110],[-14,70,1]]),f:e.f,s:e.s,sw:10,lw:3},{p:at([[-34,134,1],[-8,140,1],[16,176],[44,150,1],[52,220],[34,300],[24,342,1],[-94,334,1],[-78,250],[-56,180]]),f:ah.f,s:ah.s,sw:24,rw:8,lw:3.4,t:_=>{H(_,$([[-40,240],[-20,262],[10,266]]),2.6,"#8f5a16"),H(_,$([[-60,290],[-30,300]]),2.6,"#8f5a16")}}],8),ot(n,[f.parts],6),or(n,f.h[0],f.h[1]-6,0,.84,0),tt(n,t.hx??34,(t.hy??-6)+3*a*r,1,t.head??.06,_=>_o(_,{v:.62,face:"grit",sweat:[[-10,-58,1],[-86,-44,1.2],[-97,-8,.7]],...t}))}function H2(n,t){let e=t.skin,i=t.hair||{f:"#2b1d2b",s:"#170f1d"},s=t.w||38,r=t.h||59,a=t.v||0,o=t.mouth||"flat",l=t.lw||2.6,c=t.ow||5,h=t.jaw||.72,f={p:at([[-s,-26],[-s*.98,8],[-s*h,r*.66],[-s*.3,r],[s*.3,r],[s*h,r*.66],[s*.98,8],[s,-26],[s*.6,-60],[-s*.6,-60]]),f:e.f,s:e.s,sw:t.fsw??19,rw:t.frw??0,lw:l},u=d=>({p:Nt(d*(s+3),4,8,13),f:d*qe.x>0?e.f:e.s,lw:l});t.under&&t.under(n),ot(n,[u(-1),u(1),f],c),n.save(),n.translate(a*9,0);for(let d of[-1,1]){let g=d*s*.42,_=(t.eye||1)*.7;t.closed?H(n,$([[g-9,2],[g,5],[g+9,2]]),l*1.1):(le(n,{p:at([[g-9.5*_,1],[g,-5.5*_],[g+9.5*_,1],[g,4.5*_]]),f:"#fbf8f6",lw:0}),H(n,$([[g-10.5*_,1],[g,-6.2*_],[g+10.5*_,.5]]),l*1.05),Ht(n,Nt(g+a*3,-.4,3.5,4.4*_),t.iris||He),H(n,$([[g-8*_,-9.5*_],[g,-11*_],[g+8*_,-9*_]]),1.2,e.s),Ht(n,Nt(g+a*3+1.2,-2.4,1.2,1.4),"#fff"));let m=-15-(t.brow||0),p=t.angry||0;H(n,$([[g-d*11,m+p],[g,m-3.5],[g+d*12,m+1-p*.3]]),t.bw||4.4,i.s)}H(n,$([[2,2],[6,17],[-1,20]]),l*.8,e.l||He),o=="flat"?H(n,$([[-9,33],[0,34],[9,33]]),l):o=="smile"?H(n,$([[-12,30],[0,36],[13,29]]),l):o=="o"?le(n,{p:Nt(0,34,4.5,6),f:"#6d2438",lw:l*.8}):o=="teeth"&&le(n,{p:at([[-18,28,1],[0,25],[18,28,1],[13,38],[0,41],[-13,38]]),f:"#fdfaf5",lw:l,t:d=>{H(d,$([[-15,33],[15,33]],0),l*.45);for(let g=-3;g<4;g++)H(d,$([[g*4.6,27],[g*4.6,39]],0),l*.4)}}),t.mous&&le(n,{p:at([[-13,26,1],[0,21],[13,26,1],[0,25.5]]),f:"#a7a0ab",lw:l*.6}),n.restore(),t.over&&t.over(n)}var Pu={short:n=>t=>ot(t,[{p:at([[-43,2,1],[-45,-30],[-30,-60],[0,-68],[32,-60],[45,-30],[43,2,1],[36,-22],[22,-34],[-10,-30],[-34,-32]]),f:n.f,s:n.s,sw:12,lw:2.4}],4),buzz:n=>t=>ot(t,[{p:at([[-42,-14,1],[-42,-38],[-24,-62],[24,-62],[42,-38],[42,-14,1],[30,-33],[-30,-33]]),f:n.f,s:n.s,sw:10,lw:2.2}],4),bob:n=>t=>ot(t,[{p:at([[-46,34,1],[-54,-10],[-40,-58],[0,-70],[40,-58],[54,-10],[46,34,1],[34,24],[36,-20],[18,-34],[-20,-28],[-36,-16],[-34,24]]),f:n.f,s:n.s,sw:14,lw:2.4}],4),long:n=>t=>ot(t,[{p:at([[-52,86,1],[-56,0],[-42,-56],[0,-70],[42,-56],[56,0],[52,86,1],[34,80],[37,-10],[0,-40],[-37,-10],[-34,80]]),f:n.f,s:n.s,sw:14,lw:2.4}],4),curly:n=>t=>{let e=new Path2D;for(let i=0;i<13;i++){let s=2.75+i*.31,r=Math.cos(s)*48,a=Math.sin(s)*46-18;e.moveTo(r+17,a),e.arc(r,a,17,0,7)}ot(t,[{p:e,f:n.f,lw:0}],4),ot(t,[{p:at([[-44,-14],[-30,-58],[0,-68],[30,-58],[44,-14],[26,-34],[0,-38],[-26,-34]]),f:n.f,s:n.s,sw:10,lw:0,no:1}],0)},spike:n=>t=>ot(t,[{p:at([[-42,6,1],[-48,-30],[-52,-54],[-34,-58],[-30,-82],[-10,-72],[4,-92],[18,-74],[38,-82],[40,-56],[52,-46],[45,-16],[42,6,1],[34,-22],[18,-34],[2,-24],[-12,-36],[-30,-22]]),f:n.f,s:n.s,sw:12,lw:2.6,t:e=>{for(let[i,s,r,a]of[[-26,-62,-20,-40],[2,-74,2,-40],[28,-64,22,-42]])H(e,$([[i,s],[(i+r)/2+3,(s+a)/2],[r,a]]),2,n.s)}}],4),slick:n=>t=>ot(t,[{p:at([[-50,14,1],[-53,-30],[-55,-74],[-44,-88,1],[-34,-82],[-25,-93,1],[-14,-85],[-3,-95,1],[9,-86],[20,-95,1],[30,-85],[42,-91,1],[54,-72],[54,-30],[50,14,1],[45,-20],[38,-34,1],[-38,-34,1],[-45,-20]]),f:n.f,s:n.s,sw:18,lw:2.8,t:e=>{for(let i of[-24,-8,8,24])H(e,$([[i,-36],[i+2,-60],[i+10,-80]]),2.2,n.s)}}],4),cap:n=>t=>{ot(t,[{p:at([[-46,-18,1],[-44,-46],[-24,-68],[10,-70],[40,-50],[47,-18,1],[0,-25]]),f:n.f,s:n.s,sw:14,lw:2.6,t:e=>H(e,$([[6,-69],[14,-48],[14,-24]]),2.2)},{p:at([[-48,-20,1],[0,-30],[50,-22,1],[56,-12],[10,-17],[-48,-12,1]]),f:n.b||n.f,s:n.s,sw:4,lw:2.6}],4)},beanie:n=>t=>ot(t,[{p:at([[-46,-14,1],[-46,-44],[-20,-72],[20,-72],[46,-44],[46,-14,1],[0,-22]]),f:n.f,s:n.s,sw:14,lw:2.6,t:e=>H(e,$([[-46,-26],[0,-36],[46,-26]]),2.4)}],4),pony:n=>t=>Pu.short(n)(t)},ue=(n,t={})=>{let e=n.getTransform();return 760*Math.hypot(e.a,e.b)*1920/n.canvas.width<70||t.flat?G2(n,t):mo(n,{...t,bt:0})};function G2(n,t={}){let e=t.skin||re[0],i=t.b||1,s=(t.sw||78)*i,r=(t.wa||54)*i,a=(t.hp||56)*i,o=-(t.sh||590),l=-(t.hip||345),c=t.st||0,h=t.top||{f:"#2f55a0",s:"#1f3873"},f=t.pant||{f:"#2c3767",s:"#1b2147"},u=t.ar||20*i,d=t.lr||29*i,g=t.back,_=t.ow||3.7,m=t.lw||2.1,p=t.ph,x=p!=null?Math.abs(Math.cos(p))*9:0,b=qe.k;qe.k=qe.m||1,n.save(),n.translate(0,x),p!=null&&n.rotate(Math.sin(p)*.016);let v=vt=>{let Dt=p!=null?Math.sin(p)*vt:0,J=Math.max(0,Dt),ht=1-J*.1,Pt=vt*a*.52,ft=vt*(a*.66)+(p!=null?-vt*7:0),N=(-26-x)*1+-J*84+(Dt<0?6:0),F=[Pt+vt*2+(J?vt*7*J:0),W(l,N,.5)+J*10],ct=t.leg?.[vt<0?0:1],pt=t.shorts,At=I=>xe(I),St=[];return pt?(St.push({p:At([[Pt,l,d*.9],[F[0],F[1]-34,d*.94],[F[0],F[1],d*.7],[F[0]+vt*2,F[1]+60,d*.78],[ft,N-14,d*.46]]),f:e.f,s:e.s,sw:14*i,rw:t.rw??5,lw:m,t:I=>H(I,$([[F[0]-9,F[1]+3],[F[0]+7,F[1]+7]]),2,e.l)}),St.push({p:$t([[ft-14,N-34],[ft+14,N-34],[ft+15,N],[ft-15,N]]),f:"#f2eff2",s:"#b4adc6",sw:8,lw:m})):St.push({p:At([[Pt,l,d*1.04],[W(Pt,F[0],.5)+vt*3,W(l,F[1],.5),d*.98],[F[0],F[1],d*.74],[W(F[0],ft,.4)+vt*3,W(F[1],N,.4),d*.74],[ft,N-8,d*(t.cuffw||.54)]]),f:f.f,s:f.s,sw:15*i,rw:t.rw??5,lw:m,t:I=>H(I,$([[F[0]-14,F[1]+8],[F[0]+8,F[1]-2]]),2,f.s)}),St.push({p:at([[ft-13*i,N-12],[ft+13*i,N-12],[ft+(vt>0?26:15)*i,N+10+J*10],[ft+(vt>0?23:12)*i,N+24+J*14],[ft-(vt<0?23:12)*i,N+24+J*14],[ft-(vt<0?26:15)*i,N+10+J*10]]),f:(t.shoe||Lt("#2d2a3d","#1c1930")).f,s:(t.shoe||Lt("#2d2a3d","#1c1930")).s,sw:9,lw:m,t:I=>H(I,$([[ft-14,N+15+J*12],[ft+14,N+15+J*12]]),2,"#e8e4ea")}),{q:Dt,A:St}},T=v(-1),S=v(1),C=vt=>{let Dt=[vt*(s-u*.5),o+26],J=t.arms?.[vt<0?0:1],ht=p!=null?Math.sin(p)*-vt:0,Pt=t.la||118,ft=t.lb||112,N=J?[J[0],J[1]]:[vt*(s+(i>1.2?6:-2))-vt*Math.max(0,ht)*44,o+26+(Pt+ft)*(.965-.16*Math.max(0,ht))];N=du(Dt,N,Pt+ft);let F=Hi(Dt,N,Pt,ft,J?.[2]??-vt),ct=J?.[3]??Math.atan2(N[1]-F[1],N[0]-F[0])-Math.PI/2,pt=t.sleeve??1,At=pt?h:e,St=[];St.push({p:xe([[Dt[0],Dt[1],u*1.12],[W(Dt[0],F[0],.38)+vt*(t.bic||0),W(Dt[1],F[1],.45),u*(t.bk||1)],[F[0],F[1],u*.8],[W(F[0],N[0],.35),W(F[1],N[1],.35),u*(t.fk||.86)],[N[0],N[1],u*.52]]),f:At.f,s:At.s,sw:11*i,rw:t.rw??5,lw:m,t:oe=>{H(oe,$([[F[0]-vt*2,F[1]-22],[F[0]+vt*4,F[1]-4]]),2,At.l||At.s)}});let I=si(N[0],N[1],ct,.82*(t.hs||1),e,J?.[5]??-vt,J?.[4]||"open",2.2,5);return t.wrist&&St.push({p:xe([[N[0]+Math.sin(ct)*16,N[1]-Math.cos(ct)*16,u*.66],[N[0],N[1],u*.6]]),f:t.wrist,s:"#a8761c",sw:5,lw:2.4}),{A:[...t.wrist?[St[0],I,St[1]]:[I,St[0]]],front:J?.[6]??!!J}},R=C(-1),w=C(1),M=t.neck||21*i,P=t.ny||44,z={p:at([[-M,o-P,1],[-M,o-8],[-s*.62,o+12],[-s*.6,o+84,1],[s*.6,o+84,1],[s*.62,o+12],[M,o-8],[M,o-P,1]]),f:e.f,s:e.s,sw:10,lw:m,d:vt=>{vt.fillStyle=e.s,vt.fillRect(-60,o-P-4,120,22)}},D=t.cut||"crew",V=D=="tank"?52:D=="v"?56:12,it=D=="tank"?.62:.42,K=D=="tank"?.8:1,st=l+(t.hem??26),q=t.flare||0,gt=D=="oneshoulder"?{p:at([[-s*.12,o+34],[s*.45,o-2,1],[s*.95,o+10,1],[r*1.12,o+110],[r,st,1],[-r,st,1],[-r*1.05,o+130],[-s*.86,o+86,1]]),f:h.f,s:h.s,sw:22*i,rw:t.rw??5,lw:m}:{p:at([[-s*K,o+(D=="tank"?8:20),D=="tank"?1:0],[-s*it,o-(D=="tank"?4:10),1],[-s*it*.62,o+V*.72],[0,o+(g?8:V)],[s*it*.62,o+V*.72],[s*it,o-(D=="tank"?4:10),1],[s*K,o+(D=="tank"?8:20),D=="tank"?1:0],[s*(D=="tank"?.74:.95),o+78],[r*(i>1.2?1.04:.94),o+176],[r+q,st,1],[0,st+(q?10:4)],[-r-q,st,1],[-r*(i>1.2?1.04:.94),o+176],[-s*(D=="tank"?.74:.95),o+78]]),f:h.f,s:h.s,sw:(t.bsw||22)*i,rw:t.rw??5,lw:m,d:t.bd,t:t.bt||(vt=>{H(vt,$([[-r*.5,o+170],[-r*.2,o+184]]),2,h.s),H(vt,$([[r*.55,o+140],[r*.2,o+160]]),2,h.s)})},bt=t.shorts?[{p:at([[-a*1.05,l-12,1],[a*1.05,l-12,1],[a*1.28,l+104,1],[6,l+98,1],[0,l+52],[-6,l+98,1],[-a*1.28,l+104,1]]),f:f.f,s:f.s,sw:20*i,rw:5,lw:m,t:vt=>{for(let Dt of[-1,1])H(vt,$([[Dt*a*1.24,l+96],[Dt*10,l+90]]),4,"#e9e6ee")}}]:[],Mt=T.q>S.q?[T.A,S.A]:[S.A,T.A];ot(n,[R.front?[]:R.A,w.front?[]:w.A,Mt,bt,z,gt],_),t.belt&&ot(n,[{p:at([[-r-2,l-14,1],[0,l-6],[r+2,l-14,1],[r+3,l+16,1],[0,l+26],[-r-3,l+16,1]]),f:"#5a3230",s:"#3a1d25",sw:8,lw:m,t:vt=>{let Dt=new Path2D;Dt.roundRect(-14,l-6,28,24,5),H(vt,Dt,4,"#d6d2d8")}}],3),t.mid&&t.mid(n),ot(n,[R.front?R.A:[],w.front?w.A:[]],_-1),t.fr&&t.fr(n),t.fs!==0&&tt(n,t.hx||0,o-(t.hy||78),(t.fs||1)*.83,t.ht||0,vt=>{if(g){let Dt=t.hair;ot(vt,[{p:at([[-42,-20],[-40,20],[-20,46],[20,46],[40,20],[42,-20],[26,-62],[-26,-62]]),f:Dt.f,s:Dt.s,sw:14,lw:2.4}],5),t.hst=="long"&&ot(vt,[{p:at([[-44,0],[-50,90,1],[50,90,1],[44,0]]),f:Dt.f,s:Dt.s,sw:14,lw:2.4}],5),t.hst=="cap"&&ot(vt,[{p:at([[-45,-14,1],[-30,-66],[30,-66],[45,-14,1]]),f:t.capc||"#8f8d99",s:"#5d5a70",sw:10,lw:2.4}],5)}else H2(vt,{skin:e,hair:t.hair,over:Pu[t.hst||"short"](t.hair),mouth:t.mouth,closed:t.closed,v:t.v,brow:t.brow,angry:t.angry,mous:t.mous,w:t.fw,h:t.fh,eye:t.eye,...t.face||{}})}),n.restore(),qe.k=b}var re=[{f:"#f3cdb4",s:"#b98c8d",l:"#8c5f68"},{f:"#a9714f",s:"#6d4040",l:"#4e2a33"},{f:"#6d4332",s:"#43262b",l:"#2c1720"},{f:"#f6e4d6",s:"#bda6b4",l:"#927b90"},{f:"#cf9468",s:"#8f5a50",l:"#6a3d3f"}],ae={brown:Lt("#5b3126","#351a1e"),dark:Lt("#2c2230","#17111f"),black:Lt("#241d2f","#120d1c"),ginger:Lt("#a4492a","#6b2620"),blond:Lt("#f0dba2","#b9976a"),red:Lt("#8e2f24","#571a20"),grey:Lt("#b7b3bd","#7d798d")},rt={teal:Lt("#23857d","#175560"),blue:Lt("#3560b4","#21407f"),green:Lt("#3f8a4a","#285c3f"),yellow:Lt("#d9c23c","#9f8231"),red:Lt("#cf4a4a","#8f2c3f"),white:Lt("#ece6e2","#aaa2b8"),navy:Lt("#31467e","#1e2a57"),grey:Lt("#8f91a2","#5e5f7a"),lav:Lt("#a7a6cf","#7472a5"),char:Lt("#383a4e","#222236")};function Mi(n,t,e,i,s,r=0){tt(n,t,e,i,r,a=>{H(a,$([[0,-20],[0,190]],0),9),H(a,$([[0,-20],[0,190]],0),4,"#b9b6c4");let o=at([[-170,20,1],[-120,-70],[0,-112],[120,-70],[170,20,1],[128,2],[86,16,1],[43,-2],[0,14,1],[-43,-2],[-86,16,1],[-128,2]]);ot(a,[{p:o,f:s.f,s:s.s,sw:26,lw:3,t:l=>{for(let c of[-86,0,86])H(l,$([[0,-112],[c*.8,-60],[c,14]]),2.4,s.s)}}],5)})}var Cn={f:"#e0a27c",s:"#9c5d55",l:"#6d3339"},xs=Lt("#2450a0","#172f66");var Iu={skin:Cn,b:1.32,sw:102,wa:62,hp:54,sh:600,hip:345,la:122,lb:112,ar:32,lr:36,top:xs,cut:"tank",sleeve:0,pant:xs,shorts:1,belt:1,neck:35,hy:84,hs:1.45,hk3:"fist",hair:Lt("#fff","#fff")},qr=(n,t={})=>{let e=t.fc||{};ue(n,{skin:Cn,b:1.32,sw:102,wa:64,hp:54,sh:600,hip:345,la:122,lb:112,ar:32,lr:36,top:xs,cut:"tank",sleeve:0,pant:xs,shorts:1,belt:1,neck:35,hy:84,fs:1.22,fw:43,jaw3:1.14,hst:"slick",beard:1,mous:"#8e2f24",chalk:1,hk3:"fist",wrist:"#eab53a",shoe:Lt("#f3f0f3","#aaa2bd"),hs:1.45,angry:e.angry??5,look3:(e.look||0)/4,mouth:e.mouth||"teeth",iris:"#3f5a74",bw:4.4,v:e.v,...t,hair:ae.red})};var vo=Lt("#b9bfd0","#6b7090"),Du=Lt("#565879","#34375a");function ri(n,t,e,i,s,r={}){let a=r.n||1,o=r.dx??18,l=r.rot||0;tt(n,t,e,1,r.a||0,c=>{for(let f=a-1;f>=0;f--){let u=f*o*2.1,d=Nt(u+o,0,i,s),g=Nt(u,0,i,s);c.save(),H(c,d,(r.ow??7)*2),H(c,g,(r.ow??7)*2),c.restore(),Ht(c,d,"#2c2f45"),Ht(c,$t([[u,-s],[u+o,-s],[u+o,s],[u,s]]),"#3a3d56"),c.save(),c.lineWidth=5,c.strokeStyle="#f6eab4",c.beginPath(),c.ellipse(u+o,0,i-2,s-3,0,-1.35,.5),c.stroke(),c.restore(),H(c,d,2.4)}let h=Nt(0,0,i,s);le(c,{p:h,f:Du.f,s:Du.s,sw:i*.14,rw:7,r:"#8d93ad",lw:4,d:f=>{f.save(),f.scale(i/100,s/100);for(let[u,d,g]of[[84,3,"#3a3d55"],[80,1.6,"#6c7089"],[52,2.4,"#3a3d55"],[34,2,"#3a3d55"]])f.strokeStyle=g,f.lineWidth=d,f.beginPath(),f.arc(0,0,u,0,7),f.stroke();f.rotate(l);for(let u=0;u<26;u++){let d=X(u,3)*6.28,g=30+X(u,4)*62;f.fillStyle=X(u,5)<.35?"#7c4038":"#3f4259",f.globalAlpha=.75,f.beginPath(),f.ellipse(Math.cos(d)*g,Math.sin(d)*g,1+X(u,6)*4,1+X(u,7)*2.5,d,0,7),f.fill()}f.fillStyle="#9ea2b6",f.globalAlpha=.85;for(let u=0;u<16;u++){let d=1.5+X(u,8)*.5,g=56+X(u,9)*24;f.beginPath(),f.ellipse(Math.cos(d)*g,Math.sin(d)*g,1.5+X(u,2)*3,1+X(u,1)*2,0,0,7),f.fill()}f.globalAlpha=.6,f.strokeStyle="#b9bdd0";for(let u=0;u<9;u++){f.lineWidth=.7;let d=X(u,11)*6.28;f.beginPath(),f.arc(0,0,38+X(u,12)*56,d,d+.35+X(u,13)*.5),f.stroke()}f.restore()}}),ot(c,[{p:Nt(0,0,i*.2,s*.17),f:"#7a7f98",s:"#4c5068",sw:8,lw:3}],3)})}function lr(n,t,e,i,s=i,r={}){let a=xe([[t[0],t[1],i],[e[0],e[1],s]],0);ot(n,[{p:a,f:vo.f,s:vo.s,sw:Math.max(i,s)*.75,rw:Math.max(i,s)*.22,r:"#eff2f8",lw:3}],r.ow??7)}var cr=(n,t,e,i={})=>ot(n,[{p:xe(t.map(s=>[s[0],s[1],e])),f:vo.f,s:vo.s,sw:e*.8,rw:e*.25,r:"#eff2f8",lw:3}],i.ow??6);function lh(n,t,e,i,s=1,r=9,a=["#5da23c","#7cc04b","#3f7f35"]){for(let o=0;o<r;o++){let l=(X(o,s)-.5)*1.5,c=i*(.5+X(o,s+3)*.7),h=t+(X(o,s+7)-.5)*i*1.5;n.fillStyle=a[o%3],n.beginPath(),n.moveTo(h-i*.055,e),n.quadraticCurveTo(h+l*c*.2,e-c*.6,h+l*c*.7,e-c),n.quadraticCurveTo(h+l*c*.35,e-c*.45,h+i*.07,e),n.fill()}}function Si(n,t,e,i,s=0,r=.32){for(let a=-40,o=0;a<1980;a+=e*r,o++)lh(n,a+X(o,i)*e*.4+Math.sin(s*2+a*.01)*3,t+X(o,i+1)*e*.35,e*(.7+X(o,i+2)*.6),o+i*50,7)}function hr(n,t,e,i,s=i*.16,r=.32,a="26,32,60"){n.save(),n.fillStyle=`rgba(${a},${r})`,n.beginPath(),n.ellipse(t,e,i,s,0,0,7),n.fill(),n.restore()}function fr(n,t,e,i,s,r={}){for(let a=0;a<s;a++){let o=(r.a0??-3.14)+X(a,r.s||1)*(r.a1??3.14),l=(r.v||900)*(.3+X(a,2+(r.s||1))),c=t+Math.cos(o)*l*i,h=e+Math.sin(o)*l*i+(r.g??900)*i*i,f=(r.r||12)*(.4+X(a,5));h>1200||tt(n,c,h,1,X(a,6)*6+i*8*(X(a,9)-.5),u=>le(u,{p:$t([[-f,-f*.5],[f*.4,-f*.8],[f,f*.2],[-f*.1,f*.7]]),f:(r.c||["#4a4b5f","#6d6f86","#d8d2ca"])[a%3],s:"#23223a",sw:f*.5,lw:r.lw??2.4}))}}function wi(n,t,e,i,s=1,r=["#fff","#d9d3e6"]){n.save(),n.globalAlpha*=s;for(let a=0;a<7;a++){let o=a*.9;n.fillStyle=r[1],n.beginPath(),n.arc(t+Math.cos(o)*i*.7+i*.08,e+Math.sin(o)*i*.35+i*.1,i*(.42+.2*X(a,3)),0,7),n.fill()}for(let a=0;a<7;a++){let o=a*.9;n.fillStyle=r[0],n.beginPath(),n.arc(t+Math.cos(o)*i*.7,e+Math.sin(o)*i*.35,i*(.38+.2*X(a,3)),0,7),n.fill()}n.restore()}function Yr(n,t,e,i,s,r,a){tt(n,t,e,i,r,o=>{let l=Math.sin(a*9+t)*10;ot(o,[{p:at([[-32,-60,1],[32,-66,1],[38,-10+l],[30,40],[44,84,1],[20,66,1],[8,88,1],[-8,64,1],[-26,82,1],[-30,20-l]]),f:s.f,s:s.s,sw:16,lw:3,t:c=>{c.fillStyle="rgba(255,255,255,.85)",c.beginPath(),c.moveTo(-32,-34),c.lineTo(35,-40),c.lineTo(36,-28),c.lineTo(-32,-22),c.fill()}}],4)})}function xo(n,t,e,i,s){tt(n,t,e,i,s,r=>ot(r,[{p:$t([[-26,-18],[2,-26],[4,16],[-22,22]]),f:"#f6f0ea",lw:2.6},{p:$t([[2,-26],[28,-14],[26,24],[4,16]]),f:"#c9c1d6",lw:2.6}],2))}function Uu(n,t=0,e=1){let i=e?"#50515a":"#42444f",s=e?"#33343e":"#2c2e3c";ot(n,[{p:at([[1210,760,1],[1360,500,1],[1470,420,1],[1500,470,1],[1470,560],[1330,790,1],[1240,860,1]]),f:"#3b3c4a",s:"#262738",sw:20,lw:4}],8);let r=at([[560,690,1],[520,560],[640,330],[830,130],[1010,40,1],[1160,40],[1300,150],[1455,330],[1480,390,1],[1400,560],[1250,700],[1060,810],[930,880,1],[900,880],[720,720]],!0,.3);ot(n,[{p:r,f:i,s,sw:74,rw:9,r:e?"#d5d2cf":"#8b8ea2",lw:5,d:a=>{for(let o=0;o<90;o++){a.fillStyle=["#61626b","#40414a","#8a4a33","#7d412f"][o%4],a.globalAlpha=o%4<2?.35:.8,a.beginPath();let l=540+X(o,1)*920,c=60+X(o,2)*780,h=8+X(o,3)*(o%4<2?46:13);for(let f=0;f<7;f++)a[f?"lineTo":"moveTo"](l+Math.cos(f*.9)*h*(.6+X(o,f+4)*.7),c+Math.sin(f*.9)*h*(.5+X(o,f+9)*.5));a.fill()}a.globalAlpha=1,H(a,$([[560,690],[700,560],[1e3,430],[1300,400],[1480,380]]),4,"#2c2c3c");for(let[o,l,c,h]of[[820,170,980,120],[1110,600,1180,380],[700,520,760,450]])H(a,$([[o,l],[c,h]],0),5,"#c9c6cc")}}],9),tt(n,1010,370,1,-.6,a=>{a.scale(1,1.18),a.font="800 150px Montserrat",a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.fillStyle="#24243a",a.fillText("1000 LB",10,14),a.fillStyle=e?"#b9b8ba":"#7d7f94",a.fillText("1000 LB",0,0),a.save(),a.beginPath(),a.rect(-420,-80,840,62),a.clip(),a.fillStyle=e?"#d9d6d2":"#8f91a6",a.fillText("1000 LB",0,0),a.restore()}),tt(n,640,740,1,-.72+t*1.15,a=>{ot(a,[{p:at([[-110,-60,1],[110,-70,1],[124,60,1],[-104,66,1]],!0,.2),f:"#8b8c98",s:"#4d4e60",sw:24,rw:8,r:"#e8e5e2",lw:4.5,t:o=>le(o,{p:Nt(-10,0,54,36),f:e?"#cfcdc9":"#777a8e",s:"#8b8b96",sw:10,lw:3.5})},{p:Nt(-118,0,26,58),f:"#6b6c7a",s:"#3f4051",sw:12,lw:4},{p:Nt(126,-6,26,58),f:"#6b6c7a",s:"#3f4051",sw:12,lw:4}],7)})}function Nu(n,t=Oe,e={}){ot(n,[{p:at([[180,-60,1],[360,60],[560,290],[700,470],[1e3,700,1],[1420,560,1],[1180,240],[960,40],[850,-60,1]],!0,.3),f:t.f,s:t.s,sw:80,lw:5}],11)}function Fu(n,t=Oe,e={}){let i=r=>({p:xe(r),f:t.f,s:t.s,sw:26,lw:5}),s=e.wig||0;ot(n,[i([[1545,900,62],[1600+s,1010,58],[1590+s,1160,50]]),i([[1450,960,64],[1480+s,1090,60],[1450+s,1230,52]]),i([[1330,960,64],[1330+s,1100,60],[1290+s,1240,52]]),{p:at([[985,690,1],[1010,840],[1060,960],[1080,1060],[1130,1120],[1190,1060],[1210,980],[1290,1040],[1420,1040],[1530,1e3],[1600,900],[1560,800],[1440,700],[1330,560,1]],!0,.34),f:t.f,s:t.s,sw:62,rw:0,lw:5,t:r=>{H(r,$([[1240,690],[1330,850]]),3,"#9b92c4"),H(r,$([[1330,680],[1420,820]]),3,"#9b92c4"),H(r,$([[1440,850],[1480,930]]),5),H(r,$([[1330,900],[1360,980]]),5),e.shade!==0&&(r.save(),r.clip(at([[985,690,1],[1010,840],[1060,960],[1130,1120],[1290,1040],[1530,1e3],[1560,800],[1330,560,1]])),r.fillStyle=t.s,r.beginPath(),r.moveTo(940,640),r.lineTo(1330,540),r.lineTo(1470,730),r.quadraticCurveTo(1220,760,1030,890),r.fill(),r.restore())}}],11)}function ys(n,t,e,i,s={}){let r=s.open??1;tt(n,t,e,i,0,a=>{let o=-78*r+(1-r)*2,l=at([[-74,o+36,1],[-40,o+4],[6,o-4],[50,o+10],[76,o+40,1],[70,46*(.55+.45*r)],[30,104*(.55+.45*r)],[-26,104*(.55+.45*r)],[-68,46*(.55+.45*r)]],!0,.33);a.fillStyle=s.lid||"#c3bce0",a.beginPath(),a.moveTo(-92,-20+(1-r)*30),a.quadraticCurveTo(-88,-136,10,-140),a.quadraticCurveTo(92,-136,92,-30),a.lineTo(80,o+40),a.lineTo(-80,o+36),a.fill(),H(a,$([[-98,-40],[-60,-112],[10,-138],[74,-112],[104,-44]]),3,"#7a6fa8"),a.save(),a.clip(l);let c=a.createLinearGradient(0,-90,0,100);c.addColorStop(0,"#120c22"),c.addColorStop(.5,"#1b1233"),c.addColorStop(1,"#5a4d8e"),Ht(a,Nt(0,0,90,120),s.refl?"#23341f":c),s.refl?s.refl(a):(H(a,Nt(0,8,50,72),6,"#3d3267"),H(a,Nt(0,8,56,80),2.5,"#7466a8"),Ht(a,Nt(0,4,26,44),"#0c0818"));let h=a.createLinearGradient(0,o,0,o+70);h.addColorStop(0,"rgba(10,6,22,.95)"),h.addColorStop(1,"rgba(10,6,22,0)"),a.fillStyle=h,a.fillRect(-100,o-10,200,90);let f=a.createRadialGradient(0,0,44,0,0,104);f.addColorStop(0,"rgba(8,6,20,0)"),f.addColorStop(1,"rgba(8,6,20,.85)"),a.fillStyle=f,a.fillRect(-100,-140,200,260),H(a,$([[62,-30],[68,10],[58,56]]),6,"#efe4b8"),a.restore();let u=at([[-90,o+48,1],[-50,o-2],[6,o-14],[60,o+2],[92,o+40,1],[54,o+20],[4,o+8],[-44,o+18]]);if(Ht(a,u,He),H(a,l,5),Ht(a,Nt(22,o*.62+(r<.8?18:0),16,14,.3),"#fff"),Ht(a,Nt(-32,50*r+14,7,6),"#fff"),s.tired){H(a,$([[-66,104*(.55+.45*r)],[0,112*(.55+.45*r)],[66,104*(.55+.45*r)]]),9,"#eeb0c6");for(let d of[-1,1])if(d==(s.side||-1))for(let g of[-24,4,30])H(a,$([[d*110,g],[d*152,g+(g-4)*.5]]),3,"#8a7fb5")}else H(a,$([[-60,122],[0,130],[60,122]]),3,"#a79dce")})}var bs=(n,t,e,i,s)=>tt(n,t,e,[i*s*.92,i*.78],.05*s,r=>{Ht(r,at([[-130,6,1],[-60,-10],[30,18],[110,60,1],[104,84,1],[10,48],[-126,20,1]]),"#b3a9d8"),Ht(r,at([[-134,-6,1],[-66,-20],[30,0],[106,46],[96,58,1],[108,64,1],[84,66,1],[100,78,1],[10,34],[-60,10]]),He)});function ch(n,t,e,i,s=0,r=900){tt(n,t,e,i,s,a=>{{a.save(),a.translate(-14,20),a.lineJoin="round";let l=$t([[0,0],[170,-36],[300,-38],[300+r,-60],[300+r,60],[322,44],[170,30]]);for(let c=0;c<6;c++)a.strokeStyle=a.fillStyle="rgba(60,40,110,.085)",a.lineWidth=2+c*6,a.stroke(l),a.fill(l);a.restore()}a.save(),ot(a,[{p:$t([[300,-34],[300+r,-60],[300+r,60],[300,40]]),f:"#f8eccb",s:"#cbb7c4",sw:28,lw:4},{p:$t([[0,0],[170,-36],[322,-34],[322,44],[170,30]]),f:"#8b8f9d",s:"#4b4d63",sw:20,rw:8,r:"#f2f3f5",lw:4}],7),a.restore();let o=Lt("#fbf2e6","#b3a9da");ot(a,[{p:at([[260,30],[250,190],[330,420],[440,640,1],[760,640,1],[740,440],[690,270],[640,90],[470,-40],[330,-60]],!0,.34),f:o.f,s:o.s,sw:70,lw:4.5,t:l=>{for(let[c,h,f,u]of[[470,150,520,300],[540,150,590,290],[600,170,640,270]])H(l,$([[c,h],[(c+f)/2-6,(h+u)/2],[f,u]]),3,"#8f84ba")}},...[0,1,2].map(l=>({p:xe([[640-l*78,-70+l*-14,46],[690-l*78,0+l*-12,44],[664-l*84,78-l*14,38]]),f:o.f,s:o.s,sw:20,lw:4.5})),{p:xe([[300,130,52],[296,20,50],[330,-90,46],[400,-150,36]]),f:o.f,s:o.s,sw:24,lw:4.5}],9)})}function Zr(n,t,e,i,s,r,a,o){tt(n,t,e,i,0,l=>{l.transform(1,s,0,1,0,0);let c=(h,f,u,d,g=8)=>{let _=new Path2D;return _.roundRect(h,f,u,d,g),_};ot(l,[{p:$t([[-250,150],[-196,150],[-196,620],[-250,620]]),f:"#3c4270",s:"#262a50",sw:18,lw:3.5},{p:$t([[196,150],[250,150],[250,620],[196,620]]),f:"#3c4270",s:"#262a50",sw:18,lw:3.5}],6),ot(l,[{p:c(-330,-172,660,344),f:"#2b55b0",s:"#1b3879",sw:22,rw:8,r:"#5a86d6",lw:4}],8),le(l,{p:c(-288,-132,576,262,4),f:"#1d2033",s:"#12131f",sw:14,lw:4.5}),r&&(l.font="800 52px Montserrat",l.textAlign="center",l.fillStyle="#f5efe2",l.fillText(r,0,-66)),X2(l,a,0,r?42:0,r?1:1.35),o&&(l.strokeStyle=l.fillStyle="#f0b04a",l.lineWidth=7,l.beginPath(),l.arc(-205,8,36,0,7),l.moveTo(-205,-28),l.lineTo(-205,-44),l.moveTo(-218,-46),l.lineTo(-192,-46),l.moveTo(-205,8),l.lineTo(-188,-10),l.stroke(),o(l)),l.save(),l.clip(c(-288,-132,576,262,4)),l.fillStyle="rgba(200,214,255,.10)",l.beginPath(),l.moveTo(-230,-132),l.lineTo(-140,-132),l.lineTo(-250,130),l.lineTo(-340,130),l.fill(),l.restore()})}var W2={0:"abcdef",1:"bc",2:"abged",3:"abgcd",4:"fgbc",5:"afgcd",6:"afgedc",7:"abc",8:"abcdefg",9:"abcdfg"};function X2(n,t,e,i,s){let r=60*s,a=112*s,o=24*s,l=[...t].reduce((h,f)=>h+(f=="."?o:r+o),-o),c=e-l/2;for(let h of t){if(h=="."){n.fillStyle="#ffb347",n.fillRect(c-o*.3,i+a/2-11*s,12*s,12*s),c+=o;continue}let f={a:[[0,0],[1,0]],b:[[1,0],[1,.5]],c:[[1,.5],[1,1]],d:[[0,1],[1,1]],e:[[0,.5],[0,1]],f:[[0,0],[0,.5]],g:[[0,.5],[1,.5]]};for(let u in f){let d=W2[h].includes(u),[g,_]=f[u];n.strokeStyle=d?"#ffb648":"rgba(255,170,90,.08)",n.lineWidth=13*s,n.lineCap="round";let m=(_[0]-g[0])*.16,p=(_[1]-g[1])*.18;n.beginPath(),n.moveTo(c+(g[0]+m)*r,i-a/2+(g[1]+p)*a),n.lineTo(c+(_[0]-m)*r,i-a/2+(_[1]-p)*a),d?(n.save(),n.shadowColor="#ff9d2e",n.shadowBlur=16,n.stroke(),n.restore()):n.stroke()}c+=r+o}}function Kr(n,t){let e=t.up||0,i=t.yoke?Lt(t.yoke,"#8a8498"):null;tt(n,-250,0,1.08,0,s=>ue(s,{skin:t.skin,hair:t.hair,hst:t.hst||(t.wild?"spike":"short"),top:t.top,...i?{k3:3,c3:[t.top,t.wild?Lt("#cf2f34","#8f1d30"):i,t.top]}:{},pant:rt.char,shoe:Lt(t.shoe||"#e2dee6","#8b87a0"),yaw:t.vy??1.12,flatb:1,hd3:[0,-1,.45],lean3:1.86-e*.6,hipY:314+e*20,hpit:1.6-e*2.6,hyaw:0,sh:575,hz:10,feet3:[[-34,62,-175,-.95],[34,52,-20,-.7]],h3:[[-78,62+e*150,262+e*70],[78,62+e*130,262+e*60]],hp3:[0,.2,-1],big:1}))}function hh(n,t,e,i,s){tt(n,t,e,i,s.r||0,r=>{let a=s.sl;ot(r,[{p:xe([[s.bx??-160,520,74],[(s.bx??-160)*.45,260,58],[-6,96,40]]),f:a.f,s:a.s,sw:22,rw:15,lw:4}],8),tt(r,30,-78,1,s.pr||0,o=>{let l=new Path2D;l.roundRect(-125,-74,250,140,14),ot(o,[{p:l,f:"#191a2c",lw:3}],6);let c=new Path2D;c.rect(-112,-62,224,116),o.save(),o.clip(c),s.off?Ht(o,c,"#10111d"):(Ht(o,c,"#76b34a"),o.fillStyle="#a03a34",o.fillRect(-112,14,224,60),o.fillStyle="#f0e6dc",o.fillRect(-112,30,224,3),tt(o,s.hx||0,-26,.12,0,h=>Xr(h,{ph:s.ph||0,band:1}))),o.restore()}),ot(r,si(-4,96,Math.PI-.1,1.55,s.skin,1,"fist",3.4,10),6)})}function Ou(n,t,e,i,s,r){tt(n,t,e,i,0,a=>{let o=s=="cap"||s=="beanie"?at([[-120,150,1],[-118,20],[-70,-70],[0,-94],[70,-70],[118,20],[120,150,1]]):s=="curly"?(()=>{let l=[];for(let c=0;c<26;c++){let h=c/26*6.283;l.push([Math.cos(h)*(126+12*(c%2)),60+Math.sin(h)*(140+12*(c%2))])}return at(l)})():at([[-110,180,1],[-118,30],[-66,-66],[0,-86],[66,-66],[118,30],[110,180,1]]);ot(a,[{p:o,f:r.f,s:r.s,sw:40,rw:13,lw:4,t:l=>{if(s=="cap"){let c=new Path2D;c.ellipse(0,110,40,34,0,3.14,6.28),H(l,c,4),H(l,$([[0,-90],[0,70]]),3,r.s)}s=="beanie"&&H(l,$([[-116,70],[0,40],[116,70]]),4)}}],9)})}function fh(n,t,e,i,s,r=0,a=.31){tt(n,t,e,1,r,o=>{ot(o,[{p:(()=>{let c=new Path2D;return c.rect(i/2-14,-s*.36,46,s*.72),c})(),f:"#5b5c66",s:"#34353f",sw:16,lw:4},{p:(()=>{let c=new Path2D;return c.rect(i/2+22,-s*.24,20,s*.48),c})(),f:"#cfcfd2",s:"#8b8c98",sw:8,lw:3.5}],7);let l=at([[-i/2,-s/2+8,1],[0,-s/2-8],[i/2,-s/2+6,1],[i/2-6,s/2-6,1],[0,s/2+10],[-i/2+6,s/2-4,1]],!0,.3);ot(o,[{p:l,f:"#50525c",s:"#31323d",sw:i*.16,rw:8,r:"#a9a8ae",lw:4.5,d:c=>{c.fillStyle="rgba(28,28,44,.45)",c.fillRect(-i/2,-s/2-20,i*.16,s+40);for(let h=0;h<46;h++)c.fillStyle=["#5f6069","#42434d","#8a4a33","#76402f"][h%4],c.globalAlpha=h%4<2?.6:.7,c.beginPath(),c.ellipse(-i/2+X(h,1)*i,-s/2+X(h,2)*s,4+X(h,3)*(h%4<2?i*.07:8),3+X(h,4)*(h%4<2?s*.05:5),X(h,5)*3,0,7),c.fill();c.globalAlpha=1;for(let h=0;h<5;h++){let f=-i*.4+X(h,7)*i*.8,u=-s*.35+X(h,8)*s*.7;H(c,$([[f,u],[f+20,u-34]],0),3,"#bdbbb8")}}}],8),o.font=`800 ${i*a*.62}px Montserrat`,o.textAlign="center",o.textBaseline="middle",o.save(),o.scale(1,1.25),o.fillStyle="#1f2030",o.fillText("1000 LB",4,8),o.fillStyle="#96969c",o.fillText("1000 LB",0,2),o.save(),o.beginPath(),o.rect(-i,-s,2*i,s*.97),o.clip(),o.fillStyle="#cfcdca",o.fillText("1000 LB",0,2),o.restore(),o.restore()})}var $e=Math.PI,yo=(n,t)=>{for(let e=1;e<n.length;e++)if(t<=n[e][0]){let i=n[e-1],s=n[e],r=s[2]?s[2](Xt((t-i[0])/(s[0]-i[0]))):Ut(i[0],s[0],t);return Array.isArray(i[1])?i[1].map((a,o)=>W(a,s[1][o],r)):W(i[1],s[1],r)}return n[n.length-1][1]},Fn=n=>n,Qe=(n,t,e,i,s,r={})=>{let a=i/760;r.sh!==0&&hr(n,t,e,i*.24,i*.034,.34),r.ref&&(n.save(),n.globalAlpha*=r.ref,tt(n,t,e+a*8,[a,-a*.9],0,s),n.restore()),tt(n,t,e,[a*(r.flip||1),a],0,s),r.tuft&&lh(n,t,e+a*14,a*60,t*7|0,14)},Jr=(n,t,e,i,s,r={})=>{let a=s.side?566:588;r.sh!==0&&hr(n,t,e+a*i,i*150,i*24,.34);let o=l=>s.side?tt(l,-10,566,1,s.tilt??.13,c=>{c.translate(10,-566),Xr(c,s)}):Nn(l,s);r.ref&&(n.save(),n.globalAlpha*=r.ref,tt(n,t,e+(2*a+14)*i,[i*(r.flip||1),-i],0,o),n.restore()),tt(n,t,e,[i*(r.flip||1),i],0,o)},Yn=null,Bu=(n,t,e,i,s=5)=>{Yn=Yn||document.createElement("canvas");let r=n.getTransform();Yn.width=n.canvas.width,Yn.height=n.canvas.height;let a=Yn.getContext("2d");a.setTransform(r),t(a),a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-in",a.fillStyle=i||e,a.fillRect(0,0,Yn.width,Yn.height),n.save(),n.setTransform(1,0,0,1,0,0);let o=s*r.a;if(i)for(let l=0;l<12;l++)n.drawImage(Yn,Math.cos(l*.5236)*o,Math.sin(l*.5236)*o);a.fillStyle=e,a.fillRect(0,0,Yn.width,Yn.height),n.drawImage(Yn,0,0),n.restore()};var ku=(n,t,e,i,s,r="#17171f",a="#f4e8c6",o=90)=>{n.fillStyle=r,n.fillRect(0,0,1920,1080),n.fillStyle=a;for(let l=0;l<i;l++){let c=X(l,s)*6.283,h=.004+X(l,s+1)*.028,f=o+X(l,s+2)*260;n.beginPath(),n.moveTo(t+Math.cos(c)*f,e+Math.sin(c)*f),n.lineTo(t+Math.cos(c-h)*2400,e+Math.sin(c-h)*2400),n.lineTo(t+Math.cos(c+h)*2400,e+Math.sin(c+h)*2400),n.fill()}};var uh=(n,t,e,i,s=.8)=>{n.fillStyle="#fffbe9";for(let r=0;r<e;r++){let a=(X(r,i)*1920+t*30*(X(r,i+4)-.3)+1920)%1920,o=(X(r,i+1)*1080+t*-18+1080)%1080;n.globalAlpha=s*(.3+.7*X(r,i+2)),n.beginPath(),n.arc(a,o,1.2+X(r,i+3)*2.6,0,7),n.fill()}n.globalAlpha=1},bo=(n,t,e,i,s)=>{if(s<=0||s>=1)return;let r=1-s;n.save(),n.globalAlpha*=r,n.strokeStyle="#f3f0f6",n.lineWidth=3*i;for(let a of[1,1.7])n.beginPath(),n.ellipse(t,e,70*i*a*(.3+s),15*i*a*(.3+s),0,0,7),n.stroke();n.restore();for(let a=0;a<9;a++){let o=-$e*(.12+.76*X(a,3)),l=(90+X(a,4)*110)*i,c=t+Math.cos(o)*l*s,h=e+Math.sin(o)*l*s*1.6+260*i*s*s;le(n,{p:Nt(c,h,4.5*i*r+1,5.5*i*r+1),f:"#fbf9fc",lw:1.6})}s<.55&&ot(n,[{p:at([[t-46*i,e,1],[t-38*i,e-34*i*(1-s)],[t-20*i,e-10*i],[t-4*i,e-52*i*(1-s)],[t+14*i,e-12*i],[t+34*i,e-38*i*(1-s)],[t+48*i,e,1]]),f:"#f7f5fa",s:"#b9b4d4",sw:9*i,lw:2}],1.6)},Mo=n=>n*5.4,ur=n=>{let t=o=>X(n,o),e=re[t(1)*5|0],i=[ae.brown,ae.dark,ae.black,ae.ginger,ae.brown][t(2)*5|0],s=["short","bob","curly","cap","long","buzz","beanie"][t(3)*7|0],r=[rt.teal,rt.white,rt.red,rt.yellow,rt.blue,rt.green,rt.lav,rt.grey][(n*3+(t(4)*2|0))%8],a=t(5)<.36;return{skin:e,hair:s=="cap"?rt.grey:s=="beanie"?rt.teal:i,hst:s,top:r,pant:t(6)<.6?rt.navy:rt.char,wa:a?72:54,flare:a?16:0,hem:a?84:30,mouth:["flat","o","smile","flat"][t(7)*4|0],closed:t(8)<.12,v:(t(9)-.5)*1.2}},Xu=n=>[null,[[-30,-420,1],[34,-430,-1]],[null,[-10,-430,-1]],[[-58,-350,1],[58,-350,-1]],[[-24,-470,1],null]][X(n,12)*5|0],qu=(n,t)=>{let e=ur(t);tt(n,64,498,.46,0,i=>{ue(i,{...e,ow:9,rw:0,arms:Xu(t)||void 0})}),t%3&&Mi(n,64+(t%2?8:-6),150,.4,[rt.yellow,rt.yellow,rt.red,rt.teal][t%4],(X(t,3)-.5)*.3)},Y2=(n,t,e,i,s)=>{let r=[];for(let o=0;o<70;o++){let l=X(o,1)*2-1,c=Math.pow(1-Math.abs(l)**1.7,.8)*(.86+.16*Math.sin(l*7+1)),h=X(o,2);r.push([t+l*i*.92,e-h*c*s*.92,(.16+.13*X(o,3))*s*(1.5-h*.5)])}r.sort((o,l)=>o[1]-l[1]);let a=(o,l,c,h)=>{n.fillStyle=o,n.beginPath();for(let[f,u,d]of r)n.moveTo(f+l+d*h,u+c),n.arc(f+l,u+c,d*h,0,7);n.fill()};a("#8fa6da",0,10,1.04),a("#c3d1ef",-4,-6,1),a("#eef2fb",-12,-18,.9),n.fillStyle="#ffffff",n.beginPath();for(let[o,l,c]of r)l<e-s*.22&&(n.moveTo(o-20+c*.62,l-34),n.arc(o-20,l-34,c*.62,0,7));n.fill(),n.fillStyle="rgba(127,151,207,.55)";for(let o=0;o<9;o++)n.beginPath(),n.ellipse(t+(X(o,7)*2-1)*i*.7,e-X(o,8)*s*.35,90+X(o,9)*70,20+X(o,4)*16,0,0,7),n.fill()},zu={},Z2=(n,t,e)=>{let i=n.getTransform(),s=[n.canvas.width,n.canvas.height,i.a,i.b,i.c,i.d,i.e,i.f].map(a=>a.toFixed(3)).join(),r=zu[t];if(!r||r.k!==s){let a=document.createElement("canvas");a.width=n.canvas.width,a.height=n.canvas.height;let o=a.getContext("2d");o.setTransform(i),e(o),r=zu[t]={k:s,v:a}}n.save(),n.setTransform(1,0,0,1,0,0),n.drawImage(r.v,0,0),n.restore()},K2=n=>{let t=(i,s)=>Ht(n,$t(i),s);t([[620,430],[800,320],[960,300],[1190,430],[1190,560],[620,560]],"#46506f"),t([[1004,322],[1118,322],[1118,390],[1004,390]],"#7f8cab"),t([[1e3,322],[1060,296],[1124,322]],"#4f7f92"),t([[790,520],[1070,520],[1070,800],[790,800]],"#6d3038");for(let i=0;i<6;i++)t([[810+i*42,640],[832+i*42,640],[832+i*42,700],[810+i*42,700]],"#4b2230");for(let[i,s,r,a]of[[830,560,100,"#2a5f38"],[930,500,118,"#2f6b3f"],[1e3,590,90,"#28573a"],[880,470,60,"#4f8f4a"],[960,440,58,"#5b9f50"]])n.fillStyle=a,n.beginPath(),n.arc(i,s,r,0,7),n.fill();n.fillStyle="#3a2a38",n.fillRect(900,660,26,130),t([[-40,150],[190,190],[790,740],[-40,740]],"#b9c0d4");for(let i=0;i<22;i++)for(let s=0;s<46;s++){let r=170+i*27,a=-30+s*19+i%2*9;if(a>190+(r-190)*1.05-30)continue;let o=s*31+i*97;X(o,9)<.12||(n.fillStyle=["#e9e4e2","#efe9e6","#d5504a","#2f8a7c","#e9d9c6","#3a5db0","#c98f77","#5a3a40"][X(o,2)*8|0],n.fillRect(a+X(o,3)*5,r,12,17),n.fillStyle=["#e8b9a0","#7c4c36","#3c2630"][X(o,4)*3|0],n.beginPath(),n.arc(a+6+X(o,3)*5,r-3,6,0,7),n.fill())}for(let i=0;i<21;i++)t([[186+i*29,170+i*27],[226+i*29,170+i*27],[226+i*29,200+i*27],[186+i*29,200+i*27]],i%2?"#a8433f":"#c4584f");t([[-40,520],[330,520],[330,580],[-40,580]],"#2c4c96");for(let i of[30,180,300])t([[i,520],[i+26,520],[i+26,740],[i,740]],"#e6dfe0");t([[-40,735],[840,735],[840,775],[-40,775]],"#e8e4ea"),t([[-40,775],[840,775],[840,800],[-40,800]],"#2c4c96"),n.strokeStyle="#5a5a72",n.lineWidth=7,n.beginPath(),n.moveTo(246,60),n.lineTo(250,330),n.stroke(),t([[112,64],[246,44],[246,130],[114,150]],"#edb43e"),t([[1066,470],[1960,370],[1960,810],[1066,800]],"#a8a3ae");for(let i=0;i<9;i++)for(let s=0;s<4;s++)if((i*3+s)%4==0){let r=1066+i*100,a=o=>470-(r-1066)*.112+o;t([[r,a(s*88)],[r+100,a(s*88)-11],[r+100,a(s*88)+76],[r,a(s*88)+86]],"rgba(120,112,130,.22)")}t([[1066,470],[1960,370],[1960,384],[1066,486]],"#d6d0d8");let e=n.createLinearGradient(0,800,0,1080);e.addColorStop(0,"#3f7d33"),e.addColorStop(1,"#64ab3c"),n.fillStyle=e,n.fillRect(-60,800,2060,340),t([[-60,798],[2e3,798],[2e3,812],[-60,812]],"#8e3a3c"),t([[1240,1090],[1980,960],[1980,1140],[1240,1140]],"#a83a35"),t([[1200,1084],[1980,944],[1980,962],[1240,1092]],"#e8d8cb"),t([[-40,800],[700,790],[700,960],[-40,985]],"#27479a"),t([[-40,800],[700,790],[700,806],[-40,818]],"#e0a53a");for(let[i,s,r,a]of[[10,850,130,74],[222,812,226,130],[290,900,120,56],[520,850,140,70]])t([[i,s],[i+r,s-4],[i+r,s+a],[i,s+a+4]],"#f0e6d8"),t([[i,s+a*.72],[i+r,s+a*.68],[i+r,s+a],[i,s+a+4]],"#c9bcc4");for(let[i,s,r]of[[530,1e3,.2],[925,1e3,-.1],[1280,970,.5]])n.fillStyle="#34324a",n.beginPath(),n.ellipse(i,s,24,46,r,0,7),n.fill(),n.fillStyle="#565570",n.beginPath(),n.ellipse(i+6,s,13,30,r,0,7),n.fill();t([[10,985],[160,985],[130,1040],[50,1040]],"#7a4a3c"),Q2(n)},J2=(n,t)=>[55.4+n*.77,3.5+n*.44,t],$2=(n,t)=>{let e=[];for(let o=0;o<44;o++)for(let l=0;l<300;l++){let c=o*311+l;e.push([o,l,c])}let i=[];for(let[o,l,c]of e){if(-34+l*.62>77)continue;let h=J2(o+X(c,5)*.5,-34+l*.62+X(c,6)*.5),f=t.proj(h[0],h[1],h[2]);f.z<2||f.x<-40||f.x>1960||f.y<-20||f.y>1110||i.push([f.z,f.x,f.y,f.k,c])}i.sort((o,l)=>l[0]-o[0]);let s=["#e9e4e2","#c93f3f","#2f8a7c","#e2b53c","#3a5db0","#3f8a45","#6a4a8a","#d98a6a","#efe9e6","#394066"],r=["#3a2028","#6b3a2c","#a8482f","#231a2c","#2f7d74","#d9b36a"],a=["#f0c7ae","#c48a68","#7c4c36","#e6b79c"];for(let[o,l,c,h,f]of i){let u=h*.27,d=h*.66;n.fillStyle="#1d1730",n.beginPath(),n.ellipse(l,c+d*.1,u*1.12,d*.62,0,0,7),n.fill(),n.fillStyle=s[X(f,1)*10|0],n.beginPath(),n.ellipse(l,c+d*.1,u,d*.55,0,0,7),n.fill(),n.fillStyle=a[X(f,2)*4|0],n.beginPath(),n.arc(l+u*.12,c-d*.5,u*.5,0,7),n.fill(),n.fillStyle=r[X(f,3)*6|0],n.beginPath(),n.arc(l-u*.04,c-d*.6,u*.52,0,7),n.fill()}},Q2=n=>{for(let t=0;t<5;t++)H(n,$([[1530+t*28,540],[1600+t*28,770]],0),9,"#2c2a48");H(n,$([[1530,790],[1570,690],[1700,690],[1760,930]],0),8,"#2c2a48"),H(n,$([[1570,690],[1500,900]],0),8,"#2c2a48")},j2=(n,t,e,i,s,r,a,o)=>{if(n.save(),n.globalAlpha*=o,tt(n,t,e,i*.94,0,l=>{nh(l,s,r,a,Iu),yi(l,[[-150,4],[0,2],[150,4]],6,a*8|0)}),n.restore(),o<1)for(let l=0;l<90;l++){n.fillStyle=`rgba(255,255,255,${.75*(1-Math.abs(o-.5)*2)})`;let c=t+(X(l,61)-.5)*430*i,h=e-X(l,62)*520*i;n.fillRect(c+Math.sin(l+a*3)*14*(1-o),h+(1-o)*30,4,4)}},dh=[[-330,20],[-340,-34],[-290,-70],[-150,-86],[-60,-132],[30,-148],[150,-140],[250,-110],[318,-40],[330,30],[318,104,1],[288,110],[282,40],[222,2],[160,40],[150,84],[90,72],[-20,60],[-110,40],[-150,46],[-160,10],[-212,-34],[-268,8],[-280,48],[-330,40]],t_=[[-108,-88],[20,-132],[150,-122],[236,-92],[262,-30],[120,-50],[-108,-88]],e_=[[30,-132],[-10,-66],[0,50]];var Ti=[{n:"plates",at:0,w:"day",f:[72],env:n=>{let t=1.2+n*3.4;return{p:[-10,2.2,10],l:[-10+Math.sin(t)*30,7.5,10-Math.cos(t)*30],f:62,r:.36}},smear:n=>[54,18],go(n,t,e){let i=1+.04*t+Mn((t-1.62)/.45)*1.05,s=r=>{r.lineCap="round";for(let a=0;a<46;a++){let o=X(a,2),l=(t*2.3+X(a,5))%1,c=1130+o*640,h=140+X(a,3)*420*(1-o*.7),f=500+X(a,4)*700;r.globalAlpha=.25+.6*X(a,6),r.strokeStyle=a%6?"#f4f6ff":"#cfd8f0",r.lineWidth=1+X(a,7)*3.6,r.beginPath(),r.moveTo(c,h),r.bezierCurveTo(c-f*.25,h-150-l*50,c-f*.6,h-240+30*Math.sin(a+t*14),c-f-l*160,h-330+90*Math.sin(a*2+t*9)),r.stroke()}r.globalAlpha=1,r.fillStyle="#fff";for(let a=0;a<30;a++){let o=(t*1.8+X(a,9))%1;r.globalAlpha=1-o,r.beginPath(),r.arc(1e3-o*900-X(a,8)*200,640-X(a,10)*300-o*160,2+X(a,11)*4,0,7),r.fill()}r.globalAlpha=1};tt(n,1200,600,i,Math.sin(t*31)*.006,r=>{r.translate(-1200+Math.sin(t*43)*5,-600+Math.cos(t*37)*5),s(r),ri(r,1230,590,322,462,{n:5,dx:40,rot:t*7.5,a:.06,ow:9}),lr(r,[1130,632],[-120,1080],50,78,{ow:9}),ot(r,[{p:Nt(1150,626,58,80,.25),f:"#8d93ab",s:"#565b75",sw:20,rw:8,r:"#e8ecf6",lw:4}],7),lr(r,[1146,628],[1080,650],50,51,{ow:0})})}},{n:"grin",at:2.067,w:"day",env:n=>({p:[4,1.2,30],l:[-26,27,8+n*1.5],f:50,sky:2.2,sz:0}),go(n,t,e){let i=t-.45,s=.03+i*.1;tt(n,960+i*-34,560+i*26,1+t*.05,s,r=>{r.translate(-960,-540);let a=1;ri(r,1230,20,190,176,{n:1,dx:12,rot:t*4,ow:9}),ot(r,[{p:xe([[420,800,104],[800,770,96],[1030,720,82],[1240,690,72],[1420,560,46]]),f:Cn.f,s:Cn.s,sw:46,rw:12,lw:4.4,t:l=>{H(l,$([[960,690],[1040,650],[1130,672]]),3,Cn.l),l.fillStyle="rgba(255,246,236,.55)",l.fill(at([[1090,650],[1210,630],[1300,600],[1330,650],[1230,720],[1150,760],[1180,700]]))}}],9),lr(r,[1236,-20],[1520,860],25,32,{ow:9}),ot(r,[{p:xe([[1210,660,66],[1290,636,60]],0),f:"#efbf3e",s:"#a8761c",sw:22,rw:10,lw:4}],7),tt(r,1400,628,1,-1.15,l=>ot(l,si(0,0,-$e/2+.5,3.5,Cn,1,"fist",4.6,16),8)),ri(r,1740,1010,430,190,{n:4,dx:26,rot:t*4,ow:9}),tt(r,590,500,3.5,-.03,l=>{l.translate(0,330),rh(l,{skin:Cn,hair:ae.red,hst:"slick",beard:1,mous:"#8e2f24",mouth:"teeth",angry:4,fw:43,jaw3:1.14,fs:1.06,hyaw:.14,iris:"#3f5a74",bw:4.4,nk:34})}),ot(r,[{p:at([[250,1200,1],[300,980],[400,800],[560,724],[780,730],[980,800],[1220,900],[1500,1010],[1560,1200,1]]),f:Cn.f,s:Cn.s,sw:0,lw:5,d:l=>{l.fillStyle=Cn.s,l.fill(at([[200,1200],[360,900],[480,760],[560,760],[500,900],[640,1040],[900,1090],[1500,1140],[1500,1300],[200,1300]]))},t:l=>{H(l,$([[760,860],[900,900],[1010,960]]),4,Cn.l),H(l,$([[1190,1e3],[1220,950],[1290,940]]),4,Cn.l)}},{p:at([[330,1100,1],[340,900],[380,830,1],[440,850],[430,1100,1]]),f:xs.f,s:xs.s,sw:30,lw:4}],10);let o=Math.exp(-Math.pow((t-.33)/.17,2));pu(r,1430,790,420,"rgba(255,206,60,.95)",o),Gi(r,1310,650,300*o+1,o),Gi(r,1450,800,170*o+1,o,"#fffbe0");for(let l=0;l<26;l++)Ht(r,Nt(1380+X(l,1)*330+t*60,780+X(l,2)*170+t*t*160,2+X(l,3)*6),"#fff")})}},{n:"low",at:3.067,w:"day",env:n=>({p:[-2,.34,14-n*.4],l:[-34,8.6,48-n*.4],f:46,sky:2.9}),go(n,t,e,i){let s=-.9+t*1.05+Mn((t-1.5)/.8)*1.6,r={x:835+t*30,y:868};hr(n,r.x,r.y+4,230,20,.4);{let a=.93+t*.03,o=yo([[0,[1075,360]],[1.2,[1120,300]],[1.75,[1050,320]],[2.3,[1040,330]]],t),l=Mn((t-1.2)/.6),c=100*W(.72,.98,Ut(0,1.2,t))*W(1,.62,l),h=(W(985,1090,l)-r.x)/a,f=(W(330,285,l)-r.y)/a;l<.1&&(lr(n,[960,235+t*30],[o[0],o[1]],8,11,{ow:5}),ri(n,950+t*20,225+t*40,44,58,{n:1,dx:8,rot:t*5,ow:5})),tt(n,r.x,r.y,a,0,u=>qr(u,{yaw:W(1.95,1.1,Ut(1.3,1.9,t)),hyaw:1,fs:1.3,arms:[[h-30,f+16,-1,null,"fist",1,1,30],[h+44,f,1,null,"fist",1,1,-20]],ph:1.2+t*1.6,stride:.45,fc:{mouth:"small"}})),l>0&&lr(n,[o[0],o[1]],[W(o[0]+60,1700,l),W(o[1],170,l)],12,8,{ow:5}),ri(n,o[0],o[1],c,104,{n:l>.3?4:2,dx:13,rot:t*5,ow:6})}for(let a=0;a<5;a++){let o=t-.7-a*.12;o>0&&Yr(n,1230+a*60+o*120*(1+X(a,1)),600-o*110+70*Math.sin(o*5+a)-a*12,.7+.25*X(a,2)+o*.35,a%2?rt.blue:Lt("#e8b23a","#a8741f"),o*3+a,e)}Si(n,1040,120,4,e,.42)},shafts:.75,top:.35,fg(n,t,e){let i=Math.sin(e*3)*5;tt(n,25,Math.max(0,1-t*2)*8,1,0,s=>{ot(s,[{p:at([[1610,-60,1],[1590,300],[1596,640],[1612,860,1],[2e3,860,1],[2e3,-60,1]]),f:"#363f6e",s:"#20264b",sw:120,rw:16,lw:5,t:r=>{H(r,$([[1700,300],[1740,560],[1730,850]]),4,"#1b2042")}}],13),ot(s,[{p:at([[1570,-60,1],[1560,300],[1535+i,610,1],[1650+i,626,1],[1680,300],[1700,-60,1]]),f:"#a8507a",s:"#6f2f58",sw:44,rw:12,lw:4.5,t:r=>{for(let a of[0,34])H(r,$([[1600+a,-20],[1594+a,300],[1578+a+i,612]]),3.5,"#c987a5")}}],10),tt(s,1768,20,3.6,.06,r=>ot(r,si(0,0,0,1.5,Oe,1,"open",2.4,7),3)),tt(s,1800,900,1,0,r=>{let a=new Path2D;a.roundRect(-215,-90,520,240,26),ot(r,[{p:a,f:"#3c3d49",s:"#25263a",sw:50,rw:10,r:"#8c8d99",lw:5}],12),ot(r,[{p:$t([[-60,-20],[70,-34],[80,60],[-50,76]]),f:"#8a8c98",s:"#55576a",sw:18,lw:4},{p:Nt(12,20,26,18),f:"#d3d4d8",lw:4}],6)}),ot(s,[{p:at([[1590,1120,1],[1600,1040],[1720,1010],[2e3,1010,1],[2e3,1120,1]]),f:"#e9e4ee",s:"#9d96bd",sw:30,lw:5}],11)}),Si(n,1120,150,9,e,.36)}},{n:"calm",at:5.333,w:"day",env:n=>{let t=Ut(.36,.55,n);return{p:[W(6,4,t),1.55,W(-20,-26,t)],l:[W(6.5,10,t),6.2,-104],f:W(43,41,t),sh:[-3,-33,2.6,1],poles:0}},pre:n=>n.board(ii.slice(0,4),null,"f4"),bb:n=>.4+2.2*Ut(.36,.58,n),go(n,t,e){let i=Ut(.36,.55,t),s=Ut(.4,.62,t);s&&(n.fillStyle=`rgba(34,38,110,${.34*s})`,n.fillRect(0,0,1920,1080));let r=W(1.13,3,i)+t*.05,a=(o,l)=>o.replace(/../g,(c,h)=>c);tt(n,W(1334,1340,i),W(334,292,i),r,0,o=>Nn(o,{face:"angry",t:e,wind:Math.sin(e*7),breath:Math.sin(e*3),...s>.5?{col:{f:"#a9a1d3",s:"#8a81bd"},tank:Lt("#a9763a","#7d5226")}:{}}))},shafts:.4},{n:"hit",at:6.4,flash:1,go(n,t,e){let i=t*30|0,s=i<2;ku(n,1330,640,46,i+3,s?"#181b2b":"#f7edcf",s?"#f1e6c6":"#2a2c44",150),s&&(n.fillStyle="rgba(24,27,43,.93)",n.beginPath(),n.moveTo(0,0),n.lineTo(1e3,0),n.lineTo(1200,640),n.lineTo(900,1080),n.lineTo(0,1080),n.fill());let r=s?"#0c0d16":"#20233a",a=s?"#efe4c4":"#fff";Bu(n,l=>tt(l,1340,464,1.4,0,c=>Nn(c,{band:0,t:e})),a,s?null:"#20233a",6),Bu(n,l=>Yu(l,0,e),r,a,3);let o=(l,c)=>{for(let h=3;h>=0;h--){let f=Nt(l+h*26,c,78,132,.05);Ht(n,f,r),H(n,f,5,a)}H(n,Nt(l,c,52,92,.05),4,a),Ht(n,Nt(l,c,14,20),a)};o(320,580),H(n,$([[400,578],[1345,640],[1620,650]]),44,a),H(n,$([[400,578],[1345,640],[1660,650]]),32,r),o(1720,820),tt(n,1345,640,1,.2+i*.4,l=>{for(let c=0;c<8;c++){let h=c*.785,f=c%2?70:120;Ht(l,$t([[Math.cos(h)*f,Math.sin(h)*f],[Math.cos(h+.3)*26,Math.sin(h+.3)*26],[0,0],[Math.cos(h-.3)*26,Math.sin(h-.3)*26]]),r)}for(let c=0;c<8;c++){let h=c*.785,f=c%2?46:86;Ht(l,$t([[Math.cos(h)*f,Math.sin(h)*f],[Math.cos(h+.3)*18,Math.sin(h+.3)*18],[0,0],[Math.cos(h-.3)*18,Math.sin(h-.3)*18]]),"#fff")}})}},{n:"bend",at:6.5,w:"day",env:n=>({p:[-8,1.55,2-n*.35],l:[55,9.5,22],f:42,sky:.4}),bb:()=>1.2,go(n,t,e){o_(n,t,e);let i=.04+t;if(fr(n,1210,640,i,46,{s:3,v:1100,g:520,r:12}),fr(n,600,700,i*.8,20,{s:9,v:700,g:500,r:10,c:["#fff","#f4efff","#d8d2e6"]}),t<.5)for(let s=0;s<14;s++){let r=X(s,2)*6.3,a=60+t*500;H(n,$([[1010+Math.cos(r)*a,640+Math.sin(r)*a],[1010+Math.cos(r)*(a+90*(1-t*2)),640+Math.sin(r)*(a+90*(1-t*2))]],0),6*(1-t*2)+.1,"#fff")}},shafts:.6,top:.95,wash:n=>.86*(1-Ut(0,.28,n)),shake:n=>26*Math.exp(-n*5)},{n:"stunned",at:8.733,w:"day",env:n=>({p:[-6,1.6,42],l:[2,9.2,104],f:44,sky:3.6}),bb:()=>1.4,go(n,t,e){for(let i=0;i<6;i++)xo(n,120+i*320+Math.sin(i+e)*20,170+X(i,2)*230+t*90,.9+X(i,3)*.8,i+t*3);Yr(n,1730,170+t*50,1.4,rt.blue,.2+t*.5,e),Yr(n,60,230+t*50,1.3,Lt("#e8b23a","#a8741f"),1.4,e),tt(n,945,2220+Math.sin(e*20)*2,2.75+t*.05,0,i=>{let s=o=>({inv:l,part3:c,tube:h})=>h(c([Lt("#bcc2d3","#6b7090")],0,1),o.map(f=>l([f[0],f[1],150])),[14,14],{seg:16}),r=[[-38,330],[-52,440],[-64,560],[-76,690]],a=[[64,330],[74,440],[88,590],[108,735]];qr(i,{arms:[[-78,-492,1,null,"grip",1,1,142,[.55,.35,.55],[0,1,.1]],[94,-496,-1,null,"grip",-1,1,142,[-.55,.35,.55],[0,1,.1]]],sw:100,yaw:0,hyaw:0,hpit:.1,fs:1.34,hy:96,fc:{angry:3,mouth:t<.05?"small":"teeth"},extra:o=>{s(r)(o),s(a)(o)}})}),wi(n,640,1010,26,.8),wi(n,1300,1e3,30,.8)},shafts:.4},{n:"stare",at:9.433,w:"day",env:n=>({p:[.35,1.5,12.6-n],l:[1.2,2.3,-60],f:34}),bb:()=>5,go(n,t,e){let i=3.9+dn(t/.8)*.75;tt(n,992,412+t*30,i,0,r=>Nn(r,{face:"angry",col:oh,tank:Lt("#d0963a","#96601c"),cuffs:0,legs:0,t:e,wind:Math.sin(e*7)*.6})),n.save();let s=i/4.1;ot(n,[{p:at([[850,905+t*120],[900,918+t*120],[980,924+t*120],[1030,914+t*120],[1020,946+t*120],[940,962+t*130],[856,946+t*120]]),f:"#8f8da0",s:"#66647c",sw:14,lw:0,no:1}],0),fr(n,950,930,.12+t*.4,18,{s:5,v:480,g:760,r:11}),n.restore();for(let r=0;r<4;r++)xo(n,[70,400,1560,1820][r],60+t*160+X(r,1)*120,1.7,r*2+t*2)},fgb:7,fg(n,t){tt(n,-t*60,0,1,0,e=>{cr(e,[[180,1100],[170,700],[150,300],[190,-40]],74,{ow:13}),ot(e,[0,1,2].map(i=>({p:xe([[60,900+i*70,44],[200,860+i*74,50],[380,920+i*70,44]]),f:"#c9957e",s:"#84545a",sw:26,lw:6})),12)})},shafts:.5},{n:"latch",at:10.267,w:"day",env:n=>({p:[33.6,3.4,14],l:[35.4,0,13],f:50,r:.95,sh:[0,0,0,0]}),bb:()=>9,go(n,t,e){let i=t>1.12,s=i?Oe:oh,r=sr((t-1.62)/.4);tt(n,960,540,1.02+t*.045,.02*Math.sin(t*2)-t*.015,a=>{a.translate(-960+t*10,-540-t*14),Nu(a,s),Fu(a,i?Oe:Lt("#a9a1d0","#847bb3"),{wig:Math.sin(t*9)*10*(t>1.7)}),tt(a,1e3,470,.86,0,c=>{c.translate(-1e3,-470),Uu(c,r,i)});let o=Ut(1.75,2.15,t);tt(a,-o*520-100,o*60-60,1.13,0,c=>{ot(c,[{p:at([[-120,930,1],[160,880],[420,860],[560,900],[640,1010],[560,1120],[360,1180],[-120,1300,1]]),f:s.f,s:s.s,sw:60,lw:5}],11);let h=u=>({p:xe(u),f:s.f,s:s.s,sw:24,lw:5}),f=o*40;ot(c,[h([[430,860,50],[400,700+f,50],[440-f,600+f,46],[520-f*2,560+f,38]]),h([[480,870,52],[470,740+f,50],[520-f,670+f,46],[600-f*2,650+f,38]]),h([[540,900,52],[560,800+f,50],[610-f,760+f,44],[670-f*2,770+f,36]]),h([[560,1010,60],[660,980,54],[728-f,900,46],[742-f*2,830,34]])],10),H(c,$([[700-o*40,856],[734-o*50,848],[758-o*50,866]]),4)}),t>1.68&&(wi(a,620,700+(t-1.7)*140,46*(1-Ut(1.7,2.5,t)),1-Ut(2,2.6,t),["#e8b999","#b97c63"]),fr(a,640,700,t-1.68,26,{s:8,v:260,g:900,r:14,c:["#7d4a38","#a65f42","#43414f"]}));let l=t%1;i&&Gi(a,1060+X(t|0,3)*300,560-(t|0)*70,150*Math.sin(Xt(l*2.4)*$e),1)})}},{n:"chalk",at:12.9,w:"day",env:n=>({p:[0,2,58-n*.05],l:[44,9,104],f:44,sky:2.55,wet:0,poles:0,scr:0}),bb:()=>4.5,go(n,t,e){Z2(n,"yard",c=>{c.filter=`blur(${3*c.canvas.width/1920}px)`,Y2(c,1200,318,560,360),K2(c)});let i=Ut(.3,.9,t)*(1-Ut(4.35,4.75,t));if(i){let c=n.createLinearGradient(700,0,1050,0);c.addColorStop(0,"rgba(20,24,64,0)"),c.addColorStop(1,`rgba(20,24,64,${.52*i})`),n.fillStyle=c,n.fillRect(0,0,1920,1080)}let s=1440,r=790,a=Ut(.35,.68,t)*(1-Ut(3.95,4.6,t));if(a>0){let c=t<1.12?0:t<2.35?1:2,h=c==0?0:c==1?Ut(1.6,2.3,t):Ut(2.4,3.7,t);if(j2(n,s,r,1.02,c,h,e,a),t>3.3){let f=Ut(3.3,3.8,t);for(let u=0;u<8*f;u++)yi(n,[[660+u*46,548],[690+u*46,548]],6,u+3)}}let o=Math.sin(t*2.6)*.05*Math.exp(-t*.35),l=Ut(4.45,4.75,t);eh(n,{K:Oe,g:l>.12?1:0,dy:Mn(Xt((t-4.45)/.45))*760,sw:o}),uh(n,e,60,4,.7)}},{n:"slam",at:17.867,w:"day",env:n=>{let t=Ut(0,.9,n),e=Mn((n-.95)/.6);return{p:[86,W(23,26.5,t),-34],l:[W(20,16,t)+e*10,W(-4,2,t)+e*9,W(50,58,t)+e*34],f:W(42,50,t)-e*24,ring:n<.62?1+n*78:0,sky:3.4,ink:.35}},smear:n=>[90*Mn((n-.98)/.5),40*Mn((n-.98)/.5)],go(n,t,e,i){$2(n,i);let s=i.proj(0,0,4),r=s.k,a=dn(t/.35);n.save(),n.beginPath(),n.ellipse(s.x,s.y,r*9.5*a,r*2.7*a,0,0,7),n.fillStyle="#42663a",n.fill(),H(n,Nt(s.x,s.y,r*9.5*a,r*2.7*a),r*.7,"#a6c55a"),n.fillStyle="#4a3b45",n.beginPath(),n.ellipse(s.x,s.y+r*.2,r*7.8*a,r*2.1*a,0,0,7),n.fill(),n.restore();for(let l=0;l<34;l++){let c=l/34*6.283,h=(5+X(l,1)*4)*a,f=s.x+Math.cos(c)*h*r,u=s.y+Math.sin(c)*h*r*.28-Math.max(0,Math.sin(t*4.5+X(l,3)))*r*1.6*(t<.7),d=r*(.7+X(l,2)*1.1);le(n,{p:$t([[f-d,u+d*.5],[f-d*.5,u-d*.8],[f+d*.4,u-d],[f+d,u+d*.4]]),f:"#efe4cf",s:"#b7a5a3",sw:d*.6,lw:1.6})}wi(n,s.x,s.y-r*1.5*a,r*7*a,.5*(1-Ut(.3,1.1,t)));let o=Ut(0,.5,t);tt(n,0,W(90,0,o),1,0,l=>{ot(l,[{p:$t([[-40,1040],[1960,1020],[1960,1140],[-40,1140]]),f:"#e3cfa9",s:"#b89f86",sw:14,lw:4}],6),tt(l,1450,950,1,Math.sin(t*30)*.05*Math.exp(-t*2),c=>ot(c,[{p:$t([[-52,-66],[52,-66],[38,86],[-38,86]]),f:"#f5f1ee",s:"#b9b3c9",sw:18,lw:3.5,t:h=>{h.fillStyle="#2f58aa",h.fillRect(-46,-14,92,46),H(h,$t([[-52,-66],[52,-66],[38,86],[-38,86]]),3.5)}},{p:Nt(0,-66,54,13),f:"#5a3a33",lw:3.5}],6))})},shake:n=>30*Math.exp(-n*4)*(n<.9)},{n:"wall",at:19,w:"day",env:n=>{let t=dn(n/.22);return{p:[86,26,-34],l:[W(20,23.4,t),W(4,9.6,t),104],f:W(24,11,t),ink:.35,poles:0}},smear:n=>[60*(1-dn(n/.24)),30*(1-dn(n/.24))],go(n,t,e,i){for(let r=0;r<11;r++)for(let a=0;a<22;a++){let o=Math.abs(a-10.5);if(!(r==5||o>5&&o<7&&r>1&&r<9||o>7&&o<9&&r>2&&r<8||o>9&&r==5))continue;let c=i.proj(34.6-a*.52,20.6-r*.52,105.1);c.z>1&&t>.12&&(n.fillStyle="#f2c866",n.beginPath(),n.arc(c.x,c.y,c.k*.2,0,7),n.fill())}t>.3&&So(n,i);let s=dn(t/.35);for(let r=0;r<2;r++)for(let a=0;a<9;a++){let o=a*250-60+r*110+X(a,r)*90,l=(120+X(a,r+3)*130)*s*(1-r*.3),c=W(1120,1020+r*70,s),h=170+X(a,r+6)*70;le(n,{p:at([[o-h,c+300,1],[o-h,c],[o-h*.8,c-l*.55],[o-h*.42,c-l*.6],[o-h*.2,c-l],[o+h*.2,c-l*.92],[o+h*.42,c-l*.55],[o+h*.8,c-l*.5],[o+h,c],[o+h,c+300,1]]),f:"#f3efdc",s:"#c4bace",sw:30,lw:1.6,ic:"#b3a9bd"})}}},{n:"open",at:19.467,w:"day",env:n=>({p:[14,2.4,60],l:[34,W(13,18,Ut(0,.6,n)),104],f:42,sky:3,poles:0}),bb:()=>2,go(n,t,e,i){So(n,i);for(let s=0;s<14;s++){let r=t+.25,a=120+X(s,1)*1800,o=560+X(s,2)*330-r*340*X(s,3)+r*r*420,l=16+X(s,4)*26;o<980&&le(n,{p:at([[a-l,o],[a-l*.4,o-l*.8],[a+l*.7,o-l*.7],[a+l,o+l*.3],[a,o+l*.6]]),f:"#f6e9d2",s:"#c4aea0",sw:l*.6,lw:2})}tt(n,-60,-150+t*-40,.92,0,s=>sh(s,{K:Oe,w:Ut(.3,.7,t)*.35})),uh(n,e,40,6)}},{n:"arm2",at:20.1,w:"day",env:n=>({p:[10,2,58],l:[26,11.5,104],f:38,r:.1}),bb:()=>6,smear:n=>n<.1?[120*(1-n/.1),-60*(1-n/.1)]:[0,0],go(n,t,e,i){So(n,i),tt(n,-60-t*20,330,.7,-.1,s=>Wu(s,Oe,Math.sin(t*9)*12)),tt(n,1730+t*60,60+t*200,1,t*3,s=>xo(s,0,0,2.2,.2))},after:n=>n>.33?[160*(n-.33)/.1,-220*(n-.33)/.1,10]:0},{n:"cuff2",at:20.533,w:"day",env:n=>({p:[12,1.6,56],l:[26,1.2,104],f:38}),bb:()=>6,go(n,t,e){Si(n,1090,90,3,e,.4),tt(n,0,0,1.02+t*.05,0,i=>{ot(i,[{p:at([[1240,-60,1],[1190,300],[1130,700],[1080,1140,1],[2e3,1140,1],[2e3,-60,1]]),f:"#363f78",s:"#23285c",sw:0,rw:0,lw:5,d:s=>{s.fillStyle="#23285c",s.fill(at([[1200,-60,1],[1560,-60,1],[1480,300],[1500,1140,1],[1e3,1140,1]]))},t:s=>{H(s,$([[1640,560],[1700,720],[1830,690]]),4,"#1b2042")}}],10),tt(i,0,Math.sin(t*8)*8,1,0,s=>{ot(s,[{p:at([[760,-60,1],[770,120],[760,200,1],[1050,220,1],[1070,100],[1080,-60,1]]),f:Oe.f,s:Oe.s,sw:60,lw:4.5}],9),tt(s,870,560,6.6,.02,r=>ot(r,si(0,0,0,1,Oe,-1,"open",.9,3),1.6)),fh(s,880,370,620,360,.08)})})},after:n=>n>.3?[150*(n-.3)/.1,200*(n-.3)/.1,12]:0},{n:"ankles",at:21,w:"day",env:n=>({p:[12,.9,62],l:[14,1.5,104],f:40}),bb:()=>4,smear:n=>[120*(1-Ut(0,.16,n)),-160*(1-Ut(0,.16,n))],go(n,t,e){tt(n,960,540+W(-260,0,dn(t/.16)),1+t*.03,0,i=>{i.translate(-960,-540);let s=[[640,-1,0],[1420,1,.03]];for(let[a,o,l]of s)ot(i,[{p:at([[a-200,-90,1],[a-215,200],[a-205,470,1],[a+205,470,1],[a+200,200],[a+215,-90,1]]),f:"#363f78",s:"#23285c",sw:0,rw:0,lw:5,d:c=>{c.fillStyle="#23285c",c.fill(at([[a-260,-90,1],[a-60,-90,1],[a-110,260],[a-60,520,1],[a-260,520,1]]))},t:c=>{H(c,$([[a-40,110],[a+40,150],[a+130,190]]),4,"#1b2042")}}],9),ot(i,[{p:at([[a-240,800],[a-140,700],[a+160,690],[a+260,800],[a+240,900],[a-220,900]]),f:"#e9ddc6",s:"#a99a92",sw:46,lw:4.5}],9);for(let[a,o,l]of s)fh(i,a,580,430,230,l);let r=t-.2;r>0&&tt(i,1790+r*120,560-r*300+r*r*900,1.7,.4+r*2,a=>ot(a,[{p:$t([[-52,-66],[52,-66],[38,86],[-38,86]]),f:"#f5f1ee",s:"#b9b3c9",sw:18,lw:3,t:o=>{o.fillStyle="#2f58aa",o.fillRect(-46,-14,92,46)}}],5)),Si(i,960,240,3,e,.26)})},fgb:2,fg(n,t,e){Si(n,1130,260,8,e,.3)},after:n=>n>.55?[260*(n-.5)/.2,-300*(n-.5)/.2,16]:0},{n:"wrist",at:21.6,w:"day",env:n=>({p:[12,2,60],l:[29,10.5,104],f:36,r:.16}),bb:()=>9,go(n,t,e,i){So(n,i);let s=t>.42,r=s?Oe:Lt("#c2bbe3","#9a90c8");tt(n,960,560,1+t*.05,-.02+t*.02,a=>{a.translate(-960,-560),Wu(a,r,Math.sin(t*7)*14,s)})}},{n:"field",at:22.6,w:"day",env:n=>({p:[0,2.6,-6+n*.4],l:[0,3.4,-104],f:43,poles:0,sh:[-6,-34,2.6,1]}),bb:()=>.3,pre:n=>n.board(ii.slice(0,4),null,"f4"),go(n,t,e){let i=Ut(.05,.3,t);Qe(n,1012,652,172,s=>ue(s,{back:1,skin:re[1],hair:ae.dark,hst:"buzz",top:Lt("#6b5a4a","#3d3038"),pant:Lt("#2f4a34","#1c2b24"),arms:[null,[70,-790,1,$e,"fist",1,1]]}),{}),tt(n,1024,470,1,W(-.1,.42,i),s=>ot(s,[{p:$t([[-7,60],[7,60],[8,-90*i-30],[0,-130*i-40],[-8,-90*i-30]]),f:"#f1ebe2",s:"#a59cb6",sw:6,lw:2.4}],4)),Gi(n,1e3,508,60*(1-i)+20,1-i*.7,"#fff3c8")},shafts:.3},{n:"eyeflash",at:22.967,flash:1,go(n,t){ku(n,950,520,120,(t*30|0)+4,"#191a26","#f3e6c4",30),Ht(n,Nt(630,540,112,190),"#07070c"),Ht(n,Nt(680,430,30,42),"#f6eccf"),tt(n,560,230,2.4,.3,e=>Ht(e,$t([[-90,-14],[90,-4],[84,16],[-90,2]]),"#0a0a12")),Gi(n,955,515,60)}},{n:"stake",at:23.1,go(n,t,e){let i=1.02+t*.02;n.fillStyle="#eee8f4",n.fillRect(0,0,1920,1080),tt(n,960,540,i,0,r=>{r.translate(-960,-540),Ht(r,at([[-80,-80,1],[215,-80,1],[262,260],[258,560],[330,860],[420,1160,1],[-80,1160,1]]),Oe.s),ys(r,640,540,1.95,{refl:a=>{a.fillStyle="#5c7fa8",a.fillRect(-90,-120,180,90),a.fillStyle="#7d3a3c",a.fillRect(-90,-66,180,40),a.fillStyle="#c9992f",a.fillRect(-30,-62,60,22);let o=a.createLinearGradient(0,-30,0,120);o.addColorStop(0,"#5a9440"),o.addColorStop(1,"#1c3a1e"),a.fillStyle=o,a.fillRect(-90,-30,180,160),tt(a,-4,62,.155,0,l=>ue(l,{back:1,skin:re[0],hair:ae.blond,top:rt.white,pant:rt.char,ph:e*7,bd:c=>{c.fillStyle="#c93436",c.fillRect(-90,-610,180,70)}}))}}),ys(r,1580,540,1.9,{}),bs(r,630,200,1.85,1),bs(r,1580,206,1.75,-1);for(let a of[960,1008])H(r,$([[a,100],[a+(a<980?14:10),160],[a,232]]),5,"#8f84ba")});let s=Math.sin(e*11)*1.6;tt(n,0,0,1,0,r=>ch(r,940+s+t*8,520,1,0,1100)),Gi(n,1060,520,130*(1-Ut(0,.5,t)))},fgblur:n=>n>.7?4:0},{n:"steady",at:24.6,w:"day",env:n=>({p:[2,1.6,34],l:[-50,4.5,40],f:30,sky:2.4}),bb:()=>8,dim:.42,go(n,t,e){let i=850+t*8;tt(n,i,460,1,0,r=>{let a=Nt(0,0,770,790);ot(r,[{p:a,f:"#eee8f4",s:Oe.s,sw:0,lw:0,d:l=>{l.save(),l.fillStyle=Oe.s,l.fill(at([[-900,-900,1],[-500,-900,1],[-530,-300],[-440,100],[-220,520],[60,900],[-900,900,1]])),l.fillStyle="#fdf6e2";let c=new Path2D;c.rect(-2e3,-2e3,4e3,4e3),c.ellipse(-52,0,752,800,0,0,7),l.fill(c,"evenodd"),l.restore()}}],13),ys(r,-170,-70,1.12,{}),ys(r,340,-74,1.03,{}),bs(r,-176,-280,1.15,1),bs(r,340,-280,1.1,-1);for(let l of[18,50])H(r,$([[l,-300],[l+7,-270],[l,-236]]),4,"#8f84ba");let o=t<.3?2:t<.55?0:t<.95?2:1;o==1?H(r,$([[14,284],[70,276],[130,278],[188,284]]),7):le(r,{p:at([[6,284,1],[70,270+(o?-6:0)],[130,270+(o?-6:0)],[200,284,1],[130,300+o*6],[70,300+o*6]]),f:o?"#3a1a2c":"#f3dfe6",lw:6,d:l=>{o&&(l.fillStyle="#fff",l.fillRect(20,266,170,9))}}),H(r,$([[76,322],[110,330],[144,320]]),4,"#a79dce")});let s=Ut(.92,1.16,t);if(s>0){let r=Math.sin(e*8)*14;tt(n,-900+s*900,0,1,0,a=>ot(a,[{p:at([[-80,960,1],[180,922+r],[420,944-r],[640,960+r,1],[650,1060+r,1],[420,1080-r],[180,1050+r],[-80,1100,1]]),f:"#b75a78",s:"#7c3355",sw:34,rw:0,lw:4.5,t:o=>{for(let l of[22,50,96,112])H(o,$([[-80,960+l],[180,922+r+l],[420,944-r+l],[640,960+r+l]]),l==50?22:4,"rgba(240,170,186,.38)");for(let l=0;l<3;l++)o.fillStyle="rgba(240,170,186,.25)",o.fillRect(90+l*190,900,46,220);for(let l=0;l<6;l++)H(o,$([[640,970+r+l*17],[688,966+r+l*19]],0),5,"#8f3f60")}}],10))}ch(n,980+Math.sin(e*10)*2,1010,.62,.05,1200),uh(n,e,20,5,.6)}},{n:"tired",at:26.167,w:"rain",env:n=>({p:[-46.6,1.9,8],l:[-40,1.35,8],f:30,wet:.72,train:0}),bb:()=>6,go(n,t,e){let i=Ut(.55,1,t),s=W(1,.219,i);i<=0&&(n.fillStyle="#f3f1f2",n.fillRect(0,0,1920,1080)),tt(n,W(960,643,i),W(540,365,i),s,0,r=>{r.translate(-960,-540);let a=1120,o=800,l=Nt(a,o,1460,1460);i>.3&&Jr(r,a,o,3.08/.219,{side:1,ph:0,tilt:0,face:"grit",t:e},{sh:0}),r.save(),r.globalAlpha*=1-Ut(.35,.75,i),ot(r,[{p:l,f:"#f2f0f3",lw:0,rw:0,d:h=>{h.fillStyle="#bcb5d9",h.fill(at([[-600,-900,1],[215,-900,1],[262,200],[258,560],[430,1100],[900,2400,1],[-600,2400,1]]))}}],i>0?60:10),r.restore();let c=1-Ut(.3,.6,i);if(c>0){r.save(),r.globalAlpha=c;let h=_=>{_.fillStyle="#5c5a74",_.fillRect(-90,-120,180,260);for(let m=0;m<14;m++)_.fillStyle=["#d94f4a","#2f8a7c","#e6bd3c","#efe9e6","#3a5db0"][m%5],_.fillRect(-84+m*13,8+m%3*5,11,40),_.fillStyle=["#f0c7ae","#7c4c36"][m%2],_.beginPath(),_.arc(-78+m*13,2+m%3*5,6,0,7),_.fill();_.fillStyle="#e9e4ee",_.fillRect(-90,46,180,16)},f=Ut(.3,.42,t),u=1-.93*Ut(.44,.5,t)*(1-Ut(.6,.68,t)),d=_=>{_.fillStyle="#7d3a3c",_.fillRect(-90,-120,180,90);let m=_.createLinearGradient(0,-30,0,120);m.addColorStop(0,"#5a9440"),m.addColorStop(1,"#1c3a1e"),_.fillStyle=m,_.fillRect(-90,-30,180,160),tt(_,-4,50,.12,0,p=>ue(p,{back:1,skin:re[0],hair:ae.blond,top:rt.white,pant:rt.char,ph:e*7}))};if(ys(r,640,540,1.95,{open:W(1,.34,f)*u,tired:f>.5,side:-1,lid:"#c8c2dc",refl:t<.34?d:h}),ys(r,1575,540,1.9,{open:W(1,.8,f)*u,tired:f>.5,side:1,lid:"#c8c2dc"}),u<.6)for(let[_,m]of[[640,1],[1575,-1]])le(r,{p:at([[_-165,600,1],[_-150,400],[_-60,345],[_+80,345],[_+165,410],[_+165,600,1]]),f:"#c5bfda",s:"#b3abd0",sw:14,lw:3,ic:"#8f84ba"}),r.fillStyle="#f3f1f2",r.fillRect(_-240,600,480,190),H(r,$([[_-172,610],[_,592],[_+172,606]]),17),H(r,$([[_-130,632],[_,620],[_+130,630]]),6,"#e79ab0");bs(r,630,236,1.85,1),bs(r,1580,240,1.75,-1);for(let _ of[960,1008])H(r,$([[_,100],[_+12,160],[_,232]]),5,"#8f84ba");let g=(t-.35)*600;t>.35&&H(r,$([[930,40],[850,120],[806,260],[790,360+g*.5]]),5,"#dcd8ee"),t>.35&&le(r,{p:at([[790,350+g*.5,1],[808,420+g*.5],[790,440+g*.5],[772,420+g*.5]]),f:"#f0eef8",s:"#c4bedd",sw:8,lw:4}),r.restore()}})},smear:n=>[0,0]},{n:"trudge",at:27.2,w:"rain",env:n=>{let t=Ut(.32,.62,n);return{p:[W(-46.6,-60,t),W(1.9,9.4,t),W(8,6,t)-n*1],l:[W(-40,-36,t),W(1.35,-.9,t),W(8,6,t)-n*1],f:W(30,31,t),wet:.72,train:0}},bb:n=>W(6,.4,Ut(.32,.6,n)),go(n,t,e,i){let s=Ut(.32,.62,t),r=t-1.4,a=Mo(t),o=1+r*.11;if(t<.3){let f=1-Mn(t/.3)*.45;tt(n,W(720,560,Mn(t/.3)),W(470,440,Mn(t/.3)),6.6*f,-.02,u=>_o(u,{face:"grit",t:e,sweat:[[-60,-62,1],[52,-60,.8],[80,20,.9],[-92,-40,.8]],wind:Math.sin(e*6)}));return}if(s>0){n.save(),n.globalAlpha=s;let f=d=>960+(d-960)*o*(1+(1-s)*2)-r*60,u=d=>540+(d-540)*o+(1-s)*-500;Qe(n,f(1062),u(268),240*o,d=>ue(d,{skin:re[1],hair:ae.dark,top:rt.navy,pant:rt.navy,arms:[null,[70,-800,1,$e,"open",1]]})),Qe(n,f(1570),u(196),240*o,d=>ue(d,{skin:re[1],hair:ae.ginger,top:rt.navy,pant:rt.navy,ph:e*3,arms:[[-200,-480,1],null]})),tt(n,f(416),u(446),.98*o,0,d=>l_(d)),tt(n,f(1430),u(480),1*o,0,d=>c_(d)),n.restore()}let l=W(3.08,.6,s)*(s>=1?1+(t-.85)*.12:1),c=W(678,700,s)+Math.max(0,t-.85)*62,h=W(422,372,s)-Math.max(0,t-.85)*14;if(s>.8){let f=a/$e%1;bo(n,c+20*l,h+576*l,l*1.4,f)}Jr(n,c,h,l,{side:1,ph:a,tilt:W(0,.24,s),face:"grit",t:e},{ref:s>.8?.22:0,sh:s>.5?1:0}),s>.8&&bo(n,c+20*l,h+576*l,l*1.4,a/$e%1)},fg(n,t,e){let i=dn((t-.7)/.5);if(t<.7)return;let s=(1-i)*0,r=(1-i)*560;tt(n,0,r,1,0,a=>{let o=[[60,850,.78,3,.12],[545,640,.78,5,.1],[300,870,.7,2,.05],[665,860,.62,4,0],[1100,900,.6,6,-.08],[1545,740,.8,3,.1],[1660,960,.6,1,-.04],[1880,900,.75,7,.05]],l=[rt.green,rt.teal,rt.blue,rt.char,rt.navy];o.forEach(([c,h,f,u,d],g)=>hh(a,c+Math.sin(e*3+g)*5-t*14,h+Math.sin(e*4+g*2)*5,f,{r:d,sl:l[(u+g)%5],skin:re[u%5],off:g%4==3,ph:e*5,bx:g%2?-120:-170,pr:(X(g,3)-.5)*.2,hx:-20+X(g,5)*40})),[[70,1010,1,"cap",Lt("#8f7a5e","#5b4a45")],[330,1060,.9,"cap",rt.navy],[600,1040,1.05,"plain",ae.brown],[900,1e3,1.15,"cap",rt.char],[1210,1e3,1.05,"beanie",Lt("#6fa0cf","#41679d")],[1450,1040,1,"plain",rt.grey],[1660,1010,1.05,"curly",Lt("#8a4a35","#552b2b")]].forEach(c=>Ou(a,c[0]-t*12,c[1]+Math.sin(e*3+c[0])*4,c[2],c[3],c[4]))})},drops:26},{n:"front",at:30.1,w:"rain",env:n=>({p:[-39.1,1.15,-8-n*.3],l:[-36.6,1.25,-70],f:40,wet:.95,sz:10,poles:0,dl:[-38.6,1.5,0]}),bb:()=>.4,pre:n=>n.board(ii.slice(0,4),null,"f4"),go(n,t,e,i){let s=W(.36,.98,Math.pow(t/4,1.6)),r=Mo(t);h_(n,t);let a=h=>ue(h,{skin:re[3],hair:ae.brown,top:rt.navy,pant:rt.navy,ph:e*7.5,...Vu,arms:[[-10,-470,1,.6,"fist"],null]}),o=Xt((t-1)/2.45),l=yo([[1,170,Fn],[1.65,215,Fn],[2.15,320,Fn],[2.65,455,Fn],[3.15,820,Fn],[3.45,1200,Fn]],t),c=()=>{t>1&&o<1&&Qe(n,yo([[1,785,Fn],[1.65,745,Fn],[2.15,675,Fn],[2.65,545,Fn],[3.15,170,Fn],[3.45,-330,Fn]],t),500+l*.3,l,a,{ref:.22})};l<330&&c(),Jr(n,868+Math.sin(r)*3*s,500-s*396,s,{face:(t*1.4|0)%2?"pant":"grit",t:e,step:Math.sin(r),swing:Math.sin(r),sweat:[[-58,-56,1],[52,-60,1.1],[74,-30,.9]],head:Math.sin(r)*.05,sash:0},{ref:.12}),bo(n,868+(Math.sin(r)>0?30:-30)*s,500+s*192,s*1.3,r/$e%1),l>=330&&c()},drops:9},{n:"forty",at:34.1,w:"rain",env:n=>({p:[-33.6,1.7,26-n*.25],l:[-64,7.6,-8],f:46,wet:.8,train:0,dl:[0,0,8]}),bb:()=>.6,go(n,t,e,i){Jr(n,1272-t*12,560,.26+t*.02,{face:"pant",t:e,step:Math.sin(t*5.4),sash:0,sweat:[[-58,-56,1]]},{ref:.25}),Qe(n,1076,900,410,s=>ue(s,{skin:re[0],hair:rt.teal,hst:"beanie",top:rt.teal,pant:rt.char,arms:[[-14,-440,1,.4,"fist"],[34,-430,-1,.4,"fist"]],fr:r=>Hu(r,0,-470,.9)})),Zr(n,550,590,[1.3,1.05],.045,"",t<.62?"40":"41",s=>{s.save(),s.translate(212,8),s.scale(76,76),s.lineCap="round",ms.run(s),s.restore()}),tt(n,1870,1180,1,0,s=>tt(s,-20,60,1.2,0,r=>ue(r,{skin:re[2],hair:ae.dark,top:rt.navy,pant:rt.navy,hst:"buzz",arms:[null,[60,-820,1,$e]]}))),tt(n,1660,1610,1.72,0,s=>ue(s,{skin:re[3],hair:ae.brown,top:rt.navy,pant:rt.navy,...Vu,rw:9,arms:t<.62?[[-26,-468,1,.5,"fist"],null]:[[-34,-440,1,.9,"fist"],[36,-430,-1,-.9,"fist"]],fr:t<.62?r=>i_(r,-20,-486):null}));for(let s=0;s<9;s++){let r=160+s*96,a=(t*1.3+X(s,3))%1;le(n,{p:Nt(r,(t>.62?430:810)+a*a*170,4.5,8),f:"#f7f5fa",lw:2})}},drops:18},{n:"car",at:35.4,w:"rain",env:n=>({p:[-34,1.9,20-n*1],l:[-60,5-.6*Ut(1,3,n),20-n*1],f:33,wet:.9,train:0,dl:[0,0,12]}),bb:()=>.4,go(n,t,e,i){let s=Ut(1,2,t);n.fillStyle=`rgba(18,18,36,${.55*s})`,n.fillRect(0,0,1920,1080);let r=Mo(t),a=Ut(.8,2.2,t),o=W(.72,.54,a),l={x:W(700,880,Ut(.6,3.6,t)),y:W(925,985,a),s:o};Jr(n,l.x,l.y-566*o,o,{side:1,ph:r,tilt:.33,face:"grit",t:e},{ref:.25,flip:-1}),bo(n,l.x+20*o,l.y,o*1.5,r/$e%1);let c=t-1;if(c>0){let f=l.x+60,u=705,d=Ut(0,1.25,c);if(tt(n,f,u,1.5,0,g=>{if(g.translate(40,0),d<1){let _=$([[60,n_+30],[90,60+Math.sin(e*5)*30],[300,120],[700,130],[1200,126]])}yi(g,dh,7,2,d,1),c>1.35&&yi(g,t_,6,3,Ut(1.35,2,c),1),c>1.7&&yi(g,e_,6,4,Ut(1.7,2.2,c));for(let[_,m]of[[-226,1.8],[214,1.55]]){let p=Ut(m,m+.35,c);if(p>0){let x=_+(1-p)*(_<0?-420:420),b=20,v=[];for(let T=0;T<b;T++)v.push([x+Math.cos(T/b*6.283+e*3)*54,48+Math.sin(T/b*6.283+e*3)*54]);yi(g,v,7,5,1,1),yi(g,v.map(T=>[x+(T[0]-x)*.45,48+(T[1]-48)*.45]),6,6,1,1)}}}),d<1){let g=dh.length,_=Math.min(g-1,Math.ceil(g*d)),m=dh[_],p=f+(m[0]+40)*1.5,x=u+m[1]*1.5;yi(n,[[p,x],[W(p,1960,.3),W(x,1010,.55)],[W(p,1960,.65),W(x,1010,.9)],[1960,1010]],10,e*9|0)}}},drops:14},{n:"phone",at:39.9,w:"rain",env:n=>({p:[-56,2.6,6],l:[-20,1,6],f:34,wet:.75,train:0}),bb:()=>8,go(n,t,e,i){f_(n);for(let[s,r,a,o,l]of[[210,690,.95,.1,0],[1720,690,.95,-.08,2]])n.save(),n.filter="blur(3px)",hh(n,s,r,a,{r:o,sl:l?rt.teal:rt.green,skin:re[l],ph:e*5,bx:l?190:-190}),n.restore();tt(n,970,500,1+t*.03,-.02,s=>{let r=new Path2D;r.roundRect(-430,-225,860,450,44),ot(s,[{p:r,f:"#23243a",s:"#14152a",sw:18,rw:7,r:"#8d8a96",lw:5}],10);let a=new Path2D;a.roundRect(-378,-195,756,390,8),s.save(),s.clip(a),s.fillStyle="#74b246",s.fillRect(-378,-195,756,390),s.fillStyle="#8cc558";for(let o=0;o<9;o++)s.beginPath(),s.ellipse(-300+X(o,1)*640,-160+X(o,2)*180,120,8,0,0,7),s.fill();s.fillStyle="#a5403a",s.fillRect(-378,60,756,140),s.fillStyle="#f1e8de";for(let o of[60,96,140])s.fillRect(-378,o,756,4);s.fillStyle="#aab1c8";for(let o=0;o<6;o++)s.beginPath(),s.ellipse(-320+o*130,86+o%3*36,70,7,0,0,7),s.fill();tt(s,-20,-120,.4,0,o=>{if(o.save(),t>.3&&tt(o,-120,100,1.5*sr((t-.3)/.2),0,l=>{ot(l,[{p:Nt(0,0,92,92),f:"#ea7f55",s:"#b34f3e",sw:22,lw:4}],8);let c=[];for(let h=0;h<40;h++){let f=h*.42,u=h*1.9;c.push([Math.cos(f)*u,Math.sin(f)*u])}H(l,$(c),10,"#7c2c2c")}),Xr(o,{ph:Mo(e),face:"grit",t:e}),o.restore(),t>.3)for(let l of[-1,1])H(o,$([[34+l*20,-90],[34+l*34,-170]],0),16),Ht(o,Nt(34+l*36,-184,17),He)}),s.strokeStyle="#fff",s.lineWidth=5;for(let[o,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.beginPath(),s.moveTo(o*110-o*36,l*120),s.lineTo(o*110,l*120),s.lineTo(o*110,l*120-l*36),s.stroke();if(Ht(s,Nt(-336,-160,13),"#e23b3b"),H(s,Nt(-336,-160,17),4,"#fff"),t>.42)for(let o=0;o<4;o++){let l=sr((t-.42-o*.06)/.18);tt(s,[250,305,262,205][o],[60,96,130,166][o],l*.62,0,u_)}s.restore(),H(s,a,4),Ht(s,$t([[-300,-225],[-240,-225],[-300,225],[-360,225]]),"rgba(255,255,255,.07)")}),tt(n,1120,690,1.22,.1,s=>{let r=re[0];ot(s,[{p:xe([[-160,420,120],[-90,200,96],[-40,90,70]]),f:"#b7b3bb",s:"#7d7990",sw:46,rw:26,lw:5}],11),ot(s,[{p:xe([[-70,190,66],[-30,60,74]],0),f:r.f,s:r.s,sw:30,rw:20,lw:4}],9),ot(s,si(-26,110,$e+.12,3.7,r,1,"fist",4.6,18),9)})}},{n:"hang",at:40.8,w:"rain",env:n=>({p:[24,.8,8],l:[60,15,10],f:46,wet:.4,um:0}),bb:()=>1.4,go(n,t,e){let i=Math.sin(e*34)*2.4;tt(n,960,540,1+t*.04,0,s=>{s.translate(-960,-540),mh(s,190,1760,210,300),wo(s,190,1760,212,20,0);let r=16,a=[640,290],o=[1230,290];for(let l of[a,o])Ms(s,l[0],l[1]-14,96);cr(s,[[640,372],[790,436],[940,452],[1090,436],[1230,372]],12,{ow:5}),vh(s,430,160-Math.abs(Math.sin(e*5))*4,1.35),tt(s,950+i,492,1,0,l=>Nn(l,{arms:"up",hands:[[-118,-20],[118,-20]],bend:1,face:"grit",vein:1,sweat:[[-60,-40,1],[72,-30,1]],sash:0,t:e})),xh(s,e)})}},{n:"tally",at:41.533,w:"rain",env:n=>({p:[24,1.6,8],l:[60,3.6,2],f:44,wet:.4,um:0}),bb:()=>5,go(n,t,e){n.save(),n.filter="blur(4px)",mh(n,-40,700,60,200),tt(n,410,215,.95,0,i=>Nn(i,{arms:"up",hands:[[-150,-50],[150,-50]],bend:1,face:"grit",vein:1,sash:0,t:e})),n.restore(),tt(n,1140,915,1+t*.03,-.05,i=>{ot(i,[{p:(()=>{let s=new Path2D;return s.roundRect(-560,-640,1200,1100,34),s})(),f:"#8a5140",s:"#5a3038",sw:30,rw:10,lw:5}],11),ot(i,[{p:$t([[-500,-560],[560,-590],[580,460],[-520,460]]),f:"#f3ece2",s:"#d2c5cc",sw:26,lw:4}],5),ot(i,[{p:(()=>{let s=new Path2D;return s.roundRect(-190,-690,420,92,30),s})(),f:"#b9bfdc",s:"#767da8",sw:24,rw:8,r:"#fff",lw:4.5}],8);for(let s=0;s<3;s++){let r=-490+s*96;H(i,$([[-440,r+20],[-400,r],[-360,r+20],[-320,r+2],[-290,r+18]]),6);let a=[18,19,16-(t<.35?1:0)][s];for(let o=0;o<a;o++){let l=o/5|0,c=-190+l*112+o%5*21;o%5==4?H(i,$([[c-88,r+46],[c-4,r-14]],0),6):H(i,$([[c,r-18],[c-3,r+48]],0),6)}H(i,$([[-460,r+76],[540,r+56]],0),2.4,"#bcb2c4")}tt(i,-370,-120,190,0,s=>{s.fillStyle=s.strokeStyle=He,s.lineCap="round",ms.hang(s)}),tt(i,-20,-120,1,0,s=>{ot(s,[{p:$t([[-40,-90],[250,-100],[262,170],[-34,176]]),f:"#fbf7ef",lw:3.5}],1);let r=Ut(.05,.5,t),a=[];for(let l=0;l<=44*r;l++){let c=-1.3+l/22*6.28*1;a.push([112+Math.cos(c)*(78+3*Math.sin(l)),42+Math.sin(c)*(92+4*Math.sin(l*.7))])}a.length>2&&H(s,$(a),13);let o=a[a.length-1]||[130,-50];tt(s,o[0],o[1],1,0,l=>{ot(l,[{p:xe([[0,0,3],[34,-14,16],[420,-60,19]]),f:"#d9a03c",s:"#9d6426",sw:14,lw:4},{p:xe([[420,-60,20],[486,-68,22]]),f:"#e59aa5",s:"#b05f76",sw:12,lw:4}],6);let c=re[0],h=f=>({p:xe(f),f:c.f,s:c.s,sw:22,lw:4.6});ot(l,[{p:at([[150,30],[200,-110],[330,-190],[520,-190],[900,-60,1],[900,330,1],[600,300],[360,260],[210,170]]),f:c.f,s:c.s,sw:56,lw:4.6},h([[230,150,48],[150,110,44],[90,30,34]]),h([[330,-150,50],[200,-130,46],[104,-54,36]]),h([[260,220,48],[170,190,44],[120,130,36]])],10)})})})}},{n:"strain",at:42.2,w:"rain",env:n=>({p:[24,1.9,8],l:[60,5.6,8],f:38,wet:.6,um:0}),bb:()=>2.2,go(n,t,e){d_(n,t,e,Xt(t/1.1),t<.5?"grit":"sad")},drops:8},{n:"drop",at:43.067,w:"rain",env:n=>({p:[22,1.6,8],l:[60,5.6,8],f:44,wet:.6,um:0}),bb:()=>1.4,go(n,t,e,i){let s=Math.max(0,t-.25);tt(n,960,540,1,0,r=>{r.translate(-960,-540),mh(r,390,1420,130,880),wo(r,390,1420,140,12,1);let a=Math.sin(s*30)*22*Math.exp(-s*5);cr(r,[[640,214],[900,322+a],[1140,214]],12),Ms(r,640,150,64),Ms(r,1140,150,64),vh(r,1050,236+a*.5,1);for(let[h,f,u]of[[330,760,"#2f7d74"],[730,1170,"#2c4f9c"],[1130,1530,"#2f7d74"]])ot(r,[{p:$t([[h+50,930],[f-50,930],[f,1030],[h,1030]]),f:u,s:"#1c2c58",sw:0,lw:4},{p:$t([[h,1030],[f,1030],[f,1100],[h,1100]]),f:u=="#2c4f9c"?"#1f3872":"#1f5a5a",lw:4}],6);tt(r,60,940,.92,0,h=>ue(h,{skin:re[0],hair:rt.teal,hst:"beanie",top:rt.teal,pant:rt.char,arms:[[-20,-440,1,.4,"fist"],[34,-430,-1,.4,"fist"]],fr:f=>Hu(f,0,-470,.9)})),tt(r,1760,930,.88,0,h=>ue(h,{skin:re[1],hair:ae.ginger,hst:"bob",top:rt.green,pant:Lt("#7aa07a","#4c7058"),arms:[[-150,-420,1,1.2,"open"],null],mouth:"o"})),tt(r,1850,935,.86,0,h=>ue(h,{skin:re[4],hair:ae.dark,hst:"long",top:rt.yellow,pant:rt.navy})),Mi(r,1740,250,1,rt.yellow,-.1);let o=Mn(s/.14),l=s>.16?sr((s-.16)/.3):0,c=s<.16?[-120,-150]:[-W(150,230,l),W(-60,196,l)];if(s>.16){let h=Xt((s-.16)/.45);h<1&&H(r,Nt(920,1003,110+230*h,18+30*h),7*(1-h)+.1,"#f3f0f6")}tt(r,920,W(330,648,o)+(s>.16?26*Math.sin(Xt((s-.16)/.22)*$e):0),.6,0,h=>Nn(h,{arms:"hands",hands:[c,[-c[0],c[1]]],bend:-1,ha:s<.16?$e:0,face:s<.12?"sad":"grit",vein:s>.12?1:0,sash:0,t:e})),s>.16&&(wi(r,800-s*40,996,30*(1-s*.7),1-Ut(.4,.7,s)),wi(r,1040+s*40,996,30*(1-s*.7),1-Ut(.4,.7,s)))})},shake:n=>n>.41?18*Math.exp(-(n-.41)*8):0},{n:"next",at:43.667,w:"rain",env:n=>({p:[24,1.9,8],l:[60,5.6,8],f:38,wet:.6,um:0}),bb:()=>2.2,go(n,t,e){wo(n,-60,1980,76,34,1,24),Ms(n,458,100,130,1.35),Ms(n,1384,104,130,1.35),cr(n,[[462,244],[700,384],[930,430],[1160,384],[1384,248]],17),tt(n,342,840,.67,0,r=>Nn(r,{back:1,t:e,sash:0,wind:Math.sin(e*5)*.5}));let i=W(300,0,sr(t/.2))+Mn((t-.33)/.2)*330,s=t>.36;tt(n,948,1600+i,1.62,0,r=>ue(r,{skin:re[1],hair:ae.brown,hst:"buzz",top:rt.teal,cut:"v",pant:rt.navy,sleeve:0,sw:86,wa:62,neck:25,ny:46,arms:s?[[-250,-470,-1,1.2,"open",1,1],[250,-470,1,-1.2,"open",-1,1]]:[[-96,-782,-1,$e,"fist",1,1],[96,-782,1,$e,"fist",-1,1]],la:112,lb:112,mouth:"o",brow:5,ar:22,rw:0})),xh(n,e)},drops:8},{n:"board",at:44.233,w:"rain",env:n=>({p:[-5.5+n*.5,1.4,-82-n*.6],l:[1+n*.3,6.4,-104],f:36,um:0,wet:.9}),bb:()=>0,pre(n,t){let e="SPRINTER THROWER STRONGMAN TALL ONE".split(" "),i=t*9|0,s=["run","thr","lift","hang","thr"],a=["STRONGMAN","STRONGMAN","STRONGMAN","STRONGMAN","STRONGMAN"].map((o,l)=>{let c=Array(19).fill("");return c[1]=s[l],[...o].forEach((h,f)=>c[3+f]=X(f+l*9,i-(f>>1))<.24-.15*t?"ABDEGKOPSU#"[X(f,i+l)*11|0]:h),c[13]=s[(l+2)%5],"GRIP LIFT PULL PUSH CARRY".split(" ")[l].split("").forEach((h,f)=>c[14+f]=X(f+l*7,i)<.2?"H":h),c});n.board(a,(o,l)=>X(o*19+l,i)<.1?.4:1,"b"+i)},go(n,t,e,i){let s=t*26,r=[[70,1,250],[270,3,300],[660,5,330],[890,6,250],[1150,8,340],[1330,11,240],[1500,2,320]];[[900,0],[1510,1]].forEach(([a,o])=>Mi(n,a-s,(o?770:800)-t*8,o?.84:1.12,o?rt.red:rt.yellow,o?.05:-.03)),r.forEach(([a,o,l],c)=>{let h=ur(o*7+c);tt(n,a-s,1110+(340-l)*.6+300,.8,0,f=>ue(f,{...h,back:1,rw:3,top:[rt.yellow,rt.blue,rt.white,rt.yellow,rt.green,rt.navy,rt.blue][c]}))})}},{n:"puddle",at:45.8,w:"rain",env:n=>({p:[0,3.1,-70],l:[0,-1.2,-76.5-n*.2],f:52,wet:.9}),pre:n=>n.board(ii.slice(0,4),null,"f4"),go(n,t,e,i){p_(n,t,e,i)}},{n:"rank",at:47.4,w:"rain",env:n=>({p:[W(1.6,.6,Xt(n/2)),2.2,W(-88.6,-90,Xt(n/2.1))],l:[W(1.6,.1,Xt(n/2)),W(5.5,6.5,Xt(n/2.1)),-104],f:35,um:0,wet:.9}),pre(n,t){let e=Xt((t-.1)*1.1),i=ii,s=(r,a)=>r<4?1:Xt((t*13-a*1.05)/2);n.board(i,s,"r"+(t<2?Math.round(t*30):"z"))},go(n,t,e){tt(n,W(336,150,Ut(.6,1.9,t)),W(815,1010,Ut(.6,1.9,t)),1.42,0,i=>Nn(i,{back:1,sweat:0,t:e,wind:Math.sin(e*4)*.5,head:-.02+Ut(1.5,2.2,t)*.03}))},fgb:7,fg(n,t,e){t<.9&&tt(n,1780+t*330,2070-t*60,2.1,0,i=>ue(i,{skin:re[0],hair:ae.black,top:rt.yellow,v:-1.2}))}},{n:"crane",at:49.45,w:"rain",env:n=>({p:[.6,2.2,-90],l:[.1,6.5+n*9,-104],f:35,um:0}),bb:()=>0,pre:n=>n.board(ii,null,"z"),go(){},end:49.767},{n:"part",at:49.767,w:"dusk",env:n=>({p:[4,1.1,44+n*.4],l:[45,8.6,104],f:44,sky:3.3,poles:0,scr:0}),bb:()=>2.6,go(n,t,e,i){gh(n,1330,300,2.6);let s=Xt((t-.36)/.95),r=Ut(0,1,s)*.8,a=W(250,372,t/1.9);n.save(),n.globalAlpha=Ut(.1,.5,t),ph(n,a,W(790,866,t/1.9),e,[[W(745,655,t/1.9)],[W(918,872,t/1.9)],[W(1090,1086,t/1.9)],[W(1262,1306,t/1.9)]],.5*(1-Ut(.9,2.2,t))+.12),n.restore();let o=[[330,2,1,0],[700,4,3,"yellow"],[1e3,6,2,0],[1400,9,4,0],[1760,12,0,0]],l=[[70,"curly","teal",2,-1],[432,"long","white",3,"teal"],[826,"short","red",3,-1],[1136,"bob","yellow",2,-1],[1520,"bob","blue",1,-1],[1870,"cap","green",3,"red"]],c=h=>{let f=h<960?-1:1;return h+f*r*(1150-Math.abs(h-960)*.25)};for(let[h,f,u,d]of o){let g=c(h);Qe(n,g,895+r*60,720,_=>{ue(_,{...ur(f*3+1),ph:r>0&&r<1?e*10:void 0}),d&&Mi(_,-120,-720,1.5,rt[d],-.1)},{tuft:1})}l.forEach(([h,f,u,d,g],_)=>{let m=c(h),p=1+r*.45;Qe(n,m,922+r*150,830*p,x=>{typeof g=="string"&&Mi(x,20,-850,1.7,rt[g],.04),ue(x,{...ur(_*4+2),skin:re[d],hst:f,hair:f=="cap"?rt.grey:[ae.black,ae.brown,ae.ginger,rt.yellow,ae.black,0][_],top:rt[u],flare:_==2||_==3?28:0,hem:_==2||_==3?92:30,wa:62,closed:_!=2,mouth:_==3?"o":"smile",arms:[[[-20,-440,1],null],[[-150,-520,-1],[30,-450,-1]],void 0,[[-26,-450,1],[30,-440,-1]],[[-30,-500,1],[150,-560,1]],[[-130,-560,-1],[-40,-560,1]]][_],ph:r>0&&r<1?e*10:void 0,..._==1||_==2?{k3:13,c3:[rt[u],_==1?rt.teal:Lt("#efe9ee","#b0a8c0")]}:_==3||_==0?{k3:3,c3:[rt[u],_==3?rt.navy:rt.yellow,rt[u]],col3:rt[u]}:{}})},{tuft:1})})},fg(n,t,e){let i=Mn((t-1.35)/.5),s=dn((t-1.3)/.3);s>0&&i<1&&tt(n,1500+(1-s)*300+i*300,900+(1-s)*200+i*500,2.4,-.5+i*.5,r=>Mi(r,0,0,1,rt.red,0)),Si(n,1130,120,3,e,.4)}},{n:"four",at:51.667,w:"dusk",env:n=>({p:[4,1,44+n*1.2],l:[45,8.8,104],f:42,sky:3.3,poles:0,scr:0}),bb:()=>3,go(n,t,e,i){gh(n,1250,300,3),n.save(),n.filter=`blur(${3*n.canvas.width/1920}px)`;for(let[r,a,o,l]of[[30,12,600,0],[140,3,560,"yellow"],[235,1,520,0],[1790,15,560,0],[1880,8,620,"red"]]){let c=r<960?-1:1;Qe(n,r+c*t*20,960+t*14,o*(1+t*.06),h=>{l&&Mi(h,0,-800,1.5,rt[l],0),ue(h,{...ur(a),arms:Xu(a)||void 0})})}n.restore();let s=t/1.93;ph(n,W(590,830,s),W(950,1020,s),e,[[W(490,300,s)],[W(830,785,s)],[W(1180,1186,s)],[W(1500,1680,s)]],0,1)},fg(n,t,e){Si(n,1140,90,3,e,.4)}},{n:"golden",at:53.6,w:"dusk",env:n=>({p:[4,1,46+n*1.2],l:[44,W(-7,18.5,Ut(.27,.5,n)),104],f:42,sky:3.3,poles:0,scr:0}),bb:()=>6,go(n,t,e,i){let s=Ut(.27,.5,t),r=W(-310,330,s);n.save(),n.translate(0,r),gh(n,1240,400,6),n.save(),n.filter=`blur(${4.5*n.canvas.width/1920}px)`;for(let[o,l,c,h]of[[130,3,480,"yellow"],[1720,9,470,0],[1840,15,490,"red"]])Qe(n,o,870,c,f=>{h&&Mi(f,0,-800,1.5,rt[h],0),ue(f,{...ur(l),top:l==9?rt.yellow:rt.yellow,arms:[[-26,-450,1],[30,-440,-1]]})});ph(n,420,862,e,[[330],[575],[790],[0]],0,1,1),n.restore(),n.restore();let a=W(1180,1560,t/.77);Qe(n,950,W(W(590,740,t/.4),1530,s),a,o=>_h(o,{ph:e*8.4,stride:1.35,mouth:"flat",v:.5}),{tuft:1})}},{n:"blocks",at:54.367,w:"gold",env:n=>({p:[-19,1,-79.5],l:[6.5,6,-110],f:50,wet:.8,sky:.4,um:0,sz:-6}),bb:()=>0,pre:n=>n.board(ii.slice(0,4),null,"f4"),go(n,t,e,i){Qe(n,1400,640,300,r=>ue(r,{skin:re[3],hair:rt.red,hst:"cap",top:rt.white,pant:rt.navy,arms:[[-60,-820,1,$e,"fist",1,1],null],k3:7,c3:[rt.white,rt.white,Lt("#b23a3f","#74233a")]}),{sh:0}),[[1640,800,.46,3,"green"],[1500,822,.56,1,"teal"],[1350,850,.68,2,"grey"],[1120,895,.86,0,0],[760,960,1.1,2,"navy"],[330,1060,1.5,1,"green"]].forEach(([r,a,o,l,c],h)=>{let f=Math.sin(e*3+h)*2;hr(n,r-250*o,a+4,330*o,26*o,.4);let u=d=>Kr(d,c?{skin:re[l],hair:h==5?ae.ginger:ae.black,top:rt[c],yoke:h%2?"#cfc7b6":0}:{skin:re[0],hair:ae.blond,top:rt.white,yoke:"#c93436",shoe:"#efc63a",wild:1});n.save(),n.globalAlpha=.22,tt(n,r,a+10,[o,-o*.7],0,u),n.restore(),tt(n,r,a+f,o,0,u)})},drops:6},{n:"reaction",at:54.967,w:"gold",env:n=>{let t=Ut(.35,1,n);return{p:[-41-t*0,1.05,18],l:[W(10,14,t),W(4.2,4.6,t),W(-14,2,t)],f:W(46,40,t),wet:.8,sky:2.2,um:0}},bb:()=>.5,go(n,t,e,i){let s=Ut(.35,1,t);Zr(n,W(1440,950,s),W(520,555,s),W(.54,1.05,s),-.03,"REACTION","0.110");let r=Ut(.3,.9,t)*1500;tt(n,-r,0,1,0,a=>{for(let[o,l,c,h,f]of[[640,820,.52,3,"green"],[520,870,.72,1,"lav"],[330,930,.95,2,"navy"]])tt(a,o,l,c,0,u=>Kr(u,{skin:re[h],hair:ae.black,top:rt[f],yoke:"#cfc7b6"}));tt(a,330-t*300,1050-t*60,1.95,-.1-t*.1,o=>Kr(o,{skin:re[0],hair:ae.blond,top:rt.white,yoke:"#c93436",wild:1,up:.35+t*.5,shoe:"#efc63a"}))})},drops:9},{n:"gun",at:56.433,w:"gold",env:n=>({p:[-38.5,.9,18],l:[-42.5,7.4,104],f:46,wet:.9,sky:3.6,poles:0}),bb:()=>.3,go(n,t,e,i){if([[1830,2,"navy",.6],[1400,1,"lav",.58],[1160,3,"grey",.56],[890,2,"teal",.58]].forEach(([s,r,a,o],l)=>{let c=t<.44?0:1,h=Math.max(0,t-.44),f=930;hr(n,s,f+4,150*o,20*o,.4),ot(n,[{p:$t([[s-66*o,f-104*o],[s+44*o,f-100*o],[s+48*o,f+8],[s-70*o,f+4]]),f:"#d9d3d2",s:"#8a859a",sw:18*o,lw:2.4}],4);let u=d=>c?tt(d,0,0,[1,1],.22,g=>ue(g,{skin:re[r],hair:ae.black,back:1,top:rt[a],pant:rt.char,ph:e*19+l,sh:560,arms:[[-170,-430+Math.sin(e*19+l)*130,1],[170,-430-Math.sin(e*19+l)*130,-1]]})):tt(d,120,0,1,0,g=>Kr(g,{vy:2.7,skin:re[r],hair:ae.black,top:rt[a],yoke:l%2?"#cfc7b6":0}));n.save(),n.globalAlpha=.2,tt(n,s-h*60,f+8-h*70,[o,-o*.8],0,u),n.restore(),tt(n,s-h*60,f-h*70,o*(c?1.02-h*.2:1),0,u)}),Zr(n,512,690,.2,.05,"REACTION",t<.1?"0.000":"0.110"),Qe(n,318,1015,640,s=>ue(s,{skin:re[0],hair:rt.red,hst:"cap",top:rt.white,pant:rt.navy,arms:[[-36,-835,1,$e,"fist",1,1],null],v:.8,k3:7,c3:[rt.white,rt.white,Lt("#b23a3f","#74233a")]})),tt(n,288,300,1,0,s=>{ot(s,[{p:$t([[-10,-60],[12,-60],[14,10],[-8,10]]),f:"#4a4b60",s:"#26273b",sw:7,lw:2.4}],4)}),t>.03){let s=dn(t/.22),r=370-t*30+t*60,a=170-t*170,o=[];for(let l=0;l<13;l++){let c=l/13*6.283,h=122*s*(.86+.14*X(l,3));o.push([r+Math.cos(c)*h,a+Math.sin(c)*h*.92,56*s*(.8+.4*X(l,4))])}ot(n,[{p:(()=>{let l=new Path2D;for(let[c,h,f]of o)l.moveTo(c+f,h),l.arc(c,h,f,0,7);return l.moveTo(r+122*s,a),l.arc(r,a,122*s,0,7),l})(),f:"#c9b6c4",lw:0}],5),n.save();for(let l=0;l<11;l++){let c=X(l,7)*6.283,h=130*s*Math.sqrt(X(l,8));Ht(n,Nt(r-16+Math.cos(c)*h,a-16+Math.sin(c)*h,54*s*(.6+.5*X(l,9))),l%4?"#fbdf9a":"#d9c3bb")}for(let l=0;l<8;l++){let c=X(l,11)*6.283,h=100*s*X(l,12);n.strokeStyle="#5d5170",n.lineWidth=3,n.beginPath(),n.arc(r+Math.cos(c)*h,a+Math.sin(c)*h,34*s,c,c+1.4),n.stroke()}n.restore()}t<.12&&Gi(n,290,230,300,1,"#fffbe0")},drops:9,shake:n=>12*Math.exp(-n*9)},{n:"flag",at:57.133,w:"gold",env:n=>({p:[-35.2,1.7,6-n*.1],l:[-22,7.6,104],f:42,wet:.85,sky:3.9,um:0,train:0,poles:0,scr:0}),bb:()=>1.2,go(n,t,e){Zr(n,430,570,1.05,.02,"REACTION","0.110"),tt(n,0,0,1,0,()=>{});let i=yo([[0,[0,0]],[.5,[-18,.1]],[1.2,[10,0]],[1.7,[-190,-.55]],[2.05,[-170,-.4]],[2.45,[60,.3]],[3,[70,.35]]],t),s=Ut(2.08,2.3,t),r=Ut(1.72,2,t)*(1-s),a=[W(W(322,284,r),215,s),-572+i[0]*.3*(1-s)-r*120+s*165];tt(n,1270,1440,1.56,0,o=>{ue(o,{skin:re[0],hair:rt.red,hst:"cap",top:Lt("#e3d4ae","#a99a95"),pant:rt.navy,k3:7,c3:[Lt("#e3d4ae","#a99a95"),Lt("#f6f2ea","#b9afbf"),Lt("#b23a3f","#74233a")],belly:46,wa:78,sw:84,hem:-6,fs:1.12,mous:1,mouth:"small",yaw:.38,hyaw:.55,brow:1,arms:[t>.9&&t<1.6?[-20,-480,1,-1.2,"open",1,1]:[-76,-330,1],[a[0],a[1],-1,-$e/2+.2,"fist",-1,1]],bt:l=>{H(l,$([[0,-536],[4,-330]]),3),s_(l),le(l,{p:at([[-46,-592,1],[-18,-560],[-34,-470,1],[-66,-540]]),f:"#efe3c4",lw:2.6}),le(l,{p:at([[46,-592,1],[18,-560],[34,-470,1],[66,-540]]),f:"#c9baa6",lw:2.6})},fr:l=>{let c=-.62+i[1]*.4+r*.1-s*.55;tt(l,a[0]+6,a[1]+12,.74,c,h=>{H(h,$([[0,100],[0,-300]],0),15),H(h,$([[0,100],[0,-300]],0),8,"#e6dcc9");let f=g=>Math.sin(e*7+g*4)*13*(.3+g),u=[[4,-296,1]],d=[];for(let g=1;g<=5;g++)u.push([4+g*38,-296+f(g/5)+g*4]);for(let g=5;g>=0;g--)d.push([4+g*38,-150+f(g/5)+g*4,g==5||g==0?1:0]);ot(h,[{p:at(u.map((g,_)=>_==5?[g[0],g[1],1]:g).concat(d)),f:"#cf3b41",s:"#8f2338",sw:16,rw:6,lw:3.4,t:g=>H(g,$([[90,-290+f(.4)],[84,-220+f(.4)],[92,-148+f(.4)]]),3,"#8f2338")}],5)})}})})},drops:8},{n:"walk",at:59.633,w:"gold",env:n=>({p:[-41,1.7,14],l:[-42,6.6,104],f:42,wet:.9,sky:3.6,poles:0}),bb:()=>.5,go(n,t,e,i){Qe(n,1650,955,610,s=>ue(s,{skin:re[1],hair:ae.dark,hst:"curly",top:rt.lav,pant:rt.char}),{ref:.2}),Qe(n,1585,975,640,s=>ue(s,{skin:re[0],hair:ae.ginger,top:rt.green,pant:rt.char,arms:[[-20,-450,1],[30,-440,-1]]}),{ref:.2}),Qe(n,875,W(1020,1075,t/.7),W(640,760,t/.7),s=>_h(s,{ph:e*7,mouth:"smile"}),{ref:.2}),Qe(n,1430,1215,960,s=>ue(s,{skin:re[2],hair:ae.black,hst:"short",top:Lt("#4a6a97","#2c4169"),pant:rt.char,sw:74,yaw:-.95,hyaw:-.35,k3:3,c3:[Lt("#4a6a97","#2c4169"),Lt("#a9a6b8","#6d6a8a"),Lt("#4a6a97","#2c4169")]}),{ref:.2}),Qe(n,235,1240,1020,s=>ue(s,{skin:re[2],hair:ae.black,hst:"curly",top:Lt("#6f7099","#3e3d68"),pant:rt.char,sw:74,yaw:.95,hyaw:.35,k3:3,c3:[Lt("#8d87ab","#4f4b78"),Lt("#454a72","#2a2c50"),Lt("#8d87ab","#4f4b78")]}),{ref:.2})}}],n_=0;{let n=Ti.findIndex(i=>i.n=="chalk"),t=Ti[n],e=t.env(0);Ti.splice(n,0,{n:"swing",at:12.55,w:t.w,env:i=>t.env(0),bb:t.bb,smear:i=>[70*(1-dn(i/.16)),20*(1-dn(i/.16))],go(i,s,r,a){let o=1-dn(s/.34);Si,i.save(),i.filter=`blur(${7*i.canvas.width/1920}px)`;let l=i.createLinearGradient(0,0,0,1080);l.addColorStop(0,"#6da33f"),l.addColorStop(1,"#7fb949"),i.fillStyle=l,i.fillRect(-60,-60,2040,1200);for(let c=0;c<60;c++)i.fillStyle=["#5d9436","#7a4a38","#659c3b"][c%7==0?1:c%2*2],i.beginPath(),i.ellipse(X(c,1)*1400,150+X(c,2)*950,60+X(c,3)*130,8+X(c,4)*12,.05,0,7),i.fill();for(let c=0;c<150;c++)i.fillStyle=["#d94f4a","#e9ddc6","#2f8a7c","#e6bd3c","#3a5db0","#efe9e6"][c%6],i.fillRect(700+X(c,3)*1300,-60+X(c,4)*110,16,26);i.fillStyle="#e6dccb",i.fillRect(640,50,1400,30),i.fillStyle="#2f55a8",i.fillRect(1260,110,420,170),i.fillStyle="#efe6d6",i.fillRect(1250,90,250,110),i.fillStyle="#b33a30",i.beginPath(),i.moveTo(1130,1100),i.lineTo(1500,640),i.lineTo(2e3,660),i.lineTo(2e3,1100),i.fill(),i.strokeStyle="#f3ead8",i.lineWidth=26,i.beginPath(),i.moveTo(-60,560),i.lineTo(1180,760),i.quadraticCurveTo(1320,880,1640,1110),i.stroke(),i.restore(),tt(i,-260*o-60,-140*o-20,1,-.08*o,c=>tt(c,1100,420,1.16,0,h=>{h.translate(-1100,-420),ih(h,{K:Oe,k:s*2})})),fr(i,820,800,.12+s*.5,30,{s:6,v:300,g:500,r:9,c:["#5a3a33","#a65f42","#43414f"]})}})}var yh=60.4,Vu={k3:6,c3:[rt.navy,Lt("#f0e9cf","#bcb1a6")],mouth:"flat",bt:n=>{le(n,{p:at([[-34,-604,1],[0,-566],[34,-604,1],[24,-470],[20,-322,1],[-20,-322,1],[-24,-470]]),f:"#f0e9cf",s:"#bcb1a6",sw:12,lw:2.8});for(let t of[-1,1])H(n,$([[t*56,-560],[t*50,-330]]),2.2,"#1b2550");Ht(n,Nt(50,-500,10,11),"#fff"),H(n,Nt(50,-500,10,11),2),Ht(n,$t([[46,-506],[56,-498],[46,-494]]),"#c93436")},face:{}};function i_(n,t,e){ot(n,[{p:$t([[t-20,e-42],[t+22,e-36],[t+12,e+26],[t-20,e+20]]),f:"#f6f2ee",s:"#bab4c8",sw:9,lw:2.6,t:i=>{i.fillStyle="#2f58aa",i.fill($t([[t-20,e-18],[t+18,e-12],[t+15,e+6],[t-20,e]]))}}],4),ot(n,[0,1,2].map(i=>({p:xe([[t+20,e-14+i*14,6.4],[t+2,e-14+i*14,6]]),f:re[3].f,s:re[3].s,sw:4,lw:2.2})),3)}function Hu(n,t,e,i){tt(n,t,e,i,-.06,s=>{ot(s,[{p:$t([[-46,-62],[46,-62],[46,62],[-46,62]]),f:"#f3efe8",s:"#c6bccd",sw:12,lw:3}],5),H(s,$([[-28,-34],[24,-34]],0),3,"#8a84a0"),H(s,Nt(0,14,18,13),4),ot(s,[{p:$t([[-18,-70],[18,-70],[18,-54],[-18,-54]]),f:"#8f90a6",lw:2.4}],3)})}function s_(n){le(n,{p:at([[-9,-592,1],[9,-592,1],[13,-420],[0,-386,1],[-13,-420]]),f:"#b23a3f",s:"#74233a",sw:7,lw:2.6})}var r_=Lt("#cf2f34","#8f1d30"),Gu=Lt("#f0ecee","#aaa3bd");function _h(n,t){ue(n,{skin:re[0],hair:ae.blond,hst:"spike",top:Gu,k3:3,c3:[Gu,r_,re[0]],pant:rt.char,shoe:Lt("#efc63a","#a8791f"),sw:78,wa:52,lr:26,iris:"#4f86b8",brow:1,...t})}function ph(n,t,e,i,s,r,a,o){[[c=>ue(c,{skin:Lt("#d9bfb2","#8f7885"),hair:ae.black,hst:"pony",top:Lt("#74cdb4","#3f8a83"),cut:"tank",sleeve:0,pant:rt.char,shorts:"long",sock:0,lace:1,sole:Lt("#d9d5dd","#8c869c"),sw:58,wa:42,hp:44,ar:14,lr:22,la:146,lb:138,hy:100,neck:16,sh:640,hip:360,ph:i*6.4,stride:.9,yaw:.1}),1.14],[c=>qr(c,{ph:i*6.4+1,fc:{angry:3,mouth:"flat"},yaw:.05}),1.06],[c=>ue(c,{skin:re[2],hair:ae.black,hst:"none",top:Lt("#e7e2da","#a59caa"),cut:"oneshoulder",sleeve:0,pant:Lt("#2f7a48","#1c4c3b"),shoe:rt.white,sw:80,wa:52,ar:21,mus:.7,ph:i*6.4+2,angry:3,neck:24,pauld:-1,yaw:-.1}),1],[c=>_h(c,{ph:i*6.8+3,mouth:"smile"}),.96]].forEach(([c,h],f)=>{o&&f==3||(n.save(),r>.02&&(n.filter=`saturate(${1-r*.9}) brightness(${1-r*.35})`,n.globalAlpha*=1-r*.3),Qe(n,s[f][0],e,t*h,c,{tuft:a}),n.restore())})}var a_=(n,t=9.5)=>({inv:e,part3:i,tube:s})=>s(i([Lt("#bcc2d3","#6b7090")],0,1),n.map(r=>e([r[0],r[1],r[2]])),[t,t],{seg:14});function Yu(n,t,e,i=0,s=0){let r=Ut(.12,.45,s),a=l=>(l-520)/1.86,o=l=>(1475-l)/1.86;tt(n,520+i,1475,1.86,.02,l=>qr(l,{yaw:1.02,hyaw:.86,fs:1.34,lean3:.1,sd:3,feet3:[[-60,30,70,0],[60,30,-60,-.3]],hipY:318,arms:[[a(720),-o(640),-1,null,"grip",1,1,96,[.2,.35,1],[1,.1,0]],[a(950),-o(652),1,null,"grip",1,1,70,[.1,.35,1],[1,.1,0]]],fc:{mouth:"flat",angry:4},extra:a_([[a(540),o(622),120],[a(690),o(632),112],[a(1e3),o(640),96],[a(1230),o(646),90],[a(1320),o(642),90],[a(W(1450,1424,r)),o(W(668,690,r)),90],[a(W(1530,1410,r)),o(W(716,790,r)),90],[a(W(1600,1350,r)),o(W(790,880,r)),90]])}))}function o_(n,t,e){let i=dn(t/.5),s=Math.sin(t*46)*8*Math.exp(-t*4);if(ri(n,W(690,300,i),W(760,230,i)+t*t*260,40+20*i,150,{n:1,dx:16,rot:t*6,a:.12*i,ow:6}),tt(n,1350,464,1.4,-.012,r=>Nn(r,{face:"angry",t:e,hx:0,v:-.62,wind:Math.sin(e*9)})),Yu(n,i,e,s,t),wi(n,700,665,22,.4),wi(n,960,671,20,.4),t<.9&&tt(n,0,0,1,0,r=>ri(r,W(600,470,i),W(620,600,i)+t*t*620,70,170,{n:4,dx:18,rot:t*5,ow:6})),t<1.7){let r=dn(t/1.1);ri(n,W(1600,1610,r)+t*40,W(760,960,r)+t*160,150,90+20*r,{n:4,dx:10,rot:t*4,a:.25+t*.5,ow:6}),ri(n,W(1620,1760,r)+t*160,W(780,1e3,r)-t*60,200,110,{n:1,dx:14,rot:t*5,a:.1-t*.5,ow:6})}for(let r=0;r<3;r++){let a=t*(.6+X(r,1));Yr(n,1060+r*330+Math.sin(a*4+r)*50,90+X(r,2)*100+a*70,.5+X(r,3)*.3,r%2?rt.blue:Lt("#e8b23a","#a8741f"),r+a*3,e)}}function Wu(n,t,e,i=1){ot(n,[{p:at([[-60,790,1],[190,610],[560,505],[700,500],[860,420],[1050,262],[1380,236],[1600,214],[1750,170],[2e3,185],[2200,215],[2330,270],[2310,335],[2180,335],[1990,330],[1800,430],[1640,480],[1620,560],[1720,660+e],[1880,730+e],[2010,790+e],[2030,860+e],[1960,905+e],[1800,885+e],[1560,740],[1330,690],[1100,650],[880,720],[700,850],[600,960],[560,1140,1],[-60,1140,1]],!0,.34),f:t.f,s:t.s,sw:86,lw:5.5,d:s=>{s.fillStyle="rgba(160,130,170,.45)",s.fill(at([[600,440],[780,420],[1e3,250],[1030,420],[1070,560],[960,720],[700,880],[640,700]])),i&&(s.fillStyle=Oe.s,s.fill(at([[740,860],[900,700],[1e3,520],[1080,560],[1180,600],[1160,700],[960,760]])))},t:s=>{for(let r=0;r<4;r++)H(s,$([[740+r*62,500-r*32],[752+r*62,600-r*32],[800+r*62,720-r*34]]),3.4,"#8d7fae");for(let r of[0,1,2])H(s,$([[1660+r*60,196-r*6],[1760+r*50,170-r*4],[1860+r*40,220-r*6]]),4.5);H(s,$([[1300,310],[1450,330],[1600,316]]),2.6,"#b1a8d2")}},{p:at([[1822,760+e],[1870,738+e],[1960,776+e],[1990,850+e],[1900,846+e],[1830,820+e]]),f:"#efe0de",s:"#cbb5c4",sw:14,lw:3.4,no:1}],10)}function So(n,t){let e=t.proj(36,22.9,103.2),i=t.proj(12,22.9,103.2),s=t.proj(12,9.9,103.2);if(e.z<1||i.z<1)return;let r=(l,c)=>[W(e.x,i.x,l)+(s.x-i.x)*c,W(e.y,i.y,l)+(s.y-i.y)*c],a=Math.abs(i.x-e.x)*.008,o=(l,c,h)=>H(n,$(l.map(f=>r(f[0],f[1])),.1),a*c,h);for(let[l,c]of[[3.4,"#1b1f38"],[1.7,"#cfd4e0"]])o([[.05,.96],[.2,.7],[.32,.74],[.5,.52],[.62,.56],[.8,.3],[.97,.2]],l,c),o([[.32,.74],[.3,.45],[.42,.3],[.4,.06]],l*.7,c),o([[.62,.56],[.72,.72],[.92,.78]],l*.7,c),o([[.5,.52],[.56,.3],[.7,.08]],l*.6,c),o([[.2,.7],[.08,.5]],l*.6,c)}function l_(n){ot(n,[{p:xe([[-150,-40,6],[-205,0,6]]),f:"#33365a",lw:2},{p:xe([[-150,-190,6],[-190,0,6]]),f:"#33365a",lw:2},{p:xe([[150,-190,6],[200,0,6]]),f:"#33365a",lw:2}],4),ot(n,[{p:$t([[-215,-420],[215,-406],[215,-180],[-215,-190]]),f:"#2f55a8",s:"#1d356e",sw:14,rw:5,lw:3.5},{p:$t([[-196,-398],[196,-386],[196,-200],[-196,-210]]),f:"#20233c",lw:3}],6),n.font="800 66px Montserrat",n.textAlign="center",n.fillStyle="#efe6d6",n.save(),n.transform(1,.03,0,1,0,0),n.fillText("F I N A L S :",0,-320,360),n.fillText("2 1  D A Y S",0,-236,360),n.fillStyle="rgba(20,20,40,.6)",n.fillRect(-190,-346,380,3),n.fillRect(-190,-262,380,3),n.restore()}function c_(n){ot(n,[{p:$t([[-300,-120],[300,-120],[300,-98],[-300,-98]]),f:"#9a5a45",s:"#613238",sw:9,lw:3},{p:$t([[-250,-98],[-230,-98],[-230,0],[-250,0]]),f:"#43415c",lw:3},{p:$t([[230,-98],[250,-98],[250,0],[230,0]]),f:"#43415c",lw:3}],4),[["#2b8a78",-230],["#2b8a78",-20],["#3357ad",170]].forEach(([t,e])=>ot(n,[{p:$t([[e,-70],[e+120,-70],[e+120,6],[e,6]]),f:t,s:"#1c3556",sw:16,lw:3}],4));for(let t of[-140,110,260])ot(n,[{p:$t([[t-8,-160],[t+8,-160],[t+8,-120],[t-8,-120]]),f:"#a9b2cc",lw:2.4}],3)}function h_(n,t){for(let e=0;e<13;e++){let i=Math.pow(.7,e),s=500+560*i,r=1040+i*520+(e%2?1:-1)*i*70,a=70*i,o=26*i;if(s>1080)continue;let l=t>1.3+e*.16;tt(n,r,s,1,.35,c=>{let h=at([[-a*1.5,-o*.3],[-a*1.2,-o],[-a*.2,-o*.5],[a*.9,-o*.8],[a*1.5,0],[a*.8,o*.9],[-a*.3,o*.4],[-a*1.2,o*.5]]);tt(c,0,o*.5,1,0,f=>Ht(f,h,"#5a1a2c")),Ht(c,h,l?"#dcd9d2":"#7a2733"),H(c,h,Math.max(1.4,4*i),"#4c1c33"),l&&H(c,$([[-a*1.1,-o*.4],[a*1.1,-o*.2]]),2,"#fff7da")})}}function f_(n){ot(n,[{p:at([[-60,-60,1],[1980,-60,1],[1980,110,1],[1700,86],[1420,128,1],[1180,96],[960,136,1],[740,96],[500,128,1],[220,86],[-60,110,1]]),f:rt.teal.f,s:rt.teal.s,sw:26,lw:5,t:t=>{for(let e of[500,960,1420])H(t,$([[960,-300],[e,120]]),4,rt.teal.s)}}],8);for(let t of[540,960,1390])le(n,{p:Nt(t,150,7,12),f:"#f4f2f8",lw:2.4})}function u_(n){ot(n,[{p:Nt(0,0,46),f:"#ffd34d",s:"#dd9a2c",sw:12,lw:3}],4);for(let t of[-1,1])H(n,$([[t*24,-14,1],[t*10,-6,1],[t*24,2,1]]),6),Ht(n,Nt(t*40,10,10,8),"#6fb7ee");le(n,{p:at([[-24,8,1],[0,11],[24,8,1],[14,30],[-14,30]]),f:"#8a2a3a",lw:4})}var To=Lt("#b4b8da","#6d719f");function wo(n,t,e,i,s,r,a=17){ot(n,[{p:xe([[t,i,a],[W(t,e,.3),i+s*(.75+r*.2),a],[W(t,e,.7),i+s*(.75+r*.2),a],[e,i,a]],0),f:To.f,s:To.s,sw:a*.9,rw:a*.32,r:"#edeefa",lw:3.4}],7)}function Ms(n,t,e,i,s=1){ot(n,[{p:$t([[t-10*s,e],[t+10*s,e],[t+10*s,e+i],[t-10*s,e+i]]),f:To.f,s:To.s,sw:8,lw:3},...[e,e+i].map(r=>({p:(()=>{let a=new Path2D;return a.roundRect(t-30*s,r-32*s,60*s,64*s,8),a})(),f:"#9a9fc8",s:"#5d6192",sw:14,rw:5,r:"#e3e5f5",lw:3.4,t:a=>le(a,{p:Nt(t,r,9*s),f:"#d6d9ee",lw:2.6})}))],5)}function mh(n,t,e,i,s){for(let[r,a]of[[t,-1],[e,1]])ot(n,[{p:$t([[r-30,i],[r+30,i],[r+30-a*0,1140],[r-30,1140]]),f:"#2f55b4",s:"#1c3576",sw:22,rw:8,r:"#6d92dd",lw:4},{p:$t([[r+a*20,i+230],[r+a*70,i+230],[r+a*240,1140],[r+a*180,1140]]),f:"#2f55b4",s:"#1c3576",sw:20,lw:4}],7),ot(n,[{p:(()=>{let o=new Path2D;return o.rect(r-48,i-46,96,96),o})(),f:"#efe2d2",s:"#b5a3ac",sw:22,rw:8,lw:4}],7)}function vh(n,t,e,i){tt(n,t,e,i,-.08,s=>{ot(s,[{p:at([[-58,-8],[-34,-34],[0,-30],[60,-22],[120,-40,1],[122,-18,1],[66,8],[10,34],[-30,28]]),f:"#a5a9bd",s:"#6d7191",sw:12,lw:3},{p:at([[-20,-20],[30,-26],[84,-14],[40,10],[0,14]]),f:"#b9bccd",s:"#7d81a0",sw:9,lw:2.6,t:r=>{H(r,$([[20,-14],[34,8]]),6,"#4c4e6b"),H(r,$([[44,-14],[56,4]]),6,"#4c4e6b")}},{p:at([[-66,-14],[-62,-40],[-44,-50],[-26,-38],[-22,-12],[-40,4]]),f:"#6f9a90",s:"#5a5f86",sw:9,lw:3},{p:$t([[-66,-36],[-86,-28],[-64,-25]]),f:"#4a4560",lw:2.4}],5),Ht(s,Nt(-48,-35,6),"#f08a3c"),Ht(s,Nt(-48,-35,2.6),He);for(let r of[0,18])H(s,$([[r,32],[r+4,48]],0),5,"#d2566a")})}function xh(n,t){for(let e=0;e<14;e++){let i=(t*1.1+X(e,2))%1,s=100+X(e,1)*1720,r=(X(e,4)<.5?120:260)+i*i*560,a=5+X(e,3)*5;le(n,{p:at([[s,r-a*2,1],[s+a,r+a*.2],[s,r+a*1.1],[s-a,r+a*.2]]),f:"#f4f3fa",s:"#b4b0d2",sw:a*.6,lw:2})}}function d_(n,t,e,i,s){let r=1+i*.05,a=i*36;tt(n,960,540,r,0,o=>{o.translate(-960,-540),wo(o,-60,1980,66,34,1,24),Ms(o,458,84,130,1.35),Ms(o,1500,86,130,1.35);let l=Math.sin(e*36)*2*(1-i);cr(o,[[462,232],[690,400+a],[975,462+a],[1260,400+a],[1500,236]],17,{ow:5}),vh(o,1330+Math.sin(e*3)*4,250+a*.3-Math.abs(Math.sin(e*6))*5,1.55),tt(o,980+l,552+a,1.76,Math.sin(e*2)*.02,c=>Nn(c,{arms:"up",hands:[[-158,-66-8*i],[158,-66-8*i]],bend:1,face:s,vein:s=="grit",sweat:[[-60,-52,1.1],[66,-46,1],[92,20,.9],[-84,14,.8]],sash:0,t:e})),xh(o,e)})}function gh(n,t,e,i){n.save(),n.filter=`blur(${i*n.canvas.width/1920}px)`,n.fillStyle="#5b6577",n.fillRect(t,e,430,235),n.fillStyle="#6d7889",n.fillRect(t+12,e+12,406,210),n.fillStyle="#565f70",n.fillRect(t+60,e+235,16,190),n.fillRect(t+350,e+235,16,190),n.restore()}function p_(n,t,e,i){n.fillStyle="#8b3035",n.fillRect(0,0,1920,1080);let s=n.createLinearGradient(0,0,1920,1080);s.addColorStop(0,"rgba(60,12,30,.25)"),s.addColorStop(1,"rgba(220,90,80,.25)"),n.fillStyle=s,n.fillRect(0,0,1920,1080);for(let u=0;u<260;u++)Ht(n,Nt(X(u,1)*1920,X(u,2)*1080,1.5+X(u,3)*2.4),u%2?"#6d2030":"#a44a48");for(let u of[10,120,285,540])n.fillStyle="#efe2d2",n.fillRect(0,u,1920,u>500?17:u>200?12:8);let r=at([[-60,520],[30,430],[230,360],[420,250],[560,240],[620,300],[640,520],[620,640],[700,700],[900,650],[1010,560],[1040,430],[1080,300],[1160,220],[1280,250],[1400,330],[1450,470],[1460,620],[1390,760],[1370,980],[1420,1140,1],[-60,1140,1]]),a=at([[1150,60],[1240,90],[1290,220],[1350,130],[1480,170],[1600,220],[1600,60],[1580,-60,1],[1130,-60,1]]),o=1-Ut(0,.35,t%.8);n.save();let l=new Path2D(r);l.addPath(a),n.clip(l),n.fillStyle="#742c34",n.fillRect(0,0,1920,1080),tt(n,700+(u=>Math.sin(u*.03+e*6)*3)(t*90),860-t*20,[1,-1],.05,u=>{u.fillStyle="#6d2a33",u.fillRect(-900,-700,1900,1500);for(let d=-600;d<700;d+=22)u.fillStyle="rgba(40,8,24,.22)",u.fillRect(-900,d,1900,3);for(let d of[-560,-250,210,600])u.fillStyle="#d9c5b4",u.fillRect(d-20,330,210,260),u.fillStyle="#38476c",u.fillRect(d,350,170,230),u.fillStyle="#d9c5b4",u.fillRect(d-20,-430,210,300),u.fillStyle="#38476c",u.fillRect(d,-410,170,260);i.boardCanvas&&u.drawImage(i.boardCanvas,-690,-130,1420,520)}),n.fillStyle="rgba(40,20,60,.16)",n.fillRect(0,0,1920,1080);let h=Ut(.35,.62,t),f=Ut(.75,1,t);n.fillStyle="rgba(38,12,26,.42)",n.fill(at([[900,1140,1],[930,860],[1e3,780],[1080,860],[1100,1140,1]])),n.fill(at([[1290,1140,1],[1300,860],[1370,780],[1430,860],[1440,1140,1]])),n.strokeStyle="rgba(246,238,226,.9)",n.lineWidth=4;for(let[u,d,g]of[[1360,850,h],[880,900,f]])if(g>.6)for(let _ of[1,1.5])n.beginPath(),n.ellipse(u,d,(150+t*60)*_,(90+t*30)*_,0,0,7),n.stroke();n.restore(),H(n,r,5,"#5a1f33"),H(n,a,5,"#5a1f33");for(let u of[540])n.fillStyle="#efe2d2",n.fillRect(0,u,1920,17);for(let[u,d,g]of[[1370,h,-1],[960,f,1]])d>0&&tt(n,u,1100-d*250+(1-d)*300,1,g*.05,_=>{ot(_,[{p:at([[-86,420,1],[-92,250],[92,250],[86,420,1]]),f:"#2f3c72",s:"#1c244c",sw:30,lw:4.5}],10),ot(_,[{p:at([[0,-120],[84,-86],[112,30],[96,170],[70,270],[-70,270],[-96,170],[-112,30],[-84,-86]]),f:"#8f8573",s:"#5f5560",sw:20,lw:4.5},{p:at([[0,-98],[66,-66],[90,30],[74,160],[52,250],[-52,250],[-74,160],[-90,30],[-66,-66]]),f:"#d9cfb6",s:"#a69a94",sw:26,rw:9,lw:4,t:m=>{H(m,$([[-44,30,1],[44,30,1],[56,190,1],[-56,190,1],[-44,30,1]]),4);for(let p=0;p<4;p++)H(m,$([[-40,56+p*36],[42,82+p*32]],0),6,"#fbf7ef"),H(m,$([[40,56+p*36],[-42,82+p*32]],0),6,"#fbf7ef")}}],10)})}var Zu={plates:[.9,1.07,1.07,1.07],grin:[.959,.975,.975,.975],low:[1.18,.94,.94,.94],calm:[.942,.987,.987,.987],bend:[.9,1.04,1.04,1.04],stunned:[.9,.993,.993,.993],stare:[.9,.9,.9,.9],latch:[.919,1.059,1.059,1.059],chalk:[.91,.914,.914,.914],slam:[1.05,.97,.97,.97],wall:[1.05,1.037,1.037,1.037],open:[.9,1.07,1.07,1.07],arm2:[.9,1.009,1.009,1.009],cuff2:[1.022,.992,.992,.992],ankles:[1.05,.969,.969,.969],field:[.9,1.056,1.056,1.056],trudge:[.9,1.07,1.07,1.07],front:[.9,.996,.996,.996],forty:[.937,.9,.9,.9],car:[.905,.944,.944,.944],phone:[.93,.992,.992,.992],hang:[.9,1.066,1.066,1.066],tally:[.9,1,1,1],strain:[.9,1.068,1.068,1.068],drop:[.9,1.07,1.07,1.07],next:[.9,1.07,1.07,1.07],board:[.9,1.059,1.059,1.059],puddle:[.9,.971,.971,.971],rank:[.947,1.041,1.041,1.041],crane:[.947,1.041,1.041,1.041],part:[.9,.99,.99,1],four:[.9,.98,.98,1],golden:[.9,1.01,1.01,1.01],blocks:[1.02,.96,.95,.98],reaction:[.92,.93,.9,.97],gun:[1.12,1,1,1],flag:[1.12,1,1,1],walk:[1.12,1,1,1]};var Ku="data:font/woff2;base64,d09GMgABAAAAAE2cABIAAAAA25AAAE0xAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoEsG4G9EByMHgZgP1NUQVREAIcsCHwJnxQRCAqBpSyBhjMLhjoAATYCJAOMcAQgBYQEByAMgygbqscHGLdHAHQHIpVcrVZ7JEKPg1QjukYGSkmoe/L/f0ZyMYYBbnBamtX+YY6rUiLopZKMnuM8jjnOlT6ca6U6nGtndUSNlZNPJMKwvCyXy2xYGS4jNifUceu7ceCJtHaThV8qmOaU/mG9mzpqbLo6tkqsbqR16AfvgYFyycvoj5glbe3mlzblvt38R2aLUORNFm40B/E/G9vKsLSFxctGvqCryaYdFB9wPnzCGLxaoh64MR+YFLEIjFv4qJrz8vx/cs+7z533QaeFKsgos1KlgyuB8/O0zff+HUd4IGUiBy1GFYuyalFtYG0sIttlyRDMrQNrqBsxalVssGBsA1kAG4sCNmANI1sYVRI1EJCnrMIP37dfkC9R32/M+vDtPL7NtxkIlRleqa6ajhBI80m8m/WTKFf+5bDmRlL4f/4Ydc69f6a3AygAl5YaA6MFFnFw1bKe/6kr35d57UPWjSMFgHTIewReH2IAHSDPpE/RozdVJlXSlWmqLYD/yzXL5oCwiMI9knqjOr7aAIBVOjXsvM6Pq9cZ6GTAAHVJU6TqKL+LwPkHu73f/HYCBRolFAA3T0sh0P5vTu/eXGJLYAdGTigCIcdC1ggAvgKGqES/KfxXqtmrGWG70AuQBag1XAMNgTUsFFfWh3c+VJBdbnwSXBDmPwDm5/SbhhuG6YblxnsZthu20ntKe17yiyGkGb5+lCCKUoIIGqzt9uKKiFQioVITfmr73D3CvVQnOTDWlP7/agjg/kMab8j+qBQd15EmXfMc9JWhBBQA+D8zLdOqKfRhACz10DS3kAekA40scTYFSMoYE602krPV9bunurq6MD0zxGIMPPfuzRDLxxkCawCsmR7DnRlgd0EutAfsrsxZJ2dnyDU0MuAZ6+R9ZiOX+SB3ZAb5Mz5TkClU6Exmw0BRpihUEIr4r41l/xa9S2gypAYcyTfOKFhU/qG/D+U3x2JvIpQJfbCAxXRZ/9wsnJ2TtkAFiWq3HUtQACuUsyi32pwFx+xjMI0jhBB55xXf7f3/flaE7pl3D0VCkCAhiDeIiEj/792I/9605wXv0f93e6ufdElWMtZIMpKx3j2Gi/8D0V2kyBCF+SJ/HGNqD44kbTOtRVyMeYKr0aT/HUwQZmAscDQBQkoKEdvtgGiY3hAsZIK8pUNWvaA+aqA6S6HltsG6RiTNjINKpplfvbOr9FE6Tz7Jz0CIAuYC4z8nR7y0N8NMW10FQVtg0NOgN7Tg8rwPgcBIyWzodW/1pmHeZ/j+JswHDFjagOeh7Q+3YUYD+kDIMzFQ613Thzzb30akE/hf1Qn9YT23pKfm7wM+ATBAofEwQCEADQFCuODdnhOObA7YpEwvHvLGkEIiBA7NZTwc0gWWe93P0zzNv7mRG7mUM9QZpI9u+uigVL5MTaVLFK2p0HoKxj8/Ax/VIzNHDOv9c6qtx4iDjJJTZJj0kyHEehlwj1a9CRo0atJssmnmW2ypK62yxgZb7LTLbnvstU9nNwjHhy9EiyjjyBQJAQmU1T0dWqZFkkr7kT2D4AEhgEMKSYSDHrAIOQapnTCwQnPpJmtHY7qwii4cS23UHeXEWdVnDf0VBM4aWt8NGOgY1PfPuq0B1o4228PdK3bBJb6ECXhH7qZOdqQDSnR31ZVpaFXLzNiQZAFvnNWUWprQmCoq9i5FBeUJVpFLK7Ho+pqx4ZIexAS1VJy5kDTkdZ7m/j8cLi+/O3zRb+JkfmzUm8nB7Mnn2ZYNxi64xDhMFsPa1pnOtKRupiMlyUtGks1YQNIkHk8fTWSJTHg4YSTABT7iyHgXRtSDEQEh+M+XPjZ2wSXv0r6X/u018dQuOO+vHvd7j7jf3U65xXUud/P4qINnu3XJXttTQmXE1CZrLLdoGnPXhZ7LYfBcy8yf7kwPgxWZotKMa+4s3G2tsbD88YV6WphePY9SI838no2R+eTaSpqlnS7tKkv+sTxd2sLr/Lao17xr7hR2o3NdOlJqGAOgPBI/EhKSIFPkIrk1uZzCbyb8cMI3wcfHn+yuM7Et7sPGd6LPOjbf+qgh/TU8SokEpRJTWWmi6b+TGoUh/SvszBpFrkBTeb1gzWRk+mt4w4BtjLGas7KyphjZINqQxsas0zPLKUP6a3jp/V2Bf14AFFIFWrLhgGD+at8NwgEAKr581uzHT8n+sEx4BvuXfBD5TuyoT9nUUheH19bAl+iOInxyVRpSRd1lKUhWdQp7+JYkJCYKbCuOILzEaCxFA/9w+vEgBh3feGQpob/1wAZfB+3TTff9N3yDfDR5KTGeoU2/e7L6R/qyzXjQPX4OsY3EBvegjath8A+nek47bbFOhyWf9ydZ4+aZETIZuSYwXsA31kcPRRbbLOkxmP4bM3l7rAH7tMAbSImSXGm+dt/SScTWpNRUSs+gyuh5FIuCRdsq7pX5qwT2RgMa0IAd2BgNaMCwssr9zWQoDmtgmtnyUlSpiM2WqC9b/VagBVifA7ROi0OBFcd+RwuQzlcjvaQuut7NaFJx4bl4wOynfypnL5BWcDjgzegIAc/LmgDDkUl/gQZTflSmQphQYBiCKOx6DQAg/QUJgBRAEQSu7AFgnJGXjQCvDGmlK7IGiiW9oEhzyDnjowY3V5iocJkJ3Hs4RyVcBRpLLH5/2usv1LqdfG9hi07q/rocNHpSM19/eR84Zwyg73wGQQ7yNjQ2EOwvyKtM9oWhiEcHQ/hLgEp3OI209FDy9H52/w5CO+yMGG60lUdDZgwVTqNzHI9VJVs63by+kaUCOJYQHcfmEGtFagYmSopRSaeXpOjwydlz5LH8wLqST7Mly0Bk7ZMJJm0B9nfIRe/oO5cAduDapFPNene9qCEFUhEKUHckYBzACKD+pFZUj5MWIBnbqYqjOc0evOiE9Tl8NQbi8v2ElX1X20ishkMClDd4EBqMaa3fPsd3KW+NcH1ZrZHbTgVgkB2N7Mxmr80AZm4xa4RGNo9Jflru4/9936fc9XfrmfrJxH99UF5YQR/cbZXcI0Doka+XWavTDxCVFUx5BcVvWIO90BO+Pu7985un33kKYJWCELXMdDtYRwcz9QyMTUo0NtyVwbSJw3pA1/l/+jFkQE95e7VtCDwbEKtOXToX5WAhQ5My72X91pJCeKplo0i1dtMtwyCr7RpmprXR1X1R2m01aQ8aaShN1iJSvLa886dhQ4dERFMXl/jy9aNmH4iG72DYr1bRjB2EfW2/rkO0yPRC+/697K9YanLfCykuF48br7VHw5gPUUUHyi2J8fEV56kbt3lwEjTdnpWjEE6GNaxtzsLegPFfHjLNfGubkY5V93HWjCjS/vg3KxivOITMRhrO9vFU2Fu/tHN4+c1AuTucDjEw66TviPnR2Hn4vFr6jqDExEWr4V2ESU0cFisq3g5Q590pgEjPvQo8lVjOnEKi5yfMYXnVd3cdgf32hAnO4tHXg68N0AwvisSw+51Li4+hHwE5poiCck/0HjnXCr8qxiDOAbwYhAAAkf3ehp0yBdQb6pYfHZEpQuf4cHIHQwUa4E6CLL6ufA6kH/yFiiRjjwlOcfo5y9zUM+fQ6x93lwDQmO4jaDQvfF0wkn+Y7I5duPb/YHi4kJ26b86h/HeBXYI/VAZtmE5UlWTqT3ZP6/JnPu2wqYs79x30ePavOhwXwo0B9mLfVnnma2hD0qlBs8DzTV1cghxGv0t2QFJRSHeo9Eqi9UNI0WKJNivTFu50o7iQdqzsjbB3Fl5SjSrxRqjk/YmxSt7uw1PYLaEqfJS9ATMPR0bUOnqSlUPixRAGMSv7k+IvSI4yZ16AzTbSuF6u80HKoU5GXKWNaEmi+/fNX8jtj/o0xufJATw1YLu41BNBbkfNEug+pAZLTZBE5vMV0c1yn5W3R8hmYkS1v91x0Q2esw2GOFdtTAjqOfcXC6Wdd7WTYLaUKFO7/bma8qtxm746kBSL8oT9PIqZAnqohH75k6K2x3xfA9ZpQyM/4qKM4WCrVkWuccAbwgu8hm83y/If2Fp8AeBRNS7bR4mbqqTi0sXVCzM7q3fCPi/xKnPaeJfNtheDFDXe1Vy3fJtcrXDWq9q7ylEgFva2a/l3N5e3AOD/mHGUd/sbUH6pvLP6ZmFfGL+b8RSLy6/rn1hMaFcqX7pf4D/Xv34rwDkHXWIs47hjfryBGzfNBbDtlLyH4tPALmRO41F/nGxCBOrLsPLCMgoZZR7ByPN3SFdXdqmi8FqDYjwWSfuRrCtUGSqzr4Wc4LfKceAfOaxcOMah6QgjM8l/FrqcgvENaoFOZiY8aUGxYmk71Y493RfV20fSZD5TpvLdeBG/TRb3B3sxHvMmk4zptGE2q5rPI4tFYLnkrayUra3JNjYSW1sdOztZe3tNBwc1R0exk5PQ2Rnv4qLi6kp2c5PGgCUqDjwxCRCISoRIfhIkUpIhUzEFCpmp0AjSoZOTCZO4rCxCbh4oKNAqLJQvKlIoKSGWlnLLyojlFajKSmxVFau6GltTw6qtBXV11Pp60NBAbWyCbtoUbtaM3by5XIsWSi1bwa1bq7dpw2vbDt2xI7JTJ0TnzqQuXRBdu9K7ddPu3h3XoyeoEoZ2OaDh0cIIYiCWhocMI7C0yB1LXlNNRsJXobJ0FbTUZaV8VaocAocQ05RyNyxhu5idw9FW3G4WF5NIQgSeh+elVym9PhggQCoDDRGGjKKgGToJ1YDZePJQ/kUkLCxEQk55GAHxB8gKCdbsB2NoNMCSBfJqQEMHePQEvHgB/fz3/W8BwFFRxy5MWaqeu3UI878x7z/Ob0dgw+QnACcwwsKJjGxvyx+pTyO5HKBOL4gJ5eXiQ2gQXaTSDariQHrw5BZuII7f5irwtxdQpj6/bVLPyzz8zLMkgnSHNaJy3wXvzrdWmI+alq5b1bFeVXpwrWo7iDcfedCtnPt1XzfBbIWoAhkBAELwfu7VsYIPo5JIFO3fiFf5MAHetUsdZNqDa6miisT8/iIs9AG86rVMTDVdXF9Vu+wmyq4lvK988GcR3vZztVi3Xs09T3NTPVZt8mJyXDjZBzfnOi7/UWgs3AaYKx/8xZ86KaNJLvt7Lnn2y/NfZ1jjd7n5YShJ0Qekx4H5ncpfW8zMUuQ4wzMZeLfy6vor4HPw/YBmlH09WVYsbntwAe3gYz5Dpt8y7ZuphQPjc57WBngqWCPApPHgmgGA5pFoFJZ+BlvR9xnMvzTzIV74G/FltCiFkV3Cxwsq5Mj1YHRjr3or40n/APK45lh8dWGMv0V2J530kdNY6+ODY8LqCKuz++o9tJv3xii/NwmYVTKtsqyecjtzVDW54dYcIWtRlrGSq7U9PJxKCOMAH1VeIVwcE/fv6YvFQXd7s1jw9zX4kxETkyUsjFK75xTWzNmzei3zkn3HskIiT3om09l8sVzZ2tk7ODo5u7jFgoygsKxZi9ZtuvWHBZ48AT09NPsFJnGY+FjeK53rEpC5LEIcy5XBbyWyWQcZ3MqkMlW8FF4qkmEKc0tprBI7ijESFPf7v4sQ/Ezr+G4zrm2Iu9aYBPAxnnA4NSNX2Gu+AAsBjx+oG9B7EMk+O4IMGXCtg5jnGbgGM5OlJFVU144W8FgBi0XPvdfpJwAAiQ2kCigpNBpYHJ6FIVB5O1ia+dZgBd1VyblLyVnuJAqV3HAkqqFx88fwVNvaKjQn2pNxD1BMr6xNTwgdi4pTCnNc3+isA6LcXeUWJk73tlLJZ41XYUHOZ05u3QIEvnmHiwope1yv6DouDGFrvAI/9DvfwsfB5uHsZbXG50ebTKDOEVzbK0UhjXa5wuXtNOezcvQ3NVjnXwjw5U6KsCRM/N6M6tNWOyiaEFcZNjbXq/WfZ/lleVNThxmUXxtdOflFvXfc3v2Ngvko9v2sYS3+bxQNt/3n1fGfwtbaCA5PgNrShTk3ZwxvxPsprPR0zhVY13zduotDpa/0rkB+ZvoPFYAzyPRnxiOqYudfdiAJYU1XjPFVXZ0my0+DZY0wtggQyMvH0auiMW9JFDGAbpkwloIx9sPeeyHIfdd2rIr3FB+4CoQeACWJPVAMQF9T6DU0sXdf4gqY10Q3zJOkyT7kBjeW4uAfMPzkG/mDBZ92emEY+xjXY5xj5PjWO+VOkx2Us2rnl9ay68G+o5mdsqy+wXC8tnGNDh4SFOgwYWXnFBWXVlZV19TWNzZp265jp85dunbv0/jiTwrLfulYX0J8YQSVrlvrko2uuzpSwgjRkZJIXvGAs1FYXNZaBw0fv8pBQ2OuMVeUsKABhdUM0TguZSTrGII5NV9FN363Tvn/ZJ2tTF8u5tWCRrCyKHSxcH8JtTfCw/LFh+VvIJskQXhzQkfQrOw5aw0bMiBTMv+1an05KF/+CqFCUkJLiOScW6xBeqFk+Vyp3c93iqcAGqgBCGXlXCgiVa5PCx0TXvRNDXlvwasHnIU8H9TNc8cNKl4yOD2cz80WIB//xooTe9gCkyAm0qiQDEphCb5m9T6/THPDFgUFW35xuC3tucCMv7giFGN8qdEPX9dQhlBh/YuzfOmaFzDfUebCednjMaeDahWF71vlYXVIKguEgD3cHKs9qLYhgB0D0WL1s7JN67jASOvKJcQZNjOLGLBc8iF5Td1Mwks3aAgU4zwQv7W9bXzB9xx1vQuX9MiBmxGillhC1v9Vh7ix3DyLvwboKxQccc23oPEKssw1HWyPf0YB5Wp0WGyzCFe/FjxRY6wkTSFE2+9L9mG/u8JLNH4hhbqx5Xk7gyRdnamSc1UFcABbwXpwzrNa1mhUoSG3OqNf2pCVxnT1RFW7Jh5ClNvuD2+8dMqHhHuZij6a6ptbsUycnOlkmsmvDDJpddd1RakiGj2dHNBAE8SqqePk5Lvnxl5N/WGXwPLMK3w9+/b8P+9U0IMBgKcstyIdNIJSxUC8YrzOvjP6W8RVprRQ3K9qy5qYUYvPiB3VvvwetWXWVWW1mN2k1kFpP57OCuq39bHIoV9M4uBA6lSdvN1dGAvgvI50uxQtK5lKHfJUBfbfCUGZv2DCaydUvERksEoJFuVaQiV8vmFk8lyZx+mwAfMp4RSVDcWmcmfHCnThq7HciZrKdMLwYPNhX3OhaENajkFv/ra6KC6VlHW7ElQtx9irlmCgZUpcLXFxMnB+lQ5n7aW044axE6ws0nOA8pcCUpWuQsI6bopQ88lnGUixPSQRfdEnjrlZqJPIVdkdX8JHhnCFSxxOVCzZIcpWqC4kWdxaJeq0nsUWn8vAwQLmwQFCWp2WdpNFZehrAF3emct3LkHdZ1G6gW4Ae+gN10l0qmVRFg98duz9NPxWg4Vxs0HlqK8RNIh7ZREiUGZ+Y9sa1lcFVduMR9pRz5Uv8k8egppB83OylYvJRFRnMlA3Ppw4a7KxwZmNS5VkjUR4qEpjylr3wjw/vetdIIrf0mACf19p2siV3M82jF3/EMMihrD1CH+RY6lanSvGmX79a8eKElje/RX0n/X/uipRm77kKR5dfQLQCyh4xqB3wD1GKnfU3RjvY1bdvLznYbQortkpbZ/xnsLeYgnTZRH6O5XErXuHlKzlxpkyDtbOTF18eStCruoxbcE5CPe45IXLAsSGjmyx7LjXN9XxX68vbvOpYvnTes9GMNcOABM5z60LLWUMT3abT4PJtUABZFEyfv9GI2Z3b170/VMH0Hd6iIpYE3lR3fTQbKhmTZzXumZDFPzIPcC/ZFoJbKEFFEkIkfJ5t4V3I/cu0wqnsYFxVw8hy940JS8HoqHzYHwGj+lxfnIWshitS6YzOEMtfTTCS8ntY3LDw9rooOivJgGAAm/OhSz7goseSBm22YvlB7k4/vqGhvgBVWOxJCFhB3lyKjNBzXqkhfTcCjhyuZ1rsejXHhWTuBFc6ryGWGQiHRur42kevbq7YnAuwSHC6q7pBK6tsi0cDv9KxzJV95xPSMDdPxAVfvuyZomtPB6aEMDNnTmGXT/eu07f8/tbIuBrcJkOeMa3JfJKKdgFwf8fZ/inuLWLAtIBi6TT3Wc5hn1ohB0GxxUp2CIYbJuMs+2izXYK/dotuWyv2LJ9Ur72i/g6IN/roDzS4XF0U8axT53gajAkJZDVJb+OR+K61fAuKUZ+kP+Fl9DuTag0lNxutWpSGk3UeLpo8i0nTWXhy5ZDIvezFMuTz1XBUqFQV0Ld3tC6G8afX6uNYEmMVIZW/sRTofZe1hnF2Wj2d48xDs94CxALmTyLJm3xJJZMnqVTatmkLf+WzArrMTbYSGTTZ+lms63cbUt5i3Ay9p5v+tU4cRpJF1WEKJRetAB8WiIqcuHCEEkFEFDRUAnnLbmA+sfODoTQMeSPi9jVO01KnCaUJORlFMpIRSuQViCWBcuCIxckQQo5qzAcTx5MeSz+1XQqkQ6n2MFuymHzmVbktxxY8MyCluevTIhkyJmAlFQemhjLQ/m2K4obHT6ih2yYVvP7yPBG92D2mJzAew9BSB+paxqTL/2lFu+8uPPEYMmphvSpC6IrVzzUP/XkqhcJr/jK054mUbYKWWtsHa2pYU+oBtk6H22BBRYe4J3bTpeXEqRzJppOdiTEWnqUpUdTCtSkQET6mqeodoo6p65whtqmrhKFDwQrNshQhHVzo/XI3MBYRx220uQXV+f20kU7xXbkTFZIQs+qSdmgXP9XHa5MJZs6i8OHqGRiI0PUERpFCNl4wQiBhZHOP3jK8FVSs/FXJUqNRJRKwWwC1fDFUymUjVmVUNX9gzZuaJUi2KhUMatBIXGGqAiJQqnkzcZNFbezEclkac7V8R3JykasG3AKcCpwOnAGcBZwNnAOcC5wAXAhcAdwD5C4YoHASI8zDnUnPdktd99Gfwyl1QRrPWrjYF9Hkja91zrDnn2TPxu0bx7Tmszctsmqb5vQE9leff/KDgd9MBAEhSYgJOJEjHXvKn9Xmd68FA18elH+81kj2efJ1i5W71uys4Wl+5cHIWYfmr8SYOqhJUdbGH9oabiJUTtiIyPEoF9vHzPmF+125HZgh6Mf7G+j9Mc5yAfCHQgQN+JBpIQlTkRMRMQVe35HbuQUlEDIgKEQhYdPQEg1KOrr3ulw4+rduFRFH/8sxfvuttwsTUbKFm0k1x2320wV2olGE8Cn9HxvS7AYO1J226/3pREaDoGv0cCiHzuxx1HAy85Z+sBKjPh8vqut1394F9wgP2odCxGJPCYMUMxEKEgOBfrpU5DJJ+4CbuzVV66/8xyn+ntC56X97DjDPVKynEEL7Xt0uRHf0u2KwZi/sWQS4wTEraNA862DcZvsUIK/goJfnxL/swSjiP8pA/iMwSB0MskFHU0E0WoRdQdsxv73R3iryLSluGZa+u6PT/PiSkqUbpAUmLv1dubomWbL7LOgXB768EUId/KPFqSGs2+VZQke9VEYvXRQqCV/chQlCUHaRMf2VDNT33lZ4JJUqVYvYlE2GKWTf8A5pJRkhaLLlhFIjIoNUEzxAsabgSFFcFikYKO2PjUUdZBz0QNW9nrbdHeVkl7CTBnEszh6gYUWWWyJpZZ9UkJUx4lqrbPeBhttstmWG5ovY4XlVurIgFgKYpgMlqMCd7Pcdws6tvxoi81AnM7m4ZrdZAyAiaZSEplJtAItU8HcKutcvX21Mhyoycv4HIkgs8o6BKdEyDqJQH/0IlwBXT2Lhwfq4lgAm+wffnYnNHLMnd4JjgAO9hzbbtMmDoeBhVOok8MDg+2cuwp4A0DNzQxgPgqmToHJO7R4zgkvVg8JgP/7aw5hQEq0dxcJB6i8/jGVGcUDKKABk1EQmIxuswF7S8ajB8YIEqPCeg6XN9ELXvG678LMTI7nUq50ISWiDKU28LIQe51rxS2xDbbHTnEXuDtaIX4Pf1LrqeW0eq1ZG6aN1aZr1+/1uin7aQe53sXhABhDK1isxTYmxATPetlrvk1QptNsAtTwkwuw17jm3GJbbrvtoJ3nLj/e+YTWXev14YZqY+Ym8BW4iPmw/Taa8v9L//c0jA9f5tUb4hpiAaZ8+Nvjr08E7+vHvCQdj799vGXn0OvvHUJ/ZAYE2B04Oa7oCeRpZ/zRYx73pL8DIC84D+i1ep7xkld86OPQRsO5qvHx5v+T/psl6C0Mo1QZJE0//YVivAtQoSs6I408TFWsRDf0AcnIuXCjZ2Bk4i9AoCDBQqWzaqSxJprKliNXnoKg9BCtQl8HKdRNd730MdwII5WpM5rdGGONt9BiSyy13AobbLTJZtuCkCtSGf8DwQj5himQJ8PVMtkZknJZfiZbKX/8zZBK6S7Dmfy2K2R++uFXlgKLoDgTEpNS0HHnQcOPNwsfrkIkCBMuSWwiSZSlmeZayJdhmY6KFOuinU666mGYvvoZokaFSja9jTPLBBPNMT1RzLbeSqustsUiW6VZINM6La3Ryloi7Ul0FmeGVPMz7lhTsrXxfUwjSj35qpJsrhTzOOmAVoLRGl8bAm3xlNIaylN/XgZSG4QzmMoA8WaKMEmUKaJNFWOaSJNDkChGnHix+ZcFtR/huVOqTAhB/9H+b4y+hLnY0eRevzSAA/iOeBfcBBTl/gp7egzDQH74vuHvanK1gEW4K1kzMT422tXZ0d62qrWluamxob6utqa6qtJRUb6yrLSkuKiwID8vNyc7KzMjPS01xZ6cZLNazCajITFer4uLjdFq1CqlgoYbtldzzpky66Za+Olg7myryKbcH3ueKWVitsD64YnBgCOoE7F7p1I/M9Z6wxYKuqh/3y32NfzR9gNRDOmc/Zuj7Z3x3kkjVOuCMtKKcwv3Ca+7rUMcrCUSaHeRr0kH/0U684B0GTRkAgY1XkzQRLVHmUR/Hd9o+TKJAecZGceWZdCfkWykjefh6XUbr1HJt8BaKBcic/aFV5wJZjQCvjD024M9YALf084yrvpvj49RAA+JYAruHos2JrTAxqafCnuBKagfSN7n3L8wYLVs263EcEXy6eNQUuXHkUZyIcrGH9PylRFrCU98Oha0QJyoADMMnqAiwLuKnrLnVNoscZOVn0RSr4R0T5gJdGKj6yChibmF0gLSmGLWpBNlINabbDdi0E5gO1A45RqM8M7JvEUTgnOiR3OGmlGzaoHlsZpE1eIr1f1DAIfwvkd5NEIROR37TVE2HjNZmDr9whGjkwgurQz53Ozu27S+YtSJuaONfPMQqKZkhJwnt6+h3aoT63cc25TjYGKAaCJ4w1VIE5SoJ3om3ceDsb56/tk6G2GPJAkPDPtUWqq7dSosfLqnLSfNeIPr9BRMyeA07li0xbnaTDOgiZ0ed4JvnKGLKnb68d4lkZ1ZMPZ7qepo+8hwIvZQ/qL2RCJdrKpU3iozvSTlD57A9Z80brxf3A+YyBoClQP/Aq65ptU3GnKXCOpYRmboI3gIxRG6/8QkHVdY61fLsy2qE/rds3Zr7ySpI3f8XExEnaRxK+2dkLEX8ws9s4at1n9pv/WZZ7Lr5CUqKkIoWHvgKXiQbuNI/enME+iCgBHeR5uGLfu8EfUW+eOdSc97pMF4Lxqe9EYne6CPPWu3yoqKiskVykodNu8TojdspmeOTOBuJZuhBek1R1gMgz4c5V2ZUCaU0W6u+yFW2DFfSms5FUt9HzdRDK4dJbbsTTaNpJAwooW3KRoZZFyuR5OVtHnV6RRdAbpYgzQqifsVLNYNNr1rd6SIKEPKC3mTvwEHvIW2hLFLRmFcoBxz/BldvHuLJF1jPXTZCTrqKBkWV7YS244vbWeB0mLBhE1ZiAYp+CrCBA151khsJGkYI4wtve6xS8njRhxPRB1Zj2JyHo3DSos7PmBrMLr00LLgMPnxXcDfAKiJYz9OaNIUnccMgiFhyp2WnWbtOo4D8AWVNgdgp15XAWIC06Zm64dGYXAy701khuG3sZH6QfRUZoODIVa0OOY3deIas1Vx9nqXI7o6SRV1aLi9aAzmCWcHef4umK2DjgAR8LiCxJZLs9OCaqLdO65Hqy0vSsCwYLCdtDAy7D0zwSrWHcwDcRpuzlIfrCi0Nt5OWEUqao2APQSWxko/Ozv9laFCX0COvwVsyGTiWpKl+SAecpDtbTugR602jmVTSCyQA4OODWnunhWAbYaKGgOGChVJXQzO5m8is4IFP6kiF1km5/7+5ioaGNHEdJC2NMYE/KXmzGr2Oa/tD2jkj4Ard+zw1ckUlpbZxhxcMuHnRw5gKuf+gge5dWKNw5r4PDOtuYeW0KrbZ1RTq3iCqHehjTzZcXjP5SuMs52uGWA2PRJGnIbuuZ+BdXdXCDYy02U7F+3T0I9ZKEcCv7P8NlbwhHIErMeJWfyVAW1//YicAxMjK6HyBSmrWvTikOvu0P+1zj0W4EbNvTHziHAShNd5sDxNSctkzcRk3FDTfTisUpZYK546D+dlvwWmYzeHNWPeBA7SFAQlA+efYbwOYlsisqX7cBwEK9IXQs58ueODZO+G4bs7JlzsMsNsXkc1Xt6SaXZpliY8uTLLvYGU2IDFzFCAx342j2JQvrSpcIyeizXKHbqImB+KKi5/x7fRwxYyZU1HdkrlXM50YDA9YSBcjUuojSkARijDwmenU4jwcjrImk1qfqZWeys/l2GGtYbTIswc2a+9YqEmxUuUTnYuEzWTk0hJqqCJTUhteRWW5ekt1zpLBgzERjR2nwEsnbwGVLHBvF5MauU3BJ67dktjO6+x5kyDXMysQKu8slljTYm9qRa4LXsY9nxynCi40BoM8en/unOoLtyHanrZgTayCnvtc1Irc4hdk2hZWy2c6OfyiYGV+J8wiSlpSFsI8+cDhTDOB3bcZtf5FGD5micV23N6E6G3lH50IZBJHhADvcBCl9A4GDjxp/kqY6/m6N7pDvkmzhrhiso7xZ0XIsXvGllC0IUMZm940ELO/Q/XLJZExVaRc66cVytjKu3ikgrwzsdWs2Q6TcMwZUdDGc/dcdyVOZBeYHHP2ZIj38rsuSzmMn/JWvKX020cEjEb5Ges8lsLR07GHL+zoxwG5y/E2wD4jb6bXmP+cfw3qtillKAFInSBbUwWRRkWVFfNlcizNf6Igpz7GvpWdfMr/JAR/fpJy85XWNxFaboER3BnSsaNBL42Rt9Sn6szOsWWHU6LqFfTJKChjeEFrQJrnn2DIfsjAG8Futpg4FYc15xb2TuYzUtvH9h08/+wQMgURbvh3H9p0aW58TEZy0ADFcPZfPgsgSjD4E0qiCsFuUUFXD3YZpt34kJydkNyqKQFkuMVS+icofyuH2BKgMdP8d1GJTY/iR/pxTxXeZnDCEBXbDgNBN4E2CwH10f90JtsVRFvFqHQhRp5mSdl59cqPR/EKimljbN0h6MBp2s9hHCZcDjg5rQYuWe4Y1SdCXJQaNGE8CJVyBjr4ptGI5tFxLWiI+coR1GhqN/mFNcQOxvsPX3Mxfyw1yGPzxhX5RLbXlx/KMHwItvQ1Q4pkmyX2p/YSO9GN7CNhBNF0mqftF1qtmMbR2wrJbyl/tgCN6pYnp3z7SbS4qqcwyf5xctF1RQaJhTLbK8blD7Fy6/OjoyZi4mIXLyFEx7jJ+ggYwOj0FscOm9oseh0h7q4wDb7JTVcrNKC91Cfe+ZBdRrI546rBkkySKMAUwzASVg/AWjpVMmyWyLj9S3WGyL8Fx805rsd6zM165xul69MauCfNt5++ncZP1+qGgSxDHjQKL3RQ/RWyaqAjHSslCWw0ap1izlLuLOFZcFOpbGYvMV/7TQDY46egnbaZgpnCWyro+MKf3OdwTFhyLluMx7LeNUOMWciAgR5ExpldlPBOcuIZsdTj6bab5ZpjdcaOf+jyv+03B2atglmGLDUWf4sCKmZjZNH+ERHdBhxx8QoVidZWVdEvqP0zjv8TX5yr261nRrDVPEU8SIdXgEu/On06evVjLmSwtJ618tvK2pmrzBJ1ulATggzIG3Av3kwNwh38W5a8Jz7Uq4Veo/6R5rJlLtS8hgngMY51nB7l8oTe8Q40xQzGFuAgAdotbeB44w1YAVcQWiPwZ5MMssDNQP3Qp+Hqth/5HRTIbpkxJLicF6guwhkz97RU/KvW3p5onKQ0ubqDIa3GigKQW0PKR2JgnvPez/W5TpzdDeVtzZ1tHcD21OVUy0TEFWM1coO9o5/bu+ZL1iZc5w/X1OzA+vCRtqVu/EByNNJTup2RzpaQiWq4VAaRZY5qDA4E+iGp6tiOk7jhKNLem0mp7hWatXTKX6MFylCcIeCGArRvxL210fcbUdG6m62qWQUF3iv1Gv2KsDjPAK6FtGhLM8epC6lj4aCvL5Bq4RBNCoFQtuPaCNHZSXBbuyif/ApDgwfAuOovGDgLsviemisVn99x+n884UxY32vvlz++S1fc1jEIO6S5Vd8TEL4HwQezJM/3JIToRmLmne90QKMFJOO5AjbS3M6hBe3gfvzU/XKQMI66JWyxVVc2WhHTcOPThCT9YT7THfMbt/Cjz3KjLPTUxxgfEZAJe6DAwzVaEdZfVKPJ82BIEUFVPwyl90nR1YlaFK06cvAIfxTYmT6+MzuF7pf2wlXRoizXfkm/qJmldt/0tGUMHQYR6+TtMhlcJL1Gb1JbLbw37Goq/l0ajhZWsdxxmPLoEJ1CEc9vNYiH1AGSD3PATOT+LDhGoL7TzpvIUcjzUv9ZtxAmhN6oalDvqEMeu5QYuk9gHUJSKGujkYOrqLzly3gurmxa6mTLNTubjHZ1bX2XLAeF8wsD32Q27v3tlMrFIby9BtClhP9Cv0Q2OukxmS7mlmz78Fbvl1dO/syyHZ0Cfe1/3PX5/lkQdQ8MPJHkHJdzDMuu2wYe8V8oPtA2R/vXaf6z1f73Db0ZBDIN55RFZ8RJ5KAzMgXXdwRcnSJTY6nqPbWY4cRllJKncJouWqpngwPwx0HEw7aLT0dS85vCCBWj6YiYuIegMF2WH1NY8znbqw0fGanotYTVjjoIq0vLNmzokW6vJzuBHUiX7X/y4HjPfwLdl33TF7W67rfQwWpOuvqSg97tYmY7fgKVOi7gMrV7Y6VOLHNl5+DXW7yQEH72ZGER14KzvNqcrR3ruXcLWhbe90jYr1eYxMTNvc+pIF6m+PM64kYJ5gj2Q2uUkHWc+e8FfILBZ046R/m7NJ3ybNDzdKdRss+rScIDW1fpde4Z5hBJfH0a5ZH+aHBI/xwKdpHTjoGwCKxDSGQKivmvOGOqbxexIzVOvIcNKOA3s6r42fR8TjUU+3ZWTiYv6uneFtoBIu5veW5MFi8p1xhJ45AVtlwZRaQbgxAHRa2Lz582OB358MLB8bTbqdzox8eyoGhSM+d6m78IMqC83t2+A4ZLo/cyYnqA96XYBmCVwo2l27oRv1kjxdg2Shj6BFMvqefKe+1Ssknq+nF5qLnavFL0n//ex6bcXwh/mryFP/EPzdsoIQ6Gu0/YbOCGPLbPdyoLzR2KRNuL5M2FT/tZc5bHp1tU9V//PXPd0t5l6q519L8EbTsdIkttBRv2K0NQQBqMWG7LZ4icSJAc+4N0yze7dA1IRyF9M1wOVC0NSm+zrNBEzPGaU/dyBvKmKNeGS8LQsLzjYzOVOZaJLyn1nDbKNw+eG9qoKjMd/GJezGD4jAe710iVwPxILrhdS0wCw97CNaJAGWaNfKpdGc2RpUyNSsLxJrtiulqO45gfAD3DXeoYqJwFZjObhafvVTT8JAp8fmnz7Uh8TPACFMMkf8DwcujvUgLLfaLC/1vPv4LuoLlMUcjQ3WoVHzRCJEOkV7nF3MUWfnpwIyFsa45CzsaJXTubNZh9DeL9qT0h0WSK+CSm9kw0kiUYdZ66XCUEpvTwo32WjkfFne8/CQYu7T6chabfztFJoxjPLhTptNZJYqcDxvwy/uNWfCcX0n9WBjuQR/lh5wrCYAiTqeGtZI8mR/ereGBD3eT5snInWu/0r1Gzs5DIC58hZIEhwTeJ0aXZWCSGCHRhg9a1ANjCxhRRxI+/VPo9O9PbHG1E9/FGTK9vAJY+fTcxFSVTlkO7wJDWcPSrhnKRHpvyUS9/4h8BChmcnq7shLCwvU5LGWUppghMkQkDWf1HxjYwY0mk6O5+3tGOZ5EogenG2yBJjp5Oen8dr0+UUn1ahLTx6XBjSv99IEcuhJFRquZTLTJyqNzTNtvdkzWuAwoZrSOr40Za4sKM9bJ+o729Y0iCyPEJIoIMcp7EDUChUFAudVUEvTRhHQCbIUm9ivcPjd9gGfMXCth1g1LCOAy1SgeWsVinE6dp0IzGInoLSW9R9YzL1p2IyBfA3Lm+Mwk50I9tgVtAwp8FgElxLiawVMOwPLwLLUy1rDqeHVRwshoTGF8xfGK6S/ax76dGYOdn8ngGjS2gdda2LxvP8GSw3w6sfNIT08neDkpusqIvkSXFZd7LZg5PuN1G9/So/pcQQIXt/72SG0lXDYhLm91md7pskMzn265kB6ws+6C1r9i539EdcEOqKE/NC+D36bTMZVU5xqMztDcDIHVKWjPTXemttJkUI6x0CqykjRKVMUClkIU7ALzrHWFnTs2bBBa08YIUYhJ2kJcyZkh48dLnNYboXXoddqK3si0ebMR+vrfdjxyjh0yF3lcZcCt4vVjiNjxsfVb/XqktgI7Hpyo4qPHj+p723RB+y/bqyeZsV6aQL3S+3due226r+CxMVtlTo204hdeMcOf2NZbo9OW94rS5s0J0Htffby28ePBn8a9YIRQ04YgT/HQg7qAiEBsnqf/tNzT4GlAyRl0VXiULLsnIlfejo0QDSPTkaxAjyQvv88VHi6EfHoFqVZEyHK6I8Bl3Pn1FevP4UA3dO2GXevajzfZFLGRkfJYW9NP7evM7+AAEzR97p29ycV+jD4Nnt3a9+usPfek/eBRe+Yx+9Fb02c2u/KnXAEJmQJOysbr07AUcNj9HGXMGfr137PopGk0eEVjVoUv/etmXe2tuu9XLKVX0QCpYe0dP/kX65PKz++f1oPu7JNHmGkiqs7/QFTL1Ra8uH2wppWph0isdJY2mMNR5QcYWjJzWLEIhJ2AY32HkP9nCgdugpLG1FhPtiKfamjIyqCj+yNTSIzHtDJGujAwjh9qfnkxVIcfiQHGRpFGkEvRKZg5Enc35OYs1OfUM2gcVnSWiqG5/U6nHDyRmVtXwVBHFhPMmi/sXhK1OhUNhiDqNGFwfXoqh7cXyjU1UkWDybzKGtkGyL+zJLe9sNde3Y9n3g0MvMPES3Tn8bvLBPEQm1Opa0pI0DU6FbbkjliUYlhDKScQ7JF40P928MopFrXprA6gQTQ1MmWD2cT1aqQaRZowpD41PZiPIcSP4pmXAgMvMPEE5gX5Ir3EHOu3g71uew2z/wIkRF/Nl+QrpSsyskPlwQZUzYrE3A5LPLY5ppi21Wndm2nTdnapzatZbXRaVFD+vbnJRFDs+J6gBBZI2oAqrik+PqapS2HUt4ljG21LEUu/6qRSohbOMYlE5kEKhuZ2jU7rPJSZW7CSARL9MxyOYpIUWszqOHjBHetKpi6M27S8fqBnAMhPxTlJXrJ2ZBaWHSuNFovdxmA888D05PY1h/9V1YhVDr0e69REqeTpYZwKm41PkL7Cb5SovUkg3NQQibbkRZoEIv6dzZi5WyiQRWVzBPmGsFk/wd9BWOQh5mKQgJ3FgpRTAXJYI7NjIx7xhOI+K88od/Scwh7FTqcsRmNHO8YOCw9Qgj1lMGdQ50YC4uYTKM2sqASXMhfeunLu5vP37WKXzv87+++f2/+oHPJJBxH60QcR2ANjgou5ArG6ROMVdwUtcWhiojI44Ubk7g9AfesIgqrObVT0rnbGsoRJhq6raQ6x9ijjmhIS4hp7FFZrryK2UU+PbepVWkYJoVSECNkH1BBzd/ttuxVmS5NCdo6ypial4Znw52hql0rZFB+vaGpWGHRt4rgGKxSC3JSF7KNsZxJJzOPB2v5jjTJ6KCe3rqrOEESeLuLUpaUH81MuVGtqZIoGk0nRWCPdcPjGgWSw122fukSHZ/4fGPg/E18uuecnYmqW7JYmQ9S1UqfhjjfUyvDHLVUYXJeexqlLE2FGz0cY0GHc9sHe5AM3IPx3mQ1fNhSKYr/4Ab9MoIxUvgEokK/CVYe3mrKRIWyppwerS+om81iFYvFE+kqWke/wrQpvqdJ5kNnZHh4e3VKIzHMVksUR6aqCwRYIVgZRwId9KL7otDQ/Ei84dPivFCr5Mo3OYb+cfWiLqW0VxRmrwyPTRME0jYJnQjHoOr2DJbZFy8Xp5VzAguRV5OT9NfsH5jGCWMZqb5bD9BP9Pf0AD4nO4wpKjMGzHlH/0NEXDzMXzXIHJoKm8wXgzDXMT98cyzhy7MB1DJj9HrN//Jhpw7Et48cM64/t/B5zuLUqvKMKuP56XlD4MPpcx6xuQf/Rnx8K816oL/b9olvqPAwmTtFNyO2Sdtj3vjjhbwO3Dh0/8D8XJVfFWXDwfQ95P319ABDKgu3v1f23S9kpH5IGwPvt8etLUMgAPxY6UDdvgFPNKaq4vVcXit8EMdUcnT5ShByAwUq94X+kLRtoBy5sEpiDOFp2CEdjCQrX8RBNSLa18rHjp2INRKIBi8kiErKB6Icbsx5RL1xc7dRnW4eXv0kDxfjYajYwQW29Rt1mh4MpLrJZyf+2sGzGL0FZ1BqUeQkevwRt1qjRliXAXmmIPz+hmgHYhkXPx6taYMQ5ZoCEIBmOD5Cs0eXG13JlqRKiZzRHg/njO7y8fj1YJlYPkvTKkbU5mBDuARLOm5/YOH3KS5oz8bZs+lRaWFhbpyNZJM7viAbIjlb+/t/Y++0o0npaR+eidUOnJ4EvVDVEEitGvsjCcDjnSD5lg2GzxPHZiZosky88y7Q2r1HAz4iMFBd1SEE2NGMwVj+xsi7l8x3WEmER0qzsPyOGEePT0lM8FxL9ea1xiJDoojBJhlStLqgXWJzo7dUomo6O2d6FQlYdBE6Pcl5ipt52YpebrOFlFIiFJnWFxmRIo2OSu9k2Wzc7Jjlaqs3oDrX1svsDaQNs9gAtsD+YFXCOSP6HQjlLJp4jlyY0MJWmiCiFtZGTkNjAUVijIhSmRiZ4Ao0tROYahVM/UwoR4j0Ui+BMjckcjNWPl1uxlz2BOVCt22qw6M860TQdsENtzjh9vz1F75R1bEl9cTpnil3XL49hW0fkYmQ8HkbOIRKii/GYlElBt2e4kGVVhYt/WfXV51DkLIPxLGQ4NkC6Rp9Hx+BITeEkZsSCXzcQDQ1j5b2n/7yb0/emlYfry4S6nh2a3GfUby2v0G+RIllT8CrKLQqXSNpMoGIsajUPUgnn+qBx4kmhmWeIvz6hr6fvoFcnQEzD4ufn20PuPiWDWLqMKB6Mp4iH9cWJDVx5qoQIl4RqWL9/h5E3rQcaqGktjagaeVhCEAjmSDiZMKXx51Pe0p4JdMPPp0xhYe09jmSRJL8nJuvg9v+F329Guaz3Oj0j3Nb13TsMFNDQQg87lqwcuVyKCSOzv/fz3fgk+hfK+G8TvdkXlFOnopsvzBRHiAu7T52V0NyR+HhxfGjgJLnDAntEKSJcObhV6RWwX33hiHwXef0GnzcgeKqKFZKMaJWmoE2Y3Ic5M4VG7fwXg315QoWcegmvkst5iQ697cSUm6EB6rNG9r7Q2AxpdGyyk31Ks+OSo6XWk+wMTerlXA2kXeNwf6cF/sZh0XyJJF8aNYBE9KWWGltis6fS2soxGJs5qnaVqWXaYnFECVKpWbfIymQb3n0iIlRVviK62uTKgM+Yfkqnbx1ghyb1x8U7U1J4uTMumbxE0jpiIlbG48FgIpGAIAYtf219eULtb7HcOImuEHpq5OgEFHktmBVNitT4iL7oagDiX0IEP7sBb+wbv2srz30xgS88O+/m9L1v5eGmMr1/d1/cH67scxBr6crcHN7KaitZmZNbx5qNcURGVmAwFdv3YQeQp7fiokcG06+V4BzpIEC3fWD7e1a6HYsc2ZfGzbWHqBLSFALs/0ubigqfZ4KfIWHZ/s8Y9r+0cBKZ5+XxE0miqy+/+zo9WddQPkw2mOQrSEFiKxUsapZwAAwcBHtUmUe0MdCMqIqH4EcIL933CSP5mtyTSPkCpwTndvm/Ckr/IA+DbbGG5miNBGFA/ofHQgP/QTIrClPlUTkr+XEUBayRaQvchRDeY0EXIT5gpTguXYGfpNJZ4ngS34IK9PVDolE2v+Uvb2A/sjL0jrWmfPMq3S4dOAcRWfBIKi3AghIKrShfGhVpxQtMOIGPLx+H4/v6BOG+QZ3z8jqLQp318jyPlCbm8MNX5EQnGrKjV4Tn8ME6CEXh3mBA633mRowUf1zGowQSL7OiIE0WmVvOx724HAP64uaCDPfzE4DzV6dX17rACWFLokK4EhGbzR43RD/fAHWdZgGykPOWwxMLQ0Lec2HC8zcih4DmI3nmFmVGs4Tzgc54y+HcZdAfAMoE+fAY5XDZY867AXqP7j/z7oHTHwnRr8QfdXCsC5UmpoSM6AKi1+hLYquCpIkR1FrtiKTCz7IkhFdbCDfK2dEimCCao2nXV/juxUtEtKLBevZI3CE1H9RcctMXIeJILlcc8bAftGMPwWx32Cafx4KCAsQyTqNJNBbb0XAsMBXn2v66Whme2irHtiooq1p1x7VjQKV2UMVHiqCcj5RZ7dBgmu6GqU+nV422UkfIhme2t461AnKm99bdu3gQIIl6VjjNi0b1pNE8qXQEkKGhVzMY1XRGqREIPj1MHgb/rHy+ktCd+nl5z/PAzA8R1ujHPWOYyuyD4grh7YYGoJADXI5IKgQdihTHD0ZaJT6KFJ9RQPdDfn62fa1fJZw4TIRX+a6152fnS4ZgJBmphXNw523v2zsPclqMLztsCJYdGXJvSrkPpQq5Q98qOGGYAK/0mw3kP0xxhhydDkYoL4kzFfS0syxELOpM0Z6/HjVc3Sn+hss16RGt1kiAOkTHb0QdY5e6d6732K7OY51zAK5u7E7d3nes79/GvLFlpE3LSQByqWSfvLlBtjMjQ7ajpf6AvLRwt6SxUrYhKZnfnCGJ0ppMBqILZHPzrSHECS/4UXcpX8WptpvaWHp9GzfFzmnSxoQ02+2tXH1IlvdicsFcM6LkhDArIqIsJkZUmhUhkphF9JK42MAyowjRhfl2DYUy/C0GfaqVQm47BUqXbRyA2anEhPH1+QylJI0aquWxWNq0KA12PrsK4T30VCdID1cUL48dZ/rklE/sMOXqGzkqa/gKtjFHqcMr9rV4+nyLxkB9obvwUpkS3M787vt0Nt8sjIiwlAVrazSTc9lz4E1RkAmm9R/ktSgz0EEUgTd8oUi87GkHwuBHGedSzaM3feGLYsXLxfDopUxemKGAHfYx1bSzIWK/T093N0YYP7GKbcXEuGnhG3ktVQleQSG1Pp63kt8/z3jLOv9upBHUf1SGpqbxmjWa0GZZpyVUq23hpaTymuRYaEtVzVer0QozgtQaWrZQSM1SqjNoImFmoFqrtxIIqNkqTbYqJioVgHJWWF+UqVxdVFRSGLtQcALu4+0qRSKlrt4+8BMWnVzFFcrSCza3HmysS/jFKHVdpvD5n2ls+irBphHLbIp4bt73dNRdf8T/KDr4Gb2x9JC3YK93icuGMpeHPi0nRJ0nEI+mRV2ZY5ndIvBHdkgCk63jhHBHPIvDpTISwtG5TI4VYTL64xjC32hCCjzWXA8sM3MW897uKcjpStmd8pWaDtLfFMfeXAKrgYFScaidppBTk0NDeSuFwk4NDaPSotnyeR24Nq+gqDi/MF8jqBorLoojMTWOVVysqsShb2CxNzA4LOZPOf4n+vW5ER1f4wV/YH3FfJb/ZfWX4N0fri1L4jcqULwWnoKacgnKjXyRgc5A9TQvWNDg2Zem7xhTFEXm+Gbzx24qYES1TiJdTfacKJjIJ5cvKQc+HGa1yeX0x7pGUPeT0YVezanQphPTCT2nE4DbpVcmr0i3DT8YBnzvLOuL+uycpOQSzU5GFMy6Y72o96mkB1UEBlYE0StpX3Zag+i0P7MS8NcMPRi6/77JBnzb8IFJQ/GG73MCBNg2it7wfpPCLHD7yonJE9Ir7VdZ1/egD6x5qlftVnkhznhUumRY8uUkY+twOOIsqARZBcCZ91UiZEcCVt/BraOpY3DSkdAJeq5ODz49dGJuPJNpFomYpngWl6dnsYwRIpZZz+SmIKGhoVCkP/MSZy6amlod1+tZvHUmURCBacMgskDU//33Jj/0MrdXZS4bLgMsvwqKyX6eD63OZ3bCJRLpMoFwWSy+9ILMAvRkehWjYvoxGFVgUZvpsdmOMfBzSodE02lzSuvYNuhocjaU/HoD6HGUbwJJZNpeSsAWGpkU+A1ZjvjkecDf3x2JcG9Tp7bQjGpuT5aDWvw9/FV+e2He9f52F1W0UYAagvwA9e5dbAdyqQnkVOf05oAo9a7fhB5eHd6YnwJUZ+Yx1O98CAHBUrD4HUILQWjm/vNClS5fHuNPQRRnXj7TjGYbV4BclX2bKXkbqL+P2uI/7w7v90t1UUqtIvQwbR7m7VycAhRSi5CGmoC6H+tAqRy9RuXgxwPQrbw3dPobHu8lnXkXDCXhd+GJU3j8FHEXv4/7VnccxuEP1/8WQNpsbjiS3wB+TcmXaFPanLKqdkvtaO5OyXv+g1oLZvWZr2FwCzwVFi0PD3DTwOH5rskwsRzkFKX3pgO14aTgOYTFwnzqz9LvIZjJAfjdoM2O+5xE+hyHm7wsnvx9tZQFylIKxjapo7GsIeerGCD9c7Lx5C75a6Crpqu6pb+mf/kf59U1q5e0cQM1A8DVDFwAYGECsINRobdh/XGXHqPY0o1i8BbplvZ+j550FcQ5O3EB+LS/F+wuUf59tbgTj4i+XnMsgAvV+vaxMTyM3qaMiTV2sInX22WUA0Aki4GUR308NYm2rUC7/UCRMM0/zQazE8UMiHhofoRZgp50+QpAbXCawwJhan6+ZsCJC0pfJpTlCZ8a0dfQrIWYDaAL6oNF6zS9yw4vkKs4gZB6jcMFgFZPUjQOqS9BT7p8BaA2JHBYIPUah1vCvGj1pF7jkHqNk1e138R2D8BHa+qBWX9vJwa1ows77eTOShMTSdU0PqFZC40zgB9JLVDYcZfZZWUqaXpldCcsaaHRBCjgzYZ26dIDv/XHYEwsD1r36f2/TVqtyyefkxP2Adv+XoDCGs/eWr1T/LG7D6Cwq8niFURv8t7G3iZiJvlvlYHAEvoFMVYCqJePZoBWXZfeyZumkiDwKa4lXfkyEJnmABCfphJu5Vr2vEj0pHF/h6MMEPom9B1o7jcXdn0ZYHj4Sx3RhZKmV51upMbtjTHAI85FCTiuGaCzgGayG11BJ9kMiuCKaElXPgGROQ4AwTU5LSuYkCYNwREnePIKojf52VmLQaXZyO1t3KDWl/JOOrmjuz2MQSbgvQ2aFhp1AzwI0yfvqEt+RG8m0ZM9rQlxudC0uR2Ah1+wTHnWj2xQaOFow9gzCtRQOJSRI/pR6/RrAL6ROwyeAJkT2lPtmfZce6G91F5pr7U3gbdvj7enqe/Z3ciDelZFQEl7sdPnVktkAzOR5zpV1/VbwOQLiGq1VMgjqAUNi5GkPxKDDWoXE4KmI0RNTygbTHwnAZqZ0Ki9y/tADUXnFth9/lI7GSYCTs12c6gBoL3o7hJqm59t3d/bEO3uZeYQcPQd3cfObcN9tfgRrW9UYhPp9vnKVkPCKibmfHiwSM9+O89kpb6jt4xnpWLmHH2ozhAGdlQUnBoMeVJvu3l0MLBzY9Ze0IXIgiCgpGVv7J4fbYi0XKeHrPYq30o7sm8ZC2QNs4Pop3rZYWBvOgzs8BJwR7XKpR3YeetaqQGvDa8FiHswGYA/7crZ124+MT54/GSiGWAkk2STXJJHCkgp6dCq3/7drgPW6J6OIz+2/Xje0cqG0x3jvtodv/r6LdgRj+afTxlAuwkYH1jmD+84Y9Un23wB2vz2f9pX6PnBEUt4vommZwOLAm3IRdUcLjOW6gY03qXH0Xcl+TOncqOL/9nLTYNYg3WijzpaUbcGu7jk3Cq1APJs04mL4g5pC1gFc2lkbjg+HX+y91FkftF1xMLOKTXaWn7YWvxLGcufdH3PV4pL6jyang0sCtSQ5KJqWI/cSuxVk2vIa2BhEebW2skEM18obxoy8CMP20w9UM8/Yq7/DD+voN+sJMxKpJ4ypKw9retq9Y5UB2pQLQcaB7Ul5QKY1ZVE34XcAKtq5UK/W0mYlUi7oYHaqWn1QN4hTLWobwGZUDJxIGd8cuYJkB2F/3atnrfz7vh7t5tYoHfh7AX8r8zSiUD/6dQEUKcXWOJmX3KftcYl1Q+tWWsmzQyqo6aSaiV2SSWTArnWra3XO4gT1RRA0zsDP/Jwsfk+EaQGd/gOGtRjJSevyqPZ2Sa1OQVWNDHTo09MbnLwQazNBBXx2aoLi9JNmUMejN3EDGJEX8ZKYhTMyI2g4AEhQ2zoCH/wpCtNkDvrrTpA+5OhZTBak/TMiNKm/Av0kn15BCyJji4WRQxHdLJjMtZWjeI2dAdeDLe3ysosIi+DqTOmM3GalsqzeAtHriow427PzNzr8/29GhJ6Imk3wtK1kr3abkaCn+hdy7ZtB20qxzu4P3737juW1Rddv6Nu0bFwsVqHZuejeqazmTRXeXW+yf0SS6XmbCW5VrpBUPupAeoKBtZz/+kQXeupVxeWkY6f6F3r8fFQNK0XDrSfNvXeOxk62xIY7o/f4UIMGDaU9rx2dgOglxxJ0Gesrpvu6Y38ZgNfPDrWI18sbq5he6Lo2mD4uQ60YN3iNBMf/9l1zrH+wc9dnElzTUWl+E/e0bRSHcgrznpLYLgQg2fW6tK5p3G0LYtvCuCAqvFJrjHVlbgdIWPqXEI+jrQFx0vOBRgBvn+rptQC0TfBMuo1gHd/h/WAT1aZ9vPJx8EfTF48wFAEIOB/5bXvbAT/+0Fl/v0zSG6NFkvzmi9PcGnvrC5grUsQ002AtVX6v2w6KECrIs11jgIiSVT8PMHOeGRuHPwJ/8o9Vcypr8cdO4OWdkQL+BiNQx8cVL1N3URBMW7890/mLlyqHrrJSaZL1Mf5sjYhnU+ZhhyYenxG2YmhHHDB9t9d1CESKgmVOMJXlRJktQoVcjIKXUfIPUxC+FhgOYqLzBPwX/Euw7GJvamuk+JZStFs11KCA591dfhjdBJVcECF3kwkVJn2ThLy+s4O556u7cQdqWi+d2b+p3AaOMf2DHR1joV1aU6W4JY9KH2eEV+hz2cwVTB/kjT/MoOqUhHUGPRVg1uth5OQVsqsfa/8FqaDy7FBmmHK2AdHY2+sUwbssmU8u5EsnKHEXGOwDLsrKcpPWznYfWikiUJ1SQOAFlcrPBeZhQrlleuqZksyMaGjjPO7B36REpTmRnMsrbt4ZuPcOye+Yj/wLJBzCc5zYNOwNJajiNc20+AGgrvY1GF1WK9YEYBV4Atywo5GXcrkodlamd8J9CVnsBz09bg+0k8sKzcUbQnoERvgR+2odEw/EQHWBKuSnMF1fXMaF652Kflk6lu+a6UTC5y5s1gZkCczCJqfGa0V17KQrK404Bh8gDqF8PN4Y7w7fgEfhXdUDwLvsaN9+h5gatXzhCfiA2vtSH7vor7FSHvwquzcQu8b8Sb4yMqn/PDLlTvW49fxJZmjysLAhZvis7gQr8Ztna58InSM451wAnksbCQvAQhyK0UYBXgIqSBzQTXnGigIjDIWBQdCAE86m7oRZ303IbGwmxKqVyWt6+bxlC2Yqin8QggwmoW6PZBzFWo00XcUDhGwtW9Uqli6EmoO6YrkyyRXw6FcumilimQxy5YvVx6HWKVKOFTIVq6c6cA0yJOPNF2pCvk0Fc9nsb/y2DeO0CiGhNAOJ3z9c1Uqkq5c34wX0md/mVrlrV4Wz2GHhChvTDa8jdBfU0sVyJYpZSQqOSRLu0nhaZY0RFkyVxAcnCtfNbVSBlZmkKlgTbupfNlxSmPrOw/eE7jg/qRyie4xVRfxhEY+NQsXTv2ERE2U+QQjTXUiTH804aZcTZjx9kINBEP0wWBdVpBuVR+oJRig8fw5PD9uGvRVez7qftDiFdR5BLWeQuNBzjWodsNe2ap4D0eJGx+tJX7A+ZvL8kh2dRQbq2qebBXz5EXSIvHOfePGzmXcty7rkYWaFbVSV/P6bl1fS5xXHTbuYXeNW9hNozvJG2u9IRk87Coq2rReZVweb7pA0TjQ1ySXXLfoA1yewWUeSdqqtAhvRMC2scwYt62xHnHVJCqpac53uZ4lO48CteZNw2W3gwdperPNUdkVni3UP06w+0DkHNIqfiph8ikjb+fpiSy6THzYMeEz1Gs3SyaPWH5RYJ9VlCWuaQ8cQXpBVvQB/Pi90cDkIfwKY4uCHzZumIkr8b4YvxMkZsIwYzHAcQcAAAA=";var Ai=hu(),Ao=document.createElement("canvas"),__=Ao.getContext("2d"),Eo=document.createElement("canvas"),v_=Eo.getContext("2d"),Co=document.createElement("canvas"),Rn=Co.getContext("2d"),tn=0,je=0,Zn=1;Ti.forEach((n,t)=>n.end=n.end||(Ti[t+1]?Ti[t+1].at:yh));var Ju=(n,t,e,i,s,r=1.03)=>{for(let a=0;a<s;a++){n.globalAlpha=1/(a+1);let o=a/(s-1)-.5;n.drawImage(t,-(r-1)/2*tn+e*o*Zn,-(r-1)/2*je+i*o*Zn,tn*r,je*r)}n.globalAlpha=1},$u={day:["rgba(255,240,200,.05)","rgba(28,24,80,.24)"],rain:["rgba(235,232,225,.04)","rgba(26,22,50,.26)"],dusk:["rgba(255,235,200,.04)","rgba(30,24,54,.26)"],gold:["rgba(255,226,180,.03)","rgba(48,22,56,.28)"]};function x_(n){n=Xt(n,0,yh-1e-4);let t=Ti.findLast(f=>n>=f.at-1e-6),e=n-t.at,i=v_;i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation="source-over",i.filter="none",i.fillStyle="#10101c",i.fillRect(0,0,tn,je);let s=t.shake?t.shake(e):0,r=s*(Math.sin(n*91)+Math.sin(n*57+1))*.5,a=s*(Math.sin(n*77+2)+Math.sin(n*49))*.5;if(qe.m=t.w=="day"?1.35:1.9,t.env){let f=t.env(e);t.pre?t.pre(Ai,e):Ai.board(ii.slice(0,4),null,"f4"),Ai.set({w:t.w,t:n,...f}),Ai.look(f.p,f.l,f.f,f.r||0);let u=Ai.render(),d=(t.bb?t.bb(e):0)*Zn,g=t.smear?t.smear(e):[0,0];if(Math.abs(g[0])+Math.abs(g[1])>6)Ju(i,u,g[0]*2,g[1]*2,22,1.12);else{let _=1+d*.006+Math.abs(s)*.0016;i.filter=d>.2?`blur(${d}px)`:"none",i.drawImage(u,-(_-1)/2*tn+r*Zn,-(_-1)/2*je+a*Zn,tn*_,je*_),i.filter="none"}t.dim&&(i.fillStyle=`rgba(14,14,44,${t.dim})`,i.fillRect(0,0,tn,je))}if(i.save(),i.scale(Zn,Zn),i.translate(r,a),t.shafts){i.save(),i.globalCompositeOperation="screen";for(let f=0;f<4;f++){let u=-300+f*520+40*Math.sin(n*.4+f),d=90+120*X(f,3),g=i.createLinearGradient(u,0,u+500,1e3);g.addColorStop(0,`rgba(255,250,225,${.24*t.shafts})`),g.addColorStop(.8,"rgba(255,250,225,0)"),i.fillStyle=g,i.beginPath(),i.moveTo(u,-20),i.lineTo(u+d,-20),i.lineTo(u+d*2.6+700,1100),i.lineTo(u+520,1100),i.fill()}i.restore()}if(t.top){let f=i.createRadialGradient(1050,-160,60,1050,-160,1150);f.addColorStop(0,`rgba(255,250,228,${.95*t.top})`),f.addColorStop(.45,`rgba(255,250,232,${.42*t.top})`),f.addColorStop(1,"rgba(255,250,232,0)"),i.fillStyle=f,i.fillRect(-60,-60,2040,1200)}if(t.go(i,e,n,Ai),t.drops)for(let f=0;f<t.drops*.7;f++){let u=X(f,t.at)*1920,d=(X(f,t.at+1)*1080+e*430*(.6+X(f,4)*.7))%1120-20,g=2+X(f,5)*5;le(i,{p:at([[u,d-g*2,1],[u+g*.8,d+g*.2],[u,d+g],[u-g*.8,d+g*.2]]),f:"#f3f2f8",s:"#aaa6ca",sw:g*.5,lw:1.7})}if(i.restore(),t.fg){Rn.setTransform(1,0,0,1,0,0),Rn.clearRect(0,0,tn,je),Rn.save(),Rn.scale(Zn,Zn),Rn.translate(r*1.5,a*1.5),t.fg(Rn,e,n,Ai),Rn.restore();let f=(t.fgb||0)*Zn;i.filter=f>.2?`blur(${f}px)`:"none",i.drawImage(Co,0,0),i.filter="none"}let o=__;o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.globalAlpha=1;let l=t.after&&t.after(e);if(l?Ju(o,Eo,l[0],l[1],l[2]*2,1.08):o.drawImage(Eo,0,0),!t.flash){let f=$u[t.w]||$u.day;o.globalCompositeOperation="soft-light",o.fillStyle=f[0].replace(/[\d.]+\)$/,d=>parseFloat(d)*4+")"),o.fillRect(0,0,tn,je),o.globalCompositeOperation="multiply";let u=o.createRadialGradient(tn/2,je*.48,je*.52,tn/2,je/2,je*1.08);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(1,f[1]),o.fillStyle=u,o.fillRect(0,0,tn,je),o.globalCompositeOperation="source-over"}let c=Zu[t.n];if(c){let f=Math.max(c[1],c[2],c[3]);Rn.setTransform(1,0,0,1,0,0),Rn.globalCompositeOperation="copy",Rn.filter=`saturate(${c[0]}) brightness(${f})`,Rn.drawImage(Ao,0,0),Rn.filter="none",Rn.globalCompositeOperation="source-over",o.globalCompositeOperation="copy",o.drawImage(Co,0,0),o.globalCompositeOperation="multiply",o.fillStyle=`rgb(${c[1]/f*255|0},${c[2]/f*255|0},${c[3]/f*255|0})`,o.fillRect(0,0,tn,je),o.globalCompositeOperation="source-over"}let h=t.wash?t.wash(e):0;return h>0&&(o.fillStyle=`rgba(255,250,228,${h})`,o.fillRect(0,0,tn,je)),Ao}window.film={frames:1812,info:()=>Ti.map((n,t)=>[t,n.n,n.at,+(n.end-n.at).toFixed(3)]),size(n,t){tn=Math.round(n*t/2)*2,je=Math.round(tn*9/32)*2,Zn=tn/1920;for(let e of[Ao,Eo,Co])e.width=tn,e.height=je;Ai.size(tn,je)},draw:x_};window.ready=(async()=>{let n=new FontFace("Montserrat",`url(${Ku})`,{weight:"800"});await n.load(),document.fonts.add(n),Ai.crowdSprites(qu)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
