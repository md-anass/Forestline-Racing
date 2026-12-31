// Tyre smoke, snow, sparks, skid marks, water ripples and contact shadows.
import * as THREE from 'three';
import { G, V3, game, sound, tmp } from './state.js';
import { clamp } from './noise.js';
import { crash, qa } from './drivers.js';
import { poolD } from './water.js';
import { landing } from './camera.js';
import { HARD, wreck } from './stunt.js';

export const bm = new THREE.Matrix4(), one = new V3();
export function blobs() { let n = 0; const put = (c, x, z, yaw, y) => { const g = game.world.ground(x, z, {}), k = 1 - clamp((y - g.h) / 1.5); bm.compose(tmp.set(x, Math.max(g.h, y) * 1 + 0.03, z), qa.copy(c.root.quaternion), one.set(c.spec.W * 1.25 * k + 0.01, 1, c.spec.L * 1.12 * k + 0.01)); G.blob.setMatrixAt(n++, bm); }; put(game.car, game.player.x, game.player.z, game.player.yaw, game.player.y); if (game.world.arena) for (const f of game.demo.f) if (f.ai) put(f.car, f.v.x, f.v.z, f.v.yaw, f.v.y); for (const c of game.cops) put(c.car, c.v.x, c.v.z, c.v.yaw, c.v.y); for (const r of game.rivals) if (n < 12) put(r.car, r.x, r.z, r.yaw, r.y); G.blob.count = n; G.blob.instanceMatrix.needsUpdate = true; }
const DUST = { Sand: [0.95, 0.72, 0.48], Ash: [0.34, 0.31, 0.3], Grass: [0.56, 0.5, 0.36], Verge: [0.5, 0.47, 0.4] };
export function effects(dt) {
  if (game.world.T) game.spray.m.uniforms.dust.value.set(...(DUST[game.world.T.loose] || DUST.Verge));
  { const c = game.car, hit = crash(c, game.player.yaw, game.player.hits); if (hit > 2) { game.shake = Math.max(game.shake, clamp(hit / 14)); sound.crunch(clamp(hit / 13)); } }
  if (game.car.level > 2 && game.car.zones.front > 110e3 && Math.random() < dt * (game.car.level > 3 ? 14 : 6)) { const q = game.player, l = q.s.L * 0.36; game.spray.emit(q.x + Math.sin(q.yaw) * l, q.y + 0.85, q.z + Math.cos(q.yaw) * l, q.vx * 0.35, 1.3, q.vz * 0.35, 0.7, 0.16, 1.9, 1); } // a holed radiator steams
  { const h = game.player.hits.reduce((a, b) => (!a || b[4] > a[4] ? b : a), null); if (h && h[4] > HARD) wreck(h); } game.player.hits.length = 0;
  const p = game.player, sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), rnd = () => Math.random() - 0.5;
  if (p.bump > 0.05) { game.shake = Math.max(game.shake, p.bump); sound.thump(p.bump); for (let i = 0; i < 14 * p.bump; i++) game.spray.emit(p.x + rnd() * 2, p.y + 0.8, p.z + rnd() * 2, rnd() * 7, 2 + Math.random() * 3, rnd() * 7, 0.5, 0.7, 0.8); p.bump = 0; }
  if (p.landed) { landing(p.landed); game.shake = Math.max(game.shake, p.landed * 0.25); for (let i = 0; i < 18; i++) game.spray.emit(p.x + rnd() * 2, p.y + 0.2, p.z + rnd() * 3.5, p.vx * 0.5 + rnd() * 6, 1 + Math.random() * 2, p.vz * 0.5 + rnd() * 6, 0.7, 0.55, 0.9); p.landed = 0; }
  for (let k = 0; k < 4; k++) {
    const w = p.wh[k], s = k % 2 ? -1 : 1, x = w.x, z = w.z, down = w.n > 0.3 && !p.air, sl = clamp(w.slip, 0, 1.3), wet = w.surf === 3, dark = wet ? 0 : w.surf === 0 ? sl * 0.85 : w.surf === 1 ? 0.26 + sl * 0.2 : w.surf === 4 ? 0.16 + sl * 0.4 : 0.12 + sl * 0.4;
    game.tracks.add(k, x, w.h, z, cy, -sy, dark, down && p.speed > 0.6 && dark > 0.06, w.surf, p.s.tw * (w.surf === 1 || w.surf === 4 ? 0.62 : 0.5));
    const spun = k < 2 ? (p.s.awd >= 1 ? p.wspin : 0) : p.s.awd >= 1 ? 0 : p.wspin; if (k < 2 && w.slip < 0.3 && spun < 0.2 && !wet) continue; // front tyres only throw snow or smoke when they slide or spin
    const amt = !down ? 0 : (wet ? p.speed * 0.05 : w.surf === 1 || w.surf === 4 ? p.speed * 0.022 : p.speed * 0.0025) + sl * p.speed * (w.surf === 0 ? 0.021 : 0.014) + spun * 1.1; let n = amt * dt * 60; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
    for (let i = 0; i < Math.min(n, 4); i++) game.spray.emit(x + rnd() * 0.4, w.h + 0.12, z + rnd() * 0.4, p.vx * 0.42 + rnd() * 2.6 + cy * s * (p.slip * 3 + (wet ? 1.5 + p.speed * 0.12 : 0)), 1.1 + Math.random() * (1.4 + p.speed * 0.035), p.vz * 0.42 + rnd() * 2.6 - sy * s * (p.slip * 3 + (wet ? 1.5 + p.speed * 0.12 : 0)), 0.35 + Math.random() * 0.5, w.surf === 0 ? 0.05 + 0.2 * clamp(sl * 1.4 + spun * 0.8) : 0.34, (w.surf === 0 ? 0.8 : 0.5) + Math.random() * (w.surf === 0 ? 0.9 : 0.6), w.surf === 0 ? 1 : w.surf === 4 ? 2 : 0); // hot rubber hangs in the air, snow falls back
  }
  if (G.lamp || Math.random() < 0.3) if (p.speed < 14 && Math.random() < dt * 14) game.spray.emit(p.x - sy * p.s.L / 2, p.y + 0.3, p.z - cy * p.s.L / 2, p.vx - sy * 0.8, 0.9, p.vz - cy * 0.8, 0.2, 0.1, 1.2, 1);
  for (const r of game.rivals) { const w = r.ph && r.ph.wh && r.ph.wh[2], dry = w && w.surf === 0, sl = dry ? clamp(w.slip) : 0; if (r.v > 8 && Math.random() < dt * (dry ? 4 + 26 * sl : 22) && Math.hypot(r.x - p.x, r.z - p.z) < 90) game.spray.emit(r.x - Math.sin(r.yaw) * 1.8 + rnd() * 1.5, r.y + 0.15, r.z - Math.cos(r.yaw) * 1.8 + rnd() * 1.5, Math.sin(r.yaw) * r.v * 0.4, 1.4, Math.cos(r.yaw) * r.v * 0.4, 0.55, dry ? 0.06 + 0.16 * sl : 0.26, 0.9, dry ? 1 : w && w.surf === 4 ? 2 : 0); }
}
export const dynAt = new V3(1e6, 0, 0);
// Wheels, the car's nose and stray drips all push on the water
export function ripples(dt) {
  const p = game.player, r = G.rip, sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), k = Math.min(1, p.speed / 14);
  if (p.speed > 0.4) { for (let i = 0; i < 4; i++) if (p.wh[i].surf === 3) r.drop(p.wh[i].x, p.wh[i].z, 0.5, -0.012 - 0.03 * k); const d = p.s.L * 0.42; if (poolD(p.x + sy * d, p.z + cy * d) > 1) { r.drop(p.x + sy * (d + 0.4), p.z + cy * (d + 0.4), 1.1, 0.05 * k); r.drop(p.x - sy * d, p.z - cy * d, 1.1, -0.03 * k); } }
  if (Math.random() < dt * 5) { const x = p.x + (Math.random() - 0.5) * 50, z = p.z + (Math.random() - 0.5) * 50; if (poolD(x, z) > 1) r.drop(x, z, 0.45, 0.09); }
  r.update(p.x, p.z, dt);
}
