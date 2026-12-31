// What a blow does to a car beyond the dent: how bad it is, which panel hangs loose, what falls off and which window goes.
// Panels are cut out of the body along their own shut lines (see regions in cars.js), so nothing here is a spare model.
// None of this touches the driving: the box the physics uses never changes.
import * as THREE from 'three';
import { clamp } from './noise.js';

// Joules a side of the car has swallowed so far
export const STAGE = [1.5e3, 25e3, 110e3, 300e3], NAMES = ['Clean', 'Scratched', 'Dented', 'Severe', 'Wrecked'];
export const stage = (E) => STAGE.filter((s) => E >= s).length;
// 0 clean, 1 scratches, 2 dents, 3 severe with broken parts, 4 a wreck. The worst side counts, and many small blows add up.
export const levelOf = (self) => { let t = 0, m = 0; for (const k in self.zones) { t += self.zones[k]; m = Math.max(m, self.zones[k]); } return Math.max(stage(m), stage(t / 1.8)); };

// one: joules in a single blow, all: joules on that side altogether. `hang` comes first, `off` when it gets worse
export const RULE = {
  nose: { zone: 'front', hang: [55e3, 110e3], off: [140e3, 220e3] }, tail: { zone: 'rear', hang: [48e3, 95e3], off: [120e3, 190e3] },
  bonnet: { zone: 'front', hang: [100e3, 160e3], off: [270e3, 400e3] }, boot: { zone: 'rear', hang: [80e3, 135e3], off: [200e3, 330e3] },
  doorL: { zone: 'left', hang: [42e3, 80e3], off: [120e3, 210e3], door: 1 }, doorR: { zone: 'right', hang: [42e3, 80e3], off: [120e3, 210e3], door: 1 },
  wingL: { corner: 1, off: [88e3, 170e3] }, wingR: { corner: -1, off: [88e3, 170e3] },
};
const GLASS = { front: ['front', 130e3, 230e3], rear: ['rear', 85e3, 150e3], left: ['left', 34e3, 85e3], right: ['right', 34e3, 85e3] };

// After a dent. hit: { E, zone }, p: where it landed on the car, tall: 2 for a trunk or post, api: cut, tear and glass from cars.js
export function after(self, E, zone, px, pz, tall, api) {
  const all = self.zones[zone], c = self.spec, off = [], over = (r) => r && (E > r[0] || (all > r[1] && E > 6e3));
  for (const k in RULE) {
    const r = RULE[k]; if (self.gone.has(k)) { if (self.flaps[k] && over(r.off)) release(self, k); continue; }
    if (r.corner ? zone === 'rear' || px * r.corner < c.W * 0.22 || pz < c.wb / 2 + c.off - c.R - 0.2 : r.zone !== zone) continue;
    if (r.door && (pz > c.wb / 2 + c.off - 0.1 || pz < -c.wb / 2 + c.off + 0.1)) continue; // the blow missed the door
    if (over(r.off)) off.push(k); else if (over(r.hang)) hang(self, k, px, api);
  }
  if (off.length) { const bag = api.cut(self, off); for (const k in bag) if (bag[k].length) self.loose.push({ name: k, out: bag[k] }); if (off.includes('bonnet')) api.guts(self); }
  const G = GLASS[zone], post = tall === 2 && zone === 'front' && Math.abs(px) < c.W * 0.3 ? 0.7 : 1, beside = zone !== 'left' && zone !== 'right' ? true : pz < c.cabin[0] + 0.3 && pz > c.cabin[3] - 0.3; if (beside && (E > G[1] * post || (all > G[2] && E > 5e3))) api.glass(self, G[0]); if (E > 260e3) for (const s of ['front', zone === 'front' ? 'left' : 'rear', 'right']) api.glass(self, s);
}
// A panel that still holds on by its hinges or its last bracket
function hang(self, k, px, api) {
  const c = self.spec, bag = api.cut(self, [k]); if (!bag[k] || !bag[k].length) return; if (k === 'bonnet') api.guts(self); const hl = c.L / 2, D = c.deck, at = (z) => (D ? D.reduce((a, d) => (Math.abs(d[0] - z) < Math.abs(a[0] - z) ? d : a))[1] : 0.8), s = px >= 0 ? 1 : -1, W = c.W / 2;
  const f0 = c.wb / 2 + c.off, F = { bonnet: [[0, at(c.cabin[0]) - 0.02, c.cabin[0] + 0.02], 'x', -1, 0.12, 1.2], boot: [[0, at(c.cabin[3]) - 0.02, c.cabin[3]], 'x', 1, 0.1, 0.85], doorL: [[W - 0.12, 0.6, Math.min(c.cabin[0] - 0.12, f0 - c.R - 0.12)], 'y', -1, 0.06, 1.05], doorR: [[-W + 0.12, 0.6, Math.min(c.cabin[0] - 0.12, f0 - c.R - 0.12)], 'y', 1, 0.06, 1.05], nose: [[-s * W * 0.72, 0.5, hl - 0.3], 'z', -s, 0.09, 0.2], tail: [[-s * W * 0.72, 0.55, -hl + 0.3], 'z', -s, 0.09, 0.2] }[k];
  const g = new THREE.Group(); g.position.set(...F[0]); for (const [geo, m] of bag[k]) { geo.translate(-F[0][0], -F[0][1], -F[0][2]); const o = new THREE.Mesh(geo, m); o.receiveShadow = false; g.add(o); } self.body.add(g); self.flaps[k] = { g, ax: F[1], sg: F[2], lo: F[3], hi: F[4], a: F[3], v: k === 'bonnet' || k === 'boot' ? 5 : 2.5, t: 0 };
}
// The last bracket gives: the panel leaves as a loose part, from where it hangs right now
export function release(self, k) {
  const f = self.flaps[k]; if (!f) return; delete self.flaps[k]; f.g.updateMatrix(); const out = f.g.children.map((o) => { o.geometry.applyMatrix4(f.g.matrix); return [o.geometry, o.material]; }); f.g.removeFromParent(); self.loose.push({ name: k, out });
}
// Loose panels move with the car: wind lifts a bonnet until it is torn off, doors swing out in a bend, a bumper shakes and drags.
// Returns the name of a panel that scrapes the road, for sparks.
export function flutter(self, v, dt) {
  let drag = null; for (const k in self.flaps) {
    const f = self.flaps[k], sp = v.speed, wind = Math.max(0, v.vF) ** 2; f.t += dt; let acc;
    if (k === 'bonnet') acc = wind * 0.03 * Math.cos(f.a) - 13 * Math.cos(f.a) + (Math.random() - 0.5) * sp * 0.8; else if (k === 'boot') acc = 34 * (0.5 - f.a) - 1.6 * f.v + (v.ax || 0) * 0.5 - wind * 0.012; else if (k[0] === 'd') acc = (k === 'doorL' ? -1 : 1) * (v.ay || 0) * 0.9 - wind * 0.006 - 1.4 * f.v; else { acc = 90 * (0.14 - f.a) - 5 * f.v + (Math.random() - 0.5) * Math.min(60, sp * 5); if (sp > 7 && !v.air) drag = k; }
    f.v = clamp(f.v + acc * dt, -9, 9); f.a += f.v * dt; if (f.a < f.lo) { f.a = f.lo; f.v *= -0.3; } if (f.a > f.hi) { f.a = f.hi; f.v *= -0.35; if (k === 'bonnet' && sp > 24 && f.t > 1.2) { release(self, k); continue; } } if ((k === 'nose' || k === 'tail') && sp > 30 && f.t > 5) { release(self, k); continue; }
    f.g.rotation[f.ax] = f.sg * f.a;
  } return drag;
}
export function clean(self) { for (const k in self.flaps) { const f = self.flaps[k]; f.g.children.forEach((o) => o.geometry.dispose()); f.g.removeFromParent(); } self.flaps = {}; self.events.length = 0; self.marks.length = 0; }
