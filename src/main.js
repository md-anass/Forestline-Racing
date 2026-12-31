// Start-up and the frame loop.
import * as THREE from 'three';
import { $, $$, G, ORDER, V3, ctl, fx, game, save, sound, step, store, tmp, tmp2 } from './state.js';
import { QUALITY } from './config.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { U, installAir, installSoftShadows, patch, installSharpTextures } from './shared.js';
import { loadPhotos } from './photo.js';
import { makeTextures } from './textures.js';
import { World } from './world.js';
import { Lakes, Terrain } from './terrain.js';
import { Forest, props } from './forest.js';
import { Glow } from './glow.js';
import { City } from './city.js';
import { Props } from './props.js';
import { Floes, Ripples } from './water.js';
import { clamp, lerp, rng } from './noise.js';
import { CarReflections } from './reflect.js';
import { Sky, TIMES } from './sky.js';
import { Snowfall, Spray, Tracks, Chips } from './particles.js';
import { Post } from './post.js';
import { Breaks } from './breaks.js';
import { Bits } from './bits.js';
import { Demolition } from './arena.js';
import { CARS, COLORS, cacheInfo, makeCar } from './cars.js';
import { Vehicle } from './physics.js';
import { bumpCars, crumple, poseV } from './drivers.js';
import { Solids } from './solids.js';
import { Debris } from './debris.js';
import { Cull } from './cull.js';
import { env } from './ai.js';
import { drawMap, flash, hud, driftStep } from './hud.js';
import { demoDone, ghostUpdate, modeUpdate } from './modes.js';
import { Garage } from './garage.js';
import { buildUI, setFx, showCar, view } from './menu.js';
import { parkInside, raceUpdate, startEvent, toMenu } from './race.js';
import { attachKit } from './kits.js';
import { mine, openBuilds, owned, specOf } from './build.js';
import { dynoStep, shopTab } from './shop.js';
import { BEAM } from './parts.js';
import { input } from './input.js';
import { blobs, dynAt, effects, ripples } from './effects.js';
import { aboard, after, before, camera, nextView } from './camera.js';
import { VIEWS } from './views.js';
import { pace, stunt } from './stunt.js';

export async function init() {
  await step('Starting the renderer', 0.05);
  game.R = new THREE.WebGLRenderer({ canvas: $('#view'), antialias: false, powerPreference: 'high-performance' }); game.R.debug.onShaderError = refused;
  game.R.outputColorSpace = THREE.LinearSRGBColorSpace; game.R.toneMapping = THREE.NoToneMapping; game.R.info.autoReset = false;
  const gl = (G.gl = game.R.getContext()), ext = gl.getExtension('WEBGL_debug_renderer_info'), gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '';
  const url = new URLSearchParams(location.search).get('q');
  game.qk = url || store.quality || (/Intel.*(HD|UHD)|SwiftShader|Basic Render|Mali|Adreno/i.test(gpu) ? 'low' : /RTX|RX [67]/i.test(gpu) ? 'high' : 'medium'); if (!QUALITY[game.qk]) game.qk = 'medium'; game.q = QUALITY[game.qk];
  installSoftShadows(game.q.taps, game.qk !== 'low'); installAir(); if (game.q.tsr) installSharpTextures(Math.min(0, Math.log2(game.q.scale)) * 0.85);
  game.scene = new THREE.Scene(); game.scene.fog = new THREE.FogExp2(0xffffff, 0.0005); game.cam = new THREE.PerspectiveCamera(58, 1, 0.3, 5200);
  await step('Painting snow, rock, ice and asphalt', 0.15); await step('Unpacking photo textures and skies', 0.18); const photo = await loadPhotos(); G.hdr = photo ? photo.hdr : {}; game.T = makeTextures(photo); for (const t of new Set(Object.values(game.T).flatMap((x) => (x.isTexture ? [x] : Object.values(x).filter((y) => y && y.isTexture))))) if (t.anisotropy > 1) t.anisotropy = game.q.aniso;
  await step('Raising mountains and freezing lakes', 0.35); game.world = new World();
  await step('Planting the forest', 0.55); game.world.scatter();
  await step('Building terrain', 0.65); game.terrain = new Terrain(game.scene, game.world, game.T); game.lakes = new Lakes(game.R, game.scene, game.world, game.T, U); if (game.qk === 'low') game.lakes.half = 45;
  game.forest = new Forest(game.R, game.scene, game.world, game.T, game.q); game.forest.near = game.q.near; game.forest.far = game.q.far; props(game.scene, game.world, game.T, G); G.city = new City(game.scene, game.world, game.T, photo); await step('Raising pylons, turbines and jetties', 0.72); G.props = new Props(game.scene, game.world, game.q.detail); G.rip = new Ripples(game.R, U, game.q.rip); G.floes = new Floes(game.scene, G.props.mat, rng(5)); G.dyn = new CarReflections(game.R, game.scene, U, game.q.cube, game.q.rate); G.open = game.scene.children.slice(); await step('Building the demolition arena', 0.76); game.openWorld = game.world;
  await step('Lighting the sky', 0.8);
  game.sky = new Sky(game.R, game.scene); game.sun = new THREE.DirectionalLight(0xffffff, 3); game.sun.castShadow = true; game.sun.shadow.mapSize.set(game.q.shadow, game.q.shadow); game.sun.shadow.bias = -0.0012; game.sun.shadow.normalBias = 0.05;
  const s = (game.sun.userData.ext = game.qk === 'low' ? 48 : 64); Object.assign(game.sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 420 }); game.scene.add(game.sun, game.sun.target);
  game.R.shadowMap.enabled = true; game.R.shadowMap.type = THREE.PCFSoftShadowMap; game.R.shadowMap.autoUpdate = false;
  game.spot = new THREE.SpotLight(0xf4f1e6, 0, 130, 0.9, 1, 0.5); game.scene.add(game.spot, game.spot.target);
  game.snow = new Snowfall(game.scene, game.q.snow); game.spray = new Spray(game.scene, game.T.puff, game.qk === 'low' ? 220 : 420); game.tracks = new Tracks(game.scene); game.post = new Post(game.R, game.q);
  G.blob = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: game.T.blob, blending: THREE.MultiplyBlending, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }), 12); G.blob.frustumCulled = false; G.blob.renderOrder = 54; G.blob.count = 0; game.scene.add(G.blob);
  G.gates = new THREE.InstancedMesh(markerGeo(), markerMat(), 120); G.gates.count = 0; G.gates.frustumCulled = false; game.scene.add(G.gates);
  G.arch = arch(); G.arch.visible = false; game.scene.add(G.arch); const had = game.scene.children.length; G.brk = new Breaks(game.scene, game.world, G.city, G.props, G.gates, { spray: game.spray, sound, bits: (G.bits = new Bits(game.scene, game.T.bough, game.qk === 'low')), forest: game.forest, eye: () => game.cam.position, cars: () => [game.player, ...game.rivals.map((r) => r.ph), ...game.cops.map((q) => q.v)] }); G.solids = new Solids(game.scene, game.world, G.props.parked); G.open.push(...game.scene.children.slice(had).filter((o) => o !== G.brk.sp && !G.bits.pools.some((q) => q.o === o))); /* they belong to the open world and are hidden with it */ G.debris = new Debris(game.scene); G.glow = new Glow(game.scene); G.chips = new Chips(game.scene); G.cull = new Cull(game.scene.children, 95, game.q.see); const br = G.brk.reset.bind(G.brk); G.brk.reset = () => { br(); G.solids.reset(); G.debris.clear(); G.chips.clear(); };
  game.demo = new Demolition({ scene: game.scene, T: game.T, U, CARS, COLORS, makeCar, Vehicle, poseV, crumple, sound, flash, shake: (v) => { game.shake = Math.max(game.shake, v); }, snap: () => { G.snapCam = true; game.tracks.clear(); }, done: demoDone });
  openBuilds(); await step('Opening the garage', 0.86); game.garage = new Garage(game.R, game.scene, game.T, ORDER, (i) => { const s = specOf(CARS[i]); return makeCar(s, s.paint, { fancy: game.q.fancy }); });
  game.carI = clamp(store.car | 0, 0, CARS.length - 1); game.time = TIMES[store.time] ? store.time : 'dawn';
  game.player = new Vehicle(CARS[game.carI], game.world); aids(); G.map = drawMap();
  if (!owned(CARS[game.carI])) game.carI = 0; setCar(); setTime(game.time); buildUI(); if (game.qk === 'low') { setFx('blur', 0); $('[data-fx=blur]').checked = false; } resize(); addEventListener('resize', resize); toMenu();
  await step('Warming up shaders', 0.95); crashOnce(); frame(performance.now(), true); crashOver();
  $('#load').classList.add('gone'); game.last = performance.now(); requestAnimationFrame(loop);
}
// Course marker: a slim banded post on a rubber foot, with a flag panel that shows from both sides
function markerGeo() {
  const P = [], tint = (g, r, k, b) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = r; a[i * 3 + 1] = k; a[i * 3 + 2] = b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); P.push(g); }, or = [0.85, 0.17, 0.015], wh = [0.8, 0.8, 0.78], dk = [0.02, 0.02, 0.022];
  tint(new THREE.CylinderGeometry(0.2, 0.26, 0.14, 14).translate(0, 0.07, 0), ...dk); for (let i = 0; i < 8; i++) tint(new THREE.CylinderGeometry(0.055, 0.055, 0.4, 10, 1, i < 7).translate(0, 0.34 + i * 0.4, 0), ...(i % 2 ? wh : or));
  tint(new THREE.BoxGeometry(0.62, 0.82, 0.03).translate(0, 2.92, 0), ...or); for (let i = 0; i < 2; i++) for (const s of [-1, 1]) tint(new THREE.BoxGeometry(0.44, 0.09, 0.036).rotateZ(s * 0.62).translate(s * 0.15, 2.82 + i * 0.26, 0), ...wh);
  return mergeGeometries(P);
}
const markerMat = () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 }), (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * diffuseColor.rgb * .35;'); }, 'marker');
export function arch() {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x15181c, roughness: 0.6 }), c = document.createElement('canvas'); c.width = 1024; c.height = 96; const x = c.getContext('2d');
  m.onBeforeCompile = (s) => { s.uniforms.uSoft = U.uSoft; };
  x.fillStyle = '#e2460f'; x.fillRect(0, 0, 1024, 96); x.fillStyle = '#fff'; x.font = '700 68px Bahnschrift, Arial Narrow, sans-serif'; x.textAlign = 'center'; x.fillText('FROSTLINE  START / FINISH', 512, 71);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), m); p.position.set(s * 8.2, 3, 0); p.castShadow = true; g.add(p); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(17, 1.5, 0.4), m); b.position.y = 6.2; b.castShadow = true; g.add(b);
  for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(16.4, 1.3), new THREE.MeshBasicMaterial({ map: t })); f.position.set(0, 6.2, s * 0.22); f.rotation.y = s < 0 ? Math.PI : 0; g.add(f); } return g;
}
// The player's car with everything that is fitted to it. The model is only built again when its shape changed; paint, tint and ride height are changed on the car as it stands.
export function setCar() {
  const s = mine(), k = [s.gk, s.wk, s.W].join(); if (game.car && game.car.look === k) game.car.dress(s); else { game.car && game.car.dispose(); game.car = makeCar(s, s.paint, { player: true, fancy: true, hi: true }); game.car.look = k; game.scene.add(game.car.root); if (game.event === 'demo') attachKit(game.car, game.kit); }
  game.player.setSpec(s); sound.voice(s); game.spot.color.setHex(BEAM[s.skin.beam][1]).lerp(tint.setHex(0xf4f1e6), 0.5); if (store.car !== game.carI) { store.car = game.carI; save(); }
}
const tint = new THREE.Color();
// Now and then a graphics driver that is short of memory refuses to link a program and gives no reason; whatever used it would stay invisible for good.
// So the programs are thrown away and built again a moment later, twice at most.
let tries = 0, again = 0;
function refused(gl, prog, vs, fs) {
  const why = `${gl.getProgramInfoLog(prog) || ''} ${gl.getShaderInfoLog(vs) || ''} ${gl.getShaderInfoLog(fs) || ''}`.trim(); console.warn(why ? `Shader refused: ${why.slice(0, 600)}` : 'Shader refused without a reason'); if (gl.isContextLost() || again || tries >= 2) return; tries++;
  again = setTimeout(() => { again = 0; const L = new Set(); game.scene.traverse((o) => { for (const m of o.material ? [o.material].flat() : []) L.add(m); }); L.forEach((m) => { m.dispose(); m.needsUpdate = true; }); }, 700);
}
// driver aids and gearbox, as saved in Settings
export function aids() { game.player.abs = store.abs !== false; game.player.tc = store.tc !== false; game.player.manual = store.gearbox === 'manual'; }
// `lent`: a race location's own light, not the player's choice
export function setTime(k, lent = false) {
  G.lent = lent;
  game.time = k; const own = game.world.track && G.track && (G.track.L.sky || {})[k], t = own ? { ...TIMES[k], ...own } : TIMES[k]; G.sunD = game.sky.set(t, own && own.plain ? null : G.hdr[k]).clone(); game.sun.color.setRGB(...t.sun); game.sun.intensity = t.sunI; game.scene.fog.color.setRGB(...t.fog); game.scene.fog.density = t.fogD; U.uFogS.value.set(G.sunD.x, G.sunD.y, G.sunD.z, t.mist); U.uFogSun.value.setRGB(...t.fogSun.map((v) => v * (G.hdr[k] ? 0.85 : 1))); U.uFogUp.value.setRGB(...t.fog.map((v, i) => lerp(v, t.zen[i] * 1.4, 0.45))); game.lakes.dirty = true;
  const a = 0.32 + 0.1 * t.sunI; U.uSnowLit.value.setRGB(lerp(t.zen[0] + t.hor[0], t.sun[0], 0.5) * a * (t.night > 0.5 ? 0.3 : 1.2), lerp(t.zen[1] + t.hor[1], t.sun[1], 0.5) * a * (t.night > 0.5 ? 0.35 : 1.2), lerp(t.zen[2] + t.hor[2], t.sun[2], 0.6) * a * (t.night > 0.5 ? 0.4 : 1.2));
  G.lamp = t.night > 0.5 ? 1 : k === 'dusk' ? 0.45 : 0; G.city.setNight(t.night > 0.5 ? 1 : k === 'dusk' ? 0.55 : 0); G.window.color.setRGB(...(G.lamp ? [3.2, 1.5, 0.45] : [0.9, 0.5, 0.2])); if (game.world.arena) floodlit(); G.look = own ? t : null; if (game.world.garage) { G.sunD = game.garage.light(game.scene, game.sun); G.look = game.garage.look; G.lamp = 0; } game.spot.visible = G.lamp > 0; if (game.world.track && G.track) G.track.light(G.lamp, game.scene.fog, U, k); if (!lent) { store.time = k; save(); } $$('[data-time]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.time === k));
}
// The arena brings its own light after dark
export function floodlit() { if (TIMES[game.time].night > 0.5) game.scene.environmentIntensity *= 4.5; else if (game.time === 'dusk') game.scene.environmentIntensity *= 1.4; }
export function resize() {
  const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4.2e6 / (w * h))); game.R.setPixelRatio(pr); game.R.setSize(w, h, false); game.cam.aspect = w / h; game.cam.updateProjectionMatrix(); scaleTo(game.dyn);
}
export function scaleTo(d) { game.dyn = d; const W = game.R.domElement.width, H = game.R.domElement.height, k = Math.min(game.q.scale, Math.sqrt((game.q.cap * 1e6) / (W * H))) * d, w = Math.round(W * k), h = Math.round(H * k); game.post.resize(w, h, game.q.samples); game.lakes.resize(innerWidth * game.q.refl, innerHeight * game.q.refl); game.snow.m.uniforms.h.value = game.spray.m.uniforms.h.value = G.glow.mat.uniforms.h.value = h; game.demo && game.demo.scale(h); }
// The first crash of the game must not stop the picture while the graphics card prepares broken cars, glass and planks: show them once behind the loading screen.
// The spare car stays in memory, because its prepared shaders go when it goes.
let spare = null;
function crashOnce() {
  const c = game.car, p = game.player, s = specOf(CARS[0]); spare = makeCar(s, s.paint, { fancy: game.q.fancy }); spare.root.position.set(p.x + Math.cos(p.yaw) * 3, p.y, p.z - Math.sin(p.yaw) * 3); game.scene.add(spare.root); for (const q of [c, spare]) q.dent(0, 0.58, q.spec.L / 2, 0, -1, 14, 0);
  G.bits.splinters(p.x, p.y + 1, p.z, 0, 0, 3); G.bits.shards(p.x, p.y + 1, p.z, 0, 0, 0, 6, 1); G.bits.branch(p.x, p.y + 2, p.z, 0, 0, 0, 1); G.brk.spark(p.x, p.y + 1, p.z, 0, 0, 3); G.chips.burst(p.x, p.y + 1, p.z, 0, 0, 3, c.M.paint.color);
}
function crashOver() { for (const q of [game.car, spare]) { q.repair(); q.loose.length = 0; } spare.root.removeFromParent(); G.bits.clear(); G.chips.clear(); }
export function loop(t) { requestAnimationFrame(loop); frame(t); }
export function frame(now, warm) {
  let dt = warm ? 0.016 : Math.min(0.1, Math.max(0.001, (now - game.last) / 1000)); const real = warm ? dt : Math.min(1, Math.max(0.001, (now - game.last) / 1000)); game.histT += real; game.last = now;
  if (game.state === 'pause') dt = 0; dt = pace(dt); game.clock += dt; U.uTime.value = game.clock;
  if (game.state === 'drive' || game.state === 'count') {
    input(dt); if (stunt.wreck) { ctl.throttle = 0; ctl.brake = 0.25; ctl.steer = 0; ctl.hand = game.player.speed < 1; } game.acc = Math.min(game.acc + dt, 0.12);
    env.world = game.openWorld; env.race = game.race; env.player = game.player; env.cars = game.rivals; env.cops = game.cops; env.eye = game.cam.position; env.t = game.clock;
    while (game.acc >= 1 / 120) { game.acc -= 1 / 120; if (game.state === 'count') { game.player.step(1 / 120, { throttle: 0, brake: 0, steer: ctl.steer, hand: true }); game.player.rpm = lerp(game.player.rpm, 0.2 + ctl.throttle * 0.6, 0.05); } else game.player.step(1 / 120, ctl); for (const r of game.rivals) r.step(1 / 120, game.state === 'drive' && !r.wreck); bumpCars(); if (game.vice) game.vice.bump(); }
    if (game.vice) game.vice.update(dt);
    for (const r of game.rivals) r.draw(); G.slid = driftStep(dt); if (game.race) { raceUpdate(dt); if (game.ghost && game.state === 'drive') ghostUpdate(); } if (game.mode && game.state === 'drive') modeUpdate(dt); effects(dt);
  }
  if (G.norender) return;
  const p = game.player, menu = game.state === 'menu';
  poseV(game.car, p); if (menu) game.car.wheels[0].rotation.y = game.car.wheels[1].rotation.y = 0.35; const open = game.world === game.openWorld; if (open) G.city.update(game.clock);
  if (dt && !game.world.garage && !game.world.track) ripples(dt); if (game.world.garage) { game.garage.fill(game.carI); game.garage.alone(shopTab() !== 'cars'); dynoStep(real); } else if (game.world.track) { G.brk.update(dt, p.x, p.z); } else if (game.world.arena) { game.demo.draw(dt); game.demo.hud(dt, game.cam, $); } else { G.props.update(game.clock); G.brk.update(dt, p.x, p.z); G.solids.update(); G.floes.update(p, game.clock, dt, G.rip); }
  game.car.M.tail.emissiveIntensity = ctl.brake || ctl.hand ? 5 : 1.2; game.car.M.head.emissiveIntensity = G.lamp ? 9 : 2.2;
  G.debris.update(dt, game.world); G.chips.update(dt, game.world); if (game.vice && !game.vice.away) game.vice.draw(dt || 0.0001); if (!game.world.garage) G.bits.update(dt, game.world, game.player); camera(dt || 0.0001, menu); game.spray.update(dt);
  const fx2 = Math.sin(p.yaw), fz = Math.cos(p.yaw); /* the light sits higher than the lamps do: at bumper height the road would be lit so flat that it stays black */ game.spot.position.set(p.x + fx2 * 0.4, p.y + 3.4, p.z + fz * 0.4); game.spot.target.position.set(p.x + fx2 * 22, p.y - 0.4 + Math.sin(p.pitch) * 21, p.z + fz * 22); game.spot.intensity = G.lamp * 46;
  blobs();
  if (open) { G.city.sort(game.cam.position.x, game.cam.position.z); game.terrain.update(game.cam.position.x, game.cam.position.z, game.q.detail, warm ? 400 : 2); game.forest.update(game.cam.position.x, game.cam.position.z, warm); }
  // keep the shadow box ahead of the camera and snapped to whole texels so shadows do not shimmer
  const ex = game.sun.userData.ext, tx = (2 * ex) / game.q.shadow; game.cam.getWorldDirection(tmp); tmp.y = 0; tmp.normalize().multiplyScalar(ex * 0.62).add(game.cam.position); tmp.y = p.y;
  tmp2.copy(G.sunD); const right = new V3(0, 1, 0).cross(tmp2).normalize(), up = tmp2.clone().cross(right), a = Math.round(tmp.dot(right) / tx) * tx, b = Math.round(tmp.dot(up) / tx) * tx, c = tmp.dot(tmp2);
  game.sun.target.position.set(0, 0, 0).addScaledVector(right, a).addScaledVector(up, b).addScaledVector(tmp2, c); game.sun.position.copy(game.sun.target.position).addScaledVector(tmp2, 220); game.R.shadowMap.needsUpdate = !!fx.shadows;
  game.sky.dome.material.uniforms.time.value = game.clock; game.snow.m.uniforms.c.value.copy(game.cam.position); game.spray.o.visible = !!fx.particles && !game.world.garage; game.snow.o.visible = game.spray.o.visible && !game.world.track;
  game.R.info.reset(); game.scene.updateMatrixWorld(); game.cam.updateMatrixWorld(); game.cam.matrixWorldInverse.copy(game.cam.matrixWorld).invert();
  if (open) G.cull.update(game.cam); if (game.world.track) G.track.update(game.cam, game.clock, game.post.h || 500); G.glow.update(game.cam, G.lamp, dt, game.world.garage); const full = [game.car, ...game.rivals.map((r) => r.car)].filter((c) => !c.isFar), light = (on) => full.forEach((c) => c.far(on)); /* the light model is plenty for a mirror image */ if (!game.world.track) { light(true); game.lakes.render(game.cam, [G.glow.o, G.glow.w, game.snow.o, game.spray.o, game.tracks.o, G.blob, ...game.forest.low]); light(false); } game.R.setRenderTarget(game.post.main); game.R.clear(); game.lakes.watch = open; const sr = game.post.tsr; before(); if (sr) sr.shift(game.cam); game.R.render(game.scene, game.cam); if (sr) sr.back(game.cam); after(); game.lakes.watch = false;
  if (!aboard()) { if (dynAt.distanceToSquared(game.car.root.position) > 900) G.dyn.full = true; dynAt.copy(game.car.root.position); light(true); G.dyn.update(p.x, p.y + 0.8, p.z, [game.car.root, ...game.rivals.filter((r) => Math.hypot(r.x - p.x, r.z - p.z) > 45).map((r) => r.car.root), ...(G.track && game.world.track ? G.track.small : []), G.glow.o, G.glow.w, game.snow.o, game.spray.o, game.tracks.o, G.blob], [...game.forest.meshes.flat(), ...game.forest.low]); light(false); }
  const lp = tmp2.set(p.x + fx2 * 1.9, p.y + 0.7, p.z + fz * 1.9), ld = tmp.set(p.x + fx2 * 30, p.y + 0.2 + Math.sin(p.pitch) * 28, p.z + fz * 30).sub(lp).normalize(); game.post.render(game.cam, game.sun, G.look || TIMES[game.time], { sunD: G.sunD, time: game.clock, dt: real, lp, ld, lampI: G.lamp * 0.5, speed: menu ? 0 : clamp(p.speed / 90), cars: [game.car.root, ...game.rivals.map((r) => r.car.root).sort((a, b) => a.position.distanceToSquared(game.cam.position) - b.position.distanceToSquared(game.cam.position))] });
  sound.update(game.rev || p, game.rev ? game.rev.thr : ctl.throttle, ((game.state === 'drive' || game.state === 'count') && !(game.vice && game.vice.foot)) || !!game.rev); if (!menu) hud(dt);
  if (!warm) { game.hist.push(real); if (game.hist.length > 40 || (game.histT > 3 && game.hist.length > 8)) { const m = game.hist.slice().sort((x, y) => x - y)[game.hist.length >> 1]; game.fps = 1 / m; game.hist = []; game.histT = 0; if (document.visibilityState === 'visible' && !G.lock && game.qk !== 'low' && !G.told && (game.slow = m > 1 / 15 ? game.slow + 1 : 0) >= 3) { G.told = true; $('#slow').hidden = false; } $('#fps').textContent = `${Math.round(game.fps)} fps`; if (document.visibilityState === 'visible' && !G.lock) { /* a slow moment while a place loads must not leave the picture soft for good */ game.adapt = m > 1 / 25 ? Math.min(0, game.adapt) - 1 : m < 1 / 31 ? Math.max(0, game.adapt) + 1 : 0; const least = game.qk === 'low' ? 0.86 : 0.76; if (game.adapt <= -3 && game.dyn > least) { scaleTo(Math.max(least, game.dyn - 0.12)); game.adapt = 0; } else if (game.adapt >= 4 && game.dyn < 1) { scaleTo(Math.min(1, game.dyn + 0.07)); game.adapt = 0; } } } }
}
window.modeState = () => ({ mode: game.mode, cops: game.cops.map((c) => [c.v.x | 0, c.v.z | 0, +c.v.speed.toFixed(1)]), ghost: game.ghost && { n: game.ghost.n, play: !!game.ghost.play } });
window.game = { G, vice: () => game.vice, startEvent, setTime, toMenu, setFx, frame, scaleTo, stunt, get s() { return { modeK: game.modeK, mapK: game.mapK, viewK: game.viewK, garage: game.garage, player: game.player, car: game.car, race: game.race, rivals: game.rivals, fps: game.fps, dyn: game.dyn, qk: game.qk, info: game.R.info, cam: game.cam, world: game.world, terrain: game.terrain, lakes: game.lakes, forest: game.forest, state: game.state, demo: game.demo, ctl, post: game.post, R: game.R }; }, view, cacheInfo, setCar: (i) => { game.carI = i; game.draft = null; setCar(); if (game.world.garage) parkInside(); showCar(); }, orbit: (o) => { game.orbit = o; }, camMode: (m) => { game.camMode = typeof m === 'string' ? VIEWS.findIndex((v) => v.id === m) : m; }, nextView, views: VIEWS };
init().catch((e) => { console.error(e); $('#loadtext').textContent = `Could not start: ${e.message}. The game needs a browser with WebGL 2.`; });
