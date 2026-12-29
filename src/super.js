// Temporal super resolution. The 3D picture is drawn smaller than the screen, but every frame looks through a slightly
// different spot of each pixel; this puts the frames of the last moment together into one picture with all the
// screen's own pixels. Fine things (branches, wires, lettering) get real detail this way, which stretching cannot give.
import * as THREE from 'three';
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }';
const M = (fs, uniforms, defines = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, defines, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
const v = (x) => ({ value: x }), N = 8; // cars whose own movement is followed
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const m = new THREE.Matrix4();

export class Super {
  constructor(pass) {
    this.pass = pass; this.i = 0; this.j = new THREE.Vector2(); this.vp = new THREE.Matrix4(); this.vpj = new THREE.Matrix4(); this.pvp = new THREE.Matrix4(); this.reset = true; this.was = new WeakMap(); this.sharp = 0.8;
    const arr = () => v(Array.from({ length: N }, () => new THREE.Matrix4()));
    // how far each pixel moved since the last frame. Taken from the nearest thing around it, so edges move with the object and not with what is behind
    this.move = M(`layout( location = 1 ) out vec4 oLo; layout( location = 2 ) out vec4 oHi; varying vec2 vUv; uniform highp sampler2D tD; uniform sampler2D t; uniform mat4 iVP, VP, pVP, inv[ ${N} ], dif[ ${N} ]; uniform vec2 px, out_; uniform vec3 cam; uniform int n;
      void main(){ vec2 at = vUv; float d = texture2D( tD, vUv ).r, me = ( 1. - d ) * .95; bvec4 f; for( int i = 0; i < 4; i ++ ){ vec2 o = vUv + vec2( i < 2 ? -1. : 1., i == 0 || i == 2 ? -1. : 1. ) * px; float k = texture2D( tD, o ).r; f[ i ] = 1. - k < me; if( k < d ){ d = k; at = o; } }
        float thin = ( f.x && f.w ) || ( f.y && f.z ) ? -1. : 1.; // nearer than both its sides: a wire, post or twig
        vec4 h = iVP * vec4( at * 2. - 1., d * 2. - 1., 1. ); vec4 w = vec4( h.xyz / h.w, 1. ), q = w;
        if( d < 1. ) for( int i = 0; i < ${N}; i ++ ){ if( i >= n ) break; vec3 l = ( inv[ i ] * w ).xyz; if( abs( l.x ) < 1.35 && abs( l.z ) < 3.1 && l.y > .05 && l.y < 2.1 ){ q = dif[ i ] * w; break; } }
        vec4 a = VP * w, b = pVP * q; vec2 mv = ( a.xy / a.w - b.xy / b.w ) * .5; float hold = 1.;
        if( thin < 0. ){ vec4 f = vec4( cam + ( w.xyz - cam ) * 60., 1. ), fa = VP * f, fb = pVP * f; if( length( ( mv - ( fa.xy / fa.w - fb.xy / fb.w ) * .5 ) * out_ ) < 1.2 ) hold = -1.; } // it hardly moves against what is behind it: safe to remember
        gl_FragColor = vec4( mv, min( a.w, 6e4 ) * hold, min( b.w, 6e4 ) * thin );
        // the range of colours around this spot: what the older picture may show here. Worked out once per drawn pixel, not once per screen pixel
        vec3 k = texture2D( t, vUv ).rgb, n_ = texture2D( t, vUv + vec2( 0., px.y ) ).rgb, e = texture2D( t, vUv + vec2( px.x, 0. ) ).rgb, w_ = texture2D( t, vUv - vec2( px.x, 0. ) ).rgb, d_ = texture2D( t, vUv - vec2( 0., px.y ) ).rgb;
        vec3 lo = min( min( min( n_, e ), min( w_, d_ ) ), k ), hi = max( max( max( n_, e ), max( w_, d_ ) ), k ), m = ( k + n_ + e + w_ + d_ ) * .2, sd = sqrt( max( ( k * k + n_ * n_ + e * e + w_ * w_ + d_ * d_ ) * .2 - m * m, 0. ) );
        vec3 r = sd * mix( 1.7, 1.1, clamp( length( mv * out_ ) / 60., 0., 1. ) ) + .006; oLo = vec4( max( m - r, lo - .01 ), 1. ); oHi = vec4( min( m + r, hi + .01 ), 1. ); }`,
    { tD: v(null), t: v(null), iVP: v(this.vpj.clone()), VP: v(this.vp), pVP: v(this.pvp), inv: arr(), dif: arr(), px: v(new THREE.Vector2()), out_: v(new THREE.Vector2()), cam: v(new THREE.Vector3()), n: v(0) });
    this.join = M(`varying vec2 vUv; uniform sampler2D t, tH, tM, tP, tLo, tHi; uniform vec2 res, out_, jit; uniform float fresh;
      // the picture so far, read with a sharp curve so it does not get softer each time it moves. Alpha: how long a thin thing is still remembered
      vec4 old( vec2 u ){ vec2 p = u * out_, c = floor( p - .5 ) + .5, f = p - c, w0 = f * ( -.5 + f * ( 1. - .5 * f ) ), w1 = 1. + f * f * ( -2.5 + 1.5 * f ), w2 = f * ( .5 + f * ( 2. - 1.5 * f ) ), w3 = f * f * ( -.5 + .5 * f ), w = w1 + w2; vec2 m = ( c + w2 / w ) / out_, a = ( c - 1. ) / out_, b = ( c + 2. ) / out_;
        float k0 = w.x * w.y, kn = w.x * w0.y, ks = w.x * w3.y, kw = w0.x * w.y, ke = w3.x * w.y; vec4 C = texture2D( tH, m ); return vec4( max( ( C.rgb * k0 + texture2D( tH, vec2( m.x, a.y ) ).rgb * kn + texture2D( tH, vec2( m.x, b.y ) ).rgb * ks + texture2D( tH, vec2( a.x, m.y ) ).rgb * kw + texture2D( tH, vec2( b.x, m.y ) ).rgb * ke ) / ( k0 + kn + ks + kw + ke ), 0. ), C.a ); }
      void main(){
        vec2 p = vUv * res - jit, c = floor( p ) + .5, g = 1. / res, q = c * g; vec4 Z = texture2D( tM, q ); vec2 u = vUv - Z.xy; vec3 s = texture2D( t, p * g ).rgb; // s: this frame alone, stretched
        if( fresh > .5 || min( u.x, u.y ) < 0. || max( u.x, u.y ) > 1. ){ gl_FragColor = vec4( s, 0. ); return; }
        vec3 k = texture2D( t, q ).rgb, a = texture2D( tLo, q ).rgb, b = texture2D( tHi, q ).rgb, m = ( a + b ) * .5;
        vec4 O = texture2D( tP, u ); float thin = step( Z.w, 0. ); // thin: some frames miss it altogether, which must not wipe it out
        // did something nearer, moving differently, cover this spot a moment ago? Then there is nothing to remember
        float go = length( ( O.xy - Z.xy ) * out_ ), hid = step( 1., go ) * step( abs( O.z ), abs( Z.w ) * .95 ), speed = length( Z.xy * out_ ), fast = clamp( speed / 60., 0., 1. ); vec4 H = speed > 45. ? texture2D( tH, u ) : old( u ); float keep = step( .17, H.a ) * step( go, 1. );
        vec3 mid = m, x = H.rgb - mid, y = abs( x ) / ( ( b - a ) * .5 + .002 ); float far = max( y.x, max( y.y, y.z ) ); vec3 h = far > 1. && keep < .5 ? mid + x / far : H.rgb;
        vec2 o = ( c - p ) * out_ * g; float wn = max( 0., 1. - dot( o, o ) * .55 ); wn *= wn; // how close this frame's sample came to this very pixel
        float lost = max( hid, clamp( ( far - 1. ) * .6, 0., 1. ) * ( 1. - keep ) ), al = wn * ( thin > .5 && Z.z > 0. ? .3 : .11 ); al = mix( mix( max( al, .015 ), .28, min( 1., speed / 30. ) * .6 + fast * .4 ), .5, lost ); float bare = max( lost, min( 1., speed / 22. ) ); vec3 now = mix( mix( s, m, .45 * bare ), k, wn * ( 1. - bare ) ); // nothing to lean on: smooth the steps instead of showing single dots
        gl_FragColor = vec4( mix( h, now, al ), max( step( Z.z, 0. ), H.a - .34 ) * ( 1. - hid ) ); }`,
    { t: v(null), tH: v(null), tM: v(null), tP: v(null), tLo: v(null), tHi: v(null), res: v(new THREE.Vector2()), out_: v(new THREE.Vector2()), jit: v(this.j), fresh: v(1) });
    // to the screen, with a little contrast between neighbours. The amount is held to what the neighbours allow, so there is no bright or dark line beside an edge
    this.show = M(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 e = texture2D( t, vUv ).rgb, b = texture2D( t, vUv + vec2( 0., px.y ) ).rgb, d = texture2D( t, vUv - vec2( px.x, 0. ) ).rgb, f = texture2D( t, vUv + vec2( px.x, 0. ) ).rgb, h = texture2D( t, vUv - vec2( 0., px.y ) ).rgb;
      vec3 lo = min( min( b, d ), min( f, h ) ), hi = max( max( b, d ), max( f, h ) ), l = max( - min( lo, e ) / ( 4. * hi + 1e-4 ), ( 1. - max( hi, e ) ) / min( 4. * lo - 4., -1e-4 ) ); float w = max( -.1875, min( max( l.r, max( l.g, l.b ) ), 0. ) ) * k;
      float n = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ); gl_FragColor = vec4( ( ( b + d + f + h ) * w + e ) / ( 4. * w + 1. ) + ( n - .5 ) / 255., 1. ); }`, { t: v(null), k: v(1), px: v(new THREE.Vector2()) });
  }
  // w, h: size drawn; W, H: size of the screen
  resize(w, h, W, H) {
    this.w = w; this.h = h; const half = { count: 3, type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }; if (this.mv) { this.mv.dispose(); this.mp.dispose(); } this.mv = new THREE.WebGLRenderTarget(w, h, half); this.mp = new THREE.WebGLRenderTarget(w, h, half);
    if (this.W !== W || this.H !== H) { if (this.a) { this.a.dispose(); this.b.dispose(); } const o = { type: 'UNSIGNED_INT_2_10_10_10_REV', internalFormat: 'RGB10_A2', depthBuffer: false }; this.a = new THREE.WebGLRenderTarget(W, H, o); this.b = new THREE.WebGLRenderTarget(W, H, o); this.W = W; this.H = H; this.reset = true; }
  }
  // shift the view by part of a pixel, for the main picture only
  shift(cam) { const k = Math.max(8, Math.min(24, Math.round(8 * (this.W / this.w) ** 2))); this.i = (this.i + 1) % k; this.j.set(halton(this.i + 1, 2) - 0.5, halton(this.i + 1, 3) - 0.5); this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const e = cam.projectionMatrix.elements; this.e8 = e[8]; this.e9 = e[9]; e[8] += (2 * this.j.x) / this.w; e[9] += (2 * this.j.y) / this.h; this.vpj.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); }
  back(cam) { const e = cam.projectionMatrix.elements; e[8] = this.e8; e[9] = this.e9; }
  run(colour, depth, cars, cam) {
    const u = this.move.uniforms; u.cam.value.copy(cam.position); u.out_.value.set(this.W, this.H); if (this.reset) this.pvp.copy(this.vp); u.tD.value = depth; u.t.value = colour; u.iVP.value.copy(this.vpj).invert(); u.px.value.set(1 / this.w, 1 / this.h); let n = 0;
    for (const o of cars) { const old = this.was.get(o); if (old && n < N && !this.reset) { m.copy(o.matrixWorld).invert(); u.inv.value[n].copy(m); u.dif.value[n].multiplyMatrices(old, m); n++; } if (old) old.copy(o.matrixWorld); else this.was.set(o, o.matrixWorld.clone()); } u.n.value = n;
    this.pass(this.move, this.mv); const k = this.join.uniforms; k.t.value = colour; k.tH.value = this.a.texture; k.tM.value = this.mv.textures[0]; k.tLo.value = this.mv.textures[1]; k.tHi.value = this.mv.textures[2]; k.tP.value = this.mp.textures[0]; k.res.value.set(this.w, this.h); k.out_.value.set(this.W, this.H); k.fresh.value = this.reset ? 1 : 0; this.pass(this.join, this.b);
    this.show.uniforms.t.value = this.b.texture; this.show.uniforms.k.value = this.sharp; this.show.uniforms.px.value.set(1 / this.W, 1 / this.H); this.pass(this.show, null); const x = this.a; this.a = this.b; this.b = x; const y = this.mv; this.mv = this.mp; this.mp = y; this.pvp.copy(this.vp); this.reset = false;
  }
}
