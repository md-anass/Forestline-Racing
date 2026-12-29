// Main menu, garage panel and settings.
import { LEVELS } from './ai.js';
import { $, $$, G, ORDER, fx, game, save, store } from './state.js';
import { MAPS, MODES, QUALITY } from './config.js';
import { parkInside, parkOutside, startEvent, toMenu } from './race.js';
import { KITS, attachKit } from './kits.js';
import { bestText } from './hud.js';
import { CARS, CLASSES, COLORS } from './cars.js';
import { aids, setCar, setTime } from './main.js';
import { bench, derive } from './physics.js';
import { buildOf, keep, mine } from './build.js';
import { clamp } from './noise.js';
import { CITY, GN, HALF } from './world.js';
import { TIMES } from './sky.js';
import { pause } from './input.js';
import { U } from './shared.js';
import { TH, TRACKS, TrackWorld } from './tracks.js';
import { trackMap } from './trackview.js';

export function choose(m, k) { game.modeK = m; const L = MODES[m].maps; game.mapK = L.includes(k) ? k : L[0]; game.event = m === 'race' ? game.mapK : m; store.mode = game.modeK; store.map = game.mapK; save(); if (game.state === 'menu') paintMenu(); }
export function pickMap(k) { choose(MODES[game.modeK].maps.includes(k) ? game.modeK : k === 'arena' ? 'demo' : 'race', k); }
export const TITLES = { home: 'Frostline', modes: 'Modes', maps: 'Maps', cars: 'Garage', settings: 'Settings' };
export function view(v) {
  game.viewK = v; $$('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== v; }); $('#title').textContent = TITLES[v]; $('#back').hidden = v === 'home'; $('#menu').dataset.view = v; $('#go').hidden = v === 'home' || v === 'settings'; $('#go').textContent = game.flow && v !== 'cars' ? 'Next' : 'Start race'; if (!game.flow || v === 'cars') $('#go').textContent = game.modeK === 'race' ? 'Start race' : `Start ${MODES[game.modeK].name.toLowerCase()}`;
  if (v === 'cars') parkInside(); else if (game.world.garage || !G.spot || v === 'home') { if (game.world !== game.openWorld || !G.home) parkOutside(); G.home = true; } attachKit(game.car, game.modeK === 'demo' && v !== 'cars' ? game.kit : null); paintMenu(); const f = $(`[data-panel=${v}] [aria-pressed=true]`) || $(`[data-panel=${v}] button`); if (f) f.focus({ preventScroll: true });
}
export function paintMenu() {
  $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === game.modeK)); $$('[data-map]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.map === game.mapK); b.classList.toggle('off', !MODES[game.modeK].maps.includes(b.dataset.map)); });
  $('#modetext').textContent = MODES[game.modeK].text; $$('.best').forEach((e) => { e.textContent = bestText(); }); $('#maptext').textContent = MAPS[game.mapK].text; $('#kits').hidden = game.modeK !== 'demo'; $('#sum').textContent = `${MODES[game.modeK].name}, ${MAPS[game.mapK].name}, ${CARS[game.carI].name}`; if (game.viewK !== 'home' && game.viewK !== 'settings' && !(game.flow && game.viewK !== 'cars')) $('#go').textContent = game.modeK === 'race' ? 'Start race' : `Start ${MODES[game.modeK].name.toLowerCase()}`;
}
export function goBack() { if (game.viewK === 'home') return; const F = ['modes', 'maps', 'cars'], i = F.indexOf(game.viewK); if (game.flow && i > 0) view(F[i - 1]); else { game.flow = false; view('home'); } }
export function goNext() { const F = ['modes', 'maps', 'cars'], i = F.indexOf(game.viewK); if (game.flow && i < 2) view(F[i + 1]); else startEvent(game.event); }
export function menuKey(e) {
  if (e.code === 'Escape' || e.code === 'Backspace') { goBack(); return; } const L = [...$$(`[data-panel=${game.viewK}] button`), $('#go')].filter((b) => b.offsetParent), i = L.indexOf(document.activeElement); let d = { ArrowUp: -1, KeyW: -1, ArrowDown: 1, KeyS: 1 }[e.code] || 0; const s = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }[e.code] || 0;
  if (s && game.viewK === 'cars') { e.preventDefault(); stepCar(s); return; } if (game.viewK === 'maps' && s) d = s; if (!d || !L.length) return; e.preventDefault(); const b = L[(i + d + L.length) % L.length]; b.focus(); if (b.dataset.mode || b.dataset.map || b.dataset.car) b.click();
}
export function pickCar(i) { if (i === game.carI && game.car) return; game.carI = i; game.draft = null; setCar(); if (game.world.garage) parkInside(); showCar(); paintMenu(); }
export function stepCar(d) { pickCar(ORDER[(ORDER.indexOf(game.carI) + d + ORDER.length) % ORDER.length]); }
export function showKits() { $('#kits .row').innerHTML = Object.entries(KITS).map(([k, v]) => `<button data-kit="${k}" aria-pressed="${k === game.kit}">${v.name}</button>`).join(''); $('#kits p').textContent = KITS[game.kit].text; $$('[data-kit]').forEach((b) => { b.onclick = () => { game.kit = store.kit = b.dataset.kit; save(); attachKit(game.car, game.kit); showKits(); }; }); }
export function showCar() {
  const c = CARS[game.carI], T = Math.max(...CARS.map((c) => c.top)), B = CARS.map(bench), b = B[game.carI], best = (k) => Math.min(...B.map((x) => x[k])), d = derive(c); $('#cname').textContent = c.name; $('#ckind').textContent = c.kind; $('#cspec').textContent = `${c.engine}, ${d.drive}, ${c.gears.length} gears, ${c.mass} kg`; const S = [['Top speed', c.top / T, `${Math.round(c.top * 3.6)} km/h`], ['0-100 km/h', best('t100') / b.t100, `${b.t100.toFixed(1)} s`], ['Power', b.hp / Math.max(...B.map((x) => x.hp)), `${Math.round(b.hp)} hp`], ['100-0 km/h', best('stop') / b.stop, `${Math.round(b.stop)} m`], ['Road grip', (c.grip - 0.7) / 0.52, ''], ['Ice grip', c.ice / 1.4, '']]; $('#stats').innerHTML = S.map(([n, v, t]) => `<div><span>${n}</span><em><u style="transform:scaleX(${clamp(v)})"></u></em><small>${t}</small></div>`).join(''); $$('[data-col]').forEach((b) => b.setAttribute('aria-pressed', COLORS[+b.dataset.col] === mine().paint));
  $('#classes').innerHTML = CLASSES.map((k) => `<button data-cls="${k}" aria-pressed="${k === c.cls}">${k}</button>`).join(''); $$('[data-cls]').forEach((b) => { b.onclick = () => pickCar(ORDER.find((i) => CARS[i].cls === b.dataset.cls)); });
  $('#carlist').innerHTML = ORDER.filter((i) => CARS[i].cls === c.cls).map((i) => `<button data-car="${i}" aria-pressed="${i === game.carI}">${CARS[i].name}</button>`).join(''); $$('[data-car]').forEach((b) => { b.onclick = () => { const i = +b.dataset.car; pickCar(i); const n = $(`[data-car="${i}"]`); if (n) n.focus(); }; });
}
const trackCard = (k, w, h) => { const t = new TrackWorld(k), c = document.createElement('canvas'); c.width = w; c.height = h; const p = t.path.p; let z0 = 1e9, z1 = -1e9, x0 = 1e9, x1 = -1e9; for (let i = 0; i < t.n; i++) { x0 = Math.min(x0, p[i * 2]); x1 = Math.max(x1, p[i * 2]); z0 = Math.min(z0, p[i * 2 + 1]); z1 = Math.max(z1, p[i * 2 + 1]); } const S = Math.max(x1 - x0, ((z1 - z0) * w) / h) * 1.14, q = 256 / (TH * 2), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(trackMap(t, 512), ((x0 + x1) / 2 - S / 2 + TH) * q * 2, ((z0 + z1) / 2 - (S * h) / w / 2 + TH) * q * 2, S * q * 2, ((S * h) / w) * q * 2, 0, 0, w, h); return c; };
// map cards: terrain sampled from the real height field, with the route drawn on top
export function thumb(k) {
  const w = 256, h = 144, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), W = game.openWorld; if (k === 'arena') { g.fillStyle = '#28303a'; g.fillRect(0, 0, w, h); g.translate(w / 2, h / 2); g.scale(0.92, 0.92); for (let i = 0; i < 5; i++) { g.strokeStyle = i % 2 ? '#59636e' : '#a2442a'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 88 - i * 6, 0, 7); g.stroke(); } g.fillStyle = '#737c86'; g.beginPath(); g.arc(0, 0, 62, 0, 7); g.fill(); g.fillStyle = '#d8b48e'; for (const b of game.demo.w.boxes) g.fillRect(b.x0 * 0.9, b.z0 * 0.9, b.w, b.d); return c; }
  if (TRACKS[k]) return trackCard(k, w, h); const p = W.paths[k]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < p.n; i++) { x0 = Math.min(x0, p.p[i * 2]); x1 = Math.max(x1, p.p[i * 2]); z0 = Math.min(z0, p.p[i * 2 + 1]); z1 = Math.max(z1, p.p[i * 2 + 1]); } const s = Math.max((x1 - x0) / w, (z1 - z0) / h) * 1.22, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, X = (x) => (x - cx) / s + w / 2, Z = (z) => (z - cz) / s + h / 2, im = g.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = (i - w / 2) * s + cx, z = (j - h / 2) * s + cz; if (Math.abs(x) > HALF - 12 || Math.abs(z) > HALF - 12) { im.data.set([58, 68, 80, 255], (j * w + i) * 4); continue; } const y = W.raw(x, z), l = (W.raw(x - 10, z - 10) - W.raw(x + 10, z + 10)) * 3, f = W.dens[clamp(Math.round((z + HALF) / 4), 0, GN - 1) * GN + clamp(Math.round((x + HALF) / 4), 0, GN - 1)] / 255; im.data.set(y < 0 ? [70, 132, 156, 255] : [clamp(150 - l - f * 88, 24, 235), clamp(162 - l - f * 72, 34, 240), clamp(176 - l - f * 84, 40, 246), 255], (j * w + i) * 4); } g.putImageData(im, 0, 0);
  g.fillStyle = '#4c545e'; g.fillRect(X(CITY.x0), Z(CITY.z0), (CITY.x1 - CITY.x0) / s, (CITY.z1 - CITY.z0) / s); g.fillStyle = '#c4b5a3'; for (const b of W.boxes) if (b.solid) g.fillRect(X(b.x0), Z(b.z0), (b.x1 - b.x0) / s, (b.z1 - b.z0) / s);
  const line = (q, n, cl, c, lw) => { g.strokeStyle = c; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < n; i++) g.lineTo(X(q[i * 2]), Z(q[i * 2 + 1])); if (cl) g.closePath(); g.stroke(); }; for (const r of W.roads) line(r.a, r.n, r.closed, '#2b3038', 2); line(p.p, p.n, p.closed, '#101419', 6); line(p.p, p.n, p.closed, '#ff5a1f', 3.4); g.fillStyle = '#fff'; g.beginPath(); g.arc(X(p.p[0]), Z(p.p[1]), 4, 0, 7); g.fill(); return c;
}
export function buildUI() {
  game.modeK = MODES[store.mode] ? store.mode : 'race'; choose(game.modeK, MAPS[store.map] ? store.map : 'city'); showKits();
  $('#modes').innerHTML = Object.entries(MODES).map(([k, m]) => `<button data-mode="${k}">${m.name}</button>`).join(''); $$('[data-mode]').forEach((b) => { b.onclick = () => { choose(b.dataset.mode, game.mapK); attachKit(game.car, game.modeK === 'demo' ? game.kit : null); }; b.ondblclick = goNext; });
  $('#maps').innerHTML = Object.entries(MAPS).map(([k, m]) => `<button data-map="${k}"><span>${m.name}</span></button>`).join(''); $$('[data-map]').forEach((b) => { b.prepend(thumb(b.dataset.map)); b.onclick = () => pickMap(b.dataset.map); b.ondblclick = goNext; });
  $('#m-start').onclick = () => startEvent(game.event); $('#m-new').onclick = () => { game.flow = true; view('modes'); }; $$('[data-goto]').forEach((b) => { b.onclick = () => { game.flow = false; view(b.dataset.goto); }; }); $('#back').onclick = goBack; $('#go').onclick = goNext; $('#prev').onclick = () => stepCar(-1); $('#next').onclick = () => stepCar(1);
  $('#colors').innerHTML = COLORS.map((c, i) => `<button data-col="${i}" aria-label="Paint ${i + 1}" style="background:#${c.toString(16).padStart(6, '0')}"></button>`).join(''); $$('[data-col]').forEach((b) => { b.onclick = () => { const c = CARS[game.carI], q = buildOf(c); q.look.paint = COLORS[+b.dataset.col]; keep(c, q); setCar(); showCar(); }; });
  $$('.times').forEach((el) => { el.innerHTML = Object.entries(TIMES).map(([k, t]) => `<button data-time="${k}">${t.name}</button>`).join(''); }); $$('[data-time]').forEach((b) => { b.onclick = () => setTime(b.dataset.time); b.setAttribute('aria-pressed', b.dataset.time === game.time); });
  $('#slowno').onclick = () => { $('#slow').hidden = true; }; $('#slowyes').onclick = () => $('[data-q=low]').click();
  $('#quality').innerHTML = Object.entries(QUALITY).map(([k, v]) => `<button data-q="${k}" aria-pressed="${k === game.qk}">${v.name}</button>`).join(''); $$('[data-q]').forEach((b) => { b.onclick = () => { store.quality = b.dataset.q; save(); location.search = ''; if (!location.search) location.reload(); }; });
  $('#gearbox').innerHTML = [['auto', 'Automatic'], ['manual', 'Manual']].map(([k, n]) => `<button data-gb="${k}" aria-pressed="${k === (store.gearbox === 'manual' ? 'manual' : 'auto')}">${n}</button>`).join(''); $$('[data-gb]').forEach((b) => { b.onclick = () => { store.gearbox = b.dataset.gb; save(); aids(); $$('[data-gb]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
  $('#level').innerHTML = Object.entries(LEVELS).map(([k, v]) => `<button data-lv="${k}" aria-pressed="${k === (LEVELS[store.level] ? store.level : 'normal')}">${v.name}</button>`).join(''); $$('[data-lv]').forEach((b) => { b.onclick = () => { store.level = b.dataset.lv; save(); $$('[data-lv]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
  $('#aids').innerHTML = [['abs', 'ABS'], ['tc', 'Traction control']].map(([k, n]) => `<label><input type="checkbox" data-aid="${k}"${store[k] !== false ? ' checked' : ''}>${n}</label>`).join(''); $$('[data-aid]').forEach((i) => { i.onchange = () => { store[i.dataset.aid] = i.checked; save(); aids(); }; });
  const names = { reflections: 'Planar reflections', dynamic: 'Live car reflections', ripples: 'Water ripples', shadows: 'Soft shadows', sss: 'Subsurface scattering', normals: 'Normal maps', particles: 'Particles', ao: 'Ambient occlusion', vol: 'Volumetric light', blur: 'Motion blur', bloom: 'Bloom', glow: 'Lamp glow', grade: 'Colour grading', slowmo: 'Slow-motion jumps' };
  $('#fx').innerHTML = Object.entries(names).map(([k, n]) => `<label><input type="checkbox" data-fx="${k}" checked>${n}</label>`).join(''); $$('[data-fx]').forEach((i) => { i.onchange = () => setFx(i.dataset.fx, i.checked ? 1 : 0); });
  $('#resume').onclick = () => pause(false); $('#restart').onclick = () => startEvent(game.event); $('#quit').onclick = toMenu; $('#again').onclick = () => startEvent(game.event); $('#rmenu').onclick = toMenu; showCar();
}
export function setFx(k, v) { fx[k] = v; if (k in game.post.on) game.post.on[k] = v; if (k === 'reflections') { game.lakes.on = !!v; U.uRefl.value = v; game.lakes.dirty = true; } if (k === 'dynamic') G.dyn.on = !!v; if (k === 'glow') G.glow.on = !!v; if (k === 'ripples') G.rip.on = !!v; if (k === 'sss') U.uSSS.value = v; if (k === 'normals') U.uNrm.value = v; if (k === 'shadows') { game.sun.castShadow = !!v; } }
