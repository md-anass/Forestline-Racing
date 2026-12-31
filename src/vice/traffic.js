// Cars that drive through the city by its rules, and the people on its pavements. Plain numbers only; view.js draws them.
import { Slab } from '../contact.js';
import { clamp, rng } from '../noise.js';
import { AV, ST, DX, DZ, light, NX, NZ } from './plan.js';

// What drives here: every car of the garage. Length, width, height, mass, and how often it is seen in plain streets and in the rich ones by the sea
export const KINDS = `meridian 4.95 1.88 1.45 1720 10 3|lindau 4.39 1.86 1.44 1570 10 2|halden 4.85 1.92 1.43 1890 8 2|dominion 4.9 1.93 1.37 1760 6 3|varg 4.5 1.86 1.47 1520 6 1|brenner 4.96 1.94 1.44 1880 7 4|regent 5 1.9 1.43 1870 3 8|brennerc 4.79 1.9 1.39 1725 5 3|akari 4.38 1.87 1.29 1520 4 2|raiden 4.71 1.91 1.38 1760 4 2|ravager 5.02 1.99 1.44 2010 3 3|corsair 4.72 1.96 1.27 1720 .8 5|valken 4.6 1.98 1.27 1600 .8 4|nordwind 4.5 1.9 1.3 1640 .7 4|cup 4.57 1.96 1.27 1430 .3 1|kestrel 4.5 2 1.14 1480 .3 2|rossano 4.6 1.98 1.19 1500 .2 2|torrente 4.8 2.06 1.13 1690 .2 1.6|calder 4.63 2.03 1.23 1560 .2 1.6|saetta 4.52 2 1.16 1540 .2 1.6|ardent 4.6 1.95 1.19 1340 .2 .6|aurelion 4.56 2.05 1.21 1995 .1 1|njord 4.5 2.04 1.12 1560 .1 .8|volanta 4.7 1.97 1.18 1620 .1 1|eisen 4.76 2.02 1.15 1690 .1 .6`.split('|').map((l) => { const [id, ...v] = l.split(' '), [L, W, H, m, plain, rich] = v.map(Number); return { id, L, W, H, m, plain, rich }; });
export const rich = (x, z) => clamp((x - 120) / 130) * 0.85 + clamp(1 - Math.hypot(x - 60, z + 100) / 120) * 0.5; // how expensive the street is, 0 to about 1
export function kindAt(u, x, z) { const r = Math.min(1, rich(x, z)); let sum = 0, k = 0; for (const q of KINDS) sum += q.plain + (q.rich - q.plain) * r; u *= sum; for (; k < KINDS.length - 1; k++) { u -= KINDS[k].plain + (KINDS[k].rich - KINDS[k].plain) * r; if (u <= 0) break; } return k; }
const PAINTS = 10, q1 = {}, q2 = {};
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const opposed = (a, b) => { // may two cars not be in the junction together?
  if (a.from === b.from) return false; if (a.to === b.to) return true; const d = (b.from.d - a.from.d + 4) & 3; if (d === 0) return false; if (d === 2) return a.way === 3 || b.way === 3; return true;
};
export class Traffic {
  constructor(w, seed = 7) { this.w = w; this.r = rng(seed); this.cars = []; this.max = 14; this.busy = new Map(); this.t = 0; this.parked = []; this.n = 0; this.honk = null; }
  body(k, x, z, yaw) { const K = KINDS[k], b = new Slab(x, z, 0, yaw, K.m, K.L, K.W, K.H * 0.8, 0); return b; }
  clear() { this.cars.length = 0; this.busy.clear(); for (const b of this.w.bays) { b.body = null; b.gone = false; } this.parked.length = 0; }
  // f: where the player is and looks: x, z, fx, fz. A car may appear only where nobody sees it appear
  fill(f, first) {
    const L = this.w.net.lanes; for (let tries = first ? 220 : 6; tries-- && this.cars.length < this.max;) {
      const l = L[Math.floor(this.r() * L.length)], s = this.r() * l.len; l.at(s, q1); const X = q1.x - f.x, Z = q1.z - f.z, d = Math.hypot(X, Z); if (d < (first ? 16 : 55) || d > 210) continue; if (!first && d < 150 && (X * f.fx + Z * f.fz) / d > 0.25) continue;
      if (this.cars.some((c) => Math.hypot(c.x - q1.x, c.z - q1.z) < 13) || (f.cars && f.cars.some((c) => Math.hypot(c.x - q1.x, c.z - q1.z) < 14))) continue; const k = kindAt(this.r(), q1.x, q1.z), c = { n: this.n++, k, paint: Math.floor(this.r() * PAINTS), taxi: this.r() < 0.16, p: l, s, v: 7, x: q1.x, z: q1.z, yaw: q1.yaw, off: 0, turn: 0, brake: 0, wait: 0, st: 'lane', roll: 0, calm: 0.85 + this.r() * 0.3, body: this.body(k, q1.x, q1.z, q1.yaw), next: null }; if (c.taxi) c.k = 0; this.choose(c); this.cars.push(c);
    }
  }
  choose(c) { const E = this.w.net.exits(c.p); c.next = this.w.net.turn(c.p, E[Math.floor(this.r() * E.length)]); }
  leave(c) { for (const L of this.busy.values()) { const i = L.indexOf(c); if (i >= 0) L.splice(i, 1); } }
  drop(c) { this.leave(c); const i = this.cars.indexOf(c); if (i >= 0) this.cars.splice(i, 1); }
  // others: everything else on the road, as { x, z, yaw, hl, vx, vz } (cars) or { x, z, r } (people)
  update(dt, f, others) {
    this.t += dt; for (let i = this.cars.length - 1; i >= 0; i--) { const c = this.cars[i], X = c.x - f.x, Z = c.z - f.z, d = Math.hypot(X, Z); if (d > 235 || (d > 130 && (X * f.fx + Z * f.fz) / d < 0.1) || (c.st === 'wreck' && d > 70 && X * f.fx + Z * f.fz < 0)) this.drop(c); } this.fill(f); this.kerbside(f);
    for (const c of this.cars) if (c.st === 'free' || c.st === 'wreck') this.loose(c, dt); for (const c of this.cars) if (c.st === 'lane') this.drive(c, dt, others);
  }
  ahead(c, s, q) { let p = c.p; while (s > p.len) { s -= p.len; p = p.lane ? c.next : p.to; if (!p) return null; if (p.lane && p !== c.p && s > p.len) return null; } return p.at(s, q); }
  mayGo(c, room) { // at the stop line: signal, other cars in the junction, space behind it
    const t = c.next, i = t.i, j = t.j, a = light(i, j, c.p.d & 1, this.t); if (a === 0) return false; if (a === 1 && room > (c.v * c.v) / 7 + 1 && !(t.way === 3 && c.wait > 1.5)) return false;
    const key = i * NZ + j, B = this.busy.get(key) || []; for (const o of B) if (o !== c && o.turnP && opposed(t, o.turnP)) return false; for (const o of this.cars) if (o !== c && o.p === t.to && o.s < 8.5 && o.v < 2.5) return false;
    if (t.way === 3 && a === 2) for (const o of this.cars) if (o.p.lane && o.p.i2 === i && o.p.j2 === j && ((o.p.d + 2) & 3) === c.p.d && o.next && o.next.way !== 3 && o.p.len - o.s < 6 + o.v * 2.6 && (o.v > 1.5 || o.wait < 4)) return false;
    if (!this.busy.has(key)) this.busy.set(key, B); if (!B.includes(c)) B.push(c); c.turnP = t; return true;
  }
  drive(c, dt, others) {
    const wideRoad = c.p.lane && (c.p.d & 1 ? AV[c.p.i] : ST[c.p.j]).med > 0; let v0 = (c.p.lane ? (wideRoad ? 14 : 11) : c.p.way ? 5.6 : 10) * c.calm, gap = 60, dv = 0; const left = c.p.len - c.s;
    if (c.p.lane) { if (c.next.way) v0 = Math.min(v0, Math.sqrt(31 + 2 * 2.2 * Math.max(0, left))); if (left < c.v * 2.6 + 9 && c.turnP !== c.next && !this.mayGo(c, left)) { gap = Math.min(gap, left + 1.6); dv = c.v; } }
    // look along the way that is about to be driven
    const far = 7 + c.v * 1.9, hl = c.body.hl; near.length = 0; for (const o of this.cars) if (o !== c && Math.abs(o.x - c.x) < far + 6 && Math.abs(o.z - c.z) < far + 6) near.push(o.body); for (const o of others) if (Math.abs(o.x - c.x) < far + 6 && Math.abs(o.z - c.z) < far + 6) near.push(o);
    if (near.length) for (let s = hl + 0.6; s < far; s += 1.8) { if (!this.ahead(c, c.s + s, q1)) break; let stop = null; for (const o of near) { if (o.r !== undefined && o.hl === undefined) { if (Math.hypot(o.x - q1.x, o.z - q1.z) < o.r + 1.25) stop = o; } else { const e = o.hl * 0.55, sx = Math.sin(o.yaw) * e, cx = Math.cos(o.yaw) * e; if ((o.x + sx - q1.x) ** 2 + (o.z + cx - q1.z) ** 2 < 3.9 || (o.x - sx - q1.x) ** 2 + (o.z - cx - q1.z) ** 2 < 3.9) stop = o; } if (stop) break; } if (stop) { const g = s - hl - 0.4; if (g < gap) { gap = g; dv = c.v - Math.max(0, (stop.vx || 0) * Math.sin(q1.yaw) + (stop.vz || 0) * Math.cos(q1.yaw)); c.block = stop; } break; } }
    const A = 2.4, want = 2 + c.v * 1.05 + Math.max(0, (c.v * dv) / (2 * Math.sqrt(A * 3))), a = clamp(A * (1 - (c.v / v0) ** 4 - (want / Math.max(gap, 0.4)) ** 2), -8.5, A); c.v = Math.max(0, c.v + a * dt); if (gap < 0.7) c.v = 0; c.brake = a < -0.6 || c.v < 0.3 ? 1 : 0; c.wait = c.v < 0.4 ? c.wait + dt : 0; if (c.wait > 7 && c.block && c.block.me && gap < 6) { this.honk = c; c.wait = 3; }
    c.s += c.v * dt; while (c.s >= c.p.len) { c.s -= c.p.len; if (c.p.lane) { c.p = c.next; } else { this.leave(c); c.turnP = null; c.p = c.p.to; this.choose(c); } }
    const o = c.p.at(c.s, q2), was = c.yaw; c.off *= Math.exp(-dt * 0.9); c.turn *= Math.exp(-dt * 1.4); c.yaw = o.yaw + c.turn; c.x = o.x + Math.cos(o.yaw) * c.off; c.z = o.z - Math.sin(o.yaw) * c.off; c.steer = clamp(wrap(c.yaw - was) / Math.max(dt, 1e-3) / Math.max(c.v, 2) * 3, -0.6, 0.6); c.roll += c.v * dt; const b = c.body; b.x = b.gx = c.x; b.z = c.z; b.gx = 1e9; b.yaw = c.yaw; b.vx = Math.sin(c.yaw) * c.v; b.vz = Math.cos(c.yaw) * c.v; b.r = 0; b.y = 0;
  }
  // after a crash: the body slides on its own; if it comes to rest near its lane the driver goes on
  bump(c) { if (c.st === 'lane') { this.leave(c); c.turnP = null; } c.st = 'free'; c.rest = 0; c.body.awake = true; }
  loose(c, dt) {
    const b = c.body; c.x = b.x; c.z = b.z; c.yaw = b.yaw; c.v = 0; c.brake = 1; c.steer = 0; if (Math.hypot(b.vx, b.vz) > 0.2 || c.st === 'wreck') { c.rest = 0; return; } if ((c.rest += dt) < 2.6) return; const l = this.w.net.lanes; let best = null, bd = 3.4;
    for (const p of l) { const s = (c.x - p.x) * p.fx + (c.z - p.z) * p.fz; if (s < 1 || s > p.len - 6) continue; const e = (c.x - p.x) * p.fz - (c.z - p.z) * p.fx, d = Math.abs(e) + Math.abs(wrap(c.yaw - p.yaw)) * 2; if (d < bd) { bd = d; best = [p, s, e]; } } if (!best) { c.st = 'wreck'; return; } c.p = best[0]; c.s = best[1]; c.off = best[2]; c.turn = wrap(c.yaw - c.p.yaw); c.st = 'lane'; c.wait = 0; this.choose(c);
  }
  // parked cars near the player are real ones that can be pushed
  kerbside(f) { const L = this.parked; for (let i = L.length - 1; i >= 0; i--) { const b = L[i]; if (Math.hypot(b.x - f.x, b.z - f.z) > 140) { L.splice(i, 1); b.on = false; b.body = null; } } if (this.t - (this.kt || -9) < 0.4) return; this.kt = this.t; for (const b of this.w.bays) if (!b.on && !b.gone && Math.hypot(b.x - f.x, b.z - f.z) < 120) { b.on = true; b.k = kindAt(b.q, b.x, b.z); b.paint = Math.floor(b.c * PAINTS); b.body = this.body(b.k, b.x, b.z, b.yaw); L.push(b); } }
}
const near = [];

// ---- people on the pavements
const rect = (b, e) => [[b.x0 + e, b.z0 + e], [b.x1 - e, b.z0 + e], [b.x1 - e, b.z1 - e], [b.x0 + e, b.z1 - e]]; // corners, clockwise seen from above
export class People {
  constructor(w, seed = 11) { this.w = w; this.r = rng(seed); this.L = []; this.max = 18; this.n = 0; this.at = new Map(w.blocks.map((b) => [b.i * NZ + b.j, b])); this.blocks = w.blocks; this.down = 0; }
  clear() { this.L.length = 0; }
  fill(f, first) {
    for (let tries = first ? 160 : 5; tries-- && this.L.length < this.max;) { const b = this.blocks[Math.floor(this.r() * this.blocks.length)], e = 2.1 + this.r() * 1.4, k = Math.floor(this.r() * 4), way = this.r() < 0.5 ? 1 : -1, C = rect(b, e), A = C[k], B = C[(k + way + 4) & 3], u = this.r(), x = A[0] + (B[0] - A[0]) * u, z = A[1] + (B[1] - A[1]) * u, X = x - f.x, Z = z - f.z, d = Math.hypot(X, Z); if (d > 100 || d < (first ? 6 : 24) || (!first && d < 80 && (X * f.fx + Z * f.fz) / d > 0.3)) continue; if (this.L.some((p) => Math.hypot(p.x - x, p.z - z) < 2)) continue;
      this.L.push({ n: this.n++, look: this.r(), b, e, way, k: (k + way + 4) & 3, x, z, y: 0.14, yaw: 0, pace: 1.15 + this.r() * 0.55, v: 0, st: this.r() < 0.16 ? 'idle' : 'walk', t: this.r() * 9, phase: this.r() * 6, vx: 0, vz: 0, r: 0.35 }); }
  }
  // threats: cars with x z yaw hl hw vx vz; hit(p, car, v) is called when one is run over
  update(dt, f, threats, time, hit) {
    for (let i = this.L.length - 1; i >= 0; i--) { const p = this.L[i], d = Math.hypot(p.x - f.x, p.z - f.z); if (d > 118 || (d > 70 && (p.x - f.x) * f.fx + (p.z - f.z) * f.fz < 0)) this.L.splice(i, 1); } this.fill(f);
    for (const p of this.L) {
      p.t += dt; let tx = 0, tz = 0, v = 0;
      if (p.st === 'down') { p.vx *= Math.exp(-2.5 * dt); p.vz *= Math.exp(-2.5 * dt); p.x += p.vx * dt; p.z += p.vz * dt; p.hop = Math.max(0, (p.hop || 0) + (p.up = (p.up || 0) - 12 * dt) * dt); if (p.t > 4.2) { p.st = 'flee'; p.t = 0; } }
      else {
        for (const c of threats) { const X = p.x - c.x, Z = p.z - c.z; if (X * X + Z * Z > 700) continue; const sp = Math.hypot(c.vx, c.vz); if (sp < 2.5) continue; const ux = c.vx / sp, uz = c.vz / sp, a = X * ux + Z * uz, l = X * -uz + Z * ux; if (a > -1 && a < c.hl + 0.3 && Math.abs(l) < c.hw + 0.25) { hit && hit(p, c, sp); p.st = 'down'; p.t = 0; p.vx = c.vx * 0.55 - uz * Math.sign(l) * 2; p.vz = c.vz * 0.55 + ux * Math.sign(l) * 2; p.up = Math.min(4, 1.2 + sp * 0.12); p.hop = 0.01; this.down++; break; } if (a > 0 && a < 5 + sp * 1.25 && Math.abs(l) < c.hw + 1.15) { if (p.st !== 'dodge') { p.was = p.st === 'dodge' ? p.was : p.st; p.st = 'dodge'; p.t = 0; } let g = Math.sign(l) || 1; if (this.w.inBuilding(p.x - uz * g * 1.7, p.z + ux * g * 1.7, 0.2)) g = -g; p.dx = -uz * g; p.dz = ux * g; } }
        if (p.st === 'down') continue; if (p.st === 'dodge') { tx = p.dx; tz = p.dz; v = 4.9; if (p.t > 0.85) { p.st = 'walk'; p.t = 0; } } else if (p.st === 'flee') { const X = p.x - f.x, Z = p.z - f.z, d = Math.hypot(X, Z) || 1, C = rect(p.b, p.e)[p.k], X2 = C[0] - p.x, Z2 = C[1] - p.z, d2 = Math.hypot(X2, Z2) || 1; tx = X2 / d2 + (X / d) * 0.3; tz = Z2 / d2 + (Z / d) * 0.3; v = 4.6; if (d2 < 1) p.k = (p.k + p.way + 4) & 3; if (p.t > 7) { p.st = 'walk'; p.t = 0; } }
        else if (p.st === 'idle') { if (p.t > 14 + p.look * 20) { p.st = 'walk'; p.t = 0; } } else { // walk to the next corner, sometimes over the crossing into the next block
          const C = p.goal || rect(p.b, p.e)[p.k], X = C[0] - p.x, Z = C[1] - p.z, d = Math.hypot(X, Z); if (d < 0.5) { if (p.goal) { p.goal = null; p.b = p.nb; p.k = p.nk; } else this.corner(p, time); } else if (p.hold) { const [i, j, ax] = p.hold; if (light(i, j, ax, time) === 0 && light(i, j, 1 - ax, time) === 2) p.hold = null; } else { tx = X / d; tz = Z / d; v = p.goal ? 1.75 : p.pace; }
          if (p.hold && p.goal) { p.yaw += wrap(Math.atan2(p.goal[0] - p.x, p.goal[1] - p.z) - p.yaw) * Math.min(1, dt * 5); }
        }
        const l = Math.hypot(tx, tz) || 1; p.vx += ((tx / l) * v - p.vx) * Math.min(1, dt * 7); p.vz += ((tz / l) * v - p.vz) * Math.min(1, dt * 7); let nx = p.x + p.vx * dt, nz = p.z + p.vz * dt; if (this.w.inBuilding(nx, nz, 0.3)) { if (this.w.inBuilding(nx, p.z, 0.3)) nx = p.x; if (this.w.inBuilding(nx, nz, 0.3)) nz = p.z; } p.x = nx; p.z = nz; if (v > 0.1) p.yaw += wrap(Math.atan2(p.vx, p.vz) - p.yaw) * Math.min(1, dt * 8);
      }
      p.v = Math.hypot(p.vx, p.vz); p.y = this.w.raw(p.x, p.z) + (p.hop || 0); p.phase += dt * p.v * (2.9 - 1.25 * clamp((p.v - 1.8) / 3));
    }
  }
  corner(p, time) { // k is the corner just reached; straight on leads over a street
    const k = p.k, next = (k + p.way + 4) & 3, C = rect(p.b, p.e), prev = C[(k - p.way + 4) & 3], here = C[k], hx = Math.sign(Math.round(here[0] - prev[0])), hz = Math.sign(Math.round(here[1] - prev[1])), nb = this.at.get((p.b.i + hx) * NZ + p.b.j + hz), inGrid = p.b.i + hx >= 0 && p.b.i + hx < NX - 1 && p.b.j + hz >= 0 && p.b.j + hz < NZ - 1;
    if (nb && inGrid && this.r() < 0.4) { p.nk = hx ? [1, 0, 3, 2][k] : [3, 2, 1, 0][k]; p.nb = nb; p.goal = rect(nb, p.e)[p.nk]; p.nk = (p.nk + p.way + 4) & 3; const i = p.b.i + (k === 1 || k === 2 ? 1 : 0), j = p.b.j + (k > 1 ? 1 : 0); p.hold = [i, j, hx ? 1 : 0]; if (light(i, j, hx ? 1 : 0, time) === 0 && light(i, j, hx ? 0 : 1, time) === 2) p.hold = null; } else p.k = next;
  }
}
