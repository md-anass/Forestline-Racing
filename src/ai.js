// How the computer drives. Nothing here draws anything, so the tests can run the same code without a browser.
// A Pilot sits in the same Vehicle as the player and only ever gives it a throttle, a brake and a steering wheel.
import { Vehicle, derive, slipFor } from './physics.js';
import { CITY } from './world.js';
import { clamp, lerp } from './noise.js';

const G = 9.81, wrap = (x) => Math.atan2(Math.sin(x), Math.cos(x));
export const TUNE = { lo: 9, look: 0.2, w: 2, ice: 0.9, yaw: 0.05, d: 1.9 };
export const FAR = 260; // beyond this many metres from the camera a car slides along its line, which costs next to nothing
export const env = { world: null, race: null, player: null, cars: [], cops: [], eye: { x: 0, z: 0 }, t: 0 }; // what drivers can see; filled in once per frame
export const LEVELS = { easy: { name: 'Easy', skill: 0.9, power: 0.9, band: [0.84, 1.04] }, normal: { name: 'Normal', skill: 1, power: 1, band: [0.88, 1.08] }, hard: { name: 'Hard', skill: 1.07, power: 1.08, band: [0.95, 1.1] } };
// Rivals keep their own engine, gearbox, weight and suspension, but no turbo delay: their right foot reckons with the full torque. For a close race their power is moved towards 380 hp per tonne and they share one tyre.
export const rival = (s, k = 1) => ({ ...s, engine: '', power: lerp(1, 0.38 / (derive(s).hp / s.mass), 0.6) * k, grip: 1.16, ice: 1.3, awd: 0.4, drift: 0.8 });

// ---- traffic lights. The big lamps on the arms face the streets that run east-west; `across` is the north-south street, which goes while those are red (small lamps on the masts).
export const PHASE = 1.5; // seconds per step, eight steps to a cycle: four red, three green, one amber
export const signal = (k, across, t) => { const s = (Math.floor(t / PHASE) + k * 3) % 8; return across ? (s < 3 ? 2 : s < 4 ? 1 : 0) : s < 4 ? 0 : s < 7 ? 2 : 1; }; // 0 red, 1 amber, 2 green
// Where a path has to stop for a light: just short of every junction it runs through
export function stopsOf(p, dir) {
  const key = dir < 0 ? 'stopsB' : 'stopsF'; if (p[key]) return p[key]; const S = [];
  for (let i = 0; i <= CITY.nx; i++) for (let j = 0; j <= CITY.nz; j++) {
    const x = CITY.gx + i * CITY.pitch, z = CITY.gz + j * CITY.pitch; let inside = false;
    for (let q = 0, a = dir > 0 ? 0 : p.n - 1; q < p.n + 6; q++, a += dir) { const k = p.i(a), dx = p.p[k * 2] - x, dz = p.p[k * 2 + 1] - z, on = Math.abs(dx) < 13 && Math.abs(dz) < 13; if (on && !inside && q) { const y = p.yaw[k], across = Math.abs(Math.sin(y)) < 0.7; S.push({ s: k * p.step, k: i * (CITY.nz + 1) + j, across }); } inside = on; }
  }
  return (p[key] = S.sort((a, b) => a.s - b.s).filter((q, i, A) => !i || q.s - A[i - 1].s > 1));
}

// ---- the road itself: slope and how sharply it crests or dips, measured once per path
export function shape(p, w) {
  if (p.shape) return p.shape; const n = p.n, o = {}, H = new Float32Array(n), grade = new Float32Array(n), kv = new Float32Array(n); for (let i = 0; i < n; i++) H[i] = w.ground(p.p[i * 2], p.p[i * 2 + 1], o).h;
  for (let i = 0; i < n; i++) { const a = H[p.i(i - 2)], b = H[p.i(i + 2)], d = p.step * 2; grade[i] = (b - a) / (2 * d); kv[i] = (a + b - 2 * H[i]) / (d * d); } return (p.shape = { grade, kv });
}
// How far left and right of the middle a car can be before it touches something solid beside the road
export function room(p, w, limit) {
  const key = 'room' + limit; if (p[key]) return p[key]; const n = p.n, lo = new Float32Array(n).fill(-limit), hi = new Float32Array(n).fill(limit), L = []; if (w.near) for (let i = 0; i < n; i++) {
    const x = p.p[i * 2], z = p.p[i * 2 + 1], c = Math.cos(p.yaw[i]), s = Math.sin(p.yaw[i]), m = w.near(x, z, 9, L);
    for (let k = 0; k < m; k++) { const t = L[k]; if (t.type === 11 || t.type === 14 || t.soft) continue; let tx = t.x, tz = t.z, r = t.r || 0; if (t.type === 8) { tx = clamp(x, t.x - t.hw, t.x + t.hw); tz = clamp(z, t.z - t.hl, t.z + t.hl); r = 0; } else if (t.type === 10) { const f = clamp((x - t.x) * -t.nz + (z - t.z) * t.nx, -t.h, t.h); tx = t.x - t.nz * f; tz = t.z + t.nx * f; r = t.t; } const l = (tx - x) * c - (tz - z) * s; if (Math.abs((tx - x) * s + (tz - z) * c) > 5) continue; if (l > 0.5) hi[i] = Math.min(hi[i], Math.max(0.3, l - r - 1.6)); else if (l < -0.5) lo[i] = Math.max(lo[i], Math.min(-0.3, l + r + 1.6)); }
  }
  return (p[key] = { lo, hi });
}
// The straightest way through the bends that stays within `wide` metres of the middle: sideways offset, its slope and its curvature.
// Long bends are settled on a coarse set of points first, then refined.
export function racing(p, wide, w) {
  if (p.line && p.line.wide === wide) return p.line; const n = p.n, { lo, hi } = room(p, w, 6), off = new Float32Array(n), X = (i) => p.p[i * 2] + Math.cos(p.yaw[i]) * off[i], Z = (i) => p.p[i * 2 + 1] - Math.sin(p.yaw[i]) * off[i];
  for (const h of [16, 8, 4, 2, 1]) {
    for (let k = 0; k < 60; k++) for (let i = 0; i < n; i += h) { if (!p.closed && (i < 2 * h || i > n - 1 - 2 * h)) continue; const a = p.i(i - h), b = p.i(i + h), c = p.i(i - 2 * h), d = p.i(i + 2 * h), mx = (4 * (X(a) + X(b)) - X(c) - X(d)) / 6 - p.p[i * 2], mz = (4 * (Z(a) + Z(b)) - Z(c) - Z(d)) / 6 - p.p[i * 2 + 1]; off[i] = clamp(mx * Math.cos(p.yaw[i]) - mz * Math.sin(p.yaw[i]), Math.max(-wide, Math.min(0, lo[i] + 0.4)), Math.min(wide, Math.max(0, hi[i] - 0.4))); }
    if (h > 1) for (let i = 0; i < n; i++) if (i % h) { const a = i - (i % h), b = a + h < n ? a + h : p.closed ? 0 : a, t = (i % h) / h; off[i] = lerp(off[a], off[b], t); }
  }
  const slope = new Float32Array(n), curv = new Float32Array(n); for (let i = 0; i < n; i++) { const a = p.i(i - 1), b = p.i(i + 1); slope[i] = (off[b] - off[a]) / (2 * p.step); const c = p.i(i - 3), d = p.i(i + 3); curv[i] = wrap(Math.atan2(X(d) - X(i), Z(d) - Z(i)) - Math.atan2(X(i) - X(c), Z(i) - Z(c))) / (3 * p.step); }
  if (!p.closed) for (let i = 0; i < 3; i++) { curv[i] = curv[3]; curv[n - 1 - i] = curv[n - 4]; } // no neighbours beyond the ends of an open road
  return (p.line = { wide, off, slope, curv });
}
// How fast each point can be taken. The tyres hold mu times the weight resting on them. A crest takes weight off (v^2 / R)
// and a dip adds it; whatever a bend uses is not there for braking; slopes help or hinder the brakes.
export function speeds(p, w, mu, top, dir = 1, line = null, lane = 0) {
  const n = p.n, { grade, kv } = shape(p, w), v = new Float32Array(n), K = new Float32Array(n);
  for (let i = 0; i < n; i++) { const c = p.curv[i]; K[i] = Math.abs(line ? line.curv[i] : c / Math.max(0.3, 1 - c * lane * dir)); const q = K[i] - mu * kv[i]; let m = q > 1e-5 ? (mu * G) / q : 1e6; if (kv[i] < 0) m = Math.min(m, (0.6 * G) / -kv[i]); v[i] = Math.min(top, Math.sqrt(m)); }
  for (let pass = 0; pass < 2; pass++) for (let q = 0; q < n; q++) { const i = dir > 0 ? n - 1 - q : q, j = p.i(i + dir), u = v[j] * v[j], hold = mu * Math.max(0, G + u * kv[j]), side = u * K[j], a = Math.max(0.6, 0.7 * Math.sqrt(Math.max(0, hold * hold - side * side)) + G * grade[j] * dir); v[i] = Math.min(v[i], Math.sqrt(u + 2 * a * p.step)); }
  return v;
}

const N = 40, OS = new Float64Array(N), OL = new Float64Array(N), OV = new Float64Array(N), OW = new Float64Array(N), tmp = [], q1 = {}; let on = 0; // cars and wrecks around the driver who is thinking, in road coordinates
export class Pilot {
  // mu: share of g the driver dares to use; race: true for opponents, false for traffic that keeps to its lane and obeys the lights
  constructor(spec, path, s, lat, mu, { dir = 1, race = false, top = 82, world = env.world, power = 1, wide = 3.2, limit = 4.4, band = LEVELS.normal.band } = {}) {
    Object.assign(this, { spec, path, s, lat, base: lat, dir, race, world, limit, band, mu, o: {}, q: {}, done: 0, n: 0, side: 0, sideT: 0, wait: 0, stuck: 0, rev: 0, far: false, fv: 0, brk: false, want: 0, resets: 0, tries: 0, block: 0, red: false, move: 0, lost: 0, need: 0, back: false, lit: false, foot: 1, busy: 0 }); this.ctl = { throttle: 0, brake: 0, steer: 0, hand: true };
    this.ph = new Vehicle(rival(spec, power), world); this.rl = race ? racing(path, wide, world) : null; this.room = room(path, world, limit); const most = Math.min(spec.top * 0.9, top); this.prof = speeds(path, world, mu, most, dir, this.rl, lat); this.cap = race ? speeds(path, world, mu * 1.08, most * 1.05, dir, this.rl) : this.prof; this.stops = race ? null : stopsOf(path, dir); this.shift = this.rl ? lat - this.rl.off[path.i(Math.round(s / path.step))] : lat; this.put(0); this.resets = 0;
  }
  get x() { return this.ph.x; } get z() { return this.ph.z; } get y() { return this.ph.y; } get yaw() { return this.ph.yaw; } get v() { return this.far ? this.fv : this.ph.speed; }
  // the driver's line at distance s, `add` metres to the left of it
  line(s, add, o) {
    const p = this.path, r = this.rl; if (!p.closed) s = clamp(s, 0, p.len - 1); p.at(s, o); if (this.dir < 0) { o.yaw += Math.PI; o.curv = -o.curv; } let lat = add, sl = 0;
    if (r) { const f = s / p.step, k = Math.floor(f), t = f - k, a = p.i(k), b = p.i(k + 1); lat += lerp(r.off[a], r.off[b], t); sl = lerp(r.slope[a], r.slope[b], t); o.curv = r.curv[a]; } o.x += Math.cos(o.yaw) * lat; o.z -= Math.sin(o.yaw) * lat; o.lat = lat; o.yaw += Math.atan(sl); return o;
  }
  put(v) { const o = this.line(this.s, this.shift, this.o), h = this.ph; h.reset(o.x, o.z, o.yaw); h.vx = Math.sin(o.yaw) * v; h.vz = Math.cos(o.yaw) * v; h.speed = h.vF = v; this.lat = o.lat; this.stuck = this.rev = this.wait = this.lost = 0; this.back = false; this.move = 0; this.resets++; this.idx = Math.round(this.s / this.path.step); }
  step(dt, go) {
    const near = Math.hypot(this.x - env.eye.x, this.z - env.eye.z); if (this.far ? near < FAR : near > FAR + 40) { this.far = !this.far; if (this.far) this.fv = this.ph.speed; else { this.put(this.fv); this.resets--; } }
    if (this.n-- <= 0) { this.n = 3; this.think(dt * 4, go); }
    if (this.far) { const w = this.want; this.fv += clamp(w - this.fv, -7 * dt, clamp(this.ph.d.pull(this.fv) - this.ph.d.drag(this.fv), 0, this.race ? 7 : 2) * dt); this.s += this.fv * dt * this.dir; if (!env.race && this.path.closed) this.s = (this.s + this.path.len) % this.path.len; return; }
    const h = this.ph; if (h.daze > 0) { h.daze -= dt; const c = this.ctl; c.throttle = 0; c.brake = 0.25; c.hand = false; c.wheel = (c.wheel || 0) * 0.985; } // just been hit: feet off the pedals, hardly steering, so the blow carries the car where physics takes it
    this.ph.step(dt, this.ctl);
  }
  // where another car is along my road: OS metres ahead, OL metres left of the middle, OV its speed my way, OW how much wider it is for standing askew
  note(x, z, vx, vz, reach, yaw) {
    const h = this.ph, dx = x - h.x, dz = z - h.z; if (on >= N || dx * dx + dz * dz > reach * reach) return; const o = this.path.at(this.s, q1); let y = o.yaw + (this.dir < 0 ? Math.PI : 0), f = (x - o.x) * Math.sin(y) + (z - o.z) * Math.cos(y), d = f;
    for (let k = 0; k < 2 && Math.abs(f) > 1; k++) { const s = this.s + d * this.dir; this.path.at(this.path.closed ? s : clamp(s, 0, this.path.len - 1), o); y = o.yaw + (this.dir < 0 ? Math.PI : 0); f = (x - o.x) * Math.sin(y) + (z - o.z) * Math.cos(y); d += f; }
    const l = (x - o.x) * Math.cos(y) - (z - o.z) * Math.sin(y); if (Math.abs(l) > this.limit + 2.4) return; OS[on] = d; OL[on] = l; OW[on] = 1.3 * Math.abs(Math.sin(yaw - y)); OV[on++] = vx * Math.sin(y) + vz * Math.cos(y);
  }
  // is there room to drive at `l` metres from the middle, next to and beyond the car at distance `s`?
  free(l, s, v) { for (let d = 0; d <= s; d += 8) { const i = this.path.i(Math.round((this.s + d * this.dir) / this.path.step)); if (l > (this.dir > 0 ? this.room.hi[i] : -this.room.lo[i]) + 0.05 || l < (this.dir > 0 ? this.room.lo[i] : -this.room.hi[i]) - 0.05) return false; } for (let i = 0; i < on; i++) if (Math.abs(OL[i] - l) < 2.2 + OW[i]) { if (Math.abs(OS[i]) < 5) return false; if (OS[i] > 0 && Math.abs(OS[i] - s) < 9 && OV[i] < v - 1) return false; if (!this.race && OV[i] < -1 && OS[i] > 0 && OS[i] < 25 + (v - OV[i]) * 5) return false; } return true; }
  think(dt, go) {
    const p = this.path, h = this.ph, c = this.ctl, v = this.v, R = env.race, race = this.race, dir = this.dir; let off = 0;
    if (this.far) { const o = this.line(this.s, this.shift, this.o); h.x = o.x; h.z = o.z; h.yaw = o.yaw; h.vx = Math.sin(o.yaw) * v; h.vz = Math.cos(o.yaw) * v; h.y = 0; }
    else { // progress: nearest point of the road close to where we were
      let bi = this.idx, bd = 1e9; for (let k = -6; k <= 14; k++) { const i = this.idx + k * dir, j = p.i(i), d = Math.hypot(p.p[j * 2] - h.x, p.p[j * 2 + 1] - h.z); if (d < bd) { bd = d; bi = i; } } off = bd; const j = p.i(bi), y = p.yaw[j], f = (h.x - p.p[j * 2]) * Math.sin(y) + (h.z - p.p[j * 2 + 1]) * Math.cos(y);
      this.idx = bi; this.s = (p.closed ? bi : clamp(bi, 0, p.n - 1)) * p.step + clamp(f, -p.step, p.step); if (!R && p.closed) { const L = p.len; if (this.s < 0 || this.s >= L) { this.s = ((this.s % L) + L) % L; this.idx = Math.round(this.s / p.step); } }
    }
    const at = p.i(Math.round((this.s + dir * (3 + v * 0.16)) / p.step)); let want = go ? Math.min(this.prof[at], this.prof[p.i(Math.round(this.s / p.step))]) : 0; const held = this.need > 0; this.need = 0; this.held = held;
    if (R && race) { want = Math.min(want * clamp(1 + (R.dist - this.s) / 900, this.band[0], this.band[1]), this.cap[at]); if (this.done) want *= 0.45; if (!p.closed && this.s > p.len - 26 - v * 1.6) want = 0; }
    const held0 = this.red; this.red = false; if (this.stops && go) want = this.lights(want, v, held0);
    // ---- everything on the road nearby, then a way past it or a safe distance behind it
    const reach = 14 + v * (race ? 2 : 3.4); on = 0; const P = env.player; if (P) this.note(P.x, P.z, P.vx, P.vz, reach, P.yaw); for (const d of env.cars) if (d !== this) this.note(d.ph.x, d.ph.z, d.ph.vx, d.ph.vz, reach, d.ph.yaw); for (const k of env.cops) this.note(k.v.x, k.v.z, k.v.vx, k.v.vz, reach, k.v.yaw); if (this.world.slabs && !this.far) for (const k of this.world.slabs) this.note(k.x, k.z, k.vx, k.vz, reach, k.yaw);
    const n = this.line(this.s, 0, this.o), here = this.far ? n.lat + this.shift : (h.x - n.x) * Math.cos(n.yaw) - (h.z - n.z) * Math.sin(n.yaw) + n.lat, base = race ? n.lat + this.base * (this.s < 260 && R ? 0.7 : 0.25) : this.base; this.sideT -= dt;
    this.busy = 0; if (this.rl) for (let k = 0; k <= 1.2; k += 0.3) this.busy = Math.max(this.busy, (v * v * Math.abs(this.rl.curv[p.i(this.idx + Math.round((dir * v * k) / p.step))])) / (this.mu * G)); // share of the grip the next second of road needs
    let tgt = clamp(base, -this.limit, this.limit), first = -1; for (let i = 0; i < on; i++) if (OS[i] > 0 && Math.abs(OL[i] - tgt) < 2.5 + OW[i] && OV[i] < Math.max(v, want) - 0.5 && (first < 0 || OS[i] < OS[first])) { const close = Math.max(0.1, v - OV[i]); if (OS[i] < (race ? 11 : 20) || OS[i] - 5 < close * (race ? 2.6 : 3.2) + (race ? 0 : 6 + v * 1.1)) first = i; }
    this.block = 0; if (first < 0 || !this.side) this.back = false; if (first >= 0) {
      const s = OS[first], l = OL[first], w = 2.7 + OW[first], u = Math.max(0, OV[first]); this.block = s; let go2 = race && (this.busy < 0.45 || u < v - 5); if (!race) { // traffic only goes round what is standing still or crawling, and never a queue at a light
        this.wait = u < 1.2 && !this.red && (v < 3 || !this.lit) ? this.wait + dt : Math.max(0, this.wait - dt * 0.3); go2 = this.side !== 0 || (this.wait > (this.lit ? 3.5 : 1) && !this.red); }
      if (go2) { const A = l + w, B = l - w, a = this.free(A, s, Math.max(v, 6)), b = this.free(B, s, Math.max(v, 6)); if (this.side > 0 ? !a : this.side < 0 ? !b : true) { if (this.sideT <= 0 || !this.side || (this.side > 0 ? !a : !b)) { this.side = a && b ? (Math.abs(A - here) < Math.abs(B - here) ? 1 : -1) : a ? 1 : b ? -1 : 0; this.sideT = 1.4; } } if (this.side) tgt = clamp(l + this.side * w, -this.limit, this.limit); }
      if (!this.side || Math.abs(here - l) < w - 0.7) { const gap = s - h.hl - 2.4 - (race ? 0.6 + u * 0.1 : 3 + u * 1); const turn = s - h.hl - 3.4 - Math.max(0, w - 0.5 - Math.abs(here - l)) * 2.4; if (this.side && !race) { if (v < 1.2 && turn < -0.4) this.back = true; if (turn > 0.8) this.back = false; } want = Math.min(want, this.side && !race ? Math.max(2, u) + Math.sqrt(3 * Math.max(0, turn)) : Math.sqrt(u * u + 2 * (race ? 5 : 2.6) * Math.max(0, gap)) * (gap < 0 ? 0.85 : 1) + (gap < 0 ? 0 : 0.3)); if (!this.side && gap <= 0 && u < 0.5) want = 0; if (!race && !(this.side && v < 9)) this.brakeFor(v, u, gap); }
    } else { this.wait = Math.max(0, this.wait - dt); if (this.sideT <= 0 || !race) { let past = true; if (!race && this.side) for (let i = 0; i < on; i++) if (OS[i] > -8 && OS[i] < 9 && Math.abs(OL[i] - base) < 2.2) past = false; if (past) this.side = 0; else tgt = this.lat; } else if (this.side) tgt = this.lat; }
    if (!race && this.side) want = Math.min(want, 8);
    for (let i = 0; i < on; i++) if (OS[i] > 0 && OS[i] < 5 + (v - OV[i]) * 1.5 && OV[i] < v - 3 && Math.abs(here - OL[i]) > 1) { const w = 2.5 + OW[i]; if (here > OL[i] && tgt < OL[i] + w) tgt = Math.min(this.limit, OL[i] + w); else if (here < OL[i] && tgt > OL[i] - w) tgt = Math.max(-this.limit, OL[i] - w); }
    for (let i = 0; i < on; i++) if (Math.abs(OS[i]) < 5.4) { if (OL[i] > here + 1 && tgt > OL[i] - 2.5) tgt = Math.max(-this.limit, OL[i] - 2.5); else if (OL[i] < here - 1 && tgt < OL[i] + 2.5) tgt = Math.min(this.limit, OL[i] + 2.5); } // leave room for a car alongside
    { const i = p.i(Math.round((this.s + dir * (4 + v * 0.7)) / p.step)), a = this.room.lo[i], b = this.room.hi[i]; tgt = dir > 0 ? clamp(tgt, a, b) : clamp(tgt, -b, -a); } // keep clear of posts and walls ahead
    // move across no faster than the car can follow
    const rate = Math.min(3, 0.1 + v * (race || v > 8 ? 0.3 : 0.45)), push = this.ph.surf === 2 ? 1.6 : 4, gap = tgt - n.lat - this.shift, aim = Math.sign(gap) * Math.min(rate, Math.sqrt(1.4 * push * Math.abs(gap)), Math.abs(gap) / dt); this.move += clamp(aim - this.move, -push * dt, push * dt);
    { const r = this.rl ? this.rl.slope[p.i(this.idx)] * v * dir : 0, e = Math.max(this.limit, Math.abs(n.lat)); this.move = clamp(this.move, -Math.sqrt(1.4 * push * Math.max(0, e + this.lat)) - r, Math.sqrt(1.4 * push * Math.max(0, e - this.lat)) - r); } // and never towards the edge faster than it can stop there
    this.shift += this.move * dt; this.lat = n.lat + this.shift; this.want = want; if (this.far) return;
    this.drive(dt, go, want, off, n, here);
  }
  // the steady braking it takes to be down to speed u within `gap` metres; ignored while a gentle lift would do
  brakeFor(v, u, gap) { if (v > u) { const a = (v * v - u * u) / (2 * Math.max(0.25, gap)); if (a > (this.held ? 0.7 : 1.4)) this.need = Math.max(this.need, Math.min(a, 9)); } }
  lights(want, v, stopping) { // a driver who has decided to stop at an amber light does not change their mind
    let best = 1e9, stop = null; const L = this.path.len; for (const q of this.stops) { let g = (q.s - this.s) * this.dir; if (this.path.closed) g = ((g % L) + L) % L; if (g < best) { best = g; stop = q; } } this.lit = !!stop && best < 45; if (!stop || best > 70) return want;
    const lamp = signal(stop.k, stop.across, env.t); if (lamp === 2 || (lamp === 1 && !stopping && best < Math.min((v * v) / 7, v * 1.3 - 1))) return want; this.red = true; const gap = Math.max(0, best - 1); if (gap < 0.4 && v < 1.5) this.need = 3; else this.brakeFor(v, 0, gap); return gap < 0.4 ? 0 : Math.min(want, Math.sqrt(2 * 2.2 * gap));
  }
  drive(dt, go, want, off, n, here) {
    const h = this.ph, c = this.ctl, v = h.speed, ice = h.surf === 2, fwd = v > 4 && h.vF > 0, wide = Math.abs(here) - this.limit - 1.4;
    // Steering: the curve of the road, plus corrections for the direction of travel (not the nose, which points into a slide) and the distance from the line
    const t = this.line(this.s + this.dir * clamp(1.5 + v * (ice ? 0.3 : 0.2), 2, 16), this.shift, this.q), course = fwd ? Math.atan2(h.vx, h.vz) : h.yaw, e = wrap(t.yaw - h.yaw), beta = fwd ? Math.atan2(h.vS, h.vF) : 0;
    let st = Math.atan(this.spec.wb * t.curv) + wrap(t.yaw - course) * (ice ? 1.1 : 0.9) + clamp(Math.atan(((this.lat - here) * (ice ? 1.1 : 1.5)) / (v + 5)), -0.5, 0.5);
    const tyre = (ice ? 0.48 : h.surf === 1 ? 0.8 : h.surf === 4 ? 0.92 : 1.15) * G; let load = 0; if (fwd) { // slow corners: aim at a point ahead. Fast ones: work out the sideways push that brings the car back to its line, then the wheel angle at which the front tyres give exactly that
      const m = this.line(this.s + this.dir * v * TUNE.look, this.shift, this.q), w = ice ? TUNE.ice : TUNE.w, drift = v * Math.sin(course - n.yaw) - this.move, push = (v * v * m.curv) / Math.max(0.5, 1 - m.curv * (here - n.lat)) - w * w * clamp(here - this.lat, -3, 3) - TUNE.d * w * clamp(drift, -4, 4), nose = Math.atan2(h.vS + h.r * h.a, h.vF), exact = nose + slipFor(clamp(push / tyre, -0.93, 0.93), h.surf) - (h.r - v * m.curv) * (ice ? 0.03 : TUNE.yaw), f = clamp((v - TUNE.lo) / 10), near = clamp(st - (h.r - v * t.curv) * 0.12, nose - 0.17, nose + 0.17); st = lerp(near, exact, f); load = Math.min(1, Math.max(Math.abs(push) * f, v * Math.abs(h.r)) / tyre);
    }
    if (Math.abs(e) > 0.6) want = Math.min(want, 11); { const m = Math.abs(this.lat - here); if (m > 1) want *= clamp(1.06 - m * 0.06, 0.8, 1); } if (wide > 0) want = Math.min(want, Math.max(9, 24 - wide * 1.5)); // off the road: come back gently
    if (wide > 0 && this.world.near) { const s = Math.sin(h.yaw), k = Math.cos(h.yaw), m = this.world.near(h.x + s * 7, h.z + k * 7, 8, tmp); for (let i = 0; i < m; i++) { const b = tmp[i]; if (b.type === 8 || b.type > 9 || b.soft || b.down) continue; const f = (b.x - h.x) * s + (b.z - h.z) * k, l = (b.x - h.x) * k - (b.z - h.z) * s; if (f > 1 && Math.abs(l) < 1.7) { st -= (l >= 0 ? 1 : -1) * 0.35 * (1 - f / 18); want = Math.min(want, 8); } } }
    // the tyres have one budget: only what cornering leaves over goes to the throttle
    let thr = 0, br = 0; const dv = want - v; if (this.race) { thr = dv > 0 ? clamp(dv * 0.6, 0.12, 1) : 0; br = dv < -1.2 ? clamp(-dv * (ice ? 0.12 : 0.22), 0, ice ? 0.6 : 1) : 0; }
    else { const g = Math.sin(h.pitch) * G, a = (this.need ? Math.min(-this.need, dv * 0.9) : clamp(dv * 0.9, -6, 2)) + g, d = h.d; if (want < 0.3 && v < 1.5) br = v > 0.05 && h.vF > 0.6 ? 0.25 : 0; else if (a > -0.4) { { const m = a - g - h.ax; this.foot = clamp(this.foot + m * dt * (m < 0 ? 2 : v > 3 && a > 0.3 ? 0.4 : 0), 0.7, 1.4); } thr = clamp(((a + d.drag(v)) / Math.max(1, d.pull(v))) * this.foot, 0, 1); } else br = clamp(-a / (h.s.brk * G), 0, 1); }
    if (this.race && fwd && !h.air && Math.abs(e) < 0.8 && v > 7) { const to = here + v * Math.sin(course - n.yaw) * 0.9, over = Math.abs(to) - this.limit - 0.6; if (over > 0 && to * here > 0) { thr *= clamp(1 - over * 0.8, 0.1, 1); if (over > 1.6 && v > 8) br = Math.max(br, ice ? 0.12 : 0.25); } } // heading for the edge: no throttle until the nose comes round
    c.hand = !go || (want < 0.3 && v < 0.7);
    if (h.air) { thr = Math.min(thr, 0.25); br = 0; st = clamp(st, -0.05, 0.05); } // flying: keep the wheels straight for the landing
    else if (fwd && Math.abs(beta) > 0.45) { thr = Math.min(thr, 0.15); br = Math.max(br, Math.abs(beta) > 0.9 ? 0.5 : 0); st = beta * 0.38 + wrap(t.yaw - course) * 0.3; } // sliding: ease off and steer where the car is going
    else if (!ice && fwd && load > 0.4) { thr *= Math.sqrt(Math.max(0.04, 1 - load * load)) * clamp(1.6 - h.slip * 4, 0.2, 1); }
    else if (!ice && this.race && h.slip > 0.14) thr *= clamp(1.6 - h.slip * 4, 0.35, 1);
    c.wheel = clamp(st, -0.6, 0.6); c.steer = 0; // straight to the wheels, without the help the player gets
    // ---- pointing the wrong way after a knock, or wedged against something: turn round in two or three moves
    if (go && want > 2 && v < 1.4) this.stuck += dt; else if (v > 3) this.stuck = 0; this.lost = go && want > 2 && (v < 2.5 || Math.abs(e) > 1.3) ? this.lost + dt : 0;
    if (this.rev <= 0 && go && want > 2 && (this.stuck > 1 || (Math.abs(e) > 1.9 && this.stuck > 0.25))) { this.rev = (Math.abs(e) > 1 ? 2.4 : 1.4) + 0.8 * Math.min(3, this.tries); this.tries++; this.stuck = 0; } if (v > 8) this.tries = 0; // still wedged: back up further each time
    if (this.rev > 0) { this.rev -= dt; if (h.vF < -1 && Math.abs(e) < 0.5 && this.tries < 2) this.rev = Math.min(this.rev, 0.3); if (h.vF > 1.5) { thr = 0; br = 0.8; } else { thr = 0; br = 0.9; } c.steer = -(Math.abs(e) > 0.12 ? Math.sign(e) : Math.sign(this.lat - here) || 1) * 0.9; c.wheel = null; c.hand = false; }
    if (this.back && this.rev <= 0) { thr = 0; br = h.vF < -1.6 ? 0 : 0.5; c.steer = c.wheel = 0; c.hand = false; } // too close to swing out: back up a little first
    c.throttle = thr; c.brake = br; this.brk = br > 0.1 || !go || (want < 0.3 && v < 1);
    if (this.done && !this.path.closed) { c.steer = c.wheel = 0; c.throttle = 0; c.brake = v > 0.6 ? 1 : 0; c.hand = true; this.brk = true; return; }
    if (this.lost > 10 || off > 34) { this.shift = this.rl ? 0 : this.base; this.put(4); } // last resort
  }
}
