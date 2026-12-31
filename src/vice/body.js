// The person on foot with Jolt Physics (jolt-physics, MIT, Jorrit Rouwe): the same rules as walker.js, but Jolt carries the body: walls, kerbs, steps, cars, and a body that falls limb by limb when it is knocked over.
import { clamp } from '../noise.js';
import { SEA } from './plan.js';
import { Walker, STEP } from './walker.js';

const R = 0.3, H = 1.8, PAD = 0.02, N = 64, CELL = 0.3, HALF = ((N - 1) * CELL) / 2, FAR = HALF - 1.2, L = [];
// limbs of a standing person: name, parent, half length, radius, centre x y z, mass, joint x y z, kind, least and greatest bend. +z is ahead, +x the left
export const LIMBS = [
  ['hips', -1, 0.07, 0.13, 0, 0.98, 0, 14], ['chest', 0, 0.13, 0.15, 0, 1.3, 0, 26, 0, 1.12, 0, 'cone', 0.5], ['head', 1, 0.04, 0.1, 0, 1.66, 0, 5, 0, 1.52, 0, 'cone', 0.6],
  ['armL', 1, 0.12, 0.05, 0.22, 1.3, 0, 2.4, 0.22, 1.46, 0, 'cone', 1.5], ['handL', 3, 0.12, 0.04, 0.22, 1.02, 0, 1.6, 0.22, 1.16, 0, 'hinge', -2.4, 0], ['armR', 1, 0.12, 0.05, -0.22, 1.3, 0, 2.4, -0.22, 1.46, 0, 'cone', 1.5], ['handR', 5, 0.12, 0.04, -0.22, 1.02, 0, 1.6, -0.22, 1.16, 0, 'hinge', -2.4, 0],
  ['legL', 0, 0.16, 0.075, 0.1, 0.7, 0, 8, 0.1, 0.92, 0, 'cone', 1.2], ['footL', 7, 0.16, 0.055, 0.1, 0.26, 0, 4.5, 0.1, 0.48, 0, 'hinge', 0, 2.4], ['legR', 0, 0.16, 0.075, -0.1, 0.7, 0, 8, -0.1, 0.92, 0, 'cone', 1.2], ['footR', 9, 0.16, 0.055, -0.1, 0.26, 0, 4.5, -0.1, 0.48, 0, 'hinge', 0, 2.4],
];

export class JoltWalker extends Walker {
  constructor(w, J) {
    super(w); this.J = J; this.r = R; const s = new J.JoltSettings(); s.mMaxBodies = 1024; s.mMaxBodyPairs = 2048; s.mMaxContactConstraints = 1024; s.mMaxWorkerThreads = 0;
    const pair = new J.ObjectLayerPairFilterTable(2); pair.EnableCollision(0, 1); pair.EnableCollision(1, 1); const bp = new J.BroadPhaseLayerInterfaceTable(2, 2), b0 = new J.BroadPhaseLayer(0), b1 = new J.BroadPhaseLayer(1); bp.MapObjectToBroadPhaseLayer(0, b0); bp.MapObjectToBroadPhaseLayer(1, b1); J.destroy(b0); J.destroy(b1);
    s.mObjectLayerPairFilter = pair; s.mBroadPhaseLayerInterface = bp; s.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(bp, 2, pair, 2); const j = (this.j = new J.JoltInterface(s)); J.destroy(s); this.sys = j.GetPhysicsSystem(); this.bi = this.sys.GetBodyInterface();
    this.v = new J.Vec3(); this.p = new J.RVec3(); this.q = new J.Quat(0, 0, 0, 1); this.g = new J.Vec3(0, -13.5, 0); this.sys.SetGravity(this.g); this.F = [new J.DefaultBroadPhaseLayerFilter(j.GetObjectVsBroadPhaseLayerFilter(), 1), new J.DefaultObjectLayerFilter(j.GetObjectLayerPairFilter(), 1), new J.BodyFilter(), new J.ShapeFilter(), j.GetTempAllocator()];
    const c = new J.CharacterVirtualSettings(), up = new J.Vec3(0, 1, 0), pl = new J.Plane(up, -R); c.mShape = new J.CapsuleShape(H / 2 - R, R); c.mSupportingVolume = pl; c.mMaxSlopeAngle = 0.87; c.mCharacterPadding = PAD; c.mMass = 78; c.mMaxStrength = 200; this.v.Set(0, H / 2 - PAD, 0); c.mShapeOffset = this.v; this.p.Set(0, 0, 0); this.ch = new J.CharacterVirtual(c, this.p, this.q, this.sys); J.destroy(pl); J.destroy(up);
    this.e = new J.ExtendedUpdateSettings(); this.up = new J.Vec3(0, STEP, 0); this.dn = new J.Vec3(0, -STEP, 0); this.no = new J.Vec3(0, 0, 0); this.e.mWalkStairsMinStepForward = 0.02; this.e.mWalkStairsStepForwardTest = 0.12;
    this.solid = new Map(); this.cars = new Map(); this.stamp = 0; this.gx = 1e9; this.gz = 0; this.rag = null; this.ready = true; this.lx = this.lz = 1e9; this.ly = 0;
  }
  reset(x, z, yaw) { if (this.rag) this.rise(); super.reset(x, z, yaw); }
  body(shape, x, y, z, yaw, kin) { const { J } = this; this.p.Set(x, y, z); this.q.Set(0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2)); const c = new J.BodyCreationSettings(shape, this.p, this.q, kin ? J.EMotionType_Kinematic : J.EMotionType_Static, kin ? 1 : 0); c.mFriction = 0.7; const id = this.bi.CreateBody(c).GetID(); this.bi.AddBody(id, J.EActivation_DontActivate); J.destroy(c); return id; }
  gone(id) { this.bi.RemoveBody(id); this.bi.DestroyBody(id); }
  // the ground under and around the person, and everything solid that stands on it
  around() {
    const { J, w } = this, S = CELL * 4, gx = Math.round(this.x / S) * S, gz = Math.round(this.z / S) * S; this.gx = gx; this.gz = gz; if (this.land0) this.gone(this.land0);
    const h = new J.HeightFieldShapeSettings(); this.v.Set(-HALF, 0, -HALF); h.mOffset = this.v; this.v.Set(CELL, 1, CELL); h.mScale = this.v; h.mSampleCount = N; h.mBlockSize = 2; h.mBitsPerSample = 16; h.mHeightSamples.resize(N * N); const a = new Float32Array(J.HEAPF32.buffer, J.getPointer(h.mHeightSamples.data()), N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) a[j * N + i] = w.raw(gx - HALF + i * CELL, gz - HALF + j * CELL); const res = h.Create(); this.land0 = this.body(res.Get(), gx, 0, gz, 0); J.destroy(res); J.destroy(h);
    const k = ++this.stamp, n = w.near(gx, gz, HALF, L); for (let i = 0; i < n; i++) { const t = L[i]; if (t.soft || (t.type !== 8 && t.type !== 9) || (t.b && !t.b.on)) continue; const o = this.solid.get(t); if (o) { o.k = k; continue; }
      const top = Math.max(0.1, this.top(t) - t.y); let s, x = t.x, z = t.z; if (t.type === 8) { x = (t.x0 + t.x1) / 2; z = (t.z0 + t.z1) / 2; this.v.Set((t.x1 - t.x0) / 2, top / 2, (t.z1 - t.z0) / 2); s = new J.BoxShape(this.v, 0.01); } else s = new J.CylinderShape(top / 2, t.r, 0.01); this.solid.set(t, { id: this.body(s, x, t.y + top / 2, z, 0), k }); }
    for (const [t, o] of this.solid) if (o.k !== k) { this.gone(o.id); this.solid.delete(t); }
  }
  traffic(cars) {
    const { J } = this, k = ++this.stamp; for (const q of cars) { const tall = q.tall || 1.2, y = (q.y || 0) + tall / 2 + 0.12, d = Math.hypot(q.x - this.x, q.z - this.z); if (d > 9) continue; let o = this.cars.get(q); if (!o || o.hl !== q.hl) { if (o) this.gone(o.id); this.v.Set(q.hw, tall / 2, q.hl); this.cars.set(q, (o = { id: this.body(new J.BoxShape(this.v, 0.05), q.x, y, q.z, q.yaw, true), hl: q.hl })); }
      o.k = k; if (o.x === q.x && o.z === q.z && o.yaw === q.yaw && !q.vx && !q.vz && !o.v) continue; o.x = q.x; o.z = q.z; o.yaw = q.yaw; o.v = q.vx || q.vz; this.p.Set(q.x, y, q.z); this.q.Set(0, Math.sin(q.yaw / 2), 0, Math.cos(q.yaw / 2)); this.v.Set(q.vx || 0, 0, q.vz || 0); this.no.Set(0, 0, 0); this.bi.SetPositionRotationAndVelocity(o.id, this.p, this.q, this.v, this.no); }
    for (const [q, o] of this.cars) if (o.k !== k) { this.gone(o.id); this.cars.delete(q); }
  }
  move(dt, cars, ox, oz) {
    if (Math.max(Math.abs(this.x - this.gx), Math.abs(this.z - this.gz)) > FAR * 0.55) this.around(); for (const [t, o] of this.solid) if (t.b && !t.b.on) { this.gone(o.id); this.solid.delete(t); }
    this.traffic(cars); if (this.rag) return this.fall(dt); for (const q of cars) this.strike(q); if (this.rag) return this.fall(dt);
    const { ch, v, p, e } = this; if (this.x !== this.lx || this.z !== this.lz || this.y !== this.ly) { p.Set(this.x, this.y, this.z); ch.SetPosition(p); if (Math.hypot(this.x - this.lx, this.z - this.lz) > 1) ch.RefreshContacts(...this.F); }
    // on a slope the speed goes along it, not against it
    const was = this.air; if (this.air) this.vy -= 13.5 * dt; let up = this.vy; if (!this.air) { const n = ch.GetGroundNormal(), ny = n.GetY(); up = ny > 0.6 ? -(n.GetX() * this.vx + n.GetZ() * this.vz) / ny : 0; } v.Set(this.vx, up, this.vz); ch.SetLinearVelocity(v); this.no.Set(0, 0, 0); e.mStickToFloorStepDown = this.air ? this.no : this.dn; e.mWalkStairsStepUp = this.air ? this.no : this.up; ch.ExtendedUpdate(dt, this.g, e, ...this.F); if (!was && !ch.IsSupported()) ch.StickToFloor(this.dn, ...this.F);
    const a = ch.GetPosition(); let x = a.GetX(), y = a.GetY(), z = a.GetZ(); if (this.w.raw(x, z) < SEA - 0.85) { x = ox; z = oz; this.vx = this.vz = 0; p.Set(x, y, z); ch.SetPosition(p); } // no further into the sea than the chest
    const f = this.w.raw(x, z); if (y < f - 0.3) { y = f; p.Set(x, y, z); ch.SetPosition(p); } const s = ch.GetGroundState(), stands = s === this.J.EGroundState_OnGround;
    const mx = (x - ox) / dt, mz = (z - oz) / dt, V = Math.hypot(this.vx, this.vz), M = Math.hypot(mx, mz); if (M < V * 0.75) { this.vx = mx; this.vz = mz; } this.x = this.lx = x; this.z = this.lz = z; if (this.air && this.vy > 0 && y - this.y < this.vy * dt * 0.3) this.vy = 0; this.y = this.ly = y; // what a wall takes away is gone
    if (was && stands && this.vy <= 0) this.touch(); else if (!was && !stands && s !== this.J.EGroundState_OnSteepGround) { this.air = true; this.vy = 0; this.hop = false; }
  }
  // a car that comes fast enough knocks the person over
  strike(q) {
    if (this.down > 0) return; const X = this.x - q.x, Z = this.z - q.z; if (X * X + Z * Z > 16 || this.y > (q.y || 0) + (q.tall || 1.2) + 0.2) return; const s = Math.sin(q.yaw), c = Math.cos(q.yaw), a = X * c - Z * s, b = X * s + Z * c, ex = q.hw + this.r + 0.06 - Math.abs(a), ez = q.hl + this.r + 0.06 - Math.abs(b); if (ex <= 0 || ez <= 0) return;
    let nx, nz; if (ex < ez) { const g = Math.sign(a) || 1; nx = c * g; nz = -s * g; } else { const g = Math.sign(b) || 1; nx = s * g; nz = c * g; } const v = (q.vx - this.vx) * nx + (q.vz - this.vz) * nz; if (v <= 3.2 || q.vx * nx + q.vz * nz <= 3.2) return; this.harm(v * 3.1); this.struck = v; this.drop(this.vx * 0.4 + nx * v * 0.75, 0.8 + v * 0.12, this.vz * 0.4 + nz * v * 0.75, v * 0.5, nx, nz);
  }
  // lets go of the body: it falls on its own, limb by limb
  drop(vx, vy, vz, spin = 0, nx = 0, nz = 0) {
    const { J } = this, s = Math.sin(this.yaw), c = Math.cos(this.yaw), W = (x, y, z) => [this.x + x * c + z * s, this.y + y + 0.02, this.z - x * s + z * c]; if (this.rag) this.rise(); const table = new J.GroupFilterTable(LIMBS.length); for (let i = 0; i < LIMBS.length; i++) for (let k = 0; k < i; k++) table.DisableCollision(i, k);
    const B = [], C = [], V = (a) => { this.v.Set(...a); return this.v; }, P = (a) => { this.p.Set(...a); return this.p; }; LIMBS.forEach((l, i) => {
      this.q.Set(0, Math.sin(this.yaw / 2), 0, Math.cos(this.yaw / 2)); const at = W(l[4], l[5], l[6]), o = new J.BodyCreationSettings(new J.CapsuleShape(l[2], l[3]), P(at), this.q, J.EMotionType_Dynamic, 1); o.mOverrideMassProperties = J.EOverrideMassProperties_CalculateInertia; o.mMassPropertiesOverride.mMass = l[7]; o.mFriction = 0.8; o.mRestitution = 0.05; o.mLinearDamping = 0.05; o.mAngularDamping = 0.6; o.mMotionQuality = J.EMotionQuality_LinearCast; const cg = new J.CollisionGroup(table, 0, i); o.mCollisionGroup = cg;
      const h = clamp((1.1 - l[5]) / 0.9, -0.4, 1); o.mLinearVelocity = V([vx * (1 + h * 0.35), vy, vz * (1 + h * 0.35)]); o.mAngularVelocity = V([-nz * spin * 0.45, 0, nx * spin * 0.45]); const b = this.bi.CreateBody(o); this.bi.AddBody(b.GetID(), J.EActivation_Activate); J.destroy(o); J.destroy(cg); B.push(b);
      if (l[1] < 0) return; const j = W(l[8], l[9], l[10]); let k; if (l[11] === 'hinge') { k = new J.HingeConstraintSettings(); k.mPoint1 = P(j); k.mPoint2 = P(j); V([c, 0, -s]); k.mHingeAxis1 = this.v; k.mHingeAxis2 = this.v; V([0, 1, 0]); k.mNormalAxis1 = this.v; k.mNormalAxis2 = this.v; k.mLimitsMin = l[12]; k.mLimitsMax = l[13]; k.mMaxFrictionTorque = 3; }
      else { k = new J.SwingTwistConstraintSettings(); k.mPosition1 = P(j); k.mPosition2 = P(j); V([0, 1, 0]); k.mTwistAxis1 = this.v; k.mTwistAxis2 = this.v; V([c, 0, -s]); k.mPlaneAxis1 = this.v; k.mPlaneAxis2 = this.v; k.mNormalHalfConeAngle = k.mPlaneHalfConeAngle = l[12]; k.mTwistMinAngle = -0.35; k.mTwistMaxAngle = 0.35; k.mMaxFrictionTorque = 4; } const t = k.Create(B[l[1]], b); this.sys.AddConstraint(t); J.destroy(k); C.push(t);
    }); this.rag = { B, C, t: 0, acc: 0, pose: LIMBS.map((l) => ({ name: l[0], x: 0, y: 0, z: 0, qx: 0, qy: 0, qz: 0, qw: 1 })) }; this.down = 9; this.air = true; this.vx = this.vz = this.vy = 0; this.read();
  }
  read() { const g = this.rag; g.v = 0; g.B.forEach((b, i) => { const p = b.GetPosition(), o = g.pose[i]; o.x = p.GetX(); o.y = p.GetY(); o.z = p.GetZ(); const q = b.GetRotation(); o.qx = q.GetX(); o.qy = q.GetY(); o.qz = q.GetZ(); o.qw = q.GetW(); if (i < 2) g.v = Math.max(g.v, b.GetLinearVelocity().Length()); }); }
  fall(dt) { const g = this.rag; g.t += dt; g.acc += dt; if (g.acc > 1 / 61) { this.j.Step(g.acc, 1); g.acc = 0; this.read(); } const h = g.pose[0]; this.x = h.x; this.z = h.z; this.y = this.floor(h.x, h.z, h.y); g.still = g.v < 0.25 ? (g.still || 0) + dt : 0; if (g.still > 0.5 || g.t > 6 || this.x !== this.x) { if (this.health > 0) this.rise(); } }
  // on the feet again where the body came to rest, facing the way the head points
  rise() { const g = this.rag, a = g.pose[0], b = g.pose[1]; if (Math.hypot(b.x - a.x, b.z - a.z) > 0.1) this.yaw = Math.atan2(b.x - a.x, b.z - a.z); this.rag = null; for (const c of g.C) this.sys.RemoveConstraint(c); for (const o of g.B) this.gone(o.GetID()); this.last = g.pose; this.down = 0.9; this.air = false; this.vy = 0; this.lx = 1e9; }
  dispose() { if (this.rag) this.rise(); for (const o of [...this.solid.values(), ...this.cars.values()]) this.gone(o.id); if (this.land0) this.gone(this.land0); const { J } = this; J.destroy(this.ch); J.destroy(this.j); for (const o of [this.v, this.p, this.q, this.g, this.up, this.dn, this.no, this.e, ...this.F.slice(0, 4)]) J.destroy(o); this.ready = false; }
}
