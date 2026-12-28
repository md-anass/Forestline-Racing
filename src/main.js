import * as THREE from 'three';
import { World, SIZE, HALF, GN, CITY, cityDist } from './world.js';
import { makeTextures } from './textures.js';
import { U, installSoftShadows } from './shared.js';
import { Sky, TIMES } from './sky.js';
import { Terrain, Lakes } from './terrain.js';
import { Forest, props } from './forest.js';
import { CLASSES, CARS, COLORS, makeCar } from './cars.js';
import { Vehicle } from './physics.js';
import { Snowfall, Spray, Tracks } from './particles.js';
import { Post } from './post.js';
import { City } from './city.js';
import { Props } from './props.js';
import { Ripples, Floes, POOLS, poolD } from './water.js';
import { Garage, GZ } from './garage.js';
import { Breaks } from './breaks.js';
import { Demolition } from './arena.js';
import { KITS, attachKit } from './kits.js';
import { CarReflections } from './reflect.js';
import { loadPhotos } from './photo.js';
import { Sound } from './audio.js';
import { clamp, lerp, smooth, rng } from './noise.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const QUALITY = {
  low: { name: 'Low', scale: 0.6, shadow: 1024, taps: 4, refl: 0.22, rip: 160, cube: 64, rate: 0.5, near: 65, far: 520, detail: 0.6, ao: 5, vol: 6, mb: 4, snow: 700, fancy: false, samples: 0 },
  medium: { name: 'Medium', scale: 0.8, shadow: 1024, taps: 6, refl: 0.32, rip: 224, cube: 96, rate: 1, near: 90, far: 700, detail: 0.8, ao: 7, vol: 9, mb: 6, snow: 1500, fancy: true, samples: 0 },
  high: { name: 'High', scale: 1, shadow: 2048, taps: 9, refl: 0.5, rip: 256, cube: 160, rate: 2, near: 130, far: 950, detail: 1.1, ao: 10, vol: 16, mb: 8, snow: 2600, fancy: true, samples: 0 },
  ultra: { name: 'Ultra', scale: 1.25, shadow: 4096, taps: 14, refl: 0.75, rip: 384, cube: 256, rate: 3, near: 170, far: 1300, detail: 1.5, ao: 14, vol: 26, mb: 12, snow: 4000, fancy: true, samples: 4 },
};
const EVENTS = {
  free: { name: 'Free roam', text: 'Drive anywhere: forest roads, mountain passes, open ice. Sedans share the road.' },
  loop: { name: 'Frostline Loop', text: 'The full perimeter road past all four lakes. 1 lap.', path: 'loop', laps: 1, alat: 8.2 },
  forest: { name: 'Black Spruce Sprint', text: 'Point to point through the deep forest.', path: 'forest', laps: 1, alat: 7.6 },
  city: { name: 'Frosthaven Street GP', text: 'Three laps between the towers. Right-angle corners.', path: 'city', laps: 3, alat: 6.4 },
  ice: { name: 'Frozen Lake GP', text: 'Two laps on bare ice. Brake early, slide long.', path: 'ice', laps: 2, alat: 2.7 },
  trial: { name: 'Time trial', text: 'The forest road, alone against the ghost of your best run.', path: 'forest', laps: 1, alat: 7.6, solo: true },
  drift: { name: 'Ice drift', text: '90 seconds. Hold long slides to build a multiplier.', mode: 90 },
  demo: { name: 'Demolition arena', text: 'Eight armoured cars, one closed arena, three minutes. Drive through the glowing circles for a minigun, rockets or mines, then wreck the rest.', mode: 180, arena: true },
  chase: { name: 'Police chase', text: 'Escape the Frosthaven police for two minutes.', mode: 120 },
};
// A mode is what you do, a map is where. Together they pick one entry of EVENTS.
const MODES = {
  race: { name: 'Race', text: 'Five rivals, first to the line.', maps: ['city', 'loop', 'forest', 'ice'] },
  trial: { name: 'Time trial', text: 'Alone against the ghost of your best run.', maps: ['forest', 'loop', 'city', 'ice'] },
  free: { name: 'Free roam', text: 'The whole open world, no clock. Traffic shares the road.', maps: ['city', 'loop', 'forest', 'ice'] },
  drift: { name: 'Ice drift', text: '90 seconds. Hold long slides to build a multiplier.', maps: ['ice'] },
  chase: { name: 'Police chase', text: 'Escape the Frosthaven police for two minutes.', maps: ['city'] },
  demo: { name: 'Demolition', text: 'Eight armoured cars, three minutes. Drive through the glowing circles for a minigun, rockets or mines.', maps: ['arena'] },
};
const MAPS = {
  city: { name: 'Frosthaven City', text: 'Towers, shops and right-angle corners.' },
  loop: { name: 'Lake Loop', text: 'The long perimeter road past all four lakes.' },
  forest: { name: 'Black Spruce Forest', text: 'Fast sweepers through deep forest.' },
  ice: { name: 'Frozen Lake', text: 'Bare ice. Brake early, slide long.' },
  arena: { name: 'Demolition Arena', text: 'A walled bowl with ramps, barrels and a crowd.' },
};
const store = (() => { try { return JSON.parse(localStorage.frostline || '{}'); } catch { return {}; } })();
const save = () => { try { localStorage.frostline = JSON.stringify(store); } catch { /* storage unavailable */ } };
const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
const step = (t, p) => { $('#loadtext').textContent = t; $('#loadbar').style.transform = `scaleX(${p})`; return new Promise((r) => setTimeout(r, 20)); };

let modeK = 'race', mapK = 'city', garage = null, flow = false, viewK = 'home';
let R, scene, cam, world, sky, terrain, lakes, forest, post, sun, spot, snow, spray, tracks, G = {}, q, qk, T;
let player, car, time = 'dawn', state = 'menu', event = 'city', rivals = [], race = null, camMode = 0, dyn = 1, clock = 0, last = 0, fps = 60, orbit = 0.6, carI = 0, colI = 0;
const sound = new Sound(), keys = {}, ctl = { throttle: 0, brake: 0, steer: 0, hand: false }, V3 = THREE.Vector3;
const camP = new V3(), camT = new V3(), tmp = new V3(), tmp2 = new V3(), fx = { reflections: 1, shadows: 1, sss: 1, normals: 1, particles: 1, ao: 1, vol: 1, blur: 1, bloom: 1, grade: 1, dynamic: 1, ripples: 1 };
let histT = 0, slow = 0, openWorld, demo = null, kit = KITS[store.kit] ? store.kit : 'brawler', shake = 0, camYaw = 0; const ORDER = CARS.map((_, i) => i).sort((a, b) => CLASSES.indexOf(CARS[a].cls) - CLASSES.indexOf(CARS[b].cls) || a - b);

async function init() {
  await step('Starting the renderer', 0.05);
  R = new THREE.WebGLRenderer({ canvas: $('#view'), antialias: false, powerPreference: 'high-performance' });
  R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.info.autoReset = false;
  const gl = R.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info'), gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '';
  const url = new URLSearchParams(location.search).get('q');
  qk = url || store.quality || (/Intel.*(HD|UHD)|SwiftShader|Basic Render|Mali|Adreno/i.test(gpu) ? 'low' : /RTX|RX [67]/i.test(gpu) ? 'high' : 'medium'); if (!QUALITY[qk]) qk = 'medium'; q = QUALITY[qk];
  installSoftShadows(q.taps);
  scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xffffff, 0.0005); cam = new THREE.PerspectiveCamera(58, 1, 0.3, 5200);
  await step('Painting snow, rock, ice and asphalt', 0.15); await step('Unpacking photo textures and skies', 0.18); const photo = await loadPhotos(); G.hdr = photo ? photo.hdr : {}; T = makeTextures(photo);
  await step('Raising mountains and freezing lakes', 0.35); world = new World();
  await step('Planting the forest', 0.55); world.scatter();
  await step('Building terrain', 0.65); terrain = new Terrain(scene, world, T); lakes = new Lakes(R, scene, world, T, U);
  forest = new Forest(R, scene, world, T); forest.near = q.near; forest.far = q.far; props(scene, world, T, G); G.city = new City(scene, world, T, photo); await step('Raising pylons, turbines and jetties', 0.72); G.props = new Props(scene, world, q.detail); G.rip = new Ripples(R, U, q.rip); G.floes = new Floes(scene, G.props.mat, rng(5)); G.dyn = new CarReflections(R, scene, U, q.cube, q.rate); G.open = scene.children.slice(); await step('Building the demolition arena', 0.76); openWorld = world;
  await step('Lighting the sky', 0.8);
  sky = new Sky(R, scene); sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.set(q.shadow, q.shadow); sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.05;
  const s = (sun.userData.ext = qk === 'low' ? 48 : 64); Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 420 }); scene.add(sun, sun.target);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  spot = new THREE.SpotLight(0xe4eeff, 0, 110, 0.5, 0.65, 1.3); scene.add(spot, spot.target);
  snow = new Snowfall(scene, q.snow); spray = new Spray(scene, T.puff, qk === 'low' ? 220 : 420); tracks = new Tracks(scene); post = new Post(R, q);
  G.blob = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: T.blob, blending: THREE.MultiplyBlending, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }), 12); G.blob.frustumCulled = false; G.blob.renderOrder = 54; G.blob.count = 0; scene.add(G.blob);
  G.gates = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.13, 3.4, 8).translate(0, 1.7, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 1.5, 0.15) }), 120); G.gates.count = 0; G.gates.frustumCulled = false; scene.add(G.gates);
  G.arch = arch(); G.arch.visible = false; scene.add(G.arch); G.brk = new Breaks(scene, world, G.city, G.props, G.gates, { spray, sound, eye: () => cam.position });
  demo = new Demolition({ scene, T, U, CARS, COLORS, makeCar, Vehicle, poseV, crumple, sound, flash, shake: (v) => { shake = Math.max(shake, v); }, snap: () => { G.snapCam = true; tracks.clear(); }, done: demoDone });
  await step('Opening the garage', 0.86); garage = new Garage(R, scene, T, ORDER, (i) => makeCar(CARS[i], CARS[i].color, { fancy: q.fancy }));
  carI = clamp(store.car | 0, 0, CARS.length - 1); colI = store.color ?? -1; time = TIMES[store.time] ? store.time : 'dawn';
  player = new Vehicle(CARS[carI], world); G.map = drawMap();
  setCar(); setTime(time); buildUI(); resize(); addEventListener('resize', resize); toMenu();
  await step('Warming up shaders', 0.95); frame(performance.now(), true);
  $('#load').classList.add('gone'); last = performance.now(); requestAnimationFrame(loop);
}

function arch() {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x15181c, roughness: 0.6 }), c = document.createElement('canvas'); c.width = 1024; c.height = 96; const x = c.getContext('2d');
  m.onBeforeCompile = (s) => { s.uniforms.uSoft = U.uSoft; };
  x.fillStyle = '#e2460f'; x.fillRect(0, 0, 1024, 96); x.fillStyle = '#fff'; x.font = '700 68px Bahnschrift, Arial Narrow, sans-serif'; x.textAlign = 'center'; x.fillText('FROSTLINE  START / FINISH', 512, 71);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), m); p.position.set(s * 8.2, 3, 0); p.castShadow = true; g.add(p); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(17, 1.5, 0.4), m); b.position.y = 6.2; b.castShadow = true; g.add(b);
  for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(16.4, 1.3), new THREE.MeshBasicMaterial({ map: t })); f.position.set(0, 6.2, s * 0.22); f.rotation.y = s < 0 ? Math.PI : 0; g.add(f); } return g;
}
function drawMap() {
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), im = g.createImageData(n, n), k = SIZE / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i * k - HALF, z = j * k - HALF, h = world.raw(x, z), l = (world.raw(x - 14, z - 14) - world.raw(x + 14, z + 14)) * 2.2, o = (j * n + i) * 4, d = world.dens[Math.round(j * k / 4) * GN + Math.round(i * k / 4)] / 255;
    const b = h < 0 ? [74, 138, 160] : [clamp(128 - l - d * 42, 40, 225), clamp(140 - l - d * 30, 50, 232), clamp(152 - l - d * 40, 60, 240)]; im.data.set([...b, 255], o); }
  g.putImageData(im, 0, 0); g.fillStyle = '#123f52'; for (const [x, z, r] of POOLS) { g.beginPath(); g.arc((x + HALF) / k, (z + HALF) / k, (r * 0.86) / k, 0, 7); g.fill(); } g.strokeStyle = '#1a1e24'; g.lineWidth = 2.4; for (const r of world.roads) { g.beginPath(); for (let i = 0; i <= r.n; i++) { const o = (i % r.n) * 2; if (i === r.n && !r.closed) break; g.lineTo((r.a[o] + HALF) / k, (r.a[o + 1] + HALF) / k); } g.stroke(); } const X = (v) => (v + HALF) / k; g.fillStyle = '#59626d'; g.fillRect(X(CITY.x0), X(CITY.z0), (CITY.x1 - CITY.x0) / k, (CITY.z1 - CITY.z0) / k); g.fillStyle = '#c9b8a4'; for (const b of world.boxes) if (b.solid) g.fillRect(X(b.x0), X(b.z0), (b.x1 - b.x0) / k, (b.z1 - b.z0) / k); return c;
}
const colorOf = (i) => (colI < 0 ? CARS[i].color : COLORS[colI]);
function setCar() { car && car.dispose(); const c = CARS[carI]; car = makeCar(c, colorOf(carI), { player: true, fancy: true, hi: true }); scene.add(car.root); if (event === 'demo') attachKit(car, kit); player.setSpec(c); store.car = carI; store.color = colI; save(); }
function setTime(k) {
  time = k; const t = TIMES[k]; G.sunD = sky.set(t, G.hdr[k]).clone(); sun.color.setRGB(...t.sun); sun.intensity = t.sunI; scene.fog.color.setRGB(...t.fog); scene.fog.density = t.fogD; lakes.dirty = true;
  const a = 0.32 + 0.1 * t.sunI; U.uSnowLit.value.setRGB(lerp(t.zen[0] + t.hor[0], t.sun[0], 0.5) * a * (t.night > 0.5 ? 0.3 : 1.2), lerp(t.zen[1] + t.hor[1], t.sun[1], 0.5) * a * (t.night > 0.5 ? 0.35 : 1.2), lerp(t.zen[2] + t.hor[2], t.sun[2], 0.6) * a * (t.night > 0.5 ? 0.4 : 1.2));
  G.lamp = t.night > 0.5 ? 1 : k === 'dusk' ? 0.45 : 0; G.city.setNight(t.night > 0.5 ? 1 : k === 'dusk' ? 0.55 : 0); G.window.color.setRGB(...(G.lamp ? [3.2, 1.5, 0.45] : [0.9, 0.5, 0.2])); if (world.arena) floodlit(); G.look = null; if (world.garage) { G.sunD = garage.light(scene, sun); G.look = garage.look; G.lamp = 0; } store.time = k; save(); $$('[data-time]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.time === k));
}
// The arena brings its own light after dark
function floodlit() { if (TIMES[time].night > 0.5) scene.environmentIntensity *= 4.5; else if (time === 'dusk') scene.environmentIntensity *= 1.4; }
function resize() {
  const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, qk === 'ultra' ? 2 : 1); R.setPixelRatio(pr); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); scaleTo(dyn);
}
function scaleTo(d) { dyn = d; const w = R.domElement.width * q.scale * d, h = R.domElement.height * q.scale * d; post.resize(w, h, q.samples); lakes.resize(R.domElement.width * q.refl, R.domElement.height * q.refl); snow.m.uniforms.h.value = spray.m.uniforms.h.value = h; demo && demo.scale(h); }

// ---- rivals and traffic -------------------------------------------------------------------------
// Opponents and traffic sit in the same Vehicle the player drives and only get a throttle, brake and wheel.
// Beyond FAR metres from the camera they slide along their line instead, which costs next to nothing.
const FAR = 260;
class Driver {
  constructor(spec, color, path, s, lat, skill, alat, dir = 1) {
    this.car = makeCar(spec, color, { fancy: q.fancy }); scene.add(this.car.root); this.path = path; this.s = s; this.lat = this.base = lat; this.dir = dir; this.skill = skill; this.o = {}; this.q = {}; this.done = 0; this.spec = spec; this.ctl = { throttle: 0, brake: 0, steer: 0, hand: true };
    this.ph = new Vehicle({ ...spec, acc: lerp(spec.acc, 11, 0.6), top: lerp(spec.top, 92, 0.6), grip: 1.16, ice: 1.3, awd: 0.4, drift: 0.8 }, openWorld); this.prof = path.speeds(alat * skill, 5.2 * Math.min(1, alat / 7), Math.min(spec.top * 0.9, alat > 0 ? 82 : 20));
    this.n = 0; this.side = 0; this.sideT = 0; this.stuck = 0; this.rev = 0; this.far = false; this.fv = 0; this.brk = false; this.put(0);
  }
  get x() { return this.ph.x; } get z() { return this.ph.z; } get y() { return this.ph.y; } get yaw() { return this.ph.yaw; } get v() { return this.far ? this.fv : this.ph.speed; }
  line(s, lat, o) { const p = this.path; p.at(p.closed ? s : clamp(s, 0, p.len - 1), o); o.yaw += this.dir < 0 ? Math.PI : 0; o.x += Math.cos(o.yaw) * lat; o.z -= Math.sin(o.yaw) * lat; return o; }
  put(v) { const o = this.line(this.s, this.lat, this.o), h = this.ph; h.reset(o.x, o.z, o.yaw); h.vx = Math.sin(o.yaw) * v; h.vz = Math.cos(o.yaw) * v; h.speed = h.vF = v; this.stuck = this.rev = 0; this.idx = Math.round(this.s / this.path.step); }
  step(dt, go, all) {
    const near = Math.hypot(this.x - cam.position.x, this.z - cam.position.z); if (this.far ? near < FAR : near > FAR + 40) { this.far = !this.far; if (this.far) this.fv = this.ph.speed; else this.put(this.fv); }
    if (this.n-- <= 0) { this.n = 3; this.think(dt * 4, go, all); }
    if (this.far) { const w = this.want; this.fv += clamp(w - this.fv, -7 * dt, this.ph.s.acc * 0.7 * Math.min(1, 24 / Math.max(8, this.fv)) * dt); this.s += this.fv * dt * this.dir; if (!race && this.path.closed) this.s = (this.s + this.path.len) % this.path.len; return; }
    this.ph.step(dt, this.ctl);
  }
  think(dt, go, all) {
    const p = this.path, h = this.ph, c = this.ctl, v = this.v; let off = 0;
    if (this.far) { const o = this.line(this.s, this.lat, this.o); h.x = o.x; h.z = o.z; h.yaw = o.yaw; h.y = 0; }
    else { // progress: nearest point of the line close to where we were
      let bi = this.idx, bd = 1e9; for (let k = -6; k <= 14; k++) { const i = this.idx + k * this.dir, j = p.i(i), d = Math.hypot(p.p[j * 2] - h.x, p.p[j * 2 + 1] - h.z); if (d < bd) { bd = d; bi = i; } } off = bd; const j = p.i(bi), y = p.yaw[j], f = (h.x - p.p[j * 2]) * Math.sin(y) + (h.z - p.p[j * 2 + 1]) * Math.cos(y);
      this.idx = bi; this.s = (p.closed ? bi : clamp(bi, 0, p.n - 1)) * p.step + clamp(f, -p.step, p.step); if (!race && p.closed) { const L = p.len; if (this.s < 0 || this.s >= L) { this.s = ((this.s % L) + L) % L; this.idx = Math.round(this.s / p.step); } }
    }
    let want = go ? this.prof[p.i(Math.round((this.s + this.dir * (3 + v * 0.16)) / p.step))] : 0;
    if (race) { want *= clamp(1 + (race.dist - this.s) / 900, 0.88, 1.08); if (this.done) want *= 0.45; if (!p.closed && this.s > p.len - 26 - v * 1.6) want = 0; }
    // look ahead for other cars: pick one side to pass on and keep to it, or match speed
    const sy = Math.sin(h.yaw), cy = Math.cos(h.yaw); let block = null, bf = 1e9; const see = (x, z, ov, me) => { const dx = x - h.x, dz = z - h.z, f = dx * sy + dz * cy, l = dx * cy - dz * sy; if (f > 1 && f < 9 + v * 0.7 && Math.abs(l) < 2.6 && f < bf && (ov < v + 2 || f < 9)) { bf = f; block = [l, ov]; } };
    see(player.x, player.z, player.speed); for (const d of all) if (d !== this) see(d.x, d.z, Math.cos(d.yaw - h.yaw) * d.v); this.sideT -= dt;
    if (block) { if (race && this.sideT <= 0) { this.side = Math.abs(block[0]) > 0.5 ? -Math.sign(block[0]) : this.lat > 0 ? -1 : 1; this.sideT = 1.4; } if (bf < 6.5 + v * (race ? 0.1 : 0.5) && (!race || Math.abs(block[0]) < 1.7)) want = Math.min(want, Math.max(0, block[1] * (bf < 6 ? 0.9 : 0.98))); } else if (this.sideT <= 0) this.side = 0;
    const lim = race ? (p === openWorld.paths.ice ? 6 : 4.4) : 3, cv = p.curv[p.i(Math.round((this.s + this.dir * (8 + v * 0.7)) / p.step))] * this.dir, tgt = race ? clamp((this.side ? this.lat + this.side * 3 : this.base * 0.7) + clamp(cv * 90, -1.8, 1.8), -lim, lim) : this.base; this.lat += clamp(tgt - this.lat, -2.6 * dt, 2.6 * dt) * clamp(v / 8); this.want = want; if (this.far) return;
    // Steering: the curve of the road, plus corrections for the direction of travel (not the nose, which points into a slide) and the distance from the line
    const ice = h.surf === 2, t = this.line(this.s + this.dir * clamp(1.5 + v * (ice ? 0.3 : 0.2), 2, 16), this.lat, this.q), wrap = (x) => Math.atan2(Math.sin(x), Math.cos(x)), n = this.line(this.s, 0, this.o), l = (h.x - n.x) * Math.cos(n.yaw) - (h.z - n.z) * Math.sin(n.yaw), course = v > 4 && h.vF > 0 ? Math.atan2(h.vx, h.vz) : h.yaw, e = wrap(t.yaw - h.yaw), beta = v > 4 && h.vF > 0 ? Math.atan2(h.vS, h.vF) : 0;
    const lock = lerp(0.62, 0.1, Math.pow(clamp(v / 62), 0.62)) * (ice ? 1.25 : 1), st = Math.atan(this.spec.wb * t.curv * this.dir) + wrap(t.yaw - course) * (ice ? 1.1 : 0.9) + Math.atan(((this.lat - l) * (ice ? 1.1 : 1.5)) / (v + 5));
    c.steer = clamp((st - 0.62 * clamp(beta, -0.6, 0.6)) / lock, -1, 1); if (Math.abs(e) > 0.6) want = Math.min(want, 11); if (Math.abs(this.lat - l) > 3.5) want *= 0.9; const dv = want - v; c.throttle = dv > 0 ? clamp(dv * 0.6, 0.12, 1) : 0; c.brake = dv < -1.2 ? clamp(-dv * (ice ? 0.12 : 0.22), 0, ice ? 0.6 : 1) : 0; c.hand = !go; this.brk = c.brake > 0.1 || !go;
    // wedged against something: back out, and as a last resort return to the road
    if (go && want > 3 && h.speed < 1.4) this.stuck += dt; else if (h.speed > 4) this.stuck = 0; if (this.stuck > 1.1 && this.rev <= 0) { this.rev = 1.3; this.stuck += 0.6; } if (this.rev > 0) { this.rev -= dt; c.throttle = 0; c.brake = 1; c.steer = -Math.sign(e || 1) * 0.8; } if (this.done && !p.closed) { c.steer = 0; c.throttle = 0; c.brake = 1; this.brk = true; return; } if (this.stuck > 4.5 || off > 32) { this.stuck = this.rev = 0; this.lat = this.base; this.put(4); }
  }
  // once per frame: dents, lamps and the visible model
  draw() {
    const h = this.ph, c = this.car; for (const k of h.hits) crumple(c, h.yaw, ...k); h.hits.length = 0; h.bump = h.landed = 0; const d = Math.hypot(this.x - cam.position.x, this.z - cam.position.z); c.root.visible = d < 900; if (!c.root.visible) return; if (d > 62) c.far(true); else if (d < 52) c.far(false);
    if (this.far) { const g = openWorld.ground(h.x, h.z, this.q).h, g2 = openWorld.ground(h.x + Math.sin(h.yaw) * 2, h.z + Math.cos(h.yaw) * 2, this.q).h; pose(c, h.x, g, h.z, h.yaw, Math.atan((g2 - g) / 2), 0, 0, 0, 0); } else poseV(c, h);
    c.M.tail.emissiveIntensity = this.brk ? 5 : 0.8; c.M.head.emissiveIntensity = G.lamp ? 9 : 3;
  }
  dispose() { this.car.dispose(); }
}
const qa = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ');
function pose(c, x, y, z, yaw, pitch, lean, dive, rot, steer, roll = 0) {
  c.root.position.set(x, y, z); c.root.quaternion.setFromEuler(eu.set(-pitch, yaw, roll)); c.body.rotation.set(dive, 0, lean);
  for (const w of c.wheels) { const u = w.userData; w.rotation.y = u.front ? steer : 0; u.spin.rotation.x = rot; }
}
function clearRivals() { rivals.forEach((r) => r.dispose()); rivals = []; }

// ---- game flow ----------------------------------------------------------------------------------
function parkOutside() {
  if (!G.spot) { let best = 1e9, bx = 0, bz = 0; for (let a = 0; a < 6.28; a += 0.05) for (let r = 280; r < 470; r += 6) { const x = -350 + Math.cos(a) * r, z = 250 + Math.sin(a) * r, h = openWorld.raw(x, z), d = Math.abs(h + 1.4) + Math.abs(a - 0.6) * 0.8; if (d < best) { best = d; bx = x; bz = z; } } G.spot = [bx, bz, Math.atan2(-350 - bx, 250 - bz) + 0.9]; }
  swapWorld(openWorld); player.reset(...G.spot); G.snapCam = true;
}
function parkInside() { const was = world.garage; swapWorld(garage.w, garage.floor); player.reset(garage.bayX(ORDER.indexOf(carI)), GZ, 0.5); if (!was) { G.snapCam = true; drag = 0; } G.dyn.full = true; }
function toMenu() {
  endMode(); car.repair(); player.hits.length = 0; $('[data-panel=settings]').prepend($('#settings'));
  state = 'menu'; race = null; clearRivals(); G.brk.reset(); openWorld.extra = []; G.gates.count = 0; G.arch.visible = false; tracks.clear(); flow = false;
  $('#menu').hidden = false; $('#hud').hidden = true; $('#pause').hidden = true; $('#result').hidden = true; view('home');
}
function startEvent(k) {
  endMode(); G.brk.reset(); openWorld.extra = []; car.repair(); player.hits.length = 0; if (MAPS[k]) choose('race', k); else choose(k, mapK);
  event = k; const e = k === 'trial' ? { ...EVENTS[mapK], solo: true, laps: 1 } : EVENTS[k]; swapWorld(openWorld); attachKit(car, k === 'demo' ? kit : null); clearRivals(); race = null; sound.start(); $('#menu').hidden = $('#pause').hidden = $('#result').hidden = true; $('#hud').hidden = false; $('#msg').textContent = ''; tracks.clear(); G.snapCam = true; document.activeElement && document.activeElement.blur();
  G.gates.count = 0; G.arch.visible = false; const o = {};
  if (k === 'free') {
    const p = world.paths.loop, cp = world.paths.city; const fp = world.paths[mapK]; fp.at(mapK === 'forest' ? 60 : 30, o); player.reset(o.x - Math.cos(o.yaw) * 3, o.z + Math.sin(o.yaw) * 3, o.yaw);
    const sed = CARS.filter((c) => c.sedan), ns = sed.length; for (let i = 0; i < 6; i++) { const back = i % 2, d = new Driver(sed[i % ns], COLORS[(i * 3 + 2) % 8], p, (p.len * (0.72 + 0.03 + i * 0.045 + (i > 3 ? 0.3 : 0))) % p.len, -3, 0.6 + 0.05 * i, 4, back ? -1 : 1); d.prof = d.prof.map((v) => Math.min(v, 19 + i)); rivals.push(d); }
    for (let i = 0; i < 3; i++) { const d = new Driver(sed[(i + 1) % ns], COLORS[(i * 3 + 4) % 8], cp, cp.len * (0.12 + i * 0.3), -3, 0.8, 4); d.prof = d.prof.map((v) => Math.min(v, 11)); rivals.push(d); }
    state = 'drive'; $('#racebox').hidden = true; flash('Free roam', 2);
  } else if (e.mode) startMode(k, e); else {
    const p = world.paths[e.path], s0 = p.closed ? 70 : 30; p.at(s0 - 6, o); player.reset(o.x + Math.cos(o.yaw) * -2.4, o.z + Math.sin(o.yaw) * 2.4, o.yaw);
    race = { e, p, laps: e.laps, idx: o.i, dist: s0 - 6, t: 0, start: s0 + 34, count: 3.99, finish: 0, off: 0, lap: 1 }; race.end = p.closed ? race.start + p.len * e.laps : p.len - 30;
    if (e.solo) startGhost(); const mine = CARS[carI], pool = CARS.filter((c) => c !== mine).sort((a, b) => Math.abs(a.top - mine.top) - Math.abs(b.top - mine.top)); for (let i = 0; i < (e.solo ? 0 : 5); i++) rivals.push(new Driver(pool[i % pool.length], COLORS[(i * 3 + 1) % 8], p, s0 + 0.5 + i * 6.5, i % 2 ? -2.4 : 2.4, 0.9 + 0.035 * ((i * 2) % 5), e.alat));
    const m = new THREE.Matrix4(), g = {}, half = e.path === 'ice' ? 8.5 : 7.6; let n = 0; const gap = e.path === 'ice' ? 26 : p.len / 55; for (let s = race.start; s < Math.min(p.len, race.end + 1) && n < 118; s += gap) { p.at(s, o); for (const k2 of [-1, 1]) { const x = o.x + Math.cos(o.yaw) * half * k2, z = o.z - Math.sin(o.yaw) * half * k2; G.gates.setMatrixAt(n++, m.makeScale(1, e.path === 'ice' ? 0.35 : 0.5, 1).setPosition(x, world.ground(x, z, g).h - 0.1, z)); } }
    G.gates.count = n; G.gates.instanceMatrix.needsUpdate = true; G.brk.setGates(n); p.at(race.start, o); placeArch(o); state = 'count'; $('#racebox').hidden = false;
  }
}
function placeArch(o) { G.arch.visible = true; G.arch.position.set(o.x, world.ground(o.x, o.z, {}).h - 0.3, o.z); G.arch.rotation.y = o.yaw; }
// ---- modes: ghost, drift, police -----------------------------------------------------------------
let mode = null, ghost = null, cops = [];
function endMode() { mode = null; if (world.arena) leaveArena(); for (const c of cops) c.car.dispose(); cops = []; if (ghost && ghost.car) ghost.car.dispose(); ghost = null; sound.siren(0); $('#pos').style.fontSize = ''; }
function startGhost() { ghost = { rec: [], play: store[ghostKey()] && store[ghostKey()].d, t: 0, n: 0 }; if (ghost.play) { ghost.car = makeCar(CARS[store[ghostKey()].c] || CARS[0], 0x9fdcff); for (const m of Object.values(ghost.car.M)) { m.transparent = true; m.opacity = 0.32; m.depthWrite = false; } ghost.car.root.traverse((o) => { o.castShadow = false; }); scene.add(ghost.car.root); } }
function ghostUpdate() {
  const p = player, r1 = (v, k) => Math.round(v * k) / k; if (!race.finish && race.t >= ghost.n * 0.2) { ghost.n++; ghost.rec.push(r1(p.x, 10), r1(p.y, 100), r1(p.z, 10), r1(p.yaw, 1000)); }
  const d = ghost.play; if (!d) return; const f = race.t / 0.2, i = Math.min(d.length / 4 - 2, Math.floor(f)), t = clamp(f - i), a = i * 4, b = a + 4; pose(ghost.car, lerp(d[a], d[b], t), lerp(d[a + 1], d[b + 1], t), lerp(d[a + 2], d[b + 2], t), d[a + 3] + Math.atan2(Math.sin(d[b + 3] - d[a + 3]), Math.cos(d[b + 3] - d[a + 3])) * t, 0, 0, 0, f * 9, 0);
}
function swapWorld(w, floor) { // the open world is hidden, not unloaded
  if (world === w) return; if (world === openWorld) for (const o of G.open) { o.userData.show = o.visible; o.visible = false; } if (world.garage) garage.show(false);
  world = player.w = w; if (w === openWorld) { for (const o of G.open) o.visible = o.userData.show; forest.last.set(1e9, 0); } if (w.garage) garage.show(true);
  lakes.arena = floor || null; setTime(time); G.dyn.full = true; tracks.clear();
}
function enterArena() {
  swapWorld(demo.w, demo.view.floor); demo.start(player, car, kit); $('#demo').hidden = false; $('#racebox').hidden = false; G.dyn.full = true; G.snapCam = true; camYaw = player.yaw;
}
function leaveArena() {
  const m = demo.me; if (m) m.car.M.paint.color.setHex(m.paint); demo.stop(); swapWorld(openWorld); player.setSpec(CARS[carI]); if (car.gun) car.gun.visible = car.pod.visible = false; $('#demo').hidden = true;
}
function demoDone(place, kills, rank) { const old = store.best_kills || 0; if (kills > old) { store.best_kills = kills; save(); } result(place === 1 ? 'Last word: you won' : `Finished ${place} of ${rank.length}`, `${kills} wrecked`, kills > old ? 'New personal best' : `Best ${old}. ${rank[0].name} led with ${rank[0].kills}.`); }
function startMode(k, e) {
  const o = {}; mode = { k, left: e.mode, score: 0, chain: 0, mult: 1, heat: 0, next: 4, trail: [], tn: 0 }; $('#racebox').hidden = false; $('#pos').style.fontSize = '52px'; state = 'drive';
  if (k === 'demo') enterArena(); else if (k === 'drift') { player.reset(-420, 300, 1.2); player.vx = Math.sin(1.2) * 13; player.vz = Math.cos(1.2) * 13; flash('Drift!', 1.5); } else { world.paths.city.at(40, o); player.reset(o.x, o.z, o.yaw); flash('Run!', 1.5); }
}
function result(title, big, sub) { state = 'done'; $('#rtitle').textContent = title; $('#rtime').textContent = big; $('#rbest').textContent = sub; $('#result').hidden = false; }
function modeUpdate(dt) {
  const p = player, m = mode; if (m.k === 'demo') { demo.update(dt, firing(), clock); $('#rt').textContent = fmt(Math.max(0, demo.left)); $('#pos').textContent = demo.me ? demo.me.kills : 0; $('#lap').textContent = 'wrecked'; return; } m.left -= dt; $('#rt').textContent = fmt(Math.max(0, m.left));
  if (m.k === 'drift') {
    const a = p.speed > 4 && p.vF > 0 ? Math.abs(Math.atan2(p.vS, p.vF)) : 0, on = a > 0.16 && a < 1.5 && !p.air && p.surf === 2;
    if (on) { m.chain += a * p.speed * dt * 22; m.hold = 0.9; m.mult = 1 + Math.min(4, Math.floor(m.chain / 350)); } else if (m.chain && (m.hold -= dt) <= 0) { m.score += Math.round(m.chain * m.mult); flash(`+${Math.round(m.chain * m.mult)}`, 1); m.chain = 0; m.mult = 1; }
    if (p.hits.length) { m.chain = 0; m.mult = 1; } $('#pos').textContent = m.score; $('#lap').textContent = m.chain ? `Slide ${Math.round(m.chain)} x${m.mult}` : 'Slide to score';
    if (m.left <= 0) { m.score += Math.round(m.chain * m.mult); const old = store.best_score || 0; if (m.score > old) { store.best_score = m.score; save(); } result('Time up', String(m.score), m.score > old ? 'New high score' : `Best ${old}`); }
    return;
  }
  if ((m.tn += dt) > 0.12) { m.tn = 0; m.trail.push(p.x, p.z); if (m.trail.length > 700) { m.trail.splice(0, 2); for (const c of cops) c.ti = Math.max(0, c.ti - 2); } }
  if ((m.next -= dt) < 0 && cops.length < 4) { m.next = 24; spawnCop(); flash(cops.length > 1 ? 'More units' : 'Police!', 1.4); }
  let near = 1e9; for (const c of cops) { copDrive(c, dt); near = Math.min(near, Math.hypot(c.v.x - p.x, c.v.z - p.z)); }
  m.heat = clamp(m.heat + (near < 7.5 && p.speed < 4 ? dt / 3 : -dt / 2)); $('#pos').textContent = `${cops.length} unit${cops.length === 1 ? '' : 's'}`; $('#lap').textContent = m.heat > 0.02 ? `Busted ${Math.round(m.heat * 100)}%` : near < 1e8 ? `Nearest ${Math.round(near)} m` : 'Get moving'; sound.siren(cops.length ? clamp(1 - near / 130) : 0);
  if (m.heat >= 1) { const t = EVENTS.chase.mode - m.left; sound.siren(0); result('Busted', fmt(t), 'You were boxed in. Keep moving.'); } else if (m.left <= 0) { sound.siren(0); result('You got away', `${cops.length} units`, `Damage ${Math.round(car.damage * 100)}%`); }
}
function spawnCop() {
  const t = mode.trail, i = Math.max(0, t.length - 90 - cops.length * 8) & ~1, spec = CARS[4 - (cops.length % 2)], c = { v: new Vehicle({ ...spec, acc: spec.acc * 1.08, grip: spec.grip * 1.08, ice: 1.3, awd: 0.45, drift: 0.8 }, world), car: makeCar(spec, 0xf2f4f6), ti: i, stuck: 0, ctl: {} };
  const bar = new THREE.Group(); c.red = new THREE.MeshBasicMaterial(); c.blue = new THREE.MeshBasicMaterial(); for (const [s, m] of [[-1, c.red], [1, c.blue]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.24), m); b.position.set(s * 0.28, spec.H + 0.07, (spec.cabin[1] + spec.cabin[2]) / 2); bar.add(b); } c.car.body.add(bar); const door = new THREE.MeshBasicMaterial(); door.dispose(); scene.add(c.car.root); cops.push(c); placeCop(c, i);
}
function placeCop(c, i) { const t = mode.trail, x = t[i], z = t[i + 1], j = Math.min(t.length - 2, i + 6); c.v.reset(x, z, j > i ? Math.atan2(t[j] - x, t[j + 1] - z) : player.yaw); c.ti = i; c.stuck = 0; }
function copDrive(c, dt) {
  const v = c.v, p = player, t = mode.trail, d = Math.hypot(p.x - v.x, p.z - v.z); let tx, tz;
  if (d < 26) { tx = p.x + p.vx * 0.35; tz = p.z + p.vz * 0.35; c.ti = Math.max(0, t.length - 2); } // close enough to go for the car
  else { while (c.ti < t.length - 2 && Math.hypot(t[c.ti] - v.x, t[c.ti + 1] - v.z) < 7 + v.speed * 0.4) c.ti += 2; tx = t[c.ti] ?? p.x; tz = t[c.ti + 1] ?? p.z; } // otherwise follow the route the player took
  let a = Math.atan2(tx - v.x, tz - v.z) - v.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); const want = d < 26 ? p.speed + 7 : clamp(34 - Math.abs(a) * 30, 9, 44);
  c.stuck = v.speed < 1.5 && d > 9 ? c.stuck + dt : 0; const rev = c.stuck > 0.8 && c.stuck < 2.2, k = c.ctl; k.throttle = !rev && v.speed < want ? 1 : 0; k.brake = rev || v.speed > want + 4 ? 1 : 0; k.steer = clamp(a * 2.6, -1, 1) * (rev ? -1 : 1); k.hand = false;
  if (c.stuck > 3.2 || d > 260) placeCop(c, Math.max(0, t.length - 80) & ~1);
  c.acc = Math.min((c.acc || 0) + dt, 0.1); while (c.acc >= 1 / 120) { c.acc -= 1 / 120; v.step(1 / 120, k); }
  for (const h of v.hits) crumple(c.car, v.yaw, ...h); v.hits.length = 0; v.bump = v.landed = 0;
  poseV(c.car, v); const f = Math.sin(clock * 14) > 0; c.red.color.setRGB(...(f ? [9, 0.3, 0.2] : [0.25, 0.02, 0.02])); c.blue.color.setRGB(...(f ? [0.02, 0.03, 0.25] : [0.3, 0.8, 11])); c.car.M.head.emissiveIntensity = G.lamp ? 9 : 3;
  for (const o of cops) if (o !== c) { const dx = v.x - o.v.x, dz = v.z - o.v.z, l = Math.hypot(dx, dz) || 0.01; if (l < 2.6) { v.x += (dx / l) * (2.6 - l) * 0.5; v.z += (dz / l) * (2.6 - l) * 0.5; } }
}
function poseV(c, v) { pose(c, v.x, v.y, v.z, v.yaw, v.pitch, 0, 0, v.wheelRot, v.steer, v.roll); c.wheels.forEach((w, i) => { w.position.y = w.userData.base + v.wh[i].off; }); }
let flashT = 0; function flash(t, d = 1.2) { $('#msg').textContent = t; $('#msg').classList.add('on'); flashT = d; }
function respawn() {
  const o = {}; if (world.arena) { if (!demo.me.dead && player.speed < 6) { const a = Math.atan2(3000 - player.x, 3000 - player.z); player.reset(player.x + Math.sin(a) * 2, player.z + Math.cos(a) * 2, a); G.snapCam = true; } return; } if (race) { race.p.at(race.dist, o); player.reset(o.x, o.z, o.yaw); }
  else { let b = 1e9, r; for (const p of [world.paths.loop, world.paths.forest, world.paths.link]) for (let i = 0; i < p.n; i += 2) { const d = Math.hypot(p.p[i * 2] - player.x, p.p[i * 2 + 1] - player.z); if (d < b) { b = d; r = [p.p[i * 2], p.p[i * 2 + 1], p.yaw[i]]; } } player.reset(...r); }
  tracks.clear(); G.snapCam = true;
}
function raceUpdate(dt) {
  const p = race.p; if (state === 'count') { const a = Math.ceil(race.count); race.count -= dt; const b = Math.ceil(race.count); if (a !== b || !race.said) { race.said = 1; if (b > 0) { flash(String(b), 1); sound.beep(440); } } if (race.count <= 0) { state = 'drive'; flash('GO', 1); sound.beep(880, 0.4); } return; }
  if (!race.finish) race.t += dt;
  let bi = race.idx, bd = 1e9; for (let k = -12; k <= 24; k++) { const i = p.i(race.idx + k), d = Math.hypot(p.p[i * 2] - player.x, p.p[i * 2 + 1] - player.z); if (d < bd) { bd = d; bi = race.idx + k; } }
  if (!p.closed) bi = clamp(bi, 0, p.n - 1); if (bd < 34) { race.dist += (bi - race.idx) * p.step; race.idx = bi; race.off = 0; } else race.off += dt;
  if (race.off > 1.5) { $('#warn').hidden = false; } else { const o = p.at(race.dist, {}), dv = Math.cos(o.yaw - player.yaw); $('#warn').hidden = !(dv < -0.5 && player.speed > 5); }
  $('#warn').textContent = race.off > 1.5 ? 'Off the course. Press R to return.' : 'Wrong way';
  for (const r of rivals) if (!r.done && r.s >= race.end - (p.closed ? 0 : 4)) r.done = race.t;
  race.pos = 1 + rivals.filter((r) => (race.finish ? r.done && r.done < race.finish : r.s > race.dist)).length;
  const lap = clamp(Math.floor((race.dist - race.start) / p.len) + 1, 1, race.laps); if (lap > race.lap) { race.lap = lap; flash(lap === race.laps ? 'Final lap' : `Lap ${lap}`); sound.beep(660, 0.25); }
  if (!p.closed && race.dist > 500 && !race.moved) { race.moved = 1; placeArch(p.at(race.end, {})); }
  if (!race.finish && race.dist >= race.end) {
    race.finish = race.t; const key = bestKey(), old = store[key], rec = !old || race.t < old; if (rec) { store[key] = race.t; if (ghost) store[ghostKey()] = { c: carI, d: ghost.rec }; save(); }
    $('#rtitle').textContent = race.e.solo ? 'Run complete' : race.pos === 1 ? 'You won' : `Finished ${['', '1st', '2nd', '3rd', '4th', '5th', '6th'][race.pos]}`; $('#rtime').textContent = fmt(race.t); $('#rbest').textContent = rec ? 'New personal best' : `Best ${fmt(old)}`; setTimeout(() => { if (race && race.finish) $('#result').hidden = false; }, 1600); sound.beep(990, 0.6);
  }
}

// ---- input --------------------------------------------------------------------------------------
addEventListener('keydown', (e) => {
  if (e.repeat && !/Arrow|Space/.test(e.code)) return; keys[e.code] = true; if (/Arrow|Space/.test(e.code) && state !== 'menu') e.preventDefault();
  if (state === 'menu') { menuKey(e); return; }
  if (e.code === 'KeyR') respawn(); if (e.code === 'KeyQ' && world.arena) demo.swap(); if (e.code === 'KeyF' && !world.arena) { car.repair(); flash('Repaired'); } if (e.code === 'KeyC') { camMode = (camMode + 1) % 3; G.snapCam = true; }
  if (e.code === 'KeyT') { const k = Object.keys(TIMES); setTime(k[(k.indexOf(time) + 1) % k.length]); flash(TIMES[time].name); }
  if (e.code === 'Escape' || e.code === 'KeyP') pause(state !== 'pause');
});
addEventListener('keyup', (e) => { keys[e.code] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
let trigger = false; addEventListener('pointerdown', (e) => { if (e.button === 0 && world && world.arena && state === 'drive') { trigger = true; if (e.target.id === 'fire') e.preventDefault(); } }); for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, () => { trigger = false; });
const firing = () => { const gp = navigator.getGamepads && [...navigator.getGamepads()].find((g) => g && g.connected && g.buttons.length > 7); return G.fire || trigger || !!keys.KeyE || !!(gp && (gp.buttons[2].pressed || gp.buttons[5].pressed)); };
function pause(on) { if (on && state !== 'pause' && state !== 'done') { G.was = state; state = 'pause'; $('#pset').append($('#settings')); $('#pause').hidden = false; } else if (!on && state === 'pause') { state = G.was; $('#pause').hidden = true; } }
function input(dt) {
  let th = keys.KeyW || keys.ArrowUp ? 1 : 0, br = keys.KeyS || keys.ArrowDown ? 1 : 0, st = (keys.KeyA || keys.ArrowLeft ? 1 : 0) - (keys.KeyD || keys.ArrowRight ? 1 : 0), hb = !!keys.Space, an = false;
  const gp = navigator.getGamepads && [...navigator.getGamepads()].find((g) => g && g.connected && g.buttons.length > 7);
  if (gp) { const a = gp.axes[0]; if (Math.abs(a) > 0.12) { st = -Math.sign(a) * Math.pow((Math.abs(a) - 0.12) / 0.88, 1.4); an = true; } th = Math.max(th, gp.buttons[7].value); br = Math.max(br, gp.buttons[6].value); hb = hb || gp.buttons[0].pressed; }
  if (G.auto) ({ th, br, st, hb } = G.auto(dt)); // used by automated play-tests
  if (world.arena && (demo.me.dead || demo.count > 0)) { th = 0; br = 0; st = 0; hb = true; }
  if (race && race.finish) { th = 0; br = 0.5; }
  ctl.throttle = th; ctl.brake = br; ctl.hand = hb; ctl.steer = an ? st : ctl.steer + clamp(st - ctl.steer, -(st ? 4.2 : 6) * dt, (st ? 4.2 : 6) * dt);
}

// ---- frame --------------------------------------------------------------------------------------
let acc = 0, hist = [], adapt = 0;
function loop(t) { requestAnimationFrame(loop); frame(t); }
function frame(now, warm) {
  let dt = warm ? 0.016 : Math.min(0.1, Math.max(0.001, (now - last) / 1000)); const real = warm ? dt : Math.min(1, Math.max(0.001, (now - last) / 1000)); histT += real; last = now;
  if (state === 'pause') dt = 0; clock += dt; U.uTime.value = clock;
  if (state === 'drive' || state === 'count') {
    input(dt); acc = Math.min(acc + dt, 0.12);
    while (acc >= 1 / 120) { acc -= 1 / 120; if (state === 'count') { player.step(1 / 120, { throttle: 0, brake: 0, steer: ctl.steer, hand: true }); player.rpm = lerp(player.rpm, 0.2 + ctl.throttle * 0.6, 0.05); } else player.step(1 / 120, ctl); for (const r of rivals) r.step(1 / 120, state === 'drive', rivals); bumpCars(); }
    for (const r of rivals) r.draw(); if (race) { raceUpdate(dt); if (ghost && state === 'drive') ghostUpdate(); } if (mode && state === 'drive') modeUpdate(dt); effects(dt);
  }
  if (G.norender) return;
  const p = player, menu = state === 'menu';
  poseV(car, p); if (menu) car.wheels[0].rotation.y = car.wheels[1].rotation.y = 0.35; const open = world === openWorld; if (open) G.city.update(clock);
  if (dt && !world.garage) ripples(dt); if (world.garage) garage.fill(carI); else if (world.arena) { demo.draw(dt); demo.hud(dt, cam, $); } else { G.props.update(clock); G.brk.update(dt, p.x, p.z); G.floes.update(p, clock, dt, G.rip); }
  car.M.tail.emissiveIntensity = ctl.brake || ctl.hand ? 6 : 1; car.M.head.emissiveIntensity = G.lamp ? 10 : 3.5;
  camera(dt || 0.0001, menu); spray.update(dt);
  const fx2 = Math.sin(p.yaw), fz = Math.cos(p.yaw); spot.position.set(p.x + fx2 * 2, p.y + 0.75, p.z + fz * 2); spot.target.position.set(p.x + fx2 * 30, p.y - 1.2 + Math.sin(p.pitch) * 28, p.z + fz * 30); spot.intensity = G.lamp * 260;
  blobs();
  if (open) { terrain.update(cam.position.x, cam.position.z, q.detail, warm ? 400 : 2); forest.update(cam.position.x, cam.position.z, warm); }
  // keep the shadow box ahead of the camera and snapped to whole texels so shadows do not shimmer
  const ex = sun.userData.ext, tx = (2 * ex) / q.shadow; cam.getWorldDirection(tmp); tmp.y = 0; tmp.normalize().multiplyScalar(ex * 0.62).add(cam.position); tmp.y = p.y;
  tmp2.copy(G.sunD); const right = new V3(0, 1, 0).cross(tmp2).normalize(), up = tmp2.clone().cross(right), a = Math.round(tmp.dot(right) / tx) * tx, b = Math.round(tmp.dot(up) / tx) * tx, c = tmp.dot(tmp2);
  sun.target.position.set(0, 0, 0).addScaledVector(right, a).addScaledVector(up, b).addScaledVector(tmp2, c); sun.position.copy(sun.target.position).addScaledVector(tmp2, 220); R.shadowMap.needsUpdate = !!fx.shadows;
  sky.dome.material.uniforms.time.value = clock; snow.m.uniforms.c.value.copy(cam.position); snow.o.visible = spray.o.visible = !!fx.particles && !world.garage;
  R.info.reset(); scene.updateMatrixWorld(); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  lakes.render(cam, [snow.o, spray.o, tracks.o, G.blob]); R.setRenderTarget(post.main); R.clear(); R.render(scene, cam);
  if (camMode !== 2 || menu) { if (dynAt.distanceToSquared(car.root.position) > 900) G.dyn.full = true; dynAt.copy(car.root.position); G.dyn.update(p.x, p.y + 0.8, p.z, [car.root, snow.o, spray.o, tracks.o, G.blob], [...forest.meshes.flat()]); }
  const lp = spot.position, ld = tmp.copy(spot.target.position).sub(lp).normalize(); post.render(cam, sun, G.look || TIMES[time], { sunD: G.sunD, time: clock, dt: real, lp, ld, lampI: G.lamp * 0.5, speed: menu ? 0 : clamp(p.speed / 90) });
  sound.update(p, ctl.throttle, state === 'drive' || state === 'count'); if (!menu) hud(dt);
  if (!warm) { hist.push(real); if (hist.length > 40 || (histT > 3 && hist.length > 8)) { const m = hist.slice().sort((x, y) => x - y)[hist.length >> 1]; fps = 1 / m; hist = []; histT = 0; if (document.visibilityState === 'visible' && !G.lock && qk !== 'low' && !G.told && (slow = m > 1 / 15 ? slow + 1 : 0) >= 3) { G.told = true; $('#slow').hidden = false; } $('#fps').textContent = `${Math.round(fps)} fps`; if (document.visibilityState === 'visible' && !G.lock) { adapt = m > 1 / 28 ? adapt - 1 : m < 1 / 50 ? adapt + 1 : 0; if (adapt <= -2 && dyn > 0.6) { scaleTo(Math.max(0.6, dyn - 0.12)); adapt = 0; } else if (adapt >= 5 && dyn < 1) { scaleTo(Math.min(1, dyn + 0.08)); adapt = 0; } } } }
}
const bm = new THREE.Matrix4(), one = new V3();
function blobs() { let n = 0; const put = (c, x, z, yaw, y) => { const g = world.ground(x, z, {}), k = 1 - clamp((y - g.h) / 1.5); bm.compose(tmp.set(x, Math.max(g.h, y) * 1 + 0.03, z), qa.copy(c.root.quaternion), one.set(c.spec.W * 1.25 * k + 0.01, 1, c.spec.L * 1.12 * k + 0.01)); G.blob.setMatrixAt(n++, bm); }; put(car, player.x, player.z, player.yaw, player.y); if (world.arena) for (const f of demo.f) if (f.ai) put(f.car, f.v.x, f.v.z, f.v.yaw, f.v.y); for (const c of cops) put(c.car, c.v.x, c.v.z, c.v.yaw, c.v.y); for (const r of rivals) if (n < 12) put(r.car, r.x, r.z, r.yaw, r.y); G.blob.count = n; G.blob.instanceMatrix.needsUpdate = true; }
// Car against car: three circles along each body, both sides get the same shove and the same dent.
const RIB = [1.4, 0, -1.4]; function clash(a, b) {
  const X = b.x - a.x, Z = b.z - a.z; if (X * X + Z * Z > 25 || Math.abs(a.y - b.y) > 1.6) return 0; const as = Math.sin(a.yaw), ac = Math.cos(a.yaw), bs = Math.sin(b.yaw), bc = Math.cos(b.yaw); let D = 1.9, N = null;
  for (const p of RIB) for (const r of RIB) { const dx = a.x + as * p - b.x - bs * r, dz = a.z + ac * p - b.z - bc * r, d = Math.hypot(dx, dz) || 0.01; if (d < D) { D = d; N = [dx / d, dz / d, p, r]; } } if (!N) return 0;
  const [nx, nz, p, r] = N, k = (1.9 - D) / 2; a.x += nx * k; a.z += nz * k; b.x -= nx * k; b.z -= nz * k; const vx = a.vx, vz = a.vz, j = a.impulse(nx, nz, p, -0.35, as, ac, b.vx, b.vz); b.impulse(-nx, -nz, r, -0.35, bs, bc, vx, vz);
  if (j > 1.5) { a.hits.push([as * p - nx * 0.95, ac * p - nz * 0.95, nx, nz, j, 0]); b.hits.push([bs * r + nx * 0.95, bc * r + nz * 0.95, -nx, -nz, j, 0]); } return j;
}
function bumpCars() {
  for (const c of cops) clash(player, c.v); const L = rivals.filter((r) => !r.far); for (let i = 0; i < L.length; i++) { clash(player, L[i].ph); for (let k = i + 1; k < L.length; k++) clash(L[i].ph, L[k].ph); }
}
// world-space contact (offset from the car centre) -> dent in that car's bodywork
function crumple(c, yaw, ox, oz, nx, nz, v, tall) { const s = Math.sin(yaw), k = Math.cos(yaw); return c.dent(ox * k - oz * s, tall ? 0.6 : 0.58, ox * s + oz * k, nx * k - nz * s, nx * s + nz * k, v, tall); }
function effects(dt) {
  for (const h of player.hits) if (crumple(car, player.yaw, ...h)) for (let i = 0; i < 10; i++) spray.emit(player.x + h[0], player.y + 0.6, player.z + h[1], h[2] * 3 + (Math.random() - 0.5) * 6, 1.5 + Math.random() * 3, h[3] * 3 + (Math.random() - 0.5) * 6, 0.18, 0.8, 0.7);
  player.hits.length = 0;
  const p = player, sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), rnd = () => Math.random() - 0.5;
  if (p.bump > 0.05) { shake = Math.max(shake, p.bump); sound.thump(p.bump); for (let i = 0; i < 14 * p.bump; i++) spray.emit(p.x + rnd() * 2, p.y + 0.8, p.z + rnd() * 2, rnd() * 7, 2 + Math.random() * 3, rnd() * 7, 0.5, 0.7, 0.8); p.bump = 0; }
  if (p.landed) { shake = Math.max(shake, p.landed * 0.7); for (let i = 0; i < 18; i++) spray.emit(p.x + rnd() * 2, p.y + 0.2, p.z + rnd() * 3.5, p.vx * 0.5 + rnd() * 6, 1 + Math.random() * 2, p.vz * 0.5 + rnd() * 6, 0.7, 0.55, 0.9); p.landed = 0; }
  for (let k = 0; k < 4; k++) {
    const w = p.wh[k], s = k % 2 ? -1 : 1, x = w.x, z = w.z, down = w.n > 0.3 && !p.air, sl = clamp(w.slip, 0, 1.3), wet = w.surf === 3, dark = wet ? 0 : w.surf === 0 ? sl * 0.85 : w.surf === 1 ? 0.26 + sl * 0.2 : 0.12 + sl * 0.4;
    tracks.add(k, x, w.h, z, cy, -sy, dark, down && p.speed > 0.6 && dark > 0.06, w.surf, p.s.tw * (w.surf === 1 ? 0.62 : 0.5));
    if (k < 2 && w.slip < 0.3 && !wet) continue; // front tyres only throw snow when they slide
    const amt = !down ? 0 : (wet ? p.speed * 0.05 : w.surf === 1 ? p.speed * 0.022 : p.speed * 0.0045) + sl * p.speed * 0.014 + (k > 1 ? p.wspin * 1.1 : 0); let n = amt * dt * 60; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
    for (let i = 0; i < Math.min(n, 4); i++) spray.emit(x + rnd() * 0.4, w.h + 0.12, z + rnd() * 0.4, p.vx * 0.42 + rnd() * 2.6 + cy * s * (p.slip * 3 + (wet ? 1.5 + p.speed * 0.12 : 0)), 1.1 + Math.random() * (1.4 + p.speed * 0.035), p.vz * 0.42 + rnd() * 2.6 - sy * s * (p.slip * 3 + (wet ? 1.5 + p.speed * 0.12 : 0)), 0.35 + Math.random() * 0.5, w.surf === 0 ? 0.24 : 0.42, 0.5 + Math.random() * 0.6);
  }
  if (G.lamp || Math.random() < 0.3) if (p.speed < 14 && Math.random() < dt * 14) spray.emit(p.x - sy * p.s.L / 2, p.y + 0.3, p.z - cy * p.s.L / 2, p.vx - sy * 0.8, 0.9, p.vz - cy * 0.8, 0.16, 0.16, 1.1);
  for (const r of rivals) if (r.v > 8 && Math.random() < dt * 22 && Math.hypot(r.x - p.x, r.z - p.z) < 90) spray.emit(r.x - Math.sin(r.yaw) * 1.8 + rnd() * 1.5, r.y + 0.15, r.z - Math.cos(r.yaw) * 1.8 + rnd() * 1.5, Math.sin(r.yaw) * r.v * 0.4, 1.4, Math.cos(r.yaw) * r.v * 0.4, 0.6, 0.3, 0.9);
}
const dynAt = new V3(1e6, 0, 0);
// Wheels, the car's nose and stray drips all push on the water
function ripples(dt) {
  const p = player, r = G.rip, sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), k = Math.min(1, p.speed / 14);
  if (p.speed > 0.4) { for (let i = 0; i < 4; i++) if (p.wh[i].surf === 3) r.drop(p.wh[i].x, p.wh[i].z, 0.5, -0.012 - 0.03 * k); const d = p.s.L * 0.42; if (poolD(p.x + sy * d, p.z + cy * d) > 1) { r.drop(p.x + sy * (d + 0.4), p.z + cy * (d + 0.4), 1.1, 0.05 * k); r.drop(p.x - sy * d, p.z - cy * d, 1.1, -0.03 * k); } }
  if (Math.random() < dt * 5) { const x = p.x + (Math.random() - 0.5) * 50, z = p.z + (Math.random() - 0.5) * 50; if (poolD(x, z) > 1) r.drop(x, z, 0.45, 0.09); }
  r.update(p.x, p.z, dt);
}
let drag = 0, dragX = null; addEventListener('pointerdown', (e) => { if (state === 'menu' && e.target.id === 'view') dragX = e.clientX; }); addEventListener('pointermove', (e) => { if (dragX !== null) { drag -= (e.clientX - dragX) * 0.006; dragX = e.clientX; } }); addEventListener('pointerup', () => { dragX = null; });
function camera(dt, menu) {
  if (G.eye) { const e = G.eye; cam.position.set(...e.p); cam.lookAt(...e.t); cam.fov = e.f || 40; cam.updateProjectionMatrix(); return; } // fixed view for tests
  const p = player, sp = p.speed || 0;
  if (menu) {
    const inG = world.garage, wide = innerWidth > 700; orbit += inG ? 0 : dt * 0.07; const a = inG ? 0.12 + Math.sin(clock * 0.16) * 0.2 + drag : orbit + drag, r = inG ? 7.1 : 6.4 + Math.sin(orbit * 0.7) * 0.4;
    tmp.set(p.x + Math.sin(a) * r, inG ? 1.35 : 0, p.z + Math.cos(a) * r); if (inG) tmp.z = clamp(tmp.z, GZ - 4.6, GZ + 8.6); else tmp.y = Math.max(p.y + 1.15, world.ground(tmp.x, tmp.z, {}).h + 0.7);
    const k = wide ? (inG ? 1.05 : 1.25) : 0; tmp2.set(p.x - Math.cos(a) * k, p.y + (wide ? 0.5 : 1.3), p.z + Math.sin(a) * k); const s = G.snapCam ? 1 : Math.min(1, dt * 5); camP.lerp(tmp, s); camT.lerp(tmp2, s); G.snapCam = false;
    cam.position.copy(camP); cam.lookAt(camT); cam.fov = 46; cam.updateProjectionMatrix(); return;
  }
  const dir = sp > 5 && p.vF > 0 ? Math.atan2(p.vx, p.vz) : p.yaw; let dy = Math.atan2(Math.sin(dir - p.yaw), Math.cos(dir - p.yaw)); const back = keys.KeyB ? Math.PI : 0, want = p.yaw + clamp(dy, -0.7, 0.7) * 0.6; dy = Math.atan2(Math.sin(want - camYaw), Math.cos(want - camYaw)); camYaw = G.snapCam ? p.yaw : camYaw + dy * Math.min(1, dt * 5.5);
  const y = camYaw + back, sy = Math.sin(y), cy = Math.cos(y); shake *= Math.exp(-5 * dt); const jit = shake * 0.22 + (p.surf === 1 ? sp * 0.00035 : 0) * (dt > 0.001 ? 1 : 0);
  if (camMode === 2) { tmp.set(0, p.s.H * 0.86, 0.55).applyEuler(car.root.rotation).add(car.root.position); cam.position.copy(tmp); const Y = p.yaw + back; tmp.add(tmp2.set(Math.sin(Y), Math.sin(p.pitch) - 0.06, Math.cos(Y))); cam.up.set(0, 1, 0); cam.lookAt(tmp); }
  else { const D = camMode ? 8.2 : 5.7 + sp * 0.012, H = camMode ? 2.9 : 1.75; tmp.set(p.x - sy * D, p.y + H, p.z - cy * D); const g = world.ground(tmp.x, tmp.z, {}).h + 0.6; if (tmp.y < g) tmp.y = g; if (G.snapCam) camT.y = tmp.y; camT.y = lerp(camT.y, tmp.y, Math.min(1, dt * 7)); for (let i = 0; i < 8 && world.inBuilding(tmp.x, tmp.z, 0.5); i++) { tmp.x = lerp(tmp.x, p.x, 0.14); tmp.z = lerp(tmp.z, p.z, 0.14); } cam.position.set(tmp.x, Math.max(camT.y, g), tmp.z); tmp2.set(p.x + sy * 4, p.y + 0.95, p.z + cy * 4); cam.lookAt(tmp2); }
  cam.position.x += (Math.random() - 0.5) * jit; cam.position.y += (Math.random() - 0.5) * jit; cam.rotateZ(clamp(p.r, -1, 1) * 0.012); const f = (camMode === 2 ? 70 : 56) + clamp(sp / 80) * 20; cam.fov = G.snapCam ? f : lerp(cam.fov, f, Math.min(1, dt * 3)); cam.updateProjectionMatrix(); G.snapCam = false;
  if (post) post.first = post.first || warpCheck();
}
const lastCam = new V3(); function warpCheck() { const w = lastCam.distanceToSquared(cam.position) > 400; lastCam.copy(cam.position); return w; }

// ---- interface ----------------------------------------------------------------------------------
let hudT = 0; function hud(dt) {
  if (flashT > 0 && (flashT -= dt) <= 0) $('#msg').classList.remove('on'); hudT += dt; if (hudT < 0.05) return; hudT = 0; const p = player;
  $('#kmh').textContent = Math.round(p.speed * 3.6); $('#gear').textContent = p.gear || 'R'; $('#rev').style.transform = `scaleX(${p.rpm})`; $('#dmg').textContent = car.damage > 0.01 ? `Damage ${Math.round(car.damage * 100)}%` : ''; $('#rev').classList.toggle('hot', p.rpm > 0.88); $('#surf').textContent = p.air ? 'Airborne' : ['Asphalt', 'Snow', 'Ice', 'Water'][p.surf];
  if (race) { $('#pos').textContent = race.pos || 6; $('#lap').textContent = race.laps > 1 ? `Lap ${race.lap} of ${race.laps}` : `${Math.round(clamp((race.dist - race.start) / (race.end - race.start)) * 100)}% complete`; $('#rt').textContent = fmt(race.t); } else $('#warn').hidden = true;
  if (world.arena) { const c = $('#map'), g = c.getContext('2d'); demo.map(g, c.width); arrow(g, c.width); return; }
  const c = $('#map'), g = c.getContext('2d'), n = c.width, z = 0.62, k = 256 / SIZE; g.save(); g.clearRect(0, 0, n, n); g.beginPath(); g.arc(n / 2, n / 2, n / 2 - 1, 0, 7); g.clip(); g.translate(n / 2, n * 0.62); g.rotate(p.yaw + Math.PI); g.scale(z / k * 0.25, z / k * 0.25); g.translate(-(p.x + HALF) * k, -(p.z + HALF) * k); g.drawImage(G.map, 0, 0);
  if (race) { g.strokeStyle = '#ff5a1f'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < race.p.n; i += 3) g.lineTo((race.p.p[i * 2] + HALF) * k, (race.p.p[i * 2 + 1] + HALF) * k); if (race.p.closed) g.closePath(); g.stroke(); }
  for (const r of rivals) { g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 0.8; g.beginPath(); g.arc((r.x + HALF) * k, (r.z + HALF) * k, 2.3, 0, 7); g.fill(); g.stroke(); } g.restore();
  arrow(g, n);
}
function arrow(g, n) {
  g.fillStyle = '#ff5a1f'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(n / 2, n * 0.62 - 10); g.lineTo(n / 2 + 7, n * 0.62 + 8); g.lineTo(n / 2 - 7, n * 0.62 + 8); g.closePath(); g.fill(); g.stroke();
}
const bestKey = () => (event === 'trial' && mapK !== 'forest' ? `best_trial_${mapK}` : `best_${event}`), ghostKey = () => (mapK === 'forest' ? 'ghost' : `ghost_${mapK}`);
function bestText() { const v = event === 'demo' ? store.best_kills && `${store.best_kills} wrecked` : event === 'drift' ? store.best_score && `${store.best_score} points` : store[bestKey()] && fmt(store[bestKey()]); return v && event !== 'free' && event !== 'chase' ? `Best ${v}` : ''; }
// ---- menu: one list at a time, like a console game
function choose(m, k) { modeK = m; const L = MODES[m].maps; mapK = L.includes(k) ? k : L[0]; event = m === 'race' ? mapK : m; store.mode = modeK; store.map = mapK; save(); if (state === 'menu') paintMenu(); }
function pickMap(k) { choose(MODES[modeK].maps.includes(k) ? modeK : k === 'arena' ? 'demo' : 'race', k); }
const TITLES = { home: 'Frostline', modes: 'Modes', maps: 'Maps', cars: 'Garage', settings: 'Settings' };
function view(v) {
  viewK = v; $$('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== v; }); $('#title').textContent = TITLES[v]; $('#back').hidden = v === 'home'; $('#menu').dataset.view = v; $('#go').hidden = v === 'home' || v === 'settings'; $('#go').textContent = flow && v !== 'cars' ? 'Next' : 'Start race'; if (!flow || v === 'cars') $('#go').textContent = modeK === 'race' ? 'Start race' : `Start ${MODES[modeK].name.toLowerCase()}`;
  if (v === 'cars') parkInside(); else if (world.garage || !G.spot || v === 'home') { if (world !== openWorld || !G.home) parkOutside(); G.home = true; } attachKit(car, modeK === 'demo' && v !== 'cars' ? kit : null); paintMenu(); const f = $(`[data-panel=${v}] [aria-pressed=true]`) || $(`[data-panel=${v}] button`); if (f) f.focus({ preventScroll: true });
}
function paintMenu() {
  $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === modeK)); $$('[data-map]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.map === mapK); b.classList.toggle('off', !MODES[modeK].maps.includes(b.dataset.map)); });
  $('#modetext').textContent = MODES[modeK].text; $$('.best').forEach((e) => { e.textContent = bestText(); }); $('#maptext').textContent = MAPS[mapK].text; $('#kits').hidden = modeK !== 'demo'; $('#sum').textContent = `${MODES[modeK].name}, ${MAPS[mapK].name}, ${CARS[carI].name}`; if (viewK !== 'home' && viewK !== 'settings' && !(flow && viewK !== 'cars')) $('#go').textContent = modeK === 'race' ? 'Start race' : `Start ${MODES[modeK].name.toLowerCase()}`;
}
function goBack() { if (viewK === 'home') return; const F = ['modes', 'maps', 'cars'], i = F.indexOf(viewK); if (flow && i > 0) view(F[i - 1]); else { flow = false; view('home'); } }
function goNext() { const F = ['modes', 'maps', 'cars'], i = F.indexOf(viewK); if (flow && i < 2) view(F[i + 1]); else startEvent(event); }
function menuKey(e) {
  if (e.code === 'Escape' || e.code === 'Backspace') { goBack(); return; } const L = [...$$(`[data-panel=${viewK}] button`), $('#go')].filter((b) => b.offsetParent), i = L.indexOf(document.activeElement); let d = { ArrowUp: -1, KeyW: -1, ArrowDown: 1, KeyS: 1 }[e.code] || 0; const s = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }[e.code] || 0;
  if (s && viewK === 'cars') { e.preventDefault(); stepCar(s); return; } if (viewK === 'maps' && s) d = s; if (!d || !L.length) return; e.preventDefault(); const b = L[(i + d + L.length) % L.length]; b.focus(); if (b.dataset.mode || b.dataset.map || b.dataset.car) b.click();
}
function pickCar(i) { if (i === carI && car) return; carI = i; colI = -1; setCar(); if (world.garage) parkInside(); showCar(); paintMenu(); }
function stepCar(d) { pickCar(ORDER[(ORDER.indexOf(carI) + d + ORDER.length) % ORDER.length]); }
function showKits() { $('#kits .row').innerHTML = Object.entries(KITS).map(([k, v]) => `<button data-kit="${k}" aria-pressed="${k === kit}">${v.name}</button>`).join(''); $('#kits p').textContent = KITS[kit].text; $$('[data-kit]').forEach((b) => { b.onclick = () => { kit = store.kit = b.dataset.kit; save(); attachKit(car, kit); showKits(); }; }); }
function showCar() {
  const c = CARS[carI], T = Math.max(...CARS.map((c) => c.top)), A = Math.max(...CARS.map((c) => c.acc)); $('#cname').textContent = c.name; $('#ckind').textContent = c.kind; const S = [['Top speed', c.top / T, `${Math.round(c.top * 3.6)} km/h`], ['Acceleration', c.acc / A, ''], ['Road grip', (c.grip - 0.7) / 0.52, ''], ['Ice grip', c.ice / 1.4, '']]; $('#stats').innerHTML = S.map(([n, v, t]) => `<div><span>${n}</span><em><u style="transform:scaleX(${clamp(v)})"></u></em><small>${t}</small></div>`).join(''); $$('[data-col]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.col === colI));
  $('#classes').innerHTML = CLASSES.map((k) => `<button data-cls="${k}" aria-pressed="${k === c.cls}">${k}</button>`).join(''); $$('[data-cls]').forEach((b) => { b.onclick = () => pickCar(ORDER.find((i) => CARS[i].cls === b.dataset.cls)); });
  $('#carlist').innerHTML = ORDER.filter((i) => CARS[i].cls === c.cls).map((i) => `<button data-car="${i}" aria-pressed="${i === carI}">${CARS[i].name}</button>`).join(''); $$('[data-car]').forEach((b) => { b.onclick = () => { const i = +b.dataset.car; pickCar(i); const n = $(`[data-car="${i}"]`); if (n) n.focus(); }; });
}
// map cards: terrain sampled from the real height field, with the route drawn on top
function thumb(k) {
  const w = 256, h = 144, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), W = openWorld; if (k === 'arena') { g.fillStyle = '#28303a'; g.fillRect(0, 0, w, h); g.translate(w / 2, h / 2); g.scale(0.92, 0.92); for (let i = 0; i < 5; i++) { g.strokeStyle = i % 2 ? '#59636e' : '#a2442a'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 88 - i * 6, 0, 7); g.stroke(); } g.fillStyle = '#737c86'; g.beginPath(); g.arc(0, 0, 62, 0, 7); g.fill(); g.fillStyle = '#d8b48e'; for (const b of demo.w.boxes) g.fillRect(b.x0 * 0.9, b.z0 * 0.9, b.w, b.d); return c; }
  const p = W.paths[k]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < p.n; i++) { x0 = Math.min(x0, p.p[i * 2]); x1 = Math.max(x1, p.p[i * 2]); z0 = Math.min(z0, p.p[i * 2 + 1]); z1 = Math.max(z1, p.p[i * 2 + 1]); } const s = Math.max((x1 - x0) / w, (z1 - z0) / h) * 1.22, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, X = (x) => (x - cx) / s + w / 2, Z = (z) => (z - cz) / s + h / 2, im = g.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = (i - w / 2) * s + cx, z = (j - h / 2) * s + cz; if (Math.abs(x) > HALF - 12 || Math.abs(z) > HALF - 12) { im.data.set([58, 68, 80, 255], (j * w + i) * 4); continue; } const y = W.raw(x, z), l = (W.raw(x - 10, z - 10) - W.raw(x + 10, z + 10)) * 3, f = W.dens[clamp(Math.round((z + HALF) / 4), 0, GN - 1) * GN + clamp(Math.round((x + HALF) / 4), 0, GN - 1)] / 255; im.data.set(y < 0 ? [70, 132, 156, 255] : [clamp(150 - l - f * 88, 24, 235), clamp(162 - l - f * 72, 34, 240), clamp(176 - l - f * 84, 40, 246), 255], (j * w + i) * 4); } g.putImageData(im, 0, 0);
  g.fillStyle = '#4c545e'; g.fillRect(X(CITY.x0), Z(CITY.z0), (CITY.x1 - CITY.x0) / s, (CITY.z1 - CITY.z0) / s); g.fillStyle = '#c4b5a3'; for (const b of W.boxes) if (b.solid) g.fillRect(X(b.x0), Z(b.z0), (b.x1 - b.x0) / s, (b.z1 - b.z0) / s);
  const line = (q, n, cl, c, lw) => { g.strokeStyle = c; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < n; i++) g.lineTo(X(q[i * 2]), Z(q[i * 2 + 1])); if (cl) g.closePath(); g.stroke(); }; for (const r of W.roads) line(r.a, r.n, r.closed, '#2b3038', 2); line(p.p, p.n, p.closed, '#101419', 6); line(p.p, p.n, p.closed, '#ff5a1f', 3.4); g.fillStyle = '#fff'; g.beginPath(); g.arc(X(p.p[0]), Z(p.p[1]), 4, 0, 7); g.fill(); return c;
}
function buildUI() {
  modeK = MODES[store.mode] ? store.mode : 'race'; choose(modeK, MAPS[store.map] ? store.map : 'city'); showKits();
  $('#modes').innerHTML = Object.entries(MODES).map(([k, m]) => `<button data-mode="${k}">${m.name}</button>`).join(''); $$('[data-mode]').forEach((b) => { b.onclick = () => { choose(b.dataset.mode, mapK); attachKit(car, modeK === 'demo' ? kit : null); }; b.ondblclick = goNext; });
  $('#maps').innerHTML = Object.entries(MAPS).map(([k, m]) => `<button data-map="${k}"><span>${m.name}</span></button>`).join(''); $$('[data-map]').forEach((b) => { b.prepend(thumb(b.dataset.map)); b.onclick = () => pickMap(b.dataset.map); b.ondblclick = goNext; });
  $('#m-start').onclick = () => startEvent(event); $('#m-new').onclick = () => { flow = true; view('modes'); }; $$('[data-goto]').forEach((b) => { b.onclick = () => { flow = false; view(b.dataset.goto); }; }); $('#back').onclick = goBack; $('#go').onclick = goNext; $('#prev').onclick = () => stepCar(-1); $('#next').onclick = () => stepCar(1);
  $('#colors').innerHTML = COLORS.map((c, i) => `<button data-col="${i}" aria-label="Paint ${i + 1}" style="background:#${c.toString(16).padStart(6, '0')}"></button>`).join(''); $$('[data-col]').forEach((b) => { b.onclick = () => { colI = +b.dataset.col; car.M.paint.color.set(COLORS[colI]); store.color = colI; save(); showCar(); }; });
  $$('.times').forEach((el) => { el.innerHTML = Object.entries(TIMES).map(([k, t]) => `<button data-time="${k}">${t.name}</button>`).join(''); }); $$('[data-time]').forEach((b) => { b.onclick = () => setTime(b.dataset.time); b.setAttribute('aria-pressed', b.dataset.time === time); });
  $('#slowno').onclick = () => { $('#slow').hidden = true; }; $('#slowyes').onclick = () => $('[data-q=low]').click();
  $('#quality').innerHTML = Object.entries(QUALITY).map(([k, v]) => `<button data-q="${k}" aria-pressed="${k === qk}">${v.name}</button>`).join(''); $$('[data-q]').forEach((b) => { b.onclick = () => { store.quality = b.dataset.q; save(); location.search = ''; if (!location.search) location.reload(); }; });
  const names = { reflections: 'Planar reflections', dynamic: 'Live car reflections', ripples: 'Water ripples', shadows: 'Soft shadows', sss: 'Subsurface scattering', normals: 'Normal maps', particles: 'Particles', ao: 'Ambient occlusion', vol: 'Volumetric light', blur: 'Motion blur', bloom: 'Bloom', grade: 'Colour grading' };
  $('#fx').innerHTML = Object.entries(names).map(([k, n]) => `<label><input type="checkbox" data-fx="${k}" checked>${n}</label>`).join(''); $$('[data-fx]').forEach((i) => { i.onchange = () => setFx(i.dataset.fx, i.checked ? 1 : 0); });
  $('#resume').onclick = () => pause(false); $('#restart').onclick = () => startEvent(event); $('#quit').onclick = toMenu; $('#again').onclick = () => startEvent(event); $('#rmenu').onclick = toMenu; showCar();
}
function setFx(k, v) { fx[k] = v; if (k in post.on) post.on[k] = v; if (k === 'reflections') { lakes.on = !!v; U.uRefl.value = v; lakes.dirty = true; } if (k === 'dynamic') G.dyn.on = !!v; if (k === 'ripples') G.rip.on = !!v; if (k === 'sss') U.uSSS.value = v; if (k === 'normals') U.uNrm.value = v; if (k === 'shadows') { sun.castShadow = !!v; } }
window.modeState = () => ({ mode, cops: cops.map((c) => [c.v.x | 0, c.v.z | 0, +c.v.speed.toFixed(1)]), ghost: ghost && { n: ghost.n, play: !!ghost.play } });
window.game = { G, startEvent, setTime, toMenu, setFx, frame, scaleTo, get s() { return { modeK, mapK, viewK, garage, player, car, race, rivals, fps, dyn, qk, info: R.info, cam, world, terrain, lakes, forest, state, demo, ctl, post, R }; }, view, setCar: (i) => { carI = i; colI = -1; setCar(); if (world.garage) parkInside(); showCar(); }, orbit: (o) => { orbit = o; }, camMode: (m) => { camMode = m; } };
init().catch((e) => { console.error(e); $('#loadtext').textContent = `Could not start: ${e.message}. The game needs a browser with WebGL 2.`; });
