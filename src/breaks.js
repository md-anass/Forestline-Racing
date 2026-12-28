// Street furniture that gives way: lamps, traffic lights, signs, hydrants, benches, bins, cones and snow poles.
// Nothing is swapped or spawned. Each object is already an instance, so a broken one just gets a new matrix every frame.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CITY, HALF, cityDist } from './world.js';
import { std } from './shared.js';
import { clamp } from './noise.js';

const col = (g, c) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const cyl = (a, b, h, y, c, s = 12) => col(new THREE.CylinderGeometry(a, b, h, s).translate(0, y, 0), c);
// mass: kg. fix: energy in joules that shears its fixing; a weaker blow meets a solid post. h: height. c: points that touch the ground, relative to the base
const KIND = {
  lamp: { mass: 110, fix: 28e3, h: 7, c: [[0, 0, 0], [0, 7, 0], [0, 7, 2.4], [0, 3.5, 0]], hard: 0.55, metal: 1 }, light: { mass: 140, fix: 30e3, h: 5.4, c: [[0, 0, 0], [0, 5.4, 0], [0, 5, 3.4], [0, 2.7, 0.15]], hard: 0.55, metal: 1 },
  sign: { mass: 28, fix: 6e3, h: 1.95, c: [[-0.8, 0, 0], [0.8, 0, 0], [-0.85, 1.95, 0], [0.85, 1.95, 0]], hard: 0.3, metal: 1 }, hydrant: { mass: 75, fix: 12e3, h: 0.78, c: [[0.13, 0, 0.13], [-0.13, 0, -0.13], [0, 0.75, 0], [0.2, 0.42, 0]], hard: 0.4, metal: 1, jet: 14 },
  bench: { mass: 65, fix: 4.5e3, h: 0.95, c: [[-0.8, 0, 0.25], [0.8, 0, 0.25], [-0.8, 0, -0.25], [0.8, 0, -0.25], [-0.8, 0.9, 0.35], [0.8, 0.9, 0.35]], hard: 0.3 }, bin: { mass: 22, fix: 1.5e3, h: 1, c: [[0.28, 0, 0], [-0.28, 0, 0], [0, 0, 0.28], [0, 0, -0.28], [0.28, 1, 0], [-0.28, 1, 0], [0, 1, 0.28], [0, 1, -0.28]], hard: 0.12, metal: 1 },
  cone: { mass: 3, fix: 20, h: 0.7, c: [[0.2, 0, 0.2], [-0.2, 0, 0.2], [0.2, 0, -0.2], [-0.2, 0, -0.2], [0, 0.7, 0]], hard: 0 }, pole: { mass: 2.5, fix: 250, h: 1.9, c: [[0, 0, 0], [0, 1.9, 0]], hard: 0 }, gate: { mass: 5, fix: 150, h: 1.7, c: [[0, 0, 0], [0, 1.7, 0]], hard: 0 },
};
const V = () => new THREE.Vector3(), M4 = () => new THREE.Matrix4();
const r1 = V(), r2 = V(), vp = V(), J = V(), P = V(), dq = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), tm = M4(), gone = M4().makeScale(0, 0, 0), g = {};

export class Breaks {
  // fx: { spray, sound, shake(v) }
  constructor(scene, world, city, props, gates, fx) {
    this.w = world; this.fx = fx; this.live = []; this.down = new Set(); this.gates = gates; world.extra = []; world.smash = (t, v, nx, nz) => this.smash(t.b, v, nx, nz);
    const tag = (t, kind, parts, i) => { t.b = this.make(kind, t.x, t.z, t.y, parts, i); };
    for (const t of world.trees) { if (t.lamp !== undefined) tag(t, 'lamp', [[city.poles, t.lamp], [city.heads, t.lamp], [city.pools, t.lamp, 1]]); else if (t.sign !== undefined) tag(t, 'sign', props.signs.map((m) => [m, t.sign])); }
    const add = (x, z, y, r, kind, parts) => { const t = { x, z, y, s: 1, rot: 0, type: 9, r, q: 0 }; tag(t, kind, parts); world.buckets[Math.floor((x + HALF) / 64) + Math.floor((z + HALF) / 64) * world.BN].push(world.trees.length); world.trees.push(t); };
    props.tl.forEach((e, i) => add(e[0], e[2], e[1], 0.14, 'light', [[props.lights, i], [props.bulb, i * 3], [props.bulb, i * 3 + 1], [props.bulb, i * 3 + 2], ...[0, 1, 2].map((k) => [props.bulb, (props.tl.length + i) * 3 + k])])); props.hy.forEach((e, i) => add(e[0], e[2], e[1], 0.16, 'hydrant', [[props.hydrants, i]])); props.be.forEach((e, i) => add(e[0], e[2], e[1], 0.55, 'bench', [[props.benches, i]]));
    // ---- new: litter bins by the benches, cones round the outside of the street circuit, snow poles along the open roads
    const mat = std({ vertexColors: true, roughness: 0.6 }), put = (geo, L, kind, r) => { const o = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((e, i) => o.setMatrixAt(i, tm.makeRotationY(e[3] || 0).setPosition(e[0], e[1], e[2]))); o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); scene.add(o); L.forEach((e, i) => add(e[0], e[2], e[1], r, kind, [[o, i]])); return o; };
    put(mergeGeometries([cyl(0.27, 0.23, 0.9, 0.45, 0x2f4a3c), cyl(0.3, 0.3, 0.06, 0.9, 0x1b2a23), cyl(0.12, 0.29, 0.1, 0.98, 0xe9eff5), ...[0.2, 0.45, 0.7].map((y) => cyl(0.285, 0.28, 0.03, y, 0x1b2a23))]), props.be.map((e) => [e[0] + 1.6, e[1], e[2], 0]), 'bin', 0.28);
    const cones = [], c = world.paths.city; for (let i = 0; i < c.n; i++) if (Math.abs(c.curv[i]) > 0.02 && i % 1 === 0) { const s = c.curv[i] > 0 ? -1 : 1, x = c.p[i * 2] + Math.cos(c.yaw[i]) * 5.6 * s, z = c.p[i * 2 + 1] - Math.sin(c.yaw[i]) * 5.6 * s; if (!world.inBuilding(x, z, 1.5) && !cones.some((q) => Math.hypot(q[0] - x, q[2] - z) < 2.6)) cones.push([x, world.ground(x, z, g).h, z, i]); }
    put(mergeGeometries([col(new THREE.BoxGeometry(0.42, 0.04, 0.42).translate(0, 0.02, 0), 0x1a1a1c), cyl(0.11, 0.16, 0.26, 0.17, 0xf0470f, 16), cyl(0.075, 0.11, 0.16, 0.38, 0xf2f4f5, 16), cyl(0.025, 0.075, 0.24, 0.58, 0xf0470f, 16)]), cones, 'cone', 0.18);
    const poles = [], o = {}; for (const k of ['loop', 'forest', 'link']) { const p = world.paths[k]; for (let s = 20; s < p.len - 20; s += 30) for (const e of [-7.2, 7.2]) { p.at(s, o); const x = o.x + Math.cos(o.yaw) * e, z = o.z - Math.sin(o.yaw) * e, q = world.roadAt(x, z), t = world.tunnel; if (cityDist(x, z) < 6 || !q || q.d < 6.7 || (q.road === 0 && q.k > t.a - 2 && q.k < t.b + 2)) continue; if (world.ground(x, z, g).surf < 2) poles.push([x, g.h, z, 0]); } }
    put(mergeGeometries([cyl(0.03, 0.035, 1.3, 0.65, 0xe2520f, 6), cyl(0.034, 0.034, 0.22, 1.41, 0xf6f8fa, 6), cyl(0.026, 0.03, 0.38, 1.71, 0xe2520f, 6)]), poles, 'pole', 0.05); this.count = { cones: cones.length, poles: poles.length };
    // ---- sparks
    const n = 60; this.sp = new THREE.InstancedMesh(new THREE.BoxGeometry(0.014, 0.014, 0.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 3.4, 0.9) }), n); this.sp.frustumCulled = false; this.sp.count = 0; scene.add(this.sp); this.s = []; this.sm = n;
  }
  make(kind, x, z, y, parts) {
    const k = KIND[kind], b = { kind, k, x, z, y, on: true, base: null, parts: parts.map(([m, i, flat]) => ({ m, i, flat, a: M4() })) }; b.parts.forEach((p) => p.m.getMatrixAt(p.i, p.a)); b.base = M4().copy(b.parts[0].a); b.inv = M4().copy(b.base).invert(); return b;
  }
  // race posts move from event to event, so they live in a short list of their own
  setGates(n) { this.w.rev++; this.w.extra = []; const p = V(); for (let i = 0; i < n; i++) { this.gates.getMatrixAt(i, tm); p.setFromMatrixPosition(tm); const b = this.make('gate', p.x, p.z, p.y, [[this.gates, i]]); this.w.extra.push({ x: p.x, z: p.z, y: p.y, s: 1, type: 9, r: 0.13, b }); } }
  smash(b, car, nx, nz) { // called from inside the physics step, nx/nz point from the object to the car
    const k = b.k, sp = Math.hypot(car.vx, car.vz) || 1, h = k.h; b.on = false; this.down.add(b); const dx = car.vx / sp, dz = car.vz / sp, kick = Math.min(sp, 46) * (k.h > 4 ? 0.62 : 0.95), lx = dx * 0.8 - nx * 0.35, lz = dz * 0.8 - nz * 0.35, H = b.body = { p: V(), q: new THREE.Quaternion(), v: V(), w: V(), t: 0, still: 0, h };
    b.base.decompose(H.p, H.q, r1); H.sc = r1.clone(); H.p.y += h / 2; H.v.set(lx * kick, 0.8 + Math.min(4.5, sp * (h < 1.2 ? 0.16 : 0.07)), lz * kick); const spin = Math.min(h > 4 ? 3.4 : 14, (sp * Math.max(0.25, h / 2 - 0.45) * 3) / (h * h + 0.6)); H.w.set(-dz * spin, (Math.random() - 0.5) * spin * 0.7, dx * spin); // struck low: the foot goes forward, the top comes back
    if (h < 1.2) H.w.multiplyScalar(-1); H.I = (h * h) / 12 + 0.05; this.live.push(b); for (const p of b.parts) if (p.flat) { p.m.setMatrixAt(p.i, gone); p.m.instanceMatrix.needsUpdate = true; }
    const F = this.fx, near = Math.hypot(b.x - F.eye().x, b.z - F.eye().z), vol = clamp(1 - near / 90); if (vol > 0) { F.sound.knock(vol * clamp(0.25 + k.hard + sp / 60), k.metal); if (k.metal && k.hard > 0.25) this.spark(b.x, b.y + 0.5, b.z, car.vx, car.vz, Math.round(6 + sp * 0.4)); for (let i = 0; i < 7; i++) F.spray.emit(b.x, b.y + 0.3, b.z, dx * sp * 0.4 + (Math.random() - 0.5) * 4, 1.5 + Math.random() * 2, dz * sp * 0.4 + (Math.random() - 0.5) * 4, 0.35, 0.5, 0.8); }
  }
  spark(x, y, z, vx, vz, n) { for (let i = 0; i < n && this.s.length < this.sm; i++) this.s.push([x, y, z, vx * 0.5 + (Math.random() - 0.5) * 9, 1 + Math.random() * 6, vz * 0.5 + (Math.random() - 0.5) * 9, 0.3 + Math.random() * 0.6]); }
  step(b, dt) {
    const H = b.body, k = b.k, half = H.h / 2; H.t += dt; H.v.y -= 9.81 * dt; H.p.addScaledVector(H.v, dt); const a = H.w.length(); if (a > 1e-4) H.q.premultiply(dq.setFromAxisAngle(r1.copy(H.w).divideScalar(a), a * dt)).normalize(); let touch = 0;
    for (const c of k.c) {
      r1.set(c[0], c[1] - half, c[2]).applyQuaternion(H.q); const gy = this.w.ground(H.p.x + r1.x, H.p.z + r1.z, g).h, d = gy + 0.04 - (H.p.y + r1.y); if (d <= 0) continue; touch++; H.p.y += d * 0.6; vp.copy(H.w).cross(r1).add(H.v);
      if (vp.y < 0) { const rn = r1.x * r1.x + r1.z * r1.z, jn = (-(1 + (vp.y < -1.2 ? 0.28 : 0)) * vp.y) / (1 + rn / H.I); J.set(0, jn, 0); const vt = Math.hypot(vp.x, vp.z); if (vt > 1e-3) { const f = Math.min(0.55 * jn, vt / (1 + (r1.y * r1.y) / H.I)) / vt; J.x = -vp.x * f; J.z = -vp.z * f; } H.v.add(J); H.w.addScaledVector(r2.copy(r1).cross(J), 1 / H.I); if (jn > 1.6 && k.metal && H.t > 0.15 && H.t - (H.clank || 0) > 0.18) { H.clank = H.t; const e = this.fx.eye(), vol = clamp(1 - Math.hypot(H.p.x - e.x, H.p.z - e.z) / 70); if (vol > 0) { this.fx.sound.knock(vol * Math.min(0.5, jn * 0.08), 1); this.spark(H.p.x + r1.x, gy + 0.05, H.p.z + r1.z, H.v.x, H.v.z, 3); } } }
    }
    this.w.hit(H.p.x, H.p.z, 0.25, (t, dx, dz, d, R) => { if (t.type !== 8) return; const nx = dx / d, nz = dz / d, vn = H.v.x * nx + H.v.z * nz; H.p.x += nx * (R - d); H.p.z += nz * (R - d); if (vn < 0) { H.v.x -= nx * vn * 1.4; H.v.z -= nz * vn * 1.4; } });
    if (touch) { H.v.multiplyScalar(Math.exp(-0.9 * dt)); H.w.multiplyScalar(Math.exp(-2.2 * dt)); } H.still = touch && H.v.lengthSq() < 0.12 && H.w.lengthSq() < 0.16 ? H.still + dt : 0; return H.still < 0.35 && H.t < 14;
  }
  draw(b) { const H = b.body; P.set(0, -H.h / 2, 0).applyQuaternion(H.q).add(H.p); tm.compose(P, H.q, H.sc).multiply(b.inv); for (const p of b.parts) if (!p.flat) { p.m.setMatrixAt(p.i, vm.multiplyMatrices(tm, p.a)); p.m.instanceMatrix.needsUpdate = true; } }
  restore(b) { b.on = true; b.body = null; this.down.delete(b); for (const p of b.parts) { p.m.setMatrixAt(p.i, p.a); p.m.instanceMatrix.needsUpdate = true; } }
  reset() { for (const b of [...this.down]) this.restore(b); this.live.length = 0; this.s.length = 0; this.sp.count = 0; }
  update(dt, x, z) {
    if (dt) { const n = Math.min(6, Math.ceil(dt / 0.017)); this.live = this.live.filter((b) => { let go = true; for (let i = 0; i < n && go; i++) go = this.step(b, dt / n); this.draw(b); return go; }); }
    if (this.down.size) for (const b of this.down) { const d = Math.hypot(b.x - x, b.z - z); if (d > 420 && b.kind !== 'gate') { this.live = this.live.filter((q) => q !== b); this.restore(b); } else if (b.k.jet && dt && b.body && d < 130) { b.jet = b.body.t < 0.1 ? 0 : (b.jet || 0) + dt; if (b.jet < b.k.jet) { const f = clamp((b.k.jet - b.jet) / 2); for (let i = 0; i < 5; i++) this.fx.spray.emit(b.x + (Math.random() - 0.5) * 0.15, b.y + 0.2, b.z + (Math.random() - 0.5) * 0.15, (Math.random() - 0.5) * 1.6, (8 + Math.random() * 3) * f, (Math.random() - 0.5) * 1.6, 0.32, 0.55, 1.5); } } }
    let n = 0; if (this.s.length || this.sp.count) { this.s = this.s.filter((q) => { q[6] -= dt; q[4] -= 12 * dt; q[0] += q[3] * dt; q[1] += q[4] * dt; q[2] += q[5] * dt; if (q[6] <= 0) return false; r1.set(q[3], q[4], q[5]).normalize(); dq.setFromUnitVectors(r2.set(0, 0, 1), r1); this.sp.setMatrixAt(n++, tm.compose(P.set(q[0], q[1], q[2]), dq, one)); return true; }); this.sp.count = n; this.sp.instanceMatrix.needsUpdate = true; }
  }
}
const vm = M4();
