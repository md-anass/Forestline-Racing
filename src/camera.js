// Puts the camera of the renderer where views.js says, for the menu and for driving, and adds what belongs to the picture: shake, lean, slow-motion shots.
import { $, G, V3, camP, camT, ctl, game, keys, save, store, tmp, tmp2 } from './state.js';
import { clamp, lerp } from './noise.js';
import { GX, GZ } from './garage.js';
import { stunt, stuntView } from './stunt.js';
import { zoom } from './shop.js';
import { Cabin } from './interior.js';
import { cabinMat } from './cars.js';
import { derive } from './physics.js';
import { Rig, VIEWS, at, inside, shape, tidy } from './views.js';

addEventListener('pointerdown', (e) => { if (game.state === 'menu' && e.target.id === 'view') game.dragX = e.clientX; });
addEventListener('pointermove', (e) => { if (game.dragX !== null) { game.drag -= (e.clientX - game.dragX) * 0.006; game.dragX = e.clientX; if (game.aim) { game.zoom = game.aim.z; game.aim = null; } } });
addEventListener('pointerup', () => { game.dragX = null; });
addEventListener('wheel', (e) => { if (game.state === 'menu' && game.viewK === 'cars' && e.target.id === 'view') zoom(Math.sign(e.deltaY) * 0.06); }, { passive: true });
const near = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)); // the short way round

export const rig = new Rig(); export let opt = tidy(store.cam); game.camMode = Math.max(0, at(store.view)); rig.view = game.camMode;
let acc = 0, wasBack = false, told = 0;
export function setCam(k, v) { opt = tidy({ ...opt, [k]: v }); store.cam = opt; save(); G.snapCam = true; }
export function resetCam() { opt = tidy(); delete store.cam; save(); G.snapCam = true; }
// one step on (or back) through the views; the rig starts the move at the next frame
export function nextView(d = 1) { game.camMode = (game.camMode + d + VIEWS.length) % VIEWS.length; store.view = VIEWS[game.camMode].id; save(); const e = $('#cam'); e.querySelector('b').textContent = VIEWS[game.camMode].name; e.classList.add('on'); clearTimeout(told); told = setTimeout(() => e.classList.remove('on'), 1600); }
export const landing = (v) => { rig.dv -= v * 2.6; };
// The player's own car in the picture: all of it, without its windows (from the driver's seat), or not at all. Shadows and mirror images keep it whole.
// The interior is made when a drive begins and drawn once, too small to see, so that changing to the driver's seat later does not hold up the game.
function cabin(c) { if (!c.cabin) { const d = derive(c.spec); c.cabin = new Cabin(c, cabinMat, d.top, d.red); c.uni.uLine.value.setHex(c.cabin.b.cfg.line); } return c.cabin; }
const HID = 2; let shown = null, shownCar = null;
function show(how) { const c = game.car; if (how === shown && c === shownCar && how === 'all') return; shown = how; shownCar = c; const kit = c.turret; c.uni.uSeat.value = how === 'cabin' ? 1 : 0; if (how === 'cabin') cabin(c); if (c.cabin) { const w = c.cabin.warm; c.cabin.root.visible = how === 'cabin' || w > 0; c.cabin.root.scale.setScalar(how === 'cabin' ? 1 : 0.001); if (w > 0) { c.cabin.warm--; shown = ''; } } for (const m of c.panels) m.layers.set(how === 'all' || (how === 'cabin' && m.userData.p !== 'glass') ? 0 : HID); for (const w of c.wheels) w.traverse((o) => o.layers.set(how === 'all' ? 0 : HID)); if (kit) kit.traverse((o) => o.layers.set(how === 'all' ? 0 : HID)); }
// around the drawing of the scene itself: before() takes away what is in the way, after() puts it back for the mirrors
let hide = 'all'; export const before = () => show(hide), after = () => show('all');
export const aboard = () => hide !== 'all'; // the car's paint cannot be seen, so its reflections need no update
const local = new V3();

export function camera(dt, menu) {
  hide = 'all'; if (G.eye) { const e = G.eye; game.cam.position.set(...e.p); game.cam.lookAt(...e.t); game.cam.fov = e.f || 40; game.cam.updateProjectionMatrix(); return; } // fixed view for tests
  const p = game.player, sp = p.speed || 0; if (menu) { menuCam(dt, p); return; } if (game.vice && game.vice.foot) { game.vice.camera(dt); G.snapCam = true; return; }
  const back = !!keys.KeyB, w = game.world, sim = Math.max(0, Math.min(acc + dt, 0.12) - game.acc); acc = game.acc; game.shake *= Math.exp(-5 * dt); if (game.camMode !== rig.view) rig.go(game.camMode, p);
  const N = rig.step(dt, sim, p, game.car, w, opt, { snap: G.snapCam, back, cars: others() }), V = back ? N.V : VIEWS[rig.view], cam = game.cam; game.camYaw = rig.h; cam.up.set(0, 1, 0); cam.position.copy(N.p); cam.quaternion.copy(N.q); cam.near = N.n;
  // a fine tremble on rough ground, when the tyres spin or the brakes are hard on; all of it comes from the car's own forces. A rumble rather than random jumps from frame to frame.
  const t = game.clock, far = V.id === 'top' ? 0.25 : 1, jit = opt.shake * far * (game.shake * 0.13 * (V.on ? 0.45 : 1) + ((p.surf === 1 || p.surf === 4) && !p.air ? Math.min(sp, 45) * 0.00022 : 0) + (p.air ? 0 : clamp(p.wspin - 0.3) * 0.006 + clamp(-(p.ax || 0) / 9 - 0.6) * clamp(sp / 30) * 0.007));
  cam.position.x += Math.sin(t * 41) * jit * 0.5; cam.position.y += (Math.sin(t * 53 + 1) + Math.sin(t * 31)) * jit * 0.35; if (!V.on && V.id !== 'top') cam.rotateZ(rig.lean * 0.016); cam.fov = clamp(N.f, 25, 110);
  const wreck = stunt.wreck; if (wreck || (V.jump && !back)) { const f = stuntView(cam); if (f) { cam.fov = f; if (wreck) cam.near = Math.min(cam.near, 0.1); } }
  // never look out of the inside of the bodywork: on the way in and out the car is left out of the picture
  local.copy(cam.position).sub(game.car.root.position).applyQuaternion(qi(game.car.root.quaternion)); if (V.hide && !rig.moving && !wreck) hide = 'none'; else if (V.id === 'cockpit' && !wreck && (rig.t > 0.86 || back)) hide = 'cabin'; else if (inside(shape(game.car), local, 0.12)) hide = 'none';
  if (!game.car.cabin && G.snapCam) { const c = cabin(game.car); c.step(1, p, ctl, G.lamp || 0); c.warm = 2; shown = ''; }
  if (hide === 'cabin') cabin(game.car).step(dt, p, ctl, G.lamp || 0);
  cam.updateProjectionMatrix(); const cut = G.snapCam || back !== wasBack; wasBack = back; G.snapCam = false;
  if (game.post) game.post.first = game.post.first || cut || warpCheck();
}
const near2 = []; // the cars around the player, for the views that look at the player's car from the side
function others() { near2.length = 0; const p = game.player, add = (o) => { if (o && Math.abs(o.x - p.x) < 14 && Math.abs(o.z - p.z) < 14) near2.push(o); }; if (game.world.arena) for (const f of game.demo.f) { if (f.v !== p) add(f.v); } else { for (const r of game.rivals) add(r); for (const c of game.cops) add(c.v); if (game.vice) game.vice.near(add); } return near2; }
const inv = { q: null }; const qi = (q) => (inv.q || (inv.q = q.clone())).copy(q).invert();
function menuCam(dt, p) {
  const inG = game.world.garage, wide = innerWidth > 700; game.orbit += inG ? 0 : dt * 0.07; const A = inG ? game.aim : null; if (A) game.drag = lerp(game.drag, near(game.drag, A.a - 0.12), 1 - Math.exp(-5 * dt)); const a = inG ? 0.12 + (A ? 0 : Math.sin(game.clock * 0.16) * 0.2) + game.drag : game.orbit + game.drag, r = inG ? 7.4 * (A ? A.z : game.zoom) : 6.4 + Math.sin(game.orbit * 0.7) * 0.4;
  tmp.set(p.x + Math.sin(a) * r, inG ? (A ? A.y : 1.35) : 0, p.z + Math.cos(a) * r); if (inG) { tmp.z = clamp(tmp.z, GZ - 4.7, GZ + 8.6); tmp.x = clamp(tmp.x, GX - game.world.W + 0.5, GX + game.world.W - 0.5); } else tmp.y = Math.max(p.y + 1.15, game.world.ground(tmp.x, tmp.z, {}).h + 0.7);
  const k = wide ? (inG ? (innerWidth > 900 ? 0.42 : 0) * (A ? A.z : 1) : 1.25) : 0; tmp2.set(p.x - Math.cos(a) * k, p.y + (wide ? 0.5 : inG ? -0.95 : 1.3), p.z + Math.sin(a) * k); const s = G.snapCam ? 1 : Math.min(1, dt * 5); camP.lerp(tmp, s); camT.lerp(tmp2, s); G.snapCam = false; rig.fresh = true;
  game.cam.up.set(0, 1, 0); game.cam.near = 0.3; game.cam.position.copy(camP); game.cam.lookAt(camT); game.cam.fov = inG && !wide ? 62 : 46; game.cam.updateProjectionMatrix();
}
export const lastCam = new V3();
export function warpCheck() { const w = lastCam.distanceToSquared(game.cam.position) > 400; lastCam.copy(game.cam.position); return w; }
