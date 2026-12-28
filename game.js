(()=>{var Oe=(s,t)=>()=>(s&&(t=s(s=0)),t);var m0=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);function uo(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function an(s,t,e){return Math.max(t,Math.min(e,s))}function nm(s,t){return(s%t+t)%t}function Rl(s,t,e){return(1-e)*s+e*t}function Io(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Xn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function sp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ac(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function im(){let s=ac("canvas");return s.style.display="block",s}function Bo(s){s in Hf||(Hf[s]=!0,console.warn(s))}function sm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function rm(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function om(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Kr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Il(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ll(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){er.fromArray(s,r);let a=i.x*Math.abs(er.x)+i.y*Math.abs(er.y)+i.z*Math.abs(er.z),c=t.dot(er),l=e.dot(er),h=n.dot(er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Xl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function xm(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(l&8388608);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function vm(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=an(s,-65504,65504),cs.floatView[0]=s;let t=cs.uint32View[0],e=t>>23&511;return cs.baseTable[e]+((t&8388607)>>cs.shiftTable[e])}function ym(s){let t=s>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[t]+(s&1023)]+cs.exponentTable[t],cs.floatView[0]}function Mm(s,t,e,n,i,r,o,a){let c;if(t.side===vn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Us,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ba);return l<e.near||l>e.far?null:{distance:l,point:Ba.clone(),object:s}}function ka(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ua),s.getVertexPosition(c,Na),s.getVertexPosition(l,za);let h=Mm(s,t,e,n,Ua,Na,za,sd);if(h){let u=new D;cr.getBarycoord(sd,Ua,Na,za,u),i&&(h.uv=cr.getInterpolatedAttribute(i,a,c,l,u,new pt)),r&&(h.uv1=cr.getInterpolatedAttribute(r,a,c,l,u,new pt)),o&&(h.normal=cr.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};cr.getNormal(Ua,Na,za,f.normal),h.face=f,h.barycoord=u}return h}function so(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Hn(s){let t={};for(let e=0;e<s.length;e++){let n=so(s[e]);for(let i in n)t[i]=n[i]}return t}function bm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function op(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}function ap(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Rm(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}function l1(s,t,e,n,i,r,o){let a=new Pt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=p(v);_===null?g(a,c):_&&_.isColor&&(g(_,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===zc)?(h===void 0&&(h=new Jt(new ne(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:so(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),sr.copy(y.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(sr)),h.material.toneMapped=Me.getTransfer(_.colorSpace)!==De,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Jt(new Ue(2,2),new Ke({name:"BackgroundMaterial",uniforms:so(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Me.getTransfer(_.colorSpace)!==De,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(Ha,op(s)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(a,c)},render:x,addToRenderList:m}}function h1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,A,L,U,F){let H=!1,k=u(U,L,A);r!==k&&(r=k,l(r.object)),H=d(M,U,L,F),H&&p(M,U,L,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(M,A,L,U),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,A,L){let U=L.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let H=F[A.id];H===void 0&&(H={},F[A.id]=H);let k=H[U];return k===void 0&&(k=f(c()),H[U]=k),k}function f(M){let A=[],L=[],U=[];for(let F=0;F<e;F++)A[F]=0,L[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,A,L,U){let F=r.attributes,H=A.attributes,k=0,j=L.getAttributes();for(let V in j)if(j[V].location>=0){let tt=F[V],W=H[V];if(W===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),tt===void 0||tt.attribute!==W||W&&tt.data!==W.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function p(M,A,L,U){let F={},H=A.attributes,k=0,j=L.getAttributes();for(let V in j)if(j[V].location>=0){let tt=H[V];tt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));let W={};W.attribute=tt,tt&&tt.data&&(W.data=tt.data),F[V]=W,k++}r.attributes=F,r.attributesNum=k,r.index=U}function x(){let M=r.newAttributes;for(let A=0,L=M.length;A<L;A++)M[A]=0}function m(M){g(M,0)}function g(M,A){let L=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;L[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),F[M]!==A&&(s.vertexAttribDivisor(M,A),F[M]=A)}function v(){let M=r.newAttributes,A=r.enabledAttributes;for(let L=0,U=A.length;L<U;L++)A[L]!==M[L]&&(s.disableVertexAttribArray(L),A[L]=0)}function y(M,A,L,U,F,H,k){k===!0?s.vertexAttribIPointer(M,A,L,F,H):s.vertexAttribPointer(M,A,L,U,F,H)}function _(M,A,L,U){x();let F=U.attributes,H=L.getAttributes(),k=A.defaultAttributeValues;for(let j in H){let V=H[j];if(V.location>=0){let lt=F[j];if(lt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let tt=lt.normalized,W=lt.itemSize,at=t.get(lt);if(at===void 0)continue;let Tt=at.buffer,Z=at.type,ct=at.bytesPerElement,wt=Z===s.INT||Z===s.UNSIGNED_INT||lt.gpuType===Iu;if(lt.isInterleavedBufferAttribute){let _t=lt.data,kt=_t.stride,Gt=lt.offset;if(_t.isInstancedInterleavedBuffer){for(let Dt=0;Dt<V.locationSize;Dt++)g(V.location+Dt,_t.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Dt=0;Dt<V.locationSize;Dt++)m(V.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let Dt=0;Dt<V.locationSize;Dt++)y(V.location+Dt,W/V.locationSize,Z,tt,kt*ct,(Gt+W/V.locationSize*Dt)*ct,wt)}else{if(lt.isInstancedBufferAttribute){for(let _t=0;_t<V.locationSize;_t++)g(V.location+_t,lt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let _t=0;_t<V.locationSize;_t++)m(V.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let _t=0;_t<V.locationSize;_t++)y(V.location+_t,W/V.locationSize,Z,tt,W*ct,W/V.locationSize*_t*ct,wt)}}else if(k!==void 0){let tt=k[j];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(V.location,tt);break;case 3:s.vertexAttrib3fv(V.location,tt);break;case 4:s.vertexAttrib4fv(V.location,tt);break;default:s.vertexAttrib1fv(V.location,tt)}}}}v()}function b(){T();for(let M in n){let A=n[M];for(let L in A){let U=A[L];for(let F in U)h(U[F].object),delete U[F];delete A[L]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let L in A){let U=A[L];for(let F in U)h(U[F].object),delete U[F];delete A[L]}delete n[M.id]}function E(M){for(let A in n){let L=n[A];if(L[M.id]===void 0)continue;let U=L[M.id];for(let F in U)h(U[F].object),delete U[F];delete L[M.id]}}function T(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function u1(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function f1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==An&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===Xe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==yi&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Nn&&!T)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function d1(s){let t=this,e=null,n=0,i=!1,r=!1,o=new vi,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,_=g.clippingState||null;c.value=_,_=h(p,f,y,d);for(let b=0;b!==y;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function p1(s){let t=new WeakMap;function e(o,a){return a===Wo?o.mapping=to:a===mh&&(o.mapping=eo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wo||a===mh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ro(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function m1(s){let t=[],e=[],n=[],i=s,r=s-Yr+1+ad.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Yr?c=ad[o-s+Yr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,m=2,g=1,v=new Float32Array(x*p*d),y=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,T=w>2?0:-1,S=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];v.set(S,x*p*w),y.set(f,m*p*w);let M=[w,w,w,w,w,w];_.set(M,g*p*w)}let b=new ce;b.setAttribute("position",new ee(v,x)),b.setAttribute("uv",new ee(y,m)),b.setAttribute("faceIndex",new ee(_,g)),t.push(b),i>Yr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hd(s,t,e){let n=new cn(s,t,e);return n.texture.mapping=zc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function g1(s,t,e){let n=new Float32Array(lr),i=new D(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function ud(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function fd(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function x1(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wo||c===mh,h=c===to||c===eo;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Bs(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Bs(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function v1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Bo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function y1(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let b=v[y+0],w=v[y+1],E=v[y+2];f.push(b,w,w,E,E,b)}}else if(p!==void 0){let v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let b=y+0,w=y+1,E=y+2;f.push(b,w,w,E,E,b)}}else return;let m=new(sp(f)?fc:uc)(f,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function _1(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function u(f,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v]*x[v];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function M1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function b1(s,t,e){let n=new WeakMap,i=new Te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*u),E=new lc(w,_,b,u);E.type=Nn,E.needsUpdate=!0;let T=y*4;for(let M=0;M<u;M++){let A=m[M],L=g[M],U=v[M],F=_*b*4*M;for(let H=0;H<A.count;H++){let k=H*T;d===!0&&(i.fromBufferAttribute(A,H),w[F+k+0]=i.x,w[F+k+1]=i.y,w[F+k+2]=i.z,w[F+k+3]=0),p===!0&&(i.fromBufferAttribute(L,H),w[F+k+4]=i.x,w[F+k+5]=i.y,w[F+k+6]=i.z,w[F+k+7]=0),x===!0&&(i.fromBufferAttribute(U,H),w[F+k+8]=i.x,w[F+k+9]=i.y,w[F+k+10]=i.z,w[F+k+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new pt(_,b)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function w1(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function fo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=pd[i];if(r===void 0&&(r=new Float32Array(i),pd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ln(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function kc(s,t){let e=md[t];e===void 0&&(e=new Int32Array(t),md[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function E1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function S1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function T1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function A1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function R1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;vd.set(n),s.uniformMatrix2fv(this.addr,!1,vd),hn(e,n)}}function C1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;xd.set(n),s.uniformMatrix3fv(this.addr,!1,xd),hn(e,n)}}function I1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;gd.set(n),s.uniformMatrix4fv(this.addr,!1,gd),hn(e,n)}}function P1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function L1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function D1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function U1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function N1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function z1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function F1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function B1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function k1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(dd.compareFunction=ip,r=dd):r=cp,e.setTexture2D(t||r,i)}function O1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hp,i)}function H1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||up,i)}function V1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||lp,i)}function G1(s){switch(s){case 5126:return E1;case 35664:return S1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return U1;case 5125:return N1;case 36294:return z1;case 36295:return F1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}function W1(s,t){s.uniform1fv(this.addr,t)}function X1(s,t){let e=fo(t,this.size,2);s.uniform2fv(this.addr,e)}function q1(s,t){let e=fo(t,this.size,3);s.uniform3fv(this.addr,e)}function Y1(s,t){let e=fo(t,this.size,4);s.uniform4fv(this.addr,e)}function $1(s,t){let e=fo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Z1(s,t){let e=fo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function J1(s,t){let e=fo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function K1(s,t){s.uniform1iv(this.addr,t)}function j1(s,t){s.uniform2iv(this.addr,t)}function Q1(s,t){s.uniform3iv(this.addr,t)}function tv(s,t){s.uniform4iv(this.addr,t)}function ev(s,t){s.uniform1uiv(this.addr,t)}function nv(s,t){s.uniform2uiv(this.addr,t)}function iv(s,t){s.uniform3uiv(this.addr,t)}function sv(s,t){s.uniform4uiv(this.addr,t)}function rv(s,t,e){let n=this.cache,i=t.length,r=kc(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||cp,r[o])}function ov(s,t,e){let n=this.cache,i=t.length,r=kc(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||hp,r[o])}function av(s,t,e){let n=this.cache,i=t.length,r=kc(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||up,r[o])}function cv(s,t,e){let n=this.cache,i=t.length,r=kc(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||lp,r[o])}function lv(s){switch(s){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return $1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return K1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return cv}}function yd(s,t){s.seq.push(t),s.map[t.id]=t}function hv(s,t,e){let n=s.name,i=n.length;for(th.lastIndex=0;;){let r=th.exec(n),o=th.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){yd(e,l===void 0?new Yh(a,s,t):new $h(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Zh(a),yd(e,u)),e=u}}}function _d(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function dv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function pv(s){Me._getMatrix(Md,Me.workingColorSpace,s);let t=`mat3( ${Md.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case Fc:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+dv(s.getShaderSource(t),o)}else return i}function mv(s,t){let e=pv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gv(s,t){let e;switch(t){case B0:e="Linear";break;case k0:e="Reinhard";break;case O0:e="Cineon";break;case H0:e="ACESFilmic";break;case G0:e="AgX";break;case W0:e="Neutral";break;case V0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function xv(){Me.getLuminanceCoefficients(Ga);let s=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function yv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _v(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ko(s){return s!==""}function wd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ed(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Jh(s){return s.replace(Mv,wv)}function wv(s,t){let e=oe[t];if(e===void 0){let n=bv.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jh(e)}function Sd(s){return s.replace(Ev,Sv)}function Sv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Td(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Tv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===as&&(t="SHADOWMAP_TYPE_VSM"),t}function Av(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case to:case eo:t="ENVMAP_TYPE_CUBE";break;case zc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case eo:t="ENVMAP_MODE_REFRACTION";break}return t}function Cv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Cu:t="ENVMAP_BLENDING_MULTIPLY";break;case z0:t="ENVMAP_BLENDING_MIX";break;case F0:t="ENVMAP_BLENDING_ADD";break}return t}function Iv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Pv(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Tv(e),l=Av(e),h=Rv(e),u=Cv(e),f=Iv(e),d=vv(e),p=yv(r),x=i.createProgram(),m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),g.length>0&&(g+=`
`)):(m=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),g=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?oe.tonemapping_pars_fragment:"",e.toneMapping!==Di?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,mv("linearToOutputTexel",e.outputColorSpace),xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=Jh(o),o=wd(o,e),o=Ed(o,e),a=Jh(a),a=wd(a,e),a=Ed(a,e),o=Sd(o),a=Sd(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Of?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+m+o,_=v+g+a,b=_d(i,i.VERTEX_SHADER,y),w=_d(i,i.FRAGMENT_SHADER,_);i.attachShader(x,b),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(A){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x).trim(),U=i.getShaderInfoLog(b).trim(),F=i.getShaderInfoLog(w).trim(),H=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,b,w);else{let j=bd(i,b,"vertex"),V=bd(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+j+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||F==="")&&(k=!1);k&&(A.diagnostics={runnable:H,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:g}})}i.deleteShader(b),i.deleteShader(w),T=new jr(i,x),S=_v(i,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,uv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}function Dv(s,t,e,n,i,r,o){let a=new hc,c=new Kh,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,A,L,U){let F=L.fog,H=U.geometry,k=S.isMeshStandardMaterial?L.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),V=j&&j.mapping===zc?j.image.height:null,lt=p[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,W=tt!==void 0?tt.length:0,at=0;H.morphAttributes.position!==void 0&&(at=1),H.morphAttributes.normal!==void 0&&(at=2),H.morphAttributes.color!==void 0&&(at=3);let Tt,Z,ct,wt;if(lt){let de=Pi[lt];Tt=de.vertexShader,Z=de.fragmentShader}else Tt=S.vertexShader,Z=S.fragmentShader,c.update(S),ct=c.getVertexShaderID(S),wt=c.getFragmentShaderID(S);let _t=s.getRenderTarget(),kt=s.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Dt=U.isBatchedMesh===!0,jt=!!S.map,ht=!!S.matcap,xt=!!j,N=!!S.aoMap,Ot=!!S.lightMap,vt=!!S.bumpMap,St=!!S.normalMap,yt=!!S.displacementMap,qt=!!S.emissiveMap,At=!!S.metalnessMap,I=!!S.roughnessMap,R=S.anisotropy>0,$=S.clearcoat>0,nt=S.dispersion>0,dt=S.iridescence>0,st=S.sheen>0,Bt=S.transmission>0,It=R&&!!S.anisotropyMap,P=$&&!!S.clearcoatMap,O=$&&!!S.clearcoatNormalMap,B=$&&!!S.clearcoatRoughnessMap,G=dt&&!!S.iridescenceMap,ot=dt&&!!S.iridescenceThicknessMap,gt=st&&!!S.sheenColorMap,ut=st&&!!S.sheenRoughnessMap,Ft=!!S.specularMap,Rt=!!S.specularColorMap,he=!!S.specularIntensityMap,z=Bt&&!!S.transmissionMap,it=Bt&&!!S.thicknessMap,Y=!!S.gradientMap,et=!!S.alphaMap,Ct=S.alphaTest>0,bt=!!S.alphaHash,Qt=!!S.extensions,Se=Di;S.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Se=s.toneMapping);let Ye={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:Tt,fragmentShader:Z,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:wt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Bi,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:ht,envMap:xt,envMapMode:xt&&j.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:Ot,bumpMap:vt,normalMap:St,displacementMap:f&&yt,emissiveMap:qt,normalMapObjectSpace:St&&S.normalMapType===$0,normalMapTangentSpace:St&&S.normalMapType===Fu,metalnessMap:At,roughnessMap:I,anisotropy:R,anisotropyMap:It,clearcoat:$,clearcoatMap:P,clearcoatNormalMap:O,clearcoatRoughnessMap:B,dispersion:nt,iridescence:dt,iridescenceMap:G,iridescenceThicknessMap:ot,sheen:st,sheenColorMap:gt,sheenRoughnessMap:ut,specularMap:Ft,specularColorMap:Rt,specularIntensityMap:he,transmission:Bt,transmissionMap:z,thicknessMap:it,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Zr&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:Ct,alphaHash:bt,combine:S.combine,mapUv:jt&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:Ot&&x(S.lightMap.channel),bumpMapUv:vt&&x(S.bumpMap.channel),normalMapUv:St&&x(S.normalMap.channel),displacementMapUv:yt&&x(S.displacementMap.channel),emissiveMapUv:qt&&x(S.emissiveMap.channel),metalnessMapUv:At&&x(S.metalnessMap.channel),roughnessMapUv:I&&x(S.roughnessMap.channel),anisotropyMapUv:It&&x(S.anisotropyMap.channel),clearcoatMapUv:P&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:O&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ut&&x(S.sheenRoughnessMap.channel),specularMapUv:Ft&&x(S.specularMap.channel),specularColorMapUv:Rt&&x(S.specularColorMap.channel),specularIntensityMapUv:he&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:it&&x(S.thicknessMap.channel),alphaMapUv:et&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(St||R),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(jt||et),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:at,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&Me.getTransfer(S.map.colorSpace)===De,decodeVideoTextureEmissive:qt&&S.emissiveMap.isVideoTexture===!0&&Me.getTransfer(S.emissiveMap.colorSpace)===De,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ge,flipSided:S.side===vn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&S.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function g(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)M.push(A),M.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=p[S.type],A;if(M){let L=Pi[M];A=wm.clone(L.uniforms)}else A=S.uniforms;return A}function b(S,M){let A;for(let L=0,U=h.length;L<U;L++){let F=h[L];if(F.cacheKey===M){A=F,++A.usedTimes;break}}return A===void 0&&(A=new Pv(s,M,S,r),h.push(A)),A}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:T}}function Uv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Nv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ad(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,x,m){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},s[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function a(u,f,d,p,x,m){let g=o(u,f,d,p,x,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):e.push(g)}function c(u,f,d,p,x,m){let g=o(u,f,d,p,x,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):e.unshift(g)}function l(u,f){e.length>1&&e.sort(u||Nv),n.length>1&&n.sort(f||Ad),i.length>1&&i.sort(f||Ad)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function zv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Rd,s.set(n,[o])):i>=r.length?(o=new Rd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Pt};break;case"SpotLight":e={position:new D,direction:new D,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Bv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function Ov(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Hv(s){let t=new Fv,e=Bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,r=new Ht,o=new Ht;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,y=0,_=0,b=0,w=0,E=0;l.sort(Ov);for(let S=0,M=l.length;S<M;S++){let A=l[S],L=A.color,U=A.intensity,F=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],U);E++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let j=A.shadow,V=e.get(A);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(L).multiplyScalar(U),k.distance=F,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[x]=k;let j=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,j.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[x]=j.matrix,A.castShadow){let V=e.get(A);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=H,_++}x++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(L).multiplyScalar(U),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=k,m++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let j=A.shadow,V=e.get(A);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=A.shadow.matrix,y++}n.point[p]=k,p++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(U),k.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[g]=k,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==g||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==b||T.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=g,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=b,T.numLightProbes=E,n.version=kv++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){let y=l[g];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Cd(s){let t=new Hv(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Vv(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Cd(s),t.set(i,[a])):r>=o.length?(a=new Cd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Xv(s,t,e){let n=new hr,i=new pt,r=new pt,o=new Te,a=new Qh({depthPacking:Y0}),c=new tu,l={},h=e.maxTextureSize,u={[Us]:vn,[vn]:Us,[ge]:ge},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Gv,fragmentShader:Wv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ce;p.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let g=this.type;this.render=function(w,E,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=s.getRenderTarget(),M=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Li),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=g!==as&&this.type===as,F=g===as&&this.type!==as;for(let H=0,k=w.length;H<k;H++){let j=w[H],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let lt=V.getFrameExtents();if(i.multiply(lt),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,V.mapSize.y=r.y)),V.map===null||U===!0||F===!0){let W=this.type!==as?{minFilter:ei,magFilter:ei}:{};V.map!==null&&V.map.dispose(),V.map=new cn(i.x,i.y,W),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let tt=V.getViewportCount();for(let W=0;W<tt;W++){let at=V.getViewport(W);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),L.viewport(o),V.updateMatrices(j,W),n=V.getFrustum(),_(E,T,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===as&&v(V,T),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,A)};function v(w,E){let T=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new cn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,T,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,T,d,x,null)}function y(w,E,T,S){let M=null,A=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)M=A;else if(M=T.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let L=M.uuid,U=E.uuid,F=l[L];F===void 0&&(F={},l[L]=F);let H=F[U];H===void 0&&(H=M.clone(),F[U]=H,E.addEventListener("dispose",b)),M=H}if(M.visible=E.visible,M.wireframe=E.wireframe,S===as?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=s.properties.get(M);L.light=T}return M}function _(w,E,T,S,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===as)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let U=t.update(w),F=w.material;if(Array.isArray(F)){let H=U.groups;for(let k=0,j=H.length;k<j;k++){let V=H[k],lt=F[V.materialIndex];if(lt&&lt.visible){let tt=y(w,lt,S,M);w.onBeforeShadow(s,w,E,T,U,tt,V),s.renderBufferDirect(T,null,U,tt,w,V),w.onAfterShadow(s,w,E,T,U,tt,V)}}}else if(F.visible){let H=y(w,F,S,M);w.onBeforeShadow(s,w,E,T,U,H,null),s.renderBufferDirect(T,null,U,H,w,null),w.onAfterShadow(s,w,E,T,U,H,null)}}let L=w.children;for(let U=0,F=L.length;U<F;U++)_(L[U],E,T,S,M)}function b(w){w.target.removeEventListener("dispose",b);for(let T in l){let S=l[T],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}function Yv(s,t){function e(){let z=!1,it=new Te,Y=null,et=new Te(0,0,0,0);return{setMask:function(Ct){Y!==Ct&&!z&&(s.colorMask(Ct,Ct,Ct,Ct),Y=Ct)},setLocked:function(Ct){z=Ct},setClear:function(Ct,bt,Qt,Se,Ye){Ye===!0&&(Ct*=Se,bt*=Se,Qt*=Se),it.set(Ct,bt,Qt,Se),et.equals(it)===!1&&(s.clearColor(Ct,bt,Qt,Se),et.copy(it))},reset:function(){z=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let z=!1,it=!1,Y=null,et=null,Ct=null;return{setReversed:function(bt){if(it!==bt){let Qt=t.get("EXT_clip_control");it?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let Se=Ct;Ct=null,this.setClear(Se)}it=bt},getReversed:function(){return it},setTest:function(bt){bt?_t(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(bt){Y!==bt&&!z&&(s.depthMask(bt),Y=bt)},setFunc:function(bt){if(it&&(bt=qv[bt]),et!==bt){switch(bt){case ch:s.depthFunc(s.NEVER);break;case lh:s.depthFunc(s.ALWAYS);break;case hh:s.depthFunc(s.LESS);break;case Qr:s.depthFunc(s.LEQUAL);break;case uh:s.depthFunc(s.EQUAL);break;case fh:s.depthFunc(s.GEQUAL);break;case dh:s.depthFunc(s.GREATER);break;case ph:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=bt}},setLocked:function(bt){z=bt},setClear:function(bt){Ct!==bt&&(it&&(bt=1-bt),s.clearDepth(bt),Ct=bt)},reset:function(){z=!1,Y=null,et=null,Ct=null,it=!1}}}function i(){let z=!1,it=null,Y=null,et=null,Ct=null,bt=null,Qt=null,Se=null,Ye=null;return{setTest:function(de){z||(de?_t(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(de){it!==de&&!z&&(s.stencilMask(de),it=de)},setFunc:function(de,pn,Tn){(Y!==de||et!==pn||Ct!==Tn)&&(s.stencilFunc(de,pn,Tn),Y=de,et=pn,Ct=Tn)},setOp:function(de,pn,Tn){(bt!==de||Qt!==pn||Se!==Tn)&&(s.stencilOp(de,pn,Tn),bt=de,Qt=pn,Se=Tn)},setLocked:function(de){z=de},setClear:function(de){Ye!==de&&(s.clearStencil(de),Ye=de)},reset:function(){z=!1,it=null,Y=null,et=null,Ct=null,bt=null,Qt=null,Se=null,Ye=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,v=null,y=null,_=null,b=null,w=null,E=new Pt(0,0,0),T=0,S=!1,M=null,A=null,L=null,U=null,F=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=j>=2);let lt=null,tt={},W=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),Tt=new Te().fromArray(W),Z=new Te().fromArray(at);function ct(z,it,Y,et){let Ct=new Uint8Array(4),bt=s.createTexture();s.bindTexture(z,bt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<Y;Qt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(it+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return bt}let wt={};wt[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),wt[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),wt[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(s.DEPTH_TEST),o.setFunc(Qr),vt(!1),St(Df),_t(s.CULL_FACE),N(Li);function _t(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function kt(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Gt(z,it){return u[z]!==it?(s.bindFramebuffer(z,it),u[z]=it,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Dt(z,it){let Y=d,et=!1;if(z){Y=f.get(it),Y===void 0&&(Y=[],f.set(it,Y));let Ct=z.textures;if(Y.length!==Ct.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Qt=Ct.length;bt<Qt;bt++)Y[bt]=s.COLOR_ATTACHMENT0+bt;Y.length=Ct.length,et=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,et=!0);et&&s.drawBuffers(Y)}function jt(z){return p!==z?(s.useProgram(z),p=z,!0):!1}let ht={[ar]:s.FUNC_ADD,[y0]:s.FUNC_SUBTRACT,[_0]:s.FUNC_REVERSE_SUBTRACT};ht[M0]=s.MIN,ht[b0]=s.MAX;let xt={[w0]:s.ZERO,[E0]:s.ONE,[S0]:s.SRC_COLOR,[oh]:s.SRC_ALPHA,[P0]:s.SRC_ALPHA_SATURATE,[C0]:s.DST_COLOR,[A0]:s.DST_ALPHA,[T0]:s.ONE_MINUS_SRC_COLOR,[ah]:s.ONE_MINUS_SRC_ALPHA,[I0]:s.ONE_MINUS_DST_COLOR,[R0]:s.ONE_MINUS_DST_ALPHA,[L0]:s.CONSTANT_COLOR,[D0]:s.ONE_MINUS_CONSTANT_COLOR,[U0]:s.CONSTANT_ALPHA,[N0]:s.ONE_MINUS_CONSTANT_ALPHA};function N(z,it,Y,et,Ct,bt,Qt,Se,Ye,de){if(z===Li){x===!0&&(kt(s.BLEND),x=!1);return}if(x===!1&&(_t(s.BLEND),x=!0),z!==v0){if(z!==m||de!==S){if((g!==ar||_!==ar)&&(s.blendEquation(s.FUNC_ADD),g=ar,_=ar),de)switch(z){case Zr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ns:s.blendFunc(s.ONE,s.ONE);break;case Uf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zs:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Zr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ns:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Uf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zs:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,y=null,b=null,w=null,E.set(0,0,0),T=0,m=z,S=de}return}Ct=Ct||it,bt=bt||Y,Qt=Qt||et,(it!==g||Ct!==_)&&(s.blendEquationSeparate(ht[it],ht[Ct]),g=it,_=Ct),(Y!==v||et!==y||bt!==b||Qt!==w)&&(s.blendFuncSeparate(xt[Y],xt[et],xt[bt],xt[Qt]),v=Y,y=et,b=bt,w=Qt),(Se.equals(E)===!1||Ye!==T)&&(s.blendColor(Se.r,Se.g,Se.b,Ye),E.copy(Se),T=Ye),m=z,S=!1}function Ot(z,it){z.side===ge?kt(s.CULL_FACE):_t(s.CULL_FACE);let Y=z.side===vn;it&&(Y=!Y),vt(Y),z.blending===Zr&&z.transparent===!1?N(Li):N(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let et=z.stencilWrite;a.setTest(et),et&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),qt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(z){M!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),M=z)}function St(z){z!==g0?(_t(s.CULL_FACE),z!==A&&(z===Df?s.cullFace(s.BACK):z===x0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),A=z}function yt(z){z!==L&&(k&&s.lineWidth(z),L=z)}function qt(z,it,Y){z?(_t(s.POLYGON_OFFSET_FILL),(U!==it||F!==Y)&&(s.polygonOffset(it,Y),U=it,F=Y)):kt(s.POLYGON_OFFSET_FILL)}function At(z){z?_t(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function I(z){z===void 0&&(z=s.TEXTURE0+H-1),lt!==z&&(s.activeTexture(z),lt=z)}function R(z,it,Y){Y===void 0&&(lt===null?Y=s.TEXTURE0+H-1:Y=lt);let et=tt[Y];et===void 0&&(et={type:void 0,texture:void 0},tt[Y]=et),(et.type!==z||et.texture!==it)&&(lt!==Y&&(s.activeTexture(Y),lt=Y),s.bindTexture(z,it||wt[z]),et.type=z,et.texture=it)}function $(){let z=tt[lt];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function nt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{s.texSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{s.texSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function P(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{s.texStorage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function B(){try{s.texStorage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{s.texImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{s.texImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(z){Tt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Tt.copy(z))}function ut(z){Z.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function Ft(z,it){let Y=l.get(it);Y===void 0&&(Y=new WeakMap,l.set(it,Y));let et=Y.get(z);et===void 0&&(et=s.getUniformBlockIndex(it,z.name),Y.set(z,et))}function Rt(z,it){let et=l.get(it).get(z);c.get(it)!==et&&(s.uniformBlockBinding(it,et,z.__bindingPointIndex),c.set(it,et))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},lt=null,tt={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,v=null,y=null,_=null,b=null,w=null,E=new Pt(0,0,0),T=0,S=!1,M=null,A=null,L=null,U=null,F=null,Tt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:kt,bindFramebuffer:Gt,drawBuffers:Dt,useProgram:jt,setBlending:N,setMaterial:Ot,setFlipSided:vt,setCullFace:St,setLineWidth:yt,setPolygonOffset:qt,setScissorTest:At,activeTexture:I,bindTexture:R,unbindTexture:$,compressedTexImage2D:nt,compressedTexImage3D:dt,texImage2D:G,texImage3D:ot,updateUBOMapping:Ft,uniformBlockBinding:Rt,texStorage2D:O,texStorage3D:B,texSubImage2D:st,texSubImage3D:Bt,compressedTexSubImage2D:It,compressedTexSubImage3D:P,scissor:gt,viewport:ut,reset:he}}function Id(s,t,e,n){let i=$v(n);switch(e){case Kd:return s*t;case Qd:return s*t;case tp:return s*t*2;case Du:return s*t/i.components*i.byteLength;case Uu:return s*t/i.components*i.byteLength;case ep:return s*t*2/i.components*i.byteLength;case Nu:return s*t*2/i.components*i.byteLength;case jd:return s*t*3/i.components*i.byteLength;case An:return s*t*4/i.components*i.byteLength;case zu:return s*t*4/i.components*i.byteLength;case Qa:case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ec:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vh:case _h:return Math.max(s,16)*Math.max(t,8)/4;case xh:case yh:return Math.max(s,8)*Math.max(t,8)/2;case Mh:case bh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case zh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ic:case Bh:case kh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case np:case Oh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hh:case Vh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $v(s){switch(s){case yi:case $d:return{byteLength:1,components:1};case Xo:case Zd:case Xe:return{byteLength:2,components:1};case Pu:case Lu:return{byteLength:2,components:4};case us:case Iu:case Nn:return{byteLength:4,components:1};case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Zv(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,R){return d?new OffscreenCanvas(I,R):ac("canvas")}function x(I,R,$){let nt=1,dt=At(I);if((dt.width>$||dt.height>$)&&(nt=$/Math.max(dt.width,dt.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let st=Math.floor(nt*dt.width),Bt=Math.floor(nt*dt.height);u===void 0&&(u=p(st,Bt));let It=R?p(st,Bt):u;return It.width=st,It.height=Bt,It.getContext("2d").drawImage(I,0,0,st,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+st+"x"+Bt+")."),It}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){s.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,R,$,nt,dt=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let st=R;if(R===s.RED&&($===s.FLOAT&&(st=s.R32F),$===s.HALF_FLOAT&&(st=s.R16F),$===s.UNSIGNED_BYTE&&(st=s.R8)),R===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(st=s.R8UI),$===s.UNSIGNED_SHORT&&(st=s.R16UI),$===s.UNSIGNED_INT&&(st=s.R32UI),$===s.BYTE&&(st=s.R8I),$===s.SHORT&&(st=s.R16I),$===s.INT&&(st=s.R32I)),R===s.RG&&($===s.FLOAT&&(st=s.RG32F),$===s.HALF_FLOAT&&(st=s.RG16F),$===s.UNSIGNED_BYTE&&(st=s.RG8)),R===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(st=s.RG8UI),$===s.UNSIGNED_SHORT&&(st=s.RG16UI),$===s.UNSIGNED_INT&&(st=s.RG32UI),$===s.BYTE&&(st=s.RG8I),$===s.SHORT&&(st=s.RG16I),$===s.INT&&(st=s.RG32I)),R===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(st=s.RGB8UI),$===s.UNSIGNED_SHORT&&(st=s.RGB16UI),$===s.UNSIGNED_INT&&(st=s.RGB32UI),$===s.BYTE&&(st=s.RGB8I),$===s.SHORT&&(st=s.RGB16I),$===s.INT&&(st=s.RGB32I)),R===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),$===s.UNSIGNED_INT&&(st=s.RGBA32UI),$===s.BYTE&&(st=s.RGBA8I),$===s.SHORT&&(st=s.RGBA16I),$===s.INT&&(st=s.RGBA32I)),R===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),R===s.RGBA){let Bt=dt?Fc:Me.getTransfer(nt);$===s.FLOAT&&(st=s.RGBA32F),$===s.HALF_FLOAT&&(st=s.RGBA16F),$===s.UNSIGNED_BYTE&&(st=Bt===De?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(I,R){let $;return I?R===null||R===us||R===no?$=s.DEPTH24_STENCIL8:R===Nn?$=s.DEPTH32F_STENCIL8:R===Xo&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===us||R===no?$=s.DEPTH_COMPONENT24:R===Nn?$=s.DEPTH_COMPONENT32F:R===Xo&&($=s.DEPTH_COMPONENT16),$}function b(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==ei&&I.minFilter!==We?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function w(I){let R=I.target;R.removeEventListener("dispose",w),T(R),R.isVideoTexture&&h.delete(R)}function E(I){let R=I.target;R.removeEventListener("dispose",E),M(R)}function T(I){let R=n.get(I);if(R.__webglInit===void 0)return;let $=I.source,nt=f.get($);if(nt){let dt=nt[R.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(I),Object.keys(nt).length===0&&f.delete($)}n.remove(I)}function S(I){let R=n.get(I);s.deleteTexture(R.__webglTexture);let $=I.source,nt=f.get($);delete nt[R.__cacheKey],o.memory.textures--}function M(I){let R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let dt=0;dt<R.__webglFramebuffer[nt].length;dt++)s.deleteFramebuffer(R.__webglFramebuffer[nt][dt]);else s.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)s.deleteFramebuffer(R.__webglFramebuffer[nt]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let $=I.textures;for(let nt=0,dt=$.length;nt<dt;nt++){let st=n.get($[nt]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove($[nt])}n.remove(I)}let A=0;function L(){A=0}function U(){let I=A;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),A+=1,I}function F(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function H(I,R){let $=n.get(I);if(I.isVideoTexture&&yt(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){let nt=I.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z($,I,R);return}}e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+R)}function k(I,R){let $=n.get(I);if(I.version>0&&$.__version!==I.version){Z($,I,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+R)}function j(I,R){let $=n.get(I);if(I.version>0&&$.__version!==I.version){Z($,I,R);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+R)}function V(I,R){let $=n.get(I);if(I.version>0&&$.__version!==I.version){ct($,I,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+R)}let lt={[Rn]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[gh]:s.MIRRORED_REPEAT},tt={[ei]:s.NEAREST,[X0]:s.NEAREST_MIPMAP_NEAREST,[wa]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[Sl]:s.LINEAR_MIPMAP_NEAREST,[xn]:s.LINEAR_MIPMAP_LINEAR},W={[Z0]:s.NEVER,[em]:s.ALWAYS,[J0]:s.LESS,[ip]:s.LEQUAL,[K0]:s.EQUAL,[tm]:s.GEQUAL,[j0]:s.GREATER,[Q0]:s.NOTEQUAL};function at(I,R){if(R.type===Nn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===We||R.magFilter===Sl||R.magFilter===wa||R.magFilter===xn||R.minFilter===We||R.minFilter===Sl||R.minFilter===wa||R.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,lt[R.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,lt[R.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,lt[R.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,tt[R.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,tt[R.minFilter]),R.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,W[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ei||R.minFilter!==wa&&R.minFilter!==xn||R.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Tt(I,R){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",w));let nt=R.source,dt=f.get(nt);dt===void 0&&(dt={},f.set(nt,dt));let st=F(R);if(st!==I.__cacheKey){dt[st]===void 0&&(dt[st]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),dt[st].usedTimes++;let Bt=dt[I.__cacheKey];Bt!==void 0&&(dt[I.__cacheKey].usedTimes--,Bt.usedTimes===0&&S(R)),I.__cacheKey=st,I.__webglTexture=dt[st].texture}return $}function Z(I,R,$){let nt=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=s.TEXTURE_3D);let dt=Tt(I,R),st=R.source;e.bindTexture(nt,I.__webglTexture,s.TEXTURE0+$);let Bt=n.get(st);if(st.version!==Bt.__version||dt===!0){e.activeTexture(s.TEXTURE0+$);let It=Me.getPrimaries(Me.workingColorSpace),P=R.colorSpace===Ds?null:Me.getPrimaries(R.colorSpace),O=R.colorSpace===Ds||It===P?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let B=x(R.image,!1,i.maxTextureSize);B=qt(R,B);let G=r.convert(R.format,R.colorSpace),ot=r.convert(R.type),gt=y(R.internalFormat,G,ot,R.colorSpace,R.isVideoTexture);at(nt,R);let ut,Ft=R.mipmaps,Rt=R.isVideoTexture!==!0,he=Bt.__version===void 0||dt===!0,z=st.dataReady,it=b(R,B);if(R.isDepthTexture)gt=_(R.format===io,R.type),he&&(Rt?e.texStorage2D(s.TEXTURE_2D,1,gt,B.width,B.height):e.texImage2D(s.TEXTURE_2D,0,gt,B.width,B.height,0,G,ot,null));else if(R.isDataTexture)if(Ft.length>0){Rt&&he&&e.texStorage2D(s.TEXTURE_2D,it,gt,Ft[0].width,Ft[0].height);for(let Y=0,et=Ft.length;Y<et;Y++)ut=Ft[Y],Rt?z&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,ut.width,ut.height,G,ot,ut.data):e.texImage2D(s.TEXTURE_2D,Y,gt,ut.width,ut.height,0,G,ot,ut.data);R.generateMipmaps=!1}else Rt?(he&&e.texStorage2D(s.TEXTURE_2D,it,gt,B.width,B.height),z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,B.width,B.height,G,ot,B.data)):e.texImage2D(s.TEXTURE_2D,0,gt,B.width,B.height,0,G,ot,B.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Rt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,gt,Ft[0].width,Ft[0].height,B.depth);for(let Y=0,et=Ft.length;Y<et;Y++)if(ut=Ft[Y],R.format!==An)if(G!==null)if(Rt){if(z)if(R.layerUpdates.size>0){let Ct=Id(ut.width,ut.height,R.format,R.type);for(let bt of R.layerUpdates){let Qt=ut.data.subarray(bt*Ct/ut.data.BYTES_PER_ELEMENT,(bt+1)*Ct/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,bt,ut.width,ut.height,1,G,Qt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,ut.width,ut.height,B.depth,G,ut.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,gt,ut.width,ut.height,B.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,ut.width,ut.height,B.depth,G,ot,ut.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,gt,ut.width,ut.height,B.depth,0,G,ot,ut.data)}else{Rt&&he&&e.texStorage2D(s.TEXTURE_2D,it,gt,Ft[0].width,Ft[0].height);for(let Y=0,et=Ft.length;Y<et;Y++)ut=Ft[Y],R.format!==An?G!==null?Rt?z&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,ut.width,ut.height,G,ut.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,gt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?z&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,ut.width,ut.height,G,ot,ut.data):e.texImage2D(s.TEXTURE_2D,Y,gt,ut.width,ut.height,0,G,ot,ut.data)}else if(R.isDataArrayTexture)if(Rt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,gt,B.width,B.height,B.depth),z)if(R.layerUpdates.size>0){let Y=Id(B.width,B.height,R.format,R.type);for(let et of R.layerUpdates){let Ct=B.data.subarray(et*Y/B.data.BYTES_PER_ELEMENT,(et+1)*Y/B.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,B.width,B.height,1,G,ot,Ct)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,G,ot,B.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,gt,B.width,B.height,B.depth,0,G,ot,B.data);else if(R.isData3DTexture)Rt?(he&&e.texStorage3D(s.TEXTURE_3D,it,gt,B.width,B.height,B.depth),z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,G,ot,B.data)):e.texImage3D(s.TEXTURE_3D,0,gt,B.width,B.height,B.depth,0,G,ot,B.data);else if(R.isFramebufferTexture){if(he)if(Rt)e.texStorage2D(s.TEXTURE_2D,it,gt,B.width,B.height);else{let Y=B.width,et=B.height;for(let Ct=0;Ct<it;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,gt,Y,et,0,G,ot,null),Y>>=1,et>>=1}}else if(Ft.length>0){if(Rt&&he){let Y=At(Ft[0]);e.texStorage2D(s.TEXTURE_2D,it,gt,Y.width,Y.height)}for(let Y=0,et=Ft.length;Y<et;Y++)ut=Ft[Y],Rt?z&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,G,ot,ut):e.texImage2D(s.TEXTURE_2D,Y,gt,G,ot,ut);R.generateMipmaps=!1}else if(Rt){if(he){let Y=At(B);e.texStorage2D(s.TEXTURE_2D,it,gt,Y.width,Y.height)}z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,G,ot,B)}else e.texImage2D(s.TEXTURE_2D,0,gt,G,ot,B);m(R)&&g(nt),Bt.__version=st.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ct(I,R,$){if(R.image.length!==6)return;let nt=Tt(I,R),dt=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+$);let st=n.get(dt);if(dt.version!==st.__version||nt===!0){e.activeTexture(s.TEXTURE0+$);let Bt=Me.getPrimaries(Me.workingColorSpace),It=R.colorSpace===Ds?null:Me.getPrimaries(R.colorSpace),P=R.colorSpace===Ds||Bt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let O=R.isCompressedTexture||R.image[0].isCompressedTexture,B=R.image[0]&&R.image[0].isDataTexture,G=[];for(let et=0;et<6;et++)!O&&!B?G[et]=x(R.image[et],!0,i.maxCubemapSize):G[et]=B?R.image[et].image:R.image[et],G[et]=qt(R,G[et]);let ot=G[0],gt=r.convert(R.format,R.colorSpace),ut=r.convert(R.type),Ft=y(R.internalFormat,gt,ut,R.colorSpace),Rt=R.isVideoTexture!==!0,he=st.__version===void 0||nt===!0,z=dt.dataReady,it=b(R,ot);at(s.TEXTURE_CUBE_MAP,R);let Y;if(O){Rt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Ft,ot.width,ot.height);for(let et=0;et<6;et++){Y=G[et].mipmaps;for(let Ct=0;Ct<Y.length;Ct++){let bt=Y[Ct];R.format!==An?gt!==null?Rt?z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,0,0,bt.width,bt.height,gt,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,Ft,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,0,0,bt.width,bt.height,gt,ut,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,Ft,bt.width,bt.height,0,gt,ut,bt.data)}}}else{if(Y=R.mipmaps,Rt&&he){Y.length>0&&it++;let et=At(G[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Ft,et.width,et.height)}for(let et=0;et<6;et++)if(B){Rt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,G[et].width,G[et].height,gt,ut,G[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ft,G[et].width,G[et].height,0,gt,ut,G[et].data);for(let Ct=0;Ct<Y.length;Ct++){let Qt=Y[Ct].image[et].image;Rt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,0,0,Qt.width,Qt.height,gt,ut,Qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,Ft,Qt.width,Qt.height,0,gt,ut,Qt.data)}}else{Rt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,gt,ut,G[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ft,gt,ut,G[et]);for(let Ct=0;Ct<Y.length;Ct++){let bt=Y[Ct];Rt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,0,0,gt,ut,bt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,Ft,gt,ut,bt.image[et])}}}m(R)&&g(s.TEXTURE_CUBE_MAP),st.__version=dt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function wt(I,R,$,nt,dt,st){let Bt=r.convert($.format,$.colorSpace),It=r.convert($.type),P=y($.internalFormat,Bt,It,$.colorSpace),O=n.get(R),B=n.get($);if(B.__renderTarget=R,!O.__hasExternalTextures){let G=Math.max(1,R.width>>st),ot=Math.max(1,R.height>>st);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,st,P,G,ot,R.depth,0,Bt,It,null):e.texImage2D(dt,st,P,G,ot,0,Bt,It,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),St(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,dt,B.__webglTexture,0,vt(R)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,dt,B.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(I,R,$){if(s.bindRenderbuffer(s.RENDERBUFFER,I),R.depthBuffer){let nt=R.depthTexture,dt=nt&&nt.isDepthTexture?nt.type:null,st=_(R.stencilBuffer,dt),Bt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=vt(R);St(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,st,R.width,R.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,st,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,st,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Bt,s.RENDERBUFFER,I)}else{let nt=R.textures;for(let dt=0;dt<nt.length;dt++){let st=nt[dt],Bt=r.convert(st.format,st.colorSpace),It=r.convert(st.type),P=y(st.internalFormat,Bt,It,st.colorSpace),O=vt(R);$&&St(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,O,P,R.width,R.height):St(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,O,P,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,P,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(R.depthTexture);nt.__renderTarget=R,(!nt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);let dt=nt.__webglTexture,st=vt(R);if(R.depthTexture.format===Jr)St(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0);else if(R.depthTexture.format===io)St(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Gt(I){let R=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){let dt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",dt)};nt.addEventListener("dispose",dt),R.__depthDisposeCallback=dt}R.__boundDepthTexture=nt}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");kt(R.__webglFramebuffer,I)}else if($){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=s.createRenderbuffer(),_t(R.__webglDepthbuffer[nt],I,!1);else{let dt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,st)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),_t(R.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(I,R,$){let nt=n.get(I);R!==void 0&&wt(nt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Gt(I)}function jt(I){let R=I.texture,$=n.get(I),nt=n.get(R);I.addEventListener("dispose",E);let dt=I.textures,st=I.isWebGLCubeRenderTarget===!0,Bt=dt.length>1;if(Bt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=R.version,o.memory.textures++),st){$.__webglFramebuffer=[];for(let It=0;It<6;It++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[It]=[];for(let P=0;P<R.mipmaps.length;P++)$.__webglFramebuffer[It][P]=s.createFramebuffer()}else $.__webglFramebuffer[It]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let It=0;It<R.mipmaps.length;It++)$.__webglFramebuffer[It]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Bt)for(let It=0,P=dt.length;It<P;It++){let O=n.get(dt[It]);O.__webglTexture===void 0&&(O.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&St(I)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let It=0;It<dt.length;It++){let P=dt[It];$.__webglColorRenderbuffer[It]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[It]);let O=r.convert(P.format,P.colorSpace),B=r.convert(P.type),G=y(P.internalFormat,O,B,P.colorSpace,I.isXRRenderTarget===!0),ot=vt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,G,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,$.__webglColorRenderbuffer[It])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),_t($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),at(s.TEXTURE_CUBE_MAP,R);for(let It=0;It<6;It++)if(R.mipmaps&&R.mipmaps.length>0)for(let P=0;P<R.mipmaps.length;P++)wt($.__webglFramebuffer[It][P],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+It,P);else wt($.__webglFramebuffer[It],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);m(R)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let It=0,P=dt.length;It<P;It++){let O=dt[It],B=n.get(O);e.bindTexture(s.TEXTURE_2D,B.__webglTexture),at(s.TEXTURE_2D,O),wt($.__webglFramebuffer,I,O,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,0),m(O)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let It=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(It,nt.__webglTexture),at(It,R),R.mipmaps&&R.mipmaps.length>0)for(let P=0;P<R.mipmaps.length;P++)wt($.__webglFramebuffer[P],I,R,s.COLOR_ATTACHMENT0,It,P);else wt($.__webglFramebuffer,I,R,s.COLOR_ATTACHMENT0,It,0);m(R)&&g(It),e.unbindTexture()}I.depthBuffer&&Gt(I)}function ht(I){let R=I.textures;for(let $=0,nt=R.length;$<nt;$++){let dt=R[$];if(m(dt)){let st=v(I),Bt=n.get(dt).__webglTexture;e.bindTexture(st,Bt),g(st),e.unbindTexture()}}}let xt=[],N=[];function Ot(I){if(I.samples>0){if(St(I)===!1){let R=I.textures,$=I.width,nt=I.height,dt=s.COLOR_BUFFER_BIT,st=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=n.get(I),It=R.length>1;if(It)for(let P=0;P<R.length;P++)e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+P,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+P,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let P=0;P<R.length;P++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),It){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Bt.__webglColorRenderbuffer[P]);let O=n.get(R[P]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,$,nt,0,0,$,nt,dt,s.NEAREST),c===!0&&(xt.length=0,N.length=0,xt.push(s.COLOR_ATTACHMENT0+P),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xt.push(st),N.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),It)for(let P=0;P<R.length;P++){e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+P,s.RENDERBUFFER,Bt.__webglColorRenderbuffer[P]);let O=n.get(R[P]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+P,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function vt(I){return Math.min(i.maxSamples,I.samples)}function St(I){let R=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function yt(I){let R=o.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function qt(I,R){let $=I.colorSpace,nt=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Bi&&$!==Ds&&(Me.getTransfer($)===De?(nt!==An||dt!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function At(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Dt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=St}function Jv(s,t){function e(n,i=Ds){let r,o=Me.getTransfer(i);if(n===yi)return s.UNSIGNED_BYTE;if(n===Pu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Lu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Jd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$d)return s.BYTE;if(n===Zd)return s.SHORT;if(n===Xo)return s.UNSIGNED_SHORT;if(n===Iu)return s.INT;if(n===us)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===Xe)return s.HALF_FLOAT;if(n===Kd)return s.ALPHA;if(n===jd)return s.RGB;if(n===An)return s.RGBA;if(n===Qd)return s.LUMINANCE;if(n===tp)return s.LUMINANCE_ALPHA;if(n===Jr)return s.DEPTH_COMPONENT;if(n===io)return s.DEPTH_STENCIL;if(n===Du)return s.RED;if(n===Uu)return s.RED_INTEGER;if(n===ep)return s.RG;if(n===Nu)return s.RG_INTEGER;if(n===zu)return s.RGBA_INTEGER;if(n===Qa||n===tc||n===ec||n===nc)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===vh||n===yh||n===_h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mh||n===bh||n===wh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mh||n===bh)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eh||n===Sh||n===Th||n===Ah||n===Rh||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Uh||n===Nh||n===zh||n===Fh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Th)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ah)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ch)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ih)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ph)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===Bh||n===kh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===np||n===Oh||n===Hh||n===Vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}function ey(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,op(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,y,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,v,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,rr.copy(_),rr.x*=-1,rr.y*=-1,rr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),m.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(rr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ny(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(v,b);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),b=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=i[v.id],_=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,E=_.length;w<E;w++){let T=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=T.length;S<M;S++){let A=T[S];if(d(A,w,S,b)===!0){let L=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],F=0;for(let H=0;H<U.length;H++){let k=U[H],j=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,L+F,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,y,_,b){let w=v.value,E=y+"_"+_;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{let T=b[E];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return b[E]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function p(v){let y=v.uniforms,_=0,b=16;for(let E=0,T=y.length;E<T;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,A=S.length;M<A;M++){let L=S[M],U=Array.isArray(L.value)?L.value:[L.value];for(let F=0,H=U.length;F<H;F++){let k=U[F],j=x(k),V=_%b,lt=V%j.boundary,tt=V+lt;_+=lt,tt!==0&&b-tt<j.storage&&(_+=b-tt),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=j.storage}}}let w=_%b;return w>0&&(_+=b-w),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}function qa(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(gc.fromBufferAttribute(o,i),xc.fromBufferAttribute(o,r),e.distanceSqToSegment(gc,xc,eh,Ud)>n)return;eh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(eh);if(!(c<t.near||c>t.far))return{distance:c,point:Ud.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}function Bd(s,t,e,n,i,r,o){let a=ou.distanceSqToPoint(s);if(a<e){let c=new D;ou.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function ku(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}function kd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function sy(s,t){let e=1-s;return e*e*t}function ry(s,t){return 2*(1-s)*s*t}function oy(s,t){return s*s*t}function Ho(s,t,e,n){return sy(s,t)+ry(s,e)+oy(s,n)}function ay(s,t){let e=1-s;return e*e*e*t}function cy(s,t){let e=1-s;return 3*e*e*s*t}function ly(s,t){return 3*(1-s)*s*s*t}function hy(s,t){return s*s*s*t}function Vo(s,t,e,n,i){return ay(s,t)+cy(s,e)+ly(s,n)+hy(s,i)}function fp(s,t,e,n,i){let r,o;if(i===Ay(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Od(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Od(r,s[r],s[r+1],o);return o&&Oc(o,o.next)&&(Qo(o),o=o.next),o}function ur(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Oc(e,e.next)||$e(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ko(s,t,e,n,i,r,o){if(!s)return;!o&&r&&My(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?dy(s,n,i,r):fy(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Qo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=py(ur(s),t,e),Ko(s,t,e,n,i,r,2)):o===2&&my(s,t,e,n,i,r):Ko(ur(s),t,e,n,i,r,1);break}}}function fy(s){let t=s.prev,e=s,n=s.next;if($e(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&$r(i,a,r,c,o,l,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dy(s,t,e,n){let i=s.prev,r=s,o=s.next;if($e(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,g=fu(d,p,t,e,n),v=fu(x,m,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&$r(a,h,c,u,l,f,y.x,y.y)&&$e(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&$r(a,h,c,u,l,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&$r(a,h,c,u,l,f,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&$r(a,h,c,u,l,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function py(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Oc(i,r)&&dp(i,n,n.next,r)&&jo(i,r)&&jo(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Qo(n),Qo(n.next),n=s=r),n=n.next}while(n!==s);return ur(n)}function my(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ey(o,a)){let c=pp(o,a);o=ur(o,o.next),c=ur(c,c.next),Ko(o,t,e,n,i,r,0),Ko(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function gy(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=fp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(wy(l));for(i.sort(xy),r=0;r<i.length;r++)e=vy(i[r],e);return e}function xy(s,t){return s.x-t.x}function vy(s,t){let e=yy(s,t);if(!e)return t;let n=pp(e,s);return ur(n,n.next),ur(e,e.next)}function yy(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&$r(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),jo(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&_y(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function _y(s,t){return $e(s.prev,s,t.prev)<0&&$e(t.next,s,s.next)<0}function My(s,t,e,n){let i=s;do i.z===0&&(i.z=fu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,by(i)}function by(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function fu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function wy(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function $r(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ey(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Sy(s,t)&&(jo(s,t)&&jo(t,s)&&Ty(s,t)&&($e(s.prev,s,t.prev)||$e(s,t.prev,t))||Oc(s,t)&&$e(s.prev,s,s.next)>0&&$e(t.prev,t,t.next)>0)}function $e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Oc(s,t){return s.x===t.x&&s.y===t.y}function dp(s,t,e,n){let i=Ka($e(s,t,e)),r=Ka($e(s,t,n)),o=Ka($e(e,n,s)),a=Ka($e(e,n,t));return!!(i!==r&&o!==a||i===0&&Ja(s,e,t)||r===0&&Ja(s,n,t)||o===0&&Ja(e,s,n)||a===0&&Ja(e,t,n))}function Ja(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ka(s){return s>0?1:s<0?-1:0}function Sy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&dp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function jo(s,t){return $e(s.prev,s,s.next)<0?$e(s,t,s.next)>=0&&$e(s,s.prev,t)>=0:$e(s,t,s.prev)<0||$e(s,s.next,t)<0}function Ty(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function pp(s,t){let e=new du(s.i,s.x,s.y),n=new du(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Od(s,t,e,n){let i=new du(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function du(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ay(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function Hd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Vd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function Cy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ja(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Iy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Au,g0,Df,x0,qd,Ru,as,Us,vn,ge,Li,Zr,Ns,Uf,zs,v0,ar,y0,_0,M0,b0,w0,E0,S0,T0,oh,ah,A0,R0,C0,I0,P0,L0,D0,U0,N0,ch,lh,hh,Qr,uh,fh,dh,ph,Cu,z0,F0,Di,B0,k0,O0,H0,V0,G0,W0,Yd,to,eo,Wo,mh,zc,Rn,ti,gh,ei,X0,wa,We,Sl,xn,yi,$d,Zd,Xo,Iu,us,Nn,Xe,Pu,Lu,no,Jd,Kd,jd,An,Qd,tp,Jr,io,Du,Uu,ep,Nu,zu,Qa,tc,ec,nc,xh,vh,yh,_h,Mh,bh,wh,Eh,Sh,Th,Ah,Rh,Ch,Ih,Ph,Lh,Dh,Uh,Nh,zh,Fh,ic,Bh,kh,np,Oh,Hh,Vh,sc,Gh,Tl,Nf,zf,Ff,q0,Y0,Fu,$0,Ds,Ie,Bi,Fc,De,Lr,Bf,Z0,J0,K0,ip,j0,Q0,tm,em,kf,Bc,Of,ls,rc,Fs,Dn,Al,oc,pt,fe,Cl,Hf,Me,Vf,Gf,Wf,Xf,qf,Dr,Wh,am,cc,cm,yn,Te,Xh,cn,lc,qh,Le,D,Pl,Yf,fs,es,mi,Ea,Ur,Nr,zr,As,Rs,tr,Po,Sa,Ta,er,lm,Lo,Dl,li,ns,Ul,Aa,Cs,Nl,Ra,zl,qo,Ht,Fr,gi,hm,um,Is,Ca,jn,$f,Zf,Je,hc,fm,Jf,Br,is,Ia,Do,dm,pm,Kf,jf,Qf,td,mm,kr,Fl,_n,xi,ss,Bl,rs,Or,Hr,ed,kl,Ol,Hl,Vl,Gl,Wl,cr,rp,Ps,Pa,Pt,Un,gm,Ui,be,cs,mr,rn,La,ee,uc,fc,Vt,_m,ci,ql,Vr,Qn,Uo,mn,ce,nd,nr,Da,id,Ua,Na,za,Yl,Fa,sd,Ba,Jt,ne,wm,Em,Sm,Ke,Ni,Ls,rd,od,gn,Gr,Wr,Yo,dc,ro,$l,Tm,Am,vi,ir,Oa,hr,Ue,Cm,Im,Pm,Lm,Dm,Um,Nm,zm,Fm,Bm,km,Om,Hm,Vm,Gm,Wm,Xm,qm,Ym,$m,Zm,Jm,Km,jm,Qm,tg,eg,ng,ig,sg,rg,og,ag,cg,lg,hg,ug,fg,dg,pg,mg,gg,xg,vg,yg,_g,Mg,bg,wg,Eg,Sg,Tg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ug,Ng,zg,Fg,Bg,kg,Og,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,cx,lx,hx,ux,fx,dx,px,mx,gx,xx,vx,yx,_x,Mx,bx,wx,Ex,Sx,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Ux,Nx,zx,Fx,Bx,kx,Ox,Hx,Vx,Gx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,t1,e1,n1,i1,s1,r1,o1,a1,oe,Lt,Pi,Ha,sr,c1,oo,Yr,ad,lr,Zl,cd,Jl,Kl,jl,Ql,or,Xr,ld,Bs,ao,cp,dd,lp,hp,up,pd,md,gd,xd,vd,Yh,$h,Zh,th,jr,uv,fv,Md,Ga,Mv,bv,Ev,Lv,Kh,jh,kv,Qh,tu,Gv,Wv,qv,eu,Ze,Kv,Oo,jv,Qv,nu,iu,rr,ty,pc,mc,zi,ds,Fi,qr,Pd,Wa,Ld,iy,No,zo,Ae,$o,gc,xc,Dd,Fo,Xa,eh,Ud,su,Nd,zd,vc,ru,Fd,ou,Ya,$a,Zo,Cn,hi,Jo,au,Za,nh,ih,sh,ps,yc,cu,_c,lu,Mc,bc,wc,Ec,hu,Sc,Tc,co,te,ks,uu,Os,uy,Go,fr,Ry,Ac,qn,en,lo,le,ta,Rc,ho,pu,mu,gu,_i,dr,xu,vu,yu,Cc,pr,_u,Gd,Mu,Py,ea,os,bu,wu,Ic,na,rh,Wd,Xd,Pc,Eu,Lc,Su,Dc,Uc,Nc,Ou,Ly,Hu,Dy,Uy,Ny,zy,Fy,By,ky,Tu,Ge,LM,je=Oe(()=>{Au="170",g0=0,Df=1,x0=2,qd=1,Ru=2,as=3,Us=0,vn=1,ge=2,Li=0,Zr=1,Ns=2,Uf=3,zs=4,v0=5,ar=100,y0=101,_0=102,M0=103,b0=104,w0=200,E0=201,S0=202,T0=203,oh=204,ah=205,A0=206,R0=207,C0=208,I0=209,P0=210,L0=211,D0=212,U0=213,N0=214,ch=0,lh=1,hh=2,Qr=3,uh=4,fh=5,dh=6,ph=7,Cu=0,z0=1,F0=2,Di=0,B0=1,k0=2,O0=3,H0=4,V0=5,G0=6,W0=7,Yd=300,to=301,eo=302,Wo=303,mh=304,zc=306,Rn=1e3,ti=1001,gh=1002,ei=1003,X0=1004,wa=1005,We=1006,Sl=1007,xn=1008,yi=1009,$d=1010,Zd=1011,Xo=1012,Iu=1013,us=1014,Nn=1015,Xe=1016,Pu=1017,Lu=1018,no=1020,Jd=35902,Kd=1021,jd=1022,An=1023,Qd=1024,tp=1025,Jr=1026,io=1027,Du=1028,Uu=1029,ep=1030,Nu=1031,zu=1033,Qa=33776,tc=33777,ec=33778,nc=33779,xh=35840,vh=35841,yh=35842,_h=35843,Mh=36196,bh=37492,wh=37496,Eh=37808,Sh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Ih=37814,Ph=37815,Lh=37816,Dh=37817,Uh=37818,Nh=37819,zh=37820,Fh=37821,ic=36492,Bh=36494,kh=36495,np=36283,Oh=36284,Hh=36285,Vh=36286,sc=2300,Gh=2301,Tl=2302,Nf=2400,zf=2401,Ff=2402,q0=3200,Y0=3201,Fu=0,$0=1,Ds="",Ie="srgb",Bi="srgb-linear",Fc="linear",De="srgb",Lr=7680,Bf=519,Z0=512,J0=513,K0=514,ip=515,j0=516,Q0=517,tm=518,em=519,kf=35044,Bc=35048,Of="300 es",ls=2e3,rc=2001,Fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=Math.PI/180,oc=180/Math.PI;pt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],y=i[4],_=i[7],b=i[2],w=i[5],E=i[8];return r[0]=o*x+a*v+c*b,r[3]=o*m+a*y+c*w,r[6]=o*g+a*_+c*E,r[1]=l*x+h*v+u*b,r[4]=l*m+h*y+u*w,r[7]=l*g+h*_+u*E,r[2]=f*x+d*v+p*b,r[5]=f*m+d*y+p*w,r[8]=f*g+d*_+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new fe;Hf={};Me={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Fc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};Vf=[.64,.33,.3,.6,.15,.06],Gf=[.2126,.7152,.0722],Wf=[.3127,.329],Xf=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[Bi]:{primaries:Vf,whitePoint:Wf,transfer:Fc,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:Gf,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Vf,whitePoint:Wf,transfer:De,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:Gf,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});Wh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Dr===void 0&&(Dr=ac("canvas")),Dr.width=t.width,Dr.height=t.height;let n=Dr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Dr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ac("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,cc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Il(i[o].image)):r.push(Il(i[o]))}else r=Il(i);n.url=r}return e||(t.images[this.uuid]=n),n}};cm=0,yn=class s extends Fs{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ti,i=ti,r=We,o=xn,a=An,c=yi,l=s.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=uo(),this.name="",this.source=new cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case gh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case gh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Yd;yn.DEFAULT_ANISOTROPY=1;Te=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,b=(g+1)/2,w=(h+f)/4,E=(u+x)/4,T=(p+m)/4;return y>_&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=E/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=T/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=E/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xh=class extends Fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new yn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Xh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lc=class extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ei,this.minFilter=ei,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},qh=class extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ei,this.minFilter=ei,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Le=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let m=1-a,g=c*f+l*d+h*p+u*x,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let b=Math.sqrt(y),w=Math.atan2(b,g*v);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}let _=a*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+p*_,u=u*m+x*_,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new D,Yf=new Le,fs=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Po),Sa.subVectors(this.max,Po),Ur.subVectors(t.a,Po),Nr.subVectors(t.b,Po),zr.subVectors(t.c,Po),As.subVectors(Nr,Ur),Rs.subVectors(zr,Nr),tr.subVectors(Ur,zr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-tr.z,tr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,tr.z,0,-tr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-tr.y,tr.x,0];return!Ll(e,Ur,Nr,zr,Sa)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,Ur,Nr,zr,Sa))?!1:(Ta.crossVectors(As,Rs),e=[Ta.x,Ta.y,Ta.z],Ll(e,Ur,Nr,zr,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},es=[new D,new D,new D,new D,new D,new D,new D,new D],mi=new D,Ea=new fs,Ur=new D,Nr=new D,zr=new D,As=new D,Rs=new D,tr=new D,Po=new D,Sa=new D,Ta=new D,er=new D;lm=new fs,Lo=new D,Dl=new D,li=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Lo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Dl)),this.expandByPoint(Lo.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ns=new D,Ul=new D,Aa=new D,Cs=new D,Nl=new D,Ra=new D,zl=new D,qo=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ul.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Aa),a=Cs.dot(this.direction),c=-Cs.dot(Aa),l=Cs.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ul).addScaledVector(Aa,f),d}intersectSphere(t,e){ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),i=ns.dot(ns)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,i,r){Nl.subVectors(e,t),Ra.subVectors(n,t),zl.crossVectors(Nl,Ra);let o=this.direction.dot(zl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,t);let c=a*this.direction.dot(Ra.crossVectors(Cs,Ra));if(c<0)return null;let l=a*this.direction.dot(Nl.cross(Cs));if(l<0||c+l>o)return null;let h=-a*Cs.dot(zl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,p,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,x,m)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Is.crossVectors(n,jn),Is.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Is.crossVectors(n,jn)),Is.normalize(),Ca.crossVectors(jn,Is),i[0]=Is.x,i[4]=Ca.x,i[8]=jn.x,i[1]=Is.y,i[5]=Ca.y,i[9]=jn.y,i[2]=Is.z,i[6]=Ca.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],y=n[7],_=n[11],b=n[15],w=i[0],E=i[4],T=i[8],S=i[12],M=i[1],A=i[5],L=i[9],U=i[13],F=i[2],H=i[6],k=i[10],j=i[14],V=i[3],lt=i[7],tt=i[11],W=i[15];return r[0]=o*w+a*M+c*F+l*V,r[4]=o*E+a*A+c*H+l*lt,r[8]=o*T+a*L+c*k+l*tt,r[12]=o*S+a*U+c*j+l*W,r[1]=h*w+u*M+f*F+d*V,r[5]=h*E+u*A+f*H+d*lt,r[9]=h*T+u*L+f*k+d*tt,r[13]=h*S+u*U+f*j+d*W,r[2]=p*w+x*M+m*F+g*V,r[6]=p*E+x*A+m*H+g*lt,r[10]=p*T+x*L+m*k+g*tt,r[14]=p*S+x*U+m*j+g*W,r[3]=v*w+y*M+_*F+b*V,r[7]=v*E+y*A+_*H+b*lt,r[11]=v*T+y*L+_*k+b*tt,r[15]=v*S+y*U+_*j+b*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+g*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*g+a*f*g,y=p*f*l-h*m*l-p*c*d+o*m*d+h*c*g-o*f*g,_=h*x*l-p*u*l+p*a*d-o*x*d-h*a*g+o*u*g,b=p*u*c-h*x*c-p*a*f+o*x*f+h*a*m-o*u*m,w=e*v+n*y+i*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=v*E,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*g-n*f*g)*E,t[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*g+n*c*g)*E,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*E,t[4]=y*E,t[5]=(h*m*r-p*f*r+p*i*d-e*m*d-h*i*g+e*f*g)*E,t[6]=(p*c*r-o*m*r-p*i*l+e*m*l+o*i*g-e*c*g)*E,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*E,t[8]=_*E,t[9]=(p*u*r-h*x*r-p*n*d+e*x*d+h*n*g-e*u*g)*E,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*g+e*a*g)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=b*E,t[13]=(h*x*i-p*u*i+p*n*f-e*x*f-h*n*m+e*u*m)*E,t[14]=(p*a*i-o*x*i-p*n*c+e*x*c+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,v=c*l,y=c*h,_=c*u,b=n.x,w=n.y,E=n.z;return i[0]=(1-(x+g))*b,i[1]=(d+_)*b,i[2]=(p-y)*b,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(f+g))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(p+y)*E,i[9]=(m-v)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Fr.set(i[0],i[1],i[2]).length(),o=Fr.set(i[4],i[5],i[6]).length(),a=Fr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],gi.copy(this);let l=1/r,h=1/o,u=1/a;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,e.setFromRotationMatrix(gi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ls){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,p;if(a===ls)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===rc)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ls){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,d=(n+i)*h,p,x;if(a===ls)p=(o+r)*u,x=-2*u;else if(a===rc)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new D,gi=new Ht,hm=new D(0,0,0),um=new D(1,1,1),Is=new D,Ca=new D,jn=new D,$f=new Ht,Zf=new Le,Je=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";hc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,Jf=new D,Br=new Le,is=new Ht,Ia=new D,Do=new D,dm=new D,pm=new Le,Kf=new D(1,0,0),jf=new D(0,1,0),Qf=new D(0,0,1),td={type:"added"},mm={type:"removed"},kr={type:"childadded",child:null},Fl={type:"childremoved",child:null},_n=class s extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Je,n=new Le,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new fe}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Do,Ia,this.up):is.lookAt(Ia,Do,this.up),this.quaternion.setFromRotationMatrix(is),i&&(is.extractRotation(i.matrixWorld),Br.setFromRotationMatrix(is),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),kr.child=t,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};_n.DEFAULT_UP=new D(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;xi=new D,ss=new D,Bl=new D,rs=new D,Or=new D,Hr=new D,ed=new D,kl=new D,Ol=new D,Hl=new D,Vl=new Te,Gl=new Te,Wl=new Te,cr=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xi.subVectors(t,e),i.cross(xi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){xi.subVectors(i,e),ss.subVectors(n,e),Bl.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(ss),c=xi.dot(Bl),l=ss.dot(ss),h=ss.dot(Bl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(o,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Vl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Gl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(t,e,n,i){return xi.subVectors(n,e),ss.subVectors(t,e),xi.cross(ss).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),xi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Or.subVectors(i,n),Hr.subVectors(r,n),kl.subVectors(t,n);let c=Or.dot(kl),l=Hr.dot(kl);if(c<=0&&l<=0)return e.copy(n);Ol.subVectors(t,i);let h=Or.dot(Ol),u=Hr.dot(Ol);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Or,o);Hl.subVectors(t,r);let d=Or.dot(Hl),p=Hr.dot(Hl);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Hr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ed.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(ed,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Or,o).addScaledVector(Hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Pa={h:0,s:0,l:0};Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=nm(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xl(o,r,t+1/3),this.g=Xl(o,r,t),this.b=Xl(o,r,t-1/3)}return Me.toWorkingColorSpace(this,i),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=rp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Me.fromWorkingColorSpace(Un.copy(this),t),Math.round(an(Un.r*255,0,255))*65536+Math.round(an(Un.g*255,0,255))*256+Math.round(an(Un.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(Un.copy(this),e);let n=Un.r,i=Un.g,r=Un.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=Ie){Me.fromWorkingColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,i=Un.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(Pa);let n=Rl(Ps.h,Pa.h,e),i=Rl(Ps.s,Pa.s,e),r=Rl(Ps.l,Pa.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Pt;Pt.NAMES=rp;gm=0,Ui=class extends Fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=uo(),this.name="",this.blending=Zr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ah,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(n.blending=this.blending),this.side!==Us&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oh&&(n.blendSrc=this.blendSrc),this.blendDst!==ah&&(n.blendDst=this.blendDst),this.blendEquation!==ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends Ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cs=xm();mr={toHalfFloat:vm,fromHalfFloat:ym},rn=new D,La=new pt,ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kf,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Io(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Io(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Io(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Io(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Io(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),i=Xn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),i=Xn(i,this.array),r=Xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kf&&(t.usage=this.usage),t}},uc=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}},fc=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Vt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=0,ci=new Ht,ql=new _n,Vr=new D,Qn=new fs,Uo=new fs,mn=new D,ce=class s extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sp(t)?fc:uc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Qn.min,Uo.min),Qn.expandByPoint(mn),mn.addVectors(Qn.max,Uo.max),Qn.expandByPoint(mn)):(Qn.expandByPoint(Uo.min),Qn.expandByPoint(Uo.max))}Qn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)mn.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(t,l),mn.add(Vr)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new D,c[T]=new D;let l=new D,h=new D,u=new D,f=new pt,d=new pt,p=new pt,x=new D,m=new D;function g(T,S,M){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[T].add(x),a[S].add(x),a[M].add(x),c[T].add(m),c[S].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,S=v.length;T<S;++T){let M=v[T],A=M.start,L=M.count;for(let U=A,F=A+L;U<F;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new D,_=new D,b=new D,w=new D;function E(T){b.fromBufferAttribute(i,T),w.copy(b);let S=a[T];y.copy(S),y.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(w,S);let A=_.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,S=v.length;T<S;++T){let M=v[T],A=M.start,L=M.count;for(let U=A,F=A+L;U<F;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=new Ht,nr=new qo,Da=new li,id=new D,Ua=new D,Na=new D,za=new D,Yl=new D,Fa=new D,sd=new D,Ba=new D,Jt=class extends _n{constructor(t=new ce,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Yl.fromBufferAttribute(u,t),o?Fa.addScaledVector(Yl,h):Fa.addScaledVector(Yl.sub(e),h))}e.add(Fa)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Da.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Da,id)===null||nr.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),nr.copy(t.ray).applyMatrix4(nd),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=y;_<b;_+=3){let w=a.getX(_),E=a.getX(_+1),T=a.getX(_+2);i=ka(this,g,t,n,l,h,u,w,E,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=ka(this,o,t,n,l,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=y;_<b;_+=3){let w=_,E=_+1,T=_+2;i=ka(this,g,t,n,l,h,u,w,E,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,y=m+1,_=m+2;i=ka(this,o,t,n,l,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};ne=class s extends ce{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(x,m,g,v,y,_,b,w,E,T,S){let M=_/E,A=b/T,L=_/2,U=b/2,F=w/2,H=E+1,k=T+1,j=0,V=0,lt=new D;for(let tt=0;tt<k;tt++){let W=tt*A-U;for(let at=0;at<H;at++){let Tt=at*M-L;lt[x]=Tt*v,lt[m]=W*y,lt[g]=F,l.push(lt.x,lt.y,lt.z),lt[x]=0,lt[m]=0,lt[g]=w>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(at/E),u.push(1-tt/T),j+=1}}for(let tt=0;tt<T;tt++)for(let W=0;W<E;W++){let at=f+W+H*tt,Tt=f+W+H*(tt+1),Z=f+(W+1)+H*(tt+1),ct=f+(W+1)+H*tt;c.push(at,Tt,ct),c.push(Tt,Z,ct),V+=6}a.addGroup(d,V,S),d+=V,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};wm={clone:so,merge:Hn},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=so(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ni=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=ls}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new D,rd=new pt,od=new pt,gn=class extends Ni{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,rd,od),e.subVectors(od,rd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gr=-90,Wr=1,Yo=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(Gr,Wr,t,e);i.layers=this.layers,this.add(i);let r=new gn(Gr,Wr,t,e);r.layers=this.layers,this.add(r);let o=new gn(Gr,Wr,t,e);o.layers=this.layers,this.add(o);let a=new gn(Gr,Wr,t,e);a.layers=this.layers,this.add(a);let c=new gn(Gr,Wr,t,e);c.layers=this.layers,this.add(c);let l=new gn(Gr,Wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ls)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dc=class extends yn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:to,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ro=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new dc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ne(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Li});r.uniforms.tEquirect.value=e;let o=new Jt(i,r),a=e.minFilter;return e.minFilter===xn&&(e.minFilter=We),new Yo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},$l=new D,Tm=new D,Am=new fe,vi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=$l.subVectors(n,e).cross(Tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Am.getNormalMatrix(t),i=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new li,Oa=new D,hr=class{constructor(t=new vi,e=new vi,n=new vi,i=new vi,r=new vi,o=new vi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ls){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],x=i[10],m=i[11],g=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(c-r,f-l,m-d,_-g).normalize(),n[1].setComponents(c+r,f+l,m+d,_+g).normalize(),n[2].setComponents(c+o,f+h,m+p,_+v).normalize(),n[3].setComponents(c-o,f-h,m-p,_-v).normalize(),n[4].setComponents(c-a,f-u,m-x,_-y).normalize(),e===ls)n[5].setComponents(c+a,f+u,m+x,_+y).normalize();else if(e===rc)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Oa.x=i.normal.x>0?t.max.x:t.min.x,Oa.y=i.normal.y>0?t.max.y:t.min.y,Oa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ue=class s extends ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let y=0;y<l;y++){let _=y*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let y=v+l*g,_=v+l*(g+1),b=v+1+l*(g+1),w=v+1+l*g;d.push(y,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Ag=`struct PhysicalMaterial {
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
}`,Rg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,t1=`#define TOON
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
}`,e1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Cm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Um,aomap_fragment:Nm,aomap_pars_fragment:zm,batching_pars_vertex:Fm,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:Om,bsdfs:Hm,iridescence_fragment:Vm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:$m,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:Km,common:jm,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:tg,displacementmap_pars_vertex:eg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:cg,envmap_pars_fragment:lg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:fg,fog_pars_vertex:dg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:_g,lights_toon_fragment:bg,lights_toon_pars_fragment:wg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Sg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Ig,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ug,map_fragment:Ng,map_pars_fragment:zg,map_particle_fragment:Fg,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Hg,morphcolor_vertex:Vg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:$g,normal_pars_vertex:Zg,normal_vertex:Jg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:tx,iridescence_pars_fragment:ex,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ox,dithering_pars_fragment:ax,roughnessmap_fragment:cx,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:fx,shadowmask_pars_fragment:dx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:vx,specularmap_pars_fragment:yx,tonemapping_fragment:_x,tonemapping_pars_fragment:Mx,transmission_fragment:bx,transmission_pars_fragment:wx,uv_pars_fragment:Ex,uv_pars_vertex:Sx,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Ix,backgroundCube_frag:Px,cube_vert:Lx,cube_frag:Dx,depth_vert:Ux,depth_frag:Nx,distanceRGBA_vert:zx,distanceRGBA_frag:Fx,equirect_vert:Bx,equirect_frag:kx,linedashed_vert:Ox,linedashed_frag:Hx,meshbasic_vert:Vx,meshbasic_frag:Gx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:qx,meshmatcap_frag:Yx,meshnormal_vert:$x,meshnormal_frag:Zx,meshphong_vert:Jx,meshphong_frag:Kx,meshphysical_vert:jx,meshphysical_frag:Qx,meshtoon_vert:t1,meshtoon_frag:e1,points_vert:n1,points_frag:i1,shadow_vert:s1,shadow_frag:r1,sprite_vert:o1,sprite_frag:a1},Lt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Pi={basic:{uniforms:Hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Hn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Hn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Hn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Hn([Lt.points,Lt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Hn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Hn([Lt.common,Lt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Hn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Hn([Lt.sprite,Lt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Hn([Lt.common,Lt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Hn([Lt.lights,Lt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Pi.physical={uniforms:Hn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};Ha={r:0,b:0,g:0},sr=new Je,c1=new Ht;oo=class extends Ni{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yr=4,ad=[.125,.215,.35,.446,.526,.582],lr=20,Zl=new oo,cd=new Pt,Jl=null,Kl=0,jl=0,Ql=!1,or=(1+Math.sqrt(5))/2,Xr=1/or,ld=[new D(-or,Xr,0),new D(or,Xr,0),new D(-Xr,0,or),new D(Xr,0,or),new D(0,or,-Xr),new D(0,or,Xr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jl,Kl,jl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,Va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===to||t.mapping===eo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Xe,format:An,colorSpace:Bi,depthBuffer:!1},i=hd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m1(r)),this._blurMaterial=g1(r,t,e)}return i}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,n,i){let a=new gn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(cd),h.toneMapping=Di,h.autoClear=!1;let d=new be({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),p=new Jt(new ne,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(cd),x=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):v===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let y=this._cubeSize;Va(i,v*y,g>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===to||t.mapping===eo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Va(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Zl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ld[(i-r-1)%ld.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Jt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*lr-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let g=[],v=0;for(let E=0;E<lr;++E){let T=E/x,S=Math.exp(-T*T/2);g.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<g.length;E++)g[E]=g[E]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let _=this._sizeLods[i],b=3*_*(i>y-Yr?i-y+Yr:0),w=4*(this._cubeSize-_);Va(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(u,Zl)}};ao=class extends yn{constructor(t,e,n,i,r,o,a,c,l,h=Jr){if(h!==Jr&&h!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Jr&&(n=us),n===void 0&&h===io&&(n=no),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ei,this.minFilter=c!==void 0?c:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cp=new yn,dd=new ao(1,1),lp=new lc,hp=new qh,up=new dc,pd=[],md=[],gd=new Float32Array(16),xd=new Float32Array(9),vd=new Float32Array(4);Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G1(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lv(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);hv(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};uv=37297,fv=0;Md=new fe;Ga=new D;Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;bv=new Map;Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Lv=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=Lv++,this.code=t,this.usedTimes=0}};kv=0;Qh=class extends Ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tu=class extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`;qv={[ch]:lh,[hh]:dh,[uh]:ph,[Qr]:fh,[lh]:ch,[dh]:hh,[ph]:uh,[fh]:Qr};eu=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ze=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kv={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new yn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Fs{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=new nu,m=e.getContextAttributes(),g=null,v=null,y=[],_=[],b=new pt,w=null,E=new gn;E.viewport=new Te;let T=new gn;T.viewport=new Te;let S=[E,T],M=new eu,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=y[Z];return ct===void 0&&(ct=new Oo,y[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=y[Z];return ct===void 0&&(ct=new Oo,y[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=y[Z];return ct===void 0&&(ct=new Oo,y[Z]=ct),ct.getHandSpace()};function U(Z){let ct=_.indexOf(Z.inputSource);if(ct===-1)return;let wt=y[ct];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,l||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",H);for(let Z=0;Z<y.length;Z++){let ct=_[Z];ct!==null&&(_[Z]=null,y[Z].disconnect(ct))}A=null,L=null,x.reset(),t.setRenderTarget(g),d=null,f=null,u=null,i=null,v=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new cn(d.framebufferWidth,d.framebufferHeight,{format:An,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,wt=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?io:Jr,wt=m.stencil?no:us);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(kt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new cn(f.textureWidth,f.textureHeight,{format:An,type:yi,depthTexture:new ao(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Z){for(let ct=0;ct<Z.removed.length;ct++){let wt=Z.removed[ct],_t=_.indexOf(wt);_t>=0&&(_[_t]=null,y[_t].disconnect(wt))}for(let ct=0;ct<Z.added.length;ct++){let wt=Z.added[ct],_t=_.indexOf(wt);if(_t===-1){for(let Gt=0;Gt<y.length;Gt++)if(Gt>=_.length){_.push(wt),_t=Gt;break}else if(_[Gt]===null){_[Gt]=wt,_t=Gt;break}if(_t===-1)break}let kt=y[_t];kt&&kt.connect(wt)}}let k=new D,j=new D;function V(Z,ct,wt){k.setFromMatrixPosition(ct.matrixWorld),j.setFromMatrixPosition(wt.matrixWorld);let _t=k.distanceTo(j),kt=ct.projectionMatrix.elements,Gt=wt.projectionMatrix.elements,Dt=kt[14]/(kt[10]-1),jt=kt[14]/(kt[10]+1),ht=(kt[9]+1)/kt[5],xt=(kt[9]-1)/kt[5],N=(kt[8]-1)/kt[0],Ot=(Gt[8]+1)/Gt[0],vt=Dt*N,St=Dt*Ot,yt=_t/(-N+Ot),qt=yt*-N;if(ct.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(qt),Z.translateZ(yt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),kt[10]===-1)Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let At=Dt+yt,I=jt+yt,R=vt-qt,$=St+(_t-qt),nt=ht*jt/I*At,dt=xt*jt/I*At;Z.projectionMatrix.makePerspective(R,$,nt,dt,At,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function lt(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ct=Z.near,wt=Z.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),M.near=T.near=E.near=ct,M.far=T.far=E.far=wt,(A!==M.near||L!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,L=M.far),E.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,M.layers.mask=E.layers.mask|T.layers.mask;let _t=Z.parent,kt=M.cameras;lt(M,_t);for(let Gt=0;Gt<kt.length;Gt++)lt(kt[Gt],_t);kt.length===2?V(M,E,T):M.projectionMatrix.copy(E.projectionMatrix),tt(Z,M,_t)};function tt(Z,ct,wt){wt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=oc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let W=null;function at(Z,ct){if(h=ct.getViewerPose(l||o),p=ct,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let _t=!1;wt.length!==M.cameras.length&&(M.cameras.length=0,_t=!0);for(let Gt=0;Gt<wt.length;Gt++){let Dt=wt[Gt],jt=null;if(d!==null)jt=d.getViewport(Dt);else{let xt=u.getViewSubImage(f,Dt);jt=xt.viewport,Gt===0&&(t.setRenderTargetTextures(v,xt.colorTexture,f.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(v))}let ht=S[Gt];ht===void 0&&(ht=new gn,ht.layers.enable(Gt),ht.viewport=new Te,S[Gt]=ht),ht.matrix.fromArray(Dt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Dt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(jt.x,jt.y,jt.width,jt.height),Gt===0&&(M.matrix.copy(ht.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),_t===!0&&M.cameras.push(ht)}let kt=i.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Gt=u.getDepthInformation(wt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,i.renderState)}}for(let wt=0;wt<y.length;wt++){let _t=_[wt],kt=y[wt];_t!==null&&kt!==void 0&&kt.update(_t,ct,l||o)}W&&W(Z,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let Tt=new ap;Tt.setAnimationLoop(at),this.setAnimationLoop=function(Z){W=Z},this.dispose=function(){}}},rr=new Je,ty=new Ht;pc=class{constructor(t={}){let{canvas:e=im(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Di,this.toneMappingExposure=1;let _=this,b=!1,w=0,E=0,T=null,S=-1,M=null,A=new Te,L=new Te,U=null,F=new Pt(0),H=0,k=e.width,j=e.height,V=1,lt=null,tt=null,W=new Te(0,0,k,j),at=new Te(0,0,k,j),Tt=!1,Z=new hr,ct=!1,wt=!1,_t=new Ht,kt=new Ht,Gt=new D,Dt=new Te,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function xt(){return T===null?V:1}let N=n;function Ot(C,X){return e.getContext(C,X)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Au}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){let X="webgl2";if(N=Ot(X,C),N===null)throw Ot(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let vt,St,yt,qt,At,I,R,$,nt,dt,st,Bt,It,P,O,B,G,ot,gt,ut,Ft,Rt,he,z;function it(){vt=new v1(N),vt.init(),Rt=new Jv(N,vt),St=new f1(N,vt,t,Rt),yt=new Yv(N,vt),St.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),qt=new M1(N),At=new Uv,I=new Zv(N,vt,yt,At,St,Rt,qt),R=new p1(_),$=new x1(_),nt=new Rm(N),he=new h1(N,nt),dt=new y1(N,nt,qt,he),st=new w1(N,dt,nt,qt),gt=new b1(N,St,I),B=new d1(At),Bt=new Dv(_,R,$,vt,St,he,B),It=new ey(_,At),P=new zv,O=new Vv(vt),ot=new l1(_,R,$,yt,st,d,c),G=new Xv(_,st,St),z=new ny(N,qt,St,yt),ut=new u1(N,vt,qt),Ft=new _1(N,vt,qt),qt.programs=Bt.programs,_.capabilities=St,_.extensions=vt,_.properties=At,_.renderLists=P,_.shadowMap=G,_.state=yt,_.info=qt}it();let Y=new iu(_,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=vt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=vt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(k,j,!1))},this.getSize=function(C){return C.set(k,j)},this.setSize=function(C,X,J=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,j=X,e.width=Math.floor(C*V),e.height=Math.floor(X*V),J===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(k*V,j*V).floor()},this.setDrawingBufferSize=function(C,X,J){k=C,j=X,V=J,e.width=Math.floor(C*J),e.height=Math.floor(X*J),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,X,J,K){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,X,J,K),yt.viewport(A.copy(W).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,X,J,K){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,X,J,K),yt.scissor(L.copy(at).multiplyScalar(V).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(C){yt.setScissorTest(Tt=C)},this.setOpaqueSort=function(C){lt=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(C=!0,X=!0,J=!0){let K=0;if(C){let q=!1;if(T!==null){let Et=T.texture.format;q=Et===zu||Et===Nu||Et===Uu}if(q){let Et=T.texture.type,Ut=Et===yi||Et===us||Et===Xo||Et===no||Et===Pu||Et===Lu,Yt=ot.getClearColor(),$t=ot.getClearAlpha(),se=Yt.r,ue=Yt.g,Zt=Yt.b;Ut?(p[0]=se,p[1]=ue,p[2]=Zt,p[3]=$t,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=se,x[1]=ue,x[2]=Zt,x[3]=$t,N.clearBufferiv(N.COLOR,0,x))}else K|=N.COLOR_BUFFER_BIT}X&&(K|=N.DEPTH_BUFFER_BIT),J&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),P.dispose(),O.dispose(),At.dispose(),R.dispose(),$.dispose(),st.dispose(),he.dispose(),z.dispose(),Bt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ji),Y.removeEventListener("sessionend",Ir),Qi.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=qt.autoReset,X=G.enabled,J=G.autoUpdate,K=G.needsUpdate,q=G.type;it(),qt.autoReset=C,G.enabled=X,G.autoUpdate=J,G.needsUpdate=K,G.type=q}function bt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qt(C){let X=C.target;X.removeEventListener("dispose",Qt),Se(X)}function Se(C){Ye(C),At.remove(C)}function Ye(C){let X=At.get(C).programs;X!==void 0&&(X.forEach(function(J){Bt.releaseProgram(J)}),C.isShaderMaterial&&Bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,J,K,q,Et){X===null&&(X=jt);let Ut=q.isMesh&&q.matrixWorld.determinant()<0,Yt=f0(C,X,J,K,q);yt.setMaterial(K,Ut);let $t=J.index,se=1;if(K.wireframe===!0){if($t=dt.getWireframeAttribute(J),$t===void 0)return;se=2}let ue=J.drawRange,Zt=J.attributes.position,we=ue.start*se,Fe=(ue.start+ue.count)*se;Et!==null&&(we=Math.max(we,Et.start*se),Fe=Math.min(Fe,(Et.start+Et.count)*se)),$t!==null?(we=Math.max(we,0),Fe=Math.min(Fe,$t.count)):Zt!=null&&(we=Math.max(we,0),Fe=Math.min(Fe,Zt.count));let Be=Fe-we;if(Be<0||Be===1/0)return;he.setup(q,K,Yt,J,$t);let Wn,Re=ut;if($t!==null&&(Wn=nt.get($t),Re=Ft,Re.setIndex(Wn)),q.isMesh)K.wireframe===!0?(yt.setLineWidth(K.wireframeLinewidth*xt()),Re.setMode(N.LINES)):Re.setMode(N.TRIANGLES);else if(q.isLine){let Kt=K.linewidth;Kt===void 0&&(Kt=1),yt.setLineWidth(Kt*xt()),q.isLineSegments?Re.setMode(N.LINES):q.isLineLoop?Re.setMode(N.LINE_LOOP):Re.setMode(N.LINE_STRIP)}else q.isPoints?Re.setMode(N.POINTS):q.isSprite&&Re.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Re.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Kt=q._multiDrawStarts,ts=q._multiDrawCounts,Ce=q._multiDrawCount,pi=$t?nt.get($t).bytesPerElement:1,Pr=At.get(K).currentProgram.getUniforms();for(let Kn=0;Kn<Ce;Kn++)Pr.setValue(N,"_gl_DrawID",Kn),Re.render(Kt[Kn]/pi,ts[Kn])}else if(q.isInstancedMesh)Re.renderInstances(we,Be,q.count);else if(J.isInstancedBufferGeometry){let Kt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ts=Math.min(J.instanceCount,Kt);Re.renderInstances(we,Be,ts)}else Re.render(we,Be)};function de(C,X,J){C.transparent===!0&&C.side===ge&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,ba(C,X,J),C.side=Us,C.needsUpdate=!0,ba(C,X,J),C.side=ge):ba(C,X,J)}this.compile=function(C,X,J=null){J===null&&(J=C),g=O.get(J),g.init(X),y.push(g),J.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),C!==J&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();let K=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Et=q.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let Yt=Et[Ut];de(Yt,J,q),K.add(Yt)}else de(Et,J,q),K.add(Et)}),y.pop(),g=null,K},this.compileAsync=function(C,X,J=null){let K=this.compile(C,X,J);return new Promise(q=>{function Et(){if(K.forEach(function(Ut){At.get(Ut).currentProgram.isReady()&&K.delete(Ut)}),K.size===0){q(C);return}setTimeout(Et,10)}vt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let pn=null;function Tn(C){pn&&pn(C)}function ji(){Qi.stop()}function Ir(){Qi.start()}let Qi=new ap;Qi.setAnimationLoop(Tn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(C){pn=C,Y.setAnimationLoop(C),C===null?Qi.stop():Qi.start()},Y.addEventListener("sessionstart",ji),Y.addEventListener("sessionend",Ir),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(X),X=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,X,T),g=O.get(C,y.length),g.init(X),y.push(g),kt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Z.setFromProjectionMatrix(kt),wt=this.localClippingEnabled,ct=B.init(this.clippingPlanes,wt),m=P.get(C,v.length),m.init(),v.push(m),Y.enabled===!0&&Y.isPresenting===!0){let Et=_.xr.getDepthSensingMesh();Et!==null&&Ao(Et,X,-1/0,_.sortObjects)}Ao(C,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(lt,tt),ht=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ht&&ot.addToRenderList(m,C),this.info.render.frame++,ct===!0&&B.beginShadows();let J=g.state.shadowsArray;G.render(J,C,X),ct===!0&&B.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,q=m.transmissive;if(g.setupLights(),X.isArrayCamera){let Et=X.cameras;if(q.length>0)for(let Ut=0,Yt=Et.length;Ut<Yt;Ut++){let $t=Et[Ut];Rf(K,q,C,$t)}ht&&ot.render(C);for(let Ut=0,Yt=Et.length;Ut<Yt;Ut++){let $t=Et[Ut];Af(m,C,$t,$t.viewport)}}else q.length>0&&Rf(K,q,C,X),ht&&ot.render(C),Af(m,C,X);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(_,C,X),he.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(g=y[y.length-1],ct===!0&&B.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ao(C,X,J,K){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){K&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(kt);let Ut=st.update(C),Yt=C.material;Yt.visible&&m.push(C,Ut,Yt,J,Dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let Ut=st.update(C),Yt=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Dt.copy(Ut.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(kt)),Array.isArray(Yt)){let $t=Ut.groups;for(let se=0,ue=$t.length;se<ue;se++){let Zt=$t[se],we=Yt[Zt.materialIndex];we&&we.visible&&m.push(C,Ut,we,J,Dt.z,Zt)}}else Yt.visible&&m.push(C,Ut,Yt,J,Dt.z,null)}}let Et=C.children;for(let Ut=0,Yt=Et.length;Ut<Yt;Ut++)Ao(Et[Ut],X,J,K)}function Af(C,X,J,K){let q=C.opaque,Et=C.transmissive,Ut=C.transparent;g.setupLightsView(J),ct===!0&&B.setGlobalState(_.clippingPlanes,J),K&&yt.viewport(A.copy(K)),q.length>0&&Ma(q,X,J),Et.length>0&&Ma(Et,X,J),Ut.length>0&&Ma(Ut,X,J),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Rf(C,X,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[K.id]===void 0&&(g.state.transmissionRenderTarget[K.id]=new cn(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?Xe:yi,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let Et=g.state.transmissionRenderTarget[K.id],Ut=K.viewport||A;Et.setSize(Ut.z,Ut.w);let Yt=_.getRenderTarget();_.setRenderTarget(Et),_.getClearColor(F),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ht&&ot.render(J);let $t=_.toneMapping;_.toneMapping=Di;let se=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),g.setupLightsView(K),ct===!0&&B.setGlobalState(_.clippingPlanes,K),Ma(C,J,K),I.updateMultisampleRenderTarget(Et),I.updateRenderTargetMipmap(Et),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Zt=0,we=X.length;Zt<we;Zt++){let Fe=X[Zt],Be=Fe.object,Wn=Fe.geometry,Re=Fe.material,Kt=Fe.group;if(Re.side===ge&&Be.layers.test(K.layers)){let ts=Re.side;Re.side=vn,Re.needsUpdate=!0,Cf(Be,J,K,Wn,Re,Kt),Re.side=ts,Re.needsUpdate=!0,ue=!0}}ue===!0&&(I.updateMultisampleRenderTarget(Et),I.updateRenderTargetMipmap(Et))}_.setRenderTarget(Yt),_.setClearColor(F,H),se!==void 0&&(K.viewport=se),_.toneMapping=$t}function Ma(C,X,J){let K=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Et=C.length;q<Et;q++){let Ut=C[q],Yt=Ut.object,$t=Ut.geometry,se=K===null?Ut.material:K,ue=Ut.group;Yt.layers.test(J.layers)&&Cf(Yt,X,J,$t,se,ue)}}function Cf(C,X,J,K,q,Et){C.onBeforeRender(_,X,J,K,q,Et),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(_,X,J,K,C,Et),q.transparent===!0&&q.side===ge&&q.forceSinglePass===!1?(q.side=vn,q.needsUpdate=!0,_.renderBufferDirect(J,X,K,q,C,Et),q.side=Us,q.needsUpdate=!0,_.renderBufferDirect(J,X,K,q,C,Et),q.side=ge):_.renderBufferDirect(J,X,K,q,C,Et),C.onAfterRender(_,X,J,K,q,Et)}function ba(C,X,J){X.isScene!==!0&&(X=jt);let K=At.get(C),q=g.state.lights,Et=g.state.shadowsArray,Ut=q.state.version,Yt=Bt.getParameters(C,q.state,Et,X,J),$t=Bt.getProgramCacheKey(Yt),se=K.programs;K.environment=C.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(C.isMeshStandardMaterial?$:R).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,se===void 0&&(C.addEventListener("dispose",Qt),se=new Map,K.programs=se);let ue=se.get($t);if(ue!==void 0){if(K.currentProgram===ue&&K.lightsStateVersion===Ut)return Pf(C,Yt),ue}else Yt.uniforms=Bt.getUniforms(C),C.onBeforeCompile(Yt,_),ue=Bt.acquireProgram(Yt,$t),se.set($t,ue),K.uniforms=Yt.uniforms;let Zt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Zt.clippingPlanes=B.uniform),Pf(C,Yt),K.needsLights=p0(C),K.lightsStateVersion=Ut,K.needsLights&&(Zt.ambientLightColor.value=q.state.ambient,Zt.lightProbe.value=q.state.probe,Zt.directionalLights.value=q.state.directional,Zt.directionalLightShadows.value=q.state.directionalShadow,Zt.spotLights.value=q.state.spot,Zt.spotLightShadows.value=q.state.spotShadow,Zt.rectAreaLights.value=q.state.rectArea,Zt.ltc_1.value=q.state.rectAreaLTC1,Zt.ltc_2.value=q.state.rectAreaLTC2,Zt.pointLights.value=q.state.point,Zt.pointLightShadows.value=q.state.pointShadow,Zt.hemisphereLights.value=q.state.hemi,Zt.directionalShadowMap.value=q.state.directionalShadowMap,Zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Zt.spotShadowMap.value=q.state.spotShadowMap,Zt.spotLightMatrix.value=q.state.spotLightMatrix,Zt.spotLightMap.value=q.state.spotLightMap,Zt.pointShadowMap.value=q.state.pointShadowMap,Zt.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=ue,K.uniformsList=null,ue}function If(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=jr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Pf(C,X){let J=At.get(C);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function f0(C,X,J,K,q){X.isScene!==!0&&(X=jt),I.resetTextureUnits();let Et=X.fog,Ut=K.isMeshStandardMaterial?X.environment:null,Yt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Bi,$t=(K.isMeshStandardMaterial?$:R).get(K.envMap||Ut),se=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ue=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Zt=!!J.morphAttributes.position,we=!!J.morphAttributes.normal,Fe=!!J.morphAttributes.color,Be=Di;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Be=_.toneMapping);let Wn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Re=Wn!==void 0?Wn.length:0,Kt=At.get(K),ts=g.state.lights;if(ct===!0&&(wt===!0||C!==M)){let ai=C===M&&K.id===S;B.setState(K,C,ai)}let Ce=!1;K.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==ts.state.version||Kt.outputColorSpace!==Yt||q.isBatchedMesh&&Kt.batching===!1||!q.isBatchedMesh&&Kt.batching===!0||q.isBatchedMesh&&Kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Kt.instancing===!1||!q.isInstancedMesh&&Kt.instancing===!0||q.isSkinnedMesh&&Kt.skinning===!1||!q.isSkinnedMesh&&Kt.skinning===!0||q.isInstancedMesh&&Kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Kt.instancingMorph===!1&&q.morphTexture!==null||Kt.envMap!==$t||K.fog===!0&&Kt.fog!==Et||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==B.numPlanes||Kt.numIntersection!==B.numIntersection)||Kt.vertexAlphas!==se||Kt.vertexTangents!==ue||Kt.morphTargets!==Zt||Kt.morphNormals!==we||Kt.morphColors!==Fe||Kt.toneMapping!==Be||Kt.morphTargetsCount!==Re)&&(Ce=!0):(Ce=!0,Kt.__version=K.version);let pi=Kt.currentProgram;Ce===!0&&(pi=ba(K,X,q));let Pr=!1,Kn=!1,Ro=!1,ke=pi.getUniforms(),Ii=Kt.uniforms;if(yt.useProgram(pi.program)&&(Pr=!0,Kn=!0,Ro=!0),K.id!==S&&(S=K.id,Kn=!0),Pr||M!==C){yt.buffers.depth.getReversed()?(_t.copy(C.projectionMatrix),rm(_t),om(_t),ke.setValue(N,"projectionMatrix",_t)):ke.setValue(N,"projectionMatrix",C.projectionMatrix),ke.setValue(N,"viewMatrix",C.matrixWorldInverse);let Ss=ke.map.cameraPosition;Ss!==void 0&&Ss.setValue(N,Gt.setFromMatrixPosition(C.matrixWorld)),St.logarithmicDepthBuffer&&ke.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ke.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Kn=!0,Ro=!0)}if(q.isSkinnedMesh){ke.setOptional(N,q,"bindMatrix"),ke.setOptional(N,q,"bindMatrixInverse");let ai=q.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),ke.setValue(N,"boneTexture",ai.boneTexture,I))}q.isBatchedMesh&&(ke.setOptional(N,q,"batchingTexture"),ke.setValue(N,"batchingTexture",q._matricesTexture,I),ke.setOptional(N,q,"batchingIdTexture"),ke.setValue(N,"batchingIdTexture",q._indirectTexture,I),ke.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&ke.setValue(N,"batchingColorTexture",q._colorsTexture,I));let Co=J.morphAttributes;if((Co.position!==void 0||Co.normal!==void 0||Co.color!==void 0)&&gt.update(q,J,pi),(Kn||Kt.receiveShadow!==q.receiveShadow)&&(Kt.receiveShadow=q.receiveShadow,ke.setValue(N,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ii.envMap.value=$t,Ii.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(Ii.envMapIntensity.value=X.environmentIntensity),Kn&&(ke.setValue(N,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&d0(Ii,Ro),Et&&K.fog===!0&&It.refreshFogUniforms(Ii,Et),It.refreshMaterialUniforms(Ii,K,V,j,g.state.transmissionRenderTarget[C.id]),jr.upload(N,If(Kt),Ii,I)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(jr.upload(N,If(Kt),Ii,I),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ke.setValue(N,"center",q.center),ke.setValue(N,"modelViewMatrix",q.modelViewMatrix),ke.setValue(N,"normalMatrix",q.normalMatrix),ke.setValue(N,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let ai=K.uniformsGroups;for(let Ss=0,Ts=ai.length;Ss<Ts;Ss++){let Lf=ai[Ss];z.update(Lf,pi),z.bind(Lf,pi)}}return pi}function d0(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function p0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,X,J){At.get(C.texture).__webglTexture=X,At.get(C.depthTexture).__webglTexture=J;let K=At.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=J===void 0,K.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,X){let J=At.get(C);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,J=0){T=C,w=X,E=J;let K=!0,q=null,Et=!1,Ut=!1;if(C){let $t=At.get(C);if($t.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if($t.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if($t.__hasExternalTextures)I.rebindTextures(C,At.get(C.texture).__webglTexture,At.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Zt=C.depthTexture;if($t.__boundDepthTexture!==Zt){if(Zt!==null&&At.has(Zt)&&(C.width!==Zt.image.width||C.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let se=C.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ut=!0);let ue=At.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ue[X])?q=ue[X][J]:q=ue[X],Et=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?q=At.get(C).__webglMultisampledFramebuffer:Array.isArray(ue)?q=ue[J]:q=ue,A.copy(C.viewport),L.copy(C.scissor),U=C.scissorTest}else A.copy(W).multiplyScalar(V).floor(),L.copy(at).multiplyScalar(V).floor(),U=Tt;if(yt.bindFramebuffer(N.FRAMEBUFFER,q)&&K&&yt.drawBuffers(C,q),yt.viewport(A),yt.scissor(L),yt.setScissorTest(U),Et){let $t=At.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,$t.__webglTexture,J)}else if(Ut){let $t=At.get(C.texture),se=X||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.__webglTexture,J||0,se)}S=-1},this.readRenderTargetPixels=function(C,X,J,K,q,Et,Ut){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(Yt=Yt[Ut]),Yt){yt.bindFramebuffer(N.FRAMEBUFFER,Yt);try{let $t=C.texture,se=$t.format,ue=$t.type;if(!St.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-K&&J>=0&&J<=C.height-q&&N.readPixels(X,J,K,q,Rt.convert(se),Rt.convert(ue),Et)}finally{let $t=T!==null?At.get(T).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(C,X,J,K,q,Et,Ut){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(Yt=Yt[Ut]),Yt){let $t=C.texture,se=$t.format,ue=$t.type;if(!St.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=C.width-K&&J>=0&&J<=C.height-q){yt.bindFramebuffer(N.FRAMEBUFFER,Yt);let Zt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.bufferData(N.PIXEL_PACK_BUFFER,Et.byteLength,N.STREAM_READ),N.readPixels(X,J,K,q,Rt.convert(se),Rt.convert(ue),0);let we=T!==null?At.get(T).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,we);let Fe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sm(N,Fe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Et),N.deleteBuffer(Zt),N.deleteSync(Fe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,X=null,J=0){C.isTexture!==!0&&(Bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1]);let K=Math.pow(2,-J),q=Math.floor(C.image.width*K),Et=Math.floor(C.image.height*K),Ut=X!==null?X.x:0,Yt=X!==null?X.y:0;I.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Ut,Yt,q,Et),yt.unbindTexture()},this.copyTextureToTexture=function(C,X,J=null,K=null,q=0){C.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],X=arguments[2],q=arguments[3]||0,J=null);let Et,Ut,Yt,$t,se,ue,Zt,we,Fe,Be=C.isCompressedTexture?C.mipmaps[q]:C.image;J!==null?(Et=J.max.x-J.min.x,Ut=J.max.y-J.min.y,Yt=J.isBox3?J.max.z-J.min.z:1,$t=J.min.x,se=J.min.y,ue=J.isBox3?J.min.z:0):(Et=Be.width,Ut=Be.height,Yt=Be.depth||1,$t=0,se=0,ue=0),K!==null?(Zt=K.x,we=K.y,Fe=K.z):(Zt=0,we=0,Fe=0);let Wn=Rt.convert(X.format),Re=Rt.convert(X.type),Kt;X.isData3DTexture?(I.setTexture3D(X,0),Kt=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),Kt=N.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),Kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);let ts=N.getParameter(N.UNPACK_ROW_LENGTH),Ce=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pi=N.getParameter(N.UNPACK_SKIP_PIXELS),Pr=N.getParameter(N.UNPACK_SKIP_ROWS),Kn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Be.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Be.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$t),N.pixelStorei(N.UNPACK_SKIP_ROWS,se),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ue);let Ro=C.isDataArrayTexture||C.isData3DTexture,ke=X.isDataArrayTexture||X.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Ii=At.get(C),Co=At.get(X),ai=At.get(Ii.__renderTarget),Ss=At.get(Co.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,ai.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let Ts=0;Ts<Yt;Ts++)Ro&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(C).__webglTexture,q,ue+Ts),C.isDepthTexture?(ke&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(X).__webglTexture,q,Fe+Ts),N.blitFramebuffer($t,se,Et,Ut,Zt,we,Et,Ut,N.DEPTH_BUFFER_BIT,N.NEAREST)):ke?N.copyTexSubImage3D(Kt,q,Zt,we,Fe+Ts,$t,se,Et,Ut):N.copyTexSubImage2D(Kt,q,Zt,we,Fe+Ts,$t,se,Et,Ut);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ke?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Kt,q,Zt,we,Fe,Et,Ut,Yt,Wn,Re,Be.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Kt,q,Zt,we,Fe,Et,Ut,Yt,Wn,Be.data):N.texSubImage3D(Kt,q,Zt,we,Fe,Et,Ut,Yt,Wn,Re,Be):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,q,Zt,we,Et,Ut,Wn,Re,Be.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,q,Zt,we,Be.width,Be.height,Wn,Be.data):N.texSubImage2D(N.TEXTURE_2D,q,Zt,we,Et,Ut,Wn,Re,Be);N.pixelStorei(N.UNPACK_ROW_LENGTH,ts),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ce),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Kn),q===0&&X.generateMipmaps&&N.generateMipmap(Kt),yt.unbindTexture()},this.copyTextureToTexture3D=function(C,X,J=null,K=null,q=0){return C.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,K=arguments[1]||null,C=arguments[2],X=arguments[3],q=arguments[4]||0),Bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,J,K,q)},this.initRenderTarget=function(C){At.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){w=0,E=0,T=null,yt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}},mc=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},zi=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ds=class extends yn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=ei,h=ei,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fi=class extends ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new Ht,Pd=new Ht,Wa=[],Ld=new fs,iy=new Ht,No=new Jt,zo=new li,Ae=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,iy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Ld.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(Ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),zo.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qr),Pd.multiplyMatrices(n,qr),No.matrixWorld=Pd,No.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let c=Wa[o];c.instanceId=r,c.object=this,e.push(c)}Wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(i*this.count),i,this.count,Du,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},$o=class extends Ui{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gc=new D,xc=new D,Dd=new Ht,Fo=new qo,Xa=new li,eh=new D,Ud=new D,su=class extends _n{constructor(t=new ce,e=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)gc.fromBufferAttribute(e,i-1),xc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=gc.distanceTo(xc);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(i),Xa.radius+=r,t.ray.intersectsSphere(Xa)===!1)return;Dd.copy(i).invert(),Fo.copy(t.ray).applyMatrix4(Dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=l){let g=h.getX(x),v=h.getX(x+1),y=qa(this,t,Fo,c,g,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=qa(this,t,Fo,c,x,m);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=l){let g=qa(this,t,Fo,c,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=qa(this,t,Fo,c,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Nd=new D,zd=new D,vc=class extends su{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Nd.fromBufferAttribute(e,i),zd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nd.distanceTo(zd);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ru=class extends Ui{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new Ht,ou=new qo,Ya=new li,$a=new D,Zo=class extends _n{constructor(t=new ce,e=new ru){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(i),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;Fd.copy(i).invert(),ou.copy(t.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=l.getX(p);$a.fromBufferAttribute(u,m),Bd($a,m,c,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)$a.fromBufferAttribute(u,p),Bd($a,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Cn=class extends yn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new pt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,i=[],r=[],o=[],a=new D,c=new Ht;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(an(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(an(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jo=class extends hi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},au=class extends Jo{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Za=new D,nh=new ku,ih=new ku,sh=new ku,ps=class extends hi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Za.subVectors(i[0],i[1]).add(i[0]),l=Za);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Za.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),nh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,m),ih.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,m),sh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ih.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),sh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(nh.calc(c),ih.calc(c),sh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};yc=class extends hi{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,i.x,r.x,o.x,a.x),Vo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cu=class extends hi{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,i.x,r.x,o.x,a.x),Vo(t,i.y,r.y,o.y,a.y),Vo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_c=class extends hi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lu=class extends hi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends hi{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,i.x,r.x,o.x),Ho(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends hi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,i.x,r.x,o.x),Ho(t,i.y,r.y,o.y),Ho(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(kd(a,c.x,l.x,h.x,u.x),kd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new pt().fromArray(i))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:au,CatmullRomCurve3:ps,CubicBezierCurve:yc,CubicBezierCurve3:cu,EllipseCurve:Jo,LineCurve:_c,LineCurve3:lu,QuadraticBezierCurve:Mc,QuadraticBezierCurve3:bc,SplineCurve:wc}),hu=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ec[i.type]().fromJSON(i))}return this}},Sc=class extends hu{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _c(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Mc(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new yc(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Jo(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tc=class s extends ce{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=an(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new pt,d=new D,p=new D,x=new D,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let y=n+v*h*i,_=Math.sin(y),b=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*b,o.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),a.push(f.x,f.y);let E=c[3*w+0]*_,T=c[3*w+1],S=c[3*w+0]*b;l.push(E,T,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,b=_,w=_+t.length,E=_+t.length+1,T=_+1;r.push(b,w,T),r.push(E,T,w)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},co=class s extends ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},te=class s extends ce{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){let _=new D,b=new D,w=0,E=(e-t)/n;for(let T=0;T<=r;T++){let S=[],M=T/r,A=M*(e-t)+t;for(let L=0;L<=i;L++){let U=L/i,F=U*c+a,H=Math.sin(F),k=Math.cos(F);b.x=A*H,b.y=-M*n+m,b.z=A*k,u.push(b.x,b.y,b.z),_.set(H,E,k).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-M),S.push(p++)}x.push(S)}for(let T=0;T<i;T++)for(let S=0;S<r;S++){let M=x[S][T],A=x[S+1][T],L=x[S+1][T+1],U=x[S][T+1];(t>0||S!==0)&&(h.push(M,A,U),w+=3),(e>0||S!==r-1)&&(h.push(A,L,U),w+=3)}l.addGroup(g,w,0),g+=w}function y(_){let b=p,w=new pt,E=new D,T=0,S=_===!0?t:e,M=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),p++;let A=p;for(let L=0;L<=i;L++){let F=L/i*c+a,H=Math.cos(F),k=Math.sin(F);E.x=S*k,E.y=m*M,E.z=S*H,u.push(E.x,E.y,E.z),f.push(0,M,0),w.x=H*.5+.5,w.y=k*.5*M+.5,d.push(w.x,w.y),p++}for(let L=0;L<i;L++){let U=b+L,F=A+L;_===!0?h.push(F,F+1,U):h.push(F+1,F,U),T+=3}l.addGroup(g,T,_===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ks=class s extends te{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class s extends ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new D,_=new D,b=new D;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],_),d(e[w+2],b),c(y,_,b,v)}function c(v,y,_,b){let w=b+1,E=[];for(let T=0;T<=w;T++){E[T]=[];let S=v.clone().lerp(_,T/w),M=y.clone().lerp(_,T/w),A=w-T;for(let L=0;L<=A;L++)L===0&&T===w?E[T][L]=S:E[T][L]=S.clone().lerp(M,L/A)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){let M=Math.floor(S/2);S%2===0?(f(E[T][M+1]),f(E[T+1][M]),f(E[T][M])):(f(E[T][M+1]),f(E[T+1][M+1]),f(E[T+1][M]))}}function l(v){let y=new D;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new D;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,b=g(v)/Math.PI+.5;o.push(_,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],b=o[v+4],w=Math.max(y,_,b),E=Math.min(y,_,b);w>.9&&E<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){let v=new D,y=new D,_=new D,b=new D,w=new pt,E=new pt,T=new pt;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),b.copy(v).add(y).add(_).divideScalar(3);let A=m(b);x(w,M+0,v,A),x(E,M+2,y,A),x(T,M+4,_,A)}}function x(v,y,_,b){b<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Os=class extends Sc{constructor(t){super(t),this.uuid=uo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Sc().fromJSON(i))}return this}},uy={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=fp(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=gy(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ko(r,o,e,a,c,d,0),o}};Go=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Hd(t),Vd(n,t);let o=t.length;e.forEach(Hd);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Vd(n,e[c]);let a=uy.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};fr=class s extends ce{constructor(t=new Os([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ry,y,_=!1,b,w,E,T;g&&(y=g.getSpacedPoints(h),_=!0,f=!1,b=g.computeFrenetFrames(h,!1),w=new D,E=new D,T=new D),f||(m=0,d=0,p=0,x=0);let S=a.extractPoints(l),M=S.shape,A=S.holes;if(!Go.isClockWise(M)){M=M.reverse();for(let ht=0,xt=A.length;ht<xt;ht++){let N=A[ht];Go.isClockWise(N)&&(A[ht]=N.reverse())}}let U=Go.triangulateShape(M,A),F=M;for(let ht=0,xt=A.length;ht<xt;ht++){let N=A[ht];M=M.concat(N)}function H(ht,xt,N){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(xt,N)}let k=M.length,j=U.length;function V(ht,xt,N){let Ot,vt,St,yt=ht.x-xt.x,qt=ht.y-xt.y,At=N.x-ht.x,I=N.y-ht.y,R=yt*yt+qt*qt,$=yt*I-qt*At;if(Math.abs($)>Number.EPSILON){let nt=Math.sqrt(R),dt=Math.sqrt(At*At+I*I),st=xt.x-qt/nt,Bt=xt.y+yt/nt,It=N.x-I/dt,P=N.y+At/dt,O=((It-st)*I-(P-Bt)*At)/(yt*I-qt*At);Ot=st+yt*O-ht.x,vt=Bt+qt*O-ht.y;let B=Ot*Ot+vt*vt;if(B<=2)return new pt(Ot,vt);St=Math.sqrt(B/2)}else{let nt=!1;yt>Number.EPSILON?At>Number.EPSILON&&(nt=!0):yt<-Number.EPSILON?At<-Number.EPSILON&&(nt=!0):Math.sign(qt)===Math.sign(I)&&(nt=!0),nt?(Ot=-qt,vt=yt,St=Math.sqrt(R)):(Ot=yt,vt=qt,St=Math.sqrt(R/2))}return new pt(Ot/St,vt/St)}let lt=[];for(let ht=0,xt=F.length,N=xt-1,Ot=ht+1;ht<xt;ht++,N++,Ot++)N===xt&&(N=0),Ot===xt&&(Ot=0),lt[ht]=V(F[ht],F[N],F[Ot]);let tt=[],W,at=lt.concat();for(let ht=0,xt=A.length;ht<xt;ht++){let N=A[ht];W=[];for(let Ot=0,vt=N.length,St=vt-1,yt=Ot+1;Ot<vt;Ot++,St++,yt++)St===vt&&(St=0),yt===vt&&(yt=0),W[Ot]=V(N[Ot],N[St],N[yt]);tt.push(W),at=at.concat(W)}for(let ht=0;ht<m;ht++){let xt=ht/m,N=d*Math.cos(xt*Math.PI/2),Ot=p*Math.sin(xt*Math.PI/2)+x;for(let vt=0,St=F.length;vt<St;vt++){let yt=H(F[vt],lt[vt],Ot);_t(yt.x,yt.y,-N)}for(let vt=0,St=A.length;vt<St;vt++){let yt=A[vt];W=tt[vt];for(let qt=0,At=yt.length;qt<At;qt++){let I=H(yt[qt],W[qt],Ot);_t(I.x,I.y,-N)}}}let Tt=p+x;for(let ht=0;ht<k;ht++){let xt=f?H(M[ht],at[ht],Tt):M[ht];_?(E.copy(b.normals[0]).multiplyScalar(xt.x),w.copy(b.binormals[0]).multiplyScalar(xt.y),T.copy(y[0]).add(E).add(w),_t(T.x,T.y,T.z)):_t(xt.x,xt.y,0)}for(let ht=1;ht<=h;ht++)for(let xt=0;xt<k;xt++){let N=f?H(M[xt],at[xt],Tt):M[xt];_?(E.copy(b.normals[ht]).multiplyScalar(N.x),w.copy(b.binormals[ht]).multiplyScalar(N.y),T.copy(y[ht]).add(E).add(w),_t(T.x,T.y,T.z)):_t(N.x,N.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){let xt=ht/m,N=d*Math.cos(xt*Math.PI/2),Ot=p*Math.sin(xt*Math.PI/2)+x;for(let vt=0,St=F.length;vt<St;vt++){let yt=H(F[vt],lt[vt],Ot);_t(yt.x,yt.y,u+N)}for(let vt=0,St=A.length;vt<St;vt++){let yt=A[vt];W=tt[vt];for(let qt=0,At=yt.length;qt<At;qt++){let I=H(yt[qt],W[qt],Ot);_?_t(I.x,I.y+y[h-1].y,y[h-1].x+N):_t(I.x,I.y,u+N)}}}Z(),ct();function Z(){let ht=i.length/3;if(f){let xt=0,N=k*xt;for(let Ot=0;Ot<j;Ot++){let vt=U[Ot];kt(vt[2]+N,vt[1]+N,vt[0]+N)}xt=h+m*2,N=k*xt;for(let Ot=0;Ot<j;Ot++){let vt=U[Ot];kt(vt[0]+N,vt[1]+N,vt[2]+N)}}else{for(let xt=0;xt<j;xt++){let N=U[xt];kt(N[2],N[1],N[0])}for(let xt=0;xt<j;xt++){let N=U[xt];kt(N[0]+k*h,N[1]+k*h,N[2]+k*h)}}n.addGroup(ht,i.length/3-ht,0)}function ct(){let ht=i.length/3,xt=0;wt(F,xt),xt+=F.length;for(let N=0,Ot=A.length;N<Ot;N++){let vt=A[N];wt(vt,xt),xt+=vt.length}n.addGroup(ht,i.length/3-ht,1)}function wt(ht,xt){let N=ht.length;for(;--N>=0;){let Ot=N,vt=N-1;vt<0&&(vt=ht.length-1);for(let St=0,yt=h+m*2;St<yt;St++){let qt=k*St,At=k*(St+1),I=xt+Ot+qt,R=xt+vt+qt,$=xt+vt+At,nt=xt+Ot+At;Gt(I,R,$,nt)}}}function _t(ht,xt,N){c.push(ht),c.push(xt),c.push(N)}function kt(ht,xt,N){Dt(ht),Dt(xt),Dt(N);let Ot=i.length/3,vt=v.generateTopUV(n,i,Ot-3,Ot-2,Ot-1);jt(vt[0]),jt(vt[1]),jt(vt[2])}function Gt(ht,xt,N,Ot){Dt(ht),Dt(xt),Dt(Ot),Dt(xt),Dt(N),Dt(Ot);let vt=i.length/3,St=v.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);jt(St[0]),jt(St[1]),jt(St[3]),jt(St[1]),jt(St[2]),jt(St[3])}function Dt(ht){i.push(c[ht*3+0]),i.push(c[ht*3+1]),i.push(c[ht*3+2])}function jt(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ec[i.type]().fromJSON(i)),new s(n,t.options)}},Ry={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new pt(r,o),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-u),new pt(f,1-p),new pt(x,1-g)]:[new pt(a,1-c),new pt(h,1-u),new pt(d,1-p),new pt(m,1-g)]}};Ac=class s extends uu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},qn=class s extends ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let w=b/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-y),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let y=h[g][v+1],_=h[g][v],b=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&d.push(y,_,w),(g!==n-1||c<Math.PI)&&d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},en=class s extends ce{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let x=p/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let x=(i+1)*d+p-1,m=(i+1)*(d-1)+p-1,g=(i+1)*(d-1)+p,v=(i+1)*d+p;o.push(x,m,v),o.push(m,g,v)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},lo=class s extends ce{constructor(t=new bc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new pt,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),g()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],b=o.binormals[y];for(let w=0;w<=i;w++){let E=w/i*Math.PI*2,T=Math.sin(E),S=-Math.cos(E);c.x=S*_.x+T*b.x,c.y=S*_.y+T*b.y,c.z=S*_.z+T*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){let b=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),E=(i+1)*y+_,T=(i+1)*(y-1)+_;p.push(b,w,T),p.push(w,E,T)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)l.x=y/e,l.y=_/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ec[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},le=class extends Ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ta=class extends le{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Rc=class extends Ui{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};ho=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pu=class extends ho{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nf,endingEnd:Nf}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case zf:r=t,a=2*e-n;break;case Ff:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zf:o=t,c=2*n-e;break;case Ff:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+v*o[l+b]+y*o[c+b]+_*o[u+b];return r}},mu=class extends ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},gu=class extends ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_i=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sc:e=this.InterpolantFactoryMethodDiscrete;break;case Gh:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sc;case this.InterpolantFactoryMethodLinear:return Gh;case this.InterpolantFactoryMethodSmooth:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Iy(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Gh;dr=class extends _i{constructor(t,e,n){super(t,e,n)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=sc;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;xu=class extends _i{};xu.prototype.ValueTypeName="color";vu=class extends _i{};vu.prototype.ValueTypeName="number";yu=class extends ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Le.slerpFlat(r,0,o,l-a,o,l,c);return r}},Cc=class extends _i{InterpolantFactoryMethodLinear(t){return new yu(this.times,this.values,this.getValueSize(),t)}};Cc.prototype.ValueTypeName="quaternion";Cc.prototype.InterpolantFactoryMethodSmooth=void 0;pr=class extends _i{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=sc;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;_u=class extends _i{};_u.prototype.ValueTypeName="vector";Gd={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Mu=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Py=new Mu,ea=class{constructor(t){this.manager=t!==void 0?t:Py,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";os={},bu=class extends Error{constructor(t,e){super(t),this.response=e}},wu=class extends ea{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Gd.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(os[t]!==void 0){os[t].push({onLoad:e,onProgress:n,onError:i});return}os[t]=[],os[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=os[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:y,value:_})=>{if(y)g.close();else{x+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,E=h.length;w<E;w++){let T=h[w];T.onProgress&&T.onProgress(b)}g.enqueue(_),v()}},y=>{g.error(y)})}}});return new Response(m)}else throw new bu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Gd.add(t,l);let h=os[t];delete os[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=os[t];if(h===void 0)throw this.manager.itemError(t),l;delete os[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},Ic=class extends ea{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new ds,a=new wu(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:ti,o.wrapT=l.wrapT!==void 0?l.wrapT:ti,o.magFilter=l.magFilter!==void 0?l.magFilter:We,o.minFilter=l.minFilter!==void 0?l.minFilter:We,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=xn),l.mipmapCount===1&&(o.minFilter=We),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},n,i),o}},na=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},rh=new Ht,Wd=new D,Xd=new D,Pc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eu=class extends Pc{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=oc*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Lc=class extends na{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Su=class extends Pc{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dc=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Uc=class extends na{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Nc=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ou="\\[\\]\\.:\\/",Ly=new RegExp("["+Ou+"]","g"),Hu="[^"+Ou+"]",Dy="[^"+Ou.replace("\\.","")+"]",Uy=/((?:WC+[\/:])*)/.source.replace("WC",Hu),Ny=/(WCOD+)?/.source.replace("WCOD",Dy),zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),By=new RegExp("^"+Uy+Ny+zy+Fy+"$"),ky=["material","materials","bones","map"],Tu=class{constructor(t,e,n){let i=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ly,"")}static parseTrackName(t){let e=By.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ky.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Tu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];LM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Au)});function on(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Q,rt,pe,Hs,Yn=Oe(()=>{Q=(s,t=0,e=1)=>s<t?t:s>e?e:s,rt=(s,t,e)=>s+(t-s)*e,pe=(s,t,e)=>{let n=Q((e-s)/(t-s));return n*n*(3-2*n)},Hs=class{constructor(t){let e=on(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=e()*(i+1)|0,o=n[i];n[i]=n[r],n[r]=o}this.p=new Uint8Array(512),this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let i=0;i<512;i++)this.p[i]=n[i&255];for(let i=0;i<256;i++){let r=e()*Math.PI*2;this.gx[i]=Math.cos(r),this.gy[i]=Math.sin(r)}}n(t,e,n=0){let i=Math.floor(t),r=Math.floor(e),o=t-i,a=e-r,c=i+1,l=r+1;n&&(i=(i%n+n)%n,c=(c%n+n)%n,r=(r%n+n)%n,l=(l%n+n)%n);let h=this.p,u=this.gx,f=this.gy,d=h[h[i&255]+(r&255)],p=h[h[c&255]+(r&255)],x=h[h[i&255]+(l&255)],m=h[h[c&255]+(l&255)],g=o*o*o*(o*(o*6-15)+10),v=a*a*a*(a*(a*6-15)+10),y=u[d]*o+f[d]*a,_=u[p]*(o-1)+f[p]*a,b=u[x]*o+f[x]*(a-1),w=u[m]*(o-1)+f[m]*(a-1),E=y+(_-y)*g;return(E+(b+(w-b)*g-E)*v)*1.5}fbm(t,e,n=5,i=0){let r=0,o=.5;for(let a=0;a<n;a++)r+=o*this.n(t,e,i),t*=2,e*=2,i*=2,o*=.5;return r}ridged(t,e,n=5,i=0){let r=0,o=.5,a=1;for(let c=0;c<n;c++){let l=1-Math.abs(this.n(t,e,i));l*=l,r+=o*l*a,a=Q(l*1.6),t*=2,e*=2,i*=2,o*=.5}return r}cell(t,e,n){let i=Math.floor(t),r=Math.floor(e),o=9,a=9;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=i+l,u=r+c,f=this.p[this.p[(h%n+n)%n&255]+((u%n+n)%n&255)],d=h+.5+this.gx[f]*.45-t,p=u+.5+this.gy[f]*.45-e,x=Math.sqrt(d*d+p*p);x<o?(a=o,o=x):x<a&&(a=x)}return a-o}}});function ni(s,t){let e=-1e3;for(let[n,i,r]of vr){let o=s-n,a=t-i;if(o*o+a*a>6400)continue;let c=Math.atan2(a,o);e=Math.max(e,r*(.86+.1*Math.sin(c*3+n)+.05*Math.sin(c*7+i)+.02*Math.sin(c*17+n))-Math.hypot(o,a))}return e}var vr,Mi,xr,ia,gr,Hc,Vc,Gc,sa=Oe(()=>{je();Yn();vr=[[-364,-12,40],[-40,312,40],[890,-560,48],[-740,-790,44],[705,945,38]],Mi={x:3e3,z:3e3,px:14,pz:-8,r:14};vr.push([Mi.x+Mi.px,Mi.z+Mi.pz,Mi.r]);xr=s=>s.toFixed(1),ia=`float poolD( vec2 p ){ float b = -1e3; vec2 d; float a, l;
${vr.map(([s,t,e])=>`d = p - vec2( ${xr(s)}, ${xr(t)} ); l = length( d ); if( l < 80. ){ a = atan( d.y, d.x ); b = max( b, ${xr(e)} * ( .86 + .1 * sin( a * 3. + ${xr(s)} ) + .05 * sin( a * 7. + ${xr(t)} ) + .02 * sin( a * 17. + ${xr(s)} ) ) - l ); }`).join(`
`)}
return b; }`,gr=60,Hc=8,Vc=class{constructor(t,e,n){this.r=t,this.U=e,this.n=n,this.on=!0,this.live=!1,this.acc=0,this.queue=[],this.org=new pt(1e6,0);let i=()=>new cn(n,n,{type:Xe,format:An,depthBuffer:!1,magFilter:We,minFilter:We});this.a=i(),this.b=i(),this.drops=Array.from({length:Hc},()=>new Te),this.mat=new Ke({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},off:{value:new pt},org:{value:this.org},px:{value:1/n},wipe:{value:1},drop:{value:this.drops}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 off, org; uniform float px, wipe; uniform vec4 drop[ ${Hc} ]; ${ia}
        vec2 W( vec2 v ){ return org + ( v - .5 ) * ${xr(gr)}; }
        float N( vec2 e, float h ){ return poolD( W( u + e ) ) > 0. ? textureLod( t, u + off + e, 0. ).r : h; }
        void main(){ vec2 p = W( u ), q = u + off; vec2 c = textureLod( t, q, 0. ).rg;
          if( wipe > .5 || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. ) c = vec2( 0. );
          if( poolD( p ) < -.4 ){ gl_FragColor = vec4( 0. ); return; }
          float lap = N( vec2( px, 0. ), c.r ) + N( vec2( -px, 0. ), c.r ) + N( vec2( 0., px ), c.r ) + N( vec2( 0., -px ), c.r ) - 4. * c.r;
          float h = c.r + ( c.r - c.g ) * .992 + lap * .22; h *= .998;
          for( int i = 0; i < ${Hc}; i ++ ){ vec2 d = ( p - drop[ i ].xy ) / drop[ i ].z; float k = dot( d, d ); h += drop[ i ].w * ( 1. - k ) * exp( - k ); }
          vec2 e = min( u, 1. - u ); h *= smoothstep( 0., .06, min( e.x, e.y ) );
          gl_FragColor = vec4( clamp( h, -.6, .6 ), c.r, 0., 1. ); }`}),this.q=new Jt(new Ue(2,2),this.mat),this.q.frustumCulled=!1,this.cam=new Ni}drop(t,e,n,i){this.live&&this.queue.length<Hc&&this.queue.push([t,e,n,i])}update(t,e,n){let i=this.U;if(!vr.some(([f,d,p])=>Math.hypot(f-t,d-e)<p+gr*.6)||!this.on){this.live=!1,this.queue.length=0,i.uRip.value.w=0;return}let o=gr/this.n,a=Math.round(t/o)*o,c=Math.round(e/o)*o,l=this.mat.uniforms;l.wipe.value=!this.live||Math.hypot(a-this.org.x,c-this.org.y)>gr?1:0,this.live=!0,this.acc=Math.min(this.acc+n,.05);let h=this.r.getRenderTarget(),u=!0;for(;this.acc>=1/60;)this.acc-=1/60,l.off.value.set(u?(a-this.org.x)/gr:0,u?(c-this.org.y)/gr:0),u&&this.org.set(a,c),this.drops.forEach((f,d)=>{let p=this.queue[d];p?f.set(p[0],p[1],p[2],p[3]):f.set(0,0,1,0)}),l.t.value=this.a.texture,this.r.setRenderTarget(this.b),this.r.render(this.q,this.cam),[this.a,this.b]=[this.b,this.a],u=!1,l.wipe.value=0;u||(this.queue.length=0),this.r.setRenderTarget(h),i.tRip.value=this.a.texture,i.uRip.value.set(this.org.x,this.org.y,gr,1)}},Gc=class{constructor(t,e,n){let i=[],r=[],a=(u,f)=>{for(let d=0;d<11;d++){let p=d/11*6.2832,x=f*(.78+.22*Math.sin(d*2.4)+.1*Math.sin(d*5.1));i.push(Math.cos(p)*x,u,Math.sin(p)*x)}};a(.1,.96),a(.05,1),a(-.2,.9),i.push(0,.11,0);for(let u=0;u<11;u++){let f=(u+1)%11;r.push(11*3,f,u);for(let d of[0,11])r.push(d+u,d+f,d+11+u,d+f,d+11+f,d+11+u)}let c=new ce;c.setAttribute("position",new Vt(i,3)),c.setIndex(r),c=c.toNonIndexed(),c.computeVertexNormals();let l=new Float32Array(c.attributes.position.count*3),h=c.attributes.position;for(let u=0;u<h.count;u++)l.set(h.getY(u)>.04?[.84,.9,.95]:[.3,.56,.64],u*3);c.setAttribute("color",new ee(l,3)),this.f=[];for(let[u,f,d]of vr.slice(0,5))for(let p=0;p<16;p++){let x=n()*6.283,m=d*(.35+.42*n()),g=.5+n()*n()*1.9;this.f.push({x:u+Math.cos(x)*m,z:f+Math.sin(x)*m,s:g,vx:0,vz:0,a:n()*6.283,w:0})}this.m=new Ae(c,e,this.f.length),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,t.add(this.m),this.M=new Ht,this.q=new Le,this.e=new Je,this.p=new D,this.s=new D,this.first=!0}update(t,e,n,i){let r=this.first,o=Math.sin(t.yaw),a=Math.cos(t.yaw);this.f.forEach((c,l)=>{let h=Math.hypot(c.x-t.x,c.z-t.z);if(!this.first&&h>320)return;if(r=!0,h<8)for(let p of[1.5,0,-1.5]){let x=c.x-t.x-o*p,m=c.z-t.z-a*p,g=Math.hypot(x,m)||.01,v=c.s*.9+1.05;if(g<v){let y=x/g,_=m/g;c.x+=y*(v-g),c.z+=_*(v-g);let b=Math.max(0,(t.vx-c.vx)*y+(t.vz-c.vz)*_);c.vx+=y*b*.8,c.vz+=_*b*.8,c.w+=(y*a-_*o)*b*.12}}let u=ni(c.x,c.z)-c.s;if(u<0){let x=ni(c.x+.5,c.z)-ni(c.x-.5,c.z),m=ni(c.x,c.z+.5)-ni(c.x,c.z-.5),g=Math.hypot(x,m)||1;c.x+=x/g*Math.min(.5,-u),c.z+=m/g*Math.min(.5,-u);let v=(c.vx*x+c.vz*m)/g;v<0&&(c.vx-=1.3*v*x/g,c.vz-=1.3*v*m/g)}let f=Math.exp(-.9*n);c.vx*=f,c.vz*=f,c.w=Q(c.w*f,-2,2),c.x+=c.vx*n,c.z+=c.vz*n,c.a+=(c.w+.02*Math.sin(l))*n;let d=Math.hypot(c.vx,c.vz);d>.8&&Math.random()<.3&&i.drop(c.x,c.z,c.s,-.006*Math.min(4,d)),this.M.compose(this.p.set(c.x,Math.sin(e*1.3+l)*.02,c.z),this.q.setFromEuler(this.e.set(Math.sin(e*1.1+l*2)*.03,c.a,Math.cos(e*.9+l)*.03)),this.s.set(c.s,.7+c.s*.3,c.s)),this.m.setMatrixAt(l,this.M)}),r&&(this.m.instanceMatrix.needsUpdate=!0),this.first=!1}}});function Hy(s,t){let e=Math.hypot(s,t)/Nt+Vs.n(s/600+7,t/600)*.07,n=20+34*Vs.fbm(s/800,t/800,4)+10*Vs.fbm(s/190+5,t/190,4);n+=pe(.05,.5,Vs.n(s/900+31,t/900+8))*Vs.ridged(s/420,t/420,5)*85,n+=pe(.7,1,e)*(60+360*Vs.ridged(s/640+3,t/640,6)),n=n>9?n:3+6*Math.exp((n-9)/6);let i=Vs.fbm(s/170,t/170+40,4)*.42;for(let o of gp){let a=Math.hypot(s-o[0],t-o[1])/o[2]+i;a<1.7&&(n=rt(-8,n,pe(.72,1.6,a)))}let r=ki(s,t);return r<95&&(n=rt(zt.h-.3,n,pe(6,95,r))),n}function mp(s,t){let e=new ps(s.map(o=>new D(o[0],0,o[1])),t,"centripetal");e.arcLengthDivisions=1500;let n=Math.round(e.getLength()/4),i=e.getSpacedPoints(n),r=[];for(let o=0;o<(t?n:n+1);o++)r.push(i[o].x,i[o].z);return r}function Vu(s,t,e){let n=Float32Array.from(s),i=n.length/2;for(;e--;){let r=n.slice();for(let o=0;o<i;o++){if(!t&&(o<1||o>i-2))continue;let a=(o-1+i)%i*2,c=(o+1)%i*2;r[o*2]=n[o*2]*.5+(n[a]+n[c])*.25,r[o*2+1]=n[o*2+1]*.5+(n[a+1]+n[c+1])*.25}n=r}return n}function Zy(s){let t=[];return s.forEach((e,n)=>{let i=s[(n+1)%s.length],r=c=>zt.gx+c*86,o=c=>zt.gz+c*86,a=Math.round((Math.abs(e[0]-i[0])+Math.abs(e[1]-i[1]))*86/4);for(let c=0;c<a;c++)t.push(rt(r(e[0]),r(i[0]),c/a),rt(o(e[1]),o(i[1]),c/a))}),t}var Oi,He,ae,Nt,Oy,Vs,zt,ki,gp,yr,Vy,Gy,Wy,Xy,qy,Yy,$y,Wc,_r=Oe(()=>{je();sa();Yn();Oi=4096,He=4,ae=Oi/He+1,Nt=Oi/2,Oy=6.4,Vs=new Hs(20261),zt={gx:-368,gz:-672,pitch:86,nx:6,nz:4,street:8,h:16};Object.assign(zt,{x0:zt.gx-11,x1:zt.gx+527,z0:zt.gz-11,z1:zt.gz+355,park:{x:zt.gx+3.5*86,z:zt.gz+1.5*86}});ki=(s,t)=>Math.hypot(Math.max(zt.x0-s,s-zt.x1,0),Math.max(zt.z0-t,t-zt.z1,0)),gp=[[-350,250,430],[820,-620,300],[-900,-780,260],[700,850,240]];yr=class{constructor(t,e){this.n=t.length/2,this.closed=e,this.p=t;let n=this.n;this.yaw=new Float32Array(n),this.curv=new Float32Array(n);let i=0;for(let r=0;r<(e?n:n-1);r++)i+=this.d(r,r+1);this.step=i/(e?n:n-1),this.len=i;for(let r=0;r<n;r++){let o=this.i(r-1),a=this.i(r+1);this.yaw[r]=Math.atan2(t[a*2]-t[o*2],t[a*2+1]-t[o*2+1])}for(let r=0;r<n;r++){let o=this.yaw[this.i(r+3)]-this.yaw[this.i(r-3)];o=Math.atan2(Math.sin(o),Math.cos(o)),this.curv[r]=o/(6*this.step)}}i(t){return this.closed?(t%this.n+this.n)%this.n:Q(t,0,this.n-1)}d(t,e){return t=this.i(t),e=this.i(e),Math.hypot(this.p[t*2]-this.p[e*2],this.p[t*2+1]-this.p[e*2+1])}speeds(t,e,n){let i=new Float32Array(this.n);for(let r=0;r<this.n;r++)i[r]=Math.min(n,Math.sqrt(t/Math.max(1e-4,Math.abs(this.curv[r]))));for(let r=0;r<2;r++)for(let o=this.n-1;o>=0;o--){let a=this.i(o+1);i[o]=Math.min(i[o],Math.sqrt(i[a]*i[a]+2*e*this.step))}return i}at(t,e){let n=t/this.step,i=Math.floor(n),r=n-i,o=this.i(i),a=this.i(i+1);e.x=rt(this.p[o*2],this.p[a*2],r),e.z=rt(this.p[o*2+1],this.p[a*2+1],r);let c=this.yaw[a]-this.yaw[o];return c=Math.atan2(Math.sin(c),Math.cos(c)),e.yaw=this.yaw[o]+c*r,e.i=o,e.curv=this.curv[o],e}};Vy=[[1300,0],[1230,-430],[1240,-800],[980,-1080],[560,-1050],[300,-760],[-80,-820],[-430,-1120],[-880,-1200],[-1270,-980],[-1240,-560],[-920,-330],[-1060,60],[-1240,480],[-1010,900],[-520,1010],[-60,900],[220,1140],[640,1240],[1060,1120],[1130,760],[900,480],[1040,260]],Gy=[[300,-760],[240,-420],[330,-80],[260,300],[120,600],[-60,900]],Wy=[[330,-80],[620,-150],[860,60],[1040,260]],Xy=[[-80,-820],[-112,-765],[-110,-700],[-110,-676]],qy=[[240,-420],[198,-411],[168,-414],[152,-414]],Yy=[[0,0],[3,0],[3,1],[5,1],[5,3],[2,3],[2,4],[0,4]],$y=[[-560,330],[-590,160],[-480,70],[-350,130],[-230,40],[-120,130],[-150,290],[-270,330],[-300,450],[-440,470]];Wc=class{constructor(){let t=this.H=new Float32Array(ae*ae);for(let e=0;e<ae;e++)for(let n=0;n<ae;n++)t[e*ae+n]=Hy(n*He-Nt,e*He-Nt);this.roads=[],this.segs=[],this.hash=new Map,this.addRoad(Vy,!0),this.addRoad(Gy,!1),this.addRoad(Wy,!1),this.addRoad(Xy,!1),this.addRoad(qy,!1),this.carve(),this.makePaths(),this.features(),this.dressing(),this.buildCity()}raw(t,e){let n=Q((t+Nt)/He,0,ae-1.001),i=Q((e+Nt)/He,0,ae-1.001),r=n|0,o=i|0,a=n-r,c=i-o,l=this.H,h=o*ae+r;return a+c<1?l[h]+(l[h+1]-l[h])*a+(l[h+ae]-l[h])*c:l[h+ae+1]+(l[h+ae]-l[h+ae+1])*(1-a)+(l[h+1]-l[h+ae+1])*(1-c)}addRoad(t,e){let n=mp(t,e),i=n.length/2,r=new Float32Array(i);for(let l=0;l<i;l++)r[l]=Math.max(2.2,this.raw(n[l*2],n[l*2+1]));let o=l=>e?(l+i)%i:Q(l,0,i-1);for(let l=0;l<7;l++){let h=new Float32Array(i);for(let u=0;u<i;u++){let f=0;for(let d=-15;d<=15;d++)f+=r[o(u+d)];h[u]=f/31}r=h}if(!e){let l=(x,m)=>ki(x,m)<1?{h:zt.h}:this.roadAt(x,m),h=l(n[0],n[1]),u=l(n[i*2-2],n[i*2-1]),f=Math.min(45,i/2),d=h?h.h-r[0]:0,p=u?u.h-r[i-1]:0;for(let x=0;x<i;x++){r[x]+=d*pe(f,0,x)+p*pe(f,0,i-1-x);let m=this.roadAt(n[x*2],n[x*2+1]);m&&(x<60||x>i-60)&&(r[x]=rt(m.h,r[x],pe(6,20,m.d)))}}let a=this.roads.length,c=[];this.roads.push({a:n,h:r,n:i,closed:e});for(let l=0;l<(e?i:i-1);l++){let h=(l+1)%i;c.push([n[l*2],n[l*2+1],r[l],n[h*2],n[h*2+1],r[h],a,l])}for(let l of c){let h=this.segs.push(l)-1;for(let u=Math.floor((Math.min(l[0],l[3])-22)/32);u<=Math.floor((Math.max(l[0],l[3])+22)/32);u++)for(let f=Math.floor((Math.min(l[1],l[4])-22)/32);f<=Math.floor((Math.max(l[1],l[4])+22)/32);f++){let d=u*4096+f,p=this.hash.get(d);p||this.hash.set(d,p=[]),p.push(h)}}}roadAt(t,e){let n=this.hash.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!n)return null;let i=484,r=null,o=0,a=0,c=0;for(let l of n){let h=this.segs[l],u=h[3]-h[0],f=h[4]-h[1],d=Q(((t-h[0])*u+(e-h[1])*f)/(u*u+f*f)),p=t-h[0]-u*d,x=e-h[1]-f*d,m=p*p+x*x;m<i&&(i=m,r=h,o=d,a=t-p,c=e-x)}return r?{d:Math.sqrt(i),h:rt(r[2],r[5],o),road:r[6],k:r[7],x:a,z:c}:null}carve(){let t=this.roadD=new Float32Array(ae*ae).fill(999),e=new Float32Array(ae*ae),n=50;for(let r of this.segs){let o=Math.max(0,Math.floor((Math.min(r[0],r[3])-n+Nt)/He)),a=Math.min(ae-1,Math.ceil((Math.max(r[0],r[3])+n+Nt)/He)),c=Math.max(0,Math.floor((Math.min(r[1],r[4])-n+Nt)/He)),l=Math.min(ae-1,Math.ceil((Math.max(r[1],r[4])+n+Nt)/He)),h=r[3]-r[0],u=r[4]-r[1],f=1/(h*h+u*u);for(let d=c;d<=l;d++)for(let p=o;p<=a;p++){let x=p*He-Nt-r[0],m=d*He-Nt-r[1],g=Q((x*h+m*u)*f),v=Math.hypot(x-h*g,m-u*g),y=d*ae+p;v<t[y]&&(t[y]=v,e[y]=rt(r[2],r[5],g))}}let i=this.H;for(let r=0;r<i.length;r++)t[r]<50&&ki(r%ae*He-Nt,(r/ae|0)*He-Nt)>2&&(i[r]=rt(e[r]-.2,i[r],pe(13,48,t[r])))}makePaths(){let t=this.roads[0].a,e=this.roads[1].a,i=((r,o,a)=>{let c=1e9,l=0;for(let h=0;h<r.length/2;h++){let u=Math.hypot(r[h*2]-o,r[h*2+1]-a);u<c&&(c=u,l=h)}return l})(t,-60,900);this.paths={loop:new yr(Float32Array.from(t),!0),forest:new yr(Vu([...e,...t.slice((i+1)*2)],!1,14),!1),ice:new yr(Vu(mp($y,!0),!0,4),!0),link:new yr(Float32Array.from(this.roads[2].a),!1),city:new yr(Vu(Zy(Yy),!0,9),!0)}}features(){let t=this.paths.loop,e=34,n=1e9,i=0;for(let r=120;r<t.n-160;r+=3){let o=0;for(let a=0;a<=e;a++)o+=Math.abs(t.curv[r+a]);o<n&&!this.segs.some(a=>a[6]&&[0,e/2,e].some(c=>Math.hypot(a[0]-t.p[(r+c)*2],a[1]-t.p[(r+c)*2+1])<110))&&(n=o,i=r)}this.tunnel={a:i,b:i+e},this.ramps=[[-390,235,.6],[-210,195,-2.4],[820,-620,0],[700,850,1.2],[-900,-780,-.8]].map(([r,o,a])=>({x:r,z:o,yaw:a,y:Math.max(0,this.raw(r,o)),w:7,L:15,h:2.3}))}dressing(){let t={},e=this.paths.link,n=(a,c)=>{let l=this.roadAt(a,c);return l?l.d:99};this.pylons=[];for(let a=60;a<e.len-40;a+=82){e.at(a,t);for(let c of[27,-27]){let l=t.x+Math.cos(t.yaw)*c,h=t.z-Math.sin(t.yaw)*c,u=this.raw(l,h);if(u>.6&&ki(l,h)>25&&n(l,h)>14){this.pylons.push({x:l,z:h,y:u-.4,yaw:t.yaw});break}}}this.turbines=[[-1300,-1500],[-1420,-820],[-900,-1580],[1540,860],[1660,900],[1100,1460]].map(([a,c])=>({x:a,z:c,y:this.raw(a,c)-1,yaw:.7})),this.signs=[];let i=this.paths.loop;for(let a=0;a<i.n;a+=3){let c=i.curv[a];if(Math.abs(c)<.0075)continue;let l=c>0?-1:1,h=i.p[a*2]+Math.cos(i.yaw[a])*10.4*l,u=i.p[a*2+1]-Math.sin(i.yaw[a])*10.4*l;n(h,u)>9&&this.signs.push({x:h,z:u,y:this.raw(h,u),yaw:i.yaw[a]+Math.PI-l*.5})}this.parked=[];let r=on(51),o=this.paths.city;for(let a=0;a<=zt.nx;a++)for(let c=0;c<zt.nz;c++)for(let l=0;l<3;l++){if(r()<.45)continue;let h=zt.gx+a*86+(l%2?6.7:-6.7),u=zt.gz+c*86+26+l*16,f=1e9;for(let d=0;d<o.n;d++)f=Math.min(f,Math.hypot(o.p[d*2]-h,o.p[d*2+1]-u));f>9&&this.parked.push({x:h,z:u,yaw:l%2?0:Math.PI})}}buildCity(){let t=on(33),e=this.boxes=[],n=zt,i=(r,o,a,c,l,h,u,f=!0)=>e.push({x0:r,z0:o,x1:r+a,z1:o+c,y:l,h,seed:u,solid:f});for(let r=0;r<n.nz;r++)for(let o=0;o<n.nx;o++){if(o===3&&r===1)continue;let a=n.gx+o*86+12,c=n.gz+r*86+12,l=1-Math.hypot(o-2.6,r-1.5)/3.6;if(t()<.18+l*.35){let u=t()*9;i(a,c,62,62,n.h,8.5+t()*4,u);let f=26+t()*10,d=30+l*48+t()*16,p=a+8+t()*18,x=c+8+t()*18;i(p,x,f,f,n.h+8,d,u+1,!1),i(p+4,x+4,f-8,f-8,n.h+8+d,5+t()*9,u+1,!1),i(p+f/2-1.5,x+f/2-1.5,3,3,n.h+12+d,9,2,!1)}else{let u=t()<.5?2:3,f=t()<.6?2:3,d=62/u,p=62/f;for(let x=0;x<u;x++)for(let m=0;m<f;m++){if(u*f>6&&x===1&&m===1)continue;let g=t()<.4?.02:2+t()*3,v=8+t()*13+l*20*t(),y=a+x*d+g/2,_=c+m*p+g/2,b=t()*9;i(y,_,d-g,p-g,n.h,v,b),i(y+2+t()*(d-11),_+2+t()*(p-11),3+t()*3,3+t()*3,n.h+v,1.6+t()*2,b,!1),t()<.35&&v>16&&i(y+3,_+3,d-g-6,p-g-6,n.h+v,4+t()*8,b,!1)}}}this.lamps=[];for(let r=0;r<=n.nx;r++)for(let o=0;o<n.nz;o++)for(let a=0;a<3;a++){let c=(a+r)%2?1:-1;this.lamps.push({x:n.gx+r*86+c*9.2,z:n.gz+o*86+18+a*25,rot:-c*Math.PI/2})}for(let r=0;r<=n.nz;r++)for(let o=0;o<n.nx;o++)for(let a=0;a<3;a++){let c=(a+r)%2?1:-1;this.lamps.push({x:n.gx+o*86+18+a*25,z:n.gz+r*86+c*9.2,rot:c>0?Math.PI:0})}}inBuilding(t,e,n){if(ki(t,e)>5)return!1;for(let i of this.boxes)if(i.solid&&t>i.x0-n&&t<i.x1+n&&e>i.z0-n&&e<i.z1+n)return!0;return!1}ground(t,e,n){let i=this.raw(t,e),r=1,o=this.roadAt(t,e);if(i<0){i=0,r=2;let c=ni(t,e);c>0&&(i=-.27*pe(0,3,c),c>.7&&(r=3))}o&&o.d<8.4&&(i=rt(o.h,i,pe(Oy+.2,8.4,o.d)),o.d<6?r=0:r===2&&(r=1));let a=ki(t,e);a<4&&(i=rt(zt.h,i,pe(.5,4,a)),a<1&&(r=0));for(let c of this.ramps){let l=t-c.x,h=e-c.z;if(l*l+h*h>90)continue;let u=Math.sin(c.yaw),f=Math.cos(c.yaw),d=l*u+h*f,p=l*f-h*u;Math.abs(p)<c.w/2&&Math.abs(d)<c.L/2&&(i=Math.max(i,c.y+(d+c.L/2)/c.L*c.h),r=0)}return n.h=i,n.surf=r,n.rd=o?o.d:99,n}slope(t,e){return Math.hypot(this.raw(t+3,e)-this.raw(t-3,e),this.raw(t,e+3)-this.raw(t,e-3))/6}forestAt(t,e){return pe(-.16,.14,Vs.fbm(t/330+11,e/330,4))}scatter(){let t=on(9),e=this.cabins=[],n=Oi/64,i=this.buckets=Array.from({length:n*n},()=>[]);for(let f=0;f<9e3&&e.length<16;f++){let d=gp[f%4],p=t()*6.283,x=d[2]*(.75+t()*.7),m=d[0]+Math.cos(p)*x,g=d[1]+Math.sin(p)*x,v=this.raw(m,g),y=this.roadD[Math.round((g+Nt)/4)*ae+Math.round((m+Nt)/4)];v<1.6||v>8||this.slope(m,g)>.2||y<24||e.some(_=>Math.hypot(_.x-m,_.z-g)<90)||e.push({x:m,z:g,y:v,rot:Math.atan2(d[0]-m,d[1]-g),s:.9+t()*.3})}let r=[],o=8.6,a=this.dens=new Uint8Array(ae*ae);for(let f=-Nt+20;f<Nt-20;f+=o)for(let d=-Nt+20;d<Nt-20;d+=o){let p=d+(t()-.5)*o*.95,x=f+(t()-.5)*o*.95,m=t(),g=t(),v=t(),y=Math.round((x+Nt)/4)*ae+Math.round((p+Nt)/4),_=this.raw(p,x);if(ki(p,x)<9||this.pylons.some(M=>Math.abs(M.x-p)<7&&Math.abs(M.z-x)<7)||this.turbines.some(M=>Math.abs(M.x-p)<9&&Math.abs(M.z-x)<9)||this.roadD[y]<10.5||_<.7||_>210)continue;let b=this.forestAt(p,x),w=this.slope(p,x),E=-1;if(w<.75&&m<.03+b*.8*pe(210,120,_)?E=_<12&&g<.3?1:0:m>.985-w*.02&&(E=2),E<0||e.some(M=>Math.abs(M.x-p)<11&&Math.abs(M.z-x)<11))continue;let T=E===2?.5+g*g*2:.72+v*.85,S=Q(Math.floor((p+Nt)/64),0,n-1)+Q(Math.floor((x+Nt)/64),0,n-1)*n;if(i[S].push(r.length),r.push({x:p,z:x,y:_-(E===2?.25*T:.15),s:T,rot:g*6.283,type:E,r:E===2?T*.85:.32*T,q:v}),E<2)for(let M=-1;M<=1;M++)for(let A=-1;A<=1;A++){let L=y+M*ae+A;a[L]=Math.min(255,a[L]+(A||M?22:60))}}for(let f of e){let d=Math.floor((f.x+Nt)/64)+Math.floor((f.z+Nt)/64)*n;i[d].push(r.length),r.push({x:f.x,z:f.z,y:f.y,s:1,rot:0,type:9,r:4.4,q:0})}let c=(f,d,p,x,m)=>{i[Math.floor((f+Nt)/64)+Math.floor((d+Nt)/64)*n].push(r.length),r.push({x:f,z:d,y:zt.h,s:p,rot:f,type:x,r:m,q:.2})};this.lamps.forEach((f,d)=>{c(f.x,f.z,1,9,.14),r[r.length-1].lamp=d});for(let f=0;f<18;f++){let d=f/18*6.283,p=27/Math.max(Math.abs(Math.cos(d)),Math.abs(Math.sin(d)));c(zt.park.x+Math.cos(d)*p,zt.park.z+Math.sin(d)*p,.55+f%3*.1,0,.3)}for(let f of[-7.7,7.7])for(let d of[-2.2,2.2])c(zt.park.x+f,zt.park.z+d,1,9,.5);let l=(f,d,p,x)=>{i[Math.floor((f+Nt)/64)+Math.floor((d+Nt)/64)*n].push(r.length),r.push({x:f,z:d,y:p,s:1,rot:0,type:9,r:x,q:0})};for(let f of this.pylons)l(f.x,f.z,f.y,1.6);for(let f of this.turbines)l(f.x,f.z,f.y,2);this.signs.forEach((f,d)=>{l(f.x,f.z,f.y,.3),r[r.length-1].sign=d});for(let f of this.parked)for(let d of[-1.2,0,1.2])l(f.x,f.z+d,zt.h,.95);this.jetties=[],this.huts=[];let h=this.paths.ice,u=(f,d)=>{if(this.raw(f,d)>-.5||ni(f,d)>-9||this.ramps.some(p=>Math.hypot(p.x-f,p.z-d)<30)||Math.hypot(f+420,d-300)<25)return!1;for(let p=0;p<h.n;p++)if(Math.hypot(h.p[p*2]-f,h.p[p*2+1]-d)<18)return!1;return!0};for(let f of e){let d=Math.sin(f.rot),p=Math.cos(f.rot),x=6;for(;x<110&&this.raw(f.x+d*x,f.z+p*x)>0;)x+=1;if(!(x>105)){if(this.jetties.length<10&&u(f.x+d*(x+12),f.z+p*(x+12))){let m=f.x+d*(x-2),g=f.z+p*(x-2);this.jetties.push({x:m,z:g,yaw:f.rot});for(let v=1;v<14;v+=1.6)l(m+d*v,g+p*v,0,.95)}for(let m of[36,58]){let g=f.rot+(m>40?.35:-.4),v=f.x+Math.sin(g)*(x+m),y=f.z+Math.cos(g)*(x+m);u(v,y)&&(this.huts.push({x:v,z:y,yaw:g+2.6}),l(v,y,0,1.5))}}}this.trees=r,this.BN=n}hit(t,e,n,i){if(ki(t,e)<3)for(let c of this.boxes){if(!c.solid||t<c.x0-n||t>c.x1+n||e<c.z0-n||e>c.z1+n)continue;let l=t-Q(t,c.x0,c.x1),h=e-Q(e,c.z0,c.z1),u=Math.hypot(l,h);if(u<1e-4){let f=[t-c.x0,c.x1-t,e-c.z0,c.z1-e],d=f.indexOf(Math.min(...f));l=[-1,1,0,0][d],h=[0,0,-1,1][d],i({type:8,y:zt.h,s:1},l,h,1,1+n+f[d])}else u<n&&i({type:8,y:zt.h,s:1},l,h,u,n)}let r=this.tunnel,o=this.roadAt(t,e);if(o&&o.road===0&&o.k>=r.a&&o.k<r.b&&o.d>7.9-n&&o.d<9.4+n){let c=(t-o.x)/o.d,l=(e-o.z)/o.d;o.d<8.6?i({type:8,y:o.h,s:1},-c,-l,1,1+o.d-7.9+n):i({type:8,y:o.h,s:1},c,l,1,1+9.4+n-o.d)}if(this.extra)for(let c of this.extra){let l=t-c.x,h=e-c.z,u=n+c.r,f=l*l+h*h;f<u*u&&c.b.on&&i(c,l,h,Math.sqrt(f)||.01,u)}let a=this.BN;for(let c=Math.floor((e+Nt-6)/64);c<=Math.floor((e+Nt+6)/64);c++)for(let l=Math.floor((t+Nt-6)/64);l<=Math.floor((t+Nt+6)/64);l++)if(!(l<0||c<0||l>=a||c>=a))for(let h of this.buckets[c*a+l]){let u=this.trees[h];if(u.b&&!u.b.on)continue;let f=t-u.x,d=e-u.z,p=n+u.r,x=f*f+d*d;x<p*p&&i(u,f,d,Math.sqrt(x)||.01,p)}}}});function po(s,t,e,n){let i=new ds(s,t,e,An);return i.wrapS=i.wrapT=Rn,i.magFilter=We,i.minFilter=xn,i.generateMipmaps=!0,i.anisotropy=4,n&&(i.colorSpace=Ie),i.needsUpdate=!0,i}function Jy(s,t,e,n){let i=new Float32Array(t*e),r=new Float32Array(t*e),o=1/(2*n+1);for(let a=0;a<e;a++){let c=0;for(let l=-n;l<=n;l++)c+=s[a*t+(l+t)%t];for(let l=0;l<t;l++)i[a*t+l]=c*o,c+=s[a*t+(l+n+1)%t]-s[a*t+(l-n+t)%t]}for(let a=0;a<t;a++){let c=0;for(let l=-n;l<=n;l++)c+=i[(l+e)%e*t+a];for(let l=0;l<e;l++)r[l*t+a]=c*o,c+=i[(l+n+1)%e*t+a]-i[(l-n+e)%e*t+a]}return r}function ra(s,t,e,n,i,r,o){let a=new Float32Array(s*t);for(let d=0;d<t;d++)for(let p=0;p<s;p++)a[d*s+p]=e(p/s,d/t);let c=Jy(a,s,t,Math.max(3,s>>6)),l=r&&new Uint8Array(s*t*4),h=new Uint8Array(s*t*4),u=new Uint8Array(s*t*4),f=new Uint8Array(s*t*4);for(let d=0;d<t;d++)for(let p=0;p<s;p++){let x=d*s+p,m=x*4,g=(a[d*s+(p+1)%s]-a[d*s+(p+s-1)%s])*n,v=(a[(d+1)%t*s+p]-a[(d+t-1)%t*s+p])*n;if(o){let T=o(p/s,d/t);g+=T[0],v+=T[1]}let y=1/Math.sqrt(g*g+v*v+1),_=Q(1-(c[x]-a[x])*i),b=r(a[x],_,p/s,d/t),w=(-g*y*.5+.5)*255,E=(-v*y*.5+.5)*255;h[m]=w,h[m+1]=E,h[m+2]=(y*.5+.5)*255,h[m+3]=255,u[m]=_*255,u[m+1]=b[3]*255,u[m+2]=0,u[m+3]=255,l[m]=Q(b[0])*255,l[m+1]=Q(b[1])*255,l[m+2]=Q(b[2])*255,l[m+3]=255,f[m]=w,f[m+1]=E,f[m+2]=b[3]*255,f[m+3]=_*255}return{map:po(l,s,t,!0),normalMap:po(h,s,t),orm:po(u,s,t),pack:po(f,s,t)}}function xp(s){let t={};t.snow=ra(512,512,(i,r)=>{let o=qe.fbm(i*4,r*4,3,4);return .5+.35*qe.fbm(i*8+3,r*8,5,8)+.12*Math.sin((r*14+o*1.6)*Math.PI*2)*(.5+o)+.05*qe.n(i*128,r*128,128)},5,1.6,(i,r)=>[.9,.93,.97,Q(.72-i*.3+.12)]),t.rock=ra(512,512,(i,r)=>{let o=pe(0,.14,qe.cell(i*7+qe.fbm(i*6,r*6,3,6)*.5,r*7,7));return .65*qe.ridged(i*5,r*5,6,5)+.3*o},9,2.6,(i,r)=>{let o=.22+i*.3;return[o*1.02,o*.98,o*.95,.9-i*.2]}),t.ice=ra(512,512,(i,r)=>{let o=qe.fbm(i*5,r*5,4,5)*.8,a=qe.fbm(i*5+9,r*5+4,4,5)*.8,c=1-pe(0,.035,qe.cell(i*4+o,r*4+a,4)),l=1-pe(0,.05,qe.cell(i*11+a,r*11+o,11));return Q(c*.8+l*.35*pe(-.15,.3,qe.n(i*3,r*3,3)))},1.6,.8,(i,r,o,a)=>[.5+i*.5,.7+i*.3,.85+i*.15,Q(.1+i*.5+.22*pe(-.1,.5,qe.fbm(o*6,a*6,4,6)))]);let e=(i,r)=>{let o=(i-.5)*16,a=qe.fbm(i*8,r*16,5,8),c=pe(5.1,6.6,Math.abs(o)+a*2.6),l=Math.abs(Math.abs(o)-3);return c=Math.max(c,pe(.25,.75,a+.36-l*.5)*.55,pe(.35,.8,a+.45-Math.abs(o)*.7)*.5),c},n=s&&s.asphalt.raw;return t.road=ra(512,1024,(i,r)=>{let o=e(i,r),a=qe.n(i*128,r*256,256)*.5+.5;return rt(.25+a*.14+.1*qe.fbm(i*16,r*32,3,16),.62+.12*qe.fbm(i*24,r*48,3,24),o)},5,1.8,(i,r,o,a)=>{let c=(o-.5)*16,l=e(o,a),h=qe.n(o*100,a*200,200),u=.17+h*.05+.05*qe.fbm(o*8,a*16,4,8),f=u,d=u*1.08;if(n){let m=(a*8%1*512|0)*512+(o*4%1*512|0),g=m*4,v=(.62+.25*qe.fbm(o*8,a*16,4,8))/255;u=n.d[g]*v,f=n.d[g+1]*v,d=n.d[g+2]*v}let p=pe(-.4,.05,qe.fbm(o*24,a*48,3,24)+.18);return(Math.abs(Math.abs(c)-5.05)<.09||Math.abs(c)<.09&&a*4%1<.5)&&(u=rt(u,.82,p),f=rt(f,.8,p),d=rt(d,.74,p)),[rt(u,.88,l),rt(f,.91,l),rt(d,.96,l),Q(rt(.62+h*.1-.2*pe(0,.4,qe.fbm(o*4,a*8,3,4)),.8,l))]},n&&((i,r)=>{let o=(r*8%1*1024|0)*1024+(i*4%1*1024|0),a=-(1-e(i,r))/90;return[(n.p[o*4]-128)*a,(n.p[o*4+1]-128)*a]})),t.road.map.anisotropy=t.road.normalMap.anisotropy=8,t.road.map.wrapS=t.road.normalMap.wrapS=t.road.orm.wrapS=ti,t.bark=ra(256,256,(i,r)=>.6*qe.ridged(i*10,r*2,4,2)+.2*qe.fbm(i*16,r*16,3,16),5,2,i=>[.2+i*.25,.15+i*.2,.12+i*.16,.95]),t.snowScan=s?s.snow:t.snow,s&&(t.rock=s.rock,t.bark=s.bark,t.asphalt=s.asphalt),t.bough=jy(),t.puff=Qy(),t.blob=t_(),t}function Ky(s,t=!0){let e=new Cn(s);return t&&(e.colorSpace=Ie),e.anisotropy=4,e}function jy(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d"),e=on(5);t.lineCap="round";let n=(r,o,a,c,l)=>{let h=Math.hypot(a-r,c-o)/1.7,u=Math.atan2(c-o,a-r);for(let f=0;f<h;f++){let d=f/h,p=rt(r,a,d),x=rt(o,c,d);for(let m of[-1,1]){let g=u+m*(.75+e()*.5),v=l*(.6+e()*.6)*(1-d*.5),y=30+e()*34;t.strokeStyle=`rgb(${y*.62},${y*1.12},${y*.78})`,t.lineWidth=2.1,t.beginPath(),t.moveTo(p,x),t.lineTo(p+Math.cos(g)*v,x+Math.sin(g)*v),t.stroke()}}},i=[];for(let r=0;r<9;r++)for(let o of[-1,1]){let a=236-r*23,c=(1-Math.pow(Math.abs(r-3)/7.5,1.6))*104+12;i.push([128,a,128+o*c,a-34-e()*16])}t.globalAlpha=.9,t.fillStyle="#17261c",t.beginPath(),t.moveTo(128,8),i.forEach(r=>r[2]>128&&0);for(let r of i.filter(o=>o[2]>128).reverse())t.lineTo(r[2]-12,r[3]+10);t.lineTo(128,250);for(let r of i.filter(o=>o[2]<128))t.lineTo(r[2]+12,r[3]+10);t.fill(),t.globalAlpha=1,i.forEach(r=>n(...r,24)),n(128,256,128,14,20),i.push([128,236,128,24]);for(let r of i)for(let o=0;o<13;o++){let a=.12+e()*.84,c=rt(r[0],r[2],a),l=rt(r[1],r[3],a),h=205+e()*50;t.fillStyle=`rgba(${h*.93},${h*.97},${h},.92)`,t.beginPath(),t.ellipse(c+(e()-.5)*22,l+(e()-.5)*22,2+e()*6,2+e()*4,e()*3,0,7),t.fill()}return Ky(s)}function Qy(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.hypot(i-31.5,n-31.5)/32,o=qe.fbm(i/14,n/14,4),a=Q(pe(1,.15,r+o*.45)),c=(n*64+i)*4;t[c]=t[c+1]=t[c+2]=255,t[c+3]=a*255}let e=po(t,64,64);return e.wrapS=e.wrapT=ti,e}function t_(){let t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.max(Math.abs(i-31.5),Math.abs(n-31.5))/32,o=Math.hypot(i-31.5,n-31.5)/32,a=(n*64+i)*4,c=1-.72*pe(1,.45,r*.5+o*.5);t[a]=c*250,t[a+1]=c*252,t[a+2]=255*Math.min(1,c*1.03),t[a+3]=255,c>.985&&(t[a]=t[a+1]=t[a+2]=255)}let e=po(t,64,64);return e.wrapS=e.wrapT=ti,e}var qe,vp=Oe(()=>{je();Yn();qe=new Hs(77)});function yp(s){let t="shadowmap_pars_fragment",e=oe[t],n=e.indexOf("float getShadow("),i=e.indexOf("vec2 cubeToUV");if(n<0||i<0)throw new Error("three.js shadow chunk changed");oe[t]=e.slice(0,n).replace("unpackRGBAToDepth( texture2D( depths, uv ) )","unpackRGBAToDepth( textureLod( depths, uv, 0. ) )")+`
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
  `+e.slice(i)}function Ne(s,t,e){return s.onBeforeCompile=n=>{for(let i in In)n.uniforms[i]=In[i];t&&t(n),n.fragmentShader=`uniform float uSSS, uNrm, uTime;
`+n.fragmentShader},s.customProgramCacheKey=()=>e,s}var In,oa,bi,Xc,wi=Oe(()=>{je();In={uTime:{value:0},uSSS:{value:1},uNrm:{value:1},uRefl:{value:1},uSoft:{value:1},tRefl:{value:null},tRip:{value:null},uRip:{value:new Te(0,0,1,0)},tDyn:{value:null},uDyn:{value:0},uReflM:{value:new Ht},uSnowLit:{value:new Pt(1,1,1)}};oa=(s,t,e)=>`
  #include <lights_fragment_begin>
  { vec3 sL = directLight.direction; float sN = dot( normal, sL );
    float sW = max( 0.0, pow( saturate( ( sN + 0.55 ) / 1.55 ), 2.0 ) - saturate( sN ) ) * ${t.toFixed(2)};
    float sT = pow( saturate( dot( geometryViewDir, - normalize( sL + normal * 0.35 ) ) ), 5.0 ) * ${e.toFixed(2)};
    reflectedLight.directDiffuse += uSSS * ( sW + sT ) * directLight.color * diffuseColor.rgb * vec3( ${s} ); }`;bi=(s,t="std")=>Ne(new le(s),null,t),Xc=`uniform sampler2D tRip; uniform vec4 uRip;
  vec2 ripple( vec2 p, float dist ){
    vec2 g = ( vec2( sin( p.x * 2.1 + p.y * 1.3 + uTime * 1.9 ) + sin( p.x * 4.7 - p.y * 2.9 - uTime * 2.7 ) * .6, cos( p.y * 2.3 - p.x * 1.1 + uTime * 1.6 ) + sin( p.y * 5.1 + p.x * 3.3 + uTime * 3.1 ) * .6 ) ) * .016 * smoothstep( 140., 10., dist );
    if( uRip.w > .5 ){ vec2 q = ( p - uRip.xy ) / uRip.z + .5; vec2 e = min( q, 1. - q ); if( min( e.x, e.y ) > .01 ){ float t = 1. / float( textureSize( tRip, 0 ).x );
      g += vec2( textureLod( tRip, q + vec2( t, 0. ), 0. ).r - textureLod( tRip, q - vec2( t, 0. ), 0. ).r, textureLod( tRip, q + vec2( 0., t ), 0. ).r - textureLod( tRip, q - vec2( 0., t ), 0. ).r ) / ( 2. * t * uRip.z ) * 1.5; } }
    return g; }`});var Hi,e_,n_,qc,Gu=Oe(()=>{je();Hi={dawn:{name:"Golden dawn",az:-2.2,el:.2,sun:[1,.66,.36],sunI:4.6,zen:[.13,.27,.56],hor:[.86,.6,.46],fog:[.62,.55,.58],fogD:55e-5,env:.8,exp:.95,cloud:.55,night:0,vol:1,grade:{lift:[.006,.012,.03],gamma:[1,1,.98],gain:[1.08,1,.92],sat:1.12,con:1.08}},noon:{name:"Clear noon",bright:.62,az:-.9,el:.55,sun:[1,.94,.84],sunI:4.2,zen:[.09,.24,.62],hor:[.62,.76,.92],fog:[.6,.73,.87],fogD:4e-4,env:.8,exp:.78,cloud:.42,night:0,vol:.45,grade:{lift:[0,.004,.012],gamma:[1,1,1.02],gain:[1.02,1,1],sat:1.14,con:1.1}},dusk:{name:"Crimson dusk",bright:.42,az:2.5,el:.13,sun:[1,.42,.2],sunI:4.4,zen:[.1,.13,.36],hor:[.95,.42,.32],fog:[.5,.34,.42],fogD:7e-4,env:.75,exp:1.1,cloud:.62,night:.12,vol:1.2,grade:{lift:[.012,.006,.035],gamma:[1,.98,1.02],gain:[1.08,.97,.96],sat:1.15,con:1.08}},night:{name:"Polar night",az:.8,el:.5,sun:[.55,.7,1],sunI:.75,zen:[.006,.014,.04],hor:[.03,.07,.12],fog:[.028,.055,.09],fogD:7e-4,env:1,exp:1.75,cloud:.25,night:1,vol:.5,grade:{lift:[0,.008,.022],gamma:[.98,1,1.04],gain:[.96,1,1.08],sat:1.1,con:1.06}}},e_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",n_=`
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
}`,qc=class{constructor(t,e){this.r=t,this.scene=e,this.rt=new cn(2048,1024,{type:Xe,depthBuffer:!1,wrapS:Rn,generateMipmaps:!1}),this.rt.texture.mapping=Wo,this.pm=new Bs(t);let n=()=>({value:new D});this.mat=new Ke({vertexShader:e_,fragmentShader:n_,depthTest:!1,uniforms:{zen:n(),hor:n(),sunC:n(),sunD:n(),fogC:n(),cloud:{value:0},night:{value:0},hdr:{value:0},hRot:{value:0},hGain:{value:1},tH:{value:null}}}),this.fs=new Jt(new Ue(2,2),this.mat),this.fs.frustumCulled=!1,this.cam=new Ni,this.dome=new Jt(new qn(1,48,24),new Ke({side:vn,depthWrite:!1,fog:!1,uniforms:{t:{value:this.rt.texture},sunD:this.mat.uniforms.sunD,sunC:this.mat.uniforms.sunC,night:this.mat.uniforms.night,time:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( viewMatrix ) * position * 100., 1. ); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 sunD, sunC; uniform float night, time;
        float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
        void main(){ vec3 n = normalize( d ); vec2 u = vec2( atan( n.z, n.x ) * .15915494 + .5, asin( n.y ) * .31830989 + .5 );
          vec3 c = textureLod( t, u, 0. ).rgb; float mu = dot( n, sunD );
          c += sunC * smoothstep( .99985, .99993, mu ) * mix( 40., 5., night ) * smoothstep( -.01, .02, n.y );
          if( night > .5 && n.y > .02 ){ vec3 q = n * 190., i = floor( q ); float s = h( i );
            c += step( .9965, s ) * smoothstep( .45, .0, length( fract( q ) - .5 ) ) * ( .5 + .5 * sin( time * 2. + s * 9000. ) ) * ( .6 + 1.6 * h( i + 3. ) ) * smoothstep( .02, .2, n.y ); }
          gl_FragColor = vec4( c, 1. ); }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=50,e.add(this.dome)}set(t,e){let n=this.mat.uniforms;if(n.hdr.value=e?1:0,e){t.el=Math.max(.12,Math.min(.75,e.el)),n.tH.value=e.tex,n.hRot.value=(e.phi-(Math.PI/2-t.az))/(Math.PI*2);let o=n.hGain.value=t.bright/e.mean;t.fog=e.horizon.map(a=>Math.min(1,a*o*.9))}let i=Math.cos(t.el);n.sunD.value.set(Math.sin(t.az)*i,Math.sin(t.el),Math.cos(t.az)*i),n.zen.value.fromArray(t.zen),n.hor.value.fromArray(t.hor),n.sunC.value.fromArray(t.sun),n.fogC.value.fromArray(t.fog),n.cloud.value=t.cloud,n.night.value=t.night;let r=this.r.getRenderTarget();return this.r.setRenderTarget(this.rt),this.r.render(this.fs,this.cam),this.r.setRenderTarget(r),this.env&&this.env.dispose(),this.env=this.pm.fromEquirectangular(this.rt.texture),this.scene.environment=this.env.texture,this.scene.environmentIntensity=t.env,n.sunD.value}}});var Vi,_p,Yc,$c,Mp=Oe(()=>{je();_r();wi();sa();Yn();Vi=64,_p=Oi/(Vi*He),Yc=class{constructor(t,e,n){this.w=e,this.chunks=[],this.idx={};let i=this.mat=new le({color:16777215});Ne(i,r=>{r.uniforms.tSnow={value:n.snow.pack},r.uniforms.tRock={value:n.rock.pack},r.uniforms.tRockC={value:n.rock.map},r.uniforms.tScan={value:n.snowScan.pack},r.vertexShader=`attribute float dens; varying vec3 vW, vN; varying float vD;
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
            reflectedLight.directSpecular += directLight.color * gl * .55 * smoothstep( 34., 4., dist ) * ( 1. - rk ); }`).replace("#include <lights_fragment_begin>",oa(".36, .58, 1.",.42,.35))},"terrain"),i.name="terrain";for(let r=0;r<_p;r++)for(let o=0;o<_p;o++){let a=new Jt(this.geo(o,r,8),i);a.receiveShadow=!0,a.matrixAutoUpdate=!1,a.userData={i:o,j:r,lod:8,g:{8:a.geometry},x:(o+.5)*Vi*He-Nt,z:(r+.5)*Vi*He-Nt},t.add(a),this.chunks.push(a)}this.road(t,n)}geo(t,e,n){let i=Vi/n+3,r=this.w.H,o=this.w.roadD,a=new Float32Array(i*i*3),c=new Int8Array(i*i*4),l=new Uint8Array(i*i),h=1e9,u=-1e9;for(let x=0;x<i;x++)for(let m=0;m<i;m++){let g=m===0||x===0||m===i-1||x===i-1,v=Q((m-1)*n,0,Vi)+t*Vi,y=Q((x-1)*n,0,Vi)+e*Vi,_=y*ae+v,b=x*i+m,w=r[_];n>1&&o[_]<8*n&&(w-=n*.22),g&&(w-=n*2.5);let E=Math.max(1,n>>1),T=Math.max(0,v-E),S=Math.min(ae-1,v+E),M=Math.max(0,y-E),A=Math.min(ae-1,y+E),L=(r[y*ae+T]-r[y*ae+S])/((S-T)*He),U=(r[M*ae+v]-r[A*ae+v])/((A-M)*He),F=127/Math.hypot(L,1,U);a[b*3]=v*He-Nt,a[b*3+1]=w,a[b*3+2]=y*He-Nt,c[b*4]=L*F,c[b*4+1]=F,c[b*4+2]=U*F,l[b]=this.w.dens?this.w.dens[_]:0,h=Math.min(h,w),u=Math.max(u,w)}if(!this.idx[n]){let x=[];for(let m=0;m<i-1;m++)for(let g=0;g<i-1;g++){let v=m*i+g;x.push(v,v+i,v+1,v+1,v+i,v+i+1)}this.idx[n]=new ee(new Uint16Array(x),1)}let f=new ce;f.setIndex(this.idx[n]),f.setAttribute("position",new ee(a,3)),f.setAttribute("normal",new ee(c,4,!0)),f.setAttribute("dens",new ee(l,1,!0));let d=Vi*He,p=new D((t+.5)*d-Nt,(h+u)/2,(e+.5)*d-Nt);return f.boundingSphere=new li(p,Math.hypot(d*.71,(u-h)/2)),f}update(t,e,n,i=2){for(let r of this.chunks){let o=r.userData,a=Vi*He/2,c=Math.hypot(Math.max(0,Math.abs(t-o.x)-a),Math.max(0,Math.abs(e-o.z)-a)),l=c<110*n?1:c<380*n?2:c<1e3*n?4:8;if(l!==o.lod){if(!o.g[l]){if(i--<=0)continue;o.g[l]=this.geo(o.i,o.j,l)}r.geometry=o.g[l],o.lod=l}}}road(t,e){let n=Ne(new le({map:e.road.map,normalMap:e.road.normalMap,roughnessMap:e.road.orm,aoMap:e.road.orm,roughness:1,normalScale:new pt(.9,.9)}),null,"std");this.roadMat=n;let i=[-8.6,-7,0,7,8.6];this.w.roads.forEach((r,o)=>{let a=r.closed?r.n:r.n-1;for(let c=0;c<a;c+=60){let l=Math.min(a,c+60),h=[],u=[],f=[];for(let x=c;x<=l;x++){let m=E=>r.closed?(E+r.n)%r.n:Q(E,0,r.n-1),g=m(x),v=m(x-1),y=m(x+1),_=r.a[y*2]-r.a[v*2],b=r.a[y*2+1]-r.a[v*2+1],w=Math.hypot(_,b);if(_/=w,b/=w,i.forEach((E,T)=>{h.push(r.a[g*2]+b*E,r.h[g]-(T===0||T===4?.5:0)-o*.012,r.a[g*2+1]-_*E),u.push(E/16+.5,x*4/32)}),x<l)for(let E=0;E<4;E++){let T=(x-c)*5+E;f.push(T,T+5,T+1,T+1,T+5,T+6)}}let d=new ce;if(d.setAttribute("position",new Vt(h,3)),d.setAttribute("uv",new Vt(u,2)),d.setIndex(f),d.computeVertexNormals(),d.attributes.normal.getY(7)<0){for(let x=0;x<f.length;x+=3){let m=f[x];f[x]=f[x+1],f[x+1]=m}d.setIndex(f),d.computeVertexNormals()}let p=new Jt(d,n);p.receiveShadow=!0,p.matrixAutoUpdate=!1,t.add(p)}})}},$c=class{constructor(t,e,n,i,r){this.r=t,this.scene=e,this.U=r,this.cam=new gn,this.on=!0,this.frame=0;let o=Ne(new le({color:16777215}),a=>{a.uniforms.tIce={value:i.ice.pack},a.uniforms.tSnow={value:i.snow.pack},a.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),a.fragmentShader=`uniform sampler2D tIce, tSnow, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gRough, gSnow, gAO; vec3 gN;
${Xc}
${ia}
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
            gRough = mix( mix( gRough, .5, slush ), .03, wat ); gSnow = mix( max( gSnow, slush * .7 ), 0., wat ); gAO = mix( gAO, 1., wat ); a.z *= 1. - wat; gN = normalize( mix( gN, vec3( - rg.x, 1., - rg.y ), wat ) ); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gRough, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <lights_fragment_begin>",oa(".25, .8, 1.",.5,1.6)).replace("#include <aomap_fragment>",`
          reflectedLight.indirectDiffuse *= gAO;
          float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. );
          if( uRefl > .5 ){ vec2 ru = vR.xy / vR.w + gN.xz * mix( .07, .13, wat );
            vec3 rc = textureLod( tRefl, ru, gRough * 5. ).rgb;
            reflectedLight.indirectSpecular = rc * min( fr * 1.25 + .05, 1. ) * ( 1. - gSnow * .93 ) * ( 1. - a.z * .45 ); }`)},"ice");this.mesh=new Jt(new Ue(Oi,Oi).rotateX(-Math.PI/2),o),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh),this.pts=[];for(let a=0;a<ae;a+=16)for(let c=0;c<ae;c+=16)n.H[a*ae+c]<0&&this.pts.push(new D(c*He-Nt,0,a*He-Nt));this.sph=new li(new D,50),this.fr=new hr,this.m4=new Ht}resize(t,e){this.rt&&this.rt.dispose(),this.rt=new cn(Math.max(64,t|0),Math.max(64,e|0),{type:Xe,generateMipmaps:!0,minFilter:xn}),this.U.tRefl.value=this.rt.texture,this.dirty=!0}visible(t){this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let e=1e9;for(let n of this.pts){let i=n.distanceToSquared(t.position);i<e&&i<12e5&&(this.sph.center.copy(n),this.fr.intersectsSphere(this.sph)&&(e=i))}return Math.sqrt(e)}render(t,e){let n=this.arena||this.mesh;if(this.mesh.visible=!this.arena,!this.on||t.position.y<.05)return!1;let i=this.arena?1:this.visible(t);if(this.near=i,i>1050||i>260&&!this.dirty&&this.frame++%2)return!1;this.dirty=!1;let r=this.cam;r.projectionMatrix.copy(t.projectionMatrix);let o=t.matrixWorld.elements,a=new D(o[12],-o[13],o[14]),c=new D(o[12]-o[8],-(o[13]-o[9]),o[14]-o[10]);r.position.copy(a),r.up.set(o[4],-o[5],o[6]),r.lookAt(c),r.updateMatrixWorld(),r.matrixWorldInverse.copy(r.matrixWorld).invert(),this.U.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let l=new vi(new D(0,1,0),-.02).applyMatrix4(r.matrixWorldInverse),h=new Te(l.normal.x,l.normal.y,l.normal.z,l.constant),u=r.projectionMatrix.elements,f=new Te((Math.sign(h.x)+u[8])/u[0],(Math.sign(h.y)+u[9])/u[5],-1,(1+u[10])/u[14]);return h.multiplyScalar(2/h.dot(f)),u[2]=h.x,u[6]=h.y,u[10]=h.z+1,u[14]=h.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),n.visible=!1,e.forEach(d=>{d.userData.v=d.visible,d.visible=!1}),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,r),n.visible=!0,e.forEach(d=>{d.visible=d.userData.v}),!0}}});function me(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ce,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=bp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=bp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function bp(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ee(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var ms=Oe(()=>{je()});function i_(){let s=on(3),t=[],e=[],n=[],i=[],r=[],o=10,a=(u,f,d,p,x,m)=>{let g=Math.cos(u),v=Math.sin(u),y=t.length/3;for(let _=0;_<=2;_++)for(let b of[-1,1]){let w=_/2,E=.02+w*d,T=f-x*w*w*d+.12*d*w,S=p*(_===0?.55:1);t.push(g*E-v*b*S,T-Math.abs(S)*.18,v*E+g*b*S),n.push(b*.5+.5,w*.98+.01);let M=new D(g*.6-v*b*.35,.75,v*.6+g*b*.35).normalize();e.push(M.x,M.y,M.z);let A=m*(.5+.5*w);i.push(A,A,A)}for(let _=0;_<2;_++){let b=y+_*2;r.push(b,b+1,b+2,b+1,b+3,b+2)}},c=16;for(let u=0;u<c;u++){let f=u/(c-1),d=1.3+f*(o-2.1),p=2.75*Math.pow(1-f,.8)+.5,x=u>12?5:8;for(let m=0;m<x;m++)a(m/x*6.283+u*1.1+s()*.35,d+s()*.35,p*(.85+s()*.3),p*.38+.12,.55-f*.25,.7+.3*f)}for(let u=0;u<3;u++){let f=u*2.1,d=t.length/3;for(let[p,x]of[[-.42,o-1.5],[.42,o-1.5],[-.1,o+.45],[.1,o+.45]])t.push(Math.cos(f)*p,x,Math.sin(f)*p),e.push(0,1,0),n.push(p>0?.9:.1,x>o?.98:.3),i.push(1,1,1);r.push(d,d+1,d+2,d+1,d+3,d+2)}let l=new ce;l.setAttribute("position",new Vt(t,3)),l.setAttribute("normal",new Vt(e,3)),l.setAttribute("uv",new Vt(n,2)),l.setAttribute("color",new Vt(i,3)),l.setIndex(r);let h=mo(new te(.05,.24,o,6,1,!0).translate(0,o/2,0),16777215);return[l,h]}function s_(){let s=on(12),t=[],e=new D(0,1,0),n=(i,r,o,a,c)=>{let l=new te(a*.55,a,o,c?3:6,1,!0).translate(0,o/2,0);if(l.applyQuaternion(new Le().setFromUnitVectors(e,r)).translate(i.x,i.y,i.z),t.push(mo(l,c>1?9274755:c?13223104:16777215)),c>2)return;let h=c===0?9:4;for(let u=0;u<h;u++){let f=c===0?.35+.62*(u/h):.3+.7*s(),d=u*2.4+s(),p=.5+s()*.35,x=r.clone().multiplyScalar(1-p*.35).add(new D(Math.cos(d)*p,.15,Math.sin(d)*p)).normalize();n(i.clone().addScaledVector(r,o*f),x,o*(c===0?.36*(1.25-f*.6):.55),a*.42,c+1)}};return n(new D,new D(.03,1,.02).normalize(),9,.15,0),me(t)}function r_(){let s=new Hs(4),t=new Ac(1,2),e=t.attributes.position;for(let n=0;n<e.count;n++){let i=e.getX(n),r=e.getY(n),o=e.getZ(n),a=1+.45*s.fbm(i*1.3+o,r*1.3+4-o,3);e.setXYZ(n,i*a*1.15,r*a*.75,o*a)}return t.computeVertexNormals(),t}function wp(s,t,e,n){let i=(v,y,_,b,w,E,T)=>mo(new ne(v,y,_).translate(b,w,E),T).toNonIndexed(),r=(()=>{let v=new Os([new pt(-3.9,0),new pt(3.9,0),new pt(0,2.9)]);return(y,_,b,w=1)=>{let E=new fr(v,{depth:y,bevelEnabled:!1}).translate(0,0,-y/2).scale(w,w,1).translate(0,_,0);return mo(E,b)}})(),o=me([i(6,5,7,0,.5,0,7227952),i(6.3,2.6,7.3,0,-.8,0,5855582),r(7,3,7227952,.78),r(8.2,3.12,15660026),i(.9,2.4,.9,1.7,5.4,-1.8,5855582),i(1.1,.25,1.1,1.7,6.7,-1.8,15660026),i(1.1,2.1,.1,-1.6,1.55,3.53,3022873),i(6,.25,1.8,0,.45,4.3,5981747)]),a=me([i(1.5,1.1,.06,1.2,1.9,3.53,16777215),i(.06,1.1,1.4,3.03,1.9,1.4,16777215),i(.06,1.1,1.4,3.03,1.9,-1.4,16777215),i(.06,1.1,1.4,-3.03,1.9,0,16777215)]),c=Ne(new le({vertexColors:!0,roughness:.9}),null,"std"),l=n.window=new be({color:16756823}),h=new Ae(o,c,t.cabins.length),u=new Ae(a,l,t.cabins.length),f=new Ht,d=new Le,p=new D(0,1,0);t.cabins.forEach((v,y)=>{f.compose(new D(v.x,v.y+.6,v.z),d.setFromAxisAngle(p,v.rot),new D(v.s,v.s,v.s)),h.setMatrixAt(y,f),u.setMatrixAt(y,f)}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1,s.add(h,u);let x=me([mo(new te(.045,.05,1.5,5).translate(0,.75,0),14172698),mo(new te(.055,.055,.2,5).translate(0,1.25,0),16777215)]),m=[];for(let v of t.roads)for(let y=4;y<v.n-4;y+=9)for(let _ of[-1,1]){let b=v.a[(y+1)*2]-v.a[y*2],w=v.a[(y+1)*2+1]-v.a[y*2+1],E=Math.hypot(b,w),T=v.a[y*2]+w/E*7.4*_,S=v.a[y*2+1]-b/E*7.4*_;t.roadAt(T,S).d<7||m.push([T,v.h[y]-.25,S])}let g=new Ae(x,c,m.length);m.forEach((v,y)=>g.setMatrixAt(y,f.makeTranslation(...v))),g.frustumCulled=!1,g.castShadow=!1,s.add(g)}var mo,Wu,Zc,Ep=Oe(()=>{je();ms();Yn();_r();wi();mo=(s,t)=>{let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new ee(n,3)),s};Wu=s=>{s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",oa(".9, 1., .72",.5,2.2))},Zc=class{constructor(t,e,n,i){this.w=n,this.last=new pt(1e9,0),this.near=110,this.far=800;let r=Ne(new le({map:i.bough,alphaTest:.42,side:ge,vertexColors:!0,roughness:.85}),p=>{Wu(p),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if( ! gl_FrontFacing ) diffuseColor.rgb *= vec3( .3, .36, .32 );`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize( vNormal );`)},"leaf"),o=Ne(new le({map:i.bark.map,normalMap:i.bark.normalMap,roughness:1}),null,"std"),a=Ne(new le({vertexColors:!0,roughness:.8,color:14210256}),Wu,"birch"),c=Ne(new le({color:16777215,roughness:.9,map:i.rock.map,normalMap:i.rock.normalMap,roughnessMap:i.rock.orm,aoMap:i.rock.orm}),p=>{p.vertexShader=`varying float vUp;
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vUp = ( mat3( instanceMatrix ) * objectNormal ).y / length( instanceMatrix[1].xyz );`),p.fragmentShader=`varying float vUp;
`+p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .86, .9, .96 ), smoothstep( .35, .62, vUp + ( diffuseColor.g - .2 ) ) );`)},"stone");this.near0=0;let[l,h]=i_(),u=s_(),f=r_(),d=(p,x,m,g=!0)=>{let v=new Ae(p,x,m);return v.frustumCulled=!1,v.castShadow=g,v.receiveShadow=!0,v.count=0,e.add(v),v};this.meshes=[[d(l,r,1100),d(h,o,1100)],[d(u,a,420)],[d(f,c,500)]],this.meshes[0][1].instanceMatrix=this.meshes[0][0].instanceMatrix,this.caps=[1100,420,500],this.imp=[this.impostor(t,e,[[l,r],[h,o]],12e3),this.impostor(t,e,[[u,a]],2500)];for(let p of n.trees)p.type<3&&(p.c=Math.cos(p.rot)*p.s,p.n=Math.sin(p.rot)*p.s)}impostor(t,e,n,i){let a=new cn(256,384,{type:Xe,generateMipmaps:!0,minFilter:xn,anisotropy:4}),c=new zi,l=new oo(-7.4/2,7.4/2,11.2,0,.1,50);l.position.set(0,1.2,20),l.lookAt(0,0,0),l.top=11.2+.9,l.bottom=-.05+.3,l.updateProjectionMatrix(),c.add(new Uc(16777215,Math.PI));for(let[g,v]of n)c.add(new Jt(g,new Rc({map:v.map,alphaTest:v.alphaTest,side:ge,vertexColors:v.vertexColors,color:v.color})));let h=t.getClearColor(new Pt),u=t.getClearAlpha();t.setClearColor(3885636,0),t.setRenderTarget(a),t.clear(),t.render(c,l),t.setRenderTarget(null),t.setClearColor(h,u);let f=new Nc,d=new Ue(1,1).translate(0,.5,0);f.index=d.index,f.attributes.position=d.attributes.position,f.attributes.uv=d.attributes.uv,f.attributes.normal=d.attributes.normal;let p=new Fi(new Float32Array(i*4),4);p.setUsage(Bc),f.setAttribute("ip",p),f.instanceCount=0;let x=Ne(new le({map:a.texture,alphaTest:.36,roughness:.9}),g=>{Wu(g),g.vertexShader=`attribute vec4 ip; varying float vH;
`+g.vertexShader.replace("#include <beginnormal_vertex>",`vec3 toC = cameraPosition - ip.xyz; toC.y = 0.; toC = normalize( toC ); vec3 rt = vec3( toC.z, 0., - toC.x ); vH = position.y;
 vec3 objectNormal = normalize( rt * position.x * 1.7 + vec3( 0., .55, 0. ) + toC * .6 );`).replace("#include <begin_vertex>",`float flip = fract( ip.x * 7.3 ) > .5 ? 1. : -1.; vec3 transformed = ip.xyz + ( rt * position.x * ${7.4.toFixed(1)} * flip + vec3( 0., position.y * ${(11.2+.65).toFixed(2)} , 0. ) ) * ip.w;`),g.fragmentShader=`varying float vH;
`+g.fragmentShader.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= .45 + .55 * vH; reflectedLight.directDiffuse *= .55 + .45 * vH;")},"imp"),m=new Jt(f,x);return m.frustumCulled=!1,e.add(m),m.userData.max=i,m}update(t,e,n){if(!n&&Math.hypot(t-this.last.x,e-this.last.y)<9)return;this.last.set(t,e);let i=this.w,r=i.BN,o=this.far,a=this.near*this.near,c=260*260,l=o*o,h=[0,0,0],u=[0,0],f=Math.max(0,Math.floor((t+Nt-o)/64)),d=Math.min(r-1,Math.floor((t+Nt+o)/64)),p=Math.max(0,Math.floor((e+Nt-o)/64)),x=Math.min(r-1,Math.floor((e+Nt+o)/64)),m=Math.floor((t+Nt)/64),g=Math.floor((e+Nt)/64),v=Math.ceil(o/64)+1;for(let y=0;y<=v;y++)for(let _=Math.max(p,g-y);_<=Math.min(x,g+y);_++)for(let b=Math.max(f,m-y);b<=Math.min(d,m+y);b++)if(Math.max(Math.abs(b-m),Math.abs(_-g))===y)for(let w of i.buckets[_*r+b]){let E=i.trees[w];if(E.type>2)continue;let T=E.x-t,S=E.z-e,M=T*T+S*S;if((M<a||E.type===2&&M<c)&&h[E.type]<this.caps[E.type]){let A=this.meshes[E.type][0].instanceMatrix.array,L=h[E.type]++*16;A[L]=E.c,A[L+1]=0,A[L+2]=-E.n,A[L+3]=0,A[L+4]=0,A[L+5]=E.s,A[L+6]=0,A[L+7]=0,A[L+8]=E.n,A[L+9]=0,A[L+10]=E.c,A[L+11]=0,A[L+12]=E.x,A[L+13]=E.y,A[L+14]=E.z,A[L+15]=1}else if(E.type<2&&M<l&&(M<l*.3||E.q<.6)){let A=this.imp[E.type];if(u[E.type]>=A.userData.max)continue;let L=A.geometry.attributes.ip.array,U=u[E.type]++*4;L[U]=E.x,L[U+1]=E.y,L[U+2]=E.z,L[U+3]=E.s*(M>l*.3?1.12:1)}}this.meshes.forEach((y,_)=>y.forEach(b=>{b.count=h[_],b.instanceMatrix.needsUpdate=!0})),this.imp.forEach((y,_)=>{y.geometry.instanceCount=u[_];let b=y.geometry.attributes.ip;b.clearUpdateRanges(),b.addUpdateRange(0,u[_]*4),b.needsUpdate=!0})}}});function ui(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;aa.copy(t),aa[n]=0,aa.normalize();let l=.5*o/(o+a),h=1-aa.angleTo(s)/c;return Math.sign(aa[e])===1?h*l:a/(o+a)+l+l*(1-h)}var aa,Jc,Sp=Oe(()=>{je();aa=new D;Jc=class extends ne{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,c=new D,l=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new D,x=.5/i;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),f[g+0]=ui(p,c,"z","y",r,n),f[g+1]=1-ui(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[g+0]=1-ui(p,c,"z","y",r,n),f[g+1]=1-ui(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[g+0]=1-ui(p,c,"x","z",r,t),f[g+1]=ui(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[g+0]=1-ui(p,c,"x","z",r,t),f[g+1]=1-ui(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[g+0]=1-ui(p,c,"x","y",r,t),f[g+1]=1-ui(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[g+0]=ui(p,c,"x","y",r,t),f[g+1]=1-ui(p,c,"y","x",r,e);break}}}});function qu(s,t,e,n){let i=[],r=[],o={};for(let l=0;l<s;l++)for(let h=0;h<t;h++){let u=e(l,h);i.push(u[0],u[1],u[2]),r.push(u[3],u[4])}for(let l=0;l<s-1;l++)for(let h=0;h<t-1;h++){let u=l*t+h,f=n?n(l,h):"paint";f&&(o[f]||(o[f]=[])).push(u,u+1,u+t,u+1,u+t+1,u+t)}let a=new ce;a.setAttribute("position",new Vt(i,3)),a.setAttribute("uv",new Vt(r,2)),a.setIndex(Object.values(o).flat()),a.computeVertexNormals();let c={};for(let l in o){let h=a.clone();h.setIndex(o[l]),c[l]=h.toNonIndexed()}return c}function Tp(s,t){let e=t>1,n={paint:[],accent:[],glass:[],trim:[],head:[],tail:[],chrome:[]},i=s.W/2,r=s.L/2,o=[s.wb/2+s.off,-s.wb/2+s.off],a=s.R+.045,c=Math.sign,l=(P,O)=>n[P].push(O.index?O.toNonIndexed():O),h=Xu(s.deck),u=P=>{let O=Q((Math.abs(P)-(r-.17))/.17);return 1-Math.sqrt(Math.max(0,1-O*O))},f=P=>h(P)-.085*u(P),d=(P,O,B)=>Math.exp(-Math.pow((P-O)/B,2)),p=Xu([[r,.72],[r-.1,.835],[r-.35,.94],[r-.85,.995],[0,.965],[-r+.9,1],[-r+.35,.96],[-r+.1,.885],[-r,.8]]),x=P=>Math.max(...o.map(O=>Math.exp(-Math.pow((P-O)/.46,4)))),m=P=>i*p(P)*(1-.045*(1-x(P))),g=P=>{let O=s.low+.1*pe(r-.5,r,P)+.17*pe(-r+.7,-r,P);for(let B of o){let G=Math.abs(P-B);G<a&&(O=Math.max(O,s.R+Math.sqrt(a*a-G*G)*.985))}return O},v=[[.9,0],[.955,.05],[.975,.2],[.965,.36],[1,.56],[1,.66],[.975,.8],[.93,.9],[.84,.965],[.66,1],[.4,1.02],[.15,1.03],[0,1.032]],y=o[1]+a+.36,_=(P,O)=>{if(!s.scoop)return 0;let B=(P-y)/.33,G=(O-.52-B*.1)/.2;return Q((1-B*B-G*G)*1.7)*(.35+.65*pe(1,-.8,B))},b=(P,O,B)=>{let G=Math.abs(O),ot=1-x(P),gt=1-pe(.72,.86,B),ut=1-.075*ot*d(B,.4,.17)*gt+.013*d(B,.7,.045);for(let Ft of o){let Rt=Math.abs(P-Ft);ut+=.016*d(Rt,a+.02,.05)*(1-pe(.3,.7,B))}return O*m(P)*(G>.8?ut:1)-c(O)*.12*_(P,B)*(G>.85?1:0)},w=(P,O,B)=>{let G=Math.abs(O),ot=g(P),gt=pe(r-.05,r-.5,P)*pe(s.cabin[0]-.1,s.cabin[0]+.25,P),ut=f(P)+s.crest*x(P)*d(G,.82,.2)+gt*(.014*d(G,.46,.05)-.012*d(G,.3,.12));return rt(Math.min(ot,ut-.06),ut,B)},E=[38,100,200][t],T=[12,26,52][t],S=[];for(let P=0;P<=E;P++)S.push(rt(r,-r,P/E));for(let P of o)for(let O=0;O<=T;O++)S.push(P+a*Math.cos(O/T*Math.PI)*1.0001);for(let P=1;P<E/12;P++)for(let O of[1,-1])S.push(O*(r-.17*Math.pow(P/(E/12),2)));S.sort((P,O)=>O-P);let M=[],A=[1,2,5][t];for(let P=0;P<v.length-1;P++){let O=v[Math.max(0,P-1)],B=v[P],G=v[P+1],ot=v[Math.min(v.length-1,P+2)];for(let gt=0;gt<A;gt++){let ut=gt/A,Ft=Rt=>B[Rt]+.5*ut*(G[Rt]-O[Rt]+ut*(2*O[Rt]-5*B[Rt]+4*G[Rt]-ot[Rt]+ut*(3*(B[Rt]-G[Rt])+ot[Rt]-O[Rt])));M.push([Math.max(0,Ft(0)),Ft(1)])}}let L=[...M,[0,1.032],...M.slice().reverse().map(([P,O])=>[-P,O])],U=L.length,F=P=>s.cabin[2]+.1+.5*Math.pow(Math.abs((P-.62)/.5),2.2),H=qu(S.length,U,(P,O)=>{let B=S[P],[G,ot]=L[O],gt=w(B,G,ot);return[b(B,G,ot),gt,B,(B+r)/s.L,Q((gt-.1)/1.1)]},(P,O)=>{let B=(S[P]+S[P+1])/2,G=(L[O][0]+L[O+1][0])/2,ot=(L[O][1]+L[O+1][1])/2;return ot<.09&&B<o[0]-a&&B>o[1]+a?"trim":s.cline&&B<F(w(B,G,ot))||s.stripe&&Math.abs(G)<.16&&Math.abs(G)>.05?"accent":"paint"});for(let P in H)l(P,H[P]);let k=P=>{let O=0;for(;O<v.length-2&&P>v[O+1][1];)O++;let B=v[O],G=v[O+1];return rt(B[0],G[0],Q((P-B[1])/(G[1]-B[1])))},j=P=>{let O=Math.abs(P);for(let B=6;B<v.length-1;B++)if(O>=v[B+1][0])return rt(v[B][1],v[B+1][1],Q((v[B][0]-O)/(v[B][0]-v[B+1][0])));return 1.03},V=(P,O,B,G=.008)=>{let ot=w(O,.97,0),gt=w(O,.97,1),ut=Q((B-ot)/(gt-ot),0,.93);return[P*(Math.abs(b(O,k(ut),ut))+G),B,O]},lt=(P,O,B=.008)=>{let G=j(O);return[b(P,O,G)+c(O)*B*.6*pe(.6,.9,Math.abs(O)),w(P,O,G)+B,P]},tt=(P,O,B,G=.01)=>{let ot=r*P,gt=m(ot),ut=g(ot),Ft=f(ot);return[O*gt*rt(.9,.985,Math.sin(Q(B)*3.1)),rt(ut,Ft,B),ot+P*((s.sedan?.06:.075)*(1-O*O)*Math.sin(Q(B)*Math.PI)+G)]},W=(P,O,B,G)=>l(P,qu(O+1,B+1,(ot,gt)=>[...G(ot/O,gt/B),.5,.95],null).paint),at=(P,O,B,G=!1,ot=O.length*(e?3:2))=>l(P,new lo(new ps(O.map(gt=>new D(...gt)),G),ot,B,e?8:5,G));for(let P of[1,-1])W(P<0&&s.cline?"accent":"paint",e?20:8,e?44:18,(O,B)=>tt(P,B*2-1,O,0));let[Tt,Z,ct,wt]=s.cabin,_t=Xu([[Tt,f(Tt)-.02],[rt(Tt,Z,.5),rt(f(Tt),s.H,.63)],[Z,s.H-.03],[rt(Z,ct,.5),s.H],[ct,s.H-.035],[rt(ct,wt,.5),rt(f(wt),s.H,s.sedan?.58:.62)],[wt,f(wt)-.02]]),kt=[34,76,150][t],Gt=[];for(let P=0;P<=kt;P++)Gt.push(rt(Tt,wt,P/kt));let Dt=[[0,0],[0,.12],[0,.4],[0,.7],[0,.86],[.03,.945],[.08,.98],[.15,.997]],jt=e?[.85,.68,.5,.3,.1,-.1,-.3,-.5,-.68,-.85]:[.75,.5,.2,-.2,-.5,-.75],ht=Dt.length*2+jt.length,xt=rt(f(Tt),f(wt),.5)-.02,N=rt(Z,ct,s.sedan?.62:.95),Ot=P=>{let O=Q((P-xt)/(s.H-xt));return rt(i*.865,i*s.tuck,pe(0,1,O)*.45+.55*O)},vt=qu(Gt.length,ht,(P,O)=>{let B=Gt[P],G=Math.max(_t(B),f(B)-.02),ot=f(B)-.1,gt=(Ft,Rt)=>{let[he,z]=Dt[Ft],it=rt(ot,G,z);return[Rt*(Ot(it)-he),it]},ut;if(O<Dt.length)ut=gt(O,1);else if(O>=Dt.length+jt.length)ut=gt(ht-1-O,-1);else{let Ft=jt[O-Dt.length],Rt=gt(Dt.length-1,1);ut=[Ft*Rt[0],G+.024*(1-Ft*Ft)]}return[ut[0],ut[1],B,.5,.95]},(P,O)=>{let B=(Gt[P]+Gt[P+1])/2,G=O<ht/2?O:ht-2-O,ot=s.cline&&B<ct+.05?"accent":"paint";return G>=7?B>Z+.04&&B<Tt||B<ct-.05&&B>wt+.04?"glass":s.visor?"trim":s.stripe&&Math.abs(jt[Math.min(O-Dt.length,jt.length-1)]||1)<.2?"accent":ot:G<1||G>=4?s.visor&&B>ct-.1?"trim":ot:_t(B)-f(B)<.11?s.visor&&B>0?"trim":ot:Math.abs(B-N)<.045?"trim":B<rt(ct,wt,s.sedan?.44:.32)?ot:"glass"});for(let P in vt)l(P,vt[P]);let St=(P,O,B,G,ot,gt,ut,Ft=0,Rt=0,he=0)=>{let z=e&&Math.min(O,B,G)>.012?new Jc(O,B,G,3,Math.min(O,B,G)*.38):new ne(O,B,G);z.applyMatrix4(new Ht().makeRotationFromEuler(new Je(Ft,Rt,he))).translate(ot,gt,ut),l(P,z)},yt=(P,O,B,G,ot,gt,ut,Ft=0)=>l(P,new qn(1,e?32:12,e?20:8).scale(O,B,G).rotateY(Ft).translate(ot,gt,ut)),qt=(P,O,B,G,ot,gt)=>l(P,new en(O,B,e?10:6,e?40:18).translate(G,ot,gt));for(let P of[-1,1]){let O=[];for(let B=0;B<=12;B++){let G=rt(Tt-.12,rt(ct,wt,.36),B/12),ot=f(G)-.1,gt=rt(ot,Math.max(_t(G),f(G)-.02),.12);O.push([P*(Ot(gt)+.004),gt+.012,G])}at(s.sedan&&s.face!=="wide"?"chrome":"trim",O,.009)}St("trim",s.W*.6,.5,s.L*.84,0,s.low+.29,0),St("trim",s.W*.84,.05,s.wb+s.R,0,s.low+.03,s.off);let At=(P,O,B,G,ot,gt=e?24:10)=>W(P,gt,e?12:5,(ut,Ft)=>tt(O,rt(B(ut)[0],B(ut)[1],Ft),rt(G[0],G[1],ut),ot)),I=(P,O,B,G,ot="chrome",gt=.014)=>{let ut=[];for(let Rt=0;Rt<=14;Rt++)ut.push(tt(P,O(Rt/14)[1],rt(B[0],B[1],Rt/14),gt));for(let Rt=14;Rt>=0;Rt--)ut.push(tt(P,O(Rt/14)[0],rt(B[0],B[1],Rt/14),gt));at(ot,ut,G,!0,e?110:44)},R=(P,O,B,G,ot,gt=.005,ut=.016)=>{for(let Ft=1;Ft<ot;Ft++){let Rt=Ft/ot,he=B(Rt);at(P,[0,.33,.66,1].map(z=>tt(O,rt(he[0],he[1],z),rt(G[0],G[1],Rt),ut)),gt,!1,6)}},$=(P,O,B,G,ot,gt=.006,ut=.016)=>{for(let Ft=1;Ft<ot;Ft++)at(P,[.03,.35,.65,.97].map(Rt=>{let he=B(Rt);return tt(O,rt(he[0],he[1],Ft/ot),rt(G[0],G[1],Rt),ut)}),gt,!1,6)},nt=(P,O,B=.16)=>G=>{let ot=Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,1-Math.min(G,1-G)/B),2)))),gt=(P+O)/2,ut=(O-P)/2*(.72+.28*ot);return[gt-ut,gt+ut]},dt=P=>{P(1),P(-1)},st=(P,O)=>B=>O>0?P(B):[-P(B)[1],-P(B)[0]],Bt=(P,O,B,G,ot={})=>{At("trim",1,P,O,.01),ot.slats?$(ot.slats,1,P,O,G,ot.r):R(ot.bar||"trim",1,P,O,G,ot.r||.004),I(1,P,O,ot.t||.009,B)};if(s.face==="arch")Bt(O=>{let B=(.17+.07*Math.sin(O*2.3))*Math.sqrt(Math.max(.02,1-Math.pow(O,7)));return[-B,B]},[.1,.93],"chrome",10,{slats:"chrome",r:.0035,t:.014}),dt(O=>{let B=st(nt(.34,.88),O);At("trim",1,B,[.1,.5],.01),R("trim",1,B,[.1,.5],6),I(1,B,[.1,.5],.006,"trim")});else if(s.face==="twin")dt(P=>Bt(st(O=>{let B=nt(.025,.225,.2)(O);return[B[0],B[1]]},P),[.3,.93],"chrome",8,{slats:"chrome",r:.005,t:.012})),dt(P=>{let O=st(nt(.5,.92),P);At("trim",1,O,[.1,.45],.01),R("trim",1,O,[.1,.45],5)}),At("trim",1,nt(-.42,.42),[.05,.24],.01);else if(s.face==="slats")Bt(P=>{let O=.36+.12*(1-P);return[-O,O]},[.3,.86],"chrome",15,{slats:"chrome",r:.007,t:.011}),dt(P=>{let O=st(nt(.55,.93),P);At("trim",1,O,[.08,.4],.01),R("trim",1,O,[.08,.4],4)});else if(s.face==="bars")Bt(nt(-.42,.42,.12),[.3,.88],"chrome",8,{bar:"chrome",r:.006,t:.011}),dt(P=>At("trim",1,st(nt(.52,.9),P),[.08,.34],.01));else if(s.face==="oval")Bt(P=>{let O=.44*Math.sqrt(Math.max(.02,1-Math.pow(Math.abs(P*2-1),2.4)));return[-O,O]},[.2,.74],"chrome",9,{bar:"chrome",r:.004,t:.012}),dt(P=>At("trim",1,st(nt(.58,.9),P),[.1,.42],.01));else if(s.face==="wedge")dt(P=>{let O=st(B=>[.2+.16*Math.abs(B-.4),.95-.1*B],P);At("trim",1,O,[.06,.62],.01),R("trim",1,O,[.06,.62],7),I(1,O,[.06,.62],.008,"trim")}),At("trim",1,P=>[-.2+.1*P,.2-.1*P],[.04,.3],.01);else if(s.face==="duct")dt(P=>{let O=st(nt(.48,.93),P);At("trim",1,O,[.08,.42],.01),R("trim",1,O,[.08,.42],5)}),At("trim",1,nt(-.36,.36),[.08,.3],.01);else{let P=B=>{let G=(s.sedan?.6:.52)+.16*(1-B);return[-G,G]},O=s.sedan?[.28,.8]:[.1,s.face==="wide"?.6:.5];Bt(P,O,"trim",s.sedan?9:8,{bar:"trim",r:.006}),s.sedan&&At("trim",1,nt(-.8,.8),[.06,.2],.01)}if(W("trim",e?30:12,2,(P,O)=>{let B=P*2-1,G=r-.02-.32*Math.pow(Math.abs(B),2.6);return[B*i*.93,s.low+.035-O*.02,G+rt(.1,-.2,O)]}),s.scoop)for(let P of[-1,1]){let O=(G,ot,gt)=>{let ut=Math.cos(G)*ot*(1-.18*Math.sin(G)),Ft=Math.sin(G)*ot,Rt=y+ut*.27,he=.52+ut*.1+Ft*.155;return V(P,Rt,rt(w(Rt,.97,0),w(Rt,.97,1),he),gt)};W("trim",e?48:20,e?8:4,(G,ot)=>O(G*6.2832,ot,.004));let B=[];for(let G=0;G<28;G++)B.push(O(G/28*6.2832,1,.003));at(s.cline?"chrome":"trim",B,.006,!0,e?84:30);for(let G=-1;G<=1;G++)at("trim",[-.7,0,.7].map(ot=>{let gt=y+ot*.27*.9;return V(P,gt,rt(w(gt,.97,0),w(gt,.97,1),.52+ot*.09+G*.07),.014)}),.005,!1,6)}for(let P of[-1,1]){let O=(z,it,Y,et,Ct,bt,Qt=e?26:12)=>W(z,Qt,e?6:3,(Se,Ye)=>{let de=rt(it,Y,Se),pn=rt(.5,.9,de),Tn=rt(r-.1,r-.62,de),ji=.085*Math.sqrt(Math.max(.01,Math.sin(Math.PI*(.06+.88*de))));return lt(Tn+rt(et,Ct,Ye)*.05,P*(pn-rt(et,Ct,Ye)*ji),bt)}),B=(z,it,Y)=>{let et=rt(.5,.9,z),Ct=rt(r-.1,r-.62,z),bt=lt(Ct+it*.05,P*(et-it*.085),0);yt("chrome",Y,Y*.7,Y,bt[0],bt[1]-Y*.12,bt[2]+Y*.2),yt("head",Y*.62,Y*.55,Y*.62,bt[0],bt[1]+Y*.16,bt[2]+Y*.42)};if(s.light==="quad"){O("trim",0,.86,-.75,.75,.007);for(let z=0;z<4;z++)O("head",.08+z*.19,.22+z*.19,-.42,.42,.013,4)}else if(s.light==="blade")O("trim",0,1,-.8,.8,.007),O("head",.05,.97,-.66,-.36,.013),B(.3,.28,.034),B(.52,.26,.031);else if(s.light==="y"){O("trim",.02,.8,-.95,.95,.007),O("head",.05,.4,-.13,.13,.013);let z=it=>W("head",10,2,(Y,et)=>{let Ct=rt(.38,.72,Y),bt=it*rt(.05,.75,Y)+(et-.5)*.24,Qt=.085,Se=rt(r-.1,r-.62,Ct);return lt(Se+bt*.05,P*(rt(.5,.9,Ct)-bt*Qt),.013)});z(1),z(-1)}else if(s.light==="round"){let z=lt(r-.42,P*.76,0),it=.125;yt("trim",it*1.06,it*.98,it*1.25,z[0],z[1]-.03,z[2]+.02),qt("chrome",it*.93,.01,z[0],z[1]-.02,z[2]+.115);for(let[Y,et]of[[-1,1],[1,1],[-1,-1],[1,-1]])yt("head",.024,.024,.02,z[0]+Y*.045,z[1]-.012+et*.04,z[2]+.145)}else{let it=(Y,et,Ct,bt,Qt,Se,Ye=e?24:12)=>W(Y,Ye,e?5:3,(de,pn)=>{let Tn=rt(et,Ct,de),ji=rt(bt,Qt,pn);if(Tn<.6)return tt(1,P*rt(.4,1,Tn/.6),.62+ji*.27,Se);let Ir=r-(Tn-.6)/.4*.38,Qi=tt(1,P,.62+ji*.27,0),Ao=Qi[1]+(r-Ir)*.1;return V(P,Ir,Math.min(Ao,w(Ir,.95,.88)),Se+.004)});it("trim",0,1,0,1,.012),it("head",.04,.96,.84,.97,.018);for(let Y of[.55,.76]){let et=tt(1,P*Y,.735,.014);qt("head",.041,.006,et[0],et[1],et[2]+.004),yt("chrome",.03,.03,.018,et[0],et[1],et[2]),yt("head",.019,.019,.016,et[0],et[1],et[2]+.009)}}let G=(z,it,Y,et,Ct,bt,Qt=e?22:10)=>W(z,Qt,3,(Se,Ye)=>{let de=rt(it,Y,Se),pn=rt(et,Ct,Ye);if(de<.75)return tt(-1,P*rt(0,1,de/.75),pn,bt);let Tn=-r+(de-.75)/.25*.26,ji=tt(-1,P,pn,0)[1];return V(P,Tn,ji,bt+.002)});if(G("trim",0,s.tail==="strip"?1:.74,.62,.88,.009),s.tail==="strip")G("tail",0,.97,.745,.785,.016),G("tail",.52,.97,.66,.685,.016);else if(s.tail==="rings")for(let z of[.56,.82]){let it=tt(-1,P*z,.745,.012),Y=.062;qt("tail",Y,.012,...it),yt("tail",Y*.42,Y*.42,.014,it[0],it[1],it[2]-.004),qt("chrome",Y*1.28,.006,...it)}else if(s.tail==="y")for(let z=0;z<3;z++){let it=.42+z*.17;at("tail",[tt(-1,P*it,.86,.018),tt(-1,P*(it+.07),.75,.018),tt(-1,P*it,.64,.018)],.011,!1,10)}else G("tail",.34,.96,.8,.85,.016),G("tail",.34,.38,.66,.82,.016,3),G("tail",.4,.92,.66,.69,.016);let ot=rt(Tt,Z,.5),gt=f(ot)+.15,ut=P*(i+.05);yt(s.cline||s.visor?"trim":"paint",.115,.065,.075,ut,gt,ot),St("chrome",.17,.085,.006,ut,gt,ot-.07),St("trim",.16,.018,.04,P*(i*.93),gt-.06,ot+.01,0,0,P*.35),W("trim",14,3,(z,it)=>{let Y=rt(o[0]-a-.02,o[1]+a+.02,z);return[P*(i*.93+.035*Math.sin(it*1.57)),s.low+.1-it*.075,Y]});let Ft=s.sedan?[.02,-.98]:[ct+.28];for(let z of Ft){let it=w(z,.97,.76),Y=[V(P,z+.09,it,.004),V(P,z,it,.02),V(P,z-.09,it,.004)];at(s.sedan?"chrome":"trim",Y,.0095)}let Rt=s.tail==="rings"||s.sedan?[.46,.6]:s.scoop?[.12]:[.52],he=g(-r)+(s.scoop&&s.tail!=="rings"?.11:.045);for(let z of Rt){let it=s.scoop&&s.tail!=="rings"?.06:.047;l("chrome",new te(it,it,.2,e?28:12,1,!0).rotateX(Math.PI/2).translate(P*i*z,he,-r-.02)),l("trim",new co(it*.95,16).rotateY(Math.PI).translate(P*i*z,he,-r-.06))}if(s.ducts&&!s.scoop){let z=s.sedan?o[0]-a-.12:o[0]-a-.14;W("trim",6,3,(it,Y)=>V(P,z-.13*Y-.05*it,rt(.42,.66,it),.006)),at("chrome",[0,.5,1].map(it=>V(P,z-.05*it,rt(.42,.66,it),.011)),.006,!1,6)}if(s.cline){let z=[];for(let[it,Y]of[[Tt-.02,0],[Z+.3,1],[Z,1],[rt(Z,ct,.5),1],[ct,1],[ct-.32,1]]){let et=Y?_t(it)-.035:f(it)+.01;z.push([P*(Ot(et)+(Y?-.03:.01)),et+(Y?.012:0),it])}for(let it of[.84,.72,.58,.44,.32])z.push(V(P,F(it)+.02,it,.012));z.push(V(P,F(.24)+.05,.24,.012)),at("chrome",z,.017,!1,e?90:34)}}St("chrome",.46,.1,.02,...tt(-1,0,.42,.012)),At("trim",-1,nt(-.8,.8,.3),[-.02,.3],.012);for(let P=-3;P<=3;P++)St("trim",.012,.09,.4,P*.17,g(-r)+.02,-r+.2,.3);if(s.wing>.3){let P=f(-r+.3)+(s.rally?.34:.25),O=-r+.18,B=s.accent?"accent":s.rally?"paint":"trim";W(B,e?24:10,e?12:6,(G,ot)=>{let gt=G*2-1,ut=ot*6.2832,Ft=.017*(.5+.5*Math.cos(ut))+.006;return[gt*s.W*.43,P+Math.sin(ut)*Ft+.03*(1-gt*gt)+Math.cos(ut)*-.022,O+Math.cos(ut)*.15]});for(let G of[-1,1])St("trim",.022,P-f(-r+.3)+.08,.15,G*i*.52,(P+f(-r+.3))/2+.01,O+.05,.16),St(B,.014,.13,.34,G*s.W*.43,P,O)}else s.wing&&W(s.cline?"accent":"paint",e?24:10,4,(P,O)=>{let B=(P*2-1)*.86,G=lt(-r+.02+O*.24,B,.006);return[G[0],G[1]+.055*Math.pow(1-O,1.6),G[2]-.05*Math.pow(1-O,2)]});if(s.louver)for(let P=0;P<7;P++){let O=rt(ct-.25,wt+.22,P/6),B=_t(O);St("trim",i*rt(.95,.8,P/6),.014,.1,0,B+.03,O,.05)}for(let P of[-1,1])for(let O=0;O<4;O++){let B=o[0]-.02-O*.05;at("trim",[.34,.46,.58].map(G=>lt(B-G*.12,P*G,.004)),.007,!1,4)}if(e){for(let P of[-1,1]){let O=rt(Tt,Z,.12);l("trim",new te(.007,.009,i*.78,6).rotateZ(Math.PI/2-.12).translate(P*i*.32-.1,_t(O)+.04,O+.03))}qt("chrome",.036,.007,...lt(r-.05,.001,.012)),qt("chrome",.036,.007,...tt(-1,0,.92,.014)),l("trim",new qn(.05,14,8).scale(.45,.8,1.7).translate(0,s.H+.03,rt(Z,ct,.9)))}if(s.rally){St("trim",.4,.1,.35,0,s.H+.04,Z-.15);for(let P of[-.42,-.14,.14,.42])yt("trim",.12,.12,.08,P,f(r-.1)+.02,r+.05),yt("head",.1,.1,.05,P,f(r-.1)+.02,r+.1)}let It={};for(let P in n)n[P].length&&(It[P]=me(n[P].map(O=>{for(let B of Object.keys(O.attributes))["position","normal","uv"].includes(B)||O.deleteAttribute(B);return O})),It[P].setAttribute("dmg",new ee(new Float32Array(It[P].attributes.position.count),1)));return It.wheel=a_(s,e),It.caliper=o_(s),It}function o_(s){let t=s.R*.73*.72;return new en(t,.036,8,14,1.1).rotateY(Math.PI/2).scale(1.7,1,1).rotateX(-2.6).translate(s.tw*.1,0,0)}function a_(s,t){let e=s.R,n=s.tw,i=[],r=(d,p)=>{d=d.index?d.toNonIndexed():d;let x=d.attributes.position.count,m=new Float32Array(x*3),g=new Pt(p);for(let v=0;v<x;v++)g.toArray(m,v*3);d.setAttribute("color",new ee(m,3)),i.push(d)},o=e*.73,a=(d,p)=>new pt(d,p),c=d=>new Tc(d,t?72:26).rotateZ(-Math.PI/2);r(c([a(o,-n/2),a(e*.9,-n/2-.008),a(e*.985,-n*.4),a(e,-n*.25),a(e,n*.25),a(e*.985,n*.4),a(e*.9,n/2+.008),a(o,n/2)]),723724);let l=s.rally?13081146:s.rim==="mesh"||s.rim==="five"?11844031:s.rim==="y"&&s.sedan?9146776:3882563;if(r(c([a(o*.9,-n*.4),a(o*.93,n*.1),a(o*.97,n*.42),a(o*1.02,n*.5),a(o*1,n*.44)]),l),r(new te(o*.74,o*.74,.03,26).rotateZ(Math.PI/2).translate(n*.05,0,0),5593180),r(new te(o*.2,o*.24,.07,14).rotateZ(-Math.PI/2).translate(n*.36,0,0),l),t){for(let d=0;d<46;d++)for(let p of[-1,0,1])r(new ne(n*.24,.012,e*6.283/46*.72).rotateY(p*.35).translate(p*n*.29,e+.001,0).rotateX((d+(p?.5:0))/46*6.2832),855310);for(let d of[.8,.86])r(new en(e*d,.004,5,60).rotateY(Math.PI/2).translate(n/2+.004,0,0),1381654);for(let d=0;d<24;d++)r(new te(.007,.007,.036,6).rotateZ(Math.PI/2).translate(n*.05,o*(d%2?.6:.48),0).rotateX(d/24*6.2832),789516);for(let d=0;d<5;d++)r(new te(.013,.013,.03,6).rotateZ(Math.PI/2).translate(n*.4,o*.135,0).rotateX(d/5*6.2832),13685976);r(new en(o*1,.009,8,72).rotateY(Math.PI/2).translate(n*.47,0,0),13225426)}let h=(d,p,x,m,g=.97,v=l)=>{let y=[],b=[];for(let E=0;E<=6;E++){let T=E/6,S=o*rt(.17,g,T),M=rt(d,p,T),A=rt(x,m,T)*o*.5,L=n*rt(.27,.45,Math.pow(T,1.7)),U=rt(.05,.022,T);b.push([[L,-A*.72,S,M],[L,A*.72,S,M],[L-U,A,S,M],[L-U,-A,S,M]].map(([F,H,k,j])=>[F,k*Math.cos(j)-H*Math.sin(j),k*Math.sin(j)+H*Math.cos(j)]))}for(let E=0;E<6;E++)for(let T=0;T<4;T++){let S=b[E][T],M=b[E][(T+1)%4],A=b[E+1][T],L=b[E+1][(T+1)%4];y.push(...S,...A,...M,...M,...A,...L)}let w=new ce;w.setAttribute("position",new Vt(y,3)),w.setAttribute("uv",new Vt(new Float32Array(y.length/3*2),2)),w.computeVertexNormals(),r(w,v)},u=6.2832;if(s.rim==="y")for(let d=0;d<7;d++){let p=d/7*u;h(p,p,.16,.12,.55),h(p-.03,p-.2,.1,.085),h(p+.03,p+.2,.1,.085)}else if(s.rim==="mesh")for(let d=0;d<12;d++){let p=d/12*u;h(p,p+.28,.07,.065),h(p,p-.28,.07,.065)}else if(s.rim==="turbine")for(let d=0;d<14;d++){let p=d/14*u;h(p,p+.34,.075,.15)}else for(let d=0;d<5;d++){let p=d/5*u;h(p-.13,p-.115,.13,.14),h(p+.13,p+.115,.13,.14)}let f=0;for(let d=0;d<f;d++){let p=new ne(.035,o*.86,f>8?.028:.062),x=p.attributes.position;for(let m=0;m<x.count;m++){let g=x.getY(m)>0;x.setX(m,x.getX(m)+(g?.03:0)),g||x.setZ(m,x.getZ(m)*1.5)}p.computeVertexNormals(),r(p.translate(n*.36,o*.55,0).rotateX(d/f*6.2832),l)}return me(i)}function c_(s){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1024,256);let n=h=>(h+s.L/2)/s.L*1024,i=h=>256-(h-.1)/1.1*256,r=e.createLinearGradient(0,i(.42),0,i(.1));r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(10,12,16,.6)"),e.fillStyle=r,e.fillRect(0,0,1024,256),e.strokeStyle="rgba(8,8,10,.9)",e.lineWidth=3;let o=(...h)=>{e.beginPath(),h.forEach(([u,f],d)=>d?e.lineTo(n(u),i(f)):e.moveTo(n(u),i(f))),e.stroke()},a=s.cabin[0]-.15,c=s.sedan?-.12:s.cabin[2]-.05;o([a,1],[a-.02,.5],[a-.12,.27],[c,.27],[c,1]),s.sedan&&o([c,.27],[-.85,.27],[-1.08,.6],[-1.15,1]),e.fillStyle="rgba(8,8,10,.85)";for(let h of[s.cabin[0]+.02,s.cabin[3]-.05])e.fillRect(n(h),i(1.2),3,i(.8)-i(1.2));let l=new Cn(t);return l.anisotropy=4,l.colorSpace=Ie,l}function l_(s,t){s.vertexShader=`attribute float dmg; varying float vDmg; varying vec3 vOP;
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
#endif`)}function u_(s,t,e,n,i,r,o,a){let c=Q((o-1.2)*.026,0,.42),l=Q(.38+o*.035,.4,1.05);if(c<=0)return 0;let h=0;for(let u of s.panels){u.userData.own||(u.geometry=u.geometry.clone(),u.userData.own=!0);let f=u.geometry,d=f.attributes.position,p=f.attributes.dmg,x=f.attributes.normal,m=d.array,g=p.array,v=new Set;for(let y=0;y<d.count;y++){let _=y*3,b=m[_]-t,w=(m[_+1]-e)*(a?.45:1),E=m[_+2]-n,T=(b*b+w*w+E*E)/(l*l);if(T>=1)continue;let S=(1-T)*(1-T),M=h_(m[_],m[_+1],m[_+2]),A=c*S*(1+M*.55)*(1-g[y]*.75);m[_]+=i*A+M*c*S*.1,m[_+1]+=M*c*S*.22,m[_+2]+=r*A,g[y]=Math.min(1,g[y]+S*(.12+c*2.6)),h+=g[y],v.add(y/3|0)}for(let y of v){let _=y*9,b=m[_+3]-m[_],w=m[_+4]-m[_+1],E=m[_+5]-m[_+2],T=m[_+6]-m[_],S=m[_+7]-m[_+1],M=m[_+8]-m[_+2],A=w*M-E*S,L=E*T-b*M,U=b*S-w*T,F=Math.hypot(A,L,U)||1;A/=F,L/=F,U/=F;for(let H=0;H<3;H++){let k=y*3+H,j=Math.min(.85,g[k]*1.3),V=x.getX(k)*A+x.getY(k)*L+x.getZ(k)*U<0?-1:1,lt=rt(x.getX(k),A*V,j),tt=rt(x.getY(k),L*V,j),W=rt(x.getZ(k),U*V,j),at=Math.hypot(lt,tt,W)||1;x.setXYZ(k,lt/at,tt/at,W/at)}}v.size&&(d.needsUpdate=p.needsUpdate=x.needsUpdate=!0)}return s.damage=Math.min(1,s.damage+c*.42),c}function Mr(s,t,{player:e=!1,fancy:n=!0,hi:i=!1}={}){let r=s.id+(i?"H":""),o=Kc[r]||(Kc[r]={...Tp(s,i?2:1),map:c_(s)}),a=e?"P":"A",c=(x,m,g)=>Ne(x,f_(m,m==="cw"?g:y=>{g&&g(y),l_(y,m)},e),m+a),l=x=>{x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor *= 1. + .25 * smoothstep( 9., 2., length( vViewPosition ) ) * ( fract( sin( dot( floor( vOP * 420. ), vec3( 12.9, 78.2, 37.7 ) ) ) * 4375.5 ) - .5 );`)},h={paint:c(n?new ta({color:t,map:o.map,metalness:.45,roughness:.42,clearcoat:1,clearcoatRoughness:.04,side:ge}):new le({color:t,map:o.map,metalness:.4,roughness:.25,side:ge}),n?"paintF":"paint",l),accent:c(new ta({color:s.accent||1053204,metalness:.5,roughness:.38,clearcoat:n?1:0,clearcoatRoughness:.05,side:ge}),"accent"),caliper:c(new le({color:s.sedan||s.cline?1724336:14200857,roughness:.35,metalness:.2}),"cw",()=>{}),glass:c(new le({color:461068,metalness:.25,roughness:.03,side:ge}),"cglass"),trim:c(new le({color:789775,roughness:.5,side:ge}),"cs"),chrome:c(new le({color:13159632,roughness:.18,metalness:1,side:ge}),"cglass"),kit:c(new le({vertexColors:!0,metalness:.55,roughness:.48,side:ge}),"cs"),head:c(new le({color:16777215,emissive:14674687,emissiveIntensity:3,roughness:.2,side:ge}),"cs"),tail:c(new le({color:5899528,emissive:16716808,emissiveIntensity:1,roughness:.25,side:ge}),"cs"),wheel:c(new le({vertexColors:!0,metalness:.55,roughness:.4,side:ge}),"cw",x=>{x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>","float lm = smoothstep( .01, .06, vColor.r ); float roughnessFactor = mix( .85, .32, lm );").replace("#include <metalnessmap_fragment>","float metalnessFactor = .8 * lm;")})},u=new Ze;u.rotation.order="YXZ";let f=new Ze,d=[],p=[];u.add(f);for(let x of["paint","accent","glass","trim","chrome","head","tail"]){if(!o[x])continue;let m=new Jt(o[x],h[x]);m.castShadow=x==="paint"||x==="accent"||x==="glass",m.userData.p=x,m.receiveShadow=x==="paint",m.userData.src=o[x],f.add(m),p.push(m)}for(let x of[s.wb/2+s.off,-s.wb/2+s.off])for(let m of[1,-1]){let g=new Ze,v=new Ze,y=new Jt(o.wheel,h.wheel);if(y.castShadow=!0,m<0&&(y.rotation.y=Math.PI),v.add(y),g.add(v),i){let _=new Jt(o.caliper,h.caliper);m<0&&(_.scale.x=-1),g.add(_)}g.position.set(m*(s.W/2-s.tw/2-.02),s.R,x),g.userData={spin:v,front:x>0,base:s.R,s:m,z:x},u.add(g),d.push(g)}return{kitMesh:null,spec:s,root:u,body:f,wheels:d,M:h,panels:p,damage:0,dent(...x){return u_(this,...x)},far(x){if(x===!!this.isFar)return;this.isFar=x;let m=Kc[s.id+"L"]||(Kc[s.id+"L"]=Tp(s,0));for(let g of p)g.userData.own||m[g.userData.p]&&(g.geometry=x?m[g.userData.p]:g.userData.src);for(let g of d)g.userData.spin.children[0].castShadow=!x},repair(){this.damage=0;for(let x of p)x.userData.own&&(x.geometry.dispose(),x.geometry=x.userData.src,x.userData.own=!1)},dispose(){this.repair();for(let x in h)h[x].dispose();u.removeFromParent()}}}var Ve,jc,Gs,Xu,Kc,h_,f_,Ap=Oe(()=>{je();ms();Sp();Yn();wi();Ve=[{id:"kestrel",cls:"Supercars",face:"mouth",rim:"five",scoop:1,louver:1,crest:.05,visor:1,name:"Kestrel RS",kind:"Mid-engine supercar",L:4.5,W:2,H:1.14,wb:2.68,R:.345,tw:.27,off:.02,low:.13,deck:[[2.25,.5],[2.05,.6],[1.5,.7],[.9,.8],[0,.86],[-.9,.95],[-1.7,.95],[-2.1,.92],[-2.25,.84]],cabin:[1.2,.22,-.45,-1.75],tuck:.6,spokes:5,wing:0,ducts:1,light:"blade",tail:"strip",color:14039570,top:92,acc:11.5,grip:1.16,ice:.9,awd:.35,drift:.9},{id:"nordwind",cls:"Supercars",face:"duct",rim:"mesh",crest:.055,name:"Nordwind Turbo",kind:"Rear-engine coupe",L:4.5,W:1.9,H:1.3,wb:2.46,R:.345,tw:.27,off:-.04,low:.15,deck:[[2.25,.56],[2.1,.68],[1.6,.8],[1,.86],[0,.9],[-.9,.95],[-1.6,.94],[-2.1,.84],[-2.25,.72]],cabin:[1.02,.22,-.5,-1.95],tuck:.66,spokes:10,wing:.55,ducts:0,light:"round",tail:"strip",color:15249946,top:86,acc:10.8,grip:1.12,ice:1.05,awd:.45,drift:.8},{id:"corsair",cls:"Grand tourers",face:"oval",rim:"y",crest:.045,name:"Corsair GT",kind:"Front-engine grand tourer",L:4.72,W:1.96,H:1.27,wb:2.75,R:.355,tw:.28,off:.12,low:.14,deck:[[2.36,.58],[2.15,.7],[1.6,.84],[.8,.92],[0,.93],[-1,.95],[-1.7,.98],[-2.2,.97],[-2.36,.88]],cabin:[.55,-.22,-.95,-2.05],tuck:.66,spokes:7,wing:.18,ducts:1,light:"blade",tail:"rings",color:1855400,top:90,acc:10.2,grip:1.06,ice:.85,awd:0,drift:1.15},{id:"meridian",cls:"Sport sedans",face:"bars",rim:"mesh",crest:.02,name:"Meridian S",kind:"Executive sedan",L:4.95,W:1.88,H:1.45,wb:2.95,R:.345,tw:.24,off:.08,low:.17,deck:[[2.47,.66],[2.3,.78],[1.8,.92],[1,1],[0,1],[-1,1.02],[-1.7,1.06],[-2.3,1.05],[-2.47,.94]],cabin:[1.02,.28,-.95,-1.75],tuck:.76,spokes:10,wing:0,ducts:0,light:"angel",tail:"strip",color:2237996,sedan:1,top:74,acc:7.8,grip:.98,ice:1.05,awd:.5,drift:.85},{id:"halden",cls:"Sport sedans",face:"wide",rim:"five",crest:.03,name:"Halden V8",kind:"Muscle sedan",L:4.85,W:1.92,H:1.43,wb:2.85,R:.355,tw:.27,off:.08,low:.15,deck:[[2.42,.7],[2.3,.84],[1.8,.95],[1,1.01],[0,1],[-1,1.02],[-1.7,1.05],[-2.25,1.06],[-2.42,.94]],cabin:[.92,.22,-.88,-1.66],tuck:.76,spokes:5,wing:.13,ducts:1,light:"angel",tail:"rings",color:8196640,sedan:1,top:80,acc:9.2,grip:1,ice:.9,awd:0,drift:1.2},{id:"varg",cls:"Sport sedans",face:"wide",rim:"turbine",crest:.035,name:"Varg Rally",kind:"All-wheel-drive rally sedan",L:4.5,W:1.86,H:1.47,wb:2.6,R:.335,tw:.24,off:.08,low:.2,deck:[[2.25,.7],[2.1,.84],[1.65,.95],[1,1.02],[0,1.02],[-1,1.05],[-1.6,1.09],[-2.1,1.08],[-2.25,.96]],cabin:[1,.3,-.85,-1.55],tuck:.78,spokes:6,wing:.62,ducts:1,light:"angel",tail:"L",color:3112912,sedan:1,rally:1,top:72,acc:9.6,grip:1.04,ice:1.4,awd:.5,drift:.95},{id:"aurelion",cls:"Hypercars",name:"Aurelion W16",kind:"Quad-turbo grand hypercar",L:4.56,W:2.05,H:1.21,wb:2.71,R:.362,tw:.31,off:.03,low:.12,deck:[[2.28,.58],[2.1,.71],[1.6,.82],[.95,.89],[0,.92],[-.9,.99],[-1.55,1.03],[-2.05,.98],[-2.28,.87]],cabin:[1.12,.25,-.5,-1.9],tuck:.62,wing:.12,light:"quad",tail:"strip",color:1857204,accent:658448,face:"arch",rim:"y",scoop:1,louver:1,crest:.05,visor:1,cline:1,top:119,acc:13.6,grip:1.18,ice:1,awd:.48,drift:.8},{id:"njord",cls:"Hypercars",name:"Njord One",kind:"Megawatt hybrid hypercar",L:4.5,W:2.04,H:1.12,wb:2.7,R:.355,tw:.31,off:.02,low:.11,deck:[[2.25,.47],[2.05,.6],[1.55,.73],[.95,.8],[0,.84],[-.9,.93],[-1.6,.95],[-2.05,.92],[-2.25,.82]],cabin:[1.3,.3,-.35,-1.75],tuck:.58,wing:.42,light:"blade",tail:"strip",color:15002093,accent:1119255,face:"mouth",rim:"turbine",scoop:1,louver:1,crest:.065,visor:1,stripe:1,top:122,acc:13.9,grip:1.21,ice:.86,awd:.3,drift:.85},{id:"rossano",cls:"Supercars",name:"Rossano SV",kind:"Twin-turbo V8 berlinetta",L:4.6,W:1.98,H:1.19,wb:2.65,R:.355,tw:.29,off:.02,low:.12,deck:[[2.3,.47],[2.1,.61],[1.6,.75],[.95,.83],[0,.87],[-.9,.97],[-1.6,.99],[-2.1,.95],[-2.3,.85]],cabin:[1.16,.2,-.45,-1.9],tuck:.61,wing:0,light:"blade",tail:"rings",color:12586776,face:"wide",rim:"five",scoop:1,louver:1,crest:.07,top:98,acc:12.3,grip:1.18,ice:.88,awd:.1,drift:1.05},{id:"torrente",cls:"Supercars",name:"Torrente V12",kind:"Mid-engine wedge",L:4.8,W:2.06,H:1.13,wb:2.7,R:.36,tw:.31,off:.04,low:.11,deck:[[2.4,.43],[2.2,.53],[1.6,.69],[1,.8],[0,.87],[-.9,.97],[-1.7,1],[-2.2,.96],[-2.4,.87]],cabin:[1.38,.15,-.4,-2.05],tuck:.58,wing:.2,light:"y",tail:"y",color:9420570,face:"wedge",rim:"turbine",scoop:1,louver:1,crest:.04,visor:1,top:99,acc:12.6,grip:1.17,ice:.95,awd:.42,drift:.9},{id:"valken",cls:"Grand tourers",name:"Valken GT",kind:"Long-bonnet V8 coupe",L:4.6,W:1.98,H:1.27,wb:2.63,R:.355,tw:.29,off:.02,low:.13,deck:[[2.3,.62],[2.15,.75],[1.6,.87],[.8,.94],[0,.95],[-1,.97],[-1.6,1],[-2.1,.96],[-2.3,.86]],cabin:[.42,-.28,-.95,-2.02],tuck:.64,wing:.45,light:"angel",tail:"strip",color:4015437,face:"slats",rim:"y",crest:.055,top:90,acc:11,grip:1.13,ice:.85,awd:0,drift:1.12},{id:"brenner",cls:"Sport sedans",name:"Brenner S6",kind:"Twin-turbo sport sedan",L:4.96,W:1.94,H:1.44,wb:2.96,R:.362,tw:.28,off:.1,low:.14,deck:[[2.48,.7],[2.32,.83],[1.8,.95],[1,1.01],[0,1],[-1,1.03],[-1.7,1.07],[-2.3,1.07],[-2.48,.96]],cabin:[.95,.2,-.95,-1.78],tuck:.75,wing:.1,light:"angel",tail:"L",color:2056110,sedan:1,face:"twin",rim:"y",crest:.04,ducts:1,top:87,acc:10.9,grip:1.09,ice:1.1,awd:.4,drift:1.05}],jc=["Hypercars","Supercars","Grand tourers","Sport sedans"],Gs=[14039570,15249946,1855400,8196640,15330800,2237996,2059082,9213084],Xu=s=>t=>{let e=0;for(;e<s.length-2&&t<s[e+1][0];)e++;let n=s[e],i=s[e+1],r=s[Math.max(0,e-1)],o=s[Math.min(s.length-1,e+2)],a=i[0]-n[0],c=Q((t-n[0])/a),l=(i[1]-r[1])/(i[0]-r[0])*a,h=(o[1]-n[1])/(o[0]-n[0])*a,u=c*c,f=u*c;return(2*f-3*u+1)*n[1]+(f-2*u+c)*l+(-2*f+3*u)*i[1]+(f-u)*h};Kc={};h_=(s,t,e)=>(Math.sin(s*12.9+t*7.3+e*9.1)+Math.sin(s*5.1-t*11.7+e*6.3+1.3)+Math.sin(e*17.3+s*3.7+4.1))/3;f_=(s,t,e)=>n=>{e&&(n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a = 0.;`)),t&&t(n),n.fragmentShader=`uniform samplerCube tDyn; uniform float uDyn;
`+n.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    float dy = uDyn * smoothstep( 55., 18., length( vViewPosition ) ); if( dy > .01 ){ vec3 rw = inverseTransformDirection( reflect( - geometryViewDir, normal ), viewMatrix ); radiance = mix( radiance, textureLod( tDyn, rw, sqrt( material.roughness ) * 5. ).rgb, dy );
    #ifdef USE_CLEARCOAT
      vec3 rc = inverseTransformDirection( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix ); clearcoatRadiance = mix( clearcoatRadiance, textureLod( tDyn, rc, .6 ).rgb, dy );
    #endif
    }`)}});var br,d_,p_,Rp,Cp,m_,ca,Ip,g_,x_,Gi,wr,Pp=Oe(()=>{Yn();br=9.81,d_=[1.08,.72,.36,.5],p_=[0,.35,.1,.9],Rp=.42,Cp=1.75,m_=.52,ca=.07,Ip=br/ca/4,g_=4.6,x_=26,Gi={h:0,surf:0,rd:0},wr=class{constructor(t,e){this.hits=[],this.w=e,this.wh=[0,1,2,3].map(()=>({h:0,c:ca,n:br/4,surf:0,x:0,z:0,off:0,slip:0})),this.setSpec(t),this.reset(0,0,0)}setSpec(t){this.s=t,this.a=t.wb/2,this.b=t.wb/2,this.tr=t.W/2-t.tw/2-.02}reset(t,e,n){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=this.r=this.steer=0,this.y=this.w.ground(t,e,Gi).h,this.surf=Gi.surf,this.rd=Gi.rd,this.speed=this.braking=this.vF=this.vS=this.slip=this.wspin=this.ax=this.ay=this.vp=this.vr=0,this.air=!1,this.bump=0,this.gear=1,this.rpm=.2,this.landed=0,this.wheelRot=0,this.airT=0;let i=Math.sin(n),r=Math.cos(n);this.wh.forEach((a,c)=>{let l=c<2?this.a:-this.b,h=c%2?-this.tr:this.tr;a.h=this.w.ground(t+i*l+r*h,e+r*l-i*h,Gi).h,a.c=ca,a.n=br/4,a.off=0,a.slip=0});let o=this.wh.map(a=>a.h);this.y=(o[0]+o[1]+o[2]+o[3])/4,this.pitch=Math.atan((o[0]+o[1]-o[2]-o[3])/2/this.s.wb),this.roll=Math.atan((o[0]+o[2]-o[1]-o[3])/2/(2*this.tr))}step(t,e){let n=this.s,i=this.wh,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.tr,c=Math.sin(this.pitch),l=Math.sin(this.roll),h=this.vx*r+this.vz*o,u=this.vx*o-this.vz*r,f=Math.hypot(h,u);this.w.ground(this.x,this.z,Gi),this.surf=Gi.surf,this.rd=Gi.rd;let d=0,p=0,x=0,m=0;for(let H=0;H<4;H++){let k=i[H],j=H<2?this.a:-this.b,V=H%2?-a:a;k.x=this.x+r*j+o*V,k.z=this.z+o*j-r*V,this.w.ground(k.x,k.z,Gi),k.h=Gi.h,k.surf=Gi.surf;let lt=this.y+j*c+V*l,tt=ca+k.h-lt,W=Q((tt-k.c)/t,-3,3);k.c=tt,k.off=Q(tt-ca,-.13,.12);let at=0;tt>0&&(at=Ip*tt+g_*W+(tt>.16?(tt-.16)*Ip*5:0),at=Q(at,0,34),m++),k.n=at}for(let[H,k]of[[0,1],[2,3]]){let j=Q((i[H].c-i[k].c)*x_,-4,4);if(i[H].n>0&&i[k].n>0){let V=Q(j,-i[H].n,i[k].n);i[H].n+=V,i[k].n-=V}}for(let H=0;H<4;H++){let k=i[H].n;d+=k,p+=(H<2?this.a:-this.b)*k,x+=(H%2?-a:a)*k}let g=this.air;this.air=m===0,this.airT=this.air?this.airT+t:0,g&&!this.air&&this.vy<-2.6&&(this.landed=Math.min(1,-this.vy/9));let v=f>4?Math.atan2(u,Math.abs(h)):0,y=rt(.62,.1,Math.pow(Q(f/62),.62))*(this.surf===2?1.25:1),_=Q(e.steer*y+Q(v,-.6,.6)*(h>0?.62:0),-.66,.66);if(this.surf===2&&h>1.5){let H=Math.atan2(u+this.r*this.a,Math.max(h,2.5));_=Q(_,H-.24,H+.24)}this.steer+=Q(_-this.steer,-3.4*t,3.4*t);let b=Math.cos(this.steer),w=Math.sin(this.steer),E=0,T=0,S=0;if(this.air){this.slip=0;for(let H of i)H.slip=0;this.vp+=(Q(Math.atan2(this.vy,Math.max(10,f)),-.3,.3)-this.pitch)*1.6*t-this.vp*1.2*t,this.vr+=-this.roll*3*t-this.vr*1.5*t}else{let H=n.acc*Math.min(1,24/Math.max(6,Math.abs(h)))*(1-Math.pow(Q(Math.abs(h)/n.top),3)),k=0,j=0;e.throttle>0&&(h<-.5?j=e.throttle:k=e.throttle*H),e.brake>0&&(h>.6?j=e.brake:h>-11&&(k=-e.brake*5));let V=Q(f/2.5),lt=.92*(1-V)+V*(this.surf===2?Q(.92-Math.abs(this.steer)*.5-this.slip*.35,.62,.92):Q(.92-Math.abs(this.steer)*1.5-this.slip*1.3,.3,.92)),tt=1-Q(Math.abs(this.steer)*1.6,0,.5),W=Math.max(Math.abs(h),2.5),at=1+f*f*6e-5,Tt=Math.atan2(u+this.r*this.a,W)-this.steer*Math.sign(h||1),Z=Math.atan2(u-this.r*this.b,W),ct=0;for(let jt=0;jt<4;jt++){let ht=i[jt],xt=jt<2,N=xt?this.a:-this.b,Ot=jt%2?-a:a,vt=d_[ht.surf]*n.grip*(ht.surf===2?n.ice:1)*Q(1.05-.05*(ht.n/(br/4)),.75,1.03),St=vt*ht.n*at;xt||(ct+=St);let yt=Q(k*(xt?n.awd:1-n.awd)/2,-St*lt,St*lt);j&&(yt=-Math.sign(h)*j*St*(xt?.92:.78)*tt),e.hand&&!xt&&(yt=-Math.sign(h)*Math.min(St*.75,Math.abs(h)*3));let qt=xt?Tt:Z,At=xt?1:e.hand?.42:1.07*(1-.13*(n.drift-.8)*(e.throttle>0?1:0)),I=-Math.sin(1.45*Math.atan(8.5*qt))*St*Math.sqrt(Math.max(.12,1-Math.pow(yt/(St+.01),2)*.8))*At*(.08+.92*V),R=xt?yt*b-I*w:yt,$=xt?I*b+yt*w:I;E+=R,T+=$,S+=(N*$-Ot*R)/Cp,ht.slip=f>2.5?Q((Math.abs(qt)-.13)*2.6)+(e.hand&&!xt&&f>3?.75:0)+(j>.85&&ht.surf===0&&f>6?.45:0):0}this.wspin=rt(this.wspin,Q((Math.abs(k*(1-n.awd))-ct)/4)*Q(1.4-f/14)+(e.hand&&f>4?.3:0),.1),i[2].slip+=this.wspin*.6,i[3].slip+=this.wspin*.6;let wt=E,_t=T,kt=Q((i[0].h+i[1].h-i[2].h-i[3].h)/2/n.wb,-.6,.6),Gt=Q((i[0].h+i[2].h-i[1].h-i[3].h)/2/(2*a),-.6,.6);E-=Math.sign(h)*Math.min(Math.abs(h)*4,.12+p_[this.surf]+h*h*12e-5)+br*kt*.95,T-=br*Gt*.5,this.surf===1&&(E-=h*.055),this.surf===3&&(E-=h*Math.abs(h)*.014+h*.1),h+=E*t,u+=T*t,this.r=(this.r+S*t)*Math.exp(-1.5*t);let Dt=Q(1-(f-1.5)/4);Dt>0&&(this.r=rt(this.r,h*Math.tan(this.steer)/n.wb,Dt*Math.min(1,t*25)),u*=Math.exp(-Dt*14*t)),!e.throttle&&!e.brake&&Math.abs(h)<.4&&(h*=.9,u*=.9,this.r*=.9,Math.abs(h)<.05&&(h=0)),p+=Rp*Q(wt,-11,11),x+=Rp*Q(_t,-11,11),this.ax=rt(this.ax,Q(E,-14,14),.06),this.ay=rt(this.ay,Q(T,-14,14),.06),this.slip=f>3?Math.abs(Z):0,this.braking=j,this.vx=h*r+u*o,this.vz=h*o-u*r}d<5&&this.y-(i[0].h+i[1].h+i[2].h+i[3].h)/4<.4&&(this.vy-=9*t),this.vy+=(d-br)*t,this.y+=this.vy*t,this.air||(this.vp+=p/Cp*t,this.vr+=x/m_*t),this.vp=Q(this.vp,-4,4),this.vr=Q(this.vr,-5,5),this.pitch=Q(this.pitch+this.vp*t,-.7,.7),this.roll=Q(this.roll+this.vr*t,-.7,.7);let M=(i[0].h+i[1].h+i[2].h+i[3].h)/4;this.y<M-.16&&(this.y=M-.16,this.vy<0&&(this.vy=0)),this.vF=h,this.vS=u,this.speed=f,this.yaw+=this.r*t,this.x+=this.vx*t,this.z+=this.vz*t,this.wheelRot+=(h+this.wspin*14)/n.R*t,this.collide(r,o);let A=this.w.arena?0:Math.hypot(this.x,this.z);A>1960&&(this.vx-=this.x/A*(A-1960)*.5*t,this.vz-=this.z/A*(A-1960)*.5*t);let L=Math.abs(h)/n.top*6.4,U=h<-.5?0:Q(Math.floor(L)+1,1,6);this.gear=U;let F=Q(.32+(L-(U-1))*.62+(U===1?-.14:0)+this.wspin*.35,.16,1);this.rpm=rt(this.rpm,e.throttle||f>2?F:.16,Math.min(1,t*9))}collide(t,e){for(let n of[1.45,-1.45])this.w.hit(this.x+t*n,this.z+e*n,.9,(i,r,o,a,c)=>{if(i.b&&this.speed>i.b.need&&this.w.smash){if(this.y>i.y+i.b.k.h)return;let f=this.speed;if(this.w.smash(i,this,r/a,o/a),this.vx*=1-i.b.slow,this.vz*=1-i.b.slow,i.b.k.hard){let d=r/a,p=o/a;this.bump=Math.max(this.bump,i.b.k.hard*Math.min(1,f/26)),this.hits.push([t*n-d*.95,e*n-p*.95,d,p,f*i.b.k.hard*.6,1])}return}if(this.y>i.y+(i.type===2?i.s*.7:6))return;let l=r/a,h=o/a;this.x+=l*(c-a),this.z+=h*(c-a);let u=this.impulse(l,h,n,i.type===8?.12:.28,t,e);u>1.5&&this.hits.push([t*n-l*.95,e*n-h*.95,l,h,u,1])})}impulse(t,e,n,i,r,o,a=0,c=0){let l=(this.vx-a)*t+(this.vz-c)*e;if(l>=0)return 0;this.vx-=t*l*(1+i),this.vz-=e*l*(1+i);let h=1-Math.min(.04,-l*.012);this.vx*=h,this.vz*=h;let u=t*o-e*r;return this.r=Q(this.r+u*n*-l*.09,-3,3),this.vp+=(t*r+e*o)*-l*.05*-1,this.vr+=u*l*.05,this.bump=Math.max(this.bump,Math.min(1,-l/16)),-l}}});var Qc,Ws,tl,Yu=Oe(()=>{je();wi();Qc=class{constructor(t,e){let n=new Float32Array(e*3),i=new Float32Array(e);for(let o=0;o<e*3;o++)n[o]=Math.random();for(let o=0;o<e;o++)i[o]=Math.random();let r=new ce;r.setAttribute("position",new ee(n,3)),r.setAttribute("s",new ee(i,1)),this.m=new Ke({transparent:!0,depthWrite:!1,uniforms:{uTime:In.uTime,c:{value:new D},col:In.uSnowLit,h:{value:500},vel:{value:new D}},vertexShader:`uniform float uTime, h; uniform vec3 c, vel; attribute float s; varying float a;
        void main(){ vec3 B = vec3( 46., 26., 46. ); vec3 w = position * B + vec3( 1.6, -2.4 - s * 1.6, .9 ) * uTime + vec3( sin( uTime * .9 + s * 40. ), 0., cos( uTime * .7 + s * 60. ) ) * .5;
          vec3 q = mod( w - c + B * .5, B ) - B * .5 + c; vec4 m = viewMatrix * vec4( q, 1. ); gl_Position = projectionMatrix * m;
          float d = - m.z; a = smoothstep( 23., 12., d ) * smoothstep( .8, 2.5, d ) * .75; gl_PointSize = clamp( h * ( .018 + s * .03 ) / d, 1., 14. ); }`,fragmentShader:"uniform vec3 col; varying float a; void main(){ float r = length( gl_PointCoord - .5 ); gl_FragColor = vec4( col, a * smoothstep( .5, .12, r ) ); }"}),this.o=new Zo(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=60,t.add(this.o)}},Ws=class{constructor(t,e,n=420){this.max=n,this.i=0,this.p=new Float32Array(n*3),this.d=new Float32Array(n*3),this.v=new Float32Array(n*3),this.life=new Float32Array(n),this.ttl=new Float32Array(n).fill(1),this.sz=new Float32Array(n),this.al=new Float32Array(n);let i=new ce;i.setAttribute("position",new ee(this.p,3)),i.setAttribute("d",new ee(this.d,3)),this.m=new Ke({transparent:!0,depthWrite:!1,uniforms:{t:{value:e},col:In.uSnowLit,h:{value:500}},vertexShader:"attribute vec3 d; uniform float h; varying float a, r; void main(){ vec4 m = viewMatrix * vec4( position, 1. ); gl_Position = projectionMatrix * m; a = d.y * smoothstep( .6, 2.5, - m.z ); r = d.z; gl_PointSize = d.y <= 0. ? 0. : min( h * d.x / max( - m.z, .5 ), 260. ); }",fragmentShader:"uniform sampler2D t; uniform vec3 col; varying float a, r; void main(){ vec2 p = gl_PointCoord - .5; float c = cos( r ), s = sin( r ); float k = texture2D( t, vec2( c*p.x - s*p.y, s*p.x + c*p.y ) + .5 ).a; gl_FragColor = vec4( col, k * a ); }"}),this.o=new Zo(i,this.m),this.o.frustumCulled=!1,this.o.renderOrder=61,t.add(this.o)}emit(t,e,n,i,r,o,a,c,l){let h=this.i=(this.i+1)%this.max,u=h*3;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.v[u]=i,this.v[u+1]=r,this.v[u+2]=o,this.life[h]=this.ttl[h]=l,this.sz[h]=a,this.al[h]=c,this.d[u+2]=Math.random()*6.28}update(t){let e=Math.exp(-1.6*t);for(let n=0;n<this.max;n++){let i=n*3;if(this.life[n]<=0){this.d[i+1]=0;continue}this.life[n]-=t;let r=1-this.life[n]/this.ttl[n];this.v[i]*=e,this.v[i+2]*=e,this.v[i+1]-=(this.g??3.2)*t,this.p[i]+=this.v[i]*t,this.p[i+1]+=this.v[i+1]*t,this.p[i+2]+=this.v[i+2]*t,this.d[i]=this.sz[n]*(.4+r*1.9),this.d[i+1]=this.al[n]*(1-r)*Math.min(1,r*12)}this.o.geometry.attributes.position.needsUpdate=this.o.geometry.attributes.d.needsUpdate=!0}},tl=class{constructor(t,e=2600){this.n=e,this.i=0,this.last=[];let n=new ce,i=[];for(let o=0;o<e;o++){let a=o*4;i.push(a,a+2,a+1,a+1,a+2,a+3)}let r=o=>{let a=new ee(new Float32Array(e*4*o),o);return a.setUsage(Bc),a};this.p=r(3),this.d=r(4),n.setAttribute("position",this.p),n.setAttribute("d",this.d),n.setIndex(new ee(new Uint32Array(i),1)),this.o=new Jt(n,new Ke({transparent:!0,depthWrite:!1,side:ge,blending:zs,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec4 d; varying vec4 v; varying float z; void main(){ v = d; vec4 m = viewMatrix * vec4( position, 1. ); z = - m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 v; varying float z; // v: across -1..1, distance along, darkness, surface
        float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.99, 78.23 ) ) ) * 43758.55 ); }
        float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
        void main(){ float a = abs( v.x ), edge = smoothstep( 1., .72, a ), k; vec3 t;
          if( v.w < .5 ){ float rib = .55 + .45 * smoothstep( .15, .45, abs( fract( v.x * 2.5 ) - .5 ) * 2. ); k = edge * rib * ( .55 + .6 * n( vec2( v.x * 9., v.y * 2.2 ) ) ) * ( .7 + .3 * n( vec2( v.x * 30., v.y * 14. ) ) ); t = vec3( 1., .98, .95 ); }
          else if( v.w < 1.5 ){ float tr = .75 + .25 * step( .5, fract( v.y * 7. + a * 1.4 ) ); k = edge * tr * ( .8 + .3 * n( vec2( v.x * 5., v.y * 3. ) ) ) + .35 * smoothstep( .7, .85, a ) * smoothstep( 1., .9, a ); t = vec3( 1., .86, .66 ); }
          else { k = edge * smoothstep( .35, .8, n( vec2( v.x * 16., v.y * .8 ) ) ); t = vec3( .9, .75, .6 ); }
          k *= v.z * smoothstep( 170., 60., z ); gl_FragColor = vec4( 1. - clamp( k, 0., .93 ) * t, 1. ); }`})),this.o.frustumCulled=!1,this.o.renderOrder=55,t.add(this.o)}add(t,e,n,i,r,o,a,c,l=1,h=.13){let u=this.last[t];if(!c){this.last[t]=null;return}if(u&&Math.hypot(e-u.x,i-u.z)<.4)return;let f={x:e,y:n+.03,z:i,lx:r*h,lz:o*h,dark:a,s:(u?u.s:0)+(u?Math.hypot(e-u.x,i-u.z):0),surf:l};if(u&&Math.hypot(e-u.x,i-u.z)<6){let d=this.i*4,p=this.p,x=this.d;this.i=(this.i+1)%this.n,p.setXYZ(d,u.x-u.lx,u.y,u.z-u.lz),p.setXYZ(d+1,u.x+u.lx,u.y,u.z+u.lz),p.setXYZ(d+2,e-f.lx,f.y,i-f.lz),p.setXYZ(d+3,e+f.lx,f.y,i+f.lz),x.setXYZW(d,-1,u.s,u.dark,l),x.setXYZW(d+1,1,u.s,u.dark,l),x.setXYZW(d+2,-1,f.s,a,l),x.setXYZW(d+3,1,f.s,a,l),p.addUpdateRange(d*3,12),x.addUpdateRange(d*4,16),p.needsUpdate=x.needsUpdate=!0}this.last[t]=f}clear(){this.last=[]}}});var v_,go,ie,el,Lp=Oe(()=>{je();v_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }",go=(s,t,e={})=>new Ke({vertexShader:v_,fragmentShader:s,uniforms:t,defines:e,depthTest:!1,depthWrite:!1,blending:Li}),ie=s=>({value:s}),el=class{constructor(t,e){this.r=t,this.on={ao:1,vol:1,blur:1,bloom:1,grade:1},this.scene=new zi,this.cam=new Ni,this.quad=new Jt(new Ue(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.prev=new Ht,this.vp=new Ht,this.first=!0,this.fx=go(`#include <packing>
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
      }`,{tD:ie(null),tS:ie(null),iVP:ie(new Ht),sM:ie(new Ht),cam:ie(new D),sunD:ie(new D),lp:ie(new D),ld:ie(new D),P:ie(new Te),px:ie(new pt),time:ie(0),uAO:ie(1),uVol:ie(1),lampI:ie(0),hasS:ie(0)},{AO_N:e.ao,VOL_N:e.vol}),this.blur=go(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec4 c = texture2D( t, vUv ); vec3 s = c.rgb; float w = 1.;
      for( int y = -2; y <= 1; y ++ ) for( int x = -2; x <= 1; x ++ ){ vec4 k = texture2D( t, vUv + ( vec2( float( x ), float( y ) ) + .5 ) * px * 1.5 ); float g = max( 0., 1. - abs( k.a - c.a ) / ( c.a * .06 + .12 ) ); s += k.rgb * g; w += g; }
      gl_FragColor = vec4( s / w, c.a ); }`,{t:ie(null),px:ie(new pt)}),this.down=go(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3( 0. ); for( int i = 0; i < 4; i ++ ){ vec2 o = vec2( i == 0 || i == 2 ? -1. : 1., i < 2 ? -1. : 1. ); c += min( texture2D( t, vUv + o * px ).rgb, vec3( 24. ) ); } c *= .25;
      float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * ( th > 0. ? smoothstep( th, th * 2.4, l ) : 1. ), 1. ); }`,{t:ie(null),px:ie(new pt),th:ie(0)}),this.up=go("varying vec2 vUv; uniform sampler2D t, t2; uniform vec2 px; void main(){ vec3 c = texture2D( t2, vUv ).rgb, s = vec3( 0. ); for( int y = -1; y <= 1; y ++ ) for( int x = -1; x <= 1; x ++ ) s += texture2D( t, vUv + vec2( float( x ), float( y ) ) * px ).rgb; gl_FragColor = vec4( c * .55 + s / 9. * .75, 1. ); }",{t:ie(null),t2:ie(null),px:ie(new pt)}),this.comp=go(`varying vec2 vUv; uniform sampler2D tC, tF, tB, tD; uniform mat4 iVP, pVP; uniform vec3 sunC, lift, gam, gain; uniform float ex, sat, con, uBlur, uGrade, vol, str, bl, hurt; uniform vec2 res;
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
      }`,{tC:ie(null),tF:ie(null),tB:ie(null),tD:ie(null),iVP:ie(new Ht),pVP:ie(new Ht),sunC:ie(new D),lift:ie(new D),gam:ie(new D(1,1,1)),gain:ie(new D(1,1,1)),ex:ie(1),sat:ie(1),con:ie(1),uBlur:ie(1),uGrade:ie(1),vol:ie(1),str:ie(1),bl:ie(.09),hurt:ie(0),res:ie(new pt)},{MB_N:e.mb}),this.aa=go(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; float L( vec3 c ){ return dot( c, vec3( .299, .587, .114 ) ); }
      void main(){ vec3 m = texture2D( t, vUv ).rgb; vec3 a = texture2D( t, vUv + vec2( -.5, -.5 ) * px ).rgb, b = texture2D( t, vUv + vec2( .5, -.5 ) * px ).rgb, c = texture2D( t, vUv + vec2( -.5, .5 ) * px ).rgb, d = texture2D( t, vUv + vec2( .5, .5 ) * px ).rgb;
        float lm = L( m ), la = L( a ), lb = L( b ), lc = L( c ), ld = L( d ), lo = min( lm, min( min( la, lb ), min( lc, ld ) ) ), hi = max( lm, max( max( la, lb ), max( lc, ld ) ) );
        vec2 g = vec2( - ( ( la + lb ) - ( lc + ld ) ), ( la + lc ) - ( lb + ld ) ); float r = max( ( la + lb + lc + ld ) * .03, .008 ); g = clamp( g / ( min( abs( g.x ), abs( g.y ) ) + r ), -7., 7. ) * px;
        vec3 A = .5 * ( texture2D( t, vUv - g / 6. ).rgb + texture2D( t, vUv + g / 6. ).rgb ), B = A * .5 + .25 * ( texture2D( t, vUv - g * .5 ).rgb + texture2D( t, vUv + g * .5 ).rgb ); float lB = L( B );
        vec3 o = lB < lo || lB > hi ? A : B; if( hi - lo < .04 ) o = m + ( m - ( a + b + c + d ) * .25 ) * .5; gl_FragColor = vec4( o, 1. ); }`,{t:ie(null),px:ie(new pt)})}resize(t,e,n){t=Math.max(16,t|0),e=Math.max(16,e|0),this.w=t,this.h=e;for(let o of["main","f1","f2","ldr","b0","b1","b2","b3","u2","u1","u0"])this[o]&&this[o].dispose();let i=(o,a,c={})=>new cn(Math.max(2,o|0),Math.max(2,a|0),{type:Xe,depthBuffer:!1,...c}),r=new ao(t,e,us);this.main=i(t,e,{depthBuffer:!0,depthTexture:r,samples:n}),this.f1=i(t/2,e/2),this.f2=i(t/2,e/2),this.ldr=i(t,e,{type:yi}),this.b0=i(t/4,e/4),this.b1=i(t/8,e/8),this.b2=i(t/16,e/16),this.b3=i(t/32,e/32),this.u2=i(t/16,e/16),this.u1=i(t/8,e/8),this.u0=i(t/4,e/4),this.first=!0}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n,i){let r=this.fx.uniforms,o=this.comp.uniforms,a=this.on,c=t.projectionMatrix.elements;this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.first&&(this.prev.copy(this.vp),this.first=!1),r.iVP.value.copy(this.vp).invert(),r.tD.value=this.main.depthTexture,r.cam.value.copy(t.position),r.sunD.value.copy(i.sunD),r.P.value.set(t.near,t.far,1/c[0],1/c[5]),r.px.value.set(2/this.w,2/this.h),r.time.value=i.time,r.uAO.value=a.ao,r.uVol.value=a.vol;let l=e.shadow.map;if(r.hasS.value=l&&e.castShadow?1:0,l&&(r.tS.value=l.texture),r.sM.value.copy(e.shadow.matrix),r.lampI.value=i.lampI,r.lp.value.copy(i.lp),r.ld.value.copy(i.ld),this.pass(this.fx,this.f1),this.blur.uniforms.t.value=this.f1.texture,this.blur.uniforms.px.value.set(2/this.w,2/this.h),this.pass(this.blur,this.f2),a.bloom){let h=(f,d,p,x)=>{let m=this.down.uniforms;m.t.value=f.texture,m.px.value.set(1/f.width,1/f.height),m.th.value=x,this.pass(this.down,d)};h(this.main,this.b0,0,1.1/n.exp),h(this.b0,this.b1),h(this.b1,this.b2),h(this.b2,this.b3);let u=(f,d,p)=>{let x=this.up.uniforms;x.t.value=f.texture,x.t2.value=d.texture,x.px.value.set(1/f.width,1/f.height),this.pass(this.up,p)};u(this.b3,this.b2,this.u2),u(this.u2,this.b1,this.u1),u(this.u1,this.b0,this.u0)}o.tC.value=this.main.texture,o.tF.value=this.f2.texture,o.tB.value=this.u0.texture,o.tD.value=this.main.depthTexture,o.iVP.value.copy(r.iVP.value),o.pVP.value.copy(this.prev),o.sunC.value.fromArray(n.sun).multiplyScalar(n.sunI),o.vol.value=a.vol?n.vol:0,o.ex.value=n.exp,o.lift.value.fromArray(n.grade.lift),o.gam.value.fromArray(n.grade.gamma),o.gain.value.fromArray(n.grade.gain),o.sat.value=n.grade.sat,o.con.value=n.grade.con,o.uBlur.value=a.blur,o.uGrade.value=a.grade,o.bl.value=a.bloom?.16:0,o.str.value=Math.min(1.6,.017/Math.max(i.dt,.006)),o.hurt.value=i.speed*.5,this.pass(this.comp,this.ldr),this.aa.uniforms.t.value=this.ldr.texture,this.aa.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.aa,null),this.prev.copy(this.vp)}}});var nl,Dp=Oe(()=>{je();ms();_r();wi();Yn();nl=class{constructor(t,e,n,i){this.night={value:0},this.tick=0,this.lit=[];let r=new Ht,o=new Le,a=new D,c=new D,l=e.boxes,h=new ne(1,1,1).translate(0,.5,0),u=new Float32Array(l.length*3),f=new Float32Array(l.length),d=this.night,p=Ne(new le({color:16777215}),y=>{y.uniforms.uNight=d,y.vertexShader=`attribute vec3 iS; attribute float iK; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vL = position * iS; vNl = normal; vK = iK; vSz = iS; vWp = ( modelMatrix * instanceMatrix * vec4( position, 1. ) ).xyz;`),y.fragmentShader=`uniform float uNight; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz; float gR, gM; vec3 gE, gN;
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
`+y.fragmentShader.replace("#include <map_fragment>",`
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
          }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor = gM;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += gE;")},"facade"),x=this.buildings=new Ae(h,p,l.length);l.forEach((y,_)=>{a.set(y.x1-y.x0,y.h,y.z1-y.z0),c.set((y.x0+y.x1)/2,y.y,(y.z0+y.z1)/2),x.setMatrixAt(_,r.compose(c,o,a)),a.toArray(u,_*3),f[_]=y.seed}),h.setAttribute("iS",new Fi(u,3)),h.setAttribute("iK",new Fi(f,1)),x.castShadow=x.receiveShadow=!0,x.computeBoundingSphere(),t.add(x);let m=[],g=new Pt;for(let y of l){if(!y.solid||y.h<7)continue;let _=y.x1-y.x0,b=y.z1-y.z0,w=(y.x0+y.x1)/2,E=(y.z0+y.z1)/2,T=y.seed*7.13%1,S=T<.25||T>.72&&T<.88,M=T>.5&&T<.72,A=S?10195588:M?2896440:10591380,L=y.y+y.h,U=M?.12:.42;m.push([w,y.y+4.02,E,_+.5,.26,b+.5,A],[w,L-.78,E,_+U*2,.5,b+U*2,A],[w,L-.3,E,_+U,.2,b+U,A]);for(let F of[-1,1])m.push([w,L,E+F*(b/2-.12),_,.75,.24,A],[w+F*(_/2-.12),L,E,.24,.75,b,A],[w,L+.75,E+F*(b/2-.12),_+.1,.1,.36,15134196],[w+F*(_/2-.12),L+.75,E,.36,.1,b+.1,15134196]);if(S)for(let F of[-1,1])for(let H of[-1,1])m.push([w+F*(_/2-.2),y.y+4.2,E+H*(b/2-.2),.6,y.h-5,.6,A]);m.push([y.x0+3.4,L,y.z0+3,2.6,2.5,3.2,A],[y.x0+3.4,L+2.5,y.z0+3,2.9,.16,3.5,15134196])}let v=new Ae(new ne(1,1,1).translate(0,.5,0),Ne(new le({color:16777215,roughness:.85}),null,"std"),m.length);m.forEach((y,_)=>{v.setMatrixAt(_,r.compose(c.set(y[0],y[1],y[2]),o,a.set(y[3],y[4],y[5]))),v.setColorAt(_,g.set(y[6]))}),v.castShadow=v.receiveShadow=!0,v.computeBoundingSphere(),t.add(v),this.ground(t,i||n),this.lamps(t,e,n),this.wheel(t),this.ramps(t,e),this.tunnel(t,e)}ground(t,e){let i=zt.pitch,r=document.createElement("canvas");r.width=r.height=1024;let o=r.getContext("2d"),a=on(8),c=1024/i,l=zt.street*c,h=3*c;o.fillStyle="#c3cad2",o.fillRect(0,0,1024,1024);for(let b=0;b<900;b++)o.fillStyle=`rgba(${150+a()*90},${158+a()*88},${168+a()*84},.25)`,o.beginPath(),o.ellipse(a()*1024,a()*1024,4+a()*26,4+a()*18,a()*3,0,7),o.fill();let u=(b,w)=>{o.fillStyle=w,o.fillRect(0,0,b,1024),o.fillRect(1024-b,0,b,1024),o.fillRect(0,0,1024,b),o.fillRect(0,1024-b,1024,b)};u(l+h,"#7f858b"),o.strokeStyle="rgba(60,64,70,.5)",o.lineWidth=1;for(let b=0;b<1024;b+=c*1.5)o.beginPath(),o.moveTo(b,0),o.lineTo(b,l+h),o.moveTo(b,1024),o.lineTo(b,1024-l-h),o.moveTo(0,b),o.lineTo(l+h,b),o.moveTo(1024,b),o.lineTo(1024-l-h,b),o.stroke();u(l+4,"#d9dfe6"),u(l-3,"#34373c");for(let b=0;b<5200;b++){let w=a()*1024,E=a()*(l-4),T=a()<.5?E:1024-E,S=a();o.fillStyle=`rgba(${S>.8?"200,210,220":"20,22,26"},${.05+a()*.12})`;let M=1+a()*9;a()<.5?o.fillRect(w,T,M*3,M*.7):o.fillRect(T,w,M*.7,M*3)}o.fillStyle="#d8d4c4";for(let b=l*1.9;b<1024-l*1.9;b+=c*6)for(let w of[0,1022])o.fillRect(b,w,c*3,2),o.fillRect(w,b,2,c*3);for(let b=-l+c;b<l-c;b+=c*1.3)for(let w of[l+6,1024-l-6-c*2.6]){let E=(b+1024)%1024;o.fillRect(E,w,c*.65,c*2.6),o.fillRect(w,E,c*2.6,c*.65)}let f=new Cn(r);f.wrapS=f.wrapT=Rn,f.anisotropy=8,f.colorSpace=Ie;let d=e.asphalt||e.road,p=d.normalMap.clone();p.wrapS=p.wrapT=Rn,p.repeat.set(18,18),p.needsUpdate=!0;let x=zt.x1-zt.x0,m=zt.z1-zt.z0,g=new Ue(x,m,12,10).rotateX(-Math.PI/2).translate((zt.x0+zt.x1)/2,zt.h,(zt.z0+zt.z1)/2),v=g.attributes.uv,y=g.attributes.position;for(let b=0;b<v.count;b++)v.setXY(b,(y.getX(b)-zt.gx)/i,(y.getZ(b)-zt.gz)/i);let _=new Jt(g,Ne(new le({map:f,normalMap:p,roughness:.72,normalScale:new pt(.7,.7)}),null,"std"));_.receiveShadow=!0,t.add(_)}lamps(t,e,n){let i=me([new te(.07,.11,7,6).translate(0,3.5,0),new ne(.09,.09,2.2).translate(0,7,1),new ne(.34,.1,.8).translate(0,7,2.1)].map(p=>p.toNonIndexed())),r=e.lamps,o=r.length,a=new Ht,c=new D,l=new Ae(i,Ne(new le({color:2303788,roughness:.5,metalness:.5}),null,"std"),o),h=new be({color:16777215}),u=new Ae(new ne(.28,.05,.7).translate(0,6.93,2.1),h,o),f=new be({map:n.puff,color:16753229,transparent:!0,blending:Ns,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),d=new Ae(new Ue(17,17).rotateX(-Math.PI/2).translate(0,.05,2.6),f,o);r.forEach((p,x)=>{a.makeRotationY(p.rot).setPosition(c.set(p.x,zt.h,p.z)),l.setMatrixAt(x,a),u.setMatrixAt(x,a),d.setMatrixAt(x,a)}),l.castShadow=!0;for(let p of[l,u,d])p.computeBoundingSphere(),t.add(p);this.pools=d,this.poles=l,this.heads=u,this.lit.push([h,[7,4,1.7],[.7,.7,.68]]),this.poolMat=f,d.renderOrder=53}wheel(t){let n=this.fw=new Ze,i=Ne(new le({color:15265007,roughness:.4,metalness:.3}),null,"std"),r=[],o=21;for(let p of[-1.3,1.3]){r.push(new en(17,.16,6,56).translate(0,0,p),new en(17*.62,.1,5,40).translate(0,0,p));for(let x=0;x<16;x++)r.push(new ne(.1,17,.1).translate(0,17/2,p).rotateZ(x/16*Math.PI*2))}let a=new Jt(me(r.map(p=>p.toNonIndexed())),i);a.castShadow=!0,n.add(a);let c=new be({color:16777215}),l=new Ae(new qn(.2,6,5),c,64),h=new Ht,u=new Pt;for(let p=0;p<64;p++){let x=p/64*Math.PI*2;l.setMatrixAt(p,h.makeTranslation(Math.cos(x)*17,Math.sin(x)*17,p%2?1.5:-1.5)),l.setColorAt(p,u.setHSL(p%8/8,1,.5))}n.add(l),this.lit.push([c,[6,6,6],[1,1,1]]),n.position.set(zt.park.x,zt.h+o,zt.park.z),t.add(n),this.cabins=new Ae(new te(1.1,.9,1.9,8),Ne(new le({color:16777215,roughness:.35}),null,"std"),16);for(let p=0;p<16;p++)this.cabins.setColorAt(p,u.setHex([14039570,15249946,1855400,2059082][p%4]));this.cabins.castShadow=!0,this.cabins.frustumCulled=!1,t.add(this.cabins),this.R=17;let f=[];for(let p of[-2.2,2.2])for(let x of[-1,1])f.push(new te(.28,.36,o*1.07,8).translate(0,-o*.535,0).rotateZ(x*.36).translate(0,0,p));f.push(new te(.6,.6,5.4,12).rotateX(Math.PI/2));let d=new Jt(me(f.map(p=>p.toNonIndexed())),i);d.position.copy(n.position),d.castShadow=!0,t.add(d)}ramps(t,e){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");i.fillStyle="#eef2f6",i.fillRect(0,0,256,256),i.fillStyle="#ff5a1f";for(let a=-1;a<4;a++){let c=a*86;i.beginPath(),i.moveTo(0,c+70),i.lineTo(128,c),i.lineTo(256,c+70),i.lineTo(256,c+110),i.lineTo(128,c+40),i.lineTo(0,c+110),i.fill()}let r=new Cn(n);r.colorSpace=Ie;let o=Ne(new le({map:r,roughness:.6,side:ge}),null,"std");for(let a of e.ramps){let c=a.w/2,l=a.L/2,h=a.h,u=[-c,0,-l,c,0,-l,-c,h,l,c,h,l,-c,-1,l,c,-1,l,-c,-1,-l,c,-1,-l],f=[],d=[];((...g)=>g.forEach(([v,y,_])=>{f.push(u[v*3],u[v*3+1],u[v*3+2]),d.push(y,_)}))([0,0,0],[2,0,1],[1,1,0],[1,1,0],[2,0,1],[3,1,1],[2,0,.1],[4,0,0],[3,1,.1],[3,1,.1],[4,0,0],[5,1,0],[0,0,0],[6,0,0],[2,0,.1],[2,0,.1],[6,0,0],[4,0,0],[1,0,0],[3,0,.1],[7,0,0],[7,0,0],[3,0,.1],[5,0,0]);let x=new ce;x.setAttribute("position",new Vt(f,3)),x.setAttribute("uv",new Vt(d,2)),x.computeVertexNormals();let m=new Jt(x,o);m.position.set(a.x,a.y,a.z),m.rotation.y=a.yaw,m.castShadow=m.receiveShadow=!0,t.add(m)}}tunnel(t,e){let n=e.tunnel,i=e.roads[0],r=[],o=[],a=[],c=14,l=(y,_,b)=>{let w=Math.PI*(_/c);return[Math.cos(w)*y,Math.max(-.6,Math.sin(w)*y*.86-.3)]},h=n.b-n.a,u=(y,_)=>{let b=r.length/3;for(let w=0;w<=h;w++){let E=n.a+w,T=i.a[(E+1)*2]-i.a[(E-1)*2],S=i.a[(E+1)*2+1]-i.a[(E-1)*2+1],M=Math.hypot(T,S);for(let A=0;A<=c;A++){let[L,U]=l(y,A);r.push(i.a[E*2]+S/M*L,i.h[E]+U,i.a[E*2+1]-T/M*L);let F=U/y;a.push(..._?[.1,.105,.11]:F>.38?[.88,.92,.97]:[.36,.36,.37])}}for(let w=0;w<h;w++)for(let E=0;E<c;E++){let T=b+w*(c+1)+E;o.push(T,T+1,T+c+1,T+1,T+c+2,T+c+1)}return b},f=u(8,!0),d=u(9.3,!1);for(let y of[0,h])for(let _=0;_<c;_++){let b=f+y*(c+1)+_,w=d+y*(c+1)+_;o.push(b,w,b+1,b+1,w,w+1)}let p=new ce;p.setAttribute("position",new Vt(r,3)),p.setAttribute("color",new Vt(a,3)),p.setIndex(o),p.computeVertexNormals();let x=new Jt(p,Ne(new le({vertexColors:!0,roughness:.9,side:ge}),null,"std"));x.castShadow=x.receiveShadow=!0,t.add(x);let m=new Ae(new ne(.35,.08,1.8),new be({color:new Pt(7,4.4,2)}),h*2),g=new Ht,v=0;for(let y=1;y<h;y+=2)for(let _ of[-1,1]){let b=n.a+y,w=i.a[(b+1)*2]-i.a[b*2],E=i.a[(b+1)*2+1]-i.a[b*2+1],T=Math.hypot(w,E);g.makeRotationY(Math.atan2(w,E)).setPosition(i.a[b*2]+E/T*4.2*_,i.h[b]+5.35,i.a[b*2+1]-w/T*4.2*_),m.setMatrixAt(v++,g)}m.count=v,m.computeBoundingSphere(),t.add(m)}setNight(t){this.night.value=t;for(let[e,n,i]of this.lit)e.color.setRGB(...t>0?n.map(r=>r*Math.max(.4,t)):i);this.pools.visible=t>0,this.poolMat.opacity=.42*t}update(t){let e=t*.12,n=new Ht,i=this.fw.position;if(this.fw.rotation.z=e,!(this.tick++%2)){for(let r=0;r<16;r++){let o=e+r/16*Math.PI*2;this.cabins.setMatrixAt(r,n.makeTranslation(i.x+Math.cos(o)*this.R,i.y+Math.sin(o)*this.R-1.3,i.z))}this.cabins.instanceMatrix.needsUpdate=!0}}}});function y_(){let t=[],e=r=>rt(1.7,.35,Math.min(1,r/17)),n=[[1,1],[1,-1],[-1,-1],[-1,1]],i=[0,3.4,6.6,9.4,11.9,14.2,16.2,18.2,20.2,22];for(let r=0;r<i.length-1;r++){let o=i[r],a=i[r+1],c=e(o),l=e(a);n.forEach(([h,u],f)=>{let[d,p]=n[(f+1)%4];t.push(gs([h*c,o,u*c],[h*l,a,u*l],.13,fi),gs([h*c,o,u*c],[d*l,a,p*l],.06,fi),gs([h*l,a,u*l],[d*l,a,p*l],.06,fi))})}for(let[r,o]of[[14.2,4.2],[17.2,3.4],[20.2,2.6]])for(let a of[-1,1])t.push(gs([a*.3,r+.9,0],[a*o,r,0],.09,fi),gs([a*.3,r,.3],[a*o,r,0],.09,fi),gs([a*.3,r,-.3],[a*o,r,0],.09,fi),Ei(.1,.1,.9,a*o,r-.45,0,4860960,6));return zn(t)}function M_(){let n=[],i=[];for(let o=0;o<3;o++){let a=n.length/3,c=o/3*6.2832;for(let l=0;l<=14;l++){let h=l/14,u=rt(.55,2.1,Math.min(1,h*7))*(1-.86*Math.max(0,h-.14)),f=rt(.5,.05,Math.pow(h,.45)),d=rt(.6,.02,Math.sqrt(h));for(let p=0;p<8;p++){let x=p/8*6.2832,m=Math.cos(x)*u*.5+u*.2,g=Math.sin(x)*f*.5,v=m*Math.cos(d)-g*Math.sin(d),y=m*Math.sin(d)+g*Math.cos(d),_=.8+h*24;n.push(v*Math.cos(c)-_*Math.sin(c),v*Math.sin(c)+_*Math.cos(c),y)}}for(let l=0;l<14;l++)for(let h=0;h<8;h++){let u=a+l*8+h,f=a+l*8+(h+1)%8;i.push(u,f,u+8,f,f+8,u+8)}}let r=new ce;return r.setAttribute("position",new Vt(n,3)),r.setIndex(i),r.computeVertexNormals(),zn([Zn(r,15659507),Zn(new qn(1.15,16,10).scale(1,1,1.4),15001835)])}function w_(){let s=[Ei(1.45,1.55,2.7,0,3.6,0,il,16),Zn(new ks(1.75,1.1,16).translate(0,5.5,0),Er)];for(let e of[2.6,3.4,4.2])s.push(Zn(new en(1.54,.04,4,18).rotateX(Math.PI/2).translate(0,e,0),$n));let t=[[1,1],[1,-1],[-1,-1],[-1,1]];return t.forEach(([e,n],i)=>{let[r,o]=t[(i+1)%4];s.push(gs([e,0,n],[e*.95,2.3,n*.95],.14,$n),gs([e,.2,n],[r,2.1,o],.06,$n))}),zn(s)}function A_(){let s=[];for(let e=0;e<9;e++){let n=-2.4+(e+.5)*.5333333333333333,i=e%2?16777215:15790320;s.push(Ee(4.8/9,.05,1.5,n,0,.7,e%2?16777215:7368816,0,.42),Ee(4.8/9,.26,.03,n,-.42,1.38,i===16777215?16777215:7368816))}return zn(s)}function P_(){let s=[[-2.15,.62,.8],[-2.05,.92,.84],[-1.45,1,.88],[-.95,1.42,.72],[.15,1.46,.72],[.85,1.02,.87],[1.8,.9,.86],[2.15,.62,.78]],t=[],e=[],n=[.9,.9,.9],i=[.86,.9,.95],r=[.03,.04,.05],o=(h,u,f,d)=>{t.push(...h,...u,...f),e.push(...d,...d,...d)},a=(h,u,f,d,p)=>{o(h,u,f,p),o(h,f,d,p)};for(let h=0;h<s.length-1;h++){let[u,f,d]=s[h],[p,x,m]=s[h+1],g=Math.min(f,.95),v=Math.min(x,.95);a([-d,f,u],[-m,x,p],[m,x,p],[d,f,u],i);for(let y of[-1,1]){let _=(b,w,E,T,S)=>y>0?a(b,w,E,T,S):a(b,T,E,w,S);_([y*.88,.25,u],[y*.9,g,u],[y*.9,v,p],[y*.88,.25,p],n),(f>.95||x>.95)&&_([y*.9,g,u],[y*d,f,u],[y*m,x,p],[y*.9,v,p],r)}}a([-.88,.25,2.15],[.88,.25,2.15],[.78,.62,2.15],[-.78,.62,2.15],n),a([.88,.25,-2.15],[-.88,.25,-2.15],[-.8,.62,-2.15],[.8,.62,-2.15],n);let c=new ce;c.setAttribute("position",new Vt(t,3)),c.setAttribute("color",new Vt(e,3)),c.computeVertexNormals();let l=[];for(let h of[1.35,-1.35])for(let u of[-1,1])l.push(Zn(new te(.33,.33,.22,14).rotateZ(Math.PI/2).translate(u*.82,.33,h),1052947),Zn(new te(.2,.2,.235,10).rotateZ(Math.PI/2).translate(u*.82,.33,h),10133670));return zn([c,...l])}function D_(){let s=[],t=[];for(let r=0;r<=16;r++){let o=r/16,a=Math.pow(Math.sin(Math.PI*Math.min(1,.1+o*.9)),.6);for(let c=0;c<=10;c++){let l=Math.PI*(c/10);s.push(Math.cos(l)*.75*a,Math.sin(l)*.55*(.6+.4*a)+c%2*.02,(o-.5)*3.8)}}for(let r=0;r<16;r++)for(let o=0;o<10;o++){let a=r*11+o;t.push(a,a+1,a+10+1,a+1,a+10+2,a+10+1)}let i=new ce;return i.setAttribute("position",new Vt(s,3)),i.setIndex(t),i.computeVertexNormals(),zn([Zn(i,11028526),Ee(.08,.1,3.7,0,.56,0,15328472)])}function N_(){let s=document.createElement("canvas");s.width=256,s.height=128;let t=s.getContext("2d");t.fillStyle="#c4270f",t.fillRect(0,0,256,128),t.fillStyle="#f4f4f0";for(let n=0;n<3;n++){let i=20+n*76;t.beginPath(),t.moveTo(i,10),t.lineTo(i+30,10),t.lineTo(i+66,64),t.lineTo(i+30,118),t.lineTo(i,118),t.lineTo(i+36,64),t.fill()}let e=new Cn(s);return e.colorSpace=Ie,e.anisotropy=4,e}var Er,fi,$n,il,Zn,Ee,Ei,gs,zn,__,b_,E_,S_,T_,R_,C_,I_,L_,U_,sl,Up=Oe(()=>{je();ms();_r();wi();Yn();Er=15397110,fi=9147548,$n=2369581,il=7031346,Zn=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new ee(n,3)),s},Ee=(s,t,e,n,i,r,o,a=0,c=0,l=0)=>{let h=new ne(s,t,e);return c&&h.rotateX(c),l&&h.rotateZ(l),a&&h.rotateY(a),Zn(h.translate(n,i,r),o)},Ei=(s,t,e,n,i,r,o,a=10)=>Zn(new te(s,t,e,a).translate(n,i,r),o),gs=(s,t,e,n)=>{let i=new D(...s),r=new D(...t),o=r.clone().sub(i),a=new ne(e,o.length(),e);return a.applyQuaternion(new Le().setFromUnitVectors(new D(0,1,0),o.normalize())),i.add(r).multiplyScalar(.5),Zn(a.translate(i.x,i.y,i.z),n)},zn=s=>me(s);__=[[14.2,4.2],[17.2,3.4],[20.2,2.6]].flatMap(([s,t])=>[[-t,s-.9],[t,s-.9]]);b_=()=>zn([Zn(new te(1,1.9,48,18).translate(0,22,0),15133421),Ee(2.3,2.4,6.4,0,47,-1.4,14673128),Ei(2.02,2.05,1.6,0,1.4,0,12728862,18)]);E_=()=>zn([Ee(1.5,1,1.1,0,.6,0,10134184),Ei(.42,.42,.08,0,1.13,0,$n,14),Ee(.75,.03,.09,0,1.18,0,fi),Ee(.75,.03,.09,0,1.18,0,fi,Math.PI/2),...[-3,-2,-1,0,1,2,3].map(s=>Ee(1.3,.04,.03,0,.6+s*.11,.56,$n))]),S_=()=>zn([Ei(.05,.09,7,0,3.5,0,fi,6),...[2.2,3.6,5].map((s,t)=>Ee(1.7-t*.4,.05,.05,0,s+1,0,fi,t)),Zn(new qn(.55,14,6,0,6.2832,0,1.1).rotateX(1.9).translate(0,1.7,.3),14672870)]),T_=()=>{let s=[Ee(2.1,.14,1.15,0,0,.57,9277588),Ee(2,.05,1.05,0,.09,.57,Er),Ee(2.1,.06,.06,0,1,1.12,$n)];for(let t of[-1,1])s.push(Ee(.06,.06,1.1,t*1.02,1,.57,$n));for(let t=0;t<9;t++)s.push(Ee(.03,.95,.03,-1+t*.25,.5,1.12,$n));return zn(s)};R_=()=>zn([Ei(.07,.1,5.4,0,2.7,0,$n,8),gs([0,5.2,0],[0,5.5,3.4],.09,$n),Ee(.34,1.02,.26,0,5.05,3.3,1382427),Ee(.32,.95,.24,.16,2.7,0,1382427)]),C_=()=>{let s=[];for(let t=0;t<4;t++)s.push(Ee(1.7,.04,.1,0,.45,-.18+t*.13,il));for(let t=0;t<3;t++)s.push(Ee(1.7,.1,.04,0,.62+t*.14,.3+t*.03,il));for(let t of[-1,1])s.push(Ee(.06,.45,.5,t*.7,.22,0,$n),Ee(.06,.55,.05,t*.7,.68,.36,$n));return s.push(Ee(1.6,.05,.4,0,.5,0,Er)),zn(s)},I_=()=>zn([Ei(.12,.15,.6,0,.3,0,11740956),Zn(new qn(.13,10,6).translate(0,.62,0),11740956),Zn(new te(.06,.06,.42,8).rotateZ(Math.PI/2).translate(0,.42,0),14209732),Ei(.12,.13,.06,0,.75,0,Er)]);L_=()=>{let s=[];for(let e=0;e<40;e++)s.push(Ee(1.9,.07,.3,Math.sin(e*7)*.03,.62,e*14/40,e%3?il:5914154));for(let e=0;e<5;e++)for(let n of[-1,1])s.push(Ei(.11,.13,2.4,n*.95,.1,e*3.3,4863012,7),Ei(.13,.13,.06,n*.95,1.33,e*3.3,Er,7));return s.push(Ee(.5,.05,14,-.6,.67,14/2-.2,Er)),zn(s)};U_=()=>{let s=[];for(let t=0;t<12;t++)for(let e of[-1,1])s.push(Ee(.2,2,.06,-1.1+t*.2,1.2,e*1.1,t%2?16777215:14869218),Ee(.06,2,.2,e*1.2,1.2,-1.1+t*.2,t%2?16777215:14869218));for(let t of[-1,1])s.push(Ee(1.55,.09,2.7,t*.66,2.5,0,Er,0,0,-t*.45),Ee(.14,.14,3,t*.9,.09,0,$n));return s.push(Ei(.08,.08,1.2,.7,2.9,.5,$n,8),Ee(.75,1.6,.05,0,1.05,1.15,3811872),Ee(.5,.4,.05,0,1.45,1.18,16767392)),zn(s)};sl=class{constructor(t,e,n){let i=this.mat=bi({vertexColors:!0,roughness:.78,side:ge}),r=on(77),o=new Ht,a=new Le,c=new D(0,1,0),l=new Pt,h=0,u=(M,A,L=!0,U=i)=>{if(!A.length)return null;let F=new Ae(M,U,A.length);return A.forEach((H,k)=>{F.setMatrixAt(k,o.compose(new D(H[0],H[1],H[2]),a.setFromAxisAngle(c,H[3]||0),new D().setScalar(H[4]||1))),H[5]!==void 0&&F.setColorAt(k,l.set(H[5]))}),F.castShadow=L,F.receiveShadow=!0,F.computeBoundingSphere(),t.add(F),h+=M.attributes.position.count/3*A.length,F};u(y_(),e.pylons.map(M=>[M.x,M.y,M.z,M.yaw]));let f=[];for(let M=0;M<e.pylons.length-1;M++){let A=e.pylons[M],L=e.pylons[M+1],U=Math.hypot(A.x-L.x,A.z-L.z);if(!(U>190))for(let[F,H]of __){let k=[A.x+Math.cos(A.yaw)*F,A.y+H,A.z-Math.sin(A.yaw)*F],j=[L.x+Math.cos(L.yaw)*F,L.y+H,L.z-Math.sin(L.yaw)*F],V=k;for(let lt=1;lt<=14;lt++){let tt=lt/14,W=[rt(k[0],j[0],tt),rt(k[1],j[1],tt)-4*tt*(1-tt)*U*.028,rt(k[2],j[2],tt)];f.push(...V,...W),V=W}}}let d=new ce;d.setAttribute("position",new Vt(f,3)),t.add(new vc(d,new $o({color:1777444}))),this.turbines=e.turbines,u(b_(),this.turbines.map(M=>[M.x,M.y,M.z,M.yaw])),this.blades=new Ae(M_(),i,this.turbines.length),this.blades.frustumCulled=!1,t.add(this.blades),u(L_(),e.jetties.map(M=>[M.x,0,M.z,M.yaw])),u(D_(),e.jetties.map(M=>[M.x+Math.cos(M.yaw)*2.6+Math.sin(M.yaw)*5,.02,M.z-Math.sin(M.yaw)*2.6+Math.cos(M.yaw)*5,M.yaw+.3])),u(U_(),e.huts.map((M,A)=>[M.x,0,M.z,M.yaw,1,[12075306,3104646,4156234,13081146][A%4]]));let p=new Ue(1.7,.85).translate(0,1.5,0);this.signs=[u(p,e.signs.map(M=>[M.x,M.y,M.z,M.yaw]),!1,bi({map:N_(),roughness:.5})),u(zn([Ee(1.74,.89,.04,0,1.5,-.04,5988711),Ee(.07,1.9,.05,-.6,.6,-.08,fi),Ee(.07,1.9,.05,.6,.6,-.08,fi)]),e.signs.map(M=>[M.x,M.y,M.z,M.yaw]),!1)];let x=[],m=[],g=[],v=[],y=[],_=[13121309,2845261,2774934,14129700];for(let M of e.boxes){if(!M.solid)continue;let A=M.x1-M.x0,L=M.z1-M.z0,U=M.y+M.h,F=r();F<.3?x.push([M.x1-3,U,M.z1-3,r()]):F<.55&&g.push([M.x1-1.5,U,M.z1-1.5,r()*6]);let H=1+Math.floor(r()*3);for(let tt=0;tt<H;tt++)m.push([M.x1-2,U,M.z0+2+tt*2.2,Math.PI/2]);let k=M.seed*7.13%1,j=M.seed*3.77%1,V=(M.x0+M.x1)/2,lt=(M.z0+M.z1)/2;for(let[tt,W,at,Tt,Z]of[[A,L,0,0,1],[A,L,Math.PI,0,-1],[L,A,Math.PI/2,1,0],[L,A,-Math.PI/2,-1,0]]){let ct=V+Tt*(A/2+6),wt=lt+Z*(L/2+6);if(e.inBuilding(ct,wt,0))continue;let _t=(kt,Gt,Dt)=>[V+Tt*(A/2+Dt)+(Tt?0:kt),Gt,lt+Z*(L/2+Dt)+(Tt?kt:0),at];if(k<.5&&M.h>11){let kt=Math.max(1,Math.floor(tt/(2.4+j*1.8))),Gt=tt/kt;for(let Dt=1;Dt<Math.min(7,(M.h-5.6)/3.3-.2);Dt++)for(let jt=1;jt<kt-1;jt+=3)r()<.55*n&&v.push([..._t(-tt/2+(jt+.5)*Gt,M.y+4.2+Dt*3.3+.5,0),Math.min(1,Gt/2.2)])}if(M.h>7){let kt=Math.ceil(-tt/12),Gt=Math.floor(tt/12);for(let Dt=kt;Dt<Gt;Dt++)r()<.45&&y.push([..._t(Dt*6+3,M.y+3.15,0),1,_[Math.floor(r()*4)]])}}}u(w_(),x),u(E_(),m,!1),u(S_(),g,!1),u(T_(),v,!1),u(A_(),y,!1);let b=zt.h,w=[],E=[],T=[];for(let M=0;M<=zt.nx;M++)for(let A=0;A<=zt.nz;A++){let L=zt.gx+M*zt.pitch,U=zt.gz+A*zt.pitch;w.push([L+8.9,b,U+9,-Math.PI/2],[L-8.9,b,U-9,Math.PI/2]),M<zt.nx&&(E.push([L+32,b,U+9.9,0],[L+56,b,U-9.9,Math.PI]),T.push([L+14,b,U+8.7,r()*6]))}this.tl=w,this.be=E,this.hy=T,this.lights=u(R_(),w),this.benches=u(C_(),E,!1),this.hydrants=u(I_(),T,!1),u(P_(),e.parked.map((M,A)=>[M.x,b,M.z,M.yaw,1,[9183002,2637918,3817285,10133670,3232831][A%5]]));let S=new Ae(new qn(.1,8,6),new be({color:16777215}),w.length*3);this.bulb=S,w.forEach((M,A)=>{let L=Math.sin(M[3]),U=Math.cos(M[3]);for(let F=0;F<3;F++)S.setMatrixAt(A*3+F,o.makeTranslation(M[0]+L*3.44,b+5.36-F*.31,M[2]+U*3.44))}),S.computeBoundingSphere(),t.add(S),this.phase=-1,this.M=o,this.tris=h,this.counts={pylons:e.pylons.length,balconies:v.length,awnings:y.length,parked:e.parked.length,huts:e.huts.length,jetties:e.jetties.length,signs:e.signs.length}}update(t){let e=new Je(0,0,0,"YXZ"),n=new Le,i=new D(1,1,1),r=new D;this.turbines.forEach((h,u)=>{this.blades.setMatrixAt(u,this.M.compose(r.set(h.x+Math.sin(h.yaw)*2.8,h.y+47,h.z+Math.cos(h.yaw)*2.8),n.setFromEuler(e.set(0,h.yaw,t*.9+u)),i))}),this.blades.instanceMatrix.needsUpdate=!0;let o=Math.floor(t/1.5)%8;if(o===this.phase)return;this.phase=o;let a=new Pt,c=[[7,.5,.3],[6,3.6,.3],[.4,6,1.8]],l=[[.12,.02,.02],[.12,.08,.02],[.02,.12,.05]];for(let h=0;h<this.bulb.count;h++){let u=h%3,f=(o+(h/6|0)*3)%8,d=f<4?0:f<7?2:1;this.bulb.setColorAt(h,a.setRGB(...(d===u?c:l)[u]))}this.bulb.instanceColor.needsUpdate=!0}}});var la,xs,ha,rl,Jn,z_,$u,ol,Np=Oe(()=>{je();ms();wi();Gu();Yn();la=-3e3,xs=-3e3,ha=5.4,rl=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new ee(n,3)),s},Jn=(s,t,e,n,i,r,o)=>rl(new ne(s,t,e).translate(n,i,r),o),z_=(s,t,e,n,i,r,o=16)=>rl(new te(s,s,t,o).translate(e,n,i),r),$u=class{constructor(t){this.garage=!0,this.W=t*ha/2+1.5}raw(){return 0}ground(t,e,n){return n.h=0,n.surf=0,n.rd=99,n}hit(){}inBuilding(t,e,n){return Math.abs(t-la)>this.W-n||e-xs<-5.4+n||e-xs>9.4-n}},ol=class{constructor(t,e,n,i,r){this.order=i,this.make=r,this.scene=e;let o=i.length,a=this.w=new $u(o),c=a.W,l=this.G=new Ze,h=on(4);l.position.set(la,0,xs),l.visible=!1,e.add(l),this.cars=[];let u=(A,L,U=!1)=>{let F=new Jt(A,L);return F.castShadow=U,F.receiveShadow=!0,l.add(F),F},f=bi({vertexColors:!0,roughness:.55,metalness:.15,side:ge}),d=[],p=[],x=(A,L,U,F,H,k,j=0)=>p.push(new ne(A,L,U).rotateY(j).translate(F,H,k).toNonIndexed());d.push(Jn(c*2,4.6,.2,0,2.3,-5.6,7173760),Jn(c*2,4.6,.2,0,2.3,9.6,5857642),Jn(.2,4.6,15.4,-c,2.3,2,6515829),Jn(.2,4.6,15.4,c,2.3,2,6515829),Jn(c*2,.2,15.4,0,4.7,2,3817544),Jn(c*2,.5,.06,0,.25,-5.47,2304045));for(let A of[-3.6,7.2])d.push(rl(new te(.22,.22,c*2,14).rotateZ(Math.PI/2).translate(0,4.35,A),7897739));for(let A=0;A<o;A++){let L=this.bayX(A)-la;for(let H=0;H<13;H++)d.push(Jn(3.3,.2,.05,L,.6+H*.23,-5.44+H%2*.012,9213342));d.push(Jn(.12,3.3,.12,L-1.72,1.9,-5.4,1514271),Jn(.12,3.3,.12,L+1.72,1.9,-5.4,1514271));let U=L+ha/2;d.push(Jn(.36,4.6,.36,U,2.3,-5.2,8095119),Jn(.4,.9,.4,U,.45,-5.2,13193247));let F=[10234390,2574962,2764597][A%3];d.push(Jn(1,.95,.5,L-2.3+.1,.55,-5,F),Jn(1.04,.05,.54,L-2.2,1.05,-5,10133928));for(let H=0;H<4;H++)d.push(Jn(.8,.02,.03,L-2.2,.28+H*.2,-4.73,13028562));for(let H=0;H<4;H++)d.push(rl(new en(.25,.1,8,18).rotateX(Math.PI/2).translate(L+2.05,.12+H*.2,-4.95),1053204));h()<.6&&d.push(z_(.29,.88,L+1.45,.44,-5.05,[3107404,11549212][A%2])),x(3.2,.05,.05,L,3.62,-5.36);for(let[H,k]of[[0,0],[-1.35,0],[1.35,0],[0,2.6],[-1.35,2.6],[1.35,2.6],[-.675,1.3],[.675,1.3]])for(let j=0;j<6;j++){let V=j/6*6.2832;x(.8,.05,.06,L+H+Math.cos(V)*.72,4.42,k+Math.sin(V)*.72,-V+Math.PI/2)}}u(me(d),f),this.led=new be({color:new Pt(7,7.4,8.2)});let m=u(me(p),this.led);m.receiveShadow=!1;let g=document.createElement("canvas");g.width=1024,g.height=96;let v=g.getContext("2d");v.fillStyle="#101317",v.fillRect(0,0,1024,96),v.fillStyle="#ff5a1f",v.fillRect(0,84,1024,12),v.fillStyle="#f0f4f7",v.font="700 66px Bahnschrift, Arial Narrow, sans-serif",v.textBaseline="middle",v.fillText("FROSTLINE  GARAGE",26,44);let y=new Cn(g);y.colorSpace=Ie,y.wrapS=Rn,y.repeat.set(Math.round(c/3.4),1);let _=u(new Ue(c*2,.62).translate(0,4.1,-5.46),new be({map:y,color:11579568}));_.receiveShadow=!1;let b=n.asphalt||n.road,w=Ne(new le({color:16777215}),A=>{A.uniforms.tP={value:b.pack},A.uniforms.tS={value:n.snow.pack},A.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),A.fragmentShader=`uniform sampler2D tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR; vec3 gN;
`+A.fragmentShader.replace("#include <map_fragment>",`vec2 p = vW.xz - vec2( ${la}., ${xs}. ); vec4 a = texture2D( tP, p * .4 ), n = texture2D( tS, p * .045 ), m = texture2D( tS, p.yx * .21 );
          vec3 b = vec3( .115, .12, .128 ) * ( .72 + .6 * n.x ) * ( .9 + .25 * m.y ); float bx = abs( fract( p.x / ${ha} + ${o%2?"0.":".5"} ) - .5 ) * ${ha}, ln = smoothstep( .05, .035, bx ) * step( p.y, 2.9 ) * step( -3., p.y );
          b = mix( b, vec3( .62, .3, .08 ), ln * ( .6 + .3 * m.y ) ); vec2 jt = abs( fract( p / 2.7 ) - .5 ) * 2.7; b *= 1. - .35 * smoothstep( .012, .004, min( jt.x, jt.y ) );
          gR = mix( .1, .3, n.y * m.x ); gN = normalize( vec3( ( n.xy - .5 ) * .03 + ( a.xy - .5 ) * .03, 1. ).xzy ); diffuseColor.rgb = b;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gR;").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .05 + .95 * pow( 1. - saturate( dot( V, gN ) ), 5. ); reflectedLight.indirectSpecular = textureLod( tRefl, vR.xy / vR.w + gN.xz * .12, gR * 7. ).rgb * min( fr + .1, 1. ); }")},"garagefloor");this.floor=u(new Ue(c*2,15.4).rotateX(-Math.PI/2).translate(0,0,2),w);let E=new zi,T=new be({color:1382428,side:vn});E.add(new Jt(new ne(26,4.6,15).translate(0,1.4,2),T));let S=[];for(let A=-10.8;A<=10.8;A+=1.35)for(let L of[0,2.6])S.push(new ne(.95,.05,.5).translate(A,3.5,L));E.add(new Jt(me(S),new be({color:new Pt(7,7.4,8.2)})),new Jt(new ne(24,.5,.05).translate(0,2.4,9),new be({color:new Pt(2.2,2.1,2)})));let M=new Bs(t);this.env=M.fromScene(E,.02).texture,this.look={...Hi.noon,sun:[1,.97,.92],sunI:1.6,exp:.95,vol:0,night:0,grade:{lift:[0,.002,.006],gamma:[1,1,1],gain:[1.02,1,1],sat:1.1,con:1.08}},this.dir=new D(.28,1,.42).normalize()}bayX(t){return la+(t-(this.order.length-1)/2)*ha}light(t,e){return t.environment=this.env,t.environmentIntensity=1.15,t.fog.density=0,e.color.setRGB(...this.look.sun),e.intensity=this.look.sunI,this.dir.clone()}fill(t){let e=this.order.findIndex((n,i)=>!this.cars[i]);if(e>=0){let n=this.make(this.order[e]);n.root.position.set(this.bayX(e),0,xs),n.root.rotation.y=.5,this.scene.add(n.root),this.cars[e]=n}return this.cars.forEach((n,i)=>{n.root.visible=this.G.visible&&this.order[i]!==t}),e>=0}show(t){this.G.visible=t;for(let e of this.cars)e&&(e.root.visible=t)}}});var Fp,Wi,F_,vs,vo,fn,zp,Xs,ua,Zu,Ju,B_,xo,k_,al,cl,O_,Bp=Oe(()=>{je();ms();_r();wi();Yn();Fp=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new ee(n,3)),s},Wi=(s,t,e,n,i,r=12)=>Fp(new te(s,t,e,r).translate(0,n,0),i),F_={lamp:{need:6,slow:.1,h:7,c:[[0,0,0],[0,7,0],[0,7,2.4],[0,3.5,0]],hard:.55,metal:1},light:{need:6,slow:.1,h:5.4,c:[[0,0,0],[0,5.4,0],[0,5,3.4],[0,2.7,.15]],hard:.55,metal:1},sign:{need:3,slow:.04,h:1.95,c:[[-.8,0,0],[.8,0,0],[-.85,1.95,0],[.85,1.95,0]],hard:.3,metal:1},hydrant:{need:4,slow:.07,h:.78,c:[[.13,0,.13],[-.13,0,-.13],[0,.75,0],[.2,.42,0]],hard:.4,metal:1,jet:14},bench:{need:2.5,slow:.06,h:.95,c:[[-.8,0,.25],[.8,0,.25],[-.8,0,-.25],[.8,0,-.25],[-.8,.9,.35],[.8,.9,.35]],hard:.3},bin:{need:1.5,slow:.02,h:1,c:[[.28,0,0],[-.28,0,0],[0,0,.28],[0,0,-.28],[.28,1,0],[-.28,1,0],[0,1,.28],[0,1,-.28]],hard:.12,metal:1},cone:{need:.4,slow:.004,h:.7,c:[[.2,0,.2],[-.2,0,.2],[.2,0,-.2],[-.2,0,-.2],[0,.7,0]],hard:0},pole:{need:.8,slow:.008,h:1.9,c:[[0,0,0],[0,1.9,0]],hard:0},gate:{need:.6,slow:.01,h:1.7,c:[[0,0,0],[0,1.7,0]],hard:0}},vs=()=>new D,vo=()=>new Ht,fn=vs(),zp=vs(),Xs=vs(),ua=vs(),Zu=vs(),Ju=new Le,B_=new D(1,1,1),xo=vo(),k_=vo().makeScale(0,0,0),al={},cl=class{constructor(t,e,n,i,r,o){this.w=e,this.fx=o,this.live=[],this.down=new Set,this.gates=r,e.extra=[],e.smash=(m,g,v,y)=>this.smash(m.b,g,v,y);let a=(m,g,v,y)=>{m.b=this.make(g,m.x,m.z,m.y,v,y)};for(let m of e.trees)m.lamp!==void 0?a(m,"lamp",[[n.poles,m.lamp],[n.heads,m.lamp],[n.pools,m.lamp,1]]):m.sign!==void 0&&a(m,"sign",i.signs.map(g=>[g,m.sign]));let c=(m,g,v,y,_,b)=>{let w={x:m,z:g,y:v,s:1,rot:0,type:9,r:y,q:0};a(w,_,b),e.buckets[Math.floor((m+Nt)/64)+Math.floor((g+Nt)/64)*e.BN].push(e.trees.length),e.trees.push(w)};i.tl.forEach((m,g)=>c(m[0],m[2],m[1],.14,"light",[[i.lights,g],[i.bulb,g*3],[i.bulb,g*3+1],[i.bulb,g*3+2]])),i.hy.forEach((m,g)=>c(m[0],m[2],m[1],.16,"hydrant",[[i.hydrants,g]])),i.be.forEach((m,g)=>c(m[0],m[2],m[1],.55,"bench",[[i.benches,g]]));let l=bi({vertexColors:!0,roughness:.6}),h=(m,g,v,y)=>{let _=new Ae(m,l,g.length);return g.forEach((b,w)=>_.setMatrixAt(w,xo.makeRotationY(b[3]||0).setPosition(b[0],b[1],b[2]))),_.castShadow=_.receiveShadow=!0,_.computeBoundingSphere(),t.add(_),g.forEach((b,w)=>c(b[0],b[2],b[1],y,v,[[_,w]])),_};h(me([Wi(.27,.23,.9,.45,3099196),Wi(.3,.3,.06,.9,1780259),Wi(.12,.29,.1,.98,15331317),...[.2,.45,.7].map(m=>Wi(.285,.28,.03,m,1780259))]),i.be.map(m=>[m[0]+1.6,m[1],m[2],0]),"bin",.28);let u=[],f=e.paths.city;for(let m=0;m<f.n;m++)if(Math.abs(f.curv[m])>.02&&m%1===0){let g=f.curv[m]>0?-1:1,v=f.p[m*2]+Math.cos(f.yaw[m])*5.6*g,y=f.p[m*2+1]-Math.sin(f.yaw[m])*5.6*g;!e.inBuilding(v,y,1.5)&&!u.some(_=>Math.hypot(_[0]-v,_[2]-y)<2.6)&&u.push([v,e.ground(v,y,al).h,y,m])}h(me([Fp(new ne(.42,.04,.42).translate(0,.02,0),1710620),Wi(.11,.16,.26,.17,15746831,16),Wi(.075,.11,.16,.38,15922421,16),Wi(.025,.075,.24,.58,15746831,16)]),u,"cone",.18);let d=[],p={};for(let m of["loop","forest","link"]){let g=e.paths[m];for(let v=20;v<g.len-20;v+=30)for(let y of[-7.2,7.2]){g.at(v,p);let _=p.x+Math.cos(p.yaw)*y,b=p.z-Math.sin(p.yaw)*y,w=e.roadAt(_,b),E=e.tunnel;ki(_,b)<6||!w||w.d<6.7||w.road===0&&w.k>E.a-2&&w.k<E.b+2||e.ground(_,b,al).surf<2&&d.push([_,al.h,b,0])}}h(me([Wi(.03,.035,1.3,.65,14832143,6),Wi(.034,.034,.22,1.41,16185594,6),Wi(.026,.03,.38,1.71,14832143,6)]),d,"pole",.05),this.count={cones:u.length,poles:d.length};let x=60;this.sp=new Ae(new ne(.03,.03,.16),new be({color:new Pt(9,4.2,1)}),x),this.sp.frustumCulled=!1,this.sp.count=0,t.add(this.sp),this.s=[],this.sm=x}make(t,e,n,i,r){let o=F_[t],a={kind:t,k:o,need:o.need,slow:o.slow,x:e,z:n,y:i,on:!0,base:null,parts:r.map(([c,l,h])=>({m:c,i:l,flat:h,a:vo()}))};return a.parts.forEach(c=>c.m.getMatrixAt(c.i,c.a)),a.base=vo().copy(a.parts[0].a),a.inv=vo().copy(a.base).invert(),a}setGates(t){this.w.extra=[];let e=vs();for(let n=0;n<t;n++){this.gates.getMatrixAt(n,xo),e.setFromMatrixPosition(xo);let i=this.make("gate",e.x,e.z,e.y,[[this.gates,n]]);this.w.extra.push({x:e.x,z:e.z,y:e.y,s:1,type:9,r:.13,b:i})}}smash(t,e,n,i){let r=t.k,o=Math.hypot(e.vx,e.vz)||1,a=r.h;t.on=!1,this.down.add(t);let c=e.vx/o,l=e.vz/o,h=Math.min(o,46)*(r.h>4?.62:.95),u=c*.8-n*.35,f=l*.8-i*.35,d=t.body={p:vs(),q:new Le,v:vs(),w:vs(),t:0,still:0,h:a};t.base.decompose(d.p,d.q,fn),d.sc=fn.clone(),d.p.y+=a/2,d.v.set(u*h,.8+Math.min(4.5,o*(a<1.2?.16:.07)),f*h);let p=Math.min(a>4?3.4:14,o*Math.max(.25,a/2-.45)*3/(a*a+.6));d.w.set(-l*p,(Math.random()-.5)*p*.7,c*p),a<1.2&&d.w.multiplyScalar(-1),d.I=a*a/12+.05,this.live.push(t);for(let v of t.parts)v.flat&&(v.m.setMatrixAt(v.i,k_),v.m.instanceMatrix.needsUpdate=!0);let x=this.fx,m=Math.hypot(t.x-x.eye().x,t.z-x.eye().z),g=Q(1-m/90);if(g>0){x.sound.knock(g*Q(.25+r.hard+o/60),r.metal),r.metal&&r.hard>.25&&this.spark(t.x,t.y+.5,t.z,e.vx,e.vz,Math.round(6+o*.4));for(let v=0;v<7;v++)x.spray.emit(t.x,t.y+.3,t.z,c*o*.4+(Math.random()-.5)*4,1.5+Math.random()*2,l*o*.4+(Math.random()-.5)*4,.35,.5,.8)}}spark(t,e,n,i,r,o){for(let a=0;a<o&&this.s.length<this.sm;a++)this.s.push([t,e,n,i*.5+(Math.random()-.5)*9,1+Math.random()*6,r*.5+(Math.random()-.5)*9,.3+Math.random()*.6])}step(t,e){let n=t.body,i=t.k,r=n.h/2;n.t+=e,n.v.y-=9.81*e,n.p.addScaledVector(n.v,e);let o=n.w.length();o>1e-4&&n.q.premultiply(Ju.setFromAxisAngle(fn.copy(n.w).divideScalar(o),o*e)).normalize();let a=0;for(let c of i.c){fn.set(c[0],c[1]-r,c[2]).applyQuaternion(n.q);let l=this.w.ground(n.p.x+fn.x,n.p.z+fn.z,al).h,h=l+.04-(n.p.y+fn.y);if(!(h<=0)&&(a++,n.p.y+=h*.6,Xs.copy(n.w).cross(fn).add(n.v),Xs.y<0)){let u=fn.x*fn.x+fn.z*fn.z,f=-(1+(Xs.y<-1.2?.28:0))*Xs.y/(1+u/n.I);ua.set(0,f,0);let d=Math.hypot(Xs.x,Xs.z);if(d>.001){let p=Math.min(.55*f,d/(1+fn.y*fn.y/n.I))/d;ua.x=-Xs.x*p,ua.z=-Xs.z*p}if(n.v.add(ua),n.w.addScaledVector(zp.copy(fn).cross(ua),1/n.I),f>1.6&&i.metal&&n.t>.15&&n.t-(n.clank||0)>.18){n.clank=n.t;let p=this.fx.eye(),x=Q(1-Math.hypot(n.p.x-p.x,n.p.z-p.z)/70);x>0&&(this.fx.sound.knock(x*Math.min(.5,f*.08),1),this.spark(n.p.x+fn.x,l+.05,n.p.z+fn.z,n.v.x,n.v.z,3))}}}return this.w.hit(n.p.x,n.p.z,.25,(c,l,h,u,f)=>{if(c.type!==8)return;let d=l/u,p=h/u,x=n.v.x*d+n.v.z*p;n.p.x+=d*(f-u),n.p.z+=p*(f-u),x<0&&(n.v.x-=d*x*1.4,n.v.z-=p*x*1.4)}),a&&(n.v.multiplyScalar(Math.exp(-.9*e)),n.w.multiplyScalar(Math.exp(-2.2*e))),n.still=a&&n.v.lengthSq()<.12&&n.w.lengthSq()<.16?n.still+e:0,n.still<.35&&n.t<14}draw(t){let e=t.body;Zu.set(0,-e.h/2,0).applyQuaternion(e.q).add(e.p),xo.compose(Zu,e.q,e.sc).multiply(t.inv);for(let n of t.parts)n.flat||(n.m.setMatrixAt(n.i,O_.multiplyMatrices(xo,n.a)),n.m.instanceMatrix.needsUpdate=!0)}restore(t){t.on=!0,t.body=null,this.down.delete(t);for(let e of t.parts)e.m.setMatrixAt(e.i,e.a),e.m.instanceMatrix.needsUpdate=!0}reset(){for(let t of[...this.down])this.restore(t);this.live.length=0,this.s.length=0,this.sp.count=0}update(t,e,n){if(t){let r=Math.min(6,Math.ceil(t/.017));this.live=this.live.filter(o=>{let a=!0;for(let c=0;c<r&&a;c++)a=this.step(o,t/r);return this.draw(o),a})}if(this.down.size)for(let r of this.down){let o=Math.hypot(r.x-e,r.z-n);if(o>420&&r.kind!=="gate")this.live=this.live.filter(a=>a!==r),this.restore(r);else if(r.k.jet&&t&&r.body&&o<130&&(r.jet=r.body.t<.1?0:(r.jet||0)+t,r.jet<r.k.jet)){let a=Q((r.k.jet-r.jet)/2);for(let c=0;c<5;c++)this.fx.spray.emit(r.x+(Math.random()-.5)*.15,r.y+.2,r.z+(Math.random()-.5)*.15,(Math.random()-.5)*1.6,(8+Math.random()*3)*a,(Math.random()-.5)*1.6,.32,.55,1.5)}}let i=0;(this.s.length||this.sp.count)&&(this.s=this.s.filter(r=>(r[6]-=t,r[4]-=12*t,r[0]+=r[3]*t,r[1]+=r[4]*t,r[2]+=r[5]*t,r[6]<=0?!1:(fn.set(r[3],r[4],r[5]).normalize(),Ju.setFromUnitVectors(zp.set(0,0,1),fn),this.sp.setMatrixAt(i++,xo.compose(Zu.set(r[0],r[1],r[2]),Ju,B_)),!0))),this.sp.count=i,this.sp.instanceMatrix.needsUpdate=!0)}},O_=vo()});function H_(s,t){let e=[],n=s.W/2,i=s.L/2,r=s.low,[o,a,c,l]=s.cabin,h=[s.wb/2+s.off,-s.wb/2+s.off],u=s.R+.09,f=b=>{let w=0;for(;w<s.deck.length-2&&b<s.deck[w+1][0];)w++;let[E,T]=[s.deck[w],s.deck[w+1]];return E[1]+(b-E[0])/(T[0]-E[0])*(T[1]-E[1])},d=f(0),p=i-.95,x=f(p)+.05,m=Math.atan((f(p-.4)-f(p+.4))/.8),g=(b,w,E,T)=>e.push(Mo(.025,.03,[b,w,E],[T,0,0],10133412));for(let b of[-1,1])for(let w=0;w<4;w++)e.push(yo([[b*.16*(w+.5),d+.03,o+.04],[b*.13*(w+.5),s.H+.03,a+.02]],.014,_o,4));e.push(yo([[-n*.86,d,c],[-n*.72,s.H+.07,c],[n*.72,s.H+.07,c],[n*.86,d,c]],.035,di));for(let b of[-1,1])e.push(yo([[b*n*.7,s.H+.06,c],[b*n*.62,1,-i+.45]],.03,di,6));((b,w,E)=>{e.push(yo([[-E,r+.18,b-.3],[-E,r+.2,b],[-E*.92,w,b+.03],[E*.92,w,b+.03],[E,r+.2,b],[E,r+.18,b-.3]],.045,di,40),yo([[-E,(r+w)/2+.08,b+.02],[E,(r+w)/2+.08,b+.02]],.04,di,4));for(let T of[-1,1])e.push(yo([[T*E*.4,r+.15,b],[T*E*.4,w,b+.03]],.035,di,4),dn(.07,.07,.42,T*E*.55,r+.3,b-.2,_o))})(i+.26,.78,n*.8);let y=(b,w,E,T)=>{let S=h[0]-u-.03,M=h[1]+u+.03,A=S-M,L=(S+M)/2;for(let U of[-1,1]){let F=U*(n+.03+b/2);e.push(dn(b,w,A,F,r+.08+w/2,L,E));let H=Math.round(A/.3);for(let k=0;k<=H;k++)g(F+U*b/2,r+.13,M+.05+k/H*(A-.1),U),g(F+U*b/2,r+.03+w,M+.05+k/H*(A-.1),U),T&&e.push(Mo(.045,.26,[F,r+.08+w/2,M+.05+k/H*(A-.1)],[U,.1,0],11844030))}};if(t==="brawler"&&(y(.035,.24,kp),e.push(dn(n*.9,.025,.75,0,x,p,di,m),dn(n*.34,.03,.76,0,x+.005,p,Ku,m))),t==="spikes"){y(.03,.2,_o,!0);for(let b=0;b<9;b++){let w=(b/4-1)*n*.82;e.push(Mo(.055,.42,[w,.42+b%2*.2,i+.26],[w*.25,.05,1],11844030))}e.push(dn(n*1.8,.09,.09,0,.45,i+.24,_o),dn(n*1.7,.09,.09,0,.62,-i-.12,_o));for(let b=0;b<7;b++)e.push(Mo(.05,.3,[(b/3-1)*n*.78,.62,-i-.14],[0,.1,-1],11844030));for(let b=0;b<5;b++)e.push(Mo(.03,.17,[(b/2-1)*n*.6,s.H+.1,c],[0,1,0],11844030))}if(t==="bulwark"){y(.07,.5,di);let b=new te(n*.05,n*1.02,.62,2,1);e.push(Fn(b.scale(1,1,.42).rotateY(Math.PI/2).translate(0,.46,i+.2),_o));for(let w of[-1,1]){e.push(dn(n*1.08,.62,.07,w*n*.5,.48,i+.36,di,-.18,w*.42),dn(n*1.09,.1,.075,w*n*.5,.66,i+.38,Ku,-.18,w*.42),dn(.06,.34,a-l-.2,w*(n*.86+.03),d+.16,(a+l)/2,di,0,0,w*.3));for(let E of h)e.push(dn(.06,.2,u*1.7,w*(n+.05),s.R+u*.78,E,kp))}e.push(dn(n*1.75,.5,.07,0,.55,-i-.12,di),dn(n*1.76,.1,.075,0,.66,-i-.125,Ku),dn(n*1.2,.04,a-c,0,s.H+.045,(a+c)/2,di),dn(n*1.4,.035,.95,0,x+.01,p,di,m))}let _=me(e.map(b=>{for(let w of Object.keys(b.attributes))["position","normal","color"].includes(w)||b.deleteAttribute(w);return b}));return _.setAttribute("dmg",new ee(new Float32Array(_.attributes.position.count),1)),_}function qs(s,t){if(s.kitMesh){let a=s.kitMesh;a.userData.own&&a.geometry.dispose(),s.panels.splice(s.panels.indexOf(a),1),a.removeFromParent(),s.turret.removeFromParent(),s.kitMesh=s.turret=null}if(!Si[t])return;let e=s.spec.id+t,n=Op[e]||(Op[e]=H_(s.spec,t)),i=s.kitMesh=new Jt(n,s.M.kit);i.castShadow=i.receiveShadow=!0,i.userData.src=n,s.body.add(i),s.panels.push(i);let r=s.turret=new Ze,o=s.spec.cabin;ju=ju||tf(),Qu=Qu||V_(),s.gun=new Jt(ju,s.M.kit),s.pod=new Jt(Qu,s.M.kit),s.gun.castShadow=s.pod.castShadow=!0,r.add(s.gun,s.pod),r.position.set(0,s.spec.H+.12,(o[1]+o[2])/2),s.gun.visible=s.pod.visible=!1,s.body.add(r)}var Si,Fn,dn,yo,Mo,di,kp,_o,Ku,Op,tf,ef,V_,nf,Hp,ju,Qu,sf=Oe(()=>{je();ms();Si={brawler:{name:"Brawler",text:"Bull bar and light plates. Quick, hits hard up front.",hp:100,armor:.12,ram:1.45,acc:1.05},spikes:{name:"Spike Pit",text:"Spiked nose, sills and wheels. Hurts everyone it touches.",hp:95,armor:.08,ram:2.1,acc:1},bulwark:{name:"Bulwark",text:"Welded steel all round. Slow, very hard to kill.",hp:150,armor:.32,ram:1.25,acc:.84}},Fn=(s,t)=>{s=s.index?s.toNonIndexed():s;let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++){let o=.86+.28*Math.abs(Math.sin(r*1.7));n[r*3]=i.r*o,n[r*3+1]=i.g*o,n[r*3+2]=i.b*o}return s.setAttribute("color",new ee(n,3)),s},dn=(s,t,e,n,i,r,o,a=0,c=0,l=0)=>{let h=new ne(s,t,e);return h.applyMatrix4(new Ht().makeRotationFromEuler(new Je(a,c,l))),Fn(h.translate(n,i,r),o)},yo=(s,t,e,n=24)=>Fn(new lo(new ps(s.map(i=>new D(...i)),!1,"catmullrom",.12),n,t,8),e),Mo=(s,t,e,n,i)=>{let r=new ks(s,t,7).translate(0,t/2,0);return r.applyQuaternion(new Le().setFromUnitVectors(new D(0,1,0),new D(...n).normalize())),Fn(r.translate(...e),i)},di=7172728,kp=8012583,_o=1711135,Ku=14197020,Op={};tf=()=>{let s=[dn(.24,.2,.62,0,.1,-.05,2764081),dn(.16,.18,.26,.2,.05,0,5069364)];for(let t=0;t<6;t++){let e=t/6*6.283;s.push(Fn(new te(.018,.018,.85,7).rotateX(Math.PI/2).translate(Math.cos(e)*.055,.12+Math.sin(e)*.055,.6),8685967))}for(let t of[.35,.7,.98])s.push(Fn(new te(.085,.085,.03,14).rotateX(Math.PI/2).translate(0,.12,t),3356476));return s.push(Fn(new te(.12,.16,.12,12).translate(0,-.04,0),1842721)),me(s.map(t=>(t.deleteAttribute("uv"),t)))},ef=()=>{let s=[Fn(new te(.07,.07,.72,12).rotateX(Math.PI/2),14672870),Fn(new ks(.07,.2,12).rotateX(Math.PI/2).translate(0,0,.46),14038044)];for(let t=0;t<4;t++)s.push(Fn(new ne(.26,.012,.16).rotateZ(t*Math.PI/4).translate(0,0,-.28),3356476));return me(s.map(t=>(t.deleteAttribute("uv"),t)))},V_=()=>{let s=[dn(.12,.14,.3,0,-.03,0,1842721)];for(let t of[-.12,.12])for(let e of[.1,.32])s.push(Fn(new te(.105,.105,.95,14,1,!0).rotateX(Math.PI/2).translate(t,e,.1),5069364),Fn(new en(.105,.015,6,16).translate(t,e,.575),2237738),Fn(new co(.1,14).translate(t,e,.5),394759),Fn(new ks(.06,.16,10).rotateX(Math.PI/2).translate(t,e,.58),14038044));return me(s.map(t=>(t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t)))},nf=()=>{let s=[Fn(new te(.34,.42,.16,18).translate(0,.08,0),2895924),Fn(new te(.12,.12,.06,12).translate(0,.19,0),14692378)];for(let t=0;t<8;t++)s.push(Mo(.03,.12,[Math.cos(t*.785)*.36,.1,Math.sin(t*.785)*.36],[Math.cos(t*.785),.4,Math.sin(t*.785)],11054514));return me(s.map(t=>(t.deleteAttribute("uv"),t)))},Hp=()=>me([dn(.24,.8,.2,0,.1,0,16777215),dn(.8,.24,.201,0,.1,0,16777215)])});function W_(s,t,e){let n=new Ze,i=on(15),r=new Ht,o=new Le,a=new da(0,1,0),c=new Pt;n.position.set(Mn,0,bn),s.add(n);let l=(W,at,Tt=!0)=>{let Z=new Jt(W,at);return Z.castShadow=Tt,Z.receiveShadow=!0,n.add(Z),Z},h=bi({vertexColors:!0,roughness:.75,side:ge}),u=(W,at,Tt,Z=!0)=>{let ct=new Ae(W,at,Tt.length);return Tt.forEach((wt,_t)=>{ct.setMatrixAt(_t,r.compose(new da(wt[0],wt[1],wt[2]),o.setFromAxisAngle(a,wt[3]||0),new da(1,1,1).multiplyScalar(wt[4]||1))),wt[5]!==void 0&&ct.setColorAt(_t,c.set(wt[5]))}),ct.castShadow=Z,ct.receiveShadow=!0,ct.computeBoundingSphere(),n.add(ct),ct},f=e.asphalt||e.road,d=Ne(new le({color:16777215}),W=>{W.uniforms.tA={value:f.map},W.uniforms.tP={value:f.pack},W.uniforms.tS={value:e.snow.pack},W.vertexShader=`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;`),W.fragmentShader=`uniform sampler2D tA, tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR, gW, gO; vec3 gN;
${Xc}
${ia}
`+W.fragmentShader.replace("#include <map_fragment>",`
        vec2 p = vW.xz - vec2( ${Mn.toFixed(1)}, ${bn.toFixed(1)} ); float D = length( p ), dist = length( cameraPosition - vW );
        vec4 a = texture2D( tP, p * .22 ), n1 = texture2D( tS, p * .013 ), n2 = texture2D( tS, p.yx * .06 );
        vec3 base = texture2D( tA, p * .22 ).rgb * 1.5 * ( .72 + .5 * n1.x );
        float sn = smoothstep( 1.3, 1.75, sin( p.x * .11 + 1.3 ) + sin( p.y * .13 ) + sin( ( p.x + p.y ) * .07 + 2. ) + ( n2.x - .5 ) * 1.6 + ( n1.y - .5 ) );
        float ring = smoothstep( .22, .16, abs( D - 13. ) ) + smoothstep( .4, .32, abs( D - 57. ) ) * step( .5, fract( atan( p.y, p.x ) * 12.7324 ) ), haz = step( 64.5, D ) * step( .5, fract( ( atan( p.y, p.x ) * 57.3 + D * .8 ) * .25 ) );
        base = mix( base, vec3( .62, .6, .55 ), clamp( ring, 0., 1. ) * ( .5 + .4 * n2.y ) ); base = mix( base, mix( vec3( .05 ), vec3( .75, .48, .04 ), haz ), step( 64.5, D ) * .8 );
        float wet = smoothstep( .5, .62, n1.x * .6 + n2.y * .4 ) * ( 1. - sn ); base *= 1. - wet * .45;
        gR = mix( mix( a.z, .07, wet * .9 ), .85, sn ); gO = mix( a.w, 1., wet * .5 ); vec2 nn = ( a.xy - .5 ) * mix( 1.1, .1, wet ) * ( 1. - sn ) + ( n2.xy - .5 ) * sn; nn *= smoothstep( 90., 10., dist ); gN = normalize( vec3( nn.x * uNrm, 1., nn.y * uNrm ) );
        base = mix( base, vec3( .82, .87, .93 ), sn ); gW = wet;
        float pd = poolD( vW.xz ), w = smoothstep( 0., .3, pd ); if( pd > -1. ){ vec2 g = ripple( vW.xz, dist ); base = mix( mix( base, base * .45, smoothstep( -1., 0., pd ) ), vec3( .008, .026, .032 ) + vec3( .5 ) * smoothstep( .35, 1.1, length( g ) ), w ); gR = mix( gR, .03, w ); gW = mix( gW, 1., w ); gN = normalize( mix( gN, vec3( - g.x, 1., - g.y ), w ) ); }
        diffuseColor.rgb = base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = max( gR, .08 );").replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gO; if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. ); vec3 rc = textureLod( tRefl, vR.xy / vR.w + gN.xz * .1, gR * 5. ).rgb; reflectedLight.indirectSpecular = rc * min( fr * 1.3 + .04, 1. ) * mix( .22, 1., gW ); }")},"arenafloor"),p=l(new Ue(Qe*2+90,Qe*2+90).rotateX(-Math.PI/2),d,!1),x=document.createElement("canvas");x.width=2048,x.height=128;let m=x.getContext("2d");m.fillStyle="#1b2027",m.fillRect(0,0,2048,128),m.font="700 84px Bahnschrift, Arial Narrow, sans-serif",m.textBaseline="middle",["FROSTLINE DEMOLITION","VARG TYRES","KESTREL","HALDEN STEEL"].forEach((W,at)=>{let Tt=[0,960,1430,1430][at];at!==3&&(m.fillStyle=["#ff5a1f","#e9f0f5","#1c4fa8"][at],m.fillRect(Tt,0,[960,470,618][at],128),m.fillStyle=at===1?"#10151b":"#fff",m.fillText(W,Tt+34,68))}),m.fillStyle="rgba(0,0,0,.35)";for(let W=0;W<500;W++)m.fillRect(i()*2048,128-i()*i()*90,1+i()*22,1+i()*3);let g=new Cn(x);g.colorSpace=Ie,g.wrapS=Rn,g.repeat.set(-12,1),g.anisotropy=8,l(new te(Qe+.35,Qe+.35,2.7,96,1,!0).translate(0,1.35,0),bi({map:g,roughness:.6,side:ge})),l(ys(new en(Qe+.35,.16,6,96).rotateX(Math.PI/2).translate(0,2.75,0),8818068),h);let v=[],y=ys(new en(.36,.16,7,14).rotateX(Math.PI/2),16777215);for(let W=0;W<40;W++){let at=W/40*6.283;if(W%4!==3)for(let Tt=-1;Tt<=1;Tt++)for(let Z=0;Z<3;Z++)v.push([Math.cos(at+Tt*.0135)*(Qe+.05),.16+Z*.3,Math.sin(at+Tt*.0135)*(Qe+.05),0,1,Z===1?12072218:1382170])}u(y,h,v);let _=[];for(let W=0;W<48;W++){let at=W/48*6.283;_.push([Math.cos(at)*(Qe+.6),0,Math.sin(at)*(Qe+.6),-at])}u(me([Bn(.1,5.6,.1,0,2.8,0,5857642),Bn(.06,.05,8.98,0,3.6,0,8094603),Bn(.06,.05,8.98,0,4.5,0,8094603),Bn(.06,.05,8.98,0,5.5,0,8094603)]),h,_);let b=28,w=[];for(let W=0;W<9;W++)w.push(Bn(1.45,.5+W*.85,(Qe+3+W*1.4)*6.283/b*.97,W*1.4,(.5+W*.85)/2+1.2,0,W%2?4936282:3949387));w.push(Bn(.4,6,14,13.4,7.6,0,2764855),Bn(11,.25,16.5,7.6,14.6,0,14673645));for(let W of[-6,6])w.push(Bn(.35,13,.35,13.2,8,W,5857642));let E=[],T=[];for(let W=0;W<b;W++){let at=(W+.5)/b*6.283;E.push([Math.cos(at)*(Qe+3),0,Math.sin(at)*(Qe+3),-at]);for(let Tt=0;Tt<9;Tt++)for(let Z=0;Z<11;Z++)if(i()<.62){let ct=at+((Z+.5)/11-.5)*(6.283/b)*.93,wt=Qe+3+Tt*1.4;T.push([Math.cos(ct)*wt,1.7+Tt*.85,Math.sin(ct)*wt,-ct-Math.PI/2,.9+i()*.25,[13121309,2774934,15330800,2369581,14129700,2845261,8018586][Math.floor(i()*7)]])}}u(me(w),h,E);let S=Ne(new le({vertexColors:!0,roughness:.9}),W=>{W.vertexShader=`uniform float uTime;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 { float k = fract( sin( dot( instanceMatrix[ 3 ].xz, vec2( 12.99, 78.2 ) ) ) * 437.5 ); transformed.y += step( .45, k ) * abs( sin( uTime * ( 3. + k * 3. ) + k * 40. ) ) * .3; }`)},"crowd");u(me([Bn(.44,.75,.26,0,.4,0,16777215),Bn(.23,.25,.23,0,.92,0,13212284)]),S,T,!1);let M=[],A=[Bn(.7,27,.7,0,13.5,0,5068125),Bn(.4,3.2,6.4,-.3,27,0,2304045)];for(let W=0;W<6;W++){let at=W/6*6.283+.5;M.push([Math.cos(at)*(Qe+18),0,Math.sin(at)*(Qe+18),-at])}u(me(A),h,M);let L=[];for(let W=0;W<3;W++)for(let at=0;at<6;at++)L.push(new ne(.08,.7,.8).translate(-.56,26+W,-2.5+at));let U=new be({color:new Pt(9,9.6,11)});u(me(L),U,M,!1);let F=(()=>{let W=[Bn(12,2.5,2.3,0,1.3,0,16777215)];for(let at=0;at<40;at++)for(let Tt of[-1,1])W.push(Bn(.15,2.2,.08,-5.85+at*.3,1.3,Tt*1.18,15132390));for(let at of[-6,6])for(let Tt of[-1.15,1.15])W.push(Bn(.2,2.6,.2,at,1.3,Tt,12105912));return W.push(Bn(12.1,.06,2.4,0,2.6,0,16053492)),me(W)})();u(F,h,t.boxes.filter(W=>!W.kind).map((W,at)=>[W.x,0,W.z,W.w>W.d?0:Math.PI/2,1,[11024158,3104646,4156234,12159530,7173243][at%5]]));let H=new Os([[-.5,0],[.5,0],[.42,.2],[.16,.42],[.11,1.05],[-.11,1.05],[-.16,.42],[-.42,.2]].map(W=>new pt(...W)));u(ys(new fr(H,{depth:7,bevelEnabled:!1}).translate(0,0,-3.5),11120307),h,t.boxes.filter(W=>W.kind).map(W=>[W.x,0,W.z,W.w>W.d?Math.PI/2:0]));let k=new Os([new pt(-5.5,0),new pt(5.5,0),new pt(5.5,1.9)]),j=[ys(new fr(k,{depth:6,bevelEnabled:!1}).translate(0,0,-3).rotateY(-Math.PI/2),5001817)],V=Math.atan(1.9/11);for(let W=0;W<5;W++){let at=-4.4+W*2.2,Tt=new ne(5.8,.03,.7).rotateX(-V).translate(0,(at+5.5)/11*1.9+.015,at);j.push(ys(Tt,14852636))}u(me(j),h,t.ramps.map(W=>[W.x,0,W.z,W.yaw]));let lt=me([ys(new te(.36,.36,1.05,18).translate(0,.53,0),12595226),...[.06,.36,.7,1].map(W=>ys(new en(.365,.022,5,20).rotateX(Math.PI/2).translate(0,W,0),5904912)),ys(new te(.37,.37,.18,18,1,!0).translate(0,.53,0),15254058)]),tt=u(lt,h,t.barrels.map(W=>[W.x-Mn,0,W.z-bn]));return tt.frustumCulled=!1,n.visible=!1,{G:n,floor:p,barrels:tt,vc:h,crowd:T.length}}var Mn,bn,Qe,fa,da,G_,rf,ys,Bn,bo,X_,q_,ll,Vp=Oe(()=>{je();ms();Yn();wi();sa();Yu();sf();Mn=Mi.x,bn=Mi.z,Qe=68,fa=s=>Math.atan2(Math.sin(s),Math.cos(s)),da=D,G_=(s,t)=>Math.sin(s*.11+1.3)+Math.sin(t*.13)+Math.sin((s+t)*.07+2),rf=class{constructor(){this.arena=!0,this.boxes=[],this.barrels=[],this.ramps=[];let t=(e,n,i,r,o,a)=>this.boxes.push({x0:e-i/2,x1:e+i/2,z0:n-r/2,z1:n+r/2,x:e,z:n,w:i,d:r,h:o,kind:a});t(-27,14,2.5,12.2,2.6,0),t(-21,24,12.2,2.5,2.6,0),t(29,19,12.2,2.5,2.6,0),t(30,-23,2.5,12.2,2.6,0),t(-19,-29,12.2,2.5,2.6,0);for(let[e,n]of[[0,34],[0,-36],[47,0],[-46,-6]])t(e,n,e?1:7,e?7:1,1.05,1);for(let[e,n,i]of[[-8,47,Math.PI/2],[10,-50,-Math.PI/2],[49,24,Math.PI],[-50,-24,0],[-6,0,-Math.PI/2]])this.ramps.push({x:e,z:n,yaw:i,y:0,w:6,L:11,h:1.9});for(let[e,n]of[[-31,21],[-24,29],[36,15],[34,-31],[-13,-26],[4,37],[43,5],[-42,-12],[-4,-39],[22,-42]])this.barrels.push({x:e+Mn,z:n+bn,live:!0,t:0})}raw(){return 0}ground(t,e,n){t-=Mn,e-=bn;let i=0,r=G_(t,e)>1.55?1:0,o=ni(t+Mn,e+bn);o>0&&(i=-.27*pe(0,3,o),o>.7&&(r=3));for(let a of this.ramps){let c=t-a.x,l=e-a.z;if(c*c+l*l>60)continue;let h=Math.sin(a.yaw),u=Math.cos(a.yaw),f=c*h+l*u,d=c*u-l*h;Math.abs(d)<a.w/2&&Math.abs(f)<a.L/2&&(i=Math.max(i,(f+a.L/2)/a.L*a.h),r=0)}return n.h=i,n.surf=r,n.rd=99,n}inBuilding(t,e,n){if(t-=Mn,e-=bn,Math.hypot(t,e)>Qe-n)return!0;for(let i of this.boxes)if(!i.kind&&t>i.x0-n&&t<i.x1+n&&e>i.z0-n&&e<i.z1+n)return!0;return!1}blocked(t,e,n){if(t-=Mn,e-=bn,Math.hypot(t,e)>Qe-n-.5)return!0;for(let i of this.boxes)if(t>i.x0-n&&t<i.x1+n&&e>i.z0-n&&e<i.z1+n)return!0;for(let i of this.barrels)if(i.live&&Math.hypot(i.x-Mn-t,i.z-bn-e)<n+.4)return!0;return!1}hit(t,e,n,i){let r=t-Mn,o=e-bn,a=Math.hypot(r,o);a>Qe-n&&i({type:8,y:0,s:1},-r/a,-o/a,1,1+a-Qe+n);for(let c of this.boxes){let l=Q(r,c.x0,c.x1),h=Q(o,c.z0,c.z1),u=r-l,f=o-h,d=Math.hypot(u,f);if(d<1e-4){let p=[r-c.x0,c.x1-r,o-c.z0,c.z1-o],x=p.indexOf(Math.min(...p));i({type:8,y:c.h-6,s:1},[-1,1,0,0][x],[0,0,-1,1][x],1,1+n+p[x])}else d<n&&i({type:8,y:c.h-6,s:1},u,f,d,n)}for(let c of this.barrels)if(c.live){let l=t-c.x,h=e-c.z;Math.hypot(l,h)<n+.42&&(c.bang=!0)}}ray(t,e,n,i,r){t-=Mn,e-=bn;let o=t*n+e*i,a=t*t+e*e-Qe*Qe,c=Math.min(r,-o+Math.sqrt(Math.max(0,o*o-a)));for(let l of this.boxes){if(l.kind)continue;let h=[(l.x0-t)/(n||1e-9),(l.x1-t)/(n||1e-9)],u=[(l.z0-e)/(i||1e-9),(l.z1-e)/(i||1e-9)],f=Math.max(Math.min(...h),Math.min(...u)),d=Math.min(Math.max(...h),Math.max(...u));f<d&&f>0&&f<c&&(c=f)}return c}},ys=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let e=s.attributes.position.count,n=new Float32Array(e*3),i=new Pt(t);for(let r=0;r<e;r++)i.toArray(n,r*3);return s.setAttribute("color",new ee(n,3)),s},Bn=(s,t,e,n,i,r,o)=>ys(new ne(s,t,e).translate(n,i,r),o);bo={gun:{name:"Minigun",ammo:140,color:16761370},rocket:{name:"Rockets",ammo:6,color:16730652},mine:{name:"Mines",ammo:4,color:11558143},fix:{name:"Repair",color:3661962}},X_=["Anvil","Magpie","Grit","Tundra","Rook","Cinder","Sleet"],q_=180,ll=class{constructor(t){this.x=t,this.w=new rf,this.view=W_(t.scene,this.w,t.T);let e=this.view.G,n=t.T,i=h=>({value:new Pt(...h)});this.smoke=new Ws(e,n.puff,300),this.smoke.m.uniforms.col=i([.045,.045,.05]),this.smoke.g=-1.6,this.fire=new Ws(e,n.puff,420),this.fire.m.uniforms.col=i([7,2.3,.45]),this.fire.m.blending=Ns,this.fire.g=-1,this.sparks=new Ws(e,n.puff,260),this.sparks.m.uniforms.col=i([12,6.5,2]),this.sparks.m.blending=Ns,this.sparks.g=9,e.updateMatrixWorld();for(let h of[this.smoke,this.fire,this.sparks])t.scene.add(h.o),h.o.visible=!1;let r=(h,u,f)=>{let d=new Ae(h,u,f);return d.frustumCulled=!1,d.count=0,d.visible=!1,t.scene.add(d),d},o=this.view.vc;this.tr=r(new ne(.05,.05,1).translate(0,0,.5),new be({color:new Pt(9,5.5,1.4)}),48),this.mi=r(ef(),o,24),this.mn=r(nf(),o,32),this.sc=r(new Ue(1,1).rotateX(-Math.PI/2),new be({map:n.blob,blending:zs,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-5}),40),this.sc.renderOrder=53,this.extra=[this.smoke.o,this.fire.o,this.sparks.o,this.tr,this.mi,this.mn,this.sc];let a={gun:tf().center().scale(1.9,1.9,1.9),rocket:ef().center().scale(2.3,2.3,2.3),mine:nf().scale(1.5,1.5,1.5),fix:Hp().scale(1.2,1.2,1.2)},c=["gun","rocket","mine","fix"],l=h=>new Ke({transparent:!0,depthWrite:!1,side:ge,blending:Ns,uniforms:{c:{value:new Pt(h)},t:t.U.uTime},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float t; void main(){ float k = pow( 1. - u.y, 1.8 ) * ( .7 + .3 * sin( u.x * 50.26 + t * 5. ) ); gl_FragColor = vec4( c * 2.4 * k, k ); }"});this.picks=[];for(let h=0;h<12;h++){let u=c[h%4===3?3:h%4],f=h/12*6.283+.13,d=h%2?53:33,p=[Math.cos(f)*d,Math.sin(f)*d],x=bo[u],m=new Ze,g=new Pt(x.color);for(;this.w.blocked(p[0]+Mn,p[1]+bn,2.6)||this.w.ramps.some(y=>Math.hypot(y.x-p[0],y.z-p[1])<8);){let y=Math.atan2(p[1],p[0])+.07,_=Math.hypot(...p);p[0]=Math.cos(y)*_,p[1]=Math.sin(y)*_}m.add(new Jt(new en(1.75,.09,10,56).rotateX(Math.PI/2).translate(0,.12,0),new be({color:g.clone().multiplyScalar(4)})),new Jt(new te(1.75,1.75,1.7,48,1,!0).translate(0,.9,0),l(x.color)));let v=new Jt(a[u],bi({vertexColors:!0,roughness:.35,metalness:.3,emissive:g,emissiveIntensity:.55}));v.castShadow=!0,v.position.y=1.3,m.add(v),m.position.set(p[0]+Mn,0,p[1]+bn),m.visible=!1,t.scene.add(m),this.picks.push({k:u,g:m,ic:v,x:p[0]+Mn,z:p[1]+bn,t:0})}this.f=[],this.on=!1,this.M=new Ht,this.q=new Le,this.e=new Je(0,0,0,"YXZ"),this.p=new da,this.s=new da,this.scars=0,this.hudT=0}show(t){this.on=t,this.view.G.visible=t;for(let e of this.extra)e.visible=t;for(let e of this.picks)e.g.visible=t}spawn(t){let e=t/8*6.283+.35;return[Mn+Math.cos(e)*60,bn+Math.sin(e)*60,-e-Math.PI/2]}start(t,e,n){let i=this.x;this.show(!0),this.left=q_,this.shots=[],this.rockets=[],this.mines=[],this.over=!1,this.feed=[],this.firing=!1,this.count=3.2;for(let a of this.w.barrels)a.live=!0,a.bang=!1;this.barrelMx();for(let a of this.picks)a.t=0;this.sc.count=0,this.scars=0;let r=(a,c,l,h,u)=>({v:a,car:c,kit:Si[l],hp:Si[l].hp,ammo:{gun:0,rocket:0,mine:0},cur:null,cool:0,dead:0,kills:0,name:h,ai:u,ctl:{throttle:0,brake:0,steer:0,hand:!1},safe:2,aim:0,by:null,paint:c.M.paint.color.getHex(),acc:0,think:0,stuck:0,tgt:null,bite:0});this.me=r(t,e,n,"You",!1),this.f=[this.me],t.setSpec(this.spec(e.spec,Si[n])),t.reset(...this.spawn(0));let o=Object.keys(Si);for(let a=0;a<7;a++){let c=i.CARS[(a+1)%i.CARS.length],l=o[a%3],h=i.makeCar(c,i.COLORS[(a*3+1)%8]);qs(h,l),i.scene.add(h.root);let u=new i.Vehicle(this.spec(c,Si[l]),this.w);u.reset(...this.spawn(a+1)),this.f.push(r(u,h,l,X_[a],!0))}}spec(t,e){return{...t,acc:t.acc*e.acc,awd:Math.max(t.awd,.35),grip:t.grip*1.05}}stop(){for(let t of this.f)t.ai&&t.car.dispose();this.f=[],this.show(!1)}scale(t){for(let e of[this.smoke,this.fire,this.sparks])e.m.uniforms.h.value=t}hurt(t,e,n){if(!(t.dead||t.safe>0||this.over||e<=0)&&(t.hp-=e*(1-t.kit.armor)*(t.ai?1:.62),n&&n!==t&&(t.by=n),t.ai||(this.flash=1),t.hp<=0)){t.hp=0,t.dead=4;let i=n&&n!==t?n:t.by;i&&i.kills++,this.say(i?`${i.name} wrecked ${t.name==="You"?"you":t.name}`:`${t.name} wrecked`),this.boom(t.v.x,.7,t.v.z,null,.6),t.v.vy=6.5,t.v.y+=.15,t.v.r+=(Math.random()-.5)*5,t.car.M.paint.color.setHex(723724);for(let r of["head","tail"])t.car.M[r].emissiveIntensity=0;i===this.me?(this.x.flash("Wrecked",1),this.x.sound.beep(990,.25)):t===this.me&&this.x.flash("You are wrecked",2.5)}}say(t){this.feed.unshift([t,5]),this.feed.length=Math.min(4,this.feed.length)}boom(t,e,n,i,r=1){let o=this.x,a=Math.hypot(t-this.me.v.x,n-this.me.v.z),c=()=>Math.random()-.5;o.sound.boom&&o.sound.boom(Q(1.2-a/90)),o.shake(Q(1-a/32)*r);for(let u=0;u<22;u++)this.fire.emit(t+c()*1.5,e+c(),n+c()*1.5,c()*13,Math.random()*7,c()*13,1.1+Math.random()*1.3,.9,.35+Math.random()*.4);for(let u=0;u<16;u++)this.smoke.emit(t+c()*2,e+Math.random(),n+c()*2,c()*6,1.5+Math.random()*3,c()*6,1.6+Math.random()*1.6,.6,1.4+Math.random()*1.4);for(let u=0;u<26;u++)this.sparks.emit(t,e,n,c()*26,3+Math.random()*11,c()*26,.09,1,.5+Math.random()*.7);let l=this.scars++%40;this.sc.count=Math.min(40,this.scars);let h=4.5*r+1.5;this.sc.setMatrixAt(l,this.M.compose(this.p.set(t,.04,n),this.q.setFromEuler(this.e.set(0,Math.random()*6,0)),this.s.set(h,1,h))),this.sc.instanceMatrix.needsUpdate=!0;for(let u of this.f){let f=u.v.x-t,d=u.v.z-n,p=Math.hypot(f,d),x=8*r;if(p>x||u.dead)continue;let m=1-p/x,g=p>.1?f/p:1,v=p>.1?d/p:0;u.v.vx+=g*m*11*r,u.v.vz+=v*m*11*r,u.v.vy+=m*4.5*r,u.v.r+=(Math.random()-.5)*3*m,o.crumple(u.car,u.v.yaw,-g*1.1,-v*1.6,g,v,15*m,0),this.hurt(u,66*m*r,i)}for(let u of this.w.barrels)u.live&&Math.hypot(u.x-t,u.z-n)<6*r&&(u.bang=!0,u.by=i)}barrelMx(){this.w.barrels.forEach((t,e)=>this.view.barrels.setMatrixAt(e,this.M.makeScale(1,1,1).setPosition(t.x-Mn,t.live?0:-5,t.z-bn))),this.view.barrels.instanceMatrix.needsUpdate=!0}lock(t,e,n){let i=null,r=1e9;for(let o of this.f){if(o===t||o.dead)continue;let a=o.v.x-t.v.x,c=o.v.z-t.v.z,l=Math.hypot(a,c),h=Math.abs(fa(Math.atan2(a,c)-t.v.yaw));if(l>n||h>e+1.2/l||this.w.ray(t.v.x,t.v.z,a/l,c/l,l)<l-.5)continue;let u=l*(.4+h);u<r&&(r=u,i=o)}return i}shoot(t){if(t.dead||!t.cur||t.cool>0||this.count>0)return;let e=t.v,n=t.lock,i=this.x,r=Q(1-Math.hypot(e.x-this.me.v.x,e.z-this.me.v.z)/80),o=e.yaw+t.aim,a=Math.sin(o),c=Math.cos(o),l=e.y+t.car.spec.H+.3;if(t.cur==="gun"){t.cool=.075;let h=o+(Math.random()-.5)*(t.ai?.1:.035),u=Math.sin(h),f=Math.cos(h),d=this.w.ray(e.x,e.z,u,f,85),p=null;for(let v of this.f){if(v===t||v.dead)continue;let y=v.v.x-e.x,_=v.v.z-e.z,b=y*u+_*f;b>0&&b<d&&Math.abs(y*f-_*u)<1.25&&(d=b,p=v)}for(let v of this.w.barrels){let y=v.x-e.x,_=v.z-e.z,b=y*u+_*f;v.live&&b>0&&b<d&&Math.abs(y*f-_*u)<.5&&(d=b,p=null,v.hp=(v.hp??5)-1,v.hp<=0&&(v.bang=!0,v.by=t))}let x=e.x+u*d,m=e.z+f*d,g=p?p.v.y+.6:.8;this.shots.length<48&&this.shots.push([e.x+a*1.3,l,e.z+c*1.3,x,g,m,.055]);for(let v=0;v<3;v++)this.sparks.emit(x-u,g,m-f,-u*5+(Math.random()-.5)*7,2+Math.random()*3,-f*5+(Math.random()-.5)*7,.06,1,.3);this.fire.emit(e.x+a*1.35,l,e.z+c*1.35,e.vx+a*4,0,e.vz+c*4,.28,.9,.06),p&&(this.hurt(p,2.3,t),Math.random()<.22&&i.crumple(p.car,p.v.yaw,-u*.95,-f*1.4,u,f,3.2,0)),i.sound.shot&&i.sound.shot(r)}else if(t.cur==="rocket"){t.cool=.7,this.rockets.push({x:e.x+a*1.6,y:l,z:e.z+c*1.6,yaw:o,t:3,by:t,tgt:n}),i.sound.whoosh&&i.sound.whoosh(r);for(let h=0;h<6;h++)this.smoke.emit(e.x-a,l,e.z-c,-a*5,.5,-c*5,.6,.35,.8)}else t.cool=.6,this.mines.push({x:e.x-Math.sin(e.yaw)*3.2,z:e.z-Math.cos(e.yaw)*3.2,t:.7,by:t,life:45}),this.mines.length>32&&this.mines.shift();--t.ammo[t.cur]<=0&&(t.ammo[t.cur]=0,t.cur=["rocket","gun","mine"].find(h=>t.ammo[h]>0)||null)}swap(t=this.me){let e=["gun","rocket","mine"],n=e.indexOf(t.cur);for(let i=1;i<4;i++)if(t.ammo[e[(n+i)%3]]>0){t.cur=e[(n+i)%3];return}}think(t,e){let n=t.v,i=t.ctl;if(t.think-=e,t.dead||this.count>0){i.throttle=0,i.brake=0,i.hand=!0;return}if(i.hand=!1,t.think<=0||!t.goal||t.goal.v&&t.goal.v.dead||t.goal.k&&t.goal.t>0){t.think=2.5+Math.random()*2.5;let x=m=>this.picks.filter(g=>g.t<=0&&m(g.k)).sort((g,v)=>Math.hypot(g.x-n.x,g.z-n.z)-Math.hypot(v.x-n.x,v.z-n.z))[0];t.goal=t.hp<t.kit.hp*.35&&x(m=>m==="fix")||!t.cur&&x(m=>m!=="fix")||this.f.filter(m=>m!==t&&!m.dead).sort((m,g)=>Math.hypot(m.v.x-n.x,m.v.z-n.z)*(.6+Math.random())-Math.hypot(g.v.x-n.x,g.v.z-n.z)*(.6+Math.random()))[0]}let r=t.goal;if(!r)return;let o=r.v||r,a=r.v?.3:0,c=o.x+(o.vx||0)*a,l=o.z+(o.vz||0)*a,h=Math.hypot(c-n.x,l-n.z),u=Math.atan2(c-n.x,l-n.z),f=0;for(let x of[0,.3,-.3,.65,-.65,1.1,-1.1,1.7,-1.7]){f=x;let m=!0;for(let g of[3.5,6.5,5+n.speed*.75])if(g<h+2&&this.w.blocked(n.x+Math.sin(u+x)*g,n.z+Math.cos(u+x)*g,1.7)){m=!1;break}if(m)break}let d=fa(u+f-n.yaw),p=Q(24-Math.abs(d)*13,7,24);t.stuck=n.speed<1.3?t.stuck+e:Math.max(0,t.stuck-e*2),t.stuck>.9&&(t.rev=1.1),t.rev=Math.max(0,(t.rev||0)-e),t.rev&&(t.stuck=0),i.throttle=t.rev?0:n.speed<p?1:0,i.brake=t.rev?1:n.speed>p+5?.8:0,i.steer=Q(d*2.4,-1,1)*(t.rev?-1:1),t.cur==="mine"?this.f.some(x=>x!==t&&!x.dead&&Math.hypot(x.v.x-n.x,x.v.z-n.z)<11&&Math.abs(fa(Math.atan2(x.v.x-n.x,x.v.z-n.z)-n.yaw))>2.2)&&this.shoot(t):t.lock&&Math.random()<(t.cur==="gun"?.75:e*1.6)&&this.shoot(t)}collide(t,e){let n=t.v,i=e.v;if(Math.hypot(n.x-i.x,n.z-i.z)>6||Math.abs(n.y-i.y)>1.6)return;let r=Math.sin(n.yaw),o=Math.cos(n.yaw),a=Math.sin(i.yaw),c=Math.cos(i.yaw);for(let l of[1.35,-1.35])for(let h of[1.35,-1.35]){let u=n.x+r*l-i.x-a*h,f=n.z+o*l-i.z-c*h,d=Math.hypot(u,f)||.01;if(d>2)continue;let p=u/d,x=f/d,m=(2-d)/2;n.x+=p*m,n.z+=x*m,i.x-=p*m,i.z-=x*m;let g=n.vx,v=n.vz,y=-(g*p+v*x),_=i.vx*p+i.vz*x,b=n.impulse(p,x,l,-.35,r,o,i.vx,i.vz);if(i.impulse(-p,-x,h,-.35,a,c,g,v),b<2)continue;this.x.crumple(t.car,n.yaw,r*l-p*.95,o*l-x*.95,p,x,b,0),this.x.crumple(e.car,i.yaw,a*h+p*.95,c*h+x*.95,-p,-x,b,0);let w=(b-1.5)*1.7,E=Q(.5+(y-_)/(2*b+.1));this.hurt(e,w*t.kit.ram*(.35+E*(l>0?1:.5)),t),this.hurt(t,w*e.kit.ram*(.35+(1-E)*(h>0?1:.5)),e);for(let T=0;T<Math.min(12,b);T++)this.sparks.emit(i.x+a*h+p,.6,i.z+c*h+x,(Math.random()-.5)*10,2+Math.random()*4,(Math.random()-.5)*10,.07,1,.45);this.x.sound.thump(Q(b/14)*Q(1-Math.hypot(n.x-this.me.v.x,n.z-this.me.v.z)/60))}}update(t,e,n){let i=this.x,r=this.f,o=this.me;if(this.count>0){let c=Math.ceil(this.count);this.count-=t;let l=Math.ceil(this.count);c!==l&&(i.flash(l>0?String(l):"Fight!",.9),i.sound.beep(l>0?440:880,.2))}else this.over||(this.left-=t);this.firing=e;for(let c of r){let l=c.v;c.cool-=t,c.safe-=t,c.lock=c.dead?null:this.lock(c,c.cur==="rocket"?.5:.42,75);let h=c.lock,u=h?Q(fa(Math.atan2(h.v.x+h.v.vx*.05-l.x,h.v.z+h.v.vz*.05-l.z)-l.yaw),-.6,.6):0;if(c.aim+=Q(u-c.aim,-5*t,5*t),c.dead){if(c.dead-=t,Math.random()<t*26&&this.smoke.emit(l.x,l.y+.9,l.z,(Math.random()-.5)*1.5,2.4,(Math.random()-.5)*1.5,1.1,.5,1.8),Math.random()<t*30&&this.fire.emit(l.x+(Math.random()-.5)*1.3,l.y+.7,l.z+(Math.random()-.5)*2,0,1.6,0,.7,.7,.5),c.dead<=0){c.dead=0,c.hp=c.kit.hp,c.by=null,c.ammo={gun:0,rocket:0,mine:0},c.cur=null,c.safe=2,c.goal=null,c.car.repair(),c.car.M.paint.color.setHex(c.paint);let f=0,d=-1;for(let p=0;p<8;p++){let x=this.spawn(p),m=Math.min(...r.filter(g=>g!==c).map(g=>Math.hypot(g.v.x-x[0],g.v.z-x[1])));m>d&&(d=m,f=p)}l.reset(...this.spawn(f)),l.hits.length=0,c.ai||i.snap()}}else{c.hp<c.kit.hp*.4&&Math.random()<t*14&&this.smoke.emit(l.x+Math.sin(l.yaw)*1.3,l.y+.9,l.z+Math.cos(l.yaw)*1.3,l.vx*.3,1.6,l.vz*.3,.6,.4,1.2);for(let f of this.picks)if(f.t<=0&&Math.hypot(f.x-l.x,f.z-l.z)<2.7){if(f.k==="fix"&&c.hp>=c.kit.hp)continue;f.t=11,c.goal=null,f.k==="fix"?(c.hp=Math.min(c.kit.hp,c.hp+60),c.hp>c.kit.hp*.9&&c.car.repair()):(c.ammo[f.k]=Math.min(bo[f.k].ammo*2,c.ammo[f.k]+bo[f.k].ammo),c.cur=f.k),c.ai||(i.flash(bo[f.k].name,.9),i.sound.beep(740,.12))}}if(c.ai)for(this.think(c,t),c.acc=Math.min(c.acc+t,.1);c.acc>=1/120;)c.acc-=1/120,l.step(1/120,c.ctl);for(let f of l.hits)f[4]>6&&this.hurt(c,(f[4]-6)*1.4,null),c.ai&&i.crumple(c.car,l.yaw,...f);c.ai&&(l.hits.length=0,l.bump=l.landed=0)}for(let c=0;c<r.length;c++)for(let l=c+1;l<r.length;l++)this.collide(r[c],r[l]);e&&!this.over&&this.shoot(o);let a=!1;for(let c of this.w.barrels)c.bang&&c.live?(c.live=c.bang=!1,c.t=18,c.hp=5,a=!0,this.boom(c.x,.6,c.z,c.by||null,.85),c.by=null):!c.live&&(c.t-=t)<=0&&r.every(l=>Math.hypot(l.v.x-c.x,l.v.z-c.z)>6)&&(c.live=!0,c.bang=!1,a=!0);a&&this.barrelMx();for(let c of this.rockets){c.t-=t,c.tgt&&!c.tgt.dead&&(c.yaw+=Q(fa(Math.atan2(c.tgt.v.x-c.x,c.tgt.v.z-c.z)-c.yaw),-2*t,2*t)),c.y=rt(c.y,.8,Math.min(1,t*3));let l=Math.sin(c.yaw),h=Math.cos(c.yaw),u=3;for(let f=0;f<u&&c.t>0;f++)if(c.x+=l*52*t/u,c.z+=h*52*t/u,this.w.inBuilding(c.x,c.z,.2))c.t=-1,this.boom(c.x-l*.8,c.y,c.z-h*.8,c.by,.9);else for(let d of r)if(d!==c.by&&!d.dead&&Math.hypot(d.v.x-c.x,d.v.z-c.z)<1.7){c.t=-1,this.boom(c.x,c.y,c.z,c.by);break}c.t>0&&(this.smoke.emit(c.x-l*.6,c.y,c.z-h*.6,0,.3,0,.32,.4,.9),this.fire.emit(c.x-l*.5,c.y,c.z-h*.5,-l*6,0,-h*6,.3,.9,.1))}this.rockets=this.rockets.filter(c=>c.t>0);for(let c of this.mines)c.t-=t,c.life-=t,c.t<0&&r.some(l=>!l.dead&&Math.hypot(l.v.x-c.x,l.v.z-c.z)<2.3)&&(c.life=-1,this.boom(c.x,.3,c.z,c.by,.9));this.mines=this.mines.filter(c=>c.life>0);for(let c of this.picks){c.t-=t;let l=c.t<=0;c.g.visible=l,l&&(c.ic.rotation.y=n*1.8,c.ic.position.y=1.3+Math.sin(n*2.2+c.x)*.14)}for(let c of this.feed)c[1]-=t;if(this.feed=this.feed.filter(c=>c[1]>0),this.flash=Math.max(0,(this.flash||0)-t*3),this.left<=0&&!this.over){this.over=!0;let c=this.rank(),l=c.indexOf(o)+1;i.done(l,o.kills,c)}}rank(){return[...this.f].sort((t,e)=>e.kills-t.kills||e.hp-t.hp)}draw(t){for(let n of this.f){n.ai&&this.x.poseV(n.car,n.v);let i=n.car;i.gun.visible=n.cur==="gun"&&!n.dead,i.pod.visible=n.cur==="rocket"&&!n.dead,i.turret.rotation.y=n.aim,n.ai&&!n.dead&&(i.M.tail.emissiveIntensity=n.ctl.brake?5:.8,i.M.head.emissiveIntensity=4)}let e=0;this.shots=this.shots.filter(n=>(n[6]-=t)>-t);for(let n of this.shots){let i=n[3]-n[0],r=n[4]-n[1],o=n[5]-n[2],a=Math.hypot(i,r,o);this.tr.setMatrixAt(e++,this.M.compose(this.p.set(n[0],n[1],n[2]),this.q.setFromEuler(this.e.set(-Math.asin(r/a),Math.atan2(i,o),0)),this.s.set(1,1,a)))}this.tr.count=e,this.tr.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.rockets.slice(0,24))this.mi.setMatrixAt(e++,this.M.compose(this.p.set(n.x,n.y,n.z),this.q.setFromEuler(this.e.set(0,n.yaw,n.t*9)),this.s.set(1.2,1.2,1.2)));this.mi.count=e,this.mi.instanceMatrix.needsUpdate=!0,e=0;for(let n of this.mines)this.mn.setMatrixAt(e++,this.M.makeTranslation(n.x,0,n.z));this.mn.count=e,this.mn.instanceMatrix.needsUpdate=!0,this.smoke.update(t),this.fire.update(t),this.sparks.update(t)}hud(t,e,n){let i=this.me,r=n("#marks");if(!r.children.length)for(let a=0;a<7;a++)r.insertAdjacentHTML("beforeend",'<div class="mk"><b></b><i><u></u></i></div>');if(this.f.slice(1).forEach((a,c)=>{let l=r.children[c],h=this.p.set(a.v.x,a.v.y+2.1,a.v.z),u=h.distanceTo(e.position);h.project(e);let f=!a.dead&&h.z<1&&Math.abs(h.x)<1.1&&u<90;l.style.display=f?"":"none",f&&(l.style.transform=`translate(${(h.x+1)/2*innerWidth}px,${(1-h.y)/2*innerHeight}px) translate(-50%,-100%)`,l.classList.toggle("lock",i.lock===a&&!!i.cur),l.lastChild.firstChild.style.transform=`scaleX(${a.hp/a.kit.hp})`,l.firstChild.textContent!==a.name&&(l.firstChild.textContent=a.name))}),n("#hurt").style.opacity=this.flash*.7,(this.hudT+=t)<.08)return;this.hudT=0;let o=i.cur&&bo[i.cur];n("#hp").style.transform=`scaleX(${i.hp/i.kit.hp})`,n("#hp").classList.toggle("low",i.hp<i.kit.hp*.35),n("#wname").textContent=i.dead?`Back in ${Math.ceil(i.dead)}`:o?o.name:"No weapon",n("#wammo").textContent=o&&!i.dead?i.ammo[i.cur]:"",n("#fire").disabled=!o||!!i.dead,n("#whint").textContent=o?["gun","rocket","mine"].filter(a=>i.ammo[a]>0).length>1?"Q switches weapon":"E or left click to fire":"Drive into a glowing circle",n("#feed").innerHTML=this.feed.map(a=>`<p>${a[0]}</p>`).join(""),n("#board").innerHTML=this.rank().slice(0,5).map(a=>`<li${a===i?' class="me"':""}><span>${a.name}</span><b>${a.kills}</b></li>`).join("")}map(t,e){let n=this.me.v,i=e/95;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-1,0,7),t.fillStyle="#20262d",t.fill(),t.clip(),t.translate(e/2,e*.62),t.rotate(n.yaw+Math.PI),t.scale(i,i),t.translate(-n.x+Mn,-n.z+bn),t.fillStyle="#59626d",t.beginPath(),t.arc(0,0,Qe,0,7),t.fill(),t.fillStyle="#1d5b72",t.beginPath(),t.arc(Mi.px,Mi.pz,Mi.r*.86,0,7),t.fill(),t.fillStyle="#c9b8a4";for(let o of this.w.boxes)t.fillRect(o.x0,o.z0,o.w,o.d);let r=(o,a,c,l)=>{t.fillStyle=l,t.beginPath(),t.arc(o-Mn,a-bn,c,0,7),t.fill()};for(let o of this.picks)o.t<=0&&r(o.x,o.z,1.9,"#"+bo[o.k].color.toString(16).padStart(6,"0"));for(let o of this.f)o!==this.me&&!o.dead&&(r(o.v.x,o.v.z,2.7,"#111"),r(o.v.x,o.v.z,2,"#fff"));t.restore()}}});var hl,Gp=Oe(()=>{je();hl=class{constructor(t,e,n,i,r){this.r=t,this.scene=e,this.U=n,this.rate=r,this.on=!0,this.face=0,this.credit=0,this.full=!0,this.rt=new ro(i,{type:Xe,generateMipmaps:!0,minFilter:xn}),this.none=new ro(4),this.cc=new Yo(.4,2600,this.rt),this.cc.coordinateSystem=t.coordinateSystem,this.cc.updateCoordinateSystem(),n.tDyn.value=this.rt.texture}update(t,e,n,i,r){let o=this.U;if(o.uDyn.value=this.on?1:0,!this.on){this.full=!0;return}this.credit+=this.rate;let a=this.full?6:Math.floor(this.credit);if(this.credit%=1,!a)return;this.full=!1;let c=o.uRefl.value,l=this.r.getRenderTarget(),h=i.map(f=>f.visible),u=r.map(f=>f.count);for(i.forEach(f=>{f.visible=!1}),r.forEach(f=>{f.count=Math.min(f.count,160)}),o.uRefl.value=0,o.tDyn.value=this.none.texture,o.uDyn.value=0,this.cc.position.set(t,e,n),this.cc.updateMatrixWorld(!0);a--;){let f=this.face;this.face=(f+1)%6,this.rt.texture.generateMipmaps=a===0,this.r.setRenderTarget(this.rt,f),this.r.clear(),this.r.render(this.scene,this.cc.children[f])}i.forEach((f,d)=>{f.visible=h[d]}),r.forEach((f,d)=>{f.count=u[d]}),o.uRefl.value=c,this.r.setRenderTarget(l),o.tDyn.value=this.rt.texture,o.uDyn.value=1}}});var ul,Wp=Oe(()=>{je();ul=class extends Ic{constructor(t){super(t),this.type=Xe}parse(t){let o=function(T,S){switch(T){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},h=`
`,u=function(T,S,M){S=S||1024;let L=T.pos,U=-1,F=0,H="",k=String.fromCharCode.apply(null,new Uint16Array(T.subarray(L,L+128)));for(;0>(U=k.indexOf(h))&&F<S&&L<T.byteLength;)H+=k,F+=k.length,L+=128,k+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(L,L+128)));return-1<U?(M!==!1&&(T.pos+=F+U+1),H+k.slice(0,U)):!1},f=function(T){let S=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,F={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,k;for((T.pos>=T.byteLength||!(H=u(T)))&&o(1,"no header found"),(k=H.match(S))||o(3,"bad initial token"),F.valid|=1,F.programtype=k[1],F.string+=H+`
`;H=u(T),H!==!1;){if(F.string+=H+`
`,H.charAt(0)==="#"){F.comments+=H+`
`;continue}if((k=H.match(M))&&(F.gamma=parseFloat(k[1])),(k=H.match(A))&&(F.exposure=parseFloat(k[1])),(k=H.match(L))&&(F.valid|=2,F.format=k[1]),(k=H.match(U))&&(F.valid|=4,F.height=parseInt(k[1],10),F.width=parseInt(k[2],10)),F.valid&2&&F.valid&4)break}return F.valid&2||o(3,"missing format specifier"),F.valid&4||o(3,"missing image size specifier"),F},d=function(T,S,M){let A=S;if(A<8||A>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);A!==(T[2]<<8|T[3])&&o(3,"wrong scanline width");let L=new Uint8Array(4*S*M);L.length||o(4,"unable to allocate buffer space");let U=0,F=0,H=4*A,k=new Uint8Array(4),j=new Uint8Array(H),V=M;for(;V>0&&F<T.byteLength;){F+4>T.byteLength&&o(1),k[0]=T[F++],k[1]=T[F++],k[2]=T[F++],k[3]=T[F++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=A)&&o(3,"bad rgbe scanline format");let lt=0,tt;for(;lt<H&&F<T.byteLength;){tt=T[F++];let at=tt>128;if(at&&(tt-=128),(tt===0||lt+tt>H)&&o(3,"bad scanline data"),at){let Tt=T[F++];for(let Z=0;Z<tt;Z++)j[lt++]=Tt}else j.set(T.subarray(F,F+tt),lt),lt+=tt,F+=tt}let W=A;for(let at=0;at<W;at++){let Tt=0;L[U]=j[at+Tt],Tt+=A,L[U+1]=j[at+Tt],Tt+=A,L[U+2]=j[at+Tt],Tt+=A,L[U+3]=j[at+Tt],U+=4}V--}return L},p=function(T,S,M,A){let L=T[S+3],U=Math.pow(2,L-128)/255;M[A+0]=T[S+0]*U,M[A+1]=T[S+1]*U,M[A+2]=T[S+2]*U,M[A+3]=1},x=function(T,S,M,A){let L=T[S+3],U=Math.pow(2,L-128)/255;M[A+0]=mr.toHalfFloat(Math.min(T[S+0]*U,65504)),M[A+1]=mr.toHalfFloat(Math.min(T[S+1]*U,65504)),M[A+2]=mr.toHalfFloat(Math.min(T[S+2]*U,65504)),M[A+3]=mr.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=f(m),v=g.width,y=g.height,_=d(m.subarray(m.pos),v,y),b,w,E;switch(this.type){case Nn:E=_.length/4;let T=new Float32Array(E*4);for(let M=0;M<E;M++)p(_,M*4,T,M*4);b=T,w=Nn;break;case Xe:E=_.length/4;let S=new Uint16Array(E*4);for(let M=0;M<E;M++)x(_,M*4,S,M*4);b=S,w=Xe;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:v,height:y,data:b,header:g.string,gamma:g.gamma,exposure:g.exposure,type:w}}setDataType(t){return this.type=t,this}load(t,e,n,i){function r(o,a){switch(o.type){case Nn:case Xe:o.colorSpace=Bi,o.minFilter=We,o.magFilter=We,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,r,n,i)}}});async function Xp(){let s=window.ASSETS;if(!s)return null;let t={};await Promise.all(["snow","rock","asphalt","bark"].map(async e=>{let[n,i,r]=await Promise.all(s[e].map(Y_)),o=1024,a=of(i,o),c=of(r,o),l=new Uint8Array(o*o*4);for(let h=0;h<l.length;h+=4)l[h]=a[h],l[h+1]=255-a[h+1],l[h+2]=c[h+1],l[h+3]=c[h];t[e]={pack:fl(new ds(l,o,o)),map:fl(new yn(n),!0),normalMap:fl(new yn(i)),orm:fl(new yn(r)),raw:e==="asphalt"?{d:of(n,512),p:l}:null}})),t.hdr={};for(let e in s.hdr)t.hdr[e]=$_(s.hdr[e]);return t}function $_(s){let t=new ul;t.setDataType(Nn);let{data:e,width:n,height:i}=t.parse(s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength)),r=0,o=0,a=0,c=0,l=0,h=[0,0,0],u=0;for(let p=0;p<i/2;p++)for(let x=0;x<n;x++){let m=(p*n+x)*4,g=e[m]+e[m+1]+e[m+2];if(g>r&&(r=g,o=x,a=p),c+=Math.min(g/3,4),l++,p>i*.47){for(let v=0;v<3;v++)h[v]+=Math.min(e[m+v],4);u++}}let f=new Uint16Array(n*i*4);for(let p=0;p<f.length;p++)f[p]=mr.toHalfFloat(Math.min(e[p],60));let d=new ds(f,n,i,An,Xe);return d.wrapS=Rn,d.magFilter=d.minFilter=We,d.needsUpdate=!0,{tex:d,phi:((o+.5)/n-.5)*Math.PI*2,el:(.5-(a+.5)/i)*Math.PI,mean:c/l,horizon:h.map(p=>p/u)}}var Y_,of,fl,qp=Oe(()=>{je();Wp();Y_=s=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("texture failed to decode")),n.src=s}),of=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(s,0,0,t,t),n.getImageData(0,0,t,t).data},fl=(s,t)=>(s.wrapS=s.wrapT=Rn,s.anisotropy=8,s.magFilter=We,s.minFilter=xn,s.generateMipmaps=!0,t&&(s.colorSpace=Ie),s.needsUpdate=!0,s)});var dl,Yp=Oe(()=>{dl=class{start(){if(this.c){this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=this.g=t.createGain();e.gain.value=.5,e.connect(t.destination),this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.eng=t.createGain(),this.eng.gain.value=0,this.lp.connect(this.eng),this.eng.connect(e),this.osc=[["sawtooth",.5,.4],["square",.25,.22],["sawtooth",1.01,.2],["triangle",2,.15]].map(([o,a,c])=>{let l=t.createOscillator(),h=t.createGain();return l.type=o,h.gain.value=c,l.connect(h),h.connect(this.lp),l.start(),[l,a]});let n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),i=n.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;let r=(o,a,c)=>{let l=t.createBufferSource(),h=t.createBiquadFilter(),u=t.createGain();return l.buffer=n,l.loop=!0,h.type=o,h.frequency.value=a,h.Q.value=c,u.gain.value=0,l.connect(h),h.connect(u),u.connect(e),l.start(),[u,h]};this.wind=r("lowpass",500,.3),this.tyre=r("bandpass",900,.8)}update(t,e,n){if(!this.c)return;let i=this.c.currentTime,r=45+t.rpm*190;for(let[o,a]of this.osc)o.frequency.setTargetAtTime(r*a*1.5,i,.03);this.lp.frequency.setTargetAtTime(260+t.rpm*1500+e*900,i,.05),this.eng.gain.setTargetAtTime(n?.1+e*.13:0,i,.06),this.wind[0].gain.setTargetAtTime(n?Math.min(.3,t.speed*t.speed*6e-5):.01,i,.1),this.wind[1].frequency.setTargetAtTime(300+t.speed*14,i,.1),this.tyre[0].gain.setTargetAtTime(n&&!t.air?Math.min(.3,t.slip*.5+(t.surf===1?t.speed*.003:0)):0,i,.05),this.tyre[1].frequency.setTargetAtTime(t.surf===0?1100:t.surf===1?420:2300,i,.05)}siren(t){if(this.c){if(!this.sr){if(!t)return;let e=this.c.createOscillator(),n=this.c.createOscillator(),i=this.c.createGain();this.sr=this.c.createGain(),this.sr.gain.value=0,e.type="triangle",e.frequency.value=900,n.frequency.value=.45,i.gain.value=330,n.connect(i),i.connect(e.frequency),e.connect(this.sr),this.sr.connect(this.g),e.start(),n.start()}this.sr.gain.setTargetAtTime(t*.16,this.c.currentTime,.15)}}beep(t,e=.15){if(!this.c)return;let n=this.c.createOscillator(),i=this.c.createGain(),r=this.c.currentTime;n.frequency.value=t,i.gain.setValueAtTime(.16,r),i.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(i),i.connect(this.g),n.start(),n.stop(r+e)}burst(t,e,n,i,r){if(!this.c||r<.02)return;let o=this.c,a=o.currentTime,c=o.createBufferSource(),l=o.createBiquadFilter(),h=o.createGain();if(!this.nb){this.nb=o.createBuffer(1,o.sampleRate,o.sampleRate);let u=this.nb.getChannelData(0);for(let f=0;f<u.length;f++)u[f]=Math.random()*2-1}c.buffer=this.nb,l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(n,a+i),h.gain.setValueAtTime(r,a),h.gain.exponentialRampToValueAtTime(.001,a+i),c.connect(l),l.connect(h),h.connect(this.g),c.start(a,Math.random()*.4),c.stop(a+Math.min(i,.58))}shot(t){this.burst("bandpass",2600,500,.08,t*.5)}whoosh(t){this.burst("bandpass",500,2200,.5,t*.5)}boom(t){this.burst("lowpass",1800,60,.58,t*1.3),this.thump(t)}knock(t,e){if(this.burst("bandpass",e?1900:700,e?420:160,e?.22:.12,t*.8),e&&this.c){let n=this.c.currentTime,i=this.c.createOscillator(),r=this.c.createGain();i.type="triangle",i.frequency.value=340+Math.random()*420,r.gain.setValueAtTime(t*.12,n),r.gain.exponentialRampToValueAtTime(8e-4,n+.45),i.connect(r),r.connect(this.g),i.start(n),i.stop(n+.5)}}thump(t){if(!this.c)return;let e=this.c.createOscillator(),n=this.c.createGain(),i=this.c.currentTime;e.frequency.setValueAtTime(120,i),e.frequency.exponentialRampToValueAtTime(35,i+.2),n.gain.setValueAtTime(t*.6,i),n.gain.exponentialRampToValueAtTime(.001,i+.25),e.connect(n),n.connect(this.g),e.start(),e.stop(i+.3)}}});var IM=m0(()=>{je();_r();vp();wi();Gu();Mp();Ep();Ap();Pp();Yu();Lp();Dp();Up();sa();Np();Bp();Vp();sf();Gp();qp();Yp();Yn();var mt=s=>document.querySelector(s),En=s=>[...document.querySelectorAll(s)],uf={low:{name:"Low",scale:.6,shadow:1024,taps:4,refl:.22,rip:160,cube:64,rate:.5,near:65,far:520,detail:.6,ao:5,vol:6,mb:4,snow:700,fancy:!1,samples:0},medium:{name:"Medium",scale:.8,shadow:1024,taps:6,refl:.32,rip:224,cube:96,rate:1,near:90,far:700,detail:.8,ao:7,vol:9,mb:6,snow:1500,fancy:!0,samples:0},high:{name:"High",scale:1,shadow:2048,taps:9,refl:.5,rip:256,cube:160,rate:2,near:130,far:950,detail:1.1,ao:10,vol:16,mb:8,snow:2600,fancy:!0,samples:0},ultra:{name:"Ultra",scale:1.25,shadow:4096,taps:14,refl:.75,rip:384,cube:256,rate:3,near:170,far:1300,detail:1.5,ao:14,vol:26,mb:12,snow:4e3,fancy:!0,samples:4}},ff={free:{name:"Free roam",text:"Drive anywhere: forest roads, mountain passes, open ice. Sedans share the road."},loop:{name:"Frostline Loop",text:"The full perimeter road past all four lakes. 1 lap.",path:"loop",laps:1,alat:8.2},forest:{name:"Black Spruce Sprint",text:"Point to point through the deep forest.",path:"forest",laps:1,alat:7.6},city:{name:"Frosthaven Street GP",text:"Three laps between the towers. Right-angle corners.",path:"city",laps:3,alat:6.4},ice:{name:"Frozen Lake GP",text:"Two laps on bare ice. Brake early, slide long.",path:"ice",laps:2,alat:2.7},trial:{name:"Time trial",text:"The forest road, alone against the ghost of your best run.",path:"forest",laps:1,alat:7.6,solo:!0},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",mode:90},demo:{name:"Demolition arena",text:"Eight armoured cars, one closed arena, three minutes. Drive through the glowing circles for a minigun, rockets or mines, then wreck the rest.",mode:180,arena:!0},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",mode:120}},_s={race:{name:"Race",text:"Five rivals, first to the line.",maps:["city","loop","forest","ice"]},trial:{name:"Time trial",text:"Alone against the ghost of your best run.",maps:["forest","loop","city","ice"]},free:{name:"Free roam",text:"The whole open world, no clock. Traffic shares the road.",maps:["city","loop","forest","ice"]},drift:{name:"Ice drift",text:"90 seconds. Hold long slides to build a multiplier.",maps:["ice"]},chase:{name:"Police chase",text:"Escape the Frosthaven police for two minutes.",maps:["city"]},demo:{name:"Demolition",text:"Eight armoured cars, three minutes. Drive through the glowing circles for a minigun, rockets or mines.",maps:["arena"]}},xa={city:{name:"Frosthaven City",text:"Towers, shops and right-angle corners."},loop:{name:"Lake Loop",text:"The long perimeter road past all four lakes."},forest:{name:"Black Spruce Forest",text:"Fast sweepers through deep forest."},ice:{name:"Frozen Lake",text:"Bare ice. Brake early, slide long."},arena:{name:"Demolition Arena",text:"A walled bowl with ramps, barrels and a crowd."}},xe=(()=>{try{return JSON.parse(localStorage.frostline||"{}")}catch{return{}}})(),bs=()=>{try{localStorage.frostline=JSON.stringify(xe)}catch{}},Ar=s=>`${Math.floor(s/60)}:${(s%60).toFixed(2).padStart(5,"0")}`,Ti=(s,t)=>(mt("#loadtext").textContent=s,mt("#loadbar").style.transform=`scaleX(${t})`,new Promise(e=>setTimeout(e,20))),Sn="race",kn="city",$i=null,ws=!1,Ri="home",ze,ye,re,Wt,yf,_f,Ks,Rr,Zi,wn,Ys,To,ii,Es,ft={},nn,Yi,Xi,Xt,_e,Ki="dawn",Pe="menu",ri="city",Gn=[],Mt=null,$s=0,Tr=1,qi=0,ml=0,df=60,gl=.6,Ln=0,Ji=0,oi=new dl,Vn={},si={throttle:0,brake:0,steer:0,hand:!1},js=D,$p=new js,wo=new js,ve=new js,Ai=new js,pf={reflections:1,shadows:1,sss:1,normals:1,particles:1,ao:1,vol:1,blur:1,bloom:1,grade:1,dynamic:1,ripples:1},af=0,Zp=0,On,tn=null,Ms=Si[xe.kit]?xe.kit:"brawler",Zs=0,So=0,Js=Ve.map((s,t)=>t).sort((s,t)=>jc.indexOf(Ve[s].cls)-jc.indexOf(Ve[t].cls)||s-t);async function Z_(){await Ti("Starting the renderer",.05),ze=new pc({canvas:mt("#view"),antialias:!1,powerPreference:"high-performance"}),ze.outputColorSpace=Bi,ze.toneMapping=Di,ze.info.autoReset=!1;let s=ze.getContext(),t=s.getExtension("WEBGL_debug_renderer_info"),e=t?s.getParameter(t.UNMASKED_RENDERER_WEBGL):"";Yi=new URLSearchParams(location.search).get("q")||xe.quality||(/Intel.*(HD|UHD)|SwiftShader|Basic Render|Mali|Adreno/i.test(e)?"low":/RTX|RX [67]/i.test(e)?"high":"medium"),uf[Yi]||(Yi="medium"),nn=uf[Yi],yp(nn.taps),ye=new zi,ye.fog=new mc(16777215,5e-4),re=new gn(58,1,.3,5200),await Ti("Painting snow, rock, ice and asphalt",.15),await Ti("Unpacking photo textures and skies",.18);let i=await Xp();ft.hdr=i?i.hdr:{},Xi=xp(i),await Ti("Raising mountains and freezing lakes",.35),Wt=new Wc,await Ti("Planting the forest",.55),Wt.scatter(),await Ti("Building terrain",.65),_f=new Yc(ye,Wt,Xi),Ks=new $c(ze,ye,Wt,Xi,In),Rr=new Zc(ze,ye,Wt,Xi),Rr.near=nn.near,Rr.far=nn.far,wp(ye,Wt,Xi,ft),ft.city=new nl(ye,Wt,Xi,i),await Ti("Raising pylons, turbines and jetties",.72),ft.props=new sl(ye,Wt,nn.detail),ft.rip=new Vc(ze,In,nn.rip),ft.floes=new Gc(ye,ft.props.mat,on(5)),ft.dyn=new hl(ze,ye,In,nn.cube,nn.rate),ft.open=ye.children.slice(),await Ti("Building the demolition arena",.76),On=Wt,await Ti("Lighting the sky",.8),yf=new qc(ze,ye),wn=new Dc(16777215,3),wn.castShadow=!0,wn.shadow.mapSize.set(nn.shadow,nn.shadow),wn.shadow.bias=-.0012,wn.shadow.normalBias=.05;let r=wn.userData.ext=Yi==="low"?48:64;Object.assign(wn.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:420}),ye.add(wn,wn.target),ze.shadowMap.enabled=!0,ze.shadowMap.type=Ru,ze.shadowMap.autoUpdate=!1,Ys=new Lc(15003391,0,110,.5,.65,1.3),ye.add(Ys,Ys.target),To=new Qc(ye,nn.snow),ii=new Ws(ye,Xi.puff,Yi==="low"?220:420),Es=new tl(ye),Zi=new el(ze,nn),ft.blob=new Ae(new Ue(1,1).rotateX(-Math.PI/2),new be({map:Xi.blob,blending:zs,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),12),ft.blob.frustumCulled=!1,ft.blob.renderOrder=54,ft.blob.count=0,ye.add(ft.blob),ft.gates=new Ae(new te(.13,.13,3.4,8).translate(0,1.7,0),new be({color:new Pt(6,1.5,.15)}),120),ft.gates.count=0,ft.gates.frustumCulled=!1,ye.add(ft.gates),ft.arch=J_(),ft.arch.visible=!1,ye.add(ft.arch),ft.brk=new cl(ye,Wt,ft.city,ft.props,ft.gates,{spray:ii,sound:oi,eye:()=>re.position}),tn=new ll({scene:ye,T:Xi,U:In,CARS:Ve,COLORS:Gs,makeCar:Mr,Vehicle:wr,poseV:wl,crumple:El,sound:oi,flash:Ci,shake:o=>{Zs=Math.max(Zs,o)},snap:()=>{ft.snapCam=!0,Es.clear()},done:aM}),await Ti("Opening the garage",.86),$i=new ol(ze,ye,Xi,Js,o=>Mr(Ve[o],Ve[o].color,{fancy:nn.fancy})),Ln=Q(xe.car|0,0,Ve.length-1),Ji=xe.color??-1,Ki=Hi[xe.time]?xe.time:"dawn",Xt=new wr(Ve[Ln],Wt),ft.map=K_(),Mf(),ya(Ki),CM(),Jp(),addEventListener("resize",Jp),_l(),await Ti("Warming up shaders",.95),Sf(performance.now(),!0),mt("#load").classList.add("gone"),ml=performance.now(),requestAnimationFrame(c0)}function J_(){let s=new Ze,t=new le({color:1382428,roughness:.6}),e=document.createElement("canvas");e.width=1024,e.height=96;let n=e.getContext("2d");t.onBeforeCompile=o=>{o.uniforms.uSoft=In.uSoft},n.fillStyle="#e2460f",n.fillRect(0,0,1024,96),n.fillStyle="#fff",n.font="700 68px Bahnschrift, Arial Narrow, sans-serif",n.textAlign="center",n.fillText("FROSTLINE  START / FINISH",512,71);let i=new Cn(e);i.colorSpace=Ie;for(let o of[-1,1]){let a=new Jt(new ne(.5,7,.5),t);a.position.set(o*8.2,3,0),a.castShadow=!0,s.add(a)}let r=new Jt(new ne(17,1.5,.4),t);r.position.y=6.2,r.castShadow=!0,s.add(r);for(let o of[-1,1]){let a=new Jt(new Ue(16.4,1.3),new be({map:i}));a.position.set(0,6.2,o*.22),a.rotation.y=o<0?Math.PI:0,s.add(a)}return s}function K_(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),i=Oi/256;for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=a*i-Nt,l=o*i-Nt,h=Wt.raw(c,l),u=(Wt.raw(c-14,l-14)-Wt.raw(c+14,l+14))*2.2,f=(o*256+a)*4,d=Wt.dens[Math.round(o*i/4)*ae+Math.round(a*i/4)]/255,p=h<0?[74,138,160]:[Q(128-u-d*42,40,225),Q(140-u-d*30,50,232),Q(152-u-d*40,60,240)];n.data.set([...p,255],f)}e.putImageData(n,0,0),e.fillStyle="#123f52";for(let[o,a,c]of vr)e.beginPath(),e.arc((o+Nt)/i,(a+Nt)/i,c*.86/i,0,7),e.fill();e.strokeStyle="#1a1e24",e.lineWidth=2.4;for(let o of Wt.roads){e.beginPath();for(let a=0;a<=o.n;a++){let c=a%o.n*2;if(a===o.n&&!o.closed)break;e.lineTo((o.a[c]+Nt)/i,(o.a[c+1]+Nt)/i)}e.stroke()}let r=o=>(o+Nt)/i;e.fillStyle="#59626d",e.fillRect(r(zt.x0),r(zt.z0),(zt.x1-zt.x0)/i,(zt.z1-zt.z0)/i),e.fillStyle="#c9b8a4";for(let o of Wt.boxes)o.solid&&e.fillRect(r(o.x0),r(o.z0),(o.x1-o.x0)/i,(o.z1-o.z0)/i);return t}var j_=s=>Ji<0?Ve[s].color:Gs[Ji];function Mf(){_e&&_e.dispose();let s=Ve[Ln];_e=Mr(s,j_(Ln),{player:!0,fancy:!0,hi:!0}),ye.add(_e.root),ri==="demo"&&qs(_e,Ms),Xt.setSpec(s),xe.car=Ln,xe.color=Ji,bs()}function ya(s){Ki=s;let t=Hi[s];ft.sunD=yf.set(t,ft.hdr[s]).clone(),wn.color.setRGB(...t.sun),wn.intensity=t.sunI,ye.fog.color.setRGB(...t.fog),ye.fog.density=t.fogD,Ks.dirty=!0;let e=.32+.1*t.sunI;In.uSnowLit.value.setRGB(rt(t.zen[0]+t.hor[0],t.sun[0],.5)*e*(t.night>.5?.3:1.2),rt(t.zen[1]+t.hor[1],t.sun[1],.5)*e*(t.night>.5?.35:1.2),rt(t.zen[2]+t.hor[2],t.sun[2],.6)*e*(t.night>.5?.4:1.2)),ft.lamp=t.night>.5?1:s==="dusk"?.45:0,ft.city.setNight(t.night>.5?1:s==="dusk"?.55:0),ft.window.color.setRGB(...ft.lamp?[3.2,1.5,.45]:[.9,.5,.2]),Wt.arena&&Q_(),ft.look=null,Wt.garage&&(ft.sunD=$i.light(ye,wn),ft.look=$i.look,ft.lamp=0),xe.time=s,bs(),En("[data-time]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===s))}function Q_(){Hi[Ki].night>.5?ye.environmentIntensity*=4.5:Ki==="dusk"&&(ye.environmentIntensity*=1.4)}function Jp(){let s=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,Yi==="ultra"?2:1);ze.setPixelRatio(e),ze.setSize(s,t,!1),re.aspect=s/t,re.updateProjectionMatrix(),yl(Tr)}function yl(s){Tr=s;let t=ze.domElement.width*nn.scale*s,e=ze.domElement.height*nn.scale*s;Zi.resize(t,e,nn.samples),Ks.resize(ze.domElement.width*nn.refl,ze.domElement.height*nn.refl),To.m.uniforms.h.value=ii.m.uniforms.h.value=e,tn&&tn.scale(e)}var Kp=260,pa=class{constructor(t,e,n,i,r,o,a,c=1){this.car=Mr(t,e,{fancy:nn.fancy}),ye.add(this.car.root),this.path=n,this.s=i,this.lat=this.base=r,this.dir=c,this.skill=o,this.o={},this.q={},this.done=0,this.spec=t,this.ctl={throttle:0,brake:0,steer:0,hand:!0},this.ph=new wr({...t,acc:rt(t.acc,11,.6),top:rt(t.top,92,.6),grip:1.16,ice:1.3,awd:.4,drift:.8},On),this.prof=n.speeds(a*o,5.2*Math.min(1,a/7),Math.min(t.top*.9,a>0?82:20)),this.n=0,this.side=0,this.sideT=0,this.stuck=0,this.rev=0,this.far=!1,this.fv=0,this.brk=!1,this.put(0)}get x(){return this.ph.x}get z(){return this.ph.z}get y(){return this.ph.y}get yaw(){return this.ph.yaw}get v(){return this.far?this.fv:this.ph.speed}line(t,e,n){let i=this.path;return i.at(i.closed?t:Q(t,0,i.len-1),n),n.yaw+=this.dir<0?Math.PI:0,n.x+=Math.cos(n.yaw)*e,n.z-=Math.sin(n.yaw)*e,n}put(t){let e=this.line(this.s,this.lat,this.o),n=this.ph;n.reset(e.x,e.z,e.yaw),n.vx=Math.sin(e.yaw)*t,n.vz=Math.cos(e.yaw)*t,n.speed=n.vF=t,this.stuck=this.rev=0,this.idx=Math.round(this.s/this.path.step)}step(t,e,n){let i=Math.hypot(this.x-re.position.x,this.z-re.position.z);if((this.far?i<Kp:i>Kp+40)&&(this.far=!this.far,this.far?this.fv=this.ph.speed:this.put(this.fv)),this.n--<=0&&(this.n=3,this.think(t*4,e,n)),this.far){let r=this.want;this.fv+=Q(r-this.fv,-7*t,this.ph.s.acc*.7*Math.min(1,24/Math.max(8,this.fv))*t),this.s+=this.fv*t*this.dir,!Mt&&this.path.closed&&(this.s=(this.s+this.path.len)%this.path.len);return}this.ph.step(t,this.ctl)}think(t,e,n){let i=this.path,r=this.ph,o=this.ctl,a=this.v,c=0;if(this.far){let U=this.line(this.s,this.lat,this.o);r.x=U.x,r.z=U.z,r.yaw=U.yaw,r.y=0}else{let U=this.idx,F=1e9;for(let V=-6;V<=14;V++){let lt=this.idx+V*this.dir,tt=i.i(lt),W=Math.hypot(i.p[tt*2]-r.x,i.p[tt*2+1]-r.z);W<F&&(F=W,U=lt)}c=F;let H=i.i(U),k=i.yaw[H],j=(r.x-i.p[H*2])*Math.sin(k)+(r.z-i.p[H*2+1])*Math.cos(k);if(this.idx=U,this.s=(i.closed?U:Q(U,0,i.n-1))*i.step+Q(j,-i.step,i.step),!Mt&&i.closed){let V=i.len;(this.s<0||this.s>=V)&&(this.s=(this.s%V+V)%V,this.idx=Math.round(this.s/i.step))}}let l=e?this.prof[i.i(Math.round((this.s+this.dir*(3+a*.16))/i.step))]:0;Mt&&(l*=Q(1+(Mt.dist-this.s)/900,.88,1.08),this.done&&(l*=.45),!i.closed&&this.s>i.len-26-a*1.6&&(l=0));let h=Math.sin(r.yaw),u=Math.cos(r.yaw),f=null,d=1e9,p=(U,F,H,k)=>{let j=U-r.x,V=F-r.z,lt=j*h+V*u,tt=j*u-V*h;lt>1&&lt<9+a*.7&&Math.abs(tt)<2.6&&lt<d&&(H<a+2||lt<9)&&(d=lt,f=[tt,H])};p(Xt.x,Xt.z,Xt.speed);for(let U of n)U!==this&&p(U.x,U.z,Math.cos(U.yaw-r.yaw)*U.v);this.sideT-=t,f?(Mt&&this.sideT<=0&&(this.side=Math.abs(f[0])>.5?-Math.sign(f[0]):this.lat>0?-1:1,this.sideT=1.4),d<6.5+a*(Mt?.1:.5)&&(!Mt||Math.abs(f[0])<1.7)&&(l=Math.min(l,Math.max(0,f[1]*(d<6?.9:.98))))):this.sideT<=0&&(this.side=0);let x=Mt?i===On.paths.ice?6:4.4:3,m=i.curv[i.i(Math.round((this.s+this.dir*(8+a*.7))/i.step))]*this.dir,g=Mt?Q((this.side?this.lat+this.side*3:this.base*.7)+Q(m*90,-1.8,1.8),-x,x):this.base;if(this.lat+=Q(g-this.lat,-2.6*t,2.6*t)*Q(a/8),this.want=l,this.far)return;let v=r.surf===2,y=this.line(this.s+this.dir*Q(1.5+a*(v?.3:.2),2,16),this.lat,this.q),_=U=>Math.atan2(Math.sin(U),Math.cos(U)),b=this.line(this.s,0,this.o),w=(r.x-b.x)*Math.cos(b.yaw)-(r.z-b.z)*Math.sin(b.yaw),E=a>4&&r.vF>0?Math.atan2(r.vx,r.vz):r.yaw,T=_(y.yaw-r.yaw),S=a>4&&r.vF>0?Math.atan2(r.vS,r.vF):0,M=rt(.62,.1,Math.pow(Q(a/62),.62))*(v?1.25:1),A=Math.atan(this.spec.wb*y.curv*this.dir)+_(y.yaw-E)*(v?1.1:.9)+Math.atan((this.lat-w)*(v?1.1:1.5)/(a+5));o.steer=Q((A-.62*Q(S,-.6,.6))/M,-1,1),Math.abs(T)>.6&&(l=Math.min(l,11)),Math.abs(this.lat-w)>3.5&&(l*=.9);let L=l-a;if(o.throttle=L>0?Q(L*.6,.12,1):0,o.brake=L<-1.2?Q(-L*(v?.12:.22),0,v?.6:1):0,o.hand=!e,this.brk=o.brake>.1||!e,e&&l>3&&r.speed<1.4?this.stuck+=t:r.speed>4&&(this.stuck=0),this.stuck>1.1&&this.rev<=0&&(this.rev=1.3,this.stuck+=.6),this.rev>0&&(this.rev-=t,o.throttle=0,o.brake=1,o.steer=-Math.sign(T||1)*.8),this.done&&!i.closed){o.steer=0,o.throttle=0,o.brake=1,this.brk=!0;return}(this.stuck>4.5||c>32)&&(this.stuck=this.rev=0,this.lat=this.base,this.put(4))}draw(){let t=this.ph,e=this.car;for(let i of t.hits)El(e,t.yaw,...i);t.hits.length=0,t.bump=t.landed=0;let n=Math.hypot(this.x-re.position.x,this.z-re.position.z);if(e.root.visible=n<900,!!e.root.visible){if(n>62?e.far(!0):n<52&&e.far(!1),this.far){let i=On.ground(t.x,t.z,this.q).h,r=On.ground(t.x+Math.sin(t.yaw)*2,t.z+Math.cos(t.yaw)*2,this.q).h;bf(e,t.x,i,t.z,t.yaw,Math.atan((r-i)/2),0,0,0,0)}else wl(e,t);e.M.tail.emissiveIntensity=this.brk?5:.8,e.M.head.emissiveIntensity=ft.lamp?9:3}}dispose(){this.car.dispose()}},tM=new Le,eM=new Je(0,0,0,"YXZ");function bf(s,t,e,n,i,r,o,a,c,l,h=0){s.root.position.set(t,e,n),s.root.quaternion.setFromEuler(eM.set(-r,i,h)),s.body.rotation.set(a,0,o);for(let u of s.wheels){let f=u.userData;u.rotation.y=f.front?l:0,f.spin.rotation.x=c}}function i0(){Gn.forEach(s=>s.dispose()),Gn=[]}function nM(){if(!ft.spot){let s=1e9,t=0,e=0;for(let n=0;n<6.28;n+=.05)for(let i=280;i<470;i+=6){let r=-350+Math.cos(n)*i,o=250+Math.sin(n)*i,a=On.raw(r,o),c=Math.abs(a+1.4)+Math.abs(n-.6)*.8;c<s&&(s=c,t=r,e=o)}ft.spot=[t,e,Math.atan2(-350-t,250-e)+.9]}_a(On),Xt.reset(...ft.spot),ft.snapCam=!0}function wf(){let s=Wt.garage;_a($i.w,$i.floor),Xt.reset($i.bayX(Js.indexOf(Ln)),xs,.5),s||(ft.snapCam=!0,Ml=0),ft.dyn.full=!0}function _l(){r0(),_e.repair(),Xt.hits.length=0,mt("[data-panel=settings]").prepend(mt("#settings")),Pe="menu",Mt=null,i0(),ft.brk.reset(),On.extra=[],ft.gates.count=0,ft.arch.visible=!1,Es.clear(),ws=!1,mt("#menu").hidden=!1,mt("#hud").hidden=!0,mt("#pause").hidden=!0,mt("#result").hidden=!0,Cr("home")}function ma(s){r0(),ft.brk.reset(),On.extra=[],_e.repair(),Xt.hits.length=0,xa[s]?va("race",s):va(s,kn),ri=s;let t=s==="trial"?{...ff[kn],solo:!0,laps:1}:ff[s];_a(On),qs(_e,s==="demo"?Ms:null),i0(),Mt=null,oi.start(),mt("#menu").hidden=mt("#pause").hidden=mt("#result").hidden=!0,mt("#hud").hidden=!1,mt("#msg").textContent="",Es.clear(),ft.snapCam=!0,document.activeElement&&document.activeElement.blur(),ft.gates.count=0,ft.arch.visible=!1;let e={};if(s==="free"){let n=Wt.paths.loop,i=Wt.paths.city;Wt.paths[kn].at(kn==="forest"?60:30,e),Xt.reset(e.x-Math.cos(e.yaw)*3,e.z+Math.sin(e.yaw)*3,e.yaw);let o=Ve.filter(c=>c.sedan),a=o.length;for(let c=0;c<6;c++){let l=c%2,h=new pa(o[c%a],Gs[(c*3+2)%8],n,n.len*(.72+.03+c*.045+(c>3?.3:0))%n.len,-3,.6+.05*c,4,l?-1:1);h.prof=h.prof.map(u=>Math.min(u,19+c)),Gn.push(h)}for(let c=0;c<3;c++){let l=new pa(o[(c+1)%a],Gs[(c*3+4)%8],i,i.len*(.12+c*.3),-3,.8,4);l.prof=l.prof.map(h=>Math.min(h,11)),Gn.push(l)}Pe="drive",mt("#racebox").hidden=!0,Ci("Free roam",2)}else if(t.mode)cM(s,t);else{let n=Wt.paths[t.path],i=n.closed?70:30;n.at(i-6,e),Xt.reset(e.x+Math.cos(e.yaw)*-2.4,e.z+Math.sin(e.yaw)*2.4,e.yaw),Mt={e:t,p:n,laps:t.laps,idx:e.i,dist:i-6,t:0,start:i+34,count:3.99,finish:0,off:0,lap:1},Mt.end=n.closed?Mt.start+n.len*t.laps:n.len-30,t.solo&&iM();let r=Ve[Ln],o=Ve.filter(f=>f!==r).sort((f,d)=>Math.abs(f.top-r.top)-Math.abs(d.top-r.top));for(let f=0;f<(t.solo?0:5);f++)Gn.push(new pa(o[f%o.length],Gs[(f*3+1)%8],n,i+.5+f*6.5,f%2?-2.4:2.4,.9+.035*(f*2%5),t.alat));let a=new Ht,c={},l=t.path==="ice"?8.5:7.6,h=0,u=t.path==="ice"?26:n.len/55;for(let f=Mt.start;f<Math.min(n.len,Mt.end+1)&&h<118;f+=u){n.at(f,e);for(let d of[-1,1]){let p=e.x+Math.cos(e.yaw)*l*d,x=e.z-Math.sin(e.yaw)*l*d;ft.gates.setMatrixAt(h++,a.makeScale(1,t.path==="ice"?.35:.5,1).setPosition(p,Wt.ground(p,x,c).h-.1,x))}}ft.gates.count=h,ft.gates.instanceMatrix.needsUpdate=!0,ft.brk.setGates(h),n.at(Mt.start,e),s0(e),Pe="count",mt("#racebox").hidden=!1}}function s0(s){ft.arch.visible=!0,ft.arch.position.set(s.x,Wt.ground(s.x,s.z,{}).h-.3,s.z),ft.arch.rotation.y=s.yaw}var Qs=null,sn=null,Pn=[];function r0(){Qs=null,Wt.arena&&oM();for(let s of Pn)s.car.dispose();Pn=[],sn&&sn.car&&sn.car.dispose(),sn=null,oi.siren(0),mt("#pos").style.fontSize=""}function iM(){if(sn={rec:[],play:xe[vl()]&&xe[vl()].d,t:0,n:0},sn.play){sn.car=Mr(Ve[xe[vl()].c]||Ve[0],10476799);for(let s of Object.values(sn.car.M))s.transparent=!0,s.opacity=.32,s.depthWrite=!1;sn.car.root.traverse(s=>{s.castShadow=!1}),ye.add(sn.car.root)}}function sM(){let s=Xt,t=(c,l)=>Math.round(c*l)/l;!Mt.finish&&Mt.t>=sn.n*.2&&(sn.n++,sn.rec.push(t(s.x,10),t(s.y,100),t(s.z,10),t(s.yaw,1e3)));let e=sn.play;if(!e)return;let n=Mt.t/.2,i=Math.min(e.length/4-2,Math.floor(n)),r=Q(n-i),o=i*4,a=o+4;bf(sn.car,rt(e[o],e[a],r),rt(e[o+1],e[a+1],r),rt(e[o+2],e[a+2],r),e[o+3]+Math.atan2(Math.sin(e[a+3]-e[o+3]),Math.cos(e[a+3]-e[o+3]))*r,0,0,0,n*9,0)}function _a(s,t){if(Wt!==s){if(Wt===On)for(let e of ft.open)e.userData.show=e.visible,e.visible=!1;if(Wt.garage&&$i.show(!1),Wt=Xt.w=s,s===On){for(let e of ft.open)e.visible=e.userData.show;Rr.last.set(1e9,0)}s.garage&&$i.show(!0),Ks.arena=t||null,ya(Ki),ft.dyn.full=!0,Es.clear()}}function rM(){_a(tn.w,tn.view.floor),tn.start(Xt,_e,Ms),mt("#demo").hidden=!1,mt("#racebox").hidden=!1,ft.dyn.full=!0,ft.snapCam=!0,So=Xt.yaw}function oM(){let s=tn.me;s&&s.car.M.paint.color.setHex(s.paint),tn.stop(),_a(On),Xt.setSpec(Ve[Ln]),_e.gun&&(_e.gun.visible=_e.pod.visible=!1),mt("#demo").hidden=!0}function aM(s,t,e){let n=xe.best_kills||0;t>n&&(xe.best_kills=t,bs()),xl(s===1?"Last word: you won":`Finished ${s} of ${e.length}`,`${t} wrecked`,t>n?"New personal best":`Best ${n}. ${e[0].name} led with ${e[0].kills}.`)}function cM(s,t){let e={};Qs={k:s,left:t.mode,score:0,chain:0,mult:1,heat:0,next:4,trail:[],tn:0},mt("#racebox").hidden=!1,mt("#pos").style.fontSize="52px",Pe="drive",s==="demo"?rM():s==="drift"?(Xt.reset(-420,300,1.2),Xt.vx=Math.sin(1.2)*13,Xt.vz=Math.cos(1.2)*13,Ci("Drift!",1.5)):(Wt.paths.city.at(40,e),Xt.reset(e.x,e.z,e.yaw),Ci("Run!",1.5))}function xl(s,t,e){Pe="done",mt("#rtitle").textContent=s,mt("#rtime").textContent=t,mt("#rbest").textContent=e,mt("#result").hidden=!1}function lM(s){let t=Xt,e=Qs;if(e.k==="demo"){tn.update(s,pM(),qi),mt("#rt").textContent=Ar(Math.max(0,tn.left)),mt("#pos").textContent=tn.me?tn.me.kills:0,mt("#lap").textContent="wrecked";return}if(e.left-=s,mt("#rt").textContent=Ar(Math.max(0,e.left)),e.k==="drift"){let i=t.speed>4&&t.vF>0?Math.abs(Math.atan2(t.vS,t.vF)):0;if(i>.16&&i<1.5&&!t.air&&t.surf===2?(e.chain+=i*t.speed*s*22,e.hold=.9,e.mult=1+Math.min(4,Math.floor(e.chain/350))):e.chain&&(e.hold-=s)<=0&&(e.score+=Math.round(e.chain*e.mult),Ci(`+${Math.round(e.chain*e.mult)}`,1),e.chain=0,e.mult=1),t.hits.length&&(e.chain=0,e.mult=1),mt("#pos").textContent=e.score,mt("#lap").textContent=e.chain?`Slide ${Math.round(e.chain)} x${e.mult}`:"Slide to score",e.left<=0){e.score+=Math.round(e.chain*e.mult);let o=xe.best_score||0;e.score>o&&(xe.best_score=e.score,bs()),xl("Time up",String(e.score),e.score>o?"New high score":`Best ${o}`)}return}if((e.tn+=s)>.12&&(e.tn=0,e.trail.push(t.x,t.z),e.trail.length>700)){e.trail.splice(0,2);for(let i of Pn)i.ti=Math.max(0,i.ti-2)}(e.next-=s)<0&&Pn.length<4&&(e.next=24,hM(),Ci(Pn.length>1?"More units":"Police!",1.4));let n=1e9;for(let i of Pn)uM(i,s),n=Math.min(n,Math.hypot(i.v.x-t.x,i.v.z-t.z));if(e.heat=Q(e.heat+(n<7.5&&t.speed<4?s/3:-s/2)),mt("#pos").textContent=`${Pn.length} unit${Pn.length===1?"":"s"}`,mt("#lap").textContent=e.heat>.02?`Busted ${Math.round(e.heat*100)}%`:n<1e8?`Nearest ${Math.round(n)} m`:"Get moving",oi.siren(Pn.length?Q(1-n/130):0),e.heat>=1){let i=ff.chase.mode-e.left;oi.siren(0),xl("Busted",Ar(i),"You were boxed in. Keep moving.")}else e.left<=0&&(oi.siren(0),xl("You got away",`${Pn.length} units`,`Damage ${Math.round(_e.damage*100)}%`))}function hM(){let s=Qs.trail,t=Math.max(0,s.length-90-Pn.length*8)&-2,e=Ve[4-Pn.length%2],n={v:new wr({...e,acc:e.acc*1.08,grip:e.grip*1.08,ice:1.3,awd:.45,drift:.8},Wt),car:Mr(e,15922422),ti:t,stuck:0,ctl:{}},i=new Ze;n.red=new be,n.blue=new be;for(let[o,a]of[[-1,n.red],[1,n.blue]]){let c=new Jt(new ne(.5,.12,.24),a);c.position.set(o*.28,e.H+.07,(e.cabin[1]+e.cabin[2])/2),i.add(c)}n.car.body.add(i),new be().dispose(),ye.add(n.car.root),Pn.push(n),o0(n,t)}function o0(s,t){let e=Qs.trail,n=e[t],i=e[t+1],r=Math.min(e.length-2,t+6);s.v.reset(n,i,r>t?Math.atan2(e[r]-n,e[r+1]-i):Xt.yaw),s.ti=t,s.stuck=0}function uM(s,t){let e=s.v,n=Xt,i=Qs.trail,r=Math.hypot(n.x-e.x,n.z-e.z),o,a;if(r<26)o=n.x+n.vx*.35,a=n.z+n.vz*.35,s.ti=Math.max(0,i.length-2);else{for(;s.ti<i.length-2&&Math.hypot(i[s.ti]-e.x,i[s.ti+1]-e.z)<7+e.speed*.4;)s.ti+=2;o=i[s.ti]??n.x,a=i[s.ti+1]??n.z}let c=Math.atan2(o-e.x,a-e.z)-e.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let l=r<26?n.speed+7:Q(34-Math.abs(c)*30,9,44);s.stuck=e.speed<1.5&&r>9?s.stuck+t:0;let h=s.stuck>.8&&s.stuck<2.2,u=s.ctl;for(u.throttle=!h&&e.speed<l?1:0,u.brake=h||e.speed>l+4?1:0,u.steer=Q(c*2.6,-1,1)*(h?-1:1),u.hand=!1,(s.stuck>3.2||r>260)&&o0(s,Math.max(0,i.length-80)&-2),s.acc=Math.min((s.acc||0)+t,.1);s.acc>=1/120;)s.acc-=1/120,e.step(1/120,u);for(let d of e.hits)El(s.car,e.yaw,...d);e.hits.length=0,e.bump=e.landed=0,wl(s.car,e);let f=Math.sin(qi*14)>0;s.red.color.setRGB(...f?[9,.3,.2]:[.25,.02,.02]),s.blue.color.setRGB(...f?[.02,.03,.25]:[.3,.8,11]),s.car.M.head.emissiveIntensity=ft.lamp?9:3;for(let d of Pn)if(d!==s){let p=e.x-d.v.x,x=e.z-d.v.z,m=Math.hypot(p,x)||.01;m<2.6&&(e.x+=p/m*(2.6-m)*.5,e.z+=x/m*(2.6-m)*.5)}}function wl(s,t){bf(s,t.x,t.y,t.z,t.yaw,t.pitch,0,0,t.wheelRot,t.steer,t.roll),s.wheels.forEach((e,n)=>{e.position.y=e.userData.base+t.wh[n].off})}var mf=0;function Ci(s,t=1.2){mt("#msg").textContent=s,mt("#msg").classList.add("on"),mf=t}function fM(){let s={};if(Wt.arena){if(!tn.me.dead&&Xt.speed<6){let t=Math.atan2(3e3-Xt.x,3e3-Xt.z);Xt.reset(Xt.x+Math.sin(t)*2,Xt.z+Math.cos(t)*2,t),ft.snapCam=!0}return}if(Mt)Mt.p.at(Mt.dist,s),Xt.reset(s.x,s.z,s.yaw);else{let t=1e9,e;for(let n of[Wt.paths.loop,Wt.paths.forest,Wt.paths.link])for(let i=0;i<n.n;i+=2){let r=Math.hypot(n.p[i*2]-Xt.x,n.p[i*2+1]-Xt.z);r<t&&(t=r,e=[n.p[i*2],n.p[i*2+1],n.yaw[i]])}Xt.reset(...e)}Es.clear(),ft.snapCam=!0}function dM(s){let t=Mt.p;if(Pe==="count"){let r=Math.ceil(Mt.count);Mt.count-=s;let o=Math.ceil(Mt.count);(r!==o||!Mt.said)&&(Mt.said=1,o>0&&(Ci(String(o),1),oi.beep(440))),Mt.count<=0&&(Pe="drive",Ci("GO",1),oi.beep(880,.4));return}Mt.finish||(Mt.t+=s);let e=Mt.idx,n=1e9;for(let r=-12;r<=24;r++){let o=t.i(Mt.idx+r),a=Math.hypot(t.p[o*2]-Xt.x,t.p[o*2+1]-Xt.z);a<n&&(n=a,e=Mt.idx+r)}if(t.closed||(e=Q(e,0,t.n-1)),n<34?(Mt.dist+=(e-Mt.idx)*t.step,Mt.idx=e,Mt.off=0):Mt.off+=s,Mt.off>1.5)mt("#warn").hidden=!1;else{let r=t.at(Mt.dist,{}),o=Math.cos(r.yaw-Xt.yaw);mt("#warn").hidden=!(o<-.5&&Xt.speed>5)}mt("#warn").textContent=Mt.off>1.5?"Off the course. Press R to return.":"Wrong way";for(let r of Gn)!r.done&&r.s>=Mt.end-(t.closed?0:4)&&(r.done=Mt.t);Mt.pos=1+Gn.filter(r=>Mt.finish?r.done&&r.done<Mt.finish:r.s>Mt.dist).length;let i=Q(Math.floor((Mt.dist-Mt.start)/t.len)+1,1,Mt.laps);if(i>Mt.lap&&(Mt.lap=i,Ci(i===Mt.laps?"Final lap":`Lap ${i}`),oi.beep(660,.25)),!t.closed&&Mt.dist>500&&!Mt.moved&&(Mt.moved=1,s0(t.at(Mt.end,{}))),!Mt.finish&&Mt.dist>=Mt.end){Mt.finish=Mt.t;let r=gf(),o=xe[r],a=!o||Mt.t<o;a&&(xe[r]=Mt.t,sn&&(xe[vl()]={c:Ln,d:sn.rec}),bs()),mt("#rtitle").textContent=Mt.e.solo?"Run complete":Mt.pos===1?"You won":`Finished ${["","1st","2nd","3rd","4th","5th","6th"][Mt.pos]}`,mt("#rtime").textContent=Ar(Mt.t),mt("#rbest").textContent=a?"New personal best":`Best ${Ar(o)}`,setTimeout(()=>{Mt&&Mt.finish&&(mt("#result").hidden=!1)},1600),oi.beep(990,.6)}}addEventListener("keydown",s=>{if(!(s.repeat&&!/Arrow|Space/.test(s.code))){if(Vn[s.code]=!0,/Arrow|Space/.test(s.code)&&Pe!=="menu"&&s.preventDefault(),Pe==="menu"){AM(s);return}if(s.code==="KeyR"&&fM(),s.code==="KeyQ"&&Wt.arena&&tn.swap(),s.code==="KeyF"&&!Wt.arena&&(_e.repair(),Ci("Repaired")),s.code==="KeyC"&&($s=($s+1)%3,ft.snapCam=!0),s.code==="KeyT"){let t=Object.keys(Hi);ya(t[(t.indexOf(Ki)+1)%t.length]),Ci(Hi[Ki].name)}(s.code==="Escape"||s.code==="KeyP")&&a0(Pe!=="pause")}});addEventListener("keyup",s=>{Vn[s.code]=!1});addEventListener("blur",()=>{for(let s in Vn)Vn[s]=!1});var Ef=!1;addEventListener("pointerdown",s=>{s.button===0&&Wt&&Wt.arena&&Pe==="drive"&&(Ef=!0,s.target.id==="fire"&&s.preventDefault())});for(let s of["pointerup","pointercancel","blur"])addEventListener(s,()=>{Ef=!1});var pM=()=>{let s=navigator.getGamepads&&[...navigator.getGamepads()].find(t=>t&&t.connected&&t.buttons.length>7);return ft.fire||Ef||!!Vn.KeyE||!!(s&&(s.buttons[2].pressed||s.buttons[5].pressed))};function a0(s){s&&Pe!=="pause"&&Pe!=="done"?(ft.was=Pe,Pe="pause",mt("#pset").append(mt("#settings")),mt("#pause").hidden=!1):!s&&Pe==="pause"&&(Pe=ft.was,mt("#pause").hidden=!0)}function mM(s){let t=Vn.KeyW||Vn.ArrowUp?1:0,e=Vn.KeyS||Vn.ArrowDown?1:0,n=(Vn.KeyA||Vn.ArrowLeft?1:0)-(Vn.KeyD||Vn.ArrowRight?1:0),i=!!Vn.Space,r=!1,o=navigator.getGamepads&&[...navigator.getGamepads()].find(a=>a&&a.connected&&a.buttons.length>7);if(o){let a=o.axes[0];Math.abs(a)>.12&&(n=-Math.sign(a)*Math.pow((Math.abs(a)-.12)/.88,1.4),r=!0),t=Math.max(t,o.buttons[7].value),e=Math.max(e,o.buttons[6].value),i=i||o.buttons[0].pressed}ft.auto&&({th:t,br:e,st:n,hb:i}=ft.auto(s)),Wt.arena&&(tn.me.dead||tn.count>0)&&(t=0,e=0,n=0,i=!0),Mt&&Mt.finish&&(t=0,e=.5),si.throttle=t,si.brake=e,si.hand=i,si.steer=r?n:si.steer+Q(n-si.steer,-(n?4.2:6)*s,(n?4.2:6)*s)}var pl=0,Eo=[],Sr=0;function c0(s){requestAnimationFrame(c0),Sf(s)}function Sf(s,t){let e=t?.016:Math.min(.1,Math.max(.001,(s-ml)/1e3)),n=t?e:Math.min(1,Math.max(.001,(s-ml)/1e3));if(af+=n,ml=s,Pe==="pause"&&(e=0),qi+=e,In.uTime.value=qi,Pe==="drive"||Pe==="count"){for(mM(e),pl=Math.min(pl+e,.12);pl>=1/120;){pl-=1/120,Pe==="count"?(Xt.step(1/120,{throttle:0,brake:0,steer:si.steer,hand:!0}),Xt.rpm=rt(Xt.rpm,.2+si.throttle*.6,.05)):Xt.step(1/120,si);for(let v of Gn)v.step(1/120,Pe==="drive",Gn);vM()}for(let v of Gn)v.draw();Mt&&(dM(e),sn&&Pe==="drive"&&sM()),Qs&&Pe==="drive"&&lM(e),yM(e)}if(ft.norender)return;let i=Xt,r=Pe==="menu";wl(_e,i),r&&(_e.wheels[0].rotation.y=_e.wheels[1].rotation.y=.35);let o=Wt===On;o&&ft.city.update(qi),e&&!Wt.garage&&_M(e),Wt.garage?$i.fill(Ln):Wt.arena?(tn.draw(e),tn.hud(e,re,mt)):(ft.props.update(qi),ft.brk.update(e,i.x,i.z),ft.floes.update(i,qi,e,ft.rip)),_e.M.tail.emissiveIntensity=si.brake||si.hand?6:1,_e.M.head.emissiveIntensity=ft.lamp?10:3.5,MM(e||1e-4,r),ii.update(e);let a=Math.sin(i.yaw),c=Math.cos(i.yaw);Ys.position.set(i.x+a*2,i.y+.75,i.z+c*2),Ys.target.position.set(i.x+a*30,i.y-1.2+Math.sin(i.pitch)*28,i.z+c*30),Ys.intensity=ft.lamp*260,xM(),o&&(_f.update(re.position.x,re.position.z,nn.detail,t?400:2),Rr.update(re.position.x,re.position.z,t));let l=wn.userData.ext,h=2*l/nn.shadow;re.getWorldDirection(ve),ve.y=0,ve.normalize().multiplyScalar(l*.62).add(re.position),ve.y=i.y,Ai.copy(ft.sunD);let u=new js(0,1,0).cross(Ai).normalize(),f=Ai.clone().cross(u),d=Math.round(ve.dot(u)/h)*h,p=Math.round(ve.dot(f)/h)*h,x=ve.dot(Ai);wn.target.position.set(0,0,0).addScaledVector(u,d).addScaledVector(f,p).addScaledVector(Ai,x),wn.position.copy(wn.target.position).addScaledVector(Ai,220),ze.shadowMap.needsUpdate=!!pf.shadows,yf.dome.material.uniforms.time.value=qi,To.m.uniforms.c.value.copy(re.position),To.o.visible=ii.o.visible=!!pf.particles&&!Wt.garage,ze.info.reset(),ye.updateMatrixWorld(),re.updateMatrixWorld(),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Ks.render(re,[To.o,ii.o,Es.o,ft.blob]),ze.setRenderTarget(Zi.main),ze.clear(),ze.render(ye,re),($s!==2||r)&&(t0.distanceToSquared(_e.root.position)>900&&(ft.dyn.full=!0),t0.copy(_e.root.position),ft.dyn.update(i.x,i.y+.8,i.z,[_e.root,To.o,ii.o,Es.o,ft.blob],[...Rr.meshes.flat()]));let m=Ys.position,g=ve.copy(Ys.target.position).sub(m).normalize();if(Zi.render(re,wn,ft.look||Hi[Ki],{sunD:ft.sunD,time:qi,dt:n,lp:m,ld:g,lampI:ft.lamp*.5,speed:r?0:Q(i.speed/90)}),oi.update(i,si.throttle,Pe==="drive"||Pe==="count"),r||wM(e),!t&&(Eo.push(n),Eo.length>40||af>3&&Eo.length>8)){let v=Eo.slice().sort((y,_)=>y-_)[Eo.length>>1];df=1/v,Eo=[],af=0,document.visibilityState==="visible"&&!ft.lock&&Yi!=="low"&&!ft.told&&(Zp=v>1/15?Zp+1:0)>=3&&(ft.told=!0,mt("#slow").hidden=!1),mt("#fps").textContent=`${Math.round(df)} fps`,document.visibilityState==="visible"&&!ft.lock&&(Sr=v>1/28?Sr-1:v<1/50?Sr+1:0,Sr<=-2&&Tr>.6?(yl(Math.max(.6,Tr-.12)),Sr=0):Sr>=5&&Tr<1&&(yl(Math.min(1,Tr+.08)),Sr=0))}}var jp=new Ht,gM=new js;function xM(){let s=0,t=(e,n,i,r,o)=>{let a=Wt.ground(n,i,{}),c=1-Q((o-a.h)/1.5);jp.compose(ve.set(n,Math.max(a.h,o)*1+.03,i),tM.copy(e.root.quaternion),gM.set(e.spec.W*1.25*c+.01,1,e.spec.L*1.12*c+.01)),ft.blob.setMatrixAt(s++,jp)};if(t(_e,Xt.x,Xt.z,Xt.yaw,Xt.y),Wt.arena)for(let e of tn.f)e.ai&&t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of Pn)t(e.car,e.v.x,e.v.z,e.v.yaw,e.v.y);for(let e of Gn)s<12&&t(e.car,e.x,e.z,e.yaw,e.y);ft.blob.count=s,ft.blob.instanceMatrix.needsUpdate=!0}var Qp=[1.4,0,-1.4];function cf(s,t){let e=t.x-s.x,n=t.z-s.z;if(e*e+n*n>25||Math.abs(s.y-t.y)>1.6)return 0;let i=Math.sin(s.yaw),r=Math.cos(s.yaw),o=Math.sin(t.yaw),a=Math.cos(t.yaw),c=1.9,l=null;for(let v of Qp)for(let y of Qp){let _=s.x+i*v-t.x-o*y,b=s.z+r*v-t.z-a*y,w=Math.hypot(_,b)||.01;w<c&&(c=w,l=[_/w,b/w,v,y])}if(!l)return 0;let[h,u,f,d]=l,p=(1.9-c)/2;s.x+=h*p,s.z+=u*p,t.x-=h*p,t.z-=u*p;let x=s.vx,m=s.vz,g=s.impulse(h,u,f,-.35,i,r,t.vx,t.vz);return t.impulse(-h,-u,d,-.35,o,a,x,m),g>1.5&&(s.hits.push([i*f-h*.95,r*f-u*.95,h,u,g,0]),t.hits.push([o*d+h*.95,a*d+u*.95,-h,-u,g,0])),g}function vM(){for(let t of Pn)cf(Xt,t.v);let s=Gn.filter(t=>!t.far);for(let t=0;t<s.length;t++){cf(Xt,s[t].ph);for(let e=t+1;e<s.length;e++)cf(s[t].ph,s[e].ph)}}function El(s,t,e,n,i,r,o,a){let c=Math.sin(t),l=Math.cos(t);return s.dent(e*l-n*c,a?.6:.58,e*c+n*l,i*l-r*c,i*c+r*l,o,a)}function yM(s){for(let r of Xt.hits)if(El(_e,Xt.yaw,...r))for(let o=0;o<10;o++)ii.emit(Xt.x+r[0],Xt.y+.6,Xt.z+r[1],r[2]*3+(Math.random()-.5)*6,1.5+Math.random()*3,r[3]*3+(Math.random()-.5)*6,.18,.8,.7);Xt.hits.length=0;let t=Xt,e=Math.sin(t.yaw),n=Math.cos(t.yaw),i=()=>Math.random()-.5;if(t.bump>.05){Zs=Math.max(Zs,t.bump),oi.thump(t.bump);for(let r=0;r<14*t.bump;r++)ii.emit(t.x+i()*2,t.y+.8,t.z+i()*2,i()*7,2+Math.random()*3,i()*7,.5,.7,.8);t.bump=0}if(t.landed){Zs=Math.max(Zs,t.landed*.7);for(let r=0;r<18;r++)ii.emit(t.x+i()*2,t.y+.2,t.z+i()*3.5,t.vx*.5+i()*6,1+Math.random()*2,t.vz*.5+i()*6,.7,.55,.9);t.landed=0}for(let r=0;r<4;r++){let o=t.wh[r],a=r%2?-1:1,c=o.x,l=o.z,h=o.n>.3&&!t.air,u=Q(o.slip,0,1.3),f=o.surf===3,d=f?0:o.surf===0?u*.85:o.surf===1?.26+u*.2:.12+u*.4;if(Es.add(r,c,o.h,l,n,-e,d,h&&t.speed>.6&&d>.06,o.surf,t.s.tw*(o.surf===1?.62:.5)),r<2&&o.slip<.3&&!f)continue;let x=(h?(f?t.speed*.05:o.surf===1?t.speed*.022:t.speed*.0045)+u*t.speed*.014+(r>1?t.wspin*1.1:0):0)*s*60;x=Math.floor(x)+(Math.random()<x%1?1:0);for(let m=0;m<Math.min(x,4);m++)ii.emit(c+i()*.4,o.h+.12,l+i()*.4,t.vx*.42+i()*2.6+n*a*(t.slip*3+(f?1.5+t.speed*.12:0)),1.1+Math.random()*(1.4+t.speed*.035),t.vz*.42+i()*2.6-e*a*(t.slip*3+(f?1.5+t.speed*.12:0)),.35+Math.random()*.5,o.surf===0?.24:.42,.5+Math.random()*.6)}(ft.lamp||Math.random()<.3)&&t.speed<14&&Math.random()<s*14&&ii.emit(t.x-e*t.s.L/2,t.y+.3,t.z-n*t.s.L/2,t.vx-e*.8,.9,t.vz-n*.8,.16,.16,1.1);for(let r of Gn)r.v>8&&Math.random()<s*22&&Math.hypot(r.x-t.x,r.z-t.z)<90&&ii.emit(r.x-Math.sin(r.yaw)*1.8+i()*1.5,r.y+.15,r.z-Math.cos(r.yaw)*1.8+i()*1.5,Math.sin(r.yaw)*r.v*.4,1.4,Math.cos(r.yaw)*r.v*.4,.6,.3,.9)}var t0=new js(1e6,0,0);function _M(s){let t=Xt,e=ft.rip,n=Math.sin(t.yaw),i=Math.cos(t.yaw),r=Math.min(1,t.speed/14);if(t.speed>.4){for(let a=0;a<4;a++)t.wh[a].surf===3&&e.drop(t.wh[a].x,t.wh[a].z,.5,-.012-.03*r);let o=t.s.L*.42;ni(t.x+n*o,t.z+i*o)>1&&(e.drop(t.x+n*(o+.4),t.z+i*(o+.4),1.1,.05*r),e.drop(t.x-n*o,t.z-i*o,1.1,-.03*r))}if(Math.random()<s*5){let o=t.x+(Math.random()-.5)*50,a=t.z+(Math.random()-.5)*50;ni(o,a)>1&&e.drop(o,a,.45,.09)}e.update(t.x,t.z,s)}var Ml=0,ga=null;addEventListener("pointerdown",s=>{Pe==="menu"&&s.target.id==="view"&&(ga=s.clientX)});addEventListener("pointermove",s=>{ga!==null&&(Ml-=(s.clientX-ga)*.006,ga=s.clientX)});addEventListener("pointerup",()=>{ga=null});function MM(s,t){if(ft.eye){let d=ft.eye;re.position.set(...d.p),re.lookAt(...d.t),re.fov=d.f||40,re.updateProjectionMatrix();return}let e=Xt,n=e.speed||0;if(t){let d=Wt.garage,p=innerWidth>700;gl+=d?0:s*.07;let x=d?.12+Math.sin(qi*.16)*.2+Ml:gl+Ml,m=d?7.1:6.4+Math.sin(gl*.7)*.4;ve.set(e.x+Math.sin(x)*m,d?1.35:0,e.z+Math.cos(x)*m),d?ve.z=Q(ve.z,xs-4.6,xs+8.6):ve.y=Math.max(e.y+1.15,Wt.ground(ve.x,ve.z,{}).h+.7);let g=p?d?1.05:1.25:0;Ai.set(e.x-Math.cos(x)*g,e.y+(p?.5:1.3),e.z+Math.sin(x)*g);let v=ft.snapCam?1:Math.min(1,s*5);$p.lerp(ve,v),wo.lerp(Ai,v),ft.snapCam=!1,re.position.copy($p),re.lookAt(wo),re.fov=46,re.updateProjectionMatrix();return}let i=n>5&&e.vF>0?Math.atan2(e.vx,e.vz):e.yaw,r=Math.atan2(Math.sin(i-e.yaw),Math.cos(i-e.yaw)),o=Vn.KeyB?Math.PI:0,a=e.yaw+Q(r,-.7,.7)*.6;r=Math.atan2(Math.sin(a-So),Math.cos(a-So)),So=ft.snapCam?e.yaw:So+r*Math.min(1,s*5.5);let c=So+o,l=Math.sin(c),h=Math.cos(c);Zs*=Math.exp(-5*s);let u=Zs*.22+(e.surf===1?n*35e-5:0)*(s>.001?1:0);if($s===2){ve.set(0,e.s.H*.86,.55).applyEuler(_e.root.rotation).add(_e.root.position),re.position.copy(ve);let d=e.yaw+o;ve.add(Ai.set(Math.sin(d),Math.sin(e.pitch)-.06,Math.cos(d))),re.up.set(0,1,0),re.lookAt(ve)}else{let d=$s?8.2:5.7+n*.012,p=$s?2.9:1.75;ve.set(e.x-l*d,e.y+p,e.z-h*d);let x=Wt.ground(ve.x,ve.z,{}).h+.6;ve.y<x&&(ve.y=x),ft.snapCam&&(wo.y=ve.y),wo.y=rt(wo.y,ve.y,Math.min(1,s*7));for(let m=0;m<8&&Wt.inBuilding(ve.x,ve.z,.5);m++)ve.x=rt(ve.x,e.x,.14),ve.z=rt(ve.z,e.z,.14);re.position.set(ve.x,Math.max(wo.y,x),ve.z),Ai.set(e.x+l*4,e.y+.95,e.z+h*4),re.lookAt(Ai)}re.position.x+=(Math.random()-.5)*u,re.position.y+=(Math.random()-.5)*u,re.rotateZ(Q(e.r,-1,1)*.012);let f=($s===2?70:56)+Q(n/80)*20;re.fov=ft.snapCam?f:rt(re.fov,f,Math.min(1,s*3)),re.updateProjectionMatrix(),ft.snapCam=!1,Zi&&(Zi.first=Zi.first||bM())}var e0=new js;function bM(){let s=e0.distanceToSquared(re.position)>400;return e0.copy(re.position),s}var lf=0;function wM(s){if(mf>0&&(mf-=s)<=0&&mt("#msg").classList.remove("on"),lf+=s,lf<.05)return;lf=0;let t=Xt;if(mt("#kmh").textContent=Math.round(t.speed*3.6),mt("#gear").textContent=t.gear||"R",mt("#rev").style.transform=`scaleX(${t.rpm})`,mt("#dmg").textContent=_e.damage>.01?`Damage ${Math.round(_e.damage*100)}%`:"",mt("#rev").classList.toggle("hot",t.rpm>.88),mt("#surf").textContent=t.air?"Airborne":["Asphalt","Snow","Ice","Water"][t.surf],Mt?(mt("#pos").textContent=Mt.pos||6,mt("#lap").textContent=Mt.laps>1?`Lap ${Mt.lap} of ${Mt.laps}`:`${Math.round(Q((Mt.dist-Mt.start)/(Mt.end-Mt.start))*100)}% complete`,mt("#rt").textContent=Ar(Mt.t)):mt("#warn").hidden=!0,Wt.arena){let a=mt("#map"),c=a.getContext("2d");tn.map(c,a.width),n0(c,a.width);return}let e=mt("#map"),n=e.getContext("2d"),i=e.width,r=.62,o=256/Oi;if(n.save(),n.clearRect(0,0,i,i),n.beginPath(),n.arc(i/2,i/2,i/2-1,0,7),n.clip(),n.translate(i/2,i*.62),n.rotate(t.yaw+Math.PI),n.scale(r/o*.25,r/o*.25),n.translate(-(t.x+Nt)*o,-(t.z+Nt)*o),n.drawImage(ft.map,0,0),Mt){n.strokeStyle="#ff5a1f",n.lineWidth=2,n.beginPath();for(let a=0;a<Mt.p.n;a+=3)n.lineTo((Mt.p.p[a*2]+Nt)*o,(Mt.p.p[a*2+1]+Nt)*o);Mt.p.closed&&n.closePath(),n.stroke()}for(let a of Gn)n.fillStyle="#fff",n.strokeStyle="#111",n.lineWidth=.8,n.beginPath(),n.arc((a.x+Nt)*o,(a.z+Nt)*o,2.3,0,7),n.fill(),n.stroke();n.restore(),n0(n,i)}function n0(s,t){s.fillStyle="#ff5a1f",s.strokeStyle="#fff",s.lineWidth=2,s.beginPath(),s.moveTo(t/2,t*.62-10),s.lineTo(t/2+7,t*.62+8),s.lineTo(t/2-7,t*.62+8),s.closePath(),s.fill(),s.stroke()}var gf=()=>ri==="trial"&&kn!=="forest"?`best_trial_${kn}`:`best_${ri}`,vl=()=>kn==="forest"?"ghost":`ghost_${kn}`;function EM(){let s=ri==="demo"?xe.best_kills&&`${xe.best_kills} wrecked`:ri==="drift"?xe.best_score&&`${xe.best_score} points`:xe[gf()]&&Ar(xe[gf()]);return s&&ri!=="free"&&ri!=="chase"?`Best ${s}`:""}function va(s,t){Sn=s;let e=_s[s].maps;kn=e.includes(t)?t:e[0],ri=s==="race"?kn:s,xe.mode=Sn,xe.map=kn,bs(),Pe==="menu"&&Tf()}function SM(s){va(_s[Sn].maps.includes(s)?Sn:s==="arena"?"demo":"race",s)}var TM={home:"Frostline",modes:"Modes",maps:"Maps",cars:"Garage",settings:"Settings"};function Cr(s){Ri=s,En("[data-panel]").forEach(e=>{e.hidden=e.dataset.panel!==s}),mt("#title").textContent=TM[s],mt("#back").hidden=s==="home",mt("#menu").dataset.view=s,mt("#go").hidden=s==="home"||s==="settings",mt("#go").textContent=ws&&s!=="cars"?"Next":"Start race",(!ws||s==="cars")&&(mt("#go").textContent=Sn==="race"?"Start race":`Start ${_s[Sn].name.toLowerCase()}`),s==="cars"?wf():(Wt.garage||!ft.spot||s==="home")&&((Wt!==On||!ft.home)&&nM(),ft.home=!0),qs(_e,Sn==="demo"&&s!=="cars"?Ms:null),Tf();let t=mt(`[data-panel=${s}] [aria-pressed=true]`)||mt(`[data-panel=${s}] button`);t&&t.focus({preventScroll:!0})}function Tf(){En("[data-mode]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.mode===Sn)),En("[data-map]").forEach(s=>{s.setAttribute("aria-pressed",s.dataset.map===kn),s.classList.toggle("off",!_s[Sn].maps.includes(s.dataset.map))}),mt("#modetext").textContent=_s[Sn].text,En(".best").forEach(s=>{s.textContent=EM()}),mt("#maptext").textContent=xa[kn].text,mt("#kits").hidden=Sn!=="demo",mt("#sum").textContent=`${_s[Sn].name}, ${xa[kn].name}, ${Ve[Ln].name}`,Ri!=="home"&&Ri!=="settings"&&!(ws&&Ri!=="cars")&&(mt("#go").textContent=Sn==="race"?"Start race":`Start ${_s[Sn].name.toLowerCase()}`)}function l0(){if(Ri==="home")return;let s=["modes","maps","cars"],t=s.indexOf(Ri);ws&&t>0?Cr(s[t-1]):(ws=!1,Cr("home"))}function hf(){let s=["modes","maps","cars"],t=s.indexOf(Ri);ws&&t<2?Cr(s[t+1]):ma(ri)}function AM(s){if(s.code==="Escape"||s.code==="Backspace"){l0();return}let t=[...En(`[data-panel=${Ri}] button`),mt("#go")].filter(o=>o.offsetParent),e=t.indexOf(document.activeElement),n={ArrowUp:-1,KeyW:-1,ArrowDown:1,KeyS:1}[s.code]||0,i={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[s.code]||0;if(i&&Ri==="cars"){s.preventDefault(),vf(i);return}if(Ri==="maps"&&i&&(n=i),!n||!t.length)return;s.preventDefault();let r=t[(e+n+t.length)%t.length];r.focus(),(r.dataset.mode||r.dataset.map||r.dataset.car)&&r.click()}function xf(s){s===Ln&&_e||(Ln=s,Ji=-1,Mf(),Wt.garage&&wf(),bl(),Tf())}function vf(s){xf(Js[(Js.indexOf(Ln)+s+Js.length)%Js.length])}function h0(){mt("#kits .row").innerHTML=Object.entries(Si).map(([s,t])=>`<button data-kit="${s}" aria-pressed="${s===Ms}">${t.name}</button>`).join(""),mt("#kits p").textContent=Si[Ms].text,En("[data-kit]").forEach(s=>{s.onclick=()=>{Ms=xe.kit=s.dataset.kit,bs(),qs(_e,Ms),h0()}})}function bl(){let s=Ve[Ln],t=Math.max(...Ve.map(i=>i.top)),e=Math.max(...Ve.map(i=>i.acc));mt("#cname").textContent=s.name,mt("#ckind").textContent=s.kind;let n=[["Top speed",s.top/t,`${Math.round(s.top*3.6)} km/h`],["Acceleration",s.acc/e,""],["Road grip",(s.grip-.7)/.52,""],["Ice grip",s.ice/1.4,""]];mt("#stats").innerHTML=n.map(([i,r,o])=>`<div><span>${i}</span><em><u style="transform:scaleX(${Q(r)})"></u></em><small>${o}</small></div>`).join(""),En("[data-col]").forEach(i=>i.setAttribute("aria-pressed",+i.dataset.col===Ji)),mt("#classes").innerHTML=jc.map(i=>`<button data-cls="${i}" aria-pressed="${i===s.cls}">${i}</button>`).join(""),En("[data-cls]").forEach(i=>{i.onclick=()=>xf(Js.find(r=>Ve[r].cls===i.dataset.cls))}),mt("#carlist").innerHTML=Js.filter(i=>Ve[i].cls===s.cls).map(i=>`<button data-car="${i}" aria-pressed="${i===Ln}">${Ve[i].name}</button>`).join(""),En("[data-car]").forEach(i=>{i.onclick=()=>{let r=+i.dataset.car;xf(r);let o=mt(`[data-car="${r}"]`);o&&o.focus()}})}function RM(s){let n=document.createElement("canvas");n.width=256,n.height=144;let i=n.getContext("2d"),r=On;if(s==="arena"){i.fillStyle="#28303a",i.fillRect(0,0,256,144),i.translate(256/2,144/2),i.scale(.92,.92);for(let v=0;v<5;v++)i.strokeStyle=v%2?"#59636e":"#a2442a",i.lineWidth=5,i.beginPath(),i.arc(0,0,88-v*6,0,7),i.stroke();i.fillStyle="#737c86",i.beginPath(),i.arc(0,0,62,0,7),i.fill(),i.fillStyle="#d8b48e";for(let v of tn.w.boxes)i.fillRect(v.x0*.9,v.z0*.9,v.w,v.d);return n}let o=r.paths[s],a=1e9,c=-1e9,l=1e9,h=-1e9;for(let v=0;v<o.n;v++)a=Math.min(a,o.p[v*2]),c=Math.max(c,o.p[v*2]),l=Math.min(l,o.p[v*2+1]),h=Math.max(h,o.p[v*2+1]);let u=Math.max((c-a)/256,(h-l)/144)*1.22,f=(a+c)/2,d=(l+h)/2,p=v=>(v-f)/u+256/2,x=v=>(v-d)/u+144/2,m=i.createImageData(256,144);for(let v=0;v<144;v++)for(let y=0;y<256;y++){let _=(y-128)*u+f,b=(v-144/2)*u+d;if(Math.abs(_)>Nt-12||Math.abs(b)>Nt-12){m.data.set([58,68,80,255],(v*256+y)*4);continue}let w=r.raw(_,b),E=(r.raw(_-10,b-10)-r.raw(_+10,b+10))*3,T=r.dens[Q(Math.round((b+Nt)/4),0,ae-1)*ae+Q(Math.round((_+Nt)/4),0,ae-1)]/255;m.data.set(w<0?[70,132,156,255]:[Q(150-E-T*88,24,235),Q(162-E-T*72,34,240),Q(176-E-T*84,40,246),255],(v*256+y)*4)}i.putImageData(m,0,0),i.fillStyle="#4c545e",i.fillRect(p(zt.x0),x(zt.z0),(zt.x1-zt.x0)/u,(zt.z1-zt.z0)/u),i.fillStyle="#c4b5a3";for(let v of r.boxes)v.solid&&i.fillRect(p(v.x0),x(v.z0),(v.x1-v.x0)/u,(v.z1-v.z0)/u);let g=(v,y,_,b,w)=>{i.strokeStyle=b,i.lineWidth=w,i.lineJoin="round",i.beginPath();for(let E=0;E<y;E++)i.lineTo(p(v[E*2]),x(v[E*2+1]));_&&i.closePath(),i.stroke()};for(let v of r.roads)g(v.a,v.n,v.closed,"#2b3038",2);return g(o.p,o.n,o.closed,"#101419",6),g(o.p,o.n,o.closed,"#ff5a1f",3.4),i.fillStyle="#fff",i.beginPath(),i.arc(p(o.p[0]),x(o.p[1]),4,0,7),i.fill(),n}function CM(){Sn=_s[xe.mode]?xe.mode:"race",va(Sn,xa[xe.map]?xe.map:"city"),h0(),mt("#modes").innerHTML=Object.entries(_s).map(([t,e])=>`<button data-mode="${t}">${e.name}</button>`).join(""),En("[data-mode]").forEach(t=>{t.onclick=()=>{va(t.dataset.mode,kn),qs(_e,Sn==="demo"?Ms:null)},t.ondblclick=hf}),mt("#maps").innerHTML=Object.entries(xa).map(([t,e])=>`<button data-map="${t}"><span>${e.name}</span></button>`).join(""),En("[data-map]").forEach(t=>{t.prepend(RM(t.dataset.map)),t.onclick=()=>SM(t.dataset.map),t.ondblclick=hf}),mt("#m-start").onclick=()=>ma(ri),mt("#m-new").onclick=()=>{ws=!0,Cr("modes")},En("[data-goto]").forEach(t=>{t.onclick=()=>{ws=!1,Cr(t.dataset.goto)}}),mt("#back").onclick=l0,mt("#go").onclick=hf,mt("#prev").onclick=()=>vf(-1),mt("#next").onclick=()=>vf(1),mt("#colors").innerHTML=Gs.map((t,e)=>`<button data-col="${e}" aria-label="Paint ${e+1}" style="background:#${t.toString(16).padStart(6,"0")}"></button>`).join(""),En("[data-col]").forEach(t=>{t.onclick=()=>{Ji=+t.dataset.col,_e.M.paint.color.set(Gs[Ji]),xe.color=Ji,bs(),bl()}}),En(".times").forEach(t=>{t.innerHTML=Object.entries(Hi).map(([e,n])=>`<button data-time="${e}">${n.name}</button>`).join("")}),En("[data-time]").forEach(t=>{t.onclick=()=>ya(t.dataset.time),t.setAttribute("aria-pressed",t.dataset.time===Ki)}),mt("#slowno").onclick=()=>{mt("#slow").hidden=!0},mt("#slowyes").onclick=()=>mt("[data-q=low]").click(),mt("#quality").innerHTML=Object.entries(uf).map(([t,e])=>`<button data-q="${t}" aria-pressed="${t===Yi}">${e.name}</button>`).join(""),En("[data-q]").forEach(t=>{t.onclick=()=>{xe.quality=t.dataset.q,bs(),location.search="",location.search||location.reload()}});let s={reflections:"Planar reflections",dynamic:"Live car reflections",ripples:"Water ripples",shadows:"Soft shadows",sss:"Subsurface scattering",normals:"Normal maps",particles:"Particles",ao:"Ambient occlusion",vol:"Volumetric light",blur:"Motion blur",bloom:"Bloom",grade:"Colour grading"};mt("#fx").innerHTML=Object.entries(s).map(([t,e])=>`<label><input type="checkbox" data-fx="${t}" checked>${e}</label>`).join(""),En("[data-fx]").forEach(t=>{t.onchange=()=>u0(t.dataset.fx,t.checked?1:0)}),mt("#resume").onclick=()=>a0(!1),mt("#restart").onclick=()=>ma(ri),mt("#quit").onclick=_l,mt("#again").onclick=()=>ma(ri),mt("#rmenu").onclick=_l,bl()}function u0(s,t){pf[s]=t,s in Zi.on&&(Zi.on[s]=t),s==="reflections"&&(Ks.on=!!t,In.uRefl.value=t,Ks.dirty=!0),s==="dynamic"&&(ft.dyn.on=!!t),s==="ripples"&&(ft.rip.on=!!t),s==="sss"&&(In.uSSS.value=t),s==="normals"&&(In.uNrm.value=t),s==="shadows"&&(wn.castShadow=!!t)}window.modeState=()=>({mode:Qs,cops:Pn.map(s=>[s.v.x|0,s.v.z|0,+s.v.speed.toFixed(1)]),ghost:sn&&{n:sn.n,play:!!sn.play}});window.game={G:ft,startEvent:ma,setTime:ya,toMenu:_l,setFx:u0,frame:Sf,scaleTo:yl,get s(){return{modeK:Sn,mapK:kn,viewK:Ri,garage:$i,player:Xt,car:_e,race:Mt,rivals:Gn,fps:df,dyn:Tr,qk:Yi,info:ze.info,cam:re,world:Wt,terrain:_f,lakes:Ks,forest:Rr,state:Pe,demo:tn,ctl:si,post:Zi,R:ze}},view:Cr,setCar:s=>{Ln=s,Ji=-1,Mf(),Wt.garage&&wf(),bl()},orbit:s=>{gl=s},camMode:s=>{$s=s}};Z_().catch(s=>{console.error(s),mt("#loadtext").textContent=`Could not start: ${s.message}. The game needs a browser with WebGL 2.`})});IM();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
