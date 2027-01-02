# Build a world with Tally’s mechanics

**New game or arriving player?** [KIS owns the first cadet choice and ship naming](checks/kis01/connected/CADET_DAY.md). A new world should load the same identity, appearance, ship name and earned equipment. Test both a named ship and a player who chose Later. Initialising a renderer or entering the standalone Tally demo is a separate operation from starting the full game. Never reset progress to get a chooser.

**Wide rooms** · An optional `mapWidth: 2` covers the anchor square and one square immediately west. The deck column identifies the eastern square. North and south connections stay on that column. All occupied squares are checked for overlap. This is map geometry only. [Navigation example and room trial](checks/kis01/discoveries/ROOMS.md).

[Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Play KIS](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Shared code](mechanics/world.js) · [Two-room example](mechanics/example.json)

A child who knows Tally should be able to walk into a new world, explore it and leave without a controls lesson. They should still have to work out what to do there.

**When to use this page.** For a new room, or a change to the shared controls. A repair inside a finished room doesn't need it. Choose your checks from [the table in AGENTS.md](AGENTS.md#how-much-to-check).

## Start here

Use Python 3.10+ in a checkout with `docs/rooms/img`. On the default branch keep `docs/tally-demo/art` alongside it for the box picture. From the repository root run

```sh
python3 mechanics/preview.py
```

Open the loopback address it prints. Try the back door, inspect the book and leave the pass. Walk away. Return for the pass, go through the door, try the suit and reload during the setback. Choose whether to try again or walk away. Return through the gap at the bottom. Both rooms reuse Tally paintings for testing. The people, clues and activity in a finished world belong to its own story.

To make a new world, copy **only the data** and set a new lowercase, hyphenated `id` before running it. Use trusted project data. Keep the original as a regression test.

```sh
cp mechanics/example.json mechanics/my-world.json
# Change id, name and the room data in my-world.json.
python3 mechanics/preview.py mechanics/my-world.json
```

This is a local guest rehearsal. It reads the [reference Tally client at 048902c](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/tally-demo/index.html). [The loader](mechanics/preview.py) checks its Git blob, substitutes the guest start call in memory and isolates the demo save prefix by world ID. If this branch has a different client, the loader reads the pinned commit through Git. On a shallow checkout fetch the revision printed in the error. An exact downloaded reference also works with `--client FILE --images DIR`. No build output goes into the game or Pages.

## Where to make a change

| Need | Reuse | Author for this world |
|---|---|---|
| Main controls | `touchDock`, `installDeck`, `invOpen`, `tSay`, `tOfferFind` | Mission, Hint, Call Control replies, items, rooms and map contents |
| Feet, camera and scale | `GMQWorld.makeEngine` calls Tally’s `GMQRoomsMake` with the station profile. It keeps `stationFrame`, `depthH`, `walkable`, `findPath`, `walkTo` and `tick`. | Paintings, floor, obstacles, furniture, perspective and legal standing points |
| Doors | Tap or command → `tapSpot` → walk to the sill → `shut` → `doorSet` where drawn → `goThrough` → arrival and step inside | Paired exits, visible seam, access condition, response if locked |
| Discoveries | `GMQWorld.create`, `here`, `take` and Tally’s Take or Leave choice | What can be noticed, examined, taken and found on a return visit |
| Recovery | `fail` and `resolve` for a practice activity without stakes | Why it stopped, where the cadet is safe and what they can try next |

**Why the profile matters.** Calling the room factory with a new world name changes the walking rules. In this reference, `stationWalk` selects the finer path grid, boot clearance, pace, stride and camera. Keep the logical world ID in the data. A local speed tweak or a new sprite animation creates a second version to maintain.

[world.js](mechanics/world.js) owns the rules. [shell.js](mechanics/shell.js) connects the guest interface, saves, map, commands and story callbacks. For an existing compatible host, pass its own state and hooks through the same boundary.

```js
const world = GMQWorld.create(definition, savedWorld)
const engine = GMQWorld.makeEngine(world, GMQRoomsMake, window.GMQ_ROOMS_HOST, {
  save: () => saveWorld(world.state),
  spot: id => showInteraction(world, id),
  arrive: id => describeRoom(id)
})
engine.init()
```

The host supplies those three callbacks and mounts the dock once. See the working shell for the complete wiring. A handled spot returns true. The host must share the same state object, check the current room when a choice is accepted and preserve the host pause conditions. Keep live storage and multiplayer under the existing game’s authority.

## Build one doorway before drawing a whole map

1. Give both rooms distinct IDs outside Tally’s room names. Use the painting’s 2000 × 1125 logical coordinates. Set `dark` and `lit` to art basenames, `big` to the available large width, `start` to the cadet’s feet and `depth` to measured heights near and far.
2. Trace the usable `floor`. Cut walls and solid objects out with `blocks` polygons. Use `furniture` rectangles for boot clearance. A tap box can cover the drawing. Its `stand` point must be reachable on the floor.
3. Give each spot a unique ID, lowercase name, optional aliases in `words`, a `box` [left, top, right, bottom], `stand`, `face` and response. For a permanent pickup add `item`, `label` and the `empty` response. A door’s `requires` refers to that item. The locked response should leave the thinking to the child.
4. Match the opposite exit’s `stand` exactly to the outgoing `enter`. Reverse the direction on the way back. Set `walkIn` a step inside the new room. If the door slides, align `doors[key].arriveAt`, the seam and its box with the painted doorway. The example supports one exit per compass direction. Extend the common resolver before adding multiple doors in one direction.
5. Use `fronts` for a painted object that should hide part of the cadet. Each outline has a `poly` and a `base` measured in floor coordinates. Collision and visual overlap need separate checks. The destination marker sits inside the active room behind the cadet.
6. The map derives adjacent cells from reciprocal exits on a single compass grid. Use a Tally `icon` key per room. Set `mapHidden: true` to omit an undiscovered room and its links on the map. The interaction that reveals or unlocks a secret remains a separate story rule. A ladder, portal or non-grid route needs a map extension first.
7. Try a wrong door, an interruption, a return trip and a reload. Check the same scene in both orientations. Keep each room freely explorable. A note can suggest counting cargo elsewhere. The locker can ask for the code without showing the answer. Let a cadet ask a follow-up question or leave. Optional discoveries should reward curiosity without blocking the main route.

## Keep track of each item

### One Bag, everywhere

Marc, 2 January 2027: "this needs to be organized. especially the way the bag is going to work now". The same day he passed on a yes to build it in his private copy: “Keep everything children carry, preserve existing saves and deliberately placed ship decorations. Local items first. Both ways of interacting must work.”

A child has one Bag. It looks and works the same at KIS, on Tally, on Voltara and in the ship. **It is built, in Marc's private copy only.** It goes on the children's link after he has played it and says yes.

1. **It goes everywhere with the child.** Nothing waits behind in another place, and nothing disappears.
2. **Things from this place come first.** Every other place has its own tab, with how many things are in it. KIS and Tally each have a "Key card".
3. **Every thing has its picture and its name.** Until a picture is painted, the name is enough.
4. **Starting from the Bag:** touch the thing, choose Give, Use or Join with, then touch the person or the thing. (Marc, 27 December)
5. **Starting from the person or the thing:** "Give Leo something" or "Try something from your Bag". The Bag opens, one touch picks, and the talk stays open. Both ways always work.
6. **Every person offers it** once there is something in the Bag. A thing offers it only while it is locked, broken or stuck, and only if something in the game does fit it.
7. **A mystery never names the thing.** When somebody has already asked for a thing by name, the button may name it. (Passed on by Marc, 2 January: “Avoid buttons that give away puzzle solutions. Where someone has already explicitly requested an item, use your judgement.”) The ones that do: the first-aid kit, the two notes, Ravi's recorder, the cards at their seats, Pip's key card and the cockpit key.
8. **A wrong try costs nothing.** A person answers in their own way. A thing says "That didn't work here." The child still has it.
9. **No Put and no Drop** unless a quest truly needs one. (Marc, 27 December) Things a child has already put down go back in the Bag. Treasures on the ship's shelves stay there.
10. **Nobody keeps a thing the child still needs somewhere else.** The mustard is safe on Voltara, and the FlavorBurst is safe at KIS. A few things are meant to travel, such as the broken lantern that the Nomads on Voltara mend. Those quests stay.
11. **A hundred things.** The tab for this place is open first. All its things show at once, as pictures with names, and it turns into pages only when it is full. No search and no storage rooms until children need them.

**For whoever builds it**

- There is one Bag in the code: [onebag.py](checks/kis01/revision/onebag.py), with what the child carries, the window, and a file for KIS and one for the other places. Use it. Don't write another.
- A place adds only its own list: who is here, what fits what, and what is said.
- The Conductor looks after the Bag itself. The Tally and Voltara threads look after their own lists.
- Each place keeps its own saved list. The Bag shows them together. Never copy one into another.

Marc, 27 December, on Tally's older way: "I think that's the one thing with the tally station was not good." [What KIS does, with pictures](checks/kis01/archive/2026-12-27-repairs/README.md#2-giving-and-using-things) · [The trial from the talk](checks/kis01/revision/fromtalk.py). Everything else still follows Tally.

### How items stay safe

The lantern example below shows Tally's older way, and how items stay safe.

[Review the lantern journey](https://github.com/christopherfi-dev/galaxy_math_quest/blob/codex/tally-build-07/checks/kis01/mechanics/items/README.md) · [Bag and room adapter](mechanics/items.js)

Try the lantern on the stacked crates. Take it to either bench, leave the room, reload, then find it again. Drop it on the floor and recover it by tapping it or using Actions. Back at the dock, offer it to the crew member and cancel. Confirm on a second try, reload and ask for it back.

- An item is permanent unless the spot sets `movable` and names a `picture` with 160 and 400 pixel versions in `docs/rooms/img/things`. Door keys must stay permanent.
- Use `surface.how` to define an allowed relationship. A surface marked `on` needs a `base` on the painting. The starter has one slot per target. Use separate IDs for the two benches. An unsupported relationship must leave the Bag unchanged.
- A local `recipient` declares the accepted item IDs, sprite, aspect ratio, foot position and hand position. Give requires a separate choice. Accepting, declining or asking for it back must agree with the picture.
- `taken` records discoveries. `placed` and `handed` say where an item went. The Bag is derived from those records. Use the shared rules to change ownership. Never rebuild the Bag from `taken` alone.
- Pending offers are temporary. Recheck ownership, location and eligibility before committing. Save once the child has chosen. Reopen the game both before and after a transfer. Check the original spot, destination and Bag for missing or duplicate items.

### Which lantern did I put away?

[See the two lanterns, the choice and the return trip](https://github.com/christopherfi-dev/galaxy_math_quest/blob/codex/tally-build-07/checks/kis01/mechanics/storage/README.md)

Use the gold lantern on the crates and the crystal lantern in the wooden box. Try to put the first lantern in the box before opening it. The box is full. The child still has to discover what is inside. After taking both, try `put lantern in box`. Cancel once, then choose one by picture. Walk to the hall, return and reload. Check the closed box and the Bag before retrieving the stored lantern.

- Give each item a stable ID, a distinct `label` and a picture. Use `itemWords` for shared names such as “lamp” and “lantern”. Keep `words` for the place where the item starts. Never use the place name as the item's identity.
- For enclosed storage use `surface.how` set to `in`. An optional `holder` image path under `docs/rooms/img`, `base` and `size` draw the box if it is missing from the painting. Trace its footprint and check the standing point. Leave the contents out of the room picture. Actions can retrieve a known item left here. It must never name the original hidden find.
- When a child redirects a walk, reopens the Bag during placement or reloads before arrival, the item stays put. Test this from several steps away. Check each item separately. A correct total can conceal a swap.
- This example updates the practice room from layout 1 to 2. `formerFloor` maps only the small patch occupied by the new box. A previous cadet position there moves beside it and an earlier dropped lantern moves to nearby floor. The loader checks the routes before saving. Remove this example mapping and start with layout 1 for an unrelated new world. Plan any later save changes explicitly.

## Losing, retreating and trying again

There is no single universal death rule in this Tally reference. For a new practice activity the example records a pending decision in the same room. Reload restores it. Retry reopens the activity. Leave keeps the cadet’s belongings and previous discoveries. The suit deliberately simulates failure so both choices can be checked.

Keep existing consequences intact. In the reference, `hazEnd` handles turning back on a trip, `ratsEnd` returns the cadet to the ship in the meadow and `wispEnd` ends the encounter locally. Existing battle handlers own agreed card stakes and settlement. A future hazard needs an explicit safe return point, a record of what is kept or lost and a reload test that proves the same result cannot be charged twice. A wrong maths answer alone should allow another attempt.

## Keep the ship and its cards connected

The ship in a personal card battle takes its HP and AP from all five installed versions. The battle deck travels separately. Keep the named hull, the saved version of each part, and the collection distinct. [KIS 07 battle handoff](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L9968-L9973) and [the Shield regression tests](checks/kis01/connected/shield-award.test.js) demonstrate the difference.

For ship equipment, reserve the result once before the reveal. Reuse the [release animation](checks/kis01/connected/draw.py) and [host](checks/kis01/connected/draw.js). Four card backs spin, one turns, and only gold gets the rainbow burst and large Lucky Draw message. Standard skips the orbit. Resume quietly after interruption. Install only on the player’s explicit choice. Keep the teaching example adjacent to the action. [Comparison evidence and test commands](checks/kis01/archive/2026-12-21-card-draw/README.md). The current KIS guest exercises one part. A five-part test fixture cannot establish multiplayer readiness.

## Check the code and then play

```sh
node mechanics/world.test.js
# Python Playwright and Chromium required for both browser checks
python3 mechanics/smoke.py
python3 mechanics/smoke.py --items --captures /tmp/gmq-items
python3 mechanics/smoke.py --storage --captures /tmp/gmq-storage
python3 mechanics/motion.py --captures /tmp/gmq-comparison
```

Use Node 18+ and a system Chromium or Playwright’s Chromium. Both tests intercept browser requests locally. The touch test checks both tablet orientations, including opening the Bag during a walk and the map during a door transition. The motion test drives the original Tally guest and the starter separately at 1024 × 768, with matched access and reading delays disabled. It compares room, foot position, facing, walking and transition state, stride frame and rendered height every 50 ms. Inspect the paired screenshots as well. Supply the pinned Tally art folder via `--art` if it is missing locally and Git cannot read the reference. For each new world add a journey using its actual objects. At startup the shared validator checks room links, keys, saved state and routes between authored feet positions. It samples the segments too. It cannot see a painted wall missing from the floor data.

| Compare to Tally on screen | Evidence to record before calling a room ready |
|---|---|
| Walk sideways, turn, stop, pass a crate, move near and far | Feet stay on the floor, steps and size match Tally, shadows touch the props, foreground hides the correct parts of the body. No shrinking after an interaction. |
| Try every door both ways, including a second tap midway | Approach, opening, slide, arrival, inside step and return match the art. A locked door leaves the child at the correct sill. |
| Tap the painting first, then try Actions and a typed idea | Same object and consequence. Inspecting a door leaves it closed. No floating answers or automatic pickup. A small target is usable with zoom. |
| Open Bag, map, Hint, Call Control and More during exploration | Same location and closing behavior. No lost choice, unintended movement or solution revealed. |
| Decline, retry, leave and reopen the game | Record location, item ownership, credit and the next available action. Test interrupted saves and two cadets separately in a candidate build. |
| Watch a Grade 3 learner on an actual iPad | Record what they noticed, what they thought would happen and what they tried without prompting. Separate observation from adult inference. |

## Scope and maintenance

The starter runs the real Tally client with a small room vocabulary, a door-connected compass map, protected keys, movable items, single-item storage and local handoffs. Complex containers, crew conversations, trading, live peers, multiplayer saves and battle settlement still need their existing handlers when integrating a full world. This starter does not migrate KIS or any other released world. Never replace an existing save with a fresh example.

For a Tally update, compare the named functions and artwork, deliberately update the reference commit and blob in the loader, then replay the journeys and record visible differences. Keep game publication separate from development. On the review branch the early KIS build and its older Tally copy are historical.

[Interaction architecture](https://github.com/christopherfi-dev/galaxy_math_quest/blob/codex/tally-build-07/checks/tally07/16_GMQ_Interaction_Architecture.md) · [Roles and constraints](https://github.com/christopherfi-dev/galaxy_math_quest/tree/codex/tally-build-07/checks/tally07/roles) · [Comparison checklist](https://github.com/christopherfi-dev/galaxy_math_quest/blob/codex/tally-build-07/checks/kis01/TALLY_PARITY.md) · [Review register](https://github.com/christopherfi-dev/galaxy_math_quest/blob/codex/tally-build-07/checks/tally07/REVIEW_LOG.md)

## Optional room controls for the next rehearsal

[Dining Hall example, evidence and tests](checks/kis01/crew-mess/walk/RETEST.md). Setting `roomControls: true` on the world keeps Tally’s reading guard and places short replies beside their question. The title is already in the room. Setting `edgeExit` on one room to the ID of its lower exit permits direct taps on the portion of that exit box painted below logical y = 1000. Leave it unset for other rooms. Check the neighbouring walls, controls and visible edge at both zoom levels. The exit still has to pass normal travel checks. Neither option changes the reference game.

## Optional shortcuts between rooms

[Connected KIS example](checks/kis01/connected/README.md) · [Room geometry](checks/kis01/connected/layout.js) · [Story conditions](checks/kis01/connected/connect.js)

Give each end a normal spot with its own box and standing point. Mark **both** exit objects with `shortcut: true`. Keep opposite directions and matching arrival points. Shared checks still validate foot positions and walk-in paths. These exits do not occupy a compass slot or draw lines on the public map. A world must also work with every shortcut removed.

Use the optional second argument to `startWorld(spec, scene)` for the local guest trial. A shortcut flag alone does not lock anything. In KIS, `scene.shut` routes the tap through `scene.interact` to check the story. Only the requested climb passes through to the normal travel code. Check discovery from the wrong side, leaving without climbing, reload, both directions, the public route and unrelated locks. Keep room-specific clues and rewards out of the shared walker.

## When an object replaces walkable floor

The [Dock layout](checks/kis01/connected/layout.js) uses layout 3. A room's `formerFloor` can be one migration rule or a list of rules. Each names the old layout in `from`, a box covering the displaced feet including clearance, a new standing point in `feet` and a safe floor location in `drop`. Map each supported earlier layout directly to the current one. Only the first matching rectangle applies. Leave all other positions and item ownership intact. Reopen a save on formerly clear floor, one in an unaffected area, and one with an item on the ground. The shared validation rejects unknown future layouts. See [unit checks](mechanics/world.test.js) and [guest restore checks](checks/kis01/archive/2026-12-19-cradle/route-checks/oldfloor-1024.log).

## A detail on a picture and a moving companion

The [KIS wrench study](checks/kis01/arrival/WRENCH.md) gives the handle its own spot before the ship. Set `inside` to the larger spot's ID so selecting an action and tapping that handle also picks just one target. Give the larger picture a second way to reach a small detail.

For one companion use the [shell](mechanics/shell.js) options `scene.robot` and `scene.onRobot` with the existing Tally trail. Keep the sprite and its ground point through a change in story state. In [this example](checks/kis01/connected/workshop.js), `robotAwake` enables following. The lit face already works. The [study packer](checks/kis01/connected/pack.py) adapts approach distance, bobbing and tap priority only in this guest. Compare each stop with a bystander present. A passing movement test once left a name across the boxes a child needed to count.
