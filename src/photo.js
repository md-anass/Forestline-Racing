// Turns the photo scans into the game's packed maps and prepares the HDR skies.
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
const img = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('texture failed to decode')); i.src = u; });
const px = (i, n) => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0, n, n); return g.getImageData(0, 0, n, n).data; };
const wrap = (t, srgb) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
export async function loadPhotos() {
  const A = window.ASSETS; if (!A) return null; const out = {};
  await Promise.all(['snow', 'rock', 'asphalt', 'bark'].map(async (k) => {
    const [d, n, a] = await Promise.all(A[k].map(img)), S = 1024, N = px(n, S), R = px(a, S), pack = new Uint8Array(S * S * 4);
    // one texture holds normal.xy, roughness and ambient occlusion
    for (let i = 0; i < pack.length; i += 4) { pack[i] = N[i]; pack[i + 1] = 255 - N[i + 1]; pack[i + 2] = R[i + 1]; pack[i + 3] = R[i]; }
    out[k] = { pack: wrap(new THREE.DataTexture(pack, S, S)), map: wrap(new THREE.Texture(d), true), normalMap: wrap(new THREE.Texture(n)), orm: wrap(new THREE.Texture(a)), raw: k === 'asphalt' ? { d: px(d, 512), p: pack } : null };
  }));
  out.hdr = {}; for (const k in A.hdr) out.hdr[k] = sky(A.hdr[k]);
  return out;
}
function sky(bytes) {
  const L = new RGBELoader(); L.setDataType(THREE.FloatType); const { data, width: w, height: h } = L.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  let best = 0, bx = 0, by = 0, sum = 0, n = 0; const hz = [0, 0, 0]; let hn = 0;
  for (let y = 0; y < h / 2; y++) for (let x = 0; x < w; x++) { const o = (y * w + x) * 4, l = data[o] + data[o + 1] + data[o + 2]; if (l > best) { best = l; bx = x; by = y; } sum += Math.min(l / 3, 4); n++; if (y > h * 0.47) { for (let c = 0; c < 3; c++) hz[c] += Math.min(data[o + c], 4); hn++; } }
  const half = new Uint16Array(w * h * 4); for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat(Math.min(data[i], 60));
  const t = new THREE.DataTexture(half, w, h, THREE.RGBAFormat, THREE.HalfFloatType); t.wrapS = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return { tex: t, phi: ((bx + 0.5) / w - 0.5) * Math.PI * 2, el: (0.5 - (by + 0.5) / h) * Math.PI, mean: sum / n, horizon: hz.map((v) => v / hn) };
}
