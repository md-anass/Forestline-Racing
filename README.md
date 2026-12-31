# Frostline

An open-world winter racing game that runs in the browser (WebGL 2, Three.js 0.170). V2 is being built on top of V1, phase by phase.

## Run it
- Double-click `index.html`, or
- `npm run dev`, then open http://localhost:5178

After changing files in `src/`, run `npm run build`. Run `npm run build:assets` only if files in `assets/` change.

## Windows version
`desktop/dist/Frostline-<version>.exe` is the whole game in one file, with its own browser engine (Electron). It needs no internet and no other program. The first start unpacks it once to `%LOCALAPPDATA%\Frostline`; saved games are in `%APPDATA%\Frostline` and stay when a newer version is started. F11 switches full screen. The file is not signed, so Windows warns at the first start.

To make a new version: raise `version` in `desktop/package.json`, run `npm install` in `desktop` once (and `node node_modules/electron/install.js` if Electron's program files are missing), then `npm run build:exe`. Saved games of the browser version and of the Windows version are separate.

## Playing
The menu has Start game, New game (mode, then map, then car), Modes, Maps, Cars and Settings.

| Mode | Maps |
| --- | --- |
| Race, five opponents | City, Lake Loop, Forest, Frozen Lake, and the five race locations |
| Time trial against your ghost | Forest, Lake Loop, City, Frozen Lake, and the five race locations |
| Free roam with traffic | City, Lake Loop, Forest, Frozen Lake |
| Drift, 90 seconds | Frozen Lake, City, Lake Loop, Forest |
| Police chase | City |
| Demolition | Arena |
| City of Shadows, the open-world story | Vicehaven |

City of Shadows is "Nightfall": Alex Carter on foot and in any car, with traffic, police, shops and missions. Chapter 1 has six missions. F gets in and out, E talks and uses, M shows the map, Esc the pause menu with saving. How it is built and how chapters are added: `docs/vicehaven.md`.

The garage holds 25 cars in seven classes, with a workshop for engine, drivetrain, handling, body and paint. Lamps, signs, traffic lights, hydrants, benches, bins, fences, barriers, crates, bus shelters and thin trees break when hit. All opponents are computer-driven; there is no online play.

The race locations are Red Mesa Canyon, Azure Cliffs, Skyline Expressway (a city at night), Emerald Rainforest and Ember Volcano. Their roads climb, drop and cross over themselves, and barriers and nets keep every car on the road. Long jumps play in slow motion with the camera going round the car (Settings > Effects > Slow-motion jumps). A hard crash there tears the car apart; it is put back on the road, repaired, after about four seconds.

## Controls
| Key | Action |
| --- | --- |
| WASD / arrows | Drive |
| Space | Handbrake |
| S | Brake; reverse once the car has stood still for a moment |
| W + S or W + Space | At a standstill: burnout. While moving, W + S brakes |
| E, left click or the Fire button | Fire (arena) |
| Q | Switch weapon (arena) |
| V / Shift + V | Next / previous camera ([eleven views](docs/cameras.md)); C works too |
| B | Look back |
| X / Z | Gear up / gear down, with the manual gearbox |
| R / F | Reset / repair (no repair in the arena; free roam keeps the dents until then) |
| T | Time of day |
| Esc or P | Pause and settings |

A gamepad works too: triggers drive, A is the handbrake, X or RB fires, Y and B change gear.

Gearbox (automatic or manual), ABS and traction control are separate choices in Settings. So is how strong the opponents are: Easy, Normal or Hard, from the next race.

## How it drives
- Steering key held down: the front tyres go to their best grip and stay there, so holding it longer does not push the car wide.
- Full power in a slow bend: the rear-drive cars step out a little and stay under control, the others mostly grip. Without traction control most of them slide.
- Drift (rear and all-wheel drive): turn in, pull the handbrake for half a second, let go and keep the throttle on. Tap the opposite way to hold the angle. To finish, hold the opposite way or lift off.
- The front-wheel drive Meridian slides on the handbrake but pulls itself straight again. Lifting off in a bend turns it in.
- Donut: roll slowly, then hold W, A (or D) and Space together. Space may stay down or be let go. Steer the other way or lift off to stop.
- Crashes, breakable things, damage levels and drift figures: [docs/crash-and-drift.md](docs/crash-and-drift.md).
- Before-and-after figures and a checklist for trying it by hand: [docs/driving.md](docs/driving.md).
- With the manual gearbox the car stays in gear until you press X; a hint appears at the rev limiter.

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
| `controls.js`, `input.js` | How keys, stick and triggers become steering and pedals; reading the devices |
| `cull.js`, `glow.js` | Skips scenery that cannot be seen; lamp glows and the blur of spinning wheels |
| `menu.js`, `hud.js`, `effects.js` | Menus, on-screen display, smoke and skid marks |
| `views.js`, `camera.js`, `interior.js` | The eleven camera views (no drawing); connecting them to the game; the interior of each car |
| `tracks.js`, `trackview.js`, `trackparts.js` | The five race locations: road and rules (no drawing); how they look; trees, houses and rocks |
| `stunt.js` | Slow-motion jumps, their camera, and cars breaking apart |
| `carbody.js`, `carart.js` | Body shapes of the 25 cars; paint, lamp and plate pictures |
| `parts.js`, `build.js`, `shop.js` | The workshop: what each part does to a car (no drawing); money, owned cars and saved builds; its screens |
| `cars.js`, `kits.js`, `garage.js`, `arena.js` | Car models, arena kits, the garage room, the demolition arena |
| `world.js`, `terrain.js`, `forest.js`, `city.js`, `props.js`, `water.js`, `breaks.js` | The open world and everything that stands in it |
| `sky.js`, `post.js`, `reflect.js`, `particles.js`, `textures.js`, `photo.js`, `shared.js`, `noise.js`, `audio.js` | Light, image effects, reflections, textures and sound |

`assets.js` and `game.js` are built files. They are kept in Git so any version runs without a build step.

## Tests
`npm run test:cars` measures all 25 cars, and `npm run test:driving` checks ABS, traction control, gears, driven wheels, stability and drifting. `npm run test:collisions` and `npm run test:crash` check crashes and what breaks, `npm run test:drift` checks donuts and slides and `npm run test:ai` drives opponents and traffic through the real world. `npm run test:handling` drives every car with keyboard keys: steering, grip, braking, drifting and recovery. `npm run test:dynamics` checks every combination of keys: burnouts, emergency stops, power slides, reverse and random keys. `npm run test:tracks` checks the five locations: slopes, bridges, jumps, barriers and opponents. They need no browser; run them one at a time, because the timing check fails on a busy computer.

`node tests/handling.mjs` prints the handling tables, `--from <folder>` does the same for another copy of the game to compare with, and `--roads` drives the real roads with keys only.

`tests/views.js` (load it after `tests/playtest.js`) takes pictures from fixed viewpoints and times them, to compare the look and cost of two versions.

`npm run test:serve` serves the game at http://127.0.0.1:5180 with its own saved records, so yours are not touched. Load `tests/playtest.js` there and call:
- `playtest.full('city', 260)`: plays an event to its end and reports the result
- `playtest.survey('loop', [0, 3, 7, 10], 330)`: races with several cars and counts how often opponents leave the road, spin or get stuck
- `playtest.perf()`: speed on this computer; read `playtest.result` after about 50 seconds
- `playtest.trace('city', 20)`: a fingerprint of where every car went, to prove a change did not alter driving

`npm run test:parts` fits every part and drives the result, `npm run test:bodies` builds every car with every body part.

Measurements are in [docs/performance.md](docs/performance.md); the cars and the workshop are described in [docs/garage.md](docs/garage.md).

## Going back to V1
V1 is the Git tag `v1-baseline`.
- Look at or play V1 without touching your files: `git worktree add ../frostline-v1 v1-baseline`, then open `index.html` in that folder.
- Undo one change: `git revert <commit>`.

Records and settings are stored in the browser, not in the project, so switching versions does not remove them.

## Credits
Photo textures and HDRI skies: Poly Haven (CC0), see `assets/LICENSE.txt`. Everything else is generated in code. Libraries: Three.js, Jolt Physics and, in the Windows version, Electron (all MIT).
