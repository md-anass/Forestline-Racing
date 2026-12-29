// The workshop inside the garage: tabs for parts, adjustments, looks, the dyno and saved builds.
// Every figure on the sheet comes from driving the built car in the physics (bench, trial) or from its own torque curve; nothing is typed in here.
import { $, $$, ORDER, game, save, sound, store } from './state.js';
import { CARS, CLASSES } from './cars.js';
import { SPECS, UNITS } from './specs.js';
import { BEAM, BODY, FINISH, LAMPS, LIVERY, PAINTS, PARTS, RIMC, RIMS, TINT, engineName, fits, lampFits, limits, optionsOf, setting, tidy, valueOf, why } from './parts.js';
import { buildOf, buyCar, copy, credits, dropBuild, fresh, keep, money, owned, pay, price, saveBuild, savedOf, specOf } from './build.js';
import { derive, torqueAt, trial } from './physics.js';
import { clamp } from './noise.js';
import { setCar } from './main.js';
import { pickCar } from './menu.js';

const TABS = { cars: 'Cars', engine: 'Engine', drive: 'Drivetrain', handling: 'Handling', body: 'Body', paint: 'Paint', dyno: 'Dyno', builds: 'Builds' };
const S = { tab: 'cars', pend: null, before: null, ref: 'factory', note: {}, run: 0 }, car = () => CARS[game.carI], cur = () => game.draft || buildOf(car());
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), hex = (c) => '#' + c.toString(16).padStart(6, '0');
export const shopTab = () => S.tab;

// ---- the figures. k reads the measured record, up = more is better, dn = less is better
const kmh = (v) => `${Math.round(v)} km/h`, ROWS = [
  ['Power', (r) => r.hp, (v) => `${Math.round(v)} hp`, 1], ['Torque', (r, s, d) => d.peak, (v) => `${Math.round(v)} Nm`, 1], ['Rev limit', (r, s, d) => d.red, (v) => `${Math.round(v)} rpm`, 1], ['Boost', (r, s) => s.pb || 0, (v) => (v ? `${v.toFixed(2)} bar` : 'none'), 0],
  ['Weight', (r, s) => s.mass, (v) => `${Math.round(v)} kg`, -1], ['Power to weight', (r, s) => (r.hp / s.mass) * 1000, (v) => `${Math.round(v)} hp/t`, 1],
  ['0-100 km/h', (r) => r.t100, (v) => `${v.toFixed(2)} s`, -1], ['0-200 km/h', (r) => r.t200 || 99, (v) => (v > 90 ? 'not reached' : `${v.toFixed(1)} s`), -1], ['Top speed', (r) => r.top, kmh, 1],
  ['100-0 km/h', (r) => r.stop, (v) => `${v.toFixed(1)} m`, -1], ['4th stop from 200', (r) => r.hot, (v) => `${Math.round(v)} m`, -1], ['Bend at 60 km/h', (r) => r.g60, (v) => `${v.toFixed(2)} g`, 1], ['Bend at 100 km/h', (r) => r.g, (v) => `${v.toFixed(2)} g`, 1], ['Answers the wheel', (r) => r.turn, (v) => `${v.toFixed(2)} s`, -1],
  ['Driven wheels', (r, s, d) => (d.drive === 'AWD' ? `AWD ${Math.round(s.awd * 100)}:${Math.round(100 - s.awd * 100)}` : d.drive)], ['Gears', (r, s) => String(s.gears.length)]];
// what the car is compared with: the fitted build while a part is being tried, otherwise the driver's choice
function reference() {
  const c = car(); if (game.draft) return [specOf(c, buildOf(c)), 'Now']; if (S.ref === 'before' && S.before && S.before.id === c.id) return [specOf(c, S.before.b), 'Before'];
  if (+S.ref >= 0 && S.ref !== '' && CARS[+S.ref]) return [specOf(CARS[+S.ref]), CARS[+S.ref].name]; return [specOf(c, fresh()), 'Factory'];
}
let timer = 0;
export function sheet(now = false) { // measuring takes a moment, so it waits until the picture is up
  if ($('#sheet').hidden) return; clearTimeout(timer); const a = mineSpec(), [b, name] = reference(), ready = derive(a).trial && derive(b).trial; chart(a, b); if (!ready && !now) { $('#figs').classList.add('busy'); timer = setTimeout(() => sheet(true), 140); return; }
  const ra = trial(a), rb = trial(b), da = derive(a), db = derive(b), same = a === b; $('#figs').classList.remove('busy');
  $('#figs').innerHTML = `<tr><th></th><th>${same ? '' : esc(name)}</th><th>${game.draft ? 'With this' : 'This build'}</th></tr>` + ROWS.map(([n, f, t, dir]) => { const x = f(ra, a, da), y = f(rb, b, db); if (!t) return `<tr><td>${n}</td><td>${same ? '' : y}</td><td>${x}</td></tr>`; const tx = t(x), ty = t(y), k = tx === ty || !dir ? '' : (x > y) === dir > 0 ? 'up' : 'dn'; return `<tr><td>${n}</td><td>${same ? '' : ty}</td><td class="${k}">${tx}</td></tr>`; }).join('');
  const bars = $('#bars'); if (bars) bars.innerHTML = [['Speed', ra.top / 400], ['Pull', 2.4 / ra.t100], ['Brakes', 29 / ra.stop], ['Bends', (ra.g - 0.7) / 0.65], ['Ice', a.ice / 1.4]].map(([n, v]) => `<div><span>${n}</span><em><u style="transform:scaleX(${clamp(v).toFixed(3)})"></u></em></div>`).join('');
}
const mineSpec = () => specOf(car(), cur());
// torque and power over the rev range, straight from the curve the physics drives with; dashed is the reference
function chart(a, b, part = 1) {
  const c = $('#curve'), big = S.tab === 'dyno', w = 320, h = big ? 230 : 130, q = Math.min(2, devicePixelRatio || 1); if (c.width !== w * q || c.height !== h * q) { c.width = w * q; c.height = h * q; c.style.height = h + 'px'; } const g = c.getContext('2d'); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h);
  const da = derive(a), db = derive(b), red = Math.ceil(Math.max(da.red, db.red) / 1000) * 1000, mx = Math.ceil(Math.max(da.hp, db.hp, da.peak, db.peak) / 100) * 100 * 1.04, x = (r) => 30 + (r / red) * (w - 36), y = (v) => h - 16 - (v / mx) * (h - 24); g.font = '10px Bahnschrift,sans-serif'; g.lineWidth = 1; g.fillStyle = '#a9b8c4'; g.strokeStyle = 'rgba(200,222,238,.16)';
  const st = mx > 1200 ? 400 : mx > 600 ? 200 : 100; for (let v = 0; v < mx; v += st) { g.beginPath(); g.moveTo(30, y(v)); g.lineTo(w - 6, y(v)); g.stroke(); g.textAlign = 'right'; g.fillText(v, 26, y(v) + 3); } g.textAlign = 'center'; for (let r = 2000; r <= red; r += 2000) { g.textAlign = x(r) > w - 20 ? 'right' : 'center'; g.fillText(r, Math.min(x(r), w - 2), h - 4); }
  const line = (s, d, col, pw, dash) => { g.strokeStyle = col; g.lineWidth = dash ? 1.2 : 2.2; g.setLineDash(dash ? [4, 4] : []); g.beginPath(); for (let r = 1000; r <= d.red * (dash ? 1 : part); r += 50) { const t = torqueAt(s.torque, r); g.lineTo(x(r), y(pw ? ((t * r) / 9549.3) * 1.341 : t)); } g.stroke(); g.setLineDash([]); };
  if (a !== b) { line(b, db, 'rgba(255,140,95,.75)', 1, true); line(b, db, 'rgba(233,240,245,.6)', 0, true); } line(a, da, '#ff5a1f', 1); line(a, da, '#e9f0f5', 0);
}

// ---- changing the car
function look() { setCar(); paintShop(); }
export function dropDraft() { if (!game.draft) return; game.draft = null; S.pend = null; setCar(); }
function put(b, off, note) { const c = car(), was = buildOf(c); keep(c, b); game.draft = null; S.pend = null; S.before = { id: c.id, b: was }; S.off = off; if (note) S.said = note; }
// Choose option i of part k. What is free or already paid for goes straight on; anything else is shown on the car first, with its price.
export function choose(kind, k, i) {
  const c = car(), b = copy(buildOf(c)), at = kind === 'part' ? (k === 'swap' ? 'engine' : k) : k, box = kind === 'part' ? b.parts : b.look; if (i || i === 0) box[at] = i; if (!i && kind === 'part') delete box[at];
  if (kind === 'part') { const w = why(k, i, c, b); if (w) { S.note[k] = w; paintShop(); return; } if (k === 'swap') { delete b.parts.air; for (const t of ['boost', 'rev', 'final']) delete b.tune[t]; } if (k === 'air') delete b.tune.boost; }
  if (kind === 'look' && !i && !['paint', 'ink', 'num'].includes(k)) delete box[at]; const off = tidy(c, b), p = price(c, kind, k, i, b), name = kind === 'part' ? (k === 'swap' ? engineName(i || c.id) : optionsOf(k, c, b.parts)[i || 0].n) : lookName(k, i); S.note[k] = '';
  if (JSON.stringify(b) === JSON.stringify(buildOf(c))) { game.draft = null; S.pend = null; } else if (!p && owned(c)) put(b, off, ''); else { game.draft = b; S.pend = { kind, k, i, p, name, off }; } look();
}
const lookName = (k, i) => (BODY[k] ? BODY[k].o[i || 0].n : k === 'rim' ? RIMS[i] || 'Factory wheels' : k === 'finish' ? FINISH[i || 0][0] : k === 'livery' ? LIVERY[i || 0][0] : k === 'lamp' ? LAMPS[i || 0][0] : k === 'tint' ? TINT[i || 0][0] : 'Paint');
export function accept() { const p = S.pend, c = car(), b = game.draft; if (!p || !b || !owned(c) || !pay(c, p.kind, p.k, p.i, b)) return false; put(b, p.off, `${p.name} fitted`); look(); return true; }
export function cancel() { dropDraft(); paintShop(); }
let soon = 0;
function tune(k, v) { const c = car(), b = copy(cur()), L = limits(c, b)[k]; if (Math.abs(v - L.std) < L.step * 0.49) delete b.tune[k]; else b.tune[k] = v; if (game.draft) game.draft = b; else { if (!S.sliding) { S.before = { id: c.id, b: buildOf(c) }; S.sliding = 1; } if (owned(c)) keep(c, b); else game.draft = b; } clearTimeout(soon); soon = setTimeout(() => { setCar(); sheet(); if (S.tab === 'drive') gearTable(); }, 90); }

// ---- the panels
const cost = (p, have) => (p ? `<small>${money(p)}</small>` : have && !store.sandbox ? '<small>owned</small>' : '');
function options(kind, k, L, now, block) { // one row of buttons
  const c = car(), b = cur(); return `<div class="row">${L.map(([i, n]) => { const w = block ? block(i) : '', p = price(c, kind, k, i, b), on = i === now; return `<button data-key="${k}.${i}" data-kind="${kind}" data-k="${k}" data-i="${i}" aria-pressed="${on}"${w ? ' class="no" aria-disabled="true"' : ''}>${esc(n)}${on || w ? '' : cost(p, i && kind === 'part')}</button>`; }).join('')}</div>`;
}
function slider(k, l, b) { const v = setting({ [k]: l }, b, k), d = l.step < 0.1 ? 2 : l.step < 1 ? 1 : 0; return `<label class="sl${l.on ? '' : ' off'}"><span>${l.name}</span><input type="range" data-key="t.${k}" data-t="${k}" min="${l.min}" max="${l.max}" step="${l.step}" value="${v}"${l.on ? '' : ' disabled'}><b data-v="${k}" data-d="${d}">${v.toFixed(d)} ${l.unit}</b>${l.on ? (l.held ? `<i>${l.held}</i>` : '') : `<i>Needs: ${l.need.toLowerCase()}</i>`}</label>`; }
function parts(tab) {
  const c = car(), b = cur(), p = b.parts, L = limits(c, b); let h = '';
  for (const k in PARTS) { const P = PARTS[k]; if (P.tab !== tab) continue;
    if (P.swap) { const E = Object.keys(UNITS).filter((id) => !fits(c, id)), now = p.engine || c.id; h += `<div class="part"><h3>Engine</h3>${E.length > 1 ? `<select data-key="swap" data-swap>${E.map((id) => { const own = id === c.id, q = own ? 0 : price(c, 'part', 'swap', id, b); return `<option value="${id}"${id === now ? ' selected' : ''}>${esc(engineName(id))}, ${Math.round(derive({ ...SPECS[id], R: 0.35, wb: 2.7, W: 1.9 }).hp)} hp, ${UNITS[id].kg} kg${own ? ' (factory)' : q ? `, ${money(q)}` : ', owned'}</option>`; }).join('')}</select>` : `<p>${esc(engineName(c.id))}</p>`}<p>${E.length > 1 ? `${E.length - 1} other engines fit this car. A swap changes weight, balance and the final drive.` : fits(c, 'kestrel') || 'No other engine fits here.'}</p></div>`; continue; }
    const O = optionsOf(k, c, p), now = p[k] || 0, block = (i) => (i ? why(k, i, c, b) : ''), all = O.slice(1).every((_, i) => block(i + 1)); h += `<div class="part"><h3>${P.name}</h3>${options('part', k, O.map((o, i) => [i, o.n]), now, block)}<p data-n="${k}">${S.note[k] || (all ? block(1) : (k === 'air' && now && L.boost && L.boost.held ? `${L.boost.held}, so it runs ${setting(L, b, 'boost').toFixed(2)} bar for now.` : O[now].t) || '')}</p></div>`; }
  const keys = Object.keys(L).filter((k) => L[k].tab === tab), on = keys.filter((k) => L[k].on), off = keys.filter((k) => !L[k].on), by = {}; for (const k of off) (by[L[k].need] = by[L[k].need] || []).push(L[k].name.toLowerCase());
  h += `<div class="part"><h3>Adjust</h3>${on.map((k) => slider(k, L[k], b)).join('')}${Object.entries(by).map(([n, l]) => `<p>${esc(n)} unlocks ${l.length > 4 ? `${l.slice(0, 2).join(', ')} and ${l.length - 2} more` : l.join(', ')}.</p>`).join('')}${on.length ? '<div class="row"><button data-act="std" data-key="std">Standard settings</button></div>' : ''}</div>`;
  if (tab === 'drive') h += '<table id="gears"></table>'; return h;
}
function gearTable() { const t = $('#gears'); if (!t) return; const s = mineSpec(), d = derive(s); t.innerHTML = `<tr><th>Gear</th><th>Ratio</th><th>Overall</th><th>At the rev limit</th></tr>` + s.gears.map((g, i) => `<tr><td>${i + 1}</td><td>${g.toFixed(2)}</td><td>${d.ratio[i].toFixed(2)}</td><td>${kmh((d.red / 9.5493 / d.ratio[i]) * s.R * 3.6)}</td></tr>`).join(''); }
const swatch = (k, L, now) => `<div class="sw">${L.map(([v, c, n]) => `<button data-key="${k}.${v}" data-kind="look" data-k="${k}" data-i="${v}" aria-pressed="${v === now}" aria-label="${n}" title="${n}" style="background:${c}"></button>`).join('')}</div>`;
function body() {
  const c = car(), l = cur().look; let h = ''; for (const k in BODY) h += `<div class="part"><h3>${BODY[k].name}</h3>${options('look', k, BODY[k].o.map((o, i) => [i, o.n]), l[k] || 0)}</div>`;
  h += `<div class="part"><h3>Wheels</h3>${options('look', 'rim', [['', 'Factory'], ...Object.entries(RIMS)], l.rim || '')}${swatch('rimc', RIMC.map((r, i) => [i, r[1] === null ? 'linear-gradient(135deg,#2f3236 50%,#a9aeb4 50%)' : hex(r[1]), r[0] + ' wheels']), l.rimc || 0)}</div>`;
  h += `<div class="part"><h3>Headlights</h3>${lampFits(c) ? options('look', 'lamp', LAMPS.map((r, i) => [i, r[0]]), l.lamp || 0) : '<p>The round lamps are part of this body.</p>'}${options('look', 'beam', BEAM.map((r, i) => [i, r[0]]), l.beam || 0)}</div>`; return h;
}
function paint() {
  const c = car(), l = cur().look, P = [...new Set([c.color, ...PAINTS])]; return `<div class="part"><h3>Paint</h3>${swatch('paint', P.map((v) => [v, hex(v), 'Paint ' + hex(v)]), l.paint ?? c.color)}<label class="pick">Any colour <input type="color" data-key="any" data-any="paint" value="${hex(l.paint ?? c.color)}"></label></div>
  <div class="part"><h3>Finish</h3>${options('look', 'finish', FINISH.map((f, i) => [i, f[0]]), l.finish || 0)}</div><div class="part"><h3>Livery</h3>${options('look', 'livery', LIVERY.map((f, i) => [i, f[0]]), l.livery || 0)}${l.livery ? `<label class="pick">Livery colour <input type="color" data-key="ink" data-any="ink" value="${hex(l.ink ?? 0xe9edf0)}"></label>` : ''}${l.livery === 3 ? `<label class="pick">Number <input type="number" data-key="num" data-num min="0" max="99" value="${l.num ?? 27}"></label>` : ''}</div>
  <div class="part"><h3>Windows</h3>${options('look', 'tint', TINT.map((f, i) => [i, f[0]]), l.tint || 0)}</div>`;
}
function dyno() { const s = mineSpec(), u = s.unit; return `<div class="part"><p>${esc(s.engine)}, ${u.cyl} cylinders${s.blown ? ', supercharged' : s.puff ? ', turbocharged' : ''}. The curve is the one the car is driven with.</p><div class="row"><button class="main" data-act="run" data-key="run">Run on the dyno</button></div><p id="readout"></p></div><table id="gears"></table>`; }
function builds() {
  const c = car(), L = savedOf(c); return `<div class="part"><h3>Saved builds of the ${esc(c.name)}</h3>${L.length ? L.map((s, i) => `<div class="bd"><span>${esc(s.name)}</span><button data-load="${i}" data-key="l${i}">Load</button><button data-drop="${i}" data-key="d${i}">Delete</button></div>`).join('') : '<p>None yet. Save this build to come back to it later.</p>'}<div class="bd"><input id="bname" data-key="bname" maxlength="24" value="Build ${L.length + 1}" aria-label="Name of the build"><button class="main" data-act="save" data-key="save">Save build</button></div></div>
  <div class="part"><h3>This build</h3><p>Parts worth ${money(valueOf(c, buildOf(c)))}. Parts you take off stay yours and go back on for nothing.</p><div class="row"><button data-act="factory" data-key="factory">Restore factory car</button></div></div>
  <div class="part"><h3>Workshop</h3><div class="row"><button data-act="career" data-key="career" aria-pressed="${!store.sandbox}">Career</button><button data-act="open" data-key="open" aria-pressed="${!!store.sandbox}">Open workshop</button></div><p>${store.sandbox ? 'Everything is free here. Your career keeps its own cars, parts and credits.' : 'Earn credits in every mode and spend them on cars and parts.'}</p></div>`;
}
function cars() {
  const c = car(); return `<div class="row">${CLASSES.map((k) => `<button data-key="c.${k}" data-cls="${k}" aria-pressed="${k === c.cls}">${k}</button>`).join('')}</div><div class="row">${ORDER.filter((i) => CARS[i].cls === c.cls).map((i) => `<button data-key="n.${i}" data-car="${i}" aria-pressed="${i === game.carI}">${esc(CARS[i].name)}${owned(CARS[i]) ? '' : cost(CARS[i].price)}</button>`).join('')}</div>${owned(c) ? '' : `<div class="part"><p>${credits() >= c.price ? 'You can afford this car.' : `You need ${money(c.price - credits())} more. Races and the other modes pay credits.`}</p><div class="row"><button class="main" data-act="buy" data-key="buy"${credits() < c.price ? ' disabled' : ''}>Buy for ${money(c.price)}</button></div></div>`}<div id="bars"></div>`;
}
// where the camera goes for each tab or part: [angle from the nose, distance, height]
const AIM = { front: [0.35, 0.72], back: [2.75, 0.74], hood: [0.25, 0.72, 2.1], spoil: [2.5, 0.8, 1.6], skirt: [1.15, 0.72], wide: [2.2, 0.8], rim: [0.95, 0.68], rimc: [0.95, 0.68], lamp: [0.45, 0.6], beam: [0.45, 0.6], tint: [1.0, 0.8] };
export function aim(k) { const a = AIM[k]; game.aim = a ? { a: 0.5 + a[0], z: a[1], y: a[2] || 1.35 } : null; }

export function paintShop() {
  if (!$('#shop')) return; const c = car(), key = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.key : null, b = cur(), s = mineSpec(), d = derive(s); if (S.tab !== 'cars' && !TABS[S.tab]) S.tab = 'cars';
  $('#tabs').innerHTML = Object.entries(TABS).map(([k, n]) => `<button data-tab="${k}" data-key="tab.${k}" aria-pressed="${k === S.tab}">${n}</button>`).join(''); $('#menu').dataset.tab = S.tab; $('#cash').textContent = store.sandbox ? 'Open workshop' : money(credits());
  $('#cname').textContent = c.name; $('#ckind').textContent = c.kind; $('#cspec').textContent = `${s.engine}, ${d.drive}, ${s.gears.length} gears, ${s.mass} kg`;
  $('#shop').innerHTML = S.tab === 'cars' ? cars() : S.tab === 'body' ? body() : S.tab === 'paint' ? paint() : S.tab === 'dyno' ? dyno() : S.tab === 'builds' ? builds() : parts(S.tab); gearTable();
  const p = S.pend, D = $('#deal'); D.hidden = !p && !S.said && !(S.off && S.off.length); if (p) { const can = owned(c) && credits() >= p.p; D.innerHTML = `<span><b>${esc(p.name)}</b> ${p.p ? money(p.p) : 'free'}${!owned(c) ? '. Buy the car first.' : can ? '' : `. You need ${money(p.p - credits())} more.`}${p.off.length ? ` Comes off with it: ${p.off.join(', ').toLowerCase()}.` : ''}</span><button class="main" data-act="yes" data-key="yes"${can ? '' : ' disabled'}>${p.p ? 'Buy and fit' : 'Fit'}</button><button data-act="no" data-key="no">Cancel</button>`; } else D.innerHTML = `<span>${esc(S.said || '')}${S.off && S.off.length ? ` Had to come off: ${S.off.join(', ').toLowerCase()}.` : ''}</span>`; S.said = ''; S.off = null;
  const R = $('#ref'); R.innerHTML = `<option value="factory">factory</option>${S.before && S.before.id === c.id ? '<option value="before">before the last change</option>' : ''}${ORDER.map((i) => `<option value="${i}">${esc(CARS[i].name)}</option>`).join('')}`; R.value = S.ref; if (R.selectedIndex < 0) { S.ref = 'factory'; R.value = 'factory'; } R.disabled = !!game.draft;
  $('#go').disabled = !owned(c); if (key) { const n = $(`[data-key="${CSS.escape(key)}"]`); if (n) n.focus({ preventScroll: true }); } sheet();
}
export function openTab(k) { if (!TABS[k]) return; dropDraft(); S.tab = k; S.note = {}; game.aim = { a: k === 'cars' ? 0.12 : 0.92, z: k === 'cars' ? 1 : 0.92, y: 1.35 }; paintShop(); $('.view[data-panel=cars]').scrollTop = 0; }
export const stepTab = (d) => { const K = Object.keys(TABS); openTab(K[(K.indexOf(S.tab) + d + K.length) % K.length]); };
export function shopMessage(t) { S.said = t; }

// ---- a run on the dyno: the engine is taken from 1000 rpm to its limit at full throttle, and you hear this build's own engine
function run() { sound.start(); S.run = 0.001; }
export function dynoStep(dt) {
  if (!S.run) return; if (S.tab !== 'dyno' || game.viewK !== 'cars' || game.state !== 'menu') { S.run = 0; game.rev = null; return; } S.run += dt / 3.2; const k = Math.min(1, S.run), a = mineSpec(), d = derive(a), r = Math.max(1000, d.red * k), t = torqueAt(a.torque, r);
  game.rev = { rpm: k < 1 ? r / d.red : Math.max(a.idle / d.red, 1 - (S.run - 1) * 3), thr: k < 1 ? 1 : 0, speed: 0, slip: 0, air: false, wspin: 0, surf: 2, boost: clamp(k * 1.6) }; if (k < 1) { chart(a, reference()[0], k); $('#readout').textContent = `${Math.round(r)} rpm, ${Math.round(t)} Nm, ${Math.round((t * r) / 9549.3 * 1.341)} hp`; } else if (!S.done) { S.done = 1; chart(a, reference()[0]); $('#readout').textContent = `Peak ${Math.round(d.hp)} hp and ${Math.round(d.peak)} Nm at the engine, ${Math.round(d.hp * a.eff)} hp at the wheels.`; } if (S.run > 1.35) { S.run = 0; S.done = 0; game.rev = null; }
}

const ACT = {
  yes: accept, no: cancel, run, std: () => { const c = car(), b = copy(cur()), L = limits(c, b); for (const k in L) if (L[k].tab === S.tab) delete b.tune[k]; if (game.draft) game.draft = b; else put(b); look(); },
  buy: () => { const c = car(); if (buyCar(c)) { S.said = `The ${c.name} is yours`; look(); } }, save: () => { const n = $('#bname').value.trim() || 'Build'; saveBuild(car(), n); S.said = `Saved as ${n}`; paintShop(); },
  factory: () => { put(fresh(), null, 'Factory car restored. Your parts are still on the shelf.'); look(); }, career: () => world(false), open: () => world(true),
};
function world(v) { game.draft = null; S.pend = null; S.before = null; store.sandbox = v; save(); look(); }
export function shopSetup() {
  const root = $('.view[data-panel=cars]'), all = $('#menu');
  all.addEventListener('click', (e) => { if (game.viewK !== 'cars') return; const t = e.target.closest('button'); if (!t || !(root.contains(t) || $('#deal').contains(t))) return; const d = t.dataset;
    if (d.tab) openTab(d.tab); else if (d.act) ACT[d.act](); else if (d.cls) pickCar(ORDER.find((i) => CARS[i].cls === d.cls)); else if (d.car) pickCar(+d.car); else if (d.load) { const c = car(), b = copy(savedOf(c)[+d.load].build); put(b, null, 'Build loaded'); look(); } else if (d.drop) { dropBuild(car(), +d.drop); paintShop(); }
    else if (d.kind) { aim(d.k); if (t.classList.contains('no')) { S.note[d.k] = why(d.k, +d.i, car(), cur()); const n = $(`[data-n="${d.k}"]`); if (n) n.textContent = S.note[d.k]; } else choose(d.kind, d.k, d.k === 'rim' ? d.i || undefined : +d.i); } });
  root.addEventListener('input', (e) => { const t = e.target, d = t.dataset; if (d.t) { const v = +t.value, o = $(`[data-v="${d.t}"]`), l = limits(car(), cur())[d.t]; o.textContent = `${v.toFixed(+o.dataset.d)} ${l.unit}`; tune(d.t, v); } else if (d.any || 'num' in d) { const b = copy(cur()); b.look[d.any || 'num'] = d.any ? parseInt(t.value.slice(1), 16) : clamp(Math.round(+t.value || 0), 0, 99); if (game.draft) game.draft = b; else keep(car(), b); clearTimeout(soon); soon = setTimeout(setCar, 60); } });
  root.addEventListener('change', (e) => { const t = e.target; S.sliding = 0; if ('swap' in t.dataset) { aim('hood'); choose('part', 'swap', t.value === car().id ? 0 : t.value); } else if (t.dataset.any) paintShop(); });
  const hint = (e) => { const t = e.target.closest && e.target.closest('[data-kind=part]'); if (!t) return; const k = t.dataset.k, i = +t.dataset.i, n = $(`[data-n="${k}"]`), O = optionsOf(k, car(), cur().parts); if (n && O[i]) n.textContent = (i && why(k, i, car(), cur())) || O[i].t || 'What the factory fitted.'; }; root.addEventListener('pointerover', hint); root.addEventListener('focusin', hint);
  $('#ref').onchange = (e) => { S.ref = e.target.value; sheet(); };
}
// ---- moving about with the keyboard: arrows go to the nearest control in that direction, Q and E change the tab, Enter chooses
export function shopKey(e) {
  const a = document.activeElement, field = a && /INPUT|SELECT|TEXTAREA/.test(a.tagName), text = field && /text|number/.test(a.type); if (e.code === 'Escape') { if (game.draft) { cancel(); return true; } if (text) { a.blur(); return true; } return false; } if (text) return true; if (e.code === 'Backspace') return false;
  if (e.code === 'KeyQ' || e.code === 'KeyE') { stepTab(e.code === 'KeyE' ? 1 : -1); return true; } if (/Equal|NumpadAdd/.test(e.code)) { zoom(-0.08); return true; } if (/Minus|NumpadSubtract/.test(e.code)) { zoom(0.08); return true; }
  const D = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] }[e.code]; if (!D) return e.code !== 'Enter' && e.code !== 'Space' && e.code !== 'Tab'; if (field && D[0]) return true; e.preventDefault(); // left and right belong to the slider
  if (S.tab === 'cars' && D[0] && !(a && a.closest && a.closest('#shop,#tabs'))) { pickStep(D[0]); return true; }
  const L = $$('#menu button,#menu input,#menu select').filter((b) => b.offsetParent && !b.disabled), r = a && a !== document.body && a.offsetParent ? a.getBoundingClientRect() : $('#tabs').getBoundingClientRect(); let best = null, bs = 1e9;
  for (const b of L) { if (b === a) continue; const q = b.getBoundingClientRect(), dx = clampGap(q.left, q.right, r.left, r.right), dy = clampGap(q.top, q.bottom, r.top, r.bottom), along = D[0] ? dx * D[0] : dy * D[1], side = Math.abs(D[0] ? dy : dx); if (along <= 0) continue; const v = along + side * (D[0] ? 6 : 0.6) + (D[1] ? Math.abs(q.left - r.left) * 0.05 : 0); if (v < bs) { bs = v; best = b; } } if (best) { best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'nearest' }); } return true;
}
const clampGap = (a0, a1, b0, b1) => (a0 >= b1 - 2 ? a0 - b1 + 3 : a1 <= b0 + 2 ? a1 - b0 - 3 : 0), pickStep = (d) => pickCar(ORDER[(ORDER.indexOf(game.carI) + d + ORDER.length) % ORDER.length]);
export function zoom(d) { game.zoom = clamp((game.aim ? game.aim.z : game.zoom) + d, 0.58, 1.25); if (game.aim) game.aim.z = game.zoom; }
// Leaving the garage: nothing half-tried stays on, and nobody drives off in a car that is not theirs
export function leaveShop() { dropDraft(); aim(''); game.rev = null; S.run = 0; if (!owned(car())) { const last = CARS.findIndex((c) => c.id === S.mine); game.carI = last >= 0 && owned(CARS[last]) ? last : 0; setCar(); } }
export function enterShop() { if (owned(car())) S.mine = car().id; }
export { TABS };
