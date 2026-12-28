// Instanced scenery is spread over the whole map, so three.js can only draw all of it or none. This keeps the full list
// aside and hands the graphics card just the instances that are near, or ahead and big enough to see.
import * as THREE from 'three';

const f = new THREE.Vector3();
export class Cull {
  // near: metres in which everything is kept, whichever way you look (shadows, mirrors and reflections need it). pix: how far a 1 m object is drawn
  constructor(objects, near = 95, pix = 420) {
    this.near = near; this.pix = pix; this.at = new THREE.Vector3(1e9, 0, 0); this.dir = new THREE.Vector3(); this.L = [];
    for (const o of objects) {
      if (!o.isInstancedMesh || (o.count < 17 && !o.userData.max && !o.userData.min) || (!o.frustumCulled && !o.userData.fixed)) continue; if (Object.values(o.geometry.attributes).some((a) => a.isInstancedBufferAttribute)) continue;
      if (!o.boundingSphere) o.computeBoundingSphere(); if (o.boundingSphere.radius < 90 && !o.userData.max && !o.userData.min) continue; this.take(o);
    }
  }
  take(o) {
    const n = o.count, all = o.instanceMatrix.array, tint = o.instanceColor && o.instanceColor.array, e = { o, n, all, tint, dirty: true, r: 0, lo: (o.userData.min || 0) ** 2, hi: (o.userData.max || 1e6) ** 2, see: (o.userData.see || 1) * this.pix }, g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere();
    e.r = g.boundingSphere.radius + g.boundingSphere.center.length(); // around the instance's own origin
    o.instanceMatrix = new THREE.InstancedBufferAttribute(new Float32Array(n * 16), 16); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (tint) { o.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); o.instanceColor.setUsage(THREE.DynamicDrawUsage); }
    // whoever moves an instance keeps using its number in the full list
    o.setMatrixAt = (i, m) => { m.toArray(all, i * 16); e.dirty = true; }; o.getMatrixAt = (i, m) => { m.fromArray(all, i * 16); }; if (tint) o.setColorAt = (i, k) => { k.toArray(tint, i * 3); e.dirty = true; }; this.L.push(e);
  }
  update(cam) {
    cam.getWorldDirection(f); const moved = this.at.distanceToSquared(cam.position) > 25 || this.dir.dot(f) < 0.993; if (moved) { this.at.copy(cam.position); this.dir.copy(f); }
    const X = this.at.x, Y = this.at.y, Z = this.at.z, h = Math.hypot(this.dir.x, this.dir.z), all = h < 0.75, dx = this.dir.x / (h || 1), dz = this.dir.z / (h || 1), k = Math.cos(Math.min(1.5, Math.atan(Math.tan((cam.fov * Math.PI) / 360) * cam.aspect) + 0.3)), n2 = this.near * this.near;
    for (const e of this.L) {
      if (!moved && !e.dirty) continue; e.dirty = false; const { o, all: A, tint } = e, B = o.instanceMatrix.array, C = tint && o.instanceColor.array; let w = 0;
      for (let i = 0, a = 0; i < e.n; i++, a += 16) {
        const x = A[a + 12] - X, z = A[a + 14] - Z, d2 = x * x + z * z; if (d2 < e.lo || d2 >= e.hi) continue; // a light model takes over further off
        if (d2 > n2) { const d = Math.sqrt(d2), sc = Math.max(Math.abs(A[a]) + Math.abs(A[a + 2]), Math.abs(A[a + 5]), Math.abs(A[a + 8]) + Math.abs(A[a + 10])), R = e.r * sc; if (d > R * e.see + this.near || (!all && x * dx + z * dz < d * k - R)) continue; }
        for (let j = 0, b = w * 16; j < 16; j++) B[b + j] = A[a + j]; if (C) for (let j = 0; j < 3; j++) C[w * 3 + j] = tint[i * 3 + j]; w++;
      }
      o.count = w; o.layers.mask = w ? 1 : 0; // nothing in view: skip its draw call
      const m = o.instanceMatrix; m.clearUpdateRanges(); m.addUpdateRange(0, w * 16); m.needsUpdate = true; if (C) { const q = o.instanceColor; q.clearUpdateRanges(); q.addUpdateRange(0, w * 3); q.needsUpdate = true; }
    }
  }
}
