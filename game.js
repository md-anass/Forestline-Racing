(()=>{var yu="170";var T0=0,Tf=1,A0=2;var Bd=1,Mu=2,Qi=3,ws=0,fn=1,pe=2,Si=0,Ar=1,Es=2,Af=3,Ss=4,R0=5,Xs=100,C0=101,I0=102,P0=103,L0=104,D0=200,z0=201,U0=202,N0=203,jc=204,Qc=205,k0=206,F0=207,B0=208,O0=209,H0=210,V0=211,G0=212,W0=213,X0=214,th=0,eh=1,nh=2,Pr=3,ih=4,sh=5,rh=6,ah=7,_u=0,q0=1,Y0=2,Ti=0,$0=1,Z0=2,K0=3,J0=4,j0=5,Q0=6,tm=7;var Od=300,Lr=301,Dr=302,Sa=303,oh=304,Tl=306,vn=1e3,Gn=1001,lh=1002,Wn=1003,em=1004;var fo=1005;var Ge=1006,xc=1007;var un=1008;var pi=1009,Hd=1010,Vd=1011,Ta=1012,bu=1013,is=1014,An=1015,We=1016,wu=1017,Eu=1018,zr=1020,Gd=35902,Wd=1021,Xd=1022,xn=1023,qd=1024,Yd=1025,Rr=1026,Ur=1027,Su=1028,Tu=1029,$d=1030,Au=1031;var Ru=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,ch=35840,hh=35841,uh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37808,xh=37809,vh=37810,yh=37811,Mh=37812,_h=37813,bh=37814,wh=37815,Eh=37816,Sh=37817,Th=37818,Ah=37819,Rh=37820,Ch=37821,Yo=36492,Ih=36494,Ph=36495,Zd=36283,Lh=36284,Dh=36285,zh=36286;var $o=2300,Uh=2301,vc=2302,Rf=2400,Cf=2401,If=2402;var nm=3200,im=3201;var Cu=0,sm=1,bs="",Re="srgb",Pi="srgb-linear",Al="linear",Ie="srgb";var hr=7680;var Pf=519,rm=512,am=513,om=514,Kd=515,lm=516,cm=517,hm=518,um=519,Lf=35044,Rl=35048;var Df="300 es",es=2e3,Zo=2001,Ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,Ko=180/Math.PI;function Gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function fm(i,t){return(i%t+t)%t}function Mc(i,t,e){return(1-e)*i+e*t}function ua(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],E=s[2],S=s[5],T=s[8];return r[0]=a*x+o*y+l*E,r[3]=a*m+o*M+l*S,r[6]=a*g+o*_+l*T,r[1]=c*x+h*y+u*E,r[4]=c*m+h*M+u*S,r[7]=c*g+h*_+u*T,r[2]=d*x+f*y+p*E,r[5]=d*m+f*M+p*S,r[8]=d*g+f*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_c.makeScale(t,e)),this}rotate(t){return this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_c=new ue;function Jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dm(){let i=Jo("canvas");return i.style.display="block",i}var zf={};function ya(i){i in zf||(zf[i]=!0,console.warn(i))}function pm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ye={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(i.r=Cr(i.r),i.g=Cr(i.g),i.b=Cr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bs?Al:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uf=[.64,.33,.3,.6,.15,.06],Nf=[.2126,.7152,.0722],kf=[.3127,.329],Ff=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[Pi]:{primaries:Uf,whitePoint:kf,transfer:Al,toXYZ:Ff,fromXYZ:Bf,luminanceCoefficients:Nf,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:Uf,whitePoint:kf,transfer:Ie,toXYZ:Ff,fromXYZ:Bf,luminanceCoefficients:Nf,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});var ur,Nh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ur===void 0&&(ur=Jo("canvas")),ur.width=t.width,ur.height=t.height;let n=ur.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ur}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xm=0,jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Gr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bc(s[a].image)):r.push(bc(s[a]))}else r=bc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vm=0,dn=class i extends Ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Ge,a=un,o=xn,l=pi,c=i.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Gr(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case lh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case lh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Od;dn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,E=(g+1)/2,S=(h+d)/4,T=(u+x)/4,A=(p+m)/4;return M>_&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=T/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kh=class extends Ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new jo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends kh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fh=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Me=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let m=1-o,g=l*d+c*f+h*p+u*x,y=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let E=Math.sqrt(M),S=Math.atan2(E,g*y);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let _=o*y;if(l=l*m+d*_,c=c*m+f*_,h=h*m+p*_,u=u*m+x*_,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new D,Of=new Me,mi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),mo.subVectors(this.max,fa),fr.subVectors(t.a,fa),dr.subVectors(t.b,fa),pr.subVectors(t.c,fa),gs.subVectors(dr,fr),xs.subVectors(pr,dr),Fs.subVectors(fr,pr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Fs.z,Fs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Fs.z,0,-Fs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Fs.y,Fs.x,0];return!Ec(e,fr,dr,pr,mo)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,fr,dr,pr,mo))?!1:(go.crossVectors(gs,xs),e=[go.x,go.y,go.z],Ec(e,fr,dr,pr,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yi=[new D,new D,new D,new D,new D,new D,new D,new D],hi=new D,po=new mi,fr=new D,dr=new D,pr=new D,gs=new D,xs=new D,Fs=new D,fa=new D,mo=new D,go=new D,Bs=new D;function Ec(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ym=new mi,da=new D,Sc=new D,Jn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Sc)),this.expandByPoint(da.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new D,Tc=new D,xo=new D,vs=new D,Ac=new D,vo=new D,Rc=new D,Aa=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),vs.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xo),o=vs.dot(this.direction),l=-vs.dot(xo),c=vs.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(xo,d),f}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){Ac.subVectors(e,t),vo.subVectors(n,t),Rc.crossVectors(Ac,vo);let a=this.direction.dot(Rc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vs.subVectors(this.origin,t);let l=o*this.direction.dot(vo.crossVectors(vs,vo));if(l<0)return null;let c=o*this.direction.dot(Ac.cross(vs));if(c<0||l+c>a)return null;let h=-o*vs.dot(Rc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,_m)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ys.crossVectors(n,Hn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ys.crossVectors(n,Hn)),ys.normalize(),yo.crossVectors(Hn,ys),s[0]=ys.x,s[4]=yo.x,s[8]=Hn.x,s[1]=ys.y,s[5]=yo.y,s[9]=Hn.y,s[2]=ys.z,s[6]=yo.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],E=n[15],S=s[0],T=s[4],A=s[8],w=s[12],b=s[1],R=s[5],L=s[9],k=s[13],N=s[2],G=s[6],H=s[10],st=s[14],J=s[3],dt=s[7],pt=s[11],Y=s[15];return r[0]=a*S+o*b+l*N+c*J,r[4]=a*T+o*R+l*G+c*dt,r[8]=a*A+o*L+l*H+c*pt,r[12]=a*w+o*k+l*st+c*Y,r[1]=h*S+u*b+d*N+f*J,r[5]=h*T+u*R+d*G+f*dt,r[9]=h*A+u*L+d*H+f*pt,r[13]=h*w+u*k+d*st+f*Y,r[2]=p*S+x*b+m*N+g*J,r[6]=p*T+x*R+m*G+g*dt,r[10]=p*A+x*L+m*H+g*pt,r[14]=p*w+x*k+m*st+g*Y,r[3]=y*S+M*b+_*N+E*J,r[7]=y*T+M*R+_*G+E*dt,r[11]=y*A+M*L+_*H+E*pt,r[15]=y*w+M*k+_*st+E*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+g*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=u*m*c-x*d*c+x*l*f-o*m*f-u*l*g+o*d*g,M=p*d*c-h*m*c-p*l*f+a*m*f+h*l*g-a*d*g,_=h*x*c-p*u*c+p*o*f-a*x*f-h*o*g+a*u*g,E=p*u*l-h*x*l-p*o*d+a*x*d+h*o*m-a*u*m,S=e*y+n*M+s*_+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*g-n*d*g)*T,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*g+n*l*g)*T,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*T,t[4]=M*T,t[5]=(h*m*r-p*d*r+p*s*f-e*m*f-h*s*g+e*d*g)*T,t[6]=(p*l*r-a*m*r-p*s*c+e*m*c+a*s*g-e*l*g)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*T,t[8]=_*T,t[9]=(p*u*r-h*x*r-p*n*f+e*x*f+h*n*g-e*u*g)*T,t[10]=(a*x*r-p*o*r+p*n*c-e*x*c-a*n*g+e*o*g)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*T,t[12]=E*T,t[13]=(h*x*s-p*u*s+p*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(p*o*s-a*x*s-p*n*l+e*x*l+a*n*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=l*c,M=l*h,_=l*u,E=n.x,S=n.y,T=n.z;return s[0]=(1-(x+g))*E,s[1]=(f+_)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+M)*T,s[9]=(m-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=mr.set(s[0],s[1],s[2]).length(),a=mr.set(s[4],s[5],s[6]).length(),o=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);let c=1/r,h=1/a,u=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=es){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,p;if(o===es)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Zo)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=es){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,p,x;if(o===es)p=(a+r)*u,x=-2*u;else if(o===Zo)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mr=new D,ui=new Gt,Mm=new D(0,0,0),_m=new D(1,1,1),ys=new D,yo=new D,Hn=new D,Hf=new Gt,Vf=new Me,Ye=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var tl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,Gf=new D,gr=new Me,Zi=new Gt,Mo=new D,pa=new D,wm=new D,Em=new Me,Wf=new D(1,0,0),Xf=new D(0,1,0),qf=new D(0,0,1),Yf={type:"added"},Sm={type:"removed"},xr={type:"childadded",child:null},Cc={type:"childremoved",child:null},pn=class i extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Ye,n=new Me,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ue}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(pa,Mo,this.up):Zi.lookAt(Mo,pa,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Zi),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new D(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new D,Ki=new D,Ic=new D,Ji=new D,vr=new D,yr=new D,$f=new D,Pc=new D,Lc=new D,Dc=new D,zc=new Se,Uc=new Se,Nc=new Se,qs=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Ki.subVectors(n,e),Ic.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Ki),l=fi.dot(Ic),c=Ki.dot(Ki),h=Ki.dot(Ic),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return zc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),zc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Ki.subVectors(t,e),fi.cross(Ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),fi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,n),yr.subVectors(r,n),Pc.subVectors(t,n);let l=vr.dot(Pc),c=yr.dot(Pc);if(l<=0&&c<=0)return e.copy(n);Lc.subVectors(t,s);let h=vr.dot(Lc),u=yr.dot(Lc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(vr,a);Dc.subVectors(t,r);let f=vr.dot(Dc),p=yr.dot(Dc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(yr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return $f.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector($f,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(vr,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},_o={h:0,s:0,l:0};function kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=fm(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kc(a,r,t+1/3),this.g=kc(a,r,t),this.b=kc(a,r,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ye.fromWorkingColorSpace(Tn.copy(this),t),Math.round(en(Tn.r*255,0,255))*65536+Math.round(en(Tn.g*255,0,255))*256+Math.round(en(Tn.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Re){ye.fromWorkingColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(_o);let n=Mc(Ms.h,_o.h,e),s=Mc(Ms.s,_o.s,e),r=Mc(Ms.l,_o.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Nt;Nt.NAMES=jd;var Tm=0,Ai=class extends Ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Gr(),this.name="",this.blending=Ar,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Qc,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==ws&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jc&&(n.blendSrc=this.blendSrc),this.blendDst!==Qc&&(n.blendDst=this.blendDst),this.blendEquation!==Xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ve=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ts=Am();function Am(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Rm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=en(i,-65504,65504),ts.floatView[0]=i;let t=ts.uint32View[0],e=t>>23&511;return ts.baseTable[e]+((t&8388607)>>ts.shiftTable[e])}function Cm(i){let t=i>>10;return ts.uint32View[0]=ts.mantissaTable[ts.offsetTable[t]+(i&1023)]+ts.exponentTable[t],ts.floatView[0]}var Qs={toHalfFloat:Rm,fromHalfFloat:Cm},Qe=new D,bo=new gt,ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ua(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ua(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ua(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ua(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ua(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lf&&(t.usage=this.usage),t}};var el=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var nl=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Im=0,Kn=new Gt,Fc=new pn,Mr=new D,Vn=new mi,ma=new mi,cn=new D,se=class i extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?nl:el)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Vn.min,ma.min),Vn.expandByPoint(cn),cn.addVectors(Vn.max,ma.max),Vn.expandByPoint(cn)):(Vn.expandByPoint(ma.min),Vn.expandByPoint(ma.max))}Vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),cn.add(Mr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let c=new D,h=new D,u=new D,d=new gt,f=new gt,p=new gt,x=new D,m=new D;function g(A,w,b){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),o[A].add(x),o[w].add(x),o[b].add(x),l[A].add(m),l[w].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){let b=y[A],R=b.start,L=b.count;for(let k=R,N=R+L;k<N;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new D,_=new D,E=new D,S=new D;function T(A){E.fromBufferAttribute(s,A),S.copy(E);let w=o[A];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(S,w);let R=_.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,R)}for(let A=0,w=y.length;A<w;++A){let b=y[A],R=b.start,L=b.count;for(let k=R,N=R+L;k<N;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zf=new Gt,Os=new Aa,wo=new Jn,Kf=new D,Eo=new D,So=new D,To=new D,Bc=new D,Ao=new D,Jf=new D,Ro=new D,Xt=class extends pn{constructor(t=new se,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Bc.fromBufferAttribute(u,t),a?Ao.addScaledVector(Bc,h):Ao.addScaledVector(Bc.sub(e),h))}e.add(Ao)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(wo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(wo,Kf)===null||Os.origin.distanceToSquared(Kf)>(t.far-t.near)**2))&&(Zf.copy(r).invert(),Os.copy(t.ray).applyMatrix4(Zf),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=M;_<E;_+=3){let S=o.getX(_),T=o.getX(_+1),A=o.getX(_+2);s=Co(this,g,t,n,c,h,u,S,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=Co(this,a,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=M;_<E;_+=3){let S=_,T=_+1,A=_+2;s=Co(this,g,t,n,c,h,u,S,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,_=m+2;s=Co(this,a,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pm(i,t,e,n,s,r,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ws,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:i}}function Co(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Eo),i.getVertexPosition(l,So),i.getVertexPosition(c,To);let h=Pm(i,t,e,n,Eo,So,To,Jf);if(h){let u=new D;qs.getBarycoord(Jf,Eo,So,To,u),s&&(h.uv=qs.getInterpolatedAttribute(s,o,l,c,u,new gt)),r&&(h.uv1=qs.getInterpolatedAttribute(r,o,l,c,u,new gt)),a&&(h.normal=qs.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};qs.getNormal(Eo,So,To,d.normal),h.face=d,h.barycoord=u}return h}var ne=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(x,m,g,y,M,_,E,S,T,A,w){let b=_/T,R=E/A,L=_/2,k=E/2,N=S/2,G=T+1,H=A+1,st=0,J=0,dt=new D;for(let pt=0;pt<H;pt++){let Y=pt*R-k;for(let mt=0;mt<G;mt++){let Et=mt*b-L;dt[x]=Et*y,dt[m]=Y*M,dt[g]=N,c.push(dt.x,dt.y,dt.z),dt[x]=0,dt[m]=0,dt[g]=S>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(mt/T),u.push(1-pt/A),st+=1}}for(let pt=0;pt<A;pt++)for(let Y=0;Y<T;Y++){let mt=d+Y+G*pt,Et=d+Y+G*(pt+1),W=d+(Y+1)+G*(pt+1),et=d+(Y+1)+G*pt;l.push(mt,Et,et),l.push(Et,W,et),J+=6}o.addGroup(f,J,w),f+=J,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=Nr(i[e]);for(let s in n)t[s]=n[s]}return t}function Lm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Dm={clone:Nr,merge:Dn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=Lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ri=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=es}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new D,jf=new gt,Qf=new gt,hn=class extends Ri{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,jf,Qf),e.subVectors(Qf,jf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,br=1,Ra=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(_r,br,t,e);s.layers=this.layers,this.add(s);let r=new hn(_r,br,t,e);r.layers=this.layers,this.add(r);let a=new hn(_r,br,t,e);a.layers=this.layers,this.add(a);let o=new hn(_r,br,t,e);o.layers=this.layers,this.add(o);let l=new hn(_r,br,t,e);l.layers=this.layers,this.add(l);let c=new hn(_r,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===es)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},il=class extends dn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Lr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new il(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ne(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Si});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===un&&(e.minFilter=Ge),new Ra(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Oc=new D,Nm=new D,km=new ue,di=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oc.subVectors(n,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||km.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new Jn,Io=new D,$s=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=es){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],x=s[10],m=s[11],g=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-g).normalize(),n[1].setComponents(l+r,d+c,m+f,_+g).normalize(),n[2].setComponents(l+a,d+h,m+p,_+y).normalize(),n[3].setComponents(l-a,d-h,m-p,_-y).normalize(),n[4].setComponents(l-o,d-u,m-x,_-M).normalize(),e===es)n[5].setComponents(l+o,d+u,m+x,_+M).normalize();else if(e===Zo)n[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pe=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,_=y+c*(g+1),E=y+1+c*(g+1),S=y+1+c*g;f.push(M,_,S),f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,kg=`struct PhysicalMaterial {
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
}`,Fg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$g=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,s1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,a1=`#define PHONG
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
}`,o1=`#define PHONG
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
}`,l1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,u1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,x1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Bm,alphahash_pars_fragment:Om,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Gm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:$m,begin_vertex:Zm,beginnormal_vertex:Km,bsdfs:Jm,iridescence_fragment:jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:lg,cube_uv_reflection_fragment:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:fg,emissivemap_fragment:dg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:vg,envmap_pars_fragment:yg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Pg,envmap_vertex:_g,fog_vertex:bg,fog_pars_vertex:wg,fog_fragment:Eg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Ig,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:zg,lights_phong_pars_fragment:Ug,lights_physical_fragment:Ng,lights_physical_pars_fragment:kg,lights_fragment_begin:Fg,lights_fragment_maps:Bg,lights_fragment_end:Og,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:$g,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Jg,morphcolor_vertex:jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ax,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:fx,packing:dx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:_x,shadowmap_vertex:bx,shadowmask_pars_fragment:wx,skinbase_vertex:Ex,skinning_pars_vertex:Sx,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Px,transmission_fragment:Lx,transmission_pars_fragment:Dx,uv_pars_fragment:zx,uv_pars_vertex:Ux,uv_vertex:Nx,worldpos_vertex:kx,background_vert:Fx,background_frag:Bx,backgroundCube_vert:Ox,backgroundCube_frag:Hx,cube_vert:Vx,cube_frag:Gx,depth_vert:Wx,depth_frag:Xx,distanceRGBA_vert:qx,distanceRGBA_frag:Yx,equirect_vert:$x,equirect_frag:Zx,linedashed_vert:Kx,linedashed_frag:Jx,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:t1,meshlambert_frag:e1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:s1,meshnormal_frag:r1,meshphong_vert:a1,meshphong_frag:o1,meshphysical_vert:l1,meshphysical_frag:c1,meshtoon_vert:h1,meshtoon_frag:u1,points_vert:f1,points_frag:d1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:x1},Ft={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Ei={basic:{uniforms:Dn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Dn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Nt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Dn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Dn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Dn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Nt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Dn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Dn([Ft.points,Ft.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Dn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Dn([Ft.common,Ft.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Dn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Dn([Ft.sprite,Ft.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Dn([Ft.common,Ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Dn([Ft.lights,Ft.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ei.physical={uniforms:Dn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Po={r:0,b:0,g:0},Vs=new Ye,v1=new Gt;function y1(i,t,e,n,s,r,a){let o=new Nt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1,_=p(y);_===null?g(o,l):_&&_.isColor&&(g(_,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let _=p(M);_&&(_.isCubeTexture||_.mapping===Tl)?(h===void 0&&(h=new Xt(new ne(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Nr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vs.copy(M.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(Vs)),h.material.toneMapped=ye.getTransfer(_.colorSpace)!==Ie,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Xt(new Pe(2,2),new $e({name:"BackgroundMaterial",uniforms:Nr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ye.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,M){y.getRGB(Po,Qd(i)),n.buffers.color.setClear(Po.r,Po.g,Po.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(o,l)},render:x,addToRenderList:m}}function M1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,R,L,k,N){let G=!1,H=u(k,L,R);r!==H&&(r=H,c(r.object)),G=f(b,k,L,N),G&&p(b,k,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(b,R,L,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,R,L){let k=L.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let G=N[R.id];G===void 0&&(G={},N[R.id]=G);let H=G[k];return H===void 0&&(H=d(l()),G[k]=H),H}function d(b){let R=[],L=[],k=[];for(let N=0;N<e;N++)R[N]=0,L[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:b,attributes:{},index:null}}function f(b,R,L,k){let N=r.attributes,G=R.attributes,H=0,st=L.getAttributes();for(let J in st)if(st[J].location>=0){let pt=N[J],Y=G[J];if(Y===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),pt===void 0||pt.attribute!==Y||Y&&pt.data!==Y.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function p(b,R,L,k){let N={},G=R.attributes,H=0,st=L.getAttributes();for(let J in st)if(st[J].location>=0){let pt=G[J];pt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor));let Y={};Y.attribute=pt,pt&&pt.data&&(Y.data=pt.data),N[J]=Y,H++}r.attributes=N,r.attributesNum=H,r.index=k}function x(){let b=r.newAttributes;for(let R=0,L=b.length;R<L;R++)b[R]=0}function m(b){g(b,0)}function g(b,R){let L=r.newAttributes,k=r.enabledAttributes,N=r.attributeDivisors;L[b]=1,k[b]===0&&(i.enableVertexAttribArray(b),k[b]=1),N[b]!==R&&(i.vertexAttribDivisor(b,R),N[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==b[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function M(b,R,L,k,N,G,H){H===!0?i.vertexAttribIPointer(b,R,L,N,G):i.vertexAttribPointer(b,R,L,k,N,G)}function _(b,R,L,k){x();let N=k.attributes,G=L.getAttributes(),H=R.defaultAttributeValues;for(let st in G){let J=G[st];if(J.location>=0){let dt=N[st];if(dt===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),dt!==void 0){let pt=dt.normalized,Y=dt.itemSize,mt=t.get(dt);if(mt===void 0)continue;let Et=mt.buffer,W=mt.type,et=mt.bytesPerElement,vt=W===i.INT||W===i.UNSIGNED_INT||dt.gpuType===bu;if(dt.isInterleavedBufferAttribute){let xt=dt.data,zt=xt.stride,Bt=dt.offset;if(xt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<J.locationSize;Ot++)g(J.location+Ot,xt.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<J.locationSize;Ot++)m(J.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Ot=0;Ot<J.locationSize;Ot++)M(J.location+Ot,Y/J.locationSize,W,pt,zt*et,(Bt+Y/J.locationSize*Ot)*et,vt)}else{if(dt.isInstancedBufferAttribute){for(let xt=0;xt<J.locationSize;xt++)g(J.location+xt,dt.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let xt=0;xt<J.locationSize;xt++)m(J.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let xt=0;xt<J.locationSize;xt++)M(J.location+xt,Y/J.locationSize,W,pt,Y*et,Y/J.locationSize*xt*et,vt)}}else if(H!==void 0){let pt=H[st];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(J.location,pt);break;case 3:i.vertexAttrib3fv(J.location,pt);break;case 4:i.vertexAttrib4fv(J.location,pt);break;default:i.vertexAttrib1fv(J.location,pt)}}}}y()}function E(){A();for(let b in n){let R=n[b];for(let L in R){let k=R[L];for(let N in k)h(k[N].object),delete k[N];delete R[L]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let L in R){let k=R[L];for(let N in k)h(k[N].object),delete k[N];delete R[L]}delete n[b.id]}function T(b){for(let R in n){let L=n[R];if(L[b.id]===void 0)continue;let k=L[b.id];for(let N in k)h(k[N].object),delete k[N];delete L[b.id]}}function A(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function _1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function b1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==xn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==pi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==An&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:S}}function w1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new di,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,d,M,f);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function E1(i){let t=new WeakMap;function e(a,o){return o===Sa?a.mapping=Lr:o===oh&&(a.mapping=Dr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sa||o===oh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new kr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fr=class extends Ri{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,td=[.125,.215,.35,.446,.526,.582],Ys=20,Hc=new Fr,ed=new Nt,Vc=null,Gc=0,Wc=0,Xc=!1,Ws=(1+Math.sqrt(5))/2,wr=1/Ws,nd=[new D(-Ws,wr,0),new D(Ws,wr,0),new D(-wr,0,Ws),new D(wr,0,Ws),new D(0,Ws,-wr),new D(0,Ws,wr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],As=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vc,Gc,Wc),this._renderer.xr.enabled=Xc,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lr||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:We,format:xn,colorSpace:Pi,depthBuffer:!1},s=id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S1(r)),this._blurMaterial=T1(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Hc)}_sceneToCubeUV(t,e,n,s){let o=new hn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ed),h.toneMapping=Ti,h.autoClear=!1;let f=new ve({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),p=new Xt(new ne,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(ed),x=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):y===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let M=this._cubeSize;Lo(s,y*M,g>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Lr||t.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Lo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Hc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nd[(s-r-1)%nd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ys-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):Ys;m>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ys}`);let g=[],y=0;for(let T=0;T<Ys;++T){let A=T/x,w=Math.exp(-A*A/2);g.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<g.length;T++)g[T]=g[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;let _=this._sizeLods[s],E=3*_*(s>M-Sr?s-M+Sr:0),S=4*(this._cubeSize-_);Lo(e,E,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Hc)}};function S1(i){let t=[],e=[],n=[],s=i,r=i-Sr+1+td.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Sr?l=td[a-i+Sr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*f),M=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,A=S>2?0:-1,w=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(w,x*p*S),M.set(d,m*p*S);let b=[S,S,S,S,S,S];_.set(b,g*p*S)}let E=new se;E.setAttribute("position",new ee(y,x)),E.setAttribute("uv",new ee(M,m)),E.setAttribute("faceIndex",new ee(_,g)),t.push(E),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function id(i,t,e){let n=new nn(i,t,e);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T1(i,t,e){let n=new Float32Array(Ys),s=new D(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function sd(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function rd(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function A1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Sa||l===oh,h=l===Lr||l===Dr;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new As(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new As(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function R1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ya("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function C1(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){let E=y[M+0],S=y[M+1],T=y[M+2];d.push(E,S,S,T,T,E)}}else if(p!==void 0){let y=p.array;x=p.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let E=M+0,S=M+1,T=M+2;d.push(E,S,S,T,T,E)}}else return;let m=new(Jd(d)?nl:el)(d,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function I1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,n,1)}function u(d,f,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/a,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=f[y]*x[y];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function P1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L1(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*u),T=new Qo(S,_,E,u);T.type=An,T.needsUpdate=!0;let A=M*4;for(let b=0;b<u;b++){let R=m[b],L=g[b],k=y[b],N=_*E*4*b;for(let G=0;G<R.count;G++){let H=G*A;f===!0&&(s.fromBufferAttribute(R,G),S[N+H+0]=s.x,S[N+H+1]=s.y,S[N+H+2]=s.z,S[N+H+3]=0),p===!0&&(s.fromBufferAttribute(L,G),S[N+H+4]=s.x,S[N+H+5]=s.y,S[N+H+6]=s.z,S[N+H+7]=0),x===!0&&(s.fromBufferAttribute(k,G),S[N+H+8]=s.x,S[N+H+9]=s.y,S[N+H+10]=s.z,S[N+H+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new gt(_,E)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function D1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Br=class extends dn{constructor(t,e,n,s,r,a,o,l,c,h=Rr){if(h!==Rr&&h!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rr&&(n=is),n===void 0&&h===Ur&&(n=zr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ep=new dn,ad=new Br(1,1),np=new Qo,ip=new Fh,sp=new il,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cl(i,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),rn(e,n)}}function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),rn(e,n)}}function O1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),rn(e,n)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function X1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ad.compareFunction=Kd,r=ad):r=ep,e.setTexture2D(t||r,s)}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ip,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sp,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||np,s)}function Q1(i){switch(i){case 5126:return z1;case 35664:return U1;case 35665:return N1;case 35666:return k1;case 35674:return F1;case 35675:return B1;case 35676:return O1;case 5124:case 35670:return H1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return j1}}function tv(i,t){i.uniform1fv(this.addr,t)}function ev(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function nv(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function iv(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function sv(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rv(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function av(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ov(i,t){i.uniform1iv(this.addr,t)}function lv(i,t){i.uniform2iv(this.addr,t)}function cv(i,t){i.uniform3iv(this.addr,t)}function hv(i,t){i.uniform4iv(this.addr,t)}function uv(i,t){i.uniform1uiv(this.addr,t)}function fv(i,t){i.uniform2uiv(this.addr,t)}function dv(i,t){i.uniform3uiv(this.addr,t)}function pv(i,t){i.uniform4uiv(this.addr,t)}function mv(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ep,r[a])}function gv(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ip,r[a])}function xv(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sp,r[a])}function vv(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||np,r[a])}function yv(i){switch(i){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return fv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return vv}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q1(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function fd(i,t){i.seq.push(t),i.map[t.id]=t}function Mv(i,t,e){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fd(e,c===void 0?new Bh(o,i,t):new Oh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Hh(o),fd(e,u)),e=u}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Mv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _v=37297,bv=0;function wv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var pd=new ue;function Ev(i){ye._getMatrix(pd,ye.workingColorSpace,i);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Al:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function md(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wv(i.getShaderSource(t),a)}else return s}function Sv(i,t){let e=Ev(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tv(i,t){let e;switch(t){case $0:e="Linear";break;case Z0:e="Reinhard";break;case K0:e="Cineon";break;case J0:e="ACESFilmic";break;case Q0:e="AgX";break;case tm:e="Neutral";break;case j0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Do=new D;function Av(){ye.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function Cv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Iv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ma(i){return i!==""}function gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(Pv,Dv)}var Lv=new Map;function Dv(i,t){let e=le[t];if(e===void 0){let n=Lv.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vh(e)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(zv,Uv)}function Uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Nv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function kv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lr:case Dr:t="ENVMAP_TYPE_CUBE";break;case Tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Dr:t="ENVMAP_MODE_REFRACTION";break}return t}function Bv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _u:t="ENVMAP_BLENDING_MULTIPLY";break;case q0:t="ENVMAP_BLENDING_MIX";break;case Y0:t="ENVMAP_BLENDING_ADD";break}return t}function Ov(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Hv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nv(e),c=kv(e),h=Fv(e),u=Bv(e),d=Ov(e),f=Rv(e),p=Cv(r),x=s.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ma).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ma).join(`
`),g.length>0&&(g+=`
`)):(m=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),g=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?le.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Sv("linearToOutputTexel",e.outputColorSpace),Av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Vh(a),a=gd(a,e),a=xd(a,e),o=Vh(o),o=gd(o,e),o=xd(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=y+m+a,_=y+g+o,E=dd(s,s.VERTEX_SHADER,M),S=dd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(E).trim(),N=s.getShaderInfoLog(S).trim(),G=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,S);else{let st=md(s,E,"vertex"),J=md(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+st+`
`+J)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||N==="")&&(H=!1);H&&(R.diagnostics={runnable:G,programLog:L,vertexShader:{log:k,prefix:m},fragmentShader:{log:N,prefix:g}})}s.deleteShader(E),s.deleteShader(S),A=new Ir(s,x),w=Iv(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,_v)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}var Vv=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=Vv++,this.code=t,this.usedTimes=0}};function Gv(i,t,e,n,s,r,a){let o=new tl,l=new Gh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,R,L,k){let N=L.fog,G=k.geometry,H=w.isMeshStandardMaterial?L.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),J=st&&st.mapping===Tl?st.image.height:null,dt=p[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let pt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Y=pt!==void 0?pt.length:0,mt=0;G.morphAttributes.position!==void 0&&(mt=1),G.morphAttributes.normal!==void 0&&(mt=2),G.morphAttributes.color!==void 0&&(mt=3);let Et,W,et,vt;if(dt){let fe=Ei[dt];Et=fe.vertexShader,W=fe.fragmentShader}else Et=w.vertexShader,W=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),vt=l.getFragmentShaderID(w);let xt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Bt=k.isInstancedMesh===!0,Ot=k.isBatchedMesh===!0,te=!!w.map,ht=!!w.matcap,_t=!!st,F=!!w.aoMap,Yt=!!w.lightMap,Mt=!!w.bumpMap,Ht=!!w.normalMap,wt=!!w.displacementMap,Wt=!!w.emissiveMap,St=!!w.metalnessMap,P=!!w.roughnessMap,C=w.anisotropy>0,K=w.clearcoat>0,ct=w.dispersion>0,ut=w.iridescence>0,at=w.sheen>0,kt=w.transmission>0,Rt=C&&!!w.anisotropyMap,Pt=K&&!!w.clearcoatMap,U=K&&!!w.clearcoatNormalMap,z=K&&!!w.clearcoatRoughnessMap,B=ut&&!!w.iridescenceMap,q=ut&&!!w.iridescenceThicknessMap,ot=at&&!!w.sheenColorMap,lt=at&&!!w.sheenRoughnessMap,bt=!!w.specularMap,Ct=!!w.specularColorMap,Ut=!!w.specularIntensityMap,O=kt&&!!w.transmissionMap,nt=kt&&!!w.thicknessMap,X=!!w.gradientMap,j=!!w.alphaMap,yt=w.alphaTest>0,Tt=!!w.alphaHash,qt=!!w.extensions,xe=Ti;w.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ee={shaderID:dt,shaderType:w.type,shaderName:w.name,vertexShader:Et,fragmentShader:W,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&k._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&k.instanceColor!==null,instancingMorph:Bt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Pi,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:ht,envMap:_t,envMapMode:_t&&st.mapping,envMapCubeUVHeight:J,aoMap:F,lightMap:Yt,bumpMap:Mt,normalMap:Ht,displacementMap:d&&wt,emissiveMap:Wt,normalMapObjectSpace:Ht&&w.normalMapType===sm,normalMapTangentSpace:Ht&&w.normalMapType===Cu,metalnessMap:St,roughnessMap:P,anisotropy:C,anisotropyMap:Rt,clearcoat:K,clearcoatMap:Pt,clearcoatNormalMap:U,clearcoatRoughnessMap:z,dispersion:ct,iridescence:ut,iridescenceMap:B,iridescenceThicknessMap:q,sheen:at,sheenColorMap:ot,sheenRoughnessMap:lt,specularMap:bt,specularColorMap:Ct,specularIntensityMap:Ut,transmission:kt,transmissionMap:O,thicknessMap:nt,gradientMap:X,opaque:w.transparent===!1&&w.blending===Ar&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:yt,alphaHash:Tt,combine:w.combine,mapUv:te&&x(w.map.channel),aoMapUv:F&&x(w.aoMap.channel),lightMapUv:Yt&&x(w.lightMap.channel),bumpMapUv:Mt&&x(w.bumpMap.channel),normalMapUv:Ht&&x(w.normalMap.channel),displacementMapUv:wt&&x(w.displacementMap.channel),emissiveMapUv:Wt&&x(w.emissiveMap.channel),metalnessMapUv:St&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:Rt&&x(w.anisotropyMap.channel),clearcoatMapUv:Pt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:U&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:q&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:lt&&x(w.sheenRoughnessMap.channel),specularMapUv:bt&&x(w.specularMap.channel),specularColorMapUv:Ct&&x(w.specularColorMap.channel),specularIntensityMapUv:Ut&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:nt&&x(w.thicknessMap.channel),alphaMapUv:j&&x(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ht||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(te||j),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&ye.getTransfer(w.map.colorSpace)===Ie,decodeVideoTextureEmissive:Wt&&w.emissiveMap.isVideoTexture===!0&&ye.getTransfer(w.emissiveMap.colorSpace)===Ie,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===pe,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function g(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)b.push(R),b.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(b,w),M(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let b=p[w.type],R;if(b){let L=Ei[b];R=Dm.clone(L.uniforms)}else R=w.uniforms;return R}function E(w,b){let R;for(let L=0,k=h.length;L<k;L++){let N=h[L];if(N.cacheKey===b){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Hv(i,b,w,r),h.push(R)),R}function S(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function Wv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _d(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,p,x,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function o(u,d,f,p,x,m){let g=a(u,d,f,p,x,m);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function l(u,d,f,p,x,m){let g=a(u,d,f,p,x,m);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||Xv),n.length>1&&n.sort(d||Md),s.length>1&&s.sort(d||Md)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _d,i.set(n,[a])):s>=r.length?(a=new _d,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Nt};break;case"SpotLight":e={position:new D,direction:new D,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zv=0;function Kv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jv(i){let t=new Yv,e=$v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Gt,a=new Gt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,E=0,S=0,T=0;c.sort(Kv);for(let w=0,b=c.length;w<b;w++){let R=c[w],L=R.color,k=R.intensity,N=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*k,u+=L.g*k,d+=L.b*k;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],k);T++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let st=R.shadow,J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=H,f++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(L).multiplyScalar(k),H.distance=N,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;let st=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,st.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=st.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=G,_++}x++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(L).multiplyScalar(k),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=H,m++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let st=R.shadow,J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,J.shadowCameraNear=st.camera.near,J.shadowCameraFar=st.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=H,p++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(k),H.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[g]=H,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==g||A.numDirectionalShadows!==y||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=f,A.pointLength=p,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=y,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=T,n.version=Zv++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let M=c[g];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function bd(i){let t=new Jv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function jv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bd(i),t.set(s,[o])):r>=a.length?(o=new bd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xh=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qh=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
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
}`;function ey(i,t,e){let n=new $s,s=new gt,r=new gt,a=new Se,o=new Xh({depthPacking:im}),l=new qh,c={},h=e.maxTextureSize,u={[ws]:fn,[fn]:ws,[pe]:pe},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Qv,fragmentShader:ty}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bd;let g=this.type;this.render=function(S,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Si),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=g!==Qi&&this.type===Qi,N=g===Qi&&this.type!==Qi;for(let G=0,H=S.length;G<H;G++){let st=S[G],J=st.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let dt=J.getFrameExtents();if(s.multiply(dt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,J.mapSize.y=r.y)),J.map===null||k===!0||N===!0){let Y=this.type!==Qi?{minFilter:Wn,magFilter:Wn}:{};J.map!==null&&J.map.dispose(),J.map=new nn(s.x,s.y,Y),J.map.texture.name=st.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let pt=J.getViewportCount();for(let Y=0;Y<pt;Y++){let mt=J.getViewport(Y);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),L.viewport(a),J.updateMatrices(st,Y),n=J.getFrustum(),_(T,A,J.camera,st,this.type)}J.isPointLightShadow!==!0&&this.type===Qi&&y(J,A),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,R)};function y(S,T){let A=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new nn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,A,f,x,null)}function M(S,T,A,w){let b=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=b.uuid,k=T.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let G=N[k];G===void 0&&(G=b.clone(),N[k]=G,T.addEventListener("dispose",E)),b=G}if(b.visible=T.visible,b.wireframe=T.wireframe,w===Qi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=A}return b}function _(S,T,A,w,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Qi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let k=t.update(S),N=S.material;if(Array.isArray(N)){let G=k.groups;for(let H=0,st=G.length;H<st;H++){let J=G[H],dt=N[J.materialIndex];if(dt&&dt.visible){let pt=M(S,dt,w,b);S.onBeforeShadow(i,S,T,A,k,pt,J),i.renderBufferDirect(A,null,k,pt,S,J),S.onAfterShadow(i,S,T,A,k,pt,J)}}}else if(N.visible){let G=M(S,N,w,b);S.onBeforeShadow(i,S,T,A,k,G,null),i.renderBufferDirect(A,null,k,G,S,null),S.onAfterShadow(i,S,T,A,k,G,null)}}let L=S.children;for(let k=0,N=L.length;k<N;k++)_(L[k],T,A,w,b)}function E(S){S.target.removeEventListener("dispose",E);for(let A in c){let w=c[A],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var ny={[th]:eh,[nh]:rh,[ih]:ah,[Pr]:sh,[eh]:th,[rh]:nh,[ah]:ih,[sh]:Pr};function iy(i,t){function e(){let O=!1,nt=new Se,X=null,j=new Se(0,0,0,0);return{setMask:function(yt){X!==yt&&!O&&(i.colorMask(yt,yt,yt,yt),X=yt)},setLocked:function(yt){O=yt},setClear:function(yt,Tt,qt,xe,Ee){Ee===!0&&(yt*=xe,Tt*=xe,qt*=xe),nt.set(yt,Tt,qt,xe),j.equals(nt)===!1&&(i.clearColor(yt,Tt,qt,xe),j.copy(nt))},reset:function(){O=!1,X=null,j.set(-1,0,0,0)}}}function n(){let O=!1,nt=!1,X=null,j=null,yt=null;return{setReversed:function(Tt){if(nt!==Tt){let qt=t.get("EXT_clip_control");nt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let xe=yt;yt=null,this.setClear(xe)}nt=Tt},getReversed:function(){return nt},setTest:function(Tt){Tt?xt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(Tt){X!==Tt&&!O&&(i.depthMask(Tt),X=Tt)},setFunc:function(Tt){if(nt&&(Tt=ny[Tt]),j!==Tt){switch(Tt){case th:i.depthFunc(i.NEVER);break;case eh:i.depthFunc(i.ALWAYS);break;case nh:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case ih:i.depthFunc(i.EQUAL);break;case sh:i.depthFunc(i.GEQUAL);break;case rh:i.depthFunc(i.GREATER);break;case ah:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=Tt}},setLocked:function(Tt){O=Tt},setClear:function(Tt){yt!==Tt&&(nt&&(Tt=1-Tt),i.clearDepth(Tt),yt=Tt)},reset:function(){O=!1,X=null,j=null,yt=null,nt=!1}}}function s(){let O=!1,nt=null,X=null,j=null,yt=null,Tt=null,qt=null,xe=null,Ee=null;return{setTest:function(fe){O||(fe?xt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(fe){nt!==fe&&!O&&(i.stencilMask(fe),nt=fe)},setFunc:function(fe,ze,En){(X!==fe||j!==ze||yt!==En)&&(i.stencilFunc(fe,ze,En),X=fe,j=ze,yt=En)},setOp:function(fe,ze,En){(Tt!==fe||qt!==ze||xe!==En)&&(i.stencilOp(fe,ze,En),Tt=fe,qt=ze,xe=En)},setLocked:function(fe){O=fe},setClear:function(fe){Ee!==fe&&(i.clearStencil(fe),Ee=fe)},reset:function(){O=!1,nt=null,X=null,j=null,yt=null,Tt=null,qt=null,xe=null,Ee=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,y=null,M=null,_=null,E=null,S=null,T=new Nt(0,0,0),A=0,w=!1,b=null,R=null,L=null,k=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,st=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=st>=2);let dt=null,pt={},Y=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),Et=new Se().fromArray(Y),W=new Se().fromArray(mt);function et(O,nt,X,j){let yt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(O,Tt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<X;qt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(nt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Tt}let vt={};vt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Pr),Mt(!1),Ht(Tf),xt(i.CULL_FACE),F(Si);function xt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function zt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Bt(O,nt){return u[O]!==nt?(i.bindFramebuffer(O,nt),u[O]=nt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ot(O,nt){let X=f,j=!1;if(O){X=d.get(nt),X===void 0&&(X=[],d.set(nt,X));let yt=O.textures;if(X.length!==yt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,qt=yt.length;Tt<qt;Tt++)X[Tt]=i.COLOR_ATTACHMENT0+Tt;X.length=yt.length,j=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,j=!0);j&&i.drawBuffers(X)}function te(O){return p!==O?(i.useProgram(O),p=O,!0):!1}let ht={[Xs]:i.FUNC_ADD,[C0]:i.FUNC_SUBTRACT,[I0]:i.FUNC_REVERSE_SUBTRACT};ht[P0]=i.MIN,ht[L0]=i.MAX;let _t={[D0]:i.ZERO,[z0]:i.ONE,[U0]:i.SRC_COLOR,[jc]:i.SRC_ALPHA,[H0]:i.SRC_ALPHA_SATURATE,[B0]:i.DST_COLOR,[k0]:i.DST_ALPHA,[N0]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[O0]:i.ONE_MINUS_DST_COLOR,[F0]:i.ONE_MINUS_DST_ALPHA,[V0]:i.CONSTANT_COLOR,[G0]:i.ONE_MINUS_CONSTANT_COLOR,[W0]:i.CONSTANT_ALPHA,[X0]:i.ONE_MINUS_CONSTANT_ALPHA};function F(O,nt,X,j,yt,Tt,qt,xe,Ee,fe){if(O===Si){x===!0&&(zt(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),O!==R0){if(O!==m||fe!==w){if((g!==Xs||_!==Xs)&&(i.blendEquation(i.FUNC_ADD),g=Xs,_=Xs),fe)switch(O){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case Af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ss:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ss:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,M=null,E=null,S=null,T.set(0,0,0),A=0,m=O,w=fe}return}yt=yt||nt,Tt=Tt||X,qt=qt||j,(nt!==g||yt!==_)&&(i.blendEquationSeparate(ht[nt],ht[yt]),g=nt,_=yt),(X!==y||j!==M||Tt!==E||qt!==S)&&(i.blendFuncSeparate(_t[X],_t[j],_t[Tt],_t[qt]),y=X,M=j,E=Tt,S=qt),(xe.equals(T)===!1||Ee!==A)&&(i.blendColor(xe.r,xe.g,xe.b,Ee),T.copy(xe),A=Ee),m=O,w=!1}function Yt(O,nt){O.side===pe?zt(i.CULL_FACE):xt(i.CULL_FACE);let X=O.side===fn;nt&&(X=!X),Mt(X),O.blending===Ar&&O.transparent===!1?F(Si):F(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let j=O.stencilWrite;o.setTest(j),j&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Wt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function Ht(O){O!==T0?(xt(i.CULL_FACE),O!==R&&(O===Tf?i.cullFace(i.BACK):O===A0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),R=O}function wt(O){O!==L&&(H&&i.lineWidth(O),L=O)}function Wt(O,nt,X){O?(xt(i.POLYGON_OFFSET_FILL),(k!==nt||N!==X)&&(i.polygonOffset(nt,X),k=nt,N=X)):zt(i.POLYGON_OFFSET_FILL)}function St(O){O?xt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+G-1),dt!==O&&(i.activeTexture(O),dt=O)}function C(O,nt,X){X===void 0&&(dt===null?X=i.TEXTURE0+G-1:X=dt);let j=pt[X];j===void 0&&(j={type:void 0,texture:void 0},pt[X]=j),(j.type!==O||j.texture!==nt)&&(dt!==X&&(i.activeTexture(X),dt=X),i.bindTexture(O,nt||vt[O]),j.type=O,j.texture=nt)}function K(){let O=pt[dt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function U(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function B(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(O){Et.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Et.copy(O))}function lt(O){W.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),W.copy(O))}function bt(O,nt){let X=c.get(nt);X===void 0&&(X=new WeakMap,c.set(nt,X));let j=X.get(O);j===void 0&&(j=i.getUniformBlockIndex(nt,O.name),X.set(O,j))}function Ct(O,nt){let j=c.get(nt).get(O);l.get(nt)!==j&&(i.uniformBlockBinding(nt,j,O.__bindingPointIndex),l.set(nt,j))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},dt=null,pt={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,y=null,M=null,_=null,E=null,S=null,T=new Nt(0,0,0),A=0,w=!1,b=null,R=null,L=null,k=null,N=null,Et.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:zt,bindFramebuffer:Bt,drawBuffers:Ot,useProgram:te,setBlending:F,setMaterial:Yt,setFlipSided:Mt,setCullFace:Ht,setLineWidth:wt,setPolygonOffset:Wt,setScissorTest:St,activeTexture:P,bindTexture:C,unbindTexture:K,compressedTexImage2D:ct,compressedTexImage3D:ut,texImage2D:B,texImage3D:q,updateUBOMapping:bt,uniformBlockBinding:Ct,texStorage2D:U,texStorage3D:z,texSubImage2D:at,texSubImage3D:kt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Pt,scissor:ot,viewport:lt,reset:Ut}}function wd(i,t,e,n){let s=sy(n);switch(e){case Wd:return i*t;case qd:return i*t;case Yd:return i*t*2;case Su:return i*t/s.components*s.byteLength;case Tu:return i*t/s.components*s.byteLength;case $d:return i*t*2/s.components*s.byteLength;case Au:return i*t*2/s.components*s.byteLength;case Xd:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Ru:return i*t*4/s.components*s.byteLength;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hh:case fh:return Math.max(i,16)*Math.max(t,8)/4;case ch:case uh:return Math.max(i,8)*Math.max(t,8)/2;case dh:case ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Ih:case Ph:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zd:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dh:case zh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sy(i){switch(i){case pi:case Hd:return{byteLength:1,components:1};case Ta:case Vd:case We:return{byteLength:2,components:1};case wu:case Eu:return{byteLength:2,components:4};case is:case bu:case An:return{byteLength:4,components:1};case Gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ry(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,C){return f?new OffscreenCanvas(P,C):Jo("canvas")}function x(P,C,K){let ct=1,ut=St(P);if((ut.width>K||ut.height>K)&&(ct=K/Math.max(ut.width,ut.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let at=Math.floor(ct*ut.width),kt=Math.floor(ct*ut.height);u===void 0&&(u=p(at,kt));let Rt=C?p(at,kt):u;return Rt.width=at,Rt.height=kt,Rt.getContext("2d").drawImage(P,0,0,at,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+at+"x"+kt+")."),Rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,C,K,ct,ut=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=C;if(C===i.RED&&(K===i.FLOAT&&(at=i.R32F),K===i.HALF_FLOAT&&(at=i.R16F),K===i.UNSIGNED_BYTE&&(at=i.R8)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.R8UI),K===i.UNSIGNED_SHORT&&(at=i.R16UI),K===i.UNSIGNED_INT&&(at=i.R32UI),K===i.BYTE&&(at=i.R8I),K===i.SHORT&&(at=i.R16I),K===i.INT&&(at=i.R32I)),C===i.RG&&(K===i.FLOAT&&(at=i.RG32F),K===i.HALF_FLOAT&&(at=i.RG16F),K===i.UNSIGNED_BYTE&&(at=i.RG8)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RG8UI),K===i.UNSIGNED_SHORT&&(at=i.RG16UI),K===i.UNSIGNED_INT&&(at=i.RG32UI),K===i.BYTE&&(at=i.RG8I),K===i.SHORT&&(at=i.RG16I),K===i.INT&&(at=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGB8UI),K===i.UNSIGNED_SHORT&&(at=i.RGB16UI),K===i.UNSIGNED_INT&&(at=i.RGB32UI),K===i.BYTE&&(at=i.RGB8I),K===i.SHORT&&(at=i.RGB16I),K===i.INT&&(at=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),K===i.UNSIGNED_INT&&(at=i.RGBA32UI),K===i.BYTE&&(at=i.RGBA8I),K===i.SHORT&&(at=i.RGBA16I),K===i.INT&&(at=i.RGBA32I)),C===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),C===i.RGBA){let kt=ut?Al:ye.getTransfer(ct);K===i.FLOAT&&(at=i.RGBA32F),K===i.HALF_FLOAT&&(at=i.RGBA16F),K===i.UNSIGNED_BYTE&&(at=kt===Ie?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(P,C){let K;return P?C===null||C===is||C===zr?K=i.DEPTH24_STENCIL8:C===An?K=i.DEPTH32F_STENCIL8:C===Ta&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===is||C===zr?K=i.DEPTH_COMPONENT24:C===An?K=i.DEPTH_COMPONENT32F:C===Ta&&(K=i.DEPTH_COMPONENT16),K}function E(P,C){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wn&&P.minFilter!==Ge?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function S(P){let C=P.target;C.removeEventListener("dispose",S),A(C),C.isVideoTexture&&h.delete(C)}function T(P){let C=P.target;C.removeEventListener("dispose",T),b(C)}function A(P){let C=n.get(P);if(C.__webglInit===void 0)return;let K=P.source,ct=d.get(K);if(ct){let ut=ct[C.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&w(P),Object.keys(ct).length===0&&d.delete(K)}n.remove(P)}function w(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let K=P.source,ct=d.get(K);delete ct[C.__cacheKey],a.memory.textures--}function b(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(C.__webglFramebuffer[ct]))for(let ut=0;ut<C.__webglFramebuffer[ct].length;ut++)i.deleteFramebuffer(C.__webglFramebuffer[ct][ut]);else i.deleteFramebuffer(C.__webglFramebuffer[ct]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ct])}else{if(Array.isArray(C.__webglFramebuffer))for(let ct=0;ct<C.__webglFramebuffer.length;ct++)i.deleteFramebuffer(C.__webglFramebuffer[ct]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ct=0;ct<C.__webglColorRenderbuffer.length;ct++)C.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ct]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let K=P.textures;for(let ct=0,ut=K.length;ct<ut;ct++){let at=n.get(K[ct]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(K[ct])}n.remove(P)}let R=0;function L(){R=0}function k(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function N(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function G(P,C){let K=n.get(P);if(P.isVideoTexture&&wt(P),P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){let ct=P.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(K,P,C);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function H(P,C){let K=n.get(P);if(P.version>0&&K.__version!==P.version){W(K,P,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function st(P,C){let K=n.get(P);if(P.version>0&&K.__version!==P.version){W(K,P,C);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function J(P,C){let K=n.get(P);if(P.version>0&&K.__version!==P.version){et(K,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let dt={[vn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[lh]:i.MIRRORED_REPEAT},pt={[Wn]:i.NEAREST,[em]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[xc]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},Y={[rm]:i.NEVER,[um]:i.ALWAYS,[am]:i.LESS,[Kd]:i.LEQUAL,[om]:i.EQUAL,[hm]:i.GEQUAL,[lm]:i.GREATER,[cm]:i.NOTEQUAL};function mt(P,C){if(C.type===An&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ge||C.magFilter===xc||C.magFilter===fo||C.magFilter===un||C.minFilter===Ge||C.minFilter===xc||C.minFilter===fo||C.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,dt[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,dt[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,dt[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,pt[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,pt[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Y[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Wn||C.minFilter!==fo&&C.minFilter!==un||C.type===An&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Et(P,C){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",S));let ct=C.source,ut=d.get(ct);ut===void 0&&(ut={},d.set(ct,ut));let at=N(C);if(at!==P.__cacheKey){ut[at]===void 0&&(ut[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ut[at].usedTimes++;let kt=ut[P.__cacheKey];kt!==void 0&&(ut[P.__cacheKey].usedTimes--,kt.usedTimes===0&&w(C)),P.__cacheKey=at,P.__webglTexture=ut[at].texture}return K}function W(P,C,K){let ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ct=i.TEXTURE_3D);let ut=Et(P,C),at=C.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+K);let kt=n.get(at);if(at.version!==kt.__version||ut===!0){e.activeTexture(i.TEXTURE0+K);let Rt=ye.getPrimaries(ye.workingColorSpace),Pt=C.colorSpace===bs?null:ye.getPrimaries(C.colorSpace),U=C.colorSpace===bs||Rt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let z=x(C.image,!1,s.maxTextureSize);z=Wt(C,z);let B=r.convert(C.format,C.colorSpace),q=r.convert(C.type),ot=M(C.internalFormat,B,q,C.colorSpace,C.isVideoTexture);mt(ct,C);let lt,bt=C.mipmaps,Ct=C.isVideoTexture!==!0,Ut=kt.__version===void 0||ut===!0,O=at.dataReady,nt=E(C,z);if(C.isDepthTexture)ot=_(C.format===Ur,C.type),Ut&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,ot,z.width,z.height):e.texImage2D(i.TEXTURE_2D,0,ot,z.width,z.height,0,B,q,null));else if(C.isDataTexture)if(bt.length>0){Ct&&Ut&&e.texStorage2D(i.TEXTURE_2D,nt,ot,bt[0].width,bt[0].height);for(let X=0,j=bt.length;X<j;X++)lt=bt[X],Ct?O&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,lt.width,lt.height,B,q,lt.data):e.texImage2D(i.TEXTURE_2D,X,ot,lt.width,lt.height,0,B,q,lt.data);C.generateMipmaps=!1}else Ct?(Ut&&e.texStorage2D(i.TEXTURE_2D,nt,ot,z.width,z.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,B,q,z.data)):e.texImage2D(i.TEXTURE_2D,0,ot,z.width,z.height,0,B,q,z.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ct&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ot,bt[0].width,bt[0].height,z.depth);for(let X=0,j=bt.length;X<j;X++)if(lt=bt[X],C.format!==xn)if(B!==null)if(Ct){if(O)if(C.layerUpdates.size>0){let yt=wd(lt.width,lt.height,C.format,C.type);for(let Tt of C.layerUpdates){let qt=lt.data.subarray(Tt*yt/lt.data.BYTES_PER_ELEMENT,(Tt+1)*yt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,Tt,lt.width,lt.height,1,B,qt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,lt.width,lt.height,z.depth,B,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ot,lt.width,lt.height,z.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,lt.width,lt.height,z.depth,B,q,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,ot,lt.width,lt.height,z.depth,0,B,q,lt.data)}else{Ct&&Ut&&e.texStorage2D(i.TEXTURE_2D,nt,ot,bt[0].width,bt[0].height);for(let X=0,j=bt.length;X<j;X++)lt=bt[X],C.format!==xn?B!==null?Ct?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,lt.width,lt.height,B,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,ot,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?O&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,lt.width,lt.height,B,q,lt.data):e.texImage2D(i.TEXTURE_2D,X,ot,lt.width,lt.height,0,B,q,lt.data)}else if(C.isDataArrayTexture)if(Ct){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ot,z.width,z.height,z.depth),O)if(C.layerUpdates.size>0){let X=wd(z.width,z.height,C.format,C.type);for(let j of C.layerUpdates){let yt=z.data.subarray(j*X/z.data.BYTES_PER_ELEMENT,(j+1)*X/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,z.width,z.height,1,B,q,yt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,B,q,z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,z.width,z.height,z.depth,0,B,q,z.data);else if(C.isData3DTexture)Ct?(Ut&&e.texStorage3D(i.TEXTURE_3D,nt,ot,z.width,z.height,z.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,B,q,z.data)):e.texImage3D(i.TEXTURE_3D,0,ot,z.width,z.height,z.depth,0,B,q,z.data);else if(C.isFramebufferTexture){if(Ut)if(Ct)e.texStorage2D(i.TEXTURE_2D,nt,ot,z.width,z.height);else{let X=z.width,j=z.height;for(let yt=0;yt<nt;yt++)e.texImage2D(i.TEXTURE_2D,yt,ot,X,j,0,B,q,null),X>>=1,j>>=1}}else if(bt.length>0){if(Ct&&Ut){let X=St(bt[0]);e.texStorage2D(i.TEXTURE_2D,nt,ot,X.width,X.height)}for(let X=0,j=bt.length;X<j;X++)lt=bt[X],Ct?O&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,B,q,lt):e.texImage2D(i.TEXTURE_2D,X,ot,B,q,lt);C.generateMipmaps=!1}else if(Ct){if(Ut){let X=St(z);e.texStorage2D(i.TEXTURE_2D,nt,ot,X.width,X.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,B,q,z)}else e.texImage2D(i.TEXTURE_2D,0,ot,B,q,z);m(C)&&g(ct),kt.__version=at.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function et(P,C,K){if(C.image.length!==6)return;let ct=Et(P,C),ut=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let at=n.get(ut);if(ut.version!==at.__version||ct===!0){e.activeTexture(i.TEXTURE0+K);let kt=ye.getPrimaries(ye.workingColorSpace),Rt=C.colorSpace===bs?null:ye.getPrimaries(C.colorSpace),Pt=C.colorSpace===bs||kt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let U=C.isCompressedTexture||C.image[0].isCompressedTexture,z=C.image[0]&&C.image[0].isDataTexture,B=[];for(let j=0;j<6;j++)!U&&!z?B[j]=x(C.image[j],!0,s.maxCubemapSize):B[j]=z?C.image[j].image:C.image[j],B[j]=Wt(C,B[j]);let q=B[0],ot=r.convert(C.format,C.colorSpace),lt=r.convert(C.type),bt=M(C.internalFormat,ot,lt,C.colorSpace),Ct=C.isVideoTexture!==!0,Ut=at.__version===void 0||ct===!0,O=ut.dataReady,nt=E(C,q);mt(i.TEXTURE_CUBE_MAP,C);let X;if(U){Ct&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,bt,q.width,q.height);for(let j=0;j<6;j++){X=B[j].mipmaps;for(let yt=0;yt<X.length;yt++){let Tt=X[yt];C.format!==xn?ot!==null?Ct?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,0,0,Tt.width,Tt.height,ot,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,0,0,Tt.width,Tt.height,ot,lt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,bt,Tt.width,Tt.height,0,ot,lt,Tt.data)}}}else{if(X=C.mipmaps,Ct&&Ut){X.length>0&&nt++;let j=St(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,bt,j.width,j.height)}for(let j=0;j<6;j++)if(z){Ct?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,B[j].width,B[j].height,ot,lt,B[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,bt,B[j].width,B[j].height,0,ot,lt,B[j].data);for(let yt=0;yt<X.length;yt++){let qt=X[yt].image[j].image;Ct?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,0,0,qt.width,qt.height,ot,lt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,bt,qt.width,qt.height,0,ot,lt,qt.data)}}else{Ct?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ot,lt,B[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,bt,ot,lt,B[j]);for(let yt=0;yt<X.length;yt++){let Tt=X[yt];Ct?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,0,0,ot,lt,Tt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,bt,ot,lt,Tt.image[j])}}}m(C)&&g(i.TEXTURE_CUBE_MAP),at.__version=ut.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function vt(P,C,K,ct,ut,at){let kt=r.convert(K.format,K.colorSpace),Rt=r.convert(K.type),Pt=M(K.internalFormat,kt,Rt,K.colorSpace),U=n.get(C),z=n.get(K);if(z.__renderTarget=C,!U.__hasExternalTextures){let B=Math.max(1,C.width>>at),q=Math.max(1,C.height>>at);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,at,Pt,B,q,C.depth,0,kt,Rt,null):e.texImage2D(ut,at,Pt,B,q,0,kt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ht(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ut,z.__webglTexture,0,Mt(C)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ut,z.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(P,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let ct=C.depthTexture,ut=ct&&ct.isDepthTexture?ct.type:null,at=_(C.stencilBuffer,ut),kt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=Mt(C);Ht(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,at,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,at,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,at,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,P)}else{let ct=C.textures;for(let ut=0;ut<ct.length;ut++){let at=ct[ut],kt=r.convert(at.format,at.colorSpace),Rt=r.convert(at.type),Pt=M(at.internalFormat,kt,Rt,at.colorSpace),U=Mt(C);K&&Ht(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,Pt,C.width,C.height):Ht(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,Pt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(C.depthTexture);ct.__renderTarget=C,(!ct.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);let ut=ct.__webglTexture,at=Mt(C);if(C.depthTexture.format===Rr)Ht(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(C.depthTexture.format===Ur)Ht(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Bt(P){let C=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ct){let ut=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ct.removeEventListener("dispose",ut)};ct.addEventListener("dispose",ut),C.__depthDisposeCallback=ut}C.__boundDepthTexture=ct}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");zt(C.__webglFramebuffer,P)}else if(K){C.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ct]),C.__webglDepthbuffer[ct]===void 0)C.__webglDepthbuffer[ct]=i.createRenderbuffer(),xt(C.__webglDepthbuffer[ct],P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=C.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),xt(C.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(P,C,K){let ct=n.get(P);C!==void 0&&vt(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Bt(P)}function te(P){let C=P.texture,K=n.get(P),ct=n.get(C);P.addEventListener("dispose",T);let ut=P.textures,at=P.isWebGLCubeRenderTarget===!0,kt=ut.length>1;if(kt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=C.version,a.memory.textures++),at){K.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[Rt]=[];for(let Pt=0;Pt<C.mipmaps.length;Pt++)K.__webglFramebuffer[Rt][Pt]=i.createFramebuffer()}else K.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let Rt=0;Rt<C.mipmaps.length;Rt++)K.__webglFramebuffer[Rt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Rt=0,Pt=ut.length;Rt<Pt;Rt++){let U=n.get(ut[Rt]);U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ht(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Rt=0;Rt<ut.length;Rt++){let Pt=ut[Rt];K.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Rt]);let U=r.convert(Pt.format,Pt.colorSpace),z=r.convert(Pt.type),B=M(Pt.internalFormat,U,z,Pt.colorSpace,P.isXRRenderTarget===!0),q=Mt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,B,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,K.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),mt(i.TEXTURE_CUBE_MAP,C);for(let Rt=0;Rt<6;Rt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)vt(K.__webglFramebuffer[Rt][Pt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Pt);else vt(K.__webglFramebuffer[Rt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);m(C)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Rt=0,Pt=ut.length;Rt<Pt;Rt++){let U=ut[Rt],z=n.get(U);e.bindTexture(i.TEXTURE_2D,z.__webglTexture),mt(i.TEXTURE_2D,U),vt(K.__webglFramebuffer,P,U,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),m(U)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ct.__webglTexture),mt(Rt,C),C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)vt(K.__webglFramebuffer[Pt],P,C,i.COLOR_ATTACHMENT0,Rt,Pt);else vt(K.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,Rt,0);m(C)&&g(Rt),e.unbindTexture()}P.depthBuffer&&Bt(P)}function ht(P){let C=P.textures;for(let K=0,ct=C.length;K<ct;K++){let ut=C[K];if(m(ut)){let at=y(P),kt=n.get(ut).__webglTexture;e.bindTexture(at,kt),g(at),e.unbindTexture()}}}let _t=[],F=[];function Yt(P){if(P.samples>0){if(Ht(P)===!1){let C=P.textures,K=P.width,ct=P.height,ut=i.COLOR_BUFFER_BIT,at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(P),Rt=C.length>1;if(Rt)for(let Pt=0;Pt<C.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Pt=0;Pt<C.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);let U=n.get(C[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,K,ct,0,0,K,ct,ut,i.NEAREST),l===!0&&(_t.length=0,F.length=0,_t.push(i.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(_t.push(at),F.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Pt=0;Pt<C.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);let U=n.get(C[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Mt(P){return Math.min(s.maxSamples,P.samples)}function Ht(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function wt(P){let C=a.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function Wt(P,C){let K=P.colorSpace,ct=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Pi&&K!==bs&&(ye.getTransfer(K)===Ie?(ct!==xn||ut!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}function St(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=st,this.setTextureCube=J,this.rebindTextures=Ot,this.setupRenderTarget=te,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ht}function ay(i,t){function e(n,s=bs){let r,a=ye.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===wu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hd)return i.BYTE;if(n===Vd)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===bu)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===We)return i.HALF_FLOAT;if(n===Wd)return i.ALPHA;if(n===Xd)return i.RGB;if(n===xn)return i.RGBA;if(n===qd)return i.LUMINANCE;if(n===Yd)return i.LUMINANCE_ALPHA;if(n===Rr)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===Su)return i.RED;if(n===Tu)return i.RED_INTEGER;if(n===$d)return i.RG;if(n===Au)return i.RG_INTEGER;if(n===Ru)return i.RGBA_INTEGER;if(n===Go||n===Wo||n===Xo||n===qo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===hh||n===uh||n===fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===ph||n===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===ph)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gh||n===xh||n===vh||n===yh||n===Mh||n===_h||n===bh||n===wh||n===Eh||n===Sh||n===Th||n===Ah||n===Rh||n===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_h)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Th)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ah)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ch)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Ih||n===Ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zd||n===Lh||n===Dh||n===zh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yh=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ne=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},oy={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:ly,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends Ts{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=new $h,m=e.getContextAttributes(),g=null,y=null,M=[],_=[],E=new gt,S=null,T=new hn;T.viewport=new Se;let A=new hn;A.viewport=new Se;let w=[T,A],b=new Yh,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=M[W];return et===void 0&&(et=new _a,M[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=M[W];return et===void 0&&(et=new _a,M[W]=et),et.getGripSpace()},this.getHand=function(W){let et=M[W];return et===void 0&&(et=new _a,M[W]=et),et.getHandSpace()};function k(W){let et=_.indexOf(W.inputSource);if(et===-1)return;let vt=M[et];vt!==void 0&&(vt.update(W.inputSource,W.frame,c||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let W=0;W<M.length;W++){let et=_[W];et!==null&&(_[W]=null,M[W].disconnect(et))}R=null,L=null,x.reset(),t.setRenderTarget(g),f=null,d=null,u=null,s=null,y=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new nn(f.framebufferWidth,f.framebufferHeight,{format:xn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,vt=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Ur:Rr,vt=m.stencil?zr:is);let zt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new nn(d.textureWidth,d.textureHeight,{format:xn,type:pi,depthTexture:new Br(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(W){for(let et=0;et<W.removed.length;et++){let vt=W.removed[et],xt=_.indexOf(vt);xt>=0&&(_[xt]=null,M[xt].disconnect(vt))}for(let et=0;et<W.added.length;et++){let vt=W.added[et],xt=_.indexOf(vt);if(xt===-1){for(let Bt=0;Bt<M.length;Bt++)if(Bt>=_.length){_.push(vt),xt=Bt;break}else if(_[Bt]===null){_[Bt]=vt,xt=Bt;break}if(xt===-1)break}let zt=M[xt];zt&&zt.connect(vt)}}let H=new D,st=new D;function J(W,et,vt){H.setFromMatrixPosition(et.matrixWorld),st.setFromMatrixPosition(vt.matrixWorld);let xt=H.distanceTo(st),zt=et.projectionMatrix.elements,Bt=vt.projectionMatrix.elements,Ot=zt[14]/(zt[10]-1),te=zt[14]/(zt[10]+1),ht=(zt[9]+1)/zt[5],_t=(zt[9]-1)/zt[5],F=(zt[8]-1)/zt[0],Yt=(Bt[8]+1)/Bt[0],Mt=Ot*F,Ht=Ot*Yt,wt=xt/(-F+Yt),Wt=wt*-F;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Wt),W.translateZ(wt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),zt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let St=Ot+wt,P=te+wt,C=Mt-Wt,K=Ht+(xt-Wt),ct=ht*te/P*St,ut=_t*te/P*St;W.projectionMatrix.makePerspective(C,K,ct,ut,St,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function dt(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,vt=W.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),b.near=A.near=T.near=et,b.far=A.far=T.far=vt,(R!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,L=b.far),T.layers.mask=W.layers.mask|2,A.layers.mask=W.layers.mask|4,b.layers.mask=T.layers.mask|A.layers.mask;let xt=W.parent,zt=b.cameras;dt(b,xt);for(let Bt=0;Bt<zt.length;Bt++)dt(zt[Bt],xt);zt.length===2?J(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),pt(W,b,xt)};function pt(W,et,vt){vt===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ko*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Y=null;function mt(W,et){if(h=et.getViewerPose(c||a),p=et,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let xt=!1;vt.length!==b.cameras.length&&(b.cameras.length=0,xt=!0);for(let Bt=0;Bt<vt.length;Bt++){let Ot=vt[Bt],te=null;if(f!==null)te=f.getViewport(Ot);else{let _t=u.getViewSubImage(d,Ot);te=_t.viewport,Bt===0&&(t.setRenderTargetTextures(y,_t.colorTexture,d.ignoreDepthValues?void 0:_t.depthStencilTexture),t.setRenderTarget(y))}let ht=w[Bt];ht===void 0&&(ht=new hn,ht.layers.enable(Bt),ht.viewport=new Se,w[Bt]=ht),ht.matrix.fromArray(Ot.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Ot.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(te.x,te.y,te.width,te.height),Bt===0&&(b.matrix.copy(ht.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xt===!0&&b.cameras.push(ht)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Bt=u.getDepthInformation(vt[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(t,Bt,s.renderState)}}for(let vt=0;vt<M.length;vt++){let xt=_[vt],zt=M[vt];xt!==null&&zt!==void 0&&zt.update(xt,et,c||a)}Y&&Y(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let Et=new tp;Et.setAnimationLoop(mt),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},Gs=new Ye,hy=new Gt;function uy(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,Gs.copy(_),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),m.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(Gs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function c(y,M){let _=s[y.id];_===void 0&&(p(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){let M=u();y.__bindingPointIndex=M;let _=i.createBuffer(),E=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,T=_.length;S<T;S++){let A=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,b=A.length;w<b;w++){let R=A[w];if(f(R,S,w,E)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],N=0;for(let G=0;G<k.length;G++){let H=k[G],st=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,L+N,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,N),N+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,_,E){let S=y.value,T=M+"_"+_;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let A=E[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(y){let M=y.uniforms,_=0,E=16;for(let T=0,A=M.length;T<A;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,R=w.length;b<R;b++){let L=w[b],k=Array.isArray(L.value)?L.value:[L.value];for(let N=0,G=k.length;N<G;N++){let H=k[N],st=x(H),J=_%E,dt=J%st.boundary,pt=J+dt;_+=dt,pt!==0&&E-pt<st.storage&&(_+=E-pt),L.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=st.storage}}}let S=_%E;return S>0&&(_+=E-S),y.__size=_,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var sl=class{constructor(t={}){let{canvas:e=dm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=Ti,this.toneMappingExposure=1;let _=this,E=!1,S=0,T=0,A=null,w=-1,b=null,R=new Se,L=new Se,k=null,N=new Nt(0),G=0,H=e.width,st=e.height,J=1,dt=null,pt=null,Y=new Se(0,0,H,st),mt=new Se(0,0,H,st),Et=!1,W=new $s,et=!1,vt=!1,xt=new Gt,zt=new Gt,Bt=new D,Ot=new Se,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function _t(){return A===null?J:1}let F=n;function Yt(I,$){return e.getContext(I,$)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yu}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),F===null){let $="webgl2";if(F=Yt($,I),F===null)throw Yt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Mt,Ht,wt,Wt,St,P,C,K,ct,ut,at,kt,Rt,Pt,U,z,B,q,ot,lt,bt,Ct,Ut,O;function nt(){Mt=new R1(F),Mt.init(),Ct=new ay(F,Mt),Ht=new b1(F,Mt,t,Ct),wt=new iy(F,Mt),Ht.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Wt=new P1(F),St=new Wv,P=new ry(F,Mt,wt,St,Ht,Ct,Wt),C=new E1(_),K=new A1(_),ct=new Fm(F),Ut=new M1(F,ct),ut=new C1(F,ct,Wt,Ut),at=new D1(F,ut,ct,Wt),ot=new L1(F,Ht,P),z=new w1(St),kt=new Gv(_,C,K,Mt,Ht,Ut,z),Rt=new uy(_,St),Pt=new qv,U=new jv(Mt),q=new y1(_,C,K,wt,at,f,l),B=new ey(_,at,Ht),O=new fy(F,Wt,Ht,wt),lt=new _1(F,Mt,Wt),bt=new I1(F,Mt,Wt),Wt.programs=kt.programs,_.capabilities=Ht,_.extensions=Mt,_.properties=St,_.renderLists=Pt,_.shadowMap=B,_.state=wt,_.info=Wt}nt();let X=new Zh(_,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=Mt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Mt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(H,st,!1))},this.getSize=function(I){return I.set(H,st)},this.setSize=function(I,$,Q=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,st=$,e.width=Math.floor(I*J),e.height=Math.floor($*J),Q===!0&&(e.style.width=I+"px",e.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(H*J,st*J).floor()},this.setDrawingBufferSize=function(I,$,Q){H=I,st=$,J=Q,e.width=Math.floor(I*Q),e.height=Math.floor($*Q),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(Y)},this.setViewport=function(I,$,Q,tt){I.isVector4?Y.set(I.x,I.y,I.z,I.w):Y.set(I,$,Q,tt),wt.viewport(R.copy(Y).multiplyScalar(J).round())},this.getScissor=function(I){return I.copy(mt)},this.setScissor=function(I,$,Q,tt){I.isVector4?mt.set(I.x,I.y,I.z,I.w):mt.set(I,$,Q,tt),wt.scissor(L.copy(mt).multiplyScalar(J).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(I){wt.setScissorTest(Et=I)},this.setOpaqueSort=function(I){dt=I},this.setTransparentSort=function(I){pt=I},this.getClearColor=function(I){return I.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor.apply(q,arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha.apply(q,arguments)},this.clear=function(I=!0,$=!0,Q=!0){let tt=0;if(I){let Z=!1;if(A!==null){let At=A.texture.format;Z=At===Ru||At===Au||At===Tu}if(Z){let At=A.texture.type,Vt=At===pi||At===is||At===Ta||At===zr||At===wu||At===Eu,Zt=q.getClearColor(),Kt=q.getClearAlpha(),ae=Zt.r,he=Zt.g,Jt=Zt.b;Vt?(p[0]=ae,p[1]=he,p[2]=Jt,p[3]=Kt,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=ae,x[1]=he,x[2]=Jt,x[3]=Kt,F.clearBufferiv(F.COLOR,0,x))}else tt|=F.COLOR_BUFFER_BIT}$&&(tt|=F.DEPTH_BUFFER_BIT),Q&&(tt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Pt.dispose(),U.dispose(),St.dispose(),C.dispose(),K.dispose(),at.dispose(),Ut.dispose(),O.dispose(),kt.dispose(),X.dispose(),X.removeEventListener("sessionstart",bi),X.removeEventListener("sessionend",Xi),li.stop()};function j(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let I=Wt.autoReset,$=B.enabled,Q=B.autoUpdate,tt=B.needsUpdate,Z=B.type;nt(),Wt.autoReset=I,B.enabled=$,B.autoUpdate=Q,B.needsUpdate=tt,B.type=Z}function Tt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function qt(I){let $=I.target;$.removeEventListener("dispose",qt),xe($)}function xe(I){Ee(I),St.remove(I)}function Ee(I){let $=St.get(I).programs;$!==void 0&&($.forEach(function(Q){kt.releaseProgram(Q)}),I.isShaderMaterial&&kt.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,Q,tt,Z,At){$===null&&($=te);let Vt=Z.isMesh&&Z.matrixWorld.determinant()<0,Zt=w0(I,$,Q,tt,Z);wt.setMaterial(tt,Vt);let Kt=Q.index,ae=1;if(tt.wireframe===!0){if(Kt=ut.getWireframeAttribute(Q),Kt===void 0)return;ae=2}let he=Q.drawRange,Jt=Q.attributes.position,be=he.start*ae,Ue=(he.start+he.count)*ae;At!==null&&(be=Math.max(be,At.start*ae),Ue=Math.min(Ue,(At.start+At.count)*ae)),Kt!==null?(be=Math.max(be,0),Ue=Math.min(Ue,Kt.count)):Jt!=null&&(be=Math.max(be,0),Ue=Math.min(Ue,Jt.count));let Fe=Ue-be;if(Fe<0||Fe===1/0)return;Ut.setup(Z,tt,Zt,Q,Kt);let zn,Te=lt;if(Kt!==null&&(zn=ct.get(Kt),Te=bt,Te.setIndex(zn)),Z.isMesh)tt.wireframe===!0?(wt.setLineWidth(tt.wireframeLinewidth*_t()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(Z.isLine){let jt=tt.linewidth;jt===void 0&&(jt=1),wt.setLineWidth(jt*_t()),Z.isLineSegments?Te.setMode(F.LINES):Z.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else Z.isPoints?Te.setMode(F.POINTS):Z.isSprite&&Te.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Te.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Te.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let jt=Z._multiDrawStarts,qi=Z._multiDrawCounts,Ae=Z._multiDrawCount,ci=Kt?ct.get(Kt).bytesPerElement:1,cr=St.get(tt).currentProgram.getUniforms();for(let On=0;On<Ae;On++)cr.setValue(F,"_gl_DrawID",On),Te.render(jt[On]/ci,qi[On])}else if(Z.isInstancedMesh)Te.renderInstances(be,Fe,Z.count);else if(Q.isInstancedBufferGeometry){let jt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,qi=Math.min(Q.instanceCount,jt);Te.renderInstances(be,Fe,qi)}else Te.render(be,Fe)};function fe(I,$,Q){I.transparent===!0&&I.side===pe&&I.forceSinglePass===!1?(I.side=fn,I.needsUpdate=!0,uo(I,$,Q),I.side=ws,I.needsUpdate=!0,uo(I,$,Q),I.side=pe):uo(I,$,Q)}this.compile=function(I,$,Q=null){Q===null&&(Q=I),g=U.get(Q),g.init($),M.push(g),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),I!==Q&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();let tt=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let At=Z.material;if(At)if(Array.isArray(At))for(let Vt=0;Vt<At.length;Vt++){let Zt=At[Vt];fe(Zt,Q,Z),tt.add(Zt)}else fe(At,Q,Z),tt.add(At)}),M.pop(),g=null,tt},this.compileAsync=function(I,$,Q=null){let tt=this.compile(I,$,Q);return new Promise(Z=>{function At(){if(tt.forEach(function(Vt){St.get(Vt).currentProgram.isReady()&&tt.delete(Vt)}),tt.size===0){Z(I);return}setTimeout(At,10)}Mt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let ze=null;function En(I){ze&&ze(I)}function bi(){li.stop()}function Xi(){li.start()}let li=new tp;li.setAnimationLoop(En),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(I){ze=I,X.setAnimationLoop(I),I===null?li.stop():li.start()},X.addEventListener("sessionstart",bi),X.addEventListener("sessionend",Xi),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera($),$=X.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,$,A),g=U.get(I,M.length),g.init($),M.push(g),zt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W.setFromProjectionMatrix(zt),vt=this.localClippingEnabled,et=z.init(this.clippingPlanes,vt),m=Pt.get(I,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){let At=_.xr.getDepthSensingMesh();At!==null&&la(At,$,-1/0,_.sortObjects)}la(I,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(dt,pt),ht=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ht&&q.addToRenderList(m,I),this.info.render.frame++,et===!0&&z.beginShadows();let Q=g.state.shadowsArray;B.render(Q,I,$),et===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,Z=m.transmissive;if(g.setupLights(),$.isArrayCamera){let At=$.cameras;if(Z.length>0)for(let Vt=0,Zt=At.length;Vt<Zt;Vt++){let Kt=At[Vt];_f(tt,Z,I,Kt)}ht&&q.render(I);for(let Vt=0,Zt=At.length;Vt<Zt;Vt++){let Kt=At[Vt];co(m,I,Kt,Kt.viewport)}}else Z.length>0&&_f(tt,Z,I,$),ht&&q.render(I),co(m,I,$);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,$),Ut.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(g=M[M.length-1],et===!0&&z.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function la(I,$,Q,tt){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||W.intersectsSprite(I)){tt&&Ot.setFromMatrixPosition(I.matrixWorld).applyMatrix4(zt);let Vt=at.update(I),Zt=I.material;Zt.visible&&m.push(I,Vt,Zt,Q,Ot.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||W.intersectsObject(I))){let Vt=at.update(I),Zt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ot.copy(I.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Ot.copy(Vt.boundingSphere.center)),Ot.applyMatrix4(I.matrixWorld).applyMatrix4(zt)),Array.isArray(Zt)){let Kt=Vt.groups;for(let ae=0,he=Kt.length;ae<he;ae++){let Jt=Kt[ae],be=Zt[Jt.materialIndex];be&&be.visible&&m.push(I,Vt,be,Q,Ot.z,Jt)}}else Zt.visible&&m.push(I,Vt,Zt,Q,Ot.z,null)}}let At=I.children;for(let Vt=0,Zt=At.length;Vt<Zt;Vt++)la(At[Vt],$,Q,tt)}function co(I,$,Q,tt){let Z=I.opaque,At=I.transmissive,Vt=I.transparent;g.setupLightsView(Q),et===!0&&z.setGlobalState(_.clippingPlanes,Q),tt&&wt.viewport(R.copy(tt)),Z.length>0&&ho(Z,$,Q),At.length>0&&ho(At,$,Q),Vt.length>0&&ho(Vt,$,Q),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function _f(I,$,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[tt.id]===void 0&&(g.state.transmissionRenderTarget[tt.id]=new nn(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?We:pi,minFilter:un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let At=g.state.transmissionRenderTarget[tt.id],Vt=tt.viewport||R;At.setSize(Vt.z,Vt.w);let Zt=_.getRenderTarget();_.setRenderTarget(At),_.getClearColor(N),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),ht&&q.render(Q);let Kt=_.toneMapping;_.toneMapping=Ti;let ae=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),g.setupLightsView(tt),et===!0&&z.setGlobalState(_.clippingPlanes,tt),ho(I,Q,tt),P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Jt=0,be=$.length;Jt<be;Jt++){let Ue=$[Jt],Fe=Ue.object,zn=Ue.geometry,Te=Ue.material,jt=Ue.group;if(Te.side===pe&&Fe.layers.test(tt.layers)){let qi=Te.side;Te.side=fn,Te.needsUpdate=!0,bf(Fe,Q,tt,zn,Te,jt),Te.side=qi,Te.needsUpdate=!0,he=!0}}he===!0&&(P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At))}_.setRenderTarget(Zt),_.setClearColor(N,G),ae!==void 0&&(tt.viewport=ae),_.toneMapping=Kt}function ho(I,$,Q){let tt=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,At=I.length;Z<At;Z++){let Vt=I[Z],Zt=Vt.object,Kt=Vt.geometry,ae=tt===null?Vt.material:tt,he=Vt.group;Zt.layers.test(Q.layers)&&bf(Zt,$,Q,Kt,ae,he)}}function bf(I,$,Q,tt,Z,At){I.onBeforeRender(_,$,Q,tt,Z,At),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(_,$,Q,tt,I,At),Z.transparent===!0&&Z.side===pe&&Z.forceSinglePass===!1?(Z.side=fn,Z.needsUpdate=!0,_.renderBufferDirect(Q,$,tt,Z,I,At),Z.side=ws,Z.needsUpdate=!0,_.renderBufferDirect(Q,$,tt,Z,I,At),Z.side=pe):_.renderBufferDirect(Q,$,tt,Z,I,At),I.onAfterRender(_,$,Q,tt,Z,At)}function uo(I,$,Q){$.isScene!==!0&&($=te);let tt=St.get(I),Z=g.state.lights,At=g.state.shadowsArray,Vt=Z.state.version,Zt=kt.getParameters(I,Z.state,At,$,Q),Kt=kt.getProgramCacheKey(Zt),ae=tt.programs;tt.environment=I.isMeshStandardMaterial?$.environment:null,tt.fog=$.fog,tt.envMap=(I.isMeshStandardMaterial?K:C).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,ae===void 0&&(I.addEventListener("dispose",qt),ae=new Map,tt.programs=ae);let he=ae.get(Kt);if(he!==void 0){if(tt.currentProgram===he&&tt.lightsStateVersion===Vt)return Ef(I,Zt),he}else Zt.uniforms=kt.getUniforms(I),I.onBeforeCompile(Zt,_),he=kt.acquireProgram(Zt,Kt),ae.set(Kt,he),tt.uniforms=Zt.uniforms;let Jt=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Jt.clippingPlanes=z.uniform),Ef(I,Zt),tt.needsLights=S0(I),tt.lightsStateVersion=Vt,tt.needsLights&&(Jt.ambientLightColor.value=Z.state.ambient,Jt.lightProbe.value=Z.state.probe,Jt.directionalLights.value=Z.state.directional,Jt.directionalLightShadows.value=Z.state.directionalShadow,Jt.spotLights.value=Z.state.spot,Jt.spotLightShadows.value=Z.state.spotShadow,Jt.rectAreaLights.value=Z.state.rectArea,Jt.ltc_1.value=Z.state.rectAreaLTC1,Jt.ltc_2.value=Z.state.rectAreaLTC2,Jt.pointLights.value=Z.state.point,Jt.pointLightShadows.value=Z.state.pointShadow,Jt.hemisphereLights.value=Z.state.hemi,Jt.directionalShadowMap.value=Z.state.directionalShadowMap,Jt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Jt.spotShadowMap.value=Z.state.spotShadowMap,Jt.spotLightMatrix.value=Z.state.spotLightMatrix,Jt.spotLightMap.value=Z.state.spotLightMap,Jt.pointShadowMap.value=Z.state.pointShadowMap,Jt.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.currentProgram=he,tt.uniformsList=null,he}function wf(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=Ir.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Ef(I,$){let Q=St.get(I);Q.outputColorSpace=$.outputColorSpace,Q.batching=$.batching,Q.batchingColor=$.batchingColor,Q.instancing=$.instancing,Q.instancingColor=$.instancingColor,Q.instancingMorph=$.instancingMorph,Q.skinning=$.skinning,Q.morphTargets=$.morphTargets,Q.morphNormals=$.morphNormals,Q.morphColors=$.morphColors,Q.morphTargetsCount=$.morphTargetsCount,Q.numClippingPlanes=$.numClippingPlanes,Q.numIntersection=$.numClipIntersection,Q.vertexAlphas=$.vertexAlphas,Q.vertexTangents=$.vertexTangents,Q.toneMapping=$.toneMapping}function w0(I,$,Q,tt,Z){$.isScene!==!0&&($=te),P.resetTextureUnits();let At=$.fog,Vt=tt.isMeshStandardMaterial?$.environment:null,Zt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Pi,Kt=(tt.isMeshStandardMaterial?K:C).get(tt.envMap||Vt),ae=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,he=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Jt=!!Q.morphAttributes.position,be=!!Q.morphAttributes.normal,Ue=!!Q.morphAttributes.color,Fe=Ti;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let zn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Te=zn!==void 0?zn.length:0,jt=St.get(tt),qi=g.state.lights;if(et===!0&&(vt===!0||I!==b)){let Zn=I===b&&tt.id===w;z.setState(tt,I,Zn)}let Ae=!1;tt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==qi.state.version||jt.outputColorSpace!==Zt||Z.isBatchedMesh&&jt.batching===!1||!Z.isBatchedMesh&&jt.batching===!0||Z.isBatchedMesh&&jt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&jt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&jt.instancing===!1||!Z.isInstancedMesh&&jt.instancing===!0||Z.isSkinnedMesh&&jt.skinning===!1||!Z.isSkinnedMesh&&jt.skinning===!0||Z.isInstancedMesh&&jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&jt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&jt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&jt.instancingMorph===!1&&Z.morphTexture!==null||jt.envMap!==Kt||tt.fog===!0&&jt.fog!==At||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==z.numPlanes||jt.numIntersection!==z.numIntersection)||jt.vertexAlphas!==ae||jt.vertexTangents!==he||jt.morphTargets!==Jt||jt.morphNormals!==be||jt.morphColors!==Ue||jt.toneMapping!==Fe||jt.morphTargetsCount!==Te)&&(Ae=!0):(Ae=!0,jt.__version=tt.version);let ci=jt.currentProgram;Ae===!0&&(ci=uo(tt,$,Z));let cr=!1,On=!1,ca=!1,Be=ci.getUniforms(),wi=jt.uniforms;if(wt.useProgram(ci.program)&&(cr=!0,On=!0,ca=!0),tt.id!==w&&(w=tt.id,On=!0),cr||b!==I){wt.buffers.depth.getReversed()?(xt.copy(I.projectionMatrix),mm(xt),gm(xt),Be.setValue(F,"projectionMatrix",xt)):Be.setValue(F,"projectionMatrix",I.projectionMatrix),Be.setValue(F,"viewMatrix",I.matrixWorldInverse);let ps=Be.map.cameraPosition;ps!==void 0&&ps.setValue(F,Bt.setFromMatrixPosition(I.matrixWorld)),Ht.logarithmicDepthBuffer&&Be.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Be.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,On=!0,ca=!0)}if(Z.isSkinnedMesh){Be.setOptional(F,Z,"bindMatrix"),Be.setOptional(F,Z,"bindMatrixInverse");let Zn=Z.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),Be.setValue(F,"boneTexture",Zn.boneTexture,P))}Z.isBatchedMesh&&(Be.setOptional(F,Z,"batchingTexture"),Be.setValue(F,"batchingTexture",Z._matricesTexture,P),Be.setOptional(F,Z,"batchingIdTexture"),Be.setValue(F,"batchingIdTexture",Z._indirectTexture,P),Be.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Be.setValue(F,"batchingColorTexture",Z._colorsTexture,P));let ha=Q.morphAttributes;if((ha.position!==void 0||ha.normal!==void 0||ha.color!==void 0)&&ot.update(Z,Q,ci),(On||jt.receiveShadow!==Z.receiveShadow)&&(jt.receiveShadow=Z.receiveShadow,Be.setValue(F,"receiveShadow",Z.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(wi.envMap.value=Kt,wi.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&$.environment!==null&&(wi.envMapIntensity.value=$.environmentIntensity),On&&(Be.setValue(F,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&E0(wi,ca),At&&tt.fog===!0&&Rt.refreshFogUniforms(wi,At),Rt.refreshMaterialUniforms(wi,tt,J,st,g.state.transmissionRenderTarget[I.id]),Ir.upload(F,wf(jt),wi,P)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ir.upload(F,wf(jt),wi,P),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Be.setValue(F,"center",Z.center),Be.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Be.setValue(F,"normalMatrix",Z.normalMatrix),Be.setValue(F,"modelMatrix",Z.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Zn=tt.uniformsGroups;for(let ps=0,ms=Zn.length;ps<ms;ps++){let Sf=Zn[ps];O.update(Sf,ci),O.bind(Sf,ci)}}return ci}function E0(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function S0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,$,Q){St.get(I.texture).__webglTexture=$,St.get(I.depthTexture).__webglTexture=Q;let tt=St.get(I);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,$){let Q=St.get(I);Q.__webglFramebuffer=$,Q.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,Q=0){A=I,S=$,T=Q;let tt=!0,Z=null,At=!1,Vt=!1;if(I){let Kt=St.get(I);if(Kt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),tt=!1;else if(Kt.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Kt.__hasExternalTextures)P.rebindTextures(I,St.get(I.texture).__webglTexture,St.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Jt=I.depthTexture;if(Kt.__boundDepthTexture!==Jt){if(Jt!==null&&St.has(Jt)&&(I.width!==Jt.image.width||I.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let ae=I.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Vt=!0);let he=St.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(he[$])?Z=he[$][Q]:Z=he[$],At=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?Z=St.get(I).__webglMultisampledFramebuffer:Array.isArray(he)?Z=he[Q]:Z=he,R.copy(I.viewport),L.copy(I.scissor),k=I.scissorTest}else R.copy(Y).multiplyScalar(J).floor(),L.copy(mt).multiplyScalar(J).floor(),k=Et;if(wt.bindFramebuffer(F.FRAMEBUFFER,Z)&&tt&&wt.drawBuffers(I,Z),wt.viewport(R),wt.scissor(L),wt.setScissorTest(k),At){let Kt=St.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Kt.__webglTexture,Q)}else if(Vt){let Kt=St.get(I.texture),ae=$||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,Q||0,ae)}w=-1},this.readRenderTargetPixels=function(I,$,Q,tt,Z,At,Vt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=St.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Vt!==void 0&&(Zt=Zt[Vt]),Zt){wt.bindFramebuffer(F.FRAMEBUFFER,Zt);try{let Kt=I.texture,ae=Kt.format,he=Kt.type;if(!Ht.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-tt&&Q>=0&&Q<=I.height-Z&&F.readPixels($,Q,tt,Z,Ct.convert(ae),Ct.convert(he),At)}finally{let Kt=A!==null?St.get(A).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(I,$,Q,tt,Z,At,Vt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=St.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Vt!==void 0&&(Zt=Zt[Vt]),Zt){let Kt=I.texture,ae=Kt.format,he=Kt.type;if(!Ht.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=I.width-tt&&Q>=0&&Q<=I.height-Z){wt.bindFramebuffer(F.FRAMEBUFFER,Zt);let Jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.bufferData(F.PIXEL_PACK_BUFFER,At.byteLength,F.STREAM_READ),F.readPixels($,Q,tt,Z,Ct.convert(ae),Ct.convert(he),0);let be=A!==null?St.get(A).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,be);let Ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pm(F,Ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,At),F.deleteBuffer(Jt),F.deleteSync(Ue),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,$=null,Q=0){I.isTexture!==!0&&(ya("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,I=arguments[1]);let tt=Math.pow(2,-Q),Z=Math.floor(I.image.width*tt),At=Math.floor(I.image.height*tt),Vt=$!==null?$.x:0,Zt=$!==null?$.y:0;P.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Vt,Zt,Z,At),wt.unbindTexture()},this.copyTextureToTexture=function(I,$,Q=null,tt=null,Z=0){I.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,I=arguments[1],$=arguments[2],Z=arguments[3]||0,Q=null);let At,Vt,Zt,Kt,ae,he,Jt,be,Ue,Fe=I.isCompressedTexture?I.mipmaps[Z]:I.image;Q!==null?(At=Q.max.x-Q.min.x,Vt=Q.max.y-Q.min.y,Zt=Q.isBox3?Q.max.z-Q.min.z:1,Kt=Q.min.x,ae=Q.min.y,he=Q.isBox3?Q.min.z:0):(At=Fe.width,Vt=Fe.height,Zt=Fe.depth||1,Kt=0,ae=0,he=0),tt!==null?(Jt=tt.x,be=tt.y,Ue=tt.z):(Jt=0,be=0,Ue=0);let zn=Ct.convert($.format),Te=Ct.convert($.type),jt;$.isData3DTexture?(P.setTexture3D($,0),jt=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),jt=F.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),jt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);let qi=F.getParameter(F.UNPACK_ROW_LENGTH),Ae=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ci=F.getParameter(F.UNPACK_SKIP_PIXELS),cr=F.getParameter(F.UNPACK_SKIP_ROWS),On=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let ca=I.isDataArrayTexture||I.isData3DTexture,Be=$.isDataArrayTexture||$.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let wi=St.get(I),ha=St.get($),Zn=St.get(wi.__renderTarget),ps=St.get(ha.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,Zn.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ps.__webglFramebuffer);for(let ms=0;ms<Zt;ms++)ca&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(I).__webglTexture,Z,he+ms),I.isDepthTexture?(Be&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get($).__webglTexture,Z,Ue+ms),F.blitFramebuffer(Kt,ae,At,Vt,Jt,be,At,Vt,F.DEPTH_BUFFER_BIT,F.NEAREST)):Be?F.copyTexSubImage3D(jt,Z,Jt,be,Ue+ms,Kt,ae,At,Vt):F.copyTexSubImage2D(jt,Z,Jt,be,Ue+ms,Kt,ae,At,Vt);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Be?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(jt,Z,Jt,be,Ue,At,Vt,Zt,zn,Te,Fe.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(jt,Z,Jt,be,Ue,At,Vt,Zt,zn,Fe.data):F.texSubImage3D(jt,Z,Jt,be,Ue,At,Vt,Zt,zn,Te,Fe):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Z,Jt,be,At,Vt,zn,Te,Fe.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Z,Jt,be,Fe.width,Fe.height,zn,Fe.data):F.texSubImage2D(F.TEXTURE_2D,Z,Jt,be,At,Vt,zn,Te,Fe);F.pixelStorei(F.UNPACK_ROW_LENGTH,qi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ci),F.pixelStorei(F.UNPACK_SKIP_ROWS,cr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,On),Z===0&&$.generateMipmaps&&F.generateMipmap(jt),wt.unbindTexture()},this.copyTextureToTexture3D=function(I,$,Q=null,tt=null,Z=0){return I.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,I=arguments[2],$=arguments[3],Z=arguments[4]||0),ya('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,$,Q,tt,Z)},this.initRenderTarget=function(I){St.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),wt.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,wt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}},rl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ss=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Wn,h=Wn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new Gt,Ed=new Gt,zo=[],Sd=new mi,dy=new Gt,ga=new Xt,xa=new Jn,_e=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Sd.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),xa.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Ed.multiplyMatrices(n,Er),ga.matrixWorld=Ed,ga.raycast(t,zo);for(let a=0,o=zo.length;a<o;a++){let l=zo[a];l.instanceId=r,l.object=this,e.push(l)}zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,Su,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ca=class extends Ai{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},al=new D,ol=new D,Td=new Gt,va=new Aa,Uo=new Jn,Yc=new D,Ad=new D,Kh=class extends pn{constructor(t=new se,e=new Ca){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)al.fromBufferAttribute(e,s-1),ol.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=al.distanceTo(ol);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;Td.copy(s).invert(),va.copy(t.ray).applyMatrix4(Td);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=No(this,t,va,l,g,y);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=No(this,t,va,l,x,m);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=No(this,t,va,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=No(this,t,va,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function No(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(al.fromBufferAttribute(a,s),ol.fromBufferAttribute(a,r),e.distanceSqToSegment(al,ol,Yc,Ad)>n)return;Yc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Yc);if(!(l<t.near||l>t.far))return{distance:l,point:Ad.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Rd=new D,Cd=new D,ll=class extends Kh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Rd.fromBufferAttribute(e,s),Cd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rd.distanceTo(Cd);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jh=class extends Ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Id=new Gt,jh=new Aa,ko=new Jn,Fo=new D,Ia=class extends pn{constructor(t=new se,e=new Jh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;Id.copy(s).invert(),jh.copy(t.ray).applyMatrix4(Id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Fo.fromBufferAttribute(u,m),Pd(Fo,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Fo.fromBufferAttribute(u,p),Pd(Fo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pd(i,t,e,n,s,r,a){let o=jh.distanceSqToPoint(i);if(o<e){let l=new D;jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var yn=class extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],a=[],o=new D,l=new Gt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(en(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(en(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pa=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qh=class extends Pa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Bo=new D,$c=new Pu,Zc=new Pu,Kc=new Pu,rs=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),c=Bo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),$c.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Zc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Kc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Zc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Kc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($c.calc(l),Zc.calc(l),Kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ld(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function py(i,t){let e=1-i;return e*e*t}function my(i,t){return 2*(1-i)*i*t}function gy(i,t){return i*i*t}function ba(i,t,e,n){return py(i,t)+my(i,e)+gy(i,n)}function xy(i,t){let e=1-i;return e*e*e*t}function vy(i,t){let e=1-i;return 3*e*e*i*t}function yy(i,t){return 3*(1-i)*i*i*t}function My(i,t){return i*i*i*t}function wa(i,t,e,n,s){return xy(i,t)+vy(i,e)+yy(i,n)+My(i,s)}var cl=class extends jn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(t,s.x,r.x,a.x,o.x),wa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tu=class extends jn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(t,s.x,r.x,a.x,o.x),wa(t,s.y,r.y,a.y,o.y),wa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends jn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eu=class extends jn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends jn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends jn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y),ba(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ld(o,l.x,c.x,h.x,u.x),Ld(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:Qh,CatmullRomCurve3:rs,CubicBezierCurve:cl,CubicBezierCurve3:tu,EllipseCurve:Pa,LineCurve:hl,LineCurve3:eu,QuadraticBezierCurve:ul,QuadraticBezierCurve3:fl,SplineCurve:dl}),nu=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pl[s.type]().fromJSON(s))}return this}},ml=class extends nu{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hl(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ul(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new cl(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new dl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Pa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gl=class i extends se{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,d=new gt,f=new D,p=new D,x=new D,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let M=n+y*h*s,_=Math.sin(M),E=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*E,a.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),o.push(d.x,d.y);let T=l[3*S+0]*_,A=l[3*S+1],w=l[3*S+0]*E;c.push(T,A,w)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,E=_,S=_+t.length,T=_+t.length+1,A=_+1;r.push(E,S,A),r.push(T,A,S)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Or=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ie=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function y(){let _=new D,E=new D,S=0,T=(e-t)/n;for(let A=0;A<=r;A++){let w=[],b=A/r,R=b*(e-t)+t;for(let L=0;L<=s;L++){let k=L/s,N=k*l+o,G=Math.sin(N),H=Math.cos(N);E.x=R*G,E.y=-b*n+m,E.z=R*H,u.push(E.x,E.y,E.z),_.set(G,T,H).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-b),w.push(p++)}x.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let b=x[w][A],R=x[w+1][A],L=x[w+1][A+1],k=x[w][A+1];(t>0||w!==0)&&(h.push(b,R,k),S+=3),(e>0||w!==r-1)&&(h.push(R,L,k),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let E=p,S=new gt,T=new D,A=0,w=_===!0?t:e,b=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),p++;let R=p;for(let L=0;L<=s;L++){let N=L/s*l+o,G=Math.cos(N),H=Math.sin(N);T.x=w*H,T.y=m*b,T.z=w*G,u.push(T.x,T.y,T.z),d.push(0,b,0),S.x=G*.5+.5,S.y=H*.5*b+.5,f.push(S.x,S.y),p++}for(let L=0;L<s;L++){let k=E+L,N=R+L;_===!0?h.push(N,N+1,k):h.push(N+1,N,k),A+=3}c.addGroup(g,A,_===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class i extends ie{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},iu=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new D,_=new D,E=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],_),f(e[S+2],E),l(M,_,E,y)}function l(y,M,_,E){let S=E+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let w=y.clone().lerp(_,A/S),b=M.clone().lerp(_,A/S),R=S-A;for(let L=0;L<=R;L++)L===0&&A===S?T[A][L]=w:T[A][L]=w.clone().lerp(b,L/R)}for(let A=0;A<S;A++)for(let w=0;w<2*(S-A)-1;w++){let b=Math.floor(w/2);w%2===0?(d(T[A][b+1]),d(T[A+1][b]),d(T[A][b])):(d(T[A][b+1]),d(T[A+1][b+1]),d(T[A+1][b]))}}function c(y){let M=new D;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],E=a[y+4],S=Math.max(M,_,E),T=Math.min(M,_,E);S>.9&&T<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new D,M=new D,_=new D,E=new D,S=new gt,T=new gt,A=new gt;for(let w=0,b=0;w<r.length;w+=9,b+=6){y.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),S.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),E.copy(y).add(M).add(_).divideScalar(3);let R=m(E);x(S,b+0,y,R),x(T,b+2,M,R),x(A,b+4,_,R)}}function x(y,M,_,E){E<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Cs=class extends ml{constructor(t){super(t),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ml().fromJSON(s))}return this}},_y={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=Ty(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)u=i[p],d=i[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return La(r,a,e,o,l,f,0),a}};function rp(i,t,e,n,s){let r,a;if(s===ky(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Dd(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Dd(r,i[r],i[r+1],a);return a&&Il(a,a.next)&&(za(a),a=a.next),a}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Il(e,e.next)||qe(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Py(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?wy(i,n,s,r):by(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),za(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ey(Zs(i),t,e),La(i,t,e,n,s,r,2)):a===2&&Sy(i,t,e,n,s,r):La(Zs(i),t,e,n,s,r,1);break}}}function by(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Tr(s,o,r,l,a,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=su(f,p,t,e,n),y=su(x,m,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Tr(o,h,l,u,c,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Tr(o,h,l,u,c,d,_.x,_.y)&&qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Tr(o,h,l,u,c,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Tr(o,h,l,u,c,d,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ey(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Il(s,r)&&ap(s,n,n.next,r)&&Da(s,r)&&Da(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),za(n),za(n.next),n=i=r),n=n.next}while(n!==i);return Zs(n)}function Sy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zy(a,o)){let l=op(a,o);a=Zs(a,a.next),l=Zs(l,l.next),La(a,t,e,n,s,r,0),La(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ty(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=rp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Dy(c));for(s.sort(Ay),r=0;r<s.length;r++)e=Ry(s[r],e);return e}function Ay(i,t){return i.x-t.x}function Ry(i,t){let e=Cy(i,t);if(!e)return t;let n=op(e,i);return Zs(n,n.next),Zs(e,e.next)}function Cy(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Tr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Da(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Iy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Iy(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Py(i,t,e,n){let s=i;do s.z===0&&(s.z=su(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ly(s)}function Ly(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function su(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Tr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function zy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Uy(i,t)&&(Da(i,t)&&Da(t,i)&&Ny(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Il(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Il(i,t){return i.x===t.x&&i.y===t.y}function ap(i,t,e,n){let s=Ho(qe(i,t,e)),r=Ho(qe(i,t,n)),a=Ho(qe(e,n,i)),o=Ho(qe(e,n,t));return!!(s!==r&&a!==o||s===0&&Oo(i,e,t)||r===0&&Oo(i,n,t)||a===0&&Oo(e,i,n)||o===0&&Oo(e,t,n))}function Oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ho(i){return i>0?1:i<0?-1:0}function Uy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ap(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Da(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Ny(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function op(i,t){let e=new ru(i.i,i.x,i.y),n=new ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dd(i,t,e,n){let s=new ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ru(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ky(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ea=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zd(t),Ud(n,t);let a=t.length;e.forEach(zd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ud(n,e[l]);let o=_y.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ud(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ks=class i extends se{constructor(t=new Cs([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Fy,M,_=!1,E,S,T,A;g&&(M=g.getSpacedPoints(h),_=!0,d=!1,E=g.computeFrenetFrames(h,!1),S=new D,T=new D,A=new D),d||(m=0,f=0,p=0,x=0);let w=o.extractPoints(c),b=w.shape,R=w.holes;if(!Ea.isClockWise(b)){b=b.reverse();for(let ht=0,_t=R.length;ht<_t;ht++){let F=R[ht];Ea.isClockWise(F)&&(R[ht]=F.reverse())}}let k=Ea.triangulateShape(b,R),N=b;for(let ht=0,_t=R.length;ht<_t;ht++){let F=R[ht];b=b.concat(F)}function G(ht,_t,F){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(_t,F)}let H=b.length,st=k.length;function J(ht,_t,F){let Yt,Mt,Ht,wt=ht.x-_t.x,Wt=ht.y-_t.y,St=F.x-ht.x,P=F.y-ht.y,C=wt*wt+Wt*Wt,K=wt*P-Wt*St;if(Math.abs(K)>Number.EPSILON){let ct=Math.sqrt(C),ut=Math.sqrt(St*St+P*P),at=_t.x-Wt/ct,kt=_t.y+wt/ct,Rt=F.x-P/ut,Pt=F.y+St/ut,U=((Rt-at)*P-(Pt-kt)*St)/(wt*P-Wt*St);Yt=at+wt*U-ht.x,Mt=kt+Wt*U-ht.y;let z=Yt*Yt+Mt*Mt;if(z<=2)return new gt(Yt,Mt);Ht=Math.sqrt(z/2)}else{let ct=!1;wt>Number.EPSILON?St>Number.EPSILON&&(ct=!0):wt<-Number.EPSILON?St<-Number.EPSILON&&(ct=!0):Math.sign(Wt)===Math.sign(P)&&(ct=!0),ct?(Yt=-Wt,Mt=wt,Ht=Math.sqrt(C)):(Yt=wt,Mt=Wt,Ht=Math.sqrt(C/2))}return new gt(Yt/Ht,Mt/Ht)}let dt=[];for(let ht=0,_t=N.length,F=_t-1,Yt=ht+1;ht<_t;ht++,F++,Yt++)F===_t&&(F=0),Yt===_t&&(Yt=0),dt[ht]=J(N[ht],N[F],N[Yt]);let pt=[],Y,mt=dt.concat();for(let ht=0,_t=R.length;ht<_t;ht++){let F=R[ht];Y=[];for(let Yt=0,Mt=F.length,Ht=Mt-1,wt=Yt+1;Yt<Mt;Yt++,Ht++,wt++)Ht===Mt&&(Ht=0),wt===Mt&&(wt=0),Y[Yt]=J(F[Yt],F[Ht],F[wt]);pt.push(Y),mt=mt.concat(Y)}for(let ht=0;ht<m;ht++){let _t=ht/m,F=f*Math.cos(_t*Math.PI/2),Yt=p*Math.sin(_t*Math.PI/2)+x;for(let Mt=0,Ht=N.length;Mt<Ht;Mt++){let wt=G(N[Mt],dt[Mt],Yt);xt(wt.x,wt.y,-F)}for(let Mt=0,Ht=R.length;Mt<Ht;Mt++){let wt=R[Mt];Y=pt[Mt];for(let Wt=0,St=wt.length;Wt<St;Wt++){let P=G(wt[Wt],Y[Wt],Yt);xt(P.x,P.y,-F)}}}let Et=p+x;for(let ht=0;ht<H;ht++){let _t=d?G(b[ht],mt[ht],Et):b[ht];_?(T.copy(E.normals[0]).multiplyScalar(_t.x),S.copy(E.binormals[0]).multiplyScalar(_t.y),A.copy(M[0]).add(T).add(S),xt(A.x,A.y,A.z)):xt(_t.x,_t.y,0)}for(let ht=1;ht<=h;ht++)for(let _t=0;_t<H;_t++){let F=d?G(b[_t],mt[_t],Et):b[_t];_?(T.copy(E.normals[ht]).multiplyScalar(F.x),S.copy(E.binormals[ht]).multiplyScalar(F.y),A.copy(M[ht]).add(T).add(S),xt(A.x,A.y,A.z)):xt(F.x,F.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){let _t=ht/m,F=f*Math.cos(_t*Math.PI/2),Yt=p*Math.sin(_t*Math.PI/2)+x;for(let Mt=0,Ht=N.length;Mt<Ht;Mt++){let wt=G(N[Mt],dt[Mt],Yt);xt(wt.x,wt.y,u+F)}for(let Mt=0,Ht=R.length;Mt<Ht;Mt++){let wt=R[Mt];Y=pt[Mt];for(let Wt=0,St=wt.length;Wt<St;Wt++){let P=G(wt[Wt],Y[Wt],Yt);_?xt(P.x,P.y+M[h-1].y,M[h-1].x+F):xt(P.x,P.y,u+F)}}}W(),et();function W(){let ht=s.length/3;if(d){let _t=0,F=H*_t;for(let Yt=0;Yt<st;Yt++){let Mt=k[Yt];zt(Mt[2]+F,Mt[1]+F,Mt[0]+F)}_t=h+m*2,F=H*_t;for(let Yt=0;Yt<st;Yt++){let Mt=k[Yt];zt(Mt[0]+F,Mt[1]+F,Mt[2]+F)}}else{for(let _t=0;_t<st;_t++){let F=k[_t];zt(F[2],F[1],F[0])}for(let _t=0;_t<st;_t++){let F=k[_t];zt(F[0]+H*h,F[1]+H*h,F[2]+H*h)}}n.addGroup(ht,s.length/3-ht,0)}function et(){let ht=s.length/3,_t=0;vt(N,_t),_t+=N.length;for(let F=0,Yt=R.length;F<Yt;F++){let Mt=R[F];vt(Mt,_t),_t+=Mt.length}n.addGroup(ht,s.length/3-ht,1)}function vt(ht,_t){let F=ht.length;for(;--F>=0;){let Yt=F,Mt=F-1;Mt<0&&(Mt=ht.length-1);for(let Ht=0,wt=h+m*2;Ht<wt;Ht++){let Wt=H*Ht,St=H*(Ht+1),P=_t+Yt+Wt,C=_t+Mt+Wt,K=_t+Mt+St,ct=_t+Yt+St;Bt(P,C,K,ct)}}}function xt(ht,_t,F){l.push(ht),l.push(_t),l.push(F)}function zt(ht,_t,F){Ot(ht),Ot(_t),Ot(F);let Yt=s.length/3,Mt=y.generateTopUV(n,s,Yt-3,Yt-2,Yt-1);te(Mt[0]),te(Mt[1]),te(Mt[2])}function Bt(ht,_t,F,Yt){Ot(ht),Ot(_t),Ot(Yt),Ot(_t),Ot(F),Ot(Yt);let Mt=s.length/3,Ht=y.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);te(Ht[0]),te(Ht[1]),te(Ht[3]),te(Ht[1]),te(Ht[2]),te(Ht[3])}function Ot(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function te(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return By(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,t.options)}},Fy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-u),new gt(d,1-p),new gt(x,1-g)]:[new gt(o,1-l),new gt(h,1-u),new gt(f,1-p),new gt(m,1-g)]}};function By(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xl=class i extends iu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Nn=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let S=E/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+M*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+_,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],E=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(M,_,S),(g!==n-1||l<Math.PI)&&f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ke=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,m=(s+1)*(f-1)+p-1,g=(s+1)*(f-1)+p,y=(s+1)*f+p;a.push(x,m,y),a.push(m,g,y)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hr=class i extends se{constructor(t=new fl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new gt,h=new D,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),g()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],E=a.binormals[M];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,A=Math.sin(T),w=-Math.cos(T);l.x=w*_.x+A*E.x,l.y=w*_.y+A*E.y,l.z=w*_.z+A*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let E=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),T=(s+1)*M+_,A=(s+1)*(M-1)+_;p.push(E,S,A),p.push(S,T,A)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ce=class extends Ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ua=class extends ce{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var vl=class extends Ai{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Vo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},au=class extends Vr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rf,endingEnd:Rf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cf:r=t,o=2*e-n;break;case If:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cf:a=t,l=2*n-e;break;case If:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[c+E]+M*a[l+E]+_*a[u+E];return r}},ou=class extends Vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},lu=class extends Vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new au(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Uh:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Uh;case this.InterpolantFactoryMethodSmooth:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Oy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Uh;var Js=class extends gi{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=$o;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends gi{};cu.prototype.ValueTypeName="color";var hu=class extends gi{};hu.prototype.ValueTypeName="number";var uu=class extends Vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Me.slerpFlat(r,0,a,c-o,a,c,l);return r}},yl=class extends gi{InterpolantFactoryMethodLinear(t){return new uu(this.times,this.values,this.getValueSize(),t)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends gi{constructor(t,e,n){super(t,e,n)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=$o;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends gi{};fu.prototype.ValueTypeName="vector";var Nd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},du=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},Hy=new du,Na=class{constructor(t){this.manager=t!==void 0?t:Hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},pu=class extends Error{constructor(t,e){super(t),this.response=e}},mu=class extends Na{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Nd.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ji[t]!==void 0){ji[t].push({onLoad:e,onProgress:n,onError:s});return}ji[t]=[],ji[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){y();function y(){u.read().then(({done:M,value:_})=>{if(M)g.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,T=h.length;S<T;S++){let A=h[S];A.onProgress&&A.onProgress(E)}g.enqueue(_),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new pu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Nd.add(t,c);let h=ji[t];delete ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ji[t];if(h===void 0)throw this.manager.itemError(t),c;delete ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Ml=class extends Na{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new ss,o=new mu(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Gn,a.wrapT=c.wrapT!==void 0?c.wrapT:Gn,a.magFilter=c.magFilter!==void 0?c.magFilter:Ge,a.minFilter=c.minFilter!==void 0?c.minFilter:Ge,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=un),c.mipmapCount===1&&(a.minFilter=Ge),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,s),a}};var ka=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Jc=new Gt,kd=new D,Fd=new D,_l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(kd),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gu=class extends _l{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ko*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},bl=class extends ka{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xu=class extends _l{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wl=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new xu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},El=class extends ka{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Sl=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lu="\\[\\]\\.:\\/",Vy=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",Gy="[^"+Lu.replace("\\.","")+"]",Wy=/((?:WC+[\/:])*)/.source.replace("WC",Du),Xy=/(WCOD+)?/.source.replace("WCOD",Gy),qy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Yy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),$y=new RegExp("^"+Wy+Xy+qy+Yy+"$"),Zy=["material","materials","bones","map"],vu=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(t){let e=$y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=vu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yu);var Pl=class{start(){if(this.c){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=this.g=t.createGain();e.gain.value=.5,e.connect(t.destination),this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.eng=t.createGain(),this.eng.gain.value=0,this.lp.connect(this.eng),this.eng.connect(e),this.osc=[["sawtooth",.5,.4],["square",.25,.22],["sawtooth",1.01,.2],["triangle",2,.15]].map(([a,o,l])=>{let c=t.createOscillator(),h=t.createGain();return c.type=a,h.gain.value=l,c.connect(h),h.connect(this.lp),c.start(),[c,o]});let n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;let r=(a,o,l)=>{let c=t.createBufferSource(),h=t.createBiquadFilter(),u=t.createGain();return c.buffer=n,c.loop=!0,h.type=a,h.frequency.value=o,h.Q.value=l,u.gain.value=0,c.connect(h),h.connect(u),u.connect(e),c.start(),[u,h]};this.wind=r("lowpass",500,.3),this.tyre=r("bandpass",900,.8)}update(t,e,n){if(!this.c)return;let s=this.c.currentTime,r=45+t.rpm*190;for(let[a,o]of this.osc)a.frequency.setTargetAtTime(r*o*1.5,s,.03);this.lp.frequency.setTargetAtTime(260+t.rpm*1500+e*900,s,.05),this.eng.gain.setTargetAtTime(n?.1+e*.13:0,s,.06),this.wind[0].gain.setTargetAtTime(n?Math.min(.3,t.speed*t.speed*6e-5):.01,s,.1),this.wind[1].frequency.setTargetAtTime(300+t.speed*14,s,.1),this.tyre[0].gain.setTargetAtTime(n&&!t.air?Math.min(.3,t.slip*.5+(t.surf===1?t.speed*.003:0)):0,s,.05),this.tyre[1].frequency.setTargetAtTime(t.surf===0?1100:t.surf===1?420:2300,s,.05)}siren(t){if(this.c){if(!this.sr){if(!t)return;let e=this.c.createOscillator(),n=this.c.createOscillator(),s=this.c.createGain();this.sr=this.c.createGain(),this.sr.gain.value=0,e.type="triangle",e.frequency.value=900,n.frequency.value=.45,s.gain.value=330,n.connect(s),s.connect(e.frequency),e.connect(this.sr),this.sr.connect(this.g),e.start(),n.start()}this.sr.gain.setTargetAtTime(t*.16,this.c.currentTime,.15)}}beep(t,e=.15){if(!this.c)return;let n=this.c.createOscillator(),s=this.c.createGain(),r=this.c.currentTime;n.frequency.value=t,s.gain.setValueAtTime(.16,r),s.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(s),s.connect(this.g),n.start(),n.stop(r+e)}burst(t,e,n,s,r){if(!this.c||r<.02)return;let a=this.c,o=a.currentTime,l=a.createBufferSource(),c=a.createBiquadFilter(),h=a.createGain();if(!this.nb){this.nb=a.createBuffer(1,a.sampleRate,a.sampleRate);let u=this.nb.getChannelData(0);for(let d=0;d<u.length;d++)u[d]=Math.random()*2-1}l.buffer=this.nb,c.type=t,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(n,o+s),h.gain.setValueAtTime(r,o),h.gain.exponentialRampToValueAtTime(.001,o+s),l.connect(c),c.connect(h),h.connect(this.g),l.start(o,Math.random()*.4),l.stop(o+Math.min(s,.58))}shot(t){this.burst("bandpass",2600,500,.08,t*.5)}whoosh(t){this.burst("bandpass",500,2200,.5,t*.5)}boom(t){this.burst("lowpass",1800,60,.58,t*1.3),this.thump(t)}knock(t,e){if(this.burst("bandpass",e?1900:700,e?420:160,e?.22:.12,t*.8),e&&this.c){let n=this.c.currentTime,s=this.c.createOscillator(),r=this.c.createGain();s.type="triangle",s.frequency.value=340+Math.random()*420,r.gain.setValueAtTime(t*.12,n),r.gain.exponentialRampToValueAtTime(8e-4,n+.45),s.connect(r),r.connect(this.g),s.start(n),s.stop(n+.5)}}thump(t){if(!this.c)return;let e=this.c.createOscillator(),n=this.c.createGain(),s=this.c.currentTime;e.frequency.setValueAtTime(120,s),e.frequency.exponentialRampToValueAtTime(35,s+.2),n.gain.setValueAtTime(t*.6,s),n.gain.exponentialRampToValueAtTime(.001,s+.25),e.connect(n),n.connect(this.g),e.start(),e.stop(s+.3)}};function me(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new se,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=lp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=lp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function lp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ee(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Fa=new D;function Qn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Fa.copy(t),Fa[n]=0,Fa.normalize();let c=.5*a/(a+o),h=1-Fa.angleTo(i)/l;return Math.sign(Fa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ll=class extends ne{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new D,l=new D,c=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new D,x=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:p.set(1,0,0),d[g+0]=Qn(p,l,"z","y",r,n),d[g+1]=1-Qn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),d[g+0]=1-Qn(p,l,"z","y",r,n),d[g+1]=1-Qn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),d[g+0]=1-Qn(p,l,"x","z",r,t),d[g+1]=Qn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),d[g+0]=1-Qn(p,l,"x","z",r,t),d[g+1]=1-Qn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),d[g+0]=1-Qn(p,l,"x","y",r,t),d[g+1]=1-Qn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),d[g+0]=Qn(p,l,"x","y",r,t),d[g+1]=1-Qn(p,l,"y","x",r,e);break}}};function tn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var V=(i,t=0,e=1)=>i<t?t:i>e?e:i,it=(i,t,e)=>i+(t-i)*e,de=(i,t,e)=>{let n=V((e-i)/(t-i));return n*n*(3-2*n)},Is=class{constructor(t){let e=tn(t),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){let r=e()*(s+1)|0,a=n[s];n[s]=n[r],n[r]=a}this.p=new Uint8Array(512),this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let s=0;s<512;s++)this.p[s]=n[s&255];for(let s=0;s<256;s++){let r=e()*Math.PI*2;this.gx[s]=Math.cos(r),this.gy[s]=Math.sin(r)}}n(t,e,n=0){let s=Math.floor(t),r=Math.floor(e),a=t-s,o=e-r,l=s+1,c=r+1;n&&(s=(s%n+n)%n,l=(l%n+n)%n,r=(r%n+n)%n,c=(c%n+n)%n);let h=this.p,u=this.gx,d=this.gy,f=h[h[s&255]+(r&255)],p=h[h[l&255]+(r&255)],x=h[h[s&255]+(c&255)],m=h[h[l&255]+(c&255)],g=a*a*a*(a*(a*6-15)+10),y=o*o*o*(o*(o*6-15)+10),M=u[f]*a+d[f]*o,_=u[p]*(a-1)+d[p]*o,E=u[x]*a+d[x]*(o-1),S=u[m]*(a-1)+d[m]*(o-1),T=M+(_-M)*g;return(T+(E+(S-E)*g-T)*y)*1.5}fbm(t,e,n=5,s=0){let r=0,a=.5;for(let o=0;o<n;o++)r+=a*this.n(t,e,s),t*=2,e*=2,s*=2,a*=.5;return r}ridged(t,e,n=5,s=0){let r=0,a=.5,o=1;for(let l=0;l<n;l++){let c=1-Math.abs(this.n(t,e,s));c*=c,r+=a*c*o,o=V(c*1.6),t*=2,e*=2,s*=2,a*=.5}return r}cell(t,e,n){let s=Math.floor(t),r=Math.floor(e),a=9,o=9;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=s+c,u=r+l,d=this.p[this.p[(h%n+n)%n&255]+((u%n+n)%n&255)],f=h+.5+this.gx[d]*.45-t,p=u+.5+this.gy[d]*.45-e,x=Math.sqrt(f*f+p*p);x<a?(o=a,a=x):x<o&&(o=x)}return o-a}};var mn={uTime:{value:0},uSSS:{value:1},uNrm:{value:1},uRefl:{value:1},uSoft:{value:1},tRefl:{value:null},tRip:{value:null},uRip:{value:new Se(0,0,1,0)},tDyn:{value:null},uDyn:{value:0},uReflM:{value:new Gt},uSnowLit:{value:new Nt(1,1,1)}};function cp(i){let t="shadowmap_pars_fragment",e=le[t],n=e.indexOf("float getShadow("),s=e.indexOf("vec2 cubeToUV");if(n<0||s<0)throw new Error("three.js shadow chunk changed");le[t]=e.slice(0,n).replace("unpackRGBAToDepth( texture2D( depths, uv ) )","unpackRGBAToDepth( textureLod( depths, uv, 0. ) )")+`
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
  `+e.slice(s)}var Ba=(i,t,e)=>`
  #include <lights_fragment_begin>
  { vec3 sL = directLight.direction; float sN = dot( normal, sL );
    float sW = max( 0.0, pow( saturate( ( sN + 0.55 ) / 1.55 ), 2.0 ) - saturate( sN ) ) * ${t.toFixed(2)};
    float sT = pow( saturate( dot( geometryViewDir, - normalize( sL + normal * 0.35 ) ) ), 5.0 ) * ${e.toFixed(2)};
    reflectedLight.directDiffuse += uSSS * ( sW + sT ) * directLight.color * diffuseColor.rgb * vec3( ${i} ); }`;function Le(i,t,e){return i.onBeforeCompile=n=>{for(let s in mn)n.uniforms[s]=mn[s];t&&t(n),n.fragmentShader=`uniform float uSSS, uNrm, uTime;
`+n.fragmentShader},i.customProgramCacheKey=()=>e,i}var Xn=(i,t="std")=>Le(new ce(i),null,t),Dl=`uniform sampler2D tRip; uniform vec4 uRip;
  vec2 ripple( vec2 p, float dist ){
    vec2 g = ( vec2( sin( p.x * 2.1 + p.y * 1.3 + uTime * 1.9 ) + sin( p.x * 4.7 - p.y * 2.9 - uTime * 2.7 ) * .6, cos( p.y * 2.3 - p.x * 1.1 + uTime * 1.6 ) + sin( p.y * 5.1 + p.x * 3.3 + uTime * 3.1 ) * .6 ) ) * .016 * smoothstep( 140., 10., dist );
    if( uRip.w > .5 ){ vec2 q = ( p - uRip.xy ) / uRip.z + .5; vec2 e = min( q, 1. - q ); if( min( e.x, e.y ) > .01 ){ float t = 1. / float( textureSize( tRip, 0 ).x );
      g += vec2( textureLod( tRip, q + vec2( t, 0. ), 0. ).r - textureLod( tRip, q - vec2( t, 0. ), 0. ).r, textureLod( tRip, q + vec2( 0., t ), 0. ).r - textureLod( tRip, q - vec2( 0., t ), 0. ).r ) / ( 2. * t * uRip.z ) * 1.5; } }
    return g; }`;var hp={kestrel:{engine:"4.6 V8",mass:1480,wf:.42,cg:.43,spin:.94,torque:[[1e3,320],[2500,420],[4e3,490],[6e3,545],[7500,520],[8500,480],[9e3,430]],idle:1e3,ie:.13,gears:[3.08,2.19,1.63,1.29,1.03,.84,.69],final:4.44,eff:.88,shift:.07,awd:.3,lsd:.5,cda:.68,cla:.7,crr:.013,fr:2.05,rr:2.2,damp:.75,arb:[28,22],grip:1.16,ice:.9,drift:.9,brk:1.62,bias:.58},nordwind:{engine:"3.8 flat-six twin-turbo",mass:1640,wf:.39,cg:.46,spin:1.04,torque:[[1e3,350],[2e3,680],[2500,750],[4500,750],[6e3,680],[6750,610],[7200,500]],idle:850,ie:.16,gears:[3.91,2.29,1.58,1.18,.94,.79,.62],final:3.44,eff:.86,shift:.06,awd:.36,lsd:.5,cda:.69,cla:.6,crr:.013,fr:1.9,rr:2.1,damp:.75,arb:[30,20],grip:1.13,ice:1.05,drift:.8,brk:1.62,bias:.54},corsair:{engine:"5.9 V12",mass:1720,wf:.48,cg:.47,spin:1.02,torque:[[1e3,350],[2500,470],[4e3,540],[5500,575],[7e3,555],[8e3,505],[8400,440]],idle:900,ie:.2,gears:[3.15,2.18,1.57,1.19,.94,.76,.62],final:4.18,eff:.9,shift:.1,awd:0,lsd:.45,cda:.7,cla:.35,crr:.013,fr:1.75,rr:1.85,damp:.72,arb:[28,20],grip:1.08,ice:.85,drift:1.15,brk:1.54,bias:.6},meridian:{engine:"3.0 V6 turbo",mass:1720,wf:.61,cg:.54,spin:1.04,torque:[[1e3,250],[1800,450],[4500,450],[5500,415],[6300,360],[6800,290]],idle:750,ie:.18,gears:[3.95,2.3,1.55,1.16,.88,.69,.56],final:3.3,eff:.92,shift:.18,awd:1,lsd:.3,cda:.68,cla:.05,crr:.012,fr:1.45,rr:1.55,damp:.68,arb:[22,26],grip:.98,ice:1.05,drift:.85,brk:1.34,bias:.68},halden:{engine:"6.2 V8",mass:1890,wf:.53,cg:.54,spin:1.05,torque:[[1e3,400],[2500,520],[4200,590],[5200,570],[6e3,530],[6500,450]],idle:700,ie:.26,gears:[2.97,2.07,1.43,1,.76,.6],final:3.7,eff:.9,shift:.2,awd:0,lsd:.35,cda:.82,cla:.1,crr:.014,fr:1.5,rr:1.55,damp:.65,arb:[24,16],grip:1,ice:.9,drift:1.2,brk:1.37,bias:.63},varg:{engine:"2.5 flat-four turbo",mass:1520,wf:.57,cg:.52,spin:.98,torque:[[1e3,200],[2500,400],[3500,440],[5e3,420],[6500,340],[7200,260]],idle:900,ie:.13,gears:[3.6,2.38,1.74,1.32,1.03,.82],final:4.1,eff:.85,shift:.12,awd:.48,lsd:.6,cda:.79,cla:.45,crr:.015,fr:1.7,rr:1.75,damp:.72,arb:[20,24],grip:1.03,ice:1.4,drift:.95,brk:1.42,bias:.6},aurelion:{engine:"8.0 W16 quad-turbo",mass:1995,wf:.44,cg:.45,spin:.98,torque:[[1e3,700],[2e3,1500],[6e3,1500],[6700,1420],[7e3,1200]],idle:800,ie:.45,gears:[2.9,1.95,1.42,1.1,.88,.72,.58],final:3.55,eff:.85,shift:.07,awd:.4,lsd:.6,cda:.76,cla:.8,crr:.014,fr:2.05,rr:2.2,damp:.78,arb:[32,26],grip:1.18,ice:1,drift:.8,brk:1.68,bias:.57},njord:{engine:"4.0 V8 twin-turbo hybrid",mass:1560,wf:.43,cg:.41,spin:.94,torque:[[500,1100],[3e3,1280],[5500,1280],[7e3,1200],[8250,1080],[8500,880]],idle:1e3,ie:.2,gears:[2.95,2.05,1.55,1.22,.98,.8,.66],final:3.7,eff:.88,shift:.04,awd:.36,lsd:.6,cda:.74,cla:1.5,crr:.014,fr:2.4,rr:2.55,damp:.8,arb:[34,28],grip:1.22,ice:.86,drift:.85,brk:1.8,bias:.57},rossano:{engine:"3.9 V8 twin-turbo",mass:1500,wf:.41,cg:.43,spin:.94,torque:[[1e3,350],[2e3,640],[3250,770],[5500,770],[7e3,680],[8e3,610],[8200,480]],idle:900,ie:.15,gears:[3.08,2.19,1.63,1.29,1.03,.84,.67],final:3.95,eff:.91,shift:.05,awd:0,lsd:.55,cda:.76,cla:1.1,crr:.013,fr:2.15,rr:2.3,damp:.76,arb:[28,22],grip:1.19,ice:.88,drift:1.05,brk:1.68,bias:.57},torrente:{engine:"6.5 V12",mass:1690,wf:.43,cg:.43,spin:.98,torque:[[1e3,420],[3e3,580],[5500,700],[6750,720],[8e3,680],[8500,645],[8700,560]],idle:1e3,ie:.2,gears:[3.1,2.2,1.65,1.3,1.04,.85,.69],final:3.9,eff:.86,shift:.09,awd:.36,lsd:.55,cda:.76,cla:.9,crr:.014,fr:2.15,rr:2.25,damp:.76,arb:[30,24],grip:1.17,ice:.95,drift:.9,brk:1.66,bias:.58},valken:{engine:"4.0 V8 twin-turbo",mass:1600,wf:.47,cg:.46,spin:.98,torque:[[1e3,300],[1900,640],[2100,700],[5500,700],[6250,650],[7e3,540]],idle:800,ie:.17,gears:[3.4,2.19,1.63,1.29,1.03,.84,.68],final:3.45,eff:.9,shift:.09,awd:0,lsd:.5,cda:.8,cla:1.2,crr:.013,fr:2,rr:2.05,damp:.75,arb:[28,20],grip:1.14,ice:.85,drift:1.12,brk:1.62,bias:.6},brenner:{engine:"4.0 V8 twin-turbo",mass:1880,wf:.54,cg:.53,spin:1.04,torque:[[1e3,340],[1800,680],[5500,680],[6e3,630],[6800,540],[7200,440]],idle:750,ie:.2,gears:[4.2,2.6,1.75,1.32,1.02,.82,.66],final:3.2,eff:.86,shift:.12,awd:.38,lsd:.45,cda:.75,cla:.12,crr:.013,fr:1.65,rr:1.7,damp:.7,arb:[26,22],grip:1.09,ice:1.1,drift:1.05,brk:1.5,bias:.61}};var It={nx:0,nz:0,d:0,x:0,z:0},De={jn:0,jt:0,v:0,crush:0,rub:0},Li={car:.5,wall:.45,tree:.55,rail:.3},Ky=i=>i<.6?0:.36*Math.exp(-.17*i),zu={front:115e4,rear:85e4,side:6e5},zl=i=>i<-.64?"front":i>.64?"rear":"side";function fp(i,t,e,n=0){let s=.5*i*t*t;return{E:s,zone:zl(e),depth:Math.sqrt(2*s/(zu[zl(e)]*(n===2?.45:1)))}}function Ga(i,t,e,n,s=1/0){let r=It.nx,a=It.nz,o=It.x-i.x,l=It.z-i.z,c=0,h=0,u=i.vx+i.r*l,d=i.vz-i.r*o;t&&(c=It.x-t.x,h=It.z-t.z,u-=t.vx+t.r*h,d-=t.vz-t.r*c),De.jn=De.jt=De.v=De.crush=De.rub=0;let f=u*r+d*a;if(f>=0)return 0;let p=l*r-o*a,x=t?h*r-c*a:0,m=i.im+p*p*i.iI+(t?t.im+x*x*t.iI:0),g=Math.min(-(1+e*Ky(-f))*f/m,s);Oa(i,r*g,a*g,o,l),t&&Oa(t,-r*g,-a*g,c,h);let y=-a,M=r;u=i.vx+i.r*l,d=i.vz-i.r*o,t&&(u-=t.vx+t.r*h,d-=t.vz-t.r*c);let _=u*y+d*M,E=l*y-o*M,S=t?h*y-c*M:0,T=i.im+E*E*i.iI+(t?t.im+S*S*t.iI:0),A=V(-_/T,-n*g,n*g);return Oa(i,y*A,M*A,o,l),t&&Oa(t,-y*A,-M*A,c,h),De.jn=g,De.jt=A,De.v=-f,De.crush=Math.max(0,-(g*f+.5*g*g*m)),De.rub=Math.max(0,-(A*_+.5*A*A*T)),-f}var Oa=(i,t,e,n,s)=>{i.vx+=t*i.im,i.vz+=e*i.im,i.r+=(s*t-n*e)*i.iI};function dp(i,t,e){let n=It.nx,s=It.nz,r=It.x-i.x,a=It.z-i.z,o=(i.vx+i.r*a)*n+(i.vz-i.r*r)*s,l=a*n-r*s,c=i.im+l*l*i.iI;if(o>=0||.5*o*o/c<=e)return!1;let h=Math.sqrt(o*o-2*e*c),u=(-o-h)/c+h/(c+2/t);return Oa(i,n*u,s*u,r,a),De.jn=u,De.jt=De.rub=0,De.v=-o,De.crush=e+.5*h*h/(c+2/t),!0}var Jy=.15,Uu=0,Va=0;function Nu(i,t,e,n,s,r){let a=-(n*t+s*e),o=a>.5&&i<=a*r*1.6?i/a-1e3:i;i<Va&&(Va=i,pp=t,mp=e),o<Uu&&(Uu=o,It.nx=t,It.nz=e,It.d=i)}var pp=0,mp=0,gp=()=>{Uu=1e9,Va=1e9},jy=()=>{Va<=Jy&&(It.nx=pp,It.nz=mp,It.d=Va)},Ha=0,as=0,os=0;function up(i,t,e,n,s,r,a,o,l,c,h,u){for(let d=0;d<4;d++){let f=d&1?s:-s,p=d&2?r:-r,x=i+e*f+n*p,m=t+n*f-e*p,g=x-a,y=m-o;Math.abs(g*l+y*c)<h+.02&&Math.abs(g*c-y*l)<u+.02&&(Ha++,as+=x,os+=m)}}function Wa(i,t,e,n,s,r,a,o,l,c,h,u,d,f,p){let x=i-a,m=t-o,g=Math.abs(e*l+n*c),y=Math.abs(e*c-n*l);gp();for(let M=0;M<4;M++){let _=M===0?e:M===1?n:M===2?l:c,E=M===0?n:M===1?-e:M===2?c:-l,S=M===0?s+h*g+u*y:M===1?r+h*y+u*g:M===2?h+s*g+r*y:u+s*y+r*g,T=x*_+m*E,A=S-Math.abs(T);if(A<=0)return!1;let w=T<0?-1:1;Nu(A,_*w,E*w,d,f,p)}return jy(),Ha=0,as=os=0,up(i,t,e,n,s,r,a,o,l,c,h,u),up(a,o,l,c,h,u,i,t,e,n,s,r),Ha?(It.x=as/Ha,It.z=os/Ha):(It.x=(i+a)/2,It.z=(t+o)/2),!0}function Nl(i,t,e,n,s,r,a,o,l,c,h,u){let d=a-i,f=o-t,p=d*e+f*n,x=d*n-f*e;if(Math.abs(p)>s+l||Math.abs(x)>r+l)return!1;let m=V(p,-s,s),g=V(x,-r,r);if(m!==p||g!==x){let y=m-p,M=g-x,_=Math.hypot(y,M);if(_>=l)return!1;let E=y/_,S=M/_;It.nx=e*E+n*S,It.nz=n*E-e*S,It.d=l-_}else{gp();let y=p<0?1:-1,M=x<0?1:-1;Nu(s-Math.abs(p)+l,e*y,n*y,c,h,u),Nu(r-Math.abs(x)+l,n*M,-e*M,c,h,u)}return It.x=i+e*m+n*g,It.z=t+n*m-e*g,!0}function xp(i,t,e,n,s,r,a,o){let l=(i-a.x)*a.nx+(t-a.z)*a.nz-o>=0?1:-1,c=0,h=0;as=os=0;for(let u=0;u<4;u++){let d=u&1?s:-s,f=u&2?r:-r,p=i+e*d+n*f,x=t+n*d-e*f,m=p-a.x,g=x-a.z;if(Math.abs(m*a.nz-g*a.nx)>a.h)continue;let y=a.t-l*(m*a.nx+g*a.nz-o);y<=0||(c=Math.max(c,y),h+=y,as+=p*y,os+=x*y)}return h?(It.nx=a.nx*l,It.nz=a.nz*l,It.d=c,It.x=as/h,It.z=os/h,!0):!1}function vp(i,t,e,n,s,r,a,o,l){let c=0,h=0;as=os=0;for(let p=0;p<4;p++){let x=p&1?s:-s,m=p&2?r:-r,g=i+e*x+n*m,y=t+n*x-e*m,M=Math.hypot(g-a,y-o)-l;M<=0||(h=Math.max(h,M),c+=M,as+=g*M,os+=y*M)}if(!c)return!1;It.x=as/c,It.z=os/c;let u=a-It.x,d=o-It.z,f=Math.hypot(u,d)||1;return It.nx=u/f,It.nz=d/f,It.d=h,!0}function Di(i,t,e=1/120){let n=i.x-t.x,s=i.z-t.z,r=i.hl+i.hw+t.hl+t.hw;if(n*n+s*s>r*r*.7||i.y>t.y+t.tall||t.y>i.y+i.tall)return 0;let a=Math.sin(i.yaw),o=Math.cos(i.yaw),l=Math.sin(t.yaw),c=Math.cos(t.yaw);if(!Wa(i.x,i.z,a,o,i.hl,i.hw,t.x,t.z,l,c,t.hl,t.hw,i.vx-t.vx,i.vz-t.vz,e))return 0;let h=i.im+t.im,u=Math.min(Math.max(0,It.d-.005),.3)/h,d=u*i.im,f=u*t.im,p=Ga(i,t,1,Li.car);if(p){let x=It.nx*a+It.nz*o,m=-(It.nx*l+It.nz*c),g=zu[zl(x)],y=zu[zl(m)],M=De.crush+De.rub*.15,_=De.jn;i.took&&i.took(It.nx,It.nz,_,M*y/(g+y),0,a,o),t.took&&t.took(-It.nx,-It.nz,_,M*g/(g+y),0,l,c)}return i.x+=It.nx*d,i.z+=It.nz*d,t.x-=It.nx*f,t.z-=It.nz*f,p}var Ul=class{constructor(t,e,n,s,r,a,o,l,c){Object.assign(this,{type:11,x:t,z:e,y:n,yaw:s,vx:0,vz:0,r:0,im:1/r,iI:12/(r*(a*a+o*o)),hl:a/2,hw:o/2,tall:l,home:[t,e,s],i:c,awake:!1,moved:!1,tired:0,nl:[],nc:0,gx:1e9,gz:0})}step(t,e){let n=Math.hypot(this.vx,this.vz),s=.6*9.81*t,r=s*this.hl*.55/((this.hl*this.hl+this.hw*this.hw)/3);n>s?(this.vx-=this.vx/n*s,this.vz-=this.vz/n*s):this.vx=this.vz=0,this.r-=V(this.r,-r,r),this.tired=n<.05&&Math.abs(this.r)<.02?this.tired+t:0,this.tired>.3&&(this.awake=!1),this.x+=this.vx*t,this.z+=this.vz*t,this.yaw+=this.r*t,this.moved=!0,(this.x-this.gx)**2+(this.z-this.gz)**2>9&&(this.gx=this.x,this.gz=this.z,this.nc=e.near(this.x,this.z,this.hl+this.hw+3.5,this.nl));let a=Math.sin(this.yaw),o=Math.cos(this.yaw);for(let l=0;l<this.nc;l++){let c=this.nl[l],h=!1;if(c!==this){if(c.type===8)h=Wa(this.x,this.z,a,o,this.hl,this.hw,c.x,c.z,0,1,c.hl,c.hw,this.vx,this.vz,t);else if(c.type===11){Di(this,c,t)>0&&(c.awake=!0);continue}else c.type<10&&!c.b&&(h=Nl(this.x,this.z,a,o,this.hl,this.hw,c.x,c.z,c.r,this.vx,this.vz,t));h&&(Ga(this,null,1,Li.wall),this.x+=It.nx*It.d,this.z+=It.nz*It.d)}}}rest(){this.awake=this.moved=!1,[this.x,this.z,this.yaw]=this.home,this.vx=this.vz=this.r=0,this.gx=1e9}};var qn=9.81,Bu=.6,ku=[1.08,.72,.36,.5],Qy=[0,.35,.1,.9],Ps=60/(2*Math.PI),yp=1.5,tM=.75,eM=.85,Ou=[.16,.13],Fu=.115,Hu=[1,1.4,1.25,1.2],Mp=i=>Math.sin(1.45*Math.atan(1.886*i)),Vu=(i,t=0)=>Hu[t]*Ou[0]*Math.tan(Math.asin(V(i,-.97,.97))/1.45)/1.886,zi={h:0,surf:0,rd:0},nM={arena:!0,ground:(i,t,e)=>(e.h=e.surf=e.rd=0,e),hit(){}},Xa=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let n=i[e-1],s=i[e];return n[1]+(s[1]-n[1])*(t-n[0])/(s[0]-n[0])}return 0},_p=new WeakMap;function Ni(i){let t=_p.get(i);if(t)return t;let e=i.torque,n=e[e.length-1][0],s=i.power||1,r=i.gears.map(g=>g*i.final),a=0,o=0;for(let g=1e3;g<=n;g+=25){let y=Xa(e,g)*s;a=Math.max(a,y*g/Ps/1e3),o=Math.max(o,y)}let l=r.map((g,y)=>{let M=r[y+1];if(!M)return 1/0;for(let _=n*.5;_<n*.985;_+=25)if(Xa(e,_*M/g)*M>Xa(e,_)*g)return _;return n*.985}),c=r.map((g,y)=>y?l[y-1]*(g/r[y-1])*.88:0),h=g=>{let y=0;for(let M of r){let _=g/i.R*M*Ps;_<=n&&(y=Math.max(y,Xa(e,Math.max(_,i.idle))*s*M*i.eff/i.R))}return y/i.mass},u=g=>Bu*i.cda*g*g/i.mass+i.crr*qn,d=10;for(;d<160&&h(d)>u(d);)d+=.05;let f=i.wb*(1-i.wf),p=i.wb*i.wf,x=2*Math.PI*i.fr,m=2*Math.PI*i.rr;return t={red:n,kw:a,hp:a*1.341,peak:o,ratio:r,up:l,down:c,pull:h,drag:u,top:d,a:f,b:p,n0:[qn*i.wf/2,qn*(1-i.wf)/2],sag:[qn/(x*x),qn/(m*m)],k:[x*x*i.wf/2,m*m*(1-i.wf)/2],c:[i.damp*x*i.wf,i.damp*m*(1-i.wf)],kz:f*p*i.spin,kp:f*p*i.spin*.96,kr:.14*i.W*i.W,launch:Math.min(n*.62,Math.max(2200,e.find(g=>g[1]>o/s*.86)[0])),drive:i.awd<=0?"RWD":i.awd>=1?"FWD":"AWD"},_p.set(i,t),t}function bp(i){let t=Ni(i);if(t.bench)return t.bench;let e=new Ui(i,nM),n=1/120,s={throttle:1,brake:0,steer:0,hand:!1},r=0;for(;e.speed<27.78&&r<30;)e.step(n,s),r+=n;s.throttle=0,s.brake=1;let a=e.z,o=0;for(;e.speed>.7&&o++<1200;)e.step(n,s);return t.bench={t100:r,stop:e.z-a,top:t.top*3.6,hp:t.hp}}var Ui=class{constructor(t,e){this.hits=[],this.nl=[],this.nc=0,this.w=e,this.abs=this.tc=!0,this.manual=!1,this.wh=[0,1,2,3].map(()=>({h:0,c:0,n:0,surf:0,x:0,z:0,off:0,slip:0,om:0,rot:0,k:0})),this.setSpec(t),this.reset(0,0,0)}setSpec(t){this.s=t;let e=this.d=Ni(t);this.a=e.a,this.b=e.b,this.tr=t.W/2-t.tw/2-.02,this.im=1/t.mass,this.iI=1/(t.mass*e.kz),this.hl=t.L/2,this.hw=t.W/2,this.tall=t.H*.8,this.g>t.gears.length&&(this.g=t.gears.length)}reset(t,e,n){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=this.r=this.steer=0,this.y=this.w.ground(t,e,zi).h,this.surf=zi.surf,this.rd=zi.rd;let s=this.d;this.undo=this.speed=this.braking=this.vF=this.vS=this.slip=this.wspin=this.ax=this.ay=this.vp=this.vr=0,this.air=!1,this.bump=0,this.g=this.gear=1,this.rpm=this.s.idle/s.red,this.erpm=this.s.idle,this.landed=0,this.drift=this.rear=this.tail=0,this.fa=this.s.awd,this.wheelRot=0,this.airT=0,this.shiftT=this.hold=0,this.want=0,this.fresh=!0,this.gx=1e9,this.gz=this.crushed=0;let r=Math.sin(n),a=Math.cos(n);this.wh.forEach((l,c)=>{let h=c<2?0:1,u=h?-this.b:this.a,d=c%2?-this.tr:this.tr;l.h=this.w.ground(t+r*u+a*d,e+a*u-r*d,zi).h,l.c=s.sag[h],l.n=s.n0[h],l.off=l.slip=l.om=l.k=0});let o=this.wh.map(l=>l.h);this.pitch=Math.atan((o[0]+o[1]-o[2]-o[3])/2/this.s.wb),this.y=(o[2]+o[3])/2+Math.sin(this.pitch)*this.b,this.roll=Math.atan((o[0]+o[2]-o[1]-o[3])/2/(2*this.tr))}shift(t){let e=V(this.g+t,1,this.d.ratio.length);return e===this.g||this.gear===0||Math.abs(this.vF)/this.s.R*this.d.ratio[e-1]*Ps>this.d.red*1.02?!1:(this.g=this.gear=e,this.shiftT=this.s.shift,!0)}engine(t,e,n,s){let r=this.s,a=this.d,o=this.wh,l=(o[0].om+o[1].om)/2,c=(o[2].om+o[3].om)/2,h=r.awd<=0?c:r.awd>=1?l:l*this.fa+c*(1-this.fa);if(this.hold-=t,this.shiftT>0&&(this.shiftT-=t),this.manual&&this.g>1&&Math.abs(s)<1&&e<.1&&(this.g=1),!n&&!this.manual&&this.shiftT<=0&&this.hold<=0&&!this.air){let y=it(this.braking?.72:.5,1,V(e*1.25)),M=Math.abs(s)/r.R*a.ratio[this.g-1]*Ps,_=this.g,E=Math.abs(h)*a.ratio[this.g-1]*Ps;if(_<a.ratio.length&&this.slip<.35&&(M>a.up[_-1]*y||E>a.red*.98&&M>a.red*.5))_++;else if(E<a.down[_-1]*y*1.05)for(;_>1&&Math.abs(s)/r.R*a.ratio[_-1]*Ps<a.down[_-1]*y;)_--;_!==this.g&&(this.g=_,this.shiftT=r.shift,this.hold=r.shift+.28)}this.gear=n?0:this.g;let u=a.ratio[n?0:this.g-1],d=Math.abs(h)*u*Ps,f=it(r.idle,a.launch,e),p=Math.max(d,f);this.erpm+=V(Math.min(p,a.red*1.03)-this.erpm,-a.red*7*t,a.red*9*t),this.ratio=u,this.locked=d>=f;let x=this.shiftT>0?V(1-this.shiftT/r.shift/.4):1;if(!x)return 0;let m=r.power||1,g=d>a.red?0:Xa(r.torque,Math.max(d,f))*m*e;return d>r.idle*1.15&&(g-=a.peak*(.05+.13*(d/a.red))*(1-e)),x*g*u*(g>0?r.eff:1)*(n?-1:1)/r.mass}step(t,e){let n=this.s,s=this.d,r=this.wh,a=Math.sin(this.yaw),o=Math.cos(this.yaw),l=this.tr,c=Math.sin(this.pitch),h=Math.sin(this.roll),u=this.vx*a+this.vz*o,d=this.vx*o-this.vz*a,f=Math.hypot(u,d);if(this.fresh){this.fresh=!1;for(let W of r)W.om=u/n.R;if(u>3){let W=1;for(;W<s.ratio.length&&u/n.R*s.ratio[W-1]*Ps>s.up[W-1]*.8;)W++;this.g=this.gear=W}}this.w.ground(this.x,this.z,zi),this.surf=zi.surf,this.rd=zi.rd;let p=0,x=0,m=0,g=0;for(let W=0;W<4;W++){let et=r[W],vt=W<2?0:1,xt=vt?-this.b:this.a,zt=W%2?-l:l,Bt=s.sag[vt],Ot=s.k[vt];et.x=this.x+a*xt+o*zt,et.z=this.z+o*xt-a*zt,this.w.ground(et.x,et.z,zi),et.h=zi.h,et.surf=zi.surf;let te=this.y+xt*c+zt*h,ht=Bt+et.h-te,_t=V((ht-et.c)/t,-3,3);et.c=ht,et.off=V(ht-Bt,-.13,.12);let F=0;ht>0&&(F=Ot*ht+s.c[vt]*_t+(ht>Bt+.09?(ht-Bt-.09)*Ot*5:0),F=V(F,0,34),g++),et.n=F}for(let W=0;W<2;W++){let et=r[W*2],vt=r[W*2+1],xt=V((et.c-vt.c)*n.arb[W]*.5,-4,4);if(et.n>0&&vt.n>0){let zt=V(xt,-et.n,vt.n);et.n+=zt,vt.n-=zt}}for(let W=0;W<4;W++){let et=r[W].n;p+=et,x+=(W<2?this.a:-this.b)*et,m+=(W%2?-l:l)*et}let y=this.air;this.air=g===0,this.airT=this.air?this.airT+t:0,y&&!this.air&&this.vy<-2.6&&(this.landed=Math.min(1,-this.vy/9));let M=f>4?Math.atan2(d,Math.abs(u)):0,_=Math.abs(M)>.13,E=Math.min(.6,Math.atan(n.wb*ku[this.surf]*n.grip*qn/Math.max(1,f*f))),S=u>0?V((f-2)/4):0,T=this.drift,A=T*V(e.throttle*1.4-.2)*V(1.2-this.fa*this.fa*1.2),w=e.steer*(E+Ou[0]*Hu[this.surf])*(1-.35*A);S&&(w+=S*it(.06+.15*V((f-8)/27),.14,T)*V(this.ay/Math.max(f,4)-this.r,-1,1)+A*Vu(this.rear*this.b/this.a,this.surf)*(_?1:0)+.85*S*(V(Math.atan2(d+this.r*this.a,Math.max(u,2.5)),-.9,.9)-e.steer*E)),e.wheel!=null&&(w=e.wheel);let b=Math.abs(M)>.2?.78:.62;this.steer+=V(V(w,-b,b)-this.steer,-5*t,5*t);let R=0,L=0,k=!1;e.throttle>0&&(u<-.5?L=e.throttle:R=e.throttle),e.brake>0?u>.6||f>4&&u>-.6?L=e.brake:(k=!0,R=u>-11?e.brake*.6:0,L=0):u<-.5&&(k=!0),e.hand&&!e.throttle&&(R=0),this.braking=L;let N=Math.abs(M);this.undo=N>.08&&e.steer*Math.sign(M)>.85?this.undo+t:0,this.drift=V(this.drift+(e.hand&&f>5?8:N<.13?R>.7?Math.abs(e.steer)>.5&&n.awd<1?-.7:-2.5:-8:R>.55?this.undo>.35?-4:N>.2?2:0:-2.5)*t);let G=this.drift;this.fa=n.awd<1?n.awd*(1-.7*G):1;let H=this.engine(t,R,k,u)*(e.hand?0:1),st=Math.cos(this.steer),J=Math.sin(this.steer),dt=0,pt=0,Y=0;if(this.air){this.slip=0;for(let W of r)W.slip=W.k=0,W.om+=(u/n.R-W.om)*t*.8;for(let W=0;W<4;W++){let et=(W<2?this.fa:1-this.fa)/2;et&&(r[W].om+=H*et*n.mass/(yp+n.ie*this.ratio*this.ratio*et)*t)}this.vp+=(V(Math.atan2(this.vy,Math.max(10,f)),-.3,.3)-this.pitch)*1.6*t-this.vp*1.2*t,this.vr+=-this.roll*3*t-this.vr*1.5*t}else{let W=eM*Math.abs(e.steer)*(1-G)*V((f-5)/4),et=V(f/2.5),vt=1+Bu*n.cla*f*f/n.mass/qn,xt=Math.atan2(d-this.r*this.b,Math.max(Math.abs(u),2.5)),zt=1.09-.1*(n.drift-.8)*R,Bt=n.R,Ot=0,te=0,ht=0;for(let St=0;St<4;St++){let P=r[St],C=St<2,K=C?0:1,ct=C?this.a:-this.b,ut=St%2?-l:l,at=(C?this.fa:1-this.fa)/2,kt=ku[P.surf]*n.grip*(P.surf===2?n.ice:1)*V(1.08-.08*(P.n/s.n0[K]),.7,1.05)*P.n*vt*(C?1:zt),Rt=u-this.r*ut,Pt=d+this.r*ct,U=C?Rt*st+Pt*J:Rt,z=C?Pt*st-Rt*J:Pt,B=Math.max(Math.abs(U),3),q=z/Math.max(Math.abs(U),2.5)/Ou[K]/Hu[P.surf],ot=Math.sqrt(1-Math.min(.96,q*q*et)),lt=(yp+(at&&this.locked?n.ie*this.ratio*this.ratio*at:0))/n.mass/t,bt=H*at;if(this.tc&&Math.abs(bt)>0){let xe=kt*it(.9*Math.max(P.surf===2?tM:.3,Math.min(ot,Math.sqrt(1-W*W))),1.25,G)*Bt+lt*t*Math.max(0,this.ax*Math.sign(bt))/Bt;bt=V(bt,-xe,xe);let Ee=it(P.surf===2?.16:.09,.34,G);P.k*Math.sign(bt)>Ee&&(bt*=V(1-(Math.abs(P.k)-Ee)*9,.08))}let Ct=L*n.brk*qn*(C?n.bias:1-n.bias)*.5*Bt;Ct&&this.abs&&(Ct=Math.min(Ct,kt*(C?.98*Math.max(.62,ot):.86*Math.max(.5,ot))*Bt),P.k*Math.sign(U)<-.1&&(Ct*=V(1-(Math.abs(P.k)-.1)*9,.05))),e.hand&&!C&&(Ct=Math.max(Ct,kt*1.25*Bt));let Ut=P.om,O=0,nt=0,X=0;for(let xe=0;xe<2;xe++){nt=(Ut*Bt-U)/B/Fu,X=Math.hypot(nt,q)||1e-6;let Ee=kt*Mp(X)/X/Fu/B,fe=lt+Bt*Bt*Ee,ze=(lt*P.om+bt+Bt*Ee*U)/fe;Ct&&(ze-=Math.sign(ze)*Math.min(Math.abs(ze),Ct/fe)),Ut=xe?ze:(Ut+ze)/2}nt=(Ut*Bt-U)/B/Fu,X=Math.hypot(nt,q)||1e-6,O=kt*Mp(X)/X,P.om=Ut,P.k=(Ut*Bt-U)/B;let j=O*nt,yt=-O*q*(.08+.92*et),Tt=C?j*st-yt*J:j,qt=C?yt*st+j*J:yt;dt+=Tt,pt+=qt,C?ht+=kt:te+=qt,Y+=(ct*qt-ut*Tt)/s.kz,P.slip=f>2.5||Math.abs(P.k)>.3?Math.min(1.3,Math.max(0,(X-.62)*.55)):0,at&&R&&(Ot=Math.max(Ot,Math.abs(Ut*Bt)-Math.abs(U)))}for(let St=0;St<2;St++)if(St?this.fa<1:this.fa>0){let P=r[St*2],C=r[St*2+1],K=(P.om+C.om)/2,ct=this.r*l/Bt,ut=n.lsd*.3;P.om+=(K-ct-P.om)*ut,C.om+=(K+ct-C.om)*ut}this.wspin=it(this.wspin,V(Ot/14)+(e.hand&&f>4?.2:0),.1),this.rear+=(V(te/(ht||1),-1,1)-this.rear)*Math.min(1,t*12);let _t=dt,F=pt,Yt=V((r[0].h+r[1].h-r[2].h-r[3].h)/2/n.wb,-.6,.6),Mt=V((r[0].h+r[2].h-r[1].h-r[3].h)/2/(2*l),-.6,.6);dt-=Math.sign(u)*Math.min(Math.abs(u)*4,n.crr*qn+Qy[this.surf]+Bu*n.cda*u*u/n.mass)+qn*Yt*.95,pt-=qn*Mt*.5,this.surf===1&&(dt-=u*.055),this.surf===3&&(dt-=u*Math.abs(u)*.014+u*.1),u+=dt*t,d+=pt*t,this.r+=Y*t,this.tail=Math.max(N,this.tail*Math.exp(-1.4*t));let Ht=V((this.tail-.16)/.2)*(1-G)*V(1.4-R),wt=this.r*M<0?V((N-it(this.tc?.09:.5,.52,G)*(1-.7*Ht))/.3):0;this.r=it(V(this.ay/Math.max(f,4),-1,1),this.r,Math.exp(-4.5*Ht*t))*Math.exp(-(.5+5*wt)*t);let Wt=V(1-(f-1.5)/4);if(Wt>0){let St=ku[this.surf]*n.grip*qn*t*1.5,P=St*n.wb/2/s.kz;this.r+=V((u*Math.tan(this.steer)/n.wb-this.r)*Wt*Math.min(1,t*25),-P,P),d-=V(d*(1-Math.exp(-Wt*14*t)),-St,St)}!e.throttle&&!e.brake&&Math.abs(u)<.4&&Math.abs(d)<.6&&(u*=.9,d*=.9,this.r*=.9,Math.abs(u)<.05&&(u=0)),x+=n.cg*V(_t,-14,14),m+=n.cg*V(F,-14,14),this.ax=it(this.ax,V(dt,-14,14),.06),this.ay=it(this.ay,V(pt,-14,14),.06),this.slip=f>3?Math.abs(xt):0,this.vx=u*a+d*o,this.vz=u*o-d*a}p<5&&this.y-(r[0].h+r[1].h+r[2].h+r[3].h)/4<.4&&(this.vy-=9*t),this.vy+=(p-qn)*t,this.y+=this.vy*t,this.air||(this.vp+=x/s.kp*t,this.vr+=m/s.kr*t),this.vp=V(this.vp,-4,4),this.vr=V(this.vr,-5,5),this.pitch=V(this.pitch+this.vp*t,-.7,.7),this.roll=V(this.roll+this.vr*t,-.7,.7);let mt=(r[0].h+r[1].h+r[2].h+r[3].h)/4+(this.b-this.a)/2*Math.sin(this.pitch);this.y<mt-.16&&(this.y=mt-.16,this.vy=Math.max(this.vy,u*(r[0].h+r[1].h-r[2].h-r[3].h)/2/n.wb+d*(r[0].h+r[2].h-r[1].h-r[3].h)/4/l)),this.vF=u,this.vS=d,this.speed=f,this.yaw+=this.r*t,this.x+=this.vx*t,this.z+=this.vz*t;for(let W of r)W.rot=(W.rot+W.om*t)%6.283185;this.wheelRot=r[2].rot,this.collide(t);let Et=this.w.arena?0:Math.hypot(this.x,this.z);Et>1960&&(this.vx-=this.x/Et*(Et-1960)*.5*t,this.vz-=this.z/Et*(Et-1960)*.5*t),this.rpm=V(this.erpm/s.red,.08,1)}collide(t){let e=this.w;if(!e.near)return;let n=this.x-this.gx,s=this.z-this.gz;if((n*n+s*s>9||this.nr!==e.rev)&&(this.gx=this.x,this.gz=this.z,this.nr=e.rev,this.nc=e.near(this.x,this.z,this.hl+this.hw+3.5,this.nl)),!this.nc)return;let r=Math.sin(this.yaw),a=Math.cos(this.yaw),o=this.hl,l=this.hw;for(let c=0;c<this.nc;c++){let h=this.nl[c],u=h.type;if(u===11){Di(this,h,t)&&(h.awake=!0);continue}if(u===8){if(this.y>h.y+h.tall||!Wa(this.x,this.z,r,a,o,l,h.x,h.z,0,1,h.hl,h.hw,this.vx,this.vz,t))continue;this.block(Li.wall,1,r,a)}else if(u===10){if(this.y>h.y+h.tall||!xp(this.x,this.z,r,a,o,l,h,h.out))continue;h.give?this.rail(h,t,r,a):this.block(Li.wall,1,r,a)}else if(u===12)vp(this.x,this.z,r,a,o,l,h.x,h.z,h.R)&&this.block(Li.wall,1,r,a);else if(u===13)h.live&&Nl(this.x,this.z,r,a,o,l,h.x,h.z,.42,this.vx,this.vz,t)&&(h.bang=!0);else if(u===14){if(!Wa(this.x,this.z,r,a,o,l,h.x,h.z,h.s,h.c,h.L/2,h.w/2,this.vx,this.vz,t))continue;let d=V(((It.x-h.x)*h.s+(It.z-h.z)*h.c)/h.L+.5),f=this.y+((It.x-this.x)*r+(It.z-this.z)*a)*Math.sin(this.pitch);h.y+d*h.h-f>.45&&this.block(Li.wall,1,r,a)}else{let d=h.b;if(d&&!d.on||this.y>h.y+(d?d.k.h:u===2?h.s*.7:6)||!Nl(this.x,this.z,r,a,o,l,h.x,h.z,h.r,this.vx,this.vz,t))continue;d&&e.smash&&dp(this,d.k.mass,d.k.fix)?(e.smash(h,this,It.nx,It.nz),this.took(It.nx,It.nz,De.jn,De.crush*.4,1,r,a)):this.block(Li.tree,h.r<.7?2:1,r,a)}}}block(t,e,n,s){let r=It.nx,a=It.nz;Ga(this,null,1,t)&&this.took(r,a,De.jn,De.crush+De.rub*.1,e,n,s),this.x+=r*Math.max(0,It.d-.003),this.z+=a*Math.max(0,It.d-.003)}rail(t,e,n,s){let r=It.nx*t.nx+It.nz*t.nz>0?1:-1,a=It.d;if(t.out*-r>=t.max){this.block(Li.rail,0,n,s);return}Ga(this,null,.5,Li.rail,t.give*e)&&this.took(It.nx,It.nz,De.jn,De.crush*.3+De.rub*.1,0,n,s);let l=t.out,c=De.jn>=t.give*e*.99?a:0;c>0&&(t.out=V(l-r*c,-t.max,t.max),t.bent=!0);let h=a-Math.abs(t.out-l);this.x+=It.nx*h,this.z+=It.nz*h}took(t,e,n,s,r,a,o){let l=n*this.im,c=t*a+e*o,h=t*o-e*a,u=this.d,d=this.s.cg-.4;if(this.bump=Math.max(this.bump,Math.min(1,l/16)),this.r=V(this.r,-6,6),this.vp=V(this.vp+c*l*d/u.kp,-1.2,1.2),this.vr=V(this.vr+h*l*d/u.kr,-1.2,1.2),Math.abs(c*l)>1.5)for(let f of this.wh)f.om+=c*l/this.s.R;this.crushed+=s,s>1500&&this.hits.push([It.x-this.x,It.z-this.z,t,e,Math.sqrt(2*s*this.im),r])}};var iM=[{id:"kestrel",cls:"Supercars",face:"mouth",rim:"five",scoop:1,louver:1,crest:.05,visor:1,name:"Kestrel RS",kind:"Mid-engine supercar",L:4.5,W:2,H:1.14,wb:2.68,R:.345,tw:.27,off:.02,low:.13,deck:[[2.25,.5],[2.05,.6],[1.5,.7],[.9,.8],[0,.86],[-.9,.95],[-1.7,.95],[-2.1,.92],[-2.25,.84]],cabin:[1.2,.22,-.45,-1.75],tuck:.6,spokes:5,wing:0,ducts:1,light:"blade",tail:"strip",color:14039570},{id:"nordwind",cls:"Supercars",face:"duct",rim:"mesh",crest:.055,name:"Nordwind Turbo",kind:"Rear-engine coupe",L:4.5,W:1.9,H:1.3,wb:2.46,R:.345,tw:.27,off:-.04,low:.15,deck:[[2.25,.56],[2.1,.68],[1.6,.8],[1,.86],[0,.9],[-.9,.95],[-1.6,.94],[-2.1,.84],[-2.25,.72]],cabin:[1.02,.22,-.5,-1.95],tuck:.66,spokes:10,wing:.55,ducts:0,light:"round",tail:"strip",color:15249946},{id:"corsair",cls:"Grand tourers",face:"oval",rim:"y",crest:.045,name:"Corsair GT",kind:"Front-engine grand tourer",L:4.72,W:1.96,H:1.27,wb:2.75,R:.355,tw:.28,off:.12,low:.14,deck:[[2.36,.58],[2.15,.7],[1.6,.84],[.8,.92],[0,.93],[-1,.95],[-1.7,.98],[-2.2,.97],[-2.36,.88]],cabin:[.55,-.22,-.95,-2.05],tuck:.66,spokes:7,wing:.18,ducts:1,light:"blade",tail:"rings",color:1855400},{id:"meridian",cls:"Sport sedans",face:"bars",rim:"mesh",crest:.02,name:"Meridian S",kind:"Executive sedan",L:4.95,W:1.88,H:1.45,wb:2.95,R:.345,tw:.24,off:.08,low:.17,deck:[[2.47,.66],[2.3,.78],[1.8,.92],[1,1],[0,1],[-1,1.02],[-1.7,1.06],[-2.3,1.05],[-2.47,.94]],cabin:[1.02,.28,-.95,-1.75],tuck:.76,spokes:10,wing:0,ducts:0,light:"angel",tail:"strip",color:2237996,sedan:1},{id:"halden",cls:"Sport sedans",face:"wide",rim:"five",crest:.03,name:"Halden V8",kind:"Muscle sedan",L:4.85,W:1.92,H:1.43,wb:2.85,R:.355,tw:.27,off:.08,low:.15,deck:[[2.42,.7],[2.3,.84],[1.8,.95],[1,1.01],[0,1],[-1,1.02],[-1.7,1.05],[-2.25,1.06],[-2.42,.94]],cabin:[.92,.22,-.88,-1.66],tuck:.76,spokes:5,wing:.13,ducts:1,light:"angel",tail:"rings",color:8196640,sedan:1},{id:"varg",cls:"Sport sedans",face:"wide",rim:"turbine",crest:.035,name:"Varg Rally",kind:"All-wheel-drive rally sedan",L:4.5,W:1.86,H:1.47,wb:2.6,R:.335,tw:.24,off:.08,low:.2,deck:[[2.25,.7],[2.1,.84],[1.65,.95],[1,1.02],[0,1.02],[-1,1.05],[-1.6,1.09],[-2.1,1.08],[-2.25,.96]],cabin:[1,.3,-.85,-1.55],tuck:.78,spokes:6,wing:.62,ducts:1,light:"angel",tail:"L",color:3112912,sedan:1,rally:1},{id:"aurelion",cls:"Hypercars",name:"Aurelion W16",kind:"Quad-turbo grand hypercar",L:4.56,W:2.05,H:1.21,wb:2.71,R:.362,tw:.31,off:.03,low:.12,deck:[[2.28,.58],[2.1,.71],[1.6,.82],[.95,.89],[0,.92],[-.9,.99],[-1.55,1.03],[-2.05,.98],[-2.28,.87]],cabin:[1.12,.25,-.5,-1.9],tuck:.62,wing:.12,light:"quad",tail:"strip",color:1857204,accent:658448,face:"arch",rim:"y",scoop:1,louver:1,crest:.05,visor:1,cline:1},{id:"njord",cls:"Hypercars",name:"Njord One",kind:"Megawatt hybrid hypercar",L:4.5,W:2.04,H:1.12,wb:2.7,R:.355,tw:.31,off:.02,low:.11,deck:[[2.25,.47],[2.05,.6],[1.55,.73],[.95,.8],[0,.84],[-.9,.93],[-1.6,.95],[-2.05,.92],[-2.25,.82]],cabin:[1.3,.3,-.35,-1.75],tuck:.58,wing:.42,light:"blade",tail:"strip",color:15002093,accent:1119255,face:"mouth",rim:"turbine",scoop:1,louver:1,crest:.065,visor:1,stripe:1},{id:"rossano",cls:"Supercars",name:"Rossano SV",kind:"Twin-turbo V8 berlinetta",L:4.6,W:1.98,H:1.19,wb:2.65,R:.355,tw:.29,off:.02,low:.12,deck:[[2.3,.47],[2.1,.61],[1.6,.75],[.95,.83],[0,.87],[-.9,.97],[-1.6,.99],[-2.1,.95],[-2.3,.85]],cabin:[1.16,.2,-.45,-1.9],tuck:.61,wing:0,light:"blade",tail:"rings",color:12586776,face:"wide",rim:"five",scoop:1,louver:1,crest:.07},{id:"torrente",cls:"Supercars",name:"Torrente V12",kind:"Mid-engine wedge",L:4.8,W:2.06,H:1.13,wb:2.7,R:.36,tw:.31,off:.04,low:.11,deck:[[2.4,.43],[2.2,.53],[1.6,.69],[1,.8],[0,.87],[-.9,.97],[-1.7,1],[-2.2,.96],[-2.4,.87]],cabin:[1.38,.15,-.4,-2.05],tuck:.58,wing:.2,light:"y",tail:"y",color:9420570,face:"wedge",rim:"turbine",scoop:1,louver:1,crest:.04,visor:1},{id:"valken",cls:"Grand tourers",name:"Valken GT",kind:"Long-bonnet V8 coupe",L:4.6,W:1.98,H:1.27,wb:2.63,R:.355,tw:.29,off:.02,low:.13,deck:[[2.3,.62],[2.15,.75],[1.6,.87],[.8,.94],[0,.95],[-1,.97],[-1.6,1],[-2.1,.96],[-2.3,.86]],cabin:[.42,-.28,-.95,-2.02],tuck:.64,wing:.45,light:"angel",tail:"strip",color:4015437,face:"slats",rim:"y",crest:.055},{id:"brenner",cls:"Sport sedans",name:"Brenner S6",kind:"Twin-turbo sport sedan",L:4.96,W:1.94,H:1.44,wb:2.96,R:.362,tw:.28,off:.1,low:.14,deck:[[2.48,.7],[2.32,.83],[1.8,.95],[1,1.01],[0,1],[-1,1.03],[-1.7,1.07],[-2.3,1.07],[-2.48,.96]],cabin:[.95,.2,-.95,-1.78],tuck:.75,wing:.1,light:"angel",tail:"L",color:2056110,sedan:1,face:"twin",rim:"y",crest:.04,ducts:1}],Ce=iM.map(i=>{let t={...i,...hp[i.id]};return t.top=Ni(t).top,t}),Ya=["Hypercars","Supercars","Grand tourers","Sport sedans"],ki=[14039570,15249946,1855400,8196640,15330800,2237996,2059082,9213084],Gu=i=>t=>{let e=0;for(;e<i.length-2&&t<i[e+1][0];)e++;let n=i[e],s=i[e+1],r=i[Math.max(0,e-1)],a=i[Math.min(i.length-1,e+2)],o=s[0]-n[0],l=V((t-n[0])/o),c=(s[1]-r[1])/(s[0]-r[0])*o,h=(a[1]-n[1])/(a[0]-n[0])*o,u=l*l,d=u*l;return(2*d-3*u+1)*n[1]+(d-2*u+l)*c+(-2*d+3*u)*s[1]+(d-u)*h};function Wu(i,t,e,n){let s=[],r=[],a={};for(let c=0;c<i;c++)for(let h=0;h<t;h++){let u=e(c,h);s.push(u[0],u[1],u[2]),r.push(u[3],u[4])}for(let c=0;c<i-1;c++)for(let h=0;h<t-1;h++){let u=c*t+h,d=n?n(c,h):"paint";d&&(a[d]||(a[d]=[])).push(u,u+1,u+t,u+1,u+t+1,u+t)}let o=new se;o.setAttribute("position",new $t(s,3)),o.setAttribute("uv",new $t(r,2)),o.setIndex(Object.values(a).flat()),o.computeVertexNormals();let l={};for(let c in a){let h=o.clone();h.setIndex(a[c]),l[c]=h.toNonIndexed()}return l}function wp(i,t){let e=t>1,n={paint:[],accent:[],glass:[],trim:[],head:[],tail:[],chrome:[]},s=i.W/2,r=i.L/2,a=[i.wb/2+i.off,-i.wb/2+i.off],o=i.R+.045,l=Math.sign,c="",h=(U,z)=>{z=z.index?z.toNonIndexed():z,z.userData.tag=c,n[U].push(z)},u=Gu(i.deck),d=U=>{let z=V((Math.abs(U)-(r-.17))/.17);return 1-Math.sqrt(Math.max(0,1-z*z))},f=U=>u(U)-.085*d(U),p=(U,z,B)=>Math.exp(-Math.pow((U-z)/B,2)),x=Gu([[r,.72],[r-.1,.835],[r-.35,.94],[r-.85,.995],[0,.965],[-r+.9,1],[-r+.35,.96],[-r+.1,.885],[-r,.8]]),m=U=>Math.max(...a.map(z=>Math.exp(-Math.pow((U-z)/.46,4)))),g=U=>s*x(U)*(1-.045*(1-m(U))),y=U=>{let z=i.low+.1*de(r-.5,r,U)+.17*de(-r+.7,-r,U);for(let B of a){let q=Math.abs(U-B);q<o&&(z=Math.max(z,i.R+Math.sqrt(o*o-q*q)*.985))}return z},M=[[.9,0],[.955,.05],[.975,.2],[.965,.36],[1,.56],[1,.66],[.975,.8],[.93,.9],[.84,.965],[.66,1],[.4,1.02],[.15,1.03],[0,1.032]],_=a[1]+o+.36,E=(U,z)=>{if(!i.scoop)return 0;let B=(U-_)/.33,q=(z-.52-B*.1)/.2;return V((1-B*B-q*q)*1.7)*(.35+.65*de(1,-.8,B))},S=(U,z,B)=>{let q=Math.abs(z),ot=1-m(U),lt=1-de(.72,.86,B),bt=1-.075*ot*p(B,.4,.17)*lt+.013*p(B,.7,.045);for(let Ct of a){let Ut=Math.abs(U-Ct);bt+=.016*p(Ut,o+.02,.05)*(1-de(.3,.7,B))}return z*g(U)*(q>.8?bt:1)-l(z)*.12*E(U,B)*(q>.85?1:0)},T=(U,z,B)=>{let q=Math.abs(z),ot=y(U),lt=de(r-.05,r-.5,U)*de(i.cabin[0]-.1,i.cabin[0]+.25,U),bt=f(U)+i.crest*m(U)*p(q,.82,.2)+lt*(.014*p(q,.46,.05)-.012*p(q,.3,.12));return it(Math.min(ot,bt-.06),bt,B)},A=[38,100,200][t],w=[12,26,52][t],b=[];for(let U=0;U<=A;U++)b.push(it(r,-r,U/A));for(let U of a)for(let z=0;z<=w;z++)b.push(U+o*Math.cos(z/w*Math.PI)*1.0001);for(let U=1;U<A/12;U++)for(let z of[1,-1])b.push(z*(r-.17*Math.pow(U/(A/12),2)));b.sort((U,z)=>z-U);let R=[],L=[1,2,5][t];for(let U=0;U<M.length-1;U++){let z=M[Math.max(0,U-1)],B=M[U],q=M[U+1],ot=M[Math.min(M.length-1,U+2)];for(let lt=0;lt<L;lt++){let bt=lt/L,Ct=Ut=>B[Ut]+.5*bt*(q[Ut]-z[Ut]+bt*(2*z[Ut]-5*B[Ut]+4*q[Ut]-ot[Ut]+bt*(3*(B[Ut]-q[Ut])+ot[Ut]-z[Ut])));R.push([Math.max(0,Ct(0)),Ct(1)])}}let k=[...R,[0,1.032],...R.slice().reverse().map(([U,z])=>[-U,z])],N=k.length,G=U=>i.cabin[2]+.1+.5*Math.pow(Math.abs((U-.62)/.5),2.2),H=Wu(b.length,N,(U,z)=>{let B=b[U],[q,ot]=k[z],lt=T(B,q,ot);return[S(B,q,ot),lt,B,(B+r)/i.L,V((lt-.1)/1.1)]},(U,z)=>{let B=(b[U]+b[U+1])/2,q=(k[z][0]+k[z+1][0])/2,ot=(k[z][1]+k[z+1][1])/2;return ot<.09&&B<a[0]-o&&B>a[1]+o?"trim":i.cline&&B<G(T(B,q,ot))||i.stripe&&Math.abs(q)<.16&&Math.abs(q)>.05?"accent":"paint"});for(let U in H)h(U,H[U]);let st=U=>{let z=0;for(;z<M.length-2&&U>M[z+1][1];)z++;let B=M[z],q=M[z+1];return it(B[0],q[0],V((U-B[1])/(q[1]-B[1])))},J=U=>{let z=Math.abs(U);for(let B=6;B<M.length-1;B++)if(z>=M[B+1][0])return it(M[B][1],M[B+1][1],V((M[B][0]-z)/(M[B][0]-M[B+1][0])));return 1.03},dt=(U,z,B,q=.008)=>{let ot=T(z,.97,0),lt=T(z,.97,1),bt=V((B-ot)/(lt-ot),0,.93);return[U*(Math.abs(S(z,st(bt),bt))+q),B,z]},pt=(U,z,B=.008)=>{let q=J(z);return[S(U,z,q)+l(z)*B*.6*de(.6,.9,Math.abs(z)),T(U,z,q)+B,U]},Y=(U,z,B,q=.01)=>{let ot=r*U,lt=g(ot),bt=y(ot),Ct=f(ot);return[z*lt*it(.9,.985,Math.sin(V(B)*3.1)),it(bt,Ct,B),ot+U*((i.sedan?.06:.075)*(1-z*z)*Math.sin(V(B)*Math.PI)+q)]},mt=(U,z,B,q)=>h(U,Wu(z+1,B+1,(ot,lt)=>[...q(ot/z,lt/B),.5,.95],null).paint),Et=(U,z,B,q=!1,ot=z.length*(e?3:2))=>h(U,new Hr(new rs(z.map(lt=>new D(...lt)),q),ot,B,e?8:5,q));for(let U of[1,-1])mt(U<0&&i.cline?"accent":"paint",e?20:8,e?44:18,(z,B)=>Y(U,B*2-1,z,0));let[W,et,vt,xt]=i.cabin,zt=Gu([[W,f(W)-.02],[it(W,et,.5),it(f(W),i.H,.63)],[et,i.H-.03],[it(et,vt,.5),i.H],[vt,i.H-.035],[it(vt,xt,.5),it(f(xt),i.H,i.sedan?.58:.62)],[xt,f(xt)-.02]]),Bt=[34,76,150][t],Ot=[];for(let U=0;U<=Bt;U++)Ot.push(it(W,xt,U/Bt));let te=[[0,0],[0,.12],[0,.4],[0,.7],[0,.86],[.03,.945],[.08,.98],[.15,.997]],ht=e?[.85,.68,.5,.3,.1,-.1,-.3,-.5,-.68,-.85]:[.75,.5,.2,-.2,-.5,-.75],_t=te.length*2+ht.length,F=it(f(W),f(xt),.5)-.02,Yt=it(et,vt,i.sedan?.62:.95),Mt=U=>{let z=V((U-F)/(i.H-F));return it(s*.865,s*i.tuck,de(0,1,z)*.45+.55*z)},Ht=Wu(Ot.length,_t,(U,z)=>{let B=Ot[U],q=Math.max(zt(B),f(B)-.02),ot=f(B)-.1,lt=(Ct,Ut)=>{let[O,nt]=te[Ct],X=it(ot,q,nt);return[Ut*(Mt(X)-O),X]},bt;if(z<te.length)bt=lt(z,1);else if(z>=te.length+ht.length)bt=lt(_t-1-z,-1);else{let Ct=ht[z-te.length],Ut=lt(te.length-1,1);bt=[Ct*Ut[0],q+.024*(1-Ct*Ct)]}return[bt[0],bt[1],B,.5,.95]},(U,z)=>{let B=(Ot[U]+Ot[U+1])/2,q=z<_t/2?z:_t-2-z,ot=i.cline&&B<vt+.05?"accent":"paint";return q>=7?B>et+.04&&B<W||B<vt-.05&&B>xt+.04?"glass":i.visor?"trim":i.stripe&&Math.abs(ht[Math.min(z-te.length,ht.length-1)]||1)<.2?"accent":ot:q<1||q>=4?i.visor&&B>vt-.1?"trim":ot:zt(B)-f(B)<.11?i.visor&&B>0?"trim":ot:Math.abs(B-Yt)<.045?"trim":B<it(vt,xt,i.sedan?.44:.32)?ot:"glass"});for(let U in Ht)h(U,Ht[U]);let wt=(U,z,B,q,ot,lt,bt,Ct=0,Ut=0,O=0)=>{let nt=e&&Math.min(z,B,q)>.012?new Ll(z,B,q,3,Math.min(z,B,q)*.38):new ne(z,B,q);nt.applyMatrix4(new Gt().makeRotationFromEuler(new Ye(Ct,Ut,O))).translate(ot,lt,bt),h(U,nt)},Wt=(U,z,B,q,ot,lt,bt,Ct=0)=>h(U,new Nn(1,e?32:12,e?20:8).scale(z,B,q).rotateY(Ct).translate(ot,lt,bt)),St=(U,z,B,q,ot,lt)=>h(U,new Ke(z,B,e?10:6,e?40:18).translate(q,ot,lt));for(let U of[-1,1]){let z=[];for(let B=0;B<=12;B++){let q=it(W-.12,it(vt,xt,.36),B/12),ot=f(q)-.1,lt=it(ot,Math.max(zt(q),f(q)-.02),.12);z.push([U*(Mt(lt)+.004),lt+.012,q])}Et(i.sedan&&i.face!=="wide"?"chrome":"trim",z,.009)}wt("trim",i.W*.6,.5,i.L*.84,0,i.low+.29,0),wt("trim",i.W*.84,.05,i.wb+i.R,0,i.low+.03,i.off);let P=(U,z,B,q,ot,lt=e?24:10)=>mt(U,lt,e?12:5,(bt,Ct)=>Y(z,it(B(bt)[0],B(bt)[1],Ct),it(q[0],q[1],bt),ot)),C=(U,z,B,q,ot="chrome",lt=.014)=>{let bt=[];for(let Ut=0;Ut<=14;Ut++)bt.push(Y(U,z(Ut/14)[1],it(B[0],B[1],Ut/14),lt));for(let Ut=14;Ut>=0;Ut--)bt.push(Y(U,z(Ut/14)[0],it(B[0],B[1],Ut/14),lt));Et(ot,bt,q,!0,e?110:44)},K=(U,z,B,q,ot,lt=.005,bt=.016)=>{for(let Ct=1;Ct<ot;Ct++){let Ut=Ct/ot,O=B(Ut);Et(U,[0,.33,.66,1].map(nt=>Y(z,it(O[0],O[1],nt),it(q[0],q[1],Ut),bt)),lt,!1,6)}},ct=(U,z,B,q,ot,lt=.006,bt=.016)=>{for(let Ct=1;Ct<ot;Ct++)Et(U,[.03,.35,.65,.97].map(Ut=>{let O=B(Ut);return Y(z,it(O[0],O[1],Ct/ot),it(q[0],q[1],Ut),bt)}),lt,!1,6)},ut=(U,z,B=.16)=>q=>{let ot=Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,1-Math.min(q,1-q)/B),2)))),lt=(U+z)/2,bt=(z-U)/2*(.72+.28*ot);return[lt-bt,lt+bt]},at=U=>{U(1),U(-1)},kt=(U,z)=>B=>z>0?U(B):[-U(B)[1],-U(B)[0]],Rt=(U,z,B,q,ot={})=>{P("trim",1,U,z,.01),ot.slats?ct(ot.slats,1,U,z,q,ot.r):K(ot.bar||"trim",1,U,z,q,ot.r||.004),C(1,U,z,ot.t||.009,B)};if(i.face==="arch")Rt(z=>{let B=(.17+.07*Math.sin(z*2.3))*Math.sqrt(Math.max(.02,1-Math.pow(z,7)));return[-B,B]},[.1,.93],"chrome",10,{slats:"chrome",r:.0035,t:.014}),at(z=>{let B=kt(ut(.34,.88),z);P("trim",1,B,[.1,.5],.01),K("trim",1,B,[.1,.5],6),C(1,B,[.1,.5],.006,"trim")});else if(i.face==="twin")at(U=>Rt(kt(z=>{let B=ut(.025,.225,.2)(z);return[B[0],B[1]]},U),[.3,.93],"chrome",8,{slats:"chrome",r:.005,t:.012})),at(U=>{let z=kt(ut(.5,.92),U);P("trim",1,z,[.1,.45],.01),K("trim",1,z,[.1,.45],5)}),P("trim",1,ut(-.42,.42),[.05,.24],.01);else if(i.face==="slats")Rt(U=>{let z=.36+.12*(1-U);return[-z,z]},[.3,.86],"chrome",15,{slats:"chrome",r:.007,t:.011}),at(U=>{let z=kt(ut(.55,.93),U);P("trim",1,z,[.08,.4],.01),K("trim",1,z,[.08,.4],4)});else if(i.face==="bars")Rt(ut(-.42,.42,.12),[.3,.88],"chrome",8,{bar:"chrome",r:.006,t:.011}),at(U=>P("trim",1,kt(ut(.52,.9),U),[.08,.34],.01));else if(i.face==="oval")Rt(U=>{let z=.44*Math.sqrt(Math.max(.02,1-Math.pow(Math.abs(U*2-1),2.4)));return[-z,z]},[.2,.74],"chrome",9,{bar:"chrome",r:.004,t:.012}),at(U=>P("trim",1,kt(ut(.58,.9),U),[.1,.42],.01));else if(i.face==="wedge")at(U=>{let z=kt(B=>[.2+.16*Math.abs(B-.4),.95-.1*B],U);P("trim",1,z,[.06,.62],.01),K("trim",1,z,[.06,.62],7),C(1,z,[.06,.62],.008,"trim")}),P("trim",1,U=>[-.2+.1*U,.2-.1*U],[.04,.3],.01);else if(i.face==="duct")at(U=>{let z=kt(ut(.48,.93),U);P("trim",1,z,[.08,.42],.01),K("trim",1,z,[.08,.42],5)}),P("trim",1,ut(-.36,.36),[.08,.3],.01);else{let U=B=>{let q=(i.sedan?.6:.52)+.16*(1-B);return[-q,q]},z=i.sedan?[.28,.8]:[.1,i.face==="wide"?.6:.5];Rt(U,z,"trim",i.sedan?9:8,{bar:"trim",r:.006}),i.sedan&&P("trim",1,ut(-.8,.8),[.06,.2],.01)}if(c="splitter",mt("trim",e?30:12,2,(U,z)=>{let B=U*2-1,q=r-.02-.32*Math.pow(Math.abs(B),2.6);return[B*s*.93,i.low+.035-z*.02,q+it(.1,-.2,z)]}),c="",i.scoop)for(let U of[-1,1]){let z=(q,ot,lt)=>{let bt=Math.cos(q)*ot*(1-.18*Math.sin(q)),Ct=Math.sin(q)*ot,Ut=_+bt*.27,O=.52+bt*.1+Ct*.155;return dt(U,Ut,it(T(Ut,.97,0),T(Ut,.97,1),O),lt)};mt("trim",e?48:20,e?8:4,(q,ot)=>z(q*6.2832,ot,.004));let B=[];for(let q=0;q<28;q++)B.push(z(q/28*6.2832,1,.003));Et(i.cline?"chrome":"trim",B,.006,!0,e?84:30);for(let q=-1;q<=1;q++)Et("trim",[-.7,0,.7].map(ot=>{let lt=_+ot*.27*.9;return dt(U,lt,it(T(lt,.97,0),T(lt,.97,1),.52+ot*.09+q*.07),.014)}),.005,!1,6)}for(let U of[-1,1]){let z=(nt,X,j,yt,Tt,qt,xe=e?26:12)=>mt(nt,xe,e?6:3,(Ee,fe)=>{let ze=it(X,j,Ee),En=it(.5,.9,ze),bi=it(r-.1,r-.62,ze),Xi=.085*Math.sqrt(Math.max(.01,Math.sin(Math.PI*(.06+.88*ze))));return pt(bi+it(yt,Tt,fe)*.05,U*(En-it(yt,Tt,fe)*Xi),qt)}),B=(nt,X,j)=>{let yt=it(.5,.9,nt),Tt=it(r-.1,r-.62,nt),qt=pt(Tt+X*.05,U*(yt-X*.085),0);Wt("chrome",j,j*.7,j,qt[0],qt[1]-j*.12,qt[2]+j*.2),Wt("head",j*.62,j*.55,j*.62,qt[0],qt[1]+j*.16,qt[2]+j*.42)};if(i.light==="quad"){z("trim",0,.86,-.75,.75,.007);for(let nt=0;nt<4;nt++)z("head",.08+nt*.19,.22+nt*.19,-.42,.42,.013,4)}else if(i.light==="blade")z("trim",0,1,-.8,.8,.007),z("head",.05,.97,-.66,-.36,.013),B(.3,.28,.034),B(.52,.26,.031);else if(i.light==="y"){z("trim",.02,.8,-.95,.95,.007),z("head",.05,.4,-.13,.13,.013);let nt=X=>mt("head",10,2,(j,yt)=>{let Tt=it(.38,.72,j),qt=X*it(.05,.75,j)+(yt-.5)*.24,xe=.085,Ee=it(r-.1,r-.62,Tt);return pt(Ee+qt*.05,U*(it(.5,.9,Tt)-qt*xe),.013)});nt(1),nt(-1)}else if(i.light==="round"){let nt=pt(r-.42,U*.76,0),X=.125;Wt("trim",X*1.06,X*.98,X*1.25,nt[0],nt[1]-.03,nt[2]+.02),St("chrome",X*.93,.01,nt[0],nt[1]-.02,nt[2]+.115);for(let[j,yt]of[[-1,1],[1,1],[-1,-1],[1,-1]])Wt("head",.024,.024,.02,nt[0]+j*.045,nt[1]-.012+yt*.04,nt[2]+.145)}else{let X=(j,yt,Tt,qt,xe,Ee,fe=e?24:12)=>mt(j,fe,e?5:3,(ze,En)=>{let bi=it(yt,Tt,ze),Xi=it(qt,xe,En);if(bi<.6)return Y(1,U*it(.4,1,bi/.6),.62+Xi*.27,Ee);let li=r-(bi-.6)/.4*.38,la=Y(1,U,.62+Xi*.27,0),co=la[1]+(r-li)*.1;return dt(U,li,Math.min(co,T(li,.95,.88)),Ee+.004)});X("trim",0,1,0,1,.012),X("head",.04,.96,.84,.97,.018);for(let j of[.55,.76]){let yt=Y(1,U*j,.735,.014);St("head",.041,.006,yt[0],yt[1],yt[2]+.004),Wt("chrome",.03,.03,.018,yt[0],yt[1],yt[2]),Wt("head",.019,.019,.016,yt[0],yt[1],yt[2]+.009)}}let q=(nt,X,j,yt,Tt,qt,xe=e?22:10)=>mt(nt,xe,3,(Ee,fe)=>{let ze=it(X,j,Ee),En=it(yt,Tt,fe);if(ze<.75)return Y(-1,U*it(0,1,ze/.75),En,qt);let bi=-r+(ze-.75)/.25*.26,Xi=Y(-1,U,En,0)[1];return dt(U,bi,Xi,qt+.002)});if(q("trim",0,i.tail==="strip"?1:.74,.62,.88,.009),i.tail==="strip")q("tail",0,.97,.745,.785,.016),q("tail",.52,.97,.66,.685,.016);else if(i.tail==="rings")for(let nt of[.56,.82]){let X=Y(-1,U*nt,.745,.012),j=.062;St("tail",j,.012,...X),Wt("tail",j*.42,j*.42,.014,X[0],X[1],X[2]-.004),St("chrome",j*1.28,.006,...X)}else if(i.tail==="y")for(let nt=0;nt<3;nt++){let X=.42+nt*.17;Et("tail",[Y(-1,U*X,.86,.018),Y(-1,U*(X+.07),.75,.018),Y(-1,U*X,.64,.018)],.011,!1,10)}else q("tail",.34,.96,.8,.85,.016),q("tail",.34,.38,.66,.82,.016,3),q("tail",.4,.92,.66,.69,.016);let ot=it(W,et,.5),lt=f(ot)+.15,bt=U*(s+.05);c=U>0?"mirrorL":"mirrorR",Wt(i.cline||i.visor?"trim":"paint",.115,.065,.075,bt,lt,ot),wt("chrome",.17,.085,.006,bt,lt,ot-.07),wt("trim",.16,.018,.04,U*(s*.93),lt-.06,ot+.01,0,0,U*.35),c="",mt("trim",14,3,(nt,X)=>{let j=it(a[0]-o-.02,a[1]+o+.02,nt);return[U*(s*.93+.035*Math.sin(X*1.57)),i.low+.1-X*.075,j]});let Ct=i.sedan?[.02,-.98]:[vt+.28];for(let nt of Ct){let X=T(nt,.97,.76),j=[dt(U,nt+.09,X,.004),dt(U,nt,X,.02),dt(U,nt-.09,X,.004)];Et(i.sedan?"chrome":"trim",j,.0095)}let Ut=i.tail==="rings"||i.sedan?[.46,.6]:i.scoop?[.12]:[.52],O=y(-r)+(i.scoop&&i.tail!=="rings"?.11:.045);for(let nt of Ut){let X=i.scoop&&i.tail!=="rings"?.06:.047;h("chrome",new ie(X,X,.2,e?28:12,1,!0).rotateX(Math.PI/2).translate(U*s*nt,O,-r-.02)),h("trim",new Or(X*.95,16).rotateY(Math.PI).translate(U*s*nt,O,-r-.06))}if(i.ducts&&!i.scoop){let nt=i.sedan?a[0]-o-.12:a[0]-o-.14;mt("trim",6,3,(X,j)=>dt(U,nt-.13*j-.05*X,it(.42,.66,X),.006)),Et("chrome",[0,.5,1].map(X=>dt(U,nt-.05*X,it(.42,.66,X),.011)),.006,!1,6)}if(i.cline){let nt=[];for(let[X,j]of[[W-.02,0],[et+.3,1],[et,1],[it(et,vt,.5),1],[vt,1],[vt-.32,1]]){let yt=j?zt(X)-.035:f(X)+.01;nt.push([U*(Mt(yt)+(j?-.03:.01)),yt+(j?.012:0),X])}for(let X of[.84,.72,.58,.44,.32])nt.push(dt(U,G(X)+.02,X,.012));nt.push(dt(U,G(.24)+.05,.24,.012)),Et("chrome",nt,.017,!1,e?90:34)}}wt("chrome",.46,.1,.02,...Y(-1,0,.42,.012)),P("trim",-1,ut(-.8,.8,.3),[-.02,.3],.012);for(let U=-3;U<=3;U++)wt("trim",.012,.09,.4,U*.17,y(-r)+.02,-r+.2,.3);if(i.wing>.3){c="wing";let U=f(-r+.3)+(i.rally?.34:.25),z=-r+.18,B=i.accent?"accent":i.rally?"paint":"trim";mt(B,e?24:10,e?12:6,(q,ot)=>{let lt=q*2-1,bt=ot*6.2832,Ct=.017*(.5+.5*Math.cos(bt))+.006;return[lt*i.W*.43,U+Math.sin(bt)*Ct+.03*(1-lt*lt)+Math.cos(bt)*-.022,z+Math.cos(bt)*.15]});for(let q of[-1,1])wt("trim",.022,U-f(-r+.3)+.08,.15,q*s*.52,(U+f(-r+.3))/2+.01,z+.05,.16),wt(B,.014,.13,.34,q*i.W*.43,U,z);c=""}else i.wing&&mt(i.cline?"accent":"paint",e?24:10,4,(U,z)=>{let B=(U*2-1)*.86,q=pt(-r+.02+z*.24,B,.006);return[q[0],q[1]+.055*Math.pow(1-z,1.6),q[2]-.05*Math.pow(1-z,2)]});if(i.louver)for(let U=0;U<7;U++){let z=it(vt-.25,xt+.22,U/6),B=zt(z);wt("trim",s*it(.95,.8,U/6),.014,.1,0,B+.03,z,.05)}for(let U of[-1,1])for(let z=0;z<4;z++){let B=a[0]-.02-z*.05;Et("trim",[.34,.46,.58].map(q=>pt(B-q*.12,U*q,.004)),.007,!1,4)}if(e){for(let U of[-1,1]){let z=it(W,et,.12);h("trim",new ie(.007,.009,s*.78,6).rotateZ(Math.PI/2-.12).translate(U*s*.32-.1,zt(z)+.04,z+.03))}St("chrome",.036,.007,...pt(r-.05,.001,.012)),St("chrome",.036,.007,...Y(-1,0,.92,.014)),h("trim",new Nn(.05,14,8).scale(.45,.8,1.7).translate(0,i.H+.03,it(et,vt,.9)))}if(i.rally){wt("trim",.4,.1,.35,0,i.H+.04,et-.15);for(let U of[-.42,-.14,.14,.42])Wt("trim",.12,.12,.08,U,f(r-.1)+.02,r+.05),Wt("head",.1,.1,.05,U,f(r-.1)+.02,r+.1)}let Pt={};for(let U in n){if(!n[U].length)continue;let z=[],B=0;for(let q of n[U]){let ot=q.attributes.position.count;q.userData.tag&&z.push([q.userData.tag,B,ot]),B+=ot,q.userData={}}Pt[U]=me(n[U].map(q=>{for(let ot of Object.keys(q.attributes))["position","normal","uv"].includes(ot)||q.deleteAttribute(ot);return q})),Pt[U].setAttribute("dmg",new ee(new Float32Array(Pt[U].attributes.position.count),1)),Pt[U].userData={tags:z}}return Pt.wheel=rM(i,e),Pt.caliper=sM(i),Pt}function sM(i){let t=i.R*.73*.72;return new Ke(t,.036,8,14,1.1).rotateY(Math.PI/2).scale(1.7,1,1).rotateX(-2.6).translate(i.tw*.1,0,0)}function rM(i,t){let e=i.R,n=i.tw,s=[],r=(f,p)=>{f=f.index?f.toNonIndexed():f;let x=f.attributes.position.count,m=new Float32Array(x*3),g=new Nt(p);for(let y=0;y<x;y++)g.toArray(m,y*3);f.setAttribute("color",new ee(m,3)),s.push(f)},a=e*.73,o=(f,p)=>new gt(f,p),l=f=>new gl(f,t?72:26).rotateZ(-Math.PI/2);r(l([o(a,-n/2),o(e*.9,-n/2-.008),o(e*.985,-n*.4),o(e,-n*.25),o(e,n*.25),o(e*.985,n*.4),o(e*.9,n/2+.008),o(a,n/2)]),723724);let c=i.rally?13081146:i.rim==="mesh"||i.rim==="five"?11844031:i.rim==="y"&&i.sedan?9146776:3882563;if(r(l([o(a*.9,-n*.4),o(a*.93,n*.1),o(a*.97,n*.42),o(a*1.02,n*.5),o(a*1,n*.44)]),c),r(new ie(a*.74,a*.74,.03,26).rotateZ(Math.PI/2).translate(n*.05,0,0),5593180),r(new ie(a*.2,a*.24,.07,14).rotateZ(-Math.PI/2).translate(n*.36,0,0),c),t){for(let f=0;f<46;f++)for(let p of[-1,0,1])r(new ne(n*.24,.012,e*6.283/46*.72).rotateY(p*.35).translate(p*n*.29,e+.001,0).rotateX((f+(p?.5:0))/46*6.2832),855310);for(let f of[.8,.86])r(new Ke(e*f,.004,5,60).rotateY(Math.PI/2).translate(n/2+.004,0,0),1381654);for(let f=0;f<24;f++)r(new ie(.007,.007,.036,6).rotateZ(Math.PI/2).translate(n*.05,a*(f%2?.6:.48),0).rotateX(f/24*6.2832),789516);for(let f=0;f<5;f++)r(new ie(.013,.013,.03,6).rotateZ(Math.PI/2).translate(n*.4,a*.135,0).rotateX(f/5*6.2832),13685976);r(new Ke(a*1,.009,8,72).rotateY(Math.PI/2).translate(n*.47,0,0),13225426)}let h=(f,p,x,m,g=.97,y=c)=>{let M=[],E=[];for(let T=0;T<=6;T++){let A=T/6,w=a*it(.17,g,A),b=it(f,p,A),R=it(x,m,A)*a*.5,L=n*it(.27,.45,Math.pow(A,1.7)),k=it(.05,.022,A);E.push([[L,-R*.72,w,b],[L,R*.72,w,b],[L-k,R,w,b],[L-k,-R,w,b]].map(([N,G,H,st])=>[N,H*Math.cos(st)-G*Math.sin(st),H*Math.sin(st)+G*Math.cos(st)]))}for(let T=0;T<6;T++)for(let A=0;A<4;A++){let w=E[T][A],b=E[T][(A+1)%4],R=E[T+1][A],L=E[T+1][(A+1)%4];M.push(...w,...R,...b,...b,...R,...L)}let S=new se;S.setAttribute("position",new $t(M,3)),S.setAttribute("uv",new $t(new Float32Array(M.length/3*2),2)),S.computeVertexNormals(),r(S,y)},u=6.2832;if(i.rim==="y")for(let f=0;f<7;f++){let p=f/7*u;h(p,p,.16,.12,.55),h(p-.03,p-.2,.1,.085),h(p+.03,p+.2,.1,.085)}else if(i.rim==="mesh")for(let f=0;f<12;f++){let p=f/12*u;h(p,p+.28,.07,.065),h(p,p-.28,.07,.065)}else if(i.rim==="turbine")for(let f=0;f<14;f++){let p=f/14*u;h(p,p+.34,.075,.15)}else for(let f=0;f<5;f++){let p=f/5*u;h(p-.13,p-.115,.13,.14),h(p+.13,p+.115,.13,.14)}let d=0;for(let f=0;f<d;f++){let p=new ne(.035,a*.86,d>8?.028:.062),x=p.attributes.position;for(let m=0;m<x.count;m++){let g=x.getY(m)>0;x.setX(m,x.getX(m)+(g?.03:0)),g||x.setZ(m,x.getZ(m)*1.5)}p.computeVertexNormals(),r(p.translate(n*.36,a*.55,0).rotateX(f/d*6.2832),c)}return me(s)}function aM(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1024,256);let n=h=>(h+i.L/2)/i.L*1024,s=h=>256-(h-.1)/1.1*256,r=e.createLinearGradient(0,s(.42),0,s(.1));r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(10,12,16,.6)"),e.fillStyle=r,e.fillRect(0,0,1024,256),e.strokeStyle="rgba(8,8,10,.9)",e.lineWidth=3;let a=(...h)=>{e.beginPath(),h.forEach(([u,d],f)=>f?e.lineTo(n(u),s(d)):e.moveTo(n(u),s(d))),e.stroke()},o=i.cabin[0]-.15,l=i.sedan?-.12:i.cabin[2]-.05;a([o,1],[o-.02,.5],[o-.12,.27],[l,.27],[l,1]),i.sedan&&a([l,.27],[-.85,.27],[-1.08,.6],[-1.15,1]),e.fillStyle="rgba(8,8,10,.85)";for(let h of[i.cabin[0]+.02,i.cabin[3]-.05])e.fillRect(n(h),s(1.2),3,s(.8)-s(1.2));let c=new yn(t);return c.anisotropy=4,c.colorSpace=Re,c}var kl={};function oM(i,t){i.vertexShader=`attribute float dmg; varying float vDmg; varying vec3 vOP;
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
#endif`)}var lM=(i,t,e)=>(Math.sin(i*12.9+t*7.3+e*9.1)+Math.sin(i*5.1-t*11.7+e*6.3+1.3)+Math.sin(e*17.3+i*3.7+4.1))/3,qa={mirrorL:["side",7e3],mirrorR:["side",7e3],wing:["rear",32e3],splitter:["front",24e3]};function cM(i,t){i.gone.add(t);let e=[];for(let n of i.panels)for(let[s,r,a]of n.userData.src.userData.tags||[])if(s===t){n.userData.own||(n.geometry=n.geometry.clone(),n.userData.own=!0);let o=new se;for(let l of["position","normal","uv","dmg"]){let c=n.geometry.attributes[l];o.setAttribute(l,new ee(c.array.slice(r*c.itemSize,(r+a)*c.itemSize),c.itemSize))}e.push([o,n.material]),n.geometry.attributes.position.array.fill(0,r*3,(r+a)*3),n.geometry.attributes.position.needsUpdate=!0}e.length&&i.loose.push({name:t,out:e})}function hM(i,t,e,n,s,r,a,o){let l=fp(i.spec.mass,a,r,o),c=Math.min(.5,l.depth),h=o===2?V(.34+c*.9,.34,.8):V(.42+c*1.5,.42,1.15);if(c<.025)return 0;let u=0;i.isFar&&i.far(!1);let d=l.zone==="side"?s<0?"left":"right":l.zone;i.zones[d]+=l.E,i.worst=Math.max(i.worst,l.E);for(let f in qa)!i.gone.has(f)&&l.E>qa[f][1]*(qa[f][0]==="side"&&Math.abs(n-.6)>1.3?4:1)&&(qa[f][0]==="side"?d===(f==="mirrorL"?"left":"right"):d===qa[f][0])&&cM(i,f);for(let f of i.panels){f.userData.own||(f.geometry=f.geometry.clone(),f.userData.own=!0);let p=f.geometry,x=p.attributes.position,m=p.attributes.dmg,g=p.attributes.normal,y=x.array,M=m.array,_=new Set;for(let E=0;E<x.count;E++){let S=E*3,T=y[S]-t,A=(y[S+1]-e)*(o?.45:1),w=y[S+2]-n,b=(T*T+A*A+w*w)/(h*h);if(b>=1)continue;let R=(1-b)*(1-b),L=lM(y[S],y[S+1],y[S+2]),k=c*R*(1+L*.55)*(1-M[E]*.75);y[S]+=s*k+L*c*R*.1,y[S+1]+=L*c*R*.22,y[S+2]+=r*k,M[E]=Math.min(1,M[E]+R*(.12+c*2.6)),u+=M[E],_.add(E/3|0)}for(let E of _){let S=E*9,T=y[S+3]-y[S],A=y[S+4]-y[S+1],w=y[S+5]-y[S+2],b=y[S+6]-y[S],R=y[S+7]-y[S+1],L=y[S+8]-y[S+2],k=A*L-w*R,N=w*b-T*L,G=T*R-A*b,H=Math.hypot(k,N,G)||1;k/=H,N/=H,G/=H;for(let st=0;st<3;st++){let J=E*3+st,dt=Math.min(.85,M[J]*1.3),pt=g.getX(J)*k+g.getY(J)*N+g.getZ(J)*G<0?-1:1,Y=it(g.getX(J),k*pt,dt),mt=it(g.getY(J),N*pt,dt),Et=it(g.getZ(J),G*pt,dt),W=Math.hypot(Y,mt,Et)||1;g.setXYZ(J,Y/W,mt/W,Et/W)}}_.size&&(x.needsUpdate=m.needsUpdate=g.needsUpdate=!0)}return i.damage=Math.min(1,i.damage+l.E/9e5),c}var uM=(i,t,e)=>n=>{e&&(n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a = 0.;`)),t&&t(n),n.fragmentShader=`uniform samplerCube tDyn; uniform float uDyn;
`+n.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    float dy = uDyn * smoothstep( 55., 18., length( vViewPosition ) ); if( dy > .01 ){ vec3 rw = inverseTransformDirection( reflect( - geometryViewDir, normal ), viewMatrix ); radiance = mix( radiance, textureLod( tDyn, rw, sqrt( material.roughness ) * 5. ).rgb, dy );
    #ifdef USE_CLEARCOAT
      vec3 rc = inverseTransformDirection( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix ); clearcoatRadiance = mix( clearcoatRadiance, textureLod( tDyn, rc, .6 ).rgb, dy );
    #endif
    }`)};function ls(i,t,{player:e=!1,fancy:n=!0,hi:s=!1}={}){let r=i.id+(s?"H":""),a=kl[r]||(kl[r]={...wp(i,s?2:1),map:aM(i)}),o=e?"P":"A",l=(x,m,g)=>Le(x,uM(m,m==="cw"?g:M=>{g&&g(M),oM(M,m)},e),m+o),c=x=>{x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor *= 1. + .25 * smoothstep( 9., 2., length( vViewPosition ) ) * ( fract( sin( dot( floor( vOP * 420. ), vec3( 12.9, 78.2, 37.7 ) ) ) * 4375.5 ) - .5 );`)},h={paint:l(n?new Ua({color:t,map:a.map,metalness:.45,roughness:.42,clearcoat:1,clearcoatRoughness:.04,side:pe}):new ce({color:t,map:a.map,metalness:.4,roughness:.25,side:pe}),n?"paintF":"paint",c),accent:l(new Ua({color:i.accent||1053204,metalness:.5,roughness:.38,clearcoat:n?1:0,clearcoatRoughness:.05,side:pe}),"accent"),caliper:l(new ce({color:i.sedan||i.cline?1724336:14200857,roughness:.35,metalness:.2}),"cw",()=>{}),glass:l(new ce({color:461068,metalness:.25,roughness:.03,side:pe}),"cglass"),trim:l(new ce({color:789775,roughness:.5,side:pe}),"cs"),chrome:l(new ce({color:13159632,roughness:.18,metalness:1,side:pe}),"cglass"),kit:l(new ce({vertexColors:!0,metalness:.55,roughness:.48,side:pe}),"cs"),head:l(new ce({color:16777215,emissive:14674687,emissiveIntensity:3,roughness:.2,side:pe}),"cs"),tail:l(new ce({color:5899528,emissive:16716808,emissiveIntensity:1,roughness:.25,side:pe}),"cs"),wheel:l(new ce({vertexColors:!0,metalness:.55,roughness:.4,side:pe}),"cw",x=>{x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>","float lm = smoothstep( .01, .06, vColor.r ); float roughnessFactor = mix( .85, .32, lm );").replace("#include <metalnessmap_fragment>","float metalnessFactor = .8 * lm;")})},u=new Ne;u.rotation.order="YXZ";let d=new Ne,f=[],p=[];u.add(d);for(let x of["paint","accent","glass","trim","chrome","head","tail"]){if(!a[x])continue;let m=new Xt(a[x],h[x]);m.castShadow=x==="paint"||x==="accent"||x==="glass",m.userData.p=x,m.receiveShadow=x==="paint",m.userData.src=a[x],d.add(m),p.push(m)}for(let x of[i.wb/2+i.off,-i.wb/2+i.off])for(let m of[1,-1]){let g=new Ne,y=new Ne,M=new Xt(a.wheel,h.wheel);if(M.castShadow=!0,m<0&&(M.rotation.y=Math.PI),y.add(M),g.add(y),s){let _=new Xt(a.caliper,h.caliper);m<0&&(_.scale.x=-1),g.add(_)}g.position.set(m*(i.W/2-i.tw/2-.02),i.R,x),g.userData={spin:y,front:x>0,base:i.R,s:m,z:x},u.add(g),f.push(g)}return{kitMesh:null,spec:i,root:u,body:d,wheels:f,M:h,panels:p,damage:0,worst:0,zones:{front:0,rear:0,left:0,right:0},gone:new Set,loose:[],vx:0,vz:0,dent(...x){return hM(this,...x)},far(x){if(x===!!this.isFar)return;this.isFar=x;let m=kl[i.id+"L"]||(kl[i.id+"L"]=wp(i,0));for(let g of p)g.userData.own||m[g.userData.p]&&(g.geometry=x?m[g.userData.p]:g.userData.src);for(let g of f)g.userData.spin.children[0].castShadow=!x},repair(){this.damage=this.worst=0,this.loose.length=0,this.gone.clear();for(let x in this.zones)this.zones[x]=0;for(let x of p)x.userData.own&&(x.geometry.dispose(),x.geometry=x.userData.src,x.userData.own=!1)},dispose(){this.repair();for(let x in h)h[x].dispose();u.removeFromParent()}}}var ei={brawler:{name:"Brawler",text:"Bull bar and light plates. Quick, hits hard up front.",hp:100,armor:.12,ram:1.45,acc:1.05,mass:90},spikes:{name:"Spike Pit",text:"Spiked nose, sills and wheels. Hurts everyone it touches.",hp:95,armor:.08,ram:2.1,acc:1,mass:70},bulwark:{name:"Bulwark",text:"Welded steel all round. Slow, very hard to kill.",hp:150,armor:.32,ram:1.25,acc:.84,mass:420}},Rn=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Nt(t);for(let r=0;r<e;r++){let a=.86+.28*Math.abs(Math.sin(r*1.7));n[r*3]=s.r*a,n[r*3+1]=s.g*a,n[r*3+2]=s.b*a}return i.setAttribute("color",new ee(n,3)),i},an=(i,t,e,n,s,r,a,o=0,l=0,c=0)=>{let h=new ne(i,t,e);return h.applyMatrix4(new Gt().makeRotationFromEuler(new Ye(o,l,c))),Rn(h.translate(n,s,r),a)},Xr=(i,t,e,n=24)=>Rn(new Hr(new rs(i.map(s=>new D(...s)),!1,"catmullrom",.12),n,t,8),e),Yr=(i,t,e,n,s)=>{let r=new Rs(i,t,7).translate(0,t/2,0);return r.applyQuaternion(new Me().setFromUnitVectors(new D(0,1,0),new D(...n).normalize())),Rn(r.translate(...e),s)},ti=7172728,Ep=8012583,qr=1711135,Xu=14197020,Sp={};function fM(i,t){let e=[],n=i.W/2,s=i.L/2,r=i.low,[a,o,l,c]=i.cabin,h=[i.wb/2+i.off,-i.wb/2+i.off],u=i.R+.09,d=E=>{let S=0;for(;S<i.deck.length-2&&E<i.deck[S+1][0];)S++;let[T,A]=[i.deck[S],i.deck[S+1]];return T[1]+(E-T[0])/(A[0]-T[0])*(A[1]-T[1])},f=d(0),p=s-.95,x=d(p)+.05,m=Math.atan((d(p-.4)-d(p+.4))/.8),g=(E,S,T,A)=>e.push(Yr(.025,.03,[E,S,T],[A,0,0],10133412));for(let E of[-1,1])for(let S=0;S<4;S++)e.push(Xr([[E*.16*(S+.5),f+.03,a+.04],[E*.13*(S+.5),i.H+.03,o+.02]],.014,qr,4));e.push(Xr([[-n*.86,f,l],[-n*.72,i.H+.07,l],[n*.72,i.H+.07,l],[n*.86,f,l]],.035,ti));for(let E of[-1,1])e.push(Xr([[E*n*.7,i.H+.06,l],[E*n*.62,1,-s+.45]],.03,ti,6));((E,S,T)=>{e.push(Xr([[-T,r+.18,E-.3],[-T,r+.2,E],[-T*.92,S,E+.03],[T*.92,S,E+.03],[T,r+.2,E],[T,r+.18,E-.3]],.045,ti,40),Xr([[-T,(r+S)/2+.08,E+.02],[T,(r+S)/2+.08,E+.02]],.04,ti,4));for(let A of[-1,1])e.push(Xr([[A*T*.4,r+.15,E],[A*T*.4,S,E+.03]],.035,ti,4),an(.07,.07,.42,A*T*.55,r+.3,E-.2,qr))})(s+.26,.78,n*.8);let M=(E,S,T,A)=>{let w=h[0]-u-.03,b=h[1]+u+.03,R=w-b,L=(w+b)/2;for(let k of[-1,1]){let N=k*(n+.03+E/2);e.push(an(E,S,R,N,r+.08+S/2,L,T));let G=Math.round(R/.3);for(let H=0;H<=G;H++)g(N+k*E/2,r+.13,b+.05+H/G*(R-.1),k),g(N+k*E/2,r+.03+S,b+.05+H/G*(R-.1),k),A&&e.push(Yr(.045,.26,[N,r+.08+S/2,b+.05+H/G*(R-.1)],[k,.1,0],11844030))}};if(t==="brawler"&&(M(.035,.24,Ep),e.push(an(n*.9,.025,.75,0,x,p,ti,m),an(n*.34,.03,.76,0,x+.005,p,Xu,m))),t==="spikes"){M(.03,.2,qr,!0);for(let E=0;E<9;E++){let S=(E/4-1)*n*.82;e.push(Yr(.055,.42,[S,.42+E%2*.2,s+.26],[S*.25,.05,1],11844030))}e.push(an(n*1.8,.09,.09,0,.45,s+.24,qr),an(n*1.7,.09,.09,0,.62,-s-.12,qr));for(let E=0;E<7;E++)e.push(Yr(.05,.3,[(E/3-1)*n*.78,.62,-s-.14],[0,.1,-1],11844030));for(let E=0;E<5;E++)e.push(Yr(.03,.17,[(E/2-1)*n*.6,i.H+.1,l],[0,1,0],11844030))}if(t==="bulwark"){M(.07,.5,ti);let E=new ie(n*.05,n*1.02,.62,2,1);e.push(Rn(E.scale(1,1,.42).rotateY(Math.PI/2).translate(0,.46,s+.2),qr));for(let S of[-1,1]){e.push(an(n*1.08,.62,.07,S*n*.5,.48,s+.36,ti,-.18,S*.42),an(n*1.09,.1,.075,S*n*.5,.66,s+.38,Xu,-.18,S*.42),an(.06,.34,o-c-.2,S*(n*.86+.03),f+.16,(o+c)/2,ti,0,0,S*.3));for(let T of h)e.push(an(.06,.2,u*1.7,S*(n+.05),i.R+u*.78,T,Ep))}e.push(an(n*1.75,.5,.07,0,.55,-s-.12,ti),an(n*1.76,.1,.075,0,.66,-s-.125,Xu),an(n*1.2,.04,o-l,0,i.H+.045,(o+l)/2,ti),an(n*1.4,.035,.95,0,x+.01,p,ti,m))}let _=me(e.map(E=>{for(let S of Object.keys(E.attributes))["position","normal","color"].includes(S)||E.deleteAttribute(S);return E}));return _.setAttribute("dmg",new ee(new Float32Array(_.attributes.position.count),1)),_}var $u=()=>{let i=[an(.24,.2,.62,0,.1,-.05,2764081),an(.16,.18,.26,.2,.05,0,5069364)];for(let t=0;t<6;t++){let e=t/6*6.283;i.push(Rn(new ie(.018,.018,.85,7).rotateX(Math.PI/2).translate(Math.cos(e)*.055,.12+Math.sin(e)*.055,.6),8685967))}for(let t of[.35,.7,.98])i.push(Rn(new ie(.085,.085,.03,14).rotateX(Math.PI/2).translate(0,.12,t),3356476));return i.push(Rn(new ie(.12,.16,.12,12).translate(0,-.04,0),1842721)),me(i.map(t=>(t.deleteAttribute("uv"),t)))},Zu=()=>{let i=[Rn(new ie(.07,.07,.72,12).rotateX(Math.PI/2),14672870),Rn(new Rs(.07,.2,12).rotateX(Math.PI/2).translate(0,0,.46),14038044)];for(let t=0;t<4;t++)i.push(Rn(new ne(.26,.012,.16).rotateZ(t*Math.PI/4).translate(0,0,-.28),3356476));return me(i.map(t=>(t.deleteAttribute("uv"),t)))},dM=()=>{let i=[an(.12,.14,.3,0,-.03,0,1842721)];for(let t of[-.12,.12])for(let e of[.1,.32])i.push(Rn(new ie(.105,.105,.95,14,1,!0).rotateX(Math.PI/2).translate(t,e,.1),5069364),Rn(new Ke(.105,.015,6,16).translate(t,e,.575),2237738),Rn(new Or(.1,14).translate(t,e,.5),394759),Rn(new Rs(.06,.16,10).rotateX(Math.PI/2).translate(t,e,.58),14038044));return me(i.map(t=>(t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t)))},Ku=()=>{let i=[Rn(new ie(.34,.42,.16,18).translate(0,.08,0),2895924),Rn(new ie(.12,.12,.06,12).translate(0,.19,0),14692378)];for(let t=0;t<8;t++)i.push(Yr(.03,.12,[Math.cos(t*.785)*.36,.1,Math.sin(t*.785)*.36],[Math.cos(t*.785),.4,Math.sin(t*.785)],11054514));return me(i.map(t=>(t.deleteAttribute("uv"),t)))},Tp=()=>me([an(.24,.8,.2,0,.1,0,16777215),an(.8,.24,.201,0,.1,0,16777215)]),qu,Yu;function Fi(i,t){if(i.kitMesh){let o=i.kitMesh;o.userData.own&&o.geometry.dispose(),i.panels.splice(i.panels.indexOf(o),1),o.removeFromParent(),i.turret.removeFromParent(),i.kitMesh=i.turret=null}if(!ei[t])return;let e=i.spec.id+t,n=Sp[e]||(Sp[e]=fM(i.spec,t)),s=i.kitMesh=new Xt(n,i.M.kit);s.castShadow=s.receiveShadow=!0,s.userData.src=n,i.body.add(s),i.panels.push(s);let r=i.turret=new Ne,a=i.spec.cabin;qu=qu||$u(),Yu=Yu||dM(),i.gun=new Xt(qu,i.M.kit),i.pod=new Xt(Yu,i.M.kit),i.gun.castShadow=i.pod.castShadow=!0,r.add(i.gun,i.pod),r.position.set(0,i.spec.H+.12,(a[1]+a[2])/2),i.gun.visible=i.pod.visible=!1,i.body.add(r)}var ft=i=>document.querySelector(i),Oe=i=>[...document.querySelectorAll(i)],Qt=(()=>{try{return JSON.parse(localStorage.frostline||"{}")}catch{return{}}})(),Cn=()=>{try{localStorage.frostline=JSON.stringify(Qt)}catch{}},Bi=i=>`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`,ni=(i,t)=>(ft("#loadtext").textContent=i,ft("#loadbar").style.transform=`scaleX(${t})`,new Promise(e=>setTimeout(e,20))),rt={},Mn=new Pl,_n={},ii={throttle:0,brake:0,steer:0,hand:!1},xi=D,Ju=new xi,tr=new xi,ge=new xi,Yn=new xi,$a={reflections:1,shadows:1,sss:1,normals:1,particles:1,ao:1,vol:1,blur:1,bloom:1,grade:1,dynamic:1,ripples:1},vi=Ce.map((i,t)=>t).sort((i,t)=>Ya.indexOf(Ce[i].cls)-Ya.indexOf(Ce[t].cls)||i-t),v={modeK:"race",mapK:"city",garage:null,flow:!1,viewK:"home",R:null,scene:null,cam:null,world:null,sky:null,terrain:null,lakes:null,forest:null,post:null,sun:null,spot:null,snow:null,spray:null,tracks:null,q:null,qk:null,T:null,player:null,car:null,time:"dawn",state:"menu",event:"city",rivals:[],race:null,camMode:0,dyn:1,clock:0,last:0,fps:60,orbit:.6,carI:0,colI:0,histT:0,slow:0,openWorld:null,demo:null,kit:ei[Qt.kit]?Qt.kit:"brawler",shake:0,camYaw:0,mode:null,ghost:null,cops:[],flashT:0,trigger:!1,acc:0,hist:[],adapt:0,drag:0,dragX:null,hudT:0};var Za={low:{name:"Low",scale:.6,shadow:1024,taps:4,refl:.22,rip:160,cube:64,rate:.5,near:65,far:520,detail:.6,ao:5,vol:6,mb:4,snow:700,fancy:!1,samples:0},medium:{name:"Medium",scale:.8,shadow:1024,taps:6,refl:.32,rip:224,cube:96,rate:1,near:90,far:700,detail:.8,ao:7,vol:9,mb:6,snow:1500,fancy:!0,samples:0},high:{name:"High",scale:1,shadow:2048,taps:9,refl:.5,rip:256,cube:160,rate:2,near:130,far:950,detail:1.1,ao:10,vol:16,mb:8,snow:2600,fancy:!0,samples:0},ultra:{name:"Ultra",scale:1.25,shadow:4096,taps:14,refl:.75,rip:384,cube:256,rate:3,near:170,far:1300,detail:1.5,ao:14,vol:26,mb:12,snow:4e3,fancy:!0,samples:4}},Ka={free:{name:"Free roam",text:"Drive anywhere: forest roads, mountain passes, open ice. Sedans share the road."},loop:{name:"Frostline Loop",text:"The full perimeter road past all four lakes. 1 lap.",path:"loop",laps:1,alat:8.2},forest:{name:"Black Spruce Sprint",text:"Point to point through the deep forest.",path:"forest",laps:1,alat:7.6},city:{name:"Frosthaven Street GP",text:"Three laps between the towers. Right-angle corners.",path:"city",laps:3,alat:6.4},ice:{name:"Frozen Lake GP",text:"Two laps on bare ice. Brake early, slide long.",path:"ice",laps:2,alat:2.7},trial:{name:"Time trial",text:"The forest road, alone against the ghost of your best run.",path:"forest",laps:1,alat:7.6,solo:!0},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",mode:90},demo:{name:"Demolition arena",text:"Eight armoured cars, one closed arena, three minutes. Drive through the glowing circles for a minigun, rockets or mines, then wreck the rest.",mode:180,arena:!0},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",mode:120}},Oi={race:{name:"Race",text:"Five rivals, first to the line.",maps:["city","loop","forest","ice"]},trial:{name:"Time trial",text:"Alone against the ghost of your best run.",maps:["forest","loop","city","ice"]},free:{name:"Free roam",text:"The whole open world, no clock. Traffic shares the road.",maps:["city","loop","forest","ice"]},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",maps:["ice"]},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",maps:["city"]},demo:{name:"Demolition",text:"Eight armoured cars, three minutes. Drive through the glowing circles for a minigun, rockets or mines.",maps:["arena"]}},er={city:{name:"Frosthaven City",text:"Towers, shops and right-angle corners."},loop:{name:"Lake Loop",text:"The long perimeter road past all four lakes."},forest:{name:"Black Spruce Forest",text:"Fast sweepers through deep forest."},ice:{name:"Frozen Lake",text:"Bare ice. Brake early, slide long."},arena:{name:"Demolition Arena",text:"A walled bowl with ramps, barrels and a crowd."}};var Fl=class extends Ml{constructor(t){super(t),this.type=We}parse(t){let a=function(A,w){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(w||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(w||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(w||""))}},h=`
`,u=function(A,w,b){w=w||1024;let L=A.pos,k=-1,N=0,G="",H=String.fromCharCode.apply(null,new Uint16Array(A.subarray(L,L+128)));for(;0>(k=H.indexOf(h))&&N<w&&L<A.byteLength;)G+=H,N+=H.length,L+=128,H+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(L,L+128)));return-1<k?(b!==!1&&(A.pos+=N+k+1),G+H.slice(0,k)):!1},d=function(A){let w=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},G,H;for((A.pos>=A.byteLength||!(G=u(A)))&&a(1,"no header found"),(H=G.match(w))||a(3,"bad initial token"),N.valid|=1,N.programtype=H[1],N.string+=G+`
`;G=u(A),G!==!1;){if(N.string+=G+`
`,G.charAt(0)==="#"){N.comments+=G+`
`;continue}if((H=G.match(b))&&(N.gamma=parseFloat(H[1])),(H=G.match(R))&&(N.exposure=parseFloat(H[1])),(H=G.match(L))&&(N.valid|=2,N.format=H[1]),(H=G.match(k))&&(N.valid|=4,N.height=parseInt(H[1],10),N.width=parseInt(H[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},f=function(A,w,b){let R=w;if(R<8||R>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);R!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");let L=new Uint8Array(4*w*b);L.length||a(4,"unable to allocate buffer space");let k=0,N=0,G=4*R,H=new Uint8Array(4),st=new Uint8Array(G),J=b;for(;J>0&&N<A.byteLength;){N+4>A.byteLength&&a(1),H[0]=A[N++],H[1]=A[N++],H[2]=A[N++],H[3]=A[N++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=R)&&a(3,"bad rgbe scanline format");let dt=0,pt;for(;dt<G&&N<A.byteLength;){pt=A[N++];let mt=pt>128;if(mt&&(pt-=128),(pt===0||dt+pt>G)&&a(3,"bad scanline data"),mt){let Et=A[N++];for(let W=0;W<pt;W++)st[dt++]=Et}else st.set(A.subarray(N,N+pt),dt),dt+=pt,N+=pt}let Y=R;for(let mt=0;mt<Y;mt++){let Et=0;L[k]=st[mt+Et],Et+=R,L[k+1]=st[mt+Et],Et+=R,L[k+2]=st[mt+Et],Et+=R,L[k+3]=st[mt+Et],k+=4}J--}return L},p=function(A,w,b,R){let L=A[w+3],k=Math.pow(2,L-128)/255;b[R+0]=A[w+0]*k,b[R+1]=A[w+1]*k,b[R+2]=A[w+2]*k,b[R+3]=1},x=function(A,w,b,R){let L=A[w+3],k=Math.pow(2,L-128)/255;b[R+0]=Qs.toHalfFloat(Math.min(A[w+0]*k,65504)),b[R+1]=Qs.toHalfFloat(Math.min(A[w+1]*k,65504)),b[R+2]=Qs.toHalfFloat(Math.min(A[w+2]*k,65504)),b[R+3]=Qs.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=d(m),y=g.width,M=g.height,_=f(m.subarray(m.pos),y,M),E,S,T;switch(this.type){case An:T=_.length/4;let A=new Float32Array(T*4);for(let b=0;b<T;b++)p(_,b*4,A,b*4);E=A,S=An;break;case We:T=_.length/4;let w=new Uint16Array(T*4);for(let b=0;b<T;b++)x(_,b*4,w,b*4);E=w,S=We;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:M,data:E,header:g.string,gamma:g.gamma,exposure:g.exposure,type:S}}setDataType(t){return this.type=t,this}load(t,e,n,s){function r(a,o){switch(a.type){case An:case We:a.colorSpace=Pi,a.minFilter=Ge,a.magFilter=Ge,a.generateMipmaps=!1,a.flipY=!0;break}e&&e(a,o)}return super.load(t,r,n,s)}};var pM=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("texture failed to decode")),n.src=i}),ju=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(i,0,0,t,t),n.getImageData(0,0,t,t).data},Bl=(i,t)=>(i.wrapS=i.wrapT=vn,i.anisotropy=8,i.magFilter=Ge,i.minFilter=un,i.generateMipmaps=!0,t&&(i.colorSpace=Re),i.needsUpdate=!0,i);async function Ap(){let i=window.ASSETS;if(!i)return null;let t={};await Promise.all(["snow","rock","asphalt","bark"].map(async e=>{let[n,s,r]=await Promise.all(i[e].map(pM)),a=1024,o=ju(s,a),l=ju(r,a),c=new Uint8Array(a*a*4);for(let h=0;h<c.length;h+=4)c[h]=o[h],c[h+1]=255-o[h+1],c[h+2]=l[h+1],c[h+3]=l[h];t[e]={pack:Bl(new ss(c,a,a)),map:Bl(new dn(n),!0),normalMap:Bl(new dn(s)),orm:Bl(new dn(r)),raw:e==="asphalt"?{d:ju(n,512),p:c}:null}})),t.hdr={};for(let e in i.hdr)t.hdr[e]=mM(i.hdr[e]);return t}function mM(i){let t=new Fl;t.setDataType(An);let{data:e,width:n,height:s}=t.parse(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength)),r=0,a=0,o=0,l=0,c=0,h=[0,0,0],u=0;for(let p=0;p<s/2;p++)for(let x=0;x<n;x++){let m=(p*n+x)*4,g=e[m]+e[m+1]+e[m+2];if(g>r&&(r=g,a=x,o=p),l+=Math.min(g/3,4),c++,p>s*.47){for(let y=0;y<3;y++)h[y]+=Math.min(e[m+y],4);u++}}let d=new Uint16Array(n*s*4);for(let p=0;p<d.length;p++)d[p]=Qs.toHalfFloat(Math.min(e[p],60));let f=new ss(d,n,s,xn,We);return f.wrapS=vn,f.magFilter=f.minFilter=Ge,f.needsUpdate=!0,{tex:f,phi:((a+.5)/n-.5)*Math.PI*2,el:(.5-(o+.5)/s)*Math.PI,mean:l/c,horizon:h.map(p=>p/u)}}var Xe=new Is(77);function $r(i,t,e,n){let s=new ss(i,t,e,xn);return s.wrapS=s.wrapT=vn,s.magFilter=Ge,s.minFilter=un,s.generateMipmaps=!0,s.anisotropy=4,n&&(s.colorSpace=Re),s.needsUpdate=!0,s}function gM(i,t,e,n){let s=new Float32Array(t*e),r=new Float32Array(t*e),a=1/(2*n+1);for(let o=0;o<e;o++){let l=0;for(let c=-n;c<=n;c++)l+=i[o*t+(c+t)%t];for(let c=0;c<t;c++)s[o*t+c]=l*a,l+=i[o*t+(c+n+1)%t]-i[o*t+(c-n+t)%t]}for(let o=0;o<t;o++){let l=0;for(let c=-n;c<=n;c++)l+=s[(c+e)%e*t+o];for(let c=0;c<e;c++)r[c*t+o]=l*a,l+=s[(c+n+1)%e*t+o]-s[(c-n+e)%e*t+o]}return r}function Ja(i,t,e,n,s,r,a){let o=new Float32Array(i*t);for(let f=0;f<t;f++)for(let p=0;p<i;p++)o[f*i+p]=e(p/i,f/t);let l=gM(o,i,t,Math.max(3,i>>6)),c=r&&new Uint8Array(i*t*4),h=new Uint8Array(i*t*4),u=new Uint8Array(i*t*4),d=new Uint8Array(i*t*4);for(let f=0;f<t;f++)for(let p=0;p<i;p++){let x=f*i+p,m=x*4,g=(o[f*i+(p+1)%i]-o[f*i+(p+i-1)%i])*n,y=(o[(f+1)%t*i+p]-o[(f+t-1)%t*i+p])*n;if(a){let A=a(p/i,f/t);g+=A[0],y+=A[1]}let M=1/Math.sqrt(g*g+y*y+1),_=V(1-(l[x]-o[x])*s),E=r(o[x],_,p/i,f/t),S=(-g*M*.5+.5)*255,T=(-y*M*.5+.5)*255;h[m]=S,h[m+1]=T,h[m+2]=(M*.5+.5)*255,h[m+3]=255,u[m]=_*255,u[m+1]=E[3]*255,u[m+2]=0,u[m+3]=255,c[m]=V(E[0])*255,c[m+1]=V(E[1])*255,c[m+2]=V(E[2])*255,c[m+3]=255,d[m]=S,d[m+1]=T,d[m+2]=E[3]*255,d[m+3]=_*255}return{map:$r(c,i,t,!0),normalMap:$r(h,i,t),orm:$r(u,i,t),pack:$r(d,i,t)}}function Rp(i){let t={};t.snow=Ja(512,512,(s,r)=>{let a=Xe.fbm(s*4,r*4,3,4);return .5+.35*Xe.fbm(s*8+3,r*8,5,8)+.12*Math.sin((r*14+a*1.6)*Math.PI*2)*(.5+a)+.05*Xe.n(s*128,r*128,128)},5,1.6,(s,r)=>[.9,.93,.97,V(.72-s*.3+.12)]),t.rock=Ja(512,512,(s,r)=>{let a=de(0,.14,Xe.cell(s*7+Xe.fbm(s*6,r*6,3,6)*.5,r*7,7));return .65*Xe.ridged(s*5,r*5,6,5)+.3*a},9,2.6,(s,r)=>{let a=.22+s*.3;return[a*1.02,a*.98,a*.95,.9-s*.2]}),t.ice=Ja(512,512,(s,r)=>{let a=Xe.fbm(s*5,r*5,4,5)*.8,o=Xe.fbm(s*5+9,r*5+4,4,5)*.8,l=1-de(0,.035,Xe.cell(s*4+a,r*4+o,4)),c=1-de(0,.05,Xe.cell(s*11+o,r*11+a,11));return V(l*.8+c*.35*de(-.15,.3,Xe.n(s*3,r*3,3)))},1.6,.8,(s,r,a,o)=>[.5+s*.5,.7+s*.3,.85+s*.15,V(.1+s*.5+.22*de(-.1,.5,Xe.fbm(a*6,o*6,4,6)))]);let e=(s,r)=>{let a=(s-.5)*16,o=Xe.fbm(s*8,r*16,5,8),l=de(5.1,6.6,Math.abs(a)+o*2.6),c=Math.abs(Math.abs(a)-3);return l=Math.max(l,de(.25,.75,o+.36-c*.5)*.55,de(.35,.8,o+.45-Math.abs(a)*.7)*.5),l},n=i&&i.asphalt.raw;return t.road=Ja(512,1024,(s,r)=>{let a=e(s,r),o=Xe.n(s*128,r*256,256)*.5+.5;return it(.25+o*.14+.1*Xe.fbm(s*16,r*32,3,16),.62+.12*Xe.fbm(s*24,r*48,3,24),a)},5,1.8,(s,r,a,o)=>{let l=(a-.5)*16,c=e(a,o),h=Xe.n(a*100,o*200,200),u=.17+h*.05+.05*Xe.fbm(a*8,o*16,4,8),d=u,f=u*1.08;if(n){let m=(o*8%1*512|0)*512+(a*4%1*512|0),g=m*4,y=(.62+.25*Xe.fbm(a*8,o*16,4,8))/255;u=n.d[g]*y,d=n.d[g+1]*y,f=n.d[g+2]*y}let p=de(-.4,.05,Xe.fbm(a*24,o*48,3,24)+.18);return(Math.abs(Math.abs(l)-5.05)<.09||Math.abs(l)<.09&&o*4%1<.5)&&(u=it(u,.82,p),d=it(d,.8,p),f=it(f,.74,p)),[it(u,.88,c),it(d,.91,c),it(f,.96,c),V(it(.62+h*.1-.2*de(0,.4,Xe.fbm(a*4,o*8,3,4)),.8,c))]},n&&((s,r)=>{let a=(r*8%1*1024|0)*1024+(s*4%1*1024|0),o=-(1-e(s,r))/90;return[(n.p[a*4]-128)*o,(n.p[a*4+1]-128)*o]})),t.road.map.anisotropy=t.road.normalMap.anisotropy=8,t.road.map.wrapS=t.road.normalMap.wrapS=t.road.orm.wrapS=Gn,t.bark=Ja(256,256,(s,r)=>.6*Xe.ridged(s*10,r*2,4,2)+.2*Xe.fbm(s*16,r*16,3,16),5,2,s=>[.2+s*.25,.15+s*.2,.12+s*.16,.95]),t.snowScan=i?i.snow:t.snow,i&&(t.rock=i.rock,t.bark=i.bark,t.asphalt=i.asphalt),t.bough=vM(),t.puff=yM(),t.blob=MM(),t}function xM(i,t=!0){let e=new yn(i);return t&&(e.colorSpace=Re),e.anisotropy=4,e}function vM(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=tn(5);t.lineCap="round";let n=(r,a,o,l,c)=>{let h=Math.hypot(o-r,l-a)/1.7,u=Math.atan2(l-a,o-r);for(let d=0;d<h;d++){let f=d/h,p=it(r,o,f),x=it(a,l,f);for(let m of[-1,1]){let g=u+m*(.75+e()*.5),y=c*(.6+e()*.6)*(1-f*.5),M=30+e()*34;t.strokeStyle=`rgb(${M*.62},${M*1.12},${M*.78})`,t.lineWidth=2.1,t.beginPath(),t.moveTo(p,x),t.lineTo(p+Math.cos(g)*y,x+Math.sin(g)*y),t.stroke()}}},s=[];for(let r=0;r<9;r++)for(let a of[-1,1]){let o=236-r*23,l=(1-Math.pow(Math.abs(r-3)/7.5,1.6))*104+12;s.push([128,o,128+a*l,o-34-e()*16])}t.globalAlpha=.9,t.fillStyle="#17261c",t.beginPath(),t.moveTo(128,8),s.forEach(r=>r[2]>128&&0);for(let r of s.filter(a=>a[2]>128).reverse())t.lineTo(r[2]-12,r[3]+10);t.lineTo(128,250);for(let r of s.filter(a=>a[2]<128))t.lineTo(r[2]+12,r[3]+10);t.fill(),t.globalAlpha=1,s.forEach(r=>n(...r,24)),n(128,256,128,14,20),s.push([128,236,128,24]);for(let r of s)for(let a=0;a<13;a++){let o=.12+e()*.84,l=it(r[0],r[2],o),c=it(r[1],r[3],o),h=205+e()*50;t.fillStyle=`rgba(${h*.93},${h*.97},${h},.92)`,t.beginPath(),t.ellipse(l+(e()-.5)*22,c+(e()-.5)*22,2+e()*6,2+e()*4,e()*3,0,7),t.fill()}return xM(i)}function yM(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Math.hypot(s-31.5,n-31.5)/32,a=Xe.fbm(s/14,n/14,4),o=V(de(1,.15,r+a*.45)),l=(n*64+s)*4;t[l]=t[l+1]=t[l+2]=255,t[l+3]=o*255}let e=$r(t,64,64);return e.wrapS=e.wrapT=Gn,e}function MM(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Math.max(Math.abs(s-31.5),Math.abs(n-31.5))/32,a=Math.hypot(s-31.5,n-31.5)/32,o=(n*64+s)*4,l=1-.72*de(1,.45,r*.5+a*.5);t[o]=l*250,t[o+1]=l*252,t[o+2]=255*Math.min(1,l*1.03),t[o+3]=255,l>.985&&(t[o]=t[o+1]=t[o+2]=255)}let e=$r(t,64,64);return e.wrapS=e.wrapT=Gn,e}var sr=[[-364,-12,40],[-40,312,40],[890,-560,48],[-740,-790,44],[705,945,38]],yi={x:3e3,z:3e3,px:14,pz:-8,r:14};sr.push([yi.x+yi.px,yi.z+yi.pz,yi.r]);function $n(i,t){let e=-1e3;for(let[n,s,r]of sr){let a=i-n,o=t-s;if(a*a+o*o>6400)continue;let l=Math.atan2(o,a);e=Math.max(e,r*(.86+.1*Math.sin(l*3+n)+.05*Math.sin(l*7+s)+.02*Math.sin(l*17+n))-Math.hypot(a,o))}return e}var ir=i=>i.toFixed(1),ja=`float poolD( vec2 p ){ float b = -1e3; vec2 d; float a, l;
${sr.map(([i,t,e])=>`d = p - vec2( ${ir(i)}, ${ir(t)} ); l = length( d ); if( l < 80. ){ a = atan( d.y, d.x ); b = max( b, ${ir(e)} * ( .86 + .1 * sin( a * 3. + ${ir(i)} ) + .05 * sin( a * 7. + ${ir(t)} ) + .02 * sin( a * 17. + ${ir(i)} ) ) - l ); }`).join(`
`)}
return b; }`,nr=60,Ol=8,Hl=class{constructor(t,e,n){this.r=t,this.U=e,this.n=n,this.on=!0,this.live=!1,this.acc=0,this.queue=[],this.org=new gt(1e6,0);let s=()=>new nn(n,n,{type:We,format:xn,depthBuffer:!1,magFilter:Ge,minFilter:Ge});this.a=s(),this.b=s(),this.drops=Array.from({length:Ol},()=>new Se),this.mat=new $e({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},off:{value:new gt},org:{value:this.org},px:{value:1/n},wipe:{value:1},drop:{value:this.drops}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 off, org; uniform float px, wipe; uniform vec4 drop[ ${Ol} ]; ${ja}
        vec2 W( vec2 v ){ return org + ( v - .5 ) * ${ir(nr)}; }
        float N( vec2 e, float h ){ return poolD( W( u + e ) ) > 0. ? textureLod( t, u + off + e, 0. ).r : h; }
        void main(){ vec2 p = W( u ), q = u + off; vec2 c = textureLod( t, q, 0. ).rg;
          if( wipe > .5 || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. ) c = vec2( 0. );
          if( poolD( p ) < -.4 ){ gl_FragColor = vec4( 0. ); return; }
          float lap = N( vec2( px, 0. ), c.r ) + N( vec2( -px, 0. ), c.r ) + N( vec2( 0., px ), c.r ) + N( vec2( 0., -px ), c.r ) - 4. * c.r;
          float h = c.r + ( c.r - c.g ) * .992 + lap * .22; h *= .998;
          for( int i = 0; i < ${Ol}; i ++ ){ vec2 d = ( p - drop[ i ].xy ) / drop[ i ].z; float k = dot( d, d ); h += drop[ i ].w * ( 1. - k ) * exp( - k ); }
          vec2 e = min( u, 1. - u ); h *= smoothstep( 0., .06, min( e.x, e.y ) );
          gl_FragColor = vec4( clamp( h, -.6, .6 ), c.r, 0., 1. ); }`}),this.q=new Xt(new Pe(2,2),this.mat),this.q.frustumCulled=!1,this.cam=new Ri}drop(t,e,n,s){this.live&&this.queue.length<Ol&&this.queue.push([t,e,n,s])}update(t,e,n){let s=this.U;if(!sr.some(([d,f,p])=>Math.hypot(d-t,f-e)<p+nr*.6)||!this.on){this.live=!1,this.queue.length=0,s.uRip.value.w=0;return}let a=nr/this.n,o=Math.round(t/a)*a,l=Math.round(e/a)*a,c=this.mat.uniforms;c.wipe.value=!this.live||Math.hypot(o-this.org.x,l-this.org.y)>nr?1:0,this.live=!0,this.acc=Math.min(this.acc+n,.05);let h=this.r.getRenderTarget(),u=!0;for(;this.acc>=1/60;)this.acc-=1/60,c.off.value.set(u?(o-this.org.x)/nr:0,u?(l-this.org.y)/nr:0),u&&this.org.set(o,l),this.drops.forEach((d,f)=>{let p=this.queue[f];p?d.set(p[0],p[1],p[2],p[3]):d.set(0,0,1,0)}),c.t.value=this.a.texture,this.r.setRenderTarget(this.b),this.r.render(this.q,this.cam),[this.a,this.b]=[this.b,this.a],u=!1,c.wipe.value=0;u||(this.queue.length=0),this.r.setRenderTarget(h),s.tRip.value=this.a.texture,s.uRip.value.set(this.org.x,this.org.y,nr,1)}},Vl=class{constructor(t,e,n){let s=[],r=[],o=(u,d)=>{for(let f=0;f<11;f++){let p=f/11*6.2832,x=d*(.78+.22*Math.sin(f*2.4)+.1*Math.sin(f*5.1));s.push(Math.cos(p)*x,u,Math.sin(p)*x)}};o(.1,.96),o(.05,1),o(-.2,.9),s.push(0,.11,0);for(let u=0;u<11;u++){let d=(u+1)%11;r.push(11*3,d,u);for(let f of[0,11])r.push(f+u,f+d,f+11+u,f+d,f+11+d,f+11+u)}let l=new se;l.setAttribute("position",new $t(s,3)),l.setIndex(r),l=l.toNonIndexed(),l.computeVertexNormals();let c=new Float32Array(l.attributes.position.count*3),h=l.attributes.position;for(let u=0;u<h.count;u++)c.set(h.getY(u)>.04?[.84,.9,.95]:[.3,.56,.64],u*3);l.setAttribute("color",new ee(c,3)),this.f=[];for(let[u,d,f]of sr.slice(0,5))for(let p=0;p<16;p++){let x=n()*6.283,m=f*(.35+.42*n()),g=.5+n()*n()*1.9;this.f.push({x:u+Math.cos(x)*m,z:d+Math.sin(x)*m,s:g,vx:0,vz:0,a:n()*6.283,w:0})}this.m=new _e(l,e,this.f.length),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,t.add(this.m),this.M=new Gt,this.q=new Me,this.e=new Ye,this.p=new D,this.s=new D,this.first=!0}update(t,e,n,s){let r=this.first,a=Math.sin(t.yaw),o=Math.cos(t.yaw);this.f.forEach((l,c)=>{let h=Math.hypot(l.x-t.x,l.z-t.z);if(!this.first&&h>320)return;if(r=!0,h<8)for(let p of[1.5,0,-1.5]){let x=l.x-t.x-a*p,m=l.z-t.z-o*p,g=Math.hypot(x,m)||.01,y=l.s*.9+1.05;if(g<y){let M=x/g,_=m/g;l.x+=M*(y-g),l.z+=_*(y-g);let E=Math.max(0,(t.vx-l.vx)*M+(t.vz-l.vz)*_);l.vx+=M*E*.8,l.vz+=_*E*.8,l.w+=(M*o-_*a)*E*.12}}let u=$n(l.x,l.z)-l.s;if(u<0){let x=$n(l.x+.5,l.z)-$n(l.x-.5,l.z),m=$n(l.x,l.z+.5)-$n(l.x,l.z-.5),g=Math.hypot(x,m)||1;l.x+=x/g*Math.min(.5,-u),l.z+=m/g*Math.min(.5,-u);let y=(l.vx*x+l.vz*m)/g;y<0&&(l.vx-=1.3*y*x/g,l.vz-=1.3*y*m/g)}let d=Math.exp(-.9*n);l.vx*=d,l.vz*=d,l.w=V(l.w*d,-2,2),l.x+=l.vx*n,l.z+=l.vz*n,l.a+=(l.w+.02*Math.sin(c))*n;let f=Math.hypot(l.vx,l.vz);f>.8&&Math.random()<.3&&s.drop(l.x,l.z,l.s,-.006*Math.min(4,f)),this.M.compose(this.p.set(l.x,Math.sin(e*1.3+c)*.02,l.z),this.q.setFromEuler(this.e.set(Math.sin(e*1.1+c*2)*.03,l.a,Math.cos(e*.9+c)*.03)),this.s.set(l.s,.7+l.s*.3,l.s)),this.m.setMatrixAt(c,this.M)}),r&&(this.m.instanceMatrix.needsUpdate=!0),this.first=!1}};var Hi=4096,He=4,oe=Hi/He+1,Dt=Hi/2,_M=6.4,Ls=new Is(20261),si={d:0,h:0,road:-1},Zr={d:0,h:0},Lt={gx:-368,gz:-672,pitch:86,nx:6,nz:4,street:8,h:16};Object.assign(Lt,{x0:Lt.gx-11,x1:Lt.gx+527,z0:Lt.gz-11,z1:Lt.gz+355,park:{x:Lt.gx+3.5*86,z:Lt.gz+1.5*86}});var ri=(i,t)=>Math.hypot(Math.max(Lt.x0-i,i-Lt.x1,0),Math.max(Lt.z0-t,t-Lt.z1,0)),Ip=[[-350,250,430],[820,-620,300],[-900,-780,260],[700,850,240]];function bM(i,t){let e=Math.hypot(i,t)/Dt+Ls.n(i/600+7,t/600)*.07,n=20+34*Ls.fbm(i/800,t/800,4)+10*Ls.fbm(i/190+5,t/190,4);n+=de(.05,.5,Ls.n(i/900+31,t/900+8))*Ls.ridged(i/420,t/420,5)*85,n+=de(.7,1,e)*(60+360*Ls.ridged(i/640+3,t/640,6)),n=n>9?n:3+6*Math.exp((n-9)/6);let s=Ls.fbm(i/170,t/170+40,4)*.42;for(let a of Ip){let o=Math.hypot(i-a[0],t-a[1])/a[2]+s;o<1.7&&(n=it(-8,n,de(.72,1.6,o)))}let r=ri(i,t);return r<95&&(n=it(Lt.h-.3,n,de(6,95,r))),n}var Ds=class{constructor(t,e){this.n=t.length/2,this.closed=e,this.p=t;let n=this.n;this.yaw=new Float32Array(n),this.curv=new Float32Array(n);let s=0;for(let r=0;r<(e?n:n-1);r++)s+=this.d(r,r+1);this.step=s/(e?n:n-1),this.len=s;for(let r=0;r<n;r++){let a=this.i(r-1),o=this.i(r+1);this.yaw[r]=Math.atan2(t[o*2]-t[a*2],t[o*2+1]-t[a*2+1])}for(let r=0;r<n;r++){let a=this.yaw[this.i(r+3)]-this.yaw[this.i(r-3)];a=Math.atan2(Math.sin(a),Math.cos(a)),this.curv[r]=a/(6*this.step)}}i(t){return this.closed?(t%this.n+this.n)%this.n:V(t,0,this.n-1)}d(t,e){return t=this.i(t),e=this.i(e),Math.hypot(this.p[t*2]-this.p[e*2],this.p[t*2+1]-this.p[e*2+1])}speeds(t,e,n){let s=new Float32Array(this.n);for(let r=0;r<this.n;r++)s[r]=Math.min(n,Math.sqrt(t/Math.max(1e-4,Math.abs(this.curv[r]))));for(let r=0;r<2;r++)for(let a=this.n-1;a>=0;a--){let o=this.i(a+1);s[a]=Math.min(s[a],Math.sqrt(s[o]*s[o]+2*e*this.step))}return s}at(t,e){let n=t/this.step,s=Math.floor(n),r=n-s,a=this.i(s),o=this.i(s+1);e.x=it(this.p[a*2],this.p[o*2],r),e.z=it(this.p[a*2+1],this.p[o*2+1],r);let l=this.yaw[o]-this.yaw[a];return l=Math.atan2(Math.sin(l),Math.cos(l)),e.yaw=this.yaw[a]+l*r,e.i=a,e.curv=this.curv[a],e}};function Cp(i,t){let e=new rs(i.map(a=>new D(a[0],0,a[1])),t,"centripetal");e.arcLengthDivisions=1500;let n=Math.round(e.getLength()/4),s=e.getSpacedPoints(n),r=[];for(let a=0;a<(t?n:n+1);a++)r.push(s[a].x,s[a].z);return r}function Qu(i,t,e){let n=Float32Array.from(i),s=n.length/2;for(;e--;){let r=n.slice();for(let a=0;a<s;a++){if(!t&&(a<1||a>s-2))continue;let o=(a-1+s)%s*2,l=(a+1)%s*2;r[a*2]=n[a*2]*.5+(n[o]+n[l])*.25,r[a*2+1]=n[a*2+1]*.5+(n[o+1]+n[l+1])*.25}n=r}return n}var wM=[[1300,0],[1230,-430],[1240,-800],[980,-1080],[560,-1050],[300,-760],[-80,-820],[-430,-1120],[-880,-1200],[-1270,-980],[-1240,-560],[-920,-330],[-1060,60],[-1240,480],[-1010,900],[-520,1010],[-60,900],[220,1140],[640,1240],[1060,1120],[1130,760],[900,480],[1040,260]],EM=[[300,-760],[240,-420],[330,-80],[260,300],[120,600],[-60,900]],SM=[[330,-80],[620,-150],[860,60],[1040,260]],TM=[[-80,-820],[-112,-765],[-110,-700],[-110,-676]],AM=[[240,-420],[198,-411],[168,-414],[152,-414]],RM=[[0,0],[3,0],[3,1],[5,1],[5,3],[2,3],[2,4],[0,4]],CM=[[-560,330],[-590,160],[-480,70],[-350,130],[-230,40],[-120,130],[-150,290],[-270,330],[-300,450],[-440,470]];function IM(i){let t=[];return i.forEach((e,n)=>{let s=i[(n+1)%i.length],r=l=>Lt.gx+l*86,a=l=>Lt.gz+l*86,o=Math.round((Math.abs(e[0]-s[0])+Math.abs(e[1]-s[1]))*86/4);for(let l=0;l<o;l++)t.push(it(r(e[0]),r(s[0]),l/o),it(a(e[1]),a(s[1]),l/o))}),t}var Gl=class{constructor(){let t=this.H=new Float32Array(oe*oe);for(let e=0;e<oe;e++)for(let n=0;n<oe;n++)t[e*oe+n]=bM(n*He-Dt,e*He-Dt);this.roads=[],this.segs=[],this.hash=new Map,this.addRoad(wM,!0),this.addRoad(EM,!1),this.addRoad(SM,!1),this.addRoad(TM,!1),this.addRoad(AM,!1),this.carve(),this.makePaths(),this.features(),this.dressing(),this.buildCity()}raw(t,e){let n=V((t+Dt)/He,0,oe-1.001),s=V((e+Dt)/He,0,oe-1.001),r=n|0,a=s|0,o=n-r,l=s-a,c=this.H,h=a*oe+r;return o+l<1?c[h]+(c[h+1]-c[h])*o+(c[h+oe]-c[h])*l:c[h+oe+1]+(c[h+oe]-c[h+oe+1])*(1-o)+(c[h+1]-c[h+oe+1])*(1-l)}addRoad(t,e){let n=Cp(t,e),s=n.length/2,r=new Float32Array(s);for(let c=0;c<s;c++)r[c]=Math.max(2.2,this.raw(n[c*2],n[c*2+1]));let a=c=>e?(c+s)%s:V(c,0,s-1);for(let c=0;c<7;c++){let h=new Float32Array(s);for(let u=0;u<s;u++){let d=0;for(let f=-15;f<=15;f++)d+=r[a(u+f)];h[u]=d/31}r=h}if(!e){let c=(x,m)=>ri(x,m)<1?{h:Lt.h}:this.roadAt(x,m),h=c(n[0],n[1]),u=c(n[s*2-2],n[s*2-1]),d=Math.min(45,s/2),f=h?h.h-r[0]:0,p=u?u.h-r[s-1]:0;for(let x=0;x<s;x++){r[x]+=f*de(d,0,x)+p*de(d,0,s-1-x);let m=this.roadAt(n[x*2],n[x*2+1]);m&&(x<60||x>s-60)&&(r[x]=it(m.h,r[x],de(6,20,m.d)))}}let o=this.roads.length,l=[];this.roads.push({a:n,h:r,n:s,closed:e});for(let c=0;c<(e?s:s-1);c++){let h=(c+1)%s;l.push([n[c*2],n[c*2+1],r[c],n[h*2],n[h*2+1],r[h],o,c])}for(let c of l){let h=this.segs.push(c)-1;for(let u=Math.floor((Math.min(c[0],c[3])-22)/32);u<=Math.floor((Math.max(c[0],c[3])+22)/32);u++)for(let d=Math.floor((Math.min(c[1],c[4])-22)/32);d<=Math.floor((Math.max(c[1],c[4])+22)/32);d++){let f=u*4096+d,p=this.hash.get(f);p||this.hash.set(f,p=[]),p.push(h)}}}roadAt(t,e){let n=this.hash.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!n)return null;let s=484,r=null,a=0,o=0,l=0;for(let c of n){let h=this.segs[c],u=h[3]-h[0],d=h[4]-h[1],f=V(((t-h[0])*u+(e-h[1])*d)/(u*u+d*d)),p=t-h[0]-u*f,x=e-h[1]-d*f,m=p*p+x*x;m<s&&(s=m,r=h,a=f,o=t-p,l=e-x)}return r?{d:Math.sqrt(s),h:it(r[2],r[5],a),road:r[6],k:r[7],x:o,z:l}:null}roads2(t,e){si.d=Zr.d=1e9,si.road=-1;let n=this.hash.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!n)return!1;let s=484,r=484,a=0,o=0,l=-1;for(let c=0;c<n.length;c++){let h=this.segs[n[c]],u=h[3]-h[0],d=h[4]-h[1],f=V(((t-h[0])*u+(e-h[1])*d)/(u*u+d*d)),p=t-h[0]-u*f,x=e-h[1]-d*f,m=p*p+x*x;if(m>=r&&m>=s)continue;let g=h[2]+(h[5]-h[2])*f;h[6]===l?m<s&&(s=m,a=g):m<s?(r=s,o=a,s=m,a=g,l=h[6]):m<r&&(r=m,o=g)}return l<0?!1:(si.d=Math.sqrt(s),si.h=a,si.road=l,r<484&&(Zr.d=Math.sqrt(r),Zr.h=o),!0)}carve(){let t=this.roadD=new Float32Array(oe*oe).fill(999),e=new Float32Array(oe*oe),n=50;for(let r of this.segs){let a=Math.max(0,Math.floor((Math.min(r[0],r[3])-n+Dt)/He)),o=Math.min(oe-1,Math.ceil((Math.max(r[0],r[3])+n+Dt)/He)),l=Math.max(0,Math.floor((Math.min(r[1],r[4])-n+Dt)/He)),c=Math.min(oe-1,Math.ceil((Math.max(r[1],r[4])+n+Dt)/He)),h=r[3]-r[0],u=r[4]-r[1],d=1/(h*h+u*u);for(let f=l;f<=c;f++)for(let p=a;p<=o;p++){let x=p*He-Dt-r[0],m=f*He-Dt-r[1],g=V((x*h+m*u)*d),y=Math.hypot(x-h*g,m-u*g),M=f*oe+p;y<t[M]&&(t[M]=y,e[M]=it(r[2],r[5],g))}}let s=this.H;for(let r=0;r<s.length;r++)t[r]<50&&ri(r%oe*He-Dt,(r/oe|0)*He-Dt)>2&&(s[r]=it(e[r]-.2,s[r],de(13,48,t[r])))}makePaths(){let t=this.roads[0].a,e=this.roads[1].a,s=((r,a,o)=>{let l=1e9,c=0;for(let h=0;h<r.length/2;h++){let u=Math.hypot(r[h*2]-a,r[h*2+1]-o);u<l&&(l=u,c=h)}return c})(t,-60,900);this.paths={loop:new Ds(Float32Array.from(t),!0),forest:new Ds(Qu([...e,...t.slice((s+1)*2)],!1,14),!1),ice:new Ds(Qu(Cp(CM,!0),!0,4),!0),link:new Ds(Float32Array.from(this.roads[2].a),!1),city:new Ds(Qu(IM(RM),!0,9),!0)}}features(){let t=this.paths.loop,e=34,n=1e9,s=0;for(let r=120;r<t.n-160;r+=3){let a=0;for(let o=0;o<=e;o++)a+=Math.abs(t.curv[r+o]);a<n&&!this.segs.some(o=>o[6]&&[0,e/2,e].some(l=>Math.hypot(o[0]-t.p[(r+l)*2],o[1]-t.p[(r+l)*2+1])<110))&&(n=a,s=r)}this.tunnel={a:s,b:s+e},this.ramps=[[-390,235,.6],[-210,195,-2.4],[820,-620,0],[700,850,1.2],[-900,-780,-.8]].map(([r,a,o])=>({x:r,z:a,yaw:o,y:Math.max(0,this.raw(r,a)),w:7,L:15,h:2.3,type:14,s:Math.sin(o),c:Math.cos(o)}))}dressing(){let t={},e=this.paths.link,n=(o,l)=>{let c=this.roadAt(o,l);return c?c.d:99};this.pylons=[];for(let o=60;o<e.len-40;o+=82){e.at(o,t);for(let l of[27,-27]){let c=t.x+Math.cos(t.yaw)*l,h=t.z-Math.sin(t.yaw)*l,u=this.raw(c,h);if(u>.6&&ri(c,h)>25&&n(c,h)>14){this.pylons.push({x:c,z:h,y:u-.4,yaw:t.yaw});break}}}this.turbines=[[-1300,-1500],[-1420,-820],[-900,-1580],[1540,860],[1660,900],[1100,1460]].map(([o,l])=>({x:o,z:l,y:this.raw(o,l)-1,yaw:.7})),this.signs=[];let s=this.paths.loop;for(let o=0;o<s.n;o+=3){let l=s.curv[o];if(Math.abs(l)<.0075)continue;let c=l>0?-1:1,h=s.p[o*2]+Math.cos(s.yaw[o])*10.4*c,u=s.p[o*2+1]-Math.sin(s.yaw[o])*10.4*c;n(h,u)>9&&this.signs.push({x:h,z:u,y:this.raw(h,u),yaw:s.yaw[o]+Math.PI-c*.5})}this.guard(),this.parked=[];let r=tn(51),a=this.paths.city;for(let o=0;o<=Lt.nx;o++)for(let l=0;l<Lt.nz;l++)for(let c=0;c<3;c++){if(r()<.45)continue;let h=Lt.gx+o*86+(c%2?6.7:-6.7),u=Lt.gz+l*86+26+c*16,d=1e9;for(let f=0;f<a.n;f++)d=Math.min(d,Math.hypot(a.p[f*2]-h,a.p[f*2+1]-u));d>9&&this.parked.push({x:h,z:u,yaw:c%2?0:Math.PI})}}guard(){this.rails=[];let t={};for(let e of this.roads.slice(0,3)){let n=new Ds(Float32Array.from(e.a),e.closed),s=n.n,r=new Int8Array(s),a=u=>{let d=0;for(let f=-2;f<=2;f++)d+=n.curv[n.i(u+f)]/5;return d};for(let u=0;u<s;u++){let d=a(u);if(Math.abs(d)>.0062)for(let f=-5;f<=5;f++){let p=e.closed?n.i(u+f):u+f;p>=0&&p<s&&!r[p]&&(r[p]=d>0?-1:1)}}let o=(u,d)=>{let f=n.i(u),p=r[f];return[n.p[f*2]+Math.cos(n.yaw[f])*d*p,n.p[f*2+1]-Math.sin(n.yaw[f])*d*p]},l=this.tunnel;for(let u=0;u<s;u++)if(r[u]){let[d,f]=o(u,7.7),p=this.roadAt(d,f);(ri(d,f)<16||!p||p.d<7.2||e===this.roads[0]&&u>l.a-4&&u<l.b+4||this.raw(d,f)<.6||this.ramps.some(x=>Math.hypot(x.x-d,x.z-f)<14))&&(r[u]=0)}let c=(u,d)=>{let f=1e9;for(let p=0;p<s;p++)f=Math.min(f,Math.hypot(n.p[p*2]-u,n.p[p*2+1]-d));return f};for(let u in this.paths){let d=this.paths[u];for(let f=0;f<s;f++)if(r[f]){let[p,x]=o(f,8.5);for(let m=0;m<d.n;m++)if(Math.hypot(d.p[m*2]-p,d.p[m*2+1]-x)<11&&c(d.p[m*2],d.p[m*2+1])>2.5){r[f]=0;break}}}let h=0;if(e.closed)for(;r[h];)h++;for(let u=h+s;h<u;){let d=r[n.i(h)];if(!d||!e.closed&&h>=s){h++;continue}let f=h;for(;f<u&&(e.closed||f<s)&&r[n.i(f)]===d;)f++;if(f-h>=7){let p=[];for(let m=h;m<f;m++){let g=Math.min(m-h,f-1-m),[y,M]=o(m,7.7+([1.7,.8,.25][g]||0)),_=this.roadAt(y,M);p.push([y,Math.max(this.ground(y,M,t).h,_.h-.12),M])}let x={J:p,L:[],bent:!1};for(let m=0;m+1<p.length;m++){let g=p[m],y=p[m+1],M=y[0]-g[0],_=y[2]-g[2],E=Math.hypot(M,_),S=n.i(h+m),T=(n.p[S*2]-g[0])*-_+(n.p[S*2+1]-g[2])*M>0?1:-1;x.L.push({type:10,x:(g[0]+y[0])/2,z:(g[2]+y[2])/2,y:(g[1]+y[1])/2,nx:-_/E*T,nz:M/E*T,h:E/2+.05,r:E/2,t:.08,out:0,give:13e4,max:.9,tall:1,bent:!1})}this.rails.push(x)}h=f}}}buildCity(){let t=tn(33),e=this.boxes=[],n=Lt,s=(r,a,o,l,c,h,u,d=!0)=>e.push({x0:r,z0:a,x1:r+o,z1:a+l,y:c,h,seed:u,solid:d,type:8,x:r+o/2,z:a+l/2,hl:l/2,hw:o/2,tall:h});for(let r=0;r<n.nz;r++)for(let a=0;a<n.nx;a++){if(a===3&&r===1)continue;let o=n.gx+a*86+12,l=n.gz+r*86+12,c=1-Math.hypot(a-2.6,r-1.5)/3.6;if(t()<.18+c*.35){let u=t()*9;s(o,l,62,62,n.h,8.5+t()*4,u);let d=26+t()*10,f=30+c*48+t()*16,p=o+8+t()*18,x=l+8+t()*18;s(p,x,d,d,n.h+8,f,u+1,!1),s(p+4,x+4,d-8,d-8,n.h+8+f,5+t()*9,u+1,!1),s(p+d/2-1.5,x+d/2-1.5,3,3,n.h+12+f,9,2,!1)}else{let u=t()<.5?2:3,d=t()<.6?2:3,f=62/u,p=62/d;for(let x=0;x<u;x++)for(let m=0;m<d;m++){if(u*d>6&&x===1&&m===1)continue;let g=t()<.4?.02:2+t()*3,y=8+t()*13+c*20*t(),M=o+x*f+g/2,_=l+m*p+g/2,E=t()*9;s(M,_,f-g,p-g,n.h,y,E),s(M+2+t()*(f-11),_+2+t()*(p-11),3+t()*3,3+t()*3,n.h+y,1.6+t()*2,E,!1),t()<.35&&y>16&&s(M+3,_+3,f-g-6,p-g-6,n.h+y,4+t()*8,E,!1)}}}this.lamps=[];for(let r=0;r<=n.nx;r++)for(let a=0;a<n.nz;a++)for(let o=0;o<3;o++){let l=(o+r)%2?1:-1;this.lamps.push({x:n.gx+r*86+l*9.2,z:n.gz+a*86+18+o*25,rot:-l*Math.PI/2})}for(let r=0;r<=n.nz;r++)for(let a=0;a<n.nx;a++)for(let o=0;o<3;o++){let l=(o+r)%2?1:-1;this.lamps.push({x:n.gx+a*86+18+o*25,z:n.gz+r*86+l*9.2,rot:l>0?Math.PI:0})}}inBuilding(t,e,n){if(ri(t,e)>5)return!1;for(let s of this.boxes)if(s.solid&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;return!1}ground(t,e,n){let s=this.raw(t,e),r=1,a=this.roads2(t,e),o=si.h;if(a&&Zr.d<8.4){let c=(8.4-si.d)**2,h=(8.4-Zr.d)**2;o=(si.h*c+Zr.h*h)/(c+h+1e-9)}if(s<0){s=0,r=2;let c=$n(t,e);c>0&&(s=-.27*de(0,3,c),c>.7&&(r=3))}a&&si.d<8.4&&(s=it(o,s,de(_M+.2,8.4,si.d)),si.d<6?r=0:r===2&&(r=1));let l=ri(t,e);l<4&&(s=it(Lt.h,s,de(.5,4,l)),l<1&&(r=0));for(let c of this.ramps){let h=t-c.x,u=e-c.z;if(h*h+u*u>90)continue;let d=Math.sin(c.yaw),f=Math.cos(c.yaw),p=h*d+u*f,x=h*f-u*d;Math.abs(x)<c.w/2&&Math.abs(p)<c.L/2&&(s=Math.max(s,c.y+(p+c.L/2)/c.L*c.h),r=0)}return n.h=s,n.surf=r,n.rd=a?si.d:99,n}slope(t,e){return Math.hypot(this.raw(t+3,e)-this.raw(t-3,e),this.raw(t,e+3)-this.raw(t,e-3))/6}forestAt(t,e){return de(-.16,.14,Ls.fbm(t/330+11,e/330,4))}scatter(){let t=tn(9),e=this.cabins=[],n=Hi/64,s=this.buckets=Array.from({length:n*n},()=>[]);for(let f=0;f<9e3&&e.length<16;f++){let p=Ip[f%4],x=t()*6.283,m=p[2]*(.75+t()*.7),g=p[0]+Math.cos(x)*m,y=p[1]+Math.sin(x)*m,M=this.raw(g,y),_=this.roadD[Math.round((y+Dt)/4)*oe+Math.round((g+Dt)/4)];M<1.6||M>8||this.slope(g,y)>.2||_<24||e.some(E=>Math.hypot(E.x-g,E.z-y)<90)||e.push({x:g,z:y,y:M,rot:Math.atan2(p[0]-g,p[1]-y),s:.9+t()*.3})}let r=[],a=8.6,o=this.dens=new Uint8Array(oe*oe);for(let f=-Dt+20;f<Dt-20;f+=a)for(let p=-Dt+20;p<Dt-20;p+=a){let x=p+(t()-.5)*a*.95,m=f+(t()-.5)*a*.95,g=t(),y=t(),M=t(),_=Math.round((m+Dt)/4)*oe+Math.round((x+Dt)/4),E=this.raw(x,m);if(ri(x,m)<9||this.pylons.some(R=>Math.abs(R.x-x)<7&&Math.abs(R.z-m)<7)||this.turbines.some(R=>Math.abs(R.x-x)<9&&Math.abs(R.z-m)<9)||this.roadD[_]<10.5||E<.7||E>210)continue;let S=this.forestAt(x,m),T=this.slope(x,m),A=-1;if(T<.75&&g<.03+S*.8*de(210,120,E)?A=E<12&&y<.3?1:0:g>.985-T*.02&&(A=2),A<0||e.some(R=>Math.abs(R.x-x)<11&&Math.abs(R.z-m)<11))continue;let w=A===2?.5+y*y*2:.72+M*.85,b=V(Math.floor((x+Dt)/64),0,n-1)+V(Math.floor((m+Dt)/64),0,n-1)*n;if(s[b].push(r.length),r.push({x,z:m,y:E-(A===2?.25*w:.15),s:w,rot:y*6.283,type:A,r:A===2?w*.85:.32*w,q:M}),A<2)for(let R=-1;R<=1;R++)for(let L=-1;L<=1;L++){let k=_+R*oe+L;o[k]=Math.min(255,o[k]+(L||R?22:60))}}for(let f of e){let p=Math.floor((f.x+Dt)/64)+Math.floor((f.z+Dt)/64)*n;s[p].push(r.length),r.push({x:f.x,z:f.z,y:f.y,s:1,rot:0,type:9,r:4.4,q:0})}let l=(f,p,x,m,g)=>{s[Math.floor((f+Dt)/64)+Math.floor((p+Dt)/64)*n].push(r.length),r.push({x:f,z:p,y:Lt.h,s:x,rot:f,type:m,r:g,q:.2})};this.lamps.forEach((f,p)=>{l(f.x,f.z,1,9,.14),r[r.length-1].lamp=p});for(let f=0;f<18;f++){let p=f/18*6.283,x=27/Math.max(Math.abs(Math.cos(p)),Math.abs(Math.sin(p)));l(Lt.park.x+Math.cos(p)*x,Lt.park.z+Math.sin(p)*x,.55+f%3*.1,0,.3)}for(let f of[-7.7,7.7])for(let p of[-2.2,2.2])l(Lt.park.x+f,Lt.park.z+p,1,9,.5);let c=(f,p,x,m)=>{s[Math.floor((f+Dt)/64)+Math.floor((p+Dt)/64)*n].push(r.length),r.push({x:f,z:p,y:x,s:1,rot:0,type:9,r:m,q:0})};for(let f of this.pylons)c(f.x,f.z,f.y,1.6);for(let f of this.turbines)c(f.x,f.z,f.y,2);this.signs.forEach((f,p)=>{c(f.x,f.z,f.y,.3),r[r.length-1].sign=p}),this.slabs=this.parked.map((f,p)=>new Ul(f.x,f.z,Lt.h,f.yaw,1450,4.3,1.8,1.2,p));let h=f=>{s[Math.floor((f.x+Dt)/64)+Math.floor((f.z+Dt)/64)*n].push(r.length),r.push(f)};for(let f of this.rails){f.L.forEach(h);for(let p of[f.J[0],f.J[f.J.length-1]])c(p[0],p[2],p[1],.12)}{let f=this.tunnel,p=this.roads[0].a,x=this.roads[0].h;for(let m=f.a;m<f.b;m++){let g=p[m*2],y=p[m*2+1],M=p[m*2+2]-g,_=p[m*2+3]-y,E=Math.hypot(M,_),S=_/E,T=-M/E;for(let A of[-1,1])if(h({type:10,x:g+M/2+S*8.65*A,z:y+_/2+T*8.65*A,y:x[m],nx:-S*A,nz:-T*A,h:E/2+.25,r:E/2,t:.75,out:0,tall:6}),m===f.a||m===f.b-1){let w=m===f.a?0:1;c(g+M*w+S*8.65*A,y+_*w+T*8.65*A,x[m],.75)}}}this.jetties=[],this.huts=[];let u=this.paths.ice,d=(f,p)=>{if(this.raw(f,p)>-.5||$n(f,p)>-9||this.ramps.some(x=>Math.hypot(x.x-f,x.z-p)<30)||Math.hypot(f+420,p-300)<25)return!1;for(let x=0;x<u.n;x++)if(Math.hypot(u.p[x*2]-f,u.p[x*2+1]-p)<18)return!1;return!0};for(let f of e){let p=Math.sin(f.rot),x=Math.cos(f.rot),m=6;for(;m<110&&this.raw(f.x+p*m,f.z+x*m)>0;)m+=1;if(!(m>105)){if(this.jetties.length<10&&d(f.x+p*(m+12),f.z+x*(m+12))){let g=f.x+p*(m-2),y=f.z+x*(m-2);this.jetties.push({x:g,z:y,yaw:f.rot});for(let M=1;M<14;M+=1.6)c(g+p*M,y+x*M,0,.95)}for(let g of[36,58]){let y=f.rot+(g>40?.35:-.4),M=f.x+Math.sin(y)*(m+g),_=f.z+Math.cos(y)*(m+g);d(M,_)&&(this.huts.push({x:M,z:_,yaw:y+2.6}),c(M,_,0,1.5))}}}this.trees=r,this.BN=n,this.rev=0,this.solid=this.boxes.filter(f=>f.solid)}near(t,e,n,s){let r=0;if(ri(t,e)<n)for(let d of this.solid)Math.abs(t-d.x)<d.hw+n&&Math.abs(e-d.z)<d.hl+n&&(s[r++]=d);for(let d of this.slabs)Math.abs(t-d.x)<n+3&&Math.abs(e-d.z)<n+3&&(s[r++]=d);for(let d of this.ramps)Math.abs(t-d.x)<n+9&&Math.abs(e-d.z)<n+9&&(s[r++]=d);if(this.extra)for(let d of this.extra)Math.abs(t-d.x)<n&&Math.abs(e-d.z)<n&&(s[r++]=d);let a=this.BN,o=n+5,l=Math.max(0,Math.floor((t+Dt-o)/64)),c=Math.min(a-1,Math.floor((t+Dt+o)/64)),h=Math.max(0,Math.floor((e+Dt-o)/64)),u=Math.min(a-1,Math.floor((e+Dt+o)/64));for(let d=h;d<=u;d++)for(let f=l;f<=c;f++)for(let p of this.buckets[d*a+f]){let x=this.trees[p],m=n+x.r,g=t-x.x,y=e-x.z;g*g+y*y<m*m&&(s[r++]=x)}return r}hit(t,e,n,s){if(ri(t,e)<3)for(let l of this.boxes){if(!l.solid||t<l.x0-n||t>l.x1+n||e<l.z0-n||e>l.z1+n)continue;let c=t-V(t,l.x0,l.x1),h=e-V(e,l.z0,l.z1),u=Math.hypot(c,h);if(u<1e-4){let d=[t-l.x0,l.x1-t,e-l.z0,l.z1-e],f=d.indexOf(Math.min(...d));c=[-1,1,0,0][f],h=[0,0,-1,1][f],s({type:8,y:Lt.h,s:1},c,h,1,1+n+d[f])}else u<n&&s({type:8,y:Lt.h,s:1},c,h,u,n)}let r=this.tunnel,a=this.roadAt(t,e);if(a&&a.road===0&&a.k>=r.a&&a.k<r.b&&a.d>7.9-n&&a.d<9.4+n){let l=(t-a.x)/a.d,c=(e-a.z)/a.d;a.d<8.6?s({type:8,y:a.h,s:1},-l,-c,1,1+a.d-7.9+n):s({type:8,y:a.h,s:1},l,c,1,1+9.4+n-a.d)}if(this.extra)for(let l of this.extra){let c=t-l.x,h=e-l.z,u=n+l.r,d=c*c+h*h;d<u*u&&l.b.on&&s(l,c,h,Math.sqrt(d)||.01,u)}let o=this.BN;for(let l=Math.floor((e+Dt-6)/64);l<=Math.floor((e+Dt+6)/64);l++)for(let c=Math.floor((t+Dt-6)/64);c<=Math.floor((t+Dt+6)/64);c++)if(!(c<0||l<0||c>=o||l>=o))for(let h of this.buckets[l*o+c]){let u=this.trees[h];if(u.type>9||u.b&&!u.b.on)continue;let d=t-u.x,f=e-u.z,p=n+u.r,x=d*d+f*f;x<p*p&&s(u,d,f,Math.sqrt(x)||.01,p)}}};var Vi=64,Pp=Hi/(Vi*He),Wl=class{constructor(t,e,n){this.w=e,this.chunks=[],this.idx={};let s=this.mat=new ce({color:16777215});Le(s,r=>{r.uniforms.tSnow={value:n.snow.pack},r.uniforms.tRock={value:n.rock.pack},r.uniforms.tRockC={value:n.rock.map},r.uniforms.tScan={value:n.snowScan.pack},r.vertexShader=`attribute float dens; varying vec3 vW, vN; varying float vD;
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
            reflectedLight.directSpecular += directLight.color * gl * .55 * smoothstep( 34., 4., dist ) * ( 1. - rk ); }`).replace("#include <lights_fragment_begin>",Ba(".36, .58, 1.",.42,.35))},"terrain"),s.name="terrain";for(let r=0;r<Pp;r++)for(let a=0;a<Pp;a++){let o=new Xt(this.geo(a,r,8),s);o.receiveShadow=!0,o.matrixAutoUpdate=!1,o.userData={i:a,j:r,lod:8,g:{8:o.geometry},x:(a+.5)*Vi*He-Dt,z:(r+.5)*Vi*He-Dt},t.add(o),this.chunks.push(o)}this.road(t,n)}geo(t,e,n){let s=Vi/n+3,r=this.w.H,a=this.w.roadD,o=new Float32Array(s*s*3),l=new Int8Array(s*s*4),c=new Uint8Array(s*s),h=1e9,u=-1e9;for(let x=0;x<s;x++)for(let m=0;m<s;m++){let g=m===0||x===0||m===s-1||x===s-1,y=V((m-1)*n,0,Vi)+t*Vi,M=V((x-1)*n,0,Vi)+e*Vi,_=M*oe+y,E=x*s+m,S=r[_];n>1&&a[_]<8*n&&(S-=n*.22),g&&(S-=n*2.5);let T=Math.max(1,n>>1),A=Math.max(0,y-T),w=Math.min(oe-1,y+T),b=Math.max(0,M-T),R=Math.min(oe-1,M+T),L=(r[M*oe+A]-r[M*oe+w])/((w-A)*He),k=(r[b*oe+y]-r[R*oe+y])/((R-b)*He),N=127/Math.hypot(L,1,k);o[E*3]=y*He-Dt,o[E*3+1]=S,o[E*3+2]=M*He-Dt,l[E*4]=L*N,l[E*4+1]=N,l[E*4+2]=k*N,c[E]=this.w.dens?this.w.dens[_]:0,h=Math.min(h,S),u=Math.max(u,S)}if(!this.idx[n]){let x=[];for(let m=0;m<s-1;m++)for(let g=0;g<s-1;g++){let y=m*s+g;x.push(y,y+s,y+1,y+1,y+s,y+s+1)}this.idx[n]=new ee(new Uint16Array(x),1)}let d=new se;d.setIndex(this.idx[n]),d.setAttribute("position",new ee(o,3)),d.setAttribute("normal",new ee(l,4,!0)),d.setAttribute("dens",new ee(c,1,!0));let f=Vi*He,p=new D((t+.5)*f-Dt,(h+u)/2,(e+.5)*f-Dt);return d.boundingSphere=new Jn(p,Math.hypot(f*.71,(u-h)/2)),d}update(t,e,n,s=2){for(let r of this.chunks){let a=r.userData,o=Vi*He/2,l=Math.hypot(Math.max(0,Math.abs(t-a.x)-o),Math.max(0,Math.abs(e-a.z)-o)),c=l<110*n?1:l<380*n?2:l<1e3*n?4:8;if(c!==a.lod){if(!a.g[c]){if(s--<=0)continue;a.g[c]=this.geo(a.i,a.j,c)}r.geometry=a.g[c],a.lod=c}}}road(t,e){let n=Le(new ce({map:e.road.map,normalMap:e.road.normalMap,roughnessMap:e.road.orm,aoMap:e.road.orm,roughness:1,normalScale:new gt(.9,.9)}),null,"std");this.roadMat=n;let s=[-8.6,-7,0,7,8.6];this.w.roads.forEach((r,a)=>{let o=r.closed?r.n:r.n-1;for(let l=0;l<o;l+=60){let c=Math.min(o,l+60),h=[],u=[],d=[];for(let x=l;x<=c;x++){let m=T=>r.closed?(T+r.n)%r.n:V(T,0,r.n-1),g=m(x),y=m(x-1),M=m(x+1),_=r.a[M*2]-r.a[y*2],E=r.a[M*2+1]-r.a[y*2+1],S=Math.hypot(_,E);if(_/=S,E/=S,s.forEach((T,A)=>{h.push(r.a[g*2]+E*T,r.h[g]-(A===0||A===4?.5:0)-a*.012,r.a[g*2+1]-_*T),u.push(T/16+.5,x*4/32)}),x<c)for(let T=0;T<4;T++){let A=(x-l)*5+T;d.push(A,A+5,A+1,A+1,A+5,A+6)}}let f=new se;if(f.setAttribute("position",new $t(h,3)),f.setAttribute("uv",new $t(u,2)),f.setIndex(d),f.computeVertexNormals(),f.attributes.normal.getY(7)<0){for(let x=0;x<d.length;x+=3){let m=d[x];d[x]=d[x+1],d[x+1]=m}f.setIndex(d),f.computeVertexNormals()}let p=new Xt(f,n);p.receiveShadow=!0,p.matrixAutoUpdate=!1,t.add(p)}})}},Xl=class{constructor(t,e,n,s,r){this.r=t,this.scene=e,this.U=r,this.cam=new hn,this.on=!0,this.frame=0;let a=Le(new ce({color:16777215}),o=>{o.uniforms.tIce={value:s.ice.pack},o.uniforms.tSnow={value:s.snow.pack},o.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),o.fragmentShader=`uniform sampler2D tIce, tSnow, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gRough, gSnow, gAO; vec3 gN;
${Dl}
${ja}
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
            gRough = mix( mix( gRough, .5, slush ), .03, wat ); gSnow = mix( max( gSnow, slush * .7 ), 0., wat ); gAO = mix( gAO, 1., wat ); a.z *= 1. - wat; gN = normalize( mix( gN, vec3( - rg.x, 1., - rg.y ), wat ) ); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gRough, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <lights_fragment_begin>",Ba(".25, .8, 1.",.5,1.6)).replace("#include <aomap_fragment>",`
          reflectedLight.indirectDiffuse *= gAO;
          float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. );
          if( uRefl > .5 ){ vec2 ru = vR.xy / vR.w + gN.xz * mix( .07, .13, wat );
            vec3 rc = textureLod( tRefl, ru, gRough * 5. ).rgb;
            reflectedLight.indirectSpecular = rc * min( fr * 1.25 + .05, 1. ) * ( 1. - gSnow * .93 ) * ( 1. - a.z * .45 ); }`)},"ice");this.mesh=new Xt(new Pe(Hi,Hi).rotateX(-Math.PI/2),a),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh),this.pts=[];for(let o=0;o<oe;o+=16)for(let l=0;l<oe;l+=16)n.H[o*oe+l]<0&&this.pts.push(new D(l*He-Dt,0,o*He-Dt));this.sph=new Jn(new D,50),this.fr=new $s,this.m4=new Gt}resize(t,e){this.rt&&this.rt.dispose(),this.rt=new nn(Math.max(64,t|0),Math.max(64,e|0),{type:We,generateMipmaps:!0,minFilter:un}),this.U.tRefl.value=this.rt.texture,this.dirty=!0}visible(t){this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let e=1e9;for(let n of this.pts){let s=n.distanceToSquared(t.position);s<e&&s<12e5&&(this.sph.center.copy(n),this.fr.intersectsSphere(this.sph)&&(e=s))}return Math.sqrt(e)}render(t,e){let n=this.arena||this.mesh;if(this.mesh.visible=!this.arena,!this.on||t.position.y<.05)return!1;let s=this.arena?1:this.visible(t);if(this.near=s,s>1050||s>260&&!this.dirty&&this.frame++%2)return!1;this.dirty=!1;let r=this.cam;r.projectionMatrix.copy(t.projectionMatrix);let a=t.matrixWorld.elements,o=new D(a[12],-a[13],a[14]),l=new D(a[12]-a[8],-(a[13]-a[9]),a[14]-a[10]);r.position.copy(o),r.up.set(a[4],-a[5],a[6]),r.lookAt(l),r.updateMatrixWorld(),r.matrixWorldInverse.copy(r.matrixWorld).invert(),this.U.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let c=new di(new D(0,1,0),-.02).applyMatrix4(r.matrixWorldInverse),h=new Se(c.normal.x,c.normal.y,c.normal.z,c.constant),u=r.projectionMatrix.elements,d=new Se((Math.sign(h.x)+u[8])/u[0],(Math.sign(h.y)+u[9])/u[5],-1,(1+u[10])/u[14]);return h.multiplyScalar(2/h.dot(d)),u[2]=h.x,u[6]=h.y,u[10]=h.z+1,u[14]=h.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),n.visible=!1,e.forEach(f=>{f.userData.v=f.visible,f.visible=!1}),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,r),n.visible=!0,e.forEach(f=>{f.visible=f.userData.v}),!0}};var Kr=(i,t)=>{let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Nt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i};function PM(){let i=tn(3),t=[],e=[],n=[],s=[],r=[],a=10,o=(u,d,f,p,x,m)=>{let g=Math.cos(u),y=Math.sin(u),M=t.length/3;for(let _=0;_<=2;_++)for(let E of[-1,1]){let S=_/2,T=.02+S*f,A=d-x*S*S*f+.12*f*S,w=p*(_===0?.55:1);t.push(g*T-y*E*w,A-Math.abs(w)*.18,y*T+g*E*w),n.push(E*.5+.5,S*.98+.01);let b=new D(g*.6-y*E*.35,.75,y*.6+g*E*.35).normalize();e.push(b.x,b.y,b.z);let R=m*(.5+.5*S);s.push(R,R,R)}for(let _=0;_<2;_++){let E=M+_*2;r.push(E,E+1,E+2,E+1,E+3,E+2)}},l=16;for(let u=0;u<l;u++){let d=u/(l-1),f=1.3+d*(a-2.1),p=2.75*Math.pow(1-d,.8)+.5,x=u>12?5:8;for(let m=0;m<x;m++)o(m/x*6.283+u*1.1+i()*.35,f+i()*.35,p*(.85+i()*.3),p*.38+.12,.55-d*.25,.7+.3*d)}for(let u=0;u<3;u++){let d=u*2.1,f=t.length/3;for(let[p,x]of[[-.42,a-1.5],[.42,a-1.5],[-.1,a+.45],[.1,a+.45]])t.push(Math.cos(d)*p,x,Math.sin(d)*p),e.push(0,1,0),n.push(p>0?.9:.1,x>a?.98:.3),s.push(1,1,1);r.push(f,f+1,f+2,f+1,f+3,f+2)}let c=new se;c.setAttribute("position",new $t(t,3)),c.setAttribute("normal",new $t(e,3)),c.setAttribute("uv",new $t(n,2)),c.setAttribute("color",new $t(s,3)),c.setIndex(r);let h=Kr(new ie(.05,.24,a,6,1,!0).translate(0,a/2,0),16777215);return[c,h]}function LM(){let i=tn(12),t=[],e=new D(0,1,0),n=(s,r,a,o,l)=>{let c=new ie(o*.55,o,a,l?3:6,1,!0).translate(0,a/2,0);if(c.applyQuaternion(new Me().setFromUnitVectors(e,r)).translate(s.x,s.y,s.z),t.push(Kr(c,l>1?9274755:l?13223104:16777215)),l>2)return;let h=l===0?9:4;for(let u=0;u<h;u++){let d=l===0?.35+.62*(u/h):.3+.7*i(),f=u*2.4+i(),p=.5+i()*.35,x=r.clone().multiplyScalar(1-p*.35).add(new D(Math.cos(f)*p,.15,Math.sin(f)*p)).normalize();n(s.clone().addScaledVector(r,a*d),x,a*(l===0?.36*(1.25-d*.6):.55),o*.42,l+1)}};return n(new D,new D(.03,1,.02).normalize(),9,.15,0),me(t)}function DM(){let i=new Is(4),t=new xl(1,2),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=e.getZ(n),o=1+.45*i.fbm(s*1.3+a,r*1.3+4-a,3);e.setXYZ(n,s*o*1.15,r*o*.75,a*o)}return t.computeVertexNormals(),t}var tf=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",Ba(".9, 1., .72",.5,2.2))},ql=class{constructor(t,e,n,s){this.w=n,this.last=new gt(1e9,0),this.near=110,this.far=800;let r=Le(new ce({map:s.bough,alphaTest:.42,side:pe,vertexColors:!0,roughness:.85}),p=>{tf(p),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if( ! gl_FrontFacing ) diffuseColor.rgb *= vec3( .3, .36, .32 );`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize( vNormal );`)},"leaf"),a=Le(new ce({map:s.bark.map,normalMap:s.bark.normalMap,roughness:1}),null,"std"),o=Le(new ce({vertexColors:!0,roughness:.8,color:14210256}),tf,"birch"),l=Le(new ce({color:16777215,roughness:.9,map:s.rock.map,normalMap:s.rock.normalMap,roughnessMap:s.rock.orm,aoMap:s.rock.orm}),p=>{p.vertexShader=`varying float vUp;
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vUp = ( mat3( instanceMatrix ) * objectNormal ).y / length( instanceMatrix[1].xyz );`),p.fragmentShader=`varying float vUp;
`+p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .86, .9, .96 ), smoothstep( .35, .62, vUp + ( diffuseColor.g - .2 ) ) );`)},"stone");this.near0=0;let[c,h]=PM(),u=LM(),d=DM(),f=(p,x,m,g=!0)=>{let y=new _e(p,x,m);return y.frustumCulled=!1,y.castShadow=g,y.receiveShadow=!0,y.count=0,e.add(y),y};this.meshes=[[f(c,r,1100),f(h,a,1100)],[f(u,o,420)],[f(d,l,500)]],this.meshes[0][1].instanceMatrix=this.meshes[0][0].instanceMatrix,this.caps=[1100,420,500],this.imp=[this.impostor(t,e,[[c,r],[h,a]],12e3),this.impostor(t,e,[[u,o]],2500)];for(let p of n.trees)p.type<3&&(p.c=Math.cos(p.rot)*p.s,p.n=Math.sin(p.rot)*p.s)}impostor(t,e,n,s){let o=new nn(256,384,{type:We,generateMipmaps:!0,minFilter:un,anisotropy:4}),l=new Ci,c=new Fr(-7.4/2,7.4/2,11.2,0,.1,50);c.position.set(0,1.2,20),c.lookAt(0,0,0),c.top=11.2+.9,c.bottom=-.05+.3,c.updateProjectionMatrix(),l.add(new El(16777215,Math.PI));for(let[g,y]of n)l.add(new Xt(g,new vl({map:y.map,alphaTest:y.alphaTest,side:pe,vertexColors:y.vertexColors,color:y.color})));let h=t.getClearColor(new Nt),u=t.getClearAlpha();t.setClearColor(3885636,0),t.setRenderTarget(o),t.clear(),t.render(l,c),t.setRenderTarget(null),t.setClearColor(h,u);let d=new Sl,f=new Pe(1,1).translate(0,.5,0);d.index=f.index,d.attributes.position=f.attributes.position,d.attributes.uv=f.attributes.uv,d.attributes.normal=f.attributes.normal;let p=new Ii(new Float32Array(s*4),4);p.setUsage(Rl),d.setAttribute("ip",p),d.instanceCount=0;let x=Le(new ce({map:o.texture,alphaTest:.36,roughness:.9}),g=>{tf(g),g.vertexShader=`attribute vec4 ip; varying float vH;
`+g.vertexShader.replace("#include <beginnormal_vertex>",`vec3 toC = cameraPosition - ip.xyz; toC.y = 0.; toC = normalize( toC ); vec3 rt = vec3( toC.z, 0., - toC.x ); vH = position.y;
 vec3 objectNormal = normalize( rt * position.x * 1.7 + vec3( 0., .55, 0. ) + toC * .6 );`).replace("#include <begin_vertex>",`float flip = fract( ip.x * 7.3 ) > .5 ? 1. : -1.; vec3 transformed = ip.xyz + ( rt * position.x * ${7.4.toFixed(1)} * flip + vec3( 0., position.y * ${(11.2+.65).toFixed(2)} , 0. ) ) * ip.w;`),g.fragmentShader=`varying float vH;
`+g.fragmentShader.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= .45 + .55 * vH; reflectedLight.directDiffuse *= .55 + .45 * vH;")},"imp"),m=new Xt(d,x);return m.frustumCulled=!1,e.add(m),m.userData.max=s,m}update(t,e,n){if(!n&&Math.hypot(t-this.last.x,e-this.last.y)<9)return;this.last.set(t,e);let s=this.w,r=s.BN,a=this.far,o=this.near*this.near,l=260*260,c=a*a,h=[0,0,0],u=[0,0],d=Math.max(0,Math.floor((t+Dt-a)/64)),f=Math.min(r-1,Math.floor((t+Dt+a)/64)),p=Math.max(0,Math.floor((e+Dt-a)/64)),x=Math.min(r-1,Math.floor((e+Dt+a)/64)),m=Math.floor((t+Dt)/64),g=Math.floor((e+Dt)/64),y=Math.ceil(a/64)+1;for(let M=0;M<=y;M++)for(let _=Math.max(p,g-M);_<=Math.min(x,g+M);_++)for(let E=Math.max(d,m-M);E<=Math.min(f,m+M);E++)if(Math.max(Math.abs(E-m),Math.abs(_-g))===M)for(let S of s.buckets[_*r+E]){let T=s.trees[S];if(T.type>2)continue;let A=T.x-t,w=T.z-e,b=A*A+w*w;if((b<o||T.type===2&&b<l)&&h[T.type]<this.caps[T.type]){let R=this.meshes[T.type][0].instanceMatrix.array,L=h[T.type]++*16;R[L]=T.c,R[L+1]=0,R[L+2]=-T.n,R[L+3]=0,R[L+4]=0,R[L+5]=T.s,R[L+6]=0,R[L+7]=0,R[L+8]=T.n,R[L+9]=0,R[L+10]=T.c,R[L+11]=0,R[L+12]=T.x,R[L+13]=T.y,R[L+14]=T.z,R[L+15]=1}else if(T.type<2&&b<c&&(b<c*.3||T.q<.6)){let R=this.imp[T.type];if(u[T.type]>=R.userData.max)continue;let L=R.geometry.attributes.ip.array,k=u[T.type]++*4;L[k]=T.x,L[k+1]=T.y,L[k+2]=T.z,L[k+3]=T.s*(b>c*.3?1.12:1)}}this.meshes.forEach((M,_)=>M.forEach(E=>{E.count=h[_],E.instanceMatrix.needsUpdate=!0})),this.imp.forEach((M,_)=>{M.geometry.instanceCount=u[_];let E=M.geometry.attributes.ip;E.clearUpdateRanges(),E.addUpdateRange(0,u[_]*4),E.needsUpdate=!0})}};function Lp(i,t,e,n){let s=(y,M,_,E,S,T,A)=>Kr(new ne(y,M,_).translate(E,S,T),A).toNonIndexed(),r=(()=>{let y=new Cs([new gt(-3.9,0),new gt(3.9,0),new gt(0,2.9)]);return(M,_,E,S=1)=>{let T=new Ks(y,{depth:M,bevelEnabled:!1}).translate(0,0,-M/2).scale(S,S,1).translate(0,_,0);return Kr(T,E)}})(),a=me([s(6,5,7,0,.5,0,7227952),s(6.3,2.6,7.3,0,-.8,0,5855582),r(7,3,7227952,.78),r(8.2,3.12,15660026),s(.9,2.4,.9,1.7,5.4,-1.8,5855582),s(1.1,.25,1.1,1.7,6.7,-1.8,15660026),s(1.1,2.1,.1,-1.6,1.55,3.53,3022873),s(6,.25,1.8,0,.45,4.3,5981747)]),o=me([s(1.5,1.1,.06,1.2,1.9,3.53,16777215),s(.06,1.1,1.4,3.03,1.9,1.4,16777215),s(.06,1.1,1.4,3.03,1.9,-1.4,16777215),s(.06,1.1,1.4,-3.03,1.9,0,16777215)]),l=Le(new ce({vertexColors:!0,roughness:.9}),null,"std"),c=n.window=new ve({color:16756823}),h=new _e(a,l,t.cabins.length),u=new _e(o,c,t.cabins.length),d=new Gt,f=new Me,p=new D(0,1,0);t.cabins.forEach((y,M)=>{d.compose(new D(y.x,y.y+.6,y.z),f.setFromAxisAngle(p,y.rot),new D(y.s,y.s,y.s)),h.setMatrixAt(M,d),u.setMatrixAt(M,d)}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1,i.add(h,u);let x=me([Kr(new ie(.045,.05,1.5,5).translate(0,.75,0),14172698),Kr(new ie(.055,.055,.2,5).translate(0,1.25,0),16777215)]),m=[];for(let y of t.roads)for(let M=4;M<y.n-4;M+=9)for(let _ of[-1,1]){let E=y.a[(M+1)*2]-y.a[M*2],S=y.a[(M+1)*2+1]-y.a[M*2+1],T=Math.hypot(E,S),A=y.a[M*2]+S/T*7.4*_,w=y.a[M*2+1]-E/T*7.4*_;t.roadAt(A,w).d<7||m.push([A,y.h[M]-.25,w])}let g=new _e(x,l,m.length);m.forEach((y,M)=>g.setMatrixAt(M,d.makeTranslation(...y))),g.frustumCulled=!1,g.castShadow=!1,i.add(g)}var Yl=class{constructor(t,e,n,s){this.night={value:0},this.tick=0,this.lit=[];let r=new Gt,a=new Me,o=new D,l=new D,c=e.boxes,h=new ne(1,1,1).translate(0,.5,0),u=new Float32Array(c.length*3),d=new Float32Array(c.length),f=this.night,p=Le(new ce({color:16777215}),M=>{M.uniforms.uNight=f,M.vertexShader=`attribute vec3 iS; attribute float iK; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz;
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
          }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor = gM;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += gE;")},"facade"),x=this.buildings=new _e(h,p,c.length);c.forEach((M,_)=>{o.set(M.x1-M.x0,M.h,M.z1-M.z0),l.set((M.x0+M.x1)/2,M.y,(M.z0+M.z1)/2),x.setMatrixAt(_,r.compose(l,a,o)),o.toArray(u,_*3),d[_]=M.seed}),h.setAttribute("iS",new Ii(u,3)),h.setAttribute("iK",new Ii(d,1)),x.castShadow=x.receiveShadow=!0,x.computeBoundingSphere(),t.add(x);let m=[],g=new Nt;for(let M of c){if(!M.solid||M.h<7)continue;let _=M.x1-M.x0,E=M.z1-M.z0,S=(M.x0+M.x1)/2,T=(M.z0+M.z1)/2,A=M.seed*7.13%1,w=A<.25||A>.72&&A<.88,b=A>.5&&A<.72,R=w?10195588:b?2896440:10591380,L=M.y+M.h,k=b?.12:.42;m.push([S,M.y+4.02,T,_+.5,.26,E+.5,R],[S,L-.78,T,_+k*2,.5,E+k*2,R],[S,L-.3,T,_+k,.2,E+k,R]);for(let N of[-1,1])m.push([S,L,T+N*(E/2-.12),_,.75,.24,R],[S+N*(_/2-.12),L,T,.24,.75,E,R],[S,L+.75,T+N*(E/2-.12),_+.1,.1,.36,15134196],[S+N*(_/2-.12),L+.75,T,.36,.1,E+.1,15134196]);if(w)for(let N of[-1,1])for(let G of[-1,1])m.push([S+N*(_/2-.2),M.y+4.2,T+G*(E/2-.2),.6,M.h-5,.6,R]);m.push([M.x0+3.4,L,M.z0+3,2.6,2.5,3.2,R],[M.x0+3.4,L+2.5,M.z0+3,2.9,.16,3.5,15134196])}let y=new _e(new ne(1,1,1).translate(0,.5,0),Le(new ce({color:16777215,roughness:.85}),null,"std"),m.length);m.forEach((M,_)=>{y.setMatrixAt(_,r.compose(l.set(M[0],M[1],M[2]),a,o.set(M[3],M[4],M[5]))),y.setColorAt(_,g.set(M[6]))}),y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),t.add(y),this.ground(t,s||n),this.lamps(t,e,n),this.wheel(t),this.ramps(t,e),this.tunnel(t,e)}ground(t,e){let s=Lt.pitch,r=document.createElement("canvas");r.width=r.height=1024;let a=r.getContext("2d"),o=tn(8),l=1024/s,c=Lt.street*l,h=3*l;a.fillStyle="#c3cad2",a.fillRect(0,0,1024,1024);for(let E=0;E<900;E++)a.fillStyle=`rgba(${150+o()*90},${158+o()*88},${168+o()*84},.25)`,a.beginPath(),a.ellipse(o()*1024,o()*1024,4+o()*26,4+o()*18,o()*3,0,7),a.fill();let u=(E,S)=>{a.fillStyle=S,a.fillRect(0,0,E,1024),a.fillRect(1024-E,0,E,1024),a.fillRect(0,0,1024,E),a.fillRect(0,1024-E,1024,E)};u(c+h,"#7f858b"),a.strokeStyle="rgba(60,64,70,.5)",a.lineWidth=1;for(let E=0;E<1024;E+=l*1.5)a.beginPath(),a.moveTo(E,0),a.lineTo(E,c+h),a.moveTo(E,1024),a.lineTo(E,1024-c-h),a.moveTo(0,E),a.lineTo(c+h,E),a.moveTo(1024,E),a.lineTo(1024-c-h,E),a.stroke();u(c+4,"#d9dfe6"),u(c-3,"#34373c");for(let E=0;E<5200;E++){let S=o()*1024,T=o()*(c-4),A=o()<.5?T:1024-T,w=o();a.fillStyle=`rgba(${w>.8?"200,210,220":"20,22,26"},${.05+o()*.12})`;let b=1+o()*9;o()<.5?a.fillRect(S,A,b*3,b*.7):a.fillRect(A,S,b*.7,b*3)}a.fillStyle="#d8d4c4";for(let E=c*1.9;E<1024-c*1.9;E+=l*6)for(let S of[0,1022])a.fillRect(E,S,l*3,2),a.fillRect(S,E,2,l*3);for(let E=-c+l;E<c-l;E+=l*1.3)for(let S of[c+6,1024-c-6-l*2.6]){let T=(E+1024)%1024;a.fillRect(T,S,l*.65,l*2.6),a.fillRect(S,T,l*2.6,l*.65)}let d=new yn(r);d.wrapS=d.wrapT=vn,d.anisotropy=8,d.colorSpace=Re;let f=e.asphalt||e.road,p=f.normalMap.clone();p.wrapS=p.wrapT=vn,p.repeat.set(18,18),p.needsUpdate=!0;let x=Lt.x1-Lt.x0,m=Lt.z1-Lt.z0,g=new Pe(x,m,12,10).rotateX(-Math.PI/2).translate((Lt.x0+Lt.x1)/2,Lt.h,(Lt.z0+Lt.z1)/2),y=g.attributes.uv,M=g.attributes.position;for(let E=0;E<y.count;E++)y.setXY(E,(M.getX(E)-Lt.gx)/s,(M.getZ(E)-Lt.gz)/s);let _=new Xt(g,Le(new ce({map:d,normalMap:p,roughness:.72,normalScale:new gt(.7,.7)}),null,"std"));_.receiveShadow=!0,t.add(_)}lamps(t,e,n){let s=me([new ie(.07,.11,7,6).translate(0,3.5,0),new ne(.09,.09,2.2).translate(0,7,1),new ne(.34,.1,.8).translate(0,7,2.1)].map(p=>p.toNonIndexed())),r=e.lamps,a=r.length,o=new Gt,l=new D,c=new _e(s,Le(new ce({color:2303788,roughness:.5,metalness:.5}),null,"std"),a),h=new ve({color:16777215}),u=new _e(new ne(.28,.05,.7).translate(0,6.93,2.1),h,a),d=new ve({map:n.puff,color:16753229,transparent:!0,blending:Es,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),f=new _e(new Pe(17,17).rotateX(-Math.PI/2).translate(0,.05,2.6),d,a);r.forEach((p,x)=>{o.makeRotationY(p.rot).setPosition(l.set(p.x,Lt.h,p.z)),c.setMatrixAt(x,o),u.setMatrixAt(x,o),f.setMatrixAt(x,o)}),c.castShadow=!0;for(let p of[c,u,f])p.computeBoundingSphere(),t.add(p);this.pools=f,this.poles=c,this.heads=u,this.lit.push([h,[7,4,1.7],[.7,.7,.68]]),this.poolMat=d,f.renderOrder=53}wheel(t){let n=this.fw=new Ne,s=Le(new ce({color:15265007,roughness:.4,metalness:.3}),null,"std"),r=[],a=21;for(let p of[-1.3,1.3]){r.push(new Ke(17,.16,6,56).translate(0,0,p),new Ke(17*.62,.1,5,40).translate(0,0,p));for(let x=0;x<16;x++)r.push(new ne(.1,17,.1).translate(0,17/2,p).rotateZ(x/16*Math.PI*2))}let o=new Xt(me(r.map(p=>p.toNonIndexed())),s);o.castShadow=!0,n.add(o);let l=new ve({color:16777215}),c=new _e(new Nn(.2,6,5),l,64),h=new Gt,u=new Nt;for(let p=0;p<64;p++){let x=p/64*Math.PI*2;c.setMatrixAt(p,h.makeTranslation(Math.cos(x)*17,Math.sin(x)*17,p%2?1.5:-1.5)),c.setColorAt(p,u.setHSL(p%8/8,1,.5))}n.add(c),this.lit.push([l,[6,6,6],[1,1,1]]),n.position.set(Lt.park.x,Lt.h+a,Lt.park.z),t.add(n),this.cabins=new _e(new ie(1.1,.9,1.9,8),Le(new ce({color:16777215,roughness:.35}),null,"std"),16);for(let p=0;p<16;p++)this.cabins.setColorAt(p,u.setHex([14039570,15249946,1855400,2059082][p%4]));this.cabins.castShadow=!0,this.cabins.frustumCulled=!1,t.add(this.cabins),this.R=17;let d=[];for(let p of[-2.2,2.2])for(let x of[-1,1])d.push(new ie(.28,.36,a*1.07,8).translate(0,-a*.535,0).rotateZ(x*.36).translate(0,0,p));d.push(new ie(.6,.6,5.4,12).rotateX(Math.PI/2));let f=new Xt(me(d.map(p=>p.toNonIndexed())),s);f.position.copy(n.position),f.castShadow=!0,t.add(f)}ramps(t,e){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.fillStyle="#eef2f6",s.fillRect(0,0,256,256),s.fillStyle="#ff5a1f";for(let o=-1;o<4;o++){let l=o*86;s.beginPath(),s.moveTo(0,l+70),s.lineTo(128,l),s.lineTo(256,l+70),s.lineTo(256,l+110),s.lineTo(128,l+40),s.lineTo(0,l+110),s.fill()}let r=new yn(n);r.colorSpace=Re;let a=Le(new ce({map:r,roughness:.6,side:pe}),null,"std");for(let o of e.ramps){let l=o.w/2,c=o.L/2,h=o.h,u=[-l,0,-c,l,0,-c,-l,h,c,l,h,c,-l,-1,c,l,-1,c,-l,-1,-c,l,-1,-c],d=[],f=[];((...g)=>g.forEach(([y,M,_])=>{d.push(u[y*3],u[y*3+1],u[y*3+2]),f.push(M,_)}))([0,0,0],[2,0,1],[1,1,0],[1,1,0],[2,0,1],[3,1,1],[2,0,.1],[4,0,0],[3,1,.1],[3,1,.1],[4,0,0],[5,1,0],[0,0,0],[6,0,0],[2,0,.1],[2,0,.1],[6,0,0],[4,0,0],[1,0,0],[3,0,.1],[7,0,0],[7,0,0],[3,0,.1],[5,0,0]);let x=new se;x.setAttribute("position",new $t(d,3)),x.setAttribute("uv",new $t(f,2)),x.computeVertexNormals();let m=new Xt(x,a);m.position.set(o.x,o.y,o.z),m.rotation.y=o.yaw,m.castShadow=m.receiveShadow=!0,t.add(m)}}tunnel(t,e){let n=e.tunnel,s=e.roads[0],r=[],a=[],o=[],l=14,c=(M,_,E)=>{let S=Math.PI*(_/l);return[Math.cos(S)*M,Math.max(-.6,Math.sin(S)*M*.86-.3)]},h=n.b-n.a,u=(M,_)=>{let E=r.length/3;for(let S=0;S<=h;S++){let T=n.a+S,A=s.a[(T+1)*2]-s.a[(T-1)*2],w=s.a[(T+1)*2+1]-s.a[(T-1)*2+1],b=Math.hypot(A,w);for(let R=0;R<=l;R++){let[L,k]=c(M,R);r.push(s.a[T*2]+w/b*L,s.h[T]+k,s.a[T*2+1]-A/b*L);let N=k/M;o.push(..._?[.1,.105,.11]:N>.38?[.88,.92,.97]:[.36,.36,.37])}}for(let S=0;S<h;S++)for(let T=0;T<l;T++){let A=E+S*(l+1)+T;a.push(A,A+1,A+l+1,A+1,A+l+2,A+l+1)}return E},d=u(8,!0),f=u(9.3,!1);for(let M of[0,h])for(let _=0;_<l;_++){let E=d+M*(l+1)+_,S=f+M*(l+1)+_;a.push(E,S,E+1,E+1,S,S+1)}let p=new se;p.setAttribute("position",new $t(r,3)),p.setAttribute("color",new $t(o,3)),p.setIndex(a),p.computeVertexNormals();let x=new Xt(p,Le(new ce({vertexColors:!0,roughness:.9,side:pe}),null,"std"));x.castShadow=x.receiveShadow=!0,t.add(x);let m=new _e(new ne(.35,.08,1.8),new ve({color:new Nt(7,4.4,2)}),h*2),g=new Gt,y=0;for(let M=1;M<h;M+=2)for(let _ of[-1,1]){let E=n.a+M,S=s.a[(E+1)*2]-s.a[E*2],T=s.a[(E+1)*2+1]-s.a[E*2+1],A=Math.hypot(S,T);g.makeRotationY(Math.atan2(S,T)).setPosition(s.a[E*2]+T/A*4.2*_,s.h[E]+5.35,s.a[E*2+1]-S/A*4.2*_),m.setMatrixAt(y++,g)}m.count=y,m.computeBoundingSphere(),t.add(m)}setNight(t){this.night.value=t;for(let[e,n,s]of this.lit)e.color.setRGB(...t>0?n.map(r=>r*Math.max(.4,t)):s);this.pools.visible=t>0,this.poolMat.opacity=.42*t}update(t){let e=t*.12,n=new Gt,s=this.fw.position;if(this.fw.rotation.z=e,!(this.tick++%2)){for(let r=0;r<16;r++){let a=e+r/16*Math.PI*2;this.cabins.setMatrixAt(r,n.makeTranslation(s.x+Math.cos(a)*this.R,s.y+Math.sin(a)*this.R-1.3,s.z))}this.cabins.instanceMatrix.needsUpdate=!0}}};var zs=9.81,$l=i=>Math.atan2(Math.sin(i),Math.cos(i)),Jr={lo:9,look:.2,w:2,ice:.9,yaw:.05,d:1.9},ef=260,wn={world:null,race:null,player:null,cars:[],cops:[],eye:{x:0,z:0},t:0},rr={easy:{name:"Easy",skill:.9,power:.9,band:[.84,1.04]},normal:{name:"Normal",skill:1,power:1,band:[.88,1.08]},hard:{name:"Hard",skill:1.07,power:1.08,band:[.95,1.1]}},Up=(i,t=1)=>({...i,power:it(1,.38/(Ni(i).hp/i.mass),.6)*t,grip:1.16,ice:1.3,awd:.4,drift:.8}),nf=1.5,sf=(i,t,e)=>{let n=(Math.floor(e/nf)+i*3)%8;return t?n<3?2:n<4?1:0:n<4?0:n<7?2:1};function zM(i,t){let e=t<0?"stopsB":"stopsF";if(i[e])return i[e];let n=[];for(let s=0;s<=Lt.nx;s++)for(let r=0;r<=Lt.nz;r++){let a=Lt.gx+s*Lt.pitch,o=Lt.gz+r*Lt.pitch,l=!1;for(let c=0,h=t>0?0:i.n-1;c<i.n+6;c++,h+=t){let u=i.i(h),d=i.p[u*2]-a,f=i.p[u*2+1]-o,p=Math.abs(d)<13&&Math.abs(f)<13;if(p&&!l&&c){let x=i.yaw[u],m=Math.abs(Math.sin(x))<.7;n.push({s:u*i.step,k:s*(Lt.nz+1)+r,across:m})}l=p}}return i[e]=n.sort((s,r)=>s.s-r.s).filter((s,r,a)=>!r||s.s-a[r-1].s>1)}function UM(i,t){if(i.shape)return i.shape;let e=i.n,n={},s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e);for(let o=0;o<e;o++)s[o]=t.ground(i.p[o*2],i.p[o*2+1],n).h;for(let o=0;o<e;o++){let l=s[i.i(o-2)],c=s[i.i(o+2)],h=i.step*2;r[o]=(c-l)/(2*h),a[o]=(l+c-2*s[o])/(h*h)}return i.shape={grade:r,kv:a}}function Np(i,t,e){let n="room"+e;if(i[n])return i[n];let s=i.n,r=new Float32Array(s).fill(-e),a=new Float32Array(s).fill(e),o=[];if(t.near)for(let l=0;l<s;l++){let c=i.p[l*2],h=i.p[l*2+1],u=Math.cos(i.yaw[l]),d=Math.sin(i.yaw[l]),f=t.near(c,h,9,o);for(let p=0;p<f;p++){let x=o[p];if(x.type===11||x.type===14)continue;let m=x.x,g=x.z,y=x.r||0;if(x.type===8)m=V(c,x.x-x.hw,x.x+x.hw),g=V(h,x.z-x.hl,x.z+x.hl),y=0;else if(x.type===10){let _=V((c-x.x)*-x.nz+(h-x.z)*x.nx,-x.h,x.h);m=x.x-x.nz*_,g=x.z+x.nx*_,y=x.t}let M=(m-c)*u-(g-h)*d;Math.abs((m-c)*d+(g-h)*u)>5||(M>.5?a[l]=Math.min(a[l],Math.max(.3,M-y-1.6)):M<-.5&&(r[l]=Math.max(r[l],Math.min(-.3,M+y+1.6))))}}return i[n]={lo:r,hi:a}}function NM(i,t,e){if(i.line&&i.line.wide===t)return i.line;let n=i.n,{lo:s,hi:r}=Np(i,e,6),a=new Float32Array(n),o=u=>i.p[u*2]+Math.cos(i.yaw[u])*a[u],l=u=>i.p[u*2+1]-Math.sin(i.yaw[u])*a[u];for(let u of[16,8,4,2,1]){for(let d=0;d<60;d++)for(let f=0;f<n;f+=u){if(!i.closed&&(f<2*u||f>n-1-2*u))continue;let p=i.i(f-u),x=i.i(f+u),m=i.i(f-2*u),g=i.i(f+2*u),y=(4*(o(p)+o(x))-o(m)-o(g))/6-i.p[f*2],M=(4*(l(p)+l(x))-l(m)-l(g))/6-i.p[f*2+1];a[f]=V(y*Math.cos(i.yaw[f])-M*Math.sin(i.yaw[f]),Math.max(-t,Math.min(0,s[f]+.4)),Math.min(t,Math.max(0,r[f]-.4)))}if(u>1){for(let d=0;d<n;d++)if(d%u){let f=d-d%u,p=f+u<n?f+u:i.closed?0:f,x=d%u/u;a[d]=it(a[f],a[p],x)}}}let c=new Float32Array(n),h=new Float32Array(n);for(let u=0;u<n;u++){let d=i.i(u-1),f=i.i(u+1);c[u]=(a[f]-a[d])/(2*i.step);let p=i.i(u-3),x=i.i(u+3);h[u]=$l(Math.atan2(o(x)-o(u),l(x)-l(u))-Math.atan2(o(u)-o(p),l(u)-l(p)))/(3*i.step)}if(!i.closed)for(let u=0;u<3;u++)h[u]=h[3],h[n-1-u]=h[n-4];return i.line={wide:t,off:a,slope:c,curv:h}}function Dp(i,t,e,n,s=1,r=null,a=0){let o=i.n,{grade:l,kv:c}=UM(i,t),h=new Float32Array(o),u=new Float32Array(o);for(let d=0;d<o;d++){let f=i.curv[d];u[d]=Math.abs(r?r.curv[d]:f/Math.max(.3,1-f*a*s));let p=u[d]-e*c[d],x=p>1e-5?e*zs/p:1e6;c[d]<0&&(x=Math.min(x,.6*zs/-c[d])),h[d]=Math.min(n,Math.sqrt(x))}for(let d=0;d<2;d++)for(let f=0;f<o;f++){let p=s>0?o-1-f:f,x=i.i(p+s),m=h[x]*h[x],g=e*Math.max(0,zs+m*c[x]),y=m*u[x],M=Math.max(.6,.7*Math.sqrt(Math.max(0,g*g-y*y))+zs*l[x]*s);h[p]=Math.min(h[p],Math.sqrt(m+2*M*i.step))}return h}var to=40,bn=new Float64Array(to),gn=new Float64Array(to),cs=new Float64Array(to),Qa=new Float64Array(to),zp=[],kM={},Mi=0,Zl=class{constructor(t,e,n,s,r,{dir:a=1,race:o=!1,top:l=82,world:c=wn.world,power:h=1,wide:u=3.2,limit:d=4.4,band:f=rr.normal.band}={}){Object.assign(this,{spec:t,path:e,s:n,lat:s,base:s,dir:a,race:o,world:c,limit:d,band:f,mu:r,o:{},q:{},done:0,n:0,side:0,sideT:0,wait:0,stuck:0,rev:0,far:!1,fv:0,brk:!1,want:0,resets:0,tries:0,block:0,red:!1,move:0,lost:0,need:0,back:!1,lit:!1,foot:1,busy:0}),this.ctl={throttle:0,brake:0,steer:0,hand:!0},this.ph=new Ui(Up(t,h),c),this.rl=o?NM(e,u,c):null,this.room=Np(e,c,d);let p=Math.min(t.top*.9,l);this.prof=Dp(e,c,r,p,a,this.rl,s),this.cap=o?Dp(e,c,r*1.08,p*1.05,a,this.rl):this.prof,this.stops=o?null:zM(e,a),this.shift=this.rl?s-this.rl.off[e.i(Math.round(n/e.step))]:s,this.put(0),this.resets=0}get x(){return this.ph.x}get z(){return this.ph.z}get y(){return this.ph.y}get yaw(){return this.ph.yaw}get v(){return this.far?this.fv:this.ph.speed}line(t,e,n){let s=this.path,r=this.rl;s.closed||(t=V(t,0,s.len-1)),s.at(t,n),this.dir<0&&(n.yaw+=Math.PI,n.curv=-n.curv);let a=e,o=0;if(r){let l=t/s.step,c=Math.floor(l),h=l-c,u=s.i(c),d=s.i(c+1);a+=it(r.off[u],r.off[d],h),o=it(r.slope[u],r.slope[d],h),n.curv=r.curv[u]}return n.x+=Math.cos(n.yaw)*a,n.z-=Math.sin(n.yaw)*a,n.lat=a,n.yaw+=Math.atan(o),n}put(t){let e=this.line(this.s,this.shift,this.o),n=this.ph;n.reset(e.x,e.z,e.yaw),n.vx=Math.sin(e.yaw)*t,n.vz=Math.cos(e.yaw)*t,n.speed=n.vF=t,this.lat=e.lat,this.stuck=this.rev=this.wait=this.lost=0,this.back=!1,this.move=0,this.resets++,this.idx=Math.round(this.s/this.path.step)}step(t,e){let n=Math.hypot(this.x-wn.eye.x,this.z-wn.eye.z);if((this.far?n<ef:n>ef+40)&&(this.far=!this.far,this.far?this.fv=this.ph.speed:(this.put(this.fv),this.resets--)),this.n--<=0&&(this.n=3,this.think(t*4,e)),this.far){let s=this.want;this.fv+=V(s-this.fv,-7*t,V(this.ph.d.pull(this.fv)-this.ph.d.drag(this.fv),0,this.race?7:2)*t),this.s+=this.fv*t*this.dir,!wn.race&&this.path.closed&&(this.s=(this.s+this.path.len)%this.path.len);return}this.ph.step(t,this.ctl)}note(t,e,n,s,r,a){let o=this.ph,l=t-o.x,c=e-o.z;if(Mi>=to||l*l+c*c>r*r)return;let h=this.path.at(this.s,kM),u=h.yaw+(this.dir<0?Math.PI:0),d=(t-h.x)*Math.sin(u)+(e-h.z)*Math.cos(u),f=d;for(let x=0;x<2&&Math.abs(d)>1;x++){let m=this.s+f*this.dir;this.path.at(this.path.closed?m:V(m,0,this.path.len-1),h),u=h.yaw+(this.dir<0?Math.PI:0),d=(t-h.x)*Math.sin(u)+(e-h.z)*Math.cos(u),f+=d}let p=(t-h.x)*Math.cos(u)-(e-h.z)*Math.sin(u);Math.abs(p)>this.limit+2.4||(bn[Mi]=f,gn[Mi]=p,Qa[Mi]=1.3*Math.abs(Math.sin(a-u)),cs[Mi++]=n*Math.sin(u)+s*Math.cos(u))}free(t,e,n){for(let s=0;s<=e;s+=8){let r=this.path.i(Math.round((this.s+s*this.dir)/this.path.step));if(t>(this.dir>0?this.room.hi[r]:-this.room.lo[r])+.05||t<(this.dir>0?this.room.lo[r]:-this.room.hi[r])-.05)return!1}for(let s=0;s<Mi;s++)if(Math.abs(gn[s]-t)<2.2+Qa[s]&&(Math.abs(bn[s])<5||bn[s]>0&&Math.abs(bn[s]-e)<9&&cs[s]<n-1||!this.race&&cs[s]<-1&&bn[s]>0&&bn[s]<25+(n-cs[s])*5))return!1;return!0}think(t,e){let n=this.path,s=this.ph,r=this.ctl,a=this.v,o=wn.race,l=this.race,c=this.dir,h=0;if(this.far){let w=this.line(this.s,this.shift,this.o);s.x=w.x,s.z=w.z,s.yaw=w.yaw,s.vx=Math.sin(w.yaw)*a,s.vz=Math.cos(w.yaw)*a,s.y=0}else{let w=this.idx,b=1e9;for(let N=-6;N<=14;N++){let G=this.idx+N*c,H=n.i(G),st=Math.hypot(n.p[H*2]-s.x,n.p[H*2+1]-s.z);st<b&&(b=st,w=G)}h=b;let R=n.i(w),L=n.yaw[R],k=(s.x-n.p[R*2])*Math.sin(L)+(s.z-n.p[R*2+1])*Math.cos(L);if(this.idx=w,this.s=(n.closed?w:V(w,0,n.n-1))*n.step+V(k,-n.step,n.step),!o&&n.closed){let N=n.len;(this.s<0||this.s>=N)&&(this.s=(this.s%N+N)%N,this.idx=Math.round(this.s/n.step))}}let u=n.i(Math.round((this.s+c*(3+a*.16))/n.step)),d=e?Math.min(this.prof[u],this.prof[n.i(Math.round(this.s/n.step))]):0,f=this.need>0;this.need=0,this.held=f,o&&l&&(d=Math.min(d*V(1+(o.dist-this.s)/900,this.band[0],this.band[1]),this.cap[u]),this.done&&(d*=.45),!n.closed&&this.s>n.len-26-a*1.6&&(d=0)),this.red=!1,this.stops&&e&&(d=this.lights(d,a));let p=14+a*(l?2:3.4);Mi=0;let x=wn.player;x&&this.note(x.x,x.z,x.vx,x.vz,p,x.yaw);for(let w of wn.cars)w!==this&&this.note(w.ph.x,w.ph.z,w.ph.vx,w.ph.vz,p,w.ph.yaw);for(let w of wn.cops)this.note(w.v.x,w.v.z,w.v.vx,w.v.vz,p,w.v.yaw);if(this.world.slabs&&!this.far)for(let w of this.world.slabs)this.note(w.x,w.z,w.vx,w.vz,p,w.yaw);let m=this.line(this.s,0,this.o),g=this.far?m.lat+this.shift:(s.x-m.x)*Math.cos(m.yaw)-(s.z-m.z)*Math.sin(m.yaw)+m.lat,y=l?m.lat+this.base*(this.s<260&&o?.7:.25):this.base;if(this.sideT-=t,this.busy=0,this.rl)for(let w=0;w<=1.2;w+=.3)this.busy=Math.max(this.busy,a*a*Math.abs(this.rl.curv[n.i(this.idx+Math.round(c*a*w/n.step))])/(this.mu*zs));let M=V(y,-this.limit,this.limit),_=-1;for(let w=0;w<Mi;w++)if(bn[w]>0&&Math.abs(gn[w]-M)<2.5+Qa[w]&&cs[w]<Math.max(a,d)-.5&&(_<0||bn[w]<bn[_])){let b=Math.max(.1,a-cs[w]);(bn[w]<(l?11:20)||bn[w]-5<b*(l?2.6:3.2)+(l?0:6+a*1.1))&&(_=w)}if(this.block=0,(_<0||!this.side)&&(this.back=!1),_>=0){let w=bn[_],b=gn[_],R=2.7+Qa[_],L=Math.max(0,cs[_]);this.block=w;let k=l&&(this.busy<.45||L<a-5);if(l||(this.wait=L<1.2&&!this.red&&(a<3||!this.lit)?this.wait+t:Math.max(0,this.wait-t*.3),k=this.side!==0||this.wait>(this.lit?3.5:1)&&!this.red),k){let N=b+R,G=b-R,H=this.free(N,w,Math.max(a,6)),st=this.free(G,w,Math.max(a,6));(this.side>0?!H:!(this.side<0)||!st)&&(this.sideT<=0||!this.side||(this.side>0?!H:!st))&&(this.side=H&&st?Math.abs(N-g)<Math.abs(G-g)?1:-1:H?1:st?-1:0,this.sideT=1.4),this.side&&(M=V(b+this.side*R,-this.limit,this.limit))}if(!this.side||Math.abs(g-b)<R-.7){let N=w-s.hl-2.4-(l?.6+L*.1:3+L*1),G=w-s.hl-3.4-Math.max(0,R-.5-Math.abs(g-b))*2.4;this.side&&!l&&(a<1.2&&G<-.4&&(this.back=!0),G>.8&&(this.back=!1)),d=Math.min(d,this.side&&!l?Math.max(2,L)+Math.sqrt(3*Math.max(0,G)):Math.sqrt(L*L+2*(l?5:2.6)*Math.max(0,N))*(N<0?.85:1)+(N<0?0:.3)),!this.side&&N<=0&&L<.5&&(d=0),!l&&!(this.side&&a<9)&&this.brakeFor(a,L,N)}}else if(this.wait=Math.max(0,this.wait-t),this.sideT<=0||!l){let w=!0;if(!l&&this.side)for(let b=0;b<Mi;b++)bn[b]>-8&&bn[b]<9&&Math.abs(gn[b]-y)<2.2&&(w=!1);w?this.side=0:M=this.lat}else this.side&&(M=this.lat);!l&&this.side&&(d=Math.min(d,8));for(let w=0;w<Mi;w++)if(bn[w]>0&&bn[w]<5+(a-cs[w])*1.5&&cs[w]<a-3&&Math.abs(g-gn[w])>1){let b=2.5+Qa[w];g>gn[w]&&M<gn[w]+b?M=Math.min(this.limit,gn[w]+b):g<gn[w]&&M>gn[w]-b&&(M=Math.max(-this.limit,gn[w]-b))}for(let w=0;w<Mi;w++)Math.abs(bn[w])<5.4&&(gn[w]>g+1&&M>gn[w]-2.5?M=Math.max(-this.limit,gn[w]-2.5):gn[w]<g-1&&M<gn[w]+2.5&&(M=Math.min(this.limit,gn[w]+2.5)));{let w=n.i(Math.round((this.s+c*(4+a*.7))/n.step)),b=this.room.lo[w],R=this.room.hi[w];M=c>0?V(M,b,R):V(M,-R,-b)}let E=Math.min(3,.1+a*(l||a>8?.3:.45)),S=this.ph.surf===2?1.6:4,T=M-m.lat-this.shift,A=Math.sign(T)*Math.min(E,Math.sqrt(1.4*S*Math.abs(T)),Math.abs(T)/t);this.move+=V(A-this.move,-S*t,S*t);{let w=this.rl?this.rl.slope[n.i(this.idx)]*a*c:0,b=Math.max(this.limit,Math.abs(m.lat));this.move=V(this.move,-Math.sqrt(1.4*S*Math.max(0,b+this.lat))-w,Math.sqrt(1.4*S*Math.max(0,b-this.lat))-w)}this.shift+=this.move*t,this.lat=m.lat+this.shift,this.want=d,!this.far&&this.drive(t,e,d,h,m,g)}brakeFor(t,e,n){if(t>e){let s=(t*t-e*e)/(2*Math.max(.25,n));s>(this.held?.7:1.4)&&(this.need=Math.max(this.need,Math.min(s,9)))}}lights(t,e){let n=1e9,s=null,r=this.path.len;for(let l of this.stops){let c=(l.s-this.s)*this.dir;this.path.closed&&(c=(c%r+r)%r),c<n&&(n=c,s=l)}if(this.lit=!!s&&n<45,!s||n>70)return t;let a=sf(s.k,s.across,wn.t);if(a===2||a===1&&n<e*e/7)return t;this.red=!0;let o=Math.max(0,n-1);return o<.4&&e<1.5?this.need=3:this.brakeFor(e,0,o),o<.4?0:Math.min(t,Math.sqrt(2*2.2*o))}drive(t,e,n,s,r,a){let o=this.ph,l=this.ctl,c=o.speed,h=o.surf===2,u=c>4&&o.vF>0,d=Math.abs(a)-this.limit-1.4,f=this.line(this.s+this.dir*V(1.5+c*(h?.3:.2),2,16),this.shift,this.q),p=u?Math.atan2(o.vx,o.vz):o.yaw,x=$l(f.yaw-o.yaw),m=u?Math.atan2(o.vS,o.vF):0,g=Math.atan(this.spec.wb*f.curv)+$l(f.yaw-p)*(h?1.1:.9)+V(Math.atan((this.lat-a)*(h?1.1:1.5)/(c+5)),-.5,.5),y=(h?.48:o.surf===1?.8:1.15)*zs,M=0;if(u){let T=this.line(this.s+this.dir*c*Jr.look,this.shift,this.q),A=h?Jr.ice:Jr.w,w=c*Math.sin(p-r.yaw)-this.move,b=c*c*T.curv/Math.max(.5,1-T.curv*(a-r.lat))-A*A*V(a-this.lat,-3,3)-Jr.d*A*V(w,-4,4),R=Math.atan2(o.vS+o.r*o.a,o.vF),L=R+Vu(V(b/y,-.93,.93),o.surf)-(o.r-c*T.curv)*(h?.03:Jr.yaw),k=V((c-Jr.lo)/10),N=V(g-(o.r-c*f.curv)*.12,R-.17,R+.17);g=it(N,L,k),M=Math.min(1,Math.max(Math.abs(b)*k,c*Math.abs(o.r))/y)}Math.abs(x)>.6&&(n=Math.min(n,11));{let T=Math.abs(this.lat-a);T>1&&(n*=V(1.06-T*.06,.8,1))}if(d>0&&(n=Math.min(n,Math.max(9,24-d*1.5))),d>0&&this.world.near){let T=Math.sin(o.yaw),A=Math.cos(o.yaw),w=this.world.near(o.x+T*7,o.z+A*7,8,zp);for(let b=0;b<w;b++){let R=zp[b];if(R.type===8||R.type>9)continue;let L=(R.x-o.x)*T+(R.z-o.z)*A,k=(R.x-o.x)*A-(R.z-o.z)*T;L>1&&Math.abs(k)<1.7&&(g-=(k>=0?1:-1)*.35*(1-L/18),n=Math.min(n,8))}}let _=0,E=0,S=n-c;if(this.race)_=S>0?V(S*.6,.12,1):0,E=S<-1.2?V(-S*(h?.12:.22),0,h?.6:1):0;else{let T=Math.sin(o.pitch)*zs,A=(this.need?Math.min(-this.need,S*.9):V(S*.9,-6,2))+T,w=o.d;if(n<.3&&c<1.5)E=c>.05&&o.vF>.6?.25:0;else if(A>-.4){{let b=A-T-o.ax;this.foot=V(this.foot+b*t*(b<0?2:c>3&&A>.3?.4:0),.7,1.4)}_=V((A+w.drag(c))/Math.max(1,w.pull(c))*this.foot,0,1)}else E=V(-A/(o.s.brk*zs),0,1)}if(this.race&&u&&!o.air&&Math.abs(x)<.8&&c>7){let T=a+c*Math.sin(p-r.yaw)*.9,A=Math.abs(T)-this.limit-.6;A>0&&T*a>0&&(_*=V(1-A*.8,.1,1),A>1.6&&c>8&&(E=Math.max(E,h?.12:.25)))}if(l.hand=!e||n<.3&&c<.7,o.air?(_=Math.min(_,.25),E=0,g=V(g,-.05,.05)):u&&Math.abs(m)>.45?(_=Math.min(_,.15),E=Math.max(E,Math.abs(m)>.9?.5:0),g=m*.38+$l(f.yaw-p)*.3):!h&&u&&M>.4?_*=Math.sqrt(Math.max(.04,1-M*M))*V(1.6-o.slip*4,.2,1):!h&&this.race&&o.slip>.14&&(_*=V(1.6-o.slip*4,.35,1)),l.wheel=V(g,-.6,.6),l.steer=0,e&&n>2&&c<1.4?this.stuck+=t:c>3&&(this.stuck=0),this.lost=e&&n>2&&(c<2.5||Math.abs(x)>1.3)?this.lost+t:0,this.rev<=0&&e&&n>2&&(this.stuck>1||Math.abs(x)>1.9&&this.stuck>.25)&&(this.rev=(Math.abs(x)>1?2.4:1.4)+.8*Math.min(3,this.tries),this.tries++,this.stuck=0),c>8&&(this.tries=0),this.rev>0&&(this.rev-=t,o.vF<-1&&Math.abs(x)<.5&&this.tries<2&&(this.rev=Math.min(this.rev,.3)),o.vF>1.5?(_=0,E=.8):(_=0,E=.9),l.steer=-(Math.abs(x)>.12?Math.sign(x):Math.sign(this.lat-a)||1)*.9,l.wheel=null,l.hand=!1),this.back&&this.rev<=0&&(_=0,E=o.vF<-1.6?0:.5,l.steer=l.wheel=0,l.hand=!1),l.throttle=_,l.brake=E,this.brk=E>.1||!e||n<.3&&c<1,this.done&&!this.path.closed){l.steer=l.wheel=0,l.throttle=0,l.brake=c>.6?1:0,l.hand=!0,this.brk=!0;return}(this.lost>10||s>34)&&(this.shift=this.rl?0:this.base,this.put(4))}};var ar=15397110,ai=9147548,kn=2369581,Kl=7031346,Fn=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Nt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i},we=(i,t,e,n,s,r,a,o=0,l=0,c=0)=>{let h=new ne(i,t,e);return l&&h.rotateX(l),c&&h.rotateZ(c),o&&h.rotateY(o),Fn(h.translate(n,s,r),a)},_i=(i,t,e,n,s,r,a,o=10)=>Fn(new ie(i,t,e,o).translate(n,s,r),a),hs=(i,t,e,n)=>{let s=new D(...i),r=new D(...t),a=r.clone().sub(s),o=new ne(e,a.length(),e);return o.applyQuaternion(new Me().setFromUnitVectors(new D(0,1,0),a.normalize())),s.add(r).multiplyScalar(.5),Fn(o.translate(s.x,s.y,s.z),n)},In=i=>me(i);function FM(){let t=[],e=r=>it(1.7,.35,Math.min(1,r/17)),n=[[1,1],[1,-1],[-1,-1],[-1,1]],s=[0,3.4,6.6,9.4,11.9,14.2,16.2,18.2,20.2,22];for(let r=0;r<s.length-1;r++){let a=s[r],o=s[r+1],l=e(a),c=e(o);n.forEach(([h,u],d)=>{let[f,p]=n[(d+1)%4];t.push(hs([h*l,a,u*l],[h*c,o,u*c],.13,ai),hs([h*l,a,u*l],[f*c,o,p*c],.06,ai),hs([h*c,o,u*c],[f*c,o,p*c],.06,ai))})}for(let[r,a]of[[14.2,4.2],[17.2,3.4],[20.2,2.6]])for(let o of[-1,1])t.push(hs([o*.3,r+.9,0],[o*a,r,0],.09,ai),hs([o*.3,r,.3],[o*a,r,0],.09,ai),hs([o*.3,r,-.3],[o*a,r,0],.09,ai),_i(.1,.1,.9,o*a,r-.45,0,4860960,6));return In(t)}var BM=[[14.2,4.2],[17.2,3.4],[20.2,2.6]].flatMap(([i,t])=>[[-t,i-.9],[t,i-.9]]);function OM(){let n=[],s=[];for(let a=0;a<3;a++){let o=n.length/3,l=a/3*6.2832;for(let c=0;c<=14;c++){let h=c/14,u=it(.55,2.1,Math.min(1,h*7))*(1-.86*Math.max(0,h-.14)),d=it(.5,.05,Math.pow(h,.45)),f=it(.6,.02,Math.sqrt(h));for(let p=0;p<8;p++){let x=p/8*6.2832,m=Math.cos(x)*u*.5+u*.2,g=Math.sin(x)*d*.5,y=m*Math.cos(f)-g*Math.sin(f),M=m*Math.sin(f)+g*Math.cos(f),_=.8+h*24;n.push(y*Math.cos(l)-_*Math.sin(l),y*Math.sin(l)+_*Math.cos(l),M)}}for(let c=0;c<14;c++)for(let h=0;h<8;h++){let u=o+c*8+h,d=o+c*8+(h+1)%8;s.push(u,d,u+8,d,d+8,u+8)}}let r=new se;return r.setAttribute("position",new $t(n,3)),r.setIndex(s),r.computeVertexNormals(),In([Fn(r,15659507),Fn(new Nn(1.15,16,10).scale(1,1,1.4),15001835)])}var HM=()=>In([Fn(new ie(1,1.9,48,18).translate(0,22,0),15133421),we(2.3,2.4,6.4,0,47,-1.4,14673128),_i(2.02,2.05,1.6,0,1.4,0,12728862,18)]);function VM(){let i=[_i(1.45,1.55,2.7,0,3.6,0,Kl,16),Fn(new Rs(1.75,1.1,16).translate(0,5.5,0),ar)];for(let e of[2.6,3.4,4.2])i.push(Fn(new Ke(1.54,.04,4,18).rotateX(Math.PI/2).translate(0,e,0),kn));let t=[[1,1],[1,-1],[-1,-1],[-1,1]];return t.forEach(([e,n],s)=>{let[r,a]=t[(s+1)%4];i.push(hs([e,0,n],[e*.95,2.3,n*.95],.14,kn),hs([e,.2,n],[r,2.1,a],.06,kn))}),In(i)}var GM=()=>In([we(1.5,1,1.1,0,.6,0,10134184),_i(.42,.42,.08,0,1.13,0,kn,14),we(.75,.03,.09,0,1.18,0,ai),we(.75,.03,.09,0,1.18,0,ai,Math.PI/2),...[-3,-2,-1,0,1,2,3].map(i=>we(1.3,.04,.03,0,.6+i*.11,.56,kn))]),WM=()=>In([_i(.05,.09,7,0,3.5,0,ai,6),...[2.2,3.6,5].map((i,t)=>we(1.7-t*.4,.05,.05,0,i+1,0,ai,t)),Fn(new Nn(.55,14,6,0,6.2832,0,1.1).rotateX(1.9).translate(0,1.7,.3),14672870)]),XM=()=>{let i=[we(2.1,.14,1.15,0,0,.57,9277588),we(2,.05,1.05,0,.09,.57,ar),we(2.1,.06,.06,0,1,1.12,kn)];for(let t of[-1,1])i.push(we(.06,.06,1.1,t*1.02,1,.57,kn));for(let t=0;t<9;t++)i.push(we(.03,.95,.03,-1+t*.25,.5,1.12,kn));return In(i)};function qM(){let i=[];for(let e=0;e<9;e++){let n=-2.4+(e+.5)*.5333333333333333,s=e%2?16777215:15790320;i.push(we(4.8/9,.05,1.5,n,0,.7,e%2?16777215:7368816,0,.42),we(4.8/9,.26,.03,n,-.42,1.38,s===16777215?16777215:7368816))}return In(i)}var YM=()=>In([_i(.07,.1,5.4,0,2.7,0,kn,8),hs([0,5.2,0],[0,5.5,3.4],.09,kn),we(.34,1.02,.26,0,5.05,3.3,1382427),we(.32,.95,.24,.16,2.7,0,1382427)]),$M=()=>{let i=[];for(let t=0;t<4;t++)i.push(we(1.7,.04,.1,0,.45,-.18+t*.13,Kl));for(let t=0;t<3;t++)i.push(we(1.7,.1,.04,0,.62+t*.14,.3+t*.03,Kl));for(let t of[-1,1])i.push(we(.06,.45,.5,t*.7,.22,0,kn),we(.06,.55,.05,t*.7,.68,.36,kn));return i.push(we(1.6,.05,.4,0,.5,0,ar)),In(i)},ZM=()=>In([_i(.12,.15,.6,0,.3,0,11740956),Fn(new Nn(.13,10,6).translate(0,.62,0),11740956),Fn(new ie(.06,.06,.42,8).rotateZ(Math.PI/2).translate(0,.42,0),14209732),_i(.12,.13,.06,0,.75,0,ar)]);function KM(){let i=[[-2.15,.62,.8],[-2.05,.92,.84],[-1.45,1,.88],[-.95,1.42,.72],[.15,1.46,.72],[.85,1.02,.87],[1.8,.9,.86],[2.15,.62,.78]],t=[],e=[],n=[.9,.9,.9],s=[.86,.9,.95],r=[.03,.04,.05],a=(h,u,d,f)=>{t.push(...h,...u,...d),e.push(...f,...f,...f)},o=(h,u,d,f,p)=>{a(h,u,d,p),a(h,d,f,p)};for(let h=0;h<i.length-1;h++){let[u,d,f]=i[h],[p,x,m]=i[h+1],g=Math.min(d,.95),y=Math.min(x,.95);o([-f,d,u],[-m,x,p],[m,x,p],[f,d,u],s);for(let M of[-1,1]){let _=(E,S,T,A,w)=>M>0?o(E,S,T,A,w):o(E,A,T,S,w);_([M*.88,.25,u],[M*.9,g,u],[M*.9,y,p],[M*.88,.25,p],n),(d>.95||x>.95)&&_([M*.9,g,u],[M*f,d,u],[M*m,x,p],[M*.9,y,p],r)}}o([-.88,.25,2.15],[.88,.25,2.15],[.78,.62,2.15],[-.78,.62,2.15],n),o([.88,.25,-2.15],[-.88,.25,-2.15],[-.8,.62,-2.15],[.8,.62,-2.15],n);let l=new se;l.setAttribute("position",new $t(t,3)),l.setAttribute("color",new $t(e,3)),l.computeVertexNormals();let c=[];for(let h of[1.35,-1.35])for(let u of[-1,1])c.push(Fn(new ie(.33,.33,.22,14).rotateZ(Math.PI/2).translate(u*.82,.33,h),1052947),Fn(new ie(.2,.2,.235,10).rotateZ(Math.PI/2).translate(u*.82,.33,h),10133670));return In([l,...c])}var JM=()=>{let i=[];for(let e=0;e<40;e++)i.push(we(1.9,.07,.3,Math.sin(e*7)*.03,.62,e*14/40,e%3?Kl:5914154));for(let e=0;e<5;e++)for(let n of[-1,1])i.push(_i(.11,.13,2.4,n*.95,.1,e*3.3,4863012,7),_i(.13,.13,.06,n*.95,1.33,e*3.3,ar,7));return i.push(we(.5,.05,14,-.6,.67,14/2-.2,ar)),In(i)};function jM(){let i=[],t=[];for(let r=0;r<=16;r++){let a=r/16,o=Math.pow(Math.sin(Math.PI*Math.min(1,.1+a*.9)),.6);for(let l=0;l<=10;l++){let c=Math.PI*(l/10);i.push(Math.cos(c)*.75*o,Math.sin(c)*.55*(.6+.4*o)+l%2*.02,(a-.5)*3.8)}}for(let r=0;r<16;r++)for(let a=0;a<10;a++){let o=r*11+a;t.push(o,o+1,o+10+1,o+1,o+10+2,o+10+1)}let s=new se;return s.setAttribute("position",new $t(i,3)),s.setIndex(t),s.computeVertexNormals(),In([Fn(s,11028526),we(.08,.1,3.7,0,.56,0,15328472)])}var QM=()=>{let i=[];for(let t=0;t<12;t++)for(let e of[-1,1])i.push(we(.2,2,.06,-1.1+t*.2,1.2,e*1.1,t%2?16777215:14869218),we(.06,2,.2,e*1.2,1.2,-1.1+t*.2,t%2?16777215:14869218));for(let t of[-1,1])i.push(we(1.55,.09,2.7,t*.66,2.5,0,ar,0,0,-t*.45),we(.14,.14,3,t*.9,.09,0,kn));return i.push(_i(.08,.08,1.2,.7,2.9,.5,kn,8),we(.75,1.6,.05,0,1.05,1.15,3811872),we(.5,.4,.05,0,1.45,1.18,16767392)),In(i)};function t_(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.fillStyle="#c4270f",t.fillRect(0,0,256,128),t.fillStyle="#f4f4f0";for(let n=0;n<3;n++){let s=20+n*76;t.beginPath(),t.moveTo(s,10),t.lineTo(s+30,10),t.lineTo(s+66,64),t.lineTo(s+30,118),t.lineTo(s,118),t.lineTo(s+36,64),t.fill()}let e=new yn(i);return e.colorSpace=Re,e.anisotropy=4,e}var Jl=class{constructor(t,e,n){let s=this.mat=Xn({vertexColors:!0,roughness:.78,side:pe}),r=tn(77),a=new Gt,o=new Me,l=new D(0,1,0),c=new Nt,h=0,u=(b,R,L=!0,k=s)=>{if(!R.length)return null;let N=new _e(b,k,R.length);return R.forEach((G,H)=>{N.setMatrixAt(H,a.compose(new D(G[0],G[1],G[2]),o.setFromAxisAngle(l,G[3]||0),new D().setScalar(G[4]||1))),G[5]!==void 0&&N.setColorAt(H,c.set(G[5]))}),N.castShadow=L,N.receiveShadow=!0,N.computeBoundingSphere(),t.add(N),h+=b.attributes.position.count/3*R.length,N};u(FM(),e.pylons.map(b=>[b.x,b.y,b.z,b.yaw]));let d=[];for(let b=0;b<e.pylons.length-1;b++){let R=e.pylons[b],L=e.pylons[b+1],k=Math.hypot(R.x-L.x,R.z-L.z);if(!(k>190))for(let[N,G]of BM){let H=[R.x+Math.cos(R.yaw)*N,R.y+G,R.z-Math.sin(R.yaw)*N],st=[L.x+Math.cos(L.yaw)*N,L.y+G,L.z-Math.sin(L.yaw)*N],J=H;for(let dt=1;dt<=14;dt++){let pt=dt/14,Y=[it(H[0],st[0],pt),it(H[1],st[1],pt)-4*pt*(1-pt)*k*.028,it(H[2],st[2],pt)];d.push(...J,...Y),J=Y}}}let f=new se;f.setAttribute("position",new $t(d,3)),t.add(new ll(f,new Ca({color:1777444}))),this.turbines=e.turbines,u(HM(),this.turbines.map(b=>[b.x,b.y,b.z,b.yaw])),this.blades=new _e(OM(),s,this.turbines.length),this.blades.frustumCulled=!1,t.add(this.blades),u(JM(),e.jetties.map(b=>[b.x,0,b.z,b.yaw])),u(jM(),e.jetties.map(b=>[b.x+Math.cos(b.yaw)*2.6+Math.sin(b.yaw)*5,.02,b.z-Math.sin(b.yaw)*2.6+Math.cos(b.yaw)*5,b.yaw+.3])),u(QM(),e.huts.map((b,R)=>[b.x,0,b.z,b.yaw,1,[12075306,3104646,4156234,13081146][R%4]]));let p=new Pe(1.7,.85).translate(0,1.5,0);this.signs=[u(p,e.signs.map(b=>[b.x,b.y,b.z,b.yaw]),!1,Xn({map:t_(),roughness:.5})),u(In([we(1.74,.89,.04,0,1.5,-.04,5988711),we(.07,1.9,.05,-.6,.6,-.08,ai),we(.07,1.9,.05,.6,.6,-.08,ai)]),e.signs.map(b=>[b.x,b.y,b.z,b.yaw]),!1)];let x=[],m=[],g=[],y=[],M=[],_=[13121309,2845261,2774934,14129700];for(let b of e.boxes){if(!b.solid)continue;let R=b.x1-b.x0,L=b.z1-b.z0,k=b.y+b.h,N=r();N<.3?x.push([b.x1-3,k,b.z1-3,r()]):N<.55&&g.push([b.x1-1.5,k,b.z1-1.5,r()*6]);let G=1+Math.floor(r()*3);for(let pt=0;pt<G;pt++)m.push([b.x1-2,k,b.z0+2+pt*2.2,Math.PI/2]);let H=b.seed*7.13%1,st=b.seed*3.77%1,J=(b.x0+b.x1)/2,dt=(b.z0+b.z1)/2;for(let[pt,Y,mt,Et,W]of[[R,L,0,0,1],[R,L,Math.PI,0,-1],[L,R,Math.PI/2,1,0],[L,R,-Math.PI/2,-1,0]]){let et=J+Et*(R/2+6),vt=dt+W*(L/2+6);if(e.inBuilding(et,vt,0))continue;let xt=(zt,Bt,Ot)=>[J+Et*(R/2+Ot)+(Et?0:zt),Bt,dt+W*(L/2+Ot)+(Et?zt:0),mt];if(H<.5&&b.h>11){let zt=Math.max(1,Math.floor(pt/(2.4+st*1.8))),Bt=pt/zt;for(let Ot=1;Ot<Math.min(7,(b.h-5.6)/3.3-.2);Ot++)for(let te=1;te<zt-1;te+=3)r()<.55*n&&y.push([...xt(-pt/2+(te+.5)*Bt,b.y+4.2+Ot*3.3+.5,0),Math.min(1,Bt/2.2)])}if(b.h>7){let zt=Math.ceil(-pt/12),Bt=Math.floor(pt/12);for(let Ot=zt;Ot<Bt;Ot++)r()<.45&&M.push([...xt(Ot*6+3,b.y+3.15,0),1,_[Math.floor(r()*4)]])}}}u(VM(),x),u(GM(),m,!1),u(WM(),g,!1),u(XM(),y,!1),u(qM(),M,!1);let E=Lt.h,S=[],T=[],A=[];for(let b=0;b<=Lt.nx;b++)for(let R=0;R<=Lt.nz;R++){let L=Lt.gx+b*Lt.pitch,k=Lt.gz+R*Lt.pitch;S.push([L+8.9,E,k+9,-Math.PI/2],[L-8.9,E,k-9,Math.PI/2]),b<Lt.nx&&(T.push([L+32,E,k+9.9,0],[L+56,E,k-9.9,Math.PI]),A.push([L+14,E,k+8.7,r()*6]))}this.tl=S,this.be=T,this.hy=A,this.lights=u(YM(),S),this.benches=u($M(),T,!1),this.hydrants=u(ZM(),A,!1),this.parked=u(KM(),e.parked.map((b,R)=>[b.x,E,b.z,b.yaw,1,[9183002,2637918,3817285,10133670,3232831][R%5]]));let w=new _e(new Nn(.1,6,4),new ve({color:16777215}),S.length*6);this.bulb=w,S.forEach((b,R)=>{let L=Math.sin(b[3]),k=Math.cos(b[3]);for(let N=0;N<3;N++)w.setMatrixAt(R*3+N,a.makeTranslation(b[0]+L*3.44,E+5.36-N*.31,b[2]+k*3.44));for(let N=0;N<3;N++)w.setMatrixAt((S.length+R)*3+N,a.makeTranslation(b[0],E+3.01-N*.31,b[2]-L*.34))}),w.computeBoundingSphere(),t.add(w),this.phase=-1,this.M=a,this.tris=h,this.counts={pylons:e.pylons.length,balconies:y.length,awnings:M.length,parked:e.parked.length,huts:e.huts.length,jetties:e.jetties.length,signs:e.signs.length}}update(t){let e=new Ye(0,0,0,"YXZ"),n=new Me,s=new D(1,1,1),r=new D;this.turbines.forEach((h,u)=>{this.blades.setMatrixAt(u,this.M.compose(r.set(h.x+Math.sin(h.yaw)*2.8,h.y+47,h.z+Math.cos(h.yaw)*2.8),n.setFromEuler(e.set(0,h.yaw,t*.9+u)),s))}),this.blades.instanceMatrix.needsUpdate=!0;let a=Math.floor(t/nf)%8;if(a===this.phase)return;this.phase=a;let o=new Nt,l=[[7,.5,.3],[6,3.6,.3],[.4,6,1.8]],c=[[.12,.02,.02],[.12,.08,.02],[.02,.12,.05]];for(let h=0;h<this.bulb.count;h++){let u=h%3,d=this.bulb.count/2,f=sf(h%d/6|0,h>=d,t);this.bulb.setColorAt(h,o.setRGB(...(f===u?l:c)[u]))}this.bulb.instanceColor.needsUpdate=!0}};var jl=class{constructor(t,e,n,s,r){this.r=t,this.scene=e,this.U=n,this.rate=r,this.on=!0,this.face=0,this.credit=0,this.full=!0,this.rt=new kr(s,{type:We,generateMipmaps:!0,minFilter:un}),this.none=new kr(4),this.cc=new Ra(.4,2600,this.rt),this.cc.coordinateSystem=t.coordinateSystem,this.cc.updateCoordinateSystem(),n.tDyn.value=this.rt.texture}update(t,e,n,s,r){let a=this.U;if(a.uDyn.value=this.on?1:0,!this.on){this.full=!0;return}this.credit+=this.rate;let o=this.full?6:Math.floor(this.credit);if(this.credit%=1,!o)return;this.full=!1;let l=a.uRefl.value,c=this.r.getRenderTarget(),h=s.map(d=>d.visible),u=r.map(d=>d.count);for(s.forEach(d=>{d.visible=!1}),r.forEach(d=>{d.count=Math.min(d.count,160)}),a.uRefl.value=0,a.tDyn.value=this.none.texture,a.uDyn.value=0,this.cc.position.set(t,e,n),this.cc.updateMatrixWorld(!0);o--;){let d=this.face;this.face=(d+1)%6,this.rt.texture.generateMipmaps=o===0,this.r.setRenderTarget(this.rt,d),this.r.clear(),this.r.render(this.scene,this.cc.children[d])}s.forEach((d,f)=>{d.visible=h[f]}),r.forEach((d,f)=>{d.count=u[f]}),a.uRefl.value=l,this.r.setRenderTarget(c),a.tDyn.value=this.rt.texture,a.uDyn.value=1}};var oi={dawn:{name:"Golden dawn",az:-2.2,el:.2,sun:[1,.66,.36],sunI:4.6,zen:[.13,.27,.56],hor:[.86,.6,.46],fog:[.62,.55,.58],fogD:55e-5,env:.8,exp:.95,cloud:.55,night:0,vol:1,grade:{lift:[.006,.012,.03],gamma:[1,1,.98],gain:[1.08,1,.92],sat:1.12,con:1.08}},noon:{name:"Clear noon",bright:.62,az:-.9,el:.55,sun:[1,.94,.84],sunI:4.2,zen:[.09,.24,.62],hor:[.62,.76,.92],fog:[.6,.73,.87],fogD:4e-4,env:.8,exp:.78,cloud:.42,night:0,vol:.45,grade:{lift:[0,.004,.012],gamma:[1,1,1.02],gain:[1.02,1,1],sat:1.14,con:1.1}},dusk:{name:"Crimson dusk",bright:.42,az:2.5,el:.13,sun:[1,.42,.2],sunI:4.4,zen:[.1,.13,.36],hor:[.95,.42,.32],fog:[.5,.34,.42],fogD:7e-4,env:.75,exp:1.1,cloud:.62,night:.12,vol:1.2,grade:{lift:[.012,.006,.035],gamma:[1,.98,1.02],gain:[1.08,.97,.96],sat:1.15,con:1.08}},night:{name:"Polar night",az:.8,el:.5,sun:[.55,.7,1],sunI:.75,zen:[.006,.014,.04],hor:[.03,.07,.12],fog:[.028,.055,.09],fogD:7e-4,env:1,exp:1.75,cloud:.25,night:1,vol:.5,grade:{lift:[0,.008,.022],gamma:[.98,1,1.04],gain:[.96,1,1.08],sat:1.1,con:1.06}}},e_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",n_=`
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
}`,Ql=class{constructor(t,e){this.r=t,this.scene=e,this.rt=new nn(2048,1024,{type:We,depthBuffer:!1,wrapS:vn,generateMipmaps:!1}),this.rt.texture.mapping=Sa,this.pm=new As(t);let n=()=>({value:new D});this.mat=new $e({vertexShader:e_,fragmentShader:n_,depthTest:!1,uniforms:{zen:n(),hor:n(),sunC:n(),sunD:n(),fogC:n(),cloud:{value:0},night:{value:0},hdr:{value:0},hRot:{value:0},hGain:{value:1},tH:{value:null}}}),this.fs=new Xt(new Pe(2,2),this.mat),this.fs.frustumCulled=!1,this.cam=new Ri,this.dome=new Xt(new Nn(1,48,24),new $e({side:fn,depthWrite:!1,fog:!1,uniforms:{t:{value:this.rt.texture},sunD:this.mat.uniforms.sunD,sunC:this.mat.uniforms.sunC,night:this.mat.uniforms.night,time:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( viewMatrix ) * position * 100., 1. ); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 sunD, sunC; uniform float night, time;
        float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
        void main(){ vec3 n = normalize( d ); vec2 u = vec2( atan( n.z, n.x ) * .15915494 + .5, asin( n.y ) * .31830989 + .5 );
          vec3 c = textureLod( t, u, 0. ).rgb; float mu = dot( n, sunD );
          c += sunC * smoothstep( .99985, .99993, mu ) * mix( 40., 5., night ) * smoothstep( -.01, .02, n.y );
          if( night > .5 && n.y > .02 ){ vec3 q = n * 190., i = floor( q ); float s = h( i );
            c += step( .9965, s ) * smoothstep( .45, .0, length( fract( q ) - .5 ) ) * ( .5 + .5 * sin( time * 2. + s * 9000. ) ) * ( .6 + 1.6 * h( i + 3. ) ) * smoothstep( .02, .2, n.y ); }
          gl_FragColor = vec4( c, 1. ); }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=50,e.add(this.dome)}set(t,e){let n=this.mat.uniforms;if(n.hdr.value=e?1:0,e){t.el=Math.max(.12,Math.min(.75,e.el)),n.tH.value=e.tex,n.hRot.value=(e.phi-(Math.PI/2-t.az))/(Math.PI*2);let a=n.hGain.value=t.bright/e.mean;t.fog=e.horizon.map(o=>Math.min(1,o*a*.9))}let s=Math.cos(t.el);n.sunD.value.set(Math.sin(t.az)*s,Math.sin(t.el),Math.cos(t.az)*s),n.zen.value.fromArray(t.zen),n.hor.value.fromArray(t.hor),n.sunC.value.fromArray(t.sun),n.fogC.value.fromArray(t.fog),n.cloud.value=t.cloud,n.night.value=t.night;let r=this.r.getRenderTarget();return this.r.setRenderTarget(this.rt),this.r.render(this.fs,this.cam),this.r.setRenderTarget(r),this.env&&this.env.dispose(),this.env=this.pm.fromEquirectangular(this.rt.texture),this.scene.environment=this.env.texture,this.scene.environmentIntensity=t.env,n.sunD.value}};var tc=class{constructor(t,e){let n=new Float32Array(e*3),s=new Float32Array(e);for(let a=0;a<e*3;a++)n[a]=Math.random();for(let a=0;a<e;a++)s[a]=Math.random();let r=new se;r.setAttribute("position",new ee(n,3)),r.setAttribute("s",new ee(s,1)),this.m=new $e({transparent:!0,depthWrite:!1,uniforms:{uTime:mn.uTime,c:{value:new D},col:mn.uSnowLit,h:{value:500},vel:{value:new D}},vertexShader:`uniform float uTime, h; uniform vec3 c, vel; attribute float s; varying float a;
        void main(){ vec3 B = vec3( 46., 26., 46. ); vec3 w = position * B + vec3( 1.6, -2.4 - s * 1.6, .9 ) * uTime + vec3( sin( uTime * .9 + s * 40. ), 0., cos( uTime * .7 + s * 60. ) ) * .5;
          vec3 q = mod( w - c + B * .5, B ) - B * .5 + c; vec4 m = viewMatrix * vec4( q, 1. ); gl_Position = projectionMatrix * m;
          float d = - m.z; a = smoothstep( 23., 12., d ) * smoothstep( .8, 2.5, d ) * .75; gl_PointSize = clamp( h * ( .018 + s * .03 ) / d, 1., 14. ); }`,fragmentShader:"uniform vec3 col; varying float a; void main(){ float r = length( gl_PointCoord - .5 ); gl_FragColor = vec4( col, a * smoothstep( .5, .12, r ) ); }"}),this.o=new Ia(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=60,t.add(this.o)}},Us=class{constructor(t,e,n=420){this.max=n,this.i=0,this.p=new Float32Array(n*3),this.d=new Float32Array(n*3),this.v=new Float32Array(n*3),this.life=new Float32Array(n),this.ttl=new Float32Array(n).fill(1),this.sz=new Float32Array(n),this.al=new Float32Array(n);let s=new se;s.setAttribute("position",new ee(this.p,3)),s.setAttribute("d",new ee(this.d,3)),this.m=new $e({transparent:!0,depthWrite:!1,uniforms:{t:{value:e},col:mn.uSnowLit,h:{value:500}},vertexShader:"attribute vec3 d; uniform float h; varying float a, r; void main(){ vec4 m = viewMatrix * vec4( position, 1. ); gl_Position = projectionMatrix * m; a = d.y * smoothstep( .6, 2.5, - m.z ); r = d.z; gl_PointSize = d.y <= 0. ? 0. : min( h * d.x / max( - m.z, .5 ), 260. ); }",fragmentShader:"uniform sampler2D t; uniform vec3 col; varying float a, r; void main(){ vec2 p = gl_PointCoord - .5; float c = cos( r ), s = sin( r ); float k = texture2D( t, vec2( c*p.x - s*p.y, s*p.x + c*p.y ) + .5 ).a; gl_FragColor = vec4( col, k * a ); }"}),this.o=new Ia(s,this.m),this.o.frustumCulled=!1,this.o.renderOrder=61,t.add(this.o)}emit(t,e,n,s,r,a,o,l,c){let h=this.i=(this.i+1)%this.max,u=h*3;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.v[u]=s,this.v[u+1]=r,this.v[u+2]=a,this.life[h]=this.ttl[h]=c,this.sz[h]=o,this.al[h]=l,this.d[u+2]=Math.random()*6.28}update(t){let e=Math.exp(-1.6*t);for(let n=0;n<this.max;n++){let s=n*3;if(this.life[n]<=0){this.d[s+1]=0;continue}this.life[n]-=t;let r=1-this.life[n]/this.ttl[n];this.v[s]*=e,this.v[s+2]*=e,this.v[s+1]-=(this.g??3.2)*t,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t,this.d[s]=this.sz[n]*(.4+r*1.9),this.d[s+1]=this.al[n]*(1-r)*Math.min(1,r*12)}this.o.geometry.attributes.position.needsUpdate=this.o.geometry.attributes.d.needsUpdate=!0}},ec=class{constructor(t,e=2600){this.n=e,this.i=0,this.last=[];let n=new se,s=[];for(let a=0;a<e;a++){let o=a*4;s.push(o,o+2,o+1,o+1,o+2,o+3)}let r=a=>{let o=new ee(new Float32Array(e*4*a),a);return o.setUsage(Rl),o};this.p=r(3),this.d=r(4),n.setAttribute("position",this.p),n.setAttribute("d",this.d),n.setIndex(new ee(new Uint32Array(s),1)),this.o=new Xt(n,new $e({transparent:!0,depthWrite:!1,side:pe,blending:Ss,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec4 d; varying vec4 v; varying float z; void main(){ v = d; vec4 m = viewMatrix * vec4( position, 1. ); z = - m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 v; varying float z; // v: across -1..1, distance along, darkness, surface
        float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.99, 78.23 ) ) ) * 43758.55 ); }
        float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
        void main(){ float a = abs( v.x ), edge = smoothstep( 1., .72, a ), k; vec3 t;
          if( v.w < .5 ){ float rib = .55 + .45 * smoothstep( .15, .45, abs( fract( v.x * 2.5 ) - .5 ) * 2. ); k = edge * rib * ( .55 + .6 * n( vec2( v.x * 9., v.y * 2.2 ) ) ) * ( .7 + .3 * n( vec2( v.x * 30., v.y * 14. ) ) ); t = vec3( 1., .98, .95 ); }
          else if( v.w < 1.5 ){ float tr = .75 + .25 * step( .5, fract( v.y * 7. + a * 1.4 ) ); k = edge * tr * ( .8 + .3 * n( vec2( v.x * 5., v.y * 3. ) ) ) + .35 * smoothstep( .7, .85, a ) * smoothstep( 1., .9, a ); t = vec3( 1., .86, .66 ); }
          else { k = edge * smoothstep( .35, .8, n( vec2( v.x * 16., v.y * .8 ) ) ); t = vec3( .9, .75, .6 ); }
          k *= v.z * smoothstep( 170., 60., z ); gl_FragColor = vec4( 1. - clamp( k, 0., .93 ) * t, 1. ); }`})),this.o.frustumCulled=!1,this.o.renderOrder=55,t.add(this.o)}add(t,e,n,s,r,a,o,l,c=1,h=.13){let u=this.last[t];if(!l){this.last[t]=null;return}if(u&&Math.hypot(e-u.x,s-u.z)<.4)return;let d={x:e,y:n+.03,z:s,lx:r*h,lz:a*h,dark:o,s:(u?u.s:0)+(u?Math.hypot(e-u.x,s-u.z):0),surf:c};if(u&&Math.hypot(e-u.x,s-u.z)<6){let f=this.i*4,p=this.p,x=this.d;this.i=(this.i+1)%this.n,p.setXYZ(f,u.x-u.lx,u.y,u.z-u.lz),p.setXYZ(f+1,u.x+u.lx,u.y,u.z+u.lz),p.setXYZ(f+2,e-d.lx,d.y,s-d.lz),p.setXYZ(f+3,e+d.lx,d.y,s+d.lz),x.setXYZW(f,-1,u.s,u.dark,c),x.setXYZW(f+1,1,u.s,u.dark,c),x.setXYZW(f+2,-1,d.s,o,c),x.setXYZW(f+3,1,d.s,o,c),p.addUpdateRange(f*3,12),x.addUpdateRange(f*4,16),p.needsUpdate=x.needsUpdate=!0}this.last[t]=d}clear(){this.last=[]}};var i_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }",jr=(i,t,e={})=>new $e({vertexShader:i_,fragmentShader:i,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,blending:Si}),re=i=>({value:i}),nc=class{constructor(t,e){this.r=t,this.on={ao:1,vol:1,blur:1,bloom:1,grade:1},this.scene=new Ci,this.cam=new Ri,this.quad=new Xt(new Pe(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.prev=new Gt,this.vp=new Gt,this.first=!0,this.fx=jr(`#include <packing>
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
      }`,{tD:re(null),tS:re(null),iVP:re(new Gt),sM:re(new Gt),cam:re(new D),sunD:re(new D),lp:re(new D),ld:re(new D),P:re(new Se),px:re(new gt),time:re(0),uAO:re(1),uVol:re(1),lampI:re(0),hasS:re(0)},{AO_N:e.ao,VOL_N:e.vol}),this.blur=jr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec4 c = texture2D( t, vUv ); vec3 s = c.rgb; float w = 1.;
      for( int y = -2; y <= 1; y ++ ) for( int x = -2; x <= 1; x ++ ){ vec4 k = texture2D( t, vUv + ( vec2( float( x ), float( y ) ) + .5 ) * px * 1.5 ); float g = max( 0., 1. - abs( k.a - c.a ) / ( c.a * .06 + .12 ) ); s += k.rgb * g; w += g; }
      gl_FragColor = vec4( s / w, c.a ); }`,{t:re(null),px:re(new gt)}),this.down=jr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3( 0. ); for( int i = 0; i < 4; i ++ ){ vec2 o = vec2( i == 0 || i == 2 ? -1. : 1., i < 2 ? -1. : 1. ); c += min( texture2D( t, vUv + o * px ).rgb, vec3( 24. ) ); } c *= .25;
      float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * ( th > 0. ? smoothstep( th, th * 2.4, l ) : 1. ), 1. ); }`,{t:re(null),px:re(new gt),th:re(0)}),this.up=jr("varying vec2 vUv; uniform sampler2D t, t2; uniform vec2 px; void main(){ vec3 c = texture2D( t2, vUv ).rgb, s = vec3( 0. ); for( int y = -1; y <= 1; y ++ ) for( int x = -1; x <= 1; x ++ ) s += texture2D( t, vUv + vec2( float( x ), float( y ) ) * px ).rgb; gl_FragColor = vec4( c * .55 + s / 9. * .75, 1. ); }",{t:re(null),t2:re(null),px:re(new gt)}),this.comp=jr(`varying vec2 vUv; uniform sampler2D tC, tF, tB, tD; uniform mat4 iVP, pVP; uniform vec3 sunC, lift, gam, gain; uniform float ex, sat, con, uBlur, uGrade, vol, str, bl, hurt; uniform vec2 res;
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
      }`,{tC:re(null),tF:re(null),tB:re(null),tD:re(null),iVP:re(new Gt),pVP:re(new Gt),sunC:re(new D),lift:re(new D),gam:re(new D(1,1,1)),gain:re(new D(1,1,1)),ex:re(1),sat:re(1),con:re(1),uBlur:re(1),uGrade:re(1),vol:re(1),str:re(1),bl:re(.09),hurt:re(0),res:re(new gt)},{MB_N:e.mb}),this.aa=jr(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; float L( vec3 c ){ return dot( c, vec3( .299, .587, .114 ) ); }
      void main(){ vec3 m = texture2D( t, vUv ).rgb; vec3 a = texture2D( t, vUv + vec2( -.5, -.5 ) * px ).rgb, b = texture2D( t, vUv + vec2( .5, -.5 ) * px ).rgb, c = texture2D( t, vUv + vec2( -.5, .5 ) * px ).rgb, d = texture2D( t, vUv + vec2( .5, .5 ) * px ).rgb;
        float lm = L( m ), la = L( a ), lb = L( b ), lc = L( c ), ld = L( d ), lo = min( lm, min( min( la, lb ), min( lc, ld ) ) ), hi = max( lm, max( max( la, lb ), max( lc, ld ) ) );
        vec2 g = vec2( - ( ( la + lb ) - ( lc + ld ) ), ( la + lc ) - ( lb + ld ) ); float r = max( ( la + lb + lc + ld ) * .03, .008 ); g = clamp( g / ( min( abs( g.x ), abs( g.y ) ) + r ), -7., 7. ) * px;
        vec3 A = .5 * ( texture2D( t, vUv - g / 6. ).rgb + texture2D( t, vUv + g / 6. ).rgb ), B = A * .5 + .25 * ( texture2D( t, vUv - g * .5 ).rgb + texture2D( t, vUv + g * .5 ).rgb ); float lB = L( B );
        vec3 o = lB < lo || lB > hi ? A : B; if( hi - lo < .04 ) o = m + ( m - ( a + b + c + d ) * .25 ) * .5; gl_FragColor = vec4( o, 1. ); }`,{t:re(null),px:re(new gt)})}resize(t,e,n){t=Math.max(16,t|0),e=Math.max(16,e|0),this.w=t,this.h=e;for(let a of["main","f1","f2","ldr","b0","b1","b2","b3","u2","u1","u0"])this[a]&&this[a].dispose();let s=(a,o,l={})=>new nn(Math.max(2,a|0),Math.max(2,o|0),{type:We,depthBuffer:!1,...l}),r=new Br(t,e,is);this.main=s(t,e,{depthBuffer:!0,depthTexture:r,samples:n}),this.f1=s(t/2,e/2),this.f2=s(t/2,e/2),this.ldr=s(t,e,{type:pi}),this.b0=s(t/4,e/4),this.b1=s(t/8,e/8),this.b2=s(t/16,e/16),this.b3=s(t/32,e/32),this.u2=s(t/16,e/16),this.u1=s(t/8,e/8),this.u0=s(t/4,e/4),this.first=!0}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n,s){let r=this.fx.uniforms,a=this.comp.uniforms,o=this.on,l=t.projectionMatrix.elements;this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.first&&(this.prev.copy(this.vp),this.first=!1),r.iVP.value.copy(this.vp).invert(),r.tD.value=this.main.depthTexture,r.cam.value.copy(t.position),r.sunD.value.copy(s.sunD),r.P.value.set(t.near,t.far,1/l[0],1/l[5]),r.px.value.set(2/this.w,2/this.h),r.time.value=s.time,r.uAO.value=o.ao,r.uVol.value=o.vol;let c=e.shadow.map;if(r.hasS.value=c&&e.castShadow?1:0,c&&(r.tS.value=c.texture),r.sM.value.copy(e.shadow.matrix),r.lampI.value=s.lampI,r.lp.value.copy(s.lp),r.ld.value.copy(s.ld),this.pass(this.fx,this.f1),this.blur.uniforms.t.value=this.f1.texture,this.blur.uniforms.px.value.set(2/this.w,2/this.h),this.pass(this.blur,this.f2),o.bloom){let h=(d,f,p,x)=>{let m=this.down.uniforms;m.t.value=d.texture,m.px.value.set(1/d.width,1/d.height),m.th.value=x,this.pass(this.down,f)};h(this.main,this.b0,0,1.1/n.exp),h(this.b0,this.b1),h(this.b1,this.b2),h(this.b2,this.b3);let u=(d,f,p)=>{let x=this.up.uniforms;x.t.value=d.texture,x.t2.value=f.texture,x.px.value.set(1/d.width,1/d.height),this.pass(this.up,p)};u(this.b3,this.b2,this.u2),u(this.u2,this.b1,this.u1),u(this.u1,this.b0,this.u0)}a.tC.value=this.main.texture,a.tF.value=this.f2.texture,a.tB.value=this.u0.texture,a.tD.value=this.main.depthTexture,a.iVP.value.copy(r.iVP.value),a.pVP.value.copy(this.prev),a.sunC.value.fromArray(n.sun).multiplyScalar(n.sunI),a.vol.value=o.vol?n.vol:0,a.ex.value=n.exp,a.lift.value.fromArray(n.grade.lift),a.gam.value.fromArray(n.grade.gamma),a.gain.value.fromArray(n.grade.gain),a.sat.value=n.grade.sat,a.con.value=n.grade.con,a.uBlur.value=o.blur,a.uGrade.value=o.grade,a.bl.value=o.bloom?.16:0,a.str.value=Math.min(1.6,.017/Math.max(s.dt,.006)),a.hurt.value=s.speed*.5,this.pass(this.comp,this.ldr),this.aa.uniforms.t.value=this.ldr.texture,this.aa.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.aa,null),this.prev.copy(this.vp)}};var Fp=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Nt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i},Gi=(i,t,e,n,s,r=12)=>Fp(new ie(i,t,e,r).translate(0,n,0),s),s_={lamp:{mass:110,fix:28e3,h:7,c:[[0,0,0],[0,7,0],[0,7,2.4],[0,3.5,0]],hard:.55,metal:1},light:{mass:140,fix:3e4,h:5.4,c:[[0,0,0],[0,5.4,0],[0,5,3.4],[0,2.7,.15]],hard:.55,metal:1},sign:{mass:28,fix:6e3,h:1.95,c:[[-.8,0,0],[.8,0,0],[-.85,1.95,0],[.85,1.95,0]],hard:.3,metal:1},hydrant:{mass:75,fix:12e3,h:.78,c:[[.13,0,.13],[-.13,0,-.13],[0,.75,0],[.2,.42,0]],hard:.4,metal:1,jet:14},bench:{mass:65,fix:4500,h:.95,c:[[-.8,0,.25],[.8,0,.25],[-.8,0,-.25],[.8,0,-.25],[-.8,.9,.35],[.8,.9,.35]],hard:.3},bin:{mass:22,fix:1500,h:1,c:[[.28,0,0],[-.28,0,0],[0,0,.28],[0,0,-.28],[.28,1,0],[-.28,1,0],[0,1,.28],[0,1,-.28]],hard:.12,metal:1},cone:{mass:3,fix:20,h:.7,c:[[.2,0,.2],[-.2,0,.2],[.2,0,-.2],[-.2,0,-.2],[0,.7,0]],hard:0},pole:{mass:2.5,fix:250,h:1.9,c:[[0,0,0],[0,1.9,0]],hard:0},gate:{mass:5,fix:150,h:1.7,c:[[0,0,0],[0,1.7,0]],hard:0}},us=()=>new D,ta=()=>new Gt,on=us(),kp=us(),Ns=us(),eo=us(),rf=us(),af=new Me,r_=new D(1,1,1),Qr=ta(),a_=ta().makeScale(0,0,0),ic={},sc=class{constructor(t,e,n,s,r,a){this.w=e,this.fx=a,this.live=[],this.down=new Set,this.gates=r,e.extra=[],e.smash=(m,g,y,M)=>this.smash(m.b,g,y,M);let o=(m,g,y,M)=>{m.b=this.make(g,m.x,m.z,m.y,y,M)};for(let m of e.trees)m.lamp!==void 0?o(m,"lamp",[[n.poles,m.lamp],[n.heads,m.lamp],[n.pools,m.lamp,1]]):m.sign!==void 0&&o(m,"sign",s.signs.map(g=>[g,m.sign]));let l=(m,g,y,M,_,E)=>{let S={x:m,z:g,y,s:1,rot:0,type:9,r:M,q:0};o(S,_,E),e.buckets[Math.floor((m+Dt)/64)+Math.floor((g+Dt)/64)*e.BN].push(e.trees.length),e.trees.push(S)};s.tl.forEach((m,g)=>l(m[0],m[2],m[1],.14,"light",[[s.lights,g],[s.bulb,g*3],[s.bulb,g*3+1],[s.bulb,g*3+2],...[0,1,2].map(y=>[s.bulb,(s.tl.length+g)*3+y])])),s.hy.forEach((m,g)=>l(m[0],m[2],m[1],.16,"hydrant",[[s.hydrants,g]])),s.be.forEach((m,g)=>l(m[0],m[2],m[1],.55,"bench",[[s.benches,g]]));let c=Xn({vertexColors:!0,roughness:.6}),h=(m,g,y,M)=>{let _=new _e(m,c,g.length);return g.forEach((E,S)=>_.setMatrixAt(S,Qr.makeRotationY(E[3]||0).setPosition(E[0],E[1],E[2]))),_.castShadow=_.receiveShadow=!0,_.computeBoundingSphere(),t.add(_),g.forEach((E,S)=>l(E[0],E[2],E[1],M,y,[[_,S]])),_};h(me([Gi(.27,.23,.9,.45,3099196),Gi(.3,.3,.06,.9,1780259),Gi(.12,.29,.1,.98,15331317),...[.2,.45,.7].map(m=>Gi(.285,.28,.03,m,1780259))]),s.be.map(m=>[m[0]+1.6,m[1],m[2],0]),"bin",.28);let u=[],d=e.paths.city;for(let m=0;m<d.n;m++)if(Math.abs(d.curv[m])>.02&&m%1===0){let g=d.curv[m]>0?-1:1,y=d.p[m*2]+Math.cos(d.yaw[m])*5.6*g,M=d.p[m*2+1]-Math.sin(d.yaw[m])*5.6*g;!e.inBuilding(y,M,1.5)&&!u.some(_=>Math.hypot(_[0]-y,_[2]-M)<2.6)&&u.push([y,e.ground(y,M,ic).h,M,m])}h(me([Fp(new ne(.42,.04,.42).translate(0,.02,0),1710620),Gi(.11,.16,.26,.17,15746831,16),Gi(.075,.11,.16,.38,15922421,16),Gi(.025,.075,.24,.58,15746831,16)]),u,"cone",.18);let f=[],p={};for(let m of["loop","forest","link"]){let g=e.paths[m];for(let y=20;y<g.len-20;y+=30)for(let M of[-7.2,7.2]){g.at(y,p);let _=p.x+Math.cos(p.yaw)*M,E=p.z-Math.sin(p.yaw)*M,S=e.roadAt(_,E),T=e.tunnel;ri(_,E)<6||!S||S.d<6.7||S.road===0&&S.k>T.a-2&&S.k<T.b+2||e.ground(_,E,ic).surf<2&&f.push([_,ic.h,E,0])}}h(me([Gi(.03,.035,1.3,.65,14832143,6),Gi(.034,.034,.22,1.41,16185594,6),Gi(.026,.03,.38,1.71,14832143,6)]),f,"pole",.05),this.count={cones:u.length,poles:f.length};let x=60;this.sp=new _e(new ne(.03,.03,.16),new ve({color:new Nt(9,4.2,1)}),x),this.sp.frustumCulled=!1,this.sp.count=0,t.add(this.sp),this.s=[],this.sm=x}make(t,e,n,s,r){let a=s_[t],o={kind:t,k:a,x:e,z:n,y:s,on:!0,base:null,parts:r.map(([l,c,h])=>({m:l,i:c,flat:h,a:ta()}))};return o.parts.forEach(l=>l.m.getMatrixAt(l.i,l.a)),o.base=ta().copy(o.parts[0].a),o.inv=ta().copy(o.base).invert(),o}setGates(t){this.w.rev++,this.w.extra=[];let e=us();for(let n=0;n<t;n++){this.gates.getMatrixAt(n,Qr),e.setFromMatrixPosition(Qr);let s=this.make("gate",e.x,e.z,e.y,[[this.gates,n]]);this.w.extra.push({x:e.x,z:e.z,y:e.y,s:1,type:9,r:.13,b:s})}}smash(t,e,n,s){let r=t.k,a=Math.hypot(e.vx,e.vz)||1,o=r.h;t.on=!1,this.down.add(t);let l=e.vx/a,c=e.vz/a,h=Math.min(a,46)*(r.h>4?.62:.95),u=l*.8-n*.35,d=c*.8-s*.35,f=t.body={p:us(),q:new Me,v:us(),w:us(),t:0,still:0,h:o};t.base.decompose(f.p,f.q,on),f.sc=on.clone(),f.p.y+=o/2,f.v.set(u*h,.8+Math.min(4.5,a*(o<1.2?.16:.07)),d*h);let p=Math.min(o>4?3.4:14,a*Math.max(.25,o/2-.45)*3/(o*o+.6));f.w.set(-c*p,(Math.random()-.5)*p*.7,l*p),o<1.2&&f.w.multiplyScalar(-1),f.I=o*o/12+.05,this.live.push(t);for(let y of t.parts)y.flat&&(y.m.setMatrixAt(y.i,a_),y.m.instanceMatrix.needsUpdate=!0);let x=this.fx,m=Math.hypot(t.x-x.eye().x,t.z-x.eye().z),g=V(1-m/90);if(g>0){x.sound.knock(g*V(.25+r.hard+a/60),r.metal),r.metal&&r.hard>.25&&this.spark(t.x,t.y+.5,t.z,e.vx,e.vz,Math.round(6+a*.4));for(let y=0;y<7;y++)x.spray.emit(t.x,t.y+.3,t.z,l*a*.4+(Math.random()-.5)*4,1.5+Math.random()*2,c*a*.4+(Math.random()-.5)*4,.35,.5,.8)}}spark(t,e,n,s,r,a){for(let o=0;o<a&&this.s.length<this.sm;o++)this.s.push([t,e,n,s*.5+(Math.random()-.5)*9,1+Math.random()*6,r*.5+(Math.random()-.5)*9,.3+Math.random()*.6])}step(t,e){let n=t.body,s=t.k,r=n.h/2;n.t+=e,n.v.y-=9.81*e,n.p.addScaledVector(n.v,e);let a=n.w.length();a>1e-4&&n.q.premultiply(af.setFromAxisAngle(on.copy(n.w).divideScalar(a),a*e)).normalize();let o=0;for(let l of s.c){on.set(l[0],l[1]-r,l[2]).applyQuaternion(n.q);let c=this.w.ground(n.p.x+on.x,n.p.z+on.z,ic).h,h=c+.04-(n.p.y+on.y);if(!(h<=0)&&(o++,n.p.y+=h*.6,Ns.copy(n.w).cross(on).add(n.v),Ns.y<0)){let u=on.x*on.x+on.z*on.z,d=-(1+(Ns.y<-1.2?.28:0))*Ns.y/(1+u/n.I);eo.set(0,d,0);let f=Math.hypot(Ns.x,Ns.z);if(f>.001){let p=Math.min(.55*d,f/(1+on.y*on.y/n.I))/f;eo.x=-Ns.x*p,eo.z=-Ns.z*p}if(n.v.add(eo),n.w.addScaledVector(kp.copy(on).cross(eo),1/n.I),d>1.6&&s.metal&&n.t>.15&&n.t-(n.clank||0)>.18){n.clank=n.t;let p=this.fx.eye(),x=V(1-Math.hypot(n.p.x-p.x,n.p.z-p.z)/70);x>0&&(this.fx.sound.knock(x*Math.min(.5,d*.08),1),this.spark(n.p.x+on.x,c+.05,n.p.z+on.z,n.v.x,n.v.z,3))}}}return this.w.hit(n.p.x,n.p.z,.25,(l,c,h,u,d)=>{if(l.type!==8)return;let f=c/u,p=h/u,x=n.v.x*f+n.v.z*p;n.p.x+=f*(d-u),n.p.z+=p*(d-u),x<0&&(n.v.x-=f*x*1.4,n.v.z-=p*x*1.4)}),o&&(n.v.multiplyScalar(Math.exp(-.9*e)),n.w.multiplyScalar(Math.exp(-2.2*e))),n.still=o&&n.v.lengthSq()<.12&&n.w.lengthSq()<.16?n.still+e:0,n.still<.35&&n.t<14}draw(t){let e=t.body;rf.set(0,-e.h/2,0).applyQuaternion(e.q).add(e.p),Qr.compose(rf,e.q,e.sc).multiply(t.inv);for(let n of t.parts)n.flat||(n.m.setMatrixAt(n.i,o_.multiplyMatrices(Qr,n.a)),n.m.instanceMatrix.needsUpdate=!0)}restore(t){t.on=!0,t.body=null,this.down.delete(t);for(let e of t.parts)e.m.setMatrixAt(e.i,e.a),e.m.instanceMatrix.needsUpdate=!0}reset(){for(let t of[...this.down])this.restore(t);this.live.length=0,this.s.length=0,this.sp.count=0}update(t,e,n){if(t){let r=Math.min(6,Math.ceil(t/.017));this.live=this.live.filter(a=>{let o=!0;for(let l=0;l<r&&o;l++)o=this.step(a,t/r);return this.draw(a),o})}if(this.down.size)for(let r of this.down){let a=Math.hypot(r.x-e,r.z-n);if(a>420&&r.kind!=="gate")this.live=this.live.filter(o=>o!==r),this.restore(r);else if(r.k.jet&&t&&r.body&&a<130&&(r.jet=r.body.t<.1?0:(r.jet||0)+t,r.jet<r.k.jet)){let o=V((r.k.jet-r.jet)/2);for(let l=0;l<5;l++)this.fx.spray.emit(r.x+(Math.random()-.5)*.15,r.y+.2,r.z+(Math.random()-.5)*.15,(Math.random()-.5)*1.6,(8+Math.random()*3)*o,(Math.random()-.5)*1.6,.32,.55,1.5)}}let s=0;(this.s.length||this.sp.count)&&(this.s=this.s.filter(r=>(r[6]-=t,r[4]-=12*t,r[0]+=r[3]*t,r[1]+=r[4]*t,r[2]+=r[5]*t,r[6]<=0?!1:(on.set(r[3],r[4],r[5]).normalize(),af.setFromUnitVectors(kp.set(0,0,1),on),this.sp.setMatrixAt(s++,Qr.compose(rf.set(r[0],r[1],r[2]),af,r_)),!0))),this.sp.count=s,this.sp.instanceMatrix.needsUpdate=!0)}},o_=ta();var Je=yi.x,je=yi.z,Ze=68,no=i=>Math.atan2(Math.sin(i),Math.cos(i)),io=D,l_=(i,t)=>Math.sin(i*.11+1.3)+Math.sin(t*.13)+Math.sin((i+t)*.07+2),of=class{constructor(){this.arena=!0,this.boxes=[],this.barrels=[],this.ramps=[];let t=(e,n,s,r,a,o)=>this.boxes.push({x0:e-s/2,x1:e+s/2,z0:n-r/2,z1:n+r/2,x:e,z:n,w:s,d:r,h:a,kind:o});t(-27,14,2.5,12.2,2.6,0),t(-21,24,12.2,2.5,2.6,0),t(29,19,12.2,2.5,2.6,0),t(30,-23,2.5,12.2,2.6,0),t(-19,-29,12.2,2.5,2.6,0);for(let[e,n]of[[0,34],[0,-36],[47,0],[-46,-6]])t(e,n,e?1:7,e?7:1,1.05,1);for(let[e,n,s]of[[-8,47,Math.PI/2],[10,-50,-Math.PI/2],[49,24,Math.PI],[-50,-24,0],[-6,0,-Math.PI/2]])this.ramps.push({x:e,z:n,yaw:s,y:0,w:6,L:11,h:1.9});for(let[e,n]of[[-31,21],[-24,29],[36,15],[34,-31],[-13,-26],[4,37],[43,5],[-42,-12],[-4,-39],[22,-42]])this.barrels.push({x:e+Je,z:n+je,live:!0,t:0,type:13});this.rev=0,this.solid=[{type:12,x:Je,z:je,R:Ze},...this.boxes.map(e=>({type:8,x:e.x+Je,z:e.z+je,y:0,hl:e.d/2,hw:e.w/2,tall:e.h})),...this.barrels,...this.ramps.map(e=>({...e,type:14,x:e.x+Je,z:e.z+je,s:Math.sin(e.yaw),c:Math.cos(e.yaw)}))]}near(t,e,n,s){let r=0;for(let a of this.solid)(a.type===12||Math.abs(t-a.x)<n+7&&Math.abs(e-a.z)<n+7)&&(s[r++]=a);return r}raw(){return 0}ground(t,e,n){t-=Je,e-=je;let s=0,r=l_(t,e)>1.55?1:0,a=$n(t+Je,e+je);a>0&&(s=-.27*de(0,3,a),a>.7&&(r=3));for(let o of this.ramps){let l=t-o.x,c=e-o.z;if(l*l+c*c>60)continue;let h=Math.sin(o.yaw),u=Math.cos(o.yaw),d=l*h+c*u,f=l*u-c*h;Math.abs(f)<o.w/2&&Math.abs(d)<o.L/2&&(s=Math.max(s,(d+o.L/2)/o.L*o.h),r=0)}return n.h=s,n.surf=r,n.rd=99,n}inBuilding(t,e,n){if(t-=Je,e-=je,Math.hypot(t,e)>Ze-n)return!0;for(let s of this.boxes)if(!s.kind&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;return!1}blocked(t,e,n){if(t-=Je,e-=je,Math.hypot(t,e)>Ze-n-.5)return!0;for(let s of this.boxes)if(t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!0;for(let s of this.barrels)if(s.live&&Math.hypot(s.x-Je-t,s.z-je-e)<n+.4)return!0;return!1}hit(t,e,n,s){let r=t-Je,a=e-je,o=Math.hypot(r,a);o>Ze-n&&s({type:8,y:0,s:1},-r/o,-a/o,1,1+o-Ze+n);for(let l of this.boxes){let c=V(r,l.x0,l.x1),h=V(a,l.z0,l.z1),u=r-c,d=a-h,f=Math.hypot(u,d);if(f<1e-4){let p=[r-l.x0,l.x1-r,a-l.z0,l.z1-a],x=p.indexOf(Math.min(...p));s({type:8,y:l.h-6,s:1},[-1,1,0,0][x],[0,0,-1,1][x],1,1+n+p[x])}else f<n&&s({type:8,y:l.h-6,s:1},u,d,f,n)}for(let l of this.barrels)if(l.live){let c=t-l.x,h=e-l.z;Math.hypot(c,h)<n+.42&&(l.bang=!0)}}ray(t,e,n,s,r){t-=Je,e-=je;let a=t*n+e*s,o=t*t+e*e-Ze*Ze,l=Math.min(r,-a+Math.sqrt(Math.max(0,a*a-o)));for(let c of this.boxes){if(c.kind)continue;let h=[(c.x0-t)/(n||1e-9),(c.x1-t)/(n||1e-9)],u=[(c.z0-e)/(s||1e-9),(c.z1-e)/(s||1e-9)],d=Math.max(Math.min(...h),Math.min(...u)),f=Math.min(Math.max(...h),Math.max(...u));d<f&&d>0&&d<l&&(l=d)}return l}},fs=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Nt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i},Pn=(i,t,e,n,s,r,a)=>fs(new ne(i,t,e).translate(n,s,r),a);function c_(i,t,e){let n=new Ne,s=tn(15),r=new Gt,a=new Me,o=new io(0,1,0),l=new Nt;n.position.set(Je,0,je),i.add(n);let c=(Y,mt,Et=!0)=>{let W=new Xt(Y,mt);return W.castShadow=Et,W.receiveShadow=!0,n.add(W),W},h=Xn({vertexColors:!0,roughness:.75,side:pe}),u=(Y,mt,Et,W=!0)=>{let et=new _e(Y,mt,Et.length);return Et.forEach((vt,xt)=>{et.setMatrixAt(xt,r.compose(new io(vt[0],vt[1],vt[2]),a.setFromAxisAngle(o,vt[3]||0),new io(1,1,1).multiplyScalar(vt[4]||1))),vt[5]!==void 0&&et.setColorAt(xt,l.set(vt[5]))}),et.castShadow=W,et.receiveShadow=!0,et.computeBoundingSphere(),n.add(et),et},d=e.asphalt||e.road,f=Le(new ce({color:16777215}),Y=>{Y.uniforms.tA={value:d.map},Y.uniforms.tP={value:d.pack},Y.uniforms.tS={value:e.snow.pack},Y.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),Y.fragmentShader=`uniform sampler2D tA, tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR, gW, gO; vec3 gN;
${Dl}
${ja}
`+Y.fragmentShader.replace("#include <map_fragment>",`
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
        diffuseColor.rgb = base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gR, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gO; if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. ); vec3 rc = textureLod( tRefl, vR.xy / vR.w + gN.xz * .1, gR * 5. ).rgb; reflectedLight.indirectSpecular = rc * min( fr * 1.3 + .04, 1. ) * mix( .22, 1., gW ); }")},"arenafloor"),p=c(new Pe(Ze*2+90,Ze*2+90).rotateX(-Math.PI/2),f,!1),x=document.createElement("canvas");x.width=2048,x.height=128;let m=x.getContext("2d");m.fillStyle="#1b2027",m.fillRect(0,0,2048,128),m.font="700 84px Bahnschrift, Arial Narrow, sans-serif",m.textBaseline="middle",["FROSTLINE DEMOLITION","VARG TYRES","KESTREL","HALDEN STEEL"].forEach((Y,mt)=>{let Et=[0,960,1430,1430][mt];mt!==3&&(m.fillStyle=["#ff5a1f","#e9f0f5","#1c4fa8"][mt],m.fillRect(Et,0,[960,470,618][mt],128),m.fillStyle=mt===1?"#10151b":"#fff",m.fillText(Y,Et+34,68))}),m.fillStyle="rgba(0,0,0,.35)";for(let Y=0;Y<500;Y++)m.fillRect(s()*2048,128-s()*s()*90,1+s()*22,1+s()*3);let g=new yn(x);g.colorSpace=Re,g.wrapS=vn,g.repeat.set(-12,1),g.anisotropy=8,c(new ie(Ze+.35,Ze+.35,2.7,96,1,!0).translate(0,1.35,0),Xn({map:g,roughness:.6,side:pe})),c(fs(new Ke(Ze+.35,.16,6,96).rotateX(Math.PI/2).translate(0,2.75,0),8818068),h);let y=[],M=fs(new Ke(.36,.16,7,14).rotateX(Math.PI/2),16777215);for(let Y=0;Y<40;Y++){let mt=Y/40*6.283;if(Y%4!==3)for(let Et=-1;Et<=1;Et++)for(let W=0;W<3;W++)y.push([Math.cos(mt+Et*.0135)*(Ze+.05),.16+W*.3,Math.sin(mt+Et*.0135)*(Ze+.05),0,1,W===1?12072218:1382170])}u(M,h,y);let _=[];for(let Y=0;Y<48;Y++){let mt=Y/48*6.283;_.push([Math.cos(mt)*(Ze+.6),0,Math.sin(mt)*(Ze+.6),-mt])}u(me([Pn(.1,5.6,.1,0,2.8,0,5857642),Pn(.06,.05,8.98,0,3.6,0,8094603),Pn(.06,.05,8.98,0,4.5,0,8094603),Pn(.06,.05,8.98,0,5.5,0,8094603)]),h,_);let E=28,S=[];for(let Y=0;Y<9;Y++)S.push(Pn(1.45,.5+Y*.85,(Ze+3+Y*1.4)*6.283/E*.97,Y*1.4,(.5+Y*.85)/2+1.2,0,Y%2?4936282:3949387));S.push(Pn(.4,6,14,13.4,7.6,0,2764855),Pn(11,.25,16.5,7.6,14.6,0,14673645));for(let Y of[-6,6])S.push(Pn(.35,13,.35,13.2,8,Y,5857642));let T=[],A=[];for(let Y=0;Y<E;Y++){let mt=(Y+.5)/E*6.283;T.push([Math.cos(mt)*(Ze+3),0,Math.sin(mt)*(Ze+3),-mt]);for(let Et=0;Et<9;Et++)for(let W=0;W<11;W++)if(s()<.62){let et=mt+((W+.5)/11-.5)*(6.283/E)*.93,vt=Ze+3+Et*1.4;A.push([Math.cos(et)*vt,1.7+Et*.85,Math.sin(et)*vt,-et-Math.PI/2,.9+s()*.25,[13121309,2774934,15330800,2369581,14129700,2845261,8018586][Math.floor(s()*7)]])}}u(me(S),h,T);let w=Le(new ce({vertexColors:!0,roughness:.9}),Y=>{Y.vertexShader=`uniform float uTime;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 { float k = fract( sin( dot( instanceMatrix[ 3 ].xz, vec2( 12.99, 78.2 ) ) ) * 437.5 ); transformed.y += step( .45, k ) * abs( sin( uTime * ( 3. + k * 3. ) + k * 40. ) ) * .3; }`)},"crowd");u(me([Pn(.44,.75,.26,0,.4,0,16777215),Pn(.23,.25,.23,0,.92,0,13212284)]),w,A,!1);let b=[],R=[Pn(.7,27,.7,0,13.5,0,5068125),Pn(.4,3.2,6.4,-.3,27,0,2304045)];for(let Y=0;Y<6;Y++){let mt=Y/6*6.283+.5;b.push([Math.cos(mt)*(Ze+18),0,Math.sin(mt)*(Ze+18),-mt])}u(me(R),h,b);let L=[];for(let Y=0;Y<3;Y++)for(let mt=0;mt<6;mt++)L.push(new ne(.08,.7,.8).translate(-.56,26+Y,-2.5+mt));let k=new ve({color:new Nt(9,9.6,11)});u(me(L),k,b,!1);let N=(()=>{let Y=[Pn(12,2.5,2.3,0,1.3,0,16777215)];for(let mt=0;mt<40;mt++)for(let Et of[-1,1])Y.push(Pn(.15,2.2,.08,-5.85+mt*.3,1.3,Et*1.18,15132390));for(let mt of[-6,6])for(let Et of[-1.15,1.15])Y.push(Pn(.2,2.6,.2,mt,1.3,Et,12105912));return Y.push(Pn(12.1,.06,2.4,0,2.6,0,16053492)),me(Y)})();u(N,h,t.boxes.filter(Y=>!Y.kind).map((Y,mt)=>[Y.x,0,Y.z,Y.w>Y.d?0:Math.PI/2,1,[11024158,3104646,4156234,12159530,7173243][mt%5]]));let G=new Cs([[-.5,0],[.5,0],[.42,.2],[.16,.42],[.11,1.05],[-.11,1.05],[-.16,.42],[-.42,.2]].map(Y=>new gt(...Y)));u(fs(new Ks(G,{depth:7,bevelEnabled:!1}).translate(0,0,-3.5),11120307),h,t.boxes.filter(Y=>Y.kind).map(Y=>[Y.x,0,Y.z,Y.w>Y.d?Math.PI/2:0]));let H=new Cs([new gt(-5.5,0),new gt(5.5,0),new gt(5.5,1.9)]),st=[fs(new Ks(H,{depth:6,bevelEnabled:!1}).translate(0,0,-3).rotateY(-Math.PI/2),5001817)],J=Math.atan(1.9/11);for(let Y=0;Y<5;Y++){let mt=-4.4+Y*2.2,Et=new ne(5.8,.03,.7).rotateX(-J).translate(0,(mt+5.5)/11*1.9+.015,mt);st.push(fs(Et,14852636))}u(me(st),h,t.ramps.map(Y=>[Y.x,0,Y.z,Y.yaw]));let dt=me([fs(new ie(.36,.36,1.05,18).translate(0,.53,0),12595226),...[.06,.36,.7,1].map(Y=>fs(new Ke(.365,.022,5,20).rotateX(Math.PI/2).translate(0,Y,0),5904912)),fs(new ie(.37,.37,.18,18,1,!0).translate(0,.53,0),15254058)]),pt=u(dt,h,t.barrels.map(Y=>[Y.x-Je,0,Y.z-je]));return pt.frustumCulled=!1,n.visible=!1,{G:n,floor:p,barrels:pt,vc:h,crowd:A.length}}var ea={gun:{name:"Minigun",ammo:140,color:16761370},rocket:{name:"Rockets",ammo:6,color:16730652},mine:{name:"Mines",ammo:4,color:11558143},fix:{name:"Repair",color:3661962}},h_=["Anvil","Magpie","Grit","Tundra","Rook","Cinder","Sleet"],u_=180,rc=class{constructor(t){this.x=t,this.w=new of,this.view=c_(t.scene,this.w,t.T);let e=this.view.G,n=t.T,s=h=>({value:new Nt(...h)});this.smoke=new Us(e,n.puff,300),this.smoke.m.uniforms.col=s([.045,.045,.05]),this.smoke.g=-1.6,this.fire=new Us(e,n.puff,420),this.fire.m.uniforms.col=s([7,2.3,.45]),this.fire.m.blending=Es,this.fire.g=-1,this.sparks=new Us(e,n.puff,260),this.sparks.m.uniforms.col=s([12,6.5,2]),this.sparks.m.blending=Es,this.sparks.g=9,e.updateMatrixWorld();for(let h of[this.smoke,this.fire,this.sparks])t.scene.add(h.o),h.o.visible=!1;let r=(h,u,d)=>{let f=new _e(h,u,d);return f.frustumCulled=!1,f.count=0,f.visible=!1,t.scene.add(f),f},a=this.view.vc;this.tr=r(new ne(.05,.05,1).translate(0,0,.5),new ve({color:new Nt(9,5.5,1.4)}),48),this.mi=r(Zu(),a,24),this.mn=r(Ku(),a,32),this.sc=r(new Pe(1,1).rotateX(-Math.PI/2),new ve({map:n.blob,blending:Ss,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-5}),40),this.sc.renderOrder=53,this.extra=[this.smoke.o,this.fire.o,this.sparks.o,this.tr,this.mi,this.mn,this.sc];let o={gun:$u().center().scale(1.9,1.9,1.9),rocket:Zu().center().scale(2.3,2.3,2.3),mine:Ku().scale(1.5,1.5,1.5),fix:Tp().scale(1.2,1.2,1.2)},l=["gun","rocket","mine","fix"],c=h=>new $e({transparent:!0,depthWrite:!1,side:pe,blending:Es,uniforms:{c:{value:new Nt(h)},t:t.U.uTime},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float t; void main(){ float k = pow( 1. - u.y, 1.8 ) * ( .7 + .3 * sin( u.x * 50.26 + t * 5. ) ); gl_FragColor = vec4( c * 2.4 * k, k ); }"});this.picks=[];for(let h=0;h<12;h++){let u=l[h%4===3?3:h%4],d=h/12*6.283+.13,f=h%2?53:33,p=[Math.cos(d)*f,Math.sin(d)*f],x=ea[u],m=new Ne,g=new Nt(x.color);for(;this.w.blocked(p[0]+Je,p[1]+je,2.6)||this.w.ramps.some(M=>Math.hypot(M.x-p[0],M.z-p[1])<8);){let M=Math.atan2(p[1],p[0])+.07,_=Math.hypot(...p);p[0]=Math.cos(M)*_,p[1]=Math.sin(M)*_}m.add(new Xt(new Ke(1.75,.09,10,56).rotateX(Math.PI/2).translate(0,.12,0),new ve({color:g.clone().multiplyScalar(4)})),new Xt(new ie(1.75,1.75,1.7,48,1,!0).translate(0,.9,0),c(x.color)));let y=new Xt(o[u],Xn({vertexColors:!0,roughness:.35,metalness:.3,emissive:g,emissiveIntensity:.55}));y.castShadow=!0,y.position.y=1.3,m.add(y),m.position.set(p[0]+Je,0,p[1]+je),m.visible=!1,t.scene.add(m),this.picks.push({k:u,g:m,ic:y,x:p[0]+Je,z:p[1]+je,t:0})}this.f=[],this.on=!1,this.M=new Gt,this.q=new Me,this.e=new Ye(0,0,0,"YXZ"),this.p=new io,this.s=new io,this.scars=0,this.hudT=0}show(t){this.on=t,this.view.G.visible=t;for(let e of this.extra)e.visible=t;for(let e of this.picks)e.g.visible=t}spawn(t){let e=t/8*6.283+.35;return[Je+Math.cos(e)*60,je+Math.sin(e)*60,-e-Math.PI/2]}start(t,e,n){let s=this.x;this.show(!0),this.left=u_,this.shots=[],this.rockets=[],this.mines=[],this.over=!1,this.feed=[],this.firing=!1,this.count=3.2;for(let o of this.w.barrels)o.live=!0,o.bang=!1;this.barrelMx();for(let o of this.picks)o.t=0;this.sc.count=0,this.scars=0;let r=(o,l,c,h,u)=>({v:o,car:l,kit:ei[c],hp:ei[c].hp,ammo:{gun:0,rocket:0,mine:0},cur:null,cool:0,dead:0,kills:0,name:h,ai:u,ctl:{throttle:0,brake:0,steer:0,hand:!1},safe:2,aim:0,by:null,paint:l.M.paint.color.getHex(),acc:0,think:0,stuck:0,tgt:null,bite:0});this.me=r(t,e,n,"You",!1),this.f=[this.me],t.setSpec(this.spec(e.spec,ei[n])),t.reset(...this.spawn(0));let a=Object.keys(ei);for(let o=0;o<7;o++){let l=s.CARS[(o+1)%s.CARS.length],c=a[o%3],h=s.makeCar(l,s.COLORS[(o*3+1)%8]);Fi(h,c),s.scene.add(h.root);let u=new s.Vehicle(this.spec(l,ei[c]),this.w);u.reset(...this.spawn(o+1)),this.f.push(r(u,h,c,h_[o],!0))}}spec(t,e){return{...t,power:e.acc,mass:t.mass+e.mass,awd:Math.max(t.awd,.35),grip:t.grip*1.05}}stop(){for(let t of this.f)t.ai&&t.car.dispose();this.f=[],this.show(!1)}scale(t){for(let e of[this.smoke,this.fire,this.sparks])e.m.uniforms.h.value=t}hurt(t,e,n){if(!(t.dead||t.safe>0||this.over||e<=0)&&(t.hp-=e*(1-t.kit.armor)*(t.ai?1:.62),n&&n!==t&&(t.by=n),t.ai||(this.flash=1),t.hp<=0)){t.hp=0,t.dead=4;let s=n&&n!==t?n:t.by;s&&s.kills++,this.say(s?`${s.name} wrecked ${t.name==="You"?"you":t.name}`:`${t.name} wrecked`),this.boom(t.v.x,.7,t.v.z,null,.6),t.v.vy=6.5,t.v.y+=.15,t.v.r+=(Math.random()-.5)*5,t.car.M.paint.color.setHex(723724);for(let r of["head","tail"])t.car.M[r].emissiveIntensity=0;s===this.me?(this.x.flash("Wrecked",1),this.x.sound.beep(990,.25)):t===this.me&&this.x.flash("You are wrecked",2.5)}}say(t){this.feed.unshift([t,5]),this.feed.length=Math.min(4,this.feed.length)}boom(t,e,n,s,r=1){let a=this.x,o=Math.hypot(t-this.me.v.x,n-this.me.v.z),l=()=>Math.random()-.5;a.sound.boom&&a.sound.boom(V(1.2-o/90)),a.shake(V(1-o/32)*r);for(let u=0;u<22;u++)this.fire.emit(t+l()*1.5,e+l(),n+l()*1.5,l()*13,Math.random()*7,l()*13,1.1+Math.random()*1.3,.9,.35+Math.random()*.4);for(let u=0;u<16;u++)this.smoke.emit(t+l()*2,e+Math.random(),n+l()*2,l()*6,1.5+Math.random()*3,l()*6,1.6+Math.random()*1.6,.6,1.4+Math.random()*1.4);for(let u=0;u<26;u++)this.sparks.emit(t,e,n,l()*26,3+Math.random()*11,l()*26,.09,1,.5+Math.random()*.7);let c=this.scars++%40;this.sc.count=Math.min(40,this.scars);let h=4.5*r+1.5;this.sc.setMatrixAt(c,this.M.compose(this.p.set(t,.04,n),this.q.setFromEuler(this.e.set(0,Math.random()*6,0)),this.s.set(h,1,h))),this.sc.instanceMatrix.needsUpdate=!0;for(let u of this.f){let d=u.v.x-t,f=u.v.z-n,p=Math.hypot(d,f),x=8*r;if(p>x||u.dead)continue;let m=1-p/x,g=p>.1?d/p:1,y=p>.1?f/p:0;u.v.vx+=g*m*11*r,u.v.vz+=y*m*11*r,u.v.vy+=m*4.5*r,u.v.r+=(Math.random()-.5)*3*m,a.crumple(u.car,u.v.yaw,-g*1.1,-y*1.6,g,y,15*m,0),this.hurt(u,66*m*r,s)}for(let u of this.w.barrels)u.live&&Math.hypot(u.x-t,u.z-n)<6*r&&(u.bang=!0,u.by=s)}barrelMx(){this.w.barrels.forEach((t,e)=>this.view.barrels.setMatrixAt(e,this.M.makeScale(1,1,1).setPosition(t.x-Je,t.live?0:-5,t.z-je))),this.view.barrels.instanceMatrix.needsUpdate=!0}lock(t,e,n){let s=null,r=1e9;for(let a of this.f){if(a===t||a.dead)continue;let o=a.v.x-t.v.x,l=a.v.z-t.v.z,c=Math.hypot(o,l),h=Math.abs(no(Math.atan2(o,l)-t.v.yaw));if(c>n||h>e+1.2/c||this.w.ray(t.v.x,t.v.z,o/c,l/c,c)<c-.5)continue;let u=c*(.4+h);u<r&&(r=u,s=a)}return s}shoot(t){if(t.dead||!t.cur||t.cool>0||this.count>0)return;let e=t.v,n=t.lock,s=this.x,r=V(1-Math.hypot(e.x-this.me.v.x,e.z-this.me.v.z)/80),a=e.yaw+t.aim,o=Math.sin(a),l=Math.cos(a),c=e.y+t.car.spec.H+.3;if(t.cur==="gun"){t.cool=.075;let h=a+(Math.random()-.5)*(t.ai?.1:.035),u=Math.sin(h),d=Math.cos(h),f=this.w.ray(e.x,e.z,u,d,85),p=null;for(let y of this.f){if(y===t||y.dead)continue;let M=y.v.x-e.x,_=y.v.z-e.z,E=M*u+_*d;E>0&&E<f&&Math.abs(M*d-_*u)<1.25&&(f=E,p=y)}for(let y of this.w.barrels){let M=y.x-e.x,_=y.z-e.z,E=M*u+_*d;y.live&&E>0&&E<f&&Math.abs(M*d-_*u)<.5&&(f=E,p=null,y.hp=(y.hp??5)-1,y.hp<=0&&(y.bang=!0,y.by=t))}let x=e.x+u*f,m=e.z+d*f,g=p?p.v.y+.6:.8;this.shots.length<48&&this.shots.push([e.x+o*1.3,c,e.z+l*1.3,x,g,m,.055]);for(let y=0;y<3;y++)this.sparks.emit(x-u,g,m-d,-u*5+(Math.random()-.5)*7,2+Math.random()*3,-d*5+(Math.random()-.5)*7,.06,1,.3);this.fire.emit(e.x+o*1.35,c,e.z+l*1.35,e.vx+o*4,0,e.vz+l*4,.28,.9,.06),p&&(this.hurt(p,2.3,t),Math.random()<.22&&s.crumple(p.car,p.v.yaw,-u*.95,-d*1.4,u,d,3.2,0)),s.sound.shot&&s.sound.shot(r)}else if(t.cur==="rocket"){t.cool=.7,this.rockets.push({x:e.x+o*1.6,y:c,z:e.z+l*1.6,yaw:a,t:3,by:t,tgt:n}),s.sound.whoosh&&s.sound.whoosh(r);for(let h=0;h<6;h++)this.smoke.emit(e.x-o,c,e.z-l,-o*5,.5,-l*5,.6,.35,.8)}else t.cool=.6,this.mines.push({x:e.x-Math.sin(e.yaw)*3.2,z:e.z-Math.cos(e.yaw)*3.2,t:.7,by:t,life:45}),this.mines.length>32&&this.mines.shift();--t.ammo[t.cur]<=0&&(t.ammo[t.cur]=0,t.cur=["rocket","gun","mine"].find(h=>t.ammo[h]>0)||null)}swap(t=this.me){let e=["gun","rocket","mine"],n=e.indexOf(t.cur);for(let s=1;s<4;s++)if(t.ammo[e[(n+s)%3]]>0){t.cur=e[(n+s)%3];return}}think(t,e){let n=t.v,s=t.ctl;if(t.think-=e,t.dead||this.count>0){s.throttle=0,s.brake=0,s.hand=!0;return}if(s.hand=!1,t.think<=0||!t.goal||t.goal.v&&t.goal.v.dead||t.goal.k&&t.goal.t>0){t.think=2.5+Math.random()*2.5;let x=m=>this.picks.filter(g=>g.t<=0&&m(g.k)).sort((g,y)=>Math.hypot(g.x-n.x,g.z-n.z)-Math.hypot(y.x-n.x,y.z-n.z))[0];t.goal=t.hp<t.kit.hp*.35&&x(m=>m==="fix")||!t.cur&&x(m=>m!=="fix")||this.f.filter(m=>m!==t&&!m.dead).sort((m,g)=>Math.hypot(m.v.x-n.x,m.v.z-n.z)*(.6+Math.random())-Math.hypot(g.v.x-n.x,g.v.z-n.z)*(.6+Math.random()))[0]}let r=t.goal;if(!r)return;let a=r.v||r,o=r.v?.3:0,l=a.x+(a.vx||0)*o,c=a.z+(a.vz||0)*o,h=Math.hypot(l-n.x,c-n.z),u=Math.atan2(l-n.x,c-n.z),d=0;for(let x of[0,.3,-.3,.65,-.65,1.1,-1.1,1.7,-1.7]){d=x;let m=!0;for(let g of[3.5,6.5,5+n.speed*.75])if(g<h+2&&this.w.blocked(n.x+Math.sin(u+x)*g,n.z+Math.cos(u+x)*g,1.7)){m=!1;break}if(m)break}let f=no(u+d-n.yaw),p=V(24-Math.abs(f)*13,7,24);t.stuck=n.speed<1.3?t.stuck+e:Math.max(0,t.stuck-e*2),t.stuck>.9&&(t.rev=1.1),t.rev=Math.max(0,(t.rev||0)-e),t.rev&&(t.stuck=0),s.throttle=t.rev?0:n.speed<p?1:0,s.brake=t.rev?1:n.speed>p+5?.8:0,s.steer=V(f*2.4,-1,1)*(t.rev?-1:1),t.cur==="mine"?this.f.some(x=>x!==t&&!x.dead&&Math.hypot(x.v.x-n.x,x.v.z-n.z)<11&&Math.abs(no(Math.atan2(x.v.x-n.x,x.v.z-n.z)-n.yaw))>2.2)&&this.shoot(t):t.lock&&Math.random()<(t.cur==="gun"?.75:e*1.6)&&this.shoot(t)}collide(t,e,n){let s=t.v,r=e.v,a=s.vx,o=s.vz,l=r.vx,c=r.vz,h=Di(s,r,n);if(h<2)return;let u=It.nx,d=It.nz,f=-(a*u+o*d),p=l*u+c*d,x=(M,_)=>_*(u*Math.sin(M.yaw)+d*Math.cos(M.yaw))<-.64?1:.5,m=(h-1.5)*1.7,g=V(.5+(f-p)/(2*h+.1)),y=2/(s.im+r.im);this.hurt(e,m*t.kit.ram*y*r.im*(.35+g*x(s,1)),t),this.hurt(t,m*e.kit.ram*y*s.im*(.35+(1-g)*x(r,-1)),e);for(let M=0;M<Math.min(12,h);M++)this.sparks.emit(It.x,.6,It.z,(Math.random()-.5)*10,2+Math.random()*4,(Math.random()-.5)*10,.07,1,.45);this.x.sound.thump(V(h/14)*V(1-Math.hypot(s.x-this.me.v.x,s.z-this.me.v.z)/60))}update(t,e,n){let s=this.x,r=this.f,a=this.me;if(this.count>0){let l=Math.ceil(this.count);this.count-=t;let c=Math.ceil(this.count);l!==c&&(s.flash(c>0?String(c):"Fight!",.9),s.sound.beep(c>0?440:880,.2))}else this.over||(this.left-=t);this.firing=e;for(let l of r){let c=l.v;l.cool-=t,l.safe-=t,l.lock=l.dead?null:this.lock(l,l.cur==="rocket"?.5:.42,75);let h=l.lock,u=h?V(no(Math.atan2(h.v.x+h.v.vx*.05-c.x,h.v.z+h.v.vz*.05-c.z)-c.yaw),-.6,.6):0;if(l.aim+=V(u-l.aim,-5*t,5*t),l.dead){if(l.dead-=t,Math.random()<t*26&&this.smoke.emit(c.x,c.y+.9,c.z,(Math.random()-.5)*1.5,2.4,(Math.random()-.5)*1.5,1.1,.5,1.8),Math.random()<t*30&&this.fire.emit(c.x+(Math.random()-.5)*1.3,c.y+.7,c.z+(Math.random()-.5)*2,0,1.6,0,.7,.7,.5),l.dead<=0){l.dead=0,l.hp=l.kit.hp,l.by=null,l.ammo={gun:0,rocket:0,mine:0},l.cur=null,l.safe=2,l.goal=null,l.car.repair(),l.car.M.paint.color.setHex(l.paint);let d=0,f=-1;for(let p=0;p<8;p++){let x=this.spawn(p),m=Math.min(...r.filter(g=>g!==l).map(g=>Math.hypot(g.v.x-x[0],g.v.z-x[1])));m>f&&(f=m,d=p)}c.reset(...this.spawn(d)),c.hits.length=0,l.ai||s.snap()}}else{l.hp<l.kit.hp*.4&&Math.random()<t*14&&this.smoke.emit(c.x+Math.sin(c.yaw)*1.3,c.y+.9,c.z+Math.cos(c.yaw)*1.3,c.vx*.3,1.6,c.vz*.3,.6,.4,1.2);for(let d of this.picks)if(d.t<=0&&Math.hypot(d.x-c.x,d.z-c.z)<2.7){if(d.k==="fix"&&l.hp>=l.kit.hp)continue;d.t=11,l.goal=null,d.k==="fix"?(l.hp=Math.min(l.kit.hp,l.hp+60),l.hp>l.kit.hp*.9&&l.car.repair()):(l.ammo[d.k]=Math.min(ea[d.k].ammo*2,l.ammo[d.k]+ea[d.k].ammo),l.cur=d.k),l.ai||(s.flash(ea[d.k].name,.9),s.sound.beep(740,.12))}}if(l.ai)for(this.think(l,t),l.acc=Math.min(l.acc+t,.1);l.acc>=1/120;)l.acc-=1/120,c.step(1/120,l.ctl);for(let d of c.hits)d[5]&&d[4]>6&&this.hurt(l,(d[4]-6)*1.4,null),l.ai&&s.crumple(l.car,c.yaw,...d);l.ai&&(c.hits.length=0,c.bump=c.landed=0)}for(let l=0;l<r.length;l++)for(let c=l+1;c<r.length;c++)this.collide(r[l],r[c],t);e&&!this.over&&this.shoot(a);let o=!1;for(let l of this.w.barrels)l.bang&&l.live?(l.live=l.bang=!1,l.t=18,l.hp=5,o=!0,this.boom(l.x,.6,l.z,l.by||null,.85),l.by=null):!l.live&&(l.t-=t)<=0&&r.every(c=>Math.hypot(c.v.x-l.x,c.v.z-l.z)>6)&&(l.live=!0,l.bang=!1,o=!0);o&&this.barrelMx();for(let l of this.rockets){l.t-=t,l.tgt&&!l.tgt.dead&&(l.yaw+=V(no(Math.atan2(l.tgt.v.x-l.x,l.tgt.v.z-l.z)-l.yaw),-2*t,2*t)),l.y=it(l.y,.8,Math.min(1,t*3));let c=Math.sin(l.yaw),h=Math.cos(l.yaw),u=3;for(let d=0;d<u&&l.t>0;d++)if(l.x+=c*52*t/u,l.z+=h*52*t/u,this.w.inBuilding(l.x,l.z,.2))l.t=-1,this.boom(l.x-c*.8,l.y,l.z-h*.8,l.by,.9);else for(let f of r)if(f!==l.by&&!f.dead&&Math.hypot(f.v.x-l.x,f.v.z-l.z)<1.7){l.t=-1,this.boom(l.x,l.y,l.z,l.by);break}l.t>0&&(this.smoke.emit(l.x-c*.6,l.y,l.z-h*.6,0,.3,0,.32,.4,.9),this.fire.emit(l.x-c*.5,l.y,l.z-h*.5,-c*6,0,-h*6,.3,.9,.1))}this.rockets=this.rockets.filter(l=>l.t>0);for(let l of this.mines)l.t-=t,l.life-=t,l.t<0&&r.some(c=>!c.dead&&Math.hypot(c.v.x-l.x,c.v.z-l.z)<2.3)&&(l.life=-1,this.boom(l.x,.3,l.z,l.by,.9));this.mines=this.mines.filter(l=>l.life>0);for(let l of this.picks){l.t-=t;let c=l.t<=0;l.g.visible=c,c&&(l.ic.rotation.y=n*1.8,l.ic.position.y=1.3+Math.sin(n*2.2+l.x)*.14)}for(let l of this.feed)l[1]-=t;if(this.feed=this.feed.filter(l=>l[1]>0),this.flash=Math.max(0,(this.flash||0)-t*3),this.left<=0&&!this.over){this.over=!0;let l=this.rank(),c=l.indexOf(a)+1;s.done(c,a.kills,l)}}rank(){return[...this.f].sort((t,e)=>e.kills-t.kills||e.hp-t.hp)}draw(t){for(let n of this.f){n.ai&&this.x.poseV(n.car,n.v);let s=n.car;s.gun.visible=n.cur==="gun"&&!n.dead,s.pod.visible=n.cur==="rocket"&&!n.dead,s.turret.rotation.y=n.aim,n.ai&&!n.dead&&(s.M.tail.emissiveIntensity=n.ctl.brake?5:.8,s.M.head.emissiveIntensity=4)}let e=0;this.shots=this.shots.filter(n=>(n[6]-=t)>-t);for(let n of this.shots){let s=n[3]-n[0],r=n[4]-n[1],a=n[5]-n[2],o=Math.hypot(s,r,a);this.tr.setMatrixAt(e++,this.M.compose(this.p.set(n[0],n[1],n[2]),this.q.setFromEuler(this.e.set(-Math.asin(r/o),Math.atan2(s,a),0)),this.s.set(1,1,o)))}this.tr.count=e,this.tr.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.rockets.slice(0,24))this.mi.setMatrixAt(e++,this.M.compose(this.p.set(n.x,n.y,n.z),this.q.setFromEuler(this.e.set(0,n.yaw,n.t*9)),this.s.set(1.2,1.2,1.2)));this.mi.count=e,this.mi.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.mines)this.mn.setMatrixAt(e++,this.M.makeTranslation(n.x,0,n.z));this.mn.count=e,this.mn.instanceMatrix.needsUpdate=!0,this.smoke.update(t),this.fire.update(t),this.sparks.update(t)}hud(t,e,n){let s=this.me,r=n("#marks");if(!r.children.length)for(let o=0;o<7;o++)r.insertAdjacentHTML("beforeend",'<div class="mk"><b></b><i><u></u></i></div>');if(this.f.slice(1).forEach((o,l)=>{let c=r.children[l],h=this.p.set(o.v.x,o.v.y+2.1,o.v.z),u=h.distanceTo(e.position);h.project(e);let d=!o.dead&&h.z<1&&Math.abs(h.x)<1.1&&u<90;c.style.display=d?"":"none",d&&(c.style.transform=`translate(${(h.x+1)/2*innerWidth}px,${(1-h.y)/2*innerHeight}px) translate(-50%,-100%)`,c.classList.toggle("lock",s.lock===o&&!!s.cur),c.lastChild.firstChild.style.transform=`scaleX(${o.hp/o.kit.hp})`,c.firstChild.textContent!==o.name&&(c.firstChild.textContent=o.name))}),n("#hurt").style.opacity=this.flash*.7,(this.hudT+=t)<.08)return;this.hudT=0;let a=s.cur&&ea[s.cur];n("#hp").style.transform=`scaleX(${s.hp/s.kit.hp})`,n("#hp").classList.toggle("low",s.hp<s.kit.hp*.35),n("#wname").textContent=s.dead?`Back in ${Math.ceil(s.dead)}`:a?a.name:"No weapon",n("#wammo").textContent=a&&!s.dead?s.ammo[s.cur]:"",n("#fire").disabled=!a||!!s.dead,n("#whint").textContent=a?["gun","rocket","mine"].filter(o=>s.ammo[o]>0).length>1?"Q switches weapon":"E or left click to fire":"Drive into a glowing circle",n("#feed").innerHTML=this.feed.map(o=>`<p>${o[0]}</p>`).join(""),n("#board").innerHTML=this.rank().slice(0,5).map(o=>`<li${o===s?' class="me"':""}><span>${o.name}</span><b>${o.kills}</b></li>`).join("")}map(t,e){let n=this.me.v,s=e/95;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-1,0,7),t.fillStyle="#20262d",t.fill(),t.clip(),t.translate(e/2,e*.62),t.rotate(n.yaw+Math.PI),t.scale(s,s),t.translate(-n.x+Je,-n.z+je),t.fillStyle="#59626d",t.beginPath(),t.arc(0,0,Ze,0,7),t.fill(),t.fillStyle="#1d5b72",t.beginPath(),t.arc(yi.px,yi.pz,yi.r*.86,0,7),t.fill(),t.fillStyle="#c9b8a4";for(let a of this.w.boxes)t.fillRect(a.x0,a.z0,a.w,a.d);let r=(a,o,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(a-Je,o-je,l,0,7),t.fill()};for(let a of this.picks)a.t<=0&&r(a.x,a.z,1.9,"#"+ea[a.k].color.toString(16).padStart(6,"0"));for(let a of this.f)a!==this.me&&!a.dead&&(r(a.v.x,a.v.z,2.7,"#111"),r(a.v.x,a.v.z,2,"#fff"));t.restore()}};var na=class extends Zl{constructor(t,e,n,s,r,a,o,l={}){let c=rr[Qt.level]||rr.normal,h=!!l.race;super(t,n,s,r,o*a*(h?c.skill:1)/9.81,{world:v.openWorld,power:h?c.power:1,band:c.band,...l}),this.skill=a,this.car=ls(t,e,{fancy:v.q.fancy}),v.scene.add(this.car.root)}draw(){let t=this.ph,e=this.car;for(let s of t.hits)or(e,t.yaw,...s);t.hits.length=0,t.bump=t.landed=0;let n=Math.hypot(this.x-v.cam.position.x,this.z-v.cam.position.z);if(e.root.visible=n<900,!!e.root.visible){if(n>62?e.far(!0):n<52&&e.far(!1),this.far){let s=v.openWorld.ground(t.x,t.z,this.q).h,r=v.openWorld.ground(t.x+Math.sin(t.yaw)*2,t.z+Math.cos(t.yaw)*2,this.q).h;ac(e,t.x,s,t.z,t.yaw,Math.atan((r-s)/2),0,0,0,0)}else ia(e,t);e.M.tail.emissiveIntensity=this.brk?5:.8,e.M.head.emissiveIntensity=rt.lamp?9:3}}dispose(){this.car.dispose()}},Bp=new Me,f_=new Ye(0,0,0,"YXZ");function ac(i,t,e,n,s,r,a,o,l,c,h=0){i.root.position.set(t,e,n),i.root.quaternion.setFromEuler(f_.set(-r,s,h)),i.body.rotation.set(o,0,a);for(let u of i.wheels){let d=u.userData;u.rotation.y=d.front?c:0,d.spin.rotation.x=l}}function lf(){v.rivals.forEach(i=>i.dispose()),v.rivals=[]}function ia(i,t){i.vx=t.vx,i.vz=t.vz,ac(i,t.x,t.y,t.z,t.yaw,t.pitch,0,0,0,t.steer,t.roll),i.wheels.forEach((e,n)=>{e.userData.spin.rotation.x=t.wh[n].rot,e.position.y=e.userData.base+t.wh[n].off})}function Op(){let i=v.player,t=v.cops,e=v.rivals,n=v.world;for(let s=0;s<t.length;s++){Di(i,t[s].v);for(let r=s+1;r<t.length;r++)Di(t[s].v,t[r].v)}for(let s=0;s<e.length;s++)if(!e[s].far){Di(i,e[s].ph);for(let r=s+1;r<e.length;r++)e[r].far||Di(e[s].ph,e[r].ph)}if(n.slabs)for(let s of n.slabs)s.awake&&s.step(1/120,n)}function or(i,t,e,n,s,r,a,o){let l=Math.sin(t),c=Math.cos(t),h=i.dent(e*c-n*l,o?.6:.58,e*l+n*c,s*c-r*l,s*l+r*c,a,o);return i.loose.length&&rt.debris.take(i),h}var sa=[[.44,0],[.52,.09],[.6,.01],[.68,.01],[.76,.09],[.84,0]],Hp=new Gt,Vp=new D(0,1,0),Gp=new Me,Wp=new D,Xp=new D(1,1,1),oc=class{constructor(t,e,n){this.w=e,this.parked=n,this.tris=0;let s=Xn({color:10134443,metalness:.75,roughness:.42,side:pe});this.runs=e.rails.map(r=>{let a=r.J.length,o=[];for(let d=0;d+1<a;d++)for(let f=0;f+1<sa.length;f++){let p=d*sa.length+f,x=p+sa.length;o.push(p,x,p+1,p+1,x,x+1)}let l=new se;l.setAttribute("position",new ee(new Float32Array(a*sa.length*3),3)),l.setIndex(o);let c=new Xt(l,s),h=new _e(new ne(.1,2.2,.14).translate(0,-.4,0),s,a),u={run:r,o:c,posts:h};return this.shape(u),l.computeBoundingSphere(),l.boundingSphere.radius+=1,c.castShadow=h.castShadow=!1,c.receiveShadow=!0,h.computeBoundingSphere(),t.add(c,h),this.tris+=o.length/3+a*12,u})}shape(t){let{J:e,L:n}=t.run,s=t.o.geometry.attributes.position,r=sa.length;e.forEach((a,o)=>{let l=n[Math.max(0,o-1)],c=n[Math.min(n.length-1,o)],h=l.nx+c.nx,u=l.nz+c.nz,d=Math.hypot(h,u)||1;h/=d,u/=d;let f=Math.abs(l.out)>Math.abs(c.out)?l.out:c.out,p=a[0]+h*f,x=a[2]+u*f,m=Math.abs(f)*.22;sa.forEach(([g,y],M)=>s.setXYZ(o*r+M,p+h*y,a[1]+g-m,x+u*y)),t.posts.setMatrixAt(o,Hp.compose(Wp.set(p-h*.09,a[1]-m,x-u*.09),Gp.setFromAxisAngle(Vp,Math.atan2(h,u)),Xp))}),s.needsUpdate=t.posts.instanceMatrix.needsUpdate=!0,t.o.geometry.computeVertexNormals()}place(t){this.parked.setMatrixAt(t.i,Hp.compose(Wp.set(t.x,t.y,t.z),Gp.setFromAxisAngle(Vp,t.yaw),Xp)),this.parked.instanceMatrix.needsUpdate=!0}update(){for(let t of this.runs){let e=!1;for(let n of t.run.L)n.bent&&(e=!0,n.bent=!1);e&&this.shape(t)}for(let t of this.w.slabs)t.moved&&(this.place(t),t.moved=!1)}reset(){for(let t of this.runs){let e=!1;for(let n of t.run.L)n.out&&(n.out=0,e=!0);e&&this.shape(t)}for(let t of this.w.slabs)(t.x!==t.home[0]||t.z!==t.home[1])&&(t.rest(),this.place(t));this.w.rev++}};var d_=14,qp={},p_=new Me,m_=new D,lc=class{constructor(t){this.scene=t,this.live=[]}take(t,e=0){for(let{name:n,out:s}of t.loose){let r=new Ne,a=new mi,o=new D;for(let[h]of s)h.computeBoundingBox(),a.union(h.boundingBox);a.getCenter(o);let l=a.getSize(new D);for(let[h,u]of s){h.translate(-o.x,-o.y,-o.z);let d=u.clone();d.onBeforeCompile=u.onBeforeCompile,d.customProgramCacheKey=u.customProgramCacheKey;let f=new Xt(h,d);f.castShadow=!0,r.add(f)}t.root.updateWorldMatrix(!0,!1),r.position.copy(o).applyMatrix4(t.root.matrixWorld),r.quaternion.copy(t.root.quaternion),this.scene.add(r);let c=new D(o.x,0,o.z).normalize().applyQuaternion(t.root.quaternion);this.live.push({o:r,name:n,t:0,h:Math.min(l.x,l.y,l.z)/2+.02,vx:t.vx*.7+c.x*3,vy:2+Math.random()*2,vz:t.vz*.7+c.z*3,w:new D(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(14)}),this.live.length>d_&&this.drop(this.live.shift())}t.loose.length=0}drop(t){t.o.removeFromParent();for(let e of t.o.children)e.geometry.dispose(),e.material.dispose()}update(t,e){if(!(!this.live.length||!t))for(let n=this.live.length-1;n>=0;n--){let s=this.live[n],r=s.o.position;if((s.t+=t)>25){this.drop(s),this.live.splice(n,1);continue}if(s.rest)continue;s.vy-=9.81*t,r.x+=s.vx*t,r.y+=s.vy*t,r.z+=s.vz*t;let a=s.w.length();a>.01&&s.o.quaternion.premultiply(p_.setFromAxisAngle(m_.copy(s.w).divideScalar(a),a*t));let o=e.ground(r.x,r.z,qp).h+s.h;if(r.y<o){r.y=o,s.vy<0&&(s.vy*=-.3);let l=Math.exp(-(qp.surf===2?.8:3.5)*t);s.vx*=l,s.vz*=l,s.w.multiplyScalar(Math.exp(-5*t)),Math.hypot(s.vx,s.vz)<.2&&a<.5&&Math.abs(s.vy)<.4&&(s.rest=!0)}}}clear(){this.live.forEach(t=>this.drop(t)),this.live.length=0}};function ra(i,t){v.modeK=i;let e=Oi[i].maps;v.mapK=e.includes(t)?t:e[0],v.event=i==="race"?v.mapK:i,Qt.mode=v.modeK,Qt.map=v.mapK,Cn(),v.state==="menu"&&ff()}function g_(i){ra(Oi[v.modeK].maps.includes(i)?v.modeK:i==="arena"?"demo":"race",i)}var x_={home:"Frostline",modes:"Modes",maps:"Maps",cars:"Garage",settings:"Settings"};function ds(i){v.viewK=i,Oe("[data-panel]").forEach(e=>{e.hidden=e.dataset.panel!==i}),ft("#title").textContent=x_[i],ft("#back").hidden=i==="home",ft("#menu").dataset.view=i,ft("#go").hidden=i==="home"||i==="settings",ft("#go").textContent=v.flow&&i!=="cars"?"Next":"Start race",(!v.flow||i==="cars")&&(ft("#go").textContent=v.modeK==="race"?"Start race":`Start ${Oi[v.modeK].name.toLowerCase()}`),i==="cars"?ro():(v.world.garage||!rt.spot||i==="home")&&((v.world!==v.openWorld||!rt.home)&&Jp(),rt.home=!0),Fi(v.car,v.modeK==="demo"&&i!=="cars"?v.kit:null),ff();let t=ft(`[data-panel=${i}] [aria-pressed=true]`)||ft(`[data-panel=${i}] button`);t&&t.focus({preventScroll:!0})}function ff(){Oe("[data-mode]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.mode===v.modeK)),Oe("[data-map]").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.map===v.mapK),i.classList.toggle("off",!Oi[v.modeK].maps.includes(i.dataset.map))}),ft("#modetext").textContent=Oi[v.modeK].text,Oe(".best").forEach(i=>{i.textContent=jp()}),ft("#maptext").textContent=er[v.mapK].text,ft("#kits").hidden=v.modeK!=="demo",ft("#sum").textContent=`${Oi[v.modeK].name}, ${er[v.mapK].name}, ${Ce[v.carI].name}`,v.viewK!=="home"&&v.viewK!=="settings"&&!(v.flow&&v.viewK!=="cars")&&(ft("#go").textContent=v.modeK==="race"?"Start race":`Start ${Oi[v.modeK].name.toLowerCase()}`)}function Yp(){if(v.viewK==="home")return;let i=["modes","maps","cars"],t=i.indexOf(v.viewK);v.flow&&t>0?ds(i[t-1]):(v.flow=!1,ds("home"))}function cf(){let i=["modes","maps","cars"],t=i.indexOf(v.viewK);v.flow&&t<2?ds(i[t+1]):lr(v.event)}function $p(i){if(i.code==="Escape"||i.code==="Backspace"){Yp();return}let t=[...Oe(`[data-panel=${v.viewK}] button`),ft("#go")].filter(a=>a.offsetParent),e=t.indexOf(document.activeElement),n={ArrowUp:-1,KeyW:-1,ArrowDown:1,KeyS:1}[i.code]||0,s={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[i.code]||0;if(s&&v.viewK==="cars"){i.preventDefault(),uf(s);return}if(v.viewK==="maps"&&s&&(n=s),!n||!t.length)return;i.preventDefault();let r=t[(e+n+t.length)%t.length];r.focus(),(r.dataset.mode||r.dataset.map||r.dataset.car)&&r.click()}function hf(i){i===v.carI&&v.car||(v.carI=i,v.colI=-1,hc(),v.world.garage&&ro(),so(),ff())}function uf(i){hf(vi[(vi.indexOf(v.carI)+i+vi.length)%vi.length])}function Zp(){ft("#kits .row").innerHTML=Object.entries(ei).map(([i,t])=>`<button data-kit="${i}" aria-pressed="${i===v.kit}">${t.name}</button>`).join(""),ft("#kits p").textContent=ei[v.kit].text,Oe("[data-kit]").forEach(i=>{i.onclick=()=>{v.kit=Qt.kit=i.dataset.kit,Cn(),Fi(v.car,v.kit),Zp()}})}function so(){let i=Ce[v.carI],t=Math.max(...Ce.map(o=>o.top)),e=Ce.map(bp),n=e[v.carI],s=o=>Math.min(...e.map(l=>l[o])),r=Ni(i);ft("#cname").textContent=i.name,ft("#ckind").textContent=i.kind,ft("#cspec").textContent=`${i.engine}, ${r.drive}, ${i.gears.length} gears, ${i.mass} kg`;let a=[["Top speed",i.top/t,`${Math.round(i.top*3.6)} km/h`],["0-100 km/h",s("t100")/n.t100,`${n.t100.toFixed(1)} s`],["Power",n.hp/Math.max(...e.map(o=>o.hp)),`${Math.round(n.hp)} hp`],["100-0 km/h",s("stop")/n.stop,`${Math.round(n.stop)} m`],["Road grip",(i.grip-.7)/.52,""],["Ice grip",i.ice/1.4,""]];ft("#stats").innerHTML=a.map(([o,l,c])=>`<div><span>${o}</span><em><u style="transform:scaleX(${V(l)})"></u></em><small>${c}</small></div>`).join(""),Oe("[data-col]").forEach(o=>o.setAttribute("aria-pressed",+o.dataset.col===v.colI)),ft("#classes").innerHTML=Ya.map(o=>`<button data-cls="${o}" aria-pressed="${o===i.cls}">${o}</button>`).join(""),Oe("[data-cls]").forEach(o=>{o.onclick=()=>hf(vi.find(l=>Ce[l].cls===o.dataset.cls))}),ft("#carlist").innerHTML=vi.filter(o=>Ce[o].cls===i.cls).map(o=>`<button data-car="${o}" aria-pressed="${o===v.carI}">${Ce[o].name}</button>`).join(""),Oe("[data-car]").forEach(o=>{o.onclick=()=>{let l=+o.dataset.car;hf(l);let c=ft(`[data-car="${l}"]`);c&&c.focus()}})}function v_(i){let n=document.createElement("canvas");n.width=256,n.height=144;let s=n.getContext("2d"),r=v.openWorld;if(i==="arena"){s.fillStyle="#28303a",s.fillRect(0,0,256,144),s.translate(256/2,144/2),s.scale(.92,.92);for(let y=0;y<5;y++)s.strokeStyle=y%2?"#59636e":"#a2442a",s.lineWidth=5,s.beginPath(),s.arc(0,0,88-y*6,0,7),s.stroke();s.fillStyle="#737c86",s.beginPath(),s.arc(0,0,62,0,7),s.fill(),s.fillStyle="#d8b48e";for(let y of v.demo.w.boxes)s.fillRect(y.x0*.9,y.z0*.9,y.w,y.d);return n}let a=r.paths[i],o=1e9,l=-1e9,c=1e9,h=-1e9;for(let y=0;y<a.n;y++)o=Math.min(o,a.p[y*2]),l=Math.max(l,a.p[y*2]),c=Math.min(c,a.p[y*2+1]),h=Math.max(h,a.p[y*2+1]);let u=Math.max((l-o)/256,(h-c)/144)*1.22,d=(o+l)/2,f=(c+h)/2,p=y=>(y-d)/u+256/2,x=y=>(y-f)/u+144/2,m=s.createImageData(256,144);for(let y=0;y<144;y++)for(let M=0;M<256;M++){let _=(M-128)*u+d,E=(y-144/2)*u+f;if(Math.abs(_)>Dt-12||Math.abs(E)>Dt-12){m.data.set([58,68,80,255],(y*256+M)*4);continue}let S=r.raw(_,E),T=(r.raw(_-10,E-10)-r.raw(_+10,E+10))*3,A=r.dens[V(Math.round((E+Dt)/4),0,oe-1)*oe+V(Math.round((_+Dt)/4),0,oe-1)]/255;m.data.set(S<0?[70,132,156,255]:[V(150-T-A*88,24,235),V(162-T-A*72,34,240),V(176-T-A*84,40,246),255],(y*256+M)*4)}s.putImageData(m,0,0),s.fillStyle="#4c545e",s.fillRect(p(Lt.x0),x(Lt.z0),(Lt.x1-Lt.x0)/u,(Lt.z1-Lt.z0)/u),s.fillStyle="#c4b5a3";for(let y of r.boxes)y.solid&&s.fillRect(p(y.x0),x(y.z0),(y.x1-y.x0)/u,(y.z1-y.z0)/u);let g=(y,M,_,E,S)=>{s.strokeStyle=E,s.lineWidth=S,s.lineJoin="round",s.beginPath();for(let T=0;T<M;T++)s.lineTo(p(y[T*2]),x(y[T*2+1]));_&&s.closePath(),s.stroke()};for(let y of r.roads)g(y.a,y.n,y.closed,"#2b3038",2);return g(a.p,a.n,a.closed,"#101419",6),g(a.p,a.n,a.closed,"#ff5a1f",3.4),s.fillStyle="#fff",s.beginPath(),s.arc(p(a.p[0]),x(a.p[1]),4,0,7),s.fill(),n}function Kp(){v.modeK=Oi[Qt.mode]?Qt.mode:"race",ra(v.modeK,er[Qt.map]?Qt.map:"city"),Zp(),ft("#modes").innerHTML=Object.entries(Oi).map(([t,e])=>`<button data-mode="${t}">${e.name}</button>`).join(""),Oe("[data-mode]").forEach(t=>{t.onclick=()=>{ra(t.dataset.mode,v.mapK),Fi(v.car,v.modeK==="demo"?v.kit:null)},t.ondblclick=cf}),ft("#maps").innerHTML=Object.entries(er).map(([t,e])=>`<button data-map="${t}"><span>${e.name}</span></button>`).join(""),Oe("[data-map]").forEach(t=>{t.prepend(v_(t.dataset.map)),t.onclick=()=>g_(t.dataset.map),t.ondblclick=cf}),ft("#m-start").onclick=()=>lr(v.event),ft("#m-new").onclick=()=>{v.flow=!0,ds("modes")},Oe("[data-goto]").forEach(t=>{t.onclick=()=>{v.flow=!1,ds(t.dataset.goto)}}),ft("#back").onclick=Yp,ft("#go").onclick=cf,ft("#prev").onclick=()=>uf(-1),ft("#next").onclick=()=>uf(1),ft("#colors").innerHTML=ki.map((t,e)=>`<button data-col="${e}" aria-label="Paint ${e+1}" style="background:#${t.toString(16).padStart(6,"0")}"></button>`).join(""),Oe("[data-col]").forEach(t=>{t.onclick=()=>{v.colI=+t.dataset.col,v.car.M.paint.color.set(ki[v.colI]),Qt.color=v.colI,Cn(),so()}}),Oe(".times").forEach(t=>{t.innerHTML=Object.entries(oi).map(([e,n])=>`<button data-time="${e}">${n.name}</button>`).join("")}),Oe("[data-time]").forEach(t=>{t.onclick=()=>ks(t.dataset.time),t.setAttribute("aria-pressed",t.dataset.time===v.time)}),ft("#slowno").onclick=()=>{ft("#slow").hidden=!0},ft("#slowyes").onclick=()=>ft("[data-q=low]").click(),ft("#quality").innerHTML=Object.entries(Za).map(([t,e])=>`<button data-q="${t}" aria-pressed="${t===v.qk}">${e.name}</button>`).join(""),Oe("[data-q]").forEach(t=>{t.onclick=()=>{Qt.quality=t.dataset.q,Cn(),location.search="",location.search||location.reload()}}),ft("#gearbox").innerHTML=[["auto","Automatic"],["manual","Manual"]].map(([t,e])=>`<button data-gb="${t}" aria-pressed="${t===(Qt.gearbox==="manual"?"manual":"auto")}">${e}</button>`).join(""),Oe("[data-gb]").forEach(t=>{t.onclick=()=>{Qt.gearbox=t.dataset.gb,Cn(),cc(),Oe("[data-gb]").forEach(e=>e.setAttribute("aria-pressed",e===t))}}),ft("#level").innerHTML=Object.entries(rr).map(([t,e])=>`<button data-lv="${t}" aria-pressed="${t===(rr[Qt.level]?Qt.level:"normal")}">${e.name}</button>`).join(""),Oe("[data-lv]").forEach(t=>{t.onclick=()=>{Qt.level=t.dataset.lv,Cn(),Oe("[data-lv]").forEach(e=>e.setAttribute("aria-pressed",e===t))}}),ft("#aids").innerHTML=[["abs","ABS"],["tc","Traction control"]].map(([t,e])=>`<label><input type="checkbox" data-aid="${t}"${Qt[t]!==!1?" checked":""}>${e}</label>`).join(""),Oe("[data-aid]").forEach(t=>{t.onchange=()=>{Qt[t.dataset.aid]=t.checked,Cn(),cc()}});let i={reflections:"Planar reflections",dynamic:"Live car reflections",ripples:"Water ripples",shadows:"Soft shadows",sss:"Subsurface scattering",normals:"Normal maps",particles:"Particles",ao:"Ambient occlusion",vol:"Volumetric light",blur:"Motion blur",bloom:"Bloom",grade:"Colour grading"};ft("#fx").innerHTML=Object.entries(i).map(([t,e])=>`<label><input type="checkbox" data-fx="${t}" checked>${e}</label>`).join(""),Oe("[data-fx]").forEach(t=>{t.onchange=()=>df(t.dataset.fx,t.checked?1:0)}),ft("#resume").onclick=()=>pf(!1),ft("#restart").onclick=()=>lr(v.event),ft("#quit").onclick=aa,ft("#again").onclick=()=>lr(v.event),ft("#rmenu").onclick=aa,so()}function df(i,t){$a[i]=t,i in v.post.on&&(v.post.on[i]=t),i==="reflections"&&(v.lakes.on=!!t,mn.uRefl.value=t,v.lakes.dirty=!0),i==="dynamic"&&(rt.dyn.on=!!t),i==="ripples"&&(rt.rip.on=!!t),i==="sss"&&(mn.uSSS.value=t),i==="normals"&&(mn.uNrm.value=t),i==="shadows"&&(v.sun.castShadow=!!t)}var uc=class{constructor(t={throttle:0,brake:0,steer:0,hand:!1}){this.c=t}step(t,e,n){let s=this.c,r=n?n.speed:0,a=n?V((n.slip-.1)/.1):0,o=e.st||0,l=(u,d,f,p)=>u+V(d-u,-p*t,f*t),c=5.2/(1+(r/34)**2),h=Math.max(o?o*s.steer<0?7-4*V(r/60):c:6-3.4*V(r/60),a*7)*(e.an?1.6:1);return s.steer=l(s.steer,o,h,h),s.throttle=l(s.throttle,e.th||0,7,12),s.brake=l(s.brake,e.br||0,7,14),s.hand=!!e.hb,s}};addEventListener("keydown",i=>{if(!(i.repeat&&!/Arrow|Space/.test(i.code))){if(_n[i.code]=!0,/Arrow|Space/.test(i.code)&&v.state!=="menu"&&i.preventDefault(),v.state==="menu"){$p(i);return}if(i.code==="KeyR"&&n0(),i.code==="KeyQ"&&v.world.arena&&v.demo.swap(),i.code==="KeyF"&&!v.world.arena&&(v.car.repair(),Ln("Repaired")),i.code==="KeyC"&&(v.camMode=(v.camMode+1)%3,rt.snapCam=!0),i.code==="KeyX"&&mf(1),i.code==="KeyZ"&&mf(-1),i.code==="KeyT"){let t=Object.keys(oi);ks(t[(t.indexOf(v.time)+1)%t.length]),Ln(oi[v.time].name)}(i.code==="Escape"||i.code==="KeyP")&&pf(v.state!=="pause")}});addEventListener("keyup",i=>{_n[i.code]=!1});addEventListener("blur",()=>{for(let i in _n)_n[i]=!1});addEventListener("pointerdown",i=>{i.button===0&&v.world&&v.world.arena&&v.state==="drive"&&(v.trigger=!0,i.target.id==="fire"&&i.preventDefault())});for(let i of["pointerup","pointercancel","blur"])addEventListener(i,()=>{v.trigger=!1});var t0=()=>{let i=navigator.getGamepads&&[...navigator.getGamepads()].find(t=>t&&t.connected&&t.buttons.length>7);return rt.fire||v.trigger||!!_n.KeyE||!!(i&&(i.buttons[2].pressed||i.buttons[5].pressed))},mf=i=>{v.state==="drive"&&v.player.manual&&v.player.shift(i)},Qp=[!1,!1];function pf(i){i&&v.state!=="pause"&&v.state!=="done"?(rt.was=v.state,v.state="pause",ft("#pset").append(ft("#settings")),ft("#pause").hidden=!1):!i&&v.state==="pause"&&(v.state=rt.was,ft("#pause").hidden=!0)}var y_=new uc(ii);function e0(i){let t=_n.KeyW||_n.ArrowUp?1:0,e=_n.KeyS||_n.ArrowDown?1:0,n=(_n.KeyA||_n.ArrowLeft?1:0)-(_n.KeyD||_n.ArrowRight?1:0),s=!!_n.Space,r=!1,a=navigator.getGamepads&&[...navigator.getGamepads()].find(o=>o&&o.connected&&o.buttons.length>7);if(a){let o=a.axes[0];Math.abs(o)>.12&&(n=-Math.sign(o)*Math.pow((Math.abs(o)-.12)/.88,1.4),r=!0),t=Math.max(t,a.buttons[7].value),e=Math.max(e,a.buttons[6].value),s=s||a.buttons[0].pressed,[3,1].forEach((l,c)=>{let h=a.buttons[l].pressed;h&&!Qp[c]&&mf(c?-1:1),Qp[c]=h})}rt.auto&&({th:t,br:e,st:n,hb:s}=rt.auto(i)),v.world.arena&&(v.demo.me.dead||v.demo.count>0)&&(t=0,e=0,n=0,s=!0),v.race&&v.race.finish&&(t=0,e=.5),y_.step(i,{th:t,br:e,st:n,hb:s,an:r},v.player)}function gf(){v.mode=null,v.world.arena&&__();for(let i of v.cops)i.car.dispose();v.cops=[],v.ghost&&v.ghost.car&&v.ghost.car.dispose(),v.ghost=null,Mn.siren(0),ft("#pos").style.fontSize=""}function i0(){if(v.ghost={rec:[],play:Qt[ao()]&&Qt[ao()].d,t:0,n:0},v.ghost.play){v.ghost.car=ls(Ce[Qt[ao()].c]||Ce[0],10476799);for(let i of Object.values(v.ghost.car.M))i.transparent=!0,i.opacity=.32,i.depthWrite=!1;v.ghost.car.root.traverse(i=>{i.castShadow=!1}),v.scene.add(v.ghost.car.root)}}function s0(){let i=v.player,t=(l,c)=>Math.round(l*c)/c;!v.race.finish&&v.race.t>=v.ghost.n*.2&&(v.ghost.n++,v.ghost.rec.push(t(i.x,10),t(i.y,100),t(i.z,10),t(i.yaw,1e3)));let e=v.ghost.play;if(!e)return;let n=v.race.t/.2,s=Math.min(e.length/4-2,Math.floor(n)),r=V(n-s),a=s*4,o=a+4;ac(v.ghost.car,it(e[a],e[o],r),it(e[a+1],e[o+1],r),it(e[a+2],e[o+2],r),e[a+3]+Math.atan2(Math.sin(e[o+3]-e[a+3]),Math.cos(e[o+3]-e[a+3]))*r,0,0,0,n*9,0)}function oa(i,t){if(v.world!==i){if(v.world===v.openWorld)for(let e of rt.open)e.userData.show=e.visible,e.visible=!1;if(v.world.garage&&v.garage.show(!1),v.world=v.player.w=i,i===v.openWorld){for(let e of rt.open)e.visible=e.userData.show;v.forest.last.set(1e9,0)}i.garage&&v.garage.show(!0),v.lakes.arena=t||null,ks(v.time),rt.dyn.full=!0,v.tracks.clear()}}function M_(){oa(v.demo.w,v.demo.view.floor),v.demo.start(v.player,v.car,v.kit),ft("#demo").hidden=!1,ft("#racebox").hidden=!1,rt.dyn.full=!0,rt.snapCam=!0,v.camYaw=v.player.yaw}function __(){let i=v.demo.me;i&&i.car.M.paint.color.setHex(i.paint),v.demo.stop(),oa(v.openWorld),v.player.setSpec(Ce[v.carI]),v.car.gun&&(v.car.gun.visible=v.car.pod.visible=!1),ft("#demo").hidden=!0}function r0(i,t,e){let n=Qt.best_kills||0;t>n&&(Qt.best_kills=t,Cn()),fc(i===1?"Last word: you won":`Finished ${i} of ${e.length}`,`${t} wrecked`,t>n?"New personal best":`Best ${n}. ${e[0].name} led with ${e[0].kills}.`)}function a0(i,t){let e={};v.mode={k:i,left:t.mode,score:0,chain:0,mult:1,heat:0,next:4,trail:[],tn:0},ft("#racebox").hidden=!1,ft("#pos").style.fontSize="52px",v.state="drive",i==="demo"?M_():i==="drift"?(v.player.reset(-420,300,1.2),v.player.vx=Math.sin(1.2)*13,v.player.vz=Math.cos(1.2)*13,Ln("Drift!",1.5)):(v.world.paths.city.at(40,e),v.player.reset(e.x,e.z,e.yaw),Ln("Run!",1.5))}function fc(i,t,e){v.state="done",ft("#rtitle").textContent=i,ft("#rtime").textContent=t,ft("#rbest").textContent=e,ft("#result").hidden=!1}function o0(i){let t=v.player,e=v.mode;if(e.k==="demo"){v.demo.update(i,t0(),v.clock),ft("#rt").textContent=Bi(Math.max(0,v.demo.left)),ft("#pos").textContent=v.demo.me?v.demo.me.kills:0,ft("#lap").textContent="wrecked";return}if(e.left-=i,ft("#rt").textContent=Bi(Math.max(0,e.left)),e.k==="drift"){let s=t.speed>4&&t.vF>0?Math.abs(Math.atan2(t.vS,t.vF)):0;if(s>.16&&s<1.5&&!t.air&&t.surf===2?(e.chain+=s*t.speed*i*22,e.hold=.9,e.mult=1+Math.min(4,Math.floor(e.chain/350))):e.chain&&(e.hold-=i)<=0&&(e.score+=Math.round(e.chain*e.mult),Ln(`+${Math.round(e.chain*e.mult)}`,1),e.chain=0,e.mult=1),t.hits.length&&(e.chain=0,e.mult=1),ft("#pos").textContent=e.score,ft("#lap").textContent=e.chain?`Slide ${Math.round(e.chain)} x${e.mult}`:"Slide to score",e.left<=0){e.score+=Math.round(e.chain*e.mult);let a=Qt.best_score||0;e.score>a&&(Qt.best_score=e.score,Cn()),fc("Time up",String(e.score),e.score>a?"New high score":`Best ${a}`)}return}if((e.tn+=i)>.12&&(e.tn=0,e.trail.push(t.x,t.z),e.trail.length>700)){e.trail.splice(0,2);for(let s of v.cops)s.ti=Math.max(0,s.ti-2)}(e.next-=i)<0&&v.cops.length<4&&(e.next=24,b_(),Ln(v.cops.length>1?"More units":"Police!",1.4));let n=1e9;for(let s of v.cops)w_(s,i),n=Math.min(n,Math.hypot(s.v.x-t.x,s.v.z-t.z));if(e.heat=V(e.heat+(n<7.5&&t.speed<4?i/3:-i/2)),ft("#pos").textContent=`${v.cops.length} unit${v.cops.length===1?"":"s"}`,ft("#lap").textContent=e.heat>.02?`Busted ${Math.round(e.heat*100)}%`:n<1e8?`Nearest ${Math.round(n)} m`:"Get moving",Mn.siren(v.cops.length?V(1-n/130):0),e.heat>=1){let s=Ka.chase.mode-e.left;Mn.siren(0),fc("Busted",Bi(s),"You were boxed in. Keep moving.")}else e.left<=0&&(Mn.siren(0),fc("You got away",`${v.cops.length} units`,`Damage ${Math.round(v.car.damage*100)}%`))}function b_(){let i=v.mode.trail,t=Math.max(0,i.length-90-v.cops.length*8)&-2,e=Ce[4-v.cops.length%2],n={v:new Ui({...e,power:.3/(Ni(e).hp/e.mass),grip:e.grip*1.08,ice:1.3,awd:.45,drift:.8},v.world),car:ls(e,15922422),ti:t,stuck:0,ctl:{}},s=new Ne;n.red=new ve,n.blue=new ve;for(let[a,o]of[[-1,n.red],[1,n.blue]]){let l=new Xt(new ne(.5,.12,.24),o);l.position.set(a*.28,e.H+.07,(e.cabin[1]+e.cabin[2])/2),s.add(l)}n.car.body.add(s),new ve().dispose(),v.scene.add(n.car.root),v.cops.push(n),l0(n,t)}function l0(i,t){let e=v.mode.trail,n=e[t],s=e[t+1],r=Math.min(e.length-2,t+6);i.v.reset(n,s,r>t?Math.atan2(e[r]-n,e[r+1]-s):v.player.yaw),i.ti=t,i.stuck=0}function w_(i,t){let e=i.v,n=v.player,s=v.mode.trail,r=Math.hypot(n.x-e.x,n.z-e.z),a,o;if(r<26)a=n.x+n.vx*.35,o=n.z+n.vz*.35,i.ti=Math.max(0,s.length-2);else{for(;i.ti<s.length-2&&Math.hypot(s[i.ti]-e.x,s[i.ti+1]-e.z)<7+e.speed*.4;)i.ti+=2;a=s[i.ti]??n.x,o=s[i.ti+1]??n.z}let l=Math.atan2(a-e.x,o-e.z)-e.yaw;l=Math.atan2(Math.sin(l),Math.cos(l));let c=r<26?n.speed+7:V(34-Math.abs(l)*30,9,44);i.stuck=e.speed<1.5&&r>9?i.stuck+t:0;let h=i.stuck>.8&&i.stuck<2.2,u=i.ctl;for(u.throttle=!h&&e.speed<c?1:0,u.brake=h||e.speed>c+4?1:0,u.steer=V(l*2.6,-1,1)*(h?-1:1),u.hand=!1,(i.stuck>3.2||r>260)&&l0(i,Math.max(0,s.length-80)&-2),i.acc=Math.min((i.acc||0)+t,.1);i.acc>=1/120;)i.acc-=1/120,e.step(1/120,u);for(let f of e.hits)or(i.car,e.yaw,...f);e.hits.length=0,e.bump=e.landed=0,ia(i.car,e);let d=Math.sin(v.clock*14)>0;i.red.color.setRGB(...d?[9,.3,.2]:[.25,.02,.02]),i.blue.color.setRGB(...d?[.02,.03,.25]:[.3,.8,11]),i.car.M.head.emissiveIntensity=rt.lamp?9:3}var oo=-3e3,Wi=-3e3,lo=5.4,dc=(i,t)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Nt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ee(n,3)),i},Bn=(i,t,e,n,s,r,a)=>dc(new ne(i,t,e).translate(n,s,r),a),E_=(i,t,e,n,s,r,a=16)=>dc(new ie(i,i,t,a).translate(e,n,s),r),xf=class{constructor(t){this.garage=!0,this.W=t*lo/2+1.5}raw(){return 0}ground(t,e,n){return n.h=0,n.surf=0,n.rd=99,n}hit(){}near(){return 0}inBuilding(t,e,n){return Math.abs(t-oo)>this.W-n||e-Wi<-5.4+n||e-Wi>9.4-n}},pc=class{constructor(t,e,n,s,r){this.order=s,this.make=r,this.scene=e;let a=s.length,o=this.w=new xf(a),l=o.W,c=this.G=new Ne,h=tn(4);c.position.set(oo,0,Wi),c.visible=!1,e.add(c),this.cars=[];let u=(R,L,k=!1)=>{let N=new Xt(R,L);return N.castShadow=k,N.receiveShadow=!0,c.add(N),N},d=Xn({vertexColors:!0,roughness:.55,metalness:.15,side:pe}),f=[],p=[],x=(R,L,k,N,G,H,st=0)=>p.push(new ne(R,L,k).rotateY(st).translate(N,G,H).toNonIndexed());f.push(Bn(l*2,4.6,.2,0,2.3,-5.6,7173760),Bn(l*2,4.6,.2,0,2.3,9.6,5857642),Bn(.2,4.6,15.4,-l,2.3,2,6515829),Bn(.2,4.6,15.4,l,2.3,2,6515829),Bn(l*2,.2,15.4,0,4.7,2,3817544),Bn(l*2,.5,.06,0,.25,-5.47,2304045));for(let R of[-3.6,7.2])f.push(dc(new ie(.22,.22,l*2,14).rotateZ(Math.PI/2).translate(0,4.35,R),7897739));for(let R=0;R<a;R++){let L=this.bayX(R)-oo;for(let G=0;G<13;G++)f.push(Bn(3.3,.2,.05,L,.6+G*.23,-5.44+G%2*.012,9213342));f.push(Bn(.12,3.3,.12,L-1.72,1.9,-5.4,1514271),Bn(.12,3.3,.12,L+1.72,1.9,-5.4,1514271));let k=L+lo/2;f.push(Bn(.36,4.6,.36,k,2.3,-5.2,8095119),Bn(.4,.9,.4,k,.45,-5.2,13193247));let N=[10234390,2574962,2764597][R%3];f.push(Bn(1,.95,.5,L-2.3+.1,.55,-5,N),Bn(1.04,.05,.54,L-2.2,1.05,-5,10133928));for(let G=0;G<4;G++)f.push(Bn(.8,.02,.03,L-2.2,.28+G*.2,-4.73,13028562));for(let G=0;G<4;G++)f.push(dc(new Ke(.25,.1,8,18).rotateX(Math.PI/2).translate(L+2.05,.12+G*.2,-4.95),1053204));h()<.6&&f.push(E_(.29,.88,L+1.45,.44,-5.05,[3107404,11549212][R%2])),x(3.2,.05,.05,L,3.62,-5.36);for(let[G,H]of[[0,0],[-1.35,0],[1.35,0],[0,2.6],[-1.35,2.6],[1.35,2.6],[-.675,1.3],[.675,1.3]])for(let st=0;st<6;st++){let J=st/6*6.2832;x(.8,.05,.06,L+G+Math.cos(J)*.72,4.42,H+Math.sin(J)*.72,-J+Math.PI/2)}}u(me(f),d),this.led=new ve({color:new Nt(7,7.4,8.2)});let m=u(me(p),this.led);m.receiveShadow=!1;let g=document.createElement("canvas");g.width=1024,g.height=96;let y=g.getContext("2d");y.fillStyle="#101317",y.fillRect(0,0,1024,96),y.fillStyle="#ff5a1f",y.fillRect(0,84,1024,12),y.fillStyle="#f0f4f7",y.font="700 66px Bahnschrift, Arial Narrow, sans-serif",y.textBaseline="middle",y.fillText("FROSTLINE  GARAGE",26,44);let M=new yn(g);M.colorSpace=Re,M.wrapS=vn,M.repeat.set(Math.round(l/3.4),1);let _=u(new Pe(l*2,.62).translate(0,4.1,-5.46),new ve({map:M,color:11579568}));_.receiveShadow=!1;let E=n.asphalt||n.road,S=Le(new ce({color:16777215}),R=>{R.uniforms.tP={value:E.pack},R.uniforms.tS={value:n.snow.pack},R.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),R.fragmentShader=`uniform sampler2D tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR; vec3 gN;
`+R.fragmentShader.replace("#include <map_fragment>",`vec2 p = vW.xz - vec2( ${oo}., ${Wi}. ); vec4 a = texture2D( tP, p * .4 ), n = texture2D( tS, p * .045 ), m = texture2D( tS, p.yx * .21 );
          vec3 b = vec3( .115, .12, .128 ) * ( .72 + .6 * n.x ) * ( .9 + .25 * m.y ); float bx = abs( fract( p.x / ${lo} + ${a%2?"0.":".5"} ) - .5 ) * ${lo}, ln = smoothstep( .05, .035, bx ) * step( p.y, 2.9 ) * step( -3., p.y );
          b = mix( b, vec3( .62, .3, .08 ), ln * ( .6 + .3 * m.y ) ); vec2 jt = abs( fract( p / 2.7 ) - .5 ) * 2.7; b *= 1. - .35 * smoothstep( .012, .004, min( jt.x, jt.y ) );
          gR = mix( .1, .3, n.y * m.x ); gN = normalize( vec3( ( n.xy - .5 ) * .03 + ( a.xy - .5 ) * .03, 1. ).xzy ); diffuseColor.rgb = b;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .05 + .95 * pow( 1. - saturate( dot( V, gN ) ), 5. ); reflectedLight.indirectSpecular = textureLod( tRefl, vR.xy / vR.w + gN.xz * .12, gR * 7. ).rgb * min( fr + .1, 1. ); }")},"garagefloor");this.floor=u(new Pe(l*2,15.4).rotateX(-Math.PI/2).translate(0,0,2),S);let T=new Ci,A=new ve({color:1382428,side:fn});T.add(new Xt(new ne(26,4.6,15).translate(0,1.4,2),A));let w=[];for(let R=-10.8;R<=10.8;R+=1.35)for(let L of[0,2.6])w.push(new ne(.95,.05,.5).translate(R,3.5,L));T.add(new Xt(me(w),new ve({color:new Nt(7,7.4,8.2)})),new Xt(new ne(24,.5,.05).translate(0,2.4,9),new ve({color:new Nt(2.2,2.1,2)})));let b=new As(t);this.env=b.fromScene(T,.02).texture,this.look={...oi.noon,sun:[1,.97,.92],sunI:1.6,exp:.95,vol:0,night:0,grade:{lift:[0,.002,.006],gamma:[1,1,1],gain:[1.02,1,1],sat:1.1,con:1.08}},this.dir=new D(.28,1,.42).normalize()}bayX(t){return oo+(t-(this.order.length-1)/2)*lo}light(t,e){return t.environment=this.env,t.environmentIntensity=1.15,t.fog.density=0,e.color.setRGB(...this.look.sun),e.intensity=this.look.sunI,this.dir.clone()}fill(t){let e=this.order.findIndex((n,s)=>!this.cars[s]);if(e>=0){let n=this.make(this.order[e]);n.root.position.set(this.bayX(e),0,Wi),n.root.rotation.y=.5,this.scene.add(n.root),this.cars[e]=n}return this.cars.forEach((n,s)=>{n.root.visible=this.G.visible&&this.order[s]!==t}),e>=0}show(t){this.G.visible=t;for(let e of this.cars)e&&(e.root.visible=t)}};function Jp(){if(!rt.spot){let i=1e9,t=0,e=0;for(let n=0;n<6.28;n+=.05)for(let s=280;s<470;s+=6){let r=-350+Math.cos(n)*s,a=250+Math.sin(n)*s,o=v.openWorld.raw(r,a),l=Math.abs(o+1.4)+Math.abs(n-.6)*.8;l<i&&(i=l,t=r,e=a)}rt.spot=[t,e,Math.atan2(-350-t,250-e)+.9]}oa(v.openWorld),v.player.reset(...rt.spot),rt.snapCam=!0}function ro(){let i=v.world.garage;oa(v.garage.w,v.garage.floor),v.player.reset(v.garage.bayX(vi.indexOf(v.carI)),Wi,.5),i||(rt.snapCam=!0,v.drag=0),rt.dyn.full=!0}function aa(){gf(),v.car.repair(),v.player.hits.length=0,ft("[data-panel=settings]").prepend(ft("#settings")),v.state="menu",v.race=null,lf(),rt.brk.reset(),v.openWorld.extra=[],rt.gates.count=0,rt.arch.visible=!1,v.tracks.clear(),v.flow=!1,ft("#menu").hidden=!1,ft("#hud").hidden=!0,ft("#pause").hidden=!0,ft("#result").hidden=!0,ds("home")}function lr(i){gf(),rt.brk.reset(),v.openWorld.extra=[],v.car.repair(),v.player.hits.length=0,er[i]?ra("race",i):ra(i,v.mapK),v.event=i;let t=i==="trial"?{...Ka[v.mapK],solo:!0,laps:1}:Ka[i];oa(v.openWorld),Fi(v.car,i==="demo"?v.kit:null),lf(),v.race=null,Mn.start(),ft("#menu").hidden=ft("#pause").hidden=ft("#result").hidden=!0,ft("#hud").hidden=!1,ft("#msg").textContent="",v.tracks.clear(),rt.snapCam=!0,document.activeElement&&document.activeElement.blur(),rt.gates.count=0,rt.arch.visible=!1;let e={};if(i==="free"){let n=v.world.paths.loop,s=v.world.paths.city;v.world.paths[v.mapK].at(v.mapK==="forest"?60:30,e),v.player.reset(e.x-Math.cos(e.yaw)*3,e.z+Math.sin(e.yaw)*3,e.yaw);let a=Ce.filter(l=>l.sedan),o=a.length;for(let l=0;l<6;l++){let c=l%2,h=new na(a[l%o],ki[(l*3+2)%8],n,n.len*(.72+.03+l*.045+(l>3?.3:0))%n.len,-3,.6+.05*l,4,{dir:c?-1:1,top:19+l});v.rivals.push(h)}for(let l=0;l<3;l++){let c=new na(a[(l+1)%o],ki[(l*3+4)%8],s,s.len*(.12+l*.3),-3,.8,4,{top:11});v.rivals.push(c)}v.state="drive",ft("#racebox").hidden=!0,Ln("Free roam",2)}else if(t.mode)a0(i,t);else{let n=v.world.paths[t.path],s=n.closed?70:30;n.at(s-6,e),v.player.reset(e.x+Math.cos(e.yaw)*-2.4,e.z+Math.sin(e.yaw)*2.4,e.yaw),v.race={e:t,p:n,laps:t.laps,idx:e.i,dist:s-6,t:0,start:s+34,count:3.99,finish:0,off:0,lap:1},v.race.end=n.closed?v.race.start+n.len*t.laps:n.len-30,t.solo&&i0();let r=Ce[v.carI],a=Ce.filter(d=>d!==r).sort((d,f)=>Math.abs(d.top-r.top)-Math.abs(f.top-r.top));for(let d=0;d<(t.solo?0:5);d++)v.rivals.push(new na(a[d%a.length],ki[(d*3+1)%8],n,s+.5+d*6.5,d%2?-2.4:2.4,.9+.035*(d*2%5),t.alat,{race:!0,wide:t.path==="ice"?4.5:3.2,limit:t.path==="ice"?6:4.4}));let o=new Gt,l={},c=t.path==="ice"?8.5:7.6,h=0,u=t.path==="ice"?26:n.len/55;for(let d=v.race.start;d<Math.min(n.len,v.race.end+1)&&h<118;d+=u){n.at(d,e);for(let f of[-1,1]){let p=e.x+Math.cos(e.yaw)*c*f,x=e.z-Math.sin(e.yaw)*c*f;rt.gates.setMatrixAt(h++,o.makeScale(1,t.path==="ice"?.35:.5,1).setPosition(p,v.world.ground(p,x,l).h-.1,x))}}rt.gates.count=h,rt.gates.instanceMatrix.needsUpdate=!0,rt.brk.setGates(h),n.at(v.race.start,e),c0(e),v.state="count",ft("#racebox").hidden=!1}}function c0(i){rt.arch.visible=!0,rt.arch.position.set(i.x,v.world.ground(i.x,i.z,{}).h-.3,i.z),rt.arch.rotation.y=i.yaw}function n0(){let i={};if(v.world.arena){if(!v.demo.me.dead&&v.player.speed<6){let t=Math.atan2(3e3-v.player.x,3e3-v.player.z);v.player.reset(v.player.x+Math.sin(t)*2,v.player.z+Math.cos(t)*2,t),rt.snapCam=!0}return}if(v.race)v.race.p.at(v.race.dist,i),v.player.reset(i.x,i.z,i.yaw);else{let t=1e9,e;for(let n of[v.world.paths.loop,v.world.paths.forest,v.world.paths.link])for(let s=0;s<n.n;s+=2){let r=Math.hypot(n.p[s*2]-v.player.x,n.p[s*2+1]-v.player.z);r<t&&(t=r,e=[n.p[s*2],n.p[s*2+1],n.yaw[s]])}v.player.reset(...e)}v.tracks.clear(),rt.snapCam=!0}function h0(i){let t=v.race.p;if(v.state==="count"){let r=Math.ceil(v.race.count);v.race.count-=i;let a=Math.ceil(v.race.count);(r!==a||!v.race.said)&&(v.race.said=1,a>0&&(Ln(String(a),1),Mn.beep(440))),v.race.count<=0&&(v.state="drive",Ln("GO",1),Mn.beep(880,.4));return}v.race.finish||(v.race.t+=i);let e=v.race.idx,n=1e9;for(let r=-12;r<=24;r++){let a=t.i(v.race.idx+r),o=Math.hypot(t.p[a*2]-v.player.x,t.p[a*2+1]-v.player.z);o<n&&(n=o,e=v.race.idx+r)}if(t.closed||(e=V(e,0,t.n-1)),n<34?(v.race.dist+=(e-v.race.idx)*t.step,v.race.idx=e,v.race.off=0):v.race.off+=i,v.race.off>1.5)ft("#warn").hidden=!1;else{let r=t.at(v.race.dist,{}),a=Math.cos(r.yaw-v.player.yaw);ft("#warn").hidden=!(a<-.5&&v.player.speed>5)}ft("#warn").textContent=v.race.off>1.5?"Off the course. Press R to return.":"Wrong way";for(let r of v.rivals)!r.done&&r.s>=v.race.end-(t.closed?0:4)&&(r.done=v.race.t);v.race.pos=1+v.rivals.filter(r=>v.race.finish?r.done&&r.done<v.race.finish:r.s>v.race.dist).length;let s=V(Math.floor((v.race.dist-v.race.start)/t.len)+1,1,v.race.laps);if(s>v.race.lap&&(v.race.lap=s,Ln(s===v.race.laps?"Final lap":`Lap ${s}`),Mn.beep(660,.25)),!t.closed&&v.race.dist>500&&!v.race.moved&&(v.race.moved=1,c0(t.at(v.race.end,{}))),!v.race.finish&&v.race.dist>=v.race.end){v.race.finish=v.race.t;let r=mc(),a=Qt[r],o=!a||v.race.t<a;o&&(Qt[r]=v.race.t,v.ghost&&(Qt[ao()]={c:v.carI,d:v.ghost.rec}),Cn()),ft("#rtitle").textContent=v.race.e.solo?"Run complete":v.race.pos===1?"You won":`Finished ${["","1st","2nd","3rd","4th","5th","6th"][v.race.pos]}`,ft("#rtime").textContent=Bi(v.race.t),ft("#rbest").textContent=o?"New personal best":`Best ${Bi(a)}`,setTimeout(()=>{v.race&&v.race.finish&&(ft("#result").hidden=!1)},1600),Mn.beep(990,.6)}}var mc=()=>v.event==="trial"&&v.mapK!=="forest"?`best_trial_${v.mapK}`:`best_${v.event}`,ao=()=>v.mapK==="forest"?"ghost":`ghost_${v.mapK}`;function f0(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),s=Hi/256;for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=o*s-Dt,c=a*s-Dt,h=v.world.raw(l,c),u=(v.world.raw(l-14,c-14)-v.world.raw(l+14,c+14))*2.2,d=(a*256+o)*4,f=v.world.dens[Math.round(a*s/4)*oe+Math.round(o*s/4)]/255,p=h<0?[74,138,160]:[V(128-u-f*42,40,225),V(140-u-f*30,50,232),V(152-u-f*40,60,240)];n.data.set([...p,255],d)}e.putImageData(n,0,0),e.fillStyle="#123f52";for(let[a,o,l]of sr)e.beginPath(),e.arc((a+Dt)/s,(o+Dt)/s,l*.86/s,0,7),e.fill();e.strokeStyle="#1a1e24",e.lineWidth=2.4;for(let a of v.world.roads){e.beginPath();for(let o=0;o<=a.n;o++){let l=o%a.n*2;if(o===a.n&&!a.closed)break;e.lineTo((a.a[l]+Dt)/s,(a.a[l+1]+Dt)/s)}e.stroke()}let r=a=>(a+Dt)/s;e.fillStyle="#59626d",e.fillRect(r(Lt.x0),r(Lt.z0),(Lt.x1-Lt.x0)/s,(Lt.z1-Lt.z0)/s),e.fillStyle="#c9b8a4";for(let a of v.world.boxes)a.solid&&e.fillRect(r(a.x0),r(a.z0),(a.x1-a.x0)/s,(a.z1-a.z0)/s);return t}function Ln(i,t=1.2){ft("#msg").textContent=i,ft("#msg").classList.add("on"),v.flashT=t}var vf=0;function d0(i){if(v.flashT>0&&(v.flashT-=i)<=0&&ft("#msg").classList.remove("on"),v.hudT+=i,v.hudT<.05)return;v.hudT=0;let t=v.player;if(t.manual&&t.erpm>t.d.red*.99&&t.g<t.d.ratio.length&&v.state==="drive"&&ii.throttle>.5?(vf+=.05)>.6&&(Ln("Shift up: X",.6),vf=0):vf=0,ft("#kmh").textContent=Math.round(t.speed*3.6),ft("#gear").textContent=t.gear||"R",ft("#rev").style.transform=`scaleX(${t.rpm})`,ft("#dmg").textContent=v.car.damage>.01?`Damage ${Math.round(v.car.damage*100)}%`:"",ft("#rev").classList.toggle("hot",t.rpm>.88),ft("#surf").textContent=t.air?"Airborne":["Asphalt","Snow","Ice","Water"][t.surf],v.race?(ft("#pos").textContent=v.race.pos||6,ft("#lap").textContent=v.race.laps>1?`Lap ${v.race.lap} of ${v.race.laps}`:`${Math.round(V((v.race.dist-v.race.start)/(v.race.end-v.race.start))*100)}% complete`,ft("#rt").textContent=Bi(v.race.t)):ft("#warn").hidden=!0,v.world.arena){let o=ft("#map"),l=o.getContext("2d");v.demo.map(l,o.width),u0(l,o.width);return}let e=ft("#map"),n=e.getContext("2d"),s=e.width,r=.62,a=256/Hi;if(n.save(),n.clearRect(0,0,s,s),n.beginPath(),n.arc(s/2,s/2,s/2-1,0,7),n.clip(),n.translate(s/2,s*.62),n.rotate(t.yaw+Math.PI),n.scale(r/a*.25,r/a*.25),n.translate(-(t.x+Dt)*a,-(t.z+Dt)*a),n.drawImage(rt.map,0,0),v.race){n.strokeStyle="#ff5a1f",n.lineWidth=2,n.beginPath();for(let o=0;o<v.race.p.n;o+=3)n.lineTo((v.race.p.p[o*2]+Dt)*a,(v.race.p.p[o*2+1]+Dt)*a);v.race.p.closed&&n.closePath(),n.stroke()}for(let o of v.rivals)n.fillStyle="#fff",n.strokeStyle="#111",n.lineWidth=.8,n.beginPath(),n.arc((o.x+Dt)*a,(o.z+Dt)*a,2.3,0,7),n.fill(),n.stroke();n.restore(),u0(n,s)}function u0(i,t){i.fillStyle="#ff5a1f",i.strokeStyle="#fff",i.lineWidth=2,i.beginPath(),i.moveTo(t/2,t*.62-10),i.lineTo(t/2+7,t*.62+8),i.lineTo(t/2-7,t*.62+8),i.closePath(),i.fill(),i.stroke()}function jp(){let i=v.event==="demo"?Qt.best_kills&&`${Qt.best_kills} wrecked`:v.event==="drift"?Qt.best_score&&`${Qt.best_score} points`:Qt[mc()]&&Bi(Qt[mc()]);return i&&v.event!=="free"&&v.event!=="chase"?`Best ${i}`:""}addEventListener("pointerdown",i=>{v.state==="menu"&&i.target.id==="view"&&(v.dragX=i.clientX)});addEventListener("pointermove",i=>{v.dragX!==null&&(v.drag-=(i.clientX-v.dragX)*.006,v.dragX=i.clientX)});addEventListener("pointerup",()=>{v.dragX=null});var ln={back:0,lean:0,dip:0,dv:0},m0=i=>{ln.dv-=i*2.6};function g0(i,t){if(rt.eye){let p=rt.eye;v.cam.position.set(...p.p),v.cam.lookAt(...p.t),v.cam.fov=p.f||40,v.cam.updateProjectionMatrix();return}let e=v.player,n=e.speed||0;if(t){let p=v.world.garage,x=innerWidth>700;v.orbit+=p?0:i*.07;let m=p?.12+Math.sin(v.clock*.16)*.2+v.drag:v.orbit+v.drag,g=p?7.1:6.4+Math.sin(v.orbit*.7)*.4;ge.set(e.x+Math.sin(m)*g,p?1.35:0,e.z+Math.cos(m)*g),p?ge.z=V(ge.z,Wi-4.6,Wi+8.6):ge.y=Math.max(e.y+1.15,v.world.ground(ge.x,ge.z,{}).h+.7);let y=x?p?1.05:1.25:0;Yn.set(e.x-Math.cos(m)*y,e.y+(x?.5:1.3),e.z+Math.sin(m)*y);let M=rt.snapCam?1:Math.min(1,i*5);Ju.lerp(ge,M),tr.lerp(Yn,M),rt.snapCam=!1,v.cam.position.copy(Ju),v.cam.lookAt(tr),v.cam.fov=46,v.cam.updateProjectionMatrix();return}let s=n>5&&e.vF>0?Math.atan2(e.vx,e.vz):e.yaw,r=Math.atan2(Math.sin(s-e.yaw),Math.cos(s-e.yaw)),a=_n.KeyB?Math.PI:0,o=e.yaw+V(r,-.9,.9)*.75;r=Math.atan2(Math.sin(o-v.camYaw),Math.cos(o-v.camYaw)),v.camYaw=rt.snapCam?e.yaw:v.camYaw+r*Math.min(1,i*5.5);let l=v.camYaw+a,c=Math.sin(l),h=Math.cos(l);if(v.shake*=Math.exp(-5*i),rt.snapCam&&(ln.back=ln.lean=ln.dip=ln.dv=0),i>.001){ln.back=it(ln.back,V((e.ax||0)*.075,-.55,.75),1-Math.exp(-3.2*i)),ln.lean=it(ln.lean,V((e.ay||0)/11,-1,1),1-Math.exp(-4*i));for(let p=Math.min(i,.1),x=Math.ceil(p/.01),m=0;m<x;m++)ln.dv+=(-110*ln.dip-15*ln.dv)*(p/x),ln.dip=V(ln.dip+ln.dv*(p/x),-.3,.2)}let u=v.clock,d=v.shake*.13+(e.surf===1&&!e.air?Math.min(n,45)*22e-5:0);if(v.camMode===2){ge.set(0,e.s.H*.86,.55).applyEuler(v.car.root.rotation).add(v.car.root.position),v.cam.position.copy(ge);let p=e.yaw+a;ge.add(Yn.set(Math.sin(p),Math.sin(e.pitch)-.06,Math.cos(p))),v.cam.up.set(0,1,0),v.cam.lookAt(ge)}else{let p=v.camMode?8.2:5.7+n*.012+ln.back,x=v.camMode?2.9:1.75;ge.set(e.x-c*p,e.y+x,e.z-h*p);let m=v.world.ground(ge.x,ge.z,{}).h+.6;ge.y<m&&(ge.y=m),rt.snapCam&&(tr.y=ge.y),tr.y=it(tr.y,ge.y,Math.min(1,i*7));for(let g=0;g<8&&v.world.inBuilding(ge.x,ge.z,.5);g++)ge.x=it(ge.x,e.x,.14),ge.z=it(ge.z,e.z,.14);v.cam.position.set(ge.x,Math.max(tr.y+ln.dip,m),ge.z),Yn.set(e.x+c*4,e.y+.95+ln.dip*.4,e.z+h*4),v.cam.lookAt(Yn)}v.cam.position.x+=Math.sin(u*41)*d*.5,v.cam.position.y+=(Math.sin(u*53+1)+Math.sin(u*31))*d*.35,v.cam.rotateZ(ln.lean*.016);let f=(v.camMode===2?70:56)+V(n/80)*20;v.cam.fov=rt.snapCam?f:it(v.cam.fov,f,Math.min(1,i*3)),v.cam.updateProjectionMatrix(),rt.snapCam=!1,v.post&&(v.post.first=v.post.first||S_())}var p0=new xi;function S_(){let i=p0.distanceToSquared(v.cam.position)>400;return p0.copy(v.cam.position),i}var x0=new Gt,T_=new xi;function v0(){let i=0,t=(e,n,s,r,a)=>{let o=v.world.ground(n,s,{}),l=1-V((a-o.h)/1.5);x0.compose(ge.set(n,Math.max(o.h,a)*1+.03,s),Bp.copy(e.root.quaternion),T_.set(e.spec.W*1.25*l+.01,1,e.spec.L*1.12*l+.01)),rt.blob.setMatrixAt(i++,x0)};if(t(v.car,v.player.x,v.player.z,v.player.yaw,v.player.y),v.world.arena)for(let e of v.demo.f)e.ai&&t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of v.cops)t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of v.rivals)i<12&&t(e.car,e.x,e.z,e.yaw,e.y);rt.blob.count=i,rt.blob.instanceMatrix.needsUpdate=!0}function y0(i){for(let r of v.player.hits)if(or(v.car,v.player.yaw,...r))for(let a=0;a<10;a++)v.spray.emit(v.player.x+r[0],v.player.y+.6,v.player.z+r[1],r[2]*3+(Math.random()-.5)*6,1.5+Math.random()*3,r[3]*3+(Math.random()-.5)*6,.18,.8,.7);v.player.hits.length=0;let t=v.player,e=Math.sin(t.yaw),n=Math.cos(t.yaw),s=()=>Math.random()-.5;if(t.bump>.05){v.shake=Math.max(v.shake,t.bump),Mn.thump(t.bump);for(let r=0;r<14*t.bump;r++)v.spray.emit(t.x+s()*2,t.y+.8,t.z+s()*2,s()*7,2+Math.random()*3,s()*7,.5,.7,.8);t.bump=0}if(t.landed){m0(t.landed),v.shake=Math.max(v.shake,t.landed*.25);for(let r=0;r<18;r++)v.spray.emit(t.x+s()*2,t.y+.2,t.z+s()*3.5,t.vx*.5+s()*6,1+Math.random()*2,t.vz*.5+s()*6,.7,.55,.9);t.landed=0}for(let r=0;r<4;r++){let a=t.wh[r],o=r%2?-1:1,l=a.x,c=a.z,h=a.n>.3&&!t.air,u=V(a.slip,0,1.3),d=a.surf===3,f=d?0:a.surf===0?u*.85:a.surf===1?.26+u*.2:.12+u*.4;if(v.tracks.add(r,l,a.h,c,n,-e,f,h&&t.speed>.6&&f>.06,a.surf,t.s.tw*(a.surf===1?.62:.5)),r<2&&a.slip<.3&&!d)continue;let x=(h?(d?t.speed*.05:a.surf===1?t.speed*.022:t.speed*.0045)+u*t.speed*.014+(r>1?t.wspin*1.1:0):0)*i*60;x=Math.floor(x)+(Math.random()<x%1?1:0);for(let m=0;m<Math.min(x,4);m++)v.spray.emit(l+s()*.4,a.h+.12,c+s()*.4,t.vx*.42+s()*2.6+n*o*(t.slip*3+(d?1.5+t.speed*.12:0)),1.1+Math.random()*(1.4+t.speed*.035),t.vz*.42+s()*2.6-e*o*(t.slip*3+(d?1.5+t.speed*.12:0)),.35+Math.random()*.5,a.surf===0?.24:.42,.5+Math.random()*.6)}(rt.lamp||Math.random()<.3)&&t.speed<14&&Math.random()<i*14&&v.spray.emit(t.x-e*t.s.L/2,t.y+.3,t.z-n*t.s.L/2,t.vx-e*.8,.9,t.vz-n*.8,.16,.16,1.1);for(let r of v.rivals)r.v>8&&Math.random()<i*22&&Math.hypot(r.x-t.x,r.z-t.z)<90&&v.spray.emit(r.x-Math.sin(r.yaw)*1.8+s()*1.5,r.y+.15,r.z-Math.cos(r.yaw)*1.8+s()*1.5,Math.sin(r.yaw)*r.v*.4,1.4,Math.cos(r.yaw)*r.v*.4,.6,.3,.9)}var yf=new xi(1e6,0,0);function M0(i){let t=v.player,e=rt.rip,n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=Math.min(1,t.speed/14);if(t.speed>.4){for(let o=0;o<4;o++)t.wh[o].surf===3&&e.drop(t.wh[o].x,t.wh[o].z,.5,-.012-.03*r);let a=t.s.L*.42;$n(t.x+n*a,t.z+s*a)>1&&(e.drop(t.x+n*(a+.4),t.z+s*(a+.4),1.1,.05*r),e.drop(t.x-n*a,t.z-s*a,1.1,-.03*r))}if(Math.random()<i*5){let a=t.x+(Math.random()-.5)*50,o=t.z+(Math.random()-.5)*50;$n(a,o)>1&&e.drop(a,o,.45,.09)}e.update(t.x,t.z,i)}async function A_(){await ni("Starting the renderer",.05),v.R=new sl({canvas:ft("#view"),antialias:!1,powerPreference:"high-performance"}),v.R.outputColorSpace=Pi,v.R.toneMapping=Ti,v.R.info.autoReset=!1;let i=v.R.getContext(),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"",n=new URLSearchParams(location.search).get("q");v.qk=n||Qt.quality||(/Intel.*(HD|UHD)|SwiftShader|Basic Render|Mali|Adreno/i.test(e)?"low":/RTX|RX [67]/i.test(e)?"high":"medium"),Za[v.qk]||(v.qk="medium"),v.q=Za[v.qk],cp(v.q.taps),v.scene=new Ci,v.scene.fog=new rl(16777215,5e-4),v.cam=new hn(58,1,.3,5200),await ni("Painting snow, rock, ice and asphalt",.15),await ni("Unpacking photo textures and skies",.18);let s=await Ap();rt.hdr=s?s.hdr:{},v.T=Rp(s),await ni("Raising mountains and freezing lakes",.35),v.world=new Gl,await ni("Planting the forest",.55),v.world.scatter(),await ni("Building terrain",.65),v.terrain=new Wl(v.scene,v.world,v.T),v.lakes=new Xl(v.R,v.scene,v.world,v.T,mn),v.forest=new ql(v.R,v.scene,v.world,v.T),v.forest.near=v.q.near,v.forest.far=v.q.far,Lp(v.scene,v.world,v.T,rt),rt.city=new Yl(v.scene,v.world,v.T,s),await ni("Raising pylons, turbines and jetties",.72),rt.props=new Jl(v.scene,v.world,v.q.detail),rt.rip=new Hl(v.R,mn,v.q.rip),rt.floes=new Vl(v.scene,rt.props.mat,tn(5)),rt.dyn=new jl(v.R,v.scene,mn,v.q.cube,v.q.rate),rt.open=v.scene.children.slice(),await ni("Building the demolition arena",.76),v.openWorld=v.world,await ni("Lighting the sky",.8),v.sky=new Ql(v.R,v.scene),v.sun=new wl(16777215,3),v.sun.castShadow=!0,v.sun.shadow.mapSize.set(v.q.shadow,v.q.shadow),v.sun.shadow.bias=-.0012,v.sun.shadow.normalBias=.05;let r=v.sun.userData.ext=v.qk==="low"?48:64;Object.assign(v.sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:420}),v.scene.add(v.sun,v.sun.target),v.R.shadowMap.enabled=!0,v.R.shadowMap.type=Mu,v.R.shadowMap.autoUpdate=!1,v.spot=new bl(15003391,0,110,.5,.65,1.3),v.scene.add(v.spot,v.spot.target),v.snow=new tc(v.scene,v.q.snow),v.spray=new Us(v.scene,v.T.puff,v.qk==="low"?220:420),v.tracks=new ec(v.scene),v.post=new nc(v.R,v.q),rt.blob=new _e(new Pe(1,1).rotateX(-Math.PI/2),new ve({map:v.T.blob,blending:Ss,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),12),rt.blob.frustumCulled=!1,rt.blob.renderOrder=54,rt.blob.count=0,v.scene.add(rt.blob),rt.gates=new _e(new ie(.13,.13,3.4,8).translate(0,1.7,0),new ve({color:new Nt(6,1.5,.15)}),120),rt.gates.count=0,rt.gates.frustumCulled=!1,v.scene.add(rt.gates),rt.arch=R_(),rt.arch.visible=!1,v.scene.add(rt.arch),rt.brk=new sc(v.scene,v.world,rt.city,rt.props,rt.gates,{spray:v.spray,sound:Mn,eye:()=>v.cam.position}),rt.solids=new oc(v.scene,v.world,rt.props.parked),rt.debris=new lc(v.scene);let a=rt.brk.reset.bind(rt.brk);rt.brk.reset=()=>{a(),rt.solids.reset(),rt.debris.clear()},v.demo=new rc({scene:v.scene,T:v.T,U:mn,CARS:Ce,COLORS:ki,makeCar:ls,Vehicle:Ui,poseV:ia,crumple:or,sound:Mn,flash:Ln,shake:o=>{v.shake=Math.max(v.shake,o)},snap:()=>{rt.snapCam=!0,v.tracks.clear()},done:r0}),await ni("Opening the garage",.86),v.garage=new pc(v.R,v.scene,v.T,vi,o=>ls(Ce[o],Ce[o].color,{fancy:v.q.fancy})),v.carI=V(Qt.car|0,0,Ce.length-1),v.colI=Qt.color??-1,v.time=oi[Qt.time]?Qt.time:"dawn",v.player=new Ui(Ce[v.carI],v.world),cc(),rt.map=f0(),hc(),ks(v.time),Kp(),_0(),addEventListener("resize",_0),aa(),await ni("Warming up shaders",.95),Mf(performance.now(),!0),ft("#load").classList.add("gone"),v.last=performance.now(),requestAnimationFrame(b0)}function R_(){let i=new Ne,t=new ce({color:1382428,roughness:.6}),e=document.createElement("canvas");e.width=1024,e.height=96;let n=e.getContext("2d");t.onBeforeCompile=a=>{a.uniforms.uSoft=mn.uSoft},n.fillStyle="#e2460f",n.fillRect(0,0,1024,96),n.fillStyle="#fff",n.font="700 68px Bahnschrift, Arial Narrow, sans-serif",n.textAlign="center",n.fillText("FROSTLINE  START / FINISH",512,71);let s=new yn(e);s.colorSpace=Re;for(let a of[-1,1]){let o=new Xt(new ne(.5,7,.5),t);o.position.set(a*8.2,3,0),o.castShadow=!0,i.add(o)}let r=new Xt(new ne(17,1.5,.4),t);r.position.y=6.2,r.castShadow=!0,i.add(r);for(let a of[-1,1]){let o=new Xt(new Pe(16.4,1.3),new ve({map:s}));o.position.set(0,6.2,a*.22),o.rotation.y=a<0?Math.PI:0,i.add(o)}return i}var C_=i=>v.colI<0?Ce[i].color:ki[v.colI];function hc(){v.car&&v.car.dispose();let i=Ce[v.carI];v.car=ls(i,C_(v.carI),{player:!0,fancy:!0,hi:!0}),v.scene.add(v.car.root),v.event==="demo"&&Fi(v.car,v.kit),v.player.setSpec(i),Qt.car=v.carI,Qt.color=v.colI,Cn()}function cc(){v.player.abs=Qt.abs!==!1,v.player.tc=Qt.tc!==!1,v.player.manual=Qt.gearbox==="manual"}function ks(i){v.time=i;let t=oi[i];rt.sunD=v.sky.set(t,rt.hdr[i]).clone(),v.sun.color.setRGB(...t.sun),v.sun.intensity=t.sunI,v.scene.fog.color.setRGB(...t.fog),v.scene.fog.density=t.fogD,v.lakes.dirty=!0;let e=.32+.1*t.sunI;mn.uSnowLit.value.setRGB(it(t.zen[0]+t.hor[0],t.sun[0],.5)*e*(t.night>.5?.3:1.2),it(t.zen[1]+t.hor[1],t.sun[1],.5)*e*(t.night>.5?.35:1.2),it(t.zen[2]+t.hor[2],t.sun[2],.6)*e*(t.night>.5?.4:1.2)),rt.lamp=t.night>.5?1:i==="dusk"?.45:0,rt.city.setNight(t.night>.5?1:i==="dusk"?.55:0),rt.window.color.setRGB(...rt.lamp?[3.2,1.5,.45]:[.9,.5,.2]),v.world.arena&&I_(),rt.look=null,v.world.garage&&(rt.sunD=v.garage.light(v.scene,v.sun),rt.look=v.garage.look,rt.lamp=0),Qt.time=i,Cn(),Oe("[data-time]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===i))}function I_(){oi[v.time].night>.5?v.scene.environmentIntensity*=4.5:v.time==="dusk"&&(v.scene.environmentIntensity*=1.4)}function _0(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,v.qk==="ultra"?2:1);v.R.setPixelRatio(e),v.R.setSize(i,t,!1),v.cam.aspect=i/t,v.cam.updateProjectionMatrix(),gc(v.dyn)}function gc(i){v.dyn=i;let t=v.R.domElement.width*v.q.scale*i,e=v.R.domElement.height*v.q.scale*i;v.post.resize(t,e,v.q.samples),v.lakes.resize(v.R.domElement.width*v.q.refl,v.R.domElement.height*v.q.refl),v.snow.m.uniforms.h.value=v.spray.m.uniforms.h.value=e,v.demo&&v.demo.scale(e)}function b0(i){requestAnimationFrame(b0),Mf(i)}function Mf(i,t){let e=t?.016:Math.min(.1,Math.max(.001,(i-v.last)/1e3)),n=t?e:Math.min(1,Math.max(.001,(i-v.last)/1e3));if(v.histT+=n,v.last=i,v.state==="pause"&&(e=0),v.clock+=e,mn.uTime.value=v.clock,v.state==="drive"||v.state==="count"){for(e0(e),v.acc=Math.min(v.acc+e,.12),wn.world=v.openWorld,wn.race=v.race,wn.player=v.player,wn.cars=v.rivals,wn.cops=v.cops,wn.eye=v.cam.position,wn.t=v.clock;v.acc>=1/120;){v.acc-=1/120,v.state==="count"?(v.player.step(1/120,{throttle:0,brake:0,steer:ii.steer,hand:!0}),v.player.rpm=it(v.player.rpm,.2+ii.throttle*.6,.05)):v.player.step(1/120,ii);for(let y of v.rivals)y.step(1/120,v.state==="drive");Op()}for(let y of v.rivals)y.draw();v.race&&(h0(e),v.ghost&&v.state==="drive"&&s0()),v.mode&&v.state==="drive"&&o0(e),y0(e)}if(rt.norender)return;let s=v.player,r=v.state==="menu";ia(v.car,s),r&&(v.car.wheels[0].rotation.y=v.car.wheels[1].rotation.y=.35);let a=v.world===v.openWorld;a&&rt.city.update(v.clock),e&&!v.world.garage&&M0(e),v.world.garage?v.garage.fill(v.carI):v.world.arena?(v.demo.draw(e),v.demo.hud(e,v.cam,ft)):(rt.props.update(v.clock),rt.brk.update(e,s.x,s.z),rt.solids.update(),rt.floes.update(s,v.clock,e,rt.rip)),v.car.M.tail.emissiveIntensity=ii.brake||ii.hand?6:1,v.car.M.head.emissiveIntensity=rt.lamp?10:3.5,rt.debris.update(e,v.world),g0(e||1e-4,r),v.spray.update(e);let o=Math.sin(s.yaw),l=Math.cos(s.yaw);v.spot.position.set(s.x+o*2,s.y+.75,s.z+l*2),v.spot.target.position.set(s.x+o*30,s.y-1.2+Math.sin(s.pitch)*28,s.z+l*30),v.spot.intensity=rt.lamp*260,v0(),a&&(v.terrain.update(v.cam.position.x,v.cam.position.z,v.q.detail,t?400:2),v.forest.update(v.cam.position.x,v.cam.position.z,t));let c=v.sun.userData.ext,h=2*c/v.q.shadow;v.cam.getWorldDirection(ge),ge.y=0,ge.normalize().multiplyScalar(c*.62).add(v.cam.position),ge.y=s.y,Yn.copy(rt.sunD);let u=new xi(0,1,0).cross(Yn).normalize(),d=Yn.clone().cross(u),f=Math.round(ge.dot(u)/h)*h,p=Math.round(ge.dot(d)/h)*h,x=ge.dot(Yn);v.sun.target.position.set(0,0,0).addScaledVector(u,f).addScaledVector(d,p).addScaledVector(Yn,x),v.sun.position.copy(v.sun.target.position).addScaledVector(Yn,220),v.R.shadowMap.needsUpdate=!!$a.shadows,v.sky.dome.material.uniforms.time.value=v.clock,v.snow.m.uniforms.c.value.copy(v.cam.position),v.snow.o.visible=v.spray.o.visible=!!$a.particles&&!v.world.garage,v.R.info.reset(),v.scene.updateMatrixWorld(),v.cam.updateMatrixWorld(),v.cam.matrixWorldInverse.copy(v.cam.matrixWorld).invert(),v.lakes.render(v.cam,[v.snow.o,v.spray.o,v.tracks.o,rt.blob]),v.R.setRenderTarget(v.post.main),v.R.clear(),v.R.render(v.scene,v.cam),(v.camMode!==2||r)&&(yf.distanceToSquared(v.car.root.position)>900&&(rt.dyn.full=!0),yf.copy(v.car.root.position),rt.dyn.update(s.x,s.y+.8,s.z,[v.car.root,v.snow.o,v.spray.o,v.tracks.o,rt.blob],[...v.forest.meshes.flat()]));let m=v.spot.position,g=ge.copy(v.spot.target.position).sub(m).normalize();if(v.post.render(v.cam,v.sun,rt.look||oi[v.time],{sunD:rt.sunD,time:v.clock,dt:n,lp:m,ld:g,lampI:rt.lamp*.5,speed:r?0:V(s.speed/90)}),Mn.update(s,ii.throttle,v.state==="drive"||v.state==="count"),r||d0(e),!t&&(v.hist.push(n),v.hist.length>40||v.histT>3&&v.hist.length>8)){let y=v.hist.slice().sort((M,_)=>M-_)[v.hist.length>>1];v.fps=1/y,v.hist=[],v.histT=0,document.visibilityState==="visible"&&!rt.lock&&v.qk!=="low"&&!rt.told&&(v.slow=y>1/15?v.slow+1:0)>=3&&(rt.told=!0,ft("#slow").hidden=!1),ft("#fps").textContent=`${Math.round(v.fps)} fps`,document.visibilityState==="visible"&&!rt.lock&&(v.adapt=y>1/28?v.adapt-1:y<1/50?v.adapt+1:0,v.adapt<=-2&&v.dyn>.6?(gc(Math.max(.6,v.dyn-.12)),v.adapt=0):v.adapt>=5&&v.dyn<1&&(gc(Math.min(1,v.dyn+.08)),v.adapt=0))}}window.modeState=()=>({mode:v.mode,cops:v.cops.map(i=>[i.v.x|0,i.v.z|0,+i.v.speed.toFixed(1)]),ghost:v.ghost&&{n:v.ghost.n,play:!!v.ghost.play}});window.game={G:rt,startEvent:lr,setTime:ks,toMenu:aa,setFx:df,frame:Mf,scaleTo:gc,get s(){return{modeK:v.modeK,mapK:v.mapK,viewK:v.viewK,garage:v.garage,player:v.player,car:v.car,race:v.race,rivals:v.rivals,fps:v.fps,dyn:v.dyn,qk:v.qk,info:v.R.info,cam:v.cam,world:v.world,terrain:v.terrain,lakes:v.lakes,forest:v.forest,state:v.state,demo:v.demo,ctl:ii,post:v.post,R:v.R}},view:ds,setCar:i=>{v.carI=i,v.colI=-1,hc(),v.world.garage&&ro(),so()},orbit:i=>{v.orbit=i},camMode:i=>{v.camMode=i}};A_().catch(i=>{console.error(i),ft("#loadtext").textContent=`Could not start: ${i.message}. The game needs a browser with WebGL 2.`});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
