// The showroom garage: one bay per car, LED hexagons overhead, a polished floor that mirrors everything.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { patch, std } from './shared.js';
import { TIMES } from './sky.js';
import { rng } from './noise.js';

export const GX = -3000, GZ = -3000, BAY = 5.4;
const col = (g, c) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const box = (w, h, d, x, y, z, c) => col(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c), cyl = (r, h, x, y, z, c, s = 16) => col(new THREE.CylinderGeometry(r, r, h, s).translate(x, y, z), c);

// flat ground with four walls; the car never drives here
export class GarageWorld {
  constructor(n) { this.garage = true; this.W = (n * BAY) / 2 + 1.5; }
  raw() { return 0; } ground(x, z, o) { o.h = 0; o.surf = 0; o.rd = 99; return o; } hit() {} near() { return 0; }
  inBuilding(x, z, pad) { return Math.abs(x - GX) > this.W - pad || z - GZ < -5.4 + pad || z - GZ > 9.4 - pad; }
}
export class Garage {
  constructor(R, scene, T, order, make) {
    this.order = order; this.make = make; this.scene = scene; const n = order.length, w = (this.w = new GarageWorld(n)), W = w.W, G = (this.G = new THREE.Group()), r = rng(4); G.position.set(GX, 0, GZ); G.visible = false; scene.add(G); this.cars = {};
    const add = (g, m, s = false) => { const o = new THREE.Mesh(g, m); o.castShadow = s; o.receiveShadow = true; G.add(o); return o; }, vc = std({ vertexColors: true, roughness: 0.55, metalness: 0.15, side: THREE.DoubleSide }), P = [], L = [], led = (w, h, d, x, y, z, ry = 0) => L.push(new THREE.BoxGeometry(w, h, d).rotateY(ry).translate(x, y, z).toNonIndexed());
    // shell: ribbed back wall, side walls, ceiling with ducts
    P.push(box(W * 2, 4.6, 0.2, 0, 2.3, -5.6, 0x6d7680), box(W * 2, 4.6, 0.2, 0, 2.3, 9.6, 0x59616a), box(0.2, 4.6, 15.4, -W, 2.3, 2, 0x636c75), box(0.2, 4.6, 15.4, W, 2.3, 2, 0x636c75), box(W * 2, 0.2, 15.4, 0, 4.7, 2, 0x3a4048), box(W * 2, 0.5, 0.06, 0, 0.25, -5.47, 0x23282d));
    for (const z of [-3.6, 7.2]) P.push(col(new THREE.CylinderGeometry(0.22, 0.22, W * 2, 14).rotateZ(Math.PI / 2).translate(0, 4.35, z), 0x78828b));
    for (let i = 0; i < n; i++) {
      const x = this.bayX(i) - GX; // each bay: roller door, cabinet, shelf of tyres, strip light, hexagon rig
      for (let k = 0; k < 13; k++) P.push(box(3.3, 0.2, 0.05, x, 0.6 + k * 0.23, -5.44 + (k % 2) * 0.012, 0x8c959e)); P.push(box(0.12, 3.3, 0.12, x - 1.72, 1.9, -5.4, 0x171b1f), box(0.12, 3.3, 0.12, x + 1.72, 1.9, -5.4, 0x171b1f));
      const X = x + BAY / 2; P.push(box(0.36, 4.6, 0.36, X, 2.3, -5.2, 0x7b858f), box(0.4, 0.9, 0.4, X, 0.45, -5.2, 0xc9501f));
      const c = [0x9c2a16, 0x274a72, 0x2a2f35][i % 3]; P.push(box(1.0, 0.95, 0.5, x - 2.3 + 0.1, 0.55, -5.0, c), box(1.04, 0.05, 0.54, x - 2.2, 1.05, -5.0, 0x9aa1a8)); for (let k = 0; k < 4; k++) P.push(box(0.8, 0.02, 0.03, x - 2.2, 0.28 + k * 0.2, -4.73, 0xc6ccd2));
      for (let k = 0; k < 4; k++) P.push(col(new THREE.TorusGeometry(0.25, 0.1, 8, 18).rotateX(Math.PI / 2).translate(x + 2.05, 0.12 + k * 0.2, -4.95), 0x101214)); if (r() < 0.6) P.push(cyl(0.29, 0.88, x + 1.45, 0.44, -5.05, [0x2f6a4c, 0xb03a1c][i % 2]));
      led(3.2, 0.05, 0.05, x, 3.62, -5.36); for (const [ox, oz] of [[0, 0], [-1.35, 0], [1.35, 0], [0, 2.6], [-1.35, 2.6], [1.35, 2.6], [-0.675, 1.3], [0.675, 1.3]]) for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.2832; led(0.8, 0.05, 0.06, x + ox + Math.cos(a) * 0.72, 4.42, oz + Math.sin(a) * 0.72, -a + Math.PI / 2); }
    }
    add(mergeGeometries(P), vc); this.led = new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 7.4, 8.2) }); const lm = add(mergeGeometries(L), this.led); lm.receiveShadow = false;
    // printed sign over the doors
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 96; const g = cv.getContext('2d'); g.fillStyle = '#101317'; g.fillRect(0, 0, 1024, 96); g.fillStyle = '#ff5a1f'; g.fillRect(0, 84, 1024, 12); g.fillStyle = '#f0f4f7'; g.font = '700 66px Bahnschrift, Arial Narrow, sans-serif'; g.textBaseline = 'middle'; g.fillText('FROSTLINE  GARAGE', 26, 44); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(Math.round(W / 3.4), 1); const s = add(new THREE.PlaneGeometry(W * 2, 0.62).translate(0, 4.1, -5.46), new THREE.MeshBasicMaterial({ map: t, color: 0xb0b0b0 })); s.receiveShadow = false;
    // sealed concrete: planar reflection, bay lines, tyre scuffs
    const A = T.asphalt || T.road, fm = patch(new THREE.MeshStandardMaterial({ color: 0xffffff }), (s) => {
      s.uniforms.tP = { value: A.pack }; s.uniforms.tS = { value: T.snow.pack };
      s.vertexShader = 'uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;');
      s.fragmentShader = 'uniform sampler2D tP, tS, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gR; vec3 gN;\n' + s.fragmentShader
        .replace('#include <map_fragment>', `vec2 p = vW.xz - vec2( ${GX}., ${GZ}. ); vec4 a = texture2D( tP, p * .4 ), n = texture2D( tS, p * .045 ), m = texture2D( tS, p.yx * .21 );
          vec3 b = vec3( .115, .12, .128 ) * ( .72 + .6 * n.x ) * ( .9 + .25 * m.y ); float bx = abs( fract( p.x / ${BAY} + ${n % 2 ? '0.' : '.5'} ) - .5 ) * ${BAY}, ln = smoothstep( .05, .035, bx ) * step( p.y, 2.9 ) * step( -3., p.y );
          b = mix( b, vec3( .62, .3, .08 ), ln * ( .6 + .3 * m.y ) ); vec2 jt = abs( fract( p / 2.7 ) - .5 ) * 2.7; b *= 1. - .35 * smoothstep( .012, .004, min( jt.x, jt.y ) );
          gR = mix( .1, .3, n.y * m.x ); gN = normalize( vec3( ( n.xy - .5 ) * .03 + ( a.xy - .5 ) * .03, 1. ).xzy ); diffuseColor.rgb = b;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gR;').replace('#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );')
        .replace('#include <aomap_fragment>', 'if( uRefl > .5 ){ vec3 V = normalize( cameraPosition - vW ); float fr = .05 + .95 * pow( 1. - saturate( dot( V, gN ) ), 5. ); reflectedLight.indirectSpecular = textureLod( tRefl, vR.xy / vR.w + gN.xz * .12, gR * 7. ).rgb * min( fr + .1, 1. ); }');
    }, 'garagefloor');
    this.floor = add(new THREE.PlaneGeometry(W * 2, 15.4).rotateX(-Math.PI / 2).translate(0, 0, 2), fm);
    // image-based light baked from the lamps themselves
    const es = new THREE.Scene(), em = new THREE.MeshBasicMaterial({ color: 0x15181c, side: THREE.BackSide }); es.add(new THREE.Mesh(new THREE.BoxGeometry(26, 4.6, 15).translate(0, 1.4, 2), em)); const eg = []; for (let x = -10.8; x <= 10.8; x += 1.35) for (const z of [0, 2.6]) eg.push(new THREE.BoxGeometry(0.95, 0.05, 0.5).translate(x, 3.5, z)); es.add(new THREE.Mesh(mergeGeometries(eg), new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 7.4, 8.2) })), new THREE.Mesh(new THREE.BoxGeometry(24, 0.5, 0.05).translate(0, 2.4, 9), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.1, 2) }))); const pm = new THREE.PMREMGenerator(R); this.env = pm.fromScene(es, 0.02).texture;
    this.look = { ...TIMES.noon, sun: [1, 0.97, 0.92], sunI: 1.6, exp: 0.95, vol: 0, night: 0, grade: { lift: [0, 0.002, 0.006], gamma: [1, 1, 1], gain: [1.02, 1, 1], sat: 1.1, con: 1.08 } }; this.dir = new THREE.Vector3(0.28, 1, 0.42).normalize();
  }
  bayX(i) { return GX + (i - (this.order.length - 1) / 2) * BAY; }
  // light for this room; called after the sky has set its own
  light(scene, sun) { scene.environment = this.env; scene.environmentIntensity = 1.15; scene.fog.density = 0; sun.color.setRGB(...this.look.sun); sun.intensity = this.look.sunI; return this.dir.clone(); }
  // Only the neighbours of the chosen car stand there: two each way, built one per call so the menu never stalls. Cars further off are taken away again, so 25 cars cost no more than five.
  fill(sel) {
    const at = this.order.indexOf(sel), near = (k) => Math.abs(k - at) <= 2 && k !== at; for (const k in this.cars) if (!near(+k)) { this.cars[k].dispose(); delete this.cars[k]; }
    let i = -1; for (const d of [1, -1, 2, -2]) { const k = at + d; if (i < 0 && k >= 0 && k < this.order.length && !this.cars[k]) i = k; }
    if (i >= 0) { const c = this.make(this.order[i]); c.root.position.set(this.bayX(i), 0, GZ); c.root.rotation.y = 0.5; c.root.visible = this.G.visible; this.scene.add(c.root); this.cars[i] = c; } return i >= 0;
  }
  // while a car is being worked on the others leave the room: the camera can go all the way round it, and there is less to draw
  alone(v) { for (const k in this.cars) this.cars[k].root.visible = this.G.visible && !v; }
  clear() { for (const k in this.cars) this.cars[k].dispose(); this.cars = {}; }
  show(v) { this.G.visible = v; if (!v) this.clear(); }
}
