// Menu, chase, far and driver cameras.
import { G, V3, camP, camT, game, keys, tmp, tmp2 } from './state.js';
import { clamp, lerp } from './noise.js';
import { GX, GZ } from './garage.js';
import { stuntView } from './stunt.js';
import { zoom } from './shop.js';

addEventListener('pointerdown', (e) => { if (game.state === 'menu' && e.target.id === 'view') game.dragX = e.clientX; });
addEventListener('pointermove', (e) => { if (game.dragX !== null) { game.drag -= (e.clientX - game.dragX) * 0.006; game.dragX = e.clientX; if (game.aim) { game.zoom = game.aim.z; game.aim = null; } } });
addEventListener('pointerup', () => { game.dragX = null; });
addEventListener('wheel', (e) => { if (game.state === 'menu' && game.viewK === 'cars' && e.target.id === 'view') zoom(Math.sign(e.deltaY) * 0.06); }, { passive: true });
// what the chase camera feels of the car: back = metres it is left behind, lean = tilt in bends, dip = how far a landing pushes it down (a spring)
const feel = { back: 0, lean: 0, dip: 0, dv: 0 };
const near = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)); // the short way round
export const landing = (v) => { feel.dv -= v * 2.6; };
export function camera(dt, menu) {
  if (G.eye) { const e = G.eye; game.cam.position.set(...e.p); game.cam.lookAt(...e.t); game.cam.fov = e.f || 40; game.cam.updateProjectionMatrix(); return; } // fixed view for tests
  const p = game.player, sp = p.speed || 0;
  if (menu) {
    const inG = game.world.garage, wide = innerWidth > 700; game.orbit += inG ? 0 : dt * 0.07; const A = inG ? game.aim : null; if (A) game.drag = lerp(game.drag, near(game.drag, A.a - 0.12), 1 - Math.exp(-5 * dt)); const a = inG ? 0.12 + (A ? 0 : Math.sin(game.clock * 0.16) * 0.2) + game.drag : game.orbit + game.drag, r = inG ? 7.4 * (A ? A.z : game.zoom) : 6.4 + Math.sin(game.orbit * 0.7) * 0.4;
    tmp.set(p.x + Math.sin(a) * r, inG ? (A ? A.y : 1.35) : 0, p.z + Math.cos(a) * r); if (inG) { tmp.z = clamp(tmp.z, GZ - 4.7, GZ + 8.6); tmp.x = clamp(tmp.x, GX - game.world.W + 0.5, GX + game.world.W - 0.5); } else tmp.y = Math.max(p.y + 1.15, game.world.ground(tmp.x, tmp.z, {}).h + 0.7);
    const k = wide ? (inG ? (innerWidth > 900 ? 0.42 : 0) * (A ? A.z : 1) : 1.25) : 0; tmp2.set(p.x - Math.cos(a) * k, p.y + (wide ? 0.5 : inG ? -0.95 : 1.3), p.z + Math.sin(a) * k); const s = G.snapCam ? 1 : Math.min(1, dt * 5); camP.lerp(tmp, s); camT.lerp(tmp2, s); G.snapCam = false;
    game.cam.position.copy(camP); game.cam.lookAt(camT); game.cam.fov = inG && !wide ? 62 : 46; game.cam.updateProjectionMatrix(); return;
  }
  const dir = sp > 5 && p.vF > 0 ? Math.atan2(p.vx, p.vz) : p.yaw; let dy = Math.atan2(Math.sin(dir - p.yaw), Math.cos(dir - p.yaw)); const back = keys.KeyB ? Math.PI : 0, want = p.yaw + clamp(dy, -0.9, 0.9) * 0.75; dy = Math.atan2(Math.sin(want - game.camYaw), Math.cos(want - game.camYaw)); game.camYaw = G.snapCam ? p.yaw : game.camYaw + dy * (1 - Math.exp(-(p.drift > 0.3 ? 4.2 : 6.2) * dt));
  const y = game.camYaw + back, sy = Math.sin(y), cy = Math.cos(y); game.shake *= Math.exp(-5 * dt); if (G.snapCam) feel.back = feel.lean = feel.dip = feel.dv = 0;
  if (dt > 0.001) { feel.back = lerp(feel.back, clamp((p.ax || 0) * 0.075, -0.55, 0.75), 1 - Math.exp(-3.2 * dt)); feel.lean = lerp(feel.lean, clamp((p.ay || 0) / 11, -1, 1), 1 - Math.exp(-4 * dt)); for (let h = Math.min(dt, 0.1), n = Math.ceil(h / 0.01), i = 0; i < n; i++) { feel.dv += (-110 * feel.dip - 15 * feel.dv) * (h / n); feel.dip = clamp(feel.dip + feel.dv * (h / n), -0.3, 0.2); } }
  /* a fine tremble when the tyres spin or the brakes are hard on; both come straight from the car's own forces */ const t = game.clock, jit = game.shake * 0.13 + ((p.surf === 1 || p.surf === 4) && !p.air ? Math.min(sp, 45) * 0.00022 : 0) + (p.air ? 0 : clamp(p.wspin - 0.3) * 0.006 + clamp(-(p.ax || 0) / 9 - 0.6) * clamp(sp / 30) * 0.007);
  if (game.camMode === 2) { tmp.set(0, p.s.H * 0.86, 0.55).applyEuler(game.car.root.rotation).add(game.car.root.position); game.cam.position.copy(tmp); const Y = p.yaw + back; tmp.add(tmp2.set(Math.sin(Y), Math.sin(p.pitch) - 0.06, Math.cos(Y))); game.cam.up.set(0, 1, 0); game.cam.lookAt(tmp); }
  else { const D = game.camMode ? 8.2 : 5.7 + sp * 0.012 + feel.back, H = game.camMode ? 2.9 : 1.75; tmp.set(p.x - sy * D, p.y + H, p.z - cy * D); const g = game.world.ground(tmp.x, tmp.z, {}).h + 0.6; if (tmp.y < g) tmp.y = g; if (G.snapCam) camT.y = tmp.y; camT.y = lerp(camT.y, tmp.y, 1 - Math.exp(-8 * dt)); for (let i = 0; i < 8 && game.world.inBuilding(tmp.x, tmp.z, 0.5); i++) { tmp.x = lerp(tmp.x, p.x, 0.14); tmp.z = lerp(tmp.z, p.z, 0.14); } game.cam.position.set(tmp.x, Math.max(camT.y + feel.dip, g), tmp.z); tmp2.set(p.x + sy * 4, p.y + 0.95 + feel.dip * 0.4, p.z + cy * 4); game.cam.lookAt(tmp2); }
  game.cam.position.x += Math.sin(t * 41) * jit * 0.5; game.cam.position.y += (Math.sin(t * 53 + 1) + Math.sin(t * 31)) * jit * 0.35; game.cam.rotateZ(feel.lean * 0.016); /* a rumble rather than random jumps from frame to frame */ const f = (game.camMode === 2 ? 70 : 56) + clamp(sp / 80) * 20 + (game.camMode === 2 ? 0 : feel.back * 3); /* opens a touch under power, closes under braking */ game.cam.fov = G.snapCam ? f : lerp(game.cam.fov, f, Math.min(1, dt * 3)); const sf = stuntView(game.cam); if (sf) game.cam.fov = sf; game.cam.updateProjectionMatrix(); G.snapCam = false;
  if (game.post) game.post.first = game.post.first || warpCheck();
}
export const lastCam = new V3();
export function warpCheck() { const w = lastCam.distanceToSquared(game.cam.position) > 400; lastCam.copy(game.cam.position); return w; }
