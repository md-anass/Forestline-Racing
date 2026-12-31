// Vicehaven while it is being played: Alex on foot and in cars, the street around him, the law, and what the story engine asks of the game.
// The rules live in files of their own (walker, traffic, law, story); this file joins them to the picture, the keys and the save.
import * as THREE from 'three';
import { $, G, V3, ctl, game, keys, save, sound, store, tmp } from '../state.js';
import { clamp, lerp } from '../noise.js';
import { CARS, makeCar } from '../cars.js';
import { Vehicle } from '../physics.js';
import { carCar } from '../contact.js';
import { crash, poseV } from '../drivers.js';
import { TIMES } from '../sky.js';
import { aids, setTime } from '../main.js';
import { credits, earn, money, slot } from '../build.js';
import { view } from '../menu.js';
import { GARAGE, KERB, PLACES, lengthOf } from './plan.js';
import { Walker } from './walker.js';
import { KINDS, People, Traffic } from './traffic.js';
import { Hero } from './player.js';
import { JoltWalker } from './body.js';
import { Law, Unit, inLane } from './law.js';
import { Story } from './story.js';
import { LIB, install, missionById } from './content/packs.js';
import { Crowd, OFFICER, gait, lookOf, stranger } from './people.js';
import { Fleet, PAINTS } from './fleet.js';
import { BLIP, ViceUI } from './ui.js';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), DT = 1 / 120, far2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), PARK = { throttle: 0, brake: 0, steer: 0, hand: true };
const inGarage = (p, e = 0) => p.x > GARAGE.x0 - e && p.x < GARAGE.x1 + e && p.z > GARAGE.z0 - e && p.z < GARAGE.z1 + e;
const HOME = [-214, 119, Math.PI / 2], DOOR = [-209.5, 129, -Math.PI / 2]; // where the car and Alex begin
const SIZES = { low: [12, 14, 26, 11], medium: [16, 20, 34, 15], high: [22, 26, 42, 20], ultra: [24, 30, 48, 24] }; // cars, people, metres of full detail for cars and for people

// Someone else's car in the story: drives itself, looks like a full Frostline car
class Foe {
  constructor(w, spec, color, o) { this.unit = new Unit(w, spec, { top: 30, corner: 9.8, ...o }); this.ph = this.unit.v; this.car = makeCar(spec, color, { fancy: game.q.fancy }); game.scene.add(this.car.root); this.gate = 0; this.done = 0; this.hold = false; this.far = false; }
  get x() { return this.ph.x; } get y() { return this.ph.y; } get z() { return this.ph.z; } get yaw() { return this.ph.yaw; } get v() { return this.ph.speed; }
  step() { this.unit.step(); }
  draw() { const c = this.car, h = this.ph; crash(c, h.yaw, h.hits); h.hits.length = 0; h.bump = h.landed = 0; const d = Math.hypot(h.x - game.cam.position.x, h.z - game.cam.position.z); if (d > game.q.lod) c.far(true); else if (d < game.q.lod * 0.84) c.far(false); poseV(c, h); c.M.tail.emissiveIntensity = this.unit.ctl.brake > 0.1 ? 5 : 1; c.M.head.emissiveIntensity = G.lamp ? 9 : 3; }
  dispose() { this.car.dispose(); }
}
export class Play {
  constructor() {
    const w = (this.w = game.world), S = SIZES[game.qk] || SIZES.medium, old = store.vice && typeof store.vice === 'object' ? store.vice : {}; for (const p of window.FROSTLINE_PACKS || []) { const bad = install(p); if (bad.length) console.warn('This story pack was not added:', bad.join('; ')); }
    this.man = new Walker(w); this.traffic = new Traffic(w, 7 + ((Date.now() / 6e4) & 255)); this.traffic.max = S[0]; this.people = new People(w, 11); this.people.max = S[1]; this.law = new Law(w); this.law.cap = game.qk === 'low' ? 3 : 4; this.crowd = new Crowd(game.scene, S[3]); this.fleet = new Fleet(game.scene, game.T.blob); this.fleet.reach = S[2];
    const c = CARS.find((q) => q.id === 'halden'); this.law.make = () => new Unit(w, { ...c, power: 340000, grip: c.grip * 1.06, top: 66 }, {}); this.law.make.k = KINDS.findIndex((k) => k.id === 'halden');
    this.cy = -Math.PI / 2; this.cp = 0.16; this.cd = 3.5; this.eye = new V3(); this.look = new V3(); this.fresh = true; this.t = 0; this.pressed = false; this.marks = []; this.lines = null; this.goal = null; this.way = null; this.used = ''; this.walkMode = false; this.others = [game.player]; this.left = []; this.saveT = 0; this.stepT = 0; this.held = false; this.arms = 0;
    this.hero = new Hero(game.scene, null, this.crowd); this.lane = marksMesh(); game.scene.add(this.lane); this.ui = new ViceUI({ next: () => this.skip() }); this.small = G.track.small.slice(); G.track.small.push(...this.fleet.small, ...this.crowd.meshes, this.lane); this.lib = LIB;
    this.api = this.makeApi(); this.story = new Story(this.api, old.story); this.stats = { ...(old.stats || {}) }; this.own = { v: game.player, car: game.car, own: true }; this.cur = this.own; this.begin(old.at);
  }
  // ---- where a session begins
  begin(at) {
    const p = game.player, m = this.man; let ok = false; if (at && Array.isArray(at.man) && Array.isArray(at.car) && [...at.man, ...at.car].every(Number.isFinite)) { p.reset(...at.car); m.reset(...at.man); m.health = clamp(at.health || 100, 30, 100); ok = !this.w.inBuilding(m.x, m.z, 0.1) && !this.w.inBuilding(p.x, p.z, 0.9); }
    const first = !ok && !this.story.done.length && LIB.start; if (first) { this.placeAt(LIB.start.at); m.yaw = LIB.start.yaw; m.health = 100; this.ui.dark(true); } else if (!ok) { p.reset(...HOME); m.reset(...DOOR); m.health = 100; } this.foot = true; this.cy = m.yaw; const f = this.view(); this.traffic.clear(); this.traffic.fill(f, true); this.people.clear(); this.people.fill(f, true); this.fresh = G.snapCam = true;
    if (!first) { const c = this.story.chapter(); this.title('Vicehaven', `Chapter ${c.id}, ${c.name}`, 3); }
  }
  // a short film: the camera follows the shots of the list, the city goes on by itself
  scene(L, done) { this.cine = { L, i: -1, t: 0, done }; if (document.pointerLockElement) document.exitPointerLock(); this.shotNext(); }
  shotNext() { const c = this.cine; if (++c.i >= c.L.length) { this.cut(); return; } const s = c.L[c.i]; c.t = 0; this.fresh = true; this.ui.dark(false); this.ui.logo(!!s.logo); this.ui.talk('', s.line || ''); this.crowdAt(); }
  cut() { const c = this.cine; if (!c) return; this.cine = null; this.ui.logo(false); this.ui.talk(); this.ui.dark(false); this.fresh = true; this.crowdAt(); c.done(); }
  crowdAt() { const f = this.view(); this.traffic.clear(); this.traffic.fill(f, true); this.people.clear(); this.people.fill(f, true); }
  // where a shot stands and looks: points of the city, or beside the car or Alex
  shotAt(s, k) { const b = s.rel === 'car' ? game.player : s.rel === 'man' ? this.man : null, S = b ? Math.sin(b.yaw) : 0, C = b ? Math.cos(b.yaw) : 1, y = b ? this.w.raw(b.x, b.z) : 0, at = (a, c) => { const v = [0, 1, 2].map((i) => lerp(a[i], (c || a)[i], k)); return b ? [b.x + v[0] * C + v[2] * S, y + v[1], b.z - v[0] * S + v[2] * C] : v; }; return [at(s.from, s.to), at(s.look, s.look2)]; }
  view() { if (this.cine && this.cine.i >= 0 && this.cine.i < this.cine.L.length) { const [a, b] = this.shotAt(this.cine.L[this.cine.i], 0.5), l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, x = (b[0] - a[0]) / l, z = (b[2] - a[2]) / l, d = Math.min(l, 60); return { x: a[0] + x * d, z: a[2] + z * d, fx: x, fz: z, cars: [game.player, ...this.left.map((q) => q.v)] }; }
    const s = Math.sin(this.foot ? this.cy : game.player.yaw), c = Math.cos(this.foot ? this.cy : game.player.yaw), m = this.foot ? this.man : game.player; return { x: m.x, z: m.z, fx: s, fz: c, cars: [game.player, ...this.left.map((q) => q.v), ...this.law.units.map((u) => u.v)] }; }
  me() { const m = this.foot ? this.man : game.player; return { x: m.x, z: m.z, vx: m.vx, vz: m.vz, speed: m.speed, foot: this.foot, damage: game.car.damage, health: this.man.health, body: m, changed: this.changed > 0 }; }
  title(t, s, secs = 3) { this.ui.big(t, s); this.bigT = secs; }
  keep(now) { if (!this.story) return; const at = this.story.now || this.law.stars ? (store.vice || {}).at : { man: this.foot ? [this.man.x, this.man.z, this.man.yaw] : this.doorOf(game.player), car: [this.own.v.x, this.own.v.z, this.own.v.yaw], health: Math.round(this.man.health) }; store.vice = { ...(store.vice || {}), story: this.story.save(), stats: this.stats, at }; if (now) save(); }
  // ---- what the story engine may ask for
  makeApi() {
    const self = this; return {
      scene: (L, done) => self.scene(L, done), time: (k) => { if (game.time !== k && TIMES[k]) self.fade(() => setTime(k, true)); }, me: () => self.me(), mycar: () => ({ x: game.player.x, z: game.player.z }), where: (k) => { const p = placeOf(k); return p ? { x: p.x, z: p.z } : { x: 1e6, z: 1e6 }; },
      use: (label) => { if (self.lines) return false; self.want = self.want || label; if (self.pressed && self.want === label) { self.pressed = false; return true; } return false; },
      say: (L, done, who) => self.say(L, done, who), choose: (c, cb) => { self.ask = { c, cb }; self.ui.talk('', c.ask, c.options.map((o) => o.text), (i) => self.pick(i)); }, flash: (t, s) => self.title(t, '', s),
      wanted: (n) => { const m = self.me(); self.law.set(n, m.x, m.z); self.law.top = Math.max(n, self.law.stars); self.law.grace = 9; self.title('The police are looking for you', 'Get out of their sight', 2.6); }, stars: () => self.law.stars, search: () => (self.law.seen ? 'They can see you' : `Stay out of sight ${Math.max(1, Math.ceil(self.law.need - self.law.cool))} s`),
      rivals: (o) => self.rivals(o), foes: () => game.rivals.filter((r) => r.story), clearFoes: () => { for (const r of game.rivals) r.dispose(); game.rivals = []; }, npc: () => {}, hold: (v) => { self.held = !!v; }, count: (n) => { self.title(n > 0 ? String(n) : 'Go', '', n > 0 ? 1.05 : 0.9); sound.beep(n > 0 ? 440 : 880, n > 0 ? 0.15 : 0.4); }, ping: () => sound.beep(740, 0.12),
      changed: (now) => self.keep(now), done: (m, r) => self.done(m, r), failed: (m, why) => self.failed(m, why),
    };
  }
  say(L, done, who) { this.lines = { L, i: 0, t: 0, done, who, stage: !!who && this.foot }; if (!L.length) { this.lines = null; done && done(); return; } this.line(); }
  get speech() { return this.lines || (this.ask && { stage: this.foot }) || (this.cine && { stage: true }); }
  line() { const s = this.lines, [who, text] = s.L[s.i]; s.t = 0; s.speaker = who; s.long = 1.6 + text.length * 0.058; this.ui.talk((LIB.cast[who] || { name: who }).name, text); }
  skip() { const s = this.lines; if (!s || s.t < 0.25) return; if (++s.i < s.L.length) { this.line(); return; } this.lines = null; this.ui.talk(); s.done && s.done(); }
  pick(i) { const a = this.ask; if (!a || !a.c.options[i]) return; this.ask = null; this.ui.talk(); a.cb(i); }
  rivals({ n, mode, points, at }) {
    this.api.clearFoes(); const me = this.me(), P = points || [], specs = mode === 'race' ? ['ravager', 'raiden', 'valken'] : mode === 'ram' ? ['halden', 'dominion'] : ['regent'], cols = mode === 'race' ? [0xb3202c, 0x141316, 0x5a2a86] : mode === 'ram' ? [0x141316, 0x1d1f24] : [0x16181d];
    for (let i = 0; i < n; i++) {
      const c = CARS.find((q) => q.id === specs[i % specs.length]), f = new Foe(this.w, c, cols[i % cols.length], mode === 'tail' ? { top: 12.5, corner: 7 } : {}); f.story = true; f.mode = mode; f.points = P; let x, z, yaw;
      if (mode === 'race') { const a = [me.x, me.z], b = P[0], l = Math.hypot(b[0] - a[0], b[1] - a[1]), R = this.w.net.locate(me.x, me.z), d = R.av ? [0, Math.sign(b[1] - a[1])] : [Math.sign(b[0] - a[0]), 0], o = R.road.lanes[i % R.road.lanes.length]; yaw = Math.atan2(d[0], d[1]); const s = 8 + 7 * Math.floor(i / R.road.lanes.length) + i * 1.2; x = (R.av ? R.road.p - d[1] * o : me.x + d[0] * s); z = (R.av ? me.z + d[1] * s : R.road.p + d[0] * o); f.unit.path = inLane([[R.av ? R.road.p : x, R.av ? z : R.road.p], ...P], 0); f.unit.i = 1; f.unit.top = 29 + i; void l; }
      else if (mode === 'tail') { const l = this.w.net.lanes.reduce((q, r) => { const e = Math.hypot(r.x + r.fx * r.len / 2 - at[0], r.z + r.fz * r.len / 2 - at[1]) + (Math.sign(P[0][0] - at[0]) * r.fx + Math.sign(P[0][1] - at[1]) * r.fz > 0.5 ? 0 : 60); return !q || e < q.e ? { r, e } : q; }, null).r, s = clamp((at[0] - l.x) * l.fx + (at[1] - l.z) * l.fz, 2, l.len - 6); x = l.x + l.fx * s; z = l.z + l.fz * s; yaw = l.yaw; f.unit.path = inLane([[x, z], ...P], 0); f.unit.path[0] = [x, z]; f.unit.i = 1; f.unit.halt = true; f.hold = true; }
      else { const p = this.law.spot({ ...me, foot: false }, this.view(), Math.random) || [me.x + 60, me.z, 0]; [x, z, yaw] = p; f.unit.top = 33; f.wait = 2 + i * 4; }
      const path = f.unit.path, k = f.unit.i; f.unit.v.reset(x, z, yaw); f.unit.path = path; f.unit.i = k; aidsOf(f.ph); game.rivals.push(f);
    }
  }
  foe(f, dt, bodies) {
    const u = f.unit, v = f.ph, me = this.me(); if (f.hold || this.held || (f.wait || 0) > 0) { f.wait -= dt; u.ctl.throttle = 0; u.ctl.brake = 1; u.ctl.hand = true; u.ctl.steer = 0; u.stuck = 0; return; }
    if (f.mode === 'ram') { const d = far2(v, me); u.quarry = me.body; if (d < 32 && !this.w.inBuilding((v.x + me.x) / 2, (v.z + me.z) / 2, 1)) u.steer(dt, bodies, [me.x + me.vx * 0.4, me.z + me.vz * 0.4, me.speed + 5]); else { if ((f.plan = (f.plan || 0) - dt) <= 0) { u.go(me.x, me.z); f.plan = 1; } u.steer(dt, bodies); } if (d > 230 || (u.jams || 0) > 3) { const p = this.law.spot(me, this.view(), Math.random); if (p) { u.put(...p); u.jams = 0; } } return; }
    const P = f.points; if (f.gate < P.length && Math.hypot(P[f.gate][0] - v.x, P[f.gate][1] - v.z) < 17) f.gate++; if (f.gate >= P.length) f.done = f.done || 1; const p = P[Math.min(f.gate, P.length - 1)]; f.run = f.gate * 1e4 - Math.hypot(p[0] - v.x, p[1] - v.z);
    if (f.mode === 'race') { const q = this.story.now ? this.story.now.q.i || 0 : 0, m = P[Math.min(q, P.length - 1)], mine = q * 1e4 - Math.hypot(m[0] - me.x, m[1] - me.z), lead = (f.run - mine) / 1e4 * 120; u.top = clamp(29.5 - lead * 0.05, 23, 34); } if (f.mode === 'tail' && f.done) { u.ctl.throttle = 0; u.ctl.brake = 1; return; }
    u.steer(dt, bodies); if ((u.jams || 0) > 2 && far2(v, me) > 60) { const i = Math.max(1, Math.min(u.i, u.path.length - 1)), a = u.path[i - 1], b = u.path[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s = clamp((v.x - a[0]) * (b[0] - a[0]) / l + (v.z - a[1]) * (b[1] - a[1]) / l + 8, 0, l), path = u.path; u.put(a[0] + (b[0] - a[0]) / l * s, a[1] + (b[1] - a[1]) / l * s, Math.atan2(b[0] - a[0], b[1] - a[1])); u.path = path; u.i = i; u.jams = 0; }
  }
  done(m, r) {
    const less = m.less && this.story.is(m.less.if) ? m.less.pay : 0, pay = r.side ? 0 : less ? (r.first ? less : Math.round(less / 4)) : m.pay ? (m.side || r.first ? m.pay : Math.round(m.pay / 4)) : 0, got = earn(pay); this.stats.missions = (this.stats.missions || 0) + 1; this.held = false; sound.beep(660, 0.15); setTimeout(() => sound.beep(990, 0.4), 160); const T = r.time !== undefined ? `Time ${r.time.toFixed(1)} s${r.record ? ', a new best' : ''}. ` : ''; this.title(m.side ? `${m.name} finished` : 'Mission complete', `${m.side ? '' : `${m.name}. `}${T}${got ? `Earned ${money(got)}` : ''}`, 4.5); this.keep(true);
    if (r.chapter && r.first && !m.side) { const n = this.story.chapter(); setTimeout(() => { if (game.vice === this) this.title(`Chapter ${m.chapter} is finished`, n.over ? 'More of the story comes with the next update. The city stays open.' : `Next: ${n.name}`, 6); }, 4800); }
  }
  failed(m, why) { this.lines = null; this.ask = null; this.ui.talk(); this.held = false; if (this.out) return; this.offer(m, why); }
  offer(m, why) { this.failing = true; this.bigT = 0; if (document.pointerLockElement) document.exitPointerLock(); this.ui.big('Mission failed', why, [['Try again (E)', () => this.retry(), true], ['Leave it (Q)', () => this.drop()]]); sound.beep(220, 0.5); }
  retry() { if (!this.failing) return; this.failing = false; this.ui.big(); const n = this.story.now; this.law.clear(); this.fade(() => { const i = this.story.retry(); let who = null; for (let k = Math.min(i, n.m.steps.length) - 1; k >= 0 && !who; k--) if (n.m.steps[k].do === 'talk') who = n.m.steps[k].who; if (this.foot === false) this.leaveCar(true); const g = n.m.steps[i] && n.m.steps[i].again; if (g) { game.player.reset(g[0], g[1], g[2]); this.man.reset(g[0], g[1], g[2]); this.foot = false; this.man.down = 0; G.snapCam = true; this.crowdAt(); } else this.placeAt(LIB.cast[who || n.m.from].at); game.car.repair(); this.man.health = 100; for (const u of this.law.units) u.put(-300 + Math.random() * 600, -270, 0); }); }
  drop() { this.failing = false; this.ui.big(); this.story.quit(); this.held = false; this.lines = null; this.ask = null; this.ui.talk(); this.keep(true); }
  again(id) { this.story.start(id); $('#resume').click(); }
  restart() { delete store.vice; save(); this.story.quit(); this.story = new Story(this.api, null); $('#resume').click(); this.law.clear(); this.fade(() => { this.home(); this.begin(); this.keep(true); }); }
  // everything goes black for a moment while something is moved
  fade(f) { this.out = true; this.ui.dark(true); setTimeout(() => { if (game.vice !== this) return; f(); this.fresh = G.snapCam = true; setTimeout(() => { this.ui.dark(false); this.out = false; }, 250); }, 520); }
  // Alex at a place, the car at the kerb beside it
  placeAt(k) { const p = PLACES[k] || LIB.places[k] || PLACES.garage; this.foot = true; if (k === 'bench') { this.man.reset(...DOOR); game.player.reset(...HOME); } else { const f = [Math.sin(p.yaw), Math.cos(p.yaw)], l = this.w.net.lanes.filter((q) => q.k === q.len * 0 + (this.w.net.lanes.reduce((m, r) => (r.i === q.i && r.j === q.j && r.d === q.d ? Math.max(m, r.k) : m), 0))).map((q) => { const s = clamp((p.x - q.x) * q.fx + (p.z - q.z) * q.fz, 6, q.len - 8); return [q, s, Math.hypot(q.x + q.fx * s - p.x, q.z + q.fz * s - p.z)]; }).sort((a, b) => a[2] - b[2])[0], [q, s] = l; game.player.reset(q.x + q.fx * s - q.fz * 1.6, q.z + q.fz * s + q.fx * 1.6, q.yaw); this.man.reset(p.x + f[0] * 1.8, p.z + f[1] * 1.8, p.yaw + Math.PI); if (this.w.inBuilding(this.man.x, this.man.z, 0.2)) this.man.reset(...this.doorOf(game.player)); } this.cy = this.man.yaw; this.traffic.cars = this.traffic.cars.filter((c) => far2(c, game.player) > 14 || (this.traffic.leave(c), false)); this.fresh = true; }
  // ---- cars
  doorOf(v) { const c = Math.cos(v.yaw), s = Math.sin(v.yaw); for (const e of [1, -1]) { const d = e * (v.hw + 0.55), x = v.x + c * d + s * 0.2, z = v.z - s * d + c * 0.2; if (!this.w.inBuilding(x, z, 0.3)) return [x, z, v.yaw]; } return [v.x + s * (v.hl + 0.6), v.z + c * (v.hl + 0.6), v.yaw]; }
  gap(v) { const X = this.man.x - v.x, Z = this.man.z - v.z, s = Math.sin(v.yaw), c = Math.cos(v.yaw); return Math.hypot(Math.max(0, Math.abs(X * c - Z * s) - v.hw), Math.max(0, Math.abs(X * s + Z * c) - v.hl)); }
  // the car Alex could get into from where they stand
  reach() { let b = null; const see = (kind, o, v, d0) => { const d = this.gap(v); if (d < d0 && (!b || d < b.d)) b = { kind, o, d }; }; see('mine', this.cur, game.player, 2); for (const q of this.left) see('left', q, q.v, 2); if (!b) { for (const p of this.traffic.parked) see('parked', p, p.body, 1.1); for (const c of this.traffic.cars) if (c.v < 3) see('driven', c, c.body, 1.4); } return b; }
  seat(q) { this.cur = q; if (game.player !== q.v) { const i = this.left.indexOf(q); if (i >= 0) this.left.splice(i, 1); const was = this.left; game.player.hits.length = 0; if (!was.some((e) => e.v === game.player)) was.push(this.byV(game.player)); game.player = q.v; game.car = q.car; sound.voice(q.car.spec); aids(); } }
  byV(v) { return this.own.v === v ? this.own : this.loans.find((q) => q.v === v); }
  get loans() { return this._l || (this._l = []); }
  getIn() {
    const r = this.reach(); if (!r) return false; if (r.kind === 'left') this.seat(r.o); else if (r.kind !== 'mine') this.take(r); this.foot = false; this.man.down = 0; G.snapCam = true; sound.thump(0.25); sound.knock(0.35, true); game.player.gear = Math.max(1, game.player.gear); return true;
  }
  // someone else's car: the same drive model as the player's own
  take(r) {
    const o = r.o, b = o.body, k = o.k, c = CARS.find((q) => q.id === KINDS[k].id), col = o.taxi ? 0xf0b41e : PAINTS[o.paint % PAINTS.length].getHex(), v = new Vehicle(c, this.w), car = makeCar(c, col, { player: true, fancy: true }); v.reset(b.x, b.z, b.yaw); v.vx = b.vx; v.vz = b.vz; car.look = 'loan'; game.scene.add(car.root); const q = { v, car }; this.loans.push(q); for (const e of this.loans.slice(0, -2)) if (e !== this.cur) this.scrap(e);
    if (r.kind === 'driven') { this.traffic.drop(o); const s = Math.sin(b.yaw), k2 = Math.cos(b.yaw), x = b.x + k2 * -(b.hw + 0.7), z = b.z + s * (b.hw + 0.7), B = this.w.blocks.reduce((m, e) => { const d = Math.hypot((e.x0 + e.x1) / 2 - x, (e.z0 + e.z1) / 2 - z); return !m || d < m.d ? { e, d } : m; }, null).e; this.people.L.push({ n: 9000 + o.n, look: 0.5, b: B, e: 2.6, way: 1, k: 0, x, z, y: 0, yaw: b.yaw, pace: 1.4, v: 0, st: 'flee', t: 0, phase: 0, vx: 0, vz: 0, r: 0.35 }); this.law.crime('theft', x, z, this.people.L, true); } else { const i = this.traffic.parked.indexOf(o); if (i >= 0) this.traffic.parked.splice(i, 1); o.on = false; o.gone = true; o.body = null; this.law.crime('theft', b.x, b.z, this.people.L); }
    this.stats.taken = (this.stats.taken || 0) + 1; this.changed = 25; this.seat(q);
  }
  scrap(q) { const i = this.loans.indexOf(q); if (i >= 0) this.loans.splice(i, 1); const k = this.left.indexOf(q); if (k >= 0) this.left.splice(k, 1); q.car.dispose(); }
  leaveCar(quiet) { const v = game.player; if (v.speed > 4 && !quiet) { this.title('', ''); this.say2 = 1.5; return; } const d = this.doorOf(v); this.man.reset(...d); this.man.vx = v.vx * 0.4; this.man.vz = v.vz * 0.4; this.foot = true; this.cy = v.yaw; this.cp = 0.16; this.fresh = true; sound.knock(0.3, true); if (inGarage(v, 1)) this.keep(true); }
  // back to one's own car, borrowed ones go
  home() { if (this.foot === false) this.leaveCar(true); if (this.cur !== this.own) this.seat(this.own); for (const q of this.loans.slice()) this.scrap(q); this.left.length = 0; game.player.reset(...HOME); game.car.repair(); }
  // ---- keys
  key(e) {
    const c = e.code; if (game.state === 'pause') return false; if (this.failing) { if (c === 'KeyE' || c === 'Enter') this.retry(); else if (c === 'KeyQ' || c === 'Backspace') this.drop(); return c !== 'Escape' && c !== 'KeyP'; }
    if (this.cine) { if (/^(KeyE|Enter|Space|NumpadEnter)$/.test(c)) this.cut(); return !/^(Escape|KeyP|KeyM)$/.test(c); }
    if (this.ask) { const n = +(/^(?:Digit|Numpad)(\d)$/.exec(c) || [])[1]; if (n) { this.pick(n - 1); return true; } } if (this.lines && /^(KeyE|Enter|Space|NumpadEnter)$/.test(c)) { if (this.lines.stage || c !== 'Space') { this.skip(); return true; } }
    if (c === 'KeyE') { this.pressed = true; return true; } if (c === 'KeyF') { this.swap(); return true; } if (c === 'KeyM') { $('#hud').hidden || this.on.pause(); return true; } if (c === 'KeyT') { const k = ['dawn', 'noon', 'dusk', 'night'].filter((q) => TIMES[q]), n = k[(k.indexOf(game.time) + 1) % k.length]; setTime(n, true); this.title(TIMES[n].name, '', 1); return true; }
    if (this.foot) { if (c === 'Space') this.hop = true; if (c === 'KeyC') { this.walkMode = !this.walkMode; } if (c === 'KeyV') this.cd = this.cd > 3 ? 2.3 : 3.5; return !/Escape|KeyP/.test(c); } return false;
  }
  swap() { if (this.busy || this.out) return; if (this.foot) this.getIn(); else this.leaveCar(); }
  get busy() { return !!(this.lines && this.lines.stage) || !!this.ask || !!this.cine || this.held || this.failing; }
  pad() { return navigator.getGamepads && [...navigator.getGamepads()].find((g) => g && g.connected && g.buttons.length > 7); }
  // Once a picture, before the cars move. True: the keys belong to Alex, the car stands with its handbrake on
  steer(dt) {
    const gp = this.pad(), P = (this.was = this.was || {}), hit = (b) => { const on = !!(gp && gp.buttons[b] && gp.buttons[b].pressed), n = on && !P[b]; P[b] = on; return n; }; if (gp) { if (hit(2)) { if (this.failing) this.retry(); else if (this.cine) this.cut(); else if (this.lines && this.lines.stage) this.skip(); else this.pressed = true; } if (this.ask) { if (hit(14)) this.pick(0); if (hit(15)) this.pick(1); } if (hit(this.foot ? 3 : 4)) this.swap(); if (hit(9)) this.on.pause(); }
    if (!this.foot) { if (this.held || this.failing || this.out) { Object.assign(ctl, PARK); ctl.throttle = this.held && (keys.KeyW || keys.ArrowUp) ? 0 : 0; return true; } return false; } Object.assign(ctl, PARK); const c = this.cmd || (this.cmd = { x: 0, z: 0, pace: 'jog', jump: false }); c.x = c.z = 0; c.jump = false; if (this.busy || this.out) { this.hop = false; return true; }
    let f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0), l = (keys.KeyA || keys.ArrowLeft ? 1 : 0) - (keys.KeyD || keys.ArrowRight ? 1 : 0), run = keys.ShiftLeft || keys.ShiftRight; if (gp) { const x = gp.axes[0], y = gp.axes[1]; if (Math.hypot(x, y) > 0.18) { f = -y; l = -x; } run = run || gp.buttons[7].pressed || gp.buttons[10].pressed; if (hit(0)) this.hop = true; const a = gp.axes[2] || 0, b = gp.axes[3] || 0; if (Math.abs(a) > 0.14) { this.cy -= a * dt * 2.6; this.moved = 1.2; } if (Math.abs(b) > 0.14) { this.cp = clamp(this.cp + b * dt * 1.7, -0.35, 1.1); this.moved = 1.2; } }
    if (G.walk) { const a = G.walk(dt); c.x = a.x; c.z = a.z; c.pace = a.pace || 'jog'; c.jump = !!a.jump; return true; } // used by automated play-tests
    const s = Math.sin(this.cy), k = Math.cos(this.cy), n = Math.max(1, Math.hypot(f, l)); c.x = (s * f + k * l) / n; c.z = (k * f - s * l) / n; c.pace = run ? 'sprint' : this.walkMode ? 'walk' : 'jog'; c.jump = !!this.hop; this.hop = false; if (l && !document.pointerLockElement && (this.moved || 0) <= 0) this.cy += l * dt * 1.15; return true;
  }
  turn(dx, dy) { if (!this.foot || this.busy) return; this.cy -= dx * 0.0026; this.cp = clamp(this.cp + dy * 0.0022, -0.35, 1.1); this.moved = 2; }
  // ---- one physics step for everything that is not the player's car
  bodies() { const L = (this.B = this.B || []); L.length = 0; const m = this.foot ? this.man : game.player; for (const c of this.traffic.cars) if (Math.abs(c.x - m.x) < 90 && Math.abs(c.z - m.z) < 90) L.push(c.body); for (const p of this.traffic.parked) L.push(p.body); return L; }
  bump() {
    const p = game.player, T = this.traffic, U = this.law.units, R = game.rivals, M = this.movers; for (const u of U) u.step(); for (const q of this.left) if (q.v.speed > 0.03 || q.v.air || q.stir > 0) { q.v.step(DT, PARK); q.stir -= DT; }
    const hit = (a, b, c, park) => { if (Math.abs(a.x - b.x) > 6.5 || Math.abs(a.z - b.z) > 6.5) return 0; const v = carCar(a, b, DT); if (v > 0) { if (c && (v > 0.8 || c.st !== 'lane')) T.bump(c); else if (park) b.awake = true; } return v; };
    M.length = 0; M.push(p); for (const u of U) M.push(u.v); for (const r of R) M.push(r.ph); for (const q of this.left) M.push(q.v);
    for (let i = 0; i < M.length; i++) { const a = M[i], live = i <= U.length + R.length; if (live) { for (const c of T.cars) { const v = hit(a, c.body, c); if (v > 0 && !i) this.knock('car', v, c); } for (const q of T.parked) hit(a, q.body, null, true); } for (let k = i + 1; k < M.length; k++) { if (i === 0 && k > U.length && k <= U.length + R.length) continue; /* bumpCars has done these */ const v = hit(a, M[k]); if (v > 0) { for (const q of this.left) if (q.v === M[k] || q.v === a) q.stir = 1; if (!i && k <= U.length) this.knock('law', v, U[k - 1]); } } }
    for (const c of T.cars) if (c.st !== 'lane') { if (c.body.awake) { c.body.step(DT, this.w); for (const o of T.cars) if (o !== c && Math.abs(o.x - c.x) < 6.5 && Math.abs(o.z - c.z) < 6.5 && carCar(c.body, o.body, DT) > 0.8) T.bump(o); } } for (const q of T.parked) if (q.body.awake) q.body.step(DT, this.w);
  }
  get movers() { return this._m || (this._m = []); }
  knock(kind, v, o) { const b = (this.blow = this.blow || { v: 0 }); if (v > b.v) { b.v = v; b.kind = kind; b.o = o; } }
  // ---- once a picture
  update(dt) {
    if (!dt) return; this.t += dt; const w = this.w, T = this.traffic, m = this.man, p = game.player; this.want = ''; this.changed = Math.max(0, (this.changed || 0) - dt); this.moved = Math.max(0, (this.moved || 0) - dt); if (this.bigT > 0 && (this.bigT -= dt) <= 0 && !this.failing) this.ui.big();
    const f = this.view(), units = this.law.units.map((u) => u.v), foes = game.rivals.map((r) => r.ph), left = this.left.map((q) => q.v); p.me = true;
    // Alex
    if (this.foot) { const near = [p, ...left, ...units, ...foes, ...this.bodies()].filter((q) => Math.abs(q.x - m.x) < 8 && Math.abs(q.z - m.z) < 8), c = this.cmd || { x: 0, z: 0, pace: 'jog' }, n = Math.max(1, Math.ceil(dt / 0.012)), h = m.health; for (let i = 0; i < n; i++) { m.step(dt / n, c, near); c.jump = false; } if (m.health < h - 1) { sound.thump(0.6); game.shake = Math.max(game.shake, 0.3); } this.steps(dt); if (this.lines && this.lines.stage) { const q = this.lines.who && this.api.where(this.lines.who); if (q) m.yaw += wrap(Math.atan2(q.x - m.x, q.z - m.z) - m.yaw) * Math.min(1, dt * 6); } }
    else { m.x = p.x; m.y = p.y; m.z = p.z; m.vx = p.vx; m.vz = p.vz; m.speed = 0; m.since += dt; m.wind = Math.min(1, m.wind + dt / 7); if (m.since > 6) m.health = Math.min(100, m.health + dt * (m.health < 50 ? 6 : 2)); }
    // traffic, people
    const road = [p, ...left, ...units, ...foes]; if (this.foot) road.push({ x: m.x, z: m.z, r: 0.4, vx: m.vx, vz: m.vz, me: true }); for (const q of this.people.L) if (q.st === 'down' || w.kerb(q.x, q.z) < -0.4) road.push({ x: q.x, z: q.z, r: 0.35, vx: q.vx, vz: q.vz }); T.update(dt, f, road);
    if (T.honk) { const d = far2(T.honk, f); if (d < 60) { sound.beep(392, 0.35); sound.beep(494, 0.35); } T.honk = null; }
    const wild = [...units, ...foes]; if (!this.foot) wild.push(p); for (const c of T.cars) if (c.st !== 'lane' && Math.hypot(c.body.vx, c.body.vz) > 2) wild.push(c.body); this.people.update(dt, f, wild, T.t, (q, c, v) => { const d = far2(q, f); if (d < 70) sound.thump(clamp(v / 14) * 0.7); if (c === p) { this.stats.hit = (this.stats.hit || 0) + 1; this.law.crime('person', q.x, q.z, this.people.L); } });
    // blows
    if (this.blow) { const b = this.blow; this.blow = null; if (b.v > (b.kind === 'law' ? 6 : 3)) { if (b.kind === 'law') this.law.crime('officer', p.x, p.z, [], true); else this.law.crime('crash', p.x, p.z, this.people.L); } } if (!this.foot) for (const h of p.hits) if (h[4] > 9) m.harm((h[4] - 9) * 3.2); if (!this.foot && p.speed > 31 && this.t - (this.fast || -9) > 4 && this.law.crime('speed', p.x, p.z)) this.fast = this.t;
    // the law
    const B = [...this.bodies(), ...left, ...foes, ...(this.foot ? [p] : [])]; const was = this.law.stars, r = this.law.update(dt, this.me(), f, B.concat(units)); if (this.law.stars > was && was === 0 && !this.story.now) this.title('Police', 'Get out of their sight', 1.8); if (r === 'lost' && !(this.story.step && this.story.step.do === 'evade')) this.title('You lost them', '', 2); if (r === 'busted' && !this.out) this.end('Busted', 'police'); if (m.health <= 0 && !this.out) this.end('Knocked out', 'clinic'); sound.siren(this.law.stars && this.law.units.length ? clamp(1 - this.law.near / 130) : 0);
    for (const q of game.rivals) this.foe(q, dt, B.concat(units, [p]));
    // the story, then what else can be done here
    if (this.cine && (this.cine.t += dt) >= this.cine.L[this.cine.i].secs) this.shotNext();
    if (this.lines) { const s = this.lines; s.t += dt; if (s.t > s.long * (s.stage ? 1.5 : 1)) this.skip(); } if (!this.out) { this.story.tick(dt); this.offers(); } this.marks = this.story.marks(); this.pressed = false; this.hint();
    if ((this.wayT = (this.wayT || 0) - dt) <= 0) { this.wayT = 0.5; const g = this.marks[0] || this.goal; if (this.goal && !this.marks.length && far2(this.goal, f) < 14) this.goal = null; const near = g && Math.abs(g.x) < 1e4 && far2(g, f) > 22; const far = this.goal || g; this.way = near && far ? w.net.route(f.x, f.z, far.x, far.z) : null; this.dist = this.way ? lengthOf(this.way) : 0; }
    if ((this.saveT += dt) > 20) { this.saveT = 0; this.keep(true); } if (!this.left.includes(this.own) && this.cur !== this.own) this.left.push(this.own); for (const q of this.loans.slice()) if (q !== this.cur && far2(q.v, f) > 170) this.scrap(q); G.track.clock = T.t; this.ui.tick(this);
  }
  steps(dt) { const m = this.man; if (m.speed < 0.6 || m.air) { if (m.land) { sound.thump(0.12 + m.land * 0.2); m.land = 0; } return; } const n = Math.floor(m.phase / Math.PI); if (n !== this.stepN) { this.stepN = n; const k = clamp(m.speed / 7); sound.burst('lowpass', 520 + 500 * k, 160, 0.05, 0.035 + 0.075 * k); } }
  end(t, place) { // arrested, or knocked out
    const fee = Math.min(credits() === Infinity ? 0 : credits(), place === 'police' ? 200 * Math.max(1, this.law.stars) : 150), m = this.story.now; this.out = true; this.title(t, fee ? `It costs you ${money(fee)}` : '', 2.8); sound.siren(0); if (fee) slot().credits -= fee; if (m && !m.failed) this.story.fail(place === 'police' ? 'You were arrested' : 'You were knocked out'); const c = m && m.m;
    setTimeout(() => { if (game.vice !== this) return; this.fade(() => { if (!this.foot) this.leaveCar(true); this.law.clear(); for (const u of this.law.units.splice(0)) this.law.spare.push(u); this.law.wait = 12; this.man.health = 100; this.placeAt(place); game.car.repair(); this.keep(true); if (c && this.story.now) setTimeout(() => { if (game.vice === this && this.story.now) this.offer(c, this.story.now.failed); }, 900); }); }, 2300);
  }
  // what a place offers when the story wants nothing here
  offers() {
    if (this.lines || this.ask || this.failing) return; const me = this.me(), use = (l) => this.api.use(l), at = (k, r) => far2(PLACES[k], me) < r, slow = me.speed < 2, free = !this.story.now;
    if (!this.foot && slow && at('paint', 7)) { const cost = 250; if (credits() < cost) this.want = this.want || `Repair and respray costs ${money(cost)}`; else if (use(`Repair and respray, ${money(cost)}`)) { if (credits() !== Infinity) slot().credits -= cost; save(); this.fade(() => { game.car.repair(); if (this.cur !== this.own) game.car.M.paint.color.copy(PAINTS[Math.floor(Math.random() * PAINTS.length)]); const seen = this.law.seen; if (!seen) this.law.clear(); this.title('Good as new', seen ? 'But the police saw you drive in' : '', 2.4); }); sound.whoosh(0.8); } return; }
    if (free && slow && !this.law.stars && this.cur === this.own && ((!this.foot && (inGarage(me) || at('dealer', 9))) || (this.foot && (at('dealer', 3) || (inGarage(me) && this.gap(game.player) < 2.2 && !this.want))))) { if (use(at('dealer', 9) ? 'Look at the cars' : 'Open the workshop')) this.shop(); return; }
    if (free && !this.foot && slow && at('sprint', 9)) { const s = LIB.sides[0]; if (use(`Start ${s.name}, ${money(s.pay)}`)) this.story.side(s); return; }
    if (this.foot && at('clinic', 4) && this.man.health < 99) { if (credits() >= 50 && use('Get patched up, 50 Cr')) { if (credits() !== Infinity) slot().credits -= 50; this.man.health = 100; sound.beep(660, 0.2); } return; }
    if (this.foot && !this.want) { const r = this.reach(); if (r && !this.out) this.car = r; else this.car = null; } else this.car = null;
  }
  hint() { if (this.say2 > 0) { this.say2 -= 1 / 60; this.ui.hint('', 'Slow down to get out'); return; } if (this.cine) { this.ui.hint(this.pad() ? 'X' : 'E', 'Skip'); return; } if ((this.lines && this.lines.stage) || this.ask || this.out || this.failing) { this.ui.hint(); return; } if (this.want) this.ui.hint(this.pad() ? 'X' : 'E', this.want); else if (this.foot && this.car) this.ui.hint(this.pad() ? 'Y' : 'F', this.car.kind === 'mine' || this.car.kind === 'left' ? 'Get in' : 'Take this car'); else this.ui.hint(); }
  task() {
    const n = this.story.now, dist = this.dist > 40 ? `${this.dist > 950 ? `${(this.dist / 1000).toFixed(1)} km` : `${Math.round(this.dist / 10) * 10} m`}` : ''; if (n) return [n.m.name, n.failed ? '' : this.story.text(), [this.story.info(), dist].filter(Boolean).join('  ')]; const m = this.story.next(); if (this.goal) return ['', 'Drive to the destination', dist]; if (m) { const who = LIB.cast[m.from]; return [m.name, `${who.name.split(' ')[0]} is waiting ${who.at === 'bench' ? 'in the garage' : `at ${who.at === 'club' ? 'the ' : ''}${(placeOf(m.from) || {}).name}`}`, dist]; } return ['', 'The city is yours', ''];
  }
  aim(x, z) { const r = this.w.net.locate(x, z); this.goal = { x: r.x, z: r.z }; const me = this.me(); this.way = this.w.net.route(me.x, me.z, r.x, r.z); this.dist = lengthOf(this.way); }
  // ---- the existing workshop
  shop() { this.keep(true); if (document.pointerLockElement) document.exitPointerLock(); this.back = this.foot ? { man: [this.man.x, this.man.z, this.man.yaw] } : {}; this.back.car = [game.player.x, game.player.z, game.player.yaw]; this.away = true; this.show(false); game.state = 'menu'; game.flow = false; $('#hud').hidden = true; $('#menu').hidden = false; view('cars'); $('#go').textContent = 'Back to Vicehaven'; }
  unshop() { this.on.enter(); this.away = false; this.show(true); this.own.v = game.player; this.own.car = game.car; this.cur = this.own; game.player.reset(...this.back.car); if (this.back.man) { this.foot = true; this.man.reset(...this.back.man); if (this.gap(game.player) < 0.1) this.man.reset(...this.doorOf(game.player)); } $('#menu').hidden = true; $('#hud').hidden = false; this.ui.last = {}; game.state = 'drive'; this.fresh = G.snapCam = true; document.activeElement && document.activeElement.blur(); this.keep(true); }
  show(on) { for (const o of [...this.fleet.small, ...this.crowd.meshes, this.lane]) o.visible = on && o.count > 0; for (const q of this.left) q.car.root.visible = on; }
  // ---- the picture
  draw(dt) {
    const F = this.fleet, C = this.crowd, w = this.w, g = game.clock, lamp = G.lamp || 0, H = (x, z) => w.raw(x, z); F.begin(game.cam); for (const c of this.traffic.cars) { const y = H(c.x, c.z); F.add({ k: c.k, x: c.x, y, z: c.z, yaw: c.yaw, spin: c.roll / 0.34, steer: c.steer, brake: c.brake, lamp, paint: c.paint, type: c.taxi ? 1 : 0, wreck: c.st === 'wreck' }); }
    for (const p of this.traffic.parked) F.add({ k: p.k, x: p.body.x, y: H(p.body.x, p.body.z), z: p.body.z, yaw: p.body.yaw, paint: p.paint, lamp: 0 }); const k = this.law.make.k; for (const u of this.law.units) { const v = u.v; v.hits.length = 0; v.bump = v.landed = 0; F.add({ k, x: v.x, y: v.y, z: v.z, yaw: v.yaw, pitch: -v.pitch, roll: v.roll, spin: v.wh[0].rot, steer: v.steer, brake: u.ctl.brake > 0.1, lamp: Math.max(lamp, 0.3), type: 2, flash: this.law.stars ? g + 0.01 : 0 }); } F.end();
    for (const q of this.left) { crash(q.car, q.v.yaw, q.v.hits); q.v.hits.length = 0; q.v.bump = q.v.landed = 0; q.car.far(Math.hypot(q.v.x - game.cam.position.x, q.v.z - game.cam.position.z) > game.q.lod); poseV(q.car, q.v); q.car.M.tail.emissiveIntensity = 0.4; q.car.M.head.emissiveIntensity = 0; }
    C.begin(game.cam); const sp = this.lines && this.lines.speaker, m = this.man; if (this.foot) { this.arms = lerp(this.arms, m.climb ? 1 : 0, Math.min(1, dt * 10)); this.air = lerp(this.air || 0, m.air && !m.climb && m.down <= 0 ? 1 : 0, Math.min(1, dt * 12)); this.lie = lerp(this.lie || 0, m.down > 0.5 || m.health <= 0 ? 1 : 0, Math.min(1, dt * 7)); this.g = lerp(this.g || 0, gait(m.speed), Math.min(1, dt * 10)); this.hero.update({ x: m.x, y: m.y, z: m.z, yaw: m.yaw, phase: this.g < 0.05 ? g : m.phase, gait: this.g, air: this.air, talk: sp === 'alex' && this.lines.stage ? 1 : 0, up: this.arms, lie: this.lie, limbs: m.rag ? m.rag.pose : null }); }
    for (const [id, n] of npcs()) { const p = placeOf(id); let yaw = p.yaw; const me = this.me(), d = far2(p, me); if (d < 5 && me.foot) yaw = Math.atan2(me.x - p.x, me.z - p.z); n.yaw += wrap(yaw - n.yaw) * Math.min(1, dt * 4); C.add({ x: p.x, y: H(p.x, p.z), z: p.z, yaw: n.yaw, look: n.look, phase: g + n.n, gait: 0, talk: sp === id && this.lines.stage ? 1 : 0, big: true }); }
    for (const p of this.people.L) { p.g = lerp(p.g || 0, p.st === 'down' ? 0 : gait(p.v), Math.min(1, dt * 8)); p.lie = lerp(p.lie || 0, p.st === 'down' && p.t < 3.2 ? 1 : 0, Math.min(1, dt * 6)); C.add({ x: p.x, y: p.y, z: p.z, yaw: p.yaw, talk: p.st === 'idle' && p.look > 0.45 ? 0.8 : 0, look: stranger(p.n), phase: p.g < 0.05 ? g + p.look * 9 : p.phase, gait: p.g, up: p.st === 'down' || p.st === 'dodge' ? 0.25 : 0, lie: p.lie }); }
    for (const u of this.law.units) if (this.law.arrest > 0.25 && u.v.speed < 1) { const d = this.doorOf(u.v); C.add({ x: d[0], y: H(d[0], d[1]), z: d[1], yaw: Math.atan2(this.me().x - d[0], this.me().z - d[1]), look: OFFICER, phase: g, gait: 0, talk: 0.6 }); } C.end();
    const M = this.lane; let n = 0; if (!(this.speech && this.foot)) for (const q of this.marks) { if (n >= 4 || Math.abs(q.x) > 1e4) break; const big = q.kind === 'gate' || q.kind === 'next' || q.kind === 'finish', r = q.kind === 'car' ? 0.9 : Math.min(q.r, big ? 7.5 : 4.5); mat.makeScale(r, big ? 7 : q.kind === 'car' ? 1 : 2.2, r).setPosition(q.x, H(q.x, q.z) + (q.kind === 'car' ? 1.75 : 0.02), q.z); M.setMatrixAt(n, mat); M.setColorAt(n++, col.set(BLIP[q.kind] || '#fff').multiplyScalar(q.kind === 'next' ? 0.5 : 1.3)); } M.count = n; M.visible = n > 0; if (n) { M.instanceMatrix.needsUpdate = true; M.instanceColor.needsUpdate = true; }
  }
  // the camera behind Alex, or beside two people who talk
  camera(dt) {
    if (this.cine && this.cine.i < this.cine.L.length) { const c = this.cine, s = c.L[c.i], k = clamp(c.t / s.secs), [a, b] = this.shotAt(s, s.ease ? k * k * (3 - 2 * k) : k), cam = game.cam; if (this.fresh) { if (game.post) game.post.first = true; this.fresh = false; } cam.up.set(0, 1, 0); cam.position.set(a[0], Math.max(a[1], this.w.raw(a[0], a[2]) + 0.25), a[2]); cam.lookAt(b[0], b[1], b[2]); cam.near = 0.12; cam.fov = this.fov = s.fov || 46; cam.updateProjectionMatrix(); game.camYaw = Math.atan2(b[0] - a[0], b[2] - a[2]); this.eye.copy(cam.position); this.look.set(b[0], b[1], b[2]); return; }
    const m = this.man, cam = game.cam, s = this.lines && this.lines.stage && this.lines.who; let px, py, pz, tx, ty, tz, f = 58, k = 1 - Math.exp(-dt * 14); const o = (s || (this.ask && this.lastWho)) && this.api.where(s || this.lastWho); if (s) this.lastWho = s;
    if (o && Math.abs(o.x) < 1e4) { const dx = o.x - m.x, dz = o.z - m.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, mine = this.lines && this.lines.speaker === 'alex' ? -1 : 1, A = mine > 0 ? m : o, B = mine > 0 ? o : m; f = 34; const side = 0.62; px = A.x - ux * mine * 1.25 - uz * side * mine; pz = A.z - uz * mine * 1.25 + ux * side * mine; py = this.w.raw(A.x, A.z) + 1.66; tx = B.x + uz * 0.12 * mine; tz = B.z - ux * 0.12 * mine; ty = this.w.raw(B.x, B.z) + 1.5; const cut = this.shot !== mine; this.shot = mine; if (this.w.inBuilding(px, pz, 0.12)) { px = A.x - uz * 0.5 * mine; pz = A.z + ux * 0.5 * mine; } if (cut) this.fresh = true; }
    else { if (this.shot) { this.shot = 0; this.fresh = true; } const mv = m.speed > 0.6; if (mv && !(this.moved > 0) && !document.pointerLockElement) { this.cp += (0.16 - this.cp) * Math.min(1, dt * 1.2); } const c = Math.cos(this.cp), sx = Math.sin(this.cy), sz = Math.cos(this.cy), h = 1.52, side = this.cd > 3 ? 0.32 : 0.42; tx = m.x - sz * side; tz = m.z + sx * side; ty = m.y + h; let D = this.cd; for (let q = 0.4; q <= this.cd; q += 0.2) { const x = tx - sx * c * q, z = tz - sz * c * q, y = ty + Math.sin(this.cp) * q; if (this.w.inBuilding(x, z, 0.22) && !(inGarage({ x, z }, 0) && y < GARAGE.h - 0.2 && !this.solid(x, z, y))) { D = Math.max(0.45, q - 0.25); break; } } this.D = lerp(this.D || D, D, D < (this.D || 9) ? 1 : 1 - Math.exp(-dt * 5)); px = tx - sx * c * this.D; pz = tz - sz * c * this.D; py = Math.max(ty + Math.sin(this.cp) * this.D, this.w.raw(px, pz) + 0.25); tx += sx * 6 * c; tz += sz * 6 * c; ty -= Math.sin(this.cp) * 6; f = 58 + 7 * clamp((m.speed - 4) / 3); }
    if (this.fresh) { this.eye.set(px, py, pz); this.look.set(tx, ty, tz); this.fov = f; if (game.post) game.post.first = true; this.fresh = false; } this.eye.lerp(tmp.set(px, py, pz), k); this.look.lerp(tmp.set(tx, ty, tz), k); this.fov = lerp(this.fov, f, 1 - Math.exp(-dt * 6)); game.shake *= Math.exp(-5 * dt); cam.up.set(0, 1, 0); cam.position.copy(this.eye); cam.position.y += Math.sin(game.clock * 53) * game.shake * 0.05; cam.lookAt(this.look); cam.near = 0.12; cam.fov = this.fov; cam.updateProjectionMatrix(); game.camYaw = this.cy;
  }
  solid(x, z, y) { const L = [], n = this.w.near(x, z, 0.25, L); for (let i = 0; i < n; i++) { const t = L[i]; if (t.type === 8 && y < t.y + (t.h ?? t.tall ?? 6)) return true; } return false; }
  // back to a place where a car can stand
  reset() { if (this.foot || this.busy) return; const p = game.player, l = this.w.net.lanes.map((q) => { const s = clamp((p.x - q.x) * q.fx + (p.z - q.z) * q.fz, 3, q.len - 3), x = q.x + q.fx * s, z = q.z + q.fz * s; return [x, z, q.yaw, Math.hypot(x - p.x, z - p.z) + Math.abs(wrap(q.yaw - p.yaw)) * 3 + (this.traffic.cars.some((c) => Math.hypot(c.x - x, c.z - z) < 8) ? 25 : 0)]; }).sort((a, b) => a[3] - b[3])[0]; p.reset(l[0], l[1], l[2]); G.snapCam = true; }
  // Jolt carries the player as soon as its file is there; without it the lighter rules of walker.js go on
  body(J) { if (this.gone || this.jolt) return; let n; try { n = new JoltWalker(this.w, J); } catch (e) { console.warn('Jolt could not start:', e.message); return; } const o = this.man; n.reset(o.x, o.z, o.yaw); for (const k of ['health', 'wind', 'phase', 'since']) if (o[k] !== undefined) n[k] = o[k]; this.man = n; this.jolt = true; }
  near(add) { for (const c of this.traffic.cars) add(c.body); for (const u of this.law.units) add(u.v); for (const q of this.left) add(q.v); }
  leave() {
    if (document.pointerLockElement) document.exitPointerLock(); this.keep(true); this.api.clearFoes(); if (this.cur !== this.own) { game.player = this.own.v; game.car = this.own.car; } for (const q of this.loans.slice()) this.scrap(q); sound.voice(game.car.spec); game.car.root.visible = true; aids(); this.fleet.dispose(); this.crowd.dispose(); this.lane.removeFromParent(); this.lane.geometry.dispose(); this.lane.material.dispose(); if (G.track && G.track.w.vice) G.track.small.splice(0, 99, ...this.small); sound.siren(0); this.ui.leave(); this.gone = true; this.hero.dispose(); if (this.jolt) this.man.dispose();
  }
}
const aidsOf = (v) => { v.abs = v.tc = true; }, mat = new THREE.Matrix4(), col = new THREE.Color();
// everybody of the story who has a place in the city, also those who came with a later season
const placeOf = (id) => { const at = (LIB.cast[id] || {}).at; return at && (PLACES[at] || LIB.places[at]); }, NPC = new Map(), npcs = () => { for (const id in LIB.cast) if (!NPC.has(id) && placeOf(id)) NPC.set(id, { look: lookOf(id, LIB.cast), yaw: placeOf(id).yaw || 0, n: NPC.size * 2.1 }); return NPC; };
// a soft column of light where something is to be done
function marksMesh() { const g = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, 0.5, 0), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, vertexShader: 'varying float vH; varying vec3 vC; void main(){ vH = position.y; vC = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1. ); }', fragmentShader: 'varying float vH; varying vec3 vC; void main(){ float a = pow( 1. - vH, 2.2 ) * .34 + smoothstep( .05, .0, vH ) * .6; gl_FragColor = vec4( vC * vC * a, 0. ); }' }); const o = new THREE.InstancedMesh(g, m, 4); o.setColorAt(0, new THREE.Color()); o.count = 0; o.frustumCulled = false; o.renderOrder = 60; return o; }

const canvas = () => $('#view');
addEventListener('mousemove', (e) => { const v = game.vice; if (v && document.pointerLockElement === canvas()) v.turn(e.movementX, e.movementY); else if (v && v.dragging) v.turn(e.movementX * 1.6, e.movementY * 1.6); });
addEventListener('pointerdown', (e) => { const v = game.vice; if (!v || game.state !== 'drive' || e.target !== canvas()) return; v.dragging = true; if (v.foot && !v.busy && e.pointerType === 'mouse' && canvas().requestPointerLock) { const r = canvas().requestPointerLock(); if (r && r.catch) r.catch(() => {}); } });
addEventListener('pointerup', () => { if (game.vice) game.vice.dragging = false; });
addEventListener('pagehide', () => { if (game.vice && !game.vice.gone) game.vice.keep(true); });
export function startVice(on) { G.track.breakable(G.brk); $('#racebox').hidden = true; game.state = 'drive'; game.vice = new Play(); game.vice.on = on; game.vice.missionById = missionById; void KERB; const v = game.vice; jolt().then((J) => { if (J && game.vice === v) v.body(J); }); }
let asked = null;
function jolt() { return asked || (asked = new Promise((r) => { const s = document.createElement('script'); s.src = 'jolt.js'; s.onload = () => window.JOLT().then(r, () => r(null)); s.onerror = () => r(null); document.head.append(s); })); }
export function endVice() { if (game.vice) { game.vice.leave(); game.vice = null; } }
