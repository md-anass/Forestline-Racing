// The camera views: where each one stands, what it looks at, and how it follows the car. No page, no input and no renderer in here,
// so tests/cameras.mjs can run it on its own. Everything is worked out from the car's real position, speed and body and from the world around it.
import { Matrix4, Quaternion, Vector3 } from 'three';
import { clamp, lerp, smooth } from './noise.js';

// D: metres behind (or beside) the middle of the car, H: metres above it, f: field of view, k: how much of the speed effect on it, n: nearest distance drawn.
// on: fixed to the bodywork. hide: the car itself is not drawn. jump: slow-motion jumps may take this view over.
export const VIEWS = [
  { id: 'chase', name: 'Chase', D: 5.7, H: 1.75, f: 56, k: 1, n: 0.3, jump: 1 },
  { id: 'close', name: 'Close chase', D: 4.5, H: 1.42, f: 60, k: 1.1, n: 0.3, jump: 1 },
  { id: 'far', name: 'Far chase', D: 8.6, H: 2.9, f: 56, k: 0.9, n: 0.3, jump: 1 },
  { id: 'cockpit', name: 'Driver seat', on: 1, f: 62, k: 0.6, n: 0.06 },
  { id: 'hood', name: 'Bonnet', on: 1, f: 64, k: 0.8, n: 0.08 },
  { id: 'front', name: 'Front bumper', on: 1, hide: 1, f: 68, k: 0.9, n: 0.1 },
  { id: 'rear', name: 'Rear bumper', on: 1, hide: 1, f: 66, k: 0.5, n: 0.1 },
  { id: 'left', name: 'Left side', D: 5.6, H: 1.25, f: 54, k: 0.35, n: 0.3, jump: 1 },
  { id: 'right', name: 'Right side', D: 5.6, H: 1.25, f: 54, k: 0.35, n: 0.3, jump: 1 },
  { id: 'cinema', name: 'Cinematic', D: 7.2, H: 1.7, f: 44, k: 0.35, n: 0.3, jump: 1 },
  { id: 'top', name: 'From above', D: 0, H: 17, f: 50, k: 0.2, n: 1 },
];
export const at = (id) => VIEWS.findIndex((v) => v.id === id);
// What the player can set: [default, least, most, step]. All are saved.
export const SETTINGS = { sense: [1, 0.4, 2, 0.05], follow: [0.5, 0, 1, 0.05], dist: [1, 0.7, 1.6, 0.05], height: [1, 0.6, 1.8, 0.05], fov: [0, -15, 20, 1], shake: [1, 0, 1.5, 0.05], slide: [0.75, 0, 1, 0.05] };
export function tidy(o) { // whatever was saved, made safe to use
  const r = { rush: o?.rush !== false, drift: o?.drift !== false }; for (const k in SETTINGS) { const [d, a, b] = SETTINGS[k], v = o?.[k]; r[k] = Number.isFinite(v) ? clamp(v, a, b) : d; } return r;
}
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const Y = new Vector3(0, 1, 0), EASE = (t) => t * t * t * (t * (t * 6 - 15) + 10), g = {};
// Turning towards an angle: the pull fades out when the target is straight behind, so a car that spins under the camera cannot make it flip from one side to the other
const pull = (e) => (Math.abs(e) < 1.5708 ? e : Math.sign(e) * 1.5708 * Math.sin(Math.abs(e)));

// ---- the car as it is really built
const shapes = new WeakMap(), BIN = 0.1;
// Height of the bodywork along the middle and at the driver's side, read off the finished model, so every car and every body part gets its own camera positions
// the driver's eyes, in the car's own axes
export function eyeOf(c) { const [c0, c1, c2] = c.cabin, seat = c.sedan ? 0.1 : lerp(c1, c2, 0.72); return new Vector3(Math.min(0.36, c.W * 0.19), c.H - 0.155, Math.min(seat + 0.16, c0 - 0.74)); }
export function shape(car) {
  const src = car.panels.find((m) => m.userData.p === 'paint').userData.src; let S = shapes.get(src); if (S) return S; const c = car.spec, hl = c.L / 2, n = Math.ceil(c.L / BIN) + 1, mid = new Float32Array(n).fill(-1), full = new Float32Array(n).fill(-1); let z1 = 0, z0 = 0;
  const put = (T, x, y, z) => { const i = Math.round((z + hl) / BIN); if (i >= 0 && i < n && y > T[i]) T[i] = y; };
  for (const m of car.panels) { const kind = m.userData.p, G = m.userData.src; if (!kind || !G) continue; const P = G.attributes.position.array, body = kind === 'paint' || kind === 'accent' || kind === 'carbon' || kind === 'trim';
    for (let i = 0; i + 8 < P.length; i += 9) for (let q = 0; q < 6; q++) { const a = (q % 3) * 3, b = ((q + 1) % 3) * 3, u = q < 3 ? 0 : 0.5, x = lerp(P[i + a], P[i + b], u), y = lerp(P[i + a + 1], P[i + b + 1], u), z = lerp(P[i + a + 2], P[i + b + 2], u); put(full, x, y, z); if (body && Math.abs(x) < 0.5) put(mid, x, y, z); if (body && y > 0.25 && y < 0.7) { z1 = Math.max(z1, z); z0 = Math.min(z0, z); } } }
  for (const T of [mid, full]) for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) if (T[i] < 0) T[i] = Math.max(T[i - 1] ?? -1, T[i + 1] ?? -1);
  const [c0, c1, c2] = c.cabin, most = (T, a, b) => { let h = 0; for (let i = Math.max(0, Math.floor((a + hl) / BIN)); i <= Math.min(n - 1, Math.ceil((b + hl) / BIN)); i++) h = Math.max(h, T[i]); return h; };
  // bonnet: just ahead of the wipers, high enough to look over whatever stands on the bonnet in front of it
  const hz = Math.min(c0 + 0.1, hl - 0.75), top = most(mid, hz + 0.05, hl);
  S = { full, n, hl, hw: c.W / 2, H: c.H, roof: most(full, c2, c1), eye: eyeOf(c), tip: -0.07 - 0.3 * clamp((c.H - 1.2) / 0.25) * 0.25, hood: new Vector3(0, Math.max(most(mid, hz - 0.1, hz + 0.1), top) + 0.17, hz), front: new Vector3(0, Math.max(0.42, c.low + 0.27), z1 - 0.16), rear: new Vector3(0, Math.max(0.52, c.low + 0.36), z0 + 0.16) };
  shapes.set(src, S); return S;
}
// Is a point, given in the car's own axes, inside the bodywork (with `pad` metres to spare)?
export function inside(S, v, pad = 0.1) { if (Math.abs(v.x) > S.hw + pad || Math.abs(v.z) > S.hl + pad || v.y < -0.3) return false; const i = clamp(Math.round((v.z + S.hl) / BIN), 0, S.n - 1); return v.y < Math.max(S.full[i], S.full[Math.max(0, i - 1)], S.full[Math.min(S.n - 1, i + 1)]) + pad; }

// ---- the world around it
// how far one can go from (x, z) in a direction before a wall, up to `far`. In the race locations everything beyond the barrier's verge counts as a wall.
export function reach(w, x, z, dx, dz, far) {
  const hit = (r) => w.inBuilding(x + dx * r, z + dz * r, 0.5) || (w.track && w.clear ? w.clear(x + dx * r, z + dz * r) > 9.9 : false); if (hit(0)) return far; let a = 0, b = 0; while (b < far) { b = Math.min(far, b + 0.6); if (hit(b)) break; a = b; } if (a >= far) return far;
  for (let i = 0; i < 6; i++) { const m = (a + b) / 2; if (hit(m)) b = m; else a = m; } return a;
}
// the underside of a road that crosses above this point, or 1e9
export function ceiling(w, x, z, y) {
  if (!w.track || !w.cells) return 1e9; const L = w.cells.get(Math.floor(x / 24) * 4096 + Math.floor(z / 24)); let c = 1e9; if (L) for (const i of L) { const h = Math.min(w.h[i], w.h[(i + 1) % w.n]); if (h < y + 5) continue; /* less than that is this road itself, before a drop */ const j = (i + 1) % w.n, a = w.a, X = a[i * 2], Z = a[i * 2 + 1], ex = a[j * 2] - X, ez = a[j * 2 + 1] - Z, t = clamp(((x - X) * ex + (z - Z) * ez) / (ex * ex + ez * ez)); if (Math.hypot(x - X - ex * t, z - Z - ez * t) < 10) c = Math.min(c, h - 1.6); } return c;
}

export class Pose { constructor() { this.p = new Vector3(); this.t = new Vector3(); this.u = new Vector3(0, 1, 0); this.q = new Quaternion(); this.f = 56; this.n = 0.3; } }
const M = new Matrix4(), X1 = new Vector3(1, 0, 0), Z1 = new Vector3(0, 0, 1), v1 = new Vector3(), v2 = new Vector3(), q1 = new Quaternion(), q2 = new Quaternion();
// turn from a point to its target, with `u` as near to the top of the picture as it can be
function aim(o) { return o.q.setFromRotationMatrix(M.lookAt(o.p, o.t, o.u)); }

export class Rig {
  constructor() { this.now = new Pose(); this.view = 0; this.from = { d: new Vector3(), q: new Quaternion(), f: 56, n: 0.3 }; this.t = 1; this.long = 0.5; this.on = false; this.reset(); }
  reset() { this.h = this.hs = this.back = this.lean = this.dip = this.dv = this.ex = this.ez = this.ux = this.uz = this.mx = this.mz = this.head = this.pit = this.rol = this.sp = 0; this.vx = this.vz = null; this.film = 0; this.gap = {}; this.fresh = true; this.fov = null; }
  // Go to another view. The way there starts from wherever the camera is at this moment, also in the middle of an earlier change.
  go(view, p) { if (view === this.view) return; const a = VIEWS[this.view], b = VIEWS[view]; this.view = view; if (this.fresh) return; const o = this.from; o.d.subVectors(this.now.p, v1.set(p.x, p.y, p.z)).applyAxisAngle(Y, -this.h); o.q.copy(q1.setFromAxisAngle(Y, -this.h)).multiply(this.now.q); o.f = this.now.f; o.n = this.now.n; this.t = 0; this.long = a.on && b.on ? 0.55 : a.on || b.on ? 0.65 : Math.abs((b.D || 0) - (a.D || 0)) < 5 && b.id !== 'top' && !/left|right|cinema/.test(b.id + a.id) ? 0.45 : 0.8; this.on = !!(a.on || b.on); }
  get moving() { return this.t < 1; }

  // what the camera feels of the car. dt: time that passed, sim: time the car has really moved on in (both seconds)
  feel(dt, sim, p, o, snap) {
    const sp = p.speed || 0, drift = p.drift || 0, S = o.sense; if (snap || this.vx === null) { const film = this.film; this.reset(); this.film = film; this.h = this.hs = p.yaw; this.vx = p.vx; this.vz = p.vz; this.pit = p.pitch || 0; this.rol = p.roll || 0; this.mx = p.vx; this.mz = p.vz; this.sp = sp; }
    this.sp = lerp(this.sp, sp, 1 - Math.exp(-3 * dt)); // a crash stops the car at once, but not the camera
    // Which way the car travels. Below walking pace, and rolling backwards, that is where its nose points.
    const real = Math.atan2(p.vx, p.vz), slip = wrap(real - p.yaw), known = smooth(2.5, 7, sp) * smooth(-2.5, 2.5, p.vF ?? 1), out = o.drift ? o.slide : 0;
    // Averaged over a second and a half: a car that goes round in circles gets nowhere, and then the views that watch it stop turning with it
    const km = 1 - Math.exp(-dt / 1.6); this.mx = lerp(this.mx, p.vx, km); this.mz = lerp(this.mz, p.vz, km); const way = sp > 1 ? clamp(Math.hypot(this.mx, this.mz) / sp) : 1, steady = smooth(0.62, 0.92, way);
    // chase: towards the direction of travel as far as the player wants it, calmer in a slide
    const want = p.yaw + clamp(slip, -1.15, 1.15) * known * out, rate = 6.2 * S * lerp(1, 0.66 * lerp(0.45, 1, steady), clamp(drift * 3) * (o.drift ? 1 : 0)); this.h = wrap(this.h + pull(wrap(want - this.h)) * (1 - Math.exp(-rate * dt)));
    // side, cinematic and from above: the direction of travel itself, so that the car is seen turning
    const go = p.yaw + slip * smooth(2, 6, sp) * ((p.vF ?? 1) > -1 || drift > 0.2 ? 1 : 0); this.hs = wrap(this.hs + pull(wrap(go - this.hs)) * (1 - Math.exp(-2.6 * S * (sp < 1 ? 0.5 : steady) * dt)));
    this.head = lerp(this.head, clamp(slip, -0.7, 0.7) * known * out * 0.45, 1 - Math.exp(-5 * dt));
    if (dt > 0.001) {
      this.back = lerp(this.back, clamp((p.ax || 0) * 0.075, -0.55, 0.75), 1 - Math.exp(-3.2 * dt)); this.lean = lerp(this.lean, clamp((p.ay || 0) / 11, -1, 1), 1 - Math.exp(-4 * dt));
      for (let h = Math.min(dt, 0.1), n = Math.ceil(h / 0.01), i = 0; i < n; i++) { this.dv += (-110 * this.dip - 15 * this.dv) * (h / n); this.dip = clamp(this.dip + this.dv * (h / n), -0.3, 0.2); }
      this.film += dt;
    }
    // The point the outside cameras hang on follows the car like a damped spring. It is worked out from changes of the car's speed only, so it never stutters, however the physics steps fall into the frames.
    const w = lerp(26, 8, o.follow), dx = p.vx - this.vx, dz = p.vz - this.vz; this.vx = p.vx; this.vz = p.vz; this.ux -= dx; this.uz -= dz; const e = Math.exp(-w * sim), jx = this.ux + w * this.ex, jz = this.uz + w * this.ez; this.ex = (this.ex + jx * sim) * e; this.ez = (this.ez + jz * sim) * e; this.ux = (this.ux - w * jx * sim) * e; this.uz = (this.uz - w * jz * sim) * e;
    const l = Math.hypot(this.ex, this.ez); if (l > 1.1) { this.ex *= 1.1 / l; this.ez *= 1.1 / l; }
    const kr = 1 - Math.exp(-lerp(30, 11, o.follow) * dt); this.pit = lerp(this.pit, p.pitch || 0, kr); this.rol = lerp(this.rol, p.roll || 0, kr);
  }
  // free distance in a direction: gives way at once, comes back slowly
  room(id, w, x, z, a, far, dt, snap) { const r = reach(w, x, z, Math.sin(a), Math.cos(a), far); let k = this.gap[id]; if (k === undefined || snap) k = r; k = r < k ? r : Math.min(r, k + Math.max(1.5, (r - k) * 2.5) * dt); return (this.gap[id] = k); }

  // Where view `i` stands now. back: the player looks behind.
  place(i, out, p, car, w, o, dt, snap, back) {
    let V = VIEWS[i]; if (back) V = V.on ? VIEWS[at(V.id === 'rear' ? 'front' : 'rear')] : V.id === 'close' || V.id === 'far' ? V : VIEWS[0]; const c = car.spec, sp = this.sp, S = shape(car), big = (c.L - 4.6) * 0.5, tall = (c.H - 1.3) * 0.6; out.n = V.n; out.f = V.f + o.fov + (o.rush ? clamp(sp / 80) * 20 * V.k : 0); out.u.copy(Y); out.V = V;
    if (V.on) {
      const L = V.id === 'cockpit' ? S.eye : S[V.id], r = car.root; q1.setFromAxisAngle(Y, p.yaw); q2.setFromAxisAngle(X1, -this.pit); q1.multiply(q2); q2.setFromAxisAngle(Z1, this.rol); q1.multiply(q2); // the car's own attitude, with the hardest knocks taken out
      out.p.copy(L).y += car.body.position.y; out.p.applyQuaternion(r.quaternion).add(r.position); const a = V.id === 'cockpit' ? this.head : V.id === 'rear' ? Math.PI : 0, d = { cockpit: S.tip, hood: -0.06, front: -0.03, rear: -0.05 }[V.id];
      out.t.set(Math.sin(a), d, Math.cos(a)).applyQuaternion(q1).multiplyScalar(10).add(out.p); out.u.set(0, 1, 0).applyQuaternion(q1); aim(out); return out;
    }
    const x = p.x + this.ex, z = p.z + this.ez, D = V.D * o.dist, H = V.H * o.height;
    if (V.id === 'top') { const hi = H * o.dist + sp * 0.16, roof = ceiling(w, p.x, p.z, p.y) - p.y, y = Math.max(3.5, Math.min(hi, roof)); const k = (this.gap.top = this.gap.top === undefined || snap || y < this.gap.top ? y : Math.min(y, this.gap.top + 9 * dt)); out.p.set(x, p.y + k, z); out.t.set(x, p.y, z); out.u.set(Math.sin(this.hs), 0, Math.cos(this.hs)); aim(out); return out; }
    if (V.id === 'left' || V.id === 'right' || V.id === 'cinema') {
      const s = V.id === 'left' ? 1 : -1, F = this.film, film = V.id === 'cinema', sway = Math.sin(F * 0.23) * 0.85 + Math.sin(F * 0.091 + 1) * 0.25, a = film ? this.hs + Math.PI + sway : this.hs + s * 1.76, far = D + big + (film ? 0.9 * Math.sin(F * 0.17 + 2) : 0), r = this.room(V.id, w, x, z, a, far, dt, snap), near = far - r;
      const h = (film ? H + 0.75 * Math.sin(F * 0.13) * o.height : H) + tall + near * 0.75, fx = Math.sin(this.hs), fz = Math.cos(this.hs), on = film ? 2.6 : 0.9; out.p.set(x + Math.sin(a) * r, p.y + h, z + Math.cos(a) * r); const lo = w.ground(out.p.x, out.p.z, g).h + 0.55; out.p.y = this.rise(V.id, Math.max(out.p.y + this.over(p, out.p.x, out.p.z), lo) - p.y, dt, snap) + p.y; if (out.p.y < lo) out.p.y = lo;
      out.p.y = Math.min(out.p.y, Math.max(p.y + 1, ceiling(w, out.p.x, out.p.z, p.y))); out.t.set(p.x + fx * on, p.y + (film ? 0.75 : 0.62) + tall * 0.5, p.z + fz * on); aim(out); return out;
    }
    // chase
    const y = this.h + (back ? Math.PI : 0), slide = o.drift ? clamp(p.drift || 0) * o.slide * 0.8 : 0, far = D + big + sp * 0.012 + this.back + slide, r = this.room(V.id + (back ? 'b' : ''), w, x, z, y + Math.PI, far, dt, snap || back); out.p.set(x - Math.sin(y) * r, 0, z - Math.cos(y) * r);
    const lo = w.ground(out.p.x, out.p.z, g).h + 0.6, h = Math.max(p.y + H + tall + (far - r) * 0.25, lo); out.p.y = Math.max(this.level(V.id, h, dt, snap || back) + this.dip, lo); out.t.set(p.x + this.ex * 0.6 + Math.sin(y) * 4, p.y + 0.95 + this.dip * 0.4, p.z + this.ez * 0.6 + Math.cos(y) * 4); out.f += this.back * 3; aim(out); return out;
  }
  level(id, h, dt, snap) { const k = 'y' + id; let v = this.gap[k]; v = v === undefined || snap || Math.abs(v - h) > 6 ? h : lerp(v, h, 1 - Math.exp(-8 * dt)); return (this.gap[k] = v); }
  rise(id, h, dt, snap) { const k = 'h' + id; let v = this.gap[k]; v = v === undefined || snap ? h : lerp(v, h, 1 - Math.exp(-5 * dt)); return (this.gap[k] = v); }

  // how much higher to stand so that a car between the camera and the player's car is looked over
  over(p, x, z) { let k = 0; const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz) || 1; if (this.cars) for (const c of this.cars) { const ex = c.x - p.x, ez = c.z - p.z, s = (ex * dx + ez * dz) / l, d = Math.abs(ex * dz - ez * dx) / l; if (Math.abs((c.y ?? p.y) - p.y) < 2.5) k = Math.max(k, smooth(1, 1.9, s) * (1 - smooth(l + 2, l + 3.5, s)) * (1 - smooth(2.2, 3.6, d))); } return k * 2.2; }

  // One frame. Leaves the finished camera in `now`. opt: tidy() settings. Returns it.
  step(dt, sim, p, car, w, opt, { snap = false, back = false, cars = null } = {}) { this.cars = cars;
    snap = snap || this.fresh; if (snap) this.t = 1; this.feel(dt, sim, p, opt, snap); const N = this.now; this.place(this.view, N, p, car, w, opt, dt, snap, back); this.fresh = false;
    if (!back) { this.fov = this.fov === null || snap || this.t < 1 ? N.f : lerp(this.fov, N.f, 1 - Math.exp(-3 * dt)); N.f = this.fov; }
    if (this.t < 1 && !back) { this.t = Math.min(1, this.t + dt / this.long); const e = EASE(this.t), F = this.from, a = v1.copy(F.d).applyAxisAngle(Y, this.h), b = v2.set(N.p.x - p.x, N.p.y - p.y, N.p.z - p.z);
      if (this.on) { const up = Math.sin(Math.PI * e) * Math.min(1.1, a.distanceTo(b) * 0.28); a.lerp(b, e); a.y += up; } // over the car, not through it
      else { // round the car, not through it
        const ra = Math.hypot(a.x, a.z), rb = Math.hypot(b.x, b.z), rear = this.h + Math.PI, A = ra < 0.5 ? (rb < 0.5 ? rear : Math.atan2(b.x, b.z)) : Math.atan2(a.x, a.z), B = rb < 0.5 ? A : Math.atan2(b.x, b.z); let d = wrap(B - A); if (Math.abs(d) > 2.4 && Math.abs(wrap(A + d / 2 - rear)) > 1.6) d -= Math.sign(d) * Math.PI * 2; const r = lerp(ra, rb, e), k = A + d * e; a.set(Math.sin(k) * r, lerp(a.y, b.y, e), Math.cos(k) * r); }
      N.p.set(p.x + a.x, p.y + a.y, p.z + a.z); const lo = w.ground(N.p.x, N.p.z, g).h + 0.35; if (N.p.y < lo) N.p.y = lo; q1.setFromAxisAngle(Y, this.h).multiply(F.q); N.q.copy(q1.slerp(N.q, e)); N.f = lerp(F.f, N.f, e); N.n = Math.min(F.n, N.n);
    }
    return N;
  }
}
