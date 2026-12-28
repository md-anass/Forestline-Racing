// Checks that the parts of the car do what they should. Run: npm run test:driving
import { looks, flat, ctl, Vehicle, derive, DT } from './cars.mjs';
let bad = 0; const ok = (name, pass, note) => { if (!pass) bad++; console.log(pass ? 'ok  ' : 'FAIL', name.padEnd(62), note); }, car = (id) => looks.find((l) => l.id === id), n = (v, d = 1) => v.toFixed(d);
const make = (s, surf = 0, opt = {}) => Object.assign(new Vehicle(s, flat(surf)), opt), roll = (v, sp) => { v.reset(0, 0, 0); v.vz = v.speed = sp; return v; };
const launch = (s, surf, opt, to = 27.78) => { const v = make(s, surf, opt); let t = 0, spin = 0; while (v.speed < to && t < 60) { v.step(DT, ctl(1)); t += DT; spin = Math.max(spin, ...v.wh.map((w) => w.k)); } return { t, spin, v }; };
const stop = (s, surf, opt, steer = 0) => { const v = roll(make(s, surf, opt), 27.78); let t = 0, lock = 0, k = 0; while (v.speed > 1 && t < 40) { v.step(DT, ctl(0, 1, steer)); t += DT; k++; if (v.wh.some((w) => Math.abs(w.om) < 0.5 && v.speed > 5)) lock++; } return { d: Math.hypot(v.x, v.z), turn: Math.abs(v.x), lock: lock / k, yaw: v.yaw }; };
// driver aids
for (const id of ['halden', 'kestrel', 'meridian']) {
  const s = car(id), a = stop(s, 0, {}), b = stop(s, 0, { abs: false }), c = stop(s, 0, {}, 0.5), d = stop(s, 0, { abs: false }, 0.5);
  ok(`${s.name}: ABS keeps the wheels turning, without it they lock`, a.lock < 0.05 && b.lock > 0.4, `locked ${n(a.lock * 100, 0)}% / ${n(b.lock * 100, 0)}%, ${n(a.d)} m / ${n(b.d)} m`);
  ok(`${s.name}: steers while braking only with ABS`, c.turn > d.turn * 1.5, `moved aside ${n(c.turn)} m / ${n(d.turn)} m`);
  const e = launch(s, 0, {}), f = launch(s, 0, { tc: false }); ok(`${s.name}: traction control limits wheelspin`, e.spin < 0.2 && f.spin > e.spin, `slip ${n(e.spin, 2)} / ${n(f.spin, 2)}, 0-100 ${n(e.t)} s / ${n(f.t)} s`);
}
{ const s = car('halden'), a = launch(s, 1, {}), b = launch(s, 1, { tc: false }); ok('Halden V8 on snow: traction control helps', a.t < b.t, `0-100 ${n(a.t)} s / ${n(b.t)} s`); const v = make(s, 0, { abs: false, tc: true }), w = make(s, 0, { abs: true, tc: false }); ok('ABS and traction control are separate switches', !v.abs && v.tc && w.abs && !w.tc, ''); }
// gear ratios and gearbox
{ const s = car('halden'), sh = { ...s, final: s.final * 1.35 }, lo = { ...s, final: s.final * 0.8 }, a = launch(s, 0, {}, 22), b = launch(sh, 0, {}, 22), v = make(s), force = (x, g, r) => { const q = roll(make(x, 0, { manual: true, tc: false }), r); q.step(DT, ctl(0)); q.g = g; q.shiftT = 0; for (let i = 0; i < 30; i++) q.step(DT, ctl(1)); return q.ax; };
  ok('shorter final drive pulls harder in the same gear', force(sh, 3, 25) > force(s, 3, 25) * 1.15 && force(s, 3, 25) > force(lo, 3, 25) * 1.1, `${n(force(lo, 3, 25), 2)} < ${n(force(s, 3, 25), 2)} < ${n(force(sh, 3, 25), 2)} m/s2`);
  ok('each higher gear pulls less at the same speed', [2, 3, 4, 5].every((g) => force(s, g, 25) > force(s, g + 1, 25)), [2, 3, 4, 5, 6].map((g) => n(force(s, g, 25), 2)).join(' '));
  let cut = 9, pre = 0, up = 0; for (let i = 0; i < 120 * 12; i++) { const g = v.g; v.step(DT, ctl(1)); if (v.g > g) up++; if (v.shiftT > 0.02) cut = Math.min(cut, v.wh[2].k); else pre = Math.max(pre, v.wh[2].k); } ok('drive is cut while the gear changes', cut < 0.005 && pre > 0.03 && up >= 2, `${up} changes, driven-wheel slip ${n(pre, 3)} then ${n(cut, 3)}`);
  const m = roll(make(s, 0, { manual: true }), 30); m.step(DT, ctl(0)); const g0 = m.g; for (let i = 0; i < 600; i++) m.step(DT, ctl(1)); const stay = m.g === g0; ok('manual: stays in gear until asked, then changes', stay && m.shift(1) && m.g === g0 + 1, `gear ${g0} > ${m.g}`);
  const h = roll(make(s, 0, { manual: true }), 50); h.step(DT, ctl(0)); let k = 0; while (h.shift(-1)) k++; ok('manual: refuses a change that would over-rev', (h.speed / s.R) * h.d.ratio[h.g - 1] * 9.549 <= h.d.red * 1.02 && h.g > 1, `lowest gear at 180 km/h: ${h.g}`);
  const c1 = roll(make(s, 0, { manual: true }), 25), c2 = roll(make(s, 0, { manual: true }), 25); for (const [q, g] of [[c1, 2], [c2, 5]]) { q.step(DT, ctl(0)); q.g = g; for (let i = 0; i < 240; i++) q.step(DT, ctl(0)); } ok('engine braking is stronger in a low gear', c1.speed < c2.speed - 0.5, `after 2 s: ${n(c1.speed * 3.6)} / ${n(c2.speed * 3.6)} km/h`); }
// driven wheels: the same car, three layouts
{ const s = car('brenner'), L = { RWD: { ...s, awd: 0 }, AWD: { ...s, awd: 0.4 }, FWD: { ...s, awd: 1 } }, r = {}; for (const k in L) { const q = launch(L[k], 1, {}), v = roll(make(L[k], 1, { tc: false }), 14); let sl = 0; for (let i = 0; i < 180; i++) { v.step(DT, ctl(1, 0, 0.35)); sl = Math.max(sl, Math.abs(Math.atan2(v.vS, Math.abs(v.vF)))); } r[k] = { t: q.t, sl }; }
  ok('all-wheel drive is quickest away on snow', r.AWD.t < r.RWD.t && r.AWD.t < r.FWD.t, Object.entries(r).map(([k, v]) => `${k} ${n(v.t)} s`).join(', ')); ok('power swings the tail with rear drive, not with front drive', r.RWD.sl > r.FWD.sl * 1.5, Object.entries(r).map(([k, v]) => `${k} ${n(v.sl * 57.3, 0)} deg`).join(', ')); }
// body movement and stability, every car
for (const s of looks) {
  const v = roll(make(s), 25); let r = 0, p = 0, on = true; for (let i = 0; i < 480; i++) { v.step(DT, ctl(0.3, 0, 0.3)); r = Math.max(r, Math.abs(v.roll)); on &&= Number.isFinite(v.x); } v.reset(0, 0, 0); v.vz = 30; for (let i = 0; i < 60; i++) { v.step(DT, ctl(0, 1)); p = Math.min(p, v.pitch); }
  const w = roll(make(s), 40); for (let i = 0; i < 960; i++) w.step(DT, ctl(0.4, 0, i < 60 ? 0.35 : i < 120 ? -0.35 : 0)); const st = stop(s, 0, {}), beta = Math.abs(Math.atan2(w.vS, w.vF));
  ok(`${s.name}: leans and dives, survives a lane change at 144 km/h`, on && r > 0.004 && r < 0.12 && p < -0.004 && p > -0.12 && beta < 0.05 && w.speed > 25 && Math.abs(st.yaw) < 0.02, `lean ${n(r * 57.3)} deg, dive ${n(-p * 57.3)} deg, slide after ${n(beta * 57.3)} deg`);
}
// drifting: flick, handbrake, then hold it with throttle and counter-steer
for (const [id, surf] of [['halden', 0], ['corsair', 0], ['halden', 2], ['valken', 2]]) {
  const s = car(id), v = roll(make(s, surf, { tc: false }), surf ? 16 : 20); let hold = 0, max = 0; for (let i = 0; i < 960; i++) { const b = Math.atan2(v.vS, Math.max(1, Math.abs(v.vF))), a = Math.abs(b); if (i < 70) v.step(DT, ctl(0.6, 0, 1, i > 20)); else v.step(DT, ctl(a > 0.65 ? 0.25 : a < 0.3 ? 1 : 0.65, 0, Math.min(1, Math.max(-1, 0.25 + (a - 0.45) * -2.2)))); max = Math.max(max, a); if (i > 70 && a > 0.17 && a < 1.2 && v.speed > 5) hold += DT; }
  ok(`${s.name}: holds a drift on ${surf ? 'ice' : 'asphalt'}`, hold > 3, `${n(hold)} s of 7.4 s, up to ${n(max * 57.3, 0)} deg`);
}
{ const v = make(car('kestrel')); for (let i = 0; i < 600; i++) v.step(DT, ctl(0)); ok('a parked car stays put', Math.hypot(v.x, v.z) < 0.01 && Math.abs(v.vy) < 0.01, ''); for (let i = 0; i < 360; i++) v.step(DT, ctl(0, 1)); ok('brake from standstill reverses', v.vF < -5 && v.gear === 0, `${n(v.vF * 3.6)} km/h`); }
console.log(bad ? `${bad} checks failed` : 'all checks passed'); process.exitCode = bad ? 1 : 0;
