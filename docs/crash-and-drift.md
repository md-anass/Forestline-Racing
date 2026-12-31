# Crashes, breakable things and drifting, Phase 2.9

Measured on the test computer: i5-7300U, Intel HD 620, Chrome. Figures come from the automatic tests unless a line says otherwise. How it feels has to be judged by hand; there is a checklist at the end.

## 1. What was wrong before
- **Drifting:** no car could hold a circle. With throttle, steering and handbrake the cars gripped again and drove off at 60 to 110 km/h in a circle 24 to 66 m wide.
- **Wood, glass and trees:** fences, crates and glass did not exist as breakable things. Lamps and signs either stood or flew off whole. Every tree was unbreakable.
- **Panels:** bumpers, bonnets and doors came off only in wrecks on the race tracks. Nothing hung loose, and side windows broke only with everything else.
- **Other drivers** kept steering and accelerating the moment they were hit, so a hard blow looked like a nudge.
- **Corner hits** hardly turned the cars, because the bodywork gripped as if it were glued.
- Loose ground on the race tracks drove like snow.

The impulse model from Phase 2.6 (momentum, mass, contact point, spin, friction, energy) was sound and has been kept.

## 2. Things that break
Speed at which a 1600 kg car breaks each object:

| Material | Objects (km/h) | What happens |
| --- | --- | --- |
| Wood | barrier 3, crate 3, direction board 3, fence 6, bench 9 | Tips over whole when slow, bursts into planks when fast |
| Glass | bus shelter panes 3 | Shatters; shards fall, settle and fade |
| Light props | cone 3, snow pole 3, bin 5 | Knocked away |
| Thin metal | sign 10 | Sways, stays bent, then breaks off |
| Strong metal | hydrant 14, lamp 22, traffic light 23 | Stops a slow car and bends; shears off when hit fast. Lamp glass breaks |
| Thin trees | spruce 38 to 74, birch 33 to 64, by size | The tree falls away from the car and lies there as a solid trunk |
| Thick trees | never | Drop branches and snow, stop the car |

New in the world: 682 fence sections, 48 road-work barriers, 120 crates and 20 glass bus shelters, plus boards, barriers and cones at the bends of the five race tracks. Buildings, rocks, guardrails and big trees do not break. Everything stands again when an event starts, or once you are more than 420 m away.

## 3. Damage to the car
Each side of the car adds up the energy it has taken.

| Level | Name | One blow into a wall, from about (1600 kg car) |
| --- | --- | --- |
| 0 | Clean | |
| 1 | Scratched | 5 km/h |
| 2 | Dented | 20 km/h |
| 3 | Severe | 42 km/h |
| 4 | Wrecked | 70 km/h |

- Bumpers, bonnet, boot and doors first hang on their hinges, then come off. Wings, mirrors, splitter and spoiler come off.
- Only the side that was hit loses parts. A hit on a corner takes the wing on that corner.
- Windscreen, rear window and side windows break one at a time. Crushed lamps go out.
- Many small blows add up.
- Damage lasts for the whole race. In free roam it is also saved for each car, until you repair it with F.
- The shape used by the physics never changes, so a dented car still drives the same.

## 4. Crash effects
- The body is squeezed for a moment before it settles in its new shape.
- A loose bonnet lifts in the wind and is torn off at speed. Doors swing in bends. A hanging bumper scrapes and throws sparks.
- Dust, sparks, paint, glass, metal and smoke grow with the energy of the blow. A light touch gives a little dust, a hard crash gives everything.
- A badly crushed front steams.
- A driver who is hit hard loses control for up to 1.7 seconds. This goes for opponents, traffic and police.
- New sounds for folding metal, wood and glass.

## 5. Drift physics
- The handbrake and power break the rear tyres loose bit by bit; how far depends on slip angle, wheel speed, load, surface and drivetrain.
- In a held drift a driver aid steadies the angle. It works only through throttle, wheel angle and tyre forces, and never turns the car by itself.
- Letting go of the steering, steering the other way or lifting off ends the slide. Braking in a bend alone does not start a spin.
- Race tracks have a surface of their own for sand, ash and grass: 86% of the grip of asphalt, with longer slides and dust in the right colour.

## 6 and 7. Donuts, left and right
Roll at about 15 to 30 km/h, then hold W, A (or D) and Space together. Once the car is turning, full power beats the handbrake, so Space may stay down or be let go. The left and right circles differ by at most 0.2 m, for every car on every surface.

| Drive | Radius on asphalt | Speed | Slip angle |
| --- | --- | --- | --- |
| Rear | 4.3 to 5.5 m | 19 to 25 km/h | 41 to 52° |
| All four | 5.9 to 6.7 m | 26 to 28 km/h | 51 to 54° |
| Front (Meridian S, handbrake held) | 9.7 m | 23 km/h | 20° |

Rear- and all-wheel-drive cars complete 1.5 to 1.9 laps in 9 seconds, the front-drive car 1. They stop the donut within 1.4 to 2.3 seconds and 5 to 10 m after throttle off and counter-steering. Less steering makes the circle wider.

| Surface | Rear drive, radius | All-wheel drive, radius |
| --- | --- | --- |
| Dirt | 1.7 to 5.6 m | 6.1 to 7.3 m |
| Snow | 1.9 to 5.7 m | 6.3 to 7.4 m |
| Ice | 5 to 8.5 m | 7.5 to 11.6 m |

A handbrake turn from 55 km/h swings the car 87 to 96° on asphalt, 81 to 88° on dirt, 75 to 81° on snow and 41 to 69° on ice in 1.6 seconds.

## 8. Drivetrains
- **Rear drive** starts a donut most easily and turns tightest. Power alone moves the tail out.
- **All-wheel drive** slides on all four wheels, faster and wider, and pulls itself straight sooner.
- **Front drive** needs the handbrake for the whole circle. Lifting off in a bend turns it in; power pulls it straight.

## 9. Speed of the game
Frames per second at the same three standing places, measured one after the other:

| Place | Low, Phase 2.8 | Low, Phase 2.9 | Medium, Phase 2.8 | Medium, Phase 2.9 |
| --- | --- | --- | --- | --- |
| Lake Loop | 44 to 47 | 46.5 | 37 | 40 |
| City | 40 | 38 | 32 | 33 |
| Forest | 40 | 40 | 30 | 32 |

- With 210 loose pieces lying around the car on Low: 45 frames per second in one run and 60 in another, against 58 to 60 without them.
- With five cars around the player being hit again and again: 40.
- A dent takes 6 to 33 ms once. The shaders for broken cars are now prepared while the game loads; before that, the first crash stopped the picture for about half a second.
- Loose pieces come from fixed pools: 170 planks and metal bits, 170 shards, 40 branches, about half of that on Low. Small props disappear sooner in the distance. Physics still runs at 120 steps a second.

## 10. Automatic tests
| Test | Result |
| --- | --- |
| `npm run test:crash` (new): materials, trees, car against car, damage levels, drift points | 27 of 27 |
| `npm run test:drift` (new): all 25 cars on asphalt, dirt, snow and ice | 706 of 706 |
| `test:collisions`, `test:handling`, `test:dynamics`, `test:driving`, `test:cars`, `test:tracks`, `test:ai` | all passed |
| `test:parts`, `test:bodies` | 434 and 1285, all passed |
| Browser: all 25 cars slide, take damage on four sides and repair (run before the last change to the handbrake) | 25 of 25, no errors |
| Browser: key combinations | 13 combinations with real key events: W+A, W+D, W+Space, W+S, S+A, S+D, Space+A, all three together, reverse with steering. Left and right mirror each other and no command sticks after the keys are released |

## Drift display
Angle, direction, speed, time, full rounds, points and multiplier (up to 5) appear while the car slides, in every mode except the arena. Points need real distance: turning on the spot earns nothing. A crash loses the combo. The Drift mode now also runs in the city, on the Lake Loop and in the forest.

## 11. Known limits
- Thick trees, buildings, rocks and guardrails never break. Shop windows in buildings do not break either.
- At most six fallen trees of each kind lie around at once; after that, further trees of that kind stand firm.
- Dents are pushed into the outer shape. There is no real inner structure, and damage does not change how the car drives or its engine.
- The front-drive car cannot hold a donut on power alone.
- On dirt and snow some heavy rear-drive cars (Dominion 70, Ravager 6.2, Halden V8, Regent V8) turn almost on the spot, at 8 to 16 km/h, more a slow spin than a wide slide.
- Trees behind the barriers of the race tracks cannot be reached.
- In the city the game is about 5% slower than Phase 2.8 on Low.
- Not tested on Android or with a gamepad.

## Try it by hand
These need a person at the keyboard; no automatic test can judge them.
1. Donut left and right with a rear-drive and an all-wheel-drive car, then stop it by steering the other way.
2. Hold a long slide through a bend and change direction.
3. Brake hard in a bend at 50 and at 120 km/h: the car should stay calm.
4. Hit another car from behind, in the door and on a corner.
5. Drive through a fence, a bus shelter, a lamp post and a thin tree.
6. Watch a loose bonnet at speed, then press F.
