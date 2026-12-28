// Drives every car on a flat, endless road and prints what it does. Run: npm run test:cars
import { build } from 'esbuild';
const out = await build({ stdin: { contents: "export * from './src/physics.js'; export * as contact from './src/contact.js'; export * as noise from './src/noise.js'; export { World } from './src/world.js'; export * as ai from './src/ai.js'; export * as tracks from './src/tracks.js'; export { SPECS } from './src/specs.js';", resolveDir: '.', loader: 'js' }, bundle: true, format: 'esm', write: false });
const { Vehicle, derive, SPECS, contact, World, ai, tracks } = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
import { readFileSync } from 'node:fs';
const looks = [...readFileSync('src/cars.js', 'utf8').matchAll(/\{ id: '(\w+)'.*?name: '([^']+)'.*?L: ([\d.]+), W: ([\d.]+), H: ([\d.]+), wb: ([\d.]+), R: ([\d.]+), tw: ([\d.]+)/g)].map((m) => ({ id: m[1], name: m[2], L: +m[3], W: +m[4], H: +m[5], wb: +m[6], R: +m[7], tw: +m[8], ...SPECS[m[1]] }));
const DT = 1 / 120, flat = (surf) => ({ arena: true, ground: (x, z, o) => { o.h = 0; o.surf = surf; o.rd = 0; return o; }, hit() {} });
const ctl = (throttle, brake = 0, steer = 0, hand = false) => ({ throttle, brake, steer, hand });
export function measure(s, surf = 0, opt = {}) {
  const v = Object.assign(new Vehicle(s, flat(surf)), opt), r = { name: s.name, drive: v.d.drive }; let t = 0, g = 1, shifts = [], was = 0;
  while (t < 90) { v.step(DT, ctl(1)); t += DT; if (!r.t100 && v.speed >= 100 / 3.6) { r.t100 = t; r.d100 = v.z; } if (!r.t200 && v.speed >= 200 / 3.6) r.t200 = t; if (v.g !== g) { shifts.push(`${g}>${v.g} ${Math.round(v.speed * 3.6)}`); g = v.g; } if (Math.abs(v.yaw) > 0.3) { r.spun = t; break; } if (Math.round(t / DT) % 360 === 0) { if (t > 20 && Math.abs(v.speed - was) < 0.03) break; was = v.speed; } }
  r.top = v.speed * 3.6; r.calc = v.d.top * 3.6; r.gear = v.g; r.shifts = shifts; r.rpm = v.erpm;
  v.reset(0, 0, 0); v.vz = 27.78; let z = 0; t = 0; for (let i = 0; i < 6; i++) v.step(DT, ctl(0)); z = v.z; const v0 = v.speed; while (v.speed > 0.7 && t < 12) { v.step(DT, ctl(0, 1)); t += DT; } r.brake = ((v.z - z) * 27.78 * 27.78) / (v0 * v0); r.brakeYaw = v.yaw;
  r.g = 0; r.at = 0; for (const st of [0.12, 0.16, 0.2, 0.24, 0.28, 0.33, 0.4, 0.5, 0.65, 0.8, 1]) { v.reset(0, 0, 0); v.vz = 25; let a = 0, m = 0; for (let i = 0; i < 720; i++) { v.step(DT, ctl(clamp((25 - v.speed) * 0.5), 0, st)); if (i > 480) { a += Math.abs(v.r) * v.speed; m++; } } a /= m * 9.81; if (a > r.g && v.slip < 0.5) { r.g = a; r.roll = v.roll; r.at = st; } }
  return r;
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), f = (v, n = 1) => (v ? v.toFixed(n) : '-');
export { looks, flat, ctl, Vehicle, derive, DT, contact, World, ai, tracks };
if (process.argv[1].endsWith('cars.mjs')) {
  console.log('car             drive  hp   kg    0-100 0-200 100-0  g     top  (calc) gear rpm   changes up at km/h'); let bad = 0;
  for (const s of looks) { const r = measure(s); console.log(s.name.padEnd(15), r.drive, String(Math.round(derive(s).hp)).padStart(5), String(s.mass).padStart(5), f(r.t100, 2).padStart(6), f(r.t200).padStart(5), f(r.brake).padStart(6), f(r.g, 2), f(r.top, 0).padStart(5), `(${f(r.calc, 0)})`, r.gear, Math.round(r.rpm), r.spun ? 'SPUN' : '', r.shifts.map((x) => x.split(' ')[1]).join(' ')); if (Math.abs(r.top - r.calc) > r.calc * 0.02) bad++; }
  console.log(bad ? `${bad} cars miss their listed top speed by more than 2%` : 'every car reaches its listed top speed within 2%');
}
