// Opponents and traffic, posing car models, and car-to-car contact.
import * as THREE from 'three';
import { makeCar } from './cars.js';
import { G, game, sound, store } from './state.js';
import { clamp } from './noise.js';
import { LEVELS, Pilot } from './ai.js';
import { carCar } from './contact.js';
import { HARD, smash } from './stunt.js';

// An opponent or a traffic car you can see: the driving is in ai.js, this adds the model
export { FAR, rival } from './ai.js';
export class Driver extends Pilot {
  constructor(spec, color, path, s, lat, skill, alat, opt = {}) { const l = LEVELS[store.level] || LEVELS.normal, r = !!opt.race; super(spec, path, s, lat, (alat * skill * (r ? l.skill : 1)) / 9.81, { world: game.openWorld, power: r ? l.power : 1, band: l.band, ...opt }); this.skill = skill; this.car = makeCar(spec, color, { fancy: game.q.fancy }); game.scene.add(this.car.root); }
  // once per frame: dents, lamps and the visible model
  draw() {
    const h = this.ph, c = this.car; if (h.hits.length || (c.pend && c.pend.length)) crash(c, h.yaw, h.hits); for (const k of h.hits) if (this.world.track && k[4] > HARD * 1.1 && !this.wreck) { smash(c, h, k); this.wreck = 2.6; } h.hits.length = 0; h.bump = h.landed = 0; const d = Math.hypot(this.x - game.cam.position.x, this.z - game.cam.position.z); c.root.visible = d < 900; if (!c.root.visible) return; const L = game.q.lod; if (d > L) c.far(true); else if (d < L * 0.84) c.far(false);
    if (this.far) { const g = this.world.ground(h.x, h.z, this.q).h, g2 = this.world.ground(h.x + Math.sin(h.yaw) * 2, h.z + Math.cos(h.yaw) * 2, this.q).h; pose(c, h.x, g, h.z, h.yaw, Math.atan((g2 - g) / 2), 0, 0, 0, 0); } else poseV(c, h);
    c.M.tail.emissiveIntensity = this.brk ? 5 : 0.8; c.M.head.emissiveIntensity = G.lamp ? 9 : 3;
  }
  dispose() { this.car.dispose(); }
}
export const qa = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ'), up = new THREE.Vector3(), ZZ = new THREE.Vector3(0, 0, 1);
export function pose(c, x, y, z, yaw, pitch, lean, dive, rot, steer, roll = 0) {
  c.root.position.set(x, y, z); c.root.quaternion.setFromEuler(eu.set(-pitch, yaw, roll)); const S = c.sag; c.body.rotation.set(dive + (S ? S.x : 0), 0, lean + (S ? S.z : 0)); c.body.position.y = (c.ride || 0) - (S ? S.y : 0); if (c.flip) { up.set(0, 0.6, 0).applyQuaternion(c.root.quaternion); c.root.position.add(up); c.root.quaternion.multiply(qa.setFromAxisAngle(ZZ, c.flip)); up.set(0, 0.6, 0).applyQuaternion(c.root.quaternion); c.root.position.sub(up); }
  for (const w of c.wheels) { const u = w.userData; w.rotation.y = u.front ? steer : 0; u.spin.rotation.x = rot; }
}
export function clearRivals() { game.rivals.forEach((r) => r.dispose()); game.rivals = []; }
export function poseV(c, v) { c.vx = v.vx; c.vz = v.vz; const dt = clamp(game.clock - (c.clk || 0), 0, 0.05); c.clk = game.clock; if (c.squash && dt) { const q = c.squash; for (let i = 0; i < 4; i++) { q.v += (-900 * q.a - 26 * q.v) * dt / 4; q.a += q.v * dt / 4; } c.body.scale.set(1, 1, 1); if (Math.abs(q.a) + Math.abs(q.v) < 0.004) c.squash = null; else c.body.scale[q.k] = 1 + Math.max(-0.06, Math.min(0.03, q.a)); } for (const k in c.flaps) if (dt) { const q = c.flutter(v, dt); if (c.loose.length) G.debris.take(c); if (q && v.surf === 0 && Math.random() < dt * 25) { const f = q === 'nose' ? 1 : -1, l = c.spec.L * 0.46 * f; G.brk.spark(v.x + Math.sin(v.yaw) * l, v.y + 0.08, v.z + Math.cos(v.yaw) * l, v.vx * 0.5, v.vz * 0.5, 2); } break; } pose(c, v.x, v.y, v.z, v.yaw, v.pitch, 0, 0, 0, v.steer, v.roll); c.wheels.forEach((w, i) => { w.userData.spin.rotation.x = v.wh[i].rot; w.position.y = w.userData.base + v.wh[i].off; }); }
// Every pair of cars that could touch, once per physics step
export function bumpCars() {
  const p = game.player, C = game.cops, L = game.rivals, w = game.world;
  for (let i = 0; i < C.length; i++) { carCar(p, C[i].v); for (let k = i + 1; k < C.length; k++) carCar(C[i].v, C[k].v); }
  for (let i = 0; i < L.length; i++) { if (L[i].far) continue; carCar(p, L[i].ph); for (let k = i + 1; k < L.length; k++) if (!L[k].far) carCar(L[i].ph, L[k].ph); }
  if (w.slabs) for (const s of w.slabs) if (s.awake) s.step(1 / 120, w);
}
// ---- a crash, for whichever car is in it. World-space contact (offset from the car centre) -> dent, broken parts, and what flies about.
// kind: 0 another car or a rail, 1 wall, 2 trunk or post, 3 something soft such as wood
const rn = (k) => (Math.random() - 0.5) * 2 * k, vv = new THREE.Vector3();
export function crumple(c, yaw, ox, oz, nx, nz, v, kind = 0) {
  const s = Math.sin(yaw), k = Math.cos(yaw), tall = kind === 3 ? 1 : kind, d = c.dent(ox * k - oz * s, tall ? 0.6 : 0.58, ox * s + oz * k, nx * k - nz * s, nx * s + nz * k, v, tall); if (d) debrisOf(c, ox, oz, nx, nz, v, kind); if (c.loose.length) G.debris.take(c); c.events.length = 0; return d;
}
// Everything is sized by the energy of the blow: dust and a scratch, then sparks and paint, then glass, torn metal and smoke
function debrisOf(c, ox, oz, nx, nz, v, kind) {
  const R = c.root.position, E = 0.5 * c.spec.mass * v * v, x = R.x + ox, y = R.y, z = R.z + oz, e = game.cam.position, far = Math.hypot(e.x - x, e.z - z); if (far > 120 || !G.bits) return; const n = far > 55 ? 0.4 : 1, B = G.bits, hard = kind < 2, tier = E < 8e3 ? 0 : E < 60e3 ? 1 : E < 200e3 ? 2 : 3, vx = c.vx * 0.55 + nx * 2.5, vz = c.vz * 0.55 + nz * 2.5, many = (q) => Math.round(q * n);
  if (hard) G.brk.spark(x, y + 0.45, z, vx, vz, many([2, 9, 18, 30][tier] * (kind ? 0.7 : 1)));
  for (let i = 0; i < many([1, 4, 8, 12][tier]); i++) game.spray.emit(x, y + 0.55, z, nx * 3 + rn(3), 1.2 + Math.random() * 2.6, nz * 3 + rn(3), 0.3 + tier * 0.1, 0.3, 0.7 + tier * 0.25, kind === 1 ? 0.6 : 1);
  if (tier) G.chips.burst(x, y + 0.4, z, vx, vz, many([0, 6, 12, 18][tier]), c.M.paint.color); if (tier > 1) B.scraps(x, y + 0.45, z, vx, vz, many(tier * 4));
  if (tier > 1 && far < 80) for (let i = 0; i < 4 + tier * 3; i++) game.spray.emit(x + rn(0.4), y + 0.7, z + rn(0.4), c.vx * 0.25 + rn(1), 1 + Math.random() * 1.4, c.vz * 0.25 + rn(1), 1.1, 0.2, 2, 1);
  for (const q of c.events) { vv.set(q.x, q.y, q.z).applyQuaternion(c.root.quaternion).add(R); B.shards(vv.x, vv.y, vv.z, c.vx * 0.7 + nx, 0.6, c.vz * 0.7 + nz, many(q.glass), q.wide * 1.6); if (q.glass > 20) sound.glass(clamp(1 - far / 80) * 0.7); }
}
// All blows of one frame. Those at the same spot are one blow to the metal, and a long scrape is dealt with a few times a second, not every step.
export function crash(c, yaw, hits) {
  let done = 0; const L = c.pend || (c.pend = []); for (const h of hits) { const q = L.find((p) => p[5] === h[5] && Math.abs(p[0] - h[0]) < 0.6 && Math.abs(p[1] - h[1]) < 0.6); if (q) { if (h[4] > q[4]) { q[2] = h[2]; q[3] = h[3]; } q[4] = Math.hypot(q[4], h[4]); } else L.push(h.slice()); }
  if (!L.length) return 0; const now = game.clock, big = L.some((h) => h[4] > 3.2); if (!big && now - (c.pendT || 0) < 0.14 && now >= (c.pendT || 0)) return 0; c.pendT = now; for (const h of L.splice(0)) done = Math.max(done, crumple(c, yaw, ...h) ? h[4] : 0); return done;
}
