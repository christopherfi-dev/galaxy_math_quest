# Operation Stardust, part 1: the painted station in the game (version 113)

**Date:** 30 November 2026. **From:** the Stardust builder (branch `claude/stardust-build-2026-11-30`). **For:** the main thread, then Marc.
**What it is:** version 113, for review only (the main thread's answer, 30 November). The class keeps 112 until 115.
Everything here is **[Proposal]** unless it says [Source].

## 1. What a child sees

1. **The way in is the same.** Galaxy Databa on the space map (or the Teacher's "Go to Stardust") docks at **Tally Station**. The six-room ship is gone. [Source: Marc, 30 November: "Those are fine"; the six-room ship replaced.]
2. **First visit only: "Pick your cadet."** All eight children from Marc's pictures fill the picture, as big buttons. One tap picks. [Proposal; it follows the 28 November answer "chosen from pictures".] It can be changed later from My ship ("Change my cadet").
3. **The story's three screens**, read aloud (story note §2b). Mission Control's line is last, on the cadet's radio.
4. **The Docking Bay**, painted. The child taps the floor to walk, and taps anything to look at it. Doors slide where Marc's picture paints a sliding door.
5. **All 16 rooms** on the board in story note §3a, joined by their doors, the ladder hatches, the vent, the glass door and the service door.
   - The Observatory door and the cargo door are sealed. They say why ("It shut itself when the power failed").
   - The Hangar's space doors say "They open at launch."
6. **Dark (A1)** until the power is back. B (seen only in light) and C (glow, seen only in the dark) work as Scope §5b says. The Living Quarters and the Hangar have a light switch. Glow paint shows only after the main lights have been on.
7. **The cadet is lit by each room.** This is the painted rooms piece's own light.
8. **Every job spot says "This job comes soon."** That covers the thermometers, the wall chart, the power lever, the radio, the dish, the pump, the tanks, the log screen, the food chart, the crates, the clipboard, the beds, the card table, the welcome crate and the launch console.
9. **The Chief** sits by the telescope. A child can reach her early, through the vent. She tells her story and asks for the first-aid kit.
   - She can be bandaged through the vent, but she cannot get out until the power is back.
   - Once free, she waits in Food Storage (part 2 gives her the jobs). She takes the cocoa, the presents, the badge and her stick.
10. **Mop** lies behind the fuel drums. The battery from the Power Room wakes him, and he follows the child from room to room. In the Listening Room he bumps the Observatory door. He opens the Hangar's floor hatch and finds the badge in the drain.
11. **The power, in 113 only:** the Teacher's "Tally: power back" button (the main thread's pick (a), for review). In part 2 the job brings it back.

## 2. The 25 secrets (Scope §5, its table checked line by line)

| Trail | Secrets (25) | Plain takes, not secrets |
|---|---|---|
| The birthday hunt (6) | the bike film, Ravi's notebook, the glow stars, the Galley wall panel, the speaking pipe, the nook | the two half star maps; the presents and the recorder |
| Mop's trail (5) | the height mark, the wheel tracks, the station plan, Mop, the badge | the spare battery |
| The crew's game (4) | Teo's card, Ada's card, Ravi's card, the snack tin | — |
| The pull (3) | the tally marks, the pilot's note, the Voltara page | — |
| The cook's tin (2) | the duty wheel, the cocoa | — |
| On their own (5) | the vent, the key card, the apple seeds, Ada's note, the Chief's diary | the first-aid kit (main road), the walking stick (in the locker) |

- Each secret counts once: in the Mission panel ("Secrets found: n of 25") and in `S.sd.finds`. The server's battle count reads that list, so a secret earns towards battles like any other find. The server's rule is unchanged.
- **The bike films 1 to 4 are mine** [Proposal]: crew moments (juggling oranges, a bike race, "the stars are talking", soup night). Nothing teaches or tests maths. Film 5 is the story's (Ravi's whisper).

## 3. The rooms: whose they are

- **All 16 rooms are the painted rooms thread's** (its commit 98d2716, merged): walk maps, pictures (`r01` to `r14`, plus the Docking Bay, Entry Hall and Hangar), doors, the vent, the hatches and the sealed ways.
  - My draft walk maps of the morning were dropped when its rooms came, and so were my copies of the pictures.
- **The game's copy of the piece** is byte for byte the test page's piece with one change, the HOST hook (marked [HOST]). With the hook, the piece takes the game's box, state, saving, words and cadet. `python3 -I checks/tally_rooms_sync.py` proves the copy; `--write` rebuilds it after the painted rooms thread changes its page.
- **Tap areas the story needs that its rooms do not have yet** (most secrets: the diary, the pipes, under the desk, Ada's note and drawer, the plan, the spare box, the empty bed, the locker, the bunks, the ceiling, two light switches, the tally wall, the speaking pipe, the tin shelf, the wall panel, the drum gap, behind the crates, the clipboard, the floor hatch) are added by the game at start (`TEXTRA`), on Marc's pictures [Proposal]. I have asked the painted rooms thread to put them into its rooms with its measuring. Then they leave the game.
- **The Engine Room has no lit picture yet** (Marc's R08-lit redo). Until then it is not darkened (the piece needs a lit copy to darken a room). Its light-only chalk tally shows once the power is back.
- **What the game draws itself:**
  - the glow stars and the crew's names on the Living Quarters ceiling;
  - the chalk tally marks (63, in fives) in the Engine Room;
  - small wheel tracks in the Entry Hall dust. These replace the test page's boot prints: the words say wheel tracks, so the picture must show them.
  - The sticky note on the Mission Control screen, Ravi's notebook under the bed, the cocoa tin on the shelf, the three dry plants in the Greenhouse beds, the Chief, Mop and the first-aid kit are Marc's cut-outs (C3b, C4b, C5, C6, C2), placed by the game.

## 4. Shortcuts and what is not done

1. **Not tested on an iPad.** Played only in Chromium at 1180 × 745, 820 × 1180 and 390 × 844.
2. **The game's extra tap areas** (section 3) are by eye, not measured. Furniture drawn over the cadet when it walks behind ("fronts") is not in the new rooms yet (the painted rooms thread's list).
3. **The Chief stands** (C4b's standing pose), though the story has her sitting on her blankets. She does not walk with the child after the stick; she says "Now I can keep up with you" and stays in Food Storage. Walking with the child needs a second follower in the piece.
4. **Mop follows; he does not lead.** The story has him lead the child to the Listening Room. Here he bumps the door when the child gets there with him.
5. **The three dark gaps** (under the desk, under the bed, behind the drums) do not stay dark after the power is back. The piece has no dark patch for a lit room yet.
6. **Not done, waiting on part 2 or 3:** the crew's three cards placed at the card table (J15); the recorder in the radio (J13 and the epic card); telling the Chief and Mission Control about the pull; the Chief's lines about the seeds; the badge on the crew photo; the space doors at launch.
7. **Typed words** work for north, south, east, west, up, down, look, hint, fly, and "look" or "use" with a thing's name.

## 5. Sizes, for the server thread

- The station's pictures that the game uses: about **14 MB of webp**, in `rooms/img/` beside the game's page.
  - One iPad loads only one size of each room (2360 on a Retina iPad), so about 9 MB at most.
  - The jpg copies are for old iPads without webp and are not counted.
- The server's zip must carry `rooms/img/` (main thread: to take to the server thread).

## 6. Open, for Marc (from the handoff §6; not decided here)

1. **Which part each later world upgrades.** The main thread's pick: a fixed part for each world, tied to its story, so no two worlds give the same part until all five reach Level 2. Each world raises its part one level.
2. **Whether upgrades apply to the practice deck.** Today it uses five Standard parts for both children, so upgrades show only in battles with the child's own cards.
3. **New, small:** the cadet picker is mine (all eight, once, changeable). Marc may prefer it at the very start of the game rather than at Stardust.

## 7. Tests

See `checks/RUN_ALL.md`, version 113.
