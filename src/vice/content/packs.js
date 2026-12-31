// The library of the story. Seasons come as packs of plain data; the engine reads whatever is in the library, so there is no last chapter.
// A pack that was not built into the game can be added by a script that pushes it onto window.FROSTLINE_PACKS (packs.js beside the game). A broken pack is refused as a whole and never touches a save.
import { CHARACTERS } from './characters.js';
import season1 from './season1.js';

export const LIB = { packs: [], seasons: [], chapters: [], missions: [], sides: [], cast: { ...CHARACTERS }, places: {}, kinds: null, start: null };
const list = (v) => (Array.isArray(v) ? v : []);
// everything that is wrong with a pack, as readable sentences
export function check(p, lib = LIB) {
  const E = [], id = (o) => o && typeof o === 'object' && typeof o.id === 'string' && o.id; if (!id(p)) return ['The pack has no id']; if (lib.packs.some((q) => q.id === p.id && q.version >= (p.version || 0))) E.push(`${p.id} is already there`); const chapters = new Set([...lib.chapters, ...list(p.chapters)].map((c) => c.id)), known = new Set([...lib.missions, ...list(p.missions)].map((m) => m.id)), cast = { ...p.cast, ...lib.cast }, seen = new Set(lib.missions.filter((m) => m.pack !== p.id).map((m) => m.id));
  for (const c of list(p.chapters)) if (!Number.isInteger(c.id) || !c.name) E.push('A chapter needs a number and a name'); else if (lib.chapters.some((o) => o.id === c.id && o.pack !== p.id)) E.push(`Chapter ${c.id} exists already`);
  for (const m of list(p.missions)) {
    if (!id(m)) { E.push('A mission has no id'); continue; } if (seen.has(m.id)) E.push(`Mission ${m.id} exists already`); seen.add(m.id); if (!chapters.has(m.chapter)) E.push(`${m.id}: chapter ${m.chapter} does not exist`); if (!cast[m.from]) E.push(`${m.id}: nobody called ${m.from}`); for (const n of list(m.needs)) if (!known.has(n)) E.push(`${m.id} needs ${n}, which does not exist`); if (!list(m.steps).length) E.push(`${m.id} has no steps`);
    for (const s of list(m.steps)) { if (lib.kinds && !lib.kinds[s.do]) E.push(`${m.id}: unknown step ${s.do}`); if (s.who && !cast[s.who]) E.push(`${m.id}: nobody called ${s.who}`); for (const l of list(s.lines)) if (!cast[l[0]] || typeof l[1] !== 'string') E.push(`${m.id}: a line without a speaker`); if (s.choice && (!s.choice.id || list(s.choice.options).length < 2)) E.push(`${m.id}: a choice needs an id and two options`); }
  } return E;
}
export function install(p, lib = LIB) {
  const bad = check(p, lib); if (bad.length) return bad; const mark = (o) => ({ ...o, pack: p.id }), swap = (k, L) => { lib[k] = [...lib[k].filter((o) => o.pack !== p.id), ...list(L).map(mark)]; }; lib.packs = [...lib.packs.filter((q) => q.id !== p.id), { id: p.id, version: p.version || 0 }];
  if (p.start && !lib.start) lib.start = p.start; if (p.season) swap('seasons', [p.season]); swap('chapters', p.chapters); swap('missions', p.missions); swap('sides', p.sides); lib.chapters.sort((a, b) => a.id - b.id); lib.missions = lib.missions.map((m, i) => [m, i]).sort((a, b) => a[0].chapter - b[0].chapter || a[1] - b[1]).map((e) => e[0]); for (const k in p.cast || {}) if (!lib.cast[k]) lib.cast[k] = p.cast[k]; for (const k in p.places || {}) if (!lib.places[k]) lib.places[k] = p.places[k]; return [];
}
install(season1);
export const missionById = (id) => LIB.missions.find((m) => m.id === id);
