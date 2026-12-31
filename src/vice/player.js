// The picture of the player on foot. Everything the game needs from it is here, so a finer model can take its place: constructor(scene, look, crowd), update(state), meshes, dispose().
import { lookOf } from './people.js';

export class Hero {
  constructor(scene, look, crowd) { this.look = look || lookOf('alex'); this.crowd = crowd; this.meshes = []; }
  // limbs: the eleven falling limbs of body.js, or null. seen: false hides the person. Called between crowd.begin() and crowd.end()
  update({ x, y, z, yaw, phase = 0, gait = 0, air = 0, talk = 0, up = 0, lie = 0, limbs = null, seen = true }) {
    if (!seen) return; if (limbs) { const h = limbs[0], c = limbs[1], d = Math.hypot(c.x - h.x, c.z - h.z); x = h.x; z = h.z; if (d > 0.08) yaw = Math.atan2(h.x - c.x, h.z - c.z); lie = 1; y = Math.max(y, h.y - 0.95 * (1 - lie) - 0.14); } this.crowd.add({ x, y, z, yaw, look: this.look, phase, gait, air, talk, up, lie, big: true });
  }
  dispose() {}
}
