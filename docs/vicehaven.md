# Nightfall, City of Shadows: how the story is built and how to add to it

Nightfall is the open-world story inside the game: Modes, then City of Shadows. The racing game keeps its own name, menu and rules. The story lives in `src/vice/`. The racing game around it is unchanged; it only calls the story when `game.vice` is set.

| File | What it holds |
|---|---|
| `plan.js` | The city as plain numbers: streets, lanes, routes, buildings, places, traffic signals |
| `view.js` | The picture of the city |
| `walker.js`, `people.js` | A person on foot: rules and picture |
| `traffic.js`, `fleet.js` | Cars and pedestrians: rules and picture |
| `law.js` | Police cars, wanted level, arrest |
| `story.js` | The mission engine. It does not know how many chapters exist |
| `content/` | The story itself: characters, chapters, missions, lines, choices. No game code |
| `body.js`, `player.js` | Alex on foot with Jolt Physics (`jolt.js`, loaded when the story starts), and how Alex is drawn. Without Jolt the rules of `walker.js` go on |
| `logo.js` | The Nightfall mark and colours. Files for other uses are in `assets/brand/` |
| `play.js`, `ui.js` | Joins everything to keys, camera, screen and save |

`npm run test:vice` checks all of it that does not need a browser, including playing every mission once.

## Fixed characters

`content/characters.js` is the one place where age, looks, voice, personality and past of Alex Carter, Daniel Reed, Sofia Martinez, Eddie Brooks, Marcus Vance, Victor Kane and Detective Ryan Cole are written down. A content pack can add people. It cannot change these.

## Adding a chapter or a season

A pack is plain data, the same shape as `content/season1.js`:

```js
{
  id: 'season-2', version: 1,
  season: { id: 2, name: 'The Expansion' },
  chapters: [{ id: 6, season: 2, name: 'New Enemies', text: '...' }],
  cast: { mara: { name: '...', at: 'pier', looks: { ... } } },   // new people, optional
  places: { pier: { name: '...', x: 300, z: 200, yaw: 0 } },     // new places, optional
  missions: [{ id: 'first-wave', chapter: 6, name: '...', from: 'sofia', needs: ['respect'], pay: 5000, steps: [ ... ] }],
  sides: [],
}
```

Two ways to install it:

1. Put the file in `src/vice/content/`, import it in `packs.js`, call `install(season2)` and build.
2. Without building: a script that loads before `game.js` and runs `(window.FROSTLINE_PACKS = window.FROSTLINE_PACKS || []).push({ ... })`.

Every pack is checked first. One with a mistake is refused as a whole, and the reason is written to the browser's console.

### Steps a mission can use

| `do` | What the player does | Values |
|---|---|---|
| `talk` | Talks to someone | `who`, `lines`, optional `choice` |
| `scene` | Watches a short film (E skips it) | `shots`: `from`, `to`, `look`, `look2`, `secs`, `fov`, `line`, `logo`; `rel: 'car'` or `'man'` counts from the car or Alex |
| `time` | Nothing: the time of day changes | `to`: dawn, noon, dusk or night |
| `ride` | Gets into a car | |
| `go` | Reaches a place | `at` or `p`, `r`, optional `slow`, `car`, `time`, `fragile`, `chase` |
| `race` | Drives through gates | `points`, and `time` or `rivals`. With `outcome: 'race'` a lost race goes on too and stores `race:won` or `race:lost` |
| `evade` | Loses the police | `stars`. Any step can have `again: [x, z, yaw]`: whoever fails there or later starts again from it, in the car |
| `shake` | Loses pursuers | `far` |
| `tail` | Follows a car | `start`, `route`, `near`, `far` |
| `flash` | Sees a short scene | `text`, `secs`, optional `lines` |

A new kind of task (a boat trip, a fight) is one new entry in `STEPS` in `story.js`. Missions that exist are not touched by it.

### Choices that last

A `choice` stores a flag such as `kane:bold`. Any later line can ask for it with `{ if: 'kane:bold' }` or `{ not: 'kane:bold' }`, a whole mission with `when: 'kane:bold'`. Flags and relationships stay in the save for every later season.

### Chapter 1, The Arrival

| Mission | id | What happens |
|---|---|---|
| New City | `arrival` | Opening film, walk to Daniel, drive to Eddie's garage |
| Old Friend | `welcome` | Fetch a parcel at the Neon Tide, lose the police |
| First Ride | `ride` | Eddie's loop against the clock |
| Street Reputation | `underground` | Meet Marcus Vance, race two of the crew, win or lose |
| Midnight Trouble | `delivery` | A fragile delivery at night with pursuers |
| First Payment | `respect` | Follow Vance's man, see Victor Kane, lose the police |

The ids are older than the names; saves use the ids, so they stay. `was: 'welcome'` on a mission says that a save which has finished `welcome` has this one behind it too. `auto: true` starts a mission by itself in a new story, `less` pays a smaller sum after a flag, and `start` in the pack is where a new story begins.

## The save

Browser storage, inside the game's own save under `vice`: finished missions, best times, choices, relationships, place and health. Money and cars are the ones of the garage. Entries a version does not know are kept, so an older or newer pack does not erase progress. A mission that is running is not saved half-way; it starts again from its beginning.

## The plan for the seasons

Season 1, The Rise: 1 The Arrival (playable), 2 The Opportunity, 3 Rise of the Empire, 4 Betrayal, 5 The New King.
Season 2, The Expansion: 6 New Enemies, 7 The Underground Network, 8 Blood and Loyalty, 9 The International Deal, 10 Empire Under Fire.
Season 3, The Consequences: 11 The Price of Power, 12 The New Generation, 13 Old Enemies Return, 14 The Last Alliance, 15 A New War.

Only names so far, apart from chapter 1. The engine has no last chapter: when every mission is finished the city stays open until the next pack.
