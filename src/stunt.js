// The race locations only: jumps seen from all round in slow motion, and cars that come apart in a hard crash.
import * as THREE from 'three';
import { G, fx, game, sound, tmp, tmp2 } from './state.js';
import { clamp, lerp, smooth } from './noise.js';
import { flash } from './hud.js';
import { respawn } from './race.js';

export const HARD = 10.5; // m/s straight into something (38 km/h) is where bodywork stops bending and starts coming off
const T = { jump: null, wreck: null, safe: 0 }, o = {}, was = new THREE.Quaternion();
export const stunt = T;
export function calm() { const c = game.car; if (T.wreck && c) c.repair(); T.jump = T.wreck = null; T.safe = 0; }

// How long the car will stay in the air: its own path against the road ahead
function flight() { const p = game.player, w = game.world; let t = 0.05; while (t < 4 && p.y + p.vy * t - 4.905 * t * t > w.height(game.race.dist + p.speed * t)) t += 0.04; return t; }

// Called once per frame with the time that has passed. Returns how much of it the race should live through.
export function pace(dt) {
  const p = game.player, r = game.race; if (!dt || !game.world.track || !r || game.state !== 'drive') return dt; T.safe -= dt;
  for (const q of game.rivals) if (q.wreck > 0 && (q.wreck -= dt) <= 0) { q.wreck = 0; q.car.repair(); }
  const W = T.wreck; if (W) {
    W.real += dt; if (W.real > 4.1) { T.wreck = null; game.car.repair(); respawn(); const a = p.yaw; p.vx = Math.sin(a) * 22; p.vz = Math.cos(a) * 22; T.safe = 1.2; return dt; }
    const s = lerp(0.24, 1, smooth(1.9, 3.1, W.real)), d = dt * s; W.t += d; const k = clamp(W.t / W.air), e = k * k * (3 - 2 * k); game.car.flip = W.turn * Math.PI * 2 * e; if (k >= 1) game.car.flip = 0;
    if (p.speed > 2 && k >= 1 && Math.random() < dt * 30) G.brk.spark(p.x, p.y + 0.12, p.z, p.vx * 0.5, p.vz * 0.5, 2); if (Math.random() < dt * 16) game.spray.emit(p.x + Math.sin(p.yaw) * 1.4, p.y + 0.8, p.z + Math.cos(p.yaw) * 1.4, p.vx * 0.2, 1.4, p.vz * 0.2, 0.6, 0.22, 2.2, 1); return d;
  }
  let J = T.jump; if (!J && fx.slowmo && p.air && p.airT > 0.09 && p.speed > 24) { const t = flight(); if (t > 0.95) J = T.jump = { t: 0, T: t, x: p.x, z: p.z, side: r.dist % 2 < 1 ? 1 : -1, w: 0 }; }
  if (!J) return dt; const k = J.t / J.T; if ((!p.air && J.t > 0.25) || k > 1.25) { if (!p.air) flash(`${Math.round(Math.hypot(p.x - J.x, p.z - J.z))} m jump`, 1.4); T.jump = null; return dt; }
  const d = dt * lerp(1, 0.36, smooth(0.02, 0.13, k) * (1 - smooth(0.82, 0.96, k))); J.t += d; return d;
}

// Moves the camera that camera.js has just placed, and turns it from what it was looking at to the car. Round the car once per jump, starting and ending behind it; for a wreck, on the road side of the car.
export function stuntView(cam) {
  const p = game.player, J = T.jump, W = T.wreck; if (!J && !W) return false; let a, R, h, e, f;
  if (J) { const k = clamp(J.t / J.T), q = smooth(0.03, 0.95, k); e = smooth(0, 0.1, k) * (1 - smooth(0.9, 1, k)); a = p.yaw + Math.PI + J.side * Math.PI * 2 * q; R = 6.1 - 0.7 * Math.sin(Math.PI * q); h = 1.15 + 0.85 * Math.cos(Math.PI * 2 * q); f = 52; }
  else { e = smooth(0, 0.3, W.real); a = W.a + (W.real - 1.6) * 0.36 * W.side; R = 6.4 - 0.5 * W.real; h = 1.5 - 0.15 * W.real; f = 50; }
  tmp.set(p.x + Math.sin(a) * R, p.y + 0.45 + h, p.z + Math.cos(a) * R); const g = game.world.ground(tmp.x, tmp.z, o).h + 0.45; if (tmp.y < g) tmp.y = g; cam.position.lerp(tmp, e);
  was.copy(cam.quaternion); cam.up.set(0, 1, 0); cam.lookAt(tmp2.set(p.x, p.y + 0.6, p.z)); cam.quaternion.copy(was.slerp(cam.quaternion, e)); return lerp(cam.fov, f, e);
}

// Bits fly, glass bursts, the car sags on the corners that lost a wheel. h: [offset x, offset z, push x, push z, speed]
export function smash(car, v, h) {
  const s = Math.sin(v.yaw), c = Math.cos(v.yaw), nx = h[2] * c - h[3] * s, nz = h[2] * s + h[3] * c; car.smash(Math.abs(nz) > Math.abs(nx) ? (nz < 0 ? 'front' : 'rear') : nx < 0 ? 'left' : 'right'); G.debris.take(car, clamp(h[4] / 16, 0.6, 1.7));
  const x = v.x + h[0], z = v.z + h[1]; for (let i = 0; i < 3; i++) G.chips.burst(x + (v.x - x) * 0.3 * i, v.y + 0.5, z + (v.z - z) * 0.3 * i, v.vx * 0.5 + h[2] * 4, v.vz * 0.5 + h[3] * 4, 22, car.M.paint.color); G.brk.spark(x, v.y + 0.5, z, v.vx * 0.6 + h[2] * 4, v.vz * 0.6 + h[3] * 4, 36);
  for (let i = 0; i < 14; i++) game.spray.emit(x, v.y + 0.5, z, h[2] * 3 + (Math.random() - 0.5) * 5, 1 + Math.random() * 3, h[3] * 3 + (Math.random() - 0.5) * 5, 0.8, 0.3, 1.6, 1);
}
// The player's own crash
export function wreck(h) {
  if (T.wreck || T.safe > 0 || !game.world.track || game.state !== 'drive' || !game.race) return false; const p = game.player, side = h[2] * Math.cos(p.yaw) - h[3] * Math.sin(p.yaw) > 0 ? -1 : 1; smash(game.car, p, h); T.jump = null;
  const up = clamp(h[4] * 0.3, 3.4, 6.2); p.vy = Math.max(p.vy, up); p.r += side * 1.6; game.race.p.at(game.race.dist, o); const dx = o.x - p.x, dz = o.z - p.z, wide = Math.hypot(dx, dz) > 1.2; T.wreck = { real: 0, t: 0, air: (2 * up) / 9.81, turn: h[4] > 14 ? side : 0, a: wide ? Math.atan2(dx, dz) : p.yaw + 2.2, side: Math.random() < 0.5 ? 1 : -1 };
  game.shake = 1.4; sound.thump(1); flash('Wrecked', 1.6); return true;
}
