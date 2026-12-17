# KIS • Design the action before the room

World proposal for KIS-01 and KIS-03, 17 December. These are proposed replacements. They have no approval as art, new story facts, or new progress rules. Set the previous Gemini book aside. A painting should follow a playable test of the scene.

## Current trial after this recommendation

The proposed alternatives below were considered before the first painted build. The actual pilot places a central engine, heat scanner to its left, flight simulator on its right, red valve, toolbox and an open left door. It uses a live lamp to signal a successful plug order. The three checks can be done in any order. The [E01 prompt](GEMINI.md) supersedes earlier illustrative locations. This trial does not establish the geometry for the other rooms.

## What I would actually build first

Try Engine Bay as one interactive Tally stage. On entering, a shudder starts in a visibly incomplete engine. A pulse travels along two pipes and dies at the damaged housing. A child who touches the engine can see what could be repaired. Another child can follow a pipe to a diagnostic device. Both routes work. The child should be able to point to the thing that needs help before reading a paragraph.

**Strongest criticism.** Three attractive machines can disguise three unrelated exercises. With one triangle-shaped hole and one triangle to put in it, the picture can even do all the thinking. Another risk is that a large central engine physically hides the exit and forces the player to walk around its back. I would give the engine the centre of the composition and keep its feet against the rear wall.

**If we retain connectors.** Give a child a face-on view of a real manifold with repeated fittings. Keep a connected working section alongside the damaged section to show what a fitted connector looks like. On the bench the child selects a quantity of each part for a repair tray, then tries the tray. They can count holes, group like shapes or work in rows. Let them turn the tray around and change one quantity. A missing piece leaves a visible break. A spare stays in the tray. Avoid a number lock attached to a different machine, colour-only matching and automatic snapping that completes the count. Ask which kind is short before offering help. Changing just one broken fitting should change the order and the test result. If children simply fill the silhouettes one by one, the game has shown a matching strategy. It has little evidence about how they count groups.

**Alternative worth testing first.** Lose the separate load board. Put a large start lever and sight glass on the repaired engine. The left scanner shows three banks of cooling tubes as a picture of the real machine. The motor coughs, one bank is visibly short, and the child can compare it with a working bank. At the right, a parts bench supplies short strips of connected cells and singles. The child chooses enough cells to restore that bank and tests it with the lever. A short bank sputters, a spare stays on the bench and a complete bank turns the shaft. For a second example remove a different number of cells. Children can match, count on, count groups or compare differences. The game needs no claim about what an alien survey does to an engine. If interpreting a graph is an intended skill, the scanner can represent the same banks, with one mark per functioning tube. If the third job is a genuine independent skill, give it its own physical effect before adding a third machine. Do not preserve an arbitrary count of activities at the expense of this causal link.

## Camera and movement

Use Tally’s walk-in room view for every inhabited space. Keep the child facing the equipment. The map can still look down. A chart, scale tray, circuit bench or target face can fill the view for its own task. Those are close-ups of things the cadet touched. Leave returns to the same place, facing the source. A wide galaxy map or a plan of a loading floor can benefit from overhead geometry. No KIS walking task examined here depends on steering from above.

I used the actual Tally Docking Bay with the lower dialogue and action bar visible, the KIS 01 room definitions at 49b0f02, the KIS development canvas captures and the Tally room data in `docs/rooms/index.html`. Tally uses a 2000 × 1125 plane and a depth example of 175 units for the cadet at y=431, growing to 300 at y=990. The KIS captures show a room changing scale to fit the grid, an astronaut standing over loose items and a Power Bay label over crates. The proposals below do not inherit those placements.

Coordinates below are rough percentages of the **picture**, measured from top left. Objects use picture centres, walking points use the cadet’s feet. Back wall meets floor near y=39. Keep important detail below the corner title and Map, and above y=84. Keep y=88–100 clear for the bar. A south path should be recognisable by y=72. Place feet to one side of a device so the cadet’s head does not cover the reading, opening or handle. Trace the actual collision polygons after art approval. The numbers are starting positions for a grey-box scene, not hitboxes.

For the first mock-up I would preserve familiar neighbours while testing new interiors. They preserve routes a returning child already knows. If the story changes, move linked rooms together and retest the return direction. Keep the same one-tap walk and inspect, named exit, Bag, Call Control, Hint, Actions, Map and bottom response area used on Tally. A tap on a named door should arrive at that door on the reverse trip. Treat every convincing device, sign, window or handle as something the player can examine. A scuff can be texture. An extra gleaming button promises another action.

## The rooms

### Engine Bay • Build this first

- **Stage.** Rear wall wide inspection window into the motor centred at (50,30), anchored plinth down to y=48. Diagnostic screen at (21,32). Right test stand or alternate parts bench at (78,40). A single thick line physically connects the three. Red handwheel on the side return at (92,51), below and beside the right machine. Toolbox on a short shelf at (11,59). Warm amber edge light and clean floor. Avoid a checkerboard, floating collectibles or warning badges over every object.
- **Walk.** Enter from Shield at (50,80). Fan out via (50,67) toward (32,53), (40,57) or (69,56). From there (21,69) reaches the tools and (82,67) reaches the wheel. Keep one clear band across y=61–73. An approach at (40,57) keeps the damaged centre visible to the child's right. No walkable strip behind the motor.
- **Game.** Draw the pulses, operating parts, missing connectors, diagnostics, working state, steam, note, handwheel movement and opening toolbox separately. Give the wheel an ordinary, optional purpose such as stopping the hiss at a side service pipe. If the hiss covers the main fault, a child will reasonably think the wheel is compulsory. Keep it off the main circuit. If the star picture, unrelated alien scan or easel survives elsewhere, save it for a place where the child actually needs to navigate or investigate.

### Arrival Dock • See the problem and choose a direction

- **Stage.** Put the damaged ship on a shallow service cradle against the rear centre-right (59,38). Frame it with a wall wash. A small supply rack at (27,34), a locker with a notice beside it at (82,34), two side arches at (9,48) and (91,48). Windows high above the rack. The ship's near-side hatch faces the child. A single ordinary movable case near (27,75) has its own patch of floor.
- **Walk.** First feet at (46,74) with a clear line to the ship. A broad crossing at y=62 connects both arches. Approach the ship at (44,58), the rack at (35,53) and the locker at (74,53). Keep the movable case away from the crossing.
- **Game.** The damage, fitted parts, hatch, stock, movable case, opening, locker, notice and vent grille change independently. If the locker still uses the stock count, the shelf physically encloses the only stock to count. A low case may uncover a maintenance opening when pushed. No secret path drawn in advance. A hurried child can inspect the ship and leave either way without finding it.

### Shield Bay • Watch a shield protect something

- **Stage.** Give the room a window rather than a row of similar screens. A broad left viewport fills (12–35,19–47). A low shield control at (37,43) looks directly onto it. A split energy distributor at (63,36) connects to a ring of emitters around the glass. One flat working surface for arranging shields under that distributor. Rear exit to Engine at (49,30), east return to Dock, south to Weapons. A curling poster at (79,27), a grate front left and sleeping robot front right stay out of the main sightline.
- **Walk.** Enter from the right, follow y=61 across the floor or go straight up the middle through (49,52) to Engine. Keep (50,74) empty for the path south. Approach the window control at (28,59), the distributor at (70,56). Neither a seated robot nor a mat obstructs the centre.
- **Game.** Use the actual window for incoming groups of rocks, a moving shield and the result of redistributing energy. Enlarge the window when counting. Keep the wave on return. Add the poster, concealed switch, grate contents and robot states separately. A rock alarm should identify the affected window rather than interrupt a child who is crossing the room to see something else.

### Navigation Bay • Choose a trip and carry what matters

- **Stage.** Move the map off the walking floor to a broad inclined chart desk at (33,37). Mount a fuel gauge directly beside its route at (44,31). Rear exit to Launch at (58,30). East wall has a recessed loading bay with one broad scale at (78,49). Place the supply request at the head of the scale. A shallow drawer and rolling chair stay west of the desk, away from the left entrance.
- **Walk.** From the west arch join (24,63), (52,63), (70,64). Branch north to Launch and south to Power at (53,78). A low wheeled pallet may stand across the southern spur if the shipment must clear it. The child can reach the pallet from (43,66) before loading. The direction sign belongs above the spur. It cannot cover a weight. If nothing requires this blockage, remove it and let the child explore Power early.
- **Game.** Show the crates in the loading area, then open the loading tray face-on. A pinned order showing the two requested goods should survive every swap beside seven positions and a 30-ton requirement. Give each required item the same picture on the order and crate. Mark it received when aboard. The child chooses the set and adds. Keep physical crate positions, chair, bolt, chart, quantities and readings outside the background.

### Weapons Bay • Practise on a safe range

- **Stage.** A single broad training enclosure behind glass takes the left rear wall (28,30). Exit north toward Shield at (57,30). A padded return chute and supply rack share one bay at (77,42). A low launcher beside the glass at (32,51) leaves a clear approach. A rusty spare drone waits on the maintenance shelf at (89,59). Keep the whole room free of hovering targets in the aisle.
- **Walk.** From the rear opening travel via (57,58) to (44,63) at the launcher or (69,62) at the supply rack. Continue to (81,70) for the spare. No need to dodge targets or walk behind the launcher.
- **Game.** The same enclosure switches between practice modes. Put generated drone and target displays in it only when chosen. Keep the real-life wall game as an option. A stronger screen activity might ask the child to build a short sequence of charges, test whether two cannons can share it, then swap one hit and predict the result. It needs neither a throwing simulation nor a permanent nine-circle room. Keep the ammo box, counters and repaired drone live.

### Power Bay • Trace where the power stops

- **Stage.** A thick insulated conduit runs from a battery at (19,49) to a central distribution board at (53,32), then to a bench at (76,45). Door at (34,30) returns to Navigation. The battery’s own emergency cells sit under its transparent lid. An optional low housing for the light fuse at (89,57) connects only to the lamps. A floor plate at (71,75) remains flush until the room brightens.
- **Walk.** Enter at (34,52), cross y=63 and branch to the battery from (28,63), board from (43,54), bench from (68,60), fuse from (82,68). A child standing at the bench should still see the board react.
- **Game.** Animate the flow, broken point, values and open equipment in code. Make the required ship circuit visible even with the room lamps out. A bright ship power line can coexist with dim room lights. If that visual distinction fails, retire the optional blackout and give the fuse a smaller maintenance effect. Never ask a child to solve a secret to read a required task.

### Launch Bay • See what the repairs achieved

- **Stage.** Turn the back wall into an overlook toward stars, with one broad navigation console at (47,42). Place a second smaller practice terminal facing inward on the side at (82,48). Keep a plain approach from the front centre. The launch console should be the first obvious destination. An extra giant pad in the centre looks like another launch control.
- **Walk.** From Navigation at (50,78) walk toward (38,58) to see the console and route over the cadet’s shoulder. A clear right branch reaches the trainer at (72,62). Keep the south return visible before the first launch.
- **Game.** Carry through the child's actual route, missing repairs and first destination. If their route never changes a visible decision here, the earlier flight plan feels disposable. Make the chart slot optional. Keep the practice screen separate from the launch choice. Avoid a second copy of the docked ship visible here without a clear shared view or camera feed.

### Old Store and crawl route • A discovery with a return

- **Stage.** One small room can do both jobs. A dark low service opening on the left ends in a warm pool of light. A single old chest on the right at (70,50) leaves the top and latch visible. Show a short ribbed passage at the left edge. Give this discovery a beat of quiet.
- **Walk.** On opening the Dock gap, offer a short crawl and a way back. Stay at the threshold if unlit. When lit, enter at (23,60), approach the chest from (58,64), and return via the same opening. A separate playable corridor adds little unless it has its own decision. Preserve old tunnel saves by restoring the same side of the threshold and its switch state.
- **Game.** Add light, chest lid, held or declined badge and return response in code. No passage diagram or separate overhead camera. If a moving transition is desired, use a short side-view crawl with motion reduction and an immediate return option.

## Decision before a new art request

Build Engine Bay with flat placeholder shapes under the real Tally controls, the cadet, two conditions of the same motor and one changed tube bank. Let a child enter, touch what looks wrong, take one action and explain what changed. Watch their first tap before using Hint. If they tap the wheel first, check whether steam visually outranks the motor. If they always look for the next screen after solving the first, the connections between machines have failed. If they can remove the fault without reading the task, investigate whether the activity reveals counting or simply matching. Only after that observation choose the three-machine version or the integrated repair and commission the exact background it needs.
