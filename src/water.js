// Open water in the frozen lakes, with a height-field ripple simulation that runs on the graphics card.
import * as THREE from 'three';
import { clamp } from './noise.js';

export const POOLS = [[-364, -12, 40], [-40, 312, 40], [890, -560, 48], [-740, -790, 44], [705, 945, 38]];
// The demolition arena sits far outside the open world and has a pool of its own
export const ARENA = { x: 3000, z: 3000, px: 14, pz: -8, r: 14 };
POOLS.push([ARENA.x + ARENA.px, ARENA.z + ARENA.pz, ARENA.r]);
// Signed distance to the ice edge in metres, positive over water. The GLSL copy below must match.
export function poolD(x, z) {
  let best = -1e3;
  for (const [cx, cz, r] of POOLS) {
    const dx = x - cx, dz = z - cz; if (dx * dx + dz * dz > 6400) continue;
    const a = Math.atan2(dz, dx); best = Math.max(best, r * (0.86 + 0.1 * Math.sin(a * 3 + cx) + 0.05 * Math.sin(a * 7 + cz) + 0.02 * Math.sin(a * 17 + cx)) - Math.hypot(dx, dz));
  }
  return best;
}
const f = (v) => v.toFixed(1);
export const poolGLSL = `float poolD( vec2 p ){ float b = -1e3; vec2 d; float a, l;
${POOLS.map(([x, z, r]) => `d = p - vec2( ${f(x)}, ${f(z)} ); l = length( d ); if( l < 80. ){ a = atan( d.y, d.x ); b = max( b, ${f(r)} * ( .86 + .1 * sin( a * 3. + ${f(x)} ) + .05 * sin( a * 7. + ${f(z)} ) + .02 * sin( a * 17. + ${f(x)} ) ) - l ); }`).join('\n')}
return b; }`;

const SPAN = 60, DROPS = 8;
export class Ripples {
  constructor(renderer, U, n) {
    this.r = renderer; this.U = U; this.n = n; this.on = true; this.live = false; this.acc = 0; this.queue = []; this.org = new THREE.Vector2(1e6, 0);
    const rt = () => new THREE.WebGLRenderTarget(n, n, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter });
    this.a = rt(); this.b = rt(); this.drops = Array.from({ length: DROPS }, () => new THREE.Vector4());
    // Discrete wave equation: red is the height now, green the height one step ago. Ice edges reflect the waves.
    this.mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, off: { value: new THREE.Vector2() }, org: { value: this.org }, px: { value: 1 / n }, wipe: { value: 1 }, drop: { value: this.drops } },
      vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }',
      fragmentShader: `varying vec2 u; uniform sampler2D t; uniform vec2 off, org; uniform float px, wipe; uniform vec4 drop[ ${DROPS} ]; ${poolGLSL}
        vec2 W( vec2 v ){ return org + ( v - .5 ) * ${f(SPAN)}; }
        float N( vec2 e, float h ){ return poolD( W( u + e ) ) > 0. ? textureLod( t, u + off + e, 0. ).r : h; }
        void main(){ vec2 p = W( u ), q = u + off; vec2 c = textureLod( t, q, 0. ).rg;
          if( wipe > .5 || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. ) c = vec2( 0. );
          if( poolD( p ) < -.4 ){ gl_FragColor = vec4( 0. ); return; }
          float lap = N( vec2( px, 0. ), c.r ) + N( vec2( -px, 0. ), c.r ) + N( vec2( 0., px ), c.r ) + N( vec2( 0., -px ), c.r ) - 4. * c.r;
          float h = c.r + ( c.r - c.g ) * .992 + lap * .22; h *= .998;
          for( int i = 0; i < ${DROPS}; i ++ ){ vec2 d = ( p - drop[ i ].xy ) / drop[ i ].z; float k = dot( d, d ); h += drop[ i ].w * ( 1. - k ) * exp( - k ); }
          vec2 e = min( u, 1. - u ); h *= smoothstep( 0., .06, min( e.x, e.y ) );
          gl_FragColor = vec4( clamp( h, -.6, .6 ), c.r, 0., 1. ); }` });
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.q.frustumCulled = false; this.cam = new THREE.Camera();
  }
  drop(x, z, r, h) { if (this.live && this.queue.length < DROPS) this.queue.push([x, z, r, h]); }
  update(x, z, dt) {
    const U = this.U, near = POOLS.some(([a, b, r]) => Math.hypot(a - x, b - z) < r + SPAN * 0.6);
    if (!near || !this.on) { this.live = false; this.queue.length = 0; U.uRip.value.w = 0; return; }
    const cell = SPAN / this.n, ox = Math.round(x / cell) * cell, oz = Math.round(z / cell) * cell, m = this.mat.uniforms;
    m.wipe.value = !this.live || Math.hypot(ox - this.org.x, oz - this.org.y) > SPAN ? 1 : 0; this.live = true;
    this.acc = Math.min(this.acc + dt, 0.05); const old = this.r.getRenderTarget(); let first = true;
    while (this.acc >= 1 / 60) {
      this.acc -= 1 / 60; m.off.value.set(first ? (ox - this.org.x) / SPAN : 0, first ? (oz - this.org.y) / SPAN : 0); if (first) this.org.set(ox, oz);
      this.drops.forEach((d, i) => { const s = this.queue[i]; s ? d.set(s[0], s[1], s[2], s[3]) : d.set(0, 0, 1, 0); });
      m.t.value = this.a.texture; this.r.setRenderTarget(this.b); this.r.render(this.q, this.cam); [this.a, this.b] = [this.b, this.a]; first = false; m.wipe.value = 0;
    }
    if (!first) this.queue.length = 0;
    this.r.setRenderTarget(old); U.tRip.value = this.a.texture; U.uRip.value.set(this.org.x, this.org.y, SPAN, 1);
  }
}

// Broken ice floating on the water. The car shoves the pieces around.
export class Floes {
  constructor(scene, material, rand) {
    const P = [], I = [], n = 11, ring = (y, k) => { for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, r = k * (0.78 + 0.22 * Math.sin(i * 2.4) + 0.1 * Math.sin(i * 5.1)); P.push(Math.cos(a) * r, y, Math.sin(a) * r); } };
    ring(0.1, 0.96); ring(0.05, 1); ring(-0.2, 0.9); P.push(0, 0.11, 0);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; I.push(n * 3, j, i); for (const o of [0, n]) I.push(o + i, o + j, o + n + i, o + j, o + n + j, o + n + i); }
    let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g = g.toNonIndexed(); g.computeVertexNormals();
    const c = new Float32Array(g.attributes.position.count * 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) c.set(p.getY(i) > 0.04 ? [0.84, 0.9, 0.95] : [0.3, 0.56, 0.64], i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    this.f = []; for (const [x, z, r] of POOLS.slice(0, 5)) for (let i = 0; i < 16; i++) { const a = rand() * 6.283, k = r * (0.35 + 0.42 * rand()), s = 0.5 + rand() * rand() * 1.9; this.f.push({ x: x + Math.cos(a) * k, z: z + Math.sin(a) * k, s, vx: 0, vz: 0, a: rand() * 6.283, w: 0 }); }
    this.m = new THREE.InstancedMesh(g, material, this.f.length); this.m.frustumCulled = false; this.m.castShadow = this.m.receiveShadow = true; scene.add(this.m); this.M = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.p = new THREE.Vector3(); this.s = new THREE.Vector3(); this.first = true;
  }
  update(v, t, dt, ripples) {
    let any = this.first; const sy = Math.sin(v.yaw), cy = Math.cos(v.yaw);
    this.f.forEach((o, i) => {
      const d = Math.hypot(o.x - v.x, o.z - v.z); if (!this.first && d > 320) return; any = true;
      if (d < 8) for (const q of [1.5, 0, -1.5]) { const dx = o.x - v.x - sy * q, dz = o.z - v.z - cy * q, l = Math.hypot(dx, dz) || 0.01, R = o.s * 0.9 + 1.05; if (l < R) { const nx = dx / l, nz = dz / l; o.x += nx * (R - l); o.z += nz * (R - l); const k = Math.max(0, (v.vx - o.vx) * nx + (v.vz - o.vz) * nz); o.vx += nx * k * 0.8; o.vz += nz * k * 0.8; o.w += (nx * cy - nz * sy) * k * 0.12; } }
      const e = poolD(o.x, o.z) - o.s; if (e < 0) { const h = 0.5, gx = poolD(o.x + h, o.z) - poolD(o.x - h, o.z), gz = poolD(o.x, o.z + h) - poolD(o.x, o.z - h), l = Math.hypot(gx, gz) || 1; o.x += (gx / l) * Math.min(0.5, -e); o.z += (gz / l) * Math.min(0.5, -e); const n = (o.vx * gx + o.vz * gz) / l; if (n < 0) { o.vx -= (1.3 * n * gx) / l; o.vz -= (1.3 * n * gz) / l; } }
      const k = Math.exp(-0.9 * dt); o.vx *= k; o.vz *= k; o.w = clamp(o.w * k, -2, 2); o.x += o.vx * dt; o.z += o.vz * dt; o.a += (o.w + 0.02 * Math.sin(i)) * dt;
      const sp = Math.hypot(o.vx, o.vz); if (sp > 0.8 && Math.random() < 0.3) ripples.drop(o.x, o.z, o.s, -0.006 * Math.min(4, sp));
      this.M.compose(this.p.set(o.x, Math.sin(t * 1.3 + i) * 0.02, o.z), this.q.setFromEuler(this.e.set(Math.sin(t * 1.1 + i * 2) * 0.03, o.a, Math.cos(t * 0.9 + i) * 0.03)), this.s.set(o.s, 0.7 + o.s * 0.3, o.s)); this.m.setMatrixAt(i, this.M);
    });
    if (any) this.m.instanceMatrix.needsUpdate = true; this.first = false;
  }
}
