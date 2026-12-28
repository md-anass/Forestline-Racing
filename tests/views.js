// Fixed viewpoints for comparing the look and the drawing cost of two builds. Load after playtest.js (add a script tag
// from the console). Cars are driven to each spot by the same seeded pilot, so two builds with the same physics show the
// same moment. views.shoot(name) returns a JPEG data URL; views.cost() times whole frames at the same spots.
(() => {
  const V = (window.views = {}), T = window.playtest, g = window.game, G = g.G;
  // name: [event, seconds driven, time of day, fixed camera or null for the chase camera]. Camera: right, up, forward of the car, then the point looked at, then field of view
  const L = V.list = {
    city: ['city', 5, 'dawn'], cityStreet: ['city', 14, 'noon'], cityNight: ['city', 9, 'night'], cityDusk: ['city', 20, 'dusk'],
    loop: ['loop', 12, 'dawn'], loopLake: ['loop', 40, 'noon'], loopHill: ['loop', 75, 'noon'], loopDusk: ['loop', 100, 'dusk'],
    forest: ['forest', 10, 'dawn'], forestDeep: ['forest', 34, 'noon'], forestNight: ['forest', 22, 'night'],
    ice: ['ice', 12, 'dawn'], iceNoon: ['ice', 30, 'noon'], arena: ['demo', 5, 'noon'],
    carFront: ['trial', 9, 'noon', [2.6, 1.15, 4.6, 0, 0.55, 0.2, 38]], carRear: ['trial', 9, 'noon', [-2.6, 1.25, -4.7, 0, 0.55, 0, 38]], carWheel: ['trial', 9, 'dawn', [3.1, 0.6, 1.9, 0.7, 0.42, 1.1, 32]], carNight: ['trial', 9, 'night', [2.8, 1.1, 5.2, 0, 0.5, 0, 38]],
    water: ['ice', 30, 'noon', [0, 9, -30, 0, 0, 60, 50]], vista: ['loop', 75, 'noon', [0, 45, -30, 0, 20, 300, 55]],
  };
  let clock = performance.now() + 2e7;
  const eye = (e) => { const p = g.s.player, s = Math.sin(p.yaw), c = Math.cos(p.yaw), at = (r, u, f) => [p.x - c * r + s * f, p.y + u, p.z + s * r + c * f]; G.eye = e ? { p: at(e[0], e[1], e[2]), t: at(e[3], e[4], e[5]), f: e[6] } : null; };
  V.go = (name, car = 0) => { const [ev, sec, time, e] = L[name]; G.eye = null; g.setTime(time); g.setCar(car); document.querySelector('[data-gb=auto]')?.click(); T.run(ev, sec); G.lock = 1; g.scaleTo(1); G.snapCam = true; const f = T.pilot && g.s.race ? T.pilot(0.9) : null; G.auto = f || (() => ({ th: 0.5, br: 0, st: 0, hb: false })); for (let i = 0; i < 14; i++) { if (e) eye(e); V.frame(); } };
  V.frame = () => g.frame((clock += 16.7), true);
  V.grab = (q = 0.9) => document.querySelector('#view').toDataURL('image/jpeg', q);
  V.shoot = (name, car) => { V.go(name, car); V.frame(); return V.grab(); };
  V.cost = (names, n = 40) => { const out = {}, gl = document.querySelector('#view').getContext('webgl2'), px = new Uint8Array(4); for (const k of names) { V.go(k); const a = []; for (let i = 0; i < n; i++) { const t = performance.now(); V.frame(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); a.push(performance.now() - t); } a.sort((x, y) => x - y); out[k] = +a[n >> 1].toFixed(1); } G.eye = null; G.auto = null; return out; };
})();
