// Twenty-five original cars in seven classes, lofted from side profiles. +Z is forward, units are metres.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, lerp } from './noise.js';
import { patch } from './shared.js';
import { buildCar, caliper, rimColour, wheel } from './carbody.js';
import { lampArt, numAt, panels } from './carart.js';
import { SPECS } from './specs.js';
import { derive } from './physics.js';
import { crush } from './contact.js';
import { after, clean, flutter, levelOf, release as letGo } from './damage.js';
import { BEAM } from './parts.js';

// deck: [z, height] along the centre of the bonnet and boot. cabin: windscreen base, roof front, roof rear, rear glass base.
const LOOKS = [
  { id: 'kestrel', lamp: [0.07, 0.56, 0.58, 0.93, 0.14], cls: 'Supercars', face: 'mouth', rim: 'five', scoop: 1, louver: 1, crest: 0.05, visor: 1, name: 'Kestrel RS', kind: 'Mid-engine supercar', L: 4.5, W: 2.0, H: 1.14, wb: 2.68, R: 0.345, tw: 0.27, off: 0.02, low: 0.13,
    deck: [[2.25, 0.5], [2.05, 0.6], [1.5, 0.7], [0.9, 0.8], [0, 0.86], [-0.9, 0.95], [-1.7, 0.95], [-2.1, 0.92], [-2.25, 0.84]], cabin: [1.2, 0.22, -0.45, -1.75], tuck: 0.6, spokes: 5, wing: 0, ducts: 1, light: 'blade', tail: 'strip', color: 0xd63a12,
   },
  { id: 'nordwind', nose: 'shark', cls: 'Supercars', face: 'duct', rim: 'mesh', crest: 0.055, name: 'Nordwind Turbo', kind: 'Rear-engine coupe', L: 4.5, W: 1.9, H: 1.3, wb: 2.46, R: 0.345, tw: 0.27, off: -0.04, low: 0.15,
    deck: [[2.25, 0.56], [2.1, 0.68], [1.6, 0.8], [1.0, 0.86], [0, 0.9], [-0.9, 0.95], [-1.6, 0.94], [-2.1, 0.84], [-2.25, 0.72]], cabin: [1.02, 0.22, -0.5, -1.95], tuck: 0.66, spokes: 10, wing: 0.55, ducts: 0, light: 'round', tail: 'strip', color: 0xe8b21a,
   },
  { id: 'corsair', lamp: [0.13, 0.62, 0.64, 0.92, 0.17], nose: 'shark', crease: [0.6, 0.72], cls: 'Grand tourers', face: 'oval', rim: 'y', crest: 0.045, name: 'Corsair GT', kind: 'Front-engine grand tourer', L: 4.72, W: 1.96, H: 1.27, wb: 2.75, R: 0.355, tw: 0.28, off: 0.12, low: 0.14,
    deck: [[2.36, 0.58], [2.15, 0.7], [1.6, 0.84], [0.8, 0.92], [0, 0.93], [-1.0, 0.95], [-1.7, 0.98], [-2.2, 0.97], [-2.36, 0.88]], cabin: [0.55, -0.22, -0.95, -2.05], tuck: 0.66, spokes: 7, wing: 0.18, ducts: 1, light: 'blade', tail: 'rings', color: 0x1c4fa8,
   },
  { id: 'meridian', cls: 'Sport sedans', face: 'bars', rim: 'mesh', crest: 0.02, name: 'Meridian S', kind: 'Executive sedan', L: 4.95, W: 1.88, H: 1.45, wb: 2.95, R: 0.345, tw: 0.24, off: 0.08, low: 0.17,
    deck: [[2.47, 0.66], [2.3, 0.78], [1.8, 0.92], [1.0, 1.0], [0, 1.0], [-1.0, 1.02], [-1.7, 1.06], [-2.3, 1.05], [-2.47, 0.94]], cabin: [1.02, 0.28, -0.95, -1.75], tuck: 0.76, spokes: 10, wing: 0, ducts: 0, light: 'angel', tail: 'strip', color: 0x22262c, sedan: 1,
   },
  { id: 'halden', dome: 1, cls: 'Sport sedans', face: 'wide', rim: 'five', crest: 0.03, name: 'Halden V8', kind: 'Muscle sedan', L: 4.85, W: 1.92, H: 1.43, wb: 2.85, R: 0.355, tw: 0.27, off: 0.08, low: 0.15,
    deck: [[2.42, 0.7], [2.3, 0.84], [1.8, 0.95], [1.0, 1.01], [0, 1.0], [-1.0, 1.02], [-1.7, 1.05], [-2.25, 1.06], [-2.42, 0.94]], cabin: [0.92, 0.22, -0.88, -1.66], tuck: 0.76, spokes: 5, wing: 0.13, ducts: 1, light: 'angel', tail: 'rings', color: 0x7d1220, sedan: 1,
   },
  { id: 'varg', cls: 'Sport sedans', face: 'wide', rim: 'turbine', crest: 0.035, name: 'Varg Rally', kind: 'All-wheel-drive rally sedan', L: 4.5, W: 1.86, H: 1.47, wb: 2.6, R: 0.335, tw: 0.24, off: 0.08, low: 0.2,
    deck: [[2.25, 0.7], [2.1, 0.84], [1.65, 0.95], [1.0, 1.02], [0, 1.02], [-1.0, 1.05], [-1.6, 1.09], [-2.1, 1.08], [-2.25, 0.96]], cabin: [1.0, 0.3, -0.85, -1.55], tuck: 0.78, spokes: 6, wing: 0.62, ducts: 1, light: 'angel', tail: 'L', color: 0x2f7fd0, sedan: 1, rally: 1,
   },
  { id: 'aurelion', lamp: [0.11, 0.52, 0.46, 0.92, 0.17], crease: [0.58, 0.7], cls: 'Hypercars', name: 'Aurelion W16', kind: 'Quad-turbo grand hypercar', L: 4.56, W: 2.05, H: 1.21, wb: 2.71, R: 0.362, tw: 0.31, off: 0.03, low: 0.12,
    deck: [[2.28, 0.58], [2.1, 0.71], [1.6, 0.82], [0.95, 0.89], [0, 0.92], [-0.9, 0.99], [-1.55, 1.03], [-2.05, 0.98], [-2.28, 0.87]], cabin: [1.12, 0.25, -0.5, -1.9], tuck: 0.62, wing: 0.12, light: 'quad', tail: 'strip', color: 0x1c56b4, accent: 0x0a0c10,
    face: 'arch', rim: 'y', scoop: 1, louver: 1, crest: 0.05, visor: 1, cline: 1,},
  { id: 'njord', lamp: [0.12, 0.46, 0.46, 0.92, 0.18], crease: [0.5, 0.74], cls: 'Hypercars', name: 'Njord One', kind: 'Megawatt hybrid hypercar', L: 4.5, W: 2.04, H: 1.12, wb: 2.7, R: 0.355, tw: 0.31, off: 0.02, low: 0.11,
    deck: [[2.25, 0.47], [2.05, 0.6], [1.55, 0.73], [0.95, 0.8], [0, 0.84], [-0.9, 0.93], [-1.6, 0.95], [-2.05, 0.92], [-2.25, 0.82]], cabin: [1.3, 0.3, -0.35, -1.75], tuck: 0.58, wing: 0.42, light: 'blade', tail: 'strip', color: 0xe4e9ed, accent: 0x111417,
    face: 'mouth', rim: 'turbine', scoop: 1, louver: 1, crest: 0.065, visor: 1, stripe: 1,},
  { id: 'rossano', lamp: [0.12, 0.8, 0.68, 0.92, 0.12], crease: [0.54, 0.68], cls: 'Supercars', name: 'Rossano SV', kind: 'Twin-turbo V8 berlinetta', L: 4.6, W: 1.98, H: 1.19, wb: 2.65, R: 0.355, tw: 0.29, off: 0.02, low: 0.12,
    deck: [[2.3, 0.47], [2.1, 0.61], [1.6, 0.75], [0.95, 0.83], [0, 0.87], [-0.9, 0.97], [-1.6, 0.99], [-2.1, 0.95], [-2.3, 0.85]], cabin: [1.16, 0.2, -0.45, -1.9], tuck: 0.61, wing: 0, light: 'blade', tail: 'rings', color: 0xc00f18,
    face: 'wide', rim: 'five', scoop: 1, louver: 1, crest: 0.07,},
  { id: 'torrente', lamp: [0.1, 0.48, 0.48, 0.92, 0.18], crease: [0.5, 0.76], cls: 'Supercars', name: 'Torrente V12', kind: 'Mid-engine wedge', L: 4.8, W: 2.06, H: 1.13, wb: 2.7, R: 0.36, tw: 0.31, off: 0.04, low: 0.11,
    deck: [[2.4, 0.43], [2.2, 0.53], [1.6, 0.69], [1.0, 0.8], [0, 0.87], [-0.9, 0.97], [-1.7, 1.0], [-2.2, 0.96], [-2.4, 0.87]], cabin: [1.38, 0.15, -0.4, -2.05], tuck: 0.58, wing: 0.2, light: 'y', tail: 'y', color: 0x8fbf1a,
    face: 'wedge', rim: 'turbine', scoop: 1, louver: 1, crest: 0.04, visor: 1,},
  { id: 'valken', lamp: [0.09, 0.56, 0.6, 0.93, 0.15], nose: 'shark', dome: 1, cls: 'Grand tourers', name: 'Valken GT', kind: 'Long-bonnet V8 coupe', L: 4.6, W: 1.98, H: 1.27, wb: 2.63, R: 0.355, tw: 0.29, off: 0.02, low: 0.13,
    deck: [[2.3, 0.62], [2.15, 0.75], [1.6, 0.87], [0.8, 0.94], [0, 0.95], [-1.0, 0.97], [-1.6, 1.0], [-2.1, 0.96], [-2.3, 0.86]], cabin: [0.42, -0.28, -0.95, -2.02], tuck: 0.64, wing: 0.45, light: 'angel', tail: 'strip', color: 0x3d454d,
    face: 'slats', rim: 'y', crest: 0.055,},
  { id: 'brenner', cls: 'Sport sedans', name: 'Brenner S6', kind: 'Twin-turbo sport sedan', L: 4.96, W: 1.94, H: 1.44, wb: 2.96, R: 0.362, tw: 0.28, off: 0.1, low: 0.14,
    deck: [[2.48, 0.7], [2.32, 0.83], [1.8, 0.95], [1.0, 1.01], [0, 1.0], [-1.0, 1.03], [-1.7, 1.07], [-2.3, 1.07], [-2.48, 0.96]], cabin: [0.95, 0.2, -0.95, -1.78], tuck: 0.75, wing: 0.1, light: 'angel', tail: 'L', color: 0x1f5fae, sedan: 1,
    face: 'twin', rim: 'y', crest: 0.04, ducts: 1,},
  // ---- added in Phase 2.8. New cars go at the end: saved games and ghosts remember a car by its place in this list. `price` in credits.
  { id: 'ravager', nose: 'flat', dome: 1, coupe: 1, hoodscoop: 0.055, cls: 'Muscle cars', face: 'slit', rim: 'ten', crest: 0.03, name: 'Ravager 6.2', kind: 'Supercharged muscle coupe', L: 5.02, W: 1.99, H: 1.44, wb: 2.95, R: 0.366, tw: 0.3, off: 0.1, low: 0.15,
    deck: [[2.51, 0.78], [2.4, 0.9], [1.9, 0.99], [1.0, 1.03], [0, 1.02], [-1.0, 1.05], [-1.8, 1.1], [-2.35, 1.11], [-2.51, 1.0]], cabin: [0.6, -0.12, -0.95, -1.98], tuck: 0.73, wing: 0.22, ducts: 0, light: 'halo', tail: 'bars', color: 0x5b2a86, sedan: 1, price: 46000, pipes: [0.56, 0.7],},
  { id: 'dominion', nose: 'flat', coupe: 1, bumper: 1, stripe: 1, hoodscoop: 0.04, sidevent: 1, cls: 'Muscle cars', face: 'retro', rim: 'dish', crest: 0.028, name: 'Dominion 70', kind: 'Classic big-block coupe', L: 4.9, W: 1.93, H: 1.37, wb: 2.79, R: 0.352, tw: 0.27, off: 0.12, low: 0.18,
    deck: [[2.45, 0.8], [2.36, 0.88], [1.9, 0.94], [1.0, 0.98], [0, 0.97], [-1.0, 0.99], [-1.7, 1.0], [-2.3, 0.95], [-2.45, 0.86]], cabin: [0.5, 0.0, -0.8, -2.16], tuck: 0.7, wing: 0.14, ducts: 0, light: 'twin', tail: 'slots', color: 0x1f6b4a, accent: 0xe6e2d6, sedan: 1, price: 28000, metal: 0.25, pipes: [0.6],},
  { id: 'calder', lamp: [0.1, 0.44, 0.6, 0.93, 0.13], crease: [0.52, 0.74], cls: 'Supercars', face: 'edge', rim: 'six', scoop: 1, crest: 0.068, name: 'Calder S8', kind: 'Flat-plane V8, mid-engine', L: 4.63, W: 2.03, H: 1.23, wb: 2.72, R: 0.356, tw: 0.31, off: -0.02, low: 0.12,
    deck: [[2.31, 0.52], [2.1, 0.65], [1.55, 0.78], [0.9, 0.87], [0, 0.92], [-0.9, 1.0], [-1.7, 1.03], [-2.15, 1.01], [-2.31, 0.92]], cabin: [1.14, 0.2, -0.45, -1.42], tuck: 0.61, wing: 0.5, ducts: 0, light: 'slim', tail: 'claw', color: 0xf0a80c, price: 76000, pipes: [0.07, 0.19],},
  { id: 'regent', nose: 'flat', dome: 1, cls: 'Sport sedans', face: 'crest', rim: 'six', crest: 0.026, name: 'Regent V8', kind: 'Supercharged luxury sedan', L: 5.0, W: 1.9, H: 1.43, wb: 2.95, R: 0.362, tw: 0.28, off: 0.1, low: 0.15,
    deck: [[2.5, 0.77], [2.36, 0.89], [1.8, 0.98], [1.0, 1.02], [0, 1.01], [-1.0, 1.04], [-1.8, 1.09], [-2.36, 1.11], [-2.5, 1.0]], cabin: [0.86, 0.12, -1.02, -1.92], tuck: 0.74, wing: 0.12, ducts: 1, light: 'hook', tail: 'vert', color: 0x23262b, sedan: 1, price: 54000, crease: [0.72, 0.84],},
  { id: 'saetta', lamp: [0.13, 0.5, 0.5, 0.92, 0.15], nose: 'shark', crease: [0.45, 0.74], cls: 'Supercars', face: 'fang', rim: 'turbine', scoop: 1, louver: 1, crest: 0.04, name: 'Saetta V10', kind: 'Sharp-edged V10 wedge', L: 4.52, W: 2.0, H: 1.16, wb: 2.62, R: 0.35, tw: 0.3, off: 0.03, low: 0.115,
    deck: [[2.26, 0.45], [2.0, 0.6], [1.4, 0.75], [0.8, 0.83], [0, 0.87], [-0.9, 0.93], [-1.6, 0.92], [-2.1, 0.88], [-2.26, 0.8]], cabin: [1.36, 0.14, -0.5, -1.92], tuck: 0.6, wing: 0.05, ducts: 0, light: 'y', tail: 'slim', color: 0x86b81a, price: 84000, pipes: [0.3, 0.42], pipeY: 0.26,},
  { id: 'volanta', lamp: [0.06, 0.4, 0.62, 0.94, 0.11], crease: [0.56, 0.7], cls: 'Hypercars', face: 'band', rim: 'five', visor: 1, crest: 0.07, name: 'Volanta 1000', kind: 'Hybrid V8 berlinetta', L: 4.7, W: 1.97, H: 1.18, wb: 2.65, R: 0.355, tw: 0.3, off: 0.03, low: 0.12, scoop: 1,
    deck: [[2.35, 0.55], [2.1, 0.66], [1.5, 0.75], [0.9, 0.83], [0, 0.89], [-0.9, 0.98], [-1.6, 0.99], [-2.15, 0.95], [-2.35, 0.87]], cabin: [1.28, 0.38, -0.32, -1.56], tuck: 0.58, wing: 0.1, ducts: 0, light: 'hook', tail: 'sq', color: 0xb80d16, price: 185000, pipes: [0.16], pipeY: 0.3,},
  { id: 'ardent', lamp: [0.2, 0.34, 0.66, 0.92, 0.09], crease: [0.5, 0.66], cls: 'Track cars', face: 'socket', rim: 'ten', roofscoop: 1, scoop: 1, crest: 0.09, name: 'Ardent R', kind: 'Featherweight track weapon', L: 4.6, W: 1.95, H: 1.19, wb: 2.67, R: 0.352, tw: 0.3, off: 0.03, low: 0.11,
    deck: [[2.3, 0.54], [2.05, 0.63], [1.5, 0.71], [0.95, 0.78], [0, 0.83], [-0.9, 0.97], [-1.6, 1.0], [-2.1, 0.97], [-2.3, 0.88]], cabin: [1.42, 0.5, -0.28, -1.34], tuck: 0.54, wing: 0.95, ducts: 0, light: 'blade', tail: 'hook', color: 0xe85a08, price: 142000, pipes: [0.12], pipeY: 0.36,},
  { id: 'cup', nose: 'shark', cls: 'Track cars', face: 'track', rim: 'mesh', nostril: 1, roofdark: 1, hoodcut: 1, crest: 0.062, name: 'Nordwind Cup', kind: 'Rear-engine race car for the road', L: 4.57, W: 1.96, H: 1.27, wb: 2.46, R: 0.352, tw: 0.3, off: -0.03, low: 0.12,
    deck: [[2.28, 0.55], [2.12, 0.67], [1.6, 0.79], [1.0, 0.86], [0, 0.9], [-0.9, 0.96], [-1.6, 0.97], [-2.12, 0.88], [-2.28, 0.76]], cabin: [1.0, 0.2, -0.46, -1.98], tuck: 0.64, wing: 0.9, ducts: 1, light: 'round', tail: 'slim', color: 0xe9edf0, accent: 0x9c1414, price: 72000, pipes: [0.08],},
  { id: 'raiden', nose: 'flat', coupe: 1, cls: 'Sports cars', face: 'square', rim: 'ten', crest: 0.04, name: 'Raiden R4', kind: 'All-wheel-drive twin-turbo coupe', L: 4.71, W: 1.91, H: 1.38, wb: 2.78, R: 0.356, tw: 0.285, off: 0.06, low: 0.14,
    deck: [[2.35, 0.7], [2.2, 0.83], [1.7, 0.94], [1.0, 1.0], [0, 1.0], [-1.0, 1.04], [-1.7, 1.08], [-2.2, 1.07], [-2.35, 0.95]], cabin: [0.68, -0.04, -0.78, -1.86], tuck: 0.69, wing: 0.42, ducts: 1, light: 'matrix', tail: 'rings', color: 0x34457a, sedan: 1, price: 52000, nostril: 1,},
  { id: 'akari', lamp: [0.16, 0.5, 0.64, 0.92, 0.14], nose: 'beak', dome: 1, crease: [0.6, 0.74], cls: 'Sports cars', face: 'pike', rim: 'y', crest: 0.085, name: 'Akari 3.0', kind: 'Compact straight-six coupe', L: 4.38, W: 1.87, H: 1.29, wb: 2.47, R: 0.35, tw: 0.265, off: 0.08, low: 0.13,
    deck: [[2.19, 0.55], [2.0, 0.7], [1.5, 0.82], [0.8, 0.91], [0, 0.94], [-0.9, 0.98], [-1.5, 1.03], [-2.0, 1.04], [-2.19, 0.95]], cabin: [0.46, -0.24, -0.76, -1.72], tuck: 0.6, wing: 0.28, ducts: 1, light: 'slim', tail: 'claw', color: 0x2fa3c7, price: 27000, pipes: [0.5],},
  { id: 'brennerc', coupe: 1, cls: 'Sports cars', face: 'tall', rim: 'y', crest: 0.05, name: 'Brenner C3', kind: 'Straight-six sport coupe', L: 4.79, W: 1.9, H: 1.39, wb: 2.86, R: 0.36, tw: 0.285, off: 0.09, low: 0.14, dome: 1, crease: [0.68, 0.8],
    deck: [[2.4, 0.7], [2.24, 0.82], [1.75, 0.93], [1.0, 0.99], [0, 0.99], [-1.0, 1.0], [-1.7, 1.04], [-2.25, 1.03], [-2.4, 0.92]], cabin: [0.74, 0.0, -0.78, -1.9], tuck: 0.71, wing: 0.16, ducts: 1, light: 'slim', tail: 'hook', color: 0xc9b012, sedan: 1, price: 44000, roofdark: 1,},
  { id: 'eisen', lamp: [0.08, 0.42, 0.6, 0.92, 0.12], crease: [0.44, 0.66], cls: 'Hypercars', face: 'jaw', rim: 'aero', fin: 1, roofscoop: 1, crest: 0.08, name: 'Eisen Zero', kind: 'Racing hybrid, 11 000 rpm', L: 4.76, W: 2.02, H: 1.15, wb: 2.72, R: 0.362, tw: 0.32, off: 0.05, low: 0.1, visor: 1,
    deck: [[2.38, 0.46], [2.1, 0.58], [1.5, 0.67], [0.95, 0.74], [0, 0.79], [-0.9, 0.88], [-1.6, 0.92], [-2.15, 0.9], [-2.38, 0.8]], cabin: [1.5, 0.52, -0.3, -1.6], tuck: 0.52, wing: 0.85, ducts: 1, light: 'matrix', tail: 'hex', color: 0x9aa3ab, price: 240000, pipes: [0], pipeY: 0.32,},
  { id: 'lindau', cls: 'Sports cars', face: 'octa', rim: 'five', crest: 0.036, name: 'Lindau 2.5', kind: 'Five-cylinder hot hatch', L: 4.39, W: 1.86, H: 1.44, wb: 2.63, R: 0.348, tw: 0.255, off: 0.1, low: 0.15,
    deck: [[2.19, 0.72], [2.05, 0.84], [1.6, 0.94], [0.95, 1.0], [0, 1.0], [-1.0, 1.02], [-1.7, 1.04], [-2.08, 1.02], [-2.19, 0.94]], cabin: [0.92, 0.28, -1.32, -2.1], tuck: 0.76, wing: 0.12, ducts: 1, light: 'blade', tail: 'slim', color: 0x2f8a3c, sedan: 1, price: 34000, pipes: [0.5],},
];
// how a car looks and how it drives, in one record; top is worked out from engine, gearing and drag
export const CARS = LOOKS.map((l) => { const c = { ...l, ...SPECS[l.id] }; c.top = derive(c).top; return c; });
export const CLASSES = ['Hypercars', 'Supercars', 'Track cars', 'Grand tourers', 'Sports cars', 'Muscle cars', 'Sport sedans'];
export const COLORS = [0xd63a12, 0xe8b21a, 0x1c4fa8, 0x7d1220, 0xe9edf0, 0x22262c, 0x1f6b4a, 0x8c949c];

export { rimColour };
// Finished models and drawings, kept while a car uses them. A few that nobody uses stay for a quick return, the oldest go: with 25 cars and their body kits the graphics memory would fill up otherwise.
const cache = new Map(), IDLE = { H: 2, B: 7, L: 25, S: 25, W: 8, M: 7, V: 3 }; let tick = 0; // H player's model, B other cars, L far away, S shadow, W wheels, M drawn sheet, V player's wheels
const free = (v) => { if (v.dispose) v.dispose(); else for (const k in v) if (v[k] && v[k].dispose) v[k].dispose(); };
function take(kind, key, make, held) { const k = kind + key; let e = cache.get(k); if (!e) cache.set(k, (e = { v: make(), n: 0, kind })); e.t = ++tick; if (held && !held.has(k)) { held.add(k); e.n++; } return e.v; }
function release(held) { for (const k of held) { const e = cache.get(k); if (e) { e.n--; e.t = ++tick; } } held.clear(); for (const kind in IDLE) { const L = [...cache].filter(([, e]) => e.kind === kind && e.n < 1).sort((a, b) => a[1].t - b[1].t); while (L.length > IDLE[kind]) { const [k, e] = L.shift(); free(e.v); cache.delete(k); } } }
export const cacheInfo = () => { const o = {}; for (const e of cache.values()) { const q = o[e.kind] || (o[e.kind] = { used: 0, idle: 0 }); q[e.n > 0 ? 'used' : 'idle']++; } return o; };
const gkOf = (c) => c.gk || c.id, wkOf = (c) => c.wk || c.id, sheet = (c) => gkOf(c) + (c.skin && c.skin.livery ? `|${c.skin.livery}|${c.skin.num}` : '');
// Crash damage: `dmg` is stored per vertex and strips paint to scratched metal, cracks glass and kills lamps
const NOISE3 = `float dh( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
    float dn( vec3 p ){ vec3 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( mix( dh(i), dh(i+vec3(1,0,0)), f.x ), mix( dh(i+vec3(0,1,0)), dh(i+vec3(1,1,0)), f.x ), f.y ), mix( mix( dh(i+vec3(0,0,1)), dh(i+vec3(1,0,1)), f.x ), mix( dh(i+vec3(0,1,1)), dh(i+vec3(1,1,1)), f.x ), f.y ), f.z ); }`;
function damaged(s, glass) {
  s.vertexShader = 'attribute float dmg; varying float vDmg; varying vec3 vOP, vON; varying vec2 vTag;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vDmg = dmg; vOP = position; vON = normal; vTag = uv;');
  s.fragmentShader = `varying float vDmg; varying vec3 vOP, vON; varying vec2 vTag; float gD; ${NOISE3}\n` + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
    gD = 0.;
    if( vDmg > 1.5 ){ gD = 1.; vec3 rb = abs( fract( vOP * vec3( 3.1, 6., 3.4 ) ) - .5 ); diffuseColor.rgb = mix( vec3( .012 ), vec3( .06, .062, .066 ), step( .43, max( rb.x, max( rb.y, rb.z ) ) ) ) * ( .6 + .8 * dn( vOP * 9. ) ); } // inner frame, once a panel is gone
    else if( vDmg > .01 ){ float chip = dn( vOP * 26. ) * .6 + dn( vOP * 70. ) * .4, scr = dn( vec3( vOP.x * 9., vOP.y * 150., vOP.z * 9. ) );
      float bare = vDmg - chip * 1.15 - .1, web = smoothstep( .035, .008, abs( dn( vOP * 9. ) - .5 ) ) * smoothstep( .1, .3, vDmg ), rake = smoothstep( .8, .86, dn( vec3( vOP.x * 5. + vOP.y * 60., vOP.y * 95., vOP.z * 5. ) ) ) * smoothstep( .02, .16, vDmg );
      float primer = smoothstep( -.13, -.03, bare ) * smoothstep( .1, .02, bare ); gD = max( smoothstep( .0, .1, bare ), max( smoothstep( .72, .82, scr ) * smoothstep( .03, .2, vDmg ), rake ) );
      ${glass ? 'diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .5, .56, .6 ), min( web + smoothstep( .68, .8, scr ) * smoothstep( .05, .3, vDmg ) * .5 + gD * .3, 1. ) );'
      : 'diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( .06 ), vec3( .34, .35, .37 ), dn( vOP * 40. + 7. ) ), gD ) * ( 1. - .45 * vDmg ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .42, .41, .39 ), primer * .75 );'} }`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix( roughnessFactor, .58, gD );')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= 1. - smoothstep( .25, .5, vDmg );')
    .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\n material.clearcoat *= 1. - gD;\n#endif');
}
// ---- taking a car to pieces. Each panel is cut out along its own shut lines; a dark inner skin stays behind, so you look into the car and not through it
function regions(c) {
  const hl = c.L / 2, [c0, , c2, c3] = c.cabin, f0 = c.wb / 2 + c.off, r0 = -c.wb / 2 + c.off, W = c.W / 2, f = Math.min(c0 - 0.12, f0 - c.R - 0.12), b = c.sedan && !c.coupe ? -0.12 : c2 + 0.12;
  return (x, y, z, nx, ny) => { const X = Math.abs(x); if (z > hl - 0.34 || (z > f0 + c.R + 0.05 && y < 0.6)) return 'nose'; if (z < -hl + 0.34 || (z < r0 - c.R - 0.05 && y < 0.6)) return 'tail'; if (ny > 0.5 && X < W * 0.74 && z > c0 + 0.05) return 'bonnet'; if (ny > 0.5 && X < W * 0.74 && z < c3 + 0.06) return 'boot'; if (X > W - 0.36 && z < f && z > b && y > c.low + 0.12 && y < c.H * 0.74 && Math.abs(nx) > 0.3) return x > 0 ? 'doorL' : 'doorR'; if (z > f0 - c.R - 0.1 && X > W - 0.5 && y > 0.3 && y < 0.95) return x > 0 ? 'wingL' : 'wingR'; return ''; };
}
const LOST = { front: ['nose', 'bonnet', 'doorL', 'wingR', 'wingL'], rear: ['tail', 'boot', 'doorR', 'doorL'], left: ['doorL', 'nose', 'bonnet', 'wingL', 'tail'], right: ['doorR', 'nose', 'bonnet', 'wingR', 'tail'] }, WHEELS = { front: [0, 1], rear: [2, 3], left: [0, 2], right: [1, 3] }; // wheels: front left, front right, rear left, rear right
let bay; // what is under a bonnet: block, covers, radiator, battery, strut towers, hoses
function engine() {
  if (bay) return bay; const P = [], add = (g, r, k, b) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([r, k, b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('dmg', new THREE.BufferAttribute(new Float32Array(n), 1)); P.push(g); };
  add(new THREE.BoxGeometry(0.62, 0.2, 0.56).translate(0, -0.12, 0), 0.05, 0.05, 0.055); for (const s of [-1, 1]) { add(new THREE.BoxGeometry(0.17, 0.09, 0.5).rotateZ(s * -0.35).translate(s * 0.19, 0, 0), 0.33, 0.03, 0.02); for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(0.15, 0.02, 0.022).rotateZ(s * -0.35).translate(s * 0.2, 0.05, -0.2 + i * 0.066), 0.5, 0.5, 0.52); add(new THREE.CylinderGeometry(0.09, 0.11, 0.12, 16).translate(s * 0.56, -0.05, -0.16), 0.22, 0.22, 0.23); add(new THREE.TorusGeometry(0.17, 0.026, 8, 18, 2.2).rotateY(s * 0.9).translate(s * 0.2, -0.06, 0.3), 0.02, 0.02, 0.02); }
  add(new THREE.BoxGeometry(0.98, 0.2, 0.06).translate(0, -0.09, 0.5), 0.16, 0.17, 0.18); add(new THREE.BoxGeometry(0.2, 0.15, 0.26).translate(-0.5, -0.08, 0.22), 0.03, 0.03, 0.035); add(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 12).rotateX(Math.PI / 2).translate(0, 0.04, 0.02), 0.6, 0.6, 0.62); return (bay = mergeGeometries(P));
}
// Cuts whole panels out of the body and returns them; an inner skin stays behind. all: every window goes as well
function cut(self, names, all) {
  if (self.isFar) self.far(false); const at = regions(self.spec), bag = {}; names.forEach((r) => { self.gone.add(r); bag[r] = []; });
  for (const m of self.panels) {
    if (!m.userData.own) { m.geometry = m.geometry.clone(); m.userData.own = true; } const A = m.geometry.attributes, p = A.position.array, S = m.userData.src.attributes.position.array, N = m.userData.src.attributes.normal.array, D = A.dmg.array, glass = m.userData.p === 'glass', list = {}, count = p.length / 9;
    for (let t = 0; t < count; t++) { const i = t * 9; if (!p[i] && !p[i + 1] && !p[i + 3]) continue; if (glass) { if (all) p.fill(0, i, i + 9); continue; } const r = at((S[i] + S[i + 3] + S[i + 6]) / 3, (S[i + 1] + S[i + 4] + S[i + 7]) / 3, (S[i + 2] + S[i + 5] + S[i + 8]) / 3, N[i], N[i + 1]); if (r && bag[r]) (list[r] || (list[r] = [])).push(t); }
    for (const r in list) { const L = list[r], g = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv', 'dmg']) { const a = A[k], s = a.itemSize * 3, o = new Float32Array(L.length * s); L.forEach((t, i) => o.set(a.array.subarray(t * s, t * s + s), i * s)); g.setAttribute(k, new THREE.BufferAttribute(o, a.itemSize)); } if (L.length > 12) bag[r].push([g, m.material]);
      const skin = m.userData.p === 'paint' || m.userData.p === 'accent' || m.userData.p === 'carbon', drop = r === 'bonnet' || r === 'boot'; for (const t of L) for (let k = 0; k < 3; k++) { const i = t * 9 + k * 3; if (!skin) p[i] = p[i + 1] = p[i + 2] = 0; else { D[t * 3 + k] = 2; if (drop) p[i + 1] -= 0.24; else for (let q = 0; q < 3; q++) p[i + q] -= N[i + q] * 0.08; } } }
    A.position.needsUpdate = A.dmg.needsUpdate = true;
  }
  return bag;
}
function guts(self) { if (self.guts) return; const c = self.spec; const z = (c.cabin[0] + c.L / 2) / 2 - 0.1, D = c.deck, y = D ? D.reduce((a, d) => (Math.abs(d[0] - z) < Math.abs(a[0] - z) ? d : a))[1] : 0.72; self.guts = new THREE.Mesh(engine(), self.M.kit); self.guts.position.set(0, y - 0.1, z); self.guts.renderOrder = -2; self.body.add(self.guts); }
// One window bursts: front, rear, left or right
function shatter(self, side) {
  if (self.gone.has('glass ' + side)) return; self.gone.add('glass ' + side); let n = 0, X = 0, Y = 0, Z = 0; for (const m of self.panels) { if (m.userData.p !== 'glass') continue; if (!m.userData.own) { m.geometry = m.geometry.clone(); m.userData.own = true; } const p = m.geometry.attributes.position, A = p.array, N = m.userData.src.attributes.normal.array, S = m.userData.src.attributes.position.array;
    for (let i = 0; i < A.length; i += 9) { const nx = N[i], ny = N[i + 1], nz = N[i + 2]; if (ny > 0.93 || (Math.abs(nx) > 0.55 ? (nx > 0 ? 'left' : 'right') : nz > 0 ? 'front' : 'rear') !== side) continue; n++; X += S[i]; Y += S[i + 1]; Z += S[i + 2]; A.fill(0, i, i + 9); } p.needsUpdate = true; }
  if (n) self.events.push({ glass: side === 'front' || side === 'rear' ? 46 : 30, x: X / n, y: Y / n, z: Z / n, wide: side === 'front' || side === 'rear' ? 3.4 : 1.6 });
}
function smash(self, zone) {
  if (self.isFar) self.far(false); for (const k in self.flaps) letGo(self, k); const c = self.spec, lost = LOST[zone].filter((r) => !self.gone.has(r)); for (const k in LOOSE) if (!self.gone.has(k)) tear(self, k); const bag = cut(self, lost, true); for (const s of ['front', 'rear', 'left', 'right']) self.gone.add('glass ' + s);
  for (const r in bag) if (bag[r].length) self.loose.push({ name: r, out: bag[r] });
  if (bag.bonnet) guts(self);
  const w = WHEELS[zone].filter((i) => self.wheels[i].visible); if (zone !== 'left' && zone !== 'right' && w.length > 1 && Math.random() < 0.4) w.pop(); let sx = 0, sz = 0; for (const i of w) { const q = self.wheels[i], u = q.userData, m = u.spin.children[0], g = m.geometry.clone(); if (u.s < 0) g.rotateY(Math.PI); g.translate(q.position.x, q.position.y, q.position.z); q.visible = false; self.loose.push({ name: 'wheel', out: [[g, m.material]] }); sx += u.front ? 0.035 : -0.035; sz -= u.s * 0.035; } self.sag = { x: sx, z: sz, y: 0.05 * w.length }; self.dead['head1'] = self.dead['head-1'] = true;
}
const wob = (x, y, z) => { const s = Math.sin(x * 12.9 + y * 7.3 + z * 9.1) + Math.sin(x * 5.1 - y * 11.7 + z * 6.3 + 1.3) + Math.sin(z * 17.3 + x * 3.7 + 4.1); return s / 3; };
const LOOSE = { mirrorL: ['side', 7e3], mirrorR: ['side', 7e3], wing: ['rear', 32e3], splitter: ['front', 24e3] };
// Take a part off the car: its triangles move into a mesh of their own, and what is left behind folds away to nothing
function tear(self, name) {
  self.gone.add(name); const out = []; for (const m of self.panels) for (const [t, at, n] of m.userData.src.userData.tags || []) if (t === name) {
    if (!m.userData.own) { m.geometry = m.geometry.clone(); m.userData.own = true; } const g = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv', 'dmg']) { const a = m.geometry.attributes[k]; g.setAttribute(k, new THREE.BufferAttribute(a.array.slice(at * a.itemSize, (at + n) * a.itemSize), a.itemSize)); } out.push([g, m.material]); m.geometry.attributes.position.array.fill(0, at * 3, (at + n) * 3); m.geometry.attributes.position.needsUpdate = true;
  }
  if (out.length) self.loose.push({ name, out });
}
// Push the bodywork in around a contact point (car space). Each car gets its own mesh on its first hit.
const API = { cut, guts, glass: shatter };
function dent(self, px, py, pz, nx, nz, speed, tall) {
  const hit = crush(self.spec.mass, speed, nz, tall), depth = Math.min(0.5, hit.depth), R = tall === 2 ? clamp(0.34 + depth * 0.9, 0.34, 0.8) : clamp(0.42 + depth * 1.5, 0.42, 1.15); if (depth < 0.025) return 0; let sum = 0; if (self.isFar) self.far(false);
  const zone = hit.zone === 'side' ? (nx < 0 ? 'left' : 'right') : hit.zone; self.zones[zone] += hit.E; self.worst = Math.max(self.worst, hit.E); { const r = (v) => Math.round(v * 100) / 100, M = self.marks; M.push([r(px), r(py), r(pz), r(nx), r(nz), r(speed), tall || 0]); if (M.length > 40) { let k = 0; M.forEach((q, i) => { if (q[5] < M[k][5]) k = i; }); M.splice(k, 1); } } // the forty hardest blows are remembered
  self.squash = { k: zone === 'front' || zone === 'rear' ? 'z' : 'x', a: 0, v: -Math.min(1.6, depth * 4.5) };
  after(self, hit.E, zone, px, pz, tall, API);
  for (const k in LOOSE) if (!self.gone.has(k) && hit.E > LOOSE[k][1] * (LOOSE[k][0] === 'side' && Math.abs(pz - 0.6) > 1.3 ? 4 : 1) && (LOOSE[k][0] === 'side' ? zone === (k === 'mirrorL' ? 'left' : 'right') : zone === LOOSE[k][0])) tear(self, k);
  for (const m of self.panels) {
    if (!m.userData.own) { m.geometry = m.geometry.clone(); m.userData.own = true; }
    const g = m.geometry, P = g.attributes.position, D = g.attributes.dmg, N = g.attributes.normal, p = P.array, d = D.array, touched = new Set();
    for (let i = 0; i < P.count; i++) {
      const o = i * 3, dx = p[o] - px, dy = (p[o + 1] - py) * (tall ? 0.45 : 1), dz = p[o + 2] - pz, q = (dx * dx + dy * dy + dz * dz) / (R * R); if (q >= 1) continue;
      const w = (1 - q) * (1 - q), c = wob(p[o], p[o + 1], p[o + 2]), a = depth * w * (1 + c * 0.55) * (1 - d[i] * 0.75);
      p[o] += nx * a + c * depth * w * 0.1; p[o + 1] += c * depth * w * 0.22; p[o + 2] += nz * a; d[i] = Math.max(d[i], Math.min(1, d[i] + w * (0.12 + depth * 2.6))); sum += d[i]; touched.add((i / 3) | 0);
    }
    for (const t of touched) { // creased panels: bend normals toward the new facets
      const o = t * 9, ax = p[o + 3] - p[o], ay = p[o + 4] - p[o + 1], az = p[o + 5] - p[o + 2], bx = p[o + 6] - p[o], by = p[o + 7] - p[o + 1], bz = p[o + 8] - p[o + 2];
      let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
      for (let k = 0; k < 3; k++) { const i = t * 3 + k, e = Math.min(0.85, d[i] * 1.3), s = N.getX(i) * x + N.getY(i) * y + N.getZ(i) * z < 0 ? -1 : 1; const X = lerp(N.getX(i), x * s, e), Y = lerp(N.getY(i), y * s, e), Z = lerp(N.getZ(i), z * s, e), L = Math.hypot(X, Y, Z) || 1; N.setXYZ(i, X / L, Y / L, Z / L); }
    }
    if (touched.size) P.needsUpdate = D.needsUpdate = N.needsUpdate = true;
  }
  for (const m of self.panels) if (m.userData.own && (m.userData.p === 'head' || m.userData.p === 'tail')) for (const side of [1, -1]) { // a lamp goes out once its glass is crushed
    const P = m.geometry.attributes.position, D = m.geometry.attributes.dmg; let t = 0, n = 0; for (let i = 0; i < P.count; i += 3) if (m.userData.src.attributes.position.getX(i) * side > 0.3) { t += D.getX(i); n++; } if (n && t / n > 0.36 && !self.dead[m.userData.p + side]) { self.dead[m.userData.p + side] = true; const c = self.spec, h = m.userData.p === 'head' ? 1 : -1; self.events.push({ glass: 9, x: side * c.W * 0.36, y: 0.62, z: h * (c.L / 2 - 0.15), wide: 0.6, red: h < 0 }); } }
  self.damage = Math.min(1, self.damage + hit.E / 9e5); return depth;
}
// `mask` writes alpha 0 so the motion blur can leave the player's car sharp.
// Reflections: the live cube near the player, elsewhere the sky with the dark band of forest and road that stands below it.
const masked = (extra, own) => (s) => { if (own) s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.a = 0.;'); extra && extra(s);
  s.fragmentShader = `uniform samplerCube tDyn; uniform float uDyn; float land( vec3 r ){ float a = r.x / ( abs( r.z ) + .3 ); return mix( .3, 1., smoothstep( -.06, .07, r.y - .05 - .035 * sin( a * 5. ) - .02 * sin( a * 17. + r.z * 3. ) ) ); }\n` + s.fragmentShader.replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
    float dy = uDyn * smoothstep( 55., 18., length( vViewPosition ) ); vec3 rw = inverseTransformDirection( reflect( - geometryViewDir, normal ), viewMatrix ); radiance *= mix( land( rw ), 1., material.roughness * .5 ); if( dy > .01 ) radiance = mix( radiance, textureLod( tDyn, rw, sqrt( material.roughness ) * 5. ).rgb, dy );
    #ifdef USE_CLEARCOAT
      vec3 rc = inverseTransformDirection( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix ); clearcoatRadiance *= land( rc ); if( dy > .01 ) clearcoatRadiance = mix( clearcoatRadiance, textureLod( tDyn, rc, .5 ).rgb, dy );
    #endif`); };
// What throws the car's shadow: the light model of the body with plain wheels, a little smaller so it never shades the paint. Not visible itself.
const unseen = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide });
function shade(c, held) {
  const geo = take('S', gkOf(c), () => { const l = take('L', gkOf(c), () => buildCar(c, 0), held), P = []; const plain = (g) => { const o = new THREE.BufferGeometry(); o.setAttribute('position', g.attributes.position); return o; };
    for (const p of ['paint', 'accent', 'glass']) if (l[p]) P.push(plain(l[p])); const g = mergeGeometries(P); g.translate(0, -c.R, 0).scale(0.965, 0.97, 0.985).translate(0, c.R, 0);
    const W = []; for (const z of [c.wb / 2 + c.off, -c.wb / 2 + c.off]) for (const s of [1, -1]) W.push(plain(new THREE.CylinderGeometry(c.R * 0.95, c.R * 0.95, c.tw * 0.8, 16).rotateZ(Math.PI / 2).translate(s * (c.W / 2 - c.tw / 2 - 0.02), c.R, z).toNonIndexed())); return mergeGeometries([g, ...W]); }, held);
  const m = new THREE.Mesh(geo, unseen); m.castShadow = true; m.renderOrder = -1; return m;
}
const deckAt = (c, z) => { const d = c.deck; let i = 0; while (i < d.length - 2 && z < d[i + 1][0]) i++; const [a, b] = [d[i], d[i + 1]]; return a[1] + ((z - a[0]) / (b[0] - a[0])) * (b[1] - a[1]); };
// The material of everything in the cabin (interior.js). Per vertex: roughness, metalness, pattern, light that reaches the spot. The patterns are drawn in metres.
export function cabinMat(u) {
  return patch(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide }), masked((s) => { Object.assign(s.uniforms, u);
    s.vertexShader = 'attribute vec4 fin; varying vec4 vFin; varying vec3 vIP, vIN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vFin = fin; vIP = position; vIN = normal;');
    s.fragmentShader = `varying vec4 vFin; varying vec3 vIP, vIN; uniform float uGlow; uniform vec3 uAt; ${NOISE3}\n` + s.fragmentShader
      .replace('#include <map_fragment>', `#include <map_fragment>
        float pt = floor( vFin.z + .5 ), cr = vFin.x, cm = vFin.y; vec2 iq = abs( vIN.y ) > .65 ? vIP.xz : abs( vIN.x ) > abs( vIN.z ) ? vIP.zy : vIP.xy; float pw = length( fwidth( iq ) );
        if( pt == 8. ){ vec2 d = vec2( iq.x + iq.y, iq.x - iq.y ) / .034, g = abs( fract( d ) - .5 ); float e = max( g.x, g.y ), t = min( .5 - g.x, .5 - g.y ); diffuseColor.rgb *= mix( .92, 1.12, smoothstep( .5, .1, e ) ) * ( 1. - .6 * smoothstep( .05, .0, t ) ); cr += .12 * smoothstep( .1, 0., t ); }
        if( pt == 1. || pt == 6. ){ float n = dn( vIP * 420. ) * .6 + dn( vIP * 900. ) * .4; n = mix( n, .5, smoothstep( .0006, .003, pw ) ); diffuseColor.rgb *= .8 + .4 * n; cr += ( n - .5 ) * .25; if( pt == 6. ){ vec2 g = fract( iq / .006 ) - .5; diffuseColor.rgb *= 1. - .75 * smoothstep( .26, .16, length( g ) ) * smoothstep( .003, .001, pw ); } }
        else if( pt == 2. ){ vec2 q = iq / .0045; float w = step( .5, fract( ( floor( q.x ) + floor( q.y ) ) * .25 ) ); w = mix( w, .5, smoothstep( .0018, .005, pw ) ); diffuseColor.rgb *= mix( .4, 1.8, w ); cr = mix( .42, .2, w ); }
        else if( pt == 3. ){ diffuseColor.rgb *= .75 + .5 * dn( vIP * vec3( 160., 190., 160. ) ); }
        else if( pt == 4. ){ float g = dn( vec3( vIP.x * 7., vIP.y * 130., vIP.z * 40. ) ) * .6 + dn( vec3( vIP.x * 22., vIP.y * 420., vIP.z * 90. ) ) * .4; diffuseColor.rgb *= .45 + 1.1 * g; }
        else if( pt == 5. ){ diffuseColor.rgb *= .82 + .36 * mix( dn( vec3( vIP.x * 9., vIP.y * 900., vIP.z * 900. ) ), .5, smoothstep( .0008, .004, pw ) ); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp( cr, .03, 1. );').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = cm;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if( pt == 7. ){ totalEmissiveRadiance += diffuseColor.rgb * mix( .5, 1.6, uGlow ); } else { vec3 q = vIP - uAt; totalEmissiveRadiance += diffuseColor.rgb * uGlow * vFin.w * ( .035 + .11 * exp( - dot( q, q ) * 9. ) ); } // at night the instruments light their surroundings a little`)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vFin.w * 1.9; reflectedLight.indirectSpecular *= vFin.w * mix( .8, 1.1, cm );'); }, true), 'cabin');
}
const PLAIN_SKIN = { finish: 0, tint: 0, livery: 0, ink: 0xe9edf0, num: 27, beam: 0 }, WHITE = new THREE.Color(0xffffff);
// finish: metalness, roughness, clear coat, roughness of the coat
const FIN = [[0.45, 0.42, 1, 0.03], [0, 0.5, 1, 0.03], [0.55, 0.36, 1, 0.03], [0.4, 0.46, 1, 0.36], [0.05, 0.8, 0, 0], [1, 0.07, 0, 0]];
const TINTS = [[1, 1, 1, 1], [0.5, 0.5, 0.52, 1], [0.2, 0.2, 0.21, 1], [0.03, 0.03, 0.03, 1], [0.35, 0.5, 0.8, 4]]; // how much of the cabin shows, and how strongly the glass mirrors
export const cars = new Set(); // every car model that is in use
export function makeCar(c, color, { player = false, fancy = true, hi = false } = {}) {
  const held = new Set(), g = take(hi ? 'H' : 'B', gkOf(c), () => buildCar(c, hi ? 2 : 1), held), gw = take(hi ? 'V' : 'W', wkOf(c), () => ({ wheel: wheel(c, hi ? 2 : 1), caliper: caliper(c), far: wheel(c, 0) }), held), sk = c.skin || PLAIN_SKIN,
    uni = { tPan: { value: take('M', sheet(c), () => panels(c), held) }, uInk: { value: new THREE.Color(sk.ink) }, uNum: { value: new THREE.Vector2() }, uPearl: { value: 0 }, uTint: { value: new THREE.Vector4(1, 1, 1, 1) }, uSeat: { value: 0 }, uLine: { value: new THREE.Color(0x111214) } }, k = player ? 'P' : 'A', art = lampArt(), hl = c.L / 2;
  const fix = (m, key, ex, raw) => patch(m, masked((s) => { ex && ex(s); if (!raw) damaged(s, key === 'cglass' || key === 'chrome'); }, player), key + k);
  // Paint: colour coat that darkens towards the edges, flakes, panel gaps with a lit edge, road grime along the sills, shade under the body, clear coat on top
  const coat = (s) => { s.uniforms.uSeat = uni.uSeat; s.uniforms.uLine = uni.uLine; s.uniforms.uFront = { value: new THREE.Vector4(c.cabin[0], c.cabin[3], c.W * 0.4325, lerp(deckAt(c, c.cabin[2]), c.H, 0.5)) }; s.uniforms.tPan = uni.tPan; s.uniforms.uInk = uni.uInk; s.uniforms.uNum = uni.uNum; s.uniforms.uPearl = uni.uPearl; s.uniforms.uDim = { value: new THREE.Vector4(c.L, c.W / 2, c.low, c.R) };
    s.fragmentShader = 'uniform float uSeat; uniform vec3 uLine; uniform vec4 uFront; uniform sampler2D tPan; uniform vec4 uDim; uniform vec3 uInk; uniform vec2 uNum; uniform float uPearl; float gGap, gSh;\n' + s.fragmentShader
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float nd = length( vViewPosition ); roughnessFactor *= 1. + .3 * smoothstep( 4.5, 1.2, nd ) * ( fract( sin( dot( floor( vOP * 480. ), vec3( 12.9, 78.2, 37.7 ) ) ) * 4375.5 ) - .5 );
        vec3 on = normalize( vON ); vec2 pa = vec2( vOP.z / uDim.x + .5, ( vOP.y - .1 ) * .384615 ), pb = vec2( pa.x, .5 + .5 * min( abs( vOP.x ) / uDim.y, .995 ) ); if( vOP.x > 0. && abs( pa.x - uNum.x ) < uNum.y ) pa.x = 2. * uNum.x - pa.x; /* the number reads the right way round on both doors */ vec4 pg = abs( on.y ) > .62 || abs( on.z ) > .85 ? textureGrad( tPan, pb, dFdx( pb ), dFdy( pb ) ) : textureGrad( tPan, pa, dFdx( pa ), dFdy( pa ) );
        gGap = abs( on.z ) > .85 ? 1. : pg.r; diffuseColor.rgb = mix( diffuseColor.rgb, uInk, pg.b * ( 1. - gD ) ); diffuseColor.rgb *= mix( .05, 1., gGap ) * ( 1. + .45 * pg.g * gGap ); gSh = mix( .42, 1., smoothstep( uDim.z, .52, vOP.y ) ) * mix( 1., .6, smoothstep( .1, -.7, on.y ) );
        float grime = smoothstep( .46, .16, vOP.y + ( dn( vOP * vec3( 5., 9., 5. ) ) - .5 ) * .34 ) * .55; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .17, .165, .16 ), grime ); roughnessFactor = mix( roughnessFactor, .75, max( grime, 1. - gGap ) );`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor *= 1. - grime;')
      .replace('#include <lights_physical_fragment>', `float flop = saturate( dot( normal, normalize( vViewPosition ) ) ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.gbr * 1.3 + .03, uPearl * ( 1. - flop ) ); diffuseColor.rgb *= mix( .5, 1.02, flop * flop );\n#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat *= ( 1. - grime * .9 ) * gGap;
        #endif`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        // seen from the driver's seat: the inside of roof and pillars is lined with cloth, and the deck that runs on under the windows makes room for the interior
        if( uSeat > .5 && vOP.z < uFront.x - .02 && vOP.z > uFront.y && abs( vOP.x ) < uFront.z ){ if( vOP.y < uFront.w && abs( vON.y ) > .45 ) discard; material.diffuseColor = uLine * ( .8 + .4 * dn( vOP * vec3( 260., 260., 260. ) ) ) * .7; material.specularColor = vec3( .01 ); material.roughness = 1.; gSh = 1.;
          #ifdef USE_CLEARCOAT
            material.clearcoat = 0.;
          #endif
        }`)
      .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse *= gSh; reflectedLight.indirectSpecular *= gSh;
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= gSh;
        #endif`); };
  // Glass you can look through: the view ray goes on into the cabin and meets the seats, the dashboard, or a window on the far side and the sky behind it
  const [belt, roofY, zf, zb, , inW, seatZ] = g.room, clear = (s) => { s.uniforms.uCab = { value: new THREE.Vector4(belt, roofY, zf, zb) }; s.uniforms.uCab2 = { value: new THREE.Vector4(inW, seatZ, c.sedan && !c.coupe ? 1 : 0, 0) }; s.uniforms.uTint = uni.uTint;
    s.vertexShader = 'varying vec3 vEye;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vEye = transpose( mat3( modelMatrix ) ) * ( cameraPosition - modelMatrix[3].xyz );');
    s.fragmentShader = `varying vec3 vEye; uniform vec4 uCab, uCab2, uTint; uniform vec3 uSnowLit; uniform mat4 modelMat;
      float seat( vec2 q, float w ){ vec2 a = vec2( abs( abs( q.x ) - .36 ), q.y ); return max( step( a.x, w * smoothstep( .2, .06, a.y ) ), step( length( ( a - vec2( 0., .2 ) ) / vec2( .13, .085 ) ), 1. ) ); }\n` + s.fragmentShader
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { vec3 rd = normalize( vOP - vEye ), p = vOP, lo = vec3( - uCab2.x, uCab.x - .42, uCab.w ), hi = vec3( uCab2.x, uCab.y - .03, uCab.z ), tt = max( ( lo - p ) / rd, ( hi - p ) / rd ); float t = min( tt.x, min( tt.y, tt.z ) ); vec3 h = p + rd * t, amb = uSnowLit; float sideHit = step( tt.x, min( tt.y, tt.z ) );
          vec3 inn = amb * ( tt.y <= min( tt.x, tt.z ) ? ( rd.y > 0. ? .022 : .006 ) : .010 ); float wy = smoothstep( uCab.x + .02, uCab.x + .05, h.y ) * smoothstep( uCab.y - .1, uCab.y - .13, h.y );
          float see = wy * mix( step( tt.z, tt.y ), step( abs( h.z - mix( uCab.z, uCab.w, .45 ) ), .72 ) * step( .05, abs( h.z - uCab2.y + .12 ) ), sideHit );
          if( see > 0. ){ vec3 dw = inverseTransformDirection( normalize( - vViewPosition ), viewMatrix ); dw = normalize( - ( vec4( vViewPosition, 0. ) * viewMatrix ).xyz );
            #ifdef ENVMAP_TYPE_CUBE_UV
              inn = mix( inn, textureCubeUV( envMap, envMapRotation * dw, .2 ).rgb * envMapIntensity * vec3( .5, .54, .55 ) * mix( .45, 1., smoothstep( -.05, .06, dw.y ) ), see );
            #endif
          }
          float dt = ( uCab.x + .015 - p.y ) / rd.y; vec3 dq = p + rd * dt; if( dt > 0. && dt < t && dq.z > uCab.z - .62 ){ inn = amb * .012; t = dt; }
          for( int i = 0; i < 2; i ++ ){ float sz = uCab2.y - float( i ) * .82; if( i == 1 && uCab2.z < .5 ) break; float st = ( sz - p.z ) / rd.z; vec3 q = p + rd * st; if( st > 0. && st < t && abs( q.x ) < uCab2.x && seat( vec2( q.x, q.y - uCab.x ), .24 ) > .5 ){ inn = amb * mix( .008, .026, smoothstep( -.3, .28, q.y - uCab.x ) ); t = st; } }
          { float st = ( uCab2.y + .62 - p.z ) / rd.z; vec3 q = p + rd * st; float r = length( ( q.xy - vec2( .36, uCab.x + .0 ) ) ); if( st > 0. && st < t && abs( r - .165 ) < .016 ) inn = amb * .02; }
          totalEmissiveRadiance += inn * uTint.rgb * ( 1. - gD ) * .9; }`)
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.specularColor = mix( vec3( .075, .08, .085 ) * uTint.a * mix( vec3( 1. ), vec3( .45, .8, 1.7 ), step( 1.5, uTint.a ) ), vec3( .04 ), gD );').replace('uniform mat4 modelMat;', ''); };
  // Black parts: honeycomb where the texture coordinates ask for it, drawn in metres so every grille has the same mesh
  const mesh = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      if( vTag.x > 2. ){ vec2 q = ( abs( vON.x ) > abs( vON.z ) ? vOP.zy : vOP.xy ) / .021, r = vec2( 1., 1.732 ), a = mod( q, r ) - r * .5, b = mod( q - r * .5, r ) - r * .5, gv = dot( a, a ) < dot( b, b ) ? a : b; gv = abs( gv ); float hx = max( dot( gv, vec2( .5, .866 ) ), gv.x ), pw = length( fwidth( q ) ); diffuseColor.rgb = vec3( mix( mix( .0015, .06, smoothstep( .38 - pw, .4 + pw, hx ) ), .012, smoothstep( .4, 1.2, pw ) ) ); roughnessFactor = .45; }`); };
  const metal = c.metal ?? 0.45, Phys = (o) => new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide, ...o }), Std = (o) => new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, ...o });
  const M = {
    paint: fix(fancy ? Phys({ color, metalness: metal, roughness: 0.42 }) : Std({ color, metalness: metal * 0.7, roughness: 0.2 }), fancy ? 'paintF' : 'paint', coat),
    carbon: fix(fancy ? Phys({ color: 0x15171a, metalness: 0.3, roughness: 0.45 }) : Std({ color: 0x15171a, metalness: 0.3, roughness: 0.3 }), fancy ? 'carbonF' : 'carbon', (s) => { s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      { vec2 q = ( abs( vON.y ) > .6 ? vOP.xz : abs( vON.x ) > abs( vON.z ) ? vOP.zy : vOP.xy ) / .012; float pw = length( fwidth( q ) ), w = step( .5, fract( ( floor( q.x ) + floor( q.y ) ) * .25 ) ); w = mix( w, .5, smoothstep( .5, 1.4, pw ) ); diffuseColor.rgb *= mix( .45, 1.9, w ); roughnessFactor = mix( .62, .3, w ); }`); }),
    accent: fix(fancy ? Phys({ color: c.accent || 0x0b0c0e, metalness: 0.3, roughness: 0.4 }) : Std({ color: c.accent || 0x0b0c0e, metalness: 0.3, roughness: 0.2 }), fancy ? 'accentF' : 'accent', coat),
    caliper: fix(new THREE.MeshStandardMaterial({ color: c.sedan || c.cline ? 0x1a4fb0 : 0xc79a12, roughness: 0.35, metalness: 0.1 }), 'cw', null, true),
    glass: fix(Std({ color: 0x050607, metalness: 0, roughness: 0.035 }), 'cglass', clear),
    trim: fix(Std({ color: 0x0b0c0d, roughness: 0.52 }), 'ctrim', mesh),
    chrome: fix(Std({ color: 0xc4c8cc, roughness: 0.16, metalness: 1, map: art.map }), 'chrome'),
    kit: fix(Std({ vertexColors: true, metalness: 0.55, roughness: 0.48 }), 'ckit'),
    head: fix(Std({ color: 0xffffff, map: art.map, emissive: 0xe4edff, emissiveMap: art.glow, emissiveIntensity: 3, roughness: 0.06 }), 'clamp'),
    tail: fix(Std({ color: 0xffffff, map: art.map, emissive: 0xff1a0c, emissiveMap: art.glow, emissiveIntensity: 1, roughness: 0.06 }), 'clamp'),
    wheel: fix(Std({ vertexColors: true, metalness: 0.55, roughness: 0.4 }), 'cw', (s) => { s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'float lm = smoothstep( .018, .06, vColor.r ); float roughnessFactor = mix( .82, .3, lm );').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = .85 * lm;'); }, true),
  };
  const root = new THREE.Group(); root.rotation.order = 'YXZ'; const body = new THREE.Group(), wheels = [], panelsM = []; root.add(body);
  for (const p of ['paint', 'accent', 'carbon', 'glass', 'trim', 'chrome', 'head', 'tail']) { if (!g[p]) continue; const m = new THREE.Mesh(g[p], M[p]); m.userData.p = p; m.receiveShadow = p === 'paint'; m.userData.src = g[p]; body.add(m); panelsM.push(m); }
  for (const z of [c.wb / 2 + c.off, -c.wb / 2 + c.off]) for (const s of [1, -1]) {
    const st = new THREE.Group(), sp = new THREE.Group(), m = new THREE.Mesh(gw.wheel, M.wheel); if (s < 0) m.rotation.y = Math.PI;
    sp.add(m); st.add(sp); if (hi) { const q = new THREE.Mesh(gw.caliper, M.caliper); if (s < 0) q.scale.x = -1; st.add(q); } st.position.set(s * (c.W / 2 - c.tw / 2 - 0.02), c.R, z); st.userData = { spin: sp, front: z > 0, base: c.R, s, z }; root.add(st); wheels.push(st);
  }
  root.traverse((o) => { if (o.isMesh) o.renderOrder = player ? -3 : -2; }); body.add(shade(c, held));
  const self = { ride: c.ride || 0, uni, kitMesh: null, dead: {}, flaps: {}, events: [], marks: [], get level() { return levelOf(this); }, flutter(v, dt) { return flutter(this, v, dt); }, replay(L) { for (const q of L) dent(this, ...q); for (const { out } of this.loose) for (const [g] of out) g.dispose(); this.loose.length = this.events.length = 0; }, spec: c, root, body, wheels, M, panels: panelsM, damage: 0, worst: 0, zones: { front: 0, rear: 0, left: 0, right: 0 }, gone: new Set(), loose: [], vx: 0, vz: 0, dent(...a) { return dent(this, ...a); }, flip: 0, sag: null, guts: null, smash(z) { smash(this, z); },
    // distant cars swap to a lighter mesh; dented panels keep their own
    far(on) { if (on === !!this.isFar) return; this.isFar = on; const l = take('L', gkOf(c), () => buildCar(c, 0), held); for (const m of panelsM) if (!m.userData.own) { if (l[m.userData.p]) m.geometry = on ? l[m.userData.p] : m.userData.src; } for (const w of wheels) w.userData.spin.children[0].geometry = on ? gw.far : gw.wheel; },
    // paint, finish, window tint, lettering and lamp colour change on the car as it stands
    dress(n) { const s = n.skin || PLAIN_SKIN, F = FIN[s.finish] || FIN[0], P = M.paint, was = P.clearcoat; self.spec = n; self.ride = n.ride || 0; if (n.paint !== undefined) P.color.set(n.paint); if (s.finish === 5) P.color.lerp(WHITE, 0.25); P.metalness = s.finish ? F[0] : metal * (fancy ? 1 : 0.7); P.roughness = fancy ? F[1] : F[1] * 0.5; if (fancy) { P.clearcoat = F[2]; P.clearcoatRoughness = F[3]; if ((was > 0) !== (F[2] > 0)) P.needsUpdate = true; } uni.uPearl.value = s.finish === 2 ? 0.8 : 0; uni.uInk.value.set(s.ink); uni.uTint.value.fromArray(TINTS[s.tint] || TINTS[0]); M.glass.color.setHex(s.tint === 3 ? 0x010101 : 0x050607); M.head.emissive.setHex((BEAM[s.beam] || BEAM[0])[1]); uni.uNum.value.set(...(s.livery === 3 ? numAt(n) : [0, 0])); const k = 'M' + sheet(n); if (!held.has(k)) uni.tPan.value = take('M', sheet(n), () => panels(n), held); },
    repair() { clean(this); this.squash = null; body.scale.set(1, 1, 1); this.dead = {}; this.flip = 0; this.sag = null; if (this.guts) { this.guts.removeFromParent(); this.guts = null; } for (const w of wheels) w.visible = true; body.position.y = this.ride; this.damage = this.worst = 0; this.loose.length = 0; this.gone.clear(); for (const k in this.zones) this.zones[k] = 0; for (const m of panelsM) if (m.userData.own) { m.geometry.dispose(); m.geometry = m.userData.src; m.userData.own = false; } }, dispose() { cars.delete(this); this.repair(); if (this.cabin) this.cabin.dispose(); for (const m in M) M[m].dispose(); root.removeFromParent(); release(held); } }; if (c.skin) self.dress(c); body.position.y = self.ride; cars.add(self); return self;
}
