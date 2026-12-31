# Cameras and interiors

`V` goes to the next view, `Shift + V` to the one before. `C`, the View button of a gamepad and the camera button on the screen do the same as `V`. One press is one step, also when the key is held. `B` looks back while it is held.

| View | What it does |
| --- | --- |
| Chase, Close chase, Far chase | Three distances and heights. They follow like a damped spring, move back a little with speed and acceleration, and come closer under braking |
| Driver seat | Inside the car, with the car's own interior |
| Bonnet, Front bumper, Rear bumper | Fixed to the car. The positions are read off the finished body, so they also fit a car with other body parts |
| Left side, Right side | Travel beside the car and show it turning in a slide |
| Cinematic | Drifts slowly around the car |
| From above | For donuts; stops turning while the car goes round in circles |

After "From above" comes "Chase" again. Changing blends from where the camera is at that moment, round or over the car and never through it. Outside cameras stay out of house walls, barriers and the undersides of bridges.

In a slide the chase cameras turn towards the direction of travel, so the angle of the car can be seen and the road stays in the picture.

## Settings

Settings, block "Camera"; saved with the other settings: sensitivity, smoothness, distance, height, field of view, shake, wider view at speed (on/off), follow the slide (on/off, with strength), and a button that brings the defaults back.

## Interiors

`src/interior.js` builds an interior for each of the 25 cars from the list `CABINS` at its top: shape of the dashboard, instruments, centre screen or clocks, steering wheel, vents, trim, seats and colours. Saloons and grand tourers have leather, wood or metal; supercars carbon and suede; the racing cars a cage, switches and a racing display.

- Everything on the instruments is measured: engine speed, road speed, gear, water temperature, pedals, sideways force, and the time of day of the computer.
- The steering wheel turns with the front wheels.
- Dashboard and wheel stay below the driver's line of sight to the road.
- A new car needs one more entry in `CABINS`; `npm run test:interiors` says if it is missing, does not fit or copies another car.

An interior is three draw calls and 15,000 to 35,000 triangles. It is made when a drive begins and drawn only from the driver's seat.

## Limits

- The mirrors reflect the surroundings in general. They do not show the cars behind; that would need a second picture of the world in every frame.
- Seen from outside, through the glass, the cars still show the older, simpler drawing of an interior.
- There are no hands or driver, and the passenger's side is mostly outside the picture.

## Tests

- `npm run test:cameras`: real physics and real car shapes, 25 cars, 11 views, 9 situations (standing, normal and high speed, braking, reversing, cornering, drift, donuts, crash, jump). About 100 s. Names of cars may be added: `node tests/cameras.mjs kestrel cup`.
- `npm run test:interiors`: sound shapes, inside the body, free view of the road, no two alike, wheel turns the right way.
