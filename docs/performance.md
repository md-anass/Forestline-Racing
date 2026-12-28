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
