// Post-processing: one half-resolution pass shares the depth buffer between ambient occlusion and
// volumetric light, then bloom, motion blur, tone mapping, colour grading and edge smoothing. The last pass writes the
// screen's own pixels, so nothing after it (the browser included) stretches the picture.
import * as THREE from 'three';
import { Super } from './super.js';
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }';
const M = (fs, uniforms, defines = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, defines, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
const v = (x) => ({ value: x });
export class Post {
  constructor(r, q) {
    this.r = r; this.on = { ao: 1, vol: 1, blur: 1, bloom: 1, grade: 1 };
    this.scene = new THREE.Scene(); this.cam = new THREE.Camera(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    this.tsr = q.tsr ? new Super((m, t) => this.pass(m, t)) : null; this.prev = new THREE.Matrix4(); this.vp = new THREE.Matrix4(); this.first = true;
    this.fx = M(`#include <packing>
      varying vec2 vUv; uniform sampler2D tD, tS; uniform mat4 iVP, sM; uniform vec3 cam, sunD, lp, ld; uniform vec4 P; uniform vec2 px; uniform float time, uAO, uVol, lampI; uniform float hasS;
      float lin( float d ){ return P.x * P.y / ( P.y - d * ( P.y - P.x ) ); }
      vec3 vp( vec2 u ){ float z = lin( texture2D( tD, u ).r ); return vec3( ( u * 2. - 1. ) * P.zw * z, - z ); }
      float ign( vec2 p ){ vec2 q = mod( floor( p ), 4. ), a = mod( q, 2. ), b = floor( q * .5 ); return ( ( 2. * a.x + 3. * a.y - 4. * a.x * a.y ) * 4. + 2. * b.x + 3. * b.y - 4. * b.x * b.y + .5 ) / 16.; } // 4 x 4 pattern: the blur below averages exactly one tile, so none of it is left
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
      }`, { tD: v(null), tS: v(null), iVP: v(new THREE.Matrix4()), sM: v(new THREE.Matrix4()), cam: v(new THREE.Vector3()), sunD: v(new THREE.Vector3()), lp: v(new THREE.Vector3()), ld: v(new THREE.Vector3()), P: v(new THREE.Vector4()), px: v(new THREE.Vector2()), time: v(0), uAO: v(1), uVol: v(1), lampI: v(0), hasS: v(0) }, { AO_N: q.ao, VOL_N: q.vol });
    // Wet ground mirrors what is on the screen: follow the reflected ray through the depth picture. Only where the alpha says it is wet
    this.wet = M(`varying vec2 vUv; uniform sampler2D tD, tC; uniform vec4 P; uniform vec2 px; uniform vec3 up;
      float lin( float d ){ return P.x * P.y / ( P.y - d * ( P.y - P.x ) ); }
      vec3 vp( vec2 u ){ float z = lin( textureLod( tD, u, 0. ).r ); return vec3( ( u * 2. - 1. ) * P.zw * z, - z ); }
      void main(){
        gl_FragColor = vec4( 0. ); float a = texture2D( tC, vUv ).a; if( a < .5 || a > .985 ) return;
        vec3 p = vp( vUv ), dx = vp( vUv + vec2( px.x * 2., 0. ) ) - p, d2 = p - vp( vUv - vec2( px.x * 2., 0. ) ), dy = vp( vUv + vec2( 0., px.y * 2. ) ) - p, e2 = p - vp( vUv - vec2( 0., px.y * 2. ) );
        vec3 n = normalize( cross( abs( dx.z ) < abs( d2.z ) ? dx : d2, abs( dy.z ) < abs( e2.z ) ? dy : e2 ) ); if( dot( n, up ) < .93 ) n = up;
        float j = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ); vec3 v = normalize( p ), r = reflect( v, n ); r = normalize( r + up * ( j - .5 ) * .05 );
        float t = .45 * ( 1. + .5 * j ), t0 = 0., hit = 0.; vec2 u; for( int i = 0; i < RAY_N; i ++ ){ vec3 q = p + r * t; if( q.z > - P.x ) return; u = q.xy / ( - q.z * P.zw ) * .5 + .5; if( min( u.x, u.y ) < 0. || max( u.x, u.y ) > 1. ) return;
          float d = - q.z - lin( textureLod( tD, u, 0. ).r ); if( d > .02 && d < ( t - t0 ) * 1.4 + .5 ){ hit = 1.; break; } t0 = t; t *= GROW; }
        if( hit < .5 ) return; float lo = t0, hi = t; for( int i = 0; i < 4; i ++ ){ float m = ( lo + hi ) * .5; vec3 q = p + r * m; u = q.xy / ( - q.z * P.zw ) * .5 + .5; if( - q.z > lin( textureLod( tD, u, 0. ).r ) ) hi = m; else lo = m; }
        vec2 e = min( u, 1. - u ); float k = smoothstep( 0., .1, min( e.x * 1.5, e.y ) ) * ( .07 + .93 * pow( 1. - max( dot( - v, n ), 0. ), 4. ) ); gl_FragColor = vec4( min( texture2D( tC, u ).rgb, vec3( 14. ) ) * k, k ); }`, { tD: v(null), tC: v(null), P: v(new THREE.Vector4()), px: v(new THREE.Vector2()), up: v(new THREE.Vector3()) }, { RAY_N: q.ray, GROW: Math.pow(420, 1 / q.ray).toFixed(4) });
    this.blur = M(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec4 c = texture2D( t, vUv ); vec3 s = c.rgb; float w = 1.;
      for( int y = -2; y <= 1; y ++ ) for( int x = -2; x <= 1; x ++ ){ vec4 k = texture2D( t, vUv + vec2( float( x ), float( y ) ) * px ); float g = max( 0., 1. - abs( k.a - c.a ) / ( c.a * .06 + .12 ) ); s += k.rgb * g; w += g; }
      gl_FragColor = vec4( s / w, c.a ); }`, { t: v(null), px: v(new THREE.Vector2()) });
    this.down = M(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3( 0. ); for( int i = 0; i < 4; i ++ ){ vec2 o = vec2( i == 0 || i == 2 ? -1. : 1., i < 2 ? -1. : 1. ); c += min( texture2D( t, vUv + o * px ).rgb, vec3( 24. ) ); } c *= .25;
      float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * ( th > 0. ? smoothstep( th, th * 2.4, l ) : 1. ), 1. ); }`, { t: v(null), px: v(new THREE.Vector2()), th: v(0) });
    this.up = M(`varying vec2 vUv; uniform sampler2D t, t2; uniform vec2 px; void main(){ vec3 c = texture2D( t2, vUv ).rgb, s = vec3( 0. ); for( int y = -1; y <= 1; y ++ ) for( int x = -1; x <= 1; x ++ ) s += texture2D( t, vUv + vec2( float( x ), float( y ) ) * px ).rgb; gl_FragColor = vec4( c * .55 + s / 9. * .75, 1. ); }`, { t: v(null), t2: v(null), px: v(new THREE.Vector2()) });
    this.comp = M(`varying vec2 vUv; uniform sampler2D tC, tF, tB, tD, tW; uniform mat4 iVP, pVP; uniform vec3 sunC, lift, gam, gain; uniform float ex, sat, con, uBlur, uGrade, vol, str, bl, hurt; uniform vec2 res, rp;
      float ign( vec2 p ){ return fract( 52.9829189 * fract( dot( p, vec2( .06711056, .00583715 ) ) ) ); }
      vec3 aces( vec3 x ){ // film curve that lets very bright colours fade towards white instead of turning neon
        x = vec3( dot( x, vec3( .59719, .35458, .04823 ) ), dot( x, vec3( .076, .90834, .01566 ) ), dot( x, vec3( .0284, .13383, .83777 ) ) ) * 1.55; x = ( x * ( x + .0245786 ) - .000090537 ) / ( x * ( .983729 * x + .432951 ) + .238081 );
        return clamp( vec3( dot( x, vec3( 1.60475, -.53108, -.07367 ) ), dot( x, vec3( -.10208, 1.10813, -.00605 ) ), dot( x, vec3( -.00327, -.07276, 1.07602 ) ) ), 0., 1. ); }
      void main(){
        vec4 c0 = texture2D( tC, vUv ); vec3 c = c0.rgb; float n = ign( gl_FragCoord.xy );
        if( uBlur > .5 && c0.a > .5 ){ // blur along each pixel's motion since the last frame; the player's car (alpha 0) stays sharp
          vec4 h = iVP * vec4( vUv * 2. - 1., texture2D( tD, vUv ).r * 2. - 1., 1. ); vec4 p = pVP * vec4( h.xyz / h.w, 1. );
          vec2 vel = ( vUv - ( p.xy / p.w * .5 + .5 ) ) * str; vec2 e = ( vUv - .5 ) * vec2( 2., 1.7 ); vel *= smoothstep( .45, 1.15, length( e ) ); // the road ahead stays sharp, only the edges of the view streak
          float l = length( vel ); vel *= min( 1., .014 / max( l, 1e-5 ) );
          if( l > .0008 ){ float w = 1.; for( int i = 0; i < MB_N; i ++ ){ float t = ( float( i ) + n ) / float( MB_N ) - .5; vec4 s = texture2D( tC, vUv + vel * t ); float k = step( .5, s.a ); c += min( s.rgb, vec3( 30. ) ) * k; w += k; } c /= w; }
        }
        float wt = c0.a > .5 ? ( 1. - c0.a ) / .45 : 0.; if( wt > .03 ){ vec2 b = vec2( .75, 1.6 ) * rp; vec4 m = ( texture2D( tW, vUv ) * 2. + texture2D( tW, vUv + b ) + texture2D( tW, vUv - b ) + texture2D( tW, vUv + vec2( b.x, - b.y ) ) + texture2D( tW, vUv + vec2( - b.x, b.y ) ) ) / 6.; c = c * ( 1. - m.a * wt ) + m.rgb * wt; }
        vec4 f = texture2D( tF, vUv ); c *= mix( 1., f.r, .85 );
        c = c + sunC * f.g * vol + vec3( .8, .9, 1. ) * f.b; c += texture2D( tB, vUv ).rgb * bl;
        c = aces( c * ex ); c = pow( c, vec3( 1. / 2.2 ) );
        if( uGrade > .5 ){ c = pow( max( c * gain + lift * ( 1. - c ), 0. ), 1. / gam ); c = ( c - .5 ) * con + .5; float l = dot( c, vec3( .2126, .7152, .0722 ) ); c = mix( vec3( l ), c, sat );
          c += mix( vec3( -.004, .001, .008 ), vec3( .008, .003, -.006 ), smoothstep( .15, .8, l ) ); }
        vec2 q = vUv - .5; c *= 1. - dot( q, q ) * ( .34 + hurt ); 
        gl_FragColor = vec4( c + ( n - .5 ) / 160., 1. );
      }`, { tC: v(null), tF: v(null), tB: v(null), tD: v(null), tW: v(null), iVP: v(new THREE.Matrix4()), pVP: v(new THREE.Matrix4()), sunC: v(new THREE.Vector3()), lift: v(new THREE.Vector3()), gam: v(new THREE.Vector3(1, 1, 1)), gain: v(new THREE.Vector3(1, 1, 1)), ex: v(1), sat: v(1), con: v(1), uBlur: v(1), uGrade: v(1), vol: v(1), str: v(1), bl: v(0.09), hurt: v(0), res: v(new THREE.Vector2()), rp: v(new THREE.Vector2()) }, { MB_N: q.mb });
    this.aa = M(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; float L( vec3 c ){ return dot( c, vec3( .299, .587, .114 ) ); }
      void main(){ vec3 m = texture2D( t, vUv ).rgb; vec3 a = texture2D( t, vUv + vec2( -.5, -.5 ) * px ).rgb, b = texture2D( t, vUv + vec2( .5, -.5 ) * px ).rgb, c = texture2D( t, vUv + vec2( -.5, .5 ) * px ).rgb, d = texture2D( t, vUv + vec2( .5, .5 ) * px ).rgb;
        float lm = L( m ), la = L( a ), lb = L( b ), lc = L( c ), ld = L( d ), lo = min( lm, min( min( la, lb ), min( lc, ld ) ) ), hi = max( lm, max( max( la, lb ), max( lc, ld ) ) );
        vec2 g = vec2( - ( ( la + lb ) - ( lc + ld ) ), ( la + lc ) - ( lb + ld ) ); float r = max( ( la + lb + lc + ld ) * .03, .008 ); g = clamp( g / ( min( abs( g.x ), abs( g.y ) ) + r ), -7., 7. ) * px;
        vec3 A = .5 * ( texture2D( t, vUv - g / 6. ).rgb + texture2D( t, vUv + g / 6. ).rgb ), B = A * .5 + .25 * ( texture2D( t, vUv - g * .5 ).rgb + texture2D( t, vUv + g * .5 ).rgb ); float lB = L( B );
        vec3 o = lB < lo || lB > hi ? A : B; if( hi - lo < .045 ) o = m; gl_FragColor = vec4( o, 1. ); }`, { t: v(null), px: v(new THREE.Vector2()) });
    // Enlarging with a Catmull-Rom curve in five samples: keeps edges crisp where plain stretching smears them. Held
    // between the samples it is made of, so it cannot draw bright or dark lines beside an edge.
    this.out = M(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec2 p = vUv / px, c = floor( p - .5 ) + .5, f = p - c, w0 = f * ( -.5 + f * ( 1. - .5 * f ) ), w1 = 1. + f * f * ( -2.5 + 1.5 * f ), w2 = f * ( .5 + f * ( 2. - 1.5 * f ) ), w3 = f * f * ( -.5 + .5 * f ), w = w1 + w2, m = ( c + w2 / w ) * px, a = ( c - 1. ) * px, b = ( c + 2. ) * px;
      vec3 M0 = texture2D( t, m ).rgb, N = texture2D( t, vec2( m.x, a.y ) ).rgb, S = texture2D( t, vec2( m.x, b.y ) ).rgb, W = texture2D( t, vec2( a.x, m.y ) ).rgb, E = texture2D( t, vec2( b.x, m.y ) ).rgb;
      float k0 = w.x * w.y, kn = w.x * w0.y, ks = w.x * w3.y, kw = w0.x * w.y, ke = w3.x * w.y; vec3 o = ( M0 * k0 + N * kn + S * ks + W * kw + E * ke ) / ( k0 + kn + ks + kw + ke );
      gl_FragColor = vec4( clamp( o, min( M0, min( min( N, S ), min( W, E ) ) ), max( M0, max( max( N, S ), max( W, E ) ) ) ), 1. ); }`, { t: v(null), px: v(new THREE.Vector2()) });
  }
  resize(w, h, samples) {
    w = Math.max(16, w | 0); h = Math.max(16, h | 0); this.w = w; this.h = h; for (const k of ['main', 'f1', 'f2', 'fw', 'ldr', 'ldr2', 'b0', 'b1', 'b2', 'b3', 'u2', 'u1', 'u0']) this[k] && this[k].dispose();
    const rt = (a, b, o = {}) => new THREE.WebGLRenderTarget(Math.max(2, a | 0), Math.max(2, b | 0), { type: THREE.HalfFloatType, depthBuffer: false, ...o });
    const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.main = rt(w, h, { depthBuffer: true, depthTexture: dt, samples });
    this.f1 = rt(w / 2, h / 2); this.f2 = rt(w / 2, h / 2); this.fw = rt(w / 2, h / 2); this.ldr = rt(w, h, { type: THREE.UnsignedByteType }); const cv = this.r.domElement; this.same = Math.abs(cv.width - w) < 2 && Math.abs(cv.height - h) < 2; this.ldr2 = this.same || this.tsr ? null : rt(w, h, { type: THREE.UnsignedByteType });
    this.b0 = rt(w / 4, h / 4); this.b1 = rt(w / 8, h / 8); this.b2 = rt(w / 16, h / 16); this.b3 = rt(w / 32, h / 32); this.u2 = rt(w / 16, h / 16); this.u1 = rt(w / 8, h / 8); this.u0 = rt(w / 4, h / 4); if (this.tsr) this.tsr.resize(w, h, cv.width, cv.height); else this.first = true;
  }
  pass(m, t) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.scene, this.cam); }
  render(cam, sun, t, info) {
    const f = this.fx.uniforms, c = this.comp.uniforms, o = this.on, p = cam.projectionMatrix.elements;
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); if (this.first) { this.prev.copy(this.vp); this.first = false; if (this.tsr) this.tsr.reset = true; }
    f.iVP.value.copy(this.vp).invert(); f.tD.value = this.main.depthTexture; f.cam.value.copy(cam.position); f.sunD.value.copy(info.sunD); f.P.value.set(cam.near, cam.far, 1 / p[0], 1 / p[5]); f.px.value.set(2 / this.w, 2 / this.h); f.time.value = info.time; f.uAO.value = o.ao; f.uVol.value = o.vol;
    const sm = sun.shadow.map; f.hasS.value = sm && sun.castShadow ? 1 : 0; if (sm) f.tS.value = sm.texture; f.sM.value.copy(sun.shadow.matrix); f.lampI.value = info.lampI; f.lp.value.copy(info.lp); f.ld.value.copy(info.ld);
    this.pass(this.fx, this.f1); this.blur.uniforms.t.value = this.f1.texture; this.blur.uniforms.px.value.set(2 / this.w, 2 / this.h); this.pass(this.blur, this.f2);
    { const u = this.wet.uniforms; u.tD.value = this.main.depthTexture; u.tC.value = this.main.texture; u.P.value.copy(f.P.value); u.px.value.set(1 / this.w, 1 / this.h); u.up.value.set(0, 1, 0).transformDirection(cam.matrixWorldInverse); this.pass(this.wet, this.fw); c.tW.value = this.fw.texture; c.rp.value.set(2 / this.w, 2 / this.h); }
    if (o.bloom) {
      const D = (a, b, w, th) => { const u = this.down.uniforms; u.t.value = a.texture; u.px.value.set(1 / a.width, 1 / a.height); u.th.value = th; this.pass(this.down, b); };
      D(this.main, this.b0, 0, 1.1 / t.exp); D(this.b0, this.b1); D(this.b1, this.b2); D(this.b2, this.b3);
      const Up = (a, b, d) => { const u = this.up.uniforms; u.t.value = a.texture; u.t2.value = b.texture; u.px.value.set(1 / a.width, 1 / a.height); this.pass(this.up, d); };
      Up(this.b3, this.b2, this.u2); Up(this.u2, this.b1, this.u1); Up(this.u1, this.b0, this.u0);
    }
    c.tC.value = this.main.texture; c.tF.value = this.f2.texture; c.tB.value = this.u0.texture; c.tD.value = this.main.depthTexture; c.iVP.value.copy(f.iVP.value); c.pVP.value.copy(this.prev);
    c.sunC.value.fromArray(t.sun).multiplyScalar(t.sunI); c.vol.value = o.vol ? t.vol : 0; c.ex.value = t.exp; c.lift.value.fromArray(t.grade.lift); c.gam.value.fromArray(t.grade.gamma); c.gain.value.fromArray(t.grade.gain); c.sat.value = t.grade.sat; c.con.value = t.grade.con;
    c.uBlur.value = o.blur; c.uGrade.value = o.grade; c.bl.value = o.bloom ? 0.1 : 0; c.str.value = Math.min(1, 0.008 / Math.max(info.dt, 0.006)); c.hurt.value = info.speed * 0.3;
    this.pass(this.comp, this.ldr); if (this.tsr) { this.tsr.run(this.ldr.texture, this.main.depthTexture, info.cars || [], cam); this.prev.copy(this.vp); return; } this.aa.uniforms.t.value = this.ldr.texture; this.aa.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.aa, this.ldr2 || null); if (this.ldr2) { this.out.uniforms.t.value = this.ldr2.texture; this.out.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.out, null); } this.prev.copy(this.vp);
  }
}
