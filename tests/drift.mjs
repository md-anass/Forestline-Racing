// Donuts, handbrake turns, power slides and recovery, for every car on every surface, with nothing but keys that are up or down.
// node tests/drift.mjs                 tables (SURF=0,2 picks surfaces, --from <dir> another copy of the project, car ids pick cars)
// node tests/drift.mjs --check         pass or fail (npm run test:drift)
import { cars, start, drive, beta, lib, DT, D } from './handling.mjs';
const args = process.argv.slice(2), abs = Math.abs, n = (x, d = 1, w = 6) => (Number.isFinite(x) ? x.toFixed(d) : '-').padStart(w), avg = (L) => L.reduce((a, b) => a + b, 0) / (L.length || 1);
export const SURF = { 0: 'asphalt', 1: 'snow', 2: 'ice', 4: 'dirt' }, SPEED = { 0: 20, 1: 18, 2: 16, 4: 20 };
// the circle that fits a piece of path best (least squares): [x, z, radius, how far the path strays from it]
export function circle(P) { const m = P.length, mx = avg(P.map((p) => p[0])), mz = avg(P.map((p) => p[1])); let a = 0, b = 0, c = 0, d = 0, e = 0; for (const [X, Z] of P) { const x = X - mx, z = Z - mz, q = x * x + z * z; a += x * x; b += x * z; c += z * z; d += x * q; e += z * q; } const det = 2 * (a * c - b * b), x = (d * c - e * b) / det, z = (e * a - d * b) / det, r = P.map((p) => Math.hypot(p[0] - mx - x, p[1] - mz - z)), R = avg(r); return [mx + x, mz + z, R, Math.sqrt(avg(r.map((q) => (q - R) ** 2)))]; }
// Rolling start, throttle and steering, a pull on the handbrake, then only throttle and steering. dir: 1 left, -1 right.
// A front-drive car keeps the handbrake on: its rear wheels have to be dragged. Everything is measured from the car's real path.
export function donut(s, surf, dir, sec = 9, opt = {}, more = null) {
  const v = start(s, surf, 0, opt), P = [], B = [], V = [], K = [], fwd = v.d.drive === 'FWD'; let dead = 0; drive(v, 6, () => ({ th: 1 }), () => v.speed * 3.6 > SPEED[surf]);
  drive(v, 0.25, () => ({ th: 1, st: dir })); drive(v, 0.7, () => ({ th: 1, st: dir, hb: true })); drive(v, 2.3, () => ({ th: 1, st: dir, hb: fwd })); const y1 = v.yaw; let last = v.yaw;
  drive(v, sec, (t) => (more ? more(t, v) : { th: 1, st: dir, hb: fwd }), () => { P.push([v.x, v.z]); B.push(abs(beta(v)) * D); V.push(v.speed * 3.6); K.push(abs(((fwd ? v.wh[0].om + v.wh[1].om : v.wh[2].om + v.wh[3].om) / 2) * s.R) * 3.6); if ((v.yaw - last) * dir < 0.001 || v.speed < 1) dead += DT; last = v.yaw; });
  const h = P.length >> 1, A = circle(P.slice(0, h)), C = circle(P.slice(h)); return { v, laps: ((v.yaw - y1) * dir) / 6.2832, radius: C[2], even: abs(A[2] - C[2]) / C[2], walk: Math.hypot(A[0] - C[0], A[1] - C[1]), off: C[3], slip: avg(B.slice(h)), sd: Math.sqrt(avg(B.slice(h).map((b) => (b - avg(B.slice(h))) ** 2))), kmh: avg(V.slice(h)), wheels: avg(K.slice(h)), dead };
}
// out of the donut: throttle off, steering against the turn until the car is straight
export function leave(v, dir) { let still = 9; const x = v.x, z = v.z, y = v.yaw; drive(v, 5, () => ({ st: beta(v) * dir < -0.14 || v.r * dir > 0.6 ? -dir : 0 }), (t) => { if (abs(v.r) < 0.25 && (abs(beta(v)) < 0.12 || v.speed < 1.5)) { still = t; return true; } }); return { t: still, m: Math.hypot(v.x - x, v.z - z), turned: (v.yaw - y) * dir * D, kmh: v.speed * 3.6 }; }
// a pull on the handbrake with steering held, throttle off: how far round it goes, and whether it stops turning by itself once everything is let go
export function turn180(s, surf, kmh, dir = 1, sec = 1.6) { const v = start(s, surf, kmh); drive(v, 0.2, () => ({ st: dir })); drive(v, sec, () => ({ st: dir, hb: true })); const a = v.yaw * dir * D; let t1 = 9; drive(v, 4, () => ({}), (t) => { if (abs(v.r) < 0.1) { t1 = t; return true; } }); return { turned: a, t: t1 }; }
// through a hairpin: handbrake to turn in, power round, then let go of the steering at 110 degrees and drive off
export function hairpin(s, surf = 0, kmh = 60, dir = 1) { const v = start(s, surf, kmh); let out = 9, snap = 0; drive(v, 0.15, () => ({ st: dir })); drive(v, 5, (t) => ({ th: t > 0.5 ? 1 : 0, st: dir, hb: t < 0.6 }), () => v.yaw * dir * D > 110); const at = v.yaw * dir * D; drive(v, 4, () => ({ th: 1, st: beta(v) * dir < -0.3 ? -dir : 0 }), (t) => { if (out === 9 && abs(beta(v)) < 0.1 && abs(v.r) < 0.3) out = t; snap = Math.max(snap, beta(v) * dir * D); }); return { at, out, snap, after: v.yaw * dir * D - at, kmh: v.speed * 3.6 }; }
// throttle and steering alone, from a slow roll
export function power(s, surf, dir = 1, opt = {}, kmh = 18) { const v = start(s, surf, kmh, opt); let most = 0, held = 0; const y = v.yaw; drive(v, 4, () => ({ th: 1, st: dir }), () => { const b = abs(beta(v)) * D; most = Math.max(most, b); if (b > 14) held += DT; }); return { most, held, turned: (v.yaw - y) * dir * D, kmh: v.speed * 3.6 }; }
// burnout first, then steering, then let the brake go
export function burn(s, surf, dir, key) { const v = start(s, surf, 0), P = []; let b = 0, m = 0; drive(v, 0.3, () => ({})); drive(v, 9, (t) => ({ th: 1, st: t > 1 ? dir : 0, [key]: t < 2.6 ? 1 : 0 }), (t) => { if (t > 5) { P.push([v.x, v.z]); b += abs(beta(v)) * D; m++; } }); return { turned: v.yaw * dir * D, radius: circle(P)[2], slip: b / m }; }
const main = process.argv[1].endsWith('drift.mjs');
if (main && !args.includes('--check')) {
  for (const surf of process.env.SURF ? process.env.SURF.split(',').map(Number) : [0, 4, 1, 2]) { console.log(`\n${SURF[surf]}: W+A, W+A+Space 0.7 s, then W+A held (front drive: Space held too), 9 s measured\ncar             drive  laps L     R   radius m L     R  drifts apart  slip  wobble  km/h wheels stuck s | out s   m  turned | steering half held: radius  slip | throttle half held: radius km/h | hairpin out s snap | 180: turned`);
    for (const s of cars) { const l = donut(s, surf, 1), r = donut(s, surf, -1), f = l.v.d.drive === 'FWD', half = (t) => t % 0.4 < 0.2, a = donut(s, surf, 1, 7, {}, (t) => ({ th: 1, st: half(t) ? 1 : 0, hb: f })), b = donut(s, surf, 1, 7, {}, (t) => ({ th: half(t) ? 1 : 0, st: 1, hb: f })), e = leave(l.v, 1), h = hairpin(s, surf), q = turn180(s, surf, 55); console.log(s.name.padEnd(15), l.v.d.drive, n(l.laps), n(r.laps), n(l.radius, 1, 10), n(r.radius), n(l.walk, 1, 10), n(l.slip, 0, 9), n(l.sd), n(l.kmh, 0), n(l.wheels, 0), n(l.dead), ' |', n(e.t), n(e.m, 0, 4), n(e.turned, 0), '|', n(a.radius, 1, 20), n(a.slip, 0), ' |', n(b.radius, 1, 18), n(b.kmh, 0), '|', n(h.out, 1, 10), n(h.snap, 0), '|', n(q.turned, 0)); } }
}
if (main && args.includes('--check')) {
  // --part=1/3 runs a third of the cars, so that several can run side by side
  const p = args.find((a) => a.startsWith('--part=')), [i, k] = p ? p.slice(7).split('/').map(Number) : [1, 1], L = cars.filter((_, j) => j % k === i - 1); let bad = 0, all = 0; const ok = (s, name, pass, note = '') => { all++; if (!pass) bad++; if (!pass || process.env.ALL) console.log(pass ? 'ok  ' : 'FAIL', s.name.padEnd(15), name.padEnd(62), note); };
  for (const s of L) {
    const drv = lib.derive(s).drive, F = drv === 'FWD', deg = {};
    for (const surf of [0, 4, 1, 2]) {
      const l = donut(s, surf, 1, 7), r = donut(s, surf, -1, 7), w = SURF[surf], need = { 0: 0.7, 4: 0.9, 1: 0.9, 2: 0.45 }[surf]; deg[surf] = l;
      ok(s, `${w}: keeps circling to the left and to the right`, l.laps > need * (F ? 0.6 : 1) && r.laps > need * (F ? 0.6 : 1) && l.dead < 0.1 && r.dead < 0.1, `${n(l.laps)} and ${n(r.laps)} rounds in 7 s`);
      ok(s, `${w}: left and right are alike`, abs(l.radius - r.radius) < 0.12 * l.radius + 0.1, `radius ${n(l.radius, 2)} and ${n(r.radius, 2)} m`);
      ok(s, `${w}: the path is a real circle that stays where it is`, l.radius > 1.5 && l.radius < 15 && l.off < 0.12 * l.radius + 0.1 && l.walk < (F ? 1.3 : 0.35) * l.radius + 0.9 && l.kmh > 5, `${n(l.radius)} m at ${n(l.kmh, 0)} km/h, strays ${n(l.off, 2)} m, moves off ${n(l.walk, 2)} m`);
      if (!F) ok(s, `${w}: the tyres that spin are the ones that slide`, l.wheels > l.kmh * 1.5, `driven wheels ${n(l.wheels, 0)} km/h, car ${n(l.kmh, 0)}`);
      const e = leave(l.v, 1); ok(s, `${w}: throttle off and opposite steering end it`, e.t < 2.8 && e.m < 16, `${n(e.t)} s, ${n(e.m)} m`);
      const h = hairpin(s, surf, surf === 2 ? 35 : 60); if (surf !== 2) ok(s, `${w}: handbrake into a hairpin, then straight on`, h.out < 4 && h.snap < 14, `straight after ${n(h.out)} s, swings back ${n(h.snap, 0)} deg`);
    }
    if (!F) { const half = (t) => t % 0.4 < 0.2, a = donut(s, 0, 1, 7, {}, (t) => ({ th: 1, st: half(t) ? 1 : 0 })), b = donut(s, 0, 1, 7, {}, (t) => ({ th: half(t) ? 1 : 0, st: 1 })); ok(s, 'steering less opens the circle', a.radius > deg[0].radius * 1.3, `${n(deg[0].radius)} m, half steering ${n(a.radius)} m`); ok(s, 'less throttle changes the speed of it', abs(b.kmh - deg[0].kmh) > 1, `${n(deg[0].kmh, 0)} km/h, half throttle ${n(b.kmh, 0)}`); }
    const q = turn180(s, 0, 55), q2 = turn180(s, 0, 55, -1); ok(s, 'handbrake turn: comes round, both ways, and stops turning', q.turned > 70 && q.turned < 200 && abs(q.turned - q2.turned) < 8 && q.t < 2, `${n(q.turned, 0)} and ${n(q2.turned, 0)} deg`);
    // nothing but the handbrake or a burnout starts a spin while traction control is on
    let most = 0; for (const kmh of [30, 50, 80, 120]) for (const k of [{ br: 1, st: 1 }, { th: 1, st: 1 }, { br: 1, st: 1, th: 1 }, { st: 1 }]) { const v = start(s, 0, kmh); drive(v, 3, () => k, () => { if (v.speed > 4) most = Math.max(most, abs(beta(v)) * D); }); } ok(s, 'brake, throttle and steering in any mix never spin it', most < 30, `tail out ${n(most, 0)} deg at most`);
    const on = power(s, 0, 1), off = power(s, 0, 1, { tc: false }); if (drv === 'RWD') ok(s, 'traction control off: throttle alone breaks the rear loose', off.most > 25 && off.held > 0.5 && on.most < 25, `${n(off.most, 0)} deg, with it on ${n(on.most, 0)}`); if (F) ok(s, 'throttle alone never does that to a front-drive car', off.most < 30, `${n(off.most, 0)} deg`);
    if (!F) { const a = burn(s, 0, 1, 'hb'), b = burn(s, 0, -1, 'hb'); ok(s, 'from rest: burnout, steering, let go: a donut, both ways', a.turned > 270 && b.turned > 270 && a.slip > 12 && a.radius < 9, `${n(a.turned, 0)} and ${n(b.turned, 0)} deg, radius ${n(a.radius)} m`); }
  }
  console.log(bad ? `${bad} of ${all} checks failed` : `all ${all} checks passed`); process.exitCode = bad ? 1 : 0;
}
