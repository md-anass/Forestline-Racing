# Frostline

An open-world winter racing game that runs in the browser (WebGL 2, Three.js 0.170). V2 is being built on top of V1, phase by phase.

## Run it
- Double-click `index.html`, or
- `npm run dev`, then open http://localhost:5178

After changing files in `src/`, run `npm run build`. Run `npm run build:assets` only if files in `assets/` change.

## Playing
The menu has Start game, New game (mode, then map, then car), Modes, Maps, Cars and Settings.

| Mode | Maps |
| --- | --- |
| Race, five opponents | City, Lake Loop, Forest, Frozen Lake |
| Time trial against your ghost | Forest, Lake Loop, City, Frozen Lake |
| Free roam with traffic | City, Lake Loop, Forest, Frozen Lake |
| Ice drift | Frozen Lake |
| Police chase | City |
| Demolition | Arena |

The garage holds 12 cars in four classes. Lamps, signs, traffic lights, hydrants, benches and bins break when hit. All opponents are computer-driven; there is no online play.

## Controls
| Key | Action |
| --- | --- |
| WASD / arrows | Drive |
| Space | Handbrake |
| E, left click or the Fire button | Fire (arena) |
| Q | Switch weapon (arena) |
| C / B | Camera / look back |
| X / Z | Gear up / gear down, with the manual gearbox |
| R / F | Reset / repair (no repair in the arena) |
| T | Time of day |
| Esc or P | Pause and settings |

A gamepad works too: triggers drive, A is the handbrake, X or RB fires, Y and B change gear.

Gearbox (automatic or manual), ABS and traction control are separate choices in Settings. So is how strong the opponents are: Easy, Normal or Hard, from the next race.

## Slow computer?
Settings > Quality > Low, then switch off "Soft shadows" and "Live car reflections".

## How the code is laid out
`src/main.js` starts the game and runs the frame loop. Values shared between files live on the `game` object in `src/state.js`.

| Files in `src/` | What they do |
| --- | --- |
| `config.js`, `state.js` | Quality levels, events, modes, maps; shared state and saved records |
| `race.js`, `modes.js` | Starting events, race rules, results; ghost, drift, police, arena entry |
| `physics.js`, `specs.js` | The four-wheel vehicle: engine, gearbox, tyres, suspension; the mechanical figures of each car |
| `ai.js`, `drivers.js` | How opponents and traffic drive (no drawing, so tests can run it); their car models |
| `contact.js`, `solids.js`, `debris.js` | Crashes: momentum, energy and crushing; guardrails and parked cars; parts that come off |
| `menu.js`, `hud.js`, `input.js`, `camera.js`, `effects.js` | Menus, on-screen display, controls, cameras, smoke and skid marks |
| `cars.js`, `kits.js`, `garage.js`, `arena.js` | Car models, arena kits, the garage room, the demolition arena |
| `world.js`, `terrain.js`, `forest.js`, `city.js`, `props.js`, `water.js`, `breaks.js` | The open world and everything that stands in it |
| `sky.js`, `post.js`, `reflect.js`, `particles.js`, `textures.js`, `photo.js`, `shared.js`, `noise.js`, `audio.js` | Light, image effects, reflections, textures and sound |

`assets.js` and `game.js` are built files. They are kept in Git so any version runs without a build step.

## Tests
`npm run test:cars` measures all 12 cars, and `npm run test:driving` checks ABS, traction control, gears, driven wheels, stability and drifting. `npm run test:collisions` checks crashes and `npm run test:ai` drives opponents and traffic through the real world. They take from a few seconds to half a minute and need no browser.

`npm run test:serve` serves the game at http://127.0.0.1:5180 with its own saved records, so yours are not touched. Load `tests/playtest.js` there and call:
- `playtest.full('city', 260)`: plays an event to its end and reports the result
- `playtest.survey('loop', [0, 3, 7, 10], 330)`: races with several cars and counts how often opponents leave the road, spin or get stuck
- `playtest.perf()`: speed on this computer; read `playtest.result` after about 50 seconds
- `playtest.trace('city', 20)`: a fingerprint of where every car went, to prove a change did not alter driving

Measurements are in [docs/performance.md](docs/performance.md).

## Going back to V1
V1 is the Git tag `v1-baseline`.
- Look at or play V1 without touching your files: `git worktree add ../frostline-v1 v1-baseline`, then open `index.html` in that folder.
- Undo one change: `git revert <commit>`.

Records and settings are stored in the browser, not in the project, so switching versions does not remove them.

## Credits
Photo textures and HDRI skies: Poly Haven (CC0), see `assets/LICENSE.txt`. Everything else is generated in code.
