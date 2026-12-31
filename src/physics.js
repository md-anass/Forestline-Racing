// Four-wheel vehicle. Each corner has its own spring, damper, ground contact, tyre and turning wheel. The engine turns
// the driven wheels through the gearbox; the car only moves by what the tyres pass to the ground, so launches, gear
// changes, wheelspin, locked brakes, dive and lean all follow from forces. Forces are kept per kilogram of car.
import { clamp, lerp } from './noise.js';
import { MU, P, Q, boxBox, boxLine, boxRing, boxRound, carCar, shear, strike } from './contact.js';
const G = 9.81, RHO = 0.6, GRIP = [1.1, 0.72, 0.36, 0.5, 0.86], DRAG = [0, 0.35, 0.1, 0.9, 0.3], RPM = 60 / (2 * Math.PI), IW = 1.5; // by surface: 0 asphalt, 1 snow, 2 ice, 3 water, 4 dirt. RHO: half the air density; IW: one wheel's inertia
const ICE = 0.75, ASK = 0.85; // traction control: share of the grip the engine may always use on ice, and how far full steering holds the engine back
const LOAD = 0.15, HOT = 0.3; // a tyre carrying twice its normal weight grips 15 % less per kilogram; one skidding at 90 km/h or more has lost 30 %
const NUT = 0.8; // how far the nose may point into a donut, rad
const REST = 0.35; // seconds the car stands still before a held brake key becomes reverse
const AP = [0.16, 0.13], KP = 0.115, SOFT = [1, 1.4, 1.25, 1.2, 1.7]; // slip angle (rad; front, rear) and slip ratio at which a tyre grips best on asphalt; loose ground needs more. Wider rear tyres are stiffer: that is what keeps a car straight at speed
const tyre = (s) => Math.sin(1.45 * Math.atan(1.886 * s)); // grip against combined slip: 1 at the peak, then fading
export const slipFor = (u, surf = 0) => (SOFT[surf] * AP[0] * Math.tan(Math.asin(clamp(u, -0.97, 0.97)) / 1.45)) / 1.886; // the same curve backwards: front slip angle that gives the share u of the grip
const o = { h: 0, surf: 0, rd: 0 };
const FLAT = { arena: true, ground: (x, z, q) => { q.h = q.surf = q.rd = 0; return q; }, hit() {} }; // endless level asphalt
export const torqueAt = (c, rpm) => { if (rpm <= c[0][0]) return c[0][1]; for (let i = 1; i < c.length; i++) if (rpm <= c[i][0]) { const a = c[i - 1], b = c[i]; return a[1] + ((b[1] - a[1]) * (rpm - a[0])) / (b[0] - a[0]); } return 0; };
// Everything that can be worked out once from a car's numbers
const cache = new WeakMap();
export function derive(s) {
  let d = cache.get(s); if (d) return d; const T = s.torque, red = T[T.length - 1][0], pw = s.power || 1, ratio = s.gears.map((g) => g * s.final); let kw = 0, peak = 0;
  for (let r = 1000; r <= red; r += 25) { const t = torqueAt(T, r) * pw; kw = Math.max(kw, (t * r) / RPM / 1000); peak = Math.max(peak, t); }
  // change up where the next gear pulls harder; change down a little below the speed where the lower one would
  const up = ratio.map((g, i) => { const n = ratio[i + 1]; if (!n) return Infinity; for (let r = red * 0.5; r < red * 0.985; r += 25) if (torqueAt(T, (r * n) / g) * n > torqueAt(T, r) * g) return r; return red * 0.985; });
  const down = ratio.map((g, i) => (i ? up[i - 1] * (g / ratio[i - 1]) * 0.88 : 0));
  const pull = (v) => { let f = 0; for (const g of ratio) { const r = (v / s.R) * g * RPM; if (r <= red) f = Math.max(f, (Math.min(torqueAt(T, Math.max(r, s.idle)) * pw, s.hold || Infinity) * g * s.eff) / s.R); } return f / s.mass; }, drag = (v) => (RHO * s.cda * v * v) / s.mass + s.crr * G;
  let top = 10; while (top < 160 && pull(top) > drag(top)) top += 0.05;
  const a = s.wb * (1 - s.wf), b = s.wb * s.wf, wf = 2 * Math.PI * s.fr, wr = 2 * Math.PI * s.rr;
  d = { red, kw, hp: kw * 1.341, peak, ratio, up, down, pull, drag, top, a, b, n0: [(G * s.wf) / 2, (G * (1 - s.wf)) / 2], sag: [G / (wf * wf), G / (wr * wr)], k: [(wf * wf * s.wf) / 2, (wr * wr * (1 - s.wf)) / 2], c: [s.damp * wf * s.wf, s.damp * wr * (1 - s.wf)], kz: a * b * s.spin, kp: a * b * s.spin * 0.96, kr: 0.14 * s.W * s.W, launch: Math.min(red * 0.62, Math.max(2200, T.find((p) => p[1] > peak / pw * 0.86)[0])),
    free: clamp(0.3 + (s.drift - 0.8) * 1.0, 0.3, 0.85), esc: Math.max(0.09, 0.07 + (s.drift - 0.8) * 0.25), rack: clamp(1.12 - (s.mass - 1480) / 2600 + (s.fr - 1.9) * 0.12, 0.8, 1.2) * (s.quick || 1), send: clamp((s.drift - 0.8) * 4), rear: (s.awd >= 1 ? 1.0 : 1.1) - 0.1 * (s.drift - 0.8), lag: s.lag ?? (/turbo/.test(s.engine) && !/hybrid/.test(s.engine) ? 0.45 : 0), spool: s.spool || 1, hold: s.hold ? s.hold : Infinity, drive: s.awd <= 0 ? 'RWD' : s.awd >= 1 ? 'FWD' : 'AWD' };
  cache.set(s, d); return d;
}
// A car's figures, driven rather than stated: the same simulation the game uses, on level dry asphalt
export function bench(s) {
  const d = derive(s); if (d.bench) return d.bench; const v = new Vehicle(s, FLAT), dt = 1 / 120, c = { throttle: 1, brake: 0, steer: 0, hand: false }; let t = 0;
  while (v.speed < 27.78 && t < 30) { v.step(dt, c); t += dt; } c.throttle = 0; c.brake = 1; const z = v.z; let n = 0; while (v.speed > 0.7 && n++ < 1200) v.step(dt, c);
  return (d.bench = { t100: t, stop: v.z - z, top: d.top * 3.6, hp: d.hp });
}
// The longer test for the workshop: 0-200, a steady bend, how quickly the car answers the wheel, and the fourth hard stop in a row from 200 km/h
export function trial(s) {
  const d = derive(s); if (d.trial) return d.trial; const dt = 1 / 120, v = new Vehicle(s, FLAT), c = { throttle: 1, brake: 0, steer: 0, hand: false }, r = { ...bench(s) }; let t = 0;
  while (v.speed < 55.56 && t < 40) { v.step(dt, c); t += dt; } r.t200 = v.speed >= 55.5 ? t : 0; r.wheelHp = d.hp * s.eff;
  const at = (kmh) => { v.reset(0, 0, 0); v.vz = v.speed = v.vF = kmh / 3.6; c.brake = c.steer = c.throttle = 0; }; // from rolling straight ahead
  at(100); r.turn = 0; let g = 0, m = 0; for (let i = 0; i < 420; i++) { c.steer = Math.min(1, c.steer + dt * 5.2 * d.rack / 1.66); c.throttle = clamp((27.78 - v.speed) * 0.5); v.step(dt, c); if (!r.turn && Math.abs(v.r * v.speed) > 6) r.turn = (i + 1) * dt; if (i > 240) { g += Math.abs(v.r) * v.speed; m++; } } r.g = g / m / G;
  at(60); g = m = 0; for (let i = 0; i < 360; i++) { c.steer = Math.min(1, i / 40); c.throttle = clamp((16.67 - v.speed) * 0.5); v.step(dt, c); if (i > 200) { g += Math.abs(v.r) * v.speed; m++; } } r.g60 = g / m / G;
  let disc = [60, 60]; for (let k = 0; k < 4; k++) { at(200); v.disc = disc; let i = 0; c.brake = 1; while (v.speed > 0.7 && i++ < 1600) v.step(dt, c); r[k ? 'hot' : 'cold'] = v.z; disc = v.disc.map((q) => 20 + (q - 20) * 0.9); } return (d.trial = r);
}
export class Vehicle {
  constructor(spec, world) { this.hits = []; this.nl = []; this.nc = 0; this.w = world; this.abs = this.tc = true; this.manual = false; this.wh = [0, 1, 2, 3].map(() => ({ h: 0, c: 0, n: 0, surf: 0, x: 0, z: 0, off: 0, slip: 0, om: 0, rot: 0, k: 0 })); this.setSpec(spec); this.reset(0, 0, 0); }
  setSpec(s) { this.s = s; const d = (this.d = derive(s)); this.a = d.a; this.b = d.b; this.tr = s.W / 2 - s.tw / 2 - 0.02; this.im = 1 / s.mass; this.iI = 1 / (s.mass * d.kz); this.hl = s.L / 2; this.hw = s.W / 2; this.tall = s.H * 0.8; if (this.g > s.gears.length) this.g = s.gears.length; }
  reset(x, z, yaw) {
    this.x = x; this.z = z; this.yaw = yaw; this.free = false; this.torn = this.daze = this.vx = this.vz = this.vy = this.r = this.steer = 0; this.y = this.w.ground(x, z, o).h; this.surf = o.surf; this.rd = o.rd; const d = this.d;
    this.undo = this.speed = this.braking = this.vF = this.vS = this.slip = this.wspin = this.ax = this.ay = this.vp = this.vr = 0; this.air = false; this.bump = 0; this.g = this.gear = 1; this.rpm = this.s.idle / d.red; this.erpm = this.s.idle; this.landed = 0; this.drift = this.nut = this.rear = this.tail = 0; this.fa = this.s.awd; this.wheelRot = 0; this.airT = 0; this.shiftT = this.hold = 0; this.want = 0; this.fresh = true; this.rest = REST; this.back = this.line = false; this.boost = this.mid = this.lock = 0; this.disc = [60, 60]; this.fade = [1, 1]; this.soak = [0, 0]; this.water = 80; this.cook = 1; this.gx = 1e9; this.gz = this.crushed = 0;
    const sy = Math.sin(yaw), cy = Math.cos(yaw); this.wh.forEach((w, i) => { const f = i < 2 ? 0 : 1, lz = f ? -this.b : this.a, lx = i % 2 ? -this.tr : this.tr; w.h = this.w.ground(x + sy * lz + cy * lx, z + cy * lz - sy * lx, o).h; w.c = d.sag[f]; w.n = d.n0[f]; w.off = w.slip = w.om = w.k = 0; });
    const h = this.wh.map((w) => w.h); this.pitch = Math.atan((h[0] + h[1] - h[2] - h[3]) / 2 / this.s.wb); this.y = (h[2] + h[3]) / 2 + Math.sin(this.pitch) * this.b; this.roll = Math.atan((h[0] + h[2] - h[1] - h[3]) / 2 / (2 * this.tr));
  }
  // A gear change asked for by the driver. Refused if it would over-rev the engine.
  shift(n) { const g = clamp(this.g + n, 1, this.d.ratio.length); if (g === this.g || this.gear === 0 || (Math.abs(this.vF) / this.s.R) * this.d.ratio[g - 1] * RPM > this.d.red * 1.02) return false; this.g = this.gear = g; this.shiftT = this.s.shift; return true; }
  // Torque at the wheels, summed over the driven ones, in Nm per kilogram
  engine(dt, thr, rev, vF) {
    const s = this.s, d = this.d, W = this.wh, wF = (W[0].om + W[1].om) / 2, wR = (W[2].om + W[3].om) / 2, om = s.awd <= 0 ? wR : s.awd >= 1 ? wF : wF * this.fa + wR * (1 - this.fa);
    this.hold -= dt; if (this.shiftT > 0) this.shiftT -= dt; if (this.manual && this.g > 1 && Math.abs(vF) < 1 && thr < 0.1) this.g = 1;
    if (!rev && !this.manual && this.shiftT <= 0 && this.hold <= 0 && !this.air) { // automatic: judged by road speed so a little wheelspin does not fool it, but it will not sit on the rev limit
      const k = lerp(this.braking ? 0.72 : 0.5, 1, clamp(thr * 1.25)), r = (Math.abs(vF) / s.R) * d.ratio[this.g - 1] * RPM; let g = this.g;
      const spun = Math.abs(om) * d.ratio[this.g - 1] * RPM; if (g < d.ratio.length && this.slip < 0.35 && (thr > 0.6 || Math.abs(this.ay) < 3) /* no change up in the middle of a bend */ && (r > d.up[g - 1] * k || (spun > d.red * 0.98 && r > d.red * 0.5))) g++; else if (spun < d.down[g - 1] * k * 1.05) while (g > 1 && (Math.abs(vF) / s.R) * d.ratio[g - 1] * RPM < d.down[g - 1] * k) g--;
      if (g !== this.g) { this.g = g; this.shiftT = s.shift; this.hold = s.shift + 0.28; }
    }
    this.gear = rev ? 0 : this.g; const ratio = d.ratio[rev ? 0 : this.g - 1], wr = Math.abs(om) * ratio * RPM, slipTo = lerp(s.idle, d.launch, thr); // below this the clutch slips
    const tgt = Math.max(wr, slipTo); this.erpm += clamp(Math.min(tgt, d.red * 1.03) - this.erpm, -d.red * 7 * dt, d.red * 9 * dt); this.ratio = ratio; this.locked = wr >= slipTo;
    const bite = this.shiftT > 0 ? clamp(1 - this.shiftT / s.shift / 0.4) : 1; if (!bite) return 0; const pw = s.power || 1; let t = wr > d.red ? 0 : torqueAt(s.torque, Math.max(wr, slipTo)) * pw * thr * (1 - d.lag * (1 - this.boost)); if (t > d.hold) t = d.hold; /* the clutch slips */ if (s.soft && this.g < 3 && !rev) t *= s.soft[this.g - 1]; if (s.heat) t *= this.cook;
    if (d.lag) this.boost += (thr - this.boost) * Math.min(1, dt * (thr < this.boost ? 2 : (1.2 + 8 * (this.erpm / d.red) ** 2) * d.spool)); // exhaust-driven: quick at high revs, slow at low ones
    if (wr > s.idle * 1.15) t -= d.peak * (0.05 + 0.13 * (wr / d.red)) * (1 - thr); // engine braking
    return (bite * t * ratio * (t > 0 ? s.eff : 1) * (rev ? -1 : 1)) / s.mass;
  }
  step(dt, c) {
    if (this.torn) this.torn = this.torn < 0.01 ? 0 : this.torn * 0.98;
    const s = this.s, d = this.d, W = this.wh, sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), tr = this.tr, sp0 = Math.sin(this.pitch), sr = Math.sin(this.roll);
    let vF = this.vx * sy + this.vz * cy, vS = this.vx * cy - this.vz * sy; const sp = Math.hypot(vF, vS);
    if (this.fresh) { this.fresh = false; for (const w of W) w.om = vF / s.R; if (vF > 3) { let g = 1; while (g < d.ratio.length && (vF / s.R) * d.ratio[g - 1] * RPM > d.up[g - 1] * 0.8) g++; this.g = this.gear = g; } }
    this.w.ground(this.x, this.z, o); this.surf = o.surf; this.rd = o.rd;
    // ---- suspension
    let up = 0, tp = 0, tl = 0, down = 0; const stop = 0.09 + (s.ride || 0), load = s.load || LOAD; // a lowered car reaches its bump stops sooner
    for (let i = 0; i < 4; i++) {
      const w = W[i], f = i < 2 ? 0 : 1, lz = f ? -this.b : this.a, lx = i % 2 ? -tr : tr, sag = d.sag[f], K = d.k[f]; w.x = this.x + sy * lz + cy * lx; w.z = this.z + cy * lz - sy * lx; this.w.ground(w.x, w.z, o); w.h = o.h; w.surf = o.surf;
      const corner = this.y + lz * sp0 + lx * sr, comp = sag + w.h - corner, rate = clamp((comp - w.c) / dt, -3, 3); w.c = comp; w.off = clamp(comp - sag, -0.13, 0.12);
      let n = 0; if (comp > 0) { n = K * comp + d.c[f] * rate + (comp > sag + stop ? (comp - sag - stop) * K * 5 : 0); n = clamp(n, 0, 34); down++; } w.n = n;
    }
    for (let x = 0; x < 2; x++) { const l = W[x * 2], r = W[x * 2 + 1], q = clamp((l.c - r.c) * s.arb[x] * 0.5, -4, 4); if (l.n > 0 && r.n > 0) { const e = clamp(q, -l.n, r.n); l.n += e; r.n -= e; } }
    for (let i = 0; i < 4; i++) { const n = W[i].n; up += n; tp += (i < 2 ? this.a : -this.b) * n; tl += (i % 2 ? -tr : tr) * n; }
    const was = this.air; this.air = down === 0; this.airT = this.air ? this.airT + dt : 0;
    if (was && !this.air && this.vy < -2.6) this.landed = Math.min(1, -this.vy / 9);
    // ---- steering. Full lock asks the front tyres for all they have and no more: the wheel angle for the tightest bend this wheelbase can hold at
    // this speed on this ground (bend), plus the slip angle at which the tyres grip best. The wheels also tend to roll the way the front axle is
    // travelling, as castor makes them do, so they point into a slide by themselves and the driver steers from there.
    const beta = sp > (this.drift > 0.2 ? 1.5 : 4) ? Math.atan2(vS, Math.abs(vF)) : 0, out0 = Math.abs(beta) > 0.13, bend = Math.min(0.6, Math.atan((s.wb * GRIP[this.surf] * s.grip * G) / Math.max(1, sp * sp))), roll4 = vF > 0 ? clamp((sp - 2) / 4) : 0;
    const dr0 = this.drift, power = dr0 * clamp(c.throttle * 1.4 - 0.2) * clamp(1.2 - this.fa * this.fa * 1.2); let tgt = c.steer * (bend + AP[0] * SOFT[this.surf]) * (1 - 0.35 * power); if (roll4) tgt += roll4 * lerp(0.06 + 0.15 * clamp((sp - 8) / 27), 0.14, dr0) * clamp(this.ay / Math.max(sp, 4) - this.r, -1, 1) + power * slipFor((this.rear * this.b) / this.a, this.surf) * (out0 ? 1 : 0) + // steadies the rotation; in a drift under power also holds the front tyres where they balance the rear ones, so the angle stays until the driver changes it
       0.85 * roll4 * (clamp(Math.atan2(vS + this.r * this.a, Math.max(vF, 2.5)), -0.9, 0.9) - c.steer * bend);
    const nut = this.nut, pace = this.pace = (s.awd > 0 ? 5.6 : 5) * Math.max(0.7, Math.sqrt(GRIP[this.surf])); if (nut) { const af = Math.atan2(vS + this.r * this.a, Math.max(vF, 1.2)), turn = Math.sign(this.r), room = clamp(0.65 + (clamp(NUT + 0.14 * (sp - pace), 0.55, 1.15) + beta * turn) * 2.4 - 0.75 * (this.r - (this.ay * vF - this.ax * vS) / Math.max(sp * sp, 6)) * turn, -1, 1 + clamp((sp - pace) * 1.2, 0, 3)); tgt = lerp(tgt, af + c.steer * AP[0] * SOFT[this.surf] * room, nut); }
    if (c.wheel != null) tgt = c.wheel; const far = Math.abs(beta) > 0.2 ? 0.78 : 0.62; this.steer += clamp(clamp(tgt, -far, far) - this.steer, -(5 + 3 * nut) * dt, (5 + 3 * nut) * dt); // computer drivers say how far to turn the wheels
    // ---- pedals. Which way the gearbox drives is remembered: S brakes until the car has stood still for a moment and only then selects reverse,
    // W does the same the other way round. Both together: the brake wins while the car moves, and at a standstill they hold the car on the
    // axle that is not driven (line lock), so the engine can spin the driven wheels against the road: a burnout.
    let thr = 0, brake = 0; const W1 = c.throttle, S1 = c.brake; this.rest = Math.abs(vF) < 0.6 && sp < 1.2 ? this.rest + dt : 0;
    // all three keys held down: once the car is turning on its spinning rear wheels, full power beats the lever, so the donut goes on instead of dying on locked wheels
    if (!c.hand || c.throttle < 0.7 || Math.abs(c.steer) < 0.4 || this.s.awd >= 1 || (this.free && this.nut < 0.2)) this.free = false; else if (this.nut > 0.6 && !this.line && this.speed < 5) this.free = true; const hand = c.hand && !this.free;
    if (this.back ? vF > 0.6 || (W1 > 0 && vF > -0.5) : S1 > 0 && !W1 && !hand && this.rest > REST) this.back = !this.back; const rev = this.back;
    if (rev) { if (W1) brake = W1; else thr = vF > -11 ? S1 * 0.6 : 0; }
    else { brake = S1; thr = W1; if (vF < -0.5 && W1) { brake = Math.max(brake, W1); thr = 0; } }
    this.line = !rev && thr > 0.3 && (brake > 0.3 || !!hand) && Math.abs(vF) < (this.line ? 3 : 0.5) && sp < 4; if (!this.line) thr *= 1 - Math.min(1, brake * 1.25);
    if (hand && !c.throttle) thr = 0; this.braking = brake;
    // A drift the driver asked for, with the handbrake or by steering against the slide and keeping the power on: traction control stands back and all-wheel drive sends more to the rear, until the car is straight again
    const low = clamp((11 - sp) / 3) * clamp(this.drift * 5), side = sp > (low ? 1.5 : 4) ? lerp(beta, Math.atan2(vS - this.r * this.b, Math.max(Math.abs(vF), 1)), low) : 0, out = Math.abs(side), into = Math.sign(side); // at walking pace the middle of a car moves inwards even when nothing slides, so there the rear axle tells
    this.undo = out > 0.08 && c.steer * into > 0.85 ? this.undo + dt : 0; // how long the driver has held full opposite steering: short taps balance a drift, holding it ends it
    this.drift = clamp(this.drift + ((hand && sp > 1) || (this.line && Math.abs(c.steer) > 0.4) ? 8 : this.drift > 0.25 && this.wspin > 0.35 && sp < 7 && thr > 0.7 && Math.abs(c.steer) > 0.4 && s.awd < 1 ? 2 /* wheels still spinning from a burnout */ : out < 0.13 ? (thr > 0.7 ? (Math.abs(c.steer) > 0.5 && s.awd < 1 ? -0.7 : -2.5) : -8) : thr > 0.55 ? (this.undo > 0.35 ? -4 : c.steer * into > 0.2 ? 3 : Math.abs(c.steer) < 0.1 && this.tc ? -0.8 /* hands off the wheel: the slide dies away */ : out > 0.2 && (!this.tc || this.drift > 0.1) ? 2 : -0.5) : -2.5) * dt); const dr = this.drift;
    { const turn = Math.sign(this.r), go = c.wheel == null && (s.awd < 1 || hand) && dr > 0.3 && thr > 0.4 && vF > -1 && c.steer * turn > 0.25 && Math.abs(this.r) > 0.1 + 0.2 * GRIP[this.surf]; this.nut = clamp(this.nut + (go ? 6 * clamp((13 - sp) / 2, -1, 1) : c.steer * turn < -0.2 || thr < 0.3 ? -8 : -2.5) * dt); }
    // the centre clutch of an all-wheel-drive car: hands torque to the axle that is not spinning, rearwards under power in a bend as far as the car's character goes, and nearly all of it to the rear in a drift or a burnout
    if (s.awd > 0 && s.awd < 1) { const d1 = Math.max(W[0].k, W[1].k) - Math.max(W[2].k, W[3].k); this.mid += (clamp(d1 * 5 + 0.5 * d.send * thr * Math.abs(c.steer), -0.5, 0.75) - this.mid) * Math.min(1, dt * 14); }
    this.fa = s.awd < 1 ? clamp(s.awd * (1 - (this.line ? 0.8 : Math.max(0.7 * dr, this.mid, this.nut * clamp(0.7 + (sp - this.pace) * 0.15, 0.7, 1)))), 0, 0.6) : 1; const drive = this.engine(dt, thr, rev, vF) * (hand && !this.line && s.awd < 1 ? 0 : 1); // the handbrake opens the clutch, except where the engine drives the other axle: a front-drive car is pulled round its locked rear wheels
    const cs = Math.cos(this.steer), ss = Math.sin(this.steer); let ax = 0, ay = 0, ar = 0;
    if (!this.air) {
      const ask = ASK * Math.abs(c.steer) * (1 - dr) * clamp((sp - 5) / 4); // traction control watches the steering wheel: grip wanted for turning is not all spent on driving. How much a car's rear wheels may take regardless is d.free: that is what lets a muscle car step out and keeps a hypercar planted
      const tc = this.tc && !this.line, esc = d.esc * lerp(1, 0.6, clamp((sp - 22) / 28)), calm = tc ? lerp(clamp(1 - (out - esc) / 0.14, 0.15), 1, dr) : 1; // stability control eases the engine off when the tail is further out than this car allows
      const roll = clamp(sp / 2.5); // tyres only build side force once the car is rolling
      const df = (RHO * s.cla * sp * sp) / s.mass / G, dF = 1 + df * (1 + (s.press || 0) / s.wf), dR = 1 + df * (1 - (s.press || 0) / (1 - s.wf));
      const aR = Math.atan2(vS - this.r * this.b, Math.max(Math.abs(vF), 2.5)), Rw = s.R; const rear = s.awd >= 1 ? d.rear + 0.08 * clamp((sp - 26) / 22) : d.rear; /* a front-drive car's tail is light: lively in slow bends, calmed by the electronics at speed */ let spin = 0, fyr = 0, nf = 0; const nutR = s.awd >= 1 ? 0 : this.nut, turned = 0.9 * clamp((Math.abs(c.steer) - 0.3) / 0.4);
      for (let i = 0; i < 4; i++) {
        const w = W[i], front = i < 2, f = front ? 0 : 1, lz = front ? this.a : -this.b, lx = i % 2 ? -tr : tr, share = (front ? this.fa : 1 - this.fa) / 2;
        const cap = GRIP[w.surf] * s.grip * (w.surf === 2 ? s.ice : (w.surf === 1 || w.surf === 4) && s.loose ? s.loose : 1) * (s.ga ? s.ga[f] : 1) * clamp(1 + load - load * (w.n / d.n0[f]), 0.7, 1.08) * (1 - HOT * clamp(Math.abs(w.om * Rw - vF) / 25)) * w.n * (front ? dF : dR * rear);
        // speed of the contact patch along and across the wheel
        const hx = vF - this.r * lx, hy = vS + this.r * lz, vl = front ? hx * cs + hy * ss : hx, vt = front ? hy * cs - hx * ss : hy, den = Math.max(Math.abs(vl), 3), sySlip = vt / Math.max(Math.abs(vl), 2.5) / AP[f] / SOFT[w.surf], left = Math.sqrt(1 - Math.min(0.96, sySlip * sySlip * roll)); // share of the grip that cornering leaves for driving and braking
        const I = (IW + (share && this.locked ? s.ie * this.ratio * this.ratio * share : 0)) / s.mass / dt; // wheel, plus the engine turning with it
        let t = drive * share * calm; if (tc && Math.abs(t) > 0) { const m = cap * lerp(lerp(0.9 * Math.max(w.surf === 2 ? ICE : front ? 0.3 : d.free, Math.min(left, Math.sqrt(1 - ask * ask))), 1.25, dr), 3, nutR) * Rw + (I * dt * Math.max(0, this.ax * Math.sign(t))) / Rw; t = clamp(t, -m, m); const k = lerp(lerp(w.surf === 2 ? 0.16 : 0.09, 0.34, dr), 2.2, nutR); if (w.k * Math.sign(t) > k) t *= clamp(1 - (Math.abs(w.k) - k) * 9, 0.08); }
        let tb = brake * s.brk * G * (front ? s.bias : 1 - s.bias) * 0.5 * Rw; if (s.heat) tb *= this.fade[f]; const pads = tb; if (this.line) tb = front === s.awd < 1 ? Math.max(tb * (1 - turned), cap * 1.25 * (1 - turned) * Rw) : 0; /* with the wheel turned the held axle is let go a little: the car swings round it */ else if (tb && this.abs) { tb = Math.min(tb, cap * (front ? 0.98 * Math.max(0.62, left) : 0.86 * Math.max(0.5, left)) * Rw); if (w.k * Math.sign(vl) < -0.1) tb *= clamp(1 - (Math.abs(w.k) - 0.1) * 9, 0.05); }
        if (hand && !front && !this.line) tb = Math.max(tb, cap * 1.25 * Rw); // strong enough to lock the rear wheels
        // the wheel's new speed, solved together with the grip it creates so that it stays steady at 120 steps a second
        let om = w.om, F = 0, sx = 0, S = 0;
        for (let k = 0; k < 2; k++) { sx = (om * Rw - vl) / den / KP; S = Math.hypot(sx, sySlip) || 1e-6; const ks = (cap * tyre(S)) / S / KP / den, D = I + Rw * Rw * ks; let n = (I * w.om + t + Rw * ks * vl) / D; if (tb) n -= Math.sign(n) * Math.min(Math.abs(n), tb / D); om = k ? n : (om + n) / 2; }
        sx = (om * Rw - vl) / den / KP; S = Math.hypot(sx, sySlip) || 1e-6; F = (cap * tyre(S)) / S; w.om = om; w.k = (om * Rw - vl) / den; if (s.heat && pads && !this.line) this.soak[f] += Math.min(tb, pads) * Math.abs(om) * s.mass * dt;
        const fx = F * sx, fy = -F * sySlip * (0.08 + 0.92 * roll), X = front ? fx * cs - fy * ss : fx, Y = front ? fy * cs + fx * ss : fy; ax += X; ay += Y; if (front) nf += cap; else fyr += Y; ar += (lz * Y - lx * X) / d.kz;
        w.slip = sp > 2.5 || Math.abs(w.k) > 0.3 ? Math.min(1.3, Math.max(0, (S - 0.62) * 0.55)) : 0; if (share && thr) spin = Math.max(spin, Math.abs(om * Rw) - Math.abs(vl)); // how hard this tyre slides: skid marks, smoke, sound
      }
      // limited-slip differentials: hold the two wheels of a driven axle near the speeds the bend asks for
      for (let x = 0; x < 2; x++) if (x ? this.fa < 1 : this.fa > 0) { const l = W[x * 2], q = W[x * 2 + 1], m = (l.om + q.om) / 2, e = (this.r * tr) / Rw, k = s.lsd * 0.3; l.om += (m - e - l.om) * k; q.om += (m + e - q.om) * k; }
      this.lock = brake && sp > 4 ? W.filter((w) => w.k < -0.5).length / 4 : 0; // share of the wheels that are locked: heard as squealing
      this.wspin = lerp(this.wspin, clamp(spin / 14) + (hand && sp > 4 ? 0.2 : 0), 0.1);
      this.rear += (clamp(fyr / (nf || 1), -1, 1) - this.rear) * Math.min(1, dt * 12); // sideways push of the rear tyres as a share of what the front ones can give
      const tx = ax, ty = ay, gr = clamp((W[0].h + W[1].h - W[2].h - W[3].h) / 2 / s.wb, -0.6, 0.6), bk = clamp((W[0].h + W[2].h - W[1].h - W[3].h) / 2 / (2 * tr), -0.6, 0.6);
      ax -= Math.sign(vF) * Math.min(Math.abs(vF) * 4, s.crr * G + DRAG[this.surf] + (RHO * s.cda * vF * vF) / s.mass) + G * gr * 0.95; ay -= G * bk * 0.5; if (this.surf === 1 || this.surf === 4) ax -= vF * 0.055; if (this.surf === 3) ax -= vF * Math.abs(vF) * 0.014 + vF * 0.1;
      vF += ax * dt; vS += ay * dt; this.r += ar * dt;
      // stability control: brakes a rotation that is carrying the tail further out than the driver asked for
      // and after a slide it catches the swing back, so the car comes straight instead of snapping the other way
      this.tail = Math.max(out, this.tail * Math.exp(-1.4 * dt)); const swing = clamp((this.tail - 0.16) / 0.2) * (1 - dr) * clamp(1.4 - thr), wild = this.r * beta < 0 ? clamp((out - lerp(lerp(this.tc ? Math.max(0.09, esc) : 0.5, 0.52, dr), NUT + 0.25, this.nut) * (1 - 0.7 * swing)) / 0.3) : 0;
      this.r = lerp(clamp(this.ay / Math.max(sp, 4), -1, 1), this.r, Math.exp(-4.5 * swing * dt)) * Math.exp(-(0.5 + 5 * wild) * dt);
      const slow = clamp(1 - (sp - 1.5) / 4) * (1 - dr) * (1 - clamp(spin / 6 - 0.3)); if (slow > 0) { // at walking pace the wheels simply roll where they point, unless the car has been knocked harder than its tyres can hold
        const hold = GRIP[this.surf] * s.grip * G * dt * 1.5, dr = (hold * s.wb) / 2 / d.kz; this.r += clamp(((vF * Math.tan(this.steer)) / s.wb - this.r) * slow * Math.min(1, dt * 25), -dr, dr); vS -= clamp(vS * (1 - Math.exp(-slow * 14 * dt)), -hold, hold); }
      if (!c.throttle && !c.brake && Math.abs(vF) < 0.4 && Math.abs(vS) < 0.6) { vF *= 0.9; vS *= 0.9; this.r *= 0.9; if (Math.abs(vF) < 0.05) vF = 0; }
      // weight transfer: tyre forces act at the ground, the mass sits above it
      tp += s.cg * clamp(tx, -14, 14); tl += s.cg * clamp(ty, -14, 14);
      this.ax = lerp(this.ax, clamp(ax, -14, 14), 0.06); this.ay = lerp(this.ay, clamp(ay, -14, 14), 0.06); this.slip = sp > 3 ? Math.abs(aR) : 0;
      this.vx = vF * sy + vS * cy; this.vz = vF * cy - vS * sy;
    } else { // in the air: the wheels turn freely and the nose follows the flight path
      this.slip = 0; for (const w of W) { w.slip = w.k = 0; w.om += (vF / s.R - w.om) * dt * 0.8; } for (let i = 0; i < 4; i++) { const h = (i < 2 ? this.fa : 1 - this.fa) / 2; if (h) W[i].om += ((drive * h * s.mass) / (IW + s.ie * this.ratio * this.ratio * h)) * dt; }
      this.vp += (clamp(Math.atan2(this.vy, Math.max(10, sp)), -0.3, 0.3) - this.pitch) * 1.6 * dt - this.vp * 1.2 * dt; this.vr += -this.roll * 3 * dt - this.vr * 1.5 * dt; }
    if (up < 5 && this.y - (W[0].h + W[1].h + W[2].h + W[3].h) / 4 < 0.4) this.vy -= 9 * dt; // springs pull the wheels down over small crests
    this.vy += (up - G) * dt; this.y += this.vy * dt; if (!this.air) { this.vp += (tp / d.kp) * dt; this.vr += (tl / d.kr) * dt; }
    this.vp = clamp(this.vp, -4, 4); this.vr = clamp(this.vr, -5, 5); this.pitch = clamp(this.pitch + this.vp * dt, -0.7, 0.7); this.roll = clamp(this.roll + this.vr * dt, -0.7, 0.7);
    const base = (W[0].h + W[1].h + W[2].h + W[3].h) / 4 + ((this.b - this.a) / 2) * Math.sin(this.pitch); if (this.y < base - 0.16) { this.y = base - 0.16; this.vy = Math.max(this.vy, (vF * (W[0].h + W[1].h - W[2].h - W[3].h)) / 2 / s.wb + (vS * (W[0].h + W[2].h - W[1].h - W[3].h)) / 4 / tr); } // bump stops: the car can sink no further, but still follows the slope of the road
    this.vF = vF; this.vS = vS; this.speed = sp; this.yaw += this.r * dt; this.x += this.vx * dt; this.z += this.vz * dt; for (const w of W) w.rot = (w.rot + w.om * dt) % 6.283185; this.wheelRot = W[2].rot;
    this.collide(dt);
    const e = this.w.arena ? 0 : Math.hypot(this.x, this.z); if (e > 1960) { this.vx -= (this.x / e) * (e - 1960) * 0.5 * dt; this.vz -= (this.z / e) * (e - 1960) * 0.5 * dt; }
    this.rpm = clamp(this.erpm / d.red, 0.08, 1); if (s.heat) this.warm(dt, thr);
  }
  // Heat in the brakes and the engine. A stop from 200 km/h warms the front discs by about 170 degrees; wind cools them. Past the pads' limit they bite less.
  // The engine settles where its power and its radiator balance; the factory radiator just copes with factory power, so a stronger engine loses a little of it on a long flat-out run.
  warm(dt, thr) {
    const H = this.s.heat; for (let f = 0; f < 2; f++) { const C = H.disc[f]; this.disc[f] += this.soak[f] / C - (this.disc[f] - 20) * (0.005 + 0.0005 * this.speed) * dt; this.soak[f] = 0; this.fade[f] = 1 - 0.6 * clamp((this.disc[f] - H.from) / 320); }
    const kw = (torqueAt(this.s.torque, this.erpm) * thr * this.erpm) / RPM / 1000, to = 70 + (36 * (kw / H.kw) * (1.25 - 0.25 * Math.min(1, this.speed / 40))) / H.cool; this.water += ((to - this.water) * dt) / 40; this.cook = 1 - 0.2 * clamp((this.water - 108) / 22);
  }
  // Everything solid near the car. The list is gathered every few metres, not every step.
  collide(dt) {
    const w = this.w; if (!w.near) return; const X = this.x - this.gx, Z = this.z - this.gz; if (X * X + Z * Z > 9 || this.nr !== w.rev) { this.gx = this.x; this.gz = this.z; this.nr = w.rev; this.nc = w.near(this.x, this.z, this.hl + this.hw + 3.5, this.nl); } if (!this.nc) return;
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), hl = this.hl, hw = this.hw;
    for (let i = 0; i < this.nc; i++) {
      const t = this.nl[i], k = t.type; if (k === 11) { if (carCar(this, t, dt)) t.awake = true; continue; } // a parked car
      if (k === 8) { if (this.y > t.y + t.tall || !boxBox(this.x, this.z, s, c, hl, hw, t.x, t.z, 0, 1, t.hl, t.hw, this.vx, this.vz, dt)) continue; this.block(MU.wall, 1, s, c); }
      else if (k === 10) { if (this.y > t.y + t.tall || !boxLine(this.x, this.z, s, c, hl, hw, t, t.out)) continue; if (t.give) this.rail(t, dt, s, c); else this.block(MU.wall, 1, s, c); }
      else if (k === 12) { if (boxRing(this.x, this.z, s, c, hl, hw, t.x, t.z, t.R)) this.block(MU.wall, 1, s, c); }
      else if (k === 13) { if (t.live && boxRound(this.x, this.z, s, c, hl, hw, t.x, t.z, 0.42, this.vx, this.vz, dt)) t.bang = true; }
      else if (k === 14) { // a ramp is a wall wherever its edge stands higher than a wheel can climb
        if (!boxBox(this.x, this.z, s, c, hl, hw, t.x, t.z, t.s, t.c, t.L / 2, t.w / 2, this.vx, this.vz, dt)) continue; const f = clamp(((P.x - t.x) * t.s + (P.z - t.z) * t.c) / t.L + 0.5), low = this.y + ((P.x - this.x) * s + (P.z - this.z) * c) * Math.sin(this.pitch); if (t.y + f * t.h - low > 0.45) this.block(MU.wall, 1, s, c); }
      else { // trees, rocks, posts and street furniture
        const b = t.b; if (b && !b.on || t.down || this.y > t.y + (b ? b.k.h : k === 2 ? t.s * 0.7 : 6) || !(t.bl ? boxBox(this.x, this.z, s, c, hl, hw, t.x, t.z, t.bs, t.bc, t.bl, t.bw, this.vx, this.vz, dt) : boxRound(this.x, this.z, s, c, hl, hw, t.x, t.z, t.r, this.vx, this.vz, dt))) continue; const snap = !b && k < 2 && w.snaps ? w.snaps(t) : 0;
        if (b && w.smash && shear(this, b.k.mass, b.k.fix * (1 - 0.45 * (b.hurt || 0)))) { w.smash(t, this, P.nx, P.nz); this.took(P.nx, P.nz, Q.jn, Q.crush * 0.4, b.k.metal ? 1 : 3, s, c); }
        else if (snap && shear(this, 260 * t.s ** 3, snap)) { const nx = P.nx, nz = P.nz; this.took(nx, nz, Q.jn, Q.crush * 0.55, 2, s, c); w.felled(t, this, nx, nz); } // a young tree breaks, and takes a good part of the car's speed with it
        else { const nx = P.nx, nz = P.nz; this.block(MU.tree, t.r < 0.7 ? 2 : 1, s, c); if (Q.v > 0.8) { if (b) w.bend && w.bend(t, this, nx, nz, Q.v); else if (w.shed) w.shed(t, this, nx, nz, Q.v); } }
      }
    }
  }
  block(mu, kind, s, c) { const nx = P.nx, nz = P.nz; if (strike(this, null, 1, mu)) this.took(nx, nz, Q.jn, Q.crush + Q.rub * 0.1, kind, s, c); this.x += nx * Math.max(0, P.d - 0.003); this.z += nz * Math.max(0, P.d - 0.003); }
  // A guardrail bends: its posts give way at `give` newtons, so it stops a car over the distance it is pushed back and takes most of the energy
  rail(t, dt, s, c) {
    const side = P.nx * t.nx + P.nz * t.nz > 0 ? 1 : -1, d = P.d, stiff = t.out * -side >= t.max; if (stiff) { this.block(MU.rail, 0, s, c); return; }
    if (strike(this, null, 0.5, MU.rail, t.give * dt)) this.took(P.nx, P.nz, Q.jn, Q.crush * 0.3 + Q.rub * 0.1, 0, s, c); const o = t.out, k = Q.jn >= t.give * dt * 0.99 ? d : 0; if (k > 0) { t.out = clamp(o - side * k, -t.max, t.max); t.bent = true; } const r = d - Math.abs(t.out - o); this.x += P.nx * r; this.z += P.nz * r;
  }
  // What a blow does to this car: jolts the body on its springs, drags the wheels to the new speed and leaves a mark for the bodywork.
  // Marks: [offset x, z, push direction x, z, speed of the same crash into a wall, kind: 0 car or rail, 1 wall, 2 trunk or post]
  took(nx, nz, j, E, kind, s, c) {
    const dv = j * this.im, nf = nx * s + nz * c, nl = nx * c - nz * s, d = this.d, low = this.s.cg - 0.4; this.bump = Math.max(this.bump, Math.min(1, dv / 16)); this.daze = Math.max(this.daze || 0, clamp((dv - 2.2) * 0.17, 0, 1.7)); /* how long a computer driver takes to collect themself */ this.r = clamp(this.r, -6, 6);
    this.vp = clamp(this.vp + (nf * dv * low) / d.kp, -1.2, 1.2); this.vr = clamp(this.vr + (nl * dv * low) / d.kr, -1.2, 1.2); if (Math.abs(nf * dv) > 1.5) for (const w of this.wh) w.om += (nf * dv) / this.s.R;
    this.crushed += E; if (E > 1500) this.hits.push([P.x - this.x, P.z - this.z, nx, nz, Math.sqrt(2 * E * this.im), kind]);
  }
}
