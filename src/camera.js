// Menu, chase, far and driver cameras.
import { G, V3, camP, camT, game, keys, tmp, tmp2 } from './state.js';
import { clamp, lerp } from './noise.js';
import { GZ } from './garage.js';

addEventListener('pointerdown', (e) => { if (game.state === 'menu' && e.target.id === 'view') game.dragX = e.clientX; });
addEventListener('pointermove', (e) => { if (game.dragX !== null) { game.drag -= (e.clientX - game.dragX) * 0.006; game.dragX = e.clientX; } });
addEventListener('pointerup', () => { game.dragX = null; });
export function camera(dt, menu) {
  if (G.eye) { const e = G.eye; game.cam.position.set(...e.p); game.cam.lookAt(...e.t); game.cam.fov = e.f || 40; game.cam.updateProjectionMatrix(); return; } // fixed view for tests
  const p = game.player, sp = p.speed || 0;
  if (menu) {
    const inG = game.world.garage, wide = innerWidth > 700; game.orbit += inG ? 0 : dt * 0.07; const a = inG ? 0.12 + Math.sin(game.clock * 0.16) * 0.2 + game.drag : game.orbit + game.drag, r = inG ? 7.1 : 6.4 + Math.sin(game.orbit * 0.7) * 0.4;
    tmp.set(p.x + Math.sin(a) * r, inG ? 1.35 : 0, p.z + Math.cos(a) * r); if (inG) tmp.z = clamp(tmp.z, GZ - 4.6, GZ + 8.6); else tmp.y = Math.max(p.y + 1.15, game.world.ground(tmp.x, tmp.z, {}).h + 0.7);
    const k = wide ? (inG ? 1.05 : 1.25) : 0; tmp2.set(p.x - Math.cos(a) * k, p.y + (wide ? 0.5 : 1.3), p.z + Math.sin(a) * k); const s = G.snapCam ? 1 : Math.min(1, dt * 5); camP.lerp(tmp, s); camT.lerp(tmp2, s); G.snapCam = false;
    game.cam.position.copy(camP); game.cam.lookAt(camT); game.cam.fov = 46; game.cam.updateProjectionMatrix(); return;
  }
  const dir = sp > 5 && p.vF > 0 ? Math.atan2(p.vx, p.vz) : p.yaw; let dy = Math.atan2(Math.sin(dir - p.yaw), Math.cos(dir - p.yaw)); const back = keys.KeyB ? Math.PI : 0, want = p.yaw + clamp(dy, -0.7, 0.7) * 0.6; dy = Math.atan2(Math.sin(want - game.camYaw), Math.cos(want - game.camYaw)); game.camYaw = G.snapCam ? p.yaw : game.camYaw + dy * Math.min(1, dt * 5.5);
  const y = game.camYaw + back, sy = Math.sin(y), cy = Math.cos(y); game.shake *= Math.exp(-5 * dt); const jit = game.shake * 0.22 + (p.surf === 1 ? sp * 0.00035 : 0) * (dt > 0.001 ? 1 : 0);
  if (game.camMode === 2) { tmp.set(0, p.s.H * 0.86, 0.55).applyEuler(game.car.root.rotation).add(game.car.root.position); game.cam.position.copy(tmp); const Y = p.yaw + back; tmp.add(tmp2.set(Math.sin(Y), Math.sin(p.pitch) - 0.06, Math.cos(Y))); game.cam.up.set(0, 1, 0); game.cam.lookAt(tmp); }
  else { const D = game.camMode ? 8.2 : 5.7 + sp * 0.012, H = game.camMode ? 2.9 : 1.75; tmp.set(p.x - sy * D, p.y + H, p.z - cy * D); const g = game.world.ground(tmp.x, tmp.z, {}).h + 0.6; if (tmp.y < g) tmp.y = g; if (G.snapCam) camT.y = tmp.y; camT.y = lerp(camT.y, tmp.y, Math.min(1, dt * 7)); for (let i = 0; i < 8 && game.world.inBuilding(tmp.x, tmp.z, 0.5); i++) { tmp.x = lerp(tmp.x, p.x, 0.14); tmp.z = lerp(tmp.z, p.z, 0.14); } game.cam.position.set(tmp.x, Math.max(camT.y, g), tmp.z); tmp2.set(p.x + sy * 4, p.y + 0.95, p.z + cy * 4); game.cam.lookAt(tmp2); }
  game.cam.position.x += (Math.random() - 0.5) * jit; game.cam.position.y += (Math.random() - 0.5) * jit; game.cam.rotateZ(clamp(p.r, -1, 1) * 0.012); const f = (game.camMode === 2 ? 70 : 56) + clamp(sp / 80) * 20; game.cam.fov = G.snapCam ? f : lerp(game.cam.fov, f, Math.min(1, dt * 3)); game.cam.updateProjectionMatrix(); G.snapCam = false;
  if (game.post) game.post.first = game.post.first || warpCheck();
}
export const lastCam = new V3();
export function warpCheck() { const w = lastCam.distanceToSquared(game.cam.position) > 400; lastCam.copy(game.cam.position); return w; }
