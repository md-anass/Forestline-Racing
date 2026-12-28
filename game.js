(()=>{var kh="170";var yp=0,Nu=1,_p=2;var Zf=1,Bh=2,Hi=3,ls=0,on=1,me=2,di=0,fr=1,hs=2,zu=3,us=4,Mp=5,Cs=100,bp=101,wp=102,Ep=103,Sp=104,Tp=200,Ap=201,Rp=202,Cp=203,xl=204,vl=205,Ip=206,Pp=207,Lp=208,Dp=209,Up=210,Np=211,zp=212,Fp=213,kp=214,yl=0,_l=1,Ml=2,gr=3,bl=4,wl=5,El=6,Sl=7,Oh=0,Bp=1,Op=2,pi=0,Hp=1,Vp=2,Gp=3,Wp=4,Xp=5,qp=6,Yp=7;var Kf=300,xr=301,vr=302,oa=303,Tl=304,Qo=306,mn=1e3,kn=1001,Al=1002,Bn=1003,$p=1004;var Ba=1005;var ze=1006,zc=1007;var an=1008;var ii=1009,Jf=1010,jf=1011,ca=1012,Hh=1013,Xi=1014,Mn=1015,ke=1016,Vh=1017,Gh=1018,yr=1020,Qf=35902,td=1021,ed=1022,pn=1023,nd=1024,id=1025,dr=1026,_r=1027,Wh=1028,Xh=1029,sd=1030,qh=1031;var Yh=1033,go=33776,xo=33777,vo=33778,yo=33779,Rl=35840,Cl=35841,Il=35842,Pl=35843,Ll=36196,Dl=37492,Ul=37496,Nl=37808,zl=37809,Fl=37810,kl=37811,Bl=37812,Ol=37813,Hl=37814,Vl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,$l=37821,_o=36492,Zl=36494,Kl=36495,rd=36283,Jl=36284,jl=36285,Ql=36286;var Mo=2300,th=2301,Fc=2302,Fu=2400,ku=2401,Bu=2402;var Zp=3200,Kp=3201;var $h=0,Jp=1,cs="",Se="srgb",yi="srgb-linear",tc="linear",Re="srgb";var Zs=7680;var Ou=519,jp=512,Qp=513,t0=514,ad=515,e0=516,n0=517,i0=518,s0=519,Hu=35044,ec=35048;var Vu="300 es",Gi=2e3,bo=2001,fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,wo=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function r0(i,t){return(i%t+t)%t}function Bc(i,t,e){return(1-e)*i+e*t}function Yr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],x=s[6],y=s[1],_=s[4],M=s[7],w=s[2],E=s[5],S=s[8];return r[0]=a*v+o*y+c*w,r[3]=a*m+o*_+c*E,r[6]=a*x+o*M+c*S,r[1]=l*v+h*y+u*w,r[4]=l*m+h*_+u*E,r[7]=l*x+h*M+u*S,r[2]=f*v+d*y+p*w,r[5]=f*m+d*_+p*E,r[8]=f*x+d*M+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Oc.makeScale(t,e)),this}rotate(t){return this.premultiply(Oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new he;function od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function a0(){let i=Eo("canvas");return i.style.display="block",i}var Gu={};function ea(i){i in Gu||(Gu[i]=!0,console.warn(i))}function o0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function c0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function l0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cs?tc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wu=[.64,.33,.3,.6,.15,.06],Xu=[.2126,.7152,.0722],qu=[.3127,.329],Yu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[yi]:{primaries:Wu,whitePoint:qu,transfer:tc,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:Xu,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:Wu,whitePoint:qu,transfer:Re,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:Xu,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});var Ks,eh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ks===void 0&&(Ks=Eo("canvas")),Ks.width=t.width,Ks.height=t.height;let n=Ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},h0=0,So=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u0=0,cn=class i extends fs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=ze,a=an,o=pn,c=ii,l=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Rr(),this.name="",this.source=new So(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mn:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mn:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Kf;cn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],m=c[6],x=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(d+1)/2,w=(x+1)/2,E=(h+f)/4,S=(u+v)/4,A=(p+m)/4;return _>M&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=S/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=S/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new So(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends nh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},To=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Te=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let m=1-o,x=c*f+l*d+h*p+u*v,y=x>=0?1:-1,_=1-x*x;if(_>Number.EPSILON){let w=Math.sqrt(_),E=Math.atan2(w,x*y);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}let M=o*y;if(c=c*m+f*M,l=l*m+d*M,h=h*m+p*M,u=u*m+v*M,m===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new U,Zu=new Te,qi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Ha.subVectors(this.max,$r),Js.subVectors(t.a,$r),js.subVectors(t.b,$r),Qs.subVectors(t.c,$r),ns.subVectors(js,Js),is.subVectors(Qs,js),bs.subVectors(Js,Qs);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-bs.z,bs.y,ns.z,0,-ns.x,is.z,0,-is.x,bs.z,0,-bs.x,-ns.y,ns.x,0,-is.y,is.x,0,-bs.y,bs.x,0];return!Gc(e,Js,js,Qs,Ha)||(e=[1,0,0,0,1,0,0,0,1],!Gc(e,Js,js,Qs,Ha))?!1:(Va.crossVectors(ns,is),e=[Va.x,Va.y,Va.z],Gc(e,Js,js,Qs,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ni=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Oa=new qi,Js=new U,js=new U,Qs=new U,ns=new U,is=new U,bs=new U,$r=new U,Ha=new U,Va=new U,ws=new U;function Gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),l=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var f0=new qi,Zr=new U,Wc=new U,Wn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):f0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Wc)),this.expandByPoint(Zr.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new U,Xc=new U,Ga=new U,ss=new U,qc=new U,Wa=new U,Yc=new U,la=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xc.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),o=ss.dot(this.direction),c=-ss.dot(Ga),l=ss.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xc).addScaledVector(Ga,f),d}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){qc.subVectors(e,t),Wa.subVectors(n,t),Yc.crossVectors(qc,Wa);let a=this.direction.dot(Yc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ss.subVectors(this.origin,t);let c=o*this.direction.dot(Wa.crossVectors(ss,Wa));if(c<0)return null;let l=o*this.direction.dot(qc.cross(ss));if(l<0||c+l>a)return null;let h=-o*ss.dot(Yc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,v,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d0,t,p0)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),rs.crossVectors(n,zn),rs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),rs.crossVectors(n,zn)),rs.normalize(),Xa.crossVectors(zn,rs),s[0]=rs.x,s[4]=Xa.x,s[8]=zn.x,s[1]=rs.y,s[5]=Xa.y,s[9]=zn.y,s[2]=rs.z,s[6]=Xa.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],x=n[14],y=n[3],_=n[7],M=n[11],w=n[15],E=s[0],S=s[4],A=s[8],T=s[12],b=s[1],R=s[5],D=s[9],N=s[13],B=s[2],G=s[6],H=s[10],$=s[14],V=s[3],ht=s[7],nt=s[11],X=s[15];return r[0]=a*E+o*b+c*B+l*V,r[4]=a*S+o*R+c*G+l*ht,r[8]=a*A+o*D+c*H+l*nt,r[12]=a*T+o*N+c*$+l*X,r[1]=h*E+u*b+f*B+d*V,r[5]=h*S+u*R+f*G+d*ht,r[9]=h*A+u*D+f*H+d*nt,r[13]=h*T+u*N+f*$+d*X,r[2]=p*E+v*b+m*B+x*V,r[6]=p*S+v*R+m*G+x*ht,r[10]=p*A+v*D+m*H+x*nt,r[14]=p*T+v*N+m*$+x*X,r[3]=y*E+_*b+M*B+w*V,r[7]=y*S+_*R+M*G+w*ht,r[11]=y*A+_*D+M*H+w*nt,r[15]=y*T+_*N+M*$+w*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],x=t[15];return p*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+v*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+x*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],x=t[15],y=u*m*l-v*f*l+v*c*d-o*m*d-u*c*x+o*f*x,_=p*f*l-h*m*l-p*c*d+a*m*d+h*c*x-a*f*x,M=h*v*l-p*u*l+p*o*d-a*v*d-h*o*x+a*u*x,w=p*u*c-h*v*c-p*o*f+a*v*f+h*o*m-a*u*m,E=e*y+n*_+s*M+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=y*S,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*x-n*f*x)*S,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*x+n*c*x)*S,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*S,t[4]=_*S,t[5]=(h*m*r-p*f*r+p*s*d-e*m*d-h*s*x+e*f*x)*S,t[6]=(p*c*r-a*m*r-p*s*l+e*m*l+a*s*x-e*c*x)*S,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*S,t[8]=M*S,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*x-e*u*x)*S,t[10]=(a*v*r-p*o*r+p*n*l-e*v*l-a*n*x+e*o*x)*S,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*S,t[12]=w*S,t[13]=(h*v*s-p*u*s+p*n*f-e*v*f-h*n*m+e*u*m)*S,t[14]=(p*o*s-a*v*s-p*n*c+e*v*c+a*n*m-e*o*m)*S,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,v=a*h,m=a*u,x=o*u,y=c*l,_=c*h,M=c*u,w=n.x,E=n.y,S=n.z;return s[0]=(1-(v+x))*w,s[1]=(d+M)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+x))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+_)*S,s[9]=(m-y)*S,s[10]=(1-(f+v))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),o=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let l=1/r,h=1/a,u=1/o;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Gi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(o===Gi)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===bo)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h,p,v;if(o===Gi)p=(a+r)*u,v=-2*u;else if(o===bo)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new U,ti=new Ht,d0=new U(0,0,0),p0=new U(1,1,1),rs=new U,Xa=new U,zn=new U,Ku=new Ht,Ju=new Te,Ge=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m0=0,ju=new U,er=new Te,Fi=new Ht,qa=new U,Kr=new U,g0=new U,x0=new Te,Qu=new U(1,0,0),tf=new U(0,1,0),ef=new U(0,0,1),nf={type:"added"},v0={type:"removed"},nr={type:"childadded",child:null},$c={type:"childremoved",child:null},ln=class i extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Ge,n=new Te,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new he}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qa.copy(t):qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Kr,qa,this.up):Fi.lookAt(qa,Kr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Fi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,g0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,x0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new U(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new U,ki=new U,Zc=new U,Bi=new U,ir=new U,sr=new U,sf=new U,Kc=new U,Jc=new U,jc=new U,Qc=new Me,tl=new Me,el=new Me,Is=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),ki.subVectors(n,e),Zc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(ki),c=ei.dot(Zc),l=ki.dot(ki),h=ki.dot(Zc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qc.setScalar(0),tl.setScalar(0),el.setScalar(0),Qc.fromBufferAttribute(t,e),tl.fromBufferAttribute(t,n),el.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(tl,r.y),a.addScaledVector(el,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),ki.subVectors(t,e),ei.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ei.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,n),sr.subVectors(r,n),Kc.subVectors(t,n);let c=ir.dot(Kc),l=sr.dot(Kc);if(c<=0&&l<=0)return e.copy(n);Jc.subVectors(t,s);let h=ir.dot(Jc),u=sr.dot(Jc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ir,a);jc.subVectors(t,r);let d=ir.dot(jc),p=sr.dot(jc);if(p>=0&&d<=p)return e.copy(r);let v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(sr,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return sf.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(sf,o);let x=1/(m+v+f);return a=v*x,o=f*x,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function nl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=r0(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nl(a,r,t+1/3),this.g=nl(a,r,t),this.b=nl(a,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return xe.fromWorkingColorSpace(_n.copy(this),t),Math.round(Ke(_n.r*255,0,255))*65536+Math.round(Ke(_n.g*255,0,255))*256+Math.round(Ke(_n.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Se){xe.fromWorkingColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Ya);let n=Bc(as.h,Ya.h,e),s=Bc(as.s,Ya.s,e),r=Bc(as.l,Ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Pt;Pt.NAMES=cd;var y0=0,mi=class extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Rr(),this.name="",this.blending=fr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=vl,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ge=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vi=_0();function _0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(l&8388608);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function M0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ke(i,-65504,65504),Vi.floatView[0]=i;let t=Vi.uint32View[0],e=t>>23&511;return Vi.baseTable[e]+((t&8388607)>>Vi.shiftTable[e])}function b0(i){let t=i>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[t]+(i&1023)]+Vi.exponentTable[t],Vi.floatView[0]}var Fs={toHalfFloat:M0,fromHalfFloat:b0},$e=new U,$a=new gt,te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=In(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hu&&(t.usage=this.usage),t}};var Ro=class extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Co=class extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}},w0=0,Gn=new Ht,il=new ln,rr=new U,Fn=new qi,Jr=new qi,sn=new U,oe=class i extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?Co:Ro)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Fn.min,Jr.min),Fn.expandByPoint(sn),sn.addVectors(Fn.max,Jr.max),Fn.expandByPoint(sn)):(Fn.expandByPoint(Jr.min),Fn.expandByPoint(Jr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)sn.fromBufferAttribute(o,l),c&&(rr.fromBufferAttribute(t,l),sn.add(rr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new te(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new U,c[A]=new U;let l=new U,h=new U,u=new U,f=new gt,d=new gt,p=new gt,v=new U,m=new U;function x(A,T,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),o[A].add(v),o[T].add(v),o[b].add(v),c[A].add(m),c[T].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,T=y.length;A<T;++A){let b=y[A],R=b.start,D=b.count;for(let N=R,B=R+D;N<B;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new U,M=new U,w=new U,E=new U;function S(A){w.fromBufferAttribute(s,A),E.copy(w);let T=o[A];_.copy(T),_.sub(w.multiplyScalar(w.dot(T))).normalize(),M.crossVectors(E,T);let R=M.dot(c[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,T=y.length;A<T;++A){let b=y[A],R=b.start,D=b.count;for(let N=R,B=R+D;N<B;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let x=0;x<h;x++)f[p++]=l[d++]}return new te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rf=new Ht,Es=new la,Za=new Wn,af=new U,Ka=new U,Ja=new U,ja=new U,sl=new U,Qa=new U,of=new U,to=new U,Xt=class extends ln{constructor(t=new oe,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(sl.fromBufferAttribute(u,t),a?Qa.addScaledVector(sl,h):Qa.addScaledVector(sl.sub(e),h))}e.add(Qa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Za.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Za,af)===null||Es.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(rf.copy(r).invert(),Es.copy(t.ray).applyMatrix4(rf),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=_;M<w;M+=3){let E=o.getX(M),S=o.getX(M+1),A=o.getX(M+2);s=eo(this,x,t,n,l,h,u,E,S,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let y=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=eo(this,a,t,n,l,h,u,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=_;M<w;M+=3){let E=M,S=M+1,A=M+2;s=eo(this,x,t,n,l,h,u,E,S,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let y=m,_=m+1,M=m+2;s=eo(this,a,t,n,l,h,u,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function E0(i,t,e,n,s,r,a,o){let c;if(t.side===on?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ls,o),c===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(to);return l<e.near||l>e.far?null:{distance:l,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ka),i.getVertexPosition(c,Ja),i.getVertexPosition(l,ja);let h=E0(i,t,e,n,Ka,Ja,ja,of);if(h){let u=new U;Is.getBarycoord(of,Ka,Ja,ja,u),s&&(h.uv=Is.getInterpolatedAttribute(s,o,c,l,u,new gt)),r&&(h.uv1=Is.getInterpolatedAttribute(r,o,c,l,u,new gt)),a&&(h.normal=Is.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Is.getNormal(Ka,Ja,ja,f.normal),h.face=f,h.barycoord=u}return h}var ee=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(v,m,x,y,_,M,w,E,S,A,T){let b=M/S,R=w/A,D=M/2,N=w/2,B=E/2,G=S+1,H=A+1,$=0,V=0,ht=new U;for(let nt=0;nt<H;nt++){let X=nt*R-N;for(let ft=0;ft<G;ft++){let Tt=ft*b-D;ht[v]=Tt*y,ht[m]=X*_,ht[x]=B,l.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[x]=E>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(ft/S),u.push(1-nt/A),$+=1}}for(let nt=0;nt<A;nt++)for(let X=0;X<S;X++){let ft=f+X+G*nt,Tt=f+X+G*(nt+1),K=f+(X+1)+G*(nt+1),at=f+(X+1)+G*nt;c.push(ft,Tt,at),c.push(Tt,K,at),V+=6}o.addGroup(d,V,T),d+=V,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function S0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var T0={clone:Mr,merge:Sn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=S0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},gi=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new U,cf=new gt,lf=new gt,rn=class extends gi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,cf,lf),e.subVectors(lf,cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ar=-90,or=1,ha=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new rn(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new rn(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new rn(ar,or,t,e);o.layers=this.layers,this.add(o);let c=new rn(ar,or,t,e);c.layers=this.layers,this.add(c);let l=new rn(ar,or,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Io=class extends cn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:xr,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:di});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===an&&(e.minFilter=ze),new ha(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},rl=new U,C0=new U,I0=new he,ni=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rl.subVectors(n,e).cross(C0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||I0.getNormalMatrix(t),s=this.coplanarPoint(rl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new Wn,no=new U,Ls=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],v=s[10],m=s[11],x=s[12],y=s[13],_=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,m-d,M-x).normalize(),n[1].setComponents(c+r,f+l,m+d,M+x).normalize(),n[2].setComponents(c+a,f+h,m+p,M+y).normalize(),n[3].setComponents(c-a,f-h,m-p,M-y).normalize(),n[4].setComponents(c-o,f-u,m-v,M-_).normalize(),e===Gi)n[5].setComponents(c+o,f+u,m+v,M+_).normalize();else if(e===bo)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function P0(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ce=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],v=[],m=[];for(let x=0;x<h;x++){let y=x*f-a;for(let _=0;_<l;_++){let M=_*u-r;p.push(M,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<o;y++){let _=y+l*x,M=y+l*(x+1),w=y+1+l*(x+1),E=y+1+l*x;d.push(_,M,E),d.push(M,w,E)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:U0,alphamap_pars_fragment:N0,alphatest_fragment:z0,alphatest_pars_fragment:F0,aomap_fragment:k0,aomap_pars_fragment:B0,batching_pars_vertex:O0,batching_vertex:H0,begin_vertex:V0,beginnormal_vertex:G0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:K0,color_fragment:J0,color_pars_fragment:j0,color_pars_vertex:Q0,color_vertex:tm,common:em,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:cm,colorspace_pars_fragment:lm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Em,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:xm,fog_pars_fragment:vm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:_m,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:bm,lights_pars_begin:wm,lights_toon_fragment:Sm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Im,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Fm,map_fragment:km,map_pars_fragment:Bm,map_particle_fragment:Om,map_particle_pars_fragment:Hm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:$m,normal_fragment_begin:Zm,normal_fragment_maps:Km,normal_pars_fragment:Jm,normal_pars_vertex:jm,normal_vertex:Qm,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:cg,dithering_fragment:lg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:xg,skinning_pars_vertex:vg,skinning_vertex:yg,skinnormal_vertex:_g,specularmap_fragment:Mg,specularmap_pars_fragment:bg,tonemapping_fragment:wg,tonemapping_pars_fragment:Eg,transmission_fragment:Sg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Ig,background_vert:Pg,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ug,cube_vert:Ng,cube_frag:zg,depth_vert:Fg,depth_frag:kg,distanceRGBA_vert:Bg,distanceRGBA_frag:Og,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:$g,meshmatcap_vert:Zg,meshmatcap_frag:Kg,meshnormal_vert:Jg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:cx,sprite_vert:lx,sprite_frag:hx},Ut={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},fi={basic:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Sn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Sn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Sn([Ut.points,Ut.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Sn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Sn([Ut.common,Ut.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Sn([Ut.sprite,Ut.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Sn([Ut.common,Ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Sn([Ut.lights,Ut.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};fi.physical={uniforms:Sn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var io={r:0,b:0,g:0},Ts=new Ge,ux=new Ht;function fx(i,t,e,n,s,r,a){let o=new Pt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,M=p(y);M===null?x(o,c):M&&M.isColor&&(x(M,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===Qo)?(h===void 0&&(h=new Xt(new ee(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Mr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(_.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(Ts)),h.material.toneMapped=xe.getTransfer(M.colorSpace)!==Re,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Xt(new Ce(2,2),new We({name:"BackgroundMaterial",uniforms:Mr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(M.colorSpace)!==Re,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,_){y.getRGB(io,ld(i)),n.buffers.color.setClear(io.r,io.g,io.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,x(o,c)},render:v,addToRenderList:m}}function dx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,R,D,N,B){let G=!1,H=u(N,D,R);r!==H&&(r=H,l(r.object)),G=d(b,N,D,B),G&&p(b,N,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(b,R,D,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,R,D){let N=D.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let G=B[R.id];G===void 0&&(G={},B[R.id]=G);let H=G[N];return H===void 0&&(H=f(c()),G[N]=H),H}function f(b){let R=[],D=[],N=[];for(let B=0;B<e;B++)R[B]=0,D[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,R,D,N){let B=r.attributes,G=R.attributes,H=0,$=D.getAttributes();for(let V in $)if($[V].location>=0){let nt=B[V],X=G[V];if(X===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),nt===void 0||nt.attribute!==X||X&&nt.data!==X.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function p(b,R,D,N){let B={},G=R.attributes,H=0,$=D.getAttributes();for(let V in $)if($[V].location>=0){let nt=G[V];nt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor));let X={};X.attribute=nt,nt&&nt.data&&(X.data=nt.data),B[V]=X,H++}r.attributes=B,r.attributesNum=H,r.index=N}function v(){let b=r.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function m(b){x(b,0)}function x(b,R){let D=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;D[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),B[b]!==R&&(i.vertexAttribDivisor(b,R),B[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==b[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function _(b,R,D,N,B,G,H){H===!0?i.vertexAttribIPointer(b,R,D,B,G):i.vertexAttribPointer(b,R,D,N,B,G)}function M(b,R,D,N){v();let B=N.attributes,G=D.getAttributes(),H=R.defaultAttributeValues;for(let $ in G){let V=G[$];if(V.location>=0){let ht=B[$];if(ht===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),ht!==void 0){let nt=ht.normalized,X=ht.itemSize,ft=t.get(ht);if(ft===void 0)continue;let Tt=ft.buffer,K=ft.type,at=ft.bytesPerElement,bt=K===i.INT||K===i.UNSIGNED_INT||ht.gpuType===Hh;if(ht.isInterleavedBufferAttribute){let yt=ht.data,Ot=yt.stride,Gt=ht.offset;if(yt.isInstancedInterleavedBuffer){for(let zt=0;zt<V.locationSize;zt++)x(V.location+zt,yt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let zt=0;zt<V.locationSize;zt++)m(V.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let zt=0;zt<V.locationSize;zt++)_(V.location+zt,X/V.locationSize,K,nt,Ot*at,(Gt+X/V.locationSize*zt)*at,bt)}else{if(ht.isInstancedBufferAttribute){for(let yt=0;yt<V.locationSize;yt++)x(V.location+yt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let yt=0;yt<V.locationSize;yt++)m(V.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let yt=0;yt<V.locationSize;yt++)_(V.location+yt,X/V.locationSize,K,nt,X*at,X/V.locationSize*yt*at,bt)}}else if(H!==void 0){let nt=H[$];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}y()}function w(){A();for(let b in n){let R=n[b];for(let D in R){let N=R[D];for(let B in N)h(N[B].object),delete N[B];delete R[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let D in R){let N=R[D];for(let B in N)h(N[B].object),delete N[B];delete R[D]}delete n[b.id]}function S(b){for(let R in n){let D=n[R];if(D[b.id]===void 0)continue;let N=D[b.id];for(let B in N)h(N[B].object),delete N[B];delete D[b.id]}}function A(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function px(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==pn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let A=S===ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ii&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Mn&&!A)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:w,maxSamples:E}}function gx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,_=y*4,M=x.clippingState||null;c.value=M,M=h(p,f,_,d);for(let w=0;w!==_;++w)M[w]=e[w];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let x=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let _=0,M=d;_!==v;++_,M+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function xx(i){let t=new WeakMap;function e(a,o){return o===oa?a.mapping=xr:o===Tl&&(a.mapping=vr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===oa||o===Tl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new br(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var wr=class extends gi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hr=4,hf=[.125,.215,.35,.446,.526,.582],Ps=20,al=new wr,uf=new Pt,ol=null,cl=0,ll=0,hl=!1,Rs=(1+Math.sqrt(5))/2,cr=1/Rs,ff=[new U(-Rs,cr,0),new U(Rs,cr,0),new U(-cr,0,Rs),new U(cr,0,Rs),new U(0,Rs,-cr),new U(0,Rs,cr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ol=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ol,cl,ll),this._renderer.xr.enabled=hl,t.scissorTest=!1,so(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ol=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:ke,format:pn,colorSpace:yi,depthBuffer:!1},s=df(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vx(r)),this._blurMaterial=yx(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,al)}_sceneToCubeUV(t,e,n,s){let o=new rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(uf),h.toneMapping=pi,h.autoClear=!1;let d=new ge({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),p=new Xt(new ee,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(uf),v=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(o.up.set(0,c[x],0),o.lookAt(l[x],0,0)):y===1?(o.up.set(0,0,c[x]),o.lookAt(0,l[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,l[x]));let _=this._cubeSize;so(s,y*_,x>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xr||t.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;so(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,al)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ff[(s-r-1)%ff.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);let x=[],y=0;for(let S=0;S<Ps;++S){let A=S/v,T=Math.exp(-A*A/2);x.push(T),S===0?y+=T:S<m&&(y+=2*T)}for(let S=0;S<x.length;S++)x[S]=x[S]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=x,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let M=this._sizeLods[s],w=3*M*(s>_-hr?s-_+hr:0),E=4*(this._cubeSize-M);so(e,w,E,3*M,2*M),c.setRenderTarget(e),c.render(u,al)}};function vx(i){let t=[],e=[],n=[],s=i,r=i-hr+1+hf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-hr?c=hf[a-i+hr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,m=2,x=1,y=new Float32Array(v*p*d),_=new Float32Array(m*p*d),M=new Float32Array(x*p*d);for(let E=0;E<d;E++){let S=E%3*2/3-1,A=E>2?0:-1,T=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];y.set(T,v*p*E),_.set(f,m*p*E);let b=[E,E,E,E,E,E];M.set(b,x*p*E)}let w=new oe;w.setAttribute("position",new te(y,v)),w.setAttribute("uv",new te(_,m)),w.setAttribute("faceIndex",new te(M,x)),t.push(w),s>hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function df(i,t,e){let n=new Je(i,t,e);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yx(i,t,e){let n=new Float32Array(Ps),s=new U(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function pf(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function mf(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Zh(){return`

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
	`}function _x(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===oa||c===Tl,h=c===xr||c===vr;if(l||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ds(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ds(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Mx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ea("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bx(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let v=f.morphAttributes[p];for(let m=0,x=v.length;m<x;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let v=d[p];for(let m=0,x=v.length;m<x;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let _=0,M=y.length;_<M;_+=3){let w=y[_+0],E=y[_+1],S=y[_+2];f.push(w,E,E,S,S,w)}}else if(p!==void 0){let y=p.array;v=p.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let w=_+0,E=_+1,S=_+2;f.push(w,E,E,S,S,w)}}else return;let m=new(od(f)?Co:Ro)(f,1);m.version=v;let x=r.get(u);x&&t.remove(x),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function wx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x];e.update(m,n,1)}function u(f,d,p,v){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)l(f[x]/a,d[x],v[x]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let x=0;for(let y=0;y<p;y++)x+=d[y]*v[y];e.update(x,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sx(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let T=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let M=o.attributes.position.count*_,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*w*4*u),S=new To(E,M,w,u);S.type=Mn,S.needsUpdate=!0;let A=_*4;for(let b=0;b<u;b++){let R=m[b],D=x[b],N=y[b],B=M*w*4*b;for(let G=0;G<R.count;G++){let H=G*A;d===!0&&(s.fromBufferAttribute(R,G),E[B+H+0]=s.x,E[B+H+1]=s.y,E[B+H+2]=s.z,E[B+H+3]=0),p===!0&&(s.fromBufferAttribute(D,G),E[B+H+4]=s.x,E[B+H+5]=s.y,E[B+H+6]=s.z,E[B+H+7]=0),v===!0&&(s.fromBufferAttribute(N,G),E[B+H+8]=s.x,E[B+H+9]=s.y,E[B+H+10]=s.z,E[B+H+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new gt(M,w)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Er=class extends cn{constructor(t,e,n,s,r,a,o,c,l,h=dr){if(h!==dr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===dr&&(n=Xi),n===void 0&&h===_r&&(n=yr),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Bn,this.minFilter=c!==void 0?c:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ud=new cn,gf=new Er(1,1),fd=new To,dd=new ih,pd=new Io,xf=[],vf=[],yf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function Cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nc(i,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),Qe(e,n)}}function Lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),Qe(e,n)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),Qe(e,n)}}function Ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gf.compareFunction=ad,r=gf):r=ud,e.setTexture2D(t||r,s)}function Gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function Wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pd,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function qx(i){switch(i){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Ix;case 35674:return Px;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return zx;case 35669:case 35673:return Fx;case 5125:return kx;case 36294:return Bx;case 36295:return Ox;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function Yx(i,t){i.uniform1fv(this.addr,t)}function $x(i,t){let e=Cr(t,this.size,2);i.uniform2fv(this.addr,e)}function Zx(i,t){let e=Cr(t,this.size,3);i.uniform3fv(this.addr,e)}function Kx(i,t){let e=Cr(t,this.size,4);i.uniform4fv(this.addr,e)}function Jx(i,t){let e=Cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jx(i,t){let e=Cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qx(i,t){let e=Cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t1(i,t){i.uniform1iv(this.addr,t)}function e1(i,t){i.uniform2iv(this.addr,t)}function n1(i,t){i.uniform3iv(this.addr,t)}function i1(i,t){i.uniform4iv(this.addr,t)}function s1(i,t){i.uniform1uiv(this.addr,t)}function r1(i,t){i.uniform2uiv(this.addr,t)}function a1(i,t){i.uniform3uiv(this.addr,t)}function o1(i,t){i.uniform4uiv(this.addr,t)}function c1(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ud,r[a])}function l1(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function h1(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||pd,r[a])}function u1(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fd,r[a])}function f1(i){switch(i){case 5126:return Yx;case 35664:return $x;case 35665:return Zx;case 35666:return Kx;case 35674:return Jx;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}var sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qx(e.type)}},rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f1(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ul=/(\w+)(\])?(\[|\.)?/g;function bf(i,t){i.seq.push(t),i.map[t.id]=t}function d1(i,t,e){let n=i.name,s=n.length;for(ul.lastIndex=0;;){let r=ul.exec(n),a=ul.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bf(e,l===void 0?new sh(o,i,t):new rh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ah(o),bf(e,u)),e=u}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);d1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var p1=37297,m1=0;function g1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ef=new he;function x1(i){xe._getMatrix(Ef,xe.workingColorSpace,i);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case tc:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+g1(i.getShaderSource(t),a)}else return s}function v1(i,t){let e=x1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y1(i,t){let e;switch(t){case Hp:e="Linear";break;case Vp:e="Reinhard";break;case Gp:e="Cineon";break;case Wp:e="ACESFilmic";break;case qp:e="AgX";break;case Yp:e="Neutral";break;case Xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ro=new U;function _1(){xe.getLuminanceCoefficients(ro);let i=ro.x.toFixed(4),t=ro.y.toFixed(4),e=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function b1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function na(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(E1,T1)}var S1=new Map;function T1(i,t){let e=ae[t];if(e===void 0){let n=S1.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oh(e)}var A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(A1,R1)}function R1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function C1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function I1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case vr:t="ENVMAP_TYPE_CUBE";break;case Qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vr:t="ENVMAP_MODE_REFRACTION";break}return t}function L1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oh:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case Op:t="ENVMAP_BLENDING_ADD";break}return t}function D1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function U1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=C1(e),l=I1(e),h=P1(e),u=L1(e),f=D1(e),d=M1(e),p=b1(r),v=s.createProgram(),m,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(na).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(na).join(`
`),x.length>0&&(x+=`
`)):(m=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),x=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ae.tonemapping_pars_fragment:"",e.toneMapping!==pi?y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),_1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),a=oh(a),a=Tf(a,e),a=Af(a,e),o=oh(o),o=Tf(o,e),o=Af(o,e),a=Rf(a),o=Rf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=y+m+a,M=y+x+o,w=wf(s,s.VERTEX_SHADER,_),E=wf(s,s.FRAGMENT_SHADER,M);s.attachShader(v,w),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(w).trim(),B=s.getShaderInfoLog(E).trim(),G=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,E);else{let $=Sf(s,w,"vertex"),V=Sf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+$+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||B==="")&&(H=!1);H&&(R.diagnostics={runnable:G,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:B,prefix:x}})}s.deleteShader(w),s.deleteShader(E),A=new mr(s,v),T=w1(s,v)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,p1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}var N1=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lh(t),e.set(t,n)),n}},lh=class{constructor(t){this.id=N1++,this.code=t,this.usedTimes=0}};function z1(i,t,e,n,s,r,a){let o=new Ao,c=new ch,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,b,R,D,N){let B=D.fog,G=N.geometry,H=T.isMeshStandardMaterial?D.environment:null,$=(T.isMeshStandardMaterial?e:t).get(T.envMap||H),V=$&&$.mapping===Qo?$.image.height:null,ht=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,X=nt!==void 0?nt.length:0,ft=0;G.morphAttributes.position!==void 0&&(ft=1),G.morphAttributes.normal!==void 0&&(ft=2),G.morphAttributes.color!==void 0&&(ft=3);let Tt,K,at,bt;if(ht){let ue=fi[ht];Tt=ue.vertexShader,K=ue.fragmentShader}else Tt=T.vertexShader,K=T.fragmentShader,c.update(T),at=c.getVertexShaderID(T),bt=c.getFragmentShaderID(T);let yt=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),Gt=N.isInstancedMesh===!0,zt=N.isBatchedMesh===!0,Kt=!!T.map,rt=!!T.matcap,vt=!!$,F=!!T.aoMap,Bt=!!T.lightMap,_t=!!T.bumpMap,Ct=!!T.normalMap,Mt=!!T.displacementMap,Wt=!!T.emissiveMap,Rt=!!T.metalnessMap,P=!!T.roughnessMap,C=T.anisotropy>0,J=T.clearcoat>0,et=T.dispersion>0,mt=T.iridescence>0,it=T.sheen>0,Lt=T.transmission>0,wt=C&&!!T.anisotropyMap,L=J&&!!T.clearcoatMap,O=J&&!!T.clearcoatNormalMap,k=J&&!!T.clearcoatRoughnessMap,W=mt&&!!T.iridescenceMap,ct=mt&&!!T.iridescenceThicknessMap,xt=it&&!!T.sheenColorMap,dt=it&&!!T.sheenRoughnessMap,Dt=!!T.specularMap,Et=!!T.specularColorMap,ie=!!T.specularIntensityMap,z=Lt&&!!T.transmissionMap,lt=Lt&&!!T.thicknessMap,Z=!!T.gradientMap,st=!!T.alphaMap,It=T.alphaTest>0,St=!!T.alphaHash,Jt=!!T.extensions,_e=pi;T.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(_e=i.toneMapping);let He={shaderID:ht,shaderType:T.type,shaderName:T.name,vertexShader:Tt,fragmentShader:K,defines:T.defines,customVertexShaderID:at,customFragmentShaderID:bt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:zt,batchingColor:zt&&N._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&N.instanceColor!==null,instancingMorph:Gt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:yi,alphaToCoverage:!!T.alphaToCoverage,map:Kt,matcap:rt,envMap:vt,envMapMode:vt&&$.mapping,envMapCubeUVHeight:V,aoMap:F,lightMap:Bt,bumpMap:_t,normalMap:Ct,displacementMap:f&&Mt,emissiveMap:Wt,normalMapObjectSpace:Ct&&T.normalMapType===Jp,normalMapTangentSpace:Ct&&T.normalMapType===$h,metalnessMap:Rt,roughnessMap:P,anisotropy:C,anisotropyMap:wt,clearcoat:J,clearcoatMap:L,clearcoatNormalMap:O,clearcoatRoughnessMap:k,dispersion:et,iridescence:mt,iridescenceMap:W,iridescenceThicknessMap:ct,sheen:it,sheenColorMap:xt,sheenRoughnessMap:dt,specularMap:Dt,specularColorMap:Et,specularIntensityMap:ie,transmission:Lt,transmissionMap:z,thicknessMap:lt,gradientMap:Z,opaque:T.transparent===!1&&T.blending===fr&&T.alphaToCoverage===!1,alphaMap:st,alphaTest:It,alphaHash:St,combine:T.combine,mapUv:Kt&&v(T.map.channel),aoMapUv:F&&v(T.aoMap.channel),lightMapUv:Bt&&v(T.lightMap.channel),bumpMapUv:_t&&v(T.bumpMap.channel),normalMapUv:Ct&&v(T.normalMap.channel),displacementMapUv:Mt&&v(T.displacementMap.channel),emissiveMapUv:Wt&&v(T.emissiveMap.channel),metalnessMapUv:Rt&&v(T.metalnessMap.channel),roughnessMapUv:P&&v(T.roughnessMap.channel),anisotropyMapUv:wt&&v(T.anisotropyMap.channel),clearcoatMapUv:L&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:O&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:dt&&v(T.sheenRoughnessMap.channel),specularMapUv:Dt&&v(T.specularMap.channel),specularColorMapUv:Et&&v(T.specularColorMap.channel),specularIntensityMapUv:ie&&v(T.specularIntensityMap.channel),transmissionMapUv:z&&v(T.transmissionMap.channel),thicknessMapUv:lt&&v(T.thicknessMap.channel),alphaMapUv:st&&v(T.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ct||C),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Kt||st),fog:!!B,useFog:T.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Kt&&T.map.isVideoTexture===!0&&xe.getTransfer(T.map.colorSpace)===Re,decodeVideoTextureEmissive:Wt&&T.emissiveMap.isVideoTexture===!0&&xe.getTransfer(T.emissiveMap.colorSpace)===Re,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===me,flipSided:T.side===on,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Jt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&T.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function x(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)b.push(R),b.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(y(b,T),_(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function y(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function _(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){let b=p[T.type],R;if(b){let D=fi[b];R=T0.clone(D.uniforms)}else R=T.uniforms;return R}function w(T,b){let R;for(let D=0,N=h.length;D<N;D++){let B=h[D];if(B.cacheKey===b){R=B,++R.usedTimes;break}}return R===void 0&&(R=new U1(i,b,T,r),h.push(R)),R}function E(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function S(T){c.remove(T)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:A}}function F1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function If(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,p,v,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=d,x.groupOrder=p,x.renderOrder=u.renderOrder,x.z=v,x.group=m),t++,x}function o(u,f,d,p,v,m){let x=a(u,f,d,p,v,m);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function c(u,f,d,p,v,m){let x=a(u,f,d,p,v,m);d.transmission>0?n.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function l(u,f){e.length>1&&e.sort(u||k1),n.length>1&&n.sort(f||If),s.length>1&&s.sort(f||If)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function B1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pf,i.set(n,[a])):s>=r.length?(a=new Pf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function O1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Pt};break;case"SpotLight":e={position:new U,direction:new U,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function H1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V1=0;function G1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W1(i){let t=new O1,e=H1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Ht,a=new Ht;function o(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,v=0,m=0,x=0,y=0,_=0,M=0,w=0,E=0,S=0;l.sort(G1);for(let T=0,b=l.length;T<b;T++){let R=l[T],D=R.color,N=R.intensity,B=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],N);S++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,V=e.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=H,d++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(D).multiplyScalar(N),H.distance=B,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[v]=H;let $=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,$.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=$.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,M++}v++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(D).multiplyScalar(N),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=H,m++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let $=R.shadow,V=e.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=R.shadow.matrix,_++}n.point[p]=H,p++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(N),H.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[x]=H,x++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==x||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==M||A.numSpotMaps!==w||A.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,A.directionalLength=d,A.pointLength=p,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=x,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=M,A.numSpotMaps=w,A.numLightProbes=S,n.version=V1++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0,m=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Lf(i){let t=new W1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function X1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lf(i),t.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var hh=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uh=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`;function $1(i,t,e){let n=new Ls,s=new gt,r=new gt,a=new Me,o=new hh({depthPacking:Kp}),c=new uh,l={},h=e.maxTextureSize,u={[ls]:on,[on]:ls,[me]:me},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:q1,fragmentShader:Y1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new oe;p.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zf;let x=this.type;this.render=function(E,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(di),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=x!==Hi&&this.type===Hi,B=x===Hi&&this.type!==Hi;for(let G=0,H=E.length;G<H;G++){let $=E[G],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ht=V.getFrameExtents();if(s.multiply(ht),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,V.mapSize.y=r.y)),V.map===null||N===!0||B===!0){let X=this.type!==Hi?{minFilter:Bn,magFilter:Bn}:{};V.map!==null&&V.map.dispose(),V.map=new Je(s.x,s.y,X),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let nt=V.getViewportCount();for(let X=0;X<nt;X++){let ft=V.getViewport(X);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),D.viewport(a),V.updateMatrices($,X),n=V.getFrustum(),M(S,A,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Hi&&y(V,A),V.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(T,b,R)};function y(E,S){let A=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Je(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,A,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,A,d,v,null)}function _(E,S,A,T){let b=null,R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let D=b.uuid,N=S.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let G=B[N];G===void 0&&(G=b.clone(),B[N]=G,S.addEventListener("dispose",w)),b=G}if(b.visible=S.visible,b.wireframe=S.wireframe,T===Hi?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=A}return b}function M(E,S,A,T,b){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Hi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let N=t.update(E),B=E.material;if(Array.isArray(B)){let G=N.groups;for(let H=0,$=G.length;H<$;H++){let V=G[H],ht=B[V.materialIndex];if(ht&&ht.visible){let nt=_(E,ht,T,b);E.onBeforeShadow(i,E,S,A,N,nt,V),i.renderBufferDirect(A,null,N,nt,E,V),E.onAfterShadow(i,E,S,A,N,nt,V)}}}else if(B.visible){let G=_(E,B,T,b);E.onBeforeShadow(i,E,S,A,N,G,null),i.renderBufferDirect(A,null,N,G,E,null),E.onAfterShadow(i,E,S,A,N,G,null)}}let D=E.children;for(let N=0,B=D.length;N<B;N++)M(D[N],S,A,T,b)}function w(E){E.target.removeEventListener("dispose",w);for(let A in l){let T=l[A],b=E.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var Z1={[yl]:_l,[Ml]:El,[bl]:Sl,[gr]:wl,[_l]:yl,[El]:Ml,[Sl]:bl,[wl]:gr};function K1(i,t){function e(){let z=!1,lt=new Me,Z=null,st=new Me(0,0,0,0);return{setMask:function(It){Z!==It&&!z&&(i.colorMask(It,It,It,It),Z=It)},setLocked:function(It){z=It},setClear:function(It,St,Jt,_e,He){He===!0&&(It*=_e,St*=_e,Jt*=_e),lt.set(It,St,Jt,_e),st.equals(lt)===!1&&(i.clearColor(It,St,Jt,_e),st.copy(lt))},reset:function(){z=!1,Z=null,st.set(-1,0,0,0)}}}function n(){let z=!1,lt=!1,Z=null,st=null,It=null;return{setReversed:function(St){if(lt!==St){let Jt=t.get("EXT_clip_control");lt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let _e=It;It=null,this.setClear(_e)}lt=St},getReversed:function(){return lt},setTest:function(St){St?yt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(St){Z!==St&&!z&&(i.depthMask(St),Z=St)},setFunc:function(St){if(lt&&(St=Z1[St]),st!==St){switch(St){case yl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=St}},setLocked:function(St){z=St},setClear:function(St){It!==St&&(lt&&(St=1-St),i.clearDepth(St),It=St)},reset:function(){z=!1,Z=null,st=null,It=null,lt=!1}}}function s(){let z=!1,lt=null,Z=null,st=null,It=null,St=null,Jt=null,_e=null,He=null;return{setTest:function(ue){z||(ue?yt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(ue){lt!==ue&&!z&&(i.stencilMask(ue),lt=ue)},setFunc:function(ue,nn,dn){(Z!==ue||st!==nn||It!==dn)&&(i.stencilFunc(ue,nn,dn),Z=ue,st=nn,It=dn)},setOp:function(ue,nn,dn){(St!==ue||Jt!==nn||_e!==dn)&&(i.stencilOp(ue,nn,dn),St=ue,Jt=nn,_e=dn)},setLocked:function(ue){z=ue},setClear:function(ue){He!==ue&&(i.clearStencil(ue),He=ue)},reset:function(){z=!1,lt=null,Z=null,st=null,It=null,St=null,Jt=null,_e=null,He=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,x=null,y=null,_=null,M=null,w=null,E=null,S=new Pt(0,0,0),A=0,T=!1,b=null,R=null,D=null,N=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=$>=2);let ht=null,nt={},X=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),Tt=new Me().fromArray(X),K=new Me().fromArray(ft);function at(z,lt,Z,st){let It=new Uint8Array(4),St=i.createTexture();i.bindTexture(z,St),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<Z;Jt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(lt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return St}let bt={};bt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(gr),_t(!1),Ct(Nu),yt(i.CULL_FACE),F(di);function yt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ot(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Gt(z,lt){return u[z]!==lt?(i.bindFramebuffer(z,lt),u[z]=lt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function zt(z,lt){let Z=d,st=!1;if(z){Z=f.get(lt),Z===void 0&&(Z=[],f.set(lt,Z));let It=z.textures;if(Z.length!==It.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Jt=It.length;St<Jt;St++)Z[St]=i.COLOR_ATTACHMENT0+St;Z.length=It.length,st=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,st=!0);st&&i.drawBuffers(Z)}function Kt(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let rt={[Cs]:i.FUNC_ADD,[bp]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};rt[Ep]=i.MIN,rt[Sp]=i.MAX;let vt={[Tp]:i.ZERO,[Ap]:i.ONE,[Rp]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[Up]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Ip]:i.DST_ALPHA,[Cp]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[Dp]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Np]:i.CONSTANT_COLOR,[zp]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[kp]:i.ONE_MINUS_CONSTANT_ALPHA};function F(z,lt,Z,st,It,St,Jt,_e,He,ue){if(z===di){v===!0&&(Ot(i.BLEND),v=!1);return}if(v===!1&&(yt(i.BLEND),v=!0),z!==Mp){if(z!==m||ue!==T){if((x!==Cs||M!==Cs)&&(i.blendEquation(i.FUNC_ADD),x=Cs,M=Cs),ue)switch(z){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case us:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case us:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,w=null,E=null,S.set(0,0,0),A=0,m=z,T=ue}return}It=It||lt,St=St||Z,Jt=Jt||st,(lt!==x||It!==M)&&(i.blendEquationSeparate(rt[lt],rt[It]),x=lt,M=It),(Z!==y||st!==_||St!==w||Jt!==E)&&(i.blendFuncSeparate(vt[Z],vt[st],vt[St],vt[Jt]),y=Z,_=st,w=St,E=Jt),(_e.equals(S)===!1||He!==A)&&(i.blendColor(_e.r,_e.g,_e.b,He),S.copy(_e),A=He),m=z,T=!1}function Bt(z,lt){z.side===me?Ot(i.CULL_FACE):yt(i.CULL_FACE);let Z=z.side===on;lt&&(Z=!Z),_t(Z),z.blending===fr&&z.transparent===!1?F(di):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let st=z.stencilWrite;o.setTest(st),st&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Wt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function Ct(z){z!==yp?(yt(i.CULL_FACE),z!==R&&(z===Nu?i.cullFace(i.BACK):z===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),R=z}function Mt(z){z!==D&&(H&&i.lineWidth(z),D=z)}function Wt(z,lt,Z){z?(yt(i.POLYGON_OFFSET_FILL),(N!==lt||B!==Z)&&(i.polygonOffset(lt,Z),N=lt,B=Z)):Ot(i.POLYGON_OFFSET_FILL)}function Rt(z){z?yt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+G-1),ht!==z&&(i.activeTexture(z),ht=z)}function C(z,lt,Z){Z===void 0&&(ht===null?Z=i.TEXTURE0+G-1:Z=ht);let st=nt[Z];st===void 0&&(st={type:void 0,texture:void 0},nt[Z]=st),(st.type!==z||st.texture!==lt)&&(ht!==Z&&(i.activeTexture(Z),ht=Z),i.bindTexture(z,lt||bt[z]),st.type=z,st.texture=lt)}function J(){let z=nt[ht];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function L(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function k(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(z){Tt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Tt.copy(z))}function dt(z){K.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function Dt(z,lt){let Z=l.get(lt);Z===void 0&&(Z=new WeakMap,l.set(lt,Z));let st=Z.get(z);st===void 0&&(st=i.getUniformBlockIndex(lt,z.name),Z.set(z,st))}function Et(z,lt){let st=l.get(lt).get(z);c.get(lt)!==st&&(i.uniformBlockBinding(lt,st,z.__bindingPointIndex),c.set(lt,st))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,nt={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,x=null,y=null,_=null,M=null,w=null,E=null,S=new Pt(0,0,0),A=0,T=!1,b=null,R=null,D=null,N=null,B=null,Tt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ot,bindFramebuffer:Gt,drawBuffers:zt,useProgram:Kt,setBlending:F,setMaterial:Bt,setFlipSided:_t,setCullFace:Ct,setLineWidth:Mt,setPolygonOffset:Wt,setScissorTest:Rt,activeTexture:P,bindTexture:C,unbindTexture:J,compressedTexImage2D:et,compressedTexImage3D:mt,texImage2D:W,texImage3D:ct,updateUBOMapping:Dt,uniformBlockBinding:Et,texStorage2D:O,texStorage3D:k,texSubImage2D:it,texSubImage3D:Lt,compressedTexSubImage2D:wt,compressedTexSubImage3D:L,scissor:xt,viewport:dt,reset:ie}}function Df(i,t,e,n){let s=J1(n);switch(e){case td:return i*t;case nd:return i*t;case id:return i*t*2;case Wh:return i*t/s.components*s.byteLength;case Xh:return i*t/s.components*s.byteLength;case sd:return i*t*2/s.components*s.byteLength;case qh:return i*t*2/s.components*s.byteLength;case ed:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case Yh:return i*t*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(t,8)/4;case Rl:case Il:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _o:case Zl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rd:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(i){switch(i){case ii:case Jf:return{byteLength:1,components:1};case ca:case jf:case ke:return{byteLength:2,components:1};case Vh:case Gh:return{byteLength:2,components:4};case Xi:case Hh:case Mn:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function j1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,C){return d?new OffscreenCanvas(P,C):Eo("canvas")}function v(P,C,J){let et=1,mt=Rt(P);if((mt.width>J||mt.height>J)&&(et=J/Math.max(mt.width,mt.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let it=Math.floor(et*mt.width),Lt=Math.floor(et*mt.height);u===void 0&&(u=p(it,Lt));let wt=C?p(it,Lt):u;return wt.width=it,wt.height=Lt,wt.getContext("2d").drawImage(P,0,0,it,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+it+"x"+Lt+")."),wt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function m(P){return P.generateMipmaps}function x(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,C,J,et,mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let it=C;if(C===i.RED&&(J===i.FLOAT&&(it=i.R32F),J===i.HALF_FLOAT&&(it=i.R16F),J===i.UNSIGNED_BYTE&&(it=i.R8)),C===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.R8UI),J===i.UNSIGNED_SHORT&&(it=i.R16UI),J===i.UNSIGNED_INT&&(it=i.R32UI),J===i.BYTE&&(it=i.R8I),J===i.SHORT&&(it=i.R16I),J===i.INT&&(it=i.R32I)),C===i.RG&&(J===i.FLOAT&&(it=i.RG32F),J===i.HALF_FLOAT&&(it=i.RG16F),J===i.UNSIGNED_BYTE&&(it=i.RG8)),C===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RG8UI),J===i.UNSIGNED_SHORT&&(it=i.RG16UI),J===i.UNSIGNED_INT&&(it=i.RG32UI),J===i.BYTE&&(it=i.RG8I),J===i.SHORT&&(it=i.RG16I),J===i.INT&&(it=i.RG32I)),C===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RGB8UI),J===i.UNSIGNED_SHORT&&(it=i.RGB16UI),J===i.UNSIGNED_INT&&(it=i.RGB32UI),J===i.BYTE&&(it=i.RGB8I),J===i.SHORT&&(it=i.RGB16I),J===i.INT&&(it=i.RGB32I)),C===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),J===i.UNSIGNED_INT&&(it=i.RGBA32UI),J===i.BYTE&&(it=i.RGBA8I),J===i.SHORT&&(it=i.RGBA16I),J===i.INT&&(it=i.RGBA32I)),C===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),C===i.RGBA){let Lt=mt?tc:xe.getTransfer(et);J===i.FLOAT&&(it=i.RGBA32F),J===i.HALF_FLOAT&&(it=i.RGBA16F),J===i.UNSIGNED_BYTE&&(it=Lt===Re?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(P,C){let J;return P?C===null||C===Xi||C===yr?J=i.DEPTH24_STENCIL8:C===Mn?J=i.DEPTH32F_STENCIL8:C===ca&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Xi||C===yr?J=i.DEPTH_COMPONENT24:C===Mn?J=i.DEPTH_COMPONENT32F:C===ca&&(J=i.DEPTH_COMPONENT16),J}function w(P,C){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Bn&&P.minFilter!==ze?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function E(P){let C=P.target;C.removeEventListener("dispose",E),A(C),C.isVideoTexture&&h.delete(C)}function S(P){let C=P.target;C.removeEventListener("dispose",S),b(C)}function A(P){let C=n.get(P);if(C.__webglInit===void 0)return;let J=P.source,et=f.get(J);if(et){let mt=et[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&T(P),Object.keys(et).length===0&&f.delete(J)}n.remove(P)}function T(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let J=P.source,et=f.get(J);delete et[C.__cacheKey],a.memory.textures--}function b(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(C.__webglFramebuffer[et]))for(let mt=0;mt<C.__webglFramebuffer[et].length;mt++)i.deleteFramebuffer(C.__webglFramebuffer[et][mt]);else i.deleteFramebuffer(C.__webglFramebuffer[et]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[et])}else{if(Array.isArray(C.__webglFramebuffer))for(let et=0;et<C.__webglFramebuffer.length;et++)i.deleteFramebuffer(C.__webglFramebuffer[et]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let et=0;et<C.__webglColorRenderbuffer.length;et++)C.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[et]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let J=P.textures;for(let et=0,mt=J.length;et<mt;et++){let it=n.get(J[et]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(J[et])}n.remove(P)}let R=0;function D(){R=0}function N(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function B(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function G(P,C){let J=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){let et=P.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(J,P,C);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+C)}function H(P,C){let J=n.get(P);if(P.version>0&&J.__version!==P.version){K(J,P,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+C)}function $(P,C){let J=n.get(P);if(P.version>0&&J.__version!==P.version){K(J,P,C);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+C)}function V(P,C){let J=n.get(P);if(P.version>0&&J.__version!==P.version){at(J,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+C)}let ht={[mn]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},nt={[Bn]:i.NEAREST,[$p]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[zc]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},X={[jp]:i.NEVER,[s0]:i.ALWAYS,[Qp]:i.LESS,[ad]:i.LEQUAL,[t0]:i.EQUAL,[i0]:i.GEQUAL,[e0]:i.GREATER,[n0]:i.NOTEQUAL};function ft(P,C){if(C.type===Mn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ze||C.magFilter===zc||C.magFilter===Ba||C.magFilter===an||C.minFilter===ze||C.minFilter===zc||C.minFilter===Ba||C.minFilter===an)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ht[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ht[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ht[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,nt[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,nt[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,X[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Bn||C.minFilter!==Ba&&C.minFilter!==an||C.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Tt(P,C){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",E));let et=C.source,mt=f.get(et);mt===void 0&&(mt={},f.set(et,mt));let it=B(C);if(it!==P.__cacheKey){mt[it]===void 0&&(mt[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),mt[it].usedTimes++;let Lt=mt[P.__cacheKey];Lt!==void 0&&(mt[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&T(C)),P.__cacheKey=it,P.__webglTexture=mt[it].texture}return J}function K(P,C,J){let et=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(et=i.TEXTURE_3D);let mt=Tt(P,C),it=C.source;e.bindTexture(et,P.__webglTexture,i.TEXTURE0+J);let Lt=n.get(it);if(it.version!==Lt.__version||mt===!0){e.activeTexture(i.TEXTURE0+J);let wt=xe.getPrimaries(xe.workingColorSpace),L=C.colorSpace===cs?null:xe.getPrimaries(C.colorSpace),O=C.colorSpace===cs||wt===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let k=v(C.image,!1,s.maxTextureSize);k=Wt(C,k);let W=r.convert(C.format,C.colorSpace),ct=r.convert(C.type),xt=_(C.internalFormat,W,ct,C.colorSpace,C.isVideoTexture);ft(et,C);let dt,Dt=C.mipmaps,Et=C.isVideoTexture!==!0,ie=Lt.__version===void 0||mt===!0,z=it.dataReady,lt=w(C,k);if(C.isDepthTexture)xt=M(C.format===_r,C.type),ie&&(Et?e.texStorage2D(i.TEXTURE_2D,1,xt,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,xt,k.width,k.height,0,W,ct,null));else if(C.isDataTexture)if(Dt.length>0){Et&&ie&&e.texStorage2D(i.TEXTURE_2D,lt,xt,Dt[0].width,Dt[0].height);for(let Z=0,st=Dt.length;Z<st;Z++)dt=Dt[Z],Et?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,dt.width,dt.height,W,ct,dt.data):e.texImage2D(i.TEXTURE_2D,Z,xt,dt.width,dt.height,0,W,ct,dt.data);C.generateMipmaps=!1}else Et?(ie&&e.texStorage2D(i.TEXTURE_2D,lt,xt,k.width,k.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,k.width,k.height,W,ct,k.data)):e.texImage2D(i.TEXTURE_2D,0,xt,k.width,k.height,0,W,ct,k.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Et&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,xt,Dt[0].width,Dt[0].height,k.depth);for(let Z=0,st=Dt.length;Z<st;Z++)if(dt=Dt[Z],C.format!==pn)if(W!==null)if(Et){if(z)if(C.layerUpdates.size>0){let It=Df(dt.width,dt.height,C.format,C.type);for(let St of C.layerUpdates){let Jt=dt.data.subarray(St*It/dt.data.BYTES_PER_ELEMENT,(St+1)*It/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,St,dt.width,dt.height,1,W,Jt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,dt.width,dt.height,k.depth,W,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,xt,dt.width,dt.height,k.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,dt.width,dt.height,k.depth,W,ct,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,xt,dt.width,dt.height,k.depth,0,W,ct,dt.data)}else{Et&&ie&&e.texStorage2D(i.TEXTURE_2D,lt,xt,Dt[0].width,Dt[0].height);for(let Z=0,st=Dt.length;Z<st;Z++)dt=Dt[Z],C.format!==pn?W!==null?Et?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,dt.width,dt.height,W,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,xt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,dt.width,dt.height,W,ct,dt.data):e.texImage2D(i.TEXTURE_2D,Z,xt,dt.width,dt.height,0,W,ct,dt.data)}else if(C.isDataArrayTexture)if(Et){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,xt,k.width,k.height,k.depth),z)if(C.layerUpdates.size>0){let Z=Df(k.width,k.height,C.format,C.type);for(let st of C.layerUpdates){let It=k.data.subarray(st*Z/k.data.BYTES_PER_ELEMENT,(st+1)*Z/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,k.width,k.height,1,W,ct,It)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,W,ct,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,k.width,k.height,k.depth,0,W,ct,k.data);else if(C.isData3DTexture)Et?(ie&&e.texStorage3D(i.TEXTURE_3D,lt,xt,k.width,k.height,k.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,W,ct,k.data)):e.texImage3D(i.TEXTURE_3D,0,xt,k.width,k.height,k.depth,0,W,ct,k.data);else if(C.isFramebufferTexture){if(ie)if(Et)e.texStorage2D(i.TEXTURE_2D,lt,xt,k.width,k.height);else{let Z=k.width,st=k.height;for(let It=0;It<lt;It++)e.texImage2D(i.TEXTURE_2D,It,xt,Z,st,0,W,ct,null),Z>>=1,st>>=1}}else if(Dt.length>0){if(Et&&ie){let Z=Rt(Dt[0]);e.texStorage2D(i.TEXTURE_2D,lt,xt,Z.width,Z.height)}for(let Z=0,st=Dt.length;Z<st;Z++)dt=Dt[Z],Et?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,W,ct,dt):e.texImage2D(i.TEXTURE_2D,Z,xt,W,ct,dt);C.generateMipmaps=!1}else if(Et){if(ie){let Z=Rt(k);e.texStorage2D(i.TEXTURE_2D,lt,xt,Z.width,Z.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,W,ct,k)}else e.texImage2D(i.TEXTURE_2D,0,xt,W,ct,k);m(C)&&x(et),Lt.__version=it.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function at(P,C,J){if(C.image.length!==6)return;let et=Tt(P,C),mt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);let it=n.get(mt);if(mt.version!==it.__version||et===!0){e.activeTexture(i.TEXTURE0+J);let Lt=xe.getPrimaries(xe.workingColorSpace),wt=C.colorSpace===cs?null:xe.getPrimaries(C.colorSpace),L=C.colorSpace===cs||Lt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let O=C.isCompressedTexture||C.image[0].isCompressedTexture,k=C.image[0]&&C.image[0].isDataTexture,W=[];for(let st=0;st<6;st++)!O&&!k?W[st]=v(C.image[st],!0,s.maxCubemapSize):W[st]=k?C.image[st].image:C.image[st],W[st]=Wt(C,W[st]);let ct=W[0],xt=r.convert(C.format,C.colorSpace),dt=r.convert(C.type),Dt=_(C.internalFormat,xt,dt,C.colorSpace),Et=C.isVideoTexture!==!0,ie=it.__version===void 0||et===!0,z=mt.dataReady,lt=w(C,ct);ft(i.TEXTURE_CUBE_MAP,C);let Z;if(O){Et&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Dt,ct.width,ct.height);for(let st=0;st<6;st++){Z=W[st].mipmaps;for(let It=0;It<Z.length;It++){let St=Z[It];C.format!==pn?xt!==null?Et?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It,0,0,St.width,St.height,xt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It,Dt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It,0,0,St.width,St.height,xt,dt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It,Dt,St.width,St.height,0,xt,dt,St.data)}}}else{if(Z=C.mipmaps,Et&&ie){Z.length>0&&lt++;let st=Rt(W[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Dt,st.width,st.height)}for(let st=0;st<6;st++)if(k){Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,W[st].width,W[st].height,xt,dt,W[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Dt,W[st].width,W[st].height,0,xt,dt,W[st].data);for(let It=0;It<Z.length;It++){let Jt=Z[It].image[st].image;Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It+1,0,0,Jt.width,Jt.height,xt,dt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It+1,Dt,Jt.width,Jt.height,0,xt,dt,Jt.data)}}else{Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,xt,dt,W[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Dt,xt,dt,W[st]);for(let It=0;It<Z.length;It++){let St=Z[It];Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It+1,0,0,xt,dt,St.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It+1,Dt,xt,dt,St.image[st])}}}m(C)&&x(i.TEXTURE_CUBE_MAP),it.__version=mt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function bt(P,C,J,et,mt,it){let Lt=r.convert(J.format,J.colorSpace),wt=r.convert(J.type),L=_(J.internalFormat,Lt,wt,J.colorSpace),O=n.get(C),k=n.get(J);if(k.__renderTarget=C,!O.__hasExternalTextures){let W=Math.max(1,C.width>>it),ct=Math.max(1,C.height>>it);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,it,L,W,ct,C.depth,0,Lt,wt,null):e.texImage2D(mt,it,L,W,ct,0,Lt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ct(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,mt,k.__webglTexture,0,_t(C)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,mt,k.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(P,C,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let et=C.depthTexture,mt=et&&et.isDepthTexture?et.type:null,it=M(C.stencilBuffer,mt),Lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=_t(C);Ct(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,it,C.width,C.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,it,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,it,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,P)}else{let et=C.textures;for(let mt=0;mt<et.length;mt++){let it=et[mt],Lt=r.convert(it.format,it.colorSpace),wt=r.convert(it.type),L=_(it.internalFormat,Lt,wt,it.colorSpace),O=_t(C);J&&Ct(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,L,C.width,C.height):Ct(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,L,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,L,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(C.depthTexture);et.__renderTarget=C,(!et.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);let mt=et.__webglTexture,it=_t(C);if(C.depthTexture.format===dr)Ct(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(C.depthTexture.format===_r)Ct(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Gt(P){let C=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let et=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),et){let mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,et.removeEventListener("dispose",mt)};et.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=et}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Ot(C.__webglFramebuffer,P)}else if(J){C.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[et]),C.__webglDepthbuffer[et]===void 0)C.__webglDepthbuffer[et]=i.createRenderbuffer(),yt(C.__webglDepthbuffer[et],P,!1);else{let mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),yt(C.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(P,C,J){let et=n.get(P);C!==void 0&&bt(et.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Gt(P)}function Kt(P){let C=P.texture,J=n.get(P),et=n.get(C);P.addEventListener("dispose",S);let mt=P.textures,it=P.isWebGLCubeRenderTarget===!0,Lt=mt.length>1;if(Lt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=C.version,a.memory.textures++),it){J.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[wt]=[];for(let L=0;L<C.mipmaps.length;L++)J.__webglFramebuffer[wt][L]=i.createFramebuffer()}else J.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let wt=0;wt<C.mipmaps.length;wt++)J.__webglFramebuffer[wt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let wt=0,L=mt.length;wt<L;wt++){let O=n.get(mt[wt]);O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ct(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let wt=0;wt<mt.length;wt++){let L=mt[wt];J.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[wt]);let O=r.convert(L.format,L.colorSpace),k=r.convert(L.type),W=_(L.internalFormat,O,k,L.colorSpace,P.isXRRenderTarget===!0),ct=_t(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,W,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,J.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(J.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ft(i.TEXTURE_CUBE_MAP,C);for(let wt=0;wt<6;wt++)if(C.mipmaps&&C.mipmaps.length>0)for(let L=0;L<C.mipmaps.length;L++)bt(J.__webglFramebuffer[wt][L],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,L);else bt(J.__webglFramebuffer[wt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(C)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let wt=0,L=mt.length;wt<L;wt++){let O=mt[wt],k=n.get(O);e.bindTexture(i.TEXTURE_2D,k.__webglTexture),ft(i.TEXTURE_2D,O),bt(J.__webglFramebuffer,P,O,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),m(O)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,et.__webglTexture),ft(wt,C),C.mipmaps&&C.mipmaps.length>0)for(let L=0;L<C.mipmaps.length;L++)bt(J.__webglFramebuffer[L],P,C,i.COLOR_ATTACHMENT0,wt,L);else bt(J.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,wt,0);m(C)&&x(wt),e.unbindTexture()}P.depthBuffer&&Gt(P)}function rt(P){let C=P.textures;for(let J=0,et=C.length;J<et;J++){let mt=C[J];if(m(mt)){let it=y(P),Lt=n.get(mt).__webglTexture;e.bindTexture(it,Lt),x(it),e.unbindTexture()}}}let vt=[],F=[];function Bt(P){if(P.samples>0){if(Ct(P)===!1){let C=P.textures,J=P.width,et=P.height,mt=i.COLOR_BUFFER_BIT,it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(P),wt=C.length>1;if(wt)for(let L=0;L<C.length;L++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let L=0;L<C.length;L++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[L]);let O=n.get(C[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,J,et,0,0,J,et,mt,i.NEAREST),c===!0&&(vt.length=0,F.length=0,vt.push(i.COLOR_ATTACHMENT0+L),P.depthBuffer&&P.resolveDepthBuffer===!1&&(vt.push(it),F.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let L=0;L<C.length;L++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[L]);let O=n.get(C[L]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function _t(P){return Math.min(s.maxSamples,P.samples)}function Ct(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Mt(P){let C=a.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function Wt(P,C){let J=P.colorSpace,et=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==yi&&J!==cs&&(xe.getTransfer(J)===Re?(et!==pn||mt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=zt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Ct}function Q1(i,t){function e(n,s=cs){let r,a=xe.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Vh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return i.BYTE;if(n===jf)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===Hh)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===ke)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===ed)return i.RGB;if(n===pn)return i.RGBA;if(n===nd)return i.LUMINANCE;if(n===id)return i.LUMINANCE_ALPHA;if(n===dr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===Wh)return i.RED;if(n===Xh)return i.RED_INTEGER;if(n===sd)return i.RG;if(n===qh)return i.RG_INTEGER;if(n===Yh)return i.RGBA_INTEGER;if(n===go||n===xo||n===vo||n===yo)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nl||n===zl||n===Fl||n===kl||n===Bl||n===Ol||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===Zl||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rd||n===Jl||n===jl||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fh=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Fe=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(l,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:ev,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends fs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,v=new dh,m=e.getContextAttributes(),x=null,y=null,_=[],M=[],w=new gt,E=null,S=new rn;S.viewport=new Me;let A=new rn;A.viewport=new Me;let T=[S,A],b=new fh,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let at=_[K];return at===void 0&&(at=new ia,_[K]=at),at.getTargetRaySpace()},this.getControllerGrip=function(K){let at=_[K];return at===void 0&&(at=new ia,_[K]=at),at.getGripSpace()},this.getHand=function(K){let at=_[K];return at===void 0&&(at=new ia,_[K]=at),at.getHandSpace()};function N(K){let at=M.indexOf(K.inputSource);if(at===-1)return;let bt=_[at];bt!==void 0&&(bt.update(K.inputSource,K.frame,l||a),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let K=0;K<_.length;K++){let at=M[K];at!==null&&(M[K]=null,_[K].disconnect(at))}R=null,D=null,v.reset(),t.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Je(d.framebufferWidth,d.framebufferHeight,{format:pn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,bt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?_r:dr,bt=m.stencil?yr:Xi);let Ot={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Je(f.textureWidth,f.textureHeight,{format:pn,type:ii,depthTexture:new Er(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(K){for(let at=0;at<K.removed.length;at++){let bt=K.removed[at],yt=M.indexOf(bt);yt>=0&&(M[yt]=null,_[yt].disconnect(bt))}for(let at=0;at<K.added.length;at++){let bt=K.added[at],yt=M.indexOf(bt);if(yt===-1){for(let Gt=0;Gt<_.length;Gt++)if(Gt>=M.length){M.push(bt),yt=Gt;break}else if(M[Gt]===null){M[Gt]=bt,yt=Gt;break}if(yt===-1)break}let Ot=_[yt];Ot&&Ot.connect(bt)}}let H=new U,$=new U;function V(K,at,bt){H.setFromMatrixPosition(at.matrixWorld),$.setFromMatrixPosition(bt.matrixWorld);let yt=H.distanceTo($),Ot=at.projectionMatrix.elements,Gt=bt.projectionMatrix.elements,zt=Ot[14]/(Ot[10]-1),Kt=Ot[14]/(Ot[10]+1),rt=(Ot[9]+1)/Ot[5],vt=(Ot[9]-1)/Ot[5],F=(Ot[8]-1)/Ot[0],Bt=(Gt[8]+1)/Gt[0],_t=zt*F,Ct=zt*Bt,Mt=yt/(-F+Bt),Wt=Mt*-F;if(at.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Wt),K.translateZ(Mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ot[10]===-1)K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Rt=zt+Mt,P=Kt+Mt,C=_t-Wt,J=Ct+(yt-Wt),et=rt*Kt/P*Rt,mt=vt*Kt/P*Rt;K.projectionMatrix.makePerspective(C,J,et,mt,Rt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,at){at===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(at.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let at=K.near,bt=K.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),b.near=A.near=S.near=at,b.far=A.far=S.far=bt,(R!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,D=b.far),S.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,b.layers.mask=S.layers.mask|A.layers.mask;let yt=K.parent,Ot=b.cameras;ht(b,yt);for(let Gt=0;Gt<Ot.length;Gt++)ht(Ot[Gt],yt);Ot.length===2?V(b,S,A):b.projectionMatrix.copy(S.projectionMatrix),nt(K,b,yt)};function nt(K,at,bt){bt===null?K.matrix.copy(at.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(at.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=wo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let X=null;function ft(K,at){if(h=at.getViewerPose(l||a),p=at,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let yt=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,yt=!0);for(let Gt=0;Gt<bt.length;Gt++){let zt=bt[Gt],Kt=null;if(d!==null)Kt=d.getViewport(zt);else{let vt=u.getViewSubImage(f,zt);Kt=vt.viewport,Gt===0&&(t.setRenderTargetTextures(y,vt.colorTexture,f.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(y))}let rt=T[Gt];rt===void 0&&(rt=new rn,rt.layers.enable(Gt),rt.viewport=new Me,T[Gt]=rt),rt.matrix.fromArray(zt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(zt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Gt===0&&(b.matrix.copy(rt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),yt===!0&&b.cameras.push(rt)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Gt=u.getDepthInformation(bt[0]);Gt&&Gt.isValid&&Gt.texture&&v.init(t,Gt,s.renderState)}}for(let bt=0;bt<_.length;bt++){let yt=M[bt],Ot=_[bt];yt!==null&&Ot!==void 0&&Ot.update(yt,at,l||a)}X&&X(K,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let Tt=new hd;Tt.setAnimationLoop(ft),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}},As=new Ge,iv=new Ht;function sv(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,ld(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,_,M){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?c(m,x,y,_):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===on&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===on&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,As.copy(M),As.x*=-1,As.y*=-1,As.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),m.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(As)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,_){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=_*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===on&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function l(y,_){let M=s[y.id];M===void 0&&(p(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));let w=_.program;n.updateUBOMapping(y,w);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let M=i.createBuffer(),w=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,S=M.length;E<S;E++){let A=Array.isArray(M[E])?M[E]:[M[E]];for(let T=0,b=A.length;T<b;T++){let R=A[T];if(d(R,E,T,w)===!0){let D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],B=0;for(let G=0;G<N.length;G++){let H=N[G],$=v(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+B,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,M,w){let E=y.value,S=_+"_"+M;if(w[S]===void 0)return typeof E=="number"||typeof E=="boolean"?w[S]=E:w[S]=E.clone(),!0;{let A=w[S];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return w[S]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function p(y){let _=y.uniforms,M=0,w=16;for(let S=0,A=_.length;S<A;S++){let T=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,R=T.length;b<R;b++){let D=T[b],N=Array.isArray(D.value)?D.value:[D.value];for(let B=0,G=N.length;B<G;B++){let H=N[B],$=v(H),V=M%w,ht=V%$.boundary,nt=V+ht;M+=ht,nt!==0&&w-nt<$.storage&&(M+=w-nt),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=$.storage}}}let E=M%w;return E>0&&(M+=w-E),y.__size=M,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:x}}var Po=class{constructor(t={}){let{canvas:e=a0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),v=new Int32Array(4),m=null,x=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=pi,this.toneMappingExposure=1;let M=this,w=!1,E=0,S=0,A=null,T=-1,b=null,R=new Me,D=new Me,N=null,B=new Pt(0),G=0,H=e.width,$=e.height,V=1,ht=null,nt=null,X=new Me(0,0,H,$),ft=new Me(0,0,H,$),Tt=!1,K=new Ls,at=!1,bt=!1,yt=new Ht,Ot=new Ht,Gt=new U,zt=new Me,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function vt(){return A===null?V:1}let F=n;function Bt(I,q){return e.getContext(I,q)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kh}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",St,!1),F===null){let q="webgl2";if(F=Bt(q,I),F===null)throw Bt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let _t,Ct,Mt,Wt,Rt,P,C,J,et,mt,it,Lt,wt,L,O,k,W,ct,xt,dt,Dt,Et,ie,z;function lt(){_t=new Mx(F),_t.init(),Et=new Q1(F,_t),Ct=new mx(F,_t,t,Et),Mt=new K1(F,_t),Ct.reverseDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),Wt=new Ex(F),Rt=new F1,P=new j1(F,_t,Mt,Rt,Ct,Et,Wt),C=new xx(M),J=new _x(M),et=new P0(F),ie=new dx(F,et),mt=new bx(F,et,Wt,ie),it=new Tx(F,mt,et,Wt),xt=new Sx(F,Ct,P),k=new gx(Rt),Lt=new z1(M,C,J,_t,Ct,ie,k),wt=new sv(M,Rt),L=new B1,O=new X1(_t),ct=new fx(M,C,J,Mt,it,d,c),W=new $1(M,it,Ct),z=new rv(F,Wt,Ct,Mt),dt=new px(F,_t,Wt),Dt=new wx(F,_t,Wt),Wt.programs=Lt.programs,M.capabilities=Ct,M.extensions=_t,M.properties=Rt,M.renderLists=L,M.shadowMap=W,M.state=Mt,M.info=Wt}lt();let Z=new ph(M,F);this.xr=Z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=_t.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=_t.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(H,$,!1))},this.getSize=function(I){return I.set(H,$)},this.setSize=function(I,q,Q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,$=q,e.width=Math.floor(I*V),e.height=Math.floor(q*V),Q===!0&&(e.style.width=I+"px",e.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(H*V,$*V).floor()},this.setDrawingBufferSize=function(I,q,Q){H=I,$=q,V=Q,e.width=Math.floor(I*Q),e.height=Math.floor(q*Q),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(X)},this.setViewport=function(I,q,Q,tt){I.isVector4?X.set(I.x,I.y,I.z,I.w):X.set(I,q,Q,tt),Mt.viewport(R.copy(X).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(ft)},this.setScissor=function(I,q,Q,tt){I.isVector4?ft.set(I.x,I.y,I.z,I.w):ft.set(I,q,Q,tt),Mt.scissor(D.copy(ft).multiplyScalar(V).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(I){Mt.setScissorTest(Tt=I)},this.setOpaqueSort=function(I){ht=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(I=!0,q=!0,Q=!0){let tt=0;if(I){let Y=!1;if(A!==null){let At=A.texture.format;Y=At===Yh||At===qh||At===Xh}if(Y){let At=A.texture.type,Ft=At===ii||At===Xi||At===ca||At===yr||At===Vh||At===Gh,qt=ct.getClearColor(),Yt=ct.getClearAlpha(),se=qt.r,le=qt.g,$t=qt.b;Ft?(p[0]=se,p[1]=le,p[2]=$t,p[3]=Yt,F.clearBufferuiv(F.COLOR,0,p)):(v[0]=se,v[1]=le,v[2]=$t,v[3]=Yt,F.clearBufferiv(F.COLOR,0,v))}else tt|=F.COLOR_BUFFER_BIT}q&&(tt|=F.DEPTH_BUFFER_BIT),Q&&(tt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L.dispose(),O.dispose(),Rt.dispose(),C.dispose(),J.dispose(),it.dispose(),ie.dispose(),z.dispose(),Lt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Li),Z.removeEventListener("sessionend",Ys),Di.stop()};function st(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=Wt.autoReset,q=W.enabled,Q=W.autoUpdate,tt=W.needsUpdate,Y=W.type;lt(),Wt.autoReset=I,W.enabled=q,W.autoUpdate=Q,W.needsUpdate=tt,W.type=Y}function St(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Jt(I){let q=I.target;q.removeEventListener("dispose",Jt),_e(q)}function _e(I){He(I),Rt.remove(I)}function He(I){let q=Rt.get(I).programs;q!==void 0&&(q.forEach(function(Q){Lt.releaseProgram(Q)}),I.isShaderMaterial&&Lt.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,Q,tt,Y,At){q===null&&(q=Kt);let Ft=Y.isMesh&&Y.matrixWorld.determinant()<0,qt=gp(I,q,Q,tt,Y);Mt.setMaterial(tt,Ft);let Yt=Q.index,se=1;if(tt.wireframe===!0){if(Yt=mt.getWireframeAttribute(Q),Yt===void 0)return;se=2}let le=Q.drawRange,$t=Q.attributes.position,ve=le.start*se,Pe=(le.start+le.count)*se;At!==null&&(ve=Math.max(ve,At.start*se),Pe=Math.min(Pe,(At.start+At.count)*se)),Yt!==null?(ve=Math.max(ve,0),Pe=Math.min(Pe,Yt.count)):$t!=null&&(ve=Math.max(ve,0),Pe=Math.min(Pe,$t.count));let Le=Pe-ve;if(Le<0||Le===1/0)return;ie.setup(Y,tt,qt,Q,Yt);let Cn,we=dt;if(Yt!==null&&(Cn=et.get(Yt),we=Dt,we.setIndex(Cn)),Y.isMesh)tt.wireframe===!0?(Mt.setLineWidth(tt.wireframeLinewidth*vt()),we.setMode(F.LINES)):we.setMode(F.TRIANGLES);else if(Y.isLine){let Zt=tt.linewidth;Zt===void 0&&(Zt=1),Mt.setLineWidth(Zt*vt()),Y.isLineSegments?we.setMode(F.LINES):Y.isLineLoop?we.setMode(F.LINE_LOOP):we.setMode(F.LINE_STRIP)}else Y.isPoints?we.setMode(F.POINTS):Y.isSprite&&we.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)we.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))we.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Zt=Y._multiDrawStarts,Ui=Y._multiDrawCounts,Ee=Y._multiDrawCount,jn=Yt?et.get(Yt).bytesPerElement:1,$s=Rt.get(tt).currentProgram.getUniforms();for(let Nn=0;Nn<Ee;Nn++)$s.setValue(F,"_gl_DrawID",Nn),we.render(Zt[Nn]/jn,Ui[Nn])}else if(Y.isInstancedMesh)we.renderInstances(ve,Le,Y.count);else if(Q.isInstancedBufferGeometry){let Zt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ui=Math.min(Q.instanceCount,Zt);we.renderInstances(ve,Le,Ui)}else we.render(ve,Le)};function ue(I,q,Q){I.transparent===!0&&I.side===me&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,ka(I,q,Q),I.side=ls,I.needsUpdate=!0,ka(I,q,Q),I.side=me):ka(I,q,Q)}this.compile=function(I,q,Q=null){Q===null&&(Q=I),x=O.get(Q),x.init(q),_.push(x),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),I!==Q&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights();let tt=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){let qt=At[Ft];ue(qt,Q,Y),tt.add(qt)}else ue(At,Q,Y),tt.add(At)}),_.pop(),x=null,tt},this.compileAsync=function(I,q,Q=null){let tt=this.compile(I,q,Q);return new Promise(Y=>{function At(){if(tt.forEach(function(Ft){Rt.get(Ft).currentProgram.isReady()&&tt.delete(Ft)}),tt.size===0){Y(I);return}setTimeout(At,10)}_t.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let nn=null;function dn(I){nn&&nn(I)}function Li(){Di.stop()}function Ys(){Di.start()}let Di=new hd;Di.setAnimationLoop(dn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(I){nn=I,Z.setAnimationLoop(I),I===null?Di.stop():Di.start()},Z.addEventListener("sessionstart",Li),Z.addEventListener("sessionend",Ys),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(q),q=Z.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,q,A),x=O.get(I,_.length),x.init(q),_.push(x),Ot.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K.setFromProjectionMatrix(Ot),bt=this.localClippingEnabled,at=k.init(this.clippingPlanes,bt),m=L.get(I,y.length),m.init(),y.push(m),Z.enabled===!0&&Z.isPresenting===!0){let At=M.xr.getDepthSensingMesh();At!==null&&Wr(At,q,-1/0,M.sortObjects)}Wr(I,q,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ht,nt),rt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,rt&&ct.addToRenderList(m,I),this.info.render.frame++,at===!0&&k.beginShadows();let Q=x.state.shadowsArray;W.render(Q,I,q),at===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,Y=m.transmissive;if(x.setupLights(),q.isArrayCamera){let At=q.cameras;if(Y.length>0)for(let Ft=0,qt=At.length;Ft<qt;Ft++){let Yt=At[Ft];Iu(tt,Y,I,Yt)}rt&&ct.render(I);for(let Ft=0,qt=At.length;Ft<qt;Ft++){let Yt=At[Ft];Cu(m,I,Yt,Yt.viewport)}}else Y.length>0&&Iu(tt,Y,I,q),rt&&ct.render(I),Cu(m,I,q);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(M,I,q),ie.resetDefaultState(),T=-1,b=null,_.pop(),_.length>0?(x=_[_.length-1],at===!0&&k.setGlobalState(M.clippingPlanes,x.state.camera)):x=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Wr(I,q,Q,tt){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)x.pushLight(I),I.castShadow&&x.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||K.intersectsSprite(I)){tt&&zt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ot);let Ft=it.update(I),qt=I.material;qt.visible&&m.push(I,Ft,qt,Q,zt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||K.intersectsObject(I))){let Ft=it.update(I),qt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),zt.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),zt.copy(Ft.boundingSphere.center)),zt.applyMatrix4(I.matrixWorld).applyMatrix4(Ot)),Array.isArray(qt)){let Yt=Ft.groups;for(let se=0,le=Yt.length;se<le;se++){let $t=Yt[se],ve=qt[$t.materialIndex];ve&&ve.visible&&m.push(I,Ft,ve,Q,zt.z,$t)}}else qt.visible&&m.push(I,Ft,qt,Q,zt.z,null)}}let At=I.children;for(let Ft=0,qt=At.length;Ft<qt;Ft++)Wr(At[Ft],q,Q,tt)}function Cu(I,q,Q,tt){let Y=I.opaque,At=I.transmissive,Ft=I.transparent;x.setupLightsView(Q),at===!0&&k.setGlobalState(M.clippingPlanes,Q),tt&&Mt.viewport(R.copy(tt)),Y.length>0&&Fa(Y,q,Q),At.length>0&&Fa(At,q,Q),Ft.length>0&&Fa(Ft,q,Q),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Iu(I,q,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[tt.id]===void 0&&(x.state.transmissionRenderTarget[tt.id]=new Je(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?ke:ii,minFilter:an,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let At=x.state.transmissionRenderTarget[tt.id],Ft=tt.viewport||R;At.setSize(Ft.z,Ft.w);let qt=M.getRenderTarget();M.setRenderTarget(At),M.getClearColor(B),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),rt&&ct.render(Q);let Yt=M.toneMapping;M.toneMapping=pi;let se=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),x.setupLightsView(tt),at===!0&&k.setGlobalState(M.clippingPlanes,tt),Fa(I,Q,tt),P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At),_t.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let $t=0,ve=q.length;$t<ve;$t++){let Pe=q[$t],Le=Pe.object,Cn=Pe.geometry,we=Pe.material,Zt=Pe.group;if(we.side===me&&Le.layers.test(tt.layers)){let Ui=we.side;we.side=on,we.needsUpdate=!0,Pu(Le,Q,tt,Cn,we,Zt),we.side=Ui,we.needsUpdate=!0,le=!0}}le===!0&&(P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At))}M.setRenderTarget(qt),M.setClearColor(B,G),se!==void 0&&(tt.viewport=se),M.toneMapping=Yt}function Fa(I,q,Q){let tt=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,At=I.length;Y<At;Y++){let Ft=I[Y],qt=Ft.object,Yt=Ft.geometry,se=tt===null?Ft.material:tt,le=Ft.group;qt.layers.test(Q.layers)&&Pu(qt,q,Q,Yt,se,le)}}function Pu(I,q,Q,tt,Y,At){I.onBeforeRender(M,q,Q,tt,Y,At),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(M,q,Q,tt,I,At),Y.transparent===!0&&Y.side===me&&Y.forceSinglePass===!1?(Y.side=on,Y.needsUpdate=!0,M.renderBufferDirect(Q,q,tt,Y,I,At),Y.side=ls,Y.needsUpdate=!0,M.renderBufferDirect(Q,q,tt,Y,I,At),Y.side=me):M.renderBufferDirect(Q,q,tt,Y,I,At),I.onAfterRender(M,q,Q,tt,Y,At)}function ka(I,q,Q){q.isScene!==!0&&(q=Kt);let tt=Rt.get(I),Y=x.state.lights,At=x.state.shadowsArray,Ft=Y.state.version,qt=Lt.getParameters(I,Y.state,At,q,Q),Yt=Lt.getProgramCacheKey(qt),se=tt.programs;tt.environment=I.isMeshStandardMaterial?q.environment:null,tt.fog=q.fog,tt.envMap=(I.isMeshStandardMaterial?J:C).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,se===void 0&&(I.addEventListener("dispose",Jt),se=new Map,tt.programs=se);let le=se.get(Yt);if(le!==void 0){if(tt.currentProgram===le&&tt.lightsStateVersion===Ft)return Du(I,qt),le}else qt.uniforms=Lt.getUniforms(I),I.onBeforeCompile(qt,M),le=Lt.acquireProgram(qt,Yt),se.set(Yt,le),tt.uniforms=qt.uniforms;let $t=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($t.clippingPlanes=k.uniform),Du(I,qt),tt.needsLights=vp(I),tt.lightsStateVersion=Ft,tt.needsLights&&($t.ambientLightColor.value=Y.state.ambient,$t.lightProbe.value=Y.state.probe,$t.directionalLights.value=Y.state.directional,$t.directionalLightShadows.value=Y.state.directionalShadow,$t.spotLights.value=Y.state.spot,$t.spotLightShadows.value=Y.state.spotShadow,$t.rectAreaLights.value=Y.state.rectArea,$t.ltc_1.value=Y.state.rectAreaLTC1,$t.ltc_2.value=Y.state.rectAreaLTC2,$t.pointLights.value=Y.state.point,$t.pointLightShadows.value=Y.state.pointShadow,$t.hemisphereLights.value=Y.state.hemi,$t.directionalShadowMap.value=Y.state.directionalShadowMap,$t.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$t.spotShadowMap.value=Y.state.spotShadowMap,$t.spotLightMatrix.value=Y.state.spotLightMatrix,$t.spotLightMap.value=Y.state.spotLightMap,$t.pointShadowMap.value=Y.state.pointShadowMap,$t.pointShadowMatrix.value=Y.state.pointShadowMatrix),tt.currentProgram=le,tt.uniformsList=null,le}function Lu(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=mr.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Du(I,q){let Q=Rt.get(I);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function gp(I,q,Q,tt,Y){q.isScene!==!0&&(q=Kt),P.resetTextureUnits();let At=q.fog,Ft=tt.isMeshStandardMaterial?q.environment:null,qt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yi,Yt=(tt.isMeshStandardMaterial?J:C).get(tt.envMap||Ft),se=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,le=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),$t=!!Q.morphAttributes.position,ve=!!Q.morphAttributes.normal,Pe=!!Q.morphAttributes.color,Le=pi;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=M.toneMapping);let Cn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,we=Cn!==void 0?Cn.length:0,Zt=Rt.get(tt),Ui=x.state.lights;if(at===!0&&(bt===!0||I!==b)){let Vn=I===b&&tt.id===T;k.setState(tt,I,Vn)}let Ee=!1;tt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ui.state.version||Zt.outputColorSpace!==qt||Y.isBatchedMesh&&Zt.batching===!1||!Y.isBatchedMesh&&Zt.batching===!0||Y.isBatchedMesh&&Zt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Zt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Zt.instancing===!1||!Y.isInstancedMesh&&Zt.instancing===!0||Y.isSkinnedMesh&&Zt.skinning===!1||!Y.isSkinnedMesh&&Zt.skinning===!0||Y.isInstancedMesh&&Zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Zt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Zt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Zt.instancingMorph===!1&&Y.morphTexture!==null||Zt.envMap!==Yt||tt.fog===!0&&Zt.fog!==At||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==k.numPlanes||Zt.numIntersection!==k.numIntersection)||Zt.vertexAlphas!==se||Zt.vertexTangents!==le||Zt.morphTargets!==$t||Zt.morphNormals!==ve||Zt.morphColors!==Pe||Zt.toneMapping!==Le||Zt.morphTargetsCount!==we)&&(Ee=!0):(Ee=!0,Zt.__version=tt.version);let jn=Zt.currentProgram;Ee===!0&&(jn=ka(tt,q,Y));let $s=!1,Nn=!1,Xr=!1,De=jn.getUniforms(),ui=Zt.uniforms;if(Mt.useProgram(jn.program)&&($s=!0,Nn=!0,Xr=!0),tt.id!==T&&(T=tt.id,Nn=!0),$s||b!==I){Mt.buffers.depth.getReversed()?(yt.copy(I.projectionMatrix),c0(yt),l0(yt),De.setValue(F,"projectionMatrix",yt)):De.setValue(F,"projectionMatrix",I.projectionMatrix),De.setValue(F,"viewMatrix",I.matrixWorldInverse);let ts=De.map.cameraPosition;ts!==void 0&&ts.setValue(F,Gt.setFromMatrixPosition(I.matrixWorld)),Ct.logarithmicDepthBuffer&&De.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&De.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Nn=!0,Xr=!0)}if(Y.isSkinnedMesh){De.setOptional(F,Y,"bindMatrix"),De.setOptional(F,Y,"bindMatrixInverse");let Vn=Y.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),De.setValue(F,"boneTexture",Vn.boneTexture,P))}Y.isBatchedMesh&&(De.setOptional(F,Y,"batchingTexture"),De.setValue(F,"batchingTexture",Y._matricesTexture,P),De.setOptional(F,Y,"batchingIdTexture"),De.setValue(F,"batchingIdTexture",Y._indirectTexture,P),De.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&De.setValue(F,"batchingColorTexture",Y._colorsTexture,P));let qr=Q.morphAttributes;if((qr.position!==void 0||qr.normal!==void 0||qr.color!==void 0)&&xt.update(Y,Q,jn),(Nn||Zt.receiveShadow!==Y.receiveShadow)&&(Zt.receiveShadow=Y.receiveShadow,De.setValue(F,"receiveShadow",Y.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(ui.envMap.value=Yt,ui.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&q.environment!==null&&(ui.envMapIntensity.value=q.environmentIntensity),Nn&&(De.setValue(F,"toneMappingExposure",M.toneMappingExposure),Zt.needsLights&&xp(ui,Xr),At&&tt.fog===!0&&wt.refreshFogUniforms(ui,At),wt.refreshMaterialUniforms(ui,tt,V,$,x.state.transmissionRenderTarget[I.id]),mr.upload(F,Lu(Zt),ui,P)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(mr.upload(F,Lu(Zt),ui,P),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&De.setValue(F,"center",Y.center),De.setValue(F,"modelViewMatrix",Y.modelViewMatrix),De.setValue(F,"normalMatrix",Y.normalMatrix),De.setValue(F,"modelMatrix",Y.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Vn=tt.uniformsGroups;for(let ts=0,es=Vn.length;ts<es;ts++){let Uu=Vn[ts];z.update(Uu,jn),z.bind(Uu,jn)}}return jn}function xp(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function vp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,q,Q){Rt.get(I.texture).__webglTexture=q,Rt.get(I.depthTexture).__webglTexture=Q;let tt=Rt.get(I);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,q){let Q=Rt.get(I);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,Q=0){A=I,E=q,S=Q;let tt=!0,Y=null,At=!1,Ft=!1;if(I){let Yt=Rt.get(I);if(Yt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(F.FRAMEBUFFER,null),tt=!1;else if(Yt.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Yt.__hasExternalTextures)P.rebindTextures(I,Rt.get(I.texture).__webglTexture,Rt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let $t=I.depthTexture;if(Yt.__boundDepthTexture!==$t){if($t!==null&&Rt.has($t)&&(I.width!==$t.image.width||I.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let se=I.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ft=!0);let le=Rt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(le[q])?Y=le[q][Q]:Y=le[q],At=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?Y=Rt.get(I).__webglMultisampledFramebuffer:Array.isArray(le)?Y=le[Q]:Y=le,R.copy(I.viewport),D.copy(I.scissor),N=I.scissorTest}else R.copy(X).multiplyScalar(V).floor(),D.copy(ft).multiplyScalar(V).floor(),N=Tt;if(Mt.bindFramebuffer(F.FRAMEBUFFER,Y)&&tt&&Mt.drawBuffers(I,Y),Mt.viewport(R),Mt.scissor(D),Mt.setScissorTest(N),At){let Yt=Rt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Yt.__webglTexture,Q)}else if(Ft){let Yt=Rt.get(I.texture),se=q||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,Q||0,se)}T=-1},this.readRenderTargetPixels=function(I,q,Q,tt,Y,At,Ft){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt){Mt.bindFramebuffer(F.FRAMEBUFFER,qt);try{let Yt=I.texture,se=Yt.format,le=Yt.type;if(!Ct.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-tt&&Q>=0&&Q<=I.height-Y&&F.readPixels(q,Q,tt,Y,Et.convert(se),Et.convert(le),At)}finally{let Yt=A!==null?Rt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(F.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(I,q,Q,tt,Y,At,Ft){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt){let Yt=I.texture,se=Yt.format,le=Yt.type;if(!Ct.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=I.width-tt&&Q>=0&&Q<=I.height-Y){Mt.bindFramebuffer(F.FRAMEBUFFER,qt);let $t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.bufferData(F.PIXEL_PACK_BUFFER,At.byteLength,F.STREAM_READ),F.readPixels(q,Q,tt,Y,Et.convert(se),Et.convert(le),0);let ve=A!==null?Rt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(F.FRAMEBUFFER,ve);let Pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await o0(F,Pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,At),F.deleteBuffer($t),F.deleteSync(Pe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,q=null,Q=0){I.isTexture!==!0&&(ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,I=arguments[1]);let tt=Math.pow(2,-Q),Y=Math.floor(I.image.width*tt),At=Math.floor(I.image.height*tt),Ft=q!==null?q.x:0,qt=q!==null?q.y:0;P.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Ft,qt,Y,At),Mt.unbindTexture()},this.copyTextureToTexture=function(I,q,Q=null,tt=null,Y=0){I.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,I=arguments[1],q=arguments[2],Y=arguments[3]||0,Q=null);let At,Ft,qt,Yt,se,le,$t,ve,Pe,Le=I.isCompressedTexture?I.mipmaps[Y]:I.image;Q!==null?(At=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,qt=Q.isBox3?Q.max.z-Q.min.z:1,Yt=Q.min.x,se=Q.min.y,le=Q.isBox3?Q.min.z:0):(At=Le.width,Ft=Le.height,qt=Le.depth||1,Yt=0,se=0,le=0),tt!==null?($t=tt.x,ve=tt.y,Pe=tt.z):($t=0,ve=0,Pe=0);let Cn=Et.convert(q.format),we=Et.convert(q.type),Zt;q.isData3DTexture?(P.setTexture3D(q,0),Zt=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(P.setTexture2DArray(q,0),Zt=F.TEXTURE_2D_ARRAY):(P.setTexture2D(q,0),Zt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let Ui=F.getParameter(F.UNPACK_ROW_LENGTH),Ee=F.getParameter(F.UNPACK_IMAGE_HEIGHT),jn=F.getParameter(F.UNPACK_SKIP_PIXELS),$s=F.getParameter(F.UNPACK_SKIP_ROWS),Nn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Le.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Le.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,se),F.pixelStorei(F.UNPACK_SKIP_IMAGES,le);let Xr=I.isDataArrayTexture||I.isData3DTexture,De=q.isDataArrayTexture||q.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ui=Rt.get(I),qr=Rt.get(q),Vn=Rt.get(ui.__renderTarget),ts=Rt.get(qr.__renderTarget);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let es=0;es<qt;es++)Xr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(I).__webglTexture,Y,le+es),I.isDepthTexture?(De&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(q).__webglTexture,Y,Pe+es),F.blitFramebuffer(Yt,se,At,Ft,$t,ve,At,Ft,F.DEPTH_BUFFER_BIT,F.NEAREST)):De?F.copyTexSubImage3D(Zt,Y,$t,ve,Pe+es,Yt,se,At,Ft):F.copyTexSubImage2D(Zt,Y,$t,ve,Pe+es,Yt,se,At,Ft);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else De?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Zt,Y,$t,ve,Pe,At,Ft,qt,Cn,we,Le.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(Zt,Y,$t,ve,Pe,At,Ft,qt,Cn,Le.data):F.texSubImage3D(Zt,Y,$t,ve,Pe,At,Ft,qt,Cn,we,Le):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Y,$t,ve,At,Ft,Cn,we,Le.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Y,$t,ve,Le.width,Le.height,Cn,Le.data):F.texSubImage2D(F.TEXTURE_2D,Y,$t,ve,At,Ft,Cn,we,Le);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ui),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ee),F.pixelStorei(F.UNPACK_SKIP_PIXELS,jn),F.pixelStorei(F.UNPACK_SKIP_ROWS,$s),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Nn),Y===0&&q.generateMipmaps&&F.generateMipmap(Zt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(I,q,Q=null,tt=null,Y=0){return I.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,I=arguments[2],q=arguments[3],Y=arguments[4]||0),ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,q,Q,tt,Y)},this.initRenderTarget=function(I){Rt.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),Mt.unbindTexture()},this.resetState=function(){E=0,S=0,A=null,Mt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}},Lo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xi=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Yi=class extends cn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Bn,h=Bn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new Ht,Uf=new Ht,ao=[],Nf=new qi,av=new Ht,jr=new Xt,Qr=new Wn,be=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,av)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Nf.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Qr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Uf.multiplyMatrices(n,lr),jr.matrixWorld=Uf,jr.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){let c=ao[a];c.instanceId=r,c.object=this,e.push(c)}ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(s*this.count),s,this.count,Wh,Mn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ua=class extends mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Do=new U,Uo=new U,zf=new Ht,ta=new la,oo=new Wn,fl=new U,Ff=new U,mh=class extends ln{constructor(t=new oe,e=new ua){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Do.fromBufferAttribute(e,s-1),Uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Do.distanceTo(Uo);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;zf.copy(s).invert(),ta.copy(t.ray).applyMatrix4(zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=l){let x=h.getX(v),y=h.getX(v+1),_=co(this,t,ta,c,x,y);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),x=co(this,t,ta,c,v,m);x&&e.push(x)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=l){let x=co(this,t,ta,c,v,v+1);x&&e.push(x)}if(this.isLineLoop){let v=co(this,t,ta,c,p-1,d);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function co(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Do.fromBufferAttribute(a,s),Uo.fromBufferAttribute(a,r),e.distanceSqToSegment(Do,Uo,fl,Ff)>n)return;fl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fl);if(!(c<t.near||c>t.far))return{distance:c,point:Ff.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var kf=new U,Bf=new U,No=class extends mh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)kf.fromBufferAttribute(e,s),Bf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kf.distanceTo(Bf);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gh=class extends mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Of=new Ht,xh=new la,lo=new Wn,ho=new U,fa=class extends ln{constructor(t=new oe,e=new gh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;Of.copy(s).invert(),xh.copy(t.ray).applyMatrix4(Of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let m=l.getX(p);ho.fromBufferAttribute(u,m),Hf(ho,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)ho.fromBufferAttribute(u,p),Hf(ho,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hf(i,t,e,n,s,r,a){let o=xh.distanceSqToPoint(i);if(o<e){let c=new U;xh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var gn=class extends cn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new gt:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],a=[],o=new U,c=new Ht;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},da=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vh=class extends da{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var uo=new U,dl=new Kh,pl=new Kh,ml=new Kh,$i=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(uo.subVectors(s[0],s[1]).add(s[0]),l=uo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),dl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,m),pl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,m),ml.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),pl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ml.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(dl.calc(c),pl.calc(c),ml.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function ov(i,t){let e=1-i;return e*e*t}function cv(i,t){return 2*(1-i)*i*t}function lv(i,t){return i*i*t}function sa(i,t,e,n){return ov(i,t)+cv(i,e)+lv(i,n)}function hv(i,t){let e=1-i;return e*e*e*t}function uv(i,t){let e=1-i;return 3*e*e*i*t}function fv(i,t){return 3*(1-i)*i*i*t}function dv(i,t){return i*i*i*t}function ra(i,t,e,n,s){return hv(i,t)+uv(i,e)+fv(i,n)+dv(i,s)}var zo=class extends Xn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yh=class extends Xn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y),ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends Xn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_h=class extends Xn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Xn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends Xn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y),sa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Vf(o,c.x,l.x,h.x,u.x),Vf(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:$i,CubicBezierCurve:zo,CubicBezierCurve3:yh,EllipseCurve:da,LineCurve:Fo,LineCurve3:_h,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Bo,SplineCurve:Oo}),Mh=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ho[s.type]().fromJSON(s))}return this}},Vo=class extends Mh{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fo(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ko(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new zo(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new da(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Go=class i extends oe{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new U,f=new gt,d=new U,p=new U,v=new U,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-m,d.z=x*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){let _=n+y*h*s,M=Math.sin(_),w=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*w,a.push(u.x,u.y,u.z),f.x=y/e,f.y=E/(t.length-1),o.push(f.x,f.y);let S=c[3*E+0]*M,A=c[3*E+1],T=c[3*E+0]*w;l.push(S,A,T)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,w=M,E=M+t.length,S=M+t.length+1,A=M+1;r.push(w,E,A),r.push(S,A,E)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Sr=class i extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,h=new gt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,x=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function y(){let M=new U,w=new U,E=0,S=(e-t)/n;for(let A=0;A<=r;A++){let T=[],b=A/r,R=b*(e-t)+t;for(let D=0;D<=s;D++){let N=D/s,B=N*c+o,G=Math.sin(B),H=Math.cos(B);w.x=R*G,w.y=-b*n+m,w.z=R*H,u.push(w.x,w.y,w.z),M.set(G,S,H).normalize(),f.push(M.x,M.y,M.z),d.push(N,1-b),T.push(p++)}v.push(T)}for(let A=0;A<s;A++)for(let T=0;T<r;T++){let b=v[T][A],R=v[T+1][A],D=v[T+1][A+1],N=v[T][A+1];(t>0||T!==0)&&(h.push(b,R,N),E+=3),(e>0||T!==r-1)&&(h.push(R,D,N),E+=3)}l.addGroup(x,E,0),x+=E}function _(M){let w=p,E=new gt,S=new U,A=0,T=M===!0?t:e,b=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;let R=p;for(let D=0;D<=s;D++){let B=D/s*c+o,G=Math.cos(B),H=Math.sin(B);S.x=T*H,S.y=m*b,S.z=T*G,u.push(S.x,S.y,S.z),f.push(0,b,0),E.x=G*.5+.5,E.y=H*.5*b+.5,d.push(E.x,E.y),p++}for(let D=0;D<s;D++){let N=w+D,B=R+D;M===!0?h.push(B,B+1,N):h.push(B+1,B,N),A+=3}l.addGroup(x,A,M===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ps=class i extends Qt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bh=class i extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new U,M=new U,w=new U;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],M),d(e[E+2],w),c(_,M,w,y)}function c(y,_,M,w){let E=w+1,S=[];for(let A=0;A<=E;A++){S[A]=[];let T=y.clone().lerp(M,A/E),b=_.clone().lerp(M,A/E),R=E-A;for(let D=0;D<=R;D++)D===0&&A===E?S[A][D]=T:S[A][D]=T.clone().lerp(b,D/R)}for(let A=0;A<E;A++)for(let T=0;T<2*(E-A)-1;T++){let b=Math.floor(T/2);T%2===0?(f(S[A][b+1]),f(S[A+1][b]),f(S[A][b])):(f(S[A][b+1]),f(S[A+1][b+1]),f(S[A+1][b]))}}function l(y){let _=new U;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new U;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=m(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;a.push(M,1-w)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],M=a[y+2],w=a[y+4],E=Math.max(_,M,w),S=Math.min(_,M,w);E>.9&&S<.1&&(_<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let y=new U,_=new U,M=new U,w=new U,E=new gt,S=new gt,A=new gt;for(let T=0,b=0;T<r.length;T+=9,b+=6){y.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),E.set(a[b+0],a[b+1]),S.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),w.copy(y).add(_).add(M).divideScalar(3);let R=m(w);v(E,b+0,y,R),v(S,b+2,_,R),v(A,b+4,M,R)}}function v(y,_,M,w){w<0&&y.x===1&&(a[_]=y.x-1),M.x===0&&M.z===0&&(a[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ms=class extends Vo{constructor(t){super(t),this.uuid=Rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Vo().fromJSON(s))}return this}},pv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=md(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(n&&(r=yv(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let p=e;p<s;p+=e)u=i[p],f=i[p+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return pa(r,a,e,o,c,d,0),a}};function md(i,t,e,n,s){let r,a;if(s===Iv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Gf(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Gf(r,i[r],i[r+1],a);return a&&ic(a,a.next)&&(ga(a),a=a.next),a}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ic(e,e.next)||Ve(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ev(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?gv(i,n,s,r):mv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ga(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=xv(Ds(i),t,e),pa(i,t,e,n,s,r,2)):a===2&&vv(i,t,e,n,s,r):pa(Ds(i),t,e,n,s,r,1);break}}}function mv(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ur(s,o,r,c,a,l,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,v=o>c?o>l?o:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,x=wh(d,p,t,e,n),y=wh(v,m,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=x&&M&&M.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&ur(o,h,c,u,l,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ur(o,h,c,u,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=x;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&ur(o,h,c,u,l,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ur(o,h,c,u,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ic(s,r)&&gd(s,n,n.next,r)&&ma(s,r)&&ma(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ga(n),ga(n.next),n=i=r),n=n.next}while(n!==i);return Ds(n)}function vv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Av(a,o)){let c=xd(a,o);a=Ds(a,a.next),c=Ds(c,c.next),pa(a,t,e,n,s,r,0),pa(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yv(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=md(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Tv(l));for(s.sort(_v),r=0;r<s.length;r++)e=Mv(s[r],e);return e}function _v(i,t){return i.x-t.x}function Mv(i,t){let e=bv(i,t);if(!e)return t;let n=xd(e,i);return Ds(n,n.next),Ds(e,e.next)}function bv(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ur(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),ma(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&wv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function wv(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Ev(i,t,e,n){let s=i;do s.z===0&&(s.z=wh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sv(s)}function Sv(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function wh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ur(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Av(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rv(i,t)&&(ma(i,t)&&ma(t,i)&&Cv(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||ic(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ic(i,t){return i.x===t.x&&i.y===t.y}function gd(i,t,e,n){let s=po(Ve(i,t,e)),r=po(Ve(i,t,n)),a=po(Ve(e,n,i)),o=po(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&fo(i,e,t)||r===0&&fo(i,n,t)||a===0&&fo(e,i,n)||o===0&&fo(e,t,n))}function fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function po(i){return i>0?1:i<0?-1:0}function Rv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Cv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xd(i,t){let e=new Eh(i.i,i.x,i.y),n=new Eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gf(i,t,e,n){let s=new Eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Iv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var aa=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wf(t),Xf(n,t);let a=t.length;e.forEach(Wf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Xf(n,e[c]);let o=pv.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Wf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Us=class i extends oe{constructor(t=new ms([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Pv,_,M=!1,w,E,S,A;x&&(_=x.getSpacedPoints(h),M=!0,f=!1,w=x.computeFrenetFrames(h,!1),E=new U,S=new U,A=new U),f||(m=0,d=0,p=0,v=0);let T=o.extractPoints(l),b=T.shape,R=T.holes;if(!aa.isClockWise(b)){b=b.reverse();for(let rt=0,vt=R.length;rt<vt;rt++){let F=R[rt];aa.isClockWise(F)&&(R[rt]=F.reverse())}}let N=aa.triangulateShape(b,R),B=b;for(let rt=0,vt=R.length;rt<vt;rt++){let F=R[rt];b=b.concat(F)}function G(rt,vt,F){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(vt,F)}let H=b.length,$=N.length;function V(rt,vt,F){let Bt,_t,Ct,Mt=rt.x-vt.x,Wt=rt.y-vt.y,Rt=F.x-rt.x,P=F.y-rt.y,C=Mt*Mt+Wt*Wt,J=Mt*P-Wt*Rt;if(Math.abs(J)>Number.EPSILON){let et=Math.sqrt(C),mt=Math.sqrt(Rt*Rt+P*P),it=vt.x-Wt/et,Lt=vt.y+Mt/et,wt=F.x-P/mt,L=F.y+Rt/mt,O=((wt-it)*P-(L-Lt)*Rt)/(Mt*P-Wt*Rt);Bt=it+Mt*O-rt.x,_t=Lt+Wt*O-rt.y;let k=Bt*Bt+_t*_t;if(k<=2)return new gt(Bt,_t);Ct=Math.sqrt(k/2)}else{let et=!1;Mt>Number.EPSILON?Rt>Number.EPSILON&&(et=!0):Mt<-Number.EPSILON?Rt<-Number.EPSILON&&(et=!0):Math.sign(Wt)===Math.sign(P)&&(et=!0),et?(Bt=-Wt,_t=Mt,Ct=Math.sqrt(C)):(Bt=Mt,_t=Wt,Ct=Math.sqrt(C/2))}return new gt(Bt/Ct,_t/Ct)}let ht=[];for(let rt=0,vt=B.length,F=vt-1,Bt=rt+1;rt<vt;rt++,F++,Bt++)F===vt&&(F=0),Bt===vt&&(Bt=0),ht[rt]=V(B[rt],B[F],B[Bt]);let nt=[],X,ft=ht.concat();for(let rt=0,vt=R.length;rt<vt;rt++){let F=R[rt];X=[];for(let Bt=0,_t=F.length,Ct=_t-1,Mt=Bt+1;Bt<_t;Bt++,Ct++,Mt++)Ct===_t&&(Ct=0),Mt===_t&&(Mt=0),X[Bt]=V(F[Bt],F[Ct],F[Mt]);nt.push(X),ft=ft.concat(X)}for(let rt=0;rt<m;rt++){let vt=rt/m,F=d*Math.cos(vt*Math.PI/2),Bt=p*Math.sin(vt*Math.PI/2)+v;for(let _t=0,Ct=B.length;_t<Ct;_t++){let Mt=G(B[_t],ht[_t],Bt);yt(Mt.x,Mt.y,-F)}for(let _t=0,Ct=R.length;_t<Ct;_t++){let Mt=R[_t];X=nt[_t];for(let Wt=0,Rt=Mt.length;Wt<Rt;Wt++){let P=G(Mt[Wt],X[Wt],Bt);yt(P.x,P.y,-F)}}}let Tt=p+v;for(let rt=0;rt<H;rt++){let vt=f?G(b[rt],ft[rt],Tt):b[rt];M?(S.copy(w.normals[0]).multiplyScalar(vt.x),E.copy(w.binormals[0]).multiplyScalar(vt.y),A.copy(_[0]).add(S).add(E),yt(A.x,A.y,A.z)):yt(vt.x,vt.y,0)}for(let rt=1;rt<=h;rt++)for(let vt=0;vt<H;vt++){let F=f?G(b[vt],ft[vt],Tt):b[vt];M?(S.copy(w.normals[rt]).multiplyScalar(F.x),E.copy(w.binormals[rt]).multiplyScalar(F.y),A.copy(_[rt]).add(S).add(E),yt(A.x,A.y,A.z)):yt(F.x,F.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){let vt=rt/m,F=d*Math.cos(vt*Math.PI/2),Bt=p*Math.sin(vt*Math.PI/2)+v;for(let _t=0,Ct=B.length;_t<Ct;_t++){let Mt=G(B[_t],ht[_t],Bt);yt(Mt.x,Mt.y,u+F)}for(let _t=0,Ct=R.length;_t<Ct;_t++){let Mt=R[_t];X=nt[_t];for(let Wt=0,Rt=Mt.length;Wt<Rt;Wt++){let P=G(Mt[Wt],X[Wt],Bt);M?yt(P.x,P.y+_[h-1].y,_[h-1].x+F):yt(P.x,P.y,u+F)}}}K(),at();function K(){let rt=s.length/3;if(f){let vt=0,F=H*vt;for(let Bt=0;Bt<$;Bt++){let _t=N[Bt];Ot(_t[2]+F,_t[1]+F,_t[0]+F)}vt=h+m*2,F=H*vt;for(let Bt=0;Bt<$;Bt++){let _t=N[Bt];Ot(_t[0]+F,_t[1]+F,_t[2]+F)}}else{for(let vt=0;vt<$;vt++){let F=N[vt];Ot(F[2],F[1],F[0])}for(let vt=0;vt<$;vt++){let F=N[vt];Ot(F[0]+H*h,F[1]+H*h,F[2]+H*h)}}n.addGroup(rt,s.length/3-rt,0)}function at(){let rt=s.length/3,vt=0;bt(B,vt),vt+=B.length;for(let F=0,Bt=R.length;F<Bt;F++){let _t=R[F];bt(_t,vt),vt+=_t.length}n.addGroup(rt,s.length/3-rt,1)}function bt(rt,vt){let F=rt.length;for(;--F>=0;){let Bt=F,_t=F-1;_t<0&&(_t=rt.length-1);for(let Ct=0,Mt=h+m*2;Ct<Mt;Ct++){let Wt=H*Ct,Rt=H*(Ct+1),P=vt+Bt+Wt,C=vt+_t+Wt,J=vt+_t+Rt,et=vt+Bt+Rt;Gt(P,C,J,et)}}}function yt(rt,vt,F){c.push(rt),c.push(vt),c.push(F)}function Ot(rt,vt,F){zt(rt),zt(vt),zt(F);let Bt=s.length/3,_t=y.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);Kt(_t[0]),Kt(_t[1]),Kt(_t[2])}function Gt(rt,vt,F,Bt){zt(rt),zt(vt),zt(Bt),zt(vt),zt(F),zt(Bt);let _t=s.length/3,Ct=y.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Kt(Ct[0]),Kt(Ct[1]),Kt(Ct[3]),Kt(Ct[1]),Kt(Ct[2]),Kt(Ct[3])}function zt(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function Kt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ho[s.type]().fromJSON(s)),new i(n,t.options)}},Pv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,c),new gt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new gt(a,1-c),new gt(l,1-u),new gt(f,1-p),new gt(v,1-x)]:[new gt(o,1-c),new gt(h,1-u),new gt(d,1-p),new gt(m,1-x)]}};function Lv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wo=class i extends bh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Pn=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,f=new U,d=[],p=[],v=[],m=[];for(let x=0;x<=n;x++){let y=[],_=x/n,M=0;x===0&&a===0?M=.5/e:x===n&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let E=w/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+M,1-_),y.push(l++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let _=h[x][y+1],M=h[x][y],w=h[x+1][y],E=h[x+1][y+1];(x!==0||a>0)&&d.push(_,M,E),(x!==n-1||c<Math.PI)&&d.push(M,w,E)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ye=class i extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let v=p/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let v=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,x=(s+1)*(d-1)+p,y=(s+1)*d+p;a.push(v,m,y),a.push(m,x,y)}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Tr=class i extends oe{constructor(t=new Bo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new gt,h=new U,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),x()}function m(_){h=t.getPointAt(_/e,h);let M=a.normals[_],w=a.binormals[_];for(let E=0;E<=s;E++){let S=E/s*Math.PI*2,A=Math.sin(S),T=-Math.cos(S);c.x=T*M.x+A*w.x,c.y=T*M.y+A*w.y,c.z=T*M.z+A*w.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function x(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){let w=(s+1)*(_-1)+(M-1),E=(s+1)*_+(M-1),S=(s+1)*_+M,A=(s+1)*(_-1)+M;p.push(w,E,A),p.push(E,S,A)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)l.x=_/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ho[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ce=class extends mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xa=class extends ce{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xo=class extends mi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function mo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sh=class extends Ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ku:r=t,o=2*e-n;break;case Bu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ku:a=t,c=2*n-e;break;case Bu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,x=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+y*a[l+w]+_*a[c+w]+M*a[u+w];return r}},Th=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Ah=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(e,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case th:e=this.InterpolantFactoryMethodLinear;break;case Fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Dv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=th;var Ns=class extends si{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Mo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends si{};Rh.prototype.ValueTypeName="color";var Ch=class extends si{};Ch.prototype.ValueTypeName="number";var Ih=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Te.slerpFlat(r,0,a,l-o,a,l,c);return r}},qo=class extends si{InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends si{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Mo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends si{};Ph.prototype.ValueTypeName="vector";var qf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Lh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Uv=new Lh,va=class{constructor(t){this.manager=t!==void 0?t:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Dh=class extends Error{constructor(t,e){super(t),this.response=e}},Uh=class extends va{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=qf.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Oi[t]!==void 0){Oi[t].push({onLoad:e,onProgress:n,onError:s});return}Oi[t]=[],Oi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Oi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(x){y();function y(){u.read().then(({done:_,value:M})=>{if(_)x.close();else{v+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let E=0,S=h.length;E<S;E++){let A=h[E];A.onProgress&&A.onProgress(w)}x.enqueue(M),y()}},_=>{x.error(_)})}}});return new Response(m)}else throw new Dh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{qf.add(t,l);let h=Oi[t];delete Oi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Oi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Oi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Yo=class extends va{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Yi,o=new Uh(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:kn,a.wrapT=l.wrapT!==void 0?l.wrapT:kn,a.magFilter=l.magFilter!==void 0?l.magFilter:ze,a.minFilter=l.minFilter!==void 0?l.minFilter:ze,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=an),l.mipmapCount===1&&(a.minFilter=ze),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,e&&e(a,l)},n,s),a}};var ya=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var gl=new Ht,Yf=new U,$f=new U,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yf),$f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($f),e.updateMatrixWorld(),gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nh=class extends $o{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=wo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Zo=class extends ya{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zh=class extends $o{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ko=class extends ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Jo=class extends ya{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var jo=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Jh="\\[\\]\\.:\\/",Nv=new RegExp("["+Jh+"]","g"),jh="[^"+Jh+"]",zv="[^"+Jh.replace("\\.","")+"]",Fv=/((?:WC+[\/:])*)/.source.replace("WC",jh),kv=/(WCOD+)?/.source.replace("WCOD",zv),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),Ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),Hv=new RegExp("^"+Fv+kv+Bv+Ov+"$"),Vv=["material","materials","bones","map"],Fh=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nv,"")}static parseTrackName(t){let e=Hv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Fh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kh);var sc=class{start(){if(this.c){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=this.g=t.createGain();e.gain.value=.5,e.connect(t.destination),this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.eng=t.createGain(),this.eng.gain.value=0,this.lp.connect(this.eng),this.eng.connect(e),this.osc=[["sawtooth",.5,.4],["square",.25,.22],["sawtooth",1.01,.2],["triangle",2,.15]].map(([a,o,c])=>{let l=t.createOscillator(),h=t.createGain();return l.type=a,h.gain.value=c,l.connect(h),h.connect(this.lp),l.start(),[l,o]});let n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;let r=(a,o,c)=>{let l=t.createBufferSource(),h=t.createBiquadFilter(),u=t.createGain();return l.buffer=n,l.loop=!0,h.type=a,h.frequency.value=o,h.Q.value=c,u.gain.value=0,l.connect(h),h.connect(u),u.connect(e),l.start(),[u,h]};this.wind=r("lowpass",500,.3),this.tyre=r("bandpass",900,.8)}update(t,e,n){if(!this.c)return;let s=this.c.currentTime,r=45+t.rpm*190;for(let[a,o]of this.osc)a.frequency.setTargetAtTime(r*o*1.5,s,.03);this.lp.frequency.setTargetAtTime(260+t.rpm*1500+e*900,s,.05),this.eng.gain.setTargetAtTime(n?.1+e*.13:0,s,.06),this.wind[0].gain.setTargetAtTime(n?Math.min(.3,t.speed*t.speed*6e-5):.01,s,.1),this.wind[1].frequency.setTargetAtTime(300+t.speed*14,s,.1),this.tyre[0].gain.setTargetAtTime(n&&!t.air?Math.min(.3,t.slip*.5+(t.surf===1?t.speed*.003:0)):0,s,.05),this.tyre[1].frequency.setTargetAtTime(t.surf===0?1100:t.surf===1?420:2300,s,.05)}siren(t){if(this.c){if(!this.sr){if(!t)return;let e=this.c.createOscillator(),n=this.c.createOscillator(),s=this.c.createGain();this.sr=this.c.createGain(),this.sr.gain.value=0,e.type="triangle",e.frequency.value=900,n.frequency.value=.45,s.gain.value=330,n.connect(s),s.connect(e.frequency),e.connect(this.sr),this.sr.connect(this.g),e.start(),n.start()}this.sr.gain.setTargetAtTime(t*.16,this.c.currentTime,.15)}}beep(t,e=.15){if(!this.c)return;let n=this.c.createOscillator(),s=this.c.createGain(),r=this.c.currentTime;n.frequency.value=t,s.gain.setValueAtTime(.16,r),s.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(s),s.connect(this.g),n.start(),n.stop(r+e)}burst(t,e,n,s,r){if(!this.c||r<.02)return;let a=this.c,o=a.currentTime,c=a.createBufferSource(),l=a.createBiquadFilter(),h=a.createGain();if(!this.nb){this.nb=a.createBuffer(1,a.sampleRate,a.sampleRate);let u=this.nb.getChannelData(0);for(let f=0;f<u.length;f++)u[f]=Math.random()*2-1}c.buffer=this.nb,l.type=t,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(n,o+s),h.gain.setValueAtTime(r,o),h.gain.exponentialRampToValueAtTime(.001,o+s),c.connect(l),l.connect(h),h.connect(this.g),c.start(o,Math.random()*.4),c.stop(o+Math.min(s,.58))}shot(t){this.burst("bandpass",2600,500,.08,t*.5)}whoosh(t){this.burst("bandpass",500,2200,.5,t*.5)}boom(t){this.burst("lowpass",1800,60,.58,t*1.3),this.thump(t)}knock(t,e){if(this.burst("bandpass",e?1900:700,e?420:160,e?.22:.12,t*.8),e&&this.c){let n=this.c.currentTime,s=this.c.createOscillator(),r=this.c.createGain();s.type="triangle",s.frequency.value=340+Math.random()*420,r.gain.setValueAtTime(t*.12,n),r.gain.exponentialRampToValueAtTime(8e-4,n+.45),s.connect(r),r.connect(this.g),s.start(n),s.stop(n+.5)}}thump(t){if(!this.c)return;let e=this.c.createOscillator(),n=this.c.createGain(),s=this.c.currentTime;e.frequency.setValueAtTime(120,s),e.frequency.exponentialRampToValueAtTime(35,s+.2),n.gain.setValueAtTime(t*.6,s),n.gain.exponentialRampToValueAtTime(.001,s+.25),e.connect(n),n.connect(this.g),e.start(),e.stop(s+.3)}};function de(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new oe,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let p=vd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function vd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new te(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);o.setComponent(f+u,p,v)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var _a=new U;function qn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;_a.copy(t),_a[n]=0,_a.normalize();let l=.5*a/(a+o),h=1-_a.angleTo(i)/c;return Math.sign(_a[e])===1?h*l:o/(a+o)+l+l*(1-h)}var rc=class extends ee{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new U,c=new U,l=new U(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new U,v=.5/s;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*r,h[m+1]=l.y*Math.sign(o.y)+c.y*r,h[m+2]=l.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),f[x+0]=qn(p,c,"z","y",r,n),f[x+1]=1-qn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[x+0]=1-qn(p,c,"z","y",r,n),f[x+1]=1-qn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[x+0]=1-qn(p,c,"x","z",r,t),f[x+1]=qn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[x+0]=1-qn(p,c,"x","z",r,t),f[x+1]=1-qn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[x+0]=1-qn(p,c,"x","y",r,t),f[x+1]=1-qn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[x+0]=qn(p,c,"x","y",r,t),f[x+1]=1-qn(p,c,"y","x",r,e);break}}};function Ze(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var j=(i,t=0,e=1)=>i<t?t:i>e?e:i,ot=(i,t,e)=>i+(t-i)*e,fe=(i,t,e)=>{let n=j((e-i)/(t-i));return n*n*(3-2*n)},gs=class{constructor(t){let e=Ze(t),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){let r=e()*(s+1)|0,a=n[s];n[s]=n[r],n[r]=a}this.p=new Uint8Array(512),this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let s=0;s<512;s++)this.p[s]=n[s&255];for(let s=0;s<256;s++){let r=e()*Math.PI*2;this.gx[s]=Math.cos(r),this.gy[s]=Math.sin(r)}}n(t,e,n=0){let s=Math.floor(t),r=Math.floor(e),a=t-s,o=e-r,c=s+1,l=r+1;n&&(s=(s%n+n)%n,c=(c%n+n)%n,r=(r%n+n)%n,l=(l%n+n)%n);let h=this.p,u=this.gx,f=this.gy,d=h[h[s&255]+(r&255)],p=h[h[c&255]+(r&255)],v=h[h[s&255]+(l&255)],m=h[h[c&255]+(l&255)],x=a*a*a*(a*(a*6-15)+10),y=o*o*o*(o*(o*6-15)+10),_=u[d]*a+f[d]*o,M=u[p]*(a-1)+f[p]*o,w=u[v]*a+f[v]*(o-1),E=u[m]*(a-1)+f[m]*(o-1),S=_+(M-_)*x;return(S+(w+(E-w)*x-S)*y)*1.5}fbm(t,e,n=5,s=0){let r=0,a=.5;for(let o=0;o<n;o++)r+=a*this.n(t,e,s),t*=2,e*=2,s*=2,a*=.5;return r}ridged(t,e,n=5,s=0){let r=0,a=.5,o=1;for(let c=0;c<n;c++){let l=1-Math.abs(this.n(t,e,s));l*=l,r+=a*l*o,o=j(l*1.6),t*=2,e*=2,s*=2,a*=.5}return r}cell(t,e,n){let s=Math.floor(t),r=Math.floor(e),a=9,o=9;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=s+l,u=r+c,f=this.p[this.p[(h%n+n)%n&255]+((u%n+n)%n&255)],d=h+.5+this.gx[f]*.45-t,p=u+.5+this.gy[f]*.45-e,v=Math.sqrt(d*d+p*p);v<a?(o=a,a=v):v<o&&(o=v)}return o-a}};var hn={uTime:{value:0},uSSS:{value:1},uNrm:{value:1},uRefl:{value:1},uSoft:{value:1},tRefl:{value:null},tRip:{value:null},uRip:{value:new Me(0,0,1,0)},tDyn:{value:null},uDyn:{value:0},uReflM:{value:new Ht},uSnowLit:{value:new Pt(1,1,1)}};function yd(i){let t="shadowmap_pars_fragment",e=ae[t],n=e.indexOf("float getShadow("),s=e.indexOf("vec2 cubeToUV");if(n<0||s<0)throw new Error("three.js shadow chunk changed");ae[t]=e.slice(0,n).replace("unpackRGBAToDepth( texture2D( depths, uv ) )","unpackRGBAToDepth( textureLod( depths, uv, 0. ) )")+`
  uniform float uSoft;
  float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
    vec3 c = shadowCoord.xyz / shadowCoord.w; c.z += shadowBias;
    vec2 e = min( c.xy, 1.0 - c.xy );
    if ( min( e.x, e.y ) <= 0.0 || c.z > 1.0 ) return 1.0;
    float fade = smoothstep( 0.0, 0.08, min( e.x, e.y ) );
    if ( uSoft < 0.5 ) return mix( 1.0, texture2DCompare( shadowMap, c.xy, c.z ), fade );
    float ang = 6.2831853 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
    vec2 px = 1.0 / shadowMapSize; float sum = 0.0, cnt = 0.0;
    for ( int i = 0; i < 4; i ++ ) {
      float r = sqrt( ( float( i ) + 0.5 ) / 4.0 ), t = ang + float( i ) * 2.399963;
      float d = unpackRGBAToDepth( textureLod( shadowMap, c.xy + vec2( cos( t ), sin( t ) ) * r * px * 9.0, 0. ) );
      if ( d < c.z ) { sum += d; cnt += 1.0; }
    }
    if ( cnt < 0.5 ) return 1.0;
    float pen = clamp( ( c.z - sum / cnt ) * 260.0, 1.3, 8.0 ), lit = 0.0;
    for ( int i = 0; i < ${i}; i ++ ) {
      float r = sqrt( ( float( i ) + 0.5 ) / ${i}.0 ), t = ang + float( i ) * 2.399963;
      lit += texture2DCompare( shadowMap, c.xy + vec2( cos( t ), sin( t ) ) * r * px * pen, c.z );
    }
    return mix( 1.0, lit / ${i}.0, fade );
  }
  `+e.slice(s)}var Ma=(i,t,e)=>`
  #include <lights_fragment_begin>
  { vec3 sL = directLight.direction; float sN = dot( normal, sL );
    float sW = max( 0.0, pow( saturate( ( sN + 0.55 ) / 1.55 ), 2.0 ) - saturate( sN ) ) * ${t.toFixed(2)};
    float sT = pow( saturate( dot( geometryViewDir, - normalize( sL + normal * 0.35 ) ) ), 5.0 ) * ${e.toFixed(2)};
    reflectedLight.directDiffuse += uSSS * ( sW + sT ) * directLight.color * diffuseColor.rgb * vec3( ${i} ); }`;function Ie(i,t,e){return i.onBeforeCompile=n=>{for(let s in hn)n.uniforms[s]=hn[s];t&&t(n),n.fragmentShader=`uniform float uSSS, uNrm, uTime;
`+n.fragmentShader},i.customProgramCacheKey=()=>e,i}var ri=(i,t="std")=>Ie(new ce(i),null,t),ac=`uniform sampler2D tRip; uniform vec4 uRip;
  vec2 ripple( vec2 p, float dist ){
    vec2 g = ( vec2( sin( p.x * 2.1 + p.y * 1.3 + uTime * 1.9 ) + sin( p.x * 4.7 - p.y * 2.9 - uTime * 2.7 ) * .6, cos( p.y * 2.3 - p.x * 1.1 + uTime * 1.6 ) + sin( p.y * 5.1 + p.x * 3.3 + uTime * 3.1 ) * .6 ) ) * .016 * smoothstep( 140., 10., dist );
    if( uRip.w > .5 ){ vec2 q = ( p - uRip.xy ) / uRip.z + .5; vec2 e = min( q, 1. - q ); if( min( e.x, e.y ) > .01 ){ float t = 1. / float( textureSize( tRip, 0 ).x );
      g += vec2( textureLod( tRip, q + vec2( t, 0. ), 0. ).r - textureLod( tRip, q - vec2( t, 0. ), 0. ).r, textureLod( tRip, q + vec2( 0., t ), 0. ).r - textureLod( tRip, q - vec2( 0., t ), 0. ).r ) / ( 2. * t * uRip.z ) * 1.5; } }
    return g; }`;var _d={kestrel:{engine:"4.6 V8",mass:1480,wf:.42,cg:.43,spin:.94,torque:[[1e3,320],[2500,420],[4e3,490],[6e3,545],[7500,520],[8500,480],[9e3,430]],idle:1e3,ie:.13,gears:[3.08,2.19,1.63,1.29,1.03,.84,.69],final:4.44,eff:.88,shift:.07,awd:.3,lsd:.5,cda:.68,cla:.7,crr:.013,fr:2.05,rr:2.2,damp:.75,arb:[28,22],grip:1.16,ice:.9,drift:.9,brk:1.62,bias:.58},nordwind:{engine:"3.8 flat-six twin-turbo",mass:1640,wf:.39,cg:.46,spin:1.04,torque:[[1e3,350],[2e3,680],[2500,750],[4500,750],[6e3,680],[6750,610],[7200,500]],idle:850,ie:.16,gears:[3.91,2.29,1.58,1.18,.94,.79,.62],final:3.44,eff:.86,shift:.06,awd:.36,lsd:.5,cda:.69,cla:.6,crr:.013,fr:1.9,rr:2.1,damp:.75,arb:[30,20],grip:1.13,ice:1.05,drift:.8,brk:1.62,bias:.54},corsair:{engine:"5.9 V12",mass:1720,wf:.48,cg:.47,spin:1.02,torque:[[1e3,350],[2500,470],[4e3,540],[5500,575],[7e3,555],[8e3,505],[8400,440]],idle:900,ie:.2,gears:[3.15,2.18,1.57,1.19,.94,.76,.62],final:4.18,eff:.9,shift:.1,awd:0,lsd:.45,cda:.7,cla:.35,crr:.013,fr:1.75,rr:1.85,damp:.72,arb:[28,20],grip:1.08,ice:.85,drift:1.15,brk:1.54,bias:.6},meridian:{engine:"3.0 V6 turbo",mass:1720,wf:.61,cg:.54,spin:1.04,torque:[[1e3,250],[1800,450],[4500,450],[5500,415],[6300,360],[6800,290]],idle:750,ie:.18,gears:[3.95,2.3,1.55,1.16,.88,.69,.56],final:3.3,eff:.92,shift:.18,awd:1,lsd:.3,cda:.68,cla:.05,crr:.012,fr:1.45,rr:1.55,damp:.68,arb:[22,26],grip:.98,ice:1.05,drift:.85,brk:1.34,bias:.68},halden:{engine:"6.2 V8",mass:1890,wf:.53,cg:.54,spin:1.05,torque:[[1e3,400],[2500,520],[4200,590],[5200,570],[6e3,530],[6500,450]],idle:700,ie:.26,gears:[2.97,2.07,1.43,1,.76,.6],final:3.7,eff:.9,shift:.2,awd:0,lsd:.35,cda:.82,cla:.1,crr:.014,fr:1.5,rr:1.55,damp:.65,arb:[24,16],grip:1,ice:.9,drift:1.2,brk:1.37,bias:.63},varg:{engine:"2.5 flat-four turbo",mass:1520,wf:.57,cg:.52,spin:.98,torque:[[1e3,200],[2500,400],[3500,440],[5e3,420],[6500,340],[7200,260]],idle:900,ie:.13,gears:[3.6,2.38,1.74,1.32,1.03,.82],final:4.1,eff:.85,shift:.12,awd:.48,lsd:.6,cda:.79,cla:.45,crr:.015,fr:1.7,rr:1.75,damp:.72,arb:[20,24],grip:1.03,ice:1.4,drift:.95,brk:1.42,bias:.6},aurelion:{engine:"8.0 W16 quad-turbo",mass:1995,wf:.44,cg:.45,spin:.98,torque:[[1e3,700],[2e3,1500],[6e3,1500],[6700,1420],[7e3,1200]],idle:800,ie:.45,gears:[2.9,1.95,1.42,1.1,.88,.72,.58],final:3.55,eff:.85,shift:.07,awd:.4,lsd:.6,cda:.76,cla:.8,crr:.014,fr:2.05,rr:2.2,damp:.78,arb:[32,26],grip:1.18,ice:1,drift:.8,brk:1.68,bias:.57},njord:{engine:"4.0 V8 twin-turbo hybrid",mass:1560,wf:.43,cg:.41,spin:.94,torque:[[500,1100],[3e3,1280],[5500,1280],[7e3,1200],[8250,1080],[8500,880]],idle:1e3,ie:.2,gears:[2.95,2.05,1.55,1.22,.98,.8,.66],final:3.7,eff:.88,shift:.04,awd:.36,lsd:.6,cda:.74,cla:1.5,crr:.014,fr:2.4,rr:2.55,damp:.8,arb:[34,28],grip:1.22,ice:.86,drift:.85,brk:1.8,bias:.57},rossano:{engine:"3.9 V8 twin-turbo",mass:1500,wf:.41,cg:.43,spin:.94,torque:[[1e3,350],[2e3,640],[3250,770],[5500,770],[7e3,680],[8e3,610],[8200,480]],idle:900,ie:.15,gears:[3.08,2.19,1.63,1.29,1.03,.84,.67],final:3.95,eff:.91,shift:.05,awd:0,lsd:.55,cda:.76,cla:1.1,crr:.013,fr:2.15,rr:2.3,damp:.76,arb:[28,22],grip:1.19,ice:.88,drift:1.05,brk:1.68,bias:.57},torrente:{engine:"6.5 V12",mass:1690,wf:.43,cg:.43,spin:.98,torque:[[1e3,420],[3e3,580],[5500,700],[6750,720],[8e3,680],[8500,645],[8700,560]],idle:1e3,ie:.2,gears:[3.1,2.2,1.65,1.3,1.04,.85,.69],final:3.9,eff:.86,shift:.09,awd:.36,lsd:.55,cda:.76,cla:.9,crr:.014,fr:2.15,rr:2.25,damp:.76,arb:[30,24],grip:1.17,ice:.95,drift:.9,brk:1.66,bias:.58},valken:{engine:"4.0 V8 twin-turbo",mass:1600,wf:.47,cg:.46,spin:.98,torque:[[1e3,300],[1900,640],[2100,700],[5500,700],[6250,650],[7e3,540]],idle:800,ie:.17,gears:[3.4,2.19,1.63,1.29,1.03,.84,.68],final:3.45,eff:.9,shift:.09,awd:0,lsd:.5,cda:.8,cla:1.2,crr:.013,fr:2,rr:2.05,damp:.75,arb:[28,20],grip:1.14,ice:.85,drift:1.12,brk:1.62,bias:.6},brenner:{engine:"4.0 V8 twin-turbo",mass:1880,wf:.54,cg:.53,spin:1.04,torque:[[1e3,340],[1800,680],[5500,680],[6e3,630],[6800,540],[7200,440]],idle:750,ie:.2,gears:[4.2,2.6,1.75,1.32,1.02,.82,.66],final:3.2,eff:.86,shift:.12,awd:.38,lsd:.45,cda:.75,cla:.12,crr:.013,fr:1.65,rr:1.7,damp:.7,arb:[26,22],grip:1.09,ice:1.1,drift:1.05,brk:1.5,bias:.61}};var ai=9.81,tu=.6,Gv=[1.08,.72,.36,.5],Wv=[0,.35,.1,.9],xs=60/(2*Math.PI),Md=1.5,Xv=[.222,.17],Qh=.115,bd=i=>Math.sin(1.45*Math.atan(1.886*i)),_i={h:0,surf:0,rd:0},qv={arena:!0,ground:(i,t,e)=>(e.h=e.surf=e.rd=0,e),hit(){}},ba=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let n=i[e-1],s=i[e];return n[1]+(s[1]-n[1])*(t-n[0])/(s[0]-n[0])}return 0},wd=new WeakMap;function bi(i){let t=wd.get(i);if(t)return t;let e=i.torque,n=e[e.length-1][0],s=i.power||1,r=i.gears.map(x=>x*i.final),a=0,o=0;for(let x=1e3;x<=n;x+=25){let y=ba(e,x)*s;a=Math.max(a,y*x/xs/1e3),o=Math.max(o,y)}let c=r.map((x,y)=>{let _=r[y+1];if(!_)return 1/0;for(let M=n*.5;M<n*.985;M+=25)if(ba(e,M*_/x)*_>ba(e,M)*x)return M;return n*.985}),l=r.map((x,y)=>y?c[y-1]*(x/r[y-1])*.88:0),h=x=>{let y=0;for(let _ of r){let M=x/i.R*_*xs;M<=n&&(y=Math.max(y,ba(e,Math.max(M,i.idle))*s*_*i.eff/i.R))}return y/i.mass},u=x=>tu*i.cda*x*x/i.mass+i.crr*ai,f=10;for(;f<160&&h(f)>u(f);)f+=.05;let d=i.wb*(1-i.wf),p=i.wb*i.wf,v=2*Math.PI*i.fr,m=2*Math.PI*i.rr;return t={red:n,kw:a,hp:a*1.341,peak:o,ratio:r,up:c,down:l,pull:h,drag:u,top:f,a:d,b:p,n0:[ai*i.wf/2,ai*(1-i.wf)/2],sag:[ai/(v*v),ai/(m*m)],k:[v*v*i.wf/2,m*m*(1-i.wf)/2],c:[i.damp*v*i.wf,i.damp*m*(1-i.wf)],kz:d*p*i.spin,kp:d*p*i.spin*.96,kr:.14*i.W*i.W,launch:Math.min(n*.62,Math.max(2200,e.find(x=>x[1]>o/s*.86)[0])),drive:i.awd<=0?"RWD":i.awd>=1?"FWD":"AWD"},wd.set(i,t),t}function Ed(i){let t=bi(i);if(t.bench)return t.bench;let e=new Mi(i,qv),n=1/120,s={throttle:1,brake:0,steer:0,hand:!1},r=0;for(;e.speed<27.78&&r<30;)e.step(n,s),r+=n;s.throttle=0,s.brake=1;let a=e.z,o=0;for(;e.speed>.7&&o++<1200;)e.step(n,s);return t.bench={t100:r,stop:e.z-a,top:t.top*3.6,hp:t.hp}}var Mi=class{constructor(t,e){this.hits=[],this.w=e,this.abs=this.tc=!0,this.manual=!1,this.wh=[0,1,2,3].map(()=>({h:0,c:0,n:0,surf:0,x:0,z:0,off:0,slip:0,om:0,rot:0,k:0})),this.setSpec(t),this.reset(0,0,0)}setSpec(t){this.s=t;let e=this.d=bi(t);this.a=e.a,this.b=e.b,this.tr=t.W/2-t.tw/2-.02,this.g>t.gears.length&&(this.g=t.gears.length)}reset(t,e,n){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=this.r=this.steer=0,this.y=this.w.ground(t,e,_i).h,this.surf=_i.surf,this.rd=_i.rd;let s=this.d;this.speed=this.braking=this.vF=this.vS=this.slip=this.wspin=this.ax=this.ay=this.vp=this.vr=0,this.air=!1,this.bump=0,this.g=this.gear=1,this.rpm=this.s.idle/s.red,this.erpm=this.s.idle,this.landed=0,this.wheelRot=0,this.airT=0,this.shiftT=this.hold=0,this.want=0,this.fresh=!0;let r=Math.sin(n),a=Math.cos(n);this.wh.forEach((c,l)=>{let h=l<2?0:1,u=h?-this.b:this.a,f=l%2?-this.tr:this.tr;c.h=this.w.ground(t+r*u+a*f,e+a*u-r*f,_i).h,c.c=s.sag[h],c.n=s.n0[h],c.off=c.slip=c.om=c.k=0});let o=this.wh.map(c=>c.h);this.pitch=Math.atan((o[0]+o[1]-o[2]-o[3])/2/this.s.wb),this.y=(o[2]+o[3])/2+Math.sin(this.pitch)*this.b,this.roll=Math.atan((o[0]+o[2]-o[1]-o[3])/2/(2*this.tr))}shift(t){let e=j(this.g+t,1,this.d.ratio.length);return e===this.g||this.gear===0||Math.abs(this.vF)/this.s.R*this.d.ratio[e-1]*xs>this.d.red*1.02?!1:(this.g=this.gear=e,this.shiftT=this.s.shift,!0)}engine(t,e,n,s){let r=this.s,a=this.d,o=this.wh,c=(o[0].om+o[1].om)/2,l=(o[2].om+o[3].om)/2,h=r.awd<=0?l:r.awd>=1?c:c*r.awd+l*(1-r.awd);if(this.hold-=t,this.shiftT>0&&(this.shiftT-=t),this.manual&&this.g>1&&Math.abs(s)<1&&e<.1&&(this.g=1),!n&&!this.manual&&this.shiftT<=0&&this.hold<=0&&!this.air){let x=ot(this.braking?.72:.5,1,j(e*1.25)),y=Math.abs(s)/r.R*a.ratio[this.g-1]*xs,_=this.g,M=Math.abs(h)*a.ratio[this.g-1]*xs;if(_<a.ratio.length&&this.slip<.35&&(y>a.up[_-1]*x||M>a.red*.98&&y>a.red*.5))_++;else if(M<a.down[_-1]*x*1.05)for(;_>1&&Math.abs(s)/r.R*a.ratio[_-1]*xs<a.down[_-1]*x;)_--;_!==this.g&&(this.g=_,this.shiftT=r.shift,this.hold=r.shift+.28)}this.gear=n?0:this.g;let u=a.ratio[n?0:this.g-1],f=Math.abs(h)*u*xs,d=ot(r.idle,a.launch,e),p=Math.max(f,d);if(this.erpm+=j(Math.min(p,a.red*1.03)-this.erpm,-a.red*7*t,a.red*9*t),this.ratio=u,this.locked=f>=d,this.shiftT>0)return 0;let v=r.power||1,m=f>a.red?0:ba(r.torque,Math.max(f,d))*v*e;return f>r.idle*1.15&&(m-=a.peak*(.05+.13*(f/a.red))*(1-e)),m*u*(m>0?r.eff:1)*(n?-1:1)/r.mass}step(t,e){let n=this.s,s=this.d,r=this.wh,a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=this.tr,l=Math.sin(this.pitch),h=Math.sin(this.roll),u=this.vx*a+this.vz*o,f=this.vx*o-this.vz*a,d=Math.hypot(u,f);if(this.fresh){this.fresh=!1;for(let $ of r)$.om=u/n.R;if(u>3){let $=1;for(;$<s.ratio.length&&u/n.R*s.ratio[$-1]*xs>s.up[$-1]*.8;)$++;this.g=this.gear=$}}this.w.ground(this.x,this.z,_i),this.surf=_i.surf,this.rd=_i.rd;let p=0,v=0,m=0,x=0;for(let $=0;$<4;$++){let V=r[$],ht=$<2?0:1,nt=ht?-this.b:this.a,X=$%2?-c:c,ft=s.sag[ht],Tt=s.k[ht];V.x=this.x+a*nt+o*X,V.z=this.z+o*nt-a*X,this.w.ground(V.x,V.z,_i),V.h=_i.h,V.surf=_i.surf;let K=this.y+nt*l+X*h,at=ft+V.h-K,bt=j((at-V.c)/t,-3,3);V.c=at,V.off=j(at-ft,-.13,.12);let yt=0;at>0&&(yt=Tt*at+s.c[ht]*bt+(at>ft+.09?(at-ft-.09)*Tt*5:0),yt=j(yt,0,34),x++),V.n=yt}for(let $=0;$<2;$++){let V=r[$*2],ht=r[$*2+1],nt=j((V.c-ht.c)*n.arb[$],-4,4);if(V.n>0&&ht.n>0){let X=j(nt,-V.n,ht.n);V.n+=X,ht.n-=X}}for(let $=0;$<4;$++){let V=r[$].n;p+=V,v+=($<2?this.a:-this.b)*V,m+=($%2?-c:c)*V}let y=this.air;this.air=x===0,this.airT=this.air?this.airT+t:0,y&&!this.air&&this.vy<-2.6&&(this.landed=Math.min(1,-this.vy/9));let _=d>4?Math.atan2(f,Math.abs(u)):0,M=ot(.62,.1,Math.pow(j(d/62),.62))*(this.surf===2?1.25:1),w=j(e.steer*M+j(_,-.6,.6)*(u>0?.62:0),-.66,.66);if(this.surf===2&&u>1.5){let $=Math.atan2(f+this.r*this.a,Math.max(u,2.5));w=j(w,$-.24,$+.24)}this.steer+=j(w-this.steer,-3.4*t,3.4*t);let E=0,S=0,A=!1;e.throttle>0&&(u<-.5?S=e.throttle:E=e.throttle),e.brake>0?u>.6||d>4&&u>-.6?S=e.brake:(A=!0,E=u>-11?e.brake*.6:0,S=0):u<-.5&&(A=!0),e.hand&&!e.throttle&&(E=0),this.braking=S;let T=this.engine(t,E,A,u)*(e.hand?0:1),b=Math.cos(this.steer),R=Math.sin(this.steer),D=0,N=0,B=0;if(this.air){this.slip=0;for(let $ of r)$.slip=$.k=0,$.om+=(u/n.R-$.om)*t*.8;for(let $=0;$<4;$++){let V=($<2?n.awd:1-n.awd)/2;V&&(r[$].om+=T*V*n.mass/(Md+n.ie*this.ratio*this.ratio*V)*t)}this.vp+=(j(Math.atan2(this.vy,Math.max(10,d)),-.3,.3)-this.pitch)*1.6*t-this.vp*1.2*t,this.vr+=-this.roll*3*t-this.vr*1.5*t}else{let $=j(d/2.5),V=Math.abs(this.steer),ht=this.tc?.9*(1-$)+$*(this.surf===2?j(1.02-V*.4-this.slip*.25,.7,1):j(.9-V*1.5-this.slip*1.3,.3,.9)):0,nt=1-j(Math.max(V*1.6,this.slip*2),0,.5),X=1+tu*n.cla*d*d/n.mass/ai,ft=Math.atan2(f-this.r*this.b,Math.max(Math.abs(u),2.5)),Tt=1.07*(1-.13*(n.drift-.8)*(E>0?1:0)),K=n.R,at=0;for(let Kt=0;Kt<4;Kt++){let rt=r[Kt],vt=Kt<2,F=vt?0:1,Bt=vt?this.a:-this.b,_t=Kt%2?-c:c,Ct=(vt?n.awd:1-n.awd)/2,Mt=Gv[rt.surf]*n.grip*(rt.surf===2?n.ice:1)*j(1.05-.05*(rt.n/s.n0[F]),.75,1.03)*rt.n*X*(vt?1:Tt),Wt=u-this.r*_t,Rt=f+this.r*Bt,P=vt?Wt*b+Rt*R:Wt,C=vt?Rt*b-Wt*R:Rt,J=Math.max(Math.abs(P),3),et=C/Math.max(Math.abs(P),2.5)/Xv[F],mt=(Md+(Ct&&this.locked?n.ie*this.ratio*this.ratio*Ct:0))/n.mass/t,it=T*Ct;if(ht&&Math.abs(it)>0){let Dt=Mt*ht*K+mt*t*Math.max(0,this.ax*Math.sign(it))/K;it=j(it,-Dt,Dt);let Et=rt.surf===2?.16:.09;rt.k*Math.sign(it)>Et&&(it*=j(1-(Math.abs(rt.k)-Et)*9,.08))}let Lt=S*n.brk*ai*(vt?n.bias:1-n.bias)*.5*K;Lt&&this.abs&&(Lt=Math.min(Lt,Mt*(vt?.96:.8)*nt*K),rt.k*Math.sign(P)<-.1&&(Lt*=j(1-(Math.abs(rt.k)-.1)*9,.05))),e.hand&&!vt&&(Lt=Math.max(Lt,Mt*1.25*K));let wt=rt.om,L=0,O=0,k=0;for(let Dt=0;Dt<2;Dt++){O=(wt*K-P)/J/Qh,k=Math.hypot(O,et)||1e-6;let Et=Mt*bd(k)/k/Qh/J,ie=mt+K*K*Et,z=(mt*rt.om+it+K*Et*P)/ie;Lt&&(z-=Math.sign(z)*Math.min(Math.abs(z),Lt/ie)),wt=Dt?z:(wt+z)/2}O=(wt*K-P)/J/Qh,k=Math.hypot(O,et)||1e-6,L=Mt*bd(k)/k,rt.om=wt,rt.k=(wt*K-P)/J;let W=L*O,ct=-L*et*(.08+.92*$),xt=vt?W*b-ct*R:W,dt=vt?ct*b+W*R:ct;D+=xt,N+=dt,B+=(Bt*dt-_t*xt)/s.kz,rt.slip=d>2.5||Math.abs(rt.k)>.3?Math.min(1.3,Math.max(0,(k-.62)*.55)):0,Ct&&E&&(at=Math.max(at,Math.abs(wt*K)-Math.abs(P)))}for(let Kt=0;Kt<2;Kt++)if(Kt?n.awd<1:n.awd>0){let rt=r[Kt*2],vt=r[Kt*2+1],F=(rt.om+vt.om)/2,Bt=this.r*c/K,_t=n.lsd*.3;rt.om+=(F-Bt-rt.om)*_t,vt.om+=(F+Bt-vt.om)*_t}this.wspin=ot(this.wspin,j(at/14)+(e.hand&&d>4?.2:0),.1);let bt=D,yt=N,Ot=j((r[0].h+r[1].h-r[2].h-r[3].h)/2/n.wb,-.6,.6),Gt=j((r[0].h+r[2].h-r[1].h-r[3].h)/2/(2*c),-.6,.6);D-=Math.sign(u)*Math.min(Math.abs(u)*4,n.crr*ai+Wv[this.surf]+tu*n.cda*u*u/n.mass)+ai*Ot*.95,N-=ai*Gt*.5,this.surf===1&&(D-=u*.055),this.surf===3&&(D-=u*Math.abs(u)*.014+u*.1),u+=D*t,f+=N*t,this.r=(this.r+B*t)*Math.exp(-1.5*t);let zt=j(1-(d-1.5)/4);zt>0&&(this.r=ot(this.r,u*Math.tan(this.steer)/n.wb,zt*Math.min(1,t*25)),f*=Math.exp(-zt*14*t)),!e.throttle&&!e.brake&&Math.abs(u)<.4&&(u*=.9,f*=.9,this.r*=.9,Math.abs(u)<.05&&(u=0)),v+=n.cg*j(bt,-14,14),m+=n.cg*j(yt,-14,14),this.ax=ot(this.ax,j(D,-14,14),.06),this.ay=ot(this.ay,j(N,-14,14),.06),this.slip=d>3?Math.abs(ft):0,this.vx=u*a+f*o,this.vz=u*o-f*a}p<5&&this.y-(r[0].h+r[1].h+r[2].h+r[3].h)/4<.4&&(this.vy-=9*t),this.vy+=(p-ai)*t,this.y+=this.vy*t,this.air||(this.vp+=v/s.kp*t,this.vr+=m/s.kr*t),this.vp=j(this.vp,-4,4),this.vr=j(this.vr,-5,5),this.pitch=j(this.pitch+this.vp*t,-.7,.7),this.roll=j(this.roll+this.vr*t,-.7,.7);let G=(r[0].h+r[1].h+r[2].h+r[3].h)/4+(this.b-this.a)/2*-Math.sin(this.pitch);this.y<G-.16&&(this.y=G-.16,this.vy<0&&(this.vy=0)),this.vF=u,this.vS=f,this.speed=d,this.yaw+=this.r*t,this.x+=this.vx*t,this.z+=this.vz*t;for(let $ of r)$.rot=($.rot+$.om*t)%6.283185;this.wheelRot=r[2].rot,this.collide(a,o);let H=this.w.arena?0:Math.hypot(this.x,this.z);H>1960&&(this.vx-=this.x/H*(H-1960)*.5*t,this.vz-=this.z/H*(H-1960)*.5*t),this.rpm=j(this.erpm/s.red,.08,1)}collide(t,e){for(let n of[1.45,-1.45])this.w.hit(this.x+t*n,this.z+e*n,.9,(s,r,a,o,c)=>{if(s.b&&this.speed>s.b.need&&this.w.smash){if(this.y>s.y+s.b.k.h)return;let f=this.speed;if(this.w.smash(s,this,r/o,a/o),this.vx*=1-s.b.slow,this.vz*=1-s.b.slow,s.b.k.hard){let d=r/o,p=a/o;this.bump=Math.max(this.bump,s.b.k.hard*Math.min(1,f/26)),this.hits.push([t*n-d*.95,e*n-p*.95,d,p,f*s.b.k.hard*.6,1])}return}if(this.y>s.y+(s.type===2?s.s*.7:6))return;let l=r/o,h=a/o;this.x+=l*(c-o),this.z+=h*(c-o);let u=this.impulse(l,h,n,s.type===8?.12:.28,t,e);u>1.5&&this.hits.push([t*n-l*.95,e*n-h*.95,l,h,u,1])})}impulse(t,e,n,s,r,a,o=0,c=0){let l=(this.vx-o)*t+(this.vz-c)*e;if(l>=0)return 0;this.vx-=t*l*(1+s),this.vz-=e*l*(1+s);let h=1-Math.min(.04,-l*.012);this.vx*=h,this.vz*=h;let u=t*a-e*r;return this.r=j(this.r+u*n*-l*.09,-3,3),this.vp+=(t*r+e*a)*-l*.05*-1,this.vr+=u*l*.05,this.bump=Math.max(this.bump,Math.min(1,-l/16)),-l}};var Yv=[{id:"kestrel",cls:"Supercars",face:"mouth",rim:"five",scoop:1,louver:1,crest:.05,visor:1,name:"Kestrel RS",kind:"Mid-engine supercar",L:4.5,W:2,H:1.14,wb:2.68,R:.345,tw:.27,off:.02,low:.13,deck:[[2.25,.5],[2.05,.6],[1.5,.7],[.9,.8],[0,.86],[-.9,.95],[-1.7,.95],[-2.1,.92],[-2.25,.84]],cabin:[1.2,.22,-.45,-1.75],tuck:.6,spokes:5,wing:0,ducts:1,light:"blade",tail:"strip",color:14039570},{id:"nordwind",cls:"Supercars",face:"duct",rim:"mesh",crest:.055,name:"Nordwind Turbo",kind:"Rear-engine coupe",L:4.5,W:1.9,H:1.3,wb:2.46,R:.345,tw:.27,off:-.04,low:.15,deck:[[2.25,.56],[2.1,.68],[1.6,.8],[1,.86],[0,.9],[-.9,.95],[-1.6,.94],[-2.1,.84],[-2.25,.72]],cabin:[1.02,.22,-.5,-1.95],tuck:.66,spokes:10,wing:.55,ducts:0,light:"round",tail:"strip",color:15249946},{id:"corsair",cls:"Grand tourers",face:"oval",rim:"y",crest:.045,name:"Corsair GT",kind:"Front-engine grand tourer",L:4.72,W:1.96,H:1.27,wb:2.75,R:.355,tw:.28,off:.12,low:.14,deck:[[2.36,.58],[2.15,.7],[1.6,.84],[.8,.92],[0,.93],[-1,.95],[-1.7,.98],[-2.2,.97],[-2.36,.88]],cabin:[.55,-.22,-.95,-2.05],tuck:.66,spokes:7,wing:.18,ducts:1,light:"blade",tail:"rings",color:1855400},{id:"meridian",cls:"Sport sedans",face:"bars",rim:"mesh",crest:.02,name:"Meridian S",kind:"Executive sedan",L:4.95,W:1.88,H:1.45,wb:2.95,R:.345,tw:.24,off:.08,low:.17,deck:[[2.47,.66],[2.3,.78],[1.8,.92],[1,1],[0,1],[-1,1.02],[-1.7,1.06],[-2.3,1.05],[-2.47,.94]],cabin:[1.02,.28,-.95,-1.75],tuck:.76,spokes:10,wing:0,ducts:0,light:"angel",tail:"strip",color:2237996,sedan:1},{id:"halden",cls:"Sport sedans",face:"wide",rim:"five",crest:.03,name:"Halden V8",kind:"Muscle sedan",L:4.85,W:1.92,H:1.43,wb:2.85,R:.355,tw:.27,off:.08,low:.15,deck:[[2.42,.7],[2.3,.84],[1.8,.95],[1,1.01],[0,1],[-1,1.02],[-1.7,1.05],[-2.25,1.06],[-2.42,.94]],cabin:[.92,.22,-.88,-1.66],tuck:.76,spokes:5,wing:.13,ducts:1,light:"angel",tail:"rings",color:8196640,sedan:1},{id:"varg",cls:"Sport sedans",face:"wide",rim:"turbine",crest:.035,name:"Varg Rally",kind:"All-wheel-drive rally sedan",L:4.5,W:1.86,H:1.47,wb:2.6,R:.335,tw:.24,off:.08,low:.2,deck:[[2.25,.7],[2.1,.84],[1.65,.95],[1,1.02],[0,1.02],[-1,1.05],[-1.6,1.09],[-2.1,1.08],[-2.25,.96]],cabin:[1,.3,-.85,-1.55],tuck:.78,spokes:6,wing:.62,ducts:1,light:"angel",tail:"L",color:3112912,sedan:1,rally:1},{id:"aurelion",cls:"Hypercars",name:"Aurelion W16",kind:"Quad-turbo grand hypercar",L:4.56,W:2.05,H:1.21,wb:2.71,R:.362,tw:.31,off:.03,low:.12,deck:[[2.28,.58],[2.1,.71],[1.6,.82],[.95,.89],[0,.92],[-.9,.99],[-1.55,1.03],[-2.05,.98],[-2.28,.87]],cabin:[1.12,.25,-.5,-1.9],tuck:.62,wing:.12,light:"quad",tail:"strip",color:1857204,accent:658448,face:"arch",rim:"y",scoop:1,louver:1,crest:.05,visor:1,cline:1},{id:"njord",cls:"Hypercars",name:"Njord One",kind:"Megawatt hybrid hypercar",L:4.5,W:2.04,H:1.12,wb:2.7,R:.355,tw:.31,off:.02,low:.11,deck:[[2.25,.47],[2.05,.6],[1.55,.73],[.95,.8],[0,.84],[-.9,.93],[-1.6,.95],[-2.05,.92],[-2.25,.82]],cabin:[1.3,.3,-.35,-1.75],tuck:.58,wing:.42,light:"blade",tail:"strip",color:15002093,accent:1119255,face:"mouth",rim:"turbine",scoop:1,louver:1,crest:.065,visor:1,stripe:1},{id:"rossano",cls:"Supercars",name:"Rossano SV",kind:"Twin-turbo V8 berlinetta",L:4.6,W:1.98,H:1.19,wb:2.65,R:.355,tw:.29,off:.02,low:.12,deck:[[2.3,.47],[2.1,.61],[1.6,.75],[.95,.83],[0,.87],[-.9,.97],[-1.6,.99],[-2.1,.95],[-2.3,.85]],cabin:[1.16,.2,-.45,-1.9],tuck:.61,wing:0,light:"blade",tail:"rings",color:12586776,face:"wide",rim:"five",scoop:1,louver:1,crest:.07},{id:"torrente",cls:"Supercars",name:"Torrente V12",kind:"Mid-engine wedge",L:4.8,W:2.06,H:1.13,wb:2.7,R:.36,tw:.31,off:.04,low:.11,deck:[[2.4,.43],[2.2,.53],[1.6,.69],[1,.8],[0,.87],[-.9,.97],[-1.7,1],[-2.2,.96],[-2.4,.87]],cabin:[1.38,.15,-.4,-2.05],tuck:.58,wing:.2,light:"y",tail:"y",color:9420570,face:"wedge",rim:"turbine",scoop:1,louver:1,crest:.04,visor:1},{id:"valken",cls:"Grand tourers",name:"Valken GT",kind:"Long-bonnet V8 coupe",L:4.6,W:1.98,H:1.27,wb:2.63,R:.355,tw:.29,off:.02,low:.13,deck:[[2.3,.62],[2.15,.75],[1.6,.87],[.8,.94],[0,.95],[-1,.97],[-1.6,1],[-2.1,.96],[-2.3,.86]],cabin:[.42,-.28,-.95,-2.02],tuck:.64,wing:.45,light:"angel",tail:"strip",color:4015437,face:"slats",rim:"y",crest:.055},{id:"brenner",cls:"Sport sedans",name:"Brenner S6",kind:"Twin-turbo sport sedan",L:4.96,W:1.94,H:1.44,wb:2.96,R:.362,tw:.28,off:.1,low:.14,deck:[[2.48,.7],[2.32,.83],[1.8,.95],[1,1.01],[0,1],[-1,1.03],[-1.7,1.07],[-2.3,1.07],[-2.48,.96]],cabin:[.95,.2,-.95,-1.78],tuck:.75,wing:.1,light:"angel",tail:"L",color:2056110,sedan:1,face:"twin",rim:"y",crest:.04,ducts:1}],Ae=Yv.map(i=>{let t={...i,..._d[i.id]};return t.top=bi(t).top,t}),wa=["Hypercars","Supercars","Grand tourers","Sport sedans"],wi=[14039570,15249946,1855400,8196640,15330800,2237996,2059082,9213084],eu=i=>t=>{let e=0;for(;e<i.length-2&&t<i[e+1][0];)e++;let n=i[e],s=i[e+1],r=i[Math.max(0,e-1)],a=i[Math.min(i.length-1,e+2)],o=s[0]-n[0],c=j((t-n[0])/o),l=(s[1]-r[1])/(s[0]-r[0])*o,h=(a[1]-n[1])/(a[0]-n[0])*o,u=c*c,f=u*c;return(2*f-3*u+1)*n[1]+(f-2*u+c)*l+(-2*f+3*u)*s[1]+(f-u)*h};function nu(i,t,e,n){let s=[],r=[],a={};for(let l=0;l<i;l++)for(let h=0;h<t;h++){let u=e(l,h);s.push(u[0],u[1],u[2]),r.push(u[3],u[4])}for(let l=0;l<i-1;l++)for(let h=0;h<t-1;h++){let u=l*t+h,f=n?n(l,h):"paint";f&&(a[f]||(a[f]=[])).push(u,u+1,u+t,u+1,u+t+1,u+t)}let o=new oe;o.setAttribute("position",new Vt(s,3)),o.setAttribute("uv",new Vt(r,2)),o.setIndex(Object.values(a).flat()),o.computeVertexNormals();let c={};for(let l in a){let h=o.clone();h.setIndex(a[l]),c[l]=h.toNonIndexed()}return c}function Sd(i,t){let e=t>1,n={paint:[],accent:[],glass:[],trim:[],head:[],tail:[],chrome:[]},s=i.W/2,r=i.L/2,a=[i.wb/2+i.off,-i.wb/2+i.off],o=i.R+.045,c=Math.sign,l=(L,O)=>n[L].push(O.index?O.toNonIndexed():O),h=eu(i.deck),u=L=>{let O=j((Math.abs(L)-(r-.17))/.17);return 1-Math.sqrt(Math.max(0,1-O*O))},f=L=>h(L)-.085*u(L),d=(L,O,k)=>Math.exp(-Math.pow((L-O)/k,2)),p=eu([[r,.72],[r-.1,.835],[r-.35,.94],[r-.85,.995],[0,.965],[-r+.9,1],[-r+.35,.96],[-r+.1,.885],[-r,.8]]),v=L=>Math.max(...a.map(O=>Math.exp(-Math.pow((L-O)/.46,4)))),m=L=>s*p(L)*(1-.045*(1-v(L))),x=L=>{let O=i.low+.1*fe(r-.5,r,L)+.17*fe(-r+.7,-r,L);for(let k of a){let W=Math.abs(L-k);W<o&&(O=Math.max(O,i.R+Math.sqrt(o*o-W*W)*.985))}return O},y=[[.9,0],[.955,.05],[.975,.2],[.965,.36],[1,.56],[1,.66],[.975,.8],[.93,.9],[.84,.965],[.66,1],[.4,1.02],[.15,1.03],[0,1.032]],_=a[1]+o+.36,M=(L,O)=>{if(!i.scoop)return 0;let k=(L-_)/.33,W=(O-.52-k*.1)/.2;return j((1-k*k-W*W)*1.7)*(.35+.65*fe(1,-.8,k))},w=(L,O,k)=>{let W=Math.abs(O),ct=1-v(L),xt=1-fe(.72,.86,k),dt=1-.075*ct*d(k,.4,.17)*xt+.013*d(k,.7,.045);for(let Dt of a){let Et=Math.abs(L-Dt);dt+=.016*d(Et,o+.02,.05)*(1-fe(.3,.7,k))}return O*m(L)*(W>.8?dt:1)-c(O)*.12*M(L,k)*(W>.85?1:0)},E=(L,O,k)=>{let W=Math.abs(O),ct=x(L),xt=fe(r-.05,r-.5,L)*fe(i.cabin[0]-.1,i.cabin[0]+.25,L),dt=f(L)+i.crest*v(L)*d(W,.82,.2)+xt*(.014*d(W,.46,.05)-.012*d(W,.3,.12));return ot(Math.min(ct,dt-.06),dt,k)},S=[38,100,200][t],A=[12,26,52][t],T=[];for(let L=0;L<=S;L++)T.push(ot(r,-r,L/S));for(let L of a)for(let O=0;O<=A;O++)T.push(L+o*Math.cos(O/A*Math.PI)*1.0001);for(let L=1;L<S/12;L++)for(let O of[1,-1])T.push(O*(r-.17*Math.pow(L/(S/12),2)));T.sort((L,O)=>O-L);let b=[],R=[1,2,5][t];for(let L=0;L<y.length-1;L++){let O=y[Math.max(0,L-1)],k=y[L],W=y[L+1],ct=y[Math.min(y.length-1,L+2)];for(let xt=0;xt<R;xt++){let dt=xt/R,Dt=Et=>k[Et]+.5*dt*(W[Et]-O[Et]+dt*(2*O[Et]-5*k[Et]+4*W[Et]-ct[Et]+dt*(3*(k[Et]-W[Et])+ct[Et]-O[Et])));b.push([Math.max(0,Dt(0)),Dt(1)])}}let D=[...b,[0,1.032],...b.slice().reverse().map(([L,O])=>[-L,O])],N=D.length,B=L=>i.cabin[2]+.1+.5*Math.pow(Math.abs((L-.62)/.5),2.2),G=nu(T.length,N,(L,O)=>{let k=T[L],[W,ct]=D[O],xt=E(k,W,ct);return[w(k,W,ct),xt,k,(k+r)/i.L,j((xt-.1)/1.1)]},(L,O)=>{let k=(T[L]+T[L+1])/2,W=(D[O][0]+D[O+1][0])/2,ct=(D[O][1]+D[O+1][1])/2;return ct<.09&&k<a[0]-o&&k>a[1]+o?"trim":i.cline&&k<B(E(k,W,ct))||i.stripe&&Math.abs(W)<.16&&Math.abs(W)>.05?"accent":"paint"});for(let L in G)l(L,G[L]);let H=L=>{let O=0;for(;O<y.length-2&&L>y[O+1][1];)O++;let k=y[O],W=y[O+1];return ot(k[0],W[0],j((L-k[1])/(W[1]-k[1])))},$=L=>{let O=Math.abs(L);for(let k=6;k<y.length-1;k++)if(O>=y[k+1][0])return ot(y[k][1],y[k+1][1],j((y[k][0]-O)/(y[k][0]-y[k+1][0])));return 1.03},V=(L,O,k,W=.008)=>{let ct=E(O,.97,0),xt=E(O,.97,1),dt=j((k-ct)/(xt-ct),0,.93);return[L*(Math.abs(w(O,H(dt),dt))+W),k,O]},ht=(L,O,k=.008)=>{let W=$(O);return[w(L,O,W)+c(O)*k*.6*fe(.6,.9,Math.abs(O)),E(L,O,W)+k,L]},nt=(L,O,k,W=.01)=>{let ct=r*L,xt=m(ct),dt=x(ct),Dt=f(ct);return[O*xt*ot(.9,.985,Math.sin(j(k)*3.1)),ot(dt,Dt,k),ct+L*((i.sedan?.06:.075)*(1-O*O)*Math.sin(j(k)*Math.PI)+W)]},X=(L,O,k,W)=>l(L,nu(O+1,k+1,(ct,xt)=>[...W(ct/O,xt/k),.5,.95],null).paint),ft=(L,O,k,W=!1,ct=O.length*(e?3:2))=>l(L,new Tr(new $i(O.map(xt=>new U(...xt)),W),ct,k,e?8:5,W));for(let L of[1,-1])X(L<0&&i.cline?"accent":"paint",e?20:8,e?44:18,(O,k)=>nt(L,k*2-1,O,0));let[Tt,K,at,bt]=i.cabin,yt=eu([[Tt,f(Tt)-.02],[ot(Tt,K,.5),ot(f(Tt),i.H,.63)],[K,i.H-.03],[ot(K,at,.5),i.H],[at,i.H-.035],[ot(at,bt,.5),ot(f(bt),i.H,i.sedan?.58:.62)],[bt,f(bt)-.02]]),Ot=[34,76,150][t],Gt=[];for(let L=0;L<=Ot;L++)Gt.push(ot(Tt,bt,L/Ot));let zt=[[0,0],[0,.12],[0,.4],[0,.7],[0,.86],[.03,.945],[.08,.98],[.15,.997]],Kt=e?[.85,.68,.5,.3,.1,-.1,-.3,-.5,-.68,-.85]:[.75,.5,.2,-.2,-.5,-.75],rt=zt.length*2+Kt.length,vt=ot(f(Tt),f(bt),.5)-.02,F=ot(K,at,i.sedan?.62:.95),Bt=L=>{let O=j((L-vt)/(i.H-vt));return ot(s*.865,s*i.tuck,fe(0,1,O)*.45+.55*O)},_t=nu(Gt.length,rt,(L,O)=>{let k=Gt[L],W=Math.max(yt(k),f(k)-.02),ct=f(k)-.1,xt=(Dt,Et)=>{let[ie,z]=zt[Dt],lt=ot(ct,W,z);return[Et*(Bt(lt)-ie),lt]},dt;if(O<zt.length)dt=xt(O,1);else if(O>=zt.length+Kt.length)dt=xt(rt-1-O,-1);else{let Dt=Kt[O-zt.length],Et=xt(zt.length-1,1);dt=[Dt*Et[0],W+.024*(1-Dt*Dt)]}return[dt[0],dt[1],k,.5,.95]},(L,O)=>{let k=(Gt[L]+Gt[L+1])/2,W=O<rt/2?O:rt-2-O,ct=i.cline&&k<at+.05?"accent":"paint";return W>=7?k>K+.04&&k<Tt||k<at-.05&&k>bt+.04?"glass":i.visor?"trim":i.stripe&&Math.abs(Kt[Math.min(O-zt.length,Kt.length-1)]||1)<.2?"accent":ct:W<1||W>=4?i.visor&&k>at-.1?"trim":ct:yt(k)-f(k)<.11?i.visor&&k>0?"trim":ct:Math.abs(k-F)<.045?"trim":k<ot(at,bt,i.sedan?.44:.32)?ct:"glass"});for(let L in _t)l(L,_t[L]);let Ct=(L,O,k,W,ct,xt,dt,Dt=0,Et=0,ie=0)=>{let z=e&&Math.min(O,k,W)>.012?new rc(O,k,W,3,Math.min(O,k,W)*.38):new ee(O,k,W);z.applyMatrix4(new Ht().makeRotationFromEuler(new Ge(Dt,Et,ie))).translate(ct,xt,dt),l(L,z)},Mt=(L,O,k,W,ct,xt,dt,Dt=0)=>l(L,new Pn(1,e?32:12,e?20:8).scale(O,k,W).rotateY(Dt).translate(ct,xt,dt)),Wt=(L,O,k,W,ct,xt)=>l(L,new Ye(O,k,e?10:6,e?40:18).translate(W,ct,xt));for(let L of[-1,1]){let O=[];for(let k=0;k<=12;k++){let W=ot(Tt-.12,ot(at,bt,.36),k/12),ct=f(W)-.1,xt=ot(ct,Math.max(yt(W),f(W)-.02),.12);O.push([L*(Bt(xt)+.004),xt+.012,W])}ft(i.sedan&&i.face!=="wide"?"chrome":"trim",O,.009)}Ct("trim",i.W*.6,.5,i.L*.84,0,i.low+.29,0),Ct("trim",i.W*.84,.05,i.wb+i.R,0,i.low+.03,i.off);let Rt=(L,O,k,W,ct,xt=e?24:10)=>X(L,xt,e?12:5,(dt,Dt)=>nt(O,ot(k(dt)[0],k(dt)[1],Dt),ot(W[0],W[1],dt),ct)),P=(L,O,k,W,ct="chrome",xt=.014)=>{let dt=[];for(let Et=0;Et<=14;Et++)dt.push(nt(L,O(Et/14)[1],ot(k[0],k[1],Et/14),xt));for(let Et=14;Et>=0;Et--)dt.push(nt(L,O(Et/14)[0],ot(k[0],k[1],Et/14),xt));ft(ct,dt,W,!0,e?110:44)},C=(L,O,k,W,ct,xt=.005,dt=.016)=>{for(let Dt=1;Dt<ct;Dt++){let Et=Dt/ct,ie=k(Et);ft(L,[0,.33,.66,1].map(z=>nt(O,ot(ie[0],ie[1],z),ot(W[0],W[1],Et),dt)),xt,!1,6)}},J=(L,O,k,W,ct,xt=.006,dt=.016)=>{for(let Dt=1;Dt<ct;Dt++)ft(L,[.03,.35,.65,.97].map(Et=>{let ie=k(Et);return nt(O,ot(ie[0],ie[1],Dt/ct),ot(W[0],W[1],Et),dt)}),xt,!1,6)},et=(L,O,k=.16)=>W=>{let ct=Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,1-Math.min(W,1-W)/k),2)))),xt=(L+O)/2,dt=(O-L)/2*(.72+.28*ct);return[xt-dt,xt+dt]},mt=L=>{L(1),L(-1)},it=(L,O)=>k=>O>0?L(k):[-L(k)[1],-L(k)[0]],Lt=(L,O,k,W,ct={})=>{Rt("trim",1,L,O,.01),ct.slats?J(ct.slats,1,L,O,W,ct.r):C(ct.bar||"trim",1,L,O,W,ct.r||.004),P(1,L,O,ct.t||.009,k)};if(i.face==="arch")Lt(O=>{let k=(.17+.07*Math.sin(O*2.3))*Math.sqrt(Math.max(.02,1-Math.pow(O,7)));return[-k,k]},[.1,.93],"chrome",10,{slats:"chrome",r:.0035,t:.014}),mt(O=>{let k=it(et(.34,.88),O);Rt("trim",1,k,[.1,.5],.01),C("trim",1,k,[.1,.5],6),P(1,k,[.1,.5],.006,"trim")});else if(i.face==="twin")mt(L=>Lt(it(O=>{let k=et(.025,.225,.2)(O);return[k[0],k[1]]},L),[.3,.93],"chrome",8,{slats:"chrome",r:.005,t:.012})),mt(L=>{let O=it(et(.5,.92),L);Rt("trim",1,O,[.1,.45],.01),C("trim",1,O,[.1,.45],5)}),Rt("trim",1,et(-.42,.42),[.05,.24],.01);else if(i.face==="slats")Lt(L=>{let O=.36+.12*(1-L);return[-O,O]},[.3,.86],"chrome",15,{slats:"chrome",r:.007,t:.011}),mt(L=>{let O=it(et(.55,.93),L);Rt("trim",1,O,[.08,.4],.01),C("trim",1,O,[.08,.4],4)});else if(i.face==="bars")Lt(et(-.42,.42,.12),[.3,.88],"chrome",8,{bar:"chrome",r:.006,t:.011}),mt(L=>Rt("trim",1,it(et(.52,.9),L),[.08,.34],.01));else if(i.face==="oval")Lt(L=>{let O=.44*Math.sqrt(Math.max(.02,1-Math.pow(Math.abs(L*2-1),2.4)));return[-O,O]},[.2,.74],"chrome",9,{bar:"chrome",r:.004,t:.012}),mt(L=>Rt("trim",1,it(et(.58,.9),L),[.1,.42],.01));else if(i.face==="wedge")mt(L=>{let O=it(k=>[.2+.16*Math.abs(k-.4),.95-.1*k],L);Rt("trim",1,O,[.06,.62],.01),C("trim",1,O,[.06,.62],7),P(1,O,[.06,.62],.008,"trim")}),Rt("trim",1,L=>[-.2+.1*L,.2-.1*L],[.04,.3],.01);else if(i.face==="duct")mt(L=>{let O=it(et(.48,.93),L);Rt("trim",1,O,[.08,.42],.01),C("trim",1,O,[.08,.42],5)}),Rt("trim",1,et(-.36,.36),[.08,.3],.01);else{let L=k=>{let W=(i.sedan?.6:.52)+.16*(1-k);return[-W,W]},O=i.sedan?[.28,.8]:[.1,i.face==="wide"?.6:.5];Lt(L,O,"trim",i.sedan?9:8,{bar:"trim",r:.006}),i.sedan&&Rt("trim",1,et(-.8,.8),[.06,.2],.01)}if(X("trim",e?30:12,2,(L,O)=>{let k=L*2-1,W=r-.02-.32*Math.pow(Math.abs(k),2.6);return[k*s*.93,i.low+.035-O*.02,W+ot(.1,-.2,O)]}),i.scoop)for(let L of[-1,1]){let O=(W,ct,xt)=>{let dt=Math.cos(W)*ct*(1-.18*Math.sin(W)),Dt=Math.sin(W)*ct,Et=_+dt*.27,ie=.52+dt*.1+Dt*.155;return V(L,Et,ot(E(Et,.97,0),E(Et,.97,1),ie),xt)};X("trim",e?48:20,e?8:4,(W,ct)=>O(W*6.2832,ct,.004));let k=[];for(let W=0;W<28;W++)k.push(O(W/28*6.2832,1,.003));ft(i.cline?"chrome":"trim",k,.006,!0,e?84:30);for(let W=-1;W<=1;W++)ft("trim",[-.7,0,.7].map(ct=>{let xt=_+ct*.27*.9;return V(L,xt,ot(E(xt,.97,0),E(xt,.97,1),.52+ct*.09+W*.07),.014)}),.005,!1,6)}for(let L of[-1,1]){let O=(z,lt,Z,st,It,St,Jt=e?26:12)=>X(z,Jt,e?6:3,(_e,He)=>{let ue=ot(lt,Z,_e),nn=ot(.5,.9,ue),dn=ot(r-.1,r-.62,ue),Li=.085*Math.sqrt(Math.max(.01,Math.sin(Math.PI*(.06+.88*ue))));return ht(dn+ot(st,It,He)*.05,L*(nn-ot(st,It,He)*Li),St)}),k=(z,lt,Z)=>{let st=ot(.5,.9,z),It=ot(r-.1,r-.62,z),St=ht(It+lt*.05,L*(st-lt*.085),0);Mt("chrome",Z,Z*.7,Z,St[0],St[1]-Z*.12,St[2]+Z*.2),Mt("head",Z*.62,Z*.55,Z*.62,St[0],St[1]+Z*.16,St[2]+Z*.42)};if(i.light==="quad"){O("trim",0,.86,-.75,.75,.007);for(let z=0;z<4;z++)O("head",.08+z*.19,.22+z*.19,-.42,.42,.013,4)}else if(i.light==="blade")O("trim",0,1,-.8,.8,.007),O("head",.05,.97,-.66,-.36,.013),k(.3,.28,.034),k(.52,.26,.031);else if(i.light==="y"){O("trim",.02,.8,-.95,.95,.007),O("head",.05,.4,-.13,.13,.013);let z=lt=>X("head",10,2,(Z,st)=>{let It=ot(.38,.72,Z),St=lt*ot(.05,.75,Z)+(st-.5)*.24,Jt=.085,_e=ot(r-.1,r-.62,It);return ht(_e+St*.05,L*(ot(.5,.9,It)-St*Jt),.013)});z(1),z(-1)}else if(i.light==="round"){let z=ht(r-.42,L*.76,0),lt=.125;Mt("trim",lt*1.06,lt*.98,lt*1.25,z[0],z[1]-.03,z[2]+.02),Wt("chrome",lt*.93,.01,z[0],z[1]-.02,z[2]+.115);for(let[Z,st]of[[-1,1],[1,1],[-1,-1],[1,-1]])Mt("head",.024,.024,.02,z[0]+Z*.045,z[1]-.012+st*.04,z[2]+.145)}else{let lt=(Z,st,It,St,Jt,_e,He=e?24:12)=>X(Z,He,e?5:3,(ue,nn)=>{let dn=ot(st,It,ue),Li=ot(St,Jt,nn);if(dn<.6)return nt(1,L*ot(.4,1,dn/.6),.62+Li*.27,_e);let Ys=r-(dn-.6)/.4*.38,Di=nt(1,L,.62+Li*.27,0),Wr=Di[1]+(r-Ys)*.1;return V(L,Ys,Math.min(Wr,E(Ys,.95,.88)),_e+.004)});lt("trim",0,1,0,1,.012),lt("head",.04,.96,.84,.97,.018);for(let Z of[.55,.76]){let st=nt(1,L*Z,.735,.014);Wt("head",.041,.006,st[0],st[1],st[2]+.004),Mt("chrome",.03,.03,.018,st[0],st[1],st[2]),Mt("head",.019,.019,.016,st[0],st[1],st[2]+.009)}}let W=(z,lt,Z,st,It,St,Jt=e?22:10)=>X(z,Jt,3,(_e,He)=>{let ue=ot(lt,Z,_e),nn=ot(st,It,He);if(ue<.75)return nt(-1,L*ot(0,1,ue/.75),nn,St);let dn=-r+(ue-.75)/.25*.26,Li=nt(-1,L,nn,0)[1];return V(L,dn,Li,St+.002)});if(W("trim",0,i.tail==="strip"?1:.74,.62,.88,.009),i.tail==="strip")W("tail",0,.97,.745,.785,.016),W("tail",.52,.97,.66,.685,.016);else if(i.tail==="rings")for(let z of[.56,.82]){let lt=nt(-1,L*z,.745,.012),Z=.062;Wt("tail",Z,.012,...lt),Mt("tail",Z*.42,Z*.42,.014,lt[0],lt[1],lt[2]-.004),Wt("chrome",Z*1.28,.006,...lt)}else if(i.tail==="y")for(let z=0;z<3;z++){let lt=.42+z*.17;ft("tail",[nt(-1,L*lt,.86,.018),nt(-1,L*(lt+.07),.75,.018),nt(-1,L*lt,.64,.018)],.011,!1,10)}else W("tail",.34,.96,.8,.85,.016),W("tail",.34,.38,.66,.82,.016,3),W("tail",.4,.92,.66,.69,.016);let ct=ot(Tt,K,.5),xt=f(ct)+.15,dt=L*(s+.05);Mt(i.cline||i.visor?"trim":"paint",.115,.065,.075,dt,xt,ct),Ct("chrome",.17,.085,.006,dt,xt,ct-.07),Ct("trim",.16,.018,.04,L*(s*.93),xt-.06,ct+.01,0,0,L*.35),X("trim",14,3,(z,lt)=>{let Z=ot(a[0]-o-.02,a[1]+o+.02,z);return[L*(s*.93+.035*Math.sin(lt*1.57)),i.low+.1-lt*.075,Z]});let Dt=i.sedan?[.02,-.98]:[at+.28];for(let z of Dt){let lt=E(z,.97,.76),Z=[V(L,z+.09,lt,.004),V(L,z,lt,.02),V(L,z-.09,lt,.004)];ft(i.sedan?"chrome":"trim",Z,.0095)}let Et=i.tail==="rings"||i.sedan?[.46,.6]:i.scoop?[.12]:[.52],ie=x(-r)+(i.scoop&&i.tail!=="rings"?.11:.045);for(let z of Et){let lt=i.scoop&&i.tail!=="rings"?.06:.047;l("chrome",new Qt(lt,lt,.2,e?28:12,1,!0).rotateX(Math.PI/2).translate(L*s*z,ie,-r-.02)),l("trim",new Sr(lt*.95,16).rotateY(Math.PI).translate(L*s*z,ie,-r-.06))}if(i.ducts&&!i.scoop){let z=i.sedan?a[0]-o-.12:a[0]-o-.14;X("trim",6,3,(lt,Z)=>V(L,z-.13*Z-.05*lt,ot(.42,.66,lt),.006)),ft("chrome",[0,.5,1].map(lt=>V(L,z-.05*lt,ot(.42,.66,lt),.011)),.006,!1,6)}if(i.cline){let z=[];for(let[lt,Z]of[[Tt-.02,0],[K+.3,1],[K,1],[ot(K,at,.5),1],[at,1],[at-.32,1]]){let st=Z?yt(lt)-.035:f(lt)+.01;z.push([L*(Bt(st)+(Z?-.03:.01)),st+(Z?.012:0),lt])}for(let lt of[.84,.72,.58,.44,.32])z.push(V(L,B(lt)+.02,lt,.012));z.push(V(L,B(.24)+.05,.24,.012)),ft("chrome",z,.017,!1,e?90:34)}}Ct("chrome",.46,.1,.02,...nt(-1,0,.42,.012)),Rt("trim",-1,et(-.8,.8,.3),[-.02,.3],.012);for(let L=-3;L<=3;L++)Ct("trim",.012,.09,.4,L*.17,x(-r)+.02,-r+.2,.3);if(i.wing>.3){let L=f(-r+.3)+(i.rally?.34:.25),O=-r+.18,k=i.accent?"accent":i.rally?"paint":"trim";X(k,e?24:10,e?12:6,(W,ct)=>{let xt=W*2-1,dt=ct*6.2832,Dt=.017*(.5+.5*Math.cos(dt))+.006;return[xt*i.W*.43,L+Math.sin(dt)*Dt+.03*(1-xt*xt)+Math.cos(dt)*-.022,O+Math.cos(dt)*.15]});for(let W of[-1,1])Ct("trim",.022,L-f(-r+.3)+.08,.15,W*s*.52,(L+f(-r+.3))/2+.01,O+.05,.16),Ct(k,.014,.13,.34,W*i.W*.43,L,O)}else i.wing&&X(i.cline?"accent":"paint",e?24:10,4,(L,O)=>{let k=(L*2-1)*.86,W=ht(-r+.02+O*.24,k,.006);return[W[0],W[1]+.055*Math.pow(1-O,1.6),W[2]-.05*Math.pow(1-O,2)]});if(i.louver)for(let L=0;L<7;L++){let O=ot(at-.25,bt+.22,L/6),k=yt(O);Ct("trim",s*ot(.95,.8,L/6),.014,.1,0,k+.03,O,.05)}for(let L of[-1,1])for(let O=0;O<4;O++){let k=a[0]-.02-O*.05;ft("trim",[.34,.46,.58].map(W=>ht(k-W*.12,L*W,.004)),.007,!1,4)}if(e){for(let L of[-1,1]){let O=ot(Tt,K,.12);l("trim",new Qt(.007,.009,s*.78,6).rotateZ(Math.PI/2-.12).translate(L*s*.32-.1,yt(O)+.04,O+.03))}Wt("chrome",.036,.007,...ht(r-.05,.001,.012)),Wt("chrome",.036,.007,...nt(-1,0,.92,.014)),l("trim",new Pn(.05,14,8).scale(.45,.8,1.7).translate(0,i.H+.03,ot(K,at,.9)))}if(i.rally){Ct("trim",.4,.1,.35,0,i.H+.04,K-.15);for(let L of[-.42,-.14,.14,.42])Mt("trim",.12,.12,.08,L,f(r-.1)+.02,r+.05),Mt("head",.1,.1,.05,L,f(r-.1)+.02,r+.1)}let wt={};for(let L in n)n[L].length&&(wt[L]=de(n[L].map(O=>{for(let k of Object.keys(O.attributes))["position","normal","uv"].includes(k)||O.deleteAttribute(k);return O})),wt[L].setAttribute("dmg",new te(new Float32Array(wt[L].attributes.position.count),1)));return wt.wheel=Zv(i,e),wt.caliper=$v(i),wt}function $v(i){let t=i.R*.73*.72;return new Ye(t,.036,8,14,1.1).rotateY(Math.PI/2).scale(1.7,1,1).rotateX(-2.6).translate(i.tw*.1,0,0)}function Zv(i,t){let e=i.R,n=i.tw,s=[],r=(d,p)=>{d=d.index?d.toNonIndexed():d;let v=d.attributes.position.count,m=new Float32Array(v*3),x=new Pt(p);for(let y=0;y<v;y++)x.toArray(m,y*3);d.setAttribute("color",new te(m,3)),s.push(d)},a=e*.73,o=(d,p)=>new gt(d,p),c=d=>new Go(d,t?72:26).rotateZ(-Math.PI/2);r(c([o(a,-n/2),o(e*.9,-n/2-.008),o(e*.985,-n*.4),o(e,-n*.25),o(e,n*.25),o(e*.985,n*.4),o(e*.9,n/2+.008),o(a,n/2)]),723724);let l=i.rally?13081146:i.rim==="mesh"||i.rim==="five"?11844031:i.rim==="y"&&i.sedan?9146776:3882563;if(r(c([o(a*.9,-n*.4),o(a*.93,n*.1),o(a*.97,n*.42),o(a*1.02,n*.5),o(a*1,n*.44)]),l),r(new Qt(a*.74,a*.74,.03,26).rotateZ(Math.PI/2).translate(n*.05,0,0),5593180),r(new Qt(a*.2,a*.24,.07,14).rotateZ(-Math.PI/2).translate(n*.36,0,0),l),t){for(let d=0;d<46;d++)for(let p of[-1,0,1])r(new ee(n*.24,.012,e*6.283/46*.72).rotateY(p*.35).translate(p*n*.29,e+.001,0).rotateX((d+(p?.5:0))/46*6.2832),855310);for(let d of[.8,.86])r(new Ye(e*d,.004,5,60).rotateY(Math.PI/2).translate(n/2+.004,0,0),1381654);for(let d=0;d<24;d++)r(new Qt(.007,.007,.036,6).rotateZ(Math.PI/2).translate(n*.05,a*(d%2?.6:.48),0).rotateX(d/24*6.2832),789516);for(let d=0;d<5;d++)r(new Qt(.013,.013,.03,6).rotateZ(Math.PI/2).translate(n*.4,a*.135,0).rotateX(d/5*6.2832),13685976);r(new Ye(a*1,.009,8,72).rotateY(Math.PI/2).translate(n*.47,0,0),13225426)}let h=(d,p,v,m,x=.97,y=l)=>{let _=[],w=[];for(let S=0;S<=6;S++){let A=S/6,T=a*ot(.17,x,A),b=ot(d,p,A),R=ot(v,m,A)*a*.5,D=n*ot(.27,.45,Math.pow(A,1.7)),N=ot(.05,.022,A);w.push([[D,-R*.72,T,b],[D,R*.72,T,b],[D-N,R,T,b],[D-N,-R,T,b]].map(([B,G,H,$])=>[B,H*Math.cos($)-G*Math.sin($),H*Math.sin($)+G*Math.cos($)]))}for(let S=0;S<6;S++)for(let A=0;A<4;A++){let T=w[S][A],b=w[S][(A+1)%4],R=w[S+1][A],D=w[S+1][(A+1)%4];_.push(...T,...R,...b,...b,...R,...D)}let E=new oe;E.setAttribute("position",new Vt(_,3)),E.setAttribute("uv",new Vt(new Float32Array(_.length/3*2),2)),E.computeVertexNormals(),r(E,y)},u=6.2832;if(i.rim==="y")for(let d=0;d<7;d++){let p=d/7*u;h(p,p,.16,.12,.55),h(p-.03,p-.2,.1,.085),h(p+.03,p+.2,.1,.085)}else if(i.rim==="mesh")for(let d=0;d<12;d++){let p=d/12*u;h(p,p+.28,.07,.065),h(p,p-.28,.07,.065)}else if(i.rim==="turbine")for(let d=0;d<14;d++){let p=d/14*u;h(p,p+.34,.075,.15)}else for(let d=0;d<5;d++){let p=d/5*u;h(p-.13,p-.115,.13,.14),h(p+.13,p+.115,.13,.14)}let f=0;for(let d=0;d<f;d++){let p=new ee(.035,a*.86,f>8?.028:.062),v=p.attributes.position;for(let m=0;m<v.count;m++){let x=v.getY(m)>0;v.setX(m,v.getX(m)+(x?.03:0)),x||v.setZ(m,v.getZ(m)*1.5)}p.computeVertexNormals(),r(p.translate(n*.36,a*.55,0).rotateX(d/f*6.2832),l)}return de(s)}function Kv(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1024,256);let n=h=>(h+i.L/2)/i.L*1024,s=h=>256-(h-.1)/1.1*256,r=e.createLinearGradient(0,s(.42),0,s(.1));r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(10,12,16,.6)"),e.fillStyle=r,e.fillRect(0,0,1024,256),e.strokeStyle="rgba(8,8,10,.9)",e.lineWidth=3;let a=(...h)=>{e.beginPath(),h.forEach(([u,f],d)=>d?e.lineTo(n(u),s(f)):e.moveTo(n(u),s(f))),e.stroke()},o=i.cabin[0]-.15,c=i.sedan?-.12:i.cabin[2]-.05;a([o,1],[o-.02,.5],[o-.12,.27],[c,.27],[c,1]),i.sedan&&a([c,.27],[-.85,.27],[-1.08,.6],[-1.15,1]),e.fillStyle="rgba(8,8,10,.85)";for(let h of[i.cabin[0]+.02,i.cabin[3]-.05])e.fillRect(n(h),s(1.2),3,s(.8)-s(1.2));let l=new gn(t);return l.anisotropy=4,l.colorSpace=Se,l}var oc={};function Jv(i,t){i.vertexShader=`attribute float dmg; varying float vDmg; varying vec3 vOP;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDmg = dmg; vOP = position;`),i.fragmentShader=`varying float vDmg; varying vec3 vOP; float gD;
    float dh( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
    float dn( vec3 p ){ vec3 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( mix( dh(i), dh(i+vec3(1,0,0)), f.x ), mix( dh(i+vec3(0,1,0)), dh(i+vec3(1,1,0)), f.x ), f.y ), mix( mix( dh(i+vec3(0,0,1)), dh(i+vec3(1,0,1)), f.x ), mix( dh(i+vec3(0,1,1)), dh(i+vec3(1,1,1)), f.x ), f.y ), f.z ); }
  `+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    gD = 0.;
    if( vDmg > .01 ){ float chip = dn( vOP * 26. ) * .6 + dn( vOP * 70. ) * .4, scr = dn( vec3( vOP.x * 9., vOP.y * 150., vOP.z * 9. ) );
      gD = max( smoothstep( .0, .14, vDmg - chip * 1.15 - .12 ), smoothstep( .74, .84, scr ) * smoothstep( .03, .25, vDmg ) );
      ${t==="cglass"?"diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .5, .56, .6 ), smoothstep( .68, .8, scr ) * smoothstep( .05, .3, vDmg ) + gD * .3 );":"diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( .035 ), vec3( .24, .25, .27 ), dn( vOP * 40. + 7. ) ), gD ) * ( 1. - .35 * vDmg );"} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix( roughnessFactor, .58, gD );`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= 1. - smoothstep( .25, .5, vDmg );`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat *= 1. - gD;
#endif`)}var jv=(i,t,e)=>(Math.sin(i*12.9+t*7.3+e*9.1)+Math.sin(i*5.1-t*11.7+e*6.3+1.3)+Math.sin(e*17.3+i*3.7+4.1))/3;function Qv(i,t,e,n,s,r,a,o){let c=j((a-1.2)*.026,0,.42),l=j(.38+a*.035,.4,1.05);if(c<=0)return 0;let h=0;for(let u of i.panels){u.userData.own||(u.geometry=u.geometry.clone(),u.userData.own=!0);let f=u.geometry,d=f.attributes.position,p=f.attributes.dmg,v=f.attributes.normal,m=d.array,x=p.array,y=new Set;for(let _=0;_<d.count;_++){let M=_*3,w=m[M]-t,E=(m[M+1]-e)*(o?.45:1),S=m[M+2]-n,A=(w*w+E*E+S*S)/(l*l);if(A>=1)continue;let T=(1-A)*(1-A),b=jv(m[M],m[M+1],m[M+2]),R=c*T*(1+b*.55)*(1-x[_]*.75);m[M]+=s*R+b*c*T*.1,m[M+1]+=b*c*T*.22,m[M+2]+=r*R,x[_]=Math.min(1,x[_]+T*(.12+c*2.6)),h+=x[_],y.add(_/3|0)}for(let _ of y){let M=_*9,w=m[M+3]-m[M],E=m[M+4]-m[M+1],S=m[M+5]-m[M+2],A=m[M+6]-m[M],T=m[M+7]-m[M+1],b=m[M+8]-m[M+2],R=E*b-S*T,D=S*A-w*b,N=w*T-E*A,B=Math.hypot(R,D,N)||1;R/=B,D/=B,N/=B;for(let G=0;G<3;G++){let H=_*3+G,$=Math.min(.85,x[H]*1.3),V=v.getX(H)*R+v.getY(H)*D+v.getZ(H)*N<0?-1:1,ht=ot(v.getX(H),R*V,$),nt=ot(v.getY(H),D*V,$),X=ot(v.getZ(H),N*V,$),ft=Math.hypot(ht,nt,X)||1;v.setXYZ(H,ht/ft,nt/ft,X/ft)}}y.size&&(d.needsUpdate=p.needsUpdate=v.needsUpdate=!0)}return i.damage=Math.min(1,i.damage+c*.42),c}var ty=(i,t,e)=>n=>{e&&(n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a = 0.;`)),t&&t(n),n.fragmentShader=`uniform samplerCube tDyn; uniform float uDyn;
`+n.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    float dy = uDyn * smoothstep( 55., 18., length( vViewPosition ) ); if( dy > .01 ){ vec3 rw = inverseTransformDirection( reflect( - geometryViewDir, normal ), viewMatrix ); radiance = mix( radiance, textureLod( tDyn, rw, sqrt( material.roughness ) * 5. ).rgb, dy );
    #ifdef USE_CLEARCOAT
      vec3 rc = inverseTransformDirection( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix ); clearcoatRadiance = mix( clearcoatRadiance, textureLod( tDyn, rc, .6 ).rgb, dy );
    #endif
    }`)};function Zi(i,t,{player:e=!1,fancy:n=!0,hi:s=!1}={}){let r=i.id+(s?"H":""),a=oc[r]||(oc[r]={...Sd(i,s?2:1),map:Kv(i)}),o=e?"P":"A",c=(v,m,x)=>Ie(v,ty(m,m==="cw"?x:_=>{x&&x(_),Jv(_,m)},e),m+o),l=v=>{v.fragmentShader=v.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor *= 1. + .25 * smoothstep( 9., 2., length( vViewPosition ) ) * ( fract( sin( dot( floor( vOP * 420. ), vec3( 12.9, 78.2, 37.7 ) ) ) * 4375.5 ) - .5 );`)},h={paint:c(n?new xa({color:t,map:a.map,metalness:.45,roughness:.42,clearcoat:1,clearcoatRoughness:.04,side:me}):new ce({color:t,map:a.map,metalness:.4,roughness:.25,side:me}),n?"paintF":"paint",l),accent:c(new xa({color:i.accent||1053204,metalness:.5,roughness:.38,clearcoat:n?1:0,clearcoatRoughness:.05,side:me}),"accent"),caliper:c(new ce({color:i.sedan||i.cline?1724336:14200857,roughness:.35,metalness:.2}),"cw",()=>{}),glass:c(new ce({color:461068,metalness:.25,roughness:.03,side:me}),"cglass"),trim:c(new ce({color:789775,roughness:.5,side:me}),"cs"),chrome:c(new ce({color:13159632,roughness:.18,metalness:1,side:me}),"cglass"),kit:c(new ce({vertexColors:!0,metalness:.55,roughness:.48,side:me}),"cs"),head:c(new ce({color:16777215,emissive:14674687,emissiveIntensity:3,roughness:.2,side:me}),"cs"),tail:c(new ce({color:5899528,emissive:16716808,emissiveIntensity:1,roughness:.25,side:me}),"cs"),wheel:c(new ce({vertexColors:!0,metalness:.55,roughness:.4,side:me}),"cw",v=>{v.fragmentShader=v.fragmentShader.replace("#include <roughnessmap_fragment>","float lm = smoothstep( .01, .06, vColor.r ); float roughnessFactor = mix( .85, .32, lm );").replace("#include <metalnessmap_fragment>","float metalnessFactor = .8 * lm;")})},u=new Fe;u.rotation.order="YXZ";let f=new Fe,d=[],p=[];u.add(f);for(let v of["paint","accent","glass","trim","chrome","head","tail"]){if(!a[v])continue;let m=new Xt(a[v],h[v]);m.castShadow=v==="paint"||v==="accent"||v==="glass",m.userData.p=v,m.receiveShadow=v==="paint",m.userData.src=a[v],f.add(m),p.push(m)}for(let v of[i.wb/2+i.off,-i.wb/2+i.off])for(let m of[1,-1]){let x=new Fe,y=new Fe,_=new Xt(a.wheel,h.wheel);if(_.castShadow=!0,m<0&&(_.rotation.y=Math.PI),y.add(_),x.add(y),s){let M=new Xt(a.caliper,h.caliper);m<0&&(M.scale.x=-1),x.add(M)}x.position.set(m*(i.W/2-i.tw/2-.02),i.R,v),x.userData={spin:y,front:v>0,base:i.R,s:m,z:v},u.add(x),d.push(x)}return{kitMesh:null,spec:i,root:u,body:f,wheels:d,M:h,panels:p,damage:0,dent(...v){return Qv(this,...v)},far(v){if(v===!!this.isFar)return;this.isFar=v;let m=oc[i.id+"L"]||(oc[i.id+"L"]=Sd(i,0));for(let x of p)x.userData.own||m[x.userData.p]&&(x.geometry=v?m[x.userData.p]:x.userData.src);for(let x of d)x.userData.spin.children[0].castShadow=!v},repair(){this.damage=0;for(let v of p)v.userData.own&&(v.geometry.dispose(),v.geometry=v.userData.src,v.userData.own=!1)},dispose(){this.repair();for(let v in h)h[v].dispose();u.removeFromParent()}}}var $n={brawler:{name:"Brawler",text:"Bull bar and light plates. Quick, hits hard up front.",hp:100,armor:.12,ram:1.45,acc:1.05,mass:90},spikes:{name:"Spike Pit",text:"Spiked nose, sills and wheels. Hurts everyone it touches.",hp:95,armor:.08,ram:2.1,acc:1,mass:70},bulwark:{name:"Bulwark",text:"Welded steel all round. Slow, very hard to kill.",hp:150,armor:.32,ram:1.25,acc:.84,mass:420}},bn=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Pt(t);for(let r=0;r<e;r++){let a=.86+.28*Math.abs(Math.sin(r*1.7));n[r*3]=s.r*a,n[r*3+1]=s.g*a,n[r*3+2]=s.b*a}return i.setAttribute("color",new te(n,3)),i},tn=(i,t,e,n,s,r,a,o=0,c=0,l=0)=>{let h=new ee(i,t,e);return h.applyMatrix4(new Ht().makeRotationFromEuler(new Ge(o,c,l))),bn(h.translate(n,s,r),a)},Ir=(i,t,e,n=24)=>bn(new Tr(new $i(i.map(s=>new U(...s)),!1,"catmullrom",.12),n,t,8),e),Lr=(i,t,e,n,s)=>{let r=new ps(i,t,7).translate(0,t/2,0);return r.applyQuaternion(new Te().setFromUnitVectors(new U(0,1,0),new U(...n).normalize())),bn(r.translate(...e),s)},Yn=7172728,Td=8012583,Pr=1711135,iu=14197020,Ad={};function ey(i,t){let e=[],n=i.W/2,s=i.L/2,r=i.low,[a,o,c,l]=i.cabin,h=[i.wb/2+i.off,-i.wb/2+i.off],u=i.R+.09,f=w=>{let E=0;for(;E<i.deck.length-2&&w<i.deck[E+1][0];)E++;let[S,A]=[i.deck[E],i.deck[E+1]];return S[1]+(w-S[0])/(A[0]-S[0])*(A[1]-S[1])},d=f(0),p=s-.95,v=f(p)+.05,m=Math.atan((f(p-.4)-f(p+.4))/.8),x=(w,E,S,A)=>e.push(Lr(.025,.03,[w,E,S],[A,0,0],10133412));for(let w of[-1,1])for(let E=0;E<4;E++)e.push(Ir([[w*.16*(E+.5),d+.03,a+.04],[w*.13*(E+.5),i.H+.03,o+.02]],.014,Pr,4));e.push(Ir([[-n*.86,d,c],[-n*.72,i.H+.07,c],[n*.72,i.H+.07,c],[n*.86,d,c]],.035,Yn));for(let w of[-1,1])e.push(Ir([[w*n*.7,i.H+.06,c],[w*n*.62,1,-s+.45]],.03,Yn,6));((w,E,S)=>{e.push(Ir([[-S,r+.18,w-.3],[-S,r+.2,w],[-S*.92,E,w+.03],[S*.92,E,w+.03],[S,r+.2,w],[S,r+.18,w-.3]],.045,Yn,40),Ir([[-S,(r+E)/2+.08,w+.02],[S,(r+E)/2+.08,w+.02]],.04,Yn,4));for(let A of[-1,1])e.push(Ir([[A*S*.4,r+.15,w],[A*S*.4,E,w+.03]],.035,Yn,4),tn(.07,.07,.42,A*S*.55,r+.3,w-.2,Pr))})(s+.26,.78,n*.8);let _=(w,E,S,A)=>{let T=h[0]-u-.03,b=h[1]+u+.03,R=T-b,D=(T+b)/2;for(let N of[-1,1]){let B=N*(n+.03+w/2);e.push(tn(w,E,R,B,r+.08+E/2,D,S));let G=Math.round(R/.3);for(let H=0;H<=G;H++)x(B+N*w/2,r+.13,b+.05+H/G*(R-.1),N),x(B+N*w/2,r+.03+E,b+.05+H/G*(R-.1),N),A&&e.push(Lr(.045,.26,[B,r+.08+E/2,b+.05+H/G*(R-.1)],[N,.1,0],11844030))}};if(t==="brawler"&&(_(.035,.24,Td),e.push(tn(n*.9,.025,.75,0,v,p,Yn,m),tn(n*.34,.03,.76,0,v+.005,p,iu,m))),t==="spikes"){_(.03,.2,Pr,!0);for(let w=0;w<9;w++){let E=(w/4-1)*n*.82;e.push(Lr(.055,.42,[E,.42+w%2*.2,s+.26],[E*.25,.05,1],11844030))}e.push(tn(n*1.8,.09,.09,0,.45,s+.24,Pr),tn(n*1.7,.09,.09,0,.62,-s-.12,Pr));for(let w=0;w<7;w++)e.push(Lr(.05,.3,[(w/3-1)*n*.78,.62,-s-.14],[0,.1,-1],11844030));for(let w=0;w<5;w++)e.push(Lr(.03,.17,[(w/2-1)*n*.6,i.H+.1,c],[0,1,0],11844030))}if(t==="bulwark"){_(.07,.5,Yn);let w=new Qt(n*.05,n*1.02,.62,2,1);e.push(bn(w.scale(1,1,.42).rotateY(Math.PI/2).translate(0,.46,s+.2),Pr));for(let E of[-1,1]){e.push(tn(n*1.08,.62,.07,E*n*.5,.48,s+.36,Yn,-.18,E*.42),tn(n*1.09,.1,.075,E*n*.5,.66,s+.38,iu,-.18,E*.42),tn(.06,.34,o-l-.2,E*(n*.86+.03),d+.16,(o+l)/2,Yn,0,0,E*.3));for(let S of h)e.push(tn(.06,.2,u*1.7,E*(n+.05),i.R+u*.78,S,Td))}e.push(tn(n*1.75,.5,.07,0,.55,-s-.12,Yn),tn(n*1.76,.1,.075,0,.66,-s-.125,iu),tn(n*1.2,.04,o-c,0,i.H+.045,(o+c)/2,Yn),tn(n*1.4,.035,.95,0,v+.01,p,Yn,m))}let M=de(e.map(w=>{for(let E of Object.keys(w.attributes))["position","normal","color"].includes(E)||w.deleteAttribute(E);return w}));return M.setAttribute("dmg",new te(new Float32Array(M.attributes.position.count),1)),M}var au=()=>{let i=[tn(.24,.2,.62,0,.1,-.05,2764081),tn(.16,.18,.26,.2,.05,0,5069364)];for(let t=0;t<6;t++){let e=t/6*6.283;i.push(bn(new Qt(.018,.018,.85,7).rotateX(Math.PI/2).translate(Math.cos(e)*.055,.12+Math.sin(e)*.055,.6),8685967))}for(let t of[.35,.7,.98])i.push(bn(new Qt(.085,.085,.03,14).rotateX(Math.PI/2).translate(0,.12,t),3356476));return i.push(bn(new Qt(.12,.16,.12,12).translate(0,-.04,0),1842721)),de(i.map(t=>(t.deleteAttribute("uv"),t)))},ou=()=>{let i=[bn(new Qt(.07,.07,.72,12).rotateX(Math.PI/2),14672870),bn(new ps(.07,.2,12).rotateX(Math.PI/2).translate(0,0,.46),14038044)];for(let t=0;t<4;t++)i.push(bn(new ee(.26,.012,.16).rotateZ(t*Math.PI/4).translate(0,0,-.28),3356476));return de(i.map(t=>(t.deleteAttribute("uv"),t)))},ny=()=>{let i=[tn(.12,.14,.3,0,-.03,0,1842721)];for(let t of[-.12,.12])for(let e of[.1,.32])i.push(bn(new Qt(.105,.105,.95,14,1,!0).rotateX(Math.PI/2).translate(t,e,.1),5069364),bn(new Ye(.105,.015,6,16).translate(t,e,.575),2237738),bn(new Sr(.1,14).translate(t,e,.5),394759),bn(new ps(.06,.16,10).rotateX(Math.PI/2).translate(t,e,.58),14038044));return de(i.map(t=>(t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t)))},cu=()=>{let i=[bn(new Qt(.34,.42,.16,18).translate(0,.08,0),2895924),bn(new Qt(.12,.12,.06,12).translate(0,.19,0),14692378)];for(let t=0;t<8;t++)i.push(Lr(.03,.12,[Math.cos(t*.785)*.36,.1,Math.sin(t*.785)*.36],[Math.cos(t*.785),.4,Math.sin(t*.785)],11054514));return de(i.map(t=>(t.deleteAttribute("uv"),t)))},Rd=()=>de([tn(.24,.8,.2,0,.1,0,16777215),tn(.8,.24,.201,0,.1,0,16777215)]),su,ru;function Ei(i,t){if(i.kitMesh){let o=i.kitMesh;o.userData.own&&o.geometry.dispose(),i.panels.splice(i.panels.indexOf(o),1),o.removeFromParent(),i.turret.removeFromParent(),i.kitMesh=i.turret=null}if(!$n[t])return;let e=i.spec.id+t,n=Ad[e]||(Ad[e]=ey(i.spec,t)),s=i.kitMesh=new Xt(n,i.M.kit);s.castShadow=s.receiveShadow=!0,s.userData.src=n,i.body.add(s),i.panels.push(s);let r=i.turret=new Fe,a=i.spec.cabin;su=su||au(),ru=ru||ny(),i.gun=new Xt(su,i.M.kit),i.pod=new Xt(ru,i.M.kit),i.gun.castShadow=i.pod.castShadow=!0,r.add(i.gun,i.pod),r.position.set(0,i.spec.H+.12,(a[1]+a[2])/2),i.gun.visible=i.pod.visible=!1,i.body.add(r)}var pt=i=>document.querySelector(i),Xe=i=>[...document.querySelectorAll(i)],jt=(()=>{try{return JSON.parse(localStorage.frostline||"{}")}catch{return{}}})(),Tn=()=>{try{localStorage.frostline=JSON.stringify(jt)}catch{}},Si=i=>`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`,Zn=(i,t)=>(pt("#loadtext").textContent=i,pt("#loadbar").style.transform=`scaleX(${t})`,new Promise(e=>setTimeout(e,20))),ut={},xn=new sc,vn={},An={throttle:0,brake:0,steer:0,hand:!1},oi=U,lu=new oi,ks=new oi,pe=new oi,On=new oi,Ea={reflections:1,shadows:1,sss:1,normals:1,particles:1,ao:1,vol:1,blur:1,bloom:1,grade:1,dynamic:1,ripples:1},ci=Ae.map((i,t)=>t).sort((i,t)=>wa.indexOf(Ae[i].cls)-wa.indexOf(Ae[t].cls)||i-t),g={modeK:"race",mapK:"city",garage:null,flow:!1,viewK:"home",R:null,scene:null,cam:null,world:null,sky:null,terrain:null,lakes:null,forest:null,post:null,sun:null,spot:null,snow:null,spray:null,tracks:null,q:null,qk:null,T:null,player:null,car:null,time:"dawn",state:"menu",event:"city",rivals:[],race:null,camMode:0,dyn:1,clock:0,last:0,fps:60,orbit:.6,carI:0,colI:0,histT:0,slow:0,openWorld:null,demo:null,kit:$n[jt.kit]?jt.kit:"brawler",shake:0,camYaw:0,mode:null,ghost:null,cops:[],flashT:0,trigger:!1,acc:0,hist:[],adapt:0,drag:0,dragX:null,hudT:0};var Sa={low:{name:"Low",scale:.6,shadow:1024,taps:4,refl:.22,rip:160,cube:64,rate:.5,near:65,far:520,detail:.6,ao:5,vol:6,mb:4,snow:700,fancy:!1,samples:0},medium:{name:"Medium",scale:.8,shadow:1024,taps:6,refl:.32,rip:224,cube:96,rate:1,near:90,far:700,detail:.8,ao:7,vol:9,mb:6,snow:1500,fancy:!0,samples:0},high:{name:"High",scale:1,shadow:2048,taps:9,refl:.5,rip:256,cube:160,rate:2,near:130,far:950,detail:1.1,ao:10,vol:16,mb:8,snow:2600,fancy:!0,samples:0},ultra:{name:"Ultra",scale:1.25,shadow:4096,taps:14,refl:.75,rip:384,cube:256,rate:3,near:170,far:1300,detail:1.5,ao:14,vol:26,mb:12,snow:4e3,fancy:!0,samples:4}},Ta={free:{name:"Free roam",text:"Drive anywhere: forest roads, mountain passes, open ice. Sedans share the road."},loop:{name:"Frostline Loop",text:"The full perimeter road past all four lakes. 1 lap.",path:"loop",laps:1,alat:8.2},forest:{name:"Black Spruce Sprint",text:"Point to point through the deep forest.",path:"forest",laps:1,alat:7.6},city:{name:"Frosthaven Street GP",text:"Three laps between the towers. Right-angle corners.",path:"city",laps:3,alat:6.4},ice:{name:"Frozen Lake GP",text:"Two laps on bare ice. Brake early, slide long.",path:"ice",laps:2,alat:2.7},trial:{name:"Time trial",text:"The forest road, alone against the ghost of your best run.",path:"forest",laps:1,alat:7.6,solo:!0},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",mode:90},demo:{name:"Demolition arena",text:"Eight armoured cars, one closed arena, three minutes. Drive through the glowing circles for a minigun, rockets or mines, then wreck the rest.",mode:180,arena:!0},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",mode:120}},Ti={race:{name:"Race",text:"Five rivals, first to the line.",maps:["city","loop","forest","ice"]},trial:{name:"Time trial",text:"Alone against the ghost of your best run.",maps:["forest","loop","city","ice"]},free:{name:"Free roam",text:"The whole open world, no clock. Traffic shares the road.",maps:["city","loop","forest","ice"]},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",maps:["ice"]},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",maps:["city"]},demo:{name:"Demolition",text:"Eight armoured cars, three minutes. Drive through the glowing circles for a minigun, rockets or mines.",maps:["arena"]}},Bs={city:{name:"Frosthaven City",text:"Towers, shops and right-angle corners."},loop:{name:"Lake Loop",text:"The long perimeter road past all four lakes."},forest:{name:"Black Spruce Forest",text:"Fast sweepers through deep forest."},ice:{name:"Frozen Lake",text:"Bare ice. Brake early, slide long."},arena:{name:"Demolition Arena",text:"A walled bowl with ramps, barrels and a crowd."}};var cc=class extends Yo{constructor(t){super(t),this.type=ke}parse(t){let a=function(A,T){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(T||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(T||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(T||""))}},h=`
`,u=function(A,T,b){T=T||1024;let D=A.pos,N=-1,B=0,G="",H=String.fromCharCode.apply(null,new Uint16Array(A.subarray(D,D+128)));for(;0>(N=H.indexOf(h))&&B<T&&D<A.byteLength;)G+=H,B+=H.length,D+=128,H+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(D,D+128)));return-1<N?(b!==!1&&(A.pos+=B+N+1),G+H.slice(0,N)):!1},f=function(A){let T=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,B={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},G,H;for((A.pos>=A.byteLength||!(G=u(A)))&&a(1,"no header found"),(H=G.match(T))||a(3,"bad initial token"),B.valid|=1,B.programtype=H[1],B.string+=G+`
`;G=u(A),G!==!1;){if(B.string+=G+`
`,G.charAt(0)==="#"){B.comments+=G+`
`;continue}if((H=G.match(b))&&(B.gamma=parseFloat(H[1])),(H=G.match(R))&&(B.exposure=parseFloat(H[1])),(H=G.match(D))&&(B.valid|=2,B.format=H[1]),(H=G.match(N))&&(B.valid|=4,B.height=parseInt(H[1],10),B.width=parseInt(H[2],10)),B.valid&2&&B.valid&4)break}return B.valid&2||a(3,"missing format specifier"),B.valid&4||a(3,"missing image size specifier"),B},d=function(A,T,b){let R=T;if(R<8||R>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);R!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");let D=new Uint8Array(4*T*b);D.length||a(4,"unable to allocate buffer space");let N=0,B=0,G=4*R,H=new Uint8Array(4),$=new Uint8Array(G),V=b;for(;V>0&&B<A.byteLength;){B+4>A.byteLength&&a(1),H[0]=A[B++],H[1]=A[B++],H[2]=A[B++],H[3]=A[B++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=R)&&a(3,"bad rgbe scanline format");let ht=0,nt;for(;ht<G&&B<A.byteLength;){nt=A[B++];let ft=nt>128;if(ft&&(nt-=128),(nt===0||ht+nt>G)&&a(3,"bad scanline data"),ft){let Tt=A[B++];for(let K=0;K<nt;K++)$[ht++]=Tt}else $.set(A.subarray(B,B+nt),ht),ht+=nt,B+=nt}let X=R;for(let ft=0;ft<X;ft++){let Tt=0;D[N]=$[ft+Tt],Tt+=R,D[N+1]=$[ft+Tt],Tt+=R,D[N+2]=$[ft+Tt],Tt+=R,D[N+3]=$[ft+Tt],N+=4}V--}return D},p=function(A,T,b,R){let D=A[T+3],N=Math.pow(2,D-128)/255;b[R+0]=A[T+0]*N,b[R+1]=A[T+1]*N,b[R+2]=A[T+2]*N,b[R+3]=1},v=function(A,T,b,R){let D=A[T+3],N=Math.pow(2,D-128)/255;b[R+0]=Fs.toHalfFloat(Math.min(A[T+0]*N,65504)),b[R+1]=Fs.toHalfFloat(Math.min(A[T+1]*N,65504)),b[R+2]=Fs.toHalfFloat(Math.min(A[T+2]*N,65504)),b[R+3]=Fs.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let x=f(m),y=x.width,_=x.height,M=d(m.subarray(m.pos),y,_),w,E,S;switch(this.type){case Mn:S=M.length/4;let A=new Float32Array(S*4);for(let b=0;b<S;b++)p(M,b*4,A,b*4);w=A,E=Mn;break;case ke:S=M.length/4;let T=new Uint16Array(S*4);for(let b=0;b<S;b++)v(M,b*4,T,b*4);w=T,E=ke;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:_,data:w,header:x.string,gamma:x.gamma,exposure:x.exposure,type:E}}setDataType(t){return this.type=t,this}load(t,e,n,s){function r(a,o){switch(a.type){case Mn:case ke:a.colorSpace=yi,a.minFilter=ze,a.magFilter=ze,a.generateMipmaps=!1,a.flipY=!0;break}e&&e(a,o)}return super.load(t,r,n,s)}};var iy=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("texture failed to decode")),n.src=i}),hu=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(i,0,0,t,t),n.getImageData(0,0,t,t).data},lc=(i,t)=>(i.wrapS=i.wrapT=mn,i.anisotropy=8,i.magFilter=ze,i.minFilter=an,i.generateMipmaps=!0,t&&(i.colorSpace=Se),i.needsUpdate=!0,i);async function Cd(){let i=window.ASSETS;if(!i)return null;let t={};await Promise.all(["snow","rock","asphalt","bark"].map(async e=>{let[n,s,r]=await Promise.all(i[e].map(iy)),a=1024,o=hu(s,a),c=hu(r,a),l=new Uint8Array(a*a*4);for(let h=0;h<l.length;h+=4)l[h]=o[h],l[h+1]=255-o[h+1],l[h+2]=c[h+1],l[h+3]=c[h];t[e]={pack:lc(new Yi(l,a,a)),map:lc(new cn(n),!0),normalMap:lc(new cn(s)),orm:lc(new cn(r)),raw:e==="asphalt"?{d:hu(n,512),p:l}:null}})),t.hdr={};for(let e in i.hdr)t.hdr[e]=sy(i.hdr[e]);return t}function sy(i){let t=new cc;t.setDataType(Mn);let{data:e,width:n,height:s}=t.parse(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength)),r=0,a=0,o=0,c=0,l=0,h=[0,0,0],u=0;for(let p=0;p<s/2;p++)for(let v=0;v<n;v++){let m=(p*n+v)*4,x=e[m]+e[m+1]+e[m+2];if(x>r&&(r=x,a=v,o=p),c+=Math.min(x/3,4),l++,p>s*.47){for(let y=0;y<3;y++)h[y]+=Math.min(e[m+y],4);u++}}let f=new Uint16Array(n*s*4);for(let p=0;p<f.length;p++)f[p]=Fs.toHalfFloat(Math.min(e[p],60));let d=new Yi(f,n,s,pn,ke);return d.wrapS=mn,d.magFilter=d.minFilter=ze,d.needsUpdate=!0,{tex:d,phi:((a+.5)/n-.5)*Math.PI*2,el:(.5-(o+.5)/s)*Math.PI,mean:c/l,horizon:h.map(p=>p/u)}}var Oe=new gs(77);function Dr(i,t,e,n){let s=new Yi(i,t,e,pn);return s.wrapS=s.wrapT=mn,s.magFilter=ze,s.minFilter=an,s.generateMipmaps=!0,s.anisotropy=4,n&&(s.colorSpace=Se),s.needsUpdate=!0,s}function ry(i,t,e,n){let s=new Float32Array(t*e),r=new Float32Array(t*e),a=1/(2*n+1);for(let o=0;o<e;o++){let c=0;for(let l=-n;l<=n;l++)c+=i[o*t+(l+t)%t];for(let l=0;l<t;l++)s[o*t+l]=c*a,c+=i[o*t+(l+n+1)%t]-i[o*t+(l-n+t)%t]}for(let o=0;o<t;o++){let c=0;for(let l=-n;l<=n;l++)c+=s[(l+e)%e*t+o];for(let l=0;l<e;l++)r[l*t+o]=c*a,c+=s[(l+n+1)%e*t+o]-s[(l-n+e)%e*t+o]}return r}function Aa(i,t,e,n,s,r,a){let o=new Float32Array(i*t);for(let d=0;d<t;d++)for(let p=0;p<i;p++)o[d*i+p]=e(p/i,d/t);let c=ry(o,i,t,Math.max(3,i>>6)),l=r&&new Uint8Array(i*t*4),h=new Uint8Array(i*t*4),u=new Uint8Array(i*t*4),f=new Uint8Array(i*t*4);for(let d=0;d<t;d++)for(let p=0;p<i;p++){let v=d*i+p,m=v*4,x=(o[d*i+(p+1)%i]-o[d*i+(p+i-1)%i])*n,y=(o[(d+1)%t*i+p]-o[(d+t-1)%t*i+p])*n;if(a){let A=a(p/i,d/t);x+=A[0],y+=A[1]}let _=1/Math.sqrt(x*x+y*y+1),M=j(1-(c[v]-o[v])*s),w=r(o[v],M,p/i,d/t),E=(-x*_*.5+.5)*255,S=(-y*_*.5+.5)*255;h[m]=E,h[m+1]=S,h[m+2]=(_*.5+.5)*255,h[m+3]=255,u[m]=M*255,u[m+1]=w[3]*255,u[m+2]=0,u[m+3]=255,l[m]=j(w[0])*255,l[m+1]=j(w[1])*255,l[m+2]=j(w[2])*255,l[m+3]=255,f[m]=E,f[m+1]=S,f[m+2]=w[3]*255,f[m+3]=M*255}return{map:Dr(l,i,t,!0),normalMap:Dr(h,i,t),orm:Dr(u,i,t),pack:Dr(f,i,t)}}function Id(i){let t={};t.snow=Aa(512,512,(s,r)=>{let a=Oe.fbm(s*4,r*4,3,4);return .5+.35*Oe.fbm(s*8+3,r*8,5,8)+.12*Math.sin((r*14+a*1.6)*Math.PI*2)*(.5+a)+.05*Oe.n(s*128,r*128,128)},5,1.6,(s,r)=>[.9,.93,.97,j(.72-s*.3+.12)]),t.rock=Aa(512,512,(s,r)=>{let a=fe(0,.14,Oe.cell(s*7+Oe.fbm(s*6,r*6,3,6)*.5,r*7,7));return .65*Oe.ridged(s*5,r*5,6,5)+.3*a},9,2.6,(s,r)=>{let a=.22+s*.3;return[a*1.02,a*.98,a*.95,.9-s*.2]}),t.ice=Aa(512,512,(s,r)=>{let a=Oe.fbm(s*5,r*5,4,5)*.8,o=Oe.fbm(s*5+9,r*5+4,4,5)*.8,c=1-fe(0,.035,Oe.cell(s*4+a,r*4+o,4)),l=1-fe(0,.05,Oe.cell(s*11+o,r*11+a,11));return j(c*.8+l*.35*fe(-.15,.3,Oe.n(s*3,r*3,3)))},1.6,.8,(s,r,a,o)=>[.5+s*.5,.7+s*.3,.85+s*.15,j(.1+s*.5+.22*fe(-.1,.5,Oe.fbm(a*6,o*6,4,6)))]);let e=(s,r)=>{let a=(s-.5)*16,o=Oe.fbm(s*8,r*16,5,8),c=fe(5.1,6.6,Math.abs(a)+o*2.6),l=Math.abs(Math.abs(a)-3);return c=Math.max(c,fe(.25,.75,o+.36-l*.5)*.55,fe(.35,.8,o+.45-Math.abs(a)*.7)*.5),c},n=i&&i.asphalt.raw;return t.road=Aa(512,1024,(s,r)=>{let a=e(s,r),o=Oe.n(s*128,r*256,256)*.5+.5;return ot(.25+o*.14+.1*Oe.fbm(s*16,r*32,3,16),.62+.12*Oe.fbm(s*24,r*48,3,24),a)},5,1.8,(s,r,a,o)=>{let c=(a-.5)*16,l=e(a,o),h=Oe.n(a*100,o*200,200),u=.17+h*.05+.05*Oe.fbm(a*8,o*16,4,8),f=u,d=u*1.08;if(n){let m=(o*8%1*512|0)*512+(a*4%1*512|0),x=m*4,y=(.62+.25*Oe.fbm(a*8,o*16,4,8))/255;u=n.d[x]*y,f=n.d[x+1]*y,d=n.d[x+2]*y}let p=fe(-.4,.05,Oe.fbm(a*24,o*48,3,24)+.18);return(Math.abs(Math.abs(c)-5.05)<.09||Math.abs(c)<.09&&o*4%1<.5)&&(u=ot(u,.82,p),f=ot(f,.8,p),d=ot(d,.74,p)),[ot(u,.88,l),ot(f,.91,l),ot(d,.96,l),j(ot(.62+h*.1-.2*fe(0,.4,Oe.fbm(a*4,o*8,3,4)),.8,l))]},n&&((s,r)=>{let a=(r*8%1*1024|0)*1024+(s*4%1*1024|0),o=-(1-e(s,r))/90;return[(n.p[a*4]-128)*o,(n.p[a*4+1]-128)*o]})),t.road.map.anisotropy=t.road.normalMap.anisotropy=8,t.road.map.wrapS=t.road.normalMap.wrapS=t.road.orm.wrapS=kn,t.bark=Aa(256,256,(s,r)=>.6*Oe.ridged(s*10,r*2,4,2)+.2*Oe.fbm(s*16,r*16,3,16),5,2,s=>[.2+s*.25,.15+s*.2,.12+s*.16,.95]),t.snowScan=i?i.snow:t.snow,i&&(t.rock=i.rock,t.bark=i.bark,t.asphalt=i.asphalt),t.bough=oy(),t.puff=cy(),t.blob=ly(),t}function ay(i,t=!0){let e=new gn(i);return t&&(e.colorSpace=Se),e.anisotropy=4,e}function oy(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=Ze(5);t.lineCap="round";let n=(r,a,o,c,l)=>{let h=Math.hypot(o-r,c-a)/1.7,u=Math.atan2(c-a,o-r);for(let f=0;f<h;f++){let d=f/h,p=ot(r,o,d),v=ot(a,c,d);for(let m of[-1,1]){let x=u+m*(.75+e()*.5),y=l*(.6+e()*.6)*(1-d*.5),_=30+e()*34;t.strokeStyle=`rgb(${_*.62},${_*1.12},${_*.78})`,t.lineWidth=2.1,t.beginPath(),t.moveTo(p,v),t.lineTo(p+Math.cos(x)*y,v+Math.sin(x)*y),t.stroke()}}},s=[];for(let r=0;r<9;r++)for(let a of[-1,1]){let o=236-r*23,c=(1-Math.pow(Math.abs(r-3)/7.5,1.6))*104+12;s.push([128,o,128+a*c,o-34-e()*16])}t.globalAlpha=.9,t.fillStyle="#17261c",t.beginPath(),t.moveTo(128,8),s.forEach(r=>r[2]>128&&0);for(let r of s.filter(a=>a[2]>128).reverse())t.lineTo(r[2]-12,r[3]+10);t.lineTo(128,250);for(let r of s.filter(a=>a[2]<128))t.lineTo(r[2]+12,r[3]+10);t.fill(),t.globalAlpha=1,s.forEach(r=>n(...r,24)),n(128,256,128,14,20),s.push([128,236,128,24]);for(let r of s)for(let a=0;a<13;a++){let o=.12+e()*.84,c=ot(r[0],r[2],o),l=ot(r[1],r[3],o),h=205+e()*50;t.fillStyle=`rgba(${h*.93},${h*.97},${h},.92)`,t.beginPath(),t.ellipse(c+(e()-.5)*22,l+(e()-.5)*22,2+e()*6,2+e()*4,e()*3,0,7),t.fill()}return ay(i)}function cy(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Math.hypot(s-31.5,n-31.5)/32,a=Oe.fbm(s/14,n/14,4),o=j(fe(1,.15,r+a*.45)),c=(n*64+s)*4;t[c]=t[c+1]=t[c+2]=255,t[c+3]=o*255}let e=Dr(t,64,64);return e.wrapS=e.wrapT=kn,e}function ly(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Math.max(Math.abs(s-31.5),Math.abs(n-31.5))/32,a=Math.hypot(s-31.5,n-31.5)/32,o=(n*64+s)*4,c=1-.72*fe(1,.45,r*.5+a*.5);t[o]=c*250,t[o+1]=c*252,t[o+2]=255*Math.min(1,c*1.03),t[o+3]=255,c>.985&&(t[o]=t[o+1]=t[o+2]=255)}let e=Dr(t,64,64);return e.wrapS=e.wrapT=kn,e}var Vs=[[-364,-12,40],[-40,312,40],[890,-560,48],[-740,-790,44],[705,945,38]],li={x:3e3,z:3e3,px:14,pz:-8,r:14};Vs.push([li.x+li.px,li.z+li.pz,li.r]);function Hn(i,t){let e=-1e3;for(let[n,s,r]of Vs){let a=i-n,o=t-s;if(a*a+o*o>6400)continue;let c=Math.atan2(o,a);e=Math.max(e,r*(.86+.1*Math.sin(c*3+n)+.05*Math.sin(c*7+s)+.02*Math.sin(c*17+n))-Math.hypot(a,o))}return e}var Hs=i=>i.toFixed(1),Ra=`float poolD( vec2 p ){ float b = -1e3; vec2 d; float a, l;
${Vs.map(([i,t,e])=>`d = p - vec2( ${Hs(i)}, ${Hs(t)} ); l = length( d ); if( l < 80. ){ a = atan( d.y, d.x ); b = max( b, ${Hs(e)} * ( .86 + .1 * sin( a * 3. + ${Hs(i)} ) + .05 * sin( a * 7. + ${Hs(t)} ) + .02 * sin( a * 17. + ${Hs(i)} ) ) - l ); }`).join(`
`)}
return b; }`,Os=60,hc=8,uc=class{constructor(t,e,n){this.r=t,this.U=e,this.n=n,this.on=!0,this.live=!1,this.acc=0,this.queue=[],this.org=new gt(1e6,0);let s=()=>new Je(n,n,{type:ke,format:pn,depthBuffer:!1,magFilter:ze,minFilter:ze});this.a=s(),this.b=s(),this.drops=Array.from({length:hc},()=>new Me),this.mat=new We({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},off:{value:new gt},org:{value:this.org},px:{value:1/n},wipe:{value:1},drop:{value:this.drops}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 off, org; uniform float px, wipe; uniform vec4 drop[ ${hc} ]; ${Ra}
        vec2 W( vec2 v ){ return org + ( v - .5 ) * ${Hs(Os)}; }
        float N( vec2 e, float h ){ return poolD( W( u + e ) ) > 0. ? textureLod( t, u + off + e, 0. ).r : h; }
        void main(){ vec2 p = W( u ), q = u + off; vec2 c = textureLod( t, q, 0. ).rg;
          if( wipe > .5 || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. ) c = vec2( 0. );
          if( poolD( p ) < -.4 ){ gl_FragColor = vec4( 0. ); return; }
          float lap = N( vec2( px, 0. ), c.r ) + N( vec2( -px, 0. ), c.r ) + N( vec2( 0., px ), c.r ) + N( vec2( 0., -px ), c.r ) - 4. * c.r;
          float h = c.r + ( c.r - c.g ) * .992 + lap * .22; h *= .998;
          for( int i = 0; i < ${hc}; i ++ ){ vec2 d = ( p - drop[ i ].xy ) / drop[ i ].z; float k = dot( d, d ); h += drop[ i ].w * ( 1. - k ) * exp( - k ); }
          vec2 e = min( u, 1. - u ); h *= smoothstep( 0., .06, min( e.x, e.y ) );
          gl_FragColor = vec4( clamp( h, -.6, .6 ), c.r, 0., 1. ); }`}),this.q=new Xt(new Ce(2,2),this.mat),this.q.frustumCulled=!1,this.cam=new gi}drop(t,e,n,s){this.live&&this.queue.length<hc&&this.queue.push([t,e,n,s])}update(t,e,n){let s=this.U;if(!Vs.some(([f,d,p])=>Math.hypot(f-t,d-e)<p+Os*.6)||!this.on){this.live=!1,this.queue.length=0,s.uRip.value.w=0;return}let a=Os/this.n,o=Math.round(t/a)*a,c=Math.round(e/a)*a,l=this.mat.uniforms;l.wipe.value=!this.live||Math.hypot(o-this.org.x,c-this.org.y)>Os?1:0,this.live=!0,this.acc=Math.min(this.acc+n,.05);let h=this.r.getRenderTarget(),u=!0;for(;this.acc>=1/60;)this.acc-=1/60,l.off.value.set(u?(o-this.org.x)/Os:0,u?(c-this.org.y)/Os:0),u&&this.org.set(o,c),this.drops.forEach((f,d)=>{let p=this.queue[d];p?f.set(p[0],p[1],p[2],p[3]):f.set(0,0,1,0)}),l.t.value=this.a.texture,this.r.setRenderTarget(this.b),this.r.render(this.q,this.cam),[this.a,this.b]=[this.b,this.a],u=!1,l.wipe.value=0;u||(this.queue.length=0),this.r.setRenderTarget(h),s.tRip.value=this.a.texture,s.uRip.value.set(this.org.x,this.org.y,Os,1)}},fc=class{constructor(t,e,n){let s=[],r=[],o=(u,f)=>{for(let d=0;d<11;d++){let p=d/11*6.2832,v=f*(.78+.22*Math.sin(d*2.4)+.1*Math.sin(d*5.1));s.push(Math.cos(p)*v,u,Math.sin(p)*v)}};o(.1,.96),o(.05,1),o(-.2,.9),s.push(0,.11,0);for(let u=0;u<11;u++){let f=(u+1)%11;r.push(11*3,f,u);for(let d of[0,11])r.push(d+u,d+f,d+11+u,d+f,d+11+f,d+11+u)}let c=new oe;c.setAttribute("position",new Vt(s,3)),c.setIndex(r),c=c.toNonIndexed(),c.computeVertexNormals();let l=new Float32Array(c.attributes.position.count*3),h=c.attributes.position;for(let u=0;u<h.count;u++)l.set(h.getY(u)>.04?[.84,.9,.95]:[.3,.56,.64],u*3);c.setAttribute("color",new te(l,3)),this.f=[];for(let[u,f,d]of Vs.slice(0,5))for(let p=0;p<16;p++){let v=n()*6.283,m=d*(.35+.42*n()),x=.5+n()*n()*1.9;this.f.push({x:u+Math.cos(v)*m,z:f+Math.sin(v)*m,s:x,vx:0,vz:0,a:n()*6.283,w:0})}this.m=new be(c,e,this.f.length),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,t.add(this.m),this.M=new Ht,this.q=new Te,this.e=new Ge,this.p=new U,this.s=new U,this.first=!0}update(t,e,n,s){let r=this.first,a=Math.sin(t.yaw),o=Math.cos(t.yaw);this.f.forEach((c,l)=>{let h=Math.hypot(c.x-t.x,c.z-t.z);if(!this.first&&h>320)return;if(r=!0,h<8)for(let p of[1.5,0,-1.5]){let v=c.x-t.x-a*p,m=c.z-t.z-o*p,x=Math.hypot(v,m)||.01,y=c.s*.9+1.05;if(x<y){let _=v/x,M=m/x;c.x+=_*(y-x),c.z+=M*(y-x);let w=Math.max(0,(t.vx-c.vx)*_+(t.vz-c.vz)*M);c.vx+=_*w*.8,c.vz+=M*w*.8,c.w+=(_*o-M*a)*w*.12}}let u=Hn(c.x,c.z)-c.s;if(u<0){let v=Hn(c.x+.5,c.z)-Hn(c.x-.5,c.z),m=Hn(c.x,c.z+.5)-Hn(c.x,c.z-.5),x=Math.hypot(v,m)||1;c.x+=v/x*Math.min(.5,-u),c.z+=m/x*Math.min(.5,-u);let y=(c.vx*v+c.vz*m)/x;y<0&&(c.vx-=1.3*y*v/x,c.vz-=1.3*y*m/x)}let f=Math.exp(-.9*n);c.vx*=f,c.vz*=f,c.w=j(c.w*f,-2,2),c.x+=c.vx*n,c.z+=c.vz*n,c.a+=(c.w+.02*Math.sin(l))*n;let d=Math.hypot(c.vx,c.vz);d>.8&&Math.random()<.3&&s.drop(c.x,c.z,c.s,-.006*Math.min(4,d)),this.M.compose(this.p.set(c.x,Math.sin(e*1.3+l)*.02,c.z),this.q.setFromEuler(this.e.set(Math.sin(e*1.1+l*2)*.03,c.a,Math.cos(e*.9+l)*.03)),this.s.set(c.s,.7+c.s*.3,c.s)),this.m.setMatrixAt(l,this.M)}),r&&(this.m.instanceMatrix.needsUpdate=!0),this.first=!1}};var Ri=4096,Ue=4,re=Ri/Ue+1,Nt=Ri/2,hy=6.4,vs=new gs(20261),kt={gx:-368,gz:-672,pitch:86,nx:6,nz:4,street:8,h:16};Object.assign(kt,{x0:kt.gx-11,x1:kt.gx+527,z0:kt.gz-11,z1:kt.gz+355,park:{x:kt.gx+3.5*86,z:kt.gz+1.5*86}});var Ai=(i,t)=>Math.hypot(Math.max(kt.x0-i,i-kt.x1,0),Math.max(kt.z0-t,t-kt.z1,0)),Ld=[[-350,250,430],[820,-620,300],[-900,-780,260],[700,850,240]];function uy(i,t){let e=Math.hypot(i,t)/Nt+vs.n(i/600+7,t/600)*.07,n=20+34*vs.fbm(i/800,t/800,4)+10*vs.fbm(i/190+5,t/190,4);n+=fe(.05,.5,vs.n(i/900+31,t/900+8))*vs.ridged(i/420,t/420,5)*85,n+=fe(.7,1,e)*(60+360*vs.ridged(i/640+3,t/640,6)),n=n>9?n:3+6*Math.exp((n-9)/6);let s=vs.fbm(i/170,t/170+40,4)*.42;for(let a of Ld){let o=Math.hypot(i-a[0],t-a[1])/a[2]+s;o<1.7&&(n=ot(-8,n,fe(.72,1.6,o)))}let r=Ai(i,t);return r<95&&(n=ot(kt.h-.3,n,fe(6,95,r))),n}var Gs=class{constructor(t,e){this.n=t.length/2,this.closed=e,this.p=t;let n=this.n;this.yaw=new Float32Array(n),this.curv=new Float32Array(n);let s=0;for(let r=0;r<(e?n:n-1);r++)s+=this.d(r,r+1);this.step=s/(e?n:n-1),this.len=s;for(let r=0;r<n;r++){let a=this.i(r-1),o=this.i(r+1);this.yaw[r]=Math.atan2(t[o*2]-t[a*2],t[o*2+1]-t[a*2+1])}for(let r=0;r<n;r++){let a=this.yaw[this.i(r+3)]-this.yaw[this.i(r-3)];a=Math.atan2(Math.sin(a),Math.cos(a)),this.curv[r]=a/(6*this.step)}}i(t){return this.closed?(t%this.n+this.n)%this.n:j(t,0,this.n-1)}d(t,e){return t=this.i(t),e=this.i(e),Math.hypot(this.p[t*2]-this.p[e*2],this.p[t*2+1]-this.p[e*2+1])}speeds(t,e,n){let s=new Float32Array(this.n);for(let r=0;r<this.n;r++)s[r]=Math.min(n,Math.sqrt(t/Math.max(1e-4,Math.abs(this.curv[r]))));for(let r=0;r<2;r++)for(let a=this.n-1;a>=0;a--){let o=this.i(a+1);s[a]=Math.min(s[a],Math.sqrt(s[o]*s[o]+2*e*this.step))}return s}at(t,e){let n=t/this.step,s=Math.floor(n),r=n-s,a=this.i(s),o=this.i(s+1);e.x=ot(this.p[a*2],this.p[o*2],r),e.z=ot(this.p[a*2+1],this.p[o*2+1],r);let c=this.yaw[o]-this.yaw[a];return c=Math.atan2(Math.sin(c),Math.cos(c)),e.yaw=this.yaw[a]+c*r,e.i=a,e.curv=this.curv[a],e}};function Pd(i,t){let e=new $i(i.map(a=>new U(a[0],0,a[1])),t,"centripetal");e.arcLengthDivisions=1500;let n=Math.round(e.getLength()/4),s=e.getSpacedPoints(n),r=[];for(let a=0;a<(t?n:n+1);a++)r.push(s[a].x,s[a].z);return r}function uu(i,t,e){let n=Float32Array.from(i),s=n.length/2;for(;e--;){let r=n.slice();for(let a=0;a<s;a++){if(!t&&(a<1||a>s-2))continue;let o=(a-1+s)%s*2,c=(a+1)%s*2;r[a*2]=n[a*2]*.5+(n[o]+n[c])*.25,r[a*2+1]=n[a*2+1]*.5+(n[o+1]+n[c+1])*.25}n=r}return n}var fy=[[1300,0],[1230,-430],[1240,-800],[980,-1080],[560,-1050],[300,-760],[-80,-820],[-430,-1120],[-880,-1200],[-1270,-980],[-1240,-560],[-920,-330],[-1060,60],[-1240,480],[-1010,900],[-520,1010],[-60,900],[220,1140],[640,1240],[1060,1120],[1130,760],[900,480],[1040,260]],dy=[[300,-760],[240,-420],[330,-80],[260,300],[120,600],[-60,900]],py=[[330,-80],[620,-150],[860,60],[1040,260]],my=[[-80,-820],[-112,-765],[-110,-700],[-110,-676]],gy=[[240,-420],[198,-411],[168,-414],[152,-414]],xy=[[0,0],[3,0],[3,1],[5,1],[5,3],[2,3],[2,4],[0,4]],vy=[[-560,330],[-590,160],[-480,70],[-350,130],[-230,40],[-120,130],[-150,290],[-270,330],[-300,450],[-440,470]];function yy(i){let t=[];return i.forEach((e,n)=>{let s=i[(n+1)%i.length],r=c=>kt.gx+c*86,a=c=>kt.gz+c*86,o=Math.round((Math.abs(e[0]-s[0])+Math.abs(e[1]-s[1]))*86/4);for(let c=0;c<o;c++)t.push(ot(r(e[0]),r(s[0]),c/o),ot(a(e[1]),a(s[1]),c/o))}),t}var dc=class{constructor(){let t=this.H=new Float32Array(re*re);for(let e=0;e<re;e++)for(let n=0;n<re;n++)t[e*re+n]=uy(n*Ue-Nt,e*Ue-Nt);this.roads=[],this.segs=[],this.hash=new Map,this.addRoad(fy,!0),this.addRoad(dy,!1),this.addRoad(py,!1),this.addRoad(my,!1),this.addRoad(gy,!1),this.carve(),this.makePaths(),this.features(),this.dressing(),this.buildCity()}raw(t,e){let n=j((t+Nt)/Ue,0,re-1.001),s=j((e+Nt)/Ue,0,re-1.001),r=n|0,a=s|0,o=n-r,c=s-a,l=this.H,h=a*re+r;return o+c<1?l[h]+(l[h+1]-l[h])*o+(l[h+re]-l[h])*c:l[h+re+1]+(l[h+re]-l[h+re+1])*(1-o)+(l[h+1]-l[h+re+1])*(1-c)}addRoad(t,e){let n=Pd(t,e),s=n.length/2,r=new Float32Array(s);for(let l=0;l<s;l++)r[l]=Math.max(2.2,this.raw(n[l*2],n[l*2+1]));let a=l=>e?(l+s)%s:j(l,0,s-1);for(let l=0;l<7;l++){let h=new Float32Array(s);for(let u=0;u<s;u++){let f=0;for(let d=-15;d<=15;d++)f+=r[a(u+d)];h[u]=f/31}r=h}if(!e){let l=(v,m)=>Ai(v,m)<1?{h:kt.h}:this.roadAt(v,m),h=l(n[0],n[1]),u=l(n[s*2-2],n[s*2-1]),f=Math.min(45,s/2),d=h?h.h-r[0]:0,p=u?u.h-r[s-1]:0;for(let v=0;v<s;v++){r[v]+=d*fe(f,0,v)+p*fe(f,0,s-1-v);let m=this.roadAt(n[v*2],n[v*2+1]);m&&(v<60||v>s-60)&&(r[v]=ot(m.h,r[v],fe(6,20,m.d)))}}let o=this.roads.length,c=[];this.roads.push({a:n,h:r,n:s,closed:e});for(let l=0;l<(e?s:s-1);l++){let h=(l+1)%s;c.push([n[l*2],n[l*2+1],r[l],n[h*2],n[h*2+1],r[h],o,l])}for(let l of c){let h=this.segs.push(l)-1;for(let u=Math.floor((Math.min(l[0],l[3])-22)/32);u<=Math.floor((Math.max(l[0],l[3])+22)/32);u++)for(let f=Math.floor((Math.min(l[1],l[4])-22)/32);f<=Math.floor((Math.max(l[1],l[4])+22)/32);f++){let d=u*4096+f,p=this.hash.get(d);p||this.hash.set(d,p=[]),p.push(h)}}}roadAt(t,e){let n=this.hash.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!n)return null;let s=484,r=null,a=0,o=0,c=0;for(let l of n){let h=this.segs[l],u=h[3]-h[0],f=h[4]-h[1],d=j(((t-h[0])*u+(e-h[1])*f)/(u*u+f*f)),p=t-h[0]-u*d,v=e-h[1]-f*d,m=p*p+v*v;m<s&&(s=m,r=h,a=d,o=t-p,c=e-v)}return r?{d:Math.sqrt(s),h:ot(r[2],r[5],a),road:r[6],k:r[7],x:o,z:c}:null}carve(){let t=this.roadD=new Float32Array(re*re).fill(999),e=new Float32Array(re*re),n=50;for(let r of this.segs){let a=Math.max(0,Math.floor((Math.min(r[0],r[3])-n+Nt)/Ue)),o=Math.min(re-1,Math.ceil((Math.max(r[0],r[3])+n+Nt)/Ue)),c=Math.max(0,Math.floor((Math.min(r[1],r[4])-n+Nt)/Ue)),l=Math.min(re-1,Math.ceil((Math.max(r[1],r[4])+n+Nt)/Ue)),h=r[3]-r[0],u=r[4]-r[1],f=1/(h*h+u*u);for(let d=c;d<=l;d++)for(let p=a;p<=o;p++){let v=p*Ue-Nt-r[0],m=d*Ue-Nt-r[1],x=j((v*h+m*u)*f),y=Math.hypot(v-h*x,m-u*x),_=d*re+p;y<t[_]&&(t[_]=y,e[_]=ot(r[2],r[5],x))}}let s=this.H;for(let r=0;r<s.length;r++)t[r]<50&&Ai(r%re*Ue-Nt,(r/re|0)*Ue-Nt)>2&&(s[r]=ot(e[r]-.2,s[r],fe(13,48,t[r])))}makePaths(){let t=this.roads[0].a,e=this.roads[1].a,s=((r,a,o)=>{let c=1e9,l=0;for(let h=0;h<r.length/2;h++){let u=Math.hypot(r[h*2]-a,r[h*2+1]-o);u<c&&(c=u,l=h)}return l})(t,-60,900);this.paths={loop:new Gs(Float32Array.from(t),!0),forest:new Gs(uu([...e,...t.slice((s+1)*2)],!1,14),!1),ice:new Gs(uu(Pd(vy,!0),!0,4),!0),link:new Gs(Float32Array.from(this.roads[2].a),!1),city:new Gs(uu(yy(xy),!0,9),!0)}}features(){let t=this.paths.loop,e=34,n=1e9,s=0;for(let r=120;r<t.n-160;r+=3){let a=0;for(let o=0;o<=e;o++)a+=Math.abs(t.curv[r+o]);a<n&&!this.segs.some(o=>o[6]&&[0,e/2,e].some(c=>Math.hypot(o[0]-t.p[(r+c)*2],o[1]-t.p[(r+c)*2+1])<110))&&(n=a,s=r)}this.tunnel={a:s,b:s+e},this.ramps=[[-390,235,.6],[-210,195,-2.4],[820,-620,0],[700,850,1.2],[-900,-780,-.8]].map(([r,a,o])=>({x:r,z:a,yaw:o,y:Math.max(0,this.raw(r,a)),w:7,L:15,h:2.3}))}dressing(){let t={},e=this.paths.link,n=(o,c)=>{let l=this.roadAt(o,c);return l?l.d:99};this.pylons=[];for(let o=60;o<e.len-40;o+=82){e.at(o,t);for(let c of[27,-27]){let l=t.x+Math.cos(t.yaw)*c,h=t.z-Math.sin(t.yaw)*c,u=this.raw(l,h);if(u>.6&&Ai(l,h)>25&&n(l,h)>14){this.pylons.push({x:l,z:h,y:u-.4,yaw:t.yaw});break}}}this.turbines=[[-1300,-1500],[-1420,-820],[-900,-1580],[1540,860],[1660,900],[1100,1460]].map(([o,c])=>({x:o,z:c,y:this.raw(o,c)-1,yaw:.7})),this.signs=[];let s=this.paths.loop;for(let o=0;o<s.n;o+=3){let c=s.curv[o];if(Math.abs(c)<.0075)continue;let l=c>0?-1:1,h=s.p[o*2]+Math.cos(s.yaw[o])*10.4*l,u=s.p[o*2+1]-Math.sin(s.yaw[o])*10.4*l;n(h,u)>9&&this.signs.push({x:h,z:u,y:this.raw(h,u),yaw:s.yaw[o]+Math.PI-l*.5})}this.parked=[];let r=Ze(51),a=this.paths.city;for(let o=0;o<=kt.nx;o++)for(let c=0;c<kt.nz;c++)for(let l=0;l<3;l++){if(r()<.45)continue;let h=kt.gx+o*86+(l%2?6.7:-6.7),u=kt.gz+c*86+26+l*16,f=1e9;for(let d=0;d<a.n;d++)f=Math.min(f,Math.hypot(a.p[d*2]-h,a.p[d*2+1]-u));f>9&&this.parked.push({x:h,z:u,yaw:l%2?0:Math.PI})}}buildCity(){let t=Ze(33),e=this.boxes=[],n=kt,s=(r,a,o,c,l,h,u,f=!0)=>e.push({x0:r,z0:a,x1:r+o,z1:a+c,y:l,h,seed:u,solid:f});for(let r=0;r<n.nz;r++)for(let a=0;a<n.nx;a++){if(a===3&&r===1)continue;let o=n.gx+a*86+12,c=n.gz+r*86+12,l=1-Math.hypot(a-2.6,r-1.5)/3.6;if(t()<.18+l*.35){let u=t()*9;s(o,c,62,62,n.h,8.5+t()*4,u);let f=26+t()*10,d=30+l*48+t()*16,p=o+8+t()*18,v=c+8+t()*18;s(p,v,f,f,n.h+8,d,u+1,!1),s(p+4,v+4,f-8,f-8,n.h+8+d,5+t()*9,u+1,!1),s(p+f/2-1.5,v+f/2-1.5,3,3,n.h+12+d,9,2,!1)}else{let u=t()<.5?2:3,f=t()<.6?2:3,d=62/u,p=62/f;for(let v=0;v<u;v++)for(let m=0;m<f;m++){if(u*f>6&&v===1&&m===1)continue;let x=t()<.4?.02:2+t()*3,y=8+t()*13+l*20*t(),_=o+v*d+x/2,M=c+m*p+x/2,w=t()*9;s(_,M,d-x,p-x,n.h,y,w),s(_+2+t()*(d-11),M+2+t()*(p-11),3+t()*3,3+t()*3,n.h+y,1.6+t()*2,w,!1),t()<.35&&y>16&&s(_+3,M+3,d-x-6,p-x-6,n.h+y,4+t()*8,w,!1)}}}this.lamps=[];for(let r=0;r<=n.nx;r++)for(let a=0;a<n.nz;a++)for(let o=0;o<3;o++){let c=(o+r)%2?1:-1;this.lamps.push({x:n.gx+r*86+c*9.2,z:n.gz+a*86+18+o*25,rot:-c*Math.PI/2})}for(let r=0;r<=n.nz;r++)for(let a=0;a<n.nx;a++)for(let o=0;o<3;o++){let c=(o+r)%2?1:-1;this.lamps.push({x:n.gx+a*86+18+o*25,z:n.gz+r*86+c*9.2,rot:c>0?Math.PI:0})}}inBuilding(t,e,n){if(Ai(t,e)>5)return!1;for(let s of this.boxes)if(s.solid&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;return!1}ground(t,e,n){let s=this.raw(t,e),r=1,a=this.roadAt(t,e);if(s<0){s=0,r=2;let c=Hn(t,e);c>0&&(s=-.27*fe(0,3,c),c>.7&&(r=3))}a&&a.d<8.4&&(s=ot(a.h,s,fe(hy+.2,8.4,a.d)),a.d<6?r=0:r===2&&(r=1));let o=Ai(t,e);o<4&&(s=ot(kt.h,s,fe(.5,4,o)),o<1&&(r=0));for(let c of this.ramps){let l=t-c.x,h=e-c.z;if(l*l+h*h>90)continue;let u=Math.sin(c.yaw),f=Math.cos(c.yaw),d=l*u+h*f,p=l*f-h*u;Math.abs(p)<c.w/2&&Math.abs(d)<c.L/2&&(s=Math.max(s,c.y+(d+c.L/2)/c.L*c.h),r=0)}return n.h=s,n.surf=r,n.rd=a?a.d:99,n}slope(t,e){return Math.hypot(this.raw(t+3,e)-this.raw(t-3,e),this.raw(t,e+3)-this.raw(t,e-3))/6}forestAt(t,e){return fe(-.16,.14,vs.fbm(t/330+11,e/330,4))}scatter(){let t=Ze(9),e=this.cabins=[],n=Ri/64,s=this.buckets=Array.from({length:n*n},()=>[]);for(let f=0;f<9e3&&e.length<16;f++){let d=Ld[f%4],p=t()*6.283,v=d[2]*(.75+t()*.7),m=d[0]+Math.cos(p)*v,x=d[1]+Math.sin(p)*v,y=this.raw(m,x),_=this.roadD[Math.round((x+Nt)/4)*re+Math.round((m+Nt)/4)];y<1.6||y>8||this.slope(m,x)>.2||_<24||e.some(M=>Math.hypot(M.x-m,M.z-x)<90)||e.push({x:m,z:x,y,rot:Math.atan2(d[0]-m,d[1]-x),s:.9+t()*.3})}let r=[],a=8.6,o=this.dens=new Uint8Array(re*re);for(let f=-Nt+20;f<Nt-20;f+=a)for(let d=-Nt+20;d<Nt-20;d+=a){let p=d+(t()-.5)*a*.95,v=f+(t()-.5)*a*.95,m=t(),x=t(),y=t(),_=Math.round((v+Nt)/4)*re+Math.round((p+Nt)/4),M=this.raw(p,v);if(Ai(p,v)<9||this.pylons.some(b=>Math.abs(b.x-p)<7&&Math.abs(b.z-v)<7)||this.turbines.some(b=>Math.abs(b.x-p)<9&&Math.abs(b.z-v)<9)||this.roadD[_]<10.5||M<.7||M>210)continue;let w=this.forestAt(p,v),E=this.slope(p,v),S=-1;if(E<.75&&m<.03+w*.8*fe(210,120,M)?S=M<12&&x<.3?1:0:m>.985-E*.02&&(S=2),S<0||e.some(b=>Math.abs(b.x-p)<11&&Math.abs(b.z-v)<11))continue;let A=S===2?.5+x*x*2:.72+y*.85,T=j(Math.floor((p+Nt)/64),0,n-1)+j(Math.floor((v+Nt)/64),0,n-1)*n;if(s[T].push(r.length),r.push({x:p,z:v,y:M-(S===2?.25*A:.15),s:A,rot:x*6.283,type:S,r:S===2?A*.85:.32*A,q:y}),S<2)for(let b=-1;b<=1;b++)for(let R=-1;R<=1;R++){let D=_+b*re+R;o[D]=Math.min(255,o[D]+(R||b?22:60))}}for(let f of e){let d=Math.floor((f.x+Nt)/64)+Math.floor((f.z+Nt)/64)*n;s[d].push(r.length),r.push({x:f.x,z:f.z,y:f.y,s:1,rot:0,type:9,r:4.4,q:0})}let c=(f,d,p,v,m)=>{s[Math.floor((f+Nt)/64)+Math.floor((d+Nt)/64)*n].push(r.length),r.push({x:f,z:d,y:kt.h,s:p,rot:f,type:v,r:m,q:.2})};this.lamps.forEach((f,d)=>{c(f.x,f.z,1,9,.14),r[r.length-1].lamp=d});for(let f=0;f<18;f++){let d=f/18*6.283,p=27/Math.max(Math.abs(Math.cos(d)),Math.abs(Math.sin(d)));c(kt.park.x+Math.cos(d)*p,kt.park.z+Math.sin(d)*p,.55+f%3*.1,0,.3)}for(let f of[-7.7,7.7])for(let d of[-2.2,2.2])c(kt.park.x+f,kt.park.z+d,1,9,.5);let l=(f,d,p,v)=>{s[Math.floor((f+Nt)/64)+Math.floor((d+Nt)/64)*n].push(r.length),r.push({x:f,z:d,y:p,s:1,rot:0,type:9,r:v,q:0})};for(let f of this.pylons)l(f.x,f.z,f.y,1.6);for(let f of this.turbines)l(f.x,f.z,f.y,2);this.signs.forEach((f,d)=>{l(f.x,f.z,f.y,.3),r[r.length-1].sign=d});for(let f of this.parked)for(let d of[-1.2,0,1.2])l(f.x,f.z+d,kt.h,.95);this.jetties=[],this.huts=[];let h=this.paths.ice,u=(f,d)=>{if(this.raw(f,d)>-.5||Hn(f,d)>-9||this.ramps.some(p=>Math.hypot(p.x-f,p.z-d)<30)||Math.hypot(f+420,d-300)<25)return!1;for(let p=0;p<h.n;p++)if(Math.hypot(h.p[p*2]-f,h.p[p*2+1]-d)<18)return!1;return!0};for(let f of e){let d=Math.sin(f.rot),p=Math.cos(f.rot),v=6;for(;v<110&&this.raw(f.x+d*v,f.z+p*v)>0;)v+=1;if(!(v>105)){if(this.jetties.length<10&&u(f.x+d*(v+12),f.z+p*(v+12))){let m=f.x+d*(v-2),x=f.z+p*(v-2);this.jetties.push({x:m,z:x,yaw:f.rot});for(let y=1;y<14;y+=1.6)l(m+d*y,x+p*y,0,.95)}for(let m of[36,58]){let x=f.rot+(m>40?.35:-.4),y=f.x+Math.sin(x)*(v+m),_=f.z+Math.cos(x)*(v+m);u(y,_)&&(this.huts.push({x:y,z:_,yaw:x+2.6}),l(y,_,0,1.5))}}}this.trees=r,this.BN=n}hit(t,e,n,s){if(Ai(t,e)<3)for(let c of this.boxes){if(!c.solid||t<c.x0-n||t>c.x1+n||e<c.z0-n||e>c.z1+n)continue;let l=t-j(t,c.x0,c.x1),h=e-j(e,c.z0,c.z1),u=Math.hypot(l,h);if(u<1e-4){let f=[t-c.x0,c.x1-t,e-c.z0,c.z1-e],d=f.indexOf(Math.min(...f));l=[-1,1,0,0][d],h=[0,0,-1,1][d],s({type:8,y:kt.h,s:1},l,h,1,1+n+f[d])}else u<n&&s({type:8,y:kt.h,s:1},l,h,u,n)}let r=this.tunnel,a=this.roadAt(t,e);if(a&&a.road===0&&a.k>=r.a&&a.k<r.b&&a.d>7.9-n&&a.d<9.4+n){let c=(t-a.x)/a.d,l=(e-a.z)/a.d;a.d<8.6?s({type:8,y:a.h,s:1},-c,-l,1,1+a.d-7.9+n):s({type:8,y:a.h,s:1},c,l,1,1+9.4+n-a.d)}if(this.extra)for(let c of this.extra){let l=t-c.x,h=e-c.z,u=n+c.r,f=l*l+h*h;f<u*u&&c.b.on&&s(c,l,h,Math.sqrt(f)||.01,u)}let o=this.BN;for(let c=Math.floor((e+Nt-6)/64);c<=Math.floor((e+Nt+6)/64);c++)for(let l=Math.floor((t+Nt-6)/64);l<=Math.floor((t+Nt+6)/64);l++)if(!(l<0||c<0||l>=o||c>=o))for(let h of this.buckets[c*o+l]){let u=this.trees[h];if(u.b&&!u.b.on)continue;let f=t-u.x,d=e-u.z,p=n+u.r,v=f*f+d*d;v<p*p&&s(u,f,d,Math.sqrt(v)||.01,p)}}};var Ci=64,Dd=Ri/(Ci*Ue),pc=class{constructor(t,e,n){this.w=e,this.chunks=[],this.idx={};let s=this.mat=new ce({color:16777215});Ie(s,r=>{r.uniforms.tSnow={value:n.snow.pack},r.uniforms.tRock={value:n.rock.pack},r.uniforms.tRockC={value:n.rock.map},r.uniforms.tScan={value:n.snowScan.pack},r.vertexShader=`attribute float dens; varying vec3 vW, vN; varying float vD;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW = position; vN = normal; vD = dens;`),r.fragmentShader=`uniform sampler2D tSnow, tRock, tRockC, tScan; varying vec3 vW, vN; varying float vD; float gRough, gAO;
`+r.fragmentShader.replace("#include <map_fragment>",`
          vec3 wn = normalize( vN ); float dist = length( vViewPosition );
          vec4 s1 = texture2D( tScan, vW.xz * 0.16 ), s2 = texture2D( tSnow, vW.zx * 0.017 );
          vec2 dv = ( s1.xy - .5 ) * 1.3 * smoothstep( 160., 20., dist ) + ( s2.xy - .5 ) * 1.6;
          vec3 bw = abs( wn ); bw = pow( bw, vec3( 4. ) ); bw /= bw.x + bw.y + bw.z;
          float steep = 1. - wn.y + ( s2.w - .8 ) * .25 + ( s1.y - .5 ) * .12;
          float rk = smoothstep( .13, .25, steep );
          vec3 snowC = mix( vec3( .74, .8, .9 ), vec3( .93, .95, .98 ), s1.w * s2.w );
          vec3 bump = vec3( dv.x, 0., dv.y );
          gRough = mix( .6, .85, s1.z ); gAO = s1.w * mix( .75, 1., s2.w );
          if( rk > .01 ){
            vec4 r1 = texture2D( tRock, vW.zy * .045 ) * bw.x + texture2D( tRock, vW.xy * .045 ) * bw.z + texture2D( tRock, vW.xz * .045 ) * bw.y;
            float cav = smoothstep( .55, 1., r1.w );
            rk = clamp( rk * 1.7 - smoothstep( .5, .85, r1.y ) * .5, 0., 1. );
            vec3 rc = ( texture2D( tRockC, vW.zy * .045 ).rgb * bw.x + texture2D( tRockC, vW.xy * .045 ).rgb * bw.z + texture2D( tRockC, vW.xz * .045 ).rgb * bw.y ) * ( .6 + .5 * s2.x ); rc = mix( vec3( dot( rc, vec3( .3, .6, .1 ) ) ), rc, .3 ) * vec3( .74, .79, .86 );
            snowC = mix( snowC, rc, rk ); gRough = mix( gRough, r1.z, rk ); gAO = mix( gAO, r1.w, rk );
            vec2 rb = ( r1.xy - .5 ) * 2.4; bump = mix( bump, vec3( rb.x * ( bw.y + bw.z ), rb.y * ( bw.x + bw.z ), rb.x * bw.x + rb.y * bw.y ), rk );
          }
          float shore = smoothstep( .9, .0, vW.y ); snowC = mix( snowC, vec3( .5, .62, .7 ), shore * .55 ); gRough = mix( gRough, .35, shore * .6 );
          gAO *= 1. - .5 * vD; snowC *= 1. - .18 * vD;
          diffuseColor.rgb = snowC;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( normalize( wn + bump * uNrm ), 0. ) ).xyz );").replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO * gAO;
          { vec3 cell = floor( vW * 34. ); vec3 rn = fract( sin( vec3( dot( cell, vec3( 12.9, 78.2, 37.7 ) ), dot( cell, vec3( 39.3, 11.1, 83.1 ) ), dot( cell, vec3( 73.1, 52.2, 9.1 ) ) ) ) * 43758.5 ) * 2. - 1.;
            float gl = pow( saturate( dot( normalize( rn ), normalize( geometryViewDir + directLight.direction ) ) ), 90. );
            reflectedLight.directSpecular += directLight.color * gl * .55 * smoothstep( 34., 4., dist ) * ( 1. - rk ); }`).replace("#include <lights_fragment_begin>",Ma(".36, .58, 1.",.42,.35))},"terrain"),s.name="terrain";for(let r=0;r<Dd;r++)for(let a=0;a<Dd;a++){let o=new Xt(this.geo(a,r,8),s);o.receiveShadow=!0,o.matrixAutoUpdate=!1,o.userData={i:a,j:r,lod:8,g:{8:o.geometry},x:(a+.5)*Ci*Ue-Nt,z:(r+.5)*Ci*Ue-Nt},t.add(o),this.chunks.push(o)}this.road(t,n)}geo(t,e,n){let s=Ci/n+3,r=this.w.H,a=this.w.roadD,o=new Float32Array(s*s*3),c=new Int8Array(s*s*4),l=new Uint8Array(s*s),h=1e9,u=-1e9;for(let v=0;v<s;v++)for(let m=0;m<s;m++){let x=m===0||v===0||m===s-1||v===s-1,y=j((m-1)*n,0,Ci)+t*Ci,_=j((v-1)*n,0,Ci)+e*Ci,M=_*re+y,w=v*s+m,E=r[M];n>1&&a[M]<8*n&&(E-=n*.22),x&&(E-=n*2.5);let S=Math.max(1,n>>1),A=Math.max(0,y-S),T=Math.min(re-1,y+S),b=Math.max(0,_-S),R=Math.min(re-1,_+S),D=(r[_*re+A]-r[_*re+T])/((T-A)*Ue),N=(r[b*re+y]-r[R*re+y])/((R-b)*Ue),B=127/Math.hypot(D,1,N);o[w*3]=y*Ue-Nt,o[w*3+1]=E,o[w*3+2]=_*Ue-Nt,c[w*4]=D*B,c[w*4+1]=B,c[w*4+2]=N*B,l[w]=this.w.dens?this.w.dens[M]:0,h=Math.min(h,E),u=Math.max(u,E)}if(!this.idx[n]){let v=[];for(let m=0;m<s-1;m++)for(let x=0;x<s-1;x++){let y=m*s+x;v.push(y,y+s,y+1,y+1,y+s,y+s+1)}this.idx[n]=new te(new Uint16Array(v),1)}let f=new oe;f.setIndex(this.idx[n]),f.setAttribute("position",new te(o,3)),f.setAttribute("normal",new te(c,4,!0)),f.setAttribute("dens",new te(l,1,!0));let d=Ci*Ue,p=new U((t+.5)*d-Nt,(h+u)/2,(e+.5)*d-Nt);return f.boundingSphere=new Wn(p,Math.hypot(d*.71,(u-h)/2)),f}update(t,e,n,s=2){for(let r of this.chunks){let a=r.userData,o=Ci*Ue/2,c=Math.hypot(Math.max(0,Math.abs(t-a.x)-o),Math.max(0,Math.abs(e-a.z)-o)),l=c<110*n?1:c<380*n?2:c<1e3*n?4:8;if(l!==a.lod){if(!a.g[l]){if(s--<=0)continue;a.g[l]=this.geo(a.i,a.j,l)}r.geometry=a.g[l],a.lod=l}}}road(t,e){let n=Ie(new ce({map:e.road.map,normalMap:e.road.normalMap,roughnessMap:e.road.orm,aoMap:e.road.orm,roughness:1,normalScale:new gt(.9,.9)}),null,"std");this.roadMat=n;let s=[-8.6,-7,0,7,8.6];this.w.roads.forEach((r,a)=>{let o=r.closed?r.n:r.n-1;for(let c=0;c<o;c+=60){let l=Math.min(o,c+60),h=[],u=[],f=[];for(let v=c;v<=l;v++){let m=S=>r.closed?(S+r.n)%r.n:j(S,0,r.n-1),x=m(v),y=m(v-1),_=m(v+1),M=r.a[_*2]-r.a[y*2],w=r.a[_*2+1]-r.a[y*2+1],E=Math.hypot(M,w);if(M/=E,w/=E,s.forEach((S,A)=>{h.push(r.a[x*2]+w*S,r.h[x]-(A===0||A===4?.5:0)-a*.012,r.a[x*2+1]-M*S),u.push(S/16+.5,v*4/32)}),v<l)for(let S=0;S<4;S++){let A=(v-c)*5+S;f.push(A,A+5,A+1,A+1,A+5,A+6)}}let d=new oe;if(d.setAttribute("position",new Vt(h,3)),d.setAttribute("uv",new Vt(u,2)),d.setIndex(f),d.computeVertexNormals(),d.attributes.normal.getY(7)<0){for(let v=0;v<f.length;v+=3){let m=f[v];f[v]=f[v+1],f[v+1]=m}d.setIndex(f),d.computeVertexNormals()}let p=new Xt(d,n);p.receiveShadow=!0,p.matrixAutoUpdate=!1,t.add(p)}})}},mc=class{constructor(t,e,n,s,r){this.r=t,this.scene=e,this.U=r,this.cam=new rn,this.on=!0,this.frame=0;let a=Ie(new ce({color:16777215}),o=>{o.uniforms.tIce={value:s.ice.pack},o.uniforms.tSnow={value:s.snow.pack},o.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),o.fragmentShader=`uniform sampler2D tIce, tSnow, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gRough, gSnow, gAO; vec3 gN;
${ac}
${Ra}
`+o.fragmentShader.replace("#include <map_fragment>",`
          vec3 V = normalize( cameraPosition - vW ); float dist = length( cameraPosition - vW );
          vec2 p = vW.xz * .034, off = V.xz / max( V.y, .16 );
          vec4 a = texture2D( tIce, p ), b = texture2D( tIce, p * 1.7 - off * .012 + .3 ), c = texture2D( tIce, p * .6 - off * .03 + .7 );
          vec4 s1 = texture2D( tSnow, vW.xz * .012 ), s2 = texture2D( tSnow, vW.zx * .0031 ), s3 = texture2D( tSnow, vW.xz * .12 );
          float drift = ( s1.x - .5 ) * 1.6 + ( s1.y - .5 ) * 1.2 + ( s2.x - .5 ) * 1.8 + ( s2.y - .5 ) * 1.4 + ( s3.x - .5 ) * .35 - .04;
          gSnow = smoothstep( .05, .3, drift );
          float crack = smoothstep( .3, .75, a.z ), deep = smoothstep( .3, .8, b.z ) * .5 + smoothstep( .3, .8, c.z ) * .35;
          vec3 ice = mix( vec3( .012, .06, .085 ), vec3( .05, .2, .26 ), s2.x ) + vec3( .1, .27, .33 ) * deep + vec3( .5, .62, .68 ) * crack * .55;
          diffuseColor.rgb = mix( ice, vec3( .84, .89, .95 ), gSnow );
          gRough = mix( a.z * .75, .8, gSnow ); gAO = mix( 1., s3.w, gSnow );
          vec2 nn = mix( ( a.xy - .5 ) * .5 + ( s3.xy - .5 ) * .08, ( s3.xy - .5 ) * 1.2, gSnow ) * smoothstep( 260., 15., dist );
          gN = normalize( vec3( nn.x * uNrm, 1., nn.y * uNrm ) );
          float pd = poolD( vW.xz ), wat = smoothstep( 0., .35, pd ), slush = smoothstep( -2.6, -.2, pd + ( s3.x - .5 ) * 2. ) * ( 1. - wat );
          if( pd > -4. ){ vec2 rg = ripple( vW.xz, dist );
            diffuseColor.rgb = mix( mix( diffuseColor.rgb, vec3( .66, .78, .84 ), slush ), mix( vec3( .02, .1, .12 ), vec3( .003, .022, .032 ), smoothstep( 0., 6., pd ) ) + vec3( .5 ) * smoothstep( .35, 1.1, length( rg ) ), wat );
            gRough = mix( mix( gRough, .5, slush ), .03, wat ); gSnow = mix( max( gSnow, slush * .7 ), 0., wat ); gAO = mix( gAO, 1., wat ); a.z *= 1. - wat; gN = normalize( mix( gN, vec3( - rg.x, 1., - rg.y ), wat ) ); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gRough, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <lights_fragment_begin>",Ma(".25, .8, 1.",.5,1.6)).replace("#include <aomap_fragment>",`
          reflectedLight.indirectDiffuse *= gAO;
          float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. );
          if( uRefl > .5 ){ vec2 ru = vR.xy / vR.w + gN.xz * mix( .07, .13, wat );
            vec3 rc = textureLod( tRefl, ru, gRough * 5. ).rgb;
            reflectedLight.indirectSpecular = rc * min( fr * 1.25 + .05, 1. ) * ( 1. - gSnow * .93 ) * ( 1. - a.z * .45 ); }`)},"ice");this.mesh=new Xt(new Ce(Ri,Ri).rotateX(-Math.PI/2),a),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh),this.pts=[];for(let o=0;o<re;o+=16)for(let c=0;c<re;c+=16)n.H[o*re+c]<0&&this.pts.push(new U(c*Ue-Nt,0,o*Ue-Nt));this.sph=new Wn(new U,50),this.fr=new Ls,this.m4=new Ht}resize(t,e){this.rt&&this.rt.dispose(),this.rt=new Je(Math.max(64,t|0),Math.max(64,e|0),{type:ke,generateMipmaps:!0,minFilter:an}),this.U.tRefl.value=this.rt.texture,this.dirty=!0}visible(t){this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let e=1e9;for(let n of this.pts){let s=n.distanceToSquared(t.position);s<e&&s<12e5&&(this.sph.center.copy(n),this.fr.intersectsSphere(this.sph)&&(e=s))}return Math.sqrt(e)}render(t,e){let n=this.arena||this.mesh;if(this.mesh.visible=!this.arena,!this.on||t.position.y<.05)return!1;let s=this.arena?1:this.visible(t);if(this.near=s,s>1050||s>260&&!this.dirty&&this.frame++%2)return!1;this.dirty=!1;let r=this.cam;r.projectionMatrix.copy(t.projectionMatrix);let a=t.matrixWorld.elements,o=new U(a[12],-a[13],a[14]),c=new U(a[12]-a[8],-(a[13]-a[9]),a[14]-a[10]);r.position.copy(o),r.up.set(a[4],-a[5],a[6]),r.lookAt(c),r.updateMatrixWorld(),r.matrixWorldInverse.copy(r.matrixWorld).invert(),this.U.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let l=new ni(new U(0,1,0),-.02).applyMatrix4(r.matrixWorldInverse),h=new Me(l.normal.x,l.normal.y,l.normal.z,l.constant),u=r.projectionMatrix.elements,f=new Me((Math.sign(h.x)+u[8])/u[0],(Math.sign(h.y)+u[9])/u[5],-1,(1+u[10])/u[14]);return h.multiplyScalar(2/h.dot(f)),u[2]=h.x,u[6]=h.y,u[10]=h.z+1,u[14]=h.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),n.visible=!1,e.forEach(d=>{d.userData.v=d.visible,d.visible=!1}),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,r),n.visible=!0,e.forEach(d=>{d.visible=d.userData.v}),!0}};var Ur=(i,t)=>{let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Pt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new te(n,3)),i};function _y(){let i=Ze(3),t=[],e=[],n=[],s=[],r=[],a=10,o=(u,f,d,p,v,m)=>{let x=Math.cos(u),y=Math.sin(u),_=t.length/3;for(let M=0;M<=2;M++)for(let w of[-1,1]){let E=M/2,S=.02+E*d,A=f-v*E*E*d+.12*d*E,T=p*(M===0?.55:1);t.push(x*S-y*w*T,A-Math.abs(T)*.18,y*S+x*w*T),n.push(w*.5+.5,E*.98+.01);let b=new U(x*.6-y*w*.35,.75,y*.6+x*w*.35).normalize();e.push(b.x,b.y,b.z);let R=m*(.5+.5*E);s.push(R,R,R)}for(let M=0;M<2;M++){let w=_+M*2;r.push(w,w+1,w+2,w+1,w+3,w+2)}},c=16;for(let u=0;u<c;u++){let f=u/(c-1),d=1.3+f*(a-2.1),p=2.75*Math.pow(1-f,.8)+.5,v=u>12?5:8;for(let m=0;m<v;m++)o(m/v*6.283+u*1.1+i()*.35,d+i()*.35,p*(.85+i()*.3),p*.38+.12,.55-f*.25,.7+.3*f)}for(let u=0;u<3;u++){let f=u*2.1,d=t.length/3;for(let[p,v]of[[-.42,a-1.5],[.42,a-1.5],[-.1,a+.45],[.1,a+.45]])t.push(Math.cos(f)*p,v,Math.sin(f)*p),e.push(0,1,0),n.push(p>0?.9:.1,v>a?.98:.3),s.push(1,1,1);r.push(d,d+1,d+2,d+1,d+3,d+2)}let l=new oe;l.setAttribute("position",new Vt(t,3)),l.setAttribute("normal",new Vt(e,3)),l.setAttribute("uv",new Vt(n,2)),l.setAttribute("color",new Vt(s,3)),l.setIndex(r);let h=Ur(new Qt(.05,.24,a,6,1,!0).translate(0,a/2,0),16777215);return[l,h]}function My(){let i=Ze(12),t=[],e=new U(0,1,0),n=(s,r,a,o,c)=>{let l=new Qt(o*.55,o,a,c?3:6,1,!0).translate(0,a/2,0);if(l.applyQuaternion(new Te().setFromUnitVectors(e,r)).translate(s.x,s.y,s.z),t.push(Ur(l,c>1?9274755:c?13223104:16777215)),c>2)return;let h=c===0?9:4;for(let u=0;u<h;u++){let f=c===0?.35+.62*(u/h):.3+.7*i(),d=u*2.4+i(),p=.5+i()*.35,v=r.clone().multiplyScalar(1-p*.35).add(new U(Math.cos(d)*p,.15,Math.sin(d)*p)).normalize();n(s.clone().addScaledVector(r,a*f),v,a*(c===0?.36*(1.25-f*.6):.55),o*.42,c+1)}};return n(new U,new U(.03,1,.02).normalize(),9,.15,0),de(t)}function by(){let i=new gs(4),t=new Wo(1,2),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=e.getZ(n),o=1+.45*i.fbm(s*1.3+a,r*1.3+4-a,3);e.setXYZ(n,s*o*1.15,r*o*.75,a*o)}return t.computeVertexNormals(),t}var fu=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",Ma(".9, 1., .72",.5,2.2))},gc=class{constructor(t,e,n,s){this.w=n,this.last=new gt(1e9,0),this.near=110,this.far=800;let r=Ie(new ce({map:s.bough,alphaTest:.42,side:me,vertexColors:!0,roughness:.85}),p=>{fu(p),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if( ! gl_FrontFacing ) diffuseColor.rgb *= vec3( .3, .36, .32 );`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize( vNormal );`)},"leaf"),a=Ie(new ce({map:s.bark.map,normalMap:s.bark.normalMap,roughness:1}),null,"std"),o=Ie(new ce({vertexColors:!0,roughness:.8,color:14210256}),fu,"birch"),c=Ie(new ce({color:16777215,roughness:.9,map:s.rock.map,normalMap:s.rock.normalMap,roughnessMap:s.rock.orm,aoMap:s.rock.orm}),p=>{p.vertexShader=`varying float vUp;
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vUp = ( mat3( instanceMatrix ) * objectNormal ).y / length( instanceMatrix[1].xyz );`),p.fragmentShader=`varying float vUp;
`+p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .86, .9, .96 ), smoothstep( .35, .62, vUp + ( diffuseColor.g - .2 ) ) );`)},"stone");this.near0=0;let[l,h]=_y(),u=My(),f=by(),d=(p,v,m,x=!0)=>{let y=new be(p,v,m);return y.frustumCulled=!1,y.castShadow=x,y.receiveShadow=!0,y.count=0,e.add(y),y};this.meshes=[[d(l,r,1100),d(h,a,1100)],[d(u,o,420)],[d(f,c,500)]],this.meshes[0][1].instanceMatrix=this.meshes[0][0].instanceMatrix,this.caps=[1100,420,500],this.imp=[this.impostor(t,e,[[l,r],[h,a]],12e3),this.impostor(t,e,[[u,o]],2500)];for(let p of n.trees)p.type<3&&(p.c=Math.cos(p.rot)*p.s,p.n=Math.sin(p.rot)*p.s)}impostor(t,e,n,s){let o=new Je(256,384,{type:ke,generateMipmaps:!0,minFilter:an,anisotropy:4}),c=new xi,l=new wr(-7.4/2,7.4/2,11.2,0,.1,50);l.position.set(0,1.2,20),l.lookAt(0,0,0),l.top=11.2+.9,l.bottom=-.05+.3,l.updateProjectionMatrix(),c.add(new Jo(16777215,Math.PI));for(let[x,y]of n)c.add(new Xt(x,new Xo({map:y.map,alphaTest:y.alphaTest,side:me,vertexColors:y.vertexColors,color:y.color})));let h=t.getClearColor(new Pt),u=t.getClearAlpha();t.setClearColor(3885636,0),t.setRenderTarget(o),t.clear(),t.render(c,l),t.setRenderTarget(null),t.setClearColor(h,u);let f=new jo,d=new Ce(1,1).translate(0,.5,0);f.index=d.index,f.attributes.position=d.attributes.position,f.attributes.uv=d.attributes.uv,f.attributes.normal=d.attributes.normal;let p=new vi(new Float32Array(s*4),4);p.setUsage(ec),f.setAttribute("ip",p),f.instanceCount=0;let v=Ie(new ce({map:o.texture,alphaTest:.36,roughness:.9}),x=>{fu(x),x.vertexShader=`attribute vec4 ip; varying float vH;
`+x.vertexShader.replace("#include <beginnormal_vertex>",`vec3 toC = cameraPosition - ip.xyz; toC.y = 0.; toC = normalize( toC ); vec3 rt = vec3( toC.z, 0., - toC.x ); vH = position.y;
 vec3 objectNormal = normalize( rt * position.x * 1.7 + vec3( 0., .55, 0. ) + toC * .6 );`).replace("#include <begin_vertex>",`float flip = fract( ip.x * 7.3 ) > .5 ? 1. : -1.; vec3 transformed = ip.xyz + ( rt * position.x * ${7.4.toFixed(1)} * flip + vec3( 0., position.y * ${(11.2+.65).toFixed(2)} , 0. ) ) * ip.w;`),x.fragmentShader=`varying float vH;
`+x.fragmentShader.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= .45 + .55 * vH; reflectedLight.directDiffuse *= .55 + .45 * vH;")},"imp"),m=new Xt(f,v);return m.frustumCulled=!1,e.add(m),m.userData.max=s,m}update(t,e,n){if(!n&&Math.hypot(t-this.last.x,e-this.last.y)<9)return;this.last.set(t,e);let s=this.w,r=s.BN,a=this.far,o=this.near*this.near,c=260*260,l=a*a,h=[0,0,0],u=[0,0],f=Math.max(0,Math.floor((t+Nt-a)/64)),d=Math.min(r-1,Math.floor((t+Nt+a)/64)),p=Math.max(0,Math.floor((e+Nt-a)/64)),v=Math.min(r-1,Math.floor((e+Nt+a)/64)),m=Math.floor((t+Nt)/64),x=Math.floor((e+Nt)/64),y=Math.ceil(a/64)+1;for(let _=0;_<=y;_++)for(let M=Math.max(p,x-_);M<=Math.min(v,x+_);M++)for(let w=Math.max(f,m-_);w<=Math.min(d,m+_);w++)if(Math.max(Math.abs(w-m),Math.abs(M-x))===_)for(let E of s.buckets[M*r+w]){let S=s.trees[E];if(S.type>2)continue;let A=S.x-t,T=S.z-e,b=A*A+T*T;if((b<o||S.type===2&&b<c)&&h[S.type]<this.caps[S.type]){let R=this.meshes[S.type][0].instanceMatrix.array,D=h[S.type]++*16;R[D]=S.c,R[D+1]=0,R[D+2]=-S.n,R[D+3]=0,R[D+4]=0,R[D+5]=S.s,R[D+6]=0,R[D+7]=0,R[D+8]=S.n,R[D+9]=0,R[D+10]=S.c,R[D+11]=0,R[D+12]=S.x,R[D+13]=S.y,R[D+14]=S.z,R[D+15]=1}else if(S.type<2&&b<l&&(b<l*.3||S.q<.6)){let R=this.imp[S.type];if(u[S.type]>=R.userData.max)continue;let D=R.geometry.attributes.ip.array,N=u[S.type]++*4;D[N]=S.x,D[N+1]=S.y,D[N+2]=S.z,D[N+3]=S.s*(b>l*.3?1.12:1)}}this.meshes.forEach((_,M)=>_.forEach(w=>{w.count=h[M],w.instanceMatrix.needsUpdate=!0})),this.imp.forEach((_,M)=>{_.geometry.instanceCount=u[M];let w=_.geometry.attributes.ip;w.clearUpdateRanges(),w.addUpdateRange(0,u[M]*4),w.needsUpdate=!0})}};function Ud(i,t,e,n){let s=(y,_,M,w,E,S,A)=>Ur(new ee(y,_,M).translate(w,E,S),A).toNonIndexed(),r=(()=>{let y=new ms([new gt(-3.9,0),new gt(3.9,0),new gt(0,2.9)]);return(_,M,w,E=1)=>{let S=new Us(y,{depth:_,bevelEnabled:!1}).translate(0,0,-_/2).scale(E,E,1).translate(0,M,0);return Ur(S,w)}})(),a=de([s(6,5,7,0,.5,0,7227952),s(6.3,2.6,7.3,0,-.8,0,5855582),r(7,3,7227952,.78),r(8.2,3.12,15660026),s(.9,2.4,.9,1.7,5.4,-1.8,5855582),s(1.1,.25,1.1,1.7,6.7,-1.8,15660026),s(1.1,2.1,.1,-1.6,1.55,3.53,3022873),s(6,.25,1.8,0,.45,4.3,5981747)]),o=de([s(1.5,1.1,.06,1.2,1.9,3.53,16777215),s(.06,1.1,1.4,3.03,1.9,1.4,16777215),s(.06,1.1,1.4,3.03,1.9,-1.4,16777215),s(.06,1.1,1.4,-3.03,1.9,0,16777215)]),c=Ie(new ce({vertexColors:!0,roughness:.9}),null,"std"),l=n.window=new ge({color:16756823}),h=new be(a,c,t.cabins.length),u=new be(o,l,t.cabins.length),f=new Ht,d=new Te,p=new U(0,1,0);t.cabins.forEach((y,_)=>{f.compose(new U(y.x,y.y+.6,y.z),d.setFromAxisAngle(p,y.rot),new U(y.s,y.s,y.s)),h.setMatrixAt(_,f),u.setMatrixAt(_,f)}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1,i.add(h,u);let v=de([Ur(new Qt(.045,.05,1.5,5).translate(0,.75,0),14172698),Ur(new Qt(.055,.055,.2,5).translate(0,1.25,0),16777215)]),m=[];for(let y of t.roads)for(let _=4;_<y.n-4;_+=9)for(let M of[-1,1]){let w=y.a[(_+1)*2]-y.a[_*2],E=y.a[(_+1)*2+1]-y.a[_*2+1],S=Math.hypot(w,E),A=y.a[_*2]+E/S*7.4*M,T=y.a[_*2+1]-w/S*7.4*M;t.roadAt(A,T).d<7||m.push([A,y.h[_]-.25,T])}let x=new be(v,c,m.length);m.forEach((y,_)=>x.setMatrixAt(_,f.makeTranslation(...y))),x.frustumCulled=!1,x.castShadow=!1,i.add(x)}var xc=class{constructor(t,e,n,s){this.night={value:0},this.tick=0,this.lit=[];let r=new Ht,a=new Te,o=new U,c=new U,l=e.boxes,h=new ee(1,1,1).translate(0,.5,0),u=new Float32Array(l.length*3),f=new Float32Array(l.length),d=this.night,p=Ie(new ce({color:16777215}),_=>{_.uniforms.uNight=d,_.vertexShader=`attribute vec3 iS; attribute float iK; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vL = position * iS; vNl = normal; vK = iK; vSz = iS; vWp = ( modelMatrix * instanceMatrix * vec4( position, 1. ) ).xyz;`),_.fragmentShader=`uniform float uNight; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz; float gR, gM; vec3 gE, gN;
        float hh( vec2 p ){ return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
        float vn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( hh( i ), hh( i + vec2( 1., 0. ) ), f.x ), mix( hh( i + vec2( 0., 1. ) ), hh( i + 1. ), f.x ), f.y ); }
        vec3 pal( float h ){ return h < .17 ? vec3( .36, .05, .04 ) : h < .34 ? vec3( .04, .12, .2 ) : h < .5 ? vec3( .05, .16, .1 ) : h < .67 ? vec3( .5, .33, .08 ) : h < .84 ? vec3( .07, .07, .08 ) : vec3( .55, .52, .46 ); }
        // Interior mapping: follow the view ray into a box-shaped room behind the glass. p: point on the glass in metres, sl: ray slope, R: room size
        vec3 room( vec2 p, vec2 sl, vec3 R, vec2 id, float on, vec3 warm, float shop ){
          vec2 t2 = vec2( sl.x > 0. ? R.x - p.x : p.x, sl.y > 0. ? R.y - p.y : p.y ) / max( abs( sl ), vec2( 1e-3 ) ); float t = min( min( t2.x, t2.y ), R.z ); vec3 h = vec3( p + sl * t, t ); float r1 = hh( id + 3.1 ), r2 = hh( id + 8.6 ); vec3 c, tone = mix( vec3( .62, .56, .48 ), pal( r1 ) + .22, r2 * .6 );
          if( t >= R.z ){ c = tone; vec2 q = h.xy / R.xy; c = mix( c, vec3( .16, .11, .07 ), step( abs( q.x - r1 ), .13 ) * step( q.y, .66 ) ); c = mix( c, pal( r2 ) + .1, step( abs( q.x - fract( r1 + .45 ) ), .12 ) * step( abs( q.y - .6 ), .12 ) ); }
          else if( t2.y <= t2.x ){ if( sl.y > 0. ){ c = vec3( .7 ); vec2 q = abs( h.xz / R.xz - .5 ); c += on * 5. * step( q.x, .22 ) * step( abs( fract( h.z / 1.6 ) - .5 ), .1 ); } else c = mix( vec3( .2, .13, .08 ), vec3( .2 ), r2 ); } else c = tone * .8;
          float dz = shop > .5 ? 1.1 : 2.2; if( t > dz ){ vec2 q = p + sl * dz; vec2 g = floor( q / vec2( .42, .5 ) ); if( q.y < ( shop > .5 ? 1.9 : 1.2 ) && hh( g + id * 7. ) > ( shop > .5 ? .35 : .62 ) ){ vec2 e = abs( fract( q / vec2( .42, .5 ) ) - .5 ); if( max( e.x, e.y ) < .42 ){ c = pal( hh( g + id ) ) * 1.5 + .06; h.z = dz; } } }
          float day = ( 1. - uNight ) * .3 * exp( -h.z * .42 ); return c * ( day + on * warm * mix( .2, shop > .5 ? .62 : .85, uNight ) * mix( 1., .5, h.z / R.z ) + .006 ); }
`+_.fragmentShader.replace("#include <map_fragment>",`
          gE = vec3( 0. ); gR = .88; gM = 0.; gN = vNl; float k1 = fract( vK * 7.13 ), k2 = fract( vK * 3.77 ), k3 = fract( vK * 17.31 ); bool brick = k1 < .25 || ( k1 > .72 && k1 < .88 ), tower = k1 > .5 && k1 < .72;
          vec3 wall = k1 < .25 ? mix( vec3( .3, .125, .085 ), vec3( .36, .2, .14 ), k3 ) : k1 < .5 ? vec3( .4, .385, .36 ) : k1 < .72 ? vec3( .17, .185, .2 ) : k1 < .88 ? vec3( .44, .36, .26 ) : vec3( .33, .36, .35 );
          if( vNl.y > .5 ){ diffuseColor.rgb = vec3( .82, .86, .92 ) * ( .92 + .1 * vn( vWp.xz * .7 ) ); }
          else {
            float side = abs( vNl.x ) > .5 ? 1. : 0., u = side > .5 ? vL.z : vL.x, W = side > .5 ? vSz.z : vSz.x, y = vL.y; vec3 D = vWp - cameraPosition, Tu = side > .5 ? vec3( 0., 0., 1. ) : vec3( 1., 0., 0. ); float dn = max( -dot( D, vNl ), length( D ) * .06 ); vec2 sl = vec2( dot( D, Tu ), D.y ) / dn;
            float nx = max( 1., floor( W / ( 2.4 + k2 * 1.8 ) ) ), cw = W / nx, px = length( fwidth( vec2( u, y ) ) ), fine = smoothstep( .12, .02, px ); bool shop = y < 4.2 && vSz.y > 7.; float fid = side * 37. + vNl.x * 11. + vNl.z * 5.;
            // ---- wall: brick courses or cast panels, weathering, soot at the foot, streaks under the sills
            vec2 w2 = vec2( u + side * 3.3, y ); float grime = vn( vec2( u * 1.7 + fid, y * .16 + vK * 9. ) ) * .6 + vn( w2 * .55 + vK * 31. ) * .4; vec3 wc = wall;
            if( brick ){ vec2 b = w2 / vec2( .46, .16 ); b.x += .5 * mod( floor( b.y ), 2. ); vec2 bi = floor( b ), bf = fract( b ); float m = smoothstep( .0, .05, bf.x ) * smoothstep( 1., .95, bf.x ) * smoothstep( .0, .13, bf.y ) * smoothstep( 1., .87, bf.y ); wc = mix( wall, mix( wall * 1.5 + .06, wall * ( .62 + .75 * hh( bi ) ), m ), fine ); gN = normalize( vNl + fine * .5 * ( ( 1. - m ) * ( Tu * ( bf.x < .5 ? -1. : 1. ) * step( min( bf.x, 1. - bf.x ), .05 ) + vec3( 0., bf.y < .5 ? -1. : 1., 0. ) * step( min( bf.y, 1. - bf.y ), .13 ) ) ) ); }
            else { vec2 g = vec2( ( u + W * .5 ) / cw, ( y - 4.2 ) / 1.65 ), e = abs( fract( g + .5 ) - .5 ) * vec2( cw, 1.65 ); wc = wall * ( .9 + .16 * vn( w2 * 5. ) ) * ( 1. - .5 * fine * smoothstep( .022, .008, min( e.x, e.y ) ) ) * ( .93 + .14 * hh( floor( g + .5 ) + fid ) ); }
            wc *= .72 + .5 * grime; wc *= mix( .6, 1., smoothstep( 0., 1.6, y + grime ) );
            vec2 c, id, p, lo, hi, cell; float dep, rz; vec3 warm;
            if( shop ){ cell = vec2( 6., 4.2 ); c = vec2( u / 6., y / 4.2 ); lo = vec2( .4, .55 ); hi = vec2( 5.6, 3.05 ); dep = .3; rz = 5.5; }
            else { cell = vec2( cw, 3.3 ); c = vec2( ( u + W * .5 ) / cw, ( y - 4.2 ) / 3.3 ); float gl = ( tower ? .035 : k2 > .7 ? .1 : .2 ) * cw; lo = vec2( gl, tower ? .5 : .75 ); hi = vec2( cw - gl, tower ? 3.12 : 2.8 ); dep = tower ? .08 : .24; rz = 4.6; }
            id = floor( c ) + vec2( fid, shop ? 77. : 0. ); p = fract( c ) * cell; vec2 aa = vec2( max( px, .004 ) ); vec2 in2 = smoothstep( lo - aa, lo + aa, p ) * smoothstep( hi + aa, hi - aa, p ); float win = in2.x * in2.y; if( !shop && ( y > vSz.y - 1.3 || y < 4.2 ) ) win = 0.;
            float rn = hh( id + vK * 91. ), on = shop ? step( .12, rn ) : step( rn, mix( .1, .46, uNight ) ); warm = shop ? vec3( 1., .82, .6 ) : mix( vec3( 1., .64, .32 ), vec3( .78, .88, 1. ), step( .74, hh( id + 4.7 ) ) );
            float far = smoothstep( .25, .8, px ); vec3 col = wc;
            // ---- trim round the openings: lintel, sill with snow, a string course on every floor
            if( !shop && !tower && y > 4.2 && y < vSz.y - 1.3 ){ float ix = step( lo.x - .1, p.x ) * step( p.x, hi.x + .1 ); float lin = ix * smoothstep( .012, 0., abs( p.y - hi.y - .11 ) - .1 ), sil = ix * smoothstep( .012, 0., abs( p.y - lo.y + .07 ) - .06 ); col = mix( col, brick ? vec3( .5, .47, .42 ) * ( .8 + .3 * grime ) : wall * 1.2, max( lin, sil ) * ( 1. - far ) ); col = mix( col, vec3( .86, .9, .95 ), ix * smoothstep( .012, 0., abs( p.y - lo.y - .012 ) - .028 ) * ( 1. - far ) ); col *= 1. - .35 * fine * ix * smoothstep( .75, 0., lo.y - p.y ) * step( p.y, lo.y - .13 ) * vn( vec2( u * 9., 1. ) ); }
            if( win > .01 && far < .99 ){
              vec2 q = p + sl * dep; vec3 g = vec3( 0. ), gem = vec3( 0. ), gn = vNl; float gm = 0., gr = .8;
              if( q.x < lo.x || q.x > hi.x || q.y < lo.y || q.y > hi.y ){ bool vert = q.y < lo.y || q.y > hi.y; gn = vert ? vec3( 0., q.y < lo.y ? 1. : -1., 0. ) : Tu * ( q.x < lo.x ? 1. : -1. ); g = vert && q.y < lo.y ? vec3( .8, .84, .9 ) : wall * .75; }
              else {
                vec2 e = min( q - lo, hi - q ); float mx = shop ? min( abs( q.x - 2.1 ), abs( q.x - 3.9 ) ) : tower ? 1. : abs( q.x - .5 * ( lo.x + hi.x ) ), my = shop ? abs( q.y - 2.55 ) : tower ? abs( q.y - .95 ) : abs( q.y - mix( lo.y, hi.y, .7 ) ), fr = smoothstep( .05 + px, .05 - px, min( min( e.x, e.y ), min( mx, my ) + .022 ) );
                float bl = shop ? 0. : hh( id + 21. ); bl = bl > .45 ? ( bl - .45 ) * 1.5 : 0.; bool drawn = q.y > hi.y - bl * ( hi.y - lo.y ); vec3 inn = room( q, sl, vec3( cell.x, shop ? 3.4 : 3.15, rz ), id, on, warm, shop ? 1. : 0. ); if( drawn ){ float sp = .82 + .18 * smoothstep( .2, .5, abs( fract( q.y * 14. ) - .5 ) ) * fine; inn = vec3( .72, .69, .62 ) * sp * ( ( 1. - uNight ) * .22 + on * warm * uNight * .42 + .008 ); }
                g = mix( vec3( .1, .125, .14 ) * ( tower ? 1.7 : 1. ), k2 > .5 ? vec3( .05 ) : vec3( .6, .59, .56 ), fr ); gm = .92 * ( 1. - fr ); gr = mix( .045, .5, fr ); gem = inn * ( 1. - fr ) * ( tower ? .6 : .82 ); gn = normalize( vNl + ( 1. - fr ) * .012 * vec3( hh( id ) - .5, hh( id + 1. ) - .5, hh( id + 2. ) - .5 ) );
              }
              float k = win * ( 1. - far ); col = mix( col, g, k ); gE = gem * k; gM = gm * k; gR = mix( gR, gr, k ); if( k > .5 ) gN = gn;
            }
            if( far > 0. && ( shop || y < vSz.y - 1.3 ) ){ float o = tower ? .8 : .42; col = mix( col, mix( wc, vec3( .09, .11, .13 ), o ), far ); gM = mix( gM, o * .8, far ); gR = mix( gR, .35, far ); gE = mix( gE, on * warm * o * mix( .02, .3, uNight ), far ); }
            // ---- shop signs: painted fascia with lettering
            if( shop && y > 3.2 && y < 4.0 ){ float sid = floor( u / 6. ) + vK * 50. + fid, h1 = hh( vec2( sid, 2. ) ), lx = mod( u, 6. ); if( vNl.x > .5 || vNl.z < -.5 ) lx = 6. - lx; vec3 bg = pal( h1 ), ink = h1 > .5 && h1 < .67 || h1 > .84 ? vec3( .05 ) : vec3( .85, .8, .68 ); float n = 5. + floor( hh( vec2( sid, 5. ) ) * 6. ), x0 = 3. - n * .19, gx = ( lx - x0 ) / .38, gy = ( y - 3.4 ) / .4; float ed1 = step( .12, lx ) * step( lx, 5.88 ); col = mix( wc, bg, ed1 ); gR = .5;
              if( gx > 0. && gx < n && gy > 0. && gy < 1. && fine > .01 ){ vec2 q = vec2( fract( gx ) * 4.2, gy * 5. ); vec2 qi = floor( q ); float L = floor( gx ) + sid * 13.; float bit = qi.x > 2. ? 0. : qi.x < 1. ? step( .12, hh( vec2( L, 1. ) ) ) : mod( qi.y, 2. ) < .5 ? step( hh( vec2( L, qi.y + 2. ) ), .72 ) : qi.x > 1. ? step( hh( vec2( L, qi.y + 7. ) ), .62 ) : 0.; col = mix( col, ink, bit * fine * ed1 ); gE += ink * bit * fine * ed1 * uNight * 1.3; } gE += bg * ed1 * uNight * .5; }
            diffuseColor.rgb = col;
          }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor = gM;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += gE;")},"facade"),v=this.buildings=new be(h,p,l.length);l.forEach((_,M)=>{o.set(_.x1-_.x0,_.h,_.z1-_.z0),c.set((_.x0+_.x1)/2,_.y,(_.z0+_.z1)/2),v.setMatrixAt(M,r.compose(c,a,o)),o.toArray(u,M*3),f[M]=_.seed}),h.setAttribute("iS",new vi(u,3)),h.setAttribute("iK",new vi(f,1)),v.castShadow=v.receiveShadow=!0,v.computeBoundingSphere(),t.add(v);let m=[],x=new Pt;for(let _ of l){if(!_.solid||_.h<7)continue;let M=_.x1-_.x0,w=_.z1-_.z0,E=(_.x0+_.x1)/2,S=(_.z0+_.z1)/2,A=_.seed*7.13%1,T=A<.25||A>.72&&A<.88,b=A>.5&&A<.72,R=T?10195588:b?2896440:10591380,D=_.y+_.h,N=b?.12:.42;m.push([E,_.y+4.02,S,M+.5,.26,w+.5,R],[E,D-.78,S,M+N*2,.5,w+N*2,R],[E,D-.3,S,M+N,.2,w+N,R]);for(let B of[-1,1])m.push([E,D,S+B*(w/2-.12),M,.75,.24,R],[E+B*(M/2-.12),D,S,.24,.75,w,R],[E,D+.75,S+B*(w/2-.12),M+.1,.1,.36,15134196],[E+B*(M/2-.12),D+.75,S,.36,.1,w+.1,15134196]);if(T)for(let B of[-1,1])for(let G of[-1,1])m.push([E+B*(M/2-.2),_.y+4.2,S+G*(w/2-.2),.6,_.h-5,.6,R]);m.push([_.x0+3.4,D,_.z0+3,2.6,2.5,3.2,R],[_.x0+3.4,D+2.5,_.z0+3,2.9,.16,3.5,15134196])}let y=new be(new ee(1,1,1).translate(0,.5,0),Ie(new ce({color:16777215,roughness:.85}),null,"std"),m.length);m.forEach((_,M)=>{y.setMatrixAt(M,r.compose(c.set(_[0],_[1],_[2]),a,o.set(_[3],_[4],_[5]))),y.setColorAt(M,x.set(_[6]))}),y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),t.add(y),this.ground(t,s||n),this.lamps(t,e,n),this.wheel(t),this.ramps(t,e),this.tunnel(t,e)}ground(t,e){let s=kt.pitch,r=document.createElement("canvas");r.width=r.height=1024;let a=r.getContext("2d"),o=Ze(8),c=1024/s,l=kt.street*c,h=3*c;a.fillStyle="#c3cad2",a.fillRect(0,0,1024,1024);for(let w=0;w<900;w++)a.fillStyle=`rgba(${150+o()*90},${158+o()*88},${168+o()*84},.25)`,a.beginPath(),a.ellipse(o()*1024,o()*1024,4+o()*26,4+o()*18,o()*3,0,7),a.fill();let u=(w,E)=>{a.fillStyle=E,a.fillRect(0,0,w,1024),a.fillRect(1024-w,0,w,1024),a.fillRect(0,0,1024,w),a.fillRect(0,1024-w,1024,w)};u(l+h,"#7f858b"),a.strokeStyle="rgba(60,64,70,.5)",a.lineWidth=1;for(let w=0;w<1024;w+=c*1.5)a.beginPath(),a.moveTo(w,0),a.lineTo(w,l+h),a.moveTo(w,1024),a.lineTo(w,1024-l-h),a.moveTo(0,w),a.lineTo(l+h,w),a.moveTo(1024,w),a.lineTo(1024-l-h,w),a.stroke();u(l+4,"#d9dfe6"),u(l-3,"#34373c");for(let w=0;w<5200;w++){let E=o()*1024,S=o()*(l-4),A=o()<.5?S:1024-S,T=o();a.fillStyle=`rgba(${T>.8?"200,210,220":"20,22,26"},${.05+o()*.12})`;let b=1+o()*9;o()<.5?a.fillRect(E,A,b*3,b*.7):a.fillRect(A,E,b*.7,b*3)}a.fillStyle="#d8d4c4";for(let w=l*1.9;w<1024-l*1.9;w+=c*6)for(let E of[0,1022])a.fillRect(w,E,c*3,2),a.fillRect(E,w,2,c*3);for(let w=-l+c;w<l-c;w+=c*1.3)for(let E of[l+6,1024-l-6-c*2.6]){let S=(w+1024)%1024;a.fillRect(S,E,c*.65,c*2.6),a.fillRect(E,S,c*2.6,c*.65)}let f=new gn(r);f.wrapS=f.wrapT=mn,f.anisotropy=8,f.colorSpace=Se;let d=e.asphalt||e.road,p=d.normalMap.clone();p.wrapS=p.wrapT=mn,p.repeat.set(18,18),p.needsUpdate=!0;let v=kt.x1-kt.x0,m=kt.z1-kt.z0,x=new Ce(v,m,12,10).rotateX(-Math.PI/2).translate((kt.x0+kt.x1)/2,kt.h,(kt.z0+kt.z1)/2),y=x.attributes.uv,_=x.attributes.position;for(let w=0;w<y.count;w++)y.setXY(w,(_.getX(w)-kt.gx)/s,(_.getZ(w)-kt.gz)/s);let M=new Xt(x,Ie(new ce({map:f,normalMap:p,roughness:.72,normalScale:new gt(.7,.7)}),null,"std"));M.receiveShadow=!0,t.add(M)}lamps(t,e,n){let s=de([new Qt(.07,.11,7,6).translate(0,3.5,0),new ee(.09,.09,2.2).translate(0,7,1),new ee(.34,.1,.8).translate(0,7,2.1)].map(p=>p.toNonIndexed())),r=e.lamps,a=r.length,o=new Ht,c=new U,l=new be(s,Ie(new ce({color:2303788,roughness:.5,metalness:.5}),null,"std"),a),h=new ge({color:16777215}),u=new be(new ee(.28,.05,.7).translate(0,6.93,2.1),h,a),f=new ge({map:n.puff,color:16753229,transparent:!0,blending:hs,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),d=new be(new Ce(17,17).rotateX(-Math.PI/2).translate(0,.05,2.6),f,a);r.forEach((p,v)=>{o.makeRotationY(p.rot).setPosition(c.set(p.x,kt.h,p.z)),l.setMatrixAt(v,o),u.setMatrixAt(v,o),d.setMatrixAt(v,o)}),l.castShadow=!0;for(let p of[l,u,d])p.computeBoundingSphere(),t.add(p);this.pools=d,this.poles=l,this.heads=u,this.lit.push([h,[7,4,1.7],[.7,.7,.68]]),this.poolMat=f,d.renderOrder=53}wheel(t){let n=this.fw=new Fe,s=Ie(new ce({color:15265007,roughness:.4,metalness:.3}),null,"std"),r=[],a=21;for(let p of[-1.3,1.3]){r.push(new Ye(17,.16,6,56).translate(0,0,p),new Ye(17*.62,.1,5,40).translate(0,0,p));for(let v=0;v<16;v++)r.push(new ee(.1,17,.1).translate(0,17/2,p).rotateZ(v/16*Math.PI*2))}let o=new Xt(de(r.map(p=>p.toNonIndexed())),s);o.castShadow=!0,n.add(o);let c=new ge({color:16777215}),l=new be(new Pn(.2,6,5),c,64),h=new Ht,u=new Pt;for(let p=0;p<64;p++){let v=p/64*Math.PI*2;l.setMatrixAt(p,h.makeTranslation(Math.cos(v)*17,Math.sin(v)*17,p%2?1.5:-1.5)),l.setColorAt(p,u.setHSL(p%8/8,1,.5))}n.add(l),this.lit.push([c,[6,6,6],[1,1,1]]),n.position.set(kt.park.x,kt.h+a,kt.park.z),t.add(n),this.cabins=new be(new Qt(1.1,.9,1.9,8),Ie(new ce({color:16777215,roughness:.35}),null,"std"),16);for(let p=0;p<16;p++)this.cabins.setColorAt(p,u.setHex([14039570,15249946,1855400,2059082][p%4]));this.cabins.castShadow=!0,this.cabins.frustumCulled=!1,t.add(this.cabins),this.R=17;let f=[];for(let p of[-2.2,2.2])for(let v of[-1,1])f.push(new Qt(.28,.36,a*1.07,8).translate(0,-a*.535,0).rotateZ(v*.36).translate(0,0,p));f.push(new Qt(.6,.6,5.4,12).rotateX(Math.PI/2));let d=new Xt(de(f.map(p=>p.toNonIndexed())),s);d.position.copy(n.position),d.castShadow=!0,t.add(d)}ramps(t,e){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.fillStyle="#eef2f6",s.fillRect(0,0,256,256),s.fillStyle="#ff5a1f";for(let o=-1;o<4;o++){let c=o*86;s.beginPath(),s.moveTo(0,c+70),s.lineTo(128,c),s.lineTo(256,c+70),s.lineTo(256,c+110),s.lineTo(128,c+40),s.lineTo(0,c+110),s.fill()}let r=new gn(n);r.colorSpace=Se;let a=Ie(new ce({map:r,roughness:.6,side:me}),null,"std");for(let o of e.ramps){let c=o.w/2,l=o.L/2,h=o.h,u=[-c,0,-l,c,0,-l,-c,h,l,c,h,l,-c,-1,l,c,-1,l,-c,-1,-l,c,-1,-l],f=[],d=[];((...x)=>x.forEach(([y,_,M])=>{f.push(u[y*3],u[y*3+1],u[y*3+2]),d.push(_,M)}))([0,0,0],[2,0,1],[1,1,0],[1,1,0],[2,0,1],[3,1,1],[2,0,.1],[4,0,0],[3,1,.1],[3,1,.1],[4,0,0],[5,1,0],[0,0,0],[6,0,0],[2,0,.1],[2,0,.1],[6,0,0],[4,0,0],[1,0,0],[3,0,.1],[7,0,0],[7,0,0],[3,0,.1],[5,0,0]);let v=new oe;v.setAttribute("position",new Vt(f,3)),v.setAttribute("uv",new Vt(d,2)),v.computeVertexNormals();let m=new Xt(v,a);m.position.set(o.x,o.y,o.z),m.rotation.y=o.yaw,m.castShadow=m.receiveShadow=!0,t.add(m)}}tunnel(t,e){let n=e.tunnel,s=e.roads[0],r=[],a=[],o=[],c=14,l=(_,M,w)=>{let E=Math.PI*(M/c);return[Math.cos(E)*_,Math.max(-.6,Math.sin(E)*_*.86-.3)]},h=n.b-n.a,u=(_,M)=>{let w=r.length/3;for(let E=0;E<=h;E++){let S=n.a+E,A=s.a[(S+1)*2]-s.a[(S-1)*2],T=s.a[(S+1)*2+1]-s.a[(S-1)*2+1],b=Math.hypot(A,T);for(let R=0;R<=c;R++){let[D,N]=l(_,R);r.push(s.a[S*2]+T/b*D,s.h[S]+N,s.a[S*2+1]-A/b*D);let B=N/_;o.push(...M?[.1,.105,.11]:B>.38?[.88,.92,.97]:[.36,.36,.37])}}for(let E=0;E<h;E++)for(let S=0;S<c;S++){let A=w+E*(c+1)+S;a.push(A,A+1,A+c+1,A+1,A+c+2,A+c+1)}return w},f=u(8,!0),d=u(9.3,!1);for(let _ of[0,h])for(let M=0;M<c;M++){let w=f+_*(c+1)+M,E=d+_*(c+1)+M;a.push(w,E,w+1,w+1,E,E+1)}let p=new oe;p.setAttribute("position",new Vt(r,3)),p.setAttribute("color",new Vt(o,3)),p.setIndex(a),p.computeVertexNormals();let v=new Xt(p,Ie(new ce({vertexColors:!0,roughness:.9,side:me}),null,"std"));v.castShadow=v.receiveShadow=!0,t.add(v);let m=new be(new ee(.35,.08,1.8),new ge({color:new Pt(7,4.4,2)}),h*2),x=new Ht,y=0;for(let _=1;_<h;_+=2)for(let M of[-1,1]){let w=n.a+_,E=s.a[(w+1)*2]-s.a[w*2],S=s.a[(w+1)*2+1]-s.a[w*2+1],A=Math.hypot(E,S);x.makeRotationY(Math.atan2(E,S)).setPosition(s.a[w*2]+S/A*4.2*M,s.h[w]+5.35,s.a[w*2+1]-E/A*4.2*M),m.setMatrixAt(y++,x)}m.count=y,m.computeBoundingSphere(),t.add(m)}setNight(t){this.night.value=t;for(let[e,n,s]of this.lit)e.color.setRGB(...t>0?n.map(r=>r*Math.max(.4,t)):s);this.pools.visible=t>0,this.poolMat.opacity=.42*t}update(t){let e=t*.12,n=new Ht,s=this.fw.position;if(this.fw.rotation.z=e,!(this.tick++%2)){for(let r=0;r<16;r++){let a=e+r/16*Math.PI*2;this.cabins.setMatrixAt(r,n.makeTranslation(s.x+Math.cos(a)*this.R,s.y+Math.sin(a)*this.R-1.3,s.z))}this.cabins.instanceMatrix.needsUpdate=!0}}};var Ws=15397110,Kn=9147548,Ln=2369581,vc=7031346,Dn=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Pt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new te(n,3)),i},ye=(i,t,e,n,s,r,a,o=0,c=0,l=0)=>{let h=new ee(i,t,e);return c&&h.rotateX(c),l&&h.rotateZ(l),o&&h.rotateY(o),Dn(h.translate(n,s,r),a)},hi=(i,t,e,n,s,r,a,o=10)=>Dn(new Qt(i,t,e,o).translate(n,s,r),a),Ki=(i,t,e,n)=>{let s=new U(...i),r=new U(...t),a=r.clone().sub(s),o=new ee(e,a.length(),e);return o.applyQuaternion(new Te().setFromUnitVectors(new U(0,1,0),a.normalize())),s.add(r).multiplyScalar(.5),Dn(o.translate(s.x,s.y,s.z),n)},wn=i=>de(i);function wy(){let t=[],e=r=>ot(1.7,.35,Math.min(1,r/17)),n=[[1,1],[1,-1],[-1,-1],[-1,1]],s=[0,3.4,6.6,9.4,11.9,14.2,16.2,18.2,20.2,22];for(let r=0;r<s.length-1;r++){let a=s[r],o=s[r+1],c=e(a),l=e(o);n.forEach(([h,u],f)=>{let[d,p]=n[(f+1)%4];t.push(Ki([h*c,a,u*c],[h*l,o,u*l],.13,Kn),Ki([h*c,a,u*c],[d*l,o,p*l],.06,Kn),Ki([h*l,o,u*l],[d*l,o,p*l],.06,Kn))})}for(let[r,a]of[[14.2,4.2],[17.2,3.4],[20.2,2.6]])for(let o of[-1,1])t.push(Ki([o*.3,r+.9,0],[o*a,r,0],.09,Kn),Ki([o*.3,r,.3],[o*a,r,0],.09,Kn),Ki([o*.3,r,-.3],[o*a,r,0],.09,Kn),hi(.1,.1,.9,o*a,r-.45,0,4860960,6));return wn(t)}var Ey=[[14.2,4.2],[17.2,3.4],[20.2,2.6]].flatMap(([i,t])=>[[-t,i-.9],[t,i-.9]]);function Sy(){let n=[],s=[];for(let a=0;a<3;a++){let o=n.length/3,c=a/3*6.2832;for(let l=0;l<=14;l++){let h=l/14,u=ot(.55,2.1,Math.min(1,h*7))*(1-.86*Math.max(0,h-.14)),f=ot(.5,.05,Math.pow(h,.45)),d=ot(.6,.02,Math.sqrt(h));for(let p=0;p<8;p++){let v=p/8*6.2832,m=Math.cos(v)*u*.5+u*.2,x=Math.sin(v)*f*.5,y=m*Math.cos(d)-x*Math.sin(d),_=m*Math.sin(d)+x*Math.cos(d),M=.8+h*24;n.push(y*Math.cos(c)-M*Math.sin(c),y*Math.sin(c)+M*Math.cos(c),_)}}for(let l=0;l<14;l++)for(let h=0;h<8;h++){let u=o+l*8+h,f=o+l*8+(h+1)%8;s.push(u,f,u+8,f,f+8,u+8)}}let r=new oe;return r.setAttribute("position",new Vt(n,3)),r.setIndex(s),r.computeVertexNormals(),wn([Dn(r,15659507),Dn(new Pn(1.15,16,10).scale(1,1,1.4),15001835)])}var Ty=()=>wn([Dn(new Qt(1,1.9,48,18).translate(0,22,0),15133421),ye(2.3,2.4,6.4,0,47,-1.4,14673128),hi(2.02,2.05,1.6,0,1.4,0,12728862,18)]);function Ay(){let i=[hi(1.45,1.55,2.7,0,3.6,0,vc,16),Dn(new ps(1.75,1.1,16).translate(0,5.5,0),Ws)];for(let e of[2.6,3.4,4.2])i.push(Dn(new Ye(1.54,.04,4,18).rotateX(Math.PI/2).translate(0,e,0),Ln));let t=[[1,1],[1,-1],[-1,-1],[-1,1]];return t.forEach(([e,n],s)=>{let[r,a]=t[(s+1)%4];i.push(Ki([e,0,n],[e*.95,2.3,n*.95],.14,Ln),Ki([e,.2,n],[r,2.1,a],.06,Ln))}),wn(i)}var Ry=()=>wn([ye(1.5,1,1.1,0,.6,0,10134184),hi(.42,.42,.08,0,1.13,0,Ln,14),ye(.75,.03,.09,0,1.18,0,Kn),ye(.75,.03,.09,0,1.18,0,Kn,Math.PI/2),...[-3,-2,-1,0,1,2,3].map(i=>ye(1.3,.04,.03,0,.6+i*.11,.56,Ln))]),Cy=()=>wn([hi(.05,.09,7,0,3.5,0,Kn,6),...[2.2,3.6,5].map((i,t)=>ye(1.7-t*.4,.05,.05,0,i+1,0,Kn,t)),Dn(new Pn(.55,14,6,0,6.2832,0,1.1).rotateX(1.9).translate(0,1.7,.3),14672870)]),Iy=()=>{let i=[ye(2.1,.14,1.15,0,0,.57,9277588),ye(2,.05,1.05,0,.09,.57,Ws),ye(2.1,.06,.06,0,1,1.12,Ln)];for(let t of[-1,1])i.push(ye(.06,.06,1.1,t*1.02,1,.57,Ln));for(let t=0;t<9;t++)i.push(ye(.03,.95,.03,-1+t*.25,.5,1.12,Ln));return wn(i)};function Py(){let i=[];for(let e=0;e<9;e++){let n=-2.4+(e+.5)*.5333333333333333,s=e%2?16777215:15790320;i.push(ye(4.8/9,.05,1.5,n,0,.7,e%2?16777215:7368816,0,.42),ye(4.8/9,.26,.03,n,-.42,1.38,s===16777215?16777215:7368816))}return wn(i)}var Ly=()=>wn([hi(.07,.1,5.4,0,2.7,0,Ln,8),Ki([0,5.2,0],[0,5.5,3.4],.09,Ln),ye(.34,1.02,.26,0,5.05,3.3,1382427),ye(.32,.95,.24,.16,2.7,0,1382427)]),Dy=()=>{let i=[];for(let t=0;t<4;t++)i.push(ye(1.7,.04,.1,0,.45,-.18+t*.13,vc));for(let t=0;t<3;t++)i.push(ye(1.7,.1,.04,0,.62+t*.14,.3+t*.03,vc));for(let t of[-1,1])i.push(ye(.06,.45,.5,t*.7,.22,0,Ln),ye(.06,.55,.05,t*.7,.68,.36,Ln));return i.push(ye(1.6,.05,.4,0,.5,0,Ws)),wn(i)},Uy=()=>wn([hi(.12,.15,.6,0,.3,0,11740956),Dn(new Pn(.13,10,6).translate(0,.62,0),11740956),Dn(new Qt(.06,.06,.42,8).rotateZ(Math.PI/2).translate(0,.42,0),14209732),hi(.12,.13,.06,0,.75,0,Ws)]);function Ny(){let i=[[-2.15,.62,.8],[-2.05,.92,.84],[-1.45,1,.88],[-.95,1.42,.72],[.15,1.46,.72],[.85,1.02,.87],[1.8,.9,.86],[2.15,.62,.78]],t=[],e=[],n=[.9,.9,.9],s=[.86,.9,.95],r=[.03,.04,.05],a=(h,u,f,d)=>{t.push(...h,...u,...f),e.push(...d,...d,...d)},o=(h,u,f,d,p)=>{a(h,u,f,p),a(h,f,d,p)};for(let h=0;h<i.length-1;h++){let[u,f,d]=i[h],[p,v,m]=i[h+1],x=Math.min(f,.95),y=Math.min(v,.95);o([-d,f,u],[-m,v,p],[m,v,p],[d,f,u],s);for(let _ of[-1,1]){let M=(w,E,S,A,T)=>_>0?o(w,E,S,A,T):o(w,A,S,E,T);M([_*.88,.25,u],[_*.9,x,u],[_*.9,y,p],[_*.88,.25,p],n),(f>.95||v>.95)&&M([_*.9,x,u],[_*d,f,u],[_*m,v,p],[_*.9,y,p],r)}}o([-.88,.25,2.15],[.88,.25,2.15],[.78,.62,2.15],[-.78,.62,2.15],n),o([.88,.25,-2.15],[-.88,.25,-2.15],[-.8,.62,-2.15],[.8,.62,-2.15],n);let c=new oe;c.setAttribute("position",new Vt(t,3)),c.setAttribute("color",new Vt(e,3)),c.computeVertexNormals();let l=[];for(let h of[1.35,-1.35])for(let u of[-1,1])l.push(Dn(new Qt(.33,.33,.22,14).rotateZ(Math.PI/2).translate(u*.82,.33,h),1052947),Dn(new Qt(.2,.2,.235,10).rotateZ(Math.PI/2).translate(u*.82,.33,h),10133670));return wn([c,...l])}var zy=()=>{let i=[];for(let e=0;e<40;e++)i.push(ye(1.9,.07,.3,Math.sin(e*7)*.03,.62,e*14/40,e%3?vc:5914154));for(let e=0;e<5;e++)for(let n of[-1,1])i.push(hi(.11,.13,2.4,n*.95,.1,e*3.3,4863012,7),hi(.13,.13,.06,n*.95,1.33,e*3.3,Ws,7));return i.push(ye(.5,.05,14,-.6,.67,14/2-.2,Ws)),wn(i)};function Fy(){let i=[],t=[];for(let r=0;r<=16;r++){let a=r/16,o=Math.pow(Math.sin(Math.PI*Math.min(1,.1+a*.9)),.6);for(let c=0;c<=10;c++){let l=Math.PI*(c/10);i.push(Math.cos(l)*.75*o,Math.sin(l)*.55*(.6+.4*o)+c%2*.02,(a-.5)*3.8)}}for(let r=0;r<16;r++)for(let a=0;a<10;a++){let o=r*11+a;t.push(o,o+1,o+10+1,o+1,o+10+2,o+10+1)}let s=new oe;return s.setAttribute("position",new Vt(i,3)),s.setIndex(t),s.computeVertexNormals(),wn([Dn(s,11028526),ye(.08,.1,3.7,0,.56,0,15328472)])}var ky=()=>{let i=[];for(let t=0;t<12;t++)for(let e of[-1,1])i.push(ye(.2,2,.06,-1.1+t*.2,1.2,e*1.1,t%2?16777215:14869218),ye(.06,2,.2,e*1.2,1.2,-1.1+t*.2,t%2?16777215:14869218));for(let t of[-1,1])i.push(ye(1.55,.09,2.7,t*.66,2.5,0,Ws,0,0,-t*.45),ye(.14,.14,3,t*.9,.09,0,Ln));return i.push(hi(.08,.08,1.2,.7,2.9,.5,Ln,8),ye(.75,1.6,.05,0,1.05,1.15,3811872),ye(.5,.4,.05,0,1.45,1.18,16767392)),wn(i)};function By(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.fillStyle="#c4270f",t.fillRect(0,0,256,128),t.fillStyle="#f4f4f0";for(let n=0;n<3;n++){let s=20+n*76;t.beginPath(),t.moveTo(s,10),t.lineTo(s+30,10),t.lineTo(s+66,64),t.lineTo(s+30,118),t.lineTo(s,118),t.lineTo(s+36,64),t.fill()}let e=new gn(i);return e.colorSpace=Se,e.anisotropy=4,e}var yc=class{constructor(t,e,n){let s=this.mat=ri({vertexColors:!0,roughness:.78,side:me}),r=Ze(77),a=new Ht,o=new Te,c=new U(0,1,0),l=new Pt,h=0,u=(b,R,D=!0,N=s)=>{if(!R.length)return null;let B=new be(b,N,R.length);return R.forEach((G,H)=>{B.setMatrixAt(H,a.compose(new U(G[0],G[1],G[2]),o.setFromAxisAngle(c,G[3]||0),new U().setScalar(G[4]||1))),G[5]!==void 0&&B.setColorAt(H,l.set(G[5]))}),B.castShadow=D,B.receiveShadow=!0,B.computeBoundingSphere(),t.add(B),h+=b.attributes.position.count/3*R.length,B};u(wy(),e.pylons.map(b=>[b.x,b.y,b.z,b.yaw]));let f=[];for(let b=0;b<e.pylons.length-1;b++){let R=e.pylons[b],D=e.pylons[b+1],N=Math.hypot(R.x-D.x,R.z-D.z);if(!(N>190))for(let[B,G]of Ey){let H=[R.x+Math.cos(R.yaw)*B,R.y+G,R.z-Math.sin(R.yaw)*B],$=[D.x+Math.cos(D.yaw)*B,D.y+G,D.z-Math.sin(D.yaw)*B],V=H;for(let ht=1;ht<=14;ht++){let nt=ht/14,X=[ot(H[0],$[0],nt),ot(H[1],$[1],nt)-4*nt*(1-nt)*N*.028,ot(H[2],$[2],nt)];f.push(...V,...X),V=X}}}let d=new oe;d.setAttribute("position",new Vt(f,3)),t.add(new No(d,new ua({color:1777444}))),this.turbines=e.turbines,u(Ty(),this.turbines.map(b=>[b.x,b.y,b.z,b.yaw])),this.blades=new be(Sy(),s,this.turbines.length),this.blades.frustumCulled=!1,t.add(this.blades),u(zy(),e.jetties.map(b=>[b.x,0,b.z,b.yaw])),u(Fy(),e.jetties.map(b=>[b.x+Math.cos(b.yaw)*2.6+Math.sin(b.yaw)*5,.02,b.z-Math.sin(b.yaw)*2.6+Math.cos(b.yaw)*5,b.yaw+.3])),u(ky(),e.huts.map((b,R)=>[b.x,0,b.z,b.yaw,1,[12075306,3104646,4156234,13081146][R%4]]));let p=new Ce(1.7,.85).translate(0,1.5,0);this.signs=[u(p,e.signs.map(b=>[b.x,b.y,b.z,b.yaw]),!1,ri({map:By(),roughness:.5})),u(wn([ye(1.74,.89,.04,0,1.5,-.04,5988711),ye(.07,1.9,.05,-.6,.6,-.08,Kn),ye(.07,1.9,.05,.6,.6,-.08,Kn)]),e.signs.map(b=>[b.x,b.y,b.z,b.yaw]),!1)];let v=[],m=[],x=[],y=[],_=[],M=[13121309,2845261,2774934,14129700];for(let b of e.boxes){if(!b.solid)continue;let R=b.x1-b.x0,D=b.z1-b.z0,N=b.y+b.h,B=r();B<.3?v.push([b.x1-3,N,b.z1-3,r()]):B<.55&&x.push([b.x1-1.5,N,b.z1-1.5,r()*6]);let G=1+Math.floor(r()*3);for(let nt=0;nt<G;nt++)m.push([b.x1-2,N,b.z0+2+nt*2.2,Math.PI/2]);let H=b.seed*7.13%1,$=b.seed*3.77%1,V=(b.x0+b.x1)/2,ht=(b.z0+b.z1)/2;for(let[nt,X,ft,Tt,K]of[[R,D,0,0,1],[R,D,Math.PI,0,-1],[D,R,Math.PI/2,1,0],[D,R,-Math.PI/2,-1,0]]){let at=V+Tt*(R/2+6),bt=ht+K*(D/2+6);if(e.inBuilding(at,bt,0))continue;let yt=(Ot,Gt,zt)=>[V+Tt*(R/2+zt)+(Tt?0:Ot),Gt,ht+K*(D/2+zt)+(Tt?Ot:0),ft];if(H<.5&&b.h>11){let Ot=Math.max(1,Math.floor(nt/(2.4+$*1.8))),Gt=nt/Ot;for(let zt=1;zt<Math.min(7,(b.h-5.6)/3.3-.2);zt++)for(let Kt=1;Kt<Ot-1;Kt+=3)r()<.55*n&&y.push([...yt(-nt/2+(Kt+.5)*Gt,b.y+4.2+zt*3.3+.5,0),Math.min(1,Gt/2.2)])}if(b.h>7){let Ot=Math.ceil(-nt/12),Gt=Math.floor(nt/12);for(let zt=Ot;zt<Gt;zt++)r()<.45&&_.push([...yt(zt*6+3,b.y+3.15,0),1,M[Math.floor(r()*4)]])}}}u(Ay(),v),u(Ry(),m,!1),u(Cy(),x,!1),u(Iy(),y,!1),u(Py(),_,!1);let w=kt.h,E=[],S=[],A=[];for(let b=0;b<=kt.nx;b++)for(let R=0;R<=kt.nz;R++){let D=kt.gx+b*kt.pitch,N=kt.gz+R*kt.pitch;E.push([D+8.9,w,N+9,-Math.PI/2],[D-8.9,w,N-9,Math.PI/2]),b<kt.nx&&(S.push([D+32,w,N+9.9,0],[D+56,w,N-9.9,Math.PI]),A.push([D+14,w,N+8.7,r()*6]))}this.tl=E,this.be=S,this.hy=A,this.lights=u(Ly(),E),this.benches=u(Dy(),S,!1),this.hydrants=u(Uy(),A,!1),u(Ny(),e.parked.map((b,R)=>[b.x,w,b.z,b.yaw,1,[9183002,2637918,3817285,10133670,3232831][R%5]]));let T=new be(new Pn(.1,8,6),new ge({color:16777215}),E.length*3);this.bulb=T,E.forEach((b,R)=>{let D=Math.sin(b[3]),N=Math.cos(b[3]);for(let B=0;B<3;B++)T.setMatrixAt(R*3+B,a.makeTranslation(b[0]+D*3.44,w+5.36-B*.31,b[2]+N*3.44))}),T.computeBoundingSphere(),t.add(T),this.phase=-1,this.M=a,this.tris=h,this.counts={pylons:e.pylons.length,balconies:y.length,awnings:_.length,parked:e.parked.length,huts:e.huts.length,jetties:e.jetties.length,signs:e.signs.length}}update(t){let e=new Ge(0,0,0,"YXZ"),n=new Te,s=new U(1,1,1),r=new U;this.turbines.forEach((h,u)=>{this.blades.setMatrixAt(u,this.M.compose(r.set(h.x+Math.sin(h.yaw)*2.8,h.y+47,h.z+Math.cos(h.yaw)*2.8),n.setFromEuler(e.set(0,h.yaw,t*.9+u)),s))}),this.blades.instanceMatrix.needsUpdate=!0;let a=Math.floor(t/1.5)%8;if(a===this.phase)return;this.phase=a;let o=new Pt,c=[[7,.5,.3],[6,3.6,.3],[.4,6,1.8]],l=[[.12,.02,.02],[.12,.08,.02],[.02,.12,.05]];for(let h=0;h<this.bulb.count;h++){let u=h%3,f=(a+(h/6|0)*3)%8,d=f<4?0:f<7?2:1;this.bulb.setColorAt(h,o.setRGB(...(d===u?c:l)[u]))}this.bulb.instanceColor.needsUpdate=!0}};var _c=class{constructor(t,e,n,s,r){this.r=t,this.scene=e,this.U=n,this.rate=r,this.on=!0,this.face=0,this.credit=0,this.full=!0,this.rt=new br(s,{type:ke,generateMipmaps:!0,minFilter:an}),this.none=new br(4),this.cc=new ha(.4,2600,this.rt),this.cc.coordinateSystem=t.coordinateSystem,this.cc.updateCoordinateSystem(),n.tDyn.value=this.rt.texture}update(t,e,n,s,r){let a=this.U;if(a.uDyn.value=this.on?1:0,!this.on){this.full=!0;return}this.credit+=this.rate;let o=this.full?6:Math.floor(this.credit);if(this.credit%=1,!o)return;this.full=!1;let c=a.uRefl.value,l=this.r.getRenderTarget(),h=s.map(f=>f.visible),u=r.map(f=>f.count);for(s.forEach(f=>{f.visible=!1}),r.forEach(f=>{f.count=Math.min(f.count,160)}),a.uRefl.value=0,a.tDyn.value=this.none.texture,a.uDyn.value=0,this.cc.position.set(t,e,n),this.cc.updateMatrixWorld(!0);o--;){let f=this.face;this.face=(f+1)%6,this.rt.texture.generateMipmaps=o===0,this.r.setRenderTarget(this.rt,f),this.r.clear(),this.r.render(this.scene,this.cc.children[f])}s.forEach((f,d)=>{f.visible=h[d]}),r.forEach((f,d)=>{f.count=u[d]}),a.uRefl.value=c,this.r.setRenderTarget(l),a.tDyn.value=this.rt.texture,a.uDyn.value=1}};var Jn={dawn:{name:"Golden dawn",az:-2.2,el:.2,sun:[1,.66,.36],sunI:4.6,zen:[.13,.27,.56],hor:[.86,.6,.46],fog:[.62,.55,.58],fogD:55e-5,env:.8,exp:.95,cloud:.55,night:0,vol:1,grade:{lift:[.006,.012,.03],gamma:[1,1,.98],gain:[1.08,1,.92],sat:1.12,con:1.08}},noon:{name:"Clear noon",bright:.62,az:-.9,el:.55,sun:[1,.94,.84],sunI:4.2,zen:[.09,.24,.62],hor:[.62,.76,.92],fog:[.6,.73,.87],fogD:4e-4,env:.8,exp:.78,cloud:.42,night:0,vol:.45,grade:{lift:[0,.004,.012],gamma:[1,1,1.02],gain:[1.02,1,1],sat:1.14,con:1.1}},dusk:{name:"Crimson dusk",bright:.42,az:2.5,el:.13,sun:[1,.42,.2],sunI:4.4,zen:[.1,.13,.36],hor:[.95,.42,.32],fog:[.5,.34,.42],fogD:7e-4,env:.75,exp:1.1,cloud:.62,night:.12,vol:1.2,grade:{lift:[.012,.006,.035],gamma:[1,.98,1.02],gain:[1.08,.97,.96],sat:1.15,con:1.08}},night:{name:"Polar night",az:.8,el:.5,sun:[.55,.7,1],sunI:.75,zen:[.006,.014,.04],hor:[.03,.07,.12],fog:[.028,.055,.09],fogD:7e-4,env:1,exp:1.75,cloud:.25,night:1,vol:.5,grade:{lift:[0,.008,.022],gamma:[.98,1,1.04],gain:[.96,1,1.08],sat:1.1,con:1.06}}},Oy="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",Hy=`
varying vec2 vUv; uniform vec3 zen, hor, sunC, sunD, fogC; uniform float cloud, night, hdr, hRot, hGain; uniform sampler2D tH;
float h( vec2 p ){ p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
float fbm( vec2 p ){ float s = 0., a = .5; for( int i=0;i<6;i++ ){ s += a*n(p); p = mat2(1.6,1.2,-1.2,1.6)*p; a *= .5; } return s; }
void main(){
  float ph = ( vUv.x - 0.5 ) * 6.2831853, th = ( vUv.y - 0.5 ) * 3.14159265;
  vec3 d = vec3( cos(th)*cos(ph), sin(th), cos(th)*sin(ph) );
  float y = max( d.y, 0. ), mu = max( dot( d, sunD ), 0. );
  float az = max( 0., dot( normalize( d.xz + 1e-5 ), normalize( sunD.xz ) ) );
  vec3 c = mix( hor * mix( .72, 1.15, az * az ), zen, pow( y, .42 ) );
  c += sunC * ( pow( mu, 5. ) * .1 + pow( mu, 40. ) * .3 + pow( mu, 400. ) * 2.5 ) * ( 1. - night * .85 );
  vec2 cp = d.xz / ( y + .14 );
  float f = fbm( cp * 1.1 + 3. ), f2 = fbm( cp * 1.1 + 3. + normalize( sunD.xz ) * .16 );
  float cv = smoothstep( .95 - cloud, 1.25 - cloud, f + .25 ) * smoothstep( .02, .22, d.y );
  vec3 lit = mix( hor * .55 + zen * .4, sunC * ( .9 + 2.2 * pow( mu, 6. ) ) + hor * .3, clamp( .45 + ( f - f2 ) * 4., 0., 1. ) );
  c = mix( c, lit * mix( 1., .07, night ), cv * .8 );
  if( night > .5 ){
    float a = atan( d.z, d.x ), w = fbm( vec2( a * 2.2, 1. ) ) * 1.1;
    float band = 0.;
    for( int i=0;i<3;i++ ){ float o = float(i) * 1.7, e = .2 + float(i) * .13 + .16 * sin( a * 2. + w * 4. + o );
      band += exp( - max( d.y - e, 0. ) * 5.5 ) * smoothstep( e - .03, e + .02, d.y ) * ( .35 + .65 * n( vec2( a * 38. + w * 14. + o, o ) ) ) * smoothstep( .3, .75, n( vec2( a * 1.7 + o, o * 3. ) ) ); }
    c += mix( vec3( .08, 1., .42 ), vec3( .45, .2, .95 ), smoothstep( .25, .8, d.y ) ) * band * .42;
  }
  if( hdr > .5 ){ vec3 s = texture2D( tH, vec2( fract( vUv.x + hRot ), 1. - vUv.y ) ).rgb * hGain; float m = max( s.r, max( s.g, s.b ) ); c = s * min( 1., 7. / max( m, .001 ) ); }
  c = mix( c, fogC, smoothstep( mix( .1, .05, hdr ), -.015, d.y ) );
  if( d.y < 0. ) c = mix( c, fogC * .85 + sunC * max( sunD.y, 0. ) * .4 * ( 1. - night * .9 ), smoothstep( 0., -.25, d.y ) );
  gl_FragColor = vec4( c, 1. );
}`,Mc=class{constructor(t,e){this.r=t,this.scene=e,this.rt=new Je(2048,1024,{type:ke,depthBuffer:!1,wrapS:mn,generateMipmaps:!1}),this.rt.texture.mapping=oa,this.pm=new ds(t);let n=()=>({value:new U});this.mat=new We({vertexShader:Oy,fragmentShader:Hy,depthTest:!1,uniforms:{zen:n(),hor:n(),sunC:n(),sunD:n(),fogC:n(),cloud:{value:0},night:{value:0},hdr:{value:0},hRot:{value:0},hGain:{value:1},tH:{value:null}}}),this.fs=new Xt(new Ce(2,2),this.mat),this.fs.frustumCulled=!1,this.cam=new gi,this.dome=new Xt(new Pn(1,48,24),new We({side:on,depthWrite:!1,fog:!1,uniforms:{t:{value:this.rt.texture},sunD:this.mat.uniforms.sunD,sunC:this.mat.uniforms.sunC,night:this.mat.uniforms.night,time:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( viewMatrix ) * position * 100., 1. ); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 sunD, sunC; uniform float night, time;
        float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
        void main(){ vec3 n = normalize( d ); vec2 u = vec2( atan( n.z, n.x ) * .15915494 + .5, asin( n.y ) * .31830989 + .5 );
          vec3 c = textureLod( t, u, 0. ).rgb; float mu = dot( n, sunD );
          c += sunC * smoothstep( .99985, .99993, mu ) * mix( 40., 5., night ) * smoothstep( -.01, .02, n.y );
          if( night > .5 && n.y > .02 ){ vec3 q = n * 190., i = floor( q ); float s = h( i );
            c += step( .9965, s ) * smoothstep( .45, .0, length( fract( q ) - .5 ) ) * ( .5 + .5 * sin( time * 2. + s * 9000. ) ) * ( .6 + 1.6 * h( i + 3. ) ) * smoothstep( .02, .2, n.y ); }
          gl_FragColor = vec4( c, 1. ); }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=50,e.add(this.dome)}set(t,e){let n=this.mat.uniforms;if(n.hdr.value=e?1:0,e){t.el=Math.max(.12,Math.min(.75,e.el)),n.tH.value=e.tex,n.hRot.value=(e.phi-(Math.PI/2-t.az))/(Math.PI*2);let a=n.hGain.value=t.bright/e.mean;t.fog=e.horizon.map(o=>Math.min(1,o*a*.9))}let s=Math.cos(t.el);n.sunD.value.set(Math.sin(t.az)*s,Math.sin(t.el),Math.cos(t.az)*s),n.zen.value.fromArray(t.zen),n.hor.value.fromArray(t.hor),n.sunC.value.fromArray(t.sun),n.fogC.value.fromArray(t.fog),n.cloud.value=t.cloud,n.night.value=t.night;let r=this.r.getRenderTarget();return this.r.setRenderTarget(this.rt),this.r.render(this.fs,this.cam),this.r.setRenderTarget(r),this.env&&this.env.dispose(),this.env=this.pm.fromEquirectangular(this.rt.texture),this.scene.environment=this.env.texture,this.scene.environmentIntensity=t.env,n.sunD.value}};var bc=class{constructor(t,e){let n=new Float32Array(e*3),s=new Float32Array(e);for(let a=0;a<e*3;a++)n[a]=Math.random();for(let a=0;a<e;a++)s[a]=Math.random();let r=new oe;r.setAttribute("position",new te(n,3)),r.setAttribute("s",new te(s,1)),this.m=new We({transparent:!0,depthWrite:!1,uniforms:{uTime:hn.uTime,c:{value:new U},col:hn.uSnowLit,h:{value:500},vel:{value:new U}},vertexShader:`uniform float uTime, h; uniform vec3 c, vel; attribute float s; varying float a;
        void main(){ vec3 B = vec3( 46., 26., 46. ); vec3 w = position * B + vec3( 1.6, -2.4 - s * 1.6, .9 ) * uTime + vec3( sin( uTime * .9 + s * 40. ), 0., cos( uTime * .7 + s * 60. ) ) * .5;
          vec3 q = mod( w - c + B * .5, B ) - B * .5 + c; vec4 m = viewMatrix * vec4( q, 1. ); gl_Position = projectionMatrix * m;
          float d = - m.z; a = smoothstep( 23., 12., d ) * smoothstep( .8, 2.5, d ) * .75; gl_PointSize = clamp( h * ( .018 + s * .03 ) / d, 1., 14. ); }`,fragmentShader:"uniform vec3 col; varying float a; void main(){ float r = length( gl_PointCoord - .5 ); gl_FragColor = vec4( col, a * smoothstep( .5, .12, r ) ); }"}),this.o=new fa(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=60,t.add(this.o)}},ys=class{constructor(t,e,n=420){this.max=n,this.i=0,this.p=new Float32Array(n*3),this.d=new Float32Array(n*3),this.v=new Float32Array(n*3),this.life=new Float32Array(n),this.ttl=new Float32Array(n).fill(1),this.sz=new Float32Array(n),this.al=new Float32Array(n);let s=new oe;s.setAttribute("position",new te(this.p,3)),s.setAttribute("d",new te(this.d,3)),this.m=new We({transparent:!0,depthWrite:!1,uniforms:{t:{value:e},col:hn.uSnowLit,h:{value:500}},vertexShader:"attribute vec3 d; uniform float h; varying float a, r; void main(){ vec4 m = viewMatrix * vec4( position, 1. ); gl_Position = projectionMatrix * m; a = d.y * smoothstep( .6, 2.5, - m.z ); r = d.z; gl_PointSize = d.y <= 0. ? 0. : min( h * d.x / max( - m.z, .5 ), 260. ); }",fragmentShader:"uniform sampler2D t; uniform vec3 col; varying float a, r; void main(){ vec2 p = gl_PointCoord - .5; float c = cos( r ), s = sin( r ); float k = texture2D( t, vec2( c*p.x - s*p.y, s*p.x + c*p.y ) + .5 ).a; gl_FragColor = vec4( col, k * a ); }"}),this.o=new fa(s,this.m),this.o.frustumCulled=!1,this.o.renderOrder=61,t.add(this.o)}emit(t,e,n,s,r,a,o,c,l){let h=this.i=(this.i+1)%this.max,u=h*3;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.v[u]=s,this.v[u+1]=r,this.v[u+2]=a,this.life[h]=this.ttl[h]=l,this.sz[h]=o,this.al[h]=c,this.d[u+2]=Math.random()*6.28}update(t){let e=Math.exp(-1.6*t);for(let n=0;n<this.max;n++){let s=n*3;if(this.life[n]<=0){this.d[s+1]=0;continue}this.life[n]-=t;let r=1-this.life[n]/this.ttl[n];this.v[s]*=e,this.v[s+2]*=e,this.v[s+1]-=(this.g??3.2)*t,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t,this.d[s]=this.sz[n]*(.4+r*1.9),this.d[s+1]=this.al[n]*(1-r)*Math.min(1,r*12)}this.o.geometry.attributes.position.needsUpdate=this.o.geometry.attributes.d.needsUpdate=!0}},wc=class{constructor(t,e=2600){this.n=e,this.i=0,this.last=[];let n=new oe,s=[];for(let a=0;a<e;a++){let o=a*4;s.push(o,o+2,o+1,o+1,o+2,o+3)}let r=a=>{let o=new te(new Float32Array(e*4*a),a);return o.setUsage(ec),o};this.p=r(3),this.d=r(4),n.setAttribute("position",this.p),n.setAttribute("d",this.d),n.setIndex(new te(new Uint32Array(s),1)),this.o=new Xt(n,new We({transparent:!0,depthWrite:!1,side:me,blending:us,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec4 d; varying vec4 v; varying float z; void main(){ v = d; vec4 m = viewMatrix * vec4( position, 1. ); z = - m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 v; varying float z; // v: across -1..1, distance along, darkness, surface
        float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.99, 78.23 ) ) ) * 43758.55 ); }
        float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
        void main(){ float a = abs( v.x ), edge = smoothstep( 1., .72, a ), k; vec3 t;
          if( v.w < .5 ){ float rib = .55 + .45 * smoothstep( .15, .45, abs( fract( v.x * 2.5 ) - .5 ) * 2. ); k = edge * rib * ( .55 + .6 * n( vec2( v.x * 9., v.y * 2.2 ) ) ) * ( .7 + .3 * n( vec2( v.x * 30., v.y * 14. ) ) ); t = vec3( 1., .98, .95 ); }
          else if( v.w < 1.5 ){ float tr = .75 + .25 * step( .5, fract( v.y * 7. + a * 1.4 ) ); k = edge * tr * ( .8 + .3 * n( vec2( v.x * 5., v.y * 3. ) ) ) + .35 * smoothstep( .7, .85, a ) * smoothstep( 1., .9, a ); t = vec3( 1., .86, .66 ); }
          else { k = edge * smoothstep( .35, .8, n( vec2( v.x * 16., v.y * .8 ) ) ); t = vec3( .9, .75, .6 ); }
          k *= v.z * smoothstep( 170., 60., z ); gl_FragColor = vec4( 1. - clamp( k, 0., .93 ) * t, 1. ); }`})),this.o.frustumCulled=!1,this.o.renderOrder=55,t.add(this.o)}add(t,e,n,s,r,a,o,c,l=1,h=.13){let u=this.last[t];if(!c){this.last[t]=null;return}if(u&&Math.hypot(e-u.x,s-u.z)<.4)return;let f={x:e,y:n+.03,z:s,lx:r*h,lz:a*h,dark:o,s:(u?u.s:0)+(u?Math.hypot(e-u.x,s-u.z):0),surf:l};if(u&&Math.hypot(e-u.x,s-u.z)<6){let d=this.i*4,p=this.p,v=this.d;this.i=(this.i+1)%this.n,p.setXYZ(d,u.x-u.lx,u.y,u.z-u.lz),p.setXYZ(d+1,u.x+u.lx,u.y,u.z+u.lz),p.setXYZ(d+2,e-f.lx,f.y,s-f.lz),p.setXYZ(d+3,e+f.lx,f.y,s+f.lz),v.setXYZW(d,-1,u.s,u.dark,l),v.setXYZW(d+1,1,u.s,u.dark,l),v.setXYZW(d+2,-1,f.s,o,l),v.setXYZW(d+3,1,f.s,o,l),p.addUpdateRange(d*3,12),v.addUpdateRange(d*4,16),p.needsUpdate=v.needsUpdate=!0}this.last[t]=f}clear(){this.last=[]}};var Vy="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }",Nr=(i,t,e={})=>new We({vertexShader:Vy,fragmentShader:i,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,blending:di}),ne=i=>({value:i}),Ec=class{constructor(t,e){this.r=t,this.on={ao:1,vol:1,blur:1,bloom:1,grade:1},this.scene=new xi,this.cam=new gi,this.quad=new Xt(new Ce(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.prev=new Ht,this.vp=new Ht,this.first=!0,this.fx=Nr(`#include <packing>
      varying vec2 vUv; uniform sampler2D tD, tS; uniform mat4 iVP, sM; uniform vec3 cam, sunD, lp, ld; uniform vec4 P; uniform vec2 px; uniform float time, uAO, uVol, lampI; uniform float hasS;
      float lin( float d ){ return P.x * P.y / ( P.y - d * ( P.y - P.x ) ); }
      vec3 vp( vec2 u ){ float z = lin( texture2D( tD, u ).r ); return vec3( ( u * 2. - 1. ) * P.zw * z, - z ); }
      float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }
      void main(){
        float d = texture2D( tD, vUv ).r, z = lin( d ), n0 = ign( gl_FragCoord.xy ); float ao = 1.;
        if( uAO > .5 && z < 160. ){
          vec3 p = vp( vUv ), a = vp( vUv + vec2( px.x, 0. ) ) - p, a2 = p - vp( vUv - vec2( px.x, 0. ) ), b = vp( vUv + vec2( 0., px.y ) ) - p, b2 = p - vp( vUv - vec2( 0., px.y ) );
          vec3 n = normalize( cross( abs( a.z ) < abs( a2.z ) ? a : a2, abs( b.z ) < abs( b2.z ) ? b : b2 ) );
          float R = clamp( .85 / z, .006, .16 ), s = 0., an = n0 * 6.2831853;
          for( int i = 0; i < AO_N; i ++ ){ float t = ( float( i ) + .5 ) / float( AO_N ), g = an + t * 6.2831853 * 2.6; vec2 o = vec2( cos( g ), sin( g ) * P.z / P.w ) * R * t;
            vec3 w = vp( vUv + o ) - p; float dd = dot( w, w ); s += max( 0., dot( w, n ) - .012 - z * .0012 ) / ( dd + .06 ) * step( dd, 6. ); }
          ao = mix( clamp( 1. - s * 1.15 / float( AO_N ), 0., 1. ), 1., smoothstep( 90., 160., z ) );
        }
        float sun = 0., lamp = 0.;
        if( uVol > .5 ){
          vec4 h = iVP * vec4( vUv * 2. - 1., d * 2. - 1., 1. ); vec3 w = h.xyz / h.w - cam; float L = length( w ); vec3 rd = w / L; L = min( L, 170. );
          float mu = dot( rd, sunD ), g = .6, hg = ( 1. - g * g ) / pow( 1. + g * g - 2. * g * mu, 1.5 ) * .045 + .05, tp = 0.;
          for( int i = 0; i < VOL_N; i ++ ){
            float t = ( float( i ) + fract( n0 + .3 ) ) / float( VOL_N ); t = t * t * L; vec3 q = cam + rd * t; float dt = t - tp; tp = t;
            float den = exp( - max( q.y - 2., 0. ) * .028 ) * ( .7 + .3 * sin( q.x * .05 + time * .3 + sin( q.z * .06 ) * 2. ) );
            float lit = 1.;
            if( hasS > .5 ){ vec4 sc = sM * vec4( q, 1. ); vec2 e = min( sc.xy, 1. - sc.xy ); if( min( e.x, e.y ) > 0. ) lit = step( sc.z - .002, unpackRGBAToDepth( textureLod( tS, sc.xy, 0. ) ) ); }
            sun += lit * den * dt * hg;
            if( lampI > 0. ){ vec3 l = q - lp; float r2 = dot( l, l ), c = dot( l, ld ) / sqrt( r2 + .01 ); lamp += smoothstep( .86, .985, c ) * den * dt / ( r2 * .5 + 5. ) * smoothstep( 80., 20., t ); }
          }
        }
        gl_FragColor = vec4( ao, sun * .004, lamp * lampI, min( z, 6e4 ) );
      }`,{tD:ne(null),tS:ne(null),iVP:ne(new Ht),sM:ne(new Ht),cam:ne(new U),sunD:ne(new U),lp:ne(new U),ld:ne(new U),P:ne(new Me),px:ne(new gt),time:ne(0),uAO:ne(1),uVol:ne(1),lampI:ne(0),hasS:ne(0)},{AO_N:e.ao,VOL_N:e.vol}),this.blur=Nr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec4 c = texture2D( t, vUv ); vec3 s = c.rgb; float w = 1.;
      for( int y = -2; y <= 1; y ++ ) for( int x = -2; x <= 1; x ++ ){ vec4 k = texture2D( t, vUv + ( vec2( float( x ), float( y ) ) + .5 ) * px * 1.5 ); float g = max( 0., 1. - abs( k.a - c.a ) / ( c.a * .06 + .12 ) ); s += k.rgb * g; w += g; }
      gl_FragColor = vec4( s / w, c.a ); }`,{t:ne(null),px:ne(new gt)}),this.down=Nr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3( 0. ); for( int i = 0; i < 4; i ++ ){ vec2 o = vec2( i == 0 || i == 2 ? -1. : 1., i < 2 ? -1. : 1. ); c += min( texture2D( t, vUv + o * px ).rgb, vec3( 24. ) ); } c *= .25;
      float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * ( th > 0. ? smoothstep( th, th * 2.4, l ) : 1. ), 1. ); }`,{t:ne(null),px:ne(new gt),th:ne(0)}),this.up=Nr("varying vec2 vUv; uniform sampler2D t, t2; uniform vec2 px; void main(){ vec3 c = texture2D( t2, vUv ).rgb, s = vec3( 0. ); for( int y = -1; y <= 1; y ++ ) for( int x = -1; x <= 1; x ++ ) s += texture2D( t, vUv + vec2( float( x ), float( y ) ) * px ).rgb; gl_FragColor = vec4( c * .55 + s / 9. * .75, 1. ); }",{t:ne(null),t2:ne(null),px:ne(new gt)}),this.comp=Nr(`varying vec2 vUv; uniform sampler2D tC, tF, tB, tD; uniform mat4 iVP, pVP; uniform vec3 sunC, lift, gam, gain; uniform float ex, sat, con, uBlur, uGrade, vol, str, bl, hurt; uniform vec2 res;
      float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }
      vec3 aces( vec3 x ){ return clamp( ( x * ( 2.51 * x + .03 ) ) / ( x * ( 2.43 * x + .59 ) + .14 ), 0., 1. ); }
      void main(){
        vec4 c0 = texture2D( tC, vUv ); vec3 c = c0.rgb; float n = ign( gl_FragCoord.xy );
        if( uBlur > .5 && c0.a > .5 ){ // blur along each pixel's motion since the last frame; the player's car (alpha 0) stays sharp
          vec4 h = iVP * vec4( vUv * 2. - 1., texture2D( tD, vUv ).r * 2. - 1., 1. ); vec4 p = pVP * vec4( h.xyz / h.w, 1. );
          vec2 vel = ( vUv - ( p.xy / p.w * .5 + .5 ) ) * str; float l = length( vel ); vel *= min( 1., .055 / max( l, 1e-5 ) );
          if( l > .0008 ){ float w = 1.; for( int i = 0; i < MB_N; i ++ ){ float t = ( float( i ) + n ) / float( MB_N ) - .5; vec4 s = texture2D( tC, vUv + vel * t ); float k = step( .5, s.a ); c += min( s.rgb, vec3( 30. ) ) * k; w += k; } c /= w; }
        }
        vec4 f = texture2D( tF, vUv ); c *= mix( 1., f.r, .85 );
        c = c + sunC * f.g * vol + vec3( .8, .9, 1. ) * f.b; c += texture2D( tB, vUv ).rgb * bl;
        c = aces( c * ex ); c = pow( c, vec3( 1. / 2.2 ) );
        if( uGrade > .5 ){ c = pow( max( c * gain + lift * ( 1. - c ), 0. ), 1. / gam ); c = ( c - .5 ) * con + .5; float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = mix( vec3( l ), c, sat );
          c += mix( vec3( -.012, .004, .022 ), vec3( .018, .006, -.014 ), smoothstep( .15, .8, l ) ); }
        vec2 q = vUv - .5; c *= 1. - dot( q, q ) * ( .5 + hurt ); 
        gl_FragColor = vec4( c + ( n - .5 ) / 160., 1. );
      }`,{tC:ne(null),tF:ne(null),tB:ne(null),tD:ne(null),iVP:ne(new Ht),pVP:ne(new Ht),sunC:ne(new U),lift:ne(new U),gam:ne(new U(1,1,1)),gain:ne(new U(1,1,1)),ex:ne(1),sat:ne(1),con:ne(1),uBlur:ne(1),uGrade:ne(1),vol:ne(1),str:ne(1),bl:ne(.09),hurt:ne(0),res:ne(new gt)},{MB_N:e.mb}),this.aa=Nr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; float L( vec3 c ){ return dot( c, vec3( .299, .587, .114 ) ); }
      void main(){ vec3 m = texture2D( t, vUv ).rgb; vec3 a = texture2D( t, vUv + vec2( -.5, -.5 ) * px ).rgb, b = texture2D( t, vUv + vec2( .5, -.5 ) * px ).rgb, c = texture2D( t, vUv + vec2( -.5, .5 ) * px ).rgb, d = texture2D( t, vUv + vec2( .5, .5 ) * px ).rgb;
        float lm = L( m ), la = L( a ), lb = L( b ), lc = L( c ), ld = L( d ), lo = min( lm, min( min( la, lb ), min( lc, ld ) ) ), hi = max( lm, max( max( la, lb ), max( lc, ld ) ) );
        vec2 g = vec2( - ( ( la + lb ) - ( lc + ld ) ), ( la + lc ) - ( lb + ld ) ); float r = max( ( la + lb + lc + ld ) * .03, .008 ); g = clamp( g / ( min( abs( g.x ), abs( g.y ) ) + r ), -7., 7. ) * px;
        vec3 A = .5 * ( texture2D( t, vUv - g / 6. ).rgb + texture2D( t, vUv + g / 6. ).rgb ), B = A * .5 + .25 * ( texture2D( t, vUv - g * .5 ).rgb + texture2D( t, vUv + g * .5 ).rgb ); float lB = L( B );
        vec3 o = lB < lo || lB > hi ? A : B; if( hi - lo < .04 ) o = m + ( m - ( a + b + c + d ) * .25 ) * .5; gl_FragColor = vec4( o, 1. ); }`,{t:ne(null),px:ne(new gt)})}resize(t,e,n){t=Math.max(16,t|0),e=Math.max(16,e|0),this.w=t,this.h=e;for(let a of["main","f1","f2","ldr","b0","b1","b2","b3","u2","u1","u0"])this[a]&&this[a].dispose();let s=(a,o,c={})=>new Je(Math.max(2,a|0),Math.max(2,o|0),{type:ke,depthBuffer:!1,...c}),r=new Er(t,e,Xi);this.main=s(t,e,{depthBuffer:!0,depthTexture:r,samples:n}),this.f1=s(t/2,e/2),this.f2=s(t/2,e/2),this.ldr=s(t,e,{type:ii}),this.b0=s(t/4,e/4),this.b1=s(t/8,e/8),this.b2=s(t/16,e/16),this.b3=s(t/32,e/32),this.u2=s(t/16,e/16),this.u1=s(t/8,e/8),this.u0=s(t/4,e/4),this.first=!0}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n,s){let r=this.fx.uniforms,a=this.comp.uniforms,o=this.on,c=t.projectionMatrix.elements;this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.first&&(this.prev.copy(this.vp),this.first=!1),r.iVP.value.copy(this.vp).invert(),r.tD.value=this.main.depthTexture,r.cam.value.copy(t.position),r.sunD.value.copy(s.sunD),r.P.value.set(t.near,t.far,1/c[0],1/c[5]),r.px.value.set(2/this.w,2/this.h),r.time.value=s.time,r.uAO.value=o.ao,r.uVol.value=o.vol;let l=e.shadow.map;if(r.hasS.value=l&&e.castShadow?1:0,l&&(r.tS.value=l.texture),r.sM.value.copy(e.shadow.matrix),r.lampI.value=s.lampI,r.lp.value.copy(s.lp),r.ld.value.copy(s.ld),this.pass(this.fx,this.f1),this.blur.uniforms.t.value=this.f1.texture,this.blur.uniforms.px.value.set(2/this.w,2/this.h),this.pass(this.blur,this.f2),o.bloom){let h=(f,d,p,v)=>{let m=this.down.uniforms;m.t.value=f.texture,m.px.value.set(1/f.width,1/f.height),m.th.value=v,this.pass(this.down,d)};h(this.main,this.b0,0,1.1/n.exp),h(this.b0,this.b1),h(this.b1,this.b2),h(this.b2,this.b3);let u=(f,d,p)=>{let v=this.up.uniforms;v.t.value=f.texture,v.t2.value=d.texture,v.px.value.set(1/f.width,1/f.height),this.pass(this.up,p)};u(this.b3,this.b2,this.u2),u(this.u2,this.b1,this.u1),u(this.u1,this.b0,this.u0)}a.tC.value=this.main.texture,a.tF.value=this.f2.texture,a.tB.value=this.u0.texture,a.tD.value=this.main.depthTexture,a.iVP.value.copy(r.iVP.value),a.pVP.value.copy(this.prev),a.sunC.value.fromArray(n.sun).multiplyScalar(n.sunI),a.vol.value=o.vol?n.vol:0,a.ex.value=n.exp,a.lift.value.fromArray(n.grade.lift),a.gam.value.fromArray(n.grade.gamma),a.gain.value.fromArray(n.grade.gain),a.sat.value=n.grade.sat,a.con.value=n.grade.con,a.uBlur.value=o.blur,a.uGrade.value=o.grade,a.bl.value=o.bloom?.16:0,a.str.value=Math.min(1.6,.017/Math.max(s.dt,.006)),a.hurt.value=s.speed*.5,this.pass(this.comp,this.ldr),this.aa.uniforms.t.value=this.ldr.texture,this.aa.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.aa,null),this.prev.copy(this.vp)}};var zd=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Pt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new te(n,3)),i},Ii=(i,t,e,n,s,r=12)=>zd(new Qt(i,t,e,r).translate(0,n,0),s),Gy={lamp:{need:6,slow:.1,h:7,c:[[0,0,0],[0,7,0],[0,7,2.4],[0,3.5,0]],hard:.55,metal:1},light:{need:6,slow:.1,h:5.4,c:[[0,0,0],[0,5.4,0],[0,5,3.4],[0,2.7,.15]],hard:.55,metal:1},sign:{need:3,slow:.04,h:1.95,c:[[-.8,0,0],[.8,0,0],[-.85,1.95,0],[.85,1.95,0]],hard:.3,metal:1},hydrant:{need:4,slow:.07,h:.78,c:[[.13,0,.13],[-.13,0,-.13],[0,.75,0],[.2,.42,0]],hard:.4,metal:1,jet:14},bench:{need:2.5,slow:.06,h:.95,c:[[-.8,0,.25],[.8,0,.25],[-.8,0,-.25],[.8,0,-.25],[-.8,.9,.35],[.8,.9,.35]],hard:.3},bin:{need:1.5,slow:.02,h:1,c:[[.28,0,0],[-.28,0,0],[0,0,.28],[0,0,-.28],[.28,1,0],[-.28,1,0],[0,1,.28],[0,1,-.28]],hard:.12,metal:1},cone:{need:.4,slow:.004,h:.7,c:[[.2,0,.2],[-.2,0,.2],[.2,0,-.2],[-.2,0,-.2],[0,.7,0]],hard:0},pole:{need:.8,slow:.008,h:1.9,c:[[0,0,0],[0,1.9,0]],hard:0},gate:{need:.6,slow:.01,h:1.7,c:[[0,0,0],[0,1.7,0]],hard:0}},Ji=()=>new U,Fr=()=>new Ht,en=Ji(),Nd=Ji(),_s=Ji(),Ca=Ji(),du=Ji(),pu=new Te,Wy=new U(1,1,1),zr=Fr(),Xy=Fr().makeScale(0,0,0),Sc={},Tc=class{constructor(t,e,n,s,r,a){this.w=e,this.fx=a,this.live=[],this.down=new Set,this.gates=r,e.extra=[],e.smash=(m,x,y,_)=>this.smash(m.b,x,y,_);let o=(m,x,y,_)=>{m.b=this.make(x,m.x,m.z,m.y,y,_)};for(let m of e.trees)m.lamp!==void 0?o(m,"lamp",[[n.poles,m.lamp],[n.heads,m.lamp],[n.pools,m.lamp,1]]):m.sign!==void 0&&o(m,"sign",s.signs.map(x=>[x,m.sign]));let c=(m,x,y,_,M,w)=>{let E={x:m,z:x,y,s:1,rot:0,type:9,r:_,q:0};o(E,M,w),e.buckets[Math.floor((m+Nt)/64)+Math.floor((x+Nt)/64)*e.BN].push(e.trees.length),e.trees.push(E)};s.tl.forEach((m,x)=>c(m[0],m[2],m[1],.14,"light",[[s.lights,x],[s.bulb,x*3],[s.bulb,x*3+1],[s.bulb,x*3+2]])),s.hy.forEach((m,x)=>c(m[0],m[2],m[1],.16,"hydrant",[[s.hydrants,x]])),s.be.forEach((m,x)=>c(m[0],m[2],m[1],.55,"bench",[[s.benches,x]]));let l=ri({vertexColors:!0,roughness:.6}),h=(m,x,y,_)=>{let M=new be(m,l,x.length);return x.forEach((w,E)=>M.setMatrixAt(E,zr.makeRotationY(w[3]||0).setPosition(w[0],w[1],w[2]))),M.castShadow=M.receiveShadow=!0,M.computeBoundingSphere(),t.add(M),x.forEach((w,E)=>c(w[0],w[2],w[1],_,y,[[M,E]])),M};h(de([Ii(.27,.23,.9,.45,3099196),Ii(.3,.3,.06,.9,1780259),Ii(.12,.29,.1,.98,15331317),...[.2,.45,.7].map(m=>Ii(.285,.28,.03,m,1780259))]),s.be.map(m=>[m[0]+1.6,m[1],m[2],0]),"bin",.28);let u=[],f=e.paths.city;for(let m=0;m<f.n;m++)if(Math.abs(f.curv[m])>.02&&m%1===0){let x=f.curv[m]>0?-1:1,y=f.p[m*2]+Math.cos(f.yaw[m])*5.6*x,_=f.p[m*2+1]-Math.sin(f.yaw[m])*5.6*x;!e.inBuilding(y,_,1.5)&&!u.some(M=>Math.hypot(M[0]-y,M[2]-_)<2.6)&&u.push([y,e.ground(y,_,Sc).h,_,m])}h(de([zd(new ee(.42,.04,.42).translate(0,.02,0),1710620),Ii(.11,.16,.26,.17,15746831,16),Ii(.075,.11,.16,.38,15922421,16),Ii(.025,.075,.24,.58,15746831,16)]),u,"cone",.18);let d=[],p={};for(let m of["loop","forest","link"]){let x=e.paths[m];for(let y=20;y<x.len-20;y+=30)for(let _ of[-7.2,7.2]){x.at(y,p);let M=p.x+Math.cos(p.yaw)*_,w=p.z-Math.sin(p.yaw)*_,E=e.roadAt(M,w),S=e.tunnel;Ai(M,w)<6||!E||E.d<6.7||E.road===0&&E.k>S.a-2&&E.k<S.b+2||e.ground(M,w,Sc).surf<2&&d.push([M,Sc.h,w,0])}}h(de([Ii(.03,.035,1.3,.65,14832143,6),Ii(.034,.034,.22,1.41,16185594,6),Ii(.026,.03,.38,1.71,14832143,6)]),d,"pole",.05),this.count={cones:u.length,poles:d.length};let v=60;this.sp=new be(new ee(.03,.03,.16),new ge({color:new Pt(9,4.2,1)}),v),this.sp.frustumCulled=!1,this.sp.count=0,t.add(this.sp),this.s=[],this.sm=v}make(t,e,n,s,r){let a=Gy[t],o={kind:t,k:a,need:a.need,slow:a.slow,x:e,z:n,y:s,on:!0,base:null,parts:r.map(([c,l,h])=>({m:c,i:l,flat:h,a:Fr()}))};return o.parts.forEach(c=>c.m.getMatrixAt(c.i,c.a)),o.base=Fr().copy(o.parts[0].a),o.inv=Fr().copy(o.base).invert(),o}setGates(t){this.w.extra=[];let e=Ji();for(let n=0;n<t;n++){this.gates.getMatrixAt(n,zr),e.setFromMatrixPosition(zr);let s=this.make("gate",e.x,e.z,e.y,[[this.gates,n]]);this.w.extra.push({x:e.x,z:e.z,y:e.y,s:1,type:9,r:.13,b:s})}}smash(t,e,n,s){let r=t.k,a=Math.hypot(e.vx,e.vz)||1,o=r.h;t.on=!1,this.down.add(t);let c=e.vx/a,l=e.vz/a,h=Math.min(a,46)*(r.h>4?.62:.95),u=c*.8-n*.35,f=l*.8-s*.35,d=t.body={p:Ji(),q:new Te,v:Ji(),w:Ji(),t:0,still:0,h:o};t.base.decompose(d.p,d.q,en),d.sc=en.clone(),d.p.y+=o/2,d.v.set(u*h,.8+Math.min(4.5,a*(o<1.2?.16:.07)),f*h);let p=Math.min(o>4?3.4:14,a*Math.max(.25,o/2-.45)*3/(o*o+.6));d.w.set(-l*p,(Math.random()-.5)*p*.7,c*p),o<1.2&&d.w.multiplyScalar(-1),d.I=o*o/12+.05,this.live.push(t);for(let y of t.parts)y.flat&&(y.m.setMatrixAt(y.i,Xy),y.m.instanceMatrix.needsUpdate=!0);let v=this.fx,m=Math.hypot(t.x-v.eye().x,t.z-v.eye().z),x=j(1-m/90);if(x>0){v.sound.knock(x*j(.25+r.hard+a/60),r.metal),r.metal&&r.hard>.25&&this.spark(t.x,t.y+.5,t.z,e.vx,e.vz,Math.round(6+a*.4));for(let y=0;y<7;y++)v.spray.emit(t.x,t.y+.3,t.z,c*a*.4+(Math.random()-.5)*4,1.5+Math.random()*2,l*a*.4+(Math.random()-.5)*4,.35,.5,.8)}}spark(t,e,n,s,r,a){for(let o=0;o<a&&this.s.length<this.sm;o++)this.s.push([t,e,n,s*.5+(Math.random()-.5)*9,1+Math.random()*6,r*.5+(Math.random()-.5)*9,.3+Math.random()*.6])}step(t,e){let n=t.body,s=t.k,r=n.h/2;n.t+=e,n.v.y-=9.81*e,n.p.addScaledVector(n.v,e);let a=n.w.length();a>1e-4&&n.q.premultiply(pu.setFromAxisAngle(en.copy(n.w).divideScalar(a),a*e)).normalize();let o=0;for(let c of s.c){en.set(c[0],c[1]-r,c[2]).applyQuaternion(n.q);let l=this.w.ground(n.p.x+en.x,n.p.z+en.z,Sc).h,h=l+.04-(n.p.y+en.y);if(!(h<=0)&&(o++,n.p.y+=h*.6,_s.copy(n.w).cross(en).add(n.v),_s.y<0)){let u=en.x*en.x+en.z*en.z,f=-(1+(_s.y<-1.2?.28:0))*_s.y/(1+u/n.I);Ca.set(0,f,0);let d=Math.hypot(_s.x,_s.z);if(d>.001){let p=Math.min(.55*f,d/(1+en.y*en.y/n.I))/d;Ca.x=-_s.x*p,Ca.z=-_s.z*p}if(n.v.add(Ca),n.w.addScaledVector(Nd.copy(en).cross(Ca),1/n.I),f>1.6&&s.metal&&n.t>.15&&n.t-(n.clank||0)>.18){n.clank=n.t;let p=this.fx.eye(),v=j(1-Math.hypot(n.p.x-p.x,n.p.z-p.z)/70);v>0&&(this.fx.sound.knock(v*Math.min(.5,f*.08),1),this.spark(n.p.x+en.x,l+.05,n.p.z+en.z,n.v.x,n.v.z,3))}}}return this.w.hit(n.p.x,n.p.z,.25,(c,l,h,u,f)=>{if(c.type!==8)return;let d=l/u,p=h/u,v=n.v.x*d+n.v.z*p;n.p.x+=d*(f-u),n.p.z+=p*(f-u),v<0&&(n.v.x-=d*v*1.4,n.v.z-=p*v*1.4)}),o&&(n.v.multiplyScalar(Math.exp(-.9*e)),n.w.multiplyScalar(Math.exp(-2.2*e))),n.still=o&&n.v.lengthSq()<.12&&n.w.lengthSq()<.16?n.still+e:0,n.still<.35&&n.t<14}draw(t){let e=t.body;du.set(0,-e.h/2,0).applyQuaternion(e.q).add(e.p),zr.compose(du,e.q,e.sc).multiply(t.inv);for(let n of t.parts)n.flat||(n.m.setMatrixAt(n.i,qy.multiplyMatrices(zr,n.a)),n.m.instanceMatrix.needsUpdate=!0)}restore(t){t.on=!0,t.body=null,this.down.delete(t);for(let e of t.parts)e.m.setMatrixAt(e.i,e.a),e.m.instanceMatrix.needsUpdate=!0}reset(){for(let t of[...this.down])this.restore(t);this.live.length=0,this.s.length=0,this.sp.count=0}update(t,e,n){if(t){let r=Math.min(6,Math.ceil(t/.017));this.live=this.live.filter(a=>{let o=!0;for(let c=0;c<r&&o;c++)o=this.step(a,t/r);return this.draw(a),o})}if(this.down.size)for(let r of this.down){let a=Math.hypot(r.x-e,r.z-n);if(a>420&&r.kind!=="gate")this.live=this.live.filter(o=>o!==r),this.restore(r);else if(r.k.jet&&t&&r.body&&a<130&&(r.jet=r.body.t<.1?0:(r.jet||0)+t,r.jet<r.k.jet)){let o=j((r.k.jet-r.jet)/2);for(let c=0;c<5;c++)this.fx.spray.emit(r.x+(Math.random()-.5)*.15,r.y+.2,r.z+(Math.random()-.5)*.15,(Math.random()-.5)*1.6,(8+Math.random()*3)*o,(Math.random()-.5)*1.6,.32,.55,1.5)}}let s=0;(this.s.length||this.sp.count)&&(this.s=this.s.filter(r=>(r[6]-=t,r[4]-=12*t,r[0]+=r[3]*t,r[1]+=r[4]*t,r[2]+=r[5]*t,r[6]<=0?!1:(en.set(r[3],r[4],r[5]).normalize(),pu.setFromUnitVectors(Nd.set(0,0,1),en),this.sp.setMatrixAt(s++,zr.compose(du.set(r[0],r[1],r[2]),pu,Wy)),!0))),this.sp.count=s,this.sp.instanceMatrix.needsUpdate=!0)}},qy=Fr();var un=li.x,fn=li.z,qe=68,Ia=i=>Math.atan2(Math.sin(i),Math.cos(i)),Pa=U,Yy=(i,t)=>Math.sin(i*.11+1.3)+Math.sin(t*.13)+Math.sin((i+t)*.07+2),mu=class{constructor(){this.arena=!0,this.boxes=[],this.barrels=[],this.ramps=[];let t=(e,n,s,r,a,o)=>this.boxes.push({x0:e-s/2,x1:e+s/2,z0:n-r/2,z1:n+r/2,x:e,z:n,w:s,d:r,h:a,kind:o});t(-27,14,2.5,12.2,2.6,0),t(-21,24,12.2,2.5,2.6,0),t(29,19,12.2,2.5,2.6,0),t(30,-23,2.5,12.2,2.6,0),t(-19,-29,12.2,2.5,2.6,0);for(let[e,n]of[[0,34],[0,-36],[47,0],[-46,-6]])t(e,n,e?1:7,e?7:1,1.05,1);for(let[e,n,s]of[[-8,47,Math.PI/2],[10,-50,-Math.PI/2],[49,24,Math.PI],[-50,-24,0],[-6,0,-Math.PI/2]])this.ramps.push({x:e,z:n,yaw:s,y:0,w:6,L:11,h:1.9});for(let[e,n]of[[-31,21],[-24,29],[36,15],[34,-31],[-13,-26],[4,37],[43,5],[-42,-12],[-4,-39],[22,-42]])this.barrels.push({x:e+un,z:n+fn,live:!0,t:0})}raw(){return 0}ground(t,e,n){t-=un,e-=fn;let s=0,r=Yy(t,e)>1.55?1:0,a=Hn(t+un,e+fn);a>0&&(s=-.27*fe(0,3,a),a>.7&&(r=3));for(let o of this.ramps){let c=t-o.x,l=e-o.z;if(c*c+l*l>60)continue;let h=Math.sin(o.yaw),u=Math.cos(o.yaw),f=c*h+l*u,d=c*u-l*h;Math.abs(d)<o.w/2&&Math.abs(f)<o.L/2&&(s=Math.max(s,(f+o.L/2)/o.L*o.h),r=0)}return n.h=s,n.surf=r,n.rd=99,n}inBuilding(t,e,n){if(t-=un,e-=fn,Math.hypot(t,e)>qe-n)return!0;for(let s of this.boxes)if(!s.kind&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;return!1}blocked(t,e,n){if(t-=un,e-=fn,Math.hypot(t,e)>qe-n-.5)return!0;for(let s of this.boxes)if(t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;for(let s of this.barrels)if(s.live&&Math.hypot(s.x-un-t,s.z-fn-e)<n+.4)return!0;return!1}hit(t,e,n,s){let r=t-un,a=e-fn,o=Math.hypot(r,a);o>qe-n&&s({type:8,y:0,s:1},-r/o,-a/o,1,1+o-qe+n);for(let c of this.boxes){let l=j(r,c.x0,c.x1),h=j(a,c.z0,c.z1),u=r-l,f=a-h,d=Math.hypot(u,f);if(d<1e-4){let p=[r-c.x0,c.x1-r,a-c.z0,c.z1-a],v=p.indexOf(Math.min(...p));s({type:8,y:c.h-6,s:1},[-1,1,0,0][v],[0,0,-1,1][v],1,1+n+p[v])}else d<n&&s({type:8,y:c.h-6,s:1},u,f,d,n)}for(let c of this.barrels)if(c.live){let l=t-c.x,h=e-c.z;Math.hypot(l,h)<n+.42&&(c.bang=!0)}}ray(t,e,n,s,r){t-=un,e-=fn;let a=t*n+e*s,o=t*t+e*e-qe*qe,c=Math.min(r,-a+Math.sqrt(Math.max(0,a*a-o)));for(let l of this.boxes){if(l.kind)continue;let h=[(l.x0-t)/(n||1e-9),(l.x1-t)/(n||1e-9)],u=[(l.z0-e)/(s||1e-9),(l.z1-e)/(s||1e-9)],f=Math.max(Math.min(...h),Math.min(...u)),d=Math.min(Math.max(...h),Math.max(...u));f<d&&f>0&&f<c&&(c=f)}return c}},ji=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Pt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new te(n,3)),i},En=(i,t,e,n,s,r,a)=>ji(new ee(i,t,e).translate(n,s,r),a);function $y(i,t,e){let n=new Fe,s=Ze(15),r=new Ht,a=new Te,o=new Pa(0,1,0),c=new Pt;n.position.set(un,0,fn),i.add(n);let l=(X,ft,Tt=!0)=>{let K=new Xt(X,ft);return K.castShadow=Tt,K.receiveShadow=!0,n.add(K),K},h=ri({vertexColors:!0,roughness:.75,side:me}),u=(X,ft,Tt,K=!0)=>{let at=new be(X,ft,Tt.length);return Tt.forEach((bt,yt)=>{at.setMatrixAt(yt,r.compose(new Pa(bt[0],bt[1],bt[2]),a.setFromAxisAngle(o,bt[3]||0),new Pa(1,1,1).multiplyScalar(bt[4]||1))),bt[5]!==void 0&&at.setColorAt(yt,c.set(bt[5]))}),at.castShadow=K,at.receiveShadow=!0,at.computeBoundingSphere(),n.add(at),at},f=e.asphalt||e.road,d=Ie(new ce({color:16777215}),X=>{X.uniforms.tA={value:f.map},X.uniforms.tP={value:f.pack},X.uniforms.tS={value:e.snow.pack},X.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),X.fragmentShader=`uniform sampler2D tA, tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR, gW, gO; vec3 gN;
${ac}
${Ra}
`+X.fragmentShader.replace("#include <map_fragment>",`
        vec2 p = vW.xz - vec2( ${un.toFixed(1)}, ${fn.toFixed(1)} ); float D = length( p ), dist = length( cameraPosition - vW );
        vec4 a = texture2D( tP, p * .22 ), n1 = texture2D( tS, p * .013 ), n2 = texture2D( tS, p.yx * .06 );
        vec3 base = texture2D( tA, p * .22 ).rgb * 1.5 * ( .72 + .5 * n1.x );
        float sn = smoothstep( 1.3, 1.75, sin( p.x * .11 + 1.3 ) + sin( p.y * .13 ) + sin( ( p.x + p.y ) * .07 + 2. ) + ( n2.x - .5 ) * 1.6 + ( n1.y - .5 ) );
        float ring = smoothstep( .22, .16, abs( D - 13. ) ) + smoothstep( .4, .32, abs( D - 57. ) ) * step( .5, fract( atan( p.y, p.x ) * 12.7324 ) ), haz = step( 64.5, D ) * step( .5, fract( ( atan( p.y, p.x ) * 57.3 + D * .8 ) * .25 ) );
        base = mix( base, vec3( .62, .6, .55 ), clamp( ring, 0., 1. ) * ( .5 + .4 * n2.y ) ); base = mix( base, mix( vec3( .05 ), vec3( .75, .48, .04 ), haz ), step( 64.5, D ) * .8 );
        float wet = smoothstep( .5, .62, n1.x * .6 + n2.y * .4 ) * ( 1. - sn ); base *= 1. - wet * .45;
        gR = mix( mix( a.z, .07, wet * .9 ), .85, sn ); gO = mix( a.w, 1., wet * .5 ); vec2 nn = ( a.xy - .5 ) * mix( 1.1, .1, wet ) * ( 1. - sn ) + ( n2.xy - .5 ) * sn; nn *= smoothstep( 90., 10., dist ); gN = normalize( vec3( nn.x * uNrm, 1., nn.y * uNrm ) );
        base = mix( base, vec3( .82, .87, .93 ), sn ); gW = wet;
        float pd = poolD( vW.xz ), w = smoothstep( 0., .3, pd ); if( pd > -1. ){ vec2 g = ripple( vW.xz, dist ); base = mix( mix( base, base * .45, smoothstep( -1., 0., pd ) ), vec3( .008, .026, .032 ) + vec3( .5 ) * smoothstep( .35, 1.1, length( g ) ), w ); gR = mix( gR, .03, w ); gW = mix( gW, 1., w ); gN = normalize( mix( gN, vec3( - g.x, 1., - g.y ), w ) ); }
        diffuseColor.rgb = base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gR, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gO; if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. ); vec3 rc = textureLod( tRefl, vR.xy / vR.w + gN.xz * .1, gR * 5. ).rgb; reflectedLight.indirectSpecular = rc * min( fr * 1.3 + .04, 1. ) * mix( .22, 1., gW ); }")},"arenafloor"),p=l(new Ce(qe*2+90,qe*2+90).rotateX(-Math.PI/2),d,!1),v=document.createElement("canvas");v.width=2048,v.height=128;let m=v.getContext("2d");m.fillStyle="#1b2027",m.fillRect(0,0,2048,128),m.font="700 84px Bahnschrift, Arial Narrow, sans-serif",m.textBaseline="middle",["FROSTLINE DEMOLITION","VARG TYRES","KESTREL","HALDEN STEEL"].forEach((X,ft)=>{let Tt=[0,960,1430,1430][ft];ft!==3&&(m.fillStyle=["#ff5a1f","#e9f0f5","#1c4fa8"][ft],m.fillRect(Tt,0,[960,470,618][ft],128),m.fillStyle=ft===1?"#10151b":"#fff",m.fillText(X,Tt+34,68))}),m.fillStyle="rgba(0,0,0,.35)";for(let X=0;X<500;X++)m.fillRect(s()*2048,128-s()*s()*90,1+s()*22,1+s()*3);let x=new gn(v);x.colorSpace=Se,x.wrapS=mn,x.repeat.set(-12,1),x.anisotropy=8,l(new Qt(qe+.35,qe+.35,2.7,96,1,!0).translate(0,1.35,0),ri({map:x,roughness:.6,side:me})),l(ji(new Ye(qe+.35,.16,6,96).rotateX(Math.PI/2).translate(0,2.75,0),8818068),h);let y=[],_=ji(new Ye(.36,.16,7,14).rotateX(Math.PI/2),16777215);for(let X=0;X<40;X++){let ft=X/40*6.283;if(X%4!==3)for(let Tt=-1;Tt<=1;Tt++)for(let K=0;K<3;K++)y.push([Math.cos(ft+Tt*.0135)*(qe+.05),.16+K*.3,Math.sin(ft+Tt*.0135)*(qe+.05),0,1,K===1?12072218:1382170])}u(_,h,y);let M=[];for(let X=0;X<48;X++){let ft=X/48*6.283;M.push([Math.cos(ft)*(qe+.6),0,Math.sin(ft)*(qe+.6),-ft])}u(de([En(.1,5.6,.1,0,2.8,0,5857642),En(.06,.05,8.98,0,3.6,0,8094603),En(.06,.05,8.98,0,4.5,0,8094603),En(.06,.05,8.98,0,5.5,0,8094603)]),h,M);let w=28,E=[];for(let X=0;X<9;X++)E.push(En(1.45,.5+X*.85,(qe+3+X*1.4)*6.283/w*.97,X*1.4,(.5+X*.85)/2+1.2,0,X%2?4936282:3949387));E.push(En(.4,6,14,13.4,7.6,0,2764855),En(11,.25,16.5,7.6,14.6,0,14673645));for(let X of[-6,6])E.push(En(.35,13,.35,13.2,8,X,5857642));let S=[],A=[];for(let X=0;X<w;X++){let ft=(X+.5)/w*6.283;S.push([Math.cos(ft)*(qe+3),0,Math.sin(ft)*(qe+3),-ft]);for(let Tt=0;Tt<9;Tt++)for(let K=0;K<11;K++)if(s()<.62){let at=ft+((K+.5)/11-.5)*(6.283/w)*.93,bt=qe+3+Tt*1.4;A.push([Math.cos(at)*bt,1.7+Tt*.85,Math.sin(at)*bt,-at-Math.PI/2,.9+s()*.25,[13121309,2774934,15330800,2369581,14129700,2845261,8018586][Math.floor(s()*7)]])}}u(de(E),h,S);let T=Ie(new ce({vertexColors:!0,roughness:.9}),X=>{X.vertexShader=`uniform float uTime;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 { float k = fract( sin( dot( instanceMatrix[ 3 ].xz, vec2( 12.99, 78.2 ) ) ) * 437.5 ); transformed.y += step( .45, k ) * abs( sin( uTime * ( 3. + k * 3. ) + k * 40. ) ) * .3; }`)},"crowd");u(de([En(.44,.75,.26,0,.4,0,16777215),En(.23,.25,.23,0,.92,0,13212284)]),T,A,!1);let b=[],R=[En(.7,27,.7,0,13.5,0,5068125),En(.4,3.2,6.4,-.3,27,0,2304045)];for(let X=0;X<6;X++){let ft=X/6*6.283+.5;b.push([Math.cos(ft)*(qe+18),0,Math.sin(ft)*(qe+18),-ft])}u(de(R),h,b);let D=[];for(let X=0;X<3;X++)for(let ft=0;ft<6;ft++)D.push(new ee(.08,.7,.8).translate(-.56,26+X,-2.5+ft));let N=new ge({color:new Pt(9,9.6,11)});u(de(D),N,b,!1);let B=(()=>{let X=[En(12,2.5,2.3,0,1.3,0,16777215)];for(let ft=0;ft<40;ft++)for(let Tt of[-1,1])X.push(En(.15,2.2,.08,-5.85+ft*.3,1.3,Tt*1.18,15132390));for(let ft of[-6,6])for(let Tt of[-1.15,1.15])X.push(En(.2,2.6,.2,ft,1.3,Tt,12105912));return X.push(En(12.1,.06,2.4,0,2.6,0,16053492)),de(X)})();u(B,h,t.boxes.filter(X=>!X.kind).map((X,ft)=>[X.x,0,X.z,X.w>X.d?0:Math.PI/2,1,[11024158,3104646,4156234,12159530,7173243][ft%5]]));let G=new ms([[-.5,0],[.5,0],[.42,.2],[.16,.42],[.11,1.05],[-.11,1.05],[-.16,.42],[-.42,.2]].map(X=>new gt(...X)));u(ji(new Us(G,{depth:7,bevelEnabled:!1}).translate(0,0,-3.5),11120307),h,t.boxes.filter(X=>X.kind).map(X=>[X.x,0,X.z,X.w>X.d?Math.PI/2:0]));let H=new ms([new gt(-5.5,0),new gt(5.5,0),new gt(5.5,1.9)]),$=[ji(new Us(H,{depth:6,bevelEnabled:!1}).translate(0,0,-3).rotateY(-Math.PI/2),5001817)],V=Math.atan(1.9/11);for(let X=0;X<5;X++){let ft=-4.4+X*2.2,Tt=new ee(5.8,.03,.7).rotateX(-V).translate(0,(ft+5.5)/11*1.9+.015,ft);$.push(ji(Tt,14852636))}u(de($),h,t.ramps.map(X=>[X.x,0,X.z,X.yaw]));let ht=de([ji(new Qt(.36,.36,1.05,18).translate(0,.53,0),12595226),...[.06,.36,.7,1].map(X=>ji(new Ye(.365,.022,5,20).rotateX(Math.PI/2).translate(0,X,0),5904912)),ji(new Qt(.37,.37,.18,18,1,!0).translate(0,.53,0),15254058)]),nt=u(ht,h,t.barrels.map(X=>[X.x-un,0,X.z-fn]));return nt.frustumCulled=!1,n.visible=!1,{G:n,floor:p,barrels:nt,vc:h,crowd:A.length}}var kr={gun:{name:"Minigun",ammo:140,color:16761370},rocket:{name:"Rockets",ammo:6,color:16730652},mine:{name:"Mines",ammo:4,color:11558143},fix:{name:"Repair",color:3661962}},Zy=["Anvil","Magpie","Grit","Tundra","Rook","Cinder","Sleet"],Ky=180,Ac=class{constructor(t){this.x=t,this.w=new mu,this.view=$y(t.scene,this.w,t.T);let e=this.view.G,n=t.T,s=h=>({value:new Pt(...h)});this.smoke=new ys(e,n.puff,300),this.smoke.m.uniforms.col=s([.045,.045,.05]),this.smoke.g=-1.6,this.fire=new ys(e,n.puff,420),this.fire.m.uniforms.col=s([7,2.3,.45]),this.fire.m.blending=hs,this.fire.g=-1,this.sparks=new ys(e,n.puff,260),this.sparks.m.uniforms.col=s([12,6.5,2]),this.sparks.m.blending=hs,this.sparks.g=9,e.updateMatrixWorld();for(let h of[this.smoke,this.fire,this.sparks])t.scene.add(h.o),h.o.visible=!1;let r=(h,u,f)=>{let d=new be(h,u,f);return d.frustumCulled=!1,d.count=0,d.visible=!1,t.scene.add(d),d},a=this.view.vc;this.tr=r(new ee(.05,.05,1).translate(0,0,.5),new ge({color:new Pt(9,5.5,1.4)}),48),this.mi=r(ou(),a,24),this.mn=r(cu(),a,32),this.sc=r(new Ce(1,1).rotateX(-Math.PI/2),new ge({map:n.blob,blending:us,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-5}),40),this.sc.renderOrder=53,this.extra=[this.smoke.o,this.fire.o,this.sparks.o,this.tr,this.mi,this.mn,this.sc];let o={gun:au().center().scale(1.9,1.9,1.9),rocket:ou().center().scale(2.3,2.3,2.3),mine:cu().scale(1.5,1.5,1.5),fix:Rd().scale(1.2,1.2,1.2)},c=["gun","rocket","mine","fix"],l=h=>new We({transparent:!0,depthWrite:!1,side:me,blending:hs,uniforms:{c:{value:new Pt(h)},t:t.U.uTime},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float t; void main(){ float k = pow( 1. - u.y, 1.8 ) * ( .7 + .3 * sin( u.x * 50.26 + t * 5. ) ); gl_FragColor = vec4( c * 2.4 * k, k ); }"});this.picks=[];for(let h=0;h<12;h++){let u=c[h%4===3?3:h%4],f=h/12*6.283+.13,d=h%2?53:33,p=[Math.cos(f)*d,Math.sin(f)*d],v=kr[u],m=new Fe,x=new Pt(v.color);for(;this.w.blocked(p[0]+un,p[1]+fn,2.6)||this.w.ramps.some(_=>Math.hypot(_.x-p[0],_.z-p[1])<8);){let _=Math.atan2(p[1],p[0])+.07,M=Math.hypot(...p);p[0]=Math.cos(_)*M,p[1]=Math.sin(_)*M}m.add(new Xt(new Ye(1.75,.09,10,56).rotateX(Math.PI/2).translate(0,.12,0),new ge({color:x.clone().multiplyScalar(4)})),new Xt(new Qt(1.75,1.75,1.7,48,1,!0).translate(0,.9,0),l(v.color)));let y=new Xt(o[u],ri({vertexColors:!0,roughness:.35,metalness:.3,emissive:x,emissiveIntensity:.55}));y.castShadow=!0,y.position.y=1.3,m.add(y),m.position.set(p[0]+un,0,p[1]+fn),m.visible=!1,t.scene.add(m),this.picks.push({k:u,g:m,ic:y,x:p[0]+un,z:p[1]+fn,t:0})}this.f=[],this.on=!1,this.M=new Ht,this.q=new Te,this.e=new Ge(0,0,0,"YXZ"),this.p=new Pa,this.s=new Pa,this.scars=0,this.hudT=0}show(t){this.on=t,this.view.G.visible=t;for(let e of this.extra)e.visible=t;for(let e of this.picks)e.g.visible=t}spawn(t){let e=t/8*6.283+.35;return[un+Math.cos(e)*60,fn+Math.sin(e)*60,-e-Math.PI/2]}start(t,e,n){let s=this.x;this.show(!0),this.left=Ky,this.shots=[],this.rockets=[],this.mines=[],this.over=!1,this.feed=[],this.firing=!1,this.count=3.2;for(let o of this.w.barrels)o.live=!0,o.bang=!1;this.barrelMx();for(let o of this.picks)o.t=0;this.sc.count=0,this.scars=0;let r=(o,c,l,h,u)=>({v:o,car:c,kit:$n[l],hp:$n[l].hp,ammo:{gun:0,rocket:0,mine:0},cur:null,cool:0,dead:0,kills:0,name:h,ai:u,ctl:{throttle:0,brake:0,steer:0,hand:!1},safe:2,aim:0,by:null,paint:c.M.paint.color.getHex(),acc:0,think:0,stuck:0,tgt:null,bite:0});this.me=r(t,e,n,"You",!1),this.f=[this.me],t.setSpec(this.spec(e.spec,$n[n])),t.reset(...this.spawn(0));let a=Object.keys($n);for(let o=0;o<7;o++){let c=s.CARS[(o+1)%s.CARS.length],l=a[o%3],h=s.makeCar(c,s.COLORS[(o*3+1)%8]);Ei(h,l),s.scene.add(h.root);let u=new s.Vehicle(this.spec(c,$n[l]),this.w);u.reset(...this.spawn(o+1)),this.f.push(r(u,h,l,Zy[o],!0))}}spec(t,e){return{...t,power:e.acc,mass:t.mass+e.mass,awd:Math.max(t.awd,.35),grip:t.grip*1.05}}stop(){for(let t of this.f)t.ai&&t.car.dispose();this.f=[],this.show(!1)}scale(t){for(let e of[this.smoke,this.fire,this.sparks])e.m.uniforms.h.value=t}hurt(t,e,n){if(!(t.dead||t.safe>0||this.over||e<=0)&&(t.hp-=e*(1-t.kit.armor)*(t.ai?1:.62),n&&n!==t&&(t.by=n),t.ai||(this.flash=1),t.hp<=0)){t.hp=0,t.dead=4;let s=n&&n!==t?n:t.by;s&&s.kills++,this.say(s?`${s.name} wrecked ${t.name==="You"?"you":t.name}`:`${t.name} wrecked`),this.boom(t.v.x,.7,t.v.z,null,.6),t.v.vy=6.5,t.v.y+=.15,t.v.r+=(Math.random()-.5)*5,t.car.M.paint.color.setHex(723724);for(let r of["head","tail"])t.car.M[r].emissiveIntensity=0;s===this.me?(this.x.flash("Wrecked",1),this.x.sound.beep(990,.25)):t===this.me&&this.x.flash("You are wrecked",2.5)}}say(t){this.feed.unshift([t,5]),this.feed.length=Math.min(4,this.feed.length)}boom(t,e,n,s,r=1){let a=this.x,o=Math.hypot(t-this.me.v.x,n-this.me.v.z),c=()=>Math.random()-.5;a.sound.boom&&a.sound.boom(j(1.2-o/90)),a.shake(j(1-o/32)*r);for(let u=0;u<22;u++)this.fire.emit(t+c()*1.5,e+c(),n+c()*1.5,c()*13,Math.random()*7,c()*13,1.1+Math.random()*1.3,.9,.35+Math.random()*.4);for(let u=0;u<16;u++)this.smoke.emit(t+c()*2,e+Math.random(),n+c()*2,c()*6,1.5+Math.random()*3,c()*6,1.6+Math.random()*1.6,.6,1.4+Math.random()*1.4);for(let u=0;u<26;u++)this.sparks.emit(t,e,n,c()*26,3+Math.random()*11,c()*26,.09,1,.5+Math.random()*.7);let l=this.scars++%40;this.sc.count=Math.min(40,this.scars);let h=4.5*r+1.5;this.sc.setMatrixAt(l,this.M.compose(this.p.set(t,.04,n),this.q.setFromEuler(this.e.set(0,Math.random()*6,0)),this.s.set(h,1,h))),this.sc.instanceMatrix.needsUpdate=!0;for(let u of this.f){let f=u.v.x-t,d=u.v.z-n,p=Math.hypot(f,d),v=8*r;if(p>v||u.dead)continue;let m=1-p/v,x=p>.1?f/p:1,y=p>.1?d/p:0;u.v.vx+=x*m*11*r,u.v.vz+=y*m*11*r,u.v.vy+=m*4.5*r,u.v.r+=(Math.random()-.5)*3*m,a.crumple(u.car,u.v.yaw,-x*1.1,-y*1.6,x,y,15*m,0),this.hurt(u,66*m*r,s)}for(let u of this.w.barrels)u.live&&Math.hypot(u.x-t,u.z-n)<6*r&&(u.bang=!0,u.by=s)}barrelMx(){this.w.barrels.forEach((t,e)=>this.view.barrels.setMatrixAt(e,this.M.makeScale(1,1,1).setPosition(t.x-un,t.live?0:-5,t.z-fn))),this.view.barrels.instanceMatrix.needsUpdate=!0}lock(t,e,n){let s=null,r=1e9;for(let a of this.f){if(a===t||a.dead)continue;let o=a.v.x-t.v.x,c=a.v.z-t.v.z,l=Math.hypot(o,c),h=Math.abs(Ia(Math.atan2(o,c)-t.v.yaw));if(l>n||h>e+1.2/l||this.w.ray(t.v.x,t.v.z,o/l,c/l,l)<l-.5)continue;let u=l*(.4+h);u<r&&(r=u,s=a)}return s}shoot(t){if(t.dead||!t.cur||t.cool>0||this.count>0)return;let e=t.v,n=t.lock,s=this.x,r=j(1-Math.hypot(e.x-this.me.v.x,e.z-this.me.v.z)/80),a=e.yaw+t.aim,o=Math.sin(a),c=Math.cos(a),l=e.y+t.car.spec.H+.3;if(t.cur==="gun"){t.cool=.075;let h=a+(Math.random()-.5)*(t.ai?.1:.035),u=Math.sin(h),f=Math.cos(h),d=this.w.ray(e.x,e.z,u,f,85),p=null;for(let y of this.f){if(y===t||y.dead)continue;let _=y.v.x-e.x,M=y.v.z-e.z,w=_*u+M*f;w>0&&w<d&&Math.abs(_*f-M*u)<1.25&&(d=w,p=y)}for(let y of this.w.barrels){let _=y.x-e.x,M=y.z-e.z,w=_*u+M*f;y.live&&w>0&&w<d&&Math.abs(_*f-M*u)<.5&&(d=w,p=null,y.hp=(y.hp??5)-1,y.hp<=0&&(y.bang=!0,y.by=t))}let v=e.x+u*d,m=e.z+f*d,x=p?p.v.y+.6:.8;this.shots.length<48&&this.shots.push([e.x+o*1.3,l,e.z+c*1.3,v,x,m,.055]);for(let y=0;y<3;y++)this.sparks.emit(v-u,x,m-f,-u*5+(Math.random()-.5)*7,2+Math.random()*3,-f*5+(Math.random()-.5)*7,.06,1,.3);this.fire.emit(e.x+o*1.35,l,e.z+c*1.35,e.vx+o*4,0,e.vz+c*4,.28,.9,.06),p&&(this.hurt(p,2.3,t),Math.random()<.22&&s.crumple(p.car,p.v.yaw,-u*.95,-f*1.4,u,f,3.2,0)),s.sound.shot&&s.sound.shot(r)}else if(t.cur==="rocket"){t.cool=.7,this.rockets.push({x:e.x+o*1.6,y:l,z:e.z+c*1.6,yaw:a,t:3,by:t,tgt:n}),s.sound.whoosh&&s.sound.whoosh(r);for(let h=0;h<6;h++)this.smoke.emit(e.x-o,l,e.z-c,-o*5,.5,-c*5,.6,.35,.8)}else t.cool=.6,this.mines.push({x:e.x-Math.sin(e.yaw)*3.2,z:e.z-Math.cos(e.yaw)*3.2,t:.7,by:t,life:45}),this.mines.length>32&&this.mines.shift();--t.ammo[t.cur]<=0&&(t.ammo[t.cur]=0,t.cur=["rocket","gun","mine"].find(h=>t.ammo[h]>0)||null)}swap(t=this.me){let e=["gun","rocket","mine"],n=e.indexOf(t.cur);for(let s=1;s<4;s++)if(t.ammo[e[(n+s)%3]]>0){t.cur=e[(n+s)%3];return}}think(t,e){let n=t.v,s=t.ctl;if(t.think-=e,t.dead||this.count>0){s.throttle=0,s.brake=0,s.hand=!0;return}if(s.hand=!1,t.think<=0||!t.goal||t.goal.v&&t.goal.v.dead||t.goal.k&&t.goal.t>0){t.think=2.5+Math.random()*2.5;let v=m=>this.picks.filter(x=>x.t<=0&&m(x.k)).sort((x,y)=>Math.hypot(x.x-n.x,x.z-n.z)-Math.hypot(y.x-n.x,y.z-n.z))[0];t.goal=t.hp<t.kit.hp*.35&&v(m=>m==="fix")||!t.cur&&v(m=>m!=="fix")||this.f.filter(m=>m!==t&&!m.dead).sort((m,x)=>Math.hypot(m.v.x-n.x,m.v.z-n.z)*(.6+Math.random())-Math.hypot(x.v.x-n.x,x.v.z-n.z)*(.6+Math.random()))[0]}let r=t.goal;if(!r)return;let a=r.v||r,o=r.v?.3:0,c=a.x+(a.vx||0)*o,l=a.z+(a.vz||0)*o,h=Math.hypot(c-n.x,l-n.z),u=Math.atan2(c-n.x,l-n.z),f=0;for(let v of[0,.3,-.3,.65,-.65,1.1,-1.1,1.7,-1.7]){f=v;let m=!0;for(let x of[3.5,6.5,5+n.speed*.75])if(x<h+2&&this.w.blocked(n.x+Math.sin(u+v)*x,n.z+Math.cos(u+v)*x,1.7)){m=!1;break}if(m)break}let d=Ia(u+f-n.yaw),p=j(24-Math.abs(d)*13,7,24);t.stuck=n.speed<1.3?t.stuck+e:Math.max(0,t.stuck-e*2),t.stuck>.9&&(t.rev=1.1),t.rev=Math.max(0,(t.rev||0)-e),t.rev&&(t.stuck=0),s.throttle=t.rev?0:n.speed<p?1:0,s.brake=t.rev?1:n.speed>p+5?.8:0,s.steer=j(d*2.4,-1,1)*(t.rev?-1:1),t.cur==="mine"?this.f.some(v=>v!==t&&!v.dead&&Math.hypot(v.v.x-n.x,v.v.z-n.z)<11&&Math.abs(Ia(Math.atan2(v.v.x-n.x,v.v.z-n.z)-n.yaw))>2.2)&&this.shoot(t):t.lock&&Math.random()<(t.cur==="gun"?.75:e*1.6)&&this.shoot(t)}collide(t,e){let n=t.v,s=e.v;if(Math.hypot(n.x-s.x,n.z-s.z)>6||Math.abs(n.y-s.y)>1.6)return;let r=Math.sin(n.yaw),a=Math.cos(n.yaw),o=Math.sin(s.yaw),c=Math.cos(s.yaw);for(let l of[1.35,-1.35])for(let h of[1.35,-1.35]){let u=n.x+r*l-s.x-o*h,f=n.z+a*l-s.z-c*h,d=Math.hypot(u,f)||.01;if(d>2)continue;let p=u/d,v=f/d,m=(2-d)/2;n.x+=p*m,n.z+=v*m,s.x-=p*m,s.z-=v*m;let x=n.vx,y=n.vz,_=-(x*p+y*v),M=s.vx*p+s.vz*v,w=n.impulse(p,v,l,-.35,r,a,s.vx,s.vz);if(s.impulse(-p,-v,h,-.35,o,c,x,y),w<2)continue;this.x.crumple(t.car,n.yaw,r*l-p*.95,a*l-v*.95,p,v,w,0),this.x.crumple(e.car,s.yaw,o*h+p*.95,c*h+v*.95,-p,-v,w,0);let E=(w-1.5)*1.7,S=j(.5+(_-M)/(2*w+.1));this.hurt(e,E*t.kit.ram*(.35+S*(l>0?1:.5)),t),this.hurt(t,E*e.kit.ram*(.35+(1-S)*(h>0?1:.5)),e);for(let A=0;A<Math.min(12,w);A++)this.sparks.emit(s.x+o*h+p,.6,s.z+c*h+v,(Math.random()-.5)*10,2+Math.random()*4,(Math.random()-.5)*10,.07,1,.45);this.x.sound.thump(j(w/14)*j(1-Math.hypot(n.x-this.me.v.x,n.z-this.me.v.z)/60))}}update(t,e,n){let s=this.x,r=this.f,a=this.me;if(this.count>0){let c=Math.ceil(this.count);this.count-=t;let l=Math.ceil(this.count);c!==l&&(s.flash(l>0?String(l):"Fight!",.9),s.sound.beep(l>0?440:880,.2))}else this.over||(this.left-=t);this.firing=e;for(let c of r){let l=c.v;c.cool-=t,c.safe-=t,c.lock=c.dead?null:this.lock(c,c.cur==="rocket"?.5:.42,75);let h=c.lock,u=h?j(Ia(Math.atan2(h.v.x+h.v.vx*.05-l.x,h.v.z+h.v.vz*.05-l.z)-l.yaw),-.6,.6):0;if(c.aim+=j(u-c.aim,-5*t,5*t),c.dead){if(c.dead-=t,Math.random()<t*26&&this.smoke.emit(l.x,l.y+.9,l.z,(Math.random()-.5)*1.5,2.4,(Math.random()-.5)*1.5,1.1,.5,1.8),Math.random()<t*30&&this.fire.emit(l.x+(Math.random()-.5)*1.3,l.y+.7,l.z+(Math.random()-.5)*2,0,1.6,0,.7,.7,.5),c.dead<=0){c.dead=0,c.hp=c.kit.hp,c.by=null,c.ammo={gun:0,rocket:0,mine:0},c.cur=null,c.safe=2,c.goal=null,c.car.repair(),c.car.M.paint.color.setHex(c.paint);let f=0,d=-1;for(let p=0;p<8;p++){let v=this.spawn(p),m=Math.min(...r.filter(x=>x!==c).map(x=>Math.hypot(x.v.x-v[0],x.v.z-v[1])));m>d&&(d=m,f=p)}l.reset(...this.spawn(f)),l.hits.length=0,c.ai||s.snap()}}else{c.hp<c.kit.hp*.4&&Math.random()<t*14&&this.smoke.emit(l.x+Math.sin(l.yaw)*1.3,l.y+.9,l.z+Math.cos(l.yaw)*1.3,l.vx*.3,1.6,l.vz*.3,.6,.4,1.2);for(let f of this.picks)if(f.t<=0&&Math.hypot(f.x-l.x,f.z-l.z)<2.7){if(f.k==="fix"&&c.hp>=c.kit.hp)continue;f.t=11,c.goal=null,f.k==="fix"?(c.hp=Math.min(c.kit.hp,c.hp+60),c.hp>c.kit.hp*.9&&c.car.repair()):(c.ammo[f.k]=Math.min(kr[f.k].ammo*2,c.ammo[f.k]+kr[f.k].ammo),c.cur=f.k),c.ai||(s.flash(kr[f.k].name,.9),s.sound.beep(740,.12))}}if(c.ai)for(this.think(c,t),c.acc=Math.min(c.acc+t,.1);c.acc>=1/120;)c.acc-=1/120,l.step(1/120,c.ctl);for(let f of l.hits)f[4]>6&&this.hurt(c,(f[4]-6)*1.4,null),c.ai&&s.crumple(c.car,l.yaw,...f);c.ai&&(l.hits.length=0,l.bump=l.landed=0)}for(let c=0;c<r.length;c++)for(let l=c+1;l<r.length;l++)this.collide(r[c],r[l]);e&&!this.over&&this.shoot(a);let o=!1;for(let c of this.w.barrels)c.bang&&c.live?(c.live=c.bang=!1,c.t=18,c.hp=5,o=!0,this.boom(c.x,.6,c.z,c.by||null,.85),c.by=null):!c.live&&(c.t-=t)<=0&&r.every(l=>Math.hypot(l.v.x-c.x,l.v.z-c.z)>6)&&(c.live=!0,c.bang=!1,o=!0);o&&this.barrelMx();for(let c of this.rockets){c.t-=t,c.tgt&&!c.tgt.dead&&(c.yaw+=j(Ia(Math.atan2(c.tgt.v.x-c.x,c.tgt.v.z-c.z)-c.yaw),-2*t,2*t)),c.y=ot(c.y,.8,Math.min(1,t*3));let l=Math.sin(c.yaw),h=Math.cos(c.yaw),u=3;for(let f=0;f<u&&c.t>0;f++)if(c.x+=l*52*t/u,c.z+=h*52*t/u,this.w.inBuilding(c.x,c.z,.2))c.t=-1,this.boom(c.x-l*.8,c.y,c.z-h*.8,c.by,.9);else for(let d of r)if(d!==c.by&&!d.dead&&Math.hypot(d.v.x-c.x,d.v.z-c.z)<1.7){c.t=-1,this.boom(c.x,c.y,c.z,c.by);break}c.t>0&&(this.smoke.emit(c.x-l*.6,c.y,c.z-h*.6,0,.3,0,.32,.4,.9),this.fire.emit(c.x-l*.5,c.y,c.z-h*.5,-l*6,0,-h*6,.3,.9,.1))}this.rockets=this.rockets.filter(c=>c.t>0);for(let c of this.mines)c.t-=t,c.life-=t,c.t<0&&r.some(l=>!l.dead&&Math.hypot(l.v.x-c.x,l.v.z-c.z)<2.3)&&(c.life=-1,this.boom(c.x,.3,c.z,c.by,.9));this.mines=this.mines.filter(c=>c.life>0);for(let c of this.picks){c.t-=t;let l=c.t<=0;c.g.visible=l,l&&(c.ic.rotation.y=n*1.8,c.ic.position.y=1.3+Math.sin(n*2.2+c.x)*.14)}for(let c of this.feed)c[1]-=t;if(this.feed=this.feed.filter(c=>c[1]>0),this.flash=Math.max(0,(this.flash||0)-t*3),this.left<=0&&!this.over){this.over=!0;let c=this.rank(),l=c.indexOf(a)+1;s.done(l,a.kills,c)}}rank(){return[...this.f].sort((t,e)=>e.kills-t.kills||e.hp-t.hp)}draw(t){for(let n of this.f){n.ai&&this.x.poseV(n.car,n.v);let s=n.car;s.gun.visible=n.cur==="gun"&&!n.dead,s.pod.visible=n.cur==="rocket"&&!n.dead,s.turret.rotation.y=n.aim,n.ai&&!n.dead&&(s.M.tail.emissiveIntensity=n.ctl.brake?5:.8,s.M.head.emissiveIntensity=4)}let e=0;this.shots=this.shots.filter(n=>(n[6]-=t)>-t);for(let n of this.shots){let s=n[3]-n[0],r=n[4]-n[1],a=n[5]-n[2],o=Math.hypot(s,r,a);this.tr.setMatrixAt(e++,this.M.compose(this.p.set(n[0],n[1],n[2]),this.q.setFromEuler(this.e.set(-Math.asin(r/o),Math.atan2(s,a),0)),this.s.set(1,1,o)))}this.tr.count=e,this.tr.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.rockets.slice(0,24))this.mi.setMatrixAt(e++,this.M.compose(this.p.set(n.x,n.y,n.z),this.q.setFromEuler(this.e.set(0,n.yaw,n.t*9)),this.s.set(1.2,1.2,1.2)));this.mi.count=e,this.mi.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.mines)this.mn.setMatrixAt(e++,this.M.makeTranslation(n.x,0,n.z));this.mn.count=e,this.mn.instanceMatrix.needsUpdate=!0,this.smoke.update(t),this.fire.update(t),this.sparks.update(t)}hud(t,e,n){let s=this.me,r=n("#marks");if(!r.children.length)for(let o=0;o<7;o++)r.insertAdjacentHTML("beforeend",'<div class="mk"><b></b><i><u></u></i></div>');if(this.f.slice(1).forEach((o,c)=>{let l=r.children[c],h=this.p.set(o.v.x,o.v.y+2.1,o.v.z),u=h.distanceTo(e.position);h.project(e);let f=!o.dead&&h.z<1&&Math.abs(h.x)<1.1&&u<90;l.style.display=f?"":"none",f&&(l.style.transform=`translate(${(h.x+1)/2*innerWidth}px,${(1-h.y)/2*innerHeight}px) translate(-50%,-100%)`,l.classList.toggle("lock",s.lock===o&&!!s.cur),l.lastChild.firstChild.style.transform=`scaleX(${o.hp/o.kit.hp})`,l.firstChild.textContent!==o.name&&(l.firstChild.textContent=o.name))}),n("#hurt").style.opacity=this.flash*.7,(this.hudT+=t)<.08)return;this.hudT=0;let a=s.cur&&kr[s.cur];n("#hp").style.transform=`scaleX(${s.hp/s.kit.hp})`,n("#hp").classList.toggle("low",s.hp<s.kit.hp*.35),n("#wname").textContent=s.dead?`Back in ${Math.ceil(s.dead)}`:a?a.name:"No weapon",n("#wammo").textContent=a&&!s.dead?s.ammo[s.cur]:"",n("#fire").disabled=!a||!!s.dead,n("#whint").textContent=a?["gun","rocket","mine"].filter(o=>s.ammo[o]>0).length>1?"Q switches weapon":"E or left click to fire":"Drive into a glowing circle",n("#feed").innerHTML=this.feed.map(o=>`<p>${o[0]}</p>`).join(""),n("#board").innerHTML=this.rank().slice(0,5).map(o=>`<li${o===s?' class="me"':""}><span>${o.name}</span><b>${o.kills}</b></li>`).join("")}map(t,e){let n=this.me.v,s=e/95;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-1,0,7),t.fillStyle="#20262d",t.fill(),t.clip(),t.translate(e/2,e*.62),t.rotate(n.yaw+Math.PI),t.scale(s,s),t.translate(-n.x+un,-n.z+fn),t.fillStyle="#59626d",t.beginPath(),t.arc(0,0,qe,0,7),t.fill(),t.fillStyle="#1d5b72",t.beginPath(),t.arc(li.px,li.pz,li.r*.86,0,7),t.fill(),t.fillStyle="#c9b8a4";for(let a of this.w.boxes)t.fillRect(a.x0,a.z0,a.w,a.d);let r=(a,o,c,l)=>{t.fillStyle=l,t.beginPath(),t.arc(a-un,o-fn,c,0,7),t.fill()};for(let a of this.picks)a.t<=0&&r(a.x,a.z,1.9,"#"+kr[a.k].color.toString(16).padStart(6,"0"));for(let a of this.f)a!==this.me&&!a.dead&&(r(a.v.x,a.v.z,2.7,"#111"),r(a.v.x,a.v.z,2,"#fff"));t.restore()}};var Fd=260,Jy=i=>({...i,power:ot(1,.38/(bi(i).hp/i.mass),.6),grip:1.16,ice:1.3,awd:.4,drift:.8}),Br=class{constructor(t,e,n,s,r,a,o,c=1){this.car=Zi(t,e,{fancy:g.q.fancy}),g.scene.add(this.car.root),this.path=n,this.s=s,this.lat=this.base=r,this.dir=c,this.skill=a,this.o={},this.q={},this.done=0,this.spec=t,this.ctl={throttle:0,brake:0,steer:0,hand:!0},this.ph=new Mi(Jy(t),g.openWorld),this.prof=n.speeds(o*a,5.2*Math.min(1,o/7),Math.min(t.top*.9,o>0?82:20)),this.n=0,this.side=0,this.sideT=0,this.stuck=0,this.rev=0,this.far=!1,this.fv=0,this.brk=!1,this.put(0)}get x(){return this.ph.x}get z(){return this.ph.z}get y(){return this.ph.y}get yaw(){return this.ph.yaw}get v(){return this.far?this.fv:this.ph.speed}line(t,e,n){let s=this.path;return s.at(s.closed?t:j(t,0,s.len-1),n),n.yaw+=this.dir<0?Math.PI:0,n.x+=Math.cos(n.yaw)*e,n.z-=Math.sin(n.yaw)*e,n}put(t){let e=this.line(this.s,this.lat,this.o),n=this.ph;n.reset(e.x,e.z,e.yaw),n.vx=Math.sin(e.yaw)*t,n.vz=Math.cos(e.yaw)*t,n.speed=n.vF=t,this.stuck=this.rev=0,this.idx=Math.round(this.s/this.path.step)}step(t,e,n){let s=Math.hypot(this.x-g.cam.position.x,this.z-g.cam.position.z);if((this.far?s<Fd:s>Fd+40)&&(this.far=!this.far,this.far?this.fv=this.ph.speed:this.put(this.fv)),this.n--<=0&&(this.n=3,this.think(t*4,e,n)),this.far){let r=this.want;this.fv+=j(r-this.fv,-7*t,j(this.ph.d.pull(this.fv)-this.ph.d.drag(this.fv),0,7)*t),this.s+=this.fv*t*this.dir,!g.race&&this.path.closed&&(this.s=(this.s+this.path.len)%this.path.len);return}this.ph.step(t,this.ctl)}think(t,e,n){let s=this.path,r=this.ph,a=this.ctl,o=this.v,c=0;if(this.far){let N=this.line(this.s,this.lat,this.o);r.x=N.x,r.z=N.z,r.yaw=N.yaw,r.y=0}else{let N=this.idx,B=1e9;for(let V=-6;V<=14;V++){let ht=this.idx+V*this.dir,nt=s.i(ht),X=Math.hypot(s.p[nt*2]-r.x,s.p[nt*2+1]-r.z);X<B&&(B=X,N=ht)}c=B;let G=s.i(N),H=s.yaw[G],$=(r.x-s.p[G*2])*Math.sin(H)+(r.z-s.p[G*2+1])*Math.cos(H);if(this.idx=N,this.s=(s.closed?N:j(N,0,s.n-1))*s.step+j($,-s.step,s.step),!g.race&&s.closed){let V=s.len;(this.s<0||this.s>=V)&&(this.s=(this.s%V+V)%V,this.idx=Math.round(this.s/s.step))}}let l=e?this.prof[s.i(Math.round((this.s+this.dir*(3+o*.16))/s.step))]:0;g.race&&(l*=j(1+(g.race.dist-this.s)/900,.88,1.08),this.done&&(l*=.45),!s.closed&&this.s>s.len-26-o*1.6&&(l=0));let h=Math.sin(r.yaw),u=Math.cos(r.yaw),f=null,d=1e9,p=(N,B,G,H)=>{let $=N-r.x,V=B-r.z,ht=$*h+V*u,nt=$*u-V*h;ht>1&&ht<9+o*.7&&Math.abs(nt)<2.6&&ht<d&&(G<o+2||ht<9)&&(d=ht,f=[nt,G])};p(g.player.x,g.player.z,g.player.speed);for(let N of n)N!==this&&p(N.x,N.z,Math.cos(N.yaw-r.yaw)*N.v);this.sideT-=t,f?(g.race&&this.sideT<=0&&(this.side=Math.abs(f[0])>.5?-Math.sign(f[0]):this.lat>0?-1:1,this.sideT=1.4),d<6.5+o*(g.race?.1:.5)&&(!g.race||Math.abs(f[0])<1.7)&&(l=Math.min(l,Math.max(0,f[1]*(d<6?.9:.98))))):this.sideT<=0&&(this.side=0);let v=g.race?s===g.openWorld.paths.ice?6:4.4:3,m=s.curv[s.i(Math.round((this.s+this.dir*(8+o*.7))/s.step))]*this.dir,x=g.race?j((this.side?this.lat+this.side*3:this.base*.7)+j(m*90,-1.8,1.8),-v,v):this.base;if(this.lat+=j(x-this.lat,-2.6*t,2.6*t)*j(o/8),this.want=l,this.far)return;let y=r.surf===2,_=this.line(this.s+this.dir*j(1.5+o*(y?.3:.2),2,16),this.lat,this.q),M=N=>Math.atan2(Math.sin(N),Math.cos(N)),w=this.line(this.s,0,this.o),E=(r.x-w.x)*Math.cos(w.yaw)-(r.z-w.z)*Math.sin(w.yaw),S=o>4&&r.vF>0?Math.atan2(r.vx,r.vz):r.yaw,A=M(_.yaw-r.yaw),T=o>4&&r.vF>0?Math.atan2(r.vS,r.vF):0,b=ot(.62,.1,Math.pow(j(o/62),.62))*(y?1.25:1),R=Math.atan(this.spec.wb*_.curv*this.dir)+M(_.yaw-S)*(y?1.1:.9)+Math.atan((this.lat-E)*(y?1.1:1.5)/(o+5));a.steer=j((R-.62*j(T,-.6,.6))/b,-1,1),Math.abs(A)>.6&&(l=Math.min(l,11)),Math.abs(this.lat-E)>3.5&&(l*=.9);let D=l-o;if(a.throttle=D>0?j(D*.6,.12,1):0,a.brake=D<-1.2?j(-D*(y?.12:.22),0,y?.6:1):0,a.hand=!e,this.brk=a.brake>.1||!e,e&&l>3&&r.speed<1.4?this.stuck+=t:r.speed>4&&(this.stuck=0),this.stuck>1.1&&this.rev<=0&&(this.rev=1.3,this.stuck+=.6),this.rev>0&&(this.rev-=t,a.throttle=0,a.brake=1,a.steer=-Math.sign(A||1)*.8),this.done&&!s.closed){a.steer=0,a.throttle=0,a.brake=1,this.brk=!0;return}(this.stuck>4.5||c>32)&&(this.stuck=this.rev=0,this.lat=this.base,this.put(4))}draw(){let t=this.ph,e=this.car;for(let s of t.hits)Xs(e,t.yaw,...s);t.hits.length=0,t.bump=t.landed=0;let n=Math.hypot(this.x-g.cam.position.x,this.z-g.cam.position.z);if(e.root.visible=n<900,!!e.root.visible){if(n>62?e.far(!0):n<52&&e.far(!1),this.far){let s=g.openWorld.ground(t.x,t.z,this.q).h,r=g.openWorld.ground(t.x+Math.sin(t.yaw)*2,t.z+Math.cos(t.yaw)*2,this.q).h;Rc(e,t.x,s,t.z,t.yaw,Math.atan((r-s)/2),0,0,0,0)}else Or(e,t);e.M.tail.emissiveIntensity=this.brk?5:.8,e.M.head.emissiveIntensity=ut.lamp?9:3}}dispose(){this.car.dispose()}},Bd=new Te,jy=new Ge(0,0,0,"YXZ");function Rc(i,t,e,n,s,r,a,o,c,l,h=0){i.root.position.set(t,e,n),i.root.quaternion.setFromEuler(jy.set(-r,s,h)),i.body.rotation.set(o,0,a);for(let u of i.wheels){let f=u.userData;u.rotation.y=f.front?l:0,f.spin.rotation.x=c}}function xu(){g.rivals.forEach(i=>i.dispose()),g.rivals=[]}function Or(i,t){Rc(i,t.x,t.y,t.z,t.yaw,t.pitch,0,0,0,t.steer,t.roll),i.wheels.forEach((e,n)=>{e.userData.spin.rotation.x=t.wh[n].rot,e.position.y=e.userData.base+t.wh[n].off})}var kd=[1.4,0,-1.4];function gu(i,t){let e=t.x-i.x,n=t.z-i.z;if(e*e+n*n>25||Math.abs(i.y-t.y)>1.6)return 0;let s=Math.sin(i.yaw),r=Math.cos(i.yaw),a=Math.sin(t.yaw),o=Math.cos(t.yaw),c=1.9,l=null;for(let y of kd)for(let _ of kd){let M=i.x+s*y-t.x-a*_,w=i.z+r*y-t.z-o*_,E=Math.hypot(M,w)||.01;E<c&&(c=E,l=[M/E,w/E,y,_])}if(!l)return 0;let[h,u,f,d]=l,p=(1.9-c)/2;i.x+=h*p,i.z+=u*p,t.x-=h*p,t.z-=u*p;let v=i.vx,m=i.vz,x=i.impulse(h,u,f,-.35,s,r,t.vx,t.vz);return t.impulse(-h,-u,d,-.35,a,o,v,m),x>1.5&&(i.hits.push([s*f-h*.95,r*f-u*.95,h,u,x,0]),t.hits.push([a*d+h*.95,o*d+u*.95,-h,-u,x,0])),x}function Od(){for(let t of g.cops)gu(g.player,t.v);let i=g.rivals.filter(t=>!t.far);for(let t=0;t<i.length;t++){gu(g.player,i[t].ph);for(let e=t+1;e<i.length;e++)gu(i[t].ph,i[e].ph)}}function Xs(i,t,e,n,s,r,a,o){let c=Math.sin(t),l=Math.cos(t);return i.dent(e*l-n*c,o?.6:.58,e*c+n*l,s*l-r*c,s*c+r*l,a,o)}function Hr(i,t){g.modeK=i;let e=Ti[i].maps;g.mapK=e.includes(t)?t:e[0],g.event=i==="race"?g.mapK:i,jt.mode=g.modeK,jt.map=g.mapK,Tn(),g.state==="menu"&&Mu()}function Qy(i){Hr(Ti[g.modeK].maps.includes(i)?g.modeK:i==="arena"?"demo":"race",i)}var t_={home:"Frostline",modes:"Modes",maps:"Maps",cars:"Garage",settings:"Settings"};function Qi(i){g.viewK=i,Xe("[data-panel]").forEach(e=>{e.hidden=e.dataset.panel!==i}),pt("#title").textContent=t_[i],pt("#back").hidden=i==="home",pt("#menu").dataset.view=i,pt("#go").hidden=i==="home"||i==="settings",pt("#go").textContent=g.flow&&i!=="cars"?"Next":"Start race",(!g.flow||i==="cars")&&(pt("#go").textContent=g.modeK==="race"?"Start race":`Start ${Ti[g.modeK].name.toLowerCase()}`),i==="cars"?Da():(g.world.garage||!ut.spot||i==="home")&&((g.world!==g.openWorld||!ut.home)&&Xd(),ut.home=!0),Ei(g.car,g.modeK==="demo"&&i!=="cars"?g.kit:null),Mu();let t=pt(`[data-panel=${i}] [aria-pressed=true]`)||pt(`[data-panel=${i}] button`);t&&t.focus({preventScroll:!0})}function Mu(){Xe("[data-mode]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.mode===g.modeK)),Xe("[data-map]").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.map===g.mapK),i.classList.toggle("off",!Ti[g.modeK].maps.includes(i.dataset.map))}),pt("#modetext").textContent=Ti[g.modeK].text,Xe(".best").forEach(i=>{i.textContent=qd()}),pt("#maptext").textContent=Bs[g.mapK].text,pt("#kits").hidden=g.modeK!=="demo",pt("#sum").textContent=`${Ti[g.modeK].name}, ${Bs[g.mapK].name}, ${Ae[g.carI].name}`,g.viewK!=="home"&&g.viewK!=="settings"&&!(g.flow&&g.viewK!=="cars")&&(pt("#go").textContent=g.modeK==="race"?"Start race":`Start ${Ti[g.modeK].name.toLowerCase()}`)}function Hd(){if(g.viewK==="home")return;let i=["modes","maps","cars"],t=i.indexOf(g.viewK);g.flow&&t>0?Qi(i[t-1]):(g.flow=!1,Qi("home"))}function vu(){let i=["modes","maps","cars"],t=i.indexOf(g.viewK);g.flow&&t<2?Qi(i[t+1]):qs(g.event)}function Vd(i){if(i.code==="Escape"||i.code==="Backspace"){Hd();return}let t=[...Xe(`[data-panel=${g.viewK}] button`),pt("#go")].filter(a=>a.offsetParent),e=t.indexOf(document.activeElement),n={ArrowUp:-1,KeyW:-1,ArrowDown:1,KeyS:1}[i.code]||0,s={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[i.code]||0;if(s&&g.viewK==="cars"){i.preventDefault(),_u(s);return}if(g.viewK==="maps"&&s&&(n=s),!n||!t.length)return;i.preventDefault();let r=t[(e+n+t.length)%t.length];r.focus(),(r.dataset.mode||r.dataset.map||r.dataset.car)&&r.click()}function yu(i){i===g.carI&&g.car||(g.carI=i,g.colI=-1,Ic(),g.world.garage&&Da(),La(),Mu())}function _u(i){yu(ci[(ci.indexOf(g.carI)+i+ci.length)%ci.length])}function Gd(){pt("#kits .row").innerHTML=Object.entries($n).map(([i,t])=>`<button data-kit="${i}" aria-pressed="${i===g.kit}">${t.name}</button>`).join(""),pt("#kits p").textContent=$n[g.kit].text,Xe("[data-kit]").forEach(i=>{i.onclick=()=>{g.kit=jt.kit=i.dataset.kit,Tn(),Ei(g.car,g.kit),Gd()}})}function La(){let i=Ae[g.carI],t=Math.max(...Ae.map(o=>o.top)),e=Ae.map(Ed),n=e[g.carI],s=o=>Math.min(...e.map(c=>c[o])),r=bi(i);pt("#cname").textContent=i.name,pt("#ckind").textContent=i.kind,pt("#cspec").textContent=`${i.engine}, ${r.drive}, ${i.gears.length} gears, ${i.mass} kg`;let a=[["Top speed",i.top/t,`${Math.round(i.top*3.6)} km/h`],["0-100 km/h",s("t100")/n.t100,`${n.t100.toFixed(1)} s`],["Power",n.hp/Math.max(...e.map(o=>o.hp)),`${Math.round(n.hp)} hp`],["100-0 km/h",s("stop")/n.stop,`${Math.round(n.stop)} m`],["Road grip",(i.grip-.7)/.52,""],["Ice grip",i.ice/1.4,""]];pt("#stats").innerHTML=a.map(([o,c,l])=>`<div><span>${o}</span><em><u style="transform:scaleX(${j(c)})"></u></em><small>${l}</small></div>`).join(""),Xe("[data-col]").forEach(o=>o.setAttribute("aria-pressed",+o.dataset.col===g.colI)),pt("#classes").innerHTML=wa.map(o=>`<button data-cls="${o}" aria-pressed="${o===i.cls}">${o}</button>`).join(""),Xe("[data-cls]").forEach(o=>{o.onclick=()=>yu(ci.find(c=>Ae[c].cls===o.dataset.cls))}),pt("#carlist").innerHTML=ci.filter(o=>Ae[o].cls===i.cls).map(o=>`<button data-car="${o}" aria-pressed="${o===g.carI}">${Ae[o].name}</button>`).join(""),Xe("[data-car]").forEach(o=>{o.onclick=()=>{let c=+o.dataset.car;yu(c);let l=pt(`[data-car="${c}"]`);l&&l.focus()}})}function e_(i){let n=document.createElement("canvas");n.width=256,n.height=144;let s=n.getContext("2d"),r=g.openWorld;if(i==="arena"){s.fillStyle="#28303a",s.fillRect(0,0,256,144),s.translate(256/2,144/2),s.scale(.92,.92);for(let y=0;y<5;y++)s.strokeStyle=y%2?"#59636e":"#a2442a",s.lineWidth=5,s.beginPath(),s.arc(0,0,88-y*6,0,7),s.stroke();s.fillStyle="#737c86",s.beginPath(),s.arc(0,0,62,0,7),s.fill(),s.fillStyle="#d8b48e";for(let y of g.demo.w.boxes)s.fillRect(y.x0*.9,y.z0*.9,y.w,y.d);return n}let a=r.paths[i],o=1e9,c=-1e9,l=1e9,h=-1e9;for(let y=0;y<a.n;y++)o=Math.min(o,a.p[y*2]),c=Math.max(c,a.p[y*2]),l=Math.min(l,a.p[y*2+1]),h=Math.max(h,a.p[y*2+1]);let u=Math.max((c-o)/256,(h-l)/144)*1.22,f=(o+c)/2,d=(l+h)/2,p=y=>(y-f)/u+256/2,v=y=>(y-d)/u+144/2,m=s.createImageData(256,144);for(let y=0;y<144;y++)for(let _=0;_<256;_++){let M=(_-128)*u+f,w=(y-144/2)*u+d;if(Math.abs(M)>Nt-12||Math.abs(w)>Nt-12){m.data.set([58,68,80,255],(y*256+_)*4);continue}let E=r.raw(M,w),S=(r.raw(M-10,w-10)-r.raw(M+10,w+10))*3,A=r.dens[j(Math.round((w+Nt)/4),0,re-1)*re+j(Math.round((M+Nt)/4),0,re-1)]/255;m.data.set(E<0?[70,132,156,255]:[j(150-S-A*88,24,235),j(162-S-A*72,34,240),j(176-S-A*84,40,246),255],(y*256+_)*4)}s.putImageData(m,0,0),s.fillStyle="#4c545e",s.fillRect(p(kt.x0),v(kt.z0),(kt.x1-kt.x0)/u,(kt.z1-kt.z0)/u),s.fillStyle="#c4b5a3";for(let y of r.boxes)y.solid&&s.fillRect(p(y.x0),v(y.z0),(y.x1-y.x0)/u,(y.z1-y.z0)/u);let x=(y,_,M,w,E)=>{s.strokeStyle=w,s.lineWidth=E,s.lineJoin="round",s.beginPath();for(let S=0;S<_;S++)s.lineTo(p(y[S*2]),v(y[S*2+1]));M&&s.closePath(),s.stroke()};for(let y of r.roads)x(y.a,y.n,y.closed,"#2b3038",2);return x(a.p,a.n,a.closed,"#101419",6),x(a.p,a.n,a.closed,"#ff5a1f",3.4),s.fillStyle="#fff",s.beginPath(),s.arc(p(a.p[0]),v(a.p[1]),4,0,7),s.fill(),n}function Wd(){g.modeK=Ti[jt.mode]?jt.mode:"race",Hr(g.modeK,Bs[jt.map]?jt.map:"city"),Gd(),pt("#modes").innerHTML=Object.entries(Ti).map(([t,e])=>`<button data-mode="${t}">${e.name}</button>`).join(""),Xe("[data-mode]").forEach(t=>{t.onclick=()=>{Hr(t.dataset.mode,g.mapK),Ei(g.car,g.modeK==="demo"?g.kit:null)},t.ondblclick=vu}),pt("#maps").innerHTML=Object.entries(Bs).map(([t,e])=>`<button data-map="${t}"><span>${e.name}</span></button>`).join(""),Xe("[data-map]").forEach(t=>{t.prepend(e_(t.dataset.map)),t.onclick=()=>Qy(t.dataset.map),t.ondblclick=vu}),pt("#m-start").onclick=()=>qs(g.event),pt("#m-new").onclick=()=>{g.flow=!0,Qi("modes")},Xe("[data-goto]").forEach(t=>{t.onclick=()=>{g.flow=!1,Qi(t.dataset.goto)}}),pt("#back").onclick=Hd,pt("#go").onclick=vu,pt("#prev").onclick=()=>_u(-1),pt("#next").onclick=()=>_u(1),pt("#colors").innerHTML=wi.map((t,e)=>`<button data-col="${e}" aria-label="Paint ${e+1}" style="background:#${t.toString(16).padStart(6,"0")}"></button>`).join(""),Xe("[data-col]").forEach(t=>{t.onclick=()=>{g.colI=+t.dataset.col,g.car.M.paint.color.set(wi[g.colI]),jt.color=g.colI,Tn(),La()}}),Xe(".times").forEach(t=>{t.innerHTML=Object.entries(Jn).map(([e,n])=>`<button data-time="${e}">${n.name}</button>`).join("")}),Xe("[data-time]").forEach(t=>{t.onclick=()=>Ms(t.dataset.time),t.setAttribute("aria-pressed",t.dataset.time===g.time)}),pt("#slowno").onclick=()=>{pt("#slow").hidden=!0},pt("#slowyes").onclick=()=>pt("[data-q=low]").click(),pt("#quality").innerHTML=Object.entries(Sa).map(([t,e])=>`<button data-q="${t}" aria-pressed="${t===g.qk}">${e.name}</button>`).join(""),Xe("[data-q]").forEach(t=>{t.onclick=()=>{jt.quality=t.dataset.q,Tn(),location.search="",location.search||location.reload()}}),pt("#gearbox").innerHTML=[["auto","Automatic"],["manual","Manual"]].map(([t,e])=>`<button data-gb="${t}" aria-pressed="${t===(jt.gearbox==="manual"?"manual":"auto")}">${e}</button>`).join(""),Xe("[data-gb]").forEach(t=>{t.onclick=()=>{jt.gearbox=t.dataset.gb,Tn(),Cc(),Xe("[data-gb]").forEach(e=>e.setAttribute("aria-pressed",e===t))}}),pt("#aids").innerHTML=[["abs","ABS"],["tc","Traction control"]].map(([t,e])=>`<label><input type="checkbox" data-aid="${t}"${jt[t]!==!1?" checked":""}>${e}</label>`).join(""),Xe("[data-aid]").forEach(t=>{t.onchange=()=>{jt[t.dataset.aid]=t.checked,Tn(),Cc()}});let i={reflections:"Planar reflections",dynamic:"Live car reflections",ripples:"Water ripples",shadows:"Soft shadows",sss:"Subsurface scattering",normals:"Normal maps",particles:"Particles",ao:"Ambient occlusion",vol:"Volumetric light",blur:"Motion blur",bloom:"Bloom",grade:"Colour grading"};pt("#fx").innerHTML=Object.entries(i).map(([t,e])=>`<label><input type="checkbox" data-fx="${t}" checked>${e}</label>`).join(""),Xe("[data-fx]").forEach(t=>{t.onchange=()=>bu(t.dataset.fx,t.checked?1:0)}),pt("#resume").onclick=()=>wu(!1),pt("#restart").onclick=()=>qs(g.event),pt("#quit").onclick=Vr,pt("#again").onclick=()=>qs(g.event),pt("#rmenu").onclick=Vr,La()}function bu(i,t){Ea[i]=t,i in g.post.on&&(g.post.on[i]=t),i==="reflections"&&(g.lakes.on=!!t,hn.uRefl.value=t,g.lakes.dirty=!0),i==="dynamic"&&(ut.dyn.on=!!t),i==="ripples"&&(ut.rip.on=!!t),i==="sss"&&(hn.uSSS.value=t),i==="normals"&&(hn.uNrm.value=t),i==="shadows"&&(g.sun.castShadow=!!t)}addEventListener("keydown",i=>{if(!(i.repeat&&!/Arrow|Space/.test(i.code))){if(vn[i.code]=!0,/Arrow|Space/.test(i.code)&&g.state!=="menu"&&i.preventDefault(),g.state==="menu"){Vd(i);return}if(i.code==="KeyR"&&Kd(),i.code==="KeyQ"&&g.world.arena&&g.demo.swap(),i.code==="KeyF"&&!g.world.arena&&(g.car.repair(),Rn("Repaired")),i.code==="KeyC"&&(g.camMode=(g.camMode+1)%3,ut.snapCam=!0),i.code==="KeyX"&&Eu(1),i.code==="KeyZ"&&Eu(-1),i.code==="KeyT"){let t=Object.keys(Jn);Ms(t[(t.indexOf(g.time)+1)%t.length]),Rn(Jn[g.time].name)}(i.code==="Escape"||i.code==="KeyP")&&wu(g.state!=="pause")}});addEventListener("keyup",i=>{vn[i.code]=!1});addEventListener("blur",()=>{for(let i in vn)vn[i]=!1});addEventListener("pointerdown",i=>{i.button===0&&g.world&&g.world.arena&&g.state==="drive"&&(g.trigger=!0,i.target.id==="fire"&&i.preventDefault())});for(let i of["pointerup","pointercancel","blur"])addEventListener(i,()=>{g.trigger=!1});var $d=()=>{let i=navigator.getGamepads&&[...navigator.getGamepads()].find(t=>t&&t.connected&&t.buttons.length>7);return ut.fire||g.trigger||!!vn.KeyE||!!(i&&(i.buttons[2].pressed||i.buttons[5].pressed))},Eu=i=>{g.state==="drive"&&g.player.manual&&g.player.shift(i)},Yd=[!1,!1];function wu(i){i&&g.state!=="pause"&&g.state!=="done"?(ut.was=g.state,g.state="pause",pt("#pset").append(pt("#settings")),pt("#pause").hidden=!1):!i&&g.state==="pause"&&(g.state=ut.was,pt("#pause").hidden=!0)}function Zd(i){let t=vn.KeyW||vn.ArrowUp?1:0,e=vn.KeyS||vn.ArrowDown?1:0,n=(vn.KeyA||vn.ArrowLeft?1:0)-(vn.KeyD||vn.ArrowRight?1:0),s=!!vn.Space,r=!1,a=navigator.getGamepads&&[...navigator.getGamepads()].find(o=>o&&o.connected&&o.buttons.length>7);if(a){let o=a.axes[0];Math.abs(o)>.12&&(n=-Math.sign(o)*Math.pow((Math.abs(o)-.12)/.88,1.4),r=!0),t=Math.max(t,a.buttons[7].value),e=Math.max(e,a.buttons[6].value),s=s||a.buttons[0].pressed,[3,1].forEach((c,l)=>{let h=a.buttons[c].pressed;h&&!Yd[l]&&Eu(l?-1:1),Yd[l]=h})}ut.auto&&({th:t,br:e,st:n,hb:s}=ut.auto(i)),g.world.arena&&(g.demo.me.dead||g.demo.count>0)&&(t=0,e=0,n=0,s=!0),g.race&&g.race.finish&&(t=0,e=.5),An.throttle=t,An.brake=e,An.hand=s,An.steer=r?n:An.steer+j(n-An.steer,-(n?4.2:6)*i,(n?4.2:6)*i)}function Su(){g.mode=null,g.world.arena&&i_();for(let i of g.cops)i.car.dispose();g.cops=[],g.ghost&&g.ghost.car&&g.ghost.car.dispose(),g.ghost=null,xn.siren(0),pt("#pos").style.fontSize=""}function Jd(){if(g.ghost={rec:[],play:jt[Ua()]&&jt[Ua()].d,t:0,n:0},g.ghost.play){g.ghost.car=Zi(Ae[jt[Ua()].c]||Ae[0],10476799);for(let i of Object.values(g.ghost.car.M))i.transparent=!0,i.opacity=.32,i.depthWrite=!1;g.ghost.car.root.traverse(i=>{i.castShadow=!1}),g.scene.add(g.ghost.car.root)}}function jd(){let i=g.player,t=(c,l)=>Math.round(c*l)/l;!g.race.finish&&g.race.t>=g.ghost.n*.2&&(g.ghost.n++,g.ghost.rec.push(t(i.x,10),t(i.y,100),t(i.z,10),t(i.yaw,1e3)));let e=g.ghost.play;if(!e)return;let n=g.race.t/.2,s=Math.min(e.length/4-2,Math.floor(n)),r=j(n-s),a=s*4,o=a+4;Rc(g.ghost.car,ot(e[a],e[o],r),ot(e[a+1],e[o+1],r),ot(e[a+2],e[o+2],r),e[a+3]+Math.atan2(Math.sin(e[o+3]-e[a+3]),Math.cos(e[o+3]-e[a+3]))*r,0,0,0,n*9,0)}function Gr(i,t){if(g.world!==i){if(g.world===g.openWorld)for(let e of ut.open)e.userData.show=e.visible,e.visible=!1;if(g.world.garage&&g.garage.show(!1),g.world=g.player.w=i,i===g.openWorld){for(let e of ut.open)e.visible=e.userData.show;g.forest.last.set(1e9,0)}i.garage&&g.garage.show(!0),g.lakes.arena=t||null,Ms(g.time),ut.dyn.full=!0,g.tracks.clear()}}function n_(){Gr(g.demo.w,g.demo.view.floor),g.demo.start(g.player,g.car,g.kit),pt("#demo").hidden=!1,pt("#racebox").hidden=!1,ut.dyn.full=!0,ut.snapCam=!0,g.camYaw=g.player.yaw}function i_(){let i=g.demo.me;i&&i.car.M.paint.color.setHex(i.paint),g.demo.stop(),Gr(g.openWorld),g.player.setSpec(Ae[g.carI]),g.car.gun&&(g.car.gun.visible=g.car.pod.visible=!1),pt("#demo").hidden=!0}function Qd(i,t,e){let n=jt.best_kills||0;t>n&&(jt.best_kills=t,Tn()),Pc(i===1?"Last word: you won":`Finished ${i} of ${e.length}`,`${t} wrecked`,t>n?"New personal best":`Best ${n}. ${e[0].name} led with ${e[0].kills}.`)}function tp(i,t){let e={};g.mode={k:i,left:t.mode,score:0,chain:0,mult:1,heat:0,next:4,trail:[],tn:0},pt("#racebox").hidden=!1,pt("#pos").style.fontSize="52px",g.state="drive",i==="demo"?n_():i==="drift"?(g.player.reset(-420,300,1.2),g.player.vx=Math.sin(1.2)*13,g.player.vz=Math.cos(1.2)*13,Rn("Drift!",1.5)):(g.world.paths.city.at(40,e),g.player.reset(e.x,e.z,e.yaw),Rn("Run!",1.5))}function Pc(i,t,e){g.state="done",pt("#rtitle").textContent=i,pt("#rtime").textContent=t,pt("#rbest").textContent=e,pt("#result").hidden=!1}function ep(i){let t=g.player,e=g.mode;if(e.k==="demo"){g.demo.update(i,$d(),g.clock),pt("#rt").textContent=Si(Math.max(0,g.demo.left)),pt("#pos").textContent=g.demo.me?g.demo.me.kills:0,pt("#lap").textContent="wrecked";return}if(e.left-=i,pt("#rt").textContent=Si(Math.max(0,e.left)),e.k==="drift"){let s=t.speed>4&&t.vF>0?Math.abs(Math.atan2(t.vS,t.vF)):0;if(s>.16&&s<1.5&&!t.air&&t.surf===2?(e.chain+=s*t.speed*i*22,e.hold=.9,e.mult=1+Math.min(4,Math.floor(e.chain/350))):e.chain&&(e.hold-=i)<=0&&(e.score+=Math.round(e.chain*e.mult),Rn(`+${Math.round(e.chain*e.mult)}`,1),e.chain=0,e.mult=1),t.hits.length&&(e.chain=0,e.mult=1),pt("#pos").textContent=e.score,pt("#lap").textContent=e.chain?`Slide ${Math.round(e.chain)} x${e.mult}`:"Slide to score",e.left<=0){e.score+=Math.round(e.chain*e.mult);let a=jt.best_score||0;e.score>a&&(jt.best_score=e.score,Tn()),Pc("Time up",String(e.score),e.score>a?"New high score":`Best ${a}`)}return}if((e.tn+=i)>.12&&(e.tn=0,e.trail.push(t.x,t.z),e.trail.length>700)){e.trail.splice(0,2);for(let s of g.cops)s.ti=Math.max(0,s.ti-2)}(e.next-=i)<0&&g.cops.length<4&&(e.next=24,s_(),Rn(g.cops.length>1?"More units":"Police!",1.4));let n=1e9;for(let s of g.cops)r_(s,i),n=Math.min(n,Math.hypot(s.v.x-t.x,s.v.z-t.z));if(e.heat=j(e.heat+(n<7.5&&t.speed<4?i/3:-i/2)),pt("#pos").textContent=`${g.cops.length} unit${g.cops.length===1?"":"s"}`,pt("#lap").textContent=e.heat>.02?`Busted ${Math.round(e.heat*100)}%`:n<1e8?`Nearest ${Math.round(n)} m`:"Get moving",xn.siren(g.cops.length?j(1-n/130):0),e.heat>=1){let s=Ta.chase.mode-e.left;xn.siren(0),Pc("Busted",Si(s),"You were boxed in. Keep moving.")}else e.left<=0&&(xn.siren(0),Pc("You got away",`${g.cops.length} units`,`Damage ${Math.round(g.car.damage*100)}%`))}function s_(){let i=g.mode.trail,t=Math.max(0,i.length-90-g.cops.length*8)&-2,e=Ae[4-g.cops.length%2],n={v:new Mi({...e,power:.3/(bi(e).hp/e.mass),grip:e.grip*1.08,ice:1.3,awd:.45,drift:.8},g.world),car:Zi(e,15922422),ti:t,stuck:0,ctl:{}},s=new Fe;n.red=new ge,n.blue=new ge;for(let[a,o]of[[-1,n.red],[1,n.blue]]){let c=new Xt(new ee(.5,.12,.24),o);c.position.set(a*.28,e.H+.07,(e.cabin[1]+e.cabin[2])/2),s.add(c)}n.car.body.add(s),new ge().dispose(),g.scene.add(n.car.root),g.cops.push(n),np(n,t)}function np(i,t){let e=g.mode.trail,n=e[t],s=e[t+1],r=Math.min(e.length-2,t+6);i.v.reset(n,s,r>t?Math.atan2(e[r]-n,e[r+1]-s):g.player.yaw),i.ti=t,i.stuck=0}function r_(i,t){let e=i.v,n=g.player,s=g.mode.trail,r=Math.hypot(n.x-e.x,n.z-e.z),a,o;if(r<26)a=n.x+n.vx*.35,o=n.z+n.vz*.35,i.ti=Math.max(0,s.length-2);else{for(;i.ti<s.length-2&&Math.hypot(s[i.ti]-e.x,s[i.ti+1]-e.z)<7+e.speed*.4;)i.ti+=2;a=s[i.ti]??n.x,o=s[i.ti+1]??n.z}let c=Math.atan2(a-e.x,o-e.z)-e.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let l=r<26?n.speed+7:j(34-Math.abs(c)*30,9,44);i.stuck=e.speed<1.5&&r>9?i.stuck+t:0;let h=i.stuck>.8&&i.stuck<2.2,u=i.ctl;for(u.throttle=!h&&e.speed<l?1:0,u.brake=h||e.speed>l+4?1:0,u.steer=j(c*2.6,-1,1)*(h?-1:1),u.hand=!1,(i.stuck>3.2||r>260)&&np(i,Math.max(0,s.length-80)&-2),i.acc=Math.min((i.acc||0)+t,.1);i.acc>=1/120;)i.acc-=1/120,e.step(1/120,u);for(let d of e.hits)Xs(i.car,e.yaw,...d);e.hits.length=0,e.bump=e.landed=0,Or(i.car,e);let f=Math.sin(g.clock*14)>0;i.red.color.setRGB(...f?[9,.3,.2]:[.25,.02,.02]),i.blue.color.setRGB(...f?[.02,.03,.25]:[.3,.8,11]),i.car.M.head.emissiveIntensity=ut.lamp?9:3;for(let d of g.cops)if(d!==i){let p=e.x-d.v.x,v=e.z-d.v.z,m=Math.hypot(p,v)||.01;m<2.6&&(e.x+=p/m*(2.6-m)*.5,e.z+=v/m*(2.6-m)*.5)}}var Na=-3e3,Pi=-3e3,za=5.4,Lc=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Pt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new te(n,3)),i},Un=(i,t,e,n,s,r,a)=>Lc(new ee(i,t,e).translate(n,s,r),a),a_=(i,t,e,n,s,r,a=16)=>Lc(new Qt(i,i,t,a).translate(e,n,s),r),Tu=class{constructor(t){this.garage=!0,this.W=t*za/2+1.5}raw(){return 0}ground(t,e,n){return n.h=0,n.surf=0,n.rd=99,n}hit(){}inBuilding(t,e,n){return Math.abs(t-Na)>this.W-n||e-Pi<-5.4+n||e-Pi>9.4-n}},Dc=class{constructor(t,e,n,s,r){this.order=s,this.make=r,this.scene=e;let a=s.length,o=this.w=new Tu(a),c=o.W,l=this.G=new Fe,h=Ze(4);l.position.set(Na,0,Pi),l.visible=!1,e.add(l),this.cars=[];let u=(R,D,N=!1)=>{let B=new Xt(R,D);return B.castShadow=N,B.receiveShadow=!0,l.add(B),B},f=ri({vertexColors:!0,roughness:.55,metalness:.15,side:me}),d=[],p=[],v=(R,D,N,B,G,H,$=0)=>p.push(new ee(R,D,N).rotateY($).translate(B,G,H).toNonIndexed());d.push(Un(c*2,4.6,.2,0,2.3,-5.6,7173760),Un(c*2,4.6,.2,0,2.3,9.6,5857642),Un(.2,4.6,15.4,-c,2.3,2,6515829),Un(.2,4.6,15.4,c,2.3,2,6515829),Un(c*2,.2,15.4,0,4.7,2,3817544),Un(c*2,.5,.06,0,.25,-5.47,2304045));for(let R of[-3.6,7.2])d.push(Lc(new Qt(.22,.22,c*2,14).rotateZ(Math.PI/2).translate(0,4.35,R),7897739));for(let R=0;R<a;R++){let D=this.bayX(R)-Na;for(let G=0;G<13;G++)d.push(Un(3.3,.2,.05,D,.6+G*.23,-5.44+G%2*.012,9213342));d.push(Un(.12,3.3,.12,D-1.72,1.9,-5.4,1514271),Un(.12,3.3,.12,D+1.72,1.9,-5.4,1514271));let N=D+za/2;d.push(Un(.36,4.6,.36,N,2.3,-5.2,8095119),Un(.4,.9,.4,N,.45,-5.2,13193247));let B=[10234390,2574962,2764597][R%3];d.push(Un(1,.95,.5,D-2.3+.1,.55,-5,B),Un(1.04,.05,.54,D-2.2,1.05,-5,10133928));for(let G=0;G<4;G++)d.push(Un(.8,.02,.03,D-2.2,.28+G*.2,-4.73,13028562));for(let G=0;G<4;G++)d.push(Lc(new Ye(.25,.1,8,18).rotateX(Math.PI/2).translate(D+2.05,.12+G*.2,-4.95),1053204));h()<.6&&d.push(a_(.29,.88,D+1.45,.44,-5.05,[3107404,11549212][R%2])),v(3.2,.05,.05,D,3.62,-5.36);for(let[G,H]of[[0,0],[-1.35,0],[1.35,0],[0,2.6],[-1.35,2.6],[1.35,2.6],[-.675,1.3],[.675,1.3]])for(let $=0;$<6;$++){let V=$/6*6.2832;v(.8,.05,.06,D+G+Math.cos(V)*.72,4.42,H+Math.sin(V)*.72,-V+Math.PI/2)}}u(de(d),f),this.led=new ge({color:new Pt(7,7.4,8.2)});let m=u(de(p),this.led);m.receiveShadow=!1;let x=document.createElement("canvas");x.width=1024,x.height=96;let y=x.getContext("2d");y.fillStyle="#101317",y.fillRect(0,0,1024,96),y.fillStyle="#ff5a1f",y.fillRect(0,84,1024,12),y.fillStyle="#f0f4f7",y.font="700 66px Bahnschrift, Arial Narrow, sans-serif",y.textBaseline="middle",y.fillText("FROSTLINE  GARAGE",26,44);let _=new gn(x);_.colorSpace=Se,_.wrapS=mn,_.repeat.set(Math.round(c/3.4),1);let M=u(new Ce(c*2,.62).translate(0,4.1,-5.46),new ge({map:_,color:11579568}));M.receiveShadow=!1;let w=n.asphalt||n.road,E=Ie(new ce({color:16777215}),R=>{R.uniforms.tP={value:w.pack},R.uniforms.tS={value:n.snow.pack},R.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),R.fragmentShader=`uniform sampler2D tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR; vec3 gN;
`+R.fragmentShader.replace("#include <map_fragment>",`vec2 p = vW.xz - vec2( ${Na}., ${Pi}. ); vec4 a = texture2D( tP, p * .4 ), n = texture2D( tS, p * .045 ), m = texture2D( tS, p.yx * .21 );
          vec3 b = vec3( .115, .12, .128 ) * ( .72 + .6 * n.x ) * ( .9 + .25 * m.y ); float bx = abs( fract( p.x / ${za} + ${a%2?"0.":".5"} ) - .5 ) * ${za}, ln = smoothstep( .05, .035, bx ) * step( p.y, 2.9 ) * step( -3., p.y );
          b = mix( b, vec3( .62, .3, .08 ), ln * ( .6 + .3 * m.y ) ); vec2 jt = abs( fract( p / 2.7 ) - .5 ) * 2.7; b *= 1. - .35 * smoothstep( .012, .004, min( jt.x, jt.y ) );
          gR = mix( .1, .3, n.y * m.x ); gN = normalize( vec3( ( n.xy - .5 ) * .03 + ( a.xy - .5 ) * .03, 1. ).xzy ); diffuseColor.rgb = b;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .05 + .95 * pow( 1. - saturate( dot( V, gN ) ), 5. ); reflectedLight.indirectSpecular = textureLod( tRefl, vR.xy / vR.w + gN.xz * .12, gR * 7. ).rgb * min( fr + .1, 1. ); }")},"garagefloor");this.floor=u(new Ce(c*2,15.4).rotateX(-Math.PI/2).translate(0,0,2),E);let S=new xi,A=new ge({color:1382428,side:on});S.add(new Xt(new ee(26,4.6,15).translate(0,1.4,2),A));let T=[];for(let R=-10.8;R<=10.8;R+=1.35)for(let D of[0,2.6])T.push(new ee(.95,.05,.5).translate(R,3.5,D));S.add(new Xt(de(T),new ge({color:new Pt(7,7.4,8.2)})),new Xt(new ee(24,.5,.05).translate(0,2.4,9),new ge({color:new Pt(2.2,2.1,2)})));let b=new ds(t);this.env=b.fromScene(S,.02).texture,this.look={...Jn.noon,sun:[1,.97,.92],sunI:1.6,exp:.95,vol:0,night:0,grade:{lift:[0,.002,.006],gamma:[1,1,1],gain:[1.02,1,1],sat:1.1,con:1.08}},this.dir=new U(.28,1,.42).normalize()}bayX(t){return Na+(t-(this.order.length-1)/2)*za}light(t,e){return t.environment=this.env,t.environmentIntensity=1.15,t.fog.density=0,e.color.setRGB(...this.look.sun),e.intensity=this.look.sunI,this.dir.clone()}fill(t){let e=this.order.findIndex((n,s)=>!this.cars[s]);if(e>=0){let n=this.make(this.order[e]);n.root.position.set(this.bayX(e),0,Pi),n.root.rotation.y=.5,this.scene.add(n.root),this.cars[e]=n}return this.cars.forEach((n,s)=>{n.root.visible=this.G.visible&&this.order[s]!==t}),e>=0}show(t){this.G.visible=t;for(let e of this.cars)e&&(e.root.visible=t)}};function Xd(){if(!ut.spot){let i=1e9,t=0,e=0;for(let n=0;n<6.28;n+=.05)for(let s=280;s<470;s+=6){let r=-350+Math.cos(n)*s,a=250+Math.sin(n)*s,o=g.openWorld.raw(r,a),c=Math.abs(o+1.4)+Math.abs(n-.6)*.8;c<i&&(i=c,t=r,e=a)}ut.spot=[t,e,Math.atan2(-350-t,250-e)+.9]}Gr(g.openWorld),g.player.reset(...ut.spot),ut.snapCam=!0}function Da(){let i=g.world.garage;Gr(g.garage.w,g.garage.floor),g.player.reset(g.garage.bayX(ci.indexOf(g.carI)),Pi,.5),i||(ut.snapCam=!0,g.drag=0),ut.dyn.full=!0}function Vr(){Su(),g.car.repair(),g.player.hits.length=0,pt("[data-panel=settings]").prepend(pt("#settings")),g.state="menu",g.race=null,xu(),ut.brk.reset(),g.openWorld.extra=[],ut.gates.count=0,ut.arch.visible=!1,g.tracks.clear(),g.flow=!1,pt("#menu").hidden=!1,pt("#hud").hidden=!0,pt("#pause").hidden=!0,pt("#result").hidden=!0,Qi("home")}function qs(i){Su(),ut.brk.reset(),g.openWorld.extra=[],g.car.repair(),g.player.hits.length=0,Bs[i]?Hr("race",i):Hr(i,g.mapK),g.event=i;let t=i==="trial"?{...Ta[g.mapK],solo:!0,laps:1}:Ta[i];Gr(g.openWorld),Ei(g.car,i==="demo"?g.kit:null),xu(),g.race=null,xn.start(),pt("#menu").hidden=pt("#pause").hidden=pt("#result").hidden=!0,pt("#hud").hidden=!1,pt("#msg").textContent="",g.tracks.clear(),ut.snapCam=!0,document.activeElement&&document.activeElement.blur(),ut.gates.count=0,ut.arch.visible=!1;let e={};if(i==="free"){let n=g.world.paths.loop,s=g.world.paths.city;g.world.paths[g.mapK].at(g.mapK==="forest"?60:30,e),g.player.reset(e.x-Math.cos(e.yaw)*3,e.z+Math.sin(e.yaw)*3,e.yaw);let a=Ae.filter(c=>c.sedan),o=a.length;for(let c=0;c<6;c++){let l=c%2,h=new Br(a[c%o],wi[(c*3+2)%8],n,n.len*(.72+.03+c*.045+(c>3?.3:0))%n.len,-3,.6+.05*c,4,l?-1:1);h.prof=h.prof.map(u=>Math.min(u,19+c)),g.rivals.push(h)}for(let c=0;c<3;c++){let l=new Br(a[(c+1)%o],wi[(c*3+4)%8],s,s.len*(.12+c*.3),-3,.8,4);l.prof=l.prof.map(h=>Math.min(h,11)),g.rivals.push(l)}g.state="drive",pt("#racebox").hidden=!0,Rn("Free roam",2)}else if(t.mode)tp(i,t);else{let n=g.world.paths[t.path],s=n.closed?70:30;n.at(s-6,e),g.player.reset(e.x+Math.cos(e.yaw)*-2.4,e.z+Math.sin(e.yaw)*2.4,e.yaw),g.race={e:t,p:n,laps:t.laps,idx:e.i,dist:s-6,t:0,start:s+34,count:3.99,finish:0,off:0,lap:1},g.race.end=n.closed?g.race.start+n.len*t.laps:n.len-30,t.solo&&Jd();let r=Ae[g.carI],a=Ae.filter(f=>f!==r).sort((f,d)=>Math.abs(f.top-r.top)-Math.abs(d.top-r.top));for(let f=0;f<(t.solo?0:5);f++)g.rivals.push(new Br(a[f%a.length],wi[(f*3+1)%8],n,s+.5+f*6.5,f%2?-2.4:2.4,.9+.035*(f*2%5),t.alat));let o=new Ht,c={},l=t.path==="ice"?8.5:7.6,h=0,u=t.path==="ice"?26:n.len/55;for(let f=g.race.start;f<Math.min(n.len,g.race.end+1)&&h<118;f+=u){n.at(f,e);for(let d of[-1,1]){let p=e.x+Math.cos(e.yaw)*l*d,v=e.z-Math.sin(e.yaw)*l*d;ut.gates.setMatrixAt(h++,o.makeScale(1,t.path==="ice"?.35:.5,1).setPosition(p,g.world.ground(p,v,c).h-.1,v))}}ut.gates.count=h,ut.gates.instanceMatrix.needsUpdate=!0,ut.brk.setGates(h),n.at(g.race.start,e),ip(e),g.state="count",pt("#racebox").hidden=!1}}function ip(i){ut.arch.visible=!0,ut.arch.position.set(i.x,g.world.ground(i.x,i.z,{}).h-.3,i.z),ut.arch.rotation.y=i.yaw}function Kd(){let i={};if(g.world.arena){if(!g.demo.me.dead&&g.player.speed<6){let t=Math.atan2(3e3-g.player.x,3e3-g.player.z);g.player.reset(g.player.x+Math.sin(t)*2,g.player.z+Math.cos(t)*2,t),ut.snapCam=!0}return}if(g.race)g.race.p.at(g.race.dist,i),g.player.reset(i.x,i.z,i.yaw);else{let t=1e9,e;for(let n of[g.world.paths.loop,g.world.paths.forest,g.world.paths.link])for(let s=0;s<n.n;s+=2){let r=Math.hypot(n.p[s*2]-g.player.x,n.p[s*2+1]-g.player.z);r<t&&(t=r,e=[n.p[s*2],n.p[s*2+1],n.yaw[s]])}g.player.reset(...e)}g.tracks.clear(),ut.snapCam=!0}function sp(i){let t=g.race.p;if(g.state==="count"){let r=Math.ceil(g.race.count);g.race.count-=i;let a=Math.ceil(g.race.count);(r!==a||!g.race.said)&&(g.race.said=1,a>0&&(Rn(String(a),1),xn.beep(440))),g.race.count<=0&&(g.state="drive",Rn("GO",1),xn.beep(880,.4));return}g.race.finish||(g.race.t+=i);let e=g.race.idx,n=1e9;for(let r=-12;r<=24;r++){let a=t.i(g.race.idx+r),o=Math.hypot(t.p[a*2]-g.player.x,t.p[a*2+1]-g.player.z);o<n&&(n=o,e=g.race.idx+r)}if(t.closed||(e=j(e,0,t.n-1)),n<34?(g.race.dist+=(e-g.race.idx)*t.step,g.race.idx=e,g.race.off=0):g.race.off+=i,g.race.off>1.5)pt("#warn").hidden=!1;else{let r=t.at(g.race.dist,{}),a=Math.cos(r.yaw-g.player.yaw);pt("#warn").hidden=!(a<-.5&&g.player.speed>5)}pt("#warn").textContent=g.race.off>1.5?"Off the course. Press R to return.":"Wrong way";for(let r of g.rivals)!r.done&&r.s>=g.race.end-(t.closed?0:4)&&(r.done=g.race.t);g.race.pos=1+g.rivals.filter(r=>g.race.finish?r.done&&r.done<g.race.finish:r.s>g.race.dist).length;let s=j(Math.floor((g.race.dist-g.race.start)/t.len)+1,1,g.race.laps);if(s>g.race.lap&&(g.race.lap=s,Rn(s===g.race.laps?"Final lap":`Lap ${s}`),xn.beep(660,.25)),!t.closed&&g.race.dist>500&&!g.race.moved&&(g.race.moved=1,ip(t.at(g.race.end,{}))),!g.race.finish&&g.race.dist>=g.race.end){g.race.finish=g.race.t;let r=Uc(),a=jt[r],o=!a||g.race.t<a;o&&(jt[r]=g.race.t,g.ghost&&(jt[Ua()]={c:g.carI,d:g.ghost.rec}),Tn()),pt("#rtitle").textContent=g.race.e.solo?"Run complete":g.race.pos===1?"You won":`Finished ${["","1st","2nd","3rd","4th","5th","6th"][g.race.pos]}`,pt("#rtime").textContent=Si(g.race.t),pt("#rbest").textContent=o?"New personal best":`Best ${Si(a)}`,setTimeout(()=>{g.race&&g.race.finish&&(pt("#result").hidden=!1)},1600),xn.beep(990,.6)}}var Uc=()=>g.event==="trial"&&g.mapK!=="forest"?`best_trial_${g.mapK}`:`best_${g.event}`,Ua=()=>g.mapK==="forest"?"ghost":`ghost_${g.mapK}`;function ap(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),s=Ri/256;for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=o*s-Nt,l=a*s-Nt,h=g.world.raw(c,l),u=(g.world.raw(c-14,l-14)-g.world.raw(c+14,l+14))*2.2,f=(a*256+o)*4,d=g.world.dens[Math.round(a*s/4)*re+Math.round(o*s/4)]/255,p=h<0?[74,138,160]:[j(128-u-d*42,40,225),j(140-u-d*30,50,232),j(152-u-d*40,60,240)];n.data.set([...p,255],f)}e.putImageData(n,0,0),e.fillStyle="#123f52";for(let[a,o,c]of Vs)e.beginPath(),e.arc((a+Nt)/s,(o+Nt)/s,c*.86/s,0,7),e.fill();e.strokeStyle="#1a1e24",e.lineWidth=2.4;for(let a of g.world.roads){e.beginPath();for(let o=0;o<=a.n;o++){let c=o%a.n*2;if(o===a.n&&!a.closed)break;e.lineTo((a.a[c]+Nt)/s,(a.a[c+1]+Nt)/s)}e.stroke()}let r=a=>(a+Nt)/s;e.fillStyle="#59626d",e.fillRect(r(kt.x0),r(kt.z0),(kt.x1-kt.x0)/s,(kt.z1-kt.z0)/s),e.fillStyle="#c9b8a4";for(let a of g.world.boxes)a.solid&&e.fillRect(r(a.x0),r(a.z0),(a.x1-a.x0)/s,(a.z1-a.z0)/s);return t}function Rn(i,t=1.2){pt("#msg").textContent=i,pt("#msg").classList.add("on"),g.flashT=t}function op(i){if(g.flashT>0&&(g.flashT-=i)<=0&&pt("#msg").classList.remove("on"),g.hudT+=i,g.hudT<.05)return;g.hudT=0;let t=g.player;if(pt("#kmh").textContent=Math.round(t.speed*3.6),pt("#gear").textContent=t.gear||"R",pt("#rev").style.transform=`scaleX(${t.rpm})`,pt("#dmg").textContent=g.car.damage>.01?`Damage ${Math.round(g.car.damage*100)}%`:"",pt("#rev").classList.toggle("hot",t.rpm>.88),pt("#surf").textContent=t.air?"Airborne":["Asphalt","Snow","Ice","Water"][t.surf],g.race?(pt("#pos").textContent=g.race.pos||6,pt("#lap").textContent=g.race.laps>1?`Lap ${g.race.lap} of ${g.race.laps}`:`${Math.round(j((g.race.dist-g.race.start)/(g.race.end-g.race.start))*100)}% complete`,pt("#rt").textContent=Si(g.race.t)):pt("#warn").hidden=!0,g.world.arena){let o=pt("#map"),c=o.getContext("2d");g.demo.map(c,o.width),rp(c,o.width);return}let e=pt("#map"),n=e.getContext("2d"),s=e.width,r=.62,a=256/Ri;if(n.save(),n.clearRect(0,0,s,s),n.beginPath(),n.arc(s/2,s/2,s/2-1,0,7),n.clip(),n.translate(s/2,s*.62),n.rotate(t.yaw+Math.PI),n.scale(r/a*.25,r/a*.25),n.translate(-(t.x+Nt)*a,-(t.z+Nt)*a),n.drawImage(ut.map,0,0),g.race){n.strokeStyle="#ff5a1f",n.lineWidth=2,n.beginPath();for(let o=0;o<g.race.p.n;o+=3)n.lineTo((g.race.p.p[o*2]+Nt)*a,(g.race.p.p[o*2+1]+Nt)*a);g.race.p.closed&&n.closePath(),n.stroke()}for(let o of g.rivals)n.fillStyle="#fff",n.strokeStyle="#111",n.lineWidth=.8,n.beginPath(),n.arc((o.x+Nt)*a,(o.z+Nt)*a,2.3,0,7),n.fill(),n.stroke();n.restore(),rp(n,s)}function rp(i,t){i.fillStyle="#ff5a1f",i.strokeStyle="#fff",i.lineWidth=2,i.beginPath(),i.moveTo(t/2,t*.62-10),i.lineTo(t/2+7,t*.62+8),i.lineTo(t/2-7,t*.62+8),i.closePath(),i.fill(),i.stroke()}function qd(){let i=g.event==="demo"?jt.best_kills&&`${jt.best_kills} wrecked`:g.event==="drift"?jt.best_score&&`${jt.best_score} points`:jt[Uc()]&&Si(jt[Uc()]);return i&&g.event!=="free"&&g.event!=="chase"?`Best ${i}`:""}var cp=new Ht,o_=new oi;function lp(){let i=0,t=(e,n,s,r,a)=>{let o=g.world.ground(n,s,{}),c=1-j((a-o.h)/1.5);cp.compose(pe.set(n,Math.max(o.h,a)*1+.03,s),Bd.copy(e.root.quaternion),o_.set(e.spec.W*1.25*c+.01,1,e.spec.L*1.12*c+.01)),ut.blob.setMatrixAt(i++,cp)};if(t(g.car,g.player.x,g.player.z,g.player.yaw,g.player.y),g.world.arena)for(let e of g.demo.f)e.ai&&t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of g.cops)t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of g.rivals)i<12&&t(e.car,e.x,e.z,e.yaw,e.y);ut.blob.count=i,ut.blob.instanceMatrix.needsUpdate=!0}function hp(i){for(let r of g.player.hits)if(Xs(g.car,g.player.yaw,...r))for(let a=0;a<10;a++)g.spray.emit(g.player.x+r[0],g.player.y+.6,g.player.z+r[1],r[2]*3+(Math.random()-.5)*6,1.5+Math.random()*3,r[3]*3+(Math.random()-.5)*6,.18,.8,.7);g.player.hits.length=0;let t=g.player,e=Math.sin(t.yaw),n=Math.cos(t.yaw),s=()=>Math.random()-.5;if(t.bump>.05){g.shake=Math.max(g.shake,t.bump),xn.thump(t.bump);for(let r=0;r<14*t.bump;r++)g.spray.emit(t.x+s()*2,t.y+.8,t.z+s()*2,s()*7,2+Math.random()*3,s()*7,.5,.7,.8);t.bump=0}if(t.landed){g.shake=Math.max(g.shake,t.landed*.7);for(let r=0;r<18;r++)g.spray.emit(t.x+s()*2,t.y+.2,t.z+s()*3.5,t.vx*.5+s()*6,1+Math.random()*2,t.vz*.5+s()*6,.7,.55,.9);t.landed=0}for(let r=0;r<4;r++){let a=t.wh[r],o=r%2?-1:1,c=a.x,l=a.z,h=a.n>.3&&!t.air,u=j(a.slip,0,1.3),f=a.surf===3,d=f?0:a.surf===0?u*.85:a.surf===1?.26+u*.2:.12+u*.4;if(g.tracks.add(r,c,a.h,l,n,-e,d,h&&t.speed>.6&&d>.06,a.surf,t.s.tw*(a.surf===1?.62:.5)),r<2&&a.slip<.3&&!f)continue;let v=(h?(f?t.speed*.05:a.surf===1?t.speed*.022:t.speed*.0045)+u*t.speed*.014+(r>1?t.wspin*1.1:0):0)*i*60;v=Math.floor(v)+(Math.random()<v%1?1:0);for(let m=0;m<Math.min(v,4);m++)g.spray.emit(c+s()*.4,a.h+.12,l+s()*.4,t.vx*.42+s()*2.6+n*o*(t.slip*3+(f?1.5+t.speed*.12:0)),1.1+Math.random()*(1.4+t.speed*.035),t.vz*.42+s()*2.6-e*o*(t.slip*3+(f?1.5+t.speed*.12:0)),.35+Math.random()*.5,a.surf===0?.24:.42,.5+Math.random()*.6)}(ut.lamp||Math.random()<.3)&&t.speed<14&&Math.random()<i*14&&g.spray.emit(t.x-e*t.s.L/2,t.y+.3,t.z-n*t.s.L/2,t.vx-e*.8,.9,t.vz-n*.8,.16,.16,1.1);for(let r of g.rivals)r.v>8&&Math.random()<i*22&&Math.hypot(r.x-t.x,r.z-t.z)<90&&g.spray.emit(r.x-Math.sin(r.yaw)*1.8+s()*1.5,r.y+.15,r.z-Math.cos(r.yaw)*1.8+s()*1.5,Math.sin(r.yaw)*r.v*.4,1.4,Math.cos(r.yaw)*r.v*.4,.6,.3,.9)}var Au=new oi(1e6,0,0);function up(i){let t=g.player,e=ut.rip,n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=Math.min(1,t.speed/14);if(t.speed>.4){for(let o=0;o<4;o++)t.wh[o].surf===3&&e.drop(t.wh[o].x,t.wh[o].z,.5,-.012-.03*r);let a=t.s.L*.42;Hn(t.x+n*a,t.z+s*a)>1&&(e.drop(t.x+n*(a+.4),t.z+s*(a+.4),1.1,.05*r),e.drop(t.x-n*a,t.z-s*a,1.1,-.03*r))}if(Math.random()<i*5){let a=t.x+(Math.random()-.5)*50,o=t.z+(Math.random()-.5)*50;Hn(a,o)>1&&e.drop(a,o,.45,.09)}e.update(t.x,t.z,i)}addEventListener("pointerdown",i=>{g.state==="menu"&&i.target.id==="view"&&(g.dragX=i.clientX)});addEventListener("pointermove",i=>{g.dragX!==null&&(g.drag-=(i.clientX-g.dragX)*.006,g.dragX=i.clientX)});addEventListener("pointerup",()=>{g.dragX=null});function dp(i,t){if(ut.eye){let d=ut.eye;g.cam.position.set(...d.p),g.cam.lookAt(...d.t),g.cam.fov=d.f||40,g.cam.updateProjectionMatrix();return}let e=g.player,n=e.speed||0;if(t){let d=g.world.garage,p=innerWidth>700;g.orbit+=d?0:i*.07;let v=d?.12+Math.sin(g.clock*.16)*.2+g.drag:g.orbit+g.drag,m=d?7.1:6.4+Math.sin(g.orbit*.7)*.4;pe.set(e.x+Math.sin(v)*m,d?1.35:0,e.z+Math.cos(v)*m),d?pe.z=j(pe.z,Pi-4.6,Pi+8.6):pe.y=Math.max(e.y+1.15,g.world.ground(pe.x,pe.z,{}).h+.7);let x=p?d?1.05:1.25:0;On.set(e.x-Math.cos(v)*x,e.y+(p?.5:1.3),e.z+Math.sin(v)*x);let y=ut.snapCam?1:Math.min(1,i*5);lu.lerp(pe,y),ks.lerp(On,y),ut.snapCam=!1,g.cam.position.copy(lu),g.cam.lookAt(ks),g.cam.fov=46,g.cam.updateProjectionMatrix();return}let s=n>5&&e.vF>0?Math.atan2(e.vx,e.vz):e.yaw,r=Math.atan2(Math.sin(s-e.yaw),Math.cos(s-e.yaw)),a=vn.KeyB?Math.PI:0,o=e.yaw+j(r,-.7,.7)*.6;r=Math.atan2(Math.sin(o-g.camYaw),Math.cos(o-g.camYaw)),g.camYaw=ut.snapCam?e.yaw:g.camYaw+r*Math.min(1,i*5.5);let c=g.camYaw+a,l=Math.sin(c),h=Math.cos(c);g.shake*=Math.exp(-5*i);let u=g.shake*.22+(e.surf===1?n*35e-5:0)*(i>.001?1:0);if(g.camMode===2){pe.set(0,e.s.H*.86,.55).applyEuler(g.car.root.rotation).add(g.car.root.position),g.cam.position.copy(pe);let d=e.yaw+a;pe.add(On.set(Math.sin(d),Math.sin(e.pitch)-.06,Math.cos(d))),g.cam.up.set(0,1,0),g.cam.lookAt(pe)}else{let d=g.camMode?8.2:5.7+n*.012,p=g.camMode?2.9:1.75;pe.set(e.x-l*d,e.y+p,e.z-h*d);let v=g.world.ground(pe.x,pe.z,{}).h+.6;pe.y<v&&(pe.y=v),ut.snapCam&&(ks.y=pe.y),ks.y=ot(ks.y,pe.y,Math.min(1,i*7));for(let m=0;m<8&&g.world.inBuilding(pe.x,pe.z,.5);m++)pe.x=ot(pe.x,e.x,.14),pe.z=ot(pe.z,e.z,.14);g.cam.position.set(pe.x,Math.max(ks.y,v),pe.z),On.set(e.x+l*4,e.y+.95,e.z+h*4),g.cam.lookAt(On)}g.cam.position.x+=(Math.random()-.5)*u,g.cam.position.y+=(Math.random()-.5)*u,g.cam.rotateZ(j(e.r,-1,1)*.012);let f=(g.camMode===2?70:56)+j(n/80)*20;g.cam.fov=ut.snapCam?f:ot(g.cam.fov,f,Math.min(1,i*3)),g.cam.updateProjectionMatrix(),ut.snapCam=!1,g.post&&(g.post.first=g.post.first||c_())}var fp=new oi;function c_(){let i=fp.distanceToSquared(g.cam.position)>400;return fp.copy(g.cam.position),i}async function l_(){await Zn("Starting the renderer",.05),g.R=new Po({canvas:pt("#view"),antialias:!1,powerPreference:"high-performance"}),g.R.outputColorSpace=yi,g.R.toneMapping=pi,g.R.info.autoReset=!1;let i=g.R.getContext(),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"",n=new URLSearchParams(location.search).get("q");g.qk=n||jt.quality||(/Intel.*(HD|UHD)|SwiftShader|Basic Render|Mali|Adreno/i.test(e)?"low":/RTX|RX [67]/i.test(e)?"high":"medium"),Sa[g.qk]||(g.qk="medium"),g.q=Sa[g.qk],yd(g.q.taps),g.scene=new xi,g.scene.fog=new Lo(16777215,5e-4),g.cam=new rn(58,1,.3,5200),await Zn("Painting snow, rock, ice and asphalt",.15),await Zn("Unpacking photo textures and skies",.18);let s=await Cd();ut.hdr=s?s.hdr:{},g.T=Id(s),await Zn("Raising mountains and freezing lakes",.35),g.world=new dc,await Zn("Planting the forest",.55),g.world.scatter(),await Zn("Building terrain",.65),g.terrain=new pc(g.scene,g.world,g.T),g.lakes=new mc(g.R,g.scene,g.world,g.T,hn),g.forest=new gc(g.R,g.scene,g.world,g.T),g.forest.near=g.q.near,g.forest.far=g.q.far,Ud(g.scene,g.world,g.T,ut),ut.city=new xc(g.scene,g.world,g.T,s),await Zn("Raising pylons, turbines and jetties",.72),ut.props=new yc(g.scene,g.world,g.q.detail),ut.rip=new uc(g.R,hn,g.q.rip),ut.floes=new fc(g.scene,ut.props.mat,Ze(5)),ut.dyn=new _c(g.R,g.scene,hn,g.q.cube,g.q.rate),ut.open=g.scene.children.slice(),await Zn("Building the demolition arena",.76),g.openWorld=g.world,await Zn("Lighting the sky",.8),g.sky=new Mc(g.R,g.scene),g.sun=new Ko(16777215,3),g.sun.castShadow=!0,g.sun.shadow.mapSize.set(g.q.shadow,g.q.shadow),g.sun.shadow.bias=-.0012,g.sun.shadow.normalBias=.05;let r=g.sun.userData.ext=g.qk==="low"?48:64;Object.assign(g.sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:420}),g.scene.add(g.sun,g.sun.target),g.R.shadowMap.enabled=!0,g.R.shadowMap.type=Bh,g.R.shadowMap.autoUpdate=!1,g.spot=new Zo(15003391,0,110,.5,.65,1.3),g.scene.add(g.spot,g.spot.target),g.snow=new bc(g.scene,g.q.snow),g.spray=new ys(g.scene,g.T.puff,g.qk==="low"?220:420),g.tracks=new wc(g.scene),g.post=new Ec(g.R,g.q),ut.blob=new be(new Ce(1,1).rotateX(-Math.PI/2),new ge({map:g.T.blob,blending:us,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),12),ut.blob.frustumCulled=!1,ut.blob.renderOrder=54,ut.blob.count=0,g.scene.add(ut.blob),ut.gates=new be(new Qt(.13,.13,3.4,8).translate(0,1.7,0),new ge({color:new Pt(6,1.5,.15)}),120),ut.gates.count=0,ut.gates.frustumCulled=!1,g.scene.add(ut.gates),ut.arch=h_(),ut.arch.visible=!1,g.scene.add(ut.arch),ut.brk=new Tc(g.scene,g.world,ut.city,ut.props,ut.gates,{spray:g.spray,sound:xn,eye:()=>g.cam.position}),g.demo=new Ac({scene:g.scene,T:g.T,U:hn,CARS:Ae,COLORS:wi,makeCar:Zi,Vehicle:Mi,poseV:Or,crumple:Xs,sound:xn,flash:Rn,shake:a=>{g.shake=Math.max(g.shake,a)},snap:()=>{ut.snapCam=!0,g.tracks.clear()},done:Qd}),await Zn("Opening the garage",.86),g.garage=new Dc(g.R,g.scene,g.T,ci,a=>Zi(Ae[a],Ae[a].color,{fancy:g.q.fancy})),g.carI=j(jt.car|0,0,Ae.length-1),g.colI=jt.color??-1,g.time=Jn[jt.time]?jt.time:"dawn",g.player=new Mi(Ae[g.carI],g.world),Cc(),ut.map=ap(),Ic(),Ms(g.time),Wd(),pp(),addEventListener("resize",pp),Vr(),await Zn("Warming up shaders",.95),Ru(performance.now(),!0),pt("#load").classList.add("gone"),g.last=performance.now(),requestAnimationFrame(mp)}function h_(){let i=new Fe,t=new ce({color:1382428,roughness:.6}),e=document.createElement("canvas");e.width=1024,e.height=96;let n=e.getContext("2d");t.onBeforeCompile=a=>{a.uniforms.uSoft=hn.uSoft},n.fillStyle="#e2460f",n.fillRect(0,0,1024,96),n.fillStyle="#fff",n.font="700 68px Bahnschrift, Arial Narrow, sans-serif",n.textAlign="center",n.fillText("FROSTLINE  START / FINISH",512,71);let s=new gn(e);s.colorSpace=Se;for(let a of[-1,1]){let o=new Xt(new ee(.5,7,.5),t);o.position.set(a*8.2,3,0),o.castShadow=!0,i.add(o)}let r=new Xt(new ee(17,1.5,.4),t);r.position.y=6.2,r.castShadow=!0,i.add(r);for(let a of[-1,1]){let o=new Xt(new Ce(16.4,1.3),new ge({map:s}));o.position.set(0,6.2,a*.22),o.rotation.y=a<0?Math.PI:0,i.add(o)}return i}var u_=i=>g.colI<0?Ae[i].color:wi[g.colI];function Ic(){g.car&&g.car.dispose();let i=Ae[g.carI];g.car=Zi(i,u_(g.carI),{player:!0,fancy:!0,hi:!0}),g.scene.add(g.car.root),g.event==="demo"&&Ei(g.car,g.kit),g.player.setSpec(i),jt.car=g.carI,jt.color=g.colI,Tn()}function Cc(){g.player.abs=jt.abs!==!1,g.player.tc=jt.tc!==!1,g.player.manual=jt.gearbox==="manual"}function Ms(i){g.time=i;let t=Jn[i];ut.sunD=g.sky.set(t,ut.hdr[i]).clone(),g.sun.color.setRGB(...t.sun),g.sun.intensity=t.sunI,g.scene.fog.color.setRGB(...t.fog),g.scene.fog.density=t.fogD,g.lakes.dirty=!0;let e=.32+.1*t.sunI;hn.uSnowLit.value.setRGB(ot(t.zen[0]+t.hor[0],t.sun[0],.5)*e*(t.night>.5?.3:1.2),ot(t.zen[1]+t.hor[1],t.sun[1],.5)*e*(t.night>.5?.35:1.2),ot(t.zen[2]+t.hor[2],t.sun[2],.6)*e*(t.night>.5?.4:1.2)),ut.lamp=t.night>.5?1:i==="dusk"?.45:0,ut.city.setNight(t.night>.5?1:i==="dusk"?.55:0),ut.window.color.setRGB(...ut.lamp?[3.2,1.5,.45]:[.9,.5,.2]),g.world.arena&&f_(),ut.look=null,g.world.garage&&(ut.sunD=g.garage.light(g.scene,g.sun),ut.look=g.garage.look,ut.lamp=0),jt.time=i,Tn(),Xe("[data-time]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===i))}function f_(){Jn[g.time].night>.5?g.scene.environmentIntensity*=4.5:g.time==="dusk"&&(g.scene.environmentIntensity*=1.4)}function pp(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,g.qk==="ultra"?2:1);g.R.setPixelRatio(e),g.R.setSize(i,t,!1),g.cam.aspect=i/t,g.cam.updateProjectionMatrix(),Nc(g.dyn)}function Nc(i){g.dyn=i;let t=g.R.domElement.width*g.q.scale*i,e=g.R.domElement.height*g.q.scale*i;g.post.resize(t,e,g.q.samples),g.lakes.resize(g.R.domElement.width*g.q.refl,g.R.domElement.height*g.q.refl),g.snow.m.uniforms.h.value=g.spray.m.uniforms.h.value=e,g.demo&&g.demo.scale(e)}function mp(i){requestAnimationFrame(mp),Ru(i)}function Ru(i,t){let e=t?.016:Math.min(.1,Math.max(.001,(i-g.last)/1e3)),n=t?e:Math.min(1,Math.max(.001,(i-g.last)/1e3));if(g.histT+=n,g.last=i,g.state==="pause"&&(e=0),g.clock+=e,hn.uTime.value=g.clock,g.state==="drive"||g.state==="count"){for(Zd(e),g.acc=Math.min(g.acc+e,.12);g.acc>=1/120;){g.acc-=1/120,g.state==="count"?(g.player.step(1/120,{throttle:0,brake:0,steer:An.steer,hand:!0}),g.player.rpm=ot(g.player.rpm,.2+An.throttle*.6,.05)):g.player.step(1/120,An);for(let y of g.rivals)y.step(1/120,g.state==="drive",g.rivals);Od()}for(let y of g.rivals)y.draw();g.race&&(sp(e),g.ghost&&g.state==="drive"&&jd()),g.mode&&g.state==="drive"&&ep(e),hp(e)}if(ut.norender)return;let s=g.player,r=g.state==="menu";Or(g.car,s),r&&(g.car.wheels[0].rotation.y=g.car.wheels[1].rotation.y=.35);let a=g.world===g.openWorld;a&&ut.city.update(g.clock),e&&!g.world.garage&&up(e),g.world.garage?g.garage.fill(g.carI):g.world.arena?(g.demo.draw(e),g.demo.hud(e,g.cam,pt)):(ut.props.update(g.clock),ut.brk.update(e,s.x,s.z),ut.floes.update(s,g.clock,e,ut.rip)),g.car.M.tail.emissiveIntensity=An.brake||An.hand?6:1,g.car.M.head.emissiveIntensity=ut.lamp?10:3.5,dp(e||1e-4,r),g.spray.update(e);let o=Math.sin(s.yaw),c=Math.cos(s.yaw);g.spot.position.set(s.x+o*2,s.y+.75,s.z+c*2),g.spot.target.position.set(s.x+o*30,s.y-1.2+Math.sin(s.pitch)*28,s.z+c*30),g.spot.intensity=ut.lamp*260,lp(),a&&(g.terrain.update(g.cam.position.x,g.cam.position.z,g.q.detail,t?400:2),g.forest.update(g.cam.position.x,g.cam.position.z,t));let l=g.sun.userData.ext,h=2*l/g.q.shadow;g.cam.getWorldDirection(pe),pe.y=0,pe.normalize().multiplyScalar(l*.62).add(g.cam.position),pe.y=s.y,On.copy(ut.sunD);let u=new oi(0,1,0).cross(On).normalize(),f=On.clone().cross(u),d=Math.round(pe.dot(u)/h)*h,p=Math.round(pe.dot(f)/h)*h,v=pe.dot(On);g.sun.target.position.set(0,0,0).addScaledVector(u,d).addScaledVector(f,p).addScaledVector(On,v),g.sun.position.copy(g.sun.target.position).addScaledVector(On,220),g.R.shadowMap.needsUpdate=!!Ea.shadows,g.sky.dome.material.uniforms.time.value=g.clock,g.snow.m.uniforms.c.value.copy(g.cam.position),g.snow.o.visible=g.spray.o.visible=!!Ea.particles&&!g.world.garage,g.R.info.reset(),g.scene.updateMatrixWorld(),g.cam.updateMatrixWorld(),g.cam.matrixWorldInverse.copy(g.cam.matrixWorld).invert(),g.lakes.render(g.cam,[g.snow.o,g.spray.o,g.tracks.o,ut.blob]),g.R.setRenderTarget(g.post.main),g.R.clear(),g.R.render(g.scene,g.cam),(g.camMode!==2||r)&&(Au.distanceToSquared(g.car.root.position)>900&&(ut.dyn.full=!0),Au.copy(g.car.root.position),ut.dyn.update(s.x,s.y+.8,s.z,[g.car.root,g.snow.o,g.spray.o,g.tracks.o,ut.blob],[...g.forest.meshes.flat()]));let m=g.spot.position,x=pe.copy(g.spot.target.position).sub(m).normalize();if(g.post.render(g.cam,g.sun,ut.look||Jn[g.time],{sunD:ut.sunD,time:g.clock,dt:n,lp:m,ld:x,lampI:ut.lamp*.5,speed:r?0:j(s.speed/90)}),xn.update(s,An.throttle,g.state==="drive"||g.state==="count"),r||op(e),!t&&(g.hist.push(n),g.hist.length>40||g.histT>3&&g.hist.length>8)){let y=g.hist.slice().sort((_,M)=>_-M)[g.hist.length>>1];g.fps=1/y,g.hist=[],g.histT=0,document.visibilityState==="visible"&&!ut.lock&&g.qk!=="low"&&!ut.told&&(g.slow=y>1/15?g.slow+1:0)>=3&&(ut.told=!0,pt("#slow").hidden=!1),pt("#fps").textContent=`${Math.round(g.fps)} fps`,document.visibilityState==="visible"&&!ut.lock&&(g.adapt=y>1/28?g.adapt-1:y<1/50?g.adapt+1:0,g.adapt<=-2&&g.dyn>.6?(Nc(Math.max(.6,g.dyn-.12)),g.adapt=0):g.adapt>=5&&g.dyn<1&&(Nc(Math.min(1,g.dyn+.08)),g.adapt=0))}}window.modeState=()=>({mode:g.mode,cops:g.cops.map(i=>[i.v.x|0,i.v.z|0,+i.v.speed.toFixed(1)]),ghost:g.ghost&&{n:g.ghost.n,play:!!g.ghost.play}});window.game={G:ut,startEvent:qs,setTime:Ms,toMenu:Vr,setFx:bu,frame:Ru,scaleTo:Nc,get s(){return{modeK:g.modeK,mapK:g.mapK,viewK:g.viewK,garage:g.garage,player:g.player,car:g.car,race:g.race,rivals:g.rivals,fps:g.fps,dyn:g.dyn,qk:g.qk,info:g.R.info,cam:g.cam,world:g.world,terrain:g.terrain,lakes:g.lakes,forest:g.forest,state:g.state,demo:g.demo,ctl:An,post:g.post,R:g.R}},view:Qi,setCar:i=>{g.carI=i,g.colI=-1,Ic(),g.world.garage&&Da(),La()},orbit:i=>{g.orbit=i},camMode:i=>{g.camMode=i}};l_().catch(i=>{console.error(i),pt("#loadtext").textContent=`Could not start: ${i.message}. The game needs a browser with WebGL 2.`});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
