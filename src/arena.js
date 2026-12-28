// The demolition arena: a walled bowl away from the open world, with its own ground, collisions, weapons and rivals.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, lerp, rng, smooth } from './noise.js';
import { patch, std, rippleGLSL } from './shared.js';
import { poolD, poolGLSL, ARENA } from './water.js';
import { Spray } from './particles.js';
import { P, carCar } from './contact.js';
import { KITS, attachKit, gunGeo, missileGeo, mineGeo, crossGeo } from './kits.js';

export const AX = ARENA.x, AZ = ARENA.z, R = 68;
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a)), V3 = THREE.Vector3;
const snowy = (x, z) => Math.sin(x * 0.11 + 1.3) + Math.sin(z * 0.13) + Math.sin((x + z) * 0.07 + 2); // copied in the floor shader

export class ArenaWorld {
  constructor() {
    this.arena = true; this.boxes = []; this.barrels = []; this.ramps = [];
    const add = (x, z, w, d, h, kind) => this.boxes.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, x, z, w, d, h, kind });
    add(-27, 14, 2.5, 12.2, 2.6, 0); add(-21, 24, 12.2, 2.5, 2.6, 0); add(29, 19, 12.2, 2.5, 2.6, 0); add(30, -23, 2.5, 12.2, 2.6, 0); add(-19, -29, 12.2, 2.5, 2.6, 0);
    for (const [x, z] of [[0, 34], [0, -36], [47, 0], [-46, -6]]) add(x, z, x ? 1 : 7, x ? 7 : 1, 1.05, 1);
    for (const [x, z, yaw] of [[-8, 47, Math.PI / 2], [10, -50, -Math.PI / 2], [49, 24, Math.PI], [-50, -24, 0], [-6, 0, -Math.PI / 2]]) this.ramps.push({ x, z, yaw, y: 0, w: 6, L: 11, h: 1.9 });
    for (const [x, z] of [[-31, 21], [-24, 29], [36, 15], [34, -31], [-13, -26], [4, 37], [43, 5], [-42, -12], [-4, -39], [22, -42]]) this.barrels.push({ x: x + AX, z: z + AZ, live: true, t: 0, type: 13 });
    this.rev = 0; this.solid = [{ type: 12, x: AX, z: AZ, R }, ...this.boxes.map((b) => ({ type: 8, x: b.x + AX, z: b.z + AZ, y: 0, hl: b.d / 2, hw: b.w / 2, tall: b.h })), ...this.barrels, ...this.ramps.map((q) => ({ ...q, type: 14, x: q.x + AX, z: q.z + AZ, s: Math.sin(q.yaw), c: Math.cos(q.yaw) }))];
  }
  near(x, z, q, out) { let n = 0; for (const t of this.solid) if (t.type === 12 || (Math.abs(x - t.x) < q + 7 && Math.abs(z - t.z) < q + 7)) out[n++] = t; return n; }
  raw() { return 0; }
  ground(x, z, o) {
    x -= AX; z -= AZ; let h = 0, s = snowy(x, z) > 1.55 ? 1 : 0; const p = poolD(x + AX, z + AZ); if (p > 0) { h = -0.27 * smooth(0, 3, p); if (p > 0.7) s = 3; }
    for (const q of this.ramps) { const dx = x - q.x, dz = z - q.z; if (dx * dx + dz * dz > 60) continue; const S = Math.sin(q.yaw), c = Math.cos(q.yaw), f = dx * S + dz * c, l = dx * c - dz * S; if (Math.abs(l) < q.w / 2 && Math.abs(f) < q.L / 2) { h = Math.max(h, ((f + q.L / 2) / q.L) * q.h); s = 0; } }
    o.h = h; o.surf = s; o.rd = 99; return o;
  }
  inBuilding(x, z, pad) { x -= AX; z -= AZ; if (Math.hypot(x, z) > R - pad) return true; for (const b of this.boxes) if (!b.kind && x > b.x0 - pad && x < b.x1 + pad && z > b.z0 - pad && z < b.z1 + pad) return true; return false; }
  blocked(x, z, pad) { x -= AX; z -= AZ; if (Math.hypot(x, z) > R - pad - 0.5) return true; for (const b of this.boxes) if (x > b.x0 - pad && x < b.x1 + pad && z > b.z0 - pad && z < b.z1 + pad) return true; for (const b of this.barrels) if (b.live && Math.hypot(b.x - AX - x, b.z - AZ - z) < pad + 0.4) return true; return false; }
  hit(x, z, rad, cb) {
    const X = x - AX, Z = z - AZ, D = Math.hypot(X, Z); if (D > R - rad) cb({ type: 8, y: 0, s: 1 }, -X / D, -Z / D, 1, 1 + D - R + rad);
    for (const b of this.boxes) { const px = clamp(X, b.x0, b.x1), pz = clamp(Z, b.z0, b.z1), dx = X - px, dz = Z - pz, d = Math.hypot(dx, dz); if (d < 1e-4) { const e = [X - b.x0, b.x1 - X, Z - b.z0, b.z1 - Z], k = e.indexOf(Math.min(...e)); cb({ type: 8, y: b.h - 6, s: 1 }, [-1, 1, 0, 0][k], [0, 0, -1, 1][k], 1, 1 + rad + e[k]); } else if (d < rad) cb({ type: 8, y: b.h - 6, s: 1 }, dx, dz, d, rad); }
    for (const b of this.barrels) if (b.live) { const dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz); if (d < rad + 0.42) b.bang = true; }
  }
  // distance along a ray to the first wall or container
  ray(x, z, dx, dz, max) {
    x -= AX; z -= AZ; const b = x * dx + z * dz, c = x * x + z * z - R * R; let t = Math.min(max, -b + Math.sqrt(Math.max(0, b * b - c)));
    for (const q of this.boxes) { if (q.kind) continue; const a = [(q.x0 - x) / (dx || 1e-9), (q.x1 - x) / (dx || 1e-9)], e = [(q.z0 - z) / (dz || 1e-9), (q.z1 - z) / (dz || 1e-9)], n = Math.max(Math.min(...a), Math.min(...e)), f = Math.min(Math.max(...a), Math.max(...e)); if (n < f && n > 0 && n < t) t = n; }
    return t;
  }
}

// ---- scenery -------------------------------------------------------------------------------------
const col = (g, c) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const box = (w, h, d, x, y, z, c) => col(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c);
export function buildArena(scene, aw, T) {
  const G = new THREE.Group(), r = rng(15), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new V3(0, 1, 0), C = new THREE.Color(); G.position.set(AX, 0, AZ); scene.add(G); const add = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; G.add(o); return o; }, vc = std({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide });
  const inst = (g, m, list, cast = true) => { const o = new THREE.InstancedMesh(g, m, list.length); list.forEach((e, i) => { o.setMatrixAt(i, m4.compose(new V3(e[0], e[1], e[2]), q.setFromAxisAngle(Y, e[3] || 0), new V3(1, 1, 1).multiplyScalar(e[4] || 1))); if (e[5] !== undefined) o.setColorAt(i, C.set(e[5])); }); o.castShadow = cast; o.receiveShadow = true; o.computeBoundingSphere(); G.add(o); return o; };
  // floor: scanned asphalt with snow, oil, painted lines and a wet film that mirrors the arena
  const A = T.asphalt || T.road, fm = patch(new THREE.MeshStandardMaterial({ color: 0xffffff }), (s) => {
    s.uniforms.tA = { value: A.map }; s.uniforms.tP = { value: A.pack }; s.uniforms.tS = { value: T.snow.pack };
    s.vertexShader = 'uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;');
    s.fragmentShader = `uniform sampler2D tA, tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR, gW, gO; vec3 gN;\n${rippleGLSL}\n${poolGLSL}\n` + s.fragmentShader
      .replace('#include <map_fragment>', `
        vec2 p = vW.xz - vec2( ${AX.toFixed(1)}, ${AZ.toFixed(1)} ); float D = length( p ), dist = length( cameraPosition - vW );
        vec4 a = texture2D( tP, p * .22 ), n1 = texture2D( tS, p * .013 ), n2 = texture2D( tS, p.yx * .06 );
        vec3 base = texture2D( tA, p * .22 ).rgb * 1.5 * ( .72 + .5 * n1.x );
        float sn = smoothstep( 1.3, 1.75, sin( p.x * .11 + 1.3 ) + sin( p.y * .13 ) + sin( ( p.x + p.y ) * .07 + 2. ) + ( n2.x - .5 ) * 1.6 + ( n1.y - .5 ) );
        float ring = smoothstep( .22, .16, abs( D - 13. ) ) + smoothstep( .4, .32, abs( D - 57. ) ) * step( .5, fract( atan( p.y, p.x ) * 12.7324 ) ), haz = step( 64.5, D ) * step( .5, fract( ( atan( p.y, p.x ) * 57.3 + D * .8 ) * .25 ) );
        base = mix( base, vec3( .62, .6, .55 ), clamp( ring, 0., 1. ) * ( .5 + .4 * n2.y ) ); base = mix( base, mix( vec3( .05 ), vec3( .75, .48, .04 ), haz ), step( 64.5, D ) * .8 );
        float wet = smoothstep( .5, .62, n1.x * .6 + n2.y * .4 ) * ( 1. - sn ); base *= 1. - wet * .45;
        gR = mix( mix( a.z, .07, wet * .9 ), .85, sn ); gO = mix( a.w, 1., wet * .5 ); vec2 nn = ( a.xy - .5 ) * mix( 1.1, .1, wet ) * ( 1. - sn ) + ( n2.xy - .5 ) * sn; nn *= smoothstep( 90., 10., dist ); gN = normalize( vec3( nn.x * uNrm, 1., nn.y * uNrm ) );
        base = mix( base, vec3( .82, .87, .93 ), sn ); gW = wet;
        float pd = poolD( vW.xz ), w = smoothstep( 0., .3, pd ); if( pd > -1. ){ vec2 g = ripple( vW.xz, dist ); base = mix( mix( base, base * .45, smoothstep( -1., 0., pd ) ), vec3( .008, .026, .032 ) + vec3( .5 ) * smoothstep( .35, 1.1, length( g ) ), w ); gR = mix( gR, .03, w ); gW = mix( gW, 1., w ); gN = normalize( mix( gN, vec3( - g.x, 1., - g.y ), w ) ); }
        diffuseColor.rgb = base;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = max( gR, .08 );').replace('#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );')
      .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse *= gO; if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. ); vec3 rc = textureLod( tRefl, vR.xy / vR.w + gN.xz * .1, gR * 5. ).rgb; reflectedLight.indirectSpecular = rc * min( fr * 1.3 + .04, 1. ) * mix( .22, 1., gW ); }`);
  }, 'arenafloor');
  const floor = add(new THREE.PlaneGeometry(R * 2 + 90, R * 2 + 90).rotateX(-Math.PI / 2), fm, false);
  // wall with a printed banner, tyre stacks, catch fence
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#1b2027'; g.fillRect(0, 0, 2048, 128); g.font = '700 84px Bahnschrift, Arial Narrow, sans-serif'; g.textBaseline = 'middle';
  ['FROSTLINE DEMOLITION', 'VARG TYRES', 'KESTREL', 'HALDEN STEEL'].forEach((t, i) => { const x = [0, 960, 1430, 1430][i]; if (i === 3) return; g.fillStyle = ['#ff5a1f', '#e9f0f5', '#1c4fa8'][i]; g.fillRect(x, 0, [960, 470, 618][i], 128); g.fillStyle = i === 1 ? '#10151b' : '#fff'; g.fillText(t, x + 34, 68); }); g.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 500; i++) g.fillRect(r() * 2048, 128 - r() * r() * 90, 1 + r() * 22, 1 + r() * 3);
  const bt = new THREE.CanvasTexture(cv); bt.colorSpace = THREE.SRGBColorSpace; bt.wrapS = THREE.RepeatWrapping; bt.repeat.set(-12, 1); bt.anisotropy = 8;
  add(new THREE.CylinderGeometry(R + 0.35, R + 0.35, 2.7, 96, 1, true).translate(0, 1.35, 0), std({ map: bt, roughness: 0.6, side: THREE.DoubleSide })); add(col(new THREE.TorusGeometry(R + 0.35, 0.16, 6, 96).rotateX(Math.PI / 2).translate(0, 2.75, 0), 0x868d94), vc);
  const ty = [], tyre = col(new THREE.TorusGeometry(0.36, 0.16, 7, 14).rotateX(Math.PI / 2), 0xffffff); for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283; if (i % 4 === 3) continue; for (let k = -1; k <= 1; k++) for (let h = 0; h < 3; h++) ty.push([Math.cos(a + k * 0.0135) * (R + 0.05), 0.16 + h * 0.3, Math.sin(a + k * 0.0135) * (R + 0.05), 0, 1, h === 1 ? 0xb8351a : 0x15171a]); } inst(tyre, vc, ty);
  const posts = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * 6.283; posts.push([Math.cos(a) * (R + 0.6), 0, Math.sin(a) * (R + 0.6), -a]); } inst(mergeGeometries([box(0.1, 5.6, 0.1, 0, 2.8, 0, 0x59616a), box(0.06, 0.05, 8.98, 0, 3.6, 0, 0x7b838b), box(0.06, 0.05, 8.98, 0, 4.5, 0, 0x7b838b), box(0.06, 0.05, 8.98, 0, 5.5, 0, 0x7b838b)]), vc, posts);
  // stands and a crowd that bounces on the graphics card
  const seg = 28, stand = []; for (let k = 0; k < 9; k++) stand.push(box(1.45, 0.5 + k * 0.85, ((R + 3 + k * 1.4) * 6.283) / seg * 0.97, k * 1.4, (0.5 + k * 0.85) / 2 + 1.2, 0, k % 2 ? 0x4b525a : 0x3c434b)); stand.push(box(0.4, 6, 14, 13.4, 7.6, 0, 0x2a3037), box(11, 0.25, 16.5, 7.6, 14.6, 0, 0xdfe6ed)); for (const z of [-6, 6]) stand.push(box(0.35, 13, 0.35, 13.2, 8, z, 0x59616a));
  const sl = [], crowd = []; for (let i = 0; i < seg; i++) { const a = ((i + 0.5) / seg) * 6.283; sl.push([Math.cos(a) * (R + 3), 0, Math.sin(a) * (R + 3), -a]); for (let k = 0; k < 9; k++) for (let j = 0; j < 11; j++) if (r() < 0.62) { const b = a + ((j + 0.5) / 11 - 0.5) * (6.283 / seg) * 0.93, d = R + 3 + k * 1.4; crowd.push([Math.cos(b) * d, 1.7 + k * 0.85, Math.sin(b) * d, -b - Math.PI / 2, 0.9 + r() * 0.25, [0xc8371d, 0x2a5796, 0xe9edf0, 0x24282d, 0xd79a24, 0x2b6a4d, 0x7a5a9a][Math.floor(r() * 7)]]); } } inst(mergeGeometries(stand), vc, sl);
  const cm = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), (s) => { s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n { float k = fract( sin( dot( instanceMatrix[ 3 ].xz, vec2( 12.99, 78.2 ) ) ) * 437.5 ); transformed.y += step( .45, k ) * abs( sin( uTime * ( 3. + k * 3. ) + k * 40. ) ) * .3; }'); }, 'crowd');
  inst(mergeGeometries([box(0.44, 0.75, 0.26, 0, 0.4, 0, 0xffffff), box(0.23, 0.25, 0.23, 0, 0.92, 0, 0xc99a7c)]), cm, crowd, false);
  // floodlights
  const fl = [], tower = [box(0.7, 27, 0.7, 0, 13.5, 0, 0x4d555d), box(0.4, 3.2, 6.4, -0.3, 27, 0, 0x23282d)]; for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + 0.5; fl.push([Math.cos(a) * (R + 18), 0, Math.sin(a) * (R + 18), -a]); } inst(mergeGeometries(tower), vc, fl); const bulbs = []; for (let y = 0; y < 3; y++) for (let k = 0; k < 6; k++) bulbs.push(new THREE.BoxGeometry(0.08, 0.7, 0.8).translate(-0.56, 26 + y, -2.5 + k)); const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 9.6, 11) }); inst(mergeGeometries(bulbs), lamp, fl, false);
  // containers, barriers, ramps, barrels
  const cg = (() => { const P = [box(12, 2.5, 2.3, 0, 1.3, 0, 0xffffff)]; for (let i = 0; i < 40; i++) for (const s of [-1, 1]) P.push(box(0.15, 2.2, 0.08, -5.85 + i * 0.3, 1.3, s * 1.18, 0xe6e6e6)); for (const x of [-6, 6]) for (const z of [-1.15, 1.15]) P.push(box(0.2, 2.6, 0.2, x, 1.3, z, 0xb8b8b8)); P.push(box(12.1, 0.06, 2.4, 0, 2.6, 0, 0xf4f4f4)); return mergeGeometries(P); })();
  inst(cg, vc, aw.boxes.filter((b) => !b.kind).map((b, i) => [b.x, 0, b.z, b.w > b.d ? 0 : Math.PI / 2, 1, [0xa8371e, 0x2f5f86, 0x3f6b4a, 0xb98a2a, 0x6d747b][i % 5]]));
  const js = new THREE.Shape([[-0.5, 0], [0.5, 0], [0.42, 0.2], [0.16, 0.42], [0.11, 1.05], [-0.11, 1.05], [-0.16, 0.42], [-0.42, 0.2]].map((p) => new THREE.Vector2(...p))); inst(col(new THREE.ExtrudeGeometry(js, { depth: 7, bevelEnabled: false }).translate(0, 0, -3.5), 0xa9aeb3), vc, aw.boxes.filter((b) => b.kind).map((b) => [b.x, 0, b.z, b.w > b.d ? Math.PI / 2 : 0]));
  const rs = new THREE.Shape([new THREE.Vector2(-5.5, 0), new THREE.Vector2(5.5, 0), new THREE.Vector2(5.5, 1.9)]), rg = [col(new THREE.ExtrudeGeometry(rs, { depth: 6, bevelEnabled: false }).translate(0, 0, -3).rotateY(-Math.PI / 2), 0x4c5259)], sl2 = Math.atan(1.9 / 11); for (let i = 0; i < 5; i++) { const f = -4.4 + i * 2.2, b = new THREE.BoxGeometry(5.8, 0.03, 0.7).rotateX(-sl2).translate(0, ((f + 5.5) / 11) * 1.9 + 0.015, f); rg.push(col(b, 0xe2a21c)); } inst(mergeGeometries(rg), vc, aw.ramps.map((p) => [p.x, 0, p.z, p.yaw]));
  const bg = mergeGeometries([col(new THREE.CylinderGeometry(0.36, 0.36, 1.05, 18).translate(0, 0.53, 0), 0xc0301a), ...[0.06, 0.36, 0.7, 1.0].map((y) => col(new THREE.TorusGeometry(0.365, 0.022, 5, 20).rotateX(Math.PI / 2).translate(0, y, 0), 0x5a1a10)), col(new THREE.CylinderGeometry(0.37, 0.37, 0.18, 18, 1, true).translate(0, 0.53, 0), 0xe8c22a)]);
  const barrels = inst(bg, vc, aw.barrels.map((b) => [b.x - AX, 0, b.z - AZ])); barrels.frustumCulled = false; G.visible = false;
  return { G, floor, barrels, vc, crowd: crowd.length };
}

// ---- the fight -----------------------------------------------------------------------------------
export const WEAPONS = { gun: { name: 'Minigun', ammo: 140, color: 0xffc21a }, rocket: { name: 'Rockets', ammo: 6, color: 0xff4a1c }, mine: { name: 'Mines', ammo: 4, color: 0xb05cff }, fix: { name: 'Repair', color: 0x37e08a } };
const NAMES = ['Anvil', 'Magpie', 'Grit', 'Tundra', 'Rook', 'Cinder', 'Sleet'], TIME = 180;
export class Demolition {
  constructor(x) { // x: shared services from main.js
    this.x = x; this.w = new ArenaWorld(); this.view = buildArena(x.scene, this.w, x.T); const G = this.view.G, T = x.T, tint = (c) => ({ value: new THREE.Color(...c) });
    this.smoke = new Spray(G, T.puff, 300); this.smoke.m.uniforms.col = tint([0.045, 0.045, 0.05]); this.smoke.g = -1.6; this.fire = new Spray(G, T.puff, 420); this.fire.m.uniforms.col = tint([7, 2.3, 0.45]); this.fire.m.blending = THREE.AdditiveBlending; this.fire.g = -1; this.sparks = new Spray(G, T.puff, 260); this.sparks.m.uniforms.col = tint([12, 6.5, 2]); this.sparks.m.blending = THREE.AdditiveBlending; this.sparks.g = 9; G.updateMatrixWorld(); for (const s of [this.smoke, this.fire, this.sparks]) { x.scene.add(s.o); s.o.visible = false; }
    const im = (g, m, n) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; o.count = 0; o.visible = false; x.scene.add(o); return o; }, vc = this.view.vc;
    this.tr = im(new THREE.BoxGeometry(0.05, 0.05, 1).translate(0, 0, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 5.5, 1.4) }), 48); this.mi = im(missileGeo(), vc, 24); this.mn = im(mineGeo(), vc, 32); this.sc = im(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: T.blob, blending: THREE.MultiplyBlending, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -5 }), 40); this.sc.renderOrder = 53;
    this.extra = [this.smoke.o, this.fire.o, this.sparks.o, this.tr, this.mi, this.mn, this.sc];
    // pickups: a glowing ring to drive through with the item turning above it
    const icon = { gun: gunGeo().center().scale(1.9, 1.9, 1.9), rocket: missileGeo().center().scale(2.3, 2.3, 2.3), mine: mineGeo().scale(1.5, 1.5, 1.5), fix: crossGeo().scale(1.2, 1.2, 1.2) }, order = ['gun', 'rocket', 'mine', 'fix'];
    const halo = (c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c) }, t: x.U.uTime }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }', fragmentShader: 'varying vec2 u; uniform vec3 c; uniform float t; void main(){ float k = pow( 1. - u.y, 1.8 ) * ( .7 + .3 * sin( u.x * 50.26 + t * 5. ) ); gl_FragColor = vec4( c * 2.4 * k, k ); }' });
    this.picks = []; for (let i = 0; i < 12; i++) { const k = order[i % 4 === 3 ? 3 : i % 4], a = (i / 12) * 6.283 + 0.13, d = i % 2 ? 53 : 33, P = [Math.cos(a) * d, Math.sin(a) * d], W = WEAPONS[k], g = new THREE.Group(), c = new THREE.Color(W.color); while (this.w.blocked(P[0] + AX, P[1] + AZ, 2.6) || this.w.ramps.some((q) => Math.hypot(q.x - P[0], q.z - P[1]) < 8)) { const e = Math.atan2(P[1], P[0]) + 0.07; const l = Math.hypot(...P); P[0] = Math.cos(e) * l; P[1] = Math.sin(e) * l; }
      g.add(new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.09, 10, 56).rotateX(Math.PI / 2).translate(0, 0.12, 0), new THREE.MeshBasicMaterial({ color: c.clone().multiplyScalar(4) })), new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 1.7, 48, 1, true).translate(0, 0.9, 0), halo(W.color))); const ic = new THREE.Mesh(icon[k], std({ vertexColors: true, roughness: 0.35, metalness: 0.3, emissive: c, emissiveIntensity: 0.55 })); ic.castShadow = true; ic.position.y = 1.3; g.add(ic); g.position.set(P[0] + AX, 0, P[1] + AZ); g.visible = false; x.scene.add(g); this.picks.push({ k, g, ic, x: P[0] + AX, z: P[1] + AZ, t: 0 }); }
    this.f = []; this.on = false; this.M = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(0, 0, 0, 'YXZ'); this.p = new V3(); this.s = new V3(); this.scars = 0; this.hudT = 0;
  }
  show(v) { this.on = v; this.view.G.visible = v; for (const o of this.extra) o.visible = v; for (const p of this.picks) p.g.visible = v; }
  spawn(i) { const a = (i / 8) * 6.283 + 0.35; return [AX + Math.cos(a) * 60, AZ + Math.sin(a) * 60, -a - Math.PI / 2]; }
  start(player, car, kit) {
    const x = this.x; this.show(true); this.left = TIME; this.shots = []; this.rockets = []; this.mines = []; this.over = false; this.feed = []; this.firing = false; this.count = 3.2; for (const b of this.w.barrels) { b.live = true; b.bang = false; } this.barrelMx(); for (const p of this.picks) p.t = 0; this.sc.count = 0; this.scars = 0;
    const mk = (v, c, k, name, ai) => ({ v, car: c, kit: KITS[k], hp: KITS[k].hp, ammo: { gun: 0, rocket: 0, mine: 0 }, cur: null, cool: 0, dead: 0, kills: 0, name, ai, ctl: { throttle: 0, brake: 0, steer: 0, hand: false }, safe: 2, aim: 0, by: null, paint: c.M.paint.color.getHex(), acc: 0, think: 0, stuck: 0, tgt: null, bite: 0 });
    this.me = mk(player, car, kit, 'You', false); this.f = [this.me]; player.setSpec(this.spec(car.spec, KITS[kit])); player.reset(...this.spawn(0)); const ks = Object.keys(KITS);
    for (let i = 0; i < 7; i++) { const c = x.CARS[(i + 1) % x.CARS.length], k = ks[i % 3], m = x.makeCar(c, x.COLORS[(i * 3 + 1) % 8]); attachKit(m, k); x.scene.add(m.root); const v = new x.Vehicle(this.spec(c, KITS[k]), this.w); v.reset(...this.spawn(i + 1)); this.f.push(mk(v, m, k, NAMES[i], true)); }
  }
  spec(c, k) { return { ...c, power: k.acc, mass: c.mass + k.mass, awd: Math.max(c.awd, 0.35), grip: c.grip * 1.05 }; }
  stop() { for (const f of this.f) if (f.ai) f.car.dispose(); this.f = []; this.show(false); }
  scale(h) { for (const s of [this.smoke, this.fire, this.sparks]) s.m.uniforms.h.value = h; }
  // ---- damage
  hurt(f, a, by) {
    if (f.dead || f.safe > 0 || this.over || a <= 0) return; f.hp -= a * (1 - f.kit.armor) * (f.ai ? 1 : 0.62); if (by && by !== f) f.by = by; if (!f.ai) this.flash = 1;
    if (f.hp <= 0) { f.hp = 0; f.dead = 4; const k = by && by !== f ? by : f.by; if (k) k.kills++; this.say(k ? `${k.name} wrecked ${f.name === 'You' ? 'you' : f.name}` : `${f.name} wrecked`); this.boom(f.v.x, 0.7, f.v.z, null, 0.6); f.v.vy = 6.5; f.v.y += 0.15; f.v.r += (Math.random() - 0.5) * 5; f.car.M.paint.color.setHex(0x0b0b0c); for (const m of ['head', 'tail']) f.car.M[m].emissiveIntensity = 0; if (k === this.me) { this.x.flash('Wrecked', 1); this.x.sound.beep(990, 0.25); } else if (f === this.me) this.x.flash('You are wrecked', 2.5); }
  }
  say(t) { this.feed.unshift([t, 5]); this.feed.length = Math.min(4, this.feed.length); }
  boom(x, y, z, by, power = 1) {
    const S = this.x, d0 = Math.hypot(x - this.me.v.x, z - this.me.v.z), rnd = () => Math.random() - 0.5; S.sound.boom && S.sound.boom(clamp(1.2 - d0 / 90)); S.shake(clamp(1 - d0 / 32) * power);
    for (let i = 0; i < 22; i++) this.fire.emit(x + rnd() * 1.5, y + rnd(), z + rnd() * 1.5, rnd() * 13, Math.random() * 7, rnd() * 13, 1.1 + Math.random() * 1.3, 0.9, 0.35 + Math.random() * 0.4); for (let i = 0; i < 16; i++) this.smoke.emit(x + rnd() * 2, y + Math.random(), z + rnd() * 2, rnd() * 6, 1.5 + Math.random() * 3, rnd() * 6, 1.6 + Math.random() * 1.6, 0.6, 1.4 + Math.random() * 1.4); for (let i = 0; i < 26; i++) this.sparks.emit(x, y, z, rnd() * 26, 3 + Math.random() * 11, rnd() * 26, 0.09, 1, 0.5 + Math.random() * 0.7);
    const n = this.scars++ % 40; this.sc.count = Math.min(40, this.scars); const w = 4.5 * power + 1.5; this.sc.setMatrixAt(n, this.M.compose(this.p.set(x, 0.04, z), this.q.setFromEuler(this.e.set(0, Math.random() * 6, 0)), this.s.set(w, 1, w))); this.sc.instanceMatrix.needsUpdate = true;
    for (const f of this.f) { const dx = f.v.x - x, dz = f.v.z - z, d = Math.hypot(dx, dz), rad = 8 * power; if (d > rad || f.dead) continue; const k = 1 - d / rad, nx = d > 0.1 ? dx / d : 1, nz = d > 0.1 ? dz / d : 0; f.v.vx += nx * k * 11 * power; f.v.vz += nz * k * 11 * power; f.v.vy += k * 4.5 * power; f.v.r += (Math.random() - 0.5) * 3 * k; S.crumple(f.car, f.v.yaw, -nx * 1.1, -nz * 1.6, nx, nz, 15 * k, 0); this.hurt(f, 66 * k * power, by); }
    for (const b of this.w.barrels) if (b.live && Math.hypot(b.x - x, b.z - z) < 6 * power) { b.bang = true; b.by = by; }
  }
  barrelMx() { this.w.barrels.forEach((b, i) => this.view.barrels.setMatrixAt(i, this.M.makeScale(1, 1, 1).setPosition(b.x - AX, b.live ? 0 : -5, b.z - AZ))); this.view.barrels.instanceMatrix.needsUpdate = true; }
  // ---- weapons. Turrets lead onto the nearest target in front of the car.
  lock(f, cone, range) { let best = null, bs = 1e9; for (const o of this.f) { if (o === f || o.dead) continue; const dx = o.v.x - f.v.x, dz = o.v.z - f.v.z, d = Math.hypot(dx, dz), a = Math.abs(wrapA(Math.atan2(dx, dz) - f.v.yaw)); if (d > range || a > cone + 1.2 / d || this.w.ray(f.v.x, f.v.z, dx / d, dz / d, d) < d - 0.5) continue; const s = d * (0.4 + a); if (s < bs) { bs = s; best = o; } } return best; }
  shoot(f) {
    if (f.dead || !f.cur || f.cool > 0 || this.count > 0) return; const v = f.v, t = f.lock, S = this.x, near = clamp(1 - Math.hypot(v.x - this.me.v.x, v.z - this.me.v.z) / 80), yaw = v.yaw + f.aim, sx = Math.sin(yaw), sz = Math.cos(yaw), hy = v.y + f.car.spec.H + 0.3;
    if (f.cur === 'gun') {
      f.cool = 0.075; const a = yaw + (Math.random() - 0.5) * (f.ai ? 0.1 : 0.035), dx = Math.sin(a), dz = Math.cos(a); let d = this.w.ray(v.x, v.z, dx, dz, 85), hit = null; for (const o of this.f) { if (o === f || o.dead) continue; const ex = o.v.x - v.x, ez = o.v.z - v.z, l = ex * dx + ez * dz; if (l > 0 && l < d && Math.abs(ex * dz - ez * dx) < 1.25) { d = l; hit = o; } } for (const b of this.w.barrels) { const ex = b.x - v.x, ez = b.z - v.z, l = ex * dx + ez * dz; if (b.live && l > 0 && l < d && Math.abs(ex * dz - ez * dx) < 0.5) { d = l; hit = null; b.hp = (b.hp ?? 5) - 1; if (b.hp <= 0) { b.bang = true; b.by = f; } } }
      const X = v.x + dx * d, Z = v.z + dz * d, y = hit ? hit.v.y + 0.6 : 0.8; if (this.shots.length < 48) this.shots.push([v.x + sx * 1.3, hy, v.z + sz * 1.3, X, y, Z, 0.055]); for (let i = 0; i < 3; i++) this.sparks.emit(X - dx, y, Z - dz, -dx * 5 + (Math.random() - 0.5) * 7, 2 + Math.random() * 3, -dz * 5 + (Math.random() - 0.5) * 7, 0.06, 1, 0.3); this.fire.emit(v.x + sx * 1.35, hy, v.z + sz * 1.35, v.vx + sx * 4, 0, v.vz + sz * 4, 0.28, 0.9, 0.06); if (hit) { this.hurt(hit, 2.3, f); if (Math.random() < 0.22) S.crumple(hit.car, hit.v.yaw, -dx * 0.95, -dz * 1.4, dx, dz, 3.2, 0); } S.sound.shot && S.sound.shot(near);
    } else if (f.cur === 'rocket') { f.cool = 0.7; this.rockets.push({ x: v.x + sx * 1.6, y: hy, z: v.z + sz * 1.6, yaw, t: 3, by: f, tgt: t }); S.sound.whoosh && S.sound.whoosh(near); for (let i = 0; i < 6; i++) this.smoke.emit(v.x - sx, hy, v.z - sz, -sx * 5, 0.5, -sz * 5, 0.6, 0.35, 0.8); }
    else { f.cool = 0.6; this.mines.push({ x: v.x - Math.sin(v.yaw) * 3.2, z: v.z - Math.cos(v.yaw) * 3.2, t: 0.7, by: f, life: 45 }); if (this.mines.length > 32) this.mines.shift(); }
    if (--f.ammo[f.cur] <= 0) { f.ammo[f.cur] = 0; f.cur = ['rocket', 'gun', 'mine'].find((k) => f.ammo[k] > 0) || null; }
  }
  swap(f = this.me) { const k = ['gun', 'rocket', 'mine'], i = k.indexOf(f.cur); for (let n = 1; n < 4; n++) if (f.ammo[k[(i + n) % 3]] > 0) { f.cur = k[(i + n) % 3]; return; } }
  // ---- rivals: fetch a weapon, hunt, back off to repair, steer around obstacles
  think(f, dt) {
    const v = f.v, c = f.ctl; f.think -= dt; if (f.dead || this.count > 0) { c.throttle = 0; c.brake = 0; c.hand = true; return; } c.hand = false;
    if (f.think <= 0 || !f.goal || (f.goal.v && f.goal.v.dead) || (f.goal.k && f.goal.t > 0)) { f.think = 2.5 + Math.random() * 2.5; const pk = (fn) => this.picks.filter((p) => p.t <= 0 && fn(p.k)).sort((a, b) => Math.hypot(a.x - v.x, a.z - v.z) - Math.hypot(b.x - v.x, b.z - v.z))[0]; f.goal = (f.hp < f.kit.hp * 0.35 && pk((k) => k === 'fix')) || (!f.cur && pk((k) => k !== 'fix')) || this.f.filter((o) => o !== f && !o.dead).sort((a, b) => Math.hypot(a.v.x - v.x, a.v.z - v.z) * (0.6 + Math.random()) - Math.hypot(b.v.x - v.x, b.v.z - v.z) * (0.6 + Math.random()))[0]; }
    const g = f.goal; if (!g) return; const G = g.v || g, lead = g.v ? 0.3 : 0, tx = G.x + (G.vx || 0) * lead, tz = G.z + (G.vz || 0) * lead, d = Math.hypot(tx - v.x, tz - v.z); let want = Math.atan2(tx - v.x, tz - v.z), off = 0;
    for (const o of [0, 0.3, -0.3, 0.65, -0.65, 1.1, -1.1, 1.7, -1.7]) { off = o; let ok = true; for (const l of [3.5, 6.5, 5 + v.speed * 0.75]) if (l < d + 2 && this.w.blocked(v.x + Math.sin(want + o) * l, v.z + Math.cos(want + o) * l, 1.7)) { ok = false; break; } if (ok) break; }
    const a = wrapA(want + off - v.yaw), sp = clamp(24 - Math.abs(a) * 13, 7, 24); f.stuck = v.speed < 1.3 ? f.stuck + dt : Math.max(0, f.stuck - dt * 2); if (f.stuck > 0.9) f.rev = 1.1; f.rev = Math.max(0, (f.rev || 0) - dt); if (f.rev) f.stuck = 0;
    c.throttle = f.rev ? 0 : v.speed < sp ? 1 : 0; c.brake = f.rev ? 1 : v.speed > sp + 5 ? 0.8 : 0; c.steer = clamp(a * 2.4, -1, 1) * (f.rev ? -1 : 1);
    if (f.cur === 'mine') { if (this.f.some((o) => o !== f && !o.dead && Math.hypot(o.v.x - v.x, o.v.z - v.z) < 11 && Math.abs(wrapA(Math.atan2(o.v.x - v.x, o.v.z - v.z) - v.yaw)) > 2.2)) this.shoot(f); } else if (f.lock && Math.random() < (f.cur === 'gun' ? 0.75 : dt * 1.6)) this.shoot(f);
  }
  // the blow itself is worked out in contact.js; here it costs health: more for the slower, the lighter and the one not hitting nose first
  collide(A, B, dt) {
    const a = A.v, b = B.v, ax = a.vx, az = a.vz, bx = b.vx, bz = b.vz, j = carCar(a, b, dt); if (j < 2) return; const nx = P.nx, nz = P.nz, va = -(ax * nx + az * nz), vb = bx * nx + bz * nz, nose = (v, k) => (k * (nx * Math.sin(v.yaw) + nz * Math.cos(v.yaw)) < -0.64 ? 1 : 0.5);
    const D = (j - 1.5) * 1.7, sh = clamp(0.5 + (va - vb) / (2 * j + 0.1)), w = 2 / (a.im + b.im); this.hurt(B, D * A.kit.ram * w * b.im * (0.35 + sh * nose(a, 1)), A); this.hurt(A, D * B.kit.ram * w * a.im * (0.35 + (1 - sh) * nose(b, -1)), B);
    for (let i = 0; i < Math.min(12, j); i++) this.sparks.emit(P.x, 0.6, P.z, (Math.random() - 0.5) * 10, 2 + Math.random() * 4, (Math.random() - 0.5) * 10, 0.07, 1, 0.45); this.x.sound.thump(clamp(j / 14) * clamp(1 - Math.hypot(a.x - this.me.v.x, a.z - this.me.v.z) / 60));
  }
  update(dt, fire, clock) {
    const S = this.x, F = this.f, me = this.me; if (this.count > 0) { const a = Math.ceil(this.count); this.count -= dt; const b = Math.ceil(this.count); if (a !== b) { S.flash(b > 0 ? String(b) : 'Fight!', 0.9); S.sound.beep(b > 0 ? 440 : 880, 0.2); } } else if (!this.over) this.left -= dt; this.firing = fire;
    for (const f of F) {
      const v = f.v; f.cool -= dt; f.safe -= dt; f.lock = f.dead ? null : this.lock(f, f.cur === 'rocket' ? 0.5 : 0.42, 75); const t = f.lock, want = t ? clamp(wrapA(Math.atan2(t.v.x + t.v.vx * 0.05 - v.x, t.v.z + t.v.vz * 0.05 - v.z) - v.yaw), -0.6, 0.6) : 0; f.aim += clamp(want - f.aim, -5 * dt, 5 * dt);
      if (f.dead) { f.dead -= dt; if (Math.random() < dt * 26) this.smoke.emit(v.x, v.y + 0.9, v.z, (Math.random() - 0.5) * 1.5, 2.4, (Math.random() - 0.5) * 1.5, 1.1, 0.5, 1.8); if (Math.random() < dt * 30) this.fire.emit(v.x + (Math.random() - 0.5) * 1.3, v.y + 0.7, v.z + (Math.random() - 0.5) * 2, 0, 1.6, 0, 0.7, 0.7, 0.5);
        if (f.dead <= 0) { f.dead = 0; f.hp = f.kit.hp; f.by = null; f.ammo = { gun: 0, rocket: 0, mine: 0 }; f.cur = null; f.safe = 2; f.goal = null; f.car.repair(); f.car.M.paint.color.setHex(f.paint); let b = 0, bd = -1; for (let i = 0; i < 8; i++) { const p = this.spawn(i), d = Math.min(...F.filter((o) => o !== f).map((o) => Math.hypot(o.v.x - p[0], o.v.z - p[1]))); if (d > bd) { bd = d; b = i; } } v.reset(...this.spawn(b)); v.hits.length = 0; if (!f.ai) S.snap(); } }
      else { if (f.hp < f.kit.hp * 0.4 && Math.random() < dt * 14) this.smoke.emit(v.x + Math.sin(v.yaw) * 1.3, v.y + 0.9, v.z + Math.cos(v.yaw) * 1.3, v.vx * 0.3, 1.6, v.vz * 0.3, 0.6, 0.4, 1.2);
        for (const p of this.picks) if (p.t <= 0 && Math.hypot(p.x - v.x, p.z - v.z) < 2.7) { if (p.k === 'fix' && f.hp >= f.kit.hp) continue; p.t = 11; f.goal = null; if (p.k === 'fix') { f.hp = Math.min(f.kit.hp, f.hp + 60); if (f.hp > f.kit.hp * 0.9) f.car.repair(); } else { f.ammo[p.k] = Math.min(WEAPONS[p.k].ammo * 2, f.ammo[p.k] + WEAPONS[p.k].ammo); f.cur = p.k; } if (!f.ai) { S.flash(WEAPONS[p.k].name, 0.9); S.sound.beep(740, 0.12); } } }
      if (f.ai) { this.think(f, dt); f.acc = Math.min(f.acc + dt, 0.1); while (f.acc >= 1 / 120) { f.acc -= 1 / 120; v.step(1 / 120, f.ctl); } }
      for (const h of v.hits) { if (h[5] && h[4] > 6) this.hurt(f, (h[4] - 6) * 1.4, null); if (f.ai) S.crumple(f.car, v.yaw, ...h); } if (f.ai) { v.hits.length = 0; v.bump = v.landed = 0; }
    }
    for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) this.collide(F[i], F[j], dt);
    if (fire && !this.over) this.shoot(me);
    let ch = false; for (const b of this.w.barrels) { if (b.bang && b.live) { b.live = b.bang = false; b.t = 18; b.hp = 5; ch = true; this.boom(b.x, 0.6, b.z, b.by || null, 0.85); b.by = null; } else if (!b.live && (b.t -= dt) <= 0 && F.every((f) => Math.hypot(f.v.x - b.x, f.v.z - b.z) > 6)) { b.live = true; b.bang = false; ch = true; } } if (ch) this.barrelMx();
    for (const m of this.rockets) { m.t -= dt; if (m.tgt && !m.tgt.dead) m.yaw += clamp(wrapA(Math.atan2(m.tgt.v.x - m.x, m.tgt.v.z - m.z) - m.yaw), -2 * dt, 2 * dt); m.y = lerp(m.y, 0.8, Math.min(1, dt * 3)); const dx = Math.sin(m.yaw), dz = Math.cos(m.yaw), n = 3; for (let i = 0; i < n && m.t > 0; i++) { m.x += (dx * 52 * dt) / n; m.z += (dz * 52 * dt) / n; if (this.w.inBuilding(m.x, m.z, 0.2)) { m.t = -1; this.boom(m.x - dx * 0.8, m.y, m.z - dz * 0.8, m.by, 0.9); } else for (const f of F) if (f !== m.by && !f.dead && Math.hypot(f.v.x - m.x, f.v.z - m.z) < 1.7) { m.t = -1; this.boom(m.x, m.y, m.z, m.by); break; } } if (m.t > 0) { this.smoke.emit(m.x - dx * 0.6, m.y, m.z - dz * 0.6, 0, 0.3, 0, 0.32, 0.4, 0.9); this.fire.emit(m.x - dx * 0.5, m.y, m.z - dz * 0.5, -dx * 6, 0, -dz * 6, 0.3, 0.9, 0.1); } } this.rockets = this.rockets.filter((m) => m.t > 0);
    for (const m of this.mines) { m.t -= dt; m.life -= dt; if (m.t < 0 && F.some((f) => !f.dead && Math.hypot(f.v.x - m.x, f.v.z - m.z) < 2.3)) { m.life = -1; this.boom(m.x, 0.3, m.z, m.by, 0.9); } } this.mines = this.mines.filter((m) => m.life > 0);
    for (const p of this.picks) { p.t -= dt; const v = p.t <= 0; p.g.visible = v; if (v) { p.ic.rotation.y = clock * 1.8; p.ic.position.y = 1.3 + Math.sin(clock * 2.2 + p.x) * 0.14; } }
    for (const f of this.feed) f[1] -= dt; this.feed = this.feed.filter((f) => f[1] > 0); this.flash = Math.max(0, (this.flash || 0) - dt * 3);
    if (this.left <= 0 && !this.over) { this.over = true; const r = this.rank(), n = r.indexOf(me) + 1; S.done(n, me.kills, r); }
  }
  rank() { return [...this.f].sort((a, b) => b.kills - a.kills || b.hp - a.hp); }
  draw(dt) {
    for (const f of this.f) { if (f.ai) this.x.poseV(f.car, f.v); const c = f.car; c.gun.visible = f.cur === 'gun' && !f.dead; c.pod.visible = f.cur === 'rocket' && !f.dead; c.turret.rotation.y = f.aim; if (f.ai && !f.dead) { c.M.tail.emissiveIntensity = f.ctl.brake ? 5 : 0.8; c.M.head.emissiveIntensity = 4; } }
    let n = 0; this.shots = this.shots.filter((s) => (s[6] -= dt) > -dt); for (const s of this.shots) { const dx = s[3] - s[0], dy = s[4] - s[1], dz = s[5] - s[2], l = Math.hypot(dx, dy, dz); this.tr.setMatrixAt(n++, this.M.compose(this.p.set(s[0], s[1], s[2]), this.q.setFromEuler(this.e.set(-Math.asin(dy / l), Math.atan2(dx, dz), 0)), this.s.set(1, 1, l))); } this.tr.count = n; this.tr.instanceMatrix.needsUpdate = true;
    n = 0; for (const m of this.rockets.slice(0, 24)) this.mi.setMatrixAt(n++, this.M.compose(this.p.set(m.x, m.y, m.z), this.q.setFromEuler(this.e.set(0, m.yaw, m.t * 9)), this.s.set(1.2, 1.2, 1.2))); this.mi.count = n; this.mi.instanceMatrix.needsUpdate = true; n = 0; for (const m of this.mines) this.mn.setMatrixAt(n++, this.M.makeTranslation(m.x, 0, m.z)); this.mn.count = n; this.mn.instanceMatrix.needsUpdate = true;
    this.smoke.update(dt); this.fire.update(dt); this.sparks.update(dt);
  }
  // ---- HUD
  hud(dt, cam, $) {
    const me = this.me, L = $('#marks'); if (!L.children.length) for (let i = 0; i < 7; i++) L.insertAdjacentHTML('beforeend', '<div class="mk"><b></b><i><u></u></i></div>');
    this.f.slice(1).forEach((f, i) => { const e = L.children[i], p = this.p.set(f.v.x, f.v.y + 2.1, f.v.z), d = p.distanceTo(cam.position); p.project(cam); const on = !f.dead && p.z < 1 && Math.abs(p.x) < 1.1 && d < 90; e.style.display = on ? '' : 'none'; if (!on) return; e.style.transform = `translate(${((p.x + 1) / 2) * innerWidth}px,${((1 - p.y) / 2) * innerHeight}px) translate(-50%,-100%)`; e.classList.toggle('lock', me.lock === f && !!me.cur); e.lastChild.firstChild.style.transform = `scaleX(${f.hp / f.kit.hp})`; if (e.firstChild.textContent !== f.name) e.firstChild.textContent = f.name; });
    $('#hurt').style.opacity = this.flash * 0.7; if ((this.hudT += dt) < 0.08) return; this.hudT = 0; const W = me.cur && WEAPONS[me.cur];
    $('#hp').style.transform = `scaleX(${me.hp / me.kit.hp})`; $('#hp').classList.toggle('low', me.hp < me.kit.hp * 0.35); $('#wname').textContent = me.dead ? `Back in ${Math.ceil(me.dead)}` : W ? W.name : 'No weapon'; $('#wammo').textContent = W && !me.dead ? me.ammo[me.cur] : ''; $('#fire').disabled = !W || !!me.dead; $('#whint').textContent = W ? (['gun', 'rocket', 'mine'].filter((k) => me.ammo[k] > 0).length > 1 ? 'Q switches weapon' : 'E or left click to fire') : 'Drive into a glowing circle';
    $('#feed').innerHTML = this.feed.map((f) => `<p>${f[0]}</p>`).join(''); $('#board').innerHTML = this.rank().slice(0, 5).map((f) => `<li${f === me ? ' class="me"' : ''}><span>${f.name}</span><b>${f.kills}</b></li>`).join('');
  }
  map(g, n) {
    const v = this.me.v, k = n / 95; g.save(); g.clearRect(0, 0, n, n); g.beginPath(); g.arc(n / 2, n / 2, n / 2 - 1, 0, 7); g.fillStyle = '#20262d'; g.fill(); g.clip(); g.translate(n / 2, n * 0.62); g.rotate(v.yaw + Math.PI); g.scale(k, k); g.translate(-v.x + AX, -v.z + AZ); g.fillStyle = '#59626d'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.fillStyle = '#1d5b72'; g.beginPath(); g.arc(ARENA.px, ARENA.pz, ARENA.r * 0.86, 0, 7); g.fill(); g.fillStyle = '#c9b8a4'; for (const b of this.w.boxes) g.fillRect(b.x0, b.z0, b.w, b.d);
    const dot = (x, z, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x - AX, z - AZ, r, 0, 7); g.fill(); }; for (const p of this.picks) if (p.t <= 0) dot(p.x, p.z, 1.9, '#' + WEAPONS[p.k].color.toString(16).padStart(6, '0')); for (const f of this.f) if (f !== this.me && !f.dead) { dot(f.v.x, f.v.z, 2.7, '#111'); dot(f.v.x, f.v.z, 2, '#fff'); } g.restore();
  }
}
