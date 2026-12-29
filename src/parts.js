// The workshop: every part that can be fitted, what it costs, what it needs, and how a car's own numbers change when it is on.
// `built(car, build)` turns a car and its build into the record the physics drives, so a part cannot do anything on paper that it does not do on the road.
// No browser code here: the tests load this file in node.
import { clamp, lerp, smooth } from './noise.js';
import { SPECS, UNITS } from './specs.js';
import { derive, torqueAt } from './physics.js';

const TURBO = 0.8182; // share of extra torque per bar from a turbocharger; one bar then makes 45 % of the torque, the figure the physics has always used for turbo lag
const BLOWN = 0.62; // the same for a supercharger, which the crankshaft has to turn
export const peakOf = (T) => T.reduce((m, p) => Math.max(m, p[1]), 0), redOf = (T) => T[T.length - 1][0];
export const boosted = (u, p) => u.asp !== 'na' || !!p.air;
const unitOf = (c, p) => UNITS[p.engine] || UNITS[c.id], isTurbo = (u, p) => (p.air ? p.air !== 3 : u.asp !== 'na' && u.asp !== 'sc');

// ---- the shelf. n name, p price in credits, t what it does. `no(car, parts)` says why a part cannot go on this car; the first option is always what the factory fitted.
const need = (k, lv, why) => (c, p) => ((p[k] || 0) < lv ? why : '');
export const PARTS = {
  swap: { tab: 'engine', name: 'Engine', swap: true },
  ecu: { tab: 'engine', name: 'Engine computer', o: [{ n: 'Factory map' }, { n: 'Sport map', p: 1800, t: 'Earlier ignition, a little more boost, quicker throttle.' }, { n: 'Race map', p: 4200, t: 'Unlocks boost pressure, rev limit and low-gear power.' }] },
  inner: { tab: 'engine', name: 'Engine internals', o: [{ n: 'Factory' }, { n: 'Cams and head work', p: 5200, t: 'Breathes better and revs 4 % higher.' }, { n: 'Forged pistons and rods', p: 9800, t: 'Revs 7 % higher and stands half a bar more boost.' }, { n: 'Full race build', p: 18500, t: 'Revs 11 % higher and stands one bar more boost.' }] },
  air: { tab: 'engine', name: 'Forced induction', o: null }, // depends on the engine: see airOptions
  cooler: { tab: 'engine', name: 'Intercooler', o: [{ n: 'Factory' }, { n: 'Front-mounted', p: 1900, t: 'Colder charge air: more torque from the same boost, and 0.2 bar more before the engine knocks.' }, { n: 'Water-cooled', p: 4300, t: 'Colder still, 0.4 bar more headroom.' }], no: (c, p) => (boosted(unitOf(c, p), p) ? '' : 'Only useful on an engine with a turbo or supercharger') },
  intake: { tab: 'engine', name: 'Intake', o: [{ n: 'Factory' }, { n: 'Sport filter', p: 700, t: 'A little more air at high revs.' }, { n: 'Race intake', p: 1900, t: 'Bigger throttle and runners: more top-end power.' }] },
  exhaust: { tab: 'engine', name: 'Exhaust', o: [{ n: 'Factory' }, { n: 'Sport exhaust', p: 1200, t: 'Louder, 6 kg lighter, turbos wake sooner.' }, { n: 'Race exhaust', p: 3200, t: 'Loud, 14 kg lighter, frees the top end.' }] },
  rad: { tab: 'engine', name: 'Engine cooling', o: [{ n: 'Factory' }, { n: 'Larger radiator', p: 900, t: 'Holds full power with 25 % more heat.' }, { n: 'Race cooling', p: 2400, t: 'Holds full power with 60 % more heat.' }] },
  gearbox: { tab: 'drive', name: 'Gearbox', o: [{ n: 'Factory' }, { n: 'Sport gearbox', p: 4800, t: 'Changes a third quicker. Unlocks the final drive.' }, { n: 'Race gearbox', p: 12500, t: 'Changes in under half the time, 8 kg lighter. Unlocks every ratio.' }] },
  clutch: { tab: 'drive', name: 'Clutch', o: [{ n: 'Factory' }, { n: 'Sport clutch', p: 1300, t: 'Holds 70 % more torque than the factory engine makes.' }, { n: 'Race clutch', p: 3100, t: 'Holds 160 % more. Bites quicker.' }] },
  diff: { tab: 'drive', name: 'Differential', o: [{ n: 'Factory' }, { n: 'Limited-slip', p: 2600, t: 'Unlocks how firmly the driven wheels are held together.' }, { n: 'Race differential', p: 6400, t: 'Full range; on all-wheel drive also the split between front and rear.' }] },
  susp: { tab: 'handling', name: 'Suspension', o: [{ n: 'Factory' }, { n: 'Sport springs', p: 1600, t: '15 mm lower, 15 % stiffer.' }, { n: 'Adjustable coilovers', p: 5400, t: 'Unlocks height, springs, dampers and anti-roll bars.' }] },
  tyre: { tab: 'handling', name: 'Tyre compound', o: [{ n: 'Factory' }, { n: 'Sport', p: 900, g: 0.06, i: -0.04, s: -0.03, t: 'More grip on asphalt.' }, { n: 'Semi-slick', p: 2200, g: 0.12, i: -0.2, s: -0.14, t: 'Much more grip on asphalt, poor on snow and ice.' }, { n: 'Slick', p: 4600, g: 0.18, i: -0.4, s: -0.35, t: 'Asphalt only. Helpless on snow and ice.' }, { n: 'Winter', p: 1100, g: -0.08, i: 0.35, s: 0.14, t: 'For snow and ice; less grip on asphalt.' }, { n: 'Hard drift', p: 800, g: -0.13, i: -0.05, s: -0.03, t: 'Lets go early and evenly.' }] },
  width: { tab: 'handling', name: 'Tyre width', o: [{ n: 'Factory' }, { n: '+10 mm', p: 500, w: 0.01, t: 'A little more grip, a little more drag.' }, { n: '+20 mm', p: 900, w: 0.02, t: 'The widest that fits under factory arches.' }, { n: '+40 mm', p: 1900, w: 0.04, t: 'Needs the wide body kit.' }], no: (c, p, i, l) => (i === 3 && !l.wide ? 'Rubs on the arches: fit the wide body kit first' : '') },
  brake: { tab: 'handling', name: 'Brakes', o: [{ n: 'Factory' }, { n: 'Sport discs and pads', p: 2100, t: 'Stronger, and stay strong when hot. Unlocks strength and balance.' }, { n: 'Carbon-ceramic', p: 9200, t: 'Strongest, 16 kg lighter, almost no fade.' }] },
  light: { tab: 'handling', name: 'Weight', o: [{ n: 'Factory' }, { n: 'Stripped cabin', p: 2400, t: '4 % lighter.' }, { n: 'Carbon panels', p: 8800, t: '8 % lighter.' }, { n: 'Race shell', p: 19000, t: '12 % lighter, stiffer steering answer.' }] },
};
// Which blowers an engine can take
export function airOptions(c, p) {
  const u = unitOf(c, p), out = [{ n: u.asp === 'na' ? 'None' : u.asp === 'sc' ? 'Factory supercharger' : `Factory turbo${u.asp === 'turbo' ? '' : 's'}` }];
  if (u.asp === 'na') out.push({ n: 'Single turbo', p: 7800, pb: 0.55, kg: 24, on: 0.4, sp: 0.75, t: '0.55 bar. Big top end, wakes late.' }, { n: 'Twin turbo', p: 12800, pb: 0.75, kg: 38, on: 0.3, sp: 1, t: '0.75 bar from two smaller turbos: wakes sooner.', no: u.cyl < 6 ? 'Needs at least six cylinders' : '' }, { n: 'Supercharger', p: 9900, pb: 0.6, kg: 46, t: '0.6 bar from idle, no lag. The heaviest choice.', no: u.lay === 'flat' && u.at === 'rear' ? 'No room above a rear flat engine' : '' });
  else if (u.asp === 'sc') out.push({ n: 'Smaller pulley', p: 2600, pb: u.pb + 0.2, kg: 0, t: 'Turns the factory unit faster: 0.2 bar more.' }, { n: 'Large supercharger', p: 11200, pb: u.pb + 0.5, kg: 12, t: '0.5 bar more. Needs strong internals.' });
  else out.push({ n: 'Sport turbo', p: 5600, pb: u.pb + 0.3, kg: 3, on: 0.32, sp: 0.88, t: '0.3 bar more, wakes a little later.' }, { n: 'Race turbo', p: 12400, pb: u.pb + 0.8, kg: 8, on: 0.42, sp: 0.66, t: '0.8 bar more at high revs, clear lag. Needs strong internals.' });
  return out;
}
export const optionsOf = (k, c, p) => (k === 'air' ? airOptions(c, p) : PARTS[k].o);
// Engines that go into this car: no hybrids, short enough for the bay, and the right way round
export function fits(c, id) {
  const m = UNITS[c.id], e = UNITS[id]; if (id === c.id) return ''; if (m.hyb) return 'The electric motors are built into this engine'; if (e.hyb) return 'Tied to its own battery and motors'; if (e.bay > 4 && e.cyl === 16) return 'Needs its own four-turbo cooling system';
  const size = e.cyl <= 5 ? 1 : e.cyl === 6 ? 2 : e.cyl === 8 ? 3 : 4; if (m.at === 'rear' && e.lay !== 'flat') return 'Only a flat engine fits behind the rear axle'; if (m.at !== 'rear' && e.lay === 'flat' && e.cyl === 6) return 'Too wide between the front rails'; if (size > m.bay) return 'Too long for this engine bay'; return '';
}
export const swapPrice = (id) => { const d = derive({ ...SPECS[id], R: 0.35, wb: 2.7, W: 1.9 }); return Math.round((3500 + d.hp * 26) / 100) * 100; };
export const engineName = (id) => SPECS[id].engine;
export const priceOf = (k, i, c, p) => (k === 'swap' ? (i ? swapPrice(i) : 0) : (optionsOf(k, c, p)[i] || {}).p || 0);
// Why option i of part k cannot be fitted; empty when it can
export function why(k, i, c, b) {
  const p = b.parts || {}, l = b.look || {}; if (k === 'swap') return i ? fits(c, i) : ''; const P = PARTS[k], O = optionsOf(k, c, p)[i]; if (!O) return 'Not made for this engine'; if (!i) return ''; if (O.no) return typeof O.no === 'function' ? O.no(c, p) : O.no; return P.no ? P.no(c, p, i, l) : '';
}

// ---- adjustments. Each has a range that depends on what is fitted, so the sliders can only reach settings the hardware allows.
export function limits(c, b) {
  const p = b.parts || {}, u = unitOf(c, p), s0 = SPECS[c.id], e = SPECS[p.engine] || s0, air = airOptions(c, p)[p.air || 0] || {}, R = {}, add = (k, o) => { R[k] = o; };
  const red0 = redOf(e.torque), red1 = Math.round((red0 * [1, 1.04, 1.07, 1.11][p.inner || 0]) / 50) * 50, race = p.ecu === 2;
  add('rev', { tab: 'engine', name: 'Rev limit', unit: 'rpm', min: Math.round(red0 * 0.8 / 50) * 50, max: red1, step: 50, std: red1, on: race, need: 'Race map' });
  if (boosted(u, p)) { const have = air.pb ?? u.pb, tough = u.pb + (u.asp === 'na' ? 0.45 : 0.35) + [0, 0.1, 0.5, 1][p.inner || 0], cold = u.pb + (u.asp === 'na' ? 0.5 : 0.4) + [0, 0.2, 0.4][p.cooler || 0] + 0.1 * (p.ecu || 0) + [0, 0, 0.2, 0.4][p.inner || 0], max = Math.min(have + 0.1 * (p.ecu || 0), tough, cold), std = Math.min(max, have + 0.05 * (p.ecu || 0)); add('boost', { tab: 'engine', name: 'Boost pressure', unit: 'bar', min: Math.round(have * 0.5 * 20) / 20, max: Math.floor(max * 20 + 1e-6) / 20, step: 0.05, std: Math.floor(std * 20 + 1e-6) / 20, on: race, need: 'Race map', held: have > max + 1e-6 ? (tough < cold ? 'Held back by the engine internals' : 'Held back by charge heat: fit a better intercooler') : '' }); }
  add('soft', { tab: 'engine', name: 'Power in low gears', unit: '%', min: 50, max: 100, step: 5, std: 100, on: race, need: 'Race map' });
  add('final', { tab: 'drive', name: 'Final drive', unit: ':1', min: r2(s0.final * 0.75), max: r2(s0.final * 1.3), step: 0.01, std: r2(finalOf(c, p)), on: (p.gearbox || 0) >= 1, need: 'Sport gearbox' });
  s0.gears.forEach((g, i) => add(`g${i + 1}`, { tab: 'drive', name: `${ORD[i]} gear`, unit: ':1', min: r2(g * 0.8), max: r2(g * 1.25), step: 0.01, std: g, on: p.gearbox === 2, need: 'Race gearbox' }));
  add('lock', { tab: 'drive', name: 'Differential lock', unit: '%', min: p.diff === 2 ? 0 : 20, max: p.diff === 2 ? 100 : 80, step: 5, std: Math.round(s0.lsd * 100), on: (p.diff || 0) >= 1, need: 'Limited-slip differential' });
  if (s0.awd > 0 && s0.awd < 1) add('split', { tab: 'drive', name: 'Power to the front', unit: '%', min: 15, max: 50, step: 1, std: Math.round(s0.awd * 100), on: p.diff === 2, need: 'Race differential' });
  const co = p.susp === 2, low = p.susp === 1 ? -15 : 0; add('ride', { tab: 'handling', name: 'Ride height', unit: 'mm', min: -45, max: 25, step: 5, std: low, on: co, need: 'Adjustable coilovers' });
  add('spring', { tab: 'handling', name: 'Spring stiffness', unit: '%', min: 75, max: 165, step: 5, std: p.susp === 1 ? 115 : 100, on: co, need: 'Adjustable coilovers' }); add('damp', { tab: 'handling', name: 'Dampers', unit: '%', min: 70, max: 135, step: 5, std: 100, on: co, need: 'Adjustable coilovers' });
  add('arbF', { tab: 'handling', name: 'Front anti-roll bar', unit: '%', min: 0, max: 200, step: 10, std: 100, on: co, need: 'Adjustable coilovers' }); add('arbR', { tab: 'handling', name: 'Rear anti-roll bar', unit: '%', min: 0, max: 200, step: 10, std: 100, on: co, need: 'Adjustable coilovers' });
  add('pf', { tab: 'handling', name: 'Front tyre pressure', unit: 'bar', min: 1.4, max: 3.2, step: 0.1, std: 2.3, on: true }); add('pr', { tab: 'handling', name: 'Rear tyre pressure', unit: 'bar', min: 1.4, max: 3.2, step: 0.1, std: 2.3, on: true });
  add('power', { tab: 'handling', name: 'Brake strength', unit: '%', min: 70, max: 115, step: 5, std: 100, on: (p.brake || 0) >= 1, need: 'Sport brakes' }); add('bias', { tab: 'handling', name: 'Brake balance, front', unit: '%', min: Math.round(s0.bias * 100) - 12, max: Math.round(s0.bias * 100) + 12, step: 1, std: Math.round(s0.bias * 100), on: (p.brake || 0) >= 1, need: 'Sport brakes' });
  add('steer', { tab: 'handling', name: 'Steering response', unit: '%', min: 75, max: 130, step: 5, std: 100, on: true }); return R;
}
const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th'], r2 = (v) => Math.round(v * 100) / 100;
// A swapped engine comes with a final drive that keeps the road speed at the rev limit
const finalOf = (c, p) => { const s = SPECS[c.id]; return UNITS[p.engine] && p.engine !== c.id ? s.final * clamp(redOf(SPECS[p.engine].torque) / redOf(s.torque), 0.76, 1.29) : s.final; };
// The setting in use: the driver's own if the hardware allows it, inside its range, otherwise the standard one
export const setting = (L, b, k) => { const l = L[k]; if (!l) return undefined; const v = (b.tune || {})[k]; return l.on && Number.isFinite(v) ? clamp(v, l.min, l.max) : l.std; };

// ---- bodywork. down: change in downforce area, drag: in drag area, front: share of the new downforce that lands on the front axle
export const BODY = {
  front: { name: 'Front bumper', o: [{ n: 'Factory' }, { n: 'Sport lip', p: 900, down: 0.08, drag: 0.004, front: 0.95 }, { n: 'Race splitter', p: 2400, down: 0.24, drag: 0.015, front: 1 }] },
  back: { name: 'Rear bumper', o: [{ n: 'Factory' }, { n: 'Sport diffuser', p: 1100, down: 0.1, drag: -0.004, front: 0.1 }, { n: 'Race diffuser', p: 2900, down: 0.22, drag: 0.004, front: 0.15 }] },
  hood: { name: 'Bonnet', o: [{ n: 'Factory' }, { n: 'Vented', p: 1200, cool: 0.08, down: 0.03, front: 1 }, { n: 'Air scoop', p: 1400, cool: 0.05, drag: 0.006 }, { n: 'Carbon', p: 2600, kg: -9 }] },
  spoil: { name: 'Spoiler', o: [{ n: 'Factory' }, { n: 'Removed', p: 0, off: 1 }, { n: 'Ducktail', p: 600, down: 0.1, drag: 0.004 }, { n: 'GT wing', p: 1900, down: 0.38, drag: 0.03, kg: 5 }, { n: 'Race wing', p: 4200, down: 0.72, drag: 0.055, kg: 7 }] },
  skirt: { name: 'Side skirts', o: [{ n: 'Factory' }, { n: 'Blades', p: 700, down: 0.03, front: 0.5 }, { n: 'Race skirts', p: 1600, down: 0.09, drag: 0.002, front: 0.5 }] },
  wide: { name: 'Body kit', o: [{ n: 'Factory arches' }, { n: 'Wide body', p: 6800, drag: 0.02, kg: 11, t: '50 mm wider, room for +40 mm tyres.' }] },
};
const at = (T, r) => torqueAt(T, r); // full-throttle torque

// The torque curve with everything fitted. Without changes the factory's own table comes back untouched.
export function curve(c, b) {
  const p = b.parts || {}, e = SPECS[p.engine] || SPECS[c.id], u = unitOf(c, p), L = limits(c, b), T = e.torque, red0 = redOf(T), red = setting(L, b, 'rev'), stretch = redOf(T) * [1, 1.04, 1.07, 1.11][p.inner || 0] / red0, a = airOptions(c, p)[p.air || 0] || {}, pb = L.boost ? setting(L, b, 'boost') : 0;
  const plain = !['ecu', 'inner', 'air', 'cooler', 'intake', 'exhaust'].some((k) => p[k]) && red === red0; const turbo = isTurbo(u, p), ch = turbo ? TURBO : BLOWN, k0 = u.asp === 'sc' ? BLOWN : TURBO; if (plain) return { T, lag: u.asp === 'na' || u.asp === 'sc' || u.hyb ? 0 : 0.45, spool: 1, pb };
  const cold = (u.asp === 'na' ? 0.93 : 1) + [0, 0.03, 0.055][p.cooler || 0], P = [], N = Math.round((red - 1000) / 250), rs = [...new Set([...T.map((q) => q[0]).filter((r) => r < red - 60), ...Array.from({ length: Math.max(1, N) }, (_, i) => 1000 + i * 250), red])].sort((x, y) => x - y);
  for (const r of rs) {
    const q = r / stretch, x = r / red0, hi = smooth(0.35, 0.85, x), top = smooth(0.55, 1, x); let t = at(T, q); if (u.asp !== 'na') t /= 1 + k0 * u.pb;
    t *= 1 + [0, 0.015, 0.035][p.intake || 0] * hi + [0, 0.02, 0.045][p.exhaust || 0] * hi + [0, 0.045, 0.07, 0.11][p.inner || 0] * lerp(0.35, 1, hi) + [0, 0.025, 0.045][p.ecu || 0];
    const wake = a.on ? smooth(a.on * 0.45, a.on, x) : 1; t *= 1 + ch * pb * cold * wake; if (a.on && u.asp !== 'na') t *= 1 + (a.sp < 0.8 ? 0.1 : 0.05) * top; // a bigger turbine chokes later
    P.push([r, Math.round(t * 10) / 10]);
  }
  const share = (ch * pb * cold) / (1 + ch * pb * cold); return { T: P, lag: turbo && !u.hyb ? share : 0, spool: (a.sp || 1) * (1 + [0, 0.1, 0.2][p.exhaust || 0]), pb };
}
// One car with one build, as the physics and the model builder read it. c is the entry from CARS.
export function built(c, b) {
  b = b || {}; const p = b.parts || {}, l = b.look || {}, s0 = SPECS[c.id], own = UNITS[c.id], u = unitOf(c, p), e = SPECS[p.engine] || s0, L = limits(c, b), v = (k) => setting(L, b, k), E = curve(c, b), n = { ...c, base: c, build: b };
  const swap = e !== s0; n.engine = e.engine; n.torque = E.T; n.idle = e.idle; n.ie = e.ie * (p.inner >= 2 ? 0.9 : 1); n.lag = E.lag; n.spool = E.spool; n.pb = E.pb; n.unit = u; n.loud = p.exhaust || 0; n.blown = p.air === 3 && u.asp === 'na' || u.asp === 'sc'; n.puff = isTurbo(u, p) && boosted(u, p);
  const soft = v('soft') / 100; if (soft < 1) n.soft = [soft, (1 + soft) / 2];
  // weight, and where it sits
  let m = c.mass, wf = c.wf; const put = (kg, f) => { wf = (wf * m + f * kg) / (m + kg); m += kg; }, spot = { front: 0.88, mid: 0.3, rear: 0.02, cross: 0.95 }[own.at]; if (swap) put(u.kg - own.kg, spot); const a = airOptions(c, p)[p.air || 0]; if (a.kg) put(a.kg, spot);
  if (p.cooler) put([0, 6, 11][p.cooler], 0.95); if (p.rad) put([0, 3, 6][p.rad], 0.95); if (p.exhaust) put([0, -6, -14][p.exhaust], 0.25); if (p.gearbox === 2) put(-8, 0.5); if (p.brake === 2) put(-16, 0.55); if (p.light) put(-c.mass * [0, 0.04, 0.08, 0.12][p.light], [0, 0.45, 0.5, 0.5][p.light]);
  // gears, clutch, differential
  n.gears = s0.gears.map((g, i) => v(`g${i + 1}`)); for (let i = 1; i < n.gears.length; i++) n.gears[i] = Math.min(n.gears[i], r2(n.gears[i - 1] * 0.95)); n.final = v('final'); if (!swap && !p.gearbox) { n.gears = s0.gears; n.final = s0.final; }
  n.shift = p.gearbox || p.clutch ? Math.max(0.03, s0.shift * [1, 0.67, 0.42][p.gearbox || 0] * [1, 0.95, 0.88][p.clutch || 0]) : s0.shift; n.eff = s0.eff + [0, 0.005, 0.012][p.gearbox || 0]; const hold = peakOf(s0.torque) * [1.28, 1.7, 2.6][p.clutch || 0]; n.hold = hold; n.slips = peakOf(n.torque) > hold; n.lsd = v('lock') === Math.round(s0.lsd * 100) ? s0.lsd : v('lock') / 100; if (L.split && v('split') !== Math.round(s0.awd * 100)) n.awd = v('split') / 100;
  // springs, tyres, brakes, steering
  const sp = Math.sqrt(v('spring') / 100), ride = v('ride') / 1000; n.fr = c.fr * sp; n.rr = c.rr * sp; n.damp = (c.damp * v('damp')) / 100; n.arb = [(c.arb[0] * v('arbF')) / 100, (c.arb[1] * v('arbR')) / 100]; n.ride = ride; n.cg = c.cg + ride;
  const C = PARTS.tyre.o[p.tyre || 0], W = PARTS.width.o[p.width || 0], wd = (W.w || 0) / c.tw, room = clamp((1.42 - c.grip) / 0.4, 0.25, 1); n.tw = c.tw + (W.w || 0); n.grip = c.grip + (C.g || 0) * (C.g > 0 ? room : 1) + c.grip * wd * 0.22; n.ice = Math.max(0.3, c.ice * (1 + (C.i || 0))) * (1 + wd * 0.1); n.loose = Math.max(0.5, (1 + (C.s || 0)) * (1 - wd * 0.3)); n.load = 0.15 * (1 - wd * 0.8);
  put(W.w ? W.w * 700 : 0, 0.5); const best = 2.3 + (m - 1600) / 4000, squash = (q) => 1 - 0.16 * (q - best) ** 2 + 0.16 * (2.3 - best) ** 2, F = v('pf'), R = v('pr'); if (F !== 2.3 || R !== 2.3) { n.ga = [squash(F), squash(R)]; n.loose *= 1 + 0.08 * (2.3 - (F + R) / 2); n.crr *= Math.pow(2.3 / ((F + R) / 2), 0.6); }
  n.crr *= 1 + (C.g || 0) * 0.8 + wd * 0.25; n.brk = c.brk * [1, 1.06, 1.12][p.brake || 0] * (v('power') / 100); n.bias = v('bias') === Math.round(s0.bias * 100) ? s0.bias : v('bias') / 100; n.quick = (v('steer') / 100) * (p.light === 3 ? 1.05 : 1) * (1 + 0.04 * ((F + R) / 2 - 2.3));
  // air over the body
  let down = 0, fr = 0, cool = 1 + [0, 0.25, 0.6][p.rad || 0]; n.cda = c.cda + (W.w || 0) * 0.35 + ride * 0.35; const stock = c.wing > 0.3 ? 0.12 : 0.02 + c.wing * 0.1; for (const k in BODY) { const o = BODY[k].o[l[k] || 0]; if (!o) continue; const d = o.down || 0, f = o.front ?? 0; down += d; fr += d * f; n.cda += o.drag || 0; cool += o.cool || 0; if (o.kg) put(o.kg, k === 'spoil' ? 0 : k === 'hood' ? 0.9 : 0.5); if (k === 'spoil' && l.spoil) { down -= stock; } }
  n.cla = Math.max(0, c.cla + down - ride * 3 * Math.min(1, c.cla)); if (down) n.press = clamp((fr - down * c.wf) / Math.max(0.3, n.cla), -0.3, 0.3); // where the new downforce presses against where the weight is
  n.mass = Math.round(m); n.wf = clamp(wf, 0.34, 0.66); if (l.wide) n.W = c.W + 0.05;
  // heat: what the brakes and the engine can soak up. Only the player's car carries this.
  const q = [1, 1.35, 1.2][p.brake || 0]; n.heat = { disc: [5.4 * c.mass * q, 4.3 * c.mass * q], from: [430, 580, 950][p.brake || 0], kw: derive(c).kw, cool, air: boosted(u, p) ? [1, 1.2, 1.4][p.cooler || 0] : 1 };
  dress(n, c, l); n.top = derive(n).top; return n;
}
// Shape and colour. `gk` names the body shape and `wk` the wheel, so cars that look the same share one model.
export const RIMS = { five: 'Double five', y: 'Split seven', mesh: 'Mesh', turbine: 'Turbine', ten: 'Ten spoke', six: 'Six blade', dish: 'Deep dish', aero: 'Aero disc' };
export const RIMC = [['Factory', null], ['Silver', 0xa9aeb4], ['Graphite', 0x2f3236], ['Black', 0x0c0d0e], ['White', 0xd9dcde], ['Bronze', 0x8a5a2b], ['Gold', 0xb98a2e], ['Red', 0x9c1414], ['Blue', 0x1a4fb0], ['Green', 0x2f7a3a]];
export const PAINTS = [0xd63a12, 0xe8b21a, 0x1c4fa8, 0x7d1220, 0xe9edf0, 0x22262c, 0x1f6b4a, 0x8c949c, 0xc00f18, 0x050607, 0xf06a00, 0x8fbf1a, 0x2fa3c7, 0x5b2a86, 0xd86a92, 0x6b4a2e]; // the first eight are the ones the game has always had, in the same order
export const FINISH = [['Metallic', 0], ['Gloss', 0], ['Pearl', 1200], ['Satin', 1000], ['Matte', 1400], ['Chrome', 4800]];
export const TINT = [['Factory', 0], ['Light smoke', 0], ['Dark smoke', 0], ['Black', 0], ['Blue mirror', 600]];
export const LIVERY = [['None', 0], ['Twin stripes', 300], ['Side sweep', 500], ['Racing number', 400], ['Blocks', 700], ['Splinter', 900]];
export const LAMPS = [['Factory', null], ['Blade', 'blade'], ['Matrix', 'matrix'], ['Hook', 'hook'], ['Slim line', 'slim'], ['Twin arrow', 'y'], ['Ringed', 'angel']];
export const BEAM = [['White', 0xe4edff], ['Ice blue', 0x9cc4ff], ['Warm yellow', 0xffd27a], ['Smoked', 0xaab4c0]];
const LP = 900;
export const lampFits = (c) => !['round', 'twin', 'halo'].includes(c.light);
export const lookPrice = (k, i) => (BODY[k] ? BODY[k].o[i].p || 0 : k === 'finish' ? FINISH[i][1] : k === 'tint' ? TINT[i][1] : k === 'livery' ? LIVERY[i][1] : k === 'rim' ? (i ? 1500 : 0) : k === 'lamp' ? (i ? LP : 0) : 0);
function dress(n, c, l) {
  const g = []; for (const k in BODY) if (l[k]) { n[k === 'back' ? 'rearb' : k] = l[k]; g.push(k + l[k]); } if (l.lamp && lampFits(c)) { n.light = LAMPS[l.lamp][1]; g.push('i' + l.lamp); }
  if (l.rim && RIMS[l.rim]) n.rim = l.rim; if (l.rimc) n.rimc = RIMC[l.rimc][1]; if (l.wide) n.wing = c.wing; n.gk = c.id + g.join(''); n.wk = `${c.id}|${n.rim}|${n.rimc ?? ''}|${n.tw.toFixed(3)}`;
  if (l.spoil === 1) n.wing = 0; else if (l.spoil) n.wing = 0; n.paint = l.paint ?? c.color; n.skin = { finish: l.finish || 0, tint: l.tint || 0, livery: l.livery || 0, ink: l.ink ?? 0xe9edf0, num: l.num ?? 27, beam: l.beam || 0 };
}
// What a build cost, part by part
export function valueOf(c, b) { const p = b.parts || {}, l = b.look || {}; let v = 0; for (const k in PARTS) { const i = k === 'swap' ? p.engine : p[k]; if (i) v += priceOf(k, i, c, p); } for (const k in l) v += lookPrice(k, l[k]) || 0; return v; }
// Remove everything that cannot stay on together: called after each change, returns the names of what had to come off
export function tidy(c, b) {
  const p = (b.parts = b.parts || {}), off = []; if (p.engine && (p.engine === c.id || fits(c, p.engine))) delete p.engine; for (let r = 0; r < 2; r++) for (const k in PARTS) if (k !== 'swap' && p[k]) { const w = why(k, p[k], c, b); if (w) { off.push(PARTS[k].name); delete p[k]; } } for (const k in p) if (!p[k]) delete p[k]; if (b.look) for (const k in b.look) if (b.look[k] === undefined || b.look[k] === null) delete b.look[k]; return off;
}
