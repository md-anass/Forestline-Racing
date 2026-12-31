// Vicehaven, Downtown district: where everything stands, as plain numbers. Nothing here draws anything (that is view.js),
// so the tests can drive and walk through the city without a browser. Units are metres, +z is south on the map, +x is east.
// The world answers the same questions as the other worlds of the game (ground, near, inBuilding, hit), so the cars need nothing new.
import { clamp, lerp, rng } from '../noise.js';

export const KERB = 0.14, PAVE = 4.2, RAMP = 0.3, SEA = -1.2, SAND = 341, DEEP = 432, CELL = 24;
// Avenues run north to south, streets west to east. hw: half width between the kerbs, lanes: middle of each lane from the centre line, med: half width of the planted middle
const small = { hw: 7, lanes: [2.2], med: 0, park: 5.8 }, wide = { hw: 11.5, lanes: [3.5, 7.05], med: 1.5, park: 10.2 };
export const AV = [{ p: -300, name: 'Cannery Avenue', ...small }, { p: -185, name: 'Alma Avenue', ...small }, { p: -70, name: 'Paloma Avenue', ...small }, { p: 60, name: 'Meridian Boulevard', ...wide }, { p: 190, name: 'Solana Avenue', ...small }, { p: 320, name: 'Shoreline Drive', ...wide }];
export const ST = [{ p: -270, name: 'North Basin Street', ...small }, { p: -160, name: 'Orchid Street', ...small }, { p: -45, name: 'Grand Coral Way', ...wide }, { p: 70, name: 'Lantern Street', ...small }, { p: 180, name: 'Tidewater Street', ...small }, { p: 290, name: 'South Quay', ...small }];
export const NX = AV.length, NZ = ST.length, W0 = AV[0].p - AV[0].hw, E0 = AV[NX - 1].p + AV[NX - 1].hw, N0 = ST[0].p - ST[0].hw, S0 = ST[NZ - 1].p + ST[NZ - 1].hw, STRIP = 34; // outer edges of the street grid, depth of the rows of houses around it

// Named places. x, z: where the marker is; yaw: which way a car or a person faces there
export const PLACES = {
  garage: { name: "Eddie's Garage", x: -214, z: 119, yaw: Math.PI / 2, icon: 'G' },
  bench: { name: 'Workbench', x: -221.3, z: 125, yaw: -Math.PI / 2 },
  forecourt: { name: "Eddie's Garage", x: -198, z: 119, yaw: Math.PI / 2 },
  cafe: { name: 'Café Solano', x: 306.6, z: 7, yaw: Math.PI / 2, icon: 'D' },
  club: { name: 'Neon Tide', x: 74.4, z: 236, yaw: -Math.PI / 2, icon: 'S' },
  paint: { name: 'QuickCoat Body Shop', x: -201, z: -104, yaw: Math.PI / 2, icon: 'P' },
  dealer: { name: 'Coral Motors', x: 74.4, z: -215, yaw: -Math.PI / 2, icon: 'C' },
  police: { name: 'Vicehaven Police', x: -128, z: -261, yaw: Math.PI, icon: '!' },
  clinic: { name: 'Tidewater Clinic', x: -5, z: 189, yaw: Math.PI, icon: '+' },
  sprint: { name: 'Neon Sprint', x: 323.5, z: -120, yaw: Math.PI, icon: 'N' },
};
// ---- blocks and the buildings on them. style: 0 plain town house, 1 pastel deco hotel, 2 glass tower, 3 low shop, 4 special (drawn by view.js on its own)
const BLOCK = [ // rows: west to east; columns: north to south
  ['shops', 'paint', 'shops', 'garage', 'shops'], ['police', 'town', 'tower', 'town', 'town'], ['town', 'tower', 'tower', 'park', 'clinic'], ['dealer', 'tower', 'tower', 'town', 'club'], ['deco', 'deco', 'cafe', 'deco', 'deco'],
];
export const GARAGE = { x0: -225, x1: -205, z0: 111, z1: 135, h: 5.4, doors: [[115.6, 122.4], [125.6, 132.4]], wall: 0.4 };

function city() {
  const r = rng(1984), blocks = [], B = [], lots = [], add = (x0, z0, x1, z1, h, style, o = {}) => { const b = { x0, z0, x1, z1, x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, hw: (x1 - x0) / 2, hl: (z1 - z0) / 2, y: 0, h: h + KERB, tall: h, type: 8, solid: true, style, k: r(), q: r(), ...o }; B.push(b); return b; };
  // a row of houses side by side. axis x: they stand next to each other from west to east
  const row = (x0, z0, x1, z1, axis, h0, h1, style, min, max, gap = 0) => { const a0 = axis === 'x' ? x0 : z0, a1 = axis === 'x' ? x1 : z1; let a = a0; while (a < a1 - 1) { let w = min + r() * (max - min); if (a1 - a - w < min) w = a1 - a; w = Math.min(w, a1 - a); const h = h0 + r() * (h1 - h0), s = typeof style === 'function' ? style(r()) : style; if (axis === 'x') add(a, z0, a + w, z1, h, s); else add(x0, a, x1, a + w, h, s); a += w + (gap && r() < gap ? 4.6 : 0.02); } };
  const mix = (a, b, k) => (q) => (q < k ? a : b);
  for (let i = 0; i < NX - 1; i++) for (let j = 0; j < NZ - 1; j++) {
    const b = { i, j, x0: AV[i].p + AV[i].hw, x1: AV[i + 1].p - AV[i + 1].hw, z0: ST[j].p + ST[j].hw, z1: ST[j + 1].p - ST[j + 1].hw, use: BLOCK[i][j] }; blocks.push(b); const x0 = b.x0 + PAVE, x1 = b.x1 - PAVE, z0 = b.z0 + PAVE, z1 = b.z1 - PAVE, D = 22, u = b.use;
    if (u === 'park') continue;
    if (u === 'tower') { // two or three towers on each side, a low court between them
      for (const s of [0, 1]) { const za = s ? z1 - 30 : z0, n = 2 + (r() < 0.4 ? 1 : 0), W = (x1 - x0 - (n - 1) * 7) / n; for (let k = 0; k < n; k++) { const xa = x0 + k * (W + 7), h = 34 + r() * r() * 92 + (i === 2 && j === 2 ? 26 : 0); add(xa, za, xa + W, za + 30, h, h > 44 ? 2 : 0); } } continue;
    }
    if (u === 'deco' || u === 'cafe') { // hotels look out over the beach, small houses behind them
      const xe = x1 - 24; let a = z0; while (a < z1 - 8) { let w = 15 + r() * 6; if (z1 - a - w < 14) w = z1 - a; if (u === 'cafe' && !b.cafe && a < 12 && a + w > 2) { b.cafe = add(xe, a, x1, a + w, 7.2, 4, { id: 'cafe' }); } else add(xe, a, x1, a + w, 11 + Math.floor(r() * 5) * 3.3, 1, { deco: 1 }); a += w + 0.02; }
      row(x0, z0, xe - 16, z0 + D, 'x', 7.5, 15, mix(1, 3, 0.6), 13, 20, 0.3); row(x0, z1 - D, xe - 16, z1, 'x', 7.5, 15, mix(1, 3, 0.6), 13, 20, 0.3); row(x0, z0 + D + 5, x0 + 18, z1 - D - 5, 'z', 7.5, 12, 1, 12, 18); continue;
    }
    // everything else: rows along the two streets, houses on the avenues between them, a yard in the middle
    const low = u === 'shops' || u === 'garage' || u === 'paint', h0 = low ? 5 : 9, h1 = low ? 13 : 24, st = low ? mix(3, 0, 0.6) : mix(0, 1, 0.55);
    const special = { garage: [PLACES.garage.z - 14, PLACES.garage.z + 22, 1], paint: [-120, -88, 1], dealer: [-234, -196, -1], club: [218, 254, -1] }[u];
    if (u === 'police') add(x0 + 26, z0, x1 - 26, z0 + 24, 13.5, 4, { id: 'police' }); else if (u === 'clinic') add(x0 + 34, z0, x1 - 34, z0 + 24, 12, 4, { id: 'clinic' }); else row(x0, z0, x1, z0 + D, 'x', h0, h1, st, 13, 24, 0.22);
    if (u === 'police' || u === 'clinic') { const g = u === 'police' ? 26 : 34; row(x0, z0, x0 + g - 5, z0 + D, 'x', h0, h1, st, 13, 24); row(x1 - g + 5, z0, x1, z0 + D, 'x', h0, h1, st, 13, 24); }
    row(x0, z1 - D, x1, z1, 'x', h0, h1, st, 13, 24, 0.22);
    for (const s of [-1, 1]) { const xa = s < 0 ? x0 : x1 - 20, zA = z0 + D + 5, zB = z1 - D - 5; if (special && special[2] === s) { if (special[0] - 1 - zA > 9) row(xa, zA, xa + 20, special[0] - 1, 'z', h0, h1, st, 9, 20); if (zB - special[1] - 1 > 9) row(xa, special[1] + 1, xa + 20, zB, 'z', h0, h1, st, 9, 20); } else row(xa, zA, xa + 20, zB, 'z', h0, h1, st, 12, 22); }
    if (u === 'club') add(x0 + 1.5, 221, x0 + 29, 251, 11, 4, { id: 'club' });
    if (u === 'dealer') add(x0 + 9, -232, x0 + 32, -198, 6.6, 4, { id: 'dealer' });
    if (u === 'paint') add(x1 - 32, -118, x1 - 12, -90, 6, 4, { id: 'paint' });
  }
  // the garage: walls with two open doors, so it can be driven into
  { const g = GARAGE, w = g.wall, e = (x0, z0, x1, z1) => add(x0, z0, x1, z1, g.h, 5, { id: 'wall' }); e(g.x0, g.z0, g.x0 + w, g.z1); e(g.x0, g.z0, g.x1, g.z0 + w); e(g.x0, g.z1 - w, g.x1, g.z1); let a = g.z0; for (const [d0, d1] of g.doors) { e(g.x1 - w, a, g.x1, d0); a = d1; } e(g.x1 - w, a, g.x1, g.z1); add(g.x0 + 0.4, 122.6, g.x0 + 1.3, 127.4, 0.95, 5, { id: 'bench' }); }
  // rows all round the grid close the view; the sea does it in the east
  const o = STRIP - PAVE, S = mix(0, 3, 0.7); row(W0 - PAVE - o, N0 - STRIP, W0 - PAVE, S0 + STRIP, 'z', 8, 30, S, 16, 30); row(W0 - PAVE + 0.1, N0 - PAVE - o, SAND - 6, N0 - PAVE, 'x', 9, 34, S, 16, 30); row(W0 - PAVE + 0.1, S0 + PAVE, SAND - 6, S0 + PAVE + o, 'x', 9, 34, S, 16, 30);
  for (const z of [N0 - PAVE - 2, S0 + PAVE]) add(SAND - 6, z, DEEP + 6, z + 2, 2.6, 5, { id: 'wall' }); add(DEEP + 4, N0 - PAVE, DEEP + 6, S0 + PAVE + 2, 1, 6, { id: 'buoys' });
  return { blocks, B, lots };
}

// ---- streets as a net: junction (i, j), headings 0 east, 1 south, 2 west, 3 north
export const DX = [1, 0, -1, 0], DZ = [0, 1, 0, -1];
const road = (i, j, d) => (d & 1 ? AV[i] : ST[j]), cross = (i, j, d) => (d & 1 ? ST[j] : AV[i]);
export const node = (i, j) => [AV[i].p, ST[j].p], inside = (i, j) => i >= 0 && j >= 0 && i < NX && j < NZ;
export const arms = (i, j) => [0, 1, 2, 3].filter((d) => inside(i + DX[d], j + DZ[d]));
export const STOP = 5.6; // stop line, metres before the crossing street begins
export class Net {
  constructor() { this.L = new Map(); this.T = new Map(); this.lanes = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) for (const d of arms(i, j)) road(i, j, d).lanes.forEach((_, k) => this.lanes.push(this.lane(i, j, d, k))); }
  // one lane from junction (i, j) to the next one in heading d; k counts from the middle of the road outwards
  lane(i, j, d, k) {
    const id = `${i},${j},${d},${k}`; let l = this.L.get(id); if (l) return l; const o = road(i, j, d).lanes[k], fx = DX[d], fz = DZ[d], [ax, az] = node(i, j), i2 = i + fx, j2 = j + fz, [bx, bz] = node(i2, j2), s0 = cross(i, j, d).hw + 1, s1 = cross(i2, j2, d).hw + STOP, X = ax + fx * s0 - fz * o, Z = az + fz * s0 + fx * o, len = Math.abs(bx - ax) + Math.abs(bz - az) - s0 - s1;
    l = { id, lane: true, i, j, d, k, i2, j2, x: X, z: Z, fx, fz, len, yaw: Math.atan2(fx, fz), at(s, q) { q.x = X + fx * s; q.z = Z + fz * s; q.yaw = this.yaw; return q; } }; this.L.set(id, l); return l;
  }
  // where a lane may go at its end
  exits(l) { const last = road(l.i, l.j, l.d).lanes.length - 1, A = arms(l.i2, l.j2).filter((d) => d !== ((l.d + 2) & 3)), B = A.filter((d) => { const turn = (d - l.d + 4) & 3; /* 1 right, 3 left */ return turn === 0 || last === 0 || (turn === 1 ? l.k === last : l.k === 0); }); return B.length ? B : A; }
  // the bow through a junction from lane l into heading d
  turn(l, d) {
    const id = `${l.id}>${d}`; let t = this.T.get(id); if (t) return t; const n = road(l.i2, l.j2, d).lanes.length, way = (d - l.d + 4) & 3, to = this.lane(l.i2, l.j2, d, way === 1 ? n - 1 : way === 3 ? 0 : Math.min(l.k, n - 1)), a = l.at(l.len, {}), b = to.at(0, {}), D = Math.hypot(b.x - a.x, b.z - a.z), P = [], N = 16;
    const c = way ? { x: l.d & 1 ? a.x : b.x, z: l.d & 1 ? b.z : a.z } : null; /* the corner where both lines meet */ for (let q = 0; q <= N; q++) { const u = q / N, v = 1 - u; if (way) { const k = 0.7; const p1 = [lerp(a.x, c.x, k), lerp(a.z, c.z, k)], p2 = [lerp(b.x, c.x, k), lerp(b.z, c.z, k)]; P.push([v * v * v * a.x + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * b.x, v * v * v * a.z + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * b.z]); } else { const e = u * u * (3 - 2 * u); P.push(l.d & 1 ? [lerp(a.x, b.x, e), lerp(a.z, b.z, u)] : [lerp(a.x, b.x, u), lerp(a.z, b.z, e)]); } }
    const S = [0]; for (let q = 1; q <= N; q++) S.push(S[q - 1] + Math.hypot(P[q][0] - P[q - 1][0], P[q][1] - P[q - 1][1]));
    t = { id, lane: false, way, from: l, to, i: l.i2, j: l.j2, len: S[N], D, at(s, q) { let k = 1; while (k < N && S[k] < s) k++; const f = clamp((s - S[k - 1]) / (S[k] - S[k - 1])), A = P[k - 1], C = P[k]; q.x = lerp(A[0], C[0], f); q.z = lerp(A[1], C[1], f); const y0 = k > 1 ? Math.atan2(C[0] - P[k - 2][0], C[1] - P[k - 2][1]) : l.yaw, y1 = k < N ? Math.atan2(P[k + 1][0] - A[0], P[k + 1][1] - A[1]) : to.yaw; q.yaw = y0 + Math.atan2(Math.sin(y1 - y0), Math.cos(y1 - y0)) * f; return q; } }; this.T.set(id, t); return t;
  }
  // nearest point on the middle of a street
  locate(x, z) {
    let b = 1e9, r = null; for (let i = 0; i < NX; i++) { const cz = clamp(z, ST[0].p, ST[NZ - 1].p), d = Math.hypot(x - AV[i].p, z - cz); if (d < b) { b = d; let j = 0; while (j < NZ - 2 && cz > ST[j + 1].p) j++; r = { x: AV[i].p, z: cz, a: [i, j], b: [i, j + 1], dist: d, av: true, road: AV[i] }; } }
    for (let j = 0; j < NZ; j++) { const cx = clamp(x, AV[0].p, AV[NX - 1].p), d = Math.hypot(x - cx, z - ST[j].p); if (d < b) { b = d; let i = 0; while (i < NX - 2 && cx > AV[i + 1].p) i++; r = { x: cx, z: ST[j].p, a: [i, j], b: [i + 1, j], dist: d, av: false, road: ST[j] }; } } return r;
  }
  // the shortest way along the streets, as a list of points from start to goal
  route(x0, z0, x1, z1) {
    const A = this.locate(x0, z0), B = this.locate(x1, z1), same = A.a.join() === B.a.join() && A.b.join() === B.b.join(), ends = [[A.x, A.z]]; if (same) return [...ends, [B.x, B.z]];
    const id = (n) => n[0] * NZ + n[1], D = new Float64Array(NX * NZ).fill(1e9), P = new Int16Array(NX * NZ).fill(-1), done = new Uint8Array(NX * NZ), far = (p, n) => Math.abs(p.x - AV[n[0]].p) + Math.abs(p.z - ST[n[1]].p); for (const n of [A.a, A.b]) D[id(n)] = far(A, n);
    for (;;) { let k = -1; for (let q = 0; q < D.length; q++) if (!done[q] && D[q] < 1e9 && (k < 0 || D[q] < D[k])) k = q; if (k < 0) break; done[k] = 1; const i = Math.floor(k / NZ), j = k % NZ; for (const d of arms(i, j)) { const n = [i + DX[d], j + DZ[d]], c = D[k] + Math.abs(AV[n[0]].p - AV[i].p) + Math.abs(ST[n[1]].p - ST[j].p); if (c < D[id(n)]) { D[id(n)] = c; P[id(n)] = k; } } }
    const e = D[id(B.a)] + far(B, B.a) < D[id(B.b)] + far(B, B.b) ? B.a : B.b, L = []; for (let k = id(e); k >= 0; k = P[k]) L.push([AV[Math.floor(k / NZ)].p, ST[k % NZ].p]); return [...ends, ...L.reverse(), [B.x, B.z]];
  }
}
export const lengthOf = (L) => { let s = 0; for (let i = 1; i < L.length; i++) s += Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); return s; };
// Traffic lights: 2 green, 1 yellow, 0 red for whoever drives along the avenue (axis 1) or the street (axis 0)
export const CYCLE = 26;
export function light(i, j, axis, t) { if (arms(i, j).length < 3) return 2; const q = (((t + i * 5 + j * 8 + (axis ? 0 : CYCLE / 2)) % CYCLE) + CYCLE) % CYCLE; return q < 9.5 ? 2 : q < 12 ? 1 : 0; }

// ---- the world
export class ViceWorld {
  constructor() {
    const c = city(); this.track = 'vice'; this.vice = true; this.T = { name: 'Vicehaven', time: 'dusk', loose: 'Sand', flat: true, water: SEA, seed: 1984 }; this.blocks = c.blocks; this.boxes = c.B; this.rev = 0; this.extra = []; this.slabs = []; this.net = new Net(); this.places = PLACES;
    this.path = { n: 0, step: 1, len: 1, curv: [], yaw: [], p: [], at() {} }; this.jumps = []; this.paths = {}; this.grid = new Map(); this.posts = []; this.things = [];
    for (const b of this.boxes) this.put(b, b.x0, b.z0, b.x1, b.z1); this.street(); this.parked();
  }
  put(o, x0, z0, x1, z1) { for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) { const k = i * 4096 + j; let c = this.grid.get(k); if (!c) this.grid.set(k, (c = [])); c.push(o); } }
  post(kind, x, z, r, h, o = {}) { const t = { type: 9, kind, x, z, y: this.ground(x, z, {}).h, r, h, s: 1, rot: 0, ...o }; this.posts.push(t); this.put(t, x - r, z - r, x + r, z + r); return t; }
  view() { return Object.create(this); }
  // what lines the streets: lamps, palms, lights, bins, benches
  street() {
    this.lamps = []; this.palms = []; this.lights = []; const free = (x, z, r = 1.6) => !this.inBuilding(x, z, r) && !(x > -206 && x < -190 && z > 110 && z < 137) && !(x > -204 && x < -190 && z > -122 && z < -86), R = rng(77);
    const line = (rd, av, lo, hi, a, b) => { // one stretch of street between two junctions
      const len = hi - lo, n = Math.max(1, Math.round(len / 28)), at = (s, e) => (av ? [rd.p + e, lo + s] : [lo + s, rd.p + e]);
      for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const [x, z] = at((k + 0.5) * (len / n) + s * 5, s * (rd.hw + 0.55)); if (free(x, z, 0.4)) this.lamps.push(this.post('lamp', x, z, 0.16, 8.4, { rot: av ? (s > 0 ? Math.PI : 0) : s > 0 ? Math.PI / 2 : -Math.PI / 2 })); }
      if (rd.med) for (let s = 12; s < len - 11; s += 15) { const [x, z] = at(s, 0); this.palms.push(this.post('palm', x, z, 0.24, 8, { rot: R() * 6.3, s: 0.95 + R() * 0.35 })); }
      const shore = rd === AV[NX - 1]; for (let s = 9; s < len - 8; s += shore ? 11 : 23) for (const e of [-1, 1]) { if (!shore && R() < 0.35) continue; const [x, z] = at(s + e * 2 + 4, e * (rd.hw + 1.5)); if (free(x, z, 1.5)) this.palms.push(this.post('palm', x, z, 0.24, 8, { rot: R() * 6.3, s: 0.8 + R() * 0.4 })); }
      for (let s = 14; s < len - 12; s += 31) for (const e of [-1, 1]) { const [x, z] = at(s + e * 7, e * (rd.hw + 0.8)), q = R(); if (free(x, z, 1.2)) this.things.push(this.post(q < 0.34 ? 'bin' : q < 0.62 ? 'bench' : q < 0.8 ? 'hydrant' : 'sign', x, z, q < 0.34 ? 0.3 : q < 0.62 ? 0.5 : 0.16, 1, { rot: av ? (e > 0 ? -Math.PI / 2 : Math.PI / 2) : e > 0 ? Math.PI : 0 })); }
    };
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ - 1; j++) line(AV[i], true, ST[j].p + ST[j].hw, ST[j + 1].p - ST[j + 1].hw); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX - 1; i++) line(ST[j], false, AV[i].p + AV[i].hw, AV[i + 1].p - AV[i + 1].hw);
    // one signal for each way into a junction, on the right-hand kerb before the crossing
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const A = arms(i, j); if (A.length < 3) continue; for (const d of A) { const h = (d + 2) & 3, r = road(i, j, h), c = cross(i, j, h), [nx, nz] = node(i, j), back = c.hw + 0.9, off = r.hw + 0.7, x = nx - DX[h] * back - DZ[h] * off, z = nz - DZ[h] * back + DX[h] * off; this.lights.push(this.post('signal', x, z, 0.14, 5.6, { i, j, h, axis: h & 1, rot: Math.atan2(DX[h], DZ[h]), reach: r.hw * 0.62 })); } }
    // palm grove in the park, palms on the sand, parasols
    const P = this.blocks.find((b) => b.use === 'park'); this.park = P; for (let k = 0; k < 34; k++) { const x = lerp(P.x0 + 8, P.x1 - 8, R()), z = lerp(P.z0 + 8, P.z1 - 8, R()); if (Math.hypot(x - (P.x0 + P.x1) / 2, z - (P.z0 + P.z1) / 2) < 15 || this.palms.some((p) => Math.hypot(p.x - x, p.z - z) < 5)) continue; this.palms.push(this.post('palm', x, z, 0.24, 8, { rot: R() * 6.3, s: 0.8 + R() * 0.6 })); }
    const fx = (P.x0 + P.x1) / 2, fz = (P.z0 + P.z1) / 2; this.fountain = this.post('fountain', fx, fz, 5.2, 0.8, { tall: 0.8 });
    for (let k = 0; k < 40; k++) { const x = SAND + 6 + R() * 46, z = lerp(N0, S0, R()); if (this.palms.every((p) => Math.hypot(p.x - x, p.z - z) > 6)) this.palms.push(this.post('palm', x, z, 0.24, 8, { rot: R() * 6.3, s: 0.8 + R() * 0.5 })); }
    this.shades = []; for (let k = 0; k < 46; k++) { const x = SAND + 18 + R() * 40, z = lerp(N0 + 10, S0 - 10, R()); if (this.shades.every((p) => Math.hypot(p.x - x, p.z - z) > 6.5) && this.palms.every((p) => Math.hypot(p.x - x, p.z - z) > 3)) this.shades.push(this.post('shade', x, z, 0.06, 2.3, { rot: R() * 6.3, q: R() })); }
  }
  // cars that stand at the kerb: places only, traffic.js puts the cars there
  parked() {
    const R = rng(5150); this.bays = []; const far = (x, z) => [PLACES.garage, PLACES.paint, PLACES.cafe, PLACES.club, PLACES.dealer, PLACES.police].every((p) => Math.hypot(p.x - x, p.z - z) > 17);
    for (const l of this.net.lanes) { const r = road(l.i, l.j, l.d); if (l.k !== r.lanes.length - 1) continue; const o = r.park - r.lanes[l.k]; for (let s = 13; s < l.len - 7; s += 7.4) { if (R() < 0.52) continue; const x = l.x + l.fx * s - l.fz * o, z = l.z + l.fz * s + l.fx * o; if (far(x, z)) this.bays.push({ x, z, yaw: l.yaw + (R() - 0.5) * 0.03, q: R(), c: R() }); } }
  }
  // metres from the nearest kerb: below 0 on the street
  kerb(x, z) { let d = 1e9; if (z > N0 - 0.01 && z < S0 + 0.01) for (let i = 0; i < NX; i++) d = Math.min(d, Math.abs(x - AV[i].p) - AV[i].hw); if (x > W0 - 0.01 && x < E0 + 0.01) for (let j = 0; j < NZ; j++) d = Math.min(d, Math.abs(z - ST[j].p) - ST[j].hw); return d; }
  median(x, z) { // how far inside the planted middle of a wide street, negative outside
    let b = -1e9; for (let i = 0; i < NX; i++) if (AV[i].med && z > ST[0].p && z < ST[NZ - 1].p) { let e = AV[i].med - Math.abs(x - AV[i].p); if (e > -1) { for (let j = 0; j < NZ; j++) e = Math.min(e, Math.abs(z - ST[j].p) - ST[j].hw - 7); b = Math.max(b, e); } }
    for (let j = 0; j < NZ; j++) if (ST[j].med && x > AV[0].p && x < AV[NX - 1].p) { let e = ST[j].med - Math.abs(z - ST[j].p); if (e > -1) { for (let i = 0; i < NX; i++) e = Math.min(e, Math.abs(x - AV[i].p) - AV[i].hw - 7); b = Math.max(b, e); } } return b;
  }
  raw(x, z) {
    if (x > SAND) { const s = x - SAND; return s < 66 ? KERB - s * 0.0185 + Math.sin(x * 0.35 + z * 0.11) * 0.05 * clamp(s / 8) : KERB - 1.221 - (s - 66) * 0.075; }
    const d = this.kerb(x, z); if (d > 0) return KERB * clamp(d / RAMP); const m = this.median(x, z); return m > 0 ? KERB * clamp(m / RAMP) : 0;
  }
  ground(x, z, out) { const h = this.raw(x, z); if (x > SAND) { out.h = Math.max(h, SEA - 0.6); out.surf = h < SEA - 0.05 ? 3 : 4; } else { out.h = h; out.surf = 0; } out.rd = 0; return out; }
  clear() { return 0; }
  near(x, z, R, out) {
    let n = 0; const m = ++stamp; for (let i = Math.floor((x - R) / CELL); i <= Math.floor((x + R) / CELL); i++) for (let j = Math.floor((z - R) / CELL); j <= Math.floor((z + R) / CELL); j++) { const c = this.grid.get(i * 4096 + j); if (c) for (const t of c) { if (t.m === m) continue; t.m = m; if (t.type === 8 ? x > t.x0 - R && x < t.x1 + R && z > t.z0 - R && z < t.z1 + R : Math.abs(t.x - x) < R + t.r && Math.abs(t.z - z) < R + t.r) out[n++] = t; } }
    if (this.extra) for (const t of this.extra) if (Math.abs(t.x - x) < R + 1 && Math.abs(t.z - z) < R + 1) out[n++] = t; return n;
  }
  inBuilding(x, z, pad = 0) { const n = this.near(x, z, pad + 0.01, tmpL); for (let i = 0; i < n; i++) { const t = tmpL[i]; if (t.type === 8 && t.tall > 1.6 && x > t.x0 - pad && x < t.x1 + pad && z > t.z0 - pad && z < t.z1 + pad) return true; } return false; }
  hit(x, z, r, f) { const n = this.near(x, z, r + 0.5, tmpL); for (let i = 0; i < n; i++) { const t = tmpL[i]; if (t.type !== 8) continue; let dx = x - clamp(x, t.x0, t.x1), dz = z - clamp(z, t.z0, t.z1), d = Math.hypot(dx, dz); if (d >= r) continue; if (d < 1e-4) { const a = Math.min(x - t.x0, t.x1 - x), b = Math.min(z - t.z0, t.z1 - z); if (a < b) dx = x < t.x ? -0.001 : 0.001; else dz = z < t.z ? -0.001 : 0.001; d = 0.001; } f(t, dx, dz, d, r); } }
}
let stamp = 0; const tmpL = [];
