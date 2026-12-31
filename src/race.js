// Game flow: menu, starting an event, race rules and results.
import * as THREE from 'three';
import { $, G, ORDER, fmt, game, save, sound, store } from './state.js';
import { endMode, startGhost, startMode, swapWorld, trackWorld } from './modes.js';
import { setTime } from './main.js';
import { TIMES } from './sky.js';
import { calm } from './stunt.js';
import { GZ } from './garage.js';
import { Driver, clearRivals } from './drivers.js';
import { choose, view } from './menu.js';
import { EVENTS, MAPS } from './config.js';
import { attachKit } from './kits.js';
import { CARS, COLORS } from './cars.js';
import { flash } from './hud.js';
import { clamp } from './noise.js';
import { credits, earn, money } from './build.js';
import { startVice } from './vice/play.js';
import { brandLoad } from './vice/logo.js';
import { pause } from './input.js';

// what an event pays, shown with its result
export function reward(v) { const got = earn(v); $('#rcash').textContent = got ? `Earned ${money(got)}, you have ${money(credits())}` : ''; }
export function parkOutside() {
  if (!G.spot) { let best = 1e9, bx = 0, bz = 0; for (let a = 0; a < 6.28; a += 0.05) for (let r = 280; r < 470; r += 6) { const x = -350 + Math.cos(a) * r, z = 250 + Math.sin(a) * r, h = game.openWorld.raw(x, z), d = Math.abs(h + 1.4) + Math.abs(a - 0.6) * 0.8; if (d < best) { best = d; bx = x; bz = z; } } G.spot = [bx, bz, Math.atan2(-350 - bx, 250 - bz) + 0.9]; }
  swapWorld(game.openWorld); game.player.reset(...G.spot); G.snapCam = true;
}
export function parkInside() { const was = game.world.garage; swapWorld(game.garage.w, game.garage.floor); game.player.reset(game.garage.bayX(ORDER.indexOf(game.carI)), GZ, 0.5); if (!was) { G.snapCam = true; game.drag = 0; } G.dyn.full = true; }
// Free roam remembers the dents of each car, also after the game is closed, until it is repaired
export function keepDents(clean) { const id = CARS[game.carI].id, D = store.dents || (store.dents = {}); if (clean || !game.car.marks.length) delete D[id]; else D[id] = game.car.marks.slice(); save(); }
const roaming = () => game.event === 'free' && (game.state === 'drive' || game.state === 'pause');
addEventListener('pagehide', () => { if (game.car && roaming()) keepDents(); });
export function toMenu() {
  if (roaming()) keepDents(); calm(); endMode(); if (G.lent) setTime(TIMES[store.time] ? store.time : 'dawn'); game.car.repair(); game.player.hits.length = 0; $('[data-panel=settings]').prepend($('#settings'));
  game.state = 'menu'; game.race = null; clearRivals(); G.brk.reset(); game.openWorld.extra = []; G.gates.count = 0; G.arch.visible = false; game.tracks.clear(); game.flow = false;
  $('#menu').hidden = false; $('#hud').hidden = true; $('#pause').hidden = true; $('#result').hidden = true; view('home');
}
// the first start of a race location builds it, which takes a moment: say so instead of freezing
function building(k) { const t = (k === 'trial' ? EVENTS[game.mapK] : EVENTS[k]).track; if (!t || (G.track && G.track.w.track === t)) return false; $('#loadtext').textContent = `Building ${(EVENTS[t] || EVENTS[k]).name}`; $('#loadbar').style.transform = 'scaleX(.5)'; brandLoad(EVENTS[t] && EVENTS[t].vice || EVENTS[k].vice); $('#load').classList.remove('gone'); setTimeout(() => { try { trackWorld(t); startEvent(k); } finally { requestAnimationFrame(() => requestAnimationFrame(() => $('#load').classList.add('gone'))); } }, 60); return true; }
export function startEvent(k) {
  if (building(k)) return; if (roaming()) keepDents(); calm();
  endMode(); G.brk.reset(); game.openWorld.extra = []; game.car.repair(); game.player.hits.length = 0; if (MAPS[k]) choose('race', k); else choose(k, game.mapK);
  game.event = k; const e = k === 'trial' ? { ...EVENTS[game.mapK], solo: true, laps: 1 } : EVENTS[k]; swapWorld(e.track ? trackWorld(e.track) : game.openWorld); if (e.track) { if (game.time !== game.world.T.time) setTime(game.world.T.time, true); } else if (G.lent) setTime(TIMES[store.time] ? store.time : 'dawn'); attachKit(game.car, k === 'demo' ? game.kit : null); clearRivals(); game.race = null; sound.start(); $('#menu').hidden = $('#pause').hidden = $('#result').hidden = true; $('#hud').hidden = false; $('#msg').textContent = ''; game.tracks.clear(); G.snapCam = true; document.activeElement && document.activeElement.blur();
  G.gates.count = 0; G.arch.visible = false; const o = {};
  if (k === 'free') {
    const old = (store.dents || {})[CARS[game.carI].id]; if (old) game.car.replay(old);
    const p = game.world.paths.loop, cp = game.world.paths.city; const fp = game.world.paths[game.mapK]; fp.at(game.mapK === 'forest' ? 60 : 30, o); game.player.reset(o.x - Math.cos(o.yaw) * 3, o.z + Math.sin(o.yaw) * 3, o.yaw);
    const sed = CARS.filter((c) => c.sedan && !c.coupe), ns = sed.length; for (let i = 0; i < 6; i++) { const back = i % 2, d = new Driver(sed[i % ns], COLORS[(i * 3 + 2) % 8], p, (p.len * (0.72 + 0.03 + i * 0.045 + (i > 3 ? 0.3 : 0))) % p.len, -3, 0.6 + 0.05 * i, 4, { dir: back ? -1 : 1, top: 19 + i }); game.rivals.push(d); }
    for (let i = 0; i < 3; i++) { const d = new Driver(sed[(i + 1) % ns], COLORS[(i * 3 + 4) % 8], cp, cp.len * (0.12 + i * 0.3), -3, 0.8, 4, { top: 11 }); game.rivals.push(d); }
    game.state = 'drive'; $('#racebox').hidden = true; flash('Free roam', 2);
  } else if (e.vice) startVice({ enter: () => swapWorld(trackWorld('vice')), pause: () => pause(true) }); else if (e.mode) startMode(k, e); else {
    const p = game.world.paths[e.path], s0 = p.closed ? 70 : 30; p.at(s0 - 6, o); game.player.reset(o.x + Math.cos(o.yaw) * -2.4, o.z + Math.sin(o.yaw) * 2.4, o.yaw);
    game.race = { e, p, laps: e.laps, idx: o.i, dist: s0 - 6, t: 0, start: s0 + 34, count: 3.99, finish: 0, off: 0, lap: 1 }; game.race.end = p.closed ? game.race.start + p.len * e.laps : p.len - 30;
    if (e.solo) startGhost(); const own = game.player.s, pool = CARS.filter((c, i) => i !== game.carI).sort((a, b) => Math.abs(a.top - own.top) - Math.abs(b.top - own.top)); for (let i = 0; i < (e.solo ? 0 : 5); i++) game.rivals.push(new Driver(pool[i % pool.length], COLORS[(i * 3 + 1) % 8], p, s0 + 0.5 + i * 6.5, i % 2 ? -2.4 : 2.4, 0.9 + 0.035 * ((i * 2) % 5), e.alat, { race: true, wide: e.path === 'ice' ? 4.5 : 3.2, limit: e.path === 'ice' ? 6 : 4.4, ...(e.track ? { world: levelOf(s0 + 0.5 + i * 6.5) } : {}) })); if (e.track) for (const r of game.rivals) r.world.ref = () => r.world.height(r.s);
    const m = new THREE.Matrix4(), g = {}, half = e.path === 'ice' ? 8.5 : 7.6; let n = 0; const gap = e.path === 'ice' ? 26 : p.len / 55; if (!e.track) for (let s = game.race.start; s < Math.min(p.len, game.race.end + 1) && n < 118; s += gap) { p.at(s, o); for (const k2 of [-1, 1]) { const x = o.x + Math.cos(o.yaw) * half * k2, z = o.z - Math.sin(o.yaw) * half * k2; G.gates.setMatrixAt(n++, m.makeScale(1, e.path === 'ice' ? 0.35 : 0.5, 1).setPosition(x, game.world.ground(x, z, g).h - 0.1, z)); } }
    G.gates.count = n; G.gates.instanceMatrix.needsUpdate = true; G.brk.setGates(n); p.at(game.race.start, o); placeArch(o); game.state = 'count'; $('#racebox').hidden = false;
  }
}
const levelOf = (s) => { const v = G.track.w.view(0); v.y0 = v.height(s); return v; };
export function placeArch(o) { G.arch.visible = true; G.arch.position.set(o.x, game.world.ground(o.x, o.z, {}).h - 0.3, o.z); G.arch.rotation.y = o.yaw; }
export function respawn() {
  const o = {}; if (game.world.arena) { if (!game.demo.me.dead && game.player.speed < 6) { const a = Math.atan2(3000 - game.player.x, 3000 - game.player.z); game.player.reset(game.player.x + Math.sin(a) * 2, game.player.z + Math.cos(a) * 2, a); G.snapCam = true; } return; } if (game.race) { game.race.p.at(game.race.dist, o); game.player.reset(o.x, o.z, o.yaw); }
  else { let b = 1e9, r; for (const p of [game.world.paths.loop, game.world.paths.forest, game.world.paths.link]) for (let i = 0; i < p.n; i += 2) { const d = Math.hypot(p.p[i * 2] - game.player.x, p.p[i * 2 + 1] - game.player.z); if (d < b) { b = d; r = [p.p[i * 2], p.p[i * 2 + 1], p.yaw[i]]; } } game.player.reset(...r); }
  game.tracks.clear(); G.snapCam = true;
}
export function raceUpdate(dt) {
  const p = game.race.p; if (game.state === 'count') { const a = Math.ceil(game.race.count); game.race.count -= dt; const b = Math.ceil(game.race.count); if (a !== b || !game.race.said) { game.race.said = 1; if (b > 0) { flash(String(b), 1); sound.beep(440); } } if (game.race.count <= 0) { game.state = 'drive'; flash('GO', 1); sound.beep(880, 0.4); } return; }
  if (!game.race.finish) game.race.t += dt;
  let bi = game.race.idx, bd = 1e9; for (let k = -12; k <= 24; k++) { const i = p.i(game.race.idx + k), d = Math.hypot(p.p[i * 2] - game.player.x, p.p[i * 2 + 1] - game.player.z); if (d < bd) { bd = d; bi = game.race.idx + k; } }
  if (!p.closed) bi = clamp(bi, 0, p.n - 1); if (bd < 34) { game.race.dist += (bi - game.race.idx) * p.step; game.race.idx = bi; game.race.off = 0; } else game.race.off += dt;
  if (game.race.off > 1.5) { $('#warn').hidden = false; } else { const o = p.at(game.race.dist, {}), dv = Math.cos(o.yaw - game.player.yaw); $('#warn').hidden = !(dv < -0.5 && game.player.speed > 5); }
  $('#warn').textContent = game.race.off > 1.5 ? 'Off the course. Press R to return.' : 'Wrong way';
  for (const r of game.rivals) if (!r.done && r.s >= game.race.end - (p.closed ? 0 : 4)) r.done = game.race.t;
  game.race.pos = 1 + game.rivals.filter((r) => (game.race.finish ? r.done && r.done < game.race.finish : r.s > game.race.dist)).length;
  const lap = clamp(Math.floor((game.race.dist - game.race.start) / p.len) + 1, 1, game.race.laps); if (lap > game.race.lap) { game.race.lap = lap; flash(lap === game.race.laps ? 'Final lap' : `Lap ${lap}`); sound.beep(660, 0.25); }
  if (!p.closed && game.race.dist > 500 && !game.race.moved) { game.race.moved = 1; placeArch(p.at(game.race.end, {})); }
  if (!game.race.finish && game.race.dist >= game.race.end) {
    game.race.finish = game.race.t; const key = bestKey(), old = store[key], rec = !old || game.race.t < old; if (rec) { store[key] = game.race.t; if (game.ghost) store[ghostKey()] = { c: Math.min(game.carI, 11), id: CARS[game.carI].id, d: game.ghost.rec }; save(); }
    $('#rtitle').textContent = game.race.e.solo ? 'Run complete' : game.race.pos === 1 ? 'You won' : `Finished ${['', '1st', '2nd', '3rd', '4th', '5th', '6th'][game.race.pos]}`; $('#rtime').textContent = fmt(game.race.t); $('#rbest').textContent = rec ? 'New personal best' : `Best ${fmt(old)}`; reward(game.race.e.solo ? 700 + (rec && old ? 900 : 0) : [0, 3600, 2500, 1800, 1200, 800, 500][game.race.pos] * clamp(game.race.t / 100, 0.6, 1.8) * ({ easy: 0.8, hard: 1.3 }[store.level] || 1)); setTimeout(() => { if (game.race && game.race.finish) $('#result').hidden = false; }, 1600); sound.beep(990, 0.6);
  }
}
export const bestKey = () => (game.event === 'trial' && game.mapK !== 'forest' ? `best_trial_${game.mapK}` : `best_${game.event}`), ghostKey = () => (game.mapK === 'forest' ? 'ghost' : `ghost_${game.mapK}`);
