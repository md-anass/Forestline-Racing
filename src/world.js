// The open world: a 4 x 4 km heightfield with lakes, mountains and a road network.
import * as THREE from 'three';
import { poolD } from './water.js';
import { Noise, clamp, lerp, smooth, rng } from './noise.js';
import { Slab } from './contact.js';

export const SIZE = 4096, CELL = 4, GN = SIZE / CELL + 1, HALF = SIZE / 2, ROAD_HW = 6.4;
const N = new Noise(20261), N1 = { d: 0, h: 0, road: -1 }, N2 = { d: 0, h: 0 };
// City street grid: 6 x 4 blocks, streets every 86 m
export const CITY = { gx: -368, gz: -672, pitch: 86, nx: 6, nz: 4, street: 8, h: 16 };
Object.assign(CITY, { x0: CITY.gx - 11, x1: CITY.gx + 527, z0: CITY.gz - 11, z1: CITY.gz + 355, park: { x: CITY.gx + 3.5 * 86, z: CITY.gz + 1.5 * 86 } });
export const cityDist = (x, z) => Math.hypot(Math.max(CITY.x0 - x, x - CITY.x1, 0), Math.max(CITY.z0 - z, z - CITY.z1, 0));
export const LAKES = [[-350, 250, 430], [820, -620, 300], [-900, -780, 260], [700, 850, 240]];

function baseHeight(x, z) {
  const d = Math.hypot(x, z) / HALF + N.n(x / 600 + 7, z / 600) * 0.07;
  let h = 20 + 34 * N.fbm(x / 800, z / 800, 4) + 10 * N.fbm(x / 190 + 5, z / 190, 4);
  h += smooth(0.05, 0.5, N.n(x / 900 + 31, z / 900 + 8)) * N.ridged(x / 420, z / 420, 5) * 85;
  h += smooth(0.7, 1.0, d) * (60 + 360 * N.ridged(x / 640 + 3, z / 640, 6));
  h = h > 9 ? h : 3 + 6 * Math.exp((h - 9) / 6);
  const w = N.fbm(x / 170, z / 170 + 40, 4) * 0.42;
  for (const l of LAKES) {
    const r = Math.hypot(x - l[0], z - l[1]) / l[2] + w;
    if (r < 1.7) h = lerp(-8, h, smooth(0.72, 1.6, r));
  }
  const c = cityDist(x, z); if (c < 95) h = lerp(CITY.h - 0.3, h, smooth(6, 95, c));
  return h;
}

// Path sampled every ~4 m, with heading, curvature and a safe speed profile for the AI
export class Path {
  constructor(xz, closed) {
    this.n = xz.length / 2; this.closed = closed; this.p = xz;
    const n = this.n; this.yaw = new Float32Array(n); this.curv = new Float32Array(n);
    let L = 0; for (let i = 0; i < (closed ? n : n - 1); i++) L += this.d(i, i + 1);
    this.step = L / (closed ? n : n - 1); this.len = L;
    for (let i = 0; i < n; i++) { const a = this.i(i - 1), b = this.i(i + 1); this.yaw[i] = Math.atan2(xz[b * 2] - xz[a * 2], xz[b * 2 + 1] - xz[a * 2 + 1]); }
    for (let i = 0; i < n; i++) { let t = this.yaw[this.i(i + 3)] - this.yaw[this.i(i - 3)]; t = Math.atan2(Math.sin(t), Math.cos(t)); this.curv[i] = t / (6 * this.step); }
  }
  i(k) { return this.closed ? ((k % this.n) + this.n) % this.n : clamp(k, 0, this.n - 1); }
  d(a, b) { a = this.i(a); b = this.i(b); return Math.hypot(this.p[a * 2] - this.p[b * 2], this.p[a * 2 + 1] - this.p[b * 2 + 1]); }
  speeds(aLat, brake, top) {
    const v = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) v[i] = Math.min(top, Math.sqrt(aLat / Math.max(1e-4, Math.abs(this.curv[i]))));
    for (let k = 0; k < 2; k++) for (let i = this.n - 1; i >= 0; i--) { const j = this.i(i + 1); v[i] = Math.min(v[i], Math.sqrt(v[j] * v[j] + 2 * brake * this.step)); }
    return v;
  }
  at(s, out) {
    const f = s / this.step, k = Math.floor(f), t = f - k, a = this.i(k), b = this.i(k + 1);
    out.x = lerp(this.p[a * 2], this.p[b * 2], t); out.z = lerp(this.p[a * 2 + 1], this.p[b * 2 + 1], t);
    let dy = this.yaw[b] - this.yaw[a]; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    out.yaw = this.yaw[a] + dy * t; out.i = a; out.curv = this.curv[a];
    return out;
  }
}
function spline(pts, closed) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], 0, p[1])), closed, 'centripetal');
  c.arcLengthDivisions = 1500;
  const n = Math.round(c.getLength() / 4), s = c.getSpacedPoints(n), a = [];
  for (let i = 0; i < (closed ? n : n + 1); i++) a.push(s[i].x, s[i].z);
  return a;
}
function relax(a, closed, passes) {
  let p = Float32Array.from(a); const n = p.length / 2;
  while (passes--) { const q = p.slice(); for (let i = 0; i < n; i++) { if (!closed && (i < 1 || i > n - 2)) continue; const l = ((i - 1 + n) % n) * 2, r = ((i + 1) % n) * 2; q[i * 2] = p[i * 2] * 0.5 + (p[l] + p[r]) * 0.25; q[i * 2 + 1] = p[i * 2 + 1] * 0.5 + (p[l + 1] + p[r + 1]) * 0.25; } p = q; }
  return p;
}
const MAIN = [[1300, 0], [1230, -430], [1240, -800], [980, -1080], [560, -1050], [300, -760], [-80, -820], [-430, -1120], [-880, -1200], [-1270, -980], [-1240, -560], [-920, -330], [-1060, 60], [-1240, 480], [-1010, 900], [-520, 1010], [-60, 900], [220, 1140], [640, 1240], [1060, 1120], [1130, 760], [900, 480], [1040, 260]];
const LINK = [[300, -760], [240, -420], [330, -80], [260, 300], [120, 600], [-60, 900]];
const LINK2 = [[330, -80], [620, -150], [860, 60], [1040, 260]];
const NORTH = [[-80, -820], [-112, -765], [-110, -700], [-110, -676]], EAST = [[240, -420], [198, -411], [168, -414], [152, -414]];
const STREETS = [[0, 0], [3, 0], [3, 1], [5, 1], [5, 3], [2, 3], [2, 4], [0, 4]];
const ICE = [[-560, 330], [-590, 160], [-480, 70], [-350, 130], [-230, 40], [-120, 130], [-150, 290], [-270, 330], [-300, 450], [-440, 470]];

function streets(c) {
  const a = []; c.forEach((p, i) => { const q = c[(i + 1) % c.length], X = (k) => CITY.gx + k * 86, Z = (k) => CITY.gz + k * 86, n = Math.round((Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1])) * 86 / 4); for (let k = 0; k < n; k++) a.push(lerp(X(p[0]), X(q[0]), k / n), lerp(Z(p[1]), Z(q[1]), k / n)); }); return a;
}
export class World {
  constructor() {
    const H = (this.H = new Float32Array(GN * GN));
    for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) H[j * GN + i] = baseHeight(i * CELL - HALF, j * CELL - HALF);
    this.roads = []; this.segs = []; this.hash = new Map();
    this.addRoad(MAIN, true); this.addRoad(LINK, false); this.addRoad(LINK2, false); this.addRoad(NORTH, false); this.addRoad(EAST, false);
    this.carve();
    this.makePaths(); this.features(); this.dressing(); this.buildCity();
  }
  raw(x, z) {
    const fx = clamp((x + HALF) / CELL, 0, GN - 1.001), fz = clamp((z + HALF) / CELL, 0, GN - 1.001);
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, H = this.H, o = j * GN + i;
    // same diagonal split as the terrain mesh, so wheels sit exactly on the drawn surface
    return u + v < 1 ? H[o] + (H[o + 1] - H[o]) * u + (H[o + GN] - H[o]) * v
      : H[o + GN + 1] + (H[o + GN] - H[o + GN + 1]) * (1 - u) + (H[o + 1] - H[o + GN + 1]) * (1 - v);
  }
  addRoad(ctrl, closed) {
    const a = spline(ctrl, closed), n = a.length / 2; let h = new Float32Array(n);
    for (let i = 0; i < n; i++) h[i] = Math.max(2.2, this.raw(a[i * 2], a[i * 2 + 1]));
    const at = (i) => (closed ? (i + n) % n : clamp(i, 0, n - 1));
    for (let k = 0; k < 7; k++) { const q = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let j = -15; j <= 15; j++) s += h[at(i + j)]; q[i] = s / 31; } h = q; }
    if (!closed) {
      const at0 = (x, z) => (cityDist(x, z) < 1 ? { h: CITY.h } : this.roadAt(x, z)), e0 = at0(a[0], a[1]), e1 = at0(a[n * 2 - 2], a[n * 2 - 1]), F = Math.min(45, n / 2);
      const d0 = e0 ? e0.h - h[0] : 0, d1 = e1 ? e1.h - h[n - 1] : 0;
      for (let i = 0; i < n; i++) {
        h[i] += d0 * smooth(F, 0, i) + d1 * smooth(F, 0, n - 1 - i);
        const r = this.roadAt(a[i * 2], a[i * 2 + 1]);
        if (r && (i < 60 || i > n - 60)) h[i] = lerp(r.h, h[i], smooth(6, 20, r.d));
      }
    }
    const id = this.roads.length, segs = [];
    this.roads.push({ a, h, n, closed });
    for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n; segs.push([a[i * 2], a[i * 2 + 1], h[i], a[j * 2], a[j * 2 + 1], h[j], id, i]); }
    for (const s of segs) {
      const k = this.segs.push(s) - 1;
      for (let x = Math.floor((Math.min(s[0], s[3]) - 22) / 32); x <= Math.floor((Math.max(s[0], s[3]) + 22) / 32); x++)
        for (let z = Math.floor((Math.min(s[1], s[4]) - 22) / 32); z <= Math.floor((Math.max(s[1], s[4]) + 22) / 32); z++) {
          const key = x * 4096 + z; let b = this.hash.get(key); if (!b) this.hash.set(key, (b = [])); b.push(k);
        }
    }
  }
  roadAt(x, z) {
    const b = this.hash.get(Math.floor(x / 32) * 4096 + Math.floor(z / 32)); if (!b) return null;
    let best = 484, r = null, rt = 0, bx = 0, bz = 0;
    for (const k of b) {
      const s = this.segs[k], dx = s[3] - s[0], dz = s[4] - s[1];
      const t = clamp(((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz));
      const ex = x - s[0] - dx * t, ez = z - s[1] - dz * t, d = ex * ex + ez * ez;
      if (d < best) { best = d; r = s; rt = t; bx = x - ex; bz = z - ez; }
    }
    return r ? { d: Math.sqrt(best), h: lerp(r[2], r[5], rt), road: r[6], k: r[7], x: bx, z: bz } : null;
  }
  // The same search without making objects, for the wheels: nearest road, and the nearest other road where two meet
  roads2(x, z) {
    N1.d = N2.d = 1e9; N1.road = -1; const b = this.hash.get(Math.floor(x / 32) * 4096 + Math.floor(z / 32)); if (!b) return false; let d1 = 484, d2 = 484, h1 = 0, h2 = 0, r1 = -1;
    for (let i = 0; i < b.length; i++) {
      const s = this.segs[b[i]], dx = s[3] - s[0], dz = s[4] - s[1], t = clamp(((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz)), ex = x - s[0] - dx * t, ez = z - s[1] - dz * t, d = ex * ex + ez * ez; if (d >= d2 && d >= d1) continue; const h = s[2] + (s[5] - s[2]) * t;
      if (s[6] === r1) { if (d < d1) { d1 = d; h1 = h; } } else if (d < d1) { d2 = d1; h2 = h1; d1 = d; h1 = h; r1 = s[6]; } else if (d < d2) { d2 = d; h2 = h; }
    }
    if (r1 < 0) return false; N1.d = Math.sqrt(d1); N1.h = h1; N1.road = r1; if (d2 < 484) { N2.d = Math.sqrt(d2); N2.h = h2; } return true;
  }
  carve() {
    const D = (this.roadD = new Float32Array(GN * GN).fill(999)), R = new Float32Array(GN * GN), rad = 50;
    for (const s of this.segs) {
      const i0 = Math.max(0, Math.floor((Math.min(s[0], s[3]) - rad + HALF) / CELL)), i1 = Math.min(GN - 1, Math.ceil((Math.max(s[0], s[3]) + rad + HALF) / CELL));
      const j0 = Math.max(0, Math.floor((Math.min(s[1], s[4]) - rad + HALF) / CELL)), j1 = Math.min(GN - 1, Math.ceil((Math.max(s[1], s[4]) + rad + HALF) / CELL));
      const dx = s[3] - s[0], dz = s[4] - s[1], q = 1 / (dx * dx + dz * dz);
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const x = i * CELL - HALF - s[0], z = j * CELL - HALF - s[1], t = clamp((x * dx + z * dz) * q);
        const d = Math.hypot(x - dx * t, z - dz * t), o = j * GN + i;
        if (d < D[o]) { D[o] = d; R[o] = lerp(s[2], s[5], t); }
      }
    }
    const H = this.H;
    for (let o = 0; o < H.length; o++) if (D[o] < 50 && cityDist((o % GN) * CELL - HALF, ((o / GN) | 0) * CELL - HALF) > 2) H[o] = lerp(R[o] - 0.2, H[o], smooth(13, 48, D[o]));
  }
  makePaths() {
    const m = this.roads[0].a, l = this.roads[1].a, near = (a, x, z) => { let b = 1e9, k = 0; for (let i = 0; i < a.length / 2; i++) { const d = Math.hypot(a[i * 2] - x, a[i * 2 + 1] - z); if (d < b) { b = d; k = i; } } return k; };
    const a = near(m, -60, 900);
    this.paths = {
      loop: new Path(Float32Array.from(m), true),
      forest: new Path(relax([...l, ...m.slice((a + 1) * 2)], false, 14), false),
      ice: new Path(relax(spline(ICE, true), true, 4), true),
      link: new Path(Float32Array.from(this.roads[2].a), false),
      city: new Path(relax(streets(STREETS), true, 9), true),
    };
  }
  // The straightest stretch of the main road gets a tunnel; ramps sit on the open ice
  features() {
    const p = this.paths.loop, L = 34; let best = 1e9, at = 0;
    for (let i = 120; i < p.n - 160; i += 3) { let c = 0; for (let k = 0; k <= L; k++) c += Math.abs(p.curv[i + k]); if (c < best && !this.segs.some((s) => s[6] && [0, L / 2, L].some((k) => Math.hypot(s[0] - p.p[(i + k) * 2], s[1] - p.p[(i + k) * 2 + 1]) < 110))) { best = c; at = i; } }
    this.tunnel = { a: at, b: at + L };
    this.ramps = [[-390, 235, 0.6], [-210, 195, -2.4], [820, -620, 0], [700, 850, 1.2], [-900, -780, -0.8]].map(([x, z, yaw]) => ({ x, z, yaw, y: Math.max(0, this.raw(x, z)), w: 7, L: 15, h: 2.3, type: 14, s: Math.sin(yaw), c: Math.cos(yaw) }));
  }
  // Power line beside the lake road, turbines on the ridge, signs on tight bends. Runs before the trees are planted.
  dressing() {
    const o = {}, l = this.paths.link, near = (x, z) => { const r = this.roadAt(x, z); return r ? r.d : 99; }; this.pylons = [];
    for (let s = 60; s < l.len - 40; s += 82) { l.at(s, o); for (const e of [27, -27]) { const x = o.x + Math.cos(o.yaw) * e, z = o.z - Math.sin(o.yaw) * e, h = this.raw(x, z); if (h > 0.6 && cityDist(x, z) > 25 && near(x, z) > 14) { this.pylons.push({ x, z, y: h - 0.4, yaw: o.yaw }); break; } } }
    this.turbines = [[-1300, -1500], [-1420, -820], [-900, -1580], [1540, 860], [1660, 900], [1100, 1460]].map(([x, z]) => ({ x, z, y: this.raw(x, z) - 1, yaw: 0.7 }));
    this.signs = []; const p = this.paths.loop; for (let i = 0; i < p.n; i += 3) { const c = p.curv[i]; if (Math.abs(c) < 0.0075) continue; const s = c > 0 ? -1 : 1, x = p.p[i * 2] + Math.cos(p.yaw[i]) * 10.4 * s, z = p.p[i * 2 + 1] - Math.sin(p.yaw[i]) * 10.4 * s; if (near(x, z) > 9) this.signs.push({ x, z, y: this.raw(x, z), yaw: p.yaw[i] + Math.PI - s * 0.5 }); }
    this.guard(); this.parked = []; const r = rng(51), q = this.paths.city; for (let i = 0; i <= CITY.nx; i++) for (let j = 0; j < CITY.nz; j++) for (let k = 0; k < 3; k++) { if (r() < 0.45) continue; const x = CITY.gx + i * 86 + (k % 2 ? 6.7 : -6.7), z = CITY.gz + j * 86 + 26 + k * 16; let d = 1e9; for (let n = 0; n < q.n; n++) d = Math.min(d, Math.hypot(q.p[n * 2] - x, q.p[n * 2 + 1] - z)); if (d > 9) this.parked.push({ x, z, yaw: k % 2 ? 0 : Math.PI }); }
  }
  // Guardrails on the outside of the sharper bends of the open roads. Joints every ~4 m; the ends turn away from the traffic.
  guard() {
    this.rails = []; const g = {}; for (const R of this.roads.slice(0, 3)) {
      const p = new Path(Float32Array.from(R.a), R.closed), n = p.n, on = new Int8Array(n), bend = (i) => { let c = 0; for (let k = -2; k <= 2; k++) c += p.curv[p.i(i + k)] / 5; return c; };
      for (let i = 0; i < n; i++) { const c = bend(i); if (Math.abs(c) > 0.0062) for (let k = -5; k <= 5; k++) { const j = R.closed ? p.i(i + k) : i + k; if (j >= 0 && j < n && !on[j]) on[j] = c > 0 ? -1 : 1; } }
      const spot = (i, d) => { const j = p.i(i), s = on[j]; return [p.p[j * 2] + Math.cos(p.yaw[j]) * d * s, p.p[j * 2 + 1] - Math.sin(p.yaw[j]) * d * s]; }, t = this.tunnel;
      for (let i = 0; i < n; i++) if (on[i]) { const [x, z] = spot(i, 7.7), q = this.roadAt(x, z); if (cityDist(x, z) < 16 || !q || q.d < 7.2 || (R === this.roads[0] && i > t.a - 4 && i < t.b + 4) || this.raw(x, z) < 0.6 || this.ramps.some((r) => Math.hypot(r.x - x, r.z - z) < 14)) on[i] = 0; }
      const own = (x, z) => { let d = 1e9; for (let k = 0; k < n; k++) d = Math.min(d, Math.hypot(p.p[k * 2] - x, p.p[k * 2 + 1] - z)); return d; }; // leave gaps where another route turns off
      for (const k in this.paths) { const q = this.paths[k]; for (let i = 0; i < n; i++) if (on[i]) { const [x, z] = spot(i, 8.5); for (let j = 0; j < q.n; j++) if (Math.hypot(q.p[j * 2] - x, q.p[j * 2 + 1] - z) < 11 && own(q.p[j * 2], q.p[j * 2 + 1]) > 2.5) { on[i] = 0; break; } } }
      let i = 0; if (R.closed) while (on[i]) i++; for (const end = i + n; i < end; ) { const s = on[p.i(i)]; if (!s || (!R.closed && i >= n)) { i++; continue; } let e = i; while (e < end && (R.closed || e < n) && on[p.i(e)] === s) e++;
        if (e - i >= 7) { const J = []; for (let k = i; k < e; k++) { const f = Math.min(k - i, e - 1 - k), [x, z] = spot(k, 7.7 + ([1.7, 0.8, 0.25][f] || 0)), q = this.roadAt(x, z); J.push([x, Math.max(this.ground(x, z, g).h, q.h - 0.12), z]); }
          const run = { J, L: [], bent: false }; for (let k = 0; k + 1 < J.length; k++) { const a = J[k], b = J[k + 1], dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz), m = p.i(i + k), w = (p.p[m * 2] - a[0]) * -dz + (p.p[m * 2 + 1] - a[2]) * dx > 0 ? 1 : -1; run.L.push({ type: 10, x: (a[0] + b[0]) / 2, z: (a[2] + b[2]) / 2, y: (a[1] + b[1]) / 2, nx: (-dz / l) * w, nz: (dx / l) * w, h: l / 2 + 0.05, r: l / 2, t: 0.08, out: 0, give: 130e3, max: 0.9, tall: 1, bent: false }); } this.rails.push(run); } i = e; }
    }
  }
  buildCity() {
    const r = rng(33), B = (this.boxes = []), C = CITY, add = (x0, z0, w, d, y, h, seed, solid = true) => B.push({ x0, z0, x1: x0 + w, z1: z0 + d, y, h, seed, solid, type: 8, x: x0 + w / 2, z: z0 + d / 2, hl: d / 2, hw: w / 2, tall: h });
    for (let j = 0; j < C.nz; j++) for (let i = 0; i < C.nx; i++) {
      if (i === 3 && j === 1) continue; const X = C.gx + i * 86 + 12, Z = C.gz + j * 86 + 12, core = 1 - Math.hypot(i - 2.6, j - 1.5) / 3.6, t = r();
      if (t < 0.18 + core * 0.35) { const s = r() * 9; add(X, Z, 62, 62, C.h, 8.5 + r() * 4, s); const w = 26 + r() * 10, h = 30 + core * 48 + r() * 16, ox = X + 8 + r() * 18, oz = Z + 8 + r() * 18; add(ox, oz, w, w, C.h + 8, h, s + 1, false); add(ox + 4, oz + 4, w - 8, w - 8, C.h + 8 + h, 5 + r() * 9, s + 1, false); add(ox + w / 2 - 1.5, oz + w / 2 - 1.5, 3, 3, C.h + 12 + h, 9, 2, false); }
      else { const nx = r() < 0.5 ? 2 : 3, nz = r() < 0.6 ? 2 : 3, gw = 62 / nx, gd = 62 / nz; for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { if (nx * nz > 6 && a === 1 && b === 1) continue; const g = r() < 0.4 ? 0.02 : 2 + r() * 3, h = 8 + r() * 13 + core * 20 * r(), x = X + a * gw + g / 2, z = Z + b * gd + g / 2, s = r() * 9; add(x, z, gw - g, gd - g, C.h, h, s); add(x + 2 + r() * (gw - 11), z + 2 + r() * (gd - 11), 3 + r() * 3, 3 + r() * 3, C.h + h, 1.6 + r() * 2, s, false); if (r() < 0.35 && h > 16) add(x + 3, z + 3, gw - g - 6, gd - g - 6, C.h + h, 4 + r() * 8, s, false); } }
    }
    this.lamps = []; for (let i = 0; i <= C.nx; i++) for (let j = 0; j < C.nz; j++) for (let k = 0; k < 3; k++) { const s = (k + i) % 2 ? 1 : -1; this.lamps.push({ x: C.gx + i * 86 + s * 9.2, z: C.gz + j * 86 + 18 + k * 25, rot: (-s * Math.PI) / 2 }); }
    for (let j = 0; j <= C.nz; j++) for (let i = 0; i < C.nx; i++) for (let k = 0; k < 3; k++) { const s = (k + j) % 2 ? 1 : -1; this.lamps.push({ x: C.gx + i * 86 + 18 + k * 25, z: C.gz + j * 86 + s * 9.2, rot: s > 0 ? Math.PI : 0 }); }
  }
  // (x, z) inside a building, or within `pad` of one
  inBuilding(x, z, pad) { if (cityDist(x, z) > 5) return false; for (const b of this.boxes) if (b.solid && x > b.x0 - pad && x < b.x1 + pad && z > b.z0 - pad && z < b.z1 + pad) return true; return false; }
  // Ground under a wheel: height, surface type and distance to the road centre
  ground(x, z, out) {
    let h = this.raw(x, z), surf = 1; // 0 road, 1 snow, 2 ice
    const r = this.roads2(x, z); let rh = N1.h; if (r && N2.d < 8.4) { const a = (8.4 - N1.d) ** 2, b = (8.4 - N2.d) ** 2; rh = (N1.h * a + N2.h * b) / (a + b + 1e-9); } // where two roads meet, one surface passes smoothly into the other
    if (h < 0) { h = 0; surf = 2; const p = poolD(x, z); if (p > 0) { h = -0.27 * smooth(0, 3, p); if (p > 0.7) surf = 3; } }
    if (r && N1.d < 8.4) { h = lerp(rh, h, smooth(ROAD_HW + 0.2, 8.4, N1.d)); if (N1.d < 6) surf = 0; else if (surf === 2) surf = 1; }
    const cd = cityDist(x, z); if (cd < 4) { h = lerp(CITY.h, h, smooth(0.5, 4, cd)); if (cd < 1) surf = 0; }
    for (const q of this.ramps) { const dx = x - q.x, dz = z - q.z; if (dx * dx + dz * dz > 90) continue; const s = Math.sin(q.yaw), c = Math.cos(q.yaw), f = dx * s + dz * c, l = dx * c - dz * s; if (Math.abs(l) < q.w / 2 && Math.abs(f) < q.L / 2) { h = Math.max(h, q.y + ((f + q.L / 2) / q.L) * q.h); surf = 0; } }
    out.h = h; out.surf = surf; out.rd = r ? N1.d : 99;
    return out;
  }
  slope(x, z) { return Math.hypot(this.raw(x + 3, z) - this.raw(x - 3, z), this.raw(x, z + 3) - this.raw(x, z - 3)) / 6; }
  forestAt(x, z) { return smooth(-0.16, 0.14, N.fbm(x / 330 + 11, z / 330, 4)); }

  // Scatter spruce, birch and rocks, then sort them into 64 m buckets
  scatter() {
    const r = rng(9), cabins = (this.cabins = []), B = SIZE / 64, buckets = (this.buckets = Array.from({ length: B * B }, () => []));
    for (let k = 0; k < 9000 && cabins.length < 16; k++) {
      const l = LAKES[k % 4], a = r() * 6.283, q = l[2] * (0.75 + r() * 0.7), x = l[0] + Math.cos(a) * q, z = l[1] + Math.sin(a) * q;
      const h = this.raw(x, z), rd = this.roadD[Math.round((z + HALF) / 4) * GN + Math.round((x + HALF) / 4)];
      if (h < 1.6 || h > 8 || this.slope(x, z) > 0.2 || rd < 24 || cabins.some((c) => Math.hypot(c.x - x, c.z - z) < 90)) continue;
      cabins.push({ x, z, y: h, rot: Math.atan2(l[0] - x, l[1] - z), s: 0.9 + r() * 0.3 });
    }
    const T = []; const step = 8.6, dens = (this.dens = new Uint8Array(GN * GN));
    for (let z = -HALF + 20; z < HALF - 20; z += step) for (let x = -HALF + 20; x < HALF - 20; x += step) {
      const px = x + (r() - 0.5) * step * 0.95, pz = z + (r() - 0.5) * step * 0.95, u = r(), v = r(), w = r();
      const gi = Math.round((pz + HALF) / 4) * GN + Math.round((px + HALF) / 4), h = this.raw(px, pz);
      if (cityDist(px, pz) < 9 || this.pylons.some((p) => Math.abs(p.x - px) < 7 && Math.abs(p.z - pz) < 7) || this.turbines.some((p) => Math.abs(p.x - px) < 9 && Math.abs(p.z - pz) < 9)) continue;
      if (this.roadD[gi] < 10.5 || h < 0.7 || h > 210) continue;
      const f = this.forestAt(px, pz), sl = this.slope(px, pz);
      let type = -1;
      if (sl < 0.75 && u < 0.03 + f * 0.8 * smooth(210, 120, h)) type = h < 12 && v < 0.3 ? 1 : 0;
      else if (u > 0.985 - sl * 0.02) type = 2;
      if (type < 0 || cabins.some((c) => Math.abs(c.x - px) < 11 && Math.abs(c.z - pz) < 11)) continue;
      const s = type === 2 ? 0.5 + v * v * 2 : 0.72 + w * 0.85;
      const b = clamp(Math.floor((px + HALF) / 64), 0, B - 1) + clamp(Math.floor((pz + HALF) / 64), 0, B - 1) * B;
      buckets[b].push(T.length); T.push({ x: px, z: pz, y: h - (type === 2 ? 0.25 * s : 0.15), s, rot: v * 6.283, type, r: type === 2 ? s * 0.85 : 0.32 * s, q: w });
      if (type < 2) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const o = gi + j * GN + i; dens[o] = Math.min(255, dens[o] + (i || j ? 22 : 60)); }
    }
    for (const c of cabins) { const b = Math.floor((c.x + HALF) / 64) + Math.floor((c.z + HALF) / 64) * B; buckets[b].push(T.length); T.push({ x: c.x, z: c.z, y: c.y, s: 1, rot: 0, type: 9, r: 4.4, q: 0 }); }
    const put = (x, z, s, type, rad) => { buckets[Math.floor((x + HALF) / 64) + Math.floor((z + HALF) / 64) * B].push(T.length); T.push({ x, z, y: CITY.h, s, rot: x, type, r: rad, q: 0.2 }); };
    this.lamps.forEach((l, i) => { put(l.x, l.z, 1, 9, 0.14); T[T.length - 1].lamp = i; });
    for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.283, k = 27 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); put(CITY.park.x + Math.cos(a) * k, CITY.park.z + Math.sin(a) * k, 0.55 + (i % 3) * 0.1, 0, 0.3); }
    for (const x of [-7.7, 7.7]) for (const z of [-2.2, 2.2]) put(CITY.park.x + x, CITY.park.z + z, 1, 9, 0.5);
    const solid = (x, z, y, rad) => { buckets[Math.floor((x + HALF) / 64) + Math.floor((z + HALF) / 64) * B].push(T.length); T.push({ x, z, y, s: 1, rot: 0, type: 9, r: rad, q: 0 }); };
    for (const p of this.pylons) solid(p.x, p.z, p.y, 1.6); for (const p of this.turbines) solid(p.x, p.z, p.y, 2); this.signs.forEach((p, i) => { solid(p.x, p.z, p.y, 0.3); T[T.length - 1].sign = i; }); this.slabs = this.parked.map((p, i) => new Slab(p.x, p.z, CITY.h, p.yaw, 1450, 4.3, 1.8, 1.2, i));
    const line = (e) => { buckets[Math.floor((e.x + HALF) / 64) + Math.floor((e.z + HALF) / 64) * B].push(T.length); T.push(e); }; for (const q of this.rails) { q.L.forEach(line); for (const e of [q.J[0], q.J[q.J.length - 1]]) solid(e[0], e[2], e[1], 0.12); }
    { const t = this.tunnel, a = this.roads[0].a, h = this.roads[0].h; for (let i = t.a; i < t.b; i++) { const X = a[i * 2], Z = a[i * 2 + 1], dx = a[i * 2 + 2] - X, dz = a[i * 2 + 3] - Z, l = Math.hypot(dx, dz), nx = dz / l, nz = -dx / l; for (const s of [-1, 1]) { line({ type: 10, x: X + dx / 2 + nx * 8.65 * s, z: Z + dz / 2 + nz * 8.65 * s, y: h[i], nx: -nx * s, nz: -nz * s, h: l / 2 + 0.25, r: l / 2, t: 0.75, out: 0, tall: 6 }); if (i === t.a || i === t.b - 1) { const k = i === t.a ? 0 : 1; solid(X + dx * k + nx * 8.65 * s, Z + dz * k + nz * 8.65 * s, h[i], 0.75); } } } }
    // jetties reach out from the cabins; fishing huts stand on the ice, clear of the race line, ramps and open water
    this.jetties = []; this.huts = []; const ip = this.paths.ice, free = (x, z) => { if (this.raw(x, z) > -0.5 || poolD(x, z) > -9 || this.ramps.some((q) => Math.hypot(q.x - x, q.z - z) < 30) || Math.hypot(x + 420, z - 300) < 25) return false; for (let i = 0; i < ip.n; i++) if (Math.hypot(ip.p[i * 2] - x, ip.p[i * 2 + 1] - z) < 18) return false; return true; };
    for (const c of cabins) { const s = Math.sin(c.rot), k = Math.cos(c.rot); let d = 6; while (d < 110 && this.raw(c.x + s * d, c.z + k * d) > 0) d += 1; if (d > 105) continue; if (this.jetties.length < 10 && free(c.x + s * (d + 12), c.z + k * (d + 12))) { const x = c.x + s * (d - 2), z = c.z + k * (d - 2); this.jetties.push({ x, z, yaw: c.rot }); for (let i = 1; i < 14; i += 1.6) solid(x + s * i, z + k * i, 0, 0.95); } for (const e of [36, 58]) { const a = c.rot + (e > 40 ? 0.35 : -0.4), x = c.x + Math.sin(a) * (d + e), z = c.z + Math.cos(a) * (d + e); if (free(x, z)) { this.huts.push({ x, z, yaw: a + 2.6 }); solid(x, z, 0, 1.5); } } }
    this.trees = T; this.BN = B; this.rev = 0; this.solid = this.boxes.filter((b) => b.solid);
  }
  // Everything a car could touch within R metres, written into `out`; returns how many
  near(x, z, R, out) {
    let n = 0; if (cityDist(x, z) < R) { for (const b of this.solid) if (Math.abs(x - b.x) < b.hw + R && Math.abs(z - b.z) < b.hl + R) out[n++] = b; }
    for (const s of this.slabs) if (Math.abs(x - s.x) < R + 3 && Math.abs(z - s.z) < R + 3) out[n++] = s; for (const q of this.ramps) if (Math.abs(x - q.x) < R + 9 && Math.abs(z - q.z) < R + 9) out[n++] = q;
    if (this.extra) for (const t of this.extra) if (Math.abs(x - t.x) < R && Math.abs(z - t.z) < R) out[n++] = t;
    const B = this.BN, m = R + 5, i0 = Math.max(0, Math.floor((x + HALF - m) / 64)), i1 = Math.min(B - 1, Math.floor((x + HALF + m) / 64)), j0 = Math.max(0, Math.floor((z + HALF - m) / 64)), j1 = Math.min(B - 1, Math.floor((z + HALF + m) / 64));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) for (const k of this.buckets[j * B + i]) { const t = this.trees[k], q = R + t.r, dx = x - t.x, dz = z - t.z; if (dx * dx + dz * dz < q * q) out[n++] = t; }
    return n;
  }
  // Round things against the world: only debris still uses this
  hit(x, z, rad, cb) {
    if (cityDist(x, z) < 3) for (const b of this.boxes) { if (!b.solid || x < b.x0 - rad || x > b.x1 + rad || z < b.z0 - rad || z > b.z1 + rad) continue;
      let dx = x - clamp(x, b.x0, b.x1), dz = z - clamp(z, b.z0, b.z1), d = Math.hypot(dx, dz);
      if (d < 1e-4) { const e = [x - b.x0, b.x1 - x, z - b.z0, b.z1 - z], k = e.indexOf(Math.min(...e)); dx = [-1, 1, 0, 0][k]; dz = [0, 0, -1, 1][k]; cb({ type: 8, y: CITY.h, s: 1 }, dx, dz, 1, 1 + rad + e[k]); } else if (d < rad) cb({ type: 8, y: CITY.h, s: 1 }, dx, dz, d, rad); }
    const t = this.tunnel, q = this.roadAt(x, z);
    if (q && q.road === 0 && q.k >= t.a && q.k < t.b && q.d > 7.9 - rad && q.d < 9.4 + rad) { const nx = (x - q.x) / q.d, nz = (z - q.z) / q.d; if (q.d < 8.6) cb({ type: 8, y: q.h, s: 1 }, -nx, -nz, 1, 1 + q.d - 7.9 + rad); else cb({ type: 8, y: q.h, s: 1 }, nx, nz, 1, 1 + 9.4 + rad - q.d); }
    if (this.extra) for (const t of this.extra) { const dx = x - t.x, dz = z - t.z, q = rad + t.r, d = dx * dx + dz * dz; if (d < q * q && t.b.on) cb(t, dx, dz, Math.sqrt(d) || 0.01, q); }
    const B = this.BN;
    for (let j = Math.floor((z + HALF - 6) / 64); j <= Math.floor((z + HALF + 6) / 64); j++) for (let i = Math.floor((x + HALF - 6) / 64); i <= Math.floor((x + HALF + 6) / 64); i++) {
      if (i < 0 || j < 0 || i >= B || j >= B) continue;
      for (const k of this.buckets[j * B + i]) { const t = this.trees[k]; if (t.type > 9 || t.b && !t.b.on) continue; const dx = x - t.x, dz = z - t.z, q = rad + t.r, d = dx * dx + dz * dz; if (d < q * q) cb(t, dx, dz, Math.sqrt(d) || 0.01, q); }
    }
  }
}
