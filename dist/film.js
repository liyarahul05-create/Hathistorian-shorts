(()=>{var Sf=0,uc=1,wf=2;var _h=1,Tf=2,Yn=3,_i=0,qe=1,Ve=2,mi=0,cs=1,dc=2,pc=3,mc=4,Ef=5,Ii=100,Af=101,Cf=102,Rf=103,Pf=104,If=200,Lf=201,Df=202,Uf=203,ro=204,ao=205,Nf=206,Ff=207,Of=208,Bf=209,kf=210,zf=211,Vf=212,Hf=213,Gf=214,oo=0,lo=1,co=2,ds=3,ho=4,fo=5,uo=6,po=7,vh=0,Wf=1,Xf=2,gi=0,qf=1,Yf=2,Zf=3,Kf=4,$f=5,Jf=6,Qf=7;var xh=300,ps=301,ms=302,mo=303,go=304,ha=306,Xs=1e3,Ui=1001,_o=1002,Sn=1003,jf=1004;var pr=1005;var Un=1006,Ea=1007;var Kn=1008;var wn=1009,yh=1010,bh=1011,qs=1012,Cl=1013,jn=1014,$n=1015,er=1016,Rl=1017,Pl=1018,gs=1020,Mh=35902,Sh=1021,wh=1022,Mn=1023,Th=1024,Eh=1025,hs=1026,_s=1027,Ah=1028,Il=1029,Ch=1030,Ll=1031;var Dl=1033,kr=33776,zr=33777,Vr=33778,Hr=33779,vo=35840,xo=35841,yo=35842,bo=35843,Mo=36196,So=37492,wo=37496,To=37808,Eo=37809,Ao=37810,Co=37811,Ro=37812,Po=37813,Io=37814,Lo=37815,Do=37816,Uo=37817,No=37818,Fo=37819,Oo=37820,Bo=37821,Gr=36492,ko=36494,zo=36495,Rh=36283,Vo=36284,Ho=36285,Go=36286;var Wr=2300,Wo=2301,Aa=2302,gc=2400,_c=2401,vc=2402;var tu=3200,eu=3201;var nu=0,iu=1,Dn="",fn="srgb",yi="srgb-linear",fa="linear",_e="srgb";var Yi=7680;var xc=519,su=512,ru=513,au=514,Ph=515,ou=516,lu=517,cu=518,hu=519,yc=35044;var bc="300 es",Jn=2e3,Xr=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ca=Math.PI/180,Xo=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function fu(n,t){return(n%t+t)%t}function Ra(n,t,e){return(1-e)*n+e*t}function Us(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],y=s[1],x=s[4],v=s[7],I=s[2],T=s[5],A=s[8];return r[0]=a*_+o*y+l*I,r[3]=a*g+o*x+l*T,r[6]=a*p+o*v+l*A,r[1]=c*_+h*y+f*I,r[4]=c*g+h*x+f*T,r[7]=c*p+h*v+f*A,r[2]=u*_+d*y+m*I,r[5]=u*g+d*x+m*T,r[8]=u*p+d*v+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new jt;function Ih(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uu(){let n=qr("canvas");return n.style.display="block",n}var Mc={};function ks(n){n in Mc||(Mc[n]=!0,console.warn(n))}function du(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function pu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mu(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(n.r=fs(n.r),n.g=fs(n.g),n.b=fs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Dn?fa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sc=[.64,.33,.3,.6,.15,.06],wc=[.2126,.7152,.0722],Tc=[.3127,.329],Ec=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[yi]:{primaries:Sc,whitePoint:Tc,transfer:fa,toXYZ:Ec,fromXYZ:Ac,luminanceCoefficients:wc,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:Sc,whitePoint:Tc,transfer:_e,toXYZ:Ec,fromXYZ:Ac,luminanceCoefficients:wc,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var Zi,qo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=qr("canvas")),Zi.width=t.width,Zi.height=t.height;let i=Zi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gu=0,Yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _u=0,an=class n extends vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=Un,a=Kn,o=Mn,l=wn,c=n.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=ws(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=xh;an.DEFAULT_ANISOTROPY=1;var Ae=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(d+1)/2,I=(p+1)/2,T=(h+u)/4,A=(f+_)/4,P=(m+g)/4;return x>v&&x>I?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=A/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=A/r,s=P/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends vi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Yo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zr=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(f!==_||l!==u||c!==d||h!==m){let g=1-o,p=l*u+c*d+h*m+f*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let I=Math.sqrt(x),T=Math.atan2(I,p*y);g=Math.sin(g*T)/I,o=Math.sin(o*T)/I}let v=o*y;if(l=l*g+u*v,c=c*g+d*v,h=h*g+m*v,f=f*g+_*v,g===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new O,Cc=new xi,Ni=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mr.copy(i.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),gr.subVectors(this.max,Ns),Ki.subVectors(t.a,Ns),$i.subVectors(t.b,Ns),Ji.subVectors(t.c,Ns),ci.subVectors($i,Ki),hi.subVectors(Ji,$i),wi.subVectors(Ki,Ji);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-wi.z,wi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,wi.z,0,-wi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-wi.y,wi.x,0];return!Da(e,Ki,$i,Ji,gr)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Ki,$i,Ji,gr))?!1:(_r.crossVectors(ci,hi),e=[_r.x,_r.y,_r.z],Da(e,Ki,$i,Ji,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new O,new O,new O,new O,new O,new O,new O,new O],xn=new O,mr=new Ni,Ki=new O,$i=new O,Ji=new O,ci=new O,hi=new O,wi=new O,Ns=new O,gr=new O,_r=new O,Ti=new O;function Da(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ti.fromArray(n,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vu=new Ni,Fs=new O,Ua=new O,Ys=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Ua)),this.expandByPoint(Fs.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new O,Na=new O,vr=new O,fi=new O,Fa=new O,xr=new O,Oa=new O,Ko=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Na.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Na);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vr),o=fi.dot(this.direction),l=-fi.dot(vr),c=fi.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Na).addScaledVector(vr,u),d}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,i,s,r){Fa.subVectors(e,t),xr.subVectors(i,t),Oa.crossVectors(Fa,xr);let a=this.direction.dot(Oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,t);let l=o*this.direction.dot(xr.crossVectors(fi,xr));if(l<0)return null;let c=o*this.direction.dot(Fa.cross(fi));if(c<0||l+c>a)return null;let h=-o*fi.dot(Oa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class n{constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,m,_,g)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u+_*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xu,t,yu)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ui.crossVectors(i,sn),ui.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ui.crossVectors(i,sn)),ui.normalize(),yr.crossVectors(sn,ui),s[0]=ui.x,s[4]=yr.x,s[8]=sn.x,s[1]=ui.y,s[5]=yr.y,s[9]=sn.y,s[2]=ui.z,s[6]=yr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],y=i[3],x=i[7],v=i[11],I=i[15],T=s[0],A=s[4],P=s[8],w=s[12],M=s[1],C=s[5],V=s[9],k=s[13],K=s[2],it=s[6],j=s[10],ct=s[14],J=s[3],mt=s[7],Mt=s[11],Rt=s[15];return r[0]=a*T+o*M+l*K+c*J,r[4]=a*A+o*C+l*it+c*mt,r[8]=a*P+o*V+l*j+c*Mt,r[12]=a*w+o*k+l*ct+c*Rt,r[1]=h*T+f*M+u*K+d*J,r[5]=h*A+f*C+u*it+d*mt,r[9]=h*P+f*V+u*j+d*Mt,r[13]=h*w+f*k+u*ct+d*Rt,r[2]=m*T+_*M+g*K+p*J,r[6]=m*A+_*C+g*it+p*mt,r[10]=m*P+_*V+g*j+p*Mt,r[14]=m*w+_*k+g*ct+p*Rt,r[3]=y*T+x*M+v*K+I*J,r[7]=y*A+x*C+v*it+I*mt,r[11]=y*P+x*V+v*j+I*Mt,r[15]=y*w+x*k+v*ct+I*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*d-i*l*d)+_*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+g*(+e*c*f-e*o*d-r*a*f+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=f*g*c-_*u*c+_*l*d-o*g*d-f*l*p+o*u*p,x=m*u*c-h*g*c-m*l*d+a*g*d+h*l*p-a*u*p,v=h*_*c-m*f*c+m*o*d-a*_*d-h*o*p+a*f*p,I=m*f*l-h*_*l-m*o*u+a*_*u+h*o*g-a*f*g,T=e*y+i*x+s*v+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=y*A,t[1]=(_*u*r-f*g*r-_*s*d+i*g*d+f*s*p-i*u*p)*A,t[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*p+i*l*p)*A,t[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*d-i*l*d)*A,t[4]=x*A,t[5]=(h*g*r-m*u*r+m*s*d-e*g*d-h*s*p+e*u*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*A,t[8]=v*A,t[9]=(m*f*r-h*_*r-m*i*d+e*_*d+h*i*p-e*f*p)*A,t[10]=(a*_*r-m*o*r+m*i*c-e*_*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*f*r-h*i*c+e*f*c+a*i*d-e*o*d)*A,t[12]=I*A,t[13]=(h*_*s-m*f*s+m*i*u-e*_*u-h*i*g+e*f*g)*A,t[14]=(m*o*s-a*_*s-m*i*l+e*_*l+a*i*g-e*o*g)*A,t[15]=(a*f*s-h*o*s+h*i*l-e*f*l-a*i*u+e*o*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,_=a*h,g=a*f,p=o*f,y=l*c,x=l*h,v=l*f,I=i.x,T=i.y,A=i.z;return s[0]=(1-(_+p))*I,s[1]=(d+v)*I,s[2]=(m-x)*I,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(u+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+x)*A,s[9]=(g-y)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),a=Qi.set(s[4],s[5],s[6]).length(),o=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let c=1/r,h=1/a,f=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,e.setFromRotationMatrix(yn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Jn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,m;if(o===Jn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Xr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Jn){let l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(a-r),u=(e+t)*c,d=(i+s)*h,m,_;if(o===Jn)m=(a+r)*f,_=-2*f;else if(o===Xr)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qi=new O,yn=new Le,xu=new O(0,0,0),yu=new O(1,1,1),ui=new O,yr=new O,sn=new O,Rc=new Le,Pc=new xi,ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bu=0,Ic=new O,ji=new xi,Wn=new Le,br=new O,Os=new O,Mu=new O,Su=new xi,Lc=new O(1,0,0),Dc=new O(0,1,0),Uc=new O(0,0,1),Nc={type:"added"},wu={type:"removed"},ts={type:"childadded",child:null},Ba={type:"childremoved",child:null},Tn=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new ti,i=new xi,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new jt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Ic.copy(t).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?br.copy(t):br.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Os,br,this.up):Wn.lookAt(br,Os,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Wn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wu),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Tn.DEFAULT_UP=new O(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new O,Xn=new O,ka=new O,qn=new O,es=new O,ns=new O,Fc=new O,za=new O,Va=new O,Ha=new O,Ga=new Ae,Wa=new Ae,Xa=new Ae,Li=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bn.subVectors(s,e),Xn.subVectors(i,e),ka.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Xn),l=bn.dot(ka),c=Xn.dot(Xn),h=Xn.dot(ka),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ga.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ga.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,i),Xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(t,e,i,s){return bn.subVectors(i,e),Xn.subVectors(t,e),bn.cross(Xn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,i),ns.subVectors(r,i),za.subVectors(t,i);let l=es.dot(za),c=ns.dot(za);if(l<=0&&c<=0)return e.copy(i);Va.subVectors(t,s);let h=es.dot(Va),f=ns.dot(Va);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(es,a);Ha.subVectors(t,r);let d=es.dot(Ha),m=ns.dot(Ha);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ns,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Fc.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Fc,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function qa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=fu(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=qa(a,r,t+1/3),this.g=qa(a,r,t),this.b=qa(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let i=Lh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return se.fromWorkingColorSpace(We.copy(this),t),Math.round(Xe(We.r*255,0,255))*65536+Math.round(Xe(We.g*255,0,255))*256+Math.round(Xe(We.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(We.copy(this),e);let i=We.r,s=We.g,r=We.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=fn){se.fromWorkingColorSpace(We.copy(this),t);let e=We.r,i=We.g,s=We.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Mr);let i=Ra(di.h,Mr.h,e),s=Ra(di.s,Mr.s,e),r=Ra(di.l,Mr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new le;le.NAMES=Lh;var Tu=0,vs=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ws(),this.name="",this.blending=cs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ao,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ro&&(i.blendSrc=this.blendSrc),this.blendDst!==ao&&(i.blendDst=this.blendDst),this.blendEquation!==Ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ye=class extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new O,Sr=new Nt,un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yc,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Us(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}};var $r=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jr=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Eu=0,hn=new Le,Ya=new Tn,is=new O,rn=new Ni,Bs=new Ni,Fe=new O,tn=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ih(t)?Jr:$r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,i){return hn.makeTranslation(t,e,i),this.applyMatrix4(hn),this}scale(t,e,i){return hn.makeScale(t,e,i),this.applyMatrix4(hn),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(rn.min,Bs.min),rn.expandByPoint(Fe),Fe.addVectors(rn.max,Bs.max),rn.expandByPoint(Fe)):(rn.expandByPoint(Bs.min),rn.expandByPoint(Bs.max))}rn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Fe.add(is)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new O,l[P]=new O;let c=new O,h=new O,f=new O,u=new Nt,d=new Nt,m=new Nt,_=new O,g=new O;function p(P,w,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),o[P].add(_),o[w].add(_),o[M].add(_),l[P].add(g),l[w].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){let M=y[P],C=M.start,V=M.count;for(let k=C,K=C+V;k<K;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let x=new O,v=new O,I=new O,T=new O;function A(P){I.fromBufferAttribute(s,P),T.copy(I);let w=o[P];x.copy(w),x.sub(I.multiplyScalar(I.dot(w))).normalize(),v.crossVectors(T,w);let C=v.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,C)}for(let P=0,w=y.length;P<w;++P){let M=y[P],C=M.start,V=M.count;for(let k=C,K=C+V;k<K;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new un(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oc=new Le,Ei=new Ko,wr=new Ys,Bc=new O,Tr=new O,Er=new O,Ar=new O,Za=new O,Cr=new O,kc=new O,Rr=new O,Te=class extends Tn{constructor(t=new tn,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Za.fromBufferAttribute(f,t),a?Cr.addScaledVector(Za,h):Cr.addScaledVector(Za.sub(e),h))}e.add(Cr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(wr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(wr,Bc)===null||Ei.origin.distanceToSquared(Bc)>(t.far-t.near)**2))&&(Oc.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Oc),!(i.boundingBox!==null&&Ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,I=x;v<I;v+=3){let T=o.getX(v),A=o.getX(v+1),P=o.getX(v+2);s=Pr(this,p,t,i,c,h,f,T,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let y=o.getX(g),x=o.getX(g+1),v=o.getX(g+2);s=Pr(this,a,t,i,c,h,f,y,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,I=x;v<I;v+=3){let T=v,A=v+1,P=v+2;s=Pr(this,p,t,i,c,h,f,T,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let y=g,x=g+1,v=g+2;s=Pr(this,a,t,i,c,h,f,y,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Au(n,t,e,i,s,r,a,o){let l;if(t.side===qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===_i,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rr);return c<e.near||c>e.far?null:{distance:c,point:Rr.clone(),object:n}}function Pr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Tr),n.getVertexPosition(l,Er),n.getVertexPosition(c,Ar);let h=Au(n,t,e,i,Tr,Er,Ar,kc);if(h){let f=new O;Li.getBarycoord(kc,Tr,Er,Ar,f),s&&(h.uv=Li.getInterpolatedAttribute(s,o,l,c,f,new Nt)),r&&(h.uv1=Li.getInterpolatedAttribute(r,o,l,c,f,new Nt)),a&&(h.normal=Li.getInterpolatedAttribute(a,o,l,c,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Li.getNormal(Tr,Er,Ar,u.normal),h.face=u,h.barycoord=f}return h}var Se=class n extends tn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function m(_,g,p,y,x,v,I,T,A,P,w){let M=v/A,C=I/P,V=v/2,k=I/2,K=T/2,it=A+1,j=P+1,ct=0,J=0,mt=new O;for(let Mt=0;Mt<j;Mt++){let Rt=Mt*C-k;for(let pt=0;pt<it;pt++){let zt=pt*M-V;mt[_]=zt*y,mt[g]=Rt*x,mt[p]=K,c.push(mt.x,mt.y,mt.z),mt[_]=0,mt[g]=0,mt[p]=T>0?1:-1,h.push(mt.x,mt.y,mt.z),f.push(pt/A),f.push(1-Mt/P),ct+=1}}for(let Mt=0;Mt<P;Mt++)for(let Rt=0;Rt<A;Rt++){let pt=u+Rt+it*Mt,zt=u+Rt+it*(Mt+1),Y=u+(Rt+1)+it*(Mt+1),ht=u+(Rt+1)+it*Mt;l.push(pt,zt,ht),l.push(zt,Y,ht),J+=6}o.addGroup(d,J,w),d+=J,u+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Cu(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Ru={clone:xs,merge:Ke},Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Cu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ys=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new O,zc=new Nt,Vc=new Nt,$e=class extends ys{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Vc),e.subVectors(Vc,zc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,$o=class extends Tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new $e(ss,rs,t,e);r.layers=this.layers,this.add(r);let a=new $e(ss,rs,t,e);a.layers=this.layers,this.add(a);let o=new $e(ss,rs,t,e);o.layers=this.layers,this.add(o);let l=new $e(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new $e(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Qr=class extends an{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jo=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:mi});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=Un),new $o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ka=new O,Lu=new O,Du=new jt,Zn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ka.subVectors(i,e).cross(Lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ka),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Du.getNormalMatrix(t),s=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Ys,Ir=new O,jr=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],_=s[10],g=s[11],p=s[12],y=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,u-c,g-d,v-p).normalize(),i[1].setComponents(l+r,u+c,g+d,v+p).normalize(),i[2].setComponents(l+a,u+h,g+m,v+y).normalize(),i[3].setComponents(l-a,u-h,g-m,v-y).normalize(),i[4].setComponents(l-o,u-f,g-_,v-x).normalize(),e===Jn)i[5].setComponents(l+o,u+f,g+_,v+x).normalize();else if(e===Xr)i[5].setComponents(o,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ir.x=s.normal.x>0?t.max.x:t.min.x,Ir.y=s.normal.y>0?t.max.y:t.min.y,Ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Uu(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Je=class n extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let y=p*u-a;for(let x=0;x<c;x++){let v=x*f-r;m.push(v,-y,0),_.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let x=y+c*p,v=y+c*(p+1),I=y+1+c*(p+1),T=y+1+c*p;d.push(x,v,T),d.push(v,I,T)}this.setIndex(d),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fu=`#ifdef USE_ALPHAHASH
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
#endif`,Ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vu=`#ifdef USE_AOMAP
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
#endif`,Hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gu=`#ifdef USE_BATCHING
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
#endif`,Wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ku=`#ifdef USE_BUMPMAP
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sd=`#define PI 3.141592653589793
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
} // validated`,rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ad=`vec3 transformedNormal = objectNormal;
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
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Md=`#ifdef USE_GRADIENTMAP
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
}`,Sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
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
#endif`,Dd=`struct PhysicalMaterial {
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
}`,Ud=`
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
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Od=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wd=`#if defined( USE_POINTS_UV )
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
#endif`,Xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`#ifdef USE_MORPHTARGETS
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
#endif`,Jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Up=`varying vec2 vUv;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Hp=`#define DISTANCE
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
}`,Gp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,$p=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,o0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,f0=`uniform vec3 color;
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
}`,ee={alphahash_fragment:Nu,alphahash_pars_fragment:Fu,alphamap_fragment:Ou,alphamap_pars_fragment:Bu,alphatest_fragment:ku,alphatest_pars_fragment:zu,aomap_fragment:Vu,aomap_pars_fragment:Hu,batching_pars_vertex:Gu,batching_vertex:Wu,begin_vertex:Xu,beginnormal_vertex:qu,bsdfs:Yu,iridescence_fragment:Zu,bumpmap_pars_fragment:Ku,clipping_planes_fragment:$u,clipping_planes_pars_fragment:Ju,clipping_planes_pars_vertex:Qu,clipping_planes_vertex:ju,color_fragment:td,color_pars_fragment:ed,color_pars_vertex:nd,color_vertex:id,common:sd,cube_uv_reflection_fragment:rd,defaultnormal_vertex:ad,displacementmap_pars_vertex:od,displacementmap_vertex:ld,emissivemap_fragment:cd,emissivemap_pars_fragment:hd,colorspace_fragment:fd,colorspace_pars_fragment:ud,envmap_fragment:dd,envmap_common_pars_fragment:pd,envmap_pars_fragment:md,envmap_pars_vertex:gd,envmap_physical_pars_fragment:Ad,envmap_vertex:_d,fog_vertex:vd,fog_pars_vertex:xd,fog_fragment:yd,fog_pars_fragment:bd,gradientmap_pars_fragment:Md,lightmap_pars_fragment:Sd,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Td,lights_pars_begin:Ed,lights_toon_fragment:Cd,lights_toon_pars_fragment:Rd,lights_phong_fragment:Pd,lights_phong_pars_fragment:Id,lights_physical_fragment:Ld,lights_physical_pars_fragment:Dd,lights_fragment_begin:Ud,lights_fragment_maps:Nd,lights_fragment_end:Fd,logdepthbuf_fragment:Od,logdepthbuf_pars_fragment:Bd,logdepthbuf_pars_vertex:kd,logdepthbuf_vertex:zd,map_fragment:Vd,map_pars_fragment:Hd,map_particle_fragment:Gd,map_particle_pars_fragment:Wd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:qd,morphinstance_vertex:Yd,morphcolor_vertex:Zd,morphnormal_vertex:Kd,morphtarget_pars_vertex:$d,morphtarget_vertex:Jd,normal_fragment_begin:Qd,normal_fragment_maps:jd,normal_pars_fragment:tp,normal_pars_vertex:ep,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:rp,clearcoat_pars_fragment:ap,iridescence_pars_fragment:op,opaque_fragment:lp,packing:cp,premultiplied_alpha_fragment:hp,project_vertex:fp,dithering_fragment:up,dithering_pars_fragment:dp,roughnessmap_fragment:pp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:_p,shadowmap_vertex:vp,shadowmask_pars_fragment:xp,skinbase_vertex:yp,skinning_pars_vertex:bp,skinning_vertex:Mp,skinnormal_vertex:Sp,specularmap_fragment:wp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Ap,transmission_fragment:Cp,transmission_pars_fragment:Rp,uv_pars_fragment:Pp,uv_pars_vertex:Ip,uv_vertex:Lp,worldpos_vertex:Dp,background_vert:Up,background_frag:Np,backgroundCube_vert:Fp,backgroundCube_frag:Op,cube_vert:Bp,cube_frag:kp,depth_vert:zp,depth_frag:Vp,distanceRGBA_vert:Hp,distanceRGBA_frag:Gp,equirect_vert:Wp,equirect_frag:Xp,linedashed_vert:qp,linedashed_frag:Yp,meshbasic_vert:Zp,meshbasic_frag:Kp,meshlambert_vert:$p,meshlambert_frag:Jp,meshmatcap_vert:Qp,meshmatcap_frag:jp,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:f0,sprite_vert:u0,sprite_frag:d0},_t={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Ln={basic:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new le(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ke([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ke([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new le(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ke([_t.points,_t.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ke([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ke([_t.common,_t.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ke([_t.sprite,_t.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Ke([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Ke([_t.lights,_t.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ln.physical={uniforms:Ke([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Lr={r:0,b:0,g:0},Ci=new ti,p0=new Le;function m0(n,t,e,i,s,r,a){let o=new le(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1,v=m(y);v===null?p(o,l):v&&v.isColor&&(p(v,1),x=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,x){let v=m(x);v&&(v.isCubeTexture||v.mapping===ha)?(h===void 0&&(h=new Te(new Se(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:xs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(x.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(Ci)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==_e,(f!==v||u!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Te(new Je(2,2),new on({name:"BackgroundMaterial",uniforms:xs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Lr,Dh(n)),i.buffers.color.setClear(Lr.r,Lr.g,Lr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:g}}function g0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,C,V,k,K){let it=!1,j=f(k,V,C);r!==j&&(r=j,c(r.object)),it=d(M,k,V,K),it&&m(M,k,V,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,v(M,C,V,k),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,C,V){let k=V.wireframe===!0,K=i[M.id];K===void 0&&(K={},i[M.id]=K);let it=K[C.id];it===void 0&&(it={},K[C.id]=it);let j=it[k];return j===void 0&&(j=u(l()),it[k]=j),j}function u(M){let C=[],V=[],k=[];for(let K=0;K<e;K++)C[K]=0,V[K]=0,k[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,C,V,k){let K=r.attributes,it=C.attributes,j=0,ct=V.getAttributes();for(let J in ct)if(ct[J].location>=0){let Mt=K[J],Rt=it[J];if(Rt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Rt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Rt=M.instanceColor)),Mt===void 0||Mt.attribute!==Rt||Rt&&Mt.data!==Rt.data)return!0;j++}return r.attributesNum!==j||r.index!==k}function m(M,C,V,k){let K={},it=C.attributes,j=0,ct=V.getAttributes();for(let J in ct)if(ct[J].location>=0){let Mt=it[J];Mt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor));let Rt={};Rt.attribute=Mt,Mt&&Mt.data&&(Rt.data=Mt.data),K[J]=Rt,j++}r.attributes=K,r.attributesNum=j,r.index=k}function _(){let M=r.newAttributes;for(let C=0,V=M.length;C<V;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let V=r.newAttributes,k=r.enabledAttributes,K=r.attributeDivisors;V[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),K[M]!==C&&(n.vertexAttribDivisor(M,C),K[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let V=0,k=C.length;V<k;V++)C[V]!==M[V]&&(n.disableVertexAttribArray(V),C[V]=0)}function x(M,C,V,k,K,it,j){j===!0?n.vertexAttribIPointer(M,C,V,K,it):n.vertexAttribPointer(M,C,V,k,K,it)}function v(M,C,V,k){_();let K=k.attributes,it=V.getAttributes(),j=C.defaultAttributeValues;for(let ct in it){let J=it[ct];if(J.location>=0){let mt=K[ct];if(mt===void 0&&(ct==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),ct==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),mt!==void 0){let Mt=mt.normalized,Rt=mt.itemSize,pt=t.get(mt);if(pt===void 0)continue;let zt=pt.buffer,Y=pt.type,ht=pt.bytesPerElement,Tt=Y===n.INT||Y===n.UNSIGNED_INT||mt.gpuType===Cl;if(mt.isInterleavedBufferAttribute){let lt=mt.data,L=lt.stride,U=mt.offset;if(lt.isInstancedInterleavedBuffer){for(let ot=0;ot<J.locationSize;ot++)p(J.location+ot,lt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ot=0;ot<J.locationSize;ot++)g(J.location+ot);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let ot=0;ot<J.locationSize;ot++)x(J.location+ot,Rt/J.locationSize,Y,Mt,L*ht,(U+Rt/J.locationSize*ot)*ht,Tt)}else{if(mt.isInstancedBufferAttribute){for(let lt=0;lt<J.locationSize;lt++)p(J.location+lt,mt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let lt=0;lt<J.locationSize;lt++)g(J.location+lt);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let lt=0;lt<J.locationSize;lt++)x(J.location+lt,Rt/J.locationSize,Y,Mt,Rt*ht,Rt/J.locationSize*lt*ht,Tt)}}else if(j!==void 0){let Mt=j[ct];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(J.location,Mt);break;case 3:n.vertexAttrib3fv(J.location,Mt);break;case 4:n.vertexAttrib4fv(J.location,Mt);break;default:n.vertexAttrib1fv(J.location,Mt)}}}}y()}function I(){P();for(let M in i){let C=i[M];for(let V in C){let k=C[V];for(let K in k)h(k[K].object),delete k[K];delete C[V]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let V in C){let k=C[V];for(let K in k)h(k[K].object),delete k[K];delete C[V]}delete i[M.id]}function A(M){for(let C in i){let V=i[C];if(V[M.id]===void 0)continue;let k=V[M.id];for(let K in k)h(k[K].object),delete k[K];delete V[M.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function _0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*u[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function v0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Mn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==wn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$n&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:I,maxSamples:T}}function x0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Zn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,x=y*4,v=p.clippingState||null;l.value=v,v=h(m,u,x,d);for(let I=0;I!==x;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function y0(n){let t=new WeakMap;function e(a,o){return o===mo?a.mapping=ps:o===go&&(a.mapping=ms),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===mo||o===go)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jo(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Qo=class extends ys{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},os=4,Hc=[.125,.215,.35,.446,.526,.582],Di=20,$a=new Qo,Gc=new le,Ja=null,Qa=0,ja=0,to=!1,Pi=(1+Math.sqrt(5))/2,as=1/Pi,Wc=[new O(-Pi,as,0),new O(Pi,as,0),new O(-as,0,Pi),new O(as,0,Pi),new O(0,Pi,-as),new O(0,Pi,as),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,Qa,ja),this._renderer.xr.enabled=to,t.scissorTest=!1,Dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:er,format:Mn,colorSpace:yi,depthBuffer:!1},s=Xc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(r)),this._blurMaterial=M0(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,i,s){let o=new $e(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Gc),h.toneMapping=gi,h.autoClear=!1;let d=new Ye({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new Te(new Se,d),_=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(Gc),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let x=this._cubeSize;Dr(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Dr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,$a)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wc[(s-r-1)%Wc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Te(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Di-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Di;g>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Di}`);let p=[],y=0;for(let A=0;A<Di;++A){let P=A/_,w=Math.exp(-P*P/2);p.push(w),A===0?y+=w:A<g&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;let v=this._sizeLods[s],I=3*v*(s>x-os?s-x+os:0),T=4*(this._cubeSize-v);Dr(e,I,T,3*v,2*v),l.setRenderTarget(e),l.render(f,$a)}};function b0(n){let t=[],e=[],i=[],s=n,r=n-os+1+Hc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-os?l=Hc[a-n+os-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*d),x=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(w,_*m*T),x.set(u,g*m*T);let M=[T,T,T,T,T,T];v.set(M,p*m*T)}let I=new tn;I.setAttribute("position",new un(y,_)),I.setAttribute("uv",new un(x,g)),I.setAttribute("faceIndex",new un(v,p)),t.push(I),s>os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xc(n,t,e){let i=new dn(n,t,e);return i.texture.mapping=ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function M0(n,t,e){let i=new Float32Array(Di),s=new O(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function qc(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Yc(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function S0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===mo||l===go,h=l===ps||l===ms;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ta(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ta(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function w0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function T0(n,t,e,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],n.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,m=f.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let x=0,v=y.length;x<v;x+=3){let I=y[x+0],T=y[x+1],A=y[x+2];u.push(I,T,T,A,A,I)}}else if(m!==void 0){let y=m.array;_=m.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let I=x+0,T=x+1,A=x+2;u.push(I,T,T,A,A,I)}}else return;let g=new(Ih(u)?Jr:$r)(u,1);g.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function E0(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*a,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(u,d,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*_[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function A0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function C0(n,t,e){let i=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let w=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*I*4*f),A=new Zr(T,v,I,f);A.type=$n,A.needsUpdate=!0;let P=x*4;for(let M=0;M<f;M++){let C=g[M],V=p[M],k=y[M],K=v*I*4*M;for(let it=0;it<C.count;it++){let j=it*P;d===!0&&(s.fromBufferAttribute(C,it),T[K+j+0]=s.x,T[K+j+1]=s.y,T[K+j+2]=s.z,T[K+j+3]=0),m===!0&&(s.fromBufferAttribute(V,it),T[K+j+4]=s.x,T[K+j+5]=s.y,T[K+j+6]=s.z,T[K+j+7]=0),_===!0&&(s.fromBufferAttribute(k,it),T[K+j+8]=s.x,T[K+j+9]=s.y,T[K+j+10]=s.z,T[K+j+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Nt(v,I)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function R0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var bs=class extends an{constructor(t,e,i,s,r,a,o,l,c,h=hs){if(h!==hs&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===hs&&(i=jn),i===void 0&&h===_s&&(i=gs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nh=new an,Zc=new bs(1,1),Fh=new Zr,Oh=new Zo,Bh=new Qr,Kc=[],$c=[],Jc=new Float32Array(16),Qc=new Float32Array(9),jc=new Float32Array(4);function Ts(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ua(n,t){let e=$c[t];e===void 0&&(e=new Int32Array(t),$c[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function P0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function D0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function U0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;jc.set(i),n.uniformMatrix2fv(this.addr,!1,jc),Ne(e,i)}}function N0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Qc.set(i),n.uniformMatrix3fv(this.addr,!1,Qc),Ne(e,i)}}function F0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Jc.set(i),n.uniformMatrix4fv(this.addr,!1,Jc),Ne(e,i)}}function O0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function k0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function V0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function X0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zc.compareFunction=Ph,r=Zc):r=Nh,e.setTexture2D(t||r,s)}function q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Oh,s)}function Y0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bh,s)}function Z0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fh,s)}function K0(n){switch(n){case 5126:return P0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return k0;case 35669:case 35673:return z0;case 5125:return V0;case 36294:return H0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return Z0}}function $0(n,t){n.uniform1fv(this.addr,t)}function J0(n,t){let e=Ts(t,this.size,2);n.uniform2fv(this.addr,e)}function Q0(n,t){let e=Ts(t,this.size,3);n.uniform3fv(this.addr,e)}function j0(n,t){let e=Ts(t,this.size,4);n.uniform4fv(this.addr,e)}function tm(n,t){let e=Ts(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function em(n,t){let e=Ts(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function nm(n,t){let e=Ts(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function im(n,t){n.uniform1iv(this.addr,t)}function sm(n,t){n.uniform2iv(this.addr,t)}function rm(n,t){n.uniform3iv(this.addr,t)}function am(n,t){n.uniform4iv(this.addr,t)}function om(n,t){n.uniform1uiv(this.addr,t)}function lm(n,t){n.uniform2uiv(this.addr,t)}function cm(n,t){n.uniform3uiv(this.addr,t)}function hm(n,t){n.uniform4uiv(this.addr,t)}function fm(n,t,e){let i=this.cache,s=t.length,r=ua(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Nh,r[a])}function um(n,t,e){let i=this.cache,s=t.length,r=ua(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Oh,r[a])}function dm(n,t,e){let i=this.cache,s=t.length,r=ua(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Bh,r[a])}function pm(n,t,e){let i=this.cache,s=t.length,r=ua(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fh,r[a])}function mm(n){switch(n){case 5126:return $0;case 35664:return J0;case 35665:return Q0;case 35666:return j0;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return pm}}var jo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=K0(e.type)}},tl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mm(e.type)}},el=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},eo=/(\w+)(\])?(\[|\.)?/g;function th(n,t){n.seq.push(t),n.map[t.id]=t}function gm(n,t,e){let i=n.name,s=i.length;for(eo.lastIndex=0;;){let r=eo.exec(i),a=eo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){th(e,c===void 0?new jo(o,n,t):new tl(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new el(o),th(e,f)),e=f}}}var us=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);gm(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function eh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var _m=37297,vm=0;function xm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nh=new jt;function ym(n){se._getMatrix(nh,se.workingColorSpace,n);let t=`mat3( ${nh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case fa:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ih(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+xm(n.getShaderSource(t),a)}else return s}function bm(n,t){let e=ym(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mm(n,t){let e;switch(t){case qf:e="Linear";break;case Yf:e="Reinhard";break;case Zf:e="Cineon";break;case Kf:e="ACESFilmic";break;case Jf:e="AgX";break;case Qf:e="Neutral";break;case $f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ur=new O;function Sm(){se.getLuminanceCoefficients(Ur);let n=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Tm(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Em(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function zs(n){return n!==""}function sh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(Am,Rm)}var Cm=new Map;function Rm(n,t){let e=ee[t];if(e===void 0){let i=Cm.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}var Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(n){return n.replace(Pm,Im)}function Im(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Lm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Dm(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Um(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function Nm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Wf:t="ENVMAP_BLENDING_MIX";break;case Xf:t="ENVMAP_BLENDING_ADD";break}return t}function Fm(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Om(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Lm(e),c=Dm(e),h=Um(e),f=Nm(e),u=Fm(e),d=wm(e),m=Tm(r),_=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(g=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ee.tonemapping_pars_fragment:"",e.toneMapping!==gi?Mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,bm("linearToOutputTexel",e.outputColorSpace),Sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),a=nl(a),a=sh(a,e),a=rh(a,e),o=nl(o),o=sh(o,e),o=rh(o,e),a=ah(a),o=ah(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+g+a,v=y+p+o,I=eh(s,s.VERTEX_SHADER,x),T=eh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,I),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(I).trim(),K=s.getShaderInfoLog(T).trim(),it=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(it=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,T);else{let ct=ih(s,I,"vertex"),J=ih(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+ct+`
`+J)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||K==="")&&(j=!1);j&&(C.diagnostics={runnable:it,programLog:V,vertexShader:{log:k,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(I),s.deleteShader(T),P=new us(s,_),w=Em(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,_m)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=T,this}var Bm=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sl(t),e.set(t,i)),i}},sl=class{constructor(t){this.id=Bm++,this.code=t,this.usedTimes=0}};function km(n,t,e,i,s,r,a){let o=new Kr,l=new il,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,C,V,k){let K=V.fog,it=k.geometry,j=w.isMeshStandardMaterial?V.environment:null,ct=(w.isMeshStandardMaterial?e:t).get(w.envMap||j),J=ct&&ct.mapping===ha?ct.image.height:null,mt=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Mt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Rt=Mt!==void 0?Mt.length:0,pt=0;it.morphAttributes.position!==void 0&&(pt=1),it.morphAttributes.normal!==void 0&&(pt=2),it.morphAttributes.color!==void 0&&(pt=3);let zt,Y,ht,Tt;if(mt){let me=Ln[mt];zt=me.vertexShader,Y=me.fragmentShader}else zt=w.vertexShader,Y=w.fragmentShader,l.update(w),ht=l.getVertexShaderID(w),Tt=l.getFragmentShaderID(w);let lt=n.getRenderTarget(),L=n.state.buffers.depth.getReversed(),U=k.isInstancedMesh===!0,ot=k.isBatchedMesh===!0,ft=!!w.map,vt=!!w.matcap,gt=!!ct,R=!!w.aoMap,re=!!w.lightMap,$t=!!w.bumpMap,ne=!!w.normalMap,kt=!!w.displacementMap,fe=!!w.emissiveMap,Bt=!!w.metalnessMap,E=!!w.roughnessMap,b=w.anisotropy>0,z=w.clearcoat>0,nt=w.dispersion>0,at=w.iridescence>0,et=w.sheen>0,Ft=w.transmission>0,bt=b&&!!w.anisotropyMap,Ct=z&&!!w.clearcoatMap,oe=z&&!!w.clearcoatNormalMap,ut=z&&!!w.clearcoatRoughnessMap,Pt=at&&!!w.iridescenceMap,Wt=at&&!!w.iridescenceThicknessMap,Xt=et&&!!w.sheenColorMap,It=et&&!!w.sheenRoughnessMap,ae=!!w.specularMap,te=!!w.specularColorMap,xe=!!w.specularIntensityMap,D=Ft&&!!w.transmissionMap,xt=Ft&&!!w.thicknessMap,Q=!!w.gradientMap,rt=!!w.alphaMap,Et=w.alphaTest>0,St=!!w.alphaHash,Jt=!!w.extensions,Re=gi;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Re=n.toneMapping);let He={shaderID:mt,shaderType:w.type,shaderName:w.name,vertexShader:zt,fragmentShader:Y,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:Tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ot,batchingColor:ot&&k._colorsTexture!==null,instancing:U,instancingColor:U&&k.instanceColor!==null,instancingMorph:U&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:yi,alphaToCoverage:!!w.alphaToCoverage,map:ft,matcap:vt,envMap:gt,envMapMode:gt&&ct.mapping,envMapCubeUVHeight:J,aoMap:R,lightMap:re,bumpMap:$t,normalMap:ne,displacementMap:u&&kt,emissiveMap:fe,normalMapObjectSpace:ne&&w.normalMapType===iu,normalMapTangentSpace:ne&&w.normalMapType===nu,metalnessMap:Bt,roughnessMap:E,anisotropy:b,anisotropyMap:bt,clearcoat:z,clearcoatMap:Ct,clearcoatNormalMap:oe,clearcoatRoughnessMap:ut,dispersion:nt,iridescence:at,iridescenceMap:Pt,iridescenceThicknessMap:Wt,sheen:et,sheenColorMap:Xt,sheenRoughnessMap:It,specularMap:ae,specularColorMap:te,specularIntensityMap:xe,transmission:Ft,transmissionMap:D,thicknessMap:xt,gradientMap:Q,opaque:w.transparent===!1&&w.blending===cs&&w.alphaToCoverage===!1,alphaMap:rt,alphaTest:Et,alphaHash:St,combine:w.combine,mapUv:ft&&_(w.map.channel),aoMapUv:R&&_(w.aoMap.channel),lightMapUv:re&&_(w.lightMap.channel),bumpMapUv:$t&&_(w.bumpMap.channel),normalMapUv:ne&&_(w.normalMap.channel),displacementMapUv:kt&&_(w.displacementMap.channel),emissiveMapUv:fe&&_(w.emissiveMap.channel),metalnessMapUv:Bt&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:bt&&_(w.anisotropyMap.channel),clearcoatMapUv:Ct&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(w.sheenRoughnessMap.channel),specularMapUv:ae&&_(w.specularMap.channel),specularColorMapUv:te&&_(w.specularColorMap.channel),specularIntensityMapUv:xe&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:xt&&_(w.thicknessMap.channel),alphaMapUv:rt&&_(w.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(ne||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!it.attributes.uv&&(ft||rt),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:L,skinning:k.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:ft&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:fe&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ve,flipSided:w.side===qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Jt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&w.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let M=m[w.type],C;if(M){let V=Ln[M];C=Ru.clone(V.uniforms)}else C=w.uniforms;return C}function I(w,M){let C;for(let V=0,k=h.length;V<k;V++){let K=h[V];if(K.cacheKey===M){C=K,++C.usedTimes;break}}return C===void 0&&(C=new Om(n,M,w,r),h.push(C)),C}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function zm(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Vm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function lh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ch(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,u,d,m,_,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function o(f,u,d,m,_,g){let p=a(f,u,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,_,g){let p=a(f,u,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Vm),i.length>1&&i.sort(u||lh),s.length>1&&s.sort(u||lh)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Hm(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ch,n.set(i,[a])):s>=r.length?(a=new ch,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Gm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new le};break;case"SpotLight":e={position:new O,direction:new O,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Wm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xm=0;function qm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ym(n){let t=new Gm,e=Wm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Le,a=new Le;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,y=0,x=0,v=0,I=0,T=0,A=0;c.sort(qm);for(let w=0,M=c.length;w<M;w++){let C=c[w],V=C.color,k=C.intensity,K=C.distance,it=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=V.r*k,f+=V.g*k,u+=V.b*k;else if(C.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(C.sh.coefficients[j],k);A++}else if(C.isDirectionalLight){let j=t.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ct=C.shadow,J=e.get(C);J.shadowIntensity=ct.intensity,J.shadowBias=ct.bias,J.shadowNormalBias=ct.normalBias,J.shadowRadius=ct.radius,J.shadowMapSize=ct.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=it,i.directionalShadowMatrix[d]=C.shadow.matrix,y++}i.directional[d]=j,d++}else if(C.isSpotLight){let j=t.get(C);j.position.setFromMatrixPosition(C.matrixWorld),j.color.copy(V).multiplyScalar(k),j.distance=K,j.coneCos=Math.cos(C.angle),j.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),j.decay=C.decay,i.spot[_]=j;let ct=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,ct.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=ct.matrix,C.castShadow){let J=e.get(C);J.shadowIntensity=ct.intensity,J.shadowBias=ct.bias,J.shadowNormalBias=ct.normalBias,J.shadowRadius=ct.radius,J.shadowMapSize=ct.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=it,v++}_++}else if(C.isRectAreaLight){let j=t.get(C);j.color.copy(V).multiplyScalar(k),j.halfWidth.set(C.width*.5,0,0),j.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=j,g++}else if(C.isPointLight){let j=t.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),j.distance=C.distance,j.decay=C.decay,C.castShadow){let ct=C.shadow,J=e.get(C);J.shadowIntensity=ct.intensity,J.shadowBias=ct.bias,J.shadowNormalBias=ct.normalBias,J.shadowRadius=ct.radius,J.shadowMapSize=ct.mapSize,J.shadowCameraNear=ct.camera.near,J.shadowCameraFar=ct.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=it,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=j,m++}else if(C.isHemisphereLight){let j=t.get(C);j.skyColor.copy(C.color).multiplyScalar(k),j.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[p]=j,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==I||P.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.directionalLength=d,P.pointLength=m,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=I,P.numLightProbes=A,i.version=Xm++)}function l(c,h){let f=0,u=0,d=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let x=c[p];if(x.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(x.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function hh(n){let t=new Ym(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Zm(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hh(n),t.set(s,[o])):r>=a.length?(o=new hh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var rl=class extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$m=`uniform sampler2D shadow_pass;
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
}`;function Jm(n,t,e){let i=new jr,s=new Nt,r=new Nt,a=new Ae,o=new rl({depthPacking:eu}),l=new al,c={},h=e.maxTextureSize,f={[_i]:qe,[qe]:_i,[Ve]:Ve},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Km,fragmentShader:$m}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Te(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(T,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),V=n.state;V.setBlending(mi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=p!==Yn&&this.type===Yn,K=p===Yn&&this.type!==Yn;for(let it=0,j=T.length;it<j;it++){let ct=T[it],J=ct.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let mt=J.getFrameExtents();if(s.multiply(mt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,J.mapSize.y=r.y)),J.map===null||k===!0||K===!0){let Rt=this.type!==Yn?{minFilter:Sn,magFilter:Sn}:{};J.map!==null&&J.map.dispose(),J.map=new dn(s.x,s.y,Rt),J.map.texture.name=ct.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let Mt=J.getViewportCount();for(let Rt=0;Rt<Mt;Rt++){let pt=J.getViewport(Rt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),V.viewport(a),J.updateMatrices(ct,Rt),i=J.getFrustum(),v(A,P,J.camera,ct,this.type)}J.isPointLightShadow!==!0&&this.type===Yn&&y(J,P),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,C)};function y(T,A){let P=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new dn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,P,u,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,P,d,_,null)}function x(T,A,P,w){let M=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=M.uuid,k=A.uuid,K=c[V];K===void 0&&(K={},c[V]=K);let it=K[k];it===void 0&&(it=M.clone(),K[k]=it,A.addEventListener("dispose",I)),M=it}if(M.visible=A.visible,M.wireframe=A.wireframe,w===Yn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=n.properties.get(M);V.light=P}return M}function v(T,A,P,w,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Yn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let k=t.update(T),K=T.material;if(Array.isArray(K)){let it=k.groups;for(let j=0,ct=it.length;j<ct;j++){let J=it[j],mt=K[J.materialIndex];if(mt&&mt.visible){let Mt=x(T,mt,w,M);T.onBeforeShadow(n,T,A,P,k,Mt,J),n.renderBufferDirect(P,null,k,Mt,T,J),T.onAfterShadow(n,T,A,P,k,Mt,J)}}}else if(K.visible){let it=x(T,K,w,M);T.onBeforeShadow(n,T,A,P,k,it,null),n.renderBufferDirect(P,null,k,it,T,null),T.onAfterShadow(n,T,A,P,k,it,null)}}let V=T.children;for(let k=0,K=V.length;k<K;k++)v(V[k],A,P,w,M)}function I(T){T.target.removeEventListener("dispose",I);for(let P in c){let w=c[P],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Qm={[oo]:lo,[co]:uo,[ho]:po,[ds]:fo,[lo]:oo,[uo]:co,[po]:ho,[fo]:ds};function jm(n,t){function e(){let D=!1,xt=new Ae,Q=null,rt=new Ae(0,0,0,0);return{setMask:function(Et){Q!==Et&&!D&&(n.colorMask(Et,Et,Et,Et),Q=Et)},setLocked:function(Et){D=Et},setClear:function(Et,St,Jt,Re,He){He===!0&&(Et*=Re,St*=Re,Jt*=Re),xt.set(Et,St,Jt,Re),rt.equals(xt)===!1&&(n.clearColor(Et,St,Jt,Re),rt.copy(xt))},reset:function(){D=!1,Q=null,rt.set(-1,0,0,0)}}}function i(){let D=!1,xt=!1,Q=null,rt=null,Et=null;return{setReversed:function(St){if(xt!==St){let Jt=t.get("EXT_clip_control");xt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let Re=Et;Et=null,this.setClear(Re)}xt=St},getReversed:function(){return xt},setTest:function(St){St?lt(n.DEPTH_TEST):L(n.DEPTH_TEST)},setMask:function(St){Q!==St&&!D&&(n.depthMask(St),Q=St)},setFunc:function(St){if(xt&&(St=Qm[St]),rt!==St){switch(St){case oo:n.depthFunc(n.NEVER);break;case lo:n.depthFunc(n.ALWAYS);break;case co:n.depthFunc(n.LESS);break;case ds:n.depthFunc(n.LEQUAL);break;case ho:n.depthFunc(n.EQUAL);break;case fo:n.depthFunc(n.GEQUAL);break;case uo:n.depthFunc(n.GREATER);break;case po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=St}},setLocked:function(St){D=St},setClear:function(St){Et!==St&&(xt&&(St=1-St),n.clearDepth(St),Et=St)},reset:function(){D=!1,Q=null,rt=null,Et=null,xt=!1}}}function s(){let D=!1,xt=null,Q=null,rt=null,Et=null,St=null,Jt=null,Re=null,He=null;return{setTest:function(me){D||(me?lt(n.STENCIL_TEST):L(n.STENCIL_TEST))},setMask:function(me){xt!==me&&!D&&(n.stencilMask(me),xt=me)},setFunc:function(me,_n,zn){(Q!==me||rt!==_n||Et!==zn)&&(n.stencilFunc(me,_n,zn),Q=me,rt=_n,Et=zn)},setOp:function(me,_n,zn){(St!==me||Jt!==_n||Re!==zn)&&(n.stencilOp(me,_n,zn),St=me,Jt=_n,Re=zn)},setLocked:function(me){D=me},setClear:function(me){He!==me&&(n.clearStencil(me),He=me)},reset:function(){D=!1,xt=null,Q=null,rt=null,Et=null,St=null,Jt=null,Re=null,He=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,I=null,T=null,A=new le(0,0,0),P=0,w=!1,M=null,C=null,V=null,k=null,K=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ct=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=ct>=1):J.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=ct>=2);let mt=null,Mt={},Rt=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),zt=new Ae().fromArray(Rt),Y=new Ae().fromArray(pt);function ht(D,xt,Q,rt){let Et=new Uint8Array(4),St=n.createTexture();n.bindTexture(D,St),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<Q;Jt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(xt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return St}let Tt={};Tt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(n.DEPTH_TEST),a.setFunc(ds),$t(!1),ne(uc),lt(n.CULL_FACE),R(mi);function lt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function L(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function U(D,xt){return f[D]!==xt?(n.bindFramebuffer(D,xt),f[D]=xt,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xt),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function ot(D,xt){let Q=d,rt=!1;if(D){Q=u.get(xt),Q===void 0&&(Q=[],u.set(xt,Q));let Et=D.textures;if(Q.length!==Et.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Jt=Et.length;St<Jt;St++)Q[St]=n.COLOR_ATTACHMENT0+St;Q.length=Et.length,rt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,rt=!0);rt&&n.drawBuffers(Q)}function ft(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let vt={[Ii]:n.FUNC_ADD,[Af]:n.FUNC_SUBTRACT,[Cf]:n.FUNC_REVERSE_SUBTRACT};vt[Rf]=n.MIN,vt[Pf]=n.MAX;let gt={[If]:n.ZERO,[Lf]:n.ONE,[Df]:n.SRC_COLOR,[ro]:n.SRC_ALPHA,[kf]:n.SRC_ALPHA_SATURATE,[Of]:n.DST_COLOR,[Nf]:n.DST_ALPHA,[Uf]:n.ONE_MINUS_SRC_COLOR,[ao]:n.ONE_MINUS_SRC_ALPHA,[Bf]:n.ONE_MINUS_DST_COLOR,[Ff]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[Vf]:n.ONE_MINUS_CONSTANT_COLOR,[Hf]:n.CONSTANT_ALPHA,[Gf]:n.ONE_MINUS_CONSTANT_ALPHA};function R(D,xt,Q,rt,Et,St,Jt,Re,He,me){if(D===mi){_===!0&&(L(n.BLEND),_=!1);return}if(_===!1&&(lt(n.BLEND),_=!0),D!==Ef){if(D!==g||me!==w){if((p!==Ii||v!==Ii)&&(n.blendEquation(n.FUNC_ADD),p=Ii,v=Ii),me)switch(D){case cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dc:n.blendFunc(n.ONE,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,x=null,I=null,T=null,A.set(0,0,0),P=0,g=D,w=me}return}Et=Et||xt,St=St||Q,Jt=Jt||rt,(xt!==p||Et!==v)&&(n.blendEquationSeparate(vt[xt],vt[Et]),p=xt,v=Et),(Q!==y||rt!==x||St!==I||Jt!==T)&&(n.blendFuncSeparate(gt[Q],gt[rt],gt[St],gt[Jt]),y=Q,x=rt,I=St,T=Jt),(Re.equals(A)===!1||He!==P)&&(n.blendColor(Re.r,Re.g,Re.b,He),A.copy(Re),P=He),g=D,w=!1}function re(D,xt){D.side===Ve?L(n.CULL_FACE):lt(n.CULL_FACE);let Q=D.side===qe;xt&&(Q=!Q),$t(Q),D.blending===cs&&D.transparent===!1?R(mi):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let rt=D.stencilWrite;o.setTest(rt),rt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):L(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function ne(D){D!==Sf?(lt(n.CULL_FACE),D!==C&&(D===uc?n.cullFace(n.BACK):D===wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):L(n.CULL_FACE),C=D}function kt(D){D!==V&&(j&&n.lineWidth(D),V=D)}function fe(D,xt,Q){D?(lt(n.POLYGON_OFFSET_FILL),(k!==xt||K!==Q)&&(n.polygonOffset(xt,Q),k=xt,K=Q)):L(n.POLYGON_OFFSET_FILL)}function Bt(D){D?lt(n.SCISSOR_TEST):L(n.SCISSOR_TEST)}function E(D){D===void 0&&(D=n.TEXTURE0+it-1),mt!==D&&(n.activeTexture(D),mt=D)}function b(D,xt,Q){Q===void 0&&(mt===null?Q=n.TEXTURE0+it-1:Q=mt);let rt=Mt[Q];rt===void 0&&(rt={type:void 0,texture:void 0},Mt[Q]=rt),(rt.type!==D||rt.texture!==xt)&&(mt!==Q&&(n.activeTexture(Q),mt=Q),n.bindTexture(D,xt||Tt[D]),rt.type=D,rt.texture=xt)}function z(){let D=Mt[mt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ft(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xt(D){zt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),zt.copy(D))}function It(D){Y.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function ae(D,xt){let Q=c.get(xt);Q===void 0&&(Q=new WeakMap,c.set(xt,Q));let rt=Q.get(D);rt===void 0&&(rt=n.getUniformBlockIndex(xt,D.name),Q.set(D,rt))}function te(D,xt){let rt=c.get(xt).get(D);l.get(xt)!==rt&&(n.uniformBlockBinding(xt,rt,D.__bindingPointIndex),l.set(xt,rt))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},mt=null,Mt={},f={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,I=null,T=null,A=new le(0,0,0),P=0,w=!1,M=null,C=null,V=null,k=null,K=null,zt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:L,bindFramebuffer:U,drawBuffers:ot,useProgram:ft,setBlending:R,setMaterial:re,setFlipSided:$t,setCullFace:ne,setLineWidth:kt,setPolygonOffset:fe,setScissorTest:Bt,activeTexture:E,bindTexture:b,unbindTexture:z,compressedTexImage2D:nt,compressedTexImage3D:at,texImage2D:Pt,texImage3D:Wt,updateUBOMapping:ae,uniformBlockBinding:te,texStorage2D:oe,texStorage3D:ut,texSubImage2D:et,texSubImage3D:Ft,compressedTexSubImage2D:bt,compressedTexSubImage3D:Ct,scissor:Xt,viewport:It,reset:xe}}function fh(n,t,e,i){let s=t1(i);switch(e){case Sh:return n*t;case Th:return n*t;case Eh:return n*t*2;case Ah:return n*t/s.components*s.byteLength;case Il:return n*t/s.components*s.byteLength;case Ch:return n*t*2/s.components*s.byteLength;case Ll:return n*t*2/s.components*s.byteLength;case wh:return n*t*3/s.components*s.byteLength;case Mn:return n*t*4/s.components*s.byteLength;case Dl:return n*t*4/s.components*s.byteLength;case kr:case zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xo:case bo:return Math.max(n,16)*Math.max(t,8)/4;case vo:case yo:return Math.max(n,8)*Math.max(t,8)/2;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gr:case ko:case zo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rh:case Vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ho:case Go:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t1(n){switch(n){case wn:case yh:return{byteLength:1,components:1};case qs:case bh:case er:return{byteLength:2,components:1};case Rl:case Pl:return{byteLength:2,components:4};case jn:case Cl:case $n:return{byteLength:4,components:1};case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function e1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return d?new OffscreenCanvas(E,b):qr("canvas")}function _(E,b,z){let nt=1,at=Bt(E);if((at.width>z||at.height>z)&&(nt=z/Math.max(at.width,at.height)),nt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let et=Math.floor(nt*at.width),Ft=Math.floor(nt*at.height);f===void 0&&(f=m(et,Ft));let bt=b?m(et,Ft):f;return bt.width=et,bt.height=Ft,bt.getContext("2d").drawImage(E,0,0,et,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+et+"x"+Ft+")."),bt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(E,b,z,nt,at=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let et=b;if(b===n.RED&&(z===n.FLOAT&&(et=n.R32F),z===n.HALF_FLOAT&&(et=n.R16F),z===n.UNSIGNED_BYTE&&(et=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.R8UI),z===n.UNSIGNED_SHORT&&(et=n.R16UI),z===n.UNSIGNED_INT&&(et=n.R32UI),z===n.BYTE&&(et=n.R8I),z===n.SHORT&&(et=n.R16I),z===n.INT&&(et=n.R32I)),b===n.RG&&(z===n.FLOAT&&(et=n.RG32F),z===n.HALF_FLOAT&&(et=n.RG16F),z===n.UNSIGNED_BYTE&&(et=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RG8UI),z===n.UNSIGNED_SHORT&&(et=n.RG16UI),z===n.UNSIGNED_INT&&(et=n.RG32UI),z===n.BYTE&&(et=n.RG8I),z===n.SHORT&&(et=n.RG16I),z===n.INT&&(et=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RGB8UI),z===n.UNSIGNED_SHORT&&(et=n.RGB16UI),z===n.UNSIGNED_INT&&(et=n.RGB32UI),z===n.BYTE&&(et=n.RGB8I),z===n.SHORT&&(et=n.RGB16I),z===n.INT&&(et=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),z===n.UNSIGNED_INT&&(et=n.RGBA32UI),z===n.BYTE&&(et=n.RGBA8I),z===n.SHORT&&(et=n.RGBA16I),z===n.INT&&(et=n.RGBA32I)),b===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),b===n.RGBA){let Ft=at?fa:se.getTransfer(nt);z===n.FLOAT&&(et=n.RGBA32F),z===n.HALF_FLOAT&&(et=n.RGBA16F),z===n.UNSIGNED_BYTE&&(et=Ft===_e?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(E,b){let z;return E?b===null||b===jn||b===gs?z=n.DEPTH24_STENCIL8:b===$n?z=n.DEPTH32F_STENCIL8:b===qs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===jn||b===gs?z=n.DEPTH_COMPONENT24:b===$n?z=n.DEPTH_COMPONENT32F:b===qs&&(z=n.DEPTH_COMPONENT16),z}function I(E,b){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Sn&&E.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){let b=E.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&h.delete(b)}function A(E){let b=E.target;b.removeEventListener("dispose",A),M(b)}function P(E){let b=i.get(E);if(b.__webglInit===void 0)return;let z=E.source,nt=u.get(z);if(nt){let at=nt[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(E),Object.keys(nt).length===0&&u.delete(z)}i.remove(E)}function w(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let z=E.source,nt=u.get(z);delete nt[b.__cacheKey],a.memory.textures--}function M(E){let b=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let at=0;at<b.__webglFramebuffer[nt].length;at++)n.deleteFramebuffer(b.__webglFramebuffer[nt][at]);else n.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)n.deleteFramebuffer(b.__webglFramebuffer[nt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=E.textures;for(let nt=0,at=z.length;nt<at;nt++){let et=i.get(z[nt]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),a.memory.textures--),i.remove(z[nt])}i.remove(E)}let C=0;function V(){C=0}function k(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function K(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function it(E,b){let z=i.get(E);if(E.isVideoTexture&&kt(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let nt=E.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,E,b);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function j(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Y(z,E,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function ct(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Y(z,E,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function J(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){ht(z,E,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let mt={[Xs]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[_o]:n.MIRRORED_REPEAT},Mt={[Sn]:n.NEAREST,[jf]:n.NEAREST_MIPMAP_NEAREST,[pr]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Ea]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},Rt={[su]:n.NEVER,[hu]:n.ALWAYS,[ru]:n.LESS,[Ph]:n.LEQUAL,[au]:n.EQUAL,[cu]:n.GEQUAL,[ou]:n.GREATER,[lu]:n.NOTEQUAL};function pt(E,b){if(b.type===$n&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===Ea||b.magFilter===pr||b.magFilter===Kn||b.minFilter===Un||b.minFilter===Ea||b.minFilter===pr||b.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,mt[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,mt[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,mt[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Mt[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Mt[b.minFilter]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Sn||b.minFilter!==pr&&b.minFilter!==Kn||b.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function zt(E,b){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",T));let nt=b.source,at=u.get(nt);at===void 0&&(at={},u.set(nt,at));let et=K(b);if(et!==E.__cacheKey){at[et]===void 0&&(at[et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),at[et].usedTimes++;let Ft=at[E.__cacheKey];Ft!==void 0&&(at[E.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(b)),E.__cacheKey=et,E.__webglTexture=at[et].texture}return z}function Y(E,b,z){let nt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=n.TEXTURE_3D);let at=zt(E,b),et=b.source;e.bindTexture(nt,E.__webglTexture,n.TEXTURE0+z);let Ft=i.get(et);if(et.version!==Ft.__version||at===!0){e.activeTexture(n.TEXTURE0+z);let bt=se.getPrimaries(se.workingColorSpace),Ct=b.colorSpace===Dn?null:se.getPrimaries(b.colorSpace),oe=b.colorSpace===Dn||bt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ut=_(b.image,!1,s.maxTextureSize);ut=fe(b,ut);let Pt=r.convert(b.format,b.colorSpace),Wt=r.convert(b.type),Xt=x(b.internalFormat,Pt,Wt,b.colorSpace,b.isVideoTexture);pt(nt,b);let It,ae=b.mipmaps,te=b.isVideoTexture!==!0,xe=Ft.__version===void 0||at===!0,D=et.dataReady,xt=I(b,ut);if(b.isDepthTexture)Xt=v(b.format===_s,b.type),xe&&(te?e.texStorage2D(n.TEXTURE_2D,1,Xt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Xt,ut.width,ut.height,0,Pt,Wt,null));else if(b.isDataTexture)if(ae.length>0){te&&xe&&e.texStorage2D(n.TEXTURE_2D,xt,Xt,ae[0].width,ae[0].height);for(let Q=0,rt=ae.length;Q<rt;Q++)It=ae[Q],te?D&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,It.width,It.height,Pt,Wt,It.data):e.texImage2D(n.TEXTURE_2D,Q,Xt,It.width,It.height,0,Pt,Wt,It.data);b.generateMipmaps=!1}else te?(xe&&e.texStorage2D(n.TEXTURE_2D,xt,Xt,ut.width,ut.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,Pt,Wt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,Xt,ut.width,ut.height,0,Pt,Wt,ut.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Xt,ae[0].width,ae[0].height,ut.depth);for(let Q=0,rt=ae.length;Q<rt;Q++)if(It=ae[Q],b.format!==Mn)if(Pt!==null)if(te){if(D)if(b.layerUpdates.size>0){let Et=fh(It.width,It.height,b.format,b.type);for(let St of b.layerUpdates){let Jt=It.data.subarray(St*Et/It.data.BYTES_PER_ELEMENT,(St+1)*Et/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,St,It.width,It.height,1,Pt,Jt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,It.width,It.height,ut.depth,Pt,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Xt,It.width,It.height,ut.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,It.width,It.height,ut.depth,Pt,Wt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,Xt,It.width,It.height,ut.depth,0,Pt,Wt,It.data)}else{te&&xe&&e.texStorage2D(n.TEXTURE_2D,xt,Xt,ae[0].width,ae[0].height);for(let Q=0,rt=ae.length;Q<rt;Q++)It=ae[Q],b.format!==Mn?Pt!==null?te?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,It.width,It.height,Pt,It.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,Xt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?D&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,It.width,It.height,Pt,Wt,It.data):e.texImage2D(n.TEXTURE_2D,Q,Xt,It.width,It.height,0,Pt,Wt,It.data)}else if(b.isDataArrayTexture)if(te){if(xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Xt,ut.width,ut.height,ut.depth),D)if(b.layerUpdates.size>0){let Q=fh(ut.width,ut.height,b.format,b.type);for(let rt of b.layerUpdates){let Et=ut.data.subarray(rt*Q/ut.data.BYTES_PER_ELEMENT,(rt+1)*Q/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ut.width,ut.height,1,Pt,Wt,Et)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Wt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Xt,ut.width,ut.height,ut.depth,0,Pt,Wt,ut.data);else if(b.isData3DTexture)te?(xe&&e.texStorage3D(n.TEXTURE_3D,xt,Xt,ut.width,ut.height,ut.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Wt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Xt,ut.width,ut.height,ut.depth,0,Pt,Wt,ut.data);else if(b.isFramebufferTexture){if(xe)if(te)e.texStorage2D(n.TEXTURE_2D,xt,Xt,ut.width,ut.height);else{let Q=ut.width,rt=ut.height;for(let Et=0;Et<xt;Et++)e.texImage2D(n.TEXTURE_2D,Et,Xt,Q,rt,0,Pt,Wt,null),Q>>=1,rt>>=1}}else if(ae.length>0){if(te&&xe){let Q=Bt(ae[0]);e.texStorage2D(n.TEXTURE_2D,xt,Xt,Q.width,Q.height)}for(let Q=0,rt=ae.length;Q<rt;Q++)It=ae[Q],te?D&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Pt,Wt,It):e.texImage2D(n.TEXTURE_2D,Q,Xt,Pt,Wt,It);b.generateMipmaps=!1}else if(te){if(xe){let Q=Bt(ut);e.texStorage2D(n.TEXTURE_2D,xt,Xt,Q.width,Q.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Wt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Xt,Pt,Wt,ut);g(b)&&p(nt),Ft.__version=et.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ht(E,b,z){if(b.image.length!==6)return;let nt=zt(E,b),at=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let et=i.get(at);if(at.version!==et.__version||nt===!0){e.activeTexture(n.TEXTURE0+z);let Ft=se.getPrimaries(se.workingColorSpace),bt=b.colorSpace===Dn?null:se.getPrimaries(b.colorSpace),Ct=b.colorSpace===Dn||Ft===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let oe=b.isCompressedTexture||b.image[0].isCompressedTexture,ut=b.image[0]&&b.image[0].isDataTexture,Pt=[];for(let rt=0;rt<6;rt++)!oe&&!ut?Pt[rt]=_(b.image[rt],!0,s.maxCubemapSize):Pt[rt]=ut?b.image[rt].image:b.image[rt],Pt[rt]=fe(b,Pt[rt]);let Wt=Pt[0],Xt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),ae=x(b.internalFormat,Xt,It,b.colorSpace),te=b.isVideoTexture!==!0,xe=et.__version===void 0||nt===!0,D=at.dataReady,xt=I(b,Wt);pt(n.TEXTURE_CUBE_MAP,b);let Q;if(oe){te&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,ae,Wt.width,Wt.height);for(let rt=0;rt<6;rt++){Q=Pt[rt].mipmaps;for(let Et=0;Et<Q.length;Et++){let St=Q[Et];b.format!==Mn?Xt!==null?te?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,0,0,St.width,St.height,Xt,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,ae,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,0,0,St.width,St.height,Xt,It,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,ae,St.width,St.height,0,Xt,It,St.data)}}}else{if(Q=b.mipmaps,te&&xe){Q.length>0&&xt++;let rt=Bt(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,ae,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ut){te?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Pt[rt].width,Pt[rt].height,Xt,It,Pt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ae,Pt[rt].width,Pt[rt].height,0,Xt,It,Pt[rt].data);for(let Et=0;Et<Q.length;Et++){let Jt=Q[Et].image[rt].image;te?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,0,0,Jt.width,Jt.height,Xt,It,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,ae,Jt.width,Jt.height,0,Xt,It,Jt.data)}}else{te?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Xt,It,Pt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ae,Xt,It,Pt[rt]);for(let Et=0;Et<Q.length;Et++){let St=Q[Et];te?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,0,0,Xt,It,St.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,ae,Xt,It,St.image[rt])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),et.__version=at.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Tt(E,b,z,nt,at,et){let Ft=r.convert(z.format,z.colorSpace),bt=r.convert(z.type),Ct=x(z.internalFormat,Ft,bt,z.colorSpace),oe=i.get(b),ut=i.get(z);if(ut.__renderTarget=b,!oe.__hasExternalTextures){let Pt=Math.max(1,b.width>>et),Wt=Math.max(1,b.height>>et);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,et,Ct,Pt,Wt,b.depth,0,Ft,bt,null):e.texImage2D(at,et,Ct,Pt,Wt,0,Ft,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ne(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,at,ut.__webglTexture,0,$t(b)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,at,ut.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(E,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let nt=b.depthTexture,at=nt&&nt.isDepthTexture?nt.type:null,et=v(b.stencilBuffer,at),Ft=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=$t(b);ne(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,et,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,et,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,et,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,E)}else{let nt=b.textures;for(let at=0;at<nt.length;at++){let et=nt[at],Ft=r.convert(et.format,et.colorSpace),bt=r.convert(et.type),Ct=x(et.internalFormat,Ft,bt,et.colorSpace),oe=$t(b);z&&ne(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Ct,b.width,b.height):ne(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Ct,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function L(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(b.depthTexture);nt.__renderTarget=b,(!nt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),it(b.depthTexture,0);let at=nt.__webglTexture,et=$t(b);if(b.depthTexture.format===hs)ne(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(b.depthTexture.format===_s)ne(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function U(E){let b=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let nt=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",at)};nt.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=nt}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");L(b.__webglFramebuffer,E)}else if(z){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=n.createRenderbuffer(),lt(b.__webglDepthbuffer[nt],E,!1);else{let at=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),lt(b.__webglDepthbuffer,E,!1);else{let nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(E,b,z){let nt=i.get(E);b!==void 0&&Tt(nt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&U(E)}function ft(E){let b=E.texture,z=i.get(E),nt=i.get(b);E.addEventListener("dispose",A);let at=E.textures,et=E.isWebGLCubeRenderTarget===!0,Ft=at.length>1;if(Ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=b.version,a.memory.textures++),et){z.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[bt]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)z.__webglFramebuffer[bt][Ct]=n.createFramebuffer()}else z.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let bt=0;bt<b.mipmaps.length;bt++)z.__webglFramebuffer[bt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let bt=0,Ct=at.length;bt<Ct;bt++){let oe=i.get(at[bt]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ne(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let bt=0;bt<at.length;bt++){let Ct=at[bt];z.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[bt]);let oe=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),Pt=x(Ct.internalFormat,oe,ut,Ct.colorSpace,E.isXRRenderTarget===!0),Wt=$t(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Pt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,z.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),pt(n.TEXTURE_CUBE_MAP,b);for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)Tt(z.__webglFramebuffer[bt][Ct],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ct);else Tt(z.__webglFramebuffer[bt],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let bt=0,Ct=at.length;bt<Ct;bt++){let oe=at[bt],ut=i.get(oe);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),pt(n.TEXTURE_2D,oe),Tt(z.__webglFramebuffer,E,oe,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,0),g(oe)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(bt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,nt.__webglTexture),pt(bt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)Tt(z.__webglFramebuffer[Ct],E,b,n.COLOR_ATTACHMENT0,bt,Ct);else Tt(z.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,bt,0);g(b)&&p(bt),e.unbindTexture()}E.depthBuffer&&U(E)}function vt(E){let b=E.textures;for(let z=0,nt=b.length;z<nt;z++){let at=b[z];if(g(at)){let et=y(E),Ft=i.get(at).__webglTexture;e.bindTexture(et,Ft),p(et),e.unbindTexture()}}}let gt=[],R=[];function re(E){if(E.samples>0){if(ne(E)===!1){let b=E.textures,z=E.width,nt=E.height,at=n.COLOR_BUFFER_BIT,et=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(E),bt=b.length>1;if(bt)for(let Ct=0;Ct<b.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Ct=0;Ct<b.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ct]);let oe=i.get(b[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,z,nt,0,0,z,nt,at,n.NEAREST),l===!0&&(gt.length=0,R.length=0,gt.push(n.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(gt.push(et),R.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Ct=0;Ct<b.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ct]);let oe=i.get(b[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,oe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function $t(E){return Math.min(s.maxSamples,E.samples)}function ne(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function kt(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function fe(E,b){let z=E.colorSpace,nt=E.format,at=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==yi&&z!==Dn&&(se.getTransfer(z)===_e?(nt!==Mn||at!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=it,this.setTexture2DArray=j,this.setTexture3D=ct,this.setTextureCube=J,this.rebindTextures=ot,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ne}function n1(n,t){function e(i,s=Dn){let r,a=se.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.BYTE;if(i===bh)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===Cl)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===er)return n.HALF_FLOAT;if(i===Sh)return n.ALPHA;if(i===wh)return n.RGB;if(i===Mn)return n.RGBA;if(i===Th)return n.LUMINANCE;if(i===Eh)return n.LUMINANCE_ALPHA;if(i===hs)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===Ah)return n.RED;if(i===Il)return n.RED_INTEGER;if(i===Ch)return n.RG;if(i===Ll)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===kr||i===zr||i===Vr||i===Hr)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vo||i===xo||i===yo||i===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mo||i===So||i===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mo||i===So)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===To||i===Eo||i===Ao||i===Co||i===Ro||i===Po||i===Io||i===Lo||i===Do||i===Uo||i===No||i===Fo||i===Oo||i===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===To)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ro)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===No)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gr||i===ko||i===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gr)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Vo||i===Ho||i===Go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ol=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Nn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i1={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(i1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new on({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends vi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,_=new ll,g=e.getContextAttributes(),p=null,y=null,x=[],v=[],I=new Nt,T=null,A=new $e;A.viewport=new Ae;let P=new $e;P.viewport=new Ae;let w=[A,P],M=new ol,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=x[Y];return ht===void 0&&(ht=new Vs,x[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=x[Y];return ht===void 0&&(ht=new Vs,x[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=x[Y];return ht===void 0&&(ht=new Vs,x[Y]=ht),ht.getHandSpace()};function k(Y){let ht=v.indexOf(Y.inputSource);if(ht===-1)return;let Tt=x[ht];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",it);for(let Y=0;Y<x.length;Y++){let ht=v[Y];ht!==null&&(v[Y]=null,x[Y].disconnect(ht))}C=null,V=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,y=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",K),s.addEventListener("inputsourceschange",it),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new dn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,Tt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?_s:hs,Tt=g.stencil?gs:jn);let L={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(L),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new dn(u.textureWidth,u.textureHeight,{format:Mn,type:wn,depthTexture:new bs(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function it(Y){for(let ht=0;ht<Y.removed.length;ht++){let Tt=Y.removed[ht],lt=v.indexOf(Tt);lt>=0&&(v[lt]=null,x[lt].disconnect(Tt))}for(let ht=0;ht<Y.added.length;ht++){let Tt=Y.added[ht],lt=v.indexOf(Tt);if(lt===-1){for(let U=0;U<x.length;U++)if(U>=v.length){v.push(Tt),lt=U;break}else if(v[U]===null){v[U]=Tt,lt=U;break}if(lt===-1)break}let L=x[lt];L&&L.connect(Tt)}}let j=new O,ct=new O;function J(Y,ht,Tt){j.setFromMatrixPosition(ht.matrixWorld),ct.setFromMatrixPosition(Tt.matrixWorld);let lt=j.distanceTo(ct),L=ht.projectionMatrix.elements,U=Tt.projectionMatrix.elements,ot=L[14]/(L[10]-1),ft=L[14]/(L[10]+1),vt=(L[9]+1)/L[5],gt=(L[9]-1)/L[5],R=(L[8]-1)/L[0],re=(U[8]+1)/U[0],$t=ot*R,ne=ot*re,kt=lt/(-R+re),fe=kt*-R;if(ht.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(fe),Y.translateZ(kt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),L[10]===-1)Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Bt=ot+kt,E=ft+kt,b=$t-fe,z=ne+(lt-fe),nt=vt*ft/E*Bt,at=gt*ft/E*Bt;Y.projectionMatrix.makePerspective(b,z,nt,at,Bt,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function mt(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ht=Y.near,Tt=Y.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(Tt=_.depthFar)),M.near=P.near=A.near=ht,M.far=P.far=A.far=Tt,(C!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,V=M.far),A.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let lt=Y.parent,L=M.cameras;mt(M,lt);for(let U=0;U<L.length;U++)mt(L[U],lt);L.length===2?J(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),Mt(Y,M,lt)};function Mt(Y,ht,Tt){Tt===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Rt=null;function pt(Y,ht){if(h=ht.getViewerPose(c||a),m=ht,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let lt=!1;Tt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let U=0;U<Tt.length;U++){let ot=Tt[U],ft=null;if(d!==null)ft=d.getViewport(ot);else{let gt=f.getViewSubImage(u,ot);ft=gt.viewport,U===0&&(t.setRenderTargetTextures(y,gt.colorTexture,u.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(y))}let vt=w[U];vt===void 0&&(vt=new $e,vt.layers.enable(U),vt.viewport=new Ae,w[U]=vt),vt.matrix.fromArray(ot.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(ot.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(ft.x,ft.y,ft.width,ft.height),U===0&&(M.matrix.copy(vt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(vt)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")){let U=f.getDepthInformation(Tt[0]);U&&U.isValid&&U.texture&&_.init(t,U,s.renderState)}}for(let Tt=0;Tt<x.length;Tt++){let lt=v[Tt],L=x[Tt];lt!==null&&L!==void 0&&L.update(lt,ht,c||a)}Rt&&Rt(Y,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),m=null}let zt=new Uh;zt.setAnimationLoop(pt),this.setAnimationLoop=function(Y){Rt=Y},this.dispose=function(){}}},Ri=new ti,a1=new Le;function o1(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Dh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,Ri.copy(v),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),g.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(Ri)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function l1(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let v=x.program;i.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let I=x.program;i.updateUBOMapping(y,I);let T=t.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function h(y){let x=f();y.__bindingPointIndex=x;let v=n.createBuffer(),I=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let x=s[y.id],v=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,A=v.length;T<A;T++){let P=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,M=P.length;w<M;w++){let C=P[w];if(d(C,T,w,I)===!0){let V=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],K=0;for(let it=0;it<k.length;it++){let j=k[it],ct=_(j);typeof j=="number"||typeof j=="boolean"?(C.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,V+K,C.__data)):j.isMatrix3?(C.__data[0]=j.elements[0],C.__data[1]=j.elements[1],C.__data[2]=j.elements[2],C.__data[3]=0,C.__data[4]=j.elements[3],C.__data[5]=j.elements[4],C.__data[6]=j.elements[5],C.__data[7]=0,C.__data[8]=j.elements[6],C.__data[9]=j.elements[7],C.__data[10]=j.elements[8],C.__data[11]=0):(j.toArray(C.__data,K),K+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,x,v,I){let T=y.value,A=x+"_"+v;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let P=I[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return I[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(y){let x=y.uniforms,v=0,I=16;for(let A=0,P=x.length;A<P;A++){let w=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,C=w.length;M<C;M++){let V=w[M],k=Array.isArray(V.value)?V.value:[V.value];for(let K=0,it=k.length;K<it;K++){let j=k[K],ct=_(j),J=v%I,mt=J%ct.boundary,Mt=J+mt;v+=mt,Mt!==0&&I-Mt<ct.storage&&(v+=I-Mt),V.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=ct.storage}}}let T=v%I;return T>0&&(v+=I-T),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ea=class{constructor(t={}){let{canvas:e=uu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=gi,this.toneMappingExposure=1;let v=this,I=!1,T=0,A=0,P=null,w=-1,M=null,C=new Ae,V=new Ae,k=null,K=new le(0),it=0,j=e.width,ct=e.height,J=1,mt=null,Mt=null,Rt=new Ae(0,0,j,ct),pt=new Ae(0,0,j,ct),zt=!1,Y=new jr,ht=!1,Tt=!1,lt=new Le,L=new Le,U=new O,ot=new Ae,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function gt(){return P===null?J:1}let R=i;function re(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",St,!1),R===null){let N="webgl2";if(R=re(N,S),R===null)throw re(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let $t,ne,kt,fe,Bt,E,b,z,nt,at,et,Ft,bt,Ct,oe,ut,Pt,Wt,Xt,It,ae,te,xe,D;function xt(){$t=new w0(R),$t.init(),te=new n1(R,$t),ne=new v0(R,$t,t,te),kt=new jm(R,$t),ne.reverseDepthBuffer&&u&&kt.buffers.depth.setReversed(!0),fe=new A0(R),Bt=new zm,E=new e1(R,$t,kt,Bt,ne,te,fe),b=new y0(v),z=new S0(v),nt=new Uu(R),xe=new g0(R,nt),at=new T0(R,nt,fe,xe),et=new R0(R,at,nt,fe),Xt=new C0(R,ne,E),ut=new x0(Bt),Ft=new km(v,b,z,$t,ne,xe,ut),bt=new o1(v,Bt),Ct=new Hm,oe=new Zm($t),Wt=new m0(v,b,z,kt,et,d,l),Pt=new Jm(v,et,ne),D=new l1(R,fe,ne,kt),It=new _0(R,$t,fe),ae=new E0(R,$t,fe),fe.programs=Ft.programs,v.capabilities=ne,v.extensions=$t,v.properties=Bt,v.renderLists=Ct,v.shadowMap=Pt,v.state=kt,v.info=fe}xt();let Q=new cl(v,R);this.xr=Q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=$t.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$t.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(j,ct,!1))},this.getSize=function(S){return S.set(j,ct)},this.setSize=function(S,N,G=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=S,ct=N,e.width=Math.floor(S*J),e.height=Math.floor(N*J),G===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(j*J,ct*J).floor()},this.setDrawingBufferSize=function(S,N,G){j=S,ct=N,J=G,e.width=Math.floor(S*G),e.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(Rt)},this.setViewport=function(S,N,G,X){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,N,G,X),kt.viewport(C.copy(Rt).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(pt)},this.setScissor=function(S,N,G,X){S.isVector4?pt.set(S.x,S.y,S.z,S.w):pt.set(S,N,G,X),kt.scissor(V.copy(pt).multiplyScalar(J).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(S){kt.setScissorTest(zt=S)},this.setOpaqueSort=function(S){mt=S},this.setTransparentSort=function(S){Mt=S},this.getClearColor=function(S){return S.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(S=!0,N=!0,G=!0){let X=0;if(S){let F=!1;if(P!==null){let dt=P.texture.format;F=dt===Dl||dt===Ll||dt===Il}if(F){let dt=P.texture.type,wt=dt===wn||dt===jn||dt===qs||dt===gs||dt===Rl||dt===Pl,Lt=Wt.getClearColor(),Dt=Wt.getClearAlpha(),qt=Lt.r,Qt=Lt.g,Ut=Lt.b;wt?(m[0]=qt,m[1]=Qt,m[2]=Ut,m[3]=Dt,R.clearBufferuiv(R.COLOR,0,m)):(_[0]=qt,_[1]=Qt,_[2]=Ut,_[3]=Dt,R.clearBufferiv(R.COLOR,0,_))}else X|=R.COLOR_BUFFER_BIT}N&&(X|=R.DEPTH_BUFFER_BIT),G&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ct.dispose(),oe.dispose(),Bt.dispose(),b.dispose(),z.dispose(),et.dispose(),xe.dispose(),D.dispose(),Ft.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",sc),Q.removeEventListener("sessionend",rc),Si.stop()};function rt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=fe.autoReset,N=Pt.enabled,G=Pt.autoUpdate,X=Pt.needsUpdate,F=Pt.type;xt(),fe.autoReset=S,Pt.enabled=N,Pt.autoUpdate=G,Pt.needsUpdate=X,Pt.type=F}function St(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){let N=S.target;N.removeEventListener("dispose",Jt),Re(N)}function Re(S){He(S),Bt.remove(S)}function He(S){let N=Bt.get(S).programs;N!==void 0&&(N.forEach(function(G){Ft.releaseProgram(G)}),S.isShaderMaterial&&Ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,X,F,dt){N===null&&(N=ft);let wt=F.isMesh&&F.matrixWorld.determinant()<0,Lt=yf(S,N,G,X,F);kt.setMaterial(X,wt);let Dt=G.index,qt=1;if(X.wireframe===!0){if(Dt=at.getWireframeAttribute(G),Dt===void 0)return;qt=2}let Qt=G.drawRange,Ut=G.attributes.position,he=Qt.start*qt,ye=(Qt.start+Qt.count)*qt;dt!==null&&(he=Math.max(he,dt.start*qt),ye=Math.min(ye,(dt.start+dt.count)*qt)),Dt!==null?(he=Math.max(he,0),ye=Math.min(ye,Dt.count)):Ut!=null&&(he=Math.max(he,0),ye=Math.min(ye,Ut.count));let be=ye-he;if(be<0||be===1/0)return;xe.setup(F,X,Lt,G,Dt);let Qe,de=It;if(Dt!==null&&(Qe=nt.get(Dt),de=ae,de.setIndex(Qe)),F.isMesh)X.wireframe===!0?(kt.setLineWidth(X.wireframeLinewidth*gt()),de.setMode(R.LINES)):de.setMode(R.TRIANGLES);else if(F.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),kt.setLineWidth(Ot*gt()),F.isLineSegments?de.setMode(R.LINES):F.isLineLoop?de.setMode(R.LINE_LOOP):de.setMode(R.LINE_STRIP)}else F.isPoints?de.setMode(R.POINTS):F.isSprite&&de.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)de.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))de.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ot=F._multiDrawStarts,Vn=F._multiDrawCounts,pe=F._multiDrawCount,vn=Dt?nt.get(Dt).bytesPerElement:1,qi=Bt.get(X).currentProgram.getUniforms();for(let nn=0;nn<pe;nn++)qi.setValue(R,"_gl_DrawID",nn),de.render(Ot[nn]/vn,Vn[nn])}else if(F.isInstancedMesh)de.renderInstances(he,be,F.count);else if(G.isInstancedBufferGeometry){let Ot=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Vn=Math.min(G.instanceCount,Ot);de.renderInstances(he,be,Vn)}else de.render(he,be)};function me(S,N,G){S.transparent===!0&&S.side===Ve&&S.forceSinglePass===!1?(S.side=qe,S.needsUpdate=!0,dr(S,N,G),S.side=_i,S.needsUpdate=!0,dr(S,N,G),S.side=Ve):dr(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),p=oe.get(G),p.init(N),x.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let X=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let dt=F.material;if(dt)if(Array.isArray(dt))for(let wt=0;wt<dt.length;wt++){let Lt=dt[wt];me(Lt,G,F),X.add(Lt)}else me(dt,G,F),X.add(dt)}),x.pop(),p=null,X},this.compileAsync=function(S,N,G=null){let X=this.compile(S,N,G);return new Promise(F=>{function dt(){if(X.forEach(function(wt){Bt.get(wt).currentProgram.isReady()&&X.delete(wt)}),X.size===0){F(S);return}setTimeout(dt,10)}$t.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let _n=null;function zn(S){_n&&_n(S)}function sc(){Si.stop()}function rc(){Si.start()}let Si=new Uh;Si.setAnimationLoop(zn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(S){_n=S,Q.setAnimationLoop(S),S===null?Si.stop():Si.start()},Q.addEventListener("sessionstart",sc),Q.addEventListener("sessionend",rc),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(N),N=Q.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,P),p=oe.get(S,x.length),p.init(N),x.push(p),L.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(L),Tt=this.localClippingEnabled,ht=ut.init(this.clippingPlanes,Tt),g=Ct.get(S,y.length),g.init(),y.push(g),Q.enabled===!0&&Q.isPresenting===!0){let dt=v.xr.getDepthSensingMesh();dt!==null&&Ta(dt,N,-1/0,v.sortObjects)}Ta(S,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(mt,Mt),vt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,vt&&Wt.addToRenderList(g,S),this.info.render.frame++,ht===!0&&ut.beginShadows();let G=p.state.shadowsArray;Pt.render(G,S,N),ht===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){let dt=N.cameras;if(F.length>0)for(let wt=0,Lt=dt.length;wt<Lt;wt++){let Dt=dt[wt];oc(X,F,S,Dt)}vt&&Wt.render(S);for(let wt=0,Lt=dt.length;wt<Lt;wt++){let Dt=dt[wt];ac(g,S,Dt,Dt.viewport)}}else F.length>0&&oc(X,F,S,N),vt&&Wt.render(S),ac(g,S,N);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(v,S,N),xe.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],ht===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ta(S,N,G,X){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){X&&ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(L);let wt=et.update(S),Lt=S.material;Lt.visible&&g.push(S,wt,Lt,G,ot.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){let wt=et.update(S),Lt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ot.copy(S.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ot.copy(wt.boundingSphere.center)),ot.applyMatrix4(S.matrixWorld).applyMatrix4(L)),Array.isArray(Lt)){let Dt=wt.groups;for(let qt=0,Qt=Dt.length;qt<Qt;qt++){let Ut=Dt[qt],he=Lt[Ut.materialIndex];he&&he.visible&&g.push(S,wt,he,G,ot.z,Ut)}}else Lt.visible&&g.push(S,wt,Lt,G,ot.z,null)}}let dt=S.children;for(let wt=0,Lt=dt.length;wt<Lt;wt++)Ta(dt[wt],N,G,X)}function ac(S,N,G,X){let F=S.opaque,dt=S.transmissive,wt=S.transparent;p.setupLightsView(G),ht===!0&&ut.setGlobalState(v.clippingPlanes,G),X&&kt.viewport(C.copy(X)),F.length>0&&ur(F,N,G),dt.length>0&&ur(dt,N,G),wt.length>0&&ur(wt,N,G),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function oc(S,N,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new dn(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?er:wn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let dt=p.state.transmissionRenderTarget[X.id],wt=X.viewport||C;dt.setSize(wt.z,wt.w);let Lt=v.getRenderTarget();v.setRenderTarget(dt),v.getClearColor(K),it=v.getClearAlpha(),it<1&&v.setClearColor(16777215,.5),v.clear(),vt&&Wt.render(G);let Dt=v.toneMapping;v.toneMapping=gi;let qt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ht===!0&&ut.setGlobalState(v.clippingPlanes,X),ur(S,G,X),E.updateMultisampleRenderTarget(dt),E.updateRenderTargetMipmap(dt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ut=0,he=N.length;Ut<he;Ut++){let ye=N[Ut],be=ye.object,Qe=ye.geometry,de=ye.material,Ot=ye.group;if(de.side===Ve&&be.layers.test(X.layers)){let Vn=de.side;de.side=qe,de.needsUpdate=!0,lc(be,G,X,Qe,de,Ot),de.side=Vn,de.needsUpdate=!0,Qt=!0}}Qt===!0&&(E.updateMultisampleRenderTarget(dt),E.updateRenderTargetMipmap(dt))}v.setRenderTarget(Lt),v.setClearColor(K,it),qt!==void 0&&(X.viewport=qt),v.toneMapping=Dt}function ur(S,N,G){let X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,dt=S.length;F<dt;F++){let wt=S[F],Lt=wt.object,Dt=wt.geometry,qt=X===null?wt.material:X,Qt=wt.group;Lt.layers.test(G.layers)&&lc(Lt,N,G,Dt,qt,Qt)}}function lc(S,N,G,X,F,dt){S.onBeforeRender(v,N,G,X,F,dt),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(v,N,G,X,S,dt),F.transparent===!0&&F.side===Ve&&F.forceSinglePass===!1?(F.side=qe,F.needsUpdate=!0,v.renderBufferDirect(G,N,X,F,S,dt),F.side=_i,F.needsUpdate=!0,v.renderBufferDirect(G,N,X,F,S,dt),F.side=Ve):v.renderBufferDirect(G,N,X,F,S,dt),S.onAfterRender(v,N,G,X,F,dt)}function dr(S,N,G){N.isScene!==!0&&(N=ft);let X=Bt.get(S),F=p.state.lights,dt=p.state.shadowsArray,wt=F.state.version,Lt=Ft.getParameters(S,F.state,dt,N,G),Dt=Ft.getProgramCacheKey(Lt),qt=X.programs;X.environment=S.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(S.isMeshStandardMaterial?z:b).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,qt===void 0&&(S.addEventListener("dispose",Jt),qt=new Map,X.programs=qt);let Qt=qt.get(Dt);if(Qt!==void 0){if(X.currentProgram===Qt&&X.lightsStateVersion===wt)return hc(S,Lt),Qt}else Lt.uniforms=Ft.getUniforms(S),S.onBeforeCompile(Lt,v),Qt=Ft.acquireProgram(Lt,Dt),qt.set(Dt,Qt),X.uniforms=Lt.uniforms;let Ut=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ut.clippingPlanes=ut.uniform),hc(S,Lt),X.needsLights=Mf(S),X.lightsStateVersion=wt,X.needsLights&&(Ut.ambientLightColor.value=F.state.ambient,Ut.lightProbe.value=F.state.probe,Ut.directionalLights.value=F.state.directional,Ut.directionalLightShadows.value=F.state.directionalShadow,Ut.spotLights.value=F.state.spot,Ut.spotLightShadows.value=F.state.spotShadow,Ut.rectAreaLights.value=F.state.rectArea,Ut.ltc_1.value=F.state.rectAreaLTC1,Ut.ltc_2.value=F.state.rectAreaLTC2,Ut.pointLights.value=F.state.point,Ut.pointLightShadows.value=F.state.pointShadow,Ut.hemisphereLights.value=F.state.hemi,Ut.directionalShadowMap.value=F.state.directionalShadowMap,Ut.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ut.spotShadowMap.value=F.state.spotShadowMap,Ut.spotLightMatrix.value=F.state.spotLightMatrix,Ut.spotLightMap.value=F.state.spotLightMap,Ut.pointShadowMap.value=F.state.pointShadowMap,Ut.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Qt,X.uniformsList=null,Qt}function cc(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=us.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function hc(S,N){let G=Bt.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function yf(S,N,G,X,F){N.isScene!==!0&&(N=ft),E.resetTextureUnits();let dt=N.fog,wt=X.isMeshStandardMaterial?N.environment:null,Lt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:yi,Dt=(X.isMeshStandardMaterial?z:b).get(X.envMap||wt),qt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Qt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!G.morphAttributes.position,he=!!G.morphAttributes.normal,ye=!!G.morphAttributes.color,be=gi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(be=v.toneMapping);let Qe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=Qe!==void 0?Qe.length:0,Ot=Bt.get(X),Vn=p.state.lights;if(ht===!0&&(Tt===!0||S!==M)){let cn=S===M&&X.id===w;ut.setState(X,S,cn)}let pe=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Vn.state.version||Ot.outputColorSpace!==Lt||F.isBatchedMesh&&Ot.batching===!1||!F.isBatchedMesh&&Ot.batching===!0||F.isBatchedMesh&&Ot.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ot.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ot.instancing===!1||!F.isInstancedMesh&&Ot.instancing===!0||F.isSkinnedMesh&&Ot.skinning===!1||!F.isSkinnedMesh&&Ot.skinning===!0||F.isInstancedMesh&&Ot.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ot.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ot.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ot.instancingMorph===!1&&F.morphTexture!==null||Ot.envMap!==Dt||X.fog===!0&&Ot.fog!==dt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ut.numPlanes||Ot.numIntersection!==ut.numIntersection)||Ot.vertexAlphas!==qt||Ot.vertexTangents!==Qt||Ot.morphTargets!==Ut||Ot.morphNormals!==he||Ot.morphColors!==ye||Ot.toneMapping!==be||Ot.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Ot.__version=X.version);let vn=Ot.currentProgram;pe===!0&&(vn=dr(X,N,F));let qi=!1,nn=!1,Ls=!1,Me=vn.getUniforms(),In=Ot.uniforms;if(kt.useProgram(vn.program)&&(qi=!0,nn=!0,Ls=!0),X.id!==w&&(w=X.id,nn=!0),qi||M!==S){kt.buffers.depth.getReversed()?(lt.copy(S.projectionMatrix),pu(lt),mu(lt),Me.setValue(R,"projectionMatrix",lt)):Me.setValue(R,"projectionMatrix",S.projectionMatrix),Me.setValue(R,"viewMatrix",S.matrixWorldInverse);let oi=Me.map.cameraPosition;oi!==void 0&&oi.setValue(R,U.setFromMatrixPosition(S.matrixWorld)),ne.logarithmicDepthBuffer&&Me.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Me.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,nn=!0,Ls=!0)}if(F.isSkinnedMesh){Me.setOptional(R,F,"bindMatrix"),Me.setOptional(R,F,"bindMatrixInverse");let cn=F.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Me.setValue(R,"boneTexture",cn.boneTexture,E))}F.isBatchedMesh&&(Me.setOptional(R,F,"batchingTexture"),Me.setValue(R,"batchingTexture",F._matricesTexture,E),Me.setOptional(R,F,"batchingIdTexture"),Me.setValue(R,"batchingIdTexture",F._indirectTexture,E),Me.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(R,"batchingColorTexture",F._colorsTexture,E));let Ds=G.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&Xt.update(F,G,vn),(nn||Ot.receiveShadow!==F.receiveShadow)&&(Ot.receiveShadow=F.receiveShadow,Me.setValue(R,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(In.envMap.value=Dt,In.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(In.envMapIntensity.value=N.environmentIntensity),nn&&(Me.setValue(R,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&bf(In,Ls),dt&&X.fog===!0&&bt.refreshFogUniforms(In,dt),bt.refreshMaterialUniforms(In,X,J,ct,p.state.transmissionRenderTarget[S.id]),us.upload(R,cc(Ot),In,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(us.upload(R,cc(Ot),In,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Me.setValue(R,"center",F.center),Me.setValue(R,"modelViewMatrix",F.modelViewMatrix),Me.setValue(R,"normalMatrix",F.normalMatrix),Me.setValue(R,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let cn=X.uniformsGroups;for(let oi=0,li=cn.length;oi<li;oi++){let fc=cn[oi];D.update(fc,vn),D.bind(fc,vn)}}return vn}function bf(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Mf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,N,G){Bt.get(S.texture).__webglTexture=N,Bt.get(S.depthTexture).__webglTexture=G;let X=Bt.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let G=Bt.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,G=0){P=S,T=N,A=G;let X=!0,F=null,dt=!1,wt=!1;if(S){let Dt=Bt.get(S);if(Dt.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Dt.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Dt.__hasExternalTextures)E.rebindTextures(S,Bt.get(S.texture).__webglTexture,Bt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ut=S.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&Bt.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let qt=S.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(wt=!0);let Qt=Bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Qt[N])?F=Qt[N][G]:F=Qt[N],dt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?F=Bt.get(S).__webglMultisampledFramebuffer:Array.isArray(Qt)?F=Qt[G]:F=Qt,C.copy(S.viewport),V.copy(S.scissor),k=S.scissorTest}else C.copy(Rt).multiplyScalar(J).floor(),V.copy(pt).multiplyScalar(J).floor(),k=zt;if(kt.bindFramebuffer(R.FRAMEBUFFER,F)&&X&&kt.drawBuffers(S,F),kt.viewport(C),kt.scissor(V),kt.setScissorTest(k),dt){let Dt=Bt.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,Dt.__webglTexture,G)}else if(wt){let Dt=Bt.get(S.texture),qt=N||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Dt.__webglTexture,G||0,qt)}w=-1},this.readRenderTargetPixels=function(S,N,G,X,F,dt,wt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){kt.bindFramebuffer(R.FRAMEBUFFER,Lt);try{let Dt=S.texture,qt=Dt.format,Qt=Dt.type;if(!ne.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-X&&G>=0&&G<=S.height-F&&R.readPixels(N,G,X,F,te.convert(qt),te.convert(Qt),dt)}finally{let Dt=P!==null?Bt.get(P).__webglFramebuffer:null;kt.bindFramebuffer(R.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,X,F,dt,wt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){let Dt=S.texture,qt=Dt.format,Qt=Dt.type;if(!ne.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-X&&G>=0&&G<=S.height-F){kt.bindFramebuffer(R.FRAMEBUFFER,Lt);let Ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.bufferData(R.PIXEL_PACK_BUFFER,dt.byteLength,R.STREAM_READ),R.readPixels(N,G,X,F,te.convert(qt),te.convert(Qt),0);let he=P!==null?Bt.get(P).__webglFramebuffer:null;kt.bindFramebuffer(R.FRAMEBUFFER,he);let ye=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await du(R,ye,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,dt),R.deleteBuffer(Ut),R.deleteSync(ye),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,G=0){S.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let X=Math.pow(2,-G),F=Math.floor(S.image.width*X),dt=Math.floor(S.image.height*X),wt=N!==null?N.x:0,Lt=N!==null?N.y:0;E.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,wt,Lt,F,dt),kt.unbindTexture()},this.copyTextureToTexture=function(S,N,G=null,X=null,F=0){S.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let dt,wt,Lt,Dt,qt,Qt,Ut,he,ye,be=S.isCompressedTexture?S.mipmaps[F]:S.image;G!==null?(dt=G.max.x-G.min.x,wt=G.max.y-G.min.y,Lt=G.isBox3?G.max.z-G.min.z:1,Dt=G.min.x,qt=G.min.y,Qt=G.isBox3?G.min.z:0):(dt=be.width,wt=be.height,Lt=be.depth||1,Dt=0,qt=0,Qt=0),X!==null?(Ut=X.x,he=X.y,ye=X.z):(Ut=0,he=0,ye=0);let Qe=te.convert(N.format),de=te.convert(N.type),Ot;N.isData3DTexture?(E.setTexture3D(N,0),Ot=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Ot=R.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Ot=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let Vn=R.getParameter(R.UNPACK_ROW_LENGTH),pe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),vn=R.getParameter(R.UNPACK_SKIP_PIXELS),qi=R.getParameter(R.UNPACK_SKIP_ROWS),nn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,be.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,be.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Dt),R.pixelStorei(R.UNPACK_SKIP_ROWS,qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qt);let Ls=S.isDataArrayTexture||S.isData3DTexture,Me=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let In=Bt.get(S),Ds=Bt.get(N),cn=Bt.get(In.__renderTarget),oi=Bt.get(Ds.__renderTarget);kt.bindFramebuffer(R.READ_FRAMEBUFFER,cn.__webglFramebuffer),kt.bindFramebuffer(R.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let li=0;li<Lt;li++)Ls&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Bt.get(S).__webglTexture,F,Qt+li),S.isDepthTexture?(Me&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,F,ye+li),R.blitFramebuffer(Dt,qt,dt,wt,Ut,he,dt,wt,R.DEPTH_BUFFER_BIT,R.NEAREST)):Me?R.copyTexSubImage3D(Ot,F,Ut,he,ye+li,Dt,qt,dt,wt):R.copyTexSubImage2D(Ot,F,Ut,he,ye+li,Dt,qt,dt,wt);kt.bindFramebuffer(R.READ_FRAMEBUFFER,null),kt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Me?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Ot,F,Ut,he,ye,dt,wt,Lt,Qe,de,be.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Ot,F,Ut,he,ye,dt,wt,Lt,Qe,be.data):R.texSubImage3D(Ot,F,Ut,he,ye,dt,wt,Lt,Qe,de,be):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,F,Ut,he,dt,wt,Qe,de,be.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,F,Ut,he,be.width,be.height,Qe,be.data):R.texSubImage2D(R.TEXTURE_2D,F,Ut,he,dt,wt,Qe,de,be);R.pixelStorei(R.UNPACK_ROW_LENGTH,Vn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,vn),R.pixelStorei(R.UNPACK_SKIP_ROWS,qi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,nn),F===0&&N.generateMipmaps&&R.generateMipmap(Ot),kt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,G=null,X=null,F=0){return S.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,S=arguments[2],N=arguments[3],F=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,G,X,F)},this.initRenderTarget=function(S){Bt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),kt.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,kt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var na=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ia=class extends an{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Nt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],r=[],a=[],o=new O,l=new Le;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ks=class extends pn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hl=class extends Ks{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nl(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Nr=new O,no=new Nl,io=new Nl,so=new Nl,fl=class extends pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nr.subVectors(s[0],s[1]).add(s[0]),c=Nr);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),no.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,g),io.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,g),so.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(no.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),io.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),so.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(no.calc(l),io.calc(l),so.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uh(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function c1(n,t){let e=1-n;return e*e*t}function h1(n,t){return 2*(1-n)*n*t}function f1(n,t){return n*n*t}function Hs(n,t,e,i){return c1(n,t)+h1(n,e)+f1(n,i)}function u1(n,t){let e=1-n;return e*e*e*t}function d1(n,t){let e=1-n;return 3*e*e*n*t}function p1(n,t){return 3*(1-n)*n*n*t}function m1(n,t){return n*n*n*t}function Gs(n,t,e,i,s){return u1(n,t)+d1(n,e)+p1(n,i)+m1(n,s)}var sa=class extends pn{constructor(t=new Nt,e=new Nt,i=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Nt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(t,s.x,r.x,a.x,o.x),Gs(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ul=class extends pn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(t,s.x,r.x,a.x,o.x),Gs(t,s.y,r.y,a.y,o.y),Gs(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends pn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends pn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends pn{constructor(t=new Nt,e=new Nt,i=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Nt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends pn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y),Hs(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(uh(o,l.x,c.x,h.x,f.x),uh(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:fl,CubicBezierCurve:sa,CubicBezierCurve3:ul,EllipseCurve:Ks,LineCurve:ra,LineCurve3:dl,QuadraticBezierCurve:aa,QuadraticBezierCurve3:pl,SplineCurve:oa}),ml=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new dh[s.type]().fromJSON(s))}return this}},la=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ra(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new aa(this.currentPoint.clone(),new Nt(t,e),new Nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new sa(this.currentPoint.clone(),new Nt(t,e),new Nt(i,s),new Nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ks(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Fi=class n extends tn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,_=[],g=i/2,p=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2));function y(){let v=new O,I=new O,T=0,A=(e-t)/i;for(let P=0;P<=r;P++){let w=[],M=P/r,C=M*(e-t)+t;for(let V=0;V<=s;V++){let k=V/s,K=k*l+o,it=Math.sin(K),j=Math.cos(K);I.x=C*it,I.y=-M*i+g,I.z=C*j,f.push(I.x,I.y,I.z),v.set(it,A,j).normalize(),u.push(v.x,v.y,v.z),d.push(k,1-M),w.push(m++)}_.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let M=_[w][P],C=_[w+1][P],V=_[w+1][P+1],k=_[w][P+1];(t>0||w!==0)&&(h.push(M,C,k),T+=3),(e>0||w!==r-1)&&(h.push(C,V,k),T+=3)}c.addGroup(p,T,0),p+=T}function x(v){let I=m,T=new Nt,A=new O,P=0,w=v===!0?t:e,M=v===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,g*M,0),u.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let V=0;V<=s;V++){let K=V/s*l+o,it=Math.cos(K),j=Math.sin(K);A.x=w*j,A.y=g*M,A.z=w*it,f.push(A.x,A.y,A.z),u.push(0,M,0),T.x=it*.5+.5,T.y=j*.5*M+.5,d.push(T.x,T.y),m++}for(let V=0;V<s;V++){let k=I+V,K=C+V;v===!0?h.push(K,K+1,k):h.push(K+1,K,k),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ms=class extends la{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}},g1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=kh(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,d;if(i&&(r=b1(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)f=n[m],u=n[m+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return $s(r,a,e,o,l,d,0),a}};function kh(n,t,e,i,s){let r,a;if(s===L1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=ph(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=ph(r,n[r],n[r+1],a);return a&&da(a,a.next)&&(Qs(a),a=a.next),a}function Oi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(da(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $s(n,t,e,i,s,r,a){if(!n)return;!a&&r&&E1(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?v1(n,i,s,r):_1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Qs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=x1(Oi(n),t,e),$s(n,t,e,i,s,r,2)):a===2&&y1(n,t,e,i,s,r):$s(Oi(n),t,e,i,s,r,1);break}}}function _1(n){let t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&ls(s,o,r,l,a,c,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function v1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ce(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<f?h<u?h:u:f<u?f:u,_=o>l?o>c?o:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,p=gl(d,m,t,e,i),y=gl(_,g,t,e,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&ls(o,h,l,f,c,u,x.x,x.y)&&Ce(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ls(o,h,l,f,c,u,v.x,v.y)&&Ce(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&ls(o,h,l,f,c,u,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ls(o,h,l,f,c,u,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function x1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!da(s,r)&&zh(s,i,i.next,r)&&Js(s,r)&&Js(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Qs(i),Qs(i.next),i=n=r),i=i.next}while(i!==n);return Oi(i)}function y1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&R1(a,o)){let l=Vh(a,o);a=Oi(a,a.next),l=Oi(l,l.next),$s(a,t,e,i,s,r,0),$s(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function b1(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=kh(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(C1(c));for(s.sort(M1),r=0;r<s.length;r++)e=S1(s[r],e);return e}function M1(n,t){return n.x-t.x}function S1(n,t){let e=w1(n,t);if(!e)return t;let i=Vh(e,n);return Oi(i,i.next),Oi(e,e.next)}function w1(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ls(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Js(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&T1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function T1(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function E1(n,t,e,i){let s=n;do s.z===0&&(s.z=gl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,A1(s)}function A1(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function gl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function C1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ls(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function R1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!P1(n,t)&&(Js(n,t)&&Js(t,n)&&I1(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||da(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function da(n,t){return n.x===t.x&&n.y===t.y}function zh(n,t,e,i){let s=Or(Ce(n,t,e)),r=Or(Ce(n,t,i)),a=Or(Ce(e,i,n)),o=Or(Ce(e,i,t));return!!(s!==r&&a!==o||s===0&&Fr(n,e,t)||r===0&&Fr(n,i,t)||a===0&&Fr(e,n,i)||o===0&&Fr(e,t,i))}function Fr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Or(n){return n>0?1:n<0?-1:0}function P1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Js(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function I1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vh(n,t){let e=new _l(n.i,n.x,n.y),i=new _l(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ph(n,t,e,i){let s=new _l(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _l(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function L1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ws=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];mh(t),gh(i,t);let a=t.length;e.forEach(mh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,gh(i,e[l]);let o=g1.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function mh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function gh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var js=class n extends tn{constructor(t=new Ms([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;Ws.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Ws.isClockWise(y)===!0&&(m[g]=y.reverse())}let _=Ws.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=_.length;g<p;g++){let y=_[g],x=y[0]+f,v=y[1]+f,I=y[2]+f;i.push(x,v,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return D1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function D1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var tr=class n extends tn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new O,u=new O,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let y=[],x=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let T=I/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+x*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(T+v,1-x),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let x=h[p][y+1],v=h[p][y],I=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&d.push(x,v,T),(p!==i-1||l<Math.PI)&&d.push(v,I,T)}this.setIndex(d),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Br(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function U1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ss=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends Ss{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=t,o=2*e-i;break;case vc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:a=t,l=2*i-e;break;case vc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*_+.5*m,v=d*g-d*_;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+y*a[c+I]+x*a[l+I]+v*a[f+I];return r}},xl=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},yl=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&U1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Wo;var Bi=class extends En{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Wr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends En{};bl.prototype.ValueTypeName="color";var Ml=class extends En{};Ml.prototype.ValueTypeName="number";var Sl=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ca=class extends En{InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends En{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Wr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends En{};wl.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},N1=new Tl,El=class{constructor(t){this.manager=t!==void 0?t:N1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fl="\\[\\]\\.:\\/",F1=new RegExp("["+Fl+"]","g"),Ol="[^"+Fl+"]",O1="[^"+Fl.replace("\\.","")+"]",B1=/((?:WC+[\/:])*)/.source.replace("WC",Ol),k1=/(WCOD+)?/.source.replace("WCOD",O1),z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),V1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),H1=new RegExp("^"+B1+k1+z1+V1+"$"),G1=["material","materials","bones","map"],Al=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F1,"")}static parseTrackName(t){let e=H1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Al;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Vi=n=>()=>(n=n*1664525+1013904223>>>0,n/4294967296),Fn=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},X1=`
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}
float ln(float d,float w){float a=max(fwidth(d),1e-5);return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a+.25);}
uniform vec3 hz;uniform float hzD;vec3 haze(vec3 c,float d){return mix(c,hz,(1.-exp(-max(0.,d-14.)/hzD))*.85);}
`,en={hz:{value:new le("#a9cbe6")},hzD:{value:420},refl:{value:null},res:{value:new Nt(1,1)},wet:{value:0},dark:{value:0},sh:{value:new Ae(0,0,0,0)},dl:{value:new O(0,0,0)},crowd:{value:.9},t:{value:0},ring:{value:0},rain:{value:0}},q1="varying vec3 w;varying vec2 v;varying float dz;void main(){v=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;dz=-m.z;gl_Position=projectionMatrix*m;}",Hh=(n,t={})=>new on({uniforms:en,vertexShader:q1,fragmentShader:"varying vec3 w;varying vec2 v;varying float dz;"+X1+n,side:Ve,...t}),Y1=`uniform sampler2D refl;uniform vec2 res;uniform float wet,ring,t;uniform vec4 sh;uniform vec3 dl;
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
 gl_FragColor=vec4(haze(c,dz),1.);}`,Z1=`uniform float crowd,rain;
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
 gl_FragColor=vec4(haze(c,dz),1.);}`,ue=(n,t={})=>new Ye({color:n,side:Ve,...t}),On=n=>{let t=new ia(n);return t.colorSpace=Dn,t.anisotropy=8,t.generateMipmaps=!0,t.minFilter=Kn,t};function pa(n,t,e,i,s,r,a,o=.72){let l=Vi(r),c=26,h=[];for(let f=0;f<c;f++){let u=(f/(c-1)-.5)*2,d=Math.sqrt(1-u*u*.86);h.push([t+u*i*.5+(l()-.5)*i*.06,e-s*d*(.25+.55*l()),s*(.16+.17*l())*(.55+.6*d)])}for(let[f,u,d,m]of[[1,0,0,1.06],[0,-.1,-.14,.96],[2,-.24,-.32,.52]]){n.save(),n.beginPath(),n.rect(t-i,e-s*3,i*2,s*3+s*.02),n.clip(),n.fillStyle=a[f],n.beginPath();for(let[_,g,p]of h)f==2&&g>e-s*.45||(n.moveTo(_+p*m+u*p,g+d*p),n.arc(_+u*p,g+d*p,p*m,0,7));f==1&&(n.moveTo(t,e-s*.3),n.ellipse(t,e-s*.18,i*.5,s*.2,0,0,7)),n.fill(),n.restore()}}function K1(n){let t=Fn(4096,1024),e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,1024),s={day:["#14559f","#1f6db8","#3f93d2","#b5dbee"],rain:["#8f9cb0","#a0acbb","#b8c0c8","#d2d3d0"],dusk:["#8b97aa","#a2abb8","#b9bcc0","#fbe6ad"],gold:["#9d93a6","#bba9ab","#e3bd8c","#fff6c4"]}[n];(n=="dusk"||n=="gold"?[0,.5,.8,.9]:[0,.45,.76,1]).forEach((o,l)=>i.addColorStop(o,s[l])),e.fillStyle=i,e.fillRect(0,0,4096,1024);let r=Vi(n.length*77+5);if(n=="day")for(let[o,l,c,h,f]of[[420,975,330,95,3],[1180,985,300,60,5],[1750,965,400,120,9],[2550,980,280,62,4],[3050,972,360,110,12],[3700,985,260,55,8]])pa(e,o,l,c,h,f,["#f7f8fb","#a9bede","#ffffff"]),pa(e,o+4096,l,c,h,f,["#f7f8fb","#a9bede","#ffffff"]);else{let o={rain:["#8c98aa","#a9b2be","#c3c9cd"],dusk:["#7f8ba1","#b3b7bd","#d8cdb4"],gold:["#8f859f","#b3a5ab","#dcc3a2"]}[n];for(let l=0;l<150;l++){let c=120+Math.pow(r(),.8)*(n=="rain"?780:690),h=(120+r()*460)*(.5+c/1200),f=h*(.05+.07*r()),u=r()*4096;e.fillStyle=o[c>640&&r()<.5?2:r()<.55?0:1],e.globalAlpha=.55+.3*r();for(let d of[0,-4096,4096]){e.beginPath();for(let m=0;m<=40;m++){let _=m/40*6.283,g=1+.25*Math.sin(_*3+l)+.16*Math.sin(_*7+l*2);e[m?"lineTo":"moveTo"](u+d+Math.cos(_)*h*g,c+Math.sin(_)*f*g)}e.fill()}}if(e.globalAlpha=1,n=="gold"||n=="dusk"){let l=e.createLinearGradient(0,n=="gold"?800:826,0,n=="gold"?858:880);l.addColorStop(0,"rgba(255,214,120,0)"),l.addColorStop(.5,n=="gold"?"rgba(252,212,122,.92)":"rgba(255,226,160,.75)"),l.addColorStop(1,n=="gold"?"rgba(255,243,190,1)":"rgba(255,240,196,1)"),e.fillStyle=l,e.fillRect(0,800,4096,224)}}let a=On(t);return a.wrapS=Xs,a}var Gh="#8f3a38",zi="#d9c5b4";var Bl="#2a1c33";function Wh(n,t,e,i){let s=l=>l*i;n.save(),n.scale(i,-i),n.translate(-t,-24),n.fillStyle=Gh,n.fillRect(-36,0,72,14.6);let r=Vi(4);for(let l=0;l<14.6;l+=.16)if(n.fillStyle="rgba(60,14,28,.20)",n.fillRect(t,l,e-t,.025),i>70)for(let c=Math.floor(t)+(l/.16|0)%2*.2;c<e;c+=.4){n.fillStyle="rgba(60,14,28,.22)",n.fillRect(c,l,.025,.16);let h=r();h<.12&&(n.fillStyle=h<.06?"rgba(255,170,140,.13)":"rgba(40,6,24,.16)",n.fillRect(c,l,.4,.16))}let a=(l,c,h,f,u,d=.05)=>{n.fillStyle=u,n.fillRect(l,c,h,f),n.strokeStyle=Bl,n.lineWidth=d,n.strokeRect(l,c,h,f)};a(-36.2,0,72.4,.9,zi),a(-36.2,13.9,72.4,.35,zi),a(-36.5,14.25,73,.45,"#efdfcd"),a(-36.2,9.55,72.4,.22,zi,.03);let o=(l,c,h,f)=>{a(l-h/2-.28,c-.3,h+.56,f+.75,zi),a(l-h/2-.42,c+f+.32,h+.84,.24,"#efdfcd"),a(l-h/2-.42,c-.42,h+.84,.22,"#efdfcd");let u=n.createLinearGradient(0,c+f,0,c);u.addColorStop(0,"#39496f"),u.addColorStop(1,"#6f8fb4"),a(l-h/2,c,h,f,u),n.save(),n.beginPath(),n.rect(l-h/2,c,h,f),n.clip(),n.fillStyle="rgba(205,228,240,.34)",n.beginPath(),n.moveTo(l-h*.1,c),n.lineTo(l+h*.22,c),n.lineTo(l+h*.75,c+f),n.lineTo(l+h*.36,c+f),n.fill(),n.restore(),n.strokeStyle="#e8dccf",n.lineWidth=.07,n.beginPath();for(let d of[-1/6,1/6])n.moveTo(l+h*d,c),n.lineTo(l+h*d,c+f);for(let d=1;d<4;d++)n.moveTo(l-h/2,c+f*d/4),n.lineTo(l+h/2,c+f*d/4);n.stroke(),n.strokeStyle=Bl,n.lineWidth=.045,n.strokeRect(l-h/2,c,h,f)};for(let l of[-1,1]){for(let c=0;c<5;c++){let h=l*(13.2+c*4.6);o(h,1.6,1.7,2.7),o(h,6,1.7,2.6),o(h,10.3,1.5,2.1)}for(let c of[4.2,7.8])o(l*c,1.6,1.6,2.8),o(l*c,10.9,1.25,1.7);a(l*10.4-.5,0,1,14,zi),a(l*35.6-.5,0,1,14,zi),a(l*10.4-.75,0,1.5,.9,"#efdfcd")}a(-1.9,.9,3.8,4.1,zi),a(-1.5,.9,3,3.4,"#1f5148");for(let l of[-1,1]){let c=l<0?-1.42:.04;a(c,.95,1.38,2.5,"#27685a",.04);for(let h=0;h<3;h++)a(c+.2,1.25+h*.72,.98,.6,"#9fc3cf",.03)}a(-1.5,3.55,3,.72,"#5a7fa3",.04),n.lineWidth=.04,n.beginPath();for(let l=-1;l<=1;l+=.5)n.moveTo(l,3.55),n.lineTo(l,4.27);n.stroke(),n.fillStyle=Gh,n.beginPath(),n.moveTo(-10.6,14.6),n.lineTo(0,20.4),n.lineTo(10.6,14.6),n.fill(),n.strokeStyle="#efdfcd",n.lineWidth=.75,n.beginPath(),n.moveTo(-11.3,14.6),n.lineTo(0,20.7),n.lineTo(11.3,14.6),n.closePath(),n.stroke(),n.strokeStyle=Bl,n.lineWidth=.06,n.beginPath(),n.moveTo(-12,14.4),n.lineTo(0,21.15),n.lineTo(12,14.4),n.stroke(),n.fillStyle="#efe3d4",n.beginPath(),n.arc(0,17,1.1,0,7),n.fill(),n.lineWidth=.08,n.stroke(),n.fillStyle="#93a9c0",n.beginPath(),n.arc(0,17,.75,0,7),n.fill(),n.stroke();for(let l=0;l<5;l++)a(-5-l*.35,.9-(l+1)*.18,10+l*.7,.18,l%2?"#cdbdb2":"#dfd0c4",.03);n.restore()}var Hi={run:n=>{n.lineWidth=.13,n.beginPath(),n.arc(.12,-.4,.1,0,7),n.fill(),n.beginPath(),n.moveTo(.05,-.26),n.lineTo(-.05,.05),n.lineTo(.18,.2),n.lineTo(.12,.45),n.moveTo(-.05,.05),n.lineTo(-.18,.25),n.lineTo(-.4,.28),n.moveTo(.05,-.24),n.lineTo(-.2,-.18),n.lineTo(-.28,0),n.moveTo(.05,-.22),n.lineTo(.2,-.05),n.lineTo(.36,-.12),n.stroke()},thr:n=>{n.lineWidth=.13,n.beginPath(),n.arc(0,-.38,.1,0,7),n.fill(),n.beginPath(),n.moveTo(0,-.24),n.lineTo(0,.1),n.lineTo(-.18,.45),n.moveTo(0,.1),n.lineTo(.25,.42),n.moveTo(0,-.2),n.lineTo(-.28,-.3),n.moveTo(0,-.2),n.lineTo(.26,-.05),n.stroke(),n.lineWidth=.05,n.beginPath(),n.moveTo(-.5,-.2),n.lineTo(.4,-.52),n.stroke()},hang:n=>{n.lineWidth=.13,n.beginPath(),n.arc(0,-.16,.1,0,7),n.fill(),n.beginPath(),n.moveTo(-.12,-.45),n.lineTo(-.1,0),n.lineTo(.1,0),n.lineTo(.12,-.45),n.moveTo(0,0),n.lineTo(-.06,.45),n.moveTo(0,0),n.lineTo(.1,.45),n.stroke(),n.lineWidth=.07,n.beginPath(),n.moveTo(-.4,-.47),n.lineTo(.4,-.47),n.stroke()},lift:n=>{n.lineWidth=.13,n.beginPath(),n.arc(0,-.2,.1,0,7),n.fill(),n.beginPath(),n.moveTo(-.25,-.42),n.lineTo(-.18,-.08),n.lineTo(.18,-.08),n.lineTo(.25,-.42),n.moveTo(0,-.05),n.lineTo(0,.15),n.lineTo(-.2,.45),n.moveTo(0,.15),n.lineTo(.2,.45),n.stroke(),n.lineWidth=.07,n.beginPath(),n.moveTo(-.5,-.42),n.lineTo(.5,-.42),n.stroke(),n.fillRect(-.52,-.54,.1,.24),n.fillRect(.42,-.54,.1,.24)},cup:n=>{n.beginPath(),n.moveTo(-.25,-.4),n.lineTo(.25,-.4),n.quadraticCurveTo(.25,.05,.05,.1),n.lineTo(.05,.28),n.lineTo(.2,.38),n.lineTo(-.2,.38),n.lineTo(-.05,.28),n.lineTo(-.05,.1),n.quadraticCurveTo(-.25,.05,-.25,-.4),n.fill(),n.lineWidth=.06,n.beginPath(),n.arc(-.27,-.2,.13,1.5,4.8),n.moveTo(.27,-.07),n.arc(.27,-.2,.13,1.6,-1.6,!0),n.stroke()}};function $1(n,t,e,i,s){let o=t*.018;n.fillStyle="#c79a2b",n.fillRect(0,0,t,e),n.fillStyle="#e6c352",n.fillRect(0,0,t,o*.6),n.strokeStyle="#33220f",n.lineWidth=t*.004,n.strokeRect(1,1,t-2,e-2),n.fillStyle="#3a2a12",n.fillRect(o,o,t-2*o,e-2*o);let l=o*1.7,c=o*1.7,h=(t-2*l)/17,f=(e-2*c)/6;for(let u=0;u<6;u++)for(let d=0;d<17;d++){let m=l+d*h,_=c+u*f,g=(d*7+u*13)%5;n.fillStyle=["#d9ab35","#e0b541","#d2a22e","#dcb03b","#e6bf50"][g],n.fillRect(m+h*.03,_+f*.04,h*.94,f*.92),n.fillStyle="rgba(90,55,10,.28)",n.fillRect(m+h*.03,_+f*.5,h*.94,f*.46);let p=(i[u]||[])[d],y=s?s(u,d):1;p&&p!=" "&&y>.25?(n.save(),n.translate(m+h/2,_+f/2),y<1&&n.scale(1,Math.max(.12,(y-.25)/.75)),n.fillStyle=n.strokeStyle="#2c1b0c",n.lineCap=n.lineJoin="round",Hi[p]?(n.scale(f*.82,f*.82),Hi[p](n)):(n.font=`800 ${f*(p.length>1?.46:.92)}px "Montserrat","Arial Black",sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(p,0,f*.03)),n.restore()):y<1&&(n.fillStyle="#fff0bd",n.fillRect(m+h*.05,_+f*(.1+.5*y),h*.9,f*.18)),n.fillStyle="rgba(50,30,10,.55)",n.fillRect(m,_+f*.49,h,f*.025)}n.save(),n.beginPath(),n.rect(l,c,t-2*l,e-2*c),n.clip(),n.fillStyle="rgba(255,250,215,.33)";for(let u of[.16,.44,.86])n.beginPath(),n.moveTo(t*u,c),n.lineTo(t*(u+.045),c),n.lineTo(t*(u-.06),e),n.lineTo(t*(u-.105),e),n.fill();n.restore()}var nr=(...n)=>{let t=Array(17).fill("");for(let[e,i]of n)(Hi[i]?[i]:[...i]).forEach((s,r)=>t[e+r]=s);return t},Bn=[nr([3,"run"],[5,"SPRINTER"],[14,"cup"]),nr([3,"thr"],[5,"THROWER"],[14,"cup"]),nr([3,"hang"],[5,"TALL ONE"],[14,"cup"]),nr([3,"lift"],[5,"STRONGMAN"],[14,"cup"]),(()=>{let n=nr([2,"412"],[8,"412"],[13,"YOU"]);return n[6]="OF",n})()];function J1(n,t){let e=Fn(512,560),i=e.getContext("2d"),s=Vi(n);i.fillStyle="#5b3f3f",i.beginPath(),i.moveTo(236,540),i.lineTo(246,330),i.lineTo(180,240),i.lineTo(258,300),i.lineTo(330,230),i.lineTo(276,340),i.lineTo(284,540),i.fill();let r=[];for(let a=0;a<34;a++){let o=s()*6.28,l=Math.sqrt(s());r.push([256+Math.cos(o)*l*165,190+Math.sin(o)*l*105,48+s()*34])}for(let[a,o,l]of[["#1f2f33",0,1.1],[t[0],0,1],[t[1],-14,.8],[t[2],-30,.45]]){i.fillStyle=a,i.beginPath();for(let[c,h,f]of r)a==t[2]&&h>200||(i.moveTo(c+o+f*l,h+o),i.arc(c+o,h+o,f*l,0,7));i.fill()}return On(e)}function Xh(){let n=new ea({antialias:!1,preserveDrawingBuffer:!0,alpha:!1});n.outputColorSpace=yi,se.enabled=!1,n.autoClear=!0;let t=new Zs,e=new Nn,i=new $e(40,16/9,.05,900);t.add(e),t.fog=new na("#a9cbe6",30,520);let s,r=[],a=[],o=(L,U,ot=0,ft=0,vt=0,gt=0)=>{let R=new Te(L,U);return R.position.set(ot,ft,vt),R.rotation.y=gt,e.add(R),R},l=new Je(700,700,1,1);l.rotateX(-Math.PI/2);let c=new Te(l,Hh(Y1));t.add(c);let h={},f=new Te(new tr(600,48,24,0,Math.PI*2,0,Math.PI*.52),new Ye({side:qe,fog:!1,depthWrite:!1}));f.renderOrder=-10,e.add(f);let u=(L,U,ot)=>{let ft=new tn;ft.setAttribute("position",new Ee(L.flat(),3)),ft.setAttribute("uv",new Ee(U.flat(),2)),ft.setIndex([0,1,2,0,2,3]);let vt=new Te(ft,ot);return e.add(vt),vt},d=Hh(Z1);for(let L of[-1,1]){let U=L*(L<0?60:55),ot=U+L*34,ft=78;u([[U,2.6,-ft],[U,2.6,ft],[ot,22,ft],[ot,22,-ft]],[[0,0],[2*ft,0],[2*ft,39],[0,39]],d),o(new Se(.5,1.2,ft*2),ue("#c9c7cb"),U,2,0),o(new Se(.4,1.5,ft*2),ue("#a9a7b4"),U-L*.05,.75,0),o(new Se(.1,.32,ft*2),ue("#2b4a93"),U-L*.32,2.2,0),o(new Se(.6,2,ft*2),ue("#d5d2d2"),ot,22.6,0);for(let gt=-10;gt<=10;gt++){o(new Se(.07,4,.07),ue("#5b6178"),ot,25.4,gt*7.6);let R=o(new Je(2.2,1.1),ue(["#2f55a5","#d7a336","#2f6b45","#c6c4cc"][(gt+20)%4]),ot,26.8,gt*7.6+1.1,Math.PI/2)}for(let gt=0;gt<40;gt++)o(new Se(.06,1.1,.06),ue("#565a78"),U-L*.3,3.1,-ft+gt*4);o(new Se(.07,.07,ft*2),ue("#565a78"),U-L*.3,3.6,0);for(let gt of[-1,1]){let R=new tn;R.setAttribute("position",new Ee([U,0,gt*ft,ot,0,gt*ft,ot,22,gt*ft,U,0,gt*ft,ot,22,gt*ft,U,2.6,gt*ft],3)),e.add(new Te(R,ue("#8f6a66")))}let vt=U-L*3.6;for(let gt=0;gt<13;gt++){let R=Fn(128,512),re=R.getContext("2d"),$t=["#2d4f9e","#2d4f9e","#d0a13a","#2f6b45","#d8d2ce"][(gt*3+(L>0?1:0))%5];re.fillStyle=$t,re.fillRect(0,0,128,512),re.fillStyle="rgba(20,15,45,.22)",re.fillRect(86,0,42,512),re.save(),re.translate(64,74),re.scale(80,80),re.fillStyle=re.strokeStyle=$t=="#d8d2ce"?"#2d4f9e":"#fff",re.lineCap="round",Hi[["run","thr","hang","lift"][gt%4]](re),re.restore(),re.fillStyle=$t=="#d8d2ce"?"#2d4f9e":"rgba(255,255,255,.8)",re.fillRect(0,128,128,8),o(new Je(1.7,6.8),new Ye({map:On(R),side:Ve}),vt,4.6,-66+gt*11,-L*Math.PI/2),o(new Se(.12,8.6,.12),ue("#3d3a58"),vt,4.3,-66+gt*11-.95)}}let m=Fn(1024,300),_=m.getContext("2d");_.fillStyle="#454357",_.fillRect(0,0,1024,300);for(let L=0;L<13;L++)_.fillStyle="#2f2d42",_.fillRect(L*80,0,14,300),_.fillStyle="#5b596e",_.fillRect(L*80+14,0,5,300);_.fillStyle="#5f5d73",_.fillRect(0,0,1024,18),_.fillStyle="#25233a",_.fillRect(0,270,1024,30);let g=new Ye({map:On(m)}),p=new Nn;e.add(p);for(let L=0;L<9;L++){let U=new Te(new Se(2.8,3,13),[g,g,ue("#38364b"),g,ue("#38364b"),ue("#38364b")]);U.position.set(-55.6,2.5,-60+L*14.2),p.add(U);for(let ot of[-4.8,-3.2,3.2,4.8]){let ft=new Te(new Fi(.55,.55,.3,14),ue("#252338"));ft.rotation.z=Math.PI/2,ft.position.set(-54.2,.55,U.position.z+ot),p.add(ft)}}let y=Fn(4096,1366);Wh(y.getContext("2d"),-36.5,36.5,4096/73),o(new Je(73,24.3),new Ye({map:On(y),transparent:!0,alphaTest:.5}),0,24-12.17,-104);let x=Fn(3072,2560);Wh(x.getContext("2d"),-14.4,14.4,3072/28.8);let v=o(new Je(28.8,24),new Ye({map:On(x),transparent:!0,alphaTest:.5}),0,12,-103.6);{let L=ue("#717a92");s=u([[-37,14.5,-104],[37,14.5,-104],[33,18.6,-112],[-33,18.6,-112]],[[0,0],[1,0],[1,1],[0,1]],L),o(new Se(72,14.4,16),ue("#7a3033"),0,7.2,-112.2);for(let U of[-31,-15,15,31])o(new Se(1.8,4,1.8),ue("#7f3937"),U,19.4,-110);for(let U of[-27,-20,20,27])o(new Se(2.2,2.2,3),ue("#d6cfca"),U,16.6,-105.4);o(new Fi(2,2.2,3.4,8),ue("#e4dbd0"),0,22.6,-110),o(new tr(2,16,8,0,7,0,1.6),ue("#5f9d8b"),0,24.2,-110),o(new Fi(.06,.06,6),ue("#4a4a66"),0,28,-110)}let I=Fn(1710,630),T=On(I),A=o(new Je(14.6,5.5),new Ye({map:T}),0,7.75,-103.1),P=o(new Se(15.1,.25,.8),ue("#cfc3bd"),0,10.65,-103.2);{let L=Fn(2048,256),U=L.getContext("2d"),ot=Vi(9);U.fillStyle="#cdbd9d",U.fillRect(0,0,2048,256);for(let ft=0;ft<32;ft++)for(let vt=0;vt<4;vt++)U.fillStyle=["#d6c7a8","#c9b797","#d1c1a1","#c2b192"][ot()*4|0],U.fillRect(ft*64+1,vt*64+1,62,62);o(new Je(190,8.5),new Ye({map:On(L),side:Ve}),0,4.25,104),o(new Se(190,.5,1.2),ue("#e2d6bd"),0,8.7,104)}{let L=Fn(512,300),U=L.getContext("2d");U.fillStyle="#20407f",U.fillRect(0,0,512,300),U.fillStyle="#252a45",U.fillRect(18,18,476,264),U.fillStyle="rgba(255,255,255,.05)";for(let ot=0;ot<30;ot++)U.fillRect(18,18+ot*9,476,2);U.fillStyle="rgba(190,205,255,.10)",U.beginPath(),U.moveTo(80,18),U.lineTo(190,18),U.lineTo(90,282),U.lineTo(-20,282),U.fill(),a.push(o(new Je(24,13),new Ye({map:On(L),side:Ve}),24,16.4,103.2,Math.PI));for(let ot of[15,33])a.push(o(new Se(.7,12,.7),ue("#33405f"),ot,6,103.6));a.push(o(new Se(2,12,1),ue("#2b2f49"),39,14,103.4))}for(let[L,U]of[[-20,90],[22,88],[-30,-70],[30,-72],[8,60]])r.push(o(new Se(.28,20,.28),ue("#4b5270"),L,10,U),o(new Se(3.6,1.5,.4),ue("#dcd8d2"),L,20,U));let w=[["#3d7a3c","#5f9f45","#8cc05c"],["#3a6f43","#56914a","#82b45c"],["#467f3b","#6aa848","#a0cc66"]].map((L,U)=>new Ye({map:J1(11+U*7,L),alphaTest:.5,side:Ve})),M=[],C=(L,U,ot,ft,vt=0)=>{let gt=new Te(new Je(ot*.92,ot),w[ft%3]);gt.position.set(L,vt+ot/2-.2,U),e.add(gt),M.push(gt)};{let L=Vi(21);for(let U=0;U<15;U++)C(-42-U*3.6-L()*2,-98-L()*16,10+L()*4,U),U<9&&C(43+U*5+L()*2,-98-L()*14,9+L()*4,U);for(let U=0;U<60;U++)C(-150+L()*300,112+L()*110,6+L()*6,U);for(let U=0;U<46;U++){let ot=-150+L()*300,ft=116+L()*130,vt=6+L()*7,gt=4+L()*4,R=ue(["#e7dccb","#d9cdbf","#c9a18f"][U%3]),re=ue(["#b9553f","#a84a3c","#c46a4c"][U%3]);o(new Se(vt,gt,vt*.8),R,ot,gt/2,ft);let $t=o(new Fi(.01,vt*.75,3.2,4),re,ot,gt+1.6,ft,Math.PI/4)}}for(let[L,U,ot]of[[1,"#7fa8a6",2],[1,"#9dbfc6",5],[-1,"#8fb3ae",8]]){let ft=new Ms;ft.moveTo(-420,-5);for(let gt=0;gt<=60;gt++){let R=-420+gt*14;ft.lineTo(R,14+(ot==5?16:4)+9*Math.sin(gt*.37+ot)+5*Math.sin(gt*.93+ot*2))}ft.lineTo(420,-5);let vt=new Te(new js(ft),ue(U,{fog:!1}));vt.position.z=L*(ot==5?420:360),e.add(vt)}{let L=new Ms;L.moveTo(20,0);for(let ot of[[50,40],[64,62],[72,78],[82,60],[92,48],[108,26],[140,0]])L.lineTo(ot[0],ot[1]);let U=new Te(new js(L),ue("#a6cbb9",{fog:!1}));U.position.set(-30,0,-330),e.add(U)}let V=Fn(2048,512),k=V.getContext("2d"),K=new Nn;e.add(K);let it=null,j="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ct=0,J=0,mt,Mt,Rt=new on({uniforms:{a:{value:null},d:{value:null},px:{value:new Nt},gd:{value:0},tint:{value:new O(1,1,1)},ink:{value:.6}},vertexShader:j,fragmentShader:`varying vec2 v;uniform sampler2D a,d;uniform vec2 px;uniform vec3 tint;uniform float ink,gd;float z(vec2 o){float q=texture2D(d,v+o*px).x*2.-1.;return (2.*.05*900.)/(900.05-q*(899.95));}
 void main(){vec3 c=texture2D(a,v).rgb*tint;float gr=max(0.,c.g-max(c.r,c.b));c+=vec3(.55,-.42,.30)*gr*gd;float m=z(vec2(0));float e=0.;for(int i=0;i<4;i++){vec2 o=i==0?vec2(1.2,0):i==1?vec2(0,1.2):i==2?vec2(.85,.85):vec2(.85,-.85);float p=z(o),q=z(-o);e=max(e,abs(1./p+1./q-2./m)*m);}float k=smoothstep(.02,.07,e)*ink*smoothstep(330.,60.,m);c=mix(c,vec3(.13,.09,.2),k);gl_FragColor=vec4(c,1.);}`,depthTest:!1}),pt=new Zs,zt=new ys;pt.add(new Te(new Je(2,2),Rt));let Y={day:{hz:"#a9cbe6",d:420,tint:[1,1,1],wet:0,rain:0},rain:{hz:"#c0c5c8",d:240,f:520,tint:[.95,.94,.965],wet:.62,rain:1},dusk:{hz:"#d3cfc6",d:200,f:270,tint:[.93,.92,.94],wet:0,rain:1},gold:{hz:"#e2d2b8",d:300,f:480,tint:[.96,.93,.92],wet:.85,rain:1}},ht=e.children.filter(L=>L.position.z<-95&&L.position.z>-200).concat([s]).map(L=>[L,L.position.z]),Tt="";return{canvas:n.domElement,boardCanvas:I,cam:i,U:en,um:K,atlas:V,board(L,U,ot){ot!==Tt&&(Tt=ot,$1(I.getContext("2d"),1710,630,L,U),T.needsUpdate=!0)},size(L,U){ct=L,J=U,n.setSize(L,U,!1);let ot={type:wn};mt=new dn(L,U,{...ot,samples:4}),mt.depthTexture=new bs(L,U),mt.depthTexture.type=jn,Mt=new dn(L,U,ot),en.refl.value=Mt.texture,en.res.value.set(L,U),Rt.uniforms.px.value.set(1/L,1/U)},crowdSprites(L){for(let ft=0;ft<16;ft++)k.save(),k.translate(ft%16*128,0),L(k,ft),k.restore();it=On(V);let U=new Ye({map:it,alphaTest:.5,side:Ve}),ot=Vi(5);for(let ft of[-1,1])for(let vt=0;vt<4;vt++){let gt=[],R=[],re=[],$t=ft*(ft<0?60:55);for(let kt=0;kt<150;kt++){let fe=-76+kt*1.02+ot()*.5,Bt=ot()*16|0;if(Math.abs((fe+7+78)%14-.5)<1)continue;let E=$t+ft*(.7+vt*1.5),b=2.55+vt*.86,z=gt.length/3,nt=2.9,at=.72;gt.push(E,b,fe-at,E,b,fe+at,E,b+nt,fe+at,E,b+nt,fe-at),R.push(Bt/16,0,(Bt+1)/16,0,(Bt+1)/16,1,Bt/16,1),re.push(z,z+1,z+2,z,z+2,z+3)}let ne=new tn;ne.setAttribute("position",new Ee(gt,3)),ne.setAttribute("uv",new Ee(R,2)),ne.setIndex(re),K.add(new Te(ne,U))}},set(L){let U=Y[L.w];for(let[ot,ft]of ht)ot.position.z=ft+(L.sz||0);f.material.map=h[L.w]||(h[L.w]=K1(L.w)),f.material.needsUpdate=!0,f.rotation.y=L.sky||0,en.hz.value.set(U.hz),en.hzD.value=U.d,t.fog.color.set(U.hz),t.fog.near=20,t.fog.far=U.f||U.d*3,Rt.uniforms.tint.value.set(...U.tint),Rt.uniforms.gd.value={day:.18,rain:.35,dusk:.62,gold:.55}[L.w]??0,Rt.uniforms.ink.value=L.ink??.6,en.wet.value=L.wet??U.wet,en.rain.value=U.rain,en.crowd.value=L.crowd??(U.rain?0:.93),K.visible=!!U.rain&&L.um!==0,en.sh.value.set(...L.sh||[0,0,0,0]),en.ring.value=L.ring||0,en.dl.value.set(...L.dl||[0,0,0]);for(let ot of r)ot.visible=L.poles!==0;for(let ot of a)ot.visible=L.scr!==0;en.t.value=L.t||0,p.visible=L.train!==0},look(L,U,ot,ft=0){i.fov=ot,i.near=.05,i.updateProjectionMatrix(),i.position.set(...L),i.up.set(0,1,0),i.lookAt(...U),i.rotateZ(ft),i.updateMatrixWorld(),f.position.set(L[0],0,L[2]);let vt=Math.atan2(i.position.x-U[0],i.position.z-U[2]);for(let gt of M)gt.rotation.y=vt},proj(L,U,ot){let ft=new O(L,U,ot).applyMatrix4(i.matrixWorldInverse),vt=540/Math.tan(i.fov*Math.PI/360)/-ft.z;return{x:960+ft.x*vt,y:540-ft.y*vt,k:vt,z:-ft.z}},render(){return en.wet.value>0&&(c.visible=!1,e.scale.y=-1,n.setRenderTarget(Mt),n.render(t,i),e.scale.y=1,c.visible=!0),n.setRenderTarget(mt),n.render(t,i),Rt.uniforms.a.value=mt.texture,Rt.uniforms.d.value=mt.depthTexture,n.setRenderTarget(null),n.render(pt,zt),n.domElement}}}var Pe="#17102a",H=(n,t,e)=>n+(t-n)*e,ge=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),At=(n,t,e)=>(e=ge((e-n)/(t-n)),e*e*(3-2*e)),Ze=n=>1-Math.pow(1-ge(n),3),Cn=n=>Math.pow(ge(n),3),Es=n=>(n=ge(n)-1,1+2.7*n*n*n+1.7*n*n),tt=(n,t=0)=>{let e=Math.sin(n*127.1+t*311.7+3.3)*43758.5453;return e-Math.floor(e)};function Z(n,t=!0,e=.36,i=new Path2D){let s=n.length,r=o=>t?n[(o+s)%s]:n[ge(o,0,s-1)],a=o=>{let l=r(o-1),c=r(o),h=r(o+1);return c[2]?[0,0]:[(h[0]-l[0])*e,(h[1]-l[1])*e]};i.moveTo(n[0][0],n[0][1]);for(let o=0;o<(t?s:s-1);o++){let l=r(o),c=r(o+1),h=a(o),f=a(o+1),u=Math.hypot(c[0]-l[0],c[1]-l[1]),d=g=>{let p=Math.hypot(g[0],g[1]);return p>u*.45?u*.45/p:1},m=d(h),_=d(f);i.bezierCurveTo(l[0]+h[0]*m,l[1]+h[1]*m,c[0]-f[0]*_,c[1]-f[1]*_,c[0],c[1])}return t&&i.closePath(),i}function ie(n,t=1){let e=[],i=n.length,s=l=>n[ge(l,0,i-1)];for(let l=0;l<i-1;l++)for(let c=0;c<10;c++){let h=c/10,f=s(l-1),u=s(l),d=s(l+1),m=s(l+2),_=g=>{let p=(d[g]-f[g])*.42,y=(m[g]-u[g])*.42,x=h*h,v=x*h;return(2*v-3*x+1)*u[g]+(v-2*x+h)*p+(-2*v+3*x)*d[g]+(v-x)*y};e.push([_(0),_(1),_(2)])}e.push(n[i-1]);let r=[],a=[];for(let l=0;l<e.length;l++){let c=e[Math.max(0,l-1)],h=e[Math.min(e.length-1,l+1)],f=h[0]-c[0],u=h[1]-c[1],d=Math.hypot(f,u)||1;f/=d,u/=d,r.push([e[l][0]-u*e[l][2],e[l][1]+f*e[l][2]]),a.push([e[l][0]+u*e[l][2],e[l][1]-f*e[l][2]])}let o=new Path2D;if(r.forEach((l,c)=>o[c?"lineTo":"moveTo"](l[0],l[1])),t){let l=e[e.length-1],c=Math.atan2(r[r.length-1][1]-l[1],r[r.length-1][0]-l[0]);o.arc(l[0],l[1],l[2],c,c-Math.PI,!0)}if(a.reverse().forEach(l=>o.lineTo(l[0],l[1])),t){let l=e[0],c=Math.atan2(a[a.length-1][1]-l[1],a[a.length-1][0]-l[0]);o.arc(l[0],l[1],l[2],c,c-Math.PI,!0)}return o.closePath(),o}var yt=(n,t,e,i=e,s=0)=>{let r=new Path2D;return r.ellipse(n,t,e,i,s,0,7),r.closePath(),r},Ht=n=>{let t=new Path2D;return n.forEach((e,i)=>t[i?"lineTo":"moveTo"](e[0],e[1])),t.closePath(),t},W=(n,t=.36)=>Z(n,!1,t),Q1=(()=>{let n=new Path2D;return n.rect(-9e3,-9e3,18e3,18e3),n})(),qh=(n,t,e,i=1,s=0,r=0)=>{let a=new Path2D(Q1);return a.addPath(n,new DOMMatrix([i,0,0,i,t+s*(1-i),e+r*(1-i)])),a},j1=n=>{let t=n.getTransform();return Math.hypot(t.a,t.b)*1920/n.canvas.width||1},Yh=(n,t,e)=>{let i=j1(n),s=t*i;return s<=e?t:(e+(s-e)*.18)/i};function B(n,t,e=3,i=Pe){n.strokeStyle=i,n.lineWidth=e,n.lineCap=n.lineJoin="round",n.stroke(t)}function Vt(n,t,e){n.fillStyle=e,n.fill(t)}var An={x:-.75,y:-.66,rim:"#fdeec4",dim:null};function Zt(n,t){let e=t.L||An;if(n.save(),t.a!=null&&(n.globalAlpha*=t.a),Vt(n,t.p,t.f),t.s||t.rw||t.d){if(n.save(),n.clip(t.p),t.under&&t.under(n),t.s){let i=(t.sw??20)*(An.k||1);n.fillStyle=t.s,n.fill(qh(t.p,e.x*i,e.y*i),"evenodd")}t.rw&&(n.fillStyle=t.r||e.rim,n.fill(qh(t.p,-e.x*t.rw,-e.y*t.rw),"evenodd")),t.d&&t.d(n),n.restore()}t.lw!==0&&B(n,t.p,Yh(n,t.lw??3.2,6),t.ic),t.t&&t.t(n),n.restore()}function $(n,t,e=7,i=Pe){t=t.flat(9).filter(Boolean),n.save(),n.lineJoin=n.lineCap="round",n.strokeStyle=i;for(let s of t)s.no||(n.lineWidth=Yh(n,(s.ow??e)*2,19),n.stroke(s.p));n.restore();for(let s of t)Zt(n,s)}var q=(n,t,e,i,s,r)=>{n.save(),n.translate(t,e),n.rotate(s||0),Array.isArray(i)?n.scale(i[0],i[1]):n.scale(i,i),r(n),n.restore()},As=(n,t,e,i,s)=>{let r=t[0]-n[0],a=t[1]-n[1],o=Math.hypot(r,a),l=ge(o,Math.abs(e-i)+.01,(e+i)*.9995),c=Math.acos(ge((e*e+l*l-i*i)/(2*e*l),-1,1)),h=Math.atan2(a,r)+c*s;return[n[0]+Math.cos(h)*e,n[1]+Math.sin(h)*e]},Zh=(n,t,e)=>{let i=t[0]-n[0],s=t[1]-n[1],r=Math.hypot(i,s);return r<=e?t:[n[0]+i/r*e,n[1]+s/r*e]};function bi(n,t,e,i,s=1,r="#fff"){n.save(),n.globalAlpha*=s,n.translate(t,e),n.rotate(.35),n.fillStyle=r;for(let[a,o,l]of[[1,.07,0],[.8,.06,1.57],[.45,.05,.8],[.45,.05,2.3]])n.save(),n.rotate(l),n.beginPath(),n.moveTo(-i*a,0),n.quadraticCurveTo(0,-i*o,i*a,0),n.quadraticCurveTo(0,i*o,-i*a,0),n.fill(),n.restore();n.beginPath(),n.arc(0,0,i*.13,0,7),n.fill(),n.restore()}function Kh(n,t,e,i,s,r=1){n.save(),n.globalAlpha*=r,n.globalCompositeOperation="screen";let a=n.createRadialGradient(t,e,0,t,e,i);a.addColorStop(0,s),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(t-i,e-i,2*i,2*i),n.restore()}function ei(n,t,e=7,i=1,s=1,r=0){let a=Math.max(2,Math.ceil(t.length*s)),o=t.slice(0,a).map((c,h)=>[c[0]+(tt(h,i)-.5)*2.4,c[1]+(tt(h,i+9)-.5)*2.4,c[2]]),l=Z(o,!!r&&s>=1);n.save(),n.globalAlpha*=.35,B(n,l,e*1.5,"#fff"),n.globalAlpha/=.35,n.globalAlpha*=.96,B(n,l,e*.78,"#fdfcff"),n.restore()}var De={f:"#f4f1f8",s:"#b5add9"},zl={f:"#cfc9e6",s:"#aba1cd"},kl={f:"#e0a537",s:"#ad721f"},ir={f:"#2f63b8",s:"#1f3f86"};function $h(n,t={}){let e=t.v||0,i=t.col||De,s=t.lw||1,r=t.face||"calm",a=t.blush;if(q(n,e*10,-96,1,t.hair||0,y=>{let x=W([[0,10],[-4,-14],[10,-34],[27,-26],[24,-10],[12,-13]],.42);B(y,x,13.5*s,Pe)}),t.band!==0){let y=e>=0?-1:1,x=t.wind||0;for(let v of[0,1]){let I=W([[y*92,-30],[y*(122+v*6),-34+v*16+x*6],[y*(150+v*4),-20+v*24-x*9],[y*(182-v*14),-26+v*34+x*8]]);B(n,I,21,Pe),B(n,I,13,v?ir.s:ir.f)}}let o=yt(0,0,100);if($(n,[{p:o,f:i.f,s:i.s,sw:t.sw??34,rw:t.rim??9,lw:0,d:y=>{if(t.band!==0){let x=Z([[-110,-44,1],[e*30,-62-Math.abs(e)*2],[110,-44,1],[110,-20,1],[e*30,-37],[-110,-20,1]]);Zt(y,{p:x,f:ir.f,s:ir.s,sw:0,lw:3.4*s}),y.save(),y.clip(x),y.fillStyle=ir.s,y.beginPath(),y.rect(An.x<0?46:-110,-70,64,70),y.fill(),y.restore()}}}],10.5*s),t.back)return;let l=e*42,c=t.ey??2,h=1-Math.abs(e)*.12,f=(y,x)=>x,u=31*h,d=l-u,m=l+u*(1-Math.abs(e)*.1),_=(y,x)=>{let v=e&&x*e>0?.78:1;if(r=="calm"||r=="angry")n.save(),n.beginPath(),n.moveTo(y-x*24*v,c-3),n.lineTo(y+x*24*v,c-15),n.lineTo(y+x*30,c+60),n.lineTo(y-x*30,c+60),n.closePath(),n.clip(),Vt(n,yt(y,c+1,10.5*v,16),Pe),n.restore(),B(n,W([[y-x*17*v,c-4],[y+x*0,c-10],[y+x*20*v,c-15]]),5*s),Vt(n,yt(y+2-x*3,c-3,3.8,3.2),"#fff"),B(n,W([[y-x*18*v,c-16-(r=="angry"?-3:0)],[y+x*21*v,c-34]],0),6*s);else if(r=="tired"||r=="grit"||r=="pant"){let I=r=="grit"?2:0;n.save(),n.beginPath(),n.rect(y-40,c-6,80,60),n.clip(),Vt(n,yt(y,c-2,14*v,20),Pe),n.restore(),B(n,W([[y-21*v,c-7],[y+21*v,c-7]],0),6.5*s),B(n,W([[y-x*20*v,c-24+I*4],[y,c-32],[y+x*22*v,c-31-I*3]]),6.5*s)}else r=="sad"?(Vt(n,yt(y,c+2,10.5*v,17),Pe),Vt(n,yt(y+3,c-5,4,4.6),"#fff"),B(n,W([[y-20*v,c-15],[y+20*v,c-15]]),4*s),B(n,W([[y-x*18*v,c-38],[y,c-34],[y+x*20*v,c-24]]),6*s)):r=="shock"&&(Zt(n,{p:yt(y,c,17*v,21),f:"#fff",lw:4}),Vt(n,yt(y,c,6,8),Pe))};if(_(d,-1),e<.98&&_(m,1),a||r=="tired"||r=="grit"||r=="pant"||r=="sad"){n.fillStyle="#f3a9c2";for(let[y,x]of[[d-8,1],[m+8,e>.5?.55:1]])n.beginPath(),n.ellipse(y,c+27,17*x,8.5,0,0,7),n.fill()}let g=l*1.12,p=42;if(r=="grit"){let y=new Path2D;y.roundRect(g-14,p-10,28,18,7),Zt(n,{p:y,f:"#fff",lw:6}),B(n,W([[g-13,p-1],[g+13,p-1]],0),4);for(let x of[-5,5])B(n,W([[g+x,p-9],[g+x,p+7]],0),3.6)}else r=="pant"?Zt(n,{p:yt(g,p+1,9,11),f:"#8f2f46",lw:6}):r=="shock"?Zt(n,{p:yt(g,p+4,8,12),f:"#7a2540",lw:5}):r=="sad"?B(n,W([[g-14,p+1],[g-4,p-3],[g+6,p+3],[g+14,p]]),5*s):B(n,W([[g-13,p],[g+13,p]],0),5.5*s);if(t.sweat)for(let[y,x,v]of t.sweat){let I=Z([[y,x-15*v,1],[y+8*v,x+3*v],[y,x+11*v],[y-8*v,x+3*v]]);Zt(n,{p:I,f:"#dff3fd",s:"#8ec7e6",sw:4,lw:3})}t.vein&&(n.save(),n.translate(38,-66),B(n,(()=>{let y=new Path2D;for(let x=0;x<4;x++){let v=x*Math.PI/2;y.moveTo(Math.cos(v)*4-Math.sin(v)*13,Math.sin(v)*4+Math.cos(v)*13),y.quadraticCurveTo(Math.cos(v)*4,Math.sin(v)*4,Math.cos(v)*4+Math.sin(v)*13,Math.sin(v)*4-Math.cos(v)*13)}return y})(),6,"#e2445c"),n.restore())}var mn=(n,t,e,i,s,r=1,a="open",o=2.6,l=6)=>{let c=f=>f.map(u=>{let d=u[0]*r*i,m=u[1]*i;return[n+d*Math.cos(e)-m*Math.sin(e),t+d*Math.sin(e)+m*Math.cos(e),u[2]*i]}),h=f=>({p:ie(c(f)),f:s.f,s:s.s,sw:l,lw:o});if(a=="fist"){let f=c([[-15,2,0],[-18,20,0],[-13,36,0],[2,41,0],[16,36,0],[20,20,0],[15,2,0]]).map(u=>[u[0],u[1]]);return[{p:Z(f),f:s.f,s:s.s,sw:l*1.2,lw:o,t:u=>{for(let d=0;d<3;d++){let m=c([[-8+d*8,22+(d==1?2:0),0],[-9+d*8.5,38,0]]);B(u,W(m),o*.9)}B(u,W(c([[-15,22,0],[0,19,0],[16,23,0]])),o*.9)}},h([[16,6,5],[18,18,5.5],[7,24,5]])]}return[h([[11,30,5.4],[12,46,4.8],[10,57,3.6]]),h([[4,32,5.6],[4,50,5],[2,62,3.8]]),h([[-3,31,5.4],[-5,48,4.8],[-6,59,3.6]]),{p:Z(c([[-13,0,0],[-15,18,0],[-11,34,0],[1,38,0],[14,34,0],[16,18,0],[12,0,0]]).map(f=>[f[0],f[1]])),f:s.f,s:s.s,sw:l,lw:o},h([[13,10,5.4],[20,23,5],[20,36,3.8]])]},Gt=(n,t)=>({f:n,s:t}),Cs=(n,t,e,i,s,r)=>q(n,t,e,s,i,a=>{let o=new Path2D;o.roundRect(-26,-17,52,34,6),$(a,[{p:o,f:"#4a4b57",s:"#2d2d3b",sw:10,rw:3,r:"#8b8c97",lw:3}],5),a.fillStyle="#b9bac2",a.font="800 13px Montserrat",a.textAlign="center",a.textBaseline="middle",r!==0&&a.fillText("1000 LB",2,1,42)});function gn(n,t={}){let e=t.back,i=t.col||De,s=t.tank||kl,r=t.breath||0,a=t.arms||"down",o=t.step||0,l=t.lean||0;q(n,0,0,1,l,c=>{let h=150+r*3,f=330,u=[],d=(T,A)=>{let P=1-A*.13,w=T*(26+A*2),M=f-4,C=M+112*P,V=C+100*P;return[{p:ie([[T*27,M,33],[w,C,25],[T*(30+A*6),V,21]]),f:t.pant?.f||"#2b3769",s:t.pant?.s||"#1b2148",sw:16,rw:6,t:k=>B(k,W([[w-12,C+4],[w+8,C-4]]),2.6)},{p:Z([[T*30-20+A*4,V+34],[T*30-23,V+14],[T*30,V+6],[T*30+23,V+14],[T*30+20+A*4,V+34],[T*30+2,V+42+A*10]]),f:"#e9e4ee",s:"#9d96bd",sw:9,lw:3}]},m=(T,A)=>{let P=1-A*.13;Cs(c,T*(30+A*5),f+212*P,0,.9)},_={},g=T=>{let A=[T*82,h+22],P,w,M,C="open";if(a=="down"){let V=(t.swing||0)*T;P=[T*(108+V*0),h+112],w=[T*(106-V*3),h+196-Math.abs(V)*10],M=0}else a=="up"?(w=t.hands?[t.hands[T<0?0:1][0],t.hands[T<0?0:1][1]]:[T*118,-150],P=As(A,w,118,112,T*-1),M=Math.PI,C="fist"):(w=t.hands[T<0?0:1],P=As(A,w,100,96,T*(t.bend||-1)),M=t.ha||0,C=t.kind||"open");return _[T]={w,ang:M,k:C},[{p:ie([[A[0]-T*6,A[1]-4,27],[H(A[0],P[0],.42)+T*3,H(A[1],P[1],.42),25],[P[0],P[1],19.5],[H(P[0],w[0],.35)+T*2,H(P[1],w[1],.35),20.5],[w[0],w[1],13]]),f:i.f,s:i.s,sw:13,rw:6,lw:3.2,t:V=>{B(V,W([[P[0]-T*4,P[1]-46],[P[0]+T*5,P[1]-20]]),2.4,"#8c83b8"),B(V,W([[H(P[0],w[0],.2),H(P[1],w[1],.2)],[H(P[0],w[0],.62)+T*3,H(P[1],w[1],.62)]]),2.2,"#8c83b8")}},mn(w[0],w[1],M,1,i,-T,C)]},p={p:Z([[-34,78,1],[-29,110],[-46,132],[-88,150],[-84,206,1],[84,206,1],[88,150],[46,132],[29,110],[34,78,1]]),f:i.f,s:i.s,sw:12,lw:3.2,d:T=>{T.fillStyle=i.s,T.beginPath(),T.ellipse(6,84,46,30,0,0,7),T.fill()},t:T=>{if(!e)for(let A of[-1,1])B(T,W([[A*14,124],[A*9,142],[A*3,154]]),2.6,"#8c83b8"),B(T,W([[A*18,160],[A*48,151]]),2.6,"#8c83b8")}},y=e?14:42,x={p:Z([[-66,h-2,1],[-44,h-4,1],[-36,h+y*.7],[0,h+y],[36,h+y*.7],[44,h-4,1],[66,h-2,1],[68,h+40],[82,h+74,1],[72,f-62],[70,f+14,1],[-70,f+14,1],[-72,f-62],[-82,h+74,1],[-68,h+40]]),f:s.f,s:s.s,sw:26,rw:10,lw:3.6,t:T=>{if(B(T,W([[-58,h+96],[-40,h+104],[-24,h+100]]),2.6,"#8f5a16"),B(T,W([[60,h+110],[42,h+126]]),2.6,"#8f5a16"),!e&&!t.nopatch){T.save(),T.translate(34,h+112);let A=new Path2D;A.rect(-20,-15,40,30),Vt(T,A,"#ecc065"),T.setLineDash([7,5]),B(T,A,2.6,"#9a6a1c"),T.restore()}}},v=t.sash===0?[]:[{p:Z([[-73,f-28,1],[0,f-18],[73,f-30,1],[73,f-8,1],[0,f+4],[-73,f-6,1]]),f:"#a14a72",s:"#6d2f55",sw:9,lw:3}];t.legs!==0&&u.push(d(-1,ge(o)),d(1,ge(-o)));let I=a!="down";if($(c,[u,p,a=="down"?[g(-1),g(1)]:[],x,v,a!="down"?[g(-1),g(1)]:[]],8.5),t.legs!==0&&t.sash!==0&&$(c,[{p:Z([[34,f-20],[58,f-12],[60,f+80],[70+4*Math.sin(t.t*3||0),f+176,1],[34,f+182,1],[40,f+80]]),f:"#a14a72",s:"#6d2f55",sw:12,lw:3,t:T=>B(T,W([[48,f+6],[50,f+168]]),2.4,"#4d1f3e")},{p:yt(48,f-14,17,15),f:"#b2547d",s:"#7a3660",sw:7,lw:3}],5),t.legs!==0&&(m(-1,ge(o)),m(1,ge(-o))),t.cuffs!==0)for(let T of[-1,1]){let A=_[T];Cs(c,A.w[0]-Math.sin(A.ang)*-6,A.w[1]+(A.ang?8:-8),A.ang?Math.PI:0,.86)}}),q(n,t.hx||0,t.hy||0,1,(t.head||0)+l,c=>$h(c,{...t,back:e}))}function rr(n,t={}){let e=t.col||De,i=t.ph||0,s=t.lean??.2,r=Math.sin(i),a=Math.cos(i),o=[-46,322+4*Math.abs(a)],l=[2,160],c=_=>{let g=Math.sin(_),p=Math.max(0,Math.cos(_)),y=[o[0]+g*78-6,o[1]+214-p*34],x=As(o,y,112,108,-1),v=y,I=p*.5-(g<-.4?.35:0);return{parts:[{p:ie([[o[0],o[1],34],[x[0],x[1],25],[v[0],v[1]-8,20]]),f:"#2b3769",s:"#1b2148",sw:14,lw:3.2},{p:(()=>{let T=(A,P)=>[v[0]+A*Math.cos(I)-P*Math.sin(I),v[1]+A*Math.sin(I)+P*Math.cos(I)];return Z([[...T(-20,14)],[...T(-10,-8)],[...T(20,0)],[...T(50,14)],[...T(52,27)],[...T(-20,28)]])})(),f:"#ece8f1",s:"#9d96bd",sw:9,lw:3}],an:v}},h=_=>{let g=[l[0]+Math.sin(_)*44+22,l[1]+178-Math.abs(Math.sin(_))*8],p=As(l,g,96,94,1);return{h:g,e:p,parts:[{p:ie([[l[0],l[1]+4,28],[H(l[0],p[0],.5),H(l[1],p[1],.5),25],[p[0],p[1],19],[H(p[0],g[0],.4),H(p[1],g[1],.4),20],[g[0],g[1],13]]),f:e.f,s:e.s,sw:12,rw:5,lw:3.2},mn(g[0],g[1],-.1,.95,e,1,"fist")]}},f=h(i),u=h(i+3.14),d=c(i+3.14),m=c(i);$(n,[u.parts],8),Cs(n,u.h[0],u.h[1]-6,0,.8,0),$(n,[m.parts,d.parts],8),Cs(n,m.an[0],m.an[1]-10,0,.8,0),Cs(n,d.an[0],d.an[1]-10,0,.8,0),$(n,[{p:Z([[22,70,1],[30,112],[44,150],[30,190],[-40,186],[-34,140],[-6,110],[-14,70,1]]),f:e.f,s:e.s,sw:10,lw:3},{p:Z([[-34,134,1],[-8,140,1],[16,176],[44,150,1],[52,220],[34,300],[24,342,1],[-94,334,1],[-78,250],[-56,180]]),f:kl.f,s:kl.s,sw:24,rw:8,lw:3.4,t:_=>{B(_,W([[-40,240],[-20,262],[10,266]]),2.6,"#8f5a16"),B(_,W([[-60,290],[-30,300]]),2.6,"#8f5a16")}}],8),$(n,[f.parts],6),Cs(n,f.h[0],f.h[1]-6,0,.84,0),q(n,t.hx??34,(t.hy??-6)+3*a*r,1,t.head??.06,_=>$h(_,{v:.62,face:"grit",sweat:[[-10,-58,1],[-86,-44,1.2],[-97,-8,.7]],...t}))}function tg(n,t){let e=t.skin,i=t.hair||{f:"#2b1d2b",s:"#170f1d"},s=t.w||38,r=t.h||59,a=t.v||0,o=t.mouth||"flat",l=t.lw||2.6,c=t.ow||5,h=t.jaw||.72,f={p:Z([[-s,-26],[-s*.98,8],[-s*h,r*.66],[-s*.3,r],[s*.3,r],[s*h,r*.66],[s*.98,8],[s,-26],[s*.6,-60],[-s*.6,-60]]),f:e.f,s:e.s,sw:t.fsw??19,rw:t.frw??0,lw:l},u=d=>({p:yt(d*(s+3),4,8,13),f:d*An.x>0?e.f:e.s,lw:l});t.under&&t.under(n),$(n,[u(-1),u(1),f],c),n.save(),n.translate(a*9,0);for(let d of[-1,1]){let m=d*s*.42,_=(t.eye||1)*.7;t.closed?B(n,W([[m-9,2],[m,5],[m+9,2]]),l*1.1):(Zt(n,{p:Z([[m-9.5*_,1],[m,-5.5*_],[m+9.5*_,1],[m,4.5*_]]),f:"#fbf8f6",lw:0}),B(n,W([[m-10.5*_,1],[m,-6.2*_],[m+10.5*_,.5]]),l*1.05),Vt(n,yt(m+a*3,-.4,3.5,4.4*_),t.iris||Pe),B(n,W([[m-8*_,-9.5*_],[m,-11*_],[m+8*_,-9*_]]),1.2,e.s),Vt(n,yt(m+a*3+1.2,-2.4,1.2,1.4),"#fff"));let g=-15-(t.brow||0),p=t.angry||0;B(n,W([[m-d*11,g+p],[m,g-3.5],[m+d*12,g+1-p*.3]]),t.bw||4.4,i.s)}B(n,W([[2,2],[6,17],[-1,20]]),l*.8,e.l||Pe),o=="flat"?B(n,W([[-9,33],[0,34],[9,33]]),l):o=="smile"?B(n,W([[-12,30],[0,36],[13,29]]),l):o=="o"?Zt(n,{p:yt(0,34,4.5,6),f:"#6d2438",lw:l*.8}):o=="teeth"&&Zt(n,{p:Z([[-18,28,1],[0,25],[18,28,1],[13,38],[0,41],[-13,38]]),f:"#fdfaf5",lw:l,t:d=>{B(d,W([[-15,33],[15,33]],0),l*.45);for(let m=-3;m<4;m++)B(d,W([[m*4.6,27],[m*4.6,39]],0),l*.4)}}),t.mous&&Zt(n,{p:Z([[-13,26,1],[0,21],[13,26,1],[0,25.5]]),f:"#a7a0ab",lw:l*.6}),n.restore(),t.over&&t.over(n)}var Vl={short:n=>t=>$(t,[{p:Z([[-43,2,1],[-45,-30],[-30,-60],[0,-68],[32,-60],[45,-30],[43,2,1],[36,-22],[22,-34],[-10,-30],[-34,-32]]),f:n.f,s:n.s,sw:12,lw:2.4}],4),buzz:n=>t=>$(t,[{p:Z([[-42,-14,1],[-42,-38],[-24,-62],[24,-62],[42,-38],[42,-14,1],[30,-33],[-30,-33]]),f:n.f,s:n.s,sw:10,lw:2.2}],4),bob:n=>t=>$(t,[{p:Z([[-46,34,1],[-54,-10],[-40,-58],[0,-70],[40,-58],[54,-10],[46,34,1],[34,24],[36,-20],[18,-34],[-20,-28],[-36,-16],[-34,24]]),f:n.f,s:n.s,sw:14,lw:2.4}],4),long:n=>t=>$(t,[{p:Z([[-52,86,1],[-56,0],[-42,-56],[0,-70],[42,-56],[56,0],[52,86,1],[34,80],[37,-10],[0,-40],[-37,-10],[-34,80]]),f:n.f,s:n.s,sw:14,lw:2.4}],4),curly:n=>t=>{let e=new Path2D;for(let i=0;i<13;i++){let s=2.75+i*.31,r=Math.cos(s)*48,a=Math.sin(s)*46-18;e.moveTo(r+17,a),e.arc(r,a,17,0,7)}$(t,[{p:e,f:n.f,lw:0}],4),$(t,[{p:Z([[-44,-14],[-30,-58],[0,-68],[30,-58],[44,-14],[26,-34],[0,-38],[-26,-34]]),f:n.f,s:n.s,sw:10,lw:0,no:1}],0)},spike:n=>t=>$(t,[{p:Z([[-42,6,1],[-48,-30],[-52,-54],[-34,-58],[-30,-82],[-10,-72],[4,-92],[18,-74],[38,-82],[40,-56],[52,-46],[45,-16],[42,6,1],[34,-22],[18,-34],[2,-24],[-12,-36],[-30,-22]]),f:n.f,s:n.s,sw:12,lw:2.6,t:e=>{for(let[i,s,r,a]of[[-26,-62,-20,-40],[2,-74,2,-40],[28,-64,22,-42]])B(e,W([[i,s],[(i+r)/2+3,(s+a)/2],[r,a]]),2,n.s)}}],4),slick:n=>t=>$(t,[{p:Z([[-50,14,1],[-53,-30],[-55,-74],[-44,-88,1],[-34,-82],[-25,-93,1],[-14,-85],[-3,-95,1],[9,-86],[20,-95,1],[30,-85],[42,-91,1],[54,-72],[54,-30],[50,14,1],[45,-20],[38,-34,1],[-38,-34,1],[-45,-20]]),f:n.f,s:n.s,sw:18,lw:2.8,t:e=>{for(let i of[-24,-8,8,24])B(e,W([[i,-36],[i+2,-60],[i+10,-80]]),2.2,n.s)}}],4),cap:n=>t=>{$(t,[{p:Z([[-46,-18,1],[-44,-46],[-24,-68],[10,-70],[40,-50],[47,-18,1],[0,-25]]),f:n.f,s:n.s,sw:14,lw:2.6,t:e=>B(e,W([[6,-69],[14,-48],[14,-24]]),2.2)},{p:Z([[-48,-20,1],[0,-30],[50,-22,1],[56,-12],[10,-17],[-48,-12,1]]),f:n.b||n.f,s:n.s,sw:4,lw:2.6}],4)},beanie:n=>t=>$(t,[{p:Z([[-46,-14,1],[-46,-44],[-20,-72],[20,-72],[46,-44],[46,-14,1],[0,-22]]),f:n.f,s:n.s,sw:14,lw:2.6,t:e=>B(e,W([[-46,-26],[0,-36],[46,-26]]),2.4)}],4),pony:n=>t=>Vl.short(n)(t)};function ce(n,t={}){let e=t.skin||Yt[0],i=t.b||1,s=(t.sw||78)*i,r=(t.wa||54)*i,a=(t.hp||56)*i,o=-(t.sh||590),l=-(t.hip||345),c=t.st||0,h=t.top||{f:"#2f55a0",s:"#1f3873"},f=t.pant||{f:"#2c3767",s:"#1b2147"},u=t.ar||20*i,d=t.lr||29*i,m=t.back,_=t.ow||3.7,g=t.lw||2.1,p=t.ph,y=p!=null?Math.abs(Math.cos(p))*9:0,x=An.k;An.k=An.m||1,n.save(),n.translate(0,y),p!=null&&n.rotate(Math.sin(p)*.016);let v=pt=>{let zt=p!=null?Math.sin(p)*pt:0,Y=Math.max(0,zt),ht=1-Y*.1,Tt=pt*a*.52,lt=pt*(a*.66)+(p!=null?-pt*7:0),L=(-26-y)*1+-Y*84+(zt<0?6:0),U=[Tt+pt*2+(Y?pt*7*Y:0),H(l,L,.5)+Y*10],ot=t.leg?.[pt<0?0:1],ft=t.shorts,vt=R=>ie(R),gt=[];return ft?(gt.push({p:vt([[Tt,l,d*.9],[U[0],U[1]-34,d*.94],[U[0],U[1],d*.7],[U[0]+pt*2,U[1]+60,d*.78],[lt,L-14,d*.46]]),f:e.f,s:e.s,sw:14*i,rw:t.rw??5,lw:g,t:R=>B(R,W([[U[0]-9,U[1]+3],[U[0]+7,U[1]+7]]),2,e.l)}),gt.push({p:Ht([[lt-14,L-34],[lt+14,L-34],[lt+15,L],[lt-15,L]]),f:"#f2eff2",s:"#b4adc6",sw:8,lw:g})):gt.push({p:vt([[Tt,l,d*1.04],[H(Tt,U[0],.5)+pt*3,H(l,U[1],.5),d*.98],[U[0],U[1],d*.74],[H(U[0],lt,.4)+pt*3,H(U[1],L,.4),d*.74],[lt,L-8,d*(t.cuffw||.54)]]),f:f.f,s:f.s,sw:15*i,rw:t.rw??5,lw:g,t:R=>B(R,W([[U[0]-14,U[1]+8],[U[0]+8,U[1]-2]]),2,f.s)}),gt.push({p:Z([[lt-13*i,L-12],[lt+13*i,L-12],[lt+(pt>0?26:15)*i,L+10+Y*10],[lt+(pt>0?23:12)*i,L+24+Y*14],[lt-(pt<0?23:12)*i,L+24+Y*14],[lt-(pt<0?26:15)*i,L+10+Y*10]]),f:(t.shoe||Gt("#2d2a3d","#1c1930")).f,s:(t.shoe||Gt("#2d2a3d","#1c1930")).s,sw:9,lw:g,t:R=>B(R,W([[lt-14,L+15+Y*12],[lt+14,L+15+Y*12]]),2,"#e8e4ea")}),{q:zt,A:gt}},I=v(-1),T=v(1),A=pt=>{let zt=[pt*(s-u*.5),o+26],Y=t.arms?.[pt<0?0:1],ht=p!=null?Math.sin(p)*-pt:0,Tt=t.la||118,lt=t.lb||112,L=Y?[Y[0],Y[1]]:[pt*(s+(i>1.2?6:-2))-pt*Math.max(0,ht)*44,o+26+(Tt+lt)*(.965-.16*Math.max(0,ht))];L=Zh(zt,L,Tt+lt);let U=As(zt,L,Tt,lt,Y?.[2]??-pt),ot=Y?.[3]??Math.atan2(L[1]-U[1],L[0]-U[0])-Math.PI/2,ft=t.sleeve??1,vt=ft?h:e,gt=[];gt.push({p:ie([[zt[0],zt[1],u*1.12],[H(zt[0],U[0],.38)+pt*(t.bic||0),H(zt[1],U[1],.45),u*(t.bk||1)],[U[0],U[1],u*.8],[H(U[0],L[0],.35),H(U[1],L[1],.35),u*(t.fk||.86)],[L[0],L[1],u*.52]]),f:vt.f,s:vt.s,sw:11*i,rw:t.rw??5,lw:g,t:re=>{B(re,W([[U[0]-pt*2,U[1]-22],[U[0]+pt*4,U[1]-4]]),2,vt.l||vt.s)}});let R=mn(L[0],L[1],ot,.82*(t.hs||1),e,Y?.[5]??-pt,Y?.[4]||"open",2.2,5);return t.wrist&&gt.push({p:ie([[L[0]+Math.sin(ot)*16,L[1]-Math.cos(ot)*16,u*.66],[L[0],L[1],u*.6]]),f:t.wrist,s:"#a8761c",sw:5,lw:2.4}),{A:[...t.wrist?[gt[0],R,gt[1]]:[R,gt[0]]],front:Y?.[6]??!!Y}},P=A(-1),w=A(1),M=t.neck||21*i,C=t.ny||44,V={p:Z([[-M,o-C,1],[-M,o-8],[-s*.62,o+12],[-s*.6,o+84,1],[s*.6,o+84,1],[s*.62,o+12],[M,o-8],[M,o-C,1]]),f:e.f,s:e.s,sw:10,lw:g,d:pt=>{pt.fillStyle=e.s,pt.fillRect(-60,o-C-4,120,22)}},k=t.cut||"crew",K=k=="tank"?52:k=="v"?56:12,it=k=="tank"?.62:.42,j=k=="tank"?.8:1,ct=l+(t.hem??26),J=t.flare||0,mt=k=="oneshoulder"?{p:Z([[-s*.12,o+34],[s*.45,o-2,1],[s*.95,o+10,1],[r*1.12,o+110],[r,ct,1],[-r,ct,1],[-r*1.05,o+130],[-s*.86,o+86,1]]),f:h.f,s:h.s,sw:22*i,rw:t.rw??5,lw:g}:{p:Z([[-s*j,o+(k=="tank"?8:20),k=="tank"?1:0],[-s*it,o-(k=="tank"?4:10),1],[-s*it*.62,o+K*.72],[0,o+(m?8:K)],[s*it*.62,o+K*.72],[s*it,o-(k=="tank"?4:10),1],[s*j,o+(k=="tank"?8:20),k=="tank"?1:0],[s*(k=="tank"?.74:.95),o+78],[r*(i>1.2?1.04:.94),o+176],[r+J,ct,1],[0,ct+(J?10:4)],[-r-J,ct,1],[-r*(i>1.2?1.04:.94),o+176],[-s*(k=="tank"?.74:.95),o+78]]),f:h.f,s:h.s,sw:(t.bsw||22)*i,rw:t.rw??5,lw:g,d:t.bd,t:t.bt||(pt=>{B(pt,W([[-r*.5,o+170],[-r*.2,o+184]]),2,h.s),B(pt,W([[r*.55,o+140],[r*.2,o+160]]),2,h.s)})},Mt=t.shorts?[{p:Z([[-a*1.05,l-12,1],[a*1.05,l-12,1],[a*1.28,l+104,1],[6,l+98,1],[0,l+52],[-6,l+98,1],[-a*1.28,l+104,1]]),f:f.f,s:f.s,sw:20*i,rw:5,lw:g,t:pt=>{for(let zt of[-1,1])B(pt,W([[zt*a*1.24,l+96],[zt*10,l+90]]),4,"#e9e6ee")}}]:[],Rt=I.q>T.q?[I.A,T.A]:[T.A,I.A];$(n,[P.front?[]:P.A,w.front?[]:w.A,Rt,Mt,V,mt],_),t.belt&&$(n,[{p:Z([[-r-2,l-14,1],[0,l-6],[r+2,l-14,1],[r+3,l+16,1],[0,l+26],[-r-3,l+16,1]]),f:"#5a3230",s:"#3a1d25",sw:8,lw:g,t:pt=>{let zt=new Path2D;zt.roundRect(-14,l-6,28,24,5),B(pt,zt,4,"#d6d2d8")}}],3),t.mid&&t.mid(n),$(n,[P.front?P.A:[],w.front?w.A:[]],_-1),t.fr&&t.fr(n),t.fs!==0&&q(n,t.hx||0,o-(t.hy||78),(t.fs||1)*.83,t.ht||0,pt=>{if(m){let zt=t.hair;$(pt,[{p:Z([[-42,-20],[-40,20],[-20,46],[20,46],[40,20],[42,-20],[26,-62],[-26,-62]]),f:zt.f,s:zt.s,sw:14,lw:2.4}],5),t.hst=="long"&&$(pt,[{p:Z([[-44,0],[-50,90,1],[50,90,1],[44,0]]),f:zt.f,s:zt.s,sw:14,lw:2.4}],5),t.hst=="cap"&&$(pt,[{p:Z([[-45,-14,1],[-30,-66],[30,-66],[45,-14,1]]),f:t.capc||"#8f8d99",s:"#5d5a70",sw:10,lw:2.4}],5)}else tg(pt,{skin:e,hair:t.hair,over:Vl[t.hst||"short"](t.hair),mouth:t.mouth,closed:t.closed,v:t.v,brow:t.brow,angry:t.angry,mous:t.mous,w:t.fw,h:t.fh,eye:t.eye,...t.face||{}})}),n.restore(),An.k=x}var Yt=[{f:"#f3cdb4",s:"#b98c8d",l:"#8c5f68"},{f:"#a9714f",s:"#6d4040",l:"#4e2a33"},{f:"#6d4332",s:"#43262b",l:"#2c1720"},{f:"#f6e4d6",s:"#bda6b4",l:"#927b90"},{f:"#cf9468",s:"#8f5a50",l:"#6a3d3f"}],Kt={brown:Gt("#5b3126","#351a1e"),dark:Gt("#2c2230","#17111f"),black:Gt("#241d2f","#120d1c"),ginger:Gt("#a4492a","#6b2620"),blond:Gt("#f0dba2","#b9976a"),red:Gt("#8e2f24","#571a20"),grey:Gt("#b7b3bd","#7d798d")},st={teal:Gt("#23857d","#175560"),blue:Gt("#3560b4","#21407f"),green:Gt("#3f8a4a","#285c3f"),yellow:Gt("#d9c23c","#9f8231"),red:Gt("#cf4a4a","#8f2c3f"),white:Gt("#ece6e2","#aaa2b8"),navy:Gt("#31467e","#1e2a57"),grey:Gt("#8f91a2","#5e5f7a"),lav:Gt("#a7a6cf","#7472a5"),char:Gt("#383a4e","#222236")};function ni(n,t,e,i,s,r=0){q(n,t,e,i,r,a=>{B(a,W([[0,-20],[0,190]],0),9),B(a,W([[0,-20],[0,190]],0),4,"#b9b6c4");let o=Z([[-170,20,1],[-120,-70],[0,-112],[120,-70],[170,20,1],[128,2],[86,16,1],[43,-2],[0,14,1],[-43,-2],[-86,16,1],[-128,2]]);$(a,[{p:o,f:s.f,s:s.s,sw:26,lw:3,t:l=>{for(let c of[-86,0,86])B(l,W([[0,-112],[c*.8,-60],[c,14]]),2.4,s.s)}}],5)})}var ve={f:"#e0a27c",s:"#9c5d55",l:"#6d3339"},sr=Gt("#2450a0","#172f66");function Hl(n,t={}){let e=Kt.red,i=t.mouth||"teeth";$(n,[{p:Z([[-50,-20],[-51,16],[-46,54],[-24,78],[24,78],[46,54],[51,16],[50,-20],[34,-58],[-34,-58]]),f:ve.f,s:ve.s,sw:18,lw:3},{p:yt(-55,6,9,16),f:ve.f,lw:3},{p:yt(55,6,9,16),f:ve.s,lw:3}],7),Vl.slick(e)(Object.assign(n));let s=Z([[-51,2,1],[-47,30],[-34,34],[-22,27],[0,24],[22,27],[34,34],[47,30],[51,2,1],[52,40],[42,74],[18,94],[-18,94],[-42,74],[-52,40]]);$(n,[{p:s,f:e.f,s:e.s,sw:18,lw:3,t:o=>{for(let[l,c]of[[-26,66],[-8,76],[12,74],[30,62]])B(o,W([[l,c],[l+3,c+12]]),2.2,e.s)}}],3);let r=(t.v||0)*8;for(let o of[-1,1]){let l=o*21+r;Zt(n,{p:Z([[l-11,1],[l,-6-(t.wide||0)],[l+11,1],[l,5+(t.wide||0)*.6]]),f:"#fbf8f6",lw:0}),B(n,W([[l-12,1],[l,-7-(t.wide||0)],[l+12,0]]),3),Vt(n,yt(l+(t.look||0),-.4,4.4,5.2),"#3f5a74"),Vt(n,yt(l+(t.look||0),-.4,2.2,2.6),Pe),B(n,W([[l-o*13,-13+(t.angry??5)],[l,-19-(t.up||0)],[l+o*14,-15-(t.up||0)]]),6.5,e.s),B(n,W([[l-10,11],[l+8,12]]),1.8,ve.l)}B(n,W([[r-2,0],[r+9,20],[r-6,24]]),2.8,ve.l);for(let o of[-34,-28])B(n,W([[-18,o],[0,o+2],[18,o]]),1.8,ve.l);let a=i=="teeth"?25:18;i!="flat"&&Zt(n,{p:Z([[r-a,40,1],[r,37],[r+a,40,1],[r+a*.7,55],[r,59],[r-a*.7,55]]),f:"#fdf9f1",lw:3.2,t:o=>{B(o,W([[r-a*.85,47],[r+a*.85,47]],0),1.6);for(let l=-3;l<4;l++)B(o,W([[r+l*a*.24,39],[r+l*a*.24,56]],0),1.4)}}),B(n,W([[r-30,38],[r-14,31],[r,33],[r+14,31],[r+30,38]]),6,e.f)}var ar=(n,t={})=>ce(n,{skin:ve,b:1.32,sw:112,wa:50,hp:52,sh:600,hip:345,la:122,lb:112,ar:31,bk:1.12,fk:1.02,bic:8,lr:36,top:sr,cut:"tank",sleeve:0,pant:sr,shorts:1,belt:1,neck:38,ny:30,wrist:"#eab53a",shoe:Gt("#f3f0f3","#aaa2bd"),hs:1.45,...t,hair:Kt.red,fs:0,mid:e=>{for(let i of[-1,1])B(e,W([[i*18,-520],[i*52,-514]]),2.6,"#16305f");t.mid&&t.mid(e)},fr:e=>{q(e,t.hx||0,-690+(t.fy||0),t.fsz||.86,0,i=>Hl(i,t.fc||{})),t.fr&&t.fr(e)}});var ma=Gt("#b9bfd0","#6b7090"),Qh=Gt("#565879","#34375a");function kn(n,t,e,i,s,r={}){let a=r.n||1,o=r.dx??18,l=r.rot||0;q(n,t,e,1,r.a||0,c=>{for(let f=a-1;f>=0;f--){let u=f*o*2.1,d=yt(u+o,0,i,s),m=yt(u,0,i,s);c.save(),B(c,d,(r.ow??7)*2),B(c,m,(r.ow??7)*2),c.restore(),Vt(c,d,"#2c2f45"),Vt(c,Ht([[u,-s],[u+o,-s],[u+o,s],[u,s]]),"#3a3d56"),c.save(),c.lineWidth=5,c.strokeStyle="#f6eab4",c.beginPath(),c.ellipse(u+o,0,i-2,s-3,0,-1.35,.5),c.stroke(),c.restore(),B(c,d,2.4)}let h=yt(0,0,i,s);Zt(c,{p:h,f:Qh.f,s:Qh.s,sw:i*.14,rw:7,r:"#8d93ad",lw:4,d:f=>{f.save(),f.scale(i/100,s/100);for(let[u,d,m]of[[84,3,"#3a3d55"],[80,1.6,"#6c7089"],[52,2.4,"#3a3d55"],[34,2,"#3a3d55"]])f.strokeStyle=m,f.lineWidth=d,f.beginPath(),f.arc(0,0,u,0,7),f.stroke();f.rotate(l);for(let u=0;u<26;u++){let d=tt(u,3)*6.28,m=30+tt(u,4)*62;f.fillStyle=tt(u,5)<.35?"#7c4038":"#3f4259",f.globalAlpha=.75,f.beginPath(),f.ellipse(Math.cos(d)*m,Math.sin(d)*m,1+tt(u,6)*4,1+tt(u,7)*2.5,d,0,7),f.fill()}f.fillStyle="#9ea2b6",f.globalAlpha=.85;for(let u=0;u<16;u++){let d=1.5+tt(u,8)*.5,m=56+tt(u,9)*24;f.beginPath(),f.ellipse(Math.cos(d)*m,Math.sin(d)*m,1.5+tt(u,2)*3,1+tt(u,1)*2,0,0,7),f.fill()}f.globalAlpha=.6,f.strokeStyle="#b9bdd0";for(let u=0;u<9;u++){f.lineWidth=.7;let d=tt(u,11)*6.28;f.beginPath(),f.arc(0,0,38+tt(u,12)*56,d,d+.35+tt(u,13)*.5),f.stroke()}f.restore()}}),$(c,[{p:yt(0,0,i*.2,s*.17),f:"#7a7f98",s:"#4c5068",sw:8,lw:3}],3)})}function Rs(n,t,e,i,s=i,r={}){let a=ie([[t[0],t[1],i],[e[0],e[1],s]],0);$(n,[{p:a,f:ma.f,s:ma.s,sw:Math.max(i,s)*.75,rw:Math.max(i,s)*.22,r:"#eff2f8",lw:3}],r.ow??7)}var ii=(n,t,e,i={})=>$(n,[{p:ie(t.map(s=>[s[0],s[1],e])),f:ma.f,s:ma.s,sw:e*.8,rw:e*.25,r:"#eff2f8",lw:3}],i.ow??6);function Gl(n,t,e,i,s=1,r=9,a=["#5da23c","#7cc04b","#3f7f35"]){for(let o=0;o<r;o++){let l=(tt(o,s)-.5)*1.5,c=i*(.5+tt(o,s+3)*.7),h=t+(tt(o,s+7)-.5)*i*1.5;n.fillStyle=a[o%3],n.beginPath(),n.moveTo(h-i*.055,e),n.quadraticCurveTo(h+l*c*.2,e-c*.6,h+l*c*.7,e-c),n.quadraticCurveTo(h+l*c*.35,e-c*.45,h+i*.07,e),n.fill()}}function Mi(n,t,e,i,s=0,r=.32){for(let a=-40,o=0;a<1980;a+=e*r,o++)Gl(n,a+tt(o,i)*e*.4+Math.sin(s*2+a*.01)*3,t+tt(o,i+1)*e*.35,e*(.7+tt(o,i+2)*.6),o+i*50,7)}function Ps(n,t,e,i,s=i*.16,r=.32,a="26,32,60"){n.save(),n.fillStyle=`rgba(${a},${r})`,n.beginPath(),n.ellipse(t,e,i,s,0,0,7),n.fill(),n.restore()}function or(n,t,e,i,s,r={}){for(let a=0;a<s;a++){let o=(r.a0??-3.14)+tt(a,r.s||1)*(r.a1??3.14),l=(r.v||900)*(.3+tt(a,2+(r.s||1))),c=t+Math.cos(o)*l*i,h=e+Math.sin(o)*l*i+(r.g??900)*i*i,f=(r.r||12)*(.4+tt(a,5));h>1200||q(n,c,h,1,tt(a,6)*6+i*8*(tt(a,9)-.5),u=>Zt(u,{p:Ht([[-f,-f*.5],[f*.4,-f*.8],[f,f*.2],[-f*.1,f*.7]]),f:(r.c||["#4a4b5f","#6d6f86","#d8d2ca"])[a%3],s:"#23223a",sw:f*.5,lw:r.lw??2.4}))}}function si(n,t,e,i,s=1,r=["#fff","#d9d3e6"]){n.save(),n.globalAlpha*=s;for(let a=0;a<7;a++){let o=a*.9;n.fillStyle=r[1],n.beginPath(),n.arc(t+Math.cos(o)*i*.7+i*.08,e+Math.sin(o)*i*.35+i*.1,i*(.42+.2*tt(a,3)),0,7),n.fill()}for(let a=0;a<7;a++){let o=a*.9;n.fillStyle=r[0],n.beginPath(),n.arc(t+Math.cos(o)*i*.7,e+Math.sin(o)*i*.35,i*(.38+.2*tt(a,3)),0,7),n.fill()}n.restore()}function lr(n,t,e,i,s,r,a){q(n,t,e,i,r,o=>{let l=Math.sin(a*9+t)*10;$(o,[{p:Z([[-32,-60,1],[32,-66,1],[38,-10+l],[30,40],[44,84,1],[20,66,1],[8,88,1],[-8,64,1],[-26,82,1],[-30,20-l]]),f:s.f,s:s.s,sw:16,lw:3,t:c=>{c.fillStyle="rgba(255,255,255,.85)",c.beginPath(),c.moveTo(-32,-34),c.lineTo(35,-40),c.lineTo(36,-28),c.lineTo(-32,-22),c.fill()}}],4)})}function ga(n,t,e,i,s){q(n,t,e,i,s,r=>$(r,[{p:Ht([[-26,-18],[2,-26],[4,16],[-22,22]]),f:"#f6f0ea",lw:2.6},{p:Ht([[2,-26],[28,-14],[26,24],[4,16]]),f:"#c9c1d6",lw:2.6}],2))}function jh(n,t=0,e=1){let i=e?"#50515a":"#42444f",s=e?"#33343e":"#2c2e3c";$(n,[{p:Z([[1210,760,1],[1360,500,1],[1470,420,1],[1500,470,1],[1470,560],[1330,790,1],[1240,860,1]]),f:"#3b3c4a",s:"#262738",sw:20,lw:4}],8);let r=Z([[560,690,1],[520,560],[640,330],[830,130],[1010,40,1],[1160,40],[1300,150],[1455,330],[1480,390,1],[1400,560],[1250,700],[1060,810],[930,880,1],[900,880],[720,720]],!0,.3);$(n,[{p:r,f:i,s,sw:74,rw:9,r:e?"#d5d2cf":"#8b8ea2",lw:5,d:a=>{for(let o=0;o<90;o++){a.fillStyle=["#61626b","#40414a","#8a4a33","#7d412f"][o%4],a.globalAlpha=o%4<2?.35:.8,a.beginPath();let l=540+tt(o,1)*920,c=60+tt(o,2)*780,h=8+tt(o,3)*(o%4<2?46:13);for(let f=0;f<7;f++)a[f?"lineTo":"moveTo"](l+Math.cos(f*.9)*h*(.6+tt(o,f+4)*.7),c+Math.sin(f*.9)*h*(.5+tt(o,f+9)*.5));a.fill()}a.globalAlpha=1,B(a,W([[560,690],[700,560],[1e3,430],[1300,400],[1480,380]]),4,"#2c2c3c");for(let[o,l,c,h]of[[820,170,980,120],[1110,600,1180,380],[700,520,760,450]])B(a,W([[o,l],[c,h]],0),5,"#c9c6cc")}}],9),q(n,1010,370,1,-.6,a=>{a.scale(1,1.18),a.font="800 150px Montserrat",a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.fillStyle="#24243a",a.fillText("1000 LB",10,14),a.fillStyle=e?"#b9b8ba":"#7d7f94",a.fillText("1000 LB",0,0),a.save(),a.beginPath(),a.rect(-420,-80,840,62),a.clip(),a.fillStyle=e?"#d9d6d2":"#8f91a6",a.fillText("1000 LB",0,0),a.restore()}),q(n,640,740,1,-.72+t*1.15,a=>{$(a,[{p:Z([[-110,-60,1],[110,-70,1],[124,60,1],[-104,66,1]],!0,.2),f:"#8b8c98",s:"#4d4e60",sw:24,rw:8,r:"#e8e5e2",lw:4.5,t:o=>Zt(o,{p:yt(-10,0,54,36),f:e?"#cfcdc9":"#777a8e",s:"#8b8b96",sw:10,lw:3.5})},{p:yt(-118,0,26,58),f:"#6b6c7a",s:"#3f4051",sw:12,lw:4},{p:yt(126,-6,26,58),f:"#6b6c7a",s:"#3f4051",sw:12,lw:4}],7)})}function tf(n,t=De,e={}){$(n,[{p:Z([[180,-60,1],[360,60],[560,290],[700,470],[1e3,700,1],[1420,560,1],[1180,240],[960,40],[850,-60,1]],!0,.3),f:t.f,s:t.s,sw:80,lw:5}],11)}function ef(n,t=De,e={}){let i=r=>({p:ie(r),f:t.f,s:t.s,sw:26,lw:5}),s=e.wig||0;$(n,[i([[1545,900,62],[1600+s,1010,58],[1590+s,1160,50]]),i([[1450,960,64],[1480+s,1090,60],[1450+s,1230,52]]),i([[1330,960,64],[1330+s,1100,60],[1290+s,1240,52]]),{p:Z([[985,690,1],[1010,840],[1060,960],[1080,1060],[1130,1120],[1190,1060],[1210,980],[1290,1040],[1420,1040],[1530,1e3],[1600,900],[1560,800],[1440,700],[1330,560,1]],!0,.34),f:t.f,s:t.s,sw:62,rw:0,lw:5,t:r=>{B(r,W([[1240,690],[1330,850]]),3,"#9b92c4"),B(r,W([[1330,680],[1420,820]]),3,"#9b92c4"),B(r,W([[1440,850],[1480,930]]),5),B(r,W([[1330,900],[1360,980]]),5),e.shade!==0&&(r.save(),r.clip(Z([[985,690,1],[1010,840],[1060,960],[1130,1120],[1290,1040],[1530,1e3],[1560,800],[1330,560,1]])),r.fillStyle=t.s,r.beginPath(),r.moveTo(940,640),r.lineTo(1330,540),r.lineTo(1470,730),r.quadraticCurveTo(1220,760,1030,890),r.fill(),r.restore())}}],11)}function Wl(n,t,e,i,s={}){let r=s.col||De;q(n,t,e,i,s.r||0,a=>{let o=s.open||0,l=o?[[[330,20,30],[420,62+o*10,28],[470,130+o*30,24],[476,196+o*34,18]],[[318,34,31],[396,92,29],[430,170+o*22,25],[424,236+o*24,18]],[[300,44,31],[362,112,29],[380,190+o*16,24],[368,244+o*12,18]],[[270,40,30],[300,112,26],[306,176,20]]]:[];$(a,[{p:Z([[-760,-96,1],[-420,-92],[-190,-70],[0,-58],[110,-62],[110,66],[0,62],[-190,84],[-420,110],[-760,128,1]]),f:r.f,s:r.s,sw:44,lw:4,d:c=>{c.fillStyle="rgba(168,140,176,.42)",c.beginPath(),c.moveTo(-60,-90),c.lineTo(80,-90),c.quadraticCurveTo(105,0,84,90),c.lineTo(-40,90),c.quadraticCurveTo(-75,0,-60,-90),c.fill()},t:c=>{if(s.marks)for(let h of[-20,6,32,56])B(c,W([[h,-44],[h+13,0],[h+6,48]]),3,"#8d7fae");B(c,W([[-560,-20],[-330,-34],[-150,-20]]),3,"#9b92c4")}},...l.map(c=>({p:ie(c),f:r.f,s:r.s,sw:18,lw:4})),o?{p:Z([[70,-58],[190,-86],[300,-64],[372,-6],[350,58],[280,86],[190,78],[80,62]]),f:r.f,s:r.s,sw:32,lw:4,t:c=>B(c,W([[290,-30],[330,-8]]),3,"#8d7fae")}:{p:Z([[70,-60],[170,-84],[290,-96],[372,-66],[396,0],[372,74],[300,104],[200,92],[80,62]]),f:r.f,s:r.s,sw:34,lw:4,t:c=>{for(let[h,f]of[[250,-70],[300,-62],[345,-40]])B(c,W([[h,f],[h+22,f+46],[h+14,f+96]]),4);B(c,W([[214,40],[262,84],[330,70]]),4)}},{p:ie(o?[[150,40,34],[196,104,30],[206,160,24]]:[[170,56,36],[240,92,32],[306,86,24]]),f:r.f,s:r.s,sw:18,lw:4}],9)})}function nf(n,t,e,i,s=0){q(n,t,e,i,s,r=>{let a=(o,l)=>q(r,0,o,[l,1],0,c=>{$(c,[{p:Z([[-60,-10,1],[60,-10,1],[74,30],[46,92],[24,150],[34,214],[92,262,1],[14,316,1],[-66,250],[-92,150],[-84,60]],!0,.34),f:"#5b5c66",s:"#363744",sw:26,rw:7,r:"#a9a8b0",lw:4},{p:Z([[62,-8,1],[150,-30,1],[160,20],[126,82],[106,140],[112,196],[170,236,1],[92,262,1],[34,214],[24,150],[46,92],[74,30]],!0,.34),f:"#8fb6d6",s:"#5a7fae",sw:18,lw:4,d:h=>{h.fillStyle="rgba(235,246,252,.75)",h.beginPath(),h.ellipse(92,120,18,90,.1,0,7),h.fill(),h.fillStyle="#8c9468",h.beginPath(),h.ellipse(130,-14,54,34,0,0,7),h.fill()}}],8);for(let h=0;h<8;h++)Vt(c,yt(-50+tt(h,2)*70,20+tt(h,3)*230,4+tt(h,4)*6,3+tt(h,5)*3),h%2?"#8a4a33":"#6f707a")});a(0,1),a(300,1),$(r,[{p:Ht([[10,250],[120,226],[134,316],[20,334]]),f:"#4c4d5a",s:"#2d2e3d",sw:14,lw:4},{p:yt(76,276,56,20,-.15),f:"#6b6c7a",s:"#3b3c4b",sw:9,lw:3.5}],6),$(r,[{p:Ht([[60,560],[170,530],[190,590],[96,626]]),f:"#5b5c66",s:"#363744",sw:16,lw:4},{p:Ht([[110,610],[150,596],[196,684],[156,700]]),f:"#c3c1c6",s:"#77788a",sw:12,lw:4}],7)})}function Gi(n,t,e,i,s={}){let r=s.open??1;q(n,t,e,i,0,a=>{let o=-78*r+(1-r)*2,l=Z([[-74,o+36,1],[-40,o+4],[6,o-4],[50,o+10],[76,o+40,1],[70,46*(.55+.45*r)],[30,104*(.55+.45*r)],[-26,104*(.55+.45*r)],[-68,46*(.55+.45*r)]],!0,.33);a.fillStyle=s.lid||"#c3bce0",a.beginPath(),a.moveTo(-92,-20+(1-r)*30),a.quadraticCurveTo(-88,-136,10,-140),a.quadraticCurveTo(92,-136,92,-30),a.lineTo(80,o+40),a.lineTo(-80,o+36),a.fill(),B(a,W([[-98,-40],[-60,-112],[10,-138],[74,-112],[104,-44]]),3,"#7a6fa8"),a.save(),a.clip(l);let c=a.createLinearGradient(0,-90,0,100);c.addColorStop(0,"#120c22"),c.addColorStop(.5,"#1b1233"),c.addColorStop(1,"#5a4d8e"),Vt(a,yt(0,0,90,120),s.refl?"#23341f":c),s.refl?s.refl(a):(B(a,yt(0,8,50,72),6,"#3d3267"),B(a,yt(0,8,56,80),2.5,"#7466a8"),Vt(a,yt(0,4,26,44),"#0c0818"));let h=a.createLinearGradient(0,o,0,o+70);h.addColorStop(0,"rgba(10,6,22,.95)"),h.addColorStop(1,"rgba(10,6,22,0)"),a.fillStyle=h,a.fillRect(-100,o-10,200,90);let f=a.createRadialGradient(0,0,44,0,0,104);f.addColorStop(0,"rgba(8,6,20,0)"),f.addColorStop(1,"rgba(8,6,20,.85)"),a.fillStyle=f,a.fillRect(-100,-140,200,260),B(a,W([[62,-30],[68,10],[58,56]]),6,"#efe4b8"),a.restore();let u=Z([[-90,o+48,1],[-50,o-2],[6,o-14],[60,o+2],[92,o+40,1],[54,o+20],[4,o+8],[-44,o+18]]);if(Vt(a,u,Pe),B(a,l,5),Vt(a,yt(22,o*.62+(r<.8?18:0),16,14,.3),"#fff"),Vt(a,yt(-32,50*r+14,7,6),"#fff"),s.tired){B(a,W([[-66,104*(.55+.45*r)],[0,112*(.55+.45*r)],[66,104*(.55+.45*r)]]),9,"#eeb0c6");for(let d of[-1,1])if(d==(s.side||-1))for(let m of[-24,4,30])B(a,W([[d*110,m],[d*152,m+(m-4)*.5]]),3,"#8a7fb5")}else B(a,W([[-60,122],[0,130],[60,122]]),3,"#a79dce")})}var Wi=(n,t,e,i,s)=>q(n,t,e,[i*s*.92,i*.78],.05*s,r=>{Vt(r,Z([[-130,6,1],[-60,-10],[30,18],[110,60,1],[104,84,1],[10,48],[-126,20,1]]),"#b3a9d8"),Vt(r,Z([[-134,-6,1],[-66,-20],[30,0],[106,46],[96,58,1],[108,64,1],[84,66,1],[100,78,1],[10,34],[-60,10]]),Pe)});function Xl(n,t,e,i,s=0,r=900){q(n,t,e,i,s,a=>{a.save(),a.shadowColor="rgba(60,40,110,.45)",a.shadowBlur=18,a.shadowOffsetX=-14,a.shadowOffsetY=20,$(a,[{p:Ht([[300,-34],[300+r,-60],[300+r,60],[300,40]]),f:"#f8eccb",s:"#cbb7c4",sw:28,lw:4},{p:Ht([[0,0],[170,-36],[322,-34],[322,44],[170,30]]),f:"#8b8f9d",s:"#4b4d63",sw:20,rw:8,r:"#f2f3f5",lw:4}],7),a.restore();let o=Gt("#fbf2e6","#b3a9da");$(a,[{p:Z([[260,30],[250,190],[330,420],[440,640,1],[760,640,1],[740,440],[690,270],[640,90],[470,-40],[330,-60]],!0,.34),f:o.f,s:o.s,sw:70,lw:4.5,t:l=>{for(let[c,h,f,u]of[[470,150,520,300],[540,150,590,290],[600,170,640,270]])B(l,W([[c,h],[(c+f)/2-6,(h+u)/2],[f,u]]),3,"#8f84ba")}},...[0,1,2].map(l=>({p:ie([[640-l*78,-70+l*-14,46],[690-l*78,0+l*-12,44],[664-l*84,78-l*14,38]]),f:o.f,s:o.s,sw:20,lw:4.5})),{p:ie([[300,130,52],[296,20,50],[330,-90,46],[400,-150,36]]),f:o.f,s:o.s,sw:24,lw:4.5}],9)})}function cr(n,t,e,i,s,r,a,o){q(n,t,e,i,0,l=>{l.transform(1,s,0,1,0,0);let c=(h,f,u,d,m=8)=>{let _=new Path2D;return _.roundRect(h,f,u,d,m),_};$(l,[{p:Ht([[-250,150],[-196,150],[-196,620],[-250,620]]),f:"#3c4270",s:"#262a50",sw:18,lw:3.5},{p:Ht([[196,150],[250,150],[250,620],[196,620]]),f:"#3c4270",s:"#262a50",sw:18,lw:3.5}],6),$(l,[{p:c(-330,-172,660,344),f:"#2b55b0",s:"#1b3879",sw:22,rw:8,r:"#5a86d6",lw:4}],8),Zt(l,{p:c(-288,-132,576,262,4),f:"#1d2033",s:"#12131f",sw:14,lw:4.5}),r&&(l.font="800 52px Montserrat",l.textAlign="center",l.fillStyle="#f5efe2",l.fillText(r,0,-66)),ng(l,a,0,r?42:0,r?1:1.35),o&&(l.strokeStyle=l.fillStyle="#f0b04a",l.lineWidth=7,l.beginPath(),l.arc(-205,8,36,0,7),l.moveTo(-205,-28),l.lineTo(-205,-44),l.moveTo(-218,-46),l.lineTo(-192,-46),l.moveTo(-205,8),l.lineTo(-188,-10),l.stroke(),o(l)),l.save(),l.clip(c(-288,-132,576,262,4)),l.fillStyle="rgba(200,214,255,.10)",l.beginPath(),l.moveTo(-230,-132),l.lineTo(-140,-132),l.lineTo(-250,130),l.lineTo(-340,130),l.fill(),l.restore()})}var eg={0:"abcdef",1:"bc",2:"abged",3:"abgcd",4:"fgbc",5:"afgcd",6:"afgedc",7:"abc",8:"abcdefg",9:"abcdfg"};function ng(n,t,e,i,s){let r=60*s,a=112*s,o=24*s,l=[...t].reduce((h,f)=>h+(f=="."?o:r+o),-o),c=e-l/2;for(let h of t){if(h=="."){n.fillStyle="#ffb347",n.fillRect(c-o*.3,i+a/2-11*s,12*s,12*s),c+=o;continue}let f={a:[[0,0],[1,0]],b:[[1,0],[1,.5]],c:[[1,.5],[1,1]],d:[[0,1],[1,1]],e:[[0,.5],[0,1]],f:[[0,0],[0,.5]],g:[[0,.5],[1,.5]]};for(let u in f){let d=eg[h].includes(u),[m,_]=f[u];n.strokeStyle=d?"#ffb648":"rgba(255,170,90,.08)",n.lineWidth=13*s,n.lineCap="round";let g=(_[0]-m[0])*.16,p=(_[1]-m[1])*.18;n.beginPath(),n.moveTo(c+(m[0]+g)*r,i-a/2+(m[1]+p)*a),n.lineTo(c+(_[0]-g)*r,i-a/2+(_[1]-p)*a),d?(n.save(),n.shadowColor="#ff9d2e",n.shadowBlur=16,n.stroke(),n.restore()):n.stroke()}c+=r+o}}function hr(n,t){let e=t.skin,i=t.top,s=st.char,r=t.up||0,a=(p,y)=>[p-r*40,y-r*110],o=(p,y,x=12,v={})=>({p:ie(p),f:y.f,s:y.s,sw:x,rw:4,lw:2.4,...v}),l=(p,y,x)=>{let v=(I,T)=>[p+I*Math.cos(x)-T*Math.sin(x),y+I*Math.sin(x)+T*Math.cos(x)];return{p:Z([v(-16,-16),v(16,-16),v(22,6),v(48,18),v(52,32),v(-14,32)]),f:t.shoe||"#e2dee6",s:"#8b87a0",sw:8,lw:2.4}},c=[-300,-396],h=[-196,-190],f=[-318,-44],u=[-372,-176],d=[-520,-62],m=a(-14,-326),_=a(34,-336);$(n,[l(d[0],d[1],.75),o([[c[0],c[1]+10,44],[u[0],u[1],30],[d[0],d[1]-10,16]],s)],5),$(n,[mn(-46-r*60,-36-r*190,.12,.85,e,1),o([[m[0]-24,m[1]+22,26],[-60-r*70,-176-r*130,20],[-46-r*60,-36-r*190,12]],t.sl||i)],5),$(n,[l(f[0],f[1],.35),o([[c[0],c[1]+14,50],[h[0],h[1],32],[f[0],f[1]-10,17]],s)],5),$(n,[{p:Z([[-352,-398],[-322,-440],[-250,-442],[-140,-418-r*60],[m[0]+4,m[1]-54],[_[0],_[1]-28,1],[_[0]+10,_[1]+22,1],[m[0]+16,m[1]+44],[-96,-268-r*70],[-196,-296-r*30],[-282,-322],[-336,-352]]),f:i.f,s:i.s,sw:32,rw:8,lw:2.6,d:t.yoke&&(p=>{p.fillStyle=t.yoke,p.beginPath(),p.moveTo(m[0]-92,m[1]-120),p.lineTo(_[0]+60,_[1]-90),p.lineTo(_[0]+60,_[1]+110),p.lineTo(m[0]-62,m[1]+90),p.fill()}),t:p=>{B(p,W([[-270,-350],[-200,-330-r*20],[-150,-340-r*40]]),2.2,i.s),B(p,W([[-300,-420],[-160,-404-r*50],[m[0]-20,m[1]-34]]),2.2,i.s)}}],5),$(n,[{p:ie([[_[0]-10,_[1]+4,24],[_[0]+34,_[1]+30,21]]),f:e.f,s:e.s,sw:10,lw:2.4}],5),q(n,_[0]+66,_[1]+62-r*36,1.02,.95-r*.75,p=>{$(p,[{p:Z([[-34,-30],[6,-46],[38,-30],[44,-8],[56,8,1],[43,14],[42,30],[26,46],[4,44],[-14,30],[-32,16]]),f:e.f,s:e.s,sw:11,lw:2.4,t:y=>{B(y,W([[22,-4],[34,-7]]),3),B(y,W([[18,-15],[36,-19]]),4.4,t.hair.s),B(y,W([[30,30],[40,28]]),2.6)}},{p:t.wild?Z([[-40,24],[-50,-14],[-36,-52],[0,-68],[36,-58],[58,-92,1],[62,-56],[96,-80,1],[82,-44],[122,-52,1],[86,-22],[60,-22],[34,-30],[8,-22],[-8,2],[-16,26]]):Z([[-38,26],[-48,-10],[-36,-46],[2,-60],[36,-46],[44,-26],[20,-28],[4,-10],[-6,20]]),f:t.hair.f,s:t.hair.s,sw:15,rw:4,lw:2.4,t:t.wild&&(y=>{for(let x of[0,18,36])B(y,W([[x-10,-50+x*.2],[x+26,-54+x*.4],[x+58,-66+x*.8]]),2,t.hair.s)})},{p:yt(-6,8,7,10),f:e.f,s:e.s,sw:4,lw:2.2}],5)});let g=t.fwd?[70-r*30,-40-r*230]:[30-r*50,-36-r*210];$(n,[mn(g[0],g[1],-.14,.95,e,-1),o([[m[0]+4,m[1]+8,31],[m[0]+34-r*30,m[1]+156,23],[g[0],g[1],13]],t.sl||i,12,{t:p=>B(p,W([[m[0]+22,m[1]+130],[m[0]+44,m[1]+146]]),2.2,(t.sl||i).s)})],5)}function ql(n,t,e,i,s){q(n,t,e,i,s.r||0,r=>{let a=s.sl;$(r,[{p:ie([[s.bx??-160,520,74],[(s.bx??-160)*.45,260,58],[-6,96,40]]),f:a.f,s:a.s,sw:22,rw:15,lw:4}],8),q(r,30,-78,1,s.pr||0,o=>{let l=new Path2D;l.roundRect(-125,-74,250,140,14),$(o,[{p:l,f:"#191a2c",lw:3}],6);let c=new Path2D;c.rect(-112,-62,224,116),o.save(),o.clip(c),s.off?Vt(o,c,"#10111d"):(Vt(o,c,"#76b34a"),o.fillStyle="#a03a34",o.fillRect(-112,14,224,60),o.fillStyle="#f0e6dc",o.fillRect(-112,30,224,3),q(o,s.hx||0,-26,.12,0,h=>rr(h,{ph:s.ph||0,band:1}))),o.restore()}),$(r,mn(-4,96,Math.PI-.1,1.55,s.skin,1,"fist",3.4,10),6)})}function sf(n,t,e,i,s,r){q(n,t,e,i,0,a=>{let o=s=="cap"||s=="beanie"?Z([[-120,150,1],[-118,20],[-70,-70],[0,-94],[70,-70],[118,20],[120,150,1]]):s=="curly"?(()=>{let l=[];for(let c=0;c<26;c++){let h=c/26*6.283;l.push([Math.cos(h)*(126+12*(c%2)),60+Math.sin(h)*(140+12*(c%2))])}return Z(l)})():Z([[-110,180,1],[-118,30],[-66,-66],[0,-86],[66,-66],[118,30],[110,180,1]]);$(a,[{p:o,f:r.f,s:r.s,sw:40,rw:13,lw:4,t:l=>{if(s=="cap"){let c=new Path2D;c.ellipse(0,110,40,34,0,3.14,6.28),B(l,c,4),B(l,W([[0,-90],[0,70]]),3,r.s)}s=="beanie"&&B(l,W([[-116,70],[0,40],[116,70]]),4)}}],9)})}function Yl(n,t,e,i,s,r=0,a=.31){q(n,t,e,1,r,o=>{$(o,[{p:(()=>{let c=new Path2D;return c.rect(i/2-14,-s*.36,46,s*.72),c})(),f:"#5b5c66",s:"#34353f",sw:16,lw:4},{p:(()=>{let c=new Path2D;return c.rect(i/2+22,-s*.24,20,s*.48),c})(),f:"#cfcfd2",s:"#8b8c98",sw:8,lw:3.5}],7);let l=Z([[-i/2,-s/2+8,1],[0,-s/2-8],[i/2,-s/2+6,1],[i/2-6,s/2-6,1],[0,s/2+10],[-i/2+6,s/2-4,1]],!0,.3);$(o,[{p:l,f:"#50525c",s:"#31323d",sw:i*.16,rw:8,r:"#a9a8ae",lw:4.5,d:c=>{c.fillStyle="rgba(28,28,44,.45)",c.fillRect(-i/2,-s/2-20,i*.16,s+40);for(let h=0;h<46;h++)c.fillStyle=["#5f6069","#42434d","#8a4a33","#76402f"][h%4],c.globalAlpha=h%4<2?.6:.7,c.beginPath(),c.ellipse(-i/2+tt(h,1)*i,-s/2+tt(h,2)*s,4+tt(h,3)*(h%4<2?i*.07:8),3+tt(h,4)*(h%4<2?s*.05:5),tt(h,5)*3,0,7),c.fill();c.globalAlpha=1;for(let h=0;h<5;h++){let f=-i*.4+tt(h,7)*i*.8,u=-s*.35+tt(h,8)*s*.7;B(c,W([[f,u],[f+20,u-34]],0),3,"#bdbbb8")}}}],8),o.font=`800 ${i*a*.62}px Montserrat`,o.textAlign="center",o.textBaseline="middle",o.save(),o.scale(1,1.25),o.fillStyle="#1f2030",o.fillText("1000 LB",4,8),o.fillStyle="#96969c",o.fillText("1000 LB",0,2),o.save(),o.beginPath(),o.rect(-i,-s,2*i,s*.97),o.clip(),o.fillStyle="#cfcdca",o.fillText("1000 LB",0,2),o.restore(),o.restore()})}var Oe=Math.PI,rf=(n,t)=>{for(let e=1;e<n.length;e++)if(t<=n[e][0]){let i=n[e-1],s=n[e],r=s[2]?s[2](ge((t-i[0])/(s[0]-i[0]))):At(i[0],s[0],t);return Array.isArray(i[1])?i[1].map((a,o)=>H(a,s[1][o],r)):H(i[1],s[1],r)}return n[n.length-1][1]};var Be=(n,t,e,i,s,r={})=>{let a=i/760;r.sh!==0&&Ps(n,t,e,i*.24,i*.034,.34),r.ref&&(n.save(),n.globalAlpha*=r.ref,q(n,t,e+a*8,[a,-a*.9],0,s),n.restore()),q(n,t,e,[a*(r.flip||1),a],0,s),r.tuft&&Gl(n,t,e+a*14,a*60,t*7|0,14)},fr=(n,t,e,i,s,r={})=>{let a=s.side?566:588;r.sh!==0&&Ps(n,t,e+a*i,i*150,i*24,.34);let o=l=>s.side?q(l,-10,566,1,s.tilt??.13,c=>{c.translate(10,-566),rr(c,s)}):gn(l,s);r.ref&&(n.save(),n.globalAlpha*=r.ref,q(n,t,e+(2*a+14)*i,[i*(r.flip||1),-i],0,o),n.restore()),q(n,t,e,[i*(r.flip||1),i],0,o)},Rn=null,af=(n,t,e,i,s=5)=>{Rn=Rn||document.createElement("canvas");let r=n.getTransform();Rn.width=n.canvas.width,Rn.height=n.canvas.height;let a=Rn.getContext("2d");a.setTransform(r),t(a),a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-in",a.fillStyle=i||e,a.fillRect(0,0,Rn.width,Rn.height),n.save(),n.setTransform(1,0,0,1,0,0);let o=s*r.a;if(i)for(let l=0;l<12;l++)n.drawImage(Rn,Math.cos(l*.5236)*o,Math.sin(l*.5236)*o);a.fillStyle=e,a.fillRect(0,0,Rn.width,Rn.height),n.drawImage(Rn,0,0),n.restore()};var of=(n,t,e,i,s,r="#17171f",a="#f4e8c6",o=90)=>{n.fillStyle=r,n.fillRect(0,0,1920,1080),n.fillStyle=a;for(let l=0;l<i;l++){let c=tt(l,s)*6.283,h=.004+tt(l,s+1)*.028,f=o+tt(l,s+2)*260;n.beginPath(),n.moveTo(t+Math.cos(c)*f,e+Math.sin(c)*f),n.lineTo(t+Math.cos(c-h)*2400,e+Math.sin(c-h)*2400),n.lineTo(t+Math.cos(c+h)*2400,e+Math.sin(c+h)*2400),n.fill()}};var Zl=(n,t,e,i,s=.8)=>{n.fillStyle="#fffbe9";for(let r=0;r<e;r++){let a=(tt(r,i)*1920+t*30*(tt(r,i+4)-.3)+1920)%1920,o=(tt(r,i+1)*1080+t*-18+1080)%1080;n.globalAlpha=s*(.3+.7*tt(r,i+2)),n.beginPath(),n.arc(a,o,1.2+tt(r,i+3)*2.6,0,7),n.fill()}n.globalAlpha=1},_a=(n,t,e,i,s)=>{if(s<=0||s>=1)return;let r=1-s;n.save(),n.globalAlpha*=r,n.strokeStyle="#f3f0f6",n.lineWidth=3*i;for(let a of[1,1.7])n.beginPath(),n.ellipse(t,e,70*i*a*(.3+s),15*i*a*(.3+s),0,0,7),n.stroke();n.restore();for(let a=0;a<9;a++){let o=-Oe*(.12+.76*tt(a,3)),l=(90+tt(a,4)*110)*i,c=t+Math.cos(o)*l*s,h=e+Math.sin(o)*l*s*1.6+260*i*s*s;Zt(n,{p:yt(c,h,4.5*i*r+1,5.5*i*r+1),f:"#fbf9fc",lw:1.6})}s<.55&&$(n,[{p:Z([[t-46*i,e,1],[t-38*i,e-34*i*(1-s)],[t-20*i,e-10*i],[t-4*i,e-52*i*(1-s)],[t+14*i,e-12*i],[t+34*i,e-38*i*(1-s)],[t+48*i,e,1]]),f:"#f7f5fa",s:"#b9b4d4",sw:9*i,lw:2}],1.6)},va=n=>n*5.4,Is=n=>{let t=o=>tt(n,o),e=Yt[t(1)*5|0],i=[Kt.brown,Kt.dark,Kt.black,Kt.ginger,Kt.brown][t(2)*5|0],s=["short","bob","curly","cap","long","buzz","beanie"][t(3)*7|0],r=[st.teal,st.white,st.red,st.yellow,st.blue,st.green,st.lav,st.grey][(n*3+(t(4)*2|0))%8],a=t(5)<.36;return{skin:e,hair:s=="cap"?st.grey:s=="beanie"?st.teal:i,hst:s,top:r,pant:t(6)<.6?st.navy:st.char,wa:a?72:54,flare:a?16:0,hem:a?84:30,mouth:["flat","o","smile","flat"][t(7)*4|0],closed:t(8)<.12,v:(t(9)-.5)*1.2}},uf=n=>[null,[[-30,-420,1],[34,-430,-1]],[null,[-10,-430,-1]],[[-58,-350,1],[58,-350,-1]],[[-24,-470,1],null]][tt(n,12)*5|0],df=(n,t)=>{let e=Is(t);q(n,64,498,.46,0,i=>{ce(i,{...e,ow:9,rw:0,arms:uf(t)||void 0})}),t%3&&ni(n,64+(t%2?8:-6),150,.4,[st.yellow,st.yellow,st.red,st.teal][t%4],(tt(t,3)-.5)*.3)},sg=(n,t,e,i,s,r,a,o)=>{if(n.save(),n.globalAlpha*=o,q(n,t,e,i,0,l=>{let c=s==0?0:s==1?1:H(1,0,At(0,1,r)),h=H(-430,-300,c),f=H(-215,-110,c),u=h-92,d=_=>(tt(a*8|0,_)-.5)*3,m=(_,g,p=7)=>ei(l,_.map(y=>[y[0]+d(g),y[1]+d(g+1),y[2]]),p,g+(a*8|0));m([[-46,u-10],[-40,u-52],[0,u-72],[40,u-52],[46,u-10],[42,u+34],[0,u+62],[-42,u+34],[-46,u-10]],1);for(let _ of[-1,1])m([[_*46,u-14],[_*58,u],[_*46,u+16]],2),s==1&&r>.45||s==2&&r<.5?m([[_*28,u-14,1],[_*10,u-4,1],[_*28,u+4,1]],3,6):(m([[_*26,u-4],[_*17,u-8],[_*10,u-3]],3,6),s==2&&m([[_*26,u-4],[_*18,u-16],[_*8,u-4],[_*18,u+6],[_*26,u-4]],8,5)),m([[_*30,u-24+(r>.4?6:0)],[_*8,u-20+(s==1?8:0)]],4,7);if(s&&r>.45){m([[-20,u+20,1],[20,u+20,1],[20,u+38,1],[-20,u+38,1],[-20,u+20,1]],5,5);for(let _ of[-8,4])m([[_,u+20],[_,u+38]],6,4)}else m([[-40,u+26],[-18,u+16],[0,u+20],[18,u+16],[40,u+26],[14,u+30],[0,u+28],[-14,u+30],[-40,u+26]],5,5);for(let _ of[-1,1]){m([[_*30,u+52],[_*62,h-10],[_*112,h+18],[_*124,h+64]],10+_),m([[_*66,h+66],[_*58,f-24]],12+_);let g=[_*H(48,118,c),H(-110,-96,c)];if(m([[_*52,f],[g[0]+_*16,g[1]-10],[_*H(54,64,c),-14]],14+_),m([[_*10,f+18],[g[0]-_*22,g[1]+10],[_*H(20,34,c),-14]],16+_),m([[_*14,-12],[_*24,-28],[_*72,-26],[_*88,0],[_*14,0],[_*14,-12]],18+_,6),s==0)m([[_*124,h+64],[_*132,h+112],[_*20,h+128],[-_*44,h+104]],20+_),m([[_*82,h+66],[_*92,h+92],[_*10,h+96]],21+_);else{let p=H(-196,-84,c);m([[_*124,h+64],[_*140,H(h,p,.6)],[_*128,p]],20+_),m([[_*84,h+70],[_*104,H(h,p,.6)],[_*104,p]],21+_),m([[_*96,p-14],[_*136,p-14],[_*136,p+16],[_*96,p+16],[_*96,p-14]],22+_,6)}}if(m([[-58,f-26,1],[58,f-26,1],[58,f,1],[-58,f,1],[-58,f-26,1]],24,6),m([[-12,f-24,1],[12,f-24,1],[12,f-2,1],[-12,f-2,1],[-12,f-24,1]],25,5),m([[-34,h+4],[0,h+44],[34,h+4]],26,5),m([[-130,2],[130,2]],27,6),s){let _=H(-196,-84,c),g=s==2?26*(1-r*.2)+10*Math.sin(a*9)*r:r*16;m([[-330,_+g],[-150,_+3],[0,_-4],[150,_+3],[330,_+g]],30);for(let p of[-1,1])for(let y=0;y<4;y++){let x=p*(196+y*32),v=_+g*(.4+y*.2);q(l,x,v,1,p*g*.011,I=>m([[-10,-74,1],[10,-74,1],[10,74,1],[-10,74,1],[-10,-74,1]],32+y,6))}}}),n.restore(),o<1)for(let l=0;l<90;l++){n.fillStyle=`rgba(255,255,255,${.75*(1-Math.abs(o-.5)*2)})`;let c=t+(tt(l,61)-.5)*430*i,h=e-tt(l,62)*520*i;n.fillRect(c+Math.sin(l+a*3)*14*(1-o),h+(1-o)*30,4,4)}},Kl=[[-330,20],[-340,-34],[-290,-70],[-150,-86],[-60,-132],[30,-148],[150,-140],[250,-110],[318,-40],[330,30],[318,104,1],[288,110],[282,40],[222,2],[160,40],[150,84],[90,72],[-20,60],[-110,40],[-150,46],[-160,10],[-212,-34],[-268,8],[-280,48],[-330,40]],rg=[[-108,-88],[20,-132],[150,-122],[236,-92],[262,-30],[120,-50],[-108,-88]],ag=[[30,-132],[-10,-66],[0,50]];var ri=[{n:"plates",at:0,w:"day",f:[72],env:n=>{let t=1.2+n*3.4;return{p:[-10,2.2,10],l:[-10+Math.sin(t)*30,7.5,10-Math.cos(t)*30],f:62,r:.36}},smear:n=>[54,18],go(n,t,e){let i=1+.04*t+Cn((t-1.62)/.45)*1.05,s=r=>{r.lineCap="round";for(let a=0;a<46;a++){let o=tt(a,2),l=(t*2.3+tt(a,5))%1,c=1130+o*640,h=140+tt(a,3)*420*(1-o*.7),f=500+tt(a,4)*700;r.globalAlpha=.25+.6*tt(a,6),r.strokeStyle=a%6?"#f4f6ff":"#cfd8f0",r.lineWidth=1+tt(a,7)*3.6,r.beginPath(),r.moveTo(c,h),r.bezierCurveTo(c-f*.25,h-150-l*50,c-f*.6,h-240+30*Math.sin(a+t*14),c-f-l*160,h-330+90*Math.sin(a*2+t*9)),r.stroke()}r.globalAlpha=1,r.fillStyle="#fff";for(let a=0;a<30;a++){let o=(t*1.8+tt(a,9))%1;r.globalAlpha=1-o,r.beginPath(),r.arc(1e3-o*900-tt(a,8)*200,640-tt(a,10)*300-o*160,2+tt(a,11)*4,0,7),r.fill()}r.globalAlpha=1};q(n,1200,600,i,Math.sin(t*31)*.006,r=>{r.translate(-1200+Math.sin(t*43)*5,-600+Math.cos(t*37)*5),s(r),kn(r,1230,590,322,462,{n:5,dx:40,rot:t*7.5,a:.06,ow:9}),Rs(r,[1130,632],[-120,1080],50,78,{ow:9}),$(r,[{p:yt(1150,626,58,80,.25),f:"#8d93ab",s:"#565b75",sw:20,rw:8,r:"#e8ecf6",lw:4}],7),Rs(r,[1146,628],[1080,650],50,51,{ow:0})})}},{n:"grin",at:2.067,w:"day",env:n=>({p:[4,1.2,30],l:[-26,27,8+n*1.5],f:50,sky:2.2,sz:0}),go(n,t,e){let i=t-.45,s=.03+i*.1;q(n,960+i*-34,560+i*26,1+t*.05,s,r=>{r.translate(-960,-540);let a=1;kn(r,1230,20,190,176,{n:1,dx:12,rot:t*4,ow:9}),$(r,[{p:ie([[420,800,104],[800,770,96],[1030,720,82],[1240,690,72],[1420,560,46]]),f:ve.f,s:ve.s,sw:46,rw:12,lw:4.4,t:l=>{B(l,W([[960,690],[1040,650],[1130,672]]),3,ve.l),l.fillStyle="rgba(255,246,236,.55)",l.fill(Z([[1090,650],[1210,630],[1300,600],[1330,650],[1230,720],[1150,760],[1180,700]]))}}],9),Rs(r,[1236,-20],[1520,860],25,32,{ow:9}),$(r,[{p:ie([[1210,660,66],[1290,636,60]],0),f:"#efbf3e",s:"#a8761c",sw:22,rw:10,lw:4}],7),q(r,1400,628,1,-1.15,l=>$(l,mn(0,0,-Oe/2+.5,3.5,ve,1,"fist",4.6,16),8)),kn(r,1740,1010,430,190,{n:4,dx:26,rot:t*4,ow:9}),q(r,590,470,3.15,-.02,l=>Hl(l,{angry:7,wide:1})),$(r,[{p:Z([[250,1200,1],[300,980],[400,800],[560,724],[780,730],[980,800],[1220,900],[1500,1010],[1560,1200,1]]),f:ve.f,s:ve.s,sw:0,lw:5,d:l=>{l.fillStyle=ve.s,l.fill(Z([[200,1200],[360,900],[480,760],[560,760],[500,900],[640,1040],[900,1090],[1500,1140],[1500,1300],[200,1300]]))},t:l=>{B(l,W([[760,860],[900,900],[1010,960]]),4,ve.l),B(l,W([[1190,1e3],[1220,950],[1290,940]]),4,ve.l)}},{p:Z([[330,1100,1],[340,900],[380,830,1],[440,850],[430,1100,1]]),f:sr.f,s:sr.s,sw:30,lw:4}],10);let o=Math.exp(-Math.pow((t-.33)/.17,2));Kh(r,1430,790,420,"rgba(255,206,60,.95)",o),bi(r,1310,650,300*o+1,o),bi(r,1450,800,170*o+1,o,"#fffbe0");for(let l=0;l<26;l++)Vt(r,yt(1380+tt(l,1)*330+t*60,780+tt(l,2)*170+t*t*160,2+tt(l,3)*6),"#fff")})}},{n:"low",at:3.067,w:"day",env:n=>({p:[-2,.34,14-n*.4],l:[-34,8.6,48-n*.4],f:46,sky:2.9}),go(n,t,e,i){let s=-.9+t*1.05+Cn((t-1.5)/.8)*1.6,r={x:835+t*30,y:868};Ps(n,r.x,r.y+4,230,20,.4);{let a=.93+t*.03,o=rf([[0,[1075,360]],[1.2,[1120,300]],[1.75,[1050,320]],[2.3,[1040,330]]],t),l=Cn((t-1.2)/.6),c=100*H(.72,.98,At(0,1.2,t))*H(1,.62,l),h=(H(985,1090,l)-r.x)/a,f=(H(330,285,l)-r.y)/a;l<.1&&(Rs(n,[960,235+t*30],[o[0],o[1]],8,11,{ow:5}),kn(n,950+t*20,225+t*40,44,58,{n:1,dx:8,rot:t*5,ow:5})),q(n,r.x,r.y,a,0,u=>ar(u,{sw:92,wa:46,arms:[[h-30,f+16,-1,-1.35,"fist",1,1],[h+44,f,1,-1.35,"fist",1,0]],hx:16,ph:1.2+t*1.6,fr:d=>q(d,38,-690,.86,.03,m=>pf(m))})),l>0&&Rs(n,[o[0],o[1]],[H(o[0]+60,1700,l),H(o[1],170,l)],12,8,{ow:5}),kn(n,o[0],o[1],c,104,{n:l>.3?4:2,dx:13,rot:t*5,ow:6})}for(let a=0;a<5;a++){let o=t-.7-a*.12;o>0&&lr(n,1230+a*60+o*120*(1+tt(a,1)),600-o*110+70*Math.sin(o*5+a)-a*12,.7+.25*tt(a,2)+o*.35,a%2?st.blue:Gt("#e8b23a","#a8741f"),o*3+a,e)}Mi(n,1040,120,4,e,.42)},fg(n,t,e){let i=Math.sin(e*3)*5;q(n,25,Math.max(0,1-t*2)*8,1,0,s=>{$(s,[{p:Z([[1610,-60,1],[1590,300],[1596,640],[1612,860,1],[2e3,860,1],[2e3,-60,1]]),f:"#363f6e",s:"#20264b",sw:120,rw:16,lw:5,t:r=>{B(r,W([[1700,300],[1740,560],[1730,850]]),4,"#1b2042")}}],13),$(s,[{p:Z([[1570,-60,1],[1560,300],[1535+i,610,1],[1650+i,626,1],[1680,300],[1700,-60,1]]),f:"#a8507a",s:"#6f2f58",sw:44,rw:12,lw:4.5,t:r=>{for(let a of[0,34])B(r,W([[1600+a,-20],[1594+a,300],[1578+a+i,612]]),3.5,"#c987a5")}}],10),q(s,1768,20,3.6,.06,r=>$(r,mn(0,0,0,1.5,De,1,"open",2.4,7),3)),q(s,1800,900,1,0,r=>{let a=new Path2D;a.roundRect(-215,-90,520,240,26),$(r,[{p:a,f:"#3c3d49",s:"#25263a",sw:50,rw:10,r:"#8c8d99",lw:5}],12),$(r,[{p:Ht([[-60,-20],[70,-34],[80,60],[-50,76]]),f:"#8a8c98",s:"#55576a",sw:18,lw:4},{p:yt(12,20,26,18),f:"#d3d4d8",lw:4}],6)}),$(s,[{p:Z([[1590,1120,1],[1600,1040],[1720,1010],[2e3,1010,1],[2e3,1120,1]]),f:"#e9e4ee",s:"#9d96bd",sw:30,lw:5}],11)}),Mi(n,1120,150,9,e,.36)}},{n:"calm",at:5.333,w:"day",env:n=>{let t=At(.36,.55,n);return{p:[H(6,4,t),1.55,H(-20,-26,t)],l:[H(6.5,10,t),6.2,-104],f:H(43,41,t),sh:[-3,-33,2.6,1],poles:0}},pre:n=>n.board(Bn.slice(0,4),null,"f4"),bb:n=>.4+2.2*At(.36,.58,n),go(n,t,e){let i=At(.36,.55,t),s=At(.4,.62,t);s&&(n.fillStyle=`rgba(34,38,110,${.34*s})`,n.fillRect(0,0,1920,1080));let r=H(1.13,3,i)+t*.05,a=(o,l)=>o.replace(/../g,(c,h)=>c);q(n,H(1334,1340,i),H(334,292,i),r,0,o=>gn(o,{face:"angry",t:e,wind:Math.sin(e*7),breath:Math.sin(e*3),...s>.5?{col:{f:"#a9a1d3",s:"#8a81bd"},tank:Gt("#a9763a","#7d5226")}:{}}))},shafts:.4},{n:"hit",at:6.4,flash:1,go(n,t,e){let i=t*30|0,s=i<2;of(n,1330,640,46,i+3,s?"#181b2b":"#f7edcf",s?"#f1e6c6":"#2a2c44",150),s&&(n.fillStyle="rgba(24,27,43,.93)",n.beginPath(),n.moveTo(0,0),n.lineTo(1e3,0),n.lineTo(1200,640),n.lineTo(900,1080),n.lineTo(0,1080),n.fill());let r=s?"#0c0d16":"#20233a",a=s?"#efe4c4":"#fff";af(n,l=>q(l,1340,464,1.4,0,c=>gn(c,{band:0,t:e})),a,s?null:"#20233a",6),af(n,l=>mf(l,0,e),r,a,3);let o=(l,c)=>{for(let h=3;h>=0;h--){let f=yt(l+h*26,c,78,132,.05);Vt(n,f,r),B(n,f,5,a)}B(n,yt(l,c,52,92,.05),4,a),Vt(n,yt(l,c,14,20),a)};o(320,580),B(n,W([[400,578],[1345,640],[1620,650]]),44,a),B(n,W([[400,578],[1345,640],[1660,650]]),32,r),o(1720,820),q(n,1345,640,1,.2+i*.4,l=>{for(let c=0;c<8;c++){let h=c*.785,f=c%2?70:120;Vt(l,Ht([[Math.cos(h)*f,Math.sin(h)*f],[Math.cos(h+.3)*26,Math.sin(h+.3)*26],[0,0],[Math.cos(h-.3)*26,Math.sin(h-.3)*26]]),r)}for(let c=0;c<8;c++){let h=c*.785,f=c%2?46:86;Vt(l,Ht([[Math.cos(h)*f,Math.sin(h)*f],[Math.cos(h+.3)*18,Math.sin(h+.3)*18],[0,0],[Math.cos(h-.3)*18,Math.sin(h-.3)*18]]),"#fff")}})}},{n:"bend",at:6.5,w:"day",env:n=>({p:[-8,1.55,2-n*.35],l:[55,9.5,22],f:42,sky:.4}),bb:()=>1.2,go(n,t,e){cg(n,t,e);let i=.04+t;if(or(n,1210,640,i,46,{s:3,v:1100,g:520,r:12}),or(n,600,700,i*.8,20,{s:9,v:700,g:500,r:10,c:["#fff","#f4efff","#d8d2e6"]}),t<.5)for(let s=0;s<14;s++){let r=tt(s,2)*6.3,a=60+t*500;B(n,W([[1010+Math.cos(r)*a,640+Math.sin(r)*a],[1010+Math.cos(r)*(a+90*(1-t*2)),640+Math.sin(r)*(a+90*(1-t*2))]],0),6*(1-t*2)+.1,"#fff")}},shafts:.6,top:.95,wash:n=>.86*(1-At(0,.28,n)),shake:n=>26*Math.exp(-n*5)},{n:"stunned",at:8.733,w:"day",env:n=>({p:[-6,1.6,42],l:[2,9.2,104],f:44,sky:3.6}),bb:()=>1.4,go(n,t,e){for(let s=0;s<6;s++)ga(n,120+s*320+Math.sin(s+e)*20,170+tt(s,2)*230+t*90,.9+tt(s,3)*.8,s+t*3);lr(n,1730,170+t*50,1.4,st.blue,.2+t*.5,e),lr(n,60,230+t*50,1.3,Gt("#e8b23a","#a8741f"),1.4,e),q(n,945,2130+Math.sin(e*20)*2,2.55+t*.05,0,s=>{ar(s,{arms:[[-68,-525,1,1.9,"fist",1],[60,-544,-1,-1.9,"fist",-1]],sw:146,wa:66,ar:34,neck:44,cut:"tank",fc:{angry:10,up:-5,wide:-3,look:0,v:0,mouth:t<.22?"small":"flat"},fy:22,fsz:.86})}),ii(n,[[830,1130],[800,900],[720,620],[652,360]],36,{ow:7}),ii(n,[[1130,1130],[1100,800],[1096,460],[1130,175]],40,{ow:7});let i=(s,r,a,o)=>q(n,s,r,1,o,l=>$(l,[0,1,2,3].map(c=>({p:ie([[-64*a,-50+c*38,22],[-6*a,-60+c*39,24],[44*a,-48+c*37,20]]),f:ve.f,s:ve.s,sw:11,lw:3})).concat([{p:ie([[-74*a,34,30],[-26*a,-66,24],[20*a,-86,18]]),f:ve.f,s:ve.s,sw:12,lw:3}]),6));i(772,800,1,-.16),i(1098,752,-1,.08),si(n,640,1010,26,.8),si(n,1300,1e3,30,.8)},shafts:.4},{n:"stare",at:9.433,w:"day",env:n=>({p:[.35,1.5,12.6-n],l:[1.2,2.3,-60],f:34}),bb:()=>5,go(n,t,e){let i=3.9+Ze(t/.8)*.75;q(n,992,412+t*30,i,0,r=>gn(r,{face:"angry",col:zl,tank:Gt("#d0963a","#96601c"),cuffs:0,legs:0,t:e,wind:Math.sin(e*7)*.6})),n.save();let s=i/4.1;$(n,[{p:Z([[850,905+t*120],[900,918+t*120],[980,924+t*120],[1030,914+t*120],[1020,946+t*120],[940,962+t*130],[856,946+t*120]]),f:"#8f8da0",s:"#66647c",sw:14,lw:0,no:1}],0),or(n,950,930,.12+t*.4,18,{s:5,v:480,g:760,r:11}),n.restore();for(let r=0;r<4;r++)ga(n,[70,400,1560,1820][r],60+t*160+tt(r,1)*120,1.7,r*2+t*2)},fgb:7,fg(n,t){q(n,-t*60,0,1,0,e=>{ii(e,[[180,1100],[170,700],[150,300],[190,-40]],74,{ow:13}),$(e,[0,1,2].map(i=>({p:ie([[60,900+i*70,44],[200,860+i*74,50],[380,920+i*70,44]]),f:"#c9957e",s:"#84545a",sw:26,lw:6})),12)})},shafts:.5},{n:"latch",at:10.267,w:"day",env:n=>({p:[33.6,3.4,14],l:[35.4,0,13],f:50,r:.95,sh:[0,0,0,0]}),bb:()=>9,go(n,t,e){let i=t>1.12,s=i?De:zl,r=Es((t-1.62)/.4);q(n,960,540,1.02+t*.045,.02*Math.sin(t*2)-t*.015,a=>{a.translate(-960+t*10,-540-t*14),tf(a,s),ef(a,i?De:Gt("#a9a1d0","#847bb3"),{wig:Math.sin(t*9)*10*(t>1.7)}),q(a,1e3,470,.86,0,c=>{c.translate(-1e3,-470),jh(c,r,i)});let o=At(1.75,2.15,t);q(a,-o*520-100,o*60-60,1.13,0,c=>{$(c,[{p:Z([[-120,930,1],[160,880],[420,860],[560,900],[640,1010],[560,1120],[360,1180],[-120,1300,1]]),f:s.f,s:s.s,sw:60,lw:5}],11);let h=u=>({p:ie(u),f:s.f,s:s.s,sw:24,lw:5}),f=o*40;$(c,[h([[430,860,50],[400,700+f,50],[440-f,600+f,46],[520-f*2,560+f,38]]),h([[480,870,52],[470,740+f,50],[520-f,670+f,46],[600-f*2,650+f,38]]),h([[540,900,52],[560,800+f,50],[610-f,760+f,44],[670-f*2,770+f,36]]),h([[560,1010,60],[660,980,54],[728-f,900,46],[742-f*2,830,34]])],10),B(c,W([[700-o*40,856],[734-o*50,848],[758-o*50,866]]),4)}),t>1.68&&(si(a,620,700+(t-1.7)*140,46*(1-At(1.7,2.5,t)),1-At(2,2.6,t),["#e8b999","#b97c63"]),or(a,640,700,t-1.68,26,{s:8,v:260,g:900,r:14,c:["#7d4a38","#a65f42","#43414f"]}));let l=t%1;i&&bi(a,1060+tt(t|0,3)*300,560-(t|0)*70,150*Math.sin(ge(l*2.4)*Oe),1)})}},{n:"chalk",at:12.9,w:"day",env:n=>({p:[0,2,58-n*.05],l:[44,9,104],f:44,sky:2.55,wet:0,poles:0,scr:0}),bb:()=>4.5,go(n,t,e){n.save(),n.filter=`blur(${3*n.canvas.width/1920}px)`,pa(n,1130,330,1150,250,5,["#f3f6fb","#8fb0dc","#ffffff"]),n.restore();let i=At(.3,.9,t)*(1-At(4.35,4.75,t));if(i){let c=n.createLinearGradient(700,0,1050,0);c.addColorStop(0,"rgba(20,24,64,0)"),c.addColorStop(1,`rgba(20,24,64,${.52*i})`),n.fillStyle=c,n.fillRect(0,0,1920,1080)}let s=1440,r=790,a=At(.35,.68,t)*(1-At(3.95,4.6,t));if(a>0){let c=t<1.35?0:t<2.95?1:2,h=c==0?0:c==1?At(1.8,2.6,t):At(2.95,3.5,t);if(sg(n,s,r,1.02,c,h,e,a),t>3.3){let f=At(3.3,3.8,t);for(let u=0;u<8*f;u++)ei(n,[[660+u*46,548],[690+u*46,548]],6,u+3)}}let o=Math.sin(t*2.6)*.035*Math.exp(-t*.35),l=At(4.45,4.75,t);q(n,470,190,1,o,c=>{nf(c,60,200+Cn(l)*30,.86,-.06)}),q(n,340,62,1,0,c=>{Wl(c,-10,150,1,{open:l,r:.02+o*.4}),l<.5&&$(c,[{p:Ht([[268,100],[336,88],[362,150],[306,206]]),f:"#55565f",s:"#343541",sw:14,lw:4}],5)}),Zl(n,e,60,4,.7)}},{n:"slam",at:17.867,w:"day",env:n=>{let t=At(0,.9,n),e=Cn((n-.95)/.6);return{p:[86,H(23,26.5,t),-34],l:[H(20,16,t)+e*10,H(-4,2,t)+e*9,H(50,58,t)+e*34],f:H(42,50,t)-e*24,ring:n<.62?1+n*78:0,sky:3.4,ink:.35}},smear:n=>[90*Cn((n-.98)/.5),40*Cn((n-.98)/.5)],go(n,t,e,i){let s=i.proj(0,0,4),r=s.k,a=Ze(t/.35);n.save(),n.beginPath(),n.ellipse(s.x,s.y,r*9.5*a,r*2.7*a,0,0,7),n.fillStyle="#42663a",n.fill(),B(n,yt(s.x,s.y,r*9.5*a,r*2.7*a),r*.7,"#a6c55a"),n.fillStyle="#4a3b45",n.beginPath(),n.ellipse(s.x,s.y+r*.2,r*7.8*a,r*2.1*a,0,0,7),n.fill(),n.restore();for(let l=0;l<34;l++){let c=l/34*6.283,h=(5+tt(l,1)*4)*a,f=s.x+Math.cos(c)*h*r,u=s.y+Math.sin(c)*h*r*.28-Math.max(0,Math.sin(t*4.5+tt(l,3)))*r*1.6*(t<.7),d=r*(.7+tt(l,2)*1.1);Zt(n,{p:Ht([[f-d,u+d*.5],[f-d*.5,u-d*.8],[f+d*.4,u-d],[f+d,u+d*.4]]),f:"#efe4cf",s:"#b7a5a3",sw:d*.6,lw:1.6})}si(n,s.x,s.y-r*1.5*a,r*7*a,.5*(1-At(.3,1.1,t)));let o=At(0,.5,t);q(n,0,H(90,0,o),1,0,l=>{$(l,[{p:Ht([[-40,1040],[1960,1020],[1960,1140],[-40,1140]]),f:"#e3cfa9",s:"#b89f86",sw:14,lw:4}],6),q(l,1450,950,1,Math.sin(t*30)*.05*Math.exp(-t*2),c=>$(c,[{p:Ht([[-52,-66],[52,-66],[38,86],[-38,86]]),f:"#f5f1ee",s:"#b9b3c9",sw:18,lw:3.5,t:h=>{h.fillStyle="#2f58aa",h.fillRect(-46,-14,92,46),B(h,Ht([[-52,-66],[52,-66],[38,86],[-38,86]]),3.5)}},{p:yt(0,-66,54,13),f:"#5a3a33",lw:3.5}],6))})},shake:n=>30*Math.exp(-n*4)*(n<.9)},{n:"wall",at:19,w:"day",env:n=>{let t=Ze(n/.22);return{p:[86,26,-34],l:[H(20,23.4,t),H(4,9.6,t),104],f:H(24,11,t),ink:.35,poles:0}},smear:n=>[60*(1-Ze(n/.24)),30*(1-Ze(n/.24))],go(n,t,e,i){for(let r=0;r<11;r++)for(let a=0;a<22;a++){let o=Math.abs(a-10.5);if(!(r==5||o>5&&o<7&&r>1&&r<9||o>7&&o<9&&r>2&&r<8||o>9&&r==5))continue;let c=i.proj(34.6-a*.52,20.6-r*.52,103.1);c.z>1&&t>.12&&(n.fillStyle="#f2c866",n.beginPath(),n.arc(c.x,c.y,c.k*.2,0,7),n.fill())}t>.3&&xa(n,i);let s=Ze(t/.35);for(let r=0;r<2;r++)for(let a=0;a<9;a++){let o=a*250-60+r*110+tt(a,r)*90,l=(120+tt(a,r+3)*130)*s*(1-r*.3),c=H(1120,1020+r*70,s),h=170+tt(a,r+6)*70;Zt(n,{p:Z([[o-h,c+300,1],[o-h,c],[o-h*.8,c-l*.55],[o-h*.42,c-l*.6],[o-h*.2,c-l],[o+h*.2,c-l*.92],[o+h*.42,c-l*.55],[o+h*.8,c-l*.5],[o+h,c],[o+h,c+300,1]]),f:"#f3efdc",s:"#c4bace",sw:30,lw:1.6,ic:"#b3a9bd"})}}},{n:"open",at:19.467,w:"day",env:n=>({p:[14,2.4,60],l:[25,10.6,104],f:42,sky:3}),bb:()=>2,go(n,t,e,i){xa(n,i);for(let s=0;s<14;s++){let r=t+.25,a=120+tt(s,1)*1800,o=560+tt(s,2)*330-r*340*tt(s,3)+r*r*420,l=16+tt(s,4)*26;o<980&&Zt(n,{p:Z([[a-l,o],[a-l*.4,o-l*.8],[a+l*.7,o-l*.7],[a+l,o+l*.3],[a,o+l*.6]]),f:"#f6e9d2",s:"#c4aea0",sw:l*.6,lw:2})}q(n,0,t*-16,1,0,s=>Wl(s,300,330+At(.3,.7,t)*-40,1.05,{open:1,r:.1-At(.2,.7,t)*.1})),Zl(n,e,40,6)}},{n:"arm2",at:20.1,w:"day",env:n=>({p:[10,2,58],l:[26,11.5,104],f:38,r:.1}),bb:()=>6,smear:n=>n<.1?[120*(1-n/.1),-60*(1-n/.1)]:[0,0],go(n,t,e,i){xa(n,i),q(n,-60-t*20,330,.7,-.1,s=>ff(s,De,Math.sin(t*9)*12)),q(n,1730+t*60,60+t*200,1,t*3,s=>ga(s,0,0,2.2,.2))},after:n=>n>.33?[160*(n-.33)/.1,-220*(n-.33)/.1,10]:0},{n:"cuff2",at:20.533,w:"day",env:n=>({p:[12,1.6,56],l:[26,1.2,104],f:38}),bb:()=>6,go(n,t,e){Mi(n,1090,90,3,e,.4),q(n,0,0,1.02+t*.05,0,i=>{$(i,[{p:Z([[1240,-60,1],[1190,300],[1130,700],[1080,1140,1],[2e3,1140,1],[2e3,-60,1]]),f:"#363f78",s:"#23285c",sw:0,rw:0,lw:5,d:s=>{s.fillStyle="#23285c",s.fill(Z([[1200,-60,1],[1560,-60,1],[1480,300],[1500,1140,1],[1e3,1140,1]]))},t:s=>{B(s,W([[1640,560],[1700,720],[1830,690]]),4,"#1b2042")}}],10),q(i,0,Math.sin(t*8)*8,1,0,s=>{$(s,[{p:Z([[760,-60,1],[770,120],[760,200,1],[1050,220,1],[1070,100],[1080,-60,1]]),f:De.f,s:De.s,sw:60,lw:4.5}],9),q(s,870,560,6.6,.02,r=>$(r,mn(0,0,0,1,De,-1,"open",.9,3),1.6)),Yl(s,880,370,620,360,.08)})})},after:n=>n>.3?[150*(n-.3)/.1,200*(n-.3)/.1,12]:0},{n:"ankles",at:21,w:"day",env:n=>({p:[12,.9,62],l:[14,1.5,104],f:40}),bb:()=>4,smear:n=>[120*(1-At(0,.16,n)),-160*(1-At(0,.16,n))],go(n,t,e){q(n,960,540+H(-260,0,Ze(t/.16)),1+t*.03,0,i=>{i.translate(-960,-540);let s=[[640,-1,0],[1420,1,.03]];for(let[a,o,l]of s)$(i,[{p:Z([[a-200,-90,1],[a-215,200],[a-205,470,1],[a+205,470,1],[a+200,200],[a+215,-90,1]]),f:"#363f78",s:"#23285c",sw:0,rw:0,lw:5,d:c=>{c.fillStyle="#23285c",c.fill(Z([[a-260,-90,1],[a-60,-90,1],[a-110,260],[a-60,520,1],[a-260,520,1]]))},t:c=>{B(c,W([[a-40,110],[a+40,150],[a+130,190]]),4,"#1b2042")}}],9),$(i,[{p:Z([[a-240,800],[a-140,700],[a+160,690],[a+260,800],[a+240,900],[a-220,900]]),f:"#e9ddc6",s:"#a99a92",sw:46,lw:4.5}],9);for(let[a,o,l]of s)Yl(i,a,580,430,230,l);let r=t-.2;r>0&&q(i,1790+r*120,560-r*300+r*r*900,1.7,.4+r*2,a=>$(a,[{p:Ht([[-52,-66],[52,-66],[38,86],[-38,86]]),f:"#f5f1ee",s:"#b9b3c9",sw:18,lw:3,t:o=>{o.fillStyle="#2f58aa",o.fillRect(-46,-14,92,46)}}],5)),Mi(i,960,240,3,e,.26)})},fgb:2,fg(n,t,e){Mi(n,1130,260,8,e,.3)},after:n=>n>.55?[260*(n-.5)/.2,-300*(n-.5)/.2,16]:0},{n:"wrist",at:21.6,w:"day",env:n=>({p:[12,2,60],l:[29,10.5,104],f:36,r:.16}),bb:()=>9,go(n,t,e,i){xa(n,i);let s=t>.42,r=s?De:Gt("#c2bbe3","#9a90c8");q(n,960,560,1+t*.05,-.02+t*.02,a=>{a.translate(-960,-560),ff(a,r,Math.sin(t*7)*14,s)})}},{n:"field",at:22.6,w:"day",env:n=>({p:[0,2.6,-6+n*.4],l:[0,3.4,-104],f:43,poles:0,sh:[-6,-34,2.6,1]}),bb:()=>.3,pre:n=>n.board(Bn.slice(0,4),null,"f4"),go(n,t,e){let i=At(.05,.3,t);Be(n,1012,652,172,s=>ce(s,{back:1,skin:Yt[1],hair:Kt.dark,hst:"buzz",top:Gt("#6b5a4a","#3d3038"),pant:Gt("#2f4a34","#1c2b24"),arms:[null,[70,-790,1,Oe,"fist",1,1]]}),{}),q(n,1024,470,1,H(-.1,.42,i),s=>$(s,[{p:Ht([[-7,60],[7,60],[8,-90*i-30],[0,-130*i-40],[-8,-90*i-30]]),f:"#f1ebe2",s:"#a59cb6",sw:6,lw:2.4}],4)),bi(n,1e3,508,60*(1-i)+20,1-i*.7,"#fff3c8")},shafts:.3},{n:"eyeflash",at:22.967,flash:1,go(n,t){of(n,950,520,120,(t*30|0)+4,"#191a26","#f3e6c4",30),Vt(n,yt(630,540,112,190),"#07070c"),Vt(n,yt(680,430,30,42),"#f6eccf"),q(n,560,230,2.4,.3,e=>Vt(e,Ht([[-90,-14],[90,-4],[84,16],[-90,2]]),"#0a0a12")),bi(n,955,515,60)}},{n:"stake",at:23.1,go(n,t,e){let i=1.02+t*.02;n.fillStyle="#eee8f4",n.fillRect(0,0,1920,1080),q(n,960,540,i,0,r=>{r.translate(-960,-540),Vt(r,Z([[-80,-80,1],[215,-80,1],[262,260],[258,560],[330,860],[420,1160,1],[-80,1160,1]]),De.s),Gi(r,640,540,1.95,{refl:a=>{a.fillStyle="#5c7fa8",a.fillRect(-90,-120,180,90),a.fillStyle="#7d3a3c",a.fillRect(-90,-66,180,40),a.fillStyle="#c9992f",a.fillRect(-30,-62,60,22);let o=a.createLinearGradient(0,-30,0,120);o.addColorStop(0,"#5a9440"),o.addColorStop(1,"#1c3a1e"),a.fillStyle=o,a.fillRect(-90,-30,180,160),q(a,-4,62,.155,0,l=>ce(l,{back:1,skin:Yt[0],hair:Kt.blond,top:st.white,pant:st.char,ph:e*7,bd:c=>{c.fillStyle="#c93436",c.fillRect(-90,-610,180,70)}}))}}),Gi(r,1580,540,1.9,{}),Wi(r,630,200,1.85,1),Wi(r,1580,206,1.75,-1);for(let a of[960,1008])B(r,W([[a,100],[a+(a<980?14:10),160],[a,232]]),5,"#8f84ba")});let s=Math.sin(e*11)*1.6;q(n,0,0,1,0,r=>Xl(r,940+s+t*8,520,1,0,1100)),bi(n,1060,520,130*(1-At(0,.5,t)))},fgblur:n=>n>.7?4:0},{n:"steady",at:24.6,w:"day",env:n=>({p:[2,1.6,34],l:[-50,4.5,40],f:30,sky:2.4}),bb:()=>8,dim:.42,go(n,t,e){let i=850+t*8;q(n,i,460,1,0,r=>{let a=yt(0,0,770,790);$(r,[{p:a,f:"#eee8f4",s:De.s,sw:0,lw:0,d:l=>{l.save(),l.fillStyle=De.s,l.fill(Z([[-900,-900,1],[-500,-900,1],[-530,-300],[-440,100],[-220,520],[60,900],[-900,900,1]])),l.fillStyle="#fdf6e2";let c=new Path2D;c.rect(-2e3,-2e3,4e3,4e3),c.ellipse(-52,0,752,800,0,0,7),l.fill(c,"evenodd"),l.restore()}}],13),Gi(r,-170,-70,1.12,{}),Gi(r,340,-74,1.03,{}),Wi(r,-176,-280,1.15,1),Wi(r,340,-280,1.1,-1);for(let l of[18,50])B(r,W([[l,-300],[l+7,-270],[l,-236]]),4,"#8f84ba");let o=t<.3?2:t<.55?0:t<.95?2:1;o==1?B(r,W([[14,284],[70,276],[130,278],[188,284]]),7):Zt(r,{p:Z([[6,284,1],[70,270+(o?-6:0)],[130,270+(o?-6:0)],[200,284,1],[130,300+o*6],[70,300+o*6]]),f:o?"#3a1a2c":"#f3dfe6",lw:6,d:l=>{o&&(l.fillStyle="#fff",l.fillRect(20,266,170,9))}}),B(r,W([[76,322],[110,330],[144,320]]),4,"#a79dce")});let s=At(.92,1.16,t);if(s>0){let r=Math.sin(e*8)*14;q(n,-900+s*900,0,1,0,a=>$(a,[{p:Z([[-80,960,1],[180,922+r],[420,944-r],[640,960+r,1],[650,1060+r,1],[420,1080-r],[180,1050+r],[-80,1100,1]]),f:"#b75a78",s:"#7c3355",sw:34,rw:0,lw:4.5,t:o=>{for(let l of[22,50,96,112])B(o,W([[-80,960+l],[180,922+r+l],[420,944-r+l],[640,960+r+l]]),l==50?22:4,"rgba(240,170,186,.38)");for(let l=0;l<3;l++)o.fillStyle="rgba(240,170,186,.25)",o.fillRect(90+l*190,900,46,220);for(let l=0;l<6;l++)B(o,W([[640,970+r+l*17],[688,966+r+l*19]],0),5,"#8f3f60")}}],10))}Xl(n,980+Math.sin(e*10)*2,1010,.62,.05,1200),Zl(n,e,20,5,.6)}},{n:"tired",at:26.167,w:"rain",env:n=>({p:[-46.6,1.9,8],l:[-40,1.35,8],f:30,wet:.72,train:0}),bb:()=>6,go(n,t,e){let i=At(.55,1,t),s=H(1,.219,i);i<=0&&(n.fillStyle="#f3f1f2",n.fillRect(0,0,1920,1080)),q(n,H(960,643,i),H(540,365,i),s,0,r=>{r.translate(-960,-540);let a=1120,o=800,l=yt(a,o,1460,1460);i>.3&&fr(r,a,o,3.08/.219,{side:1,ph:0,tilt:0,face:"grit",t:e},{sh:0}),r.save(),r.globalAlpha*=1-At(.35,.75,i),$(r,[{p:l,f:"#f2f0f3",lw:0,rw:0,d:h=>{h.fillStyle="#bcb5d9",h.fill(Z([[-600,-900,1],[215,-900,1],[262,200],[258,560],[430,1100],[900,2400,1],[-600,2400,1]]))}}],i>0?60:10),r.restore();let c=1-At(.3,.6,i);if(c>0){r.save(),r.globalAlpha=c;let h=_=>{_.fillStyle="#5c5a74",_.fillRect(-90,-120,180,260);for(let g=0;g<14;g++)_.fillStyle=["#d94f4a","#2f8a7c","#e6bd3c","#efe9e6","#3a5db0"][g%5],_.fillRect(-84+g*13,8+g%3*5,11,40),_.fillStyle=["#f0c7ae","#7c4c36"][g%2],_.beginPath(),_.arc(-78+g*13,2+g%3*5,6,0,7),_.fill();_.fillStyle="#e9e4ee",_.fillRect(-90,46,180,16)},f=At(.3,.42,t),u=1-.93*At(.44,.5,t)*(1-At(.6,.68,t)),d=_=>{_.fillStyle="#7d3a3c",_.fillRect(-90,-120,180,90);let g=_.createLinearGradient(0,-30,0,120);g.addColorStop(0,"#5a9440"),g.addColorStop(1,"#1c3a1e"),_.fillStyle=g,_.fillRect(-90,-30,180,160),q(_,-4,50,.12,0,p=>ce(p,{back:1,skin:Yt[0],hair:Kt.blond,top:st.white,pant:st.char,ph:e*7}))};if(Gi(r,640,540,1.95,{open:H(1,.34,f)*u,tired:f>.5,side:-1,lid:"#c8c2dc",refl:t<.34?d:h}),Gi(r,1575,540,1.9,{open:H(1,.8,f)*u,tired:f>.5,side:1,lid:"#c8c2dc"}),u<.6)for(let[_,g]of[[640,1],[1575,-1]])Zt(r,{p:Z([[_-165,600,1],[_-150,400],[_-60,345],[_+80,345],[_+165,410],[_+165,600,1]]),f:"#c5bfda",s:"#b3abd0",sw:14,lw:3,ic:"#8f84ba"}),r.fillStyle="#f3f1f2",r.fillRect(_-240,600,480,190),B(r,W([[_-172,610],[_,592],[_+172,606]]),17),B(r,W([[_-130,632],[_,620],[_+130,630]]),6,"#e79ab0");Wi(r,630,236,1.85,1),Wi(r,1580,240,1.75,-1);for(let _ of[960,1008])B(r,W([[_,100],[_+12,160],[_,232]]),5,"#8f84ba");let m=(t-.35)*600;t>.35&&B(r,W([[930,40],[850,120],[806,260],[790,360+m*.5]]),5,"#dcd8ee"),t>.35&&Zt(r,{p:Z([[790,350+m*.5,1],[808,420+m*.5],[790,440+m*.5],[772,420+m*.5]]),f:"#f0eef8",s:"#c4bedd",sw:8,lw:4}),r.restore()}})},smear:n=>[0,0]},{n:"trudge",at:27.2,w:"rain",env:n=>{let t=At(.42,.85,n);return{p:[H(-46.6,-60,t),H(1.9,9.4,t),H(8,6,t)-n*1],l:[H(-40,-36,t),H(1.35,-.9,t),H(8,6,t)-n*1],f:H(30,31,t),wet:.72,train:0}},bb:n=>H(6,.4,At(.42,.8,n)),go(n,t,e,i){let s=At(.42,.85,t),r=t-1.4,a=va(t),o=1+r*.11;if(s>0){n.save(),n.globalAlpha=s;let f=d=>960+(d-960)*o*(1+(1-s)*2)-r*60,u=d=>540+(d-540)*o+(1-s)*-500;Be(n,f(1062),u(268),240*o,d=>ce(d,{skin:Yt[1],hair:Kt.dark,top:st.navy,pant:st.navy,arms:[null,[70,-800,1,Oe,"open",1]]})),Be(n,f(1570),u(196),240*o,d=>ce(d,{skin:Yt[1],hair:Kt.ginger,top:st.navy,pant:st.navy,ph:e*3,arms:[[-200,-480,1],null]})),q(n,f(416),u(446),.98*o,0,d=>hg(d)),q(n,f(1430),u(480),1*o,0,d=>fg(d)),n.restore()}let l=H(3.08,.6,s)*(s>=1?1+(t-.85)*.12:1),c=H(678,700,s)+Math.max(0,t-.85)*62,h=H(422,372,s)-Math.max(0,t-.85)*14;if(s>.8){let f=a/Oe%1;_a(n,c+20*l,h+576*l,l*1.4,f)}fr(n,c,h,l,{side:1,ph:a,tilt:H(0,.24,s),face:"grit",t:e},{ref:s>.8?.22:0,sh:s>.5?1:0}),s>.8&&_a(n,c+20*l,h+576*l,l*1.4,a/Oe%1)},fg(n,t,e){let i=Ze((t-.7)/.5);if(t<.7)return;let s=(1-i)*0,r=(1-i)*560;q(n,0,r,1,0,a=>{let o=[[60,850,.78,3,.12],[545,640,.78,5,.1],[300,870,.7,2,.05],[665,860,.62,4,0],[1100,900,.6,6,-.08],[1545,740,.8,3,.1],[1660,960,.6,1,-.04],[1880,900,.75,7,.05]],l=[st.green,st.teal,st.blue,st.char,st.navy];o.forEach(([c,h,f,u,d],m)=>ql(a,c+Math.sin(e*3+m)*5-t*14,h+Math.sin(e*4+m*2)*5,f,{r:d,sl:l[(u+m)%5],skin:Yt[u%5],off:m%4==3,ph:e*5,bx:m%2?-120:-170,pr:(tt(m,3)-.5)*.2,hx:-20+tt(m,5)*40})),[[70,1010,1,"cap",Gt("#8f7a5e","#5b4a45")],[330,1060,.9,"cap",st.navy],[600,1040,1.05,"plain",Kt.brown],[900,1e3,1.15,"cap",st.char],[1210,1e3,1.05,"beanie",Gt("#6fa0cf","#41679d")],[1450,1040,1,"plain",st.grey],[1660,1010,1.05,"curly",Gt("#8a4a35","#552b2b")]].forEach(c=>sf(a,c[0]-t*12,c[1]+Math.sin(e*3+c[0])*4,c[2],c[3],c[4]))})},drops:26},{n:"front",at:30.1,w:"rain",env:n=>({p:[-39.1,1.15,-8-n*.3],l:[-36.6,1.25,-70],f:40,wet:.95,sz:34,poles:0,dl:[-38.6,1.5,0]}),bb:()=>.4,pre:n=>n.board(Bn.slice(0,4),null,"f4"),go(n,t,e,i){let s=H(.36,.98,Math.pow(t/4,1.15)),r=va(t);ug(n,t);let a=h=>ce(h,{skin:Yt[3],hair:Kt.brown,top:st.navy,pant:st.navy,ph:e*7.5,...lf,arms:[[-10,-470,1,.6,"fist"],null]}),o=ge((t-1)/2.2),l=H(190,1300,Math.pow(o,2.1)),c=()=>{t>1&&o<1&&Be(n,H(820,-420,Math.pow(o,2)),500+l*.34,l,a,{ref:.22})};l<330&&c(),fr(n,868+Math.sin(r)*3*s,500-s*396,s,{face:(t*1.4|0)%2?"pant":"grit",t:e,step:Math.sin(r),swing:Math.sin(r),sweat:[[-58,-56,1],[52,-60,1.1],[74,-30,.9]],head:Math.sin(r)*.05,sash:0},{ref:.12}),_a(n,868+(Math.sin(r)>0?30:-30)*s,500+s*192,s*1.3,r/Oe%1),l>=330&&c()},drops:9},{n:"forty",at:34.1,w:"rain",env:n=>({p:[-33.6,1.7,26-n*.25],l:[-64,7.6,-8],f:46,wet:.8,train:0,dl:[0,0,8]}),bb:()=>.6,go(n,t,e,i){fr(n,1272-t*12,560,.26+t*.02,{face:"pant",t:e,step:Math.sin(t*5.4),sash:0,sweat:[[-58,-56,1]]},{ref:.25}),Be(n,1076,900,410,s=>ce(s,{skin:Yt[0],hair:st.teal,hst:"beanie",top:st.teal,pant:st.char,arms:[[-14,-440,1,.4,"fist"],[34,-430,-1,.4,"fist"]],fr:r=>cf(r,0,-470,.9)})),cr(n,550,590,[1.3,1.05],.045,"",t<.62?"40":"41",s=>{s.save(),s.translate(212,8),s.scale(76,76),s.lineCap="round",Hi.run(s),s.restore()}),q(n,1870,1180,1,0,s=>q(s,-20,60,1.2,0,r=>ce(r,{skin:Yt[2],hair:Kt.dark,top:st.navy,pant:st.navy,hst:"buzz",arms:[null,[60,-820,1,Oe]]}))),q(n,1660,1610,1.72,0,s=>ce(s,{skin:Yt[3],hair:Kt.brown,top:st.navy,pant:st.navy,...lf,rw:9,arms:t<.62?[[-26,-468,1,.5,"fist"],null]:[[-34,-440,1,.9,"fist"],[36,-430,-1,-.9,"fist"]],fr:t<.62?r=>lg(r,-20,-486):null}));for(let s=0;s<9;s++){let r=160+s*96,a=(t*1.3+tt(s,3))%1;Zt(n,{p:yt(r,(t>.62?430:810)+a*a*170,4.5,8),f:"#f7f5fa",lw:2})}},drops:18},{n:"car",at:35.4,w:"rain",env:n=>({p:[-34,1.9,20-n*1],l:[-60,5-.6*At(1,3,n),20-n*1],f:33,wet:.9,train:0,dl:[0,0,12]}),bb:()=>.4,go(n,t,e,i){let s=At(1,2,t);n.fillStyle=`rgba(18,18,36,${.55*s})`,n.fillRect(0,0,1920,1080);let r=va(t),a=At(.8,2.2,t),o=H(.72,.54,a),l={x:H(700,880,At(.6,3.6,t)),y:H(925,985,a),s:o};fr(n,l.x,l.y-566*o,o,{side:1,ph:r,tilt:.33,face:"grit",t:e},{ref:.25,flip:-1}),_a(n,l.x+20*o,l.y,o*1.5,r/Oe%1);let c=t-1;if(c>0){let f=l.x+60,u=705,d=At(0,1.25,c);if(q(n,f,u,1.5,0,m=>{if(m.translate(40,0),d<1){let _=W([[60,og+30],[90,60+Math.sin(e*5)*30],[300,120],[700,130],[1200,126]])}ei(m,Kl,7,2,d,1),c>1.35&&ei(m,rg,6,3,At(1.35,2,c),1),c>1.7&&ei(m,ag,6,4,At(1.7,2.2,c));for(let[_,g]of[[-226,1.8],[214,1.55]]){let p=At(g,g+.35,c);if(p>0){let y=_+(1-p)*(_<0?-420:420),x=20,v=[];for(let I=0;I<x;I++)v.push([y+Math.cos(I/x*6.283+e*3)*54,48+Math.sin(I/x*6.283+e*3)*54]);ei(m,v,7,5,1,1),ei(m,v.map(I=>[y+(I[0]-y)*.45,48+(I[1]-48)*.45]),6,6,1,1)}}}),d<1){let m=Kl.length,_=Math.min(m-1,Math.ceil(m*d)),g=Kl[_],p=f+(g[0]+40)*1.5,y=u+g[1]*1.5;ei(n,[[p,y],[H(p,1960,.3),H(y,1010,.55)],[H(p,1960,.65),H(y,1010,.9)],[1960,1010]],10,e*9|0)}}},drops:14},{n:"phone",at:39.9,w:"rain",env:n=>({p:[-56,2.6,6],l:[-20,1,6],f:34,wet:.75,train:0}),bb:()=>8,go(n,t,e,i){dg(n);for(let[s,r,a,o,l]of[[210,690,.95,.1,0],[1720,690,.95,-.08,2]])n.save(),n.filter="blur(3px)",ql(n,s,r,a,{r:o,sl:l?st.teal:st.green,skin:Yt[l],ph:e*5,bx:l?190:-190}),n.restore();q(n,970,500,1+t*.03,-.02,s=>{let r=new Path2D;r.roundRect(-430,-225,860,450,44),$(s,[{p:r,f:"#23243a",s:"#14152a",sw:18,rw:7,r:"#8d8a96",lw:5}],10);let a=new Path2D;a.roundRect(-378,-195,756,390,8),s.save(),s.clip(a),s.fillStyle="#74b246",s.fillRect(-378,-195,756,390),s.fillStyle="#8cc558";for(let o=0;o<9;o++)s.beginPath(),s.ellipse(-300+tt(o,1)*640,-160+tt(o,2)*180,120,8,0,0,7),s.fill();s.fillStyle="#a5403a",s.fillRect(-378,60,756,140),s.fillStyle="#f1e8de";for(let o of[60,96,140])s.fillRect(-378,o,756,4);s.fillStyle="#aab1c8";for(let o=0;o<6;o++)s.beginPath(),s.ellipse(-320+o*130,86+o%3*36,70,7,0,0,7),s.fill();q(s,-20,-120,.4,0,o=>{if(o.save(),t>.3&&q(o,-120,100,1.5*Es((t-.3)/.2),0,l=>{$(l,[{p:yt(0,0,92,92),f:"#ea7f55",s:"#b34f3e",sw:22,lw:4}],8);let c=[];for(let h=0;h<40;h++){let f=h*.42,u=h*1.9;c.push([Math.cos(f)*u,Math.sin(f)*u])}B(l,W(c),10,"#7c2c2c")}),rr(o,{ph:va(e),face:"grit",t:e}),o.restore(),t>.3)for(let l of[-1,1])B(o,W([[34+l*20,-90],[34+l*34,-170]],0),16),Vt(o,yt(34+l*36,-184,17),Pe)}),s.strokeStyle="#fff",s.lineWidth=5;for(let[o,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.beginPath(),s.moveTo(o*110-o*36,l*120),s.lineTo(o*110,l*120),s.lineTo(o*110,l*120-l*36),s.stroke();if(Vt(s,yt(-336,-160,13),"#e23b3b"),B(s,yt(-336,-160,17),4,"#fff"),t>.42)for(let o=0;o<4;o++){let l=Es((t-.42-o*.06)/.18);q(s,[250,305,262,205][o],[60,96,130,166][o],l*.62,0,pg)}s.restore(),B(s,a,4),Vt(s,Ht([[-300,-225],[-240,-225],[-300,225],[-360,225]]),"rgba(255,255,255,.07)")}),q(n,1120,690,1.22,.1,s=>{let r=Yt[0];$(s,[{p:ie([[-160,420,120],[-90,200,96],[-40,90,70]]),f:"#b7b3bb",s:"#7d7990",sw:46,rw:26,lw:5}],11),$(s,[{p:ie([[-70,190,66],[-30,60,74]],0),f:r.f,s:r.s,sw:30,rw:20,lw:4}],9),$(s,mn(-26,110,Oe+.12,3.7,r,1,"fist",4.6,18),9)})}},{n:"hang",at:40.8,w:"rain",env:n=>({p:[24,.8,8],l:[60,15,10],f:46,wet:.4,um:0}),bb:()=>1.4,go(n,t,e){let i=Math.sin(e*34)*2.4;q(n,960,540,1+t*.04,0,s=>{s.translate(-960,-540),Ql(s,190,1760,210,300),ya(s,190,1760,212,20,0);let r=16,a=[640,290],o=[1230,290];for(let l of[a,o])Xi(s,l[0],l[1]-14,96);ii(s,[[640,372],[790,436],[940,452],[1090,436],[1230,372]],12,{ow:5}),ec(s,430,160-Math.abs(Math.sin(e*5))*4,1.35),q(s,950+i,492,1,0,l=>gn(l,{arms:"up",hands:[[-150,-50],[150,-50]],bend:1,face:"grit",vein:1,sweat:[[-60,-40,1],[72,-30,1]],sash:0,t:e})),nc(s,e)})}},{n:"tally",at:41.533,w:"rain",env:n=>({p:[24,1.6,8],l:[60,3.6,2],f:44,wet:.4,um:0}),bb:()=>5,go(n,t,e){n.save(),n.filter="blur(4px)",Ql(n,-40,700,60,200),q(n,410,215,.95,0,i=>gn(i,{arms:"up",hands:[[-150,-50],[150,-50]],bend:1,face:"grit",vein:1,sash:0,t:e})),n.restore(),q(n,1140,915,1+t*.03,-.05,i=>{$(i,[{p:(()=>{let s=new Path2D;return s.roundRect(-560,-640,1200,1100,34),s})(),f:"#8a5140",s:"#5a3038",sw:30,rw:10,lw:5}],11),$(i,[{p:Ht([[-500,-560],[560,-590],[580,460],[-520,460]]),f:"#f3ece2",s:"#d2c5cc",sw:26,lw:4}],5),$(i,[{p:(()=>{let s=new Path2D;return s.roundRect(-190,-690,420,92,30),s})(),f:"#b9bfdc",s:"#767da8",sw:24,rw:8,r:"#fff",lw:4.5}],8);for(let s=0;s<3;s++){let r=-490+s*96;B(i,W([[-440,r+20],[-400,r],[-360,r+20],[-320,r+2],[-290,r+18]]),6);let a=[18,19,16-(t<.35?1:0)][s];for(let o=0;o<a;o++){let l=o/5|0,c=-190+l*112+o%5*21;o%5==4?B(i,W([[c-88,r+46],[c-4,r-14]],0),6):B(i,W([[c,r-18],[c-3,r+48]],0),6)}B(i,W([[-460,r+76],[540,r+56]],0),2.4,"#bcb2c4")}q(i,-370,-120,190,0,s=>{s.fillStyle=s.strokeStyle=Pe,s.lineCap="round",Hi.hang(s)}),q(i,-20,-120,1,0,s=>{$(s,[{p:Ht([[-40,-90],[250,-100],[262,170],[-34,176]]),f:"#fbf7ef",lw:3.5}],1);let r=At(.05,.5,t),a=[];for(let l=0;l<=44*r;l++){let c=-1.3+l/22*6.28*1;a.push([112+Math.cos(c)*(78+3*Math.sin(l)),42+Math.sin(c)*(92+4*Math.sin(l*.7))])}a.length>2&&B(s,W(a),13);let o=a[a.length-1]||[130,-50];q(s,o[0],o[1],1,0,l=>{$(l,[{p:ie([[0,0,3],[34,-14,16],[420,-60,19]]),f:"#d9a03c",s:"#9d6426",sw:14,lw:4},{p:ie([[420,-60,20],[486,-68,22]]),f:"#e59aa5",s:"#b05f76",sw:12,lw:4}],6);let c=Yt[0],h=f=>({p:ie(f),f:c.f,s:c.s,sw:22,lw:4.6});$(l,[{p:Z([[150,30],[200,-110],[330,-190],[520,-190],[900,-60,1],[900,330,1],[600,300],[360,260],[210,170]]),f:c.f,s:c.s,sw:56,lw:4.6},h([[230,150,48],[150,110,44],[90,30,34]]),h([[330,-150,50],[200,-130,46],[104,-54,36]]),h([[260,220,48],[170,190,44],[120,130,36]])],10)})})})}},{n:"strain",at:42.2,w:"rain",env:n=>({p:[24,1.9,8],l:[60,5.6,8],f:38,wet:.6,um:0}),bb:()=>2.2,go(n,t,e){mg(n,t,e,ge(t/1.1),t<.5?"grit":"sad")},drops:8},{n:"drop",at:43.067,w:"rain",env:n=>({p:[22,1.6,8],l:[60,5.6,8],f:44,wet:.6,um:0}),bb:()=>1.4,go(n,t,e,i){let s=Math.max(0,t-.25);q(n,960,540,1,0,r=>{r.translate(-960,-540),Ql(r,390,1420,130,880),ya(r,390,1420,140,12,1);let a=Math.sin(s*30)*22*Math.exp(-s*5);ii(r,[[640,214],[900,322+a],[1140,214]],12),Xi(r,640,150,64),Xi(r,1140,150,64),ec(r,1050,236+a*.5,1);for(let[h,f,u]of[[330,760,"#2f7d74"],[730,1170,"#2c4f9c"],[1130,1530,"#2f7d74"]])$(r,[{p:Ht([[h+50,930],[f-50,930],[f,1030],[h,1030]]),f:u,s:"#1c2c58",sw:0,lw:4},{p:Ht([[h,1030],[f,1030],[f,1100],[h,1100]]),f:u=="#2c4f9c"?"#1f3872":"#1f5a5a",lw:4}],6);q(r,60,940,.92,0,h=>ce(h,{skin:Yt[0],hair:st.teal,hst:"beanie",top:st.teal,pant:st.char,arms:[[-20,-440,1,.4,"fist"],[34,-430,-1,.4,"fist"]],fr:f=>cf(f,0,-470,.9)})),q(r,1760,930,.88,0,h=>ce(h,{skin:Yt[1],hair:Kt.ginger,hst:"bob",top:st.green,pant:Gt("#7aa07a","#4c7058"),arms:[[-150,-420,1,1.2,"open"],null],mouth:"o"})),q(r,1850,935,.86,0,h=>ce(h,{skin:Yt[4],hair:Kt.dark,hst:"long",top:st.yellow,pant:st.navy})),ni(r,1740,250,1,st.yellow,-.1);let o=Cn(s/.14),l=s>.16?Es((s-.16)/.3):0,c=s<.16?[-120,-150]:[-H(150,230,l),H(-60,196,l)];if(s>.16){let h=ge((s-.16)/.45);h<1&&B(r,yt(920,1003,110+230*h,18+30*h),7*(1-h)+.1,"#f3f0f6")}q(r,920,H(330,648,o)+(s>.16?26*Math.sin(ge((s-.16)/.22)*Oe):0),.6,0,h=>gn(h,{arms:"hands",hands:[c,[-c[0],c[1]]],bend:-1,ha:s<.16?Oe:0,face:s<.12?"sad":"grit",vein:s>.12?1:0,sash:0,t:e})),s>.16&&(si(r,800-s*40,996,30*(1-s*.7),1-At(.4,.7,s)),si(r,1040+s*40,996,30*(1-s*.7),1-At(.4,.7,s)))})},shake:n=>n>.41?18*Math.exp(-(n-.41)*8):0},{n:"next",at:43.667,w:"rain",env:n=>({p:[24,1.9,8],l:[60,5.6,8],f:38,wet:.6,um:0}),bb:()=>2.2,go(n,t,e){ya(n,-60,1980,76,34,1,24),Xi(n,458,100,130,1.35),Xi(n,1384,104,130,1.35),ii(n,[[462,244],[700,384],[930,430],[1160,384],[1384,248]],17),q(n,342,840,.67,0,r=>gn(r,{back:1,t:e,sash:0,wind:Math.sin(e*5)*.5}));let i=H(300,0,Es(t/.2))+Cn((t-.33)/.2)*330,s=t>.36;q(n,948,1600+i,1.62,0,r=>ce(r,{skin:Yt[1],hair:Kt.brown,hst:"buzz",top:st.teal,cut:"v",pant:st.navy,sleeve:0,sw:86,wa:62,neck:25,ny:46,arms:s?[[-250,-470,-1,1.2,"open",1,1],[250,-470,1,-1.2,"open",-1,1]]:[[-96,-782,-1,Oe,"fist",1,1],[96,-782,1,Oe,"fist",-1,1]],la:112,lb:112,mouth:"o",brow:5,ar:22,rw:0})),nc(n,e)},drops:8},{n:"board",at:44.233,w:"rain",env:n=>({p:[-5.5+n*.5,1.4,-82-n*.6],l:[1+n*.3,6.4,-104],f:36,um:0,wet:.9}),bb:()=>0,pre(n,t){let e="SPRINTER THROWER STRONGMAN TALL ONE".split(" "),i=t*9|0,s=["run","thr","lift","hang","thr"],a=["STRONGMAN","STRONGMAN","STRONGMAN","STRONGMAN","STRONGMAN"].map((o,l)=>{let c=Array(19).fill("");return c[1]=s[l],[...o].forEach((h,f)=>c[3+f]=tt(f+l*9,i-(f>>1))<.24-.15*t?"ABDEGKOPSU#"[tt(f,i+l)*11|0]:h),c[13]=s[(l+2)%5],"GRIP LIFT PULL PUSH CARRY".split(" ")[l].split("").forEach((h,f)=>c[14+f]=tt(f+l*7,i)<.2?"H":h),c});n.board(a,(o,l)=>tt(o*19+l,i)<.1?.4:1,"b"+i)},go(n,t,e,i){let s=t*26,r=[[70,1,250],[270,3,300],[660,5,330],[890,6,250],[1150,8,340],[1330,11,240],[1500,2,320]];[[900,0],[1510,1]].forEach(([a,o])=>ni(n,a-s,(o?770:800)-t*8,o?.84:1.12,o?st.red:st.yellow,o?.05:-.03)),r.forEach(([a,o,l],c)=>{let h=Is(o*7+c);q(n,a-s,1110+(340-l)*.6+300,.8,0,f=>ce(f,{...h,back:1,rw:3,top:[st.yellow,st.blue,st.white,st.yellow,st.green,st.navy,st.blue][c]}))})}},{n:"puddle",at:45.8,w:"rain",env:n=>({p:[0,3.1,-70],l:[0,-1.2,-76.5-n*.2],f:52,wet:.9}),pre:n=>n.board(Bn.slice(0,4),null,"f4"),go(n,t,e,i){gg(n,t,e,i)}},{n:"rank",at:47.4,w:"rain",env:n=>({p:[H(1.6,.6,ge(n/2)),2.2,H(-88.6,-90,ge(n/2.1))],l:[H(1.6,.1,ge(n/2)),H(5.5,6.5,ge(n/2.1)),-104],f:35,um:0,wet:.9}),pre(n,t){let e=ge((t-.1)*1.1),i=Bn,s=(r,a)=>r<4?1:ge((t*13-a*1.05)/2);n.board(i,s,"r"+(t<2?Math.round(t*30):"z"))},go(n,t,e){q(n,H(336,150,At(.6,1.9,t)),H(815,1010,At(.6,1.9,t)),1.42,0,i=>gn(i,{back:1,sweat:0,t:e,wind:Math.sin(e*4)*.5,head:-.02+At(1.5,2.2,t)*.03}))},fgb:7,fg(n,t,e){t<.9&&q(n,1780+t*330,2070-t*60,2.1,0,i=>ce(i,{skin:Yt[0],hair:Kt.black,top:st.yellow,v:-1.2}))}},{n:"crane",at:49.45,w:"rain",env:n=>({p:[.6,2.2,-90],l:[.1,6.5+n*9,-104],f:35,um:0}),bb:()=>0,pre:n=>n.board(Bn,null,"z"),go(){},end:49.767},{n:"part",at:49.767,w:"dusk",env:n=>({p:[4,1.1,44+n*.4],l:[45,8.6,104],f:44,sky:3.3,poles:0,scr:0}),bb:()=>2.6,go(n,t,e,i){jl(n,1330,300,2.6);let s=ge((t-.36)/.95),r=At(0,1,s)*.8,a=H(250,372,t/1.9);n.save(),n.globalAlpha=At(.1,.5,t),Jl(n,a,H(790,866,t/1.9),e,[[H(745,655,t/1.9)],[H(918,872,t/1.9)],[H(1090,1086,t/1.9)],[H(1262,1306,t/1.9)]],.5*(1-At(.9,2.2,t))+.12),n.restore();let o=[[330,2,1,0],[700,4,3,"yellow"],[1e3,6,2,0],[1400,9,4,0],[1760,12,0,0]],l=[[70,"curly","teal",2,-1],[432,"long","white",3,"teal"],[826,"short","red",3,-1],[1136,"bob","yellow",2,-1],[1520,"bob","blue",1,-1],[1870,"cap","green",3,"red"]],c=h=>{let f=h<960?-1:1;return h+f*r*(1150-Math.abs(h-960)*.25)};for(let[h,f,u,d]of o){let m=c(h);Be(n,m,895+r*60,720,_=>{ce(_,{...Is(f*3+1),ph:r>0&&r<1?e*10:void 0}),d&&ni(_,-120,-720,1.5,st[d],-.1)},{tuft:1})}l.forEach(([h,f,u,d,m],_)=>{let g=c(h),p=1+r*.45;Be(n,g,922+r*150,830*p,y=>{typeof m=="string"&&ni(y,20,-850,1.7,st[m],.04),ce(y,{...Is(_*4+2),skin:Yt[d],hst:f,hair:f=="cap"?st.grey:[Kt.black,Kt.brown,Kt.ginger,st.yellow,Kt.black,0][_],top:st[u],flare:_==2||_==3?18:0,hem:_==2||_==3?92:30,wa:62,closed:_<2||_==5,mouth:_==1||_==5?"smile":_==3?"o":"flat",arms:[[[-20,-440,1],null],[[-150,-520,-1],[30,-450,-1]],void 0,[[-26,-450,1],[30,-440,-1]],[[-30,-500,1],[150,-560,1]],[[-130,-560,-1],[-40,-560,1]]][_],ph:r>0&&r<1?e*10:void 0,bd:_==1||_==2?(x=>{x.fillStyle=_==1?st.teal.f:"#efe9ee",x.fill(Z([[-60,-620,1],[60,-620,1],[44,-540],[0,-500,1],[-44,-540]]))}):_==3?(x=>{x.fillStyle=st.navy.f,x.fill(Z([[-90,-620,1],[90,-620,1],[60,-520],[0,-490,1],[-60,-520]]))}):void 0})},{tuft:1})})},fg(n,t,e){let i=Cn((t-1.35)/.5),s=Ze((t-1.3)/.3);s>0&&i<1&&q(n,1500+(1-s)*300+i*300,900+(1-s)*200+i*500,2.4,-.5+i*.5,r=>ni(r,0,0,1,st.red,0)),Mi(n,1130,120,3,e,.4)}},{n:"four",at:51.667,w:"dusk",env:n=>({p:[4,1,44+n*1.2],l:[45,8.8,104],f:42,sky:3.3,poles:0,scr:0}),bb:()=>3,go(n,t,e,i){jl(n,1250,300,3),n.save(),n.filter=`blur(${3*n.canvas.width/1920}px)`;for(let[r,a,o,l]of[[30,12,600,0],[140,3,560,"yellow"],[235,1,520,0],[1790,15,560,0],[1880,8,620,"red"]]){let c=r<960?-1:1;Be(n,r+c*t*20,960+t*14,o*(1+t*.06),h=>{l&&ni(h,0,-800,1.5,st[l],0),ce(h,{...Is(a),arms:uf(a)||void 0})})}n.restore();let s=t/1.93;Jl(n,H(590,830,s),H(950,1020,s),e,[[H(490,300,s)],[H(830,785,s)],[H(1180,1186,s)],[H(1500,1680,s)]],0,1)},fg(n,t,e){Mi(n,1140,90,3,e,.4)}},{n:"golden",at:53.6,w:"dusk",env:n=>({p:[4,1,46+n*1.2],l:[44,H(-7,18.5,At(.27,.5,n)),104],f:42,sky:3.3,poles:0,scr:0}),bb:()=>6,go(n,t,e,i){let s=At(.27,.5,t),r=H(-310,330,s);n.save(),n.translate(0,r),jl(n,1240,400,6),n.save(),n.filter=`blur(${4.5*n.canvas.width/1920}px)`;for(let[o,l,c,h]of[[130,3,480,"yellow"],[1720,9,470,0],[1840,15,490,"red"]])Be(n,o,870,c,f=>{h&&ni(f,0,-800,1.5,st[h],0),ce(f,{...Is(l),top:l==9?st.yellow:st.yellow,arms:[[-26,-450,1],[30,-440,-1]]})});Jl(n,420,862,e,[[330],[575],[790],[0]],0,1,1),n.restore(),n.restore();let a=H(1180,1560,t/.77);Be(n,950,H(H(650,800,t/.4),1700,s),a,o=>tc(o,{ph:e*8.4,mouth:"flat",v:.5}),{tuft:1})}},{n:"blocks",at:54.367,w:"gold",env:n=>({p:[-19,1,-79.5],l:[6.5,6,-110],f:50,wet:.8,sky:.4,um:0,sz:-6}),bb:()=>0,pre:n=>n.board(Bn.slice(0,4),null,"f4"),go(n,t,e,i){Be(n,1400,640,300,r=>ce(r,{skin:Yt[3],hair:st.red,hst:"cap",top:st.white,pant:st.navy,arms:[[-60,-820,1,Oe,"fist",1,1],null],bt:$l}),{sh:0}),[[1610,810,.4,3,"green"],[1450,830,.47,1,"teal"],[1290,855,.56,2,"grey"],[1040,900,.7,0,0],[660,960,.9,2,"navy"],[250,1040,1.25,1,"green"]].forEach(([r,a,o,l,c],h)=>{let f=Math.sin(e*3+h)*2;Ps(n,r-250*o,a+4,330*o,26*o,.4);let u=d=>hr(d,c?{skin:Yt[l],hair:h==5?Kt.ginger:Kt.black,top:st[c],yoke:h%2?"#cfc7b6":0}:{skin:Yt[0],hair:Kt.blond,top:st.white,yoke:"#c93436",shoe:"#efc63a",wild:1});n.save(),n.globalAlpha=.22,q(n,r,a+10,[o,-o*.7],0,u),n.restore(),q(n,r,a+f,o,0,u)})},drops:6},{n:"reaction",at:54.967,w:"gold",env:n=>{let t=At(.35,1,n);return{p:[-41-t*0,1.05,18],l:[H(10,14,t),H(4.2,4.6,t),H(-14,2,t)],f:H(46,40,t),wet:.8,sky:2.2,um:0}},bb:()=>.5,go(n,t,e,i){let s=At(.35,1,t);cr(n,H(1440,950,s),H(520,555,s),H(.54,1.05,s),-.03,"REACTION","0.110");let r=At(.3,.9,t)*1500;q(n,-r,0,1,0,a=>{for(let[o,l,c,h,f]of[[640,820,.52,3,"green"],[520,870,.72,1,"lav"],[330,930,.95,2,"navy"]])q(a,o,l,c,0,u=>hr(u,{skin:Yt[h],hair:Kt.black,top:st[f],yoke:"#cfc7b6"}));q(a,330-t*300,1050-t*60,1.95,-.1-t*.1,o=>hr(o,{skin:Yt[0],hair:Kt.blond,top:st.white,yoke:"#c93436",wild:1,up:.35+t*.5,shoe:"#efc63a"}))})},drops:9},{n:"gun",at:56.433,w:"gold",env:n=>({p:[-38.5,.9,18],l:[-42.5,7.4,104],f:46,wet:.9,sky:3.6}),bb:()=>.3,go(n,t,e,i){if([[1590,2,"char",.4],[1400,1,"lav",.42],[1210,0,"red",.36],[1130,3,"grey",.46],[900,2,"teal",.5]].forEach(([s,r,a,o],l)=>{let c=t<.28?0:1,h=Math.max(0,t-.28),f=930;Ps(n,s,f+4,150*o,20*o,.4),$(n,[{p:Ht([[s+70*o,f-130*o],[s+190*o,f-124*o],[s+196*o,f+8],[s+66*o,f+4]]),f:"#d9d3d2",s:"#8a859a",sw:18*o,lw:2.4}],4);let u=d=>c?q(d,0,0,[1,1],.22,m=>ce(m,{skin:Yt[r],hair:Kt.black,back:1,top:st[a],pant:st.char,ph:e*19+l,sh:560,arms:[[-170,-430+Math.sin(e*19+l)*130,1],[170,-430-Math.sin(e*19+l)*130,-1]]})):q(d,-60,0,[-.92,.92],0,m=>hr(m,{skin:Yt[r],hair:Kt.black,top:st[a],yoke:l%2?"#cfc7b6":0}));n.save(),n.globalAlpha=.2,q(n,s-h*60,f+8-h*70,[o,-o*.8],0,u),n.restore(),q(n,s-h*60,f-h*70,o*(c?1.02-h*.2:1),0,u)}),cr(n,512,690,.2,.05,"REACTION",t<.1?"0.000":"0.110"),Be(n,318,1015,640,s=>ce(s,{skin:Yt[0],hair:st.red,hst:"cap",top:st.white,pant:st.navy,arms:[[-36,-835,1,Oe,"fist",1,1],null],v:.8,bt:$l})),q(n,288,300,1,0,s=>{$(s,[{p:Ht([[-10,-60],[12,-60],[14,10],[-8,10]]),f:"#4a4b60",s:"#26273b",sw:7,lw:2.4}],4)}),t>.03){let s=Ze(t/.22),r=370-t*30+t*60,a=170-t*170,o=[];for(let l=0;l<13;l++){let c=l/13*6.283,h=150*s*(.86+.14*tt(l,3));o.push([r+Math.cos(c)*h,a+Math.sin(c)*h*.92,56*s*(.8+.4*tt(l,4))])}$(n,[{p:(()=>{let l=new Path2D;for(let[c,h,f]of o)l.moveTo(c+f,h),l.arc(c,h,f,0,7);return l.moveTo(r+150*s,a),l.arc(r,a,150*s,0,7),l})(),f:"#efe2cf",lw:0}],5),n.save();for(let l=0;l<11;l++){let c=tt(l,7)*6.283,h=130*s*Math.sqrt(tt(l,8));Vt(n,yt(r-16+Math.cos(c)*h,a-16+Math.sin(c)*h,54*s*(.6+.5*tt(l,9))),l%2?"#fff0c4":"#cfc2cf")}for(let l=0;l<8;l++){let c=tt(l,11)*6.283,h=100*s*tt(l,12);n.strokeStyle="#5d5170",n.lineWidth=3,n.beginPath(),n.arc(r+Math.cos(c)*h,a+Math.sin(c)*h,34*s,c,c+1.4),n.stroke()}n.restore()}t<.12&&bi(n,290,230,300,1,"#fffbe0")},drops:9,shake:n=>12*Math.exp(-n*9)},{n:"flag",at:57.133,w:"gold",env:n=>({p:[-35.2,1.7,6-n*.1],l:[-22,7.6,104],f:42,wet:.85,sky:3.9,um:0,train:0}),bb:()=>1.2,go(n,t,e){cr(n,430,570,1.05,.02,"REACTION","0.110"),q(n,0,0,1,0,()=>{});let i=rf([[0,[0,0]],[.5,[-18,.1]],[1.2,[10,0]],[1.7,[-190,-.55]],[2.05,[-170,-.4]],[2.45,[60,.3]],[3,[70,.35]]],t),s=At(1.4,1.75,t)*(1-.55*At(2,2.4,t)),r=[H(318,280,s),-600+i[0]*.3-s*120];q(n,1290,1450,1.44,0,a=>{ce(a,{skin:Yt[0],hair:st.red,hst:"cap",top:Gt("#e3d4ae","#a99a95"),pant:st.navy,b:1.12,wa:78,sw:86,mous:1,v:1.5,ow:5,rw:7,brow:1,arms:[t>.9&&t<1.6?[-20,-480,1,-1.2,"open",1,1]:[-76,-330,1],[r[0],r[1],-1,-Oe/2+.2,"fist",-1,1]],bt:o=>{B(o,W([[0,-536],[4,-330]]),3),$l(o),Zt(o,{p:Z([[-46,-592,1],[-18,-560],[-34,-470,1],[-66,-540]]),f:"#efe3c4",lw:2.6}),Zt(o,{p:Z([[46,-592,1],[18,-560],[34,-470,1],[66,-540]]),f:"#c9baa6",lw:2.6})},fr:o=>{let l=-.62+i[1]*.4+s*.1;q(o,r[0]+6,r[1]+12,1,l,c=>{B(c,W([[0,40],[0,-300]],0),15),B(c,W([[0,40],[0,-300]],0),8,"#e6dcc9");let h=d=>Math.sin(e*7+d*4)*13*(.3+d),f=[[4,-296,1]],u=[];for(let d=1;d<=5;d++)f.push([4+d*38,-296+h(d/5)+d*4]);for(let d=5;d>=0;d--)u.push([4+d*38,-150+h(d/5)+d*4,d==5||d==0?1:0]);$(c,[{p:Z(f.map((d,m)=>m==5?[d[0],d[1],1]:d).concat(u)),f:"#cf3b41",s:"#8f2338",sw:20,rw:6,lw:3.4,t:d=>B(d,W([[90,-290+h(.4)],[84,-220+h(.4)],[92,-148+h(.4)]]),3,"#8f2338")}],5)})}})})},drops:8},{n:"walk",at:59.633,w:"gold",env:n=>({p:[-41,1.7,14],l:[-42,6.6,104],f:42,wet:.9,sky:3.6}),bb:()=>.5,go(n,t,e,i){Be(n,1650,955,610,s=>ce(s,{skin:Yt[1],hair:Kt.dark,hst:"curly",top:st.lav,pant:st.char}),{ref:.2}),Be(n,1585,975,640,s=>ce(s,{skin:Yt[0],hair:Kt.ginger,top:st.green,pant:st.char,arms:[[-20,-450,1],[30,-440,-1]]}),{ref:.2}),Be(n,875,H(1020,1075,t/.7),H(640,760,t/.7),s=>tc(s,{ph:e*7,mouth:"smile"}),{ref:.2}),Be(n,1430,1100,810,s=>ce(s,{skin:Yt[2],hair:Kt.black,hst:"short",top:Gt("#4a6a97","#2c4169"),pant:st.char,fs:0,sw:62,fr:r=>q(r,-6,-676,[-1,1],0,a=>hf(a,Yt[2],Kt.black)),ph:e*3+.6,bd:r=>{r.fillStyle="#8c93ad",r.fillRect(-100,-620,200,70)}}),{ref:.2}),Be(n,235,1110,850,s=>ce(s,{skin:Yt[2],hair:Kt.black,hst:"curly",top:Gt("#6f7099","#3e3d68"),pant:st.char,fs:0,sw:62,fr:r=>q(r,6,-676,1,0,a=>hf(a,Yt[2],Kt.black)),ph:e*3+.4}),{ref:.2})}}],og=0;{let n=ri.findIndex(i=>i.n=="chalk"),t=ri[n],e=t.env(0);ri.splice(n,0,{n:"swing",at:12.55,w:t.w,env:i=>t.env(0),bb:t.bb,smear:i=>[70*(1-Ze(i/.16)),20*(1-Ze(i/.16))],go(i,s,r,a){let o=1-Ze(s/.34);q(i,0,150,1,-.1*o+Math.sin(s*14)*.02*(1-s*2.8),l=>{l.translate(0,-150-o*120),t.go(l,0,r,a)})}})}var ic=60.4,lf={cut:"crew",mouth:"flat",bt:n=>{Zt(n,{p:Z([[-34,-604,1],[0,-566],[34,-604,1],[24,-470],[20,-322,1],[-20,-322,1],[-24,-470]]),f:"#f0e9cf",s:"#bcb1a6",sw:12,lw:2.8});for(let t of[-1,1])B(n,W([[t*56,-560],[t*50,-330]]),2.2,"#1b2550");Vt(n,yt(50,-500,10,11),"#fff"),B(n,yt(50,-500,10,11),2),Vt(n,Ht([[46,-506],[56,-498],[46,-494]]),"#c93436")},face:{}};function lg(n,t,e){$(n,[{p:Ht([[t-20,e-42],[t+22,e-36],[t+12,e+26],[t-20,e+20]]),f:"#f6f2ee",s:"#bab4c8",sw:9,lw:2.6,t:i=>{i.fillStyle="#2f58aa",i.fill(Ht([[t-20,e-18],[t+18,e-12],[t+15,e+6],[t-20,e]]))}}],4),$(n,[0,1,2].map(i=>({p:ie([[t+20,e-14+i*14,6.4],[t+2,e-14+i*14,6]]),f:Yt[3].f,s:Yt[3].s,sw:4,lw:2.2})),3)}function cf(n,t,e,i){q(n,t,e,i,-.06,s=>{$(s,[{p:Ht([[-46,-62],[46,-62],[46,62],[-46,62]]),f:"#f3efe8",s:"#c6bccd",sw:12,lw:3}],5),B(s,W([[-28,-34],[24,-34]],0),3,"#8a84a0"),B(s,yt(0,14,18,13),4),$(s,[{p:Ht([[-18,-70],[18,-70],[18,-54],[-18,-54]]),f:"#8f90a6",lw:2.4}],3)})}function $l(n){Zt(n,{p:Z([[-9,-592,1],[9,-592,1],[13,-420],[0,-386,1],[-13,-420]]),f:"#b23a3f",s:"#74233a",sw:7,lw:2.6})}function tc(n,t){ce(n,{skin:Yt[0],hair:Kt.blond,hst:"spike",top:Gt("#f0ecee","#aaa3bd"),pant:st.char,shoe:Gt("#efc63a","#a8791f"),sw:80,wa:50,brow:1,...t,bd:e=>{e.fillStyle="#cf2f34",e.fillRect(-100,-615,200,74),e.fillStyle="#8f1d30",e.fillRect(30,-615,80,74),e.fillStyle="#cf2f34",e.fillRect(-100,-334,200,20)},bt:e=>{B(e,W([[0,-580],[2,-318]]),2.8),B(e,W([[-80,-542],[80,-542]]),2.4,"#7a1c2c"),Zt(e,{p:Z([[-32,-616,1],[0,-572],[32,-616,1],[38,-590],[4,-548,1],[-38,-590]]),f:"#cf2f34",s:"#8f1d30",sw:8,lw:2.6})}})}function Jl(n,t,e,i,s,r,a,o){[[c=>ce(c,{skin:Gt("#d9bfb2","#8f7885"),hair:Kt.black,hst:"short",top:Gt("#74cdb4","#3f8a83"),cut:"tank",sleeve:0,pant:st.char,sw:58,wa:40,hp:44,ar:12.5,lr:22,la:146,lb:138,ny:56,hy:112,neck:14,sh:640,ph:i*6.4,fh:62,fw:36,fs:.92,closed:0,cuffw:1}),1.14],[c=>ar(c,{ph:i*6.4+1,arms:[[-182,-300,1,.1,"fist"],[182,-300,-1,-.1,"fist"]],fc:{angry:8,up:-3,mouth:"flat"},ow:5}),1.1],[c=>ce(c,{skin:Yt[2],hair:Kt.black,hst:"buzz",top:Gt("#e7e2da","#a59caa"),cut:"oneshoulder",sleeve:0,pant:Gt("#2f7a48","#1c4c3b"),shoe:st.white,sw:82,wa:50,ar:23,ph:i*6.4+2,angry:4,neck:26,bic:6,fs:.92,arms:[[-112,-300,1,.1,"fist"],[112,-300,-1,-.1,"fist"]],mid:h=>{$(h,[{p:Z([[-60,-606],[-104,-606],[-128,-560],[-120,-500],[-92,-486],[-66,-540]]),f:Yt[2].f,s:Yt[2].s,sw:16,rw:5,lw:3}],5)}}),1.02],[c=>tc(c,{ph:i*6.8+3,mouth:"smile"}),.96]].forEach(([c,h],f)=>{o&&f==3||(n.save(),r>.02&&(n.filter=`saturate(${1-r*.9}) brightness(${1-r*.35})`,n.globalAlpha*=1-r*.3),Be(n,s[f][0],e,t*h,c,{tuft:a}),n.restore())})}function pf(n,t){let e=ve,i=Kt.red;$(n,[{p:Z([[-56,-30],[-52,30],[-30,84],[10,96],[52,84],[60,54],[58,34],[74,20,1],[58,-10],[54,-34],[30,-60],[-30,-62]]),f:e.f,s:e.s,sw:20,lw:3},{p:Z([[-60,16,1],[-66,-40],[-58,-92,1],[-46,-84],[-34,-95,1],[-20,-86],[-6,-96,1],[10,-86],[24,-96,1],[36,-86],[50,-92,1],[58,-60],[52,-34,1],[10,-38],[-14,-30],[-18,14,1]]),f:i.f,s:i.s,sw:18,lw:3},{p:Z([[-22,14,1],[-8,34],[14,42],[36,30],[62,36],[66,54,1],[60,86],[24,112],[-14,100],[-40,60]]),f:i.f,s:i.s,sw:18,lw:3}],6.5),Zt(n,{p:yt(-24,8,11,17),f:e.f,s:e.s,sw:7,lw:3}),B(n,W([[30,2],[40,-4],[50,1]]),3.2),Vt(n,yt(43,1,4,5),Pe),B(n,W([[26,-10],[40,-17],[56,-8]]),6.4,i.s),Zt(n,{p:Z([[36,56,1],[52,52],[64,56,1],[52,64]]),f:"#fbf6ec",lw:2.6})}function hf(n,t,e){$(n,[{p:Z([[-40,-20],[-38,20],[-26,44],[-6,60],[18,62],[34,54],[36,40],[42,34],[38,26],[52,12,1],[40,-8],[38,-28],[22,-52],[-24,-54]]),f:t.f,s:t.s,sw:16,lw:2.4},{p:Z([[-44,10,1],[-50,-26],[-38,-62],[-4,-78],[30,-66],[44,-42],[40,-28,1],[14,-30],[-4,-24],[-8,2],[-22,6],[-26,22,1]]),f:e.f,s:e.s,sw:14,lw:2.4}],5),Zt(n,{p:yt(-14,8,8,12),f:t.f,s:t.s,sw:5,lw:2.4}),B(n,W([[22,-2],[29,-7],[36,-3]]),2.6),Vt(n,yt(31,-2,3,4),Pe),B(n,W([[18,-14],[29,-18],[39,-12]]),4.4,e.s),B(n,W([[24,42],[36,40]]),2.4)}function mf(n,t,e,i=0){q(n,520+i,1475,1.86,.03,s=>ar(s,{sw:84,wa:46,arms:[[96,-436,-1,-1.35,"fist",1,1],[262,-452,1,-1.35,"fist",1,0]],hx:20,mid:r=>{},fr:r=>q(r,44,-694,.98,.03,a=>pf(a))}))}function cg(n,t,e){let i=Ze(t/.5),s=Math.sin(t*46)*8*Math.exp(-t*4);kn(n,H(690,300,i),H(760,230,i)+t*t*260,40+20*i,150,{n:1,dx:16,rot:t*6,a:.12*i,ow:6}),mf(n,i,e,s),q(n,1350,464,1.4,-.012,a=>gn(a,{face:"angry",t:e,hx:0,v:-.62,wind:Math.sin(e*9)}));let r=At(.12,.45,t);ii(n,[[540,622],[690,632],[1e3,636],[1230,646],[1320,640],[H(1450,1424,r),H(668,690,r)],[H(1530,1410,r),H(716,790,r)],[H(1600,1350,r),H(790,880,r)]],18,{ow:6});for(let a of[676,960])q(n,a,643,1,-.02,o=>{$(o,[0,1,2,3].map(l=>({p:ie([[-46+l*30,-34,17],[-44+l*30,2,19],[-44+l*29,32,16]]),f:ve.f,s:ve.s,sw:9,lw:2.8})).concat([{p:ie([[-60,-8,24],[-20,-46,19],[24,-44,14]]),f:ve.f,s:ve.s,sw:9,lw:2.8}]),5)});if(si(n,700,655,22,.5),si(n,960,661,20,.5),t<.9&&q(n,0,0,1,0,a=>kn(a,H(600,470,i),H(620,600,i)+t*t*620,70,170,{n:4,dx:18,rot:t*5,ow:6})),t<1.7){let a=Ze(t/1.1);kn(n,H(1600,1610,a)+t*40,H(760,960,a)+t*160,150,90+20*a,{n:4,dx:10,rot:t*4,a:.25+t*.5,ow:6}),kn(n,H(1620,1760,a)+t*160,H(780,1e3,a)-t*60,200,110,{n:1,dx:14,rot:t*5,a:.1-t*.5,ow:6})}for(let a=0;a<3;a++){let o=t*(.6+tt(a,1));lr(n,1060+a*330+Math.sin(o*4+a)*50,90+tt(a,2)*100+o*70,.5+tt(a,3)*.3,a%2?st.blue:Gt("#e8b23a","#a8741f"),a+o*3,e)}}function ff(n,t,e,i=1){$(n,[{p:Z([[-60,790,1],[190,610],[560,505],[700,500],[860,420],[1050,262],[1380,236],[1600,214],[1750,170],[2e3,185],[2200,215],[2330,270],[2310,335],[2180,335],[1990,330],[1800,430],[1640,480],[1620,560],[1720,660+e],[1880,730+e],[2010,790+e],[2030,860+e],[1960,905+e],[1800,885+e],[1560,740],[1330,690],[1100,650],[880,720],[700,850],[600,960],[560,1140,1],[-60,1140,1]],!0,.34),f:t.f,s:t.s,sw:86,lw:5.5,d:s=>{s.fillStyle="rgba(160,130,170,.45)",s.fill(Z([[600,440],[780,420],[1e3,250],[1030,420],[1070,560],[960,720],[700,880],[640,700]])),i&&(s.fillStyle=De.s,s.fill(Z([[740,860],[900,700],[1e3,520],[1080,560],[1180,600],[1160,700],[960,760]])))},t:s=>{for(let r=0;r<4;r++)B(s,W([[740+r*62,500-r*32],[752+r*62,600-r*32],[800+r*62,720-r*34]]),3.4,"#8d7fae");for(let r of[0,1,2])B(s,W([[1660+r*60,196-r*6],[1760+r*50,170-r*4],[1860+r*40,220-r*6]]),4.5);B(s,W([[1300,310],[1450,330],[1600,316]]),2.6,"#b1a8d2")}},{p:Z([[1822,760+e],[1870,738+e],[1960,776+e],[1990,850+e],[1900,846+e],[1830,820+e]]),f:"#efe0de",s:"#cbb5c4",sw:14,lw:3.4,no:1}],10)}function xa(n,t){let e=t.proj(36,22.9,103.2),i=t.proj(12,22.9,103.2),s=t.proj(12,9.9,103.2);if(e.z<1||i.z<1)return;let r=(l,c)=>[H(e.x,i.x,l)+(s.x-i.x)*c,H(e.y,i.y,l)+(s.y-i.y)*c],a=Math.abs(i.x-e.x)*.008,o=(l,c,h)=>B(n,W(l.map(f=>r(f[0],f[1])),.1),a*c,h);for(let[l,c]of[[3.4,"#1b1f38"],[1.7,"#cfd4e0"]])o([[.05,.96],[.2,.7],[.32,.74],[.5,.52],[.62,.56],[.8,.3],[.97,.2]],l,c),o([[.32,.74],[.3,.45],[.42,.3],[.4,.06]],l*.7,c),o([[.62,.56],[.72,.72],[.92,.78]],l*.7,c),o([[.5,.52],[.56,.3],[.7,.08]],l*.6,c),o([[.2,.7],[.08,.5]],l*.6,c)}function hg(n){$(n,[{p:ie([[-150,-40,6],[-205,0,6]]),f:"#33365a",lw:2},{p:ie([[-150,-190,6],[-190,0,6]]),f:"#33365a",lw:2},{p:ie([[150,-190,6],[200,0,6]]),f:"#33365a",lw:2}],4),$(n,[{p:Ht([[-215,-420],[215,-406],[215,-180],[-215,-190]]),f:"#2f55a8",s:"#1d356e",sw:14,rw:5,lw:3.5},{p:Ht([[-196,-398],[196,-386],[196,-200],[-196,-210]]),f:"#20233c",lw:3}],6),n.font="800 66px Montserrat",n.textAlign="center",n.fillStyle="#efe6d6",n.save(),n.transform(1,.03,0,1,0,0),n.fillText("F I N A L S :",0,-320,360),n.fillText("2 1  D A Y S",0,-236,360),n.fillStyle="rgba(20,20,40,.6)",n.fillRect(-190,-346,380,3),n.fillRect(-190,-262,380,3),n.restore()}function fg(n){$(n,[{p:Ht([[-300,-120],[300,-120],[300,-98],[-300,-98]]),f:"#9a5a45",s:"#613238",sw:9,lw:3},{p:Ht([[-250,-98],[-230,-98],[-230,0],[-250,0]]),f:"#43415c",lw:3},{p:Ht([[230,-98],[250,-98],[250,0],[230,0]]),f:"#43415c",lw:3}],4),[["#2b8a78",-230],["#2b8a78",-20],["#3357ad",170]].forEach(([t,e])=>$(n,[{p:Ht([[e,-70],[e+120,-70],[e+120,6],[e,6]]),f:t,s:"#1c3556",sw:16,lw:3}],4));for(let t of[-140,110,260])$(n,[{p:Ht([[t-8,-160],[t+8,-160],[t+8,-120],[t-8,-120]]),f:"#a9b2cc",lw:2.4}],3)}function ug(n,t){for(let e=0;e<13;e++){let i=Math.pow(.7,e),s=500+560*i,r=1040+i*520+(e%2?1:-1)*i*70,a=70*i,o=26*i;if(s>1080)continue;let l=t>1.3+e*.16;q(n,r,s,1,.35,c=>{let h=Z([[-a*1.5,-o*.3],[-a*1.2,-o],[-a*.2,-o*.5],[a*.9,-o*.8],[a*1.5,0],[a*.8,o*.9],[-a*.3,o*.4],[-a*1.2,o*.5]]);q(c,0,o*.5,1,0,f=>Vt(f,h,"#5a1a2c")),Vt(c,h,l?"#dcd9d2":"#7a2733"),B(c,h,Math.max(1.4,4*i),"#4c1c33"),l&&B(c,W([[-a*1.1,-o*.4],[a*1.1,-o*.2]]),2,"#fff7da")})}}function dg(n){$(n,[{p:Z([[-60,-60,1],[1980,-60,1],[1980,110,1],[1700,86],[1420,128,1],[1180,96],[960,136,1],[740,96],[500,128,1],[220,86],[-60,110,1]]),f:st.teal.f,s:st.teal.s,sw:26,lw:5,t:t=>{for(let e of[500,960,1420])B(t,W([[960,-300],[e,120]]),4,st.teal.s)}}],8);for(let t of[540,960,1390])Zt(n,{p:yt(t,150,7,12),f:"#f4f2f8",lw:2.4})}function pg(n){$(n,[{p:yt(0,0,46),f:"#ffd34d",s:"#dd9a2c",sw:12,lw:3}],4);for(let t of[-1,1])B(n,W([[t*24,-14,1],[t*10,-6,1],[t*24,2,1]]),6),Vt(n,yt(t*40,10,10,8),"#6fb7ee");Zt(n,{p:Z([[-24,8,1],[0,11],[24,8,1],[14,30],[-14,30]]),f:"#8a2a3a",lw:4})}var ba=Gt("#b4b8da","#6d719f");function ya(n,t,e,i,s,r,a=17){$(n,[{p:ie([[t,i,a],[H(t,e,.3),i+s*(.75+r*.2),a],[H(t,e,.7),i+s*(.75+r*.2),a],[e,i,a]],0),f:ba.f,s:ba.s,sw:a*.9,rw:a*.32,r:"#edeefa",lw:3.4}],7)}function Xi(n,t,e,i,s=1){$(n,[{p:Ht([[t-10*s,e],[t+10*s,e],[t+10*s,e+i],[t-10*s,e+i]]),f:ba.f,s:ba.s,sw:8,lw:3},...[e,e+i].map(r=>({p:(()=>{let a=new Path2D;return a.roundRect(t-30*s,r-32*s,60*s,64*s,8),a})(),f:"#9a9fc8",s:"#5d6192",sw:14,rw:5,r:"#e3e5f5",lw:3.4,t:a=>Zt(a,{p:yt(t,r,9*s),f:"#d6d9ee",lw:2.6})}))],5)}function Ql(n,t,e,i,s){for(let[r,a]of[[t,-1],[e,1]])$(n,[{p:Ht([[r-30,i],[r+30,i],[r+30-a*0,1140],[r-30,1140]]),f:"#2f55b4",s:"#1c3576",sw:22,rw:8,r:"#6d92dd",lw:4},{p:Ht([[r+a*20,i+230],[r+a*70,i+230],[r+a*240,1140],[r+a*180,1140]]),f:"#2f55b4",s:"#1c3576",sw:20,lw:4}],7),$(n,[{p:(()=>{let o=new Path2D;return o.rect(r-48,i-46,96,96),o})(),f:"#efe2d2",s:"#b5a3ac",sw:22,rw:8,lw:4}],7)}function ec(n,t,e,i){q(n,t,e,i,-.08,s=>{$(s,[{p:Z([[-58,-8],[-34,-34],[0,-30],[60,-22],[120,-40,1],[122,-18,1],[66,8],[10,34],[-30,28]]),f:"#a5a9bd",s:"#6d7191",sw:12,lw:3},{p:Z([[-20,-20],[30,-26],[84,-14],[40,10],[0,14]]),f:"#b9bccd",s:"#7d81a0",sw:9,lw:2.6,t:r=>{B(r,W([[20,-14],[34,8]]),6,"#4c4e6b"),B(r,W([[44,-14],[56,4]]),6,"#4c4e6b")}},{p:Z([[-66,-14],[-62,-40],[-44,-50],[-26,-38],[-22,-12],[-40,4]]),f:"#6f9a90",s:"#5a5f86",sw:9,lw:3},{p:Ht([[-66,-36],[-86,-28],[-64,-25]]),f:"#4a4560",lw:2.4}],5),Vt(s,yt(-48,-35,6),"#f08a3c"),Vt(s,yt(-48,-35,2.6),Pe);for(let r of[0,18])B(s,W([[r,32],[r+4,48]],0),5,"#d2566a")})}function nc(n,t){for(let e=0;e<14;e++){let i=(t*1.1+tt(e,2))%1,s=100+tt(e,1)*1720,r=(tt(e,4)<.5?120:260)+i*i*560,a=5+tt(e,3)*5;Zt(n,{p:Z([[s,r-a*2,1],[s+a,r+a*.2],[s,r+a*1.1],[s-a,r+a*.2]]),f:"#f4f3fa",s:"#b4b0d2",sw:a*.6,lw:2})}}function mg(n,t,e,i,s){let r=1+i*.05,a=i*36;q(n,960,540,r,0,o=>{o.translate(-960,-540),ya(o,-60,1980,66,34,1,24),Xi(o,458,84,130,1.35),Xi(o,1500,86,130,1.35);let l=Math.sin(e*36)*2*(1-i);ii(o,[[462,232],[690,400+a],[975,462+a],[1260,400+a],[1500,236]],17,{ow:5}),ec(o,1330+Math.sin(e*3)*4,250+a*.3-Math.abs(Math.sin(e*6))*5,1.55),q(o,980+l,552+a,1.76,Math.sin(e*2)*.02,c=>gn(c,{arms:"up",hands:[[-158,-66-8*i],[158,-66-8*i]],bend:1,face:s,vein:s=="grit",sweat:[[-60,-52,1.1],[66,-46,1],[92,20,.9],[-84,14,.8]],sash:0,t:e})),nc(o,e)})}function jl(n,t,e,i){n.save(),n.filter=`blur(${i*n.canvas.width/1920}px)`,n.fillStyle="#5b6577",n.fillRect(t,e,430,235),n.fillStyle="#6d7889",n.fillRect(t+12,e+12,406,210),n.fillStyle="#565f70",n.fillRect(t+60,e+235,16,190),n.fillRect(t+350,e+235,16,190),n.restore()}function gg(n,t,e,i){n.fillStyle="#8b3035",n.fillRect(0,0,1920,1080);let s=n.createLinearGradient(0,0,1920,1080);s.addColorStop(0,"rgba(60,12,30,.25)"),s.addColorStop(1,"rgba(220,90,80,.25)"),n.fillStyle=s,n.fillRect(0,0,1920,1080);for(let u=0;u<260;u++)Vt(n,yt(tt(u,1)*1920,tt(u,2)*1080,1.5+tt(u,3)*2.4),u%2?"#6d2030":"#a44a48");for(let u of[10,120,285,540])n.fillStyle="#efe2d2",n.fillRect(0,u,1920,u>500?17:u>200?12:8);let r=Z([[-60,520],[30,430],[230,360],[420,250],[560,240],[620,300],[640,520],[620,640],[700,700],[900,650],[1010,560],[1040,430],[1080,300],[1160,220],[1280,250],[1400,330],[1450,470],[1460,620],[1390,760],[1370,980],[1420,1140,1],[-60,1140,1]]),a=Z([[1150,60],[1240,90],[1290,220],[1350,130],[1480,170],[1600,220],[1600,60],[1580,-60,1],[1130,-60,1]]),o=1-At(0,.35,t%.8);n.save();let l=new Path2D(r);l.addPath(a),n.clip(l),n.fillStyle="#742c34",n.fillRect(0,0,1920,1080),q(n,700+(u=>Math.sin(u*.03+e*6)*3)(t*90),860-t*20,[1,-1],.05,u=>{u.fillStyle="#6d2a33",u.fillRect(-900,-700,1900,1500);for(let d=-600;d<700;d+=22)u.fillStyle="rgba(40,8,24,.22)",u.fillRect(-900,d,1900,3);for(let d of[-560,-250,210,600])u.fillStyle="#d9c5b4",u.fillRect(d-20,330,210,260),u.fillStyle="#38476c",u.fillRect(d,350,170,230),u.fillStyle="#d9c5b4",u.fillRect(d-20,-430,210,300),u.fillStyle="#38476c",u.fillRect(d,-410,170,260);i.boardCanvas&&u.drawImage(i.boardCanvas,-690,-130,1420,520)}),n.fillStyle="rgba(40,20,60,.16)",n.fillRect(0,0,1920,1080);let h=At(.35,.62,t),f=At(.75,1,t);n.fillStyle="rgba(38,12,26,.42)",n.fill(Z([[900,1140,1],[930,860],[1e3,780],[1080,860],[1100,1140,1]])),n.fill(Z([[1290,1140,1],[1300,860],[1370,780],[1430,860],[1440,1140,1]])),n.strokeStyle="rgba(246,238,226,.9)",n.lineWidth=4;for(let[u,d,m]of[[1360,850,h],[880,900,f]])if(m>.6)for(let _ of[1,1.5])n.beginPath(),n.ellipse(u,d,(150+t*60)*_,(90+t*30)*_,0,0,7),n.stroke();n.restore(),B(n,r,5,"#5a1f33"),B(n,a,5,"#5a1f33");for(let u of[540])n.fillStyle="#efe2d2",n.fillRect(0,u,1920,17);for(let[u,d,m]of[[1370,h,-1],[960,f,1]])d>0&&q(n,u,1100-d*250+(1-d)*300,1,m*.05,_=>{$(_,[{p:Z([[-86,420,1],[-92,250],[92,250],[86,420,1]]),f:"#2f3c72",s:"#1c244c",sw:30,lw:4.5}],10),$(_,[{p:Z([[0,-120],[84,-86],[112,30],[96,170],[70,270],[-70,270],[-96,170],[-112,30],[-84,-86]]),f:"#8f8573",s:"#5f5560",sw:20,lw:4.5},{p:Z([[0,-98],[66,-66],[90,30],[74,160],[52,250],[-52,250],[-74,160],[-90,30],[-66,-66]]),f:"#d9cfb6",s:"#a69a94",sw:26,rw:9,lw:4,t:g=>{B(g,W([[-44,30,1],[44,30,1],[56,190,1],[-56,190,1],[-44,30,1]]),4);for(let p=0;p<4;p++)B(g,W([[-40,56+p*36],[42,82+p*32]],0),6,"#fbf7ef"),B(g,W([[40,56+p*36],[-42,82+p*32]],0),6,"#fbf7ef")}}],10)})}var gf={plates:[.9,1.07,1.07,1.07],grin:[.959,.975,.975,.975],low:[1.05,.9,.9,.9],calm:[.942,.987,.987,.987],bend:[.9,1.04,1.04,1.04],stunned:[.9,.993,.993,.993],stare:[.9,.9,.9,.9],latch:[.919,1.059,1.059,1.059],chalk:[.91,.914,.914,.914],slam:[1.05,.97,.97,.97],wall:[1.05,1.037,1.037,1.037],open:[.9,1.07,1.07,1.07],arm2:[.9,1.009,1.009,1.009],cuff2:[1.022,.992,.992,.992],ankles:[1.05,.969,.969,.969],field:[.9,1.056,1.056,1.056],trudge:[.9,1.07,1.07,1.07],front:[.9,.996,.996,.996],forty:[.937,.9,.9,.9],car:[.905,.944,.944,.944],phone:[.93,.992,.992,.992],hang:[.9,1.066,1.066,1.066],tally:[.9,1,1,1],strain:[.9,1.068,1.068,1.068],drop:[.9,1.07,1.07,1.07],next:[.9,1.07,1.07,1.07],board:[.9,1.059,1.059,1.059],puddle:[.9,.971,.971,.971],rank:[.947,1.041,1.041,1.041],crane:[.947,1.041,1.041,1.041],part:[.9,1.052,1.052,1.052],four:[.9,1.059,1.059,1.059],golden:[.9,1.01,1.01,1.01],blocks:[1.12,1,1,1],reaction:[1.12,1,1,1],gun:[1.12,1,1,1],flag:[1.12,1,1,1],walk:[1.12,1,1,1]};var _f="data:font/woff2;base64,d09GMgABAAAAAE2cABIAAAAA25AAAE0xAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoEsG4G9EByMHgZgP1NUQVREAIcsCHwJnxQRCAqBpSyBhjMLhjoAATYCJAOMcAQgBYQEByAMgygbqscHGLdHAHQHIpVcrVZ7JEKPg1QjukYGSkmoe/L/f0ZyMYYBbnBamtX+YY6rUiLopZKMnuM8jjnOlT6ca6U6nGtndUSNlZNPJMKwvCyXy2xYGS4jNifUceu7ceCJtHaThV8qmOaU/mG9mzpqbLo6tkqsbqR16AfvgYFyycvoj5glbe3mlzblvt38R2aLUORNFm40B/E/G9vKsLSFxctGvqCryaYdFB9wPnzCGLxaoh64MR+YFLEIjFv4qJrz8vx/cs+7z533QaeFKsgos1KlgyuB8/O0zff+HUd4IGUiBy1GFYuyalFtYG0sIttlyRDMrQNrqBsxalVssGBsA1kAG4sCNmANI1sYVRI1EJCnrMIP37dfkC9R32/M+vDtPL7NtxkIlRleqa6ajhBI80m8m/WTKFf+5bDmRlL4f/4Ydc69f6a3AygAl5YaA6MFFnFw1bKe/6kr35d57UPWjSMFgHTIewReH2IAHSDPpE/RozdVJlXSlWmqLYD/yzXL5oCwiMI9knqjOr7aAIBVOjXsvM6Pq9cZ6GTAAHVJU6TqKL+LwPkHu73f/HYCBRolFAA3T0sh0P5vTu/eXGJLYAdGTigCIcdC1ggAvgKGqES/KfxXqtmrGWG70AuQBag1XAMNgTUsFFfWh3c+VJBdbnwSXBDmPwDm5/SbhhuG6YblxnsZthu20ntKe17yiyGkGb5+lCCKUoIIGqzt9uKKiFQioVITfmr73D3CvVQnOTDWlP7/agjg/kMab8j+qBQd15EmXfMc9JWhBBQA+D8zLdOqKfRhACz10DS3kAekA40scTYFSMoYE602krPV9bunurq6MD0zxGIMPPfuzRDLxxkCawCsmR7DnRlgd0EutAfsrsxZJ2dnyDU0MuAZ6+R9ZiOX+SB3ZAb5Mz5TkClU6Exmw0BRpihUEIr4r41l/xa9S2gypAYcyTfOKFhU/qG/D+U3x2JvIpQJfbCAxXRZ/9wsnJ2TtkAFiWq3HUtQACuUsyi32pwFx+xjMI0jhBB55xXf7f3/flaE7pl3D0VCkCAhiDeIiEj/792I/9605wXv0f93e6ufdElWMtZIMpKx3j2Gi/8D0V2kyBCF+SJ/HGNqD44kbTOtRVyMeYKr0aT/HUwQZmAscDQBQkoKEdvtgGiY3hAsZIK8pUNWvaA+aqA6S6HltsG6RiTNjINKpplfvbOr9FE6Tz7Jz0CIAuYC4z8nR7y0N8NMW10FQVtg0NOgN7Tg8rwPgcBIyWzodW/1pmHeZ/j+JswHDFjagOeh7Q+3YUYD+kDIMzFQ613Thzzb30akE/hf1Qn9YT23pKfm7wM+ATBAofEwQCEADQFCuODdnhOObA7YpEwvHvLGkEIiBA7NZTwc0gWWe93P0zzNv7mRG7mUM9QZpI9u+uigVL5MTaVLFK2p0HoKxj8/Ax/VIzNHDOv9c6qtx4iDjJJTZJj0kyHEehlwj1a9CRo0atJssmnmW2ypK62yxgZb7LTLbnvstU9nNwjHhy9EiyjjyBQJAQmU1T0dWqZFkkr7kT2D4AEhgEMKSYSDHrAIOQapnTCwQnPpJmtHY7qwii4cS23UHeXEWdVnDf0VBM4aWt8NGOgY1PfPuq0B1o4228PdK3bBJb6ECXhH7qZOdqQDSnR31ZVpaFXLzNiQZAFvnNWUWprQmCoq9i5FBeUJVpFLK7Ho+pqx4ZIexAS1VJy5kDTkdZ7m/j8cLi+/O3zRb+JkfmzUm8nB7Mnn2ZYNxi64xDhMFsPa1pnOtKRupiMlyUtGks1YQNIkHk8fTWSJTHg4YSTABT7iyHgXRtSDEQEh+M+XPjZ2wSXv0r6X/u018dQuOO+vHvd7j7jf3U65xXUud/P4qINnu3XJXttTQmXE1CZrLLdoGnPXhZ7LYfBcy8yf7kwPgxWZotKMa+4s3G2tsbD88YV6WphePY9SI838no2R+eTaSpqlnS7tKkv+sTxd2sLr/Lao17xr7hR2o3NdOlJqGAOgPBI/EhKSIFPkIrk1uZzCbyb8cMI3wcfHn+yuM7Et7sPGd6LPOjbf+qgh/TU8SokEpRJTWWmi6b+TGoUh/SvszBpFrkBTeb1gzWRk+mt4w4BtjLGas7KyphjZINqQxsas0zPLKUP6a3jp/V2Bf14AFFIFWrLhgGD+at8NwgEAKr581uzHT8n+sEx4BvuXfBD5TuyoT9nUUheH19bAl+iOInxyVRpSRd1lKUhWdQp7+JYkJCYKbCuOILzEaCxFA/9w+vEgBh3feGQpob/1wAZfB+3TTff9N3yDfDR5KTGeoU2/e7L6R/qyzXjQPX4OsY3EBvegjath8A+nek47bbFOhyWf9ydZ4+aZETIZuSYwXsA31kcPRRbbLOkxmP4bM3l7rAH7tMAbSImSXGm+dt/SScTWpNRUSs+gyuh5FIuCRdsq7pX5qwT2RgMa0IAd2BgNaMCwssr9zWQoDmtgmtnyUlSpiM2WqC9b/VagBVifA7ROi0OBFcd+RwuQzlcjvaQuut7NaFJx4bl4wOynfypnL5BWcDjgzegIAc/LmgDDkUl/gQZTflSmQphQYBiCKOx6DQAg/QUJgBRAEQSu7AFgnJGXjQCvDGmlK7IGiiW9oEhzyDnjowY3V5iocJkJ3Hs4RyVcBRpLLH5/2usv1LqdfG9hi07q/rocNHpSM19/eR84Zwyg73wGQQ7yNjQ2EOwvyKtM9oWhiEcHQ/hLgEp3OI209FDy9H52/w5CO+yMGG60lUdDZgwVTqNzHI9VJVs63by+kaUCOJYQHcfmEGtFagYmSopRSaeXpOjwydlz5LH8wLqST7Mly0Bk7ZMJJm0B9nfIRe/oO5cAduDapFPNene9qCEFUhEKUHckYBzACKD+pFZUj5MWIBnbqYqjOc0evOiE9Tl8NQbi8v2ElX1X20ishkMClDd4EBqMaa3fPsd3KW+NcH1ZrZHbTgVgkB2N7Mxmr80AZm4xa4RGNo9Jflru4/9936fc9XfrmfrJxH99UF5YQR/cbZXcI0Doka+XWavTDxCVFUx5BcVvWIO90BO+Pu7985un33kKYJWCELXMdDtYRwcz9QyMTUo0NtyVwbSJw3pA1/l/+jFkQE95e7VtCDwbEKtOXToX5WAhQ5My72X91pJCeKplo0i1dtMtwyCr7RpmprXR1X1R2m01aQ8aaShN1iJSvLa886dhQ4dERFMXl/jy9aNmH4iG72DYr1bRjB2EfW2/rkO0yPRC+/697K9YanLfCykuF48br7VHw5gPUUUHyi2J8fEV56kbt3lwEjTdnpWjEE6GNaxtzsLegPFfHjLNfGubkY5V93HWjCjS/vg3KxivOITMRhrO9vFU2Fu/tHN4+c1AuTucDjEw66TviPnR2Hn4vFr6jqDExEWr4V2ESU0cFisq3g5Q590pgEjPvQo8lVjOnEKi5yfMYXnVd3cdgf32hAnO4tHXg68N0AwvisSw+51Li4+hHwE5poiCck/0HjnXCr8qxiDOAbwYhAAAkf3ehp0yBdQb6pYfHZEpQuf4cHIHQwUa4E6CLL6ufA6kH/yFiiRjjwlOcfo5y9zUM+fQ6x93lwDQmO4jaDQvfF0wkn+Y7I5duPb/YHi4kJ26b86h/HeBXYI/VAZtmE5UlWTqT3ZP6/JnPu2wqYs79x30ePavOhwXwo0B9mLfVnnma2hD0qlBs8DzTV1cghxGv0t2QFJRSHeo9Eqi9UNI0WKJNivTFu50o7iQdqzsjbB3Fl5SjSrxRqjk/YmxSt7uw1PYLaEqfJS9ATMPR0bUOnqSlUPixRAGMSv7k+IvSI4yZ16AzTbSuF6u80HKoU5GXKWNaEmi+/fNX8jtj/o0xufJATw1YLu41BNBbkfNEug+pAZLTZBE5vMV0c1yn5W3R8hmYkS1v91x0Q2esw2GOFdtTAjqOfcXC6Wdd7WTYLaUKFO7/bma8qtxm746kBSL8oT9PIqZAnqohH75k6K2x3xfA9ZpQyM/4qKM4WCrVkWuccAbwgu8hm83y/If2Fp8AeBRNS7bR4mbqqTi0sXVCzM7q3fCPi/xKnPaeJfNtheDFDXe1Vy3fJtcrXDWq9q7ylEgFva2a/l3N5e3AOD/mHGUd/sbUH6pvLP6ZmFfGL+b8RSLy6/rn1hMaFcqX7pf4D/Xv34rwDkHXWIs47hjfryBGzfNBbDtlLyH4tPALmRO41F/nGxCBOrLsPLCMgoZZR7ByPN3SFdXdqmi8FqDYjwWSfuRrCtUGSqzr4Wc4LfKceAfOaxcOMah6QgjM8l/FrqcgvENaoFOZiY8aUGxYmk71Y493RfV20fSZD5TpvLdeBG/TRb3B3sxHvMmk4zptGE2q5rPI4tFYLnkrayUra3JNjYSW1sdOztZe3tNBwc1R0exk5PQ2Rnv4qLi6kp2c5PGgCUqDjwxCRCISoRIfhIkUpIhUzEFCpmp0AjSoZOTCZO4rCxCbh4oKNAqLJQvKlIoKSGWlnLLyojlFajKSmxVFau6GltTw6qtBXV11Pp60NBAbWyCbtoUbtaM3by5XIsWSi1bwa1bq7dpw2vbDt2xI7JTJ0TnzqQuXRBdu9K7ddPu3h3XoyeoEoZ2OaDh0cIIYiCWhocMI7C0yB1LXlNNRsJXobJ0FbTUZaV8VaocAocQ05RyNyxhu5idw9FW3G4WF5NIQgSeh+elVym9PhggQCoDDRGGjKKgGToJ1YDZePJQ/kUkLCxEQk55GAHxB8gKCdbsB2NoNMCSBfJqQEMHePQEvHgB/fz3/W8BwFFRxy5MWaqeu3UI878x7z/Ob0dgw+QnACcwwsKJjGxvyx+pTyO5HKBOL4gJ5eXiQ2gQXaTSDariQHrw5BZuII7f5irwtxdQpj6/bVLPyzz8zLMkgnSHNaJy3wXvzrdWmI+alq5b1bFeVXpwrWo7iDcfedCtnPt1XzfBbIWoAhkBAELwfu7VsYIPo5JIFO3fiFf5MAHetUsdZNqDa6miisT8/iIs9AG86rVMTDVdXF9Vu+wmyq4lvK988GcR3vZztVi3Xs09T3NTPVZt8mJyXDjZBzfnOi7/UWgs3AaYKx/8xZ86KaNJLvt7Lnn2y/NfZ1jjd7n5YShJ0Qekx4H5ncpfW8zMUuQ4wzMZeLfy6vor4HPw/YBmlH09WVYsbntwAe3gYz5Dpt8y7ZuphQPjc57WBngqWCPApPHgmgGA5pFoFJZ+BlvR9xnMvzTzIV74G/FltCiFkV3Cxwsq5Mj1YHRjr3or40n/APK45lh8dWGMv0V2J530kdNY6+ODY8LqCKuz++o9tJv3xii/NwmYVTKtsqyecjtzVDW54dYcIWtRlrGSq7U9PJxKCOMAH1VeIVwcE/fv6YvFQXd7s1jw9zX4kxETkyUsjFK75xTWzNmzei3zkn3HskIiT3om09l8sVzZ2tk7ODo5u7jFgoygsKxZi9ZtuvWHBZ48AT09NPsFJnGY+FjeK53rEpC5LEIcy5XBbyWyWQcZ3MqkMlW8FF4qkmEKc0tprBI7ijESFPf7v4sQ/Ezr+G4zrm2Iu9aYBPAxnnA4NSNX2Gu+AAsBjx+oG9B7EMk+O4IMGXCtg5jnGbgGM5OlJFVU144W8FgBi0XPvdfpJwAAiQ2kCigpNBpYHJ6FIVB5O1ia+dZgBd1VyblLyVnuJAqV3HAkqqFx88fwVNvaKjQn2pNxD1BMr6xNTwgdi4pTCnNc3+isA6LcXeUWJk73tlLJZ41XYUHOZ05u3QIEvnmHiwope1yv6DouDGFrvAI/9DvfwsfB5uHsZbXG50ebTKDOEVzbK0UhjXa5wuXtNOezcvQ3NVjnXwjw5U6KsCRM/N6M6tNWOyiaEFcZNjbXq/WfZ/lleVNThxmUXxtdOflFvXfc3v2Ngvko9v2sYS3+bxQNt/3n1fGfwtbaCA5PgNrShTk3ZwxvxPsprPR0zhVY13zduotDpa/0rkB+ZvoPFYAzyPRnxiOqYudfdiAJYU1XjPFVXZ0my0+DZY0wtggQyMvH0auiMW9JFDGAbpkwloIx9sPeeyHIfdd2rIr3FB+4CoQeACWJPVAMQF9T6DU0sXdf4gqY10Q3zJOkyT7kBjeW4uAfMPzkG/mDBZ92emEY+xjXY5xj5PjWO+VOkx2Us2rnl9ay68G+o5mdsqy+wXC8tnGNDh4SFOgwYWXnFBWXVlZV19TWNzZp265jp85dunbv0/jiTwrLfulYX0J8YQSVrlvrko2uuzpSwgjRkZJIXvGAs1FYXNZaBw0fv8pBQ2OuMVeUsKABhdUM0TguZSTrGII5NV9FN363Tvn/ZJ2tTF8u5tWCRrCyKHSxcH8JtTfCw/LFh+VvIJskQXhzQkfQrOw5aw0bMiBTMv+1an05KF/+CqFCUkJLiOScW6xBeqFk+Vyp3c93iqcAGqgBCGXlXCgiVa5PCx0TXvRNDXlvwasHnIU8H9TNc8cNKl4yOD2cz80WIB//xooTe9gCkyAm0qiQDEphCb5m9T6/THPDFgUFW35xuC3tucCMv7giFGN8qdEPX9dQhlBh/YuzfOmaFzDfUebCednjMaeDahWF71vlYXVIKguEgD3cHKs9qLYhgB0D0WL1s7JN67jASOvKJcQZNjOLGLBc8iF5Td1Mwks3aAgU4zwQv7W9bXzB9xx1vQuX9MiBmxGillhC1v9Vh7ix3DyLvwboKxQccc23oPEKssw1HWyPf0YB5Wp0WGyzCFe/FjxRY6wkTSFE2+9L9mG/u8JLNH4hhbqx5Xk7gyRdnamSc1UFcABbwXpwzrNa1mhUoSG3OqNf2pCVxnT1RFW7Jh5ClNvuD2+8dMqHhHuZij6a6ptbsUycnOlkmsmvDDJpddd1RakiGj2dHNBAE8SqqePk5Lvnxl5N/WGXwPLMK3w9+/b8P+9U0IMBgKcstyIdNIJSxUC8YrzOvjP6W8RVprRQ3K9qy5qYUYvPiB3VvvwetWXWVWW1mN2k1kFpP57OCuq39bHIoV9M4uBA6lSdvN1dGAvgvI50uxQtK5lKHfJUBfbfCUGZv2DCaydUvERksEoJFuVaQiV8vmFk8lyZx+mwAfMp4RSVDcWmcmfHCnThq7HciZrKdMLwYPNhX3OhaENajkFv/ra6KC6VlHW7ElQtx9irlmCgZUpcLXFxMnB+lQ5n7aW044axE6ws0nOA8pcCUpWuQsI6bopQ88lnGUixPSQRfdEnjrlZqJPIVdkdX8JHhnCFSxxOVCzZIcpWqC4kWdxaJeq0nsUWn8vAwQLmwQFCWp2WdpNFZehrAF3emct3LkHdZ1G6gW4Ae+gN10l0qmVRFg98duz9NPxWg4Vxs0HlqK8RNIh7ZREiUGZ+Y9sa1lcFVduMR9pRz5Uv8k8egppB83OylYvJRFRnMlA3Ppw4a7KxwZmNS5VkjUR4qEpjylr3wjw/vetdIIrf0mACf19p2siV3M82jF3/EMMihrD1CH+RY6lanSvGmX79a8eKElje/RX0n/X/uipRm77kKR5dfQLQCyh4xqB3wD1GKnfU3RjvY1bdvLznYbQortkpbZ/xnsLeYgnTZRH6O5XErXuHlKzlxpkyDtbOTF18eStCruoxbcE5CPe45IXLAsSGjmyx7LjXN9XxX68vbvOpYvnTes9GMNcOABM5z60LLWUMT3abT4PJtUABZFEyfv9GI2Z3b170/VMH0Hd6iIpYE3lR3fTQbKhmTZzXumZDFPzIPcC/ZFoJbKEFFEkIkfJ5t4V3I/cu0wqnsYFxVw8hy940JS8HoqHzYHwGj+lxfnIWshitS6YzOEMtfTTCS8ntY3LDw9rooOivJgGAAm/OhSz7goseSBm22YvlB7k4/vqGhvgBVWOxJCFhB3lyKjNBzXqkhfTcCjhyuZ1rsejXHhWTuBFc6ryGWGQiHRur42kevbq7YnAuwSHC6q7pBK6tsi0cDv9KxzJV95xPSMDdPxAVfvuyZomtPB6aEMDNnTmGXT/eu07f8/tbIuBrcJkOeMa3JfJKKdgFwf8fZ/inuLWLAtIBi6TT3Wc5hn1ohB0GxxUp2CIYbJuMs+2izXYK/dotuWyv2LJ9Ur72i/g6IN/roDzS4XF0U8axT53gajAkJZDVJb+OR+K61fAuKUZ+kP+Fl9DuTag0lNxutWpSGk3UeLpo8i0nTWXhy5ZDIvezFMuTz1XBUqFQV0Ld3tC6G8afX6uNYEmMVIZW/sRTofZe1hnF2Wj2d48xDs94CxALmTyLJm3xJJZMnqVTatmkLf+WzArrMTbYSGTTZ+lms63cbUt5i3Ay9p5v+tU4cRpJF1WEKJRetAB8WiIqcuHCEEkFEFDRUAnnLbmA+sfODoTQMeSPi9jVO01KnCaUJORlFMpIRSuQViCWBcuCIxckQQo5qzAcTx5MeSz+1XQqkQ6n2MFuymHzmVbktxxY8MyCluevTIhkyJmAlFQemhjLQ/m2K4obHT6ih2yYVvP7yPBG92D2mJzAew9BSB+paxqTL/2lFu+8uPPEYMmphvSpC6IrVzzUP/XkqhcJr/jK054mUbYKWWtsHa2pYU+oBtk6H22BBRYe4J3bTpeXEqRzJppOdiTEWnqUpUdTCtSkQET6mqeodoo6p65whtqmrhKFDwQrNshQhHVzo/XI3MBYRx220uQXV+f20kU7xXbkTFZIQs+qSdmgXP9XHa5MJZs6i8OHqGRiI0PUERpFCNl4wQiBhZHOP3jK8FVSs/FXJUqNRJRKwWwC1fDFUymUjVmVUNX9gzZuaJUi2KhUMatBIXGGqAiJQqnkzcZNFbezEclkac7V8R3JykasG3AKcCpwOnAGcBZwNnAOcC5wAXAhcAdwD5C4YoHASI8zDnUnPdktd99Gfwyl1QRrPWrjYF9Hkja91zrDnn2TPxu0bx7Tmszctsmqb5vQE9leff/KDgd9MBAEhSYgJOJEjHXvKn9Xmd68FA18elH+81kj2efJ1i5W71uys4Wl+5cHIWYfmr8SYOqhJUdbGH9oabiJUTtiIyPEoF9vHzPmF+125HZgh6Mf7G+j9Mc5yAfCHQgQN+JBpIQlTkRMRMQVe35HbuQUlEDIgKEQhYdPQEg1KOrr3ulw4+rduFRFH/8sxfvuttwsTUbKFm0k1x2320wV2olGE8Cn9HxvS7AYO1J226/3pREaDoGv0cCiHzuxx1HAy85Z+sBKjPh8vqut1394F9wgP2odCxGJPCYMUMxEKEgOBfrpU5DJJ+4CbuzVV66/8xyn+ntC56X97DjDPVKynEEL7Xt0uRHf0u2KwZi/sWQS4wTEraNA862DcZvsUIK/goJfnxL/swSjiP8pA/iMwSB0MskFHU0E0WoRdQdsxv73R3iryLSluGZa+u6PT/PiSkqUbpAUmLv1dubomWbL7LOgXB768EUId/KPFqSGs2+VZQke9VEYvXRQqCV/chQlCUHaRMf2VDNT33lZ4JJUqVYvYlE2GKWTf8A5pJRkhaLLlhFIjIoNUEzxAsabgSFFcFikYKO2PjUUdZBz0QNW9nrbdHeVkl7CTBnEszh6gYUWWWyJpZZ9UkJUx4lqrbPeBhttstmWG5ovY4XlVurIgFgKYpgMlqMCd7Pcdws6tvxoi81AnM7m4ZrdZAyAiaZSEplJtAItU8HcKutcvX21Mhyoycv4HIkgs8o6BKdEyDqJQH/0IlwBXT2Lhwfq4lgAm+wffnYnNHLMnd4JjgAO9hzbbtMmDoeBhVOok8MDg+2cuwp4A0DNzQxgPgqmToHJO7R4zgkvVg8JgP/7aw5hQEq0dxcJB6i8/jGVGcUDKKABk1EQmIxuswF7S8ajB8YIEqPCeg6XN9ELXvG678LMTI7nUq50ISWiDKU28LIQe51rxS2xDbbHTnEXuDtaIX4Pf1LrqeW0eq1ZG6aN1aZr1+/1uin7aQe53sXhABhDK1isxTYmxATPetlrvk1QptNsAtTwkwuw17jm3GJbbrvtoJ3nLj/e+YTWXev14YZqY+Ym8BW4iPmw/Taa8v9L//c0jA9f5tUb4hpiAaZ8+Nvjr08E7+vHvCQdj799vGXn0OvvHUJ/ZAYE2B04Oa7oCeRpZ/zRYx73pL8DIC84D+i1ep7xkld86OPQRsO5qvHx5v+T/psl6C0Mo1QZJE0//YVivAtQoSs6I408TFWsRDf0AcnIuXCjZ2Bk4i9AoCDBQqWzaqSxJprKliNXnoKg9BCtQl8HKdRNd730MdwII5WpM5rdGGONt9BiSyy13AobbLTJZtuCkCtSGf8DwQj5himQJ8PVMtkZknJZfiZbKX/8zZBK6S7Dmfy2K2R++uFXlgKLoDgTEpNS0HHnQcOPNwsfrkIkCBMuSWwiSZSlmeZayJdhmY6KFOuinU666mGYvvoZokaFSja9jTPLBBPNMT1RzLbeSqustsUiW6VZINM6La3Ryloi7Ul0FmeGVPMz7lhTsrXxfUwjSj35qpJsrhTzOOmAVoLRGl8bAm3xlNIaylN/XgZSG4QzmMoA8WaKMEmUKaJNFWOaSJNDkChGnHix+ZcFtR/huVOqTAhB/9H+b4y+hLnY0eRevzSAA/iOeBfcBBTl/gp7egzDQH74vuHvanK1gEW4K1kzMT422tXZ0d62qrWluamxob6utqa6qtJRUb6yrLSkuKiwID8vNyc7KzMjPS01xZ6cZLNazCajITFer4uLjdFq1CqlgoYbtldzzpky66Za+Olg7myryKbcH3ueKWVitsD64YnBgCOoE7F7p1I/M9Z6wxYKuqh/3y32NfzR9gNRDOmc/Zuj7Z3x3kkjVOuCMtKKcwv3Ca+7rUMcrCUSaHeRr0kH/0U684B0GTRkAgY1XkzQRLVHmUR/Hd9o+TKJAecZGceWZdCfkWykjefh6XUbr1HJt8BaKBcic/aFV5wJZjQCvjD024M9YALf084yrvpvj49RAA+JYAruHos2JrTAxqafCnuBKagfSN7n3L8wYLVs263EcEXy6eNQUuXHkUZyIcrGH9PylRFrCU98Oha0QJyoADMMnqAiwLuKnrLnVNoscZOVn0RSr4R0T5gJdGKj6yChibmF0gLSmGLWpBNlINabbDdi0E5gO1A45RqM8M7JvEUTgnOiR3OGmlGzaoHlsZpE1eIr1f1DAIfwvkd5NEIROR37TVE2HjNZmDr9whGjkwgurQz53Ozu27S+YtSJuaONfPMQqKZkhJwnt6+h3aoT63cc25TjYGKAaCJ4w1VIE5SoJ3om3ceDsb56/tk6G2GPJAkPDPtUWqq7dSosfLqnLSfNeIPr9BRMyeA07li0xbnaTDOgiZ0ed4JvnKGLKnb68d4lkZ1ZMPZ7qepo+8hwIvZQ/qL2RCJdrKpU3iozvSTlD57A9Z80brxf3A+YyBoClQP/Aq65ptU3GnKXCOpYRmboI3gIxRG6/8QkHVdY61fLsy2qE/rds3Zr7ySpI3f8XExEnaRxK+2dkLEX8ws9s4at1n9pv/WZZ7Lr5CUqKkIoWHvgKXiQbuNI/enME+iCgBHeR5uGLfu8EfUW+eOdSc97pMF4Lxqe9EYne6CPPWu3yoqKiskVykodNu8TojdspmeOTOBuJZuhBek1R1gMgz4c5V2ZUCaU0W6u+yFW2DFfSms5FUt9HzdRDK4dJbbsTTaNpJAwooW3KRoZZFyuR5OVtHnV6RRdAbpYgzQqifsVLNYNNr1rd6SIKEPKC3mTvwEHvIW2hLFLRmFcoBxz/BldvHuLJF1jPXTZCTrqKBkWV7YS244vbWeB0mLBhE1ZiAYp+CrCBA151khsJGkYI4wtve6xS8njRhxPRB1Zj2JyHo3DSos7PmBrMLr00LLgMPnxXcDfAKiJYz9OaNIUnccMgiFhyp2WnWbtOo4D8AWVNgdgp15XAWIC06Zm64dGYXAy701khuG3sZH6QfRUZoODIVa0OOY3deIas1Vx9nqXI7o6SRV1aLi9aAzmCWcHef4umK2DjgAR8LiCxJZLs9OCaqLdO65Hqy0vSsCwYLCdtDAy7D0zwSrWHcwDcRpuzlIfrCi0Nt5OWEUqao2APQSWxko/Ozv9laFCX0COvwVsyGTiWpKl+SAecpDtbTugR602jmVTSCyQA4OODWnunhWAbYaKGgOGChVJXQzO5m8is4IFP6kiF1km5/7+5ioaGNHEdJC2NMYE/KXmzGr2Oa/tD2jkj4Ard+zw1ckUlpbZxhxcMuHnRw5gKuf+gge5dWKNw5r4PDOtuYeW0KrbZ1RTq3iCqHehjTzZcXjP5SuMs52uGWA2PRJGnIbuuZ+BdXdXCDYy02U7F+3T0I9ZKEcCv7P8NlbwhHIErMeJWfyVAW1//YicAxMjK6HyBSmrWvTikOvu0P+1zj0W4EbNvTHziHAShNd5sDxNSctkzcRk3FDTfTisUpZYK546D+dlvwWmYzeHNWPeBA7SFAQlA+efYbwOYlsisqX7cBwEK9IXQs58ueODZO+G4bs7JlzsMsNsXkc1Xt6SaXZpliY8uTLLvYGU2IDFzFCAx342j2JQvrSpcIyeizXKHbqImB+KKi5/x7fRwxYyZU1HdkrlXM50YDA9YSBcjUuojSkARijDwmenU4jwcjrImk1qfqZWeys/l2GGtYbTIswc2a+9YqEmxUuUTnYuEzWTk0hJqqCJTUhteRWW5ekt1zpLBgzERjR2nwEsnbwGVLHBvF5MauU3BJ67dktjO6+x5kyDXMysQKu8slljTYm9qRa4LXsY9nxynCi40BoM8en/unOoLtyHanrZgTayCnvtc1Irc4hdk2hZWy2c6OfyiYGV+J8wiSlpSFsI8+cDhTDOB3bcZtf5FGD5micV23N6E6G3lH50IZBJHhADvcBCl9A4GDjxp/kqY6/m6N7pDvkmzhrhiso7xZ0XIsXvGllC0IUMZm940ELO/Q/XLJZExVaRc66cVytjKu3ikgrwzsdWs2Q6TcMwZUdDGc/dcdyVOZBeYHHP2ZIj38rsuSzmMn/JWvKX020cEjEb5Ges8lsLR07GHL+zoxwG5y/E2wD4jb6bXmP+cfw3qtillKAFInSBbUwWRRkWVFfNlcizNf6Igpz7GvpWdfMr/JAR/fpJy85XWNxFaboER3BnSsaNBL42Rt9Sn6szOsWWHU6LqFfTJKChjeEFrQJrnn2DIfsjAG8Futpg4FYc15xb2TuYzUtvH9h08/+wQMgURbvh3H9p0aW58TEZy0ADFcPZfPgsgSjD4E0qiCsFuUUFXD3YZpt34kJydkNyqKQFkuMVS+icofyuH2BKgMdP8d1GJTY/iR/pxTxXeZnDCEBXbDgNBN4E2CwH10f90JtsVRFvFqHQhRp5mSdl59cqPR/EKimljbN0h6MBp2s9hHCZcDjg5rQYuWe4Y1SdCXJQaNGE8CJVyBjr4ptGI5tFxLWiI+coR1GhqN/mFNcQOxvsPX3Mxfyw1yGPzxhX5RLbXlx/KMHwItvQ1Q4pkmyX2p/YSO9GN7CNhBNF0mqftF1qtmMbR2wrJbyl/tgCN6pYnp3z7SbS4qqcwyf5xctF1RQaJhTLbK8blD7Fy6/OjoyZi4mIXLyFEx7jJ+ggYwOj0FscOm9oseh0h7q4wDb7JTVcrNKC91Cfe+ZBdRrI546rBkkySKMAUwzASVg/AWjpVMmyWyLj9S3WGyL8Fx805rsd6zM165xul69MauCfNt5++ncZP1+qGgSxDHjQKL3RQ/RWyaqAjHSslCWw0ap1izlLuLOFZcFOpbGYvMV/7TQDY46egnbaZgpnCWyro+MKf3OdwTFhyLluMx7LeNUOMWciAgR5ExpldlPBOcuIZsdTj6bab5ZpjdcaOf+jyv+03B2atglmGLDUWf4sCKmZjZNH+ERHdBhxx8QoVidZWVdEvqP0zjv8TX5yr261nRrDVPEU8SIdXgEu/On06evVjLmSwtJ618tvK2pmrzBJ1ulATggzIG3Av3kwNwh38W5a8Jz7Uq4Veo/6R5rJlLtS8hgngMY51nB7l8oTe8Q40xQzGFuAgAdotbeB44w1YAVcQWiPwZ5MMssDNQP3Qp+Hqth/5HRTIbpkxJLicF6guwhkz97RU/KvW3p5onKQ0ubqDIa3GigKQW0PKR2JgnvPez/W5TpzdDeVtzZ1tHcD21OVUy0TEFWM1coO9o5/bu+ZL1iZc5w/X1OzA+vCRtqVu/EByNNJTup2RzpaQiWq4VAaRZY5qDA4E+iGp6tiOk7jhKNLem0mp7hWatXTKX6MFylCcIeCGArRvxL210fcbUdG6m62qWQUF3iv1Gv2KsDjPAK6FtGhLM8epC6lj4aCvL5Bq4RBNCoFQtuPaCNHZSXBbuyif/ApDgwfAuOovGDgLsviemisVn99x+n884UxY32vvlz++S1fc1jEIO6S5Vd8TEL4HwQezJM/3JIToRmLmne90QKMFJOO5AjbS3M6hBe3gfvzU/XKQMI66JWyxVVc2WhHTcOPThCT9YT7THfMbt/Cjz3KjLPTUxxgfEZAJe6DAwzVaEdZfVKPJ82BIEUFVPwyl90nR1YlaFK06cvAIfxTYmT6+MzuF7pf2wlXRoizXfkm/qJmldt/0tGUMHQYR6+TtMhlcJL1Gb1JbLbw37Goq/l0ajhZWsdxxmPLoEJ1CEc9vNYiH1AGSD3PATOT+LDhGoL7TzpvIUcjzUv9ZtxAmhN6oalDvqEMeu5QYuk9gHUJSKGujkYOrqLzly3gurmxa6mTLNTubjHZ1bX2XLAeF8wsD32Q27v3tlMrFIby9BtClhP9Cv0Q2OukxmS7mlmz78Fbvl1dO/syyHZ0Cfe1/3PX5/lkQdQ8MPJHkHJdzDMuu2wYe8V8oPtA2R/vXaf6z1f73Db0ZBDIN55RFZ8RJ5KAzMgXXdwRcnSJTY6nqPbWY4cRllJKncJouWqpngwPwx0HEw7aLT0dS85vCCBWj6YiYuIegMF2WH1NY8znbqw0fGanotYTVjjoIq0vLNmzokW6vJzuBHUiX7X/y4HjPfwLdl33TF7W67rfQwWpOuvqSg97tYmY7fgKVOi7gMrV7Y6VOLHNl5+DXW7yQEH72ZGER14KzvNqcrR3ruXcLWhbe90jYr1eYxMTNvc+pIF6m+PM64kYJ5gj2Q2uUkHWc+e8FfILBZ046R/m7NJ3ybNDzdKdRss+rScIDW1fpde4Z5hBJfH0a5ZH+aHBI/xwKdpHTjoGwCKxDSGQKivmvOGOqbxexIzVOvIcNKOA3s6r42fR8TjUU+3ZWTiYv6uneFtoBIu5veW5MFi8p1xhJ45AVtlwZRaQbgxAHRa2Lz582OB358MLB8bTbqdzox8eyoGhSM+d6m78IMqC83t2+A4ZLo/cyYnqA96XYBmCVwo2l27oRv1kjxdg2Shj6BFMvqefKe+1Ssknq+nF5qLnavFL0n//ex6bcXwh/mryFP/EPzdsoIQ6Gu0/YbOCGPLbPdyoLzR2KRNuL5M2FT/tZc5bHp1tU9V//PXPd0t5l6q519L8EbTsdIkttBRv2K0NQQBqMWG7LZ4icSJAc+4N0yze7dA1IRyF9M1wOVC0NSm+zrNBEzPGaU/dyBvKmKNeGS8LQsLzjYzOVOZaJLyn1nDbKNw+eG9qoKjMd/GJezGD4jAe710iVwPxILrhdS0wCw97CNaJAGWaNfKpdGc2RpUyNSsLxJrtiulqO45gfAD3DXeoYqJwFZjObhafvVTT8JAp8fmnz7Uh8TPACFMMkf8DwcujvUgLLfaLC/1vPv4LuoLlMUcjQ3WoVHzRCJEOkV7nF3MUWfnpwIyFsa45CzsaJXTubNZh9DeL9qT0h0WSK+CSm9kw0kiUYdZ66XCUEpvTwo32WjkfFne8/CQYu7T6chabfztFJoxjPLhTptNZJYqcDxvwy/uNWfCcX0n9WBjuQR/lh5wrCYAiTqeGtZI8mR/ereGBD3eT5snInWu/0r1Gzs5DIC58hZIEhwTeJ0aXZWCSGCHRhg9a1ANjCxhRRxI+/VPo9O9PbHG1E9/FGTK9vAJY+fTcxFSVTlkO7wJDWcPSrhnKRHpvyUS9/4h8BChmcnq7shLCwvU5LGWUppghMkQkDWf1HxjYwY0mk6O5+3tGOZ5EogenG2yBJjp5Oen8dr0+UUn1ahLTx6XBjSv99IEcuhJFRquZTLTJyqNzTNtvdkzWuAwoZrSOr40Za4sKM9bJ+o729Y0iCyPEJIoIMcp7EDUChUFAudVUEvTRhHQCbIUm9ivcPjd9gGfMXCth1g1LCOAy1SgeWsVinE6dp0IzGInoLSW9R9YzL1p2IyBfA3Lm+Mwk50I9tgVtAwp8FgElxLiawVMOwPLwLLUy1rDqeHVRwshoTGF8xfGK6S/ax76dGYOdn8ngGjS2gdda2LxvP8GSw3w6sfNIT08neDkpusqIvkSXFZd7LZg5PuN1G9/So/pcQQIXt/72SG0lXDYhLm91md7pskMzn265kB6ws+6C1r9i539EdcEOqKE/NC+D36bTMZVU5xqMztDcDIHVKWjPTXemttJkUI6x0CqykjRKVMUClkIU7ALzrHWFnTs2bBBa08YIUYhJ2kJcyZkh48dLnNYboXXoddqK3si0ebMR+vrfdjxyjh0yF3lcZcCt4vVjiNjxsfVb/XqktgI7Hpyo4qPHj+p723RB+y/bqyeZsV6aQL3S+3due226r+CxMVtlTo204hdeMcOf2NZbo9OW94rS5s0J0Htffby28ePBn8a9YIRQ04YgT/HQg7qAiEBsnqf/tNzT4GlAyRl0VXiULLsnIlfejo0QDSPTkaxAjyQvv88VHi6EfHoFqVZEyHK6I8Bl3Pn1FevP4UA3dO2GXevajzfZFLGRkfJYW9NP7evM7+AAEzR97p29ycV+jD4Nnt3a9+usPfek/eBRe+Yx+9Fb02c2u/KnXAEJmQJOysbr07AUcNj9HGXMGfr137PopGk0eEVjVoUv/etmXe2tuu9XLKVX0QCpYe0dP/kX65PKz++f1oPu7JNHmGkiqs7/QFTL1Ra8uH2wppWph0isdJY2mMNR5QcYWjJzWLEIhJ2AY32HkP9nCgdugpLG1FhPtiKfamjIyqCj+yNTSIzHtDJGujAwjh9qfnkxVIcfiQHGRpFGkEvRKZg5Enc35OYs1OfUM2gcVnSWiqG5/U6nHDyRmVtXwVBHFhPMmi/sXhK1OhUNhiDqNGFwfXoqh7cXyjU1UkWDybzKGtkGyL+zJLe9sNde3Y9n3g0MvMPES3Tn8bvLBPEQm1Opa0pI0DU6FbbkjliUYlhDKScQ7JF40P928MopFrXprA6gQTQ1MmWD2cT1aqQaRZowpD41PZiPIcSP4pmXAgMvMPEE5gX5Ir3EHOu3g71uew2z/wIkRF/Nl+QrpSsyskPlwQZUzYrE3A5LPLY5ppi21Wndm2nTdnapzatZbXRaVFD+vbnJRFDs+J6gBBZI2oAqrik+PqapS2HUt4ljG21LEUu/6qRSohbOMYlE5kEKhuZ2jU7rPJSZW7CSARL9MxyOYpIUWszqOHjBHetKpi6M27S8fqBnAMhPxTlJXrJ2ZBaWHSuNFovdxmA888D05PY1h/9V1YhVDr0e69REqeTpYZwKm41PkL7Cb5SovUkg3NQQibbkRZoEIv6dzZi5WyiQRWVzBPmGsFk/wd9BWOQh5mKQgJ3FgpRTAXJYI7NjIx7xhOI+K88od/Scwh7FTqcsRmNHO8YOCw9Qgj1lMGdQ50YC4uYTKM2sqASXMhfeunLu5vP37WKXzv87+++f2/+oHPJJBxH60QcR2ANjgou5ArG6ROMVdwUtcWhiojI44Ubk7g9AfesIgqrObVT0rnbGsoRJhq6raQ6x9ijjmhIS4hp7FFZrryK2UU+PbepVWkYJoVSECNkH1BBzd/ttuxVmS5NCdo6ypial4Znw52hql0rZFB+vaGpWGHRt4rgGKxSC3JSF7KNsZxJJzOPB2v5jjTJ6KCe3rqrOEESeLuLUpaUH81MuVGtqZIoGk0nRWCPdcPjGgWSw122fukSHZ/4fGPg/E18uuecnYmqW7JYmQ9S1UqfhjjfUyvDHLVUYXJeexqlLE2FGz0cY0GHc9sHe5AM3IPx3mQ1fNhSKYr/4Ab9MoIxUvgEokK/CVYe3mrKRIWyppwerS+om81iFYvFE+kqWke/wrQpvqdJ5kNnZHh4e3VKIzHMVksUR6aqCwRYIVgZRwId9KL7otDQ/Ei84dPivFCr5Mo3OYb+cfWiLqW0VxRmrwyPTRME0jYJnQjHoOr2DJbZFy8Xp5VzAguRV5OT9NfsH5jGCWMZqb5bD9BP9Pf0AD4nO4wpKjMGzHlH/0NEXDzMXzXIHJoKm8wXgzDXMT98cyzhy7MB1DJj9HrN//Jhpw7Et48cM64/t/B5zuLUqvKMKuP56XlD4MPpcx6xuQf/Rnx8K816oL/b9olvqPAwmTtFNyO2Sdtj3vjjhbwO3Dh0/8D8XJVfFWXDwfQ95P319ABDKgu3v1f23S9kpH5IGwPvt8etLUMgAPxY6UDdvgFPNKaq4vVcXit8EMdUcnT5ShByAwUq94X+kLRtoBy5sEpiDOFp2CEdjCQrX8RBNSLa18rHjp2INRKIBi8kiErKB6Icbsx5RL1xc7dRnW4eXv0kDxfjYajYwQW29Rt1mh4MpLrJZyf+2sGzGL0FZ1BqUeQkevwRt1qjRliXAXmmIPz+hmgHYhkXPx6taYMQ5ZoCEIBmOD5Cs0eXG13JlqRKiZzRHg/njO7y8fj1YJlYPkvTKkbU5mBDuARLOm5/YOH3KS5oz8bZs+lRaWFhbpyNZJM7viAbIjlb+/t/Y++0o0npaR+eidUOnJ4EvVDVEEitGvsjCcDjnSD5lg2GzxPHZiZosky88y7Q2r1HAz4iMFBd1SEE2NGMwVj+xsi7l8x3WEmER0qzsPyOGEePT0lM8FxL9ea1xiJDoojBJhlStLqgXWJzo7dUomo6O2d6FQlYdBE6Pcl5ipt52YpebrOFlFIiFJnWFxmRIo2OSu9k2Wzc7Jjlaqs3oDrX1svsDaQNs9gAtsD+YFXCOSP6HQjlLJp4jlyY0MJWmiCiFtZGTkNjAUVijIhSmRiZ4Ao0tROYahVM/UwoR4j0Ui+BMjckcjNWPl1uxlz2BOVCt22qw6M860TQdsENtzjh9vz1F75R1bEl9cTpnil3XL49hW0fkYmQ8HkbOIRKii/GYlElBt2e4kGVVhYt/WfXV51DkLIPxLGQ4NkC6Rp9Hx+BITeEkZsSCXzcQDQ1j5b2n/7yb0/emlYfry4S6nh2a3GfUby2v0G+RIllT8CrKLQqXSNpMoGIsajUPUgnn+qBx4kmhmWeIvz6hr6fvoFcnQEzD4ufn20PuPiWDWLqMKB6Mp4iH9cWJDVx5qoQIl4RqWL9/h5E3rQcaqGktjagaeVhCEAjmSDiZMKXx51Pe0p4JdMPPp0xhYe09jmSRJL8nJuvg9v+F329Guaz3Oj0j3Nb13TsMFNDQQg87lqwcuVyKCSOzv/fz3fgk+hfK+G8TvdkXlFOnopsvzBRHiAu7T52V0NyR+HhxfGjgJLnDAntEKSJcObhV6RWwX33hiHwXef0GnzcgeKqKFZKMaJWmoE2Y3Ic5M4VG7fwXg315QoWcegmvkst5iQ697cSUm6EB6rNG9r7Q2AxpdGyyk31Ks+OSo6XWk+wMTerlXA2kXeNwf6cF/sZh0XyJJF8aNYBE9KWWGltis6fS2soxGJs5qnaVqWXaYnFECVKpWbfIymQb3n0iIlRVviK62uTKgM+Yfkqnbx1ghyb1x8U7U1J4uTMumbxE0jpiIlbG48FgIpGAIAYtf219eULtb7HcOImuEHpq5OgEFHktmBVNitT4iL7oagDiX0IEP7sBb+wbv2srz30xgS88O+/m9L1v5eGmMr1/d1/cH67scxBr6crcHN7KaitZmZNbx5qNcURGVmAwFdv3YQeQp7fiokcG06+V4BzpIEC3fWD7e1a6HYsc2ZfGzbWHqBLSFALs/0ubigqfZ4KfIWHZ/s8Y9r+0cBKZ5+XxE0miqy+/+zo9WddQPkw2mOQrSEFiKxUsapZwAAwcBHtUmUe0MdCMqIqH4EcIL933CSP5mtyTSPkCpwTndvm/Ckr/IA+DbbGG5miNBGFA/ofHQgP/QTIrClPlUTkr+XEUBayRaQvchRDeY0EXIT5gpTguXYGfpNJZ4ngS34IK9PVDolE2v+Uvb2A/sjL0jrWmfPMq3S4dOAcRWfBIKi3AghIKrShfGhVpxQtMOIGPLx+H4/v6BOG+QZ3z8jqLQp318jyPlCbm8MNX5EQnGrKjV4Tn8ME6CEXh3mBA633mRowUf1zGowQSL7OiIE0WmVvOx724HAP64uaCDPfzE4DzV6dX17rACWFLokK4EhGbzR43RD/fAHWdZgGykPOWwxMLQ0Lec2HC8zcih4DmI3nmFmVGs4Tzgc54y+HcZdAfAMoE+fAY5XDZY867AXqP7j/z7oHTHwnRr8QfdXCsC5UmpoSM6AKi1+hLYquCpIkR1FrtiKTCz7IkhFdbCDfK2dEimCCao2nXV/juxUtEtKLBevZI3CE1H9RcctMXIeJILlcc8bAftGMPwWx32Cafx4KCAsQyTqNJNBbb0XAsMBXn2v66Whme2irHtiooq1p1x7VjQKV2UMVHiqCcj5RZ7dBgmu6GqU+nV422UkfIhme2t461AnKm99bdu3gQIIl6VjjNi0b1pNE8qXQEkKGhVzMY1XRGqREIPj1MHgb/rHy+ktCd+nl5z/PAzA8R1ujHPWOYyuyD4grh7YYGoJADXI5IKgQdihTHD0ZaJT6KFJ9RQPdDfn62fa1fJZw4TIRX+a6152fnS4ZgJBmphXNw523v2zsPclqMLztsCJYdGXJvSrkPpQq5Q98qOGGYAK/0mw3kP0xxhhydDkYoL4kzFfS0syxELOpM0Z6/HjVc3Sn+hss16RGt1kiAOkTHb0QdY5e6d6732K7OY51zAK5u7E7d3nes79/GvLFlpE3LSQByqWSfvLlBtjMjQ7ajpf6AvLRwt6SxUrYhKZnfnCGJ0ppMBqILZHPzrSHECS/4UXcpX8WptpvaWHp9GzfFzmnSxoQ02+2tXH1IlvdicsFcM6LkhDArIqIsJkZUmhUhkphF9JK42MAyowjRhfl2DYUy/C0GfaqVQm47BUqXbRyA2anEhPH1+QylJI0aquWxWNq0KA12PrsK4T30VCdID1cUL48dZ/rklE/sMOXqGzkqa/gKtjFHqcMr9rV4+nyLxkB9obvwUpkS3M787vt0Nt8sjIiwlAVrazSTc9lz4E1RkAmm9R/ktSgz0EEUgTd8oUi87GkHwuBHGedSzaM3feGLYsXLxfDopUxemKGAHfYx1bSzIWK/T093N0YYP7GKbcXEuGnhG3ktVQleQSG1Pp63kt8/z3jLOv9upBHUf1SGpqbxmjWa0GZZpyVUq23hpaTymuRYaEtVzVer0QozgtQaWrZQSM1SqjNoImFmoFqrtxIIqNkqTbYqJioVgHJWWF+UqVxdVFRSGLtQcALu4+0qRSKlrt4+8BMWnVzFFcrSCza3HmysS/jFKHVdpvD5n2ls+irBphHLbIp4bt73dNRdf8T/KDr4Gb2x9JC3YK93icuGMpeHPi0nRJ0nEI+mRV2ZY5ndIvBHdkgCk63jhHBHPIvDpTISwtG5TI4VYTL64xjC32hCCjzWXA8sM3MW897uKcjpStmd8pWaDtLfFMfeXAKrgYFScaidppBTk0NDeSuFwk4NDaPSotnyeR24Nq+gqDi/MF8jqBorLoojMTWOVVysqsShb2CxNzA4LOZPOf4n+vW5ER1f4wV/YH3FfJb/ZfWX4N0fri1L4jcqULwWnoKacgnKjXyRgc5A9TQvWNDg2Zem7xhTFEXm+Gbzx24qYES1TiJdTfacKJjIJ5cvKQc+HGa1yeX0x7pGUPeT0YVezanQphPTCT2nE4DbpVcmr0i3DT8YBnzvLOuL+uycpOQSzU5GFMy6Y72o96mkB1UEBlYE0StpX3Zag+i0P7MS8NcMPRi6/77JBnzb8IFJQ/GG73MCBNg2it7wfpPCLHD7yonJE9Ir7VdZ1/egD6x5qlftVnkhznhUumRY8uUkY+twOOIsqARZBcCZ91UiZEcCVt/BraOpY3DSkdAJeq5ODz49dGJuPJNpFomYpngWl6dnsYwRIpZZz+SmIKGhoVCkP/MSZy6amlod1+tZvHUmURCBacMgskDU//33Jj/0MrdXZS4bLgMsvwqKyX6eD63OZ3bCJRLpMoFwWSy+9ILMAvRkehWjYvoxGFVgUZvpsdmOMfBzSodE02lzSuvYNuhocjaU/HoD6HGUbwJJZNpeSsAWGpkU+A1ZjvjkecDf3x2JcG9Tp7bQjGpuT5aDWvw9/FV+e2He9f52F1W0UYAagvwA9e5dbAdyqQnkVOf05oAo9a7fhB5eHd6YnwJUZ+Yx1O98CAHBUrD4HUILQWjm/vNClS5fHuNPQRRnXj7TjGYbV4BclX2bKXkbqL+P2uI/7w7v90t1UUqtIvQwbR7m7VycAhRSi5CGmoC6H+tAqRy9RuXgxwPQrbw3dPobHu8lnXkXDCXhd+GJU3j8FHEXv4/7VnccxuEP1/8WQNpsbjiS3wB+TcmXaFPanLKqdkvtaO5OyXv+g1oLZvWZr2FwCzwVFi0PD3DTwOH5rskwsRzkFKX3pgO14aTgOYTFwnzqz9LvIZjJAfjdoM2O+5xE+hyHm7wsnvx9tZQFylIKxjapo7GsIeerGCD9c7Lx5C75a6Crpqu6pb+mf/kf59U1q5e0cQM1A8DVDFwAYGECsINRobdh/XGXHqPY0o1i8BbplvZ+j550FcQ5O3EB+LS/F+wuUf59tbgTj4i+XnMsgAvV+vaxMTyM3qaMiTV2sInX22WUA0Aki4GUR308NYm2rUC7/UCRMM0/zQazE8UMiHhofoRZgp50+QpAbXCawwJhan6+ZsCJC0pfJpTlCZ8a0dfQrIWYDaAL6oNF6zS9yw4vkKs4gZB6jcMFgFZPUjQOqS9BT7p8BaA2JHBYIPUah1vCvGj1pF7jkHqNk1e138R2D8BHa+qBWX9vJwa1ows77eTOShMTSdU0PqFZC40zgB9JLVDYcZfZZWUqaXpldCcsaaHRBCjgzYZ26dIDv/XHYEwsD1r36f2/TVqtyyefkxP2Adv+XoDCGs/eWr1T/LG7D6Cwq8niFURv8t7G3iZiJvlvlYHAEvoFMVYCqJePZoBWXZfeyZumkiDwKa4lXfkyEJnmABCfphJu5Vr2vEj0pHF/h6MMEPom9B1o7jcXdn0ZYHj4Sx3RhZKmV51upMbtjTHAI85FCTiuGaCzgGayG11BJ9kMiuCKaElXPgGROQ4AwTU5LSuYkCYNwREnePIKojf52VmLQaXZyO1t3KDWl/JOOrmjuz2MQSbgvQ2aFhp1AzwI0yfvqEt+RG8m0ZM9rQlxudC0uR2Ah1+wTHnWj2xQaOFow9gzCtRQOJSRI/pR6/RrAL6ROwyeAJkT2lPtmfZce6G91F5pr7U3gbdvj7enqe/Z3ciDelZFQEl7sdPnVktkAzOR5zpV1/VbwOQLiGq1VMgjqAUNi5GkPxKDDWoXE4KmI0RNTygbTHwnAZqZ0Ki9y/tADUXnFth9/lI7GSYCTs12c6gBoL3o7hJqm59t3d/bEO3uZeYQcPQd3cfObcN9tfgRrW9UYhPp9vnKVkPCKibmfHiwSM9+O89kpb6jt4xnpWLmHH2ozhAGdlQUnBoMeVJvu3l0MLBzY9Ze0IXIgiCgpGVv7J4fbYi0XKeHrPYq30o7sm8ZC2QNs4Pop3rZYWBvOgzs8BJwR7XKpR3YeetaqQGvDa8FiHswGYA/7crZ124+MT54/GSiGWAkk2STXJJHCkgp6dCq3/7drgPW6J6OIz+2/Xje0cqG0x3jvtodv/r6LdgRj+afTxlAuwkYH1jmD+84Y9Un23wB2vz2f9pX6PnBEUt4vommZwOLAm3IRdUcLjOW6gY03qXH0Xcl+TOncqOL/9nLTYNYg3WijzpaUbcGu7jk3Cq1APJs04mL4g5pC1gFc2lkbjg+HX+y91FkftF1xMLOKTXaWn7YWvxLGcufdH3PV4pL6jyang0sCtSQ5KJqWI/cSuxVk2vIa2BhEebW2skEM18obxoy8CMP20w9UM8/Yq7/DD+voN+sJMxKpJ4ypKw9retq9Y5UB2pQLQcaB7Ul5QKY1ZVE34XcAKtq5UK/W0mYlUi7oYHaqWn1QN4hTLWobwGZUDJxIGd8cuYJkB2F/3atnrfz7vh7t5tYoHfh7AX8r8zSiUD/6dQEUKcXWOJmX3KftcYl1Q+tWWsmzQyqo6aSaiV2SSWTArnWra3XO4gT1RRA0zsDP/Jwsfk+EaQGd/gOGtRjJSevyqPZ2Sa1OQVWNDHTo09MbnLwQazNBBXx2aoLi9JNmUMejN3EDGJEX8ZKYhTMyI2g4AEhQ2zoCH/wpCtNkDvrrTpA+5OhZTBak/TMiNKm/Av0kn15BCyJji4WRQxHdLJjMtZWjeI2dAdeDLe3ysosIi+DqTOmM3GalsqzeAtHriow427PzNzr8/29GhJ6Imk3wtK1kr3abkaCn+hdy7ZtB20qxzu4P3737juW1Rddv6Nu0bFwsVqHZuejeqazmTRXeXW+yf0SS6XmbCW5VrpBUPupAeoKBtZz/+kQXeupVxeWkY6f6F3r8fFQNK0XDrSfNvXeOxk62xIY7o/f4UIMGDaU9rx2dgOglxxJ0Gesrpvu6Y38ZgNfPDrWI18sbq5he6Lo2mD4uQ60YN3iNBMf/9l1zrH+wc9dnElzTUWl+E/e0bRSHcgrznpLYLgQg2fW6tK5p3G0LYtvCuCAqvFJrjHVlbgdIWPqXEI+jrQFx0vOBRgBvn+rptQC0TfBMuo1gHd/h/WAT1aZ9vPJx8EfTF48wFAEIOB/5bXvbAT/+0Fl/v0zSG6NFkvzmi9PcGnvrC5grUsQ002AtVX6v2w6KECrIs11jgIiSVT8PMHOeGRuHPwJ/8o9Vcypr8cdO4OWdkQL+BiNQx8cVL1N3URBMW7890/mLlyqHrrJSaZL1Mf5sjYhnU+ZhhyYenxG2YmhHHDB9t9d1CESKgmVOMJXlRJktQoVcjIKXUfIPUxC+FhgOYqLzBPwX/Euw7GJvamuk+JZStFs11KCA591dfhjdBJVcECF3kwkVJn2ThLy+s4O556u7cQdqWi+d2b+p3AaOMf2DHR1joV1aU6W4JY9KH2eEV+hz2cwVTB/kjT/MoOqUhHUGPRVg1uth5OQVsqsfa/8FqaDy7FBmmHK2AdHY2+sUwbssmU8u5EsnKHEXGOwDLsrKcpPWznYfWikiUJ1SQOAFlcrPBeZhQrlleuqZksyMaGjjPO7B36REpTmRnMsrbt4ZuPcOye+Yj/wLJBzCc5zYNOwNJajiNc20+AGgrvY1GF1WK9YEYBV4Atywo5GXcrkodlamd8J9CVnsBz09bg+0k8sKzcUbQnoERvgR+2odEw/EQHWBKuSnMF1fXMaF652Kflk6lu+a6UTC5y5s1gZkCczCJqfGa0V17KQrK404Bh8gDqF8PN4Y7w7fgEfhXdUDwLvsaN9+h5gatXzhCfiA2vtSH7vor7FSHvwquzcQu8b8Sb4yMqn/PDLlTvW49fxJZmjysLAhZvis7gQr8Ztna58InSM451wAnksbCQvAQhyK0UYBXgIqSBzQTXnGigIjDIWBQdCAE86m7oRZ303IbGwmxKqVyWt6+bxlC2Yqin8QggwmoW6PZBzFWo00XcUDhGwtW9Uqli6EmoO6YrkyyRXw6FcumilimQxy5YvVx6HWKVKOFTIVq6c6cA0yJOPNF2pCvk0Fc9nsb/y2DeO0CiGhNAOJ3z9c1Uqkq5c34wX0md/mVrlrV4Wz2GHhChvTDa8jdBfU0sVyJYpZSQqOSRLu0nhaZY0RFkyVxAcnCtfNbVSBlZmkKlgTbupfNlxSmPrOw/eE7jg/qRyie4xVRfxhEY+NQsXTv2ERE2U+QQjTXUiTH804aZcTZjx9kINBEP0wWBdVpBuVR+oJRig8fw5PD9uGvRVez7qftDiFdR5BLWeQuNBzjWodsNe2ap4D0eJGx+tJX7A+ZvL8kh2dRQbq2qebBXz5EXSIvHOfePGzmXcty7rkYWaFbVSV/P6bl1fS5xXHTbuYXeNW9hNozvJG2u9IRk87Coq2rReZVweb7pA0TjQ1ySXXLfoA1yewWUeSdqqtAhvRMC2scwYt62xHnHVJCqpac53uZ4lO48CteZNw2W3gwdperPNUdkVni3UP06w+0DkHNIqfiph8ikjb+fpiSy6THzYMeEz1Gs3SyaPWH5RYJ9VlCWuaQ8cQXpBVvQB/Pi90cDkIfwKY4uCHzZumIkr8b4YvxMkZsIwYzHAcQcAAAA=";var ai=Xh(),Ma=document.createElement("canvas"),xg=Ma.getContext("2d"),Sa=document.createElement("canvas"),yg=Sa.getContext("2d"),wa=document.createElement("canvas"),ln=wa.getContext("2d"),ze=0,ke=0,Pn=1;ri.forEach((n,t)=>n.end=n.end||(ri[t+1]?ri[t+1].at:ic));var vf=(n,t,e,i,s,r=1.03)=>{for(let a=0;a<s;a++){n.globalAlpha=1/(a+1);let o=a/(s-1)-.5;n.drawImage(t,-(r-1)/2*ze+e*o*Pn,-(r-1)/2*ke+i*o*Pn,ze*r,ke*r)}n.globalAlpha=1},xf={day:["rgba(255,240,200,.05)","rgba(28,24,80,.24)"],rain:["rgba(235,232,225,.04)","rgba(26,22,50,.26)"],dusk:["rgba(255,235,200,.04)","rgba(30,24,54,.26)"],gold:["rgba(255,226,180,.03)","rgba(48,22,56,.28)"]};function bg(n){n=ge(n,0,ic-1e-4);let t=ri.findLast(f=>n>=f.at-1e-6),e=n-t.at,i=yg;i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation="source-over",i.filter="none",i.fillStyle="#10101c",i.fillRect(0,0,ze,ke);let s=t.shake?t.shake(e):0,r=s*(Math.sin(n*91)+Math.sin(n*57+1))*.5,a=s*(Math.sin(n*77+2)+Math.sin(n*49))*.5;if(An.m=t.w=="day"?1.35:1.9,t.env){let f=t.env(e);t.pre?t.pre(ai,e):ai.board(Bn.slice(0,4),null,"f4"),ai.set({w:t.w,t:n,...f}),ai.look(f.p,f.l,f.f,f.r||0);let u=ai.render(),d=(t.bb?t.bb(e):0)*Pn,m=t.smear?t.smear(e):[0,0];if(Math.abs(m[0])+Math.abs(m[1])>6)vf(i,u,m[0]*2,m[1]*2,22,1.12);else{let _=1+d*.006+Math.abs(s)*.0016;i.filter=d>.2?`blur(${d}px)`:"none",i.drawImage(u,-(_-1)/2*ze+r*Pn,-(_-1)/2*ke+a*Pn,ze*_,ke*_),i.filter="none"}t.dim&&(i.fillStyle=`rgba(14,14,44,${t.dim})`,i.fillRect(0,0,ze,ke))}if(i.save(),i.scale(Pn,Pn),i.translate(r,a),t.shafts){i.save(),i.globalCompositeOperation="screen";for(let f=0;f<4;f++){let u=-300+f*520+40*Math.sin(n*.4+f),d=90+120*tt(f,3),m=i.createLinearGradient(u,0,u+500,1e3);m.addColorStop(0,`rgba(255,250,225,${.24*t.shafts})`),m.addColorStop(.8,"rgba(255,250,225,0)"),i.fillStyle=m,i.beginPath(),i.moveTo(u,-20),i.lineTo(u+d,-20),i.lineTo(u+d*2.6+700,1100),i.lineTo(u+520,1100),i.fill()}i.restore()}if(t.top){let f=i.createRadialGradient(1050,-160,60,1050,-160,1150);f.addColorStop(0,`rgba(255,250,228,${.95*t.top})`),f.addColorStop(.45,`rgba(255,250,232,${.42*t.top})`),f.addColorStop(1,"rgba(255,250,232,0)"),i.fillStyle=f,i.fillRect(-60,-60,2040,1200)}if(t.go(i,e,n,ai),t.drops)for(let f=0;f<t.drops;f++){let u=tt(f,t.at)*1920,d=(tt(f,t.at+1)*1080+e*430*(.6+tt(f,4)*.7))%1120-20,m=2.4+tt(f,5)*7;Zt(i,{p:Z([[u,d-m*2,1],[u+m*.8,d+m*.2],[u,d+m],[u-m*.8,d+m*.2]]),f:"#f3f2f8",s:"#aaa6ca",sw:m*.5,lw:1.7})}if(i.restore(),t.fg){ln.setTransform(1,0,0,1,0,0),ln.clearRect(0,0,ze,ke),ln.save(),ln.scale(Pn,Pn),ln.translate(r*1.5,a*1.5),t.fg(ln,e,n,ai),ln.restore();let f=(t.fgb||0)*Pn;i.filter=f>.2?`blur(${f}px)`:"none",i.drawImage(wa,0,0),i.filter="none"}let o=xg;o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.globalAlpha=1;let l=t.after&&t.after(e);if(l?vf(o,Sa,l[0],l[1],l[2]*2,1.08):o.drawImage(Sa,0,0),!t.flash){let f=xf[t.w]||xf.day;o.globalCompositeOperation="soft-light",o.fillStyle=f[0].replace(/[\d.]+\)$/,d=>parseFloat(d)*4+")"),o.fillRect(0,0,ze,ke),o.globalCompositeOperation="multiply";let u=o.createRadialGradient(ze/2,ke*.48,ke*.52,ze/2,ke/2,ke*1.08);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(1,f[1]),o.fillStyle=u,o.fillRect(0,0,ze,ke),o.globalCompositeOperation="source-over"}let c=gf[t.n];if(c){let f=Math.max(c[1],c[2],c[3]);ln.setTransform(1,0,0,1,0,0),ln.globalCompositeOperation="copy",ln.filter=`saturate(${c[0]}) brightness(${f})`,ln.drawImage(Ma,0,0),ln.filter="none",ln.globalCompositeOperation="source-over",o.globalCompositeOperation="copy",o.drawImage(wa,0,0),o.globalCompositeOperation="multiply",o.fillStyle=`rgb(${c[1]/f*255|0},${c[2]/f*255|0},${c[3]/f*255|0})`,o.fillRect(0,0,ze,ke),o.globalCompositeOperation="source-over"}let h=t.wash?t.wash(e):0;return h>0&&(o.fillStyle=`rgba(255,250,228,${h})`,o.fillRect(0,0,ze,ke)),Ma}window.film={frames:1812,info:()=>ri.map((n,t)=>[t,n.n,n.at,+(n.end-n.at).toFixed(3)]),size(n,t){ze=Math.round(n*t/2)*2,ke=Math.round(ze*9/32)*2,Pn=ze/1920;for(let e of[Ma,Sa,wa])e.width=ze,e.height=ke;ai.size(ze,ke)},draw:bg};window.ready=(async()=>{let n=new FontFace("Montserrat",`url(${_f})`,{weight:"800"});await n.load(),document.fonts.add(n),ai.crowdSprites(df)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
