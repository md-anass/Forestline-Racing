// Quality levels, events, modes and maps.
// scale: size of the 3D picture against the screen's real pixels, never more than `cap` million; samples: edge samples per pixel; aniso: sharpness of ground seen at a flat angle

import { TRACKS } from './tracks.js';

export const QUALITY = {
  low: { name: 'Low', see: 420, scale: 0.5, cap: 0.62, tsr: true, aniso: 8, shadow: 1024, taps: 4, refl: 0.22, rip: 160, cube: 64, rate: 0.34, lod: 24, near: 65, far: 520, detail: 0.6, ao: 5, vol: 6, ray: 13, mb: 5, snow: 700, fancy: false, samples: 0 },
  medium: { name: 'Medium', see: 600, scale: 0.6, cap: 0.9, tsr: true, aniso: 8, shadow: 1024, taps: 6, refl: 0.32, rip: 224, cube: 96, rate: 0.5, lod: 38, near: 90, far: 700, detail: 0.8, ao: 7, vol: 9, ray: 16, mb: 6, snow: 1500, fancy: false, samples: 0 },
  high: { name: 'High', see: 800, scale: 0.72, cap: 1.5, tsr: true, aniso: 16, shadow: 2048, taps: 9, refl: 0.5, rip: 256, cube: 160, rate: 1, lod: 62, near: 130, far: 950, detail: 1.1, ao: 10, vol: 16, ray: 22, mb: 8, snow: 2600, fancy: true, samples: 0 },
  ultra: { name: 'Ultra', see: 1200, scale: 1, cap: 3.2, tsr: true, aniso: 16, shadow: 4096, taps: 14, refl: 0.75, rip: 384, cube: 256, rate: 3, lod: 90, near: 170, far: 1300, detail: 1.5, ao: 14, vol: 26, ray: 30, mb: 12, snow: 4000, fancy: true, samples: 0 },
};
export const EVENTS = {
  free: { name: 'Free roam', text: 'Drive anywhere: forest roads, mountain passes, open ice. Sedans share the road.' },
  loop: { name: 'Frostline Loop', text: 'The full perimeter road past all four lakes. 1 lap.', path: 'loop', laps: 1, alat: 8.2 },
  forest: { name: 'Black Spruce Sprint', text: 'Point to point through the deep forest.', path: 'forest', laps: 1, alat: 7.6 },
  city: { name: 'Frosthaven Street GP', text: 'Three laps between the towers. Right-angle corners.', path: 'city', laps: 3, alat: 6.4 },
  ice: { name: 'Frozen Lake GP', text: 'Two laps on bare ice. Brake early, slide long.', path: 'ice', laps: 2, alat: 2.7 },
  trial: { name: 'Time trial', text: 'The forest road, alone against the ghost of your best run.', path: 'forest', laps: 1, alat: 7.6, solo: true },
  ...Object.fromEntries(Object.entries(TRACKS).map(([k, t]) => [k, { name: t.name, text: t.text, path: 'track', track: k, laps: t.laps, alat: t.alat }])),
  drift: { name: 'Drift', text: '90 seconds. Hold long slides and link them to build a multiplier. Hitting something loses the combo.', mode: 90 },
  demo: { name: 'Demolition arena', text: 'Eight armoured cars, one closed arena, three minutes. Drive through the glowing circles for a minigun, rockets or mines, then wreck the rest.', mode: 180, arena: true },
  chase: { name: 'Police chase', text: 'Escape the Frosthaven police for two minutes.', mode: 120 },
  story: { name: 'Vicehaven', text: 'City of Shadows, season 1. On foot and on wheels.', track: 'vice', vice: true },
};
// A mode is what you do, a map is where. Together they pick one entry of EVENTS.
export const MODES = {
  story: { name: 'City of Shadows', text: 'Nightfall, the open-world story of Alex Carter in Vicehaven. Walk, drive, take jobs and keep the police off your back.', maps: ['vice'] },
  race: { name: 'Race', text: 'Five rivals, first to the line.', maps: ['city', 'loop', 'forest', 'ice', ...Object.keys(TRACKS)] },
  trial: { name: 'Time trial', text: 'Alone against the ghost of your best run.', maps: ['forest', 'loop', 'city', 'ice', ...Object.keys(TRACKS)] },
  free: { name: 'Free roam', text: 'The whole open world, no clock. Traffic shares the road.', maps: ['city', 'loop', 'forest', 'ice'] },
  drift: { name: 'Drift', text: '90 seconds. Hold long slides and link them to build a multiplier. Hitting something loses the combo.', maps: ['ice', 'city', 'loop', 'forest'] },
  chase: { name: 'Police chase', text: 'Escape the Frosthaven police for two minutes.', maps: ['city'] },
  demo: { name: 'Demolition', text: 'Eight armoured cars, three minutes. Drive through the glowing circles for a minigun, rockets or mines.', maps: ['arena'] },
};
export const MAPS = {
  vice: { name: 'Vicehaven, Downtown', text: 'A coastal city of neon, palms and long avenues. Only for the story.' },
  city: { name: 'Frosthaven City', text: 'Towers, shops and right-angle corners.' },
  loop: { name: 'Lake Loop', text: 'The long perimeter road past all four lakes.' },
  forest: { name: 'Black Spruce Forest', text: 'Fast sweepers through deep forest.' },
  ice: { name: 'Frozen Lake', text: 'Bare ice. Brake early, slide long.' },
  ...Object.fromEntries(Object.entries(TRACKS).map(([k, t]) => [k, { name: t.name, text: t.text }])),
  arena: { name: 'Demolition Arena', text: 'A walled bowl with ramps, barrels and a crowd.' },
};
