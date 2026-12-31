// A person on foot, as plain numbers: walking, running, jumping, climbing, being knocked over. The same rules for the player in the browser and in the tests.
import { clamp } from '../noise.js';
import { SEA } from './plan.js';

export const WALK = 1.65, JOG = 3.9, SPRINT = 6.7, STEP = 0.45, REACH = 2.15, TALL = 1.8; // m/s, and the heights a person steps over, pulls up on, and stands
const L = [], turn = (a, b, k) => a + clamp(Math.atan2(Math.sin(b - a), Math.cos(b - a)), -k, k);

export class Walker {
  constructor(w) { this.w = w; this.r = 0.32; this.health = 100; this.wind = 1; this.reset(0, 0, 0); }
  reset(x, z, yaw) { this.x = x; this.z = z; this.yaw = yaw; this.vx = this.vz = this.vy = 0; this.y = this.floor(x, z, 0.5); this.air = false; this.down = 0; this.climb = null; this.speed = 0; this.phase = 0; this.hurt = 0; this.since = 9; }
  // what one stands on: the ground, or the top of something no higher than a step above the feet
  floor(x, z, y) { let h = this.w.raw(x, z); const n = this.w.near(x, z, 0.6, L); for (let i = 0; i < n; i++) { const t = L[i], top = this.top(t); if (top > h && top < y + STEP && this.over(t, x, z, 0.16)) h = top; } return h; }
  top(t) { return t.b && !t.b.on ? -9 : t.type === 8 ? t.y + t.h : t.y + (t.tall ?? t.h ?? 6); }
  over(t, x, z, pad) { return t.type === 8 ? x > t.x0 - pad && x < t.x1 + pad && z > t.z0 - pad && z < t.z1 + pad : Math.hypot(x - t.x, z - t.z) < t.r + pad; }
  // c: x, z the direction to go in the world (length up to 1), pace 'walk' | 'jog' | 'sprint', jump. cars: bodies with x z yaw hl hw vx vz
  step(dt, c, cars = []) {
    this.since += dt; if (this.since > 6 && this.health > 0) this.health = Math.min(100, this.health + dt * (this.health < 50 ? 6 : 2));
    if (this.climb) { const k = this.climb; k.t += dt; const u = clamp(k.t / k.d), a = clamp(u * 1.5), b = clamp((u - 0.45) / 0.55); this.y = k.y0 + (k.y1 - k.y0) * a * a * (3 - 2 * a); this.x = k.x0 + (k.x1 - k.x0) * b; this.z = k.z0 + (k.z1 - k.z0) * b; if (u >= 1) { this.climb = null; this.air = false; this.vy = 0; } this.speed = 0; return; }
    let m = Math.min(1, Math.hypot(c.x, c.z)), sprint = c.pace === 'sprint' && this.wind > 0 && !this.tired; if (this.down > 0) { this.down -= dt; m = 0; }
    if (sprint && m > 0.1) { this.wind = Math.max(0, this.wind - dt / 11); if (!this.wind) this.tired = true; } else { this.wind = Math.min(1, this.wind + dt / 7); if (this.wind > 0.3) this.tired = false; }
    const want = m * (sprint ? SPRINT : c.pace === 'walk' ? WALK : JOG), l = Math.hypot(c.x, c.z) || 1, tx = (c.x / l) * want, tz = (c.z / l) * want, grip = this.air ? 1.6 : this.down > 0 ? 3 : want > 0.1 ? 11 : 14, k = 1 - Math.exp(-grip * dt);
    this.vx += (tx - this.vx) * k; this.vz += (tz - this.vz) * k; if (m > 0.05) this.yaw = turn(this.yaw, Math.atan2(c.x, c.z), dt * (this.air ? 3 : 10.5));
    if (c.jump && !this.air && this.down <= 0) { if (!this.grab()) { this.vy = 4.7; this.air = true; this.hop = true; } else return; }
    const ox = this.x, oz = this.z; this.move(dt, cars, ox, oz);
    this.speed = Math.hypot(this.x - ox, this.z - oz) / dt; const run = clamp((this.speed - 1.8) / 3); this.phase += dt * this.speed * (2.9 - 1.25 * run); // the legs turn over with the ground they cover
  }
  // carries the body through the world; body.js does the same with Jolt
  move(dt, cars, ox, oz) {
    this.x += this.vx * dt; this.z += this.vz * dt; this.push(); for (const q of cars) this.meet(q); this.push();
    if (this.w.raw(this.x, this.z) < SEA - 0.85) { this.x = ox; this.z = oz; this.vx = this.vz = 0; } // no further into the sea than the chest
    const f = this.floor(this.x, this.z, this.y); if (this.air) { this.vy -= 13.5 * dt; this.y += this.vy * dt; if (this.y <= f && this.vy <= 0) { this.y = f; this.touch(); } } else if (this.y - f > 0.5) { this.air = true; this.vy = 0; this.hop = false; } else this.y += (f - this.y) * Math.min(1, dt * 16);
  }
  push() {
    const n = this.w.near(this.x, this.z, this.r + 0.1, L); for (let i = 0; i < n; i++) {
      const t = L[i], top = this.top(t); if (top < this.y + STEP * 0.98 || t.soft) continue; let dx, dz, d, R = this.r;
      if (t.type === 8) { dx = this.x - clamp(this.x, t.x0, t.x1); dz = this.z - clamp(this.z, t.z0, t.z1); d = Math.hypot(dx, dz); if (d < 1e-5) { const a = Math.min(this.x - t.x0, t.x1 - this.x), b = Math.min(this.z - t.z0, t.z1 - this.z); if (a < b) { dx = this.x < t.x ? -1 : 1; dz = 0; R += a; } else { dz = this.z < t.z ? -1 : 1; dx = 0; R += b; } d = 1; this.x += dx * R; this.z += dz * R; continue; } } else { dx = this.x - t.x; dz = this.z - t.z; d = Math.hypot(dx, dz) || 1e-4; R += t.r; }
      if (d < R) { this.x += (dx / d) * (R - d); this.z += (dz / d) * (R - d); const v = (this.vx * dx + this.vz * dz) / d; if (v < 0) { this.vx -= (dx / d) * v; this.vz -= (dz / d) * v; } }
    }
  }
  meet(q) { // a car: solid when it stands, dangerous when it does not
    const X = this.x - q.x, Z = this.z - q.z; if (X * X + Z * Z > 16 || this.y > (q.y || 0) + (q.tall || 1.2) + 0.2) return; const s = Math.sin(q.yaw), c = Math.cos(q.yaw), a = X * c - Z * s, b = X * s + Z * c, ex = q.hw + this.r - Math.abs(a), ez = q.hl + this.r - Math.abs(b); if (ex <= 0 || ez <= 0) return;
    let nx, nz, d; if (ex < ez) { const g = Math.sign(a) || 1; nx = c * g; nz = -s * g; d = ex; } else { const g = Math.sign(b) || 1; nx = s * g; nz = c * g; d = ez; } this.x += nx * d; this.z += nz * d;
    const v = (q.vx - this.vx) * nx + (q.vz - this.vz) * nz; if (v > 3.2 && q.vx * nx + q.vz * nz > 3.2 && this.down <= 0) { this.vx = q.vx * 0.75 + nx * 2; this.vz = q.vz * 0.75 + nz * 2; this.vy = Math.min(4, 1 + v * 0.18); this.air = true; this.down = 1.6 + Math.min(1.6, v * 0.08); this.harm(v * 3.1); this.struck = v; } else { const u = this.vx * nx + this.vz * nz; if (u < 0) { this.vx -= nx * u; this.vz -= nz * u; } }
  }
  touch() { if (this.vy < -9.5) this.harm((-this.vy - 9.5) * 9); this.land = Math.min(1, -this.vy / 9); this.vy = 0; this.air = false; }
  harm(v) { this.health = Math.max(0, this.health - v); this.hurt = 1; this.since = 0; }
  grab() { // something chest-high in front: pull up on it instead of jumping
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), n = this.w.near(this.x + s * 0.7, this.z + c * 0.7, 0.4, L); let b = null; for (let i = 0; i < n; i++) { const t = L[i], h = this.top(t) - this.y; if (t.type !== 8 || h < STEP || h > REACH || !this.over(t, this.x + s * 0.75, this.z + c * 0.75, 0.05)) continue; if (!b || this.top(t) > this.top(b)) b = t; }
    if (!b) return false; const h = this.top(b) - this.y, x1 = this.x + s * 0.95, z1 = this.z + c * 0.95; this.climb = { t: 0, d: 0.32 + h * 0.26, y0: this.y, y1: this.top(b), x0: this.x, z0: this.z, x1, z1 }; this.vx = this.vz = 0; return true;
  }
}
