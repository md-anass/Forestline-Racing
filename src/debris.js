// Parts knocked off cars: mirrors, wings and splitters. They tumble, scrape to a stop and are cleared away after a while.
import * as THREE from 'three';
const MAX = 48, vv = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), g = {}, dq = new THREE.Quaternion(), ax2 = new THREE.Quaternion(), ax = new THREE.Vector3();
export class Debris {
  constructor(scene) { this.scene = scene; this.live = []; }
  // car: a model whose `loose` list has something on it
  take(car, hard = 0) {
    for (const { name, out } of car.loose) {
      const o = new THREE.Group(), box = new THREE.Box3(), c = new THREE.Vector3(); for (const [geo] of out) { geo.computeBoundingBox(); box.union(geo.boundingBox); } box.getCenter(c); const size = box.getSize(new THREE.Vector3());
      for (const [geo, m] of out) { geo.translate(-c.x, -c.y, -c.z); const mat = m.clone(); mat.onBeforeCompile = m.onBeforeCompile; mat.customProgramCacheKey = m.customProgramCacheKey; const k = new THREE.Mesh(geo, mat); k.castShadow = true; o.add(k); }
      car.root.updateWorldMatrix(true, false); o.position.copy(c).applyMatrix4(car.root.matrixWorld); o.quaternion.copy(car.root.quaternion); this.scene.add(o); const side = new THREE.Vector3(c.x, 0, c.z).normalize().applyQuaternion(car.root.quaternion);
      const wheel = name === 'wheel', thin = wheel || (size.x < size.y && size.x < size.z) ? 0 : size.y < size.z ? 1 : 2, kick = hard ? hard * (1.6 + Math.random() * 2.4) : 0;
      this.live.push({ o, name, wheel, flat: new THREE.Vector3().setComponent(thin, 1), t: 0, h: Math.min(size.x, size.y, size.z) / 2 + 0.02, vx: car.vx * (hard ? 0.5 + Math.random() * 0.4 : 0.7) + side.x * (3 + kick), vy: 2 + Math.random() * 2 + kick, vz: car.vz * (hard ? 0.5 + Math.random() * 0.4 : 0.7) + side.z * (3 + kick), w: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(14) }); if (this.live.length > MAX) this.drop(this.live.shift());
    } car.loose.length = 0;
  }
  drop(d) { d.o.removeFromParent(); for (const k of d.o.children) { k.geometry.dispose(); k.material.dispose(); } }
  update(dt, world) {
    if (!this.live.length || !dt) return; for (let i = this.live.length - 1; i >= 0; i--) {
      const d = this.live[i], p = d.o.position; if ((d.t += dt) > 25) { this.drop(d); this.live.splice(i, 1); continue; } if (d.rest) continue;
      d.vy -= 9.81 * dt; p.x += d.vx * dt; p.y += d.vy * dt; p.z += d.vz * dt; const w = d.w.length(); if (w > 0.01) d.o.quaternion.premultiply(dq.setFromAxisAngle(ax.copy(d.w).divideScalar(w), w * dt)); const h = world.ground(p.x, p.z, g).h + d.h;
      if (p.y < h) { p.y = h; vv.copy(d.flat).applyQuaternion(d.o.quaternion); if (vv.y < 0) vv.negate(); dq.setFromUnitVectors(vv, UP); d.o.quaternion.premultiply(ax2.identity().slerp(dq, 1 - Math.exp(-(d.wheel ? 1.2 : 5) * dt))); /* thin things end up lying flat */ if (d.vy < 0) d.vy *= d.wheel ? -0.55 : -0.3; const k = Math.exp(-(g.surf === 2 || d.wheel ? 0.8 : 3.5) * dt); d.vx *= k; d.vz *= k; d.w.multiplyScalar(Math.exp(-5 * dt)); if (Math.hypot(d.vx, d.vz) < 0.2 && w < 0.5 && Math.abs(d.vy) < 0.4) d.rest = true; }
    }
  }
  clear() { this.live.forEach((d) => this.drop(d)); this.live.length = 0; }
}
