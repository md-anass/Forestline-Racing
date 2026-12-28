// Opponents and traffic, posing car models, and car-to-car contact.
import * as THREE from 'three';
import { makeCar } from './cars.js';
import { G, game } from './state.js';
import { Vehicle, derive } from './physics.js';
import { clamp, lerp } from './noise.js';

// Opponents and traffic sit in the same Vehicle the player drives and only get a throttle, brake and wheel.
// Beyond FAR metres from the camera they slide along their line instead, which costs next to nothing.
export const FAR = 260;
// Rivals keep their own engine, gearbox, weight and suspension. For a close race their power is moved towards 380 hp per tonne and they share one tyre.
export const rival = (s) => ({ ...s, power: lerp(1, 0.38 / (derive(s).hp / s.mass), 0.6), grip: 1.16, ice: 1.3, awd: 0.4, drift: 0.8 });
export class Driver {
  constructor(spec, color, path, s, lat, skill, alat, dir = 1) {
    this.car = makeCar(spec, color, { fancy: game.q.fancy }); game.scene.add(this.car.root); this.path = path; this.s = s; this.lat = this.base = lat; this.dir = dir; this.skill = skill; this.o = {}; this.q = {}; this.done = 0; this.spec = spec; this.ctl = { throttle: 0, brake: 0, steer: 0, hand: true };
    this.ph = new Vehicle(rival(spec), game.openWorld); this.prof = path.speeds(alat * skill, 5.2 * Math.min(1, alat / 7), Math.min(spec.top * 0.9, alat > 0 ? 82 : 20));
    this.n = 0; this.side = 0; this.sideT = 0; this.stuck = 0; this.rev = 0; this.far = false; this.fv = 0; this.brk = false; this.put(0);
  }
  get x() { return this.ph.x; } get z() { return this.ph.z; } get y() { return this.ph.y; } get yaw() { return this.ph.yaw; } get v() { return this.far ? this.fv : this.ph.speed; }
  line(s, lat, o) { const p = this.path; p.at(p.closed ? s : clamp(s, 0, p.len - 1), o); o.yaw += this.dir < 0 ? Math.PI : 0; o.x += Math.cos(o.yaw) * lat; o.z -= Math.sin(o.yaw) * lat; return o; }
  put(v) { const o = this.line(this.s, this.lat, this.o), h = this.ph; h.reset(o.x, o.z, o.yaw); h.vx = Math.sin(o.yaw) * v; h.vz = Math.cos(o.yaw) * v; h.speed = h.vF = v; this.stuck = this.rev = 0; this.idx = Math.round(this.s / this.path.step); }
  step(dt, go, all) {
    const near = Math.hypot(this.x - game.cam.position.x, this.z - game.cam.position.z); if (this.far ? near < FAR : near > FAR + 40) { this.far = !this.far; if (this.far) this.fv = this.ph.speed; else this.put(this.fv); }
    if (this.n-- <= 0) { this.n = 3; this.think(dt * 4, go, all); }
    if (this.far) { const w = this.want; this.fv += clamp(w - this.fv, -7 * dt, clamp(this.ph.d.pull(this.fv) - this.ph.d.drag(this.fv), 0, 7) * dt); this.s += this.fv * dt * this.dir; if (!game.race && this.path.closed) this.s = (this.s + this.path.len) % this.path.len; return; }
    this.ph.step(dt, this.ctl);
  }
  think(dt, go, all) {
    const p = this.path, h = this.ph, c = this.ctl, v = this.v; let off = 0;
    if (this.far) { const o = this.line(this.s, this.lat, this.o); h.x = o.x; h.z = o.z; h.yaw = o.yaw; h.y = 0; }
    else { // progress: nearest point of the line close to where we were
      let bi = this.idx, bd = 1e9; for (let k = -6; k <= 14; k++) { const i = this.idx + k * this.dir, j = p.i(i), d = Math.hypot(p.p[j * 2] - h.x, p.p[j * 2 + 1] - h.z); if (d < bd) { bd = d; bi = i; } } off = bd; const j = p.i(bi), y = p.yaw[j], f = (h.x - p.p[j * 2]) * Math.sin(y) + (h.z - p.p[j * 2 + 1]) * Math.cos(y);
      this.idx = bi; this.s = (p.closed ? bi : clamp(bi, 0, p.n - 1)) * p.step + clamp(f, -p.step, p.step); if (!game.race && p.closed) { const L = p.len; if (this.s < 0 || this.s >= L) { this.s = ((this.s % L) + L) % L; this.idx = Math.round(this.s / p.step); } }
    }
    let want = go ? this.prof[p.i(Math.round((this.s + this.dir * (3 + v * 0.16)) / p.step))] : 0;
    if (game.race) { want *= clamp(1 + (game.race.dist - this.s) / 900, 0.88, 1.08); if (this.done) want *= 0.45; if (!p.closed && this.s > p.len - 26 - v * 1.6) want = 0; }
    // look ahead for other cars: pick one side to pass on and keep to it, or match speed
    const sy = Math.sin(h.yaw), cy = Math.cos(h.yaw); let block = null, bf = 1e9; const see = (x, z, ov, me) => { const dx = x - h.x, dz = z - h.z, f = dx * sy + dz * cy, l = dx * cy - dz * sy; if (f > 1 && f < 9 + v * 0.7 && Math.abs(l) < 2.6 && f < bf && (ov < v + 2 || f < 9)) { bf = f; block = [l, ov]; } };
    see(game.player.x, game.player.z, game.player.speed); for (const d of all) if (d !== this) see(d.x, d.z, Math.cos(d.yaw - h.yaw) * d.v); this.sideT -= dt;
    if (block) { if (game.race && this.sideT <= 0) { this.side = Math.abs(block[0]) > 0.5 ? -Math.sign(block[0]) : this.lat > 0 ? -1 : 1; this.sideT = 1.4; } if (bf < 6.5 + v * (game.race ? 0.1 : 0.5) && (!game.race || Math.abs(block[0]) < 1.7)) want = Math.min(want, Math.max(0, block[1] * (bf < 6 ? 0.9 : 0.98))); } else if (this.sideT <= 0) this.side = 0;
    const lim = game.race ? (p === game.openWorld.paths.ice ? 6 : 4.4) : 3, cv = p.curv[p.i(Math.round((this.s + this.dir * (8 + v * 0.7)) / p.step))] * this.dir, tgt = game.race ? clamp((this.side ? this.lat + this.side * 3 : this.base * 0.7) + clamp(cv * 90, -1.8, 1.8), -lim, lim) : this.base; this.lat += clamp(tgt - this.lat, -2.6 * dt, 2.6 * dt) * clamp(v / 8); this.want = want; if (this.far) return;
    // Steering: the curve of the road, plus corrections for the direction of travel (not the nose, which points into a slide) and the distance from the line
    const ice = h.surf === 2, t = this.line(this.s + this.dir * clamp(1.5 + v * (ice ? 0.3 : 0.2), 2, 16), this.lat, this.q), wrap = (x) => Math.atan2(Math.sin(x), Math.cos(x)), n = this.line(this.s, 0, this.o), l = (h.x - n.x) * Math.cos(n.yaw) - (h.z - n.z) * Math.sin(n.yaw), course = v > 4 && h.vF > 0 ? Math.atan2(h.vx, h.vz) : h.yaw, e = wrap(t.yaw - h.yaw), beta = v > 4 && h.vF > 0 ? Math.atan2(h.vS, h.vF) : 0;
    const lock = lerp(0.62, 0.1, Math.pow(clamp(v / 62), 0.62)) * (ice ? 1.25 : 1), st = Math.atan(this.spec.wb * t.curv * this.dir) + wrap(t.yaw - course) * (ice ? 1.1 : 0.9) + Math.atan(((this.lat - l) * (ice ? 1.1 : 1.5)) / (v + 5));
    c.steer = clamp((st - 0.62 * clamp(beta, -0.6, 0.6)) / lock, -1, 1); if (Math.abs(e) > 0.6) want = Math.min(want, 11); if (Math.abs(this.lat - l) > 3.5) want *= 0.9; const dv = want - v; c.throttle = dv > 0 ? clamp(dv * 0.6, 0.12, 1) : 0; c.brake = dv < -1.2 ? clamp(-dv * (ice ? 0.12 : 0.22), 0, ice ? 0.6 : 1) : 0; c.hand = !go; this.brk = c.brake > 0.1 || !go;
    // wedged against something: back out, and as a last resort return to the road
    if (go && want > 3 && h.speed < 1.4) this.stuck += dt; else if (h.speed > 4) this.stuck = 0; if (this.stuck > 1.1 && this.rev <= 0) { this.rev = 1.3; this.stuck += 0.6; } if (this.rev > 0) { this.rev -= dt; c.throttle = 0; c.brake = 1; c.steer = -Math.sign(e || 1) * 0.8; } if (this.done && !p.closed) { c.steer = 0; c.throttle = 0; c.brake = 1; this.brk = true; return; } if (this.stuck > 4.5 || off > 32) { this.stuck = this.rev = 0; this.lat = this.base; this.put(4); }
  }
  // once per frame: dents, lamps and the visible model
  draw() {
    const h = this.ph, c = this.car; for (const k of h.hits) crumple(c, h.yaw, ...k); h.hits.length = 0; h.bump = h.landed = 0; const d = Math.hypot(this.x - game.cam.position.x, this.z - game.cam.position.z); c.root.visible = d < 900; if (!c.root.visible) return; if (d > 62) c.far(true); else if (d < 52) c.far(false);
    if (this.far) { const g = game.openWorld.ground(h.x, h.z, this.q).h, g2 = game.openWorld.ground(h.x + Math.sin(h.yaw) * 2, h.z + Math.cos(h.yaw) * 2, this.q).h; pose(c, h.x, g, h.z, h.yaw, Math.atan((g2 - g) / 2), 0, 0, 0, 0); } else poseV(c, h);
    c.M.tail.emissiveIntensity = this.brk ? 5 : 0.8; c.M.head.emissiveIntensity = G.lamp ? 9 : 3;
  }
  dispose() { this.car.dispose(); }
}
export const qa = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ');
export function pose(c, x, y, z, yaw, pitch, lean, dive, rot, steer, roll = 0) {
  c.root.position.set(x, y, z); c.root.quaternion.setFromEuler(eu.set(-pitch, yaw, roll)); c.body.rotation.set(dive, 0, lean);
  for (const w of c.wheels) { const u = w.userData; w.rotation.y = u.front ? steer : 0; u.spin.rotation.x = rot; }
}
export function clearRivals() { game.rivals.forEach((r) => r.dispose()); game.rivals = []; }
export function poseV(c, v) { pose(c, v.x, v.y, v.z, v.yaw, v.pitch, 0, 0, 0, v.steer, v.roll); c.wheels.forEach((w, i) => { w.userData.spin.rotation.x = v.wh[i].rot; w.position.y = w.userData.base + v.wh[i].off; }); }
// Car against car: three circles along each body, both sides get the same shove and the same dent.
export const RIB = [1.4, 0, -1.4];
export function clash(a, b) {
  const X = b.x - a.x, Z = b.z - a.z; if (X * X + Z * Z > 25 || Math.abs(a.y - b.y) > 1.6) return 0; const as = Math.sin(a.yaw), ac = Math.cos(a.yaw), bs = Math.sin(b.yaw), bc = Math.cos(b.yaw); let D = 1.9, N = null;
  for (const p of RIB) for (const r of RIB) { const dx = a.x + as * p - b.x - bs * r, dz = a.z + ac * p - b.z - bc * r, d = Math.hypot(dx, dz) || 0.01; if (d < D) { D = d; N = [dx / d, dz / d, p, r]; } } if (!N) return 0;
  const [nx, nz, p, r] = N, k = (1.9 - D) / 2; a.x += nx * k; a.z += nz * k; b.x -= nx * k; b.z -= nz * k; const vx = a.vx, vz = a.vz, j = a.impulse(nx, nz, p, -0.35, as, ac, b.vx, b.vz); b.impulse(-nx, -nz, r, -0.35, bs, bc, vx, vz);
  if (j > 1.5) { a.hits.push([as * p - nx * 0.95, ac * p - nz * 0.95, nx, nz, j, 0]); b.hits.push([bs * r + nx * 0.95, bc * r + nz * 0.95, -nx, -nz, j, 0]); } return j;
}
export function bumpCars() {
  for (const c of game.cops) clash(game.player, c.v); const L = game.rivals.filter((r) => !r.far); for (let i = 0; i < L.length; i++) { clash(game.player, L[i].ph); for (let k = i + 1; k < L.length; k++) clash(L[i].ph, L[k].ph); }
}
// world-space contact (offset from the car centre) -> dent in that car's bodywork
export function crumple(c, yaw, ox, oz, nx, nz, v, tall) { const s = Math.sin(yaw), k = Math.cos(yaw); return c.dent(ox * k - oz * s, tall ? 0.6 : 0.58, ox * s + oz * k, nx * k - nz * s, nx * s + nz * k, v, tall); }
