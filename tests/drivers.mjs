// Runs opponents and traffic through the real world without a browser and checks how they drive. Run: npm run test:ai
// A part can be run alone: node tests/drivers.mjs loop | forest | city | ice | basics | recovery | obstacles | traffic | levels. Without a part all of them run, four at a time.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ai, looks, World, DT, contact, derive } from './cars.mjs';
const { Pilot, env, signal, stopsOf, speeds, racing, shape, LEVELS } = ai, world = new World(); world.scatter(); const only = process.argv.slice(2), want = (k) => !only.length || only.includes(k); let bad = 0;
if (!only.length) {
  const L = ['loop', 'city', 'ice', 'levels', 'traffic', 'forest', 'recovery', 'obstacles', 'basics'], run = (k) => new Promise((done) => { let out = ''; const c = spawn(process.execPath, [fileURLToPath(import.meta.url), k]); c.stdout.on('data', (d) => (out += d)); c.stderr.on('data', (d) => (out += d)); c.on('close', (code) => { console.log(out.trimEnd()); if (code) bad++; done(); }); });
  await Promise.all([0, 1, 2, 3].map(async () => { while (L.length) await run(L.shift()); })); console.log(bad ? `${bad} part(s) with failures` : 'all parts passed'); process.exit(bad ? 1 : 0);
}
const ok = (name, pass, info = '') => { console.log(pass ? 'ok  ' : 'FAIL', name.padEnd(74), info); if (!pass) bad++; }, n = (v, d = 1) => v.toFixed(d), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
for (const s of looks) s.top = derive(s).top; const EV = { loop: ['loop', 1, 8.2], forest: ['forest', 1, 7.6], city: ['city', 3, 6.4], ice: ['ice', 2, 2.7] }, o = {};
const reset = () => { env.world = world; env.race = env.player = null; env.cars = []; env.cops = []; env.t = 0; for (const s of world.slabs) s.rest(); for (const r of world.rails) for (const l of r.L) l.out = 0; world.rev++; };
// One step for every car, with the same car-to-car contact as in the game
function tick(go = true) {
  const L = env.cars; for (const c of L) { env.eye = c; c.step(DT, go); } const P = env.player;
  for (let i = 0; i < L.length; i++) { if (P) contact.carCar(P, L[i].ph, DT); for (let k = i + 1; k < L.length; k++) contact.carCar(L[i].ph, L[k].ph, DT); }
  for (const s of world.slabs) if (s.awake) s.step(DT, world); env.t += DT;
}
// A whole race of five opponents, all simulated in full. Counts everything a tidy driver would not do.
function race(ev, first, level = 'normal', watch = null) {
  reset(); const [k, laps, alat] = EV[ev], p = world.paths[k], s0 = p.closed ? 70 : 30, l = LEVELS[level], start = s0 + 34, end = p.closed ? start + p.len * laps : p.len - 30, S = { off: 0, spin: 0, resets: 0, hard: 0, air: 0, times: [], where: [], top: 0 };
  env.race = { dist: 0 };
  for (let i = 0; i < 5; i++) env.cars.push(new Pilot(looks[(first + i) % looks.length], p, s0 + 0.5 + i * 6.5, i % 2 ? -2.4 : 2.4, (alat * (0.9 + 0.035 * ((i * 2) % 5)) * l.skill) / 9.81, { race: true, power: l.power, band: l.band, wide: ev === 'ice' ? 4.5 : 3.2, limit: ev === 'ice' ? 6 : 4.4 }));
  const st = env.cars.map(() => ({ off: 0, spin: 0, hit: 0 })), wide = ev === 'ice' ? 9 : 6.4; let t = 0;
  for (let i = 0; t < 420; i++) {
    env.race.dist = env.cars.reduce((a, c) => a + c.s, 0) / 5; tick(); t += DT; if (watch && watch(t, i)) break; if (i % 4) continue;
    env.cars.forEach((c, j) => {
      const q = st[j], h = c.ph; h.hits.length = 0; if (!c.done && c.s >= end - (p.closed ? 0 : 4)) { c.done = t; S.times.push(+n(t)); } if (c.done) return;
      S.top = Math.max(S.top, h.speed); p.at(p.closed ? c.s : Math.min(c.s, p.len - 1), o); const lat = Math.abs((h.x - o.x) * Math.cos(o.yaw) - (h.z - o.z) * Math.sin(o.yaw)), a = Math.abs(wrap(h.yaw - o.yaw)), at = `${Math.round(c.s)} ${c.spec.id} ${Math.round(h.speed * 3.6)}`;
      if (lat > wide) { if (!q.off) { S.off++; S.where.push('off ' + at); } q.off = 1; } else if (lat < wide - 1) q.off = 0;
      if (a > 1.2 && h.speed > 3) { if (!q.spin) { S.spin++; S.where.push('spin ' + at); } q.spin = 1; } else if (a < 0.4) q.spin = 0;
      if (h.crushed - q.hit > 35e3) { S.hard++; S.where.push('hit ' + at); } q.hit = h.crushed; S.air = Math.max(S.air, h.airT);
    });
    if (env.cars.every((c) => c.done)) break;
  }
  S.resets = env.cars.reduce((a, c) => a + c.resets, 0); return S;
}
if (only[0] === 'tune') { // node tests/drivers.mjs tune city look=0.2,w=2 look=0.3,w=2: compare steering settings by how closely the cars keep to their line
  for (const set of only.slice(2)) { for (const q of set.split(',')) { const [k, v] = q.split('='); ai.TUNE[k] = +v; } const E = []; const r = race(only[1], 0, 'normal', (t, i) => { if (i % 24 === 0) for (const c of env.cars) if (!c.done && c.ph.speed > 5) { const m = c.line(c.s, 0, {}); E.push(Math.abs((c.ph.x - m.x) * Math.cos(m.yaw) - (c.ph.z - m.z) * Math.sin(m.yaw) + m.lat - c.lat)); } return false; }); E.sort((a, b) => a - b); console.log(only[1], set.padEnd(34), 'error m', n(E[E.length >> 1], 2), n(E[Math.floor(E.length * 0.95)], 2), n(E[Math.floor(E.length * 0.99)], 2), 'off', r.off, 'spin', r.spin, 'times', Math.min(...r.times), Math.max(...r.times)); } process.exit(0);
}
if (only[0] === 'watch') { // node tests/drivers.mjs watch loop 3 kestrel 450 520: print what one car does on a stretch of road
  const [, ev, first, id, a, b, every = 24] = only; let k = 0; race(ev, +first, 'normal', (t, i) => { const c = env.cars.find((q) => q.spec.id === id), h = c && c.ph; if (!h || c.s < +a || c.s > +b || i % +every || k++ > 60) return k > 60; const m = c.line(c.s, 0, {}), here = (h.x - m.x) * Math.cos(m.yaw) - (h.z - m.z) * Math.sin(m.yaw) + m.lat; console.log(n(t), 's', n(c.s, 0), 'v', n(h.speed * 3.6, 0), 'want', n(c.want * 3.6, 0), 'at', n(here), 'aim', n(c.lat), 'steer', n(c.ctl.steer, 2), 'thr', n(c.ctl.throttle, 2), 'br', n(c.ctl.brake, 2), 'slip', n(h.slip, 2), 'side', c.side, 'block', n(c.block), 'stuck', n(c.stuck), 'rev', n(c.rev), 'yaw', n(wrap(h.yaw - m.yaw), 2), h.air ? 'AIR' : '', 'near', env.cars.filter((q) => q !== c && Math.abs(q.s - c.s) < 25).map((q) => `${q.spec.id}:${n(q.s - c.s, 0)}`).join(' ')); }); process.exit(0);
}
for (const ev of ['loop', 'forest', 'city', 'ice']) if (want(ev)) {
  const T = { off: 0, spin: 0, resets: 0, hard: 0, times: [], where: [], air: 0, done: 0 };
  for (const f of [0, 3, 6, 9]) { const r = race(ev, f); for (const k of ['off', 'spin', 'resets', 'hard']) T[k] += r[k]; T.times.push(Math.min(...r.times) + '-' + Math.max(...r.times)); T.where.push(...r.where); T.air = Math.max(T.air, r.air); T.done += r.times.length; }
  ok(`${ev}: 20 opponents finish, nobody has to be put back on the road`, T.done === 20 && T.resets === 0, `${T.done} finished, ${T.resets} put back, times ${T.times.join(' ')} s`);
  ok(`${ev}: they stay on the road and do not spin`, T.off <= 1 && T.spin <= 1, `${T.off} off, ${T.spin} spins, ${T.hard} hard knocks, longest jump ${n(T.air, 2)} s`); if (T.where.length) console.log('      ', T.where.slice(0, 24).join(', '));
}
const look = (id) => looks.find((l) => l.id === id), sedan = looks.filter((l) => l.sedan).length ? looks.filter((l) => l.sedan) : ['nordwind', 'halden', 'meridian'].map(look), latOf = (c) => { const m = c.path.at(((c.s % c.path.len) + c.path.len) % c.path.len, o), y = m.yaw + (c.dir < 0 ? Math.PI : 0); return (c.ph.x - m.x) * Math.cos(y) - (c.ph.z - m.z) * Math.sin(y); };
const secs = (s, fn, go = true) => { for (let i = 0; i < s / DT; i++) { tick(go); for (const c of env.cars) c.ph.hits.length = 0; if (fn && fn(i * DT, i)) return i * DT; } return s; };
const wreck = (p, s, lat, yaw = 0) => { const m = p.at(s, {}), k = world.slabs[0]; k.x = m.x + Math.cos(m.yaw) * lat; k.z = m.z - Math.sin(m.yaw) * lat; k.yaw = m.yaw + yaw; k.vx = k.vz = k.r = 0; k.y = world.ground(k.x, k.z, {}).h; world.rev++; return k; };
if (want('levels')) {
  // ---- the Opponents setting: harder means faster, and still on the road
  const T = {}; let off = 0, put = 0; for (const l of ['easy', 'normal', 'hard']) { const r = race('forest', 3, l), q = race('forest', 0, l); T[l] = [...r.times, ...q.times].reduce((a, b) => a + b, 0) / 10; off += r.off + q.off; put += r.resets + q.resets; }
  ok('Easy, Normal and Hard opponents really differ in pace', T.easy > T.normal + 2 && T.normal > T.hard + 2, `${n(T.easy)}, ${n(T.normal)} and ${n(T.hard)} s through the forest`); ok('they keep the road at every setting', off <= 2 && !put, `${off} off, ${put} put back in 30 drives`);
}
if (want('basics')) {
  // ---- speed for bends, crests and slopes, from the tyres and the weight on them
  const flat = { n: 200, closed: true, step: 4, len: 800, curv: new Float32Array(200).fill(1 / 100), i: (k) => ((k % 200) + 200) % 200, shape: { grade: new Float32Array(200), kv: new Float32Array(200) } };
  const v0 = speeds(flat, world, 0.8, 90)[50]; ok('level bend of 100 m radius: v = sqrt(mu g R)', Math.abs(v0 - Math.sqrt(0.8 * 9.81 * 100)) < 0.1, `${n(v0 * 3.6)} km/h`);
  flat.shape.kv.fill(-0.004); const v1 = speeds(flat, world, 0.8, 90)[50]; flat.shape.kv.fill(0.004); const v2 = speeds(flat, world, 0.8, 90)[50]; ok('the same bend is taken slower over a crest and faster through a dip', v1 < v0 * 0.9 && v2 > v0 * 1.1, `${n(v1 * 3.6)} and ${n(v2 * 3.6)} km/h`);
  const c = signal; let clash = 0, both = 0; for (let t = 0; t < 24; t += 0.1) for (let k = 0; k < 30; k++) { const a = c(k, false, t), b = c(k, true, t); if (a && b) clash++; if (a === 2 || b === 2) both++; } ok('crossing streets never have a green or amber light together, and both get their turn', !clash && both > 0, `${clash} clashes`);
  const stops = stopsOf(world.paths.city, 1); ok('east-west streets obey the big lamps, which face them', stops.every((q) => { const y = world.paths.city.at(q.s, {}).yaw; return q.across === Math.abs(Math.sin(y)) < 0.7; }));
  ok('the city circuit knows where its lights are', stops.length > 8, `${stops.length} stop lines`);
}
if (want('recovery')) {
  // ---- knocked about: every car is thrown sideways, backwards or off the road and has to get going again by itself
  const p = world.paths.loop; let back = 0, put = 0, slow = 0, total = 0, note = []; for (const [k, dy, side, v, r] of [['spun round', Math.PI, 0, 0, 0], ['sideways on the road', 1.6, 2, 12, 0], ['spinning at speed', 0.4, 0, 30, 3], ['in the snow beside the road', 0.5, 9, 5, 0], ['facing the rail', -1.4, 4, 3, 0]]) for (const id of ['kestrel', 'halden', 'meridian', 'torrente']) {
    reset(); env.race = { dist: 1000 }; const c = new Pilot(look(id), p, 5600, 0, 0.8, { race: true }), h = c.ph, m = p.at(5600, {}); env.cars = [c]; h.reset(m.x + Math.cos(m.yaw) * side, m.z - Math.sin(m.yaw) * side, m.yaw + dy); h.vx = Math.sin(m.yaw) * v; h.vz = Math.cos(m.yaw) * v; h.r = r; total++;
    const t = secs(20, () => { env.race.dist = c.s; return h.speed > 14 && Math.abs(latOf(c)) < 5 && Math.abs(wrap(h.yaw - p.at(c.s, o).yaw)) < 0.3; }); if (t < 20) back++; else note.push(id + ' ' + k); put += c.resets; slow = Math.max(slow, t); }
  ok('after a spin, a knock or a trip into the snow a car drives on by itself', back === total && !put, `${back} of ${total}, slowest ${n(slow)} s, ${put} put back ${note.join(', ')}`);
  // ---- hit in a race: rammed from the side at speed
  let fine = 0, all = 0; for (const id of ['kestrel', 'nordwind', 'halden']) for (const push of [3, 6, 9]) { reset(); env.race = { dist: 5000 }; const c = new Pilot(look(id), p, 5000, 0, 0.8, { race: true }); env.cars = [c]; c.put(40); c.resets = 0; secs(1.5); const h = c.ph, y = h.yaw; h.vx += Math.cos(y) * push; h.vz -= Math.sin(y) * push; h.r += push * 0.12; all++; env.race.dist = c.s; const t = secs(15, (t) => t > 1 && h.speed > 20 && Math.abs(latOf(c)) < 5); if (t < 15 && !c.resets) fine++; } ok('rammed sideways at 144 km/h it catches the car or rejoins', fine === all, `${fine} of ${all}`);
}
if (want('obstacles')) {
  // ---- a wreck on the racing line, one in the middle, and a stopped car round a bend
  const p = world.paths.loop; let hit = 0, runs = 0, info = []; for (const s of [760, 3300, 6050]) for (const lat of [-2, 0, 2.5]) { reset(); env.race = { dist: s - 400 }; const c = new Pilot(look(['kestrel', 'halden', 'corsair'][runs % 3]), p, s - 400, 0, 0.8, { race: true }); env.cars = [c]; const k = wreck(p, s, lat, 0.3); const t = secs(40, () => { env.race.dist = c.s; return c.s > s + 40; }); runs++; if (k.moved || c.ph.crushed > 1500 || t >= 40) { hit++; info.push(`${s}/${lat}`); } } ok('opponents steer round a wreck wherever it lies on the road', !hit, `${runs - hit} of ${runs} clean ${info.join(' ')}`);
  // ---- a slow car ahead is overtaken where there is room, without touching
  let past = 0, touch = 0; const L = [600, 3000, 5200, 6100]; for (const s of L) { reset(); env.race = { dist: s }; const a = new Pilot(look('halden'), p, s + 60, 0, 0.2, { race: true, top: 18 }), b = new Pilot(look('kestrel'), p, s, 0, 0.8, { race: true }); env.cars = [a, b]; b.put(25); secs(25, () => { env.race.dist = b.s; return b.s > a.s + 15; }); if (b.s > a.s + 15) past++; if (a.ph.crushed + b.ph.crushed > 1500) touch++; } ok('a slower car is overtaken cleanly', past === L.length && !touch, `${past} of ${L.length} past, ${touch} touched`);
}
if (want('traffic')) {
  // ---- free roam traffic as the game sets it up, ten minutes of it
  reset(); const lp = world.paths.loop, cp = world.paths.city; for (let i = 0; i < 6; i++) env.cars.push(new Pilot(sedan[i % sedan.length], lp, (lp.len * (0.75 + i * 0.045 + (i > 3 ? 0.3 : 0))) % lp.len, -3, (4 * (0.6 + 0.05 * i)) / 9.81, { dir: i % 2 ? -1 : 1, top: 19 + i })); for (let i = 0; i < 3; i++) env.cars.push(new Pilot(sedan[(i + 1) % sedan.length], cp, cp.len * (0.12 + i * 0.3), -3, 3.2 / 9.81, { top: 11 }));
  const st = env.cars.map(() => ({ s: 0, d: 0, was: null, still: 0, longest: 0 })); let off = 0, wrong = 0, seen = 0, ran = 0, crossings = 0, gap = 1e9, hard = 0, jerk = 0, waits = 0, stops = stopsOf(cp, 1);
  secs(300, (t, i) => { if (i % 6) return; env.cars.forEach((c, j) => { const h = c.ph, q = st[j]; seen++; const l = latOf(c); if (Math.abs(l) > 5.2) off++; if (l > 0) wrong++; hard = Math.max(hard, h.crushed); q.still = h.speed < 0.5 ? q.still + 0.05 : 0; q.longest = Math.max(q.longest, q.still); if (q.v !== undefined) jerk = Math.max(jerk, (h.speed - q.v) / 0.05); q.v = h.speed;
    if (c.path === cp) for (const e of stops) { const a = q.was, b = c.s; if (a !== null && a < e.s + 1.5 && b >= e.s + 1.5 && b - a < 5) { crossings++; if (signal(e.k, e.across, env.t) === 0) ran++; } } if (q.still > 1 && q.still < 1.06) waits++; q.was = c.s; q.d += h.speed * 0.05; }); });
  ok('traffic keeps to its own lane', off === 0 && wrong / seen < 0.005, `${n((100 * wrong) / seen, 2)}% of the time over the middle, ${off} off the road`); ok('nobody drives through a red light', !ran && crossings > 20 && waits > 5, `${crossings} lights passed, ${ran} on red, ${waits} stops`); ok('it pulls away gently and never gets stuck', jerk < 4.5 && st.every((q) => q.longest < 12 && q.d > 1000), `hardest acceleration ${n(jerk)} m/s2, longest stop ${n(Math.max(...st.map((q) => q.longest)))} s, least distance ${n(Math.min(...st.map((q) => q.d)), 0)} m`); ok('no crashes and nobody put back', hard < 1500 && env.cars.every((c) => !c.resets), `${env.cars.reduce((a, c) => a + c.resets, 0)} put back`);
  // ---- a queue: the car behind stops short of the one in front and follows it at a safe distance
  reset(); const a = new Pilot(sedan[0], lp, 6100, -3, 0.35, { top: 20 }), b = new Pilot(sedan[1], lp, 6050, -3, 0.35, { top: 24 }); env.cars = [a, b]; a.put(14); b.put(14); const between = () => Math.hypot(a.ph.x - b.ph.x, a.ph.z - b.ph.z) - a.ph.hl - b.ph.hl; let least = 1e9; secs(12, () => { least = Math.min(least, between()); }); const follow = between(), sp = b.ph.speed; secs(4.5, () => { least = Math.min(least, between()); a.ctl.throttle = 0; a.ctl.brake = a.ph.speed > 1 ? 1 : 0; a.ctl.hand = a.ph.speed <= 1; a.n = 9; return false; }); ok('keeps a safe distance and stops behind a car that brakes hard', least > 0.8 && follow > sp * 0.7, `${n(follow)} m behind at ${n(sp * 3.6, 0)} km/h, closest ${n(least)} m`);
  // ---- a wreck in its lane: wait, look, go round, come back
  let good = 0; const W = [['clear', 0], ['oncoming', 1]]; for (const [name, on] of W) { reset(); const c = new Pilot(sedan[0], lp, 6000, -3, 0.35, { top: 18 }); env.cars = [c]; c.put(12); if (on) { const e = new Pilot(sedan[1], lp, 6235, -3, 0.35, { top: 18, dir: -1 }); e.put(15); env.cars.push(e); } for (const q of env.cars) q.resets = 0; const k = wreck(lp, 6120, -3), x0 = k.x, z0 = k.z; let t = secs(60, () => c.s > 6160 && Math.abs(latOf(c) + 3) < 0.6); if (t < 60 && Math.hypot(k.x - x0, k.z - z0) < 0.05 && env.cars.every((q) => q.ph.crushed < 1500 && !q.resets)) good++; console.log('       ', name, n(t), 's, wreck moved', n(Math.hypot(k.x - x0, k.z - z0), 2), 'at', n(c.s, 0), n(latOf(c))); } ok('goes round a stopped car, giving way to oncoming traffic', good === 2, `${good} of 2`);
}
if (bad) process.exitCode = 1;
