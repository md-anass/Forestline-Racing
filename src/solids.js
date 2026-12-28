// Guardrails and parked cars: how they are drawn, and what a crash has done to them.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { std } from './shared.js';

// W-beam profile: [height, how far it stands out towards the road]
const BEAM = [[0.44, 0], [0.52, 0.09], [0.6, 0.01], [0.68, 0.01], [0.76, 0.09], [0.84, 0]], M = new THREE.Matrix4(), Y = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
export class Solids {
  constructor(scene, world, parked) {
    this.w = world; this.parked = parked; this.tris = 0; const mat = std({ color: 0x9aa3ab, metalness: 0.75, roughness: 0.42, side: THREE.DoubleSide });
    this.runs = world.rails.map((run) => {
      const n = run.J.length, idx = []; for (let i = 0; i + 1 < n; i++) for (let k = 0; k + 1 < BEAM.length; k++) { const a = i * BEAM.length + k, b = a + BEAM.length; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const beam = new THREE.BufferGeometry(); beam.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * BEAM.length * 3), 3)); beam.setIndex(idx); const o = new THREE.Mesh(beam, mat), posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 2.2, 0.14).translate(0, -0.4, 0), mat, n);
      const e = { run, o, posts }; this.shape(e); beam.computeBoundingSphere(); beam.boundingSphere.radius += 1; o.castShadow = posts.castShadow = false; o.receiveShadow = true; posts.computeBoundingSphere(); scene.add(o, posts); this.tris += idx.length / 3 + n * 12; return e;
    });
  }
  // joints sit between two lengths of rail and move back with whichever was pushed further
  shape(e) {
    const { J, L } = e.run, P = e.o.geometry.attributes.position, m = BEAM.length; J.forEach((j, i) => {
      const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i)]; let nx = a.nx + b.nx, nz = a.nz + b.nz; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; const out = Math.abs(a.out) > Math.abs(b.out) ? a.out : b.out, x = j[0] + nx * out, z = j[2] + nz * out, sag = Math.abs(out) * 0.22;
      BEAM.forEach(([h, d], k) => P.setXYZ(i * m + k, x + nx * d, j[1] + h - sag, z + nz * d)); e.posts.setMatrixAt(i, M.compose(p.set(x - nx * 0.09, j[1] - sag, z - nz * 0.09), q.setFromAxisAngle(Y, Math.atan2(nx, nz)), one));
    }); P.needsUpdate = e.posts.instanceMatrix.needsUpdate = true; e.o.geometry.computeVertexNormals();
  }
  place(s) { this.parked.setMatrixAt(s.i, M.compose(p.set(s.x, s.y, s.z), q.setFromAxisAngle(Y, s.yaw), one)); this.parked.instanceMatrix.needsUpdate = true; }
  update() {
    for (const e of this.runs) { let bent = false; for (const l of e.run.L) if (l.bent) { bent = true; l.bent = false; } if (bent) this.shape(e); }
    for (const s of this.w.slabs) if (s.moved) { this.place(s); s.moved = false; }
  }
  reset() { for (const e of this.runs) { let bent = false; for (const l of e.run.L) if (l.out) { l.out = 0; bent = true; } if (bent) this.shape(e); } for (const s of this.w.slabs) if (s.x !== s.home[0] || s.z !== s.home[1]) { s.rest(); this.place(s); } this.w.rev++; }
}
