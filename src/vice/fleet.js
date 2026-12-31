// Traffic, parked cars and police cars. Each model is one shape with its wheels and lamps in it, so a street full of cars costs a handful of draw calls.
// Near the camera the full Frostline body is shown, further off a light one; the light one also throws the shadow of both.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CARS } from '../cars.js';
import { buildCar } from '../carbody.js';
import { lampArt } from '../carart.js';
import { patch } from '../shared.js';
import { KINDS } from './traffic.js';

const SLOT = { paint: 0, glass: 1, trim: 2, head: 3, tail: 4, chrome: 5, accent: 2, carbon: 2 }, WHEEL = 6, RED = 7, BLUE = 8, TAXI = 9, NEAR = 14, FAR = 64;
export const PAINTS = [0xe9e4da, 0x23272e, 0x8f9499, 0xa8332e, 0x2f5f9a, 0xd0a14e, 0x4f8a7e, 0xd98a9c, 0x4a3a62, 0xbfc5cb].map((h) => new THREE.Color(h)), TAXICOL = new THREE.Color(0xf0b41e), WHITE = new THREE.Color(0xeef1f4);
function tagged(g, slot, wc) { // position, normal, uv, tag, wheel centre: the same for every piece, so they can be joined
  g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, o = new THREE.BufferGeometry(); o.setAttribute('position', g.attributes.position); o.setAttribute('normal', g.attributes.normal); o.setAttribute('uv', g.attributes.uv && g.attributes.uv.itemSize === 2 ? g.attributes.uv : new THREE.BufferAttribute(new Float32Array(n * 2), 2)); const t = new Float32Array(n * 4); for (let i = 0; i < n; i++) { t[i * 4] = slot; if (wc) t.set(wc, i * 4 + 1); } o.setAttribute('tag', new THREE.BufferAttribute(t, 4)); return o;
}
function wheels(c, seg) { const P = []; for (const z of [c.wb / 2 + c.off, -c.wb / 2 + c.off]) for (const s of [1, -1]) { const x = s * (c.W / 2 - c.tw / 2 - 0.02), wc = [x, c.R, z]; P.push(tagged(new THREE.CylinderGeometry(c.R, c.R, c.tw, seg, 1).rotateZ(Math.PI / 2).translate(x, c.R, z), WHEEL, wc)); } return P; }
function extras(c) { const z = (c.cabin[1] + c.cabin[2]) / 2, y = c.H; return [tagged(new THREE.BoxGeometry(0.5, 0.11, 0.24).translate(0.28, y + 0.06, z), RED), tagged(new THREE.BoxGeometry(0.5, 0.11, 0.24).translate(-0.28, y + 0.06, z), BLUE), tagged(new THREE.BoxGeometry(0.62, 0.2, 0.2).translate(0, y + 0.1, z), TAXI)]; }
function full(c) { const b = buildCar(c, 0), P = []; for (const k in SLOT) if (b[k]) P.push(tagged(b[k], SLOT[k])); return mergeGeometries([...P, ...wheels(c, 20), ...extras(c)]); }
function light(c) { // hull from the same bonnet line, cabin from the same roof
  const hl = c.L / 2, hw = c.W / 2, D = c.deck, deck = (z) => { for (let i = 0; i < D.length - 1; i++) if (z <= D[i][0] && z >= D[i + 1][0]) { const t = (D[i][0] - z) / (D[i][0] - D[i + 1][0]); return D[i][1] + (D[i + 1][1] - D[i][1]) * t; } return z > 0 ? D[0][1] : D[D.length - 1][1]; }, P = []; const mesh = (V, F, slot) => { const p = []; for (const f of F) for (const i of f.length === 4 ? [f[0], f[1], f[2], f[0], f[2], f[3]] : f) p.push(...V[i]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); P.push(tagged(g, slot)); };
  const Z = [hl, hl - 0.18, hl * 0.62, hl * 0.3, 0, -hl * 0.35, -hl * 0.7, -hl + 0.15, -hl], V = [], F = []; Z.forEach((z, i) => { const e = i === 0 || i === Z.length - 1 ? 0.86 : i === 1 || i === Z.length - 2 ? 0.96 : 1, y = deck(z); for (const [a, b] of [[0.88, 0.2], [1, 0.5 * y + 0.1], [0.96, y - 0.1], [0.8, y]]) V.push([a * e * hw, b, z]); for (const [a, b] of [[0.8, y], [0.96, y - 0.1], [1, 0.5 * y + 0.1], [0.88, 0.2]]) V.push([-a * e * hw, b, z]); });
  for (let i = 0; i < Z.length - 1; i++) for (let k = 0; k < 7; k++) F.push([i * 8 + k, i * 8 + k + 1, (i + 1) * 8 + k + 1, (i + 1) * 8 + k].reverse()); const cap = (o, r) => { const f = [[0, 1, 6, 7], [1, 2, 5, 6], [2, 3, 4, 5]].map((q) => q.map((i) => o + i)); return r ? f.map((q) => q.reverse()) : f; }; F.push(...cap(0, false), ...cap((Z.length - 1) * 8, true)); mesh(V, F, 0);
  const [a, b, d, e] = c.cabin, ya = deck(a) - 0.03, ye = deck(e) - 0.03, w0 = hw * 0.84, w1 = hw * (c.tuck || 0.7) * 0.92, C = [[w0, ya, a], [-w0, ya, a], [w1, c.H, b], [-w1, c.H, b], [w1, c.H, d], [-w1, c.H, d], [w0, ye, e], [-w0, ye, e]]; mesh(C, [[2, 4, 5, 3]], 0); mesh(C, [[0, 2, 3, 1], [4, 6, 7, 5], [0, 6, 4, 2], [1, 3, 5, 7]], 1);
  for (const s of [1, -1]) { P.push(tagged(new THREE.BoxGeometry(0.46, 0.11, 0.04).translate(s * hw * 0.62, D[0][1] - 0.02, hl - 0.02), 3), tagged(new THREE.BoxGeometry(0.46, 0.11, 0.04).translate(s * hw * 0.62, D[D.length - 1][1] - 0.12, -hl + 0.02), 4)); } P.push(tagged(new THREE.BoxGeometry(c.W * 0.7, 0.2, 0.04).translate(0, 0.38, hl), 2), tagged(new THREE.BoxGeometry(c.W * 0.96, 0.1, c.L * 0.96).translate(0, 0.21, 0), 2)); return mergeGeometries([...P, ...wheels(c, 10), ...extras(c)]);
}
const VERT = `attribute vec4 tag, iA, iB; vec3 gN;
  vec3 place( vec3 p, vec3 n ){ gN = n; if( tag.x > 6.5 && ( tag.x < 8.5 ? iB.x < 1.5 : abs( iB.x - 1. ) > .5 ) ) return vec3( 0., .5, 0. );
    if( tag.x > 5.5 && tag.x < 6.5 ){ vec3 c = tag.yzw; float a = iA.x, s = sin( a ), k = cos( a ); p -= c; p = vec3( p.x, p.y * k - p.z * s, p.y * s + p.z * k ); gN = vec3( gN.x, gN.y * k - gN.z * s, gN.y * s + gN.z * k ); if( c.z > 0. ){ s = sin( iA.y ); k = cos( iA.y ); p = vec3( p.x * k + p.z * s, p.y, p.z * k - p.x * s ); gN = vec3( gN.x * k + gN.z * s, gN.y, gN.z * k - gN.x * s ); } p += c; } return p; }`;
export class Fleet {
  constructor(scene, blob) {
    this.sets = KINDS.map((k) => { const c = CARS.find((q) => q.id === k.id); return { c, near: this.mesh(scene, full(c), NEAR, true), far: this.mesh(scene, light(c), FAR, false) }; });
    this.blob = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blob, blending: THREE.MultiplyBlending, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }), 110); this.blob.frustumCulled = false; this.blob.renderOrder = 54; this.blob.count = 0; scene.add(this.blob); this.reach = 36;
  }
  mesh(scene, g, max, near) {
    const A = (k) => new THREE.InstancedBufferAttribute(new Float32Array(max * k), k).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', A(4)); g.setAttribute('iB', A(4)); const art = lampArt();
    const m = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.3 }), (s) => {
      s.uniforms.tLamp = { value: art.map }; s.uniforms.tGlow = { value: art.glow }; s.vertexShader = VERT + 'varying vec3 vR, vRN; varying vec2 vQ; flat varying vec4 vT, vA, vB; flat varying vec3 vWc;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 q0 = place( position, normal ), objectNormal = gN;').replace('#include <begin_vertex>', 'vec3 transformed = q0; if( iB.w > .5 ) transformed = vec3( 0., -90., 0. ); vR = position; vRN = normal; vQ = uv; vT = tag; vA = iA; vB = iB; vWc = tag.yzw;');
      s.fragmentShader = 'uniform sampler2D tLamp, tGlow; varying vec3 vR, vRN; varying vec2 vQ; flat varying vec4 vT, vA, vB; flat varying vec3 vWc; float gR, gM; vec3 gE;\n' + s.fragmentShader.replace('#include <color_fragment>', `vec3 pc = vec3( 1. );
        #if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
          pc = vColor;
        #endif
        float k = vT.x; vec3 c = pc; gR = .24; gM = .25; gE = vec3( 0. ); vec2 px = fwidth( vR.zy ) + 1e-4;
        if( k < .5 ){ float side = step( .55, abs( vRN.x ) ); if( vB.x > 1.5 ){ float b = smoothstep( -px.x, px.x, 1.02 - abs( vR.z + .25 ) ); c = mix( vec3( .016, .02, .03 ), vec3( .78, .8, .82 ), b ); c = mix( c, vec3( .02, .1, .42 ), side * b * smoothstep( -px.y, px.y, .035 - abs( vR.y - .66 ) ) ); } else if( vB.x > .5 ){ float q = step( .5, fract( vR.z * 4. ) ), r = step( .5, fract( ( vR.y - .6 ) * 8. ) ); c = mix( c, vec3( q == r ? .02 : .75 ), side * step( abs( vR.y - .6625 ), .0625 ) * step( abs( vR.z + .2 ), 1.25 ) * smoothstep( .3, .1, px.x ) ); } c *= mix( .55, 1., smoothstep( .2, .5, vR.y ) ); if( vB.z > .5 ){ c = mix( c, vec3( .03 ), .35 ); gR = .5; } }
        else if( k < 1.5 ){ c = vec3( .012, .014, .017 ); gR = .05; gM = 0.; } else if( k < 2.5 ){ c = vec3( .012 ); gR = .55; gM = 0.; }
        else if( k < 4.5 ){ vec3 l = ${near ? 'texture2D( tLamp, vQ ).rgb' : 'vec3( k < 3.5 ? .7 : .25 )'}; float w = ${near ? 'texture2D( tGlow, vQ ).r' : '.7'}; bool hd = k < 3.5; c = hd ? l : l * vec3( .8, .1, .08 ); gR = .1; gM = 0.; float on = 1. - vB.z; gE = hd ? vec3( .89, .93, 1. ) * w * ( 1.2 + 7. * vA.w ) * on : vec3( 1., .08, .04 ) * w * ( .35 + 1.1 * vA.w + 5. * vA.z ) * on; if( ! hd ) c *= .8; }
        else if( k < 5.5 ){ c = vec3( .55, .57, .6 ); gR = .2; gM = .9; }
        else if( k < 6.5 ){ vec2 q = vR.zy - vWc.zy; float r = length( q ) / vWc.y, a = atan( q.y, q.x ), f = step( .5, abs( vRN.x ) ), sp = smoothstep( .1, .0, abs( fract( a / 1.2566 ) - .5 ) - .16 ); c = vec3( .009 ); gR = .85; gM = 0.; if( f > .5 && r < .72 ){ float m = max( sp, max( step( .64, r ), step( r, .2 ) ) ); c = mix( vec3( .012 ), vec3( .42, .44, .46 ), m ); gR = .35; gM = .6 * m; } }
        else if( k < 8.5 ){ bool red = k < 7.5; float fl = step( 0., sin( vB.y * 15. ) ); fl = red ? fl : 1. - fl; c = red ? vec3( .3, .01, .01 ) : vec3( .01, .03, .35 ); gE = ( red ? vec3( 9., .3, .2 ) : vec3( .3, .8, 11. ) ) * fl * step( .001, vB.y ); }
        else { c = vec3( .9, .7, .2 ); gE = vec3( 1.3, .9, .3 ) * ( .3 + vA.w ); if( abs( vR.x ) < .24 && fract( vR.x * 8.3 + .5 ) < .6 && abs( vR.y - floor( vR.y * 10. ) * .1 - .05 ) < .03 ) c *= .2; }
        diffuseColor.rgb = c;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gM;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += gE;'); }, near ? 'fleetN' : 'fleetF');
    m.side = THREE.DoubleSide; const o = new THREE.InstancedMesh(g, m, max); o.setColorAt(0, WHITE); o.instanceColor.setUsage(THREE.DynamicDrawUsage); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.count = 0; o.frustumCulled = false; o.castShadow = !near; o.receiveShadow = true; o.renderOrder = -1;
    if (!near) { o.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); o.customDepthMaterial.onBeforeCompile = (s) => { s.vertexShader = VERT + '\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = place( position, vec3( 0., 1., 0. ) );'); }; } scene.add(o); return o;
  }
  begin(cam) { this.eye = cam.position; cam.getWorldDirection(fwd); for (const s of this.sets) s.near.count = s.far.count = 0; this.blob.count = 0; }
  // q: k (which model) x y z yaw pitch roll spin steer brake lamp paint type (1 taxi, 2 police) flash wreck
  add(q) {
    const s = this.sets[q.k], dx = q.x - this.eye.x, dz = q.z - this.eye.z, d = Math.hypot(dx, dz); if (d > 190) return; const seen = d < 12 || dx * fwd.x + dz * fwd.z > -4; eul.set(q.pitch || 0, q.yaw, q.roll || 0, 'YXZ'); quat.setFromEuler(eul); mat.compose(pos.set(q.x, q.y, q.z), quat, one); const near = seen && d < this.reach && s.near.count < NEAR; if (near) this.put(s.near, q, 0); this.put(s.far, q, near ? 1 : 0);
    if (d < 90 && seen && this.blob.count < 110) { const c = s.c; mat.compose(pos.set(q.x, q.y + 0.03, q.z), quat, scl.set(c.W * 1.25, 1, c.L * 1.12)); this.blob.setMatrixAt(this.blob.count++, mat); }
  }
  put(o, q, hidden) { const i = o.count; if (i >= o.instanceMatrix.count) return; o.count++; o.setMatrixAt(i, mat); const t = q.type || 0; o.setColorAt(i, t === 2 ? WHITE : t === 1 ? TAXICOL : PAINTS[(q.paint || 0) % PAINTS.length]); o.geometry.attributes.iA.setXYZW(i, (q.spin || 0) % 6.28319, q.steer || 0, q.brake ? 1 : 0, q.lamp || 0); o.geometry.attributes.iB.setXYZW(i, t, q.flash || 0, q.wreck ? 1 : 0, hidden); }
  end() { for (const s of this.sets) for (const o of [s.near, s.far]) { o.visible = o.count > 0; if (!o.count) continue; o.instanceMatrix.needsUpdate = o.instanceColor.needsUpdate = o.geometry.attributes.iA.needsUpdate = o.geometry.attributes.iB.needsUpdate = true; } this.blob.instanceMatrix.needsUpdate = true; this.blob.visible = this.blob.count > 0; }
  get small() { return [...this.sets.map((s) => s.near), ...this.sets.map((s) => s.far), this.blob]; }
  dispose() { for (const o of this.small) { o.removeFromParent(); if (o.geometry) o.geometry.dispose(); o.material.dispose(); if (o.customDepthMaterial) o.customDepthMaterial.dispose(); o.dispose(); } this.blob.material.map = null; }
}
const eul = new THREE.Euler(), quat = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), mat = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1), fwd = new THREE.Vector3();
