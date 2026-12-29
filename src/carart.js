// Painted detail for the cars: an atlas with every lamp design and the number plate, and one sheet of panel gaps per car.
import * as THREE from 'three';
import { clamp, lerp } from './noise.js';

export const LAMP_ROWS = { blade: 0, angel: 1, quad: 2, y: 3, round: 4, spot: 5, tstrip: 6, trings: 7, tL: 8, ty: 9, plate: 10 };
const W = 1024, RH = 128, ROWS = 12; // the last row is plain white, for parts without a drawing
const SQ = { round: 1, spot: 1 };
export const PLAIN = [0.5, 0.5 / ROWS];
// t along the lamp, r across it (0 at the bottom); rows count from the top of the sheet
export const lampUV = (row, t, r) => [lerp(0.006, 0.994, clamp(t)), 1 - (row + 1 - lerp(0.03, 0.97, clamp(r))) / ROWS];

let art = null;
export function lampArt() {
  if (art) return art; const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = RH * ROWS; return [c, c.getContext('2d')]; }, [cm, m] = mk(), [ce, e] = mk();
  m.fillStyle = '#fff'; m.fillRect(0, 0, W, RH * ROWS); e.fillStyle = '#000'; e.fillRect(0, 0, W, RH * ROWS); e.fillStyle = '#fff'; e.fillRect(0, RH * (ROWS - 1), W, RH);
  const at = (row, f) => { for (const g of [m, e]) { g.save(); g.beginPath(); g.rect(0, row * RH, W, RH); g.clip(); g.translate(0, row * RH); } f(); m.restore(); e.restore(); };
  const base = (a, b) => { const g = m.createLinearGradient(0, 0, 0, RH); g.addColorStop(0, a); g.addColorStop(1, b); m.fillStyle = g; m.fillRect(0, 0, W, RH); };
  const ribs = (x0, x1, y0, y1, n, c) => { m.strokeStyle = c; m.lineWidth = 2; for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n); m.beginPath(); m.moveTo(x, y0); m.lineTo(x + 10, y1); m.stroke(); } };
  // projector: chrome bowl, dark ring, lens with a bright core. sx: how much wider than high the row is drawn on the car
  const lens = (x, y, r, sx, k = 1) => { const E = (g, q, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, r * q * sx, r * q, 0, 0, 7); g.fill(); }, g = m.createRadialGradient(x, y - r * 0.4, r * 0.1, x, y, r * sx); g.addColorStop(0, '#eef2f6'); g.addColorStop(0.55, '#8b949d'); g.addColorStop(1, '#30353b'); E(m, 1, g); E(m, 0.8, '#0b0d10'); E(m, 0.68, '#6f7c88'); E(m, 0.5, '#c9d6e2'); E(m, 0.22, '#fff'); if (k) { E(e, 0.62, `rgba(255,255,255,${0.16 * k})`); E(e, 0.42, `rgba(255,255,255,${0.5 * k})`); E(e, 0.24, `rgba(255,255,255,${k})`); } };
  const glowLine = (pts, w, c = '#fff', gem = '#dfe6ee') => { for (const [g, col, lw] of [[m, gem, w + 4], [e, c, w]]) { g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = g.lineCap = 'round'; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); } };
  // ---- headlamps (inner end of the lamp on the left)
  at(LAMP_ROWS.blade, () => { base('#1c2126', '#07090b'); ribs(40, 900, 60, 118, 60, 'rgba(120,132,144,.25)'); lens(300, 62, 40, 1.9); lens(520, 60, 38, 1.9); lens(730, 60, 32, 1.9, 0.35); glowLine([[60, 104], [420, 112], [860, 104], [965, 62], [990, 24]], 9); m.fillStyle = '#c0681a'; m.fillRect(880, 44, 60, 20); });
  at(LAMP_ROWS.angel, () => { base('#2a2f35', '#0b0d10'); ribs(30, 990, 10, 118, 70, 'rgba(150,160,172,.16)'); for (const x of [185, 430]) { lens(x, 66, 46, 1.55); for (const [g, c, w] of [[m, '#eef3f8', 9], [e, '#fff', 6]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, 66, 50 * 1.55, 50, 0, 2.7, 6.75); g.stroke(); } } glowLine([[560, 108], [800, 104], [985, 88]], 7); m.fillStyle = '#b8661c'; m.fillRect(700, 38, 230, 34); m.strokeStyle = 'rgba(255,220,160,.5)'; for (let x = 705; x < 930; x += 14) { m.beginPath(); m.moveTo(x, 38); m.lineTo(x, 72); m.stroke(); } });
  at(LAMP_ROWS.quad, () => { base('#15181c', '#060709'); for (let i = 0; i < 4; i++) { const x = 90 + i * 205; m.fillStyle = '#5a636c'; m.fillRect(x, 20, 165, 90); m.fillStyle = '#10141a'; m.fillRect(x + 8, 28, 149, 74); lens(x + 82, 65, 34, 1.9, 0.8); e.fillStyle = 'rgba(255,255,255,.10)'; e.fillRect(x + 8, 28, 149, 74); } glowLine([[80, 118], [900, 118], [985, 80]], 5); });
  at(LAMP_ROWS.y, () => { base('#14171a', '#050607'); ribs(60, 960, 12, 118, 40, 'rgba(120,130,140,.2)'); lens(660, 40, 26, 1.9, 0.8); lens(800, 44, 24, 1.9, 0.6); glowLine([[70, 70], [420, 70], [700, 108], [950, 110]], 10); glowLine([[420, 70], [560, 18], [940, 14]], 10); });
  at(LAMP_ROWS.round, () => { base('#2b3036', '#0d1013'); m.fillStyle = '#7f8991'; m.beginPath(); m.ellipse(512, 64, 500, 62, 0, 0, 7); m.fill(); m.fillStyle = '#15191d'; m.beginPath(); m.ellipse(512, 64, 470, 58, 0, 0, 7); m.fill(); for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283; m.strokeStyle = 'rgba(160,170,180,.3)'; m.lineWidth = 6; m.beginPath(); m.moveTo(512 + Math.cos(a) * 240, 64 + Math.sin(a) * 30); m.lineTo(512 + Math.cos(a) * 460, 64 + Math.sin(a) * 56); m.stroke(); } lens(512, 64, 34, 8); for (const [a, b] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) for (const [g, c, k] of [[m, '#eef2f6', 1.25], [e, '#fff', 1]]) { g.fillStyle = c; g.beginPath(); g.ellipse(512 + a * 285, 64 + b * 35, 80 * k, 10 * k, 0, 0, 7); g.fill(); } });
  at(LAMP_ROWS.spot, () => { base('#dfe5ea', '#aeb6bd'); const g = m.createRadialGradient(512, 64, 4, 512, 64, 64); m.fillStyle = '#eef3f7'; m.fillRect(0, 0, W, RH); m.strokeStyle = 'rgba(90,100,110,.5)'; m.lineWidth = 6; for (let x = 40; x < W; x += 80) { m.beginPath(); m.moveTo(x, 0); m.lineTo(x, RH); m.stroke(); } e.fillStyle = 'rgba(255,255,255,.18)'; e.fillRect(0, 0, W, RH); e.fillStyle = 'rgba(255,255,255,.8)'; e.beginPath(); e.ellipse(512, 64, 210, 26, 0, 0, 7); e.fill(); });
  // ---- tail lamps (centre of the car on the left): red glass with cells, light guides that glow
  const red = () => { base('#3c0507', '#1c0203'); for (let x = 0; x < W; x += 12) for (let y = 0; y < RH; y += 12) { m.fillStyle = (x / 12 + y / 12) % 2 ? 'rgba(255,60,50,.10)' : 'rgba(0,0,0,.18)'; m.fillRect(x, y, 11, 11); } e.fillStyle = 'rgba(255,255,255,.05)'; e.fillRect(0, 0, W, RH); };
  const bar = (pts, w) => glowLine(pts, w, '#fff', '#ff5a48');
  at(LAMP_ROWS.tstrip, () => { red(); m.fillStyle = '#08090a'; m.fillRect(0, 0, 560, 34); m.fillRect(0, 92, 560, 40); bar([[0, 62], [1010, 62]], 12); bar([[600, 26], [1000, 26]], 8); bar([[600, 100], [1000, 100]], 8); m.fillStyle = '#d9dde0'; m.fillRect(610, 74, 110, 16); });
  at(LAMP_ROWS.trings, () => { base('#0c0d0f', '#050506'); for (const x of [270, 750]) { for (const [g, f, a] of [[m, '#777d83', 60], [m, '#0a0a0b', 55], [m, '#4a0608', 51], [e, 'rgba(255,255,255,.07)', 51]]) { g.fillStyle = f; g.beginPath(); g.ellipse(x, 64, a * 3.1, a, 0, 0, 7); g.fill(); } for (const [g, c, w] of [[m, '#ff5a48', 14], [e, '#fff', 10]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, 64, 41 * 3.1, 41, 0, 0, 7); g.stroke(); } for (const [g, c] of [[m, '#ff6a58'], [e, 'rgba(255,255,255,.7)']]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, 64, 15 * 3.1, 15, 0, 0, 7); g.fill(); } } });
  at(LAMP_ROWS.tL, () => { red(); bar([[40, 104], [40, 26], [980, 26]], 12); bar([[160, 78], [800, 78]], 9); m.fillStyle = '#d9dde0'; m.fillRect(170, 94, 210, 22); m.fillStyle = '#c4701c'; m.fillRect(400, 94, 200, 22); });
  at(LAMP_ROWS.ty, () => { red(); for (let i = 0; i < 3; i++) { const x = 80 + i * 300; bar([[x, 14], [x + 170, 64], [x, 114]], 12); bar([[x + 170, 64], [x + 270, 64]], 10); } });
  at(LAMP_ROWS.plate, () => { m.fillStyle = '#e8ebe6'; m.fillRect(0, 0, W, RH); m.fillStyle = '#1d3f8f'; m.fillRect(0, 0, 84, RH); m.strokeStyle = '#222'; m.lineWidth = 6; m.strokeRect(6, 6, W - 12, RH - 12); m.fillStyle = '#14161a'; m.font = '700 104px Bahnschrift, Arial Narrow, sans-serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.save(); m.translate(560, 70); m.scale(1.75, 1); m.fillText('FR 2607', 0, 0); m.restore(); });
  const T = (c) => { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t; }; art = { map: T(cm), glow: T(ce) }; art.glow.colorSpace = THREE.NoColorSpace; return art;
}

// Panel gaps, seen from the side (lower half of the sheet) and from above (upper half, mirrored left and right).
// Red darkens the paint like the gap itself, green catches the light on the edge beside it.
export const numAt = (c) => { const m = doorMid(c); return [(m + c.L / 2) / c.L, 0.3 / c.L]; }; // where the door number sits along the sheet, and half its width
const doorMid = (c) => { const [c0, , c2] = c.cabin, f = Math.min(c0 - 0.12, c.wb / 2 + c.off - c.R - 0.12), b = c.sedan && !c.coupe ? -0.12 : c2 + 0.12; return (f + b) / 2; };
// Lettering and stripes go into the blue channel and take the second colour. The sheet covers the whole car, so a drawing runs on from bonnet to roof to boot.
function livery(g, c, S, H, X, Ys, Yt) {
  const k = c.skin.livery, hl = c.L / 2; g.fillStyle = '#f0f'; const poly = (Y, p) => { g.beginPath(); p.forEach(([z, y], i) => (i ? g.lineTo(X(z), Y(y)) : g.moveTo(X(z), Y(y)))); g.closePath(); g.fill(); }, box = (Y, z0, z1, a, b) => poly(Y, [[z0, a], [z1, a], [z1, b], [z0, b]]);
  if (k === 1) { box(Yt, hl, -hl, 0.08, 0.27); box(Yt, hl, -hl, 0.3, 0.325); box(Ys, hl, -hl, 0.27, 0.3); }
  else if (k === 2) { poly(Ys, [[hl, 0.62], [0.2, 0.5], [-hl, 0.3], [-hl, 0.62], [-hl + 0.7, 0.84], [-0.3, 0.6]]); poly(Ys, [[hl, 0.7], [0.1, 0.62], [-0.9, 0.86], [-0.7, 0.86], [0.2, 0.66]]); poly(Yt, [[hl, 0.62], [0.9, 0.86], [0.9, 0.99], [hl, 0.8]]); }
  else if (k === 3) { const m = doorMid(c), y = 0.56; g.beginPath(); g.ellipse(X(m), Ys(y), (0.27 / c.L) * S, (0.27 / 1.3) * H, 0, 0, 7); g.fill(); box(Yt, hl, -hl, 0, 0.13); g.save(); g.translate(X(m), Ys(y)); g.scale((1.3 / H / (c.L / S)) || 1, 1); g.fillStyle = '#f00'; g.font = `700 ${Math.round((0.36 / 1.3) * H)}px Bahnschrift, Arial Narrow, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(c.skin.num), 0, H * 0.014); g.restore(); }
  else if (k === 4) { for (let i = 0; i < 9; i++) { const z = hl - 0.5 - i * 0.44, w = 0.34 - i * 0.02; box(Ys, z, z - w, 0.2, 0.2 + 0.09 * (9 - i) * 0.5 + 0.1); } box(Yt, hl, hl - 1.1, 0.0, 0.5); box(Yt, 0.1, -0.6, 0.5, 1); box(Yt, -hl + 0.5, -hl, 0.0, 0.9); }
  else if (k === 5) { const R = (i) => { const s = Math.sin(i * 127.1 + 31.7) * 43758.5; return s - Math.floor(s); }; for (let i = 0; i < 26; i++) { const z = lerp(-hl, hl, R(i)), y = lerp(0.2, 1.0, R(i + 50)), w = 0.25 + R(i + 90) * 0.6, h = 0.08 + R(i + 130) * 0.2; poly(Ys, [[z, y], [z + w, y + h * 0.5], [z + w * 0.7, y - h * 0.4], [z - w * 0.2, y - h]]); const a = R(i + 170); poly(Yt, [[z, a], [z + w, a + h], [z + w * 0.6, a - h * 0.7]]); } }
}
export function panels(c) {
  const S = 2048, H = 512, cv = document.createElement('canvas'); cv.width = S; cv.height = H * 2; const g = cv.getContext('2d'), hl = c.L / 2, [c0, c1, c2, c3] = c.cabin, wz = [c.wb / 2 + c.off, -c.wb / 2 + c.off];
  g.fillStyle = '#f00'; g.fillRect(0, 0, S, H * 2);
  const X = (z) => ((z + hl) / c.L) * S, Ys = (y) => H * 2 - ((y - 0.1) / 1.3) * H, Yt = (a) => H - a * H;
  if (c.skin && c.skin.livery) { g.save(); livery(g, c, S, H, X, Ys, Yt); g.restore(); }
  const draw = (Y, pts, close, w = 4) => { for (const [dx, dy, col, lw] of [[1.5, 2.6, '#ff0', w * 0.8], [0, 0, '#000', w]]) { g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => { const q = [X(p[0]) + dx, Y(p[1]) + dy]; if (!i) g.moveTo(...q); else if (p.length > 2) g.quadraticCurveTo(X(p[2]) + dx, Y(p[3]) + dy, ...q); else g.lineTo(...q); }); if (close) g.closePath(); g.stroke(); } };
  const side = (p, cl, w) => draw(Ys, p, cl, w), top = (p, cl, w) => draw(Yt, p, cl, w), low = c.low;
  // doors
  const f = Math.min(c0 - 0.12, wz[0] - c.R - 0.12), b = c.sedan ? -0.12 : c2 + 0.12;
  side([[f, 1.2], [f + 0.02, 0.7], [f - 0.05, low + 0.16], [f - 0.12, low + 0.13, f - 0.06, low + 0.13], [b + 0.08, low + 0.13], [b, low + 0.2, b + 0.02, low + 0.13], [b - 0.03, 0.7], [b - (c.sedan ? 0 : 0.12), 1.2]]); if (c.sedan) { const r = wz[1] + c.R + 0.06; side([[b + 0.06, low + 0.13], [r + 0.02, low + 0.13], [r - 0.02, low + 0.22, r, low + 0.13], [r + 0.02, 0.62], [r - 0.16, 0.86, r - 0.02, 0.76], [r - 0.2, 1.2]]); }
  // bumper joints, sill joint, fuel flap
  side([[wz[0] - c.R - 0.06, low + 0.1], [wz[1] + c.R + 0.06, low + 0.1]], false, 3);
  { const x = X(wz[1] - 0.12), y = Ys(c.sedan ? 0.9 : 0.86); g.lineWidth = 3; for (const [o, k] of [[2, '#ff0'], [0, '#000']]) { g.strokeStyle = k; g.beginPath(); g.arc(x + o, y + o, 26, 0, 7); g.stroke(); } }
  // bonnet, boot lid or engine cover, scuttle
  const h0 = hl - 0.24, h1 = c0 + 0.07; top([[h0 - 0.02, -0.02], [h0 - 0.05, 0.42], [h0 - 0.3, 0.6, h0 - 0.09, 0.58], [h1 + 0.2, 0.7], [h1, 0.66, h1 + 0.02, 0.72], [h1 - 0.02, -0.02]]); const r0 = c3 + (c.sedan ? 0.02 : 0.1), r1 = -hl + 0.09; top([[r1, -0.02], [r1 + 0.01, 0.66], [r1 + 0.08, 0.74, r1 + 0.02, 0.74], [r0, 0.72], [r0 + 0.04, 0.66, r0 + 0.04, 0.72], [r0 + 0.04, -0.02]]);
  if (!c.sedan) for (let i = 0; i < 5; i++) { const z = lerp(r1 + 0.16, r0 - 0.12, i / 4); g.fillStyle = '#000'; g.fillRect(X(z), Yt(0.52), 9, H * 0.34); g.fillStyle = '#ff0'; g.fillRect(X(z) + 9, Yt(0.52), 4, H * 0.34); }
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; return t;
}
