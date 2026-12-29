# Map visuals: all nine maps

Status: finished technically, waiting for the owner to play it and judge the pictures. Not visually approved yet.

The reference picture was used for quality only. The names and layouts come from the game itself; the screenshot of the map menu that the task mentions did not arrive.

## What changed

| Map | Change |
| --- | --- |
| All | Wet asphalt mirrors what is on the screen; patches, sealed cracks and worn wheel tracks in the asphalt |
| Frosthaven City | Taller glass towers, lit advertising boards, wetter streets, yellow double centre line |
| Lake Loop, Black Spruce Forest | Taller spruces, young trees, grass and stones beside the road, yellow edge lines |
| Frozen Lake | Deep blue, clear ice with long white cracks and much less loose snow |
| Red Mesa Canyon | Yellow double centre line, wooden guardrail posts, green scrub, small stones |
| Azure Cliffs | Pale layered cliffs, bluer sea, rock stacks in the surf. Its own time of day is now noon instead of dawn |
| Skyline Expressway | No polar light over the city; taller towers, light bands, a skyline all round, wetter road |
| Emerald Rainforest | About twice the trees, thicket beside the road, closed forest on far hills, wet road |
| Ember Volcano | Dark smoke sky, glowing cracks, lava falls and streams |

## What did not change (automatic)

- Race traces are identical to the old version: city, loop, forest, ice, police chase (15 s) and every car in the five race locations (20 s).
- `test:cars`, `test:driving`, `test:handling`, `test:collisions`, `test:tracks` and all parts of `test:ai` pass. In the city test one opponent spins once; that is within the limit of the test.
- No WebGL or script errors on any map on Low, in the menu, police chase, demolition, drift, time trial and free roam, on Medium (Rainforest), High (Cliffs) and Ultra (City, Volcano).

## Speed

Low, Intel HD 620, on **battery** and with other programs busy, so the numbers are low and jump about. Frames per second when the least disturbed, at full Low picture size with the automatic lowering of the resolution switched off. "Old" is Phase 2.6.1, so "new" also pays for the sharper picture of the commit before this one.

| Map | Old | New |
| --- | --- | --- |
| City | 31.2, 31.8 | 25.1, 25.8 |
| Lake Loop | 36.6, 28.4 | 30.5, 35.1 |
| Frozen Lake | 23.2, 33.0 | 20.7, 30.6 |
| Skyline Expressway | 35.1, 33.8 | 32.3, 24.9 |
| Azure Cliffs | 39.1, 36.1 | 35.7, 37.9 |

One or two runs, middle frame instead of the least disturbed one, less reliable:

| Map | Old | New |
| --- | --- | --- |
| Forest | 28.7 | 30.1 |
| Red Mesa Canyon | 17.6 | 17.2 |
| Emerald Rainforest | 28.7, 21.7 | 26.6, 22.4 |
| Ember Volcano | 29.9, 36.1 | 29.6, 30.0 |

The city lost the most, about a fifth. The mirror step itself takes 0.9 ms of about 49 ms there. Medium, High and Ultra were checked for looks, not for speed.

## Known limits

- The game is still not as rich as the reference picture. Trees, houses and cliffs are simpler shapes.
- Black Spruce Forest still has open stretches. Big trees can be hit, so adding more would change the collisions, which was not allowed. The small new trees can be driven through.
- Reflections only show what is on the screen, so they fade at the edges of the picture.
- Far hills in the Rainforest are partly painted forest. On Low, thin branches still show small steps.
- Not tested on Android or on another computer.

## Pictures

Left before (Phase 2.6.1), right now: same second of the same race, same camera, Low. Azure Cliffs is the exception: each version in its own time of day.

[Open world](open-world.jpg), [race locations](race-locations.jpg), [other modes](other-modes.jpg), [City on Ultra](ultra-city.jpg), [Volcano on Ultra](ultra-volcano.jpg)
