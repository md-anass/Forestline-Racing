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
