# Gemini F and G · 23 December 2026

[Play the Dock trial](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v=45c17aca) · [Marc’s direction](../../direction/README.md#f-and-g--23-december-2026) · [Original prompt kit](../2026-12-23-room-art/README.md)

Start in the Arrival Dock. This trial has its own local cadet. Older tests and their saves stay separate. Marc approved trying the matching crates in this copy and publishing this copy only. Marc played and reported [three issues in the Dock](../../direction/README.md#f-and-g--23-december-2026).

## What changed

- F1 and G1–3 paint the Arrival Dock, Shield Bay, Crawl Tunnel and Old Store. The other six sheets provide 36 objects and states. The monitor, ship, poster, ladder, grilles, chest and curtain still change in play. The drains show their contents on inspection. The switch can be used independently of moving the crate.
- Eight crates use the same closed image. Four are stacked, four sit against the foreground wall. Children can inspect a label and choose Push, Open, Take or Leave. Six contain ordinary supplies. One slides along the wall. A different one opens. Leaving the card for later works, and taking it triggers the existing rare card reveal once per cadet. The rejected Dining Hall attraction is absent from this guest.
- A hat, button, ball, bird, pencil and spoon have short descriptions and can stay in the Bag without giving quest progress. Pip’s revised reminder is included. The remaining rooms keep earlier art until further returns. Shield uses its existing displays pending H. No changes to the approved maths, battle rules, standard deck or class accounts.

## Evidence

[First visit](player/notes.md) · A fresh AI player used the visible game without instructions about secrets, hints or access to the code. They noticed the hat, followed Jo’s request and worked out how to help the robot. Neither crate discovery came up during that visit. This tells us a short visit can pass them by. It does not tell us how easily children will find them later. The player tried the earlier fit of the same art, before the hat moved to clear the lid, the chest and coil were lowered, and standing positions were adjusted. Keep their rescue feedback for Marc. The 15 approved tasks stand.

- [Landscape](landscape.log) · [Ordinary supplies](landscape-ordinary.jpg), [same commands](landscape-sample.jpg), [opening](landscape-opened.jpg), [reward](landscape-reward.jpg) and [Bag](landscape-bag.jpg). All eight labels were distinct. The explicitly chosen card persisted after reload. A repeat visit offered no second card.
- [Portrait](portrait.log) · [Wall](portrait-pushed.jpg), [Shield Bay](portrait-shield.jpg), [inspection](portrait-well.jpg), [tunnel](portrait-tunnel.jpg), [store](portrait-store.jpg) and [return route](portrait-ladder.jpg). Checked the map before entering hidden rooms, darkness before the switch, the ladder both ways and the return walk. The first test expected Back to the room on a drain. Its picture has a Leave button. The corrected run used that button.
- [Phone](phone.log) · [Commands](phone-menu.jpg), [Dining Hall](phone-dining.jpg), [reminder](phone-note.jpg) and Pip’s recognition after reload. Small objects benefit from Zoom +. These are Chromium touch viewports. Physical devices and classroom play remain untested.

## Reproduce

Use the archived [F](originals/KIS-F.zip) and [G](originals/KIS-G.zip) with the [existing compiler](../../connected/paint/atlas.js). Run `python3 -B textures.py` to compile again or use the checked textures. [Input digests and crop boxes](compile.log). Run `python3 -B build.py` for [Station.html](Station.html) from the pinned [locker guest](../2026-12-23-locker/Locker.html), [room objects](station.js) and [paint changes](paint.js). [Export digest](build.log).

Run `python3 -B check.py landscape`, then repeat with `portrait` and `phone`. The default test loads the export offline. The portrait rerun used FG_LOCAL=1 with the same file at the loopback path in [check.py](check.py).

## Publication

[Pages revision 45c17aca](https://github.com/christopherfi-dev/galaxy_math_quest/commit/45c17aca9ae71145a232effa35b829600a2f2600) · [Deployment](https://github.com/christopherfi-dev/galaxy_math_quest/actions/runs/51293112652) · [Path and digest](publish.log) · [Versioned phone check](link.log).

Run `python3 -B check.py link 45c17aca` with the Pages commit and parent fetched. It verifies that only docs/kis-dev/fg/index.html changed, compares that exact blob to the tested [development export](https://github.com/christopherfi-dev/galaxy_math_quest/commit/71d2aca6e2324116f75825524d4b71942416a17f), then runs offline at the versioned URL.
