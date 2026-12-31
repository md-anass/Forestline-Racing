// How well police cars and rivals drive among traffic, without a browser. Run: node tests/roads.mjs [top speed in m/s]
import { build } from 'esbuild';
const out = await build({ stdin: { contents: "export * as plan from './src/vice/plan.js'; export * as tr from './src/vice/traffic.js'; export * as law from './src/vice/law.js'; export { carCar } from './src/contact.js';", resolveDir: '.', loader: 'js' }, bundle: true, format: 'esm', write: false });
const { plan, tr, law, carCar } = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
const spec = [...(await import('./cars.mjs')).looks].find((c) => c.id === 'njord'), DT = 1 / 120, W = new plan.ViceWorld(), res = {};
for (const top of process.argv[2] ? [+process.argv[2]] : [16, 26]) {
  let hits = 0, hard = 0, wall = 0, km = 0, halt = 0, got = 0, ms = 0, n = 0, still = 0;
  for (let seed = 1; seed <= 4; seed++) {
    let r0 = seed * 7919; const r = () => ((r0 = (r0 * 16807) % 2147483647) / 2147483647), T = new tr.Traffic(W, seed); T.max = 14; const u = new law.Unit(W, spec); u.halt = true; u.top = top; const l = W.net.lanes[Math.floor(r() * W.net.lanes.length)], p = l.at(l.len / 2, {}); u.put(p.x, p.z, p.yaw); let goal = null, L = [], since = 9; const v = u.v;
    for (let i = 0; i < 60 * 75; i++) {
      const f = { x: v.x, z: v.z, fx: Math.sin(v.yaw), fz: Math.cos(v.yaw) }; if (!i) T.fill(f, true);
      if (!goal || Math.hypot(v.x - goal[0], v.z - goal[1]) < 14 || u.left() < 4) { if (goal) got++; goal = [plan.AV[Math.floor(r() * plan.NX)].p, plan.ST[Math.floor(r() * plan.NZ)].p]; u.go(goal[0], goal[1], seed & 1); }
      T.update(1 / 60, f, [v]); L.length = 0; for (const c of T.cars) L.push(c.body); for (const c of T.parked) L.push(c.body);
      const t = performance.now(); u.steer(1 / 60, L); ms += performance.now() - t; n++; let most = 0;
      for (let k = 0; k < 2; k++) { u.step(); for (const c of [...T.cars, ...T.parked]) { const b = c.body; if (Math.abs(b.x - v.x) > 6.5 || Math.abs(b.z - v.z) > 6.5) continue; const s = carCar(v, b, DT); if (s > 0.5) { most = Math.max(most, s); if (c.st) T.bump(c); else b.awake = true; } } for (const c of [...T.cars, ...T.parked]) if (c.body.awake) c.body.step(DT, W); }
      since += 1 / 60; if (most) { if (since > 1) { hits++; } if (most > 4 && since > 1) hard++; since = 0; } for (const h of v.hits) if (h[4] > 1.5) wall++; v.hits.length = 0; km += v.speed / 60000; if (v.speed < 0.6) { halt += 1 / 60; still += 1 / 60; if (still > 6 && process.env.WHY) { still = 0; const sy = f.fx, cy = f.fz; console.log('  stands', seed, v.x.toFixed(0), v.z.toFixed(0), 'yaw', v.yaw.toFixed(2), 'back', u.back.toFixed(1), JSON.stringify(u.ctl), L.map((b) => [(b.x - v.x) * sy + (b.z - v.z) * cy, (b.x - v.x) * cy - (b.z - v.z) * sy, b.vx || 0, b.vz || 0].map((q) => +q.toFixed(1))).filter((q) => Math.hypot(q[0], q[1]) < 9).join(' | ')); } } else still = 0;
    }
  }
  res[top] = { hits, hard, wall, km }; console.log(`top ${Math.round(top * 3.6)} km/h: ${km.toFixed(1)} km, ${hits} touches (${(hits / km).toFixed(1)} a km), ${hard} hard, ${wall} wall, ${got} places reached, ${halt.toFixed(0)} of 300 s standing, ${(ms / n).toFixed(3)} ms a step`);
}
const bad = Object.values(res).some((r) => r.hits / r.km > 4.5 || r.hard / r.km > 2); console.log(bad ? 'FAIL drivers hit too much' : 'all checks passed'); process.exitCode = bad ? 1 : 0;
