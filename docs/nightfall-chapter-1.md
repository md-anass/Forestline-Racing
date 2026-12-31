# Nightfall, City of Shadows: chapter 1 report

State of 31 December 2026, version 0.2.0. The racing game stays Frostline; the story is one of its modes.

1. **Found while checking.** The pause menu's "New story" button did nothing (two things shared one name); fixed. Police caught a standing car at once; a chase in a mission now begins with nine seconds of head start. An arrest near the end of mission 6 repeated a two-minute pursuit; it now starts again from the chase.
2. **New.** Opening film of five shots (E skips it), Nightfall logo and colours inside the story only, six missions, a race that may be lost and is remembered, dusk and night set by missions, a place on the street for Marcus Vance, places where a failed mission starts again.
3. **New files.** `src/vice/logo.js`, `assets/brand/` (three SVG files), this report.
4. **Changed files.** `src/vice/` (story, play, ui, law, content), `src/race.js` (loading picture), `src/config.js` (text of the mode), `tests/vice.mjs`, `docs/vicehaven.md`, `README.md`, `desktop/package.json`, `game.js`.
5. **Kept.** Main menu, races, maps, physics, garage and saves. An older story save goes on where it was.
6. **Automated tests run.** vice, body, tracks, parts, crash, bodies, cameras, interiors, drivers, handling, dynamics, drift.
7. **Results.** All passed. tracks printed "all locations passed" but was stopped by its time limit before it had closed.
8. **Played in the browser by a test driver with real key presses.** All six missions from start to end; mission 6 in several runs, not in one go. The race was won; the lost race is only covered by the automated test. Also: arrest and "Try again", being hit by a car, clinic, dealer, saving and loading, quitting to the menu, a forest race afterwards, a new story by its button.
9. **Speed, quality Low, 1560 x 900 window, i5-7300U with HD 620.** 36 to 39 frames per second standing on the street, 44 driving at dusk, 40 driving at night. The computer was busy with other work, so other runs showed 30 to 60.
10. **Known limits.** Alex lies stiffly after a fall. Talking people have no voices and move little. The test driver was arrested several times before it got away.
11. **Not built.** Fighting, boats, motorcycles, businesses, more districts, chapters 2 to 5, touch controls.
12. **Commit.** The one that adds this file.
13. **Push.** Branch `v3/nightfall-open-world`.
