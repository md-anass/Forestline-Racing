// The engine of the story. It reads missions from the library (content/packs.js) and knows neither pictures nor how many chapters there are.
// A new kind of task is a new entry in STEPS. The engine talks to the game through `api`, see play.js.
import { PLACES } from './plan.js';
import { LIB, missionById } from './content/packs.js';

const nameOf = (k) => (LIB.cast[k] || { name: k }).name;
const d2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), spot = (s) => (s.p ? { x: s.p[0], z: s.p[1] } : LIB.places[s.at] || PLACES[s.at]), clock = (t) => `${Math.floor(Math.max(0, t) / 60)}:${String(Math.floor(Math.max(0, t) % 60)).padStart(2, '0')}`;
// ---- kinds of tasks. start(s, q, api), tick(s, q, api, dt) -> true when done, or a text when it has gone wrong; info: a short line under the objective. q: a place for the step's own values
export const STEPS = LIB.kinds = {
  scene: { start(s, q, a) { a.scene(s.shots, () => { q.over = true; }); }, mark: () => [], tick: (s, q) => !!q.over },
  time: { start(s, q, a) { a.time(s.to); }, mark: () => [], tick: () => true },
  talk: { start(s, q, a) { a.npc(s.who, true); }, mark: (s, q, a) => [{ ...a.where(s.who), r: 1.3, kind: 'talk' }], tick(s, q, a) { if (q.said) return !!q.over; const m = a.me(), w = a.where(s.who); q.near = m.foot && d2(m, w) < 2.6; if (q.near && (q.auto || a.use(`Talk to ${nameOf(s.who)}`))) { q.said = true; const c = s.choice, end = () => { q.over = true; }; a.say(a.fit(s.lines), () => { if (!c) return end(); a.choose(c, (i) => { const o = c.options[i]; a.decide(c.id, o); if (o.reply) a.say(a.fit(o.reply), end, s.who); else end(); }); }, s.who); } return false; } },
  ride: { mark: (s, q, a) => [{ ...a.mycar(), r: 2.4, kind: 'car' }], tick: (s, q, a) => !a.me().foot },
  go: { start(s, q, a) { q.t = s.time || 0; q.hurt0 = a.me().damage; if (s.chase) a.rivals({ n: s.chase, mode: 'ram' }); }, mark: (s) => [{ ...spot(s), r: s.r, kind: 'go' }],
    tick(s, q, a, dt) { const m = a.me(); if (s.time && (q.t -= dt) <= 0) return 'Too late'; if (s.fragile && m.damage - q.hurt0 > s.fragile) return 'The cargo is broken'; if (s.car && m.foot) return false; return d2(m, spot(s)) < s.r && (!s.slow || m.speed < 2.5); }, info: (s, q, a) => [s.time ? clock(q.t) : '', s.fragile ? `Cargo ${Math.max(0, Math.round(100 - ((a.me().damage - q.hurt0) / s.fragile) * 100))}%` : '', s.car && a.me().foot ? 'Get back in your car' : ''].filter(Boolean).join('  ') },
  evade: { start(s, q, a) { a.wanted(s.stars); }, mark: () => [], tick: (s, q, a) => a.stars() === 0, info: (s, q, a) => a.search() },
  shake: { mark: () => [], tick(s, q, a) { const m = a.me(); if (a.foes().every((f) => d2(f, m) > s.far)) { a.clearFoes(); return true; } return false; }, info: (s, q, a) => { const m = a.me(), n = Math.min(...a.foes().map((f) => d2(f, m))); return Number.isFinite(n) ? `Nearest ${Math.round(n)} m` : ''; }, stop: (s, q, a) => a.clearFoes() },
  race: { start(s, q, a) { q.i = 0; q.t = 0; q.count = 3.6; if (s.rivals) a.rivals({ n: s.rivals, mode: 'race', points: s.points }); if (s.line) a.say(s.line, () => { q.go = true; }); else q.go = true; }, mark: (s, q) => s.points.slice(q.i, q.i + 2).map((p, k) => ({ x: p[0], z: p[1], r: 12, kind: k ? 'next' : q.i === s.points.length - 1 ? 'finish' : 'gate' })),
    tick(s, q, a, dt) { if (!q.go) { a.hold(true); return false; } if (q.count > 0) { const n = Math.ceil(q.count - 0.6); q.count -= dt; a.hold(q.count > 0.6); if (Math.ceil(q.count - 0.6) !== n || !q.told) { q.told = true; a.count(Math.ceil(q.count - 0.6)); } if (q.count > 0.6) return false; } q.t += dt; const m = a.me(), p = s.points[q.i]; if (!m.foot && Math.hypot(m.x - p[0], m.z - p[1]) < 13) { q.i++; a.ping(q.i); } if (q.i >= s.points.length) { a.hold(false); if (s.rivals) { const won = !a.foes().some((f) => f.done); a.clearFoes(); if (s.outcome) a.decide(s.outcome, { id: won ? 'won' : 'lost' }); else if (!won) return 'You came second'; } q.result = q.t; return true; } if (s.time && q.t > s.time) return 'Out of time'; if (s.rivals && a.foes().some((f) => f.done)) { if (!s.outcome) return 'Vance’s crew was faster'; a.decide(s.outcome, { id: 'lost' }); a.clearFoes(); return true; } return false; },
    info(s, q, a) { if (q.count > 0.6) return ''; const n = `${Math.min(q.i + 1, s.points.length)} of ${s.points.length}`; if (s.time) return `${clock(s.time - q.t)}  Gate ${n}`; const m = a.me(), p = s.points[Math.min(q.i, s.points.length - 1)], mine = q.i * 1e4 - Math.hypot(m.x - p[0], m.z - p[1]), place = 1 + a.foes().filter((f) => f.run > mine).length; return `Position ${place} of ${a.foes().length + 1}  Gate ${n}`; }, stop(s, q, a) { a.hold(false); a.clearFoes(); } },
  tail: { start(s, q, a) { a.rivals({ n: 1, mode: 'tail', at: s.start, points: s.route }); q.lost = q.seen = 0; }, mark: (s, q, a) => a.foes().map((f) => ({ x: f.x, z: f.z, r: 2, kind: 'foe' })), tick(s, q, a, dt) { const f = a.foes()[0], m = a.me(); if (!f) return 'The car is gone'; const d = d2(f, m); q.d = d; if (!q.met) { if (d < s.far * 0.85) q.met = true; else { f.hold = true; return false; } } f.hold = false; q.lost = d > s.far ? q.lost + dt : Math.max(0, q.lost - dt); q.seen = d < s.near ? q.seen + dt : Math.max(0, q.seen - dt * 0.6); if (q.lost > 7) return 'You lost the car'; if (q.seen > 3.5) return 'The driver noticed you'; if (f.done) { a.clearFoes(); return true; } return false; }, info: (s, q) => (!q.met ? 'Drive to the car' : q.d > s.far ? `Too far: ${Math.round(q.d)} m` : q.d < s.near ? 'Too close' : `${Math.round(q.d)} m`), stop: (s, q, a) => a.clearFoes() },
  flash: { start(s, q, a) { q.t = s.secs || 2; a.flash(s.text, q.t); if (s.lines) a.say(s.lines, () => { q.over = true; }); else q.over = true; }, mark: () => [], tick: (s, q, a, dt) => (q.t -= dt) <= 0 && q.over },
};
// What is remembered between sessions and seasons. Ids that this version does not know are kept as they are, so removing or adding a pack never costs progress.
export const SAVE = 1;
export function tidySave(S) { const o = S && typeof S === 'object' ? S : {}, map = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? { ...v } : {}); return { v: SAVE, done: [...new Set(Array.isArray(o.done) ? o.done.filter((x) => typeof x === 'string') : [])], best: map(o.best), flags: map(o.flags), bonds: map(o.bonds) }; }
export class Story {
  constructor(api, saved) { this.api = api; Object.assign(this, tidySave(saved)); this.now = null; for (const m of LIB.missions) if (m.was && this.done.includes(m.was) && !this.done.includes(m.id)) this.done.push(m.id); /* a mission that was put in later, before one that is already finished */ api.fit = (L) => this.fit(L); api.decide = (id, o) => this.decide(id, o); }
  save() { return tidySave(this); }
  // lines that depend on what the player decided earlier
  fit(L) { return L.filter((l) => { const o = l[2] || {}; return (!o.if || this.is(o.if)) && (!o.not || !this.is(o.not)); }); }
  is(f) { const [k, v] = f.split(':'); return v === undefined ? !!this.flags[k] : this.flags[k] === v; }
  decide(id, o) { this.flags[id] = o.id; for (const k in o.bond || {}) this.bonds[k] = (this.bonds[k] || 0) + o.bond[k]; this.api.changed && this.api.changed(true); }
  open(m) { return !this.done.includes(m.id) && (m.needs || []).every((n) => this.done.includes(n)) && (!m.when || this.is(m.when)); }
  next() { return LIB.missions.find((m) => this.open(m)) || null; }
  // the chapter the player is in, and how much of it is done
  chapter() { const m = (this.now && !this.now.m.side && this.now.m) || this.next(), last = LIB.missions[LIB.missions.length - 1], k = m ? m.chapter : last ? last.chapter : 1, c = LIB.chapters.find((q) => q.id === k) || { id: k, name: '' }, L = LIB.missions.filter((q) => q.chapter === k); return { ...c, of: L.length, done: L.filter((q) => this.done.includes(q.id)).length, over: !m }; }
  start(id, i = 0) { const m = missionById(id); if (!m) return false; this.now = { m, i: -1, q: {}, failed: null }; this.enter(i); return true; }
  side(m) { this.now = { m: { ...m, side: true }, i: -1, q: {}, failed: null }; this.enter(0); } // runs through the same engine without counting as a mission
  get step() { return this.now && this.now.m.steps[this.now.i]; }
  enter(i) { const n = this.now; n.i = i; n.q = {}; const s = this.step; if (!s) return this.finish(); const K = STEPS[s.do]; K.start && K.start(s, n.q, this.api); this.api.changed && this.api.changed(); }
  tick(dt) {
    const n = this.now; if (!n) { const m = this.next(), p = m && this.api.where(m.from), me = this.api.me(); if (m && m.auto && this.left !== m.id) { this.start(m.id); return; } if (m && me.foot && d2(me, p) < 2.6 && this.api.use(`Talk to ${nameOf(m.from)}`)) { this.start(m.id, Math.max(0, m.steps.findIndex((s) => s.do === 'talk'))); this.now.q.auto = true; } return; }
    if (n.failed) return; const s = this.step, r = STEPS[s.do].tick(s, n.q, this.api, dt); if (typeof r === 'string') this.fail(r); else if (r) { if (n.q.result !== undefined) n.result = n.q.result; this.enter(n.i + 1); }
  }
  finish() { const n = this.now, m = n.m, t = n.result, old = this.best[m.id], rec = t !== undefined && (!old || t < old); if (rec) this.best[m.id] = t; this.now = null; if (m.side) { this.api.done(m, { time: t, record: rec }); return; } const first = !this.done.includes(m.id); if (first) this.done.push(m.id); this.api.done(m, { first, time: t, record: rec, chapter: LIB.missions.filter((q) => q.chapter === m.chapter).every((q) => this.done.includes(q.id)) }); }
  halt() { const K = this.step && STEPS[this.step.do]; if (K && K.stop) K.stop(this.step, this.now.q, this.api); }
  fail(why) { const n = this.now; if (!n || n.failed) return; this.halt(); n.failed = why; this.api.failed(n.m, why); }
  // Begin again at the last step on foot before the task that went wrong, so that nobody has to hear everything twice
  retry() { const n = this.now; if (!n) return; let i = n.i; while (i > 0 && !n.m.steps[i].again && n.m.steps[i].do !== 'ride' && n.m.steps[i - 1].do !== 'talk') i--; n.failed = null; this.enter(i); return i; }
  quit() { if (!this.now) return; if (!this.now.failed) this.halt(); this.left = this.now.m.id; this.now = null; this.api.changed && this.api.changed(); }
  text() { const s = this.step; return s ? s.text : ''; }
  info() { const s = this.step; return s && !this.now.failed && STEPS[s.do].info ? STEPS[s.do].info(s, this.now.q, this.api) : ''; }
  marks() { const s = this.step; if (s) return this.now.failed ? [] : STEPS[s.do].mark(s, this.now.q, this.api); const m = this.next(); return m ? [{ ...this.api.where(m.from), r: 1.3, kind: 'story' }] : []; }
}
