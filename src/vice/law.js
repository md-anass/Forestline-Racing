// Drivers who know the streets (police, rivals, whoever is followed in a mission) and the law itself: how wanted the player is, who has seen them, when it is over.
import { Vehicle } from '../physics.js';
import { clamp } from '../noise.js';
import { AV, ST, NX, NZ } from './plan.js';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), DT = 1 / 120;
const roadOf = (a, b) => (Math.abs(a[0] - b[0]) < Math.abs(a[1] - b[1]) ? AV.find((r) => Math.abs(r.p - a[0]) < 0.5) : ST.find((r) => Math.abs(r.p - a[1]) < 0.5)) || AV[0];
// the middle line of a route moved into the right-hand lane; k: which lane, from the middle
export function inLane(R, k = 0) {
  const P = R.filter((p, i) => !i || Math.hypot(p[0] - R[i - 1][0], p[1] - R[i - 1][1]) > 0.5); if (P.length < 2) return P.map((p) => p.slice()); const S = []; for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), fx = (b[0] - a[0]) / l, fz = (b[1] - a[1]) / l, L = roadOf(a, b).lanes, o = L[Math.min(k, L.length - 1)]; S.push([-fz * o, fx * o, Math.abs(fx) > Math.abs(fz)]); }
  return P.map((p, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i)]; if (a[2] === b[2]) return [p[0] + b[0], p[1] + b[1]]; const h = a[2] ? a : b, v = a[2] ? b : a; return [p[0] + v[0], p[1] + h[1]]; });
}
const SIDES = [0, 1.6, -1.6, 3.2, -3.2, 4.8, -4.8, 6.6, -6.6], ROOM = 2.25 ** 2, near = [];
export class Unit {
  constructor(w, spec, o = {}) { this.w = w; this.v = new Vehicle(spec, w); this.ctl = { throttle: 0, brake: 0, steer: 0, hand: false }; this.path = []; this.i = 0; this.stuck = 0; this.back = 0; this.acc = 0; this.top = 30; this.corner = 9.5; Object.assign(this, o); }
  put(x, z, yaw) { this.v.reset(x, z, yaw); this.stuck = this.back = 0; this.path = []; this.i = 0; }
  go(x, z, k = 0) { const R = this.w.net.route(this.v.x, this.v.z, x, z); this.path = inLane(R, k); this.i = 1; this.to = [x, z]; }
  // Tries ways beside the planned one and looks how far each is free. e: how far the car is beside the plan now
  gap(cars, s, sp, a0, fx0, fz0, e) {
    const P = this.path, v = this.v, w = this.w, far = 11 + sp * 1.9, L = near; L.length = 0; for (const c of cars) if (c !== v && c !== this.quarry && Math.abs(c.x - v.x) < far + 8 && Math.abs(c.z - v.z) < far + 8) L.push(c); const best = { o: 0, free: far, far, their: 0 }; let top = -1e9;
    for (const o of SIDES) {
      let i = this.i, a = a0, fx = fx0, fz = fz0, base = Math.max(0, s), l = i < P.length ? Math.hypot(P[i][0] - a[0], P[i][1] - a[1]) : 1e9, free = far, their = 0, block = false;
      for (let d = v.hl + 0.4; d < far && !block; d += 1.6) {
        let q = base + d; while (q > l && i < P.length - 1) { q -= l; base -= l; a = P[i]; const b = P[++i]; l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; fx = (b[0] - a[0]) / l; fz = (b[1] - a[1]) / l; }
        const m = Math.min(1, (d - v.hl) / (5 + sp * 0.75)), side = i === this.i ? e + (o - e) * m : o, x = a[0] + fx * q + fz * side, z = a[1] + fz * q - fx * side, t = d / Math.max(sp, 5);
        if (o && (w.kerb(x, z) > -1.05 || w.median(x, z) > -0.95)) { free = d; block = true; break; }
        for (const c of L) { const r = (c.hl || 0.4) * 0.55, h = Math.min(t, 2.5), X = c.x + (c.vx || 0) * h - x, Z = c.z + (c.vz || 0) * h - z, sx = Math.sin(c.yaw || 0) * r, cx = Math.cos(c.yaw || 0) * r; if ((X + sx) ** 2 + (Z + cx) ** 2 < ROOM || (X - sx) ** 2 + (Z - cx) ** 2 < ROOM) { free = d; block = true; their = Math.max(0, (c.vx || 0) * fx + (c.vz || 0) * fz); break; } }
      }
      const score = Math.min(free, far) + their * 1.2 - Math.abs(o) * 0.9 - Math.abs(o - (this.side || 0)) * 0.8; if (score > top) { top = score; best.o = o; best.free = free; best.their = their; } if (!o && free >= far && !this.side) break;
    }
    this.side = best.o; return best;
  }
  left() { let s = 0, a = [this.v.x, this.v.z]; for (let i = this.i; i < this.path.length; i++) { const b = this.path[i]; s += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; } return s; }
  // aim: a point to drive straight at instead of along the path. cars: bodies to steer round. top: speed allowed
  steer(dt, cars, aim = null, top = this.top) {
    const v = this.v, k = this.ctl, P = this.path, sp = v.speed; let tx, tz, lim = top;
    if (aim) { tx = aim[0]; tz = aim[1]; if (aim[2] !== undefined) lim = Math.min(lim, aim[2]); }
    else { while (this.i < P.length - 1 && this.passed(P[this.i - 1] || P[0], P[this.i], 5 + sp * 0.32)) this.i++; const e = P[Math.min(this.i, P.length - 1)]; if (!e) { k.throttle = 0; k.brake = 1; k.steer = 0; return; }
      const a = P[Math.max(0, this.i - 1)], l = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1, fx = (e[0] - a[0]) / l, fz = (e[1] - a[1]) / l, s = (v.x - a[0]) * fx + (v.z - a[1]) * fz, q = Math.min(l, Math.max(0, s) + 6 + sp * 0.5); tx = a[0] + fx * q; tz = a[1] + fz * q; const rest = Math.max(0, l - s); if (this.i < P.length - 1) { const n = P[this.i + 1], m = Math.hypot(n[0] - e[0], n[1] - e[1]) || 1, bend = Math.abs(wrap(Math.atan2(n[0] - e[0], n[1] - e[1]) - Math.atan2(fx, fz))); if (bend > 0.3) lim = Math.min(lim, Math.sqrt(this.corner ** 2 + 2 * 6.2 * Math.max(0, rest - 7))); } else if (this.halt) lim = Math.min(lim, Math.sqrt(2 * 5 * Math.max(0, rest - 3)));
      // somebody in the way: take the side with the most room, or slow down behind them
      const g = this.gap(cars, s, sp, a, fx, fz, (v.x - a[0]) * fz - (v.z - a[1]) * fx); tx += fz * g.o; tz -= fx * g.o; if (g.free < g.far) lim = Math.min(lim, g.their + Math.sqrt(2 * 5.5 * Math.max(0, g.free - 3.5))); }
    const a = wrap(Math.atan2(tx - v.x, tz - v.z) - v.yaw); this.stuck = sp < 1.2 && (lim > 3 || (!aim && lim < top * 0.5 && !(this.halt && this.left() < 9))) ? this.stuck + (lim > 3 ? dt : dt * 0.4) : Math.max(0, this.stuck - dt * 2); if (this.back > 0 || this.stuck > 1.3) { const sy = Math.sin(v.yaw), cy = Math.cos(v.yaw); for (const c of cars) { const X = c.x - v.x, Z = c.z - v.z, A = X * sy + Z * cy; if (c !== v && A < -2 && A > -v.hl * 2 - 1.6 && Math.abs(X * cy - Z * sy) < 2.1) { this.back = Math.min(this.back, 0); this.stuck = Math.min(this.stuck, 1.2); break; } } } if (this.stuck > 1.3 && this.back <= 0) { this.back = 1.5; this.stuck = 0; this.jams = (this.jams || 0) + 1; } if (sp > 7) this.jams = 0; this.back -= dt; const rev = this.back > 0;
    lim = Math.min(lim, 8 + 26 * Math.max(0, 1 - Math.abs(a) * 1.1)); k.steer = clamp(a * 2.5, -1, 1) * (rev ? -1 : 1); k.throttle = rev ? 0 : clamp((lim - sp) * 0.45); k.brake = rev ? 0.8 : sp > lim + 1 ? clamp((sp - lim) * 0.22) : 0; k.hand = false;
  }
  passed(a, b, r) { const v = this.v, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return Math.hypot(b[0] - v.x, b[1] - v.z) < r || ((v.x - b[0]) * (b[0] - a[0]) + (v.z - b[1]) * (b[1] - a[1])) / l > 0; }
  step() { const v = this.v; if (v.daze > 0) { v.daze -= DT; v.step(DT, STUN); } else v.step(DT, this.ctl); }
}
const STUN = { throttle: 0, brake: 0.3, steer: 0, hand: false };

// can one point see another? walls and parked trucks do not matter, buildings do
export function sees(w, ax, az, bx, bz, far = 80) { const d = Math.hypot(bx - ax, bz - az); if (d > far) return false; if (d < 12) return true; const n = Math.ceil(d / 4); for (let i = 1; i < n; i++) { const t = i / n; if (w.inBuilding(ax + (bx - ax) * t, az + (bz - az) * t, 0)) return false; } return true; }

export const CRIMES = { person: [1, 3], officer: [0.5, 4], theft: [1, 2], crash: [0.3, 2], speed: [0.35, 1], flight: [0, 5] }; // stars it adds, and how far that alone can go
export class Law {
  constructor(w) { this.w = w; this.units = []; this.spare = []; this.cap = 3; this.make = null; this.t = 0; this.clear(); }
  clear() { this.stars = 0; this.heat = 0; this.cool = 0; this.arrest = 0; this.seen = false; this.last = null; this.wait = 2; this.run = 0; this.top = 5; this.grace = 0; }
  get need() { return 8 + this.stars * 5; } // seconds out of sight until the search is called off
  set(n, x, z) { n = Math.min(n, Math.max(this.top, this.stars)); this.stars = clamp(Math.max(this.stars, n), 0, 5); this.heat = Math.max(this.heat, this.stars); this.cool = 0; this.last = { x, z }; this.wait = Math.min(this.wait, 1); }
  // something happened at (x, z); it counts when somebody saw it. people: who stands about
  crime(kind, x, z, people = [], sure = false) {
    const [add, most] = CRIMES[kind], top = Math.min(most, this.top), cop = this.units.some((u) => sees(this.w, u.v.x, u.v.z, x, z)), who = sure || cop || (kind !== 'speed' && people.filter((p) => p.st !== 'down' && sees(this.w, p.x, p.z, x, z, 32)).length > 0); if (!who || (kind === 'speed' && !cop)) return false;
    if (this.heat < top) this.heat = Math.min(top, this.heat + add); const s = Math.floor(this.heat + 1e-6); if (s > this.stars) { this.set(s, x, z); return true; } if (this.stars) { this.last = { x, z }; this.cool = 0; } return false;
  }
  // me: { x, z, vx, vz, speed, foot, body }. bodies: traffic to steer round. f: view, so that nobody appears in plain sight
  update(dt, me, f, bodies, rnd = Math.random) {
    this.t += dt; const want = this.stars ? Math.min(this.cap, this.stars) : 1; this.wait -= dt; let best = 1e9, seen = false;
    if (this.units.length < want && this.wait <= 0 && this.make) { const p = this.spot(me, f, rnd); if (p) { const u = this.spare.pop() || this.make(this.units.length); u.put(p[0], p[1], p[2]); u.mode = 'patrol'; u.plan = 0; this.units.push(u); this.wait = this.stars ? 2.6 : 6; } else this.wait = 0.5; }
    for (let q = this.units.length - 1; q >= 0; q--) {
      const u = this.units[q], v = u.v, d = Math.hypot(v.x - me.x, v.z - me.z), hidden = d > 60 && ((v.x - f.x) * f.fx + (v.z - f.z) * f.fz) / Math.max(1, Math.hypot(v.x - f.x, v.z - f.z)) < 0.2; if ((d > 260 || ((u.jams || 0) > 2 && hidden) || (this.units.length > want && hidden && d > 90))) { this.units.splice(q, 1); this.spare.push(u); this.wait = Math.min(this.wait, 1); continue; }
      const eye = sees(this.w, v.x, v.z, me.x, me.z, this.stars ? 85 : 60); if (eye) seen = true; best = Math.min(best, d); u.eye = eye; u.quarry = me.body;
      if (!this.stars) { u.mode = 'patrol'; u.corner = 6; if (!u.path.length || u.i >= u.path.length - 1 && u.left() < 14 || u.plan > 60) { const g = this.stroll(me, rnd); u.go(g[0], g[1]); u.plan = 0; } u.plan += dt; u.steer(dt, bodies, null, 11); continue; }
      u.corner = 9 + this.stars * 0.5; const T = eye || seen || !this.last ? me : this.last, close = eye && d < 34 && !(this.w.inBuilding((v.x + me.x) / 2, (v.z + me.z) / 2, 1)); u.mode = eye ? 'chase' : 'search';
      if (close) { const slow = me.speed < 3, a = 0.35; if (me.foot || slow) { const r = 5.2 + q * 1.4; u.steer(dt, bodies, [me.x, me.z, d < r ? 0 : Math.min(12, 2 + (d - r) * 1.1)]); if (d < r + 1.5) { u.ctl.throttle = 0; u.ctl.brake = v.speed > 0.4 ? 1 : 0; u.ctl.hand = v.speed <= 0.4; u.stuck = 0; } } else u.steer(dt, bodies, [me.x + me.vx * a, me.z + me.vz * a, me.speed + (this.stars > 2 ? 8 : 4)]); u.plan = 0; continue; }
      // units further back drive to where the player is heading, to cut the way off
      if ((u.plan -= dt) <= 0) { const lead = q % 2 && !me.foot && T === me ? 3.5 : 0.6; const w = this.w, gx = clamp(T.x + (T.vx || 0) * lead, AV[0].p, AV[NX - 1].p), gz = clamp(T.z + (T.vz || 0) * lead, ST[0].p, ST[NZ - 1].p); if (!eye && u.left() < 16) { const g = this.around(T, rnd); u.go(g[0], g[1], q % 2); } else u.go(gx, gz, q % 2); u.plan = eye ? 0.8 : 1.6; } u.steer(dt, bodies, null, [14, 24, 28, 32, 35, 38][this.stars]);
    }
    this.seen = seen; this.near = best; if (!this.stars) { this.heat = Math.max(0, this.heat - dt * 0.03); this.arrest = 0; return null; }
    if (seen) { this.cool = 0; this.last = { x: me.x, z: me.z, vx: me.vx, vz: me.vz }; this.run += dt; if (this.run > 45 && this.stars < Math.min(3, this.top) && me.speed > 15) { this.run = 0; this.heat = Math.min(3, this.heat + 1); this.set(Math.floor(this.heat), me.x, me.z); } } else this.cool += dt * (me.changed ? 2 : 1);
    if (this.cool > this.need) { this.clear(); return 'lost'; }
    const caught = this.units.some((u) => u.eye && Math.hypot(u.v.x - me.x, u.v.z - me.z) < 8.5 && u.v.speed < 5) && me.speed < 2.4; this.grace = Math.max(0, this.grace - dt); /* a chase in a mission starts with a moment to get going */ this.arrest = this.grace ? 0 : clamp(this.arrest + (caught ? dt / 2.8 : -dt / 1.5)); return this.arrest >= 1 ? 'busted' : null;
  }
  spot(me, f, rnd) { const L = this.w.net.lanes; for (let i = 0; i < 40; i++) { const l = L[Math.floor(rnd() * L.length)], p = l.at(rnd() * l.len, {}), X = p.x - me.x, Z = p.z - me.z, d = Math.hypot(X, Z); if (d < 75 || d > (this.stars ? 170 : 220)) continue; const c = ((p.x - f.x) * f.fx + (p.z - f.z) * f.fz) / Math.max(1, Math.hypot(p.x - f.x, p.z - f.z)); if (c > 0.2 && sees(this.w, me.x, me.z, p.x, p.z, 170)) continue; const to = Math.atan2(me.x - p.x, me.z - p.z); if (this.stars && Math.abs(wrap(to - p.yaw)) > 1.9) continue; if (this.units.some((u) => Math.hypot(u.v.x - p.x, u.v.z - p.z) < 14)) continue; return [p.x, p.z, p.yaw]; } return null; }
  stroll(me, rnd) { for (let i = 0; i < 20; i++) { const a = AV[Math.floor(rnd() * NX)].p, b = ST[Math.floor(rnd() * NZ)].p; if (Math.hypot(a - me.x, b - me.z) < 210) return [a, b]; } return [AV[2].p, ST[2].p]; }
  around(T, rnd) { return [clamp(T.x + (rnd() - 0.5) * 240, AV[0].p, AV[NX - 1].p), clamp(T.z + (rnd() - 0.5) * 240, ST[0].p, ST[NZ - 1].p)]; }
}
