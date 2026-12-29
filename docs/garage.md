# Cars and workshop, Phase 2.8

Branch `v2/phase-2-8`. All figures on this page were measured by driving the car in the game's own simulation (120 steps a second, level dry asphalt). Nothing is typed in by hand, and the workshop screen gets its numbers the same way.

## The 25 cars
The first 12 are the ones the game always had and stay open to everyone. The last 13 are new. Names and shapes are invented; every body is generated in code, with its own proportions, front, lamps and tail. No model was taken from another game and no maker's name is used.

| Car | Drive | hp | kg | 0-100 s | 0-200 s | 100-0 m | Bend g | Top km/h |
|---|---|---|---|---|---|---|---|---|
| Kestrel RS | AWD | 573 | 1480 | 3.05 | 9.2 | 33.9 | 1.13 | 342 |
| Nordwind Turbo | AWD | 578 | 1640 | 3.27 | 9.9 | 34.3 | 1.06 | 332 |
| Corsair GT | RWD | 567 | 1720 | 4.58 | 11.8 | 37.1 | 1.04 | 337 |
| Meridian S | FWD | 321 | 1720 | 6.32 | 19.5 | 41.2 | 0.97 | 282 |
| Halden V8 | RWD | 447 | 1890 | 5.61 | 16.8 | 40.1 | 0.95 | 292 |
| Varg Rally | AWD | 310 | 1520 | 4.86 | 18.8 | 38.3 | 1.02 | 254 |
| Aurelion W16 | AWD | 1336 | 1995 | 2.68 | 6.4 | 32.6 | 1.14 | 434 |
| Njord One | AWD | 1251 | 1560 | 2.48 | 5.4 | 30.1 | 1.22 | 434 |
| Rossano SV | RWD | 685 | 1500 | 3.56 | 8.4 | 32.4 | 1.15 | 353 |
| Torrente V12 | AWD | 770 | 1690 | 2.98 | 8.4 | 33.5 | 1.14 | 351 |
| Valken GT | RWD | 570 | 1600 | 4.15 | 10.7 | 34.1 | 1.10 | 323 |
| Brenner S6 | AWD | 531 | 1880 | 3.78 | 12.3 | 36.3 | 1.04 | 319 |
| Ravager 6.2 | RWD | 691 | 2010 | 6.00 | 13.5 | 38.6 | 0.96 | 329 |
| Dominion 70 | RWD | 393 | 1760 | 6.49 | 19.6 | 41.7 | 0.90 | 215 |
| Calder S8 | RWD | 666 | 1560 | 3.61 | 9.1 | 33.5 | 1.12 | 345 |
| Regent V8 | RWD | 665 | 1870 | 5.08 | 11.8 | 36.3 | 1.03 | 343 |
| Saetta V10 | AWD | 612 | 1540 | 3.07 | 9.2 | 33.9 | 1.13 | 340 |
| Volanta 1000 | AWD | 969 | 1620 | 2.58 | 6.4 | 31.6 | 1.17 | 388 |
| Ardent R | RWD | 758 | 1340 | 3.64 | 7.9 | 31.8 | 1.17 | 357 |
| Nordwind Cup | RWD | 513 | 1430 | 3.52 | 10.3 | 32.7 | 1.16 | 306 |
| Raiden R4 | AWD | 535 | 1760 | 3.68 | 11.8 | 35.1 | 1.08 | 314 |
| Akari 3.0 | RWD | 346 | 1520 | 5.29 | 16.3 | 38.6 | 1.00 | 291 |
| Brenner C3 | RWD | 540 | 1725 | 4.83 | 12.3 | 35.1 | 1.07 | 325 |
| Eisen Zero | AWD | 1067 | 1690 | 2.45 | 6.1 | 29.6 | 1.25 | 379 |
| Lindau 2.5 | AWD | 394 | 1570 | 4.14 | 14.1 | 36.8 | 1.05 | 290 |

`npm run test:cars` prints this table.

## Workshop
Garage, then the tabs Engine, Drivetrain, Handling, Body, Paint, Dyno and Builds. Q and E change tab, arrows and Enter choose, + and - or the mouse wheel zoom, dragging turns the car. A part is shown on the car, and in the figures beside the old ones, before it is bought.

- **Engine:** computer, internals, turbo, twin turbo, supercharger, intercooler, intake, exhaust, cooling, engine swaps. Sliders for boost, rev limit and low-gear power.
- **Drivetrain:** gearbox, clutch, differential. Sliders for final drive, every gear, lock, and front/rear split on all-wheel drive.
- **Handling:** springs, coilovers, compound, width, brakes, weight. Sliders for ride height, springs, dampers, both anti-roll bars, both tyre pressures, brake strength and balance, steering.
- **Body:** bumpers, bonnets, spoilers and wings, skirts, wide arches. They change downforce, drag, weight or cooling.
- **Paint:** colour, six finishes, tint, liveries, eight rims, rim colour, lamps and beam colour. These only change the look.

A slider is locked until the part that makes it possible is fitted. What cannot go on a car says why: a V12 is too long for some engine bays, +40 mm tyres need the wide body, an intercooler needs a turbo or supercharger, hybrids keep their engine. Changing which wheels are driven is not offered; all-wheel-drive cars can move power between the axles instead.

A modified car is a new set of figures given to the same vehicle simulation, so parts work together: more torque than the clutch holds slips, and a strong engine on a small radiator loses power when hot.

## Money
There was no money in the game before. Races, time trials, drift, arena and chase now pay credits; cars and parts cost credits. Selling is not possible; a part that was bought can be taken off and put back for free. Builds can be saved (six per car), loaded and set back to factory. **Open workshop** in Builds unlocks everything without touching the earned garage. Old records and settings are kept.

## What each part does
Halden V8, one part at a time, everything else factory. Its 0-100 is limited by rear grip, so power shows from 100 km/h up.

| Part | hp | kg | 0-100 s | 0-200 s | Top km/h | 100-0 m | 4th stop from 200 m | Bend at 100 g | Turn-in s |
|---|---|---|---|---|---|---|---|---|---|
| Factory | 447 | 1890 | 5.61 | 16.8 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Engine computer: Sport map | 458 | 1890 | 5.58 | 16.5 | 297 | 40.3 | 154 | 0.95 | 0.17 |
| Engine computer: Race map | 467 | 1890 | 5.56 | 16.2 | 298 | 40.3 | 154 | 0.95 | 0.17 |
| Engine internals: Cams and head work | 485 | 1890 | 5.55 | 15.8 | 304 | 40.4 | 154 | 0.95 | 0.17 |
| Engine internals: Forged pistons and rods | 506 | 1890 | 5.54 | 15.3 | 311 | 40.2 | 153 | 0.95 | 0.17 |
| Engine internals: Full race build | 544 | 1890 | 5.54 | 14.5 | 319 | 40.2 | 153 | 0.95 | 0.17 |
| Forced induction: Single turbo | 599 | 1914 | 5.58 | 13.9 | 324 | 39.8 | 153 | 0.95 | 0.17 |
| Forced induction: Twin turbo | 599 | 1928 | 5.62 | 14.0 | 324 | 39.8 | 154 | 0.95 | 0.17 |
| Forced induction: Supercharger | 562 | 1936 | 5.63 | 14.5 | 315 | 40.0 | 154 | 0.95 | 0.17 |
| Intake: Sport filter | 453 | 1890 | 5.59 | 16.6 | 296 | 40.4 | 154 | 0.95 | 0.17 |
| Intake: Race intake | 462 | 1890 | 5.57 | 16.4 | 298 | 40.3 | 154 | 0.95 | 0.17 |
| Exhaust: Sport exhaust | 455 | 1884 | 5.59 | 16.5 | 296 | 40.4 | 154 | 0.95 | 0.17 |
| Exhaust: Race exhaust | 467 | 1876 | 5.58 | 16.2 | 298 | 40.3 | 153 | 0.95 | 0.17 |
| Engine cooling: Larger radiator | 447 | 1893 | 5.62 | 16.9 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Engine cooling: Race cooling | 447 | 1896 | 5.63 | 16.9 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Gearbox: Sport gearbox | 447 | 1890 | 5.55 | 16.6 | 295 | 40.2 | 153 | 0.95 | 0.17 |
| Gearbox: Race gearbox | 447 | 1882 | 5.49 | 16.3 | 296 | 40.0 | 153 | 0.95 | 0.17 |
| Clutch: Sport clutch | 447 | 1890 | 5.60 | 16.8 | 295 | 40.3 | 154 | 0.95 | 0.17 |
| Clutch: Race clutch | 447 | 1890 | 5.59 | 16.8 | 295 | 40.3 | 154 | 0.95 | 0.17 |
| Differential: Limited-slip | 447 | 1890 | 5.61 | 16.8 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Differential: Race differential | 447 | 1890 | 5.61 | 16.8 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Suspension: Sport springs | 447 | 1890 | 5.63 | 16.8 | 295 | 40.3 | 153 | 0.95 | 0.17 |
| Suspension: Adjustable coilovers | 447 | 1890 | 5.61 | 16.8 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Tyre compound: Sport | 447 | 1890 | 5.34 | 16.6 | 295 | 38.3 | 150 | 0.99 | 0.16 |
| Tyre compound: Semi-slick | 447 | 1890 | 5.11 | 16.4 | 294 | 36.5 | 148 | 1.04 | 0.15 |
| Tyre compound: Slick | 447 | 1890 | 4.92 | 16.2 | 294 | 35.4 | 147 | 1.09 | 0.15 |
| Tyre compound: Winter | 447 | 1890 | 6.08 | 17.3 | 295 | 43.5 | 164 | 0.89 | 0.17 |
| Tyre compound: Hard drift | 447 | 1890 | 6.47 | 17.7 | 295 | 45.6 | 172 | 0.85 | 0.17 |
| Tyre width: +10 mm | 447 | 1897 | 5.57 | 16.9 | 294 | 40.0 | 153 | 0.96 | 0.17 |
| Tyre width: +20 mm | 447 | 1904 | 5.53 | 16.9 | 294 | 39.8 | 153 | 0.96 | 0.17 |
| Tyre width: +40 mm with wide body | 447 | 1929 | 5.46 | 17.0 | 292 | 39.0 | 152 | 0.98 | 0.17 |
| Brakes: Sport discs and pads | 447 | 1890 | 5.61 | 16.8 | 295 | 40.3 | 152 | 0.95 | 0.17 |
| Brakes: Carbon-ceramic | 447 | 1874 | 5.60 | 16.7 | 295 | 40.4 | 152 | 0.95 | 0.17 |
| Weight: Stripped cabin | 447 | 1814 | 5.61 | 16.4 | 295 | 40.4 | 153 | 0.95 | 0.16 |
| Weight: Carbon panels | 447 | 1739 | 5.59 | 16.0 | 295 | 40.5 | 152 | 0.95 | 0.16 |
| Weight: Race shell | 447 | 1663 | 5.61 | 15.6 | 296 | 40.5 | 152 | 0.95 | 0.15 |
| Front bumper: Sport lip | 447 | 1890 | 5.61 | 16.9 | 294 | 40.3 | 153 | 0.95 | 0.17 |
| Front bumper: Race splitter | 447 | 1890 | 5.61 | 16.9 | 294 | 40.2 | 152 | 0.96 | 0.17 |
| Rear bumper: Sport diffuser | 447 | 1890 | 5.60 | 16.8 | 295 | 40.3 | 153 | 0.95 | 0.17 |
| Rear bumper: Race diffuser | 447 | 1890 | 5.60 | 16.8 | 294 | 40.3 | 153 | 0.95 | 0.17 |
| Bonnet: Vented | 447 | 1890 | 5.61 | 16.8 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Bonnet: Air scoop | 447 | 1890 | 5.61 | 16.9 | 294 | 40.4 | 154 | 0.95 | 0.17 |
| Bonnet: Carbon | 447 | 1881 | 5.58 | 16.8 | 295 | 40.3 | 153 | 0.95 | 0.17 |
| Spoiler: Removed | 447 | 1890 | 5.61 | 16.8 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Spoiler: Ducktail | 447 | 1890 | 5.61 | 16.9 | 294 | 40.4 | 153 | 0.95 | 0.17 |
| Spoiler: GT wing | 447 | 1895 | 5.58 | 16.9 | 292 | 40.2 | 152 | 0.95 | 0.17 |
| Spoiler: Race wing | 447 | 1897 | 5.57 | 17.0 | 290 | 40.1 | 150 | 0.95 | 0.17 |
| Side skirts: Blades | 447 | 1890 | 5.61 | 16.8 | 295 | 40.4 | 154 | 0.95 | 0.17 |
| Side skirts: Race skirts | 447 | 1890 | 5.61 | 16.8 | 295 | 40.3 | 153 | 0.95 | 0.17 |
| Body kit: Wide body | 447 | 1901 | 5.62 | 17.0 | 293 | 40.4 | 154 | 0.95 | 0.17 |
| Engine: 3.8 flat-six twin-turbo | 578 | 1905 | 5.56 | 13.6 | 324 | 39.2 | 152 | 0.95 | 0.17 |
| Engine: 5.9 V12 | 567 | 1935 | 5.63 | 14.4 | 316 | 40.5 | 155 | 0.95 | 0.17 |
| Engine: 8.0 W16 quad-turbo | 1336 | 2095 | 5.98 | 14.4 | 336 | 39.6 | 162 | 0.97 | 0.17 |
| Engine: 4.0 V8 twin-turbo hybrid | 1251 | 1875 | 5.51 | 12.1 | 371 | 38.9 | 148 | 0.94 | 0.17 |
| Engine: 6.5 V12 | 770 | 1910 | 5.58 | 12.5 | 355 | 40.1 | 153 | 0.95 | 0.17 |
| Engine: 5.2 V10 | 612 | 1890 | 5.53 | 13.8 | 321 | 40.0 | 153 | 0.95 | 0.17 |
| Engine: 4.0 V8 twin-turbo hybrid | 969 | 1880 | 5.52 | 12.3 | 362 | 39.0 | 149 | 0.95 | 0.17 |
| Engine: 4.0 flat-six | 513 | 1865 | 5.48 | 15.4 | 312 | 39.9 | 152 | 0.94 | 0.17 |
| Engine: 1.6 V6 turbo hybrid | 1067 | 1855 | 5.46 | 11.3 | 394 | 38.3 | 148 | 0.94 | 0.17 |

Some parts show nothing in this table because the test is short and dry: the differential works when one wheel is unloaded, the clutch when an engine makes more torque than the old one holds, cooling after minutes at full power, coilovers through their sliders. `npm run test:parts` tests each of those in the situation it is made for.

## In the game
- The same race with the same Nordwind Turbo, 45 seconds, driven by a script at the limit of the car: stock 4th with 0-200 in 8.5 s; with computer, intake, exhaust, intercooler, gearbox, semi-slicks, brakes, carbon panels and aero 1st with 0-200 in 7.2 s. At the corner speed the tuned car held, the stock car got stuck and came last.
- All 25 cars started and drove the loop race without an error.
- Memory after choosing all 25 cars three times: 265 MB each time.
- Frames a second on the development computer, Phase 2.7 → 2.8. One run each except the loop race on Low (4 runs: 32 to 38 → 30 to 32):

| | Garage | Loop race | City race | Ice drift | Free drive |
|---|---|---|---|---|---|
| Low | 18 → 52 | 35 → 32 | 38 → 38 | 45 → 45 | 48 → 49 |
| Medium | 12 → 33 | 26 → 27 | 30 → 27 | - | - |

Other programs were using the graphics card during these runs, so differences of 2 to 3 frames are within the noise.

If a graphics driver refuses to build a shader without giving a reason, which happened twice while testing with little free memory, the game now builds it again instead of leaving that object invisible.

## Tests
- `npm run test:parts`: every part must change what the car does on the road, in the direction it promises
- `npm run test:bodies`: builds all 25 cars with every body part at three levels of detail
- `node tests/parts.mjs --table halden`: the table above, for any car
