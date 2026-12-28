// Twelve original cars in four classes, lofted from side profiles. +Z is forward, units are metres.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { clamp, lerp, smooth } from './noise.js';
import { patch } from './shared.js';
import { SPECS } from './specs.js';
import { derive } from './physics.js';
import { crush } from './contact.js';

// deck: [z, height] along the centre of the bonnet and boot. cabin: windscreen base, roof front, roof rear, rear glass base.
const LOOKS = [
  { id: 'kestrel', cls: 'Supercars', face: 'mouth', rim: 'five', scoop: 1, louver: 1, crest: 0.05, visor: 1, name: 'Kestrel RS', kind: 'Mid-engine supercar', L: 4.5, W: 2.0, H: 1.14, wb: 2.68, R: 0.345, tw: 0.27, off: 0.02, low: 0.13,
    deck: [[2.25, 0.5], [2.05, 0.6], [1.5, 0.7], [0.9, 0.8], [0, 0.86], [-0.9, 0.95], [-1.7, 0.95], [-2.1, 0.92], [-2.25, 0.84]], cabin: [1.2, 0.22, -0.45, -1.75], tuck: 0.6, spokes: 5, wing: 0, ducts: 1, light: 'blade', tail: 'strip', color: 0xd63a12,
   },
  { id: 'nordwind', cls: 'Supercars', face: 'duct', rim: 'mesh', crest: 0.055, name: 'Nordwind Turbo', kind: 'Rear-engine coupe', L: 4.5, W: 1.9, H: 1.3, wb: 2.46, R: 0.345, tw: 0.27, off: -0.04, low: 0.15,
    deck: [[2.25, 0.56], [2.1, 0.68], [1.6, 0.8], [1.0, 0.86], [0, 0.9], [-0.9, 0.95], [-1.6, 0.94], [-2.1, 0.84], [-2.25, 0.72]], cabin: [1.02, 0.22, -0.5, -1.95], tuck: 0.66, spokes: 10, wing: 0.55, ducts: 0, light: 'round', tail: 'strip', color: 0xe8b21a,
   },
  { id: 'corsair', cls: 'Grand tourers', face: 'oval', rim: 'y', crest: 0.045, name: 'Corsair GT', kind: 'Front-engine grand tourer', L: 4.72, W: 1.96, H: 1.27, wb: 2.75, R: 0.355, tw: 0.28, off: 0.12, low: 0.14,
    deck: [[2.36, 0.58], [2.15, 0.7], [1.6, 0.84], [0.8, 0.92], [0, 0.93], [-1.0, 0.95], [-1.7, 0.98], [-2.2, 0.97], [-2.36, 0.88]], cabin: [0.55, -0.22, -0.95, -2.05], tuck: 0.66, spokes: 7, wing: 0.18, ducts: 1, light: 'blade', tail: 'rings', color: 0x1c4fa8,
   },
  { id: 'meridian', cls: 'Sport sedans', face: 'bars', rim: 'mesh', crest: 0.02, name: 'Meridian S', kind: 'Executive sedan', L: 4.95, W: 1.88, H: 1.45, wb: 2.95, R: 0.345, tw: 0.24, off: 0.08, low: 0.17,
    deck: [[2.47, 0.66], [2.3, 0.78], [1.8, 0.92], [1.0, 1.0], [0, 1.0], [-1.0, 1.02], [-1.7, 1.06], [-2.3, 1.05], [-2.47, 0.94]], cabin: [1.02, 0.28, -0.95, -1.75], tuck: 0.76, spokes: 10, wing: 0, ducts: 0, light: 'angel', tail: 'strip', color: 0x22262c, sedan: 1,
   },
  { id: 'halden', cls: 'Sport sedans', face: 'wide', rim: 'five', crest: 0.03, name: 'Halden V8', kind: 'Muscle sedan', L: 4.85, W: 1.92, H: 1.43, wb: 2.85, R: 0.355, tw: 0.27, off: 0.08, low: 0.15,
    deck: [[2.42, 0.7], [2.3, 0.84], [1.8, 0.95], [1.0, 1.01], [0, 1.0], [-1.0, 1.02], [-1.7, 1.05], [-2.25, 1.06], [-2.42, 0.94]], cabin: [0.92, 0.22, -0.88, -1.66], tuck: 0.76, spokes: 5, wing: 0.13, ducts: 1, light: 'angel', tail: 'rings', color: 0x7d1220, sedan: 1,
   },
  { id: 'varg', cls: 'Sport sedans', face: 'wide', rim: 'turbine', crest: 0.035, name: 'Varg Rally', kind: 'All-wheel-drive rally sedan', L: 4.5, W: 1.86, H: 1.47, wb: 2.6, R: 0.335, tw: 0.24, off: 0.08, low: 0.2,
    deck: [[2.25, 0.7], [2.1, 0.84], [1.65, 0.95], [1.0, 1.02], [0, 1.02], [-1.0, 1.05], [-1.6, 1.09], [-2.1, 1.08], [-2.25, 0.96]], cabin: [1.0, 0.3, -0.85, -1.55], tuck: 0.78, spokes: 6, wing: 0.62, ducts: 1, light: 'angel', tail: 'L', color: 0x2f7fd0, sedan: 1, rally: 1,
   },
  { id: 'aurelion', cls: 'Hypercars', name: 'Aurelion W16', kind: 'Quad-turbo grand hypercar', L: 4.56, W: 2.05, H: 1.21, wb: 2.71, R: 0.362, tw: 0.31, off: 0.03, low: 0.12,
    deck: [[2.28, 0.58], [2.1, 0.71], [1.6, 0.82], [0.95, 0.89], [0, 0.92], [-0.9, 0.99], [-1.55, 1.03], [-2.05, 0.98], [-2.28, 0.87]], cabin: [1.12, 0.25, -0.5, -1.9], tuck: 0.62, wing: 0.12, light: 'quad', tail: 'strip', color: 0x1c56b4, accent: 0x0a0c10,
    face: 'arch', rim: 'y', scoop: 1, louver: 1, crest: 0.05, visor: 1, cline: 1,},
  { id: 'njord', cls: 'Hypercars', name: 'Njord One', kind: 'Megawatt hybrid hypercar', L: 4.5, W: 2.04, H: 1.12, wb: 2.7, R: 0.355, tw: 0.31, off: 0.02, low: 0.11,
    deck: [[2.25, 0.47], [2.05, 0.6], [1.55, 0.73], [0.95, 0.8], [0, 0.84], [-0.9, 0.93], [-1.6, 0.95], [-2.05, 0.92], [-2.25, 0.82]], cabin: [1.3, 0.3, -0.35, -1.75], tuck: 0.58, wing: 0.42, light: 'blade', tail: 'strip', color: 0xe4e9ed, accent: 0x111417,
    face: 'mouth', rim: 'turbine', scoop: 1, louver: 1, crest: 0.065, visor: 1, stripe: 1,},
  { id: 'rossano', cls: 'Supercars', name: 'Rossano SV', kind: 'Twin-turbo V8 berlinetta', L: 4.6, W: 1.98, H: 1.19, wb: 2.65, R: 0.355, tw: 0.29, off: 0.02, low: 0.12,
    deck: [[2.3, 0.47], [2.1, 0.61], [1.6, 0.75], [0.95, 0.83], [0, 0.87], [-0.9, 0.97], [-1.6, 0.99], [-2.1, 0.95], [-2.3, 0.85]], cabin: [1.16, 0.2, -0.45, -1.9], tuck: 0.61, wing: 0, light: 'blade', tail: 'rings', color: 0xc00f18,
    face: 'wide', rim: 'five', scoop: 1, louver: 1, crest: 0.07,},
  { id: 'torrente', cls: 'Supercars', name: 'Torrente V12', kind: 'Mid-engine wedge', L: 4.8, W: 2.06, H: 1.13, wb: 2.7, R: 0.36, tw: 0.31, off: 0.04, low: 0.11,
    deck: [[2.4, 0.43], [2.2, 0.53], [1.6, 0.69], [1.0, 0.8], [0, 0.87], [-0.9, 0.97], [-1.7, 1.0], [-2.2, 0.96], [-2.4, 0.87]], cabin: [1.38, 0.15, -0.4, -2.05], tuck: 0.58, wing: 0.2, light: 'y', tail: 'y', color: 0x8fbf1a,
    face: 'wedge', rim: 'turbine', scoop: 1, louver: 1, crest: 0.04, visor: 1,},
  { id: 'valken', cls: 'Grand tourers', name: 'Valken GT', kind: 'Long-bonnet V8 coupe', L: 4.6, W: 1.98, H: 1.27, wb: 2.63, R: 0.355, tw: 0.29, off: 0.02, low: 0.13,
    deck: [[2.3, 0.62], [2.15, 0.75], [1.6, 0.87], [0.8, 0.94], [0, 0.95], [-1.0, 0.97], [-1.6, 1.0], [-2.1, 0.96], [-2.3, 0.86]], cabin: [0.42, -0.28, -0.95, -2.02], tuck: 0.64, wing: 0.45, light: 'angel', tail: 'strip', color: 0x3d454d,
    face: 'slats', rim: 'y', crest: 0.055,},
  { id: 'brenner', cls: 'Sport sedans', name: 'Brenner S6', kind: 'Twin-turbo sport sedan', L: 4.96, W: 1.94, H: 1.44, wb: 2.96, R: 0.362, tw: 0.28, off: 0.1, low: 0.14,
    deck: [[2.48, 0.7], [2.32, 0.83], [1.8, 0.95], [1.0, 1.01], [0, 1.0], [-1.0, 1.03], [-1.7, 1.07], [-2.3, 1.07], [-2.48, 0.96]], cabin: [0.95, 0.2, -0.95, -1.78], tuck: 0.75, wing: 0.1, light: 'angel', tail: 'L', color: 0x1f5fae, sedan: 1,
    face: 'twin', rim: 'y', crest: 0.04, ducts: 1,},
];
// how a car looks and how it drives, in one record; top is worked out from engine, gearing and drag
export const CARS = LOOKS.map((l) => { const c = { ...l, ...SPECS[l.id] }; c.top = derive(c).top; return c; });
export const CLASSES = ['Hypercars', 'Supercars', 'Grand tourers', 'Sport sedans'];
export const COLORS = [0xd63a12, 0xe8b21a, 0x1c4fa8, 0x7d1220, 0xe9edf0, 0x22262c, 0x1f6b4a, 0x8c949c];

const curve = (pts) => (z) => { // smooth interpolation through [z, value], z descending
  let i = 0; while (i < pts.length - 2 && z < pts[i + 1][0]) i++;
  const a = pts[i], b = pts[i + 1], p = pts[Math.max(0, i - 1)], q = pts[Math.min(pts.length - 1, i + 2)], h = b[0] - a[0], t = clamp((z - a[0]) / h);
  const m0 = ((b[1] - p[1]) / (b[0] - p[0])) * h, m1 = ((q[1] - a[1]) / (q[0] - a[0])) * h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * b[1] + (t3 - t2) * m1;
};
function grid(rows, cols, at, matOf) {
  const P = [], UV = [], G = {};
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const p = at(i, j); P.push(p[0], p[1], p[2]); UV.push(p[3], p[4]); }
  for (let i = 0; i < rows - 1; i++) for (let j = 0; j < cols - 1; j++) { const a = i * cols + j, m = matOf ? matOf(i, j) : 'paint'; if (m) (G[m] || (G[m] = [])).push(a, a + 1, a + cols, a + 1, a + cols + 1, a + cols); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(Object.values(G).flat()); g.computeVertexNormals();
  const out = {}; for (const m in G) { const c = g.clone(); c.setIndex(G[m]); out[m] = c.toNonIndexed(); } return out;
}

// lv 2 is the player's model, 1 the opponents'. Same shapes and lamps, fewer segments.
function buildCar(c, lv) {
  const hi = lv > 1, parts = { paint: [], accent: [], glass: [], trim: [], head: [], tail: [], chrome: [] }, hw = c.W / 2, hl = c.L / 2, wz = [c.wb / 2 + c.off, -c.wb / 2 + c.off], ar = c.R + 0.045, sg = Math.sign;
  let tag = ''; const add = (k, g) => { g = g.index ? g.toNonIndexed() : g; g.userData.tag = tag; parts[k].push(g); }, deck0 = curve(c.deck), round = (z) => { const t = clamp((Math.abs(z) - (hl - 0.17)) / 0.17); return 1 - Math.sqrt(Math.max(0, 1 - t * t)); }, deck = (z) => deck0(z) - 0.085 * round(z), G2 = (x, m, w) => Math.exp(-Math.pow((x - m) / w, 2));
  const plan = curve([[hl, 0.72], [hl - 0.1, 0.835], [hl - 0.35, 0.94], [hl - 0.85, 0.995], [0, 0.965], [-hl + 0.9, 1.0], [-hl + 0.35, 0.96], [-hl + 0.1, 0.885], [-hl, 0.8]]);
  const flare = (z) => Math.max(...wz.map((w) => Math.exp(-Math.pow((z - w) / 0.46, 4)))), width = (z) => hw * plan(z) * (1 - 0.045 * (1 - flare(z)));
  const bottom = (z) => { let y = c.low + 0.1 * smooth(hl - 0.5, hl, z) + 0.17 * smooth(-hl + 0.7, -hl, z); for (const w of wz) { const d = Math.abs(z - w); if (d < ar) y = Math.max(y, c.R + Math.sqrt(ar * ar - d * d) * 0.985); } return y; };
  // ---- body skin. X and Y bend one cross-section into waist, shoulder line, arch lips, side scoop and bonnet creases.
  const S0 = [[0.9, 0], [0.955, 0.05], [0.975, 0.2], [0.965, 0.36], [1.0, 0.56], [1.0, 0.66], [0.975, 0.8], [0.93, 0.9], [0.84, 0.965], [0.66, 1.0], [0.4, 1.02], [0.15, 1.03], [0, 1.032]];
  const scz = wz[1] + ar + 0.36, scoopAt = (z, sy) => { if (!c.scoop) return 0; const u = (z - scz) / 0.33, v = (sy - 0.52 - u * 0.1) / 0.2; return clamp((1 - u * u - v * v) * 1.7) * (0.35 + 0.65 * smooth(1, -0.8, u)); };
  const X = (z, sx, sy) => { const a = Math.abs(sx), mid = 1 - flare(z), low = 1 - smooth(0.72, 0.86, sy); let k = 1 - 0.075 * mid * G2(sy, 0.4, 0.17) * low + 0.013 * G2(sy, 0.7, 0.045); for (const w of wz) { const d = Math.abs(z - w); k += 0.016 * G2(d, ar + 0.02, 0.05) * (1 - smooth(0.3, 0.7, sy)); } return sx * width(z) * (a > 0.8 ? k : 1) - sg(sx) * 0.12 * scoopAt(z, sy) * (a > 0.85 ? 1 : 0); };
  const Y = (z, sx, sy) => { const a = Math.abs(sx), yb = bottom(z), nose = smooth(hl - 0.05, hl - 0.5, z) * smooth(c.cabin[0] - 0.1, c.cabin[0] + 0.25, z), yt = deck(z) + c.crest * flare(z) * G2(a, 0.82, 0.2) + nose * (0.014 * G2(a, 0.46, 0.05) - 0.012 * G2(a, 0.3, 0.12)); return lerp(Math.min(yb, yt - 0.06), yt, sy); };
  const NZ = [38, 100, 150][lv], NA = [12, 26, 40][lv], zs = []; for (let i = 0; i <= NZ; i++) zs.push(lerp(hl, -hl, i / NZ)); for (const w of wz) for (let i = 0; i <= NA; i++) zs.push(w + ar * Math.cos((i / NA) * Math.PI) * 1.0001); for (let i = 1; i < NZ / 12; i++) for (const e of [1, -1]) zs.push(e * (hl - 0.17 * Math.pow(i / (NZ / 12), 2))); zs.sort((a, b) => b - a);
  const S = [], sub = [1, 2, 4][lv]; for (let i = 0; i < S0.length - 1; i++) { const a = S0[Math.max(0, i - 1)], b = S0[i], d = S0[i + 1], e = S0[Math.min(S0.length - 1, i + 2)]; for (let k = 0; k < sub; k++) { const t = k / sub, f = (j) => b[j] + 0.5 * t * (d[j] - a[j] + t * (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j] + t * (3 * (b[j] - d[j]) + e[j] - a[j]))); S.push([Math.max(0, f(0)), f(1)]); } }
  const sec = [...S, [0, 1.032], ...S.slice().reverse().map(([x, y]) => [-x, y])], nj = sec.length;
  const split = (y) => c.cabin[2] + 0.1 + 0.5 * Math.pow(Math.abs((y - 0.62) / 0.5), 2.2); // two-tone boundary behind the doors
  const body = grid(zs.length, nj, (i, j) => { const z = zs[i], [sx, sy] = sec[j], y = Y(z, sx, sy); return [X(z, sx, sy), y, z, (z + hl) / c.L, clamp((y - 0.1) / 1.1)]; }, (i, j) => {
    const z = (zs[i] + zs[i + 1]) / 2, sx = (sec[j][0] + sec[j + 1][0]) / 2, sy = (sec[j][1] + sec[j + 1][1]) / 2; if (sy < 0.09 && z < wz[0] - ar && z > wz[1] + ar) return 'trim';
    if (c.cline && z < split(Y(z, sx, sy))) return 'accent'; if (c.stripe && Math.abs(sx) < 0.16 && Math.abs(sx) > 0.05) return 'accent'; return 'paint';
  }); for (const k in body) add(k, body[k]);
  // inverse lookups so lamps, grilles and trim lie exactly on the skin
  const sideSx = (sy) => { let i = 0; while (i < S0.length - 2 && sy > S0[i + 1][1]) i++; const a = S0[i], b = S0[i + 1]; return lerp(a[0], b[0], clamp((sy - a[1]) / (b[1] - a[1]))); };
  const topSy = (sx) => { const a = Math.abs(sx); for (let i = 6; i < S0.length - 1; i++) if (a >= S0[i + 1][0]) return lerp(S0[i][1], S0[i + 1][1], clamp((S0[i][0] - a) / (S0[i][0] - S0[i + 1][0]))); return 1.03; };
  const side = (s, z, y, o = 0.008) => { const y0 = Y(z, 0.97, 0), y1 = Y(z, 0.97, 1), sy = clamp((y - y0) / (y1 - y0), 0, 0.93); return [s * (Math.abs(X(z, sideSx(sy), sy)) + o), y, z]; }, top = (z, sx, o = 0.008) => { const sy = topSy(sx); return [X(z, sx, sy) + sg(sx) * o * 0.6 * smooth(0.6, 0.9, Math.abs(sx)), Y(z, sx, sy) + o, z]; };
  const end = (e, u, v, o = 0.01) => { const z = hl * e, w = width(z), y0 = bottom(z), y1 = deck(z); return [u * w * lerp(0.9, 0.985, Math.sin(clamp(v) * 3.1)), lerp(y0, y1, v), z + e * ((c.sedan ? 0.06 : 0.075) * (1 - u * u) * Math.sin(clamp(v) * Math.PI) + o)]; };
  const strip = (k, n, m, f) => add(k, grid(n + 1, m + 1, (i, j) => [...f(i / n, j / m), 0.5, 0.95], null).paint), tube = (k, pts, r, closed = false, n = pts.length * (hi ? 3 : 2)) => add(k, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), n, r, hi ? 8 : 5, closed));
  for (const e of [1, -1]) strip(e < 0 && c.cline ? 'accent' : 'paint', hi ? 20 : 8, hi ? 44 : 18, (v, u) => end(e, u * 2 - 1, v, 0));
  // ---- cabin
  const [c0, c1, c2, c3] = c.cabin, roof = curve([[c0, deck(c0) - 0.02], [lerp(c0, c1, 0.5), lerp(deck(c0), c.H, 0.63)], [c1, c.H - 0.03], [lerp(c1, c2, 0.5), c.H], [c2, c.H - 0.035], [lerp(c2, c3, 0.5), lerp(deck(c3), c.H, c.sedan ? 0.58 : 0.62)], [c3, deck(c3) - 0.02]]);
  const NC = [34, 76, 120][lv], cz = []; for (let i = 0; i <= NC; i++) cz.push(lerp(c0, c3, i / NC));
  const K0 = [[0, 0], [0, 0.12], [0, 0.4], [0, 0.7], [0, 0.86], [0.03, 0.945], [0.08, 0.98], [0.15, 0.997]], topx = hi ? [0.85, 0.68, 0.5, 0.3, 0.1, -0.1, -0.3, -0.5, -0.68, -0.85] : [0.75, 0.5, 0.2, -0.2, -0.5, -0.75], cols = K0.length * 2 + topx.length, belt = lerp(deck(c0), deck(c3), 0.5) - 0.02, pil = lerp(c1, c2, c.sedan ? 0.62 : 0.95);
  const cabW = (y) => { const t = clamp((y - belt) / (c.H - belt)); return lerp(hw * 0.865, hw * c.tuck, smooth(0, 1, t) * 0.45 + 0.55 * t); };
  const gc = grid(cz.length, cols, (i, j) => {
    const z = cz[i], rt = Math.max(roof(z), deck(z) - 0.02), base = deck(z) - 0.1, sd = (k, s) => { const [ins, f] = K0[k], y = lerp(base, rt, f); return [s * (cabW(y) - ins), y]; };
    let p; if (j < K0.length) p = sd(j, 1); else if (j >= K0.length + topx.length) p = sd(cols - 1 - j, -1); else { const u = topx[j - K0.length], e = sd(K0.length - 1, 1); p = [u * e[0], rt + 0.024 * (1 - u * u)]; } return [p[0], p[1], z, 0.5, 0.95];
  }, (i, j) => {
    const z = (cz[i] + cz[i + 1]) / 2, m = j < cols / 2 ? j : cols - 2 - j, skin = c.cline && z < c2 + 0.05 ? 'accent' : 'paint';
    if (m >= 7) return z > c1 + 0.04 && z < c0 ? 'glass' : z < c2 - 0.05 && z > c3 + 0.04 ? 'glass' : c.visor ? 'trim' : c.stripe && Math.abs(topx[Math.min(j - K0.length, topx.length - 1)] || 1) < 0.2 ? 'accent' : skin;
    if (m < 1 || m >= 4) return c.visor && z > c2 - 0.1 ? 'trim' : skin; const f = roof(z) - deck(z); if (f < 0.11) return c.visor && z > 0 ? 'trim' : skin; if (Math.abs(z - pil) < 0.045) return 'trim'; if (z < lerp(c2, c3, c.sedan ? 0.44 : 0.32)) return skin; return 'glass';
  }); for (const k in gc) add(k, gc[k]);
  const box = (k, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => { const g = hi && Math.min(w, h, d) > 0.012 ? new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.38) : new THREE.BoxGeometry(w, h, d); g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))).translate(x, y, z); add(k, g); };
  const ball = (k, a, b, d, x, y, z, ry = 0) => add(k, new THREE.SphereGeometry(1, hi ? 32 : 12, hi ? 20 : 8).scale(a, b, d).rotateY(ry).translate(x, y, z)), ring = (k, r, t, x, y, z) => add(k, new THREE.TorusGeometry(r, t, hi ? 10 : 6, hi ? 40 : 18).translate(x, y, z));
  // window surround, wipers, side windows' lower trim
  for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= 12; i++) { const z = lerp(c0 - 0.12, lerp(c2, c3, 0.36), i / 12); const b = deck(z) - 0.1, y = lerp(b, Math.max(roof(z), deck(z) - 0.02), 0.12); P.push([s * (cabW(y) + 0.004), y + 0.012, z]); } tube(c.sedan && c.face !== 'wide' ? 'chrome' : 'trim', P, 0.009); }
  // dark underbody closes the wheel arches
  box('trim', c.W * 0.6, 0.5, c.L * 0.84, 0, c.low + 0.29, 0); box('trim', c.W * 0.84, 0.05, c.wb + c.R, 0, c.low + 0.03, c.off);
  // ---- face
  const panel = (k, e, u, v, o, n = hi ? 24 : 10) => strip(k, n, hi ? 12 : 5, (t, r) => end(e, lerp(u(t)[0], u(t)[1], r), lerp(v[0], v[1], t), o)), rim = (e, u, v, r, k = 'chrome', o = 0.014) => { const P = [], n = 14; for (let i = 0; i <= n; i++) P.push(end(e, u(i / n)[1], lerp(v[0], v[1], i / n), o)); for (let i = n; i >= 0; i--) P.push(end(e, u(i / n)[0], lerp(v[0], v[1], i / n), o)); tube(k, P, r, true, hi ? 110 : 44); };
  const bars = (k, e, u, v, n, r = 0.005, o = 0.016) => { for (let i = 1; i < n; i++) { const t = i / n, a = u(t); tube(k, [0, 0.33, 0.66, 1].map((q) => end(e, lerp(a[0], a[1], q), lerp(v[0], v[1], t), o)), r, false, 6); } }, slats = (k, e, u, v, n, r = 0.006, o = 0.016) => { for (let i = 1; i < n; i++) tube(k, [0.03, 0.35, 0.65, 0.97].map((t) => { const a = u(t); return end(e, lerp(a[0], a[1], i / n), lerp(v[0], v[1], t), o); }), r, false, 6); };
  const rr = (a, b, q = 0.16) => (t) => { const k = Math.min(1, Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, 1 - Math.min(t, 1 - t) / q), 2)))), m = (a + b) / 2, h = ((b - a) / 2) * (0.72 + 0.28 * k); return [m - h, m + h]; }, both = (fn) => { fn(1); fn(-1); }, flip = (f, s) => (t) => (s > 0 ? f(t) : [-f(t)[1], -f(t)[0]]);
  const grille = (u, v, k, n, o = {}) => { panel('trim', 1, u, v, 0.01); if (o.slats) slats(o.slats, 1, u, v, n, o.r); else bars(o.bar || 'trim', 1, u, v, n, o.r || 0.004); rim(1, u, v, o.t || 0.009, k); };
  if (c.face === 'arch') { const u = (t) => { const h = (0.17 + 0.07 * Math.sin(t * 2.3)) * Math.sqrt(Math.max(0.02, 1 - Math.pow(t, 7))); return [-h, h]; }; grille(u, [0.1, 0.93], 'chrome', 10, { slats: 'chrome', r: 0.0035, t: 0.014 }); both((s) => { const f = flip(rr(0.34, 0.88), s); panel('trim', 1, f, [0.1, 0.5], 0.01); bars('trim', 1, f, [0.1, 0.5], 6); rim(1, f, [0.1, 0.5], 0.006, 'trim'); }); }
  else if (c.face === 'twin') { both((s) => grille(flip((t) => { const q = rr(0.025, 0.225, 0.2)(t); return [q[0], q[1]]; }, s), [0.3, 0.93], 'chrome', 8, { slats: 'chrome', r: 0.005, t: 0.012 })); both((s) => { const f = flip(rr(0.5, 0.92), s); panel('trim', 1, f, [0.1, 0.45], 0.01); bars('trim', 1, f, [0.1, 0.45], 5); }); panel('trim', 1, rr(-0.42, 0.42), [0.05, 0.24], 0.01); }
  else if (c.face === 'slats') { grille((t) => { const h = 0.36 + 0.12 * (1 - t); return [-h, h]; }, [0.3, 0.86], 'chrome', 15, { slats: 'chrome', r: 0.007, t: 0.011 }); both((s) => { const f = flip(rr(0.55, 0.93), s); panel('trim', 1, f, [0.08, 0.4], 0.01); bars('trim', 1, f, [0.08, 0.4], 4); }); }
  else if (c.face === 'bars') { grille(rr(-0.42, 0.42, 0.12), [0.3, 0.88], 'chrome', 8, { bar: 'chrome', r: 0.006, t: 0.011 }); both((s) => panel('trim', 1, flip(rr(0.52, 0.9), s), [0.08, 0.34], 0.01)); }
  else if (c.face === 'oval') { grille((t) => { const h = 0.44 * Math.sqrt(Math.max(0.02, 1 - Math.pow(Math.abs(t * 2 - 1), 2.4))); return [-h, h]; }, [0.2, 0.74], 'chrome', 9, { bar: 'chrome', r: 0.004, t: 0.012 }); both((s) => panel('trim', 1, flip(rr(0.58, 0.9), s), [0.1, 0.42], 0.01)); }
  else if (c.face === 'wedge') { both((s) => { const f = flip((t) => [0.2 + 0.16 * Math.abs(t - 0.4), 0.95 - 0.1 * t], s); panel('trim', 1, f, [0.06, 0.62], 0.01); bars('trim', 1, f, [0.06, 0.62], 7); rim(1, f, [0.06, 0.62], 0.008, 'trim'); }); panel('trim', 1, (t) => [-0.2 + 0.1 * t, 0.2 - 0.1 * t], [0.04, 0.3], 0.01); }
  else if (c.face === 'duct') { both((s) => { const f = flip(rr(0.48, 0.93), s); panel('trim', 1, f, [0.08, 0.42], 0.01); bars('trim', 1, f, [0.08, 0.42], 5); }); panel('trim', 1, rr(-0.36, 0.36), [0.08, 0.3], 0.01); }
  else { const f = (t) => { const h = (c.sedan ? 0.6 : 0.52) + 0.16 * (1 - t); return [-h, h]; }, v = c.sedan ? [0.28, 0.8] : [0.1, c.face === 'wide' ? 0.6 : 0.5]; grille(f, v, 'trim', c.sedan ? 9 : 8, { bar: 'trim', r: 0.006 }); if (c.sedan) panel('trim', 1, rr(-0.8, 0.8), [0.06, 0.2], 0.01); }
  // front splitter, canards, skirts
  tag = 'splitter'; strip('trim', hi ? 30 : 12, 2, (t, r) => { const u = t * 2 - 1, z = hl - 0.02 - 0.32 * Math.pow(Math.abs(u), 2.6); return [u * hw * 0.93, c.low + 0.035 - r * 0.02, z + lerp(0.1, -0.2, r)]; }); tag = '';
  if (c.scoop) for (const s of [-1, 1]) { const pt = (a, r, o) => { const u = Math.cos(a) * r * (1 - 0.18 * Math.sin(a)), v = Math.sin(a) * r, z = scz + u * 0.27, sy = 0.52 + u * 0.1 + v * 0.155; return side(s, z, lerp(Y(z, 0.97, 0), Y(z, 0.97, 1), sy), o); }; strip('trim', hi ? 48 : 20, hi ? 8 : 4, (t, r) => pt(t * 6.2832, r, 0.004)); const P = []; for (let i = 0; i < 28; i++) P.push(pt((i / 28) * 6.2832, 1, 0.003)); tube(c.cline ? 'chrome' : 'trim', P, 0.006, true, hi ? 84 : 30); for (let i = -1; i <= 1; i++) tube('trim', [-0.7, 0, 0.7].map((q) => { const z = scz + q * 0.27 * 0.9; return side(s, z, lerp(Y(z, 0.97, 0), Y(z, 0.97, 1), 0.52 + q * 0.09 + i * 0.07), 0.014); }), 0.005, false, 6); }
  for (const s of [-1, 1]) {
    // ---- lamps
    const L = (k, a, b, v0, v1, o, n = hi ? 26 : 12) => strip(k, n, hi ? 6 : 3, (t, r) => { const q = lerp(a, b, t), sx = lerp(0.5, 0.9, q), z = lerp(hl - 0.1, hl - 0.62, q), h = 0.085 * Math.sqrt(Math.max(0.01, Math.sin(Math.PI * (0.06 + 0.88 * q)))); return top(z + lerp(v0, v1, r) * 0.05, s * (sx - lerp(v0, v1, r) * h), o); });
    const lens = (q, v, r) => { const sx = lerp(0.5, 0.9, q), z = lerp(hl - 0.1, hl - 0.62, q), p = top(z + v * 0.05, s * (sx - v * 0.085), 0); ball('chrome', r, r * 0.7, r, p[0], p[1] - r * 0.12, p[2] + r * 0.2); ball('head', r * 0.62, r * 0.55, r * 0.62, p[0], p[1] + r * 0.16, p[2] + r * 0.42); };
    if (c.light === 'quad') { L('trim', 0, 0.86, -0.75, 0.75, 0.007); for (let i = 0; i < 4; i++) L('head', 0.08 + i * 0.19, 0.22 + i * 0.19, -0.42, 0.42, 0.013, 4); }
    else if (c.light === 'blade') { L('trim', 0, 1, -0.8, 0.8, 0.007); L('head', 0.05, 0.97, -0.66, -0.36, 0.013); lens(0.3, 0.28, 0.034); lens(0.52, 0.26, 0.031); }
    else if (c.light === 'y') { L('trim', 0.02, 0.8, -0.95, 0.95, 0.007); L('head', 0.05, 0.4, -0.13, 0.13, 0.013); const arm = (e) => strip('head', 10, 2, (t, r) => { const q = lerp(0.38, 0.72, t), v = e * lerp(0.05, 0.75, t) + (r - 0.5) * 0.24, h = 0.085, z = lerp(hl - 0.1, hl - 0.62, q); return top(z + v * 0.05, s * (lerp(0.5, 0.9, q) - v * h), 0.013); }); arm(1); arm(-1); }
    else if (c.light === 'round') { const p = top(hl - 0.42, s * 0.76, 0), r = 0.125; ball('trim', r * 1.06, r * 0.98, r * 1.25, p[0], p[1] - 0.03, p[2] + 0.02); ring('chrome', r * 0.93, 0.01, p[0], p[1] - 0.02, p[2] + 0.115); for (const [a, b] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) ball('head', 0.024, 0.024, 0.02, p[0] + a * 0.045, p[1] - 0.012 + b * 0.04, p[2] + 0.145); }
    else { // sedans: the lamp wraps from the face round to the wing
      const v0 = 0.62, wrap = (k, a, b, h0, h1, o, n = hi ? 24 : 12) => strip(k, n, hi ? 5 : 3, (t, r) => { const q = lerp(a, b, t), v = lerp(h0, h1, r); if (q < 0.6) return end(1, s * lerp(0.4, 1, q / 0.6), v0 + v * 0.27, o); const z = hl - ((q - 0.6) / 0.4) * 0.38, e = end(1, s, v0 + v * 0.27, 0), y = e[1] + (hl - z) * 0.1; return side(s, z, Math.min(y, Y(z, 0.95, 0.88)), o + 0.004); });
      wrap('trim', 0, 1, 0, 1, 0.012); wrap('head', 0.04, 0.96, 0.84, 0.97, 0.018); for (const u of [0.55, 0.76]) { const p = end(1, s * u, v0 + 0.115, 0.014); ring('head', 0.041, 0.006, p[0], p[1], p[2] + 0.004); ball('chrome', 0.03, 0.03, 0.018, p[0], p[1], p[2]); ball('head', 0.019, 0.019, 0.016, p[0], p[1], p[2] + 0.009); }
    }
    // tail lamps
    const tw = (k, a, b, v0, v1, o, n = hi ? 22 : 10) => strip(k, n, 3, (t, r) => { const q = lerp(a, b, t), v = lerp(v0, v1, r); if (q < 0.75) return end(-1, s * lerp(0, 1, q / 0.75), v, o); const z = -hl + ((q - 0.75) / 0.25) * 0.26, y = end(-1, s, v, 0)[1]; return side(s, z, y, o + 0.002); });
    tw('trim', 0, c.tail === 'strip' ? 1 : 0.74, 0.62, 0.88, 0.009);
    if (c.tail === 'strip') { tw('tail', 0, 0.97, 0.745, 0.785, 0.016); tw('tail', 0.52, 0.97, 0.66, 0.685, 0.016); }
    else if (c.tail === 'rings') for (const u of [0.56, 0.82]) { const p = end(-1, s * u, 0.745, 0.012), r = 0.062; ring('tail', r, 0.012, ...p); ball('tail', r * 0.42, r * 0.42, 0.014, p[0], p[1], p[2] - 0.004); ring('chrome', r * 1.28, 0.006, ...p); }
    else if (c.tail === 'y') for (let i = 0; i < 3; i++) { const u = 0.42 + i * 0.17; tube('tail', [end(-1, s * u, 0.86, 0.018), end(-1, s * (u + 0.07), 0.75, 0.018), end(-1, s * u, 0.64, 0.018)], 0.011, false, 10); }
    else { tw('tail', 0.34, 0.96, 0.8, 0.85, 0.016); tw('tail', 0.34, 0.38, 0.66, 0.82, 0.016, 3); tw('tail', 0.4, 0.92, 0.66, 0.69, 0.016); }
    // mirrors on stalks, door handle, skirts, exhausts
    const mz = lerp(c0, c1, 0.5), my = deck(mz) + 0.15, mx = s * (hw + 0.05); tag = s > 0 ? 'mirrorL' : 'mirrorR'; ball(c.cline || c.visor ? 'trim' : 'paint', 0.115, 0.065, 0.075, mx, my, mz); box('chrome', 0.17, 0.085, 0.006, mx, my, mz - 0.07); box('trim', 0.16, 0.018, 0.04, s * (hw * 0.93), my - 0.06, mz + 0.01, 0, 0, s * 0.35); tag = '';
    strip('trim', 14, 3, (t, r) => { const z = lerp(wz[0] - ar - 0.02, wz[1] + ar + 0.02, t); return [s * (hw * 0.93 + 0.035 * Math.sin(r * 1.57)), c.low + 0.1 - r * 0.075, z]; }); const hz = c.sedan ? [0.02, -0.98] : [c2 + 0.28]; for (const z of hz) { const y = Y(z, 0.97, 0.76), P = [side(s, z + 0.09, y, 0.004), side(s, z, y, 0.02), side(s, z - 0.09, y, 0.004)]; tube(c.sedan ? 'chrome' : 'trim', P, 0.0095); }
    const ex = c.tail === 'rings' || c.sedan ? [0.46, 0.6] : c.scoop ? [0.12] : [0.52], ey = bottom(-hl) + (c.scoop && c.tail !== 'rings' ? 0.11 : 0.045); for (const q of ex) { const r = c.scoop && c.tail !== 'rings' ? 0.06 : 0.047; add('chrome', new THREE.CylinderGeometry(r, r, 0.2, hi ? 28 : 12, 1, true).rotateX(Math.PI / 2).translate(s * hw * q, ey, -hl - 0.02)); add('trim', new THREE.CircleGeometry(r * 0.95, 16).rotateY(Math.PI).translate(s * hw * q, ey, -hl - 0.06)); }
    if (c.ducts && !c.scoop) { const z = c.sedan ? wz[0] - ar - 0.12 : wz[0] - ar - 0.14; strip('trim', 6, 3, (t, r) => side(s, z - 0.13 * r - 0.05 * t, lerp(0.42, 0.66, t), 0.006)); tube('chrome', [0, 0.5, 1].map((t) => side(s, z - 0.05 * t, lerp(0.42, 0.66, t), 0.011)), 0.006, false, 6); }
    if (c.cline) { const P = []; for (const [z, y] of [[c0 - 0.02, 0], [c1 + 0.3, 1], [c1, 1], [lerp(c1, c2, 0.5), 1], [c2, 1], [c2 - 0.32, 1]]) { const yy = y ? roof(z) - 0.035 : deck(z) + 0.01; P.push([s * (cabW(yy) + (y ? -0.03 : 0.01)), yy + (y ? 0.012 : 0), z]); } for (const y of [0.84, 0.72, 0.58, 0.44, 0.32]) P.push(side(s, split(y) + 0.02, y, 0.012)); P.push(side(s, split(0.24) + 0.05, 0.24, 0.012)); tube('chrome', P, 0.017, false, hi ? 90 : 34); }
  }
  // tail: plate, diffuser, wing
  box('chrome', 0.46, 0.1, 0.02, ...end(-1, 0, 0.42, 0.012)); panel('trim', -1, rr(-0.8, 0.8, 0.3), [-0.02, 0.3], 0.012); for (let i = -3; i <= 3; i++) box('trim', 0.012, 0.09, 0.4, i * 0.17, bottom(-hl) + 0.02, -hl + 0.2, 0.3);
  if (c.wing > 0.3) { tag = 'wing'; const wy = deck(-hl + 0.3) + (c.rally ? 0.34 : 0.25), wq = -hl + 0.18, wk = c.accent ? 'accent' : c.rally ? 'paint' : 'trim'; strip(wk, hi ? 24 : 10, hi ? 12 : 6, (t, r) => { const u = t * 2 - 1, a = r * 6.2832, th = 0.017 * (0.5 + 0.5 * Math.cos(a)) + 0.006; return [u * c.W * 0.43, wy + Math.sin(a) * th + 0.03 * (1 - u * u) + Math.cos(a) * -0.022, wq + Math.cos(a) * 0.15]; }); for (const s of [-1, 1]) { box('trim', 0.022, wy - deck(-hl + 0.3) + 0.08, 0.15, s * hw * 0.52, (wy + deck(-hl + 0.3)) / 2 + 0.01, wq + 0.05, 0.16); box(wk, 0.014, 0.13, 0.34, s * c.W * 0.43, wy, wq); } tag = ''; }
  else if (c.wing) strip(c.cline ? 'accent' : 'paint', hi ? 24 : 10, 4, (t, r) => { const u = (t * 2 - 1) * 0.86, p = top(-hl + 0.02 + r * 0.24, u, 0.006); return [p[0], p[1] + 0.055 * Math.pow(1 - r, 1.6), p[2] - 0.05 * Math.pow(1 - r, 2)]; });
  if (c.louver) for (let i = 0; i < 7; i++) { const z = lerp(c2 - 0.25, c3 + 0.22, i / 6), y = roof(z); box('trim', hw * lerp(0.95, 0.8, i / 6), 0.014, 0.1, 0, y + 0.03, z, 0.05); }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = wz[0] - 0.02 - i * 0.05; tube('trim', [0.34, 0.46, 0.58].map((q) => top(z - q * 0.12, s * q, 0.004)), 0.007, false, 4); }
  if (hi) { for (const s of [-1, 1]) { const z0 = lerp(c0, c1, 0.12); add('trim', new THREE.CylinderGeometry(0.007, 0.009, hw * 0.78, 6).rotateZ(Math.PI / 2 - 0.12).translate(s * hw * 0.32 - 0.1, roof(z0) + 0.04, z0 + 0.03)); } ring('chrome', 0.036, 0.007, ...top(hl - 0.05, 0.001, 0.012)); ring('chrome', 0.036, 0.007, ...end(-1, 0, 0.92, 0.014)); add('trim', new THREE.SphereGeometry(0.05, 14, 8).scale(0.45, 0.8, 1.7).translate(0, c.H + 0.03, lerp(c1, c2, 0.9))); }
  if (c.rally) { box('trim', 0.4, 0.1, 0.35, 0, c.H + 0.04, c1 - 0.15); for (const x of [-0.42, -0.14, 0.14, 0.42]) { ball('trim', 0.12, 0.12, 0.08, x, deck(hl - 0.1) + 0.02, hl + 0.05); ball('head', 0.1, 0.1, 0.05, x, deck(hl - 0.1) + 0.02, hl + 0.1); } }
  const g = {}; for (const k in parts) { if (!parts[k].length) continue; const tags = []; let at = 0; for (const p of parts[k]) { const n = p.attributes.position.count; if (p.userData.tag) tags.push([p.userData.tag, at, n]); at += n; p.userData = {}; } g[k] = mergeGeometries(parts[k].map((p) => { for (const a of Object.keys(p.attributes)) if (!['position', 'normal', 'uv'].includes(a)) p.deleteAttribute(a); return p; })); g[k].setAttribute('dmg', new THREE.BufferAttribute(new Float32Array(g[k].attributes.position.count), 1)); g[k].userData = { tags }; }
  g.wheel = wheel(c, hi); g.caliper = caliper(c); return g;
}
function caliper(c) { const r = c.R * 0.73 * 0.72, g = new THREE.TorusGeometry(r, 0.036, 8, 14, 1.1).rotateY(Math.PI / 2).scale(1.7, 1, 1); return g.rotateX(-2.6).translate(c.tw * 0.1, 0, 0); }
function wheel(c, hi) {
  const R = c.R, w = c.tw, P = [], col = (g, h) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(h); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); P.push(g); };
  const rr = R * 0.73, V = (x, y) => new THREE.Vector2(x, y), lathe = (p) => new THREE.LatheGeometry(p, hi ? 72 : 26).rotateZ(-Math.PI / 2);
  col(lathe([V(rr, -w / 2), V(R * 0.9, -w / 2 - 0.008), V(R * 0.985, -w * 0.4), V(R, -w * 0.25), V(R, w * 0.25), V(R * 0.985, w * 0.4), V(R * 0.9, w / 2 + 0.008), V(rr, w / 2)]), 0x0b0b0c);
  const rim = rimColour(c);
  col(lathe([V(rr * 0.9, -w * 0.4), V(rr * 0.93, w * 0.1), V(rr * 0.97, w * 0.42), V(rr * 1.02, w * 0.5), V(rr * 1.0, w * 0.44)]), rim); // barrel
  col(new THREE.CylinderGeometry(rr * 0.74, rr * 0.74, 0.03, 26).rotateZ(Math.PI / 2).translate(w * 0.05, 0, 0), 0x55585c);
  col(new THREE.CylinderGeometry(rr * 0.2, rr * 0.24, 0.07, 14).rotateZ(-Math.PI / 2).translate(w * 0.36, 0, 0), rim);
  if (hi) { // tread blocks, sidewall ribs, drilled disc, caliper and wheel nuts
    for (let i = 0; i < 46; i++) for (const s of [-1, 0, 1]) col(new THREE.BoxGeometry(w * 0.24, 0.012, (R * 6.283) / 46 * 0.72).rotateY(s * 0.35).translate(s * w * 0.29, R + 0.001, 0).rotateX(((i + (s ? 0.5 : 0)) / 46) * 6.2832), 0x0d0d0e);
    for (const q of [0.8, 0.86]) col(new THREE.TorusGeometry(R * q, 0.004, 5, 60).rotateY(Math.PI / 2).translate(w / 2 + 0.004, 0, 0), 0x151516);
    for (let i = 0; i < 24; i++) col(new THREE.CylinderGeometry(0.007, 0.007, 0.036, 6).rotateZ(Math.PI / 2).translate(w * 0.05, rr * (i % 2 ? 0.6 : 0.48), 0).rotateX((i / 24) * 6.2832), 0x0c0c0c);
    for (let i = 0; i < 5; i++) col(new THREE.CylinderGeometry(0.013, 0.013, 0.03, 6).rotateZ(Math.PI / 2).translate(w * 0.4, rr * 0.135, 0).rotateX((i / 5) * 6.2832), 0xd0d4d8);
    col(new THREE.TorusGeometry(rr * 1.0, 0.009, 8, 72).rotateY(Math.PI / 2).translate(w * 0.47, 0, 0), 0xc9cdd2);
  }
  const spoke = (a0, a1, w0, w1, r1 = 0.97, h = rim) => { const P = [], n = 6, C = []; for (let i = 0; i <= n; i++) { const t = i / n, r = rr * lerp(0.17, r1, t), a = lerp(a0, a1, t), wd = lerp(w0, w1, t) * rr * 0.5, x = w * lerp(0.27, 0.45, Math.pow(t, 1.7)), th = lerp(0.05, 0.022, t); C.push([[x, -wd * 0.72, r, a], [x, wd * 0.72, r, a], [x - th, wd, r, a], [x - th, -wd, r, a]].map(([X, o, q, b]) => [X, q * Math.cos(b) - o * Math.sin(b), q * Math.sin(b) + o * Math.cos(b)])); } for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const A = C[i][k], B = C[i][(k + 1) % 4], D = C[i + 1][k], E = C[i + 1][(k + 1) % 4]; P.push(...A, ...D, ...B, ...B, ...D, ...E); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2)); g.computeVertexNormals(); col(g, h); };
  const T2 = 6.2832; if (c.rim === 'y') for (let i = 0; i < 7; i++) { const a = (i / 7) * T2; spoke(a, a, 0.16, 0.12, 0.55); spoke(a - 0.03, a - 0.2, 0.1, 0.085); spoke(a + 0.03, a + 0.2, 0.1, 0.085); } else if (c.rim === 'mesh') for (let i = 0; i < 12; i++) { const a = (i / 12) * T2; spoke(a, a + 0.28, 0.07, 0.065); spoke(a, a - 0.28, 0.07, 0.065); } else if (c.rim === 'turbine') for (let i = 0; i < 14; i++) { const a = (i / 14) * T2; spoke(a, a + 0.34, 0.075, 0.15); } else for (let i = 0; i < 5; i++) { const a = (i / 5) * T2; spoke(a - 0.13, a - 0.115, 0.13, 0.14); spoke(a + 0.13, a + 0.115, 0.13, 0.14); }
  const n = 0; for (let i = 0; i < n; i++) { const g = new THREE.BoxGeometry(0.035, rr * 0.86, n > 8 ? 0.028 : 0.062), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const o = p.getY(k) > 0; p.setX(k, p.getX(k) + (o ? 0.03 : 0)); if (!o) p.setZ(k, p.getZ(k) * 1.5); } g.computeVertexNormals(); col(g.translate(w * 0.36, rr * 0.55, 0).rotateX((i / n) * 6.2832), rim); }
  return mergeGeometries(P);
}
// Panel gaps, drawn once per car and used to darken the paint like baked ambient occlusion
function panels(c) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const g = cv.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 256);
  const X = (z) => ((z + c.L / 2) / c.L) * 1024, Y = (y) => 256 - ((y - 0.1) / 1.1) * 256;
  const gr = g.createLinearGradient(0, Y(0.42), 0, Y(0.1)); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,12,16,.6)'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = 'rgba(8,8,10,.9)'; g.lineWidth = 3; const line = (...p) => { g.beginPath(); p.forEach(([z, y], i) => (i ? g.lineTo(X(z), Y(y)) : g.moveTo(X(z), Y(y)))); g.stroke(); };
  const f = c.cabin[0] - 0.15, b = c.sedan ? -0.12 : c.cabin[2] - 0.05;
  line([f, 1.0], [f - 0.02, 0.5], [f - 0.12, 0.27], [b, 0.27], [b, 1.0]); if (c.sedan) line([b, 0.27], [-0.85, 0.27], [-1.08, 0.6], [-1.15, 1.0]);
  g.fillStyle = 'rgba(8,8,10,.85)'; for (const z of [c.cabin[0] + 0.02, c.cabin[3] - 0.05]) g.fillRect(X(z), Y(1.2), 3, Y(0.8) - Y(1.2));
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const rimColour = (c) => (c.rally ? 0xc79a3a : c.rim === 'mesh' || c.rim === 'five' ? 0xb4b9bf : c.rim === 'y' && c.sedan ? 0x8b9198 : 0x3b3e43);
const cache = {};
// Crash damage: `dmg` is stored per vertex and strips paint to scratched metal, cracks glass and kills lamps
function damaged(s, key) {
  s.vertexShader = 'attribute float dmg; varying float vDmg; varying vec3 vOP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vDmg = dmg; vOP = position;');
  s.fragmentShader = `varying float vDmg; varying vec3 vOP; float gD;
    float dh( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
    float dn( vec3 p ){ vec3 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( mix( dh(i), dh(i+vec3(1,0,0)), f.x ), mix( dh(i+vec3(0,1,0)), dh(i+vec3(1,1,0)), f.x ), f.y ), mix( mix( dh(i+vec3(0,0,1)), dh(i+vec3(1,0,1)), f.x ), mix( dh(i+vec3(0,1,1)), dh(i+vec3(1,1,1)), f.x ), f.y ), f.z ); }
  ` + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
    gD = 0.;
    if( vDmg > .01 ){ float chip = dn( vOP * 26. ) * .6 + dn( vOP * 70. ) * .4, scr = dn( vec3( vOP.x * 9., vOP.y * 150., vOP.z * 9. ) );
      float bare = vDmg - chip * 1.15 - .1, web = smoothstep( .035, .008, abs( dn( vOP * 9. ) - .5 ) ) * smoothstep( .1, .3, vDmg ), rake = smoothstep( .8, .86, dn( vec3( vOP.x * 5. + vOP.y * 60., vOP.y * 95., vOP.z * 5. ) ) ) * smoothstep( .02, .16, vDmg );
      float primer = smoothstep( -.13, -.03, bare ) * smoothstep( .1, .02, bare ); gD = max( smoothstep( .0, .1, bare ), max( smoothstep( .72, .82, scr ) * smoothstep( .03, .2, vDmg ), rake ) );
      ${key === 'cglass' ? 'diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .5, .56, .6 ), min( web + smoothstep( .68, .8, scr ) * smoothstep( .05, .3, vDmg ) * .5 + gD * .3, 1. ) );'
      : 'diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( .06 ), vec3( .34, .35, .37 ), dn( vOP * 40. + 7. ) ), gD ) * ( 1. - .45 * vDmg ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .42, .41, .39 ), primer * .75 );'} }`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix( roughnessFactor, .58, gD );')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= 1. - smoothstep( .25, .5, vDmg );')
    .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\n material.clearcoat *= 1. - gD;\n#endif');
}
const wob = (x, y, z) => { const s = Math.sin(x * 12.9 + y * 7.3 + z * 9.1) + Math.sin(x * 5.1 - y * 11.7 + z * 6.3 + 1.3) + Math.sin(z * 17.3 + x * 3.7 + 4.1); return s / 3; };
const LOOSE = { mirrorL: ['side', 7e3], mirrorR: ['side', 7e3], wing: ['rear', 32e3], splitter: ['front', 24e3] };
// Take a part off the car: its triangles move into a mesh of their own, and what is left behind folds away to nothing
function tear(self, name) {
  self.gone.add(name); const out = []; for (const m of self.panels) for (const [t, at, n] of m.userData.src.userData.tags || []) if (t === name) {
    if (!m.userData.own) { m.geometry = m.geometry.clone(); m.userData.own = true; } const g = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv', 'dmg']) { const a = m.geometry.attributes[k]; g.setAttribute(k, new THREE.BufferAttribute(a.array.slice(at * a.itemSize, (at + n) * a.itemSize), a.itemSize)); } out.push([g, m.material]); m.geometry.attributes.position.array.fill(0, at * 3, (at + n) * 3); m.geometry.attributes.position.needsUpdate = true;
  }
  if (out.length) self.loose.push({ name, out });
}
// Push the bodywork in around a contact point (car space). Each car gets its own mesh on its first hit.
function dent(self, px, py, pz, nx, nz, speed, tall) {
  const hit = crush(self.spec.mass, speed, nz, tall), depth = Math.min(0.5, hit.depth), R = tall === 2 ? clamp(0.34 + depth * 0.9, 0.34, 0.8) : clamp(0.42 + depth * 1.5, 0.42, 1.15); if (depth < 0.025) return 0; let sum = 0; if (self.isFar) self.far(false);
  const zone = hit.zone === 'side' ? (nx < 0 ? 'left' : 'right') : hit.zone; self.zones[zone] += hit.E; self.worst = Math.max(self.worst, hit.E);
  for (const k in LOOSE) if (!self.gone.has(k) && hit.E > LOOSE[k][1] * (LOOSE[k][0] === 'side' && Math.abs(pz - 0.6) > 1.3 ? 4 : 1) && (LOOSE[k][0] === 'side' ? zone === (k === 'mirrorL' ? 'left' : 'right') : zone === LOOSE[k][0])) tear(self, k);
  for (const m of self.panels) {
    if (!m.userData.own) { m.geometry = m.geometry.clone(); m.userData.own = true; }
    const g = m.geometry, P = g.attributes.position, D = g.attributes.dmg, N = g.attributes.normal, p = P.array, d = D.array, touched = new Set();
    for (let i = 0; i < P.count; i++) {
      const o = i * 3, dx = p[o] - px, dy = (p[o + 1] - py) * (tall ? 0.45 : 1), dz = p[o + 2] - pz, q = (dx * dx + dy * dy + dz * dz) / (R * R); if (q >= 1) continue;
      const w = (1 - q) * (1 - q), c = wob(p[o], p[o + 1], p[o + 2]), a = depth * w * (1 + c * 0.55) * (1 - d[i] * 0.75);
      p[o] += nx * a + c * depth * w * 0.1; p[o + 1] += c * depth * w * 0.22; p[o + 2] += nz * a; d[i] = Math.min(1, d[i] + w * (0.12 + depth * 2.6)); sum += d[i]; touched.add((i / 3) | 0);
    }
    for (const t of touched) { // creased panels: bend normals toward the new facets
      const o = t * 9, ax = p[o + 3] - p[o], ay = p[o + 4] - p[o + 1], az = p[o + 5] - p[o + 2], bx = p[o + 6] - p[o], by = p[o + 7] - p[o + 1], bz = p[o + 8] - p[o + 2];
      let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
      for (let k = 0; k < 3; k++) { const i = t * 3 + k, e = Math.min(0.85, d[i] * 1.3), s = N.getX(i) * x + N.getY(i) * y + N.getZ(i) * z < 0 ? -1 : 1; const X = lerp(N.getX(i), x * s, e), Y = lerp(N.getY(i), y * s, e), Z = lerp(N.getZ(i), z * s, e), L = Math.hypot(X, Y, Z) || 1; N.setXYZ(i, X / L, Y / L, Z / L); }
    }
    if (touched.size) P.needsUpdate = D.needsUpdate = N.needsUpdate = true;
  }
  for (const m of self.panels) if (m.userData.own && (m.userData.p === 'head' || m.userData.p === 'tail')) for (const side of [1, -1]) { // a lamp goes out once its glass is crushed
    const P = m.geometry.attributes.position, D = m.geometry.attributes.dmg; let t = 0, n = 0; for (let i = 0; i < P.count; i += 3) if (m.userData.src.attributes.position.getX(i) * side > 0.3) { t += D.getX(i); n++; } if (n && t / n > 0.36) self.dead[m.userData.p + side] = true; }
  self.damage = Math.min(1, self.damage + hit.E / 9e5); return depth;
}
// `mask` writes alpha 0 so the motion blur can leave the player's car sharp
const masked = (key, extra, own) => (s) => { if (own) s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.a = 0.;'); extra && extra(s);
  s.fragmentShader = 'uniform samplerCube tDyn; uniform float uDyn;\n' + s.fragmentShader.replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
    float dy = uDyn * smoothstep( 55., 18., length( vViewPosition ) ); if( dy > .01 ){ vec3 rw = inverseTransformDirection( reflect( - geometryViewDir, normal ), viewMatrix ); radiance = mix( radiance, textureLod( tDyn, rw, sqrt( material.roughness ) * 5. ).rgb, dy );
    #ifdef USE_CLEARCOAT
      vec3 rc = inverseTransformDirection( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix ); clearcoatRadiance = mix( clearcoatRadiance, textureLod( tDyn, rc, .6 ).rgb, dy );
    #endif
    }`); };
// What throws the car's shadow: the light model of the body with plain wheels, a little smaller so it never shades the paint. Not visible itself.
const unseen = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide });
function shade(c) {
  const k = c.id + 'S'; if (!cache[k]) { const l = cache[c.id + 'L'] || (cache[c.id + 'L'] = buildCar(c, 0)), P = []; const plain = (g) => { const o = new THREE.BufferGeometry(); o.setAttribute('position', g.attributes.position); return o; };
    for (const p of ['paint', 'accent', 'glass']) if (l[p]) P.push(plain(l[p])); const g = mergeGeometries(P); g.translate(0, -c.R, 0).scale(0.965, 0.97, 0.985).translate(0, c.R, 0);
    const W = []; for (const z of [c.wb / 2 + c.off, -c.wb / 2 + c.off]) for (const s of [1, -1]) W.push(plain(new THREE.CylinderGeometry(c.R * 0.95, c.R * 0.95, c.tw * 0.8, 16).rotateZ(Math.PI / 2).translate(s * (c.W / 2 - c.tw / 2 - 0.02), c.R, z).toNonIndexed())); cache[k] = mergeGeometries([g, ...W]); }
  const m = new THREE.Mesh(cache[k], unseen); m.castShadow = true; m.renderOrder = -1; return m;
}
export const cars = new Set(); // every car model that is in use
export function makeCar(c, color, { player = false, fancy = true, hi = false } = {}) {
  const ck = c.id + (hi ? 'H' : ''), g = cache[ck] || (cache[ck] = { ...buildCar(c, hi ? 2 : 1), map: panels(c) }), k = player ? 'P' : 'A';
  const fix = (m, key, ex) => { const f = key === 'cw' ? ex : (s) => { ex && ex(s); damaged(s, key); }; return patch(m, masked(key, f, player), key + k); };
  const flake = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor *= 1. + .25 * smoothstep( 9., 2., length( vViewPosition ) ) * ( fract( sin( dot( floor( vOP * 420. ), vec3( 12.9, 78.2, 37.7 ) ) ) * 4375.5 ) - .5 );'); };
  // Deeper paint: the base coat darkens towards the edges of the body like real metallic paint, the clear coat on top keeps the shine
  const coat = (s) => { flake(s); s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_fragment>', 'float flop = saturate( dot( normal, normalize( vViewPosition ) ) ); diffuseColor.rgb = pow( diffuseColor.rgb, vec3( 1.18 ) ) * mix( .5, .96, flop );\n#include <lights_physical_fragment>'); };
  const M = {
    paint: fix(fancy ? new THREE.MeshPhysicalMaterial({ color, map: g.map, metalness: 0.52, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.04, side: THREE.DoubleSide }) : new THREE.MeshStandardMaterial({ color, map: g.map, metalness: 0.4, roughness: 0.22, side: THREE.DoubleSide }), fancy ? 'paintF' : 'paint', coat),
    accent: fix(new THREE.MeshPhysicalMaterial({ color: c.accent || 0x101214, metalness: 0.5, roughness: 0.38, clearcoat: fancy ? 1 : 0, clearcoatRoughness: 0.05, side: THREE.DoubleSide }), 'accent'),
    caliper: fix(new THREE.MeshStandardMaterial({ color: c.sedan || c.cline ? 0x1a4fb0 : 0xd8b019, roughness: 0.35, metalness: 0.2 }), 'cw', () => {}),
    glass: fix(new THREE.MeshStandardMaterial({ color: 0x07090c, metalness: 0.25, roughness: 0.03, side: THREE.DoubleSide }), 'cglass'),
    trim: fix(new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: 0.5, side: THREE.DoubleSide }), 'cs'),
    chrome: fix(new THREE.MeshStandardMaterial({ color: 0xc8ccd0, roughness: 0.18, metalness: 1, side: THREE.DoubleSide }), 'cglass'),
    kit: fix(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.48, side: THREE.DoubleSide }), 'cs'),
    head: fix(new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdfeaff, emissiveIntensity: 3, roughness: 0.2, side: THREE.DoubleSide }), 'cs'),
    tail: fix(new THREE.MeshStandardMaterial({ color: 0x5a0508, emissive: 0xff1408, emissiveIntensity: 1, roughness: 0.25, side: THREE.DoubleSide }), 'cs'),
    wheel: fix(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.4, side: THREE.DoubleSide }), 'cw', (s) => { s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'float lm = smoothstep( .01, .06, vColor.r ); float roughnessFactor = mix( .85, .32, lm );').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = .8 * lm;'); }),
  };
  const root = new THREE.Group(); root.rotation.order = 'YXZ'; const body = new THREE.Group(), wheels = [], panelsM = []; root.add(body);
  for (const p of ['paint', 'accent', 'glass', 'trim', 'chrome', 'head', 'tail']) { if (!g[p]) continue; const m = new THREE.Mesh(g[p], M[p]); m.userData.p = p; m.receiveShadow = p === 'paint'; m.userData.src = g[p]; body.add(m); panelsM.push(m); }
  for (const z of [c.wb / 2 + c.off, -c.wb / 2 + c.off]) for (const s of [1, -1]) {
    const st = new THREE.Group(), sp = new THREE.Group(), m = new THREE.Mesh(g.wheel, M.wheel); if (s < 0) m.rotation.y = Math.PI;
    sp.add(m); st.add(sp); if (hi) { const q = new THREE.Mesh(g.caliper, M.caliper); if (s < 0) q.scale.x = -1; st.add(q); } st.position.set(s * (c.W / 2 - c.tw / 2 - 0.02), c.R, z); st.userData = { spin: sp, front: z > 0, base: c.R, s, z }; root.add(st); wheels.push(st);
  }
  body.add(shade(c));
  const self = { kitMesh: null, dead: {}, spec: c, root, body, wheels, M, panels: panelsM, damage: 0, worst: 0, zones: { front: 0, rear: 0, left: 0, right: 0 }, gone: new Set(), loose: [], vx: 0, vz: 0, dent(...a) { return dent(this, ...a); },
    // distant cars swap to a lighter mesh; dented panels keep their own
    far(on) { if (on === !!this.isFar) return; this.isFar = on; const l = cache[c.id + 'L'] || (cache[c.id + 'L'] = buildCar(c, 0)); for (const m of panelsM) if (!m.userData.own) { if (l[m.userData.p]) m.geometry = on ? l[m.userData.p] : m.userData.src; } },
    repair() { this.dead = {}; this.damage = this.worst = 0; this.loose.length = 0; this.gone.clear(); for (const k in this.zones) this.zones[k] = 0; for (const m of panelsM) if (m.userData.own) { m.geometry.dispose(); m.geometry = m.userData.src; m.userData.own = false; } }, dispose() { cars.delete(this); this.repair(); for (const m in M) M[m].dispose(); root.removeFromParent(); } }; cars.add(self); return self;
}
