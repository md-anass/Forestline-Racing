// What the player owns, how each car is built, and the money. Everything is kept under its own keys in the saved game, so older saves stay as they are:
//   career  the normal game: credits, bought cars, bought parts, builds
//   sand    the open workshop, where everything is free; kept apart so it never mixes with the career
import { game, save, store } from './state.js';
import { CARS, COLORS } from './cars.js';
import { UNITS } from './specs.js';
import { built, priceOf, lookPrice, tidy } from './parts.js';

export const FREE = CARS.slice(0, 12).map((c) => c.id); // the cars the game has always had stay open to everyone
const START = 25000, RECORD = 1500;
export function openBuilds() { // once, after the save was read
  if (!store.career || typeof store.career !== 'object') {
    const n = Object.keys(store).filter((k) => k.startsWith('best_')).length; store.career = { credits: START + n * RECORD, cars: [], parts: {}, builds: {}, saved: {} };
    const c = CARS[store.car | 0]; if (c && store.color >= 0 && COLORS[store.color] !== undefined) store.career.builds[c.id] = { parts: {}, tune: {}, look: { paint: COLORS[store.color] } }; // the paint chosen before there was a workshop
  }
  for (const s of ['career', 'sand']) { const o = store[s] || (store[s] = {}); if (!Number.isFinite(o.credits)) o.credits = START; if (!Array.isArray(o.cars)) o.cars = []; for (const k of ['parts', 'builds', 'saved']) if (!o[k] || typeof o[k] !== 'object') o[k] = {}; }
}
export const slot = () => (store.sandbox ? store.sand : store.career);
export const credits = () => (store.sandbox ? Infinity : store.career.credits);
export const money = (v) => (v === Infinity ? 'unlimited' : `${Math.round(v).toLocaleString('en-US')} Cr`);
export const owned = (c) => !!store.sandbox || FREE.includes(c.id) || slot().cars.includes(c.id);
export function buyCar(c) { if (owned(c)) return true; if (credits() < c.price) return false; slot().credits -= c.price; slot().cars.push(c.id); save(); return true; }
export function earn(v) { v = Math.round(v / 50) * 50; if (v > 0 && !store.sandbox) { store.career.credits += v; save(); return v; } return 0; }

// ---- builds
export const fresh = () => ({ parts: {}, tune: {}, look: {} });
export const copy = (b) => JSON.parse(JSON.stringify(b || fresh()));
export function buildOf(c) { const b = slot().builds[c.id]; return { ...fresh(), ...(b && typeof b === 'object' ? b : {}) }; }
const memo = new Map();
export function specOf(c, b = buildOf(c)) { const k = c.id + JSON.stringify(b); let s = memo.get(k); if (!s) { let q = copy(b); try { tidy(c, q); s = built(c, q); } catch (e) { console.warn('This saved build cannot be read, using the factory car', e); s = built(c, fresh()); } memo.set(k, s); if (memo.size > 60) memo.delete(memo.keys().next().value); } return s; }
export const mine = () => specOf(CARS[game.carI], game.draft || undefined); // the player's car as it stands now, including a part that is only being tried on
export function keep(c, b) { const q = copy(b); tidy(c, q); const plain = !Object.keys(q.parts).length && !Object.keys(q.tune).length && !Object.keys(q.look).length; if (plain) delete slot().builds[c.id]; else slot().builds[c.id] = q; save(); }
// A part is paid for once per car. Taking it off keeps it on the shelf, putting it back is free.
const tag = (kind, k, i, c, b) => `${kind}.${k}.${i}${k === 'air' ? '.' + UNITS[(b || buildOf(c)).parts.engine || c.id].asp : ''}`, shelf = (c) => slot().parts[c.id] || (slot().parts[c.id] = {});
export const hasPart = (c, kind, k, i, b) => !i || !!store.sandbox || !!shelf(c)[tag(kind, k, i, c, b)] || cost(c, kind, k, i, b) === 0;
const cost = (c, kind, k, i, b) => (kind === 'look' ? lookPrice(k, i) : priceOf(k, i, c, (b || buildOf(c)).parts));
export const price = (c, kind, k, i, b) => (hasPart(c, kind, k, i, b) ? 0 : cost(c, kind, k, i, b));
export function pay(c, kind, k, i, b) { const p = price(c, kind, k, i, b); if (credits() < p) return false; if (p) { slot().credits -= p; shelf(c)[tag(kind, k, i, c, b)] = 1; save(); } return true; }
// Named builds: up to six for each car
export const savedOf = (c) => slot().saved[c.id] || [];
export function saveBuild(c, name) { const L = slot().saved[c.id] || (slot().saved[c.id] = []); L.push({ name: String(name).slice(0, 24), build: copy(buildOf(c)) }); if (L.length > 6) L.shift(); save(); }
export function dropBuild(c, i) { savedOf(c).splice(i, 1); save(); }
