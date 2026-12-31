// Snowy spruce, bare birch and rocks. Close trees are real geometry; distant ones are
// billboards photographed from that same geometry at start-up.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, Noise } from './noise.js';
import { GN, HALF, cityDist } from './world.js';
import { PIC, leaf as leaves, picture, tuft } from './trackparts.js';
import { patch, sssGLSL } from './shared.js';

const paint = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };

const TALL = 1.16; // spruces grow slimmer than the first model
function spruce(L = 16, H = 10) {
  const r = rng(3), P = [], Nn = [], UV = [], C = [], I = [];
  const quad = (a, y, len, w, droop, shade) => {
    const ca = Math.cos(a), sa = Math.sin(a), o = P.length / 3;
    for (let k = 0; k <= 2; k++) for (const s of [-1, 1]) {
      const t = k / 2, d = 0.02 + t * len, yy = y - droop * t * t * len + 0.12 * len * t, ww = w * (k === 0 ? 0.55 : 1);
      P.push(ca * d - sa * s * ww, yy - Math.abs(ww) * 0.18, sa * d + ca * s * ww); UV.push(s * 0.5 + 0.5, t * 0.98 + 0.01);
      const n = new THREE.Vector3(ca * 0.6 - sa * s * 0.35, 0.75, sa * 0.6 + ca * s * 0.35).normalize(); Nn.push(n.x, n.y, n.z);
      const c = shade * (0.5 + 0.5 * t); C.push(c, c, c);
    }
    for (let k = 0; k < 2; k++) { const q = o + k * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
  };
  for (let l = 0; l < L; l++) {
    const t = l / (L - 1), y = 1.3 + t * (H - 2.1), len = 2.75 * Math.pow(1 - t, 0.8) + 0.5, m = L < 16 ? 6 : l > 12 ? 5 : 8;
    for (let k = 0; k < m; k++) quad((k / m) * 6.283 + l * 1.1 + r() * 0.35, y + r() * 0.35, len * (0.85 + r() * 0.3), len * 0.38 + 0.12, 0.55 - t * 0.25, 0.7 + 0.3 * t);
  }
  for (let k = 0; k < 3; k++) { const a = k * 2.1, o = P.length / 3; for (const [s, y] of [[-0.42, H - 1.5], [0.42, H - 1.5], [-0.1, H + 0.45], [0.1, H + 0.45]]) { P.push(Math.cos(a) * s, y, Math.sin(a) * s); Nn.push(0, 1, 0); UV.push(s > 0 ? 0.9 : 0.1, y > H ? 0.98 : 0.3); C.push(1, 1, 1); } I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
  const trunk = paint(new THREE.CylinderGeometry(0.05, 0.24, H, 6, 1, true).translate(0, H / 2, 0), 0xffffff);
  return [g, trunk];
}
// Scots pine: a long bare stem with orange bark towards the top and a few flat clouds of needles
function pine() {
  const r = rng(29), P = [], Nn = [], UV = [], C = [], I = [], T = [];
  const quad = (x, y, z, a, len, w, rise) => {
    const ca = Math.cos(a), sa = Math.sin(a), o = P.length / 3;
    for (let k = 0; k <= 2; k++) for (const s of [-1, 1]) { const t = k / 2, d = t * len; P.push(x + ca * d - sa * s * w, y + rise * len * t - 0.3 * t * t * len - Math.abs(s) * 0.1 * w, z + sa * d + ca * s * w); UV.push(s * 0.5 + 0.5, t * 0.98 + 0.01); const n = new THREE.Vector3(ca * 0.45 - sa * s * 0.3, 0.85, sa * 0.45 + ca * s * 0.3).normalize(); Nn.push(n.x, n.y, n.z); const c = 0.62 + 0.38 * t; C.push(c * 1.02, c, c * 0.92); }
    for (let k = 0; k < 2; k++) { const q = o + k * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
  };
  const tr = paint(new THREE.CylinderGeometry(0.09, 0.22, 9.6, 7, 4, true).translate(0, 4.8, 0), 0xffffff), tc = tr.attributes.color, tp = tr.attributes.position; for (let i = 0; i < tc.count; i++) { const k = Math.min(1, Math.max(0, (tp.getY(i) - 3) / 4)); tc.setXYZ(i, 1 + k * 0.9, 1 + k * 0.15, 1 - k * 0.35); } T.push(tr);
  for (let i = 0; i < 9; i++) { const t = i / 8, a = i * 2.4 + r(), y = 5.2 + t * 4.2, l = 2.1 * (1 - t * 0.62) * (0.8 + r() * 0.4), e = new THREE.Vector3(Math.cos(a) * l, l * 0.34, Math.sin(a) * l); T.push(paint(new THREE.CylinderGeometry(0.025, 0.06, e.length(), 4, 1, true).translate(0, e.length() / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), e.clone().normalize())).translate(0, y, 0), 0xffc79a)); const n = 7; for (let k = 0; k < n; k++) quad(e.x * (0.55 + 0.45 * r()), y + e.y * (0.7 + 0.5 * r()), e.z * (0.55 + 0.45 * r()), (k / n) * 6.283 + r() * 0.5, 1.15 + r() * 0.5, 0.55, 0.2 + r() * 0.3); }
  for (let k = 0; k < 8; k++) quad(0, 9.3 + r() * 0.4, 0, k * 0.785 + r() * 0.3, 1.2, 0.55, 0.35);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
  return [g, mergeGeometries(T)];
}
// Every tree gets its own width, green and load of snow from where it stands, the same up close and as a distant billboard
const OWN = 'varying vec2 vOwn; vec2 own( vec2 p ){ return fract( sin( vec2( dot( p, vec2( 12.9898, 78.233 ) ), dot( p, vec2( 39.346, 11.135 ) ) ) ) * 43758.5453 ); }\n';
const tone = `
  { float sn = smoothstep( .16, .5, diffuseColor.g ), less = smoothstep( .35, 1., vOwn.x ) * .8; vec3 gr = diffuseColor.rgb * mix( vec3( .8, 1., 1.02 ), vec3( 1.35, 1.12, .78 ), vOwn.y ); diffuseColor.rgb = mix( gr, mix( diffuseColor.rgb, vec3( .035, .06, .038 ), less ), sn ); }`;
function birch() {
  const r = rng(12), parts = [], up = new THREE.Vector3(0, 1, 0);
  const limb = (p, d, len, rad, depth) => {
    const g = new THREE.CylinderGeometry(rad * 0.55, rad, len, depth ? 3 : 6, 1, true).translate(0, len / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d)).translate(p.x, p.y, p.z);
    parts.push(paint(g, depth > 1 ? 0x8d8583 : depth ? 0xc9c4c0 : 0xffffff));
    if (depth > 2) return;
    const n = depth === 0 ? 9 : 4;
    for (let k = 0; k < n; k++) {
      const t = depth === 0 ? 0.35 + 0.62 * (k / n) : 0.3 + 0.7 * r(), a = k * 2.4 + r(), e = 0.5 + r() * 0.35;
      const nd = d.clone().multiplyScalar(1 - e * 0.35).add(new THREE.Vector3(Math.cos(a) * e, 0.15, Math.sin(a) * e)).normalize();
      limb(p.clone().addScaledVector(d, len * t), nd, len * (depth === 0 ? 0.36 * (1.25 - t * 0.6) : 0.55), rad * 0.42, depth + 1);
    }
  };
  limb(new THREE.Vector3(), new THREE.Vector3(0.03, 1, 0.02).normalize(), 9, 0.15, 0);
  return mergeGeometries(parts);
}
function rock() {
  const N = new Noise(4), g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.45 * N.fbm(x * 1.3 + z, y * 1.3 + 4 - z, 3); p.setXYZ(i, x * k * 1.15, y * k * 0.75, z * k); }
  g.computeVertexNormals(); return g;
}
const backlit = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', sssGLSL('.9, 1., .72', 0.5, 2.2)); };

export class Forest {
  constructor(renderer, scene, world, T, q) {
    this.w = world; this.last = new THREE.Vector2(1e9, 0); this.near = 110; this.far = 800;
    const leaf = patch(new THREE.MeshStandardMaterial({ map: T.bough, alphaTest: 0.42, alphaToCoverage: true, side: THREE.DoubleSide, vertexColors: true, roughness: 0.85 }), (s) => {
      backlit(s);
      s.vertexShader = OWN + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n #ifdef USE_INSTANCING\n vOwn = own( floor( instanceMatrix[3].xz * 8. ) / 8. ); transformed.xz *= .84 + .34 * vOwn.y;\n #endif');
      s.fragmentShader = 'varying vec2 vOwn;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>' + tone + '\n if( ! gl_FrontFacing ) diffuseColor.rgb *= vec3( .3, .36, .32 );')
        .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize( vNormal );'); // keep fluffy outward normals on both sides
    }, 'leaf');
    const bark = patch(new THREE.MeshStandardMaterial({ vertexColors: true, map: T.bark.map, normalMap: T.bark.normalMap, roughness: 1 }), null, 'bark');
    const white = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, color: 0xd8d4d0 }), backlit, 'birch');
    const stone = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, map: T.rock.map, normalMap: T.rock.normalMap, roughnessMap: T.rock.orm, aoMap: T.rock.orm }), (s) => {
      s.vertexShader = 'varying float vUp;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n vUp = ( mat3( instanceMatrix ) * objectNormal ).y / length( instanceMatrix[1].xyz );');
      s.fragmentShader = 'varying float vUp;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .86, .9, .96 ), smoothstep( .35, .62, vUp + ( diffuseColor.g - .2 ) ) );');
    }, 'stone');
    this.near0 = 0; const [sg, st] = spruce(), bg = birch(), rg = rock(), [pg, pt] = pine();
    const inst = (g, m, n, cast = true) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; o.castShadow = cast; o.receiveShadow = true; o.count = 0; o.renderOrder = 3; scene.add(o); return o; };
    this.meshes = [[inst(sg, leaf, 1100), inst(st, bark, 1100)], [inst(bg, white, 420)], [inst(rg, stone, 500)], [inst(pg, leaf, 500), inst(pt, bark, 500)]]; // the last is a second look for type 0
    for (const k of [0, 3]) this.meshes[k][1].instanceMatrix = this.meshes[k][0].instanceMatrix;
    this.caps = [1100, 420, 500, 500]; this.undergrowth(scene, q, leaf, bark, stone);
    // photograph the near trees for the distant billboards
    this.imp = [this.impostor(renderer, scene, [[sg, leaf], [st, bark]], 12000), this.impostor(renderer, scene, [[bg, white]], 2500), null, this.impostor(renderer, scene, [[pg, leaf], [pt, bark]], 5000)];
    const N = new Noise(31); for (const t of world.trees) if (t.type < 3) { t.c = Math.cos(t.rot) * t.s; t.n = Math.sin(t.rot) * t.s; t.look = t.type === 0 && N.fbm(t.x / 170, t.z / 170, 2) + N.n(t.x * 0.37, t.z * 0.37) * 0.35 > 0.12 ? 3 : t.type; } // pines grow in loose groups
  }
  // Small things that only stand near you: young spruces, dry grass and stones. They are worked out from the place itself, so they are always the same. Cars drive over them
  undergrowth(scene, q, leaf, bark, stone) {
    const n = q.lod < 30 ? [330, 420, 90] : q.lod < 50 ? [420, 900, 160] : [800, 1900, 300], [g, t] = spruce(8), I = (g, m, n, cast) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; o.count = 0; o.castShadow = cast; o.receiveShadow = true; o.renderOrder = 4; scene.add(o); return o; }, gm = leaves(picture(PIC.grass(36, 20, 36), 4), 0xffffff, 'grass', 0.4), sg = new THREE.IcosahedronGeometry(1, 1), p = sg.attributes.position, N = new Noise(8); for (let i = 0; i < p.count; i++) { const k = 1 + 0.5 * N.fbm(p.getX(i) * 1.4 + 3, p.getY(i) * 1.4 + p.getZ(i), 3); p.setXYZ(i, p.getX(i) * k * 1.2, p.getY(i) * k * 0.7, p.getZ(i) * k); } sg.computeVertexNormals();
    this.low = [I(g, leaf, n[0], q.lod > 50), I(t, bark, n[0], false), I(tuft(3, 0.34, 0.5), gm, n[1], false), I(sg, stone, n[2], false)]; this.low[1].instanceMatrix = this.low[0].instanceMatrix; this.lowN = n; this.reach = q.lod < 30 ? 62 : q.lod < 50 ? 80 : 110; this.cells = new Map(); this.at = new THREE.Vector2(1e9, 0);
  }
  cell(i, j) {
    const k = i * 8192 + j, had = this.cells.get(k); if (had) return had; const w = this.w, r = rng((i * 73856093) ^ (j * 19349663)), L = []; if (this.cells.size > 3000) this.cells.clear();
    for (let c = 0; c < 26; c++) { const x = (i + r()) * 16, z = (j + r()) * 16, a = r(), b = r(), y = r(); if (Math.abs(x) > HALF - 20 || Math.abs(z) > HALF - 20) continue; const d = w.roadD[Math.round((z + HALF) / 4) * GN + Math.round((x + HALF) / 4)]; if (d < 8.6 || cityDist(x, z) < 7) continue; const h = w.raw(x, z); if (h < 0.8 || h > 190 || w.slope(x, z) > 0.62) continue; const f = w.forestAt(x, z);
      if (c < 12 && a < 0.2 + f * 0.8 && d > 9.6) L.push([0, x, h - 0.08, z, 0.12 + 0.24 * b * b, y * 6.283]); else if (c < 23) { if (a < 0.5) L.push([2, x, h, z, 0.55 + b * 0.75, y * 6.283]); } else if (a < 0.5) L.push([3, x, h - 0.05, z, 0.12 + 0.34 * b * b, y * 6.283]); }
    this.cells.set(k, L); return L;
  }
  small(x, z) {
    if (Math.hypot(x - this.at.x, z - this.at.y) < 6) return; this.at.set(x, z); const R = this.reach, c = [0, 0, 0, 0], ci = Math.floor(x / 16), cj = Math.floor(z / 16), K = Math.ceil(R / 16);
    for (let k = 0; k <= K; k++) for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) { if (Math.max(Math.abs(i), Math.abs(j)) !== k) continue; for (const [t, px, py, pz, s0, a] of this.cell(ci + i, cj + j)) { const d = Math.hypot(px - x, pz - z), n = this.lowN[t === 0 ? 0 : t - 1]; if (d > R || c[t] >= n) continue; const s = s0 * Math.min(1, (R - d) / (R * 0.22)), m = this.low[t].instanceMatrix.array, o = c[t]++ * 16, C = Math.cos(a) * s, S = Math.sin(a) * s; m[o] = C; m[o + 1] = 0; m[o + 2] = -S; m[o + 3] = 0; m[o + 4] = 0; m[o + 5] = s; m[o + 6] = 0; m[o + 7] = 0; m[o + 8] = S; m[o + 9] = 0; m[o + 10] = C; m[o + 11] = 0; m[o + 12] = px; m[o + 13] = py; m[o + 14] = pz; m[o + 15] = 1; } }
    c[1] = c[0]; this.low.forEach((o, k) => { o.count = c[k]; const m = o.instanceMatrix; m.clearUpdateRanges(); m.addUpdateRange(0, c[k] * 16); m.needsUpdate = true; });
  }
  impostor(renderer, scene, parts, max) {
    const W = 7.4, H = 11.2, rt = new THREE.WebGLRenderTarget(384, 576, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 4 });
    const s = new THREE.Scene(), cam = new THREE.OrthographicCamera(-W / 2, W / 2, H, 0, 0.1, 50); cam.position.set(0, 1.2, 20); cam.lookAt(0, 0, 0); cam.top = H + 0.9; cam.bottom = -0.05 + 0.3; cam.updateProjectionMatrix();
    s.add(new THREE.AmbientLight(0xffffff, Math.PI));
    for (const [g, m] of parts) s.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: m.map, alphaTest: m.alphaTest, side: THREE.DoubleSide, vertexColors: m.vertexColors, color: m.color })));
    const cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha();
    renderer.setClearColor(0x3b4a44, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(s, cam); renderer.setRenderTarget(null); renderer.setClearColor(cc, ca);
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0); g.index = q.index; g.attributes.position = q.attributes.position; g.attributes.uv = q.attributes.uv; g.attributes.normal = q.attributes.normal;
    const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('ip', a); g.instanceCount = 0;
    const m = patch(new THREE.MeshStandardMaterial({ map: rt.texture, alphaTest: 0.36, alphaToCoverage: true, roughness: 0.9 }), (sh) => {
      backlit(sh);
      sh.vertexShader = OWN + 'attribute vec4 ip; varying float vH;\n' + sh.vertexShader
        .replace('#include <beginnormal_vertex>', 'vec3 toC = cameraPosition - ip.xyz; toC.y = 0.; toC = normalize( toC ); vec3 rt = vec3( toC.z, 0., - toC.x ); vH = position.y;\n vec3 objectNormal = normalize( rt * position.x * 1.7 + vec3( 0., .55, 0. ) + toC * .6 );')
        .replace('#include <begin_vertex>', `vOwn = own( floor( ip.xz * 8. ) / 8. ); float flip = fract( ip.x * 7.3 ) > .5 ? 1. : -1.; vec3 transformed = ip.xyz + ( rt * position.x * ${W.toFixed(1)} * flip * ( .84 + .34 * vOwn.y ) + vec3( 0., position.y * ${((H + 0.65) * TALL).toFixed(2)} , 0. ) ) * ip.w;`);
      sh.fragmentShader = 'varying float vH; varying vec2 vOwn;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>' + tone).replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= .45 + .55 * vH; reflectedLight.directDiffuse *= .55 + .45 * vH;');
    }, 'imp');
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 42; scene.add(mesh); mesh.userData.max = max; return mesh;
  }
  update(x, z, force) {
    this.small(x, z);
    if (!force && Math.hypot(x - this.last.x, z - this.last.y) < 9) return;
    this.last.set(x, z);
    const w = this.w, B = w.BN, R = this.far, n2 = this.near * this.near, r2 = 260 * 260, f2 = R * R, c = [0, 0, 0, 0], fc = [0, 0, 0, 0];
    const i0 = Math.max(0, Math.floor((x + HALF - R) / 64)), i1 = Math.min(B - 1, Math.floor((x + HALF + R) / 64)), j0 = Math.max(0, Math.floor((z + HALF - R) / 64)), j1 = Math.min(B - 1, Math.floor((z + HALF + R) / 64));
    // walk outward from the centre ring by ring so the closest trees win when a buffer fills up
    const ci = Math.floor((x + HALF) / 64), cj = Math.floor((z + HALF) / 64), rings = Math.ceil(R / 64) + 1;
    for (let k = 0; k <= rings; k++) for (let j = Math.max(j0, cj - k); j <= Math.min(j1, cj + k); j++) for (let i = Math.max(i0, ci - k); i <= Math.min(i1, ci + k); i++) {
      if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== k) continue;
      for (const id of w.buckets[j * B + i]) {
        const t = w.trees[id]; if (t.type > 2 || t.down) continue;
        const dx = t.x - x, dz = t.z - z, d = dx * dx + dz * dz;
        const L = t.look; if ((d < n2 || (L === 2 && d < r2)) && c[L] < this.caps[L]) {
          const m = this.meshes[L][0].instanceMatrix.array, o = c[L]++ * 16;
          m[o] = t.c; m[o + 1] = 0; m[o + 2] = -t.n; m[o + 3] = 0; m[o + 4] = 0; m[o + 5] = t.s * (L === 2 ? 1 : TALL); m[o + 6] = 0; m[o + 7] = 0; m[o + 8] = t.n; m[o + 9] = 0; m[o + 10] = t.c; m[o + 11] = 0; m[o + 12] = t.x; m[o + 13] = t.y; m[o + 14] = t.z; m[o + 15] = 1;
        } else if (t.type < 2 && d < f2 && (d < f2 * 0.3 || t.q < 0.6)) {
          const im = this.imp[L]; if (fc[L] >= im.userData.max) continue;
          const a = im.geometry.attributes.ip.array, o = fc[L]++ * 4; a[o] = t.x; a[o + 1] = t.y; a[o + 2] = t.z; a[o + 3] = t.s * (d > f2 * 0.3 ? 1.12 : 1);
        }
      }
    }
    this.meshes.forEach((ms, k) => ms.forEach((m) => { m.count = c[k]; m.instanceMatrix.needsUpdate = true; }));
    this.imp.forEach((m, k) => { if (!m) return; m.geometry.instanceCount = fc[k]; const a = m.geometry.attributes.ip; a.clearUpdateRanges(); a.addUpdateRange(0, fc[k] * 4); a.needsUpdate = true; });
  }
}

// Log cabins with lit windows along the shores, and reflective snow poles along the roads
export function props(scene, world, T, G) {
  const box = (w, h, d, x, y, z, c) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c).toNonIndexed();
  const roof = (() => { const s = new THREE.Shape([new THREE.Vector2(-3.9, 0), new THREE.Vector2(3.9, 0), new THREE.Vector2(0, 2.9)]); return (d, y, c, k = 1) => { const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2).scale(k, k, 1).translate(0, y, 0); return paint(g, c); }; })();
  const body = mergeGeometries([box(6, 5, 7, 0, 0.5, 0, 0x6e4a30), box(6.3, 2.6, 7.3, 0, -0.8, 0, 0x59595e), roof(7, 3, 0x6e4a30, 0.78), roof(8.2, 3.12, 0xeef3fa), box(0.9, 2.4, 0.9, 1.7, 5.4, -1.8, 0x59595e), box(1.1, 0.25, 1.1, 1.7, 6.7, -1.8, 0xeef3fa), box(1.1, 2.1, 0.1, -1.6, 1.55, 3.53, 0x2e2019), box(6, 0.25, 1.8, 0, 0.45, 4.3, 0x5b4633)]);
  const win = mergeGeometries([box(1.5, 1.1, 0.06, 1.2, 1.9, 3.53, 0xffffff), box(0.06, 1.1, 1.4, 3.03, 1.9, 1.4, 0xffffff), box(0.06, 1.1, 1.4, 3.03, 1.9, -1.4, 0xffffff), box(0.06, 1.1, 1.4, -3.03, 1.9, 0, 0xffffff)]);
  const mb = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), null, 'std'), mw = (G.window = new THREE.MeshBasicMaterial({ color: 0xffb057 }));
  const a = new THREE.InstancedMesh(body, mb, world.cabins.length), b = new THREE.InstancedMesh(win, mw, world.cabins.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
  world.cabins.forEach((c, i) => { m.compose(new THREE.Vector3(c.x, c.y + 0.6, c.z), q.setFromAxisAngle(Y, c.rot), new THREE.Vector3(c.s, c.s, c.s)); a.setMatrixAt(i, m); b.setMatrixAt(i, m); });
  a.castShadow = a.receiveShadow = true; a.frustumCulled = b.frustumCulled = false; scene.add(a, b);
  const pole = mergeGeometries([paint(new THREE.CylinderGeometry(0.045, 0.05, 1.5, 5).translate(0, 0.75, 0), 0xd8421a), paint(new THREE.CylinderGeometry(0.055, 0.055, 0.2, 5).translate(0, 1.25, 0), 0xffffff)]), pts = [];
  for (const r of world.roads) for (let i = 4; i < r.n - 4; i += 9) for (const s of [-1, 1]) {
    let dx = r.a[(i + 1) * 2] - r.a[i * 2], dz = r.a[(i + 1) * 2 + 1] - r.a[i * 2 + 1]; const l = Math.hypot(dx, dz), x = r.a[i * 2] + (dz / l) * 7.4 * s, z = r.a[i * 2 + 1] - (dx / l) * 7.4 * s;
    if (world.roadAt(x, z).d < 7) continue; pts.push([x, r.h[i] - 0.25, z]);
  }
  const p = new THREE.InstancedMesh(pole, mb, pts.length); pts.forEach((c, i) => p.setMatrixAt(i, m.makeTranslation(...c))); p.userData.fixed = true; p.castShadow = false; scene.add(p);
}
