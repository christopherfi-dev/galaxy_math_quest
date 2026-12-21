# KIS on a school day

> **Current cast and opening, 21 December 2026.** See [the playable day](../connected/FIRST_DAY.md) before using this earlier design for dialogue or art. Lou lost a boot. Kit has lunch and sketches. Sal is back at KIS. Pip is the mechanic. Lamp Bot works in Power.

**World · KIS-01–03 · informed design review at `b6429a8`.** The [Cargo guest](../connected/README.md) at `8f86946` supplies the current rooms and [job locations](../ACTIVITY_REVIEW.md). The routines and expansion below are proposals for comparison. No new walk, painting, reward or graduation decision. Designer copy with spoilers.

**Try a west loop in temporary scenery alongside the nine-room walk.** It gives cadets coming for supplies a way round Nia’s practice area, even when someone is using the model. It costs two crossings on a tour of the current work. Keep nine if people simply hunt for the missing racks or the new door hides the robot.

## Public map

Use the centre and right of this plan for the current walk. Add the left column and its three links for eleven rooms. Each line works both ways. Navigation spans two columns. The map for newcomers can stop at room names, ordinary landmarks and visible doors.

```text
                 Engine ─── Dining Hall ─── Survey ─── Launch
                   │             │                       │
Fitting Room ─── Shield ─────── Dock ─────── Navigation Bay
     │             │                                     │
   Stores ───── Weapons                                Power
```

**Jobs, team copy.** Dock `calib` · Shield `battle grid` · Engine `core species` · Survey `starmap` · Launch `drones` · Navigation `fuel hop cargo` · Power `board alloc blocks` · Weapons `racks target`. In eleven move only `racks` to Stores. Keep Nia and the [model](../weapons/targets/STATION.md) beside the wall that powers it. The practice lock stays in Launch. Dining and Fitting need no assigned exercise.

## Who was here before the shuttle?

Let the [day](../DAY_AT_KIS.md) span several lessons. No bell closes a story. Leave space beside each worker for two cadets to pass.

| Place | On the way through | A reason to stop or come back |
|---|---|---|
| Arrival Dock | Jo folds shuttle seats. A first-day trainee tests their legs near the nose. The orange ship stays on its cradle. | Name it later, see the lights from Shuttle 3 on the pad, or find Jo again after a call. Keep note, stack and loose crate apart. |
| Dining Hall | Bea dries mugs while bread rises. A cadet in one sock looks under a seat. Keep the counter and fridge door clear of the Engine door. | Warm rolls replace the dough. The fifth mug still faces the door or waits in its wrapping. The original four stay together. Keep the mustard and Kit’s island print within reach. |
| Engine | The mechanic collects spilled bolts in a tin and checks water running through copper pipes. | Hear the hiss stop at the valve. Come back from the practice sky to see which pipes have cooled. Keep the tool chest reachable when the mechanic is busy. |
| Shield | The crew runs practice waves. The lit robot can roll with one arm hanging. | After repair it waves and follows. Leave room to pass the well side by side. |
| Weapons | Nia steadies the model on its stand. Old tape marks show where previous classes stood. Keep both approaches behind the throwing line. | Watch the model once the wall supplies it. The rattling ammo box and rusty practice drone have their own bench away from the model. |
| Survey | Kit sketches a ship on a lunch wrapper at a window seat. Across the aisle, a sealed sample sits by Sal’s radio and two pictures. | Compare the green patch with the shore, revisit or revise the note. One sample cannot settle safety. The practice sky and floor grille stay clear of lunch and the east door. |
| Navigation | Pilots check routes while stores staff wheel supplies onto the lift. The chair parks to the side of the rear approach. | Return to a clear lift after loading. Scout’s last image stays evidence of a sighting. Scout remains missing. The chart drawer is independent of both. |
| Power | A technician checks reserve air. A ribbon hangs from the fan. The fixed battery hums. | A moving ribbon can show the fan is running. Earth’s reply is worth taking back to Jo. Keep the main lights and the tunnel lamp on separate circuits. |
| Launch | The radio carries dock chatter. Cadets test the practice stand beside the flight desk. | Come back to try an unlocked stand or look out before deciding to leave. Keep the blue side door, chart slot and departure controls distinct. Show the named ship here only once it leaves its cradle. |
| **Fitting Room** | Trainees fit headsets between Shield drills and range practice. A worker wipes ear pads, hangs returned sets on a drying rail and charges removable packs. | Spot a familiar patched headband back on its hook. Hear your voice in a headset. Keep the rail off the east–south turn. The charger serves portable gear only. |
| **Stores** | Staff send full practice racks east and roll empty carts back from Weapons. One cart fits the recessed dispatch bay. | Come back to the rack you left partly stocked. Look through the service window at Nia’s model. Keep the cart out of the north–east aisle and the old ammo box in Weapons. |

**Fitting Room bench, proposal for comparison with the [Launch radio](MATHS.md).** A technician checks whether a returned headset pack can last a drill. A test cradle draws constant current, then charges at fixed current. Its meter counts charge passed in equal intervals. Stop at the test limit or an early cut-out. Ordinary speech, battery voltage and the final taper near full charge would give uneven readings.

**Cast to settle.** Keep [Jo at Dock](../connected/layout.js) and Sal on the radio for this trial. The draft has Sal back. [The guest](../connected/layout.js) places the call at the shore. Leave sample transport, the missing boot’s owner and the two uses of Pip open for Quest. Only fictional trainees follow scripted routines. Check that a real classmate vanishes behind the crate before descending on a screen where it is still closed.

## Crossings and interruptions

I checked the [public links](../discoveries/rooms.js) in memory with the [shared map](../../../mechanics/world.js). Breadth-first search tracked room and set of job rooms visited, from Dock to final arrival at Launch, excluding hidden rooms and assuming the load clears on visiting Navigation. Counts measure doors only. The guest’s [lift rule](../connected/connect.js) still matters. Power has no other approach.

| All current job locations | Nine | Add only Stores west of Weapons | Add the whole loop |
|---|---:|---:|---:|
| Skip Dining entirely | 12 | 14 | 14 |
| Pass through Dining without stopping | 11 | 13 | 13 |

- **Hurry, empty Bag.** Dock → Shield → Engine → Shield → Weapons → Shield → Dock → Navigation → Power → Navigation → Launch → Survey → Launch. No breakfast, key, ladder or conversation. Inspect Launch early without leaving.
- **Take the other way.** Dock → Shield → Weapons → Shield → Engine → Dining → Survey → Launch → Navigation → Power → Navigation → Launch. A late breakfast or a walk past Bea works here. In either walk replace Weapons → Shield with Weapons → Stores → Fitting → Shield. With Stores alone the return doubles back through Weapons for the same cost.
- **Break off for a call.** Power → Navigation → Dock → Navigation → Launch. Jo is on a detour of two doors. A card handover displaces the radio topic [in the 8f86946 guest](https://github.com/christopherfi-dev/galaxy_math_quest/blob/8f86946dcd61b793a3d2e0390c3d3e1d49af82cf/checks/kis01/connected/arrival.js#L14-L38). Keep the detour optional.

## Hidden links, team only

- **[Photo walk](../archive/2026-12-20-cargo-lift/evidence/photos.log).** Dock → Shield → Dock → Crawl Tunnel → Old Store → Survey → Old Store → Survey → Dining → Dock → Dining. The loose crate and poster switch work in either order. Keep the dark retreat, hose and boot prints. The moving paper and handle on the Store side lead to a two-way ladder. Store → Tunnel → Dock → Dining → Survey takes four crossings against one by ladder. From Dock itself, Dining is quicker. Behind the curtain keep both chairs, plate wheel and original photo of three children with four mugs. Bea held the camera. Her timer lets both her and the cadet join the new photo. Keep the chest, its opening reward and the badge choice separate.
- **[Lunch walk](../archive/2026-12-20-cargo-lift/evidence/lunch.log).** Dock → Dining → Survey → Dining → Dock → Shield → Dock → Navigation → Launch → Trophy Room → Launch → Navigation → Dock. Leave the mustard and return to share it. Alternatively skip Dining via Navigation → Launch → Survey and ask about the knot. One string from Kit’s cheese sandwich wrapper lets the locker magnet reach the deep steel key. The shallow steel clip on the plastic drawer card needs no string. The Navigation drawer’s chart can go straight to the Launch slot. The cup door leads to pencils in a trophy, the Flying Pan picture and one moon card Jo can keep. Neither route opens Power.

Both logs are scripted. The new loop changes neither journey.

## Six older finds to allow for before drawing furniture

[Original actions](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L2626-L2671) · [inventory](../discoveries/field-guide/inventory.csv) · [guest items](../discoveries/rooms.js) and [workshop additions](../connected/workshop.js). Reserve the original places in both layouts. These pickups are absent in the guest. Allow leaving, returning and taking each once.

| Place | What must still fit |
|---|---|
| Shield | Galaxy poster beside the exposed switch. Taking it leaves the light on. |
| Navigation | Bolt under the rolling chair, clear of the Launch sill in both chair positions. |
| Engine | Fuse note on the pipe behind steam and oil can in the toolbox. The note describes storage. It grants no access. The oil frees the old Weapons drone’s rotor. |
| Weapons | Spare fuse beneath counters in the ammo box, accessible even without the note. Keep the box distinct from the five training racks. |
| Power | The fitted fuse stays in its box. Light reveals the loose plate over the Power star chip, separate from the Dock vent chip. |

**Smallest comparison for Play.** Approach Shield from Dock, pass a second cadet and return from Weapons with the robot still parked, then following. The proposed west sill is beside [its current position](../connected/workshop.js). Check the full turn, visible feet, reaching the robot and a return to unfinished racks from either side. Compare with nine before commissioning a west wall. Ask Quest to check whether the two supply locations make the old note misleading. Systems should verify the old drone, plate and chest rewards. No pupil, device or shared-save result here.
