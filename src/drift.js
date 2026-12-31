// Reads a slide off the car: angle, speed, how long, how far round, points and combo. Changes nothing about how the car drives.
import { clamp } from './noise.js';
export const FROM = 0.2; // rad: a car leaning on its tyres in a fast bend sits at 0.05 to 0.12, a slide starts beyond that
const HOLD = 0.9; // seconds a combo waits for the next slide
export class DriftMeter {
  constructor() { this.best = 0; this.total = 0; this.clear(); }
  clear() { this.angle = this.speed = this.time = this.chain = this.turned = this.path = this.hold = this.rounds = this.dir = this.flips = 0; this.on = false; this.mult = 1; this.x = this.z = null; }
  // The slide counts while the car travels: at least 9 km/h over the ground with the rear tyres really skidding. A car that only turns on the spot earns nothing.
  // Returns what a finished combo was worth, otherwise 0.
  step(dt, p) {
    const sp = p.speed, a = sp > 2 ? Math.atan2(p.vS, Math.abs(p.vF)) : 0, skid = Math.max(p.wh[2].slip, p.wh[3].slip), was = this.on, fwd = p.vF > -1; this.angle = a; this.speed = sp;
    this.on = !p.air && fwd && sp > 2.5 && Math.abs(a) > (was ? FROM * 0.8 : FROM) && skid > 0.05;
    if (p.hits.length && this.chain) { this.crash(); return 0; }
    if (this.on) {
      const dir = -Math.sign(a); if (this.dir && dir !== this.dir && this.hold > 0) { this.flips++; this.turned = 0; this.rounds = 0; } this.dir = dir; // the other way round without a pause: a link
      const go = this.x === null ? 0 : Math.hypot(p.x - this.x, p.z - this.z); this.path += go; this.time += dt; this.turned += p.r * dt; const n = Math.floor(Math.abs(this.turned) / 6.2832); if (n > this.rounds) this.rounds = n;
      this.chain += Math.min(Math.abs(a), 1.1) * go * 22; this.hold = HOLD; this.mult = 1 + Math.min(4, Math.floor(this.chain / 350) + this.flips);
    } else if (this.chain && (this.hold -= dt) <= 0) { const got = Math.round(this.chain * this.mult); this.total += got; this.best = Math.max(this.best, got); const L = { got, rounds: this.rounds, time: this.time }; this.clear(); this.last = L; return got; }
    this.x = p.x; this.z = p.z; return 0;
  }
  crash() { this.clear(); this.last = null; }
  get points() { return Math.round(this.chain); }
  get share() { return clamp(Math.abs(this.angle) / 1.05); } // how full the angle dial is, 60 degrees being full
}
