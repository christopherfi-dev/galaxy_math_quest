# False endings and dead ends, version 1, 3 December 2026

**For:** Marc, then the builder.
**From:** the design review thread. Nothing in the game was changed.
**Game read:** `prototypes/kis_station_sketch.html`, version 124.3 (the class link since 3 December).
**Why:** Marc said yes to ChatGPT's sand clue and to a check of the whole game (3 December: "I agree with your yes") [Source: `INFO_FROM_MARC.md`, the end].

**Marks:**
- **[Source]:** the game's code, or Marc's words.
- **[Proposal]:** mine.
- **[Conflict]:** two things in the game, or in the notes, disagree.

---

## 0. In short

- **A false ending** is a reward or a closing line that says "you found it here" when more is still there. A child who leaves then is making a sensible guess. They are not giving up.
- **A dead end** is a step the child needs, with no clue to it, or a natural command that fails.
- **What I found:** 4 on a quest's main trail, and 16 on side trails.
- **The worst one is the one Marc found** (the sand on Xylophora). It is worse than it looked: the stone that the line names is not really there, so "look under stone" cannot help.
- **One is not a clue problem but a fault in the code:** at Voltara's river, "give" and a tap on the Gumblefish makes it say "Bring me a FlavorBurst" to a child holding one.
- **How I checked:** I read the code for every place where the game gives a card, a chime, "You earn", a thing for the Bag, or a secret. For each one I asked: is anything still there, at that spot or on that trail? Three helpers read the places in parallel, and I re-read every main-trail finding in the code myself.
- **I did not play it on an iPad.** Every finding is read from the code. Section 5 says what to check by playing.

**The clue lines follow three rules:**
- the world's voice;
- they never tell the child what to do;
- they never name the maths.

---

## 1. The sand on Xylophora (the known one)

**Where:** Xylophora, the ring of round cacti. `xDig`, line 7482 [Source].

**What the child sees now, on the first dig there:**
> "You dig in the sand between the cacti. Clink! A flat stone, with a print pressed into it: a square leaf, from long, long ago. You earn a card."

Then a chime, and a card.

**What is still there [Source: the code]:**
- The soft sand comes only on a **second** dig at the same square.
- The second dig says: "You dig again, under the print. The sand there is soft as flour. You fill a sack with it."
- Without the sand, the glassmaker cannot make the lantern's glass (`startScale` needs it, line 6192). The lantern trail stops.

**Why a child stops:**
- They came for sand, because the glassmaker sent them. They got a card and a chime instead. That sounds like "found it".
- If they typed "take sand", they asked for sand and got the stone.
- The square is then drawn grey, as if finished.
- **New, and the reason the clue alone is not enough:** "look stone", "look print" and "look under stone" all answer "You do not see that here." No thing on Xylophora has those words [Source: the list of things, lines 7672 to 7688]. So the stone that the game just described is not really there. CLAUDE.md asks that every thing a description names answers look at, under, behind and in.

**The glassmaker's own words [Source: `vGlass`, line 6193]:**
- "New glass needs soft sand. Ours is all grit."
- "The softest sand lies where round cacti stand in a ring."

**ChatGPT's line, checked [Proposal]:** "Fine pale sand trickles from the hollow underneath."
- It is a clue, not an instruction. Good.
- But it does not use the glassmaker's word. The glassmaker says **soft**. A Grade 3 child links words that match, not "fine" and "pale".
- **My line instead:** add one sentence after the card: **"Under the stone, the sand is soft as flour."**
  - It echoes "soft".
  - It uses the game's own words from the second dig.
  - It names no action.
- **And make the stone a thing** (the words stone, print, leaf print):
  - look at: "A flat stone with a square leaf pressed into it."
  - look under: "Under the stone, the sand is soft as flour."
  - take: the stone goes in the Bag.
- **One more option for Marc (a code change, not a line):** if the child typed "take sand" or "dig sand", give the print **and** the sand on the first dig. Then the child who did exactly what the glassmaker said is never tricked.

**A detail [Source: the code]:** the second dig does not check that the child has met the glassmaker. So a child who digs twice early gets the sand, and one who meets the glassmaker first is the one who is caught. The trap catches the child who is following the story best.

---

## 2. The main trail, ranked

### 2.1 Voltara's river: "give" to the Gumblefish fails (a fault, not a clue)

- **Where:** Voltara, the river. `tapPlanet`, line 5876; `VDO.gumble`, line 5793 [Source].
- **What happens:**
  - A tap on a thing keeps the child's started word only if it is look, take, open, push, use, talk or eat.
  - **"give" is not on that list.** So "give", then a tap on the fish, runs "talk gumblefish".
  - The same happens after "give" on the FlavorBurst in the Bag: the game asks "Give the FlavorBurst to what? Tap a thing.", the child taps the fish, and the game still runs "talk".
- **What the child sees:** "The Gumblefish says: I am SO hungry. Bring me a FlavorBurst and I will call up the stepping stones."
- **Why a child stops:** they hold a FlavorBurst. They did what the hint says ("Give the FlavorBurst to the Gumblefish at the river"). The fish answers as if they had nothing. Crossing the river is the first step of Voltara.
- **What works today:** "use" and a tap, or typing it all.
- **Fix [Proposal]:** a code fix, not a line. Keep "give", "dig" and "use … on" when the child taps. The station's own tap code already does (line 12398).
- **And a line for "talk" while holding one [Proposal]:** "The Gumblefish sniffs the air near your Bag. Its eyes go wide."

### 2.2 Xylophora's sand (section 1)

On the lantern trail, which the dark cave on Chronosia needs (tasks 9 and 10).

### 2.3 Chronosia: the map stops talking about the lantern

- **Where:** Chronosia, the map hint. `cMore('map')`, line 6665 [Source].
- **What happens:** once the Tower Keeper has said the Nomads made the lantern, the map's hint says nothing more about it. Only inside the cave does the game say "They live on Voltara, in Nomad Hollow."
- **What the child sees, once the other jobs are done:** "Every job on Chronosia is done. You can still catch time wisps. Or walk back to your ship."
- **Why a child stops:** "Every job is done" is a false ending. The flooded passage and the gear door (tasks 9 and 10) are still ahead, and the lantern is still broken in the Bag.
- **Clue line [Proposal]**, for the map hint and for "Every job…", while the broken lantern is in the Bag: **"The broken lantern is heavy in your Bag. Its maker's mark is Nomad work."**

### 2.4 Brindaro: "use ruler" is not understood

- **Where:** Brindaro. `lAct`, lines 7896 to 7907 [Source].
- **What happens:** no thing on Brindaro has the word "ruler". So "use ruler" and "measure with ruler" give "You do not see that here", while the ship's ruler is in the Bag and the Measuronian has just borrowed it. "look peg" also fails, though the Measuronian "holds a peg and a ruler".
- **Why only partly blocking:** tapping the bench works.
- **Fix [Proposal]:** the ruler in the Bag answers "use" and "measure"; the peg answers look. The Brindaro story thread's v3 already plans "Your ship's ruler: measure any small thing in town for fun" (`GMQ_Lengthar_Story_v3`, section 7). Building that closes this.
- **The storm claim [Conflict, checked]:** "the storm shook the numbers off every ruler in town" is in the v3 story only, not in the game. The game's storm screen (`LINTRO`) is switched off. The ruler's own look says "The storm did not shake its numbers off", about a storm the child is never told of on Brindaro.

---

## 3. Side trails, ranked

Each one: the place; what the child sees now; why they would stop; the clue line [Proposal].

**Tally Station: the birthday hunt.** The rule holds for every line below: Nok never says trail, quest, secret or birthday.

| # | Place | What the child sees now | Why a child stops | Clue line |
|---|---|---|---|---|
| 3.1 | Tally, the Listening Room radio (`tjJ13Win`, line 9951) | "…We'll call it Planet Nourish." You earn a card. Closing: "The radio beeps the map, over and over." | They came to play Ravi's recorder here (Nok: "Take it to the Listening Room"). They got a card from this same radio, and were sent to the Hangar. The recorder's button shows only on a **second** tap. This is the sand pattern again. | When the recorder is in the Bag: "The radio beeps the map, over and over. Ravi's recorder sits heavy in your Bag." |
| 3.2 | Tally, the two map halves (`tSpot`, lines 8308 and 8316) | If the Galley panel is found first: "Behind it: half a star map!" Later, under the mattress: "The other half is where we eat." | The child already has that half. The line for the joined map ("Put your ear where the engine sings") shows only in one order. "read map" says "There is nothing to read on half a star map", though its back has writing. | A fix, not a line: show the joined-map line when the second half is found, whichever it is. Let "read map" show each half's back. |
| 3.3 | Tally, the Hangar hatch: "Last clue: ask Mop" (`tHatch`, line 8337) | "ask mop": "Mop. He beeps, and follows you everywhere." | What works is tapping the hatch again with Mop in the Hangar. Mop can also be left in the Greenhouse after the vent; then "ask mop" says "Mop is not here." | Tap or ask Mop in the Hangar: "Mop beeps. He rolls to the floor hatch and bumps its edge with his nose." |
| 3.4 | Tally, the Living Quarters ceiling ("Look up, in the dark") | In the dark, before the power is back: "The ceiling, low and grey." | The child did what the clue said. The stars show only after the power has once lit the room. | Dark, before the power: "The ceiling. Too dark to see. For a moment something up there seems to shine, then it is gone." |
| 3.5 | Tally, Ravi's recorder (verbs, line 8505) | "play", "use", "plug" are not understood. "put recorder in radio" suggests the desk; putting it there takes it out of the Bag, and the radio's button goes. | Natural words fail, and the helpful-looking answer makes it worse. | A fix: "play", "use" and "plug" the recorder at the radio open its screen. |

**The 20 small worlds and Galactic Trade**

| # | Place | What the child sees now | Why a child stops | Clue line |
|---|---|---|---|---|
| 3.6 | Every small world: the shell box (`tapWorld`, `actWorld`, `wDo`, lines 5586 to 5617) | A tap, or "look under rock", gives only the description. | The creature "looks at the X". The child taps X and reads a plain line. "under" is thrown away, so "look under" cannot work. Only touch, take, dig and move open it. Against CLAUDE.md. | Look at the hiding spot: "Something pale shows at the bottom of the [rock]." And make "look under" work. |
| 3.7 | Galactic Trade, after the stone is bought (`finished()`, line 4086; `worldsList`, line 4282) | "The market is quiet now." But the worlds list says "Trade with more planets to visit more", and the seed count says "of 20". | New worlds open only by trading, and the market has closed. A quick child can never reach most worlds, while the game tells them to trade. | A fix for Marc to choose (section 6). |
| 3.8 | Galactic Trade: "Your work for Voltara is done." (`finished()`) | "…you have a glow stone. The market is quiet now." | The stone's use is with the glassmaker, and nothing here says so. Voltara's own hint does. Low risk. | "…you have a glow stone. It is warm, as if it wants to be made into something." |

**Voltara and the KIS Station**

| # | Place | What the child sees now | Why a child stops | Clue line |
|---|---|---|---|---|
| 3.9 | Voltara: the butterfly's "dig by the tall tree" (`actPlanet`, line 5847) | "dig tree" from the ship: "You dig a small hole. It will stay here." The dig button and a tap on the tree: "The tallest tree. Its leaves glow in the dark." | Following the butterfly's words exactly fails, and the reply sounds like "nothing here". The same fault was fixed on Xylophora in version 82; Voltara was missed. | A fix: "dig tree" walks the cadet to the tree first. |
| 3.10 | Voltara: the butterfly speaks its clue once (`VDO.butterfly.talk`, line 5786) | After the first time, it gives the general hint, which sends the child back to the butterfly. A loop. | The tunnel's hint says "the butterfly knows where one is"; the butterfly no longer says it. | Already spoken: "The butterfly lands on the tall tree. It taps the ground with one foot." |
| 3.11 | Voltara: the glassmaker (`vGlass`, line 6190) | "Glow stones come from Planet R. Its traders sell them for 300 gems." | A free stone lies under the tall tree. Nothing here says so. **Marc's decision** (section 6): buying the stone was his choice of 23 November. | — |
| 3.12 | Voltara: the Zoo (`spotDo`, line 5813) | "feed zebra" with a FlavorBurst: the Zoo's description, "It looks hungry." | It works only if the child names the fruit. The fish already handles this case; the zebra does not. | A fix: the zebra takes the FlavorBurst when the child holds one. |
| 3.13 | Voltara: the fountain (`VDO.fountain`, line 5800) | Before the first plan: "It is dry. Nothing is here." | After a plan, a coin and a card appear there. "Nothing is here" gives no reason to come back. | "It is dry. The pump is silent." |
| 3.14 | Station: "look under chair" (parser, line 1209) | "A chair on wheels." | The bolt appears only after "push chair". "under" and "behind" are thrown away by the station's parser too. | "A chair on wheels. Something glints between its wheels." |
| 3.15 | Station: the gap (`DO.gap.go`, line 1097) | "…It is pitch dark. You cannot see a thing, so you go no further." | Walking into the dark elsewhere adds "Some lights on this station are switched off." This reply does not. | Add the same sentence: "Some lights on this station are switched off." |

**Chronosia and Xylophora: false-sounding closings**

| # | Place | What the child sees now | What is still there | Clue line |
|---|---|---|---|---|
| 3.16 | Xylophora's epic card (`xKey`, line 7462) | "…The Site Chief names you a Planetary Pioneer. You earn an epic card." The hint: "Xylophora is built." | The stone paths (only after another talk to the Chief) and maybe the offcuts. | "…an epic card. The Site Chief is already looking at the mud between the buildings." |
| 3.17 | Xylophora: the herder's field (`xShare`, line 7477) | "…The herder folds into a bird with joy. You earn a card." | The young folders, on another talk. | "…You earn a card. Small paper creatures peep out from behind the herder." |
| 3.18 | Chronosia: "The last job on Chronosia!" (lines 6468, 6558, 6580) | Said while the crack may still be in the sky and the cave still closed. | The case, the cave, the key trail. | Drop "The last job". Say what is true: "One more job done on Chronosia." |
| 3.19 | Chronosia: two old sundials (`cDig`, line 6747; `cKeyTrail`, line 6659) | The dig: "An old sundial… You earn a card." Later: "Find the old sundial in the north-west." | A child who dug first thinks it is found. | Name the second one by its place: "the sundial on the north-west hill". |
| 3.20 | Chronosia: the workshop hint (`cHint`) | "All is done here. Walk back up to the cave." | The coat, the Long Spring and the small door (the short way home). | "The jobs here are done. The small door in the corner is still shut." |

**Checked and clean** (nothing more at that spot or trail): the station's 15 tasks and its secrets except 3.14 (wrench, locker, grate, drawer, toolbox, ammo box, fuse box, plate); Voltara's main steps (each closing names the next step); the Chronosia key trail; the cave tasks; Xylophora's skin, floors, roofs and Homes; Brindaro's five jobs; the small worlds after their seed; Tally's main jobs J2 to J13 (each has a cue); Tally's one-time finds (each says "Empty now" after).

---

## 4. The opposite: no clue at all

The 19 November lesson ("open crate" did not work, and the children gave up) [Source] is the same family as these:
- **"give" at the river (2.1), "use ruler" on Brindaro (2.4), "play recorder" (3.5), "feed zebra" (3.12):** a natural word fails.
- **"look under" on the small worlds (3.6), the station (3.14), and the stone on Xylophora (section 1):** the parser throws "under" and "behind" away in three places. Tally Station's version 123 made every thing answer look under, behind and in. **[Proposal]:** carry Tally's way of reading "under" and "behind" to the station, Voltara, the small worlds and Xylophora. One change, many dead ends closed.

---

## 5. What could prove this wrong

- **Play it, don't read it.** Each finding is from the code. Check the four main-trail ones on an iPad: give at the river; dig twice at the cacti; Chronosia's map with the broken lantern; "use ruler" on Brindaro.
- **Watch for the opposite fault.** A clue that is too strong turns a find into an instruction. If children dig a second time **only** because the line told them, the line is too strong.
- **Ask the class.** ChatGPT's question for children fits here: "What were you curious about when you stopped?" A child who says "I already found it" is a false ending.
- **Not covered:** the case board's inside (`fBoard`), the old six-room ship (unreachable since version 113), the wisps (credits only), and the battle (out of scope).

---

## 6. Decisions for Marc

| # | Question | My pick |
|---|---|---|
| 1 | The sand: which line after the first dig? ChatGPT's "Fine pale sand trickles from the hollow underneath", or "Under the stone, the sand is soft as flour"? | **"…soft as flour"**: it echoes the glassmaker's word "soft". And make the stone a real thing (look, look under, take). |
| 2 | Should "take sand" or "dig sand" on the first dig give the sand too (with the print)? | **Yes.** The child who did what the glassmaker said is never tricked. |
| 3 | Fix the four main-trail ones (2.1 to 2.4) first, before any side line? | **Yes**, in one builder version. 2.1 (give at the river) is a code fault on Voltara's first step. |
| 4 | "Look under" and "behind" everywhere, the Tally way (section 4)? | **Yes.** It closes about six dead ends at once. |
| 5 | Galactic Trade and the small worlds (3.7): the market closes, but more worlds open only by trading. Which way? A: the market stays open for trips after the stone (no new card). B: the worlds open by scanning from space too. C: leave it. | **A.** Trading is the story's way to the worlds, and the market already exists. |

The glassmaker's 300-gem stone and the free stone under the tree (3.11) is also yours: name the free one there too, or keep buying as the only way. I lean to keeping your choice and letting the butterfly's clue (3.10) carry the free one.

---

## 7. How this was made

- Every place in the game that gives a card (`card(`, 51), a chime (`chime(`, 71), a "You earn" line (55), a thing for the Bag (`give(`) or a secret (`skill: 'A secret'`) was traced to see what is still there.
- Three helpers read the places in parallel: the station and Voltara; Chronosia, Xylophora and Brindaro; Trade, the small worlds and Tally Station. I re-read the four main-trail findings in the code myself (lines 5793, 5876, 6665, 7482, 7672 to 7688).
- **Not done:** playing in a browser or on an iPad.
