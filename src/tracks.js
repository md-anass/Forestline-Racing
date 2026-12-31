// The five race locations. Each is a small world of its own with one closed road that climbs, dips, jumps and crosses over
// itself. Nothing here draws anything (that is trackview.js), so the tests can drive the roads without a browser.
// Because the road can pass above itself, "the ground" depends on height: every car asks through a view of the world that
// knows which level it is on.
import * as THREE from 'three';
import { Path } from './world.js';
import { Noise, clamp, lerp, rng, smooth } from './noise.js';

export const TH = 1024, TC = 8, TN = (TH * 2) / TC + 1; // half size of a location, terrain cell, grid points per side
export const RW = 8.2, WALL = 7.75; // half width of the tarmac, distance of the barrier face from the middle
const step = (a, b, x) => smooth(a, b, x), rim = (x, z, a = 0.78) => smooth(a, 1.02, Math.max(Math.abs(x), Math.abs(z)) / TH);

// pts: x, z, height of the road. jumps: where along the lap (0..1) to look for a straight for a jump. cut: how far from the road the land returns to its own shape
export const TRACKS = {
  canyon: { name: 'Red Mesa Canyon', text: 'Sandstone cliffs, a river gorge and two big jumps. Two laps.', time: 'noon', laps: 2, alat: 8.2, seed: 11, water: 2, cut: [12, 25], loose: 'Sand', wave: [4.2, 10], jumps: [0.28, 0.85],
    pts: [[0, 0, 19], [250, -190, 22], [520, -170, 32], [660, 60, 42], [530, 300, 46], [260, 250, 40], [0, 0, 31], [-260, -250, 26], [-530, -290, 32], [-690, -60, 40], [-560, 200, 34], [-270, 200, 24]],
    height(N, x, z) { const m = N.fbm(x / 330 + 3, z / 330, 4), g = Math.abs(z - 40 - 130 * Math.sin(x / 230)) + 40 * N.n(x / 90, z / 90), top = 22 + 9 * N.fbm(x / 160, z / 160 + 4, 4) + step(0.03, 0.075, m) * 30 + step(0.14, 0.18, m) * 34 + step(0.25, 0.29, m) * 30 + rim(x, z) * (95 + 90 * step(-0.1, 0.1, N.n(x / 210, z / 210 + 9))); return lerp(-6, top, step(22, 62, g)); } },
  coast: { name: 'Azure Cliffs', text: 'A viaduct over the sea, white villages and a high road back. Two laps.', time: 'dawn', laps: 2, alat: 8.2, seed: 23, water: 0, cut: [12, 34], loose: 'Grass', wave: [4.5, 11], jumps: [0.14, 0.62],
    pts: [[-760, 40, 14], [-520, 70, 12], [-250, 60, 15], [40, 170, 20], [320, 130, 19], [600, 50, 18], [760, -130, 26], [660, -330, 40], [420, -330, 48], [200, -460, 56], [-60, -470, 58], [-260, -300, 52], [-380, -80, 42], [-430, 150, 32], [-560, 330, 24], [-780, 330, 18], [-900, 170, 15]],
    height(N, x, z) { const e = z - 95 + 70 * Math.sin(x / 170 + 1) + 60 * N.fbm(x / 120, z / 120, 4), land = -e; return land < 0 ? Math.max(-26, land * 0.5 - 2) : 2 + step(0, 34, land) * 13 + land * 0.07 + 46 * step(100, 700, land) * (0.6 + N.fbm(x / 240, z / 240, 5)) + rim(x, z, 0.72) * step(60, 400, land) * 150 * (0.5 + N.ridged(x / 330, z / 330, 5)); } },
  metro: { name: 'Skyline Expressway', text: 'Night race on a stacked expressway between the towers. Two laps.', time: 'night', laps: 2, alat: 8.2, seed: 37, water: null, cut: [12, 22], loose: 'Verge', wave: [3.6, 13], jumps: [0.2, 0.55], flat: true,
    pts: [[-600, -420, 12], [-300, -440, 12], [0, -430, 11], [300, -440, 10], [510, -360, 9], [560, -130, 8], [620, 120, 10], [780, 170, 13], [880, 20, 16], [780, -130, 18], [560, -140, 19], [300, -60, 18], [60, 90, 17], [-160, 60, 20], [-230, -180, 24], [-220, -430, 26], [-310, -650, 23], [-560, -720, 18], [-790, -600, 14], [-780, -450, 12]],
    height() { return 0; } },
  jungle: { name: 'Emerald Rainforest', text: 'Wet green hills, old temples and a river road. Two laps.', time: 'dawn', laps: 2, alat: 7.9, seed: 53, water: 8, cut: [11, 30], loose: 'Grass', wave: [4.2, 10], jumps: [0.25, 0.8],
    pts: [[-500, 420, 22], [-200, 470, 20], [120, 420, 18], [400, 480, 20], [650, 380, 26], [690, 130, 34], [480, 0, 40], [220, 60, 42], [70, 240, 39], [30, 440, 33], [-60, 640, 29], [-300, 730, 26], [-570, 680, 24], [-690, 530, 23]],
    height(N, x, z) { const r = Math.abs(z - 250 - 150 * Math.sin(x / 260 + 0.6)) + 26 * N.n(x / 70, z / 70), h = 22 + 30 * N.fbm(x / 230, z / 230, 5) + 46 * step(0.02, 0.5, N.n(x / 380 + 2, z / 380)) + rim(x, z, 0.7) * 170 * (0.35 + N.ridged(x / 300, z / 300, 5)); return lerp(1, h, step(16, 74, r)); } },
  volcano: { name: 'Ember Volcano', text: 'Black rock and running lava round a live crater. Two laps.', time: 'dusk', laps: 2, alat: 8, seed: 71, water: 6, cut: [12, 26], loose: 'Ash', wave: [4.6, 13], jumps: [0.12, 0.45],
    pts: [[-290, -590, 32], [0, -600, 38], [330, -520, 46], [580, -300, 52], [640, 0, 50], [540, 290, 44], [280, 450, 36], [-20, 480, 30], [-300, 430, 24], [-480, 260, 20], [-490, 30, 18], [-590, -140, 20], [-770, -140, 24], [-850, 30, 28], [-740, 180, 31], [-480, 140, 34], [-330, -40, 36], [-345, -260, 34], [-400, -460, 32]],
    height(N, x, z) { const d = Math.hypot(x - 140, z + 40), a = Math.atan2(z + 40, x - 140), cone = 250 * Math.pow(clamp(1 - d / 430), 1.35), bowl = 90 * step(75, 20, d), chan = Math.abs(Math.sin(a * 1.5 + 0.5 + 0.35 * N.n(d / 110, 3))) * d + 14 * N.n(x / 60, z / 60); // three lava channels run down from the crater
      const base = 26 + 20 * N.fbm(x / 210, z / 210, 5) + 12 * N.ridged(x / 130, z / 130, 4) + cone - bowl + rim(x, z, 0.74) * 170 * N.ridged(x / 280, z / 280, 5); return d > 330 ? lerp(-2, base, Math.max(step(14, 40, chan), step(860, 640, d) * 0)) : lerp(base - 7, base, step(7, 20, chan)); } },
};

// Heights and plan of the road, one point every 4 m
function layout(T) {
  const c = new THREE.CatmullRomCurve3(T.pts.map((p) => new THREE.Vector3(p[0], p[2], p[1])), true, 'centripetal'); c.arcLengthDivisions = 3000; const n = Math.round(c.getLength() / 4), s = c.getSpacedPoints(n); let xz = new Float32Array(n * 2), h = new Float32Array(n); for (let i = 0; i < n; i++) { xz[i * 2] = s[i].x; xz[i * 2 + 1] = s[i].z; h[i] = s[i].y; }
  const at = (i) => ((i % n) + n) % n; for (let k = 0; k < 90; k++) { const q = xz.slice(); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) q[i * 2 + j] = xz[i * 2 + j] * 0.5 + (xz[at(i - 1) * 2 + j] + xz[at(i + 1) * 2 + j]) * 0.25; xz = q; }
  for (let k = 0; k < 5; k++) { const q = new Float32Array(n); for (let i = 0; i < n; i++) { let t = 0; for (let j = -8; j <= 8; j++) t += h[at(i + j)]; q[i] = t / 17; } h = q; }
  // straightest stretch of `L` points: around `mid` for jumps, anywhere clear of them for the start
  const p0 = new Path(xz, true), bend = (a, L) => { let b = 0; for (let k = 0; k < L; k++) b += Math.abs(p0.curv[at(a + k)]) + 40 * p0.curv[at(a + k)] ** 2; return b; }, lips = [];
  for (const f of T.jumps) { let best = 1e9, i0 = 0; for (let i = Math.round((f - 0.13) * n); i < (f + 0.13) * n; i++) { if (lips.some((l) => Math.abs(at(i - l + n / 2) - n / 2) < 90)) continue; const b = bend(i - 9, 48); if (b < best) { best = b; i0 = at(i); } } lips.push(i0); }
  // a car in the air cannot steer: pull the run-up and the landing straight, then round off where the bends begin again
  const relax = (a, b, k) => { while (k-- > 0) for (const j of [0, 1]) { let was = xz[at(a - 1) * 2 + j]; for (let i = a; i <= b; i++) { const o = at(i) * 2 + j, v = xz[o]; xz[o] = v * 0.4 + (was + xz[at(i + 1) * 2 + j]) * 0.3; was = v; } } };
  for (const l of lips) relax(l - 13, l + 38, 3000); for (let k = 0; k < 50; k++) { const q = xz.slice(); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) q[i * 2 + j] = xz[i * 2 + j] * 0.5 + (xz[at(i - 1) * 2 + j] + xz[at(i + 1) * 2 + j]) * 0.25; xz = q; } for (const l of lips) relax(l - 9, l + 33, 600); p0.p = xz; for (let i = 0; i < n; i++) { const a = at(i - 3), b = at(i + 3), c = Math.atan2(xz[b * 2] - xz[i * 2], xz[b * 2 + 1] - xz[i * 2 + 1]) - Math.atan2(xz[i * 2] - xz[a * 2], xz[i * 2 + 1] - xz[a * 2 + 1]); p0.curv[i] = Math.atan2(Math.sin(c), Math.cos(c)) / 12; }
  let best = 1e9, s0 = 0; for (let i = 0; i < n; i++) { if (lips.some((l) => { const d = at(i - l + n / 2) - n / 2; return d > -100 && d < 70; })) continue; const b = bend(i, 62); if (b < best) { best = b; s0 = i; } }
  // hills and dips on top of the long climbs, calm at the start and round the jumps
  const away = (i, q, a, b) => { const d = at(i - q + n / 2) - n / 2; return d < 0 ? step(a, a + 45, -d) : step(b, b + 45, d); }; for (let i = 0; i < n; i++) { let f = away(i, s0, 4, 66); for (const l of lips) f = Math.min(f, away(i, l, 14, 62)); h[i] += T.wave[0] * f * Math.sin((i / n) * 6.2832 * T.wave[1]); }
  const X = new Float32Array(n * 2), Y = new Float32Array(n); for (let i = 0; i < n; i++) { X[i * 2] = xz[at(i + s0) * 2]; X[i * 2 + 1] = xz[at(i + s0) * 2 + 1]; Y[i] = h[at(i + s0)]; }
  return { X, Y, n, lips: lips.map((l) => at(l - s0)).sort((a, b) => a - b) };
}
const RISE = 1.9, RUN = 8, DROP = 3; // a jump: 32 m of ramp up to 1.9 m, then the road falls away 3 m and climbs back over 240 m

export class TrackWorld {
  constructor(k) {
    const T = (this.T = TRACKS[k]), L = layout(T), n = (this.n = L.n), N = new Noise(T.seed); this.track = k; this.boxes = []; this.ramps = []; this.rev = 0; this.a = L.X; this.base = L.Y; this.y0 = L.Y[0]; this.ref = null;
    const at = (i) => ((i % n) + n) % n, h = (this.h = L.Y.slice()), p = new Path(L.X, true); this.jumps = L.lips.map((i) => ({ i, s: i * p.step }));
    for (const { i } of this.jumps) { for (let k = 0; k <= RUN; k++) h[at(i - k)] += RISE * ((RUN - k) / RUN) ** 2; for (let k = 1; k < 60; k++) h[at(i + k)] -= DROP * smooth(0, 7, k + 1.5) * smooth(60, 26, k); }
    // drivers plan with the road as it is without the ramps: they are meant to take those flat out
    const grade = new Float32Array(n), kv = new Float32Array(n), d = p.step * 2; for (let i = 0; i < n; i++) { const a = L.Y[at(i - 2)], b = L.Y[at(i + 2)]; grade[i] = (b - a) / (2 * d); kv[i] = (a + b - 2 * L.Y[i]) / (d * d); } p.shape = { grade, kv };
    for (const l of [4.4, 6]) p['room' + l] = { lo: new Float32Array(n).fill(-l), hi: new Float32Array(n).fill(l) };
    this.path = p; this.paths = { track: p }; this.segs(); this.land(T, N); this.walls();
  }
  height(s) { const f = s / this.path.step, i = Math.floor(f), n = this.n, a = ((i % n) + n) % n; return lerp(this.h[a], this.h[(a + 1) % n], f - i); }
  // the same world for one driver: `ref` tells how high the road is where that driver is
  view(y0) { const v = Object.create(this); v.ref = null; v.y0 = y0; return v; }
  segs() {
    this.cells = new Map(); const { a, n } = this; for (let i = 0; i < n; i++) { const j = (i + 1) % n, x0 = Math.min(a[i * 2], a[j * 2]) - 11, x1 = Math.max(a[i * 2], a[j * 2]) + 11, z0 = Math.min(a[i * 2 + 1], a[j * 2 + 1]) - 11, z1 = Math.max(a[i * 2 + 1], a[j * 2 + 1]) + 11; for (let x = Math.floor(x0 / 24); x <= Math.floor(x1 / 24); x++) for (let z = Math.floor(z0 / 24); z <= Math.floor(z1 / 24); z++) { const k = x * 4096 + z; let c = this.cells.get(k); if (!c) this.cells.set(k, (c = [])); c.push(i); } }
  }
  land(T, N) {
    const H = (this.H = new Float32Array(TN * TN)), { a, h, n } = this, D = (this.D = new Float32Array(TN * TN).fill(999)), R = new Float32Array(TN * TN), cap = new Float32Array(TN * TN).fill(1e9), air = (this.air = new Uint8Array(n));
    for (let j = 0; j < TN; j++) for (let i = 0; i < TN; i++) H[j * TN + i] = T.height(N, i * TC - TH, j * TC - TH); this.wild = (x, z) => T.height(N, x, z);
    for (let i = 0; i < n; i++) air[i] = T.flat || T.height(N, a[i * 2], a[i * 2 + 1]) < h[i] - 6 ? 1 : 0; // well above the land: a bridge
    for (let pass = 0; pass < 2; pass++) for (let i = 0, on = 0; i < n * 2; i++) { const k = i % n; if (air[k] === pass) on++; else { if (on && on < 6) for (let q = 1; q <= on; q++) air[(k - q + n) % n] = 1 - pass; on = 0; } } // no stubs
    const rad = Math.max(T.cut[1], 26) + 4; for (let k = 0; k < n; k++) {
      const q = (k + 1) % n, x0 = a[k * 2], z0 = a[k * 2 + 1], dx = a[q * 2] - x0, dz = a[q * 2 + 1] - z0, w = 1 / (dx * dx + dz * dz), i0 = Math.max(0, Math.floor((Math.min(x0, x0 + dx) - rad + TH) / TC)), i1 = Math.min(TN - 1, Math.ceil((Math.max(x0, x0 + dx) + rad + TH) / TC)), j0 = Math.max(0, Math.floor((Math.min(z0, z0 + dz) - rad + TH) / TC)), j1 = Math.min(TN - 1, Math.ceil((Math.max(z0, z0 + dz) + rad + TH) / TC));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = i * TC - TH - x0, z = j * TC - TH - z0, t = clamp((x * dx + z * dz) * w), d = Math.hypot(x - dx * t, z - dz * t), o = j * TN + i, y = lerp(h[k], h[q], t); if (d > rad) continue; if (!air[k] && d < D[o]) { D[o] = d; R[o] = y; } cap[o] = Math.min(cap[o], y - (air[k] ? 5 : 0.4) + Math.max(0, d - 14) * 1.1); }
    }
    for (let o = 0; o < H.length; o++) { if (D[o] < 900) H[o] = lerp(R[o] - 0.4, H[o], smooth(T.cut[0], T.cut[1], D[o])); if (H[o] > cap[o]) H[o] = cap[o]; }
  }
  raw(x, z) {
    const fx = clamp((x + TH) / TC, 0, TN - 1.001), fz = clamp((z + TH) / TC, 0, TN - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, H = this.H, o = j * TN + i;
    return u + v < 1 ? H[o] + (H[o + 1] - H[o]) * u + (H[o + TN] - H[o]) * v : H[o + TN + 1] + (H[o + TN] - H[o + TN + 1]) * (1 - u) + (H[o + 1] - H[o + TN + 1]) * (1 - v);
  }
  // distance from (x, z) to the middle of the nearest road on any level; 99 when there is none within ~11 m
  clear(x, z) { const L = this.cells.get(Math.floor(x / 24) * 4096 + Math.floor(z / 24)); let b = 99; if (L) for (const i of L) { const j = (i + 1) % this.n, a = this.a, dx = a[j * 2] - a[i * 2], dz = a[j * 2 + 1] - a[i * 2 + 1], t = clamp(((x - a[i * 2]) * dx + (z - a[i * 2 + 1]) * dz) / (dx * dx + dz * dz)); b = Math.min(b, Math.hypot(x - a[i * 2] - dx * t, z - a[i * 2 + 1] - dz * t)); } return b; }
  ground(x, z, out) {
    const y = this.ref ? this.ref() : this.y0, L = this.cells.get(Math.floor(x / 24) * 4096 + Math.floor(z / 24)); let bs = 1e9, bd = 99, bh = 0; if (L) { const a = this.a, H = this.h, n = this.n;
      for (let k = 0; k < L.length; k++) { const i = L[k], j = i + 1 < n ? i + 1 : 0, dx = a[j * 2] - a[i * 2], dz = a[j * 2 + 1] - a[i * 2 + 1], ex = x - a[i * 2], ez = z - a[i * 2 + 1]; let t = (ex * dx + ez * dz) / (dx * dx + dz * dz); t = t < 0 ? 0 : t > 1 ? 1 : t; const gx = ex - dx * t, gz = ez - dz * t, d = Math.sqrt(gx * gx + gz * gz); if (d > 11) continue; const h = H[i] + (H[j] - H[i]) * t, off = Math.abs(h - y) - 4.5, s = d + (off > 0 ? off * 20 : 0); if (s < bs) { bs = s; bd = d; bh = h; } } }
    if (bd < RW) { out.h = bh; out.surf = 0; out.rd = bd; return out; }
    const h = this.raw(x, z), w = this.T.water; out.h = bd < 11 && h > bh - 3 ? lerp(bh, h, smooth(RW, 11, bd)) : w !== null && h < w ? w - 0.6 : h; out.surf = 4; out.rd = bd; return out;
  }
  // Barriers on both sides, all the way round
  walls() {
    const { a, h, n } = this, W = (this.bars = []), p = this.path; this.wc = new Map(); for (let i = 0; i < n; i++) { const j = (i + 1) % n, jump = this.jumps.some((q) => { const d = (i - q.i + n) % n; return d < 34 || d > n - 3; }); for (const s of [-1, 1]) {
      const P = (k) => [a[k * 2] + Math.cos(p.yaw[k]) * (WALL + 0.2) * s, a[k * 2 + 1] - Math.sin(p.yaw[k]) * (WALL + 0.2) * s], A = P(i), B = P(j), dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), x = (A[0] + B[0]) / 2, z = (A[1] + B[1]) / 2, k = Math.sign((a[i * 2] - x) * dz - (a[i * 2 + 1] - z) * dx) || 1; // the normal points at the road
      const b = { type: 10, x, z, y: Math.min(h[i], h[j]), nx: (dz / l) * k, nz: (-dx / l) * k, h: l / 2 + 0.25, r: l / 2, t: 0.2, out: 0, tall: jump ? 12 : 3 }; W.push(b); const key = Math.floor(x / 24) * 4096 + Math.floor(z / 24); let c = this.wc.get(key); if (!c) this.wc.set(key, (c = [])); c.push(b); } }
  }
  near(x, z, R, out) { const y = this.ref ? this.ref() : this.y0, m = R + 3; let n = 0; for (let i = Math.floor((x - m) / 24); i <= Math.floor((x + m) / 24); i++) for (let j = Math.floor((z - m) / 24); j <= Math.floor((z + m) / 24); j++) { const c = this.wc.get(i * 4096 + j); if (c) for (const b of c) if (Math.abs(b.y - y) < 5 && Math.hypot(b.x - x, b.z - z) < R + b.r) out[n++] = b; } if (this.extra) for (const t of this.extra) if (Math.abs(t.x - x) < R + 1 && Math.abs(t.z - z) < R + 1 && Math.abs(t.y - y) < 5) out[n++] = t; return n; }
  inBuilding() { return false; }
  hit() {}
}
// Places for scenery: `want(x, z, h, slope, d, r)` returns a scale, or 0 for nothing. d: metres to the nearest road, 99 if far
export function scatter(w, seed, gap, reach, want) {
  const r = rng(seed), L = [], p = w.path, near = new Uint8Array(TN * TN); if (reach) for (let i = 0; i < p.n; i += 4) { const X = Math.round((p.p[i * 2] + TH) / TC), Z = Math.round((p.p[i * 2 + 1] + TH) / TC), q = Math.ceil(reach / TC); for (let b = -q; b <= q; b++) for (let c = -q; c <= q; c++) if (b * b + c * c <= q * q && X + c >= 0 && X + c < TN && Z + b >= 0 && Z + b < TN) near[(Z + b) * TN + X + c] = 1; }
  for (let z = -TH + 12; z < TH - 12; z += gap) for (let x = -TH + 12; x < TH - 12; x += gap) { const px = x + (r() - 0.5) * gap * 0.95, pz = z + (r() - 0.5) * gap * 0.95, k = r(), rot = r() * 6.283; if (reach && !near[Math.round((pz + TH) / TC) * TN + Math.round((px + TH) / TC)]) continue; const d = w.clear(px, pz); if (d < 10.6) continue; const h = w.raw(px, pz), sl = Math.hypot(w.raw(px + 4, pz) - w.raw(px - 4, pz), w.raw(px, pz + 4) - w.raw(px, pz - 4)) / 8, s = want(px, pz, h, sl, d, k); if (s) L.push([px, h, pz, s, rot, k]); }
  return L;
}
