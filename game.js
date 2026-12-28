(()=>{var xu="170";var _0=0,yf=1,b0=2;var Ld=1,vu=2,ji=3,bs=0,un=1,de=2,Ei=0,Tr=1,ws=2,Mf=3,Es=4,w0=5,Ws=100,E0=101,S0=102,T0=103,A0=104,R0=200,C0=201,I0=202,P0=203,Kc=204,Jc=205,L0=206,D0=207,z0=208,U0=209,N0=210,k0=211,F0=212,B0=213,O0=214,jc=0,Qc=1,th=2,Ir=3,eh=4,nh=5,ih=6,sh=7,yu=0,H0=1,V0=2,Si=0,G0=1,W0=2,X0=3,q0=4,Y0=5,$0=6,Z0=7;var Dd=300,Pr=301,Lr=302,Ea=303,rh=304,Sl=306,xn=1e3,Gn=1001,ah=1002,Wn=1003,K0=1004;var uo=1005;var Ve=1006,mc=1007;var hn=1008;var di=1009,zd=1010,Ud=1011,Sa=1012,Mu=1013,ns=1014,Tn=1015,Ge=1016,_u=1017,bu=1018,Dr=1020,Nd=35902,kd=1021,Fd=1022,gn=1023,Bd=1024,Od=1025,Ar=1026,zr=1027,wu=1028,Eu=1029,Hd=1030,Su=1031;var Tu=1033,Vo=33776,Go=33777,Wo=33778,Xo=33779,oh=35840,lh=35841,ch=35842,hh=35843,uh=36196,fh=37492,dh=37496,ph=37808,mh=37809,gh=37810,xh=37811,vh=37812,yh=37813,Mh=37814,_h=37815,bh=37816,wh=37817,Eh=37818,Sh=37819,Th=37820,Ah=37821,qo=36492,Rh=36494,Ch=36495,Vd=36283,Ih=36284,Ph=36285,Lh=36286;var Yo=2300,Dh=2301,gc=2302,_f=2400,bf=2401,wf=2402;var J0=3200,j0=3201;var Au=0,Q0=1,_s="",Ae="srgb",Ii="srgb-linear",Tl="linear",Ce="srgb";var cr=7680;var Ef=519,tm=512,em=513,nm=514,Gd=515,im=516,sm=517,rm=518,am=519,Sf=35044,Al=35048;var Tf="300 es",ts=2e3,$o=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,Zo=180/Math.PI;function Vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function om(i,t){return(i%t+t)%t}function vc(i,t,e){return(1-e)*i+e*t}function ha(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],E=s[2],S=s[5],T=s[8];return r[0]=a*x+o*y+l*E,r[3]=a*m+o*M+l*S,r[6]=a*g+o*_+l*T,r[1]=c*x+h*y+u*E,r[4]=c*m+h*M+u*S,r[7]=c*g+h*_+u*T,r[2]=d*x+f*y+p*E,r[5]=d*m+f*M+p*S,r[8]=d*g+f*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yc=new ue;function Wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lm(){let i=Ko("canvas");return i.style.display="block",i}var Af={};function va(i){i in Af||(Af[i]=!0,console.warn(i))}function cm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function um(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_s?Tl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rf=[.64,.33,.3,.6,.15,.06],Cf=[.2126,.7152,.0722],If=[.3127,.329],Pf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[Ii]:{primaries:Rf,whitePoint:If,transfer:Tl,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:Cf,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:Rf,whitePoint:If,transfer:Ce,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:Cf,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}});var hr,zh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hr===void 0&&(hr=Ko("canvas")),hr.width=t.width,hr.height=t.height;let n=hr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fm=0,Jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dm=0,fn=class i extends Ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Ve,a=hn,o=gn,l=di,c=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Vr(),this.name="",this.source=new Jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case ah:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case ah:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Dd;fn.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,E=(g+1)/2,S=(h+d)/4,T=(u+x)/4,A=(p+m)/4;return M>_&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=T/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uh=class extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Uh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jo=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nh=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let m=1-o,g=l*d+c*f+h*p+u*x,y=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let E=Math.sqrt(M),S=Math.atan2(E,g*y);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let _=o*y;if(l=l*m+d*_,c=c*m+f*_,h=h*m+p*_,u=u*m+x*_,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new z,Df=new ye,pi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ua),po.subVectors(this.max,ua),ur.subVectors(t.a,ua),fr.subVectors(t.b,ua),dr.subVectors(t.c,ua),ms.subVectors(fr,ur),gs.subVectors(dr,fr),ks.subVectors(ur,dr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-ks.z,ks.y,ms.z,0,-ms.x,gs.z,0,-gs.x,ks.z,0,-ks.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-ks.y,ks.x,0];return!bc(e,ur,fr,dr,po)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,ur,fr,dr,po))?!1:(mo.crossVectors(ms,gs),e=[mo.x,mo.y,mo.z],bc(e,ur,fr,dr,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qi=[new z,new z,new z,new z,new z,new z,new z,new z],ci=new z,fo=new pi,ur=new z,fr=new z,dr=new z,ms=new z,gs=new z,ks=new z,ua=new z,po=new z,mo=new z,Fs=new z;function bc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fs.fromArray(i,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pm=new pi,fa=new z,wc=new z,Kn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(wc)),this.expandByPoint(fa.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yi=new z,Ec=new z,go=new z,xs=new z,Sc=new z,xo=new z,Tc=new z,Ta=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ec.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),xs.copy(this.origin).sub(Ec);let r=t.distanceTo(e)*.5,a=-this.direction.dot(go),o=xs.dot(this.direction),l=-xs.dot(go),c=xs.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(go,d),f}intersectSphere(t,e){Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){Sc.subVectors(e,t),xo.subVectors(n,t),Tc.crossVectors(Sc,xo);let a=this.direction.dot(Tc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xs.subVectors(this.origin,t);let l=o*this.direction.dot(xo.crossVectors(xs,xo));if(l<0)return null;let c=o*this.direction.dot(Sc.cross(xs));if(c<0||l+c>a)return null;let h=-o*xs.dot(Tc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),a=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mm,t,gm)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),vs.crossVectors(n,Hn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),vs.crossVectors(n,Hn)),vs.normalize(),vo.crossVectors(Hn,vs),s[0]=vs.x,s[4]=vo.x,s[8]=Hn.x,s[1]=vs.y,s[5]=vo.y,s[9]=Hn.y,s[2]=vs.z,s[6]=vo.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],E=n[15],S=s[0],T=s[4],A=s[8],w=s[12],b=s[1],R=s[5],L=s[9],k=s[13],N=s[2],V=s[6],O=s[10],$=s[14],X=s[3],ut=s[7],pt=s[11],W=s[15];return r[0]=a*S+o*b+l*N+c*X,r[4]=a*T+o*R+l*V+c*ut,r[8]=a*A+o*L+l*O+c*pt,r[12]=a*w+o*k+l*$+c*W,r[1]=h*S+u*b+d*N+f*X,r[5]=h*T+u*R+d*V+f*ut,r[9]=h*A+u*L+d*O+f*pt,r[13]=h*w+u*k+d*$+f*W,r[2]=p*S+x*b+m*N+g*X,r[6]=p*T+x*R+m*V+g*ut,r[10]=p*A+x*L+m*O+g*pt,r[14]=p*w+x*k+m*$+g*W,r[3]=y*S+M*b+_*N+E*X,r[7]=y*T+M*R+_*V+E*ut,r[11]=y*A+M*L+_*O+E*pt,r[15]=y*w+M*k+_*$+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+g*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=u*m*c-x*d*c+x*l*f-o*m*f-u*l*g+o*d*g,M=p*d*c-h*m*c-p*l*f+a*m*f+h*l*g-a*d*g,_=h*x*c-p*u*c+p*o*f-a*x*f-h*o*g+a*u*g,E=p*u*l-h*x*l-p*o*d+a*x*d+h*o*m-a*u*m,S=e*y+n*M+s*_+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*g-n*d*g)*T,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*g+n*l*g)*T,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*T,t[4]=M*T,t[5]=(h*m*r-p*d*r+p*s*f-e*m*f-h*s*g+e*d*g)*T,t[6]=(p*l*r-a*m*r-p*s*c+e*m*c+a*s*g-e*l*g)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*T,t[8]=_*T,t[9]=(p*u*r-h*x*r-p*n*f+e*x*f+h*n*g-e*u*g)*T,t[10]=(a*x*r-p*o*r+p*n*c-e*x*c-a*n*g+e*o*g)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*T,t[12]=E*T,t[13]=(h*x*s-p*u*s+p*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(p*o*s-a*x*s-p*n*l+e*x*l+a*n*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=l*c,M=l*h,_=l*u,E=n.x,S=n.y,T=n.z;return s[0]=(1-(x+g))*E,s[1]=(f+_)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+M)*T,s[9]=(m-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),o=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);let c=1/r,h=1/a,u=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ts){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,p;if(o===ts)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===$o)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ts){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,p,x;if(o===ts)p=(a+r)*u,x=-2*u;else if(o===$o)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new z,hi=new Gt,mm=new z(0,0,0),gm=new z(1,1,1),vs=new z,vo=new z,Hn=new z,zf=new Gt,Uf=new ye,qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xm=0,Nf=new z,mr=new ye,$i=new Gt,yo=new z,da=new z,vm=new z,ym=new ye,kf=new z(1,0,0),Ff=new z(0,1,0),Bf=new z(0,0,1),Of={type:"added"},Mm={type:"removed"},gr={type:"childadded",child:null},Ac={type:"childremoved",child:null},dn=class i extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new qe,n=new ye,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ue}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(kf,t)}rotateY(t){return this.rotateOnAxis(Ff,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kf,t)}translateY(t){return this.translateOnAxis(Ff,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(da,yo,this.up):$i.lookAt(yo,da,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),mr.setFromRotationMatrix($i),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mm),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new z(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new z,Zi=new z,Rc=new z,Ki=new z,xr=new z,vr=new z,Hf=new z,Cc=new z,Ic=new z,Pc=new z,Lc=new we,Dc=new we,zc=new we,Xs=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Zi.subVectors(n,e),Rc.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Zi),l=ui.dot(Rc),c=Zi.dot(Zi),h=Zi.dot(Rc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lc.setScalar(0),Dc.setScalar(0),zc.setScalar(0),Lc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,n),zc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(zc,r.z),a}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Zi.subVectors(t,e),ui.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),ui.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xr.subVectors(s,n),vr.subVectors(r,n),Cc.subVectors(t,n);let l=xr.dot(Cc),c=vr.dot(Cc);if(l<=0&&c<=0)return e.copy(n);Ic.subVectors(t,s);let h=xr.dot(Ic),u=vr.dot(Ic);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(xr,a);Pc.subVectors(t,r);let f=xr.dot(Pc),p=vr.dot(Pc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(vr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Hf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Hf,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(xr,a).addScaledVector(vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=om(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uc(a,r,t+1/3),this.g=Uc(a,r,t),this.b=Uc(a,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=Xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ve.fromWorkingColorSpace(Sn.copy(this),t),Math.round(en(Sn.r*255,0,255))*65536+Math.round(en(Sn.g*255,0,255))*256+Math.round(en(Sn.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Ae){ve.fromWorkingColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Mo);let n=vc(ys.h,Mo.h,e),s=vc(ys.s,Mo.s,e),r=vc(ys.l,Mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ut;Ut.NAMES=Xd;var _m=0,Ti=class extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Vr(),this.name="",this.blending=Tr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Jc,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kc&&(n.blendSrc=this.blendSrc),this.blendDst!==Jc&&(n.blendDst=this.blendDst),this.blendEquation!==Ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ef&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xe=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qi=bm();function bm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function wm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=en(i,-65504,65504),Qi.floatView[0]=i;let t=Qi.uint32View[0],e=t>>23&511;return Qi.baseTable[e]+((t&8388607)>>Qi.shiftTable[e])}function Em(i){let t=i>>10;return Qi.uint32View[0]=Qi.mantissaTable[Qi.offsetTable[t]+(i&1023)]+Qi.exponentTable[t],Qi.floatView[0]}var js={toHalfFloat:wm,fromHalfFloat:Em},Qe=new z,_o=new gt,ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ha(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ha(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ha(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ha(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ha(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sf&&(t.usage=this.usage),t}};var tl=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var el=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sm=0,Zn=new Gt,Nc=new dn,yr=new z,Vn=new pi,pa=new pi,ln=new z,se=class i extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?el:tl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Vn.min,pa.min),Vn.expandByPoint(ln),ln.addVectors(Vn.max,pa.max),Vn.expandByPoint(ln)):(Vn.expandByPoint(pa.min),Vn.expandByPoint(pa.max))}Vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(t,c),ln.add(yr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new z,l[A]=new z;let c=new z,h=new z,u=new z,d=new gt,f=new gt,p=new gt,x=new z,m=new z;function g(A,w,b){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),o[A].add(x),o[w].add(x),o[b].add(x),l[A].add(m),l[w].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){let b=y[A],R=b.start,L=b.count;for(let k=R,N=R+L;k<N;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new z,_=new z,E=new z,S=new z;function T(A){E.fromBufferAttribute(s,A),S.copy(E);let w=o[A];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(S,w);let R=_.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,R)}for(let A=0,w=y.length;A<w;++A){let b=y[A],R=b.start,L=b.count;for(let k=R,N=R+L;k<N;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new Gt,Bs=new Ta,bo=new Kn,Gf=new z,wo=new z,Eo=new z,So=new z,kc=new z,To=new z,Wf=new z,Ao=new z,Xt=class extends dn{constructor(t=new se,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(kc.fromBufferAttribute(u,t),a?To.addScaledVector(kc,h):To.addScaledVector(kc.sub(e),h))}e.add(To)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(bo.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(bo,Gf)===null||Bs.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Vf),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=M;_<E;_+=3){let S=o.getX(_),T=o.getX(_+1),A=o.getX(_+2);s=Ro(this,g,t,n,c,h,u,S,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=Ro(this,a,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=M;_<E;_+=3){let S=_,T=_+1,A=_+2;s=Ro(this,g,t,n,c,h,u,S,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,_=m+2;s=Ro(this,a,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Tm(i,t,e,n,s,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===bs,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ao);return c<e.near||c>e.far?null:{distance:c,point:Ao.clone(),object:i}}function Ro(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,wo),i.getVertexPosition(l,Eo),i.getVertexPosition(c,So);let h=Tm(i,t,e,n,wo,Eo,So,Wf);if(h){let u=new z;Xs.getBarycoord(Wf,wo,Eo,So,u),s&&(h.uv=Xs.getInterpolatedAttribute(s,o,l,c,u,new gt)),r&&(h.uv1=Xs.getInterpolatedAttribute(r,o,l,c,u,new gt)),a&&(h.normal=Xs.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};Xs.getNormal(wo,Eo,So,d.normal),h.face=d,h.barycoord=u}return h}var ne=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(x,m,g,y,M,_,E,S,T,A,w){let b=_/T,R=E/A,L=_/2,k=E/2,N=S/2,V=T+1,O=A+1,$=0,X=0,ut=new z;for(let pt=0;pt<O;pt++){let W=pt*R-k;for(let ft=0;ft<V;ft++){let Et=ft*b-L;ut[x]=Et*y,ut[m]=W*M,ut[g]=N,c.push(ut.x,ut.y,ut.z),ut[x]=0,ut[m]=0,ut[g]=S>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(ft/T),u.push(1-pt/A),$+=1}}for(let pt=0;pt<A;pt++)for(let W=0;W<T;W++){let ft=d+W+V*pt,Et=d+W+V*(pt+1),J=d+(W+1)+V*(pt+1),ct=d+(W+1)+V*pt;l.push(ft,Et,ct),l.push(Et,J,ct),X+=6}o.addGroup(f,X,w),f+=X,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Ur(i[e]);for(let s in n)t[s]=n[s]}return t}function Am(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Rm={clone:Ur,merge:Pn},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ai=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=ts}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new z,Xf=new gt,qf=new gt,cn=class extends Ai{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Xf,qf),e.subVectors(qf,Xf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mr=-90,_r=1,Aa=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Mr,_r,t,e);s.layers=this.layers,this.add(s);let r=new cn(Mr,_r,t,e);r.layers=this.layers,this.add(r);let a=new cn(Mr,_r,t,e);a.layers=this.layers,this.add(a);let o=new cn(Mr,_r,t,e);o.layers=this.layers,this.add(o);let l=new cn(Mr,_r,t,e);l.layers=this.layers,this.add(l);let c=new cn(Mr,_r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ts)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nl=class extends fn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ne(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ei});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===hn&&(e.minFilter=Ve),new Aa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fc=new z,Pm=new z,Lm=new ue,fi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fc.subVectors(n,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lm.getNormalMatrix(t),s=this.coplanarPoint(Fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Kn,Co=new z,Ys=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ts){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],x=s[10],m=s[11],g=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-g).normalize(),n[1].setComponents(l+r,d+c,m+f,_+g).normalize(),n[2].setComponents(l+a,d+h,m+p,_+y).normalize(),n[3].setComponents(l-a,d-h,m-p,_-y).normalize(),n[4].setComponents(l-o,d-u,m-x,_-M).normalize(),e===ts)n[5].setComponents(l+o,d+u,m+x,_+M).normalize();else if(e===$o)n[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ie=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,_=y+c*(g+1),E=y+1+c*(g+1),S=y+1+c*g;f.push(M,_,S),f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,Dg=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,t1=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,n1=`#define PHONG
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
}`,i1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
}`,r1=`#define TOON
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
}`,a1=`#define TOON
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
}`,o1=`uniform float size;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,h1=`uniform vec3 color;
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
}`,u1=`uniform float rotation;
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
}`,f1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:zm,alphahash_pars_fragment:Um,alphamap_fragment:Nm,alphamap_pars_fragment:km,alphatest_fragment:Fm,alphatest_pars_fragment:Bm,aomap_fragment:Om,aomap_pars_fragment:Hm,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:$m,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:tg,color_pars_vertex:eg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Tg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:vg,fog_fragment:yg,fog_pars_fragment:Mg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:bg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Sg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:zg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Bg,map_fragment:Og,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:$g,morphtarget_pars_vertex:Zg,morphtarget_vertex:Kg,normal_fragment_begin:Jg,normal_fragment_maps:jg,normal_pars_fragment:Qg,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ax,opaque_fragment:ox,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:Mx,skinning_vertex:_x,skinnormal_vertex:bx,specularmap_fragment:wx,specularmap_pars_fragment:Ex,tonemapping_fragment:Sx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Ix,uv_vertex:Px,worldpos_vertex:Lx,background_vert:Dx,background_frag:zx,backgroundCube_vert:Ux,backgroundCube_frag:Nx,cube_vert:kx,cube_frag:Fx,depth_vert:Bx,depth_frag:Ox,distanceRGBA_vert:Hx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:$x,meshlambert_vert:Zx,meshlambert_frag:Kx,meshmatcap_vert:Jx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:t1,meshphong_vert:e1,meshphong_frag:n1,meshphysical_vert:i1,meshphysical_frag:s1,meshtoon_vert:r1,meshtoon_frag:a1,points_vert:o1,points_frag:l1,shadow_vert:c1,shadow_frag:h1,sprite_vert:u1,sprite_frag:f1},Nt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},wi={basic:{uniforms:Pn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Pn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Pn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Pn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Pn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Pn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Pn([Nt.points,Nt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Pn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Pn([Nt.common,Nt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Pn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Pn([Nt.sprite,Nt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Pn([Nt.common,Nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Pn([Nt.lights,Nt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};wi.physical={uniforms:Pn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Io={r:0,b:0,g:0},Hs=new qe,d1=new Gt;function p1(i,t,e,n,s,r,a){let o=new Ut(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1,_=p(y);_===null?g(o,l):_&&_.isColor&&(g(_,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let _=p(M);_&&(_.isCubeTexture||_.mapping===Sl)?(h===void 0&&(h=new Xt(new ne(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Ur(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hs.copy(M.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(Hs)),h.material.toneMapped=ve.getTransfer(_.colorSpace)!==Ce,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Xt(new Ie(2,2),new Ye({name:"BackgroundMaterial",uniforms:Ur(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ve.getTransfer(_.colorSpace)!==Ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,M){y.getRGB(Io,qd(i)),n.buffers.color.setClear(Io.r,Io.g,Io.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(o,l)},render:x,addToRenderList:m}}function m1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,R,L,k,N){let V=!1,O=u(k,L,R);r!==O&&(r=O,c(r.object)),V=f(b,k,L,N),V&&p(b,k,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(b,R,L,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,R,L){let k=L.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let V=N[R.id];V===void 0&&(V={},N[R.id]=V);let O=V[k];return O===void 0&&(O=d(l()),V[k]=O),O}function d(b){let R=[],L=[],k=[];for(let N=0;N<e;N++)R[N]=0,L[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:b,attributes:{},index:null}}function f(b,R,L,k){let N=r.attributes,V=R.attributes,O=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let pt=N[X],W=V[X];if(W===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),pt===void 0||pt.attribute!==W||W&&pt.data!==W.data)return!0;O++}return r.attributesNum!==O||r.index!==k}function p(b,R,L,k){let N={},V=R.attributes,O=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let pt=V[X];pt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor));let W={};W.attribute=pt,pt&&pt.data&&(W.data=pt.data),N[X]=W,O++}r.attributes=N,r.attributesNum=O,r.index=k}function x(){let b=r.newAttributes;for(let R=0,L=b.length;R<L;R++)b[R]=0}function m(b){g(b,0)}function g(b,R){let L=r.newAttributes,k=r.enabledAttributes,N=r.attributeDivisors;L[b]=1,k[b]===0&&(i.enableVertexAttribArray(b),k[b]=1),N[b]!==R&&(i.vertexAttribDivisor(b,R),N[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==b[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function M(b,R,L,k,N,V,O){O===!0?i.vertexAttribIPointer(b,R,L,N,V):i.vertexAttribPointer(b,R,L,k,N,V)}function _(b,R,L,k){x();let N=k.attributes,V=L.getAttributes(),O=R.defaultAttributeValues;for(let $ in V){let X=V[$];if(X.location>=0){let ut=N[$];if(ut===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){let pt=ut.normalized,W=ut.itemSize,ft=t.get(ut);if(ft===void 0)continue;let Et=ft.buffer,J=ft.type,ct=ft.bytesPerElement,bt=J===i.INT||J===i.UNSIGNED_INT||ut.gpuType===Mu;if(ut.isInterleavedBufferAttribute){let vt=ut.data,Ot=vt.stride,jt=ut.offset;if(vt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<X.locationSize;Ht++)g(X.location+Ht,vt.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ht=0;Ht<X.locationSize;Ht++)m(X.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Ht=0;Ht<X.locationSize;Ht++)M(X.location+Ht,W/X.locationSize,J,pt,Ot*ct,(jt+W/X.locationSize*Ht)*ct,bt)}else{if(ut.isInstancedBufferAttribute){for(let vt=0;vt<X.locationSize;vt++)g(X.location+vt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let vt=0;vt<X.locationSize;vt++)m(X.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let vt=0;vt<X.locationSize;vt++)M(X.location+vt,W/X.locationSize,J,pt,W*ct,W/X.locationSize*vt*ct,bt)}}else if(O!==void 0){let pt=O[$];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}y()}function E(){A();for(let b in n){let R=n[b];for(let L in R){let k=R[L];for(let N in k)h(k[N].object),delete k[N];delete R[L]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let L in R){let k=R[L];for(let N in k)h(k[N].object),delete k[N];delete R[L]}delete n[b.id]}function T(b){for(let R in n){let L=n[R];if(L[b.id]===void 0)continue;let k=L[b.id];for(let N in k)h(k[N].object),delete k[N];delete L[b.id]}}function A(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function g1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function x1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==gn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===Ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==di&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Tn&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:S}}function v1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,d,M,f);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function y1(i){let t=new WeakMap;function e(a,o){return o===Ea?a.mapping=Pr:o===rh&&(a.mapping=Lr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ea||o===rh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Nr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var kr=class extends Ai{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Er=4,Yf=[.125,.215,.35,.446,.526,.582],qs=20,Bc=new kr,$f=new Ut,Oc=null,Hc=0,Vc=0,Gc=!1,Gs=(1+Math.sqrt(5))/2,br=1/Gs,Zf=[new z(-Gs,br,0),new z(Gs,br,0),new z(-br,0,Gs),new z(br,0,Gs),new z(0,Gs,-br),new z(0,Gs,br),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Ts=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Oc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oc,Hc,Vc),this._renderer.xr.enabled=Gc,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pr||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:Ge,format:gn,colorSpace:Ii,depthBuffer:!1},s=Kf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M1(r)),this._blurMaterial=_1(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Bc)}_sceneToCubeUV(t,e,n,s){let o=new cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($f),h.toneMapping=Si,h.autoClear=!1;let f=new xe({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),p=new Xt(new ne,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy($f),x=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):y===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let M=this._cubeSize;Po(s,y*M,g>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Pr||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Bc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zf[(s-r-1)%Zf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qs-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):qs;m>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qs}`);let g=[],y=0;for(let T=0;T<qs;++T){let A=T/x,w=Math.exp(-A*A/2);g.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<g.length;T++)g[T]=g[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;let _=this._sizeLods[s],E=3*_*(s>M-Er?s-M+Er:0),S=4*(this._cubeSize-_);Po(e,E,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Bc)}};function M1(i){let t=[],e=[],n=[],s=i,r=i-Er+1+Yf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Er?l=Yf[a-i+Er-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*f),M=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,A=S>2?0:-1,w=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(w,x*p*S),M.set(d,m*p*S);let b=[S,S,S,S,S,S];_.set(b,g*p*S)}let E=new se;E.setAttribute("position",new ee(y,x)),E.setAttribute("uv",new ee(M,m)),E.setAttribute("faceIndex",new ee(_,g)),t.push(E),s>Er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kf(i,t,e){let n=new nn(i,t,e);return n.texture.mapping=Sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _1(i,t,e){let n=new Float32Array(qs),s=new z(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Jf(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function jf(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Ru(){return`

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
	`}function b1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ea||l===rh,h=l===Pr||l===Lr;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ts(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ts(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function w1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&va("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function E1(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){let E=y[M+0],S=y[M+1],T=y[M+2];d.push(E,S,S,T,T,E)}}else if(p!==void 0){let y=p.array;x=p.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let E=M+0,S=M+1,T=M+2;d.push(E,S,S,T,T,E)}}else return;let m=new(Wd(d)?el:tl)(d,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function S1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,n,1)}function u(d,f,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/a,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=f[y]*x[y];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function T1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*u),T=new jo(S,_,E,u);T.type=Tn,T.needsUpdate=!0;let A=M*4;for(let b=0;b<u;b++){let R=m[b],L=g[b],k=y[b],N=_*E*4*b;for(let V=0;V<R.count;V++){let O=V*A;f===!0&&(s.fromBufferAttribute(R,V),S[N+O+0]=s.x,S[N+O+1]=s.y,S[N+O+2]=s.z,S[N+O+3]=0),p===!0&&(s.fromBufferAttribute(L,V),S[N+O+4]=s.x,S[N+O+5]=s.y,S[N+O+6]=s.z,S[N+O+7]=0),x===!0&&(s.fromBufferAttribute(k,V),S[N+O+8]=s.x,S[N+O+9]=s.y,S[N+O+10]=s.z,S[N+O+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new gt(_,E)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function R1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fr=class extends fn{constructor(t,e,n,s,r,a,o,l,c,h=Ar){if(h!==Ar&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ar&&(n=ns),n===void 0&&h===zr&&(n=Dr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$d=new fn,Qf=new Fr(1,1),Zd=new jo,Kd=new Nh,Jd=new nl,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),rn(e,n)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),rn(e,n)}}function U1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),rn(e,n)}}function N1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function O1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qf.compareFunction=Gd,r=Qf):r=$d,e.setTexture2D(t||r,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kd,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jd,s)}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zd,s)}function $1(i){switch(i){case 5126:return C1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return z1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return k1;case 35668:case 35672:return F1;case 35669:case 35673:return B1;case 5125:return O1;case 36294:return H1;case 36295:return V1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function Z1(i,t){i.uniform1fv(this.addr,t)}function K1(i,t){let e=Gr(t,this.size,2);i.uniform2fv(this.addr,e)}function J1(i,t){let e=Gr(t,this.size,3);i.uniform3fv(this.addr,e)}function j1(i,t){let e=Gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Q1(i,t){let e=Gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tv(i,t){let e=Gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ev(i,t){let e=Gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nv(i,t){i.uniform1iv(this.addr,t)}function iv(i,t){i.uniform2iv(this.addr,t)}function sv(i,t){i.uniform3iv(this.addr,t)}function rv(i,t){i.uniform4iv(this.addr,t)}function av(i,t){i.uniform1uiv(this.addr,t)}function ov(i,t){i.uniform2uiv(this.addr,t)}function lv(i,t){i.uniform3uiv(this.addr,t)}function cv(i,t){i.uniform4uiv(this.addr,t)}function hv(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$d,r[a])}function uv(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kd,r[a])}function fv(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Jd,r[a])}function dv(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zd,r[a])}function pv(i){switch(i){case 5126:return Z1;case 35664:return K1;case 35665:return J1;case 35666:return j1;case 35674:return Q1;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}var kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$1(e.type)}},Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pv(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function rd(i,t){i.seq.push(t),i.map[t.id]=t}function mv(i,t,e){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),a=Wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rd(e,c===void 0?new kh(o,i,t):new Fh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Bh(o),rd(e,u)),e=u}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);mv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gv=37297,xv=0;function vv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var od=new ue;function yv(i){ve._getMatrix(od,ve.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Tl:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+vv(i.getShaderSource(t),a)}else return s}function Mv(i,t){let e=yv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _v(i,t){let e;switch(t){case G0:e="Linear";break;case W0:e="Reinhard";break;case X0:e="Cineon";break;case q0:e="ACESFilmic";break;case $0:e="AgX";break;case Z0:e="Neutral";break;case Y0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lo=new z;function bv(){ve.getLuminanceCoefficients(Lo);let i=Lo.x.toFixed(4),t=Lo.y.toFixed(4),e=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ya(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Tv,Rv)}var Av=new Map;function Rv(i,t){let e=le[t];if(e===void 0){let n=Av.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oh(e)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(Cv,Iv)}function Iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Pv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ld?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function Lv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pr:case Lr:t="ENVMAP_TYPE_CUBE";break;case Sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Lr:t="ENVMAP_MODE_REFRACTION";break}return t}function zv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yu:t="ENVMAP_BLENDING_MULTIPLY";break;case H0:t="ENVMAP_BLENDING_MIX";break;case V0:t="ENVMAP_BLENDING_ADD";break}return t}function Uv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Nv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Pv(e),c=Lv(e),h=Dv(e),u=zv(e),d=Uv(e),f=wv(e),p=Ev(r),x=s.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ya).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ya).join(`
`),g.length>0&&(g+=`
`)):(m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),g=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?le.tonemapping_pars_fragment:"",e.toneMapping!==Si?_v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Mv("linearToOutputTexel",e.outputColorSpace),bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),a=Oh(a),a=cd(a,e),a=hd(a,e),o=Oh(o),o=cd(o,e),o=hd(o,e),a=ud(a),o=ud(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=y+m+a,_=y+g+o,E=ad(s,s.VERTEX_SHADER,M),S=ad(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(E).trim(),N=s.getShaderInfoLog(S).trim(),V=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,S);else{let $=ld(s,E,"vertex"),X=ld(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+$+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||N==="")&&(O=!1);O&&(R.diagnostics={runnable:V,programLog:L,vertexShader:{log:k,prefix:m},fragmentShader:{log:N,prefix:g}})}s.deleteShader(E),s.deleteShader(S),A=new Cr(s,x),w=Sv(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,gv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}var kv=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};function Fv(i,t,e,n,s,r,a){let o=new Qo,l=new Hh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,R,L,k){let N=L.fog,V=k.geometry,O=w.isMeshStandardMaterial?L.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),X=$&&$.mapping===Sl?$.image.height:null,ut=p[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,W=pt!==void 0?pt.length:0,ft=0;V.morphAttributes.position!==void 0&&(ft=1),V.morphAttributes.normal!==void 0&&(ft=2),V.morphAttributes.color!==void 0&&(ft=3);let Et,J,ct,bt;if(ut){let ge=wi[ut];Et=ge.vertexShader,J=ge.fragmentShader}else Et=w.vertexShader,J=w.fragmentShader,l.update(w),ct=l.getVertexShaderID(w),bt=l.getFragmentShaderID(w);let vt=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),jt=k.isInstancedMesh===!0,Ht=k.isBatchedMesh===!0,qt=!!w.map,nt=!!w.matcap,xt=!!$,F=!!w.aoMap,Vt=!!w.lightMap,yt=!!w.bumpMap,kt=!!w.normalMap,Mt=!!w.displacementMap,Wt=!!w.emissiveMap,Lt=!!w.metalnessMap,P=!!w.roughnessMap,C=w.anisotropy>0,j=w.clearcoat>0,ht=w.dispersion>0,dt=w.iridescence>0,it=w.sheen>0,Dt=w.transmission>0,St=C&&!!w.anisotropyMap,It=j&&!!w.clearcoatMap,U=j&&!!w.clearcoatNormalMap,D=j&&!!w.clearcoatRoughnessMap,B=dt&&!!w.iridescenceMap,Y=dt&&!!w.iridescenceThicknessMap,ot=it&&!!w.sheenColorMap,lt=it&&!!w.sheenRoughnessMap,wt=!!w.specularMap,Ct=!!w.specularColorMap,Ft=!!w.specularIntensityMap,H=Dt&&!!w.transmissionMap,at=Dt&&!!w.thicknessMap,q=!!w.gradientMap,Q=!!w.alphaMap,_t=w.alphaTest>0,At=!!w.alphaHash,$t=!!w.extensions,Ee=Si;w.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let Ne={shaderID:ut,shaderType:w.type,shaderName:w.name,vertexShader:Et,fragmentShader:J,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:bt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&k._colorsTexture!==null,instancing:jt,instancingColor:jt&&k.instanceColor!==null,instancingMorph:jt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Ii,alphaToCoverage:!!w.alphaToCoverage,map:qt,matcap:nt,envMap:xt,envMapMode:xt&&$.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:Vt,bumpMap:yt,normalMap:kt,displacementMap:d&&Mt,emissiveMap:Wt,normalMapObjectSpace:kt&&w.normalMapType===Q0,normalMapTangentSpace:kt&&w.normalMapType===Au,metalnessMap:Lt,roughnessMap:P,anisotropy:C,anisotropyMap:St,clearcoat:j,clearcoatMap:It,clearcoatNormalMap:U,clearcoatRoughnessMap:D,dispersion:ht,iridescence:dt,iridescenceMap:B,iridescenceThicknessMap:Y,sheen:it,sheenColorMap:ot,sheenRoughnessMap:lt,specularMap:wt,specularColorMap:Ct,specularIntensityMap:Ft,transmission:Dt,transmissionMap:H,thicknessMap:at,gradientMap:q,opaque:w.transparent===!1&&w.blending===Tr&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:At,combine:w.combine,mapUv:qt&&x(w.map.channel),aoMapUv:F&&x(w.aoMap.channel),lightMapUv:Vt&&x(w.lightMap.channel),bumpMapUv:yt&&x(w.bumpMap.channel),normalMapUv:kt&&x(w.normalMap.channel),displacementMapUv:Mt&&x(w.displacementMap.channel),emissiveMapUv:Wt&&x(w.emissiveMap.channel),metalnessMapUv:Lt&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:St&&x(w.anisotropyMap.channel),clearcoatMapUv:It&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:U&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:lt&&x(w.sheenRoughnessMap.channel),specularMapUv:wt&&x(w.specularMap.channel),specularColorMapUv:Ct&&x(w.specularColorMap.channel),specularIntensityMapUv:Ft&&x(w.specularIntensityMap.channel),transmissionMapUv:H&&x(w.transmissionMap.channel),thicknessMapUv:at&&x(w.thicknessMap.channel),alphaMapUv:Q&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(kt||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(qt||Q),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:qt&&w.map.isVideoTexture===!0&&ve.getTransfer(w.map.colorSpace)===Ce,decodeVideoTextureEmissive:Wt&&w.emissiveMap.isVideoTexture===!0&&ve.getTransfer(w.emissiveMap.colorSpace)===Ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===de,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:$t&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&w.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function g(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)b.push(R),b.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(b,w),M(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let b=p[w.type],R;if(b){let L=wi[b];R=Rm.clone(L.uniforms)}else R=w.uniforms;return R}function E(w,b){let R;for(let L=0,k=h.length;L<k;L++){let N=h[L];if(N.cacheKey===b){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Nv(i,b,w,r),h.push(R)),R}function S(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function Bv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,p,x,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function o(u,d,f,p,x,m){let g=a(u,d,f,p,x,m);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function l(u,d,f,p,x,m){let g=a(u,d,f,p,x,m);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||Ov),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Hv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new pd,i.set(n,[a])):s>=r.length?(a=new pd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ut};break;case"SpotLight":e={position:new z,direction:new z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wv=0;function Xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qv(i){let t=new Vv,e=Gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Gt,a=new Gt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,E=0,S=0,T=0;c.sort(Xv);for(let w=0,b=c.length;w<b;w++){let R=c[w],L=R.color,k=R.intensity,N=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*k,u+=L.g*k,d+=L.b*k;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],k);T++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=O,f++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(L).multiplyScalar(k),O.distance=N,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[x]=O;let $=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,$.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=$.matrix,R.castShadow){let X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=V,_++}x++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(L).multiplyScalar(k),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=O,m++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let $=R.shadow,X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=O,p++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(k),O.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[g]=O,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==g||A.numDirectionalShadows!==y||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=f,A.pointLength=p,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=y,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=T,n.version=Wv++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let M=c[g];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function md(i){let t=new qv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Yv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new md(i),t.set(s,[o])):r>=a.length?(o=new md(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gh=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wh=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`;function Kv(i,t,e){let n=new Ys,s=new gt,r=new gt,a=new we,o=new Gh({depthPacking:j0}),l=new Wh,c={},h=e.maxTextureSize,u={[bs]:un,[un]:bs,[de]:de},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:$v,fragmentShader:Zv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ld;let g=this.type;this.render=function(S,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ei),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=g!==ji&&this.type===ji,N=g===ji&&this.type!==ji;for(let V=0,O=S.length;V<O;V++){let $=S[V],X=$.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ut=X.getFrameExtents();if(s.multiply(ut),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,X.mapSize.y=r.y)),X.map===null||k===!0||N===!0){let W=this.type!==ji?{minFilter:Wn,magFilter:Wn}:{};X.map!==null&&X.map.dispose(),X.map=new nn(s.x,s.y,W),X.map.texture.name=$.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let pt=X.getViewportCount();for(let W=0;W<pt;W++){let ft=X.getViewport(W);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),L.viewport(a),X.updateMatrices($,W),n=X.getFrustum(),_(T,A,X.camera,$,this.type)}X.isPointLightShadow!==!0&&this.type===ji&&y(X,A),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,R)};function y(S,T){let A=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new nn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,A,f,x,null)}function M(S,T,A,w){let b=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=b.uuid,k=T.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let V=N[k];V===void 0&&(V=b.clone(),N[k]=V,T.addEventListener("dispose",E)),b=V}if(b.visible=T.visible,b.wireframe=T.wireframe,w===ji?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=A}return b}function _(S,T,A,w,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ji)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let k=t.update(S),N=S.material;if(Array.isArray(N)){let V=k.groups;for(let O=0,$=V.length;O<$;O++){let X=V[O],ut=N[X.materialIndex];if(ut&&ut.visible){let pt=M(S,ut,w,b);S.onBeforeShadow(i,S,T,A,k,pt,X),i.renderBufferDirect(A,null,k,pt,S,X),S.onAfterShadow(i,S,T,A,k,pt,X)}}}else if(N.visible){let V=M(S,N,w,b);S.onBeforeShadow(i,S,T,A,k,V,null),i.renderBufferDirect(A,null,k,V,S,null),S.onAfterShadow(i,S,T,A,k,V,null)}}let L=S.children;for(let k=0,N=L.length;k<N;k++)_(L[k],T,A,w,b)}function E(S){S.target.removeEventListener("dispose",E);for(let A in c){let w=c[A],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Jv={[jc]:Qc,[th]:ih,[eh]:sh,[Ir]:nh,[Qc]:jc,[ih]:th,[sh]:eh,[nh]:Ir};function jv(i,t){function e(){let H=!1,at=new we,q=null,Q=new we(0,0,0,0);return{setMask:function(_t){q!==_t&&!H&&(i.colorMask(_t,_t,_t,_t),q=_t)},setLocked:function(_t){H=_t},setClear:function(_t,At,$t,Ee,Ne){Ne===!0&&(_t*=Ee,At*=Ee,$t*=Ee),at.set(_t,At,$t,Ee),Q.equals(at)===!1&&(i.clearColor(_t,At,$t,Ee),Q.copy(at))},reset:function(){H=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let H=!1,at=!1,q=null,Q=null,_t=null;return{setReversed:function(At){if(at!==At){let $t=t.get("EXT_clip_control");at?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Ee=_t;_t=null,this.setClear(Ee)}at=At},getReversed:function(){return at},setTest:function(At){At?vt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(At){q!==At&&!H&&(i.depthMask(At),q=At)},setFunc:function(At){if(at&&(At=Jv[At]),Q!==At){switch(At){case jc:i.depthFunc(i.NEVER);break;case Qc:i.depthFunc(i.ALWAYS);break;case th:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case eh:i.depthFunc(i.EQUAL);break;case nh:i.depthFunc(i.GEQUAL);break;case ih:i.depthFunc(i.GREATER);break;case sh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=At}},setLocked:function(At){H=At},setClear:function(At){_t!==At&&(at&&(At=1-At),i.clearDepth(At),_t=At)},reset:function(){H=!1,q=null,Q=null,_t=null,at=!1}}}function s(){let H=!1,at=null,q=null,Q=null,_t=null,At=null,$t=null,Ee=null,Ne=null;return{setTest:function(ge){H||(ge?vt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(ge){at!==ge&&!H&&(i.stencilMask(ge),at=ge)},setFunc:function(ge,Ze,wn){(q!==ge||Q!==Ze||_t!==wn)&&(i.stencilFunc(ge,Ze,wn),q=ge,Q=Ze,_t=wn)},setOp:function(ge,Ze,wn){(At!==ge||$t!==Ze||Ee!==wn)&&(i.stencilOp(ge,Ze,wn),At=ge,$t=Ze,Ee=wn)},setLocked:function(ge){H=ge},setClear:function(ge){Ne!==ge&&(i.clearStencil(ge),Ne=ge)},reset:function(){H=!1,at=null,q=null,Q=null,_t=null,At=null,$t=null,Ee=null,Ne=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,y=null,M=null,_=null,E=null,S=null,T=new Ut(0,0,0),A=0,w=!1,b=null,R=null,L=null,k=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=$>=2);let ut=null,pt={},W=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),Et=new we().fromArray(W),J=new we().fromArray(ft);function ct(H,at,q,Q){let _t=new Uint8Array(4),At=i.createTexture();i.bindTexture(H,At),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<q;$t++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(at+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return At}let bt={};bt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Ir),yt(!1),kt(yf),vt(i.CULL_FACE),F(Ei);function vt(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Ot(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function jt(H,at){return u[H]!==at?(i.bindFramebuffer(H,at),u[H]=at,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ht(H,at){let q=f,Q=!1;if(H){q=d.get(at),q===void 0&&(q=[],d.set(at,q));let _t=H.textures;if(q.length!==_t.length||q[0]!==i.COLOR_ATTACHMENT0){for(let At=0,$t=_t.length;At<$t;At++)q[At]=i.COLOR_ATTACHMENT0+At;q.length=_t.length,Q=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Q=!0);Q&&i.drawBuffers(q)}function qt(H){return p!==H?(i.useProgram(H),p=H,!0):!1}let nt={[Ws]:i.FUNC_ADD,[E0]:i.FUNC_SUBTRACT,[S0]:i.FUNC_REVERSE_SUBTRACT};nt[T0]=i.MIN,nt[A0]=i.MAX;let xt={[R0]:i.ZERO,[C0]:i.ONE,[I0]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[N0]:i.SRC_ALPHA_SATURATE,[z0]:i.DST_COLOR,[L0]:i.DST_ALPHA,[P0]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[U0]:i.ONE_MINUS_DST_COLOR,[D0]:i.ONE_MINUS_DST_ALPHA,[k0]:i.CONSTANT_COLOR,[F0]:i.ONE_MINUS_CONSTANT_COLOR,[B0]:i.CONSTANT_ALPHA,[O0]:i.ONE_MINUS_CONSTANT_ALPHA};function F(H,at,q,Q,_t,At,$t,Ee,Ne,ge){if(H===Ei){x===!0&&(Ot(i.BLEND),x=!1);return}if(x===!1&&(vt(i.BLEND),x=!0),H!==w0){if(H!==m||ge!==w){if((g!==Ws||_!==Ws)&&(i.blendEquation(i.FUNC_ADD),g=Ws,_=Ws),ge)switch(H){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ws:i.blendFunc(i.ONE,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Es:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ws:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Es:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,M=null,E=null,S=null,T.set(0,0,0),A=0,m=H,w=ge}return}_t=_t||at,At=At||q,$t=$t||Q,(at!==g||_t!==_)&&(i.blendEquationSeparate(nt[at],nt[_t]),g=at,_=_t),(q!==y||Q!==M||At!==E||$t!==S)&&(i.blendFuncSeparate(xt[q],xt[Q],xt[At],xt[$t]),y=q,M=Q,E=At,S=$t),(Ee.equals(T)===!1||Ne!==A)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Ne),T.copy(Ee),A=Ne),m=H,w=!1}function Vt(H,at){H.side===de?Ot(i.CULL_FACE):vt(i.CULL_FACE);let q=H.side===un;at&&(q=!q),yt(q),H.blending===Tr&&H.transparent===!1?F(Ei):F(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Q=H.stencilWrite;o.setTest(Q),Q&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Wt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function kt(H){H!==_0?(vt(i.CULL_FACE),H!==R&&(H===yf?i.cullFace(i.BACK):H===b0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),R=H}function Mt(H){H!==L&&(O&&i.lineWidth(H),L=H)}function Wt(H,at,q){H?(vt(i.POLYGON_OFFSET_FILL),(k!==at||N!==q)&&(i.polygonOffset(at,q),k=at,N=q)):Ot(i.POLYGON_OFFSET_FILL)}function Lt(H){H?vt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function P(H){H===void 0&&(H=i.TEXTURE0+V-1),ut!==H&&(i.activeTexture(H),ut=H)}function C(H,at,q){q===void 0&&(ut===null?q=i.TEXTURE0+V-1:q=ut);let Q=pt[q];Q===void 0&&(Q={type:void 0,texture:void 0},pt[q]=Q),(Q.type!==H||Q.texture!==at)&&(ut!==q&&(i.activeTexture(q),ut=q),i.bindTexture(H,at||bt[H]),Q.type=H,Q.texture=at)}function j(){let H=pt[ut];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function U(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function D(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function B(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(H){Et.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Et.copy(H))}function lt(H){J.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function wt(H,at){let q=c.get(at);q===void 0&&(q=new WeakMap,c.set(at,q));let Q=q.get(H);Q===void 0&&(Q=i.getUniformBlockIndex(at,H.name),q.set(H,Q))}function Ct(H,at){let Q=c.get(at).get(H);l.get(at)!==Q&&(i.uniformBlockBinding(at,Q,H.__bindingPointIndex),l.set(at,Q))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,pt={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,y=null,M=null,_=null,E=null,S=null,T=new Ut(0,0,0),A=0,w=!1,b=null,R=null,L=null,k=null,N=null,Et.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ot,bindFramebuffer:jt,drawBuffers:Ht,useProgram:qt,setBlending:F,setMaterial:Vt,setFlipSided:yt,setCullFace:kt,setLineWidth:Mt,setPolygonOffset:Wt,setScissorTest:Lt,activeTexture:P,bindTexture:C,unbindTexture:j,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:B,texImage3D:Y,updateUBOMapping:wt,uniformBlockBinding:Ct,texStorage2D:U,texStorage3D:D,texSubImage2D:it,texSubImage3D:Dt,compressedTexSubImage2D:St,compressedTexSubImage3D:It,scissor:ot,viewport:lt,reset:Ft}}function gd(i,t,e,n){let s=Qv(n);switch(e){case kd:return i*t;case Bd:return i*t;case Od:return i*t*2;case wu:return i*t/s.components*s.byteLength;case Eu:return i*t/s.components*s.byteLength;case Hd:return i*t*2/s.components*s.byteLength;case Su:return i*t*2/s.components*s.byteLength;case Fd:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Tu:return i*t*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:case hh:return Math.max(i,16)*Math.max(t,8)/4;case oh:case ch:return Math.max(i,8)*Math.max(t,8)/2;case uh:case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qo:case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vd:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qv(i){switch(i){case di:case zd:return{byteLength:1,components:1};case Sa:case Ud:case Ge:return{byteLength:2,components:1};case _u:case bu:return{byteLength:2,components:4};case ns:case Mu:case Tn:return{byteLength:4,components:1};case Nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ty(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,C){return f?new OffscreenCanvas(P,C):Ko("canvas")}function x(P,C,j){let ht=1,dt=Lt(P);if((dt.width>j||dt.height>j)&&(ht=j/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let it=Math.floor(ht*dt.width),Dt=Math.floor(ht*dt.height);u===void 0&&(u=p(it,Dt));let St=C?p(it,Dt):u;return St.width=it,St.height=Dt,St.getContext("2d").drawImage(P,0,0,it,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+it+"x"+Dt+")."),St}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,C,j,ht,dt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let it=C;if(C===i.RED&&(j===i.FLOAT&&(it=i.R32F),j===i.HALF_FLOAT&&(it=i.R16F),j===i.UNSIGNED_BYTE&&(it=i.R8)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(it=i.R8UI),j===i.UNSIGNED_SHORT&&(it=i.R16UI),j===i.UNSIGNED_INT&&(it=i.R32UI),j===i.BYTE&&(it=i.R8I),j===i.SHORT&&(it=i.R16I),j===i.INT&&(it=i.R32I)),C===i.RG&&(j===i.FLOAT&&(it=i.RG32F),j===i.HALF_FLOAT&&(it=i.RG16F),j===i.UNSIGNED_BYTE&&(it=i.RG8)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(it=i.RG8UI),j===i.UNSIGNED_SHORT&&(it=i.RG16UI),j===i.UNSIGNED_INT&&(it=i.RG32UI),j===i.BYTE&&(it=i.RG8I),j===i.SHORT&&(it=i.RG16I),j===i.INT&&(it=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(it=i.RGB8UI),j===i.UNSIGNED_SHORT&&(it=i.RGB16UI),j===i.UNSIGNED_INT&&(it=i.RGB32UI),j===i.BYTE&&(it=i.RGB8I),j===i.SHORT&&(it=i.RGB16I),j===i.INT&&(it=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),j===i.UNSIGNED_INT&&(it=i.RGBA32UI),j===i.BYTE&&(it=i.RGBA8I),j===i.SHORT&&(it=i.RGBA16I),j===i.INT&&(it=i.RGBA32I)),C===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),C===i.RGBA){let Dt=dt?Tl:ve.getTransfer(ht);j===i.FLOAT&&(it=i.RGBA32F),j===i.HALF_FLOAT&&(it=i.RGBA16F),j===i.UNSIGNED_BYTE&&(it=Dt===Ce?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(P,C){let j;return P?C===null||C===ns||C===Dr?j=i.DEPTH24_STENCIL8:C===Tn?j=i.DEPTH32F_STENCIL8:C===Sa&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ns||C===Dr?j=i.DEPTH_COMPONENT24:C===Tn?j=i.DEPTH_COMPONENT32F:C===Sa&&(j=i.DEPTH_COMPONENT16),j}function E(P,C){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wn&&P.minFilter!==Ve?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function S(P){let C=P.target;C.removeEventListener("dispose",S),A(C),C.isVideoTexture&&h.delete(C)}function T(P){let C=P.target;C.removeEventListener("dispose",T),b(C)}function A(P){let C=n.get(P);if(C.__webglInit===void 0)return;let j=P.source,ht=d.get(j);if(ht){let dt=ht[C.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(P),Object.keys(ht).length===0&&d.delete(j)}n.remove(P)}function w(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let j=P.source,ht=d.get(j);delete ht[C.__cacheKey],a.memory.textures--}function b(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(C.__webglFramebuffer[ht]))for(let dt=0;dt<C.__webglFramebuffer[ht].length;dt++)i.deleteFramebuffer(C.__webglFramebuffer[ht][dt]);else i.deleteFramebuffer(C.__webglFramebuffer[ht]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ht])}else{if(Array.isArray(C.__webglFramebuffer))for(let ht=0;ht<C.__webglFramebuffer.length;ht++)i.deleteFramebuffer(C.__webglFramebuffer[ht]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ht=0;ht<C.__webglColorRenderbuffer.length;ht++)C.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ht]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let j=P.textures;for(let ht=0,dt=j.length;ht<dt;ht++){let it=n.get(j[ht]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(j[ht])}n.remove(P)}let R=0;function L(){R=0}function k(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function N(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function V(P,C){let j=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){let ht=P.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(j,P,C);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function O(P,C){let j=n.get(P);if(P.version>0&&j.__version!==P.version){J(j,P,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function $(P,C){let j=n.get(P);if(P.version>0&&j.__version!==P.version){J(j,P,C);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function X(P,C){let j=n.get(P);if(P.version>0&&j.__version!==P.version){ct(j,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}let ut={[xn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[ah]:i.MIRRORED_REPEAT},pt={[Wn]:i.NEAREST,[K0]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},W={[tm]:i.NEVER,[am]:i.ALWAYS,[em]:i.LESS,[Gd]:i.LEQUAL,[nm]:i.EQUAL,[rm]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function ft(P,C){if(C.type===Tn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ve||C.magFilter===mc||C.magFilter===uo||C.magFilter===hn||C.minFilter===Ve||C.minFilter===mc||C.minFilter===uo||C.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ut[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ut[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ut[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,pt[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,pt[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,W[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Wn||C.minFilter!==uo&&C.minFilter!==hn||C.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Et(P,C){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",S));let ht=C.source,dt=d.get(ht);dt===void 0&&(dt={},d.set(ht,dt));let it=N(C);if(it!==P.__cacheKey){dt[it]===void 0&&(dt[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),dt[it].usedTimes++;let Dt=dt[P.__cacheKey];Dt!==void 0&&(dt[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(C)),P.__cacheKey=it,P.__webglTexture=dt[it].texture}return j}function J(P,C,j){let ht=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ht=i.TEXTURE_3D);let dt=Et(P,C),it=C.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+j);let Dt=n.get(it);if(it.version!==Dt.__version||dt===!0){e.activeTexture(i.TEXTURE0+j);let St=ve.getPrimaries(ve.workingColorSpace),It=C.colorSpace===_s?null:ve.getPrimaries(C.colorSpace),U=C.colorSpace===_s||St===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let D=x(C.image,!1,s.maxTextureSize);D=Wt(C,D);let B=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),ot=M(C.internalFormat,B,Y,C.colorSpace,C.isVideoTexture);ft(ht,C);let lt,wt=C.mipmaps,Ct=C.isVideoTexture!==!0,Ft=Dt.__version===void 0||dt===!0,H=it.dataReady,at=E(C,D);if(C.isDepthTexture)ot=_(C.format===zr,C.type),Ft&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,ot,D.width,D.height):e.texImage2D(i.TEXTURE_2D,0,ot,D.width,D.height,0,B,Y,null));else if(C.isDataTexture)if(wt.length>0){Ct&&Ft&&e.texStorage2D(i.TEXTURE_2D,at,ot,wt[0].width,wt[0].height);for(let q=0,Q=wt.length;q<Q;q++)lt=wt[q],Ct?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,lt.width,lt.height,B,Y,lt.data):e.texImage2D(i.TEXTURE_2D,q,ot,lt.width,lt.height,0,B,Y,lt.data);C.generateMipmaps=!1}else Ct?(Ft&&e.texStorage2D(i.TEXTURE_2D,at,ot,D.width,D.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,B,Y,D.data)):e.texImage2D(i.TEXTURE_2D,0,ot,D.width,D.height,0,B,Y,D.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ct&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,ot,wt[0].width,wt[0].height,D.depth);for(let q=0,Q=wt.length;q<Q;q++)if(lt=wt[q],C.format!==gn)if(B!==null)if(Ct){if(H)if(C.layerUpdates.size>0){let _t=gd(lt.width,lt.height,C.format,C.type);for(let At of C.layerUpdates){let $t=lt.data.subarray(At*_t/lt.data.BYTES_PER_ELEMENT,(At+1)*_t/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,At,lt.width,lt.height,1,B,$t)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,lt.width,lt.height,D.depth,B,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,ot,lt.width,lt.height,D.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,lt.width,lt.height,D.depth,B,Y,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,ot,lt.width,lt.height,D.depth,0,B,Y,lt.data)}else{Ct&&Ft&&e.texStorage2D(i.TEXTURE_2D,at,ot,wt[0].width,wt[0].height);for(let q=0,Q=wt.length;q<Q;q++)lt=wt[q],C.format!==gn?B!==null?Ct?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,lt.width,lt.height,B,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,ot,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,lt.width,lt.height,B,Y,lt.data):e.texImage2D(i.TEXTURE_2D,q,ot,lt.width,lt.height,0,B,Y,lt.data)}else if(C.isDataArrayTexture)if(Ct){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,ot,D.width,D.height,D.depth),H)if(C.layerUpdates.size>0){let q=gd(D.width,D.height,C.format,C.type);for(let Q of C.layerUpdates){let _t=D.data.subarray(Q*q/D.data.BYTES_PER_ELEMENT,(Q+1)*q/D.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,D.width,D.height,1,B,Y,_t)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,B,Y,D.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,D.width,D.height,D.depth,0,B,Y,D.data);else if(C.isData3DTexture)Ct?(Ft&&e.texStorage3D(i.TEXTURE_3D,at,ot,D.width,D.height,D.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,B,Y,D.data)):e.texImage3D(i.TEXTURE_3D,0,ot,D.width,D.height,D.depth,0,B,Y,D.data);else if(C.isFramebufferTexture){if(Ft)if(Ct)e.texStorage2D(i.TEXTURE_2D,at,ot,D.width,D.height);else{let q=D.width,Q=D.height;for(let _t=0;_t<at;_t++)e.texImage2D(i.TEXTURE_2D,_t,ot,q,Q,0,B,Y,null),q>>=1,Q>>=1}}else if(wt.length>0){if(Ct&&Ft){let q=Lt(wt[0]);e.texStorage2D(i.TEXTURE_2D,at,ot,q.width,q.height)}for(let q=0,Q=wt.length;q<Q;q++)lt=wt[q],Ct?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,B,Y,lt):e.texImage2D(i.TEXTURE_2D,q,ot,B,Y,lt);C.generateMipmaps=!1}else if(Ct){if(Ft){let q=Lt(D);e.texStorage2D(i.TEXTURE_2D,at,ot,q.width,q.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,B,Y,D)}else e.texImage2D(i.TEXTURE_2D,0,ot,B,Y,D);m(C)&&g(ht),Dt.__version=it.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function ct(P,C,j){if(C.image.length!==6)return;let ht=Et(P,C),dt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);let it=n.get(dt);if(dt.version!==it.__version||ht===!0){e.activeTexture(i.TEXTURE0+j);let Dt=ve.getPrimaries(ve.workingColorSpace),St=C.colorSpace===_s?null:ve.getPrimaries(C.colorSpace),It=C.colorSpace===_s||Dt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let U=C.isCompressedTexture||C.image[0].isCompressedTexture,D=C.image[0]&&C.image[0].isDataTexture,B=[];for(let Q=0;Q<6;Q++)!U&&!D?B[Q]=x(C.image[Q],!0,s.maxCubemapSize):B[Q]=D?C.image[Q].image:C.image[Q],B[Q]=Wt(C,B[Q]);let Y=B[0],ot=r.convert(C.format,C.colorSpace),lt=r.convert(C.type),wt=M(C.internalFormat,ot,lt,C.colorSpace),Ct=C.isVideoTexture!==!0,Ft=it.__version===void 0||ht===!0,H=dt.dataReady,at=E(C,Y);ft(i.TEXTURE_CUBE_MAP,C);let q;if(U){Ct&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,wt,Y.width,Y.height);for(let Q=0;Q<6;Q++){q=B[Q].mipmaps;for(let _t=0;_t<q.length;_t++){let At=q[_t];C.format!==gn?ot!==null?Ct?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,At.width,At.height,ot,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,wt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,At.width,At.height,ot,lt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,wt,At.width,At.height,0,ot,lt,At.data)}}}else{if(q=C.mipmaps,Ct&&Ft){q.length>0&&at++;let Q=Lt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(D){Ct?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,B[Q].width,B[Q].height,ot,lt,B[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,wt,B[Q].width,B[Q].height,0,ot,lt,B[Q].data);for(let _t=0;_t<q.length;_t++){let $t=q[_t].image[Q].image;Ct?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,$t.width,$t.height,ot,lt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,wt,$t.width,$t.height,0,ot,lt,$t.data)}}else{Ct?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ot,lt,B[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,wt,ot,lt,B[Q]);for(let _t=0;_t<q.length;_t++){let At=q[_t];Ct?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,ot,lt,At.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,wt,ot,lt,At.image[Q])}}}m(C)&&g(i.TEXTURE_CUBE_MAP),it.__version=dt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function bt(P,C,j,ht,dt,it){let Dt=r.convert(j.format,j.colorSpace),St=r.convert(j.type),It=M(j.internalFormat,Dt,St,j.colorSpace),U=n.get(C),D=n.get(j);if(D.__renderTarget=C,!U.__hasExternalTextures){let B=Math.max(1,C.width>>it),Y=Math.max(1,C.height>>it);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,it,It,B,Y,C.depth,0,Dt,St,null):e.texImage2D(dt,it,It,B,Y,0,Dt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),kt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,dt,D.__webglTexture,0,yt(C)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,dt,D.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(P,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let ht=C.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,it=_(C.stencilBuffer,dt),Dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=yt(C);kt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,it,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,it,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,it,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,P)}else{let ht=C.textures;for(let dt=0;dt<ht.length;dt++){let it=ht[dt],Dt=r.convert(it.format,it.colorSpace),St=r.convert(it.type),It=M(it.internalFormat,Dt,St,it.colorSpace),U=yt(C);j&&kt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,It,C.width,C.height):kt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,It,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,It,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(C.depthTexture);ht.__renderTarget=C,(!ht.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let dt=ht.__webglTexture,it=yt(C);if(C.depthTexture.format===Ar)kt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(C.depthTexture.format===zr)kt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function jt(P){let C=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let ht=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ht){let dt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),C.__depthDisposeCallback=dt}C.__boundDepthTexture=ht}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ot(C.__webglFramebuffer,P)}else if(j){C.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ht]),C.__webglDepthbuffer[ht]===void 0)C.__webglDepthbuffer[ht]=i.createRenderbuffer(),vt(C.__webglDepthbuffer[ht],P,!1);else{let dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),vt(C.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(P,C,j){let ht=n.get(P);C!==void 0&&bt(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&jt(P)}function qt(P){let C=P.texture,j=n.get(P),ht=n.get(C);P.addEventListener("dispose",T);let dt=P.textures,it=P.isWebGLCubeRenderTarget===!0,Dt=dt.length>1;if(Dt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=C.version,a.memory.textures++),it){j.__webglFramebuffer=[];for(let St=0;St<6;St++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[St]=[];for(let It=0;It<C.mipmaps.length;It++)j.__webglFramebuffer[St][It]=i.createFramebuffer()}else j.__webglFramebuffer[St]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let St=0;St<C.mipmaps.length;St++)j.__webglFramebuffer[St]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let St=0,It=dt.length;St<It;St++){let U=n.get(dt[St]);U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&kt(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let St=0;St<dt.length;St++){let It=dt[St];j.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[St]);let U=r.convert(It.format,It.colorSpace),D=r.convert(It.type),B=M(It.internalFormat,U,D,It.colorSpace,P.isXRRenderTarget===!0),Y=yt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,B,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,j.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),ft(i.TEXTURE_CUBE_MAP,C);for(let St=0;St<6;St++)if(C.mipmaps&&C.mipmaps.length>0)for(let It=0;It<C.mipmaps.length;It++)bt(j.__webglFramebuffer[St][It],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,It);else bt(j.__webglFramebuffer[St],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(C)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let St=0,It=dt.length;St<It;St++){let U=dt[St],D=n.get(U);e.bindTexture(i.TEXTURE_2D,D.__webglTexture),ft(i.TEXTURE_2D,U),bt(j.__webglFramebuffer,P,U,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(U)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(St=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),ft(St,C),C.mipmaps&&C.mipmaps.length>0)for(let It=0;It<C.mipmaps.length;It++)bt(j.__webglFramebuffer[It],P,C,i.COLOR_ATTACHMENT0,St,It);else bt(j.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,St,0);m(C)&&g(St),e.unbindTexture()}P.depthBuffer&&jt(P)}function nt(P){let C=P.textures;for(let j=0,ht=C.length;j<ht;j++){let dt=C[j];if(m(dt)){let it=y(P),Dt=n.get(dt).__webglTexture;e.bindTexture(it,Dt),g(it),e.unbindTexture()}}}let xt=[],F=[];function Vt(P){if(P.samples>0){if(kt(P)===!1){let C=P.textures,j=P.width,ht=P.height,dt=i.COLOR_BUFFER_BIT,it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(P),St=C.length>1;if(St)for(let It=0;It<C.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let It=0;It<C.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[It]);let U=n.get(C[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,j,ht,0,0,j,ht,dt,i.NEAREST),l===!0&&(xt.length=0,F.length=0,xt.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(xt.push(it),F.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let It=0;It<C.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[It]);let U=n.get(C[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function kt(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Mt(P){let C=a.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function Wt(P,C){let j=P.colorSpace,ht=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Ii&&j!==_s&&(ve.getTransfer(j)===Ce?(ht!==gn||dt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function Lt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=Ht,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=kt}function ey(i,t){function e(n,s=_s){let r,a=ve.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===_u)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return i.BYTE;if(n===Ud)return i.SHORT;if(n===Sa)return i.UNSIGNED_SHORT;if(n===Mu)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Ge)return i.HALF_FLOAT;if(n===kd)return i.ALPHA;if(n===Fd)return i.RGB;if(n===gn)return i.RGBA;if(n===Bd)return i.LUMINANCE;if(n===Od)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===wu)return i.RED;if(n===Eu)return i.RED_INTEGER;if(n===Hd)return i.RG;if(n===Su)return i.RG_INTEGER;if(n===Tu)return i.RGBA_INTEGER;if(n===Vo||n===Go||n===Wo||n===Xo)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===lh||n===ch||n===hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uh||n===fh||n===dh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uh||n===fh)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ph||n===mh||n===gh||n===xh||n===vh||n===yh||n===Mh||n===_h||n===bh||n===wh||n===Eh||n===Sh||n===Th||n===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ph)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Th)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Rh||n===Ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vd||n===Ih||n===Ph||n===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xh=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ze=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Ss{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=new qh,m=e.getContextAttributes(),g=null,y=null,M=[],_=[],E=new gt,S=null,T=new cn;T.viewport=new we;let A=new cn;A.viewport=new we;let w=[T,A],b=new Xh,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=M[J];return ct===void 0&&(ct=new Ma,M[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=M[J];return ct===void 0&&(ct=new Ma,M[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=M[J];return ct===void 0&&(ct=new Ma,M[J]=ct),ct.getHandSpace()};function k(J){let ct=_.indexOf(J.inputSource);if(ct===-1)return;let bt=M[ct];bt!==void 0&&(bt.update(J.inputSource,J.frame,c||a),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let J=0;J<M.length;J++){let ct=_[J];ct!==null&&(_[J]=null,M[J].disconnect(ct))}R=null,L=null,x.reset(),t.setRenderTarget(g),f=null,d=null,u=null,s=null,y=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new nn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,bt=null,vt=null;m.depth&&(vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?zr:Ar,bt=m.stencil?Dr:ns);let Ot={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new nn(d.textureWidth,d.textureHeight,{format:gn,type:di,depthTexture:new Fr(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(J){for(let ct=0;ct<J.removed.length;ct++){let bt=J.removed[ct],vt=_.indexOf(bt);vt>=0&&(_[vt]=null,M[vt].disconnect(bt))}for(let ct=0;ct<J.added.length;ct++){let bt=J.added[ct],vt=_.indexOf(bt);if(vt===-1){for(let jt=0;jt<M.length;jt++)if(jt>=_.length){_.push(bt),vt=jt;break}else if(_[jt]===null){_[jt]=bt,vt=jt;break}if(vt===-1)break}let Ot=M[vt];Ot&&Ot.connect(bt)}}let O=new z,$=new z;function X(J,ct,bt){O.setFromMatrixPosition(ct.matrixWorld),$.setFromMatrixPosition(bt.matrixWorld);let vt=O.distanceTo($),Ot=ct.projectionMatrix.elements,jt=bt.projectionMatrix.elements,Ht=Ot[14]/(Ot[10]-1),qt=Ot[14]/(Ot[10]+1),nt=(Ot[9]+1)/Ot[5],xt=(Ot[9]-1)/Ot[5],F=(Ot[8]-1)/Ot[0],Vt=(jt[8]+1)/jt[0],yt=Ht*F,kt=Ht*Vt,Mt=vt/(-F+Vt),Wt=Mt*-F;if(ct.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Wt),J.translateZ(Mt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ot[10]===-1)J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Lt=Ht+Mt,P=qt+Mt,C=yt-Wt,j=kt+(vt-Wt),ht=nt*qt/P*Lt,dt=xt*qt/P*Lt;J.projectionMatrix.makePerspective(C,j,ht,dt,Lt,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ut(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,bt=J.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),b.near=A.near=T.near=ct,b.far=A.far=T.far=bt,(R!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,L=b.far),T.layers.mask=J.layers.mask|2,A.layers.mask=J.layers.mask|4,b.layers.mask=T.layers.mask|A.layers.mask;let vt=J.parent,Ot=b.cameras;ut(b,vt);for(let jt=0;jt<Ot.length;jt++)ut(Ot[jt],vt);Ot.length===2?X(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),pt(J,b,vt)};function pt(J,ct,bt){bt===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Zo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let W=null;function ft(J,ct){if(h=ct.getViewerPose(c||a),p=ct,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let vt=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,vt=!0);for(let jt=0;jt<bt.length;jt++){let Ht=bt[jt],qt=null;if(f!==null)qt=f.getViewport(Ht);else{let xt=u.getViewSubImage(d,Ht);qt=xt.viewport,jt===0&&(t.setRenderTargetTextures(y,xt.colorTexture,d.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(y))}let nt=w[jt];nt===void 0&&(nt=new cn,nt.layers.enable(jt),nt.viewport=new we,w[jt]=nt),nt.matrix.fromArray(Ht.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ht.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(qt.x,qt.y,qt.width,qt.height),jt===0&&(b.matrix.copy(nt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),vt===!0&&b.cameras.push(nt)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let jt=u.getDepthInformation(bt[0]);jt&&jt.isValid&&jt.texture&&x.init(t,jt,s.renderState)}}for(let bt=0;bt<M.length;bt++){let vt=_[bt],Ot=M[bt];vt!==null&&Ot!==void 0&&Ot.update(vt,ct,c||a)}W&&W(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let Et=new Yd;Et.setAnimationLoop(ft),this.setAnimationLoop=function(J){W=J},this.dispose=function(){}}},Vs=new qe,ry=new Gt;function ay(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,qd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,Vs.copy(_),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(Vs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function c(y,M){let _=s[y.id];_===void 0&&(p(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){let M=u();y.__bindingPointIndex=M;let _=i.createBuffer(),E=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,T=_.length;S<T;S++){let A=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,b=A.length;w<b;w++){let R=A[w];if(f(R,S,w,E)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],N=0;for(let V=0;V<k.length;V++){let O=k[V],$=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+N,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,_,E){let S=y.value,T=M+"_"+_;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let A=E[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(y){let M=y.uniforms,_=0,E=16;for(let T=0,A=M.length;T<A;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,R=w.length;b<R;b++){let L=w[b],k=Array.isArray(L.value)?L.value:[L.value];for(let N=0,V=k.length;N<V;N++){let O=k[N],$=x(O),X=_%E,ut=X%$.boundary,pt=X+ut;_+=ut,pt!==0&&E-pt<$.storage&&(_+=E-pt),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=$.storage}}}let S=_%E;return S>0&&(_+=E-S),y.__size=_,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var il=class{constructor(t={}){let{canvas:e=lm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this.toneMapping=Si,this.toneMappingExposure=1;let _=this,E=!1,S=0,T=0,A=null,w=-1,b=null,R=new we,L=new we,k=null,N=new Ut(0),V=0,O=e.width,$=e.height,X=1,ut=null,pt=null,W=new we(0,0,O,$),ft=new we(0,0,O,$),Et=!1,J=new Ys,ct=!1,bt=!1,vt=new Gt,Ot=new Gt,jt=new z,Ht=new we,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function xt(){return A===null?X:1}let F=n;function Vt(I,Z){return e.getContext(I,Z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xu}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let Z="webgl2";if(F=Vt(Z,I),F===null)throw Vt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let yt,kt,Mt,Wt,Lt,P,C,j,ht,dt,it,Dt,St,It,U,D,B,Y,ot,lt,wt,Ct,Ft,H;function at(){yt=new w1(F),yt.init(),Ct=new ey(F,yt),kt=new x1(F,yt,t,Ct),Mt=new jv(F,yt),kt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Wt=new T1(F),Lt=new Bv,P=new ty(F,yt,Mt,Lt,kt,Ct,Wt),C=new y1(_),j=new b1(_),ht=new Dm(F),Ft=new m1(F,ht),dt=new E1(F,ht,Wt,Ft),it=new R1(F,dt,ht,Wt),ot=new A1(F,kt,P),D=new v1(Lt),Dt=new Fv(_,C,j,yt,kt,Ft,D),St=new ay(_,Lt),It=new Hv,U=new Yv(yt),Y=new p1(_,C,j,Mt,it,f,l),B=new Kv(_,it,kt),H=new oy(F,Wt,kt,Mt),lt=new g1(F,yt,Wt),wt=new S1(F,yt,Wt),Wt.programs=Dt.programs,_.capabilities=kt,_.extensions=yt,_.properties=Lt,_.renderLists=It,_.shadowMap=B,_.state=Mt,_.info=Wt}at();let q=new Yh(_,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(O,$,!1))},this.getSize=function(I){return I.set(O,$)},this.setSize=function(I,Z,tt=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,$=Z,e.width=Math.floor(I*X),e.height=Math.floor(Z*X),tt===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(O*X,$*X).floor()},this.setDrawingBufferSize=function(I,Z,tt){O=I,$=Z,X=tt,e.width=Math.floor(I*tt),e.height=Math.floor(Z*tt),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(W)},this.setViewport=function(I,Z,tt,et){I.isVector4?W.set(I.x,I.y,I.z,I.w):W.set(I,Z,tt,et),Mt.viewport(R.copy(W).multiplyScalar(X).round())},this.getScissor=function(I){return I.copy(ft)},this.setScissor=function(I,Z,tt,et){I.isVector4?ft.set(I.x,I.y,I.z,I.w):ft.set(I,Z,tt,et),Mt.scissor(L.copy(ft).multiplyScalar(X).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(I){Mt.setScissorTest(Et=I)},this.setOpaqueSort=function(I){ut=I},this.setTransparentSort=function(I){pt=I},this.getClearColor=function(I){return I.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor.apply(Y,arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha.apply(Y,arguments)},this.clear=function(I=!0,Z=!0,tt=!0){let et=0;if(I){let K=!1;if(A!==null){let Tt=A.texture.format;K=Tt===Tu||Tt===Su||Tt===Eu}if(K){let Tt=A.texture.type,Bt=Tt===di||Tt===ns||Tt===Sa||Tt===Dr||Tt===_u||Tt===bu,Zt=Y.getClearColor(),Kt=Y.getClearAlpha(),ae=Zt.r,he=Zt.g,Jt=Zt.b;Bt?(p[0]=ae,p[1]=he,p[2]=Jt,p[3]=Kt,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=ae,x[1]=he,x[2]=Jt,x[3]=Kt,F.clearBufferiv(F.COLOR,0,x))}else et|=F.COLOR_BUFFER_BIT}Z&&(et|=F.DEPTH_BUFFER_BIT),tt&&(et|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",At,!1),It.dispose(),U.dispose(),Lt.dispose(),C.dispose(),j.dispose(),it.dispose(),Ft.dispose(),H.dispose(),Dt.dispose(),q.dispose(),q.removeEventListener("sessionstart",_i),q.removeEventListener("sessionend",Wi),oi.stop()};function Q(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let I=Wt.autoReset,Z=B.enabled,tt=B.autoUpdate,et=B.needsUpdate,K=B.type;at(),Wt.autoReset=I,B.enabled=Z,B.autoUpdate=tt,B.needsUpdate=et,B.type=K}function At(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function $t(I){let Z=I.target;Z.removeEventListener("dispose",$t),Ee(Z)}function Ee(I){Ne(I),Lt.remove(I)}function Ne(I){let Z=Lt.get(I).programs;Z!==void 0&&(Z.forEach(function(tt){Dt.releaseProgram(tt)}),I.isShaderMaterial&&Dt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,tt,et,K,Tt){Z===null&&(Z=qt);let Bt=K.isMesh&&K.matrixWorld.determinant()<0,Zt=v0(I,Z,tt,et,K);Mt.setMaterial(et,Bt);let Kt=tt.index,ae=1;if(et.wireframe===!0){if(Kt=dt.getWireframeAttribute(tt),Kt===void 0)return;ae=2}let he=tt.drawRange,Jt=tt.attributes.position,_e=he.start*ae,De=(he.start+he.count)*ae;Tt!==null&&(_e=Math.max(_e,Tt.start*ae),De=Math.min(De,(Tt.start+Tt.count)*ae)),Kt!==null?(_e=Math.max(_e,0),De=Math.min(De,Kt.count)):Jt!=null&&(_e=Math.max(_e,0),De=Math.min(De,Jt.count));let ke=De-_e;if(ke<0||ke===1/0)return;Ft.setup(K,et,Zt,tt,Kt);let zn,Se=lt;if(Kt!==null&&(zn=ht.get(Kt),Se=wt,Se.setIndex(zn)),K.isMesh)et.wireframe===!0?(Mt.setLineWidth(et.wireframeLinewidth*xt()),Se.setMode(F.LINES)):Se.setMode(F.TRIANGLES);else if(K.isLine){let Qt=et.linewidth;Qt===void 0&&(Qt=1),Mt.setLineWidth(Qt*xt()),K.isLineSegments?Se.setMode(F.LINES):K.isLineLoop?Se.setMode(F.LINE_LOOP):Se.setMode(F.LINE_STRIP)}else K.isPoints?Se.setMode(F.POINTS):K.isSprite&&Se.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Se.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))Se.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Qt=K._multiDrawStarts,Xi=K._multiDrawCounts,Te=K._multiDrawCount,li=Kt?ht.get(Kt).bytesPerElement:1,lr=Lt.get(et).currentProgram.getUniforms();for(let On=0;On<Te;On++)lr.setValue(F,"_gl_DrawID",On),Se.render(Qt[On]/li,Xi[On])}else if(K.isInstancedMesh)Se.renderInstances(_e,ke,K.count);else if(tt.isInstancedBufferGeometry){let Qt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Xi=Math.min(tt.instanceCount,Qt);Se.renderInstances(_e,ke,Xi)}else Se.render(_e,ke)};function ge(I,Z,tt){I.transparent===!0&&I.side===de&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,ho(I,Z,tt),I.side=bs,I.needsUpdate=!0,ho(I,Z,tt),I.side=de):ho(I,Z,tt)}this.compile=function(I,Z,tt=null){tt===null&&(tt=I),g=U.get(tt),g.init(Z),M.push(g),tt.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),I!==tt&&I.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();let et=new Set;return I.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let Bt=0;Bt<Tt.length;Bt++){let Zt=Tt[Bt];ge(Zt,tt,K),et.add(Zt)}else ge(Tt,tt,K),et.add(Tt)}),M.pop(),g=null,et},this.compileAsync=function(I,Z,tt=null){let et=this.compile(I,Z,tt);return new Promise(K=>{function Tt(){if(et.forEach(function(Bt){Lt.get(Bt).currentProgram.isReady()&&et.delete(Bt)}),et.size===0){K(I);return}setTimeout(Tt,10)}yt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ze=null;function wn(I){Ze&&Ze(I)}function _i(){oi.stop()}function Wi(){oi.start()}let oi=new Yd;oi.setAnimationLoop(wn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(I){Ze=I,q.setAnimationLoop(I),I===null?oi.stop():oi.start()},q.addEventListener("sessionstart",_i),q.addEventListener("sessionend",Wi),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(Z),Z=q.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Z,A),g=U.get(I,M.length),g.init(Z),M.push(g),Ot.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(Ot),bt=this.localClippingEnabled,ct=D.init(this.clippingPlanes,bt),m=It.get(I,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){let Tt=_.xr.getDepthSensingMesh();Tt!==null&&oa(Tt,Z,-1/0,_.sortObjects)}oa(I,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ut,pt),nt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,nt&&Y.addToRenderList(m,I),this.info.render.frame++,ct===!0&&D.beginShadows();let tt=g.state.shadowsArray;B.render(tt,I,Z),ct===!0&&D.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,K=m.transmissive;if(g.setupLights(),Z.isArrayCamera){let Tt=Z.cameras;if(K.length>0)for(let Bt=0,Zt=Tt.length;Bt<Zt;Bt++){let Kt=Tt[Bt];pf(et,K,I,Kt)}nt&&Y.render(I);for(let Bt=0,Zt=Tt.length;Bt<Zt;Bt++){let Kt=Tt[Bt];lo(m,I,Kt,Kt.viewport)}}else K.length>0&&pf(et,K,I,Z),nt&&Y.render(I),lo(m,I,Z);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,Z),Ft.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(g=M[M.length-1],ct===!0&&D.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function oa(I,Z,tt,et){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)tt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||J.intersectsSprite(I)){et&&Ht.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ot);let Bt=it.update(I),Zt=I.material;Zt.visible&&m.push(I,Bt,Zt,tt,Ht.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||J.intersectsObject(I))){let Bt=it.update(I),Zt=I.material;if(et&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ht.copy(I.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ht.copy(Bt.boundingSphere.center)),Ht.applyMatrix4(I.matrixWorld).applyMatrix4(Ot)),Array.isArray(Zt)){let Kt=Bt.groups;for(let ae=0,he=Kt.length;ae<he;ae++){let Jt=Kt[ae],_e=Zt[Jt.materialIndex];_e&&_e.visible&&m.push(I,Bt,_e,tt,Ht.z,Jt)}}else Zt.visible&&m.push(I,Bt,Zt,tt,Ht.z,null)}}let Tt=I.children;for(let Bt=0,Zt=Tt.length;Bt<Zt;Bt++)oa(Tt[Bt],Z,tt,et)}function lo(I,Z,tt,et){let K=I.opaque,Tt=I.transmissive,Bt=I.transparent;g.setupLightsView(tt),ct===!0&&D.setGlobalState(_.clippingPlanes,tt),et&&Mt.viewport(R.copy(et)),K.length>0&&co(K,Z,tt),Tt.length>0&&co(Tt,Z,tt),Bt.length>0&&co(Bt,Z,tt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function pf(I,Z,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new nn(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?Ge:di,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Tt=g.state.transmissionRenderTarget[et.id],Bt=et.viewport||R;Tt.setSize(Bt.z,Bt.w);let Zt=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(N),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),nt&&Y.render(tt);let Kt=_.toneMapping;_.toneMapping=Si;let ae=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),ct===!0&&D.setGlobalState(_.clippingPlanes,et),co(I,tt,et),P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt),yt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Jt=0,_e=Z.length;Jt<_e;Jt++){let De=Z[Jt],ke=De.object,zn=De.geometry,Se=De.material,Qt=De.group;if(Se.side===de&&ke.layers.test(et.layers)){let Xi=Se.side;Se.side=un,Se.needsUpdate=!0,mf(ke,tt,et,zn,Se,Qt),Se.side=Xi,Se.needsUpdate=!0,he=!0}}he===!0&&(P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt))}_.setRenderTarget(Zt),_.setClearColor(N,V),ae!==void 0&&(et.viewport=ae),_.toneMapping=Kt}function co(I,Z,tt){let et=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Tt=I.length;K<Tt;K++){let Bt=I[K],Zt=Bt.object,Kt=Bt.geometry,ae=et===null?Bt.material:et,he=Bt.group;Zt.layers.test(tt.layers)&&mf(Zt,Z,tt,Kt,ae,he)}}function mf(I,Z,tt,et,K,Tt){I.onBeforeRender(_,Z,tt,et,K,Tt),I.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(_,Z,tt,et,I,Tt),K.transparent===!0&&K.side===de&&K.forceSinglePass===!1?(K.side=un,K.needsUpdate=!0,_.renderBufferDirect(tt,Z,et,K,I,Tt),K.side=bs,K.needsUpdate=!0,_.renderBufferDirect(tt,Z,et,K,I,Tt),K.side=de):_.renderBufferDirect(tt,Z,et,K,I,Tt),I.onAfterRender(_,Z,tt,et,K,Tt)}function ho(I,Z,tt){Z.isScene!==!0&&(Z=qt);let et=Lt.get(I),K=g.state.lights,Tt=g.state.shadowsArray,Bt=K.state.version,Zt=Dt.getParameters(I,K.state,Tt,Z,tt),Kt=Dt.getProgramCacheKey(Zt),ae=et.programs;et.environment=I.isMeshStandardMaterial?Z.environment:null,et.fog=Z.fog,et.envMap=(I.isMeshStandardMaterial?j:C).get(I.envMap||et.environment),et.envMapRotation=et.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,ae===void 0&&(I.addEventListener("dispose",$t),ae=new Map,et.programs=ae);let he=ae.get(Kt);if(he!==void 0){if(et.currentProgram===he&&et.lightsStateVersion===Bt)return xf(I,Zt),he}else Zt.uniforms=Dt.getUniforms(I),I.onBeforeCompile(Zt,_),he=Dt.acquireProgram(Zt,Kt),ae.set(Kt,he),et.uniforms=Zt.uniforms;let Jt=et.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Jt.clippingPlanes=D.uniform),xf(I,Zt),et.needsLights=M0(I),et.lightsStateVersion=Bt,et.needsLights&&(Jt.ambientLightColor.value=K.state.ambient,Jt.lightProbe.value=K.state.probe,Jt.directionalLights.value=K.state.directional,Jt.directionalLightShadows.value=K.state.directionalShadow,Jt.spotLights.value=K.state.spot,Jt.spotLightShadows.value=K.state.spotShadow,Jt.rectAreaLights.value=K.state.rectArea,Jt.ltc_1.value=K.state.rectAreaLTC1,Jt.ltc_2.value=K.state.rectAreaLTC2,Jt.pointLights.value=K.state.point,Jt.pointLightShadows.value=K.state.pointShadow,Jt.hemisphereLights.value=K.state.hemi,Jt.directionalShadowMap.value=K.state.directionalShadowMap,Jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Jt.spotShadowMap.value=K.state.spotShadowMap,Jt.spotLightMatrix.value=K.state.spotLightMatrix,Jt.spotLightMap.value=K.state.spotLightMap,Jt.pointShadowMap.value=K.state.pointShadowMap,Jt.pointShadowMatrix.value=K.state.pointShadowMatrix),et.currentProgram=he,et.uniformsList=null,he}function gf(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=Cr.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function xf(I,Z){let tt=Lt.get(I);tt.outputColorSpace=Z.outputColorSpace,tt.batching=Z.batching,tt.batchingColor=Z.batchingColor,tt.instancing=Z.instancing,tt.instancingColor=Z.instancingColor,tt.instancingMorph=Z.instancingMorph,tt.skinning=Z.skinning,tt.morphTargets=Z.morphTargets,tt.morphNormals=Z.morphNormals,tt.morphColors=Z.morphColors,tt.morphTargetsCount=Z.morphTargetsCount,tt.numClippingPlanes=Z.numClippingPlanes,tt.numIntersection=Z.numClipIntersection,tt.vertexAlphas=Z.vertexAlphas,tt.vertexTangents=Z.vertexTangents,tt.toneMapping=Z.toneMapping}function v0(I,Z,tt,et,K){Z.isScene!==!0&&(Z=qt),P.resetTextureUnits();let Tt=Z.fog,Bt=et.isMeshStandardMaterial?Z.environment:null,Zt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ii,Kt=(et.isMeshStandardMaterial?j:C).get(et.envMap||Bt),ae=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,he=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Jt=!!tt.morphAttributes.position,_e=!!tt.morphAttributes.normal,De=!!tt.morphAttributes.color,ke=Si;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=_.toneMapping);let zn=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Se=zn!==void 0?zn.length:0,Qt=Lt.get(et),Xi=g.state.lights;if(ct===!0&&(bt===!0||I!==b)){let $n=I===b&&et.id===w;D.setState(et,I,$n)}let Te=!1;et.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Xi.state.version||Qt.outputColorSpace!==Zt||K.isBatchedMesh&&Qt.batching===!1||!K.isBatchedMesh&&Qt.batching===!0||K.isBatchedMesh&&Qt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Qt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Qt.instancing===!1||!K.isInstancedMesh&&Qt.instancing===!0||K.isSkinnedMesh&&Qt.skinning===!1||!K.isSkinnedMesh&&Qt.skinning===!0||K.isInstancedMesh&&Qt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Qt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Qt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Qt.instancingMorph===!1&&K.morphTexture!==null||Qt.envMap!==Kt||et.fog===!0&&Qt.fog!==Tt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==D.numPlanes||Qt.numIntersection!==D.numIntersection)||Qt.vertexAlphas!==ae||Qt.vertexTangents!==he||Qt.morphTargets!==Jt||Qt.morphNormals!==_e||Qt.morphColors!==De||Qt.toneMapping!==ke||Qt.morphTargetsCount!==Se)&&(Te=!0):(Te=!0,Qt.__version=et.version);let li=Qt.currentProgram;Te===!0&&(li=ho(et,Z,K));let lr=!1,On=!1,la=!1,Fe=li.getUniforms(),bi=Qt.uniforms;if(Mt.useProgram(li.program)&&(lr=!0,On=!0,la=!0),et.id!==w&&(w=et.id,On=!0),lr||b!==I){Mt.buffers.depth.getReversed()?(vt.copy(I.projectionMatrix),hm(vt),um(vt),Fe.setValue(F,"projectionMatrix",vt)):Fe.setValue(F,"projectionMatrix",I.projectionMatrix),Fe.setValue(F,"viewMatrix",I.matrixWorldInverse);let ds=Fe.map.cameraPosition;ds!==void 0&&ds.setValue(F,jt.setFromMatrixPosition(I.matrixWorld)),kt.logarithmicDepthBuffer&&Fe.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Fe.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,On=!0,la=!0)}if(K.isSkinnedMesh){Fe.setOptional(F,K,"bindMatrix"),Fe.setOptional(F,K,"bindMatrixInverse");let $n=K.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),Fe.setValue(F,"boneTexture",$n.boneTexture,P))}K.isBatchedMesh&&(Fe.setOptional(F,K,"batchingTexture"),Fe.setValue(F,"batchingTexture",K._matricesTexture,P),Fe.setOptional(F,K,"batchingIdTexture"),Fe.setValue(F,"batchingIdTexture",K._indirectTexture,P),Fe.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Fe.setValue(F,"batchingColorTexture",K._colorsTexture,P));let ca=tt.morphAttributes;if((ca.position!==void 0||ca.normal!==void 0||ca.color!==void 0)&&ot.update(K,tt,li),(On||Qt.receiveShadow!==K.receiveShadow)&&(Qt.receiveShadow=K.receiveShadow,Fe.setValue(F,"receiveShadow",K.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(bi.envMap.value=Kt,bi.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&Z.environment!==null&&(bi.envMapIntensity.value=Z.environmentIntensity),On&&(Fe.setValue(F,"toneMappingExposure",_.toneMappingExposure),Qt.needsLights&&y0(bi,la),Tt&&et.fog===!0&&St.refreshFogUniforms(bi,Tt),St.refreshMaterialUniforms(bi,et,X,$,g.state.transmissionRenderTarget[I.id]),Cr.upload(F,gf(Qt),bi,P)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Cr.upload(F,gf(Qt),bi,P),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Fe.setValue(F,"center",K.center),Fe.setValue(F,"modelViewMatrix",K.modelViewMatrix),Fe.setValue(F,"normalMatrix",K.normalMatrix),Fe.setValue(F,"modelMatrix",K.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let $n=et.uniformsGroups;for(let ds=0,ps=$n.length;ds<ps;ds++){let vf=$n[ds];H.update(vf,li),H.bind(vf,li)}}return li}function y0(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function M0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Z,tt){Lt.get(I.texture).__webglTexture=Z,Lt.get(I.depthTexture).__webglTexture=tt;let et=Lt.get(I);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Z){let tt=Lt.get(I);tt.__webglFramebuffer=Z,tt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,tt=0){A=I,S=Z,T=tt;let et=!0,K=null,Tt=!1,Bt=!1;if(I){let Kt=Lt.get(I);if(Kt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(F.FRAMEBUFFER,null),et=!1;else if(Kt.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Kt.__hasExternalTextures)P.rebindTextures(I,Lt.get(I.texture).__webglTexture,Lt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Jt=I.depthTexture;if(Kt.__boundDepthTexture!==Jt){if(Jt!==null&&Lt.has(Jt)&&(I.width!==Jt.image.width||I.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let ae=I.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Bt=!0);let he=Lt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(he[Z])?K=he[Z][tt]:K=he[Z],Tt=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?K=Lt.get(I).__webglMultisampledFramebuffer:Array.isArray(he)?K=he[tt]:K=he,R.copy(I.viewport),L.copy(I.scissor),k=I.scissorTest}else R.copy(W).multiplyScalar(X).floor(),L.copy(ft).multiplyScalar(X).floor(),k=Et;if(Mt.bindFramebuffer(F.FRAMEBUFFER,K)&&et&&Mt.drawBuffers(I,K),Mt.viewport(R),Mt.scissor(L),Mt.setScissorTest(k),Tt){let Kt=Lt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Kt.__webglTexture,tt)}else if(Bt){let Kt=Lt.get(I.texture),ae=Z||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,tt||0,ae)}w=-1},this.readRenderTargetPixels=function(I,Z,tt,et,K,Tt,Bt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Bt!==void 0&&(Zt=Zt[Bt]),Zt){Mt.bindFramebuffer(F.FRAMEBUFFER,Zt);try{let Kt=I.texture,ae=Kt.format,he=Kt.type;if(!kt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-et&&tt>=0&&tt<=I.height-K&&F.readPixels(Z,tt,et,K,Ct.convert(ae),Ct.convert(he),Tt)}finally{let Kt=A!==null?Lt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(F.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(I,Z,tt,et,K,Tt,Bt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Bt!==void 0&&(Zt=Zt[Bt]),Zt){let Kt=I.texture,ae=Kt.format,he=Kt.type;if(!kt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=I.width-et&&tt>=0&&tt<=I.height-K){Mt.bindFramebuffer(F.FRAMEBUFFER,Zt);let Jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(Z,tt,et,K,Ct.convert(ae),Ct.convert(he),0);let _e=A!==null?Lt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(F.FRAMEBUFFER,_e);let De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cm(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.deleteBuffer(Jt),F.deleteSync(De),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,tt=0){I.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,I=arguments[1]);let et=Math.pow(2,-tt),K=Math.floor(I.image.width*et),Tt=Math.floor(I.image.height*et),Bt=Z!==null?Z.x:0,Zt=Z!==null?Z.y:0;P.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,tt,0,0,Bt,Zt,K,Tt),Mt.unbindTexture()},this.copyTextureToTexture=function(I,Z,tt=null,et=null,K=0){I.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,I=arguments[1],Z=arguments[2],K=arguments[3]||0,tt=null);let Tt,Bt,Zt,Kt,ae,he,Jt,_e,De,ke=I.isCompressedTexture?I.mipmaps[K]:I.image;tt!==null?(Tt=tt.max.x-tt.min.x,Bt=tt.max.y-tt.min.y,Zt=tt.isBox3?tt.max.z-tt.min.z:1,Kt=tt.min.x,ae=tt.min.y,he=tt.isBox3?tt.min.z:0):(Tt=ke.width,Bt=ke.height,Zt=ke.depth||1,Kt=0,ae=0,he=0),et!==null?(Jt=et.x,_e=et.y,De=et.z):(Jt=0,_e=0,De=0);let zn=Ct.convert(Z.format),Se=Ct.convert(Z.type),Qt;Z.isData3DTexture?(P.setTexture3D(Z,0),Qt=F.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(P.setTexture2DArray(Z,0),Qt=F.TEXTURE_2D_ARRAY):(P.setTexture2D(Z,0),Qt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);let Xi=F.getParameter(F.UNPACK_ROW_LENGTH),Te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),li=F.getParameter(F.UNPACK_SKIP_PIXELS),lr=F.getParameter(F.UNPACK_SKIP_ROWS),On=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let la=I.isDataArrayTexture||I.isData3DTexture,Fe=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let bi=Lt.get(I),ca=Lt.get(Z),$n=Lt.get(bi.__renderTarget),ds=Lt.get(ca.__renderTarget);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,$n.__webglFramebuffer),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let ps=0;ps<Zt;ps++)la&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(I).__webglTexture,K,he+ps),I.isDepthTexture?(Fe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(Z).__webglTexture,K,De+ps),F.blitFramebuffer(Kt,ae,Tt,Bt,Jt,_e,Tt,Bt,F.DEPTH_BUFFER_BIT,F.NEAREST)):Fe?F.copyTexSubImage3D(Qt,K,Jt,_e,De+ps,Kt,ae,Tt,Bt):F.copyTexSubImage2D(Qt,K,Jt,_e,De+ps,Kt,ae,Tt,Bt);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Fe?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Qt,K,Jt,_e,De,Tt,Bt,Zt,zn,Se,ke.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(Qt,K,Jt,_e,De,Tt,Bt,Zt,zn,ke.data):F.texSubImage3D(Qt,K,Jt,_e,De,Tt,Bt,Zt,zn,Se,ke):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,K,Jt,_e,Tt,Bt,zn,Se,ke.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,K,Jt,_e,ke.width,ke.height,zn,ke.data):F.texSubImage2D(F.TEXTURE_2D,K,Jt,_e,Tt,Bt,zn,Se,ke);F.pixelStorei(F.UNPACK_ROW_LENGTH,Xi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,li),F.pixelStorei(F.UNPACK_SKIP_ROWS,lr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,On),K===0&&Z.generateMipmaps&&F.generateMipmap(Qt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(I,Z,tt=null,et=null,K=0){return I.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,I=arguments[2],Z=arguments[3],K=arguments[4]||0),va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Z,tt,et,K)},this.initRenderTarget=function(I){Lt.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),Mt.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,Mt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}},sl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ri=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var is=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Wn,h=Wn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new Gt,xd=new Gt,Do=[],vd=new pi,ly=new Gt,ma=new Xt,ga=new Kn,Me=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ly)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),vd.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),ga.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),t.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),xd.multiplyMatrices(n,wr),ma.matrixWorld=xd,ma.raycast(t,Do);for(let a=0,o=Do.length;a<o;a++){let l=Do[a];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,wu,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ra=class extends Ti{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rl=new z,al=new z,yd=new Gt,xa=new Ta,zo=new Kn,Xc=new z,Md=new z,$h=class extends dn{constructor(t=new se,e=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)rl.fromBufferAttribute(e,s-1),al.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=rl.distanceTo(al);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;yd.copy(s).invert(),xa.copy(t.ray).applyMatrix4(yd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=Uo(this,t,xa,l,g,y);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Uo(this,t,xa,l,x,m);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Uo(this,t,xa,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=Uo(this,t,xa,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uo(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(rl.fromBufferAttribute(a,s),al.fromBufferAttribute(a,r),e.distanceSqToSegment(rl,al,Xc,Md)>n)return;Xc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xc);if(!(l<t.near||l>t.far))return{distance:l,point:Md.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var _d=new z,bd=new z,ol=class extends $h{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_d.fromBufferAttribute(e,s),bd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_d.distanceTo(bd);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zh=class extends Ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new Gt,Kh=new Ta,No=new Kn,ko=new z,Ca=class extends dn{constructor(t=new se,e=new Zh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;wd.copy(s).invert(),Kh.copy(t.ray).applyMatrix4(wd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);ko.fromBufferAttribute(u,m),Ed(ko,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)ko.fromBufferAttribute(u,p),Ed(ko,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ed(i,t,e,n,s,r,a){let o=Kh.distanceSqToPoint(i);if(o<e){let l=new z;Kh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var vn=class extends fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],a=[],o=new z,l=new Gt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(en(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(en(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ia=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jh=class extends Ia{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Fo=new z,qc=new Cu,Yc=new Cu,$c=new Cu,ss=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fo.subVectors(s[0],s[1]).add(s[0]),c=Fo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),qc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Yc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),$c.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Yc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$c.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(qc.calc(l),Yc.calc(l),$c.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function cy(i,t){let e=1-i;return e*e*t}function hy(i,t){return 2*(1-i)*i*t}function uy(i,t){return i*i*t}function _a(i,t,e,n){return cy(i,t)+hy(i,e)+uy(i,n)}function fy(i,t){let e=1-i;return e*e*e*t}function dy(i,t){let e=1-i;return 3*e*e*i*t}function py(i,t){return 3*(1-i)*i*i*t}function my(i,t){return i*i*i*t}function ba(i,t,e,n,s){return fy(i,t)+dy(i,e)+py(i,n)+my(i,s)}var ll=class extends Jn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(t,s.x,r.x,a.x,o.x),ba(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jh=class extends Jn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(t,s.x,r.x,a.x,o.x),ba(t,s.y,r.y,a.y,o.y),ba(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Jn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qh=class extends Jn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Jn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Jn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y),_a(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Sd(o,l.x,c.x,h.x,u.x),Sd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:Jh,CatmullRomCurve3:ss,CubicBezierCurve:ll,CubicBezierCurve3:jh,EllipseCurve:Ia,LineCurve:cl,LineCurve3:Qh,QuadraticBezierCurve:hl,QuadraticBezierCurve3:ul,SplineCurve:fl}),tu=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new dl[s.type]().fromJSON(s))}return this}},pl=class extends tu{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new cl(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new hl(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ll(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ia(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ml=class i extends se{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new z,d=new gt,f=new z,p=new z,x=new z,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let M=n+y*h*s,_=Math.sin(M),E=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*E,a.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),o.push(d.x,d.y);let T=l[3*S+0]*_,A=l[3*S+1],w=l[3*S+0]*E;c.push(T,A,w)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,E=_,S=_+t.length,T=_+t.length+1,A=_+1;r.push(E,S,A),r.push(T,A,S)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Br=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ie=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function y(){let _=new z,E=new z,S=0,T=(e-t)/n;for(let A=0;A<=r;A++){let w=[],b=A/r,R=b*(e-t)+t;for(let L=0;L<=s;L++){let k=L/s,N=k*l+o,V=Math.sin(N),O=Math.cos(N);E.x=R*V,E.y=-b*n+m,E.z=R*O,u.push(E.x,E.y,E.z),_.set(V,T,O).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-b),w.push(p++)}x.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let b=x[w][A],R=x[w+1][A],L=x[w+1][A+1],k=x[w][A+1];(t>0||w!==0)&&(h.push(b,R,k),S+=3),(e>0||w!==r-1)&&(h.push(R,L,k),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let E=p,S=new gt,T=new z,A=0,w=_===!0?t:e,b=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),p++;let R=p;for(let L=0;L<=s;L++){let N=L/s*l+o,V=Math.cos(N),O=Math.sin(N);T.x=w*O,T.y=m*b,T.z=w*V,u.push(T.x,T.y,T.z),d.push(0,b,0),S.x=V*.5+.5,S.y=O*.5*b+.5,f.push(S.x,S.y),p++}for(let L=0;L<s;L++){let k=E+L,N=R+L;_===!0?h.push(N,N+1,k):h.push(N+1,N,k),A+=3}c.addGroup(g,A,_===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class i extends ie{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eu=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new z,_=new z,E=new z;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],_),f(e[S+2],E),l(M,_,E,y)}function l(y,M,_,E){let S=E+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let w=y.clone().lerp(_,A/S),b=M.clone().lerp(_,A/S),R=S-A;for(let L=0;L<=R;L++)L===0&&A===S?T[A][L]=w:T[A][L]=w.clone().lerp(b,L/R)}for(let A=0;A<S;A++)for(let w=0;w<2*(S-A)-1;w++){let b=Math.floor(w/2);w%2===0?(d(T[A][b+1]),d(T[A+1][b]),d(T[A][b])):(d(T[A][b+1]),d(T[A+1][b+1]),d(T[A+1][b]))}}function c(y){let M=new z;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new z;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],E=a[y+4],S=Math.max(M,_,E),T=Math.min(M,_,E);S>.9&&T<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new z,M=new z,_=new z,E=new z,S=new gt,T=new gt,A=new gt;for(let w=0,b=0;w<r.length;w+=9,b+=6){y.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),S.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),E.copy(y).add(M).add(_).divideScalar(3);let R=m(E);x(S,b+0,y,R),x(T,b+2,M,R),x(A,b+4,_,R)}}function x(y,M,_,E){E<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Rs=class extends pl{constructor(t){super(t),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new pl().fromJSON(s))}return this}},gy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=_y(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)u=i[p],d=i[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Pa(r,a,e,o,l,f,0),a}};function jd(i,t,e,n,s){let r,a;if(s===Ly(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Td(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Td(r,i[r],i[r+1],a);return a&&Cl(a,a.next)&&(Da(a),a=a.next),a}function $s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cl(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Da(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ty(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?vy(i,n,s,r):xy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Da(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=yy($s(i),t,e),Pa(i,t,e,n,s,r,2)):a===2&&My(i,t,e,n,s,r):Pa($s(i),t,e,n,s,r,1);break}}}function xy(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Sr(s,o,r,l,a,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=nu(f,p,t,e,n),y=nu(x,m,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Sr(o,h,l,u,c,d,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Sr(o,h,l,u,c,d,_.x,_.y)&&Xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Sr(o,h,l,u,c,d,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Sr(o,h,l,u,c,d,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function yy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Cl(s,r)&&Qd(s,n,n.next,r)&&La(s,r)&&La(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Da(n),Da(n.next),n=i=r),n=n.next}while(n!==i);return $s(n)}function My(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cy(a,o)){let l=tp(a,o);a=$s(a,a.next),l=$s(l,l.next),Pa(a,t,e,n,s,r,0),Pa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _y(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=jd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ry(c));for(s.sort(by),r=0;r<s.length;r++)e=wy(s[r],e);return e}function by(i,t){return i.x-t.x}function wy(i,t){let e=Ey(i,t);if(!e)return t;let n=tp(e,i);return $s(n,n.next),$s(e,e.next)}function Ey(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Sr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),La(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Sy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Sy(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function Ty(i,t,e,n){let s=i;do s.z===0&&(s.z=nu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ay(s)}function Ay(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function nu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ry(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Cy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Iy(i,t)&&(La(i,t)&&La(t,i)&&Py(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Cl(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cl(i,t){return i.x===t.x&&i.y===t.y}function Qd(i,t,e,n){let s=Oo(Xe(i,t,e)),r=Oo(Xe(i,t,n)),a=Oo(Xe(e,n,i)),o=Oo(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&Bo(i,e,t)||r===0&&Bo(i,n,t)||a===0&&Bo(e,i,n)||o===0&&Bo(e,t,n))}function Bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oo(i){return i>0?1:i<0?-1:0}function Iy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function La(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Py(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function tp(i,t){let e=new iu(i.i,i.x,i.y),n=new iu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Td(i,t,e,n){let s=new iu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function iu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ly(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var wa=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ad(t),Rd(n,t);let a=t.length;e.forEach(Ad);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Rd(n,e[l]);let o=gy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ad(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zs=class i extends se{constructor(t=new Rs([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dy,M,_=!1,E,S,T,A;g&&(M=g.getSpacedPoints(h),_=!0,d=!1,E=g.computeFrenetFrames(h,!1),S=new z,T=new z,A=new z),d||(m=0,f=0,p=0,x=0);let w=o.extractPoints(c),b=w.shape,R=w.holes;if(!wa.isClockWise(b)){b=b.reverse();for(let nt=0,xt=R.length;nt<xt;nt++){let F=R[nt];wa.isClockWise(F)&&(R[nt]=F.reverse())}}let k=wa.triangulateShape(b,R),N=b;for(let nt=0,xt=R.length;nt<xt;nt++){let F=R[nt];b=b.concat(F)}function V(nt,xt,F){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(xt,F)}let O=b.length,$=k.length;function X(nt,xt,F){let Vt,yt,kt,Mt=nt.x-xt.x,Wt=nt.y-xt.y,Lt=F.x-nt.x,P=F.y-nt.y,C=Mt*Mt+Wt*Wt,j=Mt*P-Wt*Lt;if(Math.abs(j)>Number.EPSILON){let ht=Math.sqrt(C),dt=Math.sqrt(Lt*Lt+P*P),it=xt.x-Wt/ht,Dt=xt.y+Mt/ht,St=F.x-P/dt,It=F.y+Lt/dt,U=((St-it)*P-(It-Dt)*Lt)/(Mt*P-Wt*Lt);Vt=it+Mt*U-nt.x,yt=Dt+Wt*U-nt.y;let D=Vt*Vt+yt*yt;if(D<=2)return new gt(Vt,yt);kt=Math.sqrt(D/2)}else{let ht=!1;Mt>Number.EPSILON?Lt>Number.EPSILON&&(ht=!0):Mt<-Number.EPSILON?Lt<-Number.EPSILON&&(ht=!0):Math.sign(Wt)===Math.sign(P)&&(ht=!0),ht?(Vt=-Wt,yt=Mt,kt=Math.sqrt(C)):(Vt=Mt,yt=Wt,kt=Math.sqrt(C/2))}return new gt(Vt/kt,yt/kt)}let ut=[];for(let nt=0,xt=N.length,F=xt-1,Vt=nt+1;nt<xt;nt++,F++,Vt++)F===xt&&(F=0),Vt===xt&&(Vt=0),ut[nt]=X(N[nt],N[F],N[Vt]);let pt=[],W,ft=ut.concat();for(let nt=0,xt=R.length;nt<xt;nt++){let F=R[nt];W=[];for(let Vt=0,yt=F.length,kt=yt-1,Mt=Vt+1;Vt<yt;Vt++,kt++,Mt++)kt===yt&&(kt=0),Mt===yt&&(Mt=0),W[Vt]=X(F[Vt],F[kt],F[Mt]);pt.push(W),ft=ft.concat(W)}for(let nt=0;nt<m;nt++){let xt=nt/m,F=f*Math.cos(xt*Math.PI/2),Vt=p*Math.sin(xt*Math.PI/2)+x;for(let yt=0,kt=N.length;yt<kt;yt++){let Mt=V(N[yt],ut[yt],Vt);vt(Mt.x,Mt.y,-F)}for(let yt=0,kt=R.length;yt<kt;yt++){let Mt=R[yt];W=pt[yt];for(let Wt=0,Lt=Mt.length;Wt<Lt;Wt++){let P=V(Mt[Wt],W[Wt],Vt);vt(P.x,P.y,-F)}}}let Et=p+x;for(let nt=0;nt<O;nt++){let xt=d?V(b[nt],ft[nt],Et):b[nt];_?(T.copy(E.normals[0]).multiplyScalar(xt.x),S.copy(E.binormals[0]).multiplyScalar(xt.y),A.copy(M[0]).add(T).add(S),vt(A.x,A.y,A.z)):vt(xt.x,xt.y,0)}for(let nt=1;nt<=h;nt++)for(let xt=0;xt<O;xt++){let F=d?V(b[xt],ft[xt],Et):b[xt];_?(T.copy(E.normals[nt]).multiplyScalar(F.x),S.copy(E.binormals[nt]).multiplyScalar(F.y),A.copy(M[nt]).add(T).add(S),vt(A.x,A.y,A.z)):vt(F.x,F.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let xt=nt/m,F=f*Math.cos(xt*Math.PI/2),Vt=p*Math.sin(xt*Math.PI/2)+x;for(let yt=0,kt=N.length;yt<kt;yt++){let Mt=V(N[yt],ut[yt],Vt);vt(Mt.x,Mt.y,u+F)}for(let yt=0,kt=R.length;yt<kt;yt++){let Mt=R[yt];W=pt[yt];for(let Wt=0,Lt=Mt.length;Wt<Lt;Wt++){let P=V(Mt[Wt],W[Wt],Vt);_?vt(P.x,P.y+M[h-1].y,M[h-1].x+F):vt(P.x,P.y,u+F)}}}J(),ct();function J(){let nt=s.length/3;if(d){let xt=0,F=O*xt;for(let Vt=0;Vt<$;Vt++){let yt=k[Vt];Ot(yt[2]+F,yt[1]+F,yt[0]+F)}xt=h+m*2,F=O*xt;for(let Vt=0;Vt<$;Vt++){let yt=k[Vt];Ot(yt[0]+F,yt[1]+F,yt[2]+F)}}else{for(let xt=0;xt<$;xt++){let F=k[xt];Ot(F[2],F[1],F[0])}for(let xt=0;xt<$;xt++){let F=k[xt];Ot(F[0]+O*h,F[1]+O*h,F[2]+O*h)}}n.addGroup(nt,s.length/3-nt,0)}function ct(){let nt=s.length/3,xt=0;bt(N,xt),xt+=N.length;for(let F=0,Vt=R.length;F<Vt;F++){let yt=R[F];bt(yt,xt),xt+=yt.length}n.addGroup(nt,s.length/3-nt,1)}function bt(nt,xt){let F=nt.length;for(;--F>=0;){let Vt=F,yt=F-1;yt<0&&(yt=nt.length-1);for(let kt=0,Mt=h+m*2;kt<Mt;kt++){let Wt=O*kt,Lt=O*(kt+1),P=xt+Vt+Wt,C=xt+yt+Wt,j=xt+yt+Lt,ht=xt+Vt+Lt;jt(P,C,j,ht)}}}function vt(nt,xt,F){l.push(nt),l.push(xt),l.push(F)}function Ot(nt,xt,F){Ht(nt),Ht(xt),Ht(F);let Vt=s.length/3,yt=y.generateTopUV(n,s,Vt-3,Vt-2,Vt-1);qt(yt[0]),qt(yt[1]),qt(yt[2])}function jt(nt,xt,F,Vt){Ht(nt),Ht(xt),Ht(Vt),Ht(xt),Ht(F),Ht(Vt);let yt=s.length/3,kt=y.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);qt(kt[0]),qt(kt[1]),qt(kt[3]),qt(kt[1]),qt(kt[2]),qt(kt[3])}function Ht(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function qt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dl[s.type]().fromJSON(s)),new i(n,t.options)}},Dy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-u),new gt(d,1-p),new gt(x,1-g)]:[new gt(o,1-l),new gt(h,1-u),new gt(f,1-p),new gt(m,1-g)]}};function zy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gl=class i extends eu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Nn=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,d=new z,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let S=E/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+M*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+_,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],E=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(M,_,S),(g!==n-1||l<Math.PI)&&f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ke=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new z,u=new z,d=new z;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,m=(s+1)*(f-1)+p-1,g=(s+1)*(f-1)+p,y=(s+1)*f+p;a.push(x,m,y),a.push(m,g,y)}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Or=class i extends se{constructor(t=new ul(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new gt,h=new z,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),g()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],E=a.binormals[M];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,A=Math.sin(T),w=-Math.cos(T);l.x=w*_.x+A*E.x,l.y=w*_.y+A*E.y,l.z=w*_.z+A*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let E=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),T=(s+1)*M+_,A=(s+1)*(M-1)+_;p.push(E,S,A),p.push(S,T,A)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ce=class extends Ti{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},za=class extends ce{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var xl=class extends Ti{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ho(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},su=class extends Hr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_f,endingEnd:_f}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bf:r=t,o=2*e-n;break;case wf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bf:a=t,l=2*n-e;break;case wf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[c+E]+M*a[l+E]+_*a[u+E];return r}},ru=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},au=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new su(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case Dh:e=this.InterpolantFactoryMethodLinear;break;case gc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Dh;case this.InterpolantFactoryMethodSmooth:return gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Uy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Dh;var Ks=class extends mi{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Yo;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends mi{};ou.prototype.ValueTypeName="color";var lu=class extends mi{};lu.prototype.ValueTypeName="number";var cu=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},vl=class extends mi{InterpolantFactoryMethodLinear(t){return new cu(this.times,this.values,this.getValueSize(),t)}};vl.prototype.ValueTypeName="quaternion";vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends mi{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Yo;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends mi{};hu.prototype.ValueTypeName="vector";var Cd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},uu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},Ny=new uu,Ua=class{constructor(t){this.manager=t!==void 0?t:Ny,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},fu=class extends Error{constructor(t,e){super(t),this.response=e}},du=class extends Ua{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Cd.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ji[t]!==void 0){Ji[t].push({onLoad:e,onProgress:n,onError:s});return}Ji[t]=[],Ji[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ji[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){y();function y(){u.read().then(({done:M,value:_})=>{if(M)g.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,T=h.length;S<T;S++){let A=h[S];A.onProgress&&A.onProgress(E)}g.enqueue(_),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new fu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Cd.add(t,c);let h=Ji[t];delete Ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ji[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var yl=class extends Ua{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new is,o=new du(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Gn,a.wrapT=c.wrapT!==void 0?c.wrapT:Gn,a.magFilter=c.magFilter!==void 0?c.magFilter:Ve,a.minFilter=c.minFilter!==void 0?c.minFilter:Ve,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=hn),c.mipmapCount===1&&(a.minFilter=Ve),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,s),a}};var Na=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Zc=new Gt,Id=new z,Pd=new z,Ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),Zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pu=class extends Ml{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Zo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},_l=class extends Na{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mu=class extends Ml{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bl=class extends Na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wl=class extends Na{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var El=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Iu="\\[\\]\\.:\\/",ky=new RegExp("["+Iu+"]","g"),Pu="[^"+Iu+"]",Fy="[^"+Iu.replace("\\.","")+"]",By=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Oy=/(WCOD+)?/.source.replace("WCOD",Fy),Hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),Vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Gy=new RegExp("^"+By+Oy+Hy+Vy+"$"),Wy=["material","materials","bones","map"],gu=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ky,"")}static parseTrackName(t){let e=Gy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=gu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xu);var Il=class{start(){if(this.c){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=this.g=t.createGain();e.gain.value=.5,e.connect(t.destination),this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.eng=t.createGain(),this.eng.gain.value=0,this.lp.connect(this.eng),this.eng.connect(e),this.osc=[["sawtooth",.5,.4],["square",.25,.22],["sawtooth",1.01,.2],["triangle",2,.15]].map(([a,o,l])=>{let c=t.createOscillator(),h=t.createGain();return c.type=a,h.gain.value=l,c.connect(h),h.connect(this.lp),c.start(),[c,o]});let n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;let r=(a,o,l)=>{let c=t.createBufferSource(),h=t.createBiquadFilter(),u=t.createGain();return c.buffer=n,c.loop=!0,h.type=a,h.frequency.value=o,h.Q.value=l,u.gain.value=0,c.connect(h),h.connect(u),u.connect(e),c.start(),[u,h]};this.wind=r("lowpass",500,.3),this.tyre=r("bandpass",900,.8)}update(t,e,n){if(!this.c)return;let s=this.c.currentTime,r=45+t.rpm*190;for(let[a,o]of this.osc)a.frequency.setTargetAtTime(r*o*1.5,s,.03);this.lp.frequency.setTargetAtTime(260+t.rpm*1500+e*900,s,.05),this.eng.gain.setTargetAtTime(n?.1+e*.13:0,s,.06),this.wind[0].gain.setTargetAtTime(n?Math.min(.3,t.speed*t.speed*6e-5):.01,s,.1),this.wind[1].frequency.setTargetAtTime(300+t.speed*14,s,.1),this.tyre[0].gain.setTargetAtTime(n&&!t.air?Math.min(.3,t.slip*.5+(t.surf===1?t.speed*.003:0)):0,s,.05),this.tyre[1].frequency.setTargetAtTime(t.surf===0?1100:t.surf===1?420:2300,s,.05)}siren(t){if(this.c){if(!this.sr){if(!t)return;let e=this.c.createOscillator(),n=this.c.createOscillator(),s=this.c.createGain();this.sr=this.c.createGain(),this.sr.gain.value=0,e.type="triangle",e.frequency.value=900,n.frequency.value=.45,s.gain.value=330,n.connect(s),s.connect(e.frequency),e.connect(this.sr),this.sr.connect(this.g),e.start(),n.start()}this.sr.gain.setTargetAtTime(t*.16,this.c.currentTime,.15)}}beep(t,e=.15){if(!this.c)return;let n=this.c.createOscillator(),s=this.c.createGain(),r=this.c.currentTime;n.frequency.value=t,s.gain.setValueAtTime(.16,r),s.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(s),s.connect(this.g),n.start(),n.stop(r+e)}burst(t,e,n,s,r){if(!this.c||r<.02)return;let a=this.c,o=a.currentTime,l=a.createBufferSource(),c=a.createBiquadFilter(),h=a.createGain();if(!this.nb){this.nb=a.createBuffer(1,a.sampleRate,a.sampleRate);let u=this.nb.getChannelData(0);for(let d=0;d<u.length;d++)u[d]=Math.random()*2-1}l.buffer=this.nb,c.type=t,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(n,o+s),h.gain.setValueAtTime(r,o),h.gain.exponentialRampToValueAtTime(.001,o+s),l.connect(c),c.connect(h),h.connect(this.g),l.start(o,Math.random()*.4),l.stop(o+Math.min(s,.58))}shot(t){this.burst("bandpass",2600,500,.08,t*.5)}whoosh(t){this.burst("bandpass",500,2200,.5,t*.5)}boom(t){this.burst("lowpass",1800,60,.58,t*1.3),this.thump(t)}knock(t,e){if(this.burst("bandpass",e?1900:700,e?420:160,e?.22:.12,t*.8),e&&this.c){let n=this.c.currentTime,s=this.c.createOscillator(),r=this.c.createGain();s.type="triangle",s.frequency.value=340+Math.random()*420,r.gain.setValueAtTime(t*.12,n),r.gain.exponentialRampToValueAtTime(8e-4,n+.45),s.connect(r),r.connect(this.g),s.start(n),s.stop(n+.5)}}thump(t){if(!this.c)return;let e=this.c.createOscillator(),n=this.c.createGain(),s=this.c.currentTime;e.frequency.setValueAtTime(120,s),e.frequency.exponentialRampToValueAtTime(35,s+.2),n.gain.setValueAtTime(t*.6,s),n.gain.exponentialRampToValueAtTime(.001,s+.25),e.connect(n),n.connect(this.g),e.start(),e.stop(s+.3)}};function pe(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new se,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ep(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=ep(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function ep(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ee(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ka=new z;function jn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ka.copy(t),ka[n]=0,ka.normalize();let c=.5*a/(a+o),h=1-ka.angleTo(i)/l;return Math.sign(ka[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Pl=class extends ne{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new z,l=new z,c=new z(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new z,x=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:p.set(1,0,0),d[g+0]=jn(p,l,"z","y",r,n),d[g+1]=1-jn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),d[g+0]=1-jn(p,l,"z","y",r,n),d[g+1]=1-jn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),d[g+0]=1-jn(p,l,"x","z",r,t),d[g+1]=jn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),d[g+0]=1-jn(p,l,"x","z",r,t),d[g+1]=1-jn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),d[g+0]=1-jn(p,l,"x","y",r,t),d[g+1]=1-jn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),d[g+0]=jn(p,l,"x","y",r,t),d[g+1]=1-jn(p,l,"y","x",r,e);break}}};function tn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var G=(i,t=0,e=1)=>i<t?t:i>e?e:i,rt=(i,t,e)=>i+(t-i)*e,fe=(i,t,e)=>{let n=G((e-i)/(t-i));return n*n*(3-2*n)},Cs=class{constructor(t){let e=tn(t),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){let r=e()*(s+1)|0,a=n[s];n[s]=n[r],n[r]=a}this.p=new Uint8Array(512),this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let s=0;s<512;s++)this.p[s]=n[s&255];for(let s=0;s<256;s++){let r=e()*Math.PI*2;this.gx[s]=Math.cos(r),this.gy[s]=Math.sin(r)}}n(t,e,n=0){let s=Math.floor(t),r=Math.floor(e),a=t-s,o=e-r,l=s+1,c=r+1;n&&(s=(s%n+n)%n,l=(l%n+n)%n,r=(r%n+n)%n,c=(c%n+n)%n);let h=this.p,u=this.gx,d=this.gy,f=h[h[s&255]+(r&255)],p=h[h[l&255]+(r&255)],x=h[h[s&255]+(c&255)],m=h[h[l&255]+(c&255)],g=a*a*a*(a*(a*6-15)+10),y=o*o*o*(o*(o*6-15)+10),M=u[f]*a+d[f]*o,_=u[p]*(a-1)+d[p]*o,E=u[x]*a+d[x]*(o-1),S=u[m]*(a-1)+d[m]*(o-1),T=M+(_-M)*g;return(T+(E+(S-E)*g-T)*y)*1.5}fbm(t,e,n=5,s=0){let r=0,a=.5;for(let o=0;o<n;o++)r+=a*this.n(t,e,s),t*=2,e*=2,s*=2,a*=.5;return r}ridged(t,e,n=5,s=0){let r=0,a=.5,o=1;for(let l=0;l<n;l++){let c=1-Math.abs(this.n(t,e,s));c*=c,r+=a*c*o,o=G(c*1.6),t*=2,e*=2,s*=2,a*=.5}return r}cell(t,e,n){let s=Math.floor(t),r=Math.floor(e),a=9,o=9;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=s+c,u=r+l,d=this.p[this.p[(h%n+n)%n&255]+((u%n+n)%n&255)],f=h+.5+this.gx[d]*.45-t,p=u+.5+this.gy[d]*.45-e,x=Math.sqrt(f*f+p*p);x<a?(o=a,a=x):x<o&&(o=x)}return o-a}};var pn={uTime:{value:0},uSSS:{value:1},uNrm:{value:1},uRefl:{value:1},uSoft:{value:1},tRefl:{value:null},tRip:{value:null},uRip:{value:new we(0,0,1,0)},tDyn:{value:null},uDyn:{value:0},uReflM:{value:new Gt},uSnowLit:{value:new Ut(1,1,1)}};function np(i){let t="shadowmap_pars_fragment",e=le[t],n=e.indexOf("float getShadow("),s=e.indexOf("vec2 cubeToUV");if(n<0||s<0)throw new Error("three.js shadow chunk changed");le[t]=e.slice(0,n).replace("unpackRGBAToDepth( texture2D( depths, uv ) )","unpackRGBAToDepth( textureLod( depths, uv, 0. ) )")+`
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
  `+e.slice(s)}var Fa=(i,t,e)=>`
  #include <lights_fragment_begin>
  { vec3 sL = directLight.direction; float sN = dot( normal, sL );
    float sW = max( 0.0, pow( saturate( ( sN + 0.55 ) / 1.55 ), 2.0 ) - saturate( sN ) ) * ${t.toFixed(2)};
    float sT = pow( saturate( dot( geometryViewDir, - normalize( sL + normal * 0.35 ) ) ), 5.0 ) * ${e.toFixed(2)};
    reflectedLight.directDiffuse += uSSS * ( sW + sT ) * directLight.color * diffuseColor.rgb * vec3( ${i} ); }`;function Pe(i,t,e){return i.onBeforeCompile=n=>{for(let s in pn)n.uniforms[s]=pn[s];t&&t(n),n.fragmentShader=`uniform float uSSS, uNrm, uTime;
`+n.fragmentShader},i.customProgramCacheKey=()=>e,i}var Xn=(i,t="std")=>Pe(new ce(i),null,t),Ll=`uniform sampler2D tRip; uniform vec4 uRip;
  vec2 ripple( vec2 p, float dist ){
    vec2 g = ( vec2( sin( p.x * 2.1 + p.y * 1.3 + uTime * 1.9 ) + sin( p.x * 4.7 - p.y * 2.9 - uTime * 2.7 ) * .6, cos( p.y * 2.3 - p.x * 1.1 + uTime * 1.6 ) + sin( p.y * 5.1 + p.x * 3.3 + uTime * 3.1 ) * .6 ) ) * .016 * smoothstep( 140., 10., dist );
    if( uRip.w > .5 ){ vec2 q = ( p - uRip.xy ) / uRip.z + .5; vec2 e = min( q, 1. - q ); if( min( e.x, e.y ) > .01 ){ float t = 1. / float( textureSize( tRip, 0 ).x );
      g += vec2( textureLod( tRip, q + vec2( t, 0. ), 0. ).r - textureLod( tRip, q - vec2( t, 0. ), 0. ).r, textureLod( tRip, q + vec2( 0., t ), 0. ).r - textureLod( tRip, q - vec2( 0., t ), 0. ).r ) / ( 2. * t * uRip.z ) * 1.5; } }
    return g; }`;var ip={kestrel:{engine:"4.6 V8",mass:1480,wf:.42,cg:.43,spin:.94,torque:[[1e3,320],[2500,420],[4e3,490],[6e3,545],[7500,520],[8500,480],[9e3,430]],idle:1e3,ie:.13,gears:[3.08,2.19,1.63,1.29,1.03,.84,.69],final:4.44,eff:.88,shift:.07,awd:.3,lsd:.5,cda:.68,cla:.7,crr:.013,fr:2.05,rr:2.2,damp:.75,arb:[28,22],grip:1.16,ice:.9,drift:.9,brk:1.62,bias:.58},nordwind:{engine:"3.8 flat-six twin-turbo",mass:1640,wf:.39,cg:.46,spin:1.04,torque:[[1e3,350],[2e3,680],[2500,750],[4500,750],[6e3,680],[6750,610],[7200,500]],idle:850,ie:.16,gears:[3.91,2.29,1.58,1.18,.94,.79,.62],final:3.44,eff:.86,shift:.06,awd:.36,lsd:.5,cda:.69,cla:.6,crr:.013,fr:1.9,rr:2.1,damp:.75,arb:[30,20],grip:1.13,ice:1.05,drift:.8,brk:1.62,bias:.54},corsair:{engine:"5.9 V12",mass:1720,wf:.48,cg:.47,spin:1.02,torque:[[1e3,350],[2500,470],[4e3,540],[5500,575],[7e3,555],[8e3,505],[8400,440]],idle:900,ie:.2,gears:[3.15,2.18,1.57,1.19,.94,.76,.62],final:4.18,eff:.9,shift:.1,awd:0,lsd:.45,cda:.7,cla:.35,crr:.013,fr:1.75,rr:1.85,damp:.72,arb:[28,20],grip:1.08,ice:.85,drift:1.15,brk:1.54,bias:.6},meridian:{engine:"3.0 V6 turbo",mass:1720,wf:.61,cg:.54,spin:1.04,torque:[[1e3,250],[1800,450],[4500,450],[5500,415],[6300,360],[6800,290]],idle:750,ie:.18,gears:[3.95,2.3,1.55,1.16,.88,.69,.56],final:3.3,eff:.92,shift:.18,awd:1,lsd:.3,cda:.68,cla:.05,crr:.012,fr:1.45,rr:1.55,damp:.68,arb:[22,26],grip:.98,ice:1.05,drift:.85,brk:1.34,bias:.68},halden:{engine:"6.2 V8",mass:1890,wf:.53,cg:.54,spin:1.05,torque:[[1e3,400],[2500,520],[4200,590],[5200,570],[6e3,530],[6500,450]],idle:700,ie:.26,gears:[2.97,2.07,1.43,1,.76,.6],final:3.7,eff:.9,shift:.2,awd:0,lsd:.35,cda:.82,cla:.1,crr:.014,fr:1.5,rr:1.55,damp:.65,arb:[24,16],grip:1,ice:.9,drift:1.2,brk:1.37,bias:.63},varg:{engine:"2.5 flat-four turbo",mass:1520,wf:.57,cg:.52,spin:.98,torque:[[1e3,200],[2500,400],[3500,440],[5e3,420],[6500,340],[7200,260]],idle:900,ie:.13,gears:[3.6,2.38,1.74,1.32,1.03,.82],final:4.1,eff:.85,shift:.12,awd:.48,lsd:.6,cda:.79,cla:.45,crr:.015,fr:1.7,rr:1.75,damp:.72,arb:[20,24],grip:1.03,ice:1.4,drift:.95,brk:1.42,bias:.6},aurelion:{engine:"8.0 W16 quad-turbo",mass:1995,wf:.44,cg:.45,spin:.98,torque:[[1e3,700],[2e3,1500],[6e3,1500],[6700,1420],[7e3,1200]],idle:800,ie:.45,gears:[2.9,1.95,1.42,1.1,.88,.72,.58],final:3.55,eff:.85,shift:.07,awd:.4,lsd:.6,cda:.76,cla:.8,crr:.014,fr:2.05,rr:2.2,damp:.78,arb:[32,26],grip:1.18,ice:1,drift:.8,brk:1.68,bias:.57},njord:{engine:"4.0 V8 twin-turbo hybrid",mass:1560,wf:.43,cg:.41,spin:.94,torque:[[500,1100],[3e3,1280],[5500,1280],[7e3,1200],[8250,1080],[8500,880]],idle:1e3,ie:.2,gears:[2.95,2.05,1.55,1.22,.98,.8,.66],final:3.7,eff:.88,shift:.04,awd:.36,lsd:.6,cda:.74,cla:1.5,crr:.014,fr:2.4,rr:2.55,damp:.8,arb:[34,28],grip:1.22,ice:.86,drift:.85,brk:1.8,bias:.57},rossano:{engine:"3.9 V8 twin-turbo",mass:1500,wf:.41,cg:.43,spin:.94,torque:[[1e3,350],[2e3,640],[3250,770],[5500,770],[7e3,680],[8e3,610],[8200,480]],idle:900,ie:.15,gears:[3.08,2.19,1.63,1.29,1.03,.84,.67],final:3.95,eff:.91,shift:.05,awd:0,lsd:.55,cda:.76,cla:1.1,crr:.013,fr:2.15,rr:2.3,damp:.76,arb:[28,22],grip:1.19,ice:.88,drift:1.05,brk:1.68,bias:.57},torrente:{engine:"6.5 V12",mass:1690,wf:.43,cg:.43,spin:.98,torque:[[1e3,420],[3e3,580],[5500,700],[6750,720],[8e3,680],[8500,645],[8700,560]],idle:1e3,ie:.2,gears:[3.1,2.2,1.65,1.3,1.04,.85,.69],final:3.9,eff:.86,shift:.09,awd:.36,lsd:.55,cda:.76,cla:.9,crr:.014,fr:2.15,rr:2.25,damp:.76,arb:[30,24],grip:1.17,ice:.95,drift:.9,brk:1.66,bias:.58},valken:{engine:"4.0 V8 twin-turbo",mass:1600,wf:.47,cg:.46,spin:.98,torque:[[1e3,300],[1900,640],[2100,700],[5500,700],[6250,650],[7e3,540]],idle:800,ie:.17,gears:[3.4,2.19,1.63,1.29,1.03,.84,.68],final:3.45,eff:.9,shift:.09,awd:0,lsd:.5,cda:.8,cla:1.2,crr:.013,fr:2,rr:2.05,damp:.75,arb:[28,20],grip:1.14,ice:.85,drift:1.12,brk:1.62,bias:.6},brenner:{engine:"4.0 V8 twin-turbo",mass:1880,wf:.54,cg:.53,spin:1.04,torque:[[1e3,340],[1800,680],[5500,680],[6e3,630],[6800,540],[7200,440]],idle:750,ie:.2,gears:[4.2,2.6,1.75,1.32,1.02,.82,.66],final:3.2,eff:.86,shift:.12,awd:.38,lsd:.45,cda:.75,cla:.12,crr:.013,fr:1.65,rr:1.7,damp:.7,arb:[26,22],grip:1.09,ice:1.1,drift:1.05,brk:1.5,bias:.61}};var Rt={nx:0,nz:0,d:0,x:0,z:0},Le={jn:0,jt:0,v:0,crush:0,rub:0},Pi={car:.5,wall:.45,tree:.55,rail:.3},Xy=i=>i<.6?0:.36*Math.exp(-.17*i),Lu={front:115e4,rear:85e4,side:6e5},Dl=i=>i<-.64?"front":i>.64?"rear":"side";function rp(i,t,e,n=0){let s=.5*i*t*t;return{E:s,zone:Dl(e),depth:Math.sqrt(2*s/(Lu[Dl(e)]*(n===2?.45:1)))}}function Va(i,t,e,n,s=1/0){let r=Rt.nx,a=Rt.nz,o=Rt.x-i.x,l=Rt.z-i.z,c=0,h=0,u=i.vx+i.r*l,d=i.vz-i.r*o;t&&(c=Rt.x-t.x,h=Rt.z-t.z,u-=t.vx+t.r*h,d-=t.vz-t.r*c),Le.jn=Le.jt=Le.v=Le.crush=Le.rub=0;let f=u*r+d*a;if(f>=0)return 0;let p=l*r-o*a,x=t?h*r-c*a:0,m=i.im+p*p*i.iI+(t?t.im+x*x*t.iI:0),g=Math.min(-(1+e*Xy(-f))*f/m,s);Ba(i,r*g,a*g,o,l),t&&Ba(t,-r*g,-a*g,c,h);let y=-a,M=r;u=i.vx+i.r*l,d=i.vz-i.r*o,t&&(u-=t.vx+t.r*h,d-=t.vz-t.r*c);let _=u*y+d*M,E=l*y-o*M,S=t?h*y-c*M:0,T=i.im+E*E*i.iI+(t?t.im+S*S*t.iI:0),A=G(-_/T,-n*g,n*g);return Ba(i,y*A,M*A,o,l),t&&Ba(t,-y*A,-M*A,c,h),Le.jn=g,Le.jt=A,Le.v=-f,Le.crush=Math.max(0,-(g*f+.5*g*g*m)),Le.rub=Math.max(0,-(A*_+.5*A*A*T)),-f}var Ba=(i,t,e,n,s)=>{i.vx+=t*i.im,i.vz+=e*i.im,i.r+=(s*t-n*e)*i.iI};function ap(i,t,e){let n=Rt.nx,s=Rt.nz,r=Rt.x-i.x,a=Rt.z-i.z,o=(i.vx+i.r*a)*n+(i.vz-i.r*r)*s,l=a*n-r*s,c=i.im+l*l*i.iI;if(o>=0||.5*o*o/c<=e)return!1;let h=Math.sqrt(o*o-2*e*c),u=(-o-h)/c+h/(c+2/t);return Ba(i,n*u,s*u,r,a),Le.jn=u,Le.jt=Le.rub=0,Le.v=-o,Le.crush=e+.5*h*h/(c+2/t),!0}var qy=.15,Du=0,Ha=0;function zu(i,t,e,n,s,r){let a=-(n*t+s*e),o=a>.5&&i<=a*r*1.6?i/a-1e3:i;i<Ha&&(Ha=i,op=t,lp=e),o<Du&&(Du=o,Rt.nx=t,Rt.nz=e,Rt.d=i)}var op=0,lp=0,cp=()=>{Du=1e9,Ha=1e9},Yy=()=>{Ha<=qy&&(Rt.nx=op,Rt.nz=lp,Rt.d=Ha)},Oa=0,rs=0,as=0;function sp(i,t,e,n,s,r,a,o,l,c,h,u){for(let d=0;d<4;d++){let f=d&1?s:-s,p=d&2?r:-r,x=i+e*f+n*p,m=t+n*f-e*p,g=x-a,y=m-o;Math.abs(g*l+y*c)<h+.02&&Math.abs(g*c-y*l)<u+.02&&(Oa++,rs+=x,as+=m)}}function Ga(i,t,e,n,s,r,a,o,l,c,h,u,d,f,p){let x=i-a,m=t-o,g=Math.abs(e*l+n*c),y=Math.abs(e*c-n*l);cp();for(let M=0;M<4;M++){let _=M===0?e:M===1?n:M===2?l:c,E=M===0?n:M===1?-e:M===2?c:-l,S=M===0?s+h*g+u*y:M===1?r+h*y+u*g:M===2?h+s*g+r*y:u+s*y+r*g,T=x*_+m*E,A=S-Math.abs(T);if(A<=0)return!1;let w=T<0?-1:1;zu(A,_*w,E*w,d,f,p)}return Yy(),Oa=0,rs=as=0,sp(i,t,e,n,s,r,a,o,l,c,h,u),sp(a,o,l,c,h,u,i,t,e,n,s,r),Oa?(Rt.x=rs/Oa,Rt.z=as/Oa):(Rt.x=(i+a)/2,Rt.z=(t+o)/2),!0}function Ul(i,t,e,n,s,r,a,o,l,c,h,u){let d=a-i,f=o-t,p=d*e+f*n,x=d*n-f*e;if(Math.abs(p)>s+l||Math.abs(x)>r+l)return!1;let m=G(p,-s,s),g=G(x,-r,r);if(m!==p||g!==x){let y=m-p,M=g-x,_=Math.hypot(y,M);if(_>=l)return!1;let E=y/_,S=M/_;Rt.nx=e*E+n*S,Rt.nz=n*E-e*S,Rt.d=l-_}else{cp();let y=p<0?1:-1,M=x<0?1:-1;zu(s-Math.abs(p)+l,e*y,n*y,c,h,u),zu(r-Math.abs(x)+l,n*M,-e*M,c,h,u)}return Rt.x=i+e*m+n*g,Rt.z=t+n*m-e*g,!0}function hp(i,t,e,n,s,r,a,o){let l=(i-a.x)*a.nx+(t-a.z)*a.nz-o>=0?1:-1,c=0,h=0;rs=as=0;for(let u=0;u<4;u++){let d=u&1?s:-s,f=u&2?r:-r,p=i+e*d+n*f,x=t+n*d-e*f,m=p-a.x,g=x-a.z;if(Math.abs(m*a.nz-g*a.nx)>a.h)continue;let y=a.t-l*(m*a.nx+g*a.nz-o);y<=0||(c=Math.max(c,y),h+=y,rs+=p*y,as+=x*y)}return h?(Rt.nx=a.nx*l,Rt.nz=a.nz*l,Rt.d=c,Rt.x=rs/h,Rt.z=as/h,!0):!1}function up(i,t,e,n,s,r,a,o,l){let c=0,h=0;rs=as=0;for(let p=0;p<4;p++){let x=p&1?s:-s,m=p&2?r:-r,g=i+e*x+n*m,y=t+n*x-e*m,M=Math.hypot(g-a,y-o)-l;M<=0||(h=Math.max(h,M),c+=M,rs+=g*M,as+=y*M)}if(!c)return!1;Rt.x=rs/c,Rt.z=as/c;let u=a-Rt.x,d=o-Rt.z,f=Math.hypot(u,d)||1;return Rt.nx=u/f,Rt.nz=d/f,Rt.d=h,!0}function Li(i,t,e=1/120){let n=i.x-t.x,s=i.z-t.z,r=i.hl+i.hw+t.hl+t.hw;if(n*n+s*s>r*r*.7||i.y>t.y+t.tall||t.y>i.y+i.tall)return 0;let a=Math.sin(i.yaw),o=Math.cos(i.yaw),l=Math.sin(t.yaw),c=Math.cos(t.yaw);if(!Ga(i.x,i.z,a,o,i.hl,i.hw,t.x,t.z,l,c,t.hl,t.hw,i.vx-t.vx,i.vz-t.vz,e))return 0;let h=i.im+t.im,u=Math.min(Math.max(0,Rt.d-.005),.3)/h,d=u*i.im,f=u*t.im,p=Va(i,t,1,Pi.car);if(p){let x=Rt.nx*a+Rt.nz*o,m=-(Rt.nx*l+Rt.nz*c),g=Lu[Dl(x)],y=Lu[Dl(m)],M=Le.crush+Le.rub*.15,_=Le.jn;i.took&&i.took(Rt.nx,Rt.nz,_,M*y/(g+y),0,a,o),t.took&&t.took(-Rt.nx,-Rt.nz,_,M*g/(g+y),0,l,c)}return i.x+=Rt.nx*d,i.z+=Rt.nz*d,t.x-=Rt.nx*f,t.z-=Rt.nz*f,p}var zl=class{constructor(t,e,n,s,r,a,o,l,c){Object.assign(this,{type:11,x:t,z:e,y:n,yaw:s,vx:0,vz:0,r:0,im:1/r,iI:12/(r*(a*a+o*o)),hl:a/2,hw:o/2,tall:l,home:[t,e,s],i:c,awake:!1,moved:!1,tired:0,nl:[],nc:0,gx:1e9,gz:0})}step(t,e){let n=Math.hypot(this.vx,this.vz),s=.6*9.81*t,r=s*this.hl*.55/((this.hl*this.hl+this.hw*this.hw)/3);n>s?(this.vx-=this.vx/n*s,this.vz-=this.vz/n*s):this.vx=this.vz=0,this.r-=G(this.r,-r,r),this.tired=n<.05&&Math.abs(this.r)<.02?this.tired+t:0,this.tired>.3&&(this.awake=!1),this.x+=this.vx*t,this.z+=this.vz*t,this.yaw+=this.r*t,this.moved=!0,(this.x-this.gx)**2+(this.z-this.gz)**2>9&&(this.gx=this.x,this.gz=this.z,this.nc=e.near(this.x,this.z,this.hl+this.hw+3.5,this.nl));let a=Math.sin(this.yaw),o=Math.cos(this.yaw);for(let l=0;l<this.nc;l++){let c=this.nl[l],h=!1;if(c!==this){if(c.type===8)h=Ga(this.x,this.z,a,o,this.hl,this.hw,c.x,c.z,0,1,c.hl,c.hw,this.vx,this.vz,t);else if(c.type===11){Li(this,c,t)>0&&(c.awake=!0);continue}else c.type<10&&!c.b&&(h=Ul(this.x,this.z,a,o,this.hl,this.hw,c.x,c.z,c.r,this.vx,this.vz,t));h&&(Va(this,null,1,Pi.wall),this.x+=Rt.nx*Rt.d,this.z+=Rt.nz*Rt.d)}}}rest(){this.awake=this.moved=!1,[this.x,this.z,this.yaw]=this.home,this.vx=this.vz=this.r=0,this.gx=1e9}};var Qn=9.81,Nu=.6,fp=[1.08,.72,.36,.5],$y=[0,.35,.1,.9],Is=60/(2*Math.PI),dp=1.5,gp=[.222,.17],Uu=.115,pp=i=>Math.sin(1.45*Math.atan(1.886*i)),xp=i=>gp[0]*Math.tan(Math.asin(G(i,-.97,.97))/1.45)/1.886,Di={h:0,surf:0,rd:0},Zy={arena:!0,ground:(i,t,e)=>(e.h=e.surf=e.rd=0,e),hit(){}},Wa=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let n=i[e-1],s=i[e];return n[1]+(s[1]-n[1])*(t-n[0])/(s[0]-n[0])}return 0},mp=new WeakMap;function Ui(i){let t=mp.get(i);if(t)return t;let e=i.torque,n=e[e.length-1][0],s=i.power||1,r=i.gears.map(g=>g*i.final),a=0,o=0;for(let g=1e3;g<=n;g+=25){let y=Wa(e,g)*s;a=Math.max(a,y*g/Is/1e3),o=Math.max(o,y)}let l=r.map((g,y)=>{let M=r[y+1];if(!M)return 1/0;for(let _=n*.5;_<n*.985;_+=25)if(Wa(e,_*M/g)*M>Wa(e,_)*g)return _;return n*.985}),c=r.map((g,y)=>y?l[y-1]*(g/r[y-1])*.88:0),h=g=>{let y=0;for(let M of r){let _=g/i.R*M*Is;_<=n&&(y=Math.max(y,Wa(e,Math.max(_,i.idle))*s*M*i.eff/i.R))}return y/i.mass},u=g=>Nu*i.cda*g*g/i.mass+i.crr*Qn,d=10;for(;d<160&&h(d)>u(d);)d+=.05;let f=i.wb*(1-i.wf),p=i.wb*i.wf,x=2*Math.PI*i.fr,m=2*Math.PI*i.rr;return t={red:n,kw:a,hp:a*1.341,peak:o,ratio:r,up:l,down:c,pull:h,drag:u,top:d,a:f,b:p,n0:[Qn*i.wf/2,Qn*(1-i.wf)/2],sag:[Qn/(x*x),Qn/(m*m)],k:[x*x*i.wf/2,m*m*(1-i.wf)/2],c:[i.damp*x*i.wf,i.damp*m*(1-i.wf)],kz:f*p*i.spin,kp:f*p*i.spin*.96,kr:.14*i.W*i.W,launch:Math.min(n*.62,Math.max(2200,e.find(g=>g[1]>o/s*.86)[0])),drive:i.awd<=0?"RWD":i.awd>=1?"FWD":"AWD"},mp.set(i,t),t}function vp(i){let t=Ui(i);if(t.bench)return t.bench;let e=new zi(i,Zy),n=1/120,s={throttle:1,brake:0,steer:0,hand:!1},r=0;for(;e.speed<27.78&&r<30;)e.step(n,s),r+=n;s.throttle=0,s.brake=1;let a=e.z,o=0;for(;e.speed>.7&&o++<1200;)e.step(n,s);return t.bench={t100:r,stop:e.z-a,top:t.top*3.6,hp:t.hp}}var zi=class{constructor(t,e){this.hits=[],this.nl=[],this.nc=0,this.w=e,this.abs=this.tc=!0,this.manual=!1,this.wh=[0,1,2,3].map(()=>({h:0,c:0,n:0,surf:0,x:0,z:0,off:0,slip:0,om:0,rot:0,k:0})),this.setSpec(t),this.reset(0,0,0)}setSpec(t){this.s=t;let e=this.d=Ui(t);this.a=e.a,this.b=e.b,this.tr=t.W/2-t.tw/2-.02,this.im=1/t.mass,this.iI=1/(t.mass*e.kz),this.hl=t.L/2,this.hw=t.W/2,this.tall=t.H*.8,this.g>t.gears.length&&(this.g=t.gears.length)}reset(t,e,n){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=this.r=this.steer=0,this.y=this.w.ground(t,e,Di).h,this.surf=Di.surf,this.rd=Di.rd;let s=this.d;this.speed=this.braking=this.vF=this.vS=this.slip=this.wspin=this.ax=this.ay=this.vp=this.vr=0,this.air=!1,this.bump=0,this.g=this.gear=1,this.rpm=this.s.idle/s.red,this.erpm=this.s.idle,this.landed=0,this.wheelRot=0,this.airT=0,this.shiftT=this.hold=0,this.want=0,this.fresh=!0,this.gx=1e9,this.gz=this.crushed=0;let r=Math.sin(n),a=Math.cos(n);this.wh.forEach((l,c)=>{let h=c<2?0:1,u=h?-this.b:this.a,d=c%2?-this.tr:this.tr;l.h=this.w.ground(t+r*u+a*d,e+a*u-r*d,Di).h,l.c=s.sag[h],l.n=s.n0[h],l.off=l.slip=l.om=l.k=0});let o=this.wh.map(l=>l.h);this.pitch=Math.atan((o[0]+o[1]-o[2]-o[3])/2/this.s.wb),this.y=(o[2]+o[3])/2+Math.sin(this.pitch)*this.b,this.roll=Math.atan((o[0]+o[2]-o[1]-o[3])/2/(2*this.tr))}shift(t){let e=G(this.g+t,1,this.d.ratio.length);return e===this.g||this.gear===0||Math.abs(this.vF)/this.s.R*this.d.ratio[e-1]*Is>this.d.red*1.02?!1:(this.g=this.gear=e,this.shiftT=this.s.shift,!0)}engine(t,e,n,s){let r=this.s,a=this.d,o=this.wh,l=(o[0].om+o[1].om)/2,c=(o[2].om+o[3].om)/2,h=r.awd<=0?c:r.awd>=1?l:l*r.awd+c*(1-r.awd);if(this.hold-=t,this.shiftT>0&&(this.shiftT-=t),this.manual&&this.g>1&&Math.abs(s)<1&&e<.1&&(this.g=1),!n&&!this.manual&&this.shiftT<=0&&this.hold<=0&&!this.air){let g=rt(this.braking?.72:.5,1,G(e*1.25)),y=Math.abs(s)/r.R*a.ratio[this.g-1]*Is,M=this.g,_=Math.abs(h)*a.ratio[this.g-1]*Is;if(M<a.ratio.length&&this.slip<.35&&(y>a.up[M-1]*g||_>a.red*.98&&y>a.red*.5))M++;else if(_<a.down[M-1]*g*1.05)for(;M>1&&Math.abs(s)/r.R*a.ratio[M-1]*Is<a.down[M-1]*g;)M--;M!==this.g&&(this.g=M,this.shiftT=r.shift,this.hold=r.shift+.28)}this.gear=n?0:this.g;let u=a.ratio[n?0:this.g-1],d=Math.abs(h)*u*Is,f=rt(r.idle,a.launch,e),p=Math.max(d,f);if(this.erpm+=G(Math.min(p,a.red*1.03)-this.erpm,-a.red*7*t,a.red*9*t),this.ratio=u,this.locked=d>=f,this.shiftT>0)return 0;let x=r.power||1,m=d>a.red?0:Wa(r.torque,Math.max(d,f))*x*e;return d>r.idle*1.15&&(m-=a.peak*(.05+.13*(d/a.red))*(1-e)),m*u*(m>0?r.eff:1)*(n?-1:1)/r.mass}step(t,e){let n=this.s,s=this.d,r=this.wh,a=Math.sin(this.yaw),o=Math.cos(this.yaw),l=this.tr,c=Math.sin(this.pitch),h=Math.sin(this.roll),u=this.vx*a+this.vz*o,d=this.vx*o-this.vz*a,f=Math.hypot(u,d);if(this.fresh){this.fresh=!1;for(let $ of r)$.om=u/n.R;if(u>3){let $=1;for(;$<s.ratio.length&&u/n.R*s.ratio[$-1]*Is>s.up[$-1]*.8;)$++;this.g=this.gear=$}}this.w.ground(this.x,this.z,Di),this.surf=Di.surf,this.rd=Di.rd;let p=0,x=0,m=0,g=0;for(let $=0;$<4;$++){let X=r[$],ut=$<2?0:1,pt=ut?-this.b:this.a,W=$%2?-l:l,ft=s.sag[ut],Et=s.k[ut];X.x=this.x+a*pt+o*W,X.z=this.z+o*pt-a*W,this.w.ground(X.x,X.z,Di),X.h=Di.h,X.surf=Di.surf;let J=this.y+pt*c+W*h,ct=ft+X.h-J,bt=G((ct-X.c)/t,-3,3);X.c=ct,X.off=G(ct-ft,-.13,.12);let vt=0;ct>0&&(vt=Et*ct+s.c[ut]*bt+(ct>ft+.09?(ct-ft-.09)*Et*5:0),vt=G(vt,0,34),g++),X.n=vt}for(let $=0;$<2;$++){let X=r[$*2],ut=r[$*2+1],pt=G((X.c-ut.c)*n.arb[$],-4,4);if(X.n>0&&ut.n>0){let W=G(pt,-X.n,ut.n);X.n+=W,ut.n-=W}}for(let $=0;$<4;$++){let X=r[$].n;p+=X,x+=($<2?this.a:-this.b)*X,m+=($%2?-l:l)*X}let y=this.air;this.air=g===0,this.airT=this.air?this.airT+t:0,y&&!this.air&&this.vy<-2.6&&(this.landed=Math.min(1,-this.vy/9));let M=f>4?Math.atan2(d,Math.abs(u)):0,_=rt(.62,.1,Math.pow(G(f/62),.62))*(this.surf===2?1.25:1),E=G(e.steer*_+G(M,-.6,.6)*(u>0?.62:0),-.66,.66);if(this.surf===2&&u>1.5){let $=Math.atan2(d+this.r*this.a,Math.max(u,2.5));E=G(E,$-.24,$+.24)}this.steer+=G(E-this.steer,-3.4*t,3.4*t);let S=0,T=0,A=!1;e.throttle>0&&(u<-.5?T=e.throttle:S=e.throttle),e.brake>0?u>.6||f>4&&u>-.6?T=e.brake:(A=!0,S=u>-11?e.brake*.6:0,T=0):u<-.5&&(A=!0),e.hand&&!e.throttle&&(S=0),this.braking=T;let w=this.engine(t,S,A,u)*(e.hand?0:1),b=Math.cos(this.steer),R=Math.sin(this.steer),L=0,k=0,N=0;if(this.air){this.slip=0;for(let $ of r)$.slip=$.k=0,$.om+=(u/n.R-$.om)*t*.8;for(let $=0;$<4;$++){let X=($<2?n.awd:1-n.awd)/2;X&&(r[$].om+=w*X*n.mass/(dp+n.ie*this.ratio*this.ratio*X)*t)}this.vp+=(G(Math.atan2(this.vy,Math.max(10,f)),-.3,.3)-this.pitch)*1.6*t-this.vp*1.2*t,this.vr+=-this.roll*3*t-this.vr*1.5*t}else{let $=G(f/2.5),X=Math.abs(this.steer),ut=this.tc?.9*(1-$)+$*(this.surf===2?G(1.02-X*.4-this.slip*.25,.7,1):G(.9-X*1.5-this.slip*1.3,.3,.9)):0,pt=1-G(Math.max(X*1.6,this.slip*2),0,.5),W=1+Nu*n.cla*f*f/n.mass/Qn,ft=Math.atan2(d-this.r*this.b,Math.max(Math.abs(u),2.5)),Et=1.07*(1-.13*(n.drift-.8)*(S>0?1:0)),J=n.R,ct=0;for(let qt=0;qt<4;qt++){let nt=r[qt],xt=qt<2,F=xt?0:1,Vt=xt?this.a:-this.b,yt=qt%2?-l:l,kt=(xt?n.awd:1-n.awd)/2,Mt=fp[nt.surf]*n.grip*(nt.surf===2?n.ice:1)*G(1.05-.05*(nt.n/s.n0[F]),.75,1.03)*nt.n*W*(xt?1:Et),Wt=u-this.r*yt,Lt=d+this.r*Vt,P=xt?Wt*b+Lt*R:Wt,C=xt?Lt*b-Wt*R:Lt,j=Math.max(Math.abs(P),3),ht=C/Math.max(Math.abs(P),2.5)/gp[F],dt=(dp+(kt&&this.locked?n.ie*this.ratio*this.ratio*kt:0))/n.mass/t,it=w*kt;if(ut&&Math.abs(it)>0){let wt=Mt*ut*J+dt*t*Math.max(0,this.ax*Math.sign(it))/J;it=G(it,-wt,wt);let Ct=nt.surf===2?.16:.09;nt.k*Math.sign(it)>Ct&&(it*=G(1-(Math.abs(nt.k)-Ct)*9,.08))}let Dt=T*n.brk*Qn*(xt?n.bias:1-n.bias)*.5*J;Dt&&this.abs&&(Dt=Math.min(Dt,Mt*(xt?.96:.8)*pt*J),nt.k*Math.sign(P)<-.1&&(Dt*=G(1-(Math.abs(nt.k)-.1)*9,.05))),e.hand&&!xt&&(Dt=Math.max(Dt,Mt*1.25*J));let St=nt.om,It=0,U=0,D=0;for(let wt=0;wt<2;wt++){U=(St*J-P)/j/Uu,D=Math.hypot(U,ht)||1e-6;let Ct=Mt*pp(D)/D/Uu/j,Ft=dt+J*J*Ct,H=(dt*nt.om+it+J*Ct*P)/Ft;Dt&&(H-=Math.sign(H)*Math.min(Math.abs(H),Dt/Ft)),St=wt?H:(St+H)/2}U=(St*J-P)/j/Uu,D=Math.hypot(U,ht)||1e-6,It=Mt*pp(D)/D,nt.om=St,nt.k=(St*J-P)/j;let B=It*U,Y=-It*ht*(.08+.92*$),ot=xt?B*b-Y*R:B,lt=xt?Y*b+B*R:Y;L+=ot,k+=lt,N+=(Vt*lt-yt*ot)/s.kz,nt.slip=f>2.5||Math.abs(nt.k)>.3?Math.min(1.3,Math.max(0,(D-.62)*.55)):0,kt&&S&&(ct=Math.max(ct,Math.abs(St*J)-Math.abs(P)))}for(let qt=0;qt<2;qt++)if(qt?n.awd<1:n.awd>0){let nt=r[qt*2],xt=r[qt*2+1],F=(nt.om+xt.om)/2,Vt=this.r*l/J,yt=n.lsd*.3;nt.om+=(F-Vt-nt.om)*yt,xt.om+=(F+Vt-xt.om)*yt}this.wspin=rt(this.wspin,G(ct/14)+(e.hand&&f>4?.2:0),.1);let bt=L,vt=k,Ot=G((r[0].h+r[1].h-r[2].h-r[3].h)/2/n.wb,-.6,.6),jt=G((r[0].h+r[2].h-r[1].h-r[3].h)/2/(2*l),-.6,.6);L-=Math.sign(u)*Math.min(Math.abs(u)*4,n.crr*Qn+$y[this.surf]+Nu*n.cda*u*u/n.mass)+Qn*Ot*.95,k-=Qn*jt*.5,this.surf===1&&(L-=u*.055),this.surf===3&&(L-=u*Math.abs(u)*.014+u*.1),u+=L*t,d+=k*t,this.r=(this.r+N*t)*Math.exp(-1.5*t);let Ht=G(1-(f-1.5)/4);if(Ht>0){let qt=fp[this.surf]*n.grip*Qn*t*1.5,nt=qt*n.wb/2/s.kz;this.r+=G((u*Math.tan(this.steer)/n.wb-this.r)*Ht*Math.min(1,t*25),-nt,nt),d-=G(d*(1-Math.exp(-Ht*14*t)),-qt,qt)}!e.throttle&&!e.brake&&Math.abs(u)<.4&&Math.abs(d)<.6&&(u*=.9,d*=.9,this.r*=.9,Math.abs(u)<.05&&(u=0)),x+=n.cg*G(bt,-14,14),m+=n.cg*G(vt,-14,14),this.ax=rt(this.ax,G(L,-14,14),.06),this.ay=rt(this.ay,G(k,-14,14),.06),this.slip=f>3?Math.abs(ft):0,this.vx=u*a+d*o,this.vz=u*o-d*a}p<5&&this.y-(r[0].h+r[1].h+r[2].h+r[3].h)/4<.4&&(this.vy-=9*t),this.vy+=(p-Qn)*t,this.y+=this.vy*t,this.air||(this.vp+=x/s.kp*t,this.vr+=m/s.kr*t),this.vp=G(this.vp,-4,4),this.vr=G(this.vr,-5,5),this.pitch=G(this.pitch+this.vp*t,-.7,.7),this.roll=G(this.roll+this.vr*t,-.7,.7);let V=(r[0].h+r[1].h+r[2].h+r[3].h)/4+(this.b-this.a)/2*Math.sin(this.pitch);this.y<V-.16&&(this.y=V-.16,this.vy=Math.max(this.vy,u*(r[0].h+r[1].h-r[2].h-r[3].h)/2/n.wb+d*(r[0].h+r[2].h-r[1].h-r[3].h)/4/l)),this.vF=u,this.vS=d,this.speed=f,this.yaw+=this.r*t,this.x+=this.vx*t,this.z+=this.vz*t;for(let $ of r)$.rot=($.rot+$.om*t)%6.283185;this.wheelRot=r[2].rot,this.collide(t);let O=this.w.arena?0:Math.hypot(this.x,this.z);O>1960&&(this.vx-=this.x/O*(O-1960)*.5*t,this.vz-=this.z/O*(O-1960)*.5*t),this.rpm=G(this.erpm/s.red,.08,1)}collide(t){let e=this.w;if(!e.near)return;let n=this.x-this.gx,s=this.z-this.gz;if((n*n+s*s>9||this.nr!==e.rev)&&(this.gx=this.x,this.gz=this.z,this.nr=e.rev,this.nc=e.near(this.x,this.z,this.hl+this.hw+3.5,this.nl)),!this.nc)return;let r=Math.sin(this.yaw),a=Math.cos(this.yaw),o=this.hl,l=this.hw;for(let c=0;c<this.nc;c++){let h=this.nl[c],u=h.type;if(u===11){Li(this,h,t)&&(h.awake=!0);continue}if(u===8){if(this.y>h.y+h.tall||!Ga(this.x,this.z,r,a,o,l,h.x,h.z,0,1,h.hl,h.hw,this.vx,this.vz,t))continue;this.block(Pi.wall,1,r,a)}else if(u===10){if(this.y>h.y+h.tall||!hp(this.x,this.z,r,a,o,l,h,h.out))continue;h.give?this.rail(h,t,r,a):this.block(Pi.wall,1,r,a)}else if(u===12)up(this.x,this.z,r,a,o,l,h.x,h.z,h.R)&&this.block(Pi.wall,1,r,a);else if(u===13)h.live&&Ul(this.x,this.z,r,a,o,l,h.x,h.z,.42,this.vx,this.vz,t)&&(h.bang=!0);else if(u===14){if(!Ga(this.x,this.z,r,a,o,l,h.x,h.z,h.s,h.c,h.L/2,h.w/2,this.vx,this.vz,t))continue;let d=G(((Rt.x-h.x)*h.s+(Rt.z-h.z)*h.c)/h.L+.5),f=this.y+((Rt.x-this.x)*r+(Rt.z-this.z)*a)*Math.sin(this.pitch);h.y+d*h.h-f>.45&&this.block(Pi.wall,1,r,a)}else{let d=h.b;if(d&&!d.on||this.y>h.y+(d?d.k.h:u===2?h.s*.7:6)||!Ul(this.x,this.z,r,a,o,l,h.x,h.z,h.r,this.vx,this.vz,t))continue;d&&e.smash&&ap(this,d.k.mass,d.k.fix)?(e.smash(h,this,Rt.nx,Rt.nz),this.took(Rt.nx,Rt.nz,Le.jn,Le.crush*.4,1,r,a)):this.block(Pi.tree,h.r<.7?2:1,r,a)}}}block(t,e,n,s){let r=Rt.nx,a=Rt.nz;Va(this,null,1,t)&&this.took(r,a,Le.jn,Le.crush+Le.rub*.1,e,n,s),this.x+=r*Math.max(0,Rt.d-.003),this.z+=a*Math.max(0,Rt.d-.003)}rail(t,e,n,s){let r=Rt.nx*t.nx+Rt.nz*t.nz>0?1:-1,a=Rt.d;if(t.out*-r>=t.max){this.block(Pi.rail,0,n,s);return}Va(this,null,.5,Pi.rail,t.give*e)&&this.took(Rt.nx,Rt.nz,Le.jn,Le.crush*.3+Le.rub*.1,0,n,s);let l=t.out,c=Le.jn>=t.give*e*.99?a:0;c>0&&(t.out=G(l-r*c,-t.max,t.max),t.bent=!0);let h=a-Math.abs(t.out-l);this.x+=Rt.nx*h,this.z+=Rt.nz*h}took(t,e,n,s,r,a,o){let l=n*this.im,c=t*a+e*o,h=t*o-e*a,u=this.d,d=this.s.cg-.4;if(this.bump=Math.max(this.bump,Math.min(1,l/16)),this.r=G(this.r,-6,6),this.vp=G(this.vp+c*l*d/u.kp,-1.2,1.2),this.vr=G(this.vr+h*l*d/u.kr,-1.2,1.2),Math.abs(c*l)>1.5)for(let f of this.wh)f.om+=c*l/this.s.R;this.crushed+=s,s>1500&&this.hits.push([Rt.x-this.x,Rt.z-this.z,t,e,Math.sqrt(2*s*this.im),r])}};var Ky=[{id:"kestrel",cls:"Supercars",face:"mouth",rim:"five",scoop:1,louver:1,crest:.05,visor:1,name:"Kestrel RS",kind:"Mid-engine supercar",L:4.5,W:2,H:1.14,wb:2.68,R:.345,tw:.27,off:.02,low:.13,deck:[[2.25,.5],[2.05,.6],[1.5,.7],[.9,.8],[0,.86],[-.9,.95],[-1.7,.95],[-2.1,.92],[-2.25,.84]],cabin:[1.2,.22,-.45,-1.75],tuck:.6,spokes:5,wing:0,ducts:1,light:"blade",tail:"strip",color:14039570},{id:"nordwind",cls:"Supercars",face:"duct",rim:"mesh",crest:.055,name:"Nordwind Turbo",kind:"Rear-engine coupe",L:4.5,W:1.9,H:1.3,wb:2.46,R:.345,tw:.27,off:-.04,low:.15,deck:[[2.25,.56],[2.1,.68],[1.6,.8],[1,.86],[0,.9],[-.9,.95],[-1.6,.94],[-2.1,.84],[-2.25,.72]],cabin:[1.02,.22,-.5,-1.95],tuck:.66,spokes:10,wing:.55,ducts:0,light:"round",tail:"strip",color:15249946},{id:"corsair",cls:"Grand tourers",face:"oval",rim:"y",crest:.045,name:"Corsair GT",kind:"Front-engine grand tourer",L:4.72,W:1.96,H:1.27,wb:2.75,R:.355,tw:.28,off:.12,low:.14,deck:[[2.36,.58],[2.15,.7],[1.6,.84],[.8,.92],[0,.93],[-1,.95],[-1.7,.98],[-2.2,.97],[-2.36,.88]],cabin:[.55,-.22,-.95,-2.05],tuck:.66,spokes:7,wing:.18,ducts:1,light:"blade",tail:"rings",color:1855400},{id:"meridian",cls:"Sport sedans",face:"bars",rim:"mesh",crest:.02,name:"Meridian S",kind:"Executive sedan",L:4.95,W:1.88,H:1.45,wb:2.95,R:.345,tw:.24,off:.08,low:.17,deck:[[2.47,.66],[2.3,.78],[1.8,.92],[1,1],[0,1],[-1,1.02],[-1.7,1.06],[-2.3,1.05],[-2.47,.94]],cabin:[1.02,.28,-.95,-1.75],tuck:.76,spokes:10,wing:0,ducts:0,light:"angel",tail:"strip",color:2237996,sedan:1},{id:"halden",cls:"Sport sedans",face:"wide",rim:"five",crest:.03,name:"Halden V8",kind:"Muscle sedan",L:4.85,W:1.92,H:1.43,wb:2.85,R:.355,tw:.27,off:.08,low:.15,deck:[[2.42,.7],[2.3,.84],[1.8,.95],[1,1.01],[0,1],[-1,1.02],[-1.7,1.05],[-2.25,1.06],[-2.42,.94]],cabin:[.92,.22,-.88,-1.66],tuck:.76,spokes:5,wing:.13,ducts:1,light:"angel",tail:"rings",color:8196640,sedan:1},{id:"varg",cls:"Sport sedans",face:"wide",rim:"turbine",crest:.035,name:"Varg Rally",kind:"All-wheel-drive rally sedan",L:4.5,W:1.86,H:1.47,wb:2.6,R:.335,tw:.24,off:.08,low:.2,deck:[[2.25,.7],[2.1,.84],[1.65,.95],[1,1.02],[0,1.02],[-1,1.05],[-1.6,1.09],[-2.1,1.08],[-2.25,.96]],cabin:[1,.3,-.85,-1.55],tuck:.78,spokes:6,wing:.62,ducts:1,light:"angel",tail:"L",color:3112912,sedan:1,rally:1},{id:"aurelion",cls:"Hypercars",name:"Aurelion W16",kind:"Quad-turbo grand hypercar",L:4.56,W:2.05,H:1.21,wb:2.71,R:.362,tw:.31,off:.03,low:.12,deck:[[2.28,.58],[2.1,.71],[1.6,.82],[.95,.89],[0,.92],[-.9,.99],[-1.55,1.03],[-2.05,.98],[-2.28,.87]],cabin:[1.12,.25,-.5,-1.9],tuck:.62,wing:.12,light:"quad",tail:"strip",color:1857204,accent:658448,face:"arch",rim:"y",scoop:1,louver:1,crest:.05,visor:1,cline:1},{id:"njord",cls:"Hypercars",name:"Njord One",kind:"Megawatt hybrid hypercar",L:4.5,W:2.04,H:1.12,wb:2.7,R:.355,tw:.31,off:.02,low:.11,deck:[[2.25,.47],[2.05,.6],[1.55,.73],[.95,.8],[0,.84],[-.9,.93],[-1.6,.95],[-2.05,.92],[-2.25,.82]],cabin:[1.3,.3,-.35,-1.75],tuck:.58,wing:.42,light:"blade",tail:"strip",color:15002093,accent:1119255,face:"mouth",rim:"turbine",scoop:1,louver:1,crest:.065,visor:1,stripe:1},{id:"rossano",cls:"Supercars",name:"Rossano SV",kind:"Twin-turbo V8 berlinetta",L:4.6,W:1.98,H:1.19,wb:2.65,R:.355,tw:.29,off:.02,low:.12,deck:[[2.3,.47],[2.1,.61],[1.6,.75],[.95,.83],[0,.87],[-.9,.97],[-1.6,.99],[-2.1,.95],[-2.3,.85]],cabin:[1.16,.2,-.45,-1.9],tuck:.61,wing:0,light:"blade",tail:"rings",color:12586776,face:"wide",rim:"five",scoop:1,louver:1,crest:.07},{id:"torrente",cls:"Supercars",name:"Torrente V12",kind:"Mid-engine wedge",L:4.8,W:2.06,H:1.13,wb:2.7,R:.36,tw:.31,off:.04,low:.11,deck:[[2.4,.43],[2.2,.53],[1.6,.69],[1,.8],[0,.87],[-.9,.97],[-1.7,1],[-2.2,.96],[-2.4,.87]],cabin:[1.38,.15,-.4,-2.05],tuck:.58,wing:.2,light:"y",tail:"y",color:9420570,face:"wedge",rim:"turbine",scoop:1,louver:1,crest:.04,visor:1},{id:"valken",cls:"Grand tourers",name:"Valken GT",kind:"Long-bonnet V8 coupe",L:4.6,W:1.98,H:1.27,wb:2.63,R:.355,tw:.29,off:.02,low:.13,deck:[[2.3,.62],[2.15,.75],[1.6,.87],[.8,.94],[0,.95],[-1,.97],[-1.6,1],[-2.1,.96],[-2.3,.86]],cabin:[.42,-.28,-.95,-2.02],tuck:.64,wing:.45,light:"angel",tail:"strip",color:4015437,face:"slats",rim:"y",crest:.055},{id:"brenner",cls:"Sport sedans",name:"Brenner S6",kind:"Twin-turbo sport sedan",L:4.96,W:1.94,H:1.44,wb:2.96,R:.362,tw:.28,off:.1,low:.14,deck:[[2.48,.7],[2.32,.83],[1.8,.95],[1,1.01],[0,1],[-1,1.03],[-1.7,1.07],[-2.3,1.07],[-2.48,.96]],cabin:[.95,.2,-.95,-1.78],tuck:.75,wing:.1,light:"angel",tail:"L",color:2056110,sedan:1,face:"twin",rim:"y",crest:.04,ducts:1}],Re=Ky.map(i=>{let t={...i,...ip[i.id]};return t.top=Ui(t).top,t}),qa=["Hypercars","Supercars","Grand tourers","Sport sedans"],Ni=[14039570,15249946,1855400,8196640,15330800,2237996,2059082,9213084],ku=i=>t=>{let e=0;for(;e<i.length-2&&t<i[e+1][0];)e++;let n=i[e],s=i[e+1],r=i[Math.max(0,e-1)],a=i[Math.min(i.length-1,e+2)],o=s[0]-n[0],l=G((t-n[0])/o),c=(s[1]-r[1])/(s[0]-r[0])*o,h=(a[1]-n[1])/(a[0]-n[0])*o,u=l*l,d=u*l;return(2*d-3*u+1)*n[1]+(d-2*u+l)*c+(-2*d+3*u)*s[1]+(d-u)*h};function Fu(i,t,e,n){let s=[],r=[],a={};for(let c=0;c<i;c++)for(let h=0;h<t;h++){let u=e(c,h);s.push(u[0],u[1],u[2]),r.push(u[3],u[4])}for(let c=0;c<i-1;c++)for(let h=0;h<t-1;h++){let u=c*t+h,d=n?n(c,h):"paint";d&&(a[d]||(a[d]=[])).push(u,u+1,u+t,u+1,u+t+1,u+t)}let o=new se;o.setAttribute("position",new Yt(s,3)),o.setAttribute("uv",new Yt(r,2)),o.setIndex(Object.values(a).flat()),o.computeVertexNormals();let l={};for(let c in a){let h=o.clone();h.setIndex(a[c]),l[c]=h.toNonIndexed()}return l}function yp(i,t){let e=t>1,n={paint:[],accent:[],glass:[],trim:[],head:[],tail:[],chrome:[]},s=i.W/2,r=i.L/2,a=[i.wb/2+i.off,-i.wb/2+i.off],o=i.R+.045,l=Math.sign,c="",h=(U,D)=>{D=D.index?D.toNonIndexed():D,D.userData.tag=c,n[U].push(D)},u=ku(i.deck),d=U=>{let D=G((Math.abs(U)-(r-.17))/.17);return 1-Math.sqrt(Math.max(0,1-D*D))},f=U=>u(U)-.085*d(U),p=(U,D,B)=>Math.exp(-Math.pow((U-D)/B,2)),x=ku([[r,.72],[r-.1,.835],[r-.35,.94],[r-.85,.995],[0,.965],[-r+.9,1],[-r+.35,.96],[-r+.1,.885],[-r,.8]]),m=U=>Math.max(...a.map(D=>Math.exp(-Math.pow((U-D)/.46,4)))),g=U=>s*x(U)*(1-.045*(1-m(U))),y=U=>{let D=i.low+.1*fe(r-.5,r,U)+.17*fe(-r+.7,-r,U);for(let B of a){let Y=Math.abs(U-B);Y<o&&(D=Math.max(D,i.R+Math.sqrt(o*o-Y*Y)*.985))}return D},M=[[.9,0],[.955,.05],[.975,.2],[.965,.36],[1,.56],[1,.66],[.975,.8],[.93,.9],[.84,.965],[.66,1],[.4,1.02],[.15,1.03],[0,1.032]],_=a[1]+o+.36,E=(U,D)=>{if(!i.scoop)return 0;let B=(U-_)/.33,Y=(D-.52-B*.1)/.2;return G((1-B*B-Y*Y)*1.7)*(.35+.65*fe(1,-.8,B))},S=(U,D,B)=>{let Y=Math.abs(D),ot=1-m(U),lt=1-fe(.72,.86,B),wt=1-.075*ot*p(B,.4,.17)*lt+.013*p(B,.7,.045);for(let Ct of a){let Ft=Math.abs(U-Ct);wt+=.016*p(Ft,o+.02,.05)*(1-fe(.3,.7,B))}return D*g(U)*(Y>.8?wt:1)-l(D)*.12*E(U,B)*(Y>.85?1:0)},T=(U,D,B)=>{let Y=Math.abs(D),ot=y(U),lt=fe(r-.05,r-.5,U)*fe(i.cabin[0]-.1,i.cabin[0]+.25,U),wt=f(U)+i.crest*m(U)*p(Y,.82,.2)+lt*(.014*p(Y,.46,.05)-.012*p(Y,.3,.12));return rt(Math.min(ot,wt-.06),wt,B)},A=[38,100,200][t],w=[12,26,52][t],b=[];for(let U=0;U<=A;U++)b.push(rt(r,-r,U/A));for(let U of a)for(let D=0;D<=w;D++)b.push(U+o*Math.cos(D/w*Math.PI)*1.0001);for(let U=1;U<A/12;U++)for(let D of[1,-1])b.push(D*(r-.17*Math.pow(U/(A/12),2)));b.sort((U,D)=>D-U);let R=[],L=[1,2,5][t];for(let U=0;U<M.length-1;U++){let D=M[Math.max(0,U-1)],B=M[U],Y=M[U+1],ot=M[Math.min(M.length-1,U+2)];for(let lt=0;lt<L;lt++){let wt=lt/L,Ct=Ft=>B[Ft]+.5*wt*(Y[Ft]-D[Ft]+wt*(2*D[Ft]-5*B[Ft]+4*Y[Ft]-ot[Ft]+wt*(3*(B[Ft]-Y[Ft])+ot[Ft]-D[Ft])));R.push([Math.max(0,Ct(0)),Ct(1)])}}let k=[...R,[0,1.032],...R.slice().reverse().map(([U,D])=>[-U,D])],N=k.length,V=U=>i.cabin[2]+.1+.5*Math.pow(Math.abs((U-.62)/.5),2.2),O=Fu(b.length,N,(U,D)=>{let B=b[U],[Y,ot]=k[D],lt=T(B,Y,ot);return[S(B,Y,ot),lt,B,(B+r)/i.L,G((lt-.1)/1.1)]},(U,D)=>{let B=(b[U]+b[U+1])/2,Y=(k[D][0]+k[D+1][0])/2,ot=(k[D][1]+k[D+1][1])/2;return ot<.09&&B<a[0]-o&&B>a[1]+o?"trim":i.cline&&B<V(T(B,Y,ot))||i.stripe&&Math.abs(Y)<.16&&Math.abs(Y)>.05?"accent":"paint"});for(let U in O)h(U,O[U]);let $=U=>{let D=0;for(;D<M.length-2&&U>M[D+1][1];)D++;let B=M[D],Y=M[D+1];return rt(B[0],Y[0],G((U-B[1])/(Y[1]-B[1])))},X=U=>{let D=Math.abs(U);for(let B=6;B<M.length-1;B++)if(D>=M[B+1][0])return rt(M[B][1],M[B+1][1],G((M[B][0]-D)/(M[B][0]-M[B+1][0])));return 1.03},ut=(U,D,B,Y=.008)=>{let ot=T(D,.97,0),lt=T(D,.97,1),wt=G((B-ot)/(lt-ot),0,.93);return[U*(Math.abs(S(D,$(wt),wt))+Y),B,D]},pt=(U,D,B=.008)=>{let Y=X(D);return[S(U,D,Y)+l(D)*B*.6*fe(.6,.9,Math.abs(D)),T(U,D,Y)+B,U]},W=(U,D,B,Y=.01)=>{let ot=r*U,lt=g(ot),wt=y(ot),Ct=f(ot);return[D*lt*rt(.9,.985,Math.sin(G(B)*3.1)),rt(wt,Ct,B),ot+U*((i.sedan?.06:.075)*(1-D*D)*Math.sin(G(B)*Math.PI)+Y)]},ft=(U,D,B,Y)=>h(U,Fu(D+1,B+1,(ot,lt)=>[...Y(ot/D,lt/B),.5,.95],null).paint),Et=(U,D,B,Y=!1,ot=D.length*(e?3:2))=>h(U,new Or(new ss(D.map(lt=>new z(...lt)),Y),ot,B,e?8:5,Y));for(let U of[1,-1])ft(U<0&&i.cline?"accent":"paint",e?20:8,e?44:18,(D,B)=>W(U,B*2-1,D,0));let[J,ct,bt,vt]=i.cabin,Ot=ku([[J,f(J)-.02],[rt(J,ct,.5),rt(f(J),i.H,.63)],[ct,i.H-.03],[rt(ct,bt,.5),i.H],[bt,i.H-.035],[rt(bt,vt,.5),rt(f(vt),i.H,i.sedan?.58:.62)],[vt,f(vt)-.02]]),jt=[34,76,150][t],Ht=[];for(let U=0;U<=jt;U++)Ht.push(rt(J,vt,U/jt));let qt=[[0,0],[0,.12],[0,.4],[0,.7],[0,.86],[.03,.945],[.08,.98],[.15,.997]],nt=e?[.85,.68,.5,.3,.1,-.1,-.3,-.5,-.68,-.85]:[.75,.5,.2,-.2,-.5,-.75],xt=qt.length*2+nt.length,F=rt(f(J),f(vt),.5)-.02,Vt=rt(ct,bt,i.sedan?.62:.95),yt=U=>{let D=G((U-F)/(i.H-F));return rt(s*.865,s*i.tuck,fe(0,1,D)*.45+.55*D)},kt=Fu(Ht.length,xt,(U,D)=>{let B=Ht[U],Y=Math.max(Ot(B),f(B)-.02),ot=f(B)-.1,lt=(Ct,Ft)=>{let[H,at]=qt[Ct],q=rt(ot,Y,at);return[Ft*(yt(q)-H),q]},wt;if(D<qt.length)wt=lt(D,1);else if(D>=qt.length+nt.length)wt=lt(xt-1-D,-1);else{let Ct=nt[D-qt.length],Ft=lt(qt.length-1,1);wt=[Ct*Ft[0],Y+.024*(1-Ct*Ct)]}return[wt[0],wt[1],B,.5,.95]},(U,D)=>{let B=(Ht[U]+Ht[U+1])/2,Y=D<xt/2?D:xt-2-D,ot=i.cline&&B<bt+.05?"accent":"paint";return Y>=7?B>ct+.04&&B<J||B<bt-.05&&B>vt+.04?"glass":i.visor?"trim":i.stripe&&Math.abs(nt[Math.min(D-qt.length,nt.length-1)]||1)<.2?"accent":ot:Y<1||Y>=4?i.visor&&B>bt-.1?"trim":ot:Ot(B)-f(B)<.11?i.visor&&B>0?"trim":ot:Math.abs(B-Vt)<.045?"trim":B<rt(bt,vt,i.sedan?.44:.32)?ot:"glass"});for(let U in kt)h(U,kt[U]);let Mt=(U,D,B,Y,ot,lt,wt,Ct=0,Ft=0,H=0)=>{let at=e&&Math.min(D,B,Y)>.012?new Pl(D,B,Y,3,Math.min(D,B,Y)*.38):new ne(D,B,Y);at.applyMatrix4(new Gt().makeRotationFromEuler(new qe(Ct,Ft,H))).translate(ot,lt,wt),h(U,at)},Wt=(U,D,B,Y,ot,lt,wt,Ct=0)=>h(U,new Nn(1,e?32:12,e?20:8).scale(D,B,Y).rotateY(Ct).translate(ot,lt,wt)),Lt=(U,D,B,Y,ot,lt)=>h(U,new Ke(D,B,e?10:6,e?40:18).translate(Y,ot,lt));for(let U of[-1,1]){let D=[];for(let B=0;B<=12;B++){let Y=rt(J-.12,rt(bt,vt,.36),B/12),ot=f(Y)-.1,lt=rt(ot,Math.max(Ot(Y),f(Y)-.02),.12);D.push([U*(yt(lt)+.004),lt+.012,Y])}Et(i.sedan&&i.face!=="wide"?"chrome":"trim",D,.009)}Mt("trim",i.W*.6,.5,i.L*.84,0,i.low+.29,0),Mt("trim",i.W*.84,.05,i.wb+i.R,0,i.low+.03,i.off);let P=(U,D,B,Y,ot,lt=e?24:10)=>ft(U,lt,e?12:5,(wt,Ct)=>W(D,rt(B(wt)[0],B(wt)[1],Ct),rt(Y[0],Y[1],wt),ot)),C=(U,D,B,Y,ot="chrome",lt=.014)=>{let wt=[];for(let Ft=0;Ft<=14;Ft++)wt.push(W(U,D(Ft/14)[1],rt(B[0],B[1],Ft/14),lt));for(let Ft=14;Ft>=0;Ft--)wt.push(W(U,D(Ft/14)[0],rt(B[0],B[1],Ft/14),lt));Et(ot,wt,Y,!0,e?110:44)},j=(U,D,B,Y,ot,lt=.005,wt=.016)=>{for(let Ct=1;Ct<ot;Ct++){let Ft=Ct/ot,H=B(Ft);Et(U,[0,.33,.66,1].map(at=>W(D,rt(H[0],H[1],at),rt(Y[0],Y[1],Ft),wt)),lt,!1,6)}},ht=(U,D,B,Y,ot,lt=.006,wt=.016)=>{for(let Ct=1;Ct<ot;Ct++)Et(U,[.03,.35,.65,.97].map(Ft=>{let H=B(Ft);return W(D,rt(H[0],H[1],Ct/ot),rt(Y[0],Y[1],Ft),wt)}),lt,!1,6)},dt=(U,D,B=.16)=>Y=>{let ot=Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,1-Math.min(Y,1-Y)/B),2)))),lt=(U+D)/2,wt=(D-U)/2*(.72+.28*ot);return[lt-wt,lt+wt]},it=U=>{U(1),U(-1)},Dt=(U,D)=>B=>D>0?U(B):[-U(B)[1],-U(B)[0]],St=(U,D,B,Y,ot={})=>{P("trim",1,U,D,.01),ot.slats?ht(ot.slats,1,U,D,Y,ot.r):j(ot.bar||"trim",1,U,D,Y,ot.r||.004),C(1,U,D,ot.t||.009,B)};if(i.face==="arch")St(D=>{let B=(.17+.07*Math.sin(D*2.3))*Math.sqrt(Math.max(.02,1-Math.pow(D,7)));return[-B,B]},[.1,.93],"chrome",10,{slats:"chrome",r:.0035,t:.014}),it(D=>{let B=Dt(dt(.34,.88),D);P("trim",1,B,[.1,.5],.01),j("trim",1,B,[.1,.5],6),C(1,B,[.1,.5],.006,"trim")});else if(i.face==="twin")it(U=>St(Dt(D=>{let B=dt(.025,.225,.2)(D);return[B[0],B[1]]},U),[.3,.93],"chrome",8,{slats:"chrome",r:.005,t:.012})),it(U=>{let D=Dt(dt(.5,.92),U);P("trim",1,D,[.1,.45],.01),j("trim",1,D,[.1,.45],5)}),P("trim",1,dt(-.42,.42),[.05,.24],.01);else if(i.face==="slats")St(U=>{let D=.36+.12*(1-U);return[-D,D]},[.3,.86],"chrome",15,{slats:"chrome",r:.007,t:.011}),it(U=>{let D=Dt(dt(.55,.93),U);P("trim",1,D,[.08,.4],.01),j("trim",1,D,[.08,.4],4)});else if(i.face==="bars")St(dt(-.42,.42,.12),[.3,.88],"chrome",8,{bar:"chrome",r:.006,t:.011}),it(U=>P("trim",1,Dt(dt(.52,.9),U),[.08,.34],.01));else if(i.face==="oval")St(U=>{let D=.44*Math.sqrt(Math.max(.02,1-Math.pow(Math.abs(U*2-1),2.4)));return[-D,D]},[.2,.74],"chrome",9,{bar:"chrome",r:.004,t:.012}),it(U=>P("trim",1,Dt(dt(.58,.9),U),[.1,.42],.01));else if(i.face==="wedge")it(U=>{let D=Dt(B=>[.2+.16*Math.abs(B-.4),.95-.1*B],U);P("trim",1,D,[.06,.62],.01),j("trim",1,D,[.06,.62],7),C(1,D,[.06,.62],.008,"trim")}),P("trim",1,U=>[-.2+.1*U,.2-.1*U],[.04,.3],.01);else if(i.face==="duct")it(U=>{let D=Dt(dt(.48,.93),U);P("trim",1,D,[.08,.42],.01),j("trim",1,D,[.08,.42],5)}),P("trim",1,dt(-.36,.36),[.08,.3],.01);else{let U=B=>{let Y=(i.sedan?.6:.52)+.16*(1-B);return[-Y,Y]},D=i.sedan?[.28,.8]:[.1,i.face==="wide"?.6:.5];St(U,D,"trim",i.sedan?9:8,{bar:"trim",r:.006}),i.sedan&&P("trim",1,dt(-.8,.8),[.06,.2],.01)}if(c="splitter",ft("trim",e?30:12,2,(U,D)=>{let B=U*2-1,Y=r-.02-.32*Math.pow(Math.abs(B),2.6);return[B*s*.93,i.low+.035-D*.02,Y+rt(.1,-.2,D)]}),c="",i.scoop)for(let U of[-1,1]){let D=(Y,ot,lt)=>{let wt=Math.cos(Y)*ot*(1-.18*Math.sin(Y)),Ct=Math.sin(Y)*ot,Ft=_+wt*.27,H=.52+wt*.1+Ct*.155;return ut(U,Ft,rt(T(Ft,.97,0),T(Ft,.97,1),H),lt)};ft("trim",e?48:20,e?8:4,(Y,ot)=>D(Y*6.2832,ot,.004));let B=[];for(let Y=0;Y<28;Y++)B.push(D(Y/28*6.2832,1,.003));Et(i.cline?"chrome":"trim",B,.006,!0,e?84:30);for(let Y=-1;Y<=1;Y++)Et("trim",[-.7,0,.7].map(ot=>{let lt=_+ot*.27*.9;return ut(U,lt,rt(T(lt,.97,0),T(lt,.97,1),.52+ot*.09+Y*.07),.014)}),.005,!1,6)}for(let U of[-1,1]){let D=(at,q,Q,_t,At,$t,Ee=e?26:12)=>ft(at,Ee,e?6:3,(Ne,ge)=>{let Ze=rt(q,Q,Ne),wn=rt(.5,.9,Ze),_i=rt(r-.1,r-.62,Ze),Wi=.085*Math.sqrt(Math.max(.01,Math.sin(Math.PI*(.06+.88*Ze))));return pt(_i+rt(_t,At,ge)*.05,U*(wn-rt(_t,At,ge)*Wi),$t)}),B=(at,q,Q)=>{let _t=rt(.5,.9,at),At=rt(r-.1,r-.62,at),$t=pt(At+q*.05,U*(_t-q*.085),0);Wt("chrome",Q,Q*.7,Q,$t[0],$t[1]-Q*.12,$t[2]+Q*.2),Wt("head",Q*.62,Q*.55,Q*.62,$t[0],$t[1]+Q*.16,$t[2]+Q*.42)};if(i.light==="quad"){D("trim",0,.86,-.75,.75,.007);for(let at=0;at<4;at++)D("head",.08+at*.19,.22+at*.19,-.42,.42,.013,4)}else if(i.light==="blade")D("trim",0,1,-.8,.8,.007),D("head",.05,.97,-.66,-.36,.013),B(.3,.28,.034),B(.52,.26,.031);else if(i.light==="y"){D("trim",.02,.8,-.95,.95,.007),D("head",.05,.4,-.13,.13,.013);let at=q=>ft("head",10,2,(Q,_t)=>{let At=rt(.38,.72,Q),$t=q*rt(.05,.75,Q)+(_t-.5)*.24,Ee=.085,Ne=rt(r-.1,r-.62,At);return pt(Ne+$t*.05,U*(rt(.5,.9,At)-$t*Ee),.013)});at(1),at(-1)}else if(i.light==="round"){let at=pt(r-.42,U*.76,0),q=.125;Wt("trim",q*1.06,q*.98,q*1.25,at[0],at[1]-.03,at[2]+.02),Lt("chrome",q*.93,.01,at[0],at[1]-.02,at[2]+.115);for(let[Q,_t]of[[-1,1],[1,1],[-1,-1],[1,-1]])Wt("head",.024,.024,.02,at[0]+Q*.045,at[1]-.012+_t*.04,at[2]+.145)}else{let q=(Q,_t,At,$t,Ee,Ne,ge=e?24:12)=>ft(Q,ge,e?5:3,(Ze,wn)=>{let _i=rt(_t,At,Ze),Wi=rt($t,Ee,wn);if(_i<.6)return W(1,U*rt(.4,1,_i/.6),.62+Wi*.27,Ne);let oi=r-(_i-.6)/.4*.38,oa=W(1,U,.62+Wi*.27,0),lo=oa[1]+(r-oi)*.1;return ut(U,oi,Math.min(lo,T(oi,.95,.88)),Ne+.004)});q("trim",0,1,0,1,.012),q("head",.04,.96,.84,.97,.018);for(let Q of[.55,.76]){let _t=W(1,U*Q,.735,.014);Lt("head",.041,.006,_t[0],_t[1],_t[2]+.004),Wt("chrome",.03,.03,.018,_t[0],_t[1],_t[2]),Wt("head",.019,.019,.016,_t[0],_t[1],_t[2]+.009)}}let Y=(at,q,Q,_t,At,$t,Ee=e?22:10)=>ft(at,Ee,3,(Ne,ge)=>{let Ze=rt(q,Q,Ne),wn=rt(_t,At,ge);if(Ze<.75)return W(-1,U*rt(0,1,Ze/.75),wn,$t);let _i=-r+(Ze-.75)/.25*.26,Wi=W(-1,U,wn,0)[1];return ut(U,_i,Wi,$t+.002)});if(Y("trim",0,i.tail==="strip"?1:.74,.62,.88,.009),i.tail==="strip")Y("tail",0,.97,.745,.785,.016),Y("tail",.52,.97,.66,.685,.016);else if(i.tail==="rings")for(let at of[.56,.82]){let q=W(-1,U*at,.745,.012),Q=.062;Lt("tail",Q,.012,...q),Wt("tail",Q*.42,Q*.42,.014,q[0],q[1],q[2]-.004),Lt("chrome",Q*1.28,.006,...q)}else if(i.tail==="y")for(let at=0;at<3;at++){let q=.42+at*.17;Et("tail",[W(-1,U*q,.86,.018),W(-1,U*(q+.07),.75,.018),W(-1,U*q,.64,.018)],.011,!1,10)}else Y("tail",.34,.96,.8,.85,.016),Y("tail",.34,.38,.66,.82,.016,3),Y("tail",.4,.92,.66,.69,.016);let ot=rt(J,ct,.5),lt=f(ot)+.15,wt=U*(s+.05);c=U>0?"mirrorL":"mirrorR",Wt(i.cline||i.visor?"trim":"paint",.115,.065,.075,wt,lt,ot),Mt("chrome",.17,.085,.006,wt,lt,ot-.07),Mt("trim",.16,.018,.04,U*(s*.93),lt-.06,ot+.01,0,0,U*.35),c="",ft("trim",14,3,(at,q)=>{let Q=rt(a[0]-o-.02,a[1]+o+.02,at);return[U*(s*.93+.035*Math.sin(q*1.57)),i.low+.1-q*.075,Q]});let Ct=i.sedan?[.02,-.98]:[bt+.28];for(let at of Ct){let q=T(at,.97,.76),Q=[ut(U,at+.09,q,.004),ut(U,at,q,.02),ut(U,at-.09,q,.004)];Et(i.sedan?"chrome":"trim",Q,.0095)}let Ft=i.tail==="rings"||i.sedan?[.46,.6]:i.scoop?[.12]:[.52],H=y(-r)+(i.scoop&&i.tail!=="rings"?.11:.045);for(let at of Ft){let q=i.scoop&&i.tail!=="rings"?.06:.047;h("chrome",new ie(q,q,.2,e?28:12,1,!0).rotateX(Math.PI/2).translate(U*s*at,H,-r-.02)),h("trim",new Br(q*.95,16).rotateY(Math.PI).translate(U*s*at,H,-r-.06))}if(i.ducts&&!i.scoop){let at=i.sedan?a[0]-o-.12:a[0]-o-.14;ft("trim",6,3,(q,Q)=>ut(U,at-.13*Q-.05*q,rt(.42,.66,q),.006)),Et("chrome",[0,.5,1].map(q=>ut(U,at-.05*q,rt(.42,.66,q),.011)),.006,!1,6)}if(i.cline){let at=[];for(let[q,Q]of[[J-.02,0],[ct+.3,1],[ct,1],[rt(ct,bt,.5),1],[bt,1],[bt-.32,1]]){let _t=Q?Ot(q)-.035:f(q)+.01;at.push([U*(yt(_t)+(Q?-.03:.01)),_t+(Q?.012:0),q])}for(let q of[.84,.72,.58,.44,.32])at.push(ut(U,V(q)+.02,q,.012));at.push(ut(U,V(.24)+.05,.24,.012)),Et("chrome",at,.017,!1,e?90:34)}}Mt("chrome",.46,.1,.02,...W(-1,0,.42,.012)),P("trim",-1,dt(-.8,.8,.3),[-.02,.3],.012);for(let U=-3;U<=3;U++)Mt("trim",.012,.09,.4,U*.17,y(-r)+.02,-r+.2,.3);if(i.wing>.3){c="wing";let U=f(-r+.3)+(i.rally?.34:.25),D=-r+.18,B=i.accent?"accent":i.rally?"paint":"trim";ft(B,e?24:10,e?12:6,(Y,ot)=>{let lt=Y*2-1,wt=ot*6.2832,Ct=.017*(.5+.5*Math.cos(wt))+.006;return[lt*i.W*.43,U+Math.sin(wt)*Ct+.03*(1-lt*lt)+Math.cos(wt)*-.022,D+Math.cos(wt)*.15]});for(let Y of[-1,1])Mt("trim",.022,U-f(-r+.3)+.08,.15,Y*s*.52,(U+f(-r+.3))/2+.01,D+.05,.16),Mt(B,.014,.13,.34,Y*i.W*.43,U,D);c=""}else i.wing&&ft(i.cline?"accent":"paint",e?24:10,4,(U,D)=>{let B=(U*2-1)*.86,Y=pt(-r+.02+D*.24,B,.006);return[Y[0],Y[1]+.055*Math.pow(1-D,1.6),Y[2]-.05*Math.pow(1-D,2)]});if(i.louver)for(let U=0;U<7;U++){let D=rt(bt-.25,vt+.22,U/6),B=Ot(D);Mt("trim",s*rt(.95,.8,U/6),.014,.1,0,B+.03,D,.05)}for(let U of[-1,1])for(let D=0;D<4;D++){let B=a[0]-.02-D*.05;Et("trim",[.34,.46,.58].map(Y=>pt(B-Y*.12,U*Y,.004)),.007,!1,4)}if(e){for(let U of[-1,1]){let D=rt(J,ct,.12);h("trim",new ie(.007,.009,s*.78,6).rotateZ(Math.PI/2-.12).translate(U*s*.32-.1,Ot(D)+.04,D+.03))}Lt("chrome",.036,.007,...pt(r-.05,.001,.012)),Lt("chrome",.036,.007,...W(-1,0,.92,.014)),h("trim",new Nn(.05,14,8).scale(.45,.8,1.7).translate(0,i.H+.03,rt(ct,bt,.9)))}if(i.rally){Mt("trim",.4,.1,.35,0,i.H+.04,ct-.15);for(let U of[-.42,-.14,.14,.42])Wt("trim",.12,.12,.08,U,f(r-.1)+.02,r+.05),Wt("head",.1,.1,.05,U,f(r-.1)+.02,r+.1)}let It={};for(let U in n){if(!n[U].length)continue;let D=[],B=0;for(let Y of n[U]){let ot=Y.attributes.position.count;Y.userData.tag&&D.push([Y.userData.tag,B,ot]),B+=ot,Y.userData={}}It[U]=pe(n[U].map(Y=>{for(let ot of Object.keys(Y.attributes))["position","normal","uv"].includes(ot)||Y.deleteAttribute(ot);return Y})),It[U].setAttribute("dmg",new ee(new Float32Array(It[U].attributes.position.count),1)),It[U].userData={tags:D}}return It.wheel=jy(i,e),It.caliper=Jy(i),It}function Jy(i){let t=i.R*.73*.72;return new Ke(t,.036,8,14,1.1).rotateY(Math.PI/2).scale(1.7,1,1).rotateX(-2.6).translate(i.tw*.1,0,0)}function jy(i,t){let e=i.R,n=i.tw,s=[],r=(f,p)=>{f=f.index?f.toNonIndexed():f;let x=f.attributes.position.count,m=new Float32Array(x*3),g=new Ut(p);for(let y=0;y<x;y++)g.toArray(m,y*3);f.setAttribute("color",new ee(m,3)),s.push(f)},a=e*.73,o=(f,p)=>new gt(f,p),l=f=>new ml(f,t?72:26).rotateZ(-Math.PI/2);r(l([o(a,-n/2),o(e*.9,-n/2-.008),o(e*.985,-n*.4),o(e,-n*.25),o(e,n*.25),o(e*.985,n*.4),o(e*.9,n/2+.008),o(a,n/2)]),723724);let c=i.rally?13081146:i.rim==="mesh"||i.rim==="five"?11844031:i.rim==="y"&&i.sedan?9146776:3882563;if(r(l([o(a*.9,-n*.4),o(a*.93,n*.1),o(a*.97,n*.42),o(a*1.02,n*.5),o(a*1,n*.44)]),c),r(new ie(a*.74,a*.74,.03,26).rotateZ(Math.PI/2).translate(n*.05,0,0),5593180),r(new ie(a*.2,a*.24,.07,14).rotateZ(-Math.PI/2).translate(n*.36,0,0),c),t){for(let f=0;f<46;f++)for(let p of[-1,0,1])r(new ne(n*.24,.012,e*6.283/46*.72).rotateY(p*.35).translate(p*n*.29,e+.001,0).rotateX((f+(p?.5:0))/46*6.2832),855310);for(let f of[.8,.86])r(new Ke(e*f,.004,5,60).rotateY(Math.PI/2).translate(n/2+.004,0,0),1381654);for(let f=0;f<24;f++)r(new ie(.007,.007,.036,6).rotateZ(Math.PI/2).translate(n*.05,a*(f%2?.6:.48),0).rotateX(f/24*6.2832),789516);for(let f=0;f<5;f++)r(new ie(.013,.013,.03,6).rotateZ(Math.PI/2).translate(n*.4,a*.135,0).rotateX(f/5*6.2832),13685976);r(new Ke(a*1,.009,8,72).rotateY(Math.PI/2).translate(n*.47,0,0),13225426)}let h=(f,p,x,m,g=.97,y=c)=>{let M=[],E=[];for(let T=0;T<=6;T++){let A=T/6,w=a*rt(.17,g,A),b=rt(f,p,A),R=rt(x,m,A)*a*.5,L=n*rt(.27,.45,Math.pow(A,1.7)),k=rt(.05,.022,A);E.push([[L,-R*.72,w,b],[L,R*.72,w,b],[L-k,R,w,b],[L-k,-R,w,b]].map(([N,V,O,$])=>[N,O*Math.cos($)-V*Math.sin($),O*Math.sin($)+V*Math.cos($)]))}for(let T=0;T<6;T++)for(let A=0;A<4;A++){let w=E[T][A],b=E[T][(A+1)%4],R=E[T+1][A],L=E[T+1][(A+1)%4];M.push(...w,...R,...b,...b,...R,...L)}let S=new se;S.setAttribute("position",new Yt(M,3)),S.setAttribute("uv",new Yt(new Float32Array(M.length/3*2),2)),S.computeVertexNormals(),r(S,y)},u=6.2832;if(i.rim==="y")for(let f=0;f<7;f++){let p=f/7*u;h(p,p,.16,.12,.55),h(p-.03,p-.2,.1,.085),h(p+.03,p+.2,.1,.085)}else if(i.rim==="mesh")for(let f=0;f<12;f++){let p=f/12*u;h(p,p+.28,.07,.065),h(p,p-.28,.07,.065)}else if(i.rim==="turbine")for(let f=0;f<14;f++){let p=f/14*u;h(p,p+.34,.075,.15)}else for(let f=0;f<5;f++){let p=f/5*u;h(p-.13,p-.115,.13,.14),h(p+.13,p+.115,.13,.14)}let d=0;for(let f=0;f<d;f++){let p=new ne(.035,a*.86,d>8?.028:.062),x=p.attributes.position;for(let m=0;m<x.count;m++){let g=x.getY(m)>0;x.setX(m,x.getX(m)+(g?.03:0)),g||x.setZ(m,x.getZ(m)*1.5)}p.computeVertexNormals(),r(p.translate(n*.36,a*.55,0).rotateX(f/d*6.2832),c)}return pe(s)}function Qy(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1024,256);let n=h=>(h+i.L/2)/i.L*1024,s=h=>256-(h-.1)/1.1*256,r=e.createLinearGradient(0,s(.42),0,s(.1));r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(10,12,16,.6)"),e.fillStyle=r,e.fillRect(0,0,1024,256),e.strokeStyle="rgba(8,8,10,.9)",e.lineWidth=3;let a=(...h)=>{e.beginPath(),h.forEach(([u,d],f)=>f?e.lineTo(n(u),s(d)):e.moveTo(n(u),s(d))),e.stroke()},o=i.cabin[0]-.15,l=i.sedan?-.12:i.cabin[2]-.05;a([o,1],[o-.02,.5],[o-.12,.27],[l,.27],[l,1]),i.sedan&&a([l,.27],[-.85,.27],[-1.08,.6],[-1.15,1]),e.fillStyle="rgba(8,8,10,.85)";for(let h of[i.cabin[0]+.02,i.cabin[3]-.05])e.fillRect(n(h),s(1.2),3,s(.8)-s(1.2));let c=new vn(t);return c.anisotropy=4,c.colorSpace=Ae,c}var Nl={};function tM(i,t){i.vertexShader=`attribute float dmg; varying float vDmg; varying vec3 vOP;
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
#endif`)}var eM=(i,t,e)=>(Math.sin(i*12.9+t*7.3+e*9.1)+Math.sin(i*5.1-t*11.7+e*6.3+1.3)+Math.sin(e*17.3+i*3.7+4.1))/3,Xa={mirrorL:["side",7e3],mirrorR:["side",7e3],wing:["rear",32e3],splitter:["front",24e3]};function nM(i,t){i.gone.add(t);let e=[];for(let n of i.panels)for(let[s,r,a]of n.userData.src.userData.tags||[])if(s===t){n.userData.own||(n.geometry=n.geometry.clone(),n.userData.own=!0);let o=new se;for(let l of["position","normal","uv","dmg"]){let c=n.geometry.attributes[l];o.setAttribute(l,new ee(c.array.slice(r*c.itemSize,(r+a)*c.itemSize),c.itemSize))}e.push([o,n.material]),n.geometry.attributes.position.array.fill(0,r*3,(r+a)*3),n.geometry.attributes.position.needsUpdate=!0}e.length&&i.loose.push({name:t,out:e})}function iM(i,t,e,n,s,r,a,o){let l=rp(i.spec.mass,a,r,o),c=Math.min(.5,l.depth),h=o===2?G(.34+c*.9,.34,.8):G(.42+c*1.5,.42,1.15);if(c<.025)return 0;let u=0;i.isFar&&i.far(!1);let d=l.zone==="side"?s<0?"left":"right":l.zone;i.zones[d]+=l.E,i.worst=Math.max(i.worst,l.E);for(let f in Xa)!i.gone.has(f)&&l.E>Xa[f][1]*(Xa[f][0]==="side"&&Math.abs(n-.6)>1.3?4:1)&&(Xa[f][0]==="side"?d===(f==="mirrorL"?"left":"right"):d===Xa[f][0])&&nM(i,f);for(let f of i.panels){f.userData.own||(f.geometry=f.geometry.clone(),f.userData.own=!0);let p=f.geometry,x=p.attributes.position,m=p.attributes.dmg,g=p.attributes.normal,y=x.array,M=m.array,_=new Set;for(let E=0;E<x.count;E++){let S=E*3,T=y[S]-t,A=(y[S+1]-e)*(o?.45:1),w=y[S+2]-n,b=(T*T+A*A+w*w)/(h*h);if(b>=1)continue;let R=(1-b)*(1-b),L=eM(y[S],y[S+1],y[S+2]),k=c*R*(1+L*.55)*(1-M[E]*.75);y[S]+=s*k+L*c*R*.1,y[S+1]+=L*c*R*.22,y[S+2]+=r*k,M[E]=Math.min(1,M[E]+R*(.12+c*2.6)),u+=M[E],_.add(E/3|0)}for(let E of _){let S=E*9,T=y[S+3]-y[S],A=y[S+4]-y[S+1],w=y[S+5]-y[S+2],b=y[S+6]-y[S],R=y[S+7]-y[S+1],L=y[S+8]-y[S+2],k=A*L-w*R,N=w*b-T*L,V=T*R-A*b,O=Math.hypot(k,N,V)||1;k/=O,N/=O,V/=O;for(let $=0;$<3;$++){let X=E*3+$,ut=Math.min(.85,M[X]*1.3),pt=g.getX(X)*k+g.getY(X)*N+g.getZ(X)*V<0?-1:1,W=rt(g.getX(X),k*pt,ut),ft=rt(g.getY(X),N*pt,ut),Et=rt(g.getZ(X),V*pt,ut),J=Math.hypot(W,ft,Et)||1;g.setXYZ(X,W/J,ft/J,Et/J)}}_.size&&(x.needsUpdate=m.needsUpdate=g.needsUpdate=!0)}return i.damage=Math.min(1,i.damage+l.E/9e5),c}var sM=(i,t,e)=>n=>{e&&(n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a = 0.;`)),t&&t(n),n.fragmentShader=`uniform samplerCube tDyn; uniform float uDyn;
`+n.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    float dy = uDyn * smoothstep( 55., 18., length( vViewPosition ) ); if( dy > .01 ){ vec3 rw = inverseTransformDirection( reflect( - geometryViewDir, normal ), viewMatrix ); radiance = mix( radiance, textureLod( tDyn, rw, sqrt( material.roughness ) * 5. ).rgb, dy );
    #ifdef USE_CLEARCOAT
      vec3 rc = inverseTransformDirection( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix ); clearcoatRadiance = mix( clearcoatRadiance, textureLod( tDyn, rc, .6 ).rgb, dy );
    #endif
    }`)};function os(i,t,{player:e=!1,fancy:n=!0,hi:s=!1}={}){let r=i.id+(s?"H":""),a=Nl[r]||(Nl[r]={...yp(i,s?2:1),map:Qy(i)}),o=e?"P":"A",l=(x,m,g)=>Pe(x,sM(m,m==="cw"?g:M=>{g&&g(M),tM(M,m)},e),m+o),c=x=>{x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor *= 1. + .25 * smoothstep( 9., 2., length( vViewPosition ) ) * ( fract( sin( dot( floor( vOP * 420. ), vec3( 12.9, 78.2, 37.7 ) ) ) * 4375.5 ) - .5 );`)},h={paint:l(n?new za({color:t,map:a.map,metalness:.45,roughness:.42,clearcoat:1,clearcoatRoughness:.04,side:de}):new ce({color:t,map:a.map,metalness:.4,roughness:.25,side:de}),n?"paintF":"paint",c),accent:l(new za({color:i.accent||1053204,metalness:.5,roughness:.38,clearcoat:n?1:0,clearcoatRoughness:.05,side:de}),"accent"),caliper:l(new ce({color:i.sedan||i.cline?1724336:14200857,roughness:.35,metalness:.2}),"cw",()=>{}),glass:l(new ce({color:461068,metalness:.25,roughness:.03,side:de}),"cglass"),trim:l(new ce({color:789775,roughness:.5,side:de}),"cs"),chrome:l(new ce({color:13159632,roughness:.18,metalness:1,side:de}),"cglass"),kit:l(new ce({vertexColors:!0,metalness:.55,roughness:.48,side:de}),"cs"),head:l(new ce({color:16777215,emissive:14674687,emissiveIntensity:3,roughness:.2,side:de}),"cs"),tail:l(new ce({color:5899528,emissive:16716808,emissiveIntensity:1,roughness:.25,side:de}),"cs"),wheel:l(new ce({vertexColors:!0,metalness:.55,roughness:.4,side:de}),"cw",x=>{x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>","float lm = smoothstep( .01, .06, vColor.r ); float roughnessFactor = mix( .85, .32, lm );").replace("#include <metalnessmap_fragment>","float metalnessFactor = .8 * lm;")})},u=new ze;u.rotation.order="YXZ";let d=new ze,f=[],p=[];u.add(d);for(let x of["paint","accent","glass","trim","chrome","head","tail"]){if(!a[x])continue;let m=new Xt(a[x],h[x]);m.castShadow=x==="paint"||x==="accent"||x==="glass",m.userData.p=x,m.receiveShadow=x==="paint",m.userData.src=a[x],d.add(m),p.push(m)}for(let x of[i.wb/2+i.off,-i.wb/2+i.off])for(let m of[1,-1]){let g=new ze,y=new ze,M=new Xt(a.wheel,h.wheel);if(M.castShadow=!0,m<0&&(M.rotation.y=Math.PI),y.add(M),g.add(y),s){let _=new Xt(a.caliper,h.caliper);m<0&&(_.scale.x=-1),g.add(_)}g.position.set(m*(i.W/2-i.tw/2-.02),i.R,x),g.userData={spin:y,front:x>0,base:i.R,s:m,z:x},u.add(g),f.push(g)}return{kitMesh:null,spec:i,root:u,body:d,wheels:f,M:h,panels:p,damage:0,worst:0,zones:{front:0,rear:0,left:0,right:0},gone:new Set,loose:[],vx:0,vz:0,dent(...x){return iM(this,...x)},far(x){if(x===!!this.isFar)return;this.isFar=x;let m=Nl[i.id+"L"]||(Nl[i.id+"L"]=yp(i,0));for(let g of p)g.userData.own||m[g.userData.p]&&(g.geometry=x?m[g.userData.p]:g.userData.src);for(let g of f)g.userData.spin.children[0].castShadow=!x},repair(){this.damage=this.worst=0,this.loose.length=0,this.gone.clear();for(let x in this.zones)this.zones[x]=0;for(let x of p)x.userData.own&&(x.geometry.dispose(),x.geometry=x.userData.src,x.userData.own=!1)},dispose(){this.repair();for(let x in h)h[x].dispose();u.removeFromParent()}}}var ei={brawler:{name:"Brawler",text:"Bull bar and light plates. Quick, hits hard up front.",hp:100,armor:.12,ram:1.45,acc:1.05,mass:90},spikes:{name:"Spike Pit",text:"Spiked nose, sills and wheels. Hurts everyone it touches.",hp:95,armor:.08,ram:2.1,acc:1,mass:70},bulwark:{name:"Bulwark",text:"Welded steel all round. Slow, very hard to kill.",hp:150,armor:.32,ram:1.25,acc:.84,mass:420}},An=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Ut(t);for(let r=0;r<e;r++){let a=.86+.28*Math.abs(Math.sin(r*1.7));n[r*3]=s.r*a,n[r*3+1]=s.g*a,n[r*3+2]=s.b*a}return i.setAttribute("color",new ee(n,3)),i},an=(i,t,e,n,s,r,a,o=0,l=0,c=0)=>{let h=new ne(i,t,e);return h.applyMatrix4(new Gt().makeRotationFromEuler(new qe(o,l,c))),An(h.translate(n,s,r),a)},Wr=(i,t,e,n=24)=>An(new Or(new ss(i.map(s=>new z(...s)),!1,"catmullrom",.12),n,t,8),e),qr=(i,t,e,n,s)=>{let r=new As(i,t,7).translate(0,t/2,0);return r.applyQuaternion(new ye().setFromUnitVectors(new z(0,1,0),new z(...n).normalize())),An(r.translate(...e),s)},ti=7172728,Mp=8012583,Xr=1711135,Bu=14197020,_p={};function rM(i,t){let e=[],n=i.W/2,s=i.L/2,r=i.low,[a,o,l,c]=i.cabin,h=[i.wb/2+i.off,-i.wb/2+i.off],u=i.R+.09,d=E=>{let S=0;for(;S<i.deck.length-2&&E<i.deck[S+1][0];)S++;let[T,A]=[i.deck[S],i.deck[S+1]];return T[1]+(E-T[0])/(A[0]-T[0])*(A[1]-T[1])},f=d(0),p=s-.95,x=d(p)+.05,m=Math.atan((d(p-.4)-d(p+.4))/.8),g=(E,S,T,A)=>e.push(qr(.025,.03,[E,S,T],[A,0,0],10133412));for(let E of[-1,1])for(let S=0;S<4;S++)e.push(Wr([[E*.16*(S+.5),f+.03,a+.04],[E*.13*(S+.5),i.H+.03,o+.02]],.014,Xr,4));e.push(Wr([[-n*.86,f,l],[-n*.72,i.H+.07,l],[n*.72,i.H+.07,l],[n*.86,f,l]],.035,ti));for(let E of[-1,1])e.push(Wr([[E*n*.7,i.H+.06,l],[E*n*.62,1,-s+.45]],.03,ti,6));((E,S,T)=>{e.push(Wr([[-T,r+.18,E-.3],[-T,r+.2,E],[-T*.92,S,E+.03],[T*.92,S,E+.03],[T,r+.2,E],[T,r+.18,E-.3]],.045,ti,40),Wr([[-T,(r+S)/2+.08,E+.02],[T,(r+S)/2+.08,E+.02]],.04,ti,4));for(let A of[-1,1])e.push(Wr([[A*T*.4,r+.15,E],[A*T*.4,S,E+.03]],.035,ti,4),an(.07,.07,.42,A*T*.55,r+.3,E-.2,Xr))})(s+.26,.78,n*.8);let M=(E,S,T,A)=>{let w=h[0]-u-.03,b=h[1]+u+.03,R=w-b,L=(w+b)/2;for(let k of[-1,1]){let N=k*(n+.03+E/2);e.push(an(E,S,R,N,r+.08+S/2,L,T));let V=Math.round(R/.3);for(let O=0;O<=V;O++)g(N+k*E/2,r+.13,b+.05+O/V*(R-.1),k),g(N+k*E/2,r+.03+S,b+.05+O/V*(R-.1),k),A&&e.push(qr(.045,.26,[N,r+.08+S/2,b+.05+O/V*(R-.1)],[k,.1,0],11844030))}};if(t==="brawler"&&(M(.035,.24,Mp),e.push(an(n*.9,.025,.75,0,x,p,ti,m),an(n*.34,.03,.76,0,x+.005,p,Bu,m))),t==="spikes"){M(.03,.2,Xr,!0);for(let E=0;E<9;E++){let S=(E/4-1)*n*.82;e.push(qr(.055,.42,[S,.42+E%2*.2,s+.26],[S*.25,.05,1],11844030))}e.push(an(n*1.8,.09,.09,0,.45,s+.24,Xr),an(n*1.7,.09,.09,0,.62,-s-.12,Xr));for(let E=0;E<7;E++)e.push(qr(.05,.3,[(E/3-1)*n*.78,.62,-s-.14],[0,.1,-1],11844030));for(let E=0;E<5;E++)e.push(qr(.03,.17,[(E/2-1)*n*.6,i.H+.1,l],[0,1,0],11844030))}if(t==="bulwark"){M(.07,.5,ti);let E=new ie(n*.05,n*1.02,.62,2,1);e.push(An(E.scale(1,1,.42).rotateY(Math.PI/2).translate(0,.46,s+.2),Xr));for(let S of[-1,1]){e.push(an(n*1.08,.62,.07,S*n*.5,.48,s+.36,ti,-.18,S*.42),an(n*1.09,.1,.075,S*n*.5,.66,s+.38,Bu,-.18,S*.42),an(.06,.34,o-c-.2,S*(n*.86+.03),f+.16,(o+c)/2,ti,0,0,S*.3));for(let T of h)e.push(an(.06,.2,u*1.7,S*(n+.05),i.R+u*.78,T,Mp))}e.push(an(n*1.75,.5,.07,0,.55,-s-.12,ti),an(n*1.76,.1,.075,0,.66,-s-.125,Bu),an(n*1.2,.04,o-l,0,i.H+.045,(o+l)/2,ti),an(n*1.4,.035,.95,0,x+.01,p,ti,m))}let _=pe(e.map(E=>{for(let S of Object.keys(E.attributes))["position","normal","color"].includes(S)||E.deleteAttribute(S);return E}));return _.setAttribute("dmg",new ee(new Float32Array(_.attributes.position.count),1)),_}var Vu=()=>{let i=[an(.24,.2,.62,0,.1,-.05,2764081),an(.16,.18,.26,.2,.05,0,5069364)];for(let t=0;t<6;t++){let e=t/6*6.283;i.push(An(new ie(.018,.018,.85,7).rotateX(Math.PI/2).translate(Math.cos(e)*.055,.12+Math.sin(e)*.055,.6),8685967))}for(let t of[.35,.7,.98])i.push(An(new ie(.085,.085,.03,14).rotateX(Math.PI/2).translate(0,.12,t),3356476));return i.push(An(new ie(.12,.16,.12,12).translate(0,-.04,0),1842721)),pe(i.map(t=>(t.deleteAttribute("uv"),t)))},Gu=()=>{let i=[An(new ie(.07,.07,.72,12).rotateX(Math.PI/2),14672870),An(new As(.07,.2,12).rotateX(Math.PI/2).translate(0,0,.46),14038044)];for(let t=0;t<4;t++)i.push(An(new ne(.26,.012,.16).rotateZ(t*Math.PI/4).translate(0,0,-.28),3356476));return pe(i.map(t=>(t.deleteAttribute("uv"),t)))},aM=()=>{let i=[an(.12,.14,.3,0,-.03,0,1842721)];for(let t of[-.12,.12])for(let e of[.1,.32])i.push(An(new ie(.105,.105,.95,14,1,!0).rotateX(Math.PI/2).translate(t,e,.1),5069364),An(new Ke(.105,.015,6,16).translate(t,e,.575),2237738),An(new Br(.1,14).translate(t,e,.5),394759),An(new As(.06,.16,10).rotateX(Math.PI/2).translate(t,e,.58),14038044));return pe(i.map(t=>(t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t)))},Wu=()=>{let i=[An(new ie(.34,.42,.16,18).translate(0,.08,0),2895924),An(new ie(.12,.12,.06,12).translate(0,.19,0),14692378)];for(let t=0;t<8;t++)i.push(qr(.03,.12,[Math.cos(t*.785)*.36,.1,Math.sin(t*.785)*.36],[Math.cos(t*.785),.4,Math.sin(t*.785)],11054514));return pe(i.map(t=>(t.deleteAttribute("uv"),t)))},bp=()=>pe([an(.24,.8,.2,0,.1,0,16777215),an(.8,.24,.201,0,.1,0,16777215)]),Ou,Hu;function ki(i,t){if(i.kitMesh){let o=i.kitMesh;o.userData.own&&o.geometry.dispose(),i.panels.splice(i.panels.indexOf(o),1),o.removeFromParent(),i.turret.removeFromParent(),i.kitMesh=i.turret=null}if(!ei[t])return;let e=i.spec.id+t,n=_p[e]||(_p[e]=rM(i.spec,t)),s=i.kitMesh=new Xt(n,i.M.kit);s.castShadow=s.receiveShadow=!0,s.userData.src=n,i.body.add(s),i.panels.push(s);let r=i.turret=new ze,a=i.spec.cabin;Ou=Ou||Vu(),Hu=Hu||aM(),i.gun=new Xt(Ou,i.M.kit),i.pod=new Xt(Hu,i.M.kit),i.gun.castShadow=i.pod.castShadow=!0,r.add(i.gun,i.pod),r.position.set(0,i.spec.H+.12,(a[1]+a[2])/2),i.gun.visible=i.pod.visible=!1,i.body.add(r)}var mt=i=>document.querySelector(i),Be=i=>[...document.querySelectorAll(i)],te=(()=>{try{return JSON.parse(localStorage.frostline||"{}")}catch{return{}}})(),Rn=()=>{try{localStorage.frostline=JSON.stringify(te)}catch{}},Fi=i=>`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`,ni=(i,t)=>(mt("#loadtext").textContent=i,mt("#loadbar").style.transform=`scaleX(${t})`,new Promise(e=>setTimeout(e,20))),st={},yn=new Il,Mn={},Ln={throttle:0,brake:0,steer:0,hand:!1},gi=z,Xu=new gi,Qs=new gi,me=new gi,qn=new gi,Ya={reflections:1,shadows:1,sss:1,normals:1,particles:1,ao:1,vol:1,blur:1,bloom:1,grade:1,dynamic:1,ripples:1},xi=Re.map((i,t)=>t).sort((i,t)=>qa.indexOf(Re[i].cls)-qa.indexOf(Re[t].cls)||i-t),v={modeK:"race",mapK:"city",garage:null,flow:!1,viewK:"home",R:null,scene:null,cam:null,world:null,sky:null,terrain:null,lakes:null,forest:null,post:null,sun:null,spot:null,snow:null,spray:null,tracks:null,q:null,qk:null,T:null,player:null,car:null,time:"dawn",state:"menu",event:"city",rivals:[],race:null,camMode:0,dyn:1,clock:0,last:0,fps:60,orbit:.6,carI:0,colI:0,histT:0,slow:0,openWorld:null,demo:null,kit:ei[te.kit]?te.kit:"brawler",shake:0,camYaw:0,mode:null,ghost:null,cops:[],flashT:0,trigger:!1,acc:0,hist:[],adapt:0,drag:0,dragX:null,hudT:0};var $a={low:{name:"Low",scale:.6,shadow:1024,taps:4,refl:.22,rip:160,cube:64,rate:.5,near:65,far:520,detail:.6,ao:5,vol:6,mb:4,snow:700,fancy:!1,samples:0},medium:{name:"Medium",scale:.8,shadow:1024,taps:6,refl:.32,rip:224,cube:96,rate:1,near:90,far:700,detail:.8,ao:7,vol:9,mb:6,snow:1500,fancy:!0,samples:0},high:{name:"High",scale:1,shadow:2048,taps:9,refl:.5,rip:256,cube:160,rate:2,near:130,far:950,detail:1.1,ao:10,vol:16,mb:8,snow:2600,fancy:!0,samples:0},ultra:{name:"Ultra",scale:1.25,shadow:4096,taps:14,refl:.75,rip:384,cube:256,rate:3,near:170,far:1300,detail:1.5,ao:14,vol:26,mb:12,snow:4e3,fancy:!0,samples:4}},Za={free:{name:"Free roam",text:"Drive anywhere: forest roads, mountain passes, open ice. Sedans share the road."},loop:{name:"Frostline Loop",text:"The full perimeter road past all four lakes. 1 lap.",path:"loop",laps:1,alat:8.2},forest:{name:"Black Spruce Sprint",text:"Point to point through the deep forest.",path:"forest",laps:1,alat:7.6},city:{name:"Frosthaven Street GP",text:"Three laps between the towers. Right-angle corners.",path:"city",laps:3,alat:6.4},ice:{name:"Frozen Lake GP",text:"Two laps on bare ice. Brake early, slide long.",path:"ice",laps:2,alat:2.7},trial:{name:"Time trial",text:"The forest road, alone against the ghost of your best run.",path:"forest",laps:1,alat:7.6,solo:!0},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",mode:90},demo:{name:"Demolition arena",text:"Eight armoured cars, one closed arena, three minutes. Drive through the glowing circles for a minigun, rockets or mines, then wreck the rest.",mode:180,arena:!0},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",mode:120}},Bi={race:{name:"Race",text:"Five rivals, first to the line.",maps:["city","loop","forest","ice"]},trial:{name:"Time trial",text:"Alone against the ghost of your best run.",maps:["forest","loop","city","ice"]},free:{name:"Free roam",text:"The whole open world, no clock. Traffic shares the road.",maps:["city","loop","forest","ice"]},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",maps:["ice"]},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",maps:["city"]},demo:{name:"Demolition",text:"Eight armoured cars, three minutes. Drive through the glowing circles for a minigun, rockets or mines.",maps:["arena"]}},tr={city:{name:"Frosthaven City",text:"Towers, shops and right-angle corners."},loop:{name:"Lake Loop",text:"The long perimeter road past all four lakes."},forest:{name:"Black Spruce Forest",text:"Fast sweepers through deep forest."},ice:{name:"Frozen Lake",text:"Bare ice. Brake early, slide long."},arena:{name:"Demolition Arena",text:"A walled bowl with ramps, barrels and a crowd."}};var kl=class extends yl{constructor(t){super(t),this.type=Ge}parse(t){let a=function(A,w){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(w||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(w||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(w||""))}},h=`
`,u=function(A,w,b){w=w||1024;let L=A.pos,k=-1,N=0,V="",O=String.fromCharCode.apply(null,new Uint16Array(A.subarray(L,L+128)));for(;0>(k=O.indexOf(h))&&N<w&&L<A.byteLength;)V+=O,N+=O.length,L+=128,O+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(L,L+128)));return-1<k?(b!==!1&&(A.pos+=N+k+1),V+O.slice(0,k)):!1},d=function(A){let w=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,O;for((A.pos>=A.byteLength||!(V=u(A)))&&a(1,"no header found"),(O=V.match(w))||a(3,"bad initial token"),N.valid|=1,N.programtype=O[1],N.string+=V+`
`;V=u(A),V!==!1;){if(N.string+=V+`
`,V.charAt(0)==="#"){N.comments+=V+`
`;continue}if((O=V.match(b))&&(N.gamma=parseFloat(O[1])),(O=V.match(R))&&(N.exposure=parseFloat(O[1])),(O=V.match(L))&&(N.valid|=2,N.format=O[1]),(O=V.match(k))&&(N.valid|=4,N.height=parseInt(O[1],10),N.width=parseInt(O[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},f=function(A,w,b){let R=w;if(R<8||R>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);R!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");let L=new Uint8Array(4*w*b);L.length||a(4,"unable to allocate buffer space");let k=0,N=0,V=4*R,O=new Uint8Array(4),$=new Uint8Array(V),X=b;for(;X>0&&N<A.byteLength;){N+4>A.byteLength&&a(1),O[0]=A[N++],O[1]=A[N++],O[2]=A[N++],O[3]=A[N++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=R)&&a(3,"bad rgbe scanline format");let ut=0,pt;for(;ut<V&&N<A.byteLength;){pt=A[N++];let ft=pt>128;if(ft&&(pt-=128),(pt===0||ut+pt>V)&&a(3,"bad scanline data"),ft){let Et=A[N++];for(let J=0;J<pt;J++)$[ut++]=Et}else $.set(A.subarray(N,N+pt),ut),ut+=pt,N+=pt}let W=R;for(let ft=0;ft<W;ft++){let Et=0;L[k]=$[ft+Et],Et+=R,L[k+1]=$[ft+Et],Et+=R,L[k+2]=$[ft+Et],Et+=R,L[k+3]=$[ft+Et],k+=4}X--}return L},p=function(A,w,b,R){let L=A[w+3],k=Math.pow(2,L-128)/255;b[R+0]=A[w+0]*k,b[R+1]=A[w+1]*k,b[R+2]=A[w+2]*k,b[R+3]=1},x=function(A,w,b,R){let L=A[w+3],k=Math.pow(2,L-128)/255;b[R+0]=js.toHalfFloat(Math.min(A[w+0]*k,65504)),b[R+1]=js.toHalfFloat(Math.min(A[w+1]*k,65504)),b[R+2]=js.toHalfFloat(Math.min(A[w+2]*k,65504)),b[R+3]=js.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=d(m),y=g.width,M=g.height,_=f(m.subarray(m.pos),y,M),E,S,T;switch(this.type){case Tn:T=_.length/4;let A=new Float32Array(T*4);for(let b=0;b<T;b++)p(_,b*4,A,b*4);E=A,S=Tn;break;case Ge:T=_.length/4;let w=new Uint16Array(T*4);for(let b=0;b<T;b++)x(_,b*4,w,b*4);E=w,S=Ge;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:M,data:E,header:g.string,gamma:g.gamma,exposure:g.exposure,type:S}}setDataType(t){return this.type=t,this}load(t,e,n,s){function r(a,o){switch(a.type){case Tn:case Ge:a.colorSpace=Ii,a.minFilter=Ve,a.magFilter=Ve,a.generateMipmaps=!1,a.flipY=!0;break}e&&e(a,o)}return super.load(t,r,n,s)}};var oM=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("texture failed to decode")),n.src=i}),qu=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(i,0,0,t,t),n.getImageData(0,0,t,t).data},Fl=(i,t)=>(i.wrapS=i.wrapT=xn,i.anisotropy=8,i.magFilter=Ve,i.minFilter=hn,i.generateMipmaps=!0,t&&(i.colorSpace=Ae),i.needsUpdate=!0,i);async function wp(){let i=window.ASSETS;if(!i)return null;let t={};await Promise.all(["snow","rock","asphalt","bark"].map(async e=>{let[n,s,r]=await Promise.all(i[e].map(oM)),a=1024,o=qu(s,a),l=qu(r,a),c=new Uint8Array(a*a*4);for(let h=0;h<c.length;h+=4)c[h]=o[h],c[h+1]=255-o[h+1],c[h+2]=l[h+1],c[h+3]=l[h];t[e]={pack:Fl(new is(c,a,a)),map:Fl(new fn(n),!0),normalMap:Fl(new fn(s)),orm:Fl(new fn(r)),raw:e==="asphalt"?{d:qu(n,512),p:c}:null}})),t.hdr={};for(let e in i.hdr)t.hdr[e]=lM(i.hdr[e]);return t}function lM(i){let t=new kl;t.setDataType(Tn);let{data:e,width:n,height:s}=t.parse(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength)),r=0,a=0,o=0,l=0,c=0,h=[0,0,0],u=0;for(let p=0;p<s/2;p++)for(let x=0;x<n;x++){let m=(p*n+x)*4,g=e[m]+e[m+1]+e[m+2];if(g>r&&(r=g,a=x,o=p),l+=Math.min(g/3,4),c++,p>s*.47){for(let y=0;y<3;y++)h[y]+=Math.min(e[m+y],4);u++}}let d=new Uint16Array(n*s*4);for(let p=0;p<d.length;p++)d[p]=js.toHalfFloat(Math.min(e[p],60));let f=new is(d,n,s,gn,Ge);return f.wrapS=xn,f.magFilter=f.minFilter=Ve,f.needsUpdate=!0,{tex:f,phi:((a+.5)/n-.5)*Math.PI*2,el:(.5-(o+.5)/s)*Math.PI,mean:l/c,horizon:h.map(p=>p/u)}}var We=new Cs(77);function Yr(i,t,e,n){let s=new is(i,t,e,gn);return s.wrapS=s.wrapT=xn,s.magFilter=Ve,s.minFilter=hn,s.generateMipmaps=!0,s.anisotropy=4,n&&(s.colorSpace=Ae),s.needsUpdate=!0,s}function cM(i,t,e,n){let s=new Float32Array(t*e),r=new Float32Array(t*e),a=1/(2*n+1);for(let o=0;o<e;o++){let l=0;for(let c=-n;c<=n;c++)l+=i[o*t+(c+t)%t];for(let c=0;c<t;c++)s[o*t+c]=l*a,l+=i[o*t+(c+n+1)%t]-i[o*t+(c-n+t)%t]}for(let o=0;o<t;o++){let l=0;for(let c=-n;c<=n;c++)l+=s[(c+e)%e*t+o];for(let c=0;c<e;c++)r[c*t+o]=l*a,l+=s[(c+n+1)%e*t+o]-s[(c-n+e)%e*t+o]}return r}function Ka(i,t,e,n,s,r,a){let o=new Float32Array(i*t);for(let f=0;f<t;f++)for(let p=0;p<i;p++)o[f*i+p]=e(p/i,f/t);let l=cM(o,i,t,Math.max(3,i>>6)),c=r&&new Uint8Array(i*t*4),h=new Uint8Array(i*t*4),u=new Uint8Array(i*t*4),d=new Uint8Array(i*t*4);for(let f=0;f<t;f++)for(let p=0;p<i;p++){let x=f*i+p,m=x*4,g=(o[f*i+(p+1)%i]-o[f*i+(p+i-1)%i])*n,y=(o[(f+1)%t*i+p]-o[(f+t-1)%t*i+p])*n;if(a){let A=a(p/i,f/t);g+=A[0],y+=A[1]}let M=1/Math.sqrt(g*g+y*y+1),_=G(1-(l[x]-o[x])*s),E=r(o[x],_,p/i,f/t),S=(-g*M*.5+.5)*255,T=(-y*M*.5+.5)*255;h[m]=S,h[m+1]=T,h[m+2]=(M*.5+.5)*255,h[m+3]=255,u[m]=_*255,u[m+1]=E[3]*255,u[m+2]=0,u[m+3]=255,c[m]=G(E[0])*255,c[m+1]=G(E[1])*255,c[m+2]=G(E[2])*255,c[m+3]=255,d[m]=S,d[m+1]=T,d[m+2]=E[3]*255,d[m+3]=_*255}return{map:Yr(c,i,t,!0),normalMap:Yr(h,i,t),orm:Yr(u,i,t),pack:Yr(d,i,t)}}function Ep(i){let t={};t.snow=Ka(512,512,(s,r)=>{let a=We.fbm(s*4,r*4,3,4);return .5+.35*We.fbm(s*8+3,r*8,5,8)+.12*Math.sin((r*14+a*1.6)*Math.PI*2)*(.5+a)+.05*We.n(s*128,r*128,128)},5,1.6,(s,r)=>[.9,.93,.97,G(.72-s*.3+.12)]),t.rock=Ka(512,512,(s,r)=>{let a=fe(0,.14,We.cell(s*7+We.fbm(s*6,r*6,3,6)*.5,r*7,7));return .65*We.ridged(s*5,r*5,6,5)+.3*a},9,2.6,(s,r)=>{let a=.22+s*.3;return[a*1.02,a*.98,a*.95,.9-s*.2]}),t.ice=Ka(512,512,(s,r)=>{let a=We.fbm(s*5,r*5,4,5)*.8,o=We.fbm(s*5+9,r*5+4,4,5)*.8,l=1-fe(0,.035,We.cell(s*4+a,r*4+o,4)),c=1-fe(0,.05,We.cell(s*11+o,r*11+a,11));return G(l*.8+c*.35*fe(-.15,.3,We.n(s*3,r*3,3)))},1.6,.8,(s,r,a,o)=>[.5+s*.5,.7+s*.3,.85+s*.15,G(.1+s*.5+.22*fe(-.1,.5,We.fbm(a*6,o*6,4,6)))]);let e=(s,r)=>{let a=(s-.5)*16,o=We.fbm(s*8,r*16,5,8),l=fe(5.1,6.6,Math.abs(a)+o*2.6),c=Math.abs(Math.abs(a)-3);return l=Math.max(l,fe(.25,.75,o+.36-c*.5)*.55,fe(.35,.8,o+.45-Math.abs(a)*.7)*.5),l},n=i&&i.asphalt.raw;return t.road=Ka(512,1024,(s,r)=>{let a=e(s,r),o=We.n(s*128,r*256,256)*.5+.5;return rt(.25+o*.14+.1*We.fbm(s*16,r*32,3,16),.62+.12*We.fbm(s*24,r*48,3,24),a)},5,1.8,(s,r,a,o)=>{let l=(a-.5)*16,c=e(a,o),h=We.n(a*100,o*200,200),u=.17+h*.05+.05*We.fbm(a*8,o*16,4,8),d=u,f=u*1.08;if(n){let m=(o*8%1*512|0)*512+(a*4%1*512|0),g=m*4,y=(.62+.25*We.fbm(a*8,o*16,4,8))/255;u=n.d[g]*y,d=n.d[g+1]*y,f=n.d[g+2]*y}let p=fe(-.4,.05,We.fbm(a*24,o*48,3,24)+.18);return(Math.abs(Math.abs(l)-5.05)<.09||Math.abs(l)<.09&&o*4%1<.5)&&(u=rt(u,.82,p),d=rt(d,.8,p),f=rt(f,.74,p)),[rt(u,.88,c),rt(d,.91,c),rt(f,.96,c),G(rt(.62+h*.1-.2*fe(0,.4,We.fbm(a*4,o*8,3,4)),.8,c))]},n&&((s,r)=>{let a=(r*8%1*1024|0)*1024+(s*4%1*1024|0),o=-(1-e(s,r))/90;return[(n.p[a*4]-128)*o,(n.p[a*4+1]-128)*o]})),t.road.map.anisotropy=t.road.normalMap.anisotropy=8,t.road.map.wrapS=t.road.normalMap.wrapS=t.road.orm.wrapS=Gn,t.bark=Ka(256,256,(s,r)=>.6*We.ridged(s*10,r*2,4,2)+.2*We.fbm(s*16,r*16,3,16),5,2,s=>[.2+s*.25,.15+s*.2,.12+s*.16,.95]),t.snowScan=i?i.snow:t.snow,i&&(t.rock=i.rock,t.bark=i.bark,t.asphalt=i.asphalt),t.bough=uM(),t.puff=fM(),t.blob=dM(),t}function hM(i,t=!0){let e=new vn(i);return t&&(e.colorSpace=Ae),e.anisotropy=4,e}function uM(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=tn(5);t.lineCap="round";let n=(r,a,o,l,c)=>{let h=Math.hypot(o-r,l-a)/1.7,u=Math.atan2(l-a,o-r);for(let d=0;d<h;d++){let f=d/h,p=rt(r,o,f),x=rt(a,l,f);for(let m of[-1,1]){let g=u+m*(.75+e()*.5),y=c*(.6+e()*.6)*(1-f*.5),M=30+e()*34;t.strokeStyle=`rgb(${M*.62},${M*1.12},${M*.78})`,t.lineWidth=2.1,t.beginPath(),t.moveTo(p,x),t.lineTo(p+Math.cos(g)*y,x+Math.sin(g)*y),t.stroke()}}},s=[];for(let r=0;r<9;r++)for(let a of[-1,1]){let o=236-r*23,l=(1-Math.pow(Math.abs(r-3)/7.5,1.6))*104+12;s.push([128,o,128+a*l,o-34-e()*16])}t.globalAlpha=.9,t.fillStyle="#17261c",t.beginPath(),t.moveTo(128,8),s.forEach(r=>r[2]>128&&0);for(let r of s.filter(a=>a[2]>128).reverse())t.lineTo(r[2]-12,r[3]+10);t.lineTo(128,250);for(let r of s.filter(a=>a[2]<128))t.lineTo(r[2]+12,r[3]+10);t.fill(),t.globalAlpha=1,s.forEach(r=>n(...r,24)),n(128,256,128,14,20),s.push([128,236,128,24]);for(let r of s)for(let a=0;a<13;a++){let o=.12+e()*.84,l=rt(r[0],r[2],o),c=rt(r[1],r[3],o),h=205+e()*50;t.fillStyle=`rgba(${h*.93},${h*.97},${h},.92)`,t.beginPath(),t.ellipse(l+(e()-.5)*22,c+(e()-.5)*22,2+e()*6,2+e()*4,e()*3,0,7),t.fill()}return hM(i)}function fM(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Math.hypot(s-31.5,n-31.5)/32,a=We.fbm(s/14,n/14,4),o=G(fe(1,.15,r+a*.45)),l=(n*64+s)*4;t[l]=t[l+1]=t[l+2]=255,t[l+3]=o*255}let e=Yr(t,64,64);return e.wrapS=e.wrapT=Gn,e}function dM(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Math.max(Math.abs(s-31.5),Math.abs(n-31.5))/32,a=Math.hypot(s-31.5,n-31.5)/32,o=(n*64+s)*4,l=1-.72*fe(1,.45,r*.5+a*.5);t[o]=l*250,t[o+1]=l*252,t[o+2]=255*Math.min(1,l*1.03),t[o+3]=255,l>.985&&(t[o]=t[o+1]=t[o+2]=255)}let e=Yr(t,64,64);return e.wrapS=e.wrapT=Gn,e}var ir=[[-364,-12,40],[-40,312,40],[890,-560,48],[-740,-790,44],[705,945,38]],vi={x:3e3,z:3e3,px:14,pz:-8,r:14};ir.push([vi.x+vi.px,vi.z+vi.pz,vi.r]);function Yn(i,t){let e=-1e3;for(let[n,s,r]of ir){let a=i-n,o=t-s;if(a*a+o*o>6400)continue;let l=Math.atan2(o,a);e=Math.max(e,r*(.86+.1*Math.sin(l*3+n)+.05*Math.sin(l*7+s)+.02*Math.sin(l*17+n))-Math.hypot(a,o))}return e}var nr=i=>i.toFixed(1),Ja=`float poolD( vec2 p ){ float b = -1e3; vec2 d; float a, l;
${ir.map(([i,t,e])=>`d = p - vec2( ${nr(i)}, ${nr(t)} ); l = length( d ); if( l < 80. ){ a = atan( d.y, d.x ); b = max( b, ${nr(e)} * ( .86 + .1 * sin( a * 3. + ${nr(i)} ) + .05 * sin( a * 7. + ${nr(t)} ) + .02 * sin( a * 17. + ${nr(i)} ) ) - l ); }`).join(`
`)}
return b; }`,er=60,Bl=8,Ol=class{constructor(t,e,n){this.r=t,this.U=e,this.n=n,this.on=!0,this.live=!1,this.acc=0,this.queue=[],this.org=new gt(1e6,0);let s=()=>new nn(n,n,{type:Ge,format:gn,depthBuffer:!1,magFilter:Ve,minFilter:Ve});this.a=s(),this.b=s(),this.drops=Array.from({length:Bl},()=>new we),this.mat=new Ye({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},off:{value:new gt},org:{value:this.org},px:{value:1/n},wipe:{value:1},drop:{value:this.drops}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 off, org; uniform float px, wipe; uniform vec4 drop[ ${Bl} ]; ${Ja}
        vec2 W( vec2 v ){ return org + ( v - .5 ) * ${nr(er)}; }
        float N( vec2 e, float h ){ return poolD( W( u + e ) ) > 0. ? textureLod( t, u + off + e, 0. ).r : h; }
        void main(){ vec2 p = W( u ), q = u + off; vec2 c = textureLod( t, q, 0. ).rg;
          if( wipe > .5 || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. ) c = vec2( 0. );
          if( poolD( p ) < -.4 ){ gl_FragColor = vec4( 0. ); return; }
          float lap = N( vec2( px, 0. ), c.r ) + N( vec2( -px, 0. ), c.r ) + N( vec2( 0., px ), c.r ) + N( vec2( 0., -px ), c.r ) - 4. * c.r;
          float h = c.r + ( c.r - c.g ) * .992 + lap * .22; h *= .998;
          for( int i = 0; i < ${Bl}; i ++ ){ vec2 d = ( p - drop[ i ].xy ) / drop[ i ].z; float k = dot( d, d ); h += drop[ i ].w * ( 1. - k ) * exp( - k ); }
          vec2 e = min( u, 1. - u ); h *= smoothstep( 0., .06, min( e.x, e.y ) );
          gl_FragColor = vec4( clamp( h, -.6, .6 ), c.r, 0., 1. ); }`}),this.q=new Xt(new Ie(2,2),this.mat),this.q.frustumCulled=!1,this.cam=new Ai}drop(t,e,n,s){this.live&&this.queue.length<Bl&&this.queue.push([t,e,n,s])}update(t,e,n){let s=this.U;if(!ir.some(([d,f,p])=>Math.hypot(d-t,f-e)<p+er*.6)||!this.on){this.live=!1,this.queue.length=0,s.uRip.value.w=0;return}let a=er/this.n,o=Math.round(t/a)*a,l=Math.round(e/a)*a,c=this.mat.uniforms;c.wipe.value=!this.live||Math.hypot(o-this.org.x,l-this.org.y)>er?1:0,this.live=!0,this.acc=Math.min(this.acc+n,.05);let h=this.r.getRenderTarget(),u=!0;for(;this.acc>=1/60;)this.acc-=1/60,c.off.value.set(u?(o-this.org.x)/er:0,u?(l-this.org.y)/er:0),u&&this.org.set(o,l),this.drops.forEach((d,f)=>{let p=this.queue[f];p?d.set(p[0],p[1],p[2],p[3]):d.set(0,0,1,0)}),c.t.value=this.a.texture,this.r.setRenderTarget(this.b),this.r.render(this.q,this.cam),[this.a,this.b]=[this.b,this.a],u=!1,c.wipe.value=0;u||(this.queue.length=0),this.r.setRenderTarget(h),s.tRip.value=this.a.texture,s.uRip.value.set(this.org.x,this.org.y,er,1)}},Hl=class{constructor(t,e,n){let s=[],r=[],o=(u,d)=>{for(let f=0;f<11;f++){let p=f/11*6.2832,x=d*(.78+.22*Math.sin(f*2.4)+.1*Math.sin(f*5.1));s.push(Math.cos(p)*x,u,Math.sin(p)*x)}};o(.1,.96),o(.05,1),o(-.2,.9),s.push(0,.11,0);for(let u=0;u<11;u++){let d=(u+1)%11;r.push(11*3,d,u);for(let f of[0,11])r.push(f+u,f+d,f+11+u,f+d,f+11+d,f+11+u)}let l=new se;l.setAttribute("position",new Yt(s,3)),l.setIndex(r),l=l.toNonIndexed(),l.computeVertexNormals();let c=new Float32Array(l.attributes.position.count*3),h=l.attributes.position;for(let u=0;u<h.count;u++)c.set(h.getY(u)>.04?[.84,.9,.95]:[.3,.56,.64],u*3);l.setAttribute("color",new ee(c,3)),this.f=[];for(let[u,d,f]of ir.slice(0,5))for(let p=0;p<16;p++){let x=n()*6.283,m=f*(.35+.42*n()),g=.5+n()*n()*1.9;this.f.push({x:u+Math.cos(x)*m,z:d+Math.sin(x)*m,s:g,vx:0,vz:0,a:n()*6.283,w:0})}this.m=new Me(l,e,this.f.length),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,t.add(this.m),this.M=new Gt,this.q=new ye,this.e=new qe,this.p=new z,this.s=new z,this.first=!0}update(t,e,n,s){let r=this.first,a=Math.sin(t.yaw),o=Math.cos(t.yaw);this.f.forEach((l,c)=>{let h=Math.hypot(l.x-t.x,l.z-t.z);if(!this.first&&h>320)return;if(r=!0,h<8)for(let p of[1.5,0,-1.5]){let x=l.x-t.x-a*p,m=l.z-t.z-o*p,g=Math.hypot(x,m)||.01,y=l.s*.9+1.05;if(g<y){let M=x/g,_=m/g;l.x+=M*(y-g),l.z+=_*(y-g);let E=Math.max(0,(t.vx-l.vx)*M+(t.vz-l.vz)*_);l.vx+=M*E*.8,l.vz+=_*E*.8,l.w+=(M*o-_*a)*E*.12}}let u=Yn(l.x,l.z)-l.s;if(u<0){let x=Yn(l.x+.5,l.z)-Yn(l.x-.5,l.z),m=Yn(l.x,l.z+.5)-Yn(l.x,l.z-.5),g=Math.hypot(x,m)||1;l.x+=x/g*Math.min(.5,-u),l.z+=m/g*Math.min(.5,-u);let y=(l.vx*x+l.vz*m)/g;y<0&&(l.vx-=1.3*y*x/g,l.vz-=1.3*y*m/g)}let d=Math.exp(-.9*n);l.vx*=d,l.vz*=d,l.w=G(l.w*d,-2,2),l.x+=l.vx*n,l.z+=l.vz*n,l.a+=(l.w+.02*Math.sin(c))*n;let f=Math.hypot(l.vx,l.vz);f>.8&&Math.random()<.3&&s.drop(l.x,l.z,l.s,-.006*Math.min(4,f)),this.M.compose(this.p.set(l.x,Math.sin(e*1.3+c)*.02,l.z),this.q.setFromEuler(this.e.set(Math.sin(e*1.1+c*2)*.03,l.a,Math.cos(e*.9+c)*.03)),this.s.set(l.s,.7+l.s*.3,l.s)),this.m.setMatrixAt(c,this.M)}),r&&(this.m.instanceMatrix.needsUpdate=!0),this.first=!1}};var Oi=4096,Oe=4,oe=Oi/Oe+1,zt=Oi/2,pM=6.4,Ps=new Cs(20261),ii={d:0,h:0,road:-1},$r={d:0,h:0},Pt={gx:-368,gz:-672,pitch:86,nx:6,nz:4,street:8,h:16};Object.assign(Pt,{x0:Pt.gx-11,x1:Pt.gx+527,z0:Pt.gz-11,z1:Pt.gz+355,park:{x:Pt.gx+3.5*86,z:Pt.gz+1.5*86}});var si=(i,t)=>Math.hypot(Math.max(Pt.x0-i,i-Pt.x1,0),Math.max(Pt.z0-t,t-Pt.z1,0)),Tp=[[-350,250,430],[820,-620,300],[-900,-780,260],[700,850,240]];function mM(i,t){let e=Math.hypot(i,t)/zt+Ps.n(i/600+7,t/600)*.07,n=20+34*Ps.fbm(i/800,t/800,4)+10*Ps.fbm(i/190+5,t/190,4);n+=fe(.05,.5,Ps.n(i/900+31,t/900+8))*Ps.ridged(i/420,t/420,5)*85,n+=fe(.7,1,e)*(60+360*Ps.ridged(i/640+3,t/640,6)),n=n>9?n:3+6*Math.exp((n-9)/6);let s=Ps.fbm(i/170,t/170+40,4)*.42;for(let a of Tp){let o=Math.hypot(i-a[0],t-a[1])/a[2]+s;o<1.7&&(n=rt(-8,n,fe(.72,1.6,o)))}let r=si(i,t);return r<95&&(n=rt(Pt.h-.3,n,fe(6,95,r))),n}var Ls=class{constructor(t,e){this.n=t.length/2,this.closed=e,this.p=t;let n=this.n;this.yaw=new Float32Array(n),this.curv=new Float32Array(n);let s=0;for(let r=0;r<(e?n:n-1);r++)s+=this.d(r,r+1);this.step=s/(e?n:n-1),this.len=s;for(let r=0;r<n;r++){let a=this.i(r-1),o=this.i(r+1);this.yaw[r]=Math.atan2(t[o*2]-t[a*2],t[o*2+1]-t[a*2+1])}for(let r=0;r<n;r++){let a=this.yaw[this.i(r+3)]-this.yaw[this.i(r-3)];a=Math.atan2(Math.sin(a),Math.cos(a)),this.curv[r]=a/(6*this.step)}}i(t){return this.closed?(t%this.n+this.n)%this.n:G(t,0,this.n-1)}d(t,e){return t=this.i(t),e=this.i(e),Math.hypot(this.p[t*2]-this.p[e*2],this.p[t*2+1]-this.p[e*2+1])}speeds(t,e,n){let s=new Float32Array(this.n);for(let r=0;r<this.n;r++)s[r]=Math.min(n,Math.sqrt(t/Math.max(1e-4,Math.abs(this.curv[r]))));for(let r=0;r<2;r++)for(let a=this.n-1;a>=0;a--){let o=this.i(a+1);s[a]=Math.min(s[a],Math.sqrt(s[o]*s[o]+2*e*this.step))}return s}at(t,e){let n=t/this.step,s=Math.floor(n),r=n-s,a=this.i(s),o=this.i(s+1);e.x=rt(this.p[a*2],this.p[o*2],r),e.z=rt(this.p[a*2+1],this.p[o*2+1],r);let l=this.yaw[o]-this.yaw[a];return l=Math.atan2(Math.sin(l),Math.cos(l)),e.yaw=this.yaw[a]+l*r,e.i=a,e.curv=this.curv[a],e}};function Sp(i,t){let e=new ss(i.map(a=>new z(a[0],0,a[1])),t,"centripetal");e.arcLengthDivisions=1500;let n=Math.round(e.getLength()/4),s=e.getSpacedPoints(n),r=[];for(let a=0;a<(t?n:n+1);a++)r.push(s[a].x,s[a].z);return r}function Yu(i,t,e){let n=Float32Array.from(i),s=n.length/2;for(;e--;){let r=n.slice();for(let a=0;a<s;a++){if(!t&&(a<1||a>s-2))continue;let o=(a-1+s)%s*2,l=(a+1)%s*2;r[a*2]=n[a*2]*.5+(n[o]+n[l])*.25,r[a*2+1]=n[a*2+1]*.5+(n[o+1]+n[l+1])*.25}n=r}return n}var gM=[[1300,0],[1230,-430],[1240,-800],[980,-1080],[560,-1050],[300,-760],[-80,-820],[-430,-1120],[-880,-1200],[-1270,-980],[-1240,-560],[-920,-330],[-1060,60],[-1240,480],[-1010,900],[-520,1010],[-60,900],[220,1140],[640,1240],[1060,1120],[1130,760],[900,480],[1040,260]],xM=[[300,-760],[240,-420],[330,-80],[260,300],[120,600],[-60,900]],vM=[[330,-80],[620,-150],[860,60],[1040,260]],yM=[[-80,-820],[-112,-765],[-110,-700],[-110,-676]],MM=[[240,-420],[198,-411],[168,-414],[152,-414]],_M=[[0,0],[3,0],[3,1],[5,1],[5,3],[2,3],[2,4],[0,4]],bM=[[-560,330],[-590,160],[-480,70],[-350,130],[-230,40],[-120,130],[-150,290],[-270,330],[-300,450],[-440,470]];function wM(i){let t=[];return i.forEach((e,n)=>{let s=i[(n+1)%i.length],r=l=>Pt.gx+l*86,a=l=>Pt.gz+l*86,o=Math.round((Math.abs(e[0]-s[0])+Math.abs(e[1]-s[1]))*86/4);for(let l=0;l<o;l++)t.push(rt(r(e[0]),r(s[0]),l/o),rt(a(e[1]),a(s[1]),l/o))}),t}var Vl=class{constructor(){let t=this.H=new Float32Array(oe*oe);for(let e=0;e<oe;e++)for(let n=0;n<oe;n++)t[e*oe+n]=mM(n*Oe-zt,e*Oe-zt);this.roads=[],this.segs=[],this.hash=new Map,this.addRoad(gM,!0),this.addRoad(xM,!1),this.addRoad(vM,!1),this.addRoad(yM,!1),this.addRoad(MM,!1),this.carve(),this.makePaths(),this.features(),this.dressing(),this.buildCity()}raw(t,e){let n=G((t+zt)/Oe,0,oe-1.001),s=G((e+zt)/Oe,0,oe-1.001),r=n|0,a=s|0,o=n-r,l=s-a,c=this.H,h=a*oe+r;return o+l<1?c[h]+(c[h+1]-c[h])*o+(c[h+oe]-c[h])*l:c[h+oe+1]+(c[h+oe]-c[h+oe+1])*(1-o)+(c[h+1]-c[h+oe+1])*(1-l)}addRoad(t,e){let n=Sp(t,e),s=n.length/2,r=new Float32Array(s);for(let c=0;c<s;c++)r[c]=Math.max(2.2,this.raw(n[c*2],n[c*2+1]));let a=c=>e?(c+s)%s:G(c,0,s-1);for(let c=0;c<7;c++){let h=new Float32Array(s);for(let u=0;u<s;u++){let d=0;for(let f=-15;f<=15;f++)d+=r[a(u+f)];h[u]=d/31}r=h}if(!e){let c=(x,m)=>si(x,m)<1?{h:Pt.h}:this.roadAt(x,m),h=c(n[0],n[1]),u=c(n[s*2-2],n[s*2-1]),d=Math.min(45,s/2),f=h?h.h-r[0]:0,p=u?u.h-r[s-1]:0;for(let x=0;x<s;x++){r[x]+=f*fe(d,0,x)+p*fe(d,0,s-1-x);let m=this.roadAt(n[x*2],n[x*2+1]);m&&(x<60||x>s-60)&&(r[x]=rt(m.h,r[x],fe(6,20,m.d)))}}let o=this.roads.length,l=[];this.roads.push({a:n,h:r,n:s,closed:e});for(let c=0;c<(e?s:s-1);c++){let h=(c+1)%s;l.push([n[c*2],n[c*2+1],r[c],n[h*2],n[h*2+1],r[h],o,c])}for(let c of l){let h=this.segs.push(c)-1;for(let u=Math.floor((Math.min(c[0],c[3])-22)/32);u<=Math.floor((Math.max(c[0],c[3])+22)/32);u++)for(let d=Math.floor((Math.min(c[1],c[4])-22)/32);d<=Math.floor((Math.max(c[1],c[4])+22)/32);d++){let f=u*4096+d,p=this.hash.get(f);p||this.hash.set(f,p=[]),p.push(h)}}}roadAt(t,e){let n=this.hash.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!n)return null;let s=484,r=null,a=0,o=0,l=0;for(let c of n){let h=this.segs[c],u=h[3]-h[0],d=h[4]-h[1],f=G(((t-h[0])*u+(e-h[1])*d)/(u*u+d*d)),p=t-h[0]-u*f,x=e-h[1]-d*f,m=p*p+x*x;m<s&&(s=m,r=h,a=f,o=t-p,l=e-x)}return r?{d:Math.sqrt(s),h:rt(r[2],r[5],a),road:r[6],k:r[7],x:o,z:l}:null}roads2(t,e){ii.d=$r.d=1e9,ii.road=-1;let n=this.hash.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!n)return!1;let s=484,r=484,a=0,o=0,l=-1;for(let c=0;c<n.length;c++){let h=this.segs[n[c]],u=h[3]-h[0],d=h[4]-h[1],f=G(((t-h[0])*u+(e-h[1])*d)/(u*u+d*d)),p=t-h[0]-u*f,x=e-h[1]-d*f,m=p*p+x*x;if(m>=r&&m>=s)continue;let g=h[2]+(h[5]-h[2])*f;h[6]===l?m<s&&(s=m,a=g):m<s?(r=s,o=a,s=m,a=g,l=h[6]):m<r&&(r=m,o=g)}return l<0?!1:(ii.d=Math.sqrt(s),ii.h=a,ii.road=l,r<484&&($r.d=Math.sqrt(r),$r.h=o),!0)}carve(){let t=this.roadD=new Float32Array(oe*oe).fill(999),e=new Float32Array(oe*oe),n=50;for(let r of this.segs){let a=Math.max(0,Math.floor((Math.min(r[0],r[3])-n+zt)/Oe)),o=Math.min(oe-1,Math.ceil((Math.max(r[0],r[3])+n+zt)/Oe)),l=Math.max(0,Math.floor((Math.min(r[1],r[4])-n+zt)/Oe)),c=Math.min(oe-1,Math.ceil((Math.max(r[1],r[4])+n+zt)/Oe)),h=r[3]-r[0],u=r[4]-r[1],d=1/(h*h+u*u);for(let f=l;f<=c;f++)for(let p=a;p<=o;p++){let x=p*Oe-zt-r[0],m=f*Oe-zt-r[1],g=G((x*h+m*u)*d),y=Math.hypot(x-h*g,m-u*g),M=f*oe+p;y<t[M]&&(t[M]=y,e[M]=rt(r[2],r[5],g))}}let s=this.H;for(let r=0;r<s.length;r++)t[r]<50&&si(r%oe*Oe-zt,(r/oe|0)*Oe-zt)>2&&(s[r]=rt(e[r]-.2,s[r],fe(13,48,t[r])))}makePaths(){let t=this.roads[0].a,e=this.roads[1].a,s=((r,a,o)=>{let l=1e9,c=0;for(let h=0;h<r.length/2;h++){let u=Math.hypot(r[h*2]-a,r[h*2+1]-o);u<l&&(l=u,c=h)}return c})(t,-60,900);this.paths={loop:new Ls(Float32Array.from(t),!0),forest:new Ls(Yu([...e,...t.slice((s+1)*2)],!1,14),!1),ice:new Ls(Yu(Sp(bM,!0),!0,4),!0),link:new Ls(Float32Array.from(this.roads[2].a),!1),city:new Ls(Yu(wM(_M),!0,9),!0)}}features(){let t=this.paths.loop,e=34,n=1e9,s=0;for(let r=120;r<t.n-160;r+=3){let a=0;for(let o=0;o<=e;o++)a+=Math.abs(t.curv[r+o]);a<n&&!this.segs.some(o=>o[6]&&[0,e/2,e].some(l=>Math.hypot(o[0]-t.p[(r+l)*2],o[1]-t.p[(r+l)*2+1])<110))&&(n=a,s=r)}this.tunnel={a:s,b:s+e},this.ramps=[[-390,235,.6],[-210,195,-2.4],[820,-620,0],[700,850,1.2],[-900,-780,-.8]].map(([r,a,o])=>({x:r,z:a,yaw:o,y:Math.max(0,this.raw(r,a)),w:7,L:15,h:2.3,type:14,s:Math.sin(o),c:Math.cos(o)}))}dressing(){let t={},e=this.paths.link,n=(o,l)=>{let c=this.roadAt(o,l);return c?c.d:99};this.pylons=[];for(let o=60;o<e.len-40;o+=82){e.at(o,t);for(let l of[27,-27]){let c=t.x+Math.cos(t.yaw)*l,h=t.z-Math.sin(t.yaw)*l,u=this.raw(c,h);if(u>.6&&si(c,h)>25&&n(c,h)>14){this.pylons.push({x:c,z:h,y:u-.4,yaw:t.yaw});break}}}this.turbines=[[-1300,-1500],[-1420,-820],[-900,-1580],[1540,860],[1660,900],[1100,1460]].map(([o,l])=>({x:o,z:l,y:this.raw(o,l)-1,yaw:.7})),this.signs=[];let s=this.paths.loop;for(let o=0;o<s.n;o+=3){let l=s.curv[o];if(Math.abs(l)<.0075)continue;let c=l>0?-1:1,h=s.p[o*2]+Math.cos(s.yaw[o])*10.4*c,u=s.p[o*2+1]-Math.sin(s.yaw[o])*10.4*c;n(h,u)>9&&this.signs.push({x:h,z:u,y:this.raw(h,u),yaw:s.yaw[o]+Math.PI-c*.5})}this.guard(),this.parked=[];let r=tn(51),a=this.paths.city;for(let o=0;o<=Pt.nx;o++)for(let l=0;l<Pt.nz;l++)for(let c=0;c<3;c++){if(r()<.45)continue;let h=Pt.gx+o*86+(c%2?6.7:-6.7),u=Pt.gz+l*86+26+c*16,d=1e9;for(let f=0;f<a.n;f++)d=Math.min(d,Math.hypot(a.p[f*2]-h,a.p[f*2+1]-u));d>9&&this.parked.push({x:h,z:u,yaw:c%2?0:Math.PI})}}guard(){this.rails=[];let t={};for(let e of this.roads.slice(0,3)){let n=new Ls(Float32Array.from(e.a),e.closed),s=n.n,r=new Int8Array(s),a=u=>{let d=0;for(let f=-2;f<=2;f++)d+=n.curv[n.i(u+f)]/5;return d};for(let u=0;u<s;u++){let d=a(u);if(Math.abs(d)>.0062)for(let f=-5;f<=5;f++){let p=e.closed?n.i(u+f):u+f;p>=0&&p<s&&!r[p]&&(r[p]=d>0?-1:1)}}let o=(u,d)=>{let f=n.i(u),p=r[f];return[n.p[f*2]+Math.cos(n.yaw[f])*d*p,n.p[f*2+1]-Math.sin(n.yaw[f])*d*p]},l=this.tunnel;for(let u=0;u<s;u++)if(r[u]){let[d,f]=o(u,7.7),p=this.roadAt(d,f);(si(d,f)<16||!p||p.d<7.2||e===this.roads[0]&&u>l.a-4&&u<l.b+4||this.raw(d,f)<.6||this.ramps.some(x=>Math.hypot(x.x-d,x.z-f)<14))&&(r[u]=0)}let c=(u,d)=>{let f=1e9;for(let p=0;p<s;p++)f=Math.min(f,Math.hypot(n.p[p*2]-u,n.p[p*2+1]-d));return f};for(let u in this.paths){let d=this.paths[u];for(let f=0;f<s;f++)if(r[f]){let[p,x]=o(f,8.5);for(let m=0;m<d.n;m++)if(Math.hypot(d.p[m*2]-p,d.p[m*2+1]-x)<11&&c(d.p[m*2],d.p[m*2+1])>2.5){r[f]=0;break}}}let h=0;if(e.closed)for(;r[h];)h++;for(let u=h+s;h<u;){let d=r[n.i(h)];if(!d||!e.closed&&h>=s){h++;continue}let f=h;for(;f<u&&(e.closed||f<s)&&r[n.i(f)]===d;)f++;if(f-h>=7){let p=[];for(let m=h;m<f;m++){let g=Math.min(m-h,f-1-m),[y,M]=o(m,7.7+([1.7,.8,.25][g]||0)),_=this.roadAt(y,M);p.push([y,Math.max(this.ground(y,M,t).h,_.h-.12),M])}let x={J:p,L:[],bent:!1};for(let m=0;m+1<p.length;m++){let g=p[m],y=p[m+1],M=y[0]-g[0],_=y[2]-g[2],E=Math.hypot(M,_),S=n.i(h+m),T=(n.p[S*2]-g[0])*-_+(n.p[S*2+1]-g[2])*M>0?1:-1;x.L.push({type:10,x:(g[0]+y[0])/2,z:(g[2]+y[2])/2,y:(g[1]+y[1])/2,nx:-_/E*T,nz:M/E*T,h:E/2+.05,r:E/2,t:.08,out:0,give:13e4,max:.9,tall:1,bent:!1})}this.rails.push(x)}h=f}}}buildCity(){let t=tn(33),e=this.boxes=[],n=Pt,s=(r,a,o,l,c,h,u,d=!0)=>e.push({x0:r,z0:a,x1:r+o,z1:a+l,y:c,h,seed:u,solid:d,type:8,x:r+o/2,z:a+l/2,hl:l/2,hw:o/2,tall:h});for(let r=0;r<n.nz;r++)for(let a=0;a<n.nx;a++){if(a===3&&r===1)continue;let o=n.gx+a*86+12,l=n.gz+r*86+12,c=1-Math.hypot(a-2.6,r-1.5)/3.6;if(t()<.18+c*.35){let u=t()*9;s(o,l,62,62,n.h,8.5+t()*4,u);let d=26+t()*10,f=30+c*48+t()*16,p=o+8+t()*18,x=l+8+t()*18;s(p,x,d,d,n.h+8,f,u+1,!1),s(p+4,x+4,d-8,d-8,n.h+8+f,5+t()*9,u+1,!1),s(p+d/2-1.5,x+d/2-1.5,3,3,n.h+12+f,9,2,!1)}else{let u=t()<.5?2:3,d=t()<.6?2:3,f=62/u,p=62/d;for(let x=0;x<u;x++)for(let m=0;m<d;m++){if(u*d>6&&x===1&&m===1)continue;let g=t()<.4?.02:2+t()*3,y=8+t()*13+c*20*t(),M=o+x*f+g/2,_=l+m*p+g/2,E=t()*9;s(M,_,f-g,p-g,n.h,y,E),s(M+2+t()*(f-11),_+2+t()*(p-11),3+t()*3,3+t()*3,n.h+y,1.6+t()*2,E,!1),t()<.35&&y>16&&s(M+3,_+3,f-g-6,p-g-6,n.h+y,4+t()*8,E,!1)}}}this.lamps=[];for(let r=0;r<=n.nx;r++)for(let a=0;a<n.nz;a++)for(let o=0;o<3;o++){let l=(o+r)%2?1:-1;this.lamps.push({x:n.gx+r*86+l*9.2,z:n.gz+a*86+18+o*25,rot:-l*Math.PI/2})}for(let r=0;r<=n.nz;r++)for(let a=0;a<n.nx;a++)for(let o=0;o<3;o++){let l=(o+r)%2?1:-1;this.lamps.push({x:n.gx+a*86+18+o*25,z:n.gz+r*86+l*9.2,rot:l>0?Math.PI:0})}}inBuilding(t,e,n){if(si(t,e)>5)return!1;for(let s of this.boxes)if(s.solid&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;return!1}ground(t,e,n){let s=this.raw(t,e),r=1,a=this.roads2(t,e),o=ii.h;if(a&&$r.d<8.4){let c=(8.4-ii.d)**2,h=(8.4-$r.d)**2;o=(ii.h*c+$r.h*h)/(c+h+1e-9)}if(s<0){s=0,r=2;let c=Yn(t,e);c>0&&(s=-.27*fe(0,3,c),c>.7&&(r=3))}a&&ii.d<8.4&&(s=rt(o,s,fe(pM+.2,8.4,ii.d)),ii.d<6?r=0:r===2&&(r=1));let l=si(t,e);l<4&&(s=rt(Pt.h,s,fe(.5,4,l)),l<1&&(r=0));for(let c of this.ramps){let h=t-c.x,u=e-c.z;if(h*h+u*u>90)continue;let d=Math.sin(c.yaw),f=Math.cos(c.yaw),p=h*d+u*f,x=h*f-u*d;Math.abs(x)<c.w/2&&Math.abs(p)<c.L/2&&(s=Math.max(s,c.y+(p+c.L/2)/c.L*c.h),r=0)}return n.h=s,n.surf=r,n.rd=a?ii.d:99,n}slope(t,e){return Math.hypot(this.raw(t+3,e)-this.raw(t-3,e),this.raw(t,e+3)-this.raw(t,e-3))/6}forestAt(t,e){return fe(-.16,.14,Ps.fbm(t/330+11,e/330,4))}scatter(){let t=tn(9),e=this.cabins=[],n=Oi/64,s=this.buckets=Array.from({length:n*n},()=>[]);for(let f=0;f<9e3&&e.length<16;f++){let p=Tp[f%4],x=t()*6.283,m=p[2]*(.75+t()*.7),g=p[0]+Math.cos(x)*m,y=p[1]+Math.sin(x)*m,M=this.raw(g,y),_=this.roadD[Math.round((y+zt)/4)*oe+Math.round((g+zt)/4)];M<1.6||M>8||this.slope(g,y)>.2||_<24||e.some(E=>Math.hypot(E.x-g,E.z-y)<90)||e.push({x:g,z:y,y:M,rot:Math.atan2(p[0]-g,p[1]-y),s:.9+t()*.3})}let r=[],a=8.6,o=this.dens=new Uint8Array(oe*oe);for(let f=-zt+20;f<zt-20;f+=a)for(let p=-zt+20;p<zt-20;p+=a){let x=p+(t()-.5)*a*.95,m=f+(t()-.5)*a*.95,g=t(),y=t(),M=t(),_=Math.round((m+zt)/4)*oe+Math.round((x+zt)/4),E=this.raw(x,m);if(si(x,m)<9||this.pylons.some(R=>Math.abs(R.x-x)<7&&Math.abs(R.z-m)<7)||this.turbines.some(R=>Math.abs(R.x-x)<9&&Math.abs(R.z-m)<9)||this.roadD[_]<10.5||E<.7||E>210)continue;let S=this.forestAt(x,m),T=this.slope(x,m),A=-1;if(T<.75&&g<.03+S*.8*fe(210,120,E)?A=E<12&&y<.3?1:0:g>.985-T*.02&&(A=2),A<0||e.some(R=>Math.abs(R.x-x)<11&&Math.abs(R.z-m)<11))continue;let w=A===2?.5+y*y*2:.72+M*.85,b=G(Math.floor((x+zt)/64),0,n-1)+G(Math.floor((m+zt)/64),0,n-1)*n;if(s[b].push(r.length),r.push({x,z:m,y:E-(A===2?.25*w:.15),s:w,rot:y*6.283,type:A,r:A===2?w*.85:.32*w,q:M}),A<2)for(let R=-1;R<=1;R++)for(let L=-1;L<=1;L++){let k=_+R*oe+L;o[k]=Math.min(255,o[k]+(L||R?22:60))}}for(let f of e){let p=Math.floor((f.x+zt)/64)+Math.floor((f.z+zt)/64)*n;s[p].push(r.length),r.push({x:f.x,z:f.z,y:f.y,s:1,rot:0,type:9,r:4.4,q:0})}let l=(f,p,x,m,g)=>{s[Math.floor((f+zt)/64)+Math.floor((p+zt)/64)*n].push(r.length),r.push({x:f,z:p,y:Pt.h,s:x,rot:f,type:m,r:g,q:.2})};this.lamps.forEach((f,p)=>{l(f.x,f.z,1,9,.14),r[r.length-1].lamp=p});for(let f=0;f<18;f++){let p=f/18*6.283,x=27/Math.max(Math.abs(Math.cos(p)),Math.abs(Math.sin(p)));l(Pt.park.x+Math.cos(p)*x,Pt.park.z+Math.sin(p)*x,.55+f%3*.1,0,.3)}for(let f of[-7.7,7.7])for(let p of[-2.2,2.2])l(Pt.park.x+f,Pt.park.z+p,1,9,.5);let c=(f,p,x,m)=>{s[Math.floor((f+zt)/64)+Math.floor((p+zt)/64)*n].push(r.length),r.push({x:f,z:p,y:x,s:1,rot:0,type:9,r:m,q:0})};for(let f of this.pylons)c(f.x,f.z,f.y,1.6);for(let f of this.turbines)c(f.x,f.z,f.y,2);this.signs.forEach((f,p)=>{c(f.x,f.z,f.y,.3),r[r.length-1].sign=p}),this.slabs=this.parked.map((f,p)=>new zl(f.x,f.z,Pt.h,f.yaw,1450,4.3,1.8,1.2,p));let h=f=>{s[Math.floor((f.x+zt)/64)+Math.floor((f.z+zt)/64)*n].push(r.length),r.push(f)};for(let f of this.rails){f.L.forEach(h);for(let p of[f.J[0],f.J[f.J.length-1]])c(p[0],p[2],p[1],.12)}{let f=this.tunnel,p=this.roads[0].a,x=this.roads[0].h;for(let m=f.a;m<f.b;m++){let g=p[m*2],y=p[m*2+1],M=p[m*2+2]-g,_=p[m*2+3]-y,E=Math.hypot(M,_),S=_/E,T=-M/E;for(let A of[-1,1])if(h({type:10,x:g+M/2+S*8.65*A,z:y+_/2+T*8.65*A,y:x[m],nx:-S*A,nz:-T*A,h:E/2+.25,r:E/2,t:.75,out:0,tall:6}),m===f.a||m===f.b-1){let w=m===f.a?0:1;c(g+M*w+S*8.65*A,y+_*w+T*8.65*A,x[m],.75)}}}this.jetties=[],this.huts=[];let u=this.paths.ice,d=(f,p)=>{if(this.raw(f,p)>-.5||Yn(f,p)>-9||this.ramps.some(x=>Math.hypot(x.x-f,x.z-p)<30)||Math.hypot(f+420,p-300)<25)return!1;for(let x=0;x<u.n;x++)if(Math.hypot(u.p[x*2]-f,u.p[x*2+1]-p)<18)return!1;return!0};for(let f of e){let p=Math.sin(f.rot),x=Math.cos(f.rot),m=6;for(;m<110&&this.raw(f.x+p*m,f.z+x*m)>0;)m+=1;if(!(m>105)){if(this.jetties.length<10&&d(f.x+p*(m+12),f.z+x*(m+12))){let g=f.x+p*(m-2),y=f.z+x*(m-2);this.jetties.push({x:g,z:y,yaw:f.rot});for(let M=1;M<14;M+=1.6)c(g+p*M,y+x*M,0,.95)}for(let g of[36,58]){let y=f.rot+(g>40?.35:-.4),M=f.x+Math.sin(y)*(m+g),_=f.z+Math.cos(y)*(m+g);d(M,_)&&(this.huts.push({x:M,z:_,yaw:y+2.6}),c(M,_,0,1.5))}}}this.trees=r,this.BN=n,this.rev=0,this.solid=this.boxes.filter(f=>f.solid)}near(t,e,n,s){let r=0;if(si(t,e)<n)for(let d of this.solid)Math.abs(t-d.x)<d.hw+n&&Math.abs(e-d.z)<d.hl+n&&(s[r++]=d);for(let d of this.slabs)Math.abs(t-d.x)<n+3&&Math.abs(e-d.z)<n+3&&(s[r++]=d);for(let d of this.ramps)Math.abs(t-d.x)<n+9&&Math.abs(e-d.z)<n+9&&(s[r++]=d);if(this.extra)for(let d of this.extra)Math.abs(t-d.x)<n&&Math.abs(e-d.z)<n&&(s[r++]=d);let a=this.BN,o=n+5,l=Math.max(0,Math.floor((t+zt-o)/64)),c=Math.min(a-1,Math.floor((t+zt+o)/64)),h=Math.max(0,Math.floor((e+zt-o)/64)),u=Math.min(a-1,Math.floor((e+zt+o)/64));for(let d=h;d<=u;d++)for(let f=l;f<=c;f++)for(let p of this.buckets[d*a+f]){let x=this.trees[p],m=n+x.r,g=t-x.x,y=e-x.z;g*g+y*y<m*m&&(s[r++]=x)}return r}hit(t,e,n,s){if(si(t,e)<3)for(let l of this.boxes){if(!l.solid||t<l.x0-n||t>l.x1+n||e<l.z0-n||e>l.z1+n)continue;let c=t-G(t,l.x0,l.x1),h=e-G(e,l.z0,l.z1),u=Math.hypot(c,h);if(u<1e-4){let d=[t-l.x0,l.x1-t,e-l.z0,l.z1-e],f=d.indexOf(Math.min(...d));c=[-1,1,0,0][f],h=[0,0,-1,1][f],s({type:8,y:Pt.h,s:1},c,h,1,1+n+d[f])}else u<n&&s({type:8,y:Pt.h,s:1},c,h,u,n)}let r=this.tunnel,a=this.roadAt(t,e);if(a&&a.road===0&&a.k>=r.a&&a.k<r.b&&a.d>7.9-n&&a.d<9.4+n){let l=(t-a.x)/a.d,c=(e-a.z)/a.d;a.d<8.6?s({type:8,y:a.h,s:1},-l,-c,1,1+a.d-7.9+n):s({type:8,y:a.h,s:1},l,c,1,1+9.4+n-a.d)}if(this.extra)for(let l of this.extra){let c=t-l.x,h=e-l.z,u=n+l.r,d=c*c+h*h;d<u*u&&l.b.on&&s(l,c,h,Math.sqrt(d)||.01,u)}let o=this.BN;for(let l=Math.floor((e+zt-6)/64);l<=Math.floor((e+zt+6)/64);l++)for(let c=Math.floor((t+zt-6)/64);c<=Math.floor((t+zt+6)/64);c++)if(!(c<0||l<0||c>=o||l>=o))for(let h of this.buckets[l*o+c]){let u=this.trees[h];if(u.type>9||u.b&&!u.b.on)continue;let d=t-u.x,f=e-u.z,p=n+u.r,x=d*d+f*f;x<p*p&&s(u,d,f,Math.sqrt(x)||.01,p)}}};var Hi=64,Ap=Oi/(Hi*Oe),Gl=class{constructor(t,e,n){this.w=e,this.chunks=[],this.idx={};let s=this.mat=new ce({color:16777215});Pe(s,r=>{r.uniforms.tSnow={value:n.snow.pack},r.uniforms.tRock={value:n.rock.pack},r.uniforms.tRockC={value:n.rock.map},r.uniforms.tScan={value:n.snowScan.pack},r.vertexShader=`attribute float dens; varying vec3 vW, vN; varying float vD;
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
            reflectedLight.directSpecular += directLight.color * gl * .55 * smoothstep( 34., 4., dist ) * ( 1. - rk ); }`).replace("#include <lights_fragment_begin>",Fa(".36, .58, 1.",.42,.35))},"terrain"),s.name="terrain";for(let r=0;r<Ap;r++)for(let a=0;a<Ap;a++){let o=new Xt(this.geo(a,r,8),s);o.receiveShadow=!0,o.matrixAutoUpdate=!1,o.userData={i:a,j:r,lod:8,g:{8:o.geometry},x:(a+.5)*Hi*Oe-zt,z:(r+.5)*Hi*Oe-zt},t.add(o),this.chunks.push(o)}this.road(t,n)}geo(t,e,n){let s=Hi/n+3,r=this.w.H,a=this.w.roadD,o=new Float32Array(s*s*3),l=new Int8Array(s*s*4),c=new Uint8Array(s*s),h=1e9,u=-1e9;for(let x=0;x<s;x++)for(let m=0;m<s;m++){let g=m===0||x===0||m===s-1||x===s-1,y=G((m-1)*n,0,Hi)+t*Hi,M=G((x-1)*n,0,Hi)+e*Hi,_=M*oe+y,E=x*s+m,S=r[_];n>1&&a[_]<8*n&&(S-=n*.22),g&&(S-=n*2.5);let T=Math.max(1,n>>1),A=Math.max(0,y-T),w=Math.min(oe-1,y+T),b=Math.max(0,M-T),R=Math.min(oe-1,M+T),L=(r[M*oe+A]-r[M*oe+w])/((w-A)*Oe),k=(r[b*oe+y]-r[R*oe+y])/((R-b)*Oe),N=127/Math.hypot(L,1,k);o[E*3]=y*Oe-zt,o[E*3+1]=S,o[E*3+2]=M*Oe-zt,l[E*4]=L*N,l[E*4+1]=N,l[E*4+2]=k*N,c[E]=this.w.dens?this.w.dens[_]:0,h=Math.min(h,S),u=Math.max(u,S)}if(!this.idx[n]){let x=[];for(let m=0;m<s-1;m++)for(let g=0;g<s-1;g++){let y=m*s+g;x.push(y,y+s,y+1,y+1,y+s,y+s+1)}this.idx[n]=new ee(new Uint16Array(x),1)}let d=new se;d.setIndex(this.idx[n]),d.setAttribute("position",new ee(o,3)),d.setAttribute("normal",new ee(l,4,!0)),d.setAttribute("dens",new ee(c,1,!0));let f=Hi*Oe,p=new z((t+.5)*f-zt,(h+u)/2,(e+.5)*f-zt);return d.boundingSphere=new Kn(p,Math.hypot(f*.71,(u-h)/2)),d}update(t,e,n,s=2){for(let r of this.chunks){let a=r.userData,o=Hi*Oe/2,l=Math.hypot(Math.max(0,Math.abs(t-a.x)-o),Math.max(0,Math.abs(e-a.z)-o)),c=l<110*n?1:l<380*n?2:l<1e3*n?4:8;if(c!==a.lod){if(!a.g[c]){if(s--<=0)continue;a.g[c]=this.geo(a.i,a.j,c)}r.geometry=a.g[c],a.lod=c}}}road(t,e){let n=Pe(new ce({map:e.road.map,normalMap:e.road.normalMap,roughnessMap:e.road.orm,aoMap:e.road.orm,roughness:1,normalScale:new gt(.9,.9)}),null,"std");this.roadMat=n;let s=[-8.6,-7,0,7,8.6];this.w.roads.forEach((r,a)=>{let o=r.closed?r.n:r.n-1;for(let l=0;l<o;l+=60){let c=Math.min(o,l+60),h=[],u=[],d=[];for(let x=l;x<=c;x++){let m=T=>r.closed?(T+r.n)%r.n:G(T,0,r.n-1),g=m(x),y=m(x-1),M=m(x+1),_=r.a[M*2]-r.a[y*2],E=r.a[M*2+1]-r.a[y*2+1],S=Math.hypot(_,E);if(_/=S,E/=S,s.forEach((T,A)=>{h.push(r.a[g*2]+E*T,r.h[g]-(A===0||A===4?.5:0)-a*.012,r.a[g*2+1]-_*T),u.push(T/16+.5,x*4/32)}),x<c)for(let T=0;T<4;T++){let A=(x-l)*5+T;d.push(A,A+5,A+1,A+1,A+5,A+6)}}let f=new se;if(f.setAttribute("position",new Yt(h,3)),f.setAttribute("uv",new Yt(u,2)),f.setIndex(d),f.computeVertexNormals(),f.attributes.normal.getY(7)<0){for(let x=0;x<d.length;x+=3){let m=d[x];d[x]=d[x+1],d[x+1]=m}f.setIndex(d),f.computeVertexNormals()}let p=new Xt(f,n);p.receiveShadow=!0,p.matrixAutoUpdate=!1,t.add(p)}})}},Wl=class{constructor(t,e,n,s,r){this.r=t,this.scene=e,this.U=r,this.cam=new cn,this.on=!0,this.frame=0;let a=Pe(new ce({color:16777215}),o=>{o.uniforms.tIce={value:s.ice.pack},o.uniforms.tSnow={value:s.snow.pack},o.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),o.fragmentShader=`uniform sampler2D tIce, tSnow, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gRough, gSnow, gAO; vec3 gN;
${Ll}
${Ja}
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
            gRough = mix( mix( gRough, .5, slush ), .03, wat ); gSnow = mix( max( gSnow, slush * .7 ), 0., wat ); gAO = mix( gAO, 1., wat ); a.z *= 1. - wat; gN = normalize( mix( gN, vec3( - rg.x, 1., - rg.y ), wat ) ); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gRough, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <lights_fragment_begin>",Fa(".25, .8, 1.",.5,1.6)).replace("#include <aomap_fragment>",`
          reflectedLight.indirectDiffuse *= gAO;
          float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. );
          if( uRefl > .5 ){ vec2 ru = vR.xy / vR.w + gN.xz * mix( .07, .13, wat );
            vec3 rc = textureLod( tRefl, ru, gRough * 5. ).rgb;
            reflectedLight.indirectSpecular = rc * min( fr * 1.25 + .05, 1. ) * ( 1. - gSnow * .93 ) * ( 1. - a.z * .45 ); }`)},"ice");this.mesh=new Xt(new Ie(Oi,Oi).rotateX(-Math.PI/2),a),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh),this.pts=[];for(let o=0;o<oe;o+=16)for(let l=0;l<oe;l+=16)n.H[o*oe+l]<0&&this.pts.push(new z(l*Oe-zt,0,o*Oe-zt));this.sph=new Kn(new z,50),this.fr=new Ys,this.m4=new Gt}resize(t,e){this.rt&&this.rt.dispose(),this.rt=new nn(Math.max(64,t|0),Math.max(64,e|0),{type:Ge,generateMipmaps:!0,minFilter:hn}),this.U.tRefl.value=this.rt.texture,this.dirty=!0}visible(t){this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let e=1e9;for(let n of this.pts){let s=n.distanceToSquared(t.position);s<e&&s<12e5&&(this.sph.center.copy(n),this.fr.intersectsSphere(this.sph)&&(e=s))}return Math.sqrt(e)}render(t,e){let n=this.arena||this.mesh;if(this.mesh.visible=!this.arena,!this.on||t.position.y<.05)return!1;let s=this.arena?1:this.visible(t);if(this.near=s,s>1050||s>260&&!this.dirty&&this.frame++%2)return!1;this.dirty=!1;let r=this.cam;r.projectionMatrix.copy(t.projectionMatrix);let a=t.matrixWorld.elements,o=new z(a[12],-a[13],a[14]),l=new z(a[12]-a[8],-(a[13]-a[9]),a[14]-a[10]);r.position.copy(o),r.up.set(a[4],-a[5],a[6]),r.lookAt(l),r.updateMatrixWorld(),r.matrixWorldInverse.copy(r.matrixWorld).invert(),this.U.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let c=new fi(new z(0,1,0),-.02).applyMatrix4(r.matrixWorldInverse),h=new we(c.normal.x,c.normal.y,c.normal.z,c.constant),u=r.projectionMatrix.elements,d=new we((Math.sign(h.x)+u[8])/u[0],(Math.sign(h.y)+u[9])/u[5],-1,(1+u[10])/u[14]);return h.multiplyScalar(2/h.dot(d)),u[2]=h.x,u[6]=h.y,u[10]=h.z+1,u[14]=h.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),n.visible=!1,e.forEach(f=>{f.userData.v=f.visible,f.visible=!1}),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,r),n.visible=!0,e.forEach(f=>{f.visible=f.userData.v}),!0}};var Zr=(i,t)=>{let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Ut(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i};function EM(){let i=tn(3),t=[],e=[],n=[],s=[],r=[],a=10,o=(u,d,f,p,x,m)=>{let g=Math.cos(u),y=Math.sin(u),M=t.length/3;for(let _=0;_<=2;_++)for(let E of[-1,1]){let S=_/2,T=.02+S*f,A=d-x*S*S*f+.12*f*S,w=p*(_===0?.55:1);t.push(g*T-y*E*w,A-Math.abs(w)*.18,y*T+g*E*w),n.push(E*.5+.5,S*.98+.01);let b=new z(g*.6-y*E*.35,.75,y*.6+g*E*.35).normalize();e.push(b.x,b.y,b.z);let R=m*(.5+.5*S);s.push(R,R,R)}for(let _=0;_<2;_++){let E=M+_*2;r.push(E,E+1,E+2,E+1,E+3,E+2)}},l=16;for(let u=0;u<l;u++){let d=u/(l-1),f=1.3+d*(a-2.1),p=2.75*Math.pow(1-d,.8)+.5,x=u>12?5:8;for(let m=0;m<x;m++)o(m/x*6.283+u*1.1+i()*.35,f+i()*.35,p*(.85+i()*.3),p*.38+.12,.55-d*.25,.7+.3*d)}for(let u=0;u<3;u++){let d=u*2.1,f=t.length/3;for(let[p,x]of[[-.42,a-1.5],[.42,a-1.5],[-.1,a+.45],[.1,a+.45]])t.push(Math.cos(d)*p,x,Math.sin(d)*p),e.push(0,1,0),n.push(p>0?.9:.1,x>a?.98:.3),s.push(1,1,1);r.push(f,f+1,f+2,f+1,f+3,f+2)}let c=new se;c.setAttribute("position",new Yt(t,3)),c.setAttribute("normal",new Yt(e,3)),c.setAttribute("uv",new Yt(n,2)),c.setAttribute("color",new Yt(s,3)),c.setIndex(r);let h=Zr(new ie(.05,.24,a,6,1,!0).translate(0,a/2,0),16777215);return[c,h]}function SM(){let i=tn(12),t=[],e=new z(0,1,0),n=(s,r,a,o,l)=>{let c=new ie(o*.55,o,a,l?3:6,1,!0).translate(0,a/2,0);if(c.applyQuaternion(new ye().setFromUnitVectors(e,r)).translate(s.x,s.y,s.z),t.push(Zr(c,l>1?9274755:l?13223104:16777215)),l>2)return;let h=l===0?9:4;for(let u=0;u<h;u++){let d=l===0?.35+.62*(u/h):.3+.7*i(),f=u*2.4+i(),p=.5+i()*.35,x=r.clone().multiplyScalar(1-p*.35).add(new z(Math.cos(f)*p,.15,Math.sin(f)*p)).normalize();n(s.clone().addScaledVector(r,a*d),x,a*(l===0?.36*(1.25-d*.6):.55),o*.42,l+1)}};return n(new z,new z(.03,1,.02).normalize(),9,.15,0),pe(t)}function TM(){let i=new Cs(4),t=new gl(1,2),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=e.getZ(n),o=1+.45*i.fbm(s*1.3+a,r*1.3+4-a,3);e.setXYZ(n,s*o*1.15,r*o*.75,a*o)}return t.computeVertexNormals(),t}var $u=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",Fa(".9, 1., .72",.5,2.2))},Xl=class{constructor(t,e,n,s){this.w=n,this.last=new gt(1e9,0),this.near=110,this.far=800;let r=Pe(new ce({map:s.bough,alphaTest:.42,side:de,vertexColors:!0,roughness:.85}),p=>{$u(p),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if( ! gl_FrontFacing ) diffuseColor.rgb *= vec3( .3, .36, .32 );`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize( vNormal );`)},"leaf"),a=Pe(new ce({map:s.bark.map,normalMap:s.bark.normalMap,roughness:1}),null,"std"),o=Pe(new ce({vertexColors:!0,roughness:.8,color:14210256}),$u,"birch"),l=Pe(new ce({color:16777215,roughness:.9,map:s.rock.map,normalMap:s.rock.normalMap,roughnessMap:s.rock.orm,aoMap:s.rock.orm}),p=>{p.vertexShader=`varying float vUp;
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vUp = ( mat3( instanceMatrix ) * objectNormal ).y / length( instanceMatrix[1].xyz );`),p.fragmentShader=`varying float vUp;
`+p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .86, .9, .96 ), smoothstep( .35, .62, vUp + ( diffuseColor.g - .2 ) ) );`)},"stone");this.near0=0;let[c,h]=EM(),u=SM(),d=TM(),f=(p,x,m,g=!0)=>{let y=new Me(p,x,m);return y.frustumCulled=!1,y.castShadow=g,y.receiveShadow=!0,y.count=0,e.add(y),y};this.meshes=[[f(c,r,1100),f(h,a,1100)],[f(u,o,420)],[f(d,l,500)]],this.meshes[0][1].instanceMatrix=this.meshes[0][0].instanceMatrix,this.caps=[1100,420,500],this.imp=[this.impostor(t,e,[[c,r],[h,a]],12e3),this.impostor(t,e,[[u,o]],2500)];for(let p of n.trees)p.type<3&&(p.c=Math.cos(p.rot)*p.s,p.n=Math.sin(p.rot)*p.s)}impostor(t,e,n,s){let o=new nn(256,384,{type:Ge,generateMipmaps:!0,minFilter:hn,anisotropy:4}),l=new Ri,c=new kr(-7.4/2,7.4/2,11.2,0,.1,50);c.position.set(0,1.2,20),c.lookAt(0,0,0),c.top=11.2+.9,c.bottom=-.05+.3,c.updateProjectionMatrix(),l.add(new wl(16777215,Math.PI));for(let[g,y]of n)l.add(new Xt(g,new xl({map:y.map,alphaTest:y.alphaTest,side:de,vertexColors:y.vertexColors,color:y.color})));let h=t.getClearColor(new Ut),u=t.getClearAlpha();t.setClearColor(3885636,0),t.setRenderTarget(o),t.clear(),t.render(l,c),t.setRenderTarget(null),t.setClearColor(h,u);let d=new El,f=new Ie(1,1).translate(0,.5,0);d.index=f.index,d.attributes.position=f.attributes.position,d.attributes.uv=f.attributes.uv,d.attributes.normal=f.attributes.normal;let p=new Ci(new Float32Array(s*4),4);p.setUsage(Al),d.setAttribute("ip",p),d.instanceCount=0;let x=Pe(new ce({map:o.texture,alphaTest:.36,roughness:.9}),g=>{$u(g),g.vertexShader=`attribute vec4 ip; varying float vH;
`+g.vertexShader.replace("#include <beginnormal_vertex>",`vec3 toC = cameraPosition - ip.xyz; toC.y = 0.; toC = normalize( toC ); vec3 rt = vec3( toC.z, 0., - toC.x ); vH = position.y;
 vec3 objectNormal = normalize( rt * position.x * 1.7 + vec3( 0., .55, 0. ) + toC * .6 );`).replace("#include <begin_vertex>",`float flip = fract( ip.x * 7.3 ) > .5 ? 1. : -1.; vec3 transformed = ip.xyz + ( rt * position.x * ${7.4.toFixed(1)} * flip + vec3( 0., position.y * ${(11.2+.65).toFixed(2)} , 0. ) ) * ip.w;`),g.fragmentShader=`varying float vH;
`+g.fragmentShader.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= .45 + .55 * vH; reflectedLight.directDiffuse *= .55 + .45 * vH;")},"imp"),m=new Xt(d,x);return m.frustumCulled=!1,e.add(m),m.userData.max=s,m}update(t,e,n){if(!n&&Math.hypot(t-this.last.x,e-this.last.y)<9)return;this.last.set(t,e);let s=this.w,r=s.BN,a=this.far,o=this.near*this.near,l=260*260,c=a*a,h=[0,0,0],u=[0,0],d=Math.max(0,Math.floor((t+zt-a)/64)),f=Math.min(r-1,Math.floor((t+zt+a)/64)),p=Math.max(0,Math.floor((e+zt-a)/64)),x=Math.min(r-1,Math.floor((e+zt+a)/64)),m=Math.floor((t+zt)/64),g=Math.floor((e+zt)/64),y=Math.ceil(a/64)+1;for(let M=0;M<=y;M++)for(let _=Math.max(p,g-M);_<=Math.min(x,g+M);_++)for(let E=Math.max(d,m-M);E<=Math.min(f,m+M);E++)if(Math.max(Math.abs(E-m),Math.abs(_-g))===M)for(let S of s.buckets[_*r+E]){let T=s.trees[S];if(T.type>2)continue;let A=T.x-t,w=T.z-e,b=A*A+w*w;if((b<o||T.type===2&&b<l)&&h[T.type]<this.caps[T.type]){let R=this.meshes[T.type][0].instanceMatrix.array,L=h[T.type]++*16;R[L]=T.c,R[L+1]=0,R[L+2]=-T.n,R[L+3]=0,R[L+4]=0,R[L+5]=T.s,R[L+6]=0,R[L+7]=0,R[L+8]=T.n,R[L+9]=0,R[L+10]=T.c,R[L+11]=0,R[L+12]=T.x,R[L+13]=T.y,R[L+14]=T.z,R[L+15]=1}else if(T.type<2&&b<c&&(b<c*.3||T.q<.6)){let R=this.imp[T.type];if(u[T.type]>=R.userData.max)continue;let L=R.geometry.attributes.ip.array,k=u[T.type]++*4;L[k]=T.x,L[k+1]=T.y,L[k+2]=T.z,L[k+3]=T.s*(b>c*.3?1.12:1)}}this.meshes.forEach((M,_)=>M.forEach(E=>{E.count=h[_],E.instanceMatrix.needsUpdate=!0})),this.imp.forEach((M,_)=>{M.geometry.instanceCount=u[_];let E=M.geometry.attributes.ip;E.clearUpdateRanges(),E.addUpdateRange(0,u[_]*4),E.needsUpdate=!0})}};function Rp(i,t,e,n){let s=(y,M,_,E,S,T,A)=>Zr(new ne(y,M,_).translate(E,S,T),A).toNonIndexed(),r=(()=>{let y=new Rs([new gt(-3.9,0),new gt(3.9,0),new gt(0,2.9)]);return(M,_,E,S=1)=>{let T=new Zs(y,{depth:M,bevelEnabled:!1}).translate(0,0,-M/2).scale(S,S,1).translate(0,_,0);return Zr(T,E)}})(),a=pe([s(6,5,7,0,.5,0,7227952),s(6.3,2.6,7.3,0,-.8,0,5855582),r(7,3,7227952,.78),r(8.2,3.12,15660026),s(.9,2.4,.9,1.7,5.4,-1.8,5855582),s(1.1,.25,1.1,1.7,6.7,-1.8,15660026),s(1.1,2.1,.1,-1.6,1.55,3.53,3022873),s(6,.25,1.8,0,.45,4.3,5981747)]),o=pe([s(1.5,1.1,.06,1.2,1.9,3.53,16777215),s(.06,1.1,1.4,3.03,1.9,1.4,16777215),s(.06,1.1,1.4,3.03,1.9,-1.4,16777215),s(.06,1.1,1.4,-3.03,1.9,0,16777215)]),l=Pe(new ce({vertexColors:!0,roughness:.9}),null,"std"),c=n.window=new xe({color:16756823}),h=new Me(a,l,t.cabins.length),u=new Me(o,c,t.cabins.length),d=new Gt,f=new ye,p=new z(0,1,0);t.cabins.forEach((y,M)=>{d.compose(new z(y.x,y.y+.6,y.z),f.setFromAxisAngle(p,y.rot),new z(y.s,y.s,y.s)),h.setMatrixAt(M,d),u.setMatrixAt(M,d)}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1,i.add(h,u);let x=pe([Zr(new ie(.045,.05,1.5,5).translate(0,.75,0),14172698),Zr(new ie(.055,.055,.2,5).translate(0,1.25,0),16777215)]),m=[];for(let y of t.roads)for(let M=4;M<y.n-4;M+=9)for(let _ of[-1,1]){let E=y.a[(M+1)*2]-y.a[M*2],S=y.a[(M+1)*2+1]-y.a[M*2+1],T=Math.hypot(E,S),A=y.a[M*2]+S/T*7.4*_,w=y.a[M*2+1]-E/T*7.4*_;t.roadAt(A,w).d<7||m.push([A,y.h[M]-.25,w])}let g=new Me(x,l,m.length);m.forEach((y,M)=>g.setMatrixAt(M,d.makeTranslation(...y))),g.frustumCulled=!1,g.castShadow=!1,i.add(g)}var ql=class{constructor(t,e,n,s){this.night={value:0},this.tick=0,this.lit=[];let r=new Gt,a=new ye,o=new z,l=new z,c=e.boxes,h=new ne(1,1,1).translate(0,.5,0),u=new Float32Array(c.length*3),d=new Float32Array(c.length),f=this.night,p=Pe(new ce({color:16777215}),M=>{M.uniforms.uNight=f,M.vertexShader=`attribute vec3 iS; attribute float iK; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vL = position * iS; vNl = normal; vK = iK; vSz = iS; vWp = ( modelMatrix * instanceMatrix * vec4( position, 1. ) ).xyz;`),M.fragmentShader=`uniform float uNight; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz; float gR, gM; vec3 gE, gN;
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
`+M.fragmentShader.replace("#include <map_fragment>",`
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
          }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor = gM;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += gE;")},"facade"),x=this.buildings=new Me(h,p,c.length);c.forEach((M,_)=>{o.set(M.x1-M.x0,M.h,M.z1-M.z0),l.set((M.x0+M.x1)/2,M.y,(M.z0+M.z1)/2),x.setMatrixAt(_,r.compose(l,a,o)),o.toArray(u,_*3),d[_]=M.seed}),h.setAttribute("iS",new Ci(u,3)),h.setAttribute("iK",new Ci(d,1)),x.castShadow=x.receiveShadow=!0,x.computeBoundingSphere(),t.add(x);let m=[],g=new Ut;for(let M of c){if(!M.solid||M.h<7)continue;let _=M.x1-M.x0,E=M.z1-M.z0,S=(M.x0+M.x1)/2,T=(M.z0+M.z1)/2,A=M.seed*7.13%1,w=A<.25||A>.72&&A<.88,b=A>.5&&A<.72,R=w?10195588:b?2896440:10591380,L=M.y+M.h,k=b?.12:.42;m.push([S,M.y+4.02,T,_+.5,.26,E+.5,R],[S,L-.78,T,_+k*2,.5,E+k*2,R],[S,L-.3,T,_+k,.2,E+k,R]);for(let N of[-1,1])m.push([S,L,T+N*(E/2-.12),_,.75,.24,R],[S+N*(_/2-.12),L,T,.24,.75,E,R],[S,L+.75,T+N*(E/2-.12),_+.1,.1,.36,15134196],[S+N*(_/2-.12),L+.75,T,.36,.1,E+.1,15134196]);if(w)for(let N of[-1,1])for(let V of[-1,1])m.push([S+N*(_/2-.2),M.y+4.2,T+V*(E/2-.2),.6,M.h-5,.6,R]);m.push([M.x0+3.4,L,M.z0+3,2.6,2.5,3.2,R],[M.x0+3.4,L+2.5,M.z0+3,2.9,.16,3.5,15134196])}let y=new Me(new ne(1,1,1).translate(0,.5,0),Pe(new ce({color:16777215,roughness:.85}),null,"std"),m.length);m.forEach((M,_)=>{y.setMatrixAt(_,r.compose(l.set(M[0],M[1],M[2]),a,o.set(M[3],M[4],M[5]))),y.setColorAt(_,g.set(M[6]))}),y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),t.add(y),this.ground(t,s||n),this.lamps(t,e,n),this.wheel(t),this.ramps(t,e),this.tunnel(t,e)}ground(t,e){let s=Pt.pitch,r=document.createElement("canvas");r.width=r.height=1024;let a=r.getContext("2d"),o=tn(8),l=1024/s,c=Pt.street*l,h=3*l;a.fillStyle="#c3cad2",a.fillRect(0,0,1024,1024);for(let E=0;E<900;E++)a.fillStyle=`rgba(${150+o()*90},${158+o()*88},${168+o()*84},.25)`,a.beginPath(),a.ellipse(o()*1024,o()*1024,4+o()*26,4+o()*18,o()*3,0,7),a.fill();let u=(E,S)=>{a.fillStyle=S,a.fillRect(0,0,E,1024),a.fillRect(1024-E,0,E,1024),a.fillRect(0,0,1024,E),a.fillRect(0,1024-E,1024,E)};u(c+h,"#7f858b"),a.strokeStyle="rgba(60,64,70,.5)",a.lineWidth=1;for(let E=0;E<1024;E+=l*1.5)a.beginPath(),a.moveTo(E,0),a.lineTo(E,c+h),a.moveTo(E,1024),a.lineTo(E,1024-c-h),a.moveTo(0,E),a.lineTo(c+h,E),a.moveTo(1024,E),a.lineTo(1024-c-h,E),a.stroke();u(c+4,"#d9dfe6"),u(c-3,"#34373c");for(let E=0;E<5200;E++){let S=o()*1024,T=o()*(c-4),A=o()<.5?T:1024-T,w=o();a.fillStyle=`rgba(${w>.8?"200,210,220":"20,22,26"},${.05+o()*.12})`;let b=1+o()*9;o()<.5?a.fillRect(S,A,b*3,b*.7):a.fillRect(A,S,b*.7,b*3)}a.fillStyle="#d8d4c4";for(let E=c*1.9;E<1024-c*1.9;E+=l*6)for(let S of[0,1022])a.fillRect(E,S,l*3,2),a.fillRect(S,E,2,l*3);for(let E=-c+l;E<c-l;E+=l*1.3)for(let S of[c+6,1024-c-6-l*2.6]){let T=(E+1024)%1024;a.fillRect(T,S,l*.65,l*2.6),a.fillRect(S,T,l*2.6,l*.65)}let d=new vn(r);d.wrapS=d.wrapT=xn,d.anisotropy=8,d.colorSpace=Ae;let f=e.asphalt||e.road,p=f.normalMap.clone();p.wrapS=p.wrapT=xn,p.repeat.set(18,18),p.needsUpdate=!0;let x=Pt.x1-Pt.x0,m=Pt.z1-Pt.z0,g=new Ie(x,m,12,10).rotateX(-Math.PI/2).translate((Pt.x0+Pt.x1)/2,Pt.h,(Pt.z0+Pt.z1)/2),y=g.attributes.uv,M=g.attributes.position;for(let E=0;E<y.count;E++)y.setXY(E,(M.getX(E)-Pt.gx)/s,(M.getZ(E)-Pt.gz)/s);let _=new Xt(g,Pe(new ce({map:d,normalMap:p,roughness:.72,normalScale:new gt(.7,.7)}),null,"std"));_.receiveShadow=!0,t.add(_)}lamps(t,e,n){let s=pe([new ie(.07,.11,7,6).translate(0,3.5,0),new ne(.09,.09,2.2).translate(0,7,1),new ne(.34,.1,.8).translate(0,7,2.1)].map(p=>p.toNonIndexed())),r=e.lamps,a=r.length,o=new Gt,l=new z,c=new Me(s,Pe(new ce({color:2303788,roughness:.5,metalness:.5}),null,"std"),a),h=new xe({color:16777215}),u=new Me(new ne(.28,.05,.7).translate(0,6.93,2.1),h,a),d=new xe({map:n.puff,color:16753229,transparent:!0,blending:ws,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),f=new Me(new Ie(17,17).rotateX(-Math.PI/2).translate(0,.05,2.6),d,a);r.forEach((p,x)=>{o.makeRotationY(p.rot).setPosition(l.set(p.x,Pt.h,p.z)),c.setMatrixAt(x,o),u.setMatrixAt(x,o),f.setMatrixAt(x,o)}),c.castShadow=!0;for(let p of[c,u,f])p.computeBoundingSphere(),t.add(p);this.pools=f,this.poles=c,this.heads=u,this.lit.push([h,[7,4,1.7],[.7,.7,.68]]),this.poolMat=d,f.renderOrder=53}wheel(t){let n=this.fw=new ze,s=Pe(new ce({color:15265007,roughness:.4,metalness:.3}),null,"std"),r=[],a=21;for(let p of[-1.3,1.3]){r.push(new Ke(17,.16,6,56).translate(0,0,p),new Ke(17*.62,.1,5,40).translate(0,0,p));for(let x=0;x<16;x++)r.push(new ne(.1,17,.1).translate(0,17/2,p).rotateZ(x/16*Math.PI*2))}let o=new Xt(pe(r.map(p=>p.toNonIndexed())),s);o.castShadow=!0,n.add(o);let l=new xe({color:16777215}),c=new Me(new Nn(.2,6,5),l,64),h=new Gt,u=new Ut;for(let p=0;p<64;p++){let x=p/64*Math.PI*2;c.setMatrixAt(p,h.makeTranslation(Math.cos(x)*17,Math.sin(x)*17,p%2?1.5:-1.5)),c.setColorAt(p,u.setHSL(p%8/8,1,.5))}n.add(c),this.lit.push([l,[6,6,6],[1,1,1]]),n.position.set(Pt.park.x,Pt.h+a,Pt.park.z),t.add(n),this.cabins=new Me(new ie(1.1,.9,1.9,8),Pe(new ce({color:16777215,roughness:.35}),null,"std"),16);for(let p=0;p<16;p++)this.cabins.setColorAt(p,u.setHex([14039570,15249946,1855400,2059082][p%4]));this.cabins.castShadow=!0,this.cabins.frustumCulled=!1,t.add(this.cabins),this.R=17;let d=[];for(let p of[-2.2,2.2])for(let x of[-1,1])d.push(new ie(.28,.36,a*1.07,8).translate(0,-a*.535,0).rotateZ(x*.36).translate(0,0,p));d.push(new ie(.6,.6,5.4,12).rotateX(Math.PI/2));let f=new Xt(pe(d.map(p=>p.toNonIndexed())),s);f.position.copy(n.position),f.castShadow=!0,t.add(f)}ramps(t,e){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.fillStyle="#eef2f6",s.fillRect(0,0,256,256),s.fillStyle="#ff5a1f";for(let o=-1;o<4;o++){let l=o*86;s.beginPath(),s.moveTo(0,l+70),s.lineTo(128,l),s.lineTo(256,l+70),s.lineTo(256,l+110),s.lineTo(128,l+40),s.lineTo(0,l+110),s.fill()}let r=new vn(n);r.colorSpace=Ae;let a=Pe(new ce({map:r,roughness:.6,side:de}),null,"std");for(let o of e.ramps){let l=o.w/2,c=o.L/2,h=o.h,u=[-l,0,-c,l,0,-c,-l,h,c,l,h,c,-l,-1,c,l,-1,c,-l,-1,-c,l,-1,-c],d=[],f=[];((...g)=>g.forEach(([y,M,_])=>{d.push(u[y*3],u[y*3+1],u[y*3+2]),f.push(M,_)}))([0,0,0],[2,0,1],[1,1,0],[1,1,0],[2,0,1],[3,1,1],[2,0,.1],[4,0,0],[3,1,.1],[3,1,.1],[4,0,0],[5,1,0],[0,0,0],[6,0,0],[2,0,.1],[2,0,.1],[6,0,0],[4,0,0],[1,0,0],[3,0,.1],[7,0,0],[7,0,0],[3,0,.1],[5,0,0]);let x=new se;x.setAttribute("position",new Yt(d,3)),x.setAttribute("uv",new Yt(f,2)),x.computeVertexNormals();let m=new Xt(x,a);m.position.set(o.x,o.y,o.z),m.rotation.y=o.yaw,m.castShadow=m.receiveShadow=!0,t.add(m)}}tunnel(t,e){let n=e.tunnel,s=e.roads[0],r=[],a=[],o=[],l=14,c=(M,_,E)=>{let S=Math.PI*(_/l);return[Math.cos(S)*M,Math.max(-.6,Math.sin(S)*M*.86-.3)]},h=n.b-n.a,u=(M,_)=>{let E=r.length/3;for(let S=0;S<=h;S++){let T=n.a+S,A=s.a[(T+1)*2]-s.a[(T-1)*2],w=s.a[(T+1)*2+1]-s.a[(T-1)*2+1],b=Math.hypot(A,w);for(let R=0;R<=l;R++){let[L,k]=c(M,R);r.push(s.a[T*2]+w/b*L,s.h[T]+k,s.a[T*2+1]-A/b*L);let N=k/M;o.push(..._?[.1,.105,.11]:N>.38?[.88,.92,.97]:[.36,.36,.37])}}for(let S=0;S<h;S++)for(let T=0;T<l;T++){let A=E+S*(l+1)+T;a.push(A,A+1,A+l+1,A+1,A+l+2,A+l+1)}return E},d=u(8,!0),f=u(9.3,!1);for(let M of[0,h])for(let _=0;_<l;_++){let E=d+M*(l+1)+_,S=f+M*(l+1)+_;a.push(E,S,E+1,E+1,S,S+1)}let p=new se;p.setAttribute("position",new Yt(r,3)),p.setAttribute("color",new Yt(o,3)),p.setIndex(a),p.computeVertexNormals();let x=new Xt(p,Pe(new ce({vertexColors:!0,roughness:.9,side:de}),null,"std"));x.castShadow=x.receiveShadow=!0,t.add(x);let m=new Me(new ne(.35,.08,1.8),new xe({color:new Ut(7,4.4,2)}),h*2),g=new Gt,y=0;for(let M=1;M<h;M+=2)for(let _ of[-1,1]){let E=n.a+M,S=s.a[(E+1)*2]-s.a[E*2],T=s.a[(E+1)*2+1]-s.a[E*2+1],A=Math.hypot(S,T);g.makeRotationY(Math.atan2(S,T)).setPosition(s.a[E*2]+T/A*4.2*_,s.h[E]+5.35,s.a[E*2+1]-S/A*4.2*_),m.setMatrixAt(y++,g)}m.count=y,m.computeBoundingSphere(),t.add(m)}setNight(t){this.night.value=t;for(let[e,n,s]of this.lit)e.color.setRGB(...t>0?n.map(r=>r*Math.max(.4,t)):s);this.pools.visible=t>0,this.poolMat.opacity=.42*t}update(t){let e=t*.12,n=new Gt,s=this.fw.position;if(this.fw.rotation.z=e,!(this.tick++%2)){for(let r=0;r<16;r++){let a=e+r/16*Math.PI*2;this.cabins.setMatrixAt(r,n.makeTranslation(s.x+Math.cos(a)*this.R,s.y+Math.sin(a)*this.R-1.3,s.z))}this.cabins.instanceMatrix.needsUpdate=!0}}};var Ds=9.81,Yl=i=>Math.atan2(Math.sin(i),Math.cos(i)),Kr={lo:9,look:.2,w:2,ice:.9,yaw:.05,d:1.9},Zu=260,bn={world:null,race:null,player:null,cars:[],cops:[],eye:{x:0,z:0},t:0},sr={easy:{name:"Easy",skill:.9,power:.9,band:[.84,1.04]},normal:{name:"Normal",skill:1,power:1,band:[.88,1.08]},hard:{name:"Hard",skill:1.07,power:1.08,band:[.95,1.1]}},Pp=(i,t=1)=>({...i,power:rt(1,.38/(Ui(i).hp/i.mass),.6)*t,grip:1.16,ice:1.3,awd:.4,drift:.8}),Ku=1.5,Ju=(i,t,e)=>{let n=(Math.floor(e/Ku)+i*3)%8;return t?n<3?2:n<4?1:0:n<4?0:n<7?2:1};function AM(i,t){let e=t<0?"stopsB":"stopsF";if(i[e])return i[e];let n=[];for(let s=0;s<=Pt.nx;s++)for(let r=0;r<=Pt.nz;r++){let a=Pt.gx+s*Pt.pitch,o=Pt.gz+r*Pt.pitch,l=!1;for(let c=0,h=t>0?0:i.n-1;c<i.n+6;c++,h+=t){let u=i.i(h),d=i.p[u*2]-a,f=i.p[u*2+1]-o,p=Math.abs(d)<13&&Math.abs(f)<13;if(p&&!l&&c){let x=i.yaw[u],m=Math.abs(Math.sin(x))<.7;n.push({s:u*i.step,k:s*(Pt.nz+1)+r,across:m})}l=p}}return i[e]=n.sort((s,r)=>s.s-r.s).filter((s,r,a)=>!r||s.s-a[r-1].s>1)}function RM(i,t){if(i.shape)return i.shape;let e=i.n,n={},s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e);for(let o=0;o<e;o++)s[o]=t.ground(i.p[o*2],i.p[o*2+1],n).h;for(let o=0;o<e;o++){let l=s[i.i(o-2)],c=s[i.i(o+2)],h=i.step*2;r[o]=(c-l)/(2*h),a[o]=(l+c-2*s[o])/(h*h)}return i.shape={grade:r,kv:a}}function Lp(i,t,e){let n="room"+e;if(i[n])return i[n];let s=i.n,r=new Float32Array(s).fill(-e),a=new Float32Array(s).fill(e),o=[];if(t.near)for(let l=0;l<s;l++){let c=i.p[l*2],h=i.p[l*2+1],u=Math.cos(i.yaw[l]),d=Math.sin(i.yaw[l]),f=t.near(c,h,9,o);for(let p=0;p<f;p++){let x=o[p];if(x.type===11||x.type===14)continue;let m=x.x,g=x.z,y=x.r||0;if(x.type===8)m=G(c,x.x-x.hw,x.x+x.hw),g=G(h,x.z-x.hl,x.z+x.hl),y=0;else if(x.type===10){let _=G((c-x.x)*-x.nz+(h-x.z)*x.nx,-x.h,x.h);m=x.x-x.nz*_,g=x.z+x.nx*_,y=x.t}let M=(m-c)*u-(g-h)*d;Math.abs((m-c)*d+(g-h)*u)>5||(M>.5?a[l]=Math.min(a[l],Math.max(.3,M-y-1.6)):M<-.5&&(r[l]=Math.max(r[l],Math.min(-.3,M+y+1.6))))}}return i[n]={lo:r,hi:a}}function CM(i,t,e){if(i.line&&i.line.wide===t)return i.line;let n=i.n,{lo:s,hi:r}=Lp(i,e,6),a=new Float32Array(n),o=u=>i.p[u*2]+Math.cos(i.yaw[u])*a[u],l=u=>i.p[u*2+1]-Math.sin(i.yaw[u])*a[u];for(let u of[16,8,4,2,1]){for(let d=0;d<60;d++)for(let f=0;f<n;f+=u){if(!i.closed&&(f<2*u||f>n-1-2*u))continue;let p=i.i(f-u),x=i.i(f+u),m=i.i(f-2*u),g=i.i(f+2*u),y=(4*(o(p)+o(x))-o(m)-o(g))/6-i.p[f*2],M=(4*(l(p)+l(x))-l(m)-l(g))/6-i.p[f*2+1];a[f]=G(y*Math.cos(i.yaw[f])-M*Math.sin(i.yaw[f]),Math.max(-t,Math.min(0,s[f]+.4)),Math.min(t,Math.max(0,r[f]-.4)))}if(u>1){for(let d=0;d<n;d++)if(d%u){let f=d-d%u,p=f+u<n?f+u:i.closed?0:f,x=d%u/u;a[d]=rt(a[f],a[p],x)}}}let c=new Float32Array(n),h=new Float32Array(n);for(let u=0;u<n;u++){let d=i.i(u-1),f=i.i(u+1);c[u]=(a[f]-a[d])/(2*i.step);let p=i.i(u-3),x=i.i(u+3);h[u]=Yl(Math.atan2(o(x)-o(u),l(x)-l(u))-Math.atan2(o(u)-o(p),l(u)-l(p)))/(3*i.step)}if(!i.closed)for(let u=0;u<3;u++)h[u]=h[3],h[n-1-u]=h[n-4];return i.line={wide:t,off:a,slope:c,curv:h}}function Cp(i,t,e,n,s=1,r=null,a=0){let o=i.n,{grade:l,kv:c}=RM(i,t),h=new Float32Array(o),u=new Float32Array(o);for(let d=0;d<o;d++){let f=i.curv[d];u[d]=Math.abs(r?r.curv[d]:f/Math.max(.3,1-f*a*s));let p=u[d]-e*c[d],x=p>1e-5?e*Ds/p:1e6;c[d]<0&&(x=Math.min(x,.6*Ds/-c[d])),h[d]=Math.min(n,Math.sqrt(x))}for(let d=0;d<2;d++)for(let f=0;f<o;f++){let p=s>0?o-1-f:f,x=i.i(p+s),m=h[x]*h[x],g=e*Math.max(0,Ds+m*c[x]),y=m*u[x],M=Math.max(.6,.7*Math.sqrt(Math.max(0,g*g-y*y))+Ds*l[x]*s);h[p]=Math.min(h[p],Math.sqrt(m+2*M*i.step))}return h}var Qa=40,_n=new Float64Array(Qa),mn=new Float64Array(Qa),ls=new Float64Array(Qa),ja=new Float64Array(Qa),Ip=[],IM={},yi=0,$l=class{constructor(t,e,n,s,r,{dir:a=1,race:o=!1,top:l=82,world:c=bn.world,power:h=1,wide:u=3.2,limit:d=4.4,band:f=sr.normal.band}={}){Object.assign(this,{spec:t,path:e,s:n,lat:s,base:s,dir:a,race:o,world:c,limit:d,band:f,mu:r,o:{},q:{},done:0,n:0,side:0,sideT:0,wait:0,stuck:0,rev:0,far:!1,fv:0,brk:!1,want:0,resets:0,block:0,red:!1,move:0,lost:0,need:0,back:!1,lit:!1,foot:1,busy:0}),this.ctl={throttle:0,brake:0,steer:0,hand:!0},this.ph=new zi(Pp(t,h),c),this.rl=o?CM(e,u,c):null,this.room=Lp(e,c,d);let p=Math.min(t.top*.9,l);this.prof=Cp(e,c,r,p,a,this.rl,s),this.cap=o?Cp(e,c,r*1.08,p*1.05,a,this.rl):this.prof,this.stops=o?null:AM(e,a),this.shift=this.rl?s-this.rl.off[e.i(Math.round(n/e.step))]:s,this.put(0),this.resets=0}get x(){return this.ph.x}get z(){return this.ph.z}get y(){return this.ph.y}get yaw(){return this.ph.yaw}get v(){return this.far?this.fv:this.ph.speed}line(t,e,n){let s=this.path,r=this.rl;s.closed||(t=G(t,0,s.len-1)),s.at(t,n),this.dir<0&&(n.yaw+=Math.PI,n.curv=-n.curv);let a=e,o=0;if(r){let l=t/s.step,c=Math.floor(l),h=l-c,u=s.i(c),d=s.i(c+1);a+=rt(r.off[u],r.off[d],h),o=rt(r.slope[u],r.slope[d],h),n.curv=r.curv[u]}return n.x+=Math.cos(n.yaw)*a,n.z-=Math.sin(n.yaw)*a,n.lat=a,n.yaw+=Math.atan(o),n}put(t){let e=this.line(this.s,this.shift,this.o),n=this.ph;n.reset(e.x,e.z,e.yaw),n.vx=Math.sin(e.yaw)*t,n.vz=Math.cos(e.yaw)*t,n.speed=n.vF=t,this.lat=e.lat,this.stuck=this.rev=this.wait=this.lost=0,this.back=!1,this.move=0,this.resets++,this.idx=Math.round(this.s/this.path.step)}step(t,e){let n=Math.hypot(this.x-bn.eye.x,this.z-bn.eye.z);if((this.far?n<Zu:n>Zu+40)&&(this.far=!this.far,this.far?this.fv=this.ph.speed:(this.put(this.fv),this.resets--)),this.n--<=0&&(this.n=3,this.think(t*4,e)),this.far){let s=this.want;this.fv+=G(s-this.fv,-7*t,G(this.ph.d.pull(this.fv)-this.ph.d.drag(this.fv),0,this.race?7:2)*t),this.s+=this.fv*t*this.dir,!bn.race&&this.path.closed&&(this.s=(this.s+this.path.len)%this.path.len);return}this.ph.step(t,this.ctl)}note(t,e,n,s,r,a){let o=this.ph,l=t-o.x,c=e-o.z;if(yi>=Qa||l*l+c*c>r*r)return;let h=this.path.at(this.s,IM),u=h.yaw+(this.dir<0?Math.PI:0),d=(t-h.x)*Math.sin(u)+(e-h.z)*Math.cos(u),f=d;for(let x=0;x<2&&Math.abs(d)>1;x++){let m=this.s+f*this.dir;this.path.at(this.path.closed?m:G(m,0,this.path.len-1),h),u=h.yaw+(this.dir<0?Math.PI:0),d=(t-h.x)*Math.sin(u)+(e-h.z)*Math.cos(u),f+=d}let p=(t-h.x)*Math.cos(u)-(e-h.z)*Math.sin(u);Math.abs(p)>this.limit+2.4||(_n[yi]=f,mn[yi]=p,ja[yi]=1.3*Math.abs(Math.sin(a-u)),ls[yi++]=n*Math.sin(u)+s*Math.cos(u))}free(t,e,n){for(let s=0;s<=e;s+=8){let r=this.path.i(Math.round((this.s+s*this.dir)/this.path.step));if(t>(this.dir>0?this.room.hi[r]:-this.room.lo[r])+.05||t<(this.dir>0?this.room.lo[r]:-this.room.hi[r])-.05)return!1}for(let s=0;s<yi;s++)if(Math.abs(mn[s]-t)<2.2+ja[s]&&(Math.abs(_n[s])<5||_n[s]>0&&Math.abs(_n[s]-e)<9&&ls[s]<n-1||!this.race&&ls[s]<-1&&_n[s]>0&&_n[s]<25+(n-ls[s])*5))return!1;return!0}think(t,e){let n=this.path,s=this.ph,r=this.ctl,a=this.v,o=bn.race,l=this.race,c=this.dir,h=0;if(this.far){let w=this.line(this.s,this.shift,this.o);s.x=w.x,s.z=w.z,s.yaw=w.yaw,s.vx=Math.sin(w.yaw)*a,s.vz=Math.cos(w.yaw)*a,s.y=0}else{let w=this.idx,b=1e9;for(let N=-6;N<=14;N++){let V=this.idx+N*c,O=n.i(V),$=Math.hypot(n.p[O*2]-s.x,n.p[O*2+1]-s.z);$<b&&(b=$,w=V)}h=b;let R=n.i(w),L=n.yaw[R],k=(s.x-n.p[R*2])*Math.sin(L)+(s.z-n.p[R*2+1])*Math.cos(L);if(this.idx=w,this.s=(n.closed?w:G(w,0,n.n-1))*n.step+G(k,-n.step,n.step),!o&&n.closed){let N=n.len;(this.s<0||this.s>=N)&&(this.s=(this.s%N+N)%N,this.idx=Math.round(this.s/n.step))}}let u=n.i(Math.round((this.s+c*(3+a*.16))/n.step)),d=e?Math.min(this.prof[u],this.prof[n.i(Math.round(this.s/n.step))]):0,f=this.need>0;this.need=0,this.held=f,o&&l&&(d=Math.min(d*G(1+(o.dist-this.s)/900,this.band[0],this.band[1]),this.cap[u]),this.done&&(d*=.45),!n.closed&&this.s>n.len-26-a*1.6&&(d=0)),this.red=!1,this.stops&&e&&(d=this.lights(d,a));let p=14+a*(l?2:3.4);yi=0;let x=bn.player;x&&this.note(x.x,x.z,x.vx,x.vz,p,x.yaw);for(let w of bn.cars)w!==this&&this.note(w.ph.x,w.ph.z,w.ph.vx,w.ph.vz,p,w.ph.yaw);for(let w of bn.cops)this.note(w.v.x,w.v.z,w.v.vx,w.v.vz,p,w.v.yaw);if(this.world.slabs&&!this.far)for(let w of this.world.slabs)this.note(w.x,w.z,w.vx,w.vz,p,w.yaw);let m=this.line(this.s,0,this.o),g=this.far?m.lat+this.shift:(s.x-m.x)*Math.cos(m.yaw)-(s.z-m.z)*Math.sin(m.yaw)+m.lat,y=l?m.lat+this.base*(this.s<260&&o?.7:.25):this.base;if(this.sideT-=t,this.busy=0,this.rl)for(let w=0;w<=1.2;w+=.3)this.busy=Math.max(this.busy,a*a*Math.abs(this.rl.curv[n.i(this.idx+Math.round(c*a*w/n.step))])/(this.mu*Ds));let M=G(y,-this.limit,this.limit),_=-1;for(let w=0;w<yi;w++)if(_n[w]>0&&Math.abs(mn[w]-M)<2.5+ja[w]&&ls[w]<Math.max(a,d)-.5&&(_<0||_n[w]<_n[_])){let b=Math.max(.1,a-ls[w]);(_n[w]<(l?11:20)||_n[w]-5<b*(l?2.6:3.2)+(l?0:6+a*1.1))&&(_=w)}if(this.block=0,(_<0||!this.side)&&(this.back=!1),_>=0){let w=_n[_],b=mn[_],R=2.7+ja[_],L=Math.max(0,ls[_]);this.block=w;let k=l&&(this.busy<.45||L<a-5);if(l||(this.wait=L<1.2&&!this.red&&(a<3||!this.lit)?this.wait+t:Math.max(0,this.wait-t*.3),k=this.side!==0||this.wait>(this.lit?3.5:1)&&!this.red),k){let N=b+R,V=b-R,O=this.free(N,w,Math.max(a,6)),$=this.free(V,w,Math.max(a,6));(this.side>0?!O:!(this.side<0)||!$)&&(this.sideT<=0||!this.side||(this.side>0?!O:!$))&&(this.side=O&&$?Math.abs(N-g)<Math.abs(V-g)?1:-1:O?1:$?-1:0,this.sideT=1.4),this.side&&(M=G(b+this.side*R,-this.limit,this.limit))}if(!this.side||Math.abs(g-b)<R-.7){let N=w-s.hl-2.4-(l?.6+L*.1:3+L*1),V=w-s.hl-3.4-Math.max(0,R-.5-Math.abs(g-b))*2.4;this.side&&!l&&(a<1.2&&V<-.4&&(this.back=!0),V>.8&&(this.back=!1)),d=Math.min(d,this.side&&!l?Math.max(2,L)+Math.sqrt(3*Math.max(0,V)):Math.sqrt(L*L+2*(l?5:2.6)*Math.max(0,N))*(N<0?.85:1)+(N<0?0:.3)),!this.side&&N<=0&&L<.5&&(d=0),!l&&!(this.side&&a<9)&&this.brakeFor(a,L,N)}}else if(this.wait=Math.max(0,this.wait-t),this.sideT<=0||!l){let w=!0;if(!l&&this.side)for(let b=0;b<yi;b++)_n[b]>-8&&_n[b]<9&&Math.abs(mn[b]-y)<2.2&&(w=!1);w?this.side=0:M=this.lat}else this.side&&(M=this.lat);!l&&this.side&&(d=Math.min(d,8));for(let w=0;w<yi;w++)if(_n[w]>0&&_n[w]<5+(a-ls[w])*1.5&&ls[w]<a-3&&Math.abs(g-mn[w])>1){let b=2.5+ja[w];g>mn[w]&&M<mn[w]+b?M=Math.min(this.limit,mn[w]+b):g<mn[w]&&M>mn[w]-b&&(M=Math.max(-this.limit,mn[w]-b))}for(let w=0;w<yi;w++)Math.abs(_n[w])<5.4&&(mn[w]>g+1&&M>mn[w]-2.5?M=Math.max(-this.limit,mn[w]-2.5):mn[w]<g-1&&M<mn[w]+2.5&&(M=Math.min(this.limit,mn[w]+2.5)));{let w=n.i(Math.round((this.s+c*(4+a*.7))/n.step)),b=this.room.lo[w],R=this.room.hi[w];M=c>0?G(M,b,R):G(M,-R,-b)}let E=Math.min(3,.1+a*(l||a>8?.3:.45)),S=this.ph.surf===2?1.6:4,T=M-m.lat-this.shift,A=Math.sign(T)*Math.min(E,Math.sqrt(1.4*S*Math.abs(T)),Math.abs(T)/t);this.move+=G(A-this.move,-S*t,S*t);{let w=this.rl?this.rl.slope[n.i(this.idx)]*a*c:0,b=Math.max(this.limit,Math.abs(m.lat));this.move=G(this.move,-Math.sqrt(1.4*S*Math.max(0,b+this.lat))-w,Math.sqrt(1.4*S*Math.max(0,b-this.lat))-w)}this.shift+=this.move*t,this.lat=m.lat+this.shift,this.want=d,!this.far&&this.drive(t,e,d,h,m,g)}brakeFor(t,e,n){if(t>e){let s=(t*t-e*e)/(2*Math.max(.25,n));s>(this.held?.7:1.4)&&(this.need=Math.max(this.need,Math.min(s,9)))}}lights(t,e){let n=1e9,s=null,r=this.path.len;for(let l of this.stops){let c=(l.s-this.s)*this.dir;this.path.closed&&(c=(c%r+r)%r),c<n&&(n=c,s=l)}if(this.lit=!!s&&n<45,!s||n>70)return t;let a=Ju(s.k,s.across,bn.t);if(a===2||a===1&&n<e*e/7)return t;this.red=!0;let o=Math.max(0,n-1);return o<.4&&e<1.5?this.need=3:this.brakeFor(e,0,o),o<.4?0:Math.min(t,Math.sqrt(2*2.2*o))}drive(t,e,n,s,r,a){let o=this.ph,l=this.ctl,c=o.speed,h=o.surf===2,u=c>4&&o.vF>0,d=Math.abs(a)-this.limit-1.4,f=this.line(this.s+this.dir*G(1.5+c*(h?.3:.2),2,16),this.shift,this.q),p=u?Math.atan2(o.vx,o.vz):o.yaw,x=Yl(f.yaw-o.yaw),m=u?Math.atan2(o.vS,o.vF):0,g=rt(.62,.1,Math.pow(G(c/62),.62))*(h?1.25:1),y=Math.atan(this.spec.wb*f.curv)+Yl(f.yaw-p)*(h?1.1:.9)+G(Math.atan((this.lat-a)*(h?1.1:1.5)/(c+5)),-.5,.5),M=(h?.48:o.surf===1?.8:1.15)*Ds,_=0;if(u){let A=this.line(this.s+this.dir*c*Kr.look,this.shift,this.q),w=h?Kr.ice:Kr.w,b=c*Math.sin(p-r.yaw)-this.move,R=c*c*A.curv/Math.max(.5,1-A.curv*(a-r.lat))-w*w*G(a-this.lat,-3,3)-Kr.d*w*G(b,-4,4),L=Math.atan2(o.vS+o.r*o.a,o.vF),k=L+xp(G(R/M,-.93,.93))-(o.r-c*A.curv)*(h?.03:Kr.yaw),N=G((c-Kr.lo)/10),V=G(y-(o.r-c*f.curv)*.12,L-.17,L+.17);y=rt(V,k,N),_=Math.min(1,Math.max(Math.abs(R)*N,c*Math.abs(o.r))/M)}Math.abs(x)>.6&&(n=Math.min(n,11));{let A=Math.abs(this.lat-a);A>1&&(n*=G(1.06-A*.06,.8,1))}if(d>0&&(n=Math.min(n,Math.max(9,24-d*1.5))),d>0&&this.world.near){let A=Math.sin(o.yaw),w=Math.cos(o.yaw),b=this.world.near(o.x+A*7,o.z+w*7,8,Ip);for(let R=0;R<b;R++){let L=Ip[R];if(L.type===8||L.type>9)continue;let k=(L.x-o.x)*A+(L.z-o.z)*w,N=(L.x-o.x)*w-(L.z-o.z)*A;k>1&&Math.abs(N)<1.7&&(y-=(N>=0?1:-1)*.35*(1-k/18),n=Math.min(n,8))}}let E=0,S=0,T=n-c;if(this.race)E=T>0?G(T*.6,.12,1):0,S=T<-1.2?G(-T*(h?.12:.22),0,h?.6:1):0;else{let A=Math.sin(o.pitch)*Ds,w=(this.need?Math.min(-this.need,T*.9):G(T*.9,-6,2))+A,b=o.d;if(n<.3&&c<1.5)S=c>.05&&o.vF>.6?.25:0;else if(w>-.4){{let R=w-A-o.ax;this.foot=G(this.foot+R*t*(R<0?2:c>3&&w>.3?.4:0),.7,1.4)}E=G((w+b.drag(c))/Math.max(1,b.pull(c))*this.foot,0,1)}else S=G(-w/(o.s.brk*Ds),0,1)}if(this.race&&u&&!o.air&&Math.abs(x)<.8&&c>7){let A=a+c*Math.sin(p-r.yaw)*.9,w=Math.abs(A)-this.limit-.6;w>0&&A*a>0&&(E*=G(1-w*.8,.1,1),w>1.6&&c>8&&(S=Math.max(S,h?.12:.25)))}if(l.hand=!e||n<.3&&c<.7,o.air?(E=Math.min(E,.25),S=0,y=G(y,-.05,.05)):u&&Math.abs(m)>.45?(E=Math.min(E,.15),S=Math.max(S,Math.abs(m)>.9?.5:0),y=m*.38+Yl(f.yaw-p)*.3):!h&&u&&_>.4?E*=Math.sqrt(Math.max(.04,1-_*_))*G(1.6-o.slip*4,.2,1):!h&&this.race&&o.slip>.14&&(E*=G(1.6-o.slip*4,.35,1)),l.steer=G((y-.62*G(m,-.6,.6))/g,-1,1),e&&n>2&&c<1.4?this.stuck+=t:c>3&&(this.stuck=0),this.lost=e&&n>2&&(c<2.5||Math.abs(x)>1.3)?this.lost+t:0,this.rev<=0&&e&&n>2&&(this.stuck>1||Math.abs(x)>1.9&&this.stuck>.25)&&(this.rev=Math.abs(x)>1?2.4:1.4,this.stuck=0),this.rev>0&&(this.rev-=t,o.vF<-1&&Math.abs(x)<.5&&(this.rev=Math.min(this.rev,.3)),o.vF>1.5?(E=0,S=.8):(E=0,S=.9),l.steer=-(Math.abs(x)>.12?Math.sign(x):Math.sign(this.lat-a)||1)*.9,l.hand=!1),this.back&&this.rev<=0&&(E=0,S=o.vF<-1.6?0:.5,l.steer=0,l.hand=!1),l.throttle=E,l.brake=S,this.brk=S>.1||!e||n<.3&&c<1,this.done&&!this.path.closed){l.steer=0,l.throttle=0,l.brake=c>.6?1:0,l.hand=!0,this.brk=!0;return}(this.lost>10||s>34)&&(this.shift=this.rl?0:this.base,this.put(4))}};var rr=15397110,ri=9147548,kn=2369581,Zl=7031346,Fn=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Ut(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i},be=(i,t,e,n,s,r,a,o=0,l=0,c=0)=>{let h=new ne(i,t,e);return l&&h.rotateX(l),c&&h.rotateZ(c),o&&h.rotateY(o),Fn(h.translate(n,s,r),a)},Mi=(i,t,e,n,s,r,a,o=10)=>Fn(new ie(i,t,e,o).translate(n,s,r),a),cs=(i,t,e,n)=>{let s=new z(...i),r=new z(...t),a=r.clone().sub(s),o=new ne(e,a.length(),e);return o.applyQuaternion(new ye().setFromUnitVectors(new z(0,1,0),a.normalize())),s.add(r).multiplyScalar(.5),Fn(o.translate(s.x,s.y,s.z),n)},Cn=i=>pe(i);function PM(){let t=[],e=r=>rt(1.7,.35,Math.min(1,r/17)),n=[[1,1],[1,-1],[-1,-1],[-1,1]],s=[0,3.4,6.6,9.4,11.9,14.2,16.2,18.2,20.2,22];for(let r=0;r<s.length-1;r++){let a=s[r],o=s[r+1],l=e(a),c=e(o);n.forEach(([h,u],d)=>{let[f,p]=n[(d+1)%4];t.push(cs([h*l,a,u*l],[h*c,o,u*c],.13,ri),cs([h*l,a,u*l],[f*c,o,p*c],.06,ri),cs([h*c,o,u*c],[f*c,o,p*c],.06,ri))})}for(let[r,a]of[[14.2,4.2],[17.2,3.4],[20.2,2.6]])for(let o of[-1,1])t.push(cs([o*.3,r+.9,0],[o*a,r,0],.09,ri),cs([o*.3,r,.3],[o*a,r,0],.09,ri),cs([o*.3,r,-.3],[o*a,r,0],.09,ri),Mi(.1,.1,.9,o*a,r-.45,0,4860960,6));return Cn(t)}var LM=[[14.2,4.2],[17.2,3.4],[20.2,2.6]].flatMap(([i,t])=>[[-t,i-.9],[t,i-.9]]);function DM(){let n=[],s=[];for(let a=0;a<3;a++){let o=n.length/3,l=a/3*6.2832;for(let c=0;c<=14;c++){let h=c/14,u=rt(.55,2.1,Math.min(1,h*7))*(1-.86*Math.max(0,h-.14)),d=rt(.5,.05,Math.pow(h,.45)),f=rt(.6,.02,Math.sqrt(h));for(let p=0;p<8;p++){let x=p/8*6.2832,m=Math.cos(x)*u*.5+u*.2,g=Math.sin(x)*d*.5,y=m*Math.cos(f)-g*Math.sin(f),M=m*Math.sin(f)+g*Math.cos(f),_=.8+h*24;n.push(y*Math.cos(l)-_*Math.sin(l),y*Math.sin(l)+_*Math.cos(l),M)}}for(let c=0;c<14;c++)for(let h=0;h<8;h++){let u=o+c*8+h,d=o+c*8+(h+1)%8;s.push(u,d,u+8,d,d+8,u+8)}}let r=new se;return r.setAttribute("position",new Yt(n,3)),r.setIndex(s),r.computeVertexNormals(),Cn([Fn(r,15659507),Fn(new Nn(1.15,16,10).scale(1,1,1.4),15001835)])}var zM=()=>Cn([Fn(new ie(1,1.9,48,18).translate(0,22,0),15133421),be(2.3,2.4,6.4,0,47,-1.4,14673128),Mi(2.02,2.05,1.6,0,1.4,0,12728862,18)]);function UM(){let i=[Mi(1.45,1.55,2.7,0,3.6,0,Zl,16),Fn(new As(1.75,1.1,16).translate(0,5.5,0),rr)];for(let e of[2.6,3.4,4.2])i.push(Fn(new Ke(1.54,.04,4,18).rotateX(Math.PI/2).translate(0,e,0),kn));let t=[[1,1],[1,-1],[-1,-1],[-1,1]];return t.forEach(([e,n],s)=>{let[r,a]=t[(s+1)%4];i.push(cs([e,0,n],[e*.95,2.3,n*.95],.14,kn),cs([e,.2,n],[r,2.1,a],.06,kn))}),Cn(i)}var NM=()=>Cn([be(1.5,1,1.1,0,.6,0,10134184),Mi(.42,.42,.08,0,1.13,0,kn,14),be(.75,.03,.09,0,1.18,0,ri),be(.75,.03,.09,0,1.18,0,ri,Math.PI/2),...[-3,-2,-1,0,1,2,3].map(i=>be(1.3,.04,.03,0,.6+i*.11,.56,kn))]),kM=()=>Cn([Mi(.05,.09,7,0,3.5,0,ri,6),...[2.2,3.6,5].map((i,t)=>be(1.7-t*.4,.05,.05,0,i+1,0,ri,t)),Fn(new Nn(.55,14,6,0,6.2832,0,1.1).rotateX(1.9).translate(0,1.7,.3),14672870)]),FM=()=>{let i=[be(2.1,.14,1.15,0,0,.57,9277588),be(2,.05,1.05,0,.09,.57,rr),be(2.1,.06,.06,0,1,1.12,kn)];for(let t of[-1,1])i.push(be(.06,.06,1.1,t*1.02,1,.57,kn));for(let t=0;t<9;t++)i.push(be(.03,.95,.03,-1+t*.25,.5,1.12,kn));return Cn(i)};function BM(){let i=[];for(let e=0;e<9;e++){let n=-2.4+(e+.5)*.5333333333333333,s=e%2?16777215:15790320;i.push(be(4.8/9,.05,1.5,n,0,.7,e%2?16777215:7368816,0,.42),be(4.8/9,.26,.03,n,-.42,1.38,s===16777215?16777215:7368816))}return Cn(i)}var OM=()=>Cn([Mi(.07,.1,5.4,0,2.7,0,kn,8),cs([0,5.2,0],[0,5.5,3.4],.09,kn),be(.34,1.02,.26,0,5.05,3.3,1382427),be(.32,.95,.24,.16,2.7,0,1382427)]),HM=()=>{let i=[];for(let t=0;t<4;t++)i.push(be(1.7,.04,.1,0,.45,-.18+t*.13,Zl));for(let t=0;t<3;t++)i.push(be(1.7,.1,.04,0,.62+t*.14,.3+t*.03,Zl));for(let t of[-1,1])i.push(be(.06,.45,.5,t*.7,.22,0,kn),be(.06,.55,.05,t*.7,.68,.36,kn));return i.push(be(1.6,.05,.4,0,.5,0,rr)),Cn(i)},VM=()=>Cn([Mi(.12,.15,.6,0,.3,0,11740956),Fn(new Nn(.13,10,6).translate(0,.62,0),11740956),Fn(new ie(.06,.06,.42,8).rotateZ(Math.PI/2).translate(0,.42,0),14209732),Mi(.12,.13,.06,0,.75,0,rr)]);function GM(){let i=[[-2.15,.62,.8],[-2.05,.92,.84],[-1.45,1,.88],[-.95,1.42,.72],[.15,1.46,.72],[.85,1.02,.87],[1.8,.9,.86],[2.15,.62,.78]],t=[],e=[],n=[.9,.9,.9],s=[.86,.9,.95],r=[.03,.04,.05],a=(h,u,d,f)=>{t.push(...h,...u,...d),e.push(...f,...f,...f)},o=(h,u,d,f,p)=>{a(h,u,d,p),a(h,d,f,p)};for(let h=0;h<i.length-1;h++){let[u,d,f]=i[h],[p,x,m]=i[h+1],g=Math.min(d,.95),y=Math.min(x,.95);o([-f,d,u],[-m,x,p],[m,x,p],[f,d,u],s);for(let M of[-1,1]){let _=(E,S,T,A,w)=>M>0?o(E,S,T,A,w):o(E,A,T,S,w);_([M*.88,.25,u],[M*.9,g,u],[M*.9,y,p],[M*.88,.25,p],n),(d>.95||x>.95)&&_([M*.9,g,u],[M*f,d,u],[M*m,x,p],[M*.9,y,p],r)}}o([-.88,.25,2.15],[.88,.25,2.15],[.78,.62,2.15],[-.78,.62,2.15],n),o([.88,.25,-2.15],[-.88,.25,-2.15],[-.8,.62,-2.15],[.8,.62,-2.15],n);let l=new se;l.setAttribute("position",new Yt(t,3)),l.setAttribute("color",new Yt(e,3)),l.computeVertexNormals();let c=[];for(let h of[1.35,-1.35])for(let u of[-1,1])c.push(Fn(new ie(.33,.33,.22,14).rotateZ(Math.PI/2).translate(u*.82,.33,h),1052947),Fn(new ie(.2,.2,.235,10).rotateZ(Math.PI/2).translate(u*.82,.33,h),10133670));return Cn([l,...c])}var WM=()=>{let i=[];for(let e=0;e<40;e++)i.push(be(1.9,.07,.3,Math.sin(e*7)*.03,.62,e*14/40,e%3?Zl:5914154));for(let e=0;e<5;e++)for(let n of[-1,1])i.push(Mi(.11,.13,2.4,n*.95,.1,e*3.3,4863012,7),Mi(.13,.13,.06,n*.95,1.33,e*3.3,rr,7));return i.push(be(.5,.05,14,-.6,.67,14/2-.2,rr)),Cn(i)};function XM(){let i=[],t=[];for(let r=0;r<=16;r++){let a=r/16,o=Math.pow(Math.sin(Math.PI*Math.min(1,.1+a*.9)),.6);for(let l=0;l<=10;l++){let c=Math.PI*(l/10);i.push(Math.cos(c)*.75*o,Math.sin(c)*.55*(.6+.4*o)+l%2*.02,(a-.5)*3.8)}}for(let r=0;r<16;r++)for(let a=0;a<10;a++){let o=r*11+a;t.push(o,o+1,o+10+1,o+1,o+10+2,o+10+1)}let s=new se;return s.setAttribute("position",new Yt(i,3)),s.setIndex(t),s.computeVertexNormals(),Cn([Fn(s,11028526),be(.08,.1,3.7,0,.56,0,15328472)])}var qM=()=>{let i=[];for(let t=0;t<12;t++)for(let e of[-1,1])i.push(be(.2,2,.06,-1.1+t*.2,1.2,e*1.1,t%2?16777215:14869218),be(.06,2,.2,e*1.2,1.2,-1.1+t*.2,t%2?16777215:14869218));for(let t of[-1,1])i.push(be(1.55,.09,2.7,t*.66,2.5,0,rr,0,0,-t*.45),be(.14,.14,3,t*.9,.09,0,kn));return i.push(Mi(.08,.08,1.2,.7,2.9,.5,kn,8),be(.75,1.6,.05,0,1.05,1.15,3811872),be(.5,.4,.05,0,1.45,1.18,16767392)),Cn(i)};function YM(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.fillStyle="#c4270f",t.fillRect(0,0,256,128),t.fillStyle="#f4f4f0";for(let n=0;n<3;n++){let s=20+n*76;t.beginPath(),t.moveTo(s,10),t.lineTo(s+30,10),t.lineTo(s+66,64),t.lineTo(s+30,118),t.lineTo(s,118),t.lineTo(s+36,64),t.fill()}let e=new vn(i);return e.colorSpace=Ae,e.anisotropy=4,e}var Kl=class{constructor(t,e,n){let s=this.mat=Xn({vertexColors:!0,roughness:.78,side:de}),r=tn(77),a=new Gt,o=new ye,l=new z(0,1,0),c=new Ut,h=0,u=(b,R,L=!0,k=s)=>{if(!R.length)return null;let N=new Me(b,k,R.length);return R.forEach((V,O)=>{N.setMatrixAt(O,a.compose(new z(V[0],V[1],V[2]),o.setFromAxisAngle(l,V[3]||0),new z().setScalar(V[4]||1))),V[5]!==void 0&&N.setColorAt(O,c.set(V[5]))}),N.castShadow=L,N.receiveShadow=!0,N.computeBoundingSphere(),t.add(N),h+=b.attributes.position.count/3*R.length,N};u(PM(),e.pylons.map(b=>[b.x,b.y,b.z,b.yaw]));let d=[];for(let b=0;b<e.pylons.length-1;b++){let R=e.pylons[b],L=e.pylons[b+1],k=Math.hypot(R.x-L.x,R.z-L.z);if(!(k>190))for(let[N,V]of LM){let O=[R.x+Math.cos(R.yaw)*N,R.y+V,R.z-Math.sin(R.yaw)*N],$=[L.x+Math.cos(L.yaw)*N,L.y+V,L.z-Math.sin(L.yaw)*N],X=O;for(let ut=1;ut<=14;ut++){let pt=ut/14,W=[rt(O[0],$[0],pt),rt(O[1],$[1],pt)-4*pt*(1-pt)*k*.028,rt(O[2],$[2],pt)];d.push(...X,...W),X=W}}}let f=new se;f.setAttribute("position",new Yt(d,3)),t.add(new ol(f,new Ra({color:1777444}))),this.turbines=e.turbines,u(zM(),this.turbines.map(b=>[b.x,b.y,b.z,b.yaw])),this.blades=new Me(DM(),s,this.turbines.length),this.blades.frustumCulled=!1,t.add(this.blades),u(WM(),e.jetties.map(b=>[b.x,0,b.z,b.yaw])),u(XM(),e.jetties.map(b=>[b.x+Math.cos(b.yaw)*2.6+Math.sin(b.yaw)*5,.02,b.z-Math.sin(b.yaw)*2.6+Math.cos(b.yaw)*5,b.yaw+.3])),u(qM(),e.huts.map((b,R)=>[b.x,0,b.z,b.yaw,1,[12075306,3104646,4156234,13081146][R%4]]));let p=new Ie(1.7,.85).translate(0,1.5,0);this.signs=[u(p,e.signs.map(b=>[b.x,b.y,b.z,b.yaw]),!1,Xn({map:YM(),roughness:.5})),u(Cn([be(1.74,.89,.04,0,1.5,-.04,5988711),be(.07,1.9,.05,-.6,.6,-.08,ri),be(.07,1.9,.05,.6,.6,-.08,ri)]),e.signs.map(b=>[b.x,b.y,b.z,b.yaw]),!1)];let x=[],m=[],g=[],y=[],M=[],_=[13121309,2845261,2774934,14129700];for(let b of e.boxes){if(!b.solid)continue;let R=b.x1-b.x0,L=b.z1-b.z0,k=b.y+b.h,N=r();N<.3?x.push([b.x1-3,k,b.z1-3,r()]):N<.55&&g.push([b.x1-1.5,k,b.z1-1.5,r()*6]);let V=1+Math.floor(r()*3);for(let pt=0;pt<V;pt++)m.push([b.x1-2,k,b.z0+2+pt*2.2,Math.PI/2]);let O=b.seed*7.13%1,$=b.seed*3.77%1,X=(b.x0+b.x1)/2,ut=(b.z0+b.z1)/2;for(let[pt,W,ft,Et,J]of[[R,L,0,0,1],[R,L,Math.PI,0,-1],[L,R,Math.PI/2,1,0],[L,R,-Math.PI/2,-1,0]]){let ct=X+Et*(R/2+6),bt=ut+J*(L/2+6);if(e.inBuilding(ct,bt,0))continue;let vt=(Ot,jt,Ht)=>[X+Et*(R/2+Ht)+(Et?0:Ot),jt,ut+J*(L/2+Ht)+(Et?Ot:0),ft];if(O<.5&&b.h>11){let Ot=Math.max(1,Math.floor(pt/(2.4+$*1.8))),jt=pt/Ot;for(let Ht=1;Ht<Math.min(7,(b.h-5.6)/3.3-.2);Ht++)for(let qt=1;qt<Ot-1;qt+=3)r()<.55*n&&y.push([...vt(-pt/2+(qt+.5)*jt,b.y+4.2+Ht*3.3+.5,0),Math.min(1,jt/2.2)])}if(b.h>7){let Ot=Math.ceil(-pt/12),jt=Math.floor(pt/12);for(let Ht=Ot;Ht<jt;Ht++)r()<.45&&M.push([...vt(Ht*6+3,b.y+3.15,0),1,_[Math.floor(r()*4)]])}}}u(UM(),x),u(NM(),m,!1),u(kM(),g,!1),u(FM(),y,!1),u(BM(),M,!1);let E=Pt.h,S=[],T=[],A=[];for(let b=0;b<=Pt.nx;b++)for(let R=0;R<=Pt.nz;R++){let L=Pt.gx+b*Pt.pitch,k=Pt.gz+R*Pt.pitch;S.push([L+8.9,E,k+9,-Math.PI/2],[L-8.9,E,k-9,Math.PI/2]),b<Pt.nx&&(T.push([L+32,E,k+9.9,0],[L+56,E,k-9.9,Math.PI]),A.push([L+14,E,k+8.7,r()*6]))}this.tl=S,this.be=T,this.hy=A,this.lights=u(OM(),S),this.benches=u(HM(),T,!1),this.hydrants=u(VM(),A,!1),this.parked=u(GM(),e.parked.map((b,R)=>[b.x,E,b.z,b.yaw,1,[9183002,2637918,3817285,10133670,3232831][R%5]]));let w=new Me(new Nn(.1,6,4),new xe({color:16777215}),S.length*6);this.bulb=w,S.forEach((b,R)=>{let L=Math.sin(b[3]),k=Math.cos(b[3]);for(let N=0;N<3;N++)w.setMatrixAt(R*3+N,a.makeTranslation(b[0]+L*3.44,E+5.36-N*.31,b[2]+k*3.44));for(let N=0;N<3;N++)w.setMatrixAt((S.length+R)*3+N,a.makeTranslation(b[0],E+3.01-N*.31,b[2]-L*.34))}),w.computeBoundingSphere(),t.add(w),this.phase=-1,this.M=a,this.tris=h,this.counts={pylons:e.pylons.length,balconies:y.length,awnings:M.length,parked:e.parked.length,huts:e.huts.length,jetties:e.jetties.length,signs:e.signs.length}}update(t){let e=new qe(0,0,0,"YXZ"),n=new ye,s=new z(1,1,1),r=new z;this.turbines.forEach((h,u)=>{this.blades.setMatrixAt(u,this.M.compose(r.set(h.x+Math.sin(h.yaw)*2.8,h.y+47,h.z+Math.cos(h.yaw)*2.8),n.setFromEuler(e.set(0,h.yaw,t*.9+u)),s))}),this.blades.instanceMatrix.needsUpdate=!0;let a=Math.floor(t/Ku)%8;if(a===this.phase)return;this.phase=a;let o=new Ut,l=[[7,.5,.3],[6,3.6,.3],[.4,6,1.8]],c=[[.12,.02,.02],[.12,.08,.02],[.02,.12,.05]];for(let h=0;h<this.bulb.count;h++){let u=h%3,d=this.bulb.count/2,f=Ju(h%d/6|0,h>=d,t);this.bulb.setColorAt(h,o.setRGB(...(f===u?l:c)[u]))}this.bulb.instanceColor.needsUpdate=!0}};var Jl=class{constructor(t,e,n,s,r){this.r=t,this.scene=e,this.U=n,this.rate=r,this.on=!0,this.face=0,this.credit=0,this.full=!0,this.rt=new Nr(s,{type:Ge,generateMipmaps:!0,minFilter:hn}),this.none=new Nr(4),this.cc=new Aa(.4,2600,this.rt),this.cc.coordinateSystem=t.coordinateSystem,this.cc.updateCoordinateSystem(),n.tDyn.value=this.rt.texture}update(t,e,n,s,r){let a=this.U;if(a.uDyn.value=this.on?1:0,!this.on){this.full=!0;return}this.credit+=this.rate;let o=this.full?6:Math.floor(this.credit);if(this.credit%=1,!o)return;this.full=!1;let l=a.uRefl.value,c=this.r.getRenderTarget(),h=s.map(d=>d.visible),u=r.map(d=>d.count);for(s.forEach(d=>{d.visible=!1}),r.forEach(d=>{d.count=Math.min(d.count,160)}),a.uRefl.value=0,a.tDyn.value=this.none.texture,a.uDyn.value=0,this.cc.position.set(t,e,n),this.cc.updateMatrixWorld(!0);o--;){let d=this.face;this.face=(d+1)%6,this.rt.texture.generateMipmaps=o===0,this.r.setRenderTarget(this.rt,d),this.r.clear(),this.r.render(this.scene,this.cc.children[d])}s.forEach((d,f)=>{d.visible=h[f]}),r.forEach((d,f)=>{d.count=u[f]}),a.uRefl.value=l,this.r.setRenderTarget(c),a.tDyn.value=this.rt.texture,a.uDyn.value=1}};var ai={dawn:{name:"Golden dawn",az:-2.2,el:.2,sun:[1,.66,.36],sunI:4.6,zen:[.13,.27,.56],hor:[.86,.6,.46],fog:[.62,.55,.58],fogD:55e-5,env:.8,exp:.95,cloud:.55,night:0,vol:1,grade:{lift:[.006,.012,.03],gamma:[1,1,.98],gain:[1.08,1,.92],sat:1.12,con:1.08}},noon:{name:"Clear noon",bright:.62,az:-.9,el:.55,sun:[1,.94,.84],sunI:4.2,zen:[.09,.24,.62],hor:[.62,.76,.92],fog:[.6,.73,.87],fogD:4e-4,env:.8,exp:.78,cloud:.42,night:0,vol:.45,grade:{lift:[0,.004,.012],gamma:[1,1,1.02],gain:[1.02,1,1],sat:1.14,con:1.1}},dusk:{name:"Crimson dusk",bright:.42,az:2.5,el:.13,sun:[1,.42,.2],sunI:4.4,zen:[.1,.13,.36],hor:[.95,.42,.32],fog:[.5,.34,.42],fogD:7e-4,env:.75,exp:1.1,cloud:.62,night:.12,vol:1.2,grade:{lift:[.012,.006,.035],gamma:[1,.98,1.02],gain:[1.08,.97,.96],sat:1.15,con:1.08}},night:{name:"Polar night",az:.8,el:.5,sun:[.55,.7,1],sunI:.75,zen:[.006,.014,.04],hor:[.03,.07,.12],fog:[.028,.055,.09],fogD:7e-4,env:1,exp:1.75,cloud:.25,night:1,vol:.5,grade:{lift:[0,.008,.022],gamma:[.98,1,1.04],gain:[.96,1,1.08],sat:1.1,con:1.06}}},$M="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",ZM=`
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
}`,jl=class{constructor(t,e){this.r=t,this.scene=e,this.rt=new nn(2048,1024,{type:Ge,depthBuffer:!1,wrapS:xn,generateMipmaps:!1}),this.rt.texture.mapping=Ea,this.pm=new Ts(t);let n=()=>({value:new z});this.mat=new Ye({vertexShader:$M,fragmentShader:ZM,depthTest:!1,uniforms:{zen:n(),hor:n(),sunC:n(),sunD:n(),fogC:n(),cloud:{value:0},night:{value:0},hdr:{value:0},hRot:{value:0},hGain:{value:1},tH:{value:null}}}),this.fs=new Xt(new Ie(2,2),this.mat),this.fs.frustumCulled=!1,this.cam=new Ai,this.dome=new Xt(new Nn(1,48,24),new Ye({side:un,depthWrite:!1,fog:!1,uniforms:{t:{value:this.rt.texture},sunD:this.mat.uniforms.sunD,sunC:this.mat.uniforms.sunC,night:this.mat.uniforms.night,time:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( viewMatrix ) * position * 100., 1. ); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 sunD, sunC; uniform float night, time;
        float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
        void main(){ vec3 n = normalize( d ); vec2 u = vec2( atan( n.z, n.x ) * .15915494 + .5, asin( n.y ) * .31830989 + .5 );
          vec3 c = textureLod( t, u, 0. ).rgb; float mu = dot( n, sunD );
          c += sunC * smoothstep( .99985, .99993, mu ) * mix( 40., 5., night ) * smoothstep( -.01, .02, n.y );
          if( night > .5 && n.y > .02 ){ vec3 q = n * 190., i = floor( q ); float s = h( i );
            c += step( .9965, s ) * smoothstep( .45, .0, length( fract( q ) - .5 ) ) * ( .5 + .5 * sin( time * 2. + s * 9000. ) ) * ( .6 + 1.6 * h( i + 3. ) ) * smoothstep( .02, .2, n.y ); }
          gl_FragColor = vec4( c, 1. ); }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=50,e.add(this.dome)}set(t,e){let n=this.mat.uniforms;if(n.hdr.value=e?1:0,e){t.el=Math.max(.12,Math.min(.75,e.el)),n.tH.value=e.tex,n.hRot.value=(e.phi-(Math.PI/2-t.az))/(Math.PI*2);let a=n.hGain.value=t.bright/e.mean;t.fog=e.horizon.map(o=>Math.min(1,o*a*.9))}let s=Math.cos(t.el);n.sunD.value.set(Math.sin(t.az)*s,Math.sin(t.el),Math.cos(t.az)*s),n.zen.value.fromArray(t.zen),n.hor.value.fromArray(t.hor),n.sunC.value.fromArray(t.sun),n.fogC.value.fromArray(t.fog),n.cloud.value=t.cloud,n.night.value=t.night;let r=this.r.getRenderTarget();return this.r.setRenderTarget(this.rt),this.r.render(this.fs,this.cam),this.r.setRenderTarget(r),this.env&&this.env.dispose(),this.env=this.pm.fromEquirectangular(this.rt.texture),this.scene.environment=this.env.texture,this.scene.environmentIntensity=t.env,n.sunD.value}};var Ql=class{constructor(t,e){let n=new Float32Array(e*3),s=new Float32Array(e);for(let a=0;a<e*3;a++)n[a]=Math.random();for(let a=0;a<e;a++)s[a]=Math.random();let r=new se;r.setAttribute("position",new ee(n,3)),r.setAttribute("s",new ee(s,1)),this.m=new Ye({transparent:!0,depthWrite:!1,uniforms:{uTime:pn.uTime,c:{value:new z},col:pn.uSnowLit,h:{value:500},vel:{value:new z}},vertexShader:`uniform float uTime, h; uniform vec3 c, vel; attribute float s; varying float a;
        void main(){ vec3 B = vec3( 46., 26., 46. ); vec3 w = position * B + vec3( 1.6, -2.4 - s * 1.6, .9 ) * uTime + vec3( sin( uTime * .9 + s * 40. ), 0., cos( uTime * .7 + s * 60. ) ) * .5;
          vec3 q = mod( w - c + B * .5, B ) - B * .5 + c; vec4 m = viewMatrix * vec4( q, 1. ); gl_Position = projectionMatrix * m;
          float d = - m.z; a = smoothstep( 23., 12., d ) * smoothstep( .8, 2.5, d ) * .75; gl_PointSize = clamp( h * ( .018 + s * .03 ) / d, 1., 14. ); }`,fragmentShader:"uniform vec3 col; varying float a; void main(){ float r = length( gl_PointCoord - .5 ); gl_FragColor = vec4( col, a * smoothstep( .5, .12, r ) ); }"}),this.o=new Ca(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=60,t.add(this.o)}},zs=class{constructor(t,e,n=420){this.max=n,this.i=0,this.p=new Float32Array(n*3),this.d=new Float32Array(n*3),this.v=new Float32Array(n*3),this.life=new Float32Array(n),this.ttl=new Float32Array(n).fill(1),this.sz=new Float32Array(n),this.al=new Float32Array(n);let s=new se;s.setAttribute("position",new ee(this.p,3)),s.setAttribute("d",new ee(this.d,3)),this.m=new Ye({transparent:!0,depthWrite:!1,uniforms:{t:{value:e},col:pn.uSnowLit,h:{value:500}},vertexShader:"attribute vec3 d; uniform float h; varying float a, r; void main(){ vec4 m = viewMatrix * vec4( position, 1. ); gl_Position = projectionMatrix * m; a = d.y * smoothstep( .6, 2.5, - m.z ); r = d.z; gl_PointSize = d.y <= 0. ? 0. : min( h * d.x / max( - m.z, .5 ), 260. ); }",fragmentShader:"uniform sampler2D t; uniform vec3 col; varying float a, r; void main(){ vec2 p = gl_PointCoord - .5; float c = cos( r ), s = sin( r ); float k = texture2D( t, vec2( c*p.x - s*p.y, s*p.x + c*p.y ) + .5 ).a; gl_FragColor = vec4( col, k * a ); }"}),this.o=new Ca(s,this.m),this.o.frustumCulled=!1,this.o.renderOrder=61,t.add(this.o)}emit(t,e,n,s,r,a,o,l,c){let h=this.i=(this.i+1)%this.max,u=h*3;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.v[u]=s,this.v[u+1]=r,this.v[u+2]=a,this.life[h]=this.ttl[h]=c,this.sz[h]=o,this.al[h]=l,this.d[u+2]=Math.random()*6.28}update(t){let e=Math.exp(-1.6*t);for(let n=0;n<this.max;n++){let s=n*3;if(this.life[n]<=0){this.d[s+1]=0;continue}this.life[n]-=t;let r=1-this.life[n]/this.ttl[n];this.v[s]*=e,this.v[s+2]*=e,this.v[s+1]-=(this.g??3.2)*t,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t,this.d[s]=this.sz[n]*(.4+r*1.9),this.d[s+1]=this.al[n]*(1-r)*Math.min(1,r*12)}this.o.geometry.attributes.position.needsUpdate=this.o.geometry.attributes.d.needsUpdate=!0}},tc=class{constructor(t,e=2600){this.n=e,this.i=0,this.last=[];let n=new se,s=[];for(let a=0;a<e;a++){let o=a*4;s.push(o,o+2,o+1,o+1,o+2,o+3)}let r=a=>{let o=new ee(new Float32Array(e*4*a),a);return o.setUsage(Al),o};this.p=r(3),this.d=r(4),n.setAttribute("position",this.p),n.setAttribute("d",this.d),n.setIndex(new ee(new Uint32Array(s),1)),this.o=new Xt(n,new Ye({transparent:!0,depthWrite:!1,side:de,blending:Es,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec4 d; varying vec4 v; varying float z; void main(){ v = d; vec4 m = viewMatrix * vec4( position, 1. ); z = - m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 v; varying float z; // v: across -1..1, distance along, darkness, surface
        float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.99, 78.23 ) ) ) * 43758.55 ); }
        float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
        void main(){ float a = abs( v.x ), edge = smoothstep( 1., .72, a ), k; vec3 t;
          if( v.w < .5 ){ float rib = .55 + .45 * smoothstep( .15, .45, abs( fract( v.x * 2.5 ) - .5 ) * 2. ); k = edge * rib * ( .55 + .6 * n( vec2( v.x * 9., v.y * 2.2 ) ) ) * ( .7 + .3 * n( vec2( v.x * 30., v.y * 14. ) ) ); t = vec3( 1., .98, .95 ); }
          else if( v.w < 1.5 ){ float tr = .75 + .25 * step( .5, fract( v.y * 7. + a * 1.4 ) ); k = edge * tr * ( .8 + .3 * n( vec2( v.x * 5., v.y * 3. ) ) ) + .35 * smoothstep( .7, .85, a ) * smoothstep( 1., .9, a ); t = vec3( 1., .86, .66 ); }
          else { k = edge * smoothstep( .35, .8, n( vec2( v.x * 16., v.y * .8 ) ) ); t = vec3( .9, .75, .6 ); }
          k *= v.z * smoothstep( 170., 60., z ); gl_FragColor = vec4( 1. - clamp( k, 0., .93 ) * t, 1. ); }`})),this.o.frustumCulled=!1,this.o.renderOrder=55,t.add(this.o)}add(t,e,n,s,r,a,o,l,c=1,h=.13){let u=this.last[t];if(!l){this.last[t]=null;return}if(u&&Math.hypot(e-u.x,s-u.z)<.4)return;let d={x:e,y:n+.03,z:s,lx:r*h,lz:a*h,dark:o,s:(u?u.s:0)+(u?Math.hypot(e-u.x,s-u.z):0),surf:c};if(u&&Math.hypot(e-u.x,s-u.z)<6){let f=this.i*4,p=this.p,x=this.d;this.i=(this.i+1)%this.n,p.setXYZ(f,u.x-u.lx,u.y,u.z-u.lz),p.setXYZ(f+1,u.x+u.lx,u.y,u.z+u.lz),p.setXYZ(f+2,e-d.lx,d.y,s-d.lz),p.setXYZ(f+3,e+d.lx,d.y,s+d.lz),x.setXYZW(f,-1,u.s,u.dark,c),x.setXYZW(f+1,1,u.s,u.dark,c),x.setXYZW(f+2,-1,d.s,o,c),x.setXYZW(f+3,1,d.s,o,c),p.addUpdateRange(f*3,12),x.addUpdateRange(f*4,16),p.needsUpdate=x.needsUpdate=!0}this.last[t]=d}clear(){this.last=[]}};var KM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }",Jr=(i,t,e={})=>new Ye({vertexShader:KM,fragmentShader:i,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,blending:Ei}),re=i=>({value:i}),ec=class{constructor(t,e){this.r=t,this.on={ao:1,vol:1,blur:1,bloom:1,grade:1},this.scene=new Ri,this.cam=new Ai,this.quad=new Xt(new Ie(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.prev=new Gt,this.vp=new Gt,this.first=!0,this.fx=Jr(`#include <packing>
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
      }`,{tD:re(null),tS:re(null),iVP:re(new Gt),sM:re(new Gt),cam:re(new z),sunD:re(new z),lp:re(new z),ld:re(new z),P:re(new we),px:re(new gt),time:re(0),uAO:re(1),uVol:re(1),lampI:re(0),hasS:re(0)},{AO_N:e.ao,VOL_N:e.vol}),this.blur=Jr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec4 c = texture2D( t, vUv ); vec3 s = c.rgb; float w = 1.;
      for( int y = -2; y <= 1; y ++ ) for( int x = -2; x <= 1; x ++ ){ vec4 k = texture2D( t, vUv + ( vec2( float( x ), float( y ) ) + .5 ) * px * 1.5 ); float g = max( 0., 1. - abs( k.a - c.a ) / ( c.a * .06 + .12 ) ); s += k.rgb * g; w += g; }
      gl_FragColor = vec4( s / w, c.a ); }`,{t:re(null),px:re(new gt)}),this.down=Jr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3( 0. ); for( int i = 0; i < 4; i ++ ){ vec2 o = vec2( i == 0 || i == 2 ? -1. : 1., i < 2 ? -1. : 1. ); c += min( texture2D( t, vUv + o * px ).rgb, vec3( 24. ) ); } c *= .25;
      float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * ( th > 0. ? smoothstep( th, th * 2.4, l ) : 1. ), 1. ); }`,{t:re(null),px:re(new gt),th:re(0)}),this.up=Jr("varying vec2 vUv; uniform sampler2D t, t2; uniform vec2 px; void main(){ vec3 c = texture2D( t2, vUv ).rgb, s = vec3( 0. ); for( int y = -1; y <= 1; y ++ ) for( int x = -1; x <= 1; x ++ ) s += texture2D( t, vUv + vec2( float( x ), float( y ) ) * px ).rgb; gl_FragColor = vec4( c * .55 + s / 9. * .75, 1. ); }",{t:re(null),t2:re(null),px:re(new gt)}),this.comp=Jr(`varying vec2 vUv; uniform sampler2D tC, tF, tB, tD; uniform mat4 iVP, pVP; uniform vec3 sunC, lift, gam, gain; uniform float ex, sat, con, uBlur, uGrade, vol, str, bl, hurt; uniform vec2 res;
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
      }`,{tC:re(null),tF:re(null),tB:re(null),tD:re(null),iVP:re(new Gt),pVP:re(new Gt),sunC:re(new z),lift:re(new z),gam:re(new z(1,1,1)),gain:re(new z(1,1,1)),ex:re(1),sat:re(1),con:re(1),uBlur:re(1),uGrade:re(1),vol:re(1),str:re(1),bl:re(.09),hurt:re(0),res:re(new gt)},{MB_N:e.mb}),this.aa=Jr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; float L( vec3 c ){ return dot( c, vec3( .299, .587, .114 ) ); }
      void main(){ vec3 m = texture2D( t, vUv ).rgb; vec3 a = texture2D( t, vUv + vec2( -.5, -.5 ) * px ).rgb, b = texture2D( t, vUv + vec2( .5, -.5 ) * px ).rgb, c = texture2D( t, vUv + vec2( -.5, .5 ) * px ).rgb, d = texture2D( t, vUv + vec2( .5, .5 ) * px ).rgb;
        float lm = L( m ), la = L( a ), lb = L( b ), lc = L( c ), ld = L( d ), lo = min( lm, min( min( la, lb ), min( lc, ld ) ) ), hi = max( lm, max( max( la, lb ), max( lc, ld ) ) );
        vec2 g = vec2( - ( ( la + lb ) - ( lc + ld ) ), ( la + lc ) - ( lb + ld ) ); float r = max( ( la + lb + lc + ld ) * .03, .008 ); g = clamp( g / ( min( abs( g.x ), abs( g.y ) ) + r ), -7., 7. ) * px;
        vec3 A = .5 * ( texture2D( t, vUv - g / 6. ).rgb + texture2D( t, vUv + g / 6. ).rgb ), B = A * .5 + .25 * ( texture2D( t, vUv - g * .5 ).rgb + texture2D( t, vUv + g * .5 ).rgb ); float lB = L( B );
        vec3 o = lB < lo || lB > hi ? A : B; if( hi - lo < .04 ) o = m + ( m - ( a + b + c + d ) * .25 ) * .5; gl_FragColor = vec4( o, 1. ); }`,{t:re(null),px:re(new gt)})}resize(t,e,n){t=Math.max(16,t|0),e=Math.max(16,e|0),this.w=t,this.h=e;for(let a of["main","f1","f2","ldr","b0","b1","b2","b3","u2","u1","u0"])this[a]&&this[a].dispose();let s=(a,o,l={})=>new nn(Math.max(2,a|0),Math.max(2,o|0),{type:Ge,depthBuffer:!1,...l}),r=new Fr(t,e,ns);this.main=s(t,e,{depthBuffer:!0,depthTexture:r,samples:n}),this.f1=s(t/2,e/2),this.f2=s(t/2,e/2),this.ldr=s(t,e,{type:di}),this.b0=s(t/4,e/4),this.b1=s(t/8,e/8),this.b2=s(t/16,e/16),this.b3=s(t/32,e/32),this.u2=s(t/16,e/16),this.u1=s(t/8,e/8),this.u0=s(t/4,e/4),this.first=!0}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n,s){let r=this.fx.uniforms,a=this.comp.uniforms,o=this.on,l=t.projectionMatrix.elements;this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.first&&(this.prev.copy(this.vp),this.first=!1),r.iVP.value.copy(this.vp).invert(),r.tD.value=this.main.depthTexture,r.cam.value.copy(t.position),r.sunD.value.copy(s.sunD),r.P.value.set(t.near,t.far,1/l[0],1/l[5]),r.px.value.set(2/this.w,2/this.h),r.time.value=s.time,r.uAO.value=o.ao,r.uVol.value=o.vol;let c=e.shadow.map;if(r.hasS.value=c&&e.castShadow?1:0,c&&(r.tS.value=c.texture),r.sM.value.copy(e.shadow.matrix),r.lampI.value=s.lampI,r.lp.value.copy(s.lp),r.ld.value.copy(s.ld),this.pass(this.fx,this.f1),this.blur.uniforms.t.value=this.f1.texture,this.blur.uniforms.px.value.set(2/this.w,2/this.h),this.pass(this.blur,this.f2),o.bloom){let h=(d,f,p,x)=>{let m=this.down.uniforms;m.t.value=d.texture,m.px.value.set(1/d.width,1/d.height),m.th.value=x,this.pass(this.down,f)};h(this.main,this.b0,0,1.1/n.exp),h(this.b0,this.b1),h(this.b1,this.b2),h(this.b2,this.b3);let u=(d,f,p)=>{let x=this.up.uniforms;x.t.value=d.texture,x.t2.value=f.texture,x.px.value.set(1/d.width,1/d.height),this.pass(this.up,p)};u(this.b3,this.b2,this.u2),u(this.u2,this.b1,this.u1),u(this.u1,this.b0,this.u0)}a.tC.value=this.main.texture,a.tF.value=this.f2.texture,a.tB.value=this.u0.texture,a.tD.value=this.main.depthTexture,a.iVP.value.copy(r.iVP.value),a.pVP.value.copy(this.prev),a.sunC.value.fromArray(n.sun).multiplyScalar(n.sunI),a.vol.value=o.vol?n.vol:0,a.ex.value=n.exp,a.lift.value.fromArray(n.grade.lift),a.gam.value.fromArray(n.grade.gamma),a.gain.value.fromArray(n.grade.gain),a.sat.value=n.grade.sat,a.con.value=n.grade.con,a.uBlur.value=o.blur,a.uGrade.value=o.grade,a.bl.value=o.bloom?.16:0,a.str.value=Math.min(1.6,.017/Math.max(s.dt,.006)),a.hurt.value=s.speed*.5,this.pass(this.comp,this.ldr),this.aa.uniforms.t.value=this.ldr.texture,this.aa.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.aa,null),this.prev.copy(this.vp)}};var zp=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Ut(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i},Vi=(i,t,e,n,s,r=12)=>zp(new ie(i,t,e,r).translate(0,n,0),s),JM={lamp:{mass:110,fix:28e3,h:7,c:[[0,0,0],[0,7,0],[0,7,2.4],[0,3.5,0]],hard:.55,metal:1},light:{mass:140,fix:3e4,h:5.4,c:[[0,0,0],[0,5.4,0],[0,5,3.4],[0,2.7,.15]],hard:.55,metal:1},sign:{mass:28,fix:6e3,h:1.95,c:[[-.8,0,0],[.8,0,0],[-.85,1.95,0],[.85,1.95,0]],hard:.3,metal:1},hydrant:{mass:75,fix:12e3,h:.78,c:[[.13,0,.13],[-.13,0,-.13],[0,.75,0],[.2,.42,0]],hard:.4,metal:1,jet:14},bench:{mass:65,fix:4500,h:.95,c:[[-.8,0,.25],[.8,0,.25],[-.8,0,-.25],[.8,0,-.25],[-.8,.9,.35],[.8,.9,.35]],hard:.3},bin:{mass:22,fix:1500,h:1,c:[[.28,0,0],[-.28,0,0],[0,0,.28],[0,0,-.28],[.28,1,0],[-.28,1,0],[0,1,.28],[0,1,-.28]],hard:.12,metal:1},cone:{mass:3,fix:20,h:.7,c:[[.2,0,.2],[-.2,0,.2],[.2,0,-.2],[-.2,0,-.2],[0,.7,0]],hard:0},pole:{mass:2.5,fix:250,h:1.9,c:[[0,0,0],[0,1.9,0]],hard:0},gate:{mass:5,fix:150,h:1.7,c:[[0,0,0],[0,1.7,0]],hard:0}},hs=()=>new z,Qr=()=>new Gt,on=hs(),Dp=hs(),Us=hs(),to=hs(),ju=hs(),Qu=new ye,jM=new z(1,1,1),jr=Qr(),QM=Qr().makeScale(0,0,0),nc={},ic=class{constructor(t,e,n,s,r,a){this.w=e,this.fx=a,this.live=[],this.down=new Set,this.gates=r,e.extra=[],e.smash=(m,g,y,M)=>this.smash(m.b,g,y,M);let o=(m,g,y,M)=>{m.b=this.make(g,m.x,m.z,m.y,y,M)};for(let m of e.trees)m.lamp!==void 0?o(m,"lamp",[[n.poles,m.lamp],[n.heads,m.lamp],[n.pools,m.lamp,1]]):m.sign!==void 0&&o(m,"sign",s.signs.map(g=>[g,m.sign]));let l=(m,g,y,M,_,E)=>{let S={x:m,z:g,y,s:1,rot:0,type:9,r:M,q:0};o(S,_,E),e.buckets[Math.floor((m+zt)/64)+Math.floor((g+zt)/64)*e.BN].push(e.trees.length),e.trees.push(S)};s.tl.forEach((m,g)=>l(m[0],m[2],m[1],.14,"light",[[s.lights,g],[s.bulb,g*3],[s.bulb,g*3+1],[s.bulb,g*3+2],...[0,1,2].map(y=>[s.bulb,(s.tl.length+g)*3+y])])),s.hy.forEach((m,g)=>l(m[0],m[2],m[1],.16,"hydrant",[[s.hydrants,g]])),s.be.forEach((m,g)=>l(m[0],m[2],m[1],.55,"bench",[[s.benches,g]]));let c=Xn({vertexColors:!0,roughness:.6}),h=(m,g,y,M)=>{let _=new Me(m,c,g.length);return g.forEach((E,S)=>_.setMatrixAt(S,jr.makeRotationY(E[3]||0).setPosition(E[0],E[1],E[2]))),_.castShadow=_.receiveShadow=!0,_.computeBoundingSphere(),t.add(_),g.forEach((E,S)=>l(E[0],E[2],E[1],M,y,[[_,S]])),_};h(pe([Vi(.27,.23,.9,.45,3099196),Vi(.3,.3,.06,.9,1780259),Vi(.12,.29,.1,.98,15331317),...[.2,.45,.7].map(m=>Vi(.285,.28,.03,m,1780259))]),s.be.map(m=>[m[0]+1.6,m[1],m[2],0]),"bin",.28);let u=[],d=e.paths.city;for(let m=0;m<d.n;m++)if(Math.abs(d.curv[m])>.02&&m%1===0){let g=d.curv[m]>0?-1:1,y=d.p[m*2]+Math.cos(d.yaw[m])*5.6*g,M=d.p[m*2+1]-Math.sin(d.yaw[m])*5.6*g;!e.inBuilding(y,M,1.5)&&!u.some(_=>Math.hypot(_[0]-y,_[2]-M)<2.6)&&u.push([y,e.ground(y,M,nc).h,M,m])}h(pe([zp(new ne(.42,.04,.42).translate(0,.02,0),1710620),Vi(.11,.16,.26,.17,15746831,16),Vi(.075,.11,.16,.38,15922421,16),Vi(.025,.075,.24,.58,15746831,16)]),u,"cone",.18);let f=[],p={};for(let m of["loop","forest","link"]){let g=e.paths[m];for(let y=20;y<g.len-20;y+=30)for(let M of[-7.2,7.2]){g.at(y,p);let _=p.x+Math.cos(p.yaw)*M,E=p.z-Math.sin(p.yaw)*M,S=e.roadAt(_,E),T=e.tunnel;si(_,E)<6||!S||S.d<6.7||S.road===0&&S.k>T.a-2&&S.k<T.b+2||e.ground(_,E,nc).surf<2&&f.push([_,nc.h,E,0])}}h(pe([Vi(.03,.035,1.3,.65,14832143,6),Vi(.034,.034,.22,1.41,16185594,6),Vi(.026,.03,.38,1.71,14832143,6)]),f,"pole",.05),this.count={cones:u.length,poles:f.length};let x=60;this.sp=new Me(new ne(.03,.03,.16),new xe({color:new Ut(9,4.2,1)}),x),this.sp.frustumCulled=!1,this.sp.count=0,t.add(this.sp),this.s=[],this.sm=x}make(t,e,n,s,r){let a=JM[t],o={kind:t,k:a,x:e,z:n,y:s,on:!0,base:null,parts:r.map(([l,c,h])=>({m:l,i:c,flat:h,a:Qr()}))};return o.parts.forEach(l=>l.m.getMatrixAt(l.i,l.a)),o.base=Qr().copy(o.parts[0].a),o.inv=Qr().copy(o.base).invert(),o}setGates(t){this.w.rev++,this.w.extra=[];let e=hs();for(let n=0;n<t;n++){this.gates.getMatrixAt(n,jr),e.setFromMatrixPosition(jr);let s=this.make("gate",e.x,e.z,e.y,[[this.gates,n]]);this.w.extra.push({x:e.x,z:e.z,y:e.y,s:1,type:9,r:.13,b:s})}}smash(t,e,n,s){let r=t.k,a=Math.hypot(e.vx,e.vz)||1,o=r.h;t.on=!1,this.down.add(t);let l=e.vx/a,c=e.vz/a,h=Math.min(a,46)*(r.h>4?.62:.95),u=l*.8-n*.35,d=c*.8-s*.35,f=t.body={p:hs(),q:new ye,v:hs(),w:hs(),t:0,still:0,h:o};t.base.decompose(f.p,f.q,on),f.sc=on.clone(),f.p.y+=o/2,f.v.set(u*h,.8+Math.min(4.5,a*(o<1.2?.16:.07)),d*h);let p=Math.min(o>4?3.4:14,a*Math.max(.25,o/2-.45)*3/(o*o+.6));f.w.set(-c*p,(Math.random()-.5)*p*.7,l*p),o<1.2&&f.w.multiplyScalar(-1),f.I=o*o/12+.05,this.live.push(t);for(let y of t.parts)y.flat&&(y.m.setMatrixAt(y.i,QM),y.m.instanceMatrix.needsUpdate=!0);let x=this.fx,m=Math.hypot(t.x-x.eye().x,t.z-x.eye().z),g=G(1-m/90);if(g>0){x.sound.knock(g*G(.25+r.hard+a/60),r.metal),r.metal&&r.hard>.25&&this.spark(t.x,t.y+.5,t.z,e.vx,e.vz,Math.round(6+a*.4));for(let y=0;y<7;y++)x.spray.emit(t.x,t.y+.3,t.z,l*a*.4+(Math.random()-.5)*4,1.5+Math.random()*2,c*a*.4+(Math.random()-.5)*4,.35,.5,.8)}}spark(t,e,n,s,r,a){for(let o=0;o<a&&this.s.length<this.sm;o++)this.s.push([t,e,n,s*.5+(Math.random()-.5)*9,1+Math.random()*6,r*.5+(Math.random()-.5)*9,.3+Math.random()*.6])}step(t,e){let n=t.body,s=t.k,r=n.h/2;n.t+=e,n.v.y-=9.81*e,n.p.addScaledVector(n.v,e);let a=n.w.length();a>1e-4&&n.q.premultiply(Qu.setFromAxisAngle(on.copy(n.w).divideScalar(a),a*e)).normalize();let o=0;for(let l of s.c){on.set(l[0],l[1]-r,l[2]).applyQuaternion(n.q);let c=this.w.ground(n.p.x+on.x,n.p.z+on.z,nc).h,h=c+.04-(n.p.y+on.y);if(!(h<=0)&&(o++,n.p.y+=h*.6,Us.copy(n.w).cross(on).add(n.v),Us.y<0)){let u=on.x*on.x+on.z*on.z,d=-(1+(Us.y<-1.2?.28:0))*Us.y/(1+u/n.I);to.set(0,d,0);let f=Math.hypot(Us.x,Us.z);if(f>.001){let p=Math.min(.55*d,f/(1+on.y*on.y/n.I))/f;to.x=-Us.x*p,to.z=-Us.z*p}if(n.v.add(to),n.w.addScaledVector(Dp.copy(on).cross(to),1/n.I),d>1.6&&s.metal&&n.t>.15&&n.t-(n.clank||0)>.18){n.clank=n.t;let p=this.fx.eye(),x=G(1-Math.hypot(n.p.x-p.x,n.p.z-p.z)/70);x>0&&(this.fx.sound.knock(x*Math.min(.5,d*.08),1),this.spark(n.p.x+on.x,c+.05,n.p.z+on.z,n.v.x,n.v.z,3))}}}return this.w.hit(n.p.x,n.p.z,.25,(l,c,h,u,d)=>{if(l.type!==8)return;let f=c/u,p=h/u,x=n.v.x*f+n.v.z*p;n.p.x+=f*(d-u),n.p.z+=p*(d-u),x<0&&(n.v.x-=f*x*1.4,n.v.z-=p*x*1.4)}),o&&(n.v.multiplyScalar(Math.exp(-.9*e)),n.w.multiplyScalar(Math.exp(-2.2*e))),n.still=o&&n.v.lengthSq()<.12&&n.w.lengthSq()<.16?n.still+e:0,n.still<.35&&n.t<14}draw(t){let e=t.body;ju.set(0,-e.h/2,0).applyQuaternion(e.q).add(e.p),jr.compose(ju,e.q,e.sc).multiply(t.inv);for(let n of t.parts)n.flat||(n.m.setMatrixAt(n.i,t_.multiplyMatrices(jr,n.a)),n.m.instanceMatrix.needsUpdate=!0)}restore(t){t.on=!0,t.body=null,this.down.delete(t);for(let e of t.parts)e.m.setMatrixAt(e.i,e.a),e.m.instanceMatrix.needsUpdate=!0}reset(){for(let t of[...this.down])this.restore(t);this.live.length=0,this.s.length=0,this.sp.count=0}update(t,e,n){if(t){let r=Math.min(6,Math.ceil(t/.017));this.live=this.live.filter(a=>{let o=!0;for(let l=0;l<r&&o;l++)o=this.step(a,t/r);return this.draw(a),o})}if(this.down.size)for(let r of this.down){let a=Math.hypot(r.x-e,r.z-n);if(a>420&&r.kind!=="gate")this.live=this.live.filter(o=>o!==r),this.restore(r);else if(r.k.jet&&t&&r.body&&a<130&&(r.jet=r.body.t<.1?0:(r.jet||0)+t,r.jet<r.k.jet)){let o=G((r.k.jet-r.jet)/2);for(let l=0;l<5;l++)this.fx.spray.emit(r.x+(Math.random()-.5)*.15,r.y+.2,r.z+(Math.random()-.5)*.15,(Math.random()-.5)*1.6,(8+Math.random()*3)*o,(Math.random()-.5)*1.6,.32,.55,1.5)}}let s=0;(this.s.length||this.sp.count)&&(this.s=this.s.filter(r=>(r[6]-=t,r[4]-=12*t,r[0]+=r[3]*t,r[1]+=r[4]*t,r[2]+=r[5]*t,r[6]<=0?!1:(on.set(r[3],r[4],r[5]).normalize(),Qu.setFromUnitVectors(Dp.set(0,0,1),on),this.sp.setMatrixAt(s++,jr.compose(ju.set(r[0],r[1],r[2]),Qu,jM)),!0))),this.sp.count=s,this.sp.instanceMatrix.needsUpdate=!0)}},t_=Qr();var Je=vi.x,je=vi.z,$e=68,eo=i=>Math.atan2(Math.sin(i),Math.cos(i)),no=z,e_=(i,t)=>Math.sin(i*.11+1.3)+Math.sin(t*.13)+Math.sin((i+t)*.07+2),tf=class{constructor(){this.arena=!0,this.boxes=[],this.barrels=[],this.ramps=[];let t=(e,n,s,r,a,o)=>this.boxes.push({x0:e-s/2,x1:e+s/2,z0:n-r/2,z1:n+r/2,x:e,z:n,w:s,d:r,h:a,kind:o});t(-27,14,2.5,12.2,2.6,0),t(-21,24,12.2,2.5,2.6,0),t(29,19,12.2,2.5,2.6,0),t(30,-23,2.5,12.2,2.6,0),t(-19,-29,12.2,2.5,2.6,0);for(let[e,n]of[[0,34],[0,-36],[47,0],[-46,-6]])t(e,n,e?1:7,e?7:1,1.05,1);for(let[e,n,s]of[[-8,47,Math.PI/2],[10,-50,-Math.PI/2],[49,24,Math.PI],[-50,-24,0],[-6,0,-Math.PI/2]])this.ramps.push({x:e,z:n,yaw:s,y:0,w:6,L:11,h:1.9});for(let[e,n]of[[-31,21],[-24,29],[36,15],[34,-31],[-13,-26],[4,37],[43,5],[-42,-12],[-4,-39],[22,-42]])this.barrels.push({x:e+Je,z:n+je,live:!0,t:0,type:13});this.rev=0,this.solid=[{type:12,x:Je,z:je,R:$e},...this.boxes.map(e=>({type:8,x:e.x+Je,z:e.z+je,y:0,hl:e.d/2,hw:e.w/2,tall:e.h})),...this.barrels,...this.ramps.map(e=>({...e,type:14,x:e.x+Je,z:e.z+je,s:Math.sin(e.yaw),c:Math.cos(e.yaw)}))]}near(t,e,n,s){let r=0;for(let a of this.solid)(a.type===12||Math.abs(t-a.x)<n+7&&Math.abs(e-a.z)<n+7)&&(s[r++]=a);return r}raw(){return 0}ground(t,e,n){t-=Je,e-=je;let s=0,r=e_(t,e)>1.55?1:0,a=Yn(t+Je,e+je);a>0&&(s=-.27*fe(0,3,a),a>.7&&(r=3));for(let o of this.ramps){let l=t-o.x,c=e-o.z;if(l*l+c*c>60)continue;let h=Math.sin(o.yaw),u=Math.cos(o.yaw),d=l*h+c*u,f=l*u-c*h;Math.abs(f)<o.w/2&&Math.abs(d)<o.L/2&&(s=Math.max(s,(d+o.L/2)/o.L*o.h),r=0)}return n.h=s,n.surf=r,n.rd=99,n}inBuilding(t,e,n){if(t-=Je,e-=je,Math.hypot(t,e)>$e-n)return!0;for(let s of this.boxes)if(!s.kind&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;return!1}blocked(t,e,n){if(t-=Je,e-=je,Math.hypot(t,e)>$e-n-.5)return!0;for(let s of this.boxes)if(t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;for(let s of this.barrels)if(s.live&&Math.hypot(s.x-Je-t,s.z-je-e)<n+.4)return!0;return!1}hit(t,e,n,s){let r=t-Je,a=e-je,o=Math.hypot(r,a);o>$e-n&&s({type:8,y:0,s:1},-r/o,-a/o,1,1+o-$e+n);for(let l of this.boxes){let c=G(r,l.x0,l.x1),h=G(a,l.z0,l.z1),u=r-c,d=a-h,f=Math.hypot(u,d);if(f<1e-4){let p=[r-l.x0,l.x1-r,a-l.z0,l.z1-a],x=p.indexOf(Math.min(...p));s({type:8,y:l.h-6,s:1},[-1,1,0,0][x],[0,0,-1,1][x],1,1+n+p[x])}else f<n&&s({type:8,y:l.h-6,s:1},u,d,f,n)}for(let l of this.barrels)if(l.live){let c=t-l.x,h=e-l.z;Math.hypot(c,h)<n+.42&&(l.bang=!0)}}ray(t,e,n,s,r){t-=Je,e-=je;let a=t*n+e*s,o=t*t+e*e-$e*$e,l=Math.min(r,-a+Math.sqrt(Math.max(0,a*a-o)));for(let c of this.boxes){if(c.kind)continue;let h=[(c.x0-t)/(n||1e-9),(c.x1-t)/(n||1e-9)],u=[(c.z0-e)/(s||1e-9),(c.z1-e)/(s||1e-9)],d=Math.max(Math.min(...h),Math.min(...u)),f=Math.min(Math.max(...h),Math.max(...u));d<f&&d>0&&d<l&&(l=d)}return l}},us=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Ut(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i},In=(i,t,e,n,s,r,a)=>us(new ne(i,t,e).translate(n,s,r),a);function n_(i,t,e){let n=new ze,s=tn(15),r=new Gt,a=new ye,o=new no(0,1,0),l=new Ut;n.position.set(Je,0,je),i.add(n);let c=(W,ft,Et=!0)=>{let J=new Xt(W,ft);return J.castShadow=Et,J.receiveShadow=!0,n.add(J),J},h=Xn({vertexColors:!0,roughness:.75,side:de}),u=(W,ft,Et,J=!0)=>{let ct=new Me(W,ft,Et.length);return Et.forEach((bt,vt)=>{ct.setMatrixAt(vt,r.compose(new no(bt[0],bt[1],bt[2]),a.setFromAxisAngle(o,bt[3]||0),new no(1,1,1).multiplyScalar(bt[4]||1))),bt[5]!==void 0&&ct.setColorAt(vt,l.set(bt[5]))}),ct.castShadow=J,ct.receiveShadow=!0,ct.computeBoundingSphere(),n.add(ct),ct},d=e.asphalt||e.road,f=Pe(new ce({color:16777215}),W=>{W.uniforms.tA={value:d.map},W.uniforms.tP={value:d.pack},W.uniforms.tS={value:e.snow.pack},W.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),W.fragmentShader=`uniform sampler2D tA, tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR, gW, gO; vec3 gN;
${Ll}
${Ja}
`+W.fragmentShader.replace("#include <map_fragment>",`
        vec2 p = vW.xz - vec2( ${Je.toFixed(1)}, ${je.toFixed(1)} ); float D = length( p ), dist = length( cameraPosition - vW );
        vec4 a = texture2D( tP, p * .22 ), n1 = texture2D( tS, p * .013 ), n2 = texture2D( tS, p.yx * .06 );
        vec3 base = texture2D( tA, p * .22 ).rgb * 1.5 * ( .72 + .5 * n1.x );
        float sn = smoothstep( 1.3, 1.75, sin( p.x * .11 + 1.3 ) + sin( p.y * .13 ) + sin( ( p.x + p.y ) * .07 + 2. ) + ( n2.x - .5 ) * 1.6 + ( n1.y - .5 ) );
        float ring = smoothstep( .22, .16, abs( D - 13. ) ) + smoothstep( .4, .32, abs( D - 57. ) ) * step( .5, fract( atan( p.y, p.x ) * 12.7324 ) ), haz = step( 64.5, D ) * step( .5, fract( ( atan( p.y, p.x ) * 57.3 + D * .8 ) * .25 ) );
        base = mix( base, vec3( .62, .6, .55 ), clamp( ring, 0., 1. ) * ( .5 + .4 * n2.y ) ); base = mix( base, mix( vec3( .05 ), vec3( .75, .48, .04 ), haz ), step( 64.5, D ) * .8 );
        float wet = smoothstep( .5, .62, n1.x * .6 + n2.y * .4 ) * ( 1. - sn ); base *= 1. - wet * .45;
        gR = mix( mix( a.z, .07, wet * .9 ), .85, sn ); gO = mix( a.w, 1., wet * .5 ); vec2 nn = ( a.xy - .5 ) * mix( 1.1, .1, wet ) * ( 1. - sn ) + ( n2.xy - .5 ) * sn; nn *= smoothstep( 90., 10., dist ); gN = normalize( vec3( nn.x * uNrm, 1., nn.y * uNrm ) );
        base = mix( base, vec3( .82, .87, .93 ), sn ); gW = wet;
        float pd = poolD( vW.xz ), w = smoothstep( 0., .3, pd ); if( pd > -1. ){ vec2 g = ripple( vW.xz, dist ); base = mix( mix( base, base * .45, smoothstep( -1., 0., pd ) ), vec3( .008, .026, .032 ) + vec3( .5 ) * smoothstep( .35, 1.1, length( g ) ), w ); gR = mix( gR, .03, w ); gW = mix( gW, 1., w ); gN = normalize( mix( gN, vec3( - g.x, 1., - g.y ), w ) ); }
        diffuseColor.rgb = base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gR, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gO; if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. ); vec3 rc = textureLod( tRefl, vR.xy / vR.w + gN.xz * .1, gR * 5. ).rgb; reflectedLight.indirectSpecular = rc * min( fr * 1.3 + .04, 1. ) * mix( .22, 1., gW ); }")},"arenafloor"),p=c(new Ie($e*2+90,$e*2+90).rotateX(-Math.PI/2),f,!1),x=document.createElement("canvas");x.width=2048,x.height=128;let m=x.getContext("2d");m.fillStyle="#1b2027",m.fillRect(0,0,2048,128),m.font="700 84px Bahnschrift, Arial Narrow, sans-serif",m.textBaseline="middle",["FROSTLINE DEMOLITION","VARG TYRES","KESTREL","HALDEN STEEL"].forEach((W,ft)=>{let Et=[0,960,1430,1430][ft];ft!==3&&(m.fillStyle=["#ff5a1f","#e9f0f5","#1c4fa8"][ft],m.fillRect(Et,0,[960,470,618][ft],128),m.fillStyle=ft===1?"#10151b":"#fff",m.fillText(W,Et+34,68))}),m.fillStyle="rgba(0,0,0,.35)";for(let W=0;W<500;W++)m.fillRect(s()*2048,128-s()*s()*90,1+s()*22,1+s()*3);let g=new vn(x);g.colorSpace=Ae,g.wrapS=xn,g.repeat.set(-12,1),g.anisotropy=8,c(new ie($e+.35,$e+.35,2.7,96,1,!0).translate(0,1.35,0),Xn({map:g,roughness:.6,side:de})),c(us(new Ke($e+.35,.16,6,96).rotateX(Math.PI/2).translate(0,2.75,0),8818068),h);let y=[],M=us(new Ke(.36,.16,7,14).rotateX(Math.PI/2),16777215);for(let W=0;W<40;W++){let ft=W/40*6.283;if(W%4!==3)for(let Et=-1;Et<=1;Et++)for(let J=0;J<3;J++)y.push([Math.cos(ft+Et*.0135)*($e+.05),.16+J*.3,Math.sin(ft+Et*.0135)*($e+.05),0,1,J===1?12072218:1382170])}u(M,h,y);let _=[];for(let W=0;W<48;W++){let ft=W/48*6.283;_.push([Math.cos(ft)*($e+.6),0,Math.sin(ft)*($e+.6),-ft])}u(pe([In(.1,5.6,.1,0,2.8,0,5857642),In(.06,.05,8.98,0,3.6,0,8094603),In(.06,.05,8.98,0,4.5,0,8094603),In(.06,.05,8.98,0,5.5,0,8094603)]),h,_);let E=28,S=[];for(let W=0;W<9;W++)S.push(In(1.45,.5+W*.85,($e+3+W*1.4)*6.283/E*.97,W*1.4,(.5+W*.85)/2+1.2,0,W%2?4936282:3949387));S.push(In(.4,6,14,13.4,7.6,0,2764855),In(11,.25,16.5,7.6,14.6,0,14673645));for(let W of[-6,6])S.push(In(.35,13,.35,13.2,8,W,5857642));let T=[],A=[];for(let W=0;W<E;W++){let ft=(W+.5)/E*6.283;T.push([Math.cos(ft)*($e+3),0,Math.sin(ft)*($e+3),-ft]);for(let Et=0;Et<9;Et++)for(let J=0;J<11;J++)if(s()<.62){let ct=ft+((J+.5)/11-.5)*(6.283/E)*.93,bt=$e+3+Et*1.4;A.push([Math.cos(ct)*bt,1.7+Et*.85,Math.sin(ct)*bt,-ct-Math.PI/2,.9+s()*.25,[13121309,2774934,15330800,2369581,14129700,2845261,8018586][Math.floor(s()*7)]])}}u(pe(S),h,T);let w=Pe(new ce({vertexColors:!0,roughness:.9}),W=>{W.vertexShader=`uniform float uTime;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 { float k = fract( sin( dot( instanceMatrix[ 3 ].xz, vec2( 12.99, 78.2 ) ) ) * 437.5 ); transformed.y += step( .45, k ) * abs( sin( uTime * ( 3. + k * 3. ) + k * 40. ) ) * .3; }`)},"crowd");u(pe([In(.44,.75,.26,0,.4,0,16777215),In(.23,.25,.23,0,.92,0,13212284)]),w,A,!1);let b=[],R=[In(.7,27,.7,0,13.5,0,5068125),In(.4,3.2,6.4,-.3,27,0,2304045)];for(let W=0;W<6;W++){let ft=W/6*6.283+.5;b.push([Math.cos(ft)*($e+18),0,Math.sin(ft)*($e+18),-ft])}u(pe(R),h,b);let L=[];for(let W=0;W<3;W++)for(let ft=0;ft<6;ft++)L.push(new ne(.08,.7,.8).translate(-.56,26+W,-2.5+ft));let k=new xe({color:new Ut(9,9.6,11)});u(pe(L),k,b,!1);let N=(()=>{let W=[In(12,2.5,2.3,0,1.3,0,16777215)];for(let ft=0;ft<40;ft++)for(let Et of[-1,1])W.push(In(.15,2.2,.08,-5.85+ft*.3,1.3,Et*1.18,15132390));for(let ft of[-6,6])for(let Et of[-1.15,1.15])W.push(In(.2,2.6,.2,ft,1.3,Et,12105912));return W.push(In(12.1,.06,2.4,0,2.6,0,16053492)),pe(W)})();u(N,h,t.boxes.filter(W=>!W.kind).map((W,ft)=>[W.x,0,W.z,W.w>W.d?0:Math.PI/2,1,[11024158,3104646,4156234,12159530,7173243][ft%5]]));let V=new Rs([[-.5,0],[.5,0],[.42,.2],[.16,.42],[.11,1.05],[-.11,1.05],[-.16,.42],[-.42,.2]].map(W=>new gt(...W)));u(us(new Zs(V,{depth:7,bevelEnabled:!1}).translate(0,0,-3.5),11120307),h,t.boxes.filter(W=>W.kind).map(W=>[W.x,0,W.z,W.w>W.d?Math.PI/2:0]));let O=new Rs([new gt(-5.5,0),new gt(5.5,0),new gt(5.5,1.9)]),$=[us(new Zs(O,{depth:6,bevelEnabled:!1}).translate(0,0,-3).rotateY(-Math.PI/2),5001817)],X=Math.atan(1.9/11);for(let W=0;W<5;W++){let ft=-4.4+W*2.2,Et=new ne(5.8,.03,.7).rotateX(-X).translate(0,(ft+5.5)/11*1.9+.015,ft);$.push(us(Et,14852636))}u(pe($),h,t.ramps.map(W=>[W.x,0,W.z,W.yaw]));let ut=pe([us(new ie(.36,.36,1.05,18).translate(0,.53,0),12595226),...[.06,.36,.7,1].map(W=>us(new Ke(.365,.022,5,20).rotateX(Math.PI/2).translate(0,W,0),5904912)),us(new ie(.37,.37,.18,18,1,!0).translate(0,.53,0),15254058)]),pt=u(ut,h,t.barrels.map(W=>[W.x-Je,0,W.z-je]));return pt.frustumCulled=!1,n.visible=!1,{G:n,floor:p,barrels:pt,vc:h,crowd:A.length}}var ta={gun:{name:"Minigun",ammo:140,color:16761370},rocket:{name:"Rockets",ammo:6,color:16730652},mine:{name:"Mines",ammo:4,color:11558143},fix:{name:"Repair",color:3661962}},i_=["Anvil","Magpie","Grit","Tundra","Rook","Cinder","Sleet"],s_=180,sc=class{constructor(t){this.x=t,this.w=new tf,this.view=n_(t.scene,this.w,t.T);let e=this.view.G,n=t.T,s=h=>({value:new Ut(...h)});this.smoke=new zs(e,n.puff,300),this.smoke.m.uniforms.col=s([.045,.045,.05]),this.smoke.g=-1.6,this.fire=new zs(e,n.puff,420),this.fire.m.uniforms.col=s([7,2.3,.45]),this.fire.m.blending=ws,this.fire.g=-1,this.sparks=new zs(e,n.puff,260),this.sparks.m.uniforms.col=s([12,6.5,2]),this.sparks.m.blending=ws,this.sparks.g=9,e.updateMatrixWorld();for(let h of[this.smoke,this.fire,this.sparks])t.scene.add(h.o),h.o.visible=!1;let r=(h,u,d)=>{let f=new Me(h,u,d);return f.frustumCulled=!1,f.count=0,f.visible=!1,t.scene.add(f),f},a=this.view.vc;this.tr=r(new ne(.05,.05,1).translate(0,0,.5),new xe({color:new Ut(9,5.5,1.4)}),48),this.mi=r(Gu(),a,24),this.mn=r(Wu(),a,32),this.sc=r(new Ie(1,1).rotateX(-Math.PI/2),new xe({map:n.blob,blending:Es,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-5}),40),this.sc.renderOrder=53,this.extra=[this.smoke.o,this.fire.o,this.sparks.o,this.tr,this.mi,this.mn,this.sc];let o={gun:Vu().center().scale(1.9,1.9,1.9),rocket:Gu().center().scale(2.3,2.3,2.3),mine:Wu().scale(1.5,1.5,1.5),fix:bp().scale(1.2,1.2,1.2)},l=["gun","rocket","mine","fix"],c=h=>new Ye({transparent:!0,depthWrite:!1,side:de,blending:ws,uniforms:{c:{value:new Ut(h)},t:t.U.uTime},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float t; void main(){ float k = pow( 1. - u.y, 1.8 ) * ( .7 + .3 * sin( u.x * 50.26 + t * 5. ) ); gl_FragColor = vec4( c * 2.4 * k, k ); }"});this.picks=[];for(let h=0;h<12;h++){let u=l[h%4===3?3:h%4],d=h/12*6.283+.13,f=h%2?53:33,p=[Math.cos(d)*f,Math.sin(d)*f],x=ta[u],m=new ze,g=new Ut(x.color);for(;this.w.blocked(p[0]+Je,p[1]+je,2.6)||this.w.ramps.some(M=>Math.hypot(M.x-p[0],M.z-p[1])<8);){let M=Math.atan2(p[1],p[0])+.07,_=Math.hypot(...p);p[0]=Math.cos(M)*_,p[1]=Math.sin(M)*_}m.add(new Xt(new Ke(1.75,.09,10,56).rotateX(Math.PI/2).translate(0,.12,0),new xe({color:g.clone().multiplyScalar(4)})),new Xt(new ie(1.75,1.75,1.7,48,1,!0).translate(0,.9,0),c(x.color)));let y=new Xt(o[u],Xn({vertexColors:!0,roughness:.35,metalness:.3,emissive:g,emissiveIntensity:.55}));y.castShadow=!0,y.position.y=1.3,m.add(y),m.position.set(p[0]+Je,0,p[1]+je),m.visible=!1,t.scene.add(m),this.picks.push({k:u,g:m,ic:y,x:p[0]+Je,z:p[1]+je,t:0})}this.f=[],this.on=!1,this.M=new Gt,this.q=new ye,this.e=new qe(0,0,0,"YXZ"),this.p=new no,this.s=new no,this.scars=0,this.hudT=0}show(t){this.on=t,this.view.G.visible=t;for(let e of this.extra)e.visible=t;for(let e of this.picks)e.g.visible=t}spawn(t){let e=t/8*6.283+.35;return[Je+Math.cos(e)*60,je+Math.sin(e)*60,-e-Math.PI/2]}start(t,e,n){let s=this.x;this.show(!0),this.left=s_,this.shots=[],this.rockets=[],this.mines=[],this.over=!1,this.feed=[],this.firing=!1,this.count=3.2;for(let o of this.w.barrels)o.live=!0,o.bang=!1;this.barrelMx();for(let o of this.picks)o.t=0;this.sc.count=0,this.scars=0;let r=(o,l,c,h,u)=>({v:o,car:l,kit:ei[c],hp:ei[c].hp,ammo:{gun:0,rocket:0,mine:0},cur:null,cool:0,dead:0,kills:0,name:h,ai:u,ctl:{throttle:0,brake:0,steer:0,hand:!1},safe:2,aim:0,by:null,paint:l.M.paint.color.getHex(),acc:0,think:0,stuck:0,tgt:null,bite:0});this.me=r(t,e,n,"You",!1),this.f=[this.me],t.setSpec(this.spec(e.spec,ei[n])),t.reset(...this.spawn(0));let a=Object.keys(ei);for(let o=0;o<7;o++){let l=s.CARS[(o+1)%s.CARS.length],c=a[o%3],h=s.makeCar(l,s.COLORS[(o*3+1)%8]);ki(h,c),s.scene.add(h.root);let u=new s.Vehicle(this.spec(l,ei[c]),this.w);u.reset(...this.spawn(o+1)),this.f.push(r(u,h,c,i_[o],!0))}}spec(t,e){return{...t,power:e.acc,mass:t.mass+e.mass,awd:Math.max(t.awd,.35),grip:t.grip*1.05}}stop(){for(let t of this.f)t.ai&&t.car.dispose();this.f=[],this.show(!1)}scale(t){for(let e of[this.smoke,this.fire,this.sparks])e.m.uniforms.h.value=t}hurt(t,e,n){if(!(t.dead||t.safe>0||this.over||e<=0)&&(t.hp-=e*(1-t.kit.armor)*(t.ai?1:.62),n&&n!==t&&(t.by=n),t.ai||(this.flash=1),t.hp<=0)){t.hp=0,t.dead=4;let s=n&&n!==t?n:t.by;s&&s.kills++,this.say(s?`${s.name} wrecked ${t.name==="You"?"you":t.name}`:`${t.name} wrecked`),this.boom(t.v.x,.7,t.v.z,null,.6),t.v.vy=6.5,t.v.y+=.15,t.v.r+=(Math.random()-.5)*5,t.car.M.paint.color.setHex(723724);for(let r of["head","tail"])t.car.M[r].emissiveIntensity=0;s===this.me?(this.x.flash("Wrecked",1),this.x.sound.beep(990,.25)):t===this.me&&this.x.flash("You are wrecked",2.5)}}say(t){this.feed.unshift([t,5]),this.feed.length=Math.min(4,this.feed.length)}boom(t,e,n,s,r=1){let a=this.x,o=Math.hypot(t-this.me.v.x,n-this.me.v.z),l=()=>Math.random()-.5;a.sound.boom&&a.sound.boom(G(1.2-o/90)),a.shake(G(1-o/32)*r);for(let u=0;u<22;u++)this.fire.emit(t+l()*1.5,e+l(),n+l()*1.5,l()*13,Math.random()*7,l()*13,1.1+Math.random()*1.3,.9,.35+Math.random()*.4);for(let u=0;u<16;u++)this.smoke.emit(t+l()*2,e+Math.random(),n+l()*2,l()*6,1.5+Math.random()*3,l()*6,1.6+Math.random()*1.6,.6,1.4+Math.random()*1.4);for(let u=0;u<26;u++)this.sparks.emit(t,e,n,l()*26,3+Math.random()*11,l()*26,.09,1,.5+Math.random()*.7);let c=this.scars++%40;this.sc.count=Math.min(40,this.scars);let h=4.5*r+1.5;this.sc.setMatrixAt(c,this.M.compose(this.p.set(t,.04,n),this.q.setFromEuler(this.e.set(0,Math.random()*6,0)),this.s.set(h,1,h))),this.sc.instanceMatrix.needsUpdate=!0;for(let u of this.f){let d=u.v.x-t,f=u.v.z-n,p=Math.hypot(d,f),x=8*r;if(p>x||u.dead)continue;let m=1-p/x,g=p>.1?d/p:1,y=p>.1?f/p:0;u.v.vx+=g*m*11*r,u.v.vz+=y*m*11*r,u.v.vy+=m*4.5*r,u.v.r+=(Math.random()-.5)*3*m,a.crumple(u.car,u.v.yaw,-g*1.1,-y*1.6,g,y,15*m,0),this.hurt(u,66*m*r,s)}for(let u of this.w.barrels)u.live&&Math.hypot(u.x-t,u.z-n)<6*r&&(u.bang=!0,u.by=s)}barrelMx(){this.w.barrels.forEach((t,e)=>this.view.barrels.setMatrixAt(e,this.M.makeScale(1,1,1).setPosition(t.x-Je,t.live?0:-5,t.z-je))),this.view.barrels.instanceMatrix.needsUpdate=!0}lock(t,e,n){let s=null,r=1e9;for(let a of this.f){if(a===t||a.dead)continue;let o=a.v.x-t.v.x,l=a.v.z-t.v.z,c=Math.hypot(o,l),h=Math.abs(eo(Math.atan2(o,l)-t.v.yaw));if(c>n||h>e+1.2/c||this.w.ray(t.v.x,t.v.z,o/c,l/c,c)<c-.5)continue;let u=c*(.4+h);u<r&&(r=u,s=a)}return s}shoot(t){if(t.dead||!t.cur||t.cool>0||this.count>0)return;let e=t.v,n=t.lock,s=this.x,r=G(1-Math.hypot(e.x-this.me.v.x,e.z-this.me.v.z)/80),a=e.yaw+t.aim,o=Math.sin(a),l=Math.cos(a),c=e.y+t.car.spec.H+.3;if(t.cur==="gun"){t.cool=.075;let h=a+(Math.random()-.5)*(t.ai?.1:.035),u=Math.sin(h),d=Math.cos(h),f=this.w.ray(e.x,e.z,u,d,85),p=null;for(let y of this.f){if(y===t||y.dead)continue;let M=y.v.x-e.x,_=y.v.z-e.z,E=M*u+_*d;E>0&&E<f&&Math.abs(M*d-_*u)<1.25&&(f=E,p=y)}for(let y of this.w.barrels){let M=y.x-e.x,_=y.z-e.z,E=M*u+_*d;y.live&&E>0&&E<f&&Math.abs(M*d-_*u)<.5&&(f=E,p=null,y.hp=(y.hp??5)-1,y.hp<=0&&(y.bang=!0,y.by=t))}let x=e.x+u*f,m=e.z+d*f,g=p?p.v.y+.6:.8;this.shots.length<48&&this.shots.push([e.x+o*1.3,c,e.z+l*1.3,x,g,m,.055]);for(let y=0;y<3;y++)this.sparks.emit(x-u,g,m-d,-u*5+(Math.random()-.5)*7,2+Math.random()*3,-d*5+(Math.random()-.5)*7,.06,1,.3);this.fire.emit(e.x+o*1.35,c,e.z+l*1.35,e.vx+o*4,0,e.vz+l*4,.28,.9,.06),p&&(this.hurt(p,2.3,t),Math.random()<.22&&s.crumple(p.car,p.v.yaw,-u*.95,-d*1.4,u,d,3.2,0)),s.sound.shot&&s.sound.shot(r)}else if(t.cur==="rocket"){t.cool=.7,this.rockets.push({x:e.x+o*1.6,y:c,z:e.z+l*1.6,yaw:a,t:3,by:t,tgt:n}),s.sound.whoosh&&s.sound.whoosh(r);for(let h=0;h<6;h++)this.smoke.emit(e.x-o,c,e.z-l,-o*5,.5,-l*5,.6,.35,.8)}else t.cool=.6,this.mines.push({x:e.x-Math.sin(e.yaw)*3.2,z:e.z-Math.cos(e.yaw)*3.2,t:.7,by:t,life:45}),this.mines.length>32&&this.mines.shift();--t.ammo[t.cur]<=0&&(t.ammo[t.cur]=0,t.cur=["rocket","gun","mine"].find(h=>t.ammo[h]>0)||null)}swap(t=this.me){let e=["gun","rocket","mine"],n=e.indexOf(t.cur);for(let s=1;s<4;s++)if(t.ammo[e[(n+s)%3]]>0){t.cur=e[(n+s)%3];return}}think(t,e){let n=t.v,s=t.ctl;if(t.think-=e,t.dead||this.count>0){s.throttle=0,s.brake=0,s.hand=!0;return}if(s.hand=!1,t.think<=0||!t.goal||t.goal.v&&t.goal.v.dead||t.goal.k&&t.goal.t>0){t.think=2.5+Math.random()*2.5;let x=m=>this.picks.filter(g=>g.t<=0&&m(g.k)).sort((g,y)=>Math.hypot(g.x-n.x,g.z-n.z)-Math.hypot(y.x-n.x,y.z-n.z))[0];t.goal=t.hp<t.kit.hp*.35&&x(m=>m==="fix")||!t.cur&&x(m=>m!=="fix")||this.f.filter(m=>m!==t&&!m.dead).sort((m,g)=>Math.hypot(m.v.x-n.x,m.v.z-n.z)*(.6+Math.random())-Math.hypot(g.v.x-n.x,g.v.z-n.z)*(.6+Math.random()))[0]}let r=t.goal;if(!r)return;let a=r.v||r,o=r.v?.3:0,l=a.x+(a.vx||0)*o,c=a.z+(a.vz||0)*o,h=Math.hypot(l-n.x,c-n.z),u=Math.atan2(l-n.x,c-n.z),d=0;for(let x of[0,.3,-.3,.65,-.65,1.1,-1.1,1.7,-1.7]){d=x;let m=!0;for(let g of[3.5,6.5,5+n.speed*.75])if(g<h+2&&this.w.blocked(n.x+Math.sin(u+x)*g,n.z+Math.cos(u+x)*g,1.7)){m=!1;break}if(m)break}let f=eo(u+d-n.yaw),p=G(24-Math.abs(f)*13,7,24);t.stuck=n.speed<1.3?t.stuck+e:Math.max(0,t.stuck-e*2),t.stuck>.9&&(t.rev=1.1),t.rev=Math.max(0,(t.rev||0)-e),t.rev&&(t.stuck=0),s.throttle=t.rev?0:n.speed<p?1:0,s.brake=t.rev?1:n.speed>p+5?.8:0,s.steer=G(f*2.4,-1,1)*(t.rev?-1:1),t.cur==="mine"?this.f.some(x=>x!==t&&!x.dead&&Math.hypot(x.v.x-n.x,x.v.z-n.z)<11&&Math.abs(eo(Math.atan2(x.v.x-n.x,x.v.z-n.z)-n.yaw))>2.2)&&this.shoot(t):t.lock&&Math.random()<(t.cur==="gun"?.75:e*1.6)&&this.shoot(t)}collide(t,e,n){let s=t.v,r=e.v,a=s.vx,o=s.vz,l=r.vx,c=r.vz,h=Li(s,r,n);if(h<2)return;let u=Rt.nx,d=Rt.nz,f=-(a*u+o*d),p=l*u+c*d,x=(M,_)=>_*(u*Math.sin(M.yaw)+d*Math.cos(M.yaw))<-.64?1:.5,m=(h-1.5)*1.7,g=G(.5+(f-p)/(2*h+.1)),y=2/(s.im+r.im);this.hurt(e,m*t.kit.ram*y*r.im*(.35+g*x(s,1)),t),this.hurt(t,m*e.kit.ram*y*s.im*(.35+(1-g)*x(r,-1)),e);for(let M=0;M<Math.min(12,h);M++)this.sparks.emit(Rt.x,.6,Rt.z,(Math.random()-.5)*10,2+Math.random()*4,(Math.random()-.5)*10,.07,1,.45);this.x.sound.thump(G(h/14)*G(1-Math.hypot(s.x-this.me.v.x,s.z-this.me.v.z)/60))}update(t,e,n){let s=this.x,r=this.f,a=this.me;if(this.count>0){let l=Math.ceil(this.count);this.count-=t;let c=Math.ceil(this.count);l!==c&&(s.flash(c>0?String(c):"Fight!",.9),s.sound.beep(c>0?440:880,.2))}else this.over||(this.left-=t);this.firing=e;for(let l of r){let c=l.v;l.cool-=t,l.safe-=t,l.lock=l.dead?null:this.lock(l,l.cur==="rocket"?.5:.42,75);let h=l.lock,u=h?G(eo(Math.atan2(h.v.x+h.v.vx*.05-c.x,h.v.z+h.v.vz*.05-c.z)-c.yaw),-.6,.6):0;if(l.aim+=G(u-l.aim,-5*t,5*t),l.dead){if(l.dead-=t,Math.random()<t*26&&this.smoke.emit(c.x,c.y+.9,c.z,(Math.random()-.5)*1.5,2.4,(Math.random()-.5)*1.5,1.1,.5,1.8),Math.random()<t*30&&this.fire.emit(c.x+(Math.random()-.5)*1.3,c.y+.7,c.z+(Math.random()-.5)*2,0,1.6,0,.7,.7,.5),l.dead<=0){l.dead=0,l.hp=l.kit.hp,l.by=null,l.ammo={gun:0,rocket:0,mine:0},l.cur=null,l.safe=2,l.goal=null,l.car.repair(),l.car.M.paint.color.setHex(l.paint);let d=0,f=-1;for(let p=0;p<8;p++){let x=this.spawn(p),m=Math.min(...r.filter(g=>g!==l).map(g=>Math.hypot(g.v.x-x[0],g.v.z-x[1])));m>f&&(f=m,d=p)}c.reset(...this.spawn(d)),c.hits.length=0,l.ai||s.snap()}}else{l.hp<l.kit.hp*.4&&Math.random()<t*14&&this.smoke.emit(c.x+Math.sin(c.yaw)*1.3,c.y+.9,c.z+Math.cos(c.yaw)*1.3,c.vx*.3,1.6,c.vz*.3,.6,.4,1.2);for(let d of this.picks)if(d.t<=0&&Math.hypot(d.x-c.x,d.z-c.z)<2.7){if(d.k==="fix"&&l.hp>=l.kit.hp)continue;d.t=11,l.goal=null,d.k==="fix"?(l.hp=Math.min(l.kit.hp,l.hp+60),l.hp>l.kit.hp*.9&&l.car.repair()):(l.ammo[d.k]=Math.min(ta[d.k].ammo*2,l.ammo[d.k]+ta[d.k].ammo),l.cur=d.k),l.ai||(s.flash(ta[d.k].name,.9),s.sound.beep(740,.12))}}if(l.ai)for(this.think(l,t),l.acc=Math.min(l.acc+t,.1);l.acc>=1/120;)l.acc-=1/120,c.step(1/120,l.ctl);for(let d of c.hits)d[5]&&d[4]>6&&this.hurt(l,(d[4]-6)*1.4,null),l.ai&&s.crumple(l.car,c.yaw,...d);l.ai&&(c.hits.length=0,c.bump=c.landed=0)}for(let l=0;l<r.length;l++)for(let c=l+1;c<r.length;c++)this.collide(r[l],r[c],t);e&&!this.over&&this.shoot(a);let o=!1;for(let l of this.w.barrels)l.bang&&l.live?(l.live=l.bang=!1,l.t=18,l.hp=5,o=!0,this.boom(l.x,.6,l.z,l.by||null,.85),l.by=null):!l.live&&(l.t-=t)<=0&&r.every(c=>Math.hypot(c.v.x-l.x,c.v.z-l.z)>6)&&(l.live=!0,l.bang=!1,o=!0);o&&this.barrelMx();for(let l of this.rockets){l.t-=t,l.tgt&&!l.tgt.dead&&(l.yaw+=G(eo(Math.atan2(l.tgt.v.x-l.x,l.tgt.v.z-l.z)-l.yaw),-2*t,2*t)),l.y=rt(l.y,.8,Math.min(1,t*3));let c=Math.sin(l.yaw),h=Math.cos(l.yaw),u=3;for(let d=0;d<u&&l.t>0;d++)if(l.x+=c*52*t/u,l.z+=h*52*t/u,this.w.inBuilding(l.x,l.z,.2))l.t=-1,this.boom(l.x-c*.8,l.y,l.z-h*.8,l.by,.9);else for(let f of r)if(f!==l.by&&!f.dead&&Math.hypot(f.v.x-l.x,f.v.z-l.z)<1.7){l.t=-1,this.boom(l.x,l.y,l.z,l.by);break}l.t>0&&(this.smoke.emit(l.x-c*.6,l.y,l.z-h*.6,0,.3,0,.32,.4,.9),this.fire.emit(l.x-c*.5,l.y,l.z-h*.5,-c*6,0,-h*6,.3,.9,.1))}this.rockets=this.rockets.filter(l=>l.t>0);for(let l of this.mines)l.t-=t,l.life-=t,l.t<0&&r.some(c=>!c.dead&&Math.hypot(c.v.x-l.x,c.v.z-l.z)<2.3)&&(l.life=-1,this.boom(l.x,.3,l.z,l.by,.9));this.mines=this.mines.filter(l=>l.life>0);for(let l of this.picks){l.t-=t;let c=l.t<=0;l.g.visible=c,c&&(l.ic.rotation.y=n*1.8,l.ic.position.y=1.3+Math.sin(n*2.2+l.x)*.14)}for(let l of this.feed)l[1]-=t;if(this.feed=this.feed.filter(l=>l[1]>0),this.flash=Math.max(0,(this.flash||0)-t*3),this.left<=0&&!this.over){this.over=!0;let l=this.rank(),c=l.indexOf(a)+1;s.done(c,a.kills,l)}}rank(){return[...this.f].sort((t,e)=>e.kills-t.kills||e.hp-t.hp)}draw(t){for(let n of this.f){n.ai&&this.x.poseV(n.car,n.v);let s=n.car;s.gun.visible=n.cur==="gun"&&!n.dead,s.pod.visible=n.cur==="rocket"&&!n.dead,s.turret.rotation.y=n.aim,n.ai&&!n.dead&&(s.M.tail.emissiveIntensity=n.ctl.brake?5:.8,s.M.head.emissiveIntensity=4)}let e=0;this.shots=this.shots.filter(n=>(n[6]-=t)>-t);for(let n of this.shots){let s=n[3]-n[0],r=n[4]-n[1],a=n[5]-n[2],o=Math.hypot(s,r,a);this.tr.setMatrixAt(e++,this.M.compose(this.p.set(n[0],n[1],n[2]),this.q.setFromEuler(this.e.set(-Math.asin(r/o),Math.atan2(s,a),0)),this.s.set(1,1,o)))}this.tr.count=e,this.tr.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.rockets.slice(0,24))this.mi.setMatrixAt(e++,this.M.compose(this.p.set(n.x,n.y,n.z),this.q.setFromEuler(this.e.set(0,n.yaw,n.t*9)),this.s.set(1.2,1.2,1.2)));this.mi.count=e,this.mi.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.mines)this.mn.setMatrixAt(e++,this.M.makeTranslation(n.x,0,n.z));this.mn.count=e,this.mn.instanceMatrix.needsUpdate=!0,this.smoke.update(t),this.fire.update(t),this.sparks.update(t)}hud(t,e,n){let s=this.me,r=n("#marks");if(!r.children.length)for(let o=0;o<7;o++)r.insertAdjacentHTML("beforeend",'<div class="mk"><b></b><i><u></u></i></div>');if(this.f.slice(1).forEach((o,l)=>{let c=r.children[l],h=this.p.set(o.v.x,o.v.y+2.1,o.v.z),u=h.distanceTo(e.position);h.project(e);let d=!o.dead&&h.z<1&&Math.abs(h.x)<1.1&&u<90;c.style.display=d?"":"none",d&&(c.style.transform=`translate(${(h.x+1)/2*innerWidth}px,${(1-h.y)/2*innerHeight}px) translate(-50%,-100%)`,c.classList.toggle("lock",s.lock===o&&!!s.cur),c.lastChild.firstChild.style.transform=`scaleX(${o.hp/o.kit.hp})`,c.firstChild.textContent!==o.name&&(c.firstChild.textContent=o.name))}),n("#hurt").style.opacity=this.flash*.7,(this.hudT+=t)<.08)return;this.hudT=0;let a=s.cur&&ta[s.cur];n("#hp").style.transform=`scaleX(${s.hp/s.kit.hp})`,n("#hp").classList.toggle("low",s.hp<s.kit.hp*.35),n("#wname").textContent=s.dead?`Back in ${Math.ceil(s.dead)}`:a?a.name:"No weapon",n("#wammo").textContent=a&&!s.dead?s.ammo[s.cur]:"",n("#fire").disabled=!a||!!s.dead,n("#whint").textContent=a?["gun","rocket","mine"].filter(o=>s.ammo[o]>0).length>1?"Q switches weapon":"E or left click to fire":"Drive into a glowing circle",n("#feed").innerHTML=this.feed.map(o=>`<p>${o[0]}</p>`).join(""),n("#board").innerHTML=this.rank().slice(0,5).map(o=>`<li${o===s?' class="me"':""}><span>${o.name}</span><b>${o.kills}</b></li>`).join("")}map(t,e){let n=this.me.v,s=e/95;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-1,0,7),t.fillStyle="#20262d",t.fill(),t.clip(),t.translate(e/2,e*.62),t.rotate(n.yaw+Math.PI),t.scale(s,s),t.translate(-n.x+Je,-n.z+je),t.fillStyle="#59626d",t.beginPath(),t.arc(0,0,$e,0,7),t.fill(),t.fillStyle="#1d5b72",t.beginPath(),t.arc(vi.px,vi.pz,vi.r*.86,0,7),t.fill(),t.fillStyle="#c9b8a4";for(let a of this.w.boxes)t.fillRect(a.x0,a.z0,a.w,a.d);let r=(a,o,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(a-Je,o-je,l,0,7),t.fill()};for(let a of this.picks)a.t<=0&&r(a.x,a.z,1.9,"#"+ta[a.k].color.toString(16).padStart(6,"0"));for(let a of this.f)a!==this.me&&!a.dead&&(r(a.v.x,a.v.z,2.7,"#111"),r(a.v.x,a.v.z,2,"#fff"));t.restore()}};var ea=class extends $l{constructor(t,e,n,s,r,a,o,l={}){let c=sr[te.level]||sr.normal,h=!!l.race;super(t,n,s,r,o*a*(h?c.skill:1)/9.81,{world:v.openWorld,power:h?c.power:1,band:c.band,...l}),this.skill=a,this.car=os(t,e,{fancy:v.q.fancy}),v.scene.add(this.car.root)}draw(){let t=this.ph,e=this.car;for(let s of t.hits)ar(e,t.yaw,...s);t.hits.length=0,t.bump=t.landed=0;let n=Math.hypot(this.x-v.cam.position.x,this.z-v.cam.position.z);if(e.root.visible=n<900,!!e.root.visible){if(n>62?e.far(!0):n<52&&e.far(!1),this.far){let s=v.openWorld.ground(t.x,t.z,this.q).h,r=v.openWorld.ground(t.x+Math.sin(t.yaw)*2,t.z+Math.cos(t.yaw)*2,this.q).h;rc(e,t.x,s,t.z,t.yaw,Math.atan((r-s)/2),0,0,0,0)}else na(e,t);e.M.tail.emissiveIntensity=this.brk?5:.8,e.M.head.emissiveIntensity=st.lamp?9:3}}dispose(){this.car.dispose()}},Up=new ye,r_=new qe(0,0,0,"YXZ");function rc(i,t,e,n,s,r,a,o,l,c,h=0){i.root.position.set(t,e,n),i.root.quaternion.setFromEuler(r_.set(-r,s,h)),i.body.rotation.set(o,0,a);for(let u of i.wheels){let d=u.userData;u.rotation.y=d.front?c:0,d.spin.rotation.x=l}}function ef(){v.rivals.forEach(i=>i.dispose()),v.rivals=[]}function na(i,t){i.vx=t.vx,i.vz=t.vz,rc(i,t.x,t.y,t.z,t.yaw,t.pitch,0,0,0,t.steer,t.roll),i.wheels.forEach((e,n)=>{e.userData.spin.rotation.x=t.wh[n].rot,e.position.y=e.userData.base+t.wh[n].off})}function Np(){let i=v.player,t=v.cops,e=v.rivals,n=v.world;for(let s=0;s<t.length;s++){Li(i,t[s].v);for(let r=s+1;r<t.length;r++)Li(t[s].v,t[r].v)}for(let s=0;s<e.length;s++)if(!e[s].far){Li(i,e[s].ph);for(let r=s+1;r<e.length;r++)e[r].far||Li(e[s].ph,e[r].ph)}if(n.slabs)for(let s of n.slabs)s.awake&&s.step(1/120,n)}function ar(i,t,e,n,s,r,a,o){let l=Math.sin(t),c=Math.cos(t),h=i.dent(e*c-n*l,o?.6:.58,e*l+n*c,s*c-r*l,s*l+r*c,a,o);return i.loose.length&&st.debris.take(i),h}var ia=[[.44,0],[.52,.09],[.6,.01],[.68,.01],[.76,.09],[.84,0]],kp=new Gt,Fp=new z(0,1,0),Bp=new ye,Op=new z,Hp=new z(1,1,1),ac=class{constructor(t,e,n){this.w=e,this.parked=n,this.tris=0;let s=Xn({color:10134443,metalness:.75,roughness:.42,side:de});this.runs=e.rails.map(r=>{let a=r.J.length,o=[];for(let d=0;d+1<a;d++)for(let f=0;f+1<ia.length;f++){let p=d*ia.length+f,x=p+ia.length;o.push(p,x,p+1,p+1,x,x+1)}let l=new se;l.setAttribute("position",new ee(new Float32Array(a*ia.length*3),3)),l.setIndex(o);let c=new Xt(l,s),h=new Me(new ne(.1,2.2,.14).translate(0,-.4,0),s,a),u={run:r,o:c,posts:h};return this.shape(u),l.computeBoundingSphere(),l.boundingSphere.radius+=1,c.castShadow=h.castShadow=!1,c.receiveShadow=!0,h.computeBoundingSphere(),t.add(c,h),this.tris+=o.length/3+a*12,u})}shape(t){let{J:e,L:n}=t.run,s=t.o.geometry.attributes.position,r=ia.length;e.forEach((a,o)=>{let l=n[Math.max(0,o-1)],c=n[Math.min(n.length-1,o)],h=l.nx+c.nx,u=l.nz+c.nz,d=Math.hypot(h,u)||1;h/=d,u/=d;let f=Math.abs(l.out)>Math.abs(c.out)?l.out:c.out,p=a[0]+h*f,x=a[2]+u*f,m=Math.abs(f)*.22;ia.forEach(([g,y],M)=>s.setXYZ(o*r+M,p+h*y,a[1]+g-m,x+u*y)),t.posts.setMatrixAt(o,kp.compose(Op.set(p-h*.09,a[1]-m,x-u*.09),Bp.setFromAxisAngle(Fp,Math.atan2(h,u)),Hp))}),s.needsUpdate=t.posts.instanceMatrix.needsUpdate=!0,t.o.geometry.computeVertexNormals()}place(t){this.parked.setMatrixAt(t.i,kp.compose(Op.set(t.x,t.y,t.z),Bp.setFromAxisAngle(Fp,t.yaw),Hp)),this.parked.instanceMatrix.needsUpdate=!0}update(){for(let t of this.runs){let e=!1;for(let n of t.run.L)n.bent&&(e=!0,n.bent=!1);e&&this.shape(t)}for(let t of this.w.slabs)t.moved&&(this.place(t),t.moved=!1)}reset(){for(let t of this.runs){let e=!1;for(let n of t.run.L)n.out&&(n.out=0,e=!0);e&&this.shape(t)}for(let t of this.w.slabs)(t.x!==t.home[0]||t.z!==t.home[1])&&(t.rest(),this.place(t));this.w.rev++}};var a_=14,Vp={},o_=new ye,l_=new z,oc=class{constructor(t){this.scene=t,this.live=[]}take(t,e=0){for(let{name:n,out:s}of t.loose){let r=new ze,a=new pi,o=new z;for(let[h]of s)h.computeBoundingBox(),a.union(h.boundingBox);a.getCenter(o);let l=a.getSize(new z);for(let[h,u]of s){h.translate(-o.x,-o.y,-o.z);let d=u.clone();d.onBeforeCompile=u.onBeforeCompile,d.customProgramCacheKey=u.customProgramCacheKey;let f=new Xt(h,d);f.castShadow=!0,r.add(f)}t.root.updateWorldMatrix(!0,!1),r.position.copy(o).applyMatrix4(t.root.matrixWorld),r.quaternion.copy(t.root.quaternion),this.scene.add(r);let c=new z(o.x,0,o.z).normalize().applyQuaternion(t.root.quaternion);this.live.push({o:r,name:n,t:0,h:Math.min(l.x,l.y,l.z)/2+.02,vx:t.vx*.7+c.x*3,vy:2+Math.random()*2,vz:t.vz*.7+c.z*3,w:new z(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(14)}),this.live.length>a_&&this.drop(this.live.shift())}t.loose.length=0}drop(t){t.o.removeFromParent();for(let e of t.o.children)e.geometry.dispose(),e.material.dispose()}update(t,e){if(!(!this.live.length||!t))for(let n=this.live.length-1;n>=0;n--){let s=this.live[n],r=s.o.position;if((s.t+=t)>25){this.drop(s),this.live.splice(n,1);continue}if(s.rest)continue;s.vy-=9.81*t,r.x+=s.vx*t,r.y+=s.vy*t,r.z+=s.vz*t;let a=s.w.length();a>.01&&s.o.quaternion.premultiply(o_.setFromAxisAngle(l_.copy(s.w).divideScalar(a),a*t));let o=e.ground(r.x,r.z,Vp).h+s.h;if(r.y<o){r.y=o,s.vy<0&&(s.vy*=-.3);let l=Math.exp(-(Vp.surf===2?.8:3.5)*t);s.vx*=l,s.vz*=l,s.w.multiplyScalar(Math.exp(-5*t)),Math.hypot(s.vx,s.vz)<.2&&a<.5&&Math.abs(s.vy)<.4&&(s.rest=!0)}}}clear(){this.live.forEach(t=>this.drop(t)),this.live.length=0}};function sa(i,t){v.modeK=i;let e=Bi[i].maps;v.mapK=e.includes(t)?t:e[0],v.event=i==="race"?v.mapK:i,te.mode=v.modeK,te.map=v.mapK,Rn(),v.state==="menu"&&af()}function c_(i){sa(Bi[v.modeK].maps.includes(i)?v.modeK:i==="arena"?"demo":"race",i)}var h_={home:"Frostline",modes:"Modes",maps:"Maps",cars:"Garage",settings:"Settings"};function fs(i){v.viewK=i,Be("[data-panel]").forEach(e=>{e.hidden=e.dataset.panel!==i}),mt("#title").textContent=h_[i],mt("#back").hidden=i==="home",mt("#menu").dataset.view=i,mt("#go").hidden=i==="home"||i==="settings",mt("#go").textContent=v.flow&&i!=="cars"?"Next":"Start race",(!v.flow||i==="cars")&&(mt("#go").textContent=v.modeK==="race"?"Start race":`Start ${Bi[v.modeK].name.toLowerCase()}`),i==="cars"?so():(v.world.garage||!st.spot||i==="home")&&((v.world!==v.openWorld||!st.home)&&Yp(),st.home=!0),ki(v.car,v.modeK==="demo"&&i!=="cars"?v.kit:null),af();let t=mt(`[data-panel=${i}] [aria-pressed=true]`)||mt(`[data-panel=${i}] button`);t&&t.focus({preventScroll:!0})}function af(){Be("[data-mode]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.mode===v.modeK)),Be("[data-map]").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.map===v.mapK),i.classList.toggle("off",!Bi[v.modeK].maps.includes(i.dataset.map))}),mt("#modetext").textContent=Bi[v.modeK].text,Be(".best").forEach(i=>{i.textContent=$p()}),mt("#maptext").textContent=tr[v.mapK].text,mt("#kits").hidden=v.modeK!=="demo",mt("#sum").textContent=`${Bi[v.modeK].name}, ${tr[v.mapK].name}, ${Re[v.carI].name}`,v.viewK!=="home"&&v.viewK!=="settings"&&!(v.flow&&v.viewK!=="cars")&&(mt("#go").textContent=v.modeK==="race"?"Start race":`Start ${Bi[v.modeK].name.toLowerCase()}`)}function Gp(){if(v.viewK==="home")return;let i=["modes","maps","cars"],t=i.indexOf(v.viewK);v.flow&&t>0?fs(i[t-1]):(v.flow=!1,fs("home"))}function nf(){let i=["modes","maps","cars"],t=i.indexOf(v.viewK);v.flow&&t<2?fs(i[t+1]):or(v.event)}function Wp(i){if(i.code==="Escape"||i.code==="Backspace"){Gp();return}let t=[...Be(`[data-panel=${v.viewK}] button`),mt("#go")].filter(a=>a.offsetParent),e=t.indexOf(document.activeElement),n={ArrowUp:-1,KeyW:-1,ArrowDown:1,KeyS:1}[i.code]||0,s={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[i.code]||0;if(s&&v.viewK==="cars"){i.preventDefault(),rf(s);return}if(v.viewK==="maps"&&s&&(n=s),!n||!t.length)return;i.preventDefault();let r=t[(e+n+t.length)%t.length];r.focus(),(r.dataset.mode||r.dataset.map||r.dataset.car)&&r.click()}function sf(i){i===v.carI&&v.car||(v.carI=i,v.colI=-1,cc(),v.world.garage&&so(),io(),af())}function rf(i){sf(xi[(xi.indexOf(v.carI)+i+xi.length)%xi.length])}function Xp(){mt("#kits .row").innerHTML=Object.entries(ei).map(([i,t])=>`<button data-kit="${i}" aria-pressed="${i===v.kit}">${t.name}</button>`).join(""),mt("#kits p").textContent=ei[v.kit].text,Be("[data-kit]").forEach(i=>{i.onclick=()=>{v.kit=te.kit=i.dataset.kit,Rn(),ki(v.car,v.kit),Xp()}})}function io(){let i=Re[v.carI],t=Math.max(...Re.map(o=>o.top)),e=Re.map(vp),n=e[v.carI],s=o=>Math.min(...e.map(l=>l[o])),r=Ui(i);mt("#cname").textContent=i.name,mt("#ckind").textContent=i.kind,mt("#cspec").textContent=`${i.engine}, ${r.drive}, ${i.gears.length} gears, ${i.mass} kg`;let a=[["Top speed",i.top/t,`${Math.round(i.top*3.6)} km/h`],["0-100 km/h",s("t100")/n.t100,`${n.t100.toFixed(1)} s`],["Power",n.hp/Math.max(...e.map(o=>o.hp)),`${Math.round(n.hp)} hp`],["100-0 km/h",s("stop")/n.stop,`${Math.round(n.stop)} m`],["Road grip",(i.grip-.7)/.52,""],["Ice grip",i.ice/1.4,""]];mt("#stats").innerHTML=a.map(([o,l,c])=>`<div><span>${o}</span><em><u style="transform:scaleX(${G(l)})"></u></em><small>${c}</small></div>`).join(""),Be("[data-col]").forEach(o=>o.setAttribute("aria-pressed",+o.dataset.col===v.colI)),mt("#classes").innerHTML=qa.map(o=>`<button data-cls="${o}" aria-pressed="${o===i.cls}">${o}</button>`).join(""),Be("[data-cls]").forEach(o=>{o.onclick=()=>sf(xi.find(l=>Re[l].cls===o.dataset.cls))}),mt("#carlist").innerHTML=xi.filter(o=>Re[o].cls===i.cls).map(o=>`<button data-car="${o}" aria-pressed="${o===v.carI}">${Re[o].name}</button>`).join(""),Be("[data-car]").forEach(o=>{o.onclick=()=>{let l=+o.dataset.car;sf(l);let c=mt(`[data-car="${l}"]`);c&&c.focus()}})}function u_(i){let n=document.createElement("canvas");n.width=256,n.height=144;let s=n.getContext("2d"),r=v.openWorld;if(i==="arena"){s.fillStyle="#28303a",s.fillRect(0,0,256,144),s.translate(256/2,144/2),s.scale(.92,.92);for(let y=0;y<5;y++)s.strokeStyle=y%2?"#59636e":"#a2442a",s.lineWidth=5,s.beginPath(),s.arc(0,0,88-y*6,0,7),s.stroke();s.fillStyle="#737c86",s.beginPath(),s.arc(0,0,62,0,7),s.fill(),s.fillStyle="#d8b48e";for(let y of v.demo.w.boxes)s.fillRect(y.x0*.9,y.z0*.9,y.w,y.d);return n}let a=r.paths[i],o=1e9,l=-1e9,c=1e9,h=-1e9;for(let y=0;y<a.n;y++)o=Math.min(o,a.p[y*2]),l=Math.max(l,a.p[y*2]),c=Math.min(c,a.p[y*2+1]),h=Math.max(h,a.p[y*2+1]);let u=Math.max((l-o)/256,(h-c)/144)*1.22,d=(o+l)/2,f=(c+h)/2,p=y=>(y-d)/u+256/2,x=y=>(y-f)/u+144/2,m=s.createImageData(256,144);for(let y=0;y<144;y++)for(let M=0;M<256;M++){let _=(M-128)*u+d,E=(y-144/2)*u+f;if(Math.abs(_)>zt-12||Math.abs(E)>zt-12){m.data.set([58,68,80,255],(y*256+M)*4);continue}let S=r.raw(_,E),T=(r.raw(_-10,E-10)-r.raw(_+10,E+10))*3,A=r.dens[G(Math.round((E+zt)/4),0,oe-1)*oe+G(Math.round((_+zt)/4),0,oe-1)]/255;m.data.set(S<0?[70,132,156,255]:[G(150-T-A*88,24,235),G(162-T-A*72,34,240),G(176-T-A*84,40,246),255],(y*256+M)*4)}s.putImageData(m,0,0),s.fillStyle="#4c545e",s.fillRect(p(Pt.x0),x(Pt.z0),(Pt.x1-Pt.x0)/u,(Pt.z1-Pt.z0)/u),s.fillStyle="#c4b5a3";for(let y of r.boxes)y.solid&&s.fillRect(p(y.x0),x(y.z0),(y.x1-y.x0)/u,(y.z1-y.z0)/u);let g=(y,M,_,E,S)=>{s.strokeStyle=E,s.lineWidth=S,s.lineJoin="round",s.beginPath();for(let T=0;T<M;T++)s.lineTo(p(y[T*2]),x(y[T*2+1]));_&&s.closePath(),s.stroke()};for(let y of r.roads)g(y.a,y.n,y.closed,"#2b3038",2);return g(a.p,a.n,a.closed,"#101419",6),g(a.p,a.n,a.closed,"#ff5a1f",3.4),s.fillStyle="#fff",s.beginPath(),s.arc(p(a.p[0]),x(a.p[1]),4,0,7),s.fill(),n}function qp(){v.modeK=Bi[te.mode]?te.mode:"race",sa(v.modeK,tr[te.map]?te.map:"city"),Xp(),mt("#modes").innerHTML=Object.entries(Bi).map(([t,e])=>`<button data-mode="${t}">${e.name}</button>`).join(""),Be("[data-mode]").forEach(t=>{t.onclick=()=>{sa(t.dataset.mode,v.mapK),ki(v.car,v.modeK==="demo"?v.kit:null)},t.ondblclick=nf}),mt("#maps").innerHTML=Object.entries(tr).map(([t,e])=>`<button data-map="${t}"><span>${e.name}</span></button>`).join(""),Be("[data-map]").forEach(t=>{t.prepend(u_(t.dataset.map)),t.onclick=()=>c_(t.dataset.map),t.ondblclick=nf}),mt("#m-start").onclick=()=>or(v.event),mt("#m-new").onclick=()=>{v.flow=!0,fs("modes")},Be("[data-goto]").forEach(t=>{t.onclick=()=>{v.flow=!1,fs(t.dataset.goto)}}),mt("#back").onclick=Gp,mt("#go").onclick=nf,mt("#prev").onclick=()=>rf(-1),mt("#next").onclick=()=>rf(1),mt("#colors").innerHTML=Ni.map((t,e)=>`<button data-col="${e}" aria-label="Paint ${e+1}" style="background:#${t.toString(16).padStart(6,"0")}"></button>`).join(""),Be("[data-col]").forEach(t=>{t.onclick=()=>{v.colI=+t.dataset.col,v.car.M.paint.color.set(Ni[v.colI]),te.color=v.colI,Rn(),io()}}),Be(".times").forEach(t=>{t.innerHTML=Object.entries(ai).map(([e,n])=>`<button data-time="${e}">${n.name}</button>`).join("")}),Be("[data-time]").forEach(t=>{t.onclick=()=>Ns(t.dataset.time),t.setAttribute("aria-pressed",t.dataset.time===v.time)}),mt("#slowno").onclick=()=>{mt("#slow").hidden=!0},mt("#slowyes").onclick=()=>mt("[data-q=low]").click(),mt("#quality").innerHTML=Object.entries($a).map(([t,e])=>`<button data-q="${t}" aria-pressed="${t===v.qk}">${e.name}</button>`).join(""),Be("[data-q]").forEach(t=>{t.onclick=()=>{te.quality=t.dataset.q,Rn(),location.search="",location.search||location.reload()}}),mt("#gearbox").innerHTML=[["auto","Automatic"],["manual","Manual"]].map(([t,e])=>`<button data-gb="${t}" aria-pressed="${t===(te.gearbox==="manual"?"manual":"auto")}">${e}</button>`).join(""),Be("[data-gb]").forEach(t=>{t.onclick=()=>{te.gearbox=t.dataset.gb,Rn(),lc(),Be("[data-gb]").forEach(e=>e.setAttribute("aria-pressed",e===t))}}),mt("#level").innerHTML=Object.entries(sr).map(([t,e])=>`<button data-lv="${t}" aria-pressed="${t===(sr[te.level]?te.level:"normal")}">${e.name}</button>`).join(""),Be("[data-lv]").forEach(t=>{t.onclick=()=>{te.level=t.dataset.lv,Rn(),Be("[data-lv]").forEach(e=>e.setAttribute("aria-pressed",e===t))}}),mt("#aids").innerHTML=[["abs","ABS"],["tc","Traction control"]].map(([t,e])=>`<label><input type="checkbox" data-aid="${t}"${te[t]!==!1?" checked":""}>${e}</label>`).join(""),Be("[data-aid]").forEach(t=>{t.onchange=()=>{te[t.dataset.aid]=t.checked,Rn(),lc()}});let i={reflections:"Planar reflections",dynamic:"Live car reflections",ripples:"Water ripples",shadows:"Soft shadows",sss:"Subsurface scattering",normals:"Normal maps",particles:"Particles",ao:"Ambient occlusion",vol:"Volumetric light",blur:"Motion blur",bloom:"Bloom",grade:"Colour grading"};mt("#fx").innerHTML=Object.entries(i).map(([t,e])=>`<label><input type="checkbox" data-fx="${t}" checked>${e}</label>`).join(""),Be("[data-fx]").forEach(t=>{t.onchange=()=>of(t.dataset.fx,t.checked?1:0)}),mt("#resume").onclick=()=>lf(!1),mt("#restart").onclick=()=>or(v.event),mt("#quit").onclick=ra,mt("#again").onclick=()=>or(v.event),mt("#rmenu").onclick=ra,io()}function of(i,t){Ya[i]=t,i in v.post.on&&(v.post.on[i]=t),i==="reflections"&&(v.lakes.on=!!t,pn.uRefl.value=t,v.lakes.dirty=!0),i==="dynamic"&&(st.dyn.on=!!t),i==="ripples"&&(st.rip.on=!!t),i==="sss"&&(pn.uSSS.value=t),i==="normals"&&(pn.uNrm.value=t),i==="shadows"&&(v.sun.castShadow=!!t)}addEventListener("keydown",i=>{if(!(i.repeat&&!/Arrow|Space/.test(i.code))){if(Mn[i.code]=!0,/Arrow|Space/.test(i.code)&&v.state!=="menu"&&i.preventDefault(),v.state==="menu"){Wp(i);return}if(i.code==="KeyR"&&jp(),i.code==="KeyQ"&&v.world.arena&&v.demo.swap(),i.code==="KeyF"&&!v.world.arena&&(v.car.repair(),Dn("Repaired")),i.code==="KeyC"&&(v.camMode=(v.camMode+1)%3,st.snapCam=!0),i.code==="KeyX"&&cf(1),i.code==="KeyZ"&&cf(-1),i.code==="KeyT"){let t=Object.keys(ai);Ns(t[(t.indexOf(v.time)+1)%t.length]),Dn(ai[v.time].name)}(i.code==="Escape"||i.code==="KeyP")&&lf(v.state!=="pause")}});addEventListener("keyup",i=>{Mn[i.code]=!1});addEventListener("blur",()=>{for(let i in Mn)Mn[i]=!1});addEventListener("pointerdown",i=>{i.button===0&&v.world&&v.world.arena&&v.state==="drive"&&(v.trigger=!0,i.target.id==="fire"&&i.preventDefault())});for(let i of["pointerup","pointercancel","blur"])addEventListener(i,()=>{v.trigger=!1});var Kp=()=>{let i=navigator.getGamepads&&[...navigator.getGamepads()].find(t=>t&&t.connected&&t.buttons.length>7);return st.fire||v.trigger||!!Mn.KeyE||!!(i&&(i.buttons[2].pressed||i.buttons[5].pressed))},cf=i=>{v.state==="drive"&&v.player.manual&&v.player.shift(i)},Zp=[!1,!1];function lf(i){i&&v.state!=="pause"&&v.state!=="done"?(st.was=v.state,v.state="pause",mt("#pset").append(mt("#settings")),mt("#pause").hidden=!1):!i&&v.state==="pause"&&(v.state=st.was,mt("#pause").hidden=!0)}function Jp(i){let t=Mn.KeyW||Mn.ArrowUp?1:0,e=Mn.KeyS||Mn.ArrowDown?1:0,n=(Mn.KeyA||Mn.ArrowLeft?1:0)-(Mn.KeyD||Mn.ArrowRight?1:0),s=!!Mn.Space,r=!1,a=navigator.getGamepads&&[...navigator.getGamepads()].find(o=>o&&o.connected&&o.buttons.length>7);if(a){let o=a.axes[0];Math.abs(o)>.12&&(n=-Math.sign(o)*Math.pow((Math.abs(o)-.12)/.88,1.4),r=!0),t=Math.max(t,a.buttons[7].value),e=Math.max(e,a.buttons[6].value),s=s||a.buttons[0].pressed,[3,1].forEach((l,c)=>{let h=a.buttons[l].pressed;h&&!Zp[c]&&cf(c?-1:1),Zp[c]=h})}st.auto&&({th:t,br:e,st:n,hb:s}=st.auto(i)),v.world.arena&&(v.demo.me.dead||v.demo.count>0)&&(t=0,e=0,n=0,s=!0),v.race&&v.race.finish&&(t=0,e=.5),Ln.throttle=t,Ln.brake=e,Ln.hand=s,Ln.steer=r?n:Ln.steer+G(n-Ln.steer,-(n?4.2:6)*i,(n?4.2:6)*i)}function hf(){v.mode=null,v.world.arena&&d_();for(let i of v.cops)i.car.dispose();v.cops=[],v.ghost&&v.ghost.car&&v.ghost.car.dispose(),v.ghost=null,yn.siren(0),mt("#pos").style.fontSize=""}function Qp(){if(v.ghost={rec:[],play:te[ro()]&&te[ro()].d,t:0,n:0},v.ghost.play){v.ghost.car=os(Re[te[ro()].c]||Re[0],10476799);for(let i of Object.values(v.ghost.car.M))i.transparent=!0,i.opacity=.32,i.depthWrite=!1;v.ghost.car.root.traverse(i=>{i.castShadow=!1}),v.scene.add(v.ghost.car.root)}}function t0(){let i=v.player,t=(l,c)=>Math.round(l*c)/c;!v.race.finish&&v.race.t>=v.ghost.n*.2&&(v.ghost.n++,v.ghost.rec.push(t(i.x,10),t(i.y,100),t(i.z,10),t(i.yaw,1e3)));let e=v.ghost.play;if(!e)return;let n=v.race.t/.2,s=Math.min(e.length/4-2,Math.floor(n)),r=G(n-s),a=s*4,o=a+4;rc(v.ghost.car,rt(e[a],e[o],r),rt(e[a+1],e[o+1],r),rt(e[a+2],e[o+2],r),e[a+3]+Math.atan2(Math.sin(e[o+3]-e[a+3]),Math.cos(e[o+3]-e[a+3]))*r,0,0,0,n*9,0)}function aa(i,t){if(v.world!==i){if(v.world===v.openWorld)for(let e of st.open)e.userData.show=e.visible,e.visible=!1;if(v.world.garage&&v.garage.show(!1),v.world=v.player.w=i,i===v.openWorld){for(let e of st.open)e.visible=e.userData.show;v.forest.last.set(1e9,0)}i.garage&&v.garage.show(!0),v.lakes.arena=t||null,Ns(v.time),st.dyn.full=!0,v.tracks.clear()}}function f_(){aa(v.demo.w,v.demo.view.floor),v.demo.start(v.player,v.car,v.kit),mt("#demo").hidden=!1,mt("#racebox").hidden=!1,st.dyn.full=!0,st.snapCam=!0,v.camYaw=v.player.yaw}function d_(){let i=v.demo.me;i&&i.car.M.paint.color.setHex(i.paint),v.demo.stop(),aa(v.openWorld),v.player.setSpec(Re[v.carI]),v.car.gun&&(v.car.gun.visible=v.car.pod.visible=!1),mt("#demo").hidden=!0}function e0(i,t,e){let n=te.best_kills||0;t>n&&(te.best_kills=t,Rn()),hc(i===1?"Last word: you won":`Finished ${i} of ${e.length}`,`${t} wrecked`,t>n?"New personal best":`Best ${n}. ${e[0].name} led with ${e[0].kills}.`)}function n0(i,t){let e={};v.mode={k:i,left:t.mode,score:0,chain:0,mult:1,heat:0,next:4,trail:[],tn:0},mt("#racebox").hidden=!1,mt("#pos").style.fontSize="52px",v.state="drive",i==="demo"?f_():i==="drift"?(v.player.reset(-420,300,1.2),v.player.vx=Math.sin(1.2)*13,v.player.vz=Math.cos(1.2)*13,Dn("Drift!",1.5)):(v.world.paths.city.at(40,e),v.player.reset(e.x,e.z,e.yaw),Dn("Run!",1.5))}function hc(i,t,e){v.state="done",mt("#rtitle").textContent=i,mt("#rtime").textContent=t,mt("#rbest").textContent=e,mt("#result").hidden=!1}function i0(i){let t=v.player,e=v.mode;if(e.k==="demo"){v.demo.update(i,Kp(),v.clock),mt("#rt").textContent=Fi(Math.max(0,v.demo.left)),mt("#pos").textContent=v.demo.me?v.demo.me.kills:0,mt("#lap").textContent="wrecked";return}if(e.left-=i,mt("#rt").textContent=Fi(Math.max(0,e.left)),e.k==="drift"){let s=t.speed>4&&t.vF>0?Math.abs(Math.atan2(t.vS,t.vF)):0;if(s>.16&&s<1.5&&!t.air&&t.surf===2?(e.chain+=s*t.speed*i*22,e.hold=.9,e.mult=1+Math.min(4,Math.floor(e.chain/350))):e.chain&&(e.hold-=i)<=0&&(e.score+=Math.round(e.chain*e.mult),Dn(`+${Math.round(e.chain*e.mult)}`,1),e.chain=0,e.mult=1),t.hits.length&&(e.chain=0,e.mult=1),mt("#pos").textContent=e.score,mt("#lap").textContent=e.chain?`Slide ${Math.round(e.chain)} x${e.mult}`:"Slide to score",e.left<=0){e.score+=Math.round(e.chain*e.mult);let a=te.best_score||0;e.score>a&&(te.best_score=e.score,Rn()),hc("Time up",String(e.score),e.score>a?"New high score":`Best ${a}`)}return}if((e.tn+=i)>.12&&(e.tn=0,e.trail.push(t.x,t.z),e.trail.length>700)){e.trail.splice(0,2);for(let s of v.cops)s.ti=Math.max(0,s.ti-2)}(e.next-=i)<0&&v.cops.length<4&&(e.next=24,p_(),Dn(v.cops.length>1?"More units":"Police!",1.4));let n=1e9;for(let s of v.cops)m_(s,i),n=Math.min(n,Math.hypot(s.v.x-t.x,s.v.z-t.z));if(e.heat=G(e.heat+(n<7.5&&t.speed<4?i/3:-i/2)),mt("#pos").textContent=`${v.cops.length} unit${v.cops.length===1?"":"s"}`,mt("#lap").textContent=e.heat>.02?`Busted ${Math.round(e.heat*100)}%`:n<1e8?`Nearest ${Math.round(n)} m`:"Get moving",yn.siren(v.cops.length?G(1-n/130):0),e.heat>=1){let s=Za.chase.mode-e.left;yn.siren(0),hc("Busted",Fi(s),"You were boxed in. Keep moving.")}else e.left<=0&&(yn.siren(0),hc("You got away",`${v.cops.length} units`,`Damage ${Math.round(v.car.damage*100)}%`))}function p_(){let i=v.mode.trail,t=Math.max(0,i.length-90-v.cops.length*8)&-2,e=Re[4-v.cops.length%2],n={v:new zi({...e,power:.3/(Ui(e).hp/e.mass),grip:e.grip*1.08,ice:1.3,awd:.45,drift:.8},v.world),car:os(e,15922422),ti:t,stuck:0,ctl:{}},s=new ze;n.red=new xe,n.blue=new xe;for(let[a,o]of[[-1,n.red],[1,n.blue]]){let l=new Xt(new ne(.5,.12,.24),o);l.position.set(a*.28,e.H+.07,(e.cabin[1]+e.cabin[2])/2),s.add(l)}n.car.body.add(s),new xe().dispose(),v.scene.add(n.car.root),v.cops.push(n),s0(n,t)}function s0(i,t){let e=v.mode.trail,n=e[t],s=e[t+1],r=Math.min(e.length-2,t+6);i.v.reset(n,s,r>t?Math.atan2(e[r]-n,e[r+1]-s):v.player.yaw),i.ti=t,i.stuck=0}function m_(i,t){let e=i.v,n=v.player,s=v.mode.trail,r=Math.hypot(n.x-e.x,n.z-e.z),a,o;if(r<26)a=n.x+n.vx*.35,o=n.z+n.vz*.35,i.ti=Math.max(0,s.length-2);else{for(;i.ti<s.length-2&&Math.hypot(s[i.ti]-e.x,s[i.ti+1]-e.z)<7+e.speed*.4;)i.ti+=2;a=s[i.ti]??n.x,o=s[i.ti+1]??n.z}let l=Math.atan2(a-e.x,o-e.z)-e.yaw;l=Math.atan2(Math.sin(l),Math.cos(l));let c=r<26?n.speed+7:G(34-Math.abs(l)*30,9,44);i.stuck=e.speed<1.5&&r>9?i.stuck+t:0;let h=i.stuck>.8&&i.stuck<2.2,u=i.ctl;for(u.throttle=!h&&e.speed<c?1:0,u.brake=h||e.speed>c+4?1:0,u.steer=G(l*2.6,-1,1)*(h?-1:1),u.hand=!1,(i.stuck>3.2||r>260)&&s0(i,Math.max(0,s.length-80)&-2),i.acc=Math.min((i.acc||0)+t,.1);i.acc>=1/120;)i.acc-=1/120,e.step(1/120,u);for(let f of e.hits)ar(i.car,e.yaw,...f);e.hits.length=0,e.bump=e.landed=0,na(i.car,e);let d=Math.sin(v.clock*14)>0;i.red.color.setRGB(...d?[9,.3,.2]:[.25,.02,.02]),i.blue.color.setRGB(...d?[.02,.03,.25]:[.3,.8,11]),i.car.M.head.emissiveIntensity=st.lamp?9:3}var ao=-3e3,Gi=-3e3,oo=5.4,uc=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Ut(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i},Bn=(i,t,e,n,s,r,a)=>uc(new ne(i,t,e).translate(n,s,r),a),g_=(i,t,e,n,s,r,a=16)=>uc(new ie(i,i,t,a).translate(e,n,s),r),uf=class{constructor(t){this.garage=!0,this.W=t*oo/2+1.5}raw(){return 0}ground(t,e,n){return n.h=0,n.surf=0,n.rd=99,n}hit(){}near(){return 0}inBuilding(t,e,n){return Math.abs(t-ao)>this.W-n||e-Gi<-5.4+n||e-Gi>9.4-n}},fc=class{constructor(t,e,n,s,r){this.order=s,this.make=r,this.scene=e;let a=s.length,o=this.w=new uf(a),l=o.W,c=this.G=new ze,h=tn(4);c.position.set(ao,0,Gi),c.visible=!1,e.add(c),this.cars=[];let u=(R,L,k=!1)=>{let N=new Xt(R,L);return N.castShadow=k,N.receiveShadow=!0,c.add(N),N},d=Xn({vertexColors:!0,roughness:.55,metalness:.15,side:de}),f=[],p=[],x=(R,L,k,N,V,O,$=0)=>p.push(new ne(R,L,k).rotateY($).translate(N,V,O).toNonIndexed());f.push(Bn(l*2,4.6,.2,0,2.3,-5.6,7173760),Bn(l*2,4.6,.2,0,2.3,9.6,5857642),Bn(.2,4.6,15.4,-l,2.3,2,6515829),Bn(.2,4.6,15.4,l,2.3,2,6515829),Bn(l*2,.2,15.4,0,4.7,2,3817544),Bn(l*2,.5,.06,0,.25,-5.47,2304045));for(let R of[-3.6,7.2])f.push(uc(new ie(.22,.22,l*2,14).rotateZ(Math.PI/2).translate(0,4.35,R),7897739));for(let R=0;R<a;R++){let L=this.bayX(R)-ao;for(let V=0;V<13;V++)f.push(Bn(3.3,.2,.05,L,.6+V*.23,-5.44+V%2*.012,9213342));f.push(Bn(.12,3.3,.12,L-1.72,1.9,-5.4,1514271),Bn(.12,3.3,.12,L+1.72,1.9,-5.4,1514271));let k=L+oo/2;f.push(Bn(.36,4.6,.36,k,2.3,-5.2,8095119),Bn(.4,.9,.4,k,.45,-5.2,13193247));let N=[10234390,2574962,2764597][R%3];f.push(Bn(1,.95,.5,L-2.3+.1,.55,-5,N),Bn(1.04,.05,.54,L-2.2,1.05,-5,10133928));for(let V=0;V<4;V++)f.push(Bn(.8,.02,.03,L-2.2,.28+V*.2,-4.73,13028562));for(let V=0;V<4;V++)f.push(uc(new Ke(.25,.1,8,18).rotateX(Math.PI/2).translate(L+2.05,.12+V*.2,-4.95),1053204));h()<.6&&f.push(g_(.29,.88,L+1.45,.44,-5.05,[3107404,11549212][R%2])),x(3.2,.05,.05,L,3.62,-5.36);for(let[V,O]of[[0,0],[-1.35,0],[1.35,0],[0,2.6],[-1.35,2.6],[1.35,2.6],[-.675,1.3],[.675,1.3]])for(let $=0;$<6;$++){let X=$/6*6.2832;x(.8,.05,.06,L+V+Math.cos(X)*.72,4.42,O+Math.sin(X)*.72,-X+Math.PI/2)}}u(pe(f),d),this.led=new xe({color:new Ut(7,7.4,8.2)});let m=u(pe(p),this.led);m.receiveShadow=!1;let g=document.createElement("canvas");g.width=1024,g.height=96;let y=g.getContext("2d");y.fillStyle="#101317",y.fillRect(0,0,1024,96),y.fillStyle="#ff5a1f",y.fillRect(0,84,1024,12),y.fillStyle="#f0f4f7",y.font="700 66px Bahnschrift, Arial Narrow, sans-serif",y.textBaseline="middle",y.fillText("FROSTLINE  GARAGE",26,44);let M=new vn(g);M.colorSpace=Ae,M.wrapS=xn,M.repeat.set(Math.round(l/3.4),1);let _=u(new Ie(l*2,.62).translate(0,4.1,-5.46),new xe({map:M,color:11579568}));_.receiveShadow=!1;let E=n.asphalt||n.road,S=Pe(new ce({color:16777215}),R=>{R.uniforms.tP={value:E.pack},R.uniforms.tS={value:n.snow.pack},R.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),R.fragmentShader=`uniform sampler2D tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR; vec3 gN;
`+R.fragmentShader.replace("#include <map_fragment>",`vec2 p = vW.xz - vec2( ${ao}., ${Gi}. ); vec4 a = texture2D( tP, p * .4 ), n = texture2D( tS, p * .045 ), m = texture2D( tS, p.yx * .21 );
          vec3 b = vec3( .115, .12, .128 ) * ( .72 + .6 * n.x ) * ( .9 + .25 * m.y ); float bx = abs( fract( p.x / ${oo} + ${a%2?"0.":".5"} ) - .5 ) * ${oo}, ln = smoothstep( .05, .035, bx ) * step( p.y, 2.9 ) * step( -3., p.y );
          b = mix( b, vec3( .62, .3, .08 ), ln * ( .6 + .3 * m.y ) ); vec2 jt = abs( fract( p / 2.7 ) - .5 ) * 2.7; b *= 1. - .35 * smoothstep( .012, .004, min( jt.x, jt.y ) );
          gR = mix( .1, .3, n.y * m.x ); gN = normalize( vec3( ( n.xy - .5 ) * .03 + ( a.xy - .5 ) * .03, 1. ).xzy ); diffuseColor.rgb = b;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .05 + .95 * pow( 1. - saturate( dot( V, gN ) ), 5. ); reflectedLight.indirectSpecular = textureLod( tRefl, vR.xy / vR.w + gN.xz * .12, gR * 7. ).rgb * min( fr + .1, 1. ); }")},"garagefloor");this.floor=u(new Ie(l*2,15.4).rotateX(-Math.PI/2).translate(0,0,2),S);let T=new Ri,A=new xe({color:1382428,side:un});T.add(new Xt(new ne(26,4.6,15).translate(0,1.4,2),A));let w=[];for(let R=-10.8;R<=10.8;R+=1.35)for(let L of[0,2.6])w.push(new ne(.95,.05,.5).translate(R,3.5,L));T.add(new Xt(pe(w),new xe({color:new Ut(7,7.4,8.2)})),new Xt(new ne(24,.5,.05).translate(0,2.4,9),new xe({color:new Ut(2.2,2.1,2)})));let b=new Ts(t);this.env=b.fromScene(T,.02).texture,this.look={...ai.noon,sun:[1,.97,.92],sunI:1.6,exp:.95,vol:0,night:0,grade:{lift:[0,.002,.006],gamma:[1,1,1],gain:[1.02,1,1],sat:1.1,con:1.08}},this.dir=new z(.28,1,.42).normalize()}bayX(t){return ao+(t-(this.order.length-1)/2)*oo}light(t,e){return t.environment=this.env,t.environmentIntensity=1.15,t.fog.density=0,e.color.setRGB(...this.look.sun),e.intensity=this.look.sunI,this.dir.clone()}fill(t){let e=this.order.findIndex((n,s)=>!this.cars[s]);if(e>=0){let n=this.make(this.order[e]);n.root.position.set(this.bayX(e),0,Gi),n.root.rotation.y=.5,this.scene.add(n.root),this.cars[e]=n}return this.cars.forEach((n,s)=>{n.root.visible=this.G.visible&&this.order[s]!==t}),e>=0}show(t){this.G.visible=t;for(let e of this.cars)e&&(e.root.visible=t)}};function Yp(){if(!st.spot){let i=1e9,t=0,e=0;for(let n=0;n<6.28;n+=.05)for(let s=280;s<470;s+=6){let r=-350+Math.cos(n)*s,a=250+Math.sin(n)*s,o=v.openWorld.raw(r,a),l=Math.abs(o+1.4)+Math.abs(n-.6)*.8;l<i&&(i=l,t=r,e=a)}st.spot=[t,e,Math.atan2(-350-t,250-e)+.9]}aa(v.openWorld),v.player.reset(...st.spot),st.snapCam=!0}function so(){let i=v.world.garage;aa(v.garage.w,v.garage.floor),v.player.reset(v.garage.bayX(xi.indexOf(v.carI)),Gi,.5),i||(st.snapCam=!0,v.drag=0),st.dyn.full=!0}function ra(){hf(),v.car.repair(),v.player.hits.length=0,mt("[data-panel=settings]").prepend(mt("#settings")),v.state="menu",v.race=null,ef(),st.brk.reset(),v.openWorld.extra=[],st.gates.count=0,st.arch.visible=!1,v.tracks.clear(),v.flow=!1,mt("#menu").hidden=!1,mt("#hud").hidden=!0,mt("#pause").hidden=!0,mt("#result").hidden=!0,fs("home")}function or(i){hf(),st.brk.reset(),v.openWorld.extra=[],v.car.repair(),v.player.hits.length=0,tr[i]?sa("race",i):sa(i,v.mapK),v.event=i;let t=i==="trial"?{...Za[v.mapK],solo:!0,laps:1}:Za[i];aa(v.openWorld),ki(v.car,i==="demo"?v.kit:null),ef(),v.race=null,yn.start(),mt("#menu").hidden=mt("#pause").hidden=mt("#result").hidden=!0,mt("#hud").hidden=!1,mt("#msg").textContent="",v.tracks.clear(),st.snapCam=!0,document.activeElement&&document.activeElement.blur(),st.gates.count=0,st.arch.visible=!1;let e={};if(i==="free"){let n=v.world.paths.loop,s=v.world.paths.city;v.world.paths[v.mapK].at(v.mapK==="forest"?60:30,e),v.player.reset(e.x-Math.cos(e.yaw)*3,e.z+Math.sin(e.yaw)*3,e.yaw);let a=Re.filter(l=>l.sedan),o=a.length;for(let l=0;l<6;l++){let c=l%2,h=new ea(a[l%o],Ni[(l*3+2)%8],n,n.len*(.72+.03+l*.045+(l>3?.3:0))%n.len,-3,.6+.05*l,4,{dir:c?-1:1,top:19+l});v.rivals.push(h)}for(let l=0;l<3;l++){let c=new ea(a[(l+1)%o],Ni[(l*3+4)%8],s,s.len*(.12+l*.3),-3,.8,4,{top:11});v.rivals.push(c)}v.state="drive",mt("#racebox").hidden=!0,Dn("Free roam",2)}else if(t.mode)n0(i,t);else{let n=v.world.paths[t.path],s=n.closed?70:30;n.at(s-6,e),v.player.reset(e.x+Math.cos(e.yaw)*-2.4,e.z+Math.sin(e.yaw)*2.4,e.yaw),v.race={e:t,p:n,laps:t.laps,idx:e.i,dist:s-6,t:0,start:s+34,count:3.99,finish:0,off:0,lap:1},v.race.end=n.closed?v.race.start+n.len*t.laps:n.len-30,t.solo&&Qp();let r=Re[v.carI],a=Re.filter(d=>d!==r).sort((d,f)=>Math.abs(d.top-r.top)-Math.abs(f.top-r.top));for(let d=0;d<(t.solo?0:5);d++)v.rivals.push(new ea(a[d%a.length],Ni[(d*3+1)%8],n,s+.5+d*6.5,d%2?-2.4:2.4,.9+.035*(d*2%5),t.alat,{race:!0,wide:t.path==="ice"?4.5:3.2,limit:t.path==="ice"?6:4.4}));let o=new Gt,l={},c=t.path==="ice"?8.5:7.6,h=0,u=t.path==="ice"?26:n.len/55;for(let d=v.race.start;d<Math.min(n.len,v.race.end+1)&&h<118;d+=u){n.at(d,e);for(let f of[-1,1]){let p=e.x+Math.cos(e.yaw)*c*f,x=e.z-Math.sin(e.yaw)*c*f;st.gates.setMatrixAt(h++,o.makeScale(1,t.path==="ice"?.35:.5,1).setPosition(p,v.world.ground(p,x,l).h-.1,x))}}st.gates.count=h,st.gates.instanceMatrix.needsUpdate=!0,st.brk.setGates(h),n.at(v.race.start,e),r0(e),v.state="count",mt("#racebox").hidden=!1}}function r0(i){st.arch.visible=!0,st.arch.position.set(i.x,v.world.ground(i.x,i.z,{}).h-.3,i.z),st.arch.rotation.y=i.yaw}function jp(){let i={};if(v.world.arena){if(!v.demo.me.dead&&v.player.speed<6){let t=Math.atan2(3e3-v.player.x,3e3-v.player.z);v.player.reset(v.player.x+Math.sin(t)*2,v.player.z+Math.cos(t)*2,t),st.snapCam=!0}return}if(v.race)v.race.p.at(v.race.dist,i),v.player.reset(i.x,i.z,i.yaw);else{let t=1e9,e;for(let n of[v.world.paths.loop,v.world.paths.forest,v.world.paths.link])for(let s=0;s<n.n;s+=2){let r=Math.hypot(n.p[s*2]-v.player.x,n.p[s*2+1]-v.player.z);r<t&&(t=r,e=[n.p[s*2],n.p[s*2+1],n.yaw[s]])}v.player.reset(...e)}v.tracks.clear(),st.snapCam=!0}function a0(i){let t=v.race.p;if(v.state==="count"){let r=Math.ceil(v.race.count);v.race.count-=i;let a=Math.ceil(v.race.count);(r!==a||!v.race.said)&&(v.race.said=1,a>0&&(Dn(String(a),1),yn.beep(440))),v.race.count<=0&&(v.state="drive",Dn("GO",1),yn.beep(880,.4));return}v.race.finish||(v.race.t+=i);let e=v.race.idx,n=1e9;for(let r=-12;r<=24;r++){let a=t.i(v.race.idx+r),o=Math.hypot(t.p[a*2]-v.player.x,t.p[a*2+1]-v.player.z);o<n&&(n=o,e=v.race.idx+r)}if(t.closed||(e=G(e,0,t.n-1)),n<34?(v.race.dist+=(e-v.race.idx)*t.step,v.race.idx=e,v.race.off=0):v.race.off+=i,v.race.off>1.5)mt("#warn").hidden=!1;else{let r=t.at(v.race.dist,{}),a=Math.cos(r.yaw-v.player.yaw);mt("#warn").hidden=!(a<-.5&&v.player.speed>5)}mt("#warn").textContent=v.race.off>1.5?"Off the course. Press R to return.":"Wrong way";for(let r of v.rivals)!r.done&&r.s>=v.race.end-(t.closed?0:4)&&(r.done=v.race.t);v.race.pos=1+v.rivals.filter(r=>v.race.finish?r.done&&r.done<v.race.finish:r.s>v.race.dist).length;let s=G(Math.floor((v.race.dist-v.race.start)/t.len)+1,1,v.race.laps);if(s>v.race.lap&&(v.race.lap=s,Dn(s===v.race.laps?"Final lap":`Lap ${s}`),yn.beep(660,.25)),!t.closed&&v.race.dist>500&&!v.race.moved&&(v.race.moved=1,r0(t.at(v.race.end,{}))),!v.race.finish&&v.race.dist>=v.race.end){v.race.finish=v.race.t;let r=dc(),a=te[r],o=!a||v.race.t<a;o&&(te[r]=v.race.t,v.ghost&&(te[ro()]={c:v.carI,d:v.ghost.rec}),Rn()),mt("#rtitle").textContent=v.race.e.solo?"Run complete":v.race.pos===1?"You won":`Finished ${["","1st","2nd","3rd","4th","5th","6th"][v.race.pos]}`,mt("#rtime").textContent=Fi(v.race.t),mt("#rbest").textContent=o?"New personal best":`Best ${Fi(a)}`,setTimeout(()=>{v.race&&v.race.finish&&(mt("#result").hidden=!1)},1600),yn.beep(990,.6)}}var dc=()=>v.event==="trial"&&v.mapK!=="forest"?`best_trial_${v.mapK}`:`best_${v.event}`,ro=()=>v.mapK==="forest"?"ghost":`ghost_${v.mapK}`;function l0(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),s=Oi/256;for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=o*s-zt,c=a*s-zt,h=v.world.raw(l,c),u=(v.world.raw(l-14,c-14)-v.world.raw(l+14,c+14))*2.2,d=(a*256+o)*4,f=v.world.dens[Math.round(a*s/4)*oe+Math.round(o*s/4)]/255,p=h<0?[74,138,160]:[G(128-u-f*42,40,225),G(140-u-f*30,50,232),G(152-u-f*40,60,240)];n.data.set([...p,255],d)}e.putImageData(n,0,0),e.fillStyle="#123f52";for(let[a,o,l]of ir)e.beginPath(),e.arc((a+zt)/s,(o+zt)/s,l*.86/s,0,7),e.fill();e.strokeStyle="#1a1e24",e.lineWidth=2.4;for(let a of v.world.roads){e.beginPath();for(let o=0;o<=a.n;o++){let l=o%a.n*2;if(o===a.n&&!a.closed)break;e.lineTo((a.a[l]+zt)/s,(a.a[l+1]+zt)/s)}e.stroke()}let r=a=>(a+zt)/s;e.fillStyle="#59626d",e.fillRect(r(Pt.x0),r(Pt.z0),(Pt.x1-Pt.x0)/s,(Pt.z1-Pt.z0)/s),e.fillStyle="#c9b8a4";for(let a of v.world.boxes)a.solid&&e.fillRect(r(a.x0),r(a.z0),(a.x1-a.x0)/s,(a.z1-a.z0)/s);return t}function Dn(i,t=1.2){mt("#msg").textContent=i,mt("#msg").classList.add("on"),v.flashT=t}function c0(i){if(v.flashT>0&&(v.flashT-=i)<=0&&mt("#msg").classList.remove("on"),v.hudT+=i,v.hudT<.05)return;v.hudT=0;let t=v.player;if(mt("#kmh").textContent=Math.round(t.speed*3.6),mt("#gear").textContent=t.gear||"R",mt("#rev").style.transform=`scaleX(${t.rpm})`,mt("#dmg").textContent=v.car.damage>.01?`Damage ${Math.round(v.car.damage*100)}%`:"",mt("#rev").classList.toggle("hot",t.rpm>.88),mt("#surf").textContent=t.air?"Airborne":["Asphalt","Snow","Ice","Water"][t.surf],v.race?(mt("#pos").textContent=v.race.pos||6,mt("#lap").textContent=v.race.laps>1?`Lap ${v.race.lap} of ${v.race.laps}`:`${Math.round(G((v.race.dist-v.race.start)/(v.race.end-v.race.start))*100)}% complete`,mt("#rt").textContent=Fi(v.race.t)):mt("#warn").hidden=!0,v.world.arena){let o=mt("#map"),l=o.getContext("2d");v.demo.map(l,o.width),o0(l,o.width);return}let e=mt("#map"),n=e.getContext("2d"),s=e.width,r=.62,a=256/Oi;if(n.save(),n.clearRect(0,0,s,s),n.beginPath(),n.arc(s/2,s/2,s/2-1,0,7),n.clip(),n.translate(s/2,s*.62),n.rotate(t.yaw+Math.PI),n.scale(r/a*.25,r/a*.25),n.translate(-(t.x+zt)*a,-(t.z+zt)*a),n.drawImage(st.map,0,0),v.race){n.strokeStyle="#ff5a1f",n.lineWidth=2,n.beginPath();for(let o=0;o<v.race.p.n;o+=3)n.lineTo((v.race.p.p[o*2]+zt)*a,(v.race.p.p[o*2+1]+zt)*a);v.race.p.closed&&n.closePath(),n.stroke()}for(let o of v.rivals)n.fillStyle="#fff",n.strokeStyle="#111",n.lineWidth=.8,n.beginPath(),n.arc((o.x+zt)*a,(o.z+zt)*a,2.3,0,7),n.fill(),n.stroke();n.restore(),o0(n,s)}function o0(i,t){i.fillStyle="#ff5a1f",i.strokeStyle="#fff",i.lineWidth=2,i.beginPath(),i.moveTo(t/2,t*.62-10),i.lineTo(t/2+7,t*.62+8),i.lineTo(t/2-7,t*.62+8),i.closePath(),i.fill(),i.stroke()}function $p(){let i=v.event==="demo"?te.best_kills&&`${te.best_kills} wrecked`:v.event==="drift"?te.best_score&&`${te.best_score} points`:te[dc()]&&Fi(te[dc()]);return i&&v.event!=="free"&&v.event!=="chase"?`Best ${i}`:""}var h0=new Gt,x_=new gi;function u0(){let i=0,t=(e,n,s,r,a)=>{let o=v.world.ground(n,s,{}),l=1-G((a-o.h)/1.5);h0.compose(me.set(n,Math.max(o.h,a)*1+.03,s),Up.copy(e.root.quaternion),x_.set(e.spec.W*1.25*l+.01,1,e.spec.L*1.12*l+.01)),st.blob.setMatrixAt(i++,h0)};if(t(v.car,v.player.x,v.player.z,v.player.yaw,v.player.y),v.world.arena)for(let e of v.demo.f)e.ai&&t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of v.cops)t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of v.rivals)i<12&&t(e.car,e.x,e.z,e.yaw,e.y);st.blob.count=i,st.blob.instanceMatrix.needsUpdate=!0}function f0(i){for(let r of v.player.hits)if(ar(v.car,v.player.yaw,...r))for(let a=0;a<10;a++)v.spray.emit(v.player.x+r[0],v.player.y+.6,v.player.z+r[1],r[2]*3+(Math.random()-.5)*6,1.5+Math.random()*3,r[3]*3+(Math.random()-.5)*6,.18,.8,.7);v.player.hits.length=0;let t=v.player,e=Math.sin(t.yaw),n=Math.cos(t.yaw),s=()=>Math.random()-.5;if(t.bump>.05){v.shake=Math.max(v.shake,t.bump),yn.thump(t.bump);for(let r=0;r<14*t.bump;r++)v.spray.emit(t.x+s()*2,t.y+.8,t.z+s()*2,s()*7,2+Math.random()*3,s()*7,.5,.7,.8);t.bump=0}if(t.landed){v.shake=Math.max(v.shake,t.landed*.7);for(let r=0;r<18;r++)v.spray.emit(t.x+s()*2,t.y+.2,t.z+s()*3.5,t.vx*.5+s()*6,1+Math.random()*2,t.vz*.5+s()*6,.7,.55,.9);t.landed=0}for(let r=0;r<4;r++){let a=t.wh[r],o=r%2?-1:1,l=a.x,c=a.z,h=a.n>.3&&!t.air,u=G(a.slip,0,1.3),d=a.surf===3,f=d?0:a.surf===0?u*.85:a.surf===1?.26+u*.2:.12+u*.4;if(v.tracks.add(r,l,a.h,c,n,-e,f,h&&t.speed>.6&&f>.06,a.surf,t.s.tw*(a.surf===1?.62:.5)),r<2&&a.slip<.3&&!d)continue;let x=(h?(d?t.speed*.05:a.surf===1?t.speed*.022:t.speed*.0045)+u*t.speed*.014+(r>1?t.wspin*1.1:0):0)*i*60;x=Math.floor(x)+(Math.random()<x%1?1:0);for(let m=0;m<Math.min(x,4);m++)v.spray.emit(l+s()*.4,a.h+.12,c+s()*.4,t.vx*.42+s()*2.6+n*o*(t.slip*3+(d?1.5+t.speed*.12:0)),1.1+Math.random()*(1.4+t.speed*.035),t.vz*.42+s()*2.6-e*o*(t.slip*3+(d?1.5+t.speed*.12:0)),.35+Math.random()*.5,a.surf===0?.24:.42,.5+Math.random()*.6)}(st.lamp||Math.random()<.3)&&t.speed<14&&Math.random()<i*14&&v.spray.emit(t.x-e*t.s.L/2,t.y+.3,t.z-n*t.s.L/2,t.vx-e*.8,.9,t.vz-n*.8,.16,.16,1.1);for(let r of v.rivals)r.v>8&&Math.random()<i*22&&Math.hypot(r.x-t.x,r.z-t.z)<90&&v.spray.emit(r.x-Math.sin(r.yaw)*1.8+s()*1.5,r.y+.15,r.z-Math.cos(r.yaw)*1.8+s()*1.5,Math.sin(r.yaw)*r.v*.4,1.4,Math.cos(r.yaw)*r.v*.4,.6,.3,.9)}var ff=new gi(1e6,0,0);function d0(i){let t=v.player,e=st.rip,n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=Math.min(1,t.speed/14);if(t.speed>.4){for(let o=0;o<4;o++)t.wh[o].surf===3&&e.drop(t.wh[o].x,t.wh[o].z,.5,-.012-.03*r);let a=t.s.L*.42;Yn(t.x+n*a,t.z+s*a)>1&&(e.drop(t.x+n*(a+.4),t.z+s*(a+.4),1.1,.05*r),e.drop(t.x-n*a,t.z-s*a,1.1,-.03*r))}if(Math.random()<i*5){let a=t.x+(Math.random()-.5)*50,o=t.z+(Math.random()-.5)*50;Yn(a,o)>1&&e.drop(a,o,.45,.09)}e.update(t.x,t.z,i)}addEventListener("pointerdown",i=>{v.state==="menu"&&i.target.id==="view"&&(v.dragX=i.clientX)});addEventListener("pointermove",i=>{v.dragX!==null&&(v.drag-=(i.clientX-v.dragX)*.006,v.dragX=i.clientX)});addEventListener("pointerup",()=>{v.dragX=null});function m0(i,t){if(st.eye){let f=st.eye;v.cam.position.set(...f.p),v.cam.lookAt(...f.t),v.cam.fov=f.f||40,v.cam.updateProjectionMatrix();return}let e=v.player,n=e.speed||0;if(t){let f=v.world.garage,p=innerWidth>700;v.orbit+=f?0:i*.07;let x=f?.12+Math.sin(v.clock*.16)*.2+v.drag:v.orbit+v.drag,m=f?7.1:6.4+Math.sin(v.orbit*.7)*.4;me.set(e.x+Math.sin(x)*m,f?1.35:0,e.z+Math.cos(x)*m),f?me.z=G(me.z,Gi-4.6,Gi+8.6):me.y=Math.max(e.y+1.15,v.world.ground(me.x,me.z,{}).h+.7);let g=p?f?1.05:1.25:0;qn.set(e.x-Math.cos(x)*g,e.y+(p?.5:1.3),e.z+Math.sin(x)*g);let y=st.snapCam?1:Math.min(1,i*5);Xu.lerp(me,y),Qs.lerp(qn,y),st.snapCam=!1,v.cam.position.copy(Xu),v.cam.lookAt(Qs),v.cam.fov=46,v.cam.updateProjectionMatrix();return}let s=n>5&&e.vF>0?Math.atan2(e.vx,e.vz):e.yaw,r=Math.atan2(Math.sin(s-e.yaw),Math.cos(s-e.yaw)),a=Mn.KeyB?Math.PI:0,o=e.yaw+G(r,-.7,.7)*.6;r=Math.atan2(Math.sin(o-v.camYaw),Math.cos(o-v.camYaw)),v.camYaw=st.snapCam?e.yaw:v.camYaw+r*Math.min(1,i*5.5);let l=v.camYaw+a,c=Math.sin(l),h=Math.cos(l);v.shake*=Math.exp(-5*i);let u=v.shake*.22+(e.surf===1?n*35e-5:0)*(i>.001?1:0);if(v.camMode===2){me.set(0,e.s.H*.86,.55).applyEuler(v.car.root.rotation).add(v.car.root.position),v.cam.position.copy(me);let f=e.yaw+a;me.add(qn.set(Math.sin(f),Math.sin(e.pitch)-.06,Math.cos(f))),v.cam.up.set(0,1,0),v.cam.lookAt(me)}else{let f=v.camMode?8.2:5.7+n*.012,p=v.camMode?2.9:1.75;me.set(e.x-c*f,e.y+p,e.z-h*f);let x=v.world.ground(me.x,me.z,{}).h+.6;me.y<x&&(me.y=x),st.snapCam&&(Qs.y=me.y),Qs.y=rt(Qs.y,me.y,Math.min(1,i*7));for(let m=0;m<8&&v.world.inBuilding(me.x,me.z,.5);m++)me.x=rt(me.x,e.x,.14),me.z=rt(me.z,e.z,.14);v.cam.position.set(me.x,Math.max(Qs.y,x),me.z),qn.set(e.x+c*4,e.y+.95,e.z+h*4),v.cam.lookAt(qn)}v.cam.position.x+=(Math.random()-.5)*u,v.cam.position.y+=(Math.random()-.5)*u,v.cam.rotateZ(G(e.r,-1,1)*.012);let d=(v.camMode===2?70:56)+G(n/80)*20;v.cam.fov=st.snapCam?d:rt(v.cam.fov,d,Math.min(1,i*3)),v.cam.updateProjectionMatrix(),st.snapCam=!1,v.post&&(v.post.first=v.post.first||v_())}var p0=new gi;function v_(){let i=p0.distanceToSquared(v.cam.position)>400;return p0.copy(v.cam.position),i}async function y_(){await ni("Starting the renderer",.05),v.R=new il({canvas:mt("#view"),antialias:!1,powerPreference:"high-performance"}),v.R.outputColorSpace=Ii,v.R.toneMapping=Si,v.R.info.autoReset=!1;let i=v.R.getContext(),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"",n=new URLSearchParams(location.search).get("q");v.qk=n||te.quality||(/Intel.*(HD|UHD)|SwiftShader|Basic Render|Mali|Adreno/i.test(e)?"low":/RTX|RX [67]/i.test(e)?"high":"medium"),$a[v.qk]||(v.qk="medium"),v.q=$a[v.qk],np(v.q.taps),v.scene=new Ri,v.scene.fog=new sl(16777215,5e-4),v.cam=new cn(58,1,.3,5200),await ni("Painting snow, rock, ice and asphalt",.15),await ni("Unpacking photo textures and skies",.18);let s=await wp();st.hdr=s?s.hdr:{},v.T=Ep(s),await ni("Raising mountains and freezing lakes",.35),v.world=new Vl,await ni("Planting the forest",.55),v.world.scatter(),await ni("Building terrain",.65),v.terrain=new Gl(v.scene,v.world,v.T),v.lakes=new Wl(v.R,v.scene,v.world,v.T,pn),v.forest=new Xl(v.R,v.scene,v.world,v.T),v.forest.near=v.q.near,v.forest.far=v.q.far,Rp(v.scene,v.world,v.T,st),st.city=new ql(v.scene,v.world,v.T,s),await ni("Raising pylons, turbines and jetties",.72),st.props=new Kl(v.scene,v.world,v.q.detail),st.rip=new Ol(v.R,pn,v.q.rip),st.floes=new Hl(v.scene,st.props.mat,tn(5)),st.dyn=new Jl(v.R,v.scene,pn,v.q.cube,v.q.rate),st.open=v.scene.children.slice(),await ni("Building the demolition arena",.76),v.openWorld=v.world,await ni("Lighting the sky",.8),v.sky=new jl(v.R,v.scene),v.sun=new bl(16777215,3),v.sun.castShadow=!0,v.sun.shadow.mapSize.set(v.q.shadow,v.q.shadow),v.sun.shadow.bias=-.0012,v.sun.shadow.normalBias=.05;let r=v.sun.userData.ext=v.qk==="low"?48:64;Object.assign(v.sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:420}),v.scene.add(v.sun,v.sun.target),v.R.shadowMap.enabled=!0,v.R.shadowMap.type=vu,v.R.shadowMap.autoUpdate=!1,v.spot=new _l(15003391,0,110,.5,.65,1.3),v.scene.add(v.spot,v.spot.target),v.snow=new Ql(v.scene,v.q.snow),v.spray=new zs(v.scene,v.T.puff,v.qk==="low"?220:420),v.tracks=new tc(v.scene),v.post=new ec(v.R,v.q),st.blob=new Me(new Ie(1,1).rotateX(-Math.PI/2),new xe({map:v.T.blob,blending:Es,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),12),st.blob.frustumCulled=!1,st.blob.renderOrder=54,st.blob.count=0,v.scene.add(st.blob),st.gates=new Me(new ie(.13,.13,3.4,8).translate(0,1.7,0),new xe({color:new Ut(6,1.5,.15)}),120),st.gates.count=0,st.gates.frustumCulled=!1,v.scene.add(st.gates),st.arch=M_(),st.arch.visible=!1,v.scene.add(st.arch),st.brk=new ic(v.scene,v.world,st.city,st.props,st.gates,{spray:v.spray,sound:yn,eye:()=>v.cam.position}),st.solids=new ac(v.scene,v.world,st.props.parked),st.debris=new oc(v.scene);let a=st.brk.reset.bind(st.brk);st.brk.reset=()=>{a(),st.solids.reset(),st.debris.clear()},v.demo=new sc({scene:v.scene,T:v.T,U:pn,CARS:Re,COLORS:Ni,makeCar:os,Vehicle:zi,poseV:na,crumple:ar,sound:yn,flash:Dn,shake:o=>{v.shake=Math.max(v.shake,o)},snap:()=>{st.snapCam=!0,v.tracks.clear()},done:e0}),await ni("Opening the garage",.86),v.garage=new fc(v.R,v.scene,v.T,xi,o=>os(Re[o],Re[o].color,{fancy:v.q.fancy})),v.carI=G(te.car|0,0,Re.length-1),v.colI=te.color??-1,v.time=ai[te.time]?te.time:"dawn",v.player=new zi(Re[v.carI],v.world),lc(),st.map=l0(),cc(),Ns(v.time),qp(),g0(),addEventListener("resize",g0),ra(),await ni("Warming up shaders",.95),df(performance.now(),!0),mt("#load").classList.add("gone"),v.last=performance.now(),requestAnimationFrame(x0)}function M_(){let i=new ze,t=new ce({color:1382428,roughness:.6}),e=document.createElement("canvas");e.width=1024,e.height=96;let n=e.getContext("2d");t.onBeforeCompile=a=>{a.uniforms.uSoft=pn.uSoft},n.fillStyle="#e2460f",n.fillRect(0,0,1024,96),n.fillStyle="#fff",n.font="700 68px Bahnschrift, Arial Narrow, sans-serif",n.textAlign="center",n.fillText("FROSTLINE  START / FINISH",512,71);let s=new vn(e);s.colorSpace=Ae;for(let a of[-1,1]){let o=new Xt(new ne(.5,7,.5),t);o.position.set(a*8.2,3,0),o.castShadow=!0,i.add(o)}let r=new Xt(new ne(17,1.5,.4),t);r.position.y=6.2,r.castShadow=!0,i.add(r);for(let a of[-1,1]){let o=new Xt(new Ie(16.4,1.3),new xe({map:s}));o.position.set(0,6.2,a*.22),o.rotation.y=a<0?Math.PI:0,i.add(o)}return i}var __=i=>v.colI<0?Re[i].color:Ni[v.colI];function cc(){v.car&&v.car.dispose();let i=Re[v.carI];v.car=os(i,__(v.carI),{player:!0,fancy:!0,hi:!0}),v.scene.add(v.car.root),v.event==="demo"&&ki(v.car,v.kit),v.player.setSpec(i),te.car=v.carI,te.color=v.colI,Rn()}function lc(){v.player.abs=te.abs!==!1,v.player.tc=te.tc!==!1,v.player.manual=te.gearbox==="manual"}function Ns(i){v.time=i;let t=ai[i];st.sunD=v.sky.set(t,st.hdr[i]).clone(),v.sun.color.setRGB(...t.sun),v.sun.intensity=t.sunI,v.scene.fog.color.setRGB(...t.fog),v.scene.fog.density=t.fogD,v.lakes.dirty=!0;let e=.32+.1*t.sunI;pn.uSnowLit.value.setRGB(rt(t.zen[0]+t.hor[0],t.sun[0],.5)*e*(t.night>.5?.3:1.2),rt(t.zen[1]+t.hor[1],t.sun[1],.5)*e*(t.night>.5?.35:1.2),rt(t.zen[2]+t.hor[2],t.sun[2],.6)*e*(t.night>.5?.4:1.2)),st.lamp=t.night>.5?1:i==="dusk"?.45:0,st.city.setNight(t.night>.5?1:i==="dusk"?.55:0),st.window.color.setRGB(...st.lamp?[3.2,1.5,.45]:[.9,.5,.2]),v.world.arena&&b_(),st.look=null,v.world.garage&&(st.sunD=v.garage.light(v.scene,v.sun),st.look=v.garage.look,st.lamp=0),te.time=i,Rn(),Be("[data-time]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===i))}function b_(){ai[v.time].night>.5?v.scene.environmentIntensity*=4.5:v.time==="dusk"&&(v.scene.environmentIntensity*=1.4)}function g0(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,v.qk==="ultra"?2:1);v.R.setPixelRatio(e),v.R.setSize(i,t,!1),v.cam.aspect=i/t,v.cam.updateProjectionMatrix(),pc(v.dyn)}function pc(i){v.dyn=i;let t=v.R.domElement.width*v.q.scale*i,e=v.R.domElement.height*v.q.scale*i;v.post.resize(t,e,v.q.samples),v.lakes.resize(v.R.domElement.width*v.q.refl,v.R.domElement.height*v.q.refl),v.snow.m.uniforms.h.value=v.spray.m.uniforms.h.value=e,v.demo&&v.demo.scale(e)}function x0(i){requestAnimationFrame(x0),df(i)}function df(i,t){let e=t?.016:Math.min(.1,Math.max(.001,(i-v.last)/1e3)),n=t?e:Math.min(1,Math.max(.001,(i-v.last)/1e3));if(v.histT+=n,v.last=i,v.state==="pause"&&(e=0),v.clock+=e,pn.uTime.value=v.clock,v.state==="drive"||v.state==="count"){for(Jp(e),v.acc=Math.min(v.acc+e,.12),bn.world=v.openWorld,bn.race=v.race,bn.player=v.player,bn.cars=v.rivals,bn.cops=v.cops,bn.eye=v.cam.position,bn.t=v.clock;v.acc>=1/120;){v.acc-=1/120,v.state==="count"?(v.player.step(1/120,{throttle:0,brake:0,steer:Ln.steer,hand:!0}),v.player.rpm=rt(v.player.rpm,.2+Ln.throttle*.6,.05)):v.player.step(1/120,Ln);for(let y of v.rivals)y.step(1/120,v.state==="drive");Np()}for(let y of v.rivals)y.draw();v.race&&(a0(e),v.ghost&&v.state==="drive"&&t0()),v.mode&&v.state==="drive"&&i0(e),f0(e)}if(st.norender)return;let s=v.player,r=v.state==="menu";na(v.car,s),r&&(v.car.wheels[0].rotation.y=v.car.wheels[1].rotation.y=.35);let a=v.world===v.openWorld;a&&st.city.update(v.clock),e&&!v.world.garage&&d0(e),v.world.garage?v.garage.fill(v.carI):v.world.arena?(v.demo.draw(e),v.demo.hud(e,v.cam,mt)):(st.props.update(v.clock),st.brk.update(e,s.x,s.z),st.solids.update(),st.floes.update(s,v.clock,e,st.rip)),v.car.M.tail.emissiveIntensity=Ln.brake||Ln.hand?6:1,v.car.M.head.emissiveIntensity=st.lamp?10:3.5,st.debris.update(e,v.world),m0(e||1e-4,r),v.spray.update(e);let o=Math.sin(s.yaw),l=Math.cos(s.yaw);v.spot.position.set(s.x+o*2,s.y+.75,s.z+l*2),v.spot.target.position.set(s.x+o*30,s.y-1.2+Math.sin(s.pitch)*28,s.z+l*30),v.spot.intensity=st.lamp*260,u0(),a&&(v.terrain.update(v.cam.position.x,v.cam.position.z,v.q.detail,t?400:2),v.forest.update(v.cam.position.x,v.cam.position.z,t));let c=v.sun.userData.ext,h=2*c/v.q.shadow;v.cam.getWorldDirection(me),me.y=0,me.normalize().multiplyScalar(c*.62).add(v.cam.position),me.y=s.y,qn.copy(st.sunD);let u=new gi(0,1,0).cross(qn).normalize(),d=qn.clone().cross(u),f=Math.round(me.dot(u)/h)*h,p=Math.round(me.dot(d)/h)*h,x=me.dot(qn);v.sun.target.position.set(0,0,0).addScaledVector(u,f).addScaledVector(d,p).addScaledVector(qn,x),v.sun.position.copy(v.sun.target.position).addScaledVector(qn,220),v.R.shadowMap.needsUpdate=!!Ya.shadows,v.sky.dome.material.uniforms.time.value=v.clock,v.snow.m.uniforms.c.value.copy(v.cam.position),v.snow.o.visible=v.spray.o.visible=!!Ya.particles&&!v.world.garage,v.R.info.reset(),v.scene.updateMatrixWorld(),v.cam.updateMatrixWorld(),v.cam.matrixWorldInverse.copy(v.cam.matrixWorld).invert(),v.lakes.render(v.cam,[v.snow.o,v.spray.o,v.tracks.o,st.blob]),v.R.setRenderTarget(v.post.main),v.R.clear(),v.R.render(v.scene,v.cam),(v.camMode!==2||r)&&(ff.distanceToSquared(v.car.root.position)>900&&(st.dyn.full=!0),ff.copy(v.car.root.position),st.dyn.update(s.x,s.y+.8,s.z,[v.car.root,v.snow.o,v.spray.o,v.tracks.o,st.blob],[...v.forest.meshes.flat()]));let m=v.spot.position,g=me.copy(v.spot.target.position).sub(m).normalize();if(v.post.render(v.cam,v.sun,st.look||ai[v.time],{sunD:st.sunD,time:v.clock,dt:n,lp:m,ld:g,lampI:st.lamp*.5,speed:r?0:G(s.speed/90)}),yn.update(s,Ln.throttle,v.state==="drive"||v.state==="count"),r||c0(e),!t&&(v.hist.push(n),v.hist.length>40||v.histT>3&&v.hist.length>8)){let y=v.hist.slice().sort((M,_)=>M-_)[v.hist.length>>1];v.fps=1/y,v.hist=[],v.histT=0,document.visibilityState==="visible"&&!st.lock&&v.qk!=="low"&&!st.told&&(v.slow=y>1/15?v.slow+1:0)>=3&&(st.told=!0,mt("#slow").hidden=!1),mt("#fps").textContent=`${Math.round(v.fps)} fps`,document.visibilityState==="visible"&&!st.lock&&(v.adapt=y>1/28?v.adapt-1:y<1/50?v.adapt+1:0,v.adapt<=-2&&v.dyn>.6?(pc(Math.max(.6,v.dyn-.12)),v.adapt=0):v.adapt>=5&&v.dyn<1&&(pc(Math.min(1,v.dyn+.08)),v.adapt=0))}}window.modeState=()=>({mode:v.mode,cops:v.cops.map(i=>[i.v.x|0,i.v.z|0,+i.v.speed.toFixed(1)]),ghost:v.ghost&&{n:v.ghost.n,play:!!v.ghost.play}});window.game={G:st,startEvent:or,setTime:Ns,toMenu:ra,setFx:of,frame:df,scaleTo:pc,get s(){return{modeK:v.modeK,mapK:v.mapK,viewK:v.viewK,garage:v.garage,player:v.player,car:v.car,race:v.race,rivals:v.rivals,fps:v.fps,dyn:v.dyn,qk:v.qk,info:v.R.info,cam:v.cam,world:v.world,terrain:v.terrain,lakes:v.lakes,forest:v.forest,state:v.state,demo:v.demo,ctl:Ln,post:v.post,R:v.R}},view:fs,setCar:i=>{v.carI=i,v.colI=-1,cc(),v.world.garage&&so(),io()},orbit:i=>{v.orbit=i},camMode:i=>{v.camMode=i}};y_().catch(i=>{console.error(i),mt("#loadtext").textContent=`Could not start: ${i.message}. The game needs a browser with WebGL 2.`});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
