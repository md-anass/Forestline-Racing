// Light glows on every car's lamps, and the blurred look of wheels that turn fast. One draw call each.
import * as THREE from 'three';
import { U } from './shared.js';
import { cars, rimColour } from './cars.js';
const MG = 120, MW = 40, v = new THREE.Vector3(), n = new THREE.Vector3(), eye = new THREE.Vector3(), m = new THREE.Matrix4(), s = new THREE.Vector3(), c = new THREE.Color();
const ease = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// where the lamps sit: the middle of the lamp mesh on each side of the car
function lamps(car) {
  const out = []; for (const mesh of car.panels) { const p = mesh.userData.p; if (p !== 'head' && p !== 'tail') continue; const a = mesh.userData.src.attributes.position;
    for (const side of [1, -1]) { let x = 0, y = 0, z = 0, k = 0; for (let i = 0; i < a.count; i++) if (a.getX(i) * side > 0.3) { x += a.getX(i); y += a.getY(i); z += a.getZ(i); k++; } if (k) out.push({ p, side, x: x / k, y: y / k, z: z / k + (p === 'head' ? 0.1 : -0.1) }); } }
  return out;
}
const known = new Map();
export class Glow {
  constructor(scene) {
    this.on = true; const g = new THREE.BufferGeometry(), A = (k) => new THREE.BufferAttribute(new Float32Array(MG * k), k).setUsage(THREE.DynamicDrawUsage); this.p = A(3); this.c = A(4); g.setAttribute('position', this.p); g.setAttribute('c', this.c);
    const keep = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }; // the alpha channel marks the player's car for the motion blur: leave it alone
    this.mat = new THREE.ShaderMaterial({ ...keep, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { h: { value: 500 } },
      vertexShader: 'attribute vec4 c; uniform float h; varying vec3 k; void main(){ vec4 e = viewMatrix * vec4( position, 1. ); e.xyz *= 1. - min( .45 / max( - e.z, 1. ), .3 ); gl_Position = projectionMatrix * e; k = c.rgb; gl_PointSize = c.a <= 0. ? 0. : clamp( h * c.a / max( - e.z, .5 ), 3., 300. ); }',
      fragmentShader: 'varying vec3 k; void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = length( p ), f = max( 1. - r, 0. ); gl_FragColor = vec4( k * ( f * f * f * .55 + 1.6 * exp( - r * r * 60. ) + .22 * exp( - abs( p.y ) * 34. ) * f * f ), 0. ); }' });
    this.o = new THREE.Points(g, this.mat); this.o.frustumCulled = false; this.o.renderOrder = 62; scene.add(this.o);
    const d = new THREE.CircleGeometry(1, 28).rotateY(Math.PI / 2); this.w = new THREE.InstancedMesh(d, new THREE.ShaderMaterial({ ...keep, side: THREE.DoubleSide, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8, uniforms: { col: U.uSnowLit },
      vertexShader: 'attribute vec4 rim; varying vec4 k; varying vec2 q; void main(){ k = rim; q = position.zy; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4( position, 1. ); }',
      fragmentShader: `uniform vec3 col; varying vec4 k; varying vec2 q; void main(){ float r = length( q ), cap = smoothstep( .22, .18, r ), lip = smoothstep( .9, .95, r ), a = atan( q.y, q.x );
        float spoke = mix( .62, .3, r ) * ( .95 + .05 * sin( r * 60. ) ), sheen = pow( abs( cos( a - 1.1 ) ), 10. ) + .5 * pow( abs( cos( a + .5 ) ), 14. ); vec3 metal = k.rgb * ( .45 + 1.5 * sheen );
        gl_FragColor = vec4( mix( vec3( .012 ), metal, max( spoke, max( cap, lip ) ) ) * min( col, vec3( 1.3 ) ), k.a * smoothstep( 1., .97, r ) * ( 1. - .7 * cap ) ); }` }), MW);
    this.rim = new THREE.InstancedBufferAttribute(new Float32Array(MW * 4), 4); d.setAttribute('rim', this.rim); this.w.frustumCulled = false; this.w.renderOrder = 53; scene.add(this.w);
  }
  // cam: the view; night 0..1; dt seconds since the last picture (0 while paused)
  update(cam, night, dt, inside) {
    let i = 0, j = 0; const P = this.p.array, C = this.c.array; cam.getWorldPosition(eye);
    for (const car of cars) {
      if (!car.root.parent || !car.root.visible) continue; const e = car.body.matrixWorld.elements, far = Math.hypot(e[12] - eye.x, e[14] - eye.z);
      if (this.on && !inside && far < 420) {
        let L = known.get(car); if (!L) known.set(car, (L = lamps(car))); const stop = car.M.tail.emissiveIntensity > 3;
        for (const l of L) { if (i >= MG || (car.dead && car.dead[l.p + l.side])) continue; const head = l.p === 'head'; v.set(l.x, l.y, l.z).applyMatrix4(car.body.matrixWorld); n.copy(eye).sub(v).normalize(); const face = ease(0.05, 0.8, (n.x * e[8] + n.y * e[9] + n.z * e[10]) * (head ? 1 : -1));
          const by = head ? 0.42 + 0.58 * ease(9, 45, far) : 1; /* standing beside the lamp, the glare must not hide the car */ const f = face * (head ? (0.1 + 0.9 * night) * by : stop ? 0.3 - 0.04 * night : 0.04 + 0.1 * night) * (1 - ease(250, 420, far)); if (f < 0.02) continue;
          P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z; const o = i * 4; if (head) { C[o] = 1.5 * f; C[o + 1] = 1.55 * f; C[o + 2] = 1.6 * f; } else { C[o] = 1.9 * f; C[o + 1] = 0.12 * f; C[o + 2] = 0.05 * f; } C[o + 3] = head ? (0.8 + 0.7 * night) * by : stop ? 0.7 : 0.5; i++; } // last value: width in metres
      }
      for (const w of car.wheels) { const u = w.userData, a = u.spin.rotation.x; if (dt > 0.001) { const q = Math.abs(a - (u.was ?? a)) / dt; if (q < 400) u.rate = q; u.was = a; } // turns too fast for the eye: spokes melt into a disc
        const k = ease(16, 46, u.rate || 0) * 0.9; if (k < 0.02 || far > 60 || j >= MW) continue; const c2 = car.spec, r = c2.R * 0.73 * 0.985; m.copy(w.matrixWorld).multiply(tr.makeTranslation(u.s * c2.tw * 0.5, 0, 0)).scale(s.set(u.s, r, r)); this.w.setMatrixAt(j, m); c.set(rimColour(c2)); this.rim.setXYZW(j++, c.r, c.g, c.b, k); }
    }
    for (const k of known.keys()) if (!cars.has(k)) known.delete(k);
    this.o.geometry.setDrawRange(0, i); this.o.visible = i > 0; this.p.needsUpdate = this.c.needsUpdate = true; this.w.count = j; this.w.visible = j > 0; this.w.instanceMatrix.needsUpdate = this.rim.needsUpdate = true;
  }
}
const tr = new THREE.Matrix4();
