// People: one body shape with joints, bent by the graphics card. Everybody on the street is drawn in two calls, one for those near and one for those further off.
import * as THREE from 'three';
import { clamp, rng } from '../noise.js';
import { patch } from '../shared.js';
import { CHARACTERS } from './content/characters.js';

// what a corner of the shape belongs to: its colour and the limb that moves it
const SKIN = 0, TOP = 1, LEGS = 3, SHOE = 4, HAIR = 5, TRUNK = 0, HEAD = 1, ARM = 2, LEG = 3;
const COAT = { tee: 0, shirt: 1, bomber: 2, blazer: 3, overall: 4 }, CUT = { short: 1, curly: 2, long: 3, cap: 4, none: 0 }, BUILD = { slim: 0.94, athletic: 1, broad: 1.1 };
class Shape {
  constructor() { this.P = []; this.K = []; this.I = []; }
  // rings [x, y, z, rx, rz, squareness] joined to a skin with closed ends. `up`: which way the rings follow each other, 1 for bottom to top
  loft(R, seg, slot, limb, side = 0, only = 0, shape) {
    const o = this.P.length / 3; for (const [x, y, z, rx, rz, q = 1] of R) for (let i = 0; i < seg; i++) { const a = (i / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), 2 * q) + Math.pow(Math.abs(s), 2 * q), -1 / (2 * q)); const v = [x + c * k * rx, y, z + s * k * rz]; if (shape) shape(v, c, s); this.P.push(...v); this.K.push(slot, limb, side, only); }
    const flip = R[R.length - 1][1] < R[0][1]; const tri = (a, b, c) => (flip ? this.I.push(a, c, b) : this.I.push(a, b, c)); for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < seg; i++) { const a = o + j * seg + i, b = o + j * seg + ((i + 1) % seg), c = a + seg, d = b + seg; tri(a, c, b); tri(b, c, d); }
    for (const [j, w] of [[0, 1], [R.length - 1, 0]]) { const [x, y, z] = R[j], m = this.P.length / 3; this.P.push(x, y, z); this.K.push(slot, limb, side, only); for (let i = 0; i < seg; i++) { const a = o + j * seg + i, b = o + j * seg + ((i + 1) % seg); w ? tri(a, b, m) : tri(b, a, m); } }
  }
  done() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(this.K, 4)); g.setIndex(this.I); g.computeVertexNormals(); return g; }
}
function body(fine) {
  const S = new Shape(), n = fine ? 18 : 8, m = fine ? 12 : 6, few = (L) => (fine ? L : L.filter((e, i) => i === 0 || i === L.length - 1 || i % 2 === 0));
  // trunk, neck, head
  S.loft(few([[0, 0.885, 0, 0.125, 0.092], [0, 0.93, -0.004, 0.158, 0.112], [0, 0.985, -0.004, 0.163, 0.112], [0, 1.05, 0, 0.15, 0.1], [0, 1.12, 0.002, 0.15, 0.1], [0, 1.2, 0.004, 0.163, 0.108], [0, 1.29, 0.006, 0.18, 0.118], [0, 1.37, 0.002, 0.188, 0.114], [0, 1.425, -0.006, 0.178, 0.098], [0, 1.465, -0.012, 0.135, 0.076], [0, 1.492, -0.014, 0.078, 0.06], [0, 1.502, -0.014, 0.06, 0.054]]), n, TOP, TRUNK);
  S.loft([[0, 1.44, -0.012, 0.06, 0.056], [0, 1.5, -0.008, 0.055, 0.056], [0, 1.57, 0.002, 0.052, 0.056]], m, SKIN, TRUNK);
  const face = [[0, 1.553, 0.034, 0.024, 0.03], [0, 1.562, 0.03, 0.042, 0.053], [0, 1.582, 0.02, 0.054, 0.072], [0, 1.61, 0.01, 0.063, 0.085], [0, 1.64, 0.005, 0.069, 0.092], [0, 1.672, 0.002, 0.0725, 0.095], [0, 1.705, 0, 0.074, 0.096], [0, 1.74, -0.004, 0.071, 0.092], [0, 1.77, -0.008, 0.06, 0.078], [0, 1.79, -0.01, 0.04, 0.052], [0, 1.798, -0.01, 0.014, 0.018]]; S.loft(few(face), n, SKIN, HEAD, 0, 0, fine ? (v, c, s) => { if (s > 0.2) { const y = v[1], w = Math.exp(-((v[0] / 0.0135) ** 2)); v[2] += w * 0.021 * Math.exp(-(((y - 1.642) / 0.02) ** 2)); v[2] -= Math.exp(-(((Math.abs(v[0]) - 0.03) / 0.014) ** 2) - ((y - 1.683) / 0.014) ** 2) * 0.007; v[2] += Math.exp(-((v[0] / 0.022) ** 2) - ((y - 1.6) / 0.012) ** 2) * 0.005; } } : null);
  if (fine) for (const s of [-1, 1]) S.loft([[s * 0.073, 1.625, -0.006, 0.006, 0.01], [s * 0.079, 1.645, -0.01, 0.009, 0.018], [s * 0.081, 1.67, -0.012, 0.009, 0.02], [s * 0.076, 1.685, -0.01, 0.005, 0.01]], 8, SKIN, HEAD);
  // hair: a cap over the skull whose front edge dips into the forehead; one of four is shown
  const cap = (y0, out, only, lump = 0) => S.loft(few([[0, y0 - 0.012, -0.036, 0.052, 0.058], [0, y0 + 0.03, -0.018, 0.071 + out * 0.6, 0.084 + out * 0.6], [0, 1.69, -0.008, 0.076 + out, 0.096 + out], [0, 1.72, -0.006, 0.0765 + out, 0.098 + out], [0, 1.75, -0.006, 0.073 + out, 0.095 + out], [0, 1.78, -0.008, 0.06 + out, 0.08 + out], [0, 1.803 + out * 0.7, -0.01, 0.036 + out, 0.048 + out], [0, 1.812 + out, -0.01, 0.012, 0.014]]), n, HAIR, HEAD, 0, only, (v, c, s) => { const y = v[1], f = s > 0 ? clamp((1.742 - y) / 0.02) * clamp(s * 2.6 - (y < 1.7 ? 0.35 : 0)) : 0; v[2] -= f * (0.03 + 0.05 * s); v[0] *= 1 - f * 0.12; if (lump) { const q = 1 + lump * Math.sin(v[0] * 130 + y * 90) * Math.sin(y * 140 + v[2] * 110); v[0] *= q; v[2] *= q; } });
  cap(1.632, 0.007, 1); cap(1.615, 0.022, 2, 0.07); cap(1.6, 0.011, 3); S.loft([[0, 1.36, -0.105, 0.05, 0.014], [0, 1.42, -0.105, 0.082, 0.024], [0, 1.5, -0.085, 0.088, 0.036], [0, 1.6, -0.055, 0.086, 0.052], [0, 1.68, -0.045, 0.084, 0.056]], n, HAIR, HEAD, 0, 3);
  S.loft([[0, 1.708, -0.004, 0.083, 0.104], [0, 1.74, -0.006, 0.083, 0.103], [0, 1.785, -0.01, 0.07, 0.086], [0, 1.81, -0.012, 0.03, 0.036]], n, HAIR, HEAD, 0, 4); S.loft([[0, 1.711, 0.1, 0.062, 0.062], [0, 1.719, 0.1, 0.06, 0.06]], n, HAIR, HEAD, 0, 4);
  for (const s of [-1, 1]) {
    // arm with a hand that hangs half open
    S.loft(few([[s * 0.15, 1.438, -0.01, 0.026, 0.05], [s * 0.172, 1.418, -0.009, 0.044, 0.06], [s * 0.191, 1.38, -0.008, 0.053, 0.063], [s * 0.207, 1.32, -0.006, 0.05, 0.057], [s * 0.218, 1.24, -0.006, 0.045, 0.05], [s * 0.226, 1.17, -0.004, 0.042, 0.046], [s * 0.23, 1.13, -0.002, 0.041, 0.045], [s * 0.234, 1.08, 0, 0.041, 0.045], [s * 0.24, 1, 0.004, 0.036, 0.039], [s * 0.246, 0.92, 0.008, 0.031, 0.033], [s * 0.247, 0.905, 0.008, 0.03, 0.032]]), m, TOP, ARM, s);
    S.loft(few([[s * 0.246, 0.925, 0.008, 0.021, 0.026], [s * 0.247, 0.89, 0.01, 0.019, 0.029], [s * 0.247, 0.855, 0.013, 0.02, 0.04], [s * 0.244, 0.825, 0.016, 0.019, 0.041], [s * 0.238, 0.785, 0.02, 0.016, 0.036], [s * 0.229, 0.755, 0.024, 0.012, 0.027], [s * 0.224, 0.745, 0.025, 0.006, 0.014]]), fine ? 10 : 5, SKIN, ARM, s); if (fine) S.loft([[s * 0.236, 0.875, 0.034, 0.012, 0.012], [s * 0.231, 0.84, 0.056, 0.011, 0.011], [s * 0.224, 0.81, 0.062, 0.008, 0.008]], 7, SKIN, ARM, s);
    // leg and shoe
    S.loft(few([[s * 0.07, 0.96, -0.004, 0.07, 0.09], [s * 0.082, 0.91, -0.004, 0.083, 0.1], [s * 0.088, 0.84, 0, 0.082, 0.094], [s * 0.09, 0.74, 0.003, 0.074, 0.083], [s * 0.092, 0.62, 0.004, 0.064, 0.07], [s * 0.093, 0.53, 0.004, 0.058, 0.063], [s * 0.093, 0.49, 0.002, 0.057, 0.061], [s * 0.094, 0.42, -0.006, 0.056, 0.062], [s * 0.095, 0.32, -0.01, 0.053, 0.059], [s * 0.096, 0.2, -0.008, 0.049, 0.054], [s * 0.097, 0.09, -0.004, 0.05, 0.057], [s * 0.097, 0.07, -0.002, 0.049, 0.056]]), m, LEGS, LEG, s);
    S.loft([[s * 0.099, 0, 0.036, 0.047, 0.128, 1.35], [s * 0.099, 0.022, 0.036, 0.049, 0.131, 1.35], [s * 0.099, 0.045, 0.03, 0.046, 0.12, 1.2], [s * 0.099, 0.068, 0.01, 0.043, 0.092], [s * 0.098, 0.095, -0.012, 0.038, 0.056]], m, SHOE, LEG, s);
  }
  return S.done();
}
const JOINTS = `
  attribute vec4 part, iA, iB; vec3 gN;
  void turn( inout vec3 p, vec3 c, float a ){ float s = sin( a ), k = cos( a ); p -= c; p = vec3( p.x, p.y * k + p.z * s, p.z * k - p.y * s ) + c; gN = vec3( gN.x, gN.y * k + gN.z * s, gN.z * k - gN.y * s ); }
  void tilt( inout vec3 p, vec3 c, float a ){ float s = sin( a ), k = cos( a ); p -= c; p = vec3( p.x * k - p.y * s, p.x * s + p.y * k, p.z ) + c; gN = vec3( gN.x * k - gN.y * s, gN.x * s + gN.y * k, gN.z ); }
  void spin( inout vec3 p, float a ){ float s = sin( a ), k = cos( a ); p = vec3( p.x * k + p.z * s, p.y, p.z * k - p.x * s ); gN = vec3( gN.x * k + gN.z * s, gN.y, gN.z * k - gN.x * s ); }
  // iA: step phase, gait (1 walks, 2 runs), in the air, talking. iB: build, coat, hair, hands up (climbing or falling)
  vec3 pose( vec3 p, vec3 n ){
    gN = n; if( part.w > .5 && abs( part.w - iB.z ) > .3 ) return vec3( 0., 1.6, 0. ); float w = clamp( iA.y, 0., 1. ), r = clamp( iA.y - 1., 0., 1. ), sd = part.z, ph = iA.x + ( sd < 0. ? 3.14159 : 0. ), amp = mix( .44, .98, r ) * w, idle = ( 1. - w ) * ( 1. - iA.z ), t = iA.x;
    if( part.y > 2.5 ){
      float th = amp * sin( ph ) + .16 * r, kn = w * ( mix( .1, .34, r ) + mix( .85, 1.6, r ) * pow( max( 0., cos( ph ) ), 1.6 ) ) + .03; th = mix( th, sd > 0. ? 1. : .3, iA.z ); kn = mix( kn, sd > 0. ? 1.45 : .75, iA.z );
      turn( p, vec3( 0., .075, -.01 ), ( .55 * kn - .75 * th ) * smoothstep( .1, .06, p.y ) * ( 1. - .5 * r ) ); turn( p, vec3( 0., .5, .0 ), - kn * smoothstep( .57, .43, p.y ) ); turn( p, vec3( 0., .93, 0. ), th * smoothstep( 1., .84, p.y ) ); tilt( p, vec3( sd * .09, .93, 0. ), sd * .035 * idle );
    } else if( part.y > 1.5 ){
      float sh = - mix( .42, .85, r ) * w * sin( ph ), el = mix( .16, mix( .28, 1.45, r ), w ), side = .07 + .05 * r; sh += iA.w * ( sd < 0. ? .42 + .2 * sin( t * 2.3 ) : .16 * max( 0., sin( t * 1.1 ) ) ); el += iA.w * ( sd < 0. ? 1.15 + .3 * sin( t * 3.1 ) : .8 * max( 0., sin( t * 1.1 ) ) );
      sh = mix( sh, .5 * sd, iA.z ); side = mix( side, .75, iA.z * ( 1. - iB.w ) ); el = mix( el, .9, iA.z ); sh = mix( sh, 2.75, iB.w ); el = mix( el, .35, iB.w );
      turn( p, vec3( sd * .23, 1.135, 0. ), el * smoothstep( 1.19, 1.08, p.y ) ); turn( p, vec3( sd * .185, 1.41, -.008 ), sh ); tilt( p, vec3( sd * .185, 1.41, 0. ), sd * side );
    } else if( part.y > .5 ){ turn( p, vec3( 0., 1.55, 0. ), - .06 * iA.w * sin( t * 1.7 ) ); spin( p, .12 * idle * sin( t * .53 ) ); }
    float up = part.y > 2.5 ? 0. : smoothstep( .95, 1.25, p.y ); if( part.y < 2.5 ){ if( part.y > .5 ) up = 1.; spin( p, - sin( t ) * .13 * w * up ); turn( p, vec3( 0., 1., 0. ), - ( .02 * w + .17 * r ) * up ); if( part.y < 1.5 ) p.z += .004 * idle * sin( t * 1.3 ) * smoothstep( 1.1, 1.3, p.y ); }
    float fe = step( 1.5, iB.x ), hy = p.y; p.x *= ( iB.x - fe ) * mix( 1., 1. - .1 * smoothstep( 1.15, 1.4, hy ) + .05 * smoothstep( .2, .0, abs( hy - .98 ) ) - .06 * smoothstep( .12, .0, abs( hy - 1.12 ) ), fe ); p.y -= w * ( 1. - iA.z ) * .92 * ( 1. - cos( amp * sin( iA.x ) ) ) - r * .055 * abs( cos( iA.x ) ) ; return p; }`;
const UNPACK = 'vec3 tint( float f ){ vec3 c = vec3( floor( f / 65536. ), mod( floor( f / 256. ), 256. ), mod( f, 256. ) ) / 255.; return pow( c, vec3( 2.2 ) ); }';
const MAX = 40;
export class Crowd {
  constructor(scene, near = 16) {
    this.near = near; this.meshes = [true, false].map((fine) => this.make(scene, fine)); this.set = new Map(); this.n = [0, 0];
  }
  make(scene, fine) {
    const g = body(fine), A = (k) => new THREE.InstancedBufferAttribute(new Float32Array(MAX * k), k).setUsage(THREE.DynamicDrawUsage); for (const [n, k] of [['iA', 4], ['iB', 4], ['iC', 4], ['iD', 4]]) g.setAttribute(n, A(k));
    const m = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), (s) => {
      s.vertexShader = JOINTS + UNPACK + 'attribute vec4 iC, iD; varying vec3 vR; flat varying vec4 vS; flat varying vec3 vC0, vC1, vC2, vC3;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 q0 = pose( position, normal ), objectNormal = gN;').replace('#include <begin_vertex>', 'vec3 transformed = q0; if( iD.w > .5 ) transformed = vec3( 0., -90., 0. ); vR = position; vS = vec4( part.xy, iB.y, iD.z ); vC0 = tint( iC.x ); vC1 = tint( iC.y ); vC2 = tint( iC.z ); vC3 = part.x > 4.5 ? tint( iD.y ) : part.x > 3.5 ? tint( iD.x ) : tint( iC.w );');
      s.fragmentShader = `varying vec3 vR; flat varying vec4 vS; flat varying vec3 vC0, vC1, vC2, vC3; float gR; float cr( float e, float d ){ return smoothstep( e + fwidth( d ) * .7, e - fwidth( d ) * .7, d ); }\n` + s.fragmentShader.replace('#include <map_fragment>', `
        vec3 c = vC3, p = vR; float k = vS.x, coat = vS.z, x = abs( p.x ); gR = .82;
        if( k < .5 ){ c = vC0; gR = .5; if( vS.y > .5 && vS.y < 1.5 && p.z > .02 ){ // the face
            vec2 e = vec2( x - .0295, p.y - 1.684 ); float lid = cr( 1., length( e / vec2( .0155, .0082 ) ) ), iris = cr( .0062, length( e + vec2( .001, 0. ) ) ), line = cr( .0022, abs( length( e / vec2( 1.55, .95 ) ) - .0096 ) ) * step( 0., e.y ); c = mix( c, vec3( .62, .6, .57 ), lid * .85 ); c = mix( c, vec3( .03, .017, .01 ), iris * lid ); c = mix( c, vC0 * .2, line * .8 );
            float brow = cr( .0036, abs( p.y - 1.7035 + ( x - .03 ) * ( x - .03 ) * 9. ) ) * cr( .0165, abs( x - .031 ) ); if( mod( vS.w, 2. ) > .5 && p.x > .036 && p.x < .0395 ) brow = 0.; c = mix( c, vec3( .02, .014, .01 ), brow * .85 ); if( mod( floor( vS.w / 2. ), 2. ) > .5 ){ float jaw = smoothstep( 1.634, 1.622, p.y - x * x * 7. ) * smoothstep( .0, .012, p.z - .0 ), cheek = smoothstep( .05, .058, x ) * smoothstep( 1.672, 1.655, p.y ), mou = cr( .0045, abs( p.y - 1.6165 + x * .22 ) ) * cr( .025, x ); float hairy = max( jaw, max( cheek, mou ) ) * ( .84 + .16 * sin( p.x * 900. ) * sin( p.y * 760. ) ); c = mix( c, vS.w > 7.5 ? vec3( .33, .31, .29 ) : vec3( .017, .012, .009 ), hairy * .9 ); gR = mix( gR, .9, hairy ); } float lip = cr( 1., length( vec2( p.x / .0225, ( p.y - 1.6015 ) / .0072 ) ) ); c = mix( c, vC0 * vec3( .82, .5, .5 ), lip * .75 ); c *= 1. - .55 * cr( .0011, abs( p.y - 1.6015 - x * x * 3. ) ) * cr( .021, x ); c *= 1. - .35 * cr( .004, length( vec2( x - .0075, p.y - 1.6305 ) ) ); c *= 1. - .16 * smoothstep( .012, .0, abs( length( e ) - .018 ) ) * step( e.y, 0. ); c = mix( c, vC0 * vec3( 1.06, .82, .78 ), .35 * smoothstep( .022, .0, length( vec2( x - .044, p.y - 1.645 ) ) ) );
          } if( vS.y > 1.5 && p.y < .8 ) c *= .92; }
        else if( k < 1.5 ){ c = vC1; float arm = step( 1.5, vS.y );
          if( arm > .5 ){ if( coat < 1.5 && p.y < 1.235 ){ c = vC0; gR = .5; } if( coat < 1.5 ) c *= 1. - .3 * cr( .006, abs( p.y - 1.24 ) ); if( coat > 1.5 && coat < 2.5 && p.y < .955 ) c *= .55 + .25 * step( .5, fract( p.y * 90. ) ); if( coat > 2.5 && coat < 3.5 && p.y < .925 ) c = vC2; }
          else { float open = coat > 1.5 && coat < 3.5 ? ( coat < 2.5 ? .034 + .1 * smoothstep( 1.32, 1.5, p.y ) : .012 + .3 * max( 0., p.y - 1.14 ) ) : coat < .5 ? -1. : .1 * smoothstep( 1.36, 1.5, p.y ); if( p.z > 0. ){ float in0 = cr( open, x ); if( coat > .5 && coat < 1.5 ) c = mix( c, vC0, in0 ); else if( coat < 3.5 ) c = mix( c, vC2, in0 ); if( coat > 1.5 && coat < 3.5 ) c *= 1. - .45 * cr( .005, abs( x - open ) ) * ( 1. - in0 ); if( coat > 2.5 && coat < 3.5 ) c *= 1. - .22 * cr( .004, abs( x - open - .035 ) ) * step( 1.2, p.y ); if( coat > .5 && coat < 1.5 ) c *= 1. - .3 * cr( .0025, abs( p.x - .004 ) ); if( ( coat > 1.5 && coat < 3.5 || coat < .5 ) && p.y > 1.43 && x < ( p.y - 1.43 ) * 1.1 ) c = vC0; }
            if( coat > 1.5 && coat < 2.5 && p.y < 1.02 && p.y > .965 ) c *= .55 + .25 * step( .5, fract( atan( p.x, p.z ) * 14. ) ); if( coat > 3.5 ){ c *= 1. - .3 * cr( .003, abs( p.x ) ) * step( 0., p.z ); c = mix( c, c * .7, cr( .035, abs( p.y - 1.33 ) ) * cr( .04, abs( x - .085 ) ) * step( 0., p.z ) ); } if( coat < 2.5 && p.y < ( coat > 1.5 ? .962 : .985 ) ) c = p.y > .945 ? vec3( .02, .016, .014 ) : vC3; c *= 1. - .16 * smoothstep( .3, .9, sin( p.y * 74. + sin( p.x * 31. ) * 1.6 + p.z * 22. ) ) * smoothstep( 1.22, 1.04, p.y ); } c *= 1. - .14 * arm * smoothstep( .4, .95, sin( p.y * 88. + p.x * 40. ) ) * smoothstep( .13, .02, abs( p.y - 1.13 ) ); }
        else if( k < 3.5 ){ if( mod( floor( vS.w / 4. ), 2. ) > .5 ){ if( p.y < .56 ) c = vC0; c *= 1. - .35 * cr( .006, abs( p.y - .56 ) ); } c *= .92 + .12 * sin( p.y * 60. + p.x * 30. ) * smoothstep( .3, .12, p.y ); if( p.y > .925 && coat < 3.5 ) c = vec3( .025, .02, .018 ); c *= 1. - .22 * cr( .0025, abs( abs( p.z ) - .0 ) ); }
        else if( k < 4.5 ){ c = p.y < .024 ? mix( vec3( .55 ), c, .25 ) : c; gR = .55; }
        else { c *= .75 + .5 * fract( sin( floor( atan( p.x, p.z + .02 ) * 42. ) * 12.9 ) * 437.5 ); gR = .6; } diffuseColor.rgb = c;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gR;');
    }, 'crowd');
    const o = new THREE.InstancedMesh(g, m, MAX); o.frustumCulled = false; o.count = 0; o.castShadow = !fine; o.receiveShadow = true; o.renderOrder = 2; o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (!fine) { o.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); o.customDepthMaterial.onBeforeCompile = (s) => { s.vertexShader = JOINTS + '\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = pose( position, vec3( 0., 1., 0. ) );'); }; } scene.add(o); return o;
  }
  begin(cam) { this.n[0] = this.n[1] = 0; this.eye = cam.position; }
  // p: x y z yaw, look, phase, gait, air, talk, up, lie (0 stands, 1 lies on the back)
  add(p) {
    const d = Math.hypot(p.x - this.eye.x, p.z - this.eye.z), fine = d < (p.big ? this.near * 2 : this.near); if (fine) this.put(0, p, 0); this.put(1, p, fine ? 1 : 0); // the light shape always casts the shadow
  }
  put(k, p, hidden) {
    const i = this.n[k]; if (i >= MAX) return; this.n[k]++; const o = this.meshes[k], a = o.geometry.attributes, L = p.look, h = L.h, lie = p.lie || 0; eul.set(-lie * Math.PI * 0.5, p.yaw, 0, 'YXZ'); mat.compose(pos.set(p.x - Math.sin(p.yaw) * 0, p.y + lie * 0.13, p.z), quat.setFromEuler(eul), scl.set(h, h, h)); o.setMatrixAt(i, mat);
    a.iA.setXYZW(i, p.phase, p.gait || 0, p.air || 0, p.talk || 0); a.iB.setXYZW(i, L.build, L.coat, L.cut, p.up || 0); a.iC.setXYZW(i, L.skin, L.top, L.inner, L.legs); a.iD.setXYZW(i, L.shoes, L.hair, L.scar, hidden);
  }
  end() { this.meshes.forEach((o, k) => { o.count = this.n[k]; o.visible = this.n[k] > 0; o.instanceMatrix.needsUpdate = true; const a = o.geometry.attributes; for (const n of ['iA', 'iB', 'iC', 'iD']) a[n].needsUpdate = true; }); }
  dispose() { for (const o of this.meshes) { o.removeFromParent(); o.geometry.dispose(); o.material.dispose(); if (o.customDepthMaterial) o.customDepthMaterial.dispose(); o.dispose(); } }
}
const eul = new THREE.Euler(), quat = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), mat = new THREE.Matrix4();
export const gait = (v) => (v < 0.15 ? 0 : v < 1.7 ? clamp(v / 1.3) : 1 + clamp((v - 1.7) / 4)); // speed to step pattern
export function lookOf(id, cast = CHARACTERS) { const c = cast[id], l = c.looks || {}; return { h: c.height ? c.height / 1.8 : 1, build: BUILD[l.build] || 1, coat: COAT[l.coat] ?? 0, cut: CUT[l.cut] ?? 1, skin: l.skin ?? 0xc98f6b, hair: l.hair ?? 0x2a1d15, top: l.top ?? 0x5a6fc0, inner: l.inner ?? 0xf4efe2, legs: l.legs ?? 0x23303f, shoes: l.shoes ?? 0x2b2018, scar: (l.mark ? 1 : 0) + (l.beard ? 2 : 0) }; }
// somebody on the street, the same person for the same number
const PEOPLE = new Map(), SK = [0xe2b597, 0xc98f6b, 0xa76f4c, 0x7d4f36, 0x5a3626, 0xd6a184], HR = [0x14100e, 0x2a1d15, 0x5a3a22, 0x9a7a4a, 0x8c867e, 0x3a2016], TP = [0xe85a6a, 0x2fa7a0, 0xffc860, 0xf4efe2, 0x5a6fc0, 0xd97fb0, 0x23262e, 0x8ac6b0, 0xe07a3c, 0xb7a0d8], LG = [0x23303f, 0xcdbd9c, 0x1c1a22, 0x6f7f92, 0xe8e2d4, 0x5a4a3a], SH = [0xe9e6dc, 0x2b2018, 0x6b4a30, 0x141216];
export function stranger(n) { let l = PEOPLE.get(n); if (!l) { const r = rng(n * 977 + 13), o = (a) => a[Math.floor(r() * a.length)], cut = r(), she = r() < 0.5, old = r() < 0.2, grey = 0xaaa59c; l = { old, h: (she ? 0.88 : 0.94) + r() * 0.1 - (old ? 0.02 : 0), build: (she ? 1.9 : 0.92) + r() * (she ? 0.16 : 0.24), coat: [0, 0, 1, 1, 2, 3][Math.floor(r() * 6)], cut: she ? (cut < 0.72 ? 3 : cut < 0.9 ? 2 : 4) : cut < 0.55 ? 1 : cut < 0.72 ? 2 : cut < 0.77 ? 3 : cut < 0.93 ? 4 : 5, skin: o(SK), hair: o(HR), top: o(TP), inner: o([0xf4efe2, 0x1c1a22, 0xd8dde2]), legs: o(LG), shoes: o(SH), scar: 0 }; const beard = !she && r() < 0.4, shorts = l.coat < 2 && r() < 0.35; l.scar = (beard ? 2 : 0) + (shorts ? 4 : 0) + (beard && old ? 8 : 0); if (old) l.hair = grey; if (l.cut === 4) l.hair = o(TP); if (PEOPLE.size > 400) PEOPLE.clear(); PEOPLE.set(n, l); } return l; }
export const OFFICER = { h: 1.01, build: 1.05, coat: 1, cut: 4, skin: 0xc98f6b, hair: 0x1a2440, top: 0x2a3f6e, inner: 0x2a3f6e, legs: 0x1a2236, shoes: 0x141216, scar: 0 };
