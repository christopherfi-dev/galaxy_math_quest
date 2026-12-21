# Why count the crates?

21 December 2026 · Conductor review with Marc’s first-tap observation · KIS-01 and KIS-03 open

[Play the development guest](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) · [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Game under review](../2026-12-21-first-paint/README.md)

Marc tapped the paper before finding the locker. The first instruction he saw was “Someone wrote, ‘Count the boxes in the stack.’” A child can follow that instruction and still have no idea what to do with the number. The instruction gives away the operation while leaving the reason for it obscure. Adding a longer sentence would leave that problem intact.

## What the child actually sees

[Arrival](dock.jpg) · [Paper first](note.jpg) · [Stack](stack.jpg) · [Optional description](rows.jpg) · [Locker](locker.jpg)

The paper and locker have matching yellow crescents. In the landscape view the paper’s crescent is small and close to the Map button. The reading card drops the mark. Tapping the stack shows “Boxes on the shelf.” The optional description names the dimensions. At the locker the player sees “What’s the secret code?” with a number field. The crescent is missing from both the reading card and the code panel. The paper could be the first thing a player touches. The game has given them a command before they have a mystery.

The [original plan](../../discoveries/STORY_THREADS.md) separates the note from the code entry. The [old line](https://github.com/christopherfi-dev/galaxy_math_quest/commit/6aa08faa476043c72a7842df56dc69f15e8e9c45) survived the art and Grade 3 passes. The [locker](../../discoveries/story.js) checks the number of rows times the number across. The loose floor crate belongs to a different secret. A child can count by ones, add groups or multiply. Success alone tells us nothing about which strategy they used. Reading the note is optional. A child who already figured it out should be able to enter the code.

The player may take a magnet or leave it. The magnet lifts a steel clip on a card. A child who adds string can instead reach a steel key to the Trophy Room. That later problem is better connected. The magnet visibly stops short. A longer reach is useful for a reason the player can see. The locker is a side mystery outside the 15 training activities. Opening it earns no ship-part mark.

Compare [Tally’s visitors’ book](../2026-12-20-first-day/before/tally-back.jpg). The pilot’s note explains why a name may appear more than once. Counting helps a player trying to find a pilot. An instruction can work when a child knows why it matters.

## How the training compares

These are design judgements from the [published handlers](../../connected/connect.js), [job review](../../ACTIVITY_REVIEW.md) and existing play evidence. Only the dock was replayed for this review. All 15 activities open focused interactions from room objects. Some start with an invitation, then open a larger panel. A close view can belong to the world if the player understands what the equipment needs and can see the result. A ship-part mark or battle card alone cannot establish that link.

| Training | What the maths controls | What to watch for |
|---|---|---|
| [Shield repair](../../connected/arrival.js) | Balance five sections, work out the gap between 60 and 95, then share the repair energy. | Does a child know why the 35 must be shared and whose ship is being fixed? |
| [Asteroid Field](../../connected/shield.js) | Change the shield shape to cover the incoming formation with the same cells. | Matching an outline may hide how the child counted. |
| [Energy Grid](../../connected/shield.js) | Keep the shield running while a mechanic takes a section offline. | Distinguish the new total in each row from the extra cells. |
| [Engine Plugs](../../connected/plugs.js) | Match supplies to empty sockets to restore the test light. | Can the child explain a spare or a shortage? |
| [Heat Scan](../../connected/heat.js) | Compare readings and cool pipes. | Does the child see why those readings change the amount of water? |
| [Star Map](../../connected/starmap.js) | Choose a route within a cooling budget. | Can the player explain how a correct sum can still leave the ship short? |
| [Weapons Coding](../../weapons/lock/stand.js) | Light odd numbers to open a practice cannon lock. | The clearest parallel to the note. Unlocking is a consequence, but why would the cannons need odd numbers? |
| [Ammo Count](../../connected/racks.js) | Prepare pairs because firing one cannon turns the ship. | Can the player explain what a spare does? This gives parity a physical purpose. |
| [Target Practice](../../connected/target.js) | Build an even total and divide power between two cannons. | Equal power explains evenness. The score window is a training rule. Can the child distinguish them? |
| [Fuel Calculation](../../connected/fuel.js) | Plan a trip that can reach each refill and compare the fuel left. | Can the child explain why a route fails before the refill? |
| [Coordinate Plotting](../../connected/signal.js) | Reconstruct the location of Scout’s last message from check-ins. | Does the child know what the points reveal and why Scout is still missing? |
| [Cargo Load](../../connected/cargo.js) | Choose seven crates including both priorities. Exactly 30 tons clears the lift and opens Power Bay. | The route changes for the player. Check whether they understand why the lift has that requirement. |
| [Circuit Connection](../../connected/circuit.js) | Match digits to values to light two rows of landing lights. | The lights respond, but the reason those values belong on those wires may feel arbitrary. |
| [Power Allocation](../../connected/allocation.js) | Exchange batteries without losing power and prepare robots for a call home. | Can the player connect the practice swap to the call? |
| [Emergency Power](../../connected/emergency.js) | Top up part-filled trays to restore life support and air pumps. | Distinguish what was already in the tray from the amount needed. |

Six tasks currently give ship-part credit, three for Shield and three for Engine. The remaining nine have practice or world effects. That distinction is separate from how well the maths belongs in the story.

## Review decision

Keep the separate clue and the optional magnet. A proposal for discussion is a real scrap of paper bearing the same obvious crescent as the locker, with a personal reminder about today’s delivery. Preserve the mark when inspecting either object. Let the child decide to count and choose a strategy. Keep a more direct clue available on request. Avoid a forced note visit, quest marker or automatic answer.

Try both discovery orders with different first-time players. Before offering help, ask what they think they found, what they might try and why. Observe whether they connect the paper to the locker, decide which crates belong and know what to do with the total. A child can ignore this mystery and still train. Compare the cannon lock with Ammo Count next. Quest and Conversation own the reason for the action, Maths owns what the player still decides, and Play owns the unbriefed retest. No change to the game or the release was made for this review.

## Evidence and limits

Reviewed branch revision `368e262` and [Pages revision e6425a7](https://github.com/christopherfi-dev/galaxy_math_quest/commit/e6425a70f4216686a4534e0b011079fb069dbfb8). The archived HTML matched the Pages blob byte for byte. [Paper-first script](note-first.py) and [log](note-first.log) use a new offline Chromium session at 852 × 326. Screen taps use the centres of known objects. This is a reproduction of the reported route. The stack varies between saves.

The [existing locker-first script](../../connected/check.py) reads the product directly from the game state, tests a wrong entry, reads the note, inspects the stack, reloads, enters the known code and exercises leaving and taking the magnet. The [repeat](locker-first.log) passed for a total of 12. Compare [the code panel](locker-first/1024-code.jpg) and [the clue](locker-first/1024-note.jpg). It verifies the mechanism. An earlier independent AI visitor solved a six-crate version, as recorded in the [review register](../../../tally07/REVIEW_LOG.md). Neither result answers Marc’s question about the first tap. No fresh pupil trial took place.
