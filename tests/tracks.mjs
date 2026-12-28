// The five race locations: is each road well built, and do five opponents get round it cleanly? Run: npm run test:tracks (one of them: node tests/tracks.mjs coast)
import { ai, looks, DT, contact, derive, tracks } from './cars.mjs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const { TRACKS, TrackWorld, RW } = tracks, { Pilot, env, LEVELS } = ai, only = process.argv.slice(2); let bad = 0;
if (!only.length) { await Promise.all(Object.keys(TRACKS).map((k) => new Promise((done) => { let out = ''; const c = spawn(process.execPath, [fileURLToPath(import.meta.url), k]); c.stdout.on('data', (d) => (out += d)); c.stderr.on('data', (d) => (out += d)); c.on('close', (code) => { console.log(out.trimEnd()); if (code) bad++; done(); }); }))); console.log(bad ? `${bad} location(s) with failures` : 'all locations passed'); process.exit(bad ? 1 : 0); }
const ok = (name, pass, info = '') => { console.log(pass ? 'ok  ' : 'FAIL', name.padEnd(62), info); if (!pass) bad++; }, f = (v, d = 1) => v.toFixed(d); for (const s of looks) s.top = derive(s).top;
for (const k of only) {
  const T = TRACKS[k], w = new TrackWorld(k), p = w.path, n = p.n, o = {}; console.log(`-- ${T.name}: ${f(p.len / 1000, 2)} km, heights ${f(Math.min(...w.h))} to ${f(Math.max(...w.h))} m, bridges ${Math.round((w.air.reduce((a, b) => a + b, 0) / n) * 100)}%, jumps at ${w.jumps.map((j) => Math.round(j.s)).join(', ')} m`);
  let c = 0, g = 0; for (let i = 0; i < n; i++) { c = Math.max(c, Math.abs(p.curv[i])); g = Math.max(g, Math.abs(p.shape.grade[i])); } ok('bends no tighter than 28 m', 1 / c > 28, `${f(1 / c)} m`); ok('no slope steeper than 14 %', g < 0.14, `${f(g * 100)} %`);
  let gap = 99, cross = 0; for (let i = 0; i < n; i++) for (let j = i + 12; j < n; j++) { if (n - j + i < 12) continue; const d = Math.hypot(p.p[i * 2] - p.p[j * 2], p.p[i * 2 + 1] - p.p[j * 2 + 1]); if (d < 21) { cross++; gap = Math.min(gap, Math.abs(w.h[i] - w.h[j])); } } ok('the road passes over itself with 7 m to spare', cross > 0 && gap > 7, `${f(gap)} m`);
  let poke = -99; for (let i = 0; i < n; i++) for (const e of [-7, -3.5, 0, 3.5, 7]) poke = Math.max(poke, w.raw(p.p[i * 2] + Math.cos(p.yaw[i]) * e, p.p[i * 2 + 1] - Math.sin(p.yaw[i]) * e) - w.h[i]); ok('no land sticks up through the tarmac', poke < 0, `${f(poke, 2)} m`);
  let lev = 0; for (let i = 0; i < n; i++) { w.y0 = w.h[i]; w.ground(p.p[i * 2], p.p[i * 2 + 1], o); lev = Math.max(lev, Math.abs(o.h - w.h[i])); } ok('every level is found at a crossing', lev < 0.01, `${f(lev, 3)} m`);
  // ---- races
  for (const first of [0, 5]) {
    const start = 104, end = start + p.len * T.laps, l = LEVELS.normal; Object.assign(env, { world: w, race: { dist: 0 }, player: null, cars: [], cops: [], t: 0 }); const S = { off: 0, spin: 0, hard: 0, air: 0, times: [], top: 0, where: [] };
    for (let i = 0; i < 5; i++) { const s = 70.5 + i * 6.5, v = w.view(w.height(s)), q = new Pilot(looks[(first + i) % looks.length], p, s, i % 2 ? -2.4 : 2.4, (T.alat * (0.9 + 0.035 * ((i * 2) % 5)) * l.skill) / 9.81, { race: true, power: l.power, band: l.band, world: v }); v.ref = () => w.height(q.s); env.cars.push(q); }
    const st = env.cars.map(() => ({ off: 0, spin: 0, hit: 0 })); let t = 0; while (t < 400) {
      const L = env.cars; env.race.dist = L.reduce((a, q) => a + q.s, 0) / 5; for (const q of L) { env.eye = q; q.step(DT, true); } for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) contact.carCar(L[i].ph, L[j].ph, DT); env.t += DT; t += DT;
      L.forEach((q, j) => { const h = q.ph, z = st[j]; h.hits.length = 0; if (!q.done && q.s >= end) { q.done = t; S.times.push(f(t)); } if (q.done) return; S.top = Math.max(S.top, h.speed); S.air = Math.max(S.air, h.airT); p.at(q.s, o); const lat = Math.abs((h.x - o.x) * Math.cos(o.yaw) - (h.z - o.z) * Math.sin(o.yaw)), a = Math.abs(Math.atan2(Math.sin(h.yaw - o.yaw), Math.cos(h.yaw - o.yaw))), at = `${Math.round(q.s % p.len)} ${q.spec.id} ${Math.round(h.speed * 3.6)}`;
        if (lat > RW + 0.5 || h.y < w.height(q.s) - 3) { if (!z.off) { S.off++; S.where.push('off ' + at); } z.off = 1; } else z.off = 0; if (a > 1.2 && h.speed > 3) { if (!z.spin) { S.spin++; S.where.push('spin ' + at); } z.spin = 1; } else if (a < 0.4) z.spin = 0; if (h.crushed - z.hit > 35e3) { S.hard++; S.where.push('hit ' + at); } z.hit = h.crushed; }); if (L.every((q) => q.done)) break;
    }
    const resets = env.cars.reduce((a, q) => a + q.resets, 0); ok(`five opponents finish ${T.laps} laps on the road (field ${first ? 'B' : 'A'})`, S.times.length === 5 && !S.off && resets <= 1 && S.spin <= 1, `times ${S.times.join(' ')}, top ${f(S.top * 3.6, 0)} km/h, off ${S.off}, spins ${S.spin}, hard hits ${S.hard}, put back ${resets}, longest flight ${f(S.air, 2)} s ${S.where.slice(0, 8).join('; ')}`);
    ok('the jumps really fly', S.air > 0.7, `${f(S.air, 2)} s`);
  }
}
process.exit(bad ? 1 : 0);
