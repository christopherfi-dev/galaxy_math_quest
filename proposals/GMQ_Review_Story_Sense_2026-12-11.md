# Does each world make sense? A story review, played as a child

**For:** Marc, and the main thread. **From:** the story reviewer, 11 December 2026. **Game:** `prototypes/kis_station_sketch.html`, version 146.3, played in Chromium at iPad sideways (1180×745).
**Branch:** `claude/review-story-2026-12-11`. Nothing in the game was changed.

Marc asked: "How is Tamber? Is it cohesive? Does it make sense?" He also asked about the other planets, and said Chronosia's story has become "kind of weird". This is the honest answer, world by world.

**How I worked.** I played each world in the real game, as an 8-year-old would: I read every line in the order it came, tapped what I saw, typed the obvious words, gave wrong answers, and left and came back. Only after playing did I read the world's design notes. Tamber and Chronosia I played myself. Three helpers played the other worlds the same way, with the same tools and the same questions; their findings are marked as theirs.

**Marks.** [Source] = found in Marc's material or his decisions. [Proposal] = a builder's or my suggestion. [Conflict] = his sources disagree. Game words are quoted exactly.

---

## 1. Tamber

### Short answer

Tamber's cave is the most cohesive story in the game. Once the door shuts behind you, every puzzle comes from one want: get out. The surface around it is beautiful but has no reason for the child to be there, and the built part ends with a plain line and nothing in the hand. One fault blocks a careful child near the end (section 1.9).

### 1.1 The retell

Yes, a child can retell it. My retell, as a child: "I landed on a moon where the long day is ending, and the people who lived there are gone. I went down into their hill to see their lanterns, and a big round stone rolled shut behind me. I fixed their water and their bridge and their lift, and I climbed out through a hatch."

What the child cannot retell is *why the Oshari matter to them*. The clues to the Oshari (the small one's new lantern, the curl family's newest bead, the child's tile, the four-fingered print) are all there, but nothing in part 1 ties them together. By design most of them stay a mystery [Source: `design/tamber/TAMBER_Facts_To_Keep.md`, "What stays a mystery: never explain it"].

### 1.2 Why am I here?

No. The child is never told why they came to Tamber.

- The arrival says only: "You land on Tamber, a small moon in Galaxy Metrica. Here one day lasts for weeks, and this one, the Long Day, is ending." Then: "The sun hangs low, and frost creeps along every shadow. Far below, round stone houses hum in the wind." Then: "The people who built them, the Oshari, are gone. What they left still glows."
- The first puzzle (the sun cradle on the Sun Terraces) comes with no reason beyond curiosity: the cradle "is waiting for something to hold."
- The real want starts only at the bottom of the ramp: "Behind you, a round slab as tall as a house rolls across the doorway. Thoom. The daylight is gone, and there is no handle on this side." From here on, the child knows exactly what they want.

This matches the design: "The cave entrance first closes behind the student" [Source: Marc's Tamber package, `WORLD_AND_STORY.md`]. The package calls Tamber "an independently explorable destination" with no outside mission [Source]. So the missing "why" on the surface is a design choice, not a slip. It is still the weakest point for a child who arrives cold: the surface (12 screens) is a long walk with no goal.

### 1.3 What do I want, and what is in the way?

In the cave: one clear want, **get out**. Each puzzle comes from it, in a chain a child can follow:

1. The bridge lever does nothing: "The flap at the edge stays dry. No water reaches the wheel, and nothing turns." So you mend the broken water channel (pieces of ¼, ½ and ¾ m into a gap of 1¼ m).
2. With water, the bridge turns, but the gate opens only when both arms come home together (6 and 8 notches, then 6 and 9).
3. Across the bridge, a shutter falls after 5 beats; you choose the path you can run in time (high steps 6 beats, flat slabs 4).
4. In the Cold Store, the narrow door is frozen. Its socket says: "Something warm was kept in it once." The warm plug is in the Deep Store, down the lift.
5. The lift needs the two sides to weigh the same, so you weigh yourself on the share balance first.
6. The plug thaws the door; a stair leads to a hatch and out.

On the surface, there is no want. The two errands (Ilvo and Fessk) are kind and complete, but each one is its own small story.

### 1.4 Do the parts join?

| Part | Joins the main want (get out)? |
|---|---|
| The sun cradle and the lantern (Sun Terraces) | No. It makes Ilvo's gift. It teaches that a hum brightens glowsap, which the cave uses again ("Hum" at the Lantern Wall and the great lantern). |
| Ilvo, the dish creature (Frost Combs) | Stands alone. Its memory is the best story line in Tamber: "They walked into the hill side by side, to share their light through the Long Night." It foreshadows the cave, but the child does not need it. |
| Fessk, the grains (Humming Houses, Quiet alcove) | Stands alone. It has a clear want ("We want a hole that the wind forgets") and a clear ending (the silent dome sings again). |
| The basket and scrubbing stone (Washing stones) | Stand alone. You can take them, and they are never used. |
| The runner tag, the humming top, the fallen tile, the clay tile under the bench | Clues to the Oshari children. Never used in part 1. |
| The water channel, bridge, shutter, balance, lift, plug | All join. This chain is the strongest piece of story-and-maths in the game. |
| The map frame with three glass panes (Watch steps) | Not played. It is the package's optional puzzle [Source]. |
| The locker in the Service passage | Not built: "It does not open, not today." The package planned an optional ship upgrade here [Source: `MAP_AND_CONTENT.md`, C12]. |

### 1.5 How does it end?

The built part ends with: "You climb out into the last light of the Long Day. Behind you, the round slab in the knoll's face has rolled aside. You are out of the Night Hall."

A child would feel relief: the door shut at the start, and now you are out. But nothing is given, and nothing is said about what you did for anyone. No card, no ship part, no thanks. The locker "begins to drip" and stays shut. The design planned a reward in that locker (a ship upgrade, its details "open") [Source]. As built, the ending is an exit, not an ending.

### 1.6 What confuses?

Lines and moments an 8-year-old would not follow, in the order met:

1. **Sunpine fork, the left path.** Tapping it says: "Path, where you put it down." with a button "Take it". The child never put anything down. (A bug: the path is treated like a dropped thing.)
2. **The sun cradle waits in silence.** After "The cradle grinds round, and stops with its face to the sun... Light pours into the hollow", nothing happens for about 10 seconds. A child who taps "Leave it" takes the lantern back out and never sees it fill.
3. **Ilvo's first words**: "I have crossed this valley at every dusk since these hills were sharp, and never once at noon." "Since these hills were sharp" is hard for an 8-year-old. (It is the package's own model line [Source].)
4. **The Lantern Wall close-up**: the game says "Finish this first. Or tap Leave it." but the only button says "Back".
5. **The bridge's new collars**: after the done-together model, "Two new collars glow on the rack by the lever. You fit them. Now the near arm has 6 notches, and the far arm 9." Fresh numbers are good teaching, but nothing in the story says why new collars appear.
6. **The lift's rule is hidden.** At iPad sideways, the key line is behind a half-hidden "GO ON" button under the story box: "The crank turns only when the two sides weigh exactly the same. Tap a stone, then tap where it goes." A child who does not scroll never reads it.
7. **"With your Bag."** After a miss: "The share balance in the Cold Store can tell you what you weigh, with your Bag." The real rule is that weight stones you carry count as part of you. That is never said plainly. I needed three wrong loads, and a look at the tally marks on the platform, to work it out.
8. **The lift's done-together example fits the wrong miss.** My misses were on the ride *down* ("the bin is too light, and you would drop too fast"). The example teaches the ride *up*: "take something up, and leave stones just as heavy behind."
9. **"You are already carrying weight stones (0)."** Typed "take stones" at the frozen heap. The Bag also shows "WEIGHT STONES (0)".
10. **Typed words that fail.** "put lantern in cradle" (while carrying it): "You are not carrying that." "put plug in socket" (while carrying it): the same. "go in", "bag", "inventory", "touch", "hit": "Tamber does not know the word…". "look bag": "You do not see that here."
11. **Small words a child may not know:** "Galaxy Metrica", "glowsap", "keeper", "collar" (explained once: "a stone ring called a collar").

### 1.7 Does the story give the maths away, or name it?

No line names the maths. I found no "measure", "fraction", "multiple" or "weigh it". The puzzles are inside the story: water to the wheel, a gate that opens on both chimes, a shutter that falls, a lift that must balance. This keeps the rule in `TAMBER_Facts_To_Keep.md` ("Never name the maths") [Source].

Two small notes, not faults:
- The help after a miss talks maths plainly, which is what help is for: "A half is the same as two quarters." "12 is in both lists."
- The bridge says the rule outright: "Each tunk is one minute, and it turns both arms on by one notch." This is the story's clock, not a label, but it does most of the setting-up for the child.

Nothing gives the answer away. The pieces carry their own lengths ("¼ m", "½ m", "¾ m"), which is fair: the child still has to find the pair.

### 1.8 Game and design: where they differ

- **Same:** the 12 surface and 12 cave screens, Ilvo and Fessk as optional quests, the four cave puzzles, the mysteries left open [Source: Marc's package of 8 December].
- **Level:** the package says Grade 4. Marc decided on 8 December that Tamber is "for the Grade 3 to 4 border and high achievers" [Source: `INFO_FROM_MARC.md`]. The lift chain (weigh yourself, then platform 12 + you 20 = a bin of 32, then leave 4 behind for the plug) felt the hardest thing in the game to me, harder than the bridge.
- **Not built:** the optional upgrade locker; any reward for the surface quests (the package says rewards "can follow the game's existing journal and reward conventions" [Source]; none are given).
- **Not checked:** the glowing map panes.

### 1.9 Faults found while playing (for the Tamber builder)

1. **Blocking: the Bag menu shows only 7 things.** "Try something from your Bag" lists the first seven. A child who takes everything (Marc: "you want to take everything" [Source]) reaches the frozen door with 10 things, and the warm plug is not on the list. Typed "put plug in socket" fails too. I had to drop three things to finish. Code: `tmBagTry`, `its.slice(0, 7)`.
2. **Reopening loses the next part of the story.** After closing and opening the game: the arrival's second and third lines ("Go on") are gone; the rest of Ilvo's memory is gone; an open puzzle closes, and the done-together example is lost, while the miss count is kept, so the next try jumps straight into an example.
3. **"Pick your cadet" over a saved game.** About 1 in 4 reopens during Tamber play showed the cadet picker although the save was still stored. Once, early on, my whole Tamber game came back at the start with an empty Bag. The notes say the reopen fault was fixed in 145.2 and 142.5 [Source: `HANDOFF_2026-11-20.md` §1]. It may be my test set-up (a saved Chromium profile, reopened within seconds), so it needs the builder's own check, not my word.
4. **Stones float in the balance.** Stones put in the share balance's pan are drawn in a row beside the pan, not in it.

### 1.10 What could prove me wrong, and what I could not check

- A real child may enjoy the surface wander without a goal. Marc's class, playing it, is the only real test of section 1.2.
- I played with the reading cards off, so all text came in the story box. With cards on, the hidden "GO ON" in fault 6 may show as a card instead.
- I did not play the map panes, the sap chip, or Hint.
- I reached Tamber by the Teacher menu. A child from space types "tamber" at Galaxy Metrica; that arrival may say more.
- The lift may be easier for a child who carried every stone down in the Bag, as the test does. I left the spare stones on the floor upstairs, which the game allowed, and needed an extra trip.
