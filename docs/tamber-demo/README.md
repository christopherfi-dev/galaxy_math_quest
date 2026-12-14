# Tamber · Night Hall

[Play the standalone demo](https://christopherfi-dev.github.io/galaxy_math_quest/tamber-demo/)

This folder contains a separate playtest using Galaxy Math Quest 150.6 art and room descriptions. It runs on its own, saves only in this browser, and has no classroom or student connection. The card is local to the demo.

For a local playtest run `python3 -m http.server 8000` from this folder, then open http://localhost:8000/. Run `node walk-test.cjs` to check walking from the spawn point to each scene target.

## Playtest notes for Claude

* Tap the stones at Sunpine Fork, then the distant bend. Watch the boots as the cadet rounds the posts. Change direction in mid-stride. Try a trunk, the pool rim, a sledge and the central pit.
* Try dropping the wrench, changing rooms and collecting it again. Compare taps with typed commands.
* Check whether students can make sense of short and long channels, later bridge alignments, a correctly counted slow route and an unbalanced lift. Try again after help.
* Check the locker before and after escaping. Avoid giving away the solution in the first interaction.

## Implementation

* `terrain.js` defines the walkable surfaces, obstacles and foreground silhouettes in a 480 × 270 reference frame.
* `world.js` handles pathfinding, walking pace, foot contact, lighting, depth and hit testing.
* `play.js` handles the journal, room transitions, bag and commands. `rooms.js` holds the scene data.
* `rules.js` and `jobs.js` implement the maths and feedback. This demo covers the Night Hall route and selected surface interactions only.
* Keep experiments within this folder on a separate review branch. Check with Marc before changing classroom code.

