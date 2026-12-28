// Every texture in the game is generated here from noise: albedo, normal, roughness and AO.
import * as THREE from 'three';
import { Noise, clamp, lerp, smooth, rng } from './noise.js';
const N = new Noise(77);

function tex(data, w, h, srgb) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}
function blur(src, w, h, r) {
  const tmp = new Float32Array(w * h), out = new Float32Array(w * h), k = 1 / (2 * r + 1);
  for (let y = 0; y < h; y++) {
    let s = 0; for (let i = -r; i <= r; i++) s += src[y * w + ((i + w) % w)];
    for (let x = 0; x < w; x++) { tmp[y * w + x] = s * k; s += src[y * w + ((x + r + 1) % w)] - src[y * w + ((x - r + w) % w)]; }
  }
  for (let x = 0; x < w; x++) {
    let s = 0; for (let i = -r; i <= r; i++) s += tmp[((i + h) % h) * w + x];
    for (let y = 0; y < h; y++) { out[y * w + x] = s * k; s += tmp[((y + r + 1) % h) * w + x] - tmp[((y - r + h) % h) * w + x]; }
  }
  return out;
}
// height(u,v) -> 0..1; shade(h, ao, u, v) -> [r, g, b, roughness]
function surface(w, h, height, bump, aoK, shade, extra) {
  const H = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) H[y * w + x] = height(x / w, y / h);
  const B = blur(H, w, h, Math.max(3, w >> 6));
  const alb = shade && new Uint8Array(w * h * 4), nrm = new Uint8Array(w * h * 4), orm = new Uint8Array(w * h * 4), pack = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, o = i * 4;
    let dx = (H[y * w + ((x + 1) % w)] - H[y * w + ((x + w - 1) % w)]) * bump;
    let dy = (H[((y + 1) % h) * w + x] - H[((y + h - 1) % h) * w + x]) * bump;
    if (extra) { const e = extra(x / w, y / h); dx += e[0]; dy += e[1]; }
    const l = 1 / Math.sqrt(dx * dx + dy * dy + 1);
    const ao = clamp(1 - (B[i] - H[i]) * aoK);
    const c = shade(H[i], ao, x / w, y / h);
    const nx = (-dx * l * 0.5 + 0.5) * 255, ny = (-dy * l * 0.5 + 0.5) * 255;
    nrm[o] = nx; nrm[o + 1] = ny; nrm[o + 2] = (l * 0.5 + 0.5) * 255; nrm[o + 3] = 255;
    orm[o] = ao * 255; orm[o + 1] = c[3] * 255; orm[o + 2] = 0; orm[o + 3] = 255;
    alb[o] = clamp(c[0]) * 255; alb[o + 1] = clamp(c[1]) * 255; alb[o + 2] = clamp(c[2]) * 255; alb[o + 3] = 255;
    pack[o] = nx; pack[o + 1] = ny; pack[o + 2] = c[3] * 255; pack[o + 3] = ao * 255;
  }
  return { map: tex(alb, w, h, true), normalMap: tex(nrm, w, h), orm: tex(orm, w, h), pack: tex(pack, w, h) };
}

export function makeTextures(photo) {
  const T = {};
  // Snow: wind ripples and soft lumps
  T.snow = surface(512, 512, (u, v) => {
    const w = N.fbm(u * 4, v * 4, 3, 4);
    return 0.5 + 0.35 * N.fbm(u * 8 + 3, v * 8, 5, 8) + 0.12 * Math.sin((v * 14 + w * 1.6) * Math.PI * 2) * (0.5 + w) + 0.05 * N.n(u * 128, v * 128, 128);
  }, 5, 1.6, (h, ao) => [0.9, 0.93, 0.97, clamp(0.72 - h * 0.3 + 0.12)]);
  // Rock: ridges broken by cell cracks
  T.rock = surface(512, 512, (u, v) => {
    const c = smooth(0, 0.14, N.cell(u * 7 + N.fbm(u * 6, v * 6, 3, 6) * 0.5, v * 7, 7));
    return 0.65 * N.ridged(u * 5, v * 5, 6, 5) + 0.3 * c;
  }, 9, 2.6, (h, ao) => { const k = 0.22 + h * 0.3; return [k * 1.02, k * 0.98, k * 0.95, 0.9 - h * 0.2]; });
  // Ice: two scales of fracture lines, packed with frost
  T.ice = surface(512, 512, (u, v) => {
    const wx = N.fbm(u * 5, v * 5, 4, 5) * 0.8, wy = N.fbm(u * 5 + 9, v * 5 + 4, 4, 5) * 0.8;
    const a = 1 - smooth(0, 0.035, N.cell(u * 4 + wx, v * 4 + wy, 4)), b = 1 - smooth(0, 0.05, N.cell(u * 11 + wy, v * 11 + wx, 11));
    return clamp(a * 0.8 + b * 0.35 * smooth(-0.15, 0.3, N.n(u * 3, v * 3, 3)));
  }, 1.6, 0.8, (h, ao, u, v) => [0.5 + h * 0.5, 0.7 + h * 0.3, 0.85 + h * 0.15, clamp(0.1 + h * 0.5 + 0.22 * smooth(-0.1, 0.5, N.fbm(u * 6, v * 6, 4, 6)))]);
  // Road: 16 m wide by 32 m long, frosted asphalt with markings and drifted snow
  const snowAt = (u, v) => {
    const x = (u - 0.5) * 16, n = N.fbm(u * 8, v * 16, 5, 8);
    let s = smooth(5.1, 6.6, Math.abs(x) + n * 2.6);
    const lane = Math.abs(Math.abs(x) - 3);
    s = Math.max(s, smooth(0.25, 0.75, n + 0.36 - lane * 0.5) * 0.55, smooth(0.35, 0.8, n + 0.45 - Math.abs(x) * 0.7) * 0.5);
    return s;
  };
  const asp = photo && photo.asphalt.raw; // scanned asphalt, repeated every 4 m under the markings and snow
  T.road = surface(512, 1024, (u, v) => {
    const s = snowAt(u, v), g = N.n(u * 128, v * 256, 256) * 0.5 + 0.5;
    return lerp(0.25 + g * 0.14 + 0.1 * N.fbm(u * 16, v * 32, 3, 16), 0.62 + 0.12 * N.fbm(u * 24, v * 48, 3, 24), s);
  }, 5, 1.8, (h, ao, u, v) => {
    const x = (u - 0.5) * 16, s = snowAt(u, v), g = N.n(u * 100, v * 200, 200);
    let c = 0.17 + g * 0.05 + 0.05 * N.fbm(u * 8, v * 16, 4, 8), y = c, b = c * 1.08;
    if (asp) { const o = ((((v * 8) % 1) * 512) | 0) * 512 + ((((u * 4) % 1) * 512) | 0), q = o * 4, k = (0.62 + 0.25 * N.fbm(u * 8, v * 16, 4, 8)) / 255; c = asp.d[q] * k; y = asp.d[q + 1] * k; b = asp.d[q + 2] * k; }
    return [lerp(c, 0.88, s), lerp(y, 0.91, s), lerp(b, 0.96, s), clamp(lerp(0.62 + g * 0.1 - 0.2 * smooth(0, 0.4, N.fbm(u * 4, v * 8, 3, 4)), 0.8, s))];
  }, asp && ((u, v) => { const o = ((((v * 8) % 1) * 1024) | 0) * 1024 + ((((u * 4) % 1) * 1024) | 0), k = -(1 - snowAt(u, v)) / 90; return [(asp.p[o * 4] - 128) * k, (asp.p[o * 4 + 1] - 128) * k]; }));
  T.road.map.anisotropy = T.road.normalMap.anisotropy = 8;
  T.road.map.wrapS = T.road.normalMap.wrapS = T.road.orm.wrapS = THREE.ClampToEdgeWrapping;
  // Bark / logs
  T.bark = surface(256, 256, (u, v) => 0.6 * N.ridged(u * 10, v * 2, 4, 2) + 0.2 * N.fbm(u * 16, v * 16, 3, 16), 5, 2,
    (h) => [0.2 + h * 0.25, 0.15 + h * 0.2, 0.12 + h * 0.16, 0.95]);
  T.snowScan = photo ? photo.snow : T.snow; if (photo) { T.rock = photo.rock; T.bark = photo.bark; T.asphalt = photo.asphalt; }
  T.bough = bough();
  T.puff = puff();
  T.blob = blob();
  return T;
}
function canvasTex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// A snow-laden spruce bough, drawn needle by needle. Shoots darken towards the stem; snow lies along the top of each one.
function bough() {
  const S = 4, c = document.createElement('canvas'); c.width = c.height = 256 * S;
  const g = c.getContext('2d'), r = rng(5); g.scale(S, S); g.lineCap = 'round';
  const twig = (x0, y0, x1, y1, len, dim) => {
    const L = Math.hypot(x1 - x0, y1 - y0), n = L / 0.62, a = Math.atan2(y1 - y0, x1 - x0);
    g.strokeStyle = 'rgb(44,33,24)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    for (let i = 0; i < n; i++) {
      const t = i / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t);
      for (const s of [-1, 1]) {
        const b = a + s * (0.45 + r() * 0.6), l = len * (0.5 + r() * 0.6) * (1 - t * 0.45), k = (20 + r() * 46) * (0.55 + 0.65 * t) * dim, w = r();
        g.strokeStyle = `rgb(${k * (0.6 + 0.25 * w)},${k * 1.08},${k * (0.72 - 0.14 * w)})`; g.lineWidth = 0.75 + r() * 0.3;
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(b) * l * 0.55, y + Math.sin(b) * l * 0.55, x + Math.cos(b - s * 0.25) * l, y + Math.sin(b - s * 0.25) * l); g.stroke();
      }
    }
  };
  // side shoots, each with small shoots of its own; the outline is broken up by gaps between them
  const side = [], small = []; for (let i = 0; i < 12; i++) for (const s of [-1, 1]) { const y = 242 - i * 18.2 + r() * 5, w = ((1 - Math.pow(Math.abs(i - 3.6) / 9.6, 1.6)) * 104 + 8) * (0.86 + r() * 0.2); side.push([128, y, 128 + s * w, y - 30 - r() * 24]); }
  for (const s of side) { const d = Math.sign(s[2] - 128), L = Math.abs(s[2] - 128); if (L > 34) for (let k = 0; k < 5; k++) { const t = 0.3 + k * 0.15, x = lerp(s[0], s[2], t), y = lerp(s[1], s[3], t), l = L * 0.24 * (1 - t * 0.5), u = k % 2 ? 1 : -1; small.push([x, y, x + d * l * 0.8, y + u * l * 0.9 - l * 0.35]); } }
  g.globalAlpha = 0.85; g.fillStyle = '#0c150f'; for (const s of side) { g.beginPath(); g.moveTo(128, s[1] + 9); g.lineTo(lerp(s[0], s[2], 0.72), lerp(s[1], s[3], 0.72) + 7); g.lineTo(s[2], s[3]); g.lineTo(lerp(s[0], s[2], 0.6), lerp(s[1], s[3], 0.6) - 8); g.lineTo(128, s[1] - 10); g.fill(); } g.globalAlpha = 1;
  side.forEach((s) => twig(...s, 17, 0.8)); small.forEach((s) => twig(...s, 11, 1.1)); twig(128, 256, 128, 10, 16, 1);
  // snow: a broken line of small clumps along the top of every shoot, thickest halfway out, with a shaded lower edge
  for (const s of [...side, ...small, [128, 240, 128, 20]]) { const L = Math.hypot(s[2] - s[0], s[3] - s[1]), q = 0.35 + r() * 0.5, n = L * 1.7; for (let i = 0; i < n; i++) {
    const t = 0.08 + r() * 0.9; if (Math.sin(t * 11 + s[1]) * 0.4 + r() > q) continue; const h = Math.sin(t * 3.1), x = lerp(s[0], s[2], t) + (r() - 0.5) * 4, y = lerp(s[1], s[3], t) + (r() + r() - 1) * 5 * h - 2, k = 186 + r() * 62, w = 0.6 + r() * 1.5 * h, v = 0.35 + r() * 0.65, a = Math.atan2(s[3] - s[1], s[2] - s[0]) + (r() - 0.5) * 0.8;
    g.fillStyle = `rgba(${k * 0.56},${k * 0.62},${k * 0.72},.55)`; g.beginPath(); g.ellipse(x, y + 0.8, w, v, a, 0, 7); g.fill(); g.fillStyle = `rgba(${k * 0.94},${k * 0.97},${k},.9)`; g.beginPath(); g.ellipse(x, y, w * 0.9, v * 0.8, a, 0, 7); g.fill();
  } }
  return canvasTex(c);
}
function puff() {
  const s = 128, d = new Uint8Array(s * s * 4); // thin, ragged wisps rather than a ball, so many of them blend into one cloud
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const r = Math.hypot(x - 63.5, y - 63.5) / 64, n = N.fbm(x / 30, y / 30, 5), m = N.fbm(x / 13 + 40, y / 13, 3);
    const a = clamp(smooth(0.98, 0.0, r + n * 0.42) * (0.72 + m * 0.75)) * smooth(1, 0.82, r), o = (y * s + x) * 4;
    d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = a * 255;
  }
  const t = tex(d, s, s); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
function blob() {
  const s = 64, d = new Uint8Array(s * s * 4);
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const a = Math.max(Math.abs(x - 31.5), Math.abs(y - 31.5)) / 32, b = Math.hypot(x - 31.5, y - 31.5) / 32;
    const o = (y * s + x) * 4, k = 1 - 0.72 * smooth(1, 0.45, a * 0.5 + b * 0.5);
    d[o] = k * 250; d[o + 1] = k * 252; d[o + 2] = 255 * Math.min(1, k * 1.03); d[o + 3] = 255;
    if (k > 0.985) d[o] = d[o + 1] = d[o + 2] = 255;
  }
  const t = tex(d, s, s); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
