# Driving, Phase 2.7

Old = commit 2868237 (Phase 2.6.1), new = branch v2/phase-2-7. Both were driven by the same script with the same key presses, 60 key readings and 120 physics steps a second, on level ground: `node tests/dynamics.mjs` and `node tests/dynamics.mjs --from <old copy>`.

## What was wrong
1. W and S together at a standstill drove the car backwards at up to 40 km/h, because the brake key turned into reverse and overruled the throttle. At speed the engine kept fighting the brakes: some cars slowed at only 0.04 to 0.2 g.
2. With S held, reverse came 0.1 to 0.3 s after stopping, so an emergency stop ended in a jump backwards of 3 to 9 m. A race finish did the same.
3. The handbrake always opened the clutch, so a burnout was impossible.
4. A car rolling backwards after a spin did not brake with S.
5. Traction control cut the engine as soon as the steering key was down, and stability control stopped any slide above 5 degrees. All 12 cars felt alike and could only slide with the handbrake.
6. The centre differential of the all-wheel-drive cars had a fixed split. The light inner front wheel spun and the rear never worked.
7. Tyres lost almost nothing when skidding or overloaded, so locked wheels stopped nearly as well as ABS.

## What changed
- **Pedals.** The gearbox remembers its direction. S brakes, the car stands for 0.35 s, then reverse engages. W and S while moving: the brake wins. W with S or Space at a standstill: the brakes hold the axle that is not driven (line lock) and the engine really spins the driven wheels.
- **Tyres.** Load matters more, a skidding tyre loses up to 30 % of its grip, and acceleration, braking and cornering still share one limit.
- **Electronics.** How far the tail may step out follows the `drift` figure each car already had. Steering against a slide with W down tells the car you want to drift.
- **Drivetrain.** An active centre clutch in the all-wheel-drive cars. Turbo engines need a moment to build boost. The automatic gearbox does not change up in the middle of a bend.
- **Steering.** Light, stiff cars turn in sooner than heavy, soft ones. With A and D both down, the one pressed last counts.
- **Front-wheel drive.** Lifting off in a bend brings the tail round a little; power pulls the car straight.
- **Camera, smoke, sound.** The camera swings more slowly in a drift. Smoke and tyre noise follow the wheels that really spin or lock.
- **Opponents.** They keep full torque without turbo delay. Traffic no longer changes its mind at an amber light.

No engine, weight, gear, brake or suspension figure of any car was changed.

## Before and after
| Car | 0-100 s | 100-0 m | 100-0 without ABS m | Bend at 100, g | 80-120 s | Turn-in s |
|---|---|---|---|---|---|---|
| Kestrel RS (AWD) | 3.13 → 3.10 | 34.9 → 35.0 | 36.3 → 42.3 | 1.15 → 1.16 | 1.82 → 1.82 | 0.19 → 0.17 |
| Nordwind Turbo (AWD) | 3.27 → 3.34 | 35.2 → 35.4 | 37.6 → 44.7 | 1.13 → 1.09 | 1.92 → 2.01 | 0.19 → 0.18 |
| Corsair GT (RWD) | 4.63 → 4.60 | 37.9 → 38.2 | 39.5 → 47.2 | 1.07 → 1.11 | 2.21 → 2.21 | 0.19 → 0.19 |
| Meridian S (FWD) | 6.44 → 6.38 | 41.4 → 42.3 | 42.9 → 52.8 | 1.01 → 0.98 | 3.58 → 3.67 | 0.21 → 0.22 |
| Halden V8 (RWD) | 5.67 → 5.64 | 40.7 → 41.1 | 42.8 → 51.7 | 1.02 → 1.01 | 3.22 → 3.22 | 0.20 → 0.21 |
| Varg Rally (AWD) | 4.80 → 4.92 | 39.2 → 39.5 | 38.4 → 44.5 | 1.06 → 1.08 | 3.31 → 3.41 | 0.19 → 0.18 |
| Aurelion W16 (AWD) | 2.72 → 2.74 | 33.6 → 33.7 | 35.7 → 42.1 | 1.21 → 1.16 | 1.34 → 1.41 | 0.20 → 0.20 |
| Njord One (AWD) | 2.52 → 2.51 | 31.0 → 31.1 | 33.9 → 39.5 | 1.26 → 1.25 | 1.16 → 1.14 | 0.19 → 0.17 |
| Rossano SV (RWD) | 3.60 → 3.62 | 33.1 → 33.4 | 35.3 → 41.6 | 1.20 → 1.18 | 1.54 → 1.63 | 0.19 → 0.17 |
| Torrente V12 (AWD) | 3.12 → 3.04 | 34.5 → 34.6 | 35.9 → 42.2 | 1.17 → 1.17 | 1.70 → 1.70 | 0.19 → 0.18 |
| Valken GT (RWD) | 4.20 → 4.22 | 34.8 → 35.2 | 37.0 → 44.3 | 1.16 → 1.14 | 1.97 → 2.06 | 0.19 → 0.17 |
| Brenner S6 (AWD) | 3.68 → 3.84 | 37.1 → 37.4 | 38.3 → 46.6 | 1.11 → 1.10 | 2.48 → 2.58 | 0.20 → 0.20 |

| Car | Tail under power at 40 / 70 / 110 km/h, deg | Same, no traction control, 40 km/h | W+S for 3 s: moved m | W+S: tread speed m/s | S and A from 100: m |
|---|---|---|---|---|---|
| Kestrel RS (AWD) | 3 / 3 / 3 → 2 / 3 / 3 | 2 → 44 | 20.9 backwards → 0.6 | 0.3 → 25.5 | 37.6 → 38.2 |
| Nordwind Turbo (AWD) | 2 / 2 / 3 → 2 / 2 / 2 | 2 → 27 | 22.5 backwards → 4.8 | 0.4 → 19.9 | 38.2 → 38.7 |
| Corsair GT (RWD) | 1 / 3 / 5 → 3 / 12 / 11 | 40 → 44 | 18.6 backwards → 0.3 | 0.6 → 23.9 | 41.1 → 42.0 |
| Meridian S (FWD) | 0 / 1 / 3 → 0 / 2 / 5 | 0 → 0 | 17.9 backwards → 1.4 | 0.3 → 18.7 | 46.4 → 48.2 |
| Halden V8 (RWD) | 0 / 3 / 5 → 10 / 13 / 11 | 41 → 43 | 15.0 backwards → 0.2 | 0.5 → 22.1 | 44.9 → 45.9 |
| Varg Rally (AWD) | 2 / 2 / 3 → 3 / 5 / 4 | 1 → 6 | 17.7 backwards → 0.2 | 0.3 → 19.0 | 43.5 → 44.4 |
| Aurelion W16 (AWD) | 2 / 3 / 4 → 2 / 3 / 4 | 6 → 47 | 24.3 backwards → 0.5 | 0.5 → 28.3 | 36.5 → 36.8 |
| Njord One (AWD) | 3 / 3 / 4 → 2 / 3 / 4 | 45 → 46 | 25.7 backwards → 0.4 | 0.6 → 31.7 | 34.0 → 34.5 |
| Rossano SV (RWD) | 2 / 3 / 4 → 2 / 3 / 4 | 42 → 45 | 21.4 backwards → 1.0 | 0.6 → 25.3 | 35.9 → 36.8 |
| Torrente V12 (AWD) | 2 / 3 / 4 → 2 / 3 / 4 | 1 → 46 | 21.4 backwards → 0.4 | 0.3 → 29.4 | 37.1 → 37.6 |
| Valken GT (RWD) | 1 / 3 / 4 → 2 / 5 / 9 | 40 → 45 | 19.4 backwards → 0.4 | 0.6 → 22.5 | 38.0 → 39.1 |
| Brenner S6 (AWD) | 2 / 3 / 3 → 2 / 4 / 4 | 5 → 44 | 20.9 backwards → 0.2 | 0.4 → 22.1 | 41.0 → 41.9 |

"Turn-in" is the time to 60 % of full rotation after pressing A at 100 km/h. Average cornering grip over all cars: asphalt 1.13 → 1.12 g, snow 0.75 → 0.69 g, ice 0.32 → 0.35 g.

A keys-only test driver, average of all cars: Lake Loop 160 → 160 km/h with 0 s off the road; Forest 146 → 143 km/h with 2.3 → 4.6 s off the road in 100 s; Frozen Lake 47 → 46 km/h.

## Known limits
- The Nordwind carries 61 % of its weight on the driven rear wheels, so its front brakes cannot hold a burnout: it creeps about 5 m in 3 s. The Meridian creeps about 1.4 m.
- With W and Space at a standstill the brakes hold the undriven axle, not always the rear one. A real handbrake would stop the rear wheels from spinning.
- With W and A held, the all-wheel-drive cars and the Rossano mostly grip while traction control is on. Turn it off for power slides.
- The Forest is a little harder than before if you keep W down in its tight bends.
- Brakes and tyres do not heat up or fade.
- All figures come from automated driving. They do not show that the cars feel right; that needs a person.

## Try it yourself
Automatic gearbox, ABS and traction control on, unless noted. Halden V8 (rear drive), Kestrel RS (all-wheel drive) and Meridian S (front drive) show the biggest differences.

- [ ] Free roam, hold W and S for 3 s: smoke, high revs, the car stays. Let go of S: it drives off.
- [ ] The same with W and Space.
- [ ] From 100 km/h hold S: it stops straight, stands a moment, then reverses.
- [ ] From 100 km/h hold S and A, then S and D: it slows and still turns.
- [ ] Brake suddenly in a race with cars around you.
- [ ] Hold W and S at 100 km/h: it brakes.
- [ ] Halden: slow bend, full W and A: the tail steps out and stays under control. Gentle bend: it just grips.
- [ ] Kestrel, same bend: it grips. Traction control off, in first gear: it slides on all four wheels.
- [ ] Meridian: fast bend, let go of W: the nose tucks in.
- [ ] Drift: A, Space for half a second, then W and taps of D. Let go of everything: it straightens.
- [ ] Brake in the middle of a drift.
- [ ] ABS off, brake hard: the wheels lock and smoke, and the steering stops working.
- [ ] Snow, ice and asphalt feel different.
- [ ] A jump on Azure Cliffs: the car lands without jumping sideways.
- [ ] Is anything too twitchy, too slow or tiring? Note the car, the speed and the keys.
