// Loose pieces: split planks, torn sheet, shards of glass and broken branches. Three fixed pools, one draw call each:
// nothing is created or thrown away while the game runs, and when a pool is full the oldest piece is used again.
import * as THREE from 'three';
import { std } from './shared.js';
import { clamp } from './noise.js';

const G9 = 9.81, a1 = new THREE.Vector3(), r1 = new THREE.Vector3(), r2 = new THREE.Vector3(), vp = new THREE.Vector3(), J = new THREE.Vector3(), dq = new THREE.Quaternion(), M = new THREE.Matrix4(), S = new THREE.Vector3(), rnd = (k = 1) => (Math.random() - 0.5) * 2 * k;
export const TINT = { raw: new THREE.Color(0xb58a57), pale: new THREE.Color(0xd0aa78), steel: new THREE.Color(0x7d858c), glass: new THREE.Color(0xcfe6ea), snow: new THREE.Color(0xe9eff5) };

class Pool {
  // life: seconds a piece stays once it has come to rest. drag: air resistance, high for needles and splinters
  constructor(scene, geo, mat, n, { life = 14, drag = 0.1, bounce = 0.25, grip = 0.6 } = {}) {
    Object.assign(this, { n, life, drag, bounce, grip, next: 0, live: 0, moving: false }); this.o = new THREE.InstancedMesh(geo, mat, n); this.o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.o.setColorAt(0, TINT.raw); this.o.instanceColor.setUsage(THREE.DynamicDrawUsage); this.o.frustumCulled = false; this.o.count = 0; this.o.visible = false; scene.add(this.o);
    this.L = Array.from({ length: n }, () => ({ on: false, rest: false, t: 0, p: new THREE.Vector3(), q: new THREE.Quaternion(), v: new THREE.Vector3(), w: new THREE.Vector3(), s: new THREE.Vector3(1, 1, 1), c: new THREE.Color(), I: 1, long: 0, mid: 1, wall: false }));
  }
  // One piece of size (sx, sy, sz) metres. Returns it, so that the caller can set its turn and speed.
  add(x, y, z, sx, sy, sz, c) {
    const e = this.L[this.next]; this.next = (this.next + 1) % this.n; if (!e.on) this.live++; e.on = true; e.rest = false; e.t = 0; e.p.set(x, y, z); e.s.set(sx, sy, sz); e.c.copy(c); const m = Math.max(sx, sy, sz); e.long = sx === m ? 0 : sy === m ? 1 : 2; const i = (e.long + 1) % 3, j = (e.long + 2) % 3; e.mid = e.s.getComponent(i) > e.s.getComponent(j) ? i : j; e.I = (m * m) / 12 + 0.004; this.moving = true; return e;
  }
  // Each piece touches the ground with its two ends and the two edges in the middle: enough to tumble, slide and lie flat
  step(e, dt, w) {
    e.t += dt; e.v.y -= G9 * dt; const air = Math.exp(-this.drag * dt); e.v.x *= air; e.v.z *= air; if (e.v.y < 0) e.v.y *= air; const ox = e.p.x, oz = e.p.z; e.p.addScaledVector(e.v, dt); const a = e.w.length(); if (a > 1e-3) e.q.premultiply(dq.setFromAxisAngle(a1.copy(e.w).divideScalar(a), a * dt)).normalize();
    if (w.boxes && w.boxes.length && e.p.y < 30 && e.v.x * e.v.x + e.v.z * e.v.z > 1 && w.inBuilding(e.p.x, e.p.z, 0)) { e.p.x = ox; e.p.z = oz; e.v.x *= -0.25; e.v.z *= -0.25; }
    const gy = w.ground(e.p.x, e.p.z, g).h; if (e.p.y > gy + e.s.getComponent(e.long)) return; let on = 0;
    for (let k = 0; k < 4; k++) {
      const ax = k < 2 ? e.long : e.mid, h = e.s.getComponent(ax) * 0.5; r1.set(0, 0, 0).setComponent(ax, k & 1 ? h : -h).applyQuaternion(e.q); const d = gy + 0.012 - (e.p.y + r1.y); if (d <= 0) continue; on++; e.p.y += d * 0.7; vp.copy(e.w).cross(r1).add(e.v); if (vp.y >= 0) continue;
      const jn = (-(1 + (vp.y < -1 ? this.bounce : 0)) * vp.y) / (1 + (r1.x * r1.x + r1.z * r1.z) / e.I); J.set(0, jn, 0); const vt = Math.hypot(vp.x, vp.z); if (vt > 1e-3) { const f = Math.min(this.grip * jn, vt / (1 + (r1.y * r1.y) / e.I)) / vt; J.x = -vp.x * f; J.z = -vp.z * f; } e.v.add(J); e.w.addScaledVector(r2.copy(r1).cross(J), 1 / e.I);
    }
    if (on) { e.v.x *= Math.exp(-1.5 * dt); e.v.z *= Math.exp(-1.5 * dt); e.w.multiplyScalar(Math.exp(-3 * dt)); if (e.w.lengthSq() > 900) e.w.setLength(30); if (on > 1 && e.v.lengthSq() < 0.05 && e.w.lengthSq() < 0.4) { e.rest = true; e.t = 0; } }
    if (e.t > 9) { e.rest = true; e.t = 0; }
  }
  update(dt, w, car) {
    if (!this.live) return; let n = 0, any = this.moving; this.moving = false; const k = dt > 0.02 ? 2 : 1;
    if (dt) for (const e of this.L) {
      if (!e.on) continue; if (!e.rest) { for (let i = 0; i < k; i++) this.step(e, dt / k, w); any = true; }
      else { e.t += dt; if (e.t > this.life - 0.7) any = true; if (e.t > this.life) { e.on = false; this.live--; continue; }
        if (car && car.speed > 2 && e.t < this.life - 1) { const dx = e.p.x - car.x, dz = e.p.z - car.z, d2 = dx * dx + dz * dz; if (d2 < 7 && Math.abs(e.p.y - car.y) < 1) { const s = Math.sin(car.yaw), c = Math.cos(car.yaw); if (Math.abs(dx * s + dz * c) < car.hl + 0.1 && Math.abs(dx * c - dz * s) < car.hw) { e.rest = false; e.t = 0; e.v.set(car.vx * 0.5 + rnd(1.5), 0.8 + Math.random() * 1.6, car.vz * 0.5 + rnd(1.5)); e.w.set(rnd(9), rnd(9), rnd(9)); } } } } // a car driving over it throws it up again
    }
    if (!any) return; for (const e of this.L) { if (!e.on) continue; const f = e.rest ? clamp((this.life - e.t) / 0.7) : 1; this.o.setMatrixAt(n, M.compose(e.p, e.q, S.copy(e.s).multiplyScalar(Math.max(0.001, f)))); this.o.setColorAt(n++, e.c); }
    this.o.count = n; this.o.visible = n > 0; const A = this.o.instanceMatrix, C = this.o.instanceColor; A.clearUpdateRanges(); A.addUpdateRange(0, n * 16); A.needsUpdate = true; C.clearUpdateRanges(); C.addUpdateRange(0, n * 3); C.needsUpdate = true;
  }
  clear() { for (const e of this.L) e.on = false; this.live = 0; this.o.count = 0; this.o.visible = false; }
}
const g = {}, c0 = new THREE.Vector3(), q0 = new THREE.Quaternion(), s0 = new THREE.Vector3(), col = new THREE.Color();

export class Bits {
  // bough: the needle texture of the forest. small: the pools of a weak graphics card
  constructor(scene, bough, small) {
    this.on = true; const k = small ? 0.55 : 1, box = new THREE.BoxGeometry(1, 1, 1), shard = new THREE.BufferGeometry(); // a shard: a flat three-cornered splinter
    { const P = [[-0.5, 0, -0.4], [0.5, 0, -0.25], [-0.1, 0, 0.5]], h = 0.5, V = [], up = P.map((p) => [p[0], h, p[2]]), dn = P.map((p) => [p[0], -h, p[2]]), t = (a, b, c) => V.push(...a, ...b, ...c); t(up[0], up[2], up[1]); t(dn[0], dn[1], dn[2]); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; t(up[i], up[j], dn[i]); t(up[j], dn[j], dn[i]); } shard.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); shard.computeVertexNormals(); }
    this.solid = new Pool(scene, box, std({ roughness: 0.8 }), Math.round(170 * k), { life: 16 }); this.solid.o.castShadow = !small; this.solid.o.receiveShadow = true;
    this.glass = new Pool(scene, shard, std({ roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.62, side: THREE.DoubleSide }), Math.round(170 * k), { life: 9, bounce: 0.3, drag: 0.25, grip: 0.4 });
    const leaf = new THREE.BufferGeometry(); { const V = [], UV = [], N = []; for (const r of [0, 1.05, -1.05]) { const c = Math.cos(r) * 0.32, s = Math.sin(r) * 0.32, a = [-c, -s, -0.5], b = [c, s, -0.5], d = [-c, -s, 0.5], e = [c, s, 0.5]; V.push(...a, ...b, ...d, ...b, ...e, ...d); UV.push(0, 0.02, 1, 0.02, 0, 0.98, 1, 0.02, 1, 0.98, 0, 0.98); for (let i = 0; i < 6; i++) N.push(0, 1, 0); } leaf.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); leaf.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); leaf.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); }
    this.bough = new Pool(scene, leaf, std({ map: bough, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.9 }), Math.round(40 * k), { life: 18, drag: 0.9, bounce: 0.05, grip: 0.9 }); this.pools = [this.solid, this.glass, this.bough];
  }
  // Breaks an object made of boxes into its boxes. L: [sx, sy, sz, x, y, z, colour, material], M: where the object stands, hit: the point of the blow,
  // v: speed of whatever struck it, k: how violent (1 = just enough to break it). Boxes near the blow split across and fly, the rest drops where it was.
  burst(L, m, hx, hy, hz, vx, vz, k) {
    m.decompose(c0, q0, s0); const sp = Math.hypot(vx, vz) || 1;
    for (const [sx, sy, sz, x, y, z, c, wood] of L) {
      const len = Math.max(sx, sy, sz), ax = sx === len ? 0 : sy === len ? 1 : 2; r1.set(x, y, z).applyMatrix4(m); const far = Math.hypot(r1.x - hx, r1.y - hy, r1.z - hz), near = clamp(1.25 - far / 1.6), n = wood && len > 0.35 && near > 0.15 ? (k > 5 && len > 0.9 ? 3 : 2) : 1; let from = -0.5;
      for (let i = 0; i < n; i++) {
        const to = i === n - 1 ? 0.5 : -0.5 + (i + 1) / n + rnd(0.12), f = to - from, o = ((from + to) / 2) * len; from = to; r1.set(x, y, z); r1.setComponent(ax, r1.getComponent(ax) + o); r1.applyMatrix4(m); const e = this.solid.add(r1.x, r1.y, r1.z, ax === 0 ? sx * f : sx, ax === 1 ? sy * f : sy, ax === 2 ? sz * f : sz, col.set(c)); e.q.copy(q0);
        const u = near * (0.45 + 0.5 * Math.random()), side = rnd(0.6 + sp * 0.07); e.v.set(vx * u - (vz / sp) * side, near * (1 + sp * 0.12 * Math.random()) + Math.random() * 0.6, vz * u + (vx / sp) * side); e.w.set(rnd(3 + near * sp * 0.4), rnd(3 + near * sp * 0.3), rnd(3 + near * sp * 0.4));
      }
      if (n > 1) this.splinters(r1.x, r1.y, r1.z, vx, vz, 1 + Math.round(Math.min(3, k * 0.5))); // the raw inside shows where it split
    }
  }
  splinters(x, y, z, vx, vz, n) { for (let i = 0; i < n; i++) { const l = 0.1 + Math.random() * 0.22, e = this.solid.add(x + rnd(0.12), y + rnd(0.12), z + rnd(0.12), 0.012 + Math.random() * 0.02, 0.012 + Math.random() * 0.012, l, i & 1 ? TINT.raw : TINT.pale); e.q.setFromAxisAngle(a1.set(rnd(), rnd(), rnd()).normalize(), Math.random() * 6); e.v.set(vx * (0.3 + 0.5 * Math.random()) + rnd(2.5), 1 + Math.random() * 3.5, vz * (0.3 + 0.5 * Math.random()) + rnd(2.5)); e.w.set(rnd(16), rnd(16), rnd(16)); } }
  // A pane (w wide, h high, standing at m) goes to pieces: the middle of the blow is punched out with the car, the rest rains down in place
  pane(m, w, h, hx, hy, hz, vx, vz, n) { for (let i = 0; i < n; i++) { r1.set(rnd(w / 2), h * Math.random(), 0).applyMatrix4(m); const near = clamp(1.1 - Math.hypot(r1.x - hx, r1.y - hy, r1.z - hz) / 1.1), s = 0.05 + Math.random() * Math.random() * 0.17, e = this.glass.add(r1.x, r1.y, r1.z, s, 0.007, s * (0.6 + 0.7 * Math.random()), TINT.glass); e.q.setFromAxisAngle(a1.set(rnd(), rnd(), rnd()).normalize(), Math.random() * 6); const u = near * (0.3 + 0.6 * Math.random()); e.v.set(vx * u + rnd(0.5 + near * 1.6), near * Math.random() * 2.5, vz * u + rnd(0.5 + near * 1.6)); e.w.set(rnd(10), rnd(10), rnd(10)); } }
  shards(x, y, z, vx, vy, vz, n, wide = 1) { for (let i = 0; i < n; i++) { const s = 0.025 + Math.random() * Math.random() * 0.07, e = this.glass.add(x + rnd(0.18 * wide), y + rnd(0.12), z + rnd(0.18 * wide), s, 0.006, s * (0.6 + 0.7 * Math.random()), TINT.glass); e.q.setFromAxisAngle(a1.set(rnd(), rnd(), rnd()).normalize(), Math.random() * 6); e.v.set(vx + rnd(2.2), vy + Math.random() * 2.2, vz + rnd(2.2)); e.w.set(rnd(12), rnd(12), rnd(12)); } }
  // torn sheet metal and brackets
  scraps(x, y, z, vx, vz, n, c = TINT.steel) { for (let i = 0; i < n; i++) { const l = 0.05 + Math.random() * 0.13, e = this.solid.add(x + rnd(0.15), y + rnd(0.1), z + rnd(0.15), l, 0.008, l * (0.3 + 0.5 * Math.random()), c); e.q.setFromAxisAngle(a1.set(rnd(), rnd(), rnd()).normalize(), Math.random() * 6); e.v.set(vx * (0.4 + 0.4 * Math.random()) + rnd(3), 1.2 + Math.random() * 3, vz * (0.4 + 0.4 * Math.random()) + rnd(3)); e.w.set(rnd(18), rnd(18), rnd(18)); } }
  branch(x, y, z, vx, vy, vz, len) { const e = this.bough.add(x, y, z, len, len, len, col.setRGB(0.9, 0.95, 1)); e.q.setFromAxisAngle(a1.set(rnd(), rnd(), rnd()).normalize(), Math.random() * 6); e.v.set(vx, vy, vz); e.w.set(rnd(3), rnd(3), rnd(3)); }
  update(dt, w, car) { for (const p of this.pools) p.update(dt, w, car); }
  clear() { for (const p of this.pools) p.clear(); }
}
