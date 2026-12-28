// The shape of every car: a skin lofted from side profile, plan and cross-section, with sculpted ends, recessed intakes,
// wheel arches, lamps, cabin and trim. All sizes come from the car's own record, so shape and collision box stay in step.
// +Z is forward, +X is the car's left, units are metres.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { clamp, lerp, smooth } from './noise.js';
import { LAMP_ROWS, lampUV, PLAIN } from './carart.js';

const curve = (pts) => (z) => { // smooth interpolation through [z, value], z descending
  let i = 0; while (i < pts.length - 2 && z < pts[i + 1][0]) i++;
  const a = pts[i], b = pts[i + 1], p = pts[Math.max(0, i - 1)], q = pts[Math.min(pts.length - 1, i + 2)], h = b[0] - a[0], t = clamp((z - a[0]) / h);
  const m0 = ((b[1] - p[1]) / (b[0] - p[0])) * h, m1 = ((q[1] - a[1]) / (q[0] - a[0])) * h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * b[1] + (t3 - t2) * m1;
};
// slope(i, j): optional second function that returns the point and its neighbours, so normals do not depend on how evenly the rows are spaced
function grid(rows, cols, at, matOf, slope) {
  const P = [], UV = [], G = {};
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const p = at(i, j); P.push(p[0], p[1], p[2]); UV.push(p[3] ?? PLAIN[0], p[4] ?? PLAIN[1]); }
  for (let i = 0; i < rows - 1; i++) for (let j = 0; j < cols - 1; j++) { const a = i * cols + j, m = matOf ? matOf(i, j) : 'paint'; if (m) (G[m] || (G[m] = [])).push(a, a + 1, a + cols, a + 1, a + cols + 1, a + cols); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(Object.values(G).flat()); g.computeVertexNormals();
  if (slope) { const N = g.attributes.normal; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const n = slope(i, j), k = i * cols + j; if (!n) continue; const s = n[0] * N.getX(k) + n[1] * N.getY(k) + n[2] * N.getZ(k) < 0 ? -1 : 1, l = s / (Math.hypot(...n) || 1); N.setXYZ(k, n[0] * l, n[1] * l, n[2] * l); } }
  const out = {}; for (const m in G) { const c = g.clone(); c.setIndex(G[m]); out[m] = c.toNonIndexed(); } return out;
}
const bell = (x, m, w) => Math.exp(-Math.pow((x - m) / w, 2)), sg = Math.sign, MESH = [3, 0]; // MESH as texture coordinates: draw a honeycomb there

// How the ends are modelled, from the bottom (0) to the leading edge (1): how far each height stands out, in metres
const NOSE = {
  low: [[0, 0], [0.1, 0.035], [0.3, 0.02], [0.52, 0.0], [0.62, 0.02], [0.8, 0.012], [1, 0]],
  shark: [[0, 0], [0.1, 0.03], [0.35, 0.0], [0.6, 0.03], [0.82, 0.035], [1, 0]],
  blunt: [[0, 0], [0.08, 0.035], [0.24, 0.03], [0.36, 0.008], [0.6, 0.012], [0.85, 0.02], [1, 0]],
};
const TAIL = [[0, 0], [0.12, 0.02], [0.4, 0.045], [0.52, 0.04], [0.58, 0.0], [0.9, -0.008], [0.96, 0.02], [1, 0]];
const flip2 = (pts) => { const c = curve(pts.slice().reverse()); return (v) => c(v); };

// lv 2 is the player's model, 1 the opponents', 0 the far one. Same shapes and lamps, fewer segments.
export function buildCar(c, lv) {
  const hi = lv > 1, parts = { paint: [], accent: [], glass: [], trim: [], head: [], tail: [], chrome: [] }, hw = c.W / 2, hl = c.L / 2, wz = [c.wb / 2 + c.off, -c.wb / 2 + c.off], ar = c.R + 0.045;
  let tag = ''; const add = (k, g) => { g = g.index ? g.toNonIndexed() : g; g.userData.tag = tag; parts[k].push(g); };
  const plainUV = (g, uv = PLAIN) => { const n = g.attributes.position.count, a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 2] = uv[0]; a[i * 2 + 1] = uv[1]; } g.setAttribute('uv', new THREE.BufferAttribute(a, 2)); return g; };
  // ---- the skin as functions of z: centre height, shoulder height, crease height, half width
  const sed = !!c.sedan, RL = sed ? 0.42 : 0.5, RW = sed ? 0.17 : 0.2, RR = 0.3, RQ = 0.1, BF = sed ? 0.11 : 0.17, BR = 0.07;
  const soft = (f, w) => (z) => (f(z - 2 * w) + 2 * f(z - w) + 3 * f(z) + 2 * f(z + w) + f(z + 2 * w)) / 9, deck0 = soft(curve(c.deck), 0.075), rnd = (z) => { const f = z > 0, r = f ? 0.2 : 0.09, t = clamp((Math.abs(z) - (hl - r)) / r); return (f ? 0.09 : 0.035) * (1 - Math.sqrt(Math.max(0, 1 - t * t))); }, deck = (z) => deck0(z) - rnd(z);
  const near = (z) => Math.max(...wz.map((w) => Math.exp(-Math.pow((z - w) / 0.5, 4)))), nearF = (z) => Math.exp(-Math.pow((z - wz[0]) / 0.55, 2)), nearR = (z) => Math.exp(-Math.pow((z - wz[1]) / 0.62, 2));
  const corner = (z) => { const f = z > 0, L = f ? RL : RR, t = clamp((Math.abs(z) - (hl - L)) / L); return (f ? RW : RQ) * (1 - Math.sqrt(Math.max(0, 1 - t * t * 0.985))); };
  const width = (z) => hw * (1 - (1 - near(z)) * (sed ? 0.028 : 0.04) - corner(z) - (z < 0 ? 0.02 * smooth(-hl + 0.7, -hl, z) : 0));
  const warp = (z, a) => { const f = z > 0, s = f ? smooth(hl - 0.6, hl, z) : smooth(-hl + 0.5, -hl, z); return z - (f ? BF : -BR) * a * a * s; }; // the middle of each end stands forward of its corners
  const low = (z) => c.low + 0.025 * smooth(hl - 0.4, hl, z) + (sed ? 0.1 : 0.15) * smooth(-hl + 0.6, -hl, z);
  const bottom = (z) => { let y = low(z); for (const w of wz) { const d = Math.abs(z - w); if (d < ar) y = Math.max(y, c.R + Math.sqrt(ar * ar - d * d)); } return y; };
  const drop = sed ? 0.075 : 0.05, crest = c.crest * 1.35, shoulder = (z) => deck(z) - drop + crest * (nearF(z) + 1.15 * nearR(z)) - 0.02 * (1 - near(z));
  const line = (z) => { const t = clamp((z + hl) / c.L), y = lerp(c.crease ? c.crease[1] : sed ? 0.8 : 0.7, c.crease ? c.crease[0] : sed ? 0.7 : 0.56, t); return Math.min(y, shoulder(z) - 0.09); };
  // half width at a height: sill, hollow lower door, sharp waist crease, upper side leaning in to the shoulder
  const scz = wz[1] + ar + 0.36, scoopAt = (z, y) => { if (!c.scoop) return 0; const m = line(scz) - 0.09, u = (z - scz) / 0.36, v = (y - m - u * 0.05) / 0.17; return clamp((1 - u * u - v * v) * 1.6) * (0.3 + 0.7 * smooth(1, -0.8, u)); };
  const lip = (z, y) => { let k = 0; for (const w of wz) { const r = Math.hypot(z - w, y - c.R) - ar; if (r > -0.02 && r < 0.12 && y > c.R - 0.12) k = Math.max(k, smooth(0.062, 0.05, r)); } return k * (c.rally ? 0.026 : 0.012); };
  const prof = (z, y) => {
    const y0 = low(z), yc = line(z), ys = shoulder(z), mid = 1 - near(z);
    if (y <= yc) { const t = clamp((y - y0) / (yc - y0)); const sill = 0.075 * (1 - smooth(0, 0.07, t)) + 0.03 * (1 - smooth(0.07, 0.2, t)) * mid, s = clamp((t - 0.13) / 0.87); return 1 - sill - (0.075 * mid + 0.008) * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.85)), 1.2) - 0.008 * (1 - s); }
    const t = clamp((y - yc) / (ys - yc)); return 1 - 0.016 * smooth(0, 0.1, t) - (sed ? 0.03 : 0.04) * t * t;
  };
  const XS = (z, y) => width(z) * prof(z, y) + lip(z, y) - 0.11 * scoopAt(z, y);
  // top of the body across the car; a runs from 0 (centre) to about .93 (shoulder)
  const [c0, c1, c2, c3] = c.cabin, bon = (z) => smooth(hl - 0.08, hl - 0.6, z) * smooth(c0 - 0.15, c0 + 0.25, z), AS = 0.945;
  const top0 = (z, a) => { const E = shoulder(z) + 0.034, f = smooth(0.42, 0.9, a), h = lerp(deck(z), E, f), B = bon(z); return h + B * (c.dome ? 0.028 * smooth(0.36, 0.26, a) : 0.0) + B * (0.013 * bell(a, 0.5, 0.035) - 0.014 * bell(a, 0.66, 0.1)) - (c.hoodcut ? 0.03 * B * smooth(0.3, 0.2, a) * smooth(hl - 0.5, hl - 1.0, z) : 0); };
  const HT = (z, a) => { a = Math.abs(a); if (a <= 0.885) return top0(z, a); const t = clamp((a - 0.885) / (AS - 0.885)); return lerp(top0(z, 0.885), shoulder(z), 1 - Math.sqrt(Math.max(0, 1 - t * t))); };
  const edge = (z) => prof(z, shoulder(z)) / AS; // keeps the shoulder and the side skin joined
  const TX = (z, a) => a * width(z) * edge(z);
  // rows of one half section, bottom to centre: [part, fraction]
  const side3 = [[0, 0.03, 0.08, 0.16, 0.28, 0.42, 0.56, 0.7, 0.82, 0.92, 0.975, 1], [0.035, 0.09, 0.25, 0.5, 0.75, 0.92, 1]], tops3 = [0.935, 0.92, 0.9, 0.88, 0.85, 0.8, 0.74, 0.68, 0.62, 0.56, 0.525, 0.5, 0.475, 0.44, 0.38, 0.33, 0.28, 0.22, 0.14, 0.07, 0];
  const thin = (a, n) => (lv === 2 ? a : a.filter((_, i) => i % n === 0 || i === a.length - 1)), sLow = lv ? thin(side3[0], 2) : [0, 0.16, 0.56, 1], sUp = lv ? thin(side3[1], 2) : [0.5, 1], tops = lv ? thin(tops3, 2) : [0.88, 0.5, 0];
  const half = [...sLow.map((f) => [0, f]), ...sUp.map((f) => [1, f]), ...tops.map((a) => [2, a])];
  const point = (z, [k, f]) => { // k: 0 below the crease, 1 above it, 2 on top
    if (k === 2) return [TX(z, f), HT(z, f), f];
    const yb = bottom(z), yc = Math.max(line(z), yb + 0.02), ys = Math.max(shoulder(z), yb + 0.04), y = k ? lerp(yc, ys, f) : lerp(yb, yc, f); return [XS(z, y), y, 0.96]; };
  const sec = [...half.map((h) => [h, 1]), ...half.slice(0, -1).reverse().map((h) => [h, -1])], nj = sec.length;
  const NZ = [34, 84, 140][lv], NA = [10, 22, 40][lv], zs = []; for (let i = 0; i <= NZ; i++) zs.push(lerp(hl, -hl, i / NZ)); for (const w of wz) { for (let i = 0; i <= NA; i++) zs.push(w + ar * Math.cos((i / NA) * Math.PI) * 1.0001); if (lv) for (const s of [-1, 1]) for (const d of [0.03, 0.052, 0.064, 0.09]) zs.push(w + s * (ar + d)); }
  for (let i = 1; i < 5 + lv * 3; i++) { const t = i / (5 + lv * 3); zs.push(hl - 0.3 * t * t, -hl + 0.2 * t * t); } zs.sort((a, b) => b - a);
  const split = (y) => c2 + 0.1 + 0.5 * Math.pow(Math.abs((y - 0.62) / 0.5), 2.2); // two-tone boundary behind the doors
  const skin = (z, j) => { const [h, s] = sec[j], p = point(z, h); return [s * p[0], p[1], warp(z, h[0] === 2 ? h[1] : 0.96)]; }, clearOf = (z) => wz.every((w) => Math.abs(Math.abs(z - w) - ar) > 0.02 && Math.abs(z - w) > ar) || c.R + ar < 0;
  const body = grid(zs.length, nj, (i, j) => skin(zs[i], j), (i, j) => {
    const z = (zs[i] + zs[i + 1]) / 2, [h] = sec[Math.min(j, nj - 1)], p = point(z, h), g = sec[j + 1][0], onTop = h[0] === 2 && g[0] === 2;
    if (!onTop && p[1] < low(z) + 0.035 && z < wz[0] - ar && z > wz[1] + ar) return 'trim';
    if (c.cline && z < split(p[1])) return 'accent'; const a = onTop ? (h[1] + g[1]) / 2 : 1; if (c.stripe && a < 0.24 && a > 0.07) return 'accent'; if (c.roofdark && onTop && a < 0.42 && bon(z) > 0.6 && c.hoodcut) return 'trim'; return 'paint';
  }, (i, j) => { const z = zs[i], top = sec[j][0][0] === 2; if (Math.abs(z) > hl - 0.012 || (!top && !clearOf(z))) return null; const d = 0.01, a = skin(z + d, j), b = skin(z - d, j), p = skin(z, Math.max(0, j - 1)), q = skin(z, Math.min(nj - 1, j + 1)), u = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], v = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; }); for (const k in body) add(k, body[k]);
  // ---- where things sit on the skin
  const yq = (z, q) => lerp(low(z), shoulder(z), q), side = (s, z, y, o = 0.008) => [s * (XS(z, clamp(y, low(z), shoulder(z))) + o), y, warp(z, 0.96)], top = (z, sx, o = 0.008) => [TX(z, sx) + sg(sx) * o * 0.5 * smooth(0.6, 0.9, Math.abs(sx)), HT(z, sx) + o, warp(z, sx)];
  // ---- both ends: a sculpted face joined to the skin all round, with real depth in the intakes
  const NP = flip2(NOSE[c.nose || (sed ? 'blunt' : 'low')]), TP = flip2(TAIL), holes = { 1: [], '-1': [] };
  const deep = (e, u, v) => { let d = 0; for (const h of holes[e]) { if (v <= h.v[0] || v >= h.v[1]) continue; const [a, b] = h.u((v - h.v[0]) / (h.v[1] - h.v[0])); if (u <= a || u >= b) continue; const m = Math.min((u - a) * 0.75, (b - u) * 0.75, (v - h.v[0]) * 0.45, (h.v[1] - v) * 0.45); d = Math.max(d, h.d * smooth(0, 0.02, m)); } return d; };
  const end = (e, u, v, o = 0.01, flat = false) => { const z = hl * e, a = Math.min(1, Math.abs(u)), vv = clamp(v), yb = low(z), ys = shoulder(z), yT = lerp(HT(z, a * AS), ys, smooth(0.94, 1, a)), y = lerp(yb, yT, v), k = 1 - Math.pow(a, 4); return [u * XS(z, lerp(yb, ys, vv)), y, warp(z, 0) - e * (e > 0 ? BF : BR) * a * a * 0.92 + e * ((e > 0 ? NP(vv) : TP(vv)) * k + o - (flat ? 0 : deep(e, u, vv)))]; };
  const strip = (k, n, m, f, uv) => add(k, grid(n + 1, m + 1, (i, j) => { const p = f(i / n, j / m); if (uv) { const q = uv(i / n, j / m); p[3] = q[0]; p[4] = q[1]; } return p; }, null).paint);
  const tube = (k, pts, r, closed = false, n = pts.length * (hi ? 3 : 2)) => add(k, plainUV(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), n, r, hi ? 8 : 5, closed)));
  const box = (k, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => { const g = hi && Math.min(w, h, d) > 0.012 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(w, h, d) * 0.3) : new THREE.BoxGeometry(w, h, d); g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))).translate(x, y, z); add(k, plainUV(g)); };
  const ball = (k, a, b, d, x, y, z, ry = 0) => add(k, plainUV(new THREE.SphereGeometry(1, hi ? 28 : 12, hi ? 18 : 8).scale(a, b, d).rotateY(ry).translate(x, y, z))), ring = (k, r, t, x, y, z) => add(k, plainUV(new THREE.TorusGeometry(r, t, hi ? 10 : 6, hi ? 40 : 18).translate(x, y, z)));
  const rr = (a, b, q = 0.16) => (t) => { const k = Math.min(1, Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, 1 - Math.min(t, 1 - t) / q), 2)))), m = (a + b) / 2, h = ((b - a) / 2) * (0.72 + 0.28 * k); return [m - h, m + h]; }, both = (fn) => { fn(1); fn(-1); }, flip = (f, s) => (t) => (s > 0 ? f(t) : [-f(t)[1], -f(t)[0]]);
  const trap = (a0, b0, a1, b1, q = 0.12) => (t) => { const r = rr(0, 1, q)(t), a = lerp(a0, a1, t), b = lerp(b0, b1, t); return [lerp(a, b, r[0]), lerp(a, b, r[1])]; };
  // an opening in an end: pushed in, lined with mesh, bars or slats, edged with a thin frame
  const later = [], hole = (e, u, v, o = {}) => { holes[e].push({ u, v, d: o.d ?? 0.06 }); later.push(() => {
    const n = hi ? 22 : 8, m = hi ? 14 : 5, D = o.d ?? 0.06; strip('trim', n, m, (t, r) => { const q = u(t); return end(e, lerp(q[0], q[1], r), lerp(v[0], v[1], t), 0.006); }, o.plain ? null : () => MESH);
    const rim = o.rim ?? 'trim', P = [], k = 14; if (rim) { for (let i = 0; i <= k; i++) P.push(end(e, u(i / k)[1], lerp(v[0], v[1], i / k), 0.004, true)); for (let i = k; i >= 0; i--) P.push(end(e, u(i / k)[0], lerp(v[0], v[1], i / k), 0.004, true)); tube(rim, P, o.t || 0.006, true, hi ? 110 : 40); }
    if (o.bars) for (let i = 1; i < o.bars; i++) { const t = i / o.bars, a = u(t); tube(o.bar || 'trim', [0, 0.25, 0.5, 0.75, 1].map((q) => end(e, lerp(a[0], a[1], q), lerp(v[0], v[1], t), -D * 0.35, true)), o.r || 0.005, false, 8); }
    if (o.slats) for (let i = 1; i < o.slats; i++) tube(o.bar || 'chrome', [0.02, 0.35, 0.65, 0.98].map((t) => { const a = u(t); return end(e, lerp(a[0], a[1], i / o.slats), lerp(v[0], v[1], t), -D * 0.25, true); }), o.r || 0.005, false, 6);
  }); };
  // ---- face
  if (c.face === 'arch') { hole(1, (t) => { const h = (0.2 + 0.08 * Math.sin(t * 2.3)) * Math.sqrt(Math.max(0.02, 1 - Math.pow(t, 7))); return [-h, h]; }, [0.06, 0.97], { slats: 12, r: 0.0035, rim: 'chrome', t: 0.014, d: 0.07 }); both((s) => { hole(1, flip(trap(0.36, 0.93, 0.4, 0.86), s), [0.08, 0.84], { bars: 5, d: 0.1 }); }); }
  else if (c.face === 'twin') { both((s) => hole(1, flip(rr(0.02, 0.27, 0.2), s), [0.34, 0.95], { slats: 8, r: 0.006, rim: 'chrome', t: 0.013, d: 0.07 })); hole(1, rr(-0.46, 0.46), [0.06, 0.27], { bars: 3 }); both((s) => hole(1, flip(trap(0.56, 0.95, 0.66, 0.92), s), [0.07, 0.46], { bars: 3, d: 0.08 })); }
  else if (c.face === 'slats') { hole(1, (t) => { const h = 0.4 + 0.12 * (1 - t); return [-h, h]; }, [0.3, 0.9], { slats: 15, r: 0.008, rim: 'chrome', t: 0.012, d: 0.08 }); hole(1, rr(-0.5, 0.5), [0.05, 0.24], { bars: 3 }); both((s) => hole(1, flip(trap(0.6, 0.95, 0.68, 0.93), s), [0.06, 0.48], { bars: 4, d: 0.08 })); }
  else if (c.face === 'bars') { hole(1, trap(-0.4, 0.4, -0.48, 0.48), [0.36, 0.92], { bars: 7, bar: 'chrome', r: 0.007, rim: 'chrome', t: 0.013, d: 0.06 }); hole(1, trap(-0.62, 0.62, -0.5, 0.5), [0.06, 0.28], { bars: 3 }); both((s) => hole(1, flip(rr(0.74, 0.94), s), [0.1, 0.34], { d: 0.05 })); }
  else if (c.face === 'oval') { hole(1, (t) => { const h = 0.5 * Math.sqrt(Math.max(0.02, 1 - Math.pow(Math.abs(t * 2 - 1), 2.4))); return [-h, h]; }, [0.12, 0.92], { bars: 9, bar: 'chrome', r: 0.0045, rim: 'chrome', t: 0.013, d: 0.08 }); both((s) => hole(1, flip(trap(0.62, 0.95, 0.74, 0.9), s), [0.08, 0.72], { bars: 3, d: 0.07 })); }
  else if (c.face === 'wedge') { both((s) => hole(1, flip((t) => [0.2 + 0.2 * Math.abs(t - 0.42), 0.97 - 0.14 * t], s), [0.05, 0.95], { bars: 5, d: 0.12 })); hole(1, trap(-0.17, 0.17, -0.1, 0.1), [0.05, 0.6], { d: 0.04 }); }
  else if (c.face === 'duct') { both((s) => hole(1, flip(trap(0.46, 0.96, 0.56, 0.92), s), [0.07, 0.7], { bars: 5, d: 0.1 })); hole(1, trap(-0.38, 0.38, -0.3, 0.3), [0.07, 0.44], { bars: 3 }); }
  else if (c.face === 'wide' && !sed) { hole(1, trap(-0.54, 0.54, -0.44, 0.44), [0.06, 0.82], { bars: 7, d: 0.1 }); both((s) => hole(1, flip(trap(0.6, 0.97, 0.52, 0.9), s), [0.06, 0.82], { bars: 3, d: 0.1 })); }
  else if (sed) { hole(1, trap(-0.6, 0.6, -0.5, 0.5), [0.32, 0.86], { bars: c.rally ? 4 : 7, d: 0.07, t: 0.009 }); hole(1, trap(-0.56, 0.56, -0.5, 0.5), [0.05, 0.24], { bars: 2 }); both((s) => hole(1, flip(trap(0.68, 0.96, 0.74, 0.94), s), [0.07, 0.46], { bars: 3, d: 0.08 })); }
  else if (c.id === 'njord') { hole(1, trap(-0.92, 0.92, -0.7, 0.7, 0.1), [0.05, 0.42], { bars: 3, d: 0.12 }); both((s) => hole(1, flip(trap(0.66, 0.96, 0.78, 0.93), s), [0.5, 0.95], { d: 0.09 })); }
  else { hole(1, trap(-0.44, 0.44, -0.56, 0.56), [0.06, 0.66], { bars: 5, d: 0.11 }); both((s) => hole(1, flip(trap(0.56, 0.97, 0.7, 0.93), s), [0.06, 0.9], { bars: 4, d: 0.11 })); }
  // rear: lamp band, number plate recess, diffuser
  const band = c.tail === 'strip' ? 0.99 : 0.95, plate = [0.24, 0.46]; hole(-1, rr(-0.36, 0.36, 0.1), [plate[0] - 0.02, plate[1] + 0.09], { d: 0.035, plain: true, rim: null }); hole(-1, trap(-0.62, 0.62, -0.78, 0.78, 0.2), [-0.01, 0.2], { d: 0.12, rim: null }); if (!sed) both((s) => hole(-1, flip(trap(0.7, 0.95, 0.74, 0.92), s), [0.24, 0.48], { bars: 4, d: 0.05 }));
  const lines = (n, extra) => { const L = []; for (let i = 0; i <= n; i++) L.push(i / n); if (hi) for (const x of extra) L.push(x - 0.025, x - 0.012, x, x + 0.012, x + 0.025); return L.filter((x) => x >= 0 && x <= 1).sort((a, b) => a - b); };
  for (const e of [1, -1]) { const V = lines(hi ? 30 : lv ? 14 : 5, holes[e].flatMap((h) => h.v)), Uu = lines(hi ? 80 : lv ? 30 : 8, []); add(e < 0 && c.cline ? 'accent' : 'paint', grid(V.length, Uu.length, (i, j) => end(e, Uu[j] * 2 - 1, V[i], 0), null).paint); }
  later.forEach((f) => f());
  // ---- arches: liner and a flat return edge, so the wheel sits in a real opening
  for (const w of wz) for (const s of [-1, 1]) { const n = hi ? 36 : lv ? 14 : 8; strip('trim', n, 3, (t, r) => { const a = lerp(-0.12, Math.PI + 0.12, t), z = w + Math.cos(a) * ar, y = c.R + Math.sin(a) * ar; const x = lerp(XS(z, Math.max(y, low(z) + 0.02)) - 0.004, hw * 0.45, r); return [s * x, Math.min(Math.max(y, c.low), r > 0.05 ? HT(z, x / (width(z) * edge(z))) - 0.03 : 9), z]; }); }
  // ---- cabin
  const roof = soft(curve([[c0, deck(c0) - 0.02], [lerp(c0, c1, 0.5), lerp(deck(c0), c.H, 0.62)], [c1, c.H - 0.028], [lerp(c1, c2, 0.5), c.H], [c2, c.H - 0.033], [lerp(c2, c3, 0.5), lerp(deck(c3), c.H, sed ? 0.58 : 0.62)], [c3, deck(c3) - 0.02]]), 0.045);
  const NC = [26, 64, 120][lv], cz = []; for (let i = 0; i <= NC; i++) cz.push(lerp(c0, c3, i / NC));
  const K0 = [[0, 0], [0, 0.13], [0.002, 0.4], [0.004, 0.68], [0.006, 0.855], [0.022, 0.93], [0.05, 0.968], [0.1, 0.992], [0.16, 1.0]], topx = hi ? [0.88, 0.7, 0.5, 0.3, 0.1, -0.1, -0.3, -0.5, -0.7, -0.88] : [0.75, 0.4, 0, -0.4, -0.75], cols = K0.length * 2 + topx.length, belt = lerp(deck(c0), deck(c3), 0.5) - 0.02, pil = lerp(c1, c2, sed ? 0.62 : 0.97);
  const cabW = (y) => { const t = clamp((y - belt) / (c.H - belt)); return lerp(hw * 0.865, hw * c.tuck, smooth(0, 1, t) * 0.4 + 0.6 * t); };
  const gc = grid(cz.length, cols, (i, j) => {
    const z = cz[i], rt = Math.max(roof(z), deck(z) - 0.02), base = deck(z) - 0.1, sd = (k, s) => { const [ins, f] = K0[k], y = lerp(base, rt, f); return [s * (cabW(y) - ins), y]; };
    let p; if (j < K0.length) p = sd(j, 1); else if (j >= K0.length + topx.length) p = sd(cols - 1 - j, -1); else { const u = topx[j - K0.length], e = sd(K0.length - 1, 1); p = [u * e[0], rt + 0.03 * (1 - u * u)]; } return [p[0], p[1], z];
  }, (i, j) => {
    const z = (cz[i] + cz[i + 1]) / 2, m = j < cols / 2 ? j : cols - 2 - j, dark = c.visor || c.roofdark, skin = c.cline && z < c2 + 0.05 ? 'accent' : 'paint';
    if (m >= 7) return z > c1 + 0.03 && z < c0 ? 'glass' : z < c2 - 0.05 && z > c3 + 0.04 ? 'glass' : dark ? 'accent' : c.stripe && Math.abs(topx[Math.min(j - K0.length, topx.length - 1)] || 1) < 0.2 ? 'accent' : skin;
    if (m < 1) return skin; if (m >= 4) return dark && z > c2 - 0.1 ? 'accent' : skin; const f = roof(z) - deck(z); if (f < 0.11) return dark && z > 0 ? 'trim' : skin; if (Math.abs(z - pil) < 0.05) return 'trim'; if (z < lerp(c2, c3, sed ? 0.44 : 0.32)) return skin; return 'glass';
  }); for (const k in gc) add(k, gc[k]);
  // window seals, bright beltline, roof gutter
  const ze = lerp(c2, c3, sed ? 0.42 : 0.31), edgeP = (f, a, b, n, o) => { const P = []; for (let i = 0; i <= n; i++) { const z = lerp(a, b, i / n), g = deck(z) - 0.1, y = lerp(g, Math.max(roof(z), deck(z) - 0.02), f); P.push([cabW(y) + o, y, z]); } return P; };
  for (const s of [-1, 1]) { const M = (P) => P.map(([x, y, z]) => [s * x, y, z]); tube(sed && c.face !== 'wide' ? 'chrome' : 'trim', M(edgeP(0.13, c0 - 0.1, ze, 14, 0.004)), 0.009); if (lv) { tube(sed && c.face !== 'wide' ? 'chrome' : 'trim', M(edgeP(0.855, lerp(c0, c1, 0.6), ze, 14, -0.002)), 0.0075); if (hi) for (const t of [[c0 - 0.03, lerp(c0, c1, 0.95)]]) tube('trim', [0, 0.25, 0.5, 0.75, 1].map((q) => { const z = lerp(t[0], t[1], q), y = Math.max(roof(z), deck(z) - 0.02); return [s * (cabW(y) - 0.14), y + 0.008, z]; }), 0.008); } }
  // dark floor closes the wheel arches
  box('trim', c.W * 0.6, 0.34, c.L * 0.78, 0, c.low + 0.21, 0); box('trim', c.W * 0.84, 0.05, c.wb + c.R, 0, c.low + 0.03, c.off);
  // front splitter, side intakes
  tag = 'splitter'; strip('trim', hi ? 34 : 12, 4, (t, r) => { const u = t * 2 - 1, q = end(1, u, 0, 0, true), o = [0.05, 0.055, 0.045, -0.05, -0.25][Math.round(r * 4)], h = [0.012, 0, -0.012, -0.014, -0.014][Math.round(r * 4)]; return [q[0] * (1 + (o > 0 ? 0.02 : 0)), c.low + 0.02 + h, q[2] + o]; }); tag = '';
  if (c.scoop) for (const s of [-1, 1]) { const m = line(scz) - 0.09, pt = (a, r, o) => { const u = Math.cos(a) * r * (1 - 0.18 * Math.sin(a)), v = Math.sin(a) * r, z = scz + u * 0.3, y = m + u * 0.05 + v * 0.135; return side(s, z, y, o + 0.012 * (1 - r)); }; strip('trim', hi ? 48 : 20, hi ? 8 : 4, (t, r) => pt(t * 6.2832, r, 0.007), () => MESH); const P = []; for (let i = 0; i < 28; i++) P.push(pt((i / 28) * 6.2832, 1, 0.003)); tube(c.cline ? 'chrome' : 'trim', P, 0.006, true, hi ? 84 : 30); for (let i = -1; i <= 1; i++) tube('trim', [-0.7, 0, 0.7].map((q) => side(s, scz + q * 0.27, m + q * 0.045 + i * 0.05, 0.016)), 0.005, false, 6); }
  for (const s of [-1, 1]) {
    // ---- headlamps: a dark housing let into the skin, with the lamp drawn in detail on its glass
    const [lz, ll, la, lb, lh] = c.lamp || [0.07, 0.59, 0.6, 0.93, 0.12], N = hi ? 26 : 12, row = LAMP_ROWS[c.light] ?? LAMP_ROWS.blade;
    const onTop = (k, q0, q1, v0, v1, o, uv) => strip(k, N, hi ? 8 : 4, (t, r) => { const q = lerp(q0, q1, t), v = lerp(v0, v1, r), sx = lerp(la, lb, q), z = hl - lz - ll * q, h = lh * Math.pow(Math.max(0.0, Math.sin(Math.PI * (0.1 + 0.86 * q))), 0.7); return top(z + v * 0.06, s * Math.min(0.94, sx - v * h), o); }, uv);
    const wrap = (k, q0, q1, h0, h1, o, uv) => strip(k, N, hi ? 7 : 4, (t, r) => { const q = lerp(q0, q1, t), v = lerp(h0, h1, r), y0 = 0.6, y1 = 0.93; if (q < 0.62) return end(1, s * lerp(0.56, 1, q / 0.62), lerp(y0, y1, v), o, true); const z = hl - ((q - 0.62) / 0.38) * 0.4, e = end(1, s, lerp(y0, y1, v), 0, true), y = e[1] + (hl - z) * 0.12; return side(s, z, Math.min(y, shoulder(z) - 0.012), o + 0.002); }, uv);
    const uv = (t, r) => lampUV(row, t, r);
    if (c.light === 'round') { const p = top(hl - 0.4, s * 0.79, 0), r = 0.118, n = hi ? 40 : 16; strip('head', n, hi ? 8 : 3, (t, q) => { const a = t * 6.2832, x = Math.cos(a) * q * r, y = Math.sin(a) * q * r; return [p[0] + x, p[1] - 0.012 + y * 0.93, p[2] + 0.13 - y * 0.42 - 0.05 * q * q - Math.abs(x) * 0.18]; }, (t, q) => lampUV(row, 0.5 + Math.cos(t * 6.2832) * q * 0.5, 0.5 + Math.sin(t * 6.2832) * q * 0.5)); strip('paint', n, 5, (t, q) => { const a = t * 6.2832, k = r * lerp(1.0, 1.32, q), x = Math.cos(a) * k, y = Math.sin(a) * k; return [p[0] + x, p[1] - 0.012 + y * 0.93 - 0.05 * q * q, p[2] + 0.085 - y * 0.42 - Math.abs(x) * 0.18 - q * 0.17]; }); const P = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.2832, x = Math.cos(a) * r, y = Math.sin(a) * r; P.push([p[0] + x, p[1] - 0.012 + y * 0.93, p[2] + 0.084 - y * 0.42 - Math.abs(x) * 0.18]); } tube('trim', P, 0.007, true, hi ? 72 : 24); }
    else if (sed) { wrap('trim', -0.03, 1.02, -0.07, 1.07, 0.005); wrap('head', 0, 1, 0, 1, 0.011, uv); }
    else { onTop('trim', -0.02, 1.03, -1.12, 1.12, 0.004); onTop('head', 0, 1, -1, 1, 0.011, uv); }
    // ---- tail lamps, sunk in a dark band across the back
    const tw = (k, a, b, v0, v1, o, n, f) => strip(k, n, hi ? 6 : 3, (t, r) => { const q = lerp(a, b, t), v = lerp(v0, v1, r); if (q < 0.78) return end(-1, s * lerp(0, 1, q / 0.78), v, o, true); const z = -hl + ((q - 0.78) / 0.22) * 0.24, y = end(-1, s, v, 0, true)[1]; return side(s, z, Math.min(y, shoulder(z) - 0.01), o); }, f);
    const T = c.tail === 'rings' ? [0.4, 0.8] : c.tail === 'y' ? [0.3, 0.86] : c.tail === 'L' ? [0.36, 1] : [0, 1], tv = [0.6, 0.86]; tw('trim', 0, Math.min(1.02, T[1] + 0.03), 0.575, 0.885, 0.004, hi ? 34 : 12); tw('tail', T[0], T[1], tv[0], tv[1], 0.009, hi ? 30 : 12, (t, r) => lampUV(LAMP_ROWS['t' + c.tail] ?? LAMP_ROWS.tstrip, t, r));
    // mirrors on stalks, door handle, sills, exhausts
    const mz = lerp(c0, c1, 0.42), my = deck(mz) + 0.13, mx = s * (hw + 0.045), mk = c.cline || dark2(c) ? 'accent' : 'paint'; tag = s > 0 ? 'mirrorL' : 'mirrorR'; strip(mk, hi ? 22 : 8, hi ? 12 : 5, (t, r) => { const a = t * 6.2832, k = Math.sin(r * 1.5708), x = Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.7) * 0.105 * k, y = Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.7) * 0.06 * k; return [mx + x, my + y + x * s * 0.12, mz - 0.06 + 0.13 * Math.cos(r * 1.5708)]; }); strip('chrome', hi ? 22 : 8, 2, (t, r) => { const a = t * 6.2832; return [mx + Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.7) * 0.096 * r, my + Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.7) * 0.052 * r, mz - 0.058]; }); box('trim', 0.2, 0.016, 0.05, s * (hw * 0.92), my - 0.055, mz + 0.0, 0, 0.1 * s, s * 0.3); tag = '';
    strip('trim', 14, 4, (t, r) => { const z = lerp(wz[0] - ar - 0.03, wz[1] + ar + 0.03, t), f = [[-0.02, 0.09], [0.012, 0.075], [0.03, 0.05], [0.03, 0.02], [-0.04, 0.0]][Math.round(r * 4)]; return [s * (width(z) * 0.965 + f[0] + 0.012), c.low + f[1], z]; });
    if (lv) for (const z of sed ? [0.02, -0.98] : [c2 + 0.34]) { const y = line(z) + 0.055, P = [side(s, z + 0.1, y, 0.002), side(s, z + 0.07, y, 0.02), side(s, z - 0.07, y, 0.02), side(s, z - 0.1, y, 0.002)]; tube(sed ? 'chrome' : 'paint', P, 0.0085); }
    const ex = c.tail === 'rings' || sed ? [0.5, 0.64] : c.scoop ? [0.13] : [0.54], ey = low(-hl) + (c.scoop && c.tail !== 'rings' ? 0.12 : 0.05); for (const q of ex) { const r = c.scoop && c.tail !== 'rings' ? 0.055 : 0.045, x = s * hw * q; add('chrome', plainUV(new THREE.LatheGeometry([[r * 0.8, 0.2], [r * 0.86, -0.02], [r, -0.03], [r, 0.2]].map(([a, b]) => new THREE.Vector2(a, b)), hi ? 28 : 12).rotateX(Math.PI / 2).translate(x, ey, -hl + 0.01))); add('trim', plainUV(new THREE.CircleGeometry(r * 0.85, 16).rotateY(Math.PI).translate(x, ey, -hl + 0.05))); }
    if (c.ducts && !c.scoop) { const z = wz[0] - ar - 0.15, m = line(z) - 0.02; strip('trim', 8, 4, (t, r) => side(s, z - 0.1 * r - 0.07 * t, lerp(m - 0.17, m, t), 0.004), () => MESH); tube(sed || c.face === 'oval' ? 'chrome' : 'trim', [0, 0.5, 1].map((t) => side(s, z - 0.07 * t, lerp(m - 0.18, m + 0.01, t), 0.009)), 0.006, false, 6); }
    if (c.cline) { const P = []; for (const [z, y] of [[c0 - 0.02, 0], [c1 + 0.3, 1], [c1, 1], [lerp(c1, c2, 0.5), 1], [c2, 1], [c2 - 0.32, 1]]) { const yy = y ? roof(z) - 0.035 : deck(z) + 0.01; P.push([s * (cabW(yy) + (y ? -0.02 : 0.01)), yy + (y ? 0.012 : 0), z]); } for (const q of [0.9, 0.76, 0.6, 0.44, 0.3]) { const y = yq(c2, q); P.push(side(s, split(y) + 0.02, y, 0.01)); } tube('chrome', P, 0.014, false, hi ? 90 : 34); }
    if (c.rally && lv) box('trim', 0.03, 0.26, 0.32, s * (hw - 0.14), 0.24, wz[1] - ar - 0.03, 0, Math.PI / 2, 0); // mud flap
  }
  // tail: plate, diffuser fins, wing
  { const p = end(-1, 0, (plate[0] + plate[1] + 0.07) / 2, 0.012), w = 0.235, h = 0.055; strip('tail', 2, 2, (t, r) => [(0.5 - t) * w * 2, p[1] + (r - 0.5) * h * 2, p[2]], (t, r) => lampUV(LAMP_ROWS.plate, t, r)); }
  for (let i = -4; i <= 4; i++) if (Math.abs(i) !== 4 || !sed) { if (sed && i % 2) continue; box('trim', 0.012, 0.11, 0.34, i * 0.135, low(-hl) + 0.02, -hl + 0.17, 0.28); }
  if (c.wing > 0.3) { tag = 'wing'; const wy = deck(-hl + 0.3) + (c.rally ? 0.32 : 0.24), wq = -hl + 0.18, wk = c.accent || !c.rally ? 'accent' : 'paint', X1 = c.W * 0.44; strip(wk, hi ? 26 : 10, hi ? 14 : 6, (t, r) => { const u = t * 2 - 1, a = r * 6.2832, th = 0.018 * (0.5 + 0.5 * Math.cos(a)) + 0.005; return [u * X1, wy + Math.sin(a) * th + 0.022 * (1 - u * u) - Math.cos(a) * 0.026, wq + Math.cos(a) * 0.155]; }); for (const s of [-1, 1]) { const y0 = deck(-hl + 0.32); strip('trim', 6, 8, (t, r) => { const a = r * 6.2832; return [s * hw * 0.5 + Math.sin(a) * 0.009, lerp(y0 - 0.02, wy + 0.012, t), wq + lerp(0.14, 0.02, t * t) + Math.cos(a) * lerp(0.075, 0.05, t)]; }); box(wk, 0.012, 0.14, 0.36, s * X1, wy - 0.01, wq); } tag = ''; }
  else { const w = c.wing || 0.08, k = c.cline ? 'accent' : 'paint'; strip(k, hi ? 30 : 10, 5, (t, r) => { const u = (t * 2 - 1) * 0.9, p = top(-hl + 0.015 + r * 0.24, u, 0.003), a = 1 - Math.pow(Math.abs(u) / 0.93, 6); return [p[0], p[1] + (0.02 + 0.22 * w) * Math.pow(1 - r, 1.6) * a, p[2] - 0.035 * Math.pow(1 - r, 2)]; }); strip('trim', hi ? 30 : 10, 1, (t, r) => { const u = (t * 2 - 1) * 0.9, p = top(-hl + 0.015, u, 0.003), a = 1 - Math.pow(Math.abs(u) / 0.93, 6); return [p[0], p[1] + (0.02 + 0.22 * w) * a * (1 - r) - r * 0.012, p[2] - 0.035 + r * 0.03]; }); }
  if (c.louver) for (let i = 0; i < 6; i++) { const t = i / 5, z = lerp(c2 - 0.3, c3 + 0.3, t), y = roof(z); strip('trim', hi ? 12 : 4, 2, (q, r) => { const u = q * 2 - 1; return [u * (cabW(y) - 0.2), y + 0.03 * (1 - u * u) + 0.032 - r * 0.012, z + 0.05 - r * 0.13]; }); }
  // bonnet vents
  if (lv && !c.hoodcut) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = Math.max(c0 + 0.32, wz[0] - 0.25) + 0.12 - i * 0.055; strip('trim', 6, 2, (t, r) => top(z - t * 0.05 - r * 0.026, s * lerp(0.2, 0.42, t), 0.003)); }
  if (hi) { for (const s of [-1, 1]) { const z0 = lerp(c0, c1, 0.07); add('trim', plainUV(new THREE.CylinderGeometry(0.006, 0.008, hw * 0.74, 6).rotateZ(Math.PI / 2 - 0.1).translate(s * hw * 0.3 - 0.08, roof(z0) + 0.045, z0 + 0.03))); } add('trim', plainUV(new THREE.SphereGeometry(0.05, 14, 8).scale(0.3, 0.55, 1.5).translate(0, c.H + 0.012, lerp(c1, c2, 1.05)))); }
  if (lv) { const p = top(hl - 0.1, 0.001, 0.006), q = end(-1, 0, 0.93, 0.008, true); add('chrome', plainUV(new THREE.CylinderGeometry(0.036, 0.04, 0.008, 24).rotateX(0.35).translate(...p))); add('chrome', plainUV(new THREE.CylinderGeometry(0.03, 0.034, 0.008, 24).rotateX(-Math.PI / 2).translate(...q))); }
  if (c.rally) { box('trim', 0.42, 0.1, 0.36, 0, c.H + 0.045, c1 - 0.15); for (const x of [-0.42, -0.14, 0.14, 0.42]) { const y = deck(hl - 0.1) + 0.02, z = hl - 0.02; add('trim', plainUV(new THREE.LatheGeometry([[0.02, -0.1], [0.08, -0.08], [0.11, -0.01], [0.113, 0.02], [0.1, 0.024]].map(([a, b]) => new THREE.Vector2(a, b)), hi ? 28 : 14).rotateX(Math.PI / 2).translate(x, y, z))); const n = hi ? 28 : 12; strip('head', n, 4, (t, r) => { const a = t * 6.2832; return [x + Math.cos(a) * r * 0.1, y + Math.sin(a) * r * 0.1, z + 0.035 - r * r * 0.015]; }, (t, r) => lampUV(LAMP_ROWS.spot, 0.5 + Math.cos(t * 6.2832) * r * 0.5, 0.5 + Math.sin(t * 6.2832) * r * 0.5)); } }
  const g = {}; for (const k in parts) { if (!parts[k].length) continue; const tags = []; let at = 0; for (const p of parts[k]) { const n = p.attributes.position.count; if (p.userData.tag) tags.push([p.userData.tag, at, n]); at += n; p.userData = {}; } g[k] = mergeGeometries(parts[k].map((p) => { for (const a of Object.keys(p.attributes)) if (!['position', 'normal', 'uv'].includes(a)) p.deleteAttribute(a); return p; })); g[k].setAttribute('dmg', new THREE.BufferAttribute(new Float32Array(g[k].attributes.position.count), 1)); g[k].userData = { tags }; }
  g.wheel = wheel(c, lv); g.caliper = caliper(c); g.room = [belt, c.H, c0, c3, cabW(c.H) , hw * 0.8, sed ? 0.1 : lerp(c1, c2, 0.72)]; return g;
}
const dark2 = (c) => c.visor || c.roofdark;
export const rimColour = (c) => (c.rally ? 0xb98a2e : c.rim === 'mesh' || c.rim === 'five' ? 0xa9aeb4 : c.rim === 'y' && c.sedan ? 0x7f858c : 0x2f3236);
function caliper(c) { const r = c.R * 0.73 * 0.74, g = new THREE.TorusGeometry(r, 0.034, 8, 16, 1.15).rotateY(Math.PI / 2).scale(1.9, 1, 1); return g.rotateX(-2.6).translate(c.tw * 0.03, 0, 0); }
function wheel(c, lv) {
  const hi = lv > 1, R = c.R, w = c.tw, P = [], col = (g, h, k = 1) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3), q = new THREE.Color(h).multiplyScalar(k); for (let i = 0; i < n; i++) q.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); P.push(g); };
  const rr = R * 0.73, V = (x, y) => new THREE.Vector2(x, y), lathe = (p) => new THREE.LatheGeometry(p, hi ? 80 : lv ? 32 : 16).rotateZ(-Math.PI / 2);
  // tyre: rounded shoulder, a step where the sidewall meets the rim
  col(lathe([V(rr, -w / 2), V(R * 0.9, -w / 2 - 0.008), V(R * 0.985, -w * 0.4), V(R, -w * 0.25), V(R, w * 0.25), V(R * 0.985, w * 0.4), V(R * 0.955, w * 0.475), V(R * 0.9, w / 2 + 0.009), V(R * 0.83, w / 2 + 0.01), V(rr * 1.045, w / 2 + 0.002), V(rr, w * 0.47)]), 0x0a0a0b);
  const rim = rimColour(c), dim = 0.28;
  col(lathe([V(rr * 0.9, -w * 0.4), V(rr * 0.92, w * 0.1), V(rr * 0.95, w * 0.36)]), rim, dim); col(lathe([V(rr * 0.95, w * 0.36), V(rr * 0.975, w * 0.44), V(rr * 1.025, w * 0.49), V(rr * 1.03, w * 0.47)]), rim, 1.15); // deep barrel in shade, bright outer lip
  col(new THREE.CylinderGeometry(rr * 0.9, rr * 0.9, 0.01, 24).rotateZ(Math.PI / 2).translate(-w * 0.12, 0, 0), 0x040405); // dark behind the brake
  col(new THREE.RingGeometry(rr * 0.42, rr * 0.8, hi ? 56 : 24, 1).rotateY(Math.PI / 2).translate(w * 0.07, 0, 0), 0x6d7075); col(new THREE.CylinderGeometry(rr * 0.42, rr * 0.42, 0.05, 20).rotateZ(Math.PI / 2).translate(w * 0.07, 0, 0), 0x25272a); // disc and bell
  if (hi) {
    for (let i = 0; i < 64; i++) for (const s of [-1, 0, 1]) col(new THREE.BoxGeometry(w * 0.27, 0.006, (R * 6.283) / 64 * 0.86).rotateY(s * 0.35).translate(s * w * 0.29, R + 0.001, 0).rotateX(((i + (s ? 0.5 : 0)) / 64) * 6.2832), 0x0b0b0c);
    for (const q of [0.79, 0.93]) col(new THREE.TorusGeometry(R * q, 0.003, 5, 72).rotateY(Math.PI / 2).translate(w / 2 + 0.008, 0, 0), 0x141415);
    for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.2832, on = i % 30 < 11 && (i * 7) % 5; if (on) col(new THREE.BoxGeometry(0.003, R * 0.055, R * 0.05).translate(w / 2 + 0.011, R * 0.86, 0).rotateX(a), 0x3a3b3d); } // raised lettering
    for (let i = 0; i < 40; i++) col(new THREE.CylinderGeometry(0.006, 0.006, 0.004, 6).rotateZ(Math.PI / 2).translate(w * 0.075, rr * [0.5, 0.6, 0.7][i % 3], 0).rotateX((i / 40) * 6.2832), 0x050505);
    for (let i = 0; i < 5; i++) col(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 6).rotateZ(Math.PI / 2).translate(w * 0.385, rr * 0.135, 0).rotateX((i / 5) * 6.2832), 0xa8acb0);
  }
  col(lathe([V(0.001, w * 0.41), V(rr * 0.075, w * 0.41), V(rr * 0.085, w * 0.37), V(rr * 0.2, w * 0.36), V(rr * 0.24, w * 0.22)]), rim, 0.8);
  // spokes: bevelled bars that rise from the hub to the lip
  const spoke = (a0, a1, w0, w1, r1 = 0.97, h = rim) => { const Q = [], n = hi ? 7 : lv ? 4 : 2, C = []; for (let i = 0; i <= n; i++) { const t = i / n, r = rr * lerp(0.17, r1, t), a = lerp(a0, a1, t), wd = lerp(w0, w1, t) * rr * 0.5, x = w * lerp(0.27, 0.45, Math.pow(t, 1.7)), th = lerp(0.05, 0.024, t); C.push([[x, -wd * 0.66, r, a], [x, wd * 0.66, r, a], [x - 0.007, wd, r, a], [x - th, wd * 0.8, r, a], [x - th, -wd * 0.8, r, a], [x - 0.007, -wd, r, a]].map(([X, o, q, b]) => [X, q * Math.cos(b) - o * Math.sin(b), q * Math.sin(b) + o * Math.cos(b)])); } for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) { if (k === 3 && !hi) continue; const A = C[i][k], B = C[i][(k + 1) % 6], D = C[i + 1][k], E = C[i + 1][(k + 1) % 6]; Q.push(...A, ...D, ...B, ...B, ...D, ...E); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((Q.length / 3) * 2), 2)); g.computeVertexNormals(); col(g, h); };
  const T2 = 6.2832; if (c.rim === 'y') for (let i = 0; i < 7; i++) { const a = (i / 7) * T2; spoke(a, a, 0.17, 0.13, 0.55); spoke(a - 0.03, a - 0.2, 0.1, 0.085); spoke(a + 0.03, a + 0.2, 0.1, 0.085); } else if (c.rim === 'mesh') for (let i = 0; i < 12; i++) { const a = (i / 12) * T2; spoke(a, a + 0.28, 0.07, 0.065); spoke(a, a - 0.28, 0.07, 0.065); } else if (c.rim === 'turbine') for (let i = 0; i < 14; i++) { const a = (i / 14) * T2; spoke(a, a + 0.34, 0.075, 0.15); } else for (let i = 0; i < 5; i++) { const a = (i / 5) * T2; spoke(a - 0.13, a - 0.115, 0.13, 0.14); spoke(a + 0.13, a + 0.115, 0.13, 0.14); }
  return mergeGeometries(P.map((g) => { for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(a)) g.deleteAttribute(a); return g; }));
}
