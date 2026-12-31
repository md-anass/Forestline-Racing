// Shared state. Everything that changes while the game runs and is used by more than one file lives on `game`.
import * as THREE from 'three';
import { Sound } from './audio.js';
import { CARS, CLASSES } from './cars.js';
import { KITS } from './kits.js';

export const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
export const store = (() => { try { return JSON.parse(localStorage.frostline || '{}'); } catch { return {}; } })();
export const save = () => { try { localStorage.frostline = JSON.stringify(store); } catch { /* storage unavailable */ } };
export const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
export const step = (t, p) => { $('#loadtext').textContent = t; $('#loadbar').style.transform = `scaleX(${p})`; return new Promise((r) => setTimeout(r, 20)); };
export const G = {};
export const sound = new Sound(), keys = {}, ctl = { throttle: 0, brake: 0, steer: 0, hand: false }, V3 = THREE.Vector3;
export const camP = new V3(), camT = new V3(), tmp = new V3(), tmp2 = new V3(), fx = { reflections: 1, shadows: 1, sss: 1, normals: 1, particles: 1, ao: 1, vol: 1, blur: 1, bloom: 1, grade: 1, dynamic: 1, ripples: 1, glow: 1, slowmo: 1 };
export const ORDER = CARS.map((_, i) => i).sort((a, b) => CLASSES.indexOf(CARS[a].cls) - CLASSES.indexOf(CARS[b].cls) || a - b);
// `null` here means "set during start-up"
export const game = {
  modeK: 'race',
  mapK: 'city',
  garage: null,
  flow: false,
  viewK: 'home',
  R: null,
  scene: null,
  cam: null,
  world: null,
  sky: null,
  terrain: null,
  lakes: null,
  forest: null,
  post: null,
  sun: null,
  spot: null,
  snow: null,
  spray: null,
  tracks: null,
  q: null,
  qk: null,
  T: null,
  player: null,
  car: null,
  time: 'dawn',
  state: 'menu',
  event: 'city',
  rivals: [],
  race: null,
  camMode: 0,
  dyn: 1,
  clock: 0,
  last: 0,
  fps: 60,
  orbit: 0.6,
  carI: 0,
  draft: null, // a build being tried on in the workshop, not yet paid for
  histT: 0,
  slow: 0,
  openWorld: null,
  demo: null,
  kit: KITS[store.kit] ? store.kit : 'brawler',
  shake: 0,
  camYaw: 0,
  mode: null,
  vice: null, // the story in Vicehaven while it runs, see vice/play.js
  ghost: null,
  cops: [],
  flashT: 0,
  trigger: false,
  acc: 0,
  hist: [],
  adapt: 0,
  drag: 0,
  zoom: 1, // garage camera, 1 = the usual distance
  aim: null, // where the garage camera wants to look from: { a angle, z distance, y height }
  rev: null, // the engine as it runs on the dyno, for the sound
  dragX: null,
  hudT: 0,
};
