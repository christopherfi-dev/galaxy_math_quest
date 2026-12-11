# Review: every thing, every doing word (version 142, 11 December)

**What was asked.** Marc found that on painted Chronosia only "look" reaches the things drawn on the screen. "open door", "talk parent", "take cat" and "take washing" all answer "You do not see that here." This review asks whether that fault, or one like it, is in every other place in version 142. Chronosia itself is left out, because a design thread is rewriting it.

**What I did.** A real browser (Playwright, Chromium) played the game file `prototypes/kis_station_sketch.html` at version 142. In every place, it stood the cadet by each thing drawn and typed the doing words: look, look at, look under, look behind, look in, take, open, use, push, drop (after a take) and talk. It also tried the words a child would use (plurals, "the door", "small door", "mum", "dad", "parent") and tapped each thing. Then it took the nouns out of every description the game gave and typed "look at" and "take" for each one. Every check is in the CSV (`GMQ_Review_Every_Thing_Every_Verb_2026-12-11.csv`), with world, screen, thing, command, answer, the echo line and a verdict. No change was made to the game.

**Grades.** **A** stops a child. **B** confuses, or breaks one of Marc's rules. **C** is small. In the CSV, NOTE marks a word from a description that is not a thing (a verb or an adjective the noun-finder picked up), or a check the script could not read. NOTE rows are not faults.

**Station findings were checked on 142.** Version 145 (work branch a1a1cf5) fixed the station's compass words and "count artifacts". None of the station findings below are about those two. They should still be checked again on 145.

## Summary

| World (handler) | Things checked | Commands tried | Faults A / B / C |
|---|---|---|---|
| KIS Station (`act`) | 50 things in 9 rooms, plus 158 named things, nouns and taps | 1,900 | 0 / 4 / 2 |
| Galactic Trade, space (`actSpace`) | 5 galaxies, the station, the beacon, the asteroids, planets by name | 222 | 0 / 2 / 1 |
| Tally Station (`tAct`) | 318 things in 16 rooms | 3,063 (450 not read) | 0 / 2 / 2 |
| Planet Voltara (`actPlanet`) | 51 things on 9 screens, about 120 description words | 1,556 | 0 / 6 / 6 |
| The 20 small worlds (`actWorld`) | 160 things, 8 on each world, plus each world's description words | 4,195 | 0 / 5 / 4 |
| Planet Xylophora (`xAct`) | 17 things, 30 description nouns | 593 | 0 / 4 / 3 |
| Planet Brindaro (`lAct`) | 10 things, the 8 bench things, 20 description nouns | 424 | 0 / 4 / 1 |
| Operation Stardust, the mission ship (`sAct`) | 22 things, 25 description nouns | 536 | 0 / 3 / 2 |
| Tamber (`tmAct`) | 296 things on 24 screens (12 outdoors, 12 in the caves) | 2,976 | 0 / 3 / 1 |
| Orrindell (`orAct`) | the things on 12 screens, with description nouns | 1,995 | 0 / 5 / 1 |
| Ossaline (`osAct`) | 64 things on 12 screens, with description nouns | 1,187 | 0 / 5 / 1 |
| Pomberra, Hethra | not in version 142 (they are on other branches) | 0 | not checked |

A fault seen in several worlds is counted once in each world. The CSV has 18,647 rows. Its verdicts count commands, not faults: one fault such as the echo can fill hundreds of rows. The answer to the question is yes. **Tamber, Orrindell and Ossaline have the Chronosia fault itself.** On them, "open", "push", "use" and "drop" never reach a drawn thing, and "take" says "You cannot take that." even for a cat that is not there. Every other world has smaller faults of the same family. Things are drawn or named but answer "You do not see that here". Doing words are missing, mostly "drop". The echo line hides the child's words.

**No fault stops a child (no A).** Every quest thing answers its tap and its main doing word. The Gumblefish can be fed four ways, "talk council" gets the crystal key, and every task on the mission ship and Xylophora opens.

**One place does it right: Tally Station.** All 318 of its things answer look, look under, look behind, look in, take, open and push. Fixed things say why they stay ("The welcome crate belongs to Tally Station. It stays here, for the crew."). Small things can be taken and put down ("You put a small mug down on the floor. It stays here."). [Proposal] Use Tally's way (`tAct` and its thing table) as the pattern when the other handlers are mended.

## The worst five

1. **Tamber, Orrindell and Ossaline have the Chronosia fault (B, every screen).** "open door", "open basket", "push hook", "use hook", "drop glove" all answer "Tap the picture to walk and to look. Or type look and a thing you see." Orrindell's side panel offers "Look in the basket", but "open basket" gets that answer. "take" answers "You cannot take that." for nearly every thing, and for things that are not there ("take cat", "take washing"). Screenshots: `painted_orrindell_open_basket.png`, `painted_ossaline_open_door.png`.
2. **Brindaro, the Long Hall (B).** Six of the eight things on the bench answer "You do not see that here" ("look quill", "take bolt", "measure chalk"). These are the very things the child measures in the quest. Screenshot: `xbs_brindaro_hall_quill.png`.
3. **The echo line hides the child's words, in every world (B).** Any word not on the game's list shows as "…". That includes words the game itself just used, and things that do answer: on Ossaline, "look slope" echoes "> LOOK …" above the slope's own words. The child cannot tell a spelling slip from a missing thing. Screenshots: `painted_ossaline_echo_look_slope.png`, `voltara_homes_look_doctor_echo.png`.
4. **The KIS Station's doors, walls and floors are drawn in every room, but "open door", "look door", "look wall" and "look floor" answer "You do not see that here." (B).** These are Marc's own Chronosia words. Nothing can be put down either: "drop wrench" answers "The station does not know that yet." Screenshot: `station_drop_wrench.png`.
5. **A doing word does the wrong big thing (B).**
   - On every small world, "take ship", "talk ship", "push ship" or "open ship" lifts off and leaves.
   - On Brindaro, "push ship" lifts off and "push measuronian" starts the lesson.
   - In space, "look asteroids" steers into the asteroid belt.
   - Screenshots: `worlds_talk_ship_lifts_off.png`, `station_space_look_asteroids.png`.

## Faults seen in many worlds

**E1 (B). The echo hides words.** It is in every world. The CSV has 54 such rows on Tally, about 135 on the station, 181 in Xylophora, Brindaro and Stardust, 914 on Orrindell and 415 on Ossaline. Cause: `echoSafe` keeps only words in `knownWords()` and turns the rest into "…". It may be on purpose, as part of the guard against unkind words. [Proposal] Add every word in each place's look texts and thing words to `knownWords()`, still checked by `rude()`. Or show the typed word whenever it passes `rude()`.

**E2 (B). No "drop".** "drop" does not work on the station, Voltara, the small worlds, Xylophora, Brindaro, Stardust, Tamber, Orrindell or Ossaline. Only Tally has it. Marc, 1 December: "you want to take everything" (take, use and leave). [Proposal] One shared drop, and "put down", for every bag thing, as Tally does it.

**E3 (B). Things a description names answer "You do not see that here."** It is in every world but Tally. The examples are listed under each world. Rule: Marc, 2 December: "Anything that mentions in a description... it must be something that we can look at."

**E4 (C). Plurals and singulars fail.** "look ships", "look vents", "look trade posts", "look thermometers", "look crate" (Stardust), "look tables" (Ossaline). [Proposal] One shared step that tries the word with and without its "s" before matching, in every handler.

**E5 (C). The made-up "under" and "behind" lines are written for rooms.** Out of doors (Voltara, small worlds, Xylophora): "You look behind the your ship. Nothing but the wall, and a cobweb." Then "look cobweb" answers "You do not see that here." [Proposal] Outdoor lines, and no "the" before a label that starts with "your".

## Each world

### KIS Station (checked on 142)

- **S1 (B). Doors, walls, floors, windows, ceilings and lights are drawn in every room but are not things.** In the Arrival Dock, Engine Room, Nav Bay, Power, Shield and Weapons rooms, the child types "open door", "look door", "look wall", "look floor" or "look window". The game answers "You do not see that here." Marc's own example on Chronosia was "open door". Rule: Marc, 2 December. [Proposal] One shared set of room things (door, wall, floor, window, ceiling, lights) with short answers. "open door" could say where the door leads.
- **S2 (B). No drop.** The child opens the hatch and gets the wrench, then types "drop wrench". The game answers "The station does not know that yet. Try: look, take, open, push, use, go." Screenshot: `station_drop_wrench.png`. Rule: Marc, 1 December.
- **S3 (B). Named parts of things answer "You do not see that here."**
  - The vent says "Four screws hold it shut", but "look screws" and "take screws" fail, and the echo is "look …". Screenshot: `station_vent_screws.png`.
  - The same happens for:
    - the fuse (ammo box and fuse box)
    - the toolbox's lid and oil
    - the launch console's slot ("There is a thin slot on…")
    - the robot's arm
    - the window's star and rocks
    - the easel's paper
    - the crate stack's rows
    - the gems' diamond
    - the junk pile's rotor
  - [Proposal] Give each named part a word and a short look on its thing.
- **S4 (B). The echo hides words** (E1). For example, "look ships" echoes "look …".
- **S5 (C). Plurals fail.** "look ships", "look vents", "look lockers", "look consoles", "look boxes", "look posters", "look windows" all answer "You do not see that here."
- **S6 (C). The lost bolt cannot be looked at after it is taken.** "take bolt" answers "You take the lost bolt. The station gives you a card for it." Then "look bolt" and "use bolt" answer "You do not see that here", and the bag is empty. The bolt became a card, but the child was told they took a bolt.

### Galactic Trade (space)

- **G1 (B). "look" starts a journey or a hazard.** "look asteroids" answers "You steer into the asteroid belt, for practice." "look numerix" or "look metrica" from another galaxy answers "You fly to Galaxy Numerix." The child asked to look, not to fly. Rule: CLAUDE.md, looking never does the next step for the child. Screenshot: `station_space_look_asteroids.png`. [Proposal] "look X" describes it and says "To fly there, type: fly to X."
- **G2 (B). The echo hides words.** "look moon" echoes "look …", though Tamber is called a moon on the same map. Screenshot: `station_space_look_moon.png`.
- **G3 (C). take, open, push, use and drop on anything in space answer "Tap a galaxy. Or type: fly to numerix."** "take star" or "take galaxy" deserves its own line.

### Tally Station

Tally is the model (see above). Its faults are small.
- **T1 (B). "use" on the room's fixed things finds nothing to do.** "use lamp", "use grate", "use console", "use keyboard", "use pipe", "use cushion" and "use glass doors" answer "Tap a thing in the picture to look at it. Or type: north, south, east, west." This answer appeared 84 times. For the console and keyboard in the Control Room, a child would expect something to happen.
- **T2 (C). "talk to" a thing answers the same way, or gives the look words.** "talk to lamp" gives the "Tap a thing…" line. "talk book" and "talk to ship" give the look text.
- **T3 (C). The floor and wall are drawn, but the game says there are none.** "look floor" answers "You look for a floor, but there isn't one in the Docking Bay." "look wall" answers the same way.
- **E1 also applies.** "look moon" echoes "look …".

### Planet Voltara

- **V1 (B). The people the story names cannot be talked to or looked at.**
  - In the Energy Council Hall, Lumi says "You came! I'm Lumi." "talk lumi" answers "You do not see that here." So do "look lumi", "talk pink" and "talk green".
  - Home Street names "a doctor", and Market Street names "an actor" and "guests". None of them answer. Screenshot: `voltara_hall_talk_lumi.png`.
- **V2 (B). The singular of a place fails.** "look hotel", "look school", "look park", "look restaurant" and "look shop" all fail. The signs use the plural.
- **V3 (B). Drawn or named things answer "You do not see that here".** Examples:
  - in Nomad Hollow, the glassmaker's jars and shelf
  - in the Council Hall, the windows and pillars
  - the hospital's lamp, and the fridges on Home Street
  - the stage, scoreboard and timetable on Market Street
  - on Factory Row, the machines, boxes, sorting belt, pumps and smoke
  - the Landing Meadow's grass, hills and flowers
  - the tunnel and its wall
- **V4 (B). The echo hides words** (E1).
- **V5 (B). A FlavorBurst can be taken but not put down.** "drop fruit" answers "Start with a doing word…". "put down fruit" answers "Use the FlavorBurst on what? Tap a thing."
- **V6 (B). The "under" and "behind" lines put a wall and a cobweb outdoors** (E5). "look behind ship" answers "You look behind the your ship. Nothing but the wall, and a cobweb."
- **V7 to V12 (C).**
  - Look under, behind and in on people repeat the plain look text.
  - "touch" is not a Voltara word.
  - After "push rock", the rock answers nothing.
  - "take zebra" gives the Zoo's energy text.
  - Plurals fail.
  - "give fruit to butterfly" answers "Nothing happens."

### The 20 small worlds

- **W1 (B). Any doing word on the ship leaves the world.** "take ship", "talk ship", "push ship", "open ship" and "use ship" all answer "You lift off from Ello…". This happens on all 20 worlds. Screenshot: `worlds_talk_ship_lifts_off.png`. [Proposal] Only "fly", "launch" and "leave" lift off.
- **W2 (B). Nothing can be taken or dropped.**
  - "take lamp tree" answers "A lamp fruit goes dark in your hand.", but the bag stays empty.
  - "take fruit" answers "You do not see that here", though the text says "Its fruits look like lamps".
  - "drop stone" answers "Ello does not know that yet."
- **W3 (B). The sky and far scenery are named but cannot be looked at.** "look sky" and "look peaks" fail on every world. So do the dunes, sea and towers, and the trade post's goods and gems.
- **W4 (B). The shell box is named but cannot be looked at.** After the seed is found, the game says "The shell box under it is open and empty." "look box" fails.
- **W5 (B).** The wall and cobweb outdoors (E5).
- **W6 to W9 (C).**
  - On the hiding thing, "look in puff ball" does the look under.
  - Look under or behind the creature repeats its look text.
  - "take trade post" gives its sales text.
  - Plurals fail.

### Planet Xylophora

- **X1 (B). After "take stone", the stone cannot be looked at, used or dropped.**
  - "take stone" answers "You take the flat stone with the leaf print."
  - "look stone" answers "You have not found that yet. Walk into the mist."
  - "drop stone" and "bag" answer "Xylophora does not know that yet."
  - The bag's words for it are print, fossil and flat. Screenshot: `xbs_xylo_stone.png`.
- **X2 (B). Named things answer "You do not see that here".** These are:
  - the tent's tools and plans
  - the Chief's plan and suit
  - the cutters at the survey post
  - a pine branch
  - the herder's grass
  - the sand in the ring
  - the giant's ridges
  - the order board's posts
  - the smoke from the camp

  "look rope" walks the cadet away to the offcuts heap.
- **X3 (B). The Sun Ledge and the building ground cannot be tapped.** The tap only walks.
- **X4 (B).** The echo hides words (E1).
- **X5 to X7 (C).**
  - The wall, cobweb and "the your ship" lines outdoors.
  - Look in, under and behind on people repeat the look text.
  - Plurals fail, and there is no drop.

### Planet Brindaro

- **B1 (B). There is no take, drop, look under, look behind or look in. Each one repeats the look words.**
  - "take rod" answers "The measuring rod. It is one metre long. Every mark on it has gone."
  - The TAKE and OPEN buttons are on the desk, so the child is invited to try.
  - "push ship" lifts off at once, and "push measuronian" starts the lesson.
- **B2 (B). Six of the eight bench things in the Long Hall answer "You do not see that here".** Only key and pencil answer, and they give the bench's words. Screenshot: `xbs_brindaro_hall_quill.png`.
- **B3 (B). Named things fail.** These are:
  - the tape that "curls behind it like a tail"
  - the signpost's numbers
  - the sawdust and whiskers
  - the rod's marks
  - the bent rulers in the Rift
  - the swirl's eyes and lines
- **B4 (B). The echo hides words** (E1). For example, "look quill" echoes "> LOOK …".
- **B5 (C).** No drop, and plurals fail.

### Operation Stardust (the mission ship)

- **S-1 (B). Many named things answer "You do not see that here", and nothing can be taken.**
  - The photo on each bunk (screenshot `xbs_stardust_photo.png`).
  - The watering can's note, tap and handle. The note holds the watering question.
  - The Chief's pencil and list.
  - A single crate, its label and the packs. Only "crates" works.
  - The soil and the headset.
- **S-2 (B). Look under, behind and in repeat the look words, or open the close-up.** For example, "look under chart" opens the chart.
- **S-3 (B).** The echo hides words (E1).
- **S-4 and S-5 (C).**
  - "look at chart" beside the Chief's screen walks to the Control Room's chart.
  - "look at gauge" beside the glass tank walks to the Reserve tank.
  - There is no drop, and plurals fail.

### Tamber

- **Tm1 (B). The Chronosia fault, as in O1.** "open", "push", "use" and "drop" answer "Tap the picture to walk and to look. Or type look and a thing you see." The rows: open 268 of 344, push 224 of 296, use 224 of 368, drop 72 of 72. "open the door" in the washing place gets the same answer. In the first cave, "open the door" gives the slab's look words ("There is no handle on this side"), which is fair.
- **Tm2 (B). Nothing can really be taken.** "take" answers "You cannot take that." for 272 things, and for "take cat" and "take washing". For the other 72, "take" gives the look words and nothing goes into the bag. For example, "take lantern" answers "A portable lantern: a cage of dark stone ribs…", "take sap" and "take chip" do the same, and then "drop sap" answers "Tap the picture…". The lantern and the glowsap chip are things a child would want to carry (Marc, 1 December).
- **Tm3 (B). The echo hides words** (E1). It shows on 996 rows.
- **Tm4 (C).** "talk" to a thing answers "Nobody here answers." That is fair. But "use sap" after "take sap" gives the look words.
- **Good:** look under, look behind and look in all have their own answers on Tamber ("You prise up a loose edge. More rock underneath…"). Not one drawn thing answered "You do not see that here".
- **Not checked on Tamber:** nouns from the descriptions, and taps. A faster script was used after the first run was lost.

### Orrindell

- **O1 (B). The Chronosia fault.**
  - "open", "push", "use" and "drop" on every drawn thing answer "Tap the picture to walk and to look. Or type look and a thing you see." The rows: open 122 of 122, push 98 of 98, use 63 of 103, drop 12 of 17.
  - "open door" and "open small door" get the same answer.
  - The side panel offers "Look in the basket", but "open basket" fails. Screenshot: `painted_orrindell_open_basket.png`.
- **O2 (B). "take" says "You cannot take that." for 117 of the 122 things tried.** That includes things that are not there: "take cat" and "take washing". A child is told a cat exists. Five small things can be taken: the blue glass, the hand mirror, the woven shoes, the reed pole and the glove. After taking one, "drop" answers "Tap the picture…".
- **O3 (B). Named things fail.** "look at mirror", "look at door", "look at drawer", "look at blanket", "look at pegs", "look at roof", "look at wall", "look at floor" and "look at stilts" all answer "You do not see that here". These nouns were picked from the screens' own descriptions by a script. A few may belong to another screen.
- **O4 (B). The echo hides words** (E1). It shows on 914 rows, including real things: "open basket" echoes "> OPEN …".
- **O5 (B). "talk mum", "talk dad" and "talk parent" where nobody stands answer "Nobody here answers."** That is fair. But "look at mum" answers "You do not see that here", and where Bram Dask stands, "talk mum" talks to him. This is only a NOTE. The real fault is O2's "take cat".
- **O6 (C).** Plurals fail ("look at stones", "look at hooks", "look at baskets").

### Ossaline

- **Os1 (B). The Chronosia fault, as in O1.** "open door" on the landing slope, where two huts with doors are drawn, answers "Tap the picture to walk and to look. Or type look and a thing you see." Screenshot: `painted_ossaline_open_door.png`. The rows: open 87 of 87, use 66 of 66, push 63 of 63, drop 15 of 15.
- **Os2 (B).** "take" says "You cannot take that." for 84 of 87 things, and for "take cat" and "take washing". Three things can be taken: the loaf, the strip and the crossing boots. None can be dropped.
- **Os3 (B). A thing can be taken, but not looked at by the same name.** In the home, "take loaf" answers "You take the loaf. It is still a little warm." But "look at loaf" and "look at bowl" answer "You do not see that here." On the road, "look at cloth" and "look at patches" fail for the strip.
- **Os4 (B).** Named things fail: the oven, pipes, spoon, pans, door, drawer, walls and yard.
- **Os5 (B).** The echo hides words (E1). For example, "look slope" echoes "> LOOK …" above the slope's own answer. Screenshot: `painted_ossaline_echo_look_slope.png`.
- **Os6 (C).** Plurals fail ("look at tables", "look at ovens").

## What I could not check

- **Pomberra and Hethra.** They are not in version 142.
- **Chronosia.** It was left out on purpose.
- **The AI path.** No server ran. Every "You do not see that here" is the game's own offline answer from `netAsk`. With the AI on, some may get a better answer. Marc's rule needs the game itself to answer.
- **Real finger taps on an iPad.** Taps were sent to each world's tap handler.
  - Orrindell's taps failed in the test script (an error in my script, not the game). They are marked NOTE and were not checked.
  - Xylophora's and Voltara's taps were checked.
- **Tally's answers to some "use" and "talk" commands.** 450 of them were read too early by the script. They are marked NOTE. The rest of Tally was read.
- **Later quest states.** These include Voltara's lit city and endings, and Xylophora's four buildings. The words inside close-up screens were not checked either, only that each opens.
- **Screen sizes.** Only one size was used: iPad sideways, 1180×745. Answers do not change with the screen, but tap positions might.
- **The noun-finder.** It takes nouns from descriptions by pattern. Many NOTE rows are not nouns, and a few real nouns may be missed. Each one named as a finding above was read by eye.
- **Grades.** The four checks graded their own rows, so a few rows may be graded more harshly in one world than in another. The findings above were compared across worlds.

## How to check this again

The scripts are not part of the game's checks. [Proposal] A shared check, `checks/every_verb_test.js`, could walk every place's thing table and type the eleven doing words at each thing. It would fail on "You do not see that here", "Tap the picture to walk…", "does not know that yet" for drop, or an echo with "…" for a word the place uses. It would turn this review into a test that every new world has to pass.
