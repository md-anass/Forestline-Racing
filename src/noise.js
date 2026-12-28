// Seeded procedural noise: gradient (Perlin) noise, fractal sums and Worley cells.
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export class Noise {
  constructor(seed) {
    const r = rng(seed), p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0, t = p[i]; p[i] = p[j]; p[j] = t; }
    this.p = new Uint8Array(512);
    this.gx = new Float32Array(256); this.gy = new Float32Array(256);
    for (let i = 0; i < 512; i++) this.p[i] = p[i & 255];
    for (let i = 0; i < 256; i++) { const a = r() * Math.PI * 2; this.gx[i] = Math.cos(a); this.gy[i] = Math.sin(a); }
  }
  // Perlin noise, about -1..1. `per` makes it repeat every `per` cells so textures tile.
  n(x, y, per = 0) {
    let x0 = Math.floor(x), y0 = Math.floor(y);
    const fx = x - x0, fy = y - y0;
    let x1 = x0 + 1, y1 = y0 + 1;
    if (per) { x0 = ((x0 % per) + per) % per; x1 = ((x1 % per) + per) % per; y0 = ((y0 % per) + per) % per; y1 = ((y1 % per) + per) % per; }
    const p = this.p, gx = this.gx, gy = this.gy;
    const a = p[p[x0 & 255] + (y0 & 255)], b = p[p[x1 & 255] + (y0 & 255)];
    const c = p[p[x0 & 255] + (y1 & 255)], d = p[p[x1 & 255] + (y1 & 255)];
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    const n0 = gx[a] * fx + gy[a] * fy, n1 = gx[b] * (fx - 1) + gy[b] * fy;
    const n2 = gx[c] * fx + gy[c] * (fy - 1), n3 = gx[d] * (fx - 1) + gy[d] * (fy - 1);
    const m = n0 + (n1 - n0) * u;
    return (m + (n2 + (n3 - n2) * u - m) * v) * 1.5;
  }
  fbm(x, y, oct = 5, per = 0) {
    let s = 0, a = 0.5;
    for (let i = 0; i < oct; i++) { s += a * this.n(x, y, per); x *= 2; y *= 2; per *= 2; a *= 0.5; }
    return s;
  }
  ridged(x, y, oct = 5, per = 0) {
    let s = 0, a = 0.5, w = 1;
    for (let i = 0; i < oct; i++) {
      let n = 1 - Math.abs(this.n(x, y, per)); n *= n;
      s += a * n * w; w = clamp(n * 1.6); x *= 2; y *= 2; per *= 2; a *= 0.5;
    }
    return s;
  }
  // Distance to the nearest cell border: used for ice cracks and rock facets.
  cell(x, y, per) {
    const xi = Math.floor(x), yi = Math.floor(y);
    let d1 = 9, d2 = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const cx = xi + i, cy = yi + j;
      const h = this.p[this.p[(((cx % per) + per) % per) & 255] + ((((cy % per) + per) % per) & 255)];
      const dx = cx + 0.5 + this.gx[h] * 0.45 - x, dy = cy + 0.5 + this.gy[h] * 0.45 - y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    return d2 - d1;
  }
}
