// Opponents and traffic, posing car models, and car-to-car contact.
import * as THREE from 'three';
import { makeCar } from './cars.js';
import { G, game, store } from './state.js';
import { LEVELS, Pilot } from './ai.js';
import { carCar } from './contact.js';
import { HARD, smash } from './stunt.js';

// An opponent or a traffic car you can see: the driving is in ai.js, this adds the model
export { FAR, rival } from './ai.js';
export class Driver extends Pilot {
  constructor(spec, color, path, s, lat, skill, alat, opt = {}) { const l = LEVELS[store.level] || LEVELS.normal, r = !!opt.race; super(spec, path, s, lat, (alat * skill * (r ? l.skill : 1)) / 9.81, { world: game.openWorld, power: r ? l.power : 1, band: l.band, ...opt }); this.skill = skill; this.car = makeCar(spec, color, { fancy: game.q.fancy }); game.scene.add(this.car.root); }
  // once per frame: dents, lamps and the visible model
  draw() {
    const h = this.ph, c = this.car; for (const k of h.hits) { crumple(c, h.yaw, ...k); if (this.world.track && k[4] > HARD * 1.1 && !this.wreck) { smash(c, h, k); this.wreck = 2.6; } } h.hits.length = 0; h.bump = h.landed = 0; const d = Math.hypot(this.x - game.cam.position.x, this.z - game.cam.position.z); c.root.visible = d < 900; if (!c.root.visible) return; const L = game.q.lod; if (d > L) c.far(true); else if (d < L * 0.84) c.far(false);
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
export function poseV(c, v) { c.vx = v.vx; c.vz = v.vz; pose(c, v.x, v.y, v.z, v.yaw, v.pitch, 0, 0, 0, v.steer, v.roll); c.wheels.forEach((w, i) => { w.userData.spin.rotation.x = v.wh[i].rot; w.position.y = w.userData.base + v.wh[i].off; }); }
// Every pair of cars that could touch, once per physics step
export function bumpCars() {
  const p = game.player, C = game.cops, L = game.rivals, w = game.world;
  for (let i = 0; i < C.length; i++) { carCar(p, C[i].v); for (let k = i + 1; k < C.length; k++) carCar(C[i].v, C[k].v); }
  for (let i = 0; i < L.length; i++) { if (L[i].far) continue; carCar(p, L[i].ph); for (let k = i + 1; k < L.length; k++) if (!L[k].far) carCar(L[i].ph, L[k].ph); }
  if (w.slabs) for (const s of w.slabs) if (s.awake) s.step(1 / 120, w);
}
// world-space contact (offset from the car centre) -> dent in that car's bodywork
export function crumple(c, yaw, ox, oz, nx, nz, v, tall) { const s = Math.sin(yaw), k = Math.cos(yaw), d = c.dent(ox * k - oz * s, tall ? 0.6 : 0.58, ox * s + oz * k, nx * k - nz * s, nx * s + nz * k, v, tall); if (c.loose.length) G.debris.take(c); return d; }
