// Keyboard, gamepad and pause.
import { $, G, ctl, game, keys } from './state.js';
import { menuKey } from './menu.js';
import { respawn } from './race.js';
import { flash } from './hud.js';
import { TIMES } from './sky.js';
import { setTime } from './main.js';
import { clamp } from './noise.js';

addEventListener('keydown', (e) => {
  if (e.repeat && !/Arrow|Space/.test(e.code)) return; keys[e.code] = true; if (/Arrow|Space/.test(e.code) && game.state !== 'menu') e.preventDefault();
  if (game.state === 'menu') { menuKey(e); return; }
  if (e.code === 'KeyR') respawn(); if (e.code === 'KeyQ' && game.world.arena) game.demo.swap(); if (e.code === 'KeyF' && !game.world.arena) { game.car.repair(); flash('Repaired'); } if (e.code === 'KeyC') { game.camMode = (game.camMode + 1) % 3; G.snapCam = true; }
  if (e.code === 'KeyX') shift(1); if (e.code === 'KeyZ') shift(-1);
  if (e.code === 'KeyT') { const k = Object.keys(TIMES); setTime(k[(k.indexOf(game.time) + 1) % k.length]); flash(TIMES[game.time].name); }
  if (e.code === 'Escape' || e.code === 'KeyP') pause(game.state !== 'pause');
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
addEventListener('pointerdown', (e) => { if (e.button === 0 && game.world && game.world.arena && game.state === 'drive') { game.trigger = true; if (e.target.id === 'fire') e.preventDefault(); } });
for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, () => { game.trigger = false; });
export const firing = () => { const gp = navigator.getGamepads && [...navigator.getGamepads()].find((g) => g && g.connected && g.buttons.length > 7); return G.fire || game.trigger || !!keys.KeyE || !!(gp && (gp.buttons[2].pressed || gp.buttons[5].pressed)); };
// manual gearbox: X and Z, or Y and B on a gamepad
const shift = (n) => { if (game.state === 'drive' && game.player.manual) game.player.shift(n); }, held = [false, false];
export function pause(on) { if (on && game.state !== 'pause' && game.state !== 'done') { G.was = game.state; game.state = 'pause'; $('#pset').append($('#settings')); $('#pause').hidden = false; } else if (!on && game.state === 'pause') { game.state = G.was; $('#pause').hidden = true; } }
export function input(dt) {
  let th = keys.KeyW || keys.ArrowUp ? 1 : 0, br = keys.KeyS || keys.ArrowDown ? 1 : 0, st = (keys.KeyA || keys.ArrowLeft ? 1 : 0) - (keys.KeyD || keys.ArrowRight ? 1 : 0), hb = !!keys.Space, an = false;
  const gp = navigator.getGamepads && [...navigator.getGamepads()].find((g) => g && g.connected && g.buttons.length > 7);
  if (gp) { const a = gp.axes[0]; if (Math.abs(a) > 0.12) { st = -Math.sign(a) * Math.pow((Math.abs(a) - 0.12) / 0.88, 1.4); an = true; } th = Math.max(th, gp.buttons[7].value); br = Math.max(br, gp.buttons[6].value); hb = hb || gp.buttons[0].pressed; [3, 1].forEach((b, i) => { const on = gp.buttons[b].pressed; if (on && !held[i]) shift(i ? -1 : 1); held[i] = on; }); }
  if (G.auto) ({ th, br, st, hb } = G.auto(dt)); // used by automated play-tests
  if (game.world.arena && (game.demo.me.dead || game.demo.count > 0)) { th = 0; br = 0; st = 0; hb = true; }
  if (game.race && game.race.finish) { th = 0; br = 0.5; }
  ctl.throttle = th; ctl.brake = br; ctl.hand = hb; ctl.steer = an ? st : ctl.steer + clamp(st - ctl.steer, -(st ? 4.2 : 6) * dt, (st ? 4.2 : 6) * dt);
}
