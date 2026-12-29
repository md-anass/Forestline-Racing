// What each car is mechanically. The physics reads only these numbers, and the figures shown in the garage are
// worked out from them, so what a car is said to do and what it does cannot drift apart.
//
// mass kg | wf weight on the front axle | cg height of the centre of mass, m | spin yaw inertia, 1 = weight evenly spread
// torque [[rpm, Nm], ...] at full throttle, ending at the rev limit | idle rpm | ie engine and flywheel inertia, kg m2
// gears, final: ratios | eff share of engine power that reaches the tyres | shift seconds without drive per change
// awd share of torque to the front axle: 0 rear drive, 1 front drive | lsd how firmly an axle's wheels are held together
// cda drag area, m2 | cla downforce area, m2 | crr rolling resistance
// fr, rr ride frequency front and rear, Hz | damp damping ratio | arb anti-roll bars [front, rear]
// grip tyre friction on asphalt | ice grip on ice against a normal tyre | drift how willing the rear is under power
// brk strongest braking the brakes can ask for, g | bias share of it at the front
export const SPECS = {
  kestrel: { engine: '4.6 V8', mass: 1480, wf: 0.42, cg: 0.43, spin: 0.94, torque: [[1000, 320], [2500, 420], [4000, 490], [6000, 545], [7500, 520], [8500, 480], [9000, 430]], idle: 1000, ie: 0.13,
    gears: [3.08, 2.19, 1.63, 1.29, 1.03, 0.84, 0.69], final: 4.44, eff: 0.88, shift: 0.07, awd: 0.3, lsd: 0.5, cda: 0.68, cla: 0.7, crr: 0.013, fr: 2.05, rr: 2.2, damp: 0.75, arb: [28, 22], grip: 1.16, ice: 0.9, drift: 0.9, brk: 1.62, bias: 0.58 },
  nordwind: { engine: '3.8 flat-six twin-turbo', mass: 1640, wf: 0.39, cg: 0.46, spin: 1.04, torque: [[1000, 350], [2000, 680], [2500, 750], [4500, 750], [6000, 680], [6750, 610], [7200, 500]], idle: 850, ie: 0.16,
    gears: [3.91, 2.29, 1.58, 1.18, 0.94, 0.79, 0.62], final: 3.44, eff: 0.86, shift: 0.06, awd: 0.36, lsd: 0.5, cda: 0.69, cla: 0.6, crr: 0.013, fr: 1.9, rr: 2.1, damp: 0.75, arb: [30, 20], grip: 1.13, ice: 1.05, drift: 0.8, brk: 1.62, bias: 0.54 },
  corsair: { engine: '5.9 V12', mass: 1720, wf: 0.48, cg: 0.47, spin: 1.02, torque: [[1000, 350], [2500, 470], [4000, 540], [5500, 575], [7000, 555], [8000, 505], [8400, 440]], idle: 900, ie: 0.2,
    gears: [3.15, 2.18, 1.57, 1.19, 0.94, 0.76, 0.62], final: 4.18, eff: 0.9, shift: 0.1, awd: 0, lsd: 0.45, cda: 0.7, cla: 0.35, crr: 0.013, fr: 1.75, rr: 1.85, damp: 0.72, arb: [28, 20], grip: 1.08, ice: 0.85, drift: 1.15, brk: 1.54, bias: 0.6 },
  meridian: { engine: '3.0 V6 turbo', mass: 1720, wf: 0.61, cg: 0.54, spin: 1.04, torque: [[1000, 250], [1800, 450], [4500, 450], [5500, 415], [6300, 360], [6800, 290]], idle: 750, ie: 0.18,
    gears: [3.95, 2.3, 1.55, 1.16, 0.88, 0.69, 0.56], final: 3.3, eff: 0.92, shift: 0.18, awd: 1, lsd: 0.3, cda: 0.68, cla: 0.05, crr: 0.012, fr: 1.45, rr: 1.55, damp: 0.68, arb: [22, 26], grip: 0.98, ice: 1.05, drift: 0.85, brk: 1.34, bias: 0.68 },
  halden: { engine: '6.2 V8', mass: 1890, wf: 0.53, cg: 0.54, spin: 1.05, torque: [[1000, 400], [2500, 520], [4200, 590], [5200, 570], [6000, 530], [6500, 450]], idle: 700, ie: 0.26,
    gears: [2.97, 2.07, 1.43, 1.0, 0.76, 0.6], final: 3.7, eff: 0.9, shift: 0.2, awd: 0, lsd: 0.35, cda: 0.82, cla: 0.1, crr: 0.014, fr: 1.5, rr: 1.55, damp: 0.65, arb: [24, 16], grip: 1.0, ice: 0.9, drift: 1.2, brk: 1.37, bias: 0.63 },
  varg: { engine: '2.5 flat-four turbo', mass: 1520, wf: 0.57, cg: 0.52, spin: 0.98, torque: [[1000, 200], [2500, 400], [3500, 440], [5000, 420], [6500, 340], [7200, 260]], idle: 900, ie: 0.13,
    gears: [3.6, 2.38, 1.74, 1.32, 1.03, 0.82], final: 4.1, eff: 0.85, shift: 0.12, awd: 0.48, lsd: 0.6, cda: 0.79, cla: 0.45, crr: 0.015, fr: 1.7, rr: 1.75, damp: 0.72, arb: [20, 24], grip: 1.03, ice: 1.4, drift: 0.95, brk: 1.42, bias: 0.6 },
  aurelion: { engine: '8.0 W16 quad-turbo', mass: 1995, wf: 0.44, cg: 0.45, spin: 0.98, torque: [[1000, 700], [2000, 1500], [6000, 1500], [6700, 1420], [7000, 1200]], idle: 800, ie: 0.45,
    gears: [2.9, 1.95, 1.42, 1.1, 0.88, 0.72, 0.58], final: 3.55, eff: 0.85, shift: 0.07, awd: 0.4, lsd: 0.6, cda: 0.76, cla: 0.8, crr: 0.014, fr: 2.05, rr: 2.2, damp: 0.78, arb: [32, 26], grip: 1.18, ice: 1.0, drift: 0.8, brk: 1.68, bias: 0.57 },
  njord: { engine: '4.0 V8 twin-turbo hybrid', mass: 1560, wf: 0.43, cg: 0.41, spin: 0.94, torque: [[500, 1100], [3000, 1280], [5500, 1280], [7000, 1200], [8250, 1080], [8500, 880]], idle: 1000, ie: 0.2,
    gears: [2.95, 2.05, 1.55, 1.22, 0.98, 0.8, 0.66], final: 3.7, eff: 0.88, shift: 0.04, awd: 0.36, lsd: 0.6, cda: 0.74, cla: 1.5, crr: 0.014, fr: 2.4, rr: 2.55, damp: 0.8, arb: [34, 28], grip: 1.22, ice: 0.86, drift: 0.85, brk: 1.80, bias: 0.57 },
  rossano: { engine: '3.9 V8 twin-turbo', mass: 1500, wf: 0.41, cg: 0.43, spin: 0.94, torque: [[1000, 350], [2000, 640], [3250, 770], [5500, 770], [7000, 680], [8000, 610], [8200, 480]], idle: 900, ie: 0.15,
    gears: [3.08, 2.19, 1.63, 1.29, 1.03, 0.84, 0.67], final: 3.95, eff: 0.91, shift: 0.05, awd: 0, lsd: 0.55, cda: 0.76, cla: 1.1, crr: 0.013, fr: 2.15, rr: 2.3, damp: 0.76, arb: [28, 22], grip: 1.19, ice: 0.88, drift: 1.05, brk: 1.68, bias: 0.57 },
  torrente: { engine: '6.5 V12', mass: 1690, wf: 0.43, cg: 0.43, spin: 0.98, torque: [[1000, 420], [3000, 580], [5500, 700], [6750, 720], [8000, 680], [8500, 645], [8700, 560]], idle: 1000, ie: 0.2,
    gears: [3.1, 2.2, 1.65, 1.3, 1.04, 0.85, 0.69], final: 3.9, eff: 0.86, shift: 0.09, awd: 0.36, lsd: 0.55, cda: 0.76, cla: 0.9, crr: 0.014, fr: 2.15, rr: 2.25, damp: 0.76, arb: [30, 24], grip: 1.17, ice: 0.95, drift: 0.9, brk: 1.66, bias: 0.58 },
  valken: { engine: '4.0 V8 twin-turbo', mass: 1600, wf: 0.47, cg: 0.46, spin: 0.98, torque: [[1000, 300], [1900, 640], [2100, 700], [5500, 700], [6250, 650], [7000, 540]], idle: 800, ie: 0.17,
    gears: [3.4, 2.19, 1.63, 1.29, 1.03, 0.84, 0.68], final: 3.45, eff: 0.9, shift: 0.09, awd: 0, lsd: 0.5, cda: 0.8, cla: 1.2, crr: 0.013, fr: 2.0, rr: 2.05, damp: 0.75, arb: [28, 20], grip: 1.14, ice: 0.85, drift: 1.12, brk: 1.62, bias: 0.6 },
  brenner: { engine: '4.0 V8 twin-turbo', mass: 1880, wf: 0.54, cg: 0.53, spin: 1.04, torque: [[1000, 340], [1800, 680], [5500, 680], [6000, 630], [6800, 540], [7200, 440]], idle: 750, ie: 0.2,
    gears: [4.2, 2.6, 1.75, 1.32, 1.02, 0.82, 0.66], final: 3.2, eff: 0.86, shift: 0.12, awd: 0.38, lsd: 0.45, cda: 0.75, cla: 0.12, crr: 0.013, fr: 1.65, rr: 1.7, damp: 0.7, arb: [26, 22], grip: 1.09, ice: 1.1, drift: 1.05, brk: 1.50, bias: 0.61 },
  // ---- added in Phase 2.8
  ravager: { engine: '6.2 V8 supercharged', mass: 2010, wf: 0.57, cg: 0.55, spin: 1.06, torque: [[1000, 480], [2000, 700], [4000, 880], [4800, 881], [6000, 820], [6400, 700]], idle: 700, ie: 0.3,
    gears: [4.71, 3.14, 2.1, 1.67, 1.29, 1.0, 0.84, 0.67], final: 2.62, eff: 0.88, shift: 0.14, awd: 0, lsd: 0.4, cda: 0.84, cla: 0.1, crr: 0.014, fr: 1.6, rr: 1.55, damp: 0.72, arb: [28, 13], grip: 1.02, ice: 0.88, drift: 1.25, brk: 1.42, bias: 0.63 },
  dominion: { engine: '7.0 V8 big-block', mass: 1760, wf: 0.57, cg: 0.55, spin: 1.05, torque: [[1000, 480], [2200, 600], [3200, 660], [4000, 650], [5000, 560], [5800, 430]], idle: 750, ie: 0.32,
    gears: [2.66, 1.91, 1.39, 1.0], final: 3.54, eff: 0.86, shift: 0.28, awd: 0, lsd: 0.25, cda: 0.95, cla: 0, crr: 0.016, fr: 1.45, rr: 1.4, damp: 0.66, arb: [20, 7], grip: 0.96, ice: 0.85, drift: 1.28, brk: 1.2, bias: 0.65 },
  calder: { engine: '5.5 V8 flat-plane', mass: 1560, wf: 0.4, cg: 0.44, spin: 0.95, torque: [[1000, 320], [2500, 440], [4500, 560], [6300, 623], [7500, 600], [8400, 565], [8600, 480]], idle: 900, ie: 0.13,
    gears: [2.91, 1.96, 1.45, 1.13, 0.91, 0.74, 0.6], final: 4.7, eff: 0.9, shift: 0.06, awd: 0, lsd: 0.55, cda: 0.74, cla: 0.9, crr: 0.013, fr: 2.05, rr: 2.2, damp: 0.76, arb: [27, 21], grip: 1.16, ice: 0.86, drift: 1.0, brk: 1.64, bias: 0.57 },
  regent: { engine: '6.2 V8 supercharged', mass: 1870, wf: 0.53, cg: 0.52, spin: 1.03, torque: [[1000, 480], [2000, 760], [3600, 893], [5000, 850], [6400, 740], [6600, 620]], idle: 700, ie: 0.27,
    gears: [4.7, 2.99, 2.15, 1.77, 1.52, 1.28, 1.0, 0.85, 0.69], final: 2.85, eff: 0.89, shift: 0.1, awd: 0, lsd: 0.5, cda: 0.78, cla: 0.25, crr: 0.013, fr: 1.7, rr: 1.75, damp: 0.75, arb: [27, 18], grip: 1.08, ice: 0.95, drift: 1.1, brk: 1.52, bias: 0.61 },
  saetta: { engine: '5.2 V10', mass: 1540, wf: 0.43, cg: 0.43, spin: 0.95, torque: [[1000, 320], [3000, 460], [5000, 540], [6500, 565], [8000, 545], [8700, 460]], idle: 950, ie: 0.15,
    gears: [3.1, 2.19, 1.63, 1.29, 1.03, 0.84, 0.69], final: 4.35, eff: 0.87, shift: 0.06, awd: 0.32, lsd: 0.55, cda: 0.72, cla: 0.8, crr: 0.013, fr: 2.1, rr: 2.25, damp: 0.76, arb: [28, 23], grip: 1.16, ice: 0.94, drift: 0.95, brk: 1.64, bias: 0.57 },
  volanta: { engine: '4.0 V8 twin-turbo hybrid', mass: 1620, wf: 0.45, cg: 0.42, spin: 0.95, torque: [[500, 780], [2500, 980], [6000, 1000], [7500, 920], [8000, 760]], idle: 950, ie: 0.18,
    gears: [3.08, 2.19, 1.63, 1.29, 1.05, 0.87, 0.7], final: 3.85, eff: 0.88, shift: 0.05, awd: 0.3, lsd: 0.6, cda: 0.74, cla: 1.2, crr: 0.013, fr: 2.25, rr: 2.4, damp: 0.78, arb: [31, 25], grip: 1.19, ice: 0.9, drift: 0.9, brk: 1.72, bias: 0.57 },
  ardent: { engine: '4.0 V8 twin-turbo', mass: 1340, wf: 0.42, cg: 0.41, spin: 0.92, torque: [[1000, 330], [2200, 600], [3500, 780], [6500, 770], [7500, 720], [8200, 580]], idle: 900, ie: 0.13,
    gears: [3.05, 2.17, 1.61, 1.28, 1.02, 0.84, 0.68], final: 4.1, eff: 0.9, shift: 0.05, awd: 0, lsd: 0.45, cda: 0.82, cla: 1.6, crr: 0.014, fr: 2.35, rr: 2.5, damp: 0.79, arb: [30, 24], grip: 1.18, ice: 0.8, drift: 0.95, brk: 1.78, bias: 0.57 },
  cup: { engine: '4.0 flat-six', mass: 1430, wf: 0.39, cg: 0.44, spin: 1.0, torque: [[1000, 280], [3000, 390], [5000, 450], [6300, 465], [8500, 430], [9000, 370]], idle: 900, ie: 0.12,
    gears: [3.75, 2.38, 1.72, 1.34, 1.11, 0.96, 0.84], final: 3.97, eff: 0.92, shift: 0.05, awd: 0, lsd: 0.55, cda: 0.84, cla: 1.7, crr: 0.014, fr: 2.3, rr: 2.5, damp: 0.79, arb: [32, 22], grip: 1.2, ice: 0.82, drift: 0.9, brk: 1.74, bias: 0.54 },
  raiden: { engine: '3.8 V6 twin-turbo', mass: 1760, wf: 0.54, cg: 0.49, spin: 1.0, torque: [[1000, 300], [2200, 580], [3300, 633], [5800, 628], [6800, 560], [7100, 460]], idle: 800, ie: 0.17,
    gears: [4.06, 2.3, 1.59, 1.25, 1.0, 0.8], final: 3.7, eff: 0.86, shift: 0.1, awd: 0.4, lsd: 0.55, cda: 0.73, cla: 0.4, crr: 0.013, fr: 1.9, rr: 1.95, damp: 0.74, arb: [27, 23], grip: 1.12, ice: 1.1, drift: 0.98, brk: 1.56, bias: 0.6 },
  akari: { engine: '3.0 straight-six twin-turbo', mass: 1520, wf: 0.52, cg: 0.48, spin: 1.0, torque: [[1000, 220], [2000, 400], [3000, 470], [4500, 480], [5600, 440], [6800, 330]], idle: 750, ie: 0.17,
    gears: [3.83, 2.36, 1.69, 1.31, 1.0, 0.79], final: 3.27, eff: 0.9, shift: 0.16, awd: 0, lsd: 0.4, cda: 0.66, cla: 0.2, crr: 0.013, fr: 1.65, rr: 1.7, damp: 0.7, arb: [23, 17], grip: 1.04, ice: 0.92, drift: 1.18, brk: 1.44, bias: 0.61 },
  brennerc: { engine: '3.0 straight-six twin-turbo', mass: 1725, wf: 0.52, cg: 0.49, spin: 1.0, torque: [[1000, 320], [2600, 650], [5900, 650], [6250, 615], [7200, 460]], idle: 750, ie: 0.17,
    gears: [4.7, 3.13, 2.1, 1.67, 1.29, 1.0, 0.82, 0.64], final: 3.15, eff: 0.9, shift: 0.09, awd: 0, lsd: 0.5, cda: 0.76, cla: 0.35, crr: 0.013, fr: 1.85, rr: 1.9, damp: 0.74, arb: [27, 20], grip: 1.12, ice: 0.92, drift: 1.12, brk: 1.56, bias: 0.6 },
  eisen: { engine: '1.6 V6 turbo hybrid', mass: 1690, wf: 0.46, cg: 0.4, spin: 0.92, torque: [[500, 700], [4000, 820], [8000, 830], [10000, 760], [11000, 620]], idle: 1200, ie: 0.09,
    gears: [3.4, 2.5, 1.95, 1.56, 1.28, 1.07, 0.92], final: 4.2, eff: 0.88, shift: 0.05, awd: 0.35, lsd: 0.6, cda: 0.88, cla: 2.3, crr: 0.015, fr: 2.55, rr: 2.65, damp: 0.82, arb: [34, 28], grip: 1.24, ice: 0.8, drift: 0.85, brk: 1.86, bias: 0.57 },
  lindau: { engine: '2.5 five-cylinder turbo', mass: 1570, wf: 0.59, cg: 0.52, spin: 1.0, torque: [[1000, 250], [2200, 500], [5600, 500], [6500, 425], [7000, 340]], idle: 800, ie: 0.15,
    gears: [3.56, 2.34, 1.65, 1.24, 0.97, 0.78, 0.64], final: 4.05, eff: 0.86, shift: 0.08, awd: 0.5, lsd: 0.45, cda: 0.74, cla: 0.15, crr: 0.013, fr: 1.75, rr: 1.8, damp: 0.72, arb: [23, 24], grip: 1.07, ice: 1.15, drift: 0.88, brk: 1.48, bias: 0.62 },
};
// What each engine is, apart from its torque curve. The workshop needs this to know what fits where and what may be bolted on; the sound is built from it too.
// cyl cylinders | lay how they stand: i in line, v, w, flat | kg weight of the whole unit | asp breathing: na, turbo, twin, quad, sc supercharger | pb factory boost, bar | hyb electric motors built in
// at where it sits: front, mid, rear, cross (sideways over the driven front wheels) | bay the longest engine that fits: 1 four or five in line or flat four, 2 six, 3 V8, 4 V10 or V12, 5 W16
const U = (cyl, lay, kg, at, bay, asp = 'na', pb = 0, hyb = 0) => ({ cyl, lay, kg, at, bay, asp, pb, hyb });
export const UNITS = {
  kestrel: U(8, 'v', 195, 'mid', 3), nordwind: U(6, 'flat', 230, 'rear', 2, 'twin', 1), corsair: U(12, 'v', 260, 'front', 4), meridian: U(6, 'v', 185, 'cross', 2, 'turbo', 1), halden: U(8, 'v', 215, 'front', 3), varg: U(4, 'flat', 150, 'front', 2, 'turbo', 1),
  aurelion: U(16, 'w', 420, 'mid', 5, 'quad', 1), njord: U(8, 'v', 200, 'mid', 3, 'twin', 1, 1), rossano: U(8, 'v', 200, 'mid', 3, 'twin', 1), torrente: U(12, 'v', 235, 'mid', 4), valken: U(8, 'v', 210, 'front', 4, 'twin', 1), brenner: U(8, 'v', 220, 'front', 3, 'twin', 1),
  ravager: U(8, 'v', 275, 'front', 4, 'sc', 0.75), dominion: U(8, 'v', 290, 'front', 4), calder: U(8, 'v', 200, 'mid', 3), regent: U(8, 'v', 260, 'front', 3, 'sc', 0.65), saetta: U(10, 'v', 215, 'mid', 4), volanta: U(8, 'v', 205, 'mid', 3, 'twin', 1, 1), ardent: U(8, 'v', 190, 'mid', 3, 'twin', 1),
  cup: U(6, 'flat', 190, 'rear', 2), raiden: U(6, 'v', 205, 'front', 3, 'twin', 1), akari: U(6, 'i', 210, 'front', 3, 'twin', 1), brennerc: U(6, 'i', 195, 'front', 3, 'twin', 1), eisen: U(6, 'v', 180, 'mid', 2, 'turbo', 1, 1), lindau: U(5, 'i', 160, 'front', 2, 'turbo', 1),
};
