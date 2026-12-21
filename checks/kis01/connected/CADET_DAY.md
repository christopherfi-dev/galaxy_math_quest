# Your first day starts at KIS

> **Current cast and opening, 21 December 2026.** See [the playable day](../connected/FIRST_DAY.md) before using this earlier design for dialogue or art. Lou lost a boot. Kit has lunch and sketches. Sal is back at KIS. Pip is the mechanic. Lamp Bot works in Power.

20 December 2026 · [New cadet guest](../archive/2026-12-20-first-day/KIS-First-Day.html) · [Regular station guest](../archive/2026-12-20-first-day/KIS-Station-Opening.html) · [Build and checks](README.md#rebuild-the-local-walk) · [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally demo](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

## What carries from one world to the next

**Owner decision.** A new game begins with the KIS introduction. Tally provided a demo shortcut so a player could try a later case without an earlier save. Keep its movement, doors, camera, reading controls, Bag and opportunities for discovery. Future worlds receive the player's existing cadet and ship. Opening a new world must never automatically ask the player to choose again.

**KIS 07 continuity.** Choose one of eight cadets. Keep the seven story pages, Earth in 2028, Project Second Home, flight school, five galaxies and Jo piloting the shuttle. Skip goes straight to the naming invitation. The orange ship waiting at the dock is yours. Choose a name from three, ask for three more or choose Later. My ship lets the player name or rename it and keep or change their cadet. Choosing the ship's equipment still belongs to the later training and graduation decisions. There was no choice of hull in the reference.

**Guest implementation at [a0884e1](https://github.com/christopherfi-dev/galaxy_math_quest/commit/a0884e119fb3bbf9b563ed5f3903c48daf48ad76).** The words on the seven pages come from KIS 07, Git blob `3e02d0579738851a03fb54b1d52c1561b3bbfcb8`. The page about your ship now shows the same orange craft as the dock. Jo's question combines the welcome and naming offer into a single screen. All names still come from the guest name list. The station keeps the name in My ship and in the description when the child inspects the ship. The lettering is not drawn onto the small room sprite. The classmate in the dock uses a different portrait if the player picks cadet 2.

[<img src="../archive/2026-12-20-first-day/evidence/start/390-choose.jpg" width="177" alt="Eight cadets on a phone">](../archive/2026-12-20-first-day/evidence/start/390-choose.jpg)
[<img src="../archive/2026-12-20-first-day/evidence/start/390-naming.jpg" width="177" alt="Jo offers three names and Later">](../archive/2026-12-20-first-day/evidence/start/390-naming.jpg)
[<img src="../archive/2026-12-20-first-day/before/tally-label.jpg" width="177" alt="Problem found in review. The Tally label and counters pushed the ship settings below the screen.">](../archive/2026-12-20-first-day/before/tally-label.jpg)
[<img src="../archive/2026-12-20-first-day/evidence/start/390-my-ship.jpg" width="177" alt="The corrected My ship panel shows both controls">](../archive/2026-12-20-first-day/evidence/start/390-my-ship.jpg)

The walking guest used to assume the player had already chosen. The shared engine still uses its historical internal mode name. The KIS adapter now records the opening step separately, uses the existing picker and guest name generator, and replaces the demo's version label and inaccurate status panel. The common walking controls are unchanged. The production part and activity ledger still needs integration. A previous walk keeps its room, possessions and default appearance. Use My ship to change it. The two exports differ only in their guest storage keys. Each resumes its own save. No login, pupil record, cloud sync or travel between released worlds was tested.

## What happened when I followed the pictures

I used [visible controls and screenshots](cadet_day.py) on the [previous walk](../archive/2026-12-20-tray/KIS-Pips-Tray.html) and the pinned Tally demo. [First taps](../archive/2026-12-20-first-day/before/taps.txt) include missed button requests. I knew the design history. This is a designer's walk. It cannot tell us whether a new child can read the clues, enjoy the surprise or remember where to go.

| What drew attention | What happened | What the player can decide |
|---|---|---|
| [Tally's book](../archive/2026-12-20-first-day/before/tally-book.jpg) | The rescue gives a reason to count repeated pilot names. [Back pages](../archive/2026-12-20-first-day/before/tally-back.jpg) explain why a name can occur twice. | Read the log, look behind it or close it. Preserve that structure when designing KIS jobs. |
| [KIS before the change](../archive/2026-12-20-first-day/before/kis-start.jpg) | Two small cadets, a ship and a pilot appear. A generic instruction about Earth left me to infer who I was. | The new opening puts the player in their own suit and identifies the ship. Jo is available for questions. Walking past Jo remains possible. |
| [A small door under the wing](../archive/2026-12-20-first-day/before/found.jpg) | I left the wrench. It remained there until I chose to take it much later. | A discovery and taking an item are separate decisions. |
| [Scuffs](../archive/2026-12-20-first-day/before/scuffs.jpg) | The crate moved and revealed [steps](../archive/2026-12-20-first-day/before/stairs.jpg). I could see why the [dark route](../archive/2026-12-20-first-day/before/below.jpg) was closed. | I was free to leave. I did not find the light in that first exploration. Test that connection without prompting. |
| [The pilot](../archive/2026-12-20-first-day/before/pilot.jpg) | Jo explained that five parts are needed to fly. A follow-up connected the lights to the shield. | Ask a personal question, ask about the machine or leave. Check whether children can tell five shield sections from five ship systems. |
| [Fridge](../archive/2026-12-20-first-day/before/fridge.jpg) | The jar was visible before I took it. The person by the mugs was Bea. | Put it in the Bag or leave it. How might the child work out who wants the jar? |

[The first opening trial](../archive/2026-12-20-first-day/evidence/first-trial/) used cadet 8 and the name Peaceful Dolphin. Inspecting the ship used its name, and reloading in the Dining Hall kept the same player. That trial still had two similar station pictures on consecutive pages. The final version shows the orange ship on page five. The first phone check also revealed the Tally menu problem pictured above.

## What the scripted walk checks

The [day route](check.py) uses known tap locations, choices and answers. It checks all nine main rooms, the Crawl Tunnel and the Old Store. It leaves the Trophy Room locked. The route is intentionally separate from first discovery. It cannot establish that children will work out how to reach these places.

- The cadet takes the mustard, asks Kit about lunch in Survey and shares it. The string stays in the Bag. That visit remains optional.
- The player lights just one number in Launch Bay and leaves. The [lift](../archive/2026-12-20-first-day/evidence/day/1024-locked.jpg) needs cargo. [Entering 29](../archive/2026-12-20-first-day/evidence/day/1024-mistake.jpg) keeps the seven crates selected and the lift shut. [Correcting the total](../archive/2026-12-20-first-day/evidence/day/1024-loaded.jpg) changes the room. The player walks into Power Bay and reloads there.
- Compare [the original light](../archive/2026-12-20-first-day/evidence/day/1024-partly-lit.jpg) and [the return](../archive/2026-12-20-first-day/evidence/day/1024-remembered.jpg). The selected number stays lit. The picture still needs a better reason for operating that lock. The grid asks for odds without showing why the ship needs them.
- Return through Survey, Dining, Engine, Shield and Weapons. Turn on the light, go back down the steps, follow the tracks and open the ladder to Survey. On return to the dock the [wrench is still there](../archive/2026-12-20-first-day/evidence/day/1024-still-here.jpg). The player can take it. This route did not attempt to complete every activity or earn the five parts.

## Next observation

After the player chooses or skips, ask “Which ship is yours?” Wait for a point or a tap. Then let them lead. If they enter Launch Bay, ask “What do you think will happen if you get this working?” Record their prediction, the actual response and whether they come back. Try a physical iPad and a new reader before accepting the design. Continue to check the original crate contact, Navigation doorway and walking. Keep KIS-01, KIS-02 and KIS-03 open. Keep Scout missing. Flight training leads to Voltara. The Tally case comes later.

## Check record

[Opening results](../archive/2026-12-20-first-day/evidence/opening.log) · [Mechanics and maths checks](../archive/2026-12-20-first-day/evidence/mechanics.log) · [Day route](../archive/2026-12-20-first-day/evidence/day.log) · [Manifest](../archive/2026-12-20-first-day/files.tsv)

| Viewport in offline Chromium | Observation |
|---|---|
| 390 × 844 | Reload at page two, Skip, three more names, Later, reload, name the ship via My ship, keep the name, keep the cadet, change to cadet 6 and reload. Both identity buttons fit. |
| 768 × 1024 | Walk to Dining in the previous release of this guest. Compare [before](../archive/2026-12-20-first-day/evidence/start/768-old.jpg) and [after](../archive/2026-12-20-first-day/evidence/start/768-resumed.jpg). Choose cadet 2 and a name in a separate slot. Return to the original save with the same feet, room, box array and unnamed ship. |
| 1024 × 768 | All seven pages, [ship on page five](../archive/2026-12-20-first-day/evidence/start/1024-story-5.jpg), shuttle, three more names, choice and reload. The day journey uses the regular slot, cadet 8 and Skip. |

An earlier check hit the normal “You keep your cadet” reading card and tried to use the menu too soon. The checker now acknowledges that card. The first save-upgrade test used a wait expression blocked by the guest content policy. It now checks the room without changing that policy. Under concurrent browser load one run timed out waiting 65 seconds for a reload event, with [Power Bay already visible](../archive/2026-12-20-first-day/evidence/slow-reload.jpg). A separate run allowed 120 seconds and measured 6.13 seconds to load. It kept the identity and the lit number. This is a test environment observation. The export is about 8.8 MiB and needs real phone and iPad loading checks. No evidence of pupil understanding or physical device performance follows from these results.
