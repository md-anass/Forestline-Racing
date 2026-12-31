// The inside of every car: is there one, is it sound, does it fit the cabin, does it leave the road free, and is it different from all others? No browser. Run: npm run test:interiors
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const r = await build({ stdin: { contents: "export * from './src/interior.js'; export { SPECS } from './src/specs.js';", resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error' }), f = join(mkdtempSync(join(tmpdir(), 'fl-')), 'i.mjs'); writeFileSync(f, r.outputFiles[0].text);
const { buildCabin, CABINS, SPECS } = await import(pathToFileURL(f)), src = readFileSync('src/cars.js', 'utf8'), a = src.indexOf('[', src.indexOf('LOOKS = ')), looks = new Function('return ' + src.slice(a, src.indexOf('\n];', a) + 2))().map((c) => ({ ...c, ...SPECS[c.id] })); let bad = 0, n = 0; const ok = (name, good, note = '') => { n++; if (!good) { bad++; console.log('FAIL', name, note); } };
const seen = new Map(), dash = new Map(), rows = [], F = (v, d = 2) => v.toFixed(d);
for (const c of looks) {
  ok(`${c.name}: has a cabin of its own`, !!CABINS[c.id]); const g = CABINS[c.id], b = buildCabin(c), R = b.room, P = b.cabin.attributes.position, hw = c.W / 2; let nan = 0, wide = 0, high = 0, low = 9; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (!(Math.abs(x + y + z) < 99)) nan++; wide = Math.max(wide, Math.abs(x)); high = Math.max(high, y); low = Math.min(low, y); }
  for (const m of [b.wheel, b.glass, b.disp]) if (m) for (const v of m.attributes.position.array) if (!Number.isFinite(v)) nan++; ok(`${c.name}: sound`, !nan, nan); ok(`${c.name}: stays inside the body`, wide < hw * 0.9 && high < c.H && low > c.low, `${F(wide)} of ${F(hw)}, ${F(low)} to ${F(high)}`);
  // What the driver sees of the road: straight ahead, half a lane to each side. Bars of a cage and the mirror stand above the horizon and are left out.
  let top = -9; const e = R.e, look = (x, y, z) => { const d = z - e.z; if (d < 0.2 || y > e.y || Math.abs(x - e.x) / d > 0.25) return; top = Math.max(top, (y - e.y) / d); }; for (let i = 0; i < P.count; i++) look(P.getX(i), P.getY(i), P.getZ(i)); const W = b.wheel.attributes.position, C = Math.cos(b.tilt), S = Math.sin(b.tilt); for (let i = 0; i < W.count; i++) { const y = W.getY(i), z = W.getZ(i); look(b.hub.x + W.getX(i), b.hub.y + y * C - z * S, b.hub.z + y * S + z * C); } const road = e.y / -top; ok(`${c.name}: dashboard and wheel leave the road free`, top < 0 && road < 9, `road from ${F(road, 1)} m`);
  // the instruments are seen through the wheel, above its hub and below its rim
  if (g.dial !== 'wheel') { const t = (b.hub.z - e.z) / (b.dial.z - e.z), y = e.y + (b.dial.y - e.y) * t - b.hub.y; ok(`${c.name}: instruments are not behind the hub`, y > 0.05 && y < b.rw * 1.35, F(y, 3)); } const tri = (P.count + W.count) / 3; ok(`${c.name}: light enough`, tri < 38000, tri);
  const k = [g.dash, g.dial, g.mid, g.rim, g.arms, g.vent, g.trim, g.box, g.gear].join(); ok(`${c.name}: no other car has this combination`, !seen.has(k), seen.get(k)); seen.set(k, c.name); const q = [g.col[0], g.col[1], g.face.join()].join(); ok(`${c.name}: colours of its own`, !dash.has(q), dash.get(q)); dash.set(q, c.name); rows.push(`${c.id} ${F(road, 1)}`);
}
for (const k in CABINS) ok(`${k} is a car`, looks.some((c) => c.id === k)); console.log('road visible over dashboard and wheel from (m):', rows.join(', ')); console.log(bad ? `${bad} of ${n} checks failed` : `all ${n} checks passed`); process.exit(bad ? 1 : 0);
