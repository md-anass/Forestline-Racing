// Ghost, ice drift, police chase and the arena.
import * as THREE from 'three';
import { $, G, fmt, game, save, sound, store } from './state.js';
import { ghostKey, reward } from './race.js';
import { CARS, makeCar } from './cars.js';
import { clamp, lerp } from './noise.js';
import { crash, pose, poseV } from './drivers.js';
import { setTime } from './main.js';
import { flash, drift, driftKey } from './hud.js';
import { firing } from './input.js';
import { EVENTS } from './config.js';
import { Vehicle, derive } from './physics.js';
import { TrackWorld } from './tracks.js';
import { TrackView } from './trackview.js';
import { mine } from './build.js';
import { ViceWorld } from './vice/plan.js';
import { ViceView } from './vice/view.js';
import { endVice } from './vice/play.js';

export function endMode() { game.mode = null; endVice(); if (game.world.arena) leaveArena(); for (const c of game.cops) c.car.dispose(); game.cops = []; if (game.ghost && game.ghost.car) game.ghost.car.dispose(); game.ghost = null; sound.siren(0); $('#pos').style.fontSize = ''; }
export function startGhost() { game.ghost = { rec: [], play: store[ghostKey()] && store[ghostKey()].d, t: 0, n: 0 }; if (game.ghost.play) { game.ghost.car = makeCar(CARS.find((c) => c.id === store[ghostKey()].id) || CARS[store[ghostKey()].c] || CARS[0], 0x9fdcff); for (const m of Object.values(game.ghost.car.M)) { m.transparent = true; m.opacity = 0.32; m.depthWrite = false; } game.ghost.car.root.traverse((o) => { o.castShadow = false; }); game.scene.add(game.ghost.car.root); } }
export function ghostUpdate() {
  const p = game.player, r1 = (v, k) => Math.round(v * k) / k; if (!game.race.finish && game.race.t >= game.ghost.n * 0.2) { game.ghost.n++; game.ghost.rec.push(r1(p.x, 10), r1(p.y, 100), r1(p.z, 10), r1(p.yaw, 1000)); }
  const d = game.ghost.play; if (!d) return; const f = game.race.t / 0.2, i = Math.min(d.length / 4 - 2, Math.floor(f)), t = clamp(f - i), a = i * 4, b = a + 4; pose(game.ghost.car, lerp(d[a], d[b], t), lerp(d[a + 1], d[b + 1], t), lerp(d[a + 2], d[b + 2], t), d[a + 3] + Math.atan2(Math.sin(d[b + 3] - d[a + 3]), Math.cos(d[b + 3] - d[a + 3])) * t, 0, 0, 0, f * 9, 0);
}
export function swapWorld(w, floor) { // the open world is hidden, not unloaded
  if (game.world === w) return; if (game.world === game.openWorld) for (const o of G.open) { o.userData.show = o.visible; o.visible = false; } if (game.world.garage) game.garage.show(false); if (G.track) G.track.show(!!w.track);
  game.world = game.player.w = w; if (G.brk && !w.garage && !w.arena) G.brk.enter(w); if (w === game.openWorld) { for (const o of G.open) o.visible = o.userData.show; game.forest.last.set(1e9, 0); } if (w.garage) game.garage.show(true);
  game.lakes.arena = floor || null; setTime(game.time, !!G.lent); G.dyn.full = true; game.tracks.clear();
}
// Race locations are built when first needed and only the last one is kept
export function trackWorld(k) { if (!G.track || G.track.w.track !== k) { if (G.track) G.track.dispose(); G.track = k === 'vice' ? new ViceView(game.scene, new ViceWorld(), game.T, game.q) : new TrackView(game.scene, new TrackWorld(k), game.T, game.q); G.track.show(false); } if (k === 'vice') return G.track.w.view(); const v = G.track.w.view(G.track.w.h[0]); v.ref = () => (game.race && game.race.dist !== undefined ? v.height(game.race.dist) : v.y0); return v; }
export function enterArena() {
  swapWorld(game.demo.w, game.demo.view.floor); game.demo.start(game.player, game.car, game.kit); $('#demo').hidden = false; $('#racebox').hidden = false; G.dyn.full = true; G.snapCam = true; game.camYaw = game.player.yaw;
}
export function leaveArena() {
  const m = game.demo.me; if (m) m.car.M.paint.color.setHex(m.paint); game.demo.stop(); swapWorld(game.openWorld); game.player.setSpec(mine()); if (game.car.gun) game.car.gun.visible = game.car.pod.visible = false; $('#demo').hidden = true;
}
export function demoDone(place, kills, rank) { const old = store.best_kills || 0; if (kills > old) { store.best_kills = kills; save(); } result(place === 1 ? 'Last word: you won' : `Finished ${place} of ${rank.length}`, `${kills} wrecked`, kills > old ? 'New personal best' : `Best ${old}. ${rank[0].name} led with ${rank[0].kills}.`, kills * 450 + [0, 1800, 1000, 500][place] || kills * 450); }
export function startMode(k, e) {
  const o = {}; game.mode = { k, left: e.mode, score: 0, chain: 0, mult: 1, heat: 0, next: 4, trail: [], tn: 0 }; $('#racebox').hidden = false; $('#pos').style.fontSize = '52px'; game.state = 'drive';
  if (k === 'demo') enterArena(); else if (k === 'drift') { if (game.mapK === 'ice') game.player.reset(-420, 300, 1.2); else { game.world.paths[game.mapK].at(game.mapK === 'forest' ? 60 : 40, o); game.player.reset(o.x, o.z, o.yaw); } drift.clear(); game.player.vx = Math.sin(game.player.yaw) * 13; game.player.vz = Math.cos(game.player.yaw) * 13; flash('Drift!', 1.5); } else { game.world.paths.city.at(40, o); game.player.reset(o.x, o.z, o.yaw); flash('Run!', 1.5); }
}
export function result(title, big, sub, pay = 0) { reward(pay); game.state = 'done'; $('#rtitle').textContent = title; $('#rtime').textContent = big; $('#rbest').textContent = sub; $('#result').hidden = false; }
export function modeUpdate(dt) {
  const p = game.player, m = game.mode; if (m.k === 'demo') { game.demo.update(dt, firing(), game.clock); $('#rt').textContent = fmt(Math.max(0, game.demo.left)); $('#pos').textContent = game.demo.me ? game.demo.me.kills : 0; $('#lap').textContent = 'wrecked'; return; } m.left -= dt; $('#rt').textContent = fmt(Math.max(0, m.left));
  if (m.k === 'drift') {
    if (G.slid) m.score += G.slid; $('#pos').textContent = m.score; $('#lap').textContent = drift.chain ? `Slide ${drift.points} x${drift.mult}` : 'Slide to score';
    if (m.left <= 0) { m.score += Math.round(drift.chain * drift.mult); drift.clear(); const k = driftKey(), old = store[k] || 0; if (m.score > old) { store[k] = m.score; save(); } result('Time up', String(m.score), m.score > old ? 'New high score' : `Best ${old}`, Math.min(4500, m.score * 0.12)); }
    return;
  }
  if ((m.tn += dt) > 0.12) { m.tn = 0; m.trail.push(p.x, p.z); if (m.trail.length > 700) { m.trail.splice(0, 2); for (const c of game.cops) c.ti = Math.max(0, c.ti - 2); } }
  if ((m.next -= dt) < 0 && game.cops.length < 4) { m.next = 24; spawnCop(); flash(game.cops.length > 1 ? 'More units' : 'Police!', 1.4); }
  let near = 1e9; for (const c of game.cops) { copDrive(c, dt); near = Math.min(near, Math.hypot(c.v.x - p.x, c.v.z - p.z)); }
  m.heat = clamp(m.heat + (near < 7.5 && p.speed < 4 ? dt / 3 : -dt / 2)); $('#pos').textContent = `${game.cops.length} unit${game.cops.length === 1 ? '' : 's'}`; $('#lap').textContent = m.heat > 0.02 ? `Busted ${Math.round(m.heat * 100)}%` : near < 1e8 ? `Nearest ${Math.round(near)} m` : 'Get moving'; sound.siren(game.cops.length ? clamp(1 - near / 130) : 0);
  if (m.heat >= 1) { const t = EVENTS.chase.mode - m.left; sound.siren(0); result('Busted', fmt(t), 'You were boxed in. Keep moving.', t * 9); } else if (m.left <= 0) { sound.siren(0); result('You got away', `${game.cops.length} units`, `Damage ${Math.round(game.car.damage * 100)}%`, 2200 + game.cops.length * 300); }
}
export function spawnCop() {
  const t = game.mode.trail, i = Math.max(0, t.length - 90 - game.cops.length * 8) & ~1, spec = CARS[4 - (game.cops.length % 2)], c = { v: new Vehicle({ ...spec, power: 0.3 / (derive(spec).hp / spec.mass), grip: spec.grip * 1.08, ice: 1.3, awd: 0.45, drift: 0.8 }, game.world), car: makeCar(spec, 0xf2f4f6), ti: i, stuck: 0, ctl: {} };
  const bar = new THREE.Group(); c.red = new THREE.MeshBasicMaterial(); c.blue = new THREE.MeshBasicMaterial(); for (const [s, m] of [[-1, c.red], [1, c.blue]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.24), m); b.position.set(s * 0.28, spec.H + 0.07, (spec.cabin[1] + spec.cabin[2]) / 2); bar.add(b); } c.car.body.add(bar); const door = new THREE.MeshBasicMaterial(); door.dispose(); game.scene.add(c.car.root); game.cops.push(c); placeCop(c, i);
}
export function placeCop(c, i) { const t = game.mode.trail, x = t[i], z = t[i + 1], j = Math.min(t.length - 2, i + 6); c.v.reset(x, z, j > i ? Math.atan2(t[j] - x, t[j + 1] - z) : game.player.yaw); c.ti = i; c.stuck = 0; }
const STUNNED = { throttle: 0, brake: 0.3, steer: 0, hand: false };
export function copDrive(c, dt) {
  const v = c.v, p = game.player, t = game.mode.trail, d = Math.hypot(p.x - v.x, p.z - v.z); let tx, tz;
  if (d < 26) { tx = p.x + p.vx * 0.35; tz = p.z + p.vz * 0.35; c.ti = Math.max(0, t.length - 2); } // close enough to go for the car
  else { while (c.ti < t.length - 2 && Math.hypot(t[c.ti] - v.x, t[c.ti + 1] - v.z) < 7 + v.speed * 0.4) c.ti += 2; tx = t[c.ti] ?? p.x; tz = t[c.ti + 1] ?? p.z; } // otherwise follow the route the player took
  let a = Math.atan2(tx - v.x, tz - v.z) - v.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); const want = d < 26 ? p.speed + 7 : clamp(34 - Math.abs(a) * 30, 9, 44);
  c.stuck = v.speed < 1.5 && d > 9 ? c.stuck + dt : 0; const rev = c.stuck > 0.8 && c.stuck < 2.2, k = c.ctl; k.throttle = !rev && v.speed < want ? 1 : 0; k.brake = rev || v.speed > want + 4 ? 1 : 0; k.steer = clamp(a * 2.6, -1, 1) * (rev ? -1 : 1); k.hand = false;
  if (c.stuck > 3.2 || d > 260) placeCop(c, Math.max(0, t.length - 80) & ~1);
  c.acc = Math.min((c.acc || 0) + dt, 0.1); while (c.acc >= 1 / 120) { c.acc -= 1 / 120; if (v.daze > 0) { v.daze -= 1 / 120; v.step(1 / 120, STUNNED); } else v.step(1 / 120, k); }
  crash(c.car, v.yaw, v.hits); v.hits.length = 0; v.bump = v.landed = 0;
  poseV(c.car, v); const f = Math.sin(game.clock * 14) > 0; c.red.color.setRGB(...(f ? [9, 0.3, 0.2] : [0.25, 0.02, 0.02])); c.blue.color.setRGB(...(f ? [0.02, 0.03, 0.25] : [0.3, 0.8, 11])); c.car.M.head.emissiveIntensity = G.lamp ? 9 : 3;
}
