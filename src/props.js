// Procedural set dressing: every model here is generated from code and drawn with instancing.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CITY } from './world.js';
import { std } from './shared.js';
import { PHASE, signal } from './ai.js';
import { rng, lerp } from './noise.js';

const SNOW = 0xeaf0f6, STEEL = 0x8b949c, DARK = 0x24282d, WOOD = 0x6b4a32;
const col = (g, c) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const box = (w, h, d, x, y, z, c, ry = 0, rx = 0, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry); return col(g.translate(x, y, z), c); };
const cyl = (r0, r1, h, x, y, z, c, s = 10) => col(new THREE.CylinderGeometry(r0, r1, h, s).translate(x, y, z), c);
// a square beam between two points
const beam = (a, b, t, c) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.BoxGeometry(t, d.length(), t); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); A.add(B).multiplyScalar(0.5); return col(g.translate(A.x, A.y, A.z), c); };
const merge = (l) => mergeGeometries(l);

function pylonGeo() { // lattice mast with three cross-arms
  const H = 22, P = [], w = (y) => lerp(1.7, 0.35, Math.min(1, y / 17)), C = [[1, 1], [1, -1], [-1, -1], [-1, 1]], lv = [0, 3.4, 6.6, 9.4, 11.9, 14.2, 16.2, 18.2, 20.2, H];
  for (let i = 0; i < lv.length - 1; i++) { const a = lv[i], b = lv[i + 1], A = w(a), B = w(b); C.forEach(([x, z], k) => { const [u, v] = C[(k + 1) % 4]; P.push(beam([x * A, a, z * A], [x * B, b, z * B], 0.13, STEEL), beam([x * A, a, z * A], [u * B, b, v * B], 0.06, STEEL), beam([x * B, b, z * B], [u * B, b, v * B], 0.06, STEEL)); }); }
  for (const [y, l] of [[14.2, 4.2], [17.2, 3.4], [20.2, 2.6]]) for (const s of [-1, 1]) { P.push(beam([s * 0.3, y + 0.9, 0], [s * l, y, 0], 0.09, STEEL), beam([s * 0.3, y, 0.3], [s * l, y, 0], 0.09, STEEL), beam([s * 0.3, y, -0.3], [s * l, y, 0], 0.09, STEEL), cyl(0.1, 0.1, 0.9, s * l, y - 0.45, 0, 0x4a2c20, 6)); }
  return merge(P);
}
export const ARMS = [[14.2, 4.2], [17.2, 3.4], [20.2, 2.6]].flatMap(([y, l]) => [[-l, y - 0.9], [l, y - 0.9]]);
function bladeGeo() { // three twisted, tapering blades
  const L = 24, n = 14, m = 8, P = [], I = []; for (let b = 0; b < 3; b++) { const o = P.length / 3, q = (b / 3) * 6.2832; for (let i = 0; i <= n; i++) { const t = i / n, ch = lerp(0.55, 2.1, Math.min(1, t * 7)) * (1 - 0.86 * Math.max(0, t - 0.14)), th = lerp(0.5, 0.05, Math.pow(t, 0.45)), tw = lerp(0.6, 0.02, Math.sqrt(t)); for (let k = 0; k < m; k++) { const a = (k / m) * 6.2832, u = Math.cos(a) * ch * 0.5 + ch * 0.2, v = Math.sin(a) * th * 0.5, x = u * Math.cos(tw) - v * Math.sin(tw), z = u * Math.sin(tw) + v * Math.cos(tw), y = 0.8 + t * L; P.push(x * Math.cos(q) - y * Math.sin(q), x * Math.sin(q) + y * Math.cos(q), z); } } for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const a = o + i * m + k, c = o + i * m + ((k + 1) % m); I.push(a, c, a + m, c, c + m, a + m); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return merge([col(g, 0xeef1f3), col(new THREE.SphereGeometry(1.15, 16, 10).scale(1, 1, 1.4), 0xe4e8eb)]);
}
const towerGeo = () => merge([col(new THREE.CylinderGeometry(1, 1.9, 48, 18).translate(0, 22, 0), 0xe6eaed), box(2.3, 2.4, 6.4, 0, 47, -1.4, 0xdfe4e8), cyl(2.02, 2.05, 1.6, 0, 1.4, 0, 0xc23a1e, 18)]);
function tankGeo() { // rooftop water tower: staves, hoops, conical cap, braced legs
  const P = [cyl(1.45, 1.55, 2.7, 0, 3.6, 0, WOOD, 16), col(new THREE.ConeGeometry(1.75, 1.1, 16).translate(0, 5.5, 0), SNOW)]; for (const y of [2.6, 3.4, 4.2]) P.push(col(new THREE.TorusGeometry(1.54, 0.04, 4, 18).rotateX(Math.PI / 2).translate(0, y, 0), DARK));
  const C = [[1, 1], [1, -1], [-1, -1], [-1, 1]]; C.forEach(([x, z], i) => { const [u, v] = C[(i + 1) % 4]; P.push(beam([x, 0, z], [x * 0.95, 2.3, z * 0.95], 0.14, DARK), beam([x, 0.2, z], [u, 2.1, v], 0.06, DARK)); }); return merge(P);
}
const acGeo = () => merge([box(1.5, 1, 1.1, 0, 0.6, 0, 0x9aa2a8), cyl(0.42, 0.42, 0.08, 0, 1.13, 0, DARK, 14), box(0.75, 0.03, 0.09, 0, 1.18, 0, STEEL), box(0.75, 0.03, 0.09, 0, 1.18, 0, STEEL, Math.PI / 2), ...[-3, -2, -1, 0, 1, 2, 3].map((i) => box(1.3, 0.04, 0.03, 0, 0.6 + i * 0.11, 0.56, DARK))]);
const mastGeo = () => merge([cyl(0.05, 0.09, 7, 0, 3.5, 0, STEEL, 6), ...[2.2, 3.6, 5].map((y, i) => box(1.7 - i * 0.4, 0.05, 0.05, 0, y + 1, 0, STEEL, i)), col(new THREE.SphereGeometry(0.55, 14, 6, 0, 6.2832, 0, 1.1).rotateX(1.9).translate(0, 1.7, 0.3), 0xdfe3e6)]);
const balconyGeo = () => { const P = [box(2.1, 0.14, 1.15, 0, 0, 0.57, 0x8d9094), box(2, 0.05, 1.05, 0, 0.09, 0.57, SNOW), box(2.1, 0.06, 0.06, 0, 1, 1.12, DARK)]; for (const s of [-1, 1]) P.push(box(0.06, 0.06, 1.1, s * 1.02, 1, 0.57, DARK)); for (let i = 0; i < 9; i++) P.push(box(0.03, 0.95, 0.03, -1 + i * 0.25, 0.5, 1.12, DARK)); return merge(P); };
function awningGeo() { const P = [], n = 9; for (let i = 0; i < n; i++) { const x = -2.4 + (i + 0.5) * (4.8 / n), c = i % 2 ? 0xffffff : 0xf0f0f0; P.push(box(4.8 / n, 0.05, 1.5, x, 0, 0.7, i % 2 ? 0xffffff : 0x707070, 0, 0.42), box(4.8 / n, 0.26, 0.03, x, -0.42, 1.38, c === 0xffffff ? 0xffffff : 0x707070)); } return merge(P); }
const lightGeo = () => merge([cyl(0.07, 0.1, 5.4, 0, 2.7, 0, DARK, 8), beam([0, 5.2, 0], [0, 5.5, 3.4], 0.09, DARK), box(0.34, 1.02, 0.26, 0, 5.05, 3.3, 0x15181b), box(0.32, 0.95, 0.24, 0.16, 2.7, 0, 0x15181b)]);
const benchGeo = () => { const P = []; for (let i = 0; i < 4; i++) P.push(box(1.7, 0.04, 0.1, 0, 0.45, -0.18 + i * 0.13, WOOD)); for (let i = 0; i < 3; i++) P.push(box(1.7, 0.1, 0.04, 0, 0.62 + i * 0.14, 0.3 + i * 0.03, WOOD)); for (const s of [-1, 1]) P.push(box(0.06, 0.45, 0.5, s * 0.7, 0.22, 0, DARK), box(0.06, 0.55, 0.05, s * 0.7, 0.68, 0.36, DARK)); P.push(box(1.6, 0.05, 0.4, 0, 0.5, 0, SNOW)); return merge(P); };
const hydrantGeo = () => merge([cyl(0.12, 0.15, 0.6, 0, 0.3, 0, 0xb3271c), col(new THREE.SphereGeometry(0.13, 10, 6).translate(0, 0.62, 0), 0xb3271c), col(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 8).rotateZ(Math.PI / 2).translate(0, 0.42, 0), 0xd8d2c4), cyl(0.12, 0.13, 0.06, 0, 0.75, 0, SNOW)]);
function parkedGeo() { // a car under a night's snow, lofted from a side profile
  const S = [[-2.15, 0.62, 0.8], [-2.05, 0.92, 0.84], [-1.45, 1.0, 0.88], [-0.95, 1.42, 0.72], [0.15, 1.46, 0.72], [0.85, 1.02, 0.87], [1.8, 0.9, 0.86], [2.15, 0.62, 0.78]], P = [], C = [], paint = [0.9, 0.9, 0.9], snow = [0.86, 0.9, 0.95], glass = [0.03, 0.04, 0.05];
  const tri = (a, b, c, k) => { P.push(...a, ...b, ...c); C.push(...k, ...k, ...k); }, quad = (a, b, c, d, k) => { tri(a, b, c, k); tri(a, c, d, k); };
  for (let i = 0; i < S.length - 1; i++) { const [z0, y0, w0] = S[i], [z1, y1, w1] = S[i + 1], m0 = Math.min(y0, 0.95), m1 = Math.min(y1, 0.95); quad([-w0, y0, z0], [-w1, y1, z1], [w1, y1, z1], [w0, y0, z0], snow); for (const s of [-1, 1]) { const q = (a, b, c, d, k) => (s > 0 ? quad(a, b, c, d, k) : quad(a, d, c, b, k)); q([s * 0.88, 0.25, z0], [s * 0.9, m0, z0], [s * 0.9, m1, z1], [s * 0.88, 0.25, z1], paint); if (y0 > 0.95 || y1 > 0.95) q([s * 0.9, m0, z0], [s * w0, y0, z0], [s * w1, y1, z1], [s * 0.9, m1, z1], glass); } }
  quad([-0.88, 0.25, 2.15], [0.88, 0.25, 2.15], [0.78, 0.62, 2.15], [-0.78, 0.62, 2.15], paint); quad([0.88, 0.25, -2.15], [-0.88, 0.25, -2.15], [-0.8, 0.62, -2.15], [0.8, 0.62, -2.15], paint);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
  const w = []; for (const z of [1.35, -1.35]) for (const s of [-1, 1]) w.push(col(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 14).rotateZ(Math.PI / 2).translate(s * 0.82, 0.33, z), 0x101113), col(new THREE.CylinderGeometry(0.2, 0.2, 0.235, 10).rotateZ(Math.PI / 2).translate(s * 0.82, 0.33, z), 0x9aa0a6)); return merge([g, ...w]);
}
const jettyGeo = () => { const P = [], L = 14; for (let i = 0; i < 40; i++) P.push(box(1.9, 0.07, 0.3, Math.sin(i * 7) * 0.03, 0.62, (i * L) / 40, i % 3 ? WOOD : 0x5a3e2a)); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) P.push(cyl(0.11, 0.13, 2.4, s * 0.95, 0.1, i * 3.3, 0x4a3424, 7), cyl(0.13, 0.13, 0.06, s * 0.95, 1.33, i * 3.3, SNOW, 7)); P.push(box(0.5, 0.05, L, -0.6, 0.67, L / 2 - 0.2, SNOW)); return merge(P); };
function boatGeo() { // clinker rowing boat, upturned beside the jetty
  const P = [], I = [], n = 16, m = 10; for (let i = 0; i <= n; i++) { const t = i / n, b = Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.9)), 0.6); for (let k = 0; k <= m; k++) { const a = Math.PI * (k / m); P.push(Math.cos(a) * 0.75 * b, Math.sin(a) * 0.55 * (0.6 + 0.4 * b) + (k % 2) * 0.02, (t - 0.5) * 3.8); } } for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const a = i * (m + 1) + k; I.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return merge([col(g, 0xa8482e), box(0.08, 0.1, 3.7, 0, 0.56, 0, 0xe9e4d8)]);
}
const hutGeo = () => { const P = []; for (let i = 0; i < 12; i++) for (const s of [-1, 1]) P.push(box(0.2, 2, 0.06, -1.1 + i * 0.2, 1.2, s * 1.1, i % 2 ? 0xffffff : 0xe2e2e2), box(0.06, 2, 0.2, s * 1.2, 1.2, -1.1 + i * 0.2, i % 2 ? 0xffffff : 0xe2e2e2)); for (const s of [-1, 1]) P.push(box(1.55, 0.09, 2.7, s * 0.66, 2.5, 0, SNOW, 0, 0, -s * 0.45), box(0.14, 0.14, 3, s * 0.9, 0.09, 0, DARK)); P.push(cyl(0.08, 0.08, 1.2, 0.7, 2.9, 0.5, DARK, 8), box(0.75, 1.6, 0.05, 0, 1.05, 1.15, 0x3a2a20), box(0.5, 0.4, 0.05, 0, 1.45, 1.18, 0xffd9a0)); return merge(P); };
function signTex() { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#c4270f'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#f4f4f0'; for (let i = 0; i < 3; i++) { const x = 20 + i * 76; g.beginPath(); g.moveTo(x, 10); g.lineTo(x + 30, 10); g.lineTo(x + 66, 64); g.lineTo(x + 30, 118); g.lineTo(x, 118); g.lineTo(x + 36, 64); g.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

export class Props {
  constructor(scene, world, detail) {
    const mat = (this.mat = std({ vertexColors: true, roughness: 0.78, side: THREE.DoubleSide })), r = rng(77), M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color(); let tris = 0;
    // list entries: [x, y, z, yaw, scale, tint]
    const put = (geo, list, shadow = true, m = mat) => { if (!list.length) return null; const o = new THREE.InstancedMesh(geo, m, list.length); list.forEach((e, i) => { o.setMatrixAt(i, M.compose(new THREE.Vector3(e[0], e[1], e[2]), q.setFromAxisAngle(Y, e[3] || 0), new THREE.Vector3().setScalar(e[4] || 1))); if (e[5] !== undefined) o.setColorAt(i, C.set(e[5])); }); o.castShadow = shadow; o.receiveShadow = true; o.computeBoundingSphere(); scene.add(o); tris += (geo.attributes.position.count / 3) * list.length; return o; };
    // ---- power line
    put(pylonGeo(), world.pylons.map((p) => [p.x, p.y, p.z, p.yaw])); const W = [];
    for (let i = 0; i < world.pylons.length - 1; i++) { const a = world.pylons[i], b = world.pylons[i + 1], D = Math.hypot(a.x - b.x, a.z - b.z); if (D > 190) continue; for (const [x, y] of ARMS) { const A = [a.x + Math.cos(a.yaw) * x, a.y + y, a.z - Math.sin(a.yaw) * x], B = [b.x + Math.cos(b.yaw) * x, b.y + y, b.z - Math.sin(b.yaw) * x]; let p = A; for (let k = 1; k <= 14; k++) { const t = k / 14, n = [lerp(A[0], B[0], t), lerp(A[1], B[1], t) - 4 * t * (1 - t) * D * 0.028, lerp(A[2], B[2], t)]; W.push(...p, ...n); p = n; } } }
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(W, 3)); scene.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x1b1f24 })));
    // ---- wind turbines
    this.turbines = world.turbines; put(towerGeo(), this.turbines.map((t) => [t.x, t.y, t.z, t.yaw])); this.blades = new THREE.InstancedMesh(bladeGeo(), mat, this.turbines.length); this.blades.frustumCulled = false; scene.add(this.blades);
    // ---- lakeside
    put(jettyGeo(), world.jetties.map((j) => [j.x, 0, j.z, j.yaw])); put(boatGeo(), world.jetties.map((j) => [j.x + Math.cos(j.yaw) * 2.6 + Math.sin(j.yaw) * 5, 0.02, j.z - Math.sin(j.yaw) * 2.6 + Math.cos(j.yaw) * 5, j.yaw + 0.3])); put(hutGeo(), world.huts.map((h, i) => [h.x, 0, h.z, h.yaw, 1, [0xb8412a, 0x2f5f86, 0x3f6b4a, 0xc79a3a][i % 4]]));
    // ---- corner signs
    const sg = new THREE.PlaneGeometry(1.7, 0.85).translate(0, 1.5, 0); this.signs = [put(sg, world.signs.map((s) => [s.x, s.y, s.z, s.yaw]), false, std({ map: signTex(), roughness: 0.5 })), put(merge([box(1.74, 0.89, 0.04, 0, 1.5, -0.04, 0x5b6167), box(0.07, 1.9, 0.05, -0.6, 0.6, -0.08, STEEL), box(0.07, 1.9, 0.05, 0.6, 0.6, -0.08, STEEL)]), world.signs.map((s) => [s.x, s.y, s.z, s.yaw]), false)];
    // ---- rooftops and facades. Bay sizes follow the window grid in the facade shader.
    const tank = [], ac = [], mast = [], bal = [], awn = [], AW = [0xc8371d, 0x2b6a4d, 0x2a5796, 0xd79a24];
    for (const b of world.boxes) {
      if (!b.solid) continue; const w = b.x1 - b.x0, d = b.z1 - b.z0, top = b.y + b.h, u = r(); if (u < 0.3) tank.push([b.x1 - 3, top, b.z1 - 3, r()]); else if (u < 0.55) mast.push([b.x1 - 1.5, top, b.z1 - 1.5, r() * 6]); const n = 1 + Math.floor(r() * 3); for (let i = 0; i < n; i++) ac.push([b.x1 - 2, top, b.z0 + 2 + i * 2.2, Math.PI / 2]);
      const k1 = (b.seed * 7.13) % 1, k2 = (b.seed * 3.77) % 1, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
      for (const [L, D, yaw, nx, nz] of [[w, d, 0, 0, 1], [w, d, Math.PI, 0, -1], [d, w, Math.PI / 2, 1, 0], [d, w, -Math.PI / 2, -1, 0]]) {
        const px = cx + nx * (w / 2 + 6), pz = cz + nz * (d / 2 + 6); if (world.inBuilding(px, pz, 0)) continue; const face = (t, y, out) => [cx + nx * (w / 2 + out) + (nx ? 0 : t), y, cz + nz * (d / 2 + out) + (nx ? t : 0), yaw];
        if (k1 < 0.5 && b.h > 11) { const c = Math.max(1, Math.floor(L / (2.4 + k2 * 1.8))), cw = L / c; for (let f = 1; f < Math.min(7, (b.h - 5.6) / 3.3 - 0.2); f++) for (let i = 1; i < c - 1; i += 3) if (r() < 0.55 * detail) bal.push([...face(-L / 2 + (i + 0.5) * cw, b.y + 4.2 + f * 3.3 + 0.5, 0), Math.min(1, cw / 2.2)]); }
        if (b.h > 7) { const s0 = Math.ceil(-L / 12), s1 = Math.floor(L / 12); for (let i = s0; i < s1; i++) if (r() < 0.45) awn.push([...face(i * 6 + 3, b.y + 3.15, 0), 1, AW[Math.floor(r() * 4)]]); }
      }
    }
    put(tankGeo(), tank); for (const o of [put(acGeo(), ac, false), put(mastGeo(), mast, false), put(balconyGeo(), bal, false), put(awningGeo(), awn, false)]) if (o) o.userData.see = 0.3; // small pieces: not drawn as far as a building
    // ---- streets
    const H = CITY.h, tl = [], be = [], hy = []; for (let i = 0; i <= CITY.nx; i++) for (let j = 0; j <= CITY.nz; j++) { const x = CITY.gx + i * CITY.pitch, z = CITY.gz + j * CITY.pitch; tl.push([x + 8.9, H, z + 9, -Math.PI / 2], [x - 8.9, H, z - 9, Math.PI / 2]); if (i < CITY.nx) { be.push([x + 32, H, z + 9.9, 0], [x + 56, H, z - 9.9, Math.PI]); hy.push([x + 14, H, z + 8.7, r() * 6]); } }
    this.tl = tl; this.be = be; this.hy = hy; this.lights = put(lightGeo(), tl); this.benches = put(benchGeo(), be, false); this.hydrants = put(hydrantGeo(), hy, false); this.benches.userData.see = this.hydrants.userData.see = 0.4; this.parked = put(parkedGeo(), world.parked.map((p, i) => [p.x, H, p.z, p.yaw, 1, [0x8c1f1a, 0x28405e, 0x3a3f45, 0x9aa0a6, 0x31543f][i % 5]]));
    const bulb = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), tl.length * 6); this.bulb = bulb; this.bulbs = tl.length * 6; tl.forEach((t, i) => { const s = Math.sin(t[3]), c = Math.cos(t[3]); for (let k = 0; k < 3; k++) bulb.setMatrixAt(i * 3 + k, M.makeTranslation(t[0] + s * 3.44, H + 5.36 - k * 0.31, t[2] + c * 3.44)); for (let k = 0; k < 3; k++) bulb.setMatrixAt((tl.length + i) * 3 + k, M.makeTranslation(t[0], H + 3.01 - k * 0.31, t[2] - s * 0.34)); }); bulb.computeBoundingSphere(); scene.add(bulb); this.phase = -1; this.M = M; this.tris = tris; this.counts = { pylons: world.pylons.length, balconies: bal.length, awnings: awn.length, parked: world.parked.length, huts: world.huts.length, jetties: world.jetties.length, signs: world.signs.length };
  }
  update(t) {
    const e = new THREE.Euler(0, 0, 0, 'YXZ'), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    this.turbines.forEach((w, i) => { this.blades.setMatrixAt(i, this.M.compose(p.set(w.x + Math.sin(w.yaw) * 2.8, w.y + 47, w.z + Math.cos(w.yaw) * 2.8), q.setFromEuler(e.set(0, w.yaw, t * 0.9 + i)), one)); }); this.blades.instanceMatrix.needsUpdate = true;
    const ph = Math.floor(t / PHASE) % 8; if (ph === this.phase) return; this.phase = ph; const c = new THREE.Color(), on = [[7, 0.5, 0.3], [6, 3.6, 0.3], [0.4, 6, 1.8]], off = [[0.12, 0.02, 0.02], [0.12, 0.08, 0.02], [0.02, 0.12, 0.05]];
    for (let i = 0; i < this.bulbs; i++) { const k = i % 3, half = this.bulbs / 2, lit = signal(((i % half) / 6) | 0, i >= half, t); this.bulb.setColorAt(i, c.setRGB(...(lit === k ? on : off)[k])); } this.bulb.instanceColor.needsUpdate = true;
  }
}
