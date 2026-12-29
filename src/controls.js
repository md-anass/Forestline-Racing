// From keys, thumbstick and triggers to a steering wheel and pedals. A key is either down or up; hands and feet take time.
import { clamp } from './noise.js';
export class Hands {
  constructor(c = { throttle: 0, brake: 0, steer: 0, hand: false }) { this.c = c; }
  // k: th and br 0..1, st -1..1 (left is positive), hb, an: the steering comes from a stick; v: the car, for its speed and slide
  step(dt, k, v) {
    const c = this.c, sp = v ? v.speed : 0, slide = v ? clamp((v.slip - 0.1) / 0.1) : 0, st = k.st || 0, to = (a, b, up, down) => a + clamp(b - a, -down * dt, up * dt);
    // the wheel turns in more calmly the faster the car goes, but unwinds, crosses over and catches slides quickly; a light, stiffly sprung car answers sooner than a heavy soft one
    const into = (5.2 * (v ? v.d.rack : 1)) / (1 + (sp / 34) ** 2), rate = Math.max(!st ? 6 - 3.4 * clamp(sp / 60) : st * c.steer < 0 ? 7 - 4 * clamp(sp / 60) : into, slide * 7) * (k.an ? 1.6 : 1); c.steer = to(c.steer, st, rate, rate);
    c.throttle = to(c.throttle, k.th || 0, 7, 12); c.brake = to(c.brake, k.br || 0, 7, 14); c.hand = !!k.hb; return c;
  }
}
