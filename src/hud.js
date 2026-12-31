// Speed, position, messages and the minimap.
import { CITY, GN, HALF, SIZE } from './world.js';
import { $, G, ctl, fmt, game, store } from './state.js';
import { clamp } from './noise.js';
import { POOLS } from './water.js';
import { bestKey } from './race.js';
import { TH } from './tracks.js';
import { DriftMeter } from './drift.js';
import { NAMES } from './damage.js';

export function drawMap() {
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), im = g.createImageData(n, n), k = SIZE / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i * k - HALF, z = j * k - HALF, h = game.world.raw(x, z), l = (game.world.raw(x - 14, z - 14) - game.world.raw(x + 14, z + 14)) * 2.2, o = (j * n + i) * 4, d = game.world.dens[Math.round(j * k / 4) * GN + Math.round(i * k / 4)] / 255;
    const b = h < 0 ? [74, 138, 160] : [clamp(128 - l - d * 42, 40, 225), clamp(140 - l - d * 30, 50, 232), clamp(152 - l - d * 40, 60, 240)]; im.data.set([...b, 255], o); }
  g.putImageData(im, 0, 0); g.fillStyle = '#123f52'; for (const [x, z, r] of POOLS) { g.beginPath(); g.arc((x + HALF) / k, (z + HALF) / k, (r * 0.86) / k, 0, 7); g.fill(); } g.strokeStyle = '#1a1e24'; g.lineWidth = 2.4; for (const r of game.world.roads) { g.beginPath(); for (let i = 0; i <= r.n; i++) { const o = (i % r.n) * 2; if (i === r.n && !r.closed) break; g.lineTo((r.a[o] + HALF) / k, (r.a[o + 1] + HALF) / k); } g.stroke(); } const X = (v) => (v + HALF) / k; g.fillStyle = '#59626d'; g.fillRect(X(CITY.x0), X(CITY.z0), (CITY.x1 - CITY.x0) / k, (CITY.z1 - CITY.z0) / k); g.fillStyle = '#c9b8a4'; for (const b of game.world.boxes) if (b.solid) g.fillRect(X(b.x0), X(b.z0), (b.x1 - b.x0) / k, (b.z1 - b.z0) / k); return c;
}
export function flash(t, d = 1.2) { $('#msg').textContent = t; $('#msg').classList.add('on'); game.flashT = d; }
let limit = 0;
export const drift = new DriftMeter(), driftKey = () => (game.mapK === 'ice' ? 'best_score' : 'best_score_' + game.mapK); let won = 0, wonT = -9;
// Every frame, before the crash effects take the hits away. Returns the points of a combo that has just ended.
export function driftStep(dt) { const p = game.player; if (game.world.arena || game.state !== 'drive') { drift.clear(); return 0; } const had = drift.chain, got = drift.step(dt, p); if (had > 350 && !drift.chain && !got) flash('Combo lost', 0.9); if (got > 60) { won = got; wonT = game.clock; } return got; }
function driftHud() {
  const m = drift, live = m.on && m.time > 0.35, late = game.clock - wonT < 1.6 && game.clock >= wonT, show = live || m.points > 40 || late, b = $('#slide'); if (b.hidden === show) b.hidden = !show; if (!show) return;
  const deg = Math.round(Math.abs(m.angle) * 57.3), turn = m.angle < 0 ? 1 : -1; /* the way the nose points out of the line of travel: 1 left */ $('#sang').textContent = `${m.on ? deg : 0}°`; $('#sneed').style.transform = `translateX(${(m.on ? -turn * m.share : 0) * 90}px)`; $('#sl').classList.toggle('on', m.on && turn > 0); $('#sr').classList.toggle('on', m.on && turn < 0);
  if (m.chain) { $('#spts').textContent = `${m.points}${m.mult > 1 ? ` x${m.mult}` : ''}`; $('#sinfo').textContent = `${Math.round(m.speed * 3.6)} km/h, ${m.time.toFixed(1)} s${m.rounds ? `, ${m.rounds} round${m.rounds > 1 ? 's' : ''}` : ''}`; } else if (late) { $('#spts').textContent = `+${won}`; $('#sinfo').textContent = 'Combo'; }
}
export function hud(dt) {
  if (game.flashT > 0 && (game.flashT -= dt) <= 0) $('#msg').classList.remove('on'); game.hudT += dt; if (game.hudT < 0.05) return; game.hudT = 0; const p = game.player;
  if (p.manual && p.erpm > p.d.red * 0.99 && p.g < p.d.ratio.length && game.state === 'drive' && ctl.throttle > 0.5) { if ((limit += 0.05) > 0.6) { flash('Shift up: X', 0.6); limit = 0; } } else limit = 0; // sitting on the rev limiter
  $('#kmh').textContent = Math.round(p.speed * 3.6); $('#gear').textContent = p.gear || 'R'; $('#rev').style.transform = `scaleX(${p.rpm})`; $('#dmg').textContent = game.car.level ? `${NAMES[game.car.level]} ${Math.max(1, Math.round(game.car.damage * 100))}%` : ''; driftHud(); $('#rev').classList.toggle('hot', p.rpm > 0.88); $('#surf').textContent = p.air ? 'Airborne' : ['Asphalt', 'Snow', 'Ice', 'Water', game.world.T ? game.world.T.loose : 'Dirt'][p.surf];
  if (game.race) { $('#pos').textContent = game.race.pos || 6; $('#lap').textContent = game.race.laps > 1 ? `Lap ${game.race.lap} of ${game.race.laps}` : `${Math.round(clamp((game.race.dist - game.race.start) / (game.race.end - game.race.start)) * 100)}% complete`; $('#rt').textContent = fmt(game.race.t); } else $('#warn').hidden = true;
  if (game.vice) { game.vice.ui.map(game.vice); return; }
  if (game.world.arena) { const c = $('#map'), g = c.getContext('2d'); game.demo.map(g, c.width); arrow(g, c.width); return; }
  const c = $('#map'), g = c.getContext('2d'), n = c.width, tk = game.world.track, span = tk ? TH * 2 : SIZE, HALF = span / 2, z = 0.62, k = 256 / span; g.save(); g.clearRect(0, 0, n, n); g.beginPath(); g.arc(n / 2, n / 2, n / 2 - 1, 0, 7); g.clip(); g.translate(n / 2, n * 0.62); g.rotate(p.yaw + Math.PI); g.scale(z / k * 0.25, z / k * 0.25); g.translate(-(p.x + HALF) * k, -(p.z + HALF) * k); g.drawImage(tk ? game.world.map : G.map, 0, 0);
  if (game.race) { g.strokeStyle = '#ff5a1f'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < game.race.p.n; i += 3) g.lineTo((game.race.p.p[i * 2] + HALF) * k, (game.race.p.p[i * 2 + 1] + HALF) * k); if (game.race.p.closed) g.closePath(); g.stroke(); }
  for (const r of game.rivals) { g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 0.8; g.beginPath(); g.arc((r.x + HALF) * k, (r.z + HALF) * k, 2.3, 0, 7); g.fill(); g.stroke(); } g.restore();
  arrow(g, n);
}
export function arrow(g, n) {
  g.fillStyle = '#ff5a1f'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(n / 2, n * 0.62 - 10); g.lineTo(n / 2 + 7, n * 0.62 + 8); g.lineTo(n / 2 - 7, n * 0.62 + 8); g.closePath(); g.fill(); g.stroke();
}
export function bestText() { const v = game.event === 'demo' ? store.best_kills && `${store.best_kills} wrecked` : game.event === 'drift' ? store[driftKey()] && `${store[driftKey()]} points` : store[bestKey()] && fmt(store[bestKey()]); return v && game.event !== 'free' && game.event !== 'chase' ? `Best ${v}` : ''; }
