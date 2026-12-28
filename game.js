(()=>{var Nh="170";var hp=0,Cu=1,up=2;var Gf=1,zh=2,ki=3,as=0,an=1,me=2,fi=0,hr=1,cs=2,Iu=3,ls=4,fp=5,Ts=100,dp=101,pp=102,mp=103,gp=104,xp=200,vp=201,yp=202,_p=203,pl=204,ml=205,Mp=206,wp=207,bp=208,Ep=209,Sp=210,Tp=211,Ap=212,Rp=213,Cp=214,gl=0,xl=1,vl=2,pr=3,yl=4,_l=5,Ml=6,wl=7,Fh=0,Ip=1,Pp=2,di=0,Lp=1,Dp=2,Up=3,Np=4,zp=5,Fp=6,kp=7;var Wf=300,mr=301,gr=302,ro=303,bl=304,Ja=306,mn=1e3,Fn=1001,El=1002,kn=1003,Bp=1004;var ko=1005;var ze=1006,Dc=1007;var on=1008;var ii=1009,Xf=1010,qf=1011,oo=1012,kh=1013,Vi=1014,Mn=1015,ke=1016,Bh=1017,Oh=1018,xr=1020,Yf=35902,$f=1021,Zf=1022,pn=1023,Kf=1024,Jf=1025,ur=1026,vr=1027,Hh=1028,Vh=1029,jf=1030,Gh=1031;var Wh=1033,pa=33776,ma=33777,ga=33778,xa=33779,Sl=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Il=37492,Pl=37496,Ll=37808,Dl=37809,Ul=37810,Nl=37811,zl=37812,Fl=37813,kl=37814,Bl=37815,Ol=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,va=36492,ql=36494,Yl=36495,Qf=36283,$l=36284,Zl=36285,Kl=36286;var ya=2300,Jl=2301,Uc=2302,Pu=2400,Lu=2401,Du=2402;var Op=3200,Hp=3201;var Xh=0,Vp=1,os="",Se="srgb",vi="srgb-linear",ja="linear",Re="srgb";var Ys=7680;var Uu=519,Gp=512,Wp=513,Xp=514,td=515,qp=516,Yp=517,$p=518,Zp=519,Nu=35044,Qa=35048;var zu="300 es",Oi=2e3,_a=2001,hs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,Ma=180/Math.PI;function Tr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Ke(s,t,e){return Math.max(t,Math.min(e,s))}function Kp(s,t){return(s%t+t)%t}function zc(s,t,e){return(1-e)*s+e*t}function Xr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var gt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],m=i[3],x=i[6],y=i[1],_=i[4],M=i[7],b=i[2],E=i[5],S=i[8];return r[0]=o*v+a*y+c*b,r[3]=o*m+a*_+c*E,r[6]=o*x+a*M+c*S,r[1]=l*v+h*y+u*b,r[4]=l*m+h*_+u*E,r[7]=l*x+h*M+u*S,r[2]=f*v+d*y+p*b,r[5]=f*m+d*_+p*E,r[8]=f*x+d*M+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new le;function ed(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jp(){let s=wa("canvas");return s.style.display="block",s}var Fu={};function Qr(s){s in Fu||(Fu[s]=!0,console.warn(s))}function jp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function t0(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?ja:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ku=[.64,.33,.3,.6,.15,.06],Bu=[.2126,.7152,.0722],Ou=[.3127,.329],Hu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[vi]:{primaries:ku,whitePoint:Ou,transfer:ja,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:Bu,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:ku,whitePoint:Ou,transfer:Re,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:Bu,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});var $s,jl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=wa("canvas")),$s.width=t.width,$s.height=t.height;let n=$s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e0=0,ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Tr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(kc(i[o].image)):r.push(kc(i[o]))}else r=kc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function kc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n0=0,cn=class s extends hs{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=ze,o=on,a=pn,c=ii,l=s.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Tr(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mn:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mn:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Wf;cn.DEFAULT_ANISOTROPY=1;var Me=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],m=c[6],x=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(d+1)/2,b=(x+1)/2,E=(h+f)/4,S=(u+v)/4,A=(p+m)/4;return _>M&&_>b?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=E/n,r=S/n):M>b?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=S/r,i=A/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ea=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=kn,this.minFilter=kn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var th=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=kn,this.minFilter=kn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Te=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let m=1-a,x=c*f+l*d+h*p+u*v,y=x>=0?1:-1,_=1-x*x;if(_>Number.EPSILON){let b=Math.sqrt(_),E=Math.atan2(b,x*y);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let M=a*y;if(c=c*m+f*M,l=l*m+d*M,h=h*m+p*M,u=u*m+v*M,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bc.copy(this).projectOnVector(t),this.sub(Bc)}reflect(t){return this.sub(Bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new U,Gu=new Te,Gi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),Oo.subVectors(this.max,qr),Zs.subVectors(t.a,qr),Ks.subVectors(t.b,qr),Js.subVectors(t.c,qr),ts.subVectors(Ks,Zs),es.subVectors(Js,Ks),ys.subVectors(Zs,Js);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-ys.z,ys.y,ts.z,0,-ts.x,es.z,0,-es.x,ys.z,0,-ys.x,-ts.y,ts.x,0,-es.y,es.x,0,-ys.y,ys.x,0];return!Oc(e,Zs,Ks,Js,Oo)||(e=[1,0,0,0,1,0,0,0,1],!Oc(e,Zs,Ks,Js,Oo))?!1:(Ho.crossVectors(ts,es),e=[Ho.x,Ho.y,Ho.z],Oc(e,Zs,Ks,Js,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Bo=new Gi,Zs=new U,Ks=new U,Js=new U,ts=new U,es=new U,ys=new U,qr=new U,Oo=new U,Ho=new U,_s=new U;function Oc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_s.fromArray(s,r);let a=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),c=t.dot(_s),l=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var i0=new Gi,Yr=new U,Hc=new U,Wn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Yr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Hc)),this.expandByPoint(Yr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Di=new U,Vc=new U,Vo=new U,ns=new U,Gc=new U,Go=new U,Wc=new U,ao=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vc.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),ns.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=ns.dot(this.direction),c=-ns.dot(Vo),l=ns.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Vc).addScaledVector(Vo,f),d}intersectSphere(t,e){Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,i,r){Gc.subVectors(e,t),Go.subVectors(n,t),Wc.crossVectors(Gc,Go);let o=this.direction.dot(Wc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,t);let c=a*this.direction.dot(Go.crossVectors(ns,Go));if(c<0)return null;let l=a*this.direction.dot(Gc.cross(ns));if(l<0||c+l>o)return null;let h=-a*ns.dot(Wc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,m)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,r0)}lookAt(t,e,n){let i=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),is.crossVectors(n,Nn),is.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),is.crossVectors(n,Nn)),is.normalize(),Wo.crossVectors(Nn,is),i[0]=is.x,i[4]=Wo.x,i[8]=Nn.x,i[1]=is.y,i[5]=Wo.y,i[9]=Nn.y,i[2]=is.z,i[6]=Wo.z,i[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],x=n[14],y=n[3],_=n[7],M=n[11],b=n[15],E=i[0],S=i[4],A=i[8],T=i[12],w=i[1],R=i[5],D=i[9],N=i[13],k=i[2],V=i[6],O=i[10],tt=i[14],G=i[3],ut=i[7],et=i[11],X=i[15];return r[0]=o*E+a*w+c*k+l*G,r[4]=o*S+a*R+c*V+l*ut,r[8]=o*A+a*D+c*O+l*et,r[12]=o*T+a*N+c*tt+l*X,r[1]=h*E+u*w+f*k+d*G,r[5]=h*S+u*R+f*V+d*ut,r[9]=h*A+u*D+f*O+d*et,r[13]=h*T+u*N+f*tt+d*X,r[2]=p*E+v*w+m*k+x*G,r[6]=p*S+v*R+m*V+x*ut,r[10]=p*A+v*D+m*O+x*et,r[14]=p*T+v*N+m*tt+x*X,r[3]=y*E+_*w+M*k+b*G,r[7]=y*S+_*R+M*V+b*ut,r[11]=y*A+_*D+M*O+b*et,r[15]=y*T+_*N+M*tt+b*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],x=t[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+x*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],x=t[15],y=u*m*l-v*f*l+v*c*d-a*m*d-u*c*x+a*f*x,_=p*f*l-h*m*l-p*c*d+o*m*d+h*c*x-o*f*x,M=h*v*l-p*u*l+p*a*d-o*v*d-h*a*x+o*u*x,b=p*u*c-h*v*c-p*a*f+o*v*f+h*a*m-o*u*m,E=e*y+n*_+i*M+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=y*S,t[1]=(v*f*r-u*m*r-v*i*d+n*m*d+u*i*x-n*f*x)*S,t[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*x+n*c*x)*S,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*S,t[4]=_*S,t[5]=(h*m*r-p*f*r+p*i*d-e*m*d-h*i*x+e*f*x)*S,t[6]=(p*c*r-o*m*r-p*i*l+e*m*l+o*i*x-e*c*x)*S,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*S,t[8]=M*S,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*x-e*u*x)*S,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*x+e*a*x)*S,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*S,t[12]=b*S,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*m+e*u*m)*S,t[14]=(p*a*i-o*v*i-p*n*c+e*v*c+o*n*m-e*a*m)*S,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,v=o*h,m=o*u,x=a*u,y=c*l,_=c*h,M=c*u,b=n.x,E=n.y,S=n.z;return i[0]=(1-(v+x))*b,i[1]=(d+M)*b,i[2]=(p-_)*b,i[3]=0,i[4]=(d-M)*E,i[5]=(1-(f+x))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(p+_)*S,i[9]=(m-y)*S,i[10]=(1-(f+v))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=js.set(i[0],i[1],i[2]).length(),o=js.set(i[4],i[5],i[6]).length(),a=js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ti.copy(this);let l=1/r,h=1/o,u=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Oi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,p;if(a===Oi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===_a)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Oi){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,d=(n+i)*h,p,v;if(a===Oi)p=(o+r)*u,v=-2*u;else if(a===_a)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new U,ti=new Ht,s0=new U(0,0,0),r0=new U(1,1,1),is=new U,Wo=new U,Nn=new U,Wu=new Ht,Xu=new Te,Ge=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o0=0,qu=new U,Qs=new Te,Ui=new Ht,Xo=new U,$r=new U,a0=new U,c0=new Te,Yu=new U(1,0,0),$u=new U(0,1,0),Zu=new U(0,0,1),Ku={type:"added"},l0={type:"removed"},tr={type:"childadded",child:null},Xc={type:"childremoved",child:null},ln=class s extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new Ge,n=new Te,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new le}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt($r,Xo,this.up):Ui.lookAt(Xo,$r,this.up),this.quaternion.setFromRotationMatrix(Ui),i&&(Ui.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,c0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ln.DEFAULT_UP=new U(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new U,Ni=new U,qc=new U,zi=new U,er=new U,nr=new U,Ju=new U,Yc=new U,$c=new U,Zc=new U,Kc=new Me,Jc=new Me,jc=new Me,As=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ei.subVectors(t,e),i.cross(ei);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ei.subVectors(i,e),Ni.subVectors(n,e),qc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ni),c=ei.dot(qc),l=Ni.dot(Ni),h=Ni.dot(qc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(o,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Kc.setScalar(0),Jc.setScalar(0),jc.setScalar(0),Kc.fromBufferAttribute(t,e),Jc.fromBufferAttribute(t,n),jc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(Jc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(t,e,n,i){return ei.subVectors(n,e),Ni.subVectors(t,e),ei.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ei.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;er.subVectors(i,n),nr.subVectors(r,n),Yc.subVectors(t,n);let c=er.dot(Yc),l=nr.dot(Yc);if(c<=0&&l<=0)return e.copy(n);$c.subVectors(t,i);let h=er.dot($c),u=nr.dot($c);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(er,o);Zc.subVectors(t,r);let d=er.dot(Zc),p=nr.dot(Zc);if(p>=0&&d<=p)return e.copy(r);let v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(nr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Ju.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Ju,a);let x=1/(m+v+f);return o=v*x,a=f*x,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Qc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Kp(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qc(o,r,t+1/3),this.g=Qc(o,r,t),this.b=Qc(o,r,t-1/3)}return xe.toWorkingColorSpace(this,i),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return xe.fromWorkingColorSpace(_n.copy(this),t),Math.round(Ke(_n.r*255,0,255))*65536+Math.round(Ke(_n.g*255,0,255))*256+Math.round(Ke(_n.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(_n.copy(this),e);let n=_n.r,i=_n.g,r=_n.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Se){xe.fromWorkingColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,i=_n.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(qo);let n=zc(ss.h,qo.h,e),i=zc(ss.s,qo.s,e),r=zc(ss.l,qo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Pt;Pt.NAMES=nd;var h0=0,pi=class extends hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Tr(),this.name="",this.blending=hr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pl&&(n.blendSrc=this.blendSrc),this.blendDst!==ml&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ge=class extends pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bi=u0();function u0(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(l&8388608);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function f0(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ke(s,-65504,65504),Bi.floatView[0]=s;let t=Bi.uint32View[0],e=t>>23&511;return Bi.baseTable[e]+((t&8388607)>>Bi.shiftTable[e])}function d0(s){let t=s>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[t]+(s&1023)]+Bi.exponentTable[t],Bi.floatView[0]}var Us={toHalfFloat:f0,fromHalfFloat:d0},Ye=new U,Yo=new gt,Qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Cn(e,this.array),n=Cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Cn(e,this.array),n=Cn(n,this.array),i=Cn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Cn(e,this.array),n=Cn(n,this.array),i=Cn(i,this.array),r=Cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nu&&(t.usage=this.usage),t}};var Ta=class extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Aa=class extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},p0=0,Gn=new Ht,tl=new ln,ir=new U,zn=new Gi,Zr=new Gi,sn=new U,re=class s extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?Aa:Ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return tl.lookAt(t),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(zn.min,Zr.min),zn.expandByPoint(sn),sn.addVectors(zn.max,Zr.max),zn.expandByPoint(sn)):(zn.expandByPoint(Zr.min),zn.expandByPoint(Zr.max))}zn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(t,l),sn.add(ir)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new U,c[A]=new U;let l=new U,h=new U,u=new U,f=new gt,d=new gt,p=new gt,v=new U,m=new U;function x(A,T,w){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[A].add(v),a[T].add(v),a[w].add(v),c[A].add(m),c[T].add(m),c[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,T=y.length;A<T;++A){let w=y[A],R=w.start,D=w.count;for(let N=R,k=R+D;N<k;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new U,M=new U,b=new U,E=new U;function S(A){b.fromBufferAttribute(i,A),E.copy(b);let T=a[A];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),M.crossVectors(E,T);let R=M.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,T=y.length;A<T;++A){let w=y[A],R=w.start,D=w.count;for(let N=R,k=R+D;N<k;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let x=0;x<h;x++)f[p++]=l[d++]}return new Qt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ju=new Ht,Ms=new ao,$o=new Wn,Qu=new U,Zo=new U,Ko=new U,Jo=new U,el=new U,jo=new U,tf=new U,Qo=new U,Wt=class extends ln{constructor(t=new re,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(el.fromBufferAttribute(u,t),o?jo.addScaledVector(el,h):jo.addScaledVector(el.sub(e),h))}e.add(jo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!($o.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere($o,Qu)===null||Ms.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(ju),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,b=_;M<b;M+=3){let E=a.getX(M),S=a.getX(M+1),A=a.getX(M+2);i=ta(this,x,t,n,l,h,u,E,S,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let y=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);i=ta(this,o,t,n,l,h,u,y,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,b=_;M<b;M+=3){let E=M,S=M+1,A=M+2;i=ta(this,x,t,n,l,h,u,E,S,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let y=m,_=m+1,M=m+2;i=ta(this,o,t,n,l,h,u,y,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function m0(s,t,e,n,i,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===as,a),c===null)return null;Qo.copy(a),Qo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Qo);return l<e.near||l>e.far?null:{distance:l,point:Qo.clone(),object:s}}function ta(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Zo),s.getVertexPosition(c,Ko),s.getVertexPosition(l,Jo);let h=m0(s,t,e,n,Zo,Ko,Jo,tf);if(h){let u=new U;As.getBarycoord(tf,Zo,Ko,Jo,u),i&&(h.uv=As.getInterpolatedAttribute(i,a,c,l,u,new gt)),r&&(h.uv1=As.getInterpolatedAttribute(r,a,c,l,u,new gt)),o&&(h.normal=As.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};As.getNormal(Zo,Ko,Jo,f.normal),h.face=f,h.barycoord=u}return h}var te=class s extends re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(v,m,x,y,_,M,b,E,S,A,T){let w=M/S,R=b/A,D=M/2,N=b/2,k=E/2,V=S+1,O=A+1,tt=0,G=0,ut=new U;for(let et=0;et<O;et++){let X=et*R-N;for(let lt=0;lt<V;lt++){let Tt=lt*w-D;ut[v]=Tt*y,ut[m]=X*_,ut[x]=k,l.push(ut.x,ut.y,ut.z),ut[v]=0,ut[m]=0,ut[x]=E>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(lt/S),u.push(1-et/A),tt+=1}}for(let et=0;et<A;et++)for(let X=0;X<S;X++){let lt=f+X+V*et,Tt=f+X+V*(et+1),K=f+(X+1)+V*(et+1),ht=f+(X+1)+V*et;c.push(lt,Tt,ht),c.push(Tt,K,ht),G+=6}a.addGroup(d,G,T),d+=G,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Sn(s){let t={};for(let e=0;e<s.length;e++){let n=yr(s[e]);for(let i in n)t[i]=n[i]}return t}function g0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function id(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var x0={clone:yr,merge:Sn},v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mi=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new U,ef=new gt,nf=new gt,rn=class extends mi{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sr=-90,rr=1,co=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(sr,rr,t,e);i.layers=this.layers,this.add(i);let r=new rn(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new rn(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new rn(sr,rr,t,e);a.layers=this.layers,this.add(a);let c=new rn(sr,rr,t,e);c.layers=this.layers,this.add(c);let l=new rn(sr,rr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ra=class extends cn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:mr,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_r=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ra(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:fi});r.uniforms.tEquirect.value=e;let o=new Wt(i,r),a=e.minFilter;return e.minFilter===on&&(e.minFilter=ze),new co(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},nl=new U,_0=new U,M0=new le,ni=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=nl.subVectors(n,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(nl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||M0.getNormalMatrix(t),i=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Wn,ea=new U,Cs=class{constructor(t=new ni,e=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],v=i[10],m=i[11],x=i[12],y=i[13],_=i[14],M=i[15];if(n[0].setComponents(c-r,f-l,m-d,M-x).normalize(),n[1].setComponents(c+r,f+l,m+d,M+x).normalize(),n[2].setComponents(c+o,f+h,m+p,M+y).normalize(),n[3].setComponents(c-o,f-h,m-p,M-y).normalize(),n[4].setComponents(c-a,f-u,m-v,M-_).normalize(),e===Oi)n[5].setComponents(c+a,f+u,m+v,M+_).normalize();else if(e===_a)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ea.x=i.normal.x>0?t.max.x:t.min.x,ea.y=i.normal.y>0?t.max.y:t.min.y,ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function w0(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ce=class s extends re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],v=[],m=[];for(let x=0;x<h;x++){let y=x*f-o;for(let _=0;_<l;_++){let M=_*u-r;p.push(M,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let _=y+l*x,M=y+l*(x+1),b=y+1+l*(x+1),E=y+1+l*x;d.push(_,M,E),d.push(M,b,E)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,Mm=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:b0,alphahash_pars_fragment:E0,alphamap_fragment:S0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:z0,bumpmap_pars_fragment:F0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:H0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Z0,displacementmap_vertex:K0,emissivemap_fragment:J0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:cm,fog_pars_fragment:lm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:vm,lights_phong_pars_fragment:ym,lights_physical_fragment:_m,lights_physical_pars_fragment:Mm,lights_fragment_begin:wm,lights_fragment_maps:bm,lights_fragment_end:Em,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Im,map_particle_fragment:Pm,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Nm,morphcolor_vertex:zm,morphnormal_vertex:Fm,morphtarget_pars_vertex:km,morphtarget_vertex:Bm,normal_fragment_begin:Om,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Zm,opaque_fragment:Km,packing:Jm,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:cg,skinning_pars_vertex:lg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:vg,uv_pars_vertex:yg,uv_vertex:_g,worldpos_vertex:Mg,background_vert:wg,background_frag:bg,backgroundCube_vert:Eg,backgroundCube_frag:Sg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distanceRGBA_vert:Ig,distanceRGBA_frag:Pg,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:zg,meshbasic_frag:Fg,meshlambert_vert:kg,meshlambert_frag:Bg,meshmatcap_vert:Og,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:$g,meshtoon_frag:Zg,points_vert:Kg,points_frag:Jg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:tx,sprite_frag:ex},Lt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ui={basic:{uniforms:Sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Sn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Sn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Sn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Sn([Lt.points,Lt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Sn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Sn([Lt.common,Lt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Sn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Sn([Lt.sprite,Lt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Sn([Lt.common,Lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Sn([Lt.lights,Lt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ui.physical={uniforms:Sn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var na={r:0,b:0,g:0},bs=new Ge,nx=new Ht;function ix(s,t,e,n,i,r,o){let a=new Pt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,M=p(y);M===null?x(a,c):M&&M.isColor&&(x(M,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===Ja)?(h===void 0&&(h=new Wt(new te(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:yr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bs.copy(_.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(bs)),h.material.toneMapped=xe.getTransfer(M.colorSpace)!==Re,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Wt(new Ce(2,2),new We({name:"BackgroundMaterial",uniforms:yr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(M.colorSpace)!==Re,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,_){y.getRGB(na,id(s)),n.buffers.color.setClear(na.r,na.g,na.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,x(a,c)},render:v,addToRenderList:m}}function sx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(w,R,D,N,k){let V=!1,O=u(N,D,R);r!==O&&(r=O,l(r.object)),V=d(w,N,D,k),V&&p(w,N,D,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(w,R,D,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,D){let N=D.wireframe===!0,k=n[w.id];k===void 0&&(k={},n[w.id]=k);let V=k[R.id];V===void 0&&(V={},k[R.id]=V);let O=V[N];return O===void 0&&(O=f(c()),V[N]=O),O}function f(w){let R=[],D=[],N=[];for(let k=0;k<e;k++)R[k]=0,D[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:w,attributes:{},index:null}}function d(w,R,D,N){let k=r.attributes,V=R.attributes,O=0,tt=D.getAttributes();for(let G in tt)if(tt[G].location>=0){let et=k[G],X=V[G];if(X===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),et===void 0||et.attribute!==X||X&&et.data!==X.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function p(w,R,D,N){let k={},V=R.attributes,O=0,tt=D.getAttributes();for(let G in tt)if(tt[G].location>=0){let et=V[G];et===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(et=w.instanceColor));let X={};X.attribute=et,et&&et.data&&(X.data=et.data),k[G]=X,O++}r.attributes=k,r.attributesNum=O,r.index=N}function v(){let w=r.newAttributes;for(let R=0,D=w.length;R<D;R++)w[R]=0}function m(w){x(w,0)}function x(w,R){let D=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;D[w]=1,N[w]===0&&(s.enableVertexAttribArray(w),N[w]=1),k[w]!==R&&(s.vertexAttribDivisor(w,R),k[w]=R)}function y(){let w=r.newAttributes,R=r.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==w[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function _(w,R,D,N,k,V,O){O===!0?s.vertexAttribIPointer(w,R,D,k,V):s.vertexAttribPointer(w,R,D,N,k,V)}function M(w,R,D,N){v();let k=N.attributes,V=D.getAttributes(),O=R.defaultAttributeValues;for(let tt in V){let G=V[tt];if(G.location>=0){let ut=k[tt];if(ut===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor)),ut!==void 0){let et=ut.normalized,X=ut.itemSize,lt=t.get(ut);if(lt===void 0)continue;let Tt=lt.buffer,K=lt.type,ht=lt.bytesPerElement,bt=K===s.INT||K===s.UNSIGNED_INT||ut.gpuType===kh;if(ut.isInterleavedBufferAttribute){let Mt=ut.data,Bt=Mt.stride,Gt=ut.offset;if(Mt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<G.locationSize;Ut++)x(G.location+Ut,Mt.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ut=0;Ut<G.locationSize;Ut++)m(G.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let Ut=0;Ut<G.locationSize;Ut++)_(G.location+Ut,X/G.locationSize,K,et,Bt*ht,(Gt+X/G.locationSize*Ut)*ht,bt)}else{if(ut.isInstancedBufferAttribute){for(let Mt=0;Mt<G.locationSize;Mt++)x(G.location+Mt,ut.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let Mt=0;Mt<G.locationSize;Mt++)_(G.location+Mt,X/G.locationSize,K,et,X*ht,X/G.locationSize*Mt*ht,bt)}}else if(O!==void 0){let et=O[tt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(G.location,et);break;case 3:s.vertexAttrib3fv(G.location,et);break;case 4:s.vertexAttrib4fv(G.location,et);break;default:s.vertexAttrib1fv(G.location,et)}}}}y()}function b(){A();for(let w in n){let R=n[w];for(let D in R){let N=R[D];for(let k in N)h(N[k].object),delete N[k];delete R[D]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let D in R){let N=R[D];for(let k in N)h(N[k].object),delete N[k];delete R[D]}delete n[w.id]}function S(w){for(let R in n){let D=n[R];if(D[w.id]===void 0)continue;let N=D[w.id];for(let k in N)h(N[k].object),delete N[k];delete D[w.id]}}function A(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function rx(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ox(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==pn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ii&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Mn&&!A)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:b,maxSamples:E}}function ax(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ni,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,_=y*4,M=x.clippingState||null;c.value=M,M=h(p,f,_,d);for(let b=0;b!==_;++b)M[b]=e[b];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let x=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let _=0,M=d;_!==v;++_,M+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function cx(s){let t=new WeakMap;function e(o,a){return a===ro?o.mapping=mr:a===bl&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ro||a===bl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _r(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mr=class extends mi{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cr=4,sf=[.125,.215,.35,.446,.526,.582],Rs=20,il=new Mr,rf=new Pt,sl=null,rl=0,ol=0,al=!1,Ss=(1+Math.sqrt(5))/2,or=1/Ss,of=[new U(-Ss,or,0),new U(Ss,or,0),new U(-or,0,Ss),new U(or,0,Ss),new U(0,Ss,-or),new U(0,Ss,or),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],us=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sl,rl,ol),this._renderer.xr.enabled=al,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:ke,format:pn,colorSpace:vi,depthBuffer:!1},i=af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lx(r)),this._blurMaterial=hx(r,t,e)}return i}_compileMaterial(t){let e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,il)}_sceneToCubeUV(t,e,n,i){let a=new rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(rf),h.toneMapping=di,h.autoClear=!1;let d=new ge({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),p=new Wt(new te,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(rf),v=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(a.up.set(0,c[x],0),a.lookAt(l[x],0,0)):y===1?(a.up.set(0,0,c[x]),a.lookAt(0,l[x],0)):(a.up.set(0,c[x],0),a.lookAt(0,0,l[x]));let _=this._cubeSize;ia(i,y*_,x>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===mr||t.mapping===gr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ia(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,il)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=of[(i-r-1)%of.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Wt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):Rs;m>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);let x=[],y=0;for(let S=0;S<Rs;++S){let A=S/v,T=Math.exp(-A*A/2);x.push(T),S===0?y+=T:S<m&&(y+=2*T)}for(let S=0;S<x.length;S++)x[S]=x[S]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=x,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let M=this._sizeLods[i],b=3*M*(i>_-cr?i-_+cr:0),E=4*(this._cubeSize-M);ia(e,b,E,3*M,2*M),c.setRenderTarget(e),c.render(u,il)}};function lx(s){let t=[],e=[],n=[],i=s,r=s-cr+1+sf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-cr?c=sf[o-s+cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,m=2,x=1,y=new Float32Array(v*p*d),_=new Float32Array(m*p*d),M=new Float32Array(x*p*d);for(let E=0;E<d;E++){let S=E%3*2/3-1,A=E>2?0:-1,T=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];y.set(T,v*p*E),_.set(f,m*p*E);let w=[E,E,E,E,E,E];M.set(w,x*p*E)}let b=new re;b.setAttribute("position",new Qt(y,v)),b.setAttribute("uv",new Qt(_,m)),b.setAttribute("faceIndex",new Qt(M,x)),t.push(b),i>cr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function af(s,t,e){let n=new Je(s,t,e);return n.texture.mapping=Ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ia(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function hx(s,t,e){let n=new Float32Array(Rs),i=new U(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function cf(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function lf(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function ux(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ro||c===bl,h=c===mr||c===gr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new us(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new us(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Qr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function dx(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let v=f.morphAttributes[p];for(let m=0,x=v.length;m<x;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let v=d[p];for(let m=0,x=v.length;m<x;m++)t.update(v[m],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let _=0,M=y.length;_<M;_+=3){let b=y[_+0],E=y[_+1],S=y[_+2];f.push(b,E,E,S,S,b)}}else if(p!==void 0){let y=p.array;v=p.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let b=_+0,E=_+1,S=_+2;f.push(b,E,E,S,S,b)}}else return;let m=new(ed(f)?Aa:Ta)(f,1);m.version=v;let x=r.get(u);x&&t.remove(x),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function px(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x];e.update(m,n,1)}function u(f,d,p,v){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)l(f[x]/o,d[x],v[x]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let x=0;for(let y=0;y<p;y++)x+=d[y]*v[y];e.update(x,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gx(s,t,e){let n=new WeakMap,i=new Me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let T=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let M=a.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*b*4*u),S=new Ea(E,M,b,u);S.type=Mn,S.needsUpdate=!0;let A=_*4;for(let w=0;w<u;w++){let R=m[w],D=x[w],N=y[w],k=M*b*4*w;for(let V=0;V<R.count;V++){let O=V*A;d===!0&&(i.fromBufferAttribute(R,V),E[k+O+0]=i.x,E[k+O+1]=i.y,E[k+O+2]=i.z,E[k+O+3]=0),p===!0&&(i.fromBufferAttribute(D,V),E[k+O+4]=i.x,E[k+O+5]=i.y,E[k+O+6]=i.z,E[k+O+7]=0),v===!0&&(i.fromBufferAttribute(N,V),E[k+O+8]=i.x,E[k+O+9]=i.y,E[k+O+10]=i.z,E[k+O+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:S,size:new gt(M,b)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function xx(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var wr=class extends cn{constructor(t,e,n,i,r,o,a,c,l,h=ur){if(h!==ur&&h!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ur&&(n=Vi),n===void 0&&h===vr&&(n=xr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:kn,this.minFilter=c!==void 0?c:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rd=new cn,hf=new wr(1,1),od=new Ea,ad=new th,cd=new Ra,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function Ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=uf[i];if(r===void 0&&(r=new Float32Array(i),uf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function tc(s,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),Qe(e,t)}}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),Qe(e,t)}}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),Qe(e,t)}}function wx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;mf.set(n),s.uniformMatrix2fv(this.addr,!1,mf),Qe(e,n)}}function bx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;pf.set(n),s.uniformMatrix3fv(this.addr,!1,pf),Qe(e,n)}}function Ex(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;df.set(n),s.uniformMatrix4fv(this.addr,!1,df),Qe(e,n)}}function Sx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),Qe(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),Qe(e,t)}}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),Qe(e,t)}}function Cx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),Qe(e,t)}}function Px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),Qe(e,t)}}function Lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),Qe(e,t)}}function Dx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hf.compareFunction=td,r=hf):r=rd,e.setTexture2D(t||r,i)}function Ux(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ad,i)}function Nx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cd,i)}function zx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||od,i)}function Fx(s){switch(s){case 5126:return vx;case 35664:return yx;case 35665:return _x;case 35666:return Mx;case 35674:return wx;case 35675:return bx;case 35676:return Ex;case 5124:case 35670:return Sx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Ix;case 36295:return Px;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return zx}}function kx(s,t){s.uniform1fv(this.addr,t)}function Bx(s,t){let e=Ar(t,this.size,2);s.uniform2fv(this.addr,e)}function Ox(s,t){let e=Ar(t,this.size,3);s.uniform3fv(this.addr,e)}function Hx(s,t){let e=Ar(t,this.size,4);s.uniform4fv(this.addr,e)}function Vx(s,t){let e=Ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Gx(s,t){let e=Ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wx(s,t){let e=Ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Xx(s,t){s.uniform1iv(this.addr,t)}function qx(s,t){s.uniform2iv(this.addr,t)}function Yx(s,t){s.uniform3iv(this.addr,t)}function $x(s,t){s.uniform4iv(this.addr,t)}function Zx(s,t){s.uniform1uiv(this.addr,t)}function Kx(s,t){s.uniform2uiv(this.addr,t)}function Jx(s,t){s.uniform3uiv(this.addr,t)}function jx(s,t){s.uniform4uiv(this.addr,t)}function Qx(s,t,e){let n=this.cache,i=t.length,r=tc(e,i);je(n,r)||(s.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||rd,r[o])}function t1(s,t,e){let n=this.cache,i=t.length,r=tc(e,i);je(n,r)||(s.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ad,r[o])}function e1(s,t,e){let n=this.cache,i=t.length,r=tc(e,i);je(n,r)||(s.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||cd,r[o])}function n1(s,t,e){let n=this.cache,i=t.length,r=tc(e,i);je(n,r)||(s.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||od,r[o])}function i1(s){switch(s){case 5126:return kx;case 35664:return Bx;case 35665:return Ox;case 35666:return Hx;case 35674:return Vx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return $x;case 5125:return Zx;case 36294:return Kx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}var eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fx(e.type)}},nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i1(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function gf(s,t){s.seq.push(t),s.map[t.id]=t}function s1(s,t,e){let n=s.name,i=n.length;for(cl.lastIndex=0;;){let r=cl.exec(n),o=cl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){gf(e,l===void 0?new eh(a,s,t):new nh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new ih(a),gf(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);s1(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function xf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var r1=37297,o1=0;function a1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var vf=new le;function c1(s){xe._getMatrix(vf,xe.workingColorSpace,s);let t=`mat3( ${vf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case ja:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function yf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+a1(s.getShaderSource(t),o)}else return i}function l1(s,t){let e=c1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function h1(s,t){let e;switch(t){case Lp:e="Linear";break;case Dp:e="Reinhard";break;case Up:e="Cineon";break;case Np:e="ACESFilmic";break;case Fp:e="AgX";break;case kp:e="Neutral";break;case zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sa=new U;function u1(){xe.getLuminanceCoefficients(sa);let s=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function d1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function p1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function to(s){return s!==""}function _f(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(s){return s.replace(m1,x1)}var g1=new Map;function x1(s,t){let e=se[t];if(e===void 0){let n=g1.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sh(e)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(s){return s.replace(v1,y1)}function y1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===zh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function M1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case Ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function b1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ip:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function E1(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function S1(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=_1(e),l=M1(e),h=w1(e),u=b1(e),f=E1(e),d=f1(e),p=d1(r),v=i.createProgram(),m,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(to).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(to).join(`
`),x.length>0&&(x+=`
`)):(m=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),x=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?se.tonemapping_pars_fragment:"",e.toneMapping!==di?h1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,l1("linearToOutputTexel",e.outputColorSpace),u1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),o=sh(o),o=_f(o,e),o=Mf(o,e),a=sh(a),a=_f(a,e),a=Mf(a,e),o=wf(o),a=wf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=y+m+o,M=y+x+a,b=xf(i,i.VERTEX_SHADER,_),E=xf(i,i.FRAGMENT_SHADER,M);i.attachShader(v,b),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(R){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(b).trim(),k=i.getShaderInfoLog(E).trim(),V=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,E);else{let tt=yf(i,b,"vertex"),G=yf(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+tt+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||k==="")&&(O=!1);O&&(R.diagnostics={runnable:V,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:x}})}i.deleteShader(b),i.deleteShader(E),A=new dr(i,v),T=p1(i,v)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,r1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}var T1=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oh(t),e.set(t,n)),n}},oh=class{constructor(t){this.id=T1++,this.code=t,this.usedTimes=0}};function A1(s,t,e,n,i,r,o){let a=new Sa,c=new rh,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,w,R,D,N){let k=D.fog,V=N.geometry,O=T.isMeshStandardMaterial?D.environment:null,tt=(T.isMeshStandardMaterial?e:t).get(T.envMap||O),G=tt&&tt.mapping===Ja?tt.image.height:null,ut=p[T.type];T.precision!==null&&(d=i.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let et=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,X=et!==void 0?et.length:0,lt=0;V.morphAttributes.position!==void 0&&(lt=1),V.morphAttributes.normal!==void 0&&(lt=2),V.morphAttributes.color!==void 0&&(lt=3);let Tt,K,ht,bt;if(ut){let ue=ui[ut];Tt=ue.vertexShader,K=ue.fragmentShader}else Tt=T.vertexShader,K=T.fragmentShader,c.update(T),ht=c.getVertexShaderID(T),bt=c.getFragmentShaderID(T);let Mt=s.getRenderTarget(),Bt=s.state.buffers.depth.getReversed(),Gt=N.isInstancedMesh===!0,Ut=N.isBatchedMesh===!0,Kt=!!T.map,ft=!!T.matcap,vt=!!tt,z=!!T.aoMap,Ot=!!T.lightMap,yt=!!T.bumpMap,St=!!T.normalMap,_t=!!T.displacementMap,Xt=!!T.emissiveMap,At=!!T.metalnessMap,P=!!T.roughnessMap,C=T.anisotropy>0,Z=T.clearcoat>0,it=T.dispersion>0,mt=T.iridescence>0,ot=T.sheen>0,kt=T.transmission>0,It=C&&!!T.anisotropyMap,L=Z&&!!T.clearcoatMap,H=Z&&!!T.clearcoatNormalMap,B=Z&&!!T.clearcoatRoughnessMap,W=mt&&!!T.iridescenceMap,at=mt&&!!T.iridescenceThicknessMap,xt=ot&&!!T.sheenColorMap,dt=ot&&!!T.sheenRoughnessMap,Ft=!!T.specularMap,Rt=!!T.specularColorMap,ae=!!T.specularIntensityMap,F=kt&&!!T.transmissionMap,rt=kt&&!!T.thicknessMap,$=!!T.gradientMap,nt=!!T.alphaMap,Ct=T.alphaTest>0,wt=!!T.alphaHash,Jt=!!T.extensions,_e=di;T.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(_e=s.toneMapping);let He={shaderID:ut,shaderType:T.type,shaderName:T.name,vertexShader:Tt,fragmentShader:K,defines:T.defines,customVertexShaderID:ht,customFragmentShaderID:bt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&N._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&N.instanceColor!==null,instancingMorph:Gt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:vi,alphaToCoverage:!!T.alphaToCoverage,map:Kt,matcap:ft,envMap:vt,envMapMode:vt&&tt.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:Ot,bumpMap:yt,normalMap:St,displacementMap:f&&_t,emissiveMap:Xt,normalMapObjectSpace:St&&T.normalMapType===Vp,normalMapTangentSpace:St&&T.normalMapType===Xh,metalnessMap:At,roughnessMap:P,anisotropy:C,anisotropyMap:It,clearcoat:Z,clearcoatMap:L,clearcoatNormalMap:H,clearcoatRoughnessMap:B,dispersion:it,iridescence:mt,iridescenceMap:W,iridescenceThicknessMap:at,sheen:ot,sheenColorMap:xt,sheenRoughnessMap:dt,specularMap:Ft,specularColorMap:Rt,specularIntensityMap:ae,transmission:kt,transmissionMap:F,thicknessMap:rt,gradientMap:$,opaque:T.transparent===!1&&T.blending===hr&&T.alphaToCoverage===!1,alphaMap:nt,alphaTest:Ct,alphaHash:wt,combine:T.combine,mapUv:Kt&&v(T.map.channel),aoMapUv:z&&v(T.aoMap.channel),lightMapUv:Ot&&v(T.lightMap.channel),bumpMapUv:yt&&v(T.bumpMap.channel),normalMapUv:St&&v(T.normalMap.channel),displacementMapUv:_t&&v(T.displacementMap.channel),emissiveMapUv:Xt&&v(T.emissiveMap.channel),metalnessMapUv:At&&v(T.metalnessMap.channel),roughnessMapUv:P&&v(T.roughnessMap.channel),anisotropyMapUv:It&&v(T.anisotropyMap.channel),clearcoatMapUv:L&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:H&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:dt&&v(T.sheenRoughnessMap.channel),specularMapUv:Ft&&v(T.specularMap.channel),specularColorMapUv:Rt&&v(T.specularColorMap.channel),specularIntensityMapUv:ae&&v(T.specularIntensityMap.channel),transmissionMapUv:F&&v(T.transmissionMap.channel),thicknessMapUv:rt&&v(T.thicknessMap.channel),alphaMapUv:nt&&v(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(St||C),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Kt||nt),fog:!!k,useFog:T.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Bt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:lt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:Kt&&T.map.isVideoTexture===!0&&xe.getTransfer(T.map.colorSpace)===Re,decodeVideoTextureEmissive:Xt&&T.emissiveMap.isVideoTexture===!0&&xe.getTransfer(T.emissiveMap.colorSpace)===Re,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===me,flipSided:T.side===an,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Jt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&T.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function x(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)w.push(R),w.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(y(w,T),_(w,T),w.push(s.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function y(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function _(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){let w=p[T.type],R;if(w){let D=ui[w];R=x0.clone(D.uniforms)}else R=T.uniforms;return R}function b(T,w){let R;for(let D=0,N=h.length;D<N;D++){let k=h[D];if(k.cacheKey===w){R=k,++R.usedTimes;break}}return R===void 0&&(R=new S1(s,w,T,r),h.push(R)),R}function E(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function S(T){c.remove(T)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:b,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:A}}function R1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function C1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ef(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Sf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,v,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=d,x.groupOrder=p,x.renderOrder=u.renderOrder,x.z=v,x.group=m),t++,x}function a(u,f,d,p,v,m){let x=o(u,f,d,p,v,m);d.transmission>0?n.push(x):d.transparent===!0?i.push(x):e.push(x)}function c(u,f,d,p,v,m){let x=o(u,f,d,p,v,m);d.transmission>0?n.unshift(x):d.transparent===!0?i.unshift(x):e.unshift(x)}function l(u,f){e.length>1&&e.sort(u||C1),n.length>1&&n.sort(f||Ef),i.length>1&&i.sort(f||Ef)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function I1(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Sf,s.set(n,[o])):i>=r.length?(o=new Sf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function P1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Pt};break;case"SpotLight":e={position:new U,direction:new U,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function L1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var D1=0;function U1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function N1(s){let t=new P1,e=L1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new Ht,o=new Ht;function a(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,v=0,m=0,x=0,y=0,_=0,M=0,b=0,E=0,S=0;l.sort(U1);for(let T=0,w=l.length;T<w;T++){let R=l[T],D=R.color,N=R.intensity,k=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],N);S++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,G=e.get(R);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=O,d++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(D).multiplyScalar(N),O.distance=k,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[v]=O;let tt=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,tt.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=tt.matrix,R.castShadow){let G=e.get(R);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=V,M++}v++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(D).multiplyScalar(N),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=O,m++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let tt=R.shadow,G=e.get(R);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,G.shadowCameraNear=tt.camera.near,G.shadowCameraFar=tt.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=R.shadow.matrix,_++}n.point[p]=O,p++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(N),O.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[x]=O,x++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==x||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==M||A.numSpotMaps!==b||A.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,A.directionalLength=d,A.pointLength=p,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=x,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=M,A.numSpotMaps=b,A.numLightProbes=S,n.version=D1++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0,m=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Tf(s){let t=new N1(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function z1(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Tf(s),t.set(i,[a])):r>=o.length?(a=new Tf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ah=class extends pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ch=class extends pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`;function B1(s,t,e){let n=new Cs,i=new gt,r=new gt,o=new Me,a=new ah({depthPacking:Hp}),c=new ch,l={},h=e.maxTextureSize,u={[as]:an,[an]:as,[me]:me},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:F1,fragmentShader:k1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new re;p.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Wt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gf;let x=this.type;this.render=function(E,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=s.getRenderTarget(),w=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(fi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=x!==ki&&this.type===ki,k=x===ki&&this.type!==ki;for(let V=0,O=E.length;V<O;V++){let tt=E[V],G=tt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ut=G.getFrameExtents();if(i.multiply(ut),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ut.x),i.x=r.x*ut.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ut.y),i.y=r.y*ut.y,G.mapSize.y=r.y)),G.map===null||N===!0||k===!0){let X=this.type!==ki?{minFilter:kn,magFilter:kn}:{};G.map!==null&&G.map.dispose(),G.map=new Je(i.x,i.y,X),G.map.texture.name=tt.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let et=G.getViewportCount();for(let X=0;X<et;X++){let lt=G.getViewport(X);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),D.viewport(o),G.updateMatrices(tt,X),n=G.getFrustum(),M(S,A,G.camera,tt,this.type)}G.isPointLightShadow!==!0&&this.type===ki&&y(G,A),G.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(T,w,R)};function y(E,S){let A=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Je(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(S,null,A,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(S,null,A,d,v,null)}function _(E,S,A,T){let w=null,R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)w=R;else if(w=A.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let D=w.uuid,N=S.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let V=k[N];V===void 0&&(V=w.clone(),k[N]=V,S.addEventListener("dispose",b)),w=V}if(w.visible=S.visible,w.wireframe=S.wireframe,T===ki?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=A}return w}function M(E,S,A,T,w){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===ki)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let N=t.update(E),k=E.material;if(Array.isArray(k)){let V=N.groups;for(let O=0,tt=V.length;O<tt;O++){let G=V[O],ut=k[G.materialIndex];if(ut&&ut.visible){let et=_(E,ut,T,w);E.onBeforeShadow(s,E,S,A,N,et,G),s.renderBufferDirect(A,null,N,et,E,G),E.onAfterShadow(s,E,S,A,N,et,G)}}}else if(k.visible){let V=_(E,k,T,w);E.onBeforeShadow(s,E,S,A,N,V,null),s.renderBufferDirect(A,null,N,V,E,null),E.onAfterShadow(s,E,S,A,N,V,null)}}let D=E.children;for(let N=0,k=D.length;N<k;N++)M(D[N],S,A,T,w)}function b(E){E.target.removeEventListener("dispose",b);for(let A in l){let T=l[A],w=E.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var O1={[gl]:xl,[vl]:Ml,[yl]:wl,[pr]:_l,[xl]:gl,[Ml]:vl,[wl]:yl,[_l]:pr};function H1(s,t){function e(){let F=!1,rt=new Me,$=null,nt=new Me(0,0,0,0);return{setMask:function(Ct){$!==Ct&&!F&&(s.colorMask(Ct,Ct,Ct,Ct),$=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,wt,Jt,_e,He){He===!0&&(Ct*=_e,wt*=_e,Jt*=_e),rt.set(Ct,wt,Jt,_e),nt.equals(rt)===!1&&(s.clearColor(Ct,wt,Jt,_e),nt.copy(rt))},reset:function(){F=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,$=null,nt=null,Ct=null;return{setReversed:function(wt){if(rt!==wt){let Jt=t.get("EXT_clip_control");rt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let _e=Ct;Ct=null,this.setClear(_e)}rt=wt},getReversed:function(){return rt},setTest:function(wt){wt?Mt(s.DEPTH_TEST):Bt(s.DEPTH_TEST)},setMask:function(wt){$!==wt&&!F&&(s.depthMask(wt),$=wt)},setFunc:function(wt){if(rt&&(wt=O1[wt]),nt!==wt){switch(wt){case gl:s.depthFunc(s.NEVER);break;case xl:s.depthFunc(s.ALWAYS);break;case vl:s.depthFunc(s.LESS);break;case pr:s.depthFunc(s.LEQUAL);break;case yl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case Ml:s.depthFunc(s.GREATER);break;case wl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=wt}},setLocked:function(wt){F=wt},setClear:function(wt){Ct!==wt&&(rt&&(wt=1-wt),s.clearDepth(wt),Ct=wt)},reset:function(){F=!1,$=null,nt=null,Ct=null,rt=!1}}}function i(){let F=!1,rt=null,$=null,nt=null,Ct=null,wt=null,Jt=null,_e=null,He=null;return{setTest:function(ue){F||(ue?Mt(s.STENCIL_TEST):Bt(s.STENCIL_TEST))},setMask:function(ue){rt!==ue&&!F&&(s.stencilMask(ue),rt=ue)},setFunc:function(ue,nn,dn){($!==ue||nt!==nn||Ct!==dn)&&(s.stencilFunc(ue,nn,dn),$=ue,nt=nn,Ct=dn)},setOp:function(ue,nn,dn){(wt!==ue||Jt!==nn||_e!==dn)&&(s.stencilOp(ue,nn,dn),wt=ue,Jt=nn,_e=dn)},setLocked:function(ue){F=ue},setClear:function(ue){He!==ue&&(s.clearStencil(ue),He=ue)},reset:function(){F=!1,rt=null,$=null,nt=null,Ct=null,wt=null,Jt=null,_e=null,He=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,x=null,y=null,_=null,M=null,b=null,E=null,S=new Pt(0,0,0),A=0,T=!1,w=null,R=null,D=null,N=null,k=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,tt=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=tt>=2);let ut=null,et={},X=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),Tt=new Me().fromArray(X),K=new Me().fromArray(lt);function ht(F,rt,$,nt){let Ct=new Uint8Array(4),wt=s.createTexture();s.bindTexture(F,wt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Jt=0;Jt<$;Jt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(rt+Jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return wt}let bt={};bt[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(s.DEPTH_TEST),o.setFunc(pr),yt(!1),St(Cu),Mt(s.CULL_FACE),z(fi);function Mt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Bt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Gt(F,rt){return u[F]!==rt?(s.bindFramebuffer(F,rt),u[F]=rt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=rt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ut(F,rt){let $=d,nt=!1;if(F){$=f.get(rt),$===void 0&&($=[],f.set(rt,$));let Ct=F.textures;if($.length!==Ct.length||$[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,Jt=Ct.length;wt<Jt;wt++)$[wt]=s.COLOR_ATTACHMENT0+wt;$.length=Ct.length,nt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,nt=!0);nt&&s.drawBuffers($)}function Kt(F){return p!==F?(s.useProgram(F),p=F,!0):!1}let ft={[Ts]:s.FUNC_ADD,[dp]:s.FUNC_SUBTRACT,[pp]:s.FUNC_REVERSE_SUBTRACT};ft[mp]=s.MIN,ft[gp]=s.MAX;let vt={[xp]:s.ZERO,[vp]:s.ONE,[yp]:s.SRC_COLOR,[pl]:s.SRC_ALPHA,[Sp]:s.SRC_ALPHA_SATURATE,[bp]:s.DST_COLOR,[Mp]:s.DST_ALPHA,[_p]:s.ONE_MINUS_SRC_COLOR,[ml]:s.ONE_MINUS_SRC_ALPHA,[Ep]:s.ONE_MINUS_DST_COLOR,[wp]:s.ONE_MINUS_DST_ALPHA,[Tp]:s.CONSTANT_COLOR,[Ap]:s.ONE_MINUS_CONSTANT_COLOR,[Rp]:s.CONSTANT_ALPHA,[Cp]:s.ONE_MINUS_CONSTANT_ALPHA};function z(F,rt,$,nt,Ct,wt,Jt,_e,He,ue){if(F===fi){v===!0&&(Bt(s.BLEND),v=!1);return}if(v===!1&&(Mt(s.BLEND),v=!0),F!==fp){if(F!==m||ue!==T){if((x!==Ts||M!==Ts)&&(s.blendEquation(s.FUNC_ADD),x=Ts,M=Ts),ue)switch(F){case hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cs:s.blendFunc(s.ONE,s.ONE);break;case Iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ls:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ls:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,b=null,E=null,S.set(0,0,0),A=0,m=F,T=ue}return}Ct=Ct||rt,wt=wt||$,Jt=Jt||nt,(rt!==x||Ct!==M)&&(s.blendEquationSeparate(ft[rt],ft[Ct]),x=rt,M=Ct),($!==y||nt!==_||wt!==b||Jt!==E)&&(s.blendFuncSeparate(vt[$],vt[nt],vt[wt],vt[Jt]),y=$,_=nt,b=wt,E=Jt),(_e.equals(S)===!1||He!==A)&&(s.blendColor(_e.r,_e.g,_e.b,He),S.copy(_e),A=He),m=F,T=!1}function Ot(F,rt){F.side===me?Bt(s.CULL_FACE):Mt(s.CULL_FACE);let $=F.side===an;rt&&($=!$),yt($),F.blending===hr&&F.transparent===!1?z(fi):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let nt=F.stencilWrite;a.setTest(nt),nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):Bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(F){w!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),w=F)}function St(F){F!==hp?(Mt(s.CULL_FACE),F!==R&&(F===Cu?s.cullFace(s.BACK):F===up?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Bt(s.CULL_FACE),R=F}function _t(F){F!==D&&(O&&s.lineWidth(F),D=F)}function Xt(F,rt,$){F?(Mt(s.POLYGON_OFFSET_FILL),(N!==rt||k!==$)&&(s.polygonOffset(rt,$),N=rt,k=$)):Bt(s.POLYGON_OFFSET_FILL)}function At(F){F?Mt(s.SCISSOR_TEST):Bt(s.SCISSOR_TEST)}function P(F){F===void 0&&(F=s.TEXTURE0+V-1),ut!==F&&(s.activeTexture(F),ut=F)}function C(F,rt,$){$===void 0&&(ut===null?$=s.TEXTURE0+V-1:$=ut);let nt=et[$];nt===void 0&&(nt={type:void 0,texture:void 0},et[$]=nt),(nt.type!==F||nt.texture!==rt)&&(ut!==$&&(s.activeTexture($),ut=$),s.bindTexture(F,rt||bt[F]),nt.type=F,nt.texture=rt)}function Z(){let F=et[ut];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function L(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(F){Tt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Tt.copy(F))}function dt(F){K.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function Ft(F,rt){let $=l.get(rt);$===void 0&&($=new WeakMap,l.set(rt,$));let nt=$.get(F);nt===void 0&&(nt=s.getUniformBlockIndex(rt,F.name),$.set(F,nt))}function Rt(F,rt){let nt=l.get(rt).get(F);c.get(rt)!==nt&&(s.uniformBlockBinding(rt,nt,F.__bindingPointIndex),c.set(rt,nt))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ut=null,et={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,x=null,y=null,_=null,M=null,b=null,E=null,S=new Pt(0,0,0),A=0,T=!1,w=null,R=null,D=null,N=null,k=null,Tt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Bt,bindFramebuffer:Gt,drawBuffers:Ut,useProgram:Kt,setBlending:z,setMaterial:Ot,setFlipSided:yt,setCullFace:St,setLineWidth:_t,setPolygonOffset:Xt,setScissorTest:At,activeTexture:P,bindTexture:C,unbindTexture:Z,compressedTexImage2D:it,compressedTexImage3D:mt,texImage2D:W,texImage3D:at,updateUBOMapping:Ft,uniformBlockBinding:Rt,texStorage2D:H,texStorage3D:B,texSubImage2D:ot,texSubImage3D:kt,compressedTexSubImage2D:It,compressedTexSubImage3D:L,scissor:xt,viewport:dt,reset:ae}}function Af(s,t,e,n){let i=V1(n);switch(e){case $f:return s*t;case Kf:return s*t;case Jf:return s*t*2;case Hh:return s*t/i.components*i.byteLength;case Vh:return s*t/i.components*i.byteLength;case jf:return s*t*2/i.components*i.byteLength;case Gh:return s*t*2/i.components*i.byteLength;case Zf:return s*t*3/i.components*i.byteLength;case pn:return s*t*4/i.components*i.byteLength;case Wh:return s*t*4/i.components*i.byteLength;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Rl:return Math.max(s,16)*Math.max(t,8)/4;case Sl:case Al:return Math.max(s,8)*Math.max(t,8)/2;case Cl:case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case va:case ql:case Yl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Qf:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zl:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V1(s){switch(s){case ii:case Xf:return{byteLength:1,components:1};case oo:case qf:case ke:return{byteLength:2,components:1};case Bh:case Oh:return{byteLength:2,components:4};case Vi:case kh:case Mn:return{byteLength:4,components:1};case Yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function G1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,C){return d?new OffscreenCanvas(P,C):wa("canvas")}function v(P,C,Z){let it=1,mt=At(P);if((mt.width>Z||mt.height>Z)&&(it=Z/Math.max(mt.width,mt.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ot=Math.floor(it*mt.width),kt=Math.floor(it*mt.height);u===void 0&&(u=p(ot,kt));let It=C?p(ot,kt):u;return It.width=ot,It.height=kt,It.getContext("2d").drawImage(P,0,0,ot,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ot+"x"+kt+")."),It}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function m(P){return P.generateMipmaps}function x(P){s.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,C,Z,it,mt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ot=C;if(C===s.RED&&(Z===s.FLOAT&&(ot=s.R32F),Z===s.HALF_FLOAT&&(ot=s.R16F),Z===s.UNSIGNED_BYTE&&(ot=s.R8)),C===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ot=s.R8UI),Z===s.UNSIGNED_SHORT&&(ot=s.R16UI),Z===s.UNSIGNED_INT&&(ot=s.R32UI),Z===s.BYTE&&(ot=s.R8I),Z===s.SHORT&&(ot=s.R16I),Z===s.INT&&(ot=s.R32I)),C===s.RG&&(Z===s.FLOAT&&(ot=s.RG32F),Z===s.HALF_FLOAT&&(ot=s.RG16F),Z===s.UNSIGNED_BYTE&&(ot=s.RG8)),C===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ot=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ot=s.RG16UI),Z===s.UNSIGNED_INT&&(ot=s.RG32UI),Z===s.BYTE&&(ot=s.RG8I),Z===s.SHORT&&(ot=s.RG16I),Z===s.INT&&(ot=s.RG32I)),C===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),Z===s.UNSIGNED_INT&&(ot=s.RGB32UI),Z===s.BYTE&&(ot=s.RGB8I),Z===s.SHORT&&(ot=s.RGB16I),Z===s.INT&&(ot=s.RGB32I)),C===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ot=s.RGBA32UI),Z===s.BYTE&&(ot=s.RGBA8I),Z===s.SHORT&&(ot=s.RGBA16I),Z===s.INT&&(ot=s.RGBA32I)),C===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),C===s.RGBA){let kt=mt?ja:xe.getTransfer(it);Z===s.FLOAT&&(ot=s.RGBA32F),Z===s.HALF_FLOAT&&(ot=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ot=kt===Re?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function M(P,C){let Z;return P?C===null||C===Vi||C===xr?Z=s.DEPTH24_STENCIL8:C===Mn?Z=s.DEPTH32F_STENCIL8:C===oo&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Vi||C===xr?Z=s.DEPTH_COMPONENT24:C===Mn?Z=s.DEPTH_COMPONENT32F:C===oo&&(Z=s.DEPTH_COMPONENT16),Z}function b(P,C){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==kn&&P.minFilter!==ze?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function E(P){let C=P.target;C.removeEventListener("dispose",E),A(C),C.isVideoTexture&&h.delete(C)}function S(P){let C=P.target;C.removeEventListener("dispose",S),w(C)}function A(P){let C=n.get(P);if(C.__webglInit===void 0)return;let Z=P.source,it=f.get(Z);if(it){let mt=it[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&T(P),Object.keys(it).length===0&&f.delete(Z)}n.remove(P)}function T(P){let C=n.get(P);s.deleteTexture(C.__webglTexture);let Z=P.source,it=f.get(Z);delete it[C.__cacheKey],o.memory.textures--}function w(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(C.__webglFramebuffer[it]))for(let mt=0;mt<C.__webglFramebuffer[it].length;mt++)s.deleteFramebuffer(C.__webglFramebuffer[it][mt]);else s.deleteFramebuffer(C.__webglFramebuffer[it]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[it])}else{if(Array.isArray(C.__webglFramebuffer))for(let it=0;it<C.__webglFramebuffer.length;it++)s.deleteFramebuffer(C.__webglFramebuffer[it]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let it=0;it<C.__webglColorRenderbuffer.length;it++)C.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[it]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Z=P.textures;for(let it=0,mt=Z.length;it<mt;it++){let ot=n.get(Z[it]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(Z[it])}n.remove(P)}let R=0;function D(){R=0}function N(){let P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function k(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function V(P,C){let Z=n.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){let it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Z,P,C);return}}e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+C)}function O(P,C){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){K(Z,P,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+C)}function tt(P,C){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){K(Z,P,C);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+C)}function G(P,C){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ht(Z,P,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+C)}let ut={[mn]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[El]:s.MIRRORED_REPEAT},et={[kn]:s.NEAREST,[Bp]:s.NEAREST_MIPMAP_NEAREST,[ko]:s.NEAREST_MIPMAP_LINEAR,[ze]:s.LINEAR,[Dc]:s.LINEAR_MIPMAP_NEAREST,[on]:s.LINEAR_MIPMAP_LINEAR},X={[Gp]:s.NEVER,[Zp]:s.ALWAYS,[Wp]:s.LESS,[td]:s.LEQUAL,[Xp]:s.EQUAL,[$p]:s.GEQUAL,[qp]:s.GREATER,[Yp]:s.NOTEQUAL};function lt(P,C){if(C.type===Mn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ze||C.magFilter===Dc||C.magFilter===ko||C.magFilter===on||C.minFilter===ze||C.minFilter===Dc||C.minFilter===ko||C.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ut[C.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ut[C.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ut[C.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,et[C.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,et[C.minFilter]),C.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,X[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===kn||C.minFilter!==ko&&C.minFilter!==on||C.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Tt(P,C){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",E));let it=C.source,mt=f.get(it);mt===void 0&&(mt={},f.set(it,mt));let ot=k(C);if(ot!==P.__cacheKey){mt[ot]===void 0&&(mt[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),mt[ot].usedTimes++;let kt=mt[P.__cacheKey];kt!==void 0&&(mt[P.__cacheKey].usedTimes--,kt.usedTimes===0&&T(C)),P.__cacheKey=ot,P.__webglTexture=mt[ot].texture}return Z}function K(P,C,Z){let it=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(it=s.TEXTURE_3D);let mt=Tt(P,C),ot=C.source;e.bindTexture(it,P.__webglTexture,s.TEXTURE0+Z);let kt=n.get(ot);if(ot.version!==kt.__version||mt===!0){e.activeTexture(s.TEXTURE0+Z);let It=xe.getPrimaries(xe.workingColorSpace),L=C.colorSpace===os?null:xe.getPrimaries(C.colorSpace),H=C.colorSpace===os||It===L?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let B=v(C.image,!1,i.maxTextureSize);B=Xt(C,B);let W=r.convert(C.format,C.colorSpace),at=r.convert(C.type),xt=_(C.internalFormat,W,at,C.colorSpace,C.isVideoTexture);lt(it,C);let dt,Ft=C.mipmaps,Rt=C.isVideoTexture!==!0,ae=kt.__version===void 0||mt===!0,F=ot.dataReady,rt=b(C,B);if(C.isDepthTexture)xt=M(C.format===vr,C.type),ae&&(Rt?e.texStorage2D(s.TEXTURE_2D,1,xt,B.width,B.height):e.texImage2D(s.TEXTURE_2D,0,xt,B.width,B.height,0,W,at,null));else if(C.isDataTexture)if(Ft.length>0){Rt&&ae&&e.texStorage2D(s.TEXTURE_2D,rt,xt,Ft[0].width,Ft[0].height);for(let $=0,nt=Ft.length;$<nt;$++)dt=Ft[$],Rt?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,dt.width,dt.height,W,at,dt.data):e.texImage2D(s.TEXTURE_2D,$,xt,dt.width,dt.height,0,W,at,dt.data);C.generateMipmaps=!1}else Rt?(ae&&e.texStorage2D(s.TEXTURE_2D,rt,xt,B.width,B.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,B.width,B.height,W,at,B.data)):e.texImage2D(s.TEXTURE_2D,0,xt,B.width,B.height,0,W,at,B.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Rt&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,xt,Ft[0].width,Ft[0].height,B.depth);for(let $=0,nt=Ft.length;$<nt;$++)if(dt=Ft[$],C.format!==pn)if(W!==null)if(Rt){if(F)if(C.layerUpdates.size>0){let Ct=Af(dt.width,dt.height,C.format,C.type);for(let wt of C.layerUpdates){let Jt=dt.data.subarray(wt*Ct/dt.data.BYTES_PER_ELEMENT,(wt+1)*Ct/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,wt,dt.width,dt.height,1,W,Jt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,dt.width,dt.height,B.depth,W,dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,xt,dt.width,dt.height,B.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,dt.width,dt.height,B.depth,W,at,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,xt,dt.width,dt.height,B.depth,0,W,at,dt.data)}else{Rt&&ae&&e.texStorage2D(s.TEXTURE_2D,rt,xt,Ft[0].width,Ft[0].height);for(let $=0,nt=Ft.length;$<nt;$++)dt=Ft[$],C.format!==pn?W!==null?Rt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,dt.width,dt.height,W,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,xt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,dt.width,dt.height,W,at,dt.data):e.texImage2D(s.TEXTURE_2D,$,xt,dt.width,dt.height,0,W,at,dt.data)}else if(C.isDataArrayTexture)if(Rt){if(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,xt,B.width,B.height,B.depth),F)if(C.layerUpdates.size>0){let $=Af(B.width,B.height,C.format,C.type);for(let nt of C.layerUpdates){let Ct=B.data.subarray(nt*$/B.data.BYTES_PER_ELEMENT,(nt+1)*$/B.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,B.width,B.height,1,W,at,Ct)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,W,at,B.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,xt,B.width,B.height,B.depth,0,W,at,B.data);else if(C.isData3DTexture)Rt?(ae&&e.texStorage3D(s.TEXTURE_3D,rt,xt,B.width,B.height,B.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,W,at,B.data)):e.texImage3D(s.TEXTURE_3D,0,xt,B.width,B.height,B.depth,0,W,at,B.data);else if(C.isFramebufferTexture){if(ae)if(Rt)e.texStorage2D(s.TEXTURE_2D,rt,xt,B.width,B.height);else{let $=B.width,nt=B.height;for(let Ct=0;Ct<rt;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,xt,$,nt,0,W,at,null),$>>=1,nt>>=1}}else if(Ft.length>0){if(Rt&&ae){let $=At(Ft[0]);e.texStorage2D(s.TEXTURE_2D,rt,xt,$.width,$.height)}for(let $=0,nt=Ft.length;$<nt;$++)dt=Ft[$],Rt?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,W,at,dt):e.texImage2D(s.TEXTURE_2D,$,xt,W,at,dt);C.generateMipmaps=!1}else if(Rt){if(ae){let $=At(B);e.texStorage2D(s.TEXTURE_2D,rt,xt,$.width,$.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,W,at,B)}else e.texImage2D(s.TEXTURE_2D,0,xt,W,at,B);m(C)&&x(it),kt.__version=ot.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function ht(P,C,Z){if(C.image.length!==6)return;let it=Tt(P,C),mt=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Z);let ot=n.get(mt);if(mt.version!==ot.__version||it===!0){e.activeTexture(s.TEXTURE0+Z);let kt=xe.getPrimaries(xe.workingColorSpace),It=C.colorSpace===os?null:xe.getPrimaries(C.colorSpace),L=C.colorSpace===os||kt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let H=C.isCompressedTexture||C.image[0].isCompressedTexture,B=C.image[0]&&C.image[0].isDataTexture,W=[];for(let nt=0;nt<6;nt++)!H&&!B?W[nt]=v(C.image[nt],!0,i.maxCubemapSize):W[nt]=B?C.image[nt].image:C.image[nt],W[nt]=Xt(C,W[nt]);let at=W[0],xt=r.convert(C.format,C.colorSpace),dt=r.convert(C.type),Ft=_(C.internalFormat,xt,dt,C.colorSpace),Rt=C.isVideoTexture!==!0,ae=ot.__version===void 0||it===!0,F=mt.dataReady,rt=b(C,at);lt(s.TEXTURE_CUBE_MAP,C);let $;if(H){Rt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Ft,at.width,at.height);for(let nt=0;nt<6;nt++){$=W[nt].mipmaps;for(let Ct=0;Ct<$.length;Ct++){let wt=$[Ct];C.format!==pn?xt!==null?Rt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,wt.width,wt.height,xt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,Ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,wt.width,wt.height,xt,dt,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,Ft,wt.width,wt.height,0,xt,dt,wt.data)}}}else{if($=C.mipmaps,Rt&&ae){$.length>0&&rt++;let nt=At(W[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Ft,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(B){Rt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,W[nt].width,W[nt].height,xt,dt,W[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ft,W[nt].width,W[nt].height,0,xt,dt,W[nt].data);for(let Ct=0;Ct<$.length;Ct++){let Jt=$[Ct].image[nt].image;Rt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,Jt.width,Jt.height,xt,dt,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,Ft,Jt.width,Jt.height,0,xt,dt,Jt.data)}}else{Rt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,xt,dt,W[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ft,xt,dt,W[nt]);for(let Ct=0;Ct<$.length;Ct++){let wt=$[Ct];Rt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,xt,dt,wt.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,Ft,xt,dt,wt.image[nt])}}}m(C)&&x(s.TEXTURE_CUBE_MAP),ot.__version=mt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function bt(P,C,Z,it,mt,ot){let kt=r.convert(Z.format,Z.colorSpace),It=r.convert(Z.type),L=_(Z.internalFormat,kt,It,Z.colorSpace),H=n.get(C),B=n.get(Z);if(B.__renderTarget=C,!H.__hasExternalTextures){let W=Math.max(1,C.width>>ot),at=Math.max(1,C.height>>ot);mt===s.TEXTURE_3D||mt===s.TEXTURE_2D_ARRAY?e.texImage3D(mt,ot,L,W,at,C.depth,0,kt,It,null):e.texImage2D(mt,ot,L,W,at,0,kt,It,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),St(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,mt,B.__webglTexture,0,yt(C)):(mt===s.TEXTURE_2D||mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,mt,B.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(P,C,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),C.depthBuffer){let it=C.depthTexture,mt=it&&it.isDepthTexture?it.type:null,ot=M(C.stencilBuffer,mt),kt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=yt(C);St(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,ot,C.width,C.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,ot,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ot,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,kt,s.RENDERBUFFER,P)}else{let it=C.textures;for(let mt=0;mt<it.length;mt++){let ot=it[mt],kt=r.convert(ot.format,ot.colorSpace),It=r.convert(ot.type),L=_(ot.internalFormat,kt,It,ot.colorSpace),H=yt(C);Z&&St(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,H,L,C.width,C.height):St(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,H,L,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,L,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Bt(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(C.depthTexture);it.__renderTarget=C,(!it.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let mt=it.__webglTexture,ot=yt(C);if(C.depthTexture.format===ur)St(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0);else if(C.depthTexture.format===vr)St(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Gt(P){let C=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),it){let mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,it.removeEventListener("dispose",mt)};it.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=it}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Bt(C.__webglFramebuffer,P)}else if(Z){C.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[it]),C.__webglDepthbuffer[it]===void 0)C.__webglDepthbuffer[it]=s.createRenderbuffer(),Mt(C.__webglDepthbuffer[it],P,!1);else{let mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Mt(C.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(P,C,Z){let it=n.get(P);C!==void 0&&bt(it.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Gt(P)}function Kt(P){let C=P.texture,Z=n.get(P),it=n.get(C);P.addEventListener("dispose",S);let mt=P.textures,ot=P.isWebGLCubeRenderTarget===!0,kt=mt.length>1;if(kt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=C.version,o.memory.textures++),ot){Z.__webglFramebuffer=[];for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[It]=[];for(let L=0;L<C.mipmaps.length;L++)Z.__webglFramebuffer[It][L]=s.createFramebuffer()}else Z.__webglFramebuffer[It]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let It=0;It<C.mipmaps.length;It++)Z.__webglFramebuffer[It]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(kt)for(let It=0,L=mt.length;It<L;It++){let H=n.get(mt[It]);H.__webglTexture===void 0&&(H.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&St(P)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let It=0;It<mt.length;It++){let L=mt[It];Z.__webglColorRenderbuffer[It]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[It]);let H=r.convert(L.format,L.colorSpace),B=r.convert(L.type),W=_(L.internalFormat,H,B,L.colorSpace,P.isXRRenderTarget===!0),at=yt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,W,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,Z.__webglColorRenderbuffer[It])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Mt(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),lt(s.TEXTURE_CUBE_MAP,C);for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0)for(let L=0;L<C.mipmaps.length;L++)bt(Z.__webglFramebuffer[It][L],P,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+It,L);else bt(Z.__webglFramebuffer[It],P,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);m(C)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let It=0,L=mt.length;It<L;It++){let H=mt[It],B=n.get(H);e.bindTexture(s.TEXTURE_2D,B.__webglTexture),lt(s.TEXTURE_2D,H),bt(Z.__webglFramebuffer,P,H,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,0),m(H)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let It=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(It=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(It,it.__webglTexture),lt(It,C),C.mipmaps&&C.mipmaps.length>0)for(let L=0;L<C.mipmaps.length;L++)bt(Z.__webglFramebuffer[L],P,C,s.COLOR_ATTACHMENT0,It,L);else bt(Z.__webglFramebuffer,P,C,s.COLOR_ATTACHMENT0,It,0);m(C)&&x(It),e.unbindTexture()}P.depthBuffer&&Gt(P)}function ft(P){let C=P.textures;for(let Z=0,it=C.length;Z<it;Z++){let mt=C[Z];if(m(mt)){let ot=y(P),kt=n.get(mt).__webglTexture;e.bindTexture(ot,kt),x(ot),e.unbindTexture()}}}let vt=[],z=[];function Ot(P){if(P.samples>0){if(St(P)===!1){let C=P.textures,Z=P.width,it=P.height,mt=s.COLOR_BUFFER_BIT,ot=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=n.get(P),It=C.length>1;if(It)for(let L=0;L<C.length;L++)e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+L,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+L,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let L=0;L<C.length;L++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=s.STENCIL_BUFFER_BIT)),It){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,kt.__webglColorRenderbuffer[L]);let H=n.get(C[L]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,Z,it,0,0,Z,it,mt,s.NEAREST),c===!0&&(vt.length=0,z.length=0,vt.push(s.COLOR_ATTACHMENT0+L),P.depthBuffer&&P.resolveDepthBuffer===!1&&(vt.push(ot),z.push(ot),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),It)for(let L=0;L<C.length;L++){e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+L,s.RENDERBUFFER,kt.__webglColorRenderbuffer[L]);let H=n.get(C[L]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+L,s.TEXTURE_2D,H,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function yt(P){return Math.min(i.maxSamples,P.samples)}function St(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _t(P){let C=o.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function Xt(P,C){let Z=P.colorSpace,it=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==vi&&Z!==os&&(xe.getTransfer(Z)===Re?(it!==pn||mt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function At(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=tt,this.setTextureCube=G,this.rebindTextures=Ut,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=St}function W1(s,t){function e(n,i=os){let r,o=xe.getTransfer(i);if(n===ii)return s.UNSIGNED_BYTE;if(n===Bh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Oh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xf)return s.BYTE;if(n===qf)return s.SHORT;if(n===oo)return s.UNSIGNED_SHORT;if(n===kh)return s.INT;if(n===Vi)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===ke)return s.HALF_FLOAT;if(n===$f)return s.ALPHA;if(n===Zf)return s.RGB;if(n===pn)return s.RGBA;if(n===Kf)return s.LUMINANCE;if(n===Jf)return s.LUMINANCE_ALPHA;if(n===ur)return s.DEPTH_COMPONENT;if(n===vr)return s.DEPTH_STENCIL;if(n===Hh)return s.RED;if(n===Vh)return s.RED_INTEGER;if(n===jf)return s.RG;if(n===Gh)return s.RG_INTEGER;if(n===Wh)return s.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===Tl||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Il)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Dl||n===Ul||n===Nl||n===zl||n===Fl||n===kl||n===Bl||n===Ol||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===ql||n===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===va)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qf||n===$l||n===Zl||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var lh=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Fe=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},X1={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(l,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new cn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:q1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends hs{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,v=new hh,m=e.getContextAttributes(),x=null,y=null,_=[],M=[],b=new gt,E=null,S=new rn;S.viewport=new Me;let A=new rn;A.viewport=new Me;let T=[S,A],w=new lh,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=_[K];return ht===void 0&&(ht=new eo,_[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=_[K];return ht===void 0&&(ht=new eo,_[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=_[K];return ht===void 0&&(ht=new eo,_[K]=ht),ht.getHandSpace()};function N(K){let ht=M.indexOf(K.inputSource);if(ht===-1)return;let bt=_[ht];bt!==void 0&&(bt.update(K.inputSource,K.frame,l||o),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",V);for(let K=0;K<_.length;K++){let ht=M[K];ht!==null&&(M[K]=null,_[K].disconnect(ht))}R=null,D=null,v.reset(),t.setRenderTarget(x),d=null,f=null,u=null,i=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",k),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Je(d.framebufferWidth,d.framebufferHeight,{format:pn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,bt=null,Mt=null;m.depth&&(Mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?vr:ur,bt=m.stencil?xr:Vi);let Bt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Bt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Je(f.textureWidth,f.textureHeight,{format:pn,type:ii,depthTexture:new wr(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(K){for(let ht=0;ht<K.removed.length;ht++){let bt=K.removed[ht],Mt=M.indexOf(bt);Mt>=0&&(M[Mt]=null,_[Mt].disconnect(bt))}for(let ht=0;ht<K.added.length;ht++){let bt=K.added[ht],Mt=M.indexOf(bt);if(Mt===-1){for(let Gt=0;Gt<_.length;Gt++)if(Gt>=M.length){M.push(bt),Mt=Gt;break}else if(M[Gt]===null){M[Gt]=bt,Mt=Gt;break}if(Mt===-1)break}let Bt=_[Mt];Bt&&Bt.connect(bt)}}let O=new U,tt=new U;function G(K,ht,bt){O.setFromMatrixPosition(ht.matrixWorld),tt.setFromMatrixPosition(bt.matrixWorld);let Mt=O.distanceTo(tt),Bt=ht.projectionMatrix.elements,Gt=bt.projectionMatrix.elements,Ut=Bt[14]/(Bt[10]-1),Kt=Bt[14]/(Bt[10]+1),ft=(Bt[9]+1)/Bt[5],vt=(Bt[9]-1)/Bt[5],z=(Bt[8]-1)/Bt[0],Ot=(Gt[8]+1)/Gt[0],yt=Ut*z,St=Ut*Ot,_t=Mt/(-z+Ot),Xt=_t*-z;if(ht.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Xt),K.translateZ(_t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Bt[10]===-1)K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let At=Ut+_t,P=Kt+_t,C=yt-Xt,Z=St+(Mt-Xt),it=ft*Kt/P*At,mt=vt*Kt/P*At;K.projectionMatrix.makePerspective(C,Z,it,mt,At,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ut(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ht=K.near,bt=K.far;v.texture!==null&&(v.depthNear>0&&(ht=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),w.near=A.near=S.near=ht,w.far=A.far=S.far=bt,(R!==w.near||D!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,D=w.far),S.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,w.layers.mask=S.layers.mask|A.layers.mask;let Mt=K.parent,Bt=w.cameras;ut(w,Mt);for(let Gt=0;Gt<Bt.length;Gt++)ut(Bt[Gt],Mt);Bt.length===2?G(w,S,A):w.projectionMatrix.copy(S.projectionMatrix),et(K,w,Mt)};function et(K,ht,bt){bt===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ma*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let X=null;function lt(K,ht){if(h=ht.getViewerPose(l||o),p=ht,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Mt=!1;bt.length!==w.cameras.length&&(w.cameras.length=0,Mt=!0);for(let Gt=0;Gt<bt.length;Gt++){let Ut=bt[Gt],Kt=null;if(d!==null)Kt=d.getViewport(Ut);else{let vt=u.getViewSubImage(f,Ut);Kt=vt.viewport,Gt===0&&(t.setRenderTargetTextures(y,vt.colorTexture,f.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(y))}let ft=T[Gt];ft===void 0&&(ft=new rn,ft.layers.enable(Gt),ft.viewport=new Me,T[Gt]=ft),ft.matrix.fromArray(Ut.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Ut.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Gt===0&&(w.matrix.copy(ft.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Mt===!0&&w.cameras.push(ft)}let Bt=i.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){let Gt=u.getDepthInformation(bt[0]);Gt&&Gt.isValid&&Gt.texture&&v.init(t,Gt,i.renderState)}}for(let bt=0;bt<_.length;bt++){let Mt=M[bt],Bt=_[bt];Mt!==null&&Bt!==void 0&&Bt.update(Mt,ht,l||o)}X&&X(K,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Tt=new sd;Tt.setAnimationLoop(lt),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}},Es=new Ge,$1=new Ht;function Z1(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,id(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,y,_,M){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,y,_):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===an&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===an&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,Es.copy(M),Es.x*=-1,Es.y*=-1,Es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(Es)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,_){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=_*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===an&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function K1(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function l(y,_){let M=i[y.id];M===void 0&&(p(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(y,b);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let M=s.createBuffer(),b=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=i[y.id],M=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,S=M.length;E<S;E++){let A=Array.isArray(M[E])?M[E]:[M[E]];for(let T=0,w=A.length;T<w;T++){let R=A[T];if(d(R,E,T,b)===!0){let D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],k=0;for(let V=0;V<N.length;V++){let O=N[V],tt=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+k,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,k),k+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,M,b){let E=y.value,S=_+"_"+M;if(b[S]===void 0)return typeof E=="number"||typeof E=="boolean"?b[S]=E:b[S]=E.clone(),!0;{let A=b[S];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return b[S]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function p(y){let _=y.uniforms,M=0,b=16;for(let S=0,A=_.length;S<A;S++){let T=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,R=T.length;w<R;w++){let D=T[w],N=Array.isArray(D.value)?D.value:[D.value];for(let k=0,V=N.length;k<V;k++){let O=N[k],tt=v(O),G=M%b,ut=G%tt.boundary,et=G+ut;M+=ut,et!==0&&b-et<tt.storage&&(M+=b-et),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=tt.storage}}}let E=M%b;return E>0&&(M+=b-E),y.__size=M,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function x(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:x}}var Ca=class{constructor(t={}){let{canvas:e=Jp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),m=null,x=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=di,this.toneMappingExposure=1;let M=this,b=!1,E=0,S=0,A=null,T=-1,w=null,R=new Me,D=new Me,N=null,k=new Pt(0),V=0,O=e.width,tt=e.height,G=1,ut=null,et=null,X=new Me(0,0,O,tt),lt=new Me(0,0,O,tt),Tt=!1,K=new Cs,ht=!1,bt=!1,Mt=new Ht,Bt=new Ht,Gt=new U,Ut=new Me,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function vt(){return A===null?G:1}let z=n;function Ot(I,q){return e.getContext(I,q)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nh}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",wt,!1),z===null){let q="webgl2";if(z=Ot(q,I),z===null)throw Ot(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let yt,St,_t,Xt,At,P,C,Z,it,mt,ot,kt,It,L,H,B,W,at,xt,dt,Ft,Rt,ae,F;function rt(){yt=new fx(z),yt.init(),Rt=new W1(z,yt),St=new ox(z,yt,t,Rt),_t=new H1(z,yt),St.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),Xt=new mx(z),At=new R1,P=new G1(z,yt,_t,At,St,Rt,Xt),C=new cx(M),Z=new ux(M),it=new w0(z),ae=new sx(z,it),mt=new dx(z,it,Xt,ae),ot=new xx(z,mt,it,Xt),xt=new gx(z,St,P),B=new ax(At),kt=new A1(M,C,Z,yt,St,ae,B),It=new Z1(M,At),L=new I1,H=new z1(yt),at=new ix(M,C,Z,_t,ot,d,c),W=new B1(M,ot,St),F=new K1(z,Xt,St,_t),dt=new rx(z,yt,Xt),Ft=new px(z,yt,Xt),Xt.programs=kt.programs,M.capabilities=St,M.extensions=yt,M.properties=At,M.renderLists=L,M.shadowMap=W,M.state=_t,M.info=Xt}rt();let $=new uh(M,z);this.xr=$,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(O,tt,!1))},this.getSize=function(I){return I.set(O,tt)},this.setSize=function(I,q,j=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,tt=q,e.width=Math.floor(I*G),e.height=Math.floor(q*G),j===!0&&(e.style.width=I+"px",e.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(O*G,tt*G).floor()},this.setDrawingBufferSize=function(I,q,j){O=I,tt=q,G=j,e.width=Math.floor(I*j),e.height=Math.floor(q*j),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(X)},this.setViewport=function(I,q,j,Q){I.isVector4?X.set(I.x,I.y,I.z,I.w):X.set(I,q,j,Q),_t.viewport(R.copy(X).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(lt)},this.setScissor=function(I,q,j,Q){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,q,j,Q),_t.scissor(D.copy(lt).multiplyScalar(G).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(I){_t.setScissorTest(Tt=I)},this.setOpaqueSort=function(I){ut=I},this.setTransparentSort=function(I){et=I},this.getClearColor=function(I){return I.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(I=!0,q=!0,j=!0){let Q=0;if(I){let Y=!1;if(A!==null){let Et=A.texture.format;Y=Et===Wh||Et===Gh||Et===Vh}if(Y){let Et=A.texture.type,Nt=Et===ii||Et===Vi||Et===oo||Et===xr||Et===Bh||Et===Oh,qt=at.getClearColor(),Yt=at.getClearAlpha(),ne=qt.r,ce=qt.g,$t=qt.b;Nt?(p[0]=ne,p[1]=ce,p[2]=$t,p[3]=Yt,z.clearBufferuiv(z.COLOR,0,p)):(v[0]=ne,v[1]=ce,v[2]=$t,v[3]=Yt,z.clearBufferiv(z.COLOR,0,v))}else Q|=z.COLOR_BUFFER_BIT}q&&(Q|=z.DEPTH_BUFFER_BIT),j&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),L.dispose(),H.dispose(),At.dispose(),C.dispose(),Z.dispose(),ot.dispose(),ae.dispose(),F.dispose(),kt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ci),$.removeEventListener("sessionend",Xs),Ii.stop()};function nt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=Xt.autoReset,q=W.enabled,j=W.autoUpdate,Q=W.needsUpdate,Y=W.type;rt(),Xt.autoReset=I,W.enabled=q,W.autoUpdate=j,W.needsUpdate=Q,W.type=Y}function wt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Jt(I){let q=I.target;q.removeEventListener("dispose",Jt),_e(q)}function _e(I){He(I),At.remove(I)}function He(I){let q=At.get(I).programs;q!==void 0&&(q.forEach(function(j){kt.releaseProgram(j)}),I.isShaderMaterial&&kt.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,j,Q,Y,Et){q===null&&(q=Kt);let Nt=Y.isMesh&&Y.matrixWorld.determinant()<0,qt=ap(I,q,j,Q,Y);_t.setMaterial(Q,Nt);let Yt=j.index,ne=1;if(Q.wireframe===!0){if(Yt=mt.getWireframeAttribute(j),Yt===void 0)return;ne=2}let ce=j.drawRange,$t=j.attributes.position,ve=ce.start*ne,Pe=(ce.start+ce.count)*ne;Et!==null&&(ve=Math.max(ve,Et.start*ne),Pe=Math.min(Pe,(Et.start+Et.count)*ne)),Yt!==null?(ve=Math.max(ve,0),Pe=Math.min(Pe,Yt.count)):$t!=null&&(ve=Math.max(ve,0),Pe=Math.min(Pe,$t.count));let Le=Pe-ve;if(Le<0||Le===1/0)return;ae.setup(Y,Q,qt,j,Yt);let Rn,be=dt;if(Yt!==null&&(Rn=it.get(Yt),be=Ft,be.setIndex(Rn)),Y.isMesh)Q.wireframe===!0?(_t.setLineWidth(Q.wireframeLinewidth*vt()),be.setMode(z.LINES)):be.setMode(z.TRIANGLES);else if(Y.isLine){let Zt=Q.linewidth;Zt===void 0&&(Zt=1),_t.setLineWidth(Zt*vt()),Y.isLineSegments?be.setMode(z.LINES):Y.isLineLoop?be.setMode(z.LINE_LOOP):be.setMode(z.LINE_STRIP)}else Y.isPoints?be.setMode(z.POINTS):Y.isSprite&&be.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)be.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Zt=Y._multiDrawStarts,Pi=Y._multiDrawCounts,Ee=Y._multiDrawCount,jn=Yt?it.get(Yt).bytesPerElement:1,qs=At.get(Q).currentProgram.getUniforms();for(let Un=0;Un<Ee;Un++)qs.setValue(z,"_gl_DrawID",Un),be.render(Zt[Un]/jn,Pi[Un])}else if(Y.isInstancedMesh)be.renderInstances(ve,Le,Y.count);else if(j.isInstancedBufferGeometry){let Zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pi=Math.min(j.instanceCount,Zt);be.renderInstances(ve,Le,Pi)}else be.render(ve,Le)};function ue(I,q,j){I.transparent===!0&&I.side===me&&I.forceSinglePass===!1?(I.side=an,I.needsUpdate=!0,Fo(I,q,j),I.side=as,I.needsUpdate=!0,Fo(I,q,j),I.side=me):Fo(I,q,j)}this.compile=function(I,q,j=null){j===null&&(j=I),x=H.get(j),x.init(q),_.push(x),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),I!==j&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights();let Q=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let Nt=0;Nt<Et.length;Nt++){let qt=Et[Nt];ue(qt,j,Y),Q.add(qt)}else ue(Et,j,Y),Q.add(Et)}),_.pop(),x=null,Q},this.compileAsync=function(I,q,j=null){let Q=this.compile(I,q,j);return new Promise(Y=>{function Et(){if(Q.forEach(function(Nt){At.get(Nt).currentProgram.isReady()&&Q.delete(Nt)}),Q.size===0){Y(I);return}setTimeout(Et,10)}yt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let nn=null;function dn(I){nn&&nn(I)}function Ci(){Ii.stop()}function Xs(){Ii.start()}let Ii=new sd;Ii.setAnimationLoop(dn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(I){nn=I,$.setAnimationLoop(I),I===null?Ii.stop():Ii.start()},$.addEventListener("sessionstart",Ci),$.addEventListener("sessionend",Xs),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(q),q=$.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,q,A),x=H.get(I,_.length),x.init(q),_.push(x),Bt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K.setFromProjectionMatrix(Bt),bt=this.localClippingEnabled,ht=B.init(this.clippingPlanes,bt),m=L.get(I,y.length),m.init(),y.push(m),$.enabled===!0&&$.isPresenting===!0){let Et=M.xr.getDepthSensingMesh();Et!==null&&Vr(Et,q,-1/0,M.sortObjects)}Vr(I,q,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ut,et),ft=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ft&&at.addToRenderList(m,I),this.info.render.frame++,ht===!0&&B.beginShadows();let j=x.state.shadowsArray;W.render(j,I,q),ht===!0&&B.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,Y=m.transmissive;if(x.setupLights(),q.isArrayCamera){let Et=q.cameras;if(Y.length>0)for(let Nt=0,qt=Et.length;Nt<qt;Nt++){let Yt=Et[Nt];Eu(Q,Y,I,Yt)}ft&&at.render(I);for(let Nt=0,qt=Et.length;Nt<qt;Nt++){let Yt=Et[Nt];bu(m,I,Yt,Yt.viewport)}}else Y.length>0&&Eu(Q,Y,I,q),ft&&at.render(I),bu(m,I,q);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(M,I,q),ae.resetDefaultState(),T=-1,w=null,_.pop(),_.length>0?(x=_[_.length-1],ht===!0&&B.setGlobalState(M.clippingPlanes,x.state.camera)):x=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Vr(I,q,j,Q){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)x.pushLight(I),I.castShadow&&x.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||K.intersectsSprite(I)){Q&&Ut.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Bt);let Nt=ot.update(I),qt=I.material;qt.visible&&m.push(I,Nt,qt,j,Ut.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||K.intersectsObject(I))){let Nt=ot.update(I),qt=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ut.copy(I.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ut.copy(Nt.boundingSphere.center)),Ut.applyMatrix4(I.matrixWorld).applyMatrix4(Bt)),Array.isArray(qt)){let Yt=Nt.groups;for(let ne=0,ce=Yt.length;ne<ce;ne++){let $t=Yt[ne],ve=qt[$t.materialIndex];ve&&ve.visible&&m.push(I,Nt,ve,j,Ut.z,$t)}}else qt.visible&&m.push(I,Nt,qt,j,Ut.z,null)}}let Et=I.children;for(let Nt=0,qt=Et.length;Nt<qt;Nt++)Vr(Et[Nt],q,j,Q)}function bu(I,q,j,Q){let Y=I.opaque,Et=I.transmissive,Nt=I.transparent;x.setupLightsView(j),ht===!0&&B.setGlobalState(M.clippingPlanes,j),Q&&_t.viewport(R.copy(Q)),Y.length>0&&zo(Y,q,j),Et.length>0&&zo(Et,q,j),Nt.length>0&&zo(Nt,q,j),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Eu(I,q,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[Q.id]===void 0&&(x.state.transmissionRenderTarget[Q.id]=new Je(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?ke:ii,minFilter:on,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let Et=x.state.transmissionRenderTarget[Q.id],Nt=Q.viewport||R;Et.setSize(Nt.z,Nt.w);let qt=M.getRenderTarget();M.setRenderTarget(Et),M.getClearColor(k),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),ft&&at.render(j);let Yt=M.toneMapping;M.toneMapping=di;let ne=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),x.setupLightsView(Q),ht===!0&&B.setGlobalState(M.clippingPlanes,Q),zo(I,j,Q),P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et),yt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let $t=0,ve=q.length;$t<ve;$t++){let Pe=q[$t],Le=Pe.object,Rn=Pe.geometry,be=Pe.material,Zt=Pe.group;if(be.side===me&&Le.layers.test(Q.layers)){let Pi=be.side;be.side=an,be.needsUpdate=!0,Su(Le,j,Q,Rn,be,Zt),be.side=Pi,be.needsUpdate=!0,ce=!0}}ce===!0&&(P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et))}M.setRenderTarget(qt),M.setClearColor(k,V),ne!==void 0&&(Q.viewport=ne),M.toneMapping=Yt}function zo(I,q,j){let Q=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Et=I.length;Y<Et;Y++){let Nt=I[Y],qt=Nt.object,Yt=Nt.geometry,ne=Q===null?Nt.material:Q,ce=Nt.group;qt.layers.test(j.layers)&&Su(qt,q,j,Yt,ne,ce)}}function Su(I,q,j,Q,Y,Et){I.onBeforeRender(M,q,j,Q,Y,Et),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(M,q,j,Q,I,Et),Y.transparent===!0&&Y.side===me&&Y.forceSinglePass===!1?(Y.side=an,Y.needsUpdate=!0,M.renderBufferDirect(j,q,Q,Y,I,Et),Y.side=as,Y.needsUpdate=!0,M.renderBufferDirect(j,q,Q,Y,I,Et),Y.side=me):M.renderBufferDirect(j,q,Q,Y,I,Et),I.onAfterRender(M,q,j,Q,Y,Et)}function Fo(I,q,j){q.isScene!==!0&&(q=Kt);let Q=At.get(I),Y=x.state.lights,Et=x.state.shadowsArray,Nt=Y.state.version,qt=kt.getParameters(I,Y.state,Et,q,j),Yt=kt.getProgramCacheKey(qt),ne=Q.programs;Q.environment=I.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(I.isMeshStandardMaterial?Z:C).get(I.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,ne===void 0&&(I.addEventListener("dispose",Jt),ne=new Map,Q.programs=ne);let ce=ne.get(Yt);if(ce!==void 0){if(Q.currentProgram===ce&&Q.lightsStateVersion===Nt)return Au(I,qt),ce}else qt.uniforms=kt.getUniforms(I),I.onBeforeCompile(qt,M),ce=kt.acquireProgram(qt,Yt),ne.set(Yt,ce),Q.uniforms=qt.uniforms;let $t=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($t.clippingPlanes=B.uniform),Au(I,qt),Q.needsLights=lp(I),Q.lightsStateVersion=Nt,Q.needsLights&&($t.ambientLightColor.value=Y.state.ambient,$t.lightProbe.value=Y.state.probe,$t.directionalLights.value=Y.state.directional,$t.directionalLightShadows.value=Y.state.directionalShadow,$t.spotLights.value=Y.state.spot,$t.spotLightShadows.value=Y.state.spotShadow,$t.rectAreaLights.value=Y.state.rectArea,$t.ltc_1.value=Y.state.rectAreaLTC1,$t.ltc_2.value=Y.state.rectAreaLTC2,$t.pointLights.value=Y.state.point,$t.pointLightShadows.value=Y.state.pointShadow,$t.hemisphereLights.value=Y.state.hemi,$t.directionalShadowMap.value=Y.state.directionalShadowMap,$t.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$t.spotShadowMap.value=Y.state.spotShadowMap,$t.spotLightMatrix.value=Y.state.spotLightMatrix,$t.spotLightMap.value=Y.state.spotLightMap,$t.pointShadowMap.value=Y.state.pointShadowMap,$t.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=ce,Q.uniformsList=null,ce}function Tu(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=dr.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Au(I,q){let j=At.get(I);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function ap(I,q,j,Q,Y){q.isScene!==!0&&(q=Kt),P.resetTextureUnits();let Et=q.fog,Nt=Q.isMeshStandardMaterial?q.environment:null,qt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:vi,Yt=(Q.isMeshStandardMaterial?Z:C).get(Q.envMap||Nt),ne=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ce=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),$t=!!j.morphAttributes.position,ve=!!j.morphAttributes.normal,Pe=!!j.morphAttributes.color,Le=di;Q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=M.toneMapping);let Rn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,be=Rn!==void 0?Rn.length:0,Zt=At.get(Q),Pi=x.state.lights;if(ht===!0&&(bt===!0||I!==w)){let Vn=I===w&&Q.id===T;B.setState(Q,I,Vn)}let Ee=!1;Q.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Pi.state.version||Zt.outputColorSpace!==qt||Y.isBatchedMesh&&Zt.batching===!1||!Y.isBatchedMesh&&Zt.batching===!0||Y.isBatchedMesh&&Zt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Zt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Zt.instancing===!1||!Y.isInstancedMesh&&Zt.instancing===!0||Y.isSkinnedMesh&&Zt.skinning===!1||!Y.isSkinnedMesh&&Zt.skinning===!0||Y.isInstancedMesh&&Zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Zt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Zt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Zt.instancingMorph===!1&&Y.morphTexture!==null||Zt.envMap!==Yt||Q.fog===!0&&Zt.fog!==Et||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==B.numPlanes||Zt.numIntersection!==B.numIntersection)||Zt.vertexAlphas!==ne||Zt.vertexTangents!==ce||Zt.morphTargets!==$t||Zt.morphNormals!==ve||Zt.morphColors!==Pe||Zt.toneMapping!==Le||Zt.morphTargetsCount!==be)&&(Ee=!0):(Ee=!0,Zt.__version=Q.version);let jn=Zt.currentProgram;Ee===!0&&(jn=Fo(Q,q,Y));let qs=!1,Un=!1,Gr=!1,De=jn.getUniforms(),hi=Zt.uniforms;if(_t.useProgram(jn.program)&&(qs=!0,Un=!0,Gr=!0),Q.id!==T&&(T=Q.id,Un=!0),qs||w!==I){_t.buffers.depth.getReversed()?(Mt.copy(I.projectionMatrix),Qp(Mt),t0(Mt),De.setValue(z,"projectionMatrix",Mt)):De.setValue(z,"projectionMatrix",I.projectionMatrix),De.setValue(z,"viewMatrix",I.matrixWorldInverse);let ji=De.map.cameraPosition;ji!==void 0&&ji.setValue(z,Gt.setFromMatrixPosition(I.matrixWorld)),St.logarithmicDepthBuffer&&De.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&De.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,Un=!0,Gr=!0)}if(Y.isSkinnedMesh){De.setOptional(z,Y,"bindMatrix"),De.setOptional(z,Y,"bindMatrixInverse");let Vn=Y.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),De.setValue(z,"boneTexture",Vn.boneTexture,P))}Y.isBatchedMesh&&(De.setOptional(z,Y,"batchingTexture"),De.setValue(z,"batchingTexture",Y._matricesTexture,P),De.setOptional(z,Y,"batchingIdTexture"),De.setValue(z,"batchingIdTexture",Y._indirectTexture,P),De.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&De.setValue(z,"batchingColorTexture",Y._colorsTexture,P));let Wr=j.morphAttributes;if((Wr.position!==void 0||Wr.normal!==void 0||Wr.color!==void 0)&&xt.update(Y,j,jn),(Un||Zt.receiveShadow!==Y.receiveShadow)&&(Zt.receiveShadow=Y.receiveShadow,De.setValue(z,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(hi.envMap.value=Yt,hi.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(hi.envMapIntensity.value=q.environmentIntensity),Un&&(De.setValue(z,"toneMappingExposure",M.toneMappingExposure),Zt.needsLights&&cp(hi,Gr),Et&&Q.fog===!0&&It.refreshFogUniforms(hi,Et),It.refreshMaterialUniforms(hi,Q,G,tt,x.state.transmissionRenderTarget[I.id]),dr.upload(z,Tu(Zt),hi,P)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(dr.upload(z,Tu(Zt),hi,P),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&De.setValue(z,"center",Y.center),De.setValue(z,"modelViewMatrix",Y.modelViewMatrix),De.setValue(z,"normalMatrix",Y.normalMatrix),De.setValue(z,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Vn=Q.uniformsGroups;for(let ji=0,Qi=Vn.length;ji<Qi;ji++){let Ru=Vn[ji];F.update(Ru,jn),F.bind(Ru,jn)}}return jn}function cp(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function lp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,q,j){At.get(I.texture).__webglTexture=q,At.get(I.depthTexture).__webglTexture=j;let Q=At.get(I);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,q){let j=At.get(I);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,j=0){A=I,E=q,S=j;let Q=!0,Y=null,Et=!1,Nt=!1;if(I){let Yt=At.get(I);if(Yt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(z.FRAMEBUFFER,null),Q=!1;else if(Yt.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Yt.__hasExternalTextures)P.rebindTextures(I,At.get(I.texture).__webglTexture,At.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let $t=I.depthTexture;if(Yt.__boundDepthTexture!==$t){if($t!==null&&At.has($t)&&(I.width!==$t.image.width||I.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let ne=I.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Nt=!0);let ce=At.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ce[q])?Y=ce[q][j]:Y=ce[q],Et=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?Y=At.get(I).__webglMultisampledFramebuffer:Array.isArray(ce)?Y=ce[j]:Y=ce,R.copy(I.viewport),D.copy(I.scissor),N=I.scissorTest}else R.copy(X).multiplyScalar(G).floor(),D.copy(lt).multiplyScalar(G).floor(),N=Tt;if(_t.bindFramebuffer(z.FRAMEBUFFER,Y)&&Q&&_t.drawBuffers(I,Y),_t.viewport(R),_t.scissor(D),_t.setScissorTest(N),Et){let Yt=At.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Yt.__webglTexture,j)}else if(Nt){let Yt=At.get(I.texture),ne=q||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.__webglTexture,j||0,ne)}T=-1},this.readRenderTargetPixels=function(I,q,j,Q,Y,Et,Nt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=At.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(qt=qt[Nt]),qt){_t.bindFramebuffer(z.FRAMEBUFFER,qt);try{let Yt=I.texture,ne=Yt.format,ce=Yt.type;if(!St.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-Q&&j>=0&&j<=I.height-Y&&z.readPixels(q,j,Q,Y,Rt.convert(ne),Rt.convert(ce),Et)}finally{let Yt=A!==null?At.get(A).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(I,q,j,Q,Y,Et,Nt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=At.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(qt=qt[Nt]),qt){let Yt=I.texture,ne=Yt.format,ce=Yt.type;if(!St.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=I.width-Q&&j>=0&&j<=I.height-Y){_t.bindFramebuffer(z.FRAMEBUFFER,qt);let $t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(q,j,Q,Y,Rt.convert(ne),Rt.convert(ce),0);let ve=A!==null?At.get(A).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,ve);let Pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await jp(z,Pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.deleteBuffer($t),z.deleteSync(Pe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,q=null,j=0){I.isTexture!==!0&&(Qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,I=arguments[1]);let Q=Math.pow(2,-j),Y=Math.floor(I.image.width*Q),Et=Math.floor(I.image.height*Q),Nt=q!==null?q.x:0,qt=q!==null?q.y:0;P.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Nt,qt,Y,Et),_t.unbindTexture()},this.copyTextureToTexture=function(I,q,j=null,Q=null,Y=0){I.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,I=arguments[1],q=arguments[2],Y=arguments[3]||0,j=null);let Et,Nt,qt,Yt,ne,ce,$t,ve,Pe,Le=I.isCompressedTexture?I.mipmaps[Y]:I.image;j!==null?(Et=j.max.x-j.min.x,Nt=j.max.y-j.min.y,qt=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,ne=j.min.y,ce=j.isBox3?j.min.z:0):(Et=Le.width,Nt=Le.height,qt=Le.depth||1,Yt=0,ne=0,ce=0),Q!==null?($t=Q.x,ve=Q.y,Pe=Q.z):($t=0,ve=0,Pe=0);let Rn=Rt.convert(q.format),be=Rt.convert(q.type),Zt;q.isData3DTexture?(P.setTexture3D(q,0),Zt=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(P.setTexture2DArray(q,0),Zt=z.TEXTURE_2D_ARRAY):(P.setTexture2D(q,0),Zt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let Pi=z.getParameter(z.UNPACK_ROW_LENGTH),Ee=z.getParameter(z.UNPACK_IMAGE_HEIGHT),jn=z.getParameter(z.UNPACK_SKIP_PIXELS),qs=z.getParameter(z.UNPACK_SKIP_ROWS),Un=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Le.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Yt),z.pixelStorei(z.UNPACK_SKIP_ROWS,ne),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ce);let Gr=I.isDataArrayTexture||I.isData3DTexture,De=q.isDataArrayTexture||q.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let hi=At.get(I),Wr=At.get(q),Vn=At.get(hi.__renderTarget),ji=At.get(Wr.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Vn.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Qi=0;Qi<qt;Qi++)Gr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(I).__webglTexture,Y,ce+Qi),I.isDepthTexture?(De&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(q).__webglTexture,Y,Pe+Qi),z.blitFramebuffer(Yt,ne,Et,Nt,$t,ve,Et,Nt,z.DEPTH_BUFFER_BIT,z.NEAREST)):De?z.copyTexSubImage3D(Zt,Y,$t,ve,Pe+Qi,Yt,ne,Et,Nt):z.copyTexSubImage2D(Zt,Y,$t,ve,Pe+Qi,Yt,ne,Et,Nt);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else De?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Zt,Y,$t,ve,Pe,Et,Nt,qt,Rn,be,Le.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Zt,Y,$t,ve,Pe,Et,Nt,qt,Rn,Le.data):z.texSubImage3D(Zt,Y,$t,ve,Pe,Et,Nt,qt,Rn,be,Le):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,$t,ve,Et,Nt,Rn,be,Le.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,$t,ve,Le.width,Le.height,Rn,Le.data):z.texSubImage2D(z.TEXTURE_2D,Y,$t,ve,Et,Nt,Rn,be,Le);z.pixelStorei(z.UNPACK_ROW_LENGTH,Pi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee),z.pixelStorei(z.UNPACK_SKIP_PIXELS,jn),z.pixelStorei(z.UNPACK_SKIP_ROWS,qs),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Un),Y===0&&q.generateMipmaps&&z.generateMipmap(Zt),_t.unbindTexture()},this.copyTextureToTexture3D=function(I,q,j=null,Q=null,Y=0){return I.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,I=arguments[2],q=arguments[3],Y=arguments[4]||0),Qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,q,j,Q,Y)},this.initRenderTarget=function(I){At.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),_t.unbindTexture()},this.resetState=function(){E=0,S=0,A=null,_t.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}},Ia=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gi=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wi=class extends cn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=kn,h=kn,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class extends Qt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new Ht,Rf=new Ht,ra=[],Cf=new Gi,J1=new Ht,Kr=new Wt,Jr=new Wn,we=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,J1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Cf.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Jr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ar),Rf.multiplyMatrices(n,ar),Kr.matrixWorld=Rf,Kr.raycast(t,ra);for(let o=0,a=ra.length;o<a;o++){let c=ra[o];c.instanceId=r,c.object=this,e.push(c)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(i*this.count),i,this.count,Hh,Mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var lo=class extends pi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pa=new U,La=new U,If=new Ht,jr=new ao,oa=new Wn,ll=new U,Pf=new U,fh=class extends ln{constructor(t=new re,e=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Pa.fromBufferAttribute(e,i-1),La.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Pa.distanceTo(La);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;If.copy(i).invert(),jr.copy(t.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=l){let x=h.getX(v),y=h.getX(v+1),_=aa(this,t,jr,c,x,y);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),x=aa(this,t,jr,c,v,m);x&&e.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=l){let x=aa(this,t,jr,c,v,v+1);x&&e.push(x)}if(this.isLineLoop){let v=aa(this,t,jr,c,p-1,d);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function aa(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Pa.fromBufferAttribute(o,i),La.fromBufferAttribute(o,r),e.distanceSqToSegment(Pa,La,ll,Pf)>n)return;ll.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ll);if(!(c<t.near||c>t.far))return{distance:c,point:Pf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Lf=new U,Df=new U,Da=class extends fh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Lf.fromBufferAttribute(e,i),Df.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Lf.distanceTo(Df);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dh=class extends pi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uf=new Ht,ph=new ao,ca=new Wn,la=new U,ho=class extends ln{constructor(t=new re,e=new dh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;Uf.copy(i).invert(),ph.copy(t.ray).applyMatrix4(Uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=l.getX(p);la.fromBufferAttribute(u,m),Nf(la,m,c,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)la.fromBufferAttribute(u,p),Nf(la,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nf(s,t,e,n,i,r,o){let a=ph.distanceSqToPoint(s);if(a<e){let c=new U;ph.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gn=class extends cn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new gt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,i=[],r=[],o=[],a=new U,c=new Ht;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ke(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ke(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},uo=class extends Xn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mh=class extends uo{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ha=new U,hl=new Yh,ul=new Yh,fl=new Yh,Xi=class extends Xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ha.subVectors(i[0],i[1]).add(i[0]),l=ha);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ha.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),hl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,m),ul.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,m),fl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ul.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),fl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(hl.calc(c),ul.calc(c),fl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function j1(s,t){let e=1-s;return e*e*t}function Q1(s,t){return 2*(1-s)*s*t}function tv(s,t){return s*s*t}function no(s,t,e,n){return j1(s,t)+Q1(s,e)+tv(s,n)}function ev(s,t){let e=1-s;return e*e*e*t}function nv(s,t){let e=1-s;return 3*e*e*s*t}function iv(s,t){return 3*(1-s)*s*s*t}function sv(s,t){return s*s*s*t}function io(s,t,e,n,i){return ev(s,t)+nv(s,e)+iv(s,n)+sv(s,i)}var Ua=class extends Xn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(t,i.x,r.x,o.x,a.x),io(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gh=class extends Xn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(t,i.x,r.x,o.x,a.x),io(t,i.y,r.y,o.y,a.y),io(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Xn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xh=class extends Xn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Xn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(no(t,i.x,r.x,o.x),no(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Xn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(no(t,i.x,r.x,o.x),no(t,i.y,r.y,o.y),no(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(zf(a,c.x,l.x,h.x,u.x),zf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:mh,CatmullRomCurve3:Xi,CubicBezierCurve:Ua,CubicBezierCurve3:gh,EllipseCurve:uo,LineCurve:Na,LineCurve3:xh,QuadraticBezierCurve:za,QuadraticBezierCurve3:Fa,SplineCurve:ka}),vh=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ba[i.type]().fromJSON(i))}return this}},Oa=class extends vh{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Na(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new za(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ua(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new uo(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ha=class s extends re{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ke(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new U,f=new gt,d=new U,p=new U,v=new U,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-m,d.z=x*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){let _=n+y*h*i,M=Math.sin(_),b=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*b,o.push(u.x,u.y,u.z),f.x=y/e,f.y=E/(t.length-1),a.push(f.x,f.y);let S=c[3*E+0]*M,A=c[3*E+1],T=c[3*E+0]*b;l.push(S,A,T)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,b=M,E=M+t.length,S=M+t.length+1,A=M+1;r.push(b,E,A),r.push(S,A,E)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var br=class s extends re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jt=class s extends re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,x=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function y(){let M=new U,b=new U,E=0,S=(e-t)/n;for(let A=0;A<=r;A++){let T=[],w=A/r,R=w*(e-t)+t;for(let D=0;D<=i;D++){let N=D/i,k=N*c+a,V=Math.sin(k),O=Math.cos(k);b.x=R*V,b.y=-w*n+m,b.z=R*O,u.push(b.x,b.y,b.z),M.set(V,S,O).normalize(),f.push(M.x,M.y,M.z),d.push(N,1-w),T.push(p++)}v.push(T)}for(let A=0;A<i;A++)for(let T=0;T<r;T++){let w=v[T][A],R=v[T+1][A],D=v[T+1][A+1],N=v[T][A+1];(t>0||T!==0)&&(h.push(w,R,N),E+=3),(e>0||T!==r-1)&&(h.push(R,D,N),E+=3)}l.addGroup(x,E,0),x+=E}function _(M){let b=p,E=new gt,S=new U,A=0,T=M===!0?t:e,w=M===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),p++;let R=p;for(let D=0;D<=i;D++){let k=D/i*c+a,V=Math.cos(k),O=Math.sin(k);S.x=T*O,S.y=m*w,S.z=T*V,u.push(S.x,S.y,S.z),f.push(0,w,0),E.x=V*.5+.5,E.y=O*.5*w+.5,d.push(E.x,E.y),p++}for(let D=0;D<i;D++){let N=b+D,k=R+D;M===!0?h.push(k,k+1,N):h.push(k+1,k,N),A+=3}l.addGroup(x,A,M===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fs=class s extends jt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yh=class s extends re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new U,M=new U,b=new U;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],M),d(e[E+2],b),c(_,M,b,y)}function c(y,_,M,b){let E=b+1,S=[];for(let A=0;A<=E;A++){S[A]=[];let T=y.clone().lerp(M,A/E),w=_.clone().lerp(M,A/E),R=E-A;for(let D=0;D<=R;D++)D===0&&A===E?S[A][D]=T:S[A][D]=T.clone().lerp(w,D/R)}for(let A=0;A<E;A++)for(let T=0;T<2*(E-A)-1;T++){let w=Math.floor(T/2);T%2===0?(f(S[A][w+1]),f(S[A+1][w]),f(S[A][w])):(f(S[A][w+1]),f(S[A+1][w+1]),f(S[A+1][w]))}}function l(y){let _=new U;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new U;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=m(y)/2/Math.PI+.5,b=x(y)/Math.PI+.5;o.push(M,1-b)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],M=o[y+2],b=o[y+4],E=Math.max(_,M,b),S=Math.min(_,M,b);E>.9&&S<.1&&(_<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let y=new U,_=new U,M=new U,b=new U,E=new gt,S=new gt,A=new gt;for(let T=0,w=0;T<r.length;T+=9,w+=6){y.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),E.set(o[w+0],o[w+1]),S.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),b.copy(y).add(_).add(M).divideScalar(3);let R=m(b);v(E,w+0,y,R),v(S,w+2,_,R),v(A,w+4,M,R)}}function v(y,_,M,b){b<0&&y.x===1&&(o[_]=y.x-1),M.x===0&&M.z===0&&(o[_]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var ds=class extends Oa{constructor(t){super(t),this.uuid=Tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Oa().fromJSON(i))}return this}},rv={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ld(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=hv(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return fo(r,o,e,a,c,d,0),o}};function ld(s,t,e,n,i){let r,o;if(i===Mv(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Ff(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ff(r,s[r],s[r+1],o);return o&&ec(o,o.next)&&(mo(o),o=o.next),o}function Is(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ec(e,e.next)||Ve(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&mv(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?av(s,n,i,r):ov(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),mo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=cv(Is(s),t,e),fo(s,t,e,n,i,r,2)):o===2&&lv(s,t,e,n,i,r):fo(Is(s),t,e,n,i,r,1);break}}}function ov(s){let t=s.prev,e=s,n=s.next;if(Ve(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&lr(i,a,r,c,o,l,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function av(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ve(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,x=_h(d,p,t,e,n),y=_h(v,m,t,e,n),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=x&&M&&M.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&lr(a,h,c,u,l,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&lr(a,h,c,u,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=x;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&lr(a,h,c,u,l,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&lr(a,h,c,u,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cv(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!ec(i,r)&&hd(i,n,n.next,r)&&po(i,r)&&po(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),mo(n),mo(n.next),n=s=r),n=n.next}while(n!==s);return Is(n)}function lv(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vv(o,a)){let c=ud(o,a);o=Is(o,o.next),c=Is(c,c.next),fo(o,t,e,n,i,r,0),fo(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function hv(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=ld(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(xv(l));for(i.sort(uv),r=0;r<i.length;r++)e=fv(i[r],e);return e}function uv(s,t){return s.x-t.x}function fv(s,t){let e=dv(s,t);if(!e)return t;let n=ud(e,s);return Is(n,n.next),Is(e,e.next)}function dv(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&lr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),po(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&pv(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function pv(s,t){return Ve(s.prev,s,t.prev)<0&&Ve(t.next,s,s.next)<0}function mv(s,t,e,n){let i=s;do i.z===0&&(i.z=_h(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gv(i)}function gv(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function _h(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function lr(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function vv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!yv(s,t)&&(po(s,t)&&po(t,s)&&_v(s,t)&&(Ve(s.prev,s,t.prev)||Ve(s,t.prev,t))||ec(s,t)&&Ve(s.prev,s,s.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ec(s,t){return s.x===t.x&&s.y===t.y}function hd(s,t,e,n){let i=fa(Ve(s,t,e)),r=fa(Ve(s,t,n)),o=fa(Ve(e,n,s)),a=fa(Ve(e,n,t));return!!(i!==r&&o!==a||i===0&&ua(s,e,t)||r===0&&ua(s,n,t)||o===0&&ua(e,s,n)||a===0&&ua(e,t,n))}function ua(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function fa(s){return s>0?1:s<0?-1:0}function yv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function po(s,t){return Ve(s.prev,s,s.next)<0?Ve(s,t,s.next)>=0&&Ve(s,s.prev,t)>=0:Ve(s,t,s.prev)<0||Ve(s,s.next,t)<0}function _v(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ud(s,t){let e=new Mh(s.i,s.x,s.y),n=new Mh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(s,t,e,n){let i=new Mh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function mo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mh(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var so=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];kf(t),Bf(n,t);let o=t.length;e.forEach(kf);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Bf(n,e[c]);let a=rv.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function kf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Bf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ps=class s extends re{constructor(t=new ds([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:wv,_,M=!1,b,E,S,A;x&&(_=x.getSpacedPoints(h),M=!0,f=!1,b=x.computeFrenetFrames(h,!1),E=new U,S=new U,A=new U),f||(m=0,d=0,p=0,v=0);let T=a.extractPoints(l),w=T.shape,R=T.holes;if(!so.isClockWise(w)){w=w.reverse();for(let ft=0,vt=R.length;ft<vt;ft++){let z=R[ft];so.isClockWise(z)&&(R[ft]=z.reverse())}}let N=so.triangulateShape(w,R),k=w;for(let ft=0,vt=R.length;ft<vt;ft++){let z=R[ft];w=w.concat(z)}function V(ft,vt,z){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(vt,z)}let O=w.length,tt=N.length;function G(ft,vt,z){let Ot,yt,St,_t=ft.x-vt.x,Xt=ft.y-vt.y,At=z.x-ft.x,P=z.y-ft.y,C=_t*_t+Xt*Xt,Z=_t*P-Xt*At;if(Math.abs(Z)>Number.EPSILON){let it=Math.sqrt(C),mt=Math.sqrt(At*At+P*P),ot=vt.x-Xt/it,kt=vt.y+_t/it,It=z.x-P/mt,L=z.y+At/mt,H=((It-ot)*P-(L-kt)*At)/(_t*P-Xt*At);Ot=ot+_t*H-ft.x,yt=kt+Xt*H-ft.y;let B=Ot*Ot+yt*yt;if(B<=2)return new gt(Ot,yt);St=Math.sqrt(B/2)}else{let it=!1;_t>Number.EPSILON?At>Number.EPSILON&&(it=!0):_t<-Number.EPSILON?At<-Number.EPSILON&&(it=!0):Math.sign(Xt)===Math.sign(P)&&(it=!0),it?(Ot=-Xt,yt=_t,St=Math.sqrt(C)):(Ot=_t,yt=Xt,St=Math.sqrt(C/2))}return new gt(Ot/St,yt/St)}let ut=[];for(let ft=0,vt=k.length,z=vt-1,Ot=ft+1;ft<vt;ft++,z++,Ot++)z===vt&&(z=0),Ot===vt&&(Ot=0),ut[ft]=G(k[ft],k[z],k[Ot]);let et=[],X,lt=ut.concat();for(let ft=0,vt=R.length;ft<vt;ft++){let z=R[ft];X=[];for(let Ot=0,yt=z.length,St=yt-1,_t=Ot+1;Ot<yt;Ot++,St++,_t++)St===yt&&(St=0),_t===yt&&(_t=0),X[Ot]=G(z[Ot],z[St],z[_t]);et.push(X),lt=lt.concat(X)}for(let ft=0;ft<m;ft++){let vt=ft/m,z=d*Math.cos(vt*Math.PI/2),Ot=p*Math.sin(vt*Math.PI/2)+v;for(let yt=0,St=k.length;yt<St;yt++){let _t=V(k[yt],ut[yt],Ot);Mt(_t.x,_t.y,-z)}for(let yt=0,St=R.length;yt<St;yt++){let _t=R[yt];X=et[yt];for(let Xt=0,At=_t.length;Xt<At;Xt++){let P=V(_t[Xt],X[Xt],Ot);Mt(P.x,P.y,-z)}}}let Tt=p+v;for(let ft=0;ft<O;ft++){let vt=f?V(w[ft],lt[ft],Tt):w[ft];M?(S.copy(b.normals[0]).multiplyScalar(vt.x),E.copy(b.binormals[0]).multiplyScalar(vt.y),A.copy(_[0]).add(S).add(E),Mt(A.x,A.y,A.z)):Mt(vt.x,vt.y,0)}for(let ft=1;ft<=h;ft++)for(let vt=0;vt<O;vt++){let z=f?V(w[vt],lt[vt],Tt):w[vt];M?(S.copy(b.normals[ft]).multiplyScalar(z.x),E.copy(b.binormals[ft]).multiplyScalar(z.y),A.copy(_[ft]).add(S).add(E),Mt(A.x,A.y,A.z)):Mt(z.x,z.y,u/h*ft)}for(let ft=m-1;ft>=0;ft--){let vt=ft/m,z=d*Math.cos(vt*Math.PI/2),Ot=p*Math.sin(vt*Math.PI/2)+v;for(let yt=0,St=k.length;yt<St;yt++){let _t=V(k[yt],ut[yt],Ot);Mt(_t.x,_t.y,u+z)}for(let yt=0,St=R.length;yt<St;yt++){let _t=R[yt];X=et[yt];for(let Xt=0,At=_t.length;Xt<At;Xt++){let P=V(_t[Xt],X[Xt],Ot);M?Mt(P.x,P.y+_[h-1].y,_[h-1].x+z):Mt(P.x,P.y,u+z)}}}K(),ht();function K(){let ft=i.length/3;if(f){let vt=0,z=O*vt;for(let Ot=0;Ot<tt;Ot++){let yt=N[Ot];Bt(yt[2]+z,yt[1]+z,yt[0]+z)}vt=h+m*2,z=O*vt;for(let Ot=0;Ot<tt;Ot++){let yt=N[Ot];Bt(yt[0]+z,yt[1]+z,yt[2]+z)}}else{for(let vt=0;vt<tt;vt++){let z=N[vt];Bt(z[2],z[1],z[0])}for(let vt=0;vt<tt;vt++){let z=N[vt];Bt(z[0]+O*h,z[1]+O*h,z[2]+O*h)}}n.addGroup(ft,i.length/3-ft,0)}function ht(){let ft=i.length/3,vt=0;bt(k,vt),vt+=k.length;for(let z=0,Ot=R.length;z<Ot;z++){let yt=R[z];bt(yt,vt),vt+=yt.length}n.addGroup(ft,i.length/3-ft,1)}function bt(ft,vt){let z=ft.length;for(;--z>=0;){let Ot=z,yt=z-1;yt<0&&(yt=ft.length-1);for(let St=0,_t=h+m*2;St<_t;St++){let Xt=O*St,At=O*(St+1),P=vt+Ot+Xt,C=vt+yt+Xt,Z=vt+yt+At,it=vt+Ot+At;Gt(P,C,Z,it)}}}function Mt(ft,vt,z){c.push(ft),c.push(vt),c.push(z)}function Bt(ft,vt,z){Ut(ft),Ut(vt),Ut(z);let Ot=i.length/3,yt=y.generateTopUV(n,i,Ot-3,Ot-2,Ot-1);Kt(yt[0]),Kt(yt[1]),Kt(yt[2])}function Gt(ft,vt,z,Ot){Ut(ft),Ut(vt),Ut(Ot),Ut(vt),Ut(z),Ut(Ot);let yt=i.length/3,St=y.generateSideWallUV(n,i,yt-6,yt-3,yt-2,yt-1);Kt(St[0]),Kt(St[1]),Kt(St[3]),Kt(St[1]),Kt(St[2]),Kt(St[3])}function Ut(ft){i.push(c[ft*3+0]),i.push(c[ft*3+1]),i.push(c[ft*3+2])}function Kt(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ba[i.type]().fromJSON(i)),new s(n,t.options)}},wv={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new gt(r,o),new gt(a,c),new gt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new gt(o,1-c),new gt(l,1-u),new gt(f,1-p),new gt(v,1-x)]:[new gt(a,1-c),new gt(h,1-u),new gt(d,1-p),new gt(m,1-x)]}};function bv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Va=class s extends yh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var In=class s extends re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],p=[],v=[],m=[];for(let x=0;x<=n;x++){let y=[],_=x/n,M=0;x===0&&o===0?M=.5/e:x===n&&c===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let E=b/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+M,1-_),y.push(l++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let _=h[x][y+1],M=h[x][y],b=h[x+1][y],E=h[x+1][y+1];(x!==0||o>0)&&d.push(_,M,E),(x!==n-1||c<Math.PI)&&d.push(M,b,E)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qe=class s extends re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let v=p/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let v=(i+1)*d+p-1,m=(i+1)*(d-1)+p-1,x=(i+1)*(d-1)+p,y=(i+1)*d+p;o.push(v,m,y),o.push(m,x,y)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Er=class s extends re{constructor(t=new Fa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new gt,h=new U,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),x()}function m(_){h=t.getPointAt(_/e,h);let M=o.normals[_],b=o.binormals[_];for(let E=0;E<=i;E++){let S=E/i*Math.PI*2,A=Math.sin(S),T=-Math.cos(S);c.x=T*M.x+A*b.x,c.y=T*M.y+A*b.y,c.z=T*M.z+A*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function x(){for(let _=1;_<=e;_++)for(let M=1;M<=i;M++){let b=(i+1)*(_-1)+(M-1),E=(i+1)*_+(M-1),S=(i+1)*_+M,A=(i+1)*(_-1)+M;p.push(b,E,A),p.push(E,S,A)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=i;M++)l.x=_/e,l.y=M/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var oe=class extends pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},go=class extends oe{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ga=class extends pi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function da(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ev(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Sr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends Sr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,a=2*e-n;break;case Du:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lu:o=t,c=2*n-e;break;case Du:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),v=p*p,m=v*p,x=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let b=0;b!==a;++b)r[b]=x*o[h+b]+y*o[l+b]+_*o[c+b]+M*o[u+b];return r}},bh=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Eh=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Uc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Ev(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Jl;var Ls=class extends si{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=ya;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends si{};Sh.prototype.ValueTypeName="color";var Th=class extends si{};Th.prototype.ValueTypeName="number";var Ah=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Te.slerpFlat(r,0,o,l-a,o,l,c);return r}},Wa=class extends si{InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends si{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ya;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends si{};Rh.prototype.ValueTypeName="vector";var Of={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ch=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Sv=new Ch,xo=class{constructor(t){this.manager=t!==void 0?t:Sv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},Ih=class extends Error{constructor(t,e){super(t),this.response=e}},Ph=class extends xo{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Of.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Fi[t]!==void 0){Fi[t].push({onLoad:e,onProgress:n,onError:i});return}Fi[t]=[],Fi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Fi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(x){y();function y(){u.read().then(({done:_,value:M})=>{if(_)x.close();else{v+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let E=0,S=h.length;E<S;E++){let A=h[E];A.onProgress&&A.onProgress(b)}x.enqueue(M),y()}},_=>{x.error(_)})}}});return new Response(m)}else throw new Ih(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Of.add(t,l);let h=Fi[t];delete Fi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Fi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Fi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Xa=class extends xo{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Wi,a=new Ph(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Fn,o.wrapT=l.wrapT!==void 0?l.wrapT:Fn,o.magFilter=l.magFilter!==void 0?l.magFilter:ze,o.minFilter=l.minFilter!==void 0?l.minFilter:ze,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=on),l.mipmapCount===1&&(o.minFilter=ze),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},n,i),o}};var vo=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var dl=new Ht,Hf=new U,Vf=new U,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lh=class extends qa{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ma*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ya=class extends vo{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Dh=class extends qa{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Dh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Za=class extends vo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ka=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $h="\\[\\]\\.:\\/",Tv=new RegExp("["+$h+"]","g"),Zh="[^"+$h+"]",Av="[^"+$h.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),Pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Lv=new RegExp("^"+Rv+Cv+Iv+Pv+"$"),Dv=["material","materials","bones","map"],Uh=class{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(t){let e=Lv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Uh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nh);var nc=class{start(){if(this.c){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=this.g=t.createGain();e.gain.value=.5,e.connect(t.destination),this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.eng=t.createGain(),this.eng.gain.value=0,this.lp.connect(this.eng),this.eng.connect(e),this.osc=[["sawtooth",.5,.4],["square",.25,.22],["sawtooth",1.01,.2],["triangle",2,.15]].map(([o,a,c])=>{let l=t.createOscillator(),h=t.createGain();return l.type=o,h.gain.value=c,l.connect(h),h.connect(this.lp),l.start(),[l,a]});let n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),i=n.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;let r=(o,a,c)=>{let l=t.createBufferSource(),h=t.createBiquadFilter(),u=t.createGain();return l.buffer=n,l.loop=!0,h.type=o,h.frequency.value=a,h.Q.value=c,u.gain.value=0,l.connect(h),h.connect(u),u.connect(e),l.start(),[u,h]};this.wind=r("lowpass",500,.3),this.tyre=r("bandpass",900,.8)}update(t,e,n){if(!this.c)return;let i=this.c.currentTime,r=45+t.rpm*190;for(let[o,a]of this.osc)o.frequency.setTargetAtTime(r*a*1.5,i,.03);this.lp.frequency.setTargetAtTime(260+t.rpm*1500+e*900,i,.05),this.eng.gain.setTargetAtTime(n?.1+e*.13:0,i,.06),this.wind[0].gain.setTargetAtTime(n?Math.min(.3,t.speed*t.speed*6e-5):.01,i,.1),this.wind[1].frequency.setTargetAtTime(300+t.speed*14,i,.1),this.tyre[0].gain.setTargetAtTime(n&&!t.air?Math.min(.3,t.slip*.5+(t.surf===1?t.speed*.003:0)):0,i,.05),this.tyre[1].frequency.setTargetAtTime(t.surf===0?1100:t.surf===1?420:2300,i,.05)}siren(t){if(this.c){if(!this.sr){if(!t)return;let e=this.c.createOscillator(),n=this.c.createOscillator(),i=this.c.createGain();this.sr=this.c.createGain(),this.sr.gain.value=0,e.type="triangle",e.frequency.value=900,n.frequency.value=.45,i.gain.value=330,n.connect(i),i.connect(e.frequency),e.connect(this.sr),this.sr.connect(this.g),e.start(),n.start()}this.sr.gain.setTargetAtTime(t*.16,this.c.currentTime,.15)}}beep(t,e=.15){if(!this.c)return;let n=this.c.createOscillator(),i=this.c.createGain(),r=this.c.currentTime;n.frequency.value=t,i.gain.setValueAtTime(.16,r),i.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(i),i.connect(this.g),n.start(),n.stop(r+e)}burst(t,e,n,i,r){if(!this.c||r<.02)return;let o=this.c,a=o.currentTime,c=o.createBufferSource(),l=o.createBiquadFilter(),h=o.createGain();if(!this.nb){this.nb=o.createBuffer(1,o.sampleRate,o.sampleRate);let u=this.nb.getChannelData(0);for(let f=0;f<u.length;f++)u[f]=Math.random()*2-1}c.buffer=this.nb,l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(n,a+i),h.gain.setValueAtTime(r,a),h.gain.exponentialRampToValueAtTime(.001,a+i),c.connect(l),l.connect(h),h.connect(this.g),c.start(a,Math.random()*.4),c.stop(a+Math.min(i,.58))}shot(t){this.burst("bandpass",2600,500,.08,t*.5)}whoosh(t){this.burst("bandpass",500,2200,.5,t*.5)}boom(t){this.burst("lowpass",1800,60,.58,t*1.3),this.thump(t)}knock(t,e){if(this.burst("bandpass",e?1900:700,e?420:160,e?.22:.12,t*.8),e&&this.c){let n=this.c.currentTime,i=this.c.createOscillator(),r=this.c.createGain();i.type="triangle",i.frequency.value=340+Math.random()*420,r.gain.setValueAtTime(t*.12,n),r.gain.exponentialRampToValueAtTime(8e-4,n+.45),i.connect(r),r.connect(this.g),i.start(n),i.stop(n+.5)}}thump(t){if(!this.c)return;let e=this.c.createOscillator(),n=this.c.createGain(),i=this.c.currentTime;e.frequency.setValueAtTime(120,i),e.frequency.exponentialRampToValueAtTime(35,i+.2),n.gain.setValueAtTime(t*.6,i),n.gain.exponentialRampToValueAtTime(.001,i+.25),e.connect(n),n.connect(this.g),e.start(),e.stop(i+.3)}};function de(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new re,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=fd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=fd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function fd(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qt(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var yo=new U;function qn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let l=.5*o/(o+a),h=1-yo.angleTo(s)/c;return Math.sign(yo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var ic=class extends te{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,c=new U,l=new U(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new U,v=.5/i;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),f[x+0]=qn(p,c,"z","y",r,n),f[x+1]=1-qn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[x+0]=1-qn(p,c,"z","y",r,n),f[x+1]=1-qn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[x+0]=1-qn(p,c,"x","z",r,t),f[x+1]=qn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[x+0]=1-qn(p,c,"x","z",r,t),f[x+1]=1-qn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[x+0]=1-qn(p,c,"x","y",r,t),f[x+1]=1-qn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[x+0]=qn(p,c,"x","y",r,t),f[x+1]=1-qn(p,c,"y","x",r,e);break}}};function $e(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var J=(s,t=0,e=1)=>s<t?t:s>e?e:s,st=(s,t,e)=>s+(t-s)*e,fe=(s,t,e)=>{let n=J((e-s)/(t-s));return n*n*(3-2*n)},ps=class{constructor(t){let e=$e(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=e()*(i+1)|0,o=n[i];n[i]=n[r],n[r]=o}this.p=new Uint8Array(512),this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let i=0;i<512;i++)this.p[i]=n[i&255];for(let i=0;i<256;i++){let r=e()*Math.PI*2;this.gx[i]=Math.cos(r),this.gy[i]=Math.sin(r)}}n(t,e,n=0){let i=Math.floor(t),r=Math.floor(e),o=t-i,a=e-r,c=i+1,l=r+1;n&&(i=(i%n+n)%n,c=(c%n+n)%n,r=(r%n+n)%n,l=(l%n+n)%n);let h=this.p,u=this.gx,f=this.gy,d=h[h[i&255]+(r&255)],p=h[h[c&255]+(r&255)],v=h[h[i&255]+(l&255)],m=h[h[c&255]+(l&255)],x=o*o*o*(o*(o*6-15)+10),y=a*a*a*(a*(a*6-15)+10),_=u[d]*o+f[d]*a,M=u[p]*(o-1)+f[p]*a,b=u[v]*o+f[v]*(a-1),E=u[m]*(o-1)+f[m]*(a-1),S=_+(M-_)*x;return(S+(b+(E-b)*x-S)*y)*1.5}fbm(t,e,n=5,i=0){let r=0,o=.5;for(let a=0;a<n;a++)r+=o*this.n(t,e,i),t*=2,e*=2,i*=2,o*=.5;return r}ridged(t,e,n=5,i=0){let r=0,o=.5,a=1;for(let c=0;c<n;c++){let l=1-Math.abs(this.n(t,e,i));l*=l,r+=o*l*a,a=J(l*1.6),t*=2,e*=2,i*=2,o*=.5}return r}cell(t,e,n){let i=Math.floor(t),r=Math.floor(e),o=9,a=9;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=i+l,u=r+c,f=this.p[this.p[(h%n+n)%n&255]+((u%n+n)%n&255)],d=h+.5+this.gx[f]*.45-t,p=u+.5+this.gy[f]*.45-e,v=Math.sqrt(d*d+p*p);v<o?(a=o,o=v):v<a&&(a=v)}return a-o}};var hn={uTime:{value:0},uSSS:{value:1},uNrm:{value:1},uRefl:{value:1},uSoft:{value:1},tRefl:{value:null},tRip:{value:null},uRip:{value:new Me(0,0,1,0)},tDyn:{value:null},uDyn:{value:0},uReflM:{value:new Ht},uSnowLit:{value:new Pt(1,1,1)}};function dd(s){let t="shadowmap_pars_fragment",e=se[t],n=e.indexOf("float getShadow("),i=e.indexOf("vec2 cubeToUV");if(n<0||i<0)throw new Error("three.js shadow chunk changed");se[t]=e.slice(0,n).replace("unpackRGBAToDepth( texture2D( depths, uv ) )","unpackRGBAToDepth( textureLod( depths, uv, 0. ) )")+`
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
    for ( int i = 0; i < ${s}; i ++ ) {
      float r = sqrt( ( float( i ) + 0.5 ) / ${s}.0 ), t = ang + float( i ) * 2.399963;
      lit += texture2DCompare( shadowMap, c.xy + vec2( cos( t ), sin( t ) ) * r * px * pen, c.z );
    }
    return mix( 1.0, lit / ${s}.0, fade );
  }
  `+e.slice(i)}var _o=(s,t,e)=>`
  #include <lights_fragment_begin>
  { vec3 sL = directLight.direction; float sN = dot( normal, sL );
    float sW = max( 0.0, pow( saturate( ( sN + 0.55 ) / 1.55 ), 2.0 ) - saturate( sN ) ) * ${t.toFixed(2)};
    float sT = pow( saturate( dot( geometryViewDir, - normalize( sL + normal * 0.35 ) ) ), 5.0 ) * ${e.toFixed(2)};
    reflectedLight.directDiffuse += uSSS * ( sW + sT ) * directLight.color * diffuseColor.rgb * vec3( ${s} ); }`;function Ie(s,t,e){return s.onBeforeCompile=n=>{for(let i in hn)n.uniforms[i]=hn[i];t&&t(n),n.fragmentShader=`uniform float uSSS, uNrm, uTime;
`+n.fragmentShader},s.customProgramCacheKey=()=>e,s}var ri=(s,t="std")=>Ie(new oe(s),null,t),sc=`uniform sampler2D tRip; uniform vec4 uRip;
  vec2 ripple( vec2 p, float dist ){
    vec2 g = ( vec2( sin( p.x * 2.1 + p.y * 1.3 + uTime * 1.9 ) + sin( p.x * 4.7 - p.y * 2.9 - uTime * 2.7 ) * .6, cos( p.y * 2.3 - p.x * 1.1 + uTime * 1.6 ) + sin( p.y * 5.1 + p.x * 3.3 + uTime * 3.1 ) * .6 ) ) * .016 * smoothstep( 140., 10., dist );
    if( uRip.w > .5 ){ vec2 q = ( p - uRip.xy ) / uRip.z + .5; vec2 e = min( q, 1. - q ); if( min( e.x, e.y ) > .01 ){ float t = 1. / float( textureSize( tRip, 0 ).x );
      g += vec2( textureLod( tRip, q + vec2( t, 0. ), 0. ).r - textureLod( tRip, q - vec2( t, 0. ), 0. ).r, textureLod( tRip, q + vec2( 0., t ), 0. ).r - textureLod( tRip, q - vec2( 0., t ), 0. ).r ) / ( 2. * t * uRip.z ) * 1.5; } }
    return g; }`;var Ae=[{id:"kestrel",cls:"Supercars",face:"mouth",rim:"five",scoop:1,louver:1,crest:.05,visor:1,name:"Kestrel RS",kind:"Mid-engine supercar",L:4.5,W:2,H:1.14,wb:2.68,R:.345,tw:.27,off:.02,low:.13,deck:[[2.25,.5],[2.05,.6],[1.5,.7],[.9,.8],[0,.86],[-.9,.95],[-1.7,.95],[-2.1,.92],[-2.25,.84]],cabin:[1.2,.22,-.45,-1.75],tuck:.6,spokes:5,wing:0,ducts:1,light:"blade",tail:"strip",color:14039570,top:92,acc:11.5,grip:1.16,ice:.9,awd:.35,drift:.9},{id:"nordwind",cls:"Supercars",face:"duct",rim:"mesh",crest:.055,name:"Nordwind Turbo",kind:"Rear-engine coupe",L:4.5,W:1.9,H:1.3,wb:2.46,R:.345,tw:.27,off:-.04,low:.15,deck:[[2.25,.56],[2.1,.68],[1.6,.8],[1,.86],[0,.9],[-.9,.95],[-1.6,.94],[-2.1,.84],[-2.25,.72]],cabin:[1.02,.22,-.5,-1.95],tuck:.66,spokes:10,wing:.55,ducts:0,light:"round",tail:"strip",color:15249946,top:86,acc:10.8,grip:1.12,ice:1.05,awd:.45,drift:.8},{id:"corsair",cls:"Grand tourers",face:"oval",rim:"y",crest:.045,name:"Corsair GT",kind:"Front-engine grand tourer",L:4.72,W:1.96,H:1.27,wb:2.75,R:.355,tw:.28,off:.12,low:.14,deck:[[2.36,.58],[2.15,.7],[1.6,.84],[.8,.92],[0,.93],[-1,.95],[-1.7,.98],[-2.2,.97],[-2.36,.88]],cabin:[.55,-.22,-.95,-2.05],tuck:.66,spokes:7,wing:.18,ducts:1,light:"blade",tail:"rings",color:1855400,top:90,acc:10.2,grip:1.06,ice:.85,awd:0,drift:1.15},{id:"meridian",cls:"Sport sedans",face:"bars",rim:"mesh",crest:.02,name:"Meridian S",kind:"Executive sedan",L:4.95,W:1.88,H:1.45,wb:2.95,R:.345,tw:.24,off:.08,low:.17,deck:[[2.47,.66],[2.3,.78],[1.8,.92],[1,1],[0,1],[-1,1.02],[-1.7,1.06],[-2.3,1.05],[-2.47,.94]],cabin:[1.02,.28,-.95,-1.75],tuck:.76,spokes:10,wing:0,ducts:0,light:"angel",tail:"strip",color:2237996,sedan:1,top:74,acc:7.8,grip:.98,ice:1.05,awd:.5,drift:.85},{id:"halden",cls:"Sport sedans",face:"wide",rim:"five",crest:.03,name:"Halden V8",kind:"Muscle sedan",L:4.85,W:1.92,H:1.43,wb:2.85,R:.355,tw:.27,off:.08,low:.15,deck:[[2.42,.7],[2.3,.84],[1.8,.95],[1,1.01],[0,1],[-1,1.02],[-1.7,1.05],[-2.25,1.06],[-2.42,.94]],cabin:[.92,.22,-.88,-1.66],tuck:.76,spokes:5,wing:.13,ducts:1,light:"angel",tail:"rings",color:8196640,sedan:1,top:80,acc:9.2,grip:1,ice:.9,awd:0,drift:1.2},{id:"varg",cls:"Sport sedans",face:"wide",rim:"turbine",crest:.035,name:"Varg Rally",kind:"All-wheel-drive rally sedan",L:4.5,W:1.86,H:1.47,wb:2.6,R:.335,tw:.24,off:.08,low:.2,deck:[[2.25,.7],[2.1,.84],[1.65,.95],[1,1.02],[0,1.02],[-1,1.05],[-1.6,1.09],[-2.1,1.08],[-2.25,.96]],cabin:[1,.3,-.85,-1.55],tuck:.78,spokes:6,wing:.62,ducts:1,light:"angel",tail:"L",color:3112912,sedan:1,rally:1,top:72,acc:9.6,grip:1.04,ice:1.4,awd:.5,drift:.95},{id:"aurelion",cls:"Hypercars",name:"Aurelion W16",kind:"Quad-turbo grand hypercar",L:4.56,W:2.05,H:1.21,wb:2.71,R:.362,tw:.31,off:.03,low:.12,deck:[[2.28,.58],[2.1,.71],[1.6,.82],[.95,.89],[0,.92],[-.9,.99],[-1.55,1.03],[-2.05,.98],[-2.28,.87]],cabin:[1.12,.25,-.5,-1.9],tuck:.62,wing:.12,light:"quad",tail:"strip",color:1857204,accent:658448,face:"arch",rim:"y",scoop:1,louver:1,crest:.05,visor:1,cline:1,top:119,acc:13.6,grip:1.18,ice:1,awd:.48,drift:.8},{id:"njord",cls:"Hypercars",name:"Njord One",kind:"Megawatt hybrid hypercar",L:4.5,W:2.04,H:1.12,wb:2.7,R:.355,tw:.31,off:.02,low:.11,deck:[[2.25,.47],[2.05,.6],[1.55,.73],[.95,.8],[0,.84],[-.9,.93],[-1.6,.95],[-2.05,.92],[-2.25,.82]],cabin:[1.3,.3,-.35,-1.75],tuck:.58,wing:.42,light:"blade",tail:"strip",color:15002093,accent:1119255,face:"mouth",rim:"turbine",scoop:1,louver:1,crest:.065,visor:1,stripe:1,top:122,acc:13.9,grip:1.21,ice:.86,awd:.3,drift:.85},{id:"rossano",cls:"Supercars",name:"Rossano SV",kind:"Twin-turbo V8 berlinetta",L:4.6,W:1.98,H:1.19,wb:2.65,R:.355,tw:.29,off:.02,low:.12,deck:[[2.3,.47],[2.1,.61],[1.6,.75],[.95,.83],[0,.87],[-.9,.97],[-1.6,.99],[-2.1,.95],[-2.3,.85]],cabin:[1.16,.2,-.45,-1.9],tuck:.61,wing:0,light:"blade",tail:"rings",color:12586776,face:"wide",rim:"five",scoop:1,louver:1,crest:.07,top:98,acc:12.3,grip:1.18,ice:.88,awd:.1,drift:1.05},{id:"torrente",cls:"Supercars",name:"Torrente V12",kind:"Mid-engine wedge",L:4.8,W:2.06,H:1.13,wb:2.7,R:.36,tw:.31,off:.04,low:.11,deck:[[2.4,.43],[2.2,.53],[1.6,.69],[1,.8],[0,.87],[-.9,.97],[-1.7,1],[-2.2,.96],[-2.4,.87]],cabin:[1.38,.15,-.4,-2.05],tuck:.58,wing:.2,light:"y",tail:"y",color:9420570,face:"wedge",rim:"turbine",scoop:1,louver:1,crest:.04,visor:1,top:99,acc:12.6,grip:1.17,ice:.95,awd:.42,drift:.9},{id:"valken",cls:"Grand tourers",name:"Valken GT",kind:"Long-bonnet V8 coupe",L:4.6,W:1.98,H:1.27,wb:2.63,R:.355,tw:.29,off:.02,low:.13,deck:[[2.3,.62],[2.15,.75],[1.6,.87],[.8,.94],[0,.95],[-1,.97],[-1.6,1],[-2.1,.96],[-2.3,.86]],cabin:[.42,-.28,-.95,-2.02],tuck:.64,wing:.45,light:"angel",tail:"strip",color:4015437,face:"slats",rim:"y",crest:.055,top:90,acc:11,grip:1.13,ice:.85,awd:0,drift:1.12},{id:"brenner",cls:"Sport sedans",name:"Brenner S6",kind:"Twin-turbo sport sedan",L:4.96,W:1.94,H:1.44,wb:2.96,R:.362,tw:.28,off:.1,low:.14,deck:[[2.48,.7],[2.32,.83],[1.8,.95],[1,1.01],[0,1],[-1,1.03],[-1.7,1.07],[-2.3,1.07],[-2.48,.96]],cabin:[.95,.2,-.95,-1.78],tuck:.75,wing:.1,light:"angel",tail:"L",color:2056110,sedan:1,face:"twin",rim:"y",crest:.04,ducts:1,top:87,acc:10.9,grip:1.09,ice:1.1,awd:.4,drift:1.05}],Mo=["Hypercars","Supercars","Grand tourers","Sport sedans"],yi=[14039570,15249946,1855400,8196640,15330800,2237996,2059082,9213084],Kh=s=>t=>{let e=0;for(;e<s.length-2&&t<s[e+1][0];)e++;let n=s[e],i=s[e+1],r=s[Math.max(0,e-1)],o=s[Math.min(s.length-1,e+2)],a=i[0]-n[0],c=J((t-n[0])/a),l=(i[1]-r[1])/(i[0]-r[0])*a,h=(o[1]-n[1])/(o[0]-n[0])*a,u=c*c,f=u*c;return(2*f-3*u+1)*n[1]+(f-2*u+c)*l+(-2*f+3*u)*i[1]+(f-u)*h};function Jh(s,t,e,n){let i=[],r=[],o={};for(let l=0;l<s;l++)for(let h=0;h<t;h++){let u=e(l,h);i.push(u[0],u[1],u[2]),r.push(u[3],u[4])}for(let l=0;l<s-1;l++)for(let h=0;h<t-1;h++){let u=l*t+h,f=n?n(l,h):"paint";f&&(o[f]||(o[f]=[])).push(u,u+1,u+t,u+1,u+t+1,u+t)}let a=new re;a.setAttribute("position",new Vt(i,3)),a.setAttribute("uv",new Vt(r,2)),a.setIndex(Object.values(o).flat()),a.computeVertexNormals();let c={};for(let l in o){let h=a.clone();h.setIndex(o[l]),c[l]=h.toNonIndexed()}return c}function pd(s,t){let e=t>1,n={paint:[],accent:[],glass:[],trim:[],head:[],tail:[],chrome:[]},i=s.W/2,r=s.L/2,o=[s.wb/2+s.off,-s.wb/2+s.off],a=s.R+.045,c=Math.sign,l=(L,H)=>n[L].push(H.index?H.toNonIndexed():H),h=Kh(s.deck),u=L=>{let H=J((Math.abs(L)-(r-.17))/.17);return 1-Math.sqrt(Math.max(0,1-H*H))},f=L=>h(L)-.085*u(L),d=(L,H,B)=>Math.exp(-Math.pow((L-H)/B,2)),p=Kh([[r,.72],[r-.1,.835],[r-.35,.94],[r-.85,.995],[0,.965],[-r+.9,1],[-r+.35,.96],[-r+.1,.885],[-r,.8]]),v=L=>Math.max(...o.map(H=>Math.exp(-Math.pow((L-H)/.46,4)))),m=L=>i*p(L)*(1-.045*(1-v(L))),x=L=>{let H=s.low+.1*fe(r-.5,r,L)+.17*fe(-r+.7,-r,L);for(let B of o){let W=Math.abs(L-B);W<a&&(H=Math.max(H,s.R+Math.sqrt(a*a-W*W)*.985))}return H},y=[[.9,0],[.955,.05],[.975,.2],[.965,.36],[1,.56],[1,.66],[.975,.8],[.93,.9],[.84,.965],[.66,1],[.4,1.02],[.15,1.03],[0,1.032]],_=o[1]+a+.36,M=(L,H)=>{if(!s.scoop)return 0;let B=(L-_)/.33,W=(H-.52-B*.1)/.2;return J((1-B*B-W*W)*1.7)*(.35+.65*fe(1,-.8,B))},b=(L,H,B)=>{let W=Math.abs(H),at=1-v(L),xt=1-fe(.72,.86,B),dt=1-.075*at*d(B,.4,.17)*xt+.013*d(B,.7,.045);for(let Ft of o){let Rt=Math.abs(L-Ft);dt+=.016*d(Rt,a+.02,.05)*(1-fe(.3,.7,B))}return H*m(L)*(W>.8?dt:1)-c(H)*.12*M(L,B)*(W>.85?1:0)},E=(L,H,B)=>{let W=Math.abs(H),at=x(L),xt=fe(r-.05,r-.5,L)*fe(s.cabin[0]-.1,s.cabin[0]+.25,L),dt=f(L)+s.crest*v(L)*d(W,.82,.2)+xt*(.014*d(W,.46,.05)-.012*d(W,.3,.12));return st(Math.min(at,dt-.06),dt,B)},S=[38,100,200][t],A=[12,26,52][t],T=[];for(let L=0;L<=S;L++)T.push(st(r,-r,L/S));for(let L of o)for(let H=0;H<=A;H++)T.push(L+a*Math.cos(H/A*Math.PI)*1.0001);for(let L=1;L<S/12;L++)for(let H of[1,-1])T.push(H*(r-.17*Math.pow(L/(S/12),2)));T.sort((L,H)=>H-L);let w=[],R=[1,2,5][t];for(let L=0;L<y.length-1;L++){let H=y[Math.max(0,L-1)],B=y[L],W=y[L+1],at=y[Math.min(y.length-1,L+2)];for(let xt=0;xt<R;xt++){let dt=xt/R,Ft=Rt=>B[Rt]+.5*dt*(W[Rt]-H[Rt]+dt*(2*H[Rt]-5*B[Rt]+4*W[Rt]-at[Rt]+dt*(3*(B[Rt]-W[Rt])+at[Rt]-H[Rt])));w.push([Math.max(0,Ft(0)),Ft(1)])}}let D=[...w,[0,1.032],...w.slice().reverse().map(([L,H])=>[-L,H])],N=D.length,k=L=>s.cabin[2]+.1+.5*Math.pow(Math.abs((L-.62)/.5),2.2),V=Jh(T.length,N,(L,H)=>{let B=T[L],[W,at]=D[H],xt=E(B,W,at);return[b(B,W,at),xt,B,(B+r)/s.L,J((xt-.1)/1.1)]},(L,H)=>{let B=(T[L]+T[L+1])/2,W=(D[H][0]+D[H+1][0])/2,at=(D[H][1]+D[H+1][1])/2;return at<.09&&B<o[0]-a&&B>o[1]+a?"trim":s.cline&&B<k(E(B,W,at))||s.stripe&&Math.abs(W)<.16&&Math.abs(W)>.05?"accent":"paint"});for(let L in V)l(L,V[L]);let O=L=>{let H=0;for(;H<y.length-2&&L>y[H+1][1];)H++;let B=y[H],W=y[H+1];return st(B[0],W[0],J((L-B[1])/(W[1]-B[1])))},tt=L=>{let H=Math.abs(L);for(let B=6;B<y.length-1;B++)if(H>=y[B+1][0])return st(y[B][1],y[B+1][1],J((y[B][0]-H)/(y[B][0]-y[B+1][0])));return 1.03},G=(L,H,B,W=.008)=>{let at=E(H,.97,0),xt=E(H,.97,1),dt=J((B-at)/(xt-at),0,.93);return[L*(Math.abs(b(H,O(dt),dt))+W),B,H]},ut=(L,H,B=.008)=>{let W=tt(H);return[b(L,H,W)+c(H)*B*.6*fe(.6,.9,Math.abs(H)),E(L,H,W)+B,L]},et=(L,H,B,W=.01)=>{let at=r*L,xt=m(at),dt=x(at),Ft=f(at);return[H*xt*st(.9,.985,Math.sin(J(B)*3.1)),st(dt,Ft,B),at+L*((s.sedan?.06:.075)*(1-H*H)*Math.sin(J(B)*Math.PI)+W)]},X=(L,H,B,W)=>l(L,Jh(H+1,B+1,(at,xt)=>[...W(at/H,xt/B),.5,.95],null).paint),lt=(L,H,B,W=!1,at=H.length*(e?3:2))=>l(L,new Er(new Xi(H.map(xt=>new U(...xt)),W),at,B,e?8:5,W));for(let L of[1,-1])X(L<0&&s.cline?"accent":"paint",e?20:8,e?44:18,(H,B)=>et(L,B*2-1,H,0));let[Tt,K,ht,bt]=s.cabin,Mt=Kh([[Tt,f(Tt)-.02],[st(Tt,K,.5),st(f(Tt),s.H,.63)],[K,s.H-.03],[st(K,ht,.5),s.H],[ht,s.H-.035],[st(ht,bt,.5),st(f(bt),s.H,s.sedan?.58:.62)],[bt,f(bt)-.02]]),Bt=[34,76,150][t],Gt=[];for(let L=0;L<=Bt;L++)Gt.push(st(Tt,bt,L/Bt));let Ut=[[0,0],[0,.12],[0,.4],[0,.7],[0,.86],[.03,.945],[.08,.98],[.15,.997]],Kt=e?[.85,.68,.5,.3,.1,-.1,-.3,-.5,-.68,-.85]:[.75,.5,.2,-.2,-.5,-.75],ft=Ut.length*2+Kt.length,vt=st(f(Tt),f(bt),.5)-.02,z=st(K,ht,s.sedan?.62:.95),Ot=L=>{let H=J((L-vt)/(s.H-vt));return st(i*.865,i*s.tuck,fe(0,1,H)*.45+.55*H)},yt=Jh(Gt.length,ft,(L,H)=>{let B=Gt[L],W=Math.max(Mt(B),f(B)-.02),at=f(B)-.1,xt=(Ft,Rt)=>{let[ae,F]=Ut[Ft],rt=st(at,W,F);return[Rt*(Ot(rt)-ae),rt]},dt;if(H<Ut.length)dt=xt(H,1);else if(H>=Ut.length+Kt.length)dt=xt(ft-1-H,-1);else{let Ft=Kt[H-Ut.length],Rt=xt(Ut.length-1,1);dt=[Ft*Rt[0],W+.024*(1-Ft*Ft)]}return[dt[0],dt[1],B,.5,.95]},(L,H)=>{let B=(Gt[L]+Gt[L+1])/2,W=H<ft/2?H:ft-2-H,at=s.cline&&B<ht+.05?"accent":"paint";return W>=7?B>K+.04&&B<Tt||B<ht-.05&&B>bt+.04?"glass":s.visor?"trim":s.stripe&&Math.abs(Kt[Math.min(H-Ut.length,Kt.length-1)]||1)<.2?"accent":at:W<1||W>=4?s.visor&&B>ht-.1?"trim":at:Mt(B)-f(B)<.11?s.visor&&B>0?"trim":at:Math.abs(B-z)<.045?"trim":B<st(ht,bt,s.sedan?.44:.32)?at:"glass"});for(let L in yt)l(L,yt[L]);let St=(L,H,B,W,at,xt,dt,Ft=0,Rt=0,ae=0)=>{let F=e&&Math.min(H,B,W)>.012?new ic(H,B,W,3,Math.min(H,B,W)*.38):new te(H,B,W);F.applyMatrix4(new Ht().makeRotationFromEuler(new Ge(Ft,Rt,ae))).translate(at,xt,dt),l(L,F)},_t=(L,H,B,W,at,xt,dt,Ft=0)=>l(L,new In(1,e?32:12,e?20:8).scale(H,B,W).rotateY(Ft).translate(at,xt,dt)),Xt=(L,H,B,W,at,xt)=>l(L,new qe(H,B,e?10:6,e?40:18).translate(W,at,xt));for(let L of[-1,1]){let H=[];for(let B=0;B<=12;B++){let W=st(Tt-.12,st(ht,bt,.36),B/12),at=f(W)-.1,xt=st(at,Math.max(Mt(W),f(W)-.02),.12);H.push([L*(Ot(xt)+.004),xt+.012,W])}lt(s.sedan&&s.face!=="wide"?"chrome":"trim",H,.009)}St("trim",s.W*.6,.5,s.L*.84,0,s.low+.29,0),St("trim",s.W*.84,.05,s.wb+s.R,0,s.low+.03,s.off);let At=(L,H,B,W,at,xt=e?24:10)=>X(L,xt,e?12:5,(dt,Ft)=>et(H,st(B(dt)[0],B(dt)[1],Ft),st(W[0],W[1],dt),at)),P=(L,H,B,W,at="chrome",xt=.014)=>{let dt=[];for(let Rt=0;Rt<=14;Rt++)dt.push(et(L,H(Rt/14)[1],st(B[0],B[1],Rt/14),xt));for(let Rt=14;Rt>=0;Rt--)dt.push(et(L,H(Rt/14)[0],st(B[0],B[1],Rt/14),xt));lt(at,dt,W,!0,e?110:44)},C=(L,H,B,W,at,xt=.005,dt=.016)=>{for(let Ft=1;Ft<at;Ft++){let Rt=Ft/at,ae=B(Rt);lt(L,[0,.33,.66,1].map(F=>et(H,st(ae[0],ae[1],F),st(W[0],W[1],Rt),dt)),xt,!1,6)}},Z=(L,H,B,W,at,xt=.006,dt=.016)=>{for(let Ft=1;Ft<at;Ft++)lt(L,[.03,.35,.65,.97].map(Rt=>{let ae=B(Rt);return et(H,st(ae[0],ae[1],Ft/at),st(W[0],W[1],Rt),dt)}),xt,!1,6)},it=(L,H,B=.16)=>W=>{let at=Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,1-Math.min(W,1-W)/B),2)))),xt=(L+H)/2,dt=(H-L)/2*(.72+.28*at);return[xt-dt,xt+dt]},mt=L=>{L(1),L(-1)},ot=(L,H)=>B=>H>0?L(B):[-L(B)[1],-L(B)[0]],kt=(L,H,B,W,at={})=>{At("trim",1,L,H,.01),at.slats?Z(at.slats,1,L,H,W,at.r):C(at.bar||"trim",1,L,H,W,at.r||.004),P(1,L,H,at.t||.009,B)};if(s.face==="arch")kt(H=>{let B=(.17+.07*Math.sin(H*2.3))*Math.sqrt(Math.max(.02,1-Math.pow(H,7)));return[-B,B]},[.1,.93],"chrome",10,{slats:"chrome",r:.0035,t:.014}),mt(H=>{let B=ot(it(.34,.88),H);At("trim",1,B,[.1,.5],.01),C("trim",1,B,[.1,.5],6),P(1,B,[.1,.5],.006,"trim")});else if(s.face==="twin")mt(L=>kt(ot(H=>{let B=it(.025,.225,.2)(H);return[B[0],B[1]]},L),[.3,.93],"chrome",8,{slats:"chrome",r:.005,t:.012})),mt(L=>{let H=ot(it(.5,.92),L);At("trim",1,H,[.1,.45],.01),C("trim",1,H,[.1,.45],5)}),At("trim",1,it(-.42,.42),[.05,.24],.01);else if(s.face==="slats")kt(L=>{let H=.36+.12*(1-L);return[-H,H]},[.3,.86],"chrome",15,{slats:"chrome",r:.007,t:.011}),mt(L=>{let H=ot(it(.55,.93),L);At("trim",1,H,[.08,.4],.01),C("trim",1,H,[.08,.4],4)});else if(s.face==="bars")kt(it(-.42,.42,.12),[.3,.88],"chrome",8,{bar:"chrome",r:.006,t:.011}),mt(L=>At("trim",1,ot(it(.52,.9),L),[.08,.34],.01));else if(s.face==="oval")kt(L=>{let H=.44*Math.sqrt(Math.max(.02,1-Math.pow(Math.abs(L*2-1),2.4)));return[-H,H]},[.2,.74],"chrome",9,{bar:"chrome",r:.004,t:.012}),mt(L=>At("trim",1,ot(it(.58,.9),L),[.1,.42],.01));else if(s.face==="wedge")mt(L=>{let H=ot(B=>[.2+.16*Math.abs(B-.4),.95-.1*B],L);At("trim",1,H,[.06,.62],.01),C("trim",1,H,[.06,.62],7),P(1,H,[.06,.62],.008,"trim")}),At("trim",1,L=>[-.2+.1*L,.2-.1*L],[.04,.3],.01);else if(s.face==="duct")mt(L=>{let H=ot(it(.48,.93),L);At("trim",1,H,[.08,.42],.01),C("trim",1,H,[.08,.42],5)}),At("trim",1,it(-.36,.36),[.08,.3],.01);else{let L=B=>{let W=(s.sedan?.6:.52)+.16*(1-B);return[-W,W]},H=s.sedan?[.28,.8]:[.1,s.face==="wide"?.6:.5];kt(L,H,"trim",s.sedan?9:8,{bar:"trim",r:.006}),s.sedan&&At("trim",1,it(-.8,.8),[.06,.2],.01)}if(X("trim",e?30:12,2,(L,H)=>{let B=L*2-1,W=r-.02-.32*Math.pow(Math.abs(B),2.6);return[B*i*.93,s.low+.035-H*.02,W+st(.1,-.2,H)]}),s.scoop)for(let L of[-1,1]){let H=(W,at,xt)=>{let dt=Math.cos(W)*at*(1-.18*Math.sin(W)),Ft=Math.sin(W)*at,Rt=_+dt*.27,ae=.52+dt*.1+Ft*.155;return G(L,Rt,st(E(Rt,.97,0),E(Rt,.97,1),ae),xt)};X("trim",e?48:20,e?8:4,(W,at)=>H(W*6.2832,at,.004));let B=[];for(let W=0;W<28;W++)B.push(H(W/28*6.2832,1,.003));lt(s.cline?"chrome":"trim",B,.006,!0,e?84:30);for(let W=-1;W<=1;W++)lt("trim",[-.7,0,.7].map(at=>{let xt=_+at*.27*.9;return G(L,xt,st(E(xt,.97,0),E(xt,.97,1),.52+at*.09+W*.07),.014)}),.005,!1,6)}for(let L of[-1,1]){let H=(F,rt,$,nt,Ct,wt,Jt=e?26:12)=>X(F,Jt,e?6:3,(_e,He)=>{let ue=st(rt,$,_e),nn=st(.5,.9,ue),dn=st(r-.1,r-.62,ue),Ci=.085*Math.sqrt(Math.max(.01,Math.sin(Math.PI*(.06+.88*ue))));return ut(dn+st(nt,Ct,He)*.05,L*(nn-st(nt,Ct,He)*Ci),wt)}),B=(F,rt,$)=>{let nt=st(.5,.9,F),Ct=st(r-.1,r-.62,F),wt=ut(Ct+rt*.05,L*(nt-rt*.085),0);_t("chrome",$,$*.7,$,wt[0],wt[1]-$*.12,wt[2]+$*.2),_t("head",$*.62,$*.55,$*.62,wt[0],wt[1]+$*.16,wt[2]+$*.42)};if(s.light==="quad"){H("trim",0,.86,-.75,.75,.007);for(let F=0;F<4;F++)H("head",.08+F*.19,.22+F*.19,-.42,.42,.013,4)}else if(s.light==="blade")H("trim",0,1,-.8,.8,.007),H("head",.05,.97,-.66,-.36,.013),B(.3,.28,.034),B(.52,.26,.031);else if(s.light==="y"){H("trim",.02,.8,-.95,.95,.007),H("head",.05,.4,-.13,.13,.013);let F=rt=>X("head",10,2,($,nt)=>{let Ct=st(.38,.72,$),wt=rt*st(.05,.75,$)+(nt-.5)*.24,Jt=.085,_e=st(r-.1,r-.62,Ct);return ut(_e+wt*.05,L*(st(.5,.9,Ct)-wt*Jt),.013)});F(1),F(-1)}else if(s.light==="round"){let F=ut(r-.42,L*.76,0),rt=.125;_t("trim",rt*1.06,rt*.98,rt*1.25,F[0],F[1]-.03,F[2]+.02),Xt("chrome",rt*.93,.01,F[0],F[1]-.02,F[2]+.115);for(let[$,nt]of[[-1,1],[1,1],[-1,-1],[1,-1]])_t("head",.024,.024,.02,F[0]+$*.045,F[1]-.012+nt*.04,F[2]+.145)}else{let rt=($,nt,Ct,wt,Jt,_e,He=e?24:12)=>X($,He,e?5:3,(ue,nn)=>{let dn=st(nt,Ct,ue),Ci=st(wt,Jt,nn);if(dn<.6)return et(1,L*st(.4,1,dn/.6),.62+Ci*.27,_e);let Xs=r-(dn-.6)/.4*.38,Ii=et(1,L,.62+Ci*.27,0),Vr=Ii[1]+(r-Xs)*.1;return G(L,Xs,Math.min(Vr,E(Xs,.95,.88)),_e+.004)});rt("trim",0,1,0,1,.012),rt("head",.04,.96,.84,.97,.018);for(let $ of[.55,.76]){let nt=et(1,L*$,.735,.014);Xt("head",.041,.006,nt[0],nt[1],nt[2]+.004),_t("chrome",.03,.03,.018,nt[0],nt[1],nt[2]),_t("head",.019,.019,.016,nt[0],nt[1],nt[2]+.009)}}let W=(F,rt,$,nt,Ct,wt,Jt=e?22:10)=>X(F,Jt,3,(_e,He)=>{let ue=st(rt,$,_e),nn=st(nt,Ct,He);if(ue<.75)return et(-1,L*st(0,1,ue/.75),nn,wt);let dn=-r+(ue-.75)/.25*.26,Ci=et(-1,L,nn,0)[1];return G(L,dn,Ci,wt+.002)});if(W("trim",0,s.tail==="strip"?1:.74,.62,.88,.009),s.tail==="strip")W("tail",0,.97,.745,.785,.016),W("tail",.52,.97,.66,.685,.016);else if(s.tail==="rings")for(let F of[.56,.82]){let rt=et(-1,L*F,.745,.012),$=.062;Xt("tail",$,.012,...rt),_t("tail",$*.42,$*.42,.014,rt[0],rt[1],rt[2]-.004),Xt("chrome",$*1.28,.006,...rt)}else if(s.tail==="y")for(let F=0;F<3;F++){let rt=.42+F*.17;lt("tail",[et(-1,L*rt,.86,.018),et(-1,L*(rt+.07),.75,.018),et(-1,L*rt,.64,.018)],.011,!1,10)}else W("tail",.34,.96,.8,.85,.016),W("tail",.34,.38,.66,.82,.016,3),W("tail",.4,.92,.66,.69,.016);let at=st(Tt,K,.5),xt=f(at)+.15,dt=L*(i+.05);_t(s.cline||s.visor?"trim":"paint",.115,.065,.075,dt,xt,at),St("chrome",.17,.085,.006,dt,xt,at-.07),St("trim",.16,.018,.04,L*(i*.93),xt-.06,at+.01,0,0,L*.35),X("trim",14,3,(F,rt)=>{let $=st(o[0]-a-.02,o[1]+a+.02,F);return[L*(i*.93+.035*Math.sin(rt*1.57)),s.low+.1-rt*.075,$]});let Ft=s.sedan?[.02,-.98]:[ht+.28];for(let F of Ft){let rt=E(F,.97,.76),$=[G(L,F+.09,rt,.004),G(L,F,rt,.02),G(L,F-.09,rt,.004)];lt(s.sedan?"chrome":"trim",$,.0095)}let Rt=s.tail==="rings"||s.sedan?[.46,.6]:s.scoop?[.12]:[.52],ae=x(-r)+(s.scoop&&s.tail!=="rings"?.11:.045);for(let F of Rt){let rt=s.scoop&&s.tail!=="rings"?.06:.047;l("chrome",new jt(rt,rt,.2,e?28:12,1,!0).rotateX(Math.PI/2).translate(L*i*F,ae,-r-.02)),l("trim",new br(rt*.95,16).rotateY(Math.PI).translate(L*i*F,ae,-r-.06))}if(s.ducts&&!s.scoop){let F=s.sedan?o[0]-a-.12:o[0]-a-.14;X("trim",6,3,(rt,$)=>G(L,F-.13*$-.05*rt,st(.42,.66,rt),.006)),lt("chrome",[0,.5,1].map(rt=>G(L,F-.05*rt,st(.42,.66,rt),.011)),.006,!1,6)}if(s.cline){let F=[];for(let[rt,$]of[[Tt-.02,0],[K+.3,1],[K,1],[st(K,ht,.5),1],[ht,1],[ht-.32,1]]){let nt=$?Mt(rt)-.035:f(rt)+.01;F.push([L*(Ot(nt)+($?-.03:.01)),nt+($?.012:0),rt])}for(let rt of[.84,.72,.58,.44,.32])F.push(G(L,k(rt)+.02,rt,.012));F.push(G(L,k(.24)+.05,.24,.012)),lt("chrome",F,.017,!1,e?90:34)}}St("chrome",.46,.1,.02,...et(-1,0,.42,.012)),At("trim",-1,it(-.8,.8,.3),[-.02,.3],.012);for(let L=-3;L<=3;L++)St("trim",.012,.09,.4,L*.17,x(-r)+.02,-r+.2,.3);if(s.wing>.3){let L=f(-r+.3)+(s.rally?.34:.25),H=-r+.18,B=s.accent?"accent":s.rally?"paint":"trim";X(B,e?24:10,e?12:6,(W,at)=>{let xt=W*2-1,dt=at*6.2832,Ft=.017*(.5+.5*Math.cos(dt))+.006;return[xt*s.W*.43,L+Math.sin(dt)*Ft+.03*(1-xt*xt)+Math.cos(dt)*-.022,H+Math.cos(dt)*.15]});for(let W of[-1,1])St("trim",.022,L-f(-r+.3)+.08,.15,W*i*.52,(L+f(-r+.3))/2+.01,H+.05,.16),St(B,.014,.13,.34,W*s.W*.43,L,H)}else s.wing&&X(s.cline?"accent":"paint",e?24:10,4,(L,H)=>{let B=(L*2-1)*.86,W=ut(-r+.02+H*.24,B,.006);return[W[0],W[1]+.055*Math.pow(1-H,1.6),W[2]-.05*Math.pow(1-H,2)]});if(s.louver)for(let L=0;L<7;L++){let H=st(ht-.25,bt+.22,L/6),B=Mt(H);St("trim",i*st(.95,.8,L/6),.014,.1,0,B+.03,H,.05)}for(let L of[-1,1])for(let H=0;H<4;H++){let B=o[0]-.02-H*.05;lt("trim",[.34,.46,.58].map(W=>ut(B-W*.12,L*W,.004)),.007,!1,4)}if(e){for(let L of[-1,1]){let H=st(Tt,K,.12);l("trim",new jt(.007,.009,i*.78,6).rotateZ(Math.PI/2-.12).translate(L*i*.32-.1,Mt(H)+.04,H+.03))}Xt("chrome",.036,.007,...ut(r-.05,.001,.012)),Xt("chrome",.036,.007,...et(-1,0,.92,.014)),l("trim",new In(.05,14,8).scale(.45,.8,1.7).translate(0,s.H+.03,st(K,ht,.9)))}if(s.rally){St("trim",.4,.1,.35,0,s.H+.04,K-.15);for(let L of[-.42,-.14,.14,.42])_t("trim",.12,.12,.08,L,f(r-.1)+.02,r+.05),_t("head",.1,.1,.05,L,f(r-.1)+.02,r+.1)}let It={};for(let L in n)n[L].length&&(It[L]=de(n[L].map(H=>{for(let B of Object.keys(H.attributes))["position","normal","uv"].includes(B)||H.deleteAttribute(B);return H})),It[L].setAttribute("dmg",new Qt(new Float32Array(It[L].attributes.position.count),1)));return It.wheel=Nv(s,e),It.caliper=Uv(s),It}function Uv(s){let t=s.R*.73*.72;return new qe(t,.036,8,14,1.1).rotateY(Math.PI/2).scale(1.7,1,1).rotateX(-2.6).translate(s.tw*.1,0,0)}function Nv(s,t){let e=s.R,n=s.tw,i=[],r=(d,p)=>{d=d.index?d.toNonIndexed():d;let v=d.attributes.position.count,m=new Float32Array(v*3),x=new Pt(p);for(let y=0;y<v;y++)x.toArray(m,y*3);d.setAttribute("color",new Qt(m,3)),i.push(d)},o=e*.73,a=(d,p)=>new gt(d,p),c=d=>new Ha(d,t?72:26).rotateZ(-Math.PI/2);r(c([a(o,-n/2),a(e*.9,-n/2-.008),a(e*.985,-n*.4),a(e,-n*.25),a(e,n*.25),a(e*.985,n*.4),a(e*.9,n/2+.008),a(o,n/2)]),723724);let l=s.rally?13081146:s.rim==="mesh"||s.rim==="five"?11844031:s.rim==="y"&&s.sedan?9146776:3882563;if(r(c([a(o*.9,-n*.4),a(o*.93,n*.1),a(o*.97,n*.42),a(o*1.02,n*.5),a(o*1,n*.44)]),l),r(new jt(o*.74,o*.74,.03,26).rotateZ(Math.PI/2).translate(n*.05,0,0),5593180),r(new jt(o*.2,o*.24,.07,14).rotateZ(-Math.PI/2).translate(n*.36,0,0),l),t){for(let d=0;d<46;d++)for(let p of[-1,0,1])r(new te(n*.24,.012,e*6.283/46*.72).rotateY(p*.35).translate(p*n*.29,e+.001,0).rotateX((d+(p?.5:0))/46*6.2832),855310);for(let d of[.8,.86])r(new qe(e*d,.004,5,60).rotateY(Math.PI/2).translate(n/2+.004,0,0),1381654);for(let d=0;d<24;d++)r(new jt(.007,.007,.036,6).rotateZ(Math.PI/2).translate(n*.05,o*(d%2?.6:.48),0).rotateX(d/24*6.2832),789516);for(let d=0;d<5;d++)r(new jt(.013,.013,.03,6).rotateZ(Math.PI/2).translate(n*.4,o*.135,0).rotateX(d/5*6.2832),13685976);r(new qe(o*1,.009,8,72).rotateY(Math.PI/2).translate(n*.47,0,0),13225426)}let h=(d,p,v,m,x=.97,y=l)=>{let _=[],b=[];for(let S=0;S<=6;S++){let A=S/6,T=o*st(.17,x,A),w=st(d,p,A),R=st(v,m,A)*o*.5,D=n*st(.27,.45,Math.pow(A,1.7)),N=st(.05,.022,A);b.push([[D,-R*.72,T,w],[D,R*.72,T,w],[D-N,R,T,w],[D-N,-R,T,w]].map(([k,V,O,tt])=>[k,O*Math.cos(tt)-V*Math.sin(tt),O*Math.sin(tt)+V*Math.cos(tt)]))}for(let S=0;S<6;S++)for(let A=0;A<4;A++){let T=b[S][A],w=b[S][(A+1)%4],R=b[S+1][A],D=b[S+1][(A+1)%4];_.push(...T,...R,...w,...w,...R,...D)}let E=new re;E.setAttribute("position",new Vt(_,3)),E.setAttribute("uv",new Vt(new Float32Array(_.length/3*2),2)),E.computeVertexNormals(),r(E,y)},u=6.2832;if(s.rim==="y")for(let d=0;d<7;d++){let p=d/7*u;h(p,p,.16,.12,.55),h(p-.03,p-.2,.1,.085),h(p+.03,p+.2,.1,.085)}else if(s.rim==="mesh")for(let d=0;d<12;d++){let p=d/12*u;h(p,p+.28,.07,.065),h(p,p-.28,.07,.065)}else if(s.rim==="turbine")for(let d=0;d<14;d++){let p=d/14*u;h(p,p+.34,.075,.15)}else for(let d=0;d<5;d++){let p=d/5*u;h(p-.13,p-.115,.13,.14),h(p+.13,p+.115,.13,.14)}let f=0;for(let d=0;d<f;d++){let p=new te(.035,o*.86,f>8?.028:.062),v=p.attributes.position;for(let m=0;m<v.count;m++){let x=v.getY(m)>0;v.setX(m,v.getX(m)+(x?.03:0)),x||v.setZ(m,v.getZ(m)*1.5)}p.computeVertexNormals(),r(p.translate(n*.36,o*.55,0).rotateX(d/f*6.2832),l)}return de(i)}function zv(s){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1024,256);let n=h=>(h+s.L/2)/s.L*1024,i=h=>256-(h-.1)/1.1*256,r=e.createLinearGradient(0,i(.42),0,i(.1));r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(10,12,16,.6)"),e.fillStyle=r,e.fillRect(0,0,1024,256),e.strokeStyle="rgba(8,8,10,.9)",e.lineWidth=3;let o=(...h)=>{e.beginPath(),h.forEach(([u,f],d)=>d?e.lineTo(n(u),i(f)):e.moveTo(n(u),i(f))),e.stroke()},a=s.cabin[0]-.15,c=s.sedan?-.12:s.cabin[2]-.05;o([a,1],[a-.02,.5],[a-.12,.27],[c,.27],[c,1]),s.sedan&&o([c,.27],[-.85,.27],[-1.08,.6],[-1.15,1]),e.fillStyle="rgba(8,8,10,.85)";for(let h of[s.cabin[0]+.02,s.cabin[3]-.05])e.fillRect(n(h),i(1.2),3,i(.8)-i(1.2));let l=new gn(t);return l.anisotropy=4,l.colorSpace=Se,l}var rc={};function Fv(s,t){s.vertexShader=`attribute float dmg; varying float vDmg; varying vec3 vOP;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDmg = dmg; vOP = position;`),s.fragmentShader=`varying float vDmg; varying vec3 vOP; float gD;
    float dh( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
    float dn( vec3 p ){ vec3 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( mix( dh(i), dh(i+vec3(1,0,0)), f.x ), mix( dh(i+vec3(0,1,0)), dh(i+vec3(1,1,0)), f.x ), f.y ), mix( mix( dh(i+vec3(0,0,1)), dh(i+vec3(1,0,1)), f.x ), mix( dh(i+vec3(0,1,1)), dh(i+vec3(1,1,1)), f.x ), f.y ), f.z ); }
  `+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    gD = 0.;
    if( vDmg > .01 ){ float chip = dn( vOP * 26. ) * .6 + dn( vOP * 70. ) * .4, scr = dn( vec3( vOP.x * 9., vOP.y * 150., vOP.z * 9. ) );
      gD = max( smoothstep( .0, .14, vDmg - chip * 1.15 - .12 ), smoothstep( .74, .84, scr ) * smoothstep( .03, .25, vDmg ) );
      ${t==="cglass"?"diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .5, .56, .6 ), smoothstep( .68, .8, scr ) * smoothstep( .05, .3, vDmg ) + gD * .3 );":"diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( .035 ), vec3( .24, .25, .27 ), dn( vOP * 40. + 7. ) ), gD ) * ( 1. - .35 * vDmg );"} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix( roughnessFactor, .58, gD );`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= 1. - smoothstep( .25, .5, vDmg );`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat *= 1. - gD;
#endif`)}var kv=(s,t,e)=>(Math.sin(s*12.9+t*7.3+e*9.1)+Math.sin(s*5.1-t*11.7+e*6.3+1.3)+Math.sin(e*17.3+s*3.7+4.1))/3;function Bv(s,t,e,n,i,r,o,a){let c=J((o-1.2)*.026,0,.42),l=J(.38+o*.035,.4,1.05);if(c<=0)return 0;let h=0;for(let u of s.panels){u.userData.own||(u.geometry=u.geometry.clone(),u.userData.own=!0);let f=u.geometry,d=f.attributes.position,p=f.attributes.dmg,v=f.attributes.normal,m=d.array,x=p.array,y=new Set;for(let _=0;_<d.count;_++){let M=_*3,b=m[M]-t,E=(m[M+1]-e)*(a?.45:1),S=m[M+2]-n,A=(b*b+E*E+S*S)/(l*l);if(A>=1)continue;let T=(1-A)*(1-A),w=kv(m[M],m[M+1],m[M+2]),R=c*T*(1+w*.55)*(1-x[_]*.75);m[M]+=i*R+w*c*T*.1,m[M+1]+=w*c*T*.22,m[M+2]+=r*R,x[_]=Math.min(1,x[_]+T*(.12+c*2.6)),h+=x[_],y.add(_/3|0)}for(let _ of y){let M=_*9,b=m[M+3]-m[M],E=m[M+4]-m[M+1],S=m[M+5]-m[M+2],A=m[M+6]-m[M],T=m[M+7]-m[M+1],w=m[M+8]-m[M+2],R=E*w-S*T,D=S*A-b*w,N=b*T-E*A,k=Math.hypot(R,D,N)||1;R/=k,D/=k,N/=k;for(let V=0;V<3;V++){let O=_*3+V,tt=Math.min(.85,x[O]*1.3),G=v.getX(O)*R+v.getY(O)*D+v.getZ(O)*N<0?-1:1,ut=st(v.getX(O),R*G,tt),et=st(v.getY(O),D*G,tt),X=st(v.getZ(O),N*G,tt),lt=Math.hypot(ut,et,X)||1;v.setXYZ(O,ut/lt,et/lt,X/lt)}}y.size&&(d.needsUpdate=p.needsUpdate=v.needsUpdate=!0)}return s.damage=Math.min(1,s.damage+c*.42),c}var Ov=(s,t,e)=>n=>{e&&(n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a = 0.;`)),t&&t(n),n.fragmentShader=`uniform samplerCube tDyn; uniform float uDyn;
`+n.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    float dy = uDyn * smoothstep( 55., 18., length( vViewPosition ) ); if( dy > .01 ){ vec3 rw = inverseTransformDirection( reflect( - geometryViewDir, normal ), viewMatrix ); radiance = mix( radiance, textureLod( tDyn, rw, sqrt( material.roughness ) * 5. ).rgb, dy );
    #ifdef USE_CLEARCOAT
      vec3 rc = inverseTransformDirection( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix ); clearcoatRadiance = mix( clearcoatRadiance, textureLod( tDyn, rc, .6 ).rgb, dy );
    #endif
    }`)};function qi(s,t,{player:e=!1,fancy:n=!0,hi:i=!1}={}){let r=s.id+(i?"H":""),o=rc[r]||(rc[r]={...pd(s,i?2:1),map:zv(s)}),a=e?"P":"A",c=(v,m,x)=>Ie(v,Ov(m,m==="cw"?x:_=>{x&&x(_),Fv(_,m)},e),m+a),l=v=>{v.fragmentShader=v.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor *= 1. + .25 * smoothstep( 9., 2., length( vViewPosition ) ) * ( fract( sin( dot( floor( vOP * 420. ), vec3( 12.9, 78.2, 37.7 ) ) ) * 4375.5 ) - .5 );`)},h={paint:c(n?new go({color:t,map:o.map,metalness:.45,roughness:.42,clearcoat:1,clearcoatRoughness:.04,side:me}):new oe({color:t,map:o.map,metalness:.4,roughness:.25,side:me}),n?"paintF":"paint",l),accent:c(new go({color:s.accent||1053204,metalness:.5,roughness:.38,clearcoat:n?1:0,clearcoatRoughness:.05,side:me}),"accent"),caliper:c(new oe({color:s.sedan||s.cline?1724336:14200857,roughness:.35,metalness:.2}),"cw",()=>{}),glass:c(new oe({color:461068,metalness:.25,roughness:.03,side:me}),"cglass"),trim:c(new oe({color:789775,roughness:.5,side:me}),"cs"),chrome:c(new oe({color:13159632,roughness:.18,metalness:1,side:me}),"cglass"),kit:c(new oe({vertexColors:!0,metalness:.55,roughness:.48,side:me}),"cs"),head:c(new oe({color:16777215,emissive:14674687,emissiveIntensity:3,roughness:.2,side:me}),"cs"),tail:c(new oe({color:5899528,emissive:16716808,emissiveIntensity:1,roughness:.25,side:me}),"cs"),wheel:c(new oe({vertexColors:!0,metalness:.55,roughness:.4,side:me}),"cw",v=>{v.fragmentShader=v.fragmentShader.replace("#include <roughnessmap_fragment>","float lm = smoothstep( .01, .06, vColor.r ); float roughnessFactor = mix( .85, .32, lm );").replace("#include <metalnessmap_fragment>","float metalnessFactor = .8 * lm;")})},u=new Fe;u.rotation.order="YXZ";let f=new Fe,d=[],p=[];u.add(f);for(let v of["paint","accent","glass","trim","chrome","head","tail"]){if(!o[v])continue;let m=new Wt(o[v],h[v]);m.castShadow=v==="paint"||v==="accent"||v==="glass",m.userData.p=v,m.receiveShadow=v==="paint",m.userData.src=o[v],f.add(m),p.push(m)}for(let v of[s.wb/2+s.off,-s.wb/2+s.off])for(let m of[1,-1]){let x=new Fe,y=new Fe,_=new Wt(o.wheel,h.wheel);if(_.castShadow=!0,m<0&&(_.rotation.y=Math.PI),y.add(_),x.add(y),i){let M=new Wt(o.caliper,h.caliper);m<0&&(M.scale.x=-1),x.add(M)}x.position.set(m*(s.W/2-s.tw/2-.02),s.R,v),x.userData={spin:y,front:v>0,base:s.R,s:m,z:v},u.add(x),d.push(x)}return{kitMesh:null,spec:s,root:u,body:f,wheels:d,M:h,panels:p,damage:0,dent(...v){return Bv(this,...v)},far(v){if(v===!!this.isFar)return;this.isFar=v;let m=rc[s.id+"L"]||(rc[s.id+"L"]=pd(s,0));for(let x of p)x.userData.own||m[x.userData.p]&&(x.geometry=v?m[x.userData.p]:x.userData.src);for(let x of d)x.userData.spin.children[0].castShadow=!v},repair(){this.damage=0;for(let v of p)v.userData.own&&(v.geometry.dispose(),v.geometry=v.userData.src,v.userData.own=!1)},dispose(){this.repair();for(let v in h)h[v].dispose();u.removeFromParent()}}}var $n={brawler:{name:"Brawler",text:"Bull bar and light plates. Quick, hits hard up front.",hp:100,armor:.12,ram:1.45,acc:1.05},spikes:{name:"Spike Pit",text:"Spiked nose, sills and wheels. Hurts everyone it touches.",hp:95,armor:.08,ram:2.1,acc:1},bulwark:{name:"Bulwark",text:"Welded steel all round. Slow, very hard to kill.",hp:150,armor:.32,ram:1.25,acc:.84}},wn=(s,t)=>{s=s.index?s.toNonIndexed():s;let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++){let o=.86+.28*Math.abs(Math.sin(r*1.7));n[r*3]=i.r*o,n[r*3+1]=i.g*o,n[r*3+2]=i.b*o}return s.setAttribute("color",new Qt(n,3)),s},tn=(s,t,e,n,i,r,o,a=0,c=0,l=0)=>{let h=new te(s,t,e);return h.applyMatrix4(new Ht().makeRotationFromEuler(new Ge(a,c,l))),wn(h.translate(n,i,r),o)},Rr=(s,t,e,n=24)=>wn(new Er(new Xi(s.map(i=>new U(...i)),!1,"catmullrom",.12),n,t,8),e),Ir=(s,t,e,n,i)=>{let r=new fs(s,t,7).translate(0,t/2,0);return r.applyQuaternion(new Te().setFromUnitVectors(new U(0,1,0),new U(...n).normalize())),wn(r.translate(...e),i)},Yn=7172728,md=8012583,Cr=1711135,jh=14197020,gd={};function Hv(s,t){let e=[],n=s.W/2,i=s.L/2,r=s.low,[o,a,c,l]=s.cabin,h=[s.wb/2+s.off,-s.wb/2+s.off],u=s.R+.09,f=b=>{let E=0;for(;E<s.deck.length-2&&b<s.deck[E+1][0];)E++;let[S,A]=[s.deck[E],s.deck[E+1]];return S[1]+(b-S[0])/(A[0]-S[0])*(A[1]-S[1])},d=f(0),p=i-.95,v=f(p)+.05,m=Math.atan((f(p-.4)-f(p+.4))/.8),x=(b,E,S,A)=>e.push(Ir(.025,.03,[b,E,S],[A,0,0],10133412));for(let b of[-1,1])for(let E=0;E<4;E++)e.push(Rr([[b*.16*(E+.5),d+.03,o+.04],[b*.13*(E+.5),s.H+.03,a+.02]],.014,Cr,4));e.push(Rr([[-n*.86,d,c],[-n*.72,s.H+.07,c],[n*.72,s.H+.07,c],[n*.86,d,c]],.035,Yn));for(let b of[-1,1])e.push(Rr([[b*n*.7,s.H+.06,c],[b*n*.62,1,-i+.45]],.03,Yn,6));((b,E,S)=>{e.push(Rr([[-S,r+.18,b-.3],[-S,r+.2,b],[-S*.92,E,b+.03],[S*.92,E,b+.03],[S,r+.2,b],[S,r+.18,b-.3]],.045,Yn,40),Rr([[-S,(r+E)/2+.08,b+.02],[S,(r+E)/2+.08,b+.02]],.04,Yn,4));for(let A of[-1,1])e.push(Rr([[A*S*.4,r+.15,b],[A*S*.4,E,b+.03]],.035,Yn,4),tn(.07,.07,.42,A*S*.55,r+.3,b-.2,Cr))})(i+.26,.78,n*.8);let _=(b,E,S,A)=>{let T=h[0]-u-.03,w=h[1]+u+.03,R=T-w,D=(T+w)/2;for(let N of[-1,1]){let k=N*(n+.03+b/2);e.push(tn(b,E,R,k,r+.08+E/2,D,S));let V=Math.round(R/.3);for(let O=0;O<=V;O++)x(k+N*b/2,r+.13,w+.05+O/V*(R-.1),N),x(k+N*b/2,r+.03+E,w+.05+O/V*(R-.1),N),A&&e.push(Ir(.045,.26,[k,r+.08+E/2,w+.05+O/V*(R-.1)],[N,.1,0],11844030))}};if(t==="brawler"&&(_(.035,.24,md),e.push(tn(n*.9,.025,.75,0,v,p,Yn,m),tn(n*.34,.03,.76,0,v+.005,p,jh,m))),t==="spikes"){_(.03,.2,Cr,!0);for(let b=0;b<9;b++){let E=(b/4-1)*n*.82;e.push(Ir(.055,.42,[E,.42+b%2*.2,i+.26],[E*.25,.05,1],11844030))}e.push(tn(n*1.8,.09,.09,0,.45,i+.24,Cr),tn(n*1.7,.09,.09,0,.62,-i-.12,Cr));for(let b=0;b<7;b++)e.push(Ir(.05,.3,[(b/3-1)*n*.78,.62,-i-.14],[0,.1,-1],11844030));for(let b=0;b<5;b++)e.push(Ir(.03,.17,[(b/2-1)*n*.6,s.H+.1,c],[0,1,0],11844030))}if(t==="bulwark"){_(.07,.5,Yn);let b=new jt(n*.05,n*1.02,.62,2,1);e.push(wn(b.scale(1,1,.42).rotateY(Math.PI/2).translate(0,.46,i+.2),Cr));for(let E of[-1,1]){e.push(tn(n*1.08,.62,.07,E*n*.5,.48,i+.36,Yn,-.18,E*.42),tn(n*1.09,.1,.075,E*n*.5,.66,i+.38,jh,-.18,E*.42),tn(.06,.34,a-l-.2,E*(n*.86+.03),d+.16,(a+l)/2,Yn,0,0,E*.3));for(let S of h)e.push(tn(.06,.2,u*1.7,E*(n+.05),s.R+u*.78,S,md))}e.push(tn(n*1.75,.5,.07,0,.55,-i-.12,Yn),tn(n*1.76,.1,.075,0,.66,-i-.125,jh),tn(n*1.2,.04,a-c,0,s.H+.045,(a+c)/2,Yn),tn(n*1.4,.035,.95,0,v+.01,p,Yn,m))}let M=de(e.map(b=>{for(let E of Object.keys(b.attributes))["position","normal","color"].includes(E)||b.deleteAttribute(E);return b}));return M.setAttribute("dmg",new Qt(new Float32Array(M.attributes.position.count),1)),M}var eu=()=>{let s=[tn(.24,.2,.62,0,.1,-.05,2764081),tn(.16,.18,.26,.2,.05,0,5069364)];for(let t=0;t<6;t++){let e=t/6*6.283;s.push(wn(new jt(.018,.018,.85,7).rotateX(Math.PI/2).translate(Math.cos(e)*.055,.12+Math.sin(e)*.055,.6),8685967))}for(let t of[.35,.7,.98])s.push(wn(new jt(.085,.085,.03,14).rotateX(Math.PI/2).translate(0,.12,t),3356476));return s.push(wn(new jt(.12,.16,.12,12).translate(0,-.04,0),1842721)),de(s.map(t=>(t.deleteAttribute("uv"),t)))},nu=()=>{let s=[wn(new jt(.07,.07,.72,12).rotateX(Math.PI/2),14672870),wn(new fs(.07,.2,12).rotateX(Math.PI/2).translate(0,0,.46),14038044)];for(let t=0;t<4;t++)s.push(wn(new te(.26,.012,.16).rotateZ(t*Math.PI/4).translate(0,0,-.28),3356476));return de(s.map(t=>(t.deleteAttribute("uv"),t)))},Vv=()=>{let s=[tn(.12,.14,.3,0,-.03,0,1842721)];for(let t of[-.12,.12])for(let e of[.1,.32])s.push(wn(new jt(.105,.105,.95,14,1,!0).rotateX(Math.PI/2).translate(t,e,.1),5069364),wn(new qe(.105,.015,6,16).translate(t,e,.575),2237738),wn(new br(.1,14).translate(t,e,.5),394759),wn(new fs(.06,.16,10).rotateX(Math.PI/2).translate(t,e,.58),14038044));return de(s.map(t=>(t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t)))},iu=()=>{let s=[wn(new jt(.34,.42,.16,18).translate(0,.08,0),2895924),wn(new jt(.12,.12,.06,12).translate(0,.19,0),14692378)];for(let t=0;t<8;t++)s.push(Ir(.03,.12,[Math.cos(t*.785)*.36,.1,Math.sin(t*.785)*.36],[Math.cos(t*.785),.4,Math.sin(t*.785)],11054514));return de(s.map(t=>(t.deleteAttribute("uv"),t)))},xd=()=>de([tn(.24,.8,.2,0,.1,0,16777215),tn(.8,.24,.201,0,.1,0,16777215)]),Qh,tu;function _i(s,t){if(s.kitMesh){let a=s.kitMesh;a.userData.own&&a.geometry.dispose(),s.panels.splice(s.panels.indexOf(a),1),a.removeFromParent(),s.turret.removeFromParent(),s.kitMesh=s.turret=null}if(!$n[t])return;let e=s.spec.id+t,n=gd[e]||(gd[e]=Hv(s.spec,t)),i=s.kitMesh=new Wt(n,s.M.kit);i.castShadow=i.receiveShadow=!0,i.userData.src=n,s.body.add(i),s.panels.push(i);let r=s.turret=new Fe,o=s.spec.cabin;Qh=Qh||eu(),tu=tu||Vv(),s.gun=new Wt(Qh,s.M.kit),s.pod=new Wt(tu,s.M.kit),s.gun.castShadow=s.pod.castShadow=!0,r.add(s.gun,s.pod),r.position.set(0,s.spec.H+.12,(o[1]+o[2])/2),s.gun.visible=s.pod.visible=!1,s.body.add(r)}var pt=s=>document.querySelector(s),Ze=s=>[...document.querySelectorAll(s)],he=(()=>{try{return JSON.parse(localStorage.frostline||"{}")}catch{return{}}})(),Bn=()=>{try{localStorage.frostline=JSON.stringify(he)}catch{}},Mi=s=>`${Math.floor(s/60)}:${(s%60).toFixed(2).padStart(5,"0")}`,Zn=(s,t)=>(pt("#loadtext").textContent=s,pt("#loadbar").style.transform=`scaleX(${t})`,new Promise(e=>setTimeout(e,20))),ct={},xn=new nc,vn={},Tn={throttle:0,brake:0,steer:0,hand:!1},oi=U,su=new oi,Ns=new oi,pe=new oi,On=new oi,wo={reflections:1,shadows:1,sss:1,normals:1,particles:1,ao:1,vol:1,blur:1,bloom:1,grade:1,dynamic:1,ripples:1},ai=Ae.map((s,t)=>t).sort((s,t)=>Mo.indexOf(Ae[s].cls)-Mo.indexOf(Ae[t].cls)||s-t),g={modeK:"race",mapK:"city",garage:null,flow:!1,viewK:"home",R:null,scene:null,cam:null,world:null,sky:null,terrain:null,lakes:null,forest:null,post:null,sun:null,spot:null,snow:null,spray:null,tracks:null,q:null,qk:null,T:null,player:null,car:null,time:"dawn",state:"menu",event:"city",rivals:[],race:null,camMode:0,dyn:1,clock:0,last:0,fps:60,orbit:.6,carI:0,colI:0,histT:0,slow:0,openWorld:null,demo:null,kit:$n[he.kit]?he.kit:"brawler",shake:0,camYaw:0,mode:null,ghost:null,cops:[],flashT:0,trigger:!1,acc:0,hist:[],adapt:0,drag:0,dragX:null,hudT:0};var bo={low:{name:"Low",scale:.6,shadow:1024,taps:4,refl:.22,rip:160,cube:64,rate:.5,near:65,far:520,detail:.6,ao:5,vol:6,mb:4,snow:700,fancy:!1,samples:0},medium:{name:"Medium",scale:.8,shadow:1024,taps:6,refl:.32,rip:224,cube:96,rate:1,near:90,far:700,detail:.8,ao:7,vol:9,mb:6,snow:1500,fancy:!0,samples:0},high:{name:"High",scale:1,shadow:2048,taps:9,refl:.5,rip:256,cube:160,rate:2,near:130,far:950,detail:1.1,ao:10,vol:16,mb:8,snow:2600,fancy:!0,samples:0},ultra:{name:"Ultra",scale:1.25,shadow:4096,taps:14,refl:.75,rip:384,cube:256,rate:3,near:170,far:1300,detail:1.5,ao:14,vol:26,mb:12,snow:4e3,fancy:!0,samples:4}},Eo={free:{name:"Free roam",text:"Drive anywhere: forest roads, mountain passes, open ice. Sedans share the road."},loop:{name:"Frostline Loop",text:"The full perimeter road past all four lakes. 1 lap.",path:"loop",laps:1,alat:8.2},forest:{name:"Black Spruce Sprint",text:"Point to point through the deep forest.",path:"forest",laps:1,alat:7.6},city:{name:"Frosthaven Street GP",text:"Three laps between the towers. Right-angle corners.",path:"city",laps:3,alat:6.4},ice:{name:"Frozen Lake GP",text:"Two laps on bare ice. Brake early, slide long.",path:"ice",laps:2,alat:2.7},trial:{name:"Time trial",text:"The forest road, alone against the ghost of your best run.",path:"forest",laps:1,alat:7.6,solo:!0},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",mode:90},demo:{name:"Demolition arena",text:"Eight armoured cars, one closed arena, three minutes. Drive through the glowing circles for a minigun, rockets or mines, then wreck the rest.",mode:180,arena:!0},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",mode:120}},wi={race:{name:"Race",text:"Five rivals, first to the line.",maps:["city","loop","forest","ice"]},trial:{name:"Time trial",text:"Alone against the ghost of your best run.",maps:["forest","loop","city","ice"]},free:{name:"Free roam",text:"The whole open world, no clock. Traffic shares the road.",maps:["city","loop","forest","ice"]},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",maps:["ice"]},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",maps:["city"]},demo:{name:"Demolition",text:"Eight armoured cars, three minutes. Drive through the glowing circles for a minigun, rockets or mines.",maps:["arena"]}},zs={city:{name:"Frosthaven City",text:"Towers, shops and right-angle corners."},loop:{name:"Lake Loop",text:"The long perimeter road past all four lakes."},forest:{name:"Black Spruce Forest",text:"Fast sweepers through deep forest."},ice:{name:"Frozen Lake",text:"Bare ice. Brake early, slide long."},arena:{name:"Demolition Arena",text:"A walled bowl with ramps, barrels and a crowd."}};var oc=class extends Xa{constructor(t){super(t),this.type=ke}parse(t){let o=function(A,T){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(T||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(T||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(T||""))}},h=`
`,u=function(A,T,w){T=T||1024;let D=A.pos,N=-1,k=0,V="",O=String.fromCharCode.apply(null,new Uint16Array(A.subarray(D,D+128)));for(;0>(N=O.indexOf(h))&&k<T&&D<A.byteLength;)V+=O,k+=O.length,D+=128,O+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(D,D+128)));return-1<N?(w!==!1&&(A.pos+=k+N+1),V+O.slice(0,N)):!1},f=function(A){let T=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,k={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,O;for((A.pos>=A.byteLength||!(V=u(A)))&&o(1,"no header found"),(O=V.match(T))||o(3,"bad initial token"),k.valid|=1,k.programtype=O[1],k.string+=V+`
`;V=u(A),V!==!1;){if(k.string+=V+`
`,V.charAt(0)==="#"){k.comments+=V+`
`;continue}if((O=V.match(w))&&(k.gamma=parseFloat(O[1])),(O=V.match(R))&&(k.exposure=parseFloat(O[1])),(O=V.match(D))&&(k.valid|=2,k.format=O[1]),(O=V.match(N))&&(k.valid|=4,k.height=parseInt(O[1],10),k.width=parseInt(O[2],10)),k.valid&2&&k.valid&4)break}return k.valid&2||o(3,"missing format specifier"),k.valid&4||o(3,"missing image size specifier"),k},d=function(A,T,w){let R=T;if(R<8||R>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);R!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*T*w);D.length||o(4,"unable to allocate buffer space");let N=0,k=0,V=4*R,O=new Uint8Array(4),tt=new Uint8Array(V),G=w;for(;G>0&&k<A.byteLength;){k+4>A.byteLength&&o(1),O[0]=A[k++],O[1]=A[k++],O[2]=A[k++],O[3]=A[k++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=R)&&o(3,"bad rgbe scanline format");let ut=0,et;for(;ut<V&&k<A.byteLength;){et=A[k++];let lt=et>128;if(lt&&(et-=128),(et===0||ut+et>V)&&o(3,"bad scanline data"),lt){let Tt=A[k++];for(let K=0;K<et;K++)tt[ut++]=Tt}else tt.set(A.subarray(k,k+et),ut),ut+=et,k+=et}let X=R;for(let lt=0;lt<X;lt++){let Tt=0;D[N]=tt[lt+Tt],Tt+=R,D[N+1]=tt[lt+Tt],Tt+=R,D[N+2]=tt[lt+Tt],Tt+=R,D[N+3]=tt[lt+Tt],N+=4}G--}return D},p=function(A,T,w,R){let D=A[T+3],N=Math.pow(2,D-128)/255;w[R+0]=A[T+0]*N,w[R+1]=A[T+1]*N,w[R+2]=A[T+2]*N,w[R+3]=1},v=function(A,T,w,R){let D=A[T+3],N=Math.pow(2,D-128)/255;w[R+0]=Us.toHalfFloat(Math.min(A[T+0]*N,65504)),w[R+1]=Us.toHalfFloat(Math.min(A[T+1]*N,65504)),w[R+2]=Us.toHalfFloat(Math.min(A[T+2]*N,65504)),w[R+3]=Us.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let x=f(m),y=x.width,_=x.height,M=d(m.subarray(m.pos),y,_),b,E,S;switch(this.type){case Mn:S=M.length/4;let A=new Float32Array(S*4);for(let w=0;w<S;w++)p(M,w*4,A,w*4);b=A,E=Mn;break;case ke:S=M.length/4;let T=new Uint16Array(S*4);for(let w=0;w<S;w++)v(M,w*4,T,w*4);b=T,E=ke;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:_,data:b,header:x.string,gamma:x.gamma,exposure:x.exposure,type:E}}setDataType(t){return this.type=t,this}load(t,e,n,i){function r(o,a){switch(o.type){case Mn:case ke:o.colorSpace=vi,o.minFilter=ze,o.magFilter=ze,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,r,n,i)}};var Gv=s=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("texture failed to decode")),n.src=s}),ru=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(s,0,0,t,t),n.getImageData(0,0,t,t).data},ac=(s,t)=>(s.wrapS=s.wrapT=mn,s.anisotropy=8,s.magFilter=ze,s.minFilter=on,s.generateMipmaps=!0,t&&(s.colorSpace=Se),s.needsUpdate=!0,s);async function vd(){let s=window.ASSETS;if(!s)return null;let t={};await Promise.all(["snow","rock","asphalt","bark"].map(async e=>{let[n,i,r]=await Promise.all(s[e].map(Gv)),o=1024,a=ru(i,o),c=ru(r,o),l=new Uint8Array(o*o*4);for(let h=0;h<l.length;h+=4)l[h]=a[h],l[h+1]=255-a[h+1],l[h+2]=c[h+1],l[h+3]=c[h];t[e]={pack:ac(new Wi(l,o,o)),map:ac(new cn(n),!0),normalMap:ac(new cn(i)),orm:ac(new cn(r)),raw:e==="asphalt"?{d:ru(n,512),p:l}:null}})),t.hdr={};for(let e in s.hdr)t.hdr[e]=Wv(s.hdr[e]);return t}function Wv(s){let t=new oc;t.setDataType(Mn);let{data:e,width:n,height:i}=t.parse(s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength)),r=0,o=0,a=0,c=0,l=0,h=[0,0,0],u=0;for(let p=0;p<i/2;p++)for(let v=0;v<n;v++){let m=(p*n+v)*4,x=e[m]+e[m+1]+e[m+2];if(x>r&&(r=x,o=v,a=p),c+=Math.min(x/3,4),l++,p>i*.47){for(let y=0;y<3;y++)h[y]+=Math.min(e[m+y],4);u++}}let f=new Uint16Array(n*i*4);for(let p=0;p<f.length;p++)f[p]=Us.toHalfFloat(Math.min(e[p],60));let d=new Wi(f,n,i,pn,ke);return d.wrapS=mn,d.magFilter=d.minFilter=ze,d.needsUpdate=!0,{tex:d,phi:((o+.5)/n-.5)*Math.PI*2,el:(.5-(a+.5)/i)*Math.PI,mean:c/l,horizon:h.map(p=>p/u)}}var Oe=new ps(77);function Pr(s,t,e,n){let i=new Wi(s,t,e,pn);return i.wrapS=i.wrapT=mn,i.magFilter=ze,i.minFilter=on,i.generateMipmaps=!0,i.anisotropy=4,n&&(i.colorSpace=Se),i.needsUpdate=!0,i}function Xv(s,t,e,n){let i=new Float32Array(t*e),r=new Float32Array(t*e),o=1/(2*n+1);for(let a=0;a<e;a++){let c=0;for(let l=-n;l<=n;l++)c+=s[a*t+(l+t)%t];for(let l=0;l<t;l++)i[a*t+l]=c*o,c+=s[a*t+(l+n+1)%t]-s[a*t+(l-n+t)%t]}for(let a=0;a<t;a++){let c=0;for(let l=-n;l<=n;l++)c+=i[(l+e)%e*t+a];for(let l=0;l<e;l++)r[l*t+a]=c*o,c+=i[(l+n+1)%e*t+a]-i[(l-n+e)%e*t+a]}return r}function So(s,t,e,n,i,r,o){let a=new Float32Array(s*t);for(let d=0;d<t;d++)for(let p=0;p<s;p++)a[d*s+p]=e(p/s,d/t);let c=Xv(a,s,t,Math.max(3,s>>6)),l=r&&new Uint8Array(s*t*4),h=new Uint8Array(s*t*4),u=new Uint8Array(s*t*4),f=new Uint8Array(s*t*4);for(let d=0;d<t;d++)for(let p=0;p<s;p++){let v=d*s+p,m=v*4,x=(a[d*s+(p+1)%s]-a[d*s+(p+s-1)%s])*n,y=(a[(d+1)%t*s+p]-a[(d+t-1)%t*s+p])*n;if(o){let A=o(p/s,d/t);x+=A[0],y+=A[1]}let _=1/Math.sqrt(x*x+y*y+1),M=J(1-(c[v]-a[v])*i),b=r(a[v],M,p/s,d/t),E=(-x*_*.5+.5)*255,S=(-y*_*.5+.5)*255;h[m]=E,h[m+1]=S,h[m+2]=(_*.5+.5)*255,h[m+3]=255,u[m]=M*255,u[m+1]=b[3]*255,u[m+2]=0,u[m+3]=255,l[m]=J(b[0])*255,l[m+1]=J(b[1])*255,l[m+2]=J(b[2])*255,l[m+3]=255,f[m]=E,f[m+1]=S,f[m+2]=b[3]*255,f[m+3]=M*255}return{map:Pr(l,s,t,!0),normalMap:Pr(h,s,t),orm:Pr(u,s,t),pack:Pr(f,s,t)}}function yd(s){let t={};t.snow=So(512,512,(i,r)=>{let o=Oe.fbm(i*4,r*4,3,4);return .5+.35*Oe.fbm(i*8+3,r*8,5,8)+.12*Math.sin((r*14+o*1.6)*Math.PI*2)*(.5+o)+.05*Oe.n(i*128,r*128,128)},5,1.6,(i,r)=>[.9,.93,.97,J(.72-i*.3+.12)]),t.rock=So(512,512,(i,r)=>{let o=fe(0,.14,Oe.cell(i*7+Oe.fbm(i*6,r*6,3,6)*.5,r*7,7));return .65*Oe.ridged(i*5,r*5,6,5)+.3*o},9,2.6,(i,r)=>{let o=.22+i*.3;return[o*1.02,o*.98,o*.95,.9-i*.2]}),t.ice=So(512,512,(i,r)=>{let o=Oe.fbm(i*5,r*5,4,5)*.8,a=Oe.fbm(i*5+9,r*5+4,4,5)*.8,c=1-fe(0,.035,Oe.cell(i*4+o,r*4+a,4)),l=1-fe(0,.05,Oe.cell(i*11+a,r*11+o,11));return J(c*.8+l*.35*fe(-.15,.3,Oe.n(i*3,r*3,3)))},1.6,.8,(i,r,o,a)=>[.5+i*.5,.7+i*.3,.85+i*.15,J(.1+i*.5+.22*fe(-.1,.5,Oe.fbm(o*6,a*6,4,6)))]);let e=(i,r)=>{let o=(i-.5)*16,a=Oe.fbm(i*8,r*16,5,8),c=fe(5.1,6.6,Math.abs(o)+a*2.6),l=Math.abs(Math.abs(o)-3);return c=Math.max(c,fe(.25,.75,a+.36-l*.5)*.55,fe(.35,.8,a+.45-Math.abs(o)*.7)*.5),c},n=s&&s.asphalt.raw;return t.road=So(512,1024,(i,r)=>{let o=e(i,r),a=Oe.n(i*128,r*256,256)*.5+.5;return st(.25+a*.14+.1*Oe.fbm(i*16,r*32,3,16),.62+.12*Oe.fbm(i*24,r*48,3,24),o)},5,1.8,(i,r,o,a)=>{let c=(o-.5)*16,l=e(o,a),h=Oe.n(o*100,a*200,200),u=.17+h*.05+.05*Oe.fbm(o*8,a*16,4,8),f=u,d=u*1.08;if(n){let m=(a*8%1*512|0)*512+(o*4%1*512|0),x=m*4,y=(.62+.25*Oe.fbm(o*8,a*16,4,8))/255;u=n.d[x]*y,f=n.d[x+1]*y,d=n.d[x+2]*y}let p=fe(-.4,.05,Oe.fbm(o*24,a*48,3,24)+.18);return(Math.abs(Math.abs(c)-5.05)<.09||Math.abs(c)<.09&&a*4%1<.5)&&(u=st(u,.82,p),f=st(f,.8,p),d=st(d,.74,p)),[st(u,.88,l),st(f,.91,l),st(d,.96,l),J(st(.62+h*.1-.2*fe(0,.4,Oe.fbm(o*4,a*8,3,4)),.8,l))]},n&&((i,r)=>{let o=(r*8%1*1024|0)*1024+(i*4%1*1024|0),a=-(1-e(i,r))/90;return[(n.p[o*4]-128)*a,(n.p[o*4+1]-128)*a]})),t.road.map.anisotropy=t.road.normalMap.anisotropy=8,t.road.map.wrapS=t.road.normalMap.wrapS=t.road.orm.wrapS=Fn,t.bark=So(256,256,(i,r)=>.6*Oe.ridged(i*10,r*2,4,2)+.2*Oe.fbm(i*16,r*16,3,16),5,2,i=>[.2+i*.25,.15+i*.2,.12+i*.16,.95]),t.snowScan=s?s.snow:t.snow,s&&(t.rock=s.rock,t.bark=s.bark,t.asphalt=s.asphalt),t.bough=Yv(),t.puff=$v(),t.blob=Zv(),t}function qv(s,t=!0){let e=new gn(s);return t&&(e.colorSpace=Se),e.anisotropy=4,e}function Yv(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d"),e=$e(5);t.lineCap="round";let n=(r,o,a,c,l)=>{let h=Math.hypot(a-r,c-o)/1.7,u=Math.atan2(c-o,a-r);for(let f=0;f<h;f++){let d=f/h,p=st(r,a,d),v=st(o,c,d);for(let m of[-1,1]){let x=u+m*(.75+e()*.5),y=l*(.6+e()*.6)*(1-d*.5),_=30+e()*34;t.strokeStyle=`rgb(${_*.62},${_*1.12},${_*.78})`,t.lineWidth=2.1,t.beginPath(),t.moveTo(p,v),t.lineTo(p+Math.cos(x)*y,v+Math.sin(x)*y),t.stroke()}}},i=[];for(let r=0;r<9;r++)for(let o of[-1,1]){let a=236-r*23,c=(1-Math.pow(Math.abs(r-3)/7.5,1.6))*104+12;i.push([128,a,128+o*c,a-34-e()*16])}t.globalAlpha=.9,t.fillStyle="#17261c",t.beginPath(),t.moveTo(128,8),i.forEach(r=>r[2]>128&&0);for(let r of i.filter(o=>o[2]>128).reverse())t.lineTo(r[2]-12,r[3]+10);t.lineTo(128,250);for(let r of i.filter(o=>o[2]<128))t.lineTo(r[2]+12,r[3]+10);t.fill(),t.globalAlpha=1,i.forEach(r=>n(...r,24)),n(128,256,128,14,20),i.push([128,236,128,24]);for(let r of i)for(let o=0;o<13;o++){let a=.12+e()*.84,c=st(r[0],r[2],a),l=st(r[1],r[3],a),h=205+e()*50;t.fillStyle=`rgba(${h*.93},${h*.97},${h},.92)`,t.beginPath(),t.ellipse(c+(e()-.5)*22,l+(e()-.5)*22,2+e()*6,2+e()*4,e()*3,0,7),t.fill()}return qv(s)}function $v(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.hypot(i-31.5,n-31.5)/32,o=Oe.fbm(i/14,n/14,4),a=J(fe(1,.15,r+o*.45)),c=(n*64+i)*4;t[c]=t[c+1]=t[c+2]=255,t[c+3]=a*255}let e=Pr(t,64,64);return e.wrapS=e.wrapT=Fn,e}function Zv(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.max(Math.abs(i-31.5),Math.abs(n-31.5))/32,o=Math.hypot(i-31.5,n-31.5)/32,a=(n*64+i)*4,c=1-.72*fe(1,.45,r*.5+o*.5);t[a]=c*250,t[a+1]=c*252,t[a+2]=255*Math.min(1,c*1.03),t[a+3]=255,c>.985&&(t[a]=t[a+1]=t[a+2]=255)}let e=Pr(t,64,64);return e.wrapS=e.wrapT=Fn,e}var Bs=[[-364,-12,40],[-40,312,40],[890,-560,48],[-740,-790,44],[705,945,38]],ci={x:3e3,z:3e3,px:14,pz:-8,r:14};Bs.push([ci.x+ci.px,ci.z+ci.pz,ci.r]);function Hn(s,t){let e=-1e3;for(let[n,i,r]of Bs){let o=s-n,a=t-i;if(o*o+a*a>6400)continue;let c=Math.atan2(a,o);e=Math.max(e,r*(.86+.1*Math.sin(c*3+n)+.05*Math.sin(c*7+i)+.02*Math.sin(c*17+n))-Math.hypot(o,a))}return e}var ks=s=>s.toFixed(1),To=`float poolD( vec2 p ){ float b = -1e3; vec2 d; float a, l;
${Bs.map(([s,t,e])=>`d = p - vec2( ${ks(s)}, ${ks(t)} ); l = length( d ); if( l < 80. ){ a = atan( d.y, d.x ); b = max( b, ${ks(e)} * ( .86 + .1 * sin( a * 3. + ${ks(s)} ) + .05 * sin( a * 7. + ${ks(t)} ) + .02 * sin( a * 17. + ${ks(s)} ) ) - l ); }`).join(`
`)}
return b; }`,Fs=60,cc=8,lc=class{constructor(t,e,n){this.r=t,this.U=e,this.n=n,this.on=!0,this.live=!1,this.acc=0,this.queue=[],this.org=new gt(1e6,0);let i=()=>new Je(n,n,{type:ke,format:pn,depthBuffer:!1,magFilter:ze,minFilter:ze});this.a=i(),this.b=i(),this.drops=Array.from({length:cc},()=>new Me),this.mat=new We({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},off:{value:new gt},org:{value:this.org},px:{value:1/n},wipe:{value:1},drop:{value:this.drops}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 off, org; uniform float px, wipe; uniform vec4 drop[ ${cc} ]; ${To}
        vec2 W( vec2 v ){ return org + ( v - .5 ) * ${ks(Fs)}; }
        float N( vec2 e, float h ){ return poolD( W( u + e ) ) > 0. ? textureLod( t, u + off + e, 0. ).r : h; }
        void main(){ vec2 p = W( u ), q = u + off; vec2 c = textureLod( t, q, 0. ).rg;
          if( wipe > .5 || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. ) c = vec2( 0. );
          if( poolD( p ) < -.4 ){ gl_FragColor = vec4( 0. ); return; }
          float lap = N( vec2( px, 0. ), c.r ) + N( vec2( -px, 0. ), c.r ) + N( vec2( 0., px ), c.r ) + N( vec2( 0., -px ), c.r ) - 4. * c.r;
          float h = c.r + ( c.r - c.g ) * .992 + lap * .22; h *= .998;
          for( int i = 0; i < ${cc}; i ++ ){ vec2 d = ( p - drop[ i ].xy ) / drop[ i ].z; float k = dot( d, d ); h += drop[ i ].w * ( 1. - k ) * exp( - k ); }
          vec2 e = min( u, 1. - u ); h *= smoothstep( 0., .06, min( e.x, e.y ) );
          gl_FragColor = vec4( clamp( h, -.6, .6 ), c.r, 0., 1. ); }`}),this.q=new Wt(new Ce(2,2),this.mat),this.q.frustumCulled=!1,this.cam=new mi}drop(t,e,n,i){this.live&&this.queue.length<cc&&this.queue.push([t,e,n,i])}update(t,e,n){let i=this.U;if(!Bs.some(([f,d,p])=>Math.hypot(f-t,d-e)<p+Fs*.6)||!this.on){this.live=!1,this.queue.length=0,i.uRip.value.w=0;return}let o=Fs/this.n,a=Math.round(t/o)*o,c=Math.round(e/o)*o,l=this.mat.uniforms;l.wipe.value=!this.live||Math.hypot(a-this.org.x,c-this.org.y)>Fs?1:0,this.live=!0,this.acc=Math.min(this.acc+n,.05);let h=this.r.getRenderTarget(),u=!0;for(;this.acc>=1/60;)this.acc-=1/60,l.off.value.set(u?(a-this.org.x)/Fs:0,u?(c-this.org.y)/Fs:0),u&&this.org.set(a,c),this.drops.forEach((f,d)=>{let p=this.queue[d];p?f.set(p[0],p[1],p[2],p[3]):f.set(0,0,1,0)}),l.t.value=this.a.texture,this.r.setRenderTarget(this.b),this.r.render(this.q,this.cam),[this.a,this.b]=[this.b,this.a],u=!1,l.wipe.value=0;u||(this.queue.length=0),this.r.setRenderTarget(h),i.tRip.value=this.a.texture,i.uRip.value.set(this.org.x,this.org.y,Fs,1)}},hc=class{constructor(t,e,n){let i=[],r=[],a=(u,f)=>{for(let d=0;d<11;d++){let p=d/11*6.2832,v=f*(.78+.22*Math.sin(d*2.4)+.1*Math.sin(d*5.1));i.push(Math.cos(p)*v,u,Math.sin(p)*v)}};a(.1,.96),a(.05,1),a(-.2,.9),i.push(0,.11,0);for(let u=0;u<11;u++){let f=(u+1)%11;r.push(11*3,f,u);for(let d of[0,11])r.push(d+u,d+f,d+11+u,d+f,d+11+f,d+11+u)}let c=new re;c.setAttribute("position",new Vt(i,3)),c.setIndex(r),c=c.toNonIndexed(),c.computeVertexNormals();let l=new Float32Array(c.attributes.position.count*3),h=c.attributes.position;for(let u=0;u<h.count;u++)l.set(h.getY(u)>.04?[.84,.9,.95]:[.3,.56,.64],u*3);c.setAttribute("color",new Qt(l,3)),this.f=[];for(let[u,f,d]of Bs.slice(0,5))for(let p=0;p<16;p++){let v=n()*6.283,m=d*(.35+.42*n()),x=.5+n()*n()*1.9;this.f.push({x:u+Math.cos(v)*m,z:f+Math.sin(v)*m,s:x,vx:0,vz:0,a:n()*6.283,w:0})}this.m=new we(c,e,this.f.length),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,t.add(this.m),this.M=new Ht,this.q=new Te,this.e=new Ge,this.p=new U,this.s=new U,this.first=!0}update(t,e,n,i){let r=this.first,o=Math.sin(t.yaw),a=Math.cos(t.yaw);this.f.forEach((c,l)=>{let h=Math.hypot(c.x-t.x,c.z-t.z);if(!this.first&&h>320)return;if(r=!0,h<8)for(let p of[1.5,0,-1.5]){let v=c.x-t.x-o*p,m=c.z-t.z-a*p,x=Math.hypot(v,m)||.01,y=c.s*.9+1.05;if(x<y){let _=v/x,M=m/x;c.x+=_*(y-x),c.z+=M*(y-x);let b=Math.max(0,(t.vx-c.vx)*_+(t.vz-c.vz)*M);c.vx+=_*b*.8,c.vz+=M*b*.8,c.w+=(_*a-M*o)*b*.12}}let u=Hn(c.x,c.z)-c.s;if(u<0){let v=Hn(c.x+.5,c.z)-Hn(c.x-.5,c.z),m=Hn(c.x,c.z+.5)-Hn(c.x,c.z-.5),x=Math.hypot(v,m)||1;c.x+=v/x*Math.min(.5,-u),c.z+=m/x*Math.min(.5,-u);let y=(c.vx*v+c.vz*m)/x;y<0&&(c.vx-=1.3*y*v/x,c.vz-=1.3*y*m/x)}let f=Math.exp(-.9*n);c.vx*=f,c.vz*=f,c.w=J(c.w*f,-2,2),c.x+=c.vx*n,c.z+=c.vz*n,c.a+=(c.w+.02*Math.sin(l))*n;let d=Math.hypot(c.vx,c.vz);d>.8&&Math.random()<.3&&i.drop(c.x,c.z,c.s,-.006*Math.min(4,d)),this.M.compose(this.p.set(c.x,Math.sin(e*1.3+l)*.02,c.z),this.q.setFromEuler(this.e.set(Math.sin(e*1.1+l*2)*.03,c.a,Math.cos(e*.9+l)*.03)),this.s.set(c.s,.7+c.s*.3,c.s)),this.m.setMatrixAt(l,this.M)}),r&&(this.m.instanceMatrix.needsUpdate=!0),this.first=!1}};var Ei=4096,Ue=4,ie=Ei/Ue+1,Dt=Ei/2,Kv=6.4,ms=new ps(20261),zt={gx:-368,gz:-672,pitch:86,nx:6,nz:4,street:8,h:16};Object.assign(zt,{x0:zt.gx-11,x1:zt.gx+527,z0:zt.gz-11,z1:zt.gz+355,park:{x:zt.gx+3.5*86,z:zt.gz+1.5*86}});var bi=(s,t)=>Math.hypot(Math.max(zt.x0-s,s-zt.x1,0),Math.max(zt.z0-t,t-zt.z1,0)),Md=[[-350,250,430],[820,-620,300],[-900,-780,260],[700,850,240]];function Jv(s,t){let e=Math.hypot(s,t)/Dt+ms.n(s/600+7,t/600)*.07,n=20+34*ms.fbm(s/800,t/800,4)+10*ms.fbm(s/190+5,t/190,4);n+=fe(.05,.5,ms.n(s/900+31,t/900+8))*ms.ridged(s/420,t/420,5)*85,n+=fe(.7,1,e)*(60+360*ms.ridged(s/640+3,t/640,6)),n=n>9?n:3+6*Math.exp((n-9)/6);let i=ms.fbm(s/170,t/170+40,4)*.42;for(let o of Md){let a=Math.hypot(s-o[0],t-o[1])/o[2]+i;a<1.7&&(n=st(-8,n,fe(.72,1.6,a)))}let r=bi(s,t);return r<95&&(n=st(zt.h-.3,n,fe(6,95,r))),n}var Os=class{constructor(t,e){this.n=t.length/2,this.closed=e,this.p=t;let n=this.n;this.yaw=new Float32Array(n),this.curv=new Float32Array(n);let i=0;for(let r=0;r<(e?n:n-1);r++)i+=this.d(r,r+1);this.step=i/(e?n:n-1),this.len=i;for(let r=0;r<n;r++){let o=this.i(r-1),a=this.i(r+1);this.yaw[r]=Math.atan2(t[a*2]-t[o*2],t[a*2+1]-t[o*2+1])}for(let r=0;r<n;r++){let o=this.yaw[this.i(r+3)]-this.yaw[this.i(r-3)];o=Math.atan2(Math.sin(o),Math.cos(o)),this.curv[r]=o/(6*this.step)}}i(t){return this.closed?(t%this.n+this.n)%this.n:J(t,0,this.n-1)}d(t,e){return t=this.i(t),e=this.i(e),Math.hypot(this.p[t*2]-this.p[e*2],this.p[t*2+1]-this.p[e*2+1])}speeds(t,e,n){let i=new Float32Array(this.n);for(let r=0;r<this.n;r++)i[r]=Math.min(n,Math.sqrt(t/Math.max(1e-4,Math.abs(this.curv[r]))));for(let r=0;r<2;r++)for(let o=this.n-1;o>=0;o--){let a=this.i(o+1);i[o]=Math.min(i[o],Math.sqrt(i[a]*i[a]+2*e*this.step))}return i}at(t,e){let n=t/this.step,i=Math.floor(n),r=n-i,o=this.i(i),a=this.i(i+1);e.x=st(this.p[o*2],this.p[a*2],r),e.z=st(this.p[o*2+1],this.p[a*2+1],r);let c=this.yaw[a]-this.yaw[o];return c=Math.atan2(Math.sin(c),Math.cos(c)),e.yaw=this.yaw[o]+c*r,e.i=o,e.curv=this.curv[o],e}};function _d(s,t){let e=new Xi(s.map(o=>new U(o[0],0,o[1])),t,"centripetal");e.arcLengthDivisions=1500;let n=Math.round(e.getLength()/4),i=e.getSpacedPoints(n),r=[];for(let o=0;o<(t?n:n+1);o++)r.push(i[o].x,i[o].z);return r}function ou(s,t,e){let n=Float32Array.from(s),i=n.length/2;for(;e--;){let r=n.slice();for(let o=0;o<i;o++){if(!t&&(o<1||o>i-2))continue;let a=(o-1+i)%i*2,c=(o+1)%i*2;r[o*2]=n[o*2]*.5+(n[a]+n[c])*.25,r[o*2+1]=n[o*2+1]*.5+(n[a+1]+n[c+1])*.25}n=r}return n}var jv=[[1300,0],[1230,-430],[1240,-800],[980,-1080],[560,-1050],[300,-760],[-80,-820],[-430,-1120],[-880,-1200],[-1270,-980],[-1240,-560],[-920,-330],[-1060,60],[-1240,480],[-1010,900],[-520,1010],[-60,900],[220,1140],[640,1240],[1060,1120],[1130,760],[900,480],[1040,260]],Qv=[[300,-760],[240,-420],[330,-80],[260,300],[120,600],[-60,900]],ty=[[330,-80],[620,-150],[860,60],[1040,260]],ey=[[-80,-820],[-112,-765],[-110,-700],[-110,-676]],ny=[[240,-420],[198,-411],[168,-414],[152,-414]],iy=[[0,0],[3,0],[3,1],[5,1],[5,3],[2,3],[2,4],[0,4]],sy=[[-560,330],[-590,160],[-480,70],[-350,130],[-230,40],[-120,130],[-150,290],[-270,330],[-300,450],[-440,470]];function ry(s){let t=[];return s.forEach((e,n)=>{let i=s[(n+1)%s.length],r=c=>zt.gx+c*86,o=c=>zt.gz+c*86,a=Math.round((Math.abs(e[0]-i[0])+Math.abs(e[1]-i[1]))*86/4);for(let c=0;c<a;c++)t.push(st(r(e[0]),r(i[0]),c/a),st(o(e[1]),o(i[1]),c/a))}),t}var uc=class{constructor(){let t=this.H=new Float32Array(ie*ie);for(let e=0;e<ie;e++)for(let n=0;n<ie;n++)t[e*ie+n]=Jv(n*Ue-Dt,e*Ue-Dt);this.roads=[],this.segs=[],this.hash=new Map,this.addRoad(jv,!0),this.addRoad(Qv,!1),this.addRoad(ty,!1),this.addRoad(ey,!1),this.addRoad(ny,!1),this.carve(),this.makePaths(),this.features(),this.dressing(),this.buildCity()}raw(t,e){let n=J((t+Dt)/Ue,0,ie-1.001),i=J((e+Dt)/Ue,0,ie-1.001),r=n|0,o=i|0,a=n-r,c=i-o,l=this.H,h=o*ie+r;return a+c<1?l[h]+(l[h+1]-l[h])*a+(l[h+ie]-l[h])*c:l[h+ie+1]+(l[h+ie]-l[h+ie+1])*(1-a)+(l[h+1]-l[h+ie+1])*(1-c)}addRoad(t,e){let n=_d(t,e),i=n.length/2,r=new Float32Array(i);for(let l=0;l<i;l++)r[l]=Math.max(2.2,this.raw(n[l*2],n[l*2+1]));let o=l=>e?(l+i)%i:J(l,0,i-1);for(let l=0;l<7;l++){let h=new Float32Array(i);for(let u=0;u<i;u++){let f=0;for(let d=-15;d<=15;d++)f+=r[o(u+d)];h[u]=f/31}r=h}if(!e){let l=(v,m)=>bi(v,m)<1?{h:zt.h}:this.roadAt(v,m),h=l(n[0],n[1]),u=l(n[i*2-2],n[i*2-1]),f=Math.min(45,i/2),d=h?h.h-r[0]:0,p=u?u.h-r[i-1]:0;for(let v=0;v<i;v++){r[v]+=d*fe(f,0,v)+p*fe(f,0,i-1-v);let m=this.roadAt(n[v*2],n[v*2+1]);m&&(v<60||v>i-60)&&(r[v]=st(m.h,r[v],fe(6,20,m.d)))}}let a=this.roads.length,c=[];this.roads.push({a:n,h:r,n:i,closed:e});for(let l=0;l<(e?i:i-1);l++){let h=(l+1)%i;c.push([n[l*2],n[l*2+1],r[l],n[h*2],n[h*2+1],r[h],a,l])}for(let l of c){let h=this.segs.push(l)-1;for(let u=Math.floor((Math.min(l[0],l[3])-22)/32);u<=Math.floor((Math.max(l[0],l[3])+22)/32);u++)for(let f=Math.floor((Math.min(l[1],l[4])-22)/32);f<=Math.floor((Math.max(l[1],l[4])+22)/32);f++){let d=u*4096+f,p=this.hash.get(d);p||this.hash.set(d,p=[]),p.push(h)}}}roadAt(t,e){let n=this.hash.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!n)return null;let i=484,r=null,o=0,a=0,c=0;for(let l of n){let h=this.segs[l],u=h[3]-h[0],f=h[4]-h[1],d=J(((t-h[0])*u+(e-h[1])*f)/(u*u+f*f)),p=t-h[0]-u*d,v=e-h[1]-f*d,m=p*p+v*v;m<i&&(i=m,r=h,o=d,a=t-p,c=e-v)}return r?{d:Math.sqrt(i),h:st(r[2],r[5],o),road:r[6],k:r[7],x:a,z:c}:null}carve(){let t=this.roadD=new Float32Array(ie*ie).fill(999),e=new Float32Array(ie*ie),n=50;for(let r of this.segs){let o=Math.max(0,Math.floor((Math.min(r[0],r[3])-n+Dt)/Ue)),a=Math.min(ie-1,Math.ceil((Math.max(r[0],r[3])+n+Dt)/Ue)),c=Math.max(0,Math.floor((Math.min(r[1],r[4])-n+Dt)/Ue)),l=Math.min(ie-1,Math.ceil((Math.max(r[1],r[4])+n+Dt)/Ue)),h=r[3]-r[0],u=r[4]-r[1],f=1/(h*h+u*u);for(let d=c;d<=l;d++)for(let p=o;p<=a;p++){let v=p*Ue-Dt-r[0],m=d*Ue-Dt-r[1],x=J((v*h+m*u)*f),y=Math.hypot(v-h*x,m-u*x),_=d*ie+p;y<t[_]&&(t[_]=y,e[_]=st(r[2],r[5],x))}}let i=this.H;for(let r=0;r<i.length;r++)t[r]<50&&bi(r%ie*Ue-Dt,(r/ie|0)*Ue-Dt)>2&&(i[r]=st(e[r]-.2,i[r],fe(13,48,t[r])))}makePaths(){let t=this.roads[0].a,e=this.roads[1].a,i=((r,o,a)=>{let c=1e9,l=0;for(let h=0;h<r.length/2;h++){let u=Math.hypot(r[h*2]-o,r[h*2+1]-a);u<c&&(c=u,l=h)}return l})(t,-60,900);this.paths={loop:new Os(Float32Array.from(t),!0),forest:new Os(ou([...e,...t.slice((i+1)*2)],!1,14),!1),ice:new Os(ou(_d(sy,!0),!0,4),!0),link:new Os(Float32Array.from(this.roads[2].a),!1),city:new Os(ou(ry(iy),!0,9),!0)}}features(){let t=this.paths.loop,e=34,n=1e9,i=0;for(let r=120;r<t.n-160;r+=3){let o=0;for(let a=0;a<=e;a++)o+=Math.abs(t.curv[r+a]);o<n&&!this.segs.some(a=>a[6]&&[0,e/2,e].some(c=>Math.hypot(a[0]-t.p[(r+c)*2],a[1]-t.p[(r+c)*2+1])<110))&&(n=o,i=r)}this.tunnel={a:i,b:i+e},this.ramps=[[-390,235,.6],[-210,195,-2.4],[820,-620,0],[700,850,1.2],[-900,-780,-.8]].map(([r,o,a])=>({x:r,z:o,yaw:a,y:Math.max(0,this.raw(r,o)),w:7,L:15,h:2.3}))}dressing(){let t={},e=this.paths.link,n=(a,c)=>{let l=this.roadAt(a,c);return l?l.d:99};this.pylons=[];for(let a=60;a<e.len-40;a+=82){e.at(a,t);for(let c of[27,-27]){let l=t.x+Math.cos(t.yaw)*c,h=t.z-Math.sin(t.yaw)*c,u=this.raw(l,h);if(u>.6&&bi(l,h)>25&&n(l,h)>14){this.pylons.push({x:l,z:h,y:u-.4,yaw:t.yaw});break}}}this.turbines=[[-1300,-1500],[-1420,-820],[-900,-1580],[1540,860],[1660,900],[1100,1460]].map(([a,c])=>({x:a,z:c,y:this.raw(a,c)-1,yaw:.7})),this.signs=[];let i=this.paths.loop;for(let a=0;a<i.n;a+=3){let c=i.curv[a];if(Math.abs(c)<.0075)continue;let l=c>0?-1:1,h=i.p[a*2]+Math.cos(i.yaw[a])*10.4*l,u=i.p[a*2+1]-Math.sin(i.yaw[a])*10.4*l;n(h,u)>9&&this.signs.push({x:h,z:u,y:this.raw(h,u),yaw:i.yaw[a]+Math.PI-l*.5})}this.parked=[];let r=$e(51),o=this.paths.city;for(let a=0;a<=zt.nx;a++)for(let c=0;c<zt.nz;c++)for(let l=0;l<3;l++){if(r()<.45)continue;let h=zt.gx+a*86+(l%2?6.7:-6.7),u=zt.gz+c*86+26+l*16,f=1e9;for(let d=0;d<o.n;d++)f=Math.min(f,Math.hypot(o.p[d*2]-h,o.p[d*2+1]-u));f>9&&this.parked.push({x:h,z:u,yaw:l%2?0:Math.PI})}}buildCity(){let t=$e(33),e=this.boxes=[],n=zt,i=(r,o,a,c,l,h,u,f=!0)=>e.push({x0:r,z0:o,x1:r+a,z1:o+c,y:l,h,seed:u,solid:f});for(let r=0;r<n.nz;r++)for(let o=0;o<n.nx;o++){if(o===3&&r===1)continue;let a=n.gx+o*86+12,c=n.gz+r*86+12,l=1-Math.hypot(o-2.6,r-1.5)/3.6;if(t()<.18+l*.35){let u=t()*9;i(a,c,62,62,n.h,8.5+t()*4,u);let f=26+t()*10,d=30+l*48+t()*16,p=a+8+t()*18,v=c+8+t()*18;i(p,v,f,f,n.h+8,d,u+1,!1),i(p+4,v+4,f-8,f-8,n.h+8+d,5+t()*9,u+1,!1),i(p+f/2-1.5,v+f/2-1.5,3,3,n.h+12+d,9,2,!1)}else{let u=t()<.5?2:3,f=t()<.6?2:3,d=62/u,p=62/f;for(let v=0;v<u;v++)for(let m=0;m<f;m++){if(u*f>6&&v===1&&m===1)continue;let x=t()<.4?.02:2+t()*3,y=8+t()*13+l*20*t(),_=a+v*d+x/2,M=c+m*p+x/2,b=t()*9;i(_,M,d-x,p-x,n.h,y,b),i(_+2+t()*(d-11),M+2+t()*(p-11),3+t()*3,3+t()*3,n.h+y,1.6+t()*2,b,!1),t()<.35&&y>16&&i(_+3,M+3,d-x-6,p-x-6,n.h+y,4+t()*8,b,!1)}}}this.lamps=[];for(let r=0;r<=n.nx;r++)for(let o=0;o<n.nz;o++)for(let a=0;a<3;a++){let c=(a+r)%2?1:-1;this.lamps.push({x:n.gx+r*86+c*9.2,z:n.gz+o*86+18+a*25,rot:-c*Math.PI/2})}for(let r=0;r<=n.nz;r++)for(let o=0;o<n.nx;o++)for(let a=0;a<3;a++){let c=(a+r)%2?1:-1;this.lamps.push({x:n.gx+o*86+18+a*25,z:n.gz+r*86+c*9.2,rot:c>0?Math.PI:0})}}inBuilding(t,e,n){if(bi(t,e)>5)return!1;for(let i of this.boxes)if(i.solid&&t>i.x0-n&&t<i.x1+n&&e>i.z0-n&&e<i.z1+n)return!0;return!1}ground(t,e,n){let i=this.raw(t,e),r=1,o=this.roadAt(t,e);if(i<0){i=0,r=2;let c=Hn(t,e);c>0&&(i=-.27*fe(0,3,c),c>.7&&(r=3))}o&&o.d<8.4&&(i=st(o.h,i,fe(Kv+.2,8.4,o.d)),o.d<6?r=0:r===2&&(r=1));let a=bi(t,e);a<4&&(i=st(zt.h,i,fe(.5,4,a)),a<1&&(r=0));for(let c of this.ramps){let l=t-c.x,h=e-c.z;if(l*l+h*h>90)continue;let u=Math.sin(c.yaw),f=Math.cos(c.yaw),d=l*u+h*f,p=l*f-h*u;Math.abs(p)<c.w/2&&Math.abs(d)<c.L/2&&(i=Math.max(i,c.y+(d+c.L/2)/c.L*c.h),r=0)}return n.h=i,n.surf=r,n.rd=o?o.d:99,n}slope(t,e){return Math.hypot(this.raw(t+3,e)-this.raw(t-3,e),this.raw(t,e+3)-this.raw(t,e-3))/6}forestAt(t,e){return fe(-.16,.14,ms.fbm(t/330+11,e/330,4))}scatter(){let t=$e(9),e=this.cabins=[],n=Ei/64,i=this.buckets=Array.from({length:n*n},()=>[]);for(let f=0;f<9e3&&e.length<16;f++){let d=Md[f%4],p=t()*6.283,v=d[2]*(.75+t()*.7),m=d[0]+Math.cos(p)*v,x=d[1]+Math.sin(p)*v,y=this.raw(m,x),_=this.roadD[Math.round((x+Dt)/4)*ie+Math.round((m+Dt)/4)];y<1.6||y>8||this.slope(m,x)>.2||_<24||e.some(M=>Math.hypot(M.x-m,M.z-x)<90)||e.push({x:m,z:x,y,rot:Math.atan2(d[0]-m,d[1]-x),s:.9+t()*.3})}let r=[],o=8.6,a=this.dens=new Uint8Array(ie*ie);for(let f=-Dt+20;f<Dt-20;f+=o)for(let d=-Dt+20;d<Dt-20;d+=o){let p=d+(t()-.5)*o*.95,v=f+(t()-.5)*o*.95,m=t(),x=t(),y=t(),_=Math.round((v+Dt)/4)*ie+Math.round((p+Dt)/4),M=this.raw(p,v);if(bi(p,v)<9||this.pylons.some(w=>Math.abs(w.x-p)<7&&Math.abs(w.z-v)<7)||this.turbines.some(w=>Math.abs(w.x-p)<9&&Math.abs(w.z-v)<9)||this.roadD[_]<10.5||M<.7||M>210)continue;let b=this.forestAt(p,v),E=this.slope(p,v),S=-1;if(E<.75&&m<.03+b*.8*fe(210,120,M)?S=M<12&&x<.3?1:0:m>.985-E*.02&&(S=2),S<0||e.some(w=>Math.abs(w.x-p)<11&&Math.abs(w.z-v)<11))continue;let A=S===2?.5+x*x*2:.72+y*.85,T=J(Math.floor((p+Dt)/64),0,n-1)+J(Math.floor((v+Dt)/64),0,n-1)*n;if(i[T].push(r.length),r.push({x:p,z:v,y:M-(S===2?.25*A:.15),s:A,rot:x*6.283,type:S,r:S===2?A*.85:.32*A,q:y}),S<2)for(let w=-1;w<=1;w++)for(let R=-1;R<=1;R++){let D=_+w*ie+R;a[D]=Math.min(255,a[D]+(R||w?22:60))}}for(let f of e){let d=Math.floor((f.x+Dt)/64)+Math.floor((f.z+Dt)/64)*n;i[d].push(r.length),r.push({x:f.x,z:f.z,y:f.y,s:1,rot:0,type:9,r:4.4,q:0})}let c=(f,d,p,v,m)=>{i[Math.floor((f+Dt)/64)+Math.floor((d+Dt)/64)*n].push(r.length),r.push({x:f,z:d,y:zt.h,s:p,rot:f,type:v,r:m,q:.2})};this.lamps.forEach((f,d)=>{c(f.x,f.z,1,9,.14),r[r.length-1].lamp=d});for(let f=0;f<18;f++){let d=f/18*6.283,p=27/Math.max(Math.abs(Math.cos(d)),Math.abs(Math.sin(d)));c(zt.park.x+Math.cos(d)*p,zt.park.z+Math.sin(d)*p,.55+f%3*.1,0,.3)}for(let f of[-7.7,7.7])for(let d of[-2.2,2.2])c(zt.park.x+f,zt.park.z+d,1,9,.5);let l=(f,d,p,v)=>{i[Math.floor((f+Dt)/64)+Math.floor((d+Dt)/64)*n].push(r.length),r.push({x:f,z:d,y:p,s:1,rot:0,type:9,r:v,q:0})};for(let f of this.pylons)l(f.x,f.z,f.y,1.6);for(let f of this.turbines)l(f.x,f.z,f.y,2);this.signs.forEach((f,d)=>{l(f.x,f.z,f.y,.3),r[r.length-1].sign=d});for(let f of this.parked)for(let d of[-1.2,0,1.2])l(f.x,f.z+d,zt.h,.95);this.jetties=[],this.huts=[];let h=this.paths.ice,u=(f,d)=>{if(this.raw(f,d)>-.5||Hn(f,d)>-9||this.ramps.some(p=>Math.hypot(p.x-f,p.z-d)<30)||Math.hypot(f+420,d-300)<25)return!1;for(let p=0;p<h.n;p++)if(Math.hypot(h.p[p*2]-f,h.p[p*2+1]-d)<18)return!1;return!0};for(let f of e){let d=Math.sin(f.rot),p=Math.cos(f.rot),v=6;for(;v<110&&this.raw(f.x+d*v,f.z+p*v)>0;)v+=1;if(!(v>105)){if(this.jetties.length<10&&u(f.x+d*(v+12),f.z+p*(v+12))){let m=f.x+d*(v-2),x=f.z+p*(v-2);this.jetties.push({x:m,z:x,yaw:f.rot});for(let y=1;y<14;y+=1.6)l(m+d*y,x+p*y,0,.95)}for(let m of[36,58]){let x=f.rot+(m>40?.35:-.4),y=f.x+Math.sin(x)*(v+m),_=f.z+Math.cos(x)*(v+m);u(y,_)&&(this.huts.push({x:y,z:_,yaw:x+2.6}),l(y,_,0,1.5))}}}this.trees=r,this.BN=n}hit(t,e,n,i){if(bi(t,e)<3)for(let c of this.boxes){if(!c.solid||t<c.x0-n||t>c.x1+n||e<c.z0-n||e>c.z1+n)continue;let l=t-J(t,c.x0,c.x1),h=e-J(e,c.z0,c.z1),u=Math.hypot(l,h);if(u<1e-4){let f=[t-c.x0,c.x1-t,e-c.z0,c.z1-e],d=f.indexOf(Math.min(...f));l=[-1,1,0,0][d],h=[0,0,-1,1][d],i({type:8,y:zt.h,s:1},l,h,1,1+n+f[d])}else u<n&&i({type:8,y:zt.h,s:1},l,h,u,n)}let r=this.tunnel,o=this.roadAt(t,e);if(o&&o.road===0&&o.k>=r.a&&o.k<r.b&&o.d>7.9-n&&o.d<9.4+n){let c=(t-o.x)/o.d,l=(e-o.z)/o.d;o.d<8.6?i({type:8,y:o.h,s:1},-c,-l,1,1+o.d-7.9+n):i({type:8,y:o.h,s:1},c,l,1,1+9.4+n-o.d)}if(this.extra)for(let c of this.extra){let l=t-c.x,h=e-c.z,u=n+c.r,f=l*l+h*h;f<u*u&&c.b.on&&i(c,l,h,Math.sqrt(f)||.01,u)}let a=this.BN;for(let c=Math.floor((e+Dt-6)/64);c<=Math.floor((e+Dt+6)/64);c++)for(let l=Math.floor((t+Dt-6)/64);l<=Math.floor((t+Dt+6)/64);l++)if(!(l<0||c<0||l>=a||c>=a))for(let h of this.buckets[c*a+l]){let u=this.trees[h];if(u.b&&!u.b.on)continue;let f=t-u.x,d=e-u.z,p=n+u.r,v=f*f+d*d;v<p*p&&i(u,f,d,Math.sqrt(v)||.01,p)}}};var Si=64,wd=Ei/(Si*Ue),fc=class{constructor(t,e,n){this.w=e,this.chunks=[],this.idx={};let i=this.mat=new oe({color:16777215});Ie(i,r=>{r.uniforms.tSnow={value:n.snow.pack},r.uniforms.tRock={value:n.rock.pack},r.uniforms.tRockC={value:n.rock.map},r.uniforms.tScan={value:n.snowScan.pack},r.vertexShader=`attribute float dens; varying vec3 vW, vN; varying float vD;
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
            reflectedLight.directSpecular += directLight.color * gl * .55 * smoothstep( 34., 4., dist ) * ( 1. - rk ); }`).replace("#include <lights_fragment_begin>",_o(".36, .58, 1.",.42,.35))},"terrain"),i.name="terrain";for(let r=0;r<wd;r++)for(let o=0;o<wd;o++){let a=new Wt(this.geo(o,r,8),i);a.receiveShadow=!0,a.matrixAutoUpdate=!1,a.userData={i:o,j:r,lod:8,g:{8:a.geometry},x:(o+.5)*Si*Ue-Dt,z:(r+.5)*Si*Ue-Dt},t.add(a),this.chunks.push(a)}this.road(t,n)}geo(t,e,n){let i=Si/n+3,r=this.w.H,o=this.w.roadD,a=new Float32Array(i*i*3),c=new Int8Array(i*i*4),l=new Uint8Array(i*i),h=1e9,u=-1e9;for(let v=0;v<i;v++)for(let m=0;m<i;m++){let x=m===0||v===0||m===i-1||v===i-1,y=J((m-1)*n,0,Si)+t*Si,_=J((v-1)*n,0,Si)+e*Si,M=_*ie+y,b=v*i+m,E=r[M];n>1&&o[M]<8*n&&(E-=n*.22),x&&(E-=n*2.5);let S=Math.max(1,n>>1),A=Math.max(0,y-S),T=Math.min(ie-1,y+S),w=Math.max(0,_-S),R=Math.min(ie-1,_+S),D=(r[_*ie+A]-r[_*ie+T])/((T-A)*Ue),N=(r[w*ie+y]-r[R*ie+y])/((R-w)*Ue),k=127/Math.hypot(D,1,N);a[b*3]=y*Ue-Dt,a[b*3+1]=E,a[b*3+2]=_*Ue-Dt,c[b*4]=D*k,c[b*4+1]=k,c[b*4+2]=N*k,l[b]=this.w.dens?this.w.dens[M]:0,h=Math.min(h,E),u=Math.max(u,E)}if(!this.idx[n]){let v=[];for(let m=0;m<i-1;m++)for(let x=0;x<i-1;x++){let y=m*i+x;v.push(y,y+i,y+1,y+1,y+i,y+i+1)}this.idx[n]=new Qt(new Uint16Array(v),1)}let f=new re;f.setIndex(this.idx[n]),f.setAttribute("position",new Qt(a,3)),f.setAttribute("normal",new Qt(c,4,!0)),f.setAttribute("dens",new Qt(l,1,!0));let d=Si*Ue,p=new U((t+.5)*d-Dt,(h+u)/2,(e+.5)*d-Dt);return f.boundingSphere=new Wn(p,Math.hypot(d*.71,(u-h)/2)),f}update(t,e,n,i=2){for(let r of this.chunks){let o=r.userData,a=Si*Ue/2,c=Math.hypot(Math.max(0,Math.abs(t-o.x)-a),Math.max(0,Math.abs(e-o.z)-a)),l=c<110*n?1:c<380*n?2:c<1e3*n?4:8;if(l!==o.lod){if(!o.g[l]){if(i--<=0)continue;o.g[l]=this.geo(o.i,o.j,l)}r.geometry=o.g[l],o.lod=l}}}road(t,e){let n=Ie(new oe({map:e.road.map,normalMap:e.road.normalMap,roughnessMap:e.road.orm,aoMap:e.road.orm,roughness:1,normalScale:new gt(.9,.9)}),null,"std");this.roadMat=n;let i=[-8.6,-7,0,7,8.6];this.w.roads.forEach((r,o)=>{let a=r.closed?r.n:r.n-1;for(let c=0;c<a;c+=60){let l=Math.min(a,c+60),h=[],u=[],f=[];for(let v=c;v<=l;v++){let m=S=>r.closed?(S+r.n)%r.n:J(S,0,r.n-1),x=m(v),y=m(v-1),_=m(v+1),M=r.a[_*2]-r.a[y*2],b=r.a[_*2+1]-r.a[y*2+1],E=Math.hypot(M,b);if(M/=E,b/=E,i.forEach((S,A)=>{h.push(r.a[x*2]+b*S,r.h[x]-(A===0||A===4?.5:0)-o*.012,r.a[x*2+1]-M*S),u.push(S/16+.5,v*4/32)}),v<l)for(let S=0;S<4;S++){let A=(v-c)*5+S;f.push(A,A+5,A+1,A+1,A+5,A+6)}}let d=new re;if(d.setAttribute("position",new Vt(h,3)),d.setAttribute("uv",new Vt(u,2)),d.setIndex(f),d.computeVertexNormals(),d.attributes.normal.getY(7)<0){for(let v=0;v<f.length;v+=3){let m=f[v];f[v]=f[v+1],f[v+1]=m}d.setIndex(f),d.computeVertexNormals()}let p=new Wt(d,n);p.receiveShadow=!0,p.matrixAutoUpdate=!1,t.add(p)}})}},dc=class{constructor(t,e,n,i,r){this.r=t,this.scene=e,this.U=r,this.cam=new rn,this.on=!0,this.frame=0;let o=Ie(new oe({color:16777215}),a=>{a.uniforms.tIce={value:i.ice.pack},a.uniforms.tSnow={value:i.snow.pack},a.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),a.fragmentShader=`uniform sampler2D tIce, tSnow, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gRough, gSnow, gAO; vec3 gN;
${sc}
${To}
`+a.fragmentShader.replace("#include <map_fragment>",`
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
            gRough = mix( mix( gRough, .5, slush ), .03, wat ); gSnow = mix( max( gSnow, slush * .7 ), 0., wat ); gAO = mix( gAO, 1., wat ); a.z *= 1. - wat; gN = normalize( mix( gN, vec3( - rg.x, 1., - rg.y ), wat ) ); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gRough, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <lights_fragment_begin>",_o(".25, .8, 1.",.5,1.6)).replace("#include <aomap_fragment>",`
          reflectedLight.indirectDiffuse *= gAO;
          float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. );
          if( uRefl > .5 ){ vec2 ru = vR.xy / vR.w + gN.xz * mix( .07, .13, wat );
            vec3 rc = textureLod( tRefl, ru, gRough * 5. ).rgb;
            reflectedLight.indirectSpecular = rc * min( fr * 1.25 + .05, 1. ) * ( 1. - gSnow * .93 ) * ( 1. - a.z * .45 ); }`)},"ice");this.mesh=new Wt(new Ce(Ei,Ei).rotateX(-Math.PI/2),o),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh),this.pts=[];for(let a=0;a<ie;a+=16)for(let c=0;c<ie;c+=16)n.H[a*ie+c]<0&&this.pts.push(new U(c*Ue-Dt,0,a*Ue-Dt));this.sph=new Wn(new U,50),this.fr=new Cs,this.m4=new Ht}resize(t,e){this.rt&&this.rt.dispose(),this.rt=new Je(Math.max(64,t|0),Math.max(64,e|0),{type:ke,generateMipmaps:!0,minFilter:on}),this.U.tRefl.value=this.rt.texture,this.dirty=!0}visible(t){this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let e=1e9;for(let n of this.pts){let i=n.distanceToSquared(t.position);i<e&&i<12e5&&(this.sph.center.copy(n),this.fr.intersectsSphere(this.sph)&&(e=i))}return Math.sqrt(e)}render(t,e){let n=this.arena||this.mesh;if(this.mesh.visible=!this.arena,!this.on||t.position.y<.05)return!1;let i=this.arena?1:this.visible(t);if(this.near=i,i>1050||i>260&&!this.dirty&&this.frame++%2)return!1;this.dirty=!1;let r=this.cam;r.projectionMatrix.copy(t.projectionMatrix);let o=t.matrixWorld.elements,a=new U(o[12],-o[13],o[14]),c=new U(o[12]-o[8],-(o[13]-o[9]),o[14]-o[10]);r.position.copy(a),r.up.set(o[4],-o[5],o[6]),r.lookAt(c),r.updateMatrixWorld(),r.matrixWorldInverse.copy(r.matrixWorld).invert(),this.U.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let l=new ni(new U(0,1,0),-.02).applyMatrix4(r.matrixWorldInverse),h=new Me(l.normal.x,l.normal.y,l.normal.z,l.constant),u=r.projectionMatrix.elements,f=new Me((Math.sign(h.x)+u[8])/u[0],(Math.sign(h.y)+u[9])/u[5],-1,(1+u[10])/u[14]);return h.multiplyScalar(2/h.dot(f)),u[2]=h.x,u[6]=h.y,u[10]=h.z+1,u[14]=h.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),n.visible=!1,e.forEach(d=>{d.userData.v=d.visible,d.visible=!1}),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,r),n.visible=!0,e.forEach(d=>{d.visible=d.userData.v}),!0}};var Lr=(s,t)=>{let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new Qt(n,3)),s};function oy(){let s=$e(3),t=[],e=[],n=[],i=[],r=[],o=10,a=(u,f,d,p,v,m)=>{let x=Math.cos(u),y=Math.sin(u),_=t.length/3;for(let M=0;M<=2;M++)for(let b of[-1,1]){let E=M/2,S=.02+E*d,A=f-v*E*E*d+.12*d*E,T=p*(M===0?.55:1);t.push(x*S-y*b*T,A-Math.abs(T)*.18,y*S+x*b*T),n.push(b*.5+.5,E*.98+.01);let w=new U(x*.6-y*b*.35,.75,y*.6+x*b*.35).normalize();e.push(w.x,w.y,w.z);let R=m*(.5+.5*E);i.push(R,R,R)}for(let M=0;M<2;M++){let b=_+M*2;r.push(b,b+1,b+2,b+1,b+3,b+2)}},c=16;for(let u=0;u<c;u++){let f=u/(c-1),d=1.3+f*(o-2.1),p=2.75*Math.pow(1-f,.8)+.5,v=u>12?5:8;for(let m=0;m<v;m++)a(m/v*6.283+u*1.1+s()*.35,d+s()*.35,p*(.85+s()*.3),p*.38+.12,.55-f*.25,.7+.3*f)}for(let u=0;u<3;u++){let f=u*2.1,d=t.length/3;for(let[p,v]of[[-.42,o-1.5],[.42,o-1.5],[-.1,o+.45],[.1,o+.45]])t.push(Math.cos(f)*p,v,Math.sin(f)*p),e.push(0,1,0),n.push(p>0?.9:.1,v>o?.98:.3),i.push(1,1,1);r.push(d,d+1,d+2,d+1,d+3,d+2)}let l=new re;l.setAttribute("position",new Vt(t,3)),l.setAttribute("normal",new Vt(e,3)),l.setAttribute("uv",new Vt(n,2)),l.setAttribute("color",new Vt(i,3)),l.setIndex(r);let h=Lr(new jt(.05,.24,o,6,1,!0).translate(0,o/2,0),16777215);return[l,h]}function ay(){let s=$e(12),t=[],e=new U(0,1,0),n=(i,r,o,a,c)=>{let l=new jt(a*.55,a,o,c?3:6,1,!0).translate(0,o/2,0);if(l.applyQuaternion(new Te().setFromUnitVectors(e,r)).translate(i.x,i.y,i.z),t.push(Lr(l,c>1?9274755:c?13223104:16777215)),c>2)return;let h=c===0?9:4;for(let u=0;u<h;u++){let f=c===0?.35+.62*(u/h):.3+.7*s(),d=u*2.4+s(),p=.5+s()*.35,v=r.clone().multiplyScalar(1-p*.35).add(new U(Math.cos(d)*p,.15,Math.sin(d)*p)).normalize();n(i.clone().addScaledVector(r,o*f),v,o*(c===0?.36*(1.25-f*.6):.55),a*.42,c+1)}};return n(new U,new U(.03,1,.02).normalize(),9,.15,0),de(t)}function cy(){let s=new ps(4),t=new Va(1,2),e=t.attributes.position;for(let n=0;n<e.count;n++){let i=e.getX(n),r=e.getY(n),o=e.getZ(n),a=1+.45*s.fbm(i*1.3+o,r*1.3+4-o,3);e.setXYZ(n,i*a*1.15,r*a*.75,o*a)}return t.computeVertexNormals(),t}var au=s=>{s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",_o(".9, 1., .72",.5,2.2))},pc=class{constructor(t,e,n,i){this.w=n,this.last=new gt(1e9,0),this.near=110,this.far=800;let r=Ie(new oe({map:i.bough,alphaTest:.42,side:me,vertexColors:!0,roughness:.85}),p=>{au(p),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if( ! gl_FrontFacing ) diffuseColor.rgb *= vec3( .3, .36, .32 );`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize( vNormal );`)},"leaf"),o=Ie(new oe({map:i.bark.map,normalMap:i.bark.normalMap,roughness:1}),null,"std"),a=Ie(new oe({vertexColors:!0,roughness:.8,color:14210256}),au,"birch"),c=Ie(new oe({color:16777215,roughness:.9,map:i.rock.map,normalMap:i.rock.normalMap,roughnessMap:i.rock.orm,aoMap:i.rock.orm}),p=>{p.vertexShader=`varying float vUp;
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vUp = ( mat3( instanceMatrix ) * objectNormal ).y / length( instanceMatrix[1].xyz );`),p.fragmentShader=`varying float vUp;
`+p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .86, .9, .96 ), smoothstep( .35, .62, vUp + ( diffuseColor.g - .2 ) ) );`)},"stone");this.near0=0;let[l,h]=oy(),u=ay(),f=cy(),d=(p,v,m,x=!0)=>{let y=new we(p,v,m);return y.frustumCulled=!1,y.castShadow=x,y.receiveShadow=!0,y.count=0,e.add(y),y};this.meshes=[[d(l,r,1100),d(h,o,1100)],[d(u,a,420)],[d(f,c,500)]],this.meshes[0][1].instanceMatrix=this.meshes[0][0].instanceMatrix,this.caps=[1100,420,500],this.imp=[this.impostor(t,e,[[l,r],[h,o]],12e3),this.impostor(t,e,[[u,a]],2500)];for(let p of n.trees)p.type<3&&(p.c=Math.cos(p.rot)*p.s,p.n=Math.sin(p.rot)*p.s)}impostor(t,e,n,i){let a=new Je(256,384,{type:ke,generateMipmaps:!0,minFilter:on,anisotropy:4}),c=new gi,l=new Mr(-7.4/2,7.4/2,11.2,0,.1,50);l.position.set(0,1.2,20),l.lookAt(0,0,0),l.top=11.2+.9,l.bottom=-.05+.3,l.updateProjectionMatrix(),c.add(new Za(16777215,Math.PI));for(let[x,y]of n)c.add(new Wt(x,new Ga({map:y.map,alphaTest:y.alphaTest,side:me,vertexColors:y.vertexColors,color:y.color})));let h=t.getClearColor(new Pt),u=t.getClearAlpha();t.setClearColor(3885636,0),t.setRenderTarget(a),t.clear(),t.render(c,l),t.setRenderTarget(null),t.setClearColor(h,u);let f=new Ka,d=new Ce(1,1).translate(0,.5,0);f.index=d.index,f.attributes.position=d.attributes.position,f.attributes.uv=d.attributes.uv,f.attributes.normal=d.attributes.normal;let p=new xi(new Float32Array(i*4),4);p.setUsage(Qa),f.setAttribute("ip",p),f.instanceCount=0;let v=Ie(new oe({map:a.texture,alphaTest:.36,roughness:.9}),x=>{au(x),x.vertexShader=`attribute vec4 ip; varying float vH;
`+x.vertexShader.replace("#include <beginnormal_vertex>",`vec3 toC = cameraPosition - ip.xyz; toC.y = 0.; toC = normalize( toC ); vec3 rt = vec3( toC.z, 0., - toC.x ); vH = position.y;
 vec3 objectNormal = normalize( rt * position.x * 1.7 + vec3( 0., .55, 0. ) + toC * .6 );`).replace("#include <begin_vertex>",`float flip = fract( ip.x * 7.3 ) > .5 ? 1. : -1.; vec3 transformed = ip.xyz + ( rt * position.x * ${7.4.toFixed(1)} * flip + vec3( 0., position.y * ${(11.2+.65).toFixed(2)} , 0. ) ) * ip.w;`),x.fragmentShader=`varying float vH;
`+x.fragmentShader.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= .45 + .55 * vH; reflectedLight.directDiffuse *= .55 + .45 * vH;")},"imp"),m=new Wt(f,v);return m.frustumCulled=!1,e.add(m),m.userData.max=i,m}update(t,e,n){if(!n&&Math.hypot(t-this.last.x,e-this.last.y)<9)return;this.last.set(t,e);let i=this.w,r=i.BN,o=this.far,a=this.near*this.near,c=260*260,l=o*o,h=[0,0,0],u=[0,0],f=Math.max(0,Math.floor((t+Dt-o)/64)),d=Math.min(r-1,Math.floor((t+Dt+o)/64)),p=Math.max(0,Math.floor((e+Dt-o)/64)),v=Math.min(r-1,Math.floor((e+Dt+o)/64)),m=Math.floor((t+Dt)/64),x=Math.floor((e+Dt)/64),y=Math.ceil(o/64)+1;for(let _=0;_<=y;_++)for(let M=Math.max(p,x-_);M<=Math.min(v,x+_);M++)for(let b=Math.max(f,m-_);b<=Math.min(d,m+_);b++)if(Math.max(Math.abs(b-m),Math.abs(M-x))===_)for(let E of i.buckets[M*r+b]){let S=i.trees[E];if(S.type>2)continue;let A=S.x-t,T=S.z-e,w=A*A+T*T;if((w<a||S.type===2&&w<c)&&h[S.type]<this.caps[S.type]){let R=this.meshes[S.type][0].instanceMatrix.array,D=h[S.type]++*16;R[D]=S.c,R[D+1]=0,R[D+2]=-S.n,R[D+3]=0,R[D+4]=0,R[D+5]=S.s,R[D+6]=0,R[D+7]=0,R[D+8]=S.n,R[D+9]=0,R[D+10]=S.c,R[D+11]=0,R[D+12]=S.x,R[D+13]=S.y,R[D+14]=S.z,R[D+15]=1}else if(S.type<2&&w<l&&(w<l*.3||S.q<.6)){let R=this.imp[S.type];if(u[S.type]>=R.userData.max)continue;let D=R.geometry.attributes.ip.array,N=u[S.type]++*4;D[N]=S.x,D[N+1]=S.y,D[N+2]=S.z,D[N+3]=S.s*(w>l*.3?1.12:1)}}this.meshes.forEach((_,M)=>_.forEach(b=>{b.count=h[M],b.instanceMatrix.needsUpdate=!0})),this.imp.forEach((_,M)=>{_.geometry.instanceCount=u[M];let b=_.geometry.attributes.ip;b.clearUpdateRanges(),b.addUpdateRange(0,u[M]*4),b.needsUpdate=!0})}};function bd(s,t,e,n){let i=(y,_,M,b,E,S,A)=>Lr(new te(y,_,M).translate(b,E,S),A).toNonIndexed(),r=(()=>{let y=new ds([new gt(-3.9,0),new gt(3.9,0),new gt(0,2.9)]);return(_,M,b,E=1)=>{let S=new Ps(y,{depth:_,bevelEnabled:!1}).translate(0,0,-_/2).scale(E,E,1).translate(0,M,0);return Lr(S,b)}})(),o=de([i(6,5,7,0,.5,0,7227952),i(6.3,2.6,7.3,0,-.8,0,5855582),r(7,3,7227952,.78),r(8.2,3.12,15660026),i(.9,2.4,.9,1.7,5.4,-1.8,5855582),i(1.1,.25,1.1,1.7,6.7,-1.8,15660026),i(1.1,2.1,.1,-1.6,1.55,3.53,3022873),i(6,.25,1.8,0,.45,4.3,5981747)]),a=de([i(1.5,1.1,.06,1.2,1.9,3.53,16777215),i(.06,1.1,1.4,3.03,1.9,1.4,16777215),i(.06,1.1,1.4,3.03,1.9,-1.4,16777215),i(.06,1.1,1.4,-3.03,1.9,0,16777215)]),c=Ie(new oe({vertexColors:!0,roughness:.9}),null,"std"),l=n.window=new ge({color:16756823}),h=new we(o,c,t.cabins.length),u=new we(a,l,t.cabins.length),f=new Ht,d=new Te,p=new U(0,1,0);t.cabins.forEach((y,_)=>{f.compose(new U(y.x,y.y+.6,y.z),d.setFromAxisAngle(p,y.rot),new U(y.s,y.s,y.s)),h.setMatrixAt(_,f),u.setMatrixAt(_,f)}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1,s.add(h,u);let v=de([Lr(new jt(.045,.05,1.5,5).translate(0,.75,0),14172698),Lr(new jt(.055,.055,.2,5).translate(0,1.25,0),16777215)]),m=[];for(let y of t.roads)for(let _=4;_<y.n-4;_+=9)for(let M of[-1,1]){let b=y.a[(_+1)*2]-y.a[_*2],E=y.a[(_+1)*2+1]-y.a[_*2+1],S=Math.hypot(b,E),A=y.a[_*2]+E/S*7.4*M,T=y.a[_*2+1]-b/S*7.4*M;t.roadAt(A,T).d<7||m.push([A,y.h[_]-.25,T])}let x=new we(v,c,m.length);m.forEach((y,_)=>x.setMatrixAt(_,f.makeTranslation(...y))),x.frustumCulled=!1,x.castShadow=!1,s.add(x)}var mc=class{constructor(t,e,n,i){this.night={value:0},this.tick=0,this.lit=[];let r=new Ht,o=new Te,a=new U,c=new U,l=e.boxes,h=new te(1,1,1).translate(0,.5,0),u=new Float32Array(l.length*3),f=new Float32Array(l.length),d=this.night,p=Ie(new oe({color:16777215}),_=>{_.uniforms.uNight=d,_.vertexShader=`attribute vec3 iS; attribute float iK; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz;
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
          }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor = gM;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += gE;")},"facade"),v=this.buildings=new we(h,p,l.length);l.forEach((_,M)=>{a.set(_.x1-_.x0,_.h,_.z1-_.z0),c.set((_.x0+_.x1)/2,_.y,(_.z0+_.z1)/2),v.setMatrixAt(M,r.compose(c,o,a)),a.toArray(u,M*3),f[M]=_.seed}),h.setAttribute("iS",new xi(u,3)),h.setAttribute("iK",new xi(f,1)),v.castShadow=v.receiveShadow=!0,v.computeBoundingSphere(),t.add(v);let m=[],x=new Pt;for(let _ of l){if(!_.solid||_.h<7)continue;let M=_.x1-_.x0,b=_.z1-_.z0,E=(_.x0+_.x1)/2,S=(_.z0+_.z1)/2,A=_.seed*7.13%1,T=A<.25||A>.72&&A<.88,w=A>.5&&A<.72,R=T?10195588:w?2896440:10591380,D=_.y+_.h,N=w?.12:.42;m.push([E,_.y+4.02,S,M+.5,.26,b+.5,R],[E,D-.78,S,M+N*2,.5,b+N*2,R],[E,D-.3,S,M+N,.2,b+N,R]);for(let k of[-1,1])m.push([E,D,S+k*(b/2-.12),M,.75,.24,R],[E+k*(M/2-.12),D,S,.24,.75,b,R],[E,D+.75,S+k*(b/2-.12),M+.1,.1,.36,15134196],[E+k*(M/2-.12),D+.75,S,.36,.1,b+.1,15134196]);if(T)for(let k of[-1,1])for(let V of[-1,1])m.push([E+k*(M/2-.2),_.y+4.2,S+V*(b/2-.2),.6,_.h-5,.6,R]);m.push([_.x0+3.4,D,_.z0+3,2.6,2.5,3.2,R],[_.x0+3.4,D+2.5,_.z0+3,2.9,.16,3.5,15134196])}let y=new we(new te(1,1,1).translate(0,.5,0),Ie(new oe({color:16777215,roughness:.85}),null,"std"),m.length);m.forEach((_,M)=>{y.setMatrixAt(M,r.compose(c.set(_[0],_[1],_[2]),o,a.set(_[3],_[4],_[5]))),y.setColorAt(M,x.set(_[6]))}),y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),t.add(y),this.ground(t,i||n),this.lamps(t,e,n),this.wheel(t),this.ramps(t,e),this.tunnel(t,e)}ground(t,e){let i=zt.pitch,r=document.createElement("canvas");r.width=r.height=1024;let o=r.getContext("2d"),a=$e(8),c=1024/i,l=zt.street*c,h=3*c;o.fillStyle="#c3cad2",o.fillRect(0,0,1024,1024);for(let b=0;b<900;b++)o.fillStyle=`rgba(${150+a()*90},${158+a()*88},${168+a()*84},.25)`,o.beginPath(),o.ellipse(a()*1024,a()*1024,4+a()*26,4+a()*18,a()*3,0,7),o.fill();let u=(b,E)=>{o.fillStyle=E,o.fillRect(0,0,b,1024),o.fillRect(1024-b,0,b,1024),o.fillRect(0,0,1024,b),o.fillRect(0,1024-b,1024,b)};u(l+h,"#7f858b"),o.strokeStyle="rgba(60,64,70,.5)",o.lineWidth=1;for(let b=0;b<1024;b+=c*1.5)o.beginPath(),o.moveTo(b,0),o.lineTo(b,l+h),o.moveTo(b,1024),o.lineTo(b,1024-l-h),o.moveTo(0,b),o.lineTo(l+h,b),o.moveTo(1024,b),o.lineTo(1024-l-h,b),o.stroke();u(l+4,"#d9dfe6"),u(l-3,"#34373c");for(let b=0;b<5200;b++){let E=a()*1024,S=a()*(l-4),A=a()<.5?S:1024-S,T=a();o.fillStyle=`rgba(${T>.8?"200,210,220":"20,22,26"},${.05+a()*.12})`;let w=1+a()*9;a()<.5?o.fillRect(E,A,w*3,w*.7):o.fillRect(A,E,w*.7,w*3)}o.fillStyle="#d8d4c4";for(let b=l*1.9;b<1024-l*1.9;b+=c*6)for(let E of[0,1022])o.fillRect(b,E,c*3,2),o.fillRect(E,b,2,c*3);for(let b=-l+c;b<l-c;b+=c*1.3)for(let E of[l+6,1024-l-6-c*2.6]){let S=(b+1024)%1024;o.fillRect(S,E,c*.65,c*2.6),o.fillRect(E,S,c*2.6,c*.65)}let f=new gn(r);f.wrapS=f.wrapT=mn,f.anisotropy=8,f.colorSpace=Se;let d=e.asphalt||e.road,p=d.normalMap.clone();p.wrapS=p.wrapT=mn,p.repeat.set(18,18),p.needsUpdate=!0;let v=zt.x1-zt.x0,m=zt.z1-zt.z0,x=new Ce(v,m,12,10).rotateX(-Math.PI/2).translate((zt.x0+zt.x1)/2,zt.h,(zt.z0+zt.z1)/2),y=x.attributes.uv,_=x.attributes.position;for(let b=0;b<y.count;b++)y.setXY(b,(_.getX(b)-zt.gx)/i,(_.getZ(b)-zt.gz)/i);let M=new Wt(x,Ie(new oe({map:f,normalMap:p,roughness:.72,normalScale:new gt(.7,.7)}),null,"std"));M.receiveShadow=!0,t.add(M)}lamps(t,e,n){let i=de([new jt(.07,.11,7,6).translate(0,3.5,0),new te(.09,.09,2.2).translate(0,7,1),new te(.34,.1,.8).translate(0,7,2.1)].map(p=>p.toNonIndexed())),r=e.lamps,o=r.length,a=new Ht,c=new U,l=new we(i,Ie(new oe({color:2303788,roughness:.5,metalness:.5}),null,"std"),o),h=new ge({color:16777215}),u=new we(new te(.28,.05,.7).translate(0,6.93,2.1),h,o),f=new ge({map:n.puff,color:16753229,transparent:!0,blending:cs,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),d=new we(new Ce(17,17).rotateX(-Math.PI/2).translate(0,.05,2.6),f,o);r.forEach((p,v)=>{a.makeRotationY(p.rot).setPosition(c.set(p.x,zt.h,p.z)),l.setMatrixAt(v,a),u.setMatrixAt(v,a),d.setMatrixAt(v,a)}),l.castShadow=!0;for(let p of[l,u,d])p.computeBoundingSphere(),t.add(p);this.pools=d,this.poles=l,this.heads=u,this.lit.push([h,[7,4,1.7],[.7,.7,.68]]),this.poolMat=f,d.renderOrder=53}wheel(t){let n=this.fw=new Fe,i=Ie(new oe({color:15265007,roughness:.4,metalness:.3}),null,"std"),r=[],o=21;for(let p of[-1.3,1.3]){r.push(new qe(17,.16,6,56).translate(0,0,p),new qe(17*.62,.1,5,40).translate(0,0,p));for(let v=0;v<16;v++)r.push(new te(.1,17,.1).translate(0,17/2,p).rotateZ(v/16*Math.PI*2))}let a=new Wt(de(r.map(p=>p.toNonIndexed())),i);a.castShadow=!0,n.add(a);let c=new ge({color:16777215}),l=new we(new In(.2,6,5),c,64),h=new Ht,u=new Pt;for(let p=0;p<64;p++){let v=p/64*Math.PI*2;l.setMatrixAt(p,h.makeTranslation(Math.cos(v)*17,Math.sin(v)*17,p%2?1.5:-1.5)),l.setColorAt(p,u.setHSL(p%8/8,1,.5))}n.add(l),this.lit.push([c,[6,6,6],[1,1,1]]),n.position.set(zt.park.x,zt.h+o,zt.park.z),t.add(n),this.cabins=new we(new jt(1.1,.9,1.9,8),Ie(new oe({color:16777215,roughness:.35}),null,"std"),16);for(let p=0;p<16;p++)this.cabins.setColorAt(p,u.setHex([14039570,15249946,1855400,2059082][p%4]));this.cabins.castShadow=!0,this.cabins.frustumCulled=!1,t.add(this.cabins),this.R=17;let f=[];for(let p of[-2.2,2.2])for(let v of[-1,1])f.push(new jt(.28,.36,o*1.07,8).translate(0,-o*.535,0).rotateZ(v*.36).translate(0,0,p));f.push(new jt(.6,.6,5.4,12).rotateX(Math.PI/2));let d=new Wt(de(f.map(p=>p.toNonIndexed())),i);d.position.copy(n.position),d.castShadow=!0,t.add(d)}ramps(t,e){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");i.fillStyle="#eef2f6",i.fillRect(0,0,256,256),i.fillStyle="#ff5a1f";for(let a=-1;a<4;a++){let c=a*86;i.beginPath(),i.moveTo(0,c+70),i.lineTo(128,c),i.lineTo(256,c+70),i.lineTo(256,c+110),i.lineTo(128,c+40),i.lineTo(0,c+110),i.fill()}let r=new gn(n);r.colorSpace=Se;let o=Ie(new oe({map:r,roughness:.6,side:me}),null,"std");for(let a of e.ramps){let c=a.w/2,l=a.L/2,h=a.h,u=[-c,0,-l,c,0,-l,-c,h,l,c,h,l,-c,-1,l,c,-1,l,-c,-1,-l,c,-1,-l],f=[],d=[];((...x)=>x.forEach(([y,_,M])=>{f.push(u[y*3],u[y*3+1],u[y*3+2]),d.push(_,M)}))([0,0,0],[2,0,1],[1,1,0],[1,1,0],[2,0,1],[3,1,1],[2,0,.1],[4,0,0],[3,1,.1],[3,1,.1],[4,0,0],[5,1,0],[0,0,0],[6,0,0],[2,0,.1],[2,0,.1],[6,0,0],[4,0,0],[1,0,0],[3,0,.1],[7,0,0],[7,0,0],[3,0,.1],[5,0,0]);let v=new re;v.setAttribute("position",new Vt(f,3)),v.setAttribute("uv",new Vt(d,2)),v.computeVertexNormals();let m=new Wt(v,o);m.position.set(a.x,a.y,a.z),m.rotation.y=a.yaw,m.castShadow=m.receiveShadow=!0,t.add(m)}}tunnel(t,e){let n=e.tunnel,i=e.roads[0],r=[],o=[],a=[],c=14,l=(_,M,b)=>{let E=Math.PI*(M/c);return[Math.cos(E)*_,Math.max(-.6,Math.sin(E)*_*.86-.3)]},h=n.b-n.a,u=(_,M)=>{let b=r.length/3;for(let E=0;E<=h;E++){let S=n.a+E,A=i.a[(S+1)*2]-i.a[(S-1)*2],T=i.a[(S+1)*2+1]-i.a[(S-1)*2+1],w=Math.hypot(A,T);for(let R=0;R<=c;R++){let[D,N]=l(_,R);r.push(i.a[S*2]+T/w*D,i.h[S]+N,i.a[S*2+1]-A/w*D);let k=N/_;a.push(...M?[.1,.105,.11]:k>.38?[.88,.92,.97]:[.36,.36,.37])}}for(let E=0;E<h;E++)for(let S=0;S<c;S++){let A=b+E*(c+1)+S;o.push(A,A+1,A+c+1,A+1,A+c+2,A+c+1)}return b},f=u(8,!0),d=u(9.3,!1);for(let _ of[0,h])for(let M=0;M<c;M++){let b=f+_*(c+1)+M,E=d+_*(c+1)+M;o.push(b,E,b+1,b+1,E,E+1)}let p=new re;p.setAttribute("position",new Vt(r,3)),p.setAttribute("color",new Vt(a,3)),p.setIndex(o),p.computeVertexNormals();let v=new Wt(p,Ie(new oe({vertexColors:!0,roughness:.9,side:me}),null,"std"));v.castShadow=v.receiveShadow=!0,t.add(v);let m=new we(new te(.35,.08,1.8),new ge({color:new Pt(7,4.4,2)}),h*2),x=new Ht,y=0;for(let _=1;_<h;_+=2)for(let M of[-1,1]){let b=n.a+_,E=i.a[(b+1)*2]-i.a[b*2],S=i.a[(b+1)*2+1]-i.a[b*2+1],A=Math.hypot(E,S);x.makeRotationY(Math.atan2(E,S)).setPosition(i.a[b*2]+S/A*4.2*M,i.h[b]+5.35,i.a[b*2+1]-E/A*4.2*M),m.setMatrixAt(y++,x)}m.count=y,m.computeBoundingSphere(),t.add(m)}setNight(t){this.night.value=t;for(let[e,n,i]of this.lit)e.color.setRGB(...t>0?n.map(r=>r*Math.max(.4,t)):i);this.pools.visible=t>0,this.poolMat.opacity=.42*t}update(t){let e=t*.12,n=new Ht,i=this.fw.position;if(this.fw.rotation.z=e,!(this.tick++%2)){for(let r=0;r<16;r++){let o=e+r/16*Math.PI*2;this.cabins.setMatrixAt(r,n.makeTranslation(i.x+Math.cos(o)*this.R,i.y+Math.sin(o)*this.R-1.3,i.z))}this.cabins.instanceMatrix.needsUpdate=!0}}};var Hs=15397110,Kn=9147548,Pn=2369581,gc=7031346,Ln=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new Qt(n,3)),s},ye=(s,t,e,n,i,r,o,a=0,c=0,l=0)=>{let h=new te(s,t,e);return c&&h.rotateX(c),l&&h.rotateZ(l),a&&h.rotateY(a),Ln(h.translate(n,i,r),o)},li=(s,t,e,n,i,r,o,a=10)=>Ln(new jt(s,t,e,a).translate(n,i,r),o),Yi=(s,t,e,n)=>{let i=new U(...s),r=new U(...t),o=r.clone().sub(i),a=new te(e,o.length(),e);return a.applyQuaternion(new Te().setFromUnitVectors(new U(0,1,0),o.normalize())),i.add(r).multiplyScalar(.5),Ln(a.translate(i.x,i.y,i.z),n)},bn=s=>de(s);function ly(){let t=[],e=r=>st(1.7,.35,Math.min(1,r/17)),n=[[1,1],[1,-1],[-1,-1],[-1,1]],i=[0,3.4,6.6,9.4,11.9,14.2,16.2,18.2,20.2,22];for(let r=0;r<i.length-1;r++){let o=i[r],a=i[r+1],c=e(o),l=e(a);n.forEach(([h,u],f)=>{let[d,p]=n[(f+1)%4];t.push(Yi([h*c,o,u*c],[h*l,a,u*l],.13,Kn),Yi([h*c,o,u*c],[d*l,a,p*l],.06,Kn),Yi([h*l,a,u*l],[d*l,a,p*l],.06,Kn))})}for(let[r,o]of[[14.2,4.2],[17.2,3.4],[20.2,2.6]])for(let a of[-1,1])t.push(Yi([a*.3,r+.9,0],[a*o,r,0],.09,Kn),Yi([a*.3,r,.3],[a*o,r,0],.09,Kn),Yi([a*.3,r,-.3],[a*o,r,0],.09,Kn),li(.1,.1,.9,a*o,r-.45,0,4860960,6));return bn(t)}var hy=[[14.2,4.2],[17.2,3.4],[20.2,2.6]].flatMap(([s,t])=>[[-t,s-.9],[t,s-.9]]);function uy(){let n=[],i=[];for(let o=0;o<3;o++){let a=n.length/3,c=o/3*6.2832;for(let l=0;l<=14;l++){let h=l/14,u=st(.55,2.1,Math.min(1,h*7))*(1-.86*Math.max(0,h-.14)),f=st(.5,.05,Math.pow(h,.45)),d=st(.6,.02,Math.sqrt(h));for(let p=0;p<8;p++){let v=p/8*6.2832,m=Math.cos(v)*u*.5+u*.2,x=Math.sin(v)*f*.5,y=m*Math.cos(d)-x*Math.sin(d),_=m*Math.sin(d)+x*Math.cos(d),M=.8+h*24;n.push(y*Math.cos(c)-M*Math.sin(c),y*Math.sin(c)+M*Math.cos(c),_)}}for(let l=0;l<14;l++)for(let h=0;h<8;h++){let u=a+l*8+h,f=a+l*8+(h+1)%8;i.push(u,f,u+8,f,f+8,u+8)}}let r=new re;return r.setAttribute("position",new Vt(n,3)),r.setIndex(i),r.computeVertexNormals(),bn([Ln(r,15659507),Ln(new In(1.15,16,10).scale(1,1,1.4),15001835)])}var fy=()=>bn([Ln(new jt(1,1.9,48,18).translate(0,22,0),15133421),ye(2.3,2.4,6.4,0,47,-1.4,14673128),li(2.02,2.05,1.6,0,1.4,0,12728862,18)]);function dy(){let s=[li(1.45,1.55,2.7,0,3.6,0,gc,16),Ln(new fs(1.75,1.1,16).translate(0,5.5,0),Hs)];for(let e of[2.6,3.4,4.2])s.push(Ln(new qe(1.54,.04,4,18).rotateX(Math.PI/2).translate(0,e,0),Pn));let t=[[1,1],[1,-1],[-1,-1],[-1,1]];return t.forEach(([e,n],i)=>{let[r,o]=t[(i+1)%4];s.push(Yi([e,0,n],[e*.95,2.3,n*.95],.14,Pn),Yi([e,.2,n],[r,2.1,o],.06,Pn))}),bn(s)}var py=()=>bn([ye(1.5,1,1.1,0,.6,0,10134184),li(.42,.42,.08,0,1.13,0,Pn,14),ye(.75,.03,.09,0,1.18,0,Kn),ye(.75,.03,.09,0,1.18,0,Kn,Math.PI/2),...[-3,-2,-1,0,1,2,3].map(s=>ye(1.3,.04,.03,0,.6+s*.11,.56,Pn))]),my=()=>bn([li(.05,.09,7,0,3.5,0,Kn,6),...[2.2,3.6,5].map((s,t)=>ye(1.7-t*.4,.05,.05,0,s+1,0,Kn,t)),Ln(new In(.55,14,6,0,6.2832,0,1.1).rotateX(1.9).translate(0,1.7,.3),14672870)]),gy=()=>{let s=[ye(2.1,.14,1.15,0,0,.57,9277588),ye(2,.05,1.05,0,.09,.57,Hs),ye(2.1,.06,.06,0,1,1.12,Pn)];for(let t of[-1,1])s.push(ye(.06,.06,1.1,t*1.02,1,.57,Pn));for(let t=0;t<9;t++)s.push(ye(.03,.95,.03,-1+t*.25,.5,1.12,Pn));return bn(s)};function xy(){let s=[];for(let e=0;e<9;e++){let n=-2.4+(e+.5)*.5333333333333333,i=e%2?16777215:15790320;s.push(ye(4.8/9,.05,1.5,n,0,.7,e%2?16777215:7368816,0,.42),ye(4.8/9,.26,.03,n,-.42,1.38,i===16777215?16777215:7368816))}return bn(s)}var vy=()=>bn([li(.07,.1,5.4,0,2.7,0,Pn,8),Yi([0,5.2,0],[0,5.5,3.4],.09,Pn),ye(.34,1.02,.26,0,5.05,3.3,1382427),ye(.32,.95,.24,.16,2.7,0,1382427)]),yy=()=>{let s=[];for(let t=0;t<4;t++)s.push(ye(1.7,.04,.1,0,.45,-.18+t*.13,gc));for(let t=0;t<3;t++)s.push(ye(1.7,.1,.04,0,.62+t*.14,.3+t*.03,gc));for(let t of[-1,1])s.push(ye(.06,.45,.5,t*.7,.22,0,Pn),ye(.06,.55,.05,t*.7,.68,.36,Pn));return s.push(ye(1.6,.05,.4,0,.5,0,Hs)),bn(s)},_y=()=>bn([li(.12,.15,.6,0,.3,0,11740956),Ln(new In(.13,10,6).translate(0,.62,0),11740956),Ln(new jt(.06,.06,.42,8).rotateZ(Math.PI/2).translate(0,.42,0),14209732),li(.12,.13,.06,0,.75,0,Hs)]);function My(){let s=[[-2.15,.62,.8],[-2.05,.92,.84],[-1.45,1,.88],[-.95,1.42,.72],[.15,1.46,.72],[.85,1.02,.87],[1.8,.9,.86],[2.15,.62,.78]],t=[],e=[],n=[.9,.9,.9],i=[.86,.9,.95],r=[.03,.04,.05],o=(h,u,f,d)=>{t.push(...h,...u,...f),e.push(...d,...d,...d)},a=(h,u,f,d,p)=>{o(h,u,f,p),o(h,f,d,p)};for(let h=0;h<s.length-1;h++){let[u,f,d]=s[h],[p,v,m]=s[h+1],x=Math.min(f,.95),y=Math.min(v,.95);a([-d,f,u],[-m,v,p],[m,v,p],[d,f,u],i);for(let _ of[-1,1]){let M=(b,E,S,A,T)=>_>0?a(b,E,S,A,T):a(b,A,S,E,T);M([_*.88,.25,u],[_*.9,x,u],[_*.9,y,p],[_*.88,.25,p],n),(f>.95||v>.95)&&M([_*.9,x,u],[_*d,f,u],[_*m,v,p],[_*.9,y,p],r)}}a([-.88,.25,2.15],[.88,.25,2.15],[.78,.62,2.15],[-.78,.62,2.15],n),a([.88,.25,-2.15],[-.88,.25,-2.15],[-.8,.62,-2.15],[.8,.62,-2.15],n);let c=new re;c.setAttribute("position",new Vt(t,3)),c.setAttribute("color",new Vt(e,3)),c.computeVertexNormals();let l=[];for(let h of[1.35,-1.35])for(let u of[-1,1])l.push(Ln(new jt(.33,.33,.22,14).rotateZ(Math.PI/2).translate(u*.82,.33,h),1052947),Ln(new jt(.2,.2,.235,10).rotateZ(Math.PI/2).translate(u*.82,.33,h),10133670));return bn([c,...l])}var wy=()=>{let s=[];for(let e=0;e<40;e++)s.push(ye(1.9,.07,.3,Math.sin(e*7)*.03,.62,e*14/40,e%3?gc:5914154));for(let e=0;e<5;e++)for(let n of[-1,1])s.push(li(.11,.13,2.4,n*.95,.1,e*3.3,4863012,7),li(.13,.13,.06,n*.95,1.33,e*3.3,Hs,7));return s.push(ye(.5,.05,14,-.6,.67,14/2-.2,Hs)),bn(s)};function by(){let s=[],t=[];for(let r=0;r<=16;r++){let o=r/16,a=Math.pow(Math.sin(Math.PI*Math.min(1,.1+o*.9)),.6);for(let c=0;c<=10;c++){let l=Math.PI*(c/10);s.push(Math.cos(l)*.75*a,Math.sin(l)*.55*(.6+.4*a)+c%2*.02,(o-.5)*3.8)}}for(let r=0;r<16;r++)for(let o=0;o<10;o++){let a=r*11+o;t.push(a,a+1,a+10+1,a+1,a+10+2,a+10+1)}let i=new re;return i.setAttribute("position",new Vt(s,3)),i.setIndex(t),i.computeVertexNormals(),bn([Ln(i,11028526),ye(.08,.1,3.7,0,.56,0,15328472)])}var Ey=()=>{let s=[];for(let t=0;t<12;t++)for(let e of[-1,1])s.push(ye(.2,2,.06,-1.1+t*.2,1.2,e*1.1,t%2?16777215:14869218),ye(.06,2,.2,e*1.2,1.2,-1.1+t*.2,t%2?16777215:14869218));for(let t of[-1,1])s.push(ye(1.55,.09,2.7,t*.66,2.5,0,Hs,0,0,-t*.45),ye(.14,.14,3,t*.9,.09,0,Pn));return s.push(li(.08,.08,1.2,.7,2.9,.5,Pn,8),ye(.75,1.6,.05,0,1.05,1.15,3811872),ye(.5,.4,.05,0,1.45,1.18,16767392)),bn(s)};function Sy(){let s=document.createElement("canvas");s.width=256,s.height=128;let t=s.getContext("2d");t.fillStyle="#c4270f",t.fillRect(0,0,256,128),t.fillStyle="#f4f4f0";for(let n=0;n<3;n++){let i=20+n*76;t.beginPath(),t.moveTo(i,10),t.lineTo(i+30,10),t.lineTo(i+66,64),t.lineTo(i+30,118),t.lineTo(i,118),t.lineTo(i+36,64),t.fill()}let e=new gn(s);return e.colorSpace=Se,e.anisotropy=4,e}var xc=class{constructor(t,e,n){let i=this.mat=ri({vertexColors:!0,roughness:.78,side:me}),r=$e(77),o=new Ht,a=new Te,c=new U(0,1,0),l=new Pt,h=0,u=(w,R,D=!0,N=i)=>{if(!R.length)return null;let k=new we(w,N,R.length);return R.forEach((V,O)=>{k.setMatrixAt(O,o.compose(new U(V[0],V[1],V[2]),a.setFromAxisAngle(c,V[3]||0),new U().setScalar(V[4]||1))),V[5]!==void 0&&k.setColorAt(O,l.set(V[5]))}),k.castShadow=D,k.receiveShadow=!0,k.computeBoundingSphere(),t.add(k),h+=w.attributes.position.count/3*R.length,k};u(ly(),e.pylons.map(w=>[w.x,w.y,w.z,w.yaw]));let f=[];for(let w=0;w<e.pylons.length-1;w++){let R=e.pylons[w],D=e.pylons[w+1],N=Math.hypot(R.x-D.x,R.z-D.z);if(!(N>190))for(let[k,V]of hy){let O=[R.x+Math.cos(R.yaw)*k,R.y+V,R.z-Math.sin(R.yaw)*k],tt=[D.x+Math.cos(D.yaw)*k,D.y+V,D.z-Math.sin(D.yaw)*k],G=O;for(let ut=1;ut<=14;ut++){let et=ut/14,X=[st(O[0],tt[0],et),st(O[1],tt[1],et)-4*et*(1-et)*N*.028,st(O[2],tt[2],et)];f.push(...G,...X),G=X}}}let d=new re;d.setAttribute("position",new Vt(f,3)),t.add(new Da(d,new lo({color:1777444}))),this.turbines=e.turbines,u(fy(),this.turbines.map(w=>[w.x,w.y,w.z,w.yaw])),this.blades=new we(uy(),i,this.turbines.length),this.blades.frustumCulled=!1,t.add(this.blades),u(wy(),e.jetties.map(w=>[w.x,0,w.z,w.yaw])),u(by(),e.jetties.map(w=>[w.x+Math.cos(w.yaw)*2.6+Math.sin(w.yaw)*5,.02,w.z-Math.sin(w.yaw)*2.6+Math.cos(w.yaw)*5,w.yaw+.3])),u(Ey(),e.huts.map((w,R)=>[w.x,0,w.z,w.yaw,1,[12075306,3104646,4156234,13081146][R%4]]));let p=new Ce(1.7,.85).translate(0,1.5,0);this.signs=[u(p,e.signs.map(w=>[w.x,w.y,w.z,w.yaw]),!1,ri({map:Sy(),roughness:.5})),u(bn([ye(1.74,.89,.04,0,1.5,-.04,5988711),ye(.07,1.9,.05,-.6,.6,-.08,Kn),ye(.07,1.9,.05,.6,.6,-.08,Kn)]),e.signs.map(w=>[w.x,w.y,w.z,w.yaw]),!1)];let v=[],m=[],x=[],y=[],_=[],M=[13121309,2845261,2774934,14129700];for(let w of e.boxes){if(!w.solid)continue;let R=w.x1-w.x0,D=w.z1-w.z0,N=w.y+w.h,k=r();k<.3?v.push([w.x1-3,N,w.z1-3,r()]):k<.55&&x.push([w.x1-1.5,N,w.z1-1.5,r()*6]);let V=1+Math.floor(r()*3);for(let et=0;et<V;et++)m.push([w.x1-2,N,w.z0+2+et*2.2,Math.PI/2]);let O=w.seed*7.13%1,tt=w.seed*3.77%1,G=(w.x0+w.x1)/2,ut=(w.z0+w.z1)/2;for(let[et,X,lt,Tt,K]of[[R,D,0,0,1],[R,D,Math.PI,0,-1],[D,R,Math.PI/2,1,0],[D,R,-Math.PI/2,-1,0]]){let ht=G+Tt*(R/2+6),bt=ut+K*(D/2+6);if(e.inBuilding(ht,bt,0))continue;let Mt=(Bt,Gt,Ut)=>[G+Tt*(R/2+Ut)+(Tt?0:Bt),Gt,ut+K*(D/2+Ut)+(Tt?Bt:0),lt];if(O<.5&&w.h>11){let Bt=Math.max(1,Math.floor(et/(2.4+tt*1.8))),Gt=et/Bt;for(let Ut=1;Ut<Math.min(7,(w.h-5.6)/3.3-.2);Ut++)for(let Kt=1;Kt<Bt-1;Kt+=3)r()<.55*n&&y.push([...Mt(-et/2+(Kt+.5)*Gt,w.y+4.2+Ut*3.3+.5,0),Math.min(1,Gt/2.2)])}if(w.h>7){let Bt=Math.ceil(-et/12),Gt=Math.floor(et/12);for(let Ut=Bt;Ut<Gt;Ut++)r()<.45&&_.push([...Mt(Ut*6+3,w.y+3.15,0),1,M[Math.floor(r()*4)]])}}}u(dy(),v),u(py(),m,!1),u(my(),x,!1),u(gy(),y,!1),u(xy(),_,!1);let b=zt.h,E=[],S=[],A=[];for(let w=0;w<=zt.nx;w++)for(let R=0;R<=zt.nz;R++){let D=zt.gx+w*zt.pitch,N=zt.gz+R*zt.pitch;E.push([D+8.9,b,N+9,-Math.PI/2],[D-8.9,b,N-9,Math.PI/2]),w<zt.nx&&(S.push([D+32,b,N+9.9,0],[D+56,b,N-9.9,Math.PI]),A.push([D+14,b,N+8.7,r()*6]))}this.tl=E,this.be=S,this.hy=A,this.lights=u(vy(),E),this.benches=u(yy(),S,!1),this.hydrants=u(_y(),A,!1),u(My(),e.parked.map((w,R)=>[w.x,b,w.z,w.yaw,1,[9183002,2637918,3817285,10133670,3232831][R%5]]));let T=new we(new In(.1,8,6),new ge({color:16777215}),E.length*3);this.bulb=T,E.forEach((w,R)=>{let D=Math.sin(w[3]),N=Math.cos(w[3]);for(let k=0;k<3;k++)T.setMatrixAt(R*3+k,o.makeTranslation(w[0]+D*3.44,b+5.36-k*.31,w[2]+N*3.44))}),T.computeBoundingSphere(),t.add(T),this.phase=-1,this.M=o,this.tris=h,this.counts={pylons:e.pylons.length,balconies:y.length,awnings:_.length,parked:e.parked.length,huts:e.huts.length,jetties:e.jetties.length,signs:e.signs.length}}update(t){let e=new Ge(0,0,0,"YXZ"),n=new Te,i=new U(1,1,1),r=new U;this.turbines.forEach((h,u)=>{this.blades.setMatrixAt(u,this.M.compose(r.set(h.x+Math.sin(h.yaw)*2.8,h.y+47,h.z+Math.cos(h.yaw)*2.8),n.setFromEuler(e.set(0,h.yaw,t*.9+u)),i))}),this.blades.instanceMatrix.needsUpdate=!0;let o=Math.floor(t/1.5)%8;if(o===this.phase)return;this.phase=o;let a=new Pt,c=[[7,.5,.3],[6,3.6,.3],[.4,6,1.8]],l=[[.12,.02,.02],[.12,.08,.02],[.02,.12,.05]];for(let h=0;h<this.bulb.count;h++){let u=h%3,f=(o+(h/6|0)*3)%8,d=f<4?0:f<7?2:1;this.bulb.setColorAt(h,a.setRGB(...(d===u?c:l)[u]))}this.bulb.instanceColor.needsUpdate=!0}};var vc=class{constructor(t,e,n,i,r){this.r=t,this.scene=e,this.U=n,this.rate=r,this.on=!0,this.face=0,this.credit=0,this.full=!0,this.rt=new _r(i,{type:ke,generateMipmaps:!0,minFilter:on}),this.none=new _r(4),this.cc=new co(.4,2600,this.rt),this.cc.coordinateSystem=t.coordinateSystem,this.cc.updateCoordinateSystem(),n.tDyn.value=this.rt.texture}update(t,e,n,i,r){let o=this.U;if(o.uDyn.value=this.on?1:0,!this.on){this.full=!0;return}this.credit+=this.rate;let a=this.full?6:Math.floor(this.credit);if(this.credit%=1,!a)return;this.full=!1;let c=o.uRefl.value,l=this.r.getRenderTarget(),h=i.map(f=>f.visible),u=r.map(f=>f.count);for(i.forEach(f=>{f.visible=!1}),r.forEach(f=>{f.count=Math.min(f.count,160)}),o.uRefl.value=0,o.tDyn.value=this.none.texture,o.uDyn.value=0,this.cc.position.set(t,e,n),this.cc.updateMatrixWorld(!0);a--;){let f=this.face;this.face=(f+1)%6,this.rt.texture.generateMipmaps=a===0,this.r.setRenderTarget(this.rt,f),this.r.clear(),this.r.render(this.scene,this.cc.children[f])}i.forEach((f,d)=>{f.visible=h[d]}),r.forEach((f,d)=>{f.count=u[d]}),o.uRefl.value=c,this.r.setRenderTarget(l),o.tDyn.value=this.rt.texture,o.uDyn.value=1}};var Jn={dawn:{name:"Golden dawn",az:-2.2,el:.2,sun:[1,.66,.36],sunI:4.6,zen:[.13,.27,.56],hor:[.86,.6,.46],fog:[.62,.55,.58],fogD:55e-5,env:.8,exp:.95,cloud:.55,night:0,vol:1,grade:{lift:[.006,.012,.03],gamma:[1,1,.98],gain:[1.08,1,.92],sat:1.12,con:1.08}},noon:{name:"Clear noon",bright:.62,az:-.9,el:.55,sun:[1,.94,.84],sunI:4.2,zen:[.09,.24,.62],hor:[.62,.76,.92],fog:[.6,.73,.87],fogD:4e-4,env:.8,exp:.78,cloud:.42,night:0,vol:.45,grade:{lift:[0,.004,.012],gamma:[1,1,1.02],gain:[1.02,1,1],sat:1.14,con:1.1}},dusk:{name:"Crimson dusk",bright:.42,az:2.5,el:.13,sun:[1,.42,.2],sunI:4.4,zen:[.1,.13,.36],hor:[.95,.42,.32],fog:[.5,.34,.42],fogD:7e-4,env:.75,exp:1.1,cloud:.62,night:.12,vol:1.2,grade:{lift:[.012,.006,.035],gamma:[1,.98,1.02],gain:[1.08,.97,.96],sat:1.15,con:1.08}},night:{name:"Polar night",az:.8,el:.5,sun:[.55,.7,1],sunI:.75,zen:[.006,.014,.04],hor:[.03,.07,.12],fog:[.028,.055,.09],fogD:7e-4,env:1,exp:1.75,cloud:.25,night:1,vol:.5,grade:{lift:[0,.008,.022],gamma:[.98,1,1.04],gain:[.96,1,1.08],sat:1.1,con:1.06}}},Ty="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",Ay=`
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
}`,yc=class{constructor(t,e){this.r=t,this.scene=e,this.rt=new Je(2048,1024,{type:ke,depthBuffer:!1,wrapS:mn,generateMipmaps:!1}),this.rt.texture.mapping=ro,this.pm=new us(t);let n=()=>({value:new U});this.mat=new We({vertexShader:Ty,fragmentShader:Ay,depthTest:!1,uniforms:{zen:n(),hor:n(),sunC:n(),sunD:n(),fogC:n(),cloud:{value:0},night:{value:0},hdr:{value:0},hRot:{value:0},hGain:{value:1},tH:{value:null}}}),this.fs=new Wt(new Ce(2,2),this.mat),this.fs.frustumCulled=!1,this.cam=new mi,this.dome=new Wt(new In(1,48,24),new We({side:an,depthWrite:!1,fog:!1,uniforms:{t:{value:this.rt.texture},sunD:this.mat.uniforms.sunD,sunC:this.mat.uniforms.sunC,night:this.mat.uniforms.night,time:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( viewMatrix ) * position * 100., 1. ); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 sunD, sunC; uniform float night, time;
        float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
        void main(){ vec3 n = normalize( d ); vec2 u = vec2( atan( n.z, n.x ) * .15915494 + .5, asin( n.y ) * .31830989 + .5 );
          vec3 c = textureLod( t, u, 0. ).rgb; float mu = dot( n, sunD );
          c += sunC * smoothstep( .99985, .99993, mu ) * mix( 40., 5., night ) * smoothstep( -.01, .02, n.y );
          if( night > .5 && n.y > .02 ){ vec3 q = n * 190., i = floor( q ); float s = h( i );
            c += step( .9965, s ) * smoothstep( .45, .0, length( fract( q ) - .5 ) ) * ( .5 + .5 * sin( time * 2. + s * 9000. ) ) * ( .6 + 1.6 * h( i + 3. ) ) * smoothstep( .02, .2, n.y ); }
          gl_FragColor = vec4( c, 1. ); }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=50,e.add(this.dome)}set(t,e){let n=this.mat.uniforms;if(n.hdr.value=e?1:0,e){t.el=Math.max(.12,Math.min(.75,e.el)),n.tH.value=e.tex,n.hRot.value=(e.phi-(Math.PI/2-t.az))/(Math.PI*2);let o=n.hGain.value=t.bright/e.mean;t.fog=e.horizon.map(a=>Math.min(1,a*o*.9))}let i=Math.cos(t.el);n.sunD.value.set(Math.sin(t.az)*i,Math.sin(t.el),Math.cos(t.az)*i),n.zen.value.fromArray(t.zen),n.hor.value.fromArray(t.hor),n.sunC.value.fromArray(t.sun),n.fogC.value.fromArray(t.fog),n.cloud.value=t.cloud,n.night.value=t.night;let r=this.r.getRenderTarget();return this.r.setRenderTarget(this.rt),this.r.render(this.fs,this.cam),this.r.setRenderTarget(r),this.env&&this.env.dispose(),this.env=this.pm.fromEquirectangular(this.rt.texture),this.scene.environment=this.env.texture,this.scene.environmentIntensity=t.env,n.sunD.value}};var _c=class{constructor(t,e){let n=new Float32Array(e*3),i=new Float32Array(e);for(let o=0;o<e*3;o++)n[o]=Math.random();for(let o=0;o<e;o++)i[o]=Math.random();let r=new re;r.setAttribute("position",new Qt(n,3)),r.setAttribute("s",new Qt(i,1)),this.m=new We({transparent:!0,depthWrite:!1,uniforms:{uTime:hn.uTime,c:{value:new U},col:hn.uSnowLit,h:{value:500},vel:{value:new U}},vertexShader:`uniform float uTime, h; uniform vec3 c, vel; attribute float s; varying float a;
        void main(){ vec3 B = vec3( 46., 26., 46. ); vec3 w = position * B + vec3( 1.6, -2.4 - s * 1.6, .9 ) * uTime + vec3( sin( uTime * .9 + s * 40. ), 0., cos( uTime * .7 + s * 60. ) ) * .5;
          vec3 q = mod( w - c + B * .5, B ) - B * .5 + c; vec4 m = viewMatrix * vec4( q, 1. ); gl_Position = projectionMatrix * m;
          float d = - m.z; a = smoothstep( 23., 12., d ) * smoothstep( .8, 2.5, d ) * .75; gl_PointSize = clamp( h * ( .018 + s * .03 ) / d, 1., 14. ); }`,fragmentShader:"uniform vec3 col; varying float a; void main(){ float r = length( gl_PointCoord - .5 ); gl_FragColor = vec4( col, a * smoothstep( .5, .12, r ) ); }"}),this.o=new ho(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=60,t.add(this.o)}},gs=class{constructor(t,e,n=420){this.max=n,this.i=0,this.p=new Float32Array(n*3),this.d=new Float32Array(n*3),this.v=new Float32Array(n*3),this.life=new Float32Array(n),this.ttl=new Float32Array(n).fill(1),this.sz=new Float32Array(n),this.al=new Float32Array(n);let i=new re;i.setAttribute("position",new Qt(this.p,3)),i.setAttribute("d",new Qt(this.d,3)),this.m=new We({transparent:!0,depthWrite:!1,uniforms:{t:{value:e},col:hn.uSnowLit,h:{value:500}},vertexShader:"attribute vec3 d; uniform float h; varying float a, r; void main(){ vec4 m = viewMatrix * vec4( position, 1. ); gl_Position = projectionMatrix * m; a = d.y * smoothstep( .6, 2.5, - m.z ); r = d.z; gl_PointSize = d.y <= 0. ? 0. : min( h * d.x / max( - m.z, .5 ), 260. ); }",fragmentShader:"uniform sampler2D t; uniform vec3 col; varying float a, r; void main(){ vec2 p = gl_PointCoord - .5; float c = cos( r ), s = sin( r ); float k = texture2D( t, vec2( c*p.x - s*p.y, s*p.x + c*p.y ) + .5 ).a; gl_FragColor = vec4( col, k * a ); }"}),this.o=new ho(i,this.m),this.o.frustumCulled=!1,this.o.renderOrder=61,t.add(this.o)}emit(t,e,n,i,r,o,a,c,l){let h=this.i=(this.i+1)%this.max,u=h*3;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.v[u]=i,this.v[u+1]=r,this.v[u+2]=o,this.life[h]=this.ttl[h]=l,this.sz[h]=a,this.al[h]=c,this.d[u+2]=Math.random()*6.28}update(t){let e=Math.exp(-1.6*t);for(let n=0;n<this.max;n++){let i=n*3;if(this.life[n]<=0){this.d[i+1]=0;continue}this.life[n]-=t;let r=1-this.life[n]/this.ttl[n];this.v[i]*=e,this.v[i+2]*=e,this.v[i+1]-=(this.g??3.2)*t,this.p[i]+=this.v[i]*t,this.p[i+1]+=this.v[i+1]*t,this.p[i+2]+=this.v[i+2]*t,this.d[i]=this.sz[n]*(.4+r*1.9),this.d[i+1]=this.al[n]*(1-r)*Math.min(1,r*12)}this.o.geometry.attributes.position.needsUpdate=this.o.geometry.attributes.d.needsUpdate=!0}},Mc=class{constructor(t,e=2600){this.n=e,this.i=0,this.last=[];let n=new re,i=[];for(let o=0;o<e;o++){let a=o*4;i.push(a,a+2,a+1,a+1,a+2,a+3)}let r=o=>{let a=new Qt(new Float32Array(e*4*o),o);return a.setUsage(Qa),a};this.p=r(3),this.d=r(4),n.setAttribute("position",this.p),n.setAttribute("d",this.d),n.setIndex(new Qt(new Uint32Array(i),1)),this.o=new Wt(n,new We({transparent:!0,depthWrite:!1,side:me,blending:ls,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec4 d; varying vec4 v; varying float z; void main(){ v = d; vec4 m = viewMatrix * vec4( position, 1. ); z = - m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 v; varying float z; // v: across -1..1, distance along, darkness, surface
        float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.99, 78.23 ) ) ) * 43758.55 ); }
        float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
        void main(){ float a = abs( v.x ), edge = smoothstep( 1., .72, a ), k; vec3 t;
          if( v.w < .5 ){ float rib = .55 + .45 * smoothstep( .15, .45, abs( fract( v.x * 2.5 ) - .5 ) * 2. ); k = edge * rib * ( .55 + .6 * n( vec2( v.x * 9., v.y * 2.2 ) ) ) * ( .7 + .3 * n( vec2( v.x * 30., v.y * 14. ) ) ); t = vec3( 1., .98, .95 ); }
          else if( v.w < 1.5 ){ float tr = .75 + .25 * step( .5, fract( v.y * 7. + a * 1.4 ) ); k = edge * tr * ( .8 + .3 * n( vec2( v.x * 5., v.y * 3. ) ) ) + .35 * smoothstep( .7, .85, a ) * smoothstep( 1., .9, a ); t = vec3( 1., .86, .66 ); }
          else { k = edge * smoothstep( .35, .8, n( vec2( v.x * 16., v.y * .8 ) ) ); t = vec3( .9, .75, .6 ); }
          k *= v.z * smoothstep( 170., 60., z ); gl_FragColor = vec4( 1. - clamp( k, 0., .93 ) * t, 1. ); }`})),this.o.frustumCulled=!1,this.o.renderOrder=55,t.add(this.o)}add(t,e,n,i,r,o,a,c,l=1,h=.13){let u=this.last[t];if(!c){this.last[t]=null;return}if(u&&Math.hypot(e-u.x,i-u.z)<.4)return;let f={x:e,y:n+.03,z:i,lx:r*h,lz:o*h,dark:a,s:(u?u.s:0)+(u?Math.hypot(e-u.x,i-u.z):0),surf:l};if(u&&Math.hypot(e-u.x,i-u.z)<6){let d=this.i*4,p=this.p,v=this.d;this.i=(this.i+1)%this.n,p.setXYZ(d,u.x-u.lx,u.y,u.z-u.lz),p.setXYZ(d+1,u.x+u.lx,u.y,u.z+u.lz),p.setXYZ(d+2,e-f.lx,f.y,i-f.lz),p.setXYZ(d+3,e+f.lx,f.y,i+f.lz),v.setXYZW(d,-1,u.s,u.dark,l),v.setXYZW(d+1,1,u.s,u.dark,l),v.setXYZW(d+2,-1,f.s,a,l),v.setXYZW(d+3,1,f.s,a,l),p.addUpdateRange(d*3,12),v.addUpdateRange(d*4,16),p.needsUpdate=v.needsUpdate=!0}this.last[t]=f}clear(){this.last=[]}};var Ry="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }",Dr=(s,t,e={})=>new We({vertexShader:Ry,fragmentShader:s,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,blending:fi}),ee=s=>({value:s}),wc=class{constructor(t,e){this.r=t,this.on={ao:1,vol:1,blur:1,bloom:1,grade:1},this.scene=new gi,this.cam=new mi,this.quad=new Wt(new Ce(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.prev=new Ht,this.vp=new Ht,this.first=!0,this.fx=Dr(`#include <packing>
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
      }`,{tD:ee(null),tS:ee(null),iVP:ee(new Ht),sM:ee(new Ht),cam:ee(new U),sunD:ee(new U),lp:ee(new U),ld:ee(new U),P:ee(new Me),px:ee(new gt),time:ee(0),uAO:ee(1),uVol:ee(1),lampI:ee(0),hasS:ee(0)},{AO_N:e.ao,VOL_N:e.vol}),this.blur=Dr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec4 c = texture2D( t, vUv ); vec3 s = c.rgb; float w = 1.;
      for( int y = -2; y <= 1; y ++ ) for( int x = -2; x <= 1; x ++ ){ vec4 k = texture2D( t, vUv + ( vec2( float( x ), float( y ) ) + .5 ) * px * 1.5 ); float g = max( 0., 1. - abs( k.a - c.a ) / ( c.a * .06 + .12 ) ); s += k.rgb * g; w += g; }
      gl_FragColor = vec4( s / w, c.a ); }`,{t:ee(null),px:ee(new gt)}),this.down=Dr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3( 0. ); for( int i = 0; i < 4; i ++ ){ vec2 o = vec2( i == 0 || i == 2 ? -1. : 1., i < 2 ? -1. : 1. ); c += min( texture2D( t, vUv + o * px ).rgb, vec3( 24. ) ); } c *= .25;
      float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * ( th > 0. ? smoothstep( th, th * 2.4, l ) : 1. ), 1. ); }`,{t:ee(null),px:ee(new gt),th:ee(0)}),this.up=Dr("varying vec2 vUv; uniform sampler2D t, t2; uniform vec2 px; void main(){ vec3 c = texture2D( t2, vUv ).rgb, s = vec3( 0. ); for( int y = -1; y <= 1; y ++ ) for( int x = -1; x <= 1; x ++ ) s += texture2D( t, vUv + vec2( float( x ), float( y ) ) * px ).rgb; gl_FragColor = vec4( c * .55 + s / 9. * .75, 1. ); }",{t:ee(null),t2:ee(null),px:ee(new gt)}),this.comp=Dr(`varying vec2 vUv; uniform sampler2D tC, tF, tB, tD; uniform mat4 iVP, pVP; uniform vec3 sunC, lift, gam, gain; uniform float ex, sat, con, uBlur, uGrade, vol, str, bl, hurt; uniform vec2 res;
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
      }`,{tC:ee(null),tF:ee(null),tB:ee(null),tD:ee(null),iVP:ee(new Ht),pVP:ee(new Ht),sunC:ee(new U),lift:ee(new U),gam:ee(new U(1,1,1)),gain:ee(new U(1,1,1)),ex:ee(1),sat:ee(1),con:ee(1),uBlur:ee(1),uGrade:ee(1),vol:ee(1),str:ee(1),bl:ee(.09),hurt:ee(0),res:ee(new gt)},{MB_N:e.mb}),this.aa=Dr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; float L( vec3 c ){ return dot( c, vec3( .299, .587, .114 ) ); }
      void main(){ vec3 m = texture2D( t, vUv ).rgb; vec3 a = texture2D( t, vUv + vec2( -.5, -.5 ) * px ).rgb, b = texture2D( t, vUv + vec2( .5, -.5 ) * px ).rgb, c = texture2D( t, vUv + vec2( -.5, .5 ) * px ).rgb, d = texture2D( t, vUv + vec2( .5, .5 ) * px ).rgb;
        float lm = L( m ), la = L( a ), lb = L( b ), lc = L( c ), ld = L( d ), lo = min( lm, min( min( la, lb ), min( lc, ld ) ) ), hi = max( lm, max( max( la, lb ), max( lc, ld ) ) );
        vec2 g = vec2( - ( ( la + lb ) - ( lc + ld ) ), ( la + lc ) - ( lb + ld ) ); float r = max( ( la + lb + lc + ld ) * .03, .008 ); g = clamp( g / ( min( abs( g.x ), abs( g.y ) ) + r ), -7., 7. ) * px;
        vec3 A = .5 * ( texture2D( t, vUv - g / 6. ).rgb + texture2D( t, vUv + g / 6. ).rgb ), B = A * .5 + .25 * ( texture2D( t, vUv - g * .5 ).rgb + texture2D( t, vUv + g * .5 ).rgb ); float lB = L( B );
        vec3 o = lB < lo || lB > hi ? A : B; if( hi - lo < .04 ) o = m + ( m - ( a + b + c + d ) * .25 ) * .5; gl_FragColor = vec4( o, 1. ); }`,{t:ee(null),px:ee(new gt)})}resize(t,e,n){t=Math.max(16,t|0),e=Math.max(16,e|0),this.w=t,this.h=e;for(let o of["main","f1","f2","ldr","b0","b1","b2","b3","u2","u1","u0"])this[o]&&this[o].dispose();let i=(o,a,c={})=>new Je(Math.max(2,o|0),Math.max(2,a|0),{type:ke,depthBuffer:!1,...c}),r=new wr(t,e,Vi);this.main=i(t,e,{depthBuffer:!0,depthTexture:r,samples:n}),this.f1=i(t/2,e/2),this.f2=i(t/2,e/2),this.ldr=i(t,e,{type:ii}),this.b0=i(t/4,e/4),this.b1=i(t/8,e/8),this.b2=i(t/16,e/16),this.b3=i(t/32,e/32),this.u2=i(t/16,e/16),this.u1=i(t/8,e/8),this.u0=i(t/4,e/4),this.first=!0}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n,i){let r=this.fx.uniforms,o=this.comp.uniforms,a=this.on,c=t.projectionMatrix.elements;this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.first&&(this.prev.copy(this.vp),this.first=!1),r.iVP.value.copy(this.vp).invert(),r.tD.value=this.main.depthTexture,r.cam.value.copy(t.position),r.sunD.value.copy(i.sunD),r.P.value.set(t.near,t.far,1/c[0],1/c[5]),r.px.value.set(2/this.w,2/this.h),r.time.value=i.time,r.uAO.value=a.ao,r.uVol.value=a.vol;let l=e.shadow.map;if(r.hasS.value=l&&e.castShadow?1:0,l&&(r.tS.value=l.texture),r.sM.value.copy(e.shadow.matrix),r.lampI.value=i.lampI,r.lp.value.copy(i.lp),r.ld.value.copy(i.ld),this.pass(this.fx,this.f1),this.blur.uniforms.t.value=this.f1.texture,this.blur.uniforms.px.value.set(2/this.w,2/this.h),this.pass(this.blur,this.f2),a.bloom){let h=(f,d,p,v)=>{let m=this.down.uniforms;m.t.value=f.texture,m.px.value.set(1/f.width,1/f.height),m.th.value=v,this.pass(this.down,d)};h(this.main,this.b0,0,1.1/n.exp),h(this.b0,this.b1),h(this.b1,this.b2),h(this.b2,this.b3);let u=(f,d,p)=>{let v=this.up.uniforms;v.t.value=f.texture,v.t2.value=d.texture,v.px.value.set(1/f.width,1/f.height),this.pass(this.up,p)};u(this.b3,this.b2,this.u2),u(this.u2,this.b1,this.u1),u(this.u1,this.b0,this.u0)}o.tC.value=this.main.texture,o.tF.value=this.f2.texture,o.tB.value=this.u0.texture,o.tD.value=this.main.depthTexture,o.iVP.value.copy(r.iVP.value),o.pVP.value.copy(this.prev),o.sunC.value.fromArray(n.sun).multiplyScalar(n.sunI),o.vol.value=a.vol?n.vol:0,o.ex.value=n.exp,o.lift.value.fromArray(n.grade.lift),o.gam.value.fromArray(n.grade.gamma),o.gain.value.fromArray(n.grade.gain),o.sat.value=n.grade.sat,o.con.value=n.grade.con,o.uBlur.value=a.blur,o.uGrade.value=a.grade,o.bl.value=a.bloom?.16:0,o.str.value=Math.min(1.6,.017/Math.max(i.dt,.006)),o.hurt.value=i.speed*.5,this.pass(this.comp,this.ldr),this.aa.uniforms.t.value=this.ldr.texture,this.aa.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.aa,null),this.prev.copy(this.vp)}};var Sd=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new Qt(n,3)),s},Ti=(s,t,e,n,i,r=12)=>Sd(new jt(s,t,e,r).translate(0,n,0),i),Cy={lamp:{need:6,slow:.1,h:7,c:[[0,0,0],[0,7,0],[0,7,2.4],[0,3.5,0]],hard:.55,metal:1},light:{need:6,slow:.1,h:5.4,c:[[0,0,0],[0,5.4,0],[0,5,3.4],[0,2.7,.15]],hard:.55,metal:1},sign:{need:3,slow:.04,h:1.95,c:[[-.8,0,0],[.8,0,0],[-.85,1.95,0],[.85,1.95,0]],hard:.3,metal:1},hydrant:{need:4,slow:.07,h:.78,c:[[.13,0,.13],[-.13,0,-.13],[0,.75,0],[.2,.42,0]],hard:.4,metal:1,jet:14},bench:{need:2.5,slow:.06,h:.95,c:[[-.8,0,.25],[.8,0,.25],[-.8,0,-.25],[.8,0,-.25],[-.8,.9,.35],[.8,.9,.35]],hard:.3},bin:{need:1.5,slow:.02,h:1,c:[[.28,0,0],[-.28,0,0],[0,0,.28],[0,0,-.28],[.28,1,0],[-.28,1,0],[0,1,.28],[0,1,-.28]],hard:.12,metal:1},cone:{need:.4,slow:.004,h:.7,c:[[.2,0,.2],[-.2,0,.2],[.2,0,-.2],[-.2,0,-.2],[0,.7,0]],hard:0},pole:{need:.8,slow:.008,h:1.9,c:[[0,0,0],[0,1.9,0]],hard:0},gate:{need:.6,slow:.01,h:1.7,c:[[0,0,0],[0,1.7,0]],hard:0}},$i=()=>new U,Nr=()=>new Ht,en=$i(),Ed=$i(),xs=$i(),Ao=$i(),cu=$i(),lu=new Te,Iy=new U(1,1,1),Ur=Nr(),Py=Nr().makeScale(0,0,0),bc={},Ec=class{constructor(t,e,n,i,r,o){this.w=e,this.fx=o,this.live=[],this.down=new Set,this.gates=r,e.extra=[],e.smash=(m,x,y,_)=>this.smash(m.b,x,y,_);let a=(m,x,y,_)=>{m.b=this.make(x,m.x,m.z,m.y,y,_)};for(let m of e.trees)m.lamp!==void 0?a(m,"lamp",[[n.poles,m.lamp],[n.heads,m.lamp],[n.pools,m.lamp,1]]):m.sign!==void 0&&a(m,"sign",i.signs.map(x=>[x,m.sign]));let c=(m,x,y,_,M,b)=>{let E={x:m,z:x,y,s:1,rot:0,type:9,r:_,q:0};a(E,M,b),e.buckets[Math.floor((m+Dt)/64)+Math.floor((x+Dt)/64)*e.BN].push(e.trees.length),e.trees.push(E)};i.tl.forEach((m,x)=>c(m[0],m[2],m[1],.14,"light",[[i.lights,x],[i.bulb,x*3],[i.bulb,x*3+1],[i.bulb,x*3+2]])),i.hy.forEach((m,x)=>c(m[0],m[2],m[1],.16,"hydrant",[[i.hydrants,x]])),i.be.forEach((m,x)=>c(m[0],m[2],m[1],.55,"bench",[[i.benches,x]]));let l=ri({vertexColors:!0,roughness:.6}),h=(m,x,y,_)=>{let M=new we(m,l,x.length);return x.forEach((b,E)=>M.setMatrixAt(E,Ur.makeRotationY(b[3]||0).setPosition(b[0],b[1],b[2]))),M.castShadow=M.receiveShadow=!0,M.computeBoundingSphere(),t.add(M),x.forEach((b,E)=>c(b[0],b[2],b[1],_,y,[[M,E]])),M};h(de([Ti(.27,.23,.9,.45,3099196),Ti(.3,.3,.06,.9,1780259),Ti(.12,.29,.1,.98,15331317),...[.2,.45,.7].map(m=>Ti(.285,.28,.03,m,1780259))]),i.be.map(m=>[m[0]+1.6,m[1],m[2],0]),"bin",.28);let u=[],f=e.paths.city;for(let m=0;m<f.n;m++)if(Math.abs(f.curv[m])>.02&&m%1===0){let x=f.curv[m]>0?-1:1,y=f.p[m*2]+Math.cos(f.yaw[m])*5.6*x,_=f.p[m*2+1]-Math.sin(f.yaw[m])*5.6*x;!e.inBuilding(y,_,1.5)&&!u.some(M=>Math.hypot(M[0]-y,M[2]-_)<2.6)&&u.push([y,e.ground(y,_,bc).h,_,m])}h(de([Sd(new te(.42,.04,.42).translate(0,.02,0),1710620),Ti(.11,.16,.26,.17,15746831,16),Ti(.075,.11,.16,.38,15922421,16),Ti(.025,.075,.24,.58,15746831,16)]),u,"cone",.18);let d=[],p={};for(let m of["loop","forest","link"]){let x=e.paths[m];for(let y=20;y<x.len-20;y+=30)for(let _ of[-7.2,7.2]){x.at(y,p);let M=p.x+Math.cos(p.yaw)*_,b=p.z-Math.sin(p.yaw)*_,E=e.roadAt(M,b),S=e.tunnel;bi(M,b)<6||!E||E.d<6.7||E.road===0&&E.k>S.a-2&&E.k<S.b+2||e.ground(M,b,bc).surf<2&&d.push([M,bc.h,b,0])}}h(de([Ti(.03,.035,1.3,.65,14832143,6),Ti(.034,.034,.22,1.41,16185594,6),Ti(.026,.03,.38,1.71,14832143,6)]),d,"pole",.05),this.count={cones:u.length,poles:d.length};let v=60;this.sp=new we(new te(.03,.03,.16),new ge({color:new Pt(9,4.2,1)}),v),this.sp.frustumCulled=!1,this.sp.count=0,t.add(this.sp),this.s=[],this.sm=v}make(t,e,n,i,r){let o=Cy[t],a={kind:t,k:o,need:o.need,slow:o.slow,x:e,z:n,y:i,on:!0,base:null,parts:r.map(([c,l,h])=>({m:c,i:l,flat:h,a:Nr()}))};return a.parts.forEach(c=>c.m.getMatrixAt(c.i,c.a)),a.base=Nr().copy(a.parts[0].a),a.inv=Nr().copy(a.base).invert(),a}setGates(t){this.w.extra=[];let e=$i();for(let n=0;n<t;n++){this.gates.getMatrixAt(n,Ur),e.setFromMatrixPosition(Ur);let i=this.make("gate",e.x,e.z,e.y,[[this.gates,n]]);this.w.extra.push({x:e.x,z:e.z,y:e.y,s:1,type:9,r:.13,b:i})}}smash(t,e,n,i){let r=t.k,o=Math.hypot(e.vx,e.vz)||1,a=r.h;t.on=!1,this.down.add(t);let c=e.vx/o,l=e.vz/o,h=Math.min(o,46)*(r.h>4?.62:.95),u=c*.8-n*.35,f=l*.8-i*.35,d=t.body={p:$i(),q:new Te,v:$i(),w:$i(),t:0,still:0,h:a};t.base.decompose(d.p,d.q,en),d.sc=en.clone(),d.p.y+=a/2,d.v.set(u*h,.8+Math.min(4.5,o*(a<1.2?.16:.07)),f*h);let p=Math.min(a>4?3.4:14,o*Math.max(.25,a/2-.45)*3/(a*a+.6));d.w.set(-l*p,(Math.random()-.5)*p*.7,c*p),a<1.2&&d.w.multiplyScalar(-1),d.I=a*a/12+.05,this.live.push(t);for(let y of t.parts)y.flat&&(y.m.setMatrixAt(y.i,Py),y.m.instanceMatrix.needsUpdate=!0);let v=this.fx,m=Math.hypot(t.x-v.eye().x,t.z-v.eye().z),x=J(1-m/90);if(x>0){v.sound.knock(x*J(.25+r.hard+o/60),r.metal),r.metal&&r.hard>.25&&this.spark(t.x,t.y+.5,t.z,e.vx,e.vz,Math.round(6+o*.4));for(let y=0;y<7;y++)v.spray.emit(t.x,t.y+.3,t.z,c*o*.4+(Math.random()-.5)*4,1.5+Math.random()*2,l*o*.4+(Math.random()-.5)*4,.35,.5,.8)}}spark(t,e,n,i,r,o){for(let a=0;a<o&&this.s.length<this.sm;a++)this.s.push([t,e,n,i*.5+(Math.random()-.5)*9,1+Math.random()*6,r*.5+(Math.random()-.5)*9,.3+Math.random()*.6])}step(t,e){let n=t.body,i=t.k,r=n.h/2;n.t+=e,n.v.y-=9.81*e,n.p.addScaledVector(n.v,e);let o=n.w.length();o>1e-4&&n.q.premultiply(lu.setFromAxisAngle(en.copy(n.w).divideScalar(o),o*e)).normalize();let a=0;for(let c of i.c){en.set(c[0],c[1]-r,c[2]).applyQuaternion(n.q);let l=this.w.ground(n.p.x+en.x,n.p.z+en.z,bc).h,h=l+.04-(n.p.y+en.y);if(!(h<=0)&&(a++,n.p.y+=h*.6,xs.copy(n.w).cross(en).add(n.v),xs.y<0)){let u=en.x*en.x+en.z*en.z,f=-(1+(xs.y<-1.2?.28:0))*xs.y/(1+u/n.I);Ao.set(0,f,0);let d=Math.hypot(xs.x,xs.z);if(d>.001){let p=Math.min(.55*f,d/(1+en.y*en.y/n.I))/d;Ao.x=-xs.x*p,Ao.z=-xs.z*p}if(n.v.add(Ao),n.w.addScaledVector(Ed.copy(en).cross(Ao),1/n.I),f>1.6&&i.metal&&n.t>.15&&n.t-(n.clank||0)>.18){n.clank=n.t;let p=this.fx.eye(),v=J(1-Math.hypot(n.p.x-p.x,n.p.z-p.z)/70);v>0&&(this.fx.sound.knock(v*Math.min(.5,f*.08),1),this.spark(n.p.x+en.x,l+.05,n.p.z+en.z,n.v.x,n.v.z,3))}}}return this.w.hit(n.p.x,n.p.z,.25,(c,l,h,u,f)=>{if(c.type!==8)return;let d=l/u,p=h/u,v=n.v.x*d+n.v.z*p;n.p.x+=d*(f-u),n.p.z+=p*(f-u),v<0&&(n.v.x-=d*v*1.4,n.v.z-=p*v*1.4)}),a&&(n.v.multiplyScalar(Math.exp(-.9*e)),n.w.multiplyScalar(Math.exp(-2.2*e))),n.still=a&&n.v.lengthSq()<.12&&n.w.lengthSq()<.16?n.still+e:0,n.still<.35&&n.t<14}draw(t){let e=t.body;cu.set(0,-e.h/2,0).applyQuaternion(e.q).add(e.p),Ur.compose(cu,e.q,e.sc).multiply(t.inv);for(let n of t.parts)n.flat||(n.m.setMatrixAt(n.i,Ly.multiplyMatrices(Ur,n.a)),n.m.instanceMatrix.needsUpdate=!0)}restore(t){t.on=!0,t.body=null,this.down.delete(t);for(let e of t.parts)e.m.setMatrixAt(e.i,e.a),e.m.instanceMatrix.needsUpdate=!0}reset(){for(let t of[...this.down])this.restore(t);this.live.length=0,this.s.length=0,this.sp.count=0}update(t,e,n){if(t){let r=Math.min(6,Math.ceil(t/.017));this.live=this.live.filter(o=>{let a=!0;for(let c=0;c<r&&a;c++)a=this.step(o,t/r);return this.draw(o),a})}if(this.down.size)for(let r of this.down){let o=Math.hypot(r.x-e,r.z-n);if(o>420&&r.kind!=="gate")this.live=this.live.filter(a=>a!==r),this.restore(r);else if(r.k.jet&&t&&r.body&&o<130&&(r.jet=r.body.t<.1?0:(r.jet||0)+t,r.jet<r.k.jet)){let a=J((r.k.jet-r.jet)/2);for(let c=0;c<5;c++)this.fx.spray.emit(r.x+(Math.random()-.5)*.15,r.y+.2,r.z+(Math.random()-.5)*.15,(Math.random()-.5)*1.6,(8+Math.random()*3)*a,(Math.random()-.5)*1.6,.32,.55,1.5)}}let i=0;(this.s.length||this.sp.count)&&(this.s=this.s.filter(r=>(r[6]-=t,r[4]-=12*t,r[0]+=r[3]*t,r[1]+=r[4]*t,r[2]+=r[5]*t,r[6]<=0?!1:(en.set(r[3],r[4],r[5]).normalize(),lu.setFromUnitVectors(Ed.set(0,0,1),en),this.sp.setMatrixAt(i++,Ur.compose(cu.set(r[0],r[1],r[2]),lu,Iy)),!0))),this.sp.count=i,this.sp.instanceMatrix.needsUpdate=!0)}},Ly=Nr();var un=ci.x,fn=ci.z,Xe=68,Ro=s=>Math.atan2(Math.sin(s),Math.cos(s)),Co=U,Dy=(s,t)=>Math.sin(s*.11+1.3)+Math.sin(t*.13)+Math.sin((s+t)*.07+2),hu=class{constructor(){this.arena=!0,this.boxes=[],this.barrels=[],this.ramps=[];let t=(e,n,i,r,o,a)=>this.boxes.push({x0:e-i/2,x1:e+i/2,z0:n-r/2,z1:n+r/2,x:e,z:n,w:i,d:r,h:o,kind:a});t(-27,14,2.5,12.2,2.6,0),t(-21,24,12.2,2.5,2.6,0),t(29,19,12.2,2.5,2.6,0),t(30,-23,2.5,12.2,2.6,0),t(-19,-29,12.2,2.5,2.6,0);for(let[e,n]of[[0,34],[0,-36],[47,0],[-46,-6]])t(e,n,e?1:7,e?7:1,1.05,1);for(let[e,n,i]of[[-8,47,Math.PI/2],[10,-50,-Math.PI/2],[49,24,Math.PI],[-50,-24,0],[-6,0,-Math.PI/2]])this.ramps.push({x:e,z:n,yaw:i,y:0,w:6,L:11,h:1.9});for(let[e,n]of[[-31,21],[-24,29],[36,15],[34,-31],[-13,-26],[4,37],[43,5],[-42,-12],[-4,-39],[22,-42]])this.barrels.push({x:e+un,z:n+fn,live:!0,t:0})}raw(){return 0}ground(t,e,n){t-=un,e-=fn;let i=0,r=Dy(t,e)>1.55?1:0,o=Hn(t+un,e+fn);o>0&&(i=-.27*fe(0,3,o),o>.7&&(r=3));for(let a of this.ramps){let c=t-a.x,l=e-a.z;if(c*c+l*l>60)continue;let h=Math.sin(a.yaw),u=Math.cos(a.yaw),f=c*h+l*u,d=c*u-l*h;Math.abs(d)<a.w/2&&Math.abs(f)<a.L/2&&(i=Math.max(i,(f+a.L/2)/a.L*a.h),r=0)}return n.h=i,n.surf=r,n.rd=99,n}inBuilding(t,e,n){if(t-=un,e-=fn,Math.hypot(t,e)>Xe-n)return!0;for(let i of this.boxes)if(!i.kind&&t>i.x0-n&&t<i.x1+n&&e>i.z0-n&&e<i.z1+n)return!0;return!1}blocked(t,e,n){if(t-=un,e-=fn,Math.hypot(t,e)>Xe-n-.5)return!0;for(let i of this.boxes)if(t>i.x0-n&&t<i.x1+n&&e>i.z0-n&&e<i.z1+n)return!0;for(let i of this.barrels)if(i.live&&Math.hypot(i.x-un-t,i.z-fn-e)<n+.4)return!0;return!1}hit(t,e,n,i){let r=t-un,o=e-fn,a=Math.hypot(r,o);a>Xe-n&&i({type:8,y:0,s:1},-r/a,-o/a,1,1+a-Xe+n);for(let c of this.boxes){let l=J(r,c.x0,c.x1),h=J(o,c.z0,c.z1),u=r-l,f=o-h,d=Math.hypot(u,f);if(d<1e-4){let p=[r-c.x0,c.x1-r,o-c.z0,c.z1-o],v=p.indexOf(Math.min(...p));i({type:8,y:c.h-6,s:1},[-1,1,0,0][v],[0,0,-1,1][v],1,1+n+p[v])}else d<n&&i({type:8,y:c.h-6,s:1},u,f,d,n)}for(let c of this.barrels)if(c.live){let l=t-c.x,h=e-c.z;Math.hypot(l,h)<n+.42&&(c.bang=!0)}}ray(t,e,n,i,r){t-=un,e-=fn;let o=t*n+e*i,a=t*t+e*e-Xe*Xe,c=Math.min(r,-o+Math.sqrt(Math.max(0,o*o-a)));for(let l of this.boxes){if(l.kind)continue;let h=[(l.x0-t)/(n||1e-9),(l.x1-t)/(n||1e-9)],u=[(l.z0-e)/(i||1e-9),(l.z1-e)/(i||1e-9)],f=Math.max(Math.min(...h),Math.min(...u)),d=Math.min(Math.max(...h),Math.max(...u));f<d&&f>0&&f<c&&(c=f)}return c}},Zi=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new Qt(n,3)),s},En=(s,t,e,n,i,r,o)=>Zi(new te(s,t,e).translate(n,i,r),o);function Uy(s,t,e){let n=new Fe,i=$e(15),r=new Ht,o=new Te,a=new Co(0,1,0),c=new Pt;n.position.set(un,0,fn),s.add(n);let l=(X,lt,Tt=!0)=>{let K=new Wt(X,lt);return K.castShadow=Tt,K.receiveShadow=!0,n.add(K),K},h=ri({vertexColors:!0,roughness:.75,side:me}),u=(X,lt,Tt,K=!0)=>{let ht=new we(X,lt,Tt.length);return Tt.forEach((bt,Mt)=>{ht.setMatrixAt(Mt,r.compose(new Co(bt[0],bt[1],bt[2]),o.setFromAxisAngle(a,bt[3]||0),new Co(1,1,1).multiplyScalar(bt[4]||1))),bt[5]!==void 0&&ht.setColorAt(Mt,c.set(bt[5]))}),ht.castShadow=K,ht.receiveShadow=!0,ht.computeBoundingSphere(),n.add(ht),ht},f=e.asphalt||e.road,d=Ie(new oe({color:16777215}),X=>{X.uniforms.tA={value:f.map},X.uniforms.tP={value:f.pack},X.uniforms.tS={value:e.snow.pack},X.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),X.fragmentShader=`uniform sampler2D tA, tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR, gW, gO; vec3 gN;
${sc}
${To}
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
        diffuseColor.rgb = base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gR, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gO; if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. ); vec3 rc = textureLod( tRefl, vR.xy / vR.w + gN.xz * .1, gR * 5. ).rgb; reflectedLight.indirectSpecular = rc * min( fr * 1.3 + .04, 1. ) * mix( .22, 1., gW ); }")},"arenafloor"),p=l(new Ce(Xe*2+90,Xe*2+90).rotateX(-Math.PI/2),d,!1),v=document.createElement("canvas");v.width=2048,v.height=128;let m=v.getContext("2d");m.fillStyle="#1b2027",m.fillRect(0,0,2048,128),m.font="700 84px Bahnschrift, Arial Narrow, sans-serif",m.textBaseline="middle",["FROSTLINE DEMOLITION","VARG TYRES","KESTREL","HALDEN STEEL"].forEach((X,lt)=>{let Tt=[0,960,1430,1430][lt];lt!==3&&(m.fillStyle=["#ff5a1f","#e9f0f5","#1c4fa8"][lt],m.fillRect(Tt,0,[960,470,618][lt],128),m.fillStyle=lt===1?"#10151b":"#fff",m.fillText(X,Tt+34,68))}),m.fillStyle="rgba(0,0,0,.35)";for(let X=0;X<500;X++)m.fillRect(i()*2048,128-i()*i()*90,1+i()*22,1+i()*3);let x=new gn(v);x.colorSpace=Se,x.wrapS=mn,x.repeat.set(-12,1),x.anisotropy=8,l(new jt(Xe+.35,Xe+.35,2.7,96,1,!0).translate(0,1.35,0),ri({map:x,roughness:.6,side:me})),l(Zi(new qe(Xe+.35,.16,6,96).rotateX(Math.PI/2).translate(0,2.75,0),8818068),h);let y=[],_=Zi(new qe(.36,.16,7,14).rotateX(Math.PI/2),16777215);for(let X=0;X<40;X++){let lt=X/40*6.283;if(X%4!==3)for(let Tt=-1;Tt<=1;Tt++)for(let K=0;K<3;K++)y.push([Math.cos(lt+Tt*.0135)*(Xe+.05),.16+K*.3,Math.sin(lt+Tt*.0135)*(Xe+.05),0,1,K===1?12072218:1382170])}u(_,h,y);let M=[];for(let X=0;X<48;X++){let lt=X/48*6.283;M.push([Math.cos(lt)*(Xe+.6),0,Math.sin(lt)*(Xe+.6),-lt])}u(de([En(.1,5.6,.1,0,2.8,0,5857642),En(.06,.05,8.98,0,3.6,0,8094603),En(.06,.05,8.98,0,4.5,0,8094603),En(.06,.05,8.98,0,5.5,0,8094603)]),h,M);let b=28,E=[];for(let X=0;X<9;X++)E.push(En(1.45,.5+X*.85,(Xe+3+X*1.4)*6.283/b*.97,X*1.4,(.5+X*.85)/2+1.2,0,X%2?4936282:3949387));E.push(En(.4,6,14,13.4,7.6,0,2764855),En(11,.25,16.5,7.6,14.6,0,14673645));for(let X of[-6,6])E.push(En(.35,13,.35,13.2,8,X,5857642));let S=[],A=[];for(let X=0;X<b;X++){let lt=(X+.5)/b*6.283;S.push([Math.cos(lt)*(Xe+3),0,Math.sin(lt)*(Xe+3),-lt]);for(let Tt=0;Tt<9;Tt++)for(let K=0;K<11;K++)if(i()<.62){let ht=lt+((K+.5)/11-.5)*(6.283/b)*.93,bt=Xe+3+Tt*1.4;A.push([Math.cos(ht)*bt,1.7+Tt*.85,Math.sin(ht)*bt,-ht-Math.PI/2,.9+i()*.25,[13121309,2774934,15330800,2369581,14129700,2845261,8018586][Math.floor(i()*7)]])}}u(de(E),h,S);let T=Ie(new oe({vertexColors:!0,roughness:.9}),X=>{X.vertexShader=`uniform float uTime;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 { float k = fract( sin( dot( instanceMatrix[ 3 ].xz, vec2( 12.99, 78.2 ) ) ) * 437.5 ); transformed.y += step( .45, k ) * abs( sin( uTime * ( 3. + k * 3. ) + k * 40. ) ) * .3; }`)},"crowd");u(de([En(.44,.75,.26,0,.4,0,16777215),En(.23,.25,.23,0,.92,0,13212284)]),T,A,!1);let w=[],R=[En(.7,27,.7,0,13.5,0,5068125),En(.4,3.2,6.4,-.3,27,0,2304045)];for(let X=0;X<6;X++){let lt=X/6*6.283+.5;w.push([Math.cos(lt)*(Xe+18),0,Math.sin(lt)*(Xe+18),-lt])}u(de(R),h,w);let D=[];for(let X=0;X<3;X++)for(let lt=0;lt<6;lt++)D.push(new te(.08,.7,.8).translate(-.56,26+X,-2.5+lt));let N=new ge({color:new Pt(9,9.6,11)});u(de(D),N,w,!1);let k=(()=>{let X=[En(12,2.5,2.3,0,1.3,0,16777215)];for(let lt=0;lt<40;lt++)for(let Tt of[-1,1])X.push(En(.15,2.2,.08,-5.85+lt*.3,1.3,Tt*1.18,15132390));for(let lt of[-6,6])for(let Tt of[-1.15,1.15])X.push(En(.2,2.6,.2,lt,1.3,Tt,12105912));return X.push(En(12.1,.06,2.4,0,2.6,0,16053492)),de(X)})();u(k,h,t.boxes.filter(X=>!X.kind).map((X,lt)=>[X.x,0,X.z,X.w>X.d?0:Math.PI/2,1,[11024158,3104646,4156234,12159530,7173243][lt%5]]));let V=new ds([[-.5,0],[.5,0],[.42,.2],[.16,.42],[.11,1.05],[-.11,1.05],[-.16,.42],[-.42,.2]].map(X=>new gt(...X)));u(Zi(new Ps(V,{depth:7,bevelEnabled:!1}).translate(0,0,-3.5),11120307),h,t.boxes.filter(X=>X.kind).map(X=>[X.x,0,X.z,X.w>X.d?Math.PI/2:0]));let O=new ds([new gt(-5.5,0),new gt(5.5,0),new gt(5.5,1.9)]),tt=[Zi(new Ps(O,{depth:6,bevelEnabled:!1}).translate(0,0,-3).rotateY(-Math.PI/2),5001817)],G=Math.atan(1.9/11);for(let X=0;X<5;X++){let lt=-4.4+X*2.2,Tt=new te(5.8,.03,.7).rotateX(-G).translate(0,(lt+5.5)/11*1.9+.015,lt);tt.push(Zi(Tt,14852636))}u(de(tt),h,t.ramps.map(X=>[X.x,0,X.z,X.yaw]));let ut=de([Zi(new jt(.36,.36,1.05,18).translate(0,.53,0),12595226),...[.06,.36,.7,1].map(X=>Zi(new qe(.365,.022,5,20).rotateX(Math.PI/2).translate(0,X,0),5904912)),Zi(new jt(.37,.37,.18,18,1,!0).translate(0,.53,0),15254058)]),et=u(ut,h,t.barrels.map(X=>[X.x-un,0,X.z-fn]));return et.frustumCulled=!1,n.visible=!1,{G:n,floor:p,barrels:et,vc:h,crowd:A.length}}var zr={gun:{name:"Minigun",ammo:140,color:16761370},rocket:{name:"Rockets",ammo:6,color:16730652},mine:{name:"Mines",ammo:4,color:11558143},fix:{name:"Repair",color:3661962}},Ny=["Anvil","Magpie","Grit","Tundra","Rook","Cinder","Sleet"],zy=180,Sc=class{constructor(t){this.x=t,this.w=new hu,this.view=Uy(t.scene,this.w,t.T);let e=this.view.G,n=t.T,i=h=>({value:new Pt(...h)});this.smoke=new gs(e,n.puff,300),this.smoke.m.uniforms.col=i([.045,.045,.05]),this.smoke.g=-1.6,this.fire=new gs(e,n.puff,420),this.fire.m.uniforms.col=i([7,2.3,.45]),this.fire.m.blending=cs,this.fire.g=-1,this.sparks=new gs(e,n.puff,260),this.sparks.m.uniforms.col=i([12,6.5,2]),this.sparks.m.blending=cs,this.sparks.g=9,e.updateMatrixWorld();for(let h of[this.smoke,this.fire,this.sparks])t.scene.add(h.o),h.o.visible=!1;let r=(h,u,f)=>{let d=new we(h,u,f);return d.frustumCulled=!1,d.count=0,d.visible=!1,t.scene.add(d),d},o=this.view.vc;this.tr=r(new te(.05,.05,1).translate(0,0,.5),new ge({color:new Pt(9,5.5,1.4)}),48),this.mi=r(nu(),o,24),this.mn=r(iu(),o,32),this.sc=r(new Ce(1,1).rotateX(-Math.PI/2),new ge({map:n.blob,blending:ls,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-5}),40),this.sc.renderOrder=53,this.extra=[this.smoke.o,this.fire.o,this.sparks.o,this.tr,this.mi,this.mn,this.sc];let a={gun:eu().center().scale(1.9,1.9,1.9),rocket:nu().center().scale(2.3,2.3,2.3),mine:iu().scale(1.5,1.5,1.5),fix:xd().scale(1.2,1.2,1.2)},c=["gun","rocket","mine","fix"],l=h=>new We({transparent:!0,depthWrite:!1,side:me,blending:cs,uniforms:{c:{value:new Pt(h)},t:t.U.uTime},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float t; void main(){ float k = pow( 1. - u.y, 1.8 ) * ( .7 + .3 * sin( u.x * 50.26 + t * 5. ) ); gl_FragColor = vec4( c * 2.4 * k, k ); }"});this.picks=[];for(let h=0;h<12;h++){let u=c[h%4===3?3:h%4],f=h/12*6.283+.13,d=h%2?53:33,p=[Math.cos(f)*d,Math.sin(f)*d],v=zr[u],m=new Fe,x=new Pt(v.color);for(;this.w.blocked(p[0]+un,p[1]+fn,2.6)||this.w.ramps.some(_=>Math.hypot(_.x-p[0],_.z-p[1])<8);){let _=Math.atan2(p[1],p[0])+.07,M=Math.hypot(...p);p[0]=Math.cos(_)*M,p[1]=Math.sin(_)*M}m.add(new Wt(new qe(1.75,.09,10,56).rotateX(Math.PI/2).translate(0,.12,0),new ge({color:x.clone().multiplyScalar(4)})),new Wt(new jt(1.75,1.75,1.7,48,1,!0).translate(0,.9,0),l(v.color)));let y=new Wt(a[u],ri({vertexColors:!0,roughness:.35,metalness:.3,emissive:x,emissiveIntensity:.55}));y.castShadow=!0,y.position.y=1.3,m.add(y),m.position.set(p[0]+un,0,p[1]+fn),m.visible=!1,t.scene.add(m),this.picks.push({k:u,g:m,ic:y,x:p[0]+un,z:p[1]+fn,t:0})}this.f=[],this.on=!1,this.M=new Ht,this.q=new Te,this.e=new Ge(0,0,0,"YXZ"),this.p=new Co,this.s=new Co,this.scars=0,this.hudT=0}show(t){this.on=t,this.view.G.visible=t;for(let e of this.extra)e.visible=t;for(let e of this.picks)e.g.visible=t}spawn(t){let e=t/8*6.283+.35;return[un+Math.cos(e)*60,fn+Math.sin(e)*60,-e-Math.PI/2]}start(t,e,n){let i=this.x;this.show(!0),this.left=zy,this.shots=[],this.rockets=[],this.mines=[],this.over=!1,this.feed=[],this.firing=!1,this.count=3.2;for(let a of this.w.barrels)a.live=!0,a.bang=!1;this.barrelMx();for(let a of this.picks)a.t=0;this.sc.count=0,this.scars=0;let r=(a,c,l,h,u)=>({v:a,car:c,kit:$n[l],hp:$n[l].hp,ammo:{gun:0,rocket:0,mine:0},cur:null,cool:0,dead:0,kills:0,name:h,ai:u,ctl:{throttle:0,brake:0,steer:0,hand:!1},safe:2,aim:0,by:null,paint:c.M.paint.color.getHex(),acc:0,think:0,stuck:0,tgt:null,bite:0});this.me=r(t,e,n,"You",!1),this.f=[this.me],t.setSpec(this.spec(e.spec,$n[n])),t.reset(...this.spawn(0));let o=Object.keys($n);for(let a=0;a<7;a++){let c=i.CARS[(a+1)%i.CARS.length],l=o[a%3],h=i.makeCar(c,i.COLORS[(a*3+1)%8]);_i(h,l),i.scene.add(h.root);let u=new i.Vehicle(this.spec(c,$n[l]),this.w);u.reset(...this.spawn(a+1)),this.f.push(r(u,h,l,Ny[a],!0))}}spec(t,e){return{...t,acc:t.acc*e.acc,awd:Math.max(t.awd,.35),grip:t.grip*1.05}}stop(){for(let t of this.f)t.ai&&t.car.dispose();this.f=[],this.show(!1)}scale(t){for(let e of[this.smoke,this.fire,this.sparks])e.m.uniforms.h.value=t}hurt(t,e,n){if(!(t.dead||t.safe>0||this.over||e<=0)&&(t.hp-=e*(1-t.kit.armor)*(t.ai?1:.62),n&&n!==t&&(t.by=n),t.ai||(this.flash=1),t.hp<=0)){t.hp=0,t.dead=4;let i=n&&n!==t?n:t.by;i&&i.kills++,this.say(i?`${i.name} wrecked ${t.name==="You"?"you":t.name}`:`${t.name} wrecked`),this.boom(t.v.x,.7,t.v.z,null,.6),t.v.vy=6.5,t.v.y+=.15,t.v.r+=(Math.random()-.5)*5,t.car.M.paint.color.setHex(723724);for(let r of["head","tail"])t.car.M[r].emissiveIntensity=0;i===this.me?(this.x.flash("Wrecked",1),this.x.sound.beep(990,.25)):t===this.me&&this.x.flash("You are wrecked",2.5)}}say(t){this.feed.unshift([t,5]),this.feed.length=Math.min(4,this.feed.length)}boom(t,e,n,i,r=1){let o=this.x,a=Math.hypot(t-this.me.v.x,n-this.me.v.z),c=()=>Math.random()-.5;o.sound.boom&&o.sound.boom(J(1.2-a/90)),o.shake(J(1-a/32)*r);for(let u=0;u<22;u++)this.fire.emit(t+c()*1.5,e+c(),n+c()*1.5,c()*13,Math.random()*7,c()*13,1.1+Math.random()*1.3,.9,.35+Math.random()*.4);for(let u=0;u<16;u++)this.smoke.emit(t+c()*2,e+Math.random(),n+c()*2,c()*6,1.5+Math.random()*3,c()*6,1.6+Math.random()*1.6,.6,1.4+Math.random()*1.4);for(let u=0;u<26;u++)this.sparks.emit(t,e,n,c()*26,3+Math.random()*11,c()*26,.09,1,.5+Math.random()*.7);let l=this.scars++%40;this.sc.count=Math.min(40,this.scars);let h=4.5*r+1.5;this.sc.setMatrixAt(l,this.M.compose(this.p.set(t,.04,n),this.q.setFromEuler(this.e.set(0,Math.random()*6,0)),this.s.set(h,1,h))),this.sc.instanceMatrix.needsUpdate=!0;for(let u of this.f){let f=u.v.x-t,d=u.v.z-n,p=Math.hypot(f,d),v=8*r;if(p>v||u.dead)continue;let m=1-p/v,x=p>.1?f/p:1,y=p>.1?d/p:0;u.v.vx+=x*m*11*r,u.v.vz+=y*m*11*r,u.v.vy+=m*4.5*r,u.v.r+=(Math.random()-.5)*3*m,o.crumple(u.car,u.v.yaw,-x*1.1,-y*1.6,x,y,15*m,0),this.hurt(u,66*m*r,i)}for(let u of this.w.barrels)u.live&&Math.hypot(u.x-t,u.z-n)<6*r&&(u.bang=!0,u.by=i)}barrelMx(){this.w.barrels.forEach((t,e)=>this.view.barrels.setMatrixAt(e,this.M.makeScale(1,1,1).setPosition(t.x-un,t.live?0:-5,t.z-fn))),this.view.barrels.instanceMatrix.needsUpdate=!0}lock(t,e,n){let i=null,r=1e9;for(let o of this.f){if(o===t||o.dead)continue;let a=o.v.x-t.v.x,c=o.v.z-t.v.z,l=Math.hypot(a,c),h=Math.abs(Ro(Math.atan2(a,c)-t.v.yaw));if(l>n||h>e+1.2/l||this.w.ray(t.v.x,t.v.z,a/l,c/l,l)<l-.5)continue;let u=l*(.4+h);u<r&&(r=u,i=o)}return i}shoot(t){if(t.dead||!t.cur||t.cool>0||this.count>0)return;let e=t.v,n=t.lock,i=this.x,r=J(1-Math.hypot(e.x-this.me.v.x,e.z-this.me.v.z)/80),o=e.yaw+t.aim,a=Math.sin(o),c=Math.cos(o),l=e.y+t.car.spec.H+.3;if(t.cur==="gun"){t.cool=.075;let h=o+(Math.random()-.5)*(t.ai?.1:.035),u=Math.sin(h),f=Math.cos(h),d=this.w.ray(e.x,e.z,u,f,85),p=null;for(let y of this.f){if(y===t||y.dead)continue;let _=y.v.x-e.x,M=y.v.z-e.z,b=_*u+M*f;b>0&&b<d&&Math.abs(_*f-M*u)<1.25&&(d=b,p=y)}for(let y of this.w.barrels){let _=y.x-e.x,M=y.z-e.z,b=_*u+M*f;y.live&&b>0&&b<d&&Math.abs(_*f-M*u)<.5&&(d=b,p=null,y.hp=(y.hp??5)-1,y.hp<=0&&(y.bang=!0,y.by=t))}let v=e.x+u*d,m=e.z+f*d,x=p?p.v.y+.6:.8;this.shots.length<48&&this.shots.push([e.x+a*1.3,l,e.z+c*1.3,v,x,m,.055]);for(let y=0;y<3;y++)this.sparks.emit(v-u,x,m-f,-u*5+(Math.random()-.5)*7,2+Math.random()*3,-f*5+(Math.random()-.5)*7,.06,1,.3);this.fire.emit(e.x+a*1.35,l,e.z+c*1.35,e.vx+a*4,0,e.vz+c*4,.28,.9,.06),p&&(this.hurt(p,2.3,t),Math.random()<.22&&i.crumple(p.car,p.v.yaw,-u*.95,-f*1.4,u,f,3.2,0)),i.sound.shot&&i.sound.shot(r)}else if(t.cur==="rocket"){t.cool=.7,this.rockets.push({x:e.x+a*1.6,y:l,z:e.z+c*1.6,yaw:o,t:3,by:t,tgt:n}),i.sound.whoosh&&i.sound.whoosh(r);for(let h=0;h<6;h++)this.smoke.emit(e.x-a,l,e.z-c,-a*5,.5,-c*5,.6,.35,.8)}else t.cool=.6,this.mines.push({x:e.x-Math.sin(e.yaw)*3.2,z:e.z-Math.cos(e.yaw)*3.2,t:.7,by:t,life:45}),this.mines.length>32&&this.mines.shift();--t.ammo[t.cur]<=0&&(t.ammo[t.cur]=0,t.cur=["rocket","gun","mine"].find(h=>t.ammo[h]>0)||null)}swap(t=this.me){let e=["gun","rocket","mine"],n=e.indexOf(t.cur);for(let i=1;i<4;i++)if(t.ammo[e[(n+i)%3]]>0){t.cur=e[(n+i)%3];return}}think(t,e){let n=t.v,i=t.ctl;if(t.think-=e,t.dead||this.count>0){i.throttle=0,i.brake=0,i.hand=!0;return}if(i.hand=!1,t.think<=0||!t.goal||t.goal.v&&t.goal.v.dead||t.goal.k&&t.goal.t>0){t.think=2.5+Math.random()*2.5;let v=m=>this.picks.filter(x=>x.t<=0&&m(x.k)).sort((x,y)=>Math.hypot(x.x-n.x,x.z-n.z)-Math.hypot(y.x-n.x,y.z-n.z))[0];t.goal=t.hp<t.kit.hp*.35&&v(m=>m==="fix")||!t.cur&&v(m=>m!=="fix")||this.f.filter(m=>m!==t&&!m.dead).sort((m,x)=>Math.hypot(m.v.x-n.x,m.v.z-n.z)*(.6+Math.random())-Math.hypot(x.v.x-n.x,x.v.z-n.z)*(.6+Math.random()))[0]}let r=t.goal;if(!r)return;let o=r.v||r,a=r.v?.3:0,c=o.x+(o.vx||0)*a,l=o.z+(o.vz||0)*a,h=Math.hypot(c-n.x,l-n.z),u=Math.atan2(c-n.x,l-n.z),f=0;for(let v of[0,.3,-.3,.65,-.65,1.1,-1.1,1.7,-1.7]){f=v;let m=!0;for(let x of[3.5,6.5,5+n.speed*.75])if(x<h+2&&this.w.blocked(n.x+Math.sin(u+v)*x,n.z+Math.cos(u+v)*x,1.7)){m=!1;break}if(m)break}let d=Ro(u+f-n.yaw),p=J(24-Math.abs(d)*13,7,24);t.stuck=n.speed<1.3?t.stuck+e:Math.max(0,t.stuck-e*2),t.stuck>.9&&(t.rev=1.1),t.rev=Math.max(0,(t.rev||0)-e),t.rev&&(t.stuck=0),i.throttle=t.rev?0:n.speed<p?1:0,i.brake=t.rev?1:n.speed>p+5?.8:0,i.steer=J(d*2.4,-1,1)*(t.rev?-1:1),t.cur==="mine"?this.f.some(v=>v!==t&&!v.dead&&Math.hypot(v.v.x-n.x,v.v.z-n.z)<11&&Math.abs(Ro(Math.atan2(v.v.x-n.x,v.v.z-n.z)-n.yaw))>2.2)&&this.shoot(t):t.lock&&Math.random()<(t.cur==="gun"?.75:e*1.6)&&this.shoot(t)}collide(t,e){let n=t.v,i=e.v;if(Math.hypot(n.x-i.x,n.z-i.z)>6||Math.abs(n.y-i.y)>1.6)return;let r=Math.sin(n.yaw),o=Math.cos(n.yaw),a=Math.sin(i.yaw),c=Math.cos(i.yaw);for(let l of[1.35,-1.35])for(let h of[1.35,-1.35]){let u=n.x+r*l-i.x-a*h,f=n.z+o*l-i.z-c*h,d=Math.hypot(u,f)||.01;if(d>2)continue;let p=u/d,v=f/d,m=(2-d)/2;n.x+=p*m,n.z+=v*m,i.x-=p*m,i.z-=v*m;let x=n.vx,y=n.vz,_=-(x*p+y*v),M=i.vx*p+i.vz*v,b=n.impulse(p,v,l,-.35,r,o,i.vx,i.vz);if(i.impulse(-p,-v,h,-.35,a,c,x,y),b<2)continue;this.x.crumple(t.car,n.yaw,r*l-p*.95,o*l-v*.95,p,v,b,0),this.x.crumple(e.car,i.yaw,a*h+p*.95,c*h+v*.95,-p,-v,b,0);let E=(b-1.5)*1.7,S=J(.5+(_-M)/(2*b+.1));this.hurt(e,E*t.kit.ram*(.35+S*(l>0?1:.5)),t),this.hurt(t,E*e.kit.ram*(.35+(1-S)*(h>0?1:.5)),e);for(let A=0;A<Math.min(12,b);A++)this.sparks.emit(i.x+a*h+p,.6,i.z+c*h+v,(Math.random()-.5)*10,2+Math.random()*4,(Math.random()-.5)*10,.07,1,.45);this.x.sound.thump(J(b/14)*J(1-Math.hypot(n.x-this.me.v.x,n.z-this.me.v.z)/60))}}update(t,e,n){let i=this.x,r=this.f,o=this.me;if(this.count>0){let c=Math.ceil(this.count);this.count-=t;let l=Math.ceil(this.count);c!==l&&(i.flash(l>0?String(l):"Fight!",.9),i.sound.beep(l>0?440:880,.2))}else this.over||(this.left-=t);this.firing=e;for(let c of r){let l=c.v;c.cool-=t,c.safe-=t,c.lock=c.dead?null:this.lock(c,c.cur==="rocket"?.5:.42,75);let h=c.lock,u=h?J(Ro(Math.atan2(h.v.x+h.v.vx*.05-l.x,h.v.z+h.v.vz*.05-l.z)-l.yaw),-.6,.6):0;if(c.aim+=J(u-c.aim,-5*t,5*t),c.dead){if(c.dead-=t,Math.random()<t*26&&this.smoke.emit(l.x,l.y+.9,l.z,(Math.random()-.5)*1.5,2.4,(Math.random()-.5)*1.5,1.1,.5,1.8),Math.random()<t*30&&this.fire.emit(l.x+(Math.random()-.5)*1.3,l.y+.7,l.z+(Math.random()-.5)*2,0,1.6,0,.7,.7,.5),c.dead<=0){c.dead=0,c.hp=c.kit.hp,c.by=null,c.ammo={gun:0,rocket:0,mine:0},c.cur=null,c.safe=2,c.goal=null,c.car.repair(),c.car.M.paint.color.setHex(c.paint);let f=0,d=-1;for(let p=0;p<8;p++){let v=this.spawn(p),m=Math.min(...r.filter(x=>x!==c).map(x=>Math.hypot(x.v.x-v[0],x.v.z-v[1])));m>d&&(d=m,f=p)}l.reset(...this.spawn(f)),l.hits.length=0,c.ai||i.snap()}}else{c.hp<c.kit.hp*.4&&Math.random()<t*14&&this.smoke.emit(l.x+Math.sin(l.yaw)*1.3,l.y+.9,l.z+Math.cos(l.yaw)*1.3,l.vx*.3,1.6,l.vz*.3,.6,.4,1.2);for(let f of this.picks)if(f.t<=0&&Math.hypot(f.x-l.x,f.z-l.z)<2.7){if(f.k==="fix"&&c.hp>=c.kit.hp)continue;f.t=11,c.goal=null,f.k==="fix"?(c.hp=Math.min(c.kit.hp,c.hp+60),c.hp>c.kit.hp*.9&&c.car.repair()):(c.ammo[f.k]=Math.min(zr[f.k].ammo*2,c.ammo[f.k]+zr[f.k].ammo),c.cur=f.k),c.ai||(i.flash(zr[f.k].name,.9),i.sound.beep(740,.12))}}if(c.ai)for(this.think(c,t),c.acc=Math.min(c.acc+t,.1);c.acc>=1/120;)c.acc-=1/120,l.step(1/120,c.ctl);for(let f of l.hits)f[4]>6&&this.hurt(c,(f[4]-6)*1.4,null),c.ai&&i.crumple(c.car,l.yaw,...f);c.ai&&(l.hits.length=0,l.bump=l.landed=0)}for(let c=0;c<r.length;c++)for(let l=c+1;l<r.length;l++)this.collide(r[c],r[l]);e&&!this.over&&this.shoot(o);let a=!1;for(let c of this.w.barrels)c.bang&&c.live?(c.live=c.bang=!1,c.t=18,c.hp=5,a=!0,this.boom(c.x,.6,c.z,c.by||null,.85),c.by=null):!c.live&&(c.t-=t)<=0&&r.every(l=>Math.hypot(l.v.x-c.x,l.v.z-c.z)>6)&&(c.live=!0,c.bang=!1,a=!0);a&&this.barrelMx();for(let c of this.rockets){c.t-=t,c.tgt&&!c.tgt.dead&&(c.yaw+=J(Ro(Math.atan2(c.tgt.v.x-c.x,c.tgt.v.z-c.z)-c.yaw),-2*t,2*t)),c.y=st(c.y,.8,Math.min(1,t*3));let l=Math.sin(c.yaw),h=Math.cos(c.yaw),u=3;for(let f=0;f<u&&c.t>0;f++)if(c.x+=l*52*t/u,c.z+=h*52*t/u,this.w.inBuilding(c.x,c.z,.2))c.t=-1,this.boom(c.x-l*.8,c.y,c.z-h*.8,c.by,.9);else for(let d of r)if(d!==c.by&&!d.dead&&Math.hypot(d.v.x-c.x,d.v.z-c.z)<1.7){c.t=-1,this.boom(c.x,c.y,c.z,c.by);break}c.t>0&&(this.smoke.emit(c.x-l*.6,c.y,c.z-h*.6,0,.3,0,.32,.4,.9),this.fire.emit(c.x-l*.5,c.y,c.z-h*.5,-l*6,0,-h*6,.3,.9,.1))}this.rockets=this.rockets.filter(c=>c.t>0);for(let c of this.mines)c.t-=t,c.life-=t,c.t<0&&r.some(l=>!l.dead&&Math.hypot(l.v.x-c.x,l.v.z-c.z)<2.3)&&(c.life=-1,this.boom(c.x,.3,c.z,c.by,.9));this.mines=this.mines.filter(c=>c.life>0);for(let c of this.picks){c.t-=t;let l=c.t<=0;c.g.visible=l,l&&(c.ic.rotation.y=n*1.8,c.ic.position.y=1.3+Math.sin(n*2.2+c.x)*.14)}for(let c of this.feed)c[1]-=t;if(this.feed=this.feed.filter(c=>c[1]>0),this.flash=Math.max(0,(this.flash||0)-t*3),this.left<=0&&!this.over){this.over=!0;let c=this.rank(),l=c.indexOf(o)+1;i.done(l,o.kills,c)}}rank(){return[...this.f].sort((t,e)=>e.kills-t.kills||e.hp-t.hp)}draw(t){for(let n of this.f){n.ai&&this.x.poseV(n.car,n.v);let i=n.car;i.gun.visible=n.cur==="gun"&&!n.dead,i.pod.visible=n.cur==="rocket"&&!n.dead,i.turret.rotation.y=n.aim,n.ai&&!n.dead&&(i.M.tail.emissiveIntensity=n.ctl.brake?5:.8,i.M.head.emissiveIntensity=4)}let e=0;this.shots=this.shots.filter(n=>(n[6]-=t)>-t);for(let n of this.shots){let i=n[3]-n[0],r=n[4]-n[1],o=n[5]-n[2],a=Math.hypot(i,r,o);this.tr.setMatrixAt(e++,this.M.compose(this.p.set(n[0],n[1],n[2]),this.q.setFromEuler(this.e.set(-Math.asin(r/a),Math.atan2(i,o),0)),this.s.set(1,1,a)))}this.tr.count=e,this.tr.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.rockets.slice(0,24))this.mi.setMatrixAt(e++,this.M.compose(this.p.set(n.x,n.y,n.z),this.q.setFromEuler(this.e.set(0,n.yaw,n.t*9)),this.s.set(1.2,1.2,1.2)));this.mi.count=e,this.mi.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.mines)this.mn.setMatrixAt(e++,this.M.makeTranslation(n.x,0,n.z));this.mn.count=e,this.mn.instanceMatrix.needsUpdate=!0,this.smoke.update(t),this.fire.update(t),this.sparks.update(t)}hud(t,e,n){let i=this.me,r=n("#marks");if(!r.children.length)for(let a=0;a<7;a++)r.insertAdjacentHTML("beforeend",'<div class="mk"><b></b><i><u></u></i></div>');if(this.f.slice(1).forEach((a,c)=>{let l=r.children[c],h=this.p.set(a.v.x,a.v.y+2.1,a.v.z),u=h.distanceTo(e.position);h.project(e);let f=!a.dead&&h.z<1&&Math.abs(h.x)<1.1&&u<90;l.style.display=f?"":"none",f&&(l.style.transform=`translate(${(h.x+1)/2*innerWidth}px,${(1-h.y)/2*innerHeight}px) translate(-50%,-100%)`,l.classList.toggle("lock",i.lock===a&&!!i.cur),l.lastChild.firstChild.style.transform=`scaleX(${a.hp/a.kit.hp})`,l.firstChild.textContent!==a.name&&(l.firstChild.textContent=a.name))}),n("#hurt").style.opacity=this.flash*.7,(this.hudT+=t)<.08)return;this.hudT=0;let o=i.cur&&zr[i.cur];n("#hp").style.transform=`scaleX(${i.hp/i.kit.hp})`,n("#hp").classList.toggle("low",i.hp<i.kit.hp*.35),n("#wname").textContent=i.dead?`Back in ${Math.ceil(i.dead)}`:o?o.name:"No weapon",n("#wammo").textContent=o&&!i.dead?i.ammo[i.cur]:"",n("#fire").disabled=!o||!!i.dead,n("#whint").textContent=o?["gun","rocket","mine"].filter(a=>i.ammo[a]>0).length>1?"Q switches weapon":"E or left click to fire":"Drive into a glowing circle",n("#feed").innerHTML=this.feed.map(a=>`<p>${a[0]}</p>`).join(""),n("#board").innerHTML=this.rank().slice(0,5).map(a=>`<li${a===i?' class="me"':""}><span>${a.name}</span><b>${a.kills}</b></li>`).join("")}map(t,e){let n=this.me.v,i=e/95;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-1,0,7),t.fillStyle="#20262d",t.fill(),t.clip(),t.translate(e/2,e*.62),t.rotate(n.yaw+Math.PI),t.scale(i,i),t.translate(-n.x+un,-n.z+fn),t.fillStyle="#59626d",t.beginPath(),t.arc(0,0,Xe,0,7),t.fill(),t.fillStyle="#1d5b72",t.beginPath(),t.arc(ci.px,ci.pz,ci.r*.86,0,7),t.fill(),t.fillStyle="#c9b8a4";for(let o of this.w.boxes)t.fillRect(o.x0,o.z0,o.w,o.d);let r=(o,a,c,l)=>{t.fillStyle=l,t.beginPath(),t.arc(o-un,a-fn,c,0,7),t.fill()};for(let o of this.picks)o.t<=0&&r(o.x,o.z,1.9,"#"+zr[o.k].color.toString(16).padStart(6,"0"));for(let o of this.f)o!==this.me&&!o.dead&&(r(o.v.x,o.v.z,2.7,"#111"),r(o.v.x,o.v.z,2,"#fff"));t.restore()}};var Vs=9.81,Fy=[1.08,.72,.36,.5],ky=[0,.35,.1,.9],Td=.42,Ad=1.75,By=.52,Io=.07,Rd=Vs/Io/4,Oy=4.6,Hy=26,Ai={h:0,surf:0,rd:0},Ki=class{constructor(t,e){this.hits=[],this.w=e,this.wh=[0,1,2,3].map(()=>({h:0,c:Io,n:Vs/4,surf:0,x:0,z:0,off:0,slip:0})),this.setSpec(t),this.reset(0,0,0)}setSpec(t){this.s=t,this.a=t.wb/2,this.b=t.wb/2,this.tr=t.W/2-t.tw/2-.02}reset(t,e,n){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=this.r=this.steer=0,this.y=this.w.ground(t,e,Ai).h,this.surf=Ai.surf,this.rd=Ai.rd,this.speed=this.braking=this.vF=this.vS=this.slip=this.wspin=this.ax=this.ay=this.vp=this.vr=0,this.air=!1,this.bump=0,this.gear=1,this.rpm=.2,this.landed=0,this.wheelRot=0,this.airT=0;let i=Math.sin(n),r=Math.cos(n);this.wh.forEach((a,c)=>{let l=c<2?this.a:-this.b,h=c%2?-this.tr:this.tr;a.h=this.w.ground(t+i*l+r*h,e+r*l-i*h,Ai).h,a.c=Io,a.n=Vs/4,a.off=0,a.slip=0});let o=this.wh.map(a=>a.h);this.y=(o[0]+o[1]+o[2]+o[3])/4,this.pitch=Math.atan((o[0]+o[1]-o[2]-o[3])/2/this.s.wb),this.roll=Math.atan((o[0]+o[2]-o[1]-o[3])/2/(2*this.tr))}step(t,e){let n=this.s,i=this.wh,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.tr,c=Math.sin(this.pitch),l=Math.sin(this.roll),h=this.vx*r+this.vz*o,u=this.vx*o-this.vz*r,f=Math.hypot(h,u);this.w.ground(this.x,this.z,Ai),this.surf=Ai.surf,this.rd=Ai.rd;let d=0,p=0,v=0,m=0;for(let V=0;V<4;V++){let O=i[V],tt=V<2?this.a:-this.b,G=V%2?-a:a;O.x=this.x+r*tt+o*G,O.z=this.z+o*tt-r*G,this.w.ground(O.x,O.z,Ai),O.h=Ai.h,O.surf=Ai.surf;let ut=this.y+tt*c+G*l,et=Io+O.h-ut,X=J((et-O.c)/t,-3,3);O.c=et,O.off=J(et-Io,-.13,.12);let lt=0;et>0&&(lt=Rd*et+Oy*X+(et>.16?(et-.16)*Rd*5:0),lt=J(lt,0,34),m++),O.n=lt}for(let[V,O]of[[0,1],[2,3]]){let tt=J((i[V].c-i[O].c)*Hy,-4,4);if(i[V].n>0&&i[O].n>0){let G=J(tt,-i[V].n,i[O].n);i[V].n+=G,i[O].n-=G}}for(let V=0;V<4;V++){let O=i[V].n;d+=O,p+=(V<2?this.a:-this.b)*O,v+=(V%2?-a:a)*O}let x=this.air;this.air=m===0,this.airT=this.air?this.airT+t:0,x&&!this.air&&this.vy<-2.6&&(this.landed=Math.min(1,-this.vy/9));let y=f>4?Math.atan2(u,Math.abs(h)):0,_=st(.62,.1,Math.pow(J(f/62),.62))*(this.surf===2?1.25:1),M=J(e.steer*_+J(y,-.6,.6)*(h>0?.62:0),-.66,.66);if(this.surf===2&&h>1.5){let V=Math.atan2(u+this.r*this.a,Math.max(h,2.5));M=J(M,V-.24,V+.24)}this.steer+=J(M-this.steer,-3.4*t,3.4*t);let b=Math.cos(this.steer),E=Math.sin(this.steer),S=0,A=0,T=0;if(this.air){this.slip=0;for(let V of i)V.slip=0;this.vp+=(J(Math.atan2(this.vy,Math.max(10,f)),-.3,.3)-this.pitch)*1.6*t-this.vp*1.2*t,this.vr+=-this.roll*3*t-this.vr*1.5*t}else{let V=n.acc*Math.min(1,24/Math.max(6,Math.abs(h)))*(1-Math.pow(J(Math.abs(h)/n.top),3)),O=0,tt=0;e.throttle>0&&(h<-.5?tt=e.throttle:O=e.throttle*V),e.brake>0&&(h>.6?tt=e.brake:h>-11&&(O=-e.brake*5));let G=J(f/2.5),ut=.92*(1-G)+G*(this.surf===2?J(.92-Math.abs(this.steer)*.5-this.slip*.35,.62,.92):J(.92-Math.abs(this.steer)*1.5-this.slip*1.3,.3,.92)),et=1-J(Math.abs(this.steer)*1.6,0,.5),X=Math.max(Math.abs(h),2.5),lt=1+f*f*6e-5,Tt=Math.atan2(u+this.r*this.a,X)-this.steer*Math.sign(h||1),K=Math.atan2(u-this.r*this.b,X),ht=0;for(let Kt=0;Kt<4;Kt++){let ft=i[Kt],vt=Kt<2,z=vt?this.a:-this.b,Ot=Kt%2?-a:a,yt=Fy[ft.surf]*n.grip*(ft.surf===2?n.ice:1)*J(1.05-.05*(ft.n/(Vs/4)),.75,1.03),St=yt*ft.n*lt;vt||(ht+=St);let _t=J(O*(vt?n.awd:1-n.awd)/2,-St*ut,St*ut);tt&&(_t=-Math.sign(h)*tt*St*(vt?.92:.78)*et),e.hand&&!vt&&(_t=-Math.sign(h)*Math.min(St*.75,Math.abs(h)*3));let Xt=vt?Tt:K,At=vt?1:e.hand?.42:1.07*(1-.13*(n.drift-.8)*(e.throttle>0?1:0)),P=-Math.sin(1.45*Math.atan(8.5*Xt))*St*Math.sqrt(Math.max(.12,1-Math.pow(_t/(St+.01),2)*.8))*At*(.08+.92*G),C=vt?_t*b-P*E:_t,Z=vt?P*b+_t*E:P;S+=C,A+=Z,T+=(z*Z-Ot*C)/Ad,ft.slip=f>2.5?J((Math.abs(Xt)-.13)*2.6)+(e.hand&&!vt&&f>3?.75:0)+(tt>.85&&ft.surf===0&&f>6?.45:0):0}this.wspin=st(this.wspin,J((Math.abs(O*(1-n.awd))-ht)/4)*J(1.4-f/14)+(e.hand&&f>4?.3:0),.1),i[2].slip+=this.wspin*.6,i[3].slip+=this.wspin*.6;let bt=S,Mt=A,Bt=J((i[0].h+i[1].h-i[2].h-i[3].h)/2/n.wb,-.6,.6),Gt=J((i[0].h+i[2].h-i[1].h-i[3].h)/2/(2*a),-.6,.6);S-=Math.sign(h)*Math.min(Math.abs(h)*4,.12+ky[this.surf]+h*h*12e-5)+Vs*Bt*.95,A-=Vs*Gt*.5,this.surf===1&&(S-=h*.055),this.surf===3&&(S-=h*Math.abs(h)*.014+h*.1),h+=S*t,u+=A*t,this.r=(this.r+T*t)*Math.exp(-1.5*t);let Ut=J(1-(f-1.5)/4);Ut>0&&(this.r=st(this.r,h*Math.tan(this.steer)/n.wb,Ut*Math.min(1,t*25)),u*=Math.exp(-Ut*14*t)),!e.throttle&&!e.brake&&Math.abs(h)<.4&&(h*=.9,u*=.9,this.r*=.9,Math.abs(h)<.05&&(h=0)),p+=Td*J(bt,-11,11),v+=Td*J(Mt,-11,11),this.ax=st(this.ax,J(S,-14,14),.06),this.ay=st(this.ay,J(A,-14,14),.06),this.slip=f>3?Math.abs(K):0,this.braking=tt,this.vx=h*r+u*o,this.vz=h*o-u*r}d<5&&this.y-(i[0].h+i[1].h+i[2].h+i[3].h)/4<.4&&(this.vy-=9*t),this.vy+=(d-Vs)*t,this.y+=this.vy*t,this.air||(this.vp+=p/Ad*t,this.vr+=v/By*t),this.vp=J(this.vp,-4,4),this.vr=J(this.vr,-5,5),this.pitch=J(this.pitch+this.vp*t,-.7,.7),this.roll=J(this.roll+this.vr*t,-.7,.7);let w=(i[0].h+i[1].h+i[2].h+i[3].h)/4;this.y<w-.16&&(this.y=w-.16,this.vy<0&&(this.vy=0)),this.vF=h,this.vS=u,this.speed=f,this.yaw+=this.r*t,this.x+=this.vx*t,this.z+=this.vz*t,this.wheelRot+=(h+this.wspin*14)/n.R*t,this.collide(r,o);let R=this.w.arena?0:Math.hypot(this.x,this.z);R>1960&&(this.vx-=this.x/R*(R-1960)*.5*t,this.vz-=this.z/R*(R-1960)*.5*t);let D=Math.abs(h)/n.top*6.4,N=h<-.5?0:J(Math.floor(D)+1,1,6);this.gear=N;let k=J(.32+(D-(N-1))*.62+(N===1?-.14:0)+this.wspin*.35,.16,1);this.rpm=st(this.rpm,e.throttle||f>2?k:.16,Math.min(1,t*9))}collide(t,e){for(let n of[1.45,-1.45])this.w.hit(this.x+t*n,this.z+e*n,.9,(i,r,o,a,c)=>{if(i.b&&this.speed>i.b.need&&this.w.smash){if(this.y>i.y+i.b.k.h)return;let f=this.speed;if(this.w.smash(i,this,r/a,o/a),this.vx*=1-i.b.slow,this.vz*=1-i.b.slow,i.b.k.hard){let d=r/a,p=o/a;this.bump=Math.max(this.bump,i.b.k.hard*Math.min(1,f/26)),this.hits.push([t*n-d*.95,e*n-p*.95,d,p,f*i.b.k.hard*.6,1])}return}if(this.y>i.y+(i.type===2?i.s*.7:6))return;let l=r/a,h=o/a;this.x+=l*(c-a),this.z+=h*(c-a);let u=this.impulse(l,h,n,i.type===8?.12:.28,t,e);u>1.5&&this.hits.push([t*n-l*.95,e*n-h*.95,l,h,u,1])})}impulse(t,e,n,i,r,o,a=0,c=0){let l=(this.vx-a)*t+(this.vz-c)*e;if(l>=0)return 0;this.vx-=t*l*(1+i),this.vz-=e*l*(1+i);let h=1-Math.min(.04,-l*.012);this.vx*=h,this.vz*=h;let u=t*o-e*r;return this.r=J(this.r+u*n*-l*.09,-3,3),this.vp+=(t*r+e*o)*-l*.05*-1,this.vr+=u*l*.05,this.bump=Math.max(this.bump,Math.min(1,-l/16)),-l}};var Cd=260,Fr=class{constructor(t,e,n,i,r,o,a,c=1){this.car=qi(t,e,{fancy:g.q.fancy}),g.scene.add(this.car.root),this.path=n,this.s=i,this.lat=this.base=r,this.dir=c,this.skill=o,this.o={},this.q={},this.done=0,this.spec=t,this.ctl={throttle:0,brake:0,steer:0,hand:!0},this.ph=new Ki({...t,acc:st(t.acc,11,.6),top:st(t.top,92,.6),grip:1.16,ice:1.3,awd:.4,drift:.8},g.openWorld),this.prof=n.speeds(a*o,5.2*Math.min(1,a/7),Math.min(t.top*.9,a>0?82:20)),this.n=0,this.side=0,this.sideT=0,this.stuck=0,this.rev=0,this.far=!1,this.fv=0,this.brk=!1,this.put(0)}get x(){return this.ph.x}get z(){return this.ph.z}get y(){return this.ph.y}get yaw(){return this.ph.yaw}get v(){return this.far?this.fv:this.ph.speed}line(t,e,n){let i=this.path;return i.at(i.closed?t:J(t,0,i.len-1),n),n.yaw+=this.dir<0?Math.PI:0,n.x+=Math.cos(n.yaw)*e,n.z-=Math.sin(n.yaw)*e,n}put(t){let e=this.line(this.s,this.lat,this.o),n=this.ph;n.reset(e.x,e.z,e.yaw),n.vx=Math.sin(e.yaw)*t,n.vz=Math.cos(e.yaw)*t,n.speed=n.vF=t,this.stuck=this.rev=0,this.idx=Math.round(this.s/this.path.step)}step(t,e,n){let i=Math.hypot(this.x-g.cam.position.x,this.z-g.cam.position.z);if((this.far?i<Cd:i>Cd+40)&&(this.far=!this.far,this.far?this.fv=this.ph.speed:this.put(this.fv)),this.n--<=0&&(this.n=3,this.think(t*4,e,n)),this.far){let r=this.want;this.fv+=J(r-this.fv,-7*t,this.ph.s.acc*.7*Math.min(1,24/Math.max(8,this.fv))*t),this.s+=this.fv*t*this.dir,!g.race&&this.path.closed&&(this.s=(this.s+this.path.len)%this.path.len);return}this.ph.step(t,this.ctl)}think(t,e,n){let i=this.path,r=this.ph,o=this.ctl,a=this.v,c=0;if(this.far){let N=this.line(this.s,this.lat,this.o);r.x=N.x,r.z=N.z,r.yaw=N.yaw,r.y=0}else{let N=this.idx,k=1e9;for(let G=-6;G<=14;G++){let ut=this.idx+G*this.dir,et=i.i(ut),X=Math.hypot(i.p[et*2]-r.x,i.p[et*2+1]-r.z);X<k&&(k=X,N=ut)}c=k;let V=i.i(N),O=i.yaw[V],tt=(r.x-i.p[V*2])*Math.sin(O)+(r.z-i.p[V*2+1])*Math.cos(O);if(this.idx=N,this.s=(i.closed?N:J(N,0,i.n-1))*i.step+J(tt,-i.step,i.step),!g.race&&i.closed){let G=i.len;(this.s<0||this.s>=G)&&(this.s=(this.s%G+G)%G,this.idx=Math.round(this.s/i.step))}}let l=e?this.prof[i.i(Math.round((this.s+this.dir*(3+a*.16))/i.step))]:0;g.race&&(l*=J(1+(g.race.dist-this.s)/900,.88,1.08),this.done&&(l*=.45),!i.closed&&this.s>i.len-26-a*1.6&&(l=0));let h=Math.sin(r.yaw),u=Math.cos(r.yaw),f=null,d=1e9,p=(N,k,V,O)=>{let tt=N-r.x,G=k-r.z,ut=tt*h+G*u,et=tt*u-G*h;ut>1&&ut<9+a*.7&&Math.abs(et)<2.6&&ut<d&&(V<a+2||ut<9)&&(d=ut,f=[et,V])};p(g.player.x,g.player.z,g.player.speed);for(let N of n)N!==this&&p(N.x,N.z,Math.cos(N.yaw-r.yaw)*N.v);this.sideT-=t,f?(g.race&&this.sideT<=0&&(this.side=Math.abs(f[0])>.5?-Math.sign(f[0]):this.lat>0?-1:1,this.sideT=1.4),d<6.5+a*(g.race?.1:.5)&&(!g.race||Math.abs(f[0])<1.7)&&(l=Math.min(l,Math.max(0,f[1]*(d<6?.9:.98))))):this.sideT<=0&&(this.side=0);let v=g.race?i===g.openWorld.paths.ice?6:4.4:3,m=i.curv[i.i(Math.round((this.s+this.dir*(8+a*.7))/i.step))]*this.dir,x=g.race?J((this.side?this.lat+this.side*3:this.base*.7)+J(m*90,-1.8,1.8),-v,v):this.base;if(this.lat+=J(x-this.lat,-2.6*t,2.6*t)*J(a/8),this.want=l,this.far)return;let y=r.surf===2,_=this.line(this.s+this.dir*J(1.5+a*(y?.3:.2),2,16),this.lat,this.q),M=N=>Math.atan2(Math.sin(N),Math.cos(N)),b=this.line(this.s,0,this.o),E=(r.x-b.x)*Math.cos(b.yaw)-(r.z-b.z)*Math.sin(b.yaw),S=a>4&&r.vF>0?Math.atan2(r.vx,r.vz):r.yaw,A=M(_.yaw-r.yaw),T=a>4&&r.vF>0?Math.atan2(r.vS,r.vF):0,w=st(.62,.1,Math.pow(J(a/62),.62))*(y?1.25:1),R=Math.atan(this.spec.wb*_.curv*this.dir)+M(_.yaw-S)*(y?1.1:.9)+Math.atan((this.lat-E)*(y?1.1:1.5)/(a+5));o.steer=J((R-.62*J(T,-.6,.6))/w,-1,1),Math.abs(A)>.6&&(l=Math.min(l,11)),Math.abs(this.lat-E)>3.5&&(l*=.9);let D=l-a;if(o.throttle=D>0?J(D*.6,.12,1):0,o.brake=D<-1.2?J(-D*(y?.12:.22),0,y?.6:1):0,o.hand=!e,this.brk=o.brake>.1||!e,e&&l>3&&r.speed<1.4?this.stuck+=t:r.speed>4&&(this.stuck=0),this.stuck>1.1&&this.rev<=0&&(this.rev=1.3,this.stuck+=.6),this.rev>0&&(this.rev-=t,o.throttle=0,o.brake=1,o.steer=-Math.sign(A||1)*.8),this.done&&!i.closed){o.steer=0,o.throttle=0,o.brake=1,this.brk=!0;return}(this.stuck>4.5||c>32)&&(this.stuck=this.rev=0,this.lat=this.base,this.put(4))}draw(){let t=this.ph,e=this.car;for(let i of t.hits)Gs(e,t.yaw,...i);t.hits.length=0,t.bump=t.landed=0;let n=Math.hypot(this.x-g.cam.position.x,this.z-g.cam.position.z);if(e.root.visible=n<900,!!e.root.visible){if(n>62?e.far(!0):n<52&&e.far(!1),this.far){let i=g.openWorld.ground(t.x,t.z,this.q).h,r=g.openWorld.ground(t.x+Math.sin(t.yaw)*2,t.z+Math.cos(t.yaw)*2,this.q).h;Tc(e,t.x,i,t.z,t.yaw,Math.atan((r-i)/2),0,0,0,0)}else kr(e,t);e.M.tail.emissiveIntensity=this.brk?5:.8,e.M.head.emissiveIntensity=ct.lamp?9:3}}dispose(){this.car.dispose()}},Pd=new Te,Vy=new Ge(0,0,0,"YXZ");function Tc(s,t,e,n,i,r,o,a,c,l,h=0){s.root.position.set(t,e,n),s.root.quaternion.setFromEuler(Vy.set(-r,i,h)),s.body.rotation.set(a,0,o);for(let u of s.wheels){let f=u.userData;u.rotation.y=f.front?l:0,f.spin.rotation.x=c}}function fu(){g.rivals.forEach(s=>s.dispose()),g.rivals=[]}function kr(s,t){Tc(s,t.x,t.y,t.z,t.yaw,t.pitch,0,0,t.wheelRot,t.steer,t.roll),s.wheels.forEach((e,n)=>{e.position.y=e.userData.base+t.wh[n].off})}var Id=[1.4,0,-1.4];function uu(s,t){let e=t.x-s.x,n=t.z-s.z;if(e*e+n*n>25||Math.abs(s.y-t.y)>1.6)return 0;let i=Math.sin(s.yaw),r=Math.cos(s.yaw),o=Math.sin(t.yaw),a=Math.cos(t.yaw),c=1.9,l=null;for(let y of Id)for(let _ of Id){let M=s.x+i*y-t.x-o*_,b=s.z+r*y-t.z-a*_,E=Math.hypot(M,b)||.01;E<c&&(c=E,l=[M/E,b/E,y,_])}if(!l)return 0;let[h,u,f,d]=l,p=(1.9-c)/2;s.x+=h*p,s.z+=u*p,t.x-=h*p,t.z-=u*p;let v=s.vx,m=s.vz,x=s.impulse(h,u,f,-.35,i,r,t.vx,t.vz);return t.impulse(-h,-u,d,-.35,o,a,v,m),x>1.5&&(s.hits.push([i*f-h*.95,r*f-u*.95,h,u,x,0]),t.hits.push([o*d+h*.95,a*d+u*.95,-h,-u,x,0])),x}function Ld(){for(let t of g.cops)uu(g.player,t.v);let s=g.rivals.filter(t=>!t.far);for(let t=0;t<s.length;t++){uu(g.player,s[t].ph);for(let e=t+1;e<s.length;e++)uu(s[t].ph,s[e].ph)}}function Gs(s,t,e,n,i,r,o,a){let c=Math.sin(t),l=Math.cos(t);return s.dent(e*l-n*c,a?.6:.58,e*c+n*l,i*l-r*c,i*c+r*l,o,a)}function Br(s,t){g.modeK=s;let e=wi[s].maps;g.mapK=e.includes(t)?t:e[0],g.event=s==="race"?g.mapK:s,he.mode=g.modeK,he.map=g.mapK,Bn(),g.state==="menu"&&gu()}function Gy(s){Br(wi[g.modeK].maps.includes(s)?g.modeK:s==="arena"?"demo":"race",s)}var Wy={home:"Frostline",modes:"Modes",maps:"Maps",cars:"Garage",settings:"Settings"};function Ji(s){g.viewK=s,Ze("[data-panel]").forEach(e=>{e.hidden=e.dataset.panel!==s}),pt("#title").textContent=Wy[s],pt("#back").hidden=s==="home",pt("#menu").dataset.view=s,pt("#go").hidden=s==="home"||s==="settings",pt("#go").textContent=g.flow&&s!=="cars"?"Next":"Start race",(!g.flow||s==="cars")&&(pt("#go").textContent=g.modeK==="race"?"Start race":`Start ${wi[g.modeK].name.toLowerCase()}`),s==="cars"?Lo():(g.world.garage||!ct.spot||s==="home")&&((g.world!==g.openWorld||!ct.home)&&Fd(),ct.home=!0),_i(g.car,g.modeK==="demo"&&s!=="cars"?g.kit:null),gu();let t=pt(`[data-panel=${s}] [aria-pressed=true]`)||pt(`[data-panel=${s}] button`);t&&t.focus({preventScroll:!0})}function gu(){Ze("[data-mode]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.mode===g.modeK)),Ze("[data-map]").forEach(s=>{s.setAttribute("aria-pressed",s.dataset.map===g.mapK),s.classList.toggle("off",!wi[g.modeK].maps.includes(s.dataset.map))}),pt("#modetext").textContent=wi[g.modeK].text,Ze(".best").forEach(s=>{s.textContent=kd()}),pt("#maptext").textContent=zs[g.mapK].text,pt("#kits").hidden=g.modeK!=="demo",pt("#sum").textContent=`${wi[g.modeK].name}, ${zs[g.mapK].name}, ${Ae[g.carI].name}`,g.viewK!=="home"&&g.viewK!=="settings"&&!(g.flow&&g.viewK!=="cars")&&(pt("#go").textContent=g.modeK==="race"?"Start race":`Start ${wi[g.modeK].name.toLowerCase()}`)}function Dd(){if(g.viewK==="home")return;let s=["modes","maps","cars"],t=s.indexOf(g.viewK);g.flow&&t>0?Ji(s[t-1]):(g.flow=!1,Ji("home"))}function du(){let s=["modes","maps","cars"],t=s.indexOf(g.viewK);g.flow&&t<2?Ji(s[t+1]):Ws(g.event)}function Ud(s){if(s.code==="Escape"||s.code==="Backspace"){Dd();return}let t=[...Ze(`[data-panel=${g.viewK}] button`),pt("#go")].filter(o=>o.offsetParent),e=t.indexOf(document.activeElement),n={ArrowUp:-1,KeyW:-1,ArrowDown:1,KeyS:1}[s.code]||0,i={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[s.code]||0;if(i&&g.viewK==="cars"){s.preventDefault(),mu(i);return}if(g.viewK==="maps"&&i&&(n=i),!n||!t.length)return;s.preventDefault();let r=t[(e+n+t.length)%t.length];r.focus(),(r.dataset.mode||r.dataset.map||r.dataset.car)&&r.click()}function pu(s){s===g.carI&&g.car||(g.carI=s,g.colI=-1,Ac(),g.world.garage&&Lo(),Po(),gu())}function mu(s){pu(ai[(ai.indexOf(g.carI)+s+ai.length)%ai.length])}function Nd(){pt("#kits .row").innerHTML=Object.entries($n).map(([s,t])=>`<button data-kit="${s}" aria-pressed="${s===g.kit}">${t.name}</button>`).join(""),pt("#kits p").textContent=$n[g.kit].text,Ze("[data-kit]").forEach(s=>{s.onclick=()=>{g.kit=he.kit=s.dataset.kit,Bn(),_i(g.car,g.kit),Nd()}})}function Po(){let s=Ae[g.carI],t=Math.max(...Ae.map(i=>i.top)),e=Math.max(...Ae.map(i=>i.acc));pt("#cname").textContent=s.name,pt("#ckind").textContent=s.kind;let n=[["Top speed",s.top/t,`${Math.round(s.top*3.6)} km/h`],["Acceleration",s.acc/e,""],["Road grip",(s.grip-.7)/.52,""],["Ice grip",s.ice/1.4,""]];pt("#stats").innerHTML=n.map(([i,r,o])=>`<div><span>${i}</span><em><u style="transform:scaleX(${J(r)})"></u></em><small>${o}</small></div>`).join(""),Ze("[data-col]").forEach(i=>i.setAttribute("aria-pressed",+i.dataset.col===g.colI)),pt("#classes").innerHTML=Mo.map(i=>`<button data-cls="${i}" aria-pressed="${i===s.cls}">${i}</button>`).join(""),Ze("[data-cls]").forEach(i=>{i.onclick=()=>pu(ai.find(r=>Ae[r].cls===i.dataset.cls))}),pt("#carlist").innerHTML=ai.filter(i=>Ae[i].cls===s.cls).map(i=>`<button data-car="${i}" aria-pressed="${i===g.carI}">${Ae[i].name}</button>`).join(""),Ze("[data-car]").forEach(i=>{i.onclick=()=>{let r=+i.dataset.car;pu(r);let o=pt(`[data-car="${r}"]`);o&&o.focus()}})}function Xy(s){let n=document.createElement("canvas");n.width=256,n.height=144;let i=n.getContext("2d"),r=g.openWorld;if(s==="arena"){i.fillStyle="#28303a",i.fillRect(0,0,256,144),i.translate(256/2,144/2),i.scale(.92,.92);for(let y=0;y<5;y++)i.strokeStyle=y%2?"#59636e":"#a2442a",i.lineWidth=5,i.beginPath(),i.arc(0,0,88-y*6,0,7),i.stroke();i.fillStyle="#737c86",i.beginPath(),i.arc(0,0,62,0,7),i.fill(),i.fillStyle="#d8b48e";for(let y of g.demo.w.boxes)i.fillRect(y.x0*.9,y.z0*.9,y.w,y.d);return n}let o=r.paths[s],a=1e9,c=-1e9,l=1e9,h=-1e9;for(let y=0;y<o.n;y++)a=Math.min(a,o.p[y*2]),c=Math.max(c,o.p[y*2]),l=Math.min(l,o.p[y*2+1]),h=Math.max(h,o.p[y*2+1]);let u=Math.max((c-a)/256,(h-l)/144)*1.22,f=(a+c)/2,d=(l+h)/2,p=y=>(y-f)/u+256/2,v=y=>(y-d)/u+144/2,m=i.createImageData(256,144);for(let y=0;y<144;y++)for(let _=0;_<256;_++){let M=(_-128)*u+f,b=(y-144/2)*u+d;if(Math.abs(M)>Dt-12||Math.abs(b)>Dt-12){m.data.set([58,68,80,255],(y*256+_)*4);continue}let E=r.raw(M,b),S=(r.raw(M-10,b-10)-r.raw(M+10,b+10))*3,A=r.dens[J(Math.round((b+Dt)/4),0,ie-1)*ie+J(Math.round((M+Dt)/4),0,ie-1)]/255;m.data.set(E<0?[70,132,156,255]:[J(150-S-A*88,24,235),J(162-S-A*72,34,240),J(176-S-A*84,40,246),255],(y*256+_)*4)}i.putImageData(m,0,0),i.fillStyle="#4c545e",i.fillRect(p(zt.x0),v(zt.z0),(zt.x1-zt.x0)/u,(zt.z1-zt.z0)/u),i.fillStyle="#c4b5a3";for(let y of r.boxes)y.solid&&i.fillRect(p(y.x0),v(y.z0),(y.x1-y.x0)/u,(y.z1-y.z0)/u);let x=(y,_,M,b,E)=>{i.strokeStyle=b,i.lineWidth=E,i.lineJoin="round",i.beginPath();for(let S=0;S<_;S++)i.lineTo(p(y[S*2]),v(y[S*2+1]));M&&i.closePath(),i.stroke()};for(let y of r.roads)x(y.a,y.n,y.closed,"#2b3038",2);return x(o.p,o.n,o.closed,"#101419",6),x(o.p,o.n,o.closed,"#ff5a1f",3.4),i.fillStyle="#fff",i.beginPath(),i.arc(p(o.p[0]),v(o.p[1]),4,0,7),i.fill(),n}function zd(){g.modeK=wi[he.mode]?he.mode:"race",Br(g.modeK,zs[he.map]?he.map:"city"),Nd(),pt("#modes").innerHTML=Object.entries(wi).map(([t,e])=>`<button data-mode="${t}">${e.name}</button>`).join(""),Ze("[data-mode]").forEach(t=>{t.onclick=()=>{Br(t.dataset.mode,g.mapK),_i(g.car,g.modeK==="demo"?g.kit:null)},t.ondblclick=du}),pt("#maps").innerHTML=Object.entries(zs).map(([t,e])=>`<button data-map="${t}"><span>${e.name}</span></button>`).join(""),Ze("[data-map]").forEach(t=>{t.prepend(Xy(t.dataset.map)),t.onclick=()=>Gy(t.dataset.map),t.ondblclick=du}),pt("#m-start").onclick=()=>Ws(g.event),pt("#m-new").onclick=()=>{g.flow=!0,Ji("modes")},Ze("[data-goto]").forEach(t=>{t.onclick=()=>{g.flow=!1,Ji(t.dataset.goto)}}),pt("#back").onclick=Dd,pt("#go").onclick=du,pt("#prev").onclick=()=>mu(-1),pt("#next").onclick=()=>mu(1),pt("#colors").innerHTML=yi.map((t,e)=>`<button data-col="${e}" aria-label="Paint ${e+1}" style="background:#${t.toString(16).padStart(6,"0")}"></button>`).join(""),Ze("[data-col]").forEach(t=>{t.onclick=()=>{g.colI=+t.dataset.col,g.car.M.paint.color.set(yi[g.colI]),he.color=g.colI,Bn(),Po()}}),Ze(".times").forEach(t=>{t.innerHTML=Object.entries(Jn).map(([e,n])=>`<button data-time="${e}">${n.name}</button>`).join("")}),Ze("[data-time]").forEach(t=>{t.onclick=()=>vs(t.dataset.time),t.setAttribute("aria-pressed",t.dataset.time===g.time)}),pt("#slowno").onclick=()=>{pt("#slow").hidden=!0},pt("#slowyes").onclick=()=>pt("[data-q=low]").click(),pt("#quality").innerHTML=Object.entries(bo).map(([t,e])=>`<button data-q="${t}" aria-pressed="${t===g.qk}">${e.name}</button>`).join(""),Ze("[data-q]").forEach(t=>{t.onclick=()=>{he.quality=t.dataset.q,Bn(),location.search="",location.search||location.reload()}});let s={reflections:"Planar reflections",dynamic:"Live car reflections",ripples:"Water ripples",shadows:"Soft shadows",sss:"Subsurface scattering",normals:"Normal maps",particles:"Particles",ao:"Ambient occlusion",vol:"Volumetric light",blur:"Motion blur",bloom:"Bloom",grade:"Colour grading"};pt("#fx").innerHTML=Object.entries(s).map(([t,e])=>`<label><input type="checkbox" data-fx="${t}" checked>${e}</label>`).join(""),Ze("[data-fx]").forEach(t=>{t.onchange=()=>xu(t.dataset.fx,t.checked?1:0)}),pt("#resume").onclick=()=>vu(!1),pt("#restart").onclick=()=>Ws(g.event),pt("#quit").onclick=Or,pt("#again").onclick=()=>Ws(g.event),pt("#rmenu").onclick=Or,Po()}function xu(s,t){wo[s]=t,s in g.post.on&&(g.post.on[s]=t),s==="reflections"&&(g.lakes.on=!!t,hn.uRefl.value=t,g.lakes.dirty=!0),s==="dynamic"&&(ct.dyn.on=!!t),s==="ripples"&&(ct.rip.on=!!t),s==="sss"&&(hn.uSSS.value=t),s==="normals"&&(hn.uNrm.value=t),s==="shadows"&&(g.sun.castShadow=!!t)}addEventListener("keydown",s=>{if(!(s.repeat&&!/Arrow|Space/.test(s.code))){if(vn[s.code]=!0,/Arrow|Space/.test(s.code)&&g.state!=="menu"&&s.preventDefault(),g.state==="menu"){Ud(s);return}if(s.code==="KeyR"&&Hd(),s.code==="KeyQ"&&g.world.arena&&g.demo.swap(),s.code==="KeyF"&&!g.world.arena&&(g.car.repair(),An("Repaired")),s.code==="KeyC"&&(g.camMode=(g.camMode+1)%3,ct.snapCam=!0),s.code==="KeyT"){let t=Object.keys(Jn);vs(t[(t.indexOf(g.time)+1)%t.length]),An(Jn[g.time].name)}(s.code==="Escape"||s.code==="KeyP")&&vu(g.state!=="pause")}});addEventListener("keyup",s=>{vn[s.code]=!1});addEventListener("blur",()=>{for(let s in vn)vn[s]=!1});addEventListener("pointerdown",s=>{s.button===0&&g.world&&g.world.arena&&g.state==="drive"&&(g.trigger=!0,s.target.id==="fire"&&s.preventDefault())});for(let s of["pointerup","pointercancel","blur"])addEventListener(s,()=>{g.trigger=!1});var Bd=()=>{let s=navigator.getGamepads&&[...navigator.getGamepads()].find(t=>t&&t.connected&&t.buttons.length>7);return ct.fire||g.trigger||!!vn.KeyE||!!(s&&(s.buttons[2].pressed||s.buttons[5].pressed))};function vu(s){s&&g.state!=="pause"&&g.state!=="done"?(ct.was=g.state,g.state="pause",pt("#pset").append(pt("#settings")),pt("#pause").hidden=!1):!s&&g.state==="pause"&&(g.state=ct.was,pt("#pause").hidden=!0)}function Od(s){let t=vn.KeyW||vn.ArrowUp?1:0,e=vn.KeyS||vn.ArrowDown?1:0,n=(vn.KeyA||vn.ArrowLeft?1:0)-(vn.KeyD||vn.ArrowRight?1:0),i=!!vn.Space,r=!1,o=navigator.getGamepads&&[...navigator.getGamepads()].find(a=>a&&a.connected&&a.buttons.length>7);if(o){let a=o.axes[0];Math.abs(a)>.12&&(n=-Math.sign(a)*Math.pow((Math.abs(a)-.12)/.88,1.4),r=!0),t=Math.max(t,o.buttons[7].value),e=Math.max(e,o.buttons[6].value),i=i||o.buttons[0].pressed}ct.auto&&({th:t,br:e,st:n,hb:i}=ct.auto(s)),g.world.arena&&(g.demo.me.dead||g.demo.count>0)&&(t=0,e=0,n=0,i=!0),g.race&&g.race.finish&&(t=0,e=.5),Tn.throttle=t,Tn.brake=e,Tn.hand=i,Tn.steer=r?n:Tn.steer+J(n-Tn.steer,-(n?4.2:6)*s,(n?4.2:6)*s)}function yu(){g.mode=null,g.world.arena&&Yy();for(let s of g.cops)s.car.dispose();g.cops=[],g.ghost&&g.ghost.car&&g.ghost.car.dispose(),g.ghost=null,xn.siren(0),pt("#pos").style.fontSize=""}function Vd(){if(g.ghost={rec:[],play:he[Do()]&&he[Do()].d,t:0,n:0},g.ghost.play){g.ghost.car=qi(Ae[he[Do()].c]||Ae[0],10476799);for(let s of Object.values(g.ghost.car.M))s.transparent=!0,s.opacity=.32,s.depthWrite=!1;g.ghost.car.root.traverse(s=>{s.castShadow=!1}),g.scene.add(g.ghost.car.root)}}function Gd(){let s=g.player,t=(c,l)=>Math.round(c*l)/l;!g.race.finish&&g.race.t>=g.ghost.n*.2&&(g.ghost.n++,g.ghost.rec.push(t(s.x,10),t(s.y,100),t(s.z,10),t(s.yaw,1e3)));let e=g.ghost.play;if(!e)return;let n=g.race.t/.2,i=Math.min(e.length/4-2,Math.floor(n)),r=J(n-i),o=i*4,a=o+4;Tc(g.ghost.car,st(e[o],e[a],r),st(e[o+1],e[a+1],r),st(e[o+2],e[a+2],r),e[o+3]+Math.atan2(Math.sin(e[a+3]-e[o+3]),Math.cos(e[a+3]-e[o+3]))*r,0,0,0,n*9,0)}function Hr(s,t){if(g.world!==s){if(g.world===g.openWorld)for(let e of ct.open)e.userData.show=e.visible,e.visible=!1;if(g.world.garage&&g.garage.show(!1),g.world=g.player.w=s,s===g.openWorld){for(let e of ct.open)e.visible=e.userData.show;g.forest.last.set(1e9,0)}s.garage&&g.garage.show(!0),g.lakes.arena=t||null,vs(g.time),ct.dyn.full=!0,g.tracks.clear()}}function qy(){Hr(g.demo.w,g.demo.view.floor),g.demo.start(g.player,g.car,g.kit),pt("#demo").hidden=!1,pt("#racebox").hidden=!1,ct.dyn.full=!0,ct.snapCam=!0,g.camYaw=g.player.yaw}function Yy(){let s=g.demo.me;s&&s.car.M.paint.color.setHex(s.paint),g.demo.stop(),Hr(g.openWorld),g.player.setSpec(Ae[g.carI]),g.car.gun&&(g.car.gun.visible=g.car.pod.visible=!1),pt("#demo").hidden=!0}function Wd(s,t,e){let n=he.best_kills||0;t>n&&(he.best_kills=t,Bn()),Rc(s===1?"Last word: you won":`Finished ${s} of ${e.length}`,`${t} wrecked`,t>n?"New personal best":`Best ${n}. ${e[0].name} led with ${e[0].kills}.`)}function Xd(s,t){let e={};g.mode={k:s,left:t.mode,score:0,chain:0,mult:1,heat:0,next:4,trail:[],tn:0},pt("#racebox").hidden=!1,pt("#pos").style.fontSize="52px",g.state="drive",s==="demo"?qy():s==="drift"?(g.player.reset(-420,300,1.2),g.player.vx=Math.sin(1.2)*13,g.player.vz=Math.cos(1.2)*13,An("Drift!",1.5)):(g.world.paths.city.at(40,e),g.player.reset(e.x,e.z,e.yaw),An("Run!",1.5))}function Rc(s,t,e){g.state="done",pt("#rtitle").textContent=s,pt("#rtime").textContent=t,pt("#rbest").textContent=e,pt("#result").hidden=!1}function qd(s){let t=g.player,e=g.mode;if(e.k==="demo"){g.demo.update(s,Bd(),g.clock),pt("#rt").textContent=Mi(Math.max(0,g.demo.left)),pt("#pos").textContent=g.demo.me?g.demo.me.kills:0,pt("#lap").textContent="wrecked";return}if(e.left-=s,pt("#rt").textContent=Mi(Math.max(0,e.left)),e.k==="drift"){let i=t.speed>4&&t.vF>0?Math.abs(Math.atan2(t.vS,t.vF)):0;if(i>.16&&i<1.5&&!t.air&&t.surf===2?(e.chain+=i*t.speed*s*22,e.hold=.9,e.mult=1+Math.min(4,Math.floor(e.chain/350))):e.chain&&(e.hold-=s)<=0&&(e.score+=Math.round(e.chain*e.mult),An(`+${Math.round(e.chain*e.mult)}`,1),e.chain=0,e.mult=1),t.hits.length&&(e.chain=0,e.mult=1),pt("#pos").textContent=e.score,pt("#lap").textContent=e.chain?`Slide ${Math.round(e.chain)} x${e.mult}`:"Slide to score",e.left<=0){e.score+=Math.round(e.chain*e.mult);let o=he.best_score||0;e.score>o&&(he.best_score=e.score,Bn()),Rc("Time up",String(e.score),e.score>o?"New high score":`Best ${o}`)}return}if((e.tn+=s)>.12&&(e.tn=0,e.trail.push(t.x,t.z),e.trail.length>700)){e.trail.splice(0,2);for(let i of g.cops)i.ti=Math.max(0,i.ti-2)}(e.next-=s)<0&&g.cops.length<4&&(e.next=24,$y(),An(g.cops.length>1?"More units":"Police!",1.4));let n=1e9;for(let i of g.cops)Zy(i,s),n=Math.min(n,Math.hypot(i.v.x-t.x,i.v.z-t.z));if(e.heat=J(e.heat+(n<7.5&&t.speed<4?s/3:-s/2)),pt("#pos").textContent=`${g.cops.length} unit${g.cops.length===1?"":"s"}`,pt("#lap").textContent=e.heat>.02?`Busted ${Math.round(e.heat*100)}%`:n<1e8?`Nearest ${Math.round(n)} m`:"Get moving",xn.siren(g.cops.length?J(1-n/130):0),e.heat>=1){let i=Eo.chase.mode-e.left;xn.siren(0),Rc("Busted",Mi(i),"You were boxed in. Keep moving.")}else e.left<=0&&(xn.siren(0),Rc("You got away",`${g.cops.length} units`,`Damage ${Math.round(g.car.damage*100)}%`))}function $y(){let s=g.mode.trail,t=Math.max(0,s.length-90-g.cops.length*8)&-2,e=Ae[4-g.cops.length%2],n={v:new Ki({...e,acc:e.acc*1.08,grip:e.grip*1.08,ice:1.3,awd:.45,drift:.8},g.world),car:qi(e,15922422),ti:t,stuck:0,ctl:{}},i=new Fe;n.red=new ge,n.blue=new ge;for(let[o,a]of[[-1,n.red],[1,n.blue]]){let c=new Wt(new te(.5,.12,.24),a);c.position.set(o*.28,e.H+.07,(e.cabin[1]+e.cabin[2])/2),i.add(c)}n.car.body.add(i),new ge().dispose(),g.scene.add(n.car.root),g.cops.push(n),Yd(n,t)}function Yd(s,t){let e=g.mode.trail,n=e[t],i=e[t+1],r=Math.min(e.length-2,t+6);s.v.reset(n,i,r>t?Math.atan2(e[r]-n,e[r+1]-i):g.player.yaw),s.ti=t,s.stuck=0}function Zy(s,t){let e=s.v,n=g.player,i=g.mode.trail,r=Math.hypot(n.x-e.x,n.z-e.z),o,a;if(r<26)o=n.x+n.vx*.35,a=n.z+n.vz*.35,s.ti=Math.max(0,i.length-2);else{for(;s.ti<i.length-2&&Math.hypot(i[s.ti]-e.x,i[s.ti+1]-e.z)<7+e.speed*.4;)s.ti+=2;o=i[s.ti]??n.x,a=i[s.ti+1]??n.z}let c=Math.atan2(o-e.x,a-e.z)-e.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let l=r<26?n.speed+7:J(34-Math.abs(c)*30,9,44);s.stuck=e.speed<1.5&&r>9?s.stuck+t:0;let h=s.stuck>.8&&s.stuck<2.2,u=s.ctl;for(u.throttle=!h&&e.speed<l?1:0,u.brake=h||e.speed>l+4?1:0,u.steer=J(c*2.6,-1,1)*(h?-1:1),u.hand=!1,(s.stuck>3.2||r>260)&&Yd(s,Math.max(0,i.length-80)&-2),s.acc=Math.min((s.acc||0)+t,.1);s.acc>=1/120;)s.acc-=1/120,e.step(1/120,u);for(let d of e.hits)Gs(s.car,e.yaw,...d);e.hits.length=0,e.bump=e.landed=0,kr(s.car,e);let f=Math.sin(g.clock*14)>0;s.red.color.setRGB(...f?[9,.3,.2]:[.25,.02,.02]),s.blue.color.setRGB(...f?[.02,.03,.25]:[.3,.8,11]),s.car.M.head.emissiveIntensity=ct.lamp?9:3;for(let d of g.cops)if(d!==s){let p=e.x-d.v.x,v=e.z-d.v.z,m=Math.hypot(p,v)||.01;m<2.6&&(e.x+=p/m*(2.6-m)*.5,e.z+=v/m*(2.6-m)*.5)}}var Uo=-3e3,Ri=-3e3,No=5.4,Cc=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new Qt(n,3)),s},Dn=(s,t,e,n,i,r,o)=>Cc(new te(s,t,e).translate(n,i,r),o),Ky=(s,t,e,n,i,r,o=16)=>Cc(new jt(s,s,t,o).translate(e,n,i),r),_u=class{constructor(t){this.garage=!0,this.W=t*No/2+1.5}raw(){return 0}ground(t,e,n){return n.h=0,n.surf=0,n.rd=99,n}hit(){}inBuilding(t,e,n){return Math.abs(t-Uo)>this.W-n||e-Ri<-5.4+n||e-Ri>9.4-n}},Ic=class{constructor(t,e,n,i,r){this.order=i,this.make=r,this.scene=e;let o=i.length,a=this.w=new _u(o),c=a.W,l=this.G=new Fe,h=$e(4);l.position.set(Uo,0,Ri),l.visible=!1,e.add(l),this.cars=[];let u=(R,D,N=!1)=>{let k=new Wt(R,D);return k.castShadow=N,k.receiveShadow=!0,l.add(k),k},f=ri({vertexColors:!0,roughness:.55,metalness:.15,side:me}),d=[],p=[],v=(R,D,N,k,V,O,tt=0)=>p.push(new te(R,D,N).rotateY(tt).translate(k,V,O).toNonIndexed());d.push(Dn(c*2,4.6,.2,0,2.3,-5.6,7173760),Dn(c*2,4.6,.2,0,2.3,9.6,5857642),Dn(.2,4.6,15.4,-c,2.3,2,6515829),Dn(.2,4.6,15.4,c,2.3,2,6515829),Dn(c*2,.2,15.4,0,4.7,2,3817544),Dn(c*2,.5,.06,0,.25,-5.47,2304045));for(let R of[-3.6,7.2])d.push(Cc(new jt(.22,.22,c*2,14).rotateZ(Math.PI/2).translate(0,4.35,R),7897739));for(let R=0;R<o;R++){let D=this.bayX(R)-Uo;for(let V=0;V<13;V++)d.push(Dn(3.3,.2,.05,D,.6+V*.23,-5.44+V%2*.012,9213342));d.push(Dn(.12,3.3,.12,D-1.72,1.9,-5.4,1514271),Dn(.12,3.3,.12,D+1.72,1.9,-5.4,1514271));let N=D+No/2;d.push(Dn(.36,4.6,.36,N,2.3,-5.2,8095119),Dn(.4,.9,.4,N,.45,-5.2,13193247));let k=[10234390,2574962,2764597][R%3];d.push(Dn(1,.95,.5,D-2.3+.1,.55,-5,k),Dn(1.04,.05,.54,D-2.2,1.05,-5,10133928));for(let V=0;V<4;V++)d.push(Dn(.8,.02,.03,D-2.2,.28+V*.2,-4.73,13028562));for(let V=0;V<4;V++)d.push(Cc(new qe(.25,.1,8,18).rotateX(Math.PI/2).translate(D+2.05,.12+V*.2,-4.95),1053204));h()<.6&&d.push(Ky(.29,.88,D+1.45,.44,-5.05,[3107404,11549212][R%2])),v(3.2,.05,.05,D,3.62,-5.36);for(let[V,O]of[[0,0],[-1.35,0],[1.35,0],[0,2.6],[-1.35,2.6],[1.35,2.6],[-.675,1.3],[.675,1.3]])for(let tt=0;tt<6;tt++){let G=tt/6*6.2832;v(.8,.05,.06,D+V+Math.cos(G)*.72,4.42,O+Math.sin(G)*.72,-G+Math.PI/2)}}u(de(d),f),this.led=new ge({color:new Pt(7,7.4,8.2)});let m=u(de(p),this.led);m.receiveShadow=!1;let x=document.createElement("canvas");x.width=1024,x.height=96;let y=x.getContext("2d");y.fillStyle="#101317",y.fillRect(0,0,1024,96),y.fillStyle="#ff5a1f",y.fillRect(0,84,1024,12),y.fillStyle="#f0f4f7",y.font="700 66px Bahnschrift, Arial Narrow, sans-serif",y.textBaseline="middle",y.fillText("FROSTLINE  GARAGE",26,44);let _=new gn(x);_.colorSpace=Se,_.wrapS=mn,_.repeat.set(Math.round(c/3.4),1);let M=u(new Ce(c*2,.62).translate(0,4.1,-5.46),new ge({map:_,color:11579568}));M.receiveShadow=!1;let b=n.asphalt||n.road,E=Ie(new oe({color:16777215}),R=>{R.uniforms.tP={value:b.pack},R.uniforms.tS={value:n.snow.pack},R.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),R.fragmentShader=`uniform sampler2D tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR; vec3 gN;
`+R.fragmentShader.replace("#include <map_fragment>",`vec2 p = vW.xz - vec2( ${Uo}., ${Ri}. ); vec4 a = texture2D( tP, p * .4 ), n = texture2D( tS, p * .045 ), m = texture2D( tS, p.yx * .21 );
          vec3 b = vec3( .115, .12, .128 ) * ( .72 + .6 * n.x ) * ( .9 + .25 * m.y ); float bx = abs( fract( p.x / ${No} + ${o%2?"0.":".5"} ) - .5 ) * ${No}, ln = smoothstep( .05, .035, bx ) * step( p.y, 2.9 ) * step( -3., p.y );
          b = mix( b, vec3( .62, .3, .08 ), ln * ( .6 + .3 * m.y ) ); vec2 jt = abs( fract( p / 2.7 ) - .5 ) * 2.7; b *= 1. - .35 * smoothstep( .012, .004, min( jt.x, jt.y ) );
          gR = mix( .1, .3, n.y * m.x ); gN = normalize( vec3( ( n.xy - .5 ) * .03 + ( a.xy - .5 ) * .03, 1. ).xzy ); diffuseColor.rgb = b;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .05 + .95 * pow( 1. - saturate( dot( V, gN ) ), 5. ); reflectedLight.indirectSpecular = textureLod( tRefl, vR.xy / vR.w + gN.xz * .12, gR * 7. ).rgb * min( fr + .1, 1. ); }")},"garagefloor");this.floor=u(new Ce(c*2,15.4).rotateX(-Math.PI/2).translate(0,0,2),E);let S=new gi,A=new ge({color:1382428,side:an});S.add(new Wt(new te(26,4.6,15).translate(0,1.4,2),A));let T=[];for(let R=-10.8;R<=10.8;R+=1.35)for(let D of[0,2.6])T.push(new te(.95,.05,.5).translate(R,3.5,D));S.add(new Wt(de(T),new ge({color:new Pt(7,7.4,8.2)})),new Wt(new te(24,.5,.05).translate(0,2.4,9),new ge({color:new Pt(2.2,2.1,2)})));let w=new us(t);this.env=w.fromScene(S,.02).texture,this.look={...Jn.noon,sun:[1,.97,.92],sunI:1.6,exp:.95,vol:0,night:0,grade:{lift:[0,.002,.006],gamma:[1,1,1],gain:[1.02,1,1],sat:1.1,con:1.08}},this.dir=new U(.28,1,.42).normalize()}bayX(t){return Uo+(t-(this.order.length-1)/2)*No}light(t,e){return t.environment=this.env,t.environmentIntensity=1.15,t.fog.density=0,e.color.setRGB(...this.look.sun),e.intensity=this.look.sunI,this.dir.clone()}fill(t){let e=this.order.findIndex((n,i)=>!this.cars[i]);if(e>=0){let n=this.make(this.order[e]);n.root.position.set(this.bayX(e),0,Ri),n.root.rotation.y=.5,this.scene.add(n.root),this.cars[e]=n}return this.cars.forEach((n,i)=>{n.root.visible=this.G.visible&&this.order[i]!==t}),e>=0}show(t){this.G.visible=t;for(let e of this.cars)e&&(e.root.visible=t)}};function Fd(){if(!ct.spot){let s=1e9,t=0,e=0;for(let n=0;n<6.28;n+=.05)for(let i=280;i<470;i+=6){let r=-350+Math.cos(n)*i,o=250+Math.sin(n)*i,a=g.openWorld.raw(r,o),c=Math.abs(a+1.4)+Math.abs(n-.6)*.8;c<s&&(s=c,t=r,e=o)}ct.spot=[t,e,Math.atan2(-350-t,250-e)+.9]}Hr(g.openWorld),g.player.reset(...ct.spot),ct.snapCam=!0}function Lo(){let s=g.world.garage;Hr(g.garage.w,g.garage.floor),g.player.reset(g.garage.bayX(ai.indexOf(g.carI)),Ri,.5),s||(ct.snapCam=!0,g.drag=0),ct.dyn.full=!0}function Or(){yu(),g.car.repair(),g.player.hits.length=0,pt("[data-panel=settings]").prepend(pt("#settings")),g.state="menu",g.race=null,fu(),ct.brk.reset(),g.openWorld.extra=[],ct.gates.count=0,ct.arch.visible=!1,g.tracks.clear(),g.flow=!1,pt("#menu").hidden=!1,pt("#hud").hidden=!0,pt("#pause").hidden=!0,pt("#result").hidden=!0,Ji("home")}function Ws(s){yu(),ct.brk.reset(),g.openWorld.extra=[],g.car.repair(),g.player.hits.length=0,zs[s]?Br("race",s):Br(s,g.mapK),g.event=s;let t=s==="trial"?{...Eo[g.mapK],solo:!0,laps:1}:Eo[s];Hr(g.openWorld),_i(g.car,s==="demo"?g.kit:null),fu(),g.race=null,xn.start(),pt("#menu").hidden=pt("#pause").hidden=pt("#result").hidden=!0,pt("#hud").hidden=!1,pt("#msg").textContent="",g.tracks.clear(),ct.snapCam=!0,document.activeElement&&document.activeElement.blur(),ct.gates.count=0,ct.arch.visible=!1;let e={};if(s==="free"){let n=g.world.paths.loop,i=g.world.paths.city;g.world.paths[g.mapK].at(g.mapK==="forest"?60:30,e),g.player.reset(e.x-Math.cos(e.yaw)*3,e.z+Math.sin(e.yaw)*3,e.yaw);let o=Ae.filter(c=>c.sedan),a=o.length;for(let c=0;c<6;c++){let l=c%2,h=new Fr(o[c%a],yi[(c*3+2)%8],n,n.len*(.72+.03+c*.045+(c>3?.3:0))%n.len,-3,.6+.05*c,4,l?-1:1);h.prof=h.prof.map(u=>Math.min(u,19+c)),g.rivals.push(h)}for(let c=0;c<3;c++){let l=new Fr(o[(c+1)%a],yi[(c*3+4)%8],i,i.len*(.12+c*.3),-3,.8,4);l.prof=l.prof.map(h=>Math.min(h,11)),g.rivals.push(l)}g.state="drive",pt("#racebox").hidden=!0,An("Free roam",2)}else if(t.mode)Xd(s,t);else{let n=g.world.paths[t.path],i=n.closed?70:30;n.at(i-6,e),g.player.reset(e.x+Math.cos(e.yaw)*-2.4,e.z+Math.sin(e.yaw)*2.4,e.yaw),g.race={e:t,p:n,laps:t.laps,idx:e.i,dist:i-6,t:0,start:i+34,count:3.99,finish:0,off:0,lap:1},g.race.end=n.closed?g.race.start+n.len*t.laps:n.len-30,t.solo&&Vd();let r=Ae[g.carI],o=Ae.filter(f=>f!==r).sort((f,d)=>Math.abs(f.top-r.top)-Math.abs(d.top-r.top));for(let f=0;f<(t.solo?0:5);f++)g.rivals.push(new Fr(o[f%o.length],yi[(f*3+1)%8],n,i+.5+f*6.5,f%2?-2.4:2.4,.9+.035*(f*2%5),t.alat));let a=new Ht,c={},l=t.path==="ice"?8.5:7.6,h=0,u=t.path==="ice"?26:n.len/55;for(let f=g.race.start;f<Math.min(n.len,g.race.end+1)&&h<118;f+=u){n.at(f,e);for(let d of[-1,1]){let p=e.x+Math.cos(e.yaw)*l*d,v=e.z-Math.sin(e.yaw)*l*d;ct.gates.setMatrixAt(h++,a.makeScale(1,t.path==="ice"?.35:.5,1).setPosition(p,g.world.ground(p,v,c).h-.1,v))}}ct.gates.count=h,ct.gates.instanceMatrix.needsUpdate=!0,ct.brk.setGates(h),n.at(g.race.start,e),$d(e),g.state="count",pt("#racebox").hidden=!1}}function $d(s){ct.arch.visible=!0,ct.arch.position.set(s.x,g.world.ground(s.x,s.z,{}).h-.3,s.z),ct.arch.rotation.y=s.yaw}function Hd(){let s={};if(g.world.arena){if(!g.demo.me.dead&&g.player.speed<6){let t=Math.atan2(3e3-g.player.x,3e3-g.player.z);g.player.reset(g.player.x+Math.sin(t)*2,g.player.z+Math.cos(t)*2,t),ct.snapCam=!0}return}if(g.race)g.race.p.at(g.race.dist,s),g.player.reset(s.x,s.z,s.yaw);else{let t=1e9,e;for(let n of[g.world.paths.loop,g.world.paths.forest,g.world.paths.link])for(let i=0;i<n.n;i+=2){let r=Math.hypot(n.p[i*2]-g.player.x,n.p[i*2+1]-g.player.z);r<t&&(t=r,e=[n.p[i*2],n.p[i*2+1],n.yaw[i]])}g.player.reset(...e)}g.tracks.clear(),ct.snapCam=!0}function Zd(s){let t=g.race.p;if(g.state==="count"){let r=Math.ceil(g.race.count);g.race.count-=s;let o=Math.ceil(g.race.count);(r!==o||!g.race.said)&&(g.race.said=1,o>0&&(An(String(o),1),xn.beep(440))),g.race.count<=0&&(g.state="drive",An("GO",1),xn.beep(880,.4));return}g.race.finish||(g.race.t+=s);let e=g.race.idx,n=1e9;for(let r=-12;r<=24;r++){let o=t.i(g.race.idx+r),a=Math.hypot(t.p[o*2]-g.player.x,t.p[o*2+1]-g.player.z);a<n&&(n=a,e=g.race.idx+r)}if(t.closed||(e=J(e,0,t.n-1)),n<34?(g.race.dist+=(e-g.race.idx)*t.step,g.race.idx=e,g.race.off=0):g.race.off+=s,g.race.off>1.5)pt("#warn").hidden=!1;else{let r=t.at(g.race.dist,{}),o=Math.cos(r.yaw-g.player.yaw);pt("#warn").hidden=!(o<-.5&&g.player.speed>5)}pt("#warn").textContent=g.race.off>1.5?"Off the course. Press R to return.":"Wrong way";for(let r of g.rivals)!r.done&&r.s>=g.race.end-(t.closed?0:4)&&(r.done=g.race.t);g.race.pos=1+g.rivals.filter(r=>g.race.finish?r.done&&r.done<g.race.finish:r.s>g.race.dist).length;let i=J(Math.floor((g.race.dist-g.race.start)/t.len)+1,1,g.race.laps);if(i>g.race.lap&&(g.race.lap=i,An(i===g.race.laps?"Final lap":`Lap ${i}`),xn.beep(660,.25)),!t.closed&&g.race.dist>500&&!g.race.moved&&(g.race.moved=1,$d(t.at(g.race.end,{}))),!g.race.finish&&g.race.dist>=g.race.end){g.race.finish=g.race.t;let r=Pc(),o=he[r],a=!o||g.race.t<o;a&&(he[r]=g.race.t,g.ghost&&(he[Do()]={c:g.carI,d:g.ghost.rec}),Bn()),pt("#rtitle").textContent=g.race.e.solo?"Run complete":g.race.pos===1?"You won":`Finished ${["","1st","2nd","3rd","4th","5th","6th"][g.race.pos]}`,pt("#rtime").textContent=Mi(g.race.t),pt("#rbest").textContent=a?"New personal best":`Best ${Mi(o)}`,setTimeout(()=>{g.race&&g.race.finish&&(pt("#result").hidden=!1)},1600),xn.beep(990,.6)}}var Pc=()=>g.event==="trial"&&g.mapK!=="forest"?`best_trial_${g.mapK}`:`best_${g.event}`,Do=()=>g.mapK==="forest"?"ghost":`ghost_${g.mapK}`;function Jd(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),i=Ei/256;for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=a*i-Dt,l=o*i-Dt,h=g.world.raw(c,l),u=(g.world.raw(c-14,l-14)-g.world.raw(c+14,l+14))*2.2,f=(o*256+a)*4,d=g.world.dens[Math.round(o*i/4)*ie+Math.round(a*i/4)]/255,p=h<0?[74,138,160]:[J(128-u-d*42,40,225),J(140-u-d*30,50,232),J(152-u-d*40,60,240)];n.data.set([...p,255],f)}e.putImageData(n,0,0),e.fillStyle="#123f52";for(let[o,a,c]of Bs)e.beginPath(),e.arc((o+Dt)/i,(a+Dt)/i,c*.86/i,0,7),e.fill();e.strokeStyle="#1a1e24",e.lineWidth=2.4;for(let o of g.world.roads){e.beginPath();for(let a=0;a<=o.n;a++){let c=a%o.n*2;if(a===o.n&&!o.closed)break;e.lineTo((o.a[c]+Dt)/i,(o.a[c+1]+Dt)/i)}e.stroke()}let r=o=>(o+Dt)/i;e.fillStyle="#59626d",e.fillRect(r(zt.x0),r(zt.z0),(zt.x1-zt.x0)/i,(zt.z1-zt.z0)/i),e.fillStyle="#c9b8a4";for(let o of g.world.boxes)o.solid&&e.fillRect(r(o.x0),r(o.z0),(o.x1-o.x0)/i,(o.z1-o.z0)/i);return t}function An(s,t=1.2){pt("#msg").textContent=s,pt("#msg").classList.add("on"),g.flashT=t}function jd(s){if(g.flashT>0&&(g.flashT-=s)<=0&&pt("#msg").classList.remove("on"),g.hudT+=s,g.hudT<.05)return;g.hudT=0;let t=g.player;if(pt("#kmh").textContent=Math.round(t.speed*3.6),pt("#gear").textContent=t.gear||"R",pt("#rev").style.transform=`scaleX(${t.rpm})`,pt("#dmg").textContent=g.car.damage>.01?`Damage ${Math.round(g.car.damage*100)}%`:"",pt("#rev").classList.toggle("hot",t.rpm>.88),pt("#surf").textContent=t.air?"Airborne":["Asphalt","Snow","Ice","Water"][t.surf],g.race?(pt("#pos").textContent=g.race.pos||6,pt("#lap").textContent=g.race.laps>1?`Lap ${g.race.lap} of ${g.race.laps}`:`${Math.round(J((g.race.dist-g.race.start)/(g.race.end-g.race.start))*100)}% complete`,pt("#rt").textContent=Mi(g.race.t)):pt("#warn").hidden=!0,g.world.arena){let a=pt("#map"),c=a.getContext("2d");g.demo.map(c,a.width),Kd(c,a.width);return}let e=pt("#map"),n=e.getContext("2d"),i=e.width,r=.62,o=256/Ei;if(n.save(),n.clearRect(0,0,i,i),n.beginPath(),n.arc(i/2,i/2,i/2-1,0,7),n.clip(),n.translate(i/2,i*.62),n.rotate(t.yaw+Math.PI),n.scale(r/o*.25,r/o*.25),n.translate(-(t.x+Dt)*o,-(t.z+Dt)*o),n.drawImage(ct.map,0,0),g.race){n.strokeStyle="#ff5a1f",n.lineWidth=2,n.beginPath();for(let a=0;a<g.race.p.n;a+=3)n.lineTo((g.race.p.p[a*2]+Dt)*o,(g.race.p.p[a*2+1]+Dt)*o);g.race.p.closed&&n.closePath(),n.stroke()}for(let a of g.rivals)n.fillStyle="#fff",n.strokeStyle="#111",n.lineWidth=.8,n.beginPath(),n.arc((a.x+Dt)*o,(a.z+Dt)*o,2.3,0,7),n.fill(),n.stroke();n.restore(),Kd(n,i)}function Kd(s,t){s.fillStyle="#ff5a1f",s.strokeStyle="#fff",s.lineWidth=2,s.beginPath(),s.moveTo(t/2,t*.62-10),s.lineTo(t/2+7,t*.62+8),s.lineTo(t/2-7,t*.62+8),s.closePath(),s.fill(),s.stroke()}function kd(){let s=g.event==="demo"?he.best_kills&&`${he.best_kills} wrecked`:g.event==="drift"?he.best_score&&`${he.best_score} points`:he[Pc()]&&Mi(he[Pc()]);return s&&g.event!=="free"&&g.event!=="chase"?`Best ${s}`:""}var Qd=new Ht,Jy=new oi;function tp(){let s=0,t=(e,n,i,r,o)=>{let a=g.world.ground(n,i,{}),c=1-J((o-a.h)/1.5);Qd.compose(pe.set(n,Math.max(a.h,o)*1+.03,i),Pd.copy(e.root.quaternion),Jy.set(e.spec.W*1.25*c+.01,1,e.spec.L*1.12*c+.01)),ct.blob.setMatrixAt(s++,Qd)};if(t(g.car,g.player.x,g.player.z,g.player.yaw,g.player.y),g.world.arena)for(let e of g.demo.f)e.ai&&t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of g.cops)t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of g.rivals)s<12&&t(e.car,e.x,e.z,e.yaw,e.y);ct.blob.count=s,ct.blob.instanceMatrix.needsUpdate=!0}function ep(s){for(let r of g.player.hits)if(Gs(g.car,g.player.yaw,...r))for(let o=0;o<10;o++)g.spray.emit(g.player.x+r[0],g.player.y+.6,g.player.z+r[1],r[2]*3+(Math.random()-.5)*6,1.5+Math.random()*3,r[3]*3+(Math.random()-.5)*6,.18,.8,.7);g.player.hits.length=0;let t=g.player,e=Math.sin(t.yaw),n=Math.cos(t.yaw),i=()=>Math.random()-.5;if(t.bump>.05){g.shake=Math.max(g.shake,t.bump),xn.thump(t.bump);for(let r=0;r<14*t.bump;r++)g.spray.emit(t.x+i()*2,t.y+.8,t.z+i()*2,i()*7,2+Math.random()*3,i()*7,.5,.7,.8);t.bump=0}if(t.landed){g.shake=Math.max(g.shake,t.landed*.7);for(let r=0;r<18;r++)g.spray.emit(t.x+i()*2,t.y+.2,t.z+i()*3.5,t.vx*.5+i()*6,1+Math.random()*2,t.vz*.5+i()*6,.7,.55,.9);t.landed=0}for(let r=0;r<4;r++){let o=t.wh[r],a=r%2?-1:1,c=o.x,l=o.z,h=o.n>.3&&!t.air,u=J(o.slip,0,1.3),f=o.surf===3,d=f?0:o.surf===0?u*.85:o.surf===1?.26+u*.2:.12+u*.4;if(g.tracks.add(r,c,o.h,l,n,-e,d,h&&t.speed>.6&&d>.06,o.surf,t.s.tw*(o.surf===1?.62:.5)),r<2&&o.slip<.3&&!f)continue;let v=(h?(f?t.speed*.05:o.surf===1?t.speed*.022:t.speed*.0045)+u*t.speed*.014+(r>1?t.wspin*1.1:0):0)*s*60;v=Math.floor(v)+(Math.random()<v%1?1:0);for(let m=0;m<Math.min(v,4);m++)g.spray.emit(c+i()*.4,o.h+.12,l+i()*.4,t.vx*.42+i()*2.6+n*a*(t.slip*3+(f?1.5+t.speed*.12:0)),1.1+Math.random()*(1.4+t.speed*.035),t.vz*.42+i()*2.6-e*a*(t.slip*3+(f?1.5+t.speed*.12:0)),.35+Math.random()*.5,o.surf===0?.24:.42,.5+Math.random()*.6)}(ct.lamp||Math.random()<.3)&&t.speed<14&&Math.random()<s*14&&g.spray.emit(t.x-e*t.s.L/2,t.y+.3,t.z-n*t.s.L/2,t.vx-e*.8,.9,t.vz-n*.8,.16,.16,1.1);for(let r of g.rivals)r.v>8&&Math.random()<s*22&&Math.hypot(r.x-t.x,r.z-t.z)<90&&g.spray.emit(r.x-Math.sin(r.yaw)*1.8+i()*1.5,r.y+.15,r.z-Math.cos(r.yaw)*1.8+i()*1.5,Math.sin(r.yaw)*r.v*.4,1.4,Math.cos(r.yaw)*r.v*.4,.6,.3,.9)}var Mu=new oi(1e6,0,0);function np(s){let t=g.player,e=ct.rip,n=Math.sin(t.yaw),i=Math.cos(t.yaw),r=Math.min(1,t.speed/14);if(t.speed>.4){for(let a=0;a<4;a++)t.wh[a].surf===3&&e.drop(t.wh[a].x,t.wh[a].z,.5,-.012-.03*r);let o=t.s.L*.42;Hn(t.x+n*o,t.z+i*o)>1&&(e.drop(t.x+n*(o+.4),t.z+i*(o+.4),1.1,.05*r),e.drop(t.x-n*o,t.z-i*o,1.1,-.03*r))}if(Math.random()<s*5){let o=t.x+(Math.random()-.5)*50,a=t.z+(Math.random()-.5)*50;Hn(o,a)>1&&e.drop(o,a,.45,.09)}e.update(t.x,t.z,s)}addEventListener("pointerdown",s=>{g.state==="menu"&&s.target.id==="view"&&(g.dragX=s.clientX)});addEventListener("pointermove",s=>{g.dragX!==null&&(g.drag-=(s.clientX-g.dragX)*.006,g.dragX=s.clientX)});addEventListener("pointerup",()=>{g.dragX=null});function sp(s,t){if(ct.eye){let d=ct.eye;g.cam.position.set(...d.p),g.cam.lookAt(...d.t),g.cam.fov=d.f||40,g.cam.updateProjectionMatrix();return}let e=g.player,n=e.speed||0;if(t){let d=g.world.garage,p=innerWidth>700;g.orbit+=d?0:s*.07;let v=d?.12+Math.sin(g.clock*.16)*.2+g.drag:g.orbit+g.drag,m=d?7.1:6.4+Math.sin(g.orbit*.7)*.4;pe.set(e.x+Math.sin(v)*m,d?1.35:0,e.z+Math.cos(v)*m),d?pe.z=J(pe.z,Ri-4.6,Ri+8.6):pe.y=Math.max(e.y+1.15,g.world.ground(pe.x,pe.z,{}).h+.7);let x=p?d?1.05:1.25:0;On.set(e.x-Math.cos(v)*x,e.y+(p?.5:1.3),e.z+Math.sin(v)*x);let y=ct.snapCam?1:Math.min(1,s*5);su.lerp(pe,y),Ns.lerp(On,y),ct.snapCam=!1,g.cam.position.copy(su),g.cam.lookAt(Ns),g.cam.fov=46,g.cam.updateProjectionMatrix();return}let i=n>5&&e.vF>0?Math.atan2(e.vx,e.vz):e.yaw,r=Math.atan2(Math.sin(i-e.yaw),Math.cos(i-e.yaw)),o=vn.KeyB?Math.PI:0,a=e.yaw+J(r,-.7,.7)*.6;r=Math.atan2(Math.sin(a-g.camYaw),Math.cos(a-g.camYaw)),g.camYaw=ct.snapCam?e.yaw:g.camYaw+r*Math.min(1,s*5.5);let c=g.camYaw+o,l=Math.sin(c),h=Math.cos(c);g.shake*=Math.exp(-5*s);let u=g.shake*.22+(e.surf===1?n*35e-5:0)*(s>.001?1:0);if(g.camMode===2){pe.set(0,e.s.H*.86,.55).applyEuler(g.car.root.rotation).add(g.car.root.position),g.cam.position.copy(pe);let d=e.yaw+o;pe.add(On.set(Math.sin(d),Math.sin(e.pitch)-.06,Math.cos(d))),g.cam.up.set(0,1,0),g.cam.lookAt(pe)}else{let d=g.camMode?8.2:5.7+n*.012,p=g.camMode?2.9:1.75;pe.set(e.x-l*d,e.y+p,e.z-h*d);let v=g.world.ground(pe.x,pe.z,{}).h+.6;pe.y<v&&(pe.y=v),ct.snapCam&&(Ns.y=pe.y),Ns.y=st(Ns.y,pe.y,Math.min(1,s*7));for(let m=0;m<8&&g.world.inBuilding(pe.x,pe.z,.5);m++)pe.x=st(pe.x,e.x,.14),pe.z=st(pe.z,e.z,.14);g.cam.position.set(pe.x,Math.max(Ns.y,v),pe.z),On.set(e.x+l*4,e.y+.95,e.z+h*4),g.cam.lookAt(On)}g.cam.position.x+=(Math.random()-.5)*u,g.cam.position.y+=(Math.random()-.5)*u,g.cam.rotateZ(J(e.r,-1,1)*.012);let f=(g.camMode===2?70:56)+J(n/80)*20;g.cam.fov=ct.snapCam?f:st(g.cam.fov,f,Math.min(1,s*3)),g.cam.updateProjectionMatrix(),ct.snapCam=!1,g.post&&(g.post.first=g.post.first||jy())}var ip=new oi;function jy(){let s=ip.distanceToSquared(g.cam.position)>400;return ip.copy(g.cam.position),s}async function Qy(){await Zn("Starting the renderer",.05),g.R=new Ca({canvas:pt("#view"),antialias:!1,powerPreference:"high-performance"}),g.R.outputColorSpace=vi,g.R.toneMapping=di,g.R.info.autoReset=!1;let s=g.R.getContext(),t=s.getExtension("WEBGL_debug_renderer_info"),e=t?s.getParameter(t.UNMASKED_RENDERER_WEBGL):"",n=new URLSearchParams(location.search).get("q");g.qk=n||he.quality||(/Intel.*(HD|UHD)|SwiftShader|Basic Render|Mali|Adreno/i.test(e)?"low":/RTX|RX [67]/i.test(e)?"high":"medium"),bo[g.qk]||(g.qk="medium"),g.q=bo[g.qk],dd(g.q.taps),g.scene=new gi,g.scene.fog=new Ia(16777215,5e-4),g.cam=new rn(58,1,.3,5200),await Zn("Painting snow, rock, ice and asphalt",.15),await Zn("Unpacking photo textures and skies",.18);let i=await vd();ct.hdr=i?i.hdr:{},g.T=yd(i),await Zn("Raising mountains and freezing lakes",.35),g.world=new uc,await Zn("Planting the forest",.55),g.world.scatter(),await Zn("Building terrain",.65),g.terrain=new fc(g.scene,g.world,g.T),g.lakes=new dc(g.R,g.scene,g.world,g.T,hn),g.forest=new pc(g.R,g.scene,g.world,g.T),g.forest.near=g.q.near,g.forest.far=g.q.far,bd(g.scene,g.world,g.T,ct),ct.city=new mc(g.scene,g.world,g.T,i),await Zn("Raising pylons, turbines and jetties",.72),ct.props=new xc(g.scene,g.world,g.q.detail),ct.rip=new lc(g.R,hn,g.q.rip),ct.floes=new hc(g.scene,ct.props.mat,$e(5)),ct.dyn=new vc(g.R,g.scene,hn,g.q.cube,g.q.rate),ct.open=g.scene.children.slice(),await Zn("Building the demolition arena",.76),g.openWorld=g.world,await Zn("Lighting the sky",.8),g.sky=new yc(g.R,g.scene),g.sun=new $a(16777215,3),g.sun.castShadow=!0,g.sun.shadow.mapSize.set(g.q.shadow,g.q.shadow),g.sun.shadow.bias=-.0012,g.sun.shadow.normalBias=.05;let r=g.sun.userData.ext=g.qk==="low"?48:64;Object.assign(g.sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:420}),g.scene.add(g.sun,g.sun.target),g.R.shadowMap.enabled=!0,g.R.shadowMap.type=zh,g.R.shadowMap.autoUpdate=!1,g.spot=new Ya(15003391,0,110,.5,.65,1.3),g.scene.add(g.spot,g.spot.target),g.snow=new _c(g.scene,g.q.snow),g.spray=new gs(g.scene,g.T.puff,g.qk==="low"?220:420),g.tracks=new Mc(g.scene),g.post=new wc(g.R,g.q),ct.blob=new we(new Ce(1,1).rotateX(-Math.PI/2),new ge({map:g.T.blob,blending:ls,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),12),ct.blob.frustumCulled=!1,ct.blob.renderOrder=54,ct.blob.count=0,g.scene.add(ct.blob),ct.gates=new we(new jt(.13,.13,3.4,8).translate(0,1.7,0),new ge({color:new Pt(6,1.5,.15)}),120),ct.gates.count=0,ct.gates.frustumCulled=!1,g.scene.add(ct.gates),ct.arch=t_(),ct.arch.visible=!1,g.scene.add(ct.arch),ct.brk=new Ec(g.scene,g.world,ct.city,ct.props,ct.gates,{spray:g.spray,sound:xn,eye:()=>g.cam.position}),g.demo=new Sc({scene:g.scene,T:g.T,U:hn,CARS:Ae,COLORS:yi,makeCar:qi,Vehicle:Ki,poseV:kr,crumple:Gs,sound:xn,flash:An,shake:o=>{g.shake=Math.max(g.shake,o)},snap:()=>{ct.snapCam=!0,g.tracks.clear()},done:Wd}),await Zn("Opening the garage",.86),g.garage=new Ic(g.R,g.scene,g.T,ai,o=>qi(Ae[o],Ae[o].color,{fancy:g.q.fancy})),g.carI=J(he.car|0,0,Ae.length-1),g.colI=he.color??-1,g.time=Jn[he.time]?he.time:"dawn",g.player=new Ki(Ae[g.carI],g.world),ct.map=Jd(),Ac(),vs(g.time),zd(),rp(),addEventListener("resize",rp),Or(),await Zn("Warming up shaders",.95),wu(performance.now(),!0),pt("#load").classList.add("gone"),g.last=performance.now(),requestAnimationFrame(op)}function t_(){let s=new Fe,t=new oe({color:1382428,roughness:.6}),e=document.createElement("canvas");e.width=1024,e.height=96;let n=e.getContext("2d");t.onBeforeCompile=o=>{o.uniforms.uSoft=hn.uSoft},n.fillStyle="#e2460f",n.fillRect(0,0,1024,96),n.fillStyle="#fff",n.font="700 68px Bahnschrift, Arial Narrow, sans-serif",n.textAlign="center",n.fillText("FROSTLINE  START / FINISH",512,71);let i=new gn(e);i.colorSpace=Se;for(let o of[-1,1]){let a=new Wt(new te(.5,7,.5),t);a.position.set(o*8.2,3,0),a.castShadow=!0,s.add(a)}let r=new Wt(new te(17,1.5,.4),t);r.position.y=6.2,r.castShadow=!0,s.add(r);for(let o of[-1,1]){let a=new Wt(new Ce(16.4,1.3),new ge({map:i}));a.position.set(0,6.2,o*.22),a.rotation.y=o<0?Math.PI:0,s.add(a)}return s}var e_=s=>g.colI<0?Ae[s].color:yi[g.colI];function Ac(){g.car&&g.car.dispose();let s=Ae[g.carI];g.car=qi(s,e_(g.carI),{player:!0,fancy:!0,hi:!0}),g.scene.add(g.car.root),g.event==="demo"&&_i(g.car,g.kit),g.player.setSpec(s),he.car=g.carI,he.color=g.colI,Bn()}function vs(s){g.time=s;let t=Jn[s];ct.sunD=g.sky.set(t,ct.hdr[s]).clone(),g.sun.color.setRGB(...t.sun),g.sun.intensity=t.sunI,g.scene.fog.color.setRGB(...t.fog),g.scene.fog.density=t.fogD,g.lakes.dirty=!0;let e=.32+.1*t.sunI;hn.uSnowLit.value.setRGB(st(t.zen[0]+t.hor[0],t.sun[0],.5)*e*(t.night>.5?.3:1.2),st(t.zen[1]+t.hor[1],t.sun[1],.5)*e*(t.night>.5?.35:1.2),st(t.zen[2]+t.hor[2],t.sun[2],.6)*e*(t.night>.5?.4:1.2)),ct.lamp=t.night>.5?1:s==="dusk"?.45:0,ct.city.setNight(t.night>.5?1:s==="dusk"?.55:0),ct.window.color.setRGB(...ct.lamp?[3.2,1.5,.45]:[.9,.5,.2]),g.world.arena&&n_(),ct.look=null,g.world.garage&&(ct.sunD=g.garage.light(g.scene,g.sun),ct.look=g.garage.look,ct.lamp=0),he.time=s,Bn(),Ze("[data-time]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===s))}function n_(){Jn[g.time].night>.5?g.scene.environmentIntensity*=4.5:g.time==="dusk"&&(g.scene.environmentIntensity*=1.4)}function rp(){let s=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,g.qk==="ultra"?2:1);g.R.setPixelRatio(e),g.R.setSize(s,t,!1),g.cam.aspect=s/t,g.cam.updateProjectionMatrix(),Lc(g.dyn)}function Lc(s){g.dyn=s;let t=g.R.domElement.width*g.q.scale*s,e=g.R.domElement.height*g.q.scale*s;g.post.resize(t,e,g.q.samples),g.lakes.resize(g.R.domElement.width*g.q.refl,g.R.domElement.height*g.q.refl),g.snow.m.uniforms.h.value=g.spray.m.uniforms.h.value=e,g.demo&&g.demo.scale(e)}function op(s){requestAnimationFrame(op),wu(s)}function wu(s,t){let e=t?.016:Math.min(.1,Math.max(.001,(s-g.last)/1e3)),n=t?e:Math.min(1,Math.max(.001,(s-g.last)/1e3));if(g.histT+=n,g.last=s,g.state==="pause"&&(e=0),g.clock+=e,hn.uTime.value=g.clock,g.state==="drive"||g.state==="count"){for(Od(e),g.acc=Math.min(g.acc+e,.12);g.acc>=1/120;){g.acc-=1/120,g.state==="count"?(g.player.step(1/120,{throttle:0,brake:0,steer:Tn.steer,hand:!0}),g.player.rpm=st(g.player.rpm,.2+Tn.throttle*.6,.05)):g.player.step(1/120,Tn);for(let y of g.rivals)y.step(1/120,g.state==="drive",g.rivals);Ld()}for(let y of g.rivals)y.draw();g.race&&(Zd(e),g.ghost&&g.state==="drive"&&Gd()),g.mode&&g.state==="drive"&&qd(e),ep(e)}if(ct.norender)return;let i=g.player,r=g.state==="menu";kr(g.car,i),r&&(g.car.wheels[0].rotation.y=g.car.wheels[1].rotation.y=.35);let o=g.world===g.openWorld;o&&ct.city.update(g.clock),e&&!g.world.garage&&np(e),g.world.garage?g.garage.fill(g.carI):g.world.arena?(g.demo.draw(e),g.demo.hud(e,g.cam,pt)):(ct.props.update(g.clock),ct.brk.update(e,i.x,i.z),ct.floes.update(i,g.clock,e,ct.rip)),g.car.M.tail.emissiveIntensity=Tn.brake||Tn.hand?6:1,g.car.M.head.emissiveIntensity=ct.lamp?10:3.5,sp(e||1e-4,r),g.spray.update(e);let a=Math.sin(i.yaw),c=Math.cos(i.yaw);g.spot.position.set(i.x+a*2,i.y+.75,i.z+c*2),g.spot.target.position.set(i.x+a*30,i.y-1.2+Math.sin(i.pitch)*28,i.z+c*30),g.spot.intensity=ct.lamp*260,tp(),o&&(g.terrain.update(g.cam.position.x,g.cam.position.z,g.q.detail,t?400:2),g.forest.update(g.cam.position.x,g.cam.position.z,t));let l=g.sun.userData.ext,h=2*l/g.q.shadow;g.cam.getWorldDirection(pe),pe.y=0,pe.normalize().multiplyScalar(l*.62).add(g.cam.position),pe.y=i.y,On.copy(ct.sunD);let u=new oi(0,1,0).cross(On).normalize(),f=On.clone().cross(u),d=Math.round(pe.dot(u)/h)*h,p=Math.round(pe.dot(f)/h)*h,v=pe.dot(On);g.sun.target.position.set(0,0,0).addScaledVector(u,d).addScaledVector(f,p).addScaledVector(On,v),g.sun.position.copy(g.sun.target.position).addScaledVector(On,220),g.R.shadowMap.needsUpdate=!!wo.shadows,g.sky.dome.material.uniforms.time.value=g.clock,g.snow.m.uniforms.c.value.copy(g.cam.position),g.snow.o.visible=g.spray.o.visible=!!wo.particles&&!g.world.garage,g.R.info.reset(),g.scene.updateMatrixWorld(),g.cam.updateMatrixWorld(),g.cam.matrixWorldInverse.copy(g.cam.matrixWorld).invert(),g.lakes.render(g.cam,[g.snow.o,g.spray.o,g.tracks.o,ct.blob]),g.R.setRenderTarget(g.post.main),g.R.clear(),g.R.render(g.scene,g.cam),(g.camMode!==2||r)&&(Mu.distanceToSquared(g.car.root.position)>900&&(ct.dyn.full=!0),Mu.copy(g.car.root.position),ct.dyn.update(i.x,i.y+.8,i.z,[g.car.root,g.snow.o,g.spray.o,g.tracks.o,ct.blob],[...g.forest.meshes.flat()]));let m=g.spot.position,x=pe.copy(g.spot.target.position).sub(m).normalize();if(g.post.render(g.cam,g.sun,ct.look||Jn[g.time],{sunD:ct.sunD,time:g.clock,dt:n,lp:m,ld:x,lampI:ct.lamp*.5,speed:r?0:J(i.speed/90)}),xn.update(i,Tn.throttle,g.state==="drive"||g.state==="count"),r||jd(e),!t&&(g.hist.push(n),g.hist.length>40||g.histT>3&&g.hist.length>8)){let y=g.hist.slice().sort((_,M)=>_-M)[g.hist.length>>1];g.fps=1/y,g.hist=[],g.histT=0,document.visibilityState==="visible"&&!ct.lock&&g.qk!=="low"&&!ct.told&&(g.slow=y>1/15?g.slow+1:0)>=3&&(ct.told=!0,pt("#slow").hidden=!1),pt("#fps").textContent=`${Math.round(g.fps)} fps`,document.visibilityState==="visible"&&!ct.lock&&(g.adapt=y>1/28?g.adapt-1:y<1/50?g.adapt+1:0,g.adapt<=-2&&g.dyn>.6?(Lc(Math.max(.6,g.dyn-.12)),g.adapt=0):g.adapt>=5&&g.dyn<1&&(Lc(Math.min(1,g.dyn+.08)),g.adapt=0))}}window.modeState=()=>({mode:g.mode,cops:g.cops.map(s=>[s.v.x|0,s.v.z|0,+s.v.speed.toFixed(1)]),ghost:g.ghost&&{n:g.ghost.n,play:!!g.ghost.play}});window.game={G:ct,startEvent:Ws,setTime:vs,toMenu:Or,setFx:xu,frame:wu,scaleTo:Lc,get s(){return{modeK:g.modeK,mapK:g.mapK,viewK:g.viewK,garage:g.garage,player:g.player,car:g.car,race:g.race,rivals:g.rivals,fps:g.fps,dyn:g.dyn,qk:g.qk,info:g.R.info,cam:g.cam,world:g.world,terrain:g.terrain,lakes:g.lakes,forest:g.forest,state:g.state,demo:g.demo,ctl:Tn,post:g.post,R:g.R}},view:Ji,setCar:s=>{g.carI=s,g.colI=-1,Ac(),g.world.garage&&Lo(),Po()},orbit:s=>{g.orbit=s},camMode:s=>{g.camMode=s}};Qy().catch(s=>{console.error(s),pt("#loadtext").textContent=`Could not start: ${s.message}. The game needs a browser with WebGL 2.`});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
