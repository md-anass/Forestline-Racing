# Measurements

## V1 baseline (28 December 2026)

Test computer: Intel HD 620, Chrome, Low quality, 1536 x 682 window.

| Scene | Frames per second |
| --- | --- |
| Garage | 47 |
| Menu | 40 |
| Forest race | 35 |
| City race | 33 |

In the city race, switching shadows off gave 45 fps and switching live car reflections off gave 37 fps.
Menu, garage and forest were measured before distant cars got lighter models; the city figure is from after that change.

### Cars, on flat dry asphalt

| Car | 0-100 km/h (s) | 0-200 km/h (s) | 100-0 (m) | Cornering (g) | Listed top speed (km/h) | Reached (km/h) |
| --- | --- | --- | --- | --- | --- | --- |
| Kestrel RS | 2.6 | 7.7 | 35 | 1.15 | 331 | 297 |
| Nordwind Turbo | 3.0 | 8.6 | 36 | 1.10 | 310 | 281 |
| Corsair GT | 4.6 | 10.6 | 38 | 1.06 | 324 | 289 |
| Meridian S | 3.8 | 13.0 | 41 | 0.97 | 266 | 243 |
| Halden V8 | 5.0 | 12.2 | 40 | 1.01 | 288 | 262 |
| Varg Rally | 3.4 | 11.0 | 39 | 1.02 | 259 | 241 |
| Aurelion W16 | 2.6 | 6.6 | 34 | 1.17 | 428 | 360 |
| Njord One | 2.4 | 6.2 | 33 | 1.20 | 439 | 366 |
| Rossano SV | 3.3 | 8.0 | 34 | 1.18 | 353 | 313 |
| Torrente V12 | 2.6 | 7.1 | 34 | 1.16 | 356 | 316 |
| Valken GT | 4.2 | 9.8 | 36 | 1.13 | 324 | 291 |
| Brenner S6 | 2.8 | 8.3 | 37 | 1.09 | 313 | 283 |

## Phase 0: splitting main.js

The first 20 seconds of all nine events were stepped in V1 and in the split version. The positions and headings of every race, traffic and player car matched to the millimetre in each event.

## Phase 1: vehicle simulation

### Cars, on flat dry asphalt, ABS and traction control on

| Car | Drive | hp | kg | 0-100 km/h (s) | 0-200 km/h (s) | 100-0 (m) | Cornering (g) | Listed top speed (km/h) | Reached (km/h) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kestrel RS | AWD | 573 | 1480 | 3.1 | 9.3 | 35 | 1.08 | 343 | 341 |
| Nordwind Turbo | AWD | 578 | 1640 | 3.2 | 9.9 | 36 | 1.02 | 334 | 332 |
| Corsair GT | RWD | 567 | 1720 | 4.8 | 12.0 | 38 | 0.99 | 340 | 337 |
| Meridian S | FWD | 321 | 1720 | 6.5 | 19.7 | 42 | 0.94 | 284 | 282 |
| Halden V8 | RWD | 447 | 1890 | 5.8 | 17.2 | 41 | 0.92 | 295 | 292 |
| Varg Rally | AWD | 310 | 1520 | 4.8 | 18.9 | 39 | 1.00 | 255 | 254 |
| Aurelion W16 | AWD | 1336 | 1995 | 2.7 | 6.5 | 34 | 1.10 | 435 | 434 |
| Njord One | AWD | 1251 | 1560 | 2.5 | 5.5 | 31 | 1.16 | 436 | 434 |
| Rossano SV | RWD | 685 | 1500 | 3.7 | 8.6 | 33 | 1.10 | 354 | 353 |
| Torrente V12 | AWD | 770 | 1690 | 3.1 | 8.5 | 35 | 1.09 | 354 | 351 |
| Valken GT | RWD | 570 | 1600 | 4.3 | 10.9 | 35 | 1.06 | 324 | 323 |
| Brenner S6 | AWD | 531 | 1880 | 3.7 | 12.2 | 37 | 1.01 | 321 | 319 |

Why V1 missed its listed top speeds by 7 to 17%: the listed figure was a tuning constant that its drive force faded out against, so drag always stopped the car short of it. The figure is now worked out from engine torque, gearing, tyre size and drag, and the garage times are driven by the same simulation as the game.

Most cars are slower to 100 and 200 km/h than in V1, because their pull now comes from an engine of a stated size and from gears.

### Events, same automated driver

| Event | V1 finish (s) | Now (s) | V1 middle distance of rivals from their line (m) | Now (m) |
| --- | --- | --- | --- | --- |
| City race | 213.2 | 219.2 | 0.54 | 0.45 |
| Lake Loop race | 199.4 | 203.0 | 0.44 | 0.28 |
| Forest race | 95.5 | 102.8 | 0.44 | 0.24 |
| Frozen Lake race | 179.8 | 182.2 | 0.94 | 0.89 |

On Lake Loop one rival had to be put back on the road once; in V1 none were.

### Computer cost

City race, Low quality, Intel HD 620, both versions measured one after the other in the same Chrome tab.

| | V1 | Now |
| --- | --- | --- |
| One car, one physics step (microseconds) | 12.1 | 13.3 |
| All game logic for one frame (ms) | 0.5 | 0.5 |
| Whole frame including the graphics card (ms) | 44.5 | 41.3 |
| Frames per second | 21 | 27 |

The graphics card is the limit; physics is about 1% of a frame. The frame rates were lower than the baseline in both versions on this occasion, so compare only within this table. The difference between the two versions is within normal variation.

## Phase 2: collisions, opponents and traffic

### Opponents in the game itself
Eight races per event with the same automated player (cars 1, 4, 8 and 11). The random seed turned out to change little, so treat them as four different races run twice. "Before" is Phase 1.

| Event | Put back on the road, before / now | Left the road | Spins |
| --- | --- | --- | --- |
| Lake Loop | 6 / 0 | 64 / 8 | 24 / 1 |
| Forest | 0 / 0 | 20 / 7 | 7 / 0 |
| City | 2 / 0 | not measured | 4 / 2 |
| Frozen Lake | 0 / 0 | 0 / 0 | 0 / 0 |

Some of the remaining cases come from the automated player running into an opponent. Without a player (`npm run test:ai`), 20 opponents per event give 0 put back, 0 off the road and 1 spin (city).

### Computer cost
Low quality, Intel HD 620, Chrome, sound off, versions measured in turn. Frame rates vary by a third between runs of the same version, so small differences mean nothing.

| | Phase 1 (2 runs) | Now (3 runs) |
| --- | --- | --- |
| One car, one physics step (microseconds), city | 8.6, 11.9 | 7.2, 5.5, 6.1 |
| All game logic for one frame (ms), city | 0.3, 0.3 | 0.2, 0.2, 0.2 |
| Frames per second, city | 22.5, 33.8 | 23.2, 34.0, 30.8 |
| Frames per second, Lake Loop | 33.7, 34.4 | 22.3, 33.5, 32.4 |

Whole frame including the graphics card, from the same six fixed viewpoints (second pass): Phase 1 28.4, 25.3, 30.1, 27.0, 26.2, 20.0 ms; now 28.4, 24.0, 29.2, 29.4, 27.9, 18.7 ms. The triangle count is the same within 1% and there are 1 to 5% more draw calls. In a race the picture can cost more than before when more opponents are close to the camera.

## Phase 2.5: handling
Measured with `tests/handling.mjs`, which drives through the same key handling as each version of the game. Each cell is Phase 2 → now. No person has judged the handling yet; these are numbers only.

| Car | 0–100 s | 100–0 m | Grip at 100 km/h, g | Front slip, key held, deg | Overshoot at 160 km/h, % | Drift held on asphalt, s of 5 | on snow | on ice | Comes straight in, s |
|---|---|---|---|---|---|---|---|---|---|
| kestrel | 3.10 → 3.14 | 35.1 → 34.9 | 1.11 → 1.15 | 16.9 → 9.5 | 103 → 46 | 1.2 → 5.2 | 0.9 → 5.1 | 1.5 → 3.8 | 0.6 |
| nordwind | 3.24 → 3.27 | 35.4 → 35.2 | 1.04 → 1.13 | 17.0 → 9.4 | 111 → 56 | 1.5 → 4.0 | 1.0 → 4.5 | 1.5 → 1.3 | 0.3 |
| corsair | 4.77 → 4.63 | 38.1 → 37.8 | 0.98 → 1.07 | 17.2 → 9.5 | 108 → 46 | 1.0 → 5.1 | 1.1 → 4.9 | 0.0 → 4.6 | 0.8 |
| meridian | 6.46 → 6.45 | 41.5 → 41.4 | 0.93 → 1.01 | 17.5 → 9.5 | 100 → 59 | 1.1 → 0.7 | 1.1 → 0.8 | 1.4 → 1.2 | 0.0 |
| halden | 5.83 → 5.68 | 41.0 → 40.7 | 0.91 → 1.02 | 17.7 → 9.4 | 103 → 67 | 1.0 → 5.0 | 0.9 → 5.0 | 0.0 → 4.6 | 1.0 |
| varg | 4.80 → 4.81 | 39.1 → 39.2 | 1.00 → 1.06 | 17.5 → 9.5 | 109 → 51 | 1.0 → 5.1 | 1.1 → 5.0 | 1.5 → 4.9 | 0.8 |
| aurelion | 2.71 → 2.73 | 33.7 → 33.6 | 1.13 → 1.21 | 16.9 → 9.4 | 110 → 42 | 0.8 → 4.5 | 0.9 → 4.2 | 1.5 → 1.3 | 0.6 |
| njord | 2.53 → 2.53 | 31.0 → 31.0 | 1.21 → 1.26 | 16.8 → 9.5 | 107 → 55 | 1.1 → 4.6 | 0.9 → 1.0 | 1.4 → 1.3 | 0.7 |
| rossano | 3.68 → 3.62 | 33.2 → 33.1 | 1.11 → 1.20 | 16.9 → 9.5 | 126 → 69 | 0.9 → 5.2 | 0.9 → 5.1 | 4.6 → 4.8 | 0.7 |
| torrente | 3.08 → 3.12 | 34.6 → 34.4 | 1.11 → 1.17 | 16.9 → 9.5 | 102 → 51 | 1.0 → 5.1 | 0.9 → 5.1 | 1.5 → 1.7 | 0.6 |
| valken | 4.30 → 4.21 | 34.9 → 34.8 | 1.06 → 1.16 | 17.2 → 9.5 | 103 → 57 | 1.1 → 5.1 | 1.3 → 4.9 | 4.5 → 4.7 | 0.8 |
| brenner | 3.67 → 3.69 | 37.1 → 37.1 | 1.03 → 1.11 | 17.1 → 9.4 | 91 → 44 | 0.9 → 5.1 | 1.2 → 5.0 | 1.5 → 4.6 | 0.8 |

The drift driver has a 0.2 s reaction time, uses keys only and tries to hold about 28 degrees. Acceleration and braking distances were meant to stay: torque curves, gearboxes and brakes are unchanged.

`npm run test:handling` has 157 checks. This version passes all; Phase 2 fails 59. The limits were chosen after seeing the new results, so the 59 shows what changed rather than an independent verdict.

### Real roads, keys only
Average of all 12 cars, 100 s each. The driver knows nothing about how either version steers.

| | Off the road (s) | Spins | Average speed (km/h) |
| --- | --- | --- | --- |
| Lake Loop | 69.3 → 0.0 | 1.6 → 0.0 | 45 → 160 |
| Forest | 21.2 → 2.3 | 2.2 → 0.0 | 100 → 146 |
| Frozen Lake | 0.0 → 0.0 | 0.0 → 0.0 | 47 → 47 |

### In the game itself
- Forest race with opponents, 12 cars at three driver speeds: 33 of 36 finished in Phase 2, 34 of 36 now. The automated player cannot reverse, so one that gets stuck counts as not finished.
- Ice drift, with a driver that slides for 8 s and then straightens up to bank the points: Varg 7,785 → 68,847, Kestrel 9,025 → 44,633, Halden 7,383 → 18,197, Rossano 31,905 → 10,461 (fewer; the slides last as long, 82 s against 89 s). Scores differ a lot with small changes in the driving.

### Computer cost
Low quality, Intel HD 620, Chrome, sound off, versions measured in turn. Differences are within normal variation.

| | Phase 2 | Now |
| --- | --- | --- |
| One car, one physics step (microseconds), city / loop | 6.8 / 9.2 | 7.2 / 9.6 |
| All game logic for one frame (ms) | 0.2 | 0.2 |
| Whole frame including the graphics card (ms), city / loop | 33.5 / 25.6 | 36.6 / 24.0 |
| Frames per second, city / loop | 32.8 / 29.3 | 30.2 / 33.3 |

## Phase 2.6: graphics
Physics, AI and game rules are untouched: the same seeded drive gives the same position for every car, 15 s each in City, Lake Loop, Forest, Frozen Lake and Police chase. Demolition differs, because its opponents share random numbers with the smoke effects; none of its rule or physics files changed.

### Speed
Low quality, Intel HD 620, Chrome, 1536 x 682 window at 125 % scaling, sound off, nothing else running by us. `playtest.perf(['city', 'loop', 'forest'])`, both versions in turn in the same tab, two rounds each.

| | Phase 2.5 | Now |
| --- | --- | --- |
| Frames per second, city | 33.7, 33.5 | 39.1, 38.8 |
| Frames per second, loop | 34.4, 34.5 | 42.4, 42.2 |
| Frames per second, forest | 35.8, 35.9 | 44.4, 43.6 |
| Whole frame including the graphics card (ms), city | 35.0, 36.3 | 30.9, 30.6 |
| Whole frame including the graphics card (ms), loop | 23.7, 22.3 | 20.0, 20.3 |
| Whole frame including the graphics card (ms), forest | 22.5, 22.6 | 20.0, 18.9 |

What paid for the new looks: scenery that is out of view or too small to see is no longer drawn (`cull.js`), cars throw their shadow from a light model, the player's car has fewer hidden triangles, Low uses nine even shadow samples, and the headlight is switched off by day.

Other quality levels, whole frame at fixed viewpoints: Medium 38 (forest) and 39 (city) ms, Ultra about 180 ms in the city. Medium is playable on this computer, Ultra is not.

### Pictures
Same seeded moment in both versions, Low quality: [set 1](graphics-before-after-1.jpg), [set 2](graphics-before-after-2.jpg). `tests/views.js` takes them again.

## Phase 2.6.1: clearer graphics, five race locations
Driving is untouched: `physics.js`, `ai.js`, `contact.js`, `specs.js`, `world.js` and `controls.js` have no changes, and the same seeded drive (15 s each in City, Lake Loop, Forest, Frozen Lake and Police chase, fresh page, same order) gives the same fingerprint as Phase 2.6. Physics stays at 120 Hz; slow motion only lets less game time pass per frame.

### Why the picture was blurry
- Low drew 921 x 442 dots and stretched them twice, first to the window and then by Windows scaling.
- Motion blur smeared everything beside the road. It is a switch in Settings, off on Low, and only light on the other levels.
- The road had 32 dots per metre and the city about 12.
- Snow edges, rock and branches had soft textures, and brake lights had a halo as wide as the car.
- All 12 cars shared one rounded body shape with black windows.

### Speed
Intel HD 620, Chrome, 1536 x 682 window at 125 % scaling. Measured on **battery**, with the virus scanner busy, so every number is lower than in the Phase 2.6 table, for both versions. Real frames counted by the browser while the test driver drives, 6 s per event. The game may lower its own picture size when it is slow, so the width used is listed too.

| Frames per second | Phase 2.6 | Now |
| --- | --- | --- |
| Low, City | 30.3, 32.5 | 33.6, 23.4 |
| Low, Lake Loop | 36.6, 34.9 | 30.6, 31.6 |
| Low, Forest | 33.1, 33.9 | 33.3, 34.7 |
| Low, picture width | 921 | 1075 (one Lake Loop run: 946) |
| Medium, City / Loop / Forest | 26.6 / 32.5 / 30.6 | 22.5 / 25.6 / 30.8 |
| Medium, picture width | 786 to 933 | 1081 |
| High, City / Loop / Forest | 13.2 / 15.7 / 22.3 | 12.1 / 13.5 / 14.6 |
| High, picture width | 921 to 1351 | 1226 to 1419 |
| Ultra, one whole frame | about 145 ms | 160 to 220 ms |

New locations on Low: Red Mesa Canyon 43.7, Azure Cliffs 37.3, Skyline Expressway 38.5, Emerald Rainforest 32.9, Ember Volcano 36.8. The first start of a location takes about 5 to 16 s behind the loading screen.

On this computer Low is the one to play. Medium is usable, High and Ultra are not.

What paid for the new looks: opponents switch to a light model sooner, mirror images and car reflections use light car models, trees and houses in the new locations have a light far version, and the costly edge smoothing (MSAA) runs on High and Ultra only. Low and Medium smooth edges with FXAA, so very thin branches can still look dotted.

### Pictures
Left Phase 2.6, right now; same place, camera, car, time of day and quality level: [world](phase-2-6-1/world.jpg), [all 12 cars](phase-2-6-1/cars.jpg), [close-ups](phase-2-6-1/car-close.jpg), [Medium, High and Ultra](phase-2-6-1/presets.jpg). New: [locations, jumps and crashes](phase-2-6-1/locations.jpg).
