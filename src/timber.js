// Trees in a crash. A thick trunk stops the car: snow and twigs come down, nothing more. A young tree snaps when the blow has the
// energy for it, tips over away from the car round its stump, bounces once and stays there as an obstacle. Only a few can lie at once.
import * as THREE from 'three';
import { std } from './shared.js';
import { clamp } from './noise.js';

const MAX = 6, g = {}, ax = new THREE.Vector3(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), s3 = new THREE.Vector3(), p3 = new THREE.Vector3(), M = new THREE.Matrix4(), tip = new THREE.Vector3(), rnd = (k) => (Math.random() - 0.5) * 2 * k;
// Joules to break a trunk; it grows with the third power of the thickness. 0: this one never breaks. s: size, type: 0 spruce or pine, 1 birch
export const strength = (type, s) => (type === 0 ? (s < 0.95 ? 150e3 : 0) : type === 1 ? (s < 1.12 ? 70e3 : 0) : 0) * (s / 0.72) ** 3;
export class Timber {
  constructor(scene, world, forest, brk) {
    this.w = world; this.f = forest; this.brk = brk; this.L = []; this.last = 0; this.m = forest.meshes.map((ms, k) => (k === 2 ? null : ms.map((o) => { const n = new THREE.InstancedMesh(o.geometry, o.material, MAX); n.count = 0; n.visible = false; n.castShadow = true; n.receiveShadow = true; n.frustumCulled = false; n.renderOrder = 3; scene.add(n); return n; })));
    const bark = new THREE.CylinderGeometry(0.17, 0.23, 0.62, 9).toNonIndexed(), n = bark.attributes.position.count, c = new Float32Array(n * 3), P = bark.attributes.position; for (let i = 0; i < n; i++) (bark.attributes.normal.getY(i) > 0.9 ? [0.62, 0.42, 0.22] : [0.09, 0.06, 0.045]).forEach((v, k) => { c[i * 3 + k] = v; }); for (let i = 0; i < n; i++) if (P.getY(i) > 0.2) P.setY(i, 0.31 + Math.sin(P.getX(i) * 40) * 0.05 + Math.cos(P.getZ(i) * 33) * 0.05); bark.setAttribute('color', new THREE.BufferAttribute(c, 3)); bark.deleteAttribute('uv');
    this.stump = new THREE.InstancedMesh(bark, std({ vertexColors: true, roughness: 0.95 }), MAX * 3); this.stump.count = 0; this.stump.frustumCulled = false; this.stump.castShadow = true; scene.add(this.stump);
    world.snaps = (t) => (t.down || !this.m[t.look] || this.L.filter((e) => e.t.look === t.look).length >= MAX ? 0 : strength(t.type, t.s)); world.felled = (t, v, nx, nz) => this.fell(t, v, nx, nz); world.shed = (t, v, nx, nz, u) => this.shed(t, v, nx, nz, u);
  }
  // twigs and snow out of the crown. n: how many branches
  drop(t, n, vx, vz) {
    const B = this.brk.bits, F = this.brk.fx, e = F.eye(); if (Math.hypot(e.x - t.x, e.z - t.z) > 110) return; for (let i = 0; i < n * 4; i++) { const a = Math.random() * 6.28, r = Math.random() * 2.4 * t.s; F.spray.emit(t.x + Math.cos(a) * r, t.y + (2 + Math.random() * 4) * t.s, t.z + Math.sin(a) * r, rnd(0.6), -0.4, rnd(0.6), 0.8, 0.42, 1.4); }
    if (!B || t.type) { if (B) B.splinters(t.x, t.y + 2.4 * t.s, t.z, 0, 0, n); return; } for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, r = (0.6 + Math.random() * 1.2) * t.s; B.branch(t.x + Math.cos(a) * r, t.y + (1.6 + Math.random() * 2) * t.s, t.z + Math.sin(a) * r, vx * 0.16 + Math.cos(a) * 1.4, 0.6 + Math.random(), vz * 0.16 + Math.sin(a) * 1.4, 0.8 + Math.random() * 0.9); }
  }
  shed(t, v, nx, nz, u) { if (u < 3 || t.type === 2 || this.w.t === t) return; const now = performance.now(); if (now - this.last < 250) return; this.last = now; this.drop(t, Math.round(clamp(u / 5, 1, 5)), v.vx, v.vz); if (this.brk.bits && u > 5) this.brk.bits.splinters(t.x + nx * t.r, t.y + 0.6, t.z + nz * t.r, nx * 2, nz * 2, Math.round(clamp(u / 5, 1, 4))); }
  fell(t, v, nx, nz) {
    const sp = Math.hypot(v.vx, v.vz) || 1, dx = v.vx / sp - nx * 0.5, dz = v.vz / sp - nz * 0.5, l = Math.hypot(dx, dz) || 1, H = 10 * t.s, X = dx / l, Z = dz / l, hb = this.w.ground(t.x, t.z, g).h; t.down = true; const rise = this.w.ground(t.x + X * H * 0.8, t.z + Z * H * 0.8, g).h - hb;
    this.L.push({ t, X, Z, H, a: 0.03, v: clamp(sp * 0.045, 0.25, 1.1), end: clamp(Math.PI / 2 - 0.07 - Math.atan2(rise, H * 0.8), 1.1, 1.85), rest: false, solid: null }); this.f.last.set(1e9, 0); this.brk.log.tree = (this.brk.log.tree || 0) + 1; this.stumps(); this.drop(t, 4, v.vx, v.vz); const B = this.brk.bits, vol = this.brk.loud(t); if (B) B.splinters(t.x, t.y + 0.5, t.z, v.vx, v.vz, 9); if (vol > 0) { this.brk.fx.sound.wood(vol); this.brk.fx.sound.crack(vol); }
  }
  stumps() { this.L.forEach((e, i) => { const k = e.t.s / 0.8; this.stump.setMatrixAt(i, M.makeScale(k, 1, k).setPosition(e.t.x, e.t.y + 0.32, e.t.z)); }); this.stump.count = this.L.length; this.stump.instanceMatrix.needsUpdate = true; }
  pose(e, out) { ax.set(e.Z, 0, -e.X); q.setFromAxisAngle(ax, e.a).multiply(q2.setFromAxisAngle(Y, e.t.rot)); return out.compose(p3.set(e.t.x, e.t.y + 0.5 * Math.min(1, e.a * 2) * 0.9, e.t.z), q, s3.setScalar(e.t.s)); }
  update(dt, x, z) {
    if (!this.L.length) return; let gone = false, moved = false;
    if (dt) for (const e of this.L) {
      if (Math.hypot(e.t.x - x, e.t.z - z) > 420) { this.up(e); gone = true; continue; }
      if (!e.rest) { moved = true; e.v += ((1.5 * 9.81) / e.H) * Math.sin(e.a) * dt; e.v *= Math.exp(-0.25 * e.a * dt); e.a += e.v * dt; if (e.a > e.end) { e.a = e.end; if (e.v > 0.25) { const S = this.brk.fx, k = clamp(e.v / 2); S.sound.thump(this.brk.loud(e.t) * k); for (let i = 0; i < 26 * k; i++) { const f = Math.random() * e.H; S.spray.emit(e.t.x + e.X * f + rnd(1), e.t.y + 0.4, e.t.z + e.Z * f + rnd(1), rnd(3), 1 + Math.random() * 2, rnd(3), 0.8, 0.5, 1.2); } if (this.brk.bits && !e.t.type) for (let i = 0; i < 3; i++) this.brk.bits.branch(e.t.x + e.X * e.H * (0.3 + 0.15 * i), e.t.y + 0.8, e.t.z + e.Z * e.H * (0.3 + 0.15 * i), rnd(2), 2, rnd(2), 1); e.v *= -0.22; } else { e.rest = true; e.v = 0; } } }
      // the lying trunk is solid as soon as no car stands where it fell
      if (e.rest && !e.solid) { const h = e.H * 0.27, cx = e.t.x + e.X * (h + 0.4), cz = e.t.z + e.Z * (h + 0.4); if (!this.brk.fx.cars().some((c) => { const u = c.x - cx, w = c.z - cz; return Math.abs(u * e.X + w * e.Z) < h + 3 && Math.abs(u * e.Z - w * e.X) < 2.9; })) { e.solid = { type: 10, x: cx, z: cz, y: e.t.y, nx: e.Z, nz: -e.X, h, r: h, t: 0.17, out: 0, tall: 0.55 }; this.w.extra.push(e.solid); this.w.rev++; } }
    }
    if (gone) { this.L = this.L.filter((e) => e.t.down); this.stumps(); } if (moved || gone || this.dirty) this.draw(); this.dirty = false;
  }
  draw() { this.m.forEach((ms, k) => { if (!ms) return; let n = 0; for (const e of this.L) if (e.t.look === k) { this.pose(e, M); for (const o of ms) o.setMatrixAt(n, M); n++; } for (const o of ms) { o.count = n; o.visible = n > 0; o.instanceMatrix.needsUpdate = true; } }); }
  up(e) { e.t.down = false; this.f.last.set(1e9, 0); if (e.solid && this.w.extra) { this.w.extra = this.w.extra.filter((t) => t !== e.solid); this.w.rev++; } }
  reset() { if (!this.L.length) return; for (const e of this.L) this.up(e); this.L.length = 0; this.stumps(); this.draw(); }
}
