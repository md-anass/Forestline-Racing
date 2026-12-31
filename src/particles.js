// Falling snow (animated on the GPU), tyre spray, and tyre tracks pressed into the surface.
import * as THREE from 'three';
import { U } from './shared.js';
export class Snowfall {
  constructor(scene, n) {
    const p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n * 3; i++) p[i] = Math.random(); for (let i = 0; i < n; i++) s[i] = Math.random();
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1));
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: U.uTime, c: { value: new THREE.Vector3() }, col: U.uSnowLit, h: { value: 500 }, vel: { value: new THREE.Vector3() } },
      vertexShader: `uniform float uTime, h; uniform vec3 c, vel; attribute float s; varying float a;
        void main(){ vec3 B = vec3( 46., 26., 46. ); vec3 w = position * B + vec3( 1.6, -2.4 - s * 1.6, .9 ) * uTime + vec3( sin( uTime * .9 + s * 40. ), 0., cos( uTime * .7 + s * 60. ) ) * .5;
          vec3 q = mod( w - c + B * .5, B ) - B * .5 + c; vec4 m = viewMatrix * vec4( q, 1. ); gl_Position = projectionMatrix * m;
          float d = - m.z; a = smoothstep( 23., 12., d ) * smoothstep( .8, 2.5, d ) * .75; gl_PointSize = clamp( h * ( .018 + s * .03 ) / d, 1., 14. ); }`,
      fragmentShader: 'uniform vec3 col; varying float a; void main(){ float r = length( gl_PointCoord - .5 ); gl_FragColor = vec4( col, a * smoothstep( .5, .12, r ) ); }' });
    this.o = new THREE.Points(g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 60; scene.add(this.o);
  }
}
export class Spray {
  constructor(scene, tex, max = 420) {
    this.max = max; this.i = 0; this.p = new Float32Array(max * 3); this.d = new Float32Array(max * 4); this.v = new Float32Array(max * 3); this.life = new Float32Array(max); this.ttl = new Float32Array(max).fill(1); this.sz = new Float32Array(max); this.al = new Float32Array(max);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('d', new THREE.BufferAttribute(this.d, 4));
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: tex }, col: U.uSnowLit, dust: { value: new THREE.Vector3(0.8, 0.64, 0.45) }, h: { value: 500 } },
      vertexShader: 'attribute vec4 d; uniform float h; varying float a, r, q; void main(){ q = d.w; vec4 m = viewMatrix * vec4( position, 1. ); gl_Position = projectionMatrix * m; a = d.y * smoothstep( .6, 2.5, - m.z ); r = d.z; gl_PointSize = d.y <= 0. ? 0. : min( h * d.x / max( - m.z, .5 ), 260. ); }',
      fragmentShader: 'uniform sampler2D t; uniform vec3 col, dust; varying float a, r, q; void main(){ vec2 p = gl_PointCoord - .5; float c = cos( r ), s = sin( r ); float k = texture2D( t, vec2( c*p.x - s*p.y, s*p.x + c*p.y ) + .5 ).a; float l = dot( col, vec3( .3, .59, .11 ) ); vec3 w = mix( mix( vec3( l ), col, .45 ), vec3( l ) * vec3( .74, .76, .8 ), min( q, 1. ) ); if( q > 1.5 ) w = l * dust; gl_FragColor = vec4( w * ( .92 - p.y * .4 ), k * a ); }' /* q: 0 snow, 1 rubber smoke, 2 dust; the top of a puff catches more light */ });
    this.o = new THREE.Points(g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 61; scene.add(this.o);
  }
  emit(x, y, z, vx, vy, vz, size, alpha, ttl, smoke = 0) {
    const i = this.i = (this.i + 1) % this.max, o = i * 3; this.d[i * 4 + 3] = smoke; this.p[o] = x; this.p[o + 1] = y; this.p[o + 2] = z; this.v[o] = vx; this.v[o + 1] = vy; this.v[o + 2] = vz;
    this.life[i] = this.ttl[i] = ttl; this.sz[i] = size; this.al[i] = alpha; this.d[i * 4 + 2] = (i * 2.4) % 6.28;
  }
  update(dt) {
    const k = Math.exp(-1.6 * dt);
    for (let i = 0; i < this.max; i++) { const o = i * 3, q = i * 4, sm = this.d[q + 3]; if (this.life[i] <= 0) { this.d[q + 1] = 0; continue; }
      this.life[i] -= dt; const t = 1 - this.life[i] / this.ttl[i];
      this.v[o] *= k; this.v[o + 2] *= k; this.v[o + 1] -= (sm ? 0.25 : this.g ?? 3.2) * dt; if (sm) this.v[o + 1] *= k; this.p[o] += this.v[o] * dt; this.p[o + 1] += this.v[o + 1] * dt; this.p[o + 2] += this.v[o + 2] * dt;
      this.d[q] = this.sz[i] * (sm ? 0.6 + Math.sqrt(t) * 3.4 : 0.5 + t * 2.3); this.d[q + 1] = this.al[i] * (1 - t) * Math.min(1, t * 12); this.d[q + 2] += dt * (i % 2 ? 0.5 : -0.5); }
    this.o.geometry.attributes.position.needsUpdate = this.o.geometry.attributes.d.needsUpdate = true;
  }
}
// Skid decals: textured strips under all four tyres. Rubber on asphalt, ruts in snow, scratches on ice.
export class Tracks {
  constructor(scene, n = 2600) {
    this.n = n; this.i = 0; this.last = []; const g = new THREE.BufferGeometry(), I = []; for (let i = 0; i < n; i++) { const o = i * 4; I.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); }
    const A = (k) => { const a = new THREE.BufferAttribute(new Float32Array(n * 4 * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; };
    this.p = A(3); this.d = A(4); g.setAttribute('position', this.p); g.setAttribute('d', this.d); g.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1));
    this.o = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.MultiplyBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
      vertexShader: 'attribute vec4 d; varying vec4 v; varying float z; void main(){ v = d; vec4 m = viewMatrix * vec4( position, 1. ); z = - m.z; gl_Position = projectionMatrix * m; }',
      fragmentShader: `varying vec4 v; varying float z; // v: across -1..1, distance along, darkness, surface
        float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.99, 78.23 ) ) ) * 43758.55 ); }
        float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
        void main(){ float a = abs( v.x ), edge = smoothstep( 1., .72, a ), k; vec3 t;
          if( v.w < .5 ){ float rib = .55 + .45 * smoothstep( .15, .45, abs( fract( v.x * 2.5 ) - .5 ) * 2. ); k = edge * rib * ( .55 + .6 * n( vec2( v.x * 9., v.y * 2.2 ) ) ) * ( .7 + .3 * n( vec2( v.x * 30., v.y * 14. ) ) ); t = vec3( 1., .98, .95 ); }
          else if( v.w < 1.5 ){ float tr = .75 + .25 * step( .5, fract( v.y * 7. + a * 1.4 ) ); k = edge * tr * ( .8 + .3 * n( vec2( v.x * 5., v.y * 3. ) ) ) + .35 * smoothstep( .7, .85, a ) * smoothstep( 1., .9, a ); t = vec3( 1., .86, .66 ); }
          else if( v.w > 3.5 ){ k = edge * ( .45 + .55 * n( vec2( v.x * 7., v.y * 5. ) ) ); t = vec3( .8, .9, 1. ); } // loose earth, turned up darker
          else { k = edge * smoothstep( .35, .8, n( vec2( v.x * 16., v.y * .8 ) ) ); t = vec3( .9, .75, .6 ); }
          k *= v.z * smoothstep( 170., 60., z ); gl_FragColor = vec4( 1. - clamp( k, 0., .93 ) * t, 1. ); }` }));
    this.o.frustumCulled = false; this.o.renderOrder = 55; scene.add(this.o);
  }
  add(k, x, y, z, lx, lz, dark, on, surf = 1, w = 0.13) {
    const q = this.last[k]; if (!on) { this.last[k] = null; return; } if (q && Math.hypot(x - q.x, z - q.z) < 0.4) return;
    const e = { x, y: y + 0.03, z, lx: lx * w, lz: lz * w, dark, s: (q ? q.s : 0) + (q ? Math.hypot(x - q.x, z - q.z) : 0), surf };
    if (q && Math.hypot(x - q.x, z - q.z) < 6) { const o = this.i * 4, P = this.p, D = this.d; this.i = (this.i + 1) % this.n;
      P.setXYZ(o, q.x - q.lx, q.y, q.z - q.lz); P.setXYZ(o + 1, q.x + q.lx, q.y, q.z + q.lz); P.setXYZ(o + 2, x - e.lx, e.y, z - e.lz); P.setXYZ(o + 3, x + e.lx, e.y, z + e.lz);
      D.setXYZW(o, -1, q.s, q.dark, surf); D.setXYZW(o + 1, 1, q.s, q.dark, surf); D.setXYZW(o + 2, -1, e.s, dark, surf); D.setXYZW(o + 3, 1, e.s, dark, surf);
      P.addUpdateRange(o * 3, 12); D.addUpdateRange(o * 4, 16); P.needsUpdate = D.needsUpdate = true; }
    this.last[k] = e;
  }
  clear() { this.last = []; }
}
// Chips of paint and glass that fly off in a crash, bounce once or twice and stay on the road for a few seconds
const cm = new THREE.Matrix4(), cq = new THREE.Quaternion(), ce = new THREE.Euler(), cp = new THREE.Vector3(), cs = new THREE.Vector3(), cc = new THREE.Color(), GLASS = new THREE.Color(0.55, 0.68, 0.72), BARE = new THREE.Color(0.06, 0.065, 0.07);
export class Chips {
  constructor(scene, n = 70) { this.n = n; this.L = []; this.o = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.06), new THREE.MeshLambertMaterial(), n); this.o.setColorAt(0, cc); this.o.frustumCulled = false; this.o.count = 0; scene.add(this.o); }
  burst(x, y, z, vx, vz, n, paint) { for (let i = 0; i < n; i++) { if (this.L.length >= this.n) this.L.shift(); const r = Math.random; this.L.push({ x, y: y + r() * 0.4, z, vx: vx + (r() - 0.5) * 8, vy: 1.5 + r() * 4, vz: vz + (r() - 0.5) * 8, a: r() * 6, s: 0.5 + r() * 1.1, t: 0, c: i % 3 === 0 ? GLASS : i % 3 === 1 ? BARE : paint.clone() }); } }
  update(dt, world) {
    const g = {}; this.L = this.L.filter((q) => (q.t += dt) < 7); this.o.count = this.L.length; this.o.visible = this.L.length > 0; if (!this.L.length) return;
    this.L.forEach((q, i) => { if (!q.rest) { q.vy -= 9.81 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.a += dt * 14; const h = world.ground(q.x, q.z, g).h + 0.02; if (q.y < h) { q.y = h; q.vy *= -0.35; q.vx *= 0.55; q.vz *= 0.55; if (Math.abs(q.vy) < 0.5) q.rest = true; } }
      const s = q.s * Math.min(1, (7 - q.t) * 2); this.o.setMatrixAt(i, cm.compose(cp.set(q.x, q.y, q.z), cq.setFromEuler(ce.set(q.a, q.a * 1.7, 0)), cs.set(s, s * 0.35, s * 1.3))); this.o.setColorAt(i, q.c); });
    this.o.instanceMatrix.needsUpdate = this.o.instanceColor.needsUpdate = true;
  }
  clear() { this.L.length = 0; }
}
