# Frostline

An open-world winter racing game that runs in the browser (WebGL 2, Three.js).

## Run it
- Double-click `index.html`, or
- `npm run dev`, then open http://localhost:5178

After changing files in `src/`, run `npm run build`. Run `npm run build:assets` only if files in `assets/` change.

## Modes
Free roam, Frostline Loop, Black Spruce Sprint, Frosthaven Street GP, Frozen Lake GP, Time trial (against your ghost), Ice drift, Police chase, and Demolition arena.

**Demolition arena:** a closed arena, separate from the open world. Pick a kit (Brawler, Spike Pit, Bulwark) for your selected car. Drive through the glowing circles to pick up a minigun (yellow), rockets (red), mines (purple) or a repair (green). Most wrecks after three minutes wins. The seven opponents are computer-driven; there is no online play.

## Controls
| Key | Action |
| --- | --- |
| WASD / arrows | Drive |
| Space | Handbrake |
| E, left click or the Fire button | Fire (arena) |
| Q | Switch weapon (arena) |
| C / B | Camera / look back |
| R / F | Reset / repair (no repair in the arena) |
| T | Time of day |
| Esc or P | Pause and settings |

A gamepad works too: triggers drive, A is the handbrake, X or RB fires.

## Slow computer?
Settings > Quality > Low, then switch off "Live car reflections" and "Planar reflections".

## Credits
Photo textures and HDRI skies: Poly Haven (CC0), see `assets/LICENSE.txt`. Everything else is generated in code.
