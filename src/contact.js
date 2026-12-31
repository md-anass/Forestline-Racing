// Collisions. Every body is a box seen from above with a mass and a yaw inertia. A hit is one impulse at the point of
// contact, sized so that momentum is kept; what the bodies lose in motion energy is what crushes them, in joules.
// Nothing here creates objects while the game runs: results are written into P (where) and Q (how hard).
//
// A body has: x z yaw, vx vz r (yaw rate), im and iI (1 / mass, 1 / yaw inertia), hl hw (half length, half width).
// Yaw turns forward (sin, cos) towards left (cos, -sin), so a point at offset (rx, rz) moves at (vx + r rz, vz - r rx).
import { clamp } from './noise.js';

export const P = { nx: 0, nz: 0, d: 0, x: 0, z: 0 }; // normal towards the first body, overlap, contact point
export const Q = { jn: 0, jt: 0, v: 0, crush: 0, rub: 0 }; // impulses (Ns), closing speed (m/s), energy into metal and into friction (J)
export const MU = { car: 0.5, wall: 0.45, tree: 0.55, rail: 0.3 }; // sliding friction of bodywork against each
// Metal springs back from a nudge and folds in a crash: the share of closing speed that is returned
export const rebound = (v) => (v < 0.6 ? 0 : 0.36 * Math.exp(-0.17 * v));
// Force per metre of crush (N/m). The front is built to fold evenly, the tail is a little softer, the doors have the least behind them.
export const CRUSH = { front: 1.15e6, rear: 0.85e6, side: 0.6e6 };
export const zoneOf = (nf) => (nf < -0.64 ? 'front' : nf > 0.64 ? 'rear' : 'side'); // nf: push along the car's own forward axis

// How far metal folds: the energy of the blow against the stiffness of the part of the car it lands on. A trunk or post meets
// only a narrow strip of that metal, so it goes in deeper.
export function crush(mass, speed, nz, kind = 0) { const E = 0.5 * mass * speed * speed; return { E, zone: zoneOf(nz), depth: Math.sqrt((2 * E) / (CRUSH[zoneOf(nz)] * (kind === 2 ? 0.45 : 1))) }; }
export const LEVELS = [[4e3, 'scratched'], [35e3, 'dented'], [140e3, 'crumpled'], [Infinity, 'wrecked']]; // joules into one blow
export const level = (E) => LEVELS.find((l) => E < l[0])[1];

// One impulse between a and b (null: something that cannot move) at P. spring: 1 for bodywork, less for things that deaden a blow.
// `cap` limits the push of things that yield, such as a guardrail.
export function strike(a, b, spring, mu, cap = Infinity) {
  const nx = P.nx, nz = P.nz, ax = P.x - a.x, az = P.z - a.z; let bx = 0, bz = 0, ux = a.vx + a.r * az, uz = a.vz - a.r * ax;
  if (b) { bx = P.x - b.x; bz = P.z - b.z; ux -= b.vx + b.r * bz; uz -= b.vz - b.r * bx; }
  Q.jn = Q.jt = Q.v = Q.crush = Q.rub = 0; const vn = ux * nx + uz * nz; if (vn >= 0) return 0;
  const wa = az * nx - ax * nz, wb = b ? bz * nx - bx * nz : 0, kn = a.im + wa * wa * a.iI + (b ? b.im + wb * wb * b.iI : 0), jn = Math.min((-(1 + spring * rebound(-vn)) * vn) / kn, cap);
  push(a, nx * jn, nz * jn, ax, az); if (b) push(b, -nx * jn, -nz * jn, bx, bz);
  // friction acts on what is still sliding once the push has turned the bodies
  const tx = -nz, tz = nx; ux = a.vx + a.r * az; uz = a.vz - a.r * ax; if (b) { ux -= b.vx + b.r * bz; uz -= b.vz - b.r * bx; } const vt = ux * tx + uz * tz, ta = az * tx - ax * tz, tb = b ? bz * tx - bx * tz : 0, kt = a.im + ta * ta * a.iI + (b ? b.im + tb * tb * b.iI : 0), jt = clamp(-vt / kt, -mu * jn, mu * jn);
  push(a, tx * jt, tz * jt, ax, az); if (b) push(b, -tx * jt, -tz * jt, bx, bz);
  Q.jn = jn; Q.jt = jt; Q.v = -vn; Q.crush = Math.max(0, -(jn * vn + 0.5 * jn * jn * kn)); Q.rub = Math.max(0, -(jt * vt + 0.5 * jt * jt * kt)); return -vn;
}
const push = (o, jx, jz, rx, rz) => { o.vx += jx * o.im; o.vz += jz * o.im; o.r += (rz * jx - rx * jz) * o.iI; };

// Street furniture: its fixing takes `E0` joules to shear, then the loose object (mass m, struck low, so half of it counts) is
// carried along. Returns false when the blow is too weak and the thing stands like a wall.
export function shear(a, m, E0) {
  const nx = P.nx, nz = P.nz, ax = P.x - a.x, az = P.z - a.z, vn = (a.vx + a.r * az) * nx + (a.vz - a.r * ax) * nz, wa = az * nx - ax * nz, kn = a.im + wa * wa * a.iI; if (vn >= 0 || (0.5 * vn * vn) / kn <= E0) return false;
  const left = Math.sqrt(vn * vn - 2 * E0 * kn), jn = (-vn - left) / kn + left / (kn + 2 / m); push(a, nx * jn, nz * jn, ax, az); Q.jn = jn; Q.jt = Q.rub = 0; Q.v = -vn; Q.crush = E0 + (0.5 * left * left) / (kn + 2 / m); return true;
}

// ---- where two shapes touch. rvx, rvz: speed of the first body against the second; dt: time since they were last checked.
// A fast car can be a metre deep before it is seen, so the face it came in through is the one it crossed last, not the nearest one.
const THIN = 0.15; let bestK = 0, minD = 0;
function face(ov, nx, nz, rvx, rvz, dt) { // keeps the best face so far in P
  const v = -(rvx * nx + rvz * nz), k = v > 0.5 && ov <= v * dt * 1.6 ? ov / v - 1e3 : ov; if (ov < minD) { minD = ov; mx = nx; mz = nz; } if (k < bestK) { bestK = k; P.nx = nx; P.nz = nz; P.d = ov; }
}
let mx = 0, mz = 0;
const begin = () => { bestK = 1e9; minD = 1e9; }, settle = () => { if (minD <= THIN) { P.nx = mx; P.nz = mz; P.d = minD; } }; // barely touching: slide along, do not catch on an edge
let n = 0, px = 0, pz = 0;
function corners(x, z, s, c, hl, hw, X, Z, S, C, HL, HW) { // corners of the first box that lie in the second
  for (let i = 0; i < 4; i++) { const f = i & 1 ? hl : -hl, l = i & 2 ? hw : -hw, qx = x + s * f + c * l, qz = z + c * f - s * l, dx = qx - X, dz = qz - Z; if (Math.abs(dx * S + dz * C) < HL + 0.02 && Math.abs(dx * C - dz * S) < HW + 0.02) { n++; px += qx; pz += qz; } }
}
export function boxBox(ax, az, as, ac, al, aw, bx, bz, bs, bc, bl, bw, rvx, rvz, dt) {
  const dx = ax - bx, dz = az - bz, co = Math.abs(as * bs + ac * bc), si = Math.abs(as * bc - ac * bs); begin();
  for (let i = 0; i < 4; i++) {
    const ux = i === 0 ? as : i === 1 ? ac : i === 2 ? bs : bc, uz = i === 0 ? ac : i === 1 ? -as : i === 2 ? bc : -bs;
    const reach = i === 0 ? al + bl * co + bw * si : i === 1 ? aw + bl * si + bw * co : i === 2 ? bl + al * co + aw * si : bw + al * si + aw * co, d = dx * ux + dz * uz, ov = reach - Math.abs(d); if (ov <= 0) return false;
    const s = d < 0 ? -1 : 1; face(ov, ux * s, uz * s, rvx, rvz, dt);
  }
  settle(); n = 0; px = pz = 0; corners(ax, az, as, ac, al, aw, bx, bz, bs, bc, bl, bw); corners(bx, bz, bs, bc, bl, bw, ax, az, as, ac, al, aw);
  if (n) { P.x = px / n; P.z = pz / n; } else { P.x = (ax + bx) / 2; P.z = (az + bz) / 2; } return true;
}
export function boxRound(ax, az, s, c, hl, hw, x, z, r, rvx, rvz, dt) {
  const dx = x - ax, dz = z - az, f = dx * s + dz * c, l = dx * c - dz * s; if (Math.abs(f) > hl + r || Math.abs(l) > hw + r) return false; const qf = clamp(f, -hl, hl), ql = clamp(l, -hw, hw);
  if (qf !== f || ql !== l) { const ef = qf - f, el = ql - l, d = Math.hypot(ef, el); if (d >= r) return false; const nf = ef / d, nl = el / d; P.nx = s * nf + c * nl; P.nz = c * nf - s * nl; P.d = r - d; }
  else { begin(); const i = f < 0 ? 1 : -1, j = l < 0 ? 1 : -1; face(hl - Math.abs(f) + r, s * i, c * i, rvx, rvz, dt); face(hw - Math.abs(l) + r, c * j, -s * j, rvx, rvz, dt); }
  P.x = ax + s * qf + c * ql; P.z = az + c * qf - s * ql; return true;
}
// A straight run of wall or rail: centre (x, z), unit normal (nx, nz), half length h, half thickness t. Only its long faces push, so joints never catch.
export function boxLine(ax, az, s, c, hl, hw, L, out) {
  const side = (ax - L.x) * L.nx + (az - L.z) * L.nz - out >= 0 ? 1 : -1; let deep = 0, m = 0; px = pz = 0;
  for (let i = 0; i < 4; i++) { const f = i & 1 ? hl : -hl, l = i & 2 ? hw : -hw, qx = ax + s * f + c * l, qz = az + c * f - s * l, dx = qx - L.x, dz = qz - L.z; if (Math.abs(dx * L.nz - dz * L.nx) > L.h) continue; const o = L.t - side * (dx * L.nx + dz * L.nz - out); if (o <= 0) continue; deep = Math.max(deep, o); m += o; px += qx * o; pz += qz * o; }
  if (!m) return false; P.nx = L.nx * side; P.nz = L.nz * side; P.d = deep; P.x = px / m; P.z = pz / m; return true;
}
// Inside of a round wall
export function boxRing(ax, az, s, c, hl, hw, x, z, R) {
  let m = 0, deep = 0; px = pz = 0; for (let i = 0; i < 4; i++) { const f = i & 1 ? hl : -hl, l = i & 2 ? hw : -hw, qx = ax + s * f + c * l, qz = az + c * f - s * l, o = Math.hypot(qx - x, qz - z) - R; if (o <= 0) continue; deep = Math.max(deep, o); m += o; px += qx * o; pz += qz * o; }
  if (!m) return false; P.x = px / m; P.z = pz / m; const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz) || 1; P.nx = dx / d; P.nz = dz / d; P.d = deep; return true;
}

// 0: panels that rub and hold, 1: metal tearing. Lasts while the two are still being pushed together, about a third of a second.
function torn(a, b) { const k = Math.max(clamp((Math.hypot(a.vx - b.vx, a.vz - b.vz) - 8) / 25), Math.min(a.torn || 0, b.torn || 0) * 0.975); a.torn = b.torn = k; return k; }

// ---- two cars. Both keep their own share of the crush: the same force folds the softer side further.
export function carCar(a, b, dt = 1 / 120) {
  const X = a.x - b.x, Z = a.z - b.z, far = a.hl + a.hw + b.hl + b.hw; if (X * X + Z * Z > far * far * 0.7 || a.y > b.y + b.tall || b.y > a.y + a.tall) return 0;
  const as = Math.sin(a.yaw), ac = Math.cos(a.yaw), bs = Math.sin(b.yaw), bc = Math.cos(b.yaw); if (!boxBox(a.x, a.z, as, ac, a.hl, a.hw, b.x, b.z, bs, bc, b.hl, b.hw, a.vx - b.vx, a.vz - b.vz, dt)) return 0;
  const sum = a.im + b.im, k = Math.min(Math.max(0, P.d - 0.005), 0.3) / sum, ka = k * a.im, kb = k * b.im, v = strike(a, b, 1, MU.car - 0.4 * torn(a, b)); /* bodies that rub hold on to each other; in a hard crash the metal tears, so a hit on the corner turns the cars */
  if (v) { const na = P.nx * as + P.nz * ac, nb = -(P.nx * bs + P.nz * bc), sa = CRUSH[zoneOf(na)], sb = CRUSH[zoneOf(nb)], E = Q.crush + Q.rub * 0.15, j = Q.jn; a.took && a.took(P.nx, P.nz, j, (E * sb) / (sa + sb), 0, as, ac); b.took && b.took(-P.nx, -P.nz, j, (E * sa) / (sa + sb), 0, bs, bc); }
  a.x += P.nx * ka; a.z += P.nz * ka; b.x -= P.nx * kb; b.z -= P.nz * kb; return v;
}
// Something heavy without an engine, such as a parked car: slides and turns on its locked tyres until it stops
export class Slab {
  constructor(x, z, y, yaw, mass, L, W, H, i) { Object.assign(this, { type: 11, x, z, y, yaw, vx: 0, vz: 0, r: 0, im: 1 / mass, iI: 12 / (mass * (L * L + W * W)), hl: L / 2, hw: W / 2, tall: H, home: [x, z, yaw], i, awake: false, moved: false, tired: 0, nl: [], nc: 0, gx: 1e9, gz: 0 }); }
  step(dt, w) {
    const v = Math.hypot(this.vx, this.vz), f = 0.6 * 9.81 * dt, spin = (f * this.hl * 0.55) / ((this.hl * this.hl + this.hw * this.hw) / 3); if (v > f) { this.vx -= (this.vx / v) * f; this.vz -= (this.vz / v) * f; } else this.vx = this.vz = 0; this.r -= clamp(this.r, -spin, spin);
    this.tired = v < 0.05 && Math.abs(this.r) < 0.02 ? this.tired + dt : 0; if (this.tired > 0.3) this.awake = false; this.x += this.vx * dt; this.z += this.vz * dt; this.yaw += this.r * dt; this.moved = true;
    if ((this.x - this.gx) ** 2 + (this.z - this.gz) ** 2 > 9) { this.gx = this.x; this.gz = this.z; this.nc = w.near(this.x, this.z, this.hl + this.hw + 3.5, this.nl); } const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    for (let i = 0; i < this.nc; i++) { const t = this.nl[i]; let on = false; if (t === this) continue; if (t.type === 8) on = boxBox(this.x, this.z, s, c, this.hl, this.hw, t.x, t.z, 0, 1, t.hl, t.hw, this.vx, this.vz, dt); else if (t.type === 11) { if (carCar(this, t, dt) > 0) t.awake = true; continue; } else if (t.type < 10 && !t.b && !t.down) on = boxRound(this.x, this.z, s, c, this.hl, this.hw, t.x, t.z, t.r, this.vx, this.vz, dt); if (on) { strike(this, null, 1, MU.wall); this.x += P.nx * P.d; this.z += P.nz * P.d; } }
  }
  rest() { this.awake = this.moved = false; [this.x, this.z, this.yaw] = this.home; this.vx = this.vz = this.r = 0; this.gx = 1e9; }
}
