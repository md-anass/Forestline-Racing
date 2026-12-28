// Four-wheel vehicle: each corner has its own spring, damper, ground contact and tyre, so braking dives,
// cornering leans and loads the outside tyres, and grip follows the weight on each wheel.
import { clamp, lerp } from './noise.js';
const G = 9.81, GRIP = [1.08, 0.72, 0.36, 0.5], DRAG = [0, 0.35, 0.1, 0.9], HCG = 0.42, KP = 1.75, KR = 0.52, SAG = 0.07, K = G / SAG / 4, D = 4.6, ARB = 26;
const o = { h: 0, surf: 0, rd: 0 };
export class Vehicle {
  constructor(spec, world) { this.hits = []; this.w = world; this.wh = [0, 1, 2, 3].map(() => ({ h: 0, c: SAG, n: G / 4, surf: 0, x: 0, z: 0, off: 0, slip: 0 })); this.setSpec(spec); this.reset(0, 0, 0); }
  setSpec(s) { this.s = s; this.a = s.wb / 2; this.b = s.wb / 2; this.tr = s.W / 2 - s.tw / 2 - 0.02; }
  reset(x, z, yaw) {
    this.x = x; this.z = z; this.yaw = yaw; this.vx = this.vz = this.vy = this.r = this.steer = 0; this.y = this.w.ground(x, z, o).h; this.surf = o.surf; this.rd = o.rd;
    this.speed = this.braking = this.vF = this.vS = this.slip = this.wspin = this.ax = this.ay = this.vp = this.vr = 0; this.air = false; this.bump = 0; this.gear = 1; this.rpm = 0.2; this.landed = 0; this.wheelRot = 0; this.airT = 0;
    const sy = Math.sin(yaw), cy = Math.cos(yaw); this.wh.forEach((w, i) => { const lz = i < 2 ? this.a : -this.b, lx = i % 2 ? -this.tr : this.tr; w.h = this.w.ground(x + sy * lz + cy * lx, z + cy * lz - sy * lx, o).h; w.c = SAG; w.n = G / 4; w.off = 0; w.slip = 0; });
    const h = this.wh.map((w) => w.h); this.y = (h[0] + h[1] + h[2] + h[3]) / 4; this.pitch = Math.atan((h[0] + h[1] - h[2] - h[3]) / 2 / this.s.wb); this.roll = Math.atan((h[0] + h[2] - h[1] - h[3]) / 2 / (2 * this.tr));
  }
  step(dt, c) {
    const s = this.s, W = this.wh, sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), tr = this.tr, sp0 = Math.sin(this.pitch), sr = Math.sin(this.roll);
    let vF = this.vx * sy + this.vz * cy, vS = this.vx * cy - this.vz * sy; const sp = Math.hypot(vF, vS);
    this.w.ground(this.x, this.z, o); this.surf = o.surf; this.rd = o.rd;
    // ---- suspension
    let up = 0, tp = 0, tl = 0, down = 0;
    for (let i = 0; i < 4; i++) {
      const w = W[i], lz = i < 2 ? this.a : -this.b, lx = i % 2 ? -tr : tr; w.x = this.x + sy * lz + cy * lx; w.z = this.z + cy * lz - sy * lx; this.w.ground(w.x, w.z, o); w.h = o.h; w.surf = o.surf;
      const corner = this.y + lz * sp0 + lx * sr, comp = SAG + w.h - corner, rate = clamp((comp - w.c) / dt, -3, 3); w.c = comp; w.off = clamp(comp - SAG, -0.13, 0.12);
      let f = 0; if (comp > 0) { f = K * comp + D * rate + (comp > 0.16 ? (comp - 0.16) * K * 5 : 0); f = clamp(f, 0, 34); down++; } w.n = f;
    }
    for (const [l, r] of [[0, 1], [2, 3]]) { const q = clamp((W[l].c - W[r].c) * ARB, -4, 4); if (W[l].n > 0 && W[r].n > 0) { const e = clamp(q, -W[l].n, W[r].n); W[l].n += e; W[r].n -= e; } }
    for (let i = 0; i < 4; i++) { const n = W[i].n; up += n; tp += (i < 2 ? this.a : -this.b) * n; tl += (i % 2 ? -tr : tr) * n; }
    const was = this.air; this.air = down === 0; this.airT = this.air ? this.airT + dt : 0;
    if (was && !this.air && this.vy < -2.6) this.landed = Math.min(1, -this.vy / 9);
    // ---- steering: narrower at speed, with a little help catching slides
    const beta = sp > 4 ? Math.atan2(vS, Math.abs(vF)) : 0, lim = lerp(0.62, 0.1, Math.pow(clamp(sp / 62), 0.62)) * (this.surf === 2 ? 1.25 : 1);
    let tgt = clamp(c.steer * lim + clamp(beta, -0.6, 0.6) * (vF > 0 ? 0.62 : 0), -0.66, 0.66);
    // on ice, turning the wheels past the tyre's grip peak only scrubs off speed, so stop there
    if (this.surf === 2 && vF > 1.5) { const path = Math.atan2(vS + this.r * this.a, Math.max(vF, 2.5)); tgt = clamp(tgt, path - 0.24, path + 0.24); } this.steer += clamp(tgt - this.steer, -3.4 * dt, 3.4 * dt);
    const cs = Math.cos(this.steer), ss = Math.sin(this.steer); let ax = 0, ay = 0, ar = 0;
    if (!this.air) {
      const pw = s.acc * Math.min(1, 24 / Math.max(6, Math.abs(vF))) * (1 - Math.pow(clamp(Math.abs(vF) / s.top), 3)); let drive = 0, brake = 0;
      if (c.throttle > 0) { if (vF < -0.5) brake = c.throttle; else drive = c.throttle * pw; }
      if (c.brake > 0) { if (vF > 0.6) brake = c.brake; else if (vF > -11) drive = -c.brake * 5; }
      const roll = clamp(sp / 2.5); // tyres only build side force once the car is rolling
      const tc = 0.92 * (1 - roll) + roll * (this.surf === 2 ? clamp(0.92 - Math.abs(this.steer) * 0.5 - this.slip * 0.35, 0.62, 0.92) : clamp(0.92 - Math.abs(this.steer) * 1.5 - this.slip * 1.3, 0.3, 0.92)), ab = 1 - clamp(Math.abs(this.steer) * 1.6, 0, 0.5), vv = Math.max(Math.abs(vF), 2.5), df = 1 + sp * sp * 0.00006;
      const aF = Math.atan2(vS + this.r * this.a, vv) - this.steer * Math.sign(vF || 1), aR = Math.atan2(vS - this.r * this.b, vv); let capR = 0;
      for (let i = 0; i < 4; i++) {
        const w = W[i], front = i < 2, lz = front ? this.a : -this.b, lx = i % 2 ? -tr : tr;
        const mu = GRIP[w.surf] * s.grip * (w.surf === 2 ? s.ice : 1) * clamp(1.05 - 0.05 * (w.n / (G / 4)), 0.75, 1.03), cap = mu * w.n * df; if (!front) capR += cap;
        let fx = clamp((drive * (front ? s.awd : 1 - s.awd)) / 2, -cap * tc, cap * tc); if (brake) fx = -Math.sign(vF) * brake * cap * (front ? 0.92 : 0.78) * ab;
        if (c.hand && !front) fx = -Math.sign(vF) * Math.min(cap * 0.75, Math.abs(vF) * 3);
        const al = front ? aF : aR, loose = front ? 1 : c.hand ? 0.42 : 1.07 * (1 - 0.13 * (s.drift - 0.8) * (c.throttle > 0 ? 1 : 0));
        const fy = -Math.sin(1.45 * Math.atan(8.5 * al)) * cap * Math.sqrt(Math.max(0.12, 1 - Math.pow(fx / (cap + 0.01), 2) * 0.8)) * loose * (0.08 + 0.92 * roll);
        const X = front ? fx * cs - fy * ss : fx, Y = front ? fy * cs + fx * ss : fy; ax += X; ay += Y; ar += (lz * Y - lx * X) / KP;
        // how hard this tyre is sliding: drives the skid marks, smoke and sound
        w.slip = sp > 2.5 ? clamp((Math.abs(al) - 0.13) * 2.6) + (c.hand && !front && sp > 3 ? 0.75 : 0) + (brake > 0.85 && w.surf === 0 && sp > 6 ? 0.45 : 0) : 0;
      }
      this.wspin = lerp(this.wspin, clamp((Math.abs(drive * (1 - s.awd)) - capR) / 4) * clamp(1.4 - sp / 14) + (c.hand && sp > 4 ? 0.3 : 0), 0.1); W[2].slip += this.wspin * 0.6; W[3].slip += this.wspin * 0.6;
      const tx = ax, ty = ay, gr = clamp((W[0].h + W[1].h - W[2].h - W[3].h) / 2 / s.wb, -0.6, 0.6), bk = clamp((W[0].h + W[2].h - W[1].h - W[3].h) / 2 / (2 * tr), -0.6, 0.6);
      ax -= Math.sign(vF) * Math.min(Math.abs(vF) * 4, 0.12 + DRAG[this.surf] + vF * vF * 0.00012) + G * gr * 0.95; ay -= G * bk * 0.5; if (this.surf === 1) ax -= vF * 0.055; if (this.surf === 3) ax -= vF * Math.abs(vF) * 0.014 + vF * 0.1;
      vF += ax * dt; vS += ay * dt; this.r = (this.r + ar * dt) * Math.exp(-1.5 * dt);
      const slow = clamp(1 - (sp - 1.5) / 4); if (slow > 0) { this.r = lerp(this.r, (vF * Math.tan(this.steer)) / s.wb, slow * Math.min(1, dt * 25)); vS *= Math.exp(-slow * 14 * dt); }
      if (!c.throttle && !c.brake && Math.abs(vF) < 0.4) { vF *= 0.9; vS *= 0.9; this.r *= 0.9; if (Math.abs(vF) < 0.05) vF = 0; }
      // weight transfer: tyre forces act at the ground, the mass sits above it
      tp += HCG * clamp(tx, -11, 11); tl += HCG * clamp(ty, -11, 11);
      this.ax = lerp(this.ax, clamp(ax, -14, 14), 0.06); this.ay = lerp(this.ay, clamp(ay, -14, 14), 0.06); this.slip = sp > 3 ? Math.abs(aR) : 0; this.braking = brake;
      this.vx = vF * sy + vS * cy; this.vz = vF * cy - vS * sy;
    } else { this.slip = 0; for (const w of W) w.slip = 0; this.vp += (clamp(Math.atan2(this.vy, Math.max(10, sp)), -0.3, 0.3) - this.pitch) * 1.6 * dt - this.vp * 1.2 * dt; this.vr += -this.roll * 3 * dt - this.vr * 1.5 * dt; }
    if (up < 5 && this.y - (W[0].h + W[1].h + W[2].h + W[3].h) / 4 < 0.4) this.vy -= 9 * dt; // springs pull the wheels down over small crests
    this.vy += (up - G) * dt; this.y += this.vy * dt; if (!this.air) { this.vp += (tp / KP) * dt; this.vr += (tl / KR) * dt; }
    this.vp = clamp(this.vp, -4, 4); this.vr = clamp(this.vr, -5, 5); this.pitch = clamp(this.pitch + this.vp * dt, -0.7, 0.7); this.roll = clamp(this.roll + this.vr * dt, -0.7, 0.7);
    const base = (W[0].h + W[1].h + W[2].h + W[3].h) / 4; if (this.y < base - 0.16) { this.y = base - 0.16; if (this.vy < 0) this.vy = 0; } // bump stops
    this.vF = vF; this.vS = vS; this.speed = sp; this.yaw += this.r * dt; this.x += this.vx * dt; this.z += this.vz * dt; this.wheelRot += ((vF + this.wspin * 14) / s.R) * dt;
    this.collide(sy, cy);
    const e = this.w.arena ? 0 : Math.hypot(this.x, this.z); if (e > 1960) { this.vx -= (this.x / e) * (e - 1960) * 0.5 * dt; this.vz -= (this.z / e) * (e - 1960) * 0.5 * dt; }
    const f = Math.abs(vF) / s.top * 6.4, gr = vF < -0.5 ? 0 : clamp(Math.floor(f) + 1, 1, 6); this.gear = gr;
    const rp = clamp(0.32 + (f - (gr - 1)) * 0.62 + (gr === 1 ? -0.14 : 0) + this.wspin * 0.35, 0.16, 1); this.rpm = lerp(this.rpm, c.throttle || sp > 2 ? rp : 0.16, Math.min(1, dt * 9));
  }
  collide(sy, cy) {
    for (const q of [1.45, -1.45]) this.w.hit(this.x + sy * q, this.z + cy * q, 0.9, (t, dx, dz, d, R) => {
      if (t.b && this.speed > t.b.need && this.w.smash) { if (this.y > t.y + t.b.k.h) return; const v = this.speed; this.w.smash(t, this, dx / d, dz / d); this.vx *= 1 - t.b.slow; this.vz *= 1 - t.b.slow; if (t.b.k.hard) { const nx = dx / d, nz = dz / d; this.bump = Math.max(this.bump, t.b.k.hard * Math.min(1, v / 26)); this.hits.push([sy * q - nx * 0.95, cy * q - nz * 0.95, nx, nz, v * t.b.k.hard * 0.6, 1]); } return; }
      if (this.y > t.y + (t.type === 2 ? t.s * 0.7 : 6)) return;
      const nx = dx / d, nz = dz / d; this.x += nx * (R - d); this.z += nz * (R - d); const v = this.impulse(nx, nz, q, t.type === 8 ? 0.12 : 0.28, sy, cy); if (v > 1.5) this.hits.push([sy * q - nx * 0.95, cy * q - nz * 0.95, nx, nz, v, 1]);
    });
  }
  impulse(nx, nz, q, rest, sy, cy, rvx = 0, rvz = 0) {
    const vn = (this.vx - rvx) * nx + (this.vz - rvz) * nz; if (vn >= 0) return 0;
    this.vx -= nx * vn * (1 + rest); this.vz -= nz * vn * (1 + rest); const rub = 1 - Math.min(0.04, -vn * 0.012); this.vx *= rub; this.vz *= rub;
    const side = nx * cy - nz * sy; this.r = clamp(this.r + side * q * -vn * 0.09, -3, 3); this.vp += (nx * sy + nz * cy) * -vn * 0.05 * -1; this.vr += side * vn * 0.05; this.bump = Math.max(this.bump, Math.min(1, -vn / 16)); return -vn;
  }
}
